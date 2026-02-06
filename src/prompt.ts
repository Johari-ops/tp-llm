import * as esprima from 'esprima';
import OpenAI from 'openai';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config();

let openai: OpenAI | null = null;

const getOpenAI = () => {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.warn('OPENAI_API_KEY non défini');
      return null;
    }
    openai = new OpenAI({ apiKey });
    console.log("log : ", apiKey)
  }
  return openai;
};

const tempDir = path.join(process.cwd(), 'temp_errors');

export default function esprimaPlugin() {
  return {
    name: 'vite-esprima-analyzer',

    async transform(code: string, id: string) {
      if (!id.endsWith('.js') && !id.endsWith('.ts')) return null;
      if (id.includes('node_modules')) return null;

      try {
        // Analyser avec Esprima
        esprima.parseModule(code, { tolerant: true });
      } catch (error: any) {
        // Créer le dossier temp_errors s'il n'existe pas
        if (!fs.existsSync(tempDir)) {
          fs.mkdirSync(tempDir, { recursive: true });
        }

        const errorMessage = error.message;
        const fileName = path.basename(id);

        console.log(`\nErreur dans ${fileName}: ${errorMessage}`);

        const client = getOpenAI();
        if (!client) {
          console.warn('Création d\'un fichier sans solution IA');
          const reportName = `${fileName.replace(/\.[jt]s$/, '')}_${Date.now()}.txt`;
          const reportPath = path.join(tempDir, reportName);
          const content = `Fichier: ${fileName}\nErreur: ${errorMessage}\n\nNote: OPENAI_API_KEY non configurée`;
          fs.writeFileSync(reportPath, content);
          console.log(`Fichier créé: ${reportPath}\n`);
          return null;
        }

        console.log(`Consultation IA...`);

        try {
          // Envoyer à OpenAI
          const response = await client.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'user',
                content: `Erreur JavaScript dans ${fileName}: ${errorMessage}\n\nCode:\n\`\`\`\n${code}\n\`\`\`\n\nPropose une solution.`,
              },
            ],
            max_tokens: 1000,
          });

          const solution = response.choices[0].message.content;

          // Sauvegarder dans un fichier
          const reportName = `${fileName.replace(/\.[jt]s$/, '')}_${Date.now()}.txt`;
          const reportPath = path.join(tempDir, reportName);

          const content = `Fichier: ${fileName}\nErreur: ${errorMessage}\n\n--- Solution IA ---\n${solution}`;
          fs.writeFileSync(reportPath, content);

          console.log(`Solution sauvegardée: ${reportPath}\n`);
        } catch (aiError) {
          console.error('Erreur OpenAI:', aiError);
        }
      }

      return null;
    },
  };
}
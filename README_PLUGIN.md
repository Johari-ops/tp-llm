# Plugin Vite Esprima Analyzer

Plugin Vite qui utilise Esprima pour détecter les erreurs JavaScript et envoyer les solutions via OpenAI.

## 🎯 Fonctionnalités

1. ✅ **Analyse avec Esprima** - Détecte les erreurs JavaScript lors du build
2. ✅ **Envoie à OpenAI** - Récupère des solutions via GPT-4 mini
3. ✅ **Affiche dans le terminal** - Voir les erreurs et solutions en temps réel
4. ✅ **Stocke dans des fichiers** - Rapports dans le dossier `temp_errors/`
5. ✅ **DevTools du navigateur** - Accès aux solutions dans la console du navigateur

## 📦 Installation

```bash
npm install
```

## 🔑 Configuration

1. Créez un fichier `.env` à la racine du projet (basé sur `.env.example`)
2. Ajoutez votre clé API OpenAI :
```
OPENAI_API_KEY=sk-proj-votre-clé-api-ici
```

## 🚀 Utilisation

```bash
npm run dev
```

Le plugin analysera automatiquement vos fichiers JavaScript/TypeScript au démarrage de Vite.

## 📂 Fichiers générés

Les rapports d'erreurs sont sauvegardés dans `temp_errors/` avec le format :
```
fileName_error_timestamp.json
```

## 🔍 Exemple de rapport

```json
{
  "fileName": "test.js",
  "errorMessage": "Unexpected identifier",
  "solution": "Solution proposée par l'IA...",
  "timestamp": "2026-02-06T12:34:56.000Z"
}
```

## 📝 Note

⚠️ **Ne commit pas votre `.env`** - Utilisez `.env.example` comme template.

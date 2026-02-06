import { defineConfig } from 'vite';
import esprimaAnalyzerPlugin from './src/prompt';

export default defineConfig({
  plugins: [esprimaAnalyzerPlugin()],
});

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/]react/, priority: 20 },
            { name: 'three', test: /node_modules[\\/]three/, priority: 15 },
            { name: 'fiber', test: /node_modules[\\/]@react-three[\\/]fiber/, priority: 10 },
            { name: 'drei', test: /node_modules[\\/]@react-three[\\/]drei/, priority: 10 },
            { name: 'useControls', test: /node_modules[\\/]leva/, priority: 10 },
            { name: 'postprocessing', test: /node_modules[\\/]@react-three[\\/]postprocessing/, priority: 10 },
          ],
        },
      },
    }
  }


})

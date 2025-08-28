import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import cesium from 'vite-plugin-cesium';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), cesium()],
    server: {
      port: Number(env.VITE_PORT) || 5173,
      open: true,
    },
    define: {
      'process.env': {},
    },
    build: {
      sourcemap: true,
    },
  };
});



import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/RFID-Access-Control-System/',
  plugins: [react()],
});

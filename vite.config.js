import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    target: 'esnext',
    cssMinify: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('node_modules/@vercel/analytics')) {
            return 'vendor-analytics';
          }
        }
      }
    }
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'dev-api-middleware',
      configureServer(server) {
        const devSavedLeads = [];

        server.middlewares.use('/api/submit-lead', async (req, res) => {
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

          if (req.method === 'OPTIONS') {
            res.statusCode = 200;
            res.end();
            return;
          }

          if (req.method === 'GET') {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ 
              status: 'active', 
              dev: true,
              count: devSavedLeads.length,
              spreadsheet: 'https://docs.google.com/spreadsheets/d/1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac/edit?usp=sharing',
              leads: devSavedLeads
            }));
            return;
          }

          if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', () => {
              try {
                const data = JSON.parse(body || '{}');
                devSavedLeads.unshift(data);
                if (devSavedLeads.length > 200) devSavedLeads.pop();

                console.log('\x1b[32m[LOCAL DEV BACKEND] Lead Received & Stored:\x1b[0m', data.name, data.phone, data.email, '| URL:', data.pageUrl);
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ 
                  success: true, 
                  id: data.id || `LEAD-${Date.now()}`,
                  lead: data,
                  message: 'Lead received and recorded in local dev backend'
                }));
              } catch (e) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
              }
            });
            return;
          }

          res.statusCode = 405;
          res.end();
        });
      }
    }
  ],
})

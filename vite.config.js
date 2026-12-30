import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import contactHandler from './api/contact.js';

function localContactApi() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const requestPath = new URL(request.url || '/', 'http://localhost').pathname;
        if (requestPath !== '/api/contact') return next();
        request.localContactApi = true;

        const chunks = [];
        let bodySize = 0;
        let bodyTooLarge = false;

        request.on('data', (chunk) => {
          if (bodyTooLarge) return;
          bodySize += chunk.length;
          if (bodySize > 12_000) {
            bodyTooLarge = true;
            response.statusCode = 413;
            response.setHeader('Content-Type', 'application/json');
            response.end(JSON.stringify({ error: 'The submitted enquiry is too large.' }));
            return;
          }
          chunks.push(chunk);
        });

        request.on('end', async () => {
          if (bodyTooLarge) return;

          try {
            request.body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
          } catch {
            response.statusCode = 400;
            response.setHeader('Content-Type', 'application/json');
            response.end(JSON.stringify({ error: 'Invalid request body.' }));
            return;
          }

          const apiResponse = {
            setHeader: (name, value) => response.setHeader(name, value),
            status(statusCode) {
              response.statusCode = statusCode;
              return this;
            },
            json(payload) {
              response.setHeader('Content-Type', 'application/json');
              response.end(JSON.stringify(payload));
            },
          };

          try {
            await contactHandler(request, apiResponse);
          } catch (error) {
            next(error);
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const localEnv = loadEnv(mode, process.cwd(), '');
  for (const key of ['RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'CONTACT_TO_EMAIL']) {
    if (!process.env[key] && localEnv[key]) process.env[key] = localEnv[key];
  }

  return {
    plugins: [react(), localContactApi()],
  };
});

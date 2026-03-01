import fs from 'fs';
import https from 'https';
import path from 'path';
import app from './app.js';
import 'dotenv/config';
import connectDatabase from './config/db.js';
import { getESMPaths } from './utils/esmPath.js';

const PORT = process.env.PORT || 8000;
await connectDatabase();

if (process.env.NODE_ENV === 'production') {
  app.listen(PORT, () => {
    console.log(`Server(production) running (http://localhost:${PORT}) ....`);
  });
} else {
  const { __dirname } = getESMPaths(import.meta.url);
  const key = await fs.readFileSync(path.join(__dirname, './certificate/localhost-key.pem'));
  const cert = await fs.readFileSync(path.join(__dirname, './certificate/localhost.pem'));
  https.createServer({ key, cert }, app).listen(PORT, () => {
    console.log(`Server(development) running at https://localhost:${PORT}`);
    console.log(`Documentation url https://localhost:${PORT}/api-docs`);
  });
}

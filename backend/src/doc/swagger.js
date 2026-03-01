import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';
import YAML from 'yaml';
import { getESMPaths } from '../utils/esmPath.js';

const { __dirname } = getESMPaths(import.meta.url);
const fileEn = fs.readFileSync(path.join(__dirname, './swagger.yaml'), 'utf-8');
const fileBn = fs.readFileSync(path.join(__dirname, './bn.swagger.yaml'), 'utf-8');
const swaggerDocEn = YAML.parse(fileEn);
const swaggerDocBn = YAML.parse(fileBn);

export { swaggerUi, swaggerDocEn, swaggerDocBn };

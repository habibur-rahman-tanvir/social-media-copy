import { fileURLToPath } from 'url';
import { dirname } from 'path';

/**
 * @param {ImportMeta} meta - import.meta
 * @returns {{
 *   __filename: string,
 *   __dirname: string
 * }}
 */
const createESMContext = (meta) => {
  const filename = fileURLToPath(meta.url);
  const dirname_ = dirname(filename);
  return {
    __filename: filename,
    __dirname: dirname_,
  };
};

/**
 * @param {ImportMeta["url"]} metaUrl - import.meta.url
 * @returns {{
 *    __filename: string,
 *    __dirname: string
 * }}
 */
const getESMPaths = (metaUrl) => {
  const __filename = fileURLToPath(metaUrl);
  const __dirname = dirname(__filename);
  return { __filename, __dirname };
};

/**
 * @param {ImportMeta['url']} metaUrl - import.meta.url
 */
const esmDirname = (metaUrl) => dirname(fileURLToPath(metaUrl));

export { createESMContext, getESMPaths, esmDirname };

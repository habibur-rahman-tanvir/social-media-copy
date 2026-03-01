/* eslint-disable consistent-return */
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';
import { cloudinary } from '../config/cloudinary.js';
import { AppError } from '../error/App.error.js';
import { CLOUDINARY_BASE_FOLDER } from '../config/config.js';

/**
 * @typedef {Object} SingleUploaderOptions
 * @property {string} fieldName  // required
 * @property {string} [folder]   // optional
 * @property {string|function} [publicId]
 * @property {string[]} [allowedMimeTypes]
 * @property {boolean} [overwrite]
 * @property {boolean} [invalidate]
 * @property {(req: any) => void | Promise<void>} [beforeUpload]
 * @property {(file: Express.Multer.File, req: any) => void} [onFile]
 * @property {(result: any, req: any) => void} [onSuccess]
 * @property {(error: Error, req: any) => void} [onError]
 * @property {number} [maxSizeMB]
 */

/**
 * @param {SingleUploaderOptions} options
 */
const createSingleUploader = ({
  beforeUpload,
  onFile,
  onSuccess,
  onError,
  fieldName,
  allowedMimeTypes,
  folder = 'default',
  publicId,
  overwrite = false,
  invalidate = false,
  maxSizeMB = 12,
}) => {
  const storage = new CloudinaryStorage({
    cloudinary,
    params: (req, file) => {
      const params = {};
      const absolutePath = typeof folder === 'function' ? folder(req, file) : folder;
      params.folder = CLOUDINARY_BASE_FOLDER + absolutePath;
      if (publicId) {
        params.public_id = typeof publicId === 'function' ? publicId(req, file) : publicId;
      }
      params.overwrite = overwrite;
      params.invalidate = invalidate;
      return params;
    },
  });

  const upload = multer({
    storage,
    limits: {
      fileSize: 1024 * 1024 * maxSizeMB,
    },
    fileFilter: async (req, file, callback) => {
      try {
        if (onFile && typeof onFile === 'function') {
          await onFile(req, file);
        }
      } catch (err) {
        return callback(err);
      }

      if (!allowedMimeTypes) return callback(null, true);

      if (!Array.isArray(allowedMimeTypes)) {
        throw new Error('allowedMimeTypes must be an array');
      }

      if (!allowedMimeTypes.includes(file.mimetype)) {
        return callback(new AppError(`Only allowed types are ${allowedMimeTypes.join(', ')}`));
      }
      callback(null, true);
    },
  });

  return async (req, res, next) => {
    try {
      if (beforeUpload && typeof beforeUpload === 'function') {
        await beforeUpload(req, res);
      }
    } catch (err) {
      return next(err);
    }

    upload.single(fieldName)(req, res, (err) => {
      if (!err) {
        if (onSuccess && typeof onSuccess === 'function') return onSuccess(req, res, next);
        return next();
      }

      if (onError && typeof onError === 'function') return onError(err, req, res, next);

      if (err instanceof multer.MulterError) {
        switch (err.code) {
          case 'LIMIT_FILE_SIZE':
            return next(new AppError(`File must be smaller than ${maxSizeMB}MB`, 400));
          case 'LIMIT_UNEXPECTED_FILE':
            return next(new AppError('Unexpected file field', 400));
          default:
            break;
        }
      }
      return next(err);
    });
  };
};

export { createSingleUploader };

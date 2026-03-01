import { createSingleUploader } from '../utils/createSingleUploader.js';

const avatarUploader = createSingleUploader({
  fieldName: 'avatar',
  folder: 'avatar',
  publicId: (req) => req.user.id,
  overwrite: true,
  invalidate: true,
});

export { avatarUploader };

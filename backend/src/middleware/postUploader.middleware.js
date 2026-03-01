import mongoose from 'mongoose';
import { createSingleUploader } from '../utils/createSingleUploader.js';

const postUploader = createSingleUploader({
  fieldName: 'media',
  folder: 'post',
  beforeUpload: (req) => {
    req.post = {
      id: new mongoose.Types.ObjectId(),
    };
  },
  publicId: (req) => req.post.id.toString(),
});

export { postUploader };

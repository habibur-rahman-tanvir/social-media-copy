import express from 'express';
import { createPost, deletePost, getPost } from '../controller/profile.post.controller.js';
import { postUploader } from '../middleware/postUploader.middleware.js';

const router = express.Router();

router.get('/', getPost);
router.post('/', postUploader, createPost);
router.delete('/:postId', deletePost);

export default router;

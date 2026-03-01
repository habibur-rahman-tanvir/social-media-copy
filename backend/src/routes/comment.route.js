import express from 'express';
import {
  commentOnCommentController,
  commentOnPostController,
  deleteCommentController,
} from '../controller/comment.controller.js';

const router = express.Router();

router.post('/post/:postID', commentOnPostController);
router.post('/comment/:commentID', commentOnCommentController);
router.delete('/remove/:commentID', deleteCommentController);

export default router;

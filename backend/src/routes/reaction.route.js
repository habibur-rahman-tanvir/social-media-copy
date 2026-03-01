import express from 'express';
import {
  addReactionOnComment,
  addReactionOnPost,
  removeReactionFromComment,
  removeReactionFromPost,
} from '../controller/reaction.controller.js';

const router = express.Router();

router.post('/place/post/:targetId', addReactionOnPost);
router.post('/place/comment/:targetId', addReactionOnComment);
router.post('/remove/post/:targetId', removeReactionFromPost);
router.post('/remove/comment/:targetId', removeReactionFromComment);

export default router;

import { Post } from '../model/post.model.js';
import { Comment } from '../model/comment.model.js';
import { AppError } from '../error/App.error.js';
import { deleteCommentTree } from '../service/comment.service.js';

/**
 * @type {import('express').RequestHandler}
 */
const commentOnPostController = async (req, res) => {
  const postId = req.params.postID;

  let post;

  try {
    post = await Post.findOne({ _id: postId });
    if (!post) throw new AppError('Post not found', 404);
  } catch (err) {
    if (err.name === 'CastError') throw new AppError('Post not found', 404);
    throw err;
  }

  const comment = await Comment.create({
    post: post._id,
    author: req.user.id,
    content: req.body.content,
  });

  post.comments += 1;

  post.rank += 0.1;
  // if (post.author.toString() === req.user.id) {
  //   post.rank -= 0.05;
  // } else {
  //   post.rank += 0.1;
  // }

  await post.save();

  res.json({
    id: comment._id,
    post: comment.post,
    author: comment.author,
    content: comment.content,
    likes: comment.likes,
    comments: comment.subComments,
    createdAt: comment.createdAt,
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const commentOnCommentController = async (req, res) => {
  const { commentID } = req.params;

  let comment;

  try {
    comment = await Comment.findOne({ _id: commentID });
    if (!comment) throw new AppError('Comment not found', 404);
  } catch (err) {
    if (err.name === 'CastError') throw new AppError('Comment not found', 404);
    throw err;
  }

  const newComment = await Comment.create({
    post: comment.post,
    author: req.user.id,
    content: req.body.content,
    parentComment: comment._id,
  });

  comment.subComments += 1;
  if (comment.author.toString() !== req.user.id) {
    comment.rank += 0.1;
  }
  await comment.save();

  // res.json(newComment);
  res.json({
    id: newComment._id,
    post: newComment.post,
    author: newComment.author,
    content: newComment.content,
    parentComment: newComment.parentComment,
    likes: newComment.likes,
    comments: newComment.subComments,
    createdAt: newComment.createdAt,
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const deleteCommentController = async (req, res) => {
  const { commentID } = req.params;

  let comment;

  try {
    comment = await Comment.findOne({ _id: commentID, author: req.user.id });
    if (!comment) throw new AppError('Not allowed delete operation', 405);
  } catch (err) {
    if (err.name === 'CastError') throw new AppError('Not allowed delete operation', 405);
    throw err;
  }

  await deleteCommentTree(comment._id);

  res.status(204).end();
};

export { commentOnPostController, commentOnCommentController, deleteCommentController };

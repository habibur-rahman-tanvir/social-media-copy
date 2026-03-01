import { AppError } from '../error/App.error.js';
import { Post } from '../model/post.model.js';
import { deletePostTree } from '../service/post.service.js';

/**
 * @type {import('express').RequestHandler}
 */
const createPost = async (req, res) => {
  let isMediaAvailable = false;
  /** @type {string} */
  const caption = req.body?.caption?.trim();

  const post = new Post({
    _id: req.post.id,
    author: req.user.id,
  });

  if (req.file?.path) {
    post.media.url = req.file.path;
    post.media.publicId = req.file.filename;
    post.media.mediaType = 'image';
    isMediaAvailable = true;
  }

  if (!isMediaAvailable && !(caption?.length > 0)) {
    throw new AppError('Must be required media or text content', 400);
  }

  post.caption = caption;

  await post.save();

  res.status(201).json({
    status: 'success',
    message: 'Post created successfully',
    postId: post._id,
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const getPost = async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit, 10) || 10, 50);
  const skip = (page - 1) * limit;

  const totalPosts = await Post.countDocuments({ author: req.user.id });

  const posts = await Post.find({ author: req.user.id })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();

  res.json({
    pagination: {
      total: totalPosts,
      page,
      limit,
      totalPages: Math.ceil(totalPosts / limit),
      hasNextPage: page * limit < totalPosts,
      hasPrevPage: page > 1,
    },
    data: posts,
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const deletePost = async (req, res) => {
  try {
    await deletePostTree(req.params.postId, req.user.id);
  } catch (err) {
    if (err.name === 'CastError') throw new AppError('Post not found', 404);
    throw err;
  }
  res.status(204).end();
};

export { createPost, getPost, deletePost };

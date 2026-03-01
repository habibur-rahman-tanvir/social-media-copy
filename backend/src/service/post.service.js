import mongoose from 'mongoose';
import { Post } from '../model/post.model.js';
import { Comment } from '../model/comment.model.js';
import { AppError } from '../error/App.error.js';
import { Reaction } from '../model/reaction.model.js';
import { cloudinary } from '../config/cloudinary.js';

const deletePostTree = async (postId, userId) => {
  const session = await mongoose.startSession();
  let mediaPublicId;

  try {
    session.startTransaction();

    const post = await Post.findOne({ _id: postId, author: userId }).session(session);
    if (!post) throw new AppError('Post not found', 404);

    mediaPublicId = post.media?.publicId;

    await Post.deleteOne({ _id: post._id }).session(session);
    await Reaction.deleteMany({ post: post._id }).session(session);
    await Comment.deleteMany({ post: post._id }).session(session);

    await session.commitTransaction();

    if (mediaPublicId) {
      await cloudinary.uploader.destroy(mediaPublicId);
    }
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
};

export { deletePostTree };

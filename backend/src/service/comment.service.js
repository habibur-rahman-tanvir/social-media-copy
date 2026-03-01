import mongoose from 'mongoose';
import { Comment } from '../model/comment.model.js';
import { Post } from '../model/post.model.js';
import { Reaction } from '../model/reaction.model.js';

const deleteCommentTree = async (commentId) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const result = await Comment.aggregate(
      [
        { $match: { _id: new mongoose.Types.ObjectId(commentId) } },
        {
          $graphLookup: {
            from: 'comments',
            startWith: '$_id',
            connectFromField: '_id',
            connectToField: 'parentComment',
            as: 'descendants',
          },
        },
        {
          $project: {
            allIds: {
              $concatArrays: [['$_id'], '$descendants._id'],
            },
          },
        },
      ],
      { session },
    );

    if (!result.length) return;

    const mainCommment = await Comment.findOne({ _id: commentId }).session(session);
    if (mainCommment.parentComment === null) {
      await Post.findOneAndUpdate(
        { _id: mainCommment.post },
        { $inc: { comments: -1, rank: -0.1 } },
        { session },
      );
    } else {
      await Comment.findOneAndUpdate(
        { _id: mainCommment.parentComment },
        { $inc: { comments: -1, rank: -0.1 } },
        { session },
      );
    }

    const commentIds = result[0].allIds;

    await Reaction.deleteMany({ targetId: { $in: commentIds } }, { session });
    await Comment.deleteMany({ _id: { $in: commentIds } }, { session });
    await session.commitTransaction();
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
};

export { deleteCommentTree };

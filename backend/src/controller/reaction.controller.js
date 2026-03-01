import { AppError } from '../error/App.error.js';
import { Post } from '../model/post.model.js';
import { Comment } from '../model/comment.model.js';
import { Reaction } from '../model/reaction.model.js';
import { ALLOWED_REACTIONS } from '../config/config.js';

// /**
//  * @type {import('express').RequestHandler}
//  */
// const placeReaction = async (req, res) => {
//   const { targetType } = req.params;
//   const { targetId } = req.params;

//   if (!['post', 'comment'].includes(targetType)) throw new AppError('Inavlid target', 400);
//   if (!['like', 'care', 'haha'].includes(req.body?.type)) throw new AppError('Inavlid type', 400);

//   let target;

//   try {
//     if (targetType === 'post') {
//       target = await Post.findOne({ _id: targetId });
//     } else if (targetType === 'comment') {
//       target = await Comment.findOne({ _id: targetId });
//     }
//     if (!target) throw new AppError('Target not found', 404);
//   } catch (err) {
//     if (err.name === 'CastError') throw new AppError('Target not found', 404);
//     throw err;
//   }

//   const oldReaction = await Reaction.findOne({ user: req.user.id, targetId, targetType });

//   if (oldReaction) {
//     target.reactions[oldReaction.type] -= 1;
//     target.reactions[req.body.type] += 1;
//     await target.save();

//     oldReaction.type = req.body.type;
//     await oldReaction.save();

//     res.json({
//       status: 'success',
//       message: 'Reacted updated successfully',
//     });
//     return;
//   }

//   const postID = targetType === 'post' ? target._id : target.post;

//   const newReaction = await Reaction.create({
//     user: req.user.id,
//     post: postID,
//     targetId: target._id,
//     targetType,
//     type: req.body.type,
//   });

//   if (!newReaction) throw new AppError('Something went wrong', 500);

//   target.reactions[req.body.type] += 1;
//   await target.save();

//   res.json({
//     status: 'success',
//     message: 'Reacted successfully',
//   });
// };

/**
 * @type {import('express').RequestHandler}
 */
const addReactionOnPost = async (req, res) => {
  const { targetId } = req.params;
  if (!ALLOWED_REACTIONS.includes(req.body?.type)) throw new AppError('Inavlid type', 400);

  let target;

  try {
    target = await Post.findOne({ _id: targetId });
    if (!target) throw new AppError('Target not found', 404);
  } catch (err) {
    if (err.name === 'CastError') throw new AppError('Target not found', 404);
    throw err;
  }

  const oldReaction = await Reaction.findOne({ user: req.user.id, targetId, targetType: 'post' });

  if (oldReaction && oldReaction.type === req.body?.type) {
    return res.json({
      status: 'success',
      message: 'Reaction placed successfully',
      currentType: oldReaction.type,
    });
  }

  if (oldReaction) {
    target.reactions[oldReaction.type] -= 1;
    target.reactions[req.body.type] += 1;
    await target.save();
    oldReaction.type = req.body.type;
    await oldReaction.save();
    return res.json({
      status: 'success',
      message: 'Reaction placed successfully',
      currentType: oldReaction.type,
    });
  }

  const newReaction = await Reaction.create({
    user: req.user.id,
    post: target._id,
    targetId: target._id,
    targetType: 'post',
    type: req.body.type,
  });

  if (!newReaction) throw new AppError('Something went wrong', 500);

  target.reactions[req.body.type] += 1;
  target.rank += 0.5;
  await target.save();

  res.json({
    status: 'success',
    message: 'Reaction placed successfully',
    currentType: newReaction.type,
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const addReactionOnComment = async (req, res) => {
  const { targetId } = req.params;
  if (!ALLOWED_REACTIONS.includes(req.body?.type)) throw new AppError('Inavlid type', 400);

  let target;

  try {
    target = await Comment.findOne({ _id: targetId });
    if (!target) throw new AppError('Target not found', 404);
  } catch (err) {
    if (err.name === 'CastError') throw new AppError('Target not found', 404);
    throw err;
  }

  const oldReaction = await Reaction.findOne({
    user: req.user.id,
    targetId,
    targetType: 'comment',
  });

  if (oldReaction && oldReaction.type === req.body?.type) {
    return res.json({
      status: 'success',
      message: 'Reaction placed successfully',
      currentType: oldReaction.type,
    });
  }

  if (oldReaction) {
    target.reactions[oldReaction.type] -= 1;
    target.reactions[req.body.type] += 1;
    await target.save();
    oldReaction.type = req.body.type;
    await oldReaction.save();
    return res.json({
      status: 'success',
      message: 'Reaction placed successfully',
      currentType: oldReaction.type,
    });
  }

  const newReaction = await Reaction.create({
    user: req.user.id,
    post: target.post,
    targetId: target._id,
    targetType: 'comment',
    type: req.body.type,
  });

  if (!newReaction) throw new AppError('Something went wrong', 500);

  target.reactions[req.body.type] += 1;
  target.rank += 0.5;
  await target.save();

  res.json({
    status: 'success',
    message: 'Reaction placed successfully',
    currentType: newReaction.type,
  });
};

// /**
//  * @type {import('express').RequestHandler}
//  */
// const removeReaction = async (req, res) => {
//   const { targetType } = req.params;
//   const { targetId } = req.params;

//   let target;

//   try {
//     if (targetType === 'post') {
//       target = await Post.findOne({ _id: targetId });
//     } else if (targetType === 'comment') {
//       target = await Comment.findOne({ _id: targetId });
//     }
//     if (!target) throw new AppError('Target not found', 404);
//   } catch (err) {
//     if (err.name === 'CastError') throw new AppError('Target not found', 404);
//     throw err;
//   }

//   const deletedReaction = await Reaction.findOneAndDelete({
//     user: req.user.id,
//     targetId,
//     targetType,
//   });

//   if (deletedReaction) {
//     target.reactions[deletedReaction.type] -= 1;
//     await target.save();
//   }
//   res.status(200).json({
//     status: 'success',
//     message: 'Reaction removed',
//   });
// };

/**
 * @type {import('express').RequestHandler}
 */
const removeReactionFromPost = async (req, res) => {
  const { targetId } = req.params;

  let target;

  try {
    target = await Post.findOne({ _id: targetId });
    if (!target) throw new AppError('Target not found', 404);
  } catch (err) {
    if (err.name === 'CastError') throw new AppError('Target not found', 404);
    throw err;
  }

  const deletedReaction = await Reaction.findOneAndDelete({
    user: req.user.id,
    targetId,
    targetType: 'post',
  });

  if (deletedReaction) {
    target.reactions[deletedReaction.type] -= 1;
    target.rank -= 0.5;
    await target.save();
  }
  res.status(200).json({
    status: 'success',
    message: 'Reaction removed',
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const removeReactionFromComment = async (req, res) => {
  const { targetId } = req.params;

  let target;

  try {
    target = await Comment.findOne({ _id: targetId });
    if (!target) throw new AppError('Target not found', 404);
  } catch (err) {
    if (err.name === 'CastError') throw new AppError('Target not found', 404);
    throw err;
  }

  const deletedReaction = await Reaction.findOneAndDelete({
    user: req.user.id,
    targetId,
    targetType: 'comment',
  });

  if (deletedReaction) {
    target.reactions[deletedReaction.type] -= 1;
    target.rank -= 0.5;
    await target.save();
  }
  res.status(200).json({
    status: 'success',
    message: 'Reaction removed',
  });
};

export {
  addReactionOnPost,
  addReactionOnComment,
  removeReactionFromPost,
  removeReactionFromComment,
};

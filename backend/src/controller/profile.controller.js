import { User } from '../model/user.model.js';
import { AppError } from '../error/App.error.js';
import { cloudinary } from '../config/cloudinary.js';

/**
 * @type {import('express').RequestHandler}
 */
const basicProfile = async (req, res) => {
  const user = await User.findOne({ _id: req.user?.id }).select('_id name email').lean();
  res.json({ id: user._id, name: user.name, email: user.email });
};

/**
 * @type {import('express').RequestHandler}
 */
const getProfieInfo = async (req, res) => {
  const user = await User.findOne({ _id: req.user?.id }).populate('numOfPost').lean();

  delete user.password;
  delete user.avatar?.publicId;

  res.json(user);
};

/**
 * @type {import('express').RequestHandler}
 */
const getProfileBio = async (req, res) => {
  const user = await User.findOne({ _id: req.user?.id }).select('_id bio').lean();
  res.json({ bio: user.bio });
};

/**
 * @type {import('express').RequestHandler}
 */
const updateProfileBio = async (req, res) => {
  const { bio } = req.body || {};
  const user = await User.findOneAndUpdate({ _id: req.user?.id }, { bio }, { new: true });
  if (!user) throw new AppError('Something went wrong');
  res.json({
    status: 'success',
    message: 'Bio Updated successfully',
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const uploadProfileAvatar = async (req, res) => {
  if (!req.file) throw new AppError('Something went wrong');
  const user = await User.findOne({ _id: req.user.id });
  user.avatar = {
    url: req.file.path,
    publicId: req.file.filename,
  };
  await user.save({ validateBeforeSave: false });
  res.status(200).json({
    status: 'success',
    message: 'User avatar updated successfully',
    avatar: user.avatar.url,
  });
};

/**
 * @type {import('express').RequestHandler}
 */
const deleteProfileAvatar = async (req, res) => {
  const user = await User.findOne({ _id: req.user.id });
  if (!user.avatar?.publicId) throw new AppError('Avatar already missing', 404);
  const result = await cloudinary.uploader.destroy(user.avatar.publicId, { invalidate: true });
  if (!result.result) throw new AppError('Something went wrong');
  user.avatar = null;
  await user.save({ validateBeforeSave: false });
  res.status(200).json({
    status: 'success',
    message: 'Avatar deleted successfully',
  });
};

export {
  basicProfile,
  getProfieInfo,
  getProfileBio,
  updateProfileBio,
  uploadProfileAvatar,
  deleteProfileAvatar,
};

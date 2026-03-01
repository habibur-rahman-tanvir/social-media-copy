import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcrypt';
import { Post } from './post.model.js';

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'User name is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
    },
    password: {
      type: String,
      minLength: [8, `{PATH} length must be gratter then or equals 8 letter`],
      maxLength: [32, `{PATH} length must be less then or equals 32 letter`],
      required: [true, 'Password required'],
    },
    bio: {
      type: String,
      maxLength: [100, `{PATH} length must be less then or equals 100 letter`],
      default: null,
    },
    avatar: {
      url: {
        type: String,
      },
      publicId: {
        type: String,
        // select: false,
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

userSchema.virtual('numOfPost', {
  ref: Post,
  localField: '_id',
  foreignField: 'author',
  count: true,
});

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.verifyPassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', userSchema);

export { User };

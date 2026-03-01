import mongoose, { Schema } from 'mongoose';

const postSchema = new Schema(
  {
    _id: {
      type: Schema.Types.ObjectId,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    caption: {
      type: String,
      trim: true,
    },
    media: {
      url: {
        type: String,
      },
      publicId: {
        type: String,
      },
      mediaType: {
        type: String,
        enum: ['image', 'video'],
      },
    },
    reactions: {
      like: { type: Number, default: 0 },
      care: { type: Number, default: 0 },
      haha: { type: Number, default: 0 },
    },
    comments: {
      type: Number,
      default: 0,
    },
    rank: {
      type: Number,
      default: 100,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Post = mongoose.model('Post', postSchema);

export { Post };

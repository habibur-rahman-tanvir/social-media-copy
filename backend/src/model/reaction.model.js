import mongoose, { Schema } from 'mongoose';
import { ALLOWED_REACTIONS } from '../config/config.js';

const reactionSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
    targetId: {
      type: Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    targetType: {
      type: String,
      enum: ['post', 'comment'],
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ALLOWED_REACTIONS,
    },
  },
  {
    timestamps: false,
    versionKey: false,
  },
);

reactionSchema.index({ user: 1, targetId: 1, targetType: 1 }, { unique: true });

const Reaction = mongoose.model('Reaction', reactionSchema);

export { Reaction };

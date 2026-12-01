import mongoose from 'mongoose';

const visitedSchema = new mongoose.Schema(
  {
    monumentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Monument',
      required: true,
    },
    visitedAt: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  { _id: false }
);

const userExplorationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    favouriteMonuments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Monument',
      },
    ],
    visitedMonuments: [visitedSchema],
    regionsExplored: {
      type: [String],
      default: [],
    },
    lastExploredAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'user_explorations',
  }
);

const UserExploration = mongoose.model('UserExploration', userExplorationSchema);

export default UserExploration;

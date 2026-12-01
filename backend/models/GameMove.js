import mongoose from 'mongoose';

const gameMoveSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'GameSession',
      required: true,
      index: true,
    },
    playerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    playerRole: {
      type: String,
      required: true,
    },
    moveNumber: {
      type: Number,
      required: true,
    },
    from: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    to: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    piece: {
      type: String,
      required: true,
    },
    capturedPiece: {
      type: String,
      default: null,
    },
    notation: {
      type: String,
      default: '',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'game_moves',
  }
);

gameMoveSchema.index({ sessionId: 1, moveNumber: 1 });

const GameMove = mongoose.model('GameMove', gameMoveSchema);

export default GameMove;

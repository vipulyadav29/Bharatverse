import mongoose from 'mongoose';

const gameSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    gameId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Game',
    },
    gameSlug: {
      type: String,
      required: true,
      enum: ['chaturanga', 'pachisi', 'moksha-patam', 'chaupar', 'alquerque', 'pallanguzhi'],
      default: 'chaturanga',
    },
    gameName: {
      type: String,
      default: 'Chaturanga',
    },
    roomCode: {
      type: String,
      uppercase: true,
      trim: true,
      index: true,
    },
    players: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          default: null,
        },
        username: {
          type: String,
          default: 'Player',
        },
        profileImage: {
          type: String,
          default: '',
        },
        role: {
          type: String, // 'white', 'black', or 'red', 'green', 'yellow', 'blue'
          required: true,
        },
        isAI: {
          type: Boolean,
          default: false,
        },
        score: {
          type: Number,
          default: 0,
        },
      },
    ],
    gameMode: {
      type: String,
      enum: [
        'vs-ai-easy',
        'vs-ai-medium',
        'vs-ai-hard',
        'local-friend',
        'online-room',
      ],
      default: 'vs-ai-medium',
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    currentTurn: {
      type: String, // 'white' or 'black'
      default: 'white',
    },
    boardState: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    moveHistory: [
      {
        moveNumber: Number,
        playerId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        playerRole: String,
        from: mongoose.Schema.Types.Mixed,
        to: mongoose.Schema.Types.Mixed,
        piece: String,
        capturedPiece: String,
        notation: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    capturedPieces: {
      white: { type: [String], default: [] },
      black: { type: [String], default: [] },
    },
    gameStatus: {
      type: String,
      enum: ['waiting', 'ongoing', 'check', 'checkmate', 'draw', 'resigned', 'completed'],
      default: 'ongoing',
    },
    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    winnerRole: {
      type: String,
      default: null, // 'white', 'black', 'draw', etc.
    },
    score: {
      type: Number,
      default: 0,
    },
    rank: {
      type: Number,
      default: 0,
    },
    result: {
      type: String,
      enum: ['win', 'loss', 'draw', 'completed', 'ongoing', 'abandoned'],
      default: 'ongoing',
    },
    pointsAwarded: {
      type: Number,
      default: 0,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
    },
    playedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'game_sessions',
  }
);

gameSessionSchema.index({ userId: 1, playedAt: -1 });
gameSessionSchema.index({ 'players.userId': 1, createdAt: -1 });
gameSessionSchema.index({ roomCode: 1, gameStatus: 1 });

const GameSession = mongoose.model('GameSession', gameSessionSchema);

export default GameSession;

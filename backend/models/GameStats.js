import mongoose from 'mongoose';

const gameStatsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    totalGames: {
      type: Number,
      default: 0,
      min: 0,
    },
    gamesWon: {
      type: Number,
      default: 0,
      min: 0,
    },
    gamesLost: {
      type: Number,
      default: 0,
      min: 0,
    },
    gamesDrawn: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalPoints: {
      type: Number,
      default: 0,
      min: 0,
    },
    chaturangaWins: {
      type: Number,
      default: 0,
      min: 0,
    },
    pachisiWins: {
      type: Number,
      default: 0,
      min: 0,
    },
    mokshaPatamWins: {
      type: Number,
      default: 0,
      min: 0,
    },
    currentStreak: {
      type: Number,
      default: 0,
      min: 0,
    },
    bestStreak: {
      type: Number,
      default: 0,
      min: 0,
    },
    rank: {
      type: Number,
      default: 1,
    },
    recentGames: [
      {
        sessionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'GameSession',
        },
        gameSlug: String,
        gameName: String,
        opponentName: String,
        result: {
          type: String,
          enum: ['won', 'lost', 'draw'],
        },
        pointsEarned: Number,
        playedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
    collection: 'game_stats',
  }
);

gameStatsSchema.index({ totalPoints: -1, gamesWon: -1 });

const GameStats = mongoose.model('GameStats', gameStatsSchema);

export default GameStats;

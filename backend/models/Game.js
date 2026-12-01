import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema(
  {
    gameName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    gameSlug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    gameType: {
      type: String,
      required: true,
      default: 'Strategy',
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default: '/assets/art-bharat-games.png',
    },
    iconName: {
      type: String,
      default: 'Crown',
    },
    history: {
      origin: { type: String, default: 'India' },
      period: { type: String, default: '6th Century CE' },
      type: { type: String, default: 'Strategy' },
      fullHistory: { type: String, default: '' },
      culturalSignificance: { type: String, default: '' },
      piecesDescription: [
        {
          name: String,
          sanskritName: String,
          role: String,
          chessEquivalent: String,
          movementDescription: String,
          icon: String,
        },
      ],
    },
    rules: {
      type: [String],
      default: [],
    },
    tutorialSteps: [
      {
        stepNumber: Number,
        title: String,
        content: String,
        pieceFocus: String,
        tip: String,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
    collection: 'games',
  }
);

const Game = mongoose.model('Game', gameSchema);

export default Game;

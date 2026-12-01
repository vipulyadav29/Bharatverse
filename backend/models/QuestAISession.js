import mongoose from 'mongoose';

const questAISessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    messages: [
      {
        role: {
          type: String,
          enum: ['user', 'model', 'system'],
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    lastInteractionId: {
      type: String,
      default: null,
    },
    lastActive: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'quest_ai_sessions',
  }
);

questAISessionSchema.index({ userId: 1, lastActive: -1 });

const QuestAISession = mongoose.model('QuestAISession', questAISessionSchema);

export default QuestAISession;

import mongoose from 'mongoose';
const MatchSchema = new mongoose.Schema({
  mode: { type: String, enum: ['local', 'ai'], required: true },
  result: { type: String, enum: ['X', 'O', 'draw'], required: true },
  moves: { type: Number, min: 0, max: 9, default: 0 },
  board: { type: [String], default: [] }
}, { timestamps: true });
export default mongoose.model('Match', MatchSchema);

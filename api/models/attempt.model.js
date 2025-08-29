import mongoose from 'mongoose';

const AnswerSchema = new mongoose.Schema({
  qid: String,
  text: String
}, { _id: false });

const DetailSchema = new mongoose.Schema({
  qid: String,
  hits: Number,
  total: Number,
  llmScore: Number,
  comments: String
}, { _id: false })

const AttemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  drillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Drill' },
  answers: [AnswerSchema],
  score: Number, 
  method: { type: String, enum: ['keyword', 'llm', 'hybrid'], default: 'keyword'},
  details: [DetailSchema]
}, { timestamps: { createdAt: true, updatedAt: false } });

AttemptSchema.index({ userId: 1, createdAt: -1 });

const Attempt = mongoose.model('Attempt', AttemptSchema);
export default Attempt;

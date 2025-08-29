import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  id: String,
  prompt: String,
  keywords: [String],
  answer_guideline: String,
  topic: String
}, { _id: false });

const AiMetaSchema = new mongoose.Schema({
  generated: { type: Boolean, default: false},
  company: String,
  provider: String,
  model: String,
  promptHash: String,
  temperature: Number
}, { _id: false })

const DrillSchema = new mongoose.Schema({
  title: String,
  difficulty: String,
  tags: [String],
  questions: [QuestionSchema],
  aiMeta: AiMetaSchema
}, { versionKey: false });

DrillSchema.index({ tags: 1, difficulty: 1 });
DrillSchema.index({ 'questions.topic': 1 });

const Drill = mongoose.model('Drill', DrillSchema);

export default Drill;

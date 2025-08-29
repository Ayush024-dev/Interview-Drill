import mongoose from "mongoose";

const questions = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  prompt: {
    type: String,
    required: true
  },
  keywords: [{
    type: String
  }]
},{_id: false})

const drillSchema= new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    required: true
  },
  tags: [{
    type: String
  }],
  questions: [questions]
})

const Drill = mongoose.model("Drill", drillSchema);

export default Drill;
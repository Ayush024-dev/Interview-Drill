import Drill from "../models/drill.model.js";
import { generateDrill } from "../services/ai.service.js";
import ttlCache from "../utils/cache.js";
import z from "zod";

const listCache = ttlCache(60000); //60s

const drillSchema = z.object({
  topic: z.string(),
  difficulty: z.enum(["Easy", "Medium", "Hard", "Mixed"]),
  count: z.number().min(1).max(10),
});

export const getDrills = async (req, res) => {
  try {
    const cached = listCache.get();
    if(cached) return res.json(cached);
    const drills = await Drill.find().lean();
    // console.log(drills)
    listCache.set(drills);
    res.json(drills);
  } catch (error) {
    console.log(error);
    res.json(
      {message: error?.message || "Could not get Drills!!"}
    )
  }
};

export const getDrillById = async (req, res) => {
  try {
    const drill = await Drill.findById(req.params.id).lean();
    if (!drill) return res.status(404).json({ error: { code:'NOT_FOUND', message:'Drill not found' }});
    res.json(drill);
  } catch (error) {
    console.log(error);
    res.json(
      {message: error?.message || "Could not get Drills!!"}
    )
  }
};

export const GenerateDrill = async (req, res) =>{
  try {
    console.log(req.body);
    const { topic, difficulty, count } = drillSchema.parse(req.body);
    
    const questions = await generateDrill({topic: topic, difficulty: difficulty, count: count});

    const tags = questions.tags;
    const QuestionArray = questions.questions;
    

    const newDrill = await Drill.create({
      title: `${topic} Interview questions`,
      difficulty: difficulty,
      tags: tags,
      questions: QuestionArray
    })

    res.json({ drillId: newDrill._id, questions})
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

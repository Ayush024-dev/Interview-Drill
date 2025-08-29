import Attempt from '../models/attempt.model.js';
import z from 'zod';
import Drill from '../models/drill.model.js';

const submitSchema = z.object({
  drillId: z.string(),
  answers: z.array(z.object(
    {
      qid: z.string(),
      text: z.string(),
    }
  )).length(5)
});

export const submitAttempt = async (req, res) => {
  try {
    const { drillId, answers } = submitSchema.parse(req.body);
    const drill = await Drill.findById(drillId).lean();

    if(!drill) return res.status(400).json({error: { code: 'BAD_DRILL', message: 'Invalid Drill Id'}});

    const map = new Map(answers.map(a => [a.qid, a.text || '']));
    const totalKeywords = drill.questions.reduce((sum, q) => sum + q.keywords.length, 0);

    let hits = 0;
    for (const q of drill.questions) {
      const text = (map.get(q.id) || '').toLowerCase();
      for(const kw of q.keywords) {
        if (text.includes(kw.toLowerCase())) hits++;
      }
    }

    const score = Math.round((hits / Math.max(totalKeywords, 1)) * 100);
    
    const attempt = await Attempt.create({
      userId: req.uid,
      drillId,
      answers,
      score
    });
    res.json({ score, attemptId: attempt._id });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error?.message || "Could not create attempt!!"})
  }
};

export const getUserAttempts = async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit || 5), 20);
    const rows = await Attempt.find({ userId: req.uid })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('_id drillId score createdAt')
      .lean();
    res.json(rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error?.message || "Error fetching your attempts!!"});
  }
};

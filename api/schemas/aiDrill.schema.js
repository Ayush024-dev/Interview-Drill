import { z } from 'zod';

export const  GenerateDrillReq = z.object({
    topics: z.array(z.string().min(2)).min(1).max(5),
    difficulty: z.enum(['easy', 'medium', 'hard', 'mixed']),
    company: z.string().min(2).max(40).optional().default('general'),
    count: z.number().int().min(1).max(10).default(5)
});


export const AiDrillQuestion = z.object({
    id: z.string().min(1),                       
    prompt: z.string().min(10),
    topic: z.string().min(2),
    keywords: z.array(z.string().min(2)).min(2), 
    answer_guideline: z.string().min(10)         
});

export const AiDrill = z.object({
    title: z.string().min(5),
    difficulty: z.enum(['easy','medium','hard','mixed']),
    company: z.string().min(2),
    tags: z.array(z.string()).default([]),
    questions: z.array(AiDrillQuestion).length(5)
});

export const AiRubric = z.object({
    per_question: z.array(z.object({
      id: z.string(),
      criteria: z.array(z.object({
        label: z.string(),
        weight: z.number().min(0).max(1)
      })).min(1)
    })).length(5)
});

export const GenerateDrillResult = z.object({
    drill: AiDrill,
    rubric: AiRubric.optional(),
    providerMeta: z.object({
      provider: z.string(),
      model: z.string(),
      promptHash: z.string(),
      temperature: z.number()
    }).optional()
});
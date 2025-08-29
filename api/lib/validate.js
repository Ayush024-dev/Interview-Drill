import { ZodError } from 'zod';

export function parseOrThrow(schema, payload) {
  try {
    return schema.parse(payload);
  } catch (e) {
    if (e instanceof ZodError) {
      const issues = e.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ');
      const err = new Error(`Validation failed: ${issues}`);
      err.status = 400;
      err.code = 'VALIDATION_ERROR';
      throw err;
    }
    throw e;
  }
}

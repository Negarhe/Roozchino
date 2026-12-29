import { z } from 'zod'

export const taskTitleSchema = z
  .string()
  .trim()
  .min(1, 'عنوان کار را وارد کنید.')

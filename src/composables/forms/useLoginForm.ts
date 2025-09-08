import { useForm } from '../useForm'
import { z } from 'zod/v4'

export const useLoginForm = () => {
  const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(8),
  })

  return useForm(loginSchema, {
    email: '',
    password: '',
  })
}

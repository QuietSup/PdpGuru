import { useForm } from '../useForm'
import { z } from 'zod/v4'

export const useSignupForm = () => {
  const signupSchema = z.object({
    email: z.email(),
    password: z.string().min(8),
    confirmPassword: z.string(),
  }).refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

  return useForm(signupSchema, {
    email: '',
    password: '',
    confirmPassword: '',
  })
}

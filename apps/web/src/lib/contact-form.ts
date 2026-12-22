import { z } from 'zod'
import { contactRequestInputSchema } from '@strimz/shared-types'

const { company } = contactRequestInputSchema.shape

// An empty input sends '', which the API's optional company would reject.
export const contactFormSchema = contactRequestInputSchema.extend({
  company: z.preprocess(
    (value: string | undefined) => (value?.trim() === '' ? undefined : value),
    company,
  ),
})

export type ContactFormValues = z.output<typeof contactFormSchema>

export const contactErrorMap: z.core.$ZodErrorMap = (issue) => {
  const field = issue.path?.[0]
  const tooBig = issue.code === 'too_big'
  switch (field) {
    case 'name':
      return tooBig ? 'Keep your name under 120 characters.' : 'Enter your name.'
    case 'email':
      return 'Enter an email we can reply to.'
    case 'company':
      return 'Keep the company name under 120 characters.'
    case 'message':
      if (tooBig) return 'Keep your message under 4,000 characters.'
      return typeof issue.input === 'string' && issue.input.trim() !== ''
        ? 'Add a little more detail (20 characters or more).'
        : 'Tell us a little about what you need.'
    default:
      return undefined
  }
}

import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { SubscriptionsMock } from '@/components/marketing/home/billing-mocks'

// Visitors read "Pro plan, $49 a month" as Strimz's own price.
describe('subscriptions mock', () => {
  const text = renderToString(<SubscriptionsMock />)
    .replace(/<!-- -->/gu, '')
    .replace(/<[^>]+>/gu, ' ')
    .replace(/\s+/gu, ' ')

  it("shows the plan as the merchant's, paid by their customers", () => {
    expect(text).toContain('Your Pro plan')
    expect(text).toContain('USDC a month from each customer')
    expect(text).toMatch(/Your customer approved once in April/u)
  })
})

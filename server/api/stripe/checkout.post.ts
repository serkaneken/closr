import Stripe from 'stripe'
import { serverSupabaseUser } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const stripe = new Stripe(config.stripeSecretKey)

  const user = await serverSupabaseUser(event)
  if (!user) {
    throw createError({ statusCode: 401, message: 'Giriş yapılmamış.' })
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'subscription',
    line_items: [{
      price: process.env.STRIPE_PRO_PRICE_ID,
      quantity: 1,
    }],
    success_url: `${process.env.APP_URL}/app/prep?upgraded=true`,
    cancel_url: `${process.env.APP_URL}/pricing`,
    metadata: { userId: user.id }
  })

  return { url: session.url }
})

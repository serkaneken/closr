import Anthropic from '@anthropic-ai/sdk'
import { serverSupabaseClient, serverSupabaseUser } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)
  const { prompt, tool, country = 'TR' } = body

  const user = await serverSupabaseUser(event)
  if (!user) {
    throw createError({ statusCode: 401, message: 'Giriş yapılmamış.' })
  }

  const supabase = await serverSupabaseClient(event)

  const thisMonth = new Date()
  thisMonth.setDate(1)
  thisMonth.setHours(0, 0, 0, 0)

  const { count } = await supabase
    .from('usage')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('tool', tool)
    .gte('created_at', thisMonth.toISOString())

  const { data: profile } = await supabase
    .from('profiles')
    .select('plan')
    .eq('id', user.id)
    .single()

  const limit = profile?.plan === 'pro' ? Infinity : 10
  if ((count ?? 0) >= limit) {
    throw createError({ statusCode: 429, message: "Aylık limit doldu. Pro'ya geç." })
  }

  const client = new Anthropic({ apiKey: config.anthropicKey })
  const message = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }]
  })

  const text = message.content[0].type === 'text' ? message.content[0].text : ''

  await supabase.from('usage').insert({
    user_id: user.id,
    tool,
    country
  })

  return { text }
})

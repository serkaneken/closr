import { serverSupabaseClient, serverSupabaseUser } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const user = await serverSupabaseUser(event)
  if (!user) {
    throw createError({ statusCode: 401, message: 'Giriş yapılmamış.' })
  }

  const supabase = await serverSupabaseClient(event)

  const thisMonth = new Date()
  thisMonth.setDate(1)
  thisMonth.setHours(0, 0, 0, 0)

  const { data } = await supabase
    .from('usage')
    .select('tool')
    .eq('user_id', user.id)
    .gte('created_at', thisMonth.toISOString())

  const counts: Record<string, number> = { prep: 0, objection: 0, followup: 0 }
  data?.forEach(row => {
    counts[row.tool] = (counts[row.tool] ?? 0) + 1
  })

  return counts
})

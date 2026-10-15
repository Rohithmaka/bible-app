// Supabase Edge Function: daily-sync
// Triggered on schedule to refresh community stats and verify devotional daily caches.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

Deno.serve(async (req) => {
  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const today = new Date().toISOString().split('T')[0]
    const { data: devotion, error } = await supabaseClient
      .from('daily_devotions')
      .select('*')
      .eq('devotion_date', today)
      .single()

    if (error && error.code !== 'PGRST116') {
      return new Response(JSON.stringify({ error: error.message }), { status: 500 })
    }

    return new Response(
      JSON.stringify({
        status: 'ok',
        date: today,
        hasDevotion: Boolean(devotion),
      }),
      { headers: { 'Content-Type': 'application/json' } }
    )
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 })
  }
})

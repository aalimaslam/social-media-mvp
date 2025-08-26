import { createClient } from 'jsr:@supabase/supabase-js'

// The function is triggered by a cron job, so it doesn't need to handle a request body.
Deno.serve(async () => {
  try {
    // Create a Supabase client with the service role key
    const supabaseClient = createClient(
      // Supabase API URL and anon key are available as environment variables.
      // For elevated access, use the service role key.
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // 1. Fetch due posts
    const now = new Date().toISOString()
    const { data: posts, error: postsError } = await supabaseClient
      .from('posts')
      .select('*')
      .eq('status', 'scheduled')
      .lt('scheduled_at', now)

    if (postsError) {
      throw postsError
    }

    if (!posts || posts.length === 0) {
      console.log('No posts to publish.')
      return new Response('OK')
    }

    console.log(`Found ${posts.length} posts to publish.`)

    // 2. Process each post
    for (const post of posts) {
      // In a real scenario, you would fetch the social account credentials here
      // and use them to post to the social media API.
      // For now, we'll just simulate a successful post.
      console.log(`Publishing post ${post.id} to ${post.social_platform}...`)

      // 3. Update the post status
      const { error: updateError } = await supabaseClient
        .from('posts')
        .update({ status: 'posted', posted_at: new Date().toISOString() })
        .eq('id', post.id)

      if (updateError) {
        console.error(`Failed to update post ${post.id}:`, updateError)
        // You might want to set the status to 'failed' here
      } else {
        console.log(`Successfully published post ${post.id}.`)
      }
    }

    return new Response('OK')
  } catch (error) {
    console.error('An error occurred:', error)
    return new Response(`Error: ${error.message}`, { status: 500 })
  }
})

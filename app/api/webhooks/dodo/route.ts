// app/api/webhooks/dodo/route.ts
import { Webhooks } from '@dodopayments/nextjs'
import { WebhookPayload } from '@dodopayments/nextjs/types'
// I will need to import the supabase client here later
// import { supabase } from '@/lib/supabase'

export const POST = Webhooks({
  webhookKey: process.env.DODO_PAYMENTS_WEBHOOK_KEY!,
  onSubscriptionActive: async (payload: WebhookPayload) => {
    console.log('Subscription active:', payload);
    // Here I will add logic to update the user's subscription status in Supabase
    // const { customer } = payload;
    // const { data, error } = await supabase
    //   .from('users')
    //   .update({ subscription_status: 'active' })
    //   .eq('dodo_customer_id', customer.customer_id)
  },
  onSubscriptionRenewed: async (payload: WebhookPayload) => {
    console.log('Subscription renewed:', payload);
    // Handle subscription renewal
  },
  onSubscriptionCancelled: async (payload: WebhookPayload) => {
    console.log('Subscription cancelled:', payload);
    // Handle subscription cancellation
  },
});

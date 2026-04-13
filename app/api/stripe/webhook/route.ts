import { NextRequest, NextResponse } from "next/server";

/**
 * Stripe webhook handler — placeholder for production use.
 * For localhost MVP, purchases are handled client-side via success URL redirect.
 * This will be wired up when deployed to Vercel with a public webhook URL.
 */
export async function POST(req: NextRequest) {
  const body = await req.text();

  // eslint-disable-next-line no-console
  console.log("[Stripe Webhook] Received event (not processed in dev mode):", body.slice(0, 100));

  return NextResponse.json({ received: true });
}

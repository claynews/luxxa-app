import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { priceId, mode } = (await req.json()) as {
      priceId: string;
      mode: "subscription" | "payment";
    };

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    // Try to get authenticated user from Supabase session
    let userId: string | undefined;
    try {
      const cookieStore = cookies();
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        { cookies: { getAll() { return cookieStore.getAll(); }, setAll() {} } }
      );
      const { data: { user } } = await supabase.auth.getUser();
      userId = user?.id;
    } catch { /* not logged in */ }

    const session = await stripe.checkout.sessions.create({
      mode,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${siteUrl}/pricing?success=true&session_id={CHECKOUT_SESSION_ID}&priceId=${priceId}`,
      cancel_url: `${siteUrl}/pricing?canceled=true`,
      metadata: userId ? { userId, priceId } : { priceId },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Stripe error";
    // eslint-disable-next-line no-console
    console.error("[Stripe] Checkout error:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

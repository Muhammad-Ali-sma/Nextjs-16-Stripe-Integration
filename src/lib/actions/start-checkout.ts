"use server";

import { redirect } from "next/navigation";
import { PACKAGES, PkgTierType } from "../constants/package-tier";
import { stripe } from "../stripe/server";

export async function startCheckout(prev: unknown, formData: FormData) {
    let url;
    try {
        const pkgTier = formData.get('packageTier') as PkgTierType;

        if (!pkgTier || !PACKAGES[pkgTier]) return { error: 'Invalid package tier' };

        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            line_items: [
                {
                    price: PACKAGES[pkgTier].stripePriceId,
                    quantity: 1
                }
            ],
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/start`,
            metadata: {
                packageTier: pkgTier
            },
            customer_creation: 'always',
            billing_address_collection: 'auto',
            phone_number_collection: {
                enabled: true
            },
        });
        url = session.url;
    } catch (err) {
        return { error: (err instanceof Error) ? err.message : 'Failed to checkout, please try again later' };
    }
    if (url) {
        redirect(url);
    }
}
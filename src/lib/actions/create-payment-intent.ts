"use server";
import { stripe } from "@/lib/stripe/server";
import { PACKAGES, PkgTierType } from "../constants/package-tier";


export async function createPaymentIntent(prev: unknown, formData: FormData): Promise<{ clientSecret?: string; error?: string }> {
    try {
        const pkgTier = formData.get('packageTier');

        if (typeof pkgTier !== "string" || !(pkgTier in PACKAGES)) return { error: "Invalid package tier" };

        const pkg = PACKAGES[pkgTier as PkgTierType];

        const paymentIntent = await stripe.paymentIntents.create({
            amount: pkg.price * 100,
            currency: 'usd',
            automatic_payment_methods: {
                enabled: true,
            },
            metadata: {
                packageTier: pkgTier
            }
        });
        if (!paymentIntent.client_secret) return { error: 'Failed to create payment intent, please try again later' };

        return { clientSecret: paymentIntent.client_secret };
    } catch (err) {
        return { error: (err instanceof Error) ? err.message : 'Failed to create payment intent, please try again later' };
    }
}
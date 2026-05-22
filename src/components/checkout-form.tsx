"use client";

import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { SubmitEvent, useState } from "react";

export function CheckoutForm() {
    const stripe = useStripe();
    const elements = useElements();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        setLoading(true);
        setError(null);

        const result = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`,
            },
            redirect: "always",
        });

        if (result.error) {
            setError(result.error.message || "Payment failed");
            setLoading(false);
            return;
        }

        setLoading(false);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4"
        >
            <PaymentElement />

            {error && (
                <div className="text-red-500 text-sm">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={!stripe || loading}
                className="w-full rounded-md bg-black px-4 py-3 text-white disabled:opacity-50"
            >
                {loading ? "Processing..." : "Pay Now"}
            </button>
        </form>
    );
}
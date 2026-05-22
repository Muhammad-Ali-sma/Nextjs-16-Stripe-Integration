'use client';
import { CheckoutForm } from "@/components/checkout-form";
import { StripeProvider } from "@/components/stripe-provider";
import { createPaymentIntent } from "@/lib/actions/create-payment-intent";
import { PACKAGES } from "@/lib/constants/package-tier";
import { useActionState } from "react";

export default function Home() {
  const [state, action, isPending] = useActionState(createPaymentIntent, { clientSecret: '', error: '' });
  
  console.log("first", state?.clientSecret)
  return (
    <main className="mx-auto max-w-lg p-6">
      <h1 className="mb-6 text-3xl font-bold">Select Package</h1>
      <form action={action}>
        {Object.values(PACKAGES).map(pkg => (
          <button key={pkg.id} disabled={isPending || !!state?.clientSecret} name='packageTier' value={pkg.id} className='disabled:opacity-50 border border-gray-300 p-3' type="submit">{pkg.name}</button>
        ))}
      </form>
      {state?.error && <div className='text-red-500'>{state.error}</div>}
      {state?.clientSecret &&
        <StripeProvider clientSecret={state?.clientSecret}>
          <CheckoutForm />
        </StripeProvider>
      }
    </main>
  )
}

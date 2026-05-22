'use client';
import { startCheckout } from "@/lib/actions/start-checkout";
import { PACKAGES } from "@/lib/constants/package-tier";
import { useActionState } from "react";

export default function Page() {
    const [state, action, isPending] = useActionState(startCheckout, { error: '' });

    return (
        <div>
            <form action={action}>
                {Object.values(PACKAGES).map(pkg=>(
                    <button key={pkg.id} disabled={isPending} name='packageTier' value={pkg.id} className='disabled:opacity-50 border border-gray-300 p-3' type="submit">{pkg.name}</button>
                ))}
            </form>
            {state?.error && <div className='text-red-500'>{state?.error}</div>}
        </div>

    )
}
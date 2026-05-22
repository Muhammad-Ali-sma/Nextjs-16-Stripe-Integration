import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "@/lib/stripe/client";
import { ReactNode } from "react";

interface Props {
    children: ReactNode;
    clientSecret: string;
}

export function StripeProvider({ children, clientSecret }: Props) {
    return (
        <Elements
            stripe={stripePromise}
            options={{
                clientSecret,
                appearance: {
                    theme: "night",
                    variables: {
                        colorText: "#fff"
                    }
                }
            }}
        >
            {children}
        </Elements >
    );
}
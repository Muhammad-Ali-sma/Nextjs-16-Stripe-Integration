// import { PACKAGES } from "@/lib/constants/package-tier";
// import { resend } from "@/lib/resend/resend";
import { stripe } from "@/lib/stripe/server";
// import { supabaseAdmin } from "@/lib/supabase/admin";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: Request) {
    try {
        const payload = await req.text();
        const sig = (await headers()).get('stripe-signature')!;
        let event;
                console.log("sig", sig);

        try {
            event = stripe.webhooks.constructEvent(payload, sig, endpointSecret);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error';
            return NextResponse.json(
                { message: `Webhook Error: ${errorMessage}` },
                { status: 400 }
            );
        }
                console.log("event", event);
        switch (event.type) {
            case "payment_intent.succeeded": {
                const paymentIntent = event.data.object as Stripe.PaymentIntent;

                if (paymentIntent.status !== 'succeeded') {
                    return NextResponse.json(
                        { message: 'Payment not completed' },
                        { status: 200 }
                    );
                }

                const pkgTier = paymentIntent.metadata?.packageTier;
                console.log("pkgTier", pkgTier);
                console.log("Payment success", paymentIntent.id);

                // Update database
                // Mark order paid
                // Send email
                // Trigger fulfillment

                break;
            }

            case "payment_intent.payment_failed": {
                console.log("Payment failed");
                break;
            }
        }

        return NextResponse.json({ message: 'Received' }, { status: 200 });

    } catch (err) {
        const error = err instanceof Error ? err.message : 'Something went wrong';
        console.error('error', error);

        return NextResponse.json(
            { error },
            { status: 500 }
        );
    }
}



// export async function POST(req: Request) {
//     try {
//         const payload = await req.text();
//         const sig = (await headers()).get('stripe-signature')!;
//         let event;

//         try {
//             event = stripe.webhooks.constructEvent(payload, sig, endpointSecret);
//         } catch (err) {
//             const errorMessage = err instanceof Error ? err.message : 'Unknown error';
//             return NextResponse.json(
//                 { message: `Webhook Error: ${errorMessage}` },
//                 { status: 400 }
//             );
//         }
//         if (event.type === 'checkout.session.completed') {
//             const session = event.data.object as Stripe.Checkout.Session;

//             if (session.payment_status !== 'paid') {
//                 return NextResponse.json(
//                     { message: 'Payment not completed' },
//                     { status: 200 }
//                 );
//             }
//             const { data: existingOrder } = await supabaseAdmin
//                 .from('orders')
//                 .select('id')
//                 .eq('stripe_session_id', session.id)
//                 .maybeSingle();

//             if (existingOrder) {
//                 return NextResponse.json(
//                     { message: 'Order already exists' },
//                     { status: 200 }
//                 );
//             }

//             const pkgTier = session.metadata?.packageTier;
//             const customerDetails = session.customer_details;
//             const customerEmail = customerDetails?.email;

//             if (!pkgTier || !(pkgTier in PACKAGES)) {
//                 throw new Error('Invalid package tier');
//             }
//             if (!customerEmail) {
//                 throw new Error('Customer email is required');
//             }

//             const validPkgTier = pkgTier as keyof typeof PACKAGES;
//             const { data, error } = await supabaseAdmin.from('orders').insert({
//                 package_tier: pkgTier,
//                 family_email: customerEmail,
//                 family_phone: customerDetails?.phone || undefined,
//                 family_name: customerDetails?.name || 'Customer',
//                 max_revisions: PACKAGES[validPkgTier].maxRevisions,
//                 stripe_session_id: session.id
//             }).select('id,token,family_email').single();

//             if (error) {
//                 throw new Error('Failed to create order');
//             }
//             try {
//                 const intakeUrl = `${process.env.NEXT_PUBLIC_APP_URL}/intake/${data.token}`;
//                 resend.emails.send({
//                     from: `Memorial Songs <${process.env.RESEND_FROM_EMAIL!}>`,
//                     to: data.family_email,
//                     subject: 'Complete Your Memorial Song Intake',
//                     html: `<p>Thank you for your order.</p>
//                         <p>
//                             Complete your intake form here:
//                         </p>
//                         <a href="${intakeUrl}">${intakeUrl}</a>
//                     `
//                 });
//             } catch (err) {
//                 console.error('Email failed', err);
//             }
//         }

//         return NextResponse.json({ message: 'Received' }, { status: 200 });

//     } catch (err) {
//         const error = err instanceof Error ? err.message : 'Something went wrong';
//         console.error('error', error);

//         return NextResponse.json(
//             { error },
//             { status: 500 }
//         );
//     }
// }
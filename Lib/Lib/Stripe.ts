lib/stripe.ts & lib/paypalClient.ts

// lib/stripe.ts
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-08-27" });
export default stripe;

// lib/paypalClient.ts
import checkoutNodeJssdk from "@paypal/checkout-server-sdk";

const environment =
  process.env.PAYPAL_MODE === "live"
    ? new checkoutNodeJssdk.core.LiveEnvironment(process.env.PAYPAL_CLIENT_ID!, process.env.PAYPAL_CLIENT_SECRET!)
    : new checkoutNodeJssdk.core.SandboxEnvironment(process.env.PAYPAL_CLIENT_ID!, process.env.PAYPAL_CLIENT_SECRET!);

const client = new checkoutNodeJssdk.core.PayPalHttpClient(environment);
export default client;


This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev


# or
yarn dev
# or
pnpm dev

# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Razorpay Payment Integration Setup

This project includes Razorpay payment integration. To enable payments:

1. **Get your Razorpay API keys:**
   - Sign up at [Razorpay Dashboard](https://dashboard.razorpay.com/)
   - Go to Settings → API Keys
   - Generate Test Keys (for development) or Live Keys (for production)

2. **Create a `.env.local` file in the root directory:**
   ```env
   # Razorpay Configuration
   NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
   RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

3. **Important Notes:**
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID` is used in the frontend (can be exposed)
   - `RAZORPAY_KEY_SECRET` is only used server-side (NEVER expose this)
   - For testing, use Test Keys (starts with `rzp_test_`)
   - For production, use Live Keys (starts with `rzp_live_`)

4. **Restart your development server** after adding the environment variables:
   ```bash
   npm run dev
   ```

## Payment Flow

The payment integration follows this secure flow:
1. User selects a plan and clicks "Join Our Classes"
2. Frontend calls `/api/razorpay/create-order` to create a Razorpay order
3. Razorpay checkout modal opens with the order
4. User completes payment
5. Frontend calls `/api/razorpay/verify-payment` to verify the payment signature
6. On success, user is redirected to classes page

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

**Remember to add your Razorpay environment variables in Vercel's project settings:**
- Settings → Environment Variables
- Add `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

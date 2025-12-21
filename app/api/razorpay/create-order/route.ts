import { NextRequest, NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import crypto from 'crypto';

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, currency, planId, planLabel } = body;

    // Validate input
    if (!amount || !currency || !planId) {
      return NextResponse.json(
        { error: 'Missing required fields: amount, currency, planId' },
        { status: 400 }
      );
    }

    // Validate Razorpay keys
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;
    if (!keyId || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        { error: 'Razorpay keys are not configured' },
        { status: 500 }
      );
    }

    // Create order in Razorpay
    const options = {
      amount: amount, // Amount in smallest currency unit (paise for INR, cents for USD)
      currency: currency,
      receipt: `receipt_${Date.now()}_${planId}`,
      notes: {
        planId: planId,
        planLabel: planLabel || planId,
        source: 'yoga-flow-web',
      },
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    );
  }
}


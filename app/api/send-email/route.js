// import { EmailTemplate } from '../../../components/EmailTemplate';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { EmailTemplate } from '/app/_components/email-template';
export async function POST() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'Email is not configured: RESEND_API_KEY is missing.' },
      { status: 503 },
    );
  }
  const resend = new Resend(apiKey);
  try {
    const data = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: ['shireff14@gmail.com'],
      subject: 'E-Commerce',
      react: EmailTemplate({ firstName: 'For Trusting Us' }),
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error });
  }
}
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const { name, phone, requirement, message, email } = data;

    if (!name || !phone || !requirement) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Process the quote request here
    // In a real application, you would send an email via Nodemailer, SendGrid, Resend, etc.
    
    console.log("=== NEW QUOTE REQUEST ===");
    console.log(`Name: ${name}`);
    console.log(`Phone: ${phone}`);
    console.log(`Email: ${email || 'N/A'}`);
    console.log(`Requirement: ${requirement}`);
    console.log(`Message: ${message}`);
    console.log("=========================");

    return NextResponse.json({ message: 'Request received successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error processing quote request:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone, type, subject, message } = body;

        // Validate required fields
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Create a transporter
        // Note: In production, use environment variables for these values
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.example.com',
            port: parseInt(process.env.SMTP_PORT || '587'),
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER || 'user',
                pass: process.env.SMTP_PASS || 'pass',
            },
        });

        // Email content
        const mailOptions = {
            from: process.env.SMTP_FROM || '"Inspire Website" <website@inspireintl.com.np>',
            to: 'info@inspireintl.com.np',
            replyTo: email,
            subject: `New Contact Form Submission: ${subject}`,
            html: `
        <h2>New Message from Inspire Website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>User Type:</strong> ${type}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <br/>
        <h3>Message:</h3>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
        };

        // If SMTP is not configured, just log the email (for development/demo)
        if (!process.env.SMTP_HOST) {
            console.log('----------------------------------------');
            console.log('MOCK EMAIL SENDING (SMTP not configured)');
            console.log('To:', mailOptions.to);
            console.log('Subject:', mailOptions.subject);
            console.log('Body:', mailOptions.html);
            console.log('----------------------------------------');

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            return NextResponse.json(
                { message: 'Message received (Mock mode)' },
                { status: 200 }
            );
        }

        // Send email
        await transporter.sendMail(mailOptions);

        return NextResponse.json(
            { message: 'Message sent successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json(
            { error: 'Failed to send message' },
            { status: 500 }
        );
    }
}

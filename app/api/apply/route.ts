import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const name = formData.get('name') as string;
        const phone = formData.get('phone') as string;
        const email = formData.get('email') as string;
        const jobTitle = formData.get('jobTitle') as string;
        const interestedCountry = formData.get('interestedCountry') as string;
        const experience = formData.get('experience') as string;
        const licenseType = formData.get('licenseType') as string;
        const qualifications = formData.get('qualifications') as string;
        const cv = formData.get('cv') as File | null;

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

        // Prepare email content
        let htmlContent = `
      <h2>New Job Application</h2>
      <p><strong>Job Title:</strong> ${jobTitle}</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email || 'Not provided'}</p>
    `;

        if (interestedCountry) {
            htmlContent += `<p><strong>Interested Country:</strong> ${interestedCountry}</p>`;
        }

        if (licenseType) {
            htmlContent += `<p><strong>Driving License:</strong> ${licenseType}</p>`;
        }

        if (qualifications) {
            htmlContent += `<p><strong>Qualifications:</strong> ${qualifications}</p>`;
        }

        if (experience) {
            htmlContent += `
        <h3>Experience</h3>
        <p style="white-space: pre-wrap;">${experience}</p>
      `;
        }

        const mailOptions: any = {
            from: process.env.SMTP_FROM || '"Inspire Landing" <noreply@example.com>',
            to: 'recruitment@inspire.com', // Replace with actual recipient
            subject: `New Job Application: ${jobTitle} - ${name}`,
            html: htmlContent,
        };

        // Add attachment only if CV is provided
        if (cv && cv.size > 0) {
            const buffer = Buffer.from(await cv.arrayBuffer());
            mailOptions.attachments = [
                {
                    filename: cv.name,
                    content: buffer,
                },
            ];
        }

        // Send email
        // In a real environment with valid SMTP credentials, this would send the email.
        // For now, we'll simulate success if credentials aren't set or log the attempt.
        if (process.env.SMTP_HOST) {
            await transporter.sendMail(mailOptions);
        } else {
            console.log('Mock Email Sent:', JSON.stringify(mailOptions, null, 2));
        }

        return NextResponse.json({ message: 'Application submitted successfully' }, { status: 200 });
    } catch (error) {
        console.error('Error processing application:', error);
        return NextResponse.json(
            { error: 'Failed to process application' },
            { status: 500 }
        );
    }
}

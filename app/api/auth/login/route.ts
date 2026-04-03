import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';

// In a real app, use environment variables. 
// For this simple implementation, we'll check against a hardcoded value if env is missing.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

async function createSession() {
    const cookieStore = await cookies();
    cookieStore.set('admin_session', 'authenticated', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24, // 1 day
        path: '/',
    });
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { password } = body;

        // Check Env Var (Root Admin)
        if (password === ADMIN_PASSWORD) {
            await createSession();
            return NextResponse.json({ success: true });
        }

        // Check JSON Admins
        const adminsFilePath = path.join(process.cwd(), 'data', 'admins.json');
        if (fs.existsSync(adminsFilePath)) {
            const admins = JSON.parse(fs.readFileSync(adminsFilePath, 'utf-8'));
            const foundAdmin = admins.find((a: any) => a.password === password); // In production, verify hash

            if (foundAdmin) {
                await createSession();
                return NextResponse.json({ success: true });
            }
        }

        return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const adminsFilePath = path.join(process.cwd(), 'data', 'admins.json');

const getAdmins = () => {
    if (!fs.existsSync(adminsFilePath)) return [];
    try {
        return JSON.parse(fs.readFileSync(adminsFilePath, 'utf-8'));
    } catch {
        return [];
    }
};

const saveAdmins = (admins: any[]) => {
    const dir = path.dirname(adminsFilePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(adminsFilePath, JSON.stringify(admins, null, 2));
};

export async function GET() {
    const admins = getAdmins();
    return NextResponse.json({
        canRegister: admins.length < 2,
        count: admins.length
    });
}

export async function POST(request: Request) {
    try {
        const admins = getAdmins();

        if (admins.length >= 2) {
            return NextResponse.json({ error: 'Max 2 admins allowed.' }, { status: 403 });
        }

        const body = await request.json();
        const { username, password } = body;

        if (!username || !password) {
            return NextResponse.json({ error: 'Username and password required' }, { status: 400 });
        }

        if (admins.some((a: any) => a.username === username)) {
            return NextResponse.json({ error: 'Username already exists' }, { status: 400 });
        }

        // In production, HASH THIS PASSWORD. For this specific request context, we are storing plain/simple.
        const newAdmin = { id: Date.now(), username, password };
        admins.push(newAdmin);
        saveAdmins(admins);

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
    }
}

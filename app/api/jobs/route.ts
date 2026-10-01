import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'jobs.json');

// Interface for Job Type
export interface Job {
    id: number | string;
    title: string;
    company: string;
    location: string;
    salary: string;
    category: string;
    type: string;
    experience: string;
    urgent: boolean;
    image: string;
    pdf?: string;
    lotNumber?: string;
}

// Helper to read data
const readJobs = (): Job[] => {
    if (!fs.existsSync(dataFilePath)) {
        return [];
    }
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    try {
        return JSON.parse(fileContent);
    } catch (error) {
        return [];
    }
};

// Helper to write data
const writeJobs = (jobs: Job[]) => {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(dataFilePath, JSON.stringify(jobs, null, 2), 'utf-8');
};

export async function GET() {
    try {
        const jobs = readJobs();
        return NextResponse.json(jobs);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Basic validation
        if (!body.title || !body.company || !body.location) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const jobs = readJobs();

        const newJob: Job = {
            id: Date.now(), // Simple ID generation
            title: body.title,
            company: body.company,
            location: body.location,
            salary: body.salary || 'Negotiable',
            category: body.category || 'other',
            type: body.type || 'Full Time',
            experience: body.experience || 'Not specified',
            urgent: body.urgent || false,
            image: body.image || '/images/logo.png', // Default image if none provided
            pdf: body.pdf || undefined,
            lotNumber: body.lotNumber || undefined,
        };

        jobs.unshift(newJob); // Add to beginning of list
        writeJobs(jobs);

        return NextResponse.json(newJob, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create job' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Job ID required' }, { status: 400 });
        }

        let jobs = readJobs();
        const initialLength = jobs.length;
        jobs = jobs.filter((job) => job.id !== Number(id) && job.id !== String(id)); // Handle both number and string IDs safely

        if (jobs.length === initialLength) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        writeJobs(jobs);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete job' }, { status: 500 });
    }
}

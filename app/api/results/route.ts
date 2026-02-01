import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'
import { ExamResult } from '@/lib/storage'

const DATA_DIR = path.join(process.cwd(), 'data')
const DATA_FILE = path.join(DATA_DIR, 'results.json')

// Ensure data directory exists
async function ensureDataDir() {
    try {
        await fs.access(DATA_DIR)
    } catch {
        await fs.mkdir(DATA_DIR, { recursive: true })
    }
}

export async function GET() {
    try {
        await ensureDataDir()
        try {
            const data = await fs.readFile(DATA_FILE, 'utf-8')
            const results = JSON.parse(data)
            return NextResponse.json(results)
        } catch (error) {
            // If file doesn't exist or is empty, return empty array
            return NextResponse.json([])
        }
    } catch (e) {
        console.error("Failed to read results:", e)
        return NextResponse.json({ error: "Failed to read results" }, { status: 500 })
    }
}

export async function POST(req: Request) {
    try {
        await ensureDataDir()
        const newResult = await req.json() as ExamResult

        let results: ExamResult[] = []
        try {
            const data = await fs.readFile(DATA_FILE, 'utf-8')
            results = JSON.parse(data)
        } catch {
            // File doesn't exist yet, start empty
        }

        // Add new result to the beginning
        const updatedResults = [newResult, ...results]

        await fs.writeFile(DATA_FILE, JSON.stringify(updatedResults, null, 2))

        return NextResponse.json({ success: true })
    } catch (e) {
        console.error("Failed to save result:", e)
        return NextResponse.json({ error: "Failed to save result" }, { status: 500 })
    }
}


export interface ExamResult {
    id: string
    fullName: string
    career: string
    examType: "poma" | "itla"
    score: number
    totalQuestions: number
    date: string
    timeSpentSeconds: number
}

const RESULTS_API_URL = "/api/results"
const USER_SESSION_KEY = "poma_user_session"

export async function saveExamResult(result: ExamResult) {
    try {
        await fetch(RESULTS_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(result),
            keepalive: true
        })
    } catch (e) {
        console.error("Failed to save exam result remotely", e)
    }
}

export async function getExamResults(): Promise<ExamResult[]> {
    try {
        const res = await fetch(RESULTS_API_URL)
        if (!res.ok) throw new Error("Failed to fetch")
        return await res.json()
    } catch (e) {
        console.error("Failed to fetch exam results", e)
        return []
    }
}

export function saveUserSession(user: { fullName: string, career: string }) {
    if (typeof window === "undefined") return
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(user))
}

export function getUserSession(): { fullName: string, career: string } | null {
    if (typeof window === "undefined") return null
    const stored = localStorage.getItem(USER_SESSION_KEY)
    if (!stored) return null
    try {
        return JSON.parse(stored)
    } catch {
        return null
    }
}

export function clearUserSession() {
    if (typeof window === "undefined") return
    localStorage.removeItem(USER_SESSION_KEY)
}

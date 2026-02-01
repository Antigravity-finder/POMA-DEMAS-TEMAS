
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

const STORAGE_KEY = "poma_exam_results"

export function saveExamResult(result: ExamResult) {
    if (typeof window === "undefined") return

    const existing = getExamResults()
    const newResults = [result, ...existing]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newResults))
}

export function getExamResults(): ExamResult[] {
    if (typeof window === "undefined") return []

    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    try {
        return JSON.parse(stored)
    } catch (e) {
        console.error("Failed to parse exam results", e)
        return []
    }
}

export function clearExamResults() {
    if (typeof window === "undefined") return
    localStorage.removeItem(STORAGE_KEY)
}

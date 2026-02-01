"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { Question } from "@/lib/questions"
import { TOTAL_QUESTIONS } from "@/lib/questions"
import { CheckCircle2, XCircle, Eye, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react"

interface ResultsScreenProps {
    questions: Question[]
    answers: (number | null)[]
    onReview: () => void
    onRestart: () => void
    timeSpent: number
}

type ReviewFilter = "all" | "correct" | "incorrect"

export function ResultsScreen({
    questions,
    answers,
    onReview,
    onRestart,
    timeSpent,
}: ResultsScreenProps) {
    const [reviewFilter, setReviewFilter] = useState<ReviewFilter | null>(null)
    const [reviewIndex, setReviewIndex] = useState(0)

    const correctCount = answers.reduce((count, answer, index) => {
        if (answer === questions[index].correctAnswer) {
            return count + 1
        }
        return count
    }, 0)

    const totalPoints = questions.reduce((sum, q) => sum + q.points, 0)
    const earnedPoints = answers.reduce((sum, answer, index) => {
        if (answer === questions[index].correctAnswer) {
            return sum + questions[index].points
        }
        return sum
    }, 0)

    const percentage = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0

    const hours = Math.floor(timeSpent / 3600)
    const minutes = Math.floor((timeSpent % 3600) / 60)
    const seconds = timeSpent % 60

    const formatTime = () => {
        if (hours > 0) {
            return `${hours}h ${minutes}m ${seconds}s`
        }
        return `${minutes}m ${seconds}s`
    }

    const getGrade = () => {
        if (percentage >= 90) return { label: "Excelente", color: "text-green-600", bg: "bg-green-100" }
        if (percentage >= 80) return { label: "Muy Bueno", color: "text-blue-600", bg: "bg-blue-100" }
        if (percentage >= 70) return { label: "Bueno", color: "text-cyan-600", bg: "bg-cyan-100" }
        if (percentage >= 60) return { label: "Aprobado", color: "text-amber-600", bg: "bg-amber-100" }
        return { label: "Necesita Mejorar", color: "text-red-600", bg: "bg-red-100" }
    }

    const grade = getGrade()

    // Stats by category
    const categoryStats = questions.reduce(
        (acc, question, index) => {
            const cat = question.category
            if (!acc[cat]) {
                acc[cat] = { correct: 0, total: 0, points: 0, maxPoints: 0 }
            }
            acc[cat].total++
            acc[cat].maxPoints += question.points
            if (answers[index] === question.correctAnswer) {
                acc[cat].correct++
                acc[cat].points += question.points
            }
            return acc
        },
        {} as Record<string, { correct: number; total: number; points: number; maxPoints: number }>
    )

    const categoryLabels: Record<string, string> = {
        verbal: "Razonamiento Verbal",
        matematica: "Matematicas",
        logica: "Razonamiento Logico",
        lectura: "Comprension Lectora",
        ciencias: "Ciencias Naturales",
    }

    const categoryColors: Record<string, string> = {
        verbal: "bg-[#3182ce]",
        matematica: "bg-[#38a169]",
        logica: "bg-[#805ad5]",
        lectura: "bg-[#d69e2e]",
        ciencias: "bg-[#319795]",
    }

    const categoryBadgeColors: Record<string, string> = {
        verbal: "bg-[#3182ce]/10 text-[#3182ce]",
        matematica: "bg-[#38a169]/10 text-[#38a169]",
        logica: "bg-[#805ad5]/10 text-[#805ad5]",
        lectura: "bg-[#d69e2e]/10 text-[#d69e2e]",
        ciencias: "bg-[#319795]/10 text-[#319795]",
    }

    // Get filtered questions for review
    const getFilteredQuestions = () => {
        return questions.map((q, i) => ({ question: q, index: i, answer: answers[i] }))
            .filter(item => {
                const isCorrect = item.answer === item.question.correctAnswer
                if (reviewFilter === "correct") return isCorrect
                if (reviewFilter === "incorrect") return !isCorrect
                return true
            })
    }

    const filteredQuestions = getFilteredQuestions()
    const currentReviewItem = filteredQuestions[reviewIndex]

    // Review mode
    if (reviewFilter !== null && filteredQuestions.length > 0) {
        const question = currentReviewItem.question
        const userAnswer = currentReviewItem.answer
        const isCorrect = userAnswer === question.correctAnswer

        return (
            <div className="min-h-screen bg-[#e8eef5]">
                {/* Header */}
                <header className="bg-[#1a365d] text-white">
                    <div className="flex items-center justify-between px-4 py-3">
                        <div className="flex items-center gap-4">
                            <div className="border-2 border-white px-3 py-1.5 text-sm font-bold tracking-wider">
                                MESCYT
                            </div>
                            <div>
                                <h1 className="text-sm font-bold uppercase tracking-wide">
                                    Revision de Respuestas
                                </h1>
                                <p className="text-xs text-white/70">
                                    {reviewFilter === "correct" ? "Solo Correctas" : reviewFilter === "incorrect" ? "Solo Incorrectas" : "Todas las Preguntas"}
                                </p>
                            </div>
                        </div>
                        <Button
                            onClick={() => setReviewFilter(null)}
                            variant="outline"
                            className="border-white/30 bg-transparent text-white hover:bg-white/10"
                        >
                            Volver a Resultados
                        </Button>
                    </div>
                </header>

                <div className="flex">
                    {/* Navigation sidebar */}
                    <aside className="sticky top-0 h-[calc(100vh-60px)] w-72 overflow-y-auto border-r-4 border-[#1a365d] bg-white p-4">
                        <div className="mb-4 text-sm font-bold uppercase tracking-wide text-[#718096]">
                            Navegacion ({filteredQuestions.length} Preguntas)
                        </div>
                        <div className="grid grid-cols-5 gap-2">
                            {filteredQuestions.map((item, idx) => {
                                const itemIsCorrect = item.answer === item.question.correctAnswer
                                return (
                                    <button
                                        key={item.index}
                                        onClick={() => setReviewIndex(idx)}
                                        className={`
                      flex h-10 w-10 items-center justify-center rounded text-sm font-medium transition-all
                      ${idx === reviewIndex ? "ring-2 ring-[#1a365d] ring-offset-2" : ""}
                      ${itemIsCorrect
                                                ? "border-2 border-green-500 bg-green-50 text-green-700"
                                                : "border-2 border-red-500 bg-red-50 text-red-700"
                                            }
                    `}
                                    >
                                        {item.index + 1}
                                    </button>
                                )
                            })}
                        </div>
                    </aside>

                    {/* Main content */}
                    <main className="flex-1 p-6">
                        <div className="mx-auto max-w-3xl">
                            {/* Question status badge */}
                            <div className="mb-4 flex items-center gap-3">
                                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${categoryBadgeColors[question.category]}`}>
                                    {categoryLabels[question.category]}
                                </span>
                                {isCorrect ? (
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700">
                                        <CheckCircle2 className="h-4 w-4" />
                                        Correcta
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
                                        <XCircle className="h-4 w-4" />
                                        Incorrecta
                                    </span>
                                )}
                                <span className="text-sm text-[#718096]">
                                    Pregunta {currentReviewItem.index + 1} de {TOTAL_QUESTIONS}
                                </span>
                            </div>

                            {/* Question card */}
                            <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
                                <p className="mb-6 whitespace-pre-line text-lg font-medium leading-relaxed text-[#2d3748]">
                                    {question.text}
                                </p>

                                {question.image && (
                                    <div className="mb-6 flex justify-center">
                                        <img
                                            src={question.image || "/placeholder.svg"}
                                            alt="Imagen de la pregunta"
                                            className="max-h-96 max-w-full rounded-lg border border-border object-contain"
                                        />
                                    </div>
                                )}

                                <div className="space-y-3">
                                    {question.options.map((option, optionIndex) => {
                                        const isUserAnswer = userAnswer === optionIndex
                                        const isCorrectAnswer = question.correctAnswer === optionIndex

                                        let optionStyle = "border-[#e2e8f0] bg-white"
                                        if (isCorrectAnswer) {
                                            optionStyle = "border-green-500 bg-green-50"
                                        } else if (isUserAnswer && !isCorrectAnswer) {
                                            optionStyle = "border-red-500 bg-red-50"
                                        }

                                        return (
                                            <div
                                                key={optionIndex}
                                                className={`flex items-center gap-4 rounded-lg border-2 p-4 ${optionStyle}`}
                                            >
                                                <div className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${isCorrectAnswer
                                                    ? "bg-green-500 text-white"
                                                    : isUserAnswer
                                                        ? "bg-red-500 text-white"
                                                        : "bg-[#e2e8f0] text-[#718096]"
                                                    }`}>
                                                    {String.fromCharCode(65 + optionIndex)}
                                                </div>
                                                <span className={`flex-1 ${isCorrectAnswer ? "font-medium text-green-700" : isUserAnswer ? "text-red-700" : "text-[#4a5568]"}`}>
                                                    {option}
                                                </span>
                                                {isCorrectAnswer && (
                                                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                                                )}
                                                {isUserAnswer && !isCorrectAnswer && (
                                                    <XCircle className="h-5 w-5 text-red-500" />
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>

                                {/* Explanation */}
                                <div className="mt-6 rounded-lg border border-[#e2e8f0] bg-[#f7fafc] p-4">
                                    <p className="text-sm text-[#718096]">
                                        <strong className="text-[#2d3748]">Respuesta correcta:</strong>{" "}
                                        {String.fromCharCode(65 + question.correctAnswer)}. {question.options[question.correctAnswer]}
                                    </p>
                                    {userAnswer !== null && userAnswer !== question.correctAnswer && (
                                        <p className="mt-2 text-sm text-[#718096]">
                                            <strong className="text-[#2d3748]">Tu respuesta:</strong>{" "}
                                            {String.fromCharCode(65 + userAnswer)}. {question.options[userAnswer]}
                                        </p>
                                    )}
                                    {userAnswer === null && (
                                        <p className="mt-2 text-sm text-red-600">
                                            <strong>No respondiste esta pregunta</strong>
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Navigation */}
                            <div className="mt-6 flex items-center justify-between">
                                <Button
                                    onClick={() => setReviewIndex(Math.max(0, reviewIndex - 1))}
                                    disabled={reviewIndex === 0}
                                    variant="outline"
                                    className="border-[#1a365d] bg-transparent text-[#1a365d]"
                                >
                                    <ChevronLeft className="mr-2 h-4 w-4" />
                                    Anterior
                                </Button>
                                <span className="text-sm text-[#718096]">
                                    {reviewIndex + 1} de {filteredQuestions.length}
                                </span>
                                <Button
                                    onClick={() => setReviewIndex(Math.min(filteredQuestions.length - 1, reviewIndex + 1))}
                                    disabled={reviewIndex === filteredQuestions.length - 1}
                                    className="bg-[#1a365d] text-white hover:bg-[#2c5282]"
                                >
                                    Siguiente
                                    <ChevronRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        )
    }

    // Results summary
    return (
        <div className="min-h-screen bg-[#e8eef5]">
            {/* Header */}
            <header className="bg-[#1a365d] text-white">
                <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-4">
                        <div className="border-2 border-white px-3 py-1.5 text-sm font-bold tracking-wider">
                            MESCYT
                        </div>
                        <div>
                            <h1 className="text-sm font-bold uppercase tracking-wide">
                                Prueba de Orientacion y Medicion Academica
                            </h1>
                            <p className="text-xs text-white/70">SIMULADOR OFICIAL POMA V5.0</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs uppercase tracking-wide">Resultados Finales</p>
                        <p className="text-xs text-white/70">Examen Completado</p>
                    </div>
                </div>
            </header>

            <div className="mx-auto max-w-4xl px-4 py-8">
                <div className="overflow-hidden rounded-lg border border-border bg-white shadow-lg">
                    {/* Title */}
                    <div className="border-b border-border bg-[#1a365d] px-8 py-6 text-center text-white">
                        <h1 className="text-2xl font-bold uppercase tracking-wide">
                            Resultados del Examen
                        </h1>
                        <p className="mt-1 text-sm text-white/70">
                            Has completado las {TOTAL_QUESTIONS} preguntas del simulador POMA
                        </p>
                    </div>

                    {/* Score Section */}
                    <div className="border-b border-border bg-[#f7fafc] px-8 py-8">
                        <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:justify-around">
                            {/* Score Circle */}
                            <div className="text-center">
                                <div className="relative mx-auto mb-4 flex h-36 w-36 items-center justify-center rounded-full border-8 border-[#1a365d] bg-white">
                                    <div>
                                        <span className="text-5xl font-bold text-[#1a365d]">
                                            {percentage}
                                        </span>
                                        <span className="text-xl text-[#718096]">%</span>
                                    </div>
                                </div>
                                <span className={`inline-block rounded-full px-4 py-2 text-lg font-bold ${grade.color} ${grade.bg}`}>
                                    {grade.label}
                                </span>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="rounded-lg border border-border bg-white p-4">
                                    <div className="text-3xl font-bold text-green-600">
                                        {correctCount}
                                    </div>
                                    <div className="text-sm text-[#718096]">Correctas</div>
                                </div>
                                <div className="rounded-lg border border-border bg-white p-4">
                                    <div className="text-3xl font-bold text-red-600">
                                        {questions.length - correctCount}
                                    </div>
                                    <div className="text-sm text-[#718096]">Incorrectas</div>
                                </div>
                                <div className="rounded-lg border border-border bg-white p-4">
                                    <div className="text-3xl font-bold text-[#1a365d]">
                                        {earnedPoints}
                                    </div>
                                    <div className="text-sm text-[#718096]">
                                        de {totalPoints} pts
                                    </div>
                                </div>
                                <div className="rounded-lg border border-border bg-white p-4">
                                    <div className="text-2xl font-bold text-[#1a365d]">
                                        {formatTime()}
                                    </div>
                                    <div className="text-sm text-[#718096]">Tiempo usado</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category Breakdown */}
                    <div className="px-8 py-6">
                        <h2 className="mb-6 text-lg font-bold uppercase tracking-wide text-[#1a365d]">
                            Resultados por Categoria
                        </h2>
                        <div className="space-y-4">
                            {Object.entries(categoryStats).map(([cat, stats]) => {
                                const catPercentage = Math.round(
                                    (stats.points / stats.maxPoints) * 100
                                )
                                return (
                                    <div key={cat} className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="font-medium text-[#2d3748]">
                                                {categoryLabels[cat] || cat}
                                            </span>
                                            <span className="text-[#718096]">
                                                {stats.correct}/{stats.total} correctas ({catPercentage}%)
                                            </span>
                                        </div>
                                        <div className="h-3 overflow-hidden rounded-full bg-[#e2e8f0]">
                                            <div
                                                className={`h-full rounded-full transition-all ${categoryColors[cat] || "bg-[#1a365d]"}`}
                                                style={{ width: `${catPercentage}%` }}
                                            />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Review Options */}
                    <div className="border-t border-border bg-[#f7fafc] px-8 py-6">
                        <h2 className="mb-4 text-lg font-bold uppercase tracking-wide text-[#1a365d]">
                            Revisar Respuestas
                        </h2>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <Button
                                onClick={() => { setReviewFilter("all"); setReviewIndex(0); }}
                                variant="outline"
                                className="flex items-center justify-center gap-2 border-[#1a365d] bg-transparent py-4 text-sm font-bold text-[#1a365d] hover:bg-[#1a365d] hover:text-white"
                            >
                                <Eye className="h-5 w-5" />
                                Todas ({questions.length})
                            </Button>
                            <Button
                                onClick={() => { setReviewFilter("correct"); setReviewIndex(0); }}
                                variant="outline"
                                className="flex items-center justify-center gap-2 border-green-600 bg-transparent py-4 text-sm font-bold text-green-600 hover:bg-green-600 hover:text-white"
                            >
                                <CheckCircle2 className="h-5 w-5" />
                                Correctas ({correctCount})
                            </Button>
                            <Button
                                onClick={() => { setReviewFilter("incorrect"); setReviewIndex(0); }}
                                variant="outline"
                                className="flex items-center justify-center gap-2 border-red-600 bg-transparent py-4 text-sm font-bold text-red-600 hover:bg-red-600 hover:text-white"
                            >
                                <XCircle className="h-5 w-5" />
                                Incorrectas ({questions.length - correctCount})
                            </Button>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="border-t border-border bg-white px-8 py-6">
                        <Button
                            onClick={onRestart}
                            className="w-full bg-[#1a365d] py-6 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#2c5282]"
                        >
                            <RotateCcw className="mr-2 h-5 w-5" />
                            Iniciar Nuevo Examen
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

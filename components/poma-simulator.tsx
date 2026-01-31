"use client"

import { useState, useCallback, useEffect } from "react"
import { allQuestions, getRandomizedQuestions, EXAM_TIME_MINUTES, TOTAL_QUESTIONS, type Question } from "@/lib/questions"
import { QuestionCard } from "./question-card"
import { ResultsScreen } from "./exam/results-screen"
import { Button } from "@/components/ui/button"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { cn } from "@/lib/utils"

type ExamState = "welcome" | "exam" | "results" | "review"

export function PomaSimulator() {
    const [examState, setExamState] = useState<ExamState>("welcome")
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [answers, setAnswers] = useState<(number | null)[]>(Array(TOTAL_QUESTIONS).fill(null))
    const [timeLeft, setTimeLeft] = useState(EXAM_TIME_MINUTES * 60)
    const [showConfirmDialog, setShowConfirmDialog] = useState(false)
    const [examStartTime, setExamStartTime] = useState<Date | null>(null)
    const [examEndTime, setExamEndTime] = useState<Date | null>(null)
    const [questions, setQuestions] = useState<Question[]>(allQuestions)

    // Timer
    useEffect(() => {
        if (examState !== "exam") return

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer)
                    finishExam()
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [examState])

    const startExam = () => {
        // Randomize questions on each new exam attempt
        setQuestions(getRandomizedQuestions())
        setExamState("exam")
        setExamStartTime(new Date())
        setCurrentQuestionIndex(0)
        setAnswers(Array(TOTAL_QUESTIONS).fill(null))
        setTimeLeft(EXAM_TIME_MINUTES * 60)
    }

    const finishExam = useCallback(() => {
        setExamEndTime(new Date())
        setExamState("results")
    }, [])

    const handleSelectAnswer = (answerIndex: number) => {
        setAnswers((prev) => {
            const newAnswers = [...prev]
            newAnswers[currentQuestionIndex] = answerIndex
            return newAnswers
        })
    }

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1)
        }
    }

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex((prev) => prev - 1)
        }
    }

    const handleNavigate = (index: number) => {
        setCurrentQuestionIndex(index)
    }

    const handleReview = () => {
        setExamState("review")
        setCurrentQuestionIndex(0)
    }

    const handleRestart = () => {
        setExamState("welcome")
        setCurrentQuestionIndex(0)
        setAnswers(Array(TOTAL_QUESTIONS).fill(null))
        setTimeLeft(EXAM_TIME_MINUTES * 60)
        setExamStartTime(null)
        setExamEndTime(null)
        // Questions will be re-randomized when startExam is called
    }

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600)
        const mins = Math.floor((seconds % 3600) / 60)
        const secs = seconds % 60
        return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }

    const answeredCount = answers.filter((a) => a !== null).length
    const currentQuestion = questions[currentQuestionIndex]
    const isReviewMode = examState === "review"

    // Header Component
    const Header = ({ showTimer = true }: { showTimer?: boolean }) => (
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
                <div className="flex items-center gap-8">
                    <div className="text-center">
                        <p className="text-xs uppercase tracking-wide text-white/70">Tiempo Restante</p>
                        <p className={cn(
                            "font-mono text-2xl font-bold tracking-wider",
                            showTimer && timeLeft < 300 && "text-red-300"
                        )}>
                            {showTimer ? formatTime(timeLeft) : formatTime(EXAM_TIME_MINUTES * 60)}
                        </p>
                    </div>
                    <div className="border-l border-white/30 pl-6 text-right">
                        <p className="text-xs uppercase tracking-wide">Sesion de Practica</p>
                        <p className="text-xs text-white/70">ID: POMA-FINAL-2026</p>
                    </div>
                </div>
            </div>
        </header>
    )

    // Sidebar Component
    const Sidebar = ({ disabled = false }: { disabled?: boolean }) => (
        <aside className="w-72 shrink-0 border-r border-border bg-card p-4">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#1a365d] dark:text-blue-300">
                Navegacion ({TOTAL_QUESTIONS} Preguntas)
            </h2>
            <div className="max-h-[calc(100vh-280px)] overflow-y-auto pr-2">
                <div className="grid grid-cols-5 gap-2">
                    {questions.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => !disabled && handleNavigate(i)}
                            disabled={disabled}
                            className={cn(
                                "flex h-9 w-9 items-center justify-center rounded border text-sm font-medium transition-colors",
                                disabled
                                    ? "cursor-default border-border bg-white text-foreground"
                                    : currentQuestionIndex === i
                                        ? "border-[#1a365d] bg-[#1a365d] text-white"
                                        : answers[i] !== null
                                            ? "border-[#2b6cb0] bg-[#ebf4ff] text-[#2b6cb0] dark:bg-blue-900/30 dark:text-blue-300"
                                            : "border-border bg-card text-foreground hover:bg-muted"
                            )}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            </div>
            <Button
                variant="destructive"
                className="mt-6 w-full bg-[#c53030] py-6 text-sm font-bold uppercase tracking-wider hover:bg-[#9b2c2c]"
                onClick={() => !disabled && setShowConfirmDialog(true)}
                disabled={disabled}
            >
                Terminar Examen
            </Button>
        </aside>
    )

    // Welcome Screen
    if (examState === "welcome") {
        return (
            <div className="flex min-h-screen flex-col bg-background">
                <Header showTimer={false} />
                <div className="flex flex-1">
                    <Sidebar disabled />
                    <main className="flex flex-1 items-center justify-center p-8">
                        <div className="w-full max-w-2xl">
                            <div className="rounded-lg border-4 border-[#1a365d]/10 bg-card p-8 shadow-sm">
                                <h2 className="mb-8 text-center text-xl font-bold uppercase tracking-wide text-[#1a365d] dark:text-blue-300 sm:text-2xl">
                                    Bienvenido al Simulador POMA
                                </h2>

                                <div className="mb-8 rounded-lg border-l-4 border-[#3182ce] bg-blue-50 dark:bg-blue-950/20 p-6">
                                    <ul className="space-y-4 text-sm font-semibold uppercase text-[#1a365d] dark:text-blue-200">
                                        <li className="flex items-start">
                                            <span className="mr-2 text-xl leading-none">•</span>
                                            <span>
                                                ESTE SIMULADOR INCLUYE LAS <strong>{TOTAL_QUESTIONS} PREGUNTAS REALES</strong> DEL BANCO DE
                                                DATOS PROPORCIONADO.
                                            </span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-xl leading-none">•</span>
                                            <span>
                                                LOS GRAFICOS (MAPAS, CUBOS, COORDENADAS) HAN SIDO
                                                RECREADOS VECTORIALMENTE.
                                            </span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2 text-xl leading-none">•</span>
                                            <span>
                                                DISPONE DE UN TIEMPO LIMITE DE <strong>{EXAM_TIME_MINUTES} MINUTOS</strong> PARA FINALIZAR.
                                            </span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="flex justify-center">
                                    <Button
                                        onClick={startExam}
                                        className="bg-[#1a365d] px-12 py-6 text-lg font-bold uppercase tracking-wider text-white hover:bg-[#2c5282]"
                                    >
                                        Iniciar Evaluacion
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        )
    }

    // Results Screen
    if (examState === "results") {
        return (
            <ResultsScreen
                questions={questions}
                answers={answers}
                onReview={handleReview}
                onRestart={handleRestart}
                timeSpent={
                    examStartTime && examEndTime
                        ? Math.round((examEndTime.getTime() - examStartTime.getTime()) / 1000)
                        : EXAM_TIME_MINUTES * 60 - timeLeft
                }
            />
        )
    }

    // Exam / Review Screen
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Header showTimer={!isReviewMode} />
            <div className="flex flex-1">
                {/* Sidebar with navigation */}
                <aside className="w-72 shrink-0 border-r border-border bg-card p-4">
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#1a365d] dark:text-blue-300">
                        Navegacion ({TOTAL_QUESTIONS} Preguntas)
                    </h2>
                    <div className="max-h-[calc(100vh-280px)] overflow-y-auto pr-2">
                        <div className="grid grid-cols-5 gap-2">
                            {questions.map((q, i) => {
                                const isCorrect = isReviewMode && answers[i] === q.correctAnswer
                                const isWrong = isReviewMode && answers[i] !== null && answers[i] !== q.correctAnswer

                                return (
                                    <button
                                        key={i}
                                        onClick={() => handleNavigate(i)}
                                        className={cn(
                                            "flex h-9 w-9 items-center justify-center rounded border text-sm font-medium transition-colors",
                                            currentQuestionIndex === i
                                                ? "border-[#1a365d] bg-[#1a365d] text-white"
                                                : isCorrect
                                                    ? "border-green-500 bg-green-100 text-green-700"
                                                    : isWrong
                                                        ? "border-red-500 bg-red-100 text-red-700"
                                                        : answers[i] !== null
                                                            ? "border-[#2b6cb0] bg-[#ebf4ff] text-[#2b6cb0] dark:bg-blue-900/30 dark:text-blue-300"
                                                            : "border-border bg-card text-foreground hover:bg-muted"
                                        )}
                                    >
                                        {i + 1}
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                    {!isReviewMode ? (
                        <Button
                            variant="destructive"
                            className="mt-6 w-full bg-[#c53030] py-6 text-sm font-bold uppercase tracking-wider hover:bg-[#9b2c2c]"
                            onClick={() => setShowConfirmDialog(true)}
                        >
                            Terminar Examen
                        </Button>
                    ) : (
                        <div className="mt-6 space-y-3">
                            <Button
                                variant="outline"
                                className="w-full py-5 text-sm font-bold uppercase tracking-wider bg-transparent"
                                onClick={() => setExamState("results")}
                            >
                                Ver Resultados
                            </Button>
                            <Button
                                className="w-full bg-[#1a365d] py-5 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#2c5282]"
                                onClick={handleRestart}
                            >
                                Nuevo Examen
                            </Button>
                        </div>
                    )}
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto p-6">
                    <div className="mx-auto max-w-3xl">
                        <QuestionCard
                            question={currentQuestion}
                            selectedAnswer={answers[currentQuestionIndex]}
                            onSelectAnswer={handleSelectAnswer}
                            showResult={isReviewMode}
                            questionNumber={currentQuestionIndex + 1}
                        />

                        {/* Navigation */}
                        <div className="mt-6 flex items-center justify-between">
                            <Button
                                variant="outline"
                                onClick={handlePrevious}
                                disabled={currentQuestionIndex === 0}
                                className="border-border bg-card px-8 py-6 text-sm font-bold uppercase tracking-wider text-[#1a365d] dark:text-blue-300 hover:bg-muted"
                            >
                                Atras
                            </Button>
                            <Button
                                onClick={handleNext}
                                disabled={currentQuestionIndex === questions.length - 1}
                                className="bg-[#1a365d] px-8 py-6 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#2c5282]"
                            >
                                Siguiente
                            </Button>
                        </div>
                    </div>
                </main>
            </div>

            {/* Confirm Dialog */}
            <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Confirmar entrega del examen</AlertDialogTitle>
                        <AlertDialogDescription>
                            Has respondido {answeredCount} de {questions.length} preguntas.
                            {answeredCount < questions.length && (
                                <span className="mt-2 block font-medium text-destructive">
                                    Aun te quedan {questions.length - answeredCount} preguntas sin responder.
                                </span>
                            )}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Continuar examen</AlertDialogCancel>
                        <AlertDialogAction onClick={finishExam}>
                            Entregar examen
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}

"use client"

import { useState, useCallback, useEffect } from "react"
import { allQuestions, getRandomizedQuestions, EXAM_TIME_MINUTES, type Question, shuffleQuestions } from "@/lib/questions"
import { itlaQuestions } from "@/lib/itla-questions"
import { saveExamResult, saveUserSession } from "@/lib/storage"
import { QuestionCard } from "./question-card"
import { ResultsScreen } from "./exam/results-screen"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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

type ExamState = "login" | "welcome" | "exam" | "results" | "review"
type ExamType = "poma" | "itla"

const ITLA_TIME_MINUTES = 60

export function PomaSimulator() {
    const [examState, setExamState] = useState<ExamState>("login")
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [answers, setAnswers] = useState<(number | null)[]>([])
    const [timeLeft, setTimeLeft] = useState(0)
    const [showConfirmDialog, setShowConfirmDialog] = useState(false)
    const [examStartTime, setExamStartTime] = useState<Date | null>(null)
    const [examEndTime, setExamEndTime] = useState<Date | null>(null)
    const [questions, setQuestions] = useState<Question[]>([])

    // User State
    const [user, setUser] = useState({ fullName: "", career: "" })
    const [password, setPassword] = useState("")
    const [loginError, setLoginError] = useState("")
    const [selectedExamType, setSelectedExamType] = useState<ExamType>("poma")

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

    const handleLogin = () => {
        if (!user.fullName || !user.career || !password) {
            setLoginError("Por favor complete todos los campos")
            return
        }
        if (password !== "ADM2026") {
            setLoginError("Contraseña incorrecta")
            return
        }
        setLoginError("")
        saveUserSession(user)
        setExamState("welcome")
    }

    const startExam = (type: ExamType) => {
        setSelectedExamType(type)
        let examQuestions: Question[] = []
        let time = 0

        if (type === "poma") {
            examQuestions = getRandomizedQuestions()
            time = EXAM_TIME_MINUTES * 60
        } else {
            // For ITLA, shuffle providing questions
            examQuestions = shuffleQuestions(itlaQuestions)
            time = ITLA_TIME_MINUTES * 60
        }

        setQuestions(examQuestions)
        setExamState("exam")
        setExamStartTime(new Date())
        setCurrentQuestionIndex(0)
        setAnswers(Array(examQuestions.length).fill(null))
        setTimeLeft(time)
    }

    const finishExam = useCallback(() => {
        const endTime = new Date()
        setExamEndTime(endTime)
        setExamState("results")

        // Save Results
        const score = questions.reduce((acc, q, idx) => {
            return acc + (answers[idx] === q.correctAnswer ? q.points : 0)
        }, 0)

        const timeSpent = examStartTime
            ? Math.round((endTime.getTime() - examStartTime.getTime()) / 1000)
            : 0

        saveExamResult({
            id: crypto.randomUUID(),
            fullName: user.fullName,
            career: user.career,
            examType: selectedExamType,
            score: score,
            totalQuestions: questions.length,
            date: new Date().toISOString(),
            timeSpentSeconds: timeSpent
        })

    }, [questions, answers, user, examStartTime, selectedExamType])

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
        setAnswers([])
        setTimeLeft(0)
        setExamStartTime(null)
        setExamEndTime(null)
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

    // Components
    const Header = ({ showTimer = true }: { showTimer?: boolean }) => (
        <header className="bg-[#1a365d] text-white">
            <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-4">
                    <div className="border-2 border-white px-3 py-1.5 text-sm font-bold tracking-wider">
                        MESCYT / ITLA
                    </div>
                    <div>
                        <h1 className="text-sm font-bold uppercase tracking-wide">
                            Plataforma de Evaluación
                        </h1>
                        <p className="text-xs text-white/70">
                            {user.fullName ? `Estudiante: ${user.fullName} (${user.career})` : "SISTEMA DE ADMISION"}
                        </p>
                    </div>
                </div>
                {showTimer && (
                    <div className="flex items-center gap-8">
                        <div className="text-center">
                            <p className="text-xs uppercase tracking-wide text-white/70">Tiempo Restante</p>
                            <p className={cn(
                                "font-mono text-2xl font-bold tracking-wider",
                                timeLeft < 300 && "text-red-300"
                            )}>
                                {formatTime(timeLeft)}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )

    if (examState === "login") {
        return (
            <div className="flex min-h-screen flex-col bg-background">
                <Header showTimer={false} />
                <main className="flex flex-1 items-center justify-center p-4">
                    <div className="w-full max-w-md space-y-8 rounded-lg border bg-card p-8 shadow-lg">
                        <div className="text-center">
                            <h2 className="text-2xl font-bold tracking-tight text-[#1a365d] dark:text-blue-300">
                                Acceso al Sistema
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Ingrese sus datos para comenzar la evaluación
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Nombre Completo</Label>
                                <Input
                                    id="name"
                                    placeholder="Juan Pérez"
                                    value={user.fullName}
                                    onChange={(e) => setUser(prev => ({ ...prev, fullName: e.target.value }))}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="career">Carrera a la que aplica</Label>
                                <Input
                                    id="career"
                                    placeholder="Ingeniería de Software"
                                    value={user.career}
                                    onChange={(e) => setUser(prev => ({ ...prev, career: e.target.value }))}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Contraseña de Examen</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="•••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                            {loginError && (
                                <p className="text-sm font-medium text-destructive">{loginError}</p>
                            )}
                            <Button
                                className="w-full bg-[#1a365d] hover:bg-[#2c5282]"
                                size="lg"
                                onClick={handleLogin}
                            >
                                Ingresar
                            </Button>
                        </div>
                    </div>
                </main>
            </div>
        )
    }

    if (examState === "welcome") {
        return (
            <div className="flex min-h-screen flex-col bg-background">
                <Header showTimer={false} />
                <main className="flex flex-1 items-center justify-center p-8">
                    <div className="w-full max-w-4xl grid gap-8 md:grid-cols-2">
                        {/* POMA Option */}
                        <div className="flex flex-col rounded-lg border-2 border-[#1a365d]/10 bg-card p-8 shadow-sm transition-all hover:border-[#1a365d] hover:shadow-md">
                            <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-[#1a365d] dark:text-blue-300">
                                Prueba POMA
                            </h2>
                            <p className="mb-6 text-sm text-muted-foreground flex-1">
                                Prueba de Orientación y Medición Académica. Evalúa conocimientos generales.
                            </p>
                            <ul className="mb-8 space-y-2 text-sm font-medium text-[#1a365d] dark:text-blue-200">
                                <li>• Tiempo: {EXAM_TIME_MINUTES} Minutos</li>
                                <li>• Preguntas: {allQuestions.length}</li>
                            </ul>
                            <Button onClick={() => startExam("poma")} className="w-full bg-[#1a365d] py-6 uppercase tracking-wider hover:bg-[#2c5282]">
                                Iniciar POMA
                            </Button>
                        </div>

                        {/* ITLA Option */}
                        <div className="flex flex-col rounded-lg border-2 border-[#1a365d]/10 bg-card p-8 shadow-sm transition-all hover:border-[#1a365d] hover:shadow-md">
                            <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-[#1a365d] dark:text-blue-300">
                                Admisión ITLA
                            </h2>
                            <p className="mb-6 text-sm text-muted-foreground flex-1">
                                Examen específico de admisión avalando temas de Lógica, Matemáticas y Lenguaje (Ojo Son preguntas Simuladas).
                            </p>
                            <ul className="mb-8 space-y-2 text-sm font-medium text-[#1a365d] dark:text-blue-200">
                                <li>• Tiempo: {ITLA_TIME_MINUTES} Minutos</li>
                                <li>• Preguntas: {itlaQuestions.length} (10 Lógica, 10 Mat, 10 Len)</li>
                            </ul>
                            <Button onClick={() => startExam("itla")} className="w-full bg-[#1a365d] py-6 uppercase tracking-wider hover:bg-[#2c5282]">
                                Iniciar ITLA
                            </Button>
                        </div>
                    </div>
                </main>
            </div>
        )
    }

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
                        : (selectedExamType === "poma" ? EXAM_TIME_MINUTES : ITLA_TIME_MINUTES) * 60 - timeLeft
                }
            />
        )
    }

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Header showTimer={!isReviewMode} />
            <div className="flex flex-1">
                <aside className="w-72 shrink-0 border-r border-border bg-card p-4 hidden md:block">
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#1a365d] dark:text-blue-300">
                        Navegacion ({questions.length} Preguntas)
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

                <main className="flex-1 overflow-y-auto p-6">
                    <div className="mx-auto max-w-3xl">
                        <QuestionCard
                            question={currentQuestion}
                            selectedAnswer={answers[currentQuestionIndex]}
                            onSelectAnswer={handleSelectAnswer}
                            showResult={isReviewMode}
                            questionNumber={currentQuestionIndex + 1}
                        />

                        <div className="mt-6 flex items-center justify-between">
                            <Button
                                variant="outline"
                                onClick={handlePrevious}
                                disabled={currentQuestionIndex === 0}
                                className="border-border bg-card px-8 py-6 text-sm font-bold uppercase tracking-wider text-[#1a365d] dark:text-blue-300 hover:bg-muted"
                            >
                                Atras
                            </Button>
                            <div className="flex md:hidden gap-2">
                                <span className="text-sm font-medium text-muted-foreground">{currentQuestionIndex + 1} / {questions.length}</span>
                            </div>
                            <Button
                                onClick={handleNext}
                                disabled={currentQuestionIndex === questions.length - 1}
                                className="bg-[#1a365d] px-8 py-6 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#2c5282]"
                            >
                                Siguiente
                            </Button>
                        </div>
                        {/* Mobile Finish Button */}
                        <div className="md:hidden mt-8">
                            {!isReviewMode && (
                                <Button
                                    variant="destructive"
                                    className="w-full bg-[#c53030] py-6 text-sm font-bold uppercase tracking-wider"
                                    onClick={() => setShowConfirmDialog(true)}
                                >
                                    Terminar Examen
                                </Button>
                            )}
                        </div>
                    </div>
                </main>
            </div>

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

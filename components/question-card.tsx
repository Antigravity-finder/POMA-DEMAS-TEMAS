"use client"

import { cn } from "@/lib/utils"
import type { Question } from "@/lib/questions"
import Image from "next/image"

interface QuestionCardProps {
    question: Question
    selectedAnswer: number | null
    onSelectAnswer: (index: number) => void
    showResult?: boolean
    questionNumber: number
}

export function QuestionCard({
    question,
    selectedAnswer,
    onSelectAnswer,
    showResult = false,
    questionNumber,
}: QuestionCardProps) {
    const getCategoryLabel = (category: string) => {
        const labels: Record<string, string> = {
            verbal: "Razonamiento Verbal",
            matematica: "Matematicas",
            logica: "Razonamiento Logico",
            lectura: "Comprension Lectora",
            ciencias: "Ciencias Naturales",
        }
        return labels[category] || category
    }

    const getCategoryColor = (category: string) => {
        const colors: Record<string, string> = {
            verbal: "bg-[#ebf4ff] text-[#2b6cb0] border-[#2b6cb0] dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-700",
            matematica: "bg-[#e6fffa] text-[#234e52] border-[#38b2ac] dark:bg-teal-900/20 dark:text-teal-300 dark:border-teal-700",
            logica: "bg-[#faf5ff] text-[#553c9a] border-[#805ad5] dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-700",
            lectura: "bg-[#fff5f5] text-[#742a2a] border-[#c53030] dark:bg-red-900/20 dark:text-red-300 dark:border-red-700",
            ciencias: "bg-[#e6fffa] text-[#234e52] border-[#319795] dark:bg-teal-900/20 dark:text-teal-300 dark:border-teal-700",
        }
        return colors[category] || "bg-muted text-muted-foreground border-border"
    }

    // For image-based options, we show the main image with clickable areas
    const renderImageOptions = () => {
        return (
            <div className="mt-6">
                {/* Main question image */}
                {question.image && (
                    <div className="flex justify-center mb-6">
                        <div className="relative rounded-lg border border-border bg-card p-4">
                            <Image
                                src={question.image || "/placeholder.svg"}
                                alt="Imagen de la pregunta"
                                width={650}
                                height={400}
                                className="h-auto max-h-[400px] w-auto max-w-full object-contain"
                                priority
                            />
                        </div>
                    </div>
                )}

                {/* Option buttons as visual selectors */}
                <p className="text-center text-sm text-muted-foreground mb-4">
                    Selecciona la opcion correcta en la imagen:
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                    {question.options.map((option, index) => {
                        const isSelected = selectedAnswer === index
                        const isCorrect = question.correctAnswer === index

                        let buttonStyle = "border-border bg-card hover:bg-muted hover:border-[#1a365d] hover:scale-105"

                        if (showResult) {
                            if (isCorrect) {
                                buttonStyle = "border-green-500 bg-green-50 dark:bg-green-900/30 ring-2 ring-green-500/30"
                            } else if (isSelected && !isCorrect) {
                                buttonStyle = "border-red-500 bg-red-50 dark:bg-red-900/30 ring-2 ring-red-500/30"
                            }
                        } else if (isSelected) {
                            buttonStyle = "border-[#1a365d] bg-[#ebf4ff] dark:bg-blue-900/30 ring-2 ring-[#1a365d]/30 scale-105"
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => !showResult && onSelectAnswer(index)}
                                disabled={showResult}
                                className={cn(
                                    "flex items-center justify-center rounded-xl border-2 transition-all duration-200",
                                    question.optionImages ? "w-32 h-32 p-2" : "w-16 h-16 text-xl font-bold",
                                    buttonStyle,
                                    !showResult && "cursor-pointer",
                                    showResult && "cursor-default"
                                )}
                            >
                                {question.optionImages && question.optionImages[index] ? (
                                    <Image
                                        src={question.optionImages[index]}
                                        alt={`Opcion ${option}`}
                                        width={120}
                                        height={120}
                                        className="h-full w-full object-contain"
                                    />
                                ) : (
                                    <span
                                        className={cn(
                                            showResult && isCorrect
                                                ? "text-green-600"
                                                : showResult && isSelected && !isCorrect
                                                    ? "text-red-600 dark:text-red-400"
                                                    : isSelected
                                                        ? "text-[#1a365d] dark:text-blue-300"
                                                        : "text-[#4a5568] dark:text-slate-400"
                                        )}
                                    >
                                        {option}
                                    </span>
                                )}
                                {showResult && isCorrect && (
                                    <svg
                                        className="absolute -top-3 -right-3 h-6 w-6 text-green-500 bg-white rounded-full shadow-md z-10"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                    </svg>
                                )}
                                {showResult && isSelected && !isCorrect && (
                                    <svg
                                        className="absolute -top-3 -right-3 h-6 w-6 text-red-500 bg-white rounded-full shadow-md z-10"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
                                    </svg>
                                )}
                            </button>
                        )
                    })}
                </div>
            </div>
        )
    }

    // Standard text-based options
    const renderTextOptions = () => {
        return (
            <>
                {/* Question Image - Made larger */}
                {question.image && (
                    <div className="mt-6 flex justify-center">
                        <div className="relative rounded-lg border border-border bg-card p-4">
                            <Image
                                src={question.image || "/placeholder.svg"}
                                alt="Imagen de la pregunta"
                                width={650}
                                height={400}
                                className="h-auto max-h-[400px] w-auto max-w-full object-contain"
                                priority
                            />
                        </div>
                    </div>
                )}

                {/* Options */}
                <div className="mt-8 space-y-3">
                    {question.options.map((option, index) => {
                        const isSelected = selectedAnswer === index
                        const isCorrect = question.correctAnswer === index
                        const letter = String.fromCharCode(65 + index)

                        let optionStyle = "border-border bg-card hover:bg-muted hover:border-[#a0aec0]"

                        if (showResult) {
                            if (isCorrect) {
                                optionStyle = "border-green-500 bg-green-50 text-green-900 dark:bg-green-900/30 dark:text-green-300"
                            } else if (isSelected && !isCorrect) {
                                optionStyle = "border-red-500 bg-red-50 text-red-900 dark:bg-red-900/30 dark:text-red-300"
                            }
                        } else if (isSelected) {
                            optionStyle = "border-[#1a365d] bg-[#ebf4ff] ring-2 ring-[#1a365d]/20 dark:bg-blue-900/30 dark:border-blue-500"
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => !showResult && onSelectAnswer(index)}
                                disabled={showResult}
                                className={cn(
                                    "flex w-full items-center gap-4 rounded-lg border-2 p-4 text-left transition-all duration-200",
                                    optionStyle,
                                    !showResult && "cursor-pointer",
                                    showResult && "cursor-default"
                                )}
                            >
                                <span
                                    className={cn(
                                        "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                                        showResult && isCorrect
                                            ? "bg-green-500 text-white"
                                            : showResult && isSelected && !isCorrect
                                                ? "bg-red-500 text-white"
                                                : isSelected
                                                    ? "bg-[#1a365d] text-white"
                                                    : "border-2 border-[#cbd5e0] bg-card text-[#718096] dark:text-slate-400"
                                    )}
                                >
                                    {letter}
                                </span>
                                <span className="flex-1 text-[#2d3748] dark:text-slate-200">
                                    {option.replace(/^[A-Z]\.\s+/, "")}
                                </span>
                                {showResult && isCorrect && (
                                    <svg
                                        className="h-6 w-6 flex-shrink-0 text-green-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                )}
                                {showResult && isSelected && !isCorrect && (
                                    <svg
                                        className="h-6 w-6 flex-shrink-0 text-red-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                )}
                            </button>
                        )
                    })}
                </div>
            </>
        )
    }

    return (
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
            {/* Category Badge */}
            <div className="border-b border-border bg-card px-6 py-4">
                <div className="flex items-center gap-3">
                    <span
                        className={cn(
                            "rounded border px-3 py-1 text-xs font-bold uppercase tracking-wider",
                            getCategoryColor(question.category)
                        )}
                    >
                        {getCategoryLabel(question.category)}
                    </span>
                    <span className="text-sm text-[#718096]">
                        Item {questionNumber} de 90
                    </span>
                </div>
            </div>

            <div className="p-6">
                {/* Question Text */}
                <p className="text-lg font-medium leading-relaxed text-[#1a365d] dark:text-blue-100 whitespace-pre-line">
                    {question.text}
                </p>

                {/* Render either image-based or text-based options */}
                {question.imageOptions ? renderImageOptions() : renderTextOptions()}
            </div>
        </div>
    )
}

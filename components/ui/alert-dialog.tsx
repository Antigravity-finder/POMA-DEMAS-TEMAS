"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

// Simplified version for now to avoid dependency hell if radix is missing
// In a real app we'd use @radix-ui/react-alert-dialog

const AlertDialogContext = React.createContext<{
    open: boolean;
    onOpenChange: (open: boolean) => void;
} | null>(null)

export const AlertDialog = ({
    children,
    open,
    onOpenChange,
}: {
    children: React.ReactNode
    open: boolean
    onOpenChange: (open: boolean) => void
}) => {
    return (
        <AlertDialogContext.Provider value={{ open, onOpenChange }}>
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    {children}
                </div>
            )}
        </AlertDialogContext.Provider>
    )
}

export const AlertDialogContent = ({
    className,
    children,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
    <div
        className={cn(
            "fixed z-50 grid w-full max-w-lg gap-4 border bg-white p-6 shadow-lg duration-200 sm:rounded-lg",
            className
        )}
        {...props}
    >
        {children}
    </div>
)

export const AlertDialogHeader = ({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
    <div
        className={cn(
            "flex flex-col space-y-2 text-center sm:text-left",
            className
        )}
        {...props}
    />
)

export const AlertDialogFooter = ({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
    <div
        className={cn(
            "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
            className
        )}
        {...props}
    />
)

export const AlertDialogTitle = ({
    className,
    ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
        className={cn("text-lg font-semibold", className)}
        {...props}
    />
)

export const AlertDialogDescription = ({
    className,
    ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
        className={cn("text-sm text-gray-500", className)}
        {...props}
    />
)

export const AlertDialogAction = ({
    className,
    onClick,
    ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
    const context = React.useContext(AlertDialogContext)
    return (
        <button
            className={cn(
                "inline-flex h-10 items-center justify-center rounded-md bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-700",
                className
            )}
            onClick={(e) => {
                onClick?.(e)
                context?.onOpenChange(false)
            }}
            {...props}
        />
    )
}

export const AlertDialogCancel = ({
    className,
    onClick,
    ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
    const context = React.useContext(AlertDialogContext)
    return (
        <button
            className={cn(
                "inline-flex h-10 items-center justify-center rounded-md border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-900 transition hover:bg-stone-100",
                className
            )}
            onClick={(e) => {
                onClick?.(e)
                context?.onOpenChange(false)
            }}
            {...props}
        />
    )
}

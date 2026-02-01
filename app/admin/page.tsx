"use client"

import { useEffect, useState } from "react"
import { getExamResults, ExamResult, getUserSession } from "@/lib/storage"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts"
import { cn } from "@/lib/utils"

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#a855f7', '#ec4899', '#f43f5e']

export default function AdminPage() {
    const [results, setResults] = useState<ExamResult[]>([])
    const [isClient, setIsClient] = useState(false)
    const [isAdmin, setIsAdmin] = useState(false)
    const [adminNameInput, setAdminNameInput] = useState("")

    useEffect(() => {
        setIsClient(true)

        // Check if already logged in as admin via main app
        const session = getUserSession()
        if (session && session.fullName.toLowerCase() === "alexander gomez") {
            setIsAdmin(true)
            loadResults()
        }

        // Also check if we have a specific admin session stored locally (if he logs in via this page)
        const adminSession = localStorage.getItem("poma_admin_auth")
        if (adminSession === "true") {
            setIsAdmin(true)
            loadResults()
        }
    }, [])

    const loadResults = async () => {
        const data = await getExamResults()
        setResults(data)
    }

    const handleAdminLogin = () => {
        if (adminNameInput.toLowerCase().trim() === "alexander gomez") {
            setIsAdmin(true)
            localStorage.setItem("poma_admin_auth", "true")
            loadResults()
        } else {
            alert("Acceso denegado. Solo el administrador autorizado puede ver este panel.")
        }
    }

    if (!isClient) return <div className="p-10">Cargando panel de administración...</div>

    if (!isAdmin) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="text-center text-xl text-[#1a365d]">Acceso Administrativo</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Nombre del Administrador</label>
                            <input
                                type="text"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Ingrese su nombre"
                                value={adminNameInput}
                                onChange={(e) => setAdminNameInput(e.target.value)}
                            />
                        </div>
                        <button
                            onClick={handleAdminLogin}
                            className="w-full rounded-md bg-[#1a365d] px-4 py-2 text-white hover:bg-[#2c5282]"
                        >
                            Ingresar
                        </button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    // Process data
    const attemptCount = results.length

    // Stats by career
    const careerStats = results.reduce((acc, curr) => {
        if (!acc[curr.career]) {
            acc[curr.career] = { count: 0, totalScore: 0, avg: 0 }
        }
        acc[curr.career].count += 1
        acc[curr.career].totalScore += curr.score
        acc[curr.career].avg = acc[curr.career].totalScore / acc[curr.career].count
        return acc
    }, {} as Record<string, { count: number, totalScore: number, avg: number }>)

    const careerChartData = Object.entries(careerStats).map(([career, stats]) => ({
        career,
        count: stats.count,
        avg: Math.round(stats.avg)
    }))

    if (!isClient) return <div className="p-10">Cargando panel de administración...</div>

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8 text-[#1a365d] dark:text-blue-300">Panel de Administración</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Exámenes Realizados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{attemptCount}</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 mb-8">
                {/* Chart 1: Participants by Career */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Participantes por Carrera</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={careerChartData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="count"
                                    nameKey="career"
                                >
                                    {careerChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip
                                    formatter={(value: number) => [value, 'Estudiantes']}
                                    contentStyle={{ backgroundColor: 'var(--background)', borderColor: 'var(--border)' }}
                                    itemStyle={{ color: 'var(--foreground)' }}
                                />
                                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Chart 2: Average Score by Career */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Promedio Calificación (Distribución)</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={careerChartData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, value }) => `${name}: ${value}`}
                                    outerRadius={100}
                                    fill="#82ca9d"
                                    dataKey="avg"
                                    nameKey="career"
                                >
                                    {careerChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip
                                    formatter={(value: number) => [value, 'Puntos Promedio']}
                                    contentStyle={{ backgroundColor: 'var(--background)', borderColor: 'var(--border)' }}
                                    itemStyle={{ color: 'var(--foreground)' }}
                                />
                                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Historial Reciente</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Fecha</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Estudiante</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Carrera</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Tipo Examen</th>
                                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Puntuación</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {results.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-4 text-center text-muted-foreground">
                                            No hay registros disponibles
                                        </td>
                                    </tr>
                                )}
                                {results.map((r) => {
                                    // Calculate max score context: POMA = 1200, ITLA = 120 (30 questions * 4 pts)
                                    const maxScore = r.examType === 'poma' ? 1200 : 120;
                                    const percentage = maxScore > 0 ? Math.round((r.score / maxScore) * 100) : 0;

                                    return (
                                        <tr key={r.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <td className="p-4 align-middle">{new Date(r.date).toLocaleDateString()} {new Date(r.date).toLocaleTimeString()}</td>
                                            <td className="p-4 align-middle font-medium">{r.fullName}</td>
                                            <td className="p-4 align-middle">{r.career}</td>
                                            <td className="p-4 align-middle uppercase badge">
                                                <span className={cn(
                                                    "px-2 py-1 rounded text-xs font-bold",
                                                    r.examType === 'poma' ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800"
                                                )}>
                                                    {r.examType}
                                                </span>
                                            </td>
                                            <td className="p-4 align-middle text-right font-bold">
                                                <div className="flex flex-col items-end">
                                                    <span>{r.score} / {maxScore}</span>
                                                    <span className="text-xs text-muted-foreground">{percentage}%</span>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

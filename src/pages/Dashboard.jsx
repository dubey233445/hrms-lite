import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Users, CalendarCheck, Clock, CheckCircle } from 'lucide-react';
import { api } from '../services/api';

export function Dashboard() {
    const [stats, setStats] = useState({
        totalEmployees: 0,
        presentToday: 0,
        loading: true
    });

    useEffect(() => {
        async function fetchStats() {
            try {
                const [totalEmployees, presentToday] = await Promise.all([
                    api.employees.getCount(),
                    api.attendance.getTodayStats()
                ]);
                setStats({ totalEmployees, presentToday, loading: false });
            } catch (error) {
                console.error("Failed to fetch dashboard stats", error);
                setStats(prev => ({ ...prev, loading: false }));
            }
        }
        fetchStats();
    }, []);

    const statCards = [
        {
            title: "Total Employees",
            value: stats.loading ? "..." : stats.totalEmployees,
            icon: Users,
            description: "Active employees in system",
            color: "text-blue-600 bg-blue-100"
        },
        {
            title: "Present Today",
            value: stats.loading ? "..." : stats.presentToday,
            icon: CheckCircle,
            description: "Employees marked present",
            color: "text-green-600 bg-green-100"
        },
        {
            title: "Absent Today",
            value: stats.loading ? "..." : (stats.totalEmployees - stats.presentToday),
            icon: CalendarCheck,
            description: "Employees not yet marked",
            color: "text-orange-600 bg-orange-100"
        }
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-gray-500">Overview of your HR metrics.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                {statCards.map((stat, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">
                                {stat.title}
                            </CardTitle>
                            <div className={`p-2 rounded-full ${stat.color}`}>
                                <stat.icon className="h-4 w-4" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="mt-6">
                <CardHeader>
                    <CardTitle>Welcome to HRMS Lite</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-gray-600">
                        Use the sidebar to manage employees and track attendance.
                        This system is designed to be simple, fast, and efficient.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}

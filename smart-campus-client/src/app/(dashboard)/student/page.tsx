
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AttendancePie } from "@/components/dashboard/AttendancePie";
import { BookOpen, CalendarDays, GraduationCap, AlertCircle } from "lucide-react";

export default function StudentPage() {
    return (
        <div className="flex-1 space-y-4 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Student Dashboard</h2>
                <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Welcome back, John</span>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Overall GPA</CardTitle>
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3.8</div>
                        <p className="text-xs text-muted-foreground">Top 10% of class</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">85%</div>
                        <p className="text-xs text-muted-foreground">Above requirement (75%)</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Assignments Due</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3</div>
                        <p className="text-xs text-muted-foreground">Next due in 2 days</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Risk Status</CardTitle>
                        <AlertCircle className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-500">Safe</div>
                        <p className="text-xs text-muted-foreground">Keep up the good work!</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Attendance Breakdown</CardTitle>
                        <div className="text-sm text-muted-foreground">
                            Your attendance across all subjects this semester.
                        </div>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <AttendancePie />
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Upcoming Deadlines</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b pb-2">
                                <div>
                                    <p className="font-medium">Data Structures</p>
                                    <p className="text-sm text-muted-foreground">Assignment 3</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-red-500">Today</p>
                                    <p className="text-xs text-muted-foreground">11:59 PM</p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center border-b pb-2">
                                <div>
                                    <p className="font-medium">Database Management</p>
                                    <p className="text-sm text-muted-foreground">Project Proposal</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold">Feb 20</p>
                                    <p className="text-xs text-muted-foreground">2 days left</p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-medium">Software Engineering</p>
                                    <p className="text-sm text-muted-foreground">Quiz 2</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold">Feb 22</p>
                                    <p className="text-xs text-muted-foreground">4 days left</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

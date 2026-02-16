
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Loader2, Send, ShieldCheck, User, Building2, BookOpen } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function RequestAccessPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState<"student" | "faculty">("student");
    const [department, setDepartment] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const router = useRouter();

    const handleRequest = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await addDoc(collection(db, "access_requests"), {
                name,
                email,
                role,
                department,
                status: "pending",
                createdAt: new Date(),
            });
            setSuccess(true);
        } catch (err) {
            console.error(err);
            alert("Failed to send request. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6">
                <div className="max-w-md w-full text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                        <Send className="w-8 h-8 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold">Request Sent!</h2>
                    <p className="text-zinc-600">
                        Your request has been sent to the administrator. You will receive an email with your credentials once approved.
                    </p>
                    <Link
                        href="/login"
                        className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition"
                    >
                        Back to Login
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Branding */}
            <div className="hidden lg:flex flex-col justify-between bg-zinc-900 p-10 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 z-0" />
                <div className="relative z-10">
                    <div className="flex items-center gap-2 font-bold text-2xl">
                        <ShieldCheck className="w-8 h-8 text-indigo-400" />
                        <span>SmartCampus</span>
                    </div>
                    <div className="mt-20">
                        <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
                            Join Your Campus <br />
                            Digital Network
                        </h1>
                        <p className="mt-6 text-lg text-zinc-400 max-w-md">
                            Request access to view your attendance, grades, and campus updates in real-time.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right: Form */}
            <div className="flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                            Request Access
                        </h2>
                        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                            Submit your details for admin approval.
                        </p>
                    </div>

                    <form onSubmit={handleRequest} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">I am a:</label>
                            <div className="grid grid-cols-2 gap-2">
                                {['student', 'faculty'].map((r) => (
                                    <button
                                        key={r}
                                        type="button"
                                        onClick={() => setRole(r as any)}
                                        className={cn(
                                            "flex items-center justify-center rounded-md border px-3 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800",
                                            role === r ? "bg-indigo-600 text-white hover:bg-indigo-700 border-indigo-600" : "bg-transparent text-zinc-900 dark:text-zinc-100 border-zinc-300 dark:border-zinc-800"
                                        )}
                                    >
                                        {r.charAt(0).toUpperCase() + r.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <User className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="flex h-11 w-full rounded-md border border-zinc-300 bg-transparent px-3 py-1 pl-10 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-600 dark:border-zinc-800 dark:text-zinc-50"
                                required
                            />
                        </div>
                        <div className="relative">
                            <Send className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="flex h-11 w-full rounded-md border border-zinc-300 bg-transparent px-3 py-1 pl-10 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-600 dark:border-zinc-800 dark:text-zinc-50"
                                required
                            />
                        </div>
                        <div className="relative">
                            <Building2 className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                            <input
                                type="text"
                                placeholder="Department (e.g., CS, Mechanical)"
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                className="flex h-11 w-full rounded-md border border-zinc-300 bg-transparent px-3 py-1 pl-10 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-600 dark:border-zinc-800 dark:text-zinc-50"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex w-full items-center justify-center rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-700 disabled:pointer-events-none disabled:opacity-50"
                        >
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Submit Request
                        </button>
                    </form>

                    <div className="text-center text-sm">
                        Already have an account?{" "}
                        <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-500 hover:underline">
                            Sign in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

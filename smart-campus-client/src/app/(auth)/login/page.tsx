
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { cn } from "@/lib/utils";
import { Loader2, Lock, Mail, ShieldCheck, UserCircle2, GraduationCap, School } from "lucide-react";
import Link from "next/link";

type LoginStep = "role-selection" | "credentials";

export default function LoginPage() {
    const [step, setStep] = useState<LoginStep>("role-selection");
    const [selectedRole, setSelectedRole] = useState<"admin" | "faculty" | "student" | null>(null);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleRoleSelect = (role: "admin" | "faculty" | "student") => {
        setSelectedRole(role);
        setStep("credentials");
        setError("");
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Fetch user role from Firestore
            const userDoc = await getDoc(doc(db, "users", user.uid));

            if (userDoc.exists()) {
                const storedRole = userDoc.data().role;

                // Validation: Ensure they are logging into the correct role portal
                // This is a UI-level check, security rules should also enforce this on data access
                if (storedRole !== selectedRole) {
                    throw new Error(`Invalid role. You are registered as a ${storedRole}, but tried to login as ${selectedRole}.`);
                }

                router.push(`/${storedRole}`);
            } else {
                // Fallback/Error state if user exists in Auth but not Firestore
                setError("User profile not found. Please contact admin.");
            }
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Invalid credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Branding & Visual */}
            <div className="hidden lg:flex flex-col justify-between bg-zinc-900 p-10 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 z-0" />
                <div className="relative z-10">
                    <div className="flex items-center gap-2 font-bold text-2xl">
                        <ShieldCheck className="w-8 h-8 text-indigo-400" />
                        <span>SmartCampus</span>
                    </div>
                    <div className="mt-20">
                        <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
                            {step === "role-selection" ? "Welcome Back" : `Login as ${selectedRole?.charAt(0).toUpperCase()}${selectedRole?.slice(1)}`}
                        </h1>
                        <p className="mt-6 text-lg text-zinc-400 max-w-md">
                            A comprehensive ecosystem driven by AI to optimize learning, streamline operations, and enhance student success.
                        </p>
                    </div>
                </div>
                <div className="relative z-10 text-xs text-zinc-500">
                    © 2026 Smart Campus Systems. All rights reserved.
                </div>
            </div>

            {/* Right: Login Form */}
            <div className="flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6">
                <div className="w-full max-w-md space-y-8">

                    {step === "role-selection" && (
                        <div className="space-y-6">
                            <div className="text-center lg:text-left">
                                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                                    Select your role
                                </h2>
                                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                                    Choose how you want to access the portal.
                                </p>
                            </div>
                            <div className="grid gap-4">
                                <button
                                    onClick={() => handleRoleSelect("student")}
                                    className="flex items-center p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-indigo-500 hover:shadow-md transition-all group text-left"
                                >
                                    <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-full group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/30 transition-colors">
                                        <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Student</h3>
                                        <p className="text-sm text-zinc-500">Access grades, attendance, and coursework.</p>
                                    </div>
                                </button>

                                <button
                                    onClick={() => handleRoleSelect("faculty")}
                                    className="flex items-center p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-purple-500 hover:shadow-md transition-all group text-left"
                                >
                                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-full group-hover:bg-purple-100 dark:group-hover:bg-purple-900/30 transition-colors">
                                        <School className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Faculty</h3>
                                        <p className="text-sm text-zinc-500">Manage classes, attendance, and grading.</p>
                                    </div>
                                </button>

                                <button
                                    onClick={() => handleRoleSelect("admin")}
                                    className="flex items-center p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-zinc-500 hover:shadow-md transition-all group text-left"
                                >
                                    <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-full group-hover:bg-zinc-200 dark:group-hover:bg-zinc-700 transition-colors">
                                        <ShieldCheck className="w-6 h-6 text-zinc-600 dark:text-zinc-400" />
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Admin/HOD</h3>
                                        <p className="text-sm text-zinc-500">System configuration and department oversight.</p>
                                    </div>
                                </button>
                            </div>
                        </div>
                    )}

                    {step === "credentials" && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-5 duration-300">
                            <button
                                onClick={() => setStep("role-selection")}
                                className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 mb-4"
                            >
                                ← Back to role selection
                            </button>

                            <div className="text-center lg:text-left">
                                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                                    Sign in
                                </h2>
                                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                                    Enter your credentials for <strong>{selectedRole?.toUpperCase()}</strong> access.
                                </p>
                            </div>

                            <form onSubmit={handleLogin} className="space-y-6">
                                <div className="space-y-4">
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                                        <input
                                            type="email"
                                            placeholder="Email address"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className={cn(
                                                "flex h-11 w-full rounded-md border border-zinc-300 bg-transparent px-3 py-1 pl-10 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:text-zinc-50",
                                                error && "border-red-500 focus-visible:ring-red-500"
                                            )}
                                            required
                                        />
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className={cn(
                                                "flex h-11 w-full rounded-md border border-zinc-300 bg-transparent px-3 py-1 pl-10 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:text-zinc-50",
                                                error && "border-red-500 focus-visible:ring-red-500"
                                            )}
                                            required
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <div className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">
                                        {error}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="inline-flex w-full items-center justify-center rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-700 disabled:pointer-events-none disabled:opacity-50"
                                >
                                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Sign In
                                </button>
                            </form>

                            <div className="text-center text-sm">
                                {selectedRole === 'admin' ? (
                                    <div className="space-x-1">
                                        <span>New Institute?</span>
                                        <Link href="/signup" className="font-medium text-indigo-600 hover:text-indigo-500 hover:underline">
                                            Create Admin Account
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-x-1">
                                        <span>New {selectedRole}?</span>
                                        <Link href="/request-access" className="font-medium text-indigo-600 hover:text-indigo-500 hover:underline">
                                            Request Access
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

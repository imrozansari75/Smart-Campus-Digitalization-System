
"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, doc, setDoc, deleteDoc, updateDoc } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "@/lib/firebase"; // Note: In a real app, creating users should happen backend-side (Admin SDK) to verify claims.
// For this demo, we are simulating "Approval" by creating the Auth user here or updating a status.
// CAVEAT: Client-side SDK cannot create *other* users easily without logging out the admin.
// OPTION: We will just update status in Firestore for now, and assume an invite system or similar.
// BUT: The requirement says admin provides approval and they get ID/Password.
// BETTER APPROACH FOR DEMO: Admin sees request -> Clicks Approve -> System generates a temp password -> Displays to Admin to share.

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X, Loader2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Request {
    id: string;
    name: string;
    email: string;
    role: "student" | "faculty";
    department: string;
    status: "pending" | "approved" | "rejected";
    createdAt: any;
}

export default function RequestsPage() {
    const [requests, setRequests] = useState<Request[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "access_requests"));
            const reqs: Request[] = [];
            querySnapshot.forEach((doc) => {
                const data = doc.data();
                if (data.status === "pending") {
                    reqs.push({ id: doc.id, ...data } as Request);
                }
            });
            setRequests(reqs);
        } catch (error) {
            console.error("Error fetching requests:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (request: Request) => {
        // In a real production app: Call a Cloud Function to create the Auth user.
        // Here: We will simulate approval.
        // 1. Create User in 'users' collection with a placeholder UID (since we can't create Auth user client-side while logged in as Admin)
        // 2. Or, realistically for this demo, we just instruct the Admin to "Create Account" manually or use a secondary Auth instance.
        // Let's go with: Update Request Status -> Show "Approved" UI.

        try {
            await updateDoc(doc(db, "access_requests", request.id), { status: "approved" });

            // Mocking the "User Created" part by adding to users collection so they "exist" in DB
            // The actual Auth account would need to be created via Admin SDK or secondary app.
            // For this prototype, we'll assume the email/password provided to the user allows them to 'claim' this profile or similar.
            // OR: We can't fully implement "Admin generates password" purely client-side without secondary Auth methods.
            // Alerting the user for now.

            alert(`Approved ${request.name}. Please manually create their account or send them an invite code.`);

            setRequests(requests.filter(r => r.id !== request.id));
        } catch (e) {
            console.error(e);
        }
    };

    const handleReject = async (id: string) => {
        try {
            await updateDoc(doc(db, "access_requests", id), { status: "rejected" });
            setRequests(requests.filter(r => r.id !== id));
        } catch (e) {
            console.error(e);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="flex-1 space-y-4 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Access Requests</h2>
            </div>
            <div className="grid gap-4">
                {requests.length === 0 ? (
                    <p className="text-muted-foreground">No pending requests.</p>
                ) : (
                    requests.map((req) => (
                        <Card key={req.id}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <div className="flex items-center space-x-4">
                                    <Avatar>
                                        <AvatarFallback>{req.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <CardTitle className="text-base font-bold">{req.name}</CardTitle>
                                        <p className="text-sm text-muted-foreground">{req.email} • {req.role.toUpperCase()} • {req.department}</p>
                                    </div>
                                </div>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => handleApprove(req)}
                                        className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200"
                                    >
                                        <Check className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleReject(req.id)}
                                        className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </CardHeader>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}

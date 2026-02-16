export type UserRole = 'admin' | 'faculty' | 'student' | 'hod';

export interface UserProfile {
    uid: string;
    email: string;
    role: UserRole;
    displayName?: string;
    department?: string;
}

export interface StudentProfile extends UserProfile {
    role: 'student';
    semester: number;
    academic_history: Array<{
        semester: number;
        gpa: number;
        subjects: Array<{
            code: string;
            name: string;
            grade: string;
            score: number;
        }>;
    }>;
    risk_flag: boolean;
    attendance_summary: {
        total_sessions: number;
        present_sessions: number;
        percentage: number;
    };
}

export interface AttendanceRecord {
    id: string;
    studentId: string;
    subjectId: string;
    timestamp: Date;
    status: 'present' | 'absent' | 'late';
    sessionId: string;
    geolocation?: {
        lat: number;
        lng: number;
    };
}

export interface FinanceRecord {
    id: string;
    studentId: string;
    amount: number;
    type: 'tuition' | 'exam' | 'hostel' | 'other';
    status: 'paid' | 'pending' | 'overdue';
    dueDate: Date;
    paidDate?: Date;
    transactionId?: string;
}

export interface Grievance {
    id: string;
    studentId: string;
    category: 'academic' | 'infrastructure' | 'hostel';
    description: string;
    status: 'pending' | 'in-progress' | 'resolved';
    createdAt: Date;
    updatedAt: Date;
    assignedTo?: string; // HOD ID
}

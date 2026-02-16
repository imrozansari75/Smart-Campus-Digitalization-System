import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function RiskList() {
    return (
        <div className="space-y-8">
            <div className="flex items-center">
                <Avatar className="h-9 w-9">
                    <AvatarImage src="/avatars/01.png" alt="Avatar" />
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">John Doe</p>
                    <p className="text-sm text-muted-foreground">
                        CSE - Semester 4
                    </p>
                </div>
                <div className="ml-auto font-medium text-red-500">Critical (Below 60%)</div>
            </div>
            <div className="flex items-center">
                <Avatar className="h-9 w-9">
                    <AvatarImage src="/avatars/02.png" alt="Avatar" />
                    <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">Jane Smith</p>
                    <p className="text-sm text-muted-foreground">
                        ECE - Semester 2
                    </p>
                </div>
                <div className="ml-auto font-medium text-orange-500">Warning (72%)</div>
            </div>
            <div className="flex items-center">
                <Avatar className="h-9 w-9">
                    <AvatarImage src="/avatars/03.png" alt="Avatar" />
                    <AvatarFallback>WK</AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">William Kim</p>
                    <p className="text-sm text-muted-foreground">
                        ME - Semester 6
                    </p>
                </div>
                <div className="ml-auto font-medium text-red-500">Critical (Fees Due)</div>
            </div>
        </div>
    );
}

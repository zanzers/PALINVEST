import { BottomNav } from "@/components/dashboard/BottomNav";
import { Sidebar } from "@/components/dashboard/SideBar";
// import { TopBar } from "@/components/dashboard/TopBar";
import { getCurrentUser } from "@/services/auth/session";
import { redirect } from "next/navigation";


export default async function DashboardLayout({ children } : { children: React.ReactNode}){

    const user = await getCurrentUser();
    if(!user) redirect("/login");

    return (
        <div className="min-h-screen bg-background">

            <Sidebar />


            <div className="flex min-h-screen flex-col lg:pl-64">
                {/* <TopBar user={user}/> */}
                <main className="px-4 py-6 pb-28 lg:px-8 lg:pb-8"> {children} </main>

                                
            </div>

            <BottomNav />
        </div>
    );



}
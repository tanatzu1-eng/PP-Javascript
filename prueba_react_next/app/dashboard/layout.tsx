import Link from "next/link";


export default function DashboardLayout({children}: {children: React.ReactNode;}) {
    return(
        <aside className = "grid grid-cols-12 bg-stone-900">
            <div className = "col-start-1 col-span-3 bg-violet-950 min-h-screen">

                <p className="text-center p-5">Menu Lateral</p>

                <br />
                <br />

                <div>
                    <Link className="bg-violet-900 p-2 m-2 rounded-2xl" href = "/dashboard">Dashboard</Link>
                </div>

                <br />

                <div>
                    <Link className="bg-violet-900 p-2 m-2 rounded-2xl" href = "/dashboard/settings">Dashboard Settings</Link>
                </div>
            </div>

            {children}
        </aside>
    );
};

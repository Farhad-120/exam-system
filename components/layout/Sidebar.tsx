import Link from "next/link";

export default function Sidebar() {

    return (

        <aside className="bg-gray-900 text-white w-64 min-h-screen p-5">

            <h2 className="text-2xl font-bold mb-10">
                Student Panel
            </h2>

            <nav className="space-y-3">

                <Link
                    href="/dashboard"
                    className="block p-3 rounded hover:bg-blue-600"
                >
                    Dashboard
                </Link>

                <Link
                    href="/exam"
                    className="block p-3 rounded hover:bg-blue-600"
                >
                    Start Exam
                </Link>

                <Link
                    href="/history"
                    className="block p-3 rounded hover:bg-blue-600"
                >
                    Exam History
                </Link>

                <Link
                    href="/profile"
                    className="block p-3 rounded hover:bg-blue-600"
                >
                    Profile
                </Link>

                <Link
                    href="/result"
                    className="block p-3 rounded hover:bg-blue-600"
                >
                    Result
                </Link>

            </nav>

        </aside>

    )

}
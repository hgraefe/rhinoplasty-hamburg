import RootLayout from "@/app/[lang]/layout";
import Link from "next/link";

export default function NotFound() {
    return (
        <RootLayout params={Promise.resolve({lang: "de"})}>
            <main className={"flex flex-grow justify-center items-center bg-primary text-light"}>
                <div className={"text-center flex flex-col space-y-4"}>
                    <h1 className={"text-4xl"}>Seite konnte nicht gefunden werden.</h1>
                    <p className={"text-lg"}>Versuche es später erneut oder kehre auf die <Link href={"/"} className={
                        "underline font-bold"
                    }>Homepage</Link> zurück.</p>
                </div>
            </main>
        </RootLayout>
    )
}
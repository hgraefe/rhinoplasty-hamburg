import type {Metadata} from "next";
import {Afacad} from "next/font/google";
import "../globals.css";
import Header from "@/app/_components/header";
import Footer from "@/app/_components/footer";

const afacad = Afacad({subsets: ["latin"],});

export const metadata: Metadata = {
    title: "Rhinoplastik Hamburg",
    description: "Ihr Rhinoplastik Chirurg in Hamburg. Dr. Graefe ist auf Nasenkorrekturen spezialisiert und bietet individuelle Beratung und Behandlungen an.",
};
export const viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
}

export default function RootLayout(
    {
        children,
    }: Readonly<{
        children: React.ReactNode;
    }>) {
    return (
        <html lang={"de"}>
        <body
            className={`${afacad.className} antialiased min-h-[100vh] flex flex-col text-primary bg-light bg`}>
        <Header locale={"de"}/>
        {children}
        <Footer lang={"de"}/>
        </body>
        </html>
    );
}

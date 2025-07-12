import type {Metadata} from "next";
import {Afacad} from "next/font/google";
import "../globals.css";
import Header from "@/app/_components/header";
import Footer from "@/app/_components/footer";

const afacad = Afacad({subsets: ["latin"],});

export const metadata: Metadata = {
    title: "Rhinoplasty Hamburg",
    description: "Your Rhinoplasty Surgeon in Hamburg. Dr. Graefe specializes in nose corrections and offers personalized consultations and treatments.",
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
        <html lang={"en"}>
        <body
            className={`${afacad.className} antialiased min-h-[100vh] flex flex-col text-primary bg-light`}
        >
        <Header locale={"en"}/>
        {children}
        <Footer lang={"en"}/>
        </body>
        </html>
    );
}

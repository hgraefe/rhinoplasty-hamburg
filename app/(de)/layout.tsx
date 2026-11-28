import "../globals.css";
import Header from "@/app/_components/header";
import Footer from "@/app/_components/footer";
import {bodyFont, headingFont} from "@/app/fonts";
import {layoutMetadata} from "@/app/metadata";

export const metadata = layoutMetadata("de");

export const viewport = {
    width: 'device-width',
    initialScale: 1,
}

export default function RootLayout(
    {
        children,
    }: Readonly<{
        children: React.ReactNode;
    }>) {
    return (
        <html lang={"de"} className={`${headingFont.variable} ${bodyFont.variable}`}>
        <body
            className={`${bodyFont.className} antialiased min-h-[100vh] flex flex-col text-primary bg-light`}>
        <Header locale={"de"}/>
        {children}
        <Footer lang={"de"}/>
        </body>
        </html>
    );
}

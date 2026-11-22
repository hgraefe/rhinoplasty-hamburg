import "../globals.css";
import Header from "@/app/_components/header";
import Footer from "@/app/_components/footer";
import {afacad, nunito} from "@/app/fonts";
import {layoutMetadata} from "@/app/metadata";

export const metadata = layoutMetadata("en");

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
        <html lang={"en"} className={nunito.variable}>
        <body
            className={`${afacad.className} antialiased min-h-[100vh] flex flex-col text-primary bg-light`}>
        <Header locale={"en"}/>
        {children}
        <Footer lang={"en"}/>
        </body>
        </html>
    );
}

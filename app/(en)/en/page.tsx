import DefaultPage from "@/app/_components/default-page";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("en", "");

export default async function Home() {
    return (
        <DefaultPage lang={"en"}/>
    );
}
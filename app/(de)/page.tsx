import DefaultPage from "@/app/_components/default-page";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("de", "");

export default function Home() {
    return (
        <DefaultPage lang={"de"}/>
    );
}
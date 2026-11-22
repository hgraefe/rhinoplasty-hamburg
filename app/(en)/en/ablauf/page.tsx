import Process from "@/app/_components/process";
import {pageMetadata} from "@/app/metadata";

export const metadata = pageMetadata("en", "/ablauf", "home-header-navbar-process");

export default function Home() {
    return (
        <Process lang={"en"}/>
    );
}
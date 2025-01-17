export default async function Kontakt({params}: { params: Promise<{ lang: string }> }) {
    const {lang} = await params;

    return (
        <>{lang}</>
    )
}
'use client'

import Script from "next/script";

export default function Medflex() {
    return (
        <>
            <Script src="https://arzt.medflex.de/kontakt/widget/v2.js" strategy="lazyOnload" onLoad={() => {
                const widget = document.createElement('medflex-widget');
                widget.setAttribute('type', 'medium');
                widget.setAttribute('href', 'https://arzt.medflex.de/kontakt/hno/hamburg/dr-hendrik-graefe/wfsxyt');
                document.getElementById('medflex-widget-container2')?.appendChild(widget);
            }}/>
            <Script src="https://arzt.medflex.de/kontakt/widget/v2.js" strategy="lazyOnload" onLoad={() => {
                const widget = document.createElement('medflex-widget');
                widget.setAttribute('type', 'small');
                widget.setAttribute('href', 'https://arzt.medflex.de/kontakt/hno/hamburg/dr-hendrik-graefe/wfsxyt');
                document.getElementById('medflex-widget-container1')?.appendChild(widget);
            }}/>
        </>
    )
}
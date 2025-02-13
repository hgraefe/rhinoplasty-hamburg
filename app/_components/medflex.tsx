'use client'

import Script from "next/script";

export default function Medflex() {
    return (
        <>
            <div id="medflex-widget-container"></div>
            <Script src="https://arzt.medflex.de/kontakt/widget/v2.js" strategy="lazyOnload" onLoad={() => {
                const widget = document.createElement('medflex-widget');
                widget.setAttribute('type', 'small');
                widget.setAttribute('href', 'https://arzt.medflex.de/kontakt/hno/hamburg/dr-hendrik-graefe/wfsxyt');
                document.getElementById('medflex-widget-container')?.appendChild(widget);
            }}/>
        </>
    )
}
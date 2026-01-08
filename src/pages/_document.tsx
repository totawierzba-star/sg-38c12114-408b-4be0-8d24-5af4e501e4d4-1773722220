import { Html, Head, Main, NextScript } from "next/document";
import { SEOElements } from "@/components/SEO";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* SEO Meta Tags */}
        <SEOElements />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://piotrwierzba.online" />
        
        {/* Language alternatives */}
        <link rel="alternate" hrefLang="en" href="https://piotrwierzba.online" />
        
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        
        {/* Structured Data - Person Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Piotr Wierzba",
              jobTitle: "Digital Marketing Expert",
              description: "Digital Marketing Expert with 10+ years of experience in SEO, SEM, and analytics",
              url: "https://piotrwierzba.online",
              image: "https://piotrwierzba.online/1000010843.jpg",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Warsaw",
                addressCountry: "Poland"
              },
              email: "piotr.wierzba.kontakt@gmail.com",
              alumniOf: [
                {
                  "@type": "EducationalOrganization",
                  name: "Warsaw School of Economics"
                }
              ],
              knowsAbout: ["Digital Marketing", "SEO", "SEM", "Google Analytics", "Marketing Automation"],
              sameAs: [
                "https://www.linkedin.com/in/piotrwierzba"
              ]
            })
          }}
        />

        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TZX6628Q');`
        }} />
      </Head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-TZX6628Q"
            height="0" 
            width="0" 
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

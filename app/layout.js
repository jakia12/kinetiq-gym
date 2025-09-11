// app/layout.js
import Script from "next/script";
import Footer from "./components/shared/Footer";
import Header from "./components/shared/Header"; // updated path
import "./globals.css";
import "./webflow.css";

export const metadata = {
  title: "KINETIQ",
  description: "Fitness website built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Webflow-style font preconnects */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* WebFont loader */}
        <Script
          src="https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js"
          strategy="beforeInteractive"
        />
        <Script id="webfont-init" strategy="beforeInteractive">
          {`
            WebFont.load({
              google: {
                families: [
                  "Oswald:200,300,400,500,600,700",
                  "Mona Sans:regular,500,600,700,800,900",
                  "Inter:regular,500,600,700,800,900",
                  "Anton:regular"
                ]
              }
            });
          `}
        </Script>
      </head>
      <body>
        <div className="page-wrapper">
          <Header />
          {children}
          <Footer />
        </div>
        <script src="/assets/js/main.js" defer></script>
      </body>
    </html>
  );
}

import "./globals.css";
import { bodyFont, displayFont, monoFont } from "./fonts";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";

export const metadata = {
  title: "Bhavani Nehra | Full Stack Developer",
  description:
    "Portfolio of Bhavani Nehra, a full stack developer building dashboards, storefronts and CMS sites that real teams adopt.",
};

// Runs before React hydrates so the saved theme is on <html> with no flash.
// Light is the default; dark is opt-in through the toggle.
const THEME_BOOTSTRAP = `(function(){try{var t=localStorage.getItem("app-theme");if(t==="dark")document.documentElement.setAttribute("data-theme","dark");}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

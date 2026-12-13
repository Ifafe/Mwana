import type { AppProps } from "next/app";
import Head from "next/head";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import { GoogleAnalytics } from "../components/GoogleAnalytics";
import { CookieBanner } from "../components/CookieBanner";
import "../styles/globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const lora = Lora({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-serif",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <style
          dangerouslySetInnerHTML={{
            __html: `:root{--font-sans:${plusJakartaSans.style.fontFamily};--font-serif:${lora.style.fontFamily};}`,
          }}
        />
      </Head>
      <GoogleAnalytics />
      <Component {...pageProps} />
      <CookieBanner />
    </>
  );
}

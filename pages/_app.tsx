import "@/styles/globals.css";
import { AppProps } from "next/app";
import GoogleAnalytics from "@/components/Analytics";
function MyApp({ Component, pageProps }: AppProps) {
  return (
    <main className="scroll-smooth antialiased [font-feature-settings:'ss01']">
      <Component {...pageProps} />
      <GoogleAnalytics ga_id="G-9K4400LNGW" />
    </main>
  );
}

export default MyApp;

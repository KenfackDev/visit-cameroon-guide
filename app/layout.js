import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "VisCamGuide | Discover Cameroon",
  description: "Your modern full-stack travel guide to exploring Cameroon.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {/* Navbar stays anchored cleanly on top of all views */}
        <Navbar />
        {children}
      </body>
    </html>
  );
}
import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
export const metadata = { title: "VYRA AI — Practice. Analyze. Improve.", description: "AI interview & viva simulator" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={jakarta.variable}><body className="font-sans">{children}</body></html>;
}

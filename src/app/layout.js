import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["300", "400", "600", "700", "900"],
  display: "swap",
});

export const metadata = {
  title: "مبادرة التعلم مدى الحياة",
  description: "مبادرة التعلم مدى الحياة - نسعى لتمكين الأفراد وتطوير المهارات.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

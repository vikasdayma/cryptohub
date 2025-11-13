import "./globals.css";
import Sidebar from "@/components//common/Sidebar";
import { ThemeProvider } from "@/themeprovider/ThemeProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground transition-colors duration-500">
        <ThemeProvider>
          <div className="flex">
            {/* Sidebar on the left */}
            
            <Sidebar />

            {/* Main content area */}
            <main className="flex-1  overflow-y-auto">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

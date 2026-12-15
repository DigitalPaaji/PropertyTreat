
import { SiteDataProvider } from "@/context/SiteDataContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteDataProvider>
          {children}
        </SiteDataProvider>
      </body>
    </html>
  );
}

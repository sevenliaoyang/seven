import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider, themeBootstrapScript } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Nexus Ontology — 生物制药术语标准化平台",
  description:
    "Hosted biomedical ontologies plus a terminology normalization workbench for biopharma data teams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // themeBootstrapScript may add `dark` to <html> before hydration
    <html lang="zh-CN" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body className="min-h-dvh">
        <ThemeProvider>
          <I18nProvider>
            <AppShell>{children}</AppShell>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

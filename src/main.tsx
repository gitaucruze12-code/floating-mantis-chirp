import { createRoot } from "react-dom/client";
import { getContent, isPreview, loadContent } from "@/cms/content";
import { applyTheme } from "@/cms/theme";
import { putLandingBeforeHome } from "@/hooks/useBackToLanding";
import { language } from "@/i18n";
import { loadRates } from "@/lib/money";
import "./globals.css";
import "./responsive.css";

const root = createRoot(document.getElementById("root")!);

const start = async () => {
  document.documentElement.lang = language;
  putLandingBeforeHome();
  await Promise.all([loadContent(), loadRates()]);
  applyTheme(getContent().theme);
  // Loaded second, so listing data already includes the admin's changes.
  const { default: App } = await import("./App");
  root.render(<App />);

  if (isPreview) {
    const { startPreview } = await import("@/cms/preview");
    const refresh = () => {
      applyTheme(getContent().theme);
      root.render(<App />);
    };
    startPreview(refresh);
    // Catches anything changed while the preview was still opening.
    refresh();
  }
};

start();

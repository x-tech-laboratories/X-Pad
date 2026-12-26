// The sections of the app, in the order the sidebar lists them.

import type { AppChrome, AppPage } from "@x-tech-laboratories/x-app/app/web/app_page";
import { HistoryView } from "@x-tech-laboratories/x-app/app/web/item_history";

import { PadView } from "./pad/PadView.tsx";

export const pages: AppPage[] = [
  { id: "pad", label: "Pad", view: () => <PadView />, view_key: () => "" },
  { id: "history", label: "History", view: () => <HistoryView subtitle="What the pad said before." /> },
];

// The pad fills the window and scrolls inside itself.
export function use_chrome(parts: readonly string[]): AppChrome {
  return (parts[0] ?? "pad") === "pad" ? { contained: true } : {};
}

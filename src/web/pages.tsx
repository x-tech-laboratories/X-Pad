// The sections of the app, in the order the sidebar lists them.

import type { AppPage } from "@x-tech-laboratories/x-app/app/web/app_page";
import { HistoryView } from "@x-tech-laboratories/x-app/app/web/item_history";
import { text_page } from "@x-tech-laboratories/x-app/app/web/text_page";

export const pages: AppPage[] = [
  text_page({ name: "pad", label: "Pad", field: "text", placeholder: "Write anything" }),
  { id: "history", label: "History", view: () => <HistoryView subtitle="What the pad said before." /> },
];

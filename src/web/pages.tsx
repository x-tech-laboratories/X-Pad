// The sections of the app, in the order the sidebar lists them, and the pad as a widget.

import type { AppPage } from "@x-tech-laboratories/x-app/app/web/app_page";
import { HistoryView } from "@x-tech-laboratories/x-app/app/web/item_history";
import { text_page, text_widget, type TextPageOptions } from "@x-tech-laboratories/x-app/app/web/text_page";

const pad: TextPageOptions = { name: "pad", label: "Pad", field: "text", placeholder: "Write anything" };

export const pages: AppPage[] = [
  text_page(pad),
  { id: "history", label: "History", view: () => <HistoryView subtitle="What the pad said before." /> },
];

export const widget_views = { pad: text_widget(pad) };

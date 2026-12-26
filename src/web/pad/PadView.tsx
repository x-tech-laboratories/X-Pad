// The pad: one text that fills the page and saves itself.

// ── Imports ──────────────────────────────────────────────────────────────────

import { HistoryButton } from "@x-tech-laboratories/x-app/app/web/item_history";
import { PageHeading } from "@x-tech-laboratories/x-app/web/react/layout";
import { RichText } from "@x-tech-laboratories/x-app/web/react/rich_text";
import { Loaded } from "@x-tech-laboratories/x-app/web/react/states";

import { calls, use_data } from "../api.ts";
import { use_autosave, type SaveState } from "./use_autosave.ts";

// ── Pad ──────────────────────────────────────────────────────────────────────

function SaveStatus({ state, retry }: { state: SaveState; retry: () => void }) {
  if (state === "failed") {
    return (
      <span role="alert">
        Not saved. <button type="button" onClick={retry}>Try again</button>
      </span>
    );
  }
  return <span className="muted small" role="status">{state === "saving" ? "Saving…" : "Saved"}</span>;
}

function Pad({ stored }: { stored: string }) {
  const { text, state, change, flush } = use_autosave(stored, (next) => calls().save_pad(next));
  return (
    <div className="pad">
      <PageHeading title="Pad">
        <SaveStatus state={state} retry={() => void flush()} />
        <HistoryButton kind="pad" item_id="pad" name="Pad" />
      </PageHeading>
      <RichText label="Pad" placeholder="Write anything" value={text ?? ""} on_change={change} on_blur={() => void flush()} autofocus class_name="pad-text" />
    </div>
  );
}

export function PadView() {
  const stored = use_data((api) => api.get_pad());
  return <Loaded resource={stored}>{(text) => <Pad stored={text} />}</Loaded>;
}

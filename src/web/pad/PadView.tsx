// The pad: one text that fills the page and saves itself.

// ── Imports ──────────────────────────────────────────────────────────────────

import { HistoryIcon, Icon } from "@x-tech-laboratories/x-app/web/react/icons";
import { PageHeading } from "@x-tech-laboratories/x-app/web/react/layout";
import { RichText } from "@x-tech-laboratories/x-app/web/react/rich_text";
import { Loaded } from "@x-tech-laboratories/x-app/web/react/states";

import { calls, use_data } from "../api.ts";
import { use_autosave, type SaveState } from "./use_autosave.ts";

// ── Pad ──────────────────────────────────────────────────────────────────────

function SaveStatus({ state, retry }: { state: SaveState; retry: () => void }) {
  if (state === "failed") {
    return (
      <span className="pad-status" role="alert">
        Not saved. <button type="button" onClick={retry}>Try again</button>
      </span>
    );
  }
  return <span className="pad-status muted small" role="status">{state === "saving" ? "Saving…" : "Saved"}</span>;
}

function Pad({ stored }: { stored: string }) {
  const { text, state, change, flush } = use_autosave(stored, (next) => calls().save_pad(next));
  return (
    <>
      <PageHeading
        title="Pad"
        actions={
          <>
            <SaveStatus state={state} retry={() => void flush()} />
            <a className="button icon" href="#/history" aria-label="History" title="History">
              <Icon icon={HistoryIcon} />
            </a>
          </>
        }
      />
      <RichText label="Pad" placeholder="Write anything" value={text ?? ""} on_change={change} on_blur={() => void flush()} autofocus class_name="fills pad-text" />
    </>
  );
}

export function PadView() {
  const stored = use_data((api) => api.get_pad());
  return <Loaded resource={stored}>{(text) => <Pad stored={text} />}</Loaded>;
}

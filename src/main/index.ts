// The desktop app's window: Electron's main process, which shows X-Pad and leaves the work to this computer's daemon.

import * as electron from "electron";
import { run_desktop } from "@x-tech-laboratories/x-app/app/desktop";

import { app } from "../app.ts";

run_desktop(app, electron, { main_dir: import.meta.dirname });

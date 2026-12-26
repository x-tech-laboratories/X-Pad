// The desktop app's AppImage and Flatpak bundle, from X-App's preset.

import { electron_builder_config } from "@x-tech-laboratories/x-app/config/electron_builder";

export default electron_builder_config({ id: "x-pad", name: "X-Pad", app_id: "com.xtechlaboratories.xpad", comment: "One scratchpad that saves itself", link_scheme: "x-pad" });

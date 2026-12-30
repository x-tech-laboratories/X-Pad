// X-Pad: one scratchpad, a single Markdown text, the same on every device. X-App runs all of it from this object.

import { define_app } from "@x-tech-laboratories/x-app";
import { HistoryIcon, NotesIcon } from "@x-tech-laboratories/x-app/web/react/icons";

const morning = `## Today

- [ ] Water the plants
- [ ] Call the dentist about Thursday
- [ ] Return the library books

## Shopping

- Oat milk
- Coffee
- Lamp bulbs, the small screw kind

The spare key is with **Sam**.`;

export default define_app({
  id: "x-pad",
  name: "X-Pad",
  description: "One scratchpad that saves itself",
  summary: "Serves X-Pad as a web app and syncs its devices.",
  instructions: "X-Pad holds one scratchpad, a single Markdown text. Read it with get_pad; update_pad replaces all of it.",
  data_name: "pad",
  ports: { server: 7830, sync: 27831, mcp: 3924 },
  server_example: "https://pad.example.org",

  records: {
    pad: {
      label: "Pad",
      single: true,
      body: "text",
      fields: { text: { type: "markdown", hint: "What is written on the pad, as Markdown.", placeholder: "Write anything" } },
    },
  },

  pages: {
    pad: { label: "Pad", shows: "pad", icon: NotesIcon },
    history: { label: "History", shows: "history", subtitle: "What the pad said before.", icon: HistoryIcon },
  },

  // Not marked safe for a lock screen, since a pad may hold anything.
  widgets: {
    pad: { name: "Pad", shows: "pad", sizes: ["fill", "tall"], places: ["sidebar", "glass", "home_screen"] },
  },

  // The flake also gives the package X-DE loads, one for every processor.
  package: { nix: { x_de: true } },

  // A pad may show pictures from other sites.
  security: { images_from: ["https:"] },

  // The second write is the day's later edit, so the pad's history holds more than one version.
  dev: {
    seed: ({ commands }) => {
      commands.update_pad({ text: morning });
      commands.update_pad({ text: `${morning.replace("[ ] Water", "[x] Water").replace("- Coffee\n", "")}\n\n> Idea: a shelf over the desk, 80 cm wide.` });
    },
  },
});

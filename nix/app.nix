# X-Pad as X-App's Nix lib builds it; the flake and shell.nix both read it.
{
  name = "x-pad";
  display_name = "X-Pad";
  env_prefix = "X_PAD";
  src = ../.;
  description = "X-Pad: what it keeps, synced through your own server";
  module_description = "a web app that its devices sync with";
  desktop_comment = "X-Pad";
  port = 7830;
  database_file = "pad.db";
  sync_example = "https://pad.example.org/api/";
  desktop = true;
}

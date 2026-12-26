# X-Pad as X-App's Nix lib builds it; the flake and shell.nix both read it.
{
  name = "x-pad";
  display_name = "X-Pad";
  env_prefix = "X_PAD";
  src = ../.;
  description = "One scratchpad that saves itself, the same on every device";
  module_description = "a web app that its devices sync with";
  desktop_comment = "One scratchpad that saves itself";
  link_scheme = "x-pad";
  port = 7830;
  sync_port = 27831;
  database_file = "pad.db";
  sync_example = "https://pad.example.org/api/";
}

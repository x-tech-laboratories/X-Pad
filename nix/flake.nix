{
  description = "X-Pad";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    x-app.url = "github:x-tech-laboratories/X-App";
    # Not following nixpkgs: WPE-Node's binary cache has WPE WebKit built against its own, which takes hours to build.
    wpe-node.url = "github:WPE-Node/wpe-node";
  };

  outputs = inputs: inputs.x-app.lib.app_flake inputs ../.;
}

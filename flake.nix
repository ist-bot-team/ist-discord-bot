{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs =
    { nixpkgs, self, ... }:
    let
      forAllSystems =
        function:
        nixpkgs.lib.genAttrs [
          "x86_64-linux"
          "aarch64-linux"
          "x86_64-darwin"
          "aarch64-darwin"
        ] (system: function (import nixpkgs { inherit system; }));
    in
    {
      packages = forAllSystems (pkgs: rec {
        ist-discord-bot = pkgs.callPackage ./nix/package.nix { };
        default = ist-discord-bot;
      });

      nixosModules = rec {
        ist-discord-bot = import ./nix/module.nix;
        default = ist-discord-bot;
      };

      checks = forAllSystems (
        pkgs:
        let
          inherit (pkgs.stdenv.hostPlatform) system;
          inherit (self.packages.${system}) ist-discord-bot;
        in
        {
          pnpm-deps = ist-discord-bot.pnpmDeps;
        }
      );

      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          buildInputs = with pkgs; [
            nodejs_26
            pnpm_11
          ];
        };
      });
    };
}

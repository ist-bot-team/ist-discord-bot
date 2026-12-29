{
  fetchPnpmDeps,
  lib,
  makeWrapper,
  nodejs_26,
  pnpmBuildHook,
  pnpmConfigHook,
  pnpm_11,
  stdenvNoCC,
  ...
}:
let
  nodejs = nodejs_26;
  pnpm = pnpm_11;
in
stdenvNoCC.mkDerivation (finalAttrs: {
  pname = "ist-discord-bot";
  version = (lib.importJSON ../package.json).version;
  src = lib.fileset.toSource {
    root = ../.;
    fileset = lib.fileset.unions [
      ../src
      ../package.json
      ../pnpm-lock.yaml
      ../tsconfig.json
      ../prisma.config.ts
    ];
  };

  nativeBuildInputs = [
    makeWrapper
    nodejs
    pnpm
    pnpmConfigHook
    pnpmBuildHook
  ];

  pnpmDeps = fetchPnpmDeps {
    inherit pnpm;
    inherit (finalAttrs)
      pname
      version
      src
      ;
    fetcherVersion = 5;
    hash = "sha256-0LcgeQhmYnFqUM30cnAk85Z3QQc2O8qM4/A0+HTWK9I=";
  };

  pnpmBuildScript = "build";

  installPhase = ''
    runHook preInstall

    local -r packageOut="$out/lib/node_modules/ist-discord-bot"

    # delete dev dependencies
    rm -rf node_modules
    pnpm install --prod --no-optional --ignore-scripts

    mkdir -p "$packageOut"
    cp -r dist "$packageOut"
    cp -r node_modules "$packageOut"
    mkdir -p "$packageOut/src/prisma"
    cp -r src/prisma/migrations "$packageOut/src/prisma"

    # Force working directory to $packageOut because ist-discord-bot may assume paths are relative to it.
    makeWrapper "${lib.getExe nodejs}" "$out"/bin/ist-discord-bot \
      --set NODE_ENV production \
      --chdir "$packageOut" \
      --add-flags "--enable-source-maps" \
      --add-flags "$packageOut"/dist/bot.js

    runHook postInstall
  '';

  meta = {
    changelog = "https://github.com/ist-bot-team/ist-discord-bot/releases/tag/v${finalAttrs.version}";
    description = "Discord Bot for the IST Hub Discord server ";
    homepage = "https://github.com/ist-bot-team/ist-discord-bot";
    license = lib.licenses.mit;
    platforms = lib.platforms.linux;
    mainProgram = "ist-discord-bot";
    maintainers = with lib.maintainers; [ diogotcorreia ];
  };
})

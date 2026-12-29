# Real 3D maps

`tiles3d.js`: NASA-AMMOS 3DTilesRendererJS (`3d-tiles-renderer` 0.5.5 from npm, Apache 2.0, licence in LICENSE) with GLTFLoader and DRACOLoader from three.js 0.170 (MIT), bundled with esbuild, `three` left out:

    npm i 3d-tiles-renderer@0.5.5 three@0.170.0 esbuild
    export { TilesRenderer } from "3d-tiles-renderer/three"
    export { CesiumIonAuthPlugin, GoogleCloudAuthPlugin, GLTFExtensionsPlugin, ReorientationPlugin, TilesFadePlugin, UnloadTilesPlugin } from "3d-tiles-renderer/plugins"
    export { DRACOLoader } / { GLTFLoader } from three/examples
    esbuild: bundle, minify, format esm. Only `three` itself stays outside; `three/addons/...` must point to three/examples/jsm (a small resolve plugin does it)

`draco_*`: Google's Draco decoder (Apache 2.0) from three.js. Used by `games/street/real.js`.

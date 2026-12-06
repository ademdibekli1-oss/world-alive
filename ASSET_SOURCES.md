# WORLD ALIVE — 3D Asset Sources

This project uses selected external 3D assets in the city scene.

## Kenney environment models
- Source repository: https://github.com/syuhei176/ai-game-assets
- CDN: https://cdn.jsdelivr.net/gh/syuhei176/ai-game-assets@v1/models/environment/
- Models currently loaded: `tree_oak.glb`, `tree_pine.glb`, `tree_palm.glb`, `building_house.glb`
- Upstream README identifies these models as Kenney assets under CC0.
- Kenney: https://kenney.nl

## Runtime integration
- Three.js r128 GLTFLoader loads the GLB files from jsDelivr.
- Procedural tree geometry remains as a fallback if a model or CDN request fails.
- The existing city landmarks, collision logic, interiors and NPC simulation remain in place.

## Character assets — next integration stage
- Candidate modular character/animation library: https://github.com/NoLimitNexus/game-models
- This library uses a body kit with interchangeable clothing/hair parts and shared-skeleton animation clips. It must be integrated as a complete clothed rig, not by displaying its bare body model alone.
- Animation/skeleton credits and the exact upstream license files must be checked before shipping those files.

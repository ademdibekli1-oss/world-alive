# WORLD ALIVE — 3D Asset Sources

## Kenney environment models
- Source repository: https://github.com/syuhei176/ai-game-assets
- CDN: https://cdn.jsdelivr.net/gh/syuhei176/ai-game-assets@v1/models/environment/
- Models: `tree_oak.glb`, `tree_pine.glb`, `tree_palm.glb`, `building_house.glb`
- The upstream README identifies these as Kenney models under CC0.

## Kenney Mini Characters
- Source repository: https://github.com/Hidencod/tge-assets
- Pinned revision: `e5bd31ec8b339b25d66dd5816a21dd517bd1ae87`
- CDN: `https://cdn.jsdelivr.net/gh/Hidencod/tge-assets@e5bd31ec8b339b25d66dd5816a21dd517bd1ae87/packs/mini-characters/`
- Models used: six male and six female citizen GLBs (`character-male-a/b/c/d/e/f.glb`, `character-female-a/b/c/d/e/f.glb`)
- These models contain rigged skeletons and built-in clips including idle, walk, sprint, sit, interact and emotes.
- Upstream asset library identifies the Kenney collection as CC0 1.0.

## Runtime integration
- Three.js r128 GLTFLoader and SkeletonUtils clone each rigged model safely.
- A shared model cache prevents repeat downloads; each character gets its own skeleton and AnimationMixer.
- The player and city NPCs switch between idle, walk and sprint clips according to movement. Interior visitors use the same rigged model pool.
- The player can choose among all 12 appearances from the Character profile; the selected appearance is stored in the normal game save.
- NPC dialogue reflects each resident's current activity, mood and relationship level.
- Twelve base character variants are selected deterministically per actor; small height variation and staggered idle animation offsets reduce the repeated-clone appearance.
- The player can sprint with Shift on desktop or by holding the on-screen ⚡ button on touch devices.
- Existing procedural people remain as a fallback if a model cannot load.

## Credits and license notes
- Kenney: https://kenney.nl — CC0 assets, attribution not required.
- The environment source and character source are separate repositories; each asset retains its upstream license.
- City windows use individually tracked emissive materials; occupied-looking windows glow warm at night and return to daylight glass tones by day.
- Indoor visitor counts now follow the in-game clock (up to five daytime visitors), with mirrored route variants and idle/walk animation transitions.

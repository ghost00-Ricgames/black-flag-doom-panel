# Black Flag Doom Panel v2.1.0

GitHub-only update for Foundry V14, including build 14.371, and Black Flag 3.0.079 or later.

## Changes
- Player-facing Doom counter can be repositioned by dragging, with browser-local persistence.
- Keyboard support: focus the counter and use arrow keys; hold Shift for larger movements.
- The counter is kept within the viewport when moved or when the window size changes.
- Reviewed Foundry 14.371 security-related API changes and checked the module's use of Combat flags, ApplicationV2, settings, and audio.
- Existing Doom calculations, optional Expanded Doom, per-combat persistence, and audio preferences remain unchanged.

## Install and update

Permanent Foundry module manifest:

`https://raw.githubusercontent.com/ghost00-Ricgames/black-flag-doom-panel/main/module.json`

ZIP release asset: `https://github.com/ghost00-Ricgames/black-flag-doom-panel/releases/download/v2.1.0/black-flag-doom-panel.zip`

In Foundry Setup, use **Add-on Modules → Install Module** and paste the manifest URL. Existing stable installations with this manifest can use **Check Update**. Back up your world before upgrading.

**Validation:** Automated regression and ZIP checks passed. Live GM/player Foundry 14.371 testing has not been confirmed for this build, including movable-counter behavior.

This module is independently distributed via GitHub. There is no Foundry official package-directory publication.

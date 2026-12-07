# Changelog

## 2.1.0 — Foundry 14.371 review and movable counter
- Review Foundry 14.371 security-related API changes; no risky document-create, Setting reassignment, or script-macro workflow used.
- Allow dragging and keyboard movement of the Doom overlay; persist and restore client-local position while keeping it inside the viewport (issue #3).
- Add overlay interaction regression tests. No changes to Doom logic, combat flags, or sound behavior.
- Broad V14 compatibility retained; automated tests passed, live 14.371 multiplayer acceptance remains outstanding.

## 2.0.0 — Foundry V14 update (released 2026-10-24)
- Stable release through GitHub manifests, independent of Foundry's official listing.
- Monster Vault Doom rules, optional Expanded Doom, compact GM controls, hover explanations, per-combat persistence, player encounter selection, and configurable sound.
- Includes BFRD attribution and independent GMG tooltip wording.

## 2.0.0-rc.1 — Release candidate
- Add Kobold Press BFRD attribution (CC BY 4.0), separate from MIT code license.
- Include LICENSE and THIRD-PARTY-NOTICES.md in distributable ZIP.
- Rewrite nine optional GMG tooltip explanations to avoid dependence on guide prose.
- Incorporates all v2.0 development milestones and completed sound settings.
- Release packaging and publication workflow safety fixes; no gameplay changes after dev.7.

## 2.0.0-dev.7 — Milestone 4: Sound preferences
- Individually toggle combat-start, Doom-gain and Doom-spend sounds.
- Pick optional replacement audio files through Foundry V14 file-path inputs.
- Set master Doom volume as a percentage.
- Client-local audio mute.
- Preserve original sounds when no replacement is configured and avoid socket rebroadcast.
- Updated README and test coverage. **Not released.**

## 2.0.0-dev.6 — Contextual help
- Foundry-native localized hover descriptions for all GM actions, including unavailable actions.

## 2.0.0-dev.5 — Compact GM layout
- Compact default rules controls and collapsed Expanded Doom section.

## 2.0.0-dev.4 — Rules
- Monster Vault encounter CR tiers and spending.
- Optional GMG Expanded Doom, recovery, spending and bonus limits.

## 2.0.0-dev.2–dev.3 — Combat lifecycle
- Per-combat persistence, player encounter selection, active GM write authority.

## 2.0.0-dev.1 — Foundry V14 UI migration
- ApplicationV2 panel and overlay.


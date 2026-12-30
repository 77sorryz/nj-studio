# Changelog

## [1.1.0] - 2026-12-30

### Added
- **Plugin marketplace packaging** for Claude Code (\.claude-plugin/\), Codex (\.agents/plugins/\), and \gent-plugins.org\ (\plugin.json\).
- **One-command install** via px skills add nikhiljangid120/nj-studio\.
- **16th agent skill**: \skills/nj-motion-direction/SKILL.md\ (two-clock 60fps timing, 2-second mute test, caption test, pre-export 3-pass review).
- **Interactive 60fps Phrasing & Timing Sandbox**: \docs/phrasing-sandbox.html\ (zero dependencies).
- **Launch Kit & Acknowledgments**: \docs/viral-launch-kit.md\ and \docs/ACKNOWLEDGMENTS.md\.
- Community test suites merged from \@sar-kaar\ (#35) and \@Enrilefty\ (#36).

### Fixed
- Fixed UTF-8 symbol encoding in \README.md\.

## 0.1.0  -  Initial Open-Source Release (2026-12-25)

- Extracted standalone MIT-licensed `engine/` (325 core files) covering Remotion primitives, Three.js props, camera rigs, audio mastering, Whisper caption alignment, Playwright web captures, design tokens, and render CLI.
- Added 10 original first-party agent skills under `skills/`.
- Added GitHub Actions CI (`python -m compileall -q engine/`), issue/PR templates, `CONTRIBUTING.md`, `SECURITY.md`, and `ROADMAP.md`.
- Removed all hardcoded local paths, personal files, and third-party/licensed assets.

# Flyeng Career launch film

[Download the 12-second film with sound](https://github.com/nikhiljangid120/nj-studio/raw/refs/heads/main/examples/flyeng/launch.mp4)

From examples/hello-short, run `npm ci`. Use `npm run flyeng:board` for an eight-frame layout check in out/flyeng-board.png. Run `npm run flyeng` to export the full 720 frames with stereo cues. The first run may download Chromium. Set NJ_STUDIO_BROWSER to the absolute path of a compatible Chrome executable to reuse an existing installation.

The film reconstructs a code panel and animates an adjacent-swap bubble sort. It does not run a backend. The interactive tour below uses actual site captures.

Edit flyeng.json for the five values, contact frames and major cuts. The animation and score both read this file. Keep one contact per swap and allow at least 24 frames between contacts. Highlighted keys identify the active pair. The display shows the inverted pair before contact and its corrected order after landing. The counter records swaps only. Finish.tsx provides masked lettering and the key surfaces. The keycap effect uses a damped strike and delayed release, panned to the moving pair. Run `python -m pytest tests/test_flyeng.py` from the repository root before rendering. For a different number of swaps, also adapt the seven-contact test and preview positions.

## Interactive tour

[Visit Flyeng Career](https://flyeng-career.vercel.app/)

Open index.html from a local checkout. No server, package installation or sign-in is required. For a single portable file run `python build.py` here and open `out/Flyeng.html`.

Select the + markers or chapter buttons. Play the 14-second tour, scrub the timeline or switch between Orbit, Flat and Deck. Try sorting opens an interactive local bubble sort exercise with reset and step controls.

![Recorded playback](tour.gif)

The seven screens are public Flyeng Career captures. This example does not run code, access accounts or connect to a backend. The live link opens the corresponding product page. The source code uses the repository license. Screenshots and branding remain with their respective owners and are included for demonstration only. Replace them before adapting the tour for another product.

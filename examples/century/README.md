# Century

An eight-second 1080 x 1920 celebration. An OpenGL shader intersects camera rays with a cylinder. Additive point sprites disperse and reassemble into Barlow Condensed lettering. A separate alpha layer keeps the foreground titles readable.

![Century preview](preview.gif)

From the repository root with Python 3.10+, Node, FFmpeg, ffprobe and desktop OpenGL 3.3 available, run

```sh
npm ci --prefix examples/hello-short
python -m pip install moderngl numpy pillow fonttools brotli
python examples/century/film.py preview board.jpg
python examples/century/film.py silent.mp4
python examples/century/score.py silent.mp4 century.mp4
python examples/hello-short/verify.py century.mp4 --frames 480 --sound
```

Use distinct output names. The renderer overwrites the named file. Tested with Windows and AMD Radeon graphics. The score uses original synthesized effects. See the [directing skill](../../skills/nj-particle-film/SKILL.md) before changing the milestone or handle.

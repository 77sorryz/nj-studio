"""Use the same contact frames as the visual track."""
import json
from pathlib import Path
import sound

if __name__ == "__main__":
    timing = json.loads(Path("splice.json").read_text())
    if timing["frames"] != 600 or len(timing["beats"]) != 4 or timing["beats"][-1] > 514:
        raise ValueError("Splice requires four contacts by frame 514 in a 600-frame loop")
    cues = []
    for f, hit, pan in zip(timing["beats"], ["press", "snap", "lock", "land"],
                           [-0.65, -0.2, 0.2, 0.65], strict=True):
        cues.extend([(f, hit, -5, pan), (f + 27, "sweep", -10, pan)])
    sound.SCORES["splice"] = cues
    sound.master("out/splice-raw.mp4", "out/splice.mp4", "splice", timing["frames"])

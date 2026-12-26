import importlib.util
from pathlib import Path
import pytest

folder = Path(__file__).resolve().parents[1] / "examples" / "hello-short"
spec = importlib.util.spec_from_file_location("flyeng_audio", folder / "sound.py")
sound = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sound)


def test_swap_score():
    cues = sound.flyeng_score(sound.TIMING)
    hits = sound.TIMING["contacts"]
    assert len(hits) == 7
    assert [f for f,kind,_,_ in cues if kind in ("pop","land") and f in hits] == hits
    assert all(0 <= f < 720 and -1 <= pan <= 1 for f,_,_,pan in cues)


@pytest.mark.parametrize("override", [
    {"values": [5, 2, 2, 1, 3]},
    {"contacts": [238, 291]},
    {"contacts": [238, 291, 344, 397, 410, 477, 530]},
    {"brand": 712}
])
def test_reject_bad_timing(override):
    with pytest.raises(ValueError):
        sound.flyeng_score({**sound.TIMING, **override})


def test_keycap_timing_and_pan(tmp_path):
    import array
    import wave
    out = tmp_path / "click.wav"
    sound.render(out, [(12,"keycap",-6,.55)], 30)
    with wave.open(str(out)) as wav:
        assert wav.getframerate() == 48000
        samples = array.array("h", wav.readframes(wav.getnframes()))
    start = 12*800*2
    assert not any(samples[:start])
    assert any(samples[start:start+480])
    assert sum(x*x for x in samples[1::2]) > sum(x*x for x in samples[::2])

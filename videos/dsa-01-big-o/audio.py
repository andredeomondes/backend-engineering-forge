import argparse
import asyncio
import json
import math
import subprocess
import tempfile
import wave
from array import array
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent
PUBLIC = ROOT / "public"
FPS = 24
RATE = 24000
PACE = "+12%"


def ffmpeg(*args, capture=False):
    return subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", *args],
                          check=True, stdout=subprocess.PIPE if capture else None).stdout


async def synthesize(index, line, directory, limit):
    if not line:
        return b"", []
    filename = directory / f"{index:02}.mp3"
    async with limit:
        for attempt in range(3):
            words = []
            try:
                voice = edge_tts.Communicate(line, "pt-BR-AntonioNeural", rate=PACE, boundary="WordBoundary")
                with filename.open("wb") as result:
                    async for item in voice.stream():
                        if item["type"] == "audio":
                            result.write(item["data"])
                        elif item["type"] == "WordBoundary":
                            words.append(item)
                pcm = ffmpeg("-i", str(filename), "-f", "s16le", "-ac", "1", "-ar", str(RATE), "-", capture=True)
                return pcm, words
            except Exception:
                if attempt == 2:
                    raise
                await asyncio.sleep(1 + attempt)


def captions(words, offset, script):
    tokens = script.split()
    clean = lambda word: word.strip(".,;:?!—").casefold()
    if [clean(token) for token in tokens] == [clean(item["text"]) for item in words]:
        words = [{**item, "text": token} for item, token in zip(words, tokens)]
    group = []
    for word in words:
        length = sum(len(item["text"]) + 1 for item in group) + len(word["text"])
        if group and (length > 37 or len(group) == 6):
            yield cue(group, offset)
            group = []
        group.append(word)
        if word["text"].endswith((".", "!", "?")):
            yield cue(group, offset)
            group = []
    if group:
        yield cue(group, offset)


def cue(group, offset):
    first, last = group[0], group[-1]
    duration_scale = 10_000_000
    return {
        "start": offset + first["offset"] / duration_scale,
        "end": offset + (last["offset"] + last["duration"]) / duration_scale + 0.12,
        "text": " ".join(item["text"] for item in group),
        "words": [{"start": offset + item["offset"] / duration_scale, "text": item["text"]} for item in group],
    }


def stamp(seconds):
    total = round(seconds * 1000)
    return f"{total // 3_600_000:02}:{total // 60_000 % 60:02}:{total // 1000 % 60:02},{total % 1000:03}"


def ncs_bed(path, silence, cyberpunk, split, duration):
    second_length = duration - split
    ffmpeg("-y", "-i", str(silence), "-ss", "8", "-i", str(cyberpunk), "-filter_complex",
           f"[0:a]atrim=duration={split},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,"
           f"afade=t=in:d=0.9,afade=t=out:st={split - 0.32}:d=0.32[first];"
           f"[1:a]atrim=duration={second_length},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,"
           f"volume=0.85,afade=t=in:d=0.2,afade=t=out:st={second_length - 1.5}:d=1.5[second];"
           "[first][second]concat=n=2:v=0:a=1[bed]", "-map", "[bed]", "-c:a", "pcm_s16le", str(path))


def series_sting(path):
    notes = [(0.17, 52), (0.54, 57), (0.89, 64), (1.33, 67), (1.72, 69)]
    track = array("h")
    for index in range(round(3.4 * RATE)):
        time = index / RATE
        sample = 0
        for onset, note in notes:
            age = time - onset
            if age < 0:
                continue
            phase = math.tau * 440 * 2 ** ((note - 69) / 12) * age
            envelope = min(1, age * 34) * math.exp(-4.7 * age)
            sample += (math.sin(phase) + 0.25 * math.sin(phase * 2)) * envelope * 0.18
        if time >= 2.74:
            sweep = time - 2.74
            sample += 0.11 * math.sin(math.tau * (420 * sweep + 610 * sweep * sweep)) * math.sin(math.pi * sweep / 0.66) ** 2
        track.append(round(32767 * sample))
    with wave.open(str(path), "wb") as result:
        result.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        result.writeframes(track.tobytes())


def write_chapter_stings(path, motif, shots, frames):
    with wave.open(str(motif), "rb") as source:
        samples = array("h")
        samples.frombytes(source.readframes(source.getnframes()))
    track = array("h", [0]) * (frames * RATE // FPS)
    for index, shot in enumerate(shots):
        offset = shot["start"] * RATE // FPS
        gain = 1 if index == 0 else 0.86
        for position, sample in enumerate(samples):
            absolute = offset + position
            if absolute >= len(track):
                break
            track[absolute] = round(sample * gain)
    with wave.open(str(path), "wb") as result:
        result.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        result.writeframes(track.tobytes())


def bed_level(stings):
    ramps = []
    for shot in stings:
        start = shot["start"] / FPS
        finish = start + shot["frames"] / FPS
        ramps.append(f"clip(min((t-{start})/0.14,({finish}-t)/0.38),0,1)")
    return "0.32+0.28*(" + "+".join(ramps) + ")"


async def main(keep_timing):
    scenes = json.loads((ROOT / "src/roteiro.json").read_text(encoding="utf-8"))
    timing_path = ROOT / "src/timing.json"
    existing = json.loads(timing_path.read_text(encoding="utf-8")) if keep_timing else None
    if existing and len(existing["scenes"]) != len(scenes):
        raise ValueError("O roteiro mudou. Refaça a linha do tempo sem --keep-timing.")
    music = ROOT / "out/ncs"
    silence = music / "silence-instrumental.mp3"
    cyberpunk = music / "cyberpunk.mp3"
    if not silence.is_file() or not cyberpunk.is_file():
        raise FileNotFoundError("Coloque Silence (Instrumental) e Cyberpunk em out/ncs conforme o README.")
    PUBLIC.mkdir(exist_ok=True)
    limit = asyncio.Semaphore(5)
    with tempfile.TemporaryDirectory() as scratch:
        scratch = Path(scratch)
        audio = await asyncio.gather(*(synthesize(i, item["voice"], scratch, limit) for i, item in enumerate(scenes)))
        raw_frames = [max(round(scene.get("holdSeconds", 0) * FPS), math.ceil(len(pcm) / 2 / RATE * FPS) +
                          (22 if scene.get("sting") else 0)) for scene, (pcm, _) in zip(scenes, audio)]
        paced_count = sum("holdSeconds" not in scene for scene in scenes)
        frame_budget = max(300 * FPS, sum(raw_frames) + paced_count * FPS)
        gap, remainder = divmod(frame_budget - sum(raw_frames), paced_count)
        timeline, subtitles = [], []
        start = 0
        with wave.open(str(scratch / "voice.wav"), "wb") as voice:
            voice.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
            for index, (pcm, words) in enumerate(audio):
                scene = scenes[index]
                paced = "holdSeconds" not in scene
                frames = existing["scenes"][index]["frames"] if existing else (
                    raw_frames[index] + (gap + (remainder > 0) if paced else 0))
                if paced:
                    remainder = max(0, remainder - 1)
                lead = 17 if scene.get("sting") else 7
                silence_before = lead * RATE // FPS * 2 if pcm else 0
                silence_after = frames * RATE // FPS * 2 - len(pcm) - silence_before
                if silence_after < 0:
                    raise ValueError(f"A fala da cena {index + 1} ultrapassou a duração aprovada.")
                voice.writeframes(b"\0" * silence_before + pcm + b"\0" * silence_after)
                timeline.append({"start": start, "frames": frames})
                subtitles.extend(captions(words, (start + lead) / FPS, scene["voice"]))
                start += frames
        for earlier, later in zip(subtitles, subtitles[1:]):
            earlier["end"] = min(earlier["end"], later["start"])
        if existing:
            if len(subtitles) != len(existing["captions"]) or any(
                new["text"] != old["text"] or abs(new["start"] - old["start"]) > 0.10
                for new, old in zip(subtitles, existing["captions"])
            ):
                raise ValueError("A narração divergiu das legendas aprovadas. Gere novamente sem --keep-timing.")
        else:
            timing_path.write_text(json.dumps({"scenes": timeline, "captions": subtitles, "frames": start},
                ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            srt = "\n\n".join(f"{i}\n{stamp(item['start'])} --> {stamp(item['end'])}\n{item['text']}"
                               for i, item in enumerate(subtitles, start=1))
            (PUBLIC / "legendas.pt-BR.srt").write_text(srt + "\n", encoding="utf-8")
        split = next(shot["start"] for scene, shot in zip(scenes, timeline) if scene["visual"] == "chapter-2") / FPS
        ncs_bed(scratch / "music.wav", silence, cyberpunk, split, start / FPS)
        series_sting(scratch / "sting.wav")
        stings = [shot for scene, shot in zip(scenes, timeline) if scene.get("sting")]
        write_chapter_stings(scratch / "chapter-stings.wav", scratch / "sting.wav", stings, start)
        ffmpeg("-y", "-i", str(scratch / "voice.wav"), "-i", str(scratch / "music.wav"),
               "-i", str(scratch / "chapter-stings.wav"),
               "-filter_complex",
               "[0:a]highpass=f=75,acompressor=threshold=0.12:ratio=2.5,volume=1.14,"
               "aformat=sample_rates=48000:channel_layouts=stereo,asplit=3[v][side][sting_side];"
               f"[1:a]volume='{bed_level(stings)}':eval=frame[m];"
               "[m][side]sidechaincompress=threshold=0.053:ratio=6:attack=14:release=320[bed];"
               "[2:a][sting_side]sidechaincompress=threshold=0.1:ratio=3:attack=15:release=190[sting];"
               "[v][bed][sting]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=8",
               "-t", str(start / FPS), "-c:a", "libmp3lame", "-ar", "48000", "-b:a", "192k", str(PUBLIC / "mix.mp3"))
        print(f"{start / FPS:.2f} s de áudio, {len(subtitles)} legendas")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--keep-timing", action="store_true")
    asyncio.run(main(parser.parse_args().keep_timing))

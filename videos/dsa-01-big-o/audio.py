import argparse
import asyncio
import json
import math
import random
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


def ncs_bed(path, silence, cyberpunk, split, duration, reprise=None):
    segments = [(silence, 0, split, 1), (cyberpunk, 8, (reprise or duration) - split, 0.85)]
    if reprise:
        segments.append((silence, 36, duration - reprise, 1))
    inputs, filters = [], []
    for index, (track, offset, length, gain) in enumerate(segments):
        inputs.extend(("-ss", str(offset), "-i", str(track)))
        fade_in = 0.9 if index == 0 else 0.2
        fade_out = 1.5 if index == len(segments) - 1 else 0.32
        filters.append(f"[{index}:a]atrim=duration={length},asetpts=PTS-STARTPTS,"
                       f"aformat=sample_rates=48000:channel_layouts=stereo,volume={gain},"
                       f"afade=t=in:d={fade_in},afade=t=out:st={length - fade_out}:d={fade_out}[part{index}];")
    labels = "".join(f"[part{i}]" for i in range(len(segments)))
    ffmpeg("-y", *inputs, "-filter_complex", "".join(filters) + f"{labels}concat=n={len(segments)}:v=0:a=1[bed]",
           "-map", "[bed]", "-c:a", "pcm_s16le", str(path))


def binary_bed(path, silence, cyberpunk, talk, starts, duration, orchestra=None):
    # Intro, jogo, código, desempenho, exercícios e fechamento usam trechos distintos.
    cue_points = [0, starts["binary-game"], starts["chapter-2"], starts["chapter-3"],
                  starts["chapter-4"], starts["binary-recap"], duration]
    cues = [(talk, 0, 1750, .72), (silence, 67, 950, .53), (talk, 15, 2100, .66),
            (cyberpunk, 8, 1550, .44), (talk, 48, 1500, .56), (talk, 8, 2100, .72)]
    if orchestra:
        morning, danse = orchestra
        cues = [(morning, 0, 3600, .76), (danse, 6, 2900, .75), (morning, 42, 3200, .59),
                (danse, 74, 3200, .56), (morning, 8, 2900, .61), (morning, 0, 4000, .72)]
    inputs, filters = [], []
    for index, (track, offset, cutoff, level) in enumerate(cues):
        length = cue_points[index + 1] - cue_points[index]
        inputs.extend(("-stream_loop", "-1", "-ss", str(offset), "-i", str(track)))
        filters.append(f"[{index}:a]atrim=duration={length},asetpts=PTS-STARTPTS,"
                       f"aformat=sample_rates=48000:channel_layouts=stereo,highpass=f=105,lowpass=f={cutoff},"
                       f"volume={level},afade=t=in:d=0.65,afade=t=out:st={length - 0.7}:d=0.7[m{index}];")
    labels = "".join(f"[m{i}]" for i in range(len(cues)))
    ffmpeg("-y", *inputs, "-filter_complex", "".join(filters) + f"{labels}concat=n={len(cues)}:v=0:a=1[bed]",
           "-map", "[bed]", "-c:a", "pcm_s16le", str(path))


def load_binary_scenes():
    markdown = (ROOT / "roteiro-busca-binaria.md").read_text(encoding="utf-8")
    voices = []
    for line in markdown.splitlines():
        if line.startswith("> ") and line[2:].strip():
            voices.append(line[2:].replace("**", "").strip())
        elif line.startswith("**Vinheta narrada**"):
            voices.append(line.split("“", 1)[1].rsplit("”", 1)[0])
    layouts = [
        ("binary-hook", "Pense num número de 1 a 100"),
        ("ident", "DSA no quadro"),
        ("chapter-1", "Corte pela metade"),
        ("binary-game", "Encontre o 73"),
        ("binary-small", "Pior caso · 100 candidatos"),
        ("chapter-2", "Do jogo ao software"),
        ("binary-orders", "Pedidos em ordem"),
        ("binary-code", "Busca binária em JavaScript"),
        ("binary-scale", "Um milhão de IDs"),
        ("binary-choices", "Escolha de engenharia"),
        ("chapter-3", "Como o trabalho cresce"),
        ("binary-big-o", "O tamanho da entrada"),
        ("constant", "Acesso direto"),
        ("binary-halving", "Crescimento logarítmico"),
        ("linear", "Uma visita por item"),
        ("binary-merge", "Dividir e juntar"),
        ("binary-quadratic", "Cada dupla importa"),
        ("binary-space", "Tempo e memória"),
        ("chapter-4", "Três desafios do Forge"),
        ("binary-exercise-1", "Conte os cortes"),
        ("binary-exercise-2", "Some os valores"),
        ("binary-exercise-3", "Conte as duplas"),
        ("binary-recap", "Quando a entrada dobra"),
    ]
    if len(voices) != len(layouts):
        raise ValueError("O número de blocos narrados do roteiro mudou. Atualize os planos do vídeo.")
    scenes = []
    for (visual, title), voice in zip(layouts, voices):
        ident = visual == "ident" or visual.startswith("chapter-")
        scene = {"visual": visual, "title": title, "voice": voice, "section": "VINHETA" if ident else "AULA"}
        if ident:
            scene.update(sting=True, holdSeconds=3.8)
        if visual.startswith("binary-exercise-"):
            scene["pause"] = 4
        scenes.append(scene)
    (ROOT / "src/binary-scenes.json").write_text(json.dumps(scenes, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return scenes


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


def binary_effects(path, starts, frames):
    motion = json.loads((ROOT / "src/binary-motion.json").read_text(encoding="utf-8"))
    cues = [(motion["openingGuess"], "tick"), (motion["openingAnswer"], "chalk"), (motion["openingQuestion"], "sweep")]
    for item in motion["guesses"]:
        base = starts["binary-game"]
        cues.append((base + item["at"], "tick"))
        cues.append((base + item["answerAt"], "resolve" if item["hint"] == "acertou" else "chalk"))
    cues.extend((starts[visual] + time, "sweep") for visual, time in motion["accents"].items())
    base = starts["binary-quadratic"]
    cues.extend((base + time, "chalk") for time in (7, 9.58, 12.25, 24.95))
    cues.extend(((base + 16.15, "sweep"), (base + 18.34, "resolve")))
    rng = random.Random(73)
    track = array("h", [0]) * (frames * RATE // FPS)
    for time, kind in cues:
        duration, gain = {"tick": (.09, .10), "chalk": (.24, .12), "resolve": (.60, .14), "sweep": (.38, .09)}[kind]
        offset = round(time * RATE)
        span = round(duration * RATE)
        previous = 0
        for index in range(span):
            elapsed = index / RATE
            noise = rng.uniform(-1, 1)
            grain = noise - previous * .8
            previous = noise
            envelope = math.sin(math.pi * index / span) ** .8
            if kind == "resolve":
                sample = sum(math.sin(math.tau * f * elapsed) for f in (392, 494, 587)) / 3
            elif kind == "tick":
                sample = .8 * math.sin(math.tau * 690 * elapsed) + .13 * grain
            elif kind == "chalk":
                sample = grain * (.65 + .30 * math.sin(math.tau * 41 * elapsed))
            else:
                sample = .44 * grain + .52 * math.sin(math.tau * (118 * elapsed + 82 * elapsed ** 2))
            track[offset + index] += round(32767 * gain * envelope * sample)
    with wave.open(str(path), "wb") as result:
        result.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        result.writeframes(track.tobytes())


async def main(keep_timing, binary, orchestral=False):
    scenes = load_binary_scenes() if binary else json.loads((ROOT / "src/roteiro.json").read_text(encoding="utf-8"))
    timing_path = ROOT / ("src/binary-timing.json" if binary else "src/timing.json")
    existing = json.loads(timing_path.read_text(encoding="utf-8")) if keep_timing else None
    if existing and len(existing["scenes"]) != len(scenes):
        raise ValueError("O roteiro mudou. Refaça a linha do tempo sem --keep-timing.")
    music = ROOT / "out/ncs"
    silence = music / "silence-instrumental.mp3"
    cyberpunk = music / "cyberpunk.mp3"
    talk = music / "talk-instrumental.mp3"
    orchestra = (ROOT / "out/orchestra/morning.ogg", ROOT / "out/orchestra/danse-profane.ogg") if orchestral else None
    if not silence.is_file() or not cyberpunk.is_file():
        raise FileNotFoundError("Coloque Silence (Instrumental) e Cyberpunk em out/ncs conforme o README.")
    if binary and not talk.is_file():
        raise FileNotFoundError("Coloque Talk (Instrumental) em out/ncs conforme o README.")
    if orchestra and not all(track.is_file() for track in orchestra):
        raise FileNotFoundError("Coloque as gravações de Grieg e Debussy em out/orchestra.")
    PUBLIC.mkdir(exist_ok=True)
    limit = asyncio.Semaphore(5)
    with tempfile.TemporaryDirectory() as scratch:
        scratch = Path(scratch)
        audio = await asyncio.gather(*(synthesize(i, item["voice"], scratch, limit) for i, item in enumerate(scenes)))
        raw_frames = [max(round(scene.get("holdSeconds", 0) * FPS), math.ceil(len(pcm) / 2 / RATE * FPS) +
                          (22 if scene.get("sting") else 0)) + round(scene.get("pause", 0) * FPS)
                      for scene, (pcm, _) in zip(scenes, audio)]
        paced_count = sum("holdSeconds" not in scene for scene in scenes)
        frame_budget = max((450 if binary else 300) * FPS, sum(raw_frames) + paced_count * FPS)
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
            (PUBLIC / ("busca-binaria.pt-BR.srt" if binary else "legendas.pt-BR.srt")).write_text(srt + "\n", encoding="utf-8")
        starts = {scene["visual"]: shot["start"] / FPS for scene, shot in zip(scenes, timeline)}
        split = starts["chapter-3" if binary else "chapter-2"]
        if binary:
            binary_bed(scratch / "music.wav", silence, cyberpunk, talk, starts, start / FPS, orchestra)
            binary_effects(scratch / "effects.wav", starts, start)
        else:
            ncs_bed(scratch / "music.wav", silence, cyberpunk, split, start / FPS)
        series_sting(scratch / "sting.wav")
        stings = [shot for scene, shot in zip(scenes, timeline) if scene.get("sting")]
        write_chapter_stings(scratch / "chapter-stings.wav", scratch / "sting.wav", stings, start)
        if binary:
            ffmpeg("-y", "-i", str(scratch / "voice.wav"), "-i", str(scratch / "music.wav"),
                   "-i", str(scratch / "chapter-stings.wav"), "-i", str(scratch / "effects.wav"),
                   "-filter_complex",
                   "[0:a]highpass=f=75,acompressor=threshold=0.1:ratio=2.2:makeup=1.25,"
                   "aformat=sample_rates=48000:channel_layouts=stereo,asplit=3[voice][side][fx_side];"
                   f"[1:a]volume='0.23*({bed_level(stings)})':eval=frame[score];"
                   "[score][side]sidechaincompress=threshold=0.026:ratio=9:attack=7:release=450[music];"
                   "[2:a]volume=0.43,aformat=sample_rates=48000:channel_layouts=stereo[motif];"
                   "[3:a]volume=0.83,aformat=sample_rates=48000:channel_layouts=stereo[details];"
                   "[motif][details]amix=inputs=2:normalize=0[fx];"
                   "[fx][fx_side]sidechaincompress=threshold=0.08:ratio=2.2:attack=8:release=130[under];"
                   "[voice][music][under]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-16:TP=-4:LRA=8",
                   "-t", str(start / FPS), "-c:a", "libmp3lame", "-ar", "48000", "-b:a", "192k",
                   str(PUBLIC / ("mix-busca-binaria-orquestral.mp3" if orchestral else "mix-busca-binaria.mp3")))
            print(f"{start / FPS:.2f} s de áudio, {len(subtitles)} legendas")
            return
        ffmpeg("-y", "-i", str(scratch / "voice.wav"), "-i", str(scratch / "music.wav"),
               "-i", str(scratch / "chapter-stings.wav"),
               "-filter_complex",
               "[0:a]highpass=f=75,acompressor=threshold=0.12:ratio=2.5,volume=1.14,"
               "aformat=sample_rates=48000:channel_layouts=stereo,asplit=3[v][side][sting_side];"
               f"[1:a]volume='{bed_level(stings)}':eval=frame[m];"
               "[m][side]sidechaincompress=threshold=0.053:ratio=6:attack=14:release=320[bed];"
               "[2:a][sting_side]sidechaincompress=threshold=0.1:ratio=3:attack=15:release=190[sting];"
               "[v][bed][sting]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=8",
               "-t", str(start / FPS), "-c:a", "libmp3lame", "-ar", "48000", "-b:a", "192k",
               str(PUBLIC / ("mix-busca-binaria.mp3" if binary else "mix.mp3")))
        print(f"{start / FPS:.2f} s de áudio, {len(subtitles)} legendas")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--keep-timing", action="store_true")
    parser.add_argument("--binary", action="store_true")
    parser.add_argument("--orchestral", action="store_true")
    args = parser.parse_args()
    asyncio.run(main(args.keep_timing, args.binary or args.orchestral, args.orchestral))

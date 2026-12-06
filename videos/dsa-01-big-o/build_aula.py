"""Aula de Big O: voz, linha do tempo, trilha ambiente e efeitos de giz, tudo gerado localmente."""
import asyncio
import json
import sys
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np

import audio as base

ROOT = Path(__file__).resolve().parent
FPS = 24
SR = 48000
VOICE = "en-US-AndrewMultilingualNeural"
GAP = 0.45          # respiro entre frases
LEAD, TAIL = 1.1, 0.9  # chegada e saída da câmera em cada cena


async def speak(text, path, voice=VOICE):
    for attempt in range(3):
        words = []
        try:
            stream = edge_tts.Communicate(text, voice, rate="-3%", boundary="WordBoundary").stream()
            with path.open("wb") as out:
                async for item in stream:
                    if item["type"] == "audio":
                        out.write(item["data"])
                    elif item["type"] == "WordBoundary":
                        words.append(item)
            raw = base.ffmpeg("-i", str(path), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-", capture=True)
            return np.frombuffer(raw, np.int16).astype(np.float32) / 32768, words
        except Exception:
            if attempt == 2:
                raise
            await asyncio.sleep(2)


def save(path, data):
    data = np.atleast_2d(data.T).T
    with wave.open(str(path), "wb") as out:
        out.setparams((data.shape[1], 2, SR, 0, "NONE", "not compressed"))
        out.writeframes((np.clip(data, -1, 1) * 32767).astype(np.int16).tobytes())


def smooth(x, n):
    return np.convolve(x, np.ones(n) / n, mode="same")


def ambient(duration):
    """Pads lentos e notas esparsas, sem bateria."""
    total = int(duration * SR)
    out = np.zeros((total, 2), np.float32)
    chords = [[45, 57, 60, 64, 67], [41, 57, 60, 64, 65], [48, 55, 59, 64, 67], [43, 55, 59, 62, 64]]
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    step, length = 8.0, 11.0
    for k in range(int(duration / step) + 1):
        start = int(k * step * SR)
        t = np.arange(int(length * SR)) / SR
        env = np.clip(t / 3.5, 0, 1) * np.clip((length - t) / 3.5, 0, 1)
        for channel, detune in ((0, 0.9985), (1, 1.0015)):
            tone = sum((np.sin(2 * np.pi * hz(m) * detune * t) + 0.18 * np.sin(4 * np.pi * hz(m) * detune * t))
                       * (0.5 if i == 0 else 0.22) for i, m in enumerate(chords[k % 4]))
            end = min(total, start + len(t))
            out[start:end, channel] += (tone * env * 0.16)[: end - start]
        for j, note in enumerate((chords[k % 4][2] + 12, chords[k % 4][4] + 12)):
            at = start + int((1.8 + j * 3.4) * SR)
            u = np.arange(int(3.5 * SR)) / SR
            bell = np.sin(2 * np.pi * hz(note) * u) * np.exp(-1.6 * u) * np.clip(u * 40, 0, 1) * 0.045
            end = min(total, at + len(u))
            if end > at:
                out[at:end, j % 2] += bell[: end - at]
                out[at:end, 1 - j % 2] += 0.5 * bell[: end - at]
    fade = np.clip(np.arange(total) / (3 * SR), 0, 1) * np.clip((total - np.arange(total)) / (4 * SR), 0, 1)
    return out * fade[:, None]


def effects(duration, chalk, ticks, chimes, moves):
    total = int(duration * SR)
    out = np.zeros(total, np.float32)
    rng = np.random.default_rng(7)

    def put(at, sound):
        i = int(at * SR)
        end = min(total, i + len(sound))
        if end > i >= 0:
            out[i:end] += sound[: end - i]

    for at, length in chalk:
        pos = 0.0
        while pos < length:  # traços curtos, como quem escreve
            d = rng.uniform(0.07, 0.18)
            n = int(d * SR)
            noise = rng.uniform(-1, 1, n)
            grain = smooth(noise, 3) - smooth(noise, 28)
            u = np.arange(n) / SR
            wob = 0.7 + 0.3 * np.sin(2 * np.pi * rng.uniform(25, 55) * u)
            put(at + pos, (grain * np.sin(np.pi * np.arange(n) / n) ** 0.7 * wob * 0.11).astype(np.float32))
            pos += d + rng.uniform(0.02, 0.07)
    for at in ticks:
        u = np.arange(int(0.06 * SR)) / SR
        put(at, np.sin(2 * np.pi * 880 * u) * np.exp(-70 * u) * 0.10)
    for at in chimes:
        for j, f in enumerate((523, 659, 784)):
            u = np.arange(int(1.1 * SR)) / SR
            put(at + j * 0.09, np.sin(2 * np.pi * f * u) * np.exp(-4 * u) * np.clip(u * 60, 0, 1) * 0.07)
    for at in moves:
        n = int(0.9 * SR)
        noise = rng.uniform(-1, 1, n)
        put(at, (smooth(noise, 60) * np.sin(np.pi * np.arange(n) / n) ** 2 * 0.22).astype(np.float32))
    return out


async def main():
    scenes = json.loads((ROOT / "src/aula.json").read_text(encoding="utf-8"))
    limit = asyncio.Semaphore(4)
    with tempfile.TemporaryDirectory() as scratch:
        scratch = Path(scratch)

        async def one(key, text):
            async with limit:
                return key, await speak(text, scratch / f"{key[0]}-{key[1]}.mp3")

        spoken = dict(await asyncio.gather(*(one((i, j), line) for i, s in enumerate(scenes)
                                             for j, line in enumerate(s["lines"]) if isinstance(line, str))))
        clock, marks, captions, pieces = 0.0, [], [], []
        chalk, ticks, chimes, moves = [], [], [], []
        for i, scene in enumerate(scenes):
            start = clock
            moves.append(max(0, start - 0.1))
            clock += LEAD
            lines, pause_at = [], None
            for j, line in enumerate(scene["lines"]):
                lines.append(round(clock - start, 3))
                if isinstance(line, dict):
                    pause_at = clock
                    ticks += [clock + k for k in range(int(line["pause"]))]
                    clock += line["pause"]
                    chimes.append(clock)
                    continue
                pcm, words = spoken[(i, j)]
                pieces.append((clock, pcm))
                captions.extend(base.captions(words, clock, line))
                chalk.append((clock + 0.05, min(1.5, len(pcm) / SR * 0.35)))
                clock += len(pcm) / SR + GAP
            clock += TAIL
            marks.append({"id": scene["id"], "start": round(start, 3), "dur": round(clock - start, 3), "lines": lines})
        duration = int((clock + 3.0) * FPS) / FPS
        voice = np.zeros(int(duration * SR), np.float32)
        for at, pcm in pieces:
            i = int(at * SR)
            voice[i:i + len(pcm)] += pcm[: len(voice) - i]
        for earlier, later in zip(captions, captions[1:]):
            earlier["end"] = min(earlier["end"], later["start"])
        (ROOT / "src/aula-timing.json").write_text(json.dumps(
            {"scenes": marks, "captions": captions, "duration": duration}, ensure_ascii=False), encoding="utf-8")
        srt = "\n\n".join(f"{k}\n{base.stamp(c['start'])} --> {base.stamp(c['end'])}\n{c['text']}"
                           for k, c in enumerate(captions, 1))
        (ROOT / "public/aula.pt-BR.srt").write_text(srt + "\n", encoding="utf-8")

        save(scratch / "voice.wav", voice)
        save(scratch / "music.wav", ambient(duration))
        save(scratch / "fx.wav", effects(duration, chalk, ticks, chimes, moves))
        base.ffmpeg("-y", "-i", str(scratch / "voice.wav"), "-af",
                    "highpass=f=70,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3500:t=q:w=1.2:g=1.5,"
                    "acompressor=threshold=0.12:ratio=2.2:attack=10:release=180,loudnorm=I=-15:TP=-2:LRA=7",
                    "-ar", str(SR), "-ac", "2", str(ROOT / "out/aula-voz.wav"))
        base.ffmpeg("-y", "-i", str(scratch / "music.wav"), "-af",
                    "lowpass=f=2600,aecho=0.8:0.7:90|170:0.25|0.15,loudnorm=I=-33:TP=-9:LRA=9",
                    "-ar", str(SR), "-ac", "2", str(ROOT / "out/aula-trilha.wav"))
        base.ffmpeg("-y", "-i", str(ROOT / "out/aula-voz.wav"), "-i", str(ROOT / "out/aula-trilha.wav"),
                    "-i", str(scratch / "fx.wav"), "-filter_complex",
                    "[0:a]asplit=2[v][k];[1:a][k]sidechaincompress=threshold=0.05:ratio=2.5:attack=60:release=900[m];"
                    "[2:a]aformat=channel_layouts=stereo,volume=0.55[f];"
                    "[v][m][f]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.84:level=false",
                    "-t", str(duration), "-ar", str(SR), "-c:a", "libmp3lame", "-b:a", "256k",
                    str(ROOT / "public/mix-aula.mp3"))
        print(f"duração {duration:.1f}s, {len(captions)} legendas")


async def samples():
    text = "Big O não mede segundos. Ele responde: quando a entrada cresce, quanto trabalho a mais eu faço?"
    for voice in (VOICE, "pt-BR-AntonioNeural", "pt-BR-ThalitaMultilingualNeural"):
        await speak(text, ROOT / f"out/voz-{voice.split('-')[2].replace('Neural', '').replace('Multilingual', '')}.mp3", voice)


if __name__ == "__main__":
    asyncio.run(samples() if "--samples" in sys.argv else main())

"""Remixa o episódio de Big O com a voz na frente. Usa a linha do tempo aprovada (src/timing.json)."""
import asyncio
import json
import tempfile
import wave
from pathlib import Path

import audio as base

ROOT = base.ROOT
FPS, RATE = base.FPS, base.RATE


async def main():
    scenes = json.loads((ROOT / "src/roteiro.json").read_text(encoding="utf-8"))
    timing = json.loads((ROOT / "src/timing.json").read_text(encoding="utf-8"))
    total = timing["frames"]
    stings = [shot for scene, shot in zip(scenes, timing["scenes"]) if scene.get("sting")]
    starts = {scene["visual"]: shot["start"] / FPS for scene, shot in zip(scenes, timing["scenes"])}
    music = ROOT / "out/ncs"
    limit = asyncio.Semaphore(5)
    with tempfile.TemporaryDirectory() as scratch:
        scratch = Path(scratch)
        spoken = await asyncio.gather(*(base.synthesize(i, s["voice"], scratch, limit) for i, s in enumerate(scenes)))
        with wave.open(str(scratch / "voice.wav"), "wb") as voice:
            voice.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
            for scene, shot, (pcm, _) in zip(scenes, timing["scenes"], spoken):
                before = b"\0" * ((17 if scene.get("sting") else 7) * RATE // FPS * 2)
                after = shot["frames"] * RATE // FPS * 2 - len(before) - len(pcm)
                if after < 0:
                    raise ValueError("A fala ultrapassou a cena aprovada.")
                voice.writeframes(before + pcm + b"\0" * after)
        base.ncs_bed(scratch / "music.wav", music / "silence-instrumental.mp3", music / "cyberpunk.mp3",
                     starts["chapter-2"], total / FPS)
        base.series_sting(scratch / "sting.wav")
        base.write_chapter_stings(scratch / "stings.wav", scratch / "sting.wav", stings, total)

        # Voz: filtro de graves, presença, compressão e nível fixo.
        base.ffmpeg("-y", "-i", str(scratch / "voice.wav"), "-af",
                    "highpass=f=80,equalizer=f=220:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1:g=3,"
                    "acompressor=threshold=0.09:ratio=3.5:attack=6:release=140:makeup=1.6,"
                    "loudnorm=I=-15:TP=-2:LRA=6", "-ar", "48000", "-ac", "2", str(scratch / "lead.wav"))
        # Trilha: nivelada bem abaixo, sobe pouco nas vinhetas e abre espaço para a fala.
        ramps = "+".join(f"clip(min((t-{s['start'] / FPS})/0.3,({(s['start'] + s['frames']) / FPS}-t)/0.5),0,1)"
                         for s in stings)
        base.ffmpeg("-y", "-i", str(scratch / "music.wav"), "-af",
                    f"loudnorm=I=-32:TP=-8:LRA=7,equalizer=f=2500:t=q:w=0.8:g=-6,volume='1+1.4*({ramps})':eval=frame",
                    "-ar", "48000", "-ac", "2", str(scratch / "bed.wav"))
        base.ffmpeg("-y", "-i", str(scratch / "lead.wav"), "-i", str(scratch / "bed.wav"), "-i", str(scratch / "stings.wav"),
                    "-filter_complex",
                    "[0:a]asplit=3[v][k1][k2];"
                    "[1:a][k1]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=500[bed];"
                    "[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=0.22[s0];"
                    "[s0][k2]sidechaincompress=threshold=0.04:ratio=6:attack=10:release=250[sting];"
                    "[v][bed][sting]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.84:level=false",
                    "-t", str(total / FPS), "-ar", "48000", "-c:a", "libmp3lame", "-b:a", "256k",
                    str(ROOT / "public/mix-pro.mp3"))
        for name in ("lead", "bed"):
            keep = ROOT / f"out/pro-{name}.wav"
            keep.write_bytes((scratch / f"{name}.wav").read_bytes())


if __name__ == "__main__":
    asyncio.run(main())

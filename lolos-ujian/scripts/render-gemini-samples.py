import base64
import re
import subprocess
import sys
import time
from pathlib import Path
from google import genai

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

BASE = Path(r"d:\Jamal\Lolos Ujian\lolos-ujian")
ENV_LOCAL = BASE / ".env.local"
Q1_DIR = BASE / "public" / "shorts" / "temp" / "q1"
BGM_FILE = BASE / "public" / "shorts" / "temp" / "monkeys.mp3"
OUT_VIDEO_DIR = BASE / "public" / "shorts" / "videos"
TEMP_GEMINI_DIR = BASE / "public" / "shorts" / "temp" / "gemini-voices"
TEMP_GEMINI_DIR.mkdir(parents=True, exist_ok=True)


def load_api_key() -> str:
    for line in ENV_LOCAL.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line.startswith("GEMINI_API_KEY="):
            return line.split("=", 1)[1].strip().strip('"').strip("'")
    raise RuntimeError("GEMINI_API_KEY not found in .env.local")


def get_audio_duration(audio_path: Path) -> float:
    res = subprocess.run(["ffmpeg", "-i", str(audio_path)], capture_output=True, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", res.stderr or "")
    if m:
        return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    return 30.0


def composite_video(wav_path: Path, out_mp4: Path):
    dur = get_audio_duration(wav_path)
    total = max(22.0, dur + 1.5)
    fps = 30
    d1 = round(total * 0.38)
    d2 = round(total * 0.42)
    d3 = max(5, round(total - d1 - d2))

    f1, f2, f3 = d1 * fps, d2 * fps, d3 * fps
    fade_start = max(0.0, total - 2.5)

    vf = (
        f"[0:v]loop=loop={f1}:size=1:start=0,setpts=PTS-STARTPTS[v0];"
        f"[1:v]loop=loop={f2}:size=1:start=0,setpts=PTS-STARTPTS[v1];"
        f"[2:v]loop=loop={f3}:size=1:start=0,setpts=PTS-STARTPTS[v2];"
        f"[v0][v1][v2]concat=n=3:v=1:a=0[vout]"
    )
    af = (
        f"[3:a]volume=1.35[voice];"
        f"[4:a]atrim=0:{total:.2f},volume=0.14,afade=t=out:st={fade_start:.2f}:d=2.5[bgm];"
        f"[voice][bgm]amix=inputs=2:duration=first:dropout_transition=2[aout]"
    )

    cmd = [
        "ffmpeg", "-y",
        "-i", str(Q1_DIR / "slide1.png"),
        "-i", str(Q1_DIR / "slide2.png"),
        "-i", str(Q1_DIR / "slide3.png"),
        "-i", str(wav_path),
        "-i", str(BGM_FILE),
        "-filter_complex", f"{vf};{af}",
        "-map", "[vout]",
        "-map", "[aout]",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k",
        "-r", "30",
        "-t", f"{total:.2f}",
        str(out_mp4),
    ]
    subprocess.run(cmd, check=True, capture_output=True)
    size_mb = out_mp4.stat().st_size / (1024 * 1024)
    print(f"   🎬 Rendered {out_mp4.name} ({size_mb:.2f} MB, {total:.1f}s)", flush=True)


NARRATION_TEXT = (
    "Halo pejuang NIP! <short pause> Coba liat kasus soal TWK nomor satu ini deh. "
    "Ada seorang ASN yang disuruh atasannya untuk merekayasa laporan pengadaan barang demi kepentingan pribadi. "
    "Tapi ASN ini tegas menolak dan langsung melapor ke inspektorat demi menjaga keuangan negara. "
    "Nah, kira-kira sikap ini masuk pengamalan Pancasila sila ke berapa hayo? "
    "Coba tebak... <short pause> Tiga, dua, satu! "
    "Yap, betul banget! Jawabannya opsi C, Sila Kelima! "
    "Karena menjaga uang negara dari korupsi itu wujud keadilan sosial dan tidak merugikan kepentingan umum. "
    "Simpel kan? Jangan sampai kejebak ya! "
    "Yuk latihan soal gratis lainnya di lolosujian dot com!"
)

VOICES = [
    (
        "gemini-podcaster",
        "id-id-podcaster-1",
        "energetic, clear, confident young Indonesian exam mentor explaining tips on TikTok Shorts, friendly and engaging pace",
    ),
    (
        "gemini-storyteller",
        "id-id-storyteller-1",
        "lively, warm, conversational young Indonesian educational creator on TikTok and Shorts, expressive and approachable",
    ),
    (
        "gemini-assistant",
        "id-id-assistant-1",
        "relaxed, casual, friendly Indonesian mentor chatting enthusiastically while sharing a quick exam hack",
    ),
    (
        "gemini-tutor",
        "id-id-tutor-1",
        "warm, patient, encouraging, and crystal clear Indonesian exam tutor teaching step by step",
    ),
    (
        "gemini-puck",
        "Puck",
        "upbeat, energetic, enthusiastic Indonesian educational creator speaking natural Indonesian clearly",
    ),
]


def main():
    api_key = load_api_key()
    client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta"})

    for slug, voice_id, style in VOICES:
        wav_path = TEMP_GEMINI_DIR / f"twk-q001-{slug}.wav"
        out_mp4 = OUT_VIDEO_DIR / f"twk-q001-{slug}.mp4"
        t0 = time.time()
        print(f"\n🎙️ Generating [{slug}] (AI Studio voice: {voice_id})...", flush=True)
        try:
            interaction = client.interactions.create(
                model="gemini-3.8-flash-tts",
                input=[{
                    "type": "user_input",
                    "content": [{
                        "type": "text",
                        "text": NARRATION_TEXT,
                        "annotations": [{
                            "type": "speech_metadata",
                            "style": style,
                        }],
                    }],
                }],
                response_format={"type": "audio"},
                generation_config={
                    "speech_config": [
                        {"voice": voice_id},
                    ]
                },
            )
            if not interaction.output_audio or not interaction.output_audio.data:
                print(f"   ❌ No audio returned for {slug}", flush=True)
                continue

            audio_bytes = base64.b64decode(interaction.output_audio.data)
            wav_path.write_bytes(audio_bytes)
            print(f"   ✅ Audio generated ({len(audio_bytes)/1024:.1f} KB) in {time.time()-t0:.1f}s", flush=True)
            composite_video(wav_path, out_mp4)
        except Exception as e:
            print(f"   ❌ Failed {slug}: {e}", flush=True)


if __name__ == "__main__":
    main()

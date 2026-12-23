import argparse
import base64
import json
import os
import re
import sys
import wave
from pathlib import Path
from google import genai

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(r"d:\Jamal\Lolos Ujian")
ENV_LOCAL = ROOT / "lolos-ujian" / ".env.local"
QUESTIONS_JSON = ROOT / "lolos-ujian" / "src" / "data" / "tryout-skd-akbar-01.json"

VOICE_PRESETS = {
    "tutor": {
        "voice_id": "id-id-tutor-1",
        "name": "Bu Sari (Tutor Bimbel)",
        "style": "warm, patient, encouraging, and crystal clear Indonesian exam tutor teaching step by step",
    },
    "podcaster": {
        "voice_id": "id-id-podcaster-1",
        "name": "Raka (Podcaster Mentor)",
        "style": "energetic, clear, confident young Indonesian exam mentor explaining tips on TikTok Shorts, friendly and engaging pace",
    },
    "storyteller": {
        "voice_id": "id-id-storyteller-1",
        "name": "Nadia (Kreator Sosmed)",
        "style": "lively, warm, conversational young Indonesian educational creator on TikTok and Shorts, expressive and approachable",
    },
    "assistant": {
        "voice_id": "id-id-assistant-1",
        "name": "Bima (Teman Belajar)",
        "style": "relaxed, casual, friendly Indonesian mentor chatting enthusiastically while sharing a quick exam hack",
    },
}


def load_api_keys() -> list[str]:
    keys: list[str] = []
    for env_name in ("GEMINI_API_KEY", "GOOGLE_API_KEY", "GEMINI_API_KEY_ALT"):
        val = os.environ.get(env_name)
        if val and val not in keys:
            keys.append(val)
    if ENV_LOCAL.exists():
        for line in ENV_LOCAL.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            for prefix in ("GEMINI_API_KEY=", "GOOGLE_API_KEY=", "GEMINI_API_KEY_ALT="):
                if line.startswith(prefix):
                    val = line.split("=", 1)[1].strip().strip('"').strip("'")
                    if val and val not in keys:
                        keys.append(val)
    if not keys:
        raise RuntimeError("No GEMINI_API_KEY or GEMINI_API_KEY_ALT found in .env.local")
    return keys


def run_with_failover(keys: list[str], fn, label: str, start_idx: int = 0, max_rounds: int = 3):
    import time as _time
    ordered = keys[start_idx % len(keys) :] + keys[: start_idx % len(keys)]
    last_err = None
    for rnd in range(max_rounds):
        for idx, k in enumerate(ordered):
            tag = f"key..{k[-4:]}"
            client = genai.Client(api_key=k, http_options={"api_version": "v1beta"})
            try:
                return fn(client)
            except Exception as e:
                last_err = e
                msg = str(e)
                print(f"⚠️ [{label}] {tag} (round {rnd+1}) gagal: {msg[:150]}", flush=True)
                if idx + 1 < len(ordered):
                    print("🔄 Beralih ke API key alternatif...", flush=True)
        if rnd + 1 < max_rounds:
            wait_s = 6 * (rnd + 1)
            print(f"⏳ Menunggu {wait_s}s sebelum retry round {rnd+2}...", flush=True)
            _time.sleep(wait_s)
    raise last_err


def normalize_for_speech(text: str) -> str:
    s = text.replace("\r", " ").replace("\n", " ")
    s = re.sub(r"Rp\.?\s*(\d[\d.,]*)", r"\1 rupiah", s)
    s = s.replace("km/jam", "kilometer per jam").replace("m/s", "meter per detik")
    s = s.replace("%", " persen ")
    s = s.replace("×", " kali ").replace("÷", " bagi ").replace("=", " sama dengan ")
    s = s.replace("²", " kuadrat ").replace("³", " pangkat tiga ")
    s = s.replace("/", " atau ")
    s = re.sub(r"[*_#`]", "", s)
    return re.sub(r"\s+", " ", s).strip()


def parse_offset_sec(val: str | float | int | None) -> float:
    if val is None:
        return 0.0
    if isinstance(val, (int, float)):
        return float(val)
    s = str(val).strip()
    if s.endswith("s"):
        return float(s[:-1])
    return float(s)


def get_wav_duration(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        frames = wf.getnframes()
        rate = wf.getframerate()
        return frames / float(rate)


def build_narration(q: dict) -> tuple[str, str, str]:
    is_tkp = q["category"] == "TKP"
    best = next((o for o in q["options"] if o.get("score") == 5), q["options"][0])

    clean_q = normalize_for_speech(q["questionText"])
    narrated_q = clean_q
    if len(narrated_q) > 190:
        cut = narrated_q[:185]
        idx = cut.rfind(" ")
        narrated_q = (cut[:idx] if idx > 100 else cut) + "."

    if is_tkp:
        raw_reason = best.get("explanationPolaPikir") or "tindakan ini paling proaktif, solutif, dan berorientasi pelayanan."
        display_reason = re.sub(r"[*_#`]", "", raw_reason).strip()
        reason = normalize_for_speech(raw_reason)
        if len(reason) > 165:
            cut = reason[:160]
            idx = max(cut.rfind("."), cut.rfind(","), cut.rfind(" "))
            reason = (cut[:idx] if idx > 90 else cut).rstrip(",; ") + "."
    else:
        raw_reason = q.get("generalExplanation") or "pembahasan ini sesuai dengan kisi-kisi resmi SKD."
        raw_reason = re.sub(r"[*_#`]", "", raw_reason).strip()
        raw_reason = re.sub(r"^(Jawaban terbaik|Penjelasan|Kunci jawaban).*?adalah\s+", "", raw_reason, flags=re.I)
        display_reason = raw_reason
        if len(display_reason) > 290:
            cut = display_reason[:285]
            idx = max(cut.rfind("."), cut.rfind(","), cut.rfind(" "))
            display_reason = (cut[:idx] if idx > 140 else cut).rstrip(",; ") + "."
        reason = normalize_for_speech(raw_reason)
        if len(reason) > 165:
            cut = reason[:160]
            idx = max(cut.rfind("."), cut.rfind(","), cut.rfind(" "))
            reason = (cut[:idx] if idx > 90 else cut).rstrip(",; ") + "."

    best_short = best["text"]
    if len(best_short) > 75:
        cut = best_short[:72]
        idx = cut.rfind(" ")
        best_short = cut[:idx] if idx > 30 else cut

    if q["category"] == "TWK":
        script = (
            f"Halo pejuang NIP! <short pause> Coba kita bedah soal TWK nomor {q['number']} ini ya. "
            f"{narrated_q} "
            f"Kira-kira mana jawaban yang paling tepat? Coba tebak dulu... <short pause> Tiga, dua, satu! "
            f"Yap, betul banget! Jawabannya opsi {best['key']}! "
            f"Karena {reason} "
            f"Simpel kan? Jangan sampai terjebak ya! Yuk, latihan soal gratis lainnya di lolosujian dot com!"
        )
        tip = "Fokus pada kata kunci inti di akhir soal dan cocokkan dengan nilai Pancasila atau pasal UUD 1945."
    elif q["category"] == "TIU":
        script = (
            f"Halo pejuang CPNS! <short pause> Jangan panik dulu lihat soal TIU nomor {q['number']} ini ya. "
            f"{narrated_q} "
            f"Coba tebak cepat jawabannya... <short pause> Tiga, dua, satu! "
            f"Yap, tepat sekali! Jawabannya opsi {best['key']}! "
            f"Karena {reason} "
            f"Simpel kan? Yuk, pelajari ratusan trik kilat lainnya di lolosujian dot com!"
        )
        tip = "Gunakan pola eliminasi cepat dan kenali hubungan inti tanpa perlu menghitung panjang."
    else:
        script = (
            f"Halo pejuang ASN! <short pause> Di soal TKP nomor {q['number']} kita incar skor lima penuh ya. "
            f"{narrated_q} "
            f"Mana sikap ASN BerAKHLAK yang paling tepat? Coba tebak... <short pause> Tiga, dua, satu! "
            f"Yap, betul sekali! Skor lima ada di opsi {best['key']}! "
            f"Karena {reason} "
            f"Simpel kan? Yuk, latihan simulasi TKP gratis lainnya di lolosujian dot com!"
        )
        tip = "Selalu pilih opsi yang paling proaktif, profesional, solutif, dan menjaga pelayanan publik."

    return re.sub(r"\s+", " ", script).strip(), display_reason.strip(), tip


def extract_cues(words: list[dict], duration: float) -> dict:
    def norm(t: str) -> str:
        return re.sub(r"[^a-z0-9]", "", t.lower())

    def find_word(targets: list[str], after: float = 0.0, before: float = 9999.0):
        for w in words:
            if w["start"] >= after and w["start"] <= before:
                nw = norm(w["text"])
                if nw in targets:
                    return w
        return None

    # 1. Countdown: "tiga", "dua", "satu"
    # Search for a sequence where tiga -> dua -> satu occurs within 4.5s
    c3 = c2 = c1 = None
    for i, w in enumerate(words):
        if norm(w["text"]) in ("tiga", "3"):
            # Look ahead within 6 words
            window = words[i + 1 : i + 7]
            w2 = next((x for x in window if norm(x["text"]) in ("dua", "2")), None)
            w1 = next((x for x in window if norm(x["text"]) in ("satu", "1")), None)
            if w2 and w1 and w2["start"] >= w["start"] and w1["start"] >= w2["start"]:
                c3, c2, c1 = w["start"], w2["start"], w1["start"]
                break

    if c3 is None:
        c3 = round(duration * 0.48, 2)
        c2 = round(c3 + 0.75, 2)
        c1 = round(c2 + 0.75, 2)

    # 2. Answer reveal right after countdown 1
    rev_w = find_word(["yap", "yup", "tepat", "betul", "jawabannya", "jawaban", "skor", "opsi"], after=c1 + 0.2)
    answer_reveal = rev_w["start"] if rev_w else round(c1 + 0.9, 2)

    # 3. Explanation start after answer reveal
    exp_w = find_word(["karena", "triknya", "logikanya", "sebab"], after=answer_reveal + 0.8)
    explanation_start = exp_w["start"] if exp_w else round(answer_reveal + 3.2, 2)

    # 4. CTA start near end
    cta_w = find_word(["simpel", "gampang", "mantap", "keren", "yuk", "jangan"], after=explanation_start + 1.5)
    cta_start = cta_w["start"] if cta_w else round(max(explanation_start + 5.0, duration - 6.5), 2)

    # 5. Question / Options intro timing
    q_w = find_word(["coba", "ada", "soal", "kasus", "di", "jangan"], after=0.8, before=c3)
    question_start = q_w["start"] if q_w else 1.8
    options_start = round(question_start + max(2.2, (c3 - question_start) * 0.35), 2)

    return {
        "hookStart": 0.0,
        "questionStart": round(question_start, 3),
        "optionsStart": round(options_start, 3),
        "countdown3": round(c3, 3),
        "countdown2": round(c2, 3),
        "countdown1": round(c1, 3),
        "answerReveal": round(answer_reveal, 3),
        "explanationStart": round(explanation_start, 3),
        "ctaStart": round(cta_start, 3),
    }


def transcribe_words(client: genai.Client, wav_path: Path) -> tuple[str, list[dict]]:
    audio_b64 = base64.b64encode(wav_path.read_bytes()).decode("ascii")
    resp = client.interactions.create(
        model="gemini-3.5-transcribe",
        input=[{
            "type": "audio",
            "data": audio_b64,
            "mime_type": "audio/wav",
        }],
        generation_config={
            "transcription_config": {
                "mode": {
                    "type": "verbatim",
                    "timestamp_granularities": ["word"],
                }
            }
        },
    )
    words = []
    if getattr(resp, "steps", None):
        for step in resp.steps:
            if getattr(step, "type", None) == "model_output" and getattr(step, "content", None):
                for item in step.content:
                    d = item.model_dump() if hasattr(item, "model_dump") else {}
                    for ann in d.get("annotations") or []:
                        if ann.get("type") == "word_info":
                            words.append({
                                "text": ann.get("text", ""),
                                "start": round(parse_offset_sec(ann.get("start_offset")), 3),
                                "end": round(parse_offset_sec(ann.get("end_offset")), 3),
                            })
    return resp.output_text or "", words


def main():
    parser = argparse.ArgumentParser(description="Generate Bu Sari Gemini 3.8 TTS audio + word-level sync timeline JSON")
    parser.add_argument("--number", type=int, required=True, help="Question number (1-110)")
    parser.add_argument("--voice", default="tutor", help="Voice preset (default: tutor = Bu Sari)")
    parser.add_argument("--out-dir", required=True, help="Output directory for audio WAV & timeline JSON")
    parser.add_argument("--reuse-audio", default=None, help="Optional existing WAV path to reuse instead of regenerating TTS")
    parser.add_argument("--key-index", type=int, default=0, help="Starting API key index for round-robin load balancing")
    parser.add_argument("--questions-file", default=str(QUESTIONS_JSON), help="Path to tryout questions JSON file")
    args = parser.parse_args()

    questions = json.loads(Path(args.questions_file).read_text(encoding="utf-8"))
    q = next((x for x in questions if x["number"] == args.number), None)
    if not q:
        raise ValueError(f"Question #{args.number} not found")

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    cat = q["category"].lower()
    slug = f"{cat}-q{q['number']:03d}"
    wav_path = out_dir / f"{slug}-voice.wav"
    timeline_path = out_dir / f"{slug}-timeline.json"

    api_keys = load_api_keys()

    script, short_reason, tip_text = build_narration(q)

    if args.reuse_audio and Path(args.reuse_audio).exists():
        wav_path.write_bytes(Path(args.reuse_audio).read_bytes())
        print(f"♻️ Reused existing Bu Sari audio -> {wav_path.name}", flush=True)
    else:
        preset = VOICE_PRESETS.get(args.voice.lower(), VOICE_PRESETS["tutor"])
        print(f"🎙️ Generating Gemini 3.8 TTS ({preset['name']} / {preset['voice_id']}) for Soal #{q['number']}...", flush=True)
        interaction = run_with_failover(
            api_keys,
            lambda c: c.interactions.create(
                model="gemini-3.8-flash-tts",
                input=[{
                    "type": "user_input",
                    "content": [{
                        "type": "text",
                        "text": script,
                        "annotations": [{
                            "type": "speech_metadata",
                            "style": preset["style"],
                        }],
                    }],
                }],
                response_format={"type": "audio"},
                generation_config={
                    "speech_config": [{"voice": preset["voice_id"]}],
                },
            ),
            label="TTS",
            start_idx=args.key_index,
        )
        if not interaction.output_audio or not interaction.output_audio.data:
            raise RuntimeError("No audio returned from Gemini TTS")
        wav_path.write_bytes(base64.b64decode(interaction.output_audio.data))
        print(f"✅ Saved WAV: {wav_path.name} ({wav_path.stat().st_size / 1024:.1f} KB)", flush=True)

    duration = get_wav_duration(wav_path)
    print(f"🕒 Audio duration: {duration:.2f}s. Extracting exact word-level timestamps via gemini-3.5-transcribe...", flush=True)
    transcript, words = run_with_failover(
        api_keys,
        lambda c: transcribe_words(c, wav_path),
        label="Transcribe",
        start_idx=args.key_index,
    )
    cues = extract_cues(words, duration)

    best = next((o for o in q["options"] if o.get("score") == 5), q["options"][0])
    payload = {
        "number": q["number"],
        "category": q["category"],
        "subCategory": q["subCategory"],
        "questionText": q["questionText"],
        "options": [{"key": o["key"], "text": o["text"], "score": o.get("score", 0)} for o in q["options"]],
        "correctKey": best["key"],
        "correctText": best["text"],
        "explanation": short_reason,
        "tipText": tip_text,
        "voiceLabel": VOICE_PRESETS.get(args.voice.lower(), VOICE_PRESETS["tutor"])["name"],
        "audioFile": wav_path.name,
        "bgmFile": "monkeys.mp3",
        "durationSec": round(duration, 3),
        "transcript": transcript,
        "cues": cues,
        "words": words,
    }
    timeline_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"🎯 Synced timeline saved: {timeline_path.name}", flush=True)
    print(f"   Cues: {json.dumps(cues)}", flush=True)
    print(f"   Words synced: {len(words)}", flush=True)


if __name__ == "__main__":
    main()

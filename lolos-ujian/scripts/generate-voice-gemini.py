import os
import sys
import base64
import argparse
from pathlib import Path
from google import genai

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

# Curated AI Studio Gemini 3.8 Flash TTS voices suited for Indonesian exam explanations ("bahas soal")
VOICE_PRESETS = {
    "podcaster": {
        "voice_id": "id-id-podcaster-1",
        "label": "Raka — Podcaster Mentor (Pria, Jelas & Tegas)",
        "style": "energetic, clear, confident Indonesian exam tutor explaining tips on short-form social media, friendly and engaging pace",
    },
    "storyteller": {
        "voice_id": "id-id-storyteller-1",
        "label": "Nadia — Kreator Jakarta (Wanita, Luwes & Kekinian)",
        "style": "lively, cheerful, conversational young Indonesian educational creator on TikTok and Shorts, expressive and engaging",
    },
    "assistant": {
        "voice_id": "id-id-assistant-1",
        "label": "Bima — Teman Belajar (Pria, Santai & Akrab)",
        "style": "casual, warm, friendly Indonesian mentor chatting enthusiastically while sharing a quick exam trick",
    },
    "tutor": {
        "voice_id": "id-id-tutor-1",
        "label": "Bu Sari — Tutor Bimbel (Wanita, Hangat & Sabar)",
        "style": "warm, patient, encouraging, and crystal clear Indonesian exam tutor teaching step by step",
    },
    "puck": {
        "voice_id": "Puck",
        "label": "Puck — Studio Upbeat (Pria, Bersemangat)",
        "style": "upbeat, energetic, enthusiastic Indonesian educational creator explaining exam questions clearly and naturally",
    },
    "sulafat": {
        "voice_id": "Sulafat",
        "label": "Sulafat — Studio Warm (Wanita, Ramah & Jernih)",
        "style": "warm, friendly, articulate Indonesian tutor explaining exam concepts clearly and naturally",
    },
}


def resolve_api_keys(api_key: str | None = None) -> list[str]:
    keys: list[str] = []
    if api_key:
        keys.append(api_key)
    for env_name in ("GEMINI_API_KEY", "GOOGLE_API_KEY", "GEMINI_API_KEY_ALT"):
        val = os.environ.get(env_name)
        if val and val not in keys:
            keys.append(val)
    env_files = [
        Path(__file__).resolve().parent.parent / ".env.local",
        Path(__file__).resolve().parent.parent / ".env",
        Path("lolos-ujian/.env.local"),
        Path(".env.local"),
    ]
    for ef in env_files:
        if ef.exists():
            for line in ef.read_text(encoding="utf-8").splitlines():
                line = line.strip()
                for prefix in ("GEMINI_API_KEY=", "GOOGLE_API_KEY=", "GEMINI_API_KEY_ALT="):
                    if line.startswith(prefix):
                        val = line.split("=", 1)[1].strip().strip('"').strip("'")
                        if val and val not in keys:
                            keys.append(val)
    if not keys:
        print("ERROR: GEMINI_API_KEY is not set! Set GEMINI_API_KEY di .env.local atau lewat argumen --key.")
        sys.exit(1)
    return keys


def generate_gemini_voice(
    text: str,
    output_path: str,
    voice: str = "podcaster",
    style: str | None = None,
    model: str = "gemini-3.8-flash-tts",
    api_key: str | None = None,
):
    keys = resolve_api_keys(api_key)
    preset = VOICE_PRESETS.get(voice.lower())
    voice_id = preset["voice_id"] if preset else voice
    final_style = style or (preset["style"] if preset else "warm, clear, engaging Indonesian exam tutor")

    print(f"🎙️ Gemini 3.8 TTS ({model}) | Voice: {voice_id} | Style: {final_style[:60]}...", flush=True)

    interaction = None
    last_err = None
    for idx, k in enumerate(keys):
        tag = "primary" if idx == 0 else f"alt#{idx}"
        client = genai.Client(api_key=k, http_options={"api_version": "v1beta"})
        try:
            interaction = client.interactions.create(
                model=model,
                input=[{
                    "type": "user_input",
                    "content": [{
                        "type": "text",
                        "text": text,
                        "annotations": [{
                            "type": "speech_metadata",
                            "style": final_style,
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
            break
        except Exception as e:
            last_err = e
            print(f"⚠️ Key {tag} (...{k[-4:]}) gagal: {str(e)[:140]}", flush=True)
            if idx + 1 < len(keys):
                print("🔄 Beralih otomatis ke API key alternatif...", flush=True)

    if interaction is None:
        raise last_err

    if not interaction.output_audio or not interaction.output_audio.data:
        print("ERROR: Tidak ada data audio yang diterima dari Gemini TTS API.")
        sys.exit(1)

    audio_bytes = base64.b64decode(interaction.output_audio.data)
    out_path = Path(output_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_bytes(audio_bytes)
    print(f"✅ Audio Gemini 3.8 TTS disimpan di: {output_path} ({len(audio_bytes) / 1024:.1f} KB)", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Generate natural Indonesian speech using Gemini 3.8 Flash TTS (Google AI Studio)")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--text", help="Text to speak")
    group.add_argument("--text-file", help="Path to UTF-8 text file to speak")
    parser.add_argument("--output", required=True, help="Output WAV file path")
    parser.add_argument(
        "--voice",
        default="podcaster",
        help="Preset (podcaster, storyteller, assistant, tutor, puck, sulafat) or raw Gemini voice ID (e.g. id-id-podcaster-1, voice_...)",
    )
    parser.add_argument("--style", default=None, help="Optional speech_metadata style override")
    parser.add_argument("--model", default="gemini-3.8-flash-tts", help="Gemini TTS model (gemini-3.8-flash-tts or gemini-3.8-flash-lite-tts)")
    parser.add_argument("--key", default=None, help="Optional Gemini API Key override")
    args = parser.parse_args()

    spoken_text = args.text if args.text is not None else Path(args.text_file).read_text(encoding="utf-8").strip()
    generate_gemini_voice(spoken_text, args.output, args.voice, args.style, args.model, args.key)

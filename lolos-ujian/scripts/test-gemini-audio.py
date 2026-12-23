import os
import sys
from google import genai
from google.genai import types

key = os.environ.get('GEMINI_API_KEY')
if not key:
    print("ERROR: Set GEMINI_API_KEY environment variable first.", flush=True)
    sys.exit(1)
client = genai.Client(api_key=key, http_options={'api_version': 'v1alpha'})

# Let's test gemini-3.8-flash
try:
    print("Testing gemini-3.8-flash with Aoede...", flush=True)
    resp = client.models.generate_content(
        model="gemini-3.8-flash",
        contents="Halo pejuang NIP! Coba liat kasus soal ini deh.",
        config=types.GenerateContentConfig(
            response_modalities=["AUDIO"],
            speech_config=types.SpeechConfig(
                voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(
                        voice_name="Aoede"
                    )
                )
            )
        )
    )
    print("Response received!", flush=True)
    for part in resp.candidates[0].content.parts:
        if part.inline_data:
            print(f"MIME: {part.inline_data.mime_type}, Size: {len(part.inline_data.data)}", flush=True)
            with open("sample-gemini-aoede.wav", "wb") as f:
                f.write(part.inline_data.data)
            print("Saved sample-gemini-aoede.wav successfully!", flush=True)
except Exception as e:
    print(f"Error: {e}", flush=True)

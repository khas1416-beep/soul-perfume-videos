"""Extract the narration WAV from a saved Speko audio_synthesize tool result.
usage: python3 -I extract_audio.py <saved_result.txt> <out.wav>
The saved result is a JSON list; one element's text is JSON holding audio_base64."""
import base64, json, sys
src, out = sys.argv[1:3]
for x in json.load(open(src)):
    try:
        j = json.loads(x['text'])
    except Exception:
        continue
    if isinstance(j, dict) and j.get('audio_base64'):
        open(out, 'wb').write(base64.b64decode(j['audio_base64']))
        print('ok', j.get('duration_seconds'), 's'); break
else:
    sys.exit('no audio_base64 found (if the result only names a saved .wav file, copy that file instead)')

# two-pass loudness master: mix.wav -> mix_master.wav at -14 LUFS integrated, true peak under -1.5 dB (no clipping)
import os, json, subprocess, re
CJ = os.environ["CJ"]; src, dst = f"{CJ}/audio/mix.wav", f"{CJ}/audio/mix_master.wav"
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", src, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(re.findall(r"\{[^{}]*\}", r)[-1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true:print_format=json")
r = subprocess.run(["ffmpeg", "-hide_banner", "-y", "-i", src, "-af", af, "-ar", "44100", dst], capture_output=True, text=True).stderr
o = json.loads(re.findall(r"\{[^{}]*\}", r)[-1])
print("master:", o["output_i"], "LUFS, true peak", o["output_tp"], "dB, type", o["normalization_type"])

"""Align the generated Indonesian dialogue to the existing drama shots.
Uses actual decoded sample counts plus TTS word boundaries. No audio is reconstructed.
"""
import array, json, math, pathlib, re, subprocess, wave
ROOT=pathlib.Path(__file__).resolve().parents[1]
BASE=ROOT/'public/audio/brother-drama-vo'
OUT=ROOT/'src/videos/BrotherDrama'
FFMPEG=ROOT/'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
FPS=30
SR=24000
SPF=SR//FPS
norm=lambda s: re.sub(r'[^\w]','',s.casefold())
timing=(OUT/'Timing.ts').read_text(encoding='utf-8')
previous=json.loads((OUT/'VoiceTiming.json').read_text(encoding='utf-8')) if (OUT/'VoiceTiming.json').exists() else {}
specs=[(m[0],float(m[1]),float(m[2])) for m in re.findall(r"shot\('([^']+)',([\d.]+),([\d.]+),",timing)]
assert len(specs)==21, specs
records={x['id']:x for x in [json.loads(f.read_text(encoding='utf-8')) for f in BASE.glob('*.mp3.json')]}
assert set(records)=={x[0] for x in specs}, (set(records),specs)
def ff(args):
 return subprocess.run([str(FFMPEG),'-hide_banner','-loglevel','error',*args],check=True,capture_output=True).stdout
# v8: natural dialogue; retain momentum by trimming unneeded visual holds,
# not by rushing speech. Let emotional moments breathe.
# (pitch-preserving tempo, lead frames, tail frames, minimum shot length in seconds)
PACE={
 'hook':(1.05,3,5,2.65),'shoe':(1.06,2,5,3.05),'promise':(1.02,4,5,4.30),
 'school-gate':(1.06,2,5,3.50),'friend-question':(1.04,3,5,2.75),'denial':(1.00,4,8,3.00),
 'brother-reaction':(1.00,3,8,4.40),'ignored-ice':(1.03,3,6,4.10),
 'night-count':(1.04,2,6,3.25),'envelope':(1.00,3,9,3.80),'regret':(1.00,3,11,5.85),
 'return':(1.04,2,5,3.00),'return-chat':(1.03,3,12,2.80),'return-gift':(1.03,4,7,7.70),
 'return-realize':(1.00,3,8,4.00),'apology':(1.00,4,8,5.15),'forgive':(1.00,4,7,5.00),
 'friend-returns':(1.04,3,30,3.80),'introduce':(1.03,4,6,5.70),'buy-ice':(1.05,3,6,4.40),
 'warm-ending':(1.00,24,112,10.00),
}
assert set(PACE)==set(records)
clips=[]
for id,a,b in specs:
 r=records[id]
 decoded=BASE/'decoded_temp.wav'
 ff(['-y','-i',str(ROOT/'public'/r['src']),'-acodec','pcm_s16le','-ac','1','-ar',str(SR),str(decoded)])
 with wave.open(str(decoded),'rb') as w:
  samples=array.array('h',w.readframes(w.getnframes()))
 assert samples and len(samples)>SR*.25
 first=r['words'][0]['start']
 last=r['words'][-1]['end']
 assert last<=len(samples)/SR+.06, (id,last,len(samples)/SR)
 assert norm(''.join(x['text'] for x in r['words']))==norm(r['text']), (id,r['text'],r['words'])
 # Remove service-added trailing silence while retaining quiet speech and breaths.
 window=round(SR*.025)
 threshold=max(45,max(abs(v) for v in samples)*.006)
 last_sound=0
 for i in range(0,len(samples),window):
  block=samples[i:i+window]
  if block and math.sqrt(sum(v*v for v in block)/len(block))>threshold:last_sound=i+len(block)
 end=min(len(samples),max(round((last+.14)*SR),last_sound+round(.12*SR)))
 samples=samples[:end]
 # Preserve actor tone while compressing time slightly; use original per-line audio on every run.
 speed,pre,post,visual_min=PACE[id]
 if speed!=1:
  trimmed=BASE/'tempo_input_temp.wav'
  with wave.open(str(trimmed),'wb') as w:
   w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(samples.tobytes())
  ff(['-y','-i',str(trimmed),'-af',f'atempo={speed}','-ar',str(SR),'-ac','1','-c:a','pcm_s16le',str(decoded)])
  with wave.open(str(decoded),'rb') as w:
   samples=array.array('h',w.readframes(w.getnframes()))
  trimmed.unlink()
 # Tempo filter introduces tiny endpoint rounding; map boundary times to measured signal duration.
 ratio=len(samples)/end
 assert abs(ratio-1/speed)<.035,(id,ratio,speed)
 words=[{'text':w['text'],'start':w['start']*ratio,'end':w['end']*ratio} for w in r['words']]
 assert words[-1]['end']<=len(samples)/SR+.035,(id,words[-1],len(samples)/SR)
 # Use per-line RMS normalization, conservative peak limit, and tiny edge fades.
 energy=math.sqrt(sum(v*v for v in samples)/len(samples))
 gain=min(10**(4/20),32600/max(abs(x) for x in samples),32768*10**(-20/20)/max(energy,1))
 fade=round(SR*.012)
 samples=array.array('h',(round(v*gain*min(1,i/fade,(len(samples)-1-i)/fade)) for i,v in enumerate(samples)))
 # Trim surplus holds, but keep enough time to complete walking and handovers.
 minimum=pre+math.ceil(len(samples)/SPF)+post
 clips.append(dict(id=id,record=r,pcm=samples,words=words,frames=max(minimum,round(visual_min*FPS)),pre=pre))
# Rebuild the contiguous visual/audio timeline from the original source clips.
out={};cursor=0
mix=array.array('h')
for c in clips:
 id=c['id'];r=c['record'];pre=c['pre'];pcm=c['pcm'];n=c['frames']
 voiceStart=pre/FPS
 voiceEnd=voiceStart+len(pcm)/SR
 assert n*SPF>=pre*SPF+len(pcm)
 out[id]={'startFrame':cursor,'endFrame':cursor+n,'voiceStart':voiceStart,'voiceEnd':voiceEnd,'speaker':r['speaker'],'text':r['text'],'words':[{'text':w['text'],'start':round(w['start']+voiceStart,5),'end':round(w['end']+voiceStart,5)} for w in c['words']]}
 mix.extend(array.array('h',[0])*(pre*SPF))
 mix.extend(pcm)
 mix.extend(array.array('h',[0])*(n*SPF-pre*SPF-len(pcm)))
 print(f'{id:17} {cursor/FPS:5.2f}-{(cursor+n)/FPS:5.2f}s VO={len(pcm)/SR:.2f}s')
 cursor+=n
assert len(mix)==cursor*SPF
with wave.open(str(BASE/'drama_voiceover.wav'),'wb') as w:
 w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(mix.tobytes())
if decoded.exists(): decoded.unlink()
(OUT/'VoiceTiming.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Total:',cursor/FPS,'seconds;',cursor,'frames')
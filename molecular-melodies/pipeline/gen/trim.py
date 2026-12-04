import json,subprocess,sys
d,s,e=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
w=json.load(open(d+'/pk0.json'))
dur=e-s
subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(s),'-to',str(e),'-i',d+'/orig.mp3','-af',f'afade=t=in:d=0.3,afade=t=out:st={dur-4.5}:d=4.5,apad=pad_dur=3','-t',str(dur+float(sys.argv[4]) if len(sys.argv)>4 else dur),'-b:a','192k',d+'/song.mp3'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',d+'/song.mp3','-ar','16000','-ac','1',d+'/song16k.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',d+'/song.mp3','-af','atempo=0.75','-ar','16000','-ac','1',d+'/song_slow.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',d+'/song.mp3','-c:a','aac','-b:a','192k',d+'/cut.m4a'],check=True)
print(d,subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',d+'/song.mp3'],capture_output=True,text=True).stdout.strip())

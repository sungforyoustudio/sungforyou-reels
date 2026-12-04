import subprocess,sys
d,s,e,fd,pad=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5])
dur=e-s
subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(s),'-to',str(e),'-i',d+'/orig.mp3','-af',f'afade=t=in:d=0.3,afade=t=out:st={dur-fd}:d={fd},apad=pad_dur={pad}','-t',str(dur+pad),'-b:a','192k',d+'/song.mp3'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',d+'/song.mp3','-c:a','aac','-b:a','192k',d+'/cut.m4a'],check=True)
print(d,subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',d+'/cut.m4a'],capture_output=True,text=True).stdout.strip())

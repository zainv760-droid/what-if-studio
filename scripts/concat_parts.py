"""Join the mastered parts of a long video into one file. Run from studio/.

python ../scripts/concat_parts.py <slug>

Takes out/<slug>-pNN/<slug>-pNN-final.mp4 in order and writes out/<slug>/<slug>-full.mp4.
Re-encodes audio once and runs a final -14 LUFS loudness pass over the whole video, so the joins don't jump in level.
"""
import pathlib, subprocess, sys

slug = sys.argv[1]
parts = sorted(pathlib.Path('out').glob(f'{slug}-p[0-9][0-9]/{slug}-p[0-9][0-9]-final.mp4'))
assert parts, f'no mastered parts found for {slug}'
out = pathlib.Path('out') / slug
out.mkdir(parents=True, exist_ok=True)
lst = out / 'parts.txt'
lst.write_text(''.join(f"file '{p.resolve()}'\n" for p in parts))
joined = out / f'{slug}-joined.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', str(joined)], check=True)
final = out / f'{slug}-full.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(joined), '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '192k', str(final)], check=True)
joined.unlink()
print(f'{len(parts)} parts -> {final}')

#!/usr/bin/env python3
"""Turn the clips of a scroll film into frame packs the page can draw.

  python3 pack-film.py --out site/film --fps 12 \
      --set v:720x1280:62 v1.mp4 v2.mp4 v3.mp4 \
      --set o:1600x900:62 o1.mp4 o2.mp4 o3.mp4

Each --set is name:WIDTHxHEIGHT:quality, followed by its clips in order. One pack per clip:
  4 bytes  length of the index, little endian
  index    JSON array with the byte length of every frame
  frames   WebP images, one after the other
and manifest.json: {"versione": 1, "v": {"scene": [60, 60, 60]}, ...}

The last frame of a clip is the first frame of the next one, so it is dropped, except at the
very end. Frames are cropped to fill the size, never squeezed. Needs ffmpeg and Pillow.
"""
import argparse, io, json, os, struct, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image


def frames(clip, w, h, fps):
    vf = f"fps={fps},scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h}"
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", clip, "-vf", vf, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         stdout=subprocess.PIPE, check=True).stdout
    size = w * h * 3
    return [raw[i:i + size] for i in range(0, len(raw) - size + 1, size)]


def webp(raw, w, h, q):
    b = io.BytesIO()
    Image.frombytes("RGB", (w, h), raw).save(b, "WEBP", quality=q, method=4)
    return b.getvalue()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", required=True)
    ap.add_argument("--fps", type=float, default=12)
    ap.add_argument("--version", type=int, default=1, help="raise it whenever the film changes")
    ap.add_argument("--set", action="append", nargs="+", required=True, metavar=("NAME:WxH:Q", "CLIP"))
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    man = {"versione": a.version}
    for spec, *clips in a.set:
        if not clips:
            sys.exit(f"{spec}: no clips given")
        name, size, q = spec.split(":")
        w, h = map(int, size.split("x"))
        total, counts = 0, []
        for n, clip in enumerate(clips, 1):
            fr = frames(clip, w, h, a.fps)
            if n < len(clips):
                fr = fr[:-1]
            with ThreadPoolExecutor() as ex:
                im = list(ex.map(lambda f: webp(f, w, h, int(q)), fr))
            idx = json.dumps([len(b) for b in im], separators=(",", ":")).encode()
            with open(os.path.join(a.out, f"{name}-{n}.bin"), "wb") as f:
                f.write(struct.pack("<I", len(idx)) + idx + b"".join(im))
            kb = sum(map(len, im)) / 1024
            total += kb
            counts.append(len(im))
            print(f"{name}-{n}: {len(im)} frames, {kb:.0f} KB")
        man[name] = {"scene": counts}
        print(f"{name}: {total / 1024:.1f} MB")
    with open(os.path.join(a.out, "manifest.json"), "w") as f:
        json.dump(man, f, separators=(",", ":"))


main()

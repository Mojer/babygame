cd /Users/kuma-roger/Documents/M_Projects/babygame
gen(){ python3 ~/.claude/skills/generate2dmedia/scripts/route_media.py image --prompt-file garden-tag/promo/gen/prompts/$1.txt --reference garden-tag/assets/$2.png --size 1024x1024 --out-dir garden-tag/promo/gen/$1 2>&1 | tail -1; }
gen mushroom mushroom & gen nut nut & gen zombie zombie & wait
gen sunflower sunflower & gen pea pea & gen zombie_reach zombie & wait
gen sunflower_shock sunflower

# Star Catch — built from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Muhsafsla3/agent-builds-game-20261201/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Muhsafsla3/agent-builds-game-20261201/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

A tiny browser game built by an AI agent from a single prompt:

> "Build me a tiny browser game: catch the falling stars"

One prompt, one agent — and fifteen seconds later there is a real, playable
game: a basket, falling stars, a score that climbs and a combo that breaks
the moment you miss one. This repository is the entry for the make.fun bounty
**[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)** ($100 USDC, top 50 share the rewards).

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Come build
on make.fun: https://make.fun/?ref=q57gty39

## The game

`game.html` — **Star Catch**, a real game, no dependencies:

- Move the basket with the mouse, touch, or the ← → arrow keys.
- Catch the falling stars: +1 score each, combo climbs with every catch.
- Miss a star and the combo resets; lose 3 stars and it is game over
  (click or press R to play again). Your best score is saved locally.
- Stars fall faster as your score climbs. Demo/autopilot mode for capture:
  open `game.html?demo=1`.

## How to play

Just open the file — no build step, no server, no install:

```sh
# option 1: open it directly
open game.html        # macOS
xdg-open game.html    # Linux

# option 2: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000/game.html
```

## The video

The 15-second video for the bounty (`agent-builds-game-final.mp4`, handed to
the poster separately) shows the whole loop: the prompt being typed, the agent
writing the code, the game running for real — score 0 → 12, combo x3 — and it
ends on make.fun's official referral end card with referral code `q57gty39`.

The post on X carrying that video is the entry itself:

- Post text: `Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800`
- Play code: `makefun-patio-piccolo-hornet`
- Score = views + 10 × (likes + replies + reposts + quotes)

## The entry program

`main.ts` (Node 22, standard library only, no network) reads `POST.json`
from the repository root, validates that it names one public X post
(`https://x.com/<handle>/status/<digits>`), and copies it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/POST.json`, where the gate reads it. It never deletes
the output directory and never writes into the repository at runtime.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POST.json` holds the address of the X post, filled in after the video is
posted from the public account @Waryo1287555:

```json
{"url": "https://x.com/Waryo1287555/status/<id>"}
```

## Links

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
- Build on make.fun (referral): https://make.fun/?ref=q57gty39
- Play code: `makefun-patio-piccolo-hornet`

## License

MIT — see [LICENSE](LICENSE).

# Boost make.fun's newest posts on X — entry

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261210-2000.svg) ![rank](https://make.fun/badge/boost-x-daily-20261210-2000/xunruixin/makefun-boost-x-20261211/rank.svg) ![reward](https://make.fun/badge/boost-x-daily-20261210-2000/xunruixin/makefun-boost-x-20261211/reward.svg)

Bounty: [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261210-2000) ($100, free to enter, entries close 2026-12-11 20:00 UTC / 2026-12-12 04:00 Beijing).

`main.ts` (Node 22, standard library only) copies `POSTS.json` to
`$MAKEFUN_OUTPUT_DIR/POSTS.json`. The entry is the posts themselves: up to 4
posts from the public X account `@xunruixin`, each quoting or replying
directly to a different one of make.fun's pool posts on x.com/makefunai
(pool floor: https://x.com/makefunai/status/2130517402744131860), each in
words of its own carrying make.fun and the play code
`makefun-sand-scale-marina`, with a like from `@xunruixin` on each pool post
answered.

## Status

POSTS.json still holds the placeholder address: the 4 posts are drafted and
waiting for the user to confirm and post them from `@xunruixin` (posting is
the user's own account action). Once posted, their addresses replace the
placeholder here and the entry is submitted. Nothing is submitted before
that.

## The 4 drafts

See `DRAFTS.md` (post text + the pool post each one answers + the like to
leave on it).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

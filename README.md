# app-studio

A Claude Code skill that takes a product from brief to shipped build the way a small
design studio would: competitor research with real screenshots, an art direction, a
Figma file, a coded prototype, a polish and QA pass, and a graded, ship-ready repo.

You stay the creative director. Claude runs the research, design production, engineering
and QA, and stops for your review at the end of every phase.

It is the process behind [TripUp](https://github.com/effe-exe/tripup-prototype)
([live prototype](https://tripup-prototype.netlify.app)), a group-travel app designed and
built in under a week.

## What it does

| Phase | You get |
|---|---|
| 0 Kickoff | The brief restated, open questions asked once, an approved plan |
| 1 Research and direction | A competitor teardown with copy / improve / diverge verdicts, App Store screenshots, an art direction with exact tokens, a UX spec with real content and maths that adds up |
| 2 Figma | Cover, exploration board, an atomic design system with every component state, a wireflow of ten frames or fewer, hi-fi screens |
| 3 Build | A React prototype built on that design system, deployed |
| 4 Polish | Motion, an [unslop](https://github.com/heydamir/unslop) check, a UI/UX audit by measurement, QA, regression QA, Figma synced to what shipped |
| 5 Ship | A cold evaluator grade against the brief, fixes, a second grade, a public repo with a demo script and credits |

The work is split across a team of agents (research, art direction, UX, developers who
each own their own files, motion, QA and an evaluator) with Claude as the project manager
in the main conversation.

## Install

Claude Code:

```bash
git clone https://github.com/effe-exe/app-studio
mkdir -p ~/.claude/skills && cp -r app-studio/skills/app-studio ~/.claude/skills/
```

Then type `/app-studio` and describe what you want to build, or share a brief.

## Works best with

- The Figma MCP server, for Phase 2
- [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, installed as its own
  skill, for the Phase 4 check
- The Netlify MCP server or CLI, and the GitHub CLI, for deployment
- Node 18 or later, for the two helper scripts

Without Figma it still runs research, build, polish and QA.

## What's inside

```
skills/app-studio/
  SKILL.md                  the pipeline, the team, studio defaults and gates
  references/
    01-research.md          one guide per phase, 01 to 05
    ...
    05-ship.md
    agent-briefs.md         prompt templates for every agent role
    lessons.md              every trap that cost time on TripUp, with the fix
  scripts/
    fetch-screenshots.mjs   App Store screenshots via the iTunes Search API
    deploy-copy.mjs         a clean project copy that Netlify will accept
```

`lessons.md` is worth reading on its own: a type check that checks nothing, a phone frame
20px narrower than the device, an invisible card that stole taps from the button under it,
and hardcoded data that broke the moment the product changed.

## Studio defaults

No emoji in product UI. Nothing flashes. Components everywhere, each with all its states.
Real content and maths that adds up. Native device size. Commit messages describe code,
and the README credits the design to the person who directed it. Each default is
explained in `SKILL.md`, and any of them can be changed per project.

## Credits

Created by Federico Vietti ([@effe-exe](https://github.com/effe-exe)), written up with
Claude Code.

Phase 4 uses [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky
([@heydamir](https://x.com/heydamir)), CC BY 4.0. unslop is installed separately; none of
its files are included here.

## License

[CC BY 4.0](LICENSE). You can use, change and share it, commercially too, as long as you
credit it. [CITATION.cff](CITATION.cff) shows how.

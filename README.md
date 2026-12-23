<p align="center"><img src="assets/banner.svg" alt="Ghost Studio. A whole design studio you never see. The work ships under your name." width="100%"></p>

# Ghost Studio

[![Security: A — Skills Directory](https://www.skillsdirectory.com/api/skills/effe-exe-ghost/badge)](https://www.skillsdirectory.com/skills/effe-exe-ghost)

A Claude Code skill that runs a whole design studio for you: research, art direction, a
Figma file, a coded prototype, polish, QA and a graded, ship-ready repo. You direct.
The studio works unseen, and the design ships under your name.

It studies before it draws. Every phase pulls real, credited references from
[ui-catalogue](https://github.com/effe-exe/ui-catalogue): 5,627 designs and 192 apps with
66,846 captioned screens. Full competitor flows, mood boards and motion references come
from there, not from whatever the model remembers.

It is the process behind [TripUp](https://github.com/effe-exe/tripup-prototype)
([live prototype](https://tripup-prototype.netlify.app)), a group-travel app designed and
built in under a week. A cold evaluator that saw only the brief graded it 8/10.

*Formerly app-studio. Old links redirect here, and `/app-studio` still triggers it.*

## The run

| Phase | You get |
|---|---|
| 0 Kickoff | The brief restated, open questions asked once, an approved plan |
| 1 Research and direction | Real competitor flows from the catalogue, a teardown with copy / improve / diverge verdicts on specific screens, a mood board you curate, an art direction with exact tokens, a UX spec with real content and maths that adds up |
| 2 Figma | Cover, an exploration board with credits, an atomic design system with every component state, a wireflow of ten frames or fewer, hi-fi screens |
| 3 Build | A React prototype built on that design system, with native browser patterns checked against [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance), deployed |
| 4 Polish | Motion from real references, an [unslop](https://github.com/heydamir/unslop) check against your mood board, a UI/UX audit by measurement, QA, regression QA, Figma synced to what shipped |
| 5 Ship | A cold evaluator grade against the brief, fixes, a second grade, a public repo with a demo script and credits |

Every phase ends at a gate: the studio shows you what it made and waits for your go.
The crew is a team of agents (research, art direction, UX, developers who each own their
own files, motion, QA and an evaluator) with Claude as the project manager in the main
conversation.

## Install

```bash
git clone https://github.com/effe-exe/ghost-studio
mkdir -p ~/.claude/skills && cp -r ghost-studio/skills/ghost ~/.claude/skills/
```

Then type `/ghost` and describe what you want to build, or share a brief.

The reference finder works out of the box by streaming the catalogue's indexes from
GitHub. For heavy use, clone [ui-catalogue](https://github.com/effe-exe/ui-catalogue)
(the slim clone in its README skips the videos) and point the skill at it:

```bash
export UI_CATALOGUE=~/ui-catalogue
```

The catalogue also ships its own copy of the skill, so opening that repo in Claude Code
gives you `/ghost` with everything local.

## The reference finder

Usable on its own, outside the pipeline:

```bash
F=~/.claude/skills/ghost/scripts/find-refs.mjs
node $F screens checkout --app airbnb --limit 20 --copy refs/airbnb   # a real flow
node $F screens paywall --limit 30                                    # how the market solves a job
node $F designs --tag Fintech --tag "Dark mode" --section Sites       # a mood board
node $F designs --section Motion --tag "Micro interaction" sheet      # motion references
```

`--copy` saves the images with a `CREDITS.md` naming every creator and linking the
original post.

## Works best with

- The Figma MCP server, for Phase 2
- [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, installed as its own
  skill, for the Phase 4 check
- The Netlify MCP server or CLI, and the GitHub CLI, for deployment
- Node 22 or later. The helper scripts run on 18, but Modern Web Guidance, which the studio
  calls with `npx` in Phases 3 and 4, needs 22

Without Figma it still runs research, build, polish and QA.

## What's inside

```
skills/ghost/
  SKILL.md                  the pipeline, the crew, studio defaults and gates
  references/
    00-catalogue.md         what to pull from ui-catalogue in each phase, and how
    01-research.md          one guide per phase, 01 to 05
    ...
    05-ship.md
    web-guidance.md         when and how to use Modern Web Guidance
    landing-techniques.md   how image-led landing pages get their feel, with recipes
    agent-briefs.md         prompt templates for every agent role
    lessons.md              every trap that cost time on TripUp, with the fix
  components/               nine ready-made web components, with a demo page
  scripts/
    find-refs.mjs           search designs, app screens and apps; save with credits
    fetch-screenshots.mjs   App Store screenshots, for apps not in the catalogue
    deploy-copy.mjs         a clean project copy that Netlify will accept
```

`lessons.md` is worth reading on its own: a type check that checks nothing, a phone frame
20px narrower than the device, an invisible card that stole taps from the button under it,
and hardcoded data that broke the moment the product changed.

## Components

`skills/ghost/components/` holds nine pieces you can copy into any project, one file each and
no dependencies: a curved image tunnel, rising and rolling text, tinted cards, two-ink photo
prints, self-playing steps, a sliding image wall, a soft page edge and a glowing footer.
`npx serve skills/ghost/components` opens the demo; the
[components README](skills/ghost/components/README.md) lists every tag.

## Studio defaults

No emoji in product UI. Nothing flashes. Components everywhere, each with all its states.
Real content and maths that adds up. Native device size. References inform, never get
copied, and are always credited. Commit messages describe code, and the README credits
the design to the person who directed it. Each default is explained in `SKILL.md`, and
any of them can be changed per project.

## Credits

Created by Federico Vietti ([@effe-exe](https://github.com/effe-exe)), written up with
Claude Code.

Phase 4 uses [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky
([@heydamir](https://x.com/heydamir)), CC BY 4.0. unslop is installed separately; none of
its files are included here.

Phases 3 and 4 use
[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) by Google Chrome
and contributors, code under Apache 2.0 and guides under CC BY 4.0. It runs from npm; none
of its files are included here.

`landing-techniques.md` comes from studying the public pages of
[HorizonX](https://horizonx.so/). It is described in our own words with original code; none
of the site's code, text or images are included, and the project is not affiliated with it.

References come from [ui-catalogue](https://github.com/effe-exe/ui-catalogue). Every
design there belongs to its creator and every app screen to the company that makes the
app; the finder keeps their credits with every file it saves.

## License

[CC BY 4.0](LICENSE). You can use, change and share it, commercially too, as long as you
credit it. [CITATION.cff](CITATION.cff) shows how.

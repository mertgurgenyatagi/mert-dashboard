# mert-dashboard

A personal HTML dashboard that will be the opening page of Mert's Thorium browser.

This README is the handover. If you're picking the project up cold, read it first.

**Last updated:** 2026-12-10, after questionnaire 10, the last one.

## Where things stand

- **Discovery is finished.** Mert decided to stop the questionnaires after 10, and the docs reflect all of them.
- **Nothing is built yet.**
- **Next is design,** on the `exhibition` branch.

## Branches

| Branch | For |
|---|---|
| `main` | Still only the initial commits |
| `development` | Where finished work is merged |
| `questionnaires` | The discovery phase, merged into `development` |
| `exhibition` | The design exhibition, branched from `development` |

## The product

> "I'm aware of everything and can drink my coffee."

A dark, single-screen page, big like an old ledger. Nothing scrolls, opens or enlarges. It holds:

- **A calendar** by week, with today on the second row
- **A list of upcoming events** beside it
- **Tasks** that replace Todoist and clear at 8 a.m. every day
- **Shortcuts** shown as logos
- **Football matches** in their own section, filled in automatically
- **An image and a large line of text** that stay until changed
- **A Wikipedia box** that jumps straight to an article
- **Today's date and time**

Plus a separate settings page. The first four are listed in Mert's order of priority; the rest aren't ranked. No general search bar, nothing recurring, no reminders, no phone version.

## The docs

| File | Covers |
|---|---|
| [philosophy.md](docs/philosophy.md) | What the page is for and its principles |
| [layout.md](docs/layout.md) | What's on screen |
| [tasks.md](docs/tasks.md) | The to-do list |
| [calendar.md](docs/calendar.md) | Calendar and events |
| [matches.md](docs/matches.md) | Football |
| [shortcuts.md](docs/shortcuts.md) | One-click links and their addresses |
| [image_and_text.md](docs/image_and_text.md) | The always-visible image and text |
| [wikipedia.md](docs/wikipedia.md) | The Wikipedia box |
| [settings.md](docs/settings.md) | Customisation |
| [look_and_sound.md](docs/look_and_sound.md) | Input for the design process |
| [technical.md](docs/technical.md) | Constraints on the build |
| [assets.md](docs/assets.md) | Files Mert will fetch when asked |

## Next steps

1. **Design.** Mert wants a "hallmark design exhibition process", on the `exhibition` branch. Start from [layout.md](docs/layout.md) and [look_and_sound.md](docs/look_and_sound.md). Hallmark is a Claude Code plugin (`hallmark@hallmark`, from `nutlope/hallmark`), installed for Mert's user account, so this repo needs no setup of its own. Mert's `kaldirim-hikaye-egzersizi` project has an earlier exhibition in its `exhibition/` folder.
2. **Check the football data.** Find a free service that gives fixtures and scores to a plain HTML page. United is required, Fenerbahçe optional. This is the main technical unknown.
3. **Collect assets** from Mert, using [assets.md](docs/assets.md).
4. **Build.**

## Open questions

None of these blocks the design work.

- How many matches to show at once?
- Can whole parts of the page be hidden?
- Is last week's row on the calendar definitely wanted? Mert said "maybe".
- Can events be edited, or only deleted?
- How is the settings page reached?
- What screen size does it need to fit?

## The questionnaires

Raw answers, exactly as Mert gave them, are in [docs/questionnaire_answers/](docs/questionnaire_answers/). Later answers override earlier ones, and the docs already account for that.

If you need to ask Mert something, keep it concrete: abstract questions tended to get "not sure". When Mert says "q2", they mean questionnaire 2, not question 2.

The form used to ask them is [questionnaire/index.html](questionnaire/index.html), published at <https://claude.ai/artifact/GyeiktguKjWg6ErvAtbJca>.

## Take care with

- **The GitHub repo is public.** Mert chose to push it that way, including the two email addresses in questionnaire 3's answers.
- Because it's public, keep secrets out of it, such as the key for the football data service.

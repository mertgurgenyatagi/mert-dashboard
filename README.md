# mert-dashboard

A personal HTML dashboard that will be the opening page of Mert's Thorium browser.

This README is the handover. If you're picking the project up cold, read it first.

**Last updated:** 2026-12-10, after Mert picked design 04, Bento.

## Where things stand

- **Discovery is finished.** Mert decided to stop the questionnaires after 10, and the docs reflect all of them.
- **The layout is decided.** Mert drew it: [docs/layout_sketch.jpg](docs/layout_sketch.jpg). Where the sketch and the docs disagree, the sketch and this README win (see [Changed since the docs](#changed-since-the-docs)).
- **The design is chosen: [04, Bento](exhibition/designs/04.html)** won the exhibition of ten. It still needs the changes in [Changes to Bento](#changes-to-bento).
- **Nothing is built yet.**

## Branches

| Branch | For |
|---|---|
| `main` | Still only the initial commits |
| `development` | Where finished work is merged |
| `questionnaires` | The discovery phase, merged into `development` |
| `exhibition` | The design exhibition, merged into `development` |
| `assets` | Branched from `development` after the exhibition |

## The product

> "I'm aware of everything and can drink my coffee."

A single screen that doesn't scroll. Nothing on it opens or enlarges. Laid out as in the sketch:

| | Left | Middle | Right |
|---|---|---|---|
| **Top** | A large image with a large line of text on it | Today's weather in Istanbul at 14:00, 18:00 and 23:00 | The calendar |
| **Bottom** | Nine round bookmarks, 3 by 3 | Wikipedia box, then notes | To-do list, beside upcoming events and three football matches |

- **Calendar:** five weeks of rows starting on Monday, with last week on top and today on the second row. Day names are in Turkish (Pzt, Salı, Çrş, Perş, Cuma, Cts, Paz); everything else on the page is in English.
- **Bookmarks:** each of the nine can be set by hand. Any left unset fill with the sites Mert visits most.
- **Notes:** a free text box. It replaced the sketch's "direct Claude chat if possible", because chat inside the page would need a paid API key.
- **Light and dark:** both modes, with a switch. Each design in the exhibition shows only the mode that suits it.

Plus a separate settings page. No general search bar, nothing recurring, no reminders, no phone version.

## Changes to Bento

Mert's feedback on the winning design. None of it is applied yet. Where it disagrees with anything else here or in `docs/`, it wins.

1. **It must fit the normal browser view.** It works in full screen (F11) but isn't scaled properly with Thorium's tabs and bookmarks bar showing: the bottom and right side get cut off, and event names and football dates are squashed.
2. **The calendar must write out the events** in the day cells.
3. **The calendar's day cells must be squares.** If that means the calendar has to grow, let it.
4. **Coming up and football are too cramped.** They need to expand leftward, and the middle column can be squeezed to make room.
5. **Football teams are shown as acronyms.**

## Changed since the docs

The docs in `docs/` were written before the sketch. These points override them:

- **Weather** is new.
- **Notes** are new.
- **Bookmarks** fill themselves with the most visited sites when not set by hand. They used to be a fixed list of shortcuts.
- **No date and time display.** [layout.md](docs/layout.md) still lists it.
- **The calendar has five rows**, not seven, so it looks about three to four weeks ahead. [calendar.md](docs/calendar.md) still says seven.
- **The last-week row stays.** It was a "maybe".
- **Three matches are shown at once.** This was an open question.
- **Light mode is allowed** alongside dark, with a switch.

## The docs

| File | Covers |
|---|---|
| [layout_sketch.jpg](docs/layout_sketch.jpg) | Mert's drawing of the page. The layout to follow |
| [philosophy.md](docs/philosophy.md) | What the page is for and its principles |
| [layout.md](docs/layout.md) | What's on screen (before the sketch) |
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

## The exhibition

Ten designs, each one HTML file in [exhibition/designs/](exhibition/designs/), all following the sketch:

| File | Name | Mode |
|---|---|---|
| 01 | Cobalt | Dark |
| 02 | Ledger | Light |
| 03 | Frost | Dark |
| 04 | Bento | Light |
| 05 | Swiss | Light |
| 06 | Espresso | Dark |
| 07 | Clay | Light |
| 08 | Tonal | Dark |
| 09 | Graphite | Dark |
| 10 | Blue Hour | Light |

- They share their data and markup through [exhibition/shared/dash.js](exhibition/shared/dash.js) and [exhibition/shared/base.css](exhibition/shared/base.css), so they differ only in looks. Open any of them straight from disk.
- The data is invented, with today fixed at Thursday 10 December 2026.
- The image is a stand-in photo ([exhibition/shared/photo.jpg](exhibition/shared/photo.jpg), from Unsplash via picsum.photos). The laundry chart is a Claude design canvas, not an image file, so it couldn't be used.
- Ticking a task, adding and deleting tasks, typing notes, editing the large text and the Wikipedia box all work. Ticking plays a stand-in bell made in the browser.
- Upcoming events that don't fit their panel are hidden, never cut in half, since nothing scrolls.

Mert's direction for the designs: modern and good to look at, not plain. Rounded panels and shadows, no glows. Each design picks its own mode.

## Next steps

1. **Refine Bento** with the [changes above](#changes-to-bento), then add the light/dark switch (Bento is the light mode).
2. **Check the football data.** Find a free service that gives fixtures and scores to the page. United is required, Fenerbahçe optional. This is the main technical unknown.
3. **Check the weather data.** Open-Meteo is free and needs no key, so it's the likely choice.
4. **Decide how the page is delivered.** A plain HTML page can't see which sites Mert visits most. Filling the empty bookmarks needs a small Thorium extension that replaces the new tab page.
5. **Collect assets** from Mert, using [assets.md](docs/assets.md). The laundry chart is needed as an image file.
6. **Build.**

## Open questions

None of these blocks the design work.

- Can whole parts of the page be hidden?
- Can events be edited, or only deleted?
- How is the settings page reached?
- What happens when a Wikipedia search matches no article?

The screen is 1920 by 1080 with Windows scaling that appears to be 125% (judging from Mert's screenshot), so in CSS pixels the page gets about **1536 by 703** in the normal browser view and 1536 by 864 in full screen. Test at both. The exhibition was only tested at 1920 wide, which is why Bento didn't fit.

## The questionnaires

Raw answers, exactly as Mert gave them, are in [docs/questionnaire_answers/](docs/questionnaire_answers/). Later answers override earlier ones, and the docs already account for that.

If you need to ask Mert something, keep it concrete: abstract questions tended to get "not sure". When Mert says "q2", they mean questionnaire 2, not question 2.

The form used to ask them is [questionnaire/index.html](questionnaire/index.html), published at <https://claude.ai/artifact/GyeiktguKjWg6ErvAtbJca>.

## Take care with

- **The GitHub repo is public.** Mert chose to push it that way, including the two email addresses in questionnaire 3's answers.
- Because it's public, keep secrets out of it, such as the key for the football data service.

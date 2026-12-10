# mert-dashboard

A personal HTML dashboard that will be the opening page of Mert's Thorium browser.

This README is the handover. If you're picking the project up cold, read it first.

**Last updated:** 2026-12-10, after Bento was finished and the `build` branch was started.

## Where things stand

- **Discovery is finished.** Mert decided to stop the questionnaires after 10, and the docs reflect all of them.
- **The layout is decided.** Mert drew it ([docs/layout_sketch.jpg](docs/layout_sketch.jpg)), then rearranged it after seeing it built. [04.html](exhibition/designs/04.html) shows the current layout. Where it or this README disagrees with the sketch or the docs, they win (see [Changed since the docs](#changed-since-the-docs)).
- **The design is chosen: [04, Bento](exhibition/designs/04.html)** won the exhibition of ten. Four rounds of Mert's [changes](#changes-to-bento) are applied.
- **Nothing is built yet.** Building is next, on the `build` branch. 04.html is a mock-up with invented data.

## Branches

| Branch | For |
|---|---|
| `main` | Still only the initial commits |
| `development` | Where finished work is merged |
| `questionnaires` | The discovery phase, merged into `development` |
| `exhibition` | The design exhibition, merged into `development` |
| `assets` | Mert's feedback rounds on Bento, merged into `development` |
| `build` | Branched from `development`. The real page gets built here |

## The product

> "I'm aware of everything and can drink my coffee."

A single screen that doesn't scroll. Nothing on it opens or enlarges. The sketch set the parts; Mert has since rearranged them:

| Left | Middle | Right |
|---|---|---|
| Nine round bookmarks (3 by 3) beside the Wikipedia box and notes: top 60% | Today's weather in Istanbul at 14:00, 18:00 and 23:00: top 30% | The next three events |
| A large image with a large line of text on it: bottom 40% | To-do list: bottom 70% | The calendar |

- **Calendar:** monochrome, with square day cells. Five weeks of rows starting on Monday, with last week on top and today on the second row. Day names are in Turkish (Pzt, Salı, Çrş, Perş, Cuma, Cts, Paz); everything else on the page is in English, apart from whatever Mert types.
- **Events:** each has a short label for the calendar (at most two words of five characters each) and a full name. The three next ones are shown as cards, with the full name.
- **Bookmarks:** each of the nine can be set by hand. Any left unset fill with the sites Mert visits most.
- **Notes:** a free text box. It replaced the sketch's "direct Claude chat if possible", because chat inside the page would need a paid API key.
- **Light and dark:** both modes, with a switch. Each design in the exhibition shows only the mode that suits it.

Plus a separate settings page. No general search bar, nothing recurring, no reminders, no phone version.

## Changes to Bento

Mert's feedback on the winning design, all applied in [04.html](exhibition/designs/04.html). Where it disagrees with the sketch or anything in `docs/`, it wins. Where two rounds disagree, the later one wins.

First round:

1. It must fit the normal browser view, not only full screen.
2. The calendar writes out the events in the day cells.
3. The calendar's day cells are squares. If that means the calendar has to grow, let it.
4. Coming up needs room.

Second round:

1. The calendar shows event names without times. Coming up still shows them.
2. Calendar text is bigger and less bold.
3. To-do gets 70% of its column's height, weather 30%.
4. Bookmarks (with Wikipedia and notes) go on top with 60%, the picture below with 40%.
5. **Football is dropped.**

Third round:

1. The calendar is monochrome with white text, for readability.
2. Coming up shows only the next three events, each as its own card.

Fourth round:

1. Each event has two names: a **short label** for the calendar (at most two words of five characters each, such as "itufk sunum") and a **full name** ("İTÜFK Portre Sunumu") for Coming up.
2. Calendar text is large and thin.
3. Coming up is white with light grey cards. (Blue versions were tried and rejected.)
4. Coming up sits above the calendar.

## Changed since the docs

The docs in `docs/` were written before the sketch. These points override them:

- **Weather** is new.
- **Notes** are new.
- **Bookmarks** fill themselves with the most visited sites when not set by hand. They used to be a fixed list of shortcuts.
- **No date and time display.** [layout.md](docs/layout.md) still lists it.
- **The calendar has five rows**, not seven, so it looks about three to four weeks ahead. [calendar.md](docs/calendar.md) still says seven.
- **The last-week row stays.** It was a "maybe".
- **Events have a short label and a full name.** [calendar.md](docs/calendar.md) says a name and a date.
- **No football.** [matches.md](docs/matches.md) no longer applies.
- **Light mode is allowed** alongside dark, with a switch.

## The docs

| File | Covers |
|---|---|
| [layout_sketch.jpg](docs/layout_sketch.jpg) | Mert's first drawing of the page, since rearranged |
| [philosophy.md](docs/philosophy.md) | What the page is for and its principles |
| [layout.md](docs/layout.md) | What's on screen (before the sketch) |
| [tasks.md](docs/tasks.md) | The to-do list |
| [calendar.md](docs/calendar.md) | Calendar and events |
| [matches.md](docs/matches.md) | Football (dropped) |
| [shortcuts.md](docs/shortcuts.md) | One-click links and their addresses |
| [image_and_text.md](docs/image_and_text.md) | The always-visible image and text |
| [wikipedia.md](docs/wikipedia.md) | The Wikipedia box |
| [settings.md](docs/settings.md) | Customisation |
| [look_and_sound.md](docs/look_and_sound.md) | Input for the design process |
| [technical.md](docs/technical.md) | Constraints on the build |
| [assets.md](docs/assets.md) | Files needed from Mert |

## The exhibition

Ten designs, each one HTML file in [exhibition/designs/](exhibition/designs/), all following the sketch at the time:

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

- They share their data and markup through [exhibition/shared/dash.js](exhibition/shared/dash.js) and [exhibition/shared/base.css](exhibition/shared/base.css), so nine of them differ only in looks. Bento has since got its own layout. Open any of them straight from disk.
- The data is invented, with today fixed at Thursday 10 December 2026.
- The image is a stand-in photo ([exhibition/shared/photo.jpg](exhibition/shared/photo.jpg), from Unsplash via picsum.photos). The laundry chart is a Claude design canvas, not an image file, so it couldn't be used.
- Ticking a task, adding and deleting tasks, typing notes, editing the large text and the Wikipedia box all work. Ticking plays a stand-in bell made in the browser.
- Upcoming events that don't fit their panel are hidden, never cut in half, since nothing scrolls.

Mert's direction for the designs: modern and good to look at, not plain. Rounded panels and shadows, no glows. Each design picks its own mode.

## Next steps

1. **Decide how the page is delivered.** A plain HTML page can't see which sites Mert visits most. Filling the empty bookmarks needs a small Thorium extension that replaces the new tab page.
2. **Check the weather data.** Open-Meteo is free and needs no key, so it's the likely choice.
3. **Build** the page from Bento, with real data that is saved between visits. Adding events (with both names) and changing the picture don't work in the mock-up yet.
4. **Add the light/dark switch** (Bento is the light mode).

Nothing is needed from Mert to start: see [assets.md](docs/assets.md).

## Screen size

The screen is 1920 by 1080 with Windows scaling that appears to be 125% (judging from Mert's screenshot), so in CSS pixels the page gets about **1536 by 703** in the normal browser view and 1536 by 864 in full screen. Test at both. Bento has been; the other nine designs were only tested at 1920 wide.

## Open questions

None of these blocks starting the build.

- Can whole parts of the page be hidden?
- Can events be edited, or only deleted?
- How does a day with two events look? Only one label fits in a square. Claude suggested showing the first with a "+1"; Mert hasn't answered.
- How is the settings page reached?
- What happens when a Wikipedia search matches no article?

## The questionnaires

Raw answers, exactly as Mert gave them, are in [docs/questionnaire_answers/](docs/questionnaire_answers/). Later answers override earlier ones, and the docs already account for that.

If you need to ask Mert something, keep it concrete: abstract questions tended to get "not sure". When Mert says "q2", they mean questionnaire 2, not question 2.

The form used to ask them is [questionnaire/index.html](questionnaire/index.html), published at <https://claude.ai/artifact/GyeiktguKjWg6ErvAtbJca>.

## Take care with

- **The GitHub repo is public.** Mert chose to push it that way, including the two email addresses in questionnaire 3's answers.
- Because it's public, keep secrets such as API keys out of it.

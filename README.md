# mert-dashboard

A personal dashboard that opens with Mert's Thorium browser and in every new tab.

This README is the handover. If you're picking the project up cold, read it first.

**Last updated:** 2026-12-10, after the first round of changes from using it.

## Where things stand

- **It's built**, as a Thorium extension in [extension/](extension/) that replaces the new tab page.
- **Mert has started using it** and asked for four changes, all made: bookmarks editable on the dashboard, a bookmark no longer hides other pages of its site, everything opens in a new tab, and bookmarks can be removed (and later allowed again in settings).
- The design is [04, Bento](exhibition/designs/04.html), which won an exhibition of ten.
- The [docs](#the-docs) are the spec, drawn from 15 questionnaires.

## Installing it

1. In Thorium, open `chrome://extensions`.
2. Turn on **Developer mode**, top right.
3. Click **Load unpacked** and pick the `extension` folder.
4. Open a new tab. If Thorium asks whether to keep the new page, keep it.
5. To get it when Thorium starts too: **Settings → On startup → Open the New Tab page**.

Leave the folder where it is, because Thorium runs the page from there. After changing the code, click the reload arrow on the extension's card.

## The product

> "I'm aware of everything and can drink my coffee."

A single screen that doesn't scroll. Nothing on it opens or enlarges, except that the to-do list can be made bigger for a while.

| Left | Middle | Right |
|---|---|---|
| Nine round bookmarks (3 by 3) beside the Wikipedia box and notes: top 60% | Today's weather in Istanbul at 14:00, 18:00 and 23:00: top 30% | The next three events |
| A large image with a large line of text on it: bottom 40% | To-do list: bottom 70% | The calendar |

Plus a settings button and a light/dark switch at the top left, and a separate settings page. No general search bar, nothing recurring, no reminders, no phone version.

## The code

Plain HTML, CSS and JavaScript with no build step and no dependencies. Everything is saved in the browser: the image in IndexedDB, the rest in localStorage.

| In `extension/` | Does |
|---|---|
| `newtab.html`, `css/dashboard.css` | The page |
| `settings.html`, `js/settings.js` | The settings page |
| `js/calendar.js`, `js/dialogs.js` | Calendar, Coming up, adding and editing events |
| `js/tasks.js` | The to-do list |
| `js/bookmarks.js`, `js/sites.js` | Bookmarks and most visited sites |
| `js/weather.js` | Weather, from Open-Meteo |
| `js/wiki.js` | The Wikipedia box |
| `js/picture.js` | Image and large text |
| `js/main.js` | Notes, light/dark, keeping an open tab up to date |
| `js/store.js`, `js/lib.js` | Saving; dates, labels and the bell |

`newtab.html` also opens straight from disk for a quick look, without most visited sites or site icons.

Checked on 2026-12-10: each action once in headless Edge, and loading as an extension in Thorium 151 on a throwaway profile. The bookmark and new-tab changes were checked the same day in headless Chromium, from a local server rather than as an extension.

## Choices Mert left to Claude

Mert asked for these to be intuitive and otherwise didn't mind. They can be changed.

| Question | Choice |
|---|---|
| How to add an event too far off to see | Arrows on the calendar flip to later weeks |
| Where the light/dark switch goes | A sun/moon button at the top left, next to settings |
| What shows around an image that doesn't fill its space | The plain panel colour |
| Whether parts can be hidden | Yes, in settings. The other parts stay put |
| How two event labels fit in one square | A line each, with a rule between them. Three or more get smaller still |
| How a short label is made | First and last word, cut to five letters, or four if the fifth is a vowel: "İTÜFK Portre Sunumu" becomes "itufk sunum" |
| How far the calendar arrows move | Four weeks, so one row carries over |
| How the large text stays readable | A dark box behind the words only, so the rest of the image stays clear |
| What else settings can change | Weather times, when the to-do list empties, the bell, the size of the large text |

## Next steps

1. **Mert reloads the extension** (the reload arrow on its card in `chrome://extensions`) to get the changes.
2. **Change what Mert doesn't like** as it gets used.

## Screen size

The screen is 1920 by 1080 with Windows scaling that appears to be 125% (judging from Mert's screenshot), so in CSS pixels the page gets about **1536 by 703** in the normal browser view and 1536 by 864 in full screen. Test at both. The build and Bento have been; the other nine designs were only tested at 1920 wide.

## The docs

| File | Covers |
|---|---|
| [philosophy.md](docs/philosophy.md) | What the page is for and its principles |
| [layout.md](docs/layout.md) | What's on screen and where |
| [calendar.md](docs/calendar.md) | Calendar and events |
| [tasks.md](docs/tasks.md) | The to-do list |
| [shortcuts.md](docs/shortcuts.md) | Bookmarks |
| [weather.md](docs/weather.md) | Weather |
| [image_and_text.md](docs/image_and_text.md) | The always-visible image and text |
| [wikipedia.md](docs/wikipedia.md) | The Wikipedia box |
| [notes.md](docs/notes.md) | The notes box |
| [settings.md](docs/settings.md) | Customisation |
| [look_and_sound.md](docs/look_and_sound.md) | Design decisions |
| [technical.md](docs/technical.md) | Delivery and constraints |
| [assets.md](docs/assets.md) | Files needed from Mert |
| [matches.md](docs/matches.md) | Football (dropped) |
| [layout_sketch.jpg](docs/layout_sketch.jpg) | Mert's first drawing of the page, since rearranged |

## The exhibition

Ten designs, each one HTML file in [exhibition/designs/](exhibition/designs/):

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

- They share their data and markup through [exhibition/shared/dash.js](exhibition/shared/dash.js) and [exhibition/shared/base.css](exhibition/shared/base.css). Bento has since got its own layout. Open any of them straight from disk.
- The data is invented, with today fixed at Thursday 10 December 2026.
- The image is a stand-in photo ([exhibition/shared/photo.jpg](exhibition/shared/photo.jpg), from Unsplash via picsum.photos).
- Ticking a task, adding and deleting tasks, typing notes, editing the large text and the Wikipedia box all work. Ticking plays a bell made in the browser.
- Upcoming events that don't fit their panel are hidden, never cut in half, since nothing scrolls.

## Branches

| Branch | For |
|---|---|
| `main` | Merged from `development` |
| `development` | Where finished work is merged |
| `questionnaires` | The first ten questionnaires, merged into `development` |
| `exhibition` | The design exhibition, merged into `development` |
| `assets` | Mert's feedback rounds on Bento, merged into `development` |
| `build` | Questionnaires 11 to 15, the extension, and the changes since. Merged into `development` |

## The questionnaires

Raw answers, exactly as Mert gave them, are in [docs/questionnaire_answers/](docs/questionnaire_answers/). Later answers override earlier ones, and the docs already account for that.

Each round was ten short questions in [questionnaire/index.html](questionnaire/index.html), published at <https://claude.ai/artifact/GyeiktguKjWg6ErvAtbJca>. The docs were updated after every fifth round.

If you need to ask Mert something, keep it concrete: abstract questions tended to get "idk". When Mert says "q2", they mean questionnaire 2, not question 2.

## Take care with

- **The GitHub repo is public.** Mert chose to push it that way, including the two email addresses in questionnaire 3's answers.
- Because it's public, keep secrets such as API keys out of it.

# BookOrbit Card

A Home Assistant dashboard card. It shows your audiobooks by series. You tap a book to play it on a Music Assistant player, for example a HomePod.

The card is the front end only. It needs the [BookOrbit integration](https://github.com/bmwinstead/hass-bookorbit) for the data. Music Assistant plays the audio.

## Features

- A grid of series with covers and book counts.
- A search box that filters series and books.
- A series view. Books are in series order (1, 2, 2.1, 2.3, 3, 10). The card shows the cover, title, author, narrator, length and progress.
- Pages for long lists. See [Pagination](#pagination).
- A player picker. The card remembers your choice in the browser.
- A now-playing bar with play or pause, previous, next and a volume slider.
- It follows the Home Assistant theme, so light and dark themes work.

## Requirements

- The BookOrbit integration, set up in Home Assistant.
- The Music Assistant integration, with at least one player.

## Install

1. In HACS, open the menu and choose **Custom repositories**.
2. Add `https://github.com/bmwinstead/bookorbit-card` with the type **Dashboard**.
3. Download **BookOrbit Card**.
4. HACS adds the resource for you. If it does not, open **Settings > Dashboards > Resources**. Add `/hacsfiles/bookorbit-card/bookorbit-card.js` as a **JavaScript module**.
5. Reload the browser page.

## Add the card

1. Edit a dashboard and choose **Add card**.
2. Search for **BookOrbit** and choose it.

Or use YAML. The card has no required options.

```yaml
type: custom:bookorbit-card
default_player: media_player.kitchen_homepod # optional
```

| Option | Description |
| --- | --- |
| `default_player` | The player to use until you choose one in the card. |
| `page_size` | The number of books on one page. An integer from 1 to 50. The default is 10. |
| `series_page_size` | The number of series on one page of the series grid. An integer from 1 to 60. The default is 12. |

## Pagination

The series grid shows 12 series on each page. The series view and the search results show 10 books on each page. Use **Previous** and **Next** to change the page. The card hides these buttons when everything fits on one page. Set `series_page_size` to change the number of series on a page. Set `page_size` to change the number of books on a page. An invalid value becomes the default.

The book pages go back to page 1 when you open a series, go back, or change the search text. The series grid keeps its page when you open a series and go back. It goes back to page 1 when you change the search text.

![The series grid on a phone, page 1 of 3](docs/screenshots/series-grid-page-1-phone.png)

![The series view on a phone, page 1 of 3](docs/screenshots/series-page-1-phone.png)

## Notes on players

- The card lists the media players that belong to the `music_assistant` integration. It does not use fixed entity IDs.
- The card shows the name and the state of each player.
- Your choice is saved in the browser `localStorage`. Each browser has its own choice.
- If you play a book and no player is chosen, the card opens the picker first.
- The card plays a book with `media_player.play_media`. The media ID is the `ma_media_id` of the book. The media type is `audiobook`.

## Notes on covers

- Cover links are signed by the integration. A link stops working after 1 hour.
- The card loads the data again when the card loads, when you open a series, and when you go back to the grid.
- The card also loads the data again when you return to a tab that was open for more than 30 minutes.
- If a cover does not load, the card shows a letter in its place.

## Notes on progress

The integration sends `progress` as `null` for a book you did not start. For a started book it sends the position in seconds and a percent from 0 to 100. The card uses the position and the length when it has both. If not, it uses the percent.

## Development

You need Node.js 22.

```bash
npm ci
npm run lint
npm run typecheck
npm test        # builds first, then runs the tests
npm run build   # writes dist/bookorbit-card.js
```

The built file `dist/bookorbit-card.js` is committed to the repository. HACS serves the file from `dist/`, so no release workflow is needed. The CI workflow builds the file again and fails if the committed file is different. Run `npm run build` and commit `dist/` after each change to `src/`.

# Platte River Marketing website

Live site: **platterivermarketing.com** (kearneyinsider.com forwards here)

Static site, no build step. Editing a file here deploys to Netlify in about a minute.
Every commit uses Netlify credits, so batch changes into one commit when you can.

## The two files you edit

| File | What it controls |
|---|---|
| `data/rounds.js` | The card you're booking now, categories already taken, and every past card. Feeds the homepage, the mailer page, and past cards. |
| `data/board.js` | Online Board ads and deals, together in one place |

Each has instructions at the top.

### When you start booking a new card
In `data/rounds.js`, change `label` (for example `"March 2027"`). As categories sell, add them:

```js
taken: ["Roofing", "Real estate"]
```

The category checker then tells people that spot is gone. Leave it empty and the checker
tells people to text you.

### After a card mails
1. Upload both sides to `rounds/` as `round-8-front.jpg` and `round-8-back.jpg`.
2. In `data/rounds.js`, add a block at the top of the list. There is a blank one in the notes to copy.
3. To feature it in the big homepage picture, change the `round-7` image names in `index.html`
   and `grand-island.html`.

The counts and the "more than one card" chart update by themselves.

### When you sell a board spot
1. Export the ad from Canva at the exact size: Logo 400 x 400, Promo 800 x 400, Spotlight 1200 x 500.
2. Upload it to `ads/`. Lowercase, no spaces: `andrew-roofing.png`
3. In `data/board.js`, copy an ad block and fill it in. Add a deal in the same file if they have one.

Ads and deals come down by themselves after the end date.

Three things that break it: a missing slash at the start of `/ads/...`, a missing comma after `}`,
and dates that aren't `YYYY-MM-DD`.

## The pages

`index` home, `kearney-insider` mailer, `rounds` past cards, `grand-island` first Grand Island card,
`mailers` solo and semi-solo, `board` and `deals`, `websites`, `marketing`, `about`, `claim` contact form,
`thanks` after the form, `404` page not found. `site.css` is the look, `site.js` is the behavior.

## Things not to change

- **The form name `claim-a-spot` in `claim.html`.** The Netlify email notification is tied to it.
- **The top menu and footer** repeat on every page. Change a link in one, change it in all of them.
- **Tracking code** (Google tag and Meta Pixel) sits just before `</head>` on every page.

## Leads and tracking

- The form sends name and phone to Netlify at step 2 (Stage: "Contact saved"). If the person adds
  details, a second, fuller copy follows (Stage: "Complete"). So one lead can mean two emails.
- The Meta Pixel `Lead` event fires once per visit, when the contact info is saved.
- Google Analytics gets `generate_lead`, `call_click` and `text_click`. The pixel gets `Contact`
  for taps on your phone number.

## Changing board prices

Three places: `PRICE` in `data/board.js`, the size cards in `board.html`, and the sizes in `claim.html`.

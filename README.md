<p align="center">
  <img src="public/chef.svg" width="128" alt="A little pig chef serving dinner">
</p>

<h1 align="center">Yangzhu · 养猪计划</h1>

<p align="center">
  A shared Chinese menu for two. One person picks the dishes, the other cooks.
</p>

<p align="center">
  <strong>200 starter dishes</strong> &nbsp;·&nbsp; <strong>9 themes</strong> &nbsp;·&nbsp; <strong>Simplified Chinese interface</strong>
</p>

| 1 · Stock the kitchen | 2 · Pick dinner | 3 · Take the order |
| :---: | :---: | :---: |
| ![Tea House pantry with 12 ingredients and 27 dishes ready to cook](.github/screenshots/pantry.png) | ![Sweet menu with dish names, ingredients, favorites and portion controls](.github/screenshots/menu.png) | ![Delivery order with three dishes, a request for less chili and one missing ingredient](.github/screenshots/orders.png) |

## From fridge to dinner

Say you have beef, green peppers and bok choy. Yangzhu puts pepper beef and garlic bok choy near the top of the menu. If you also want tomato beef brisket, you can order it anyway. The app flags the missing ingredients and adds them to a shared shopping list.

- **Cook** — Choose **我是厨师** to update the pantry, edit dishes and accept orders. Mark groceries as bought to add them to the pantry. Ingredients carry over each day until you remove them.
- **Diner** — Choose **我来点菜** to search, save favorites or let the app pick a combination. Set portions, add a note and choose breakfast, lunch, dinner or a late-night snack for today or the next seven days.
- **Both** — Follow an order from acceptance through cooking to completion. Revisit past meals or use the wish list to suggest a dish for the cook to add.

Dates follow Toronto time. On a phone, use **Add to Home Screen** for quick access. Switch roles or themes under **我的** (Me). Each browser remembers its own role, theme and cart.

### How matching works

The menu uses ingredient names and explicit substitution rules. A dish needs only a name and its ingredients. Pantry items are either available or missing, and placing an order never deducts quantities.

| What the dish calls for | What you have | Result |
| --- | --- | --- |
| Tomato (西红柿) | Tomato (番茄) | Matches an alias |
| Chicken | Chicken breast | Matches a more specific cut |
| Chicken wings | Chicken breast | Wings go on the shopping list |

The [starter menu](dishes.ts) uses beef in place of pork while keeping familiar dish names. Check custom ingredients and packaged foods yourself. The meatless filter can include eggs and dairy. You can adjust [aliases and substitutions](core.ts) for your kitchen.

## Try it locally

With Git and Node.js 24 installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. The development server reads [public/api.json](public/api.json), which defaults to `""`. In this mode, data stays in the current browser. You can try both roles by switching between them.

## Share a kitchen across two phones

The React and TypeScript app runs on GitHub Pages. A Cloudflare Worker reads and writes a single JSON file through the GitHub Contents API. The phones refresh every 30 seconds while the app is visible. Tap the refresh button to check sooner.

> [!WARNING]
> There is no authentication. Anyone who can reach the Worker can read and change kitchen data. Role selection only changes the interface. Public repository history can retain deleted records. Keep personal details out of notes and wish lists.

### Deploy your own copy

1. **Prepare your repository.** Use a public repository with a `main` branch. Before enabling Pages, replace the inherited value in `docs/api.json` with `""`. Omit `data/state.json` from your initial copy to start with the seed menu and empty order history.
2. **Create a [fine-grained GitHub token](https://github.com/settings/personal-access-tokens/new).** Restrict it to your repository and grant **Contents → Read and write**. Save it only as a Worker secret.
3. **Configure the Worker.** Create a Worker in the [Cloudflare dashboard](https://dash.cloudflare.com/), paste the bundled [cloudflare.js](cloudflare.js) into the editor and set the values below under **Settings → Variables and Secrets**. Deploy the Worker.
4. **Connect the frontend.** Verify that a GET request to the Worker's `/state` endpoint returns the menu. Save your Worker root address in `docs/api.json` as a quoted JSON string, including HTTPS and omitting the trailing slash. Commit the file to `main`.
5. **Publish.** Under **Settings → Pages**, select **Deploy from a branch**, then `main` and `/docs`. Once deployment finishes, open your copy on both phones. Confirm that each shows **共享厨房** (Shared kitchen). Submit a test order on one phone and accept it on the other.

| Worker setting | Type | Value |
| --- | --- | --- |
| `GITHUB_TOKEN` | Secret | The repository-scoped token from step 2 |
| `REPO` | Text | Your GitHub owner and repository in `owner/repository` form |
| `ORIGIN` | Text | Your Pages origin, including the scheme and hostname, without a path or trailing slash |

For CLI deployment, update `REPO` and `ORIGIN` in [wrangler.toml](wrangler.toml), then run `npx wrangler deploy` and `npx wrangler secret put GITHUB_TOKEN`. Local trial data stays on the device when you enable sharing.

### Sync and recovery

The [Worker](worker.ts) checks the app revision and GitHub file SHA before saving. If another device writes first, refresh and review its changes before retrying. Cached data remains available during a connection failure. Shared edits require a connection.

Archive old orders before the state file reaches the 950,000-byte write limit. To restore a previous version, pause edits, retrieve the desired file from Git history, set its `rev` above the current revision, commit it and refresh both phones.

## Development

| Command | Purpose |
| --- | --- |
| `npm test` | Check the starter menu, ingredient matching, dates, order transitions and concurrent writes against a simulated GitHub API |
| `npm run build` | Type-check the app and create a production build in `dist/` |
| `npx vite preview` | Serve the production build locally on port 4173 |
| `npm run smoke` | Run the nine-theme browser tests in a second terminal. Set `CHROME` to your Chromium executable if needed |
| `npm run publish:build` | Rebuild `docs/` and `cloudflare.js` while preserving the deployment setting in `docs/api.json` |

Commit the rebuilt `docs/` files to publish frontend changes. Deploy the Worker separately when its code changes.

## Design credits

The nine themes are Sweet, Minimal, Delivery, Japanese, Tea House, Collage, Food Gazette, Meal Ticket and Apple. The last five draw on design studies from [VoltAgent's Awesome Design MD](https://github.com/VoltAgent/awesome-design-md), with original illustrations and layouts for a Chinese home kitchen.

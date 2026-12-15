# mini-stack welcome instance (mock-up)

The first instance a customer gets on a new mini-stack, at `welcome.<stack domain>`. This is a
deployable mock-up: every planned section is on the page, and anything not decided yet is
marked with an orange **placeholder** pill and a dashed border.

What it should become is in [SPEC.md](SPEC.md). The Portal side (creating this instance when a
stack becomes Ready) is partner-portal TASK-108.

## Deploy it for testing

```shell
pos-cli env add welcome-test --url https://<instance host>      # add --partner-portal-url <portal> on a private stack
pos-cli check run .
pos-cli deploy welcome-test
```

It needs no modules, data or migrations, so it deploys onto an empty instance.

Optional: fill the "Your stack" panel the way the Portal would (SPEC.md, "Data the Portal provides"):

```shell
pos-cli constants set --name MINISTACK_NAME        --value demo                          welcome-test
pos-cli constants set --name MINISTACK_SIZE        --value Small                         welcome-test
pos-cli constants set --name MINISTACK_DATA_CENTER --value "EU (Frankfurt)"              welcome-test
pos-cli constants set --name MINISTACK_PORTAL_URL  --value https://portal.example.com    welcome-test
```

## Releases

Every push to `main` that changes `app/` (a merged pull request) runs
[`.github/workflows/release.yml`](.github/workflows/release.yml): `pos-cli check`, then
`pos-cli archive`, then a GitHub release `welcome-<UTC timestamp>-<sha7>` marked **Latest**, with
`welcome-release.zip` and its `.sha256`. A pull request gets the same lint and build, without a
release. Running the workflow by hand on `main` releases whatever is there.

The newest release's zip is always at:

```
https://github.com/Platform-OS/platformos-ministack-welcome/releases/latest/download/welcome-release.zip
```

That is the URL the Portal deploys to a new mini-stack's welcome instance. To pin a version,
use the release's own URL, `.../releases/download/<tag>/welcome-release.zip`.

`pos-cli archive -o tmp/welcome-release.zip` builds the same zip locally.

## Where things are

| File | What |
| --- | --- |
| `app/lib/welcome/config.liquid` | Every link, feed source and stack value. An empty link renders as a placeholder; fill it in and the tile goes live. |
| `app/views/pages/index.liquid` | The page: one partial per section, in order. |
| `app/views/partials/welcome/` | Sections (`hero`, `stack`, `start`, `ai`, `learn`, `solutions`, `whats_new`, `help`, `yours`) and small parts (`tile`, `stat`, `command`, `feed`, `ph`). |
| `app/assets/styles/welcome.css` | Plain CSS, light and dark. Meant to be replaced by the real design. |
| `app/assets/scripts/welcome.js` | Copy buttons on the commands. |

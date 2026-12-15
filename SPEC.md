# mini-stack welcome instance: spec

## Why it exists

From the mini-stack demo call with Adam (2026-12-09). Buying a mini-stack is part one: the
customer chooses a size, a name and domain and where it runs, and the stack is built. Part two is
this instance. As soon as the stack is Ready, the customer already has one instance on it, at
`welcome.<stack domain>` (e.g. `https://welcome.ministack.site`).

It is their landing page and dashboard: "hello world on steroids". Someone new to platformOS should
get from "I just paid" to a working application quickly, without reading the docs first, and
without opening a support ticket. In Adam's words: remove every barrier, give them instant
gratification, "spoon-feed" them the next steps. Many buyers will be business owners and
mid-tier companies kicking the tyres, not developers.

The customer can customise it, come back to it later, or delete it.

People: Jenj designs it, Lukas builds it, Artur's PRD-to-app demo becomes the video on it.

## Who sees it

- The customer who bought the stack, right after it is built, and whenever they come back.
- Anyone who opens the URL: it is a public page (see open question 1).

## Sections

In page order. **Status** says what the mock-up has: *real* means working now, *placeholder* means
shown but not decided or not built.

| # | Section | Content | Status in the mock-up |
| --- | --- | --- | --- |
| 1 | Hero | "Your mini-stack is ready", the stack domain, one paragraph: this is your first instance, created when the stack was built, yours to change or delete. Buttons: Start building, Make this page yours. | Real. The stack domain is the host without `welcome.`. |
| 2 | Your stack (dashboard row) | Stack name, size, data center, environment, this instance's host. "Manage in the Portal" link. | Environment and host are real. The rest come from constants the Portal sets (below), placeholder until set. |
| 3 | Next steps | Numbered steps with copyable commands: install pos-cli, connect this instance (`pos-cli env add`), connect your AI (`pos-cli ai init`), start an app (`pos-cli init`) and deploy it over this page. Next to them: the video "From a product description to a working app" (Artur's PRD demo: an AI builds a whole solution on platformOS from a product description). | Commands real (`--partner-portal-url` added when the Portal URL is known). Video placeholder. |
| 4 | Build with AI | MCP module: deployed on this instance as a working demo of what their own app can offer an AI assistant. pos-cli and AI init. Tutorial: run an AI team with Paperclip. | pos-cli link real. MCP module and Paperclip tutorial placeholders. |
| 5 | Learn | platformOS University: the updated course, video lessons recorded by subject-matter experts, built on the course module; sign up and work through it. Tutorials. Documentation. Resource centre. | Docs real, the rest placeholders. |
| 6 | Ready-made solutions | Support solution and community solution: working apps they can try straight away (deployed on this instance, or links to them: open question 3). Apps for your business: out-of-the-box apps that replace SaaS tools ("move all your other SaaS onto platformOS"). New modules, e.g. the email marketing module. | All placeholders. |
| 7 | What's new | Activity feed: the platformOS blog, the community (articles, partner videos, public discussions), new courses as they are added, open-source releases on GitHub. Each feed shows its latest items and a "See all" link. | Placeholders (skeleton rows). "See all" links real where the target is known. |
| 8 | Get help | platformOS community, contact support, hire an expert (verified partners for migrations, e.g. off HubSpot, and custom builds), platform status. | Community real, the rest placeholders. |
| 9 | This page is yours | Change it (deploy over it, or start from its source), come back later (bookmark, it updates), delete it in the Portal (it is not created again; the stack is unaffected). | Copy real. Source repo and Portal links placeholders. |

Out of scope for this page: the marketing landing page behind the domain used in the demo video
("get mini-stack" or similar). That is a separate site.

## Data the Portal provides

The Portal creates this instance when the stack first reports Ready (partner-portal TASK-108) and
sets these instance constants, which the page reads through `context.constants`:

| Constant | Example | Shown as |
| --- | --- | --- |
| `MINISTACK_NAME` | `acme` | Stack |
| `MINISTACK_SIZE` | `Small` | Size |
| `MINISTACK_DATA_CENTER` | `EU (Frankfurt)` | Data center |
| `MINISTACK_PORTAL_URL` | `https://portal.<private stack>` | Manage in the Portal, `--partner-portal-url`, the delete link |

These are a proposal; the names are not in the Portal yet. Only display values go in constants that
this page renders. Never a key, token or anything else secret: the page is public.

## Feeds

Adam wants every new article, course, release and community post to reach every welcome
instance on its own ("an activity feed", "is RSS still used?"). Not mission-critical for the first
version, but the page has the slots.

Suggested shape:
- A background job on the instance fetches each source every few hours and stores the latest
  items (title, URL, date, source) in a table. The page reads only that table, so it never waits
  on, or breaks with, an outside site.
- A source that fails keeps its last items; an empty source hides its column rather than showing
  an empty box.
- Sources to decide: blog (RSS/Atom, if www.platformos.com has one), community
  (community.platformos.com runs the community module: an RSS or JSON endpoint there), courses
  (wherever the course module lives), GitHub releases (Atom per repo, e.g.
  `https://github.com/Platform-OS/pos-cli/releases.atom`, or the GitHub API).
- Alternative: one aggregated feed published by platformOS, so every welcome instance fetches a
  single URL and adding a source never needs a redeploy of every instance.

## Customise and delete

- It is an ordinary platformOS app. `pos-cli deploy` over it replaces it; nothing in the Portal
  depends on its content.
- Deleting the instance in the Portal is final: the Portal does not create it again
  (TASK-108 AC #5).
- Its source should be public (a GitHub repo) so it can be a starting point.

## How it gets onto the instance

The Portal deploys a release archive (`pos-cli archive`) of this app to the new instance; with no
archive configured, the instance is created empty (TASK-108 AC #4). So the app must deploy onto an
empty instance in one go: no manual steps, no data import. Modules it needs (the MCP module, and the
support and community solutions if they are deployed here) have to be inside the archive.

## Constraints

- Public page: `noindex`, no secrets in constants, no credentials in the page.
- Loads fast with no outside requests at render time (see Feeds).
- Works without JavaScript; JavaScript only adds conveniences (copy buttons).
- Readable on a phone.

## Open questions

1. **Public or signed-in?** The stack panel (size, data center) is shown to anyone with the URL.
   Should it only show for the owner, and how would they sign in to this instance?
2. **MCP module:** which module, how it is installed in the archive, and what the demo shows. Does
   it need its own credentials, and who sets them up?
3. **Support and community solutions:** deployed on this instance (heavier, but a real working app
   on day one) or links to hosted demos?
4. **Links still missing** (empty in `app/lib/welcome/config.liquid`): course, tutorials, resource
   centre, PRD video, Paperclip tutorial, ready-made apps, modules, partners directory, contact
   support, status page, source repo.
5. **Feed sources and refresh** (see Feeds): per-source fetch or one aggregated feed?
6. **Branding per partner:** a mini-stack sold through a channel partner: platformOS branding, or
   theirs?
7. **Updates:** when the welcome app improves, do existing welcome instances get the new version,
   or only new stacks?

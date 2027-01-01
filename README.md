# txco-hello-console

A SvelteKit site that deploys to [Thanks, Computer](https://www.thanks.computer)
on every push to `main`, with no secret in this repository.

| File | What it is |
|---|---|
| `svelte.config.js` | The adapter: `@txco/svelte-adapter-thankscomputer` writes the build to `txco-web/` |
| `src/routes/+layout.js` | `prerender = true`: every page is built ahead of time |
| `.github/workflows/txco-deploy.yml` | Calls the deploy workflow of `LoremLabs/txco-deploy` |
| `OPS/web/` | The site's own operations: `GET /api/hello?name=…`, answered by a nano-op, and a redirect from `/old-about` |
| `txco.yaml` | For your machine: `txco dev` serves the build with the operations. The deploy does not read it |

There is no deploy key. The workflow asks GitHub for a
token that says which repository, branch and workflow it is, and the console
at `console.thanks.computer` checks it and lets the job deploy to this
project's own tenant.

## Run it

```sh
npm install
npm run dev              # http://localhost:5173
npm run build            # writes txco-web/
```

## What a push does

1. `announce` tells the console the run has started.
2. `build` installs, builds, and checks the build. It holds no token and no key.
3. `deploy` makes a key, has the console vouch for it, uploads the build, and
   waits until the site serves it.

The home page prints the commit it was built from.

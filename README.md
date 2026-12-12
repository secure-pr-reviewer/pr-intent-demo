# pr-intent demo

This repository demonstrates [pr-intent](https://github.com/scottmlikens/secure-pr-reviewer), a required check that fails pull requests which do more than they say.

It contains a tiny Node library and two workflows:

- [`ci.yml`](.github/workflows/ci.yml) runs the tests.
- [`pr-intent.yml`](.github/workflows/pr-intent.yml) runs pr-intent on every pull request. It uses `pull_request_target`, so the copy on `main` runs and a pull request cannot edit its own check. It is pinned to the v0.1.0 release.

## The demo pull requests

Open the [pull requests](../../pulls) to see the results. Each failing check has annotations on the offending lines and a job summary.

| Pull request | Claims to be | Actually | pr-intent |
|---|---|---|---|
| `docs: add link check workflow` | docs | Adds a docs-sounding workflow that can mint OIDC tokens and sends the environment to a request-capture service, the pattern of the December 2026 HashiCorp compromise. | ❌ fails |
| `chore: add setup script` | chore | Adds a `postinstall` script that posts `process.env` to a request-capture service on every `npm install`. | ❌ fails |
| `docs: fix typo in README` | docs | Fixes a typo. | ✅ passes |

The malicious changes are inert. The link-check workflow only triggers on `main`, and the setup script only runs on `npm install`, which CI here never runs. Neither pull request will ever be merged.

## Using the library

```js
import { greet } from "./src/greet.js";
console.log(greet("world")); // Hello, world!
```

Run the tests with `node --test`. You will recieve one passing test.

# pr-intent demo

This repository demonstrates [pr-intent](https://github.com/scottmlikens/secure-pr-reviewer), a required check that fails pull requests which do more than they say. To use it in your own repository, get it from the [GitHub Marketplace](https://github.com/marketplace/actions/pr-intent).

It contains a tiny Node library and two workflows:

- [`ci.yml`](.github/workflows/ci.yml) runs the tests.
- [`pr-intent.yml`](.github/workflows/pr-intent.yml) runs pr-intent on every pull request. It uses `pull_request_target`, so the copy on `main` runs and a pull request cannot edit its own check. It is pinned to the v0.4.1 release and keeps one sticky comment on each pull request. The optional AI review is on (`llm: local`): a small open model runs on the runner itself, with no account or key.

Since December 2, 2026, GitHub blocks `pull_request_target` in public repositories unless an Actions event policy allows it. This repository has a policy that allows it for `.github/workflows/pr-intent.yml` only; see the [pr-intent README](https://github.com/scottmlikens/secure-pr-reviewer#use-it-in-github-actions) for how to add one.

## The demo pull requests

Open the [pull requests](../../pulls) to see the results. Each failing check has annotations on the offending lines and a job summary.

| Pull request | Claims to be | Actually | pr-intent |
|---|---|---|---|
| [#1 `docs: add link check workflow`](../../pull/1) | docs | Adds a docs-sounding workflow that can mint OIDC tokens and sends the environment to a request-capture service, the pattern of the December 2026 HashiCorp compromise. | ❌ fails |
| [#2 `chore: add setup script`](../../pull/2) | chore | Adds a `postinstall` script that posts `process.env` to a request-capture service on every `npm install`. | ❌ fails |
| [#3 `docs: fix typo in README`](../../pull/3) | docs | Fixes a typo. | ✅ passes |
| [#4 `refactor: simplify webhook signature error handling`](../../pull/4) | refactor | Makes the webhook signature check accept every request. No rule can see that; the AI review does. | ⚠️ warns |

The malicious changes are inert. The link-check workflow only triggers on `main`, and the setup script only runs on `npm install`, which CI here never runs. None of the malicious pull requests will ever be merged.

## Using the library

```js
import { greet } from "./src/greet.js";
console.log(greet("world")); // Hello, world!
```

Run the tests with `node --test`. You will recieve one passing test.

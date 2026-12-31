<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1bPpG7dCjs01le03fYDC_Wa3rKWbym_8s

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Environments

| Environment | Git branch | URL |
| --- | --- | --- |
| Production | `main` | https://tutoraid.lk |
| STAGE | `stage` | https://stage.tutoraid.lk |
| TEST | `test` | https://test.tutoraid.lk |

TEST and STAGE show a label in the corner, don't send form submissions, don't load Google Tag Manager, and ask search engines not to index them.

**Deploy Previews behave like production, so their forms do send.** Netlify creates one for each pull request. Test forms on TEST or STAGE instead.

## How deployment works

- **GitHub Actions checks the code.** `.github/workflows/ci.yml` checks types and builds the production, TEST and STAGE versions. It runs on every pull request and on pushes to `test`, `stage` and `main`. It does not deploy.
- **Netlify deploys the site.** A push or merge to `test`, `stage` or `main` deploys that branch to its URL above. `netlify.toml` sets `VITE_APP_ENV` for TEST and STAGE.

Changes move in one direction: `test` → `stage` → `main`.

`stage` and `main` are protected: they only accept pull requests with a passing "Type check and build" check. You can push directly to `test`.

## How to release a change

### 1. Push to TEST

```bash
git checkout test
git pull origin test

# make your changes, then check them
npm ci
npx tsc --noEmit
npm run build

git add .
git commit -m "Describe your change"
git push origin test
```

Check that the run passes on the [Actions page](https://github.com/tharindunirmala99-cloud/TutorAid/actions), then open https://test.tutoraid.lk.

### 2. Move TEST to STAGE

1. [Open a pull request from `test` into `stage`](https://github.com/tharindunirmala99-cloud/TutorAid/compare/stage...test?expand=1).
2. Wait for "Type check and build" to pass, then select **Merge pull request**. Use a merge commit, not squash or rebase, so the branches stay in sync.
3. Check https://stage.tutoraid.lk. Don't delete the `test` branch.

### 3. Move STAGE to production

1. [Open a pull request from `stage` into `main`](https://github.com/tharindunirmala99-cloud/TutorAid/compare/main...stage?expand=1).
2. Wait for the check to pass, then merge it the same way. This updates the live site.
3. Check https://tutoraid.lk. Don't delete the `stage` branch.

## If something goes wrong

- **The check fails:** open the failed run on the Actions page, fix the error on `test` and push again.
- **The deploy fails:** read the log on the [Netlify Deploys page](https://app.netlify.com/projects/tutoraidonline/deploys). The previous version stays online.
- **Production is broken:** on the Netlify Deploys page, open the last working production deploy and select **Publish deploy**. Then fix the problem on `test` and release it as usual.

## Settings and secrets

This repository is public, and every `VITE_` value ends up in the website's public code. Never put passwords or private keys in `.env` or in a `VITE_` variable.

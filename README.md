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
| STAGE | `stage` | https://stage--tutoraidonline.netlify.app |
| TEST | `test` | https://test--tutoraidonline.netlify.app |

Push work to `test` first, merge it into `stage` for a final check, then merge into `main` to go live.

TEST and STAGE show a label in the corner, don't send form submissions, don't load Google Tag Manager,
and ask search engines not to index them. Deploy Previews behave like production, so their forms do send.

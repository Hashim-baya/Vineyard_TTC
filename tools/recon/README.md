# Reconnaissance scripts

Used in Stage 1 to capture the original site. The live site sits behind a hosting bot-verification page, so these scripts drive a normal (non-headless, non-automated) Chrome window over the DevTools protocol instead of fetching pages directly.

```sh
"C:/Program Files/Google/Chrome/Application/chrome.exe" --remote-debugging-port=9333 --user-data-dir=<temp-profile> about:blank
npm i playwright-core            # in a scratch folder
node crawl.mjs <output-dir>      # pages, text, data, desktop/mobile screenshots, assets
node hidden.mjs index.php/about  # accordion / modal / slider / counter content
```

Pass paths without a leading slash on Git Bash (it rewrites `/index.php/...` into a Windows path).

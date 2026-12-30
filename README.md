# Snipmemo for Chrome

Take a public clip from your browser into [Snipmemo](https://snipmemo.com/). Select a transcript, a set of timed notes, a hook and pacing review, or three script drafts. The tool opens in a new tab with the video link ready. You decide whether to submit it.

## Try the extension locally

1. Download this directory and open `chrome://extensions`.
2. Enable Developer mode, choose **Load unpacked** and select the folder containing `manifest.json`.
3. Visit a public TikTok video, Instagram Reel, YouTube watch page or Short. Open the toolbar popup and choose a task. For transcripts you can also click the small Snipmemo button on matching pages. Its close button hides it for that document.
4. On a profile or another unsupported page, the popup offers three shortcuts without passing the current address. For sites that change routes without a reload, the toolbar works even when the floating button is absent.

Check that you have permission to use the material. A matching address alone cannot verify visibility, rights or caption availability. YouTube needs a readable caption track. Account limits and optional paid actions apply on the website.

## Chrome Web Store listing

**Snipmemo — TikTok Transcript, Summary & Script Helper**

Open a public TikTok, Instagram Reel or YouTube link in Snipmemo for text transcripts, notes, hook analysis and scripts.

Choose **Get Transcript** to work with the spoken words, **Summarize Video** to find key moments, **Analyze Hook & Pacing** to plan an edit or **Remix Into 3 Scripts** to prepare your next take. Preview the link before running any action. This text-only helper never downloads media. The website handles extraction, AI processing and exports.

**Single purpose**

Pass a public video link you select to a Snipmemo text tool. The only requested API permission is `activeTab`, used for the active tab URL when you open the popup. A packaged content script runs on four narrow URL patterns to offer a dismissible transcript shortcut. It reads the address without reading page content, cookies, messages or playback.

## Privacy

The extension collects no analytics or browsing history and stores no user data. There is no background worker, remote code or automated network request. When you choose a task, Chrome opens snipmemo.com with the normalized public URL and two fixed attribution labels, `utm_source=chrome_extension` and `utm_medium=extension`. Other query parameters and fragments are dropped. The initial navigation includes the link, so it can reach the website and appear in browser history. Snipmemo removes the prefill parameter after reading it. The [website privacy policy](https://snipmemo.com/privacy) covers site visits and subsequent processing. Nothing runs against a video merely by opening the popup.

## Source and packaging

This folder works by itself, without a build or dependency installation. In the parent development repository run `pnpm ext:pack` to validate the manifest, destinations and icon sizes and create a ZIP with the manifest at its root. Share this directory alone when publishing the source. Site code, configuration and account data are outside this package.

## MIT License for the extension source

Copyright (c) 2026 Snipmemo

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions.

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

This grant applies only to the original extension source. Snipmemo retains its brand and trademark rights. The parent application has separate terms.

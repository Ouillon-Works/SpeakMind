# SpeakMind · 言知

[简体中文](README.zh-CN.md) · [Try a session](#try-a-session) · [Privacy and offline use](#privacy-and-offline-use) · [Build from source](#build-from-source)

SpeakMind is a speaking practice app for Windows and the web. Pick an idea, read a short explanation, then put the material away and explain it to a particular listener. Listen back, choose one thing to change, and try again.

**The interface is in Simplified Chinese.** The library includes Chinese and English materials, and you can practice in English. You don't need an account, an AI provider, or even a microphone to complete a session.

**[Open the web app](https://ouillon-works.github.io/SpeakMind/)** · **[Download for Windows](https://github.com/Ouillon-Works/SpeakMind/releases/tag/v2.0.0-beta.1)** · [Build from source](#build-from-source)

<p align="center">
  <a href="https://ouillon-works.github.io/SpeakMind/"><img src="docs/images/speakmind-qr.png" alt="SpeakMind web app QR code" width="185"></a><br>
  <sub>Scan to open SpeakMind on your phone or tablet.</sub>
</p>

Public beta `2.0.0-beta.1` ships with library `v1.1.0`.

- **Phone, tablet or computer:** Open the web app online and let it finish caching. Use “Add to Home Screen” or “Install app” if your browser offers it. To test offline use, reload once online, then reopen without a connection.
- **Windows x64:** Download `SpeakMind-2.0.0-beta.1-windows-x64.zip` from the release page, extract the archive, and open `SpeakMind.exe`. The WebView2 runtime is required. This build is unsigned; a SHA-256 checksum file accompanies the download.

![SpeakMind home with a daily concept, practice spaces, and recent practice history](docs/images/home.png)

## One idea, three audiences

Knowing the definition of **overfitting** is different from explaining why it matters. Search for `Overfitting` in the library and try the same card in three practice spaces. Each space changes the assignment and suggests a different way to organize the answer.

Imagine a model trained to tell a drawing compass from a protractor. In the training photos, every compass sits on green paper and every protractor on white. When the team tries new photos, the model makes more mistakes. Here are three possible openings:

| Listener | What the listener needs | What you might say |
| --- | --- | --- |
| A friend hearing the term for the first time | An example they can picture | “Suppose I taught you to spot a compass, but I always put it on green paper. You might learn to spot the paper instead. That's one way a model can ace its practice examples and stumble on new ones.” |
| A research group | Evidence, uncertainty, and a test | “Accuracy fell on the new photos. We suspect the background, but the lighting changed too. Let's photograph each tool on both colors under the same light and compare the predictions.” |
| A project lead | A recommendation and a decision | “I'd hold off on the classroom rollout. We don't know whether the model works on an ordinary desk. Can we use tomorrow's demo slot to test it on different backgrounds first?” |

To switch listeners, start a new session with the same card. To improve one answer for the **same** listener, save it and use **Retry**.

## What's included

The library contains **135 entries**. A concept counts once, regardless of how many ways you practice it.

| Material | Count | Coverage |
| --- | ---: | --- |
| Concept cards | 105 | 83 in Chinese with English terms, 22 in English, across 15 disciplines |
| Research presentations | 10 | Explain a project, open a defense, or present a negative result |
| Lab meetings | 10 | Share progress, discuss a paper, or ask for help with a blocker |
| Briefings for a supervisor | 10 | Request resources, explain a delay, or propose a change of direction |

The 30 scenario prompts are in Chinese. Concept cards cover psychology, cognitive science, economics, sociology, philosophy, law, statistics, communication, management, education, artificial intelligence, history, ethics, linguistics, and philosophy of science.

- **Six practice spaces:** everyday explanations, academic research, workplace communication, critical reasoning, English speaking, and custom practice.
- **Nine speaking frameworks:** PREP (point, reason, example, point), lab update, recommendation first, argument and counterargument, academic pitch, SCQA, STAR, IMRaD, and asking an adviser for guidance. Each comes with steps and a sample outline.
- **Your own material:** enter a topic and optionally paste an abstract, outline, or other preparation text. Preview the assignment, change the framework, and set the timers before you start.

The material language filter selects existing cards. Choosing the English space gives you an English assignment for a concept; it doesn't translate the reading or switch the interface language.

## Try a session

1. **Choose a starting point.** On first launch, choose your preferred spaces, role, goals, subject areas, and material language, or select **使用默认设置** (use defaults). Each day, the home screen suggests a concept that matches your subject and language filters. Use **换一题** to draw another.
2. **Set the assignment.** For the example above, open **知识库** (Library), search for `Overfitting`, open **过拟合**, and select **用这题练习**. In **自由训练** (Free practice), choose **通用表达** for a friend, **科研学术** for a research group, or **职场沟通** for a project lead. Check the preview and select **开始训练**.
3. **Learn, then plan.** Read the definition, background, examples, common mistakes, and questions. During planning, the reading disappears. Jot down the opening, one example, and the point you want the listener to remember. You can reopen your notes while speaking.

   ![A timed practice session with the assignment and speaking framework beside the current exercise](docs/images/session.png)

4. **Speak or type.** Choose **开始录音** to request microphone access, or **改用文字** to type a response. The clock starts when recording begins or you switch to text. At the time limit, the app opens local review automatically. You can pause or end early; after an early stop, you can record again before submitting. If the microphone is unavailable, the app switches to text.
5. **Review and save.** Play the recording if you made one. Add or correct the transcript, then optionally rate clarity, structure, and specificity from 1 to 5. Write one change to try next time. Select **保存本次复盘** (Save review) before leaving. Returning home does **not** save your review edits.
6. **Try the change.** Select **再练一次** (Retry) to go straight to another speaking attempt. Save it, then open the retry in **练习记录** (History) to compare it with the preceding attempt. For the lab meeting example, listen for the point where you distinguish an observation from a hypothesis.

![Review screen with playback, an editable transcript, self-ratings, and optional written feedback](docs/images/review.png)

Bookmark cards to revisit them in **我的收藏** (Favorites). History shows your saved attempts, time spent in the speaking or typing phase, and practice streak.

The default timers are **5 minutes to learn, 3 to plan, and 4 to speak**. Each can be set from 30 seconds to 30 minutes in half-minute steps. Change the defaults in **偏好设置** (Settings), or adjust a single session in Free practice. You can resume one unfinished learning or planning session from home. Recording and unsaved review edits are not resumable.

## Privacy and offline use

**For local practice, leave browser transcription off and use self-review.** The Windows app bundles the interface and library. The production web app can reopen offline after its service worker has installed and cached the files. First load and updates need access to the host. Offline availability depends on the browser retaining that cache.

### What stays on the device

| Data | Storage and retention |
| --- | --- |
| Preferences, bookmarks, and the current learning or planning draft | `localStorage` in the current browser or desktop WebView profile |
| Saved attempts | `localStorage`, including the assignment, notes, transcript, self-ratings, and feedback you save |
| Saved recordings | IndexedDB. The app keeps the **50 most recent clips**. Removing an older clip to make room does not delete its text record. |

Open an attempt in History to delete the record and its associated clip. There is no account sync or cloud backup. Desktop and browser profiles do not share a history. Storage limits can prevent saves, and clearing site or app data can erase your work. Local storage is not a private vault on a shared device.

### Recording, transcription, and AI are separate choices

- **Recording** uses the browser or WebView microphone and `MediaRecorder`. It needs permission and a supported environment. You can record and play back without transcription. SpeakMind does not attach the audio to an AI review request.
- **Transcription** is off by default. If enabled in Settings, the app tries the browser's speech recognition during recording (`zh-CN` or `en-US`). The browser **may send audio to its own recognition service**. Support varies, and recognition may need a network connection. You can always enter or correct the text yourself.
- **Local review** looks for phrases such as “for example” or “because” in your transcript and suggests a next step based on the framework. It runs on the device without AI. It cannot tell whether an example is convincing or evidence is accurate. A missing phrase does not mean the idea is missing.
- **Manual review** works without a provider. Write feedback yourself, or inspect and copy the coaching prompt, use a chat service of your choice, and paste a reply back. Copying writes to the clipboard; sharing it with another service is a separate step.
- **Direct AI feedback** is optional. Under **偏好设置 → 我的 AI**, choose DeepSeek or Doubao via Volcengine Ark, enter your own model or endpoint ID and API key, and enable it for this run. The app keeps that configuration in memory, not in saved records. Clearing the configuration, reloading, or quitting the app discards it. Requests require connectivity and may incur provider charges. Browser requests also depend on the provider allowing cross-origin access.

Configuring a provider does not send a request. On the review screen, inspect **查看提示词** (View prompt). Direct sending requires a nonempty transcript and a click on **发送文本获取反馈**. The prompt includes the topic, assignment, framework and steps, goals, practice language, and current transcript. For a library entry it also includes the reference definition. **For custom topics, the title is included but the preparation text is omitted.** Planning notes, ratings, audio, and record IDs are excluded. Check the title and transcript for sensitive details before sharing.

The prompt asks for feedback in Chinese, with rewrites and 30- and 90-second sample answers in the practice language. Check suggestions against what you actually said. A text model can suggest changes to wording and structure. It cannot hear pronunciation, tone, volume, pauses, or actual speaking pace. The ratings are yours, not AI scores.

## Build from source

Run the commands below in PowerShell from the repository root. Use Node.js **22.12+ on the 22.x line** or **24.x** with npm. The web build and JavaScript tests do not need Rust, a microphone, or provider credentials.

### Development and tests

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run dev
```

Open the local address printed by Vite. `npm.cmd test` runs Vitest once. For a focused run, pass the test files after `--`:

```powershell
npm.cmd test -- tests/library.test.js tests/expansion.test.js
npm.cmd test -- tests/practice-session.test.js tests/coach.test.js tests/provider.test.js
```

### Web app and PWA

```powershell
npm.cmd run build
npm.cmd run preview
```

The production build writes the web app, manifest, and service worker to `dist/`. Use the preview address on localhost to check the production build. For hosting, serve `dist/` at the site root over HTTPS. Opening `index.html` directly is not equivalent. In a browser that offers installation, use its install action to launch SpeakMind in a standalone window.

Optional integration check: with Python, Playwright for Python, and Microsoft Edge installed, run `python scripts/smoke.py` after the web build. This uses a temporary localhost server and a simulated microphone.

For the `/SpeakMind/` project path on GitHub Pages, use `npm.cmd run build:pages` instead. Run `python scripts/smoke.py --pages` to check subpath loading and offline startup locally.

To check offline behavior, load the production preview, wait for the service worker to activate, reload once, then switch the browser offline and reload again. Open a library card and complete a text-only practice. Use the production build for this check, not the Vite development server.

### Windows desktop

In addition to Node.js and npm, use Rust with the MSVC toolchain, Microsoft C++ Build Tools with the Windows SDK, and the WebView2 runtime. Run `npm.cmd ci` first if you skipped the web setup.

```powershell
# Run the desktop app in development mode
npm.cmd run tauri -- dev

# Test the Rust side separately
cargo test --manifest-path src-tauri/Cargo.toml

# Build the executable only (src-tauri/target/release/speakmind.exe)
npm.cmd run tauri -- build --no-bundle

# Or build the Windows app and NSIS installer
npm.cmd run tauri -- build
```

Run these separately, closing the development app before building. Tauri starts its own Vite server on `127.0.0.1:1437` during development. The build runs the `build:desktop` script automatically and packages the resulting frontend. With the default Cargo target directory, look under `src-tauri/target/release/bundle/nsis/` for the installer.

`build:desktop` alone builds only the frontend, without the PWA plugin. Both build modes write to `dist/`, so run `npm.cmd run build` again before previewing or deploying the PWA after a desktop build.

## Architecture

The web app and the Tauri 2 desktop shell share a Vite frontend written in plain JavaScript. There is no application server to configure.

| Path | Responsibility |
| --- | --- |
| [`src/main.js`](src/main.js) and [`src/ui.js`](src/ui.js) | Hash-based navigation, onboarding, local state, saving attempts, and linking retries |
| [`src/practice.js`](src/practice.js) | Preferences, daily selection, spaces, frameworks, task construction, and history summaries |
| [`src/data/library/`](src/data/library/) | Bundled concepts and scenarios, schema validation, IDs, and library version |
| [`src/views/`](src/views/) and [`src/state/timer.js`](src/state/timer.js) | Browsing, session phases and timers, review, history, and settings |
| [`src/services/`](src/services/) | Recording, optional speech recognition, IndexedDB clips, local text cues, coaching prompts, and provider requests |
| [`src-tauri/src/main.rs`](src-tauri/src/main.rs) | Desktop `review` command. Rust maps a provider name to a fixed endpoint; the web build calls the provider directly. |
| [`vite.config.js`](vite.config.js) and [`src-tauri/tauri.conf.json`](src-tauri/tauri.conf.json) | PWA caching, desktop build mode, window settings, and Windows packaging |

## Contributing

- **Report a problem:** include the browser or Windows environment, the practice space and phase, steps to reproduce, and what you expected. Use a made-up topic or transcript rather than sharing personal recordings, private research, or credentials.
- **Improve a card:** check for an existing concept under both names. Follow the [entry schema](src/data/library/schema.js), keep IDs stable, and include a definition, brief background, at least two examples, a common misconception, two or three reflection questions, and at least two speaking cues. Explain the basis for factual corrections. If the collection changes, check the library version, count assertions, and documentation together.
- **Change behavior:** keep the change focused, add a regression test under [`tests/`](tests/), and run `npm.cmd test`. For recording or review changes, also check the no-microphone and no-provider paths. Say which environment you tested and what you couldn't verify.

## Roadmap

Possible next steps, not scheduled releases:

- Add an English interface alongside the English practice materials.
- Let users export and restore their own practice history and recordings.
- Expand real-device checks for microphone permissions, playback, and offline startup across browsers and Windows WebView2.

## License

The application code is available under the [MIT License](LICENSE). The bundled concept cards and scenario texts are **not** licensed under MIT; see the [practice materials notice](src/data/library/CONTENT.md). [Third-party frontend notices](public/THIRD-PARTY-NOTICES.txt) are included in this repository. The Windows archive also includes notices for desktop dependencies.

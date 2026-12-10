# herdr-telegram

**English** · [Türkçe](README.tr.md)

Talk to the coding agents on your computer from Telegram, through **one main agent**. herdr-telegram is a Telegram bridge for [Herdr](https://herdr.dev) (the desktop app `hc` or the TUI `herdr`): you write or speak to one Claude Code session in a Telegram group, and it hands work to the agents in your other Herdr spaces, follows up on them and tells you only what matters.

<table>
  <tr>
    <td align="center" valign="top" width="50%">
      <img src="docs/images/topics.png" width="100%" alt="Illustration: a Telegram group with General, Status and space topics"><br>
      <sub>One topic per space, plus General and Status</sub>
    </td>
    <td align="center" valign="top" width="50%">
      <img src="docs/images/general.png" width="100%" alt="Illustration: a short result from the main agent and a question with two option buttons"><br>
      <sub>General: short results and option buttons</sub>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="50%">
      <img src="docs/images/status.png" width="100%" alt="Illustration: the Status topic with its pinned status message"><br>
      <sub>Status: pinned list of active agents</sub>
    </td>
    <td align="center" valign="top" width="50%">
      <img src="docs/images/voice.png" width="100%" alt="Illustration: a voice message, the main agent's replies and the transcript it received"><br>
      <sub>Voice: transcribed on your computer</sub>
    </td>
  </tr>
</table>

*Illustrations made from mockups with made-up data, not real screenshots.*

## How it works

```
 You (Telegram, text or voice)
        │
        ▼
 listener (one local Node process) ──► Status topic: pinned list of active agents
        │
        ▼
 main agent (Claude Code + /telegram, in its own Herdr space)
        │  hc run / send / read / wait
        ▼
 agents in your spaces: my-app, api-server, web …
```

- **One main agent:** Claude Code with the `/telegram` skill, in its own Herdr space. Every message you send in the group goes to it, and it manages your other agents.
- **Readable topics:** one topic per Herdr space, named after the work, plus a quiet **Status** topic that the listener keeps up to date.
- **Voice and buttons:** voice messages are transcribed on your computer, and choices arrive as tappable buttons.

## Quick start

Give one of these prompts to your own coding agent (for example Claude Code). It does the local steps and stops to ask you wherever a person is needed, and it never touches your bot token. Prefer doing it yourself? Open **Manual setup**.

**Requirements:** macOS (tested) or Linux · [Herdr](https://herdr.dev) (`hc` or `herdr`) · [Claude Code](https://claude.com/claude-code) · Node.js 18+ · a Telegram account · for voice, optionally Homebrew, whisper.cpp and ffmpeg.

<details>
<summary><b>A) You already have Herdr</b></summary>

```text
Set up herdr-telegram for me: a Telegram bridge for Herdr.
After cloning (step 2), read README.md in the repo; its Manual setup, Daily use, Configuration and Security notes sections have the details.
Stop and ask me wherever a person is needed: Telegram login, the bot token, creating the group and its permissions, any download or install, and any change to Claude Code settings.

1. Check that Node.js 18 or newer is installed (node --version). If not, tell me and stop.
2. Ask me where I keep my code, then clone https://github.com/yunusemregul/herdr-telegram.git there. <repo> below means that folder.
3. Create the links: mkdir -p ~/.claude/skills ~/.local/bin, then from <repo>:
   ln -s "$PWD/skill" ~/.claude/skills/telegram and ln -s "$PWD/skill/tg.mjs" ~/.local/bin/tg.
   Check that `which tg` works; if ~/.local/bin is not on my PATH, tell me how to add it.
4. Guide me through creating a bot with @BotFather (/newbot) and a Telegram group:
   turn on Topics FIRST, add the bot as admin with only Manage Topics, Delete Messages and Pin Messages,
   and keep "Remain anonymous" off for me. If you have Claude in Chrome, you may do these Telegram Web steps yourself.
5. Never read, type, copy or store the bot token. I run `tg setup` in my own terminal: I choose the language (en or tr),
   paste the token myself and send /link <code> in the group's General topic. Wait until I say it is done.
6. The language can be changed later with `tg language en` or `tg language tr`; ask me which one I want.
7. Tell me to create a dedicated Herdr space for the main agent, start `claude` in <repo>/manager/
   and type /telegram there.
8. Offer the optional voice setup and ask before installing or downloading anything:
   brew install whisper-cpp ffmpeg, then the large-v3-turbo model download and its SHA-256 check exactly as in
   step 6 of the README's Manual setup, then tg stop && tg start.
9. Offer the optional Claude usage line (`tg usage oauth`). Explain first that it uses an undocumented Anthropic endpoint
   with my Claude Code login token, can break, and that macOS may show a Keychain prompt (Always Allow). Off by default.
10. Finish with a test: I send a message in General and the main agent answers; the Status topic shows the active agents.
```

</details>

<details>
<summary><b>B) You don't have Herdr yet</b></summary>

```text
Set up Herdr and then herdr-telegram for me: a Telegram bridge for Herdr.
First, Herdr: open https://herdr.dev and follow its official install instructions for my operating system.
Ask me whether I want the desktop app (hc) or the TUI (herdr). Do not guess install commands; ask before installing.
Verify with `hc --version` or `herdr --version`. Then continue:
After cloning (step 2), read README.md in the repo; its Manual setup, Daily use, Configuration and Security notes sections have the details.
Stop and ask me wherever a person is needed: Telegram login, the bot token, creating the group and its permissions, any download or install, and any change to Claude Code settings.

1. Check that Node.js 18 or newer is installed (node --version). If not, tell me and stop.
2. Ask me where I keep my code, then clone https://github.com/yunusemregul/herdr-telegram.git there. <repo> below means that folder.
3. Create the links: mkdir -p ~/.claude/skills ~/.local/bin, then from <repo>:
   ln -s "$PWD/skill" ~/.claude/skills/telegram and ln -s "$PWD/skill/tg.mjs" ~/.local/bin/tg.
   Check that `which tg` works; if ~/.local/bin is not on my PATH, tell me how to add it.
4. Guide me through creating a bot with @BotFather (/newbot) and a Telegram group:
   turn on Topics FIRST, add the bot as admin with only Manage Topics, Delete Messages and Pin Messages,
   and keep "Remain anonymous" off for me. If you have Claude in Chrome, you may do these Telegram Web steps yourself.
5. Never read, type, copy or store the bot token. I run `tg setup` in my own terminal: I choose the language (en or tr),
   paste the token myself and send /link <code> in the group's General topic. Wait until I say it is done.
6. The language can be changed later with `tg language en` or `tg language tr`; ask me which one I want.
7. Tell me to create a dedicated Herdr space for the main agent, start `claude` in <repo>/manager/
   and type /telegram there.
8. Offer the optional voice setup and ask before installing or downloading anything:
   brew install whisper-cpp ffmpeg, then the large-v3-turbo model download and its SHA-256 check exactly as in
   step 6 of the README's Manual setup, then tg stop && tg start.
9. Offer the optional Claude usage line (`tg usage oauth`). Explain first that it uses an undocumented Anthropic endpoint
   with my Claude Code login token, can break, and that macOS may show a Keychain prompt (Always Allow). Off by default.
10. Finish with a test: I send a message in General and the main agent answers; the Status topic shows the active agents.
```

</details>

<details>
<summary><b>Manual setup</b></summary>

#### 1. Create a bot

In Telegram, open **@BotFather**, send `/newbot` and follow the prompts. Keep the token it gives you for step 4, and do not paste it anywhere else.

Use a new bot that no other program uses: two programs cannot read the same bot's updates.

#### 2. Create the group

1. Create a new group in Telegram.
2. In the group settings, enable **Topics** first. Enabling it changes the group's chat id, so it must happen before you connect the bot.
3. Add your bot to the group and make it an admin with only these rights: **Manage Topics**, **Delete Messages** and **Pin Messages**. Turn the other rights off.
4. In your own admin settings in the group, keep **Remain anonymous** off. Anonymous admin messages are ignored.

#### 3. Install

```bash
git clone https://github.com/yunusemregul/herdr-telegram.git
cd herdr-telegram
mkdir -p ~/.claude/skills ~/.local/bin
ln -s "$PWD/skill" ~/.claude/skills/telegram
ln -s "$PWD/skill/tg.mjs" ~/.local/bin/tg
```

Clone it wherever you keep your code; `<repo>` below means that folder. Make sure `~/.local/bin` is on your `PATH` (`which tg` should print it).

**Windows** (Herdr desktop `hc.exe`, Node 18+): symlinks need admin rights, so use a junction and a small wrapper instead. In PowerShell, from the repo folder:

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills", "$HOME\.local\bin" | Out-Null
New-Item -ItemType Junction -Path "$HOME\.claude\skills\telegram" -Target "$PWD\skill"
Set-Content -Encoding ascii "$HOME\.local\bin\tg.cmd" "@node `"$PWD\skill\tg.mjs`" %*"
```

Add `%USERPROFILE%\.local\bin` to your `PATH`. On Windows the process list is read with `Get-CimInstance Win32_Process`; voice notes need `whisper-cli` and `ffmpeg` on `PATH` or set through `TG_WHISPER_BIN` / `TG_FFMPEG_BIN`.

#### 4. Connect the bot

Run this **yourself, in your own terminal**:

```bash
tg setup
```

1. Choose the language of the bot's own messages: `en` (default) or `tr`. You can change it later with `tg language`.
2. Paste the bot token. It is not shown on screen.
3. `tg setup` prints a short code. Within 10 minutes, send `/link <code>` in the group's **General** topic.

`tg setup` checks that the group is a supergroup with Topics, that you are not anonymous and that the bot is an admin with Manage Topics. It then saves your Telegram user id and the group id, starts the listener and posts `✅ Linked.` in General.

#### 5. Start the main agent

1. In Herdr, create a dedicated space for the main agent.
2. Start Claude Code in the `manager/` folder of this repository:

   ```bash
   cd <repo>/manager && claude
   ```

3. Type `/telegram`.

The main agent registers itself, starts the listener if needed and shows any unread messages. Write to it in the group's General topic.

#### 6. Optional: voice messages

```bash
brew install whisper-cpp ffmpeg
mkdir -p ~/.local/share/herdr-telegram/models
curl -L -o ~/.local/share/herdr-telegram/models/ggml-large-v3-turbo.bin \
  https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin
shasum -a 256 ~/.local/share/herdr-telegram/models/ggml-large-v3-turbo.bin
# expected: 1fc70f774d38eb169993ac391eea357ef47c88757ef72ee5943879b7e8e2bc69
tg stop && tg start
```

The model is about 1.6 GB. On Linux, install whisper.cpp and ffmpeg your own way and point to them with `TG_WHISPER_BIN` and `TG_FFMPEG_BIN` (see **Voice transcription** below).

#### Tip: let your agent do steps 1 and 2

If you use Claude in Chrome, your own agent can create the bot with @BotFather and set up the group, its Topics and the bot's admin rights for you on Telegram Web.

**The bot token is the exception: paste it into `tg setup` yourself.** Agents should not handle tokens. Do not ask an agent to read the token back from BotFather, write it to a file or paste it into a terminal.

</details>

## More

<details>
<summary><b>Daily use</b></summary>

*The illustrations of the Status topic and a voice message are [at the top](#herdr-telegram). They are mockups with made-up data.*

- **`/telegram`** in a Claude Code session makes it the main agent. If another main agent is still running, it refuses and names it. If the previous one has exited, it takes over without asking.
- **`/telegram takeover`** replaces the running main agent. The old one is told to stop using `tg`, and General gets a short `Main agent changed` note.
- **`/telegram off`** releases the role.
- **General** is for talking with the main agent. Each Herdr space gets its own topic the first time it is needed. Whatever topic you write in, the message goes to the main agent, which knows where it came from and answers there.
- **Replies:** you do not need to reply to a message. If you do reply to one of the bot's posts, a short excerpt of it goes along as context.
- **Buttons:** when the main agent asks you to choose, tap a button. Your choice is written under the post (`✓ Chosen: <label>`), the buttons disappear and the main agent receives it. You can also type a free answer instead.
- **Voice:** send a voice message, an audio file or a round video message. It is transcribed on your computer and the main agent gets the text. While it runs, the bot shows "typing…".
- **Screenshots:** ask for them ("send me screenshots of the new settings screen"). The main agent asks the agent in that space to capture them and sends them as an album. Every image has its own caption that says what to look at, for example "The Save button at the top right is now enabled".
- **Audio:** the main agent can send an audio file or a voice note, for example a recording an agent rendered.
- **Status:** a topic with one pinned message that lists the agents that are working (⚙️) or waiting for you (❓), grouped by space, with how long they have been in that state. The listener edits it about every 15 seconds while something changes, without notifications.
- **Permission dialogs:** the main agent answers an agent's low-risk prompts itself (scratch files, builds, tests, reading, local commits) so work does not wait for you. Anything risky, such as push, deploy, deleting data, secrets, payments or messages to other people, is quoted to you to decide, and push, deploy, delete and production always need your approval for that specific action.
- **"Tell me when X is done":** the main agent waits for that agent in the background and posts the result in the space's topic when it stops.

- **Photos and files:** send a photo, an album, a file or a video, with or without a caption. The listener downloads it to `~/.config/herdr-telegram/media` (private, removed after 7 days) and the main agent gets the caption and the local paths, so it can look at screenshots itself. An album arrives as one message with its caption. Files over 20 MB cannot be downloaded by a bot; the bot says so and forwards the rest.

Other message types (stickers, contacts, locations, polls) are not forwarded; the bot says so.

</details>

<details>
<summary><b>How it works in detail</b></summary>

#### What it is

- You talk to **one main agent** by text or by voice in a Telegram group with Topics enabled.
- The main agent manages the coding agents on your computer through Herdr. It opens **one readable topic per space**, with a title it chooses from the work ("Payment bug fix", "API v2 migration"), relays agents' questions, follows up when work finishes and can send captioned screenshots and audio.
- The listener is a single local Node process with no dependencies. It also keeps a **Status** topic with one pinned message that it edits to list the active agents, and optionally your Claude plan usage. No LLM is involved in that.
- Voice messages are transcribed on your computer with [whisper.cpp](https://github.com/ggml-org/whisper.cpp) (large-v3-turbo).
- Questions with a few clear choices arrive as tappable buttons.

#### The listener and the inbox

`tg` is one Node.js script (`skill/tg.mjs`) with no dependencies. `tg start` (or `/telegram`) runs it in the background as the listener. The listener long-polls the Telegram Bot API, stores each accepted message as a private file in `~/.config/herdr-telegram/inbox`, and only then delivers it. It also listens on a localhost port so `tg` can check its health. Messages older than 30 days are removed when the listener starts. Photos and files you send are stored in `~/.config/herdr-telegram/media` under the message number (the original file name is never used as a path) and removed after 7 days. Set a lower size limit with `mediaMaxBytes` in `config.json` or `TG_MEDIA_MAX_BYTES` (at most 20 MB, the Bot API's download limit).

Messages are not lost:

- If the main agent is not running, the topic gets one note that the message was saved, and the next main agent sees it when it starts with `/telegram`.
- If the main agent is stuck on a dialog, the listener says so once and keeps retrying the same main agent.
- If a delivery's outcome is unknown, it is not retried automatically. The topic gets a warning and the message stays visible in `tg inbox`.

#### The identity check before delivery

`tg manager` records the main agent's backend, Herdr terminal, process id and process start time. Before every delivery the listener checks all four again. If the terminal now runs something else, or the process was replaced, nothing is typed into it and the message waits in the inbox.

The message is typed into the main agent's terminal with a fixed tag:

```
[Telegram #102 · General] how is the payment fix going?
[Telegram #102 · API v2 migration · re: "Rate limiting task started…"] make it 10 per minute
[Telegram #318 · API v2 migration · voice 0:34] <transcript>
```

Because of the tag, a message that starts with `/` or `!` is not run as a Claude Code command. A button press arrives as `Choice: <label>`. With `tg language tr`, the tag says `sesli` and choices start with `Seçim:`.

#### One main agent

Only one session can be the main agent at a time, and only it can use `tg`. Every `tg` command checks that it was started by the registered main agent's process. Agents in other spaces cannot post to Telegram.

#### Topic names

The main agent names each space's topic after the work in it, as a readable title in your language (`tg topic --space <space> --name "..."`). A custom title stays when the space is renamed in Herdr. Topics without a custom title follow the space name. A deleted topic is created again when needed.

#### The Status topic

The listener asks Herdr every 15 seconds which agents are working or blocked (the main agent itself is left out) and edits one pinned message in the Status topic (`Durum` in Turkish). It only edits when the list changes, plus a refresh every 10 minutes to update the time. If the topic or message is deleted, it creates them again. When you change the language, the existing topic keeps its thread and is renamed. This costs the main agent nothing and sends you no notifications.

#### The security trade-off

Your Telegram messages are **typed into the main agent's terminal**, the way a person would type them. That is what makes this simple and agent-agnostic, and it is also the main risk:

- The main agent is Claude Code, usually allowed to run commands, and it may start agents with permission prompts turned off (for example `--dangerously-skip-permissions`) if you tell it to. Whoever can write as you in the group can make your computer do things.
- The identity check makes sure the terminal still runs the same agent process right before typing. There is still a short window: **if the main agent exits while a message is being typed, the text can land in the shell** that was underneath it and be run as a shell command. This is a known, accepted risk. Avoid sending shell-like text, and close the main agent with `/telegram off` first when you can.

</details>

<details>
<summary><b>Configuration and the Claude usage line</b></summary>

#### Language

The listener's own fixed messages (setup, notices, the Status topic) are in English or Turkish: choose with `tg setup` or `tg language <en|tr>`. The main agent always answers in the language you write in. Commands are always English.

#### Claude plan usage (optional, off by default)

With `tg usage oauth`, the Status message gets one more line near the top, for example:

```
Claude: 5h 34% (resets in 2 h) · week 12%
Claude: 5 saat %34 (2 sa sonra sıfırlanır) · hafta %12      (Turkish)
```

It shows your Claude subscription's 5-hour and weekly usage. A window whose reset time has passed is dropped. Data older than 30 minutes is marked `as of HH:MM`, and if it has never worked, the line says `Claude usage unavailable`. Turn it off again with `tg usage off`.

**Read this before turning it on:**

- It uses an **undocumented Anthropic endpoint** (`https://api.anthropic.com/api/oauth/usage`), the one desktop usage meters use. It is not a public API and **can break or change at any time**.
- Like Orca and other usage meters, the request identifies itself as Claude Code (`User-Agent: claude-code/<version>`, with the version from `claude --version`, read once per listener start).
- It authenticates with **your Claude Code login token**. The listener reads the token only when it makes a request, keeps it in memory, and never stores, logs or posts it. On macOS it reads the `Claude Code-credentials` Keychain item, otherwise `~/.claude/.credentials.json`. It never refreshes the token, so it cannot break your Claude Code login. If the token is expired, it skips the check until Claude Code refreshes it.
- **macOS may show a Keychain access prompt** the first time. Choose **Always Allow** so the listener can read it later without asking.
- It asks once shortly after the listener starts, then every 15 minutes, with a 10-second timeout. It backs off on errors and rate limits (honouring `retry-after`), and after a 401 or 403 it waits until your Claude Code login changes. Only the two windows and the fetch time are cached, in `~/.config/herdr-telegram/claude-usage.json`.

</details>

<details>
<summary><b>Voice transcription</b></summary>

Voice messages are processed one at a time; text messages and button presses are delivered meanwhile. The file is downloaded to `~/.config/herdr-telegram/voice`, converted with ffmpeg, transcribed with whisper.cpp and deleted. The audio is not sent anywhere else. Recordings over 20 MB (the Telegram bot download limit) or longer than 10 minutes are not transcribed. If transcription fails, or whisper or the model is missing, the topic gets a short note asking you to write instead, and the main agent is told.

Settings, in `config.json` or environment variables: `whisperBin` / `TG_WHISPER_BIN`, `whisperModel` / `TG_WHISPER_MODEL`, `whisperLanguage` / `TG_WHISPER_LANGUAGE` (default `auto`), `ffmpegBin` / `TG_FFMPEG_BIN`.

</details>

<details>
<summary><b>Commands reference</b></summary>

`tg setup` is for you; the other commands are for the main agent. Except `setup`, `status`, `start` and `stop`, they only work when run by the registered main agent.

| Command | What it does |
| --- | --- |
| `tg setup` | Connect a bot and a group. Interactive; run it yourself. |
| `tg language <en\|tr>` | Language of the bot's own messages and the Status topic. Changes only that setting in `config.json`; the running listener picks it up without a restart. |
| `tg usage <oauth\|off>` | Show your Claude plan usage in the Status topic, or not (default). See **Configuration and the Claude usage line**. |
| `tg status` | Show the listener, the main agent and the number of unread messages. |
| `tg start` / `tg stop` | Start or stop the listener. Restart it after updating `tg.mjs`. |
| `tg manager` | Become the main agent. `--takeover` replaces a running one, `--release` gives up the role. |
| `tg spaces` | List the Herdr spaces, their topics (and whether the name is custom) and their terminals with address, tab, agent and status. |
| `tg post` | Post Markdown read from stdin (`<<'EOF'`). See below. |
| `tg topic --space <id\|name> --name <title>` | Give a space's topic a custom title (1 to 128 characters), renaming or creating it now. |
| `tg topic --space <id\|name> --auto` | Drop the custom title; the topic follows the space name again. |
| `tg inbox` | List unread messages. |
| `tg read <number>` | Show one message and mark it read. |

`tg post` flags:

- `--to <number>`: answer in the topic that message came from.
- `--space <id|name>`: post in that space's topic, creating it if needed.
- `--thread <number>`: post in a topic by its thread id.
- With none of these, the post goes to General. Use at most one.
- `--ask`: notify the user. Posts are silent otherwise.
- `--photo <file> --caption <text>`: attach an image with its own caption; repeat the pair for up to 10 images, sent as one album. Every image **must** have a caption saying what to look at; `tg` refuses an image without one. Captions use the same Markdown and are limited to 1024 characters. Only real PNG, JPEG, WebP or GIF files are accepted (checked by content). Images over 10 MB or with extreme sizes are sent as files and keep their captions. The post text, if any, is sent as a separate message after the images.
- `--audio <file> [--caption <text>]`: send one audio file (MP3, M4A/AAC, OGG, WAV or FLAC, checked by content, up to 50 MB). A WAV over 1 MB is converted to M4A (AAC, 128 kbit/s) first when ffmpeg is available; otherwise it is sent as is.
- `--voice <file> [--caption <text>]`: send one OGG/Opus file as a voice note.
- `--option <label>`: add a button; give 2 to 8, each up to 40 characters. Notifies the user. Cannot be combined with `--photo`, `--audio` or `--voice`, and audio cannot be combined with images.

Posts are limited to 3500 characters. Supported Markdown: `**bold**`, `*italic*` or `_italic_`, `` `code` ``, fenced code blocks, `[text](https://...)`, `#` headings (shown bold), `-` bullets, numbered lists, `>` quotes and `>!` expandable quotes. If Telegram rejects the formatting, the post is sent once as plain text.

Pass the text through a heredoc (`<<'EOF'`), or end the command with `</dev/null` when there is no text. `tg` never waits forever on stdin: with images or audio it waits about 1 s for text, a plain text post fails after about 3 s without any, and reading stops after 30 s.

Files are read through their real path, must be regular files, and the bytes that were checked are the bytes that are sent. An upload whose result is unknown is not sent again.

Environment variables: `TG_HOME` (data folder, default `~/.config/herdr-telegram`), `TG_BACKEND=hc|herdr` (if `tg` cannot tell which Herdr it runs in) and the voice settings above. Variables starting with `TG_API_BASE`, `TG_CLAUDE_` and `TG_USAGE_` exist for the tests only and accept loopback addresses only.

</details>

<details>
<summary><b>Security notes</b></summary>

- **Your Telegram account becomes a remote control for your computer.** Turn on two-step verification in Telegram (Settings → Privacy and Security) and keep your sessions list clean.
- Only messages from **your user id in your group** are accepted. Messages from other members, anonymous admins, other chats and service messages are ignored. Buttons pressed by anyone else are refused.
- Secret redaction is **best effort**. Known token and key formats are masked before posting, but it will not catch everything. Do not ask the main agent to send secrets, and do not paste secrets into the chat.
- Everything lives in `~/.config/herdr-telegram` with private permissions: `config.json` (bot token, your user id, the group id, language and usage settings), the inbox, received photos and files, button records, topic mapping, status, the main agent's `notes.md` and `listener.log`. These files are not a boundary against other processes running as your user; they can read them.
- Anyone with the bot token can read your group's messages and post as the bot. If it leaks, revoke it in @BotFather (`/revoke`) and run `tg setup` again.

</details>

<details>
<summary><b>Troubleshooting</b></summary>

- **`tg: not set up yet`**: run `tg setup` in your own terminal.
- **`tg setup` keeps saying the message did not come from a supergroup or Topics is off**: enable Topics, then send `/link <code>` again in General.
- **"The bot is not an admin or lacks the Manage Topics right"**: give the bot admin rights with Manage Topics, then send `/link` again.
- **"The message was sent as an anonymous admin"**: turn off Remain anonymous for yourself.
- **The bot has a webhook**: another program uses this bot. Create a new one.
- **Messages do not arrive after a reboot**: type `/telegram` in the main agent again, or run `tg start`.
- **`refused: another Telegram main agent is registered and still running`**: use `/telegram takeover` to take over, or close the other one.
- **`this command was not started by the agent in …`**: `tg` only works from the registered main agent, not from a plain shell or another agent.
- **`both hc and herdr match`**: set `TG_BACKEND=hc` or `TG_BACKEND=herdr`.
- **`port … is used by another program`**: something else uses the listener's local port. Set a different `TG_HOME` to get a different port.
- **Buttons do nothing**: run `tg stop && tg start` after updating `tg.mjs`.
- **Voice messages get "Speech recognition is not installed on this computer"**: install whisper.cpp, ffmpeg and the model (Manual setup, step 6), then `tg stop && tg start`.
- **`has no caption`**: give every `--photo` its own `--caption` right after it.
- **The Status line says `Claude usage unavailable`**: check that you are logged in to Claude Code with a subscription, allow the Keychain prompt, and see `listener.log`. The endpoint may also have changed.
- **Anything else**: check `tg status` and `~/.config/herdr-telegram/listener.log`.

</details>

<details>
<summary><b>Tests</b></summary>

The tests use a fake Telegram server and fake `herdr`, `whisper-cli` and `ffmpeg` commands in a temporary `TG_HOME`. They never touch your real setup, Telegram or Anthropic. Each phase takes a few seconds:

```bash
for phase in en legacy post audio media usage setup-en setup-tr; do node test/run.mjs $phase; done
```

</details>

## Credits and comparison

Inspired by [permgps/herdr-telegram-agents](https://github.com/permgps/herdr-telegram-agents) (one topic per live agent) and [elkraps/herdr-telegram-notify](https://github.com/elkraps/herdr-telegram-notify) (a notification on every done or blocked status). Both post on every status change; herdr-telegram has you talk to one main agent that writes only what matters.

<details>
<summary><b>Full comparison</b></summary>

#### Why it exists

Other Herdr and Telegram bridges post on every status change or turn. That is great with two or three agents, but with ten agents across several projects the group becomes too busy to read. Here you talk to one main agent instead. It writes only what changes what you know (a result, a failure, a question that needs you), keeps each space's conversation in its own topic, and leaves the moment-to-moment state to the quiet Status topic.

Thanks to these projects, which came first and inspired this one:

- [permgps/herdr-telegram-agents](https://github.com/permgps/herdr-telegram-agents) gives every live agent its own forum topic, mirrors its screen there and marks it with done posts and icons. Great when you want to watch and steer each agent directly.
- [elkraps/herdr-telegram-notify](https://github.com/elkraps/herdr-telegram-notify) sends a notification whenever an agent is done or blocked. Simple and light when you only want to know when to look.

Both post on every status change or turn, so with many agents the group gets hard to follow. herdr-telegram takes a different trade-off: you talk to one main agent, which writes only what matters and keeps one readable topic per space, while the Status topic quietly shows the state of everything. The cost is that a Claude Code session sits in the middle, and you see its summary rather than each agent's screen.

</details>

## License

[MIT](LICENSE)

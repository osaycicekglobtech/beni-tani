# Beni Tanı (BT)

**Make your AI actually know you — locally, privately, across every AI you use.**

*Türkçesi için: [BENIOKU.md](BENIOKU.md)*

Every AI chat starts from zero: you re-explain who you are, what you do, how you
want answers. Beni Tanı ("Know Me" in Turkish) fixes that with one small local
program:

1. **Answer ~11 short questions once.** BT turns them into a clean, readable
   profile text — deterministically, no AI involved, nothing sent anywhere.
2. **Connect it.** Claude Desktop connects live over MCP with one click.
   For ChatGPT and Gemini you copy a short version into their personalization
   fields once.
3. **Let it learn — with your approval.** A connected AI can record lessons
   ("stop using emoji") through the `record_lesson` tool. Lessons land in a
   **candidate list**, gather evidence, and enter your profile only when *you*
   approve them. Nothing changes behind your back.

## Principles

- **One readable file.** Your entire profile is a single markdown text you can
  read, copy and delete. No hidden database.
- **Local only.** Data lives in `~/.beni-tani`. The app makes no network
  requests, has no account, no cloud, no telemetry.
- **No surveillance.** BT never watches your screen, keyboard or files. It
  knows only what you typed into it and what you approve.
- **The trigger stays with you.** AI suggestions never modify the profile
  directly; the two-evidence rule and your explicit approval stand in between.

## Install

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npx github:osaycicekglobtech/beni-tani
```

or clone it:

```bash
git clone https://github.com/osaycicekglobtech/beni-tani.git
cd beni-tani && npm install && npm start
```

The interface opens at `http://127.0.0.1:5252` (it binds to localhost only).

## Connect

- **Claude Desktop** — Connect tab → one click, then restart Claude Desktop.
  BT registers itself in Claude's MCP config (a backup of the config is written
  first; Disconnect removes the entry cleanly).
- **Claude Code** —
  ```bash
  claude mcp add beni-tani -- node /path/to/beni-tani/bin/beni-tani.js mcp
  ```
- **ChatGPT / Gemini** — their consumer apps don't accept local MCP servers
  yet; copy the short profile (fits their personalization fields) once from
  the Profile tab. When they open the door, BT is already MCP-native.

## MCP tools

| Tool | What it does |
|---|---|
| `get_profile` | Returns the current profile. The AI calls it at the start of a conversation. |
| `record_lesson` | Records a one-sentence lesson as a *candidate*. Takes effect only after your approval in the app. |

The candidate layer is also a safety layer: injected instructions from
documents or web pages cannot silently write into your profile.

## Development

```bash
npm test   # 32 tests, node:test, no test framework
```

No build step. Runtime dependencies: `@modelcontextprotocol/sdk`, `zod`.

## License

[MIT](LICENSE)

## Lisans

MIT. Katkılar ve geri bildirimler için issue açabilirsiniz.

# 🚀 RC App Generator

> AI-powered CLI to generate complete Rocket.Chat Apps from plain English descriptions — powered by Google Gemini.

[![GSoC 2025](https://img.shields.io/badge/GSoC-2025-orange)](https://summerofcode.withgoogle.com/)
[![Rocket.Chat](https://img.shields.io/badge/Rocket.Chat-Apps%20Engine-red)](https://developer.rocket.chat/apps-engine)

---

## Demo

```bash
$ rc-app-gen

🚀 RC App Generator — Powered by Gemini

📝 Describe your app: A slash command /poll that lets users create polls in a channel. Users vote with emoji reactions.
📦 App name: PollApp
📁 Output folder: ./poll-app

⚙️  Generating your Rocket.Chat app with Gemini...

  ✔ app.json
  ✔ PollApp.ts
  ✔ commands/PollCommand.ts
  ✔ persistence/PollStorage.ts
  ✔ handlers/ReactionHandler.ts
  ✔ tests/PollCommand.test.ts
  ✔ package.json
  ✔ tsconfig.json
  ✔ README.md

✅ App generated at: /home/user/poll-app
```

---

## Features

- **Plain English → Full App** — Describe what you want, get production-ready TypeScript
- **Built-in RC Architecture Knowledge** — Slash commands, webhooks, persistence, event handlers, settings, HTTP calls
- **Tests Included** — Generates Jest tests for every generated component
- **Zero Configuration** — Just describe, name, and run

---

## Installation

```bash
git clone https://github.com/your-username/rc-app-gen
cd rc-app-gen
npm install
chmod +x index.js
npm link   # makes 'rc-app-gen' available globally
```

## Usage

```bash
export GEMINI_API_KEY=your_gemini_api_key_here
rc-app-gen
```

Or with env inline:
```bash
GEMINI_API_KEY=xxx rc-app-gen
```

---

## What Gets Generated

The tool has deep built-in knowledge of the Rocket.Chat Apps Engine and generates the right combination of:

| Component | Description |
|-----------|-------------|
| `app.json` | Manifest with UUID, version, entrypoint |
| `AppName.ts` | Main App class with lifecycle hooks |
| `commands/*.ts` | Slash command handlers |
| `endpoints/*.ts` | HTTP webhook endpoints |
| `handlers/*.ts` | Room/message event handlers |
| `persistence/*.ts` | Per-user/room state storage |
| `tests/*.test.ts` | Jest tests for all components |
| `package.json` | Configured for Apps Engine |
| `tsconfig.json` | TypeScript configuration |

---

## Architecture

```
rc-app-gen/
├── index.js          # CLI entry, user prompts
├── src/
│   ├── prompt.js     # RC Apps Engine knowledge base (system prompt)
│   ├── generator.js  # Gemini API integration
│   └── writer.js     # File output to disk
└── tests/
    └── generator.test.js
```

### How It Works

1. **User input** — CLI collects app description, name, output path
2. **Prompt construction** — Description is combined with the RC architecture knowledge base
3. **Gemini inference** — Gemini 1.5 Pro generates structured JSON with all app files
4. **File output** — Files are written to disk, ready to deploy

---

## Deploying Generated Apps

Once generated, deploy to your Rocket.Chat instance:

```bash
cd your-generated-app
npm install
rc-apps deploy --url http://your-rc-instance.com --username admin --password pass
```

---

## Running Tests

```bash
npm test
```

---

## Roadmap (GSoC Full Project)

- [ ] Interactive mode with follow-up refinements ("add a /poll delete command")
- [ ] `--update` flag to add features to existing apps
- [ ] App validation before output (TypeScript type checking)
- [ ] Support for App Marketplace submission metadata
- [ ] Deploy directly from CLI after generation
- [ ] Local model support (Ollama) for offline use

---

## License

MIT

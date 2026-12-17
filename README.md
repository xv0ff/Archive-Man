# Archive Man
Archive Man is a Discord bot that preserves server data in a structured database and lets you explore archived conversations through a familiar interface. Instead of digging through raw JSON exports, you can navigate channels, browse message history, view attachments, and explore threads in a viewer inspired by Discord itself. A sort of Wayback Machine but for Discord servers.

![Demo](assets/demo.gif)

## Requirements
- Node.js 24.19

## Getting Started
### 1. Clone the repository
```bash
git clone https://github.com/xv0ff/archive-man.git
cd archive-man
```
Alternatively, visit the Releases page to browse available versions and download a release directly.

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure .env
Create an .env file with the following properties:
```env
BOT_TOKEN=[YOUR DISCORD BOT TOKEN]
DATABASE_URL=[YOUR POSTGRESQL CONNECTION STRING]
DATABASE_POOL_MAX=10
SERVER_PORT=3000
SERVER_HOST=127.0.0.1
```

### 4. Run
```bash
npm run prod
```

## Disclaimer
This project is still under active development. Bugs, performance issues, and areas of inefficient implementation are to be expected. These will be addressed and improved as development progresses.

## TODO
1. Strengthen application security and harden existing functionality.
2. Implement the MediaViewer for browsing archived attachments and media.
3. Optimize PostgreSQL queries and improve database performance.

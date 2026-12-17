# Archive Man
Archive Man is a Discord bot and archival platform that preserves server data in a structured PostgreSQL database and lets you explore archived conversations through a familiar interface. You can navigate channels, browse message history, view attachments, and explore threads through a viewer inspired by Discord itself. A sort of Wayback Machine for Discord servers.

![Demo](assets/demo.gif)

## Features
- Preserve Discord server data in a structured PostgreSQL database.
- Navigate archived conversations through a Discord-inspired web interface.
- Explore server channels, threads, members, and message history.
- Manage and retrieve server archives directly through Discord commands.

## Requirements
- Node.js 24.19 or later (for running without Docker).
- PostgreSQL 16 (for running without Docker).
- Docker Desktop or Docker Engine with Docker Compose (optional).

## Installation
Clone the repository:
```bash
git clone https://github.com/xv0ff/archive-man.git
cd archive-man
```
Or alternatively, visit the releases tab.

## Configuration
### Option 1: Docker (Recommended)
#### 1. Configure environment variables
Create a `.env` file in the project root:
```env
BOT_TOKEN=[YOUR DISCORD BOT TOKEN]

POSTGRESQL_DB=archive_man_db
POSTGRESQL_USER=archive_man
POSTGRESQL_PASSWORD=[YOUR DATABASE PASSWORD]
POSTGRESQL_HOST=db
POSTGRESQL_PORT=5432
POSTGRESQL_POOL_MAX=10

SERVER_HOST=0.0.0.0
SERVER_PORT=3000
SERVER_PUBLIC_URL=http://localhost:3000
```

#### 2. Start the application
```bash
docker compose up --build -d
```

#### 3. Stop the application
```bash
docker compose down
```

### Option 2: Manual Configuration
#### 1. Install dependencies
```bash
npm install
```

#### 2. Set up PostgreSQL
Create a PostgreSQL user and database:
```sql
CREATE USER archive_man WITH PASSWORD 'YOUR DATABASE PASSWORD';
CREATE DATABASE archive_man_db OWNER archive_man;
```

#### 3. Initialize the database schema
Run the schema file against the newly created database:
```bash
psql -U archive_man -d archive_man_db -f database/Schema.sql
```

#### 4. Configure environment variables
Create a `.env` file in the project root:
```env
BOT_TOKEN=[YOUR DISCORD BOT TOKEN]

POSTGRESQL_DB=archive_man_db
POSTGRESQL_USER=archive_man
POSTGRESQL_PASSWORD=[YOUR DATABASE PASSWORD]
POSTGRESQL_HOST=localhost
POSTGRESQL_PORT=5432
POSTGRESQL_POOL_MAX=10

SERVER_HOST=127.0.0.1
SERVER_PORT=3000
SERVER_PUBLIC_URL=http://localhost:3000
```

#### 5. Build and run
```bash
npm run prod
```

## Acknowledgements
This project was heavily inspired by [ABCxFF's Archive Man](https://github.com/abcxff/archive-man).

## Disclaimer
Archive Man is under active development. Bugs, performance issues, and incomplete functionality are expected. Improvements and additional features are being developed continuously.

## TODO
- Strengthen application security and harden existing functionality.
- Implement the MediaViewer for browsing archived attachments and media.
- Optimize PostgreSQL queries and improve database performance.

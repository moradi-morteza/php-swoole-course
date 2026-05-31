# PHP Swoole — Engineer's Learning Guide

A self-contained HTML learning guide for PHP Swoole, written for backend engineers who want to build real-time services. The goal throughout is building a **Pusher-like WebSocket service** — every module connects to that end goal.

## Live Demo

Open `doc/index.html` in any browser. No server, build step, or dependencies required.

## What's Inside

| Module | Topic | Key Concepts |
|--------|-------|-------------|
| 01 | Architecture & Process Model | Event loop, master/worker/task processes, dispatch modes, memory persistence |
| 02 | Coroutines Deep Dive | Scheduler internals, `go()`, suspension points, WaitGroup, coroutine context |
| 03 | Channels & Communication | CSP model, producer/consumer, semaphore, rate limiter, pipeline, deadlock |
| 04 | Async I/O & Runtime Hooks | `SWOOLE_HOOK_ALL`, parallel HTTP calls, what can't be hooked |
| 05 | HTTP Server | Lifecycle events, Request/Response objects, routing, middleware pattern |
| 06 | WebSocket Server | `fd` lifecycle, channel subscriptions, broadcasting, heartbeat/ping-pong |
| 07 | Redis Integration | phpredis + hooks, pub/sub inter-worker message bus, pipeline, Lua scripts |
| 08 | Memory Management & Leaks | 6 common leak patterns, GC, circular references, detection tools |
| 09 | Connection Pooling | Channel-based generic pool, MySQL/PDO pool, Redis pool, sizing strategy |
| 10 | Task Workers & Timers | `taskCo()`, `Timer::tick/after`, background jobs, CPU-bound offloading |

Modules 11–18 (Swoole\Table, auth, building the full Pusher service) will be added in the next phase.

## Features

- **Dark / Light theme** — toggle in the nav bar, preference saved to localStorage
- **Progress tracking** — "Mark Complete" on each module, progress bar on the index page, all saved in browser localStorage
- **Q&A sections** — collapsible questions with detailed answers covering edge cases
- **Practice exercises** — 2–3 exercises per module with difficulty badges and hints, building toward the Pusher service
- **Real code examples** — production patterns, not toy snippets
- **Inter + JetBrains Mono** fonts for comfortable reading

## Prerequisites

PHP 8.1+ with the Swoole extension:

```bash
php --ri swoole   # check version — should be 5.x

# Install via PECL
pecl install swoole

# Or use the official Docker image
docker run --rm -it phpswoole/swoole php --ri swoole
```

## Project Structure

```
phpswoole/
├── doc/
│   ├── index.html               # Checklist + progress overview
│   ├── 01-architecture.html
│   ├── 02-coroutines.html
│   ├── 03-channels.html
│   ├── 04-async-io.html
│   ├── 05-http-server.html
│   ├── 06-websocket-server.html
│   ├── 07-redis.html
│   ├── 08-memory-management.html
│   ├── 09-connection-pooling.html
│   ├── 10-task-workers.html
│   └── assets/
│       ├── style.css            # Dark/light theme, Inter font
│       └── app.js               # Theme toggle + localStorage progress
└── README.md
```

## How to Use

1. Clone the repo
2. Open `doc/index.html` in a browser
3. Work through each module in order — later modules build on earlier ones
4. Run the practice exercises locally with `php <file>.php`
5. Mark each module complete — progress is saved in your browser

## End Goal

The full guide leads to building a **Pusher-like real-time service**:

- Persistent WebSocket connections at scale
- Named channel subscriptions
- Redis pub/sub as the inter-worker message bus
- Presence channels (who's online)
- Private channel authentication
- Connection management, heartbeats, and graceful reload

## Resources

- [Swoole Documentation](https://wiki.swoole.com/en/)
- [Swoole GitHub](https://github.com/swoole/swoole-src)
- [phpredis](https://github.com/phpredis/phpredis)

## License

MIT

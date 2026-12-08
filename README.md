# Webhook.site CLI

This repository contains the official command-line interface for Webhook.site.

## Usage & Documentation

For usage information and a full list of commands, please see https://docs.webhook.site/cli.html.

## Installation

### Docker

If you have installed [Docker](https://docs.docker.com/get-docker/), you can simply run Webhook.site CLI via `docker run`, like this:

`docker run -ti webhooksite/cli -- whcli help`

### Node.js

[Node](https://nodejs.org/en/download) version 16 or greater required.

To install: `npm install -g @webhooksite/cli`

Then you can run e.g. `whcli help`

## Self-hosted instances

Self-hosted Webhook.site instances (socket.io 2.x / Engine.IO v3) publish requests on a **public channel** named after the token id, instead of the private `token.<id>` channel used by the official service. To support that:

- `WH_WS_PUBLIC=1` makes the CLI subscribe to the public channel `<token>`.
- `WH_API` and `WH_WS_HOST` point to your instance.
- This version uses `socket.io-client` 2.x (EIO=3), so it does **not** work with EIO=4 servers.

### Install and run locally

```bash
git clone https://github.com/victordev13/webhooksite-cli.git
cd webhooksite-cli
npm install
npm link            # exposes the `whcli` command globally (undo with `npm unlink -g @webhooksite/cli`)
```

Without `npm link`, run it directly: `node index.js forward ...`.

Set the environment variables (adjust to your instance) and run:

```bash
export WH_API=https://your-instance.example.com
export WH_WS_HOST=wss://your-instance.example.com
export WH_WS_PUBLIC=1

whcli forward --token=<TOKEN> --target=http://localhost:8080 --listen-timeout=0
```

Test it by sending a request to the token URL:

```bash
curl -X POST https://your-instance.example.com/<TOKEN> -d test=1
```

Instead of environment variables, you can use `~/.config/whcli/whcli.yaml` (environment variables take precedence):

```yaml
api: https://your-instance.example.com     # = WH_API
ws-host: wss://your-instance.example.com   # = WH_WS_HOST
ws-public: true                            # = WH_WS_PUBLIC
listen-timeout: 0
```

On success, the log shows `Connected to Websocket. Listening for requests.` and the request reaches the `--target`. Use `WH_LOG_LEVEL=trace` to debug.

Notes:
- `--listen-timeout=0` skips the response call (`PUT /token/<id>/request/<uuid>/response`), which may not exist on self-hosted versions.
- If your network requires a proxy, note that `node-fetch` and `socket.io-client` 2.x do not honor `HTTP(S)_PROXY`.

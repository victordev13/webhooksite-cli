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

## Self-hosted (fork)

Para instâncias self-hosted do Webhook.site (socket.io 2.x / Engine.IO v3, canal público):

```bash
export WH_API=https://sua-instancia
export WH_WS_HOST=wss://sua-instancia
export WH_WS_PUBLIC=1   # assina o canal público <token> em vez de private-token.<token>
whcli forward --token=<TOKEN> --target=http://localhost:8080 --listen-timeout=0
```

Este fork usa `socket.io-client` 2.x (EIO=3), incompatível com servidores EIO=4.

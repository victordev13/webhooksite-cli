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

Instâncias self-hosted do Webhook.site (socket.io 2.x / Engine.IO v3) publicam os requests em um **canal público** cujo nome é o próprio id do token, em vez do canal privado `token.<id>` usado pelo serviço oficial. Para esse cenário:

- `WH_WS_PUBLIC=1` faz o CLI assinar o canal público `<token>`.
- `WH_API` e `WH_WS_HOST` apontam para a sua instância.
- Esta versão usa `socket.io-client` 2.x (EIO=3), então **não** funciona com servidores EIO=4.

### Instalar e usar localmente

```bash
git clone https://github.com/victordev13/webhooksite-cli.git
cd webhooksite-cli
npm install
npm link            # expõe o comando `whcli` globalmente (desfaça com `npm unlink -g @webhooksite/cli`)
```

Sem `npm link`, rode direto: `node index.js forward ...`.

Configure as variáveis de ambiente (ajuste para a sua instância) e execute:

```bash
export WH_API=https://sua-instancia.exemplo.com
export WH_WS_HOST=wss://sua-instancia.exemplo.com
export WH_WS_PUBLIC=1

whcli forward --token=<TOKEN> --target=http://localhost:8080 --listen-timeout=0
```

Teste enviando um request para a URL do token:

```bash
curl -X POST https://sua-instancia.exemplo.com/<TOKEN> -d teste=1
```

Em vez de variáveis de ambiente, é possível usar o `~/.config/whcli/whcli.yaml` (variáveis de ambiente têm prioridade):

```yaml
api: https://sua-instancia.exemplo.com       # = WH_API
ws-host: wss://sua-instancia.exemplo.com     # = WH_WS_HOST
ws-public: true                              # = WH_WS_PUBLIC
listen-timeout: 0
```

Sucesso: o log mostra `Connected to Websocket. Listening for requests.` e o request chega no `--target`. Use `WH_LOG_LEVEL=trace` para depurar.

Observações:
- `--listen-timeout=0` evita a chamada de resposta (`PUT /token/<id>/request/<uuid>/response`), que pode não existir na versão self-hosted.
- Se a sua rede exige proxy, note que `node-fetch` e `socket.io-client` 2.x não respeitam `HTTP(S)_PROXY`.

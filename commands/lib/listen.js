import Echo from "laravel-echo";
import client from "socket.io-client";
import logger from "./log.js";

export default (tokenId, apiKey, onRequest) => {
    const headers = apiKey ? {'Api-Key': apiKey} : {};
    const echo = new Echo.default({
        host: process.env.WH_WS_HOST ?? 'wss://ws.webhook.site',
        broadcaster: 'socket.io',
        client,
        auth: {headers}
    })

    // Self-hosted Webhook.site instances broadcast on a PUBLIC channel (name = token id),
    // without /broadcasting/auth. Enable with WH_WS_PUBLIC=1 (or `ws-public: true` in whcli.yaml).
    const channel = ['1', 'true'].includes(String(process.env.WH_WS_PUBLIC).toLowerCase())
        ? echo.channel(tokenId)
        : echo.private(`token.${tokenId}`);

    channel.socket.on('connect', (error) => {
        logger.info('Connected to Websocket. Listening for requests.', { error })
    })

    channel.socket.on('error', (err) => {
        logger.trace(err, 'WS: Error')
    })

    channel.error((err) => {
        logger.trace(err, 'WS: Error');
    })

    channel.listen('.request.created', (data) => {
        onRequest(data)
    })
}
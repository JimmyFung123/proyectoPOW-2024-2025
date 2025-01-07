import express from 'express';
import logger from 'morgan';
import {createServer} from 'node:http';
import webSocket, { WebSocketServer } from "ws";

const app = express();

app.use(logger('dev'));

const games = {};

let limite = 0;

function generateGameId() {
    return Math.random().toString(36).substring(2, 10);
}

function handleMessage(socket, message) {
    console.log(socket.url);
    switch (message.type) {
        case 'create':
            handleCreateGame(socket);
            break;
        case 'join':
            handleJoinGame(socket, message.gameId);
            break;
        case 'start':
            handleStartGame(socket, message.gameId);
            break;
        case 'move':
            handleMove(socket, message.gameId, message.move);
            break;
        case 'leave':
            handleLeaveGame(socket, message.gameId);
            break;
        default:
            sendMessage(socket, { type: 'error', message: 'Unknown message type' });
    }
}

function sendMessage(socket, message) {
    const messageString = JSON.stringify(message);
    socket.send(messageString);
    console.log(`Sent to ${socket}: ${messageString}`);
}

function handleCreateGame(socket) {
    // Se genera un ID de juego único y se crea un nuevo juego con el jugador como único participante.
    const gameId = generateGameId();
    games[gameId] = { id: gameId, players: [socket], started: false, turn: 0 };
    // Se envía un mensaje de confirmación al jugador.
    sendMessage(socket, { type: 'gameCreated', gameId });
}

function handleJoinGame(socket, gameId) {
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (game.players.length >= 4) {
        sendMessage(socket, { type: 'error', message: 'Game is full' });
        return;
    }
    game.players.push(socket);
    game.players.forEach((player) => {
        if (player !== socket) {
            sendMessage(player, { type: 'playerJoined', gameId, playerCount: game.players.length });
        }
    });
    sendMessage(socket, { type: 'playerJoined', gameId, playerCount: game.players.length });
}

function handleStartGame(socket, gameId) {
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (game.started) {
        sendMessage(socket, { type: 'error', message: 'Game already started' });
        return;
    }
    if (game.players.length < 2) {
        sendMessage(socket, { type: 'error', message: 'Not enough players to start' });
        return;
    }
    game.started = true;
    game.players.forEach((player) => {
        if (player !== socket) {
            sendMessage(player, { type: 'gameStarted', gameId });
        }
    });
    sendMessage(socket, { type: 'gameStarted', gameId });
}

function handleMove(socket, gameId, move) {
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }
    if (game.players[game.turn] !== socket) {
        sendMessage(socket, { type: 'error', message: 'Not your turn' });
        return;
    }
    game.players.forEach((player) => {
        if (player !== socket) {
            sendMessage(player, { type: 'move', gameId, move });
        }
    });
    sendMessage(socket, { type: 'move', gameId, move });
    game.turn = (game.turn + 1) % game.players.length;
}

function handleLeaveGame(socket, gameId) {
    if (!gameId) {
        sendMessage(socket, { type: 'error', message: 'No game ID specified' });
        return;
    }

    const game = games[gameId];

    if (!game) {
        sendMessage(socket, { type: 'error', message: `No game found with ID "${gameId}"` });
        return;
    }

    game.players = game.players.filter((player) => player !== socket);

    if (game.players.length === 0) {
        delete games[gameId];
    } else {
        game.players.forEach((player) =>
            sendMessage(player, { type: 'playerLeft', gameId, playerCount: game.players.length }),
        );
    }

    sendMessage(socket, { type: 'leftGame', gameId });
}

function handleDisconnect(socket) {
    for (const gameId in games) {
        const game = games[gameId];
        if (game.players.includes(socket)) {
            handleLeaveGame(socket, gameId);
            break;
        }
    }
}

const wss = new WebSocketServer({ port: 3000 , path: '/batalla' });

const server = createServer((req,res)=>{
    res.writeHead(501);
    res.end();
})

server.on('upgrade', (req, socket, head) => {
    if (req.headers['upgrade'] !== 'websocket') {
        socket.destroy();
        return;
    }

    wss.handleUpgrade(req, socket, head, (ws) => {
        wss.emit('connection', ws, req);
    });
});

wss.on("connection", function connection(ws,req) {
    console.log("a new user is connected");
    const url = req.url;
    console.log(`User  connected with URL: ${url}`);
    ws.on("message", function message(data) {
        const message = JSON.parse(data);
        handleMessage(ws, message);
    });
    
    ws.on("close", function close() {
        handleDisconnect(ws);
        console.log("a user is disconnected");
    });

});

server.listen(3000,'127.0.0.1',()=>{
    console.log("Server is running on port 3000");
});


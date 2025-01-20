import express from 'express';
import logger from 'morgan';
import {createServer} from 'node:http';
import webSocket, { WebSocketServer } from "ws";

const app = express();

app.use(logger('dev'));
app.use(express.json());

const games = {};

function generateGameId() {
    return Math.random().toString(36).substring(2, 10);
}

function generatePlayerId(){
    return Math.floor(Math.random() * 1000) + 1; 
}

function handleMessage(socket, message) {
    switch (message.type) {
        case 'create':
            handleCreateGame(socket, message.playerName, message.playerid);
            break;
        case 'join':
            handleJoinGame(socket, message.gameId, message.playerName, message.playerid);
            break;
        case 'start':
            handleStartGame(socket, message.gameId);
            break;
        case 'move':
            handleMove(socket, message.gameId, message.move, message.playerName, message.autor, message.autorId);
            break;
        case 'leave':
            handleLeaveGame(socket, message.gameId);
            break;
        case 'listAllPlayers':
            handlePlayers(socket,message.gameId);
            break;
        case 'notifyHit':
            handleNotificationHit(socket,message.gameId, message.move, message.playerName, message.autor, message.autorId);
            break;
        case 'notifyFail':
            handleNotificationFail(socket,message.gameId,message.move, message.playerName, message.autor, message.autorId);
            break
        case 'notifyDestroy':
            handleNotificationShipDestroyed(socket, message.gameId, message.playerName, message.playerId, message.shipDestroyed);
            break;
        case 'notifyLoser':
            handleNotificationLoser(socket, message.gameId, message.playerName, message.playerId);
            break;
        case 'notifySonar':
            handleNotificationSonar(socket, message.gameId, message.move, message.playerName, message.autor);
            break;
        case 'powerUp':
            handlePowerUps(socket, message.gameId, message.playerName, message.powerUp, message.target, message.move, message.ship);
            break;
        case 'powerUpMine':
            handlePowerUpMine(socket,message.gameId,message.playerName,message.powerUp,message.move);
            break;
        case 'powerUpSonar':
            handleSonar(socket,message.gameId,message.target,message.playerName,message.powerUp);
            break;
        case 'hitShield':
            handleHitShield(socket, message.gameId, message.move, message.playerName, message.autor, message.autorId);
            break;
        case 'diseableShield':
            handleDiseableShield(socket, message.gameId, message.playerName);
            break;
        case 'hitMine':
            handleHitMine(socket, message.gameId, message.move, message.playerName, message.autor ,message.autorId);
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

function handleCreateGame(socket,playerNickname,playerid) {
    const gameId = generateGameId();
    const playerId = playerid;
    games[gameId] = { id: gameId, players: [{socket,nickname:playerNickname,playerID:playerId}], started: false, turn: 0 };
    sendMessage(socket, { type: 'gameCreated', gameId, playerNickname, playerId });
}

function handleJoinGame(socket, gameId, playerName, playerid) {
    const game = games[gameId];
    const playerId = playerid;
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (game.players.length >= 4) {
        sendMessage(socket, { type: 'error', message: 'Game is full' });
        return;
    }
    game.players.push({socket , nickname: playerName, playerID:playerId});
    game.players.forEach((player) => {
        if (player.socket !== socket) {
            sendMessage(player.socket, { type: 'playerJoined', gameId, playerCount: game.players.length, playerName, playerId });
        }
    });
    sendMessage(socket, { type: 'playerJoined', gameId, playerCount: game.players.length, playerName, playerId });
}

function empezarTemporizador(game) {
    if (game.turnTimer) {
        clearTimeout(game.turnTimer);
    }

    game.turnTimer = setTimeout(() => {
        if (game.players.length === 0) {
            console.error('No players in the game, cannot proceed with the timer.');
            return; // No hay jugadores, no se puede continuar
        }
        // Asegúrate de que el índice de turno sea válido
        if (game.turn < 0 || game.turn >= game.players.length) {
            console.error('Invalid turn index, resetting to 0.');
            game.turn = 0; // Reinicia el turno si es inválido
        }
        const jugadorActual = game.players[game.turn];
        if (!jugadorActual) {
            console.error('Current player is undefined, cannot proceed.');
            return; // Si el jugador actual es indefinido, no se puede continuar
        }
        // Aquí puedes enviar un mensaje de que el tiempo se ha agotado
        // sendMessage(jugadorActual.socket, { type: 'error', message: 'Time is up! Passing turn.' });
        game.turn = (game.turn + 1) % game.players.length;

        const currentPlayer = game.players[game.turn].nickname;
        const currentPlayerId = game.players[game.turn].playerID;

        game.players.forEach((player) => {
            sendMessage(player.socket, { type: 'turnChanged', gameId: game.id, currentPlayer, currentPlayerId });
        });

        empezarTemporizador(game);
    }, 60000);
}

function resetearTemporizador(game) {
    clearTimeout(game.turnTimer);
    empezarTemporizador(game);
}

function handleStartGame(socket, gameId) {
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found', gameId });
        return;
    }
    if (game.started) {
        sendMessage(socket, { type: 'error', message: 'Game already started', gameId });
        return;
    }
    if (game.players.length < 2) {
        sendMessage(socket, { type: 'error', message: 'Not enough players to start', gameId });
        return;
    }

    const playerIndex = game.players.findIndex(player => player.socket === socket);
    if (playerIndex === -1) {
        sendMessage(socket, { type: 'error', message: 'You are not in this game anymore', gameId });
        return;
    }

    const playerNickname = game.players[playerIndex].nickname;

    game.started = true;
    game.players.forEach((player) => {
        if (player.socket !== socket) {
            sendMessage(player.socket, { type: 'gameStarted', gameId, playerNickname, playerCount: game.players.length });
        }
    });
    sendMessage(socket, { type: 'gameStarted', gameId, playerNickname, playerCount: game.players.length });

    
    game.turn = Math.floor(Math.random() * game.players.length);

    const currentPlayer = game.players[game.turn].nickname;
    const currentPlayerId = game.players[game.turn].playerID;

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'turnChanged', gameId, currentPlayer, currentPlayerId});
    });
    sendMessage(socket, { type: 'turnChanged', gameId, currentPlayer, currentPlayerId});

    empezarTemporizador(game);
}

function handleMove(socket, gameId, move, target, autor, autorId) {
    const game = games[gameId];
    console.log(gameId);
    console.log(move);
    console.log(target);
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }
    if (game.players[game.turn].socket !== socket) {
        sendMessage(socket, { type: 'error', message: 'Not your turn' });
        return;
    }

    resetearTemporizador(game);

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'move', gameId, move, target,autor,autorId });
    });
    sendMessage(socket, { type: 'move', gameId, move, target,autor,autorId });
    game.turn = (game.turn + 1) % game.players.length;

    const currentPlayer = game.players[game.turn].nickname;
    const currentPlayerId = game.players[game.turn].playerID;

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'turnChanged', gameId, currentPlayer, currentPlayerId });
    });
    sendMessage(socket, { type: 'turnChanged', gameId, currentPlayer, currentPlayerId });
}

function handlePlayers(socket, gameId){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    const playerList = game.players.map(player => ({
        playerID: player.playerID,
        nickname: player.nickname
    }));

    game.players.forEach((player) => {
        sendMessage(player.socket, {
            type: 'gameCallNames',
            gameId,
            playerCount: game.players.length,
            players: playerList 
        });
    });
    sendMessage(socket, {
        type: 'gameCallNames',
        gameId,
        playerCount: game.players.length,
        players: playerList 
    });
}

function handleNotificationHit(socket, gameId, move, target, autor, autorId){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'notificationHit', gameId, move, target, autor, autorId });
    });

}

function handleNotificationFail(socket, gameId, move, target, autor, autorId){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'notificationFail', gameId, move, target, autor, autorId });
    });
}

function handleHitShield(socket, gameId, move, target, autor, autorId){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'notificationShield', gameId, move, target, autor, autorId });
    });
    game.turn = (game.turn + 1) % game.players.length;

    const currentPlayer = game.players[game.turn].nickname;
    const currentPlayerId = game.players[game.turn].playerID;

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'turnChanged', gameId: game.id, currentPlayer, currentPlayerId });
    });
    sendMessage(socket, { type: 'turnChanged', gameId, currentPlayer, currentPlayerId });
}

function handleDiseableShield(socket, gameId, playerName, playerId){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'notificationDiseable', gameId, playerName});
    });
    game.turn = (game.turn + 1) % game.players.length;

    const currentPlayer = game.players[game.turn].nickname;
    const currentPlayerId = game.players[game.turn].playerID;

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'turnChanged', gameId: game.id, currentPlayer, currentPlayerId });
    });
    sendMessage(socket, { type: 'turnChanged', gameId, currentPlayer, currentPlayerId });
}

function handleHitMine(socket, gameId, move, target, autor, autorId){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'notificationHitMine', gameId, move, target, autor, autorId});
    });
    game.turn = (game.turn + 1) % game.players.length;

    const currentPlayer = game.players[game.turn].nickname;
    const currentPlayerId = game.players[game.turn].playerID;

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'turnChanged', gameId: game.id, currentPlayer, currentPlayerId });
    });
    sendMessage(socket, { type: 'turnChanged', gameId, currentPlayer, currentPlayerId });
}

function handleNotificationLoser(socket, gameId, playerNickname, playerId){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    console.log(playerId);

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'notificationLoser', gameId, playerNickname, playerId});
    });
}

function handleNotificationShipDestroyed(socket, gameId, playerNickname, playerId, shipDestroyed){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'notificationDestroy', gameId, playerNickname, playerId, shipDestroyed});
    });
}

function handleNotificationSonar(socket, gameId, move, target, autor){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'notificationSonar', gameId, move, target, autor});
    });
}

function handlePowerUpMine(socket,gameId,playerNickname,powerUp,move){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'powerUp', gameId, playerNickname, powerUp, move});
    });
}

function handlePowerUps(socket,gameId,playerNickname,powerUp,target,move,ship){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    switch(powerUp){
        case "fast repair":
            game.players.forEach((player) => {
                sendMessage(player.socket, { type: 'powerUp', gameId, playerNickname, powerUp, move});
            });
            break;
        case "emp attack":
            game.players.forEach((player) => {
                sendMessage(player.socket, { type: 'powerUp', gameId, playerNickname, powerUp, target});
            });
            break;
        case "aircraft strike":
            game.players.forEach((player) => {
                sendMessage(player.socket, { type: 'powerUp', gameId, playerNickname, powerUp, target, move});
            });
            game.turn = (game.turn + 1) % game.players.length;

            game.players.forEach((player) => {
                sendMessage(player.socket, { type: 'turnChanged', gameId, currentPlayer, currentPlayerId });
            });
            sendMessage(socket, { type: 'turnChanged', gameId, currentPlayer, currentPlayerId });
            break;
        case "defensive shield":
            game.players.forEach((player) => {
                sendMessage(player.socket, { type: 'powerUp', gameId, playerNickname, powerUp, move});
            });
            break;
        case "cruiser misile":
            game.players.forEach((player) => {
                sendMessage(player.socket, { type: 'powerUp', gameId, playerNickname, powerUp, target, move});
            });
        default:
            sendMessage(socket, { type: 'error', message: 'power up unknown' });
    }
}

function handleSonar(socket,gameId,target,autor,powerUp){
    const game = games[gameId];
    if (!game) {
        sendMessage(socket, { type: 'error', message: 'Game not found' });
        return;
    }
    if (!game.started) {
        sendMessage(socket, { type: 'error', message: 'Game not started' });
        return;
    }

    game.players.forEach((player) => {
        sendMessage(player.socket, { type: 'powerUp', gameId, target, autor, powerUp });
    });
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

    const playerIndex = game.players.findIndex(player => player.socket === socket);
    if (playerIndex === -1) {
        sendMessage(socket, { type: 'error', message: 'You are not in this game anymore' });
        return;
    }

    const playerNickname = game.players[playerIndex].nickname;

    const playerID = game.players[playerIndex].playerID;

    game.players.splice(playerIndex, 1);

    if (game.players.length === 0) {
        delete games[gameId];
    } else {
        const playerList = game.players.map(player => ({
            playerID: player.playerID,
            nickname: player.nickname
        }));
        game.players.forEach((player) =>
            sendMessage(player.socket, { type: 'playerLeft', gameId, playerCount: game.players.length, playerNickname, playerID, start:game.started, players: playerList}),
        );
    }

    sendMessage(socket, { type: 'leftGame', gameId, playerNickname, start:game.started });
}

function handleDisconnect(socket) {
    for (const gameId in games) {
        const game = games[gameId];
        const playerIndex = game.players.findIndex(player => player.socket === socket);
        if (playerIndex !== -1) {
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

    ws.on("error", function error(err){
        console.error(`WebSocket error: ${err.message}`);
        ws.close();
    } )

});

server.listen(3000,'127.0.0.1',()=>{
    console.log("Server is running on port 3000");
});


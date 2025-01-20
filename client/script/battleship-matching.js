function generarTablaJugador2(){
    const div = document.getElementById("boards-2");
    let numCol = 0;
    let numRow = 1;
    let num = 0; 
    let num2 = 0;
    const idArrayHeader = ["p2@","p2@a","p2@b","p2@c","p2@d","p2@e","p2@f","p2@g","p2@h","p2@i","p2@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(let i=0;i<11;i++){
        if(i==0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                div1.setAttribute("class","game board header enemy-1 row-0 col-"+numCol);
                div1.setAttribute("id",idArrayHeader[num]);
                if(j>0){
                    div1.innerHTML = letterArrayHeader[num];
                    num++;
                }
                div.appendChild(div1);
                numCol++;
            }
            num=1;
            numCol=0;
        }

        if(i>0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header enemy-1 row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div1.innerHTML = num;
                    div.appendChild(div1);
                }
                else if(j>0){
                    div1.setAttribute("class","position enemy playerE-2 row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div.appendChild(div1);
                }
                numCol++;
                num2++;
            }
            numRow++;
            num++;
            numCol=0;
            num2=0;
        }
    }
}

function generarTablaJugador3(){
    const div = document.getElementById("boards-3");
    let numCol = 0;
    let numRow = 1;
    let num = 0; 
    let num2 = 0;
    const idArrayHeader = ["p3@","p3@a","p3@b","p3@c","p3@d","p3@e","p3@f","p3@g","p3@h","p3@i","p3@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(let i=0;i<11;i++){
        if(i==0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                div1.setAttribute("class","game board header enemy-2 row-0 col-"+numCol);
                div1.setAttribute("id",idArrayHeader[num]);
                if(j>0){
                    div1.innerHTML = letterArrayHeader[num];
                    num++;
                }
                div.appendChild(div1);
                numCol++;
            }
            num=1;
            numCol=0;
        }

        if(i>0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header enemy-2 row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div1.innerHTML = num;
                    div.appendChild(div1);
                }
                else if(j>0){
                    div1.setAttribute("class","position enemy playerE-3 row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div.appendChild(div1);
                }
                numCol++;
                num2++;
            }
            numRow++;
            num++;
            numCol=0;
            num2=0;
        }
    }
}

function generarTablaJugador4(){
    const div = document.getElementById("boards-4");
    let numCol = 0;
    let numRow = 1;
    let num = 0; 
    let num2 = 0;
    const idArrayHeader = ["p4@","p4@a","p4@b","p4@c","p4@d","p4@e","p4@f","p4@g","p4@h","p4@i","p4@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(let i=0;i<11;i++){
        if(i==0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                div1.setAttribute("class","game board header enemy-3 row-0 col-"+numCol);
                div1.setAttribute("id",idArrayHeader[num]);
                if(j>0){
                    div1.innerHTML = letterArrayHeader[num];
                    num++;
                }
                div.appendChild(div1);
                numCol++;
            }
            num=1;
            numCol=0;
        }

        if(i>0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header enemy-3 row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div1.innerHTML = num;
                    div.appendChild(div1);
                }
                else if(j>0){
                    div1.setAttribute("class","position enemy playerE-4 row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div.appendChild(div1);
                }
                numCol++;
                num2++;
            }
            numRow++;
            num++;
            numCol=0;
            num2=0;
        }
    }
}

let listaDeJugadores = "";
let currentPlayer = "";
let currentPlayerId = "";

const socket = new WebSocket("ws://localhost:3000/batalla");

console.log(socket.url);

socket.addEventListener("open",function(event){
    console.log("Connected to server");
})

let bool = false;
let bool2 = false;

let arrayDeNicknames = [];
let arrayDeIds = [];

let inputId = "";
let gameId = "";

let idjugadorLocal = "";

let username = "No tiene nombre";

let puntosDelJugador = 0;

const barcosArray = ["destroyer","submarine","cruiser","battle","aircraft"];

let arrayPosicionesBarcos = [];

let objective = "";
let move = "";

let clasesDeBarcos = ["destroyer", "submarine", "cruiser", "battle", "aircraft"];
let clasesDeBarcosDestruidos = [];
let arrayDeBarcosArreglados = [];

let turnosDelJugador = 0;

let turnosDelJugadorEnEMP = 0;

let array3x3 = [];
let EscudoDefensivoActivo = false;
let turnosDelJugadorEnShield = -1;

let turnosRecargaEMP = 0;

let usoMinaTurno = false;

let posicionSonar = "";
let estaUsandoPowerUp = false;

let confirmLaunch = false;

function perdedorAnunciar(nickname,idNickname){
    console.log(idNickname);
    console.log(idjugadorLocal);
    if(gameId == ""){
        socket.send(JSON.stringify({ type: 'notifyLoser', gameId: inputId, playerName: nickname , playerId: idNickname}));
    }else{
        socket.send(JSON.stringify({ type: 'notifyLoser', gameId: gameId, playerName: nickname , playerId: idNickname}));
    }
    let nicknameFull = nickname+"#"+idNickname;
    const messageToBoard = document.getElementById("notice");
    messageToBoard.style.visibility = "visible";
    messageToBoard.innerText = "El jugador " + nicknameFull + " ha perdido";
    console.log("El jugador " + nicknameFull + " ha perdido");
    if(gameId == ""){
        socket.send(JSON.stringify({ type: 'leave', gameId: inputId}));
    }else{
        socket.send(JSON.stringify({ type: 'leave', gameId}));
    }
    mostrarMensajeExito();
}

function enviarBarcosDestruidosAlServidor(barcosDestruidos,nickname,idNickname){
    if(!barcosDestruidos || barcosDestruidos.length === 0){
        console.log("no se murio ningun barco o se reinicio el array de barcos destruidos");
    }else{
        let indexDestruidos = 0;
        indexDestruidos = barcosDestruidos.length - 1;
        let barcoEnviar = barcosDestruidos[indexDestruidos];
        if(gameId === ""){
            socket.send(JSON.stringify({ type: 'notifyDestroy', gameId: inputId, playerName: nickname , playerId: idNickname, shipDestroyed:barcoEnviar}));
        }else if(inputId === ""){
            socket.send(JSON.stringify({ type: 'notifyDestroy', gameId: gameId, playerName: nickname , playerId: idNickname, shipDestroyed:barcoEnviar}));
        }
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "El jugador " + nickname+"#"+idNickname + " tiene  el "+ barcoEnviar + " destruido";
    }
}

function extraerDigitos(cadena) {
    const penultimoDigito = cadena.charAt(cadena.length - 2);

    if (penultimoDigito === '1') {
        return cadena.slice(-3); // Extrae los últimos tres caracteres
    } else {
        return cadena.slice(-2); // Extrae los últimos dos caracteres
    }
}

function compararYAnadirHit(objective,mover) {
    const info1 = document.getElementById("info-1").textContent.slice(-3); 
    const info2 = document.getElementById("info-2").textContent.slice(-3);
    const info3 = document.getElementById("info-3").textContent.slice(-3);
    const info4 = document.getElementById("info-4").textContent.slice(-3);
    const numeros = objective.slice(-3);
    console.log(objective);
    console.log(mover);
    console.log(numeros);
    let celdaId = "";
    let variable = "";
    if(info1 == numeros){
        variable = 1;
        celdaId = "p"+variable+"@"+mover;
        const anadir = document.getElementById(celdaId);
        if (anadir) {
            anadir.classList.add("no-click");
        }
    }
    else if (info2 == numeros) {
        variable = 2;
        celdaId = "p"+variable+"@"+mover;
        const anadir = document.getElementById(celdaId);
        if (anadir) {
            anadir.classList.add("no-click");
        }
    } else if (info3 == numeros) {
        variable = 3;
        celdaId = "p"+variable+"@"+mover;
        const anadir = document.getElementById(celdaId);
        if (anadir) {
            anadir.classList.add("no-click");
        }
    } else if (info4 == numeros) {
        variable = 4;
        celdaId = "p"+variable+"@"+mover;
        const anadir = document.getElementById(celdaId);
        if (anadir) {
            anadir.classList.add("no-click");
        }
    }
}

function disparo() {
    const celdas = document.querySelectorAll(".enemy");
    Array.from(celdas).forEach(celda => {
        celda.addEventListener("click", function(event) {
            const celdaId = event.target.id;
            let objetivo = "";
            if(username+"#"+idjugadorLocal === currentPlayer+"#"+currentPlayerId){
                casilla = extraerDigitos(celdaId);

                objetivo = document.getElementById("info-"+celdaId[1]).textContent;
                if (event.target.classList.contains('protected')) {
                    const messageToBoard = document.getElementById("notice");
                    messageToBoard.style.visibility = "visible";
                    messageToBoard.innerText = "El disparo fue anulado porque el objetivo está protegido.";
                    if(gameId === ""){
                        socket.send(JSON.stringify({ type: 'hitShield', gameId: inputId, move: casilla , playerName: objetivo, autor:currentPlayer, autorId:currentPlayerId}));
                    }else if(inputId === ""){ 
                        socket.send(JSON.stringify({ type: 'hitShield', gameId: gameId, move: casilla , playerName: objetivo, autor:currentPlayer, autorId:currentPlayerId}));
                    }
                    return; 
                }

                if (event.target.classList.contains('Mine')) {
                    const messageToBoard = document.getElementById("notice");
                    messageToBoard.style.visibility = "visible";
                    messageToBoard.innerText = "El disparo aterrizo en una mina.";
                    let procesarDisparo = "p1@"+casilla;
                    Explosion(procesarDisparo);
                    if(gameId === ""){
                        socket.send(JSON.stringify({ type: 'hitMine', gameId: inputId, move: casilla , playerName: objetivo, autor:currentPlayer, autorId:currentPlayerId}));
                    }else if(inputId === ""){ 
                        socket.send(JSON.stringify({ type: 'hitMine', gameId: gameId, move: casilla , playerName: objetivo, autor:currentPlayer, autorId:currentPlayerId}));
                    }
                    return;
                }

                if(gameId === ""){
                    socket.send(JSON.stringify({ type: 'move', gameId: inputId, move: casilla , playerName: objetivo, autor:currentPlayer, autorId:currentPlayerId}));
                }else if(inputId === ""){ 
                    socket.send(JSON.stringify({ type: 'move', gameId: gameId, move: casilla , playerName: objetivo, autor:currentPlayer, autorId:currentPlayerId}));
                }
                compararYAnadirHit(objetivo,casilla);
                console.log("Has hecho clic en la celda con id: " + celdaId);
            }else{
                console.log("no es tu turno");
            }
            console.log("Has hecho clic en la celda con id: " + celdaId);
        });
    });
}

function generatePlayerId(){
    return Math.floor(Math.random() * 899) + 100; 
}

let empAttackActive = false;

function seleccionarAtacarEnemigoConEMP(jugadorAtacante){
    if (empAttackActive) return; 
    const infoClick1 = document.getElementById("info-2");
    const infoClick2 = document.getElementById("info-3");
    const infoClick3 = document.getElementById("info-4");
    if(infoClick1){
        infoClick1.addEventListener("click",function(){
            let info1 = infoClick1.textContent;
            if(gameId === ""){
                socket.send(JSON.stringify({ type: 'powerUp', gameId: inputId, playerName: jugadorAtacante, powerUp:"emp attack",target:info1, move:"none" ,ship:"none"}));
            }else if(inputId === ""){
                socket.send(JSON.stringify({ type: 'powerUp', gameId: gameId, playerName: jugadorAtacante, powerUp:"emp attack",target:info1, move:"none" ,ship:"none"}));
            }
        })
    }
    
    if(infoClick2){
        infoClick2.addEventListener("click",function(){
            let info2 = infoClick2.textContent;
            if(gameId === ""){
                socket.send(JSON.stringify({ type: 'powerUp', gameId: inputId, playerName: jugadorAtacante, powerUp:"emp attack", target:info2, move:"none" ,ship:"none"}));
            }else if(inputId === ""){
                socket.send(JSON.stringify({ type: 'powerUp', gameId: gameId, playerName: jugadorAtacante, powerUp:"emp attack", target:info2, move:"none" ,ship:"none"}));
            }
        })
    }
    
    if(infoClick3){
        infoClick3.addEventListener("click",function(){
            let info3 = infoClick3.textContent;
            if(gameId === ""){
                socket.send(JSON.stringify({ type: 'powerUp', gameId: inputId, playerName: jugadorAtacante, powerUp:"emp attack", target:info3, move:"none" ,ship:"none"}));
            }else if(inputId === ""){
                socket.send(JSON.stringify({ type: 'powerUp', gameId: gameId, playerName: jugadorAtacante, powerUp:"emp attack", target:info3, move:"none" ,ship:"none"}));
            }
        })
    }

    turnosRecargaEMP = turnosDelJugador + 10;
}

function dirigirSonar(jugadorAtacante){
    const infoClick1 = document.getElementById("info-2");
    const infoClick2 = document.getElementById("info-3");
    const infoClick3 = document.getElementById("info-4");
    if(infoClick1){
        infoClick1.addEventListener("click",function(){
            let info1 = infoClick1.textContent;
            if(gameId === ""){
                socket.send(JSON.stringify({ type: 'powerUpSonar', gameId: inputId, playerName: jugadorAtacante, powerUp:"sonar",target:info1}));
            }else if(inputId === ""){
                socket.send(JSON.stringify({ type: 'powerUpSonar', gameId: gameId, playerName: jugadorAtacante, powerUp:"sonar",target:info1}));
            }
        })
    }
    
    if(infoClick2){
        infoClick2.addEventListener("click",function(){
            let info2 = infoClick2.textContent;
            if(gameId === ""){
                socket.send(JSON.stringify({ type: 'powerUpSonar', gameId: inputId, playerName: jugadorAtacante, powerUp:"sonar",target:info2}));
            }else if(inputId === ""){
                socket.send(JSON.stringify({ type: 'powerUpSonar', gameId: gameId, playerName: jugadorAtacante, powerUp:"sonar",target:info2}));
            }
        })
    }
    
    if(infoClick3){
        infoClick3.addEventListener("click",function(){
            let info3 = infoClick3.textContent;
            if(gameId === ""){
                socket.send(JSON.stringify({ type: 'powerUpSonar', gameId: inputId, playerName: jugadorAtacante, powerUp:"sonar",target:info3}));
            }else if(inputId === ""){
                socket.send(JSON.stringify({ type: 'powerUpSonar', gameId: gameId, playerName: jugadorAtacante, powerUp:"sonar",target:info3}));
            }
        })
    }
}

function StrikeEMP(){
    const powersSection = document.getElementById('powers');
    powersSection.classList.add('hidden');
    turnosDelJugadorEnEMP = turnosDelJugador + 3;
    console.log(turnosDelJugadorEnEMP);
}

function seleccionarAtacarEnemigoConAirStrike(jugadorAtacante){
    const infoClick1 = document.getElementById("info-2");
    const infoClick2 = document.getElementById("info-3");
    const infoClick3 = document.getElementById("info-4");

    const handleClick1 = function() {
        let info1 = infoClick1.textContent;
        let player = "playerE-2";
        confirmLaunch = false;
        AircraftStrike(jugadorAtacante,info1, player);
    };

    const handleClick2 = function() {
        let info2 = infoClick2.textContent;
        let player = "playerE-3";
        confirmLaunch = false;
        AircraftStrike(jugadorAtacante,info2, player);
    };

    const handleClick3 = function() {
        let info3 = infoClick3.textContent;
        let player = "playerE-4";
        confirmLaunch = false;
        AircraftStrike(jugadorAtacante,info3, player);
    };

    if (infoClick1) {
        infoClick1.removeEventListener("click", handleClick1);
        infoClick1.addEventListener("click", handleClick1);
    }

    if (infoClick2) {
        infoClick2.removeEventListener("click", handleClick2);
        infoClick2.addEventListener("click", handleClick2);
    }

    if (infoClick3) {
        infoClick3.removeEventListener("click", handleClick3);
        infoClick3.addEventListener("click", handleClick3);
    }
}

socket.addEventListener("message",function(event){
    const message = JSON.parse(event.data);
    if(message.playerCount == "2" && message.type === "gameStarted" && bool == false){
        bool = true;
        cambioDeEscenario();
        generarTablaJugador2();
        recibirAlosJugadores();
        let boards = document.getElementById("p3");
        boards.style.visibility = "hidden";
        boards = document.getElementById("p4");
        boards.style.visibility = "hidden";
    }else if(message.playerCount == "3" && message.type === "gameStarted" && bool == false){
        bool = true;
        cambioDeEscenario();
        generarTablaJugador2();
        generarTablaJugador3();
        recibirAlosJugadores();
        let boards = document.getElementById("p4");
        boards.style.visibility = "hidden";
    }else if(message.playerCount == "4" && message.type === "gameStarted" && bool == false){
        bool = true;
        cambioDeEscenario();
        generarTablaJugador2();
        generarTablaJugador3();
        generarTablaJugador4();
        recibirAlosJugadores();
    }

    if (message.type === "gameCallNames" && bool2 === false) {
        listaDeJugadores = message.players;
        bool2 = true;
        listaDeJugadores.forEach(jugador => {
            let nombreJugador = jugador.nickname; 
            let idJugador = jugador.playerID; 
            arrayDeNicknames.push(nombreJugador);
            arrayDeIds.push(idJugador);
        });
        const matchIndex = arrayDeNicknames.indexOf(username);
        const matchIndex2 = arrayDeIds.indexOf(idjugadorLocal);
        if(arrayDeNicknames[matchIndex] == username && arrayDeIds[matchIndex2] == idjugadorLocal){
            document.getElementById("info-1").textContent = arrayDeNicknames[matchIndex]+"#"+arrayDeIds[matchIndex2];
        }
        document.getElementById("info-2").textContent = arrayDeNicknames[(matchIndex + 1) % arrayDeNicknames.length]+"#"+arrayDeIds[(matchIndex2 + 1) % arrayDeIds.length];
        if (arrayDeNicknames.length >= 3) {
            document.getElementById("info-3").textContent = arrayDeNicknames[(matchIndex + 2) % arrayDeNicknames.length]+"#"+arrayDeIds[(matchIndex2 + 2) % arrayDeIds.length];
        }
        if (arrayDeNicknames.length >= 4) {
            document.getElementById("info-4").textContent = arrayDeNicknames[(matchIndex + 3) % arrayDeNicknames.length]+"#"+arrayDeIds[(matchIndex2 + 3) % arrayDeIds.length];
        }      
        disparo();
    }

    if(message.type === "turnChanged"){
        currentPlayer = message.currentPlayer; 
        currentPlayerId = message.currentPlayerId;
        currentPlayerTotal = currentPlayer+"#"+currentPlayerId; 
        console.log(`Es el turno de: ${currentPlayerTotal}`);
        if(username == currentPlayer){
            const messageToBoard = document.getElementById("noticeTurn");
            messageToBoard.style.visibility = "visible";
            messageToBoard.innerText = "Es tu turno ";
            if(puntosDelJugador >= 0){ //fast repair
                const button5 = document.getElementById('button-5');
                button5.addEventListener("click",FastRepair);
                document.getElementById("MisPuntos").textContent = puntosDelJugador;
                console.log(arrayDeBarcosArreglados);
            }

            if(puntosDelJugador >= 0 && turnosDelJugador >= turnosRecargaEMP){ //EMP
                const button6 = document.getElementById('button-6');
                button6.addEventListener('click', function(event){
                    event.preventDefault();
                    const messageToBoard = document.getElementById("notice");
                    messageToBoard.style.visibility = "visible";
                    messageToBoard.innerText = "Pulsa en algun nombre al quien quieres aplicar el PEM";
                    seleccionarAtacarEnemigoConEMP(currentPlayerTotal);
                    puntosDelJugador = puntosDelJugador -25;
                    document.getElementById("MisPuntos").textContent = puntosDelJugador;
                });

            }
            if(turnosDelJugador == turnosDelJugadorEnEMP){
                const powersSection = document.getElementById('powers');
                powersSection.classList.remove('hidden');
            }

            if(puntosDelJugador >= 0){ //DefensiveShield
                const button3 = document.getElementById('button-3');
                button3.addEventListener('click', () => DefensiveShield(currentPlayerTotal));
                puntosDelJugador = puntosDelJugador -15;
                document.getElementById("MisPuntos").textContent = puntosDelJugador;
            } 

            if(turnosDelJugador == turnosDelJugadorEnShield){
                const celdasProtegidas = document.querySelectorAll('.grid.protected');
                celdasProtegidas.forEach(celda => {
                    celda.classList.remove('protected');
                });
                if(gameId === ""){
                    socket.send(JSON.stringify({ type: 'diseableShield', gameId: inputId, playerName: currentPlayerTotal}));
                }else if(inputId === ""){
                    socket.send(JSON.stringify({ type: 'diseableShield', gameId: gameId, playerName: currentPlayerTotal}));
                }
            }

            if(puntosDelJugador >= 0){ //SeaMine
                const button2 = document.getElementById('button-2');
                button2.addEventListener('click', () => SeaMine(currentPlayerTotal));
                puntosDelJugador = puntosDelJugador -5;
                document.getElementById("MisPuntos").textContent = puntosDelJugador;
            }

            if(puntosDelJugador >= 0){ //Sonar
                const button0 = document.getElementById('button-0');
                button0.addEventListener('click', function(event){
                    event.preventDefault();
                    const messageToBoard = document.getElementById("notice");
                    messageToBoard.style.visibility = "visible";
                    messageToBoard.innerText = "Pulsa en algun nombre al quien quieres aplicar el sonar";
                    dirigirSonar(currentPlayerTotal);
                    puntosDelJugador = puntosDelJugador - 5;
                    document.getElementById("MisPuntos").textContent = puntosDelJugador;
                })
            }

            if(puntosDelJugador >= 0){ //CruiserMisile
                const button4 = document.getElementById('button-4');
                button4.addEventListener("click", () => CruiserMisile(currentPlayerTotal));
                document.getElementById("MisPuntos").textContent = puntosDelJugador;
            }

            if(puntosDelJugador >= 0){ //airstrike
                const button1 = document.getElementById('button-1');
                button1.addEventListener('click', function(event){
                    event.preventDefault();
                    const messageToBoard = document.getElementById("notice");
                    messageToBoard.style.visibility = "visible";
                    messageToBoard.innerText = "Pulsa en algun nombre al quien quieres aplicar el airstrike";
                    seleccionarAtacarEnemigoConAirStrike(currentPlayerTotal);
                    puntosDelJugador = puntosDelJugador -25;
                    document.getElementById("MisPuntos").textContent = puntosDelJugador;
                });
            }
            console.log(turnosDelJugador);
            turnosDelJugador++;
        }else{
            usoMinaTurno = false;
            const messageToBoard = document.getElementById("noticeTurn");
            messageToBoard.innerText = "No es tu turno ";
            messageToBoard.style.visibility = "visible";
        }
        const messageToBoard = document.getElementById("message");
        messageToBoard.innerText = "Es el turno de " + currentPlayer + "#" + currentPlayerId;
    }

    if(message.type === "move"){
        objective = message.target;
        move = message.move;
        let jugadorAutor = message.autor;
        let idjugadorAutor = message.autorId;
        let usernameConId = username+"#"+idjugadorLocal;
        console.log(usernameConId);
        console.log(username);
        if(objective == usernameConId) {
            console.log("me dispararon");
            compararYAnadirHit(objective,move);   
            const resultado = buscarCoincidencia(move);
            console.log(resultado);
            if (resultado) {
                if(gameId === ""){
                    socket.send(JSON.stringify({ type: 'notifyHit', gameId: inputId, move: move , playerName: objective, autor:jugadorAutor,autorId:idjugadorAutor}));
                }else if(inputId === ""){
                    socket.send(JSON.stringify({ type: 'notifyHit', gameId: gameId, move: move , playerName: objective, autor:jugadorAutor,autorId:idjugadorAutor}));
                }
                const messageToBoard = document.getElementById("notice");
                messageToBoard.style.visibility = "visible";
                messageToBoard.innerText = "El jugador " + jugadorAutor+"#"+ idjugadorAutor + " ha hecho un disparo en "+ move + " a " + objective + " y dio en un barco";
                const label = comprobarLabel(objective.slice(-3));
                document.getElementById("p"+label+"@"+move).classList.add('hit');
            } else {
                if(gameId === ""){
                    socket.send(JSON.stringify({ type: 'notifyFail', gameId: inputId, move: move , playerName: objective, autor:jugadorAutor,autorId:idjugadorAutor}));
                }else if(inputId === ""){
                    socket.send(JSON.stringify({ type: 'notifyFail', gameId: gameId, move: move , playerName: objective, autor:jugadorAutor,autorId:idjugadorAutor}));
                }
                const messageToBoard = document.getElementById("notice");
                messageToBoard.style.visibility = "visible";
                messageToBoard.innerText = "El jugador " + jugadorAutor+"#"+ idjugadorAutor + " ha hecho un disparo en "+ move + " a " + objective + " y hacia el mar";
                const label = comprobarLabel(objective.slice(-3));
                document.getElementById("p"+label+"@"+move).classList.add('miss');
                puntosDelJugador = puntosDelJugador + 1;
                document.getElementById("MisPuntos").textContent = puntosDelJugador;
            }
        }else{
            console.log("Le dispararon a "+ objective);
            console.log("no me dispararon");
            compararYAnadirHit(objective,move);
        }
        buscarBarcosDestruidos();
        console.log(clasesDeBarcos);
        if(!estaVacio(clasesDeBarcos)){
            console.log(clasesDeBarcos);
            enviarBarcosDestruidosAlServidor(clasesDeBarcosDestruidos,username,idjugadorLocal);
            clasesDeBarcosDestruidos = [];
        }else{
            perdedorAnunciar(username,idjugadorLocal);
            mostrarMensajeExito();
        }
    }

    if(message.type == "powerUp"){        
        if(message.powerUp == "fast repair"){
            let arrayDeReparacion = message.move;
            let jugadorReparar = message.playerNickname;
            console.log(arrayDeReparacion);
            let info2 = document.getElementById("info-2").textContent;
            let info3 = document.getElementById("info-3").textContent;
            let info4 = document.getElementById("info-4").textContent;
            if(info2 == jugadorReparar){
                let p2 = "p2";
                repararEnOtroLado(arrayDeReparacion,p2);
            }else if(info3 == jugadorReparar){
                let p3 = "p3";
                repararEnOtroLado(arrayDeReparacion,p3);
            }else if(info4 == jugadorReparar){
                let p4 = "p4";
                repararEnOtroLado(arrayDeReparacion,p4);
            }
        }
        
        if(message.powerUp == "emp attack"){
            let jugadorEMP = message.target
            let jugadorEMPAutor = message.playerNickname;
            let usernameFull = username+"#"+idjugadorLocal;
            if(jugadorEMP == usernameFull){
                let messageToBoard = document.getElementById("notice");
                messageToBoard.style.visibility = "visible";
                messageToBoard.innerText = "El jugador " + jugadorEMPAutor+"#"+ idjugadorLocal + " ha activado el EMP y afecto al juagador "+ jugadorEMP;
                StrikeEMP();
            }
            else{
                let messageToBoard = document.getElementById("notice");
                messageToBoard.style.visibility = "visible";
                messageToBoard.innerText = "El jugador " + jugadorEMPAutor+"#"+ idjugadorLocal + " ha activado el EMP y afecto al juagador "+ jugadorEMP;
            }
        }

        if(message.powerUp == "sea mine"){
            let jugadorShieded = message.playerNickname;
            let escudoArray = message.move;
            console.log(escudoArray);
            console.log(jugadorShieded);
            let encontrar = "";
            let info2 = document.getElementById("info-2");
            let info3 = document.getElementById("info-3");
            let info4 = document.getElementById("info-4");
            if(info2 && info2.textContent == jugadorShieded){
                const encontrar = "p2@" + escudoArray; 
                const casilla = document.getElementById(encontrar);
                if (casilla) {
                    casilla.classList.add('Mine');
                } else {
                    console.log("No se encontró la casilla con ID: " + encontrar);
                }
            }
            if(info3 && info3.textContent == jugadorShieded){
                encontrar = "p3@"+escudoArray;
                let casilla = document.getElementById(encontrar)
                if(casilla){
                    casilla.classList.add('Mine');
                }else{
                    console.log("No se encontro la casilla");
                }
            }
            if(info4 && info4.textContent == jugadorShieded){
                encontrar = "p4@"+escudoArray;
                let casilla = document.getElementById(encontrar)
                if(casilla){
                    casilla.classList.add('Mine');
                }else{
                    console.log("No se encontro la casilla");
                }
            }
        }

        if(message.powerUp == "defensive shield"){
            let jugadorShieded = message.playerNickname;
            let escudoArray = message.move;
            let encontrar = "";
            let info2 = document.getElementById("info-2");
            let info3 = document.getElementById("info-3");
            let info4 = document.getElementById("info-4");
            if(info2 && info2.textContent == jugadorShieded){
                for (let recorrer of escudoArray) {
                    const encontrar = "p2@" + recorrer; 
                    const casilla = document.getElementById(encontrar);
                    if (casilla) {
                        casilla.classList.add('protected');
                    } else {
                        console.log("No se encontró la casilla con ID: " + encontrar);
                    }
                }
            }
            if(info3 && info3.textContent == jugadorShieded){
                for(let recorrer of escudoArray){
                    encontrar = "p3@"+recorrer;
                    let casilla = document.getElementById(encontrar)
                    if(casilla){
                        casilla.classList.add('protected');
                    }else{
                        console.log("No se encontro la casilla");
                    }
                }
            }
            if(info4 && info4.textContent == jugadorShieded){
                for(let recorrer of escudoArray){
                    encontrar = "p4@"+recorrer;
                    let casilla = document.getElementById(encontrar)
                    if(casilla){
                        casilla.classList.add('protected');
                        encontrar = "";
                    }else{
                        console.log("No se encontro la casilla");
                    }
                }
            }
            
        }

        if(message.powerUp == "sonar"){
            let jugadorSonar = message.target;
            let jugadorSonarAutor = message.playerNickname;
            let gameid = message.gameId;
            let usernameFull = username+"#"+idjugadorLocal;
            if(jugadorSonar == usernameFull){
                let messageToBoard = document.getElementById("notice");
                messageToBoard.style.visibility = "visible";
                messageToBoard.innerText = "El jugador " + jugadorSonarAutor + " ha activado el sonar para "+ jugadorSonar;
                Sonar();
                socket.send(JSON.stringify({ type: 'notifySonar', gameId: gameid, move: posicionSonar , playerName: jugadorSonar, autor:jugadorSonarAutor}));
            }
        }

        if(message.powerUp == "cruiser misile"){
            let jugadorAutor = message.playerNickname;
            let jugadorTarget = message.target;
            let move = message.move;
            let usernameFull = username+"#"+idjugadorLocal;
            console.log(usernameFull);
            console.log(jugadorTarget);
            if(jugadorTarget == usernameFull){
                let info1 = document.getElementById("info-1");
                if(info1 && info1.textContent == jugadorTarget){
                    for(let casilla of move){
                        casilla = casilla.replace("p2", "p1")
                        console.log(casilla);
                        if(casilla){
                            if(document.getElementById(casilla).classList.contains('occupied')){
                                document.getElementById(casilla).classList.add('hit');
                                
                            }else{
                                document.getElementById(casilla).classList.add('miss');
                            }
                            document.getElementById(casilla).classList.add('no-click');
                        }else{
                            console.log("No se encontro la casilla");
                        }
                    }
                }
            }
            let info2 = document.getElementById("info-2");
            let info3 = document.getElementById("info-3");
            let info4 = document.getElementById("info-4");
            if(info2 && info2.textContent == jugadorTarget){
                for(let casilla of move){
                    if(casilla){
                        if(document.getElementById(casilla).classList.contains('occupied')){
                            document.getElementById(casilla).classList.add('hit');
                            
                        }else{
                            document.getElementById(casilla).classList.add('miss');
                        }
                        document.getElementById(casilla).classList.add('no-click');
                    }else{
                        console.log("No se encontro la casilla");
                    }
                }
            }
            if(info3 && info3.textContent == jugadorTarget){
                for(let casilla of move){
                    if(casilla){
                        if(document.getElementById(casilla).classList.contains('occupied')){
                            document.getElementById(casilla).classList.add('hit');
                            
                        }else{
                            document.getElementById(casilla).classList.add('miss');
                        }
                        document.getElementById(casilla).classList.add('no-click');
                    }else{
                        console.log("No se encontro la casilla");
                    }
                }
            }
            if(info4 && info4.textContent == jugadorTarget){
                for(let casilla of move){
                    if(casilla){
                        if(document.getElementById(casilla).classList.contains('occupied')){
                            document.getElementById(casilla).classList.add('hit');
                            
                        }else{
                            document.getElementById(casilla).classList.add('miss');
                        }
                        document.getElementById(casilla).classList.add('no-click');
                    }else{
                        console.log("No se encontro la casilla");
                    }
                }
            }
            let messageToBoard = document.getElementById("notice");
            messageToBoard.style.visibility = "visible";
            messageToBoard.innerText = "El jugador " + jugadorAutor + " ha usado los misiles de los cruceros a "+ jugadorTarget;
        }
    }

    if(message.type == "notificationHit"){
        let notifyObjective = message.target;
        let notifyMove = message.move;
        let jugadorAutor = message.autor;
        let idjugadorAutor = message.autorId;
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "El jugador " + jugadorAutor+"#"+ idjugadorAutor + " ha hecho un disparo en "+ notifyMove + " a " + notifyObjective + " y dio en un barco";
        const label = comprobarLabel(objective.slice(-3));
        document.getElementById("p"+label+"@"+move).classList.add('hit');
        if (idjugadorAutor == idjugadorLocal){
            puntosDelJugador = puntosDelJugador + 2;
            document.getElementById("MisPuntos").textContent = puntosDelJugador;
        }
    }

    if(message.type == "notificationFail"){
        let notifyObjective = message.target;
        let notifyMove = message.move;
        let jugadorAutor = message.autor;
        let idjugadorAutor = message.autorId;
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "El jugador " + jugadorAutor+"#"+ idjugadorAutor + " ha hecho un disparo en "+ notifyMove + " a " + notifyObjective + " y hacia el mar";
        const label = comprobarLabel(objective.slice(-3));
        document.getElementById("p"+label+"@"+move).classList.add('miss');
        if (idjugadorAutor == idjugadorLocal){
            puntosDelJugador = puntosDelJugador + 1;
            document.getElementById("MisPuntos").textContent = puntosDelJugador;
        }
    }

    if(message.type == "notificationDestroy"){
        let notifyNickname = message.playerNickname;
        let notifyIdNickname = message.playerId;
        let notifyShip = message.shipDestroyed;
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "El jugador " + notifyNickname+"#"+notifyIdNickname + " tiene  el "+ notifyShip + " destruido";
    }

    if(message.type == "notificationLoser"){
        let playerLoser = message.playerNickname;
        let playerLoserId = message.playerId;
        let playerLoserTotal = playerLoser+"#"+playerLoserId;
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "El jugador " +  playerLoserTotal + " ha perdido";
        console.log("El jugador " +  playerLoserTotal + " ha perdido");
    }

    if(message.type == "notificationSonar"){
        let notifyMove = message.move;
        let jugadorAutor = message.autor;
        let jugadorSonar = message.target;
        let info2 = document.getElementById("info-2");
        let info3 = document.getElementById("info-3");
        let info4 = document.getElementById("info-4");
        if(info2 && info2.textContent == jugadorSonar){
            const encontrar = "p2@" + notifyMove; 
            const casilla = document.getElementById(encontrar);
            if (casilla) {
                casilla.classList.add('sonar');
            } else {
                console.log("No se encontró la casilla con ID: " + encontrar);
            }
        }
        if(info3 && info3.textContent == jugadorSonar){
            const encontrar = "p3@" + notifyMove; 
            const casilla = document.getElementById(encontrar);
            if (casilla) {
                casilla.classList.add('sonar');
            } else {
                console.log("No se encontró la casilla con ID: " + encontrar);
            }
        }
        if(info4 && info4.textContent == jugadorSonar){
            encontrar = "p4@"+notifyMove;
            let casilla = document.getElementById(encontrar)
            if(casilla){
                casilla.classList.add('sonar');
                encontrar = "";
            }else{
                console.log("No se encontro la casilla");
            }
        }
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "El jugador " + jugadorAutor + " ha activado el sonar para "+ jugadorSonar;
    }

    if(message.type == "notificationShield"){
        let notifyMove = message.move;
        let jugadorAutor = message.autor;
        let idjugadorAutor = message.autorId;
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "El jugador " + jugadorAutor+"#"+ idjugadorAutor + " ha hecho un disparo en "+ notifyMove + " y encima de un escudo";
    }

    if(message.type == "notificationHitMine"){
        let notifyMove = message.move;
        let jugadorAutor = message.autor;
        let idjugadorAutor = message.autorId;
        let jugadorExplotado = message.target;
        let usernameFull = username+"#"+idjugadorLocal;
        if(usernameFull == jugadorExplotado){
            if(document.getElementById("p1@"+notifyMove).classList.contains('occupied')){
                document.getElementById("p1@"+notifyMove).classList.add('hit');
            }else{
                document.getElementById("p1@"+notifyMove).classList.add('miss');
            }
            document.getElementById("p1@"+notifyMove).classList.add('no-click');
        }
        let info2 = document.getElementById("info-2");
        let info3 = document.getElementById("info-3");
        let info4 = document.getElementById("info-4");
        if(info2 && info2.textContent == jugadorExplotado){
            if(document.getElementById("p2@"+notifyMove).classList.contains('occupied')){
                document.getElementById("p2@"+notifyMove).classList.add('hit');
                
            }else{
                document.getElementById("p2@"+notifyMove).classList.add('miss');
            }
            document.getElementById("p2@"+notifyMove).classList.add('no-click');
        }

        if(info3 && info3.textContent == jugadorAutorFull){
            if(document.getElementById("p3@"+notifyMove).classList.contains('occupied')){
                document.getElementById("p3@"+notifyMove).classList.add('hit');
            }else{
                document.getElementById("p3@"+notifyMove).classList.add('miss');
            }
            document.getElementById("p3@"+notifyMove).classList.add('no-click');
        }

        if(info4 && info4.textContent == jugadorAutorFull){
            if(document.getElementById("p4@"+notifyMove).classList.contains('occupied')){
                document.getElementById("p4@"+notifyMove).classList.add('hit');
            }else{
                document.getElementById("p4@"+notifyMove).classList.add('miss');
            }
            document.getElementById("p4@"+notifyMove).classList.add('no-click');
        }
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "El jugador " + jugadorAutor+"#"+ idjugadorAutor + " ha hecho un disparo en "+ notifyMove + " y dio una mina de "+ jugadorExplotado;
    }

    if(message.type == "notificationDiseable"){
        let playerDiseable = message.playerName;
        let info2 = document.getElementById("info-2");
        let info3 = document.getElementById("info-3");
        let info4 = document.getElementById("info-4");
        if(info2 && info2.textContent == playerDiseable){
            const celdasProtegidas = document.querySelectorAll('.enemy.protected');
            celdasProtegidas.forEach(celda => {
                let idCelda = celda.getAttribute("id");
                let parteDeseada = idCelda.split('@')[0]; 
                console.log(parteDeseada);
              
                if(parteDeseada == "p2"){
                    celda.classList.remove('protected');
                }
            });
        }
        if(info3 && info3.textContent == playerDiseable){
            const celdasProtegidas = document.querySelectorAll('.enemy.protected');
            celdasProtegidas.forEach(celda => {
                let idCelda = celda.getAttribute("id");
                let parteDeseada = idCelda.split('@')[0]; 
                console.log(parteDeseada);
  
                if(parteDeseada == "p3"){
                    celda.classList.remove('protected');
                }
            });
        }
        if(info4 && info4.textContent == playerDiseable){
            const celdasProtegidas = document.querySelectorAll('.enemy.protected');
            celdasProtegidas.forEach(celda => {
                let idCelda = celda.getAttribute("id");
                let parteDeseada = idCelda.split('@')[0]; 
                console.log(parteDeseada);

                if(parteDeseada == "p4"){
                    celda.classList.remove('protected');
                }
            });
        }
    }

    if(message.type == "playerLeft"){
        let playerLeft = message.playerNickname;
        let playerLeftId = message.playerID;
        let playerLeftTotal = playerLeft+"#"+playerLeftId;
        let info1 = document.getElementById("info-1"); 
        let info2 = document.getElementById("info-2");
        let info3 = document.getElementById("info-3");
        let info4 = document.getElementById("info-4");
        if(info2 || info3 || info4){
            info1 = document.getElementById("info-1").textContent;
            info2 = document.getElementById("info-2").textContent;
            info3 = document.getElementById("info-3").textContent;
            info4 = document.getElementById("info-4").textContent;
            if(info1 == playerLeftTotal && info1){
                const desactivar = document.getElementsById("p1");
                desactivar.style.visibility = "hidden";
            }else if(info2 == playerLeftTotal && info2){
                const desactivar = document.getElementById("p2");
                desactivar.style.visibility = "hidden";
            }else if(info3 == playerLeftTotal && info3){
                const desactivar = document.getElementById("p3");
                desactivar.style.visibility = "hidden";
            }else if(info4 == playerLeftTotal && info4){
                const desactivar = document.getElementById("p4");
                desactivar.style.visibility = "hidden";
            }
        }
    }

    if(message.type == "playerLeft"  &&  message.playerCount == "1"){
        const playerList = message.players;
        console.log(playerList);
        const lastPlayer = playerList[0];
        let lastPlayerTotal = lastPlayer.nickname+"#"+lastPlayer.playerID;
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "El jugador " +  lastPlayerTotal + " ha ganado";
        mostrarMensajeExito2();
    }

    console.log("Received message:",message);
})

socket.addEventListener("error",function(){
    console.error("WebSocket error");
    socket.close();
});

socket.addEventListener("close",function(event){
    console.log("Disconnected from server");
});

const boton = document.getElementById("btn-1");
const input = document.getElementById("nickname-input");
const nicknameForm = document.getElementById("name-form");

const chooser = document.getElementById("chooser");
const creator = document.getElementById("creator");

boton.addEventListener("click",function(event){
    event.preventDefault();
    if(input.value){
        const barcos = document.querySelectorAll(".type");
        let cuentaFinal = revisarLosBarcos(barcos,barcosArray);
        if(cuentaFinal == 0){
            arrayPosicionesBarcos = buscarCeldasPorBarcos();
            console.log(arrayPosicionesBarcos);
            username = input.value.trim();
            nicknameForm.style.visibility = 'hidden';
            chooser.style.visibility = 'visible';
        }else{
            alert("Asegúrese de que todos sus barcos estén bien colocados.");
            return;
        }
    }
})

function revisarLosBarcos(elementos, barcosArray) {
    let cantidad = 0;

    elementos.forEach(elemento => {
        const clases = elemento.className;
        barcosArray.forEach(palabra => {
            if (clases.includes(palabra)) {
                cantidad++;
                console.log(cantidad);
                console.log(palabra);
            }
        });
    });

    if(cantidad===17){
        return 5;
    }else{
        return 0;
    }
}

const btnCreate = document.getElementById("create-game");
const btnJoin = document.getElementById("join-game");
const btnCancel = document.getElementById("btn-3");

const gameIdSpan = document.getElementById("game-id");

btnCreate.addEventListener("click",function(event){
    event.preventDefault();
    idjugadorLocal = generatePlayerId();
    socket.send(JSON.stringify({ type: 'create', playerName: username, playerid:idjugadorLocal }));
    socket.addEventListener("message",function(event){
        let message = {};
        message = JSON.parse(event.data);
        gameId = message.gameId;
        chooser.style.visibility = 'hidden';
        matching.style.visibility = 'hidden';
        creator.style.visibility = 'visible';
        gameIdSpan.innerText = gameId;
        if(message.playerCount == "2" && message.type === "playerJoined"){
            const contadorJugadores = document.getElementById("player-counter");
            contadorJugadores.innerText = "2";
        }
        else if(message.playerCount == "3" && message.type === "playerJoined" ){
            const contadorJugadores = document.getElementById("player-counter");
            contadorJugadores.innerText = "3";
        }else if(message.playerCount == "4" && message.type === "playerJoined"){
            const contadorJugadores = document.getElementById("player-counter");
            contadorJugadores.innerText = "4";
        }else if(message.playerCount == "1" && message.type === "playerLeft" && message.start === "false"){
            const contadorJugadores = document.getElementById("player-counter");
            contadorJugadores.innerText = "1";
        }
        btnCancel.addEventListener("click",function(event){
            event.preventDefault();
            socket.send(JSON.stringify({ type: 'leave', gameId}));
            window.location.reload();
        });
    })
})

const joined = document.getElementById("joined");
const matching = document.getElementById("matching");

btnJoin.addEventListener("click",function(event){{
    event.preventDefault();
    chooser.style.visibility = 'hidden';
    creator.style.visibility = 'hidden';
    joined.style.visibility = 'visible';
}});

const btnCancelJoin = document.getElementById("btn-2");

const btnJoinConfirm = document.getElementById("btn-4");

btnJoinConfirm.addEventListener("click",function(event){
    event.preventDefault();
    idjugadorLocal = generatePlayerId();
    inputId = document.getElementById("game-id-input").value.trim();
    console.log(inputId);
    if(inputId){
        socket.send(JSON.stringify({ type: 'join', gameId: inputId, playerName: username, playerid:idjugadorLocal }));
        socket.addEventListener("message",function(event){
            let message = {};
            message = JSON.parse(event.data);
            if(message.message === "Game not found"){
                alert("Game not found");
            }else if(message.message === "Game is full"){
                alert("Game is full");
            }else{
                joined.style.visibility = 'hidden';
                matching.style.visibility = 'visible';
            }
        });
    }
});

function recibirAlosJugadores(){
    if(gameId === ""){
        socket.send(JSON.stringify({ type: 'listAllPlayers',gameId: inputId}));
    }else if(inputId === ""){ 
        socket.send(JSON.stringify({ type: 'listAllPlayers',gameId: gameId}));
    }
}

btnCancelJoin.addEventListener("click",function(event){
    event.preventDefault();
    socket.send(JSON.stringify({ type: 'leave', gameId: inputId}));
    window.location.reload();
})

const btnReturnChooser = document.getElementById("btn-5");

btnReturnChooser.addEventListener("click",function(event){
    event.preventDefault();
    joined.style.visibility = 'hidden';
    creator.style.visibility = 'hidden';
    matching.style.visibility = 'hidden';
    chooser.style.visibility = 'visible';
});

const btnStart = document.getElementById("btn-start");
btnStart.addEventListener("click",function(event){
    event.preventDefault();
    if(!gameId){
        alert("No hay un juego creado. Por favor, crea un juego primero.");
        return;
    }
    socket.send(JSON.stringify({ type:'start', gameId }));
    socket.addEventListener("message",function(event){
        let message = {};
        message = JSON.parse(event.data);
        if(message.message === "Game not found"){
            alert("Game not found");
            console.log("Game not found");
            gameIdSpan.innerText = gameId;
        }else if(message.message === "Game already started"){
            //alert("Game already started");
            console.log("Game already started");
            gameIdSpan.innerText = gameId;
        }else if(message.message === "Not enough players to start"){
            alert("Not enough players to start");
            console.log("Not enough players to start");
            gameIdSpan.innerText = gameId;
        }
    });
});

function cambioDeEscenario(){
    let etiquetasSection = document.getElementById("ship-strategy");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("power-ups-info");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("name-form");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("chooser");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("creator");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("joined");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("matching");
    etiquetasSection.remove();

    const etiquetaMain = document.getElementById("main");

    etiquetasSection = document.createElement("section");
    etiquetasSection.setAttribute("class","the-player-2");
    etiquetasSection.setAttribute("id","p2");

    let etiquetasContent = document.createElement("span");
    etiquetasContent.setAttribute("class","info");
    etiquetasContent.setAttribute("id","info-2");
    etiquetasContent.innerText = "Enemy 1";
    etiquetasSection.appendChild(etiquetasContent);

    etiquetasContent = document.createElement("section");
    etiquetasContent.setAttribute("class","player-2 game board");
    etiquetasContent.setAttribute("id","boards-2");
    etiquetasSection.appendChild(etiquetasContent);

    etiquetaMain.appendChild(etiquetasSection);

    etiquetasSection = document.createElement("section");
    etiquetasSection.setAttribute("class","the-player-3");
    etiquetasSection.setAttribute("id","p3");

    etiquetasContent = document.createElement("span");
    etiquetasContent.setAttribute("class","info");
    etiquetasContent.setAttribute("id","info-3");
    etiquetasContent.innerText = "Enemy 2";
    etiquetasSection.appendChild(etiquetasContent);

    etiquetasContent = document.createElement("section");
    etiquetasContent.setAttribute("class","player-3 game board");
    etiquetasContent.setAttribute("id","boards-3");
    etiquetasSection.appendChild(etiquetasContent);

    etiquetaMain.appendChild(etiquetasSection);

    etiquetasSection = document.createElement("section");
    etiquetasSection.setAttribute("class","the-player-4");
    etiquetasSection.setAttribute("id","p4");

    etiquetasContent = document.createElement("span");
    etiquetasContent.setAttribute("class","info");
    etiquetasContent.setAttribute("id","info-4");
    etiquetasContent.innerText = "Enemy 3";
    etiquetasSection.appendChild(etiquetasContent);

    etiquetasContent = document.createElement("section");
    etiquetasContent.setAttribute("class","player-4 game board");
    etiquetasContent.setAttribute("id","boards-4");
    etiquetasSection.appendChild(etiquetasContent);

    etiquetaMain.appendChild(etiquetasSection);

    etiquetasSection = document.createElement("section");
    etiquetasSection.setAttribute("class","player-1 ships section");

    etiquetasContent = document.createElement("h2");
    etiquetasContent.innerText = "Battle Radio";
    etiquetasSection.appendChild(etiquetasContent);

    etiquetasContent = document.createElement("p");
    etiquetasContent.setAttribute("class","message radio");
    etiquetasContent.setAttribute("id","message");
    etiquetasContent.innerText = "no message available";
    etiquetasSection.appendChild(etiquetasContent);

    etiquetasContent = document.createElement("p");
    etiquetasContent.setAttribute("class","turn");
    etiquetasContent.setAttribute("id","noticeTurn");
    etiquetasContent.innerText = "no notice available";
    etiquetasSection.appendChild(etiquetasContent);

    etiquetasContent = document.createElement("p");
    etiquetasContent.setAttribute("class","notice radio");
    etiquetasContent.setAttribute("id","notice");
    etiquetasContent.innerText = "no notice available";
    etiquetasSection.appendChild(etiquetasContent);

    let num = 0;

    etiquetaMain.appendChild(etiquetasSection);

    etiquetasSection = document.createElement("section");
    etiquetasSection.setAttribute("class","player-1 power ups section");
    etiquetasSection.setAttribute("id","powers");

    etiquetasContent = document.createElement("h2");
    etiquetasContent.innerHTML = "Special Attacks points:<span id='MisPuntos' >0</span>";
    etiquetasSection.appendChild(etiquetasContent);

    etiquetasContent = document.createElement("ul");
    etiquetasContent.setAttribute("class","power ups option");
    etiquetasSection.appendChild(etiquetasContent);

    let powerUps = ["power-up sonar","power-up aircraft-strike","power-up sea-mine","power-up defensive-shield","power-up cruiser-misile","power-up fast-repair","power-up emp-strike"];

    let powerType = ["Sonar ","Aircraft Strike ","Sea Mine ","Defensive Shield ","Cruiser Misile ","Fast Repair ","EMP Strike "];

    let points = ["5","10","5","15","15","10","25"];

    num = 0;

    for(let i=0;i<7;i++){
        let etiquetasListar = document.createElement("li");
        etiquetasListar.setAttribute("class",powerUps[num]);
        let etiquetasEnListar = document.createElement("button");
        etiquetasEnListar.setAttribute("class","power-up-buttons");
        etiquetasEnListar.setAttribute("id","button-"+i);
        etiquetasEnListar.innerHTML = powerType[num];
        let etiquetasSpan = document.createElement("span");
        etiquetasSpan.setAttribute("class","score");
        etiquetasSpan.innerText = points[num];
        etiquetasEnListar.appendChild(etiquetasSpan);
        etiquetasListar.appendChild(etiquetasEnListar);
        etiquetasContent.appendChild(etiquetasListar);
        num++;
    }

    etiquetaMain.appendChild(etiquetasSection);
    const link = document.getElementById("estilos");
    link.removeAttribute("href");
    link.setAttribute("href","../styles/battleship1vs3.css");
}

document.addEventListener("DOMContentLoaded", function() {
    const gridCells = document.getElementsByClassName("position grid");
    const ships = document.querySelectorAll(".ship"); // Selecciona todos los barcos
    let originalPosition = {};
    let shipLength;
    let tipo = "";
    let shipId;
    ships.forEach(ship => {
        ship.addEventListener("dragstart", function(event) {
            const clases = event.target.classList; // Obtiene todas las clases del barco

            if (clases.contains("aircraft")) {
                tipo = "aircraft";
                shipLength = 5;
                shipId = "ship-0"
            } else if (clases.contains("battleship")) {
                tipo = "battleship";
                shipLength = 4;
                shipId = "ship-1"
            } else if (clases.contains("cruiser")) {
                tipo = "cruiser";
                shipLength = 3;
                shipId = "ship-2"
            } else if (clases.contains("submarine")) {
                tipo = "submarine";
                shipLength = 3;
                shipId = "ship-3"
            } else if (clases.contains("destroyer")) {
                tipo = "destroyer";
                shipLength = 2;
                shipId = "ship-4"
            }
            //console.log(tipo); // Muestra el tipo de barco encontrado en la consola
        });
    });


    ships.forEach(ship => {
        ship.addEventListener("dragstart", function(event) {
            originalPosition = { left: ship.style.left, top: ship.style.top };
            event.dataTransfer.setData("text/plain", event.target.id);
            setTimeout(() => {
                ship.style.display = "none"; // Esconde el barco mientras se arrastra
            }, 0);
        });

        ship.addEventListener("dragend", function(event) {
            ship.style.display = "block"; // Muestra el barco después de arrastrar
            ship.style.left = originalPosition.left;
            ship.style.top = originalPosition.top;
        });
    });

    Array.from(gridCells).forEach(cell => {
        cell.addEventListener("dragover", function(event) {
            event.preventDefault();
        });

        cell.addEventListener("drop", function(event) {
            event.preventDefault();
            const data = event.dataTransfer.getData("text");
            const ship = document.getElementById(data);
            const startCell = event.target;

            ship.style.display = "block"; // Muestra el barco cuando se suelta

            if (startCell && startCell.classList.contains("position")) {
                const index = Array.from(gridCells).indexOf(startCell);
                const isHorizontal = ship.id.includes("horizontal");

                if (isHorizontal && index % 10 <= 10 - shipLength) { // Verifica si el barco cabe en la fila
                    let canPlaceShip = true;
                    for (let i = 0; i < shipLength; i++) {
                        if (gridCells[index + i].classList.contains("occupied")) {
                            canPlaceShip = false;
                            break;
                        }
                    }

                    if (canPlaceShip) {
                        // Previsualizar el barco en la cuadrícula
                        for (let i = 0; i < shipLength; i++) {
                            const cell = gridCells[index + i];
                            if (cell) {
                                cell.classList.add("preview");
                            }
                        }

                        setTimeout(() => {
                            const confirmPlacement = confirm("¿Quieres colocar el barco en esta posición?");
                            if (confirmPlacement) {
                                const div = document.getElementById(tipo + "-seccion"); 
                                div.classList.add("hidden");
                                let letra = startCell.id.charAt(startCell.id.length - 2);
                                let numero = startCell.id.charAt(startCell.id.length - 1);
                                if(letra === "1"){
                                    letra = startCell.id.charAt(startCell.id.length - 3);
                                    numero = "10";
                                }
                                generarBarcosPosicion("horizontal", letra, numero, tipo); // Cambia el tipo de barco según sea necesario
                                for (let i = 0; i < shipLength; i++) {
                                    const cell = gridCells[index + i];
                                    if (cell) {
                                        cell.classList.remove("preview");
                                        cell.classList.add("occupied");
                                    }
                                }
                                ship.style.display = "none"; // Oculta el barco una vez colocado
                            } else {
                                // Restaurar la posición original del barco
                                ship.style.left = originalPosition.left;
                                ship.style.top = originalPosition.top;

                                // Eliminar la previsualización
                                for (let i = 0; i < shipLength; i++) {
                                    const cell = gridCells[index + i];
                                    if (cell) {
                                        cell.classList.remove("preview");
                                    }
                                }
                            }
                        }, 0);
                    } else {
                        alert("No se puede colocar el barco en esta posición");
                    }
                } else if (!isHorizontal && Math.floor(index / 10) <= 10 - shipLength){
                    let canPlaceShip = true;
                    for (let i = 0; i < shipLength; i++) {
                        if (gridCells[index + i * 10].classList.contains("occupied")) {
                            canPlaceShip = false;
                            break;
                        }
                    }

                    if (canPlaceShip) {
                        // Previsualizar el barco en la cuadrícula
                        for (let i = 0; i < shipLength; i++) {
                            const cell = gridCells[index + i * 10];
                            if (cell) {
                                cell.classList.add("preview");
                            }
                        }

                        setTimeout(() => {
                            const confirmPlacement = confirm("¿Quieres colocar el barco en esta posición?");
                            if (confirmPlacement) {
                                const div = document.getElementById(tipo + "-seccion"); 
                                div.classList.add("hidden");
                                const letra = startCell.id.charAt(startCell.id.length - 2);
                                const numero = startCell.id.charAt(startCell.id.length - 1);
                                generarBarcosPosicion("vertical", letra, numero, tipo); // Cambia el tipo de barco según sea necesario
                                for (let i = 0; i < shipLength; i++) {
                                    const cell = gridCells[index + i * 10];
                                    if (cell) {
                                        cell.classList.remove("preview");
                                        cell.classList.add("occupied");
                                    }
                                }   
                                ship.style.display = "none"; // Oculta el barco una vez colocado
                            } else {
                                // Restaurar la posición original del barco
                                ship.style.left = originalPosition.left;
                                ship.style.top = originalPosition.top;

                                // Eliminar la previsualización
                                for (let i = 0; i < shipLength; i++) {
                                    const cell = gridCells[index + i * 10];
                                    if (cell) {
                                        cell.classList.remove("preview");
                                    }
                                }
                            }
                        }, 0);
                    } else {
                        alert("No se puede colocar el barco en esta posición");
                    }
                } else {
                    alert("El barco no cabe en esta posición");
                }
            }
        });
    });
});

function generarTablaJugador1(){
    const div = document.getElementById("boards-1");
    let numCol = 0;
    let numRow = 1;
    let num = 0;
    let num2 = 0;
    const idArrayHeader = ["p1@","p1@a","p1@b","p1@c","p1@d","p1@e","p1@f","p1@g","p1@h","p1@i","p1@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(let i=0;i<11;i++){
        if(i==0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                div1.setAttribute("class","game board header ally row-0 col-"+numCol);
                div1.setAttribute("id",idArrayHeader[num]);
                if(j>0){
                    div1.innerHTML = letterArrayHeader[num];
                    num++;
                }
                div.appendChild(div1);
                numCol++;
            }
            num=1;
            numCol=0;
        }

        if(i>0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header ally row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div1.innerHTML = num;
                    div.appendChild(div1);
                }
                else if(j>0){
                    div1.setAttribute("class","position grid row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div.appendChild(div1);
                }
                numCol++;
                num2++;
            }
            numRow++;
            num++;
            numCol=0;
            num2=0;
        }
    }
}

function generarBarcosPosicion(posicion,letras,numeros,tipoDeBarco){
    console.log(tipoDeBarco);
    if(posicion == "horizontal"){
        numTitle=1;
        if(tipoDeBarco == "destroyer"){
            for(let i=0;i<2;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","destroyer","title-"+numTitle);
                letras = siguienteLetra(letras);
                numTitle++;
            }
        }
        else if(tipoDeBarco == "submarine"){
            for(let i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","submarine","title-"+numTitle);
                letras = siguienteLetra(letras);
                numTitle++;
            }
        }
        else if(tipoDeBarco == "cruiser"){
            for(let i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","cruiser","title-"+numTitle);
                letras = siguienteLetra(letras);
                numTitle++;
            }
        }
        else if(tipoDeBarco == "battleship"){
            for(let i=0;i<4;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","battle","title-"+numTitle);
                letras = siguienteLetra(letras);
                numTitle++;
            } 
        }
        else if(tipoDeBarco == "aircraft"){
            for(let i=0;i<5;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","aircraft","title-"+numTitle);
                letras = siguienteLetra(letras);
                numTitle++;
            } 
        }
    }
    else if(posicion == "vertical"){
        numTitle=1;
        if(tipoDeBarco == "destroyer"){
            for(let i=0;i<2;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","destroyer","title-"+numTitle,"vertical");
                numeros++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "submarine"){
            for(let i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","submarine","title-"+numTitle,"vertical");
                numeros++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "cruiser"){
            for(let i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","cruiser","title-"+numTitle,"vertical");
                numeros++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "battleship"){
            for(let i=0;i<4;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","battle","title-"+numTitle,"vertical");
                numeros++;
                numTitle++;
            } 
        }
        else if(tipoDeBarco == "aircraft"){
            for(let i=0;i<5;i++){
                let casilla = document.getElementById("p1@"+letras+numeros);
                casilla.classList.add("type","aircraft","title-"+numTitle,"vertical");
                numeros++;
                numTitle++;
            } 
        }
    }
}

function siguienteLetra(letra) {
    const codigoAscii = letra.charCodeAt(0); // Obtiene el código ASCII de la letra
    let siguienteCodigoAscii;
    siguienteCodigoAscii = codigoAscii + 1; // Incrementa el código ASCII para obtener la siguiente letra
    return String.fromCharCode(siguienteCodigoAscii); 
}

function buscarCeldasPorBarcos() {
    const tiposDeBarcos = ["destroyer", "submarine", "cruiser", "battle", "aircraft"];
    const celdasPorTipo = {
        destroyer: [],
        submarine: [],
        cruiser: [],
        battle: [],
        aircraft: []
    };
    let celdas = document.querySelectorAll(".grid");
    celdas.forEach(celda => {
        tiposDeBarcos.forEach(tipo => {
            if (celda.classList.contains(tipo)) {
                const idCelda = celda.id;
                const penultimoDigito = idCelda.charAt(idCelda.length - 2);
                let posicion;
                if (penultimoDigito === '1') {
                    posicion = idCelda.slice(-3);
                } else {
                    posicion = idCelda.slice(-2);
                }
                if (celdasPorTipo[tipo]) { 
                    celdasPorTipo[tipo].push(posicion); 
                } else { 
                    console.log(`Tipo de barco desconocido: ${tipo}`); 
                }
            }
        });
    });
    return celdasPorTipo;
}

function buscarCoincidencia(stringBuscado) {
    for (let tipo in arrayPosicionesBarcos) {
        const posiciones = arrayPosicionesBarcos[tipo];
        const indice = posiciones.indexOf(stringBuscado);
        if (indice !== -1) {
            return {
                tipo: tipo,
                indice: indice
            };
        }
    }
    return null;
}

function buscarBarcosDestruidos() {
    const celdasOcupadas = document.querySelectorAll(".occupied");
    let barcoEncontrado = false;
    let vivo = false;
    clasesDeBarcos.forEach(clase => {
        celdasOcupadas.forEach(celda => {
            if (celda.classList.contains(clase) && celda.classList.contains("hit")) {
                barcoEncontrado = true
            } else if (celda.classList.contains(clase)){
                vivo = true;
            }
        });
        if (barcoEncontrado && !vivo) {
            console.log(`Barco ${clase} esta destruido`);
            clasesDeBarcos = clasesDeBarcos.filter(item => item !== clase);
            clasesDeBarcosDestruidos.push(clase);
            console.log(clasesDeBarcosDestruidos);
        }
        vivo = false;
        barcoEncontrado = false;
    });
}

function estaVacio(array) {
    return Array.isArray(array) && array.length === 0;
}

function mostrarMensajeExito() {
    const overlay = document.createElement("div");
    overlay.className = 'overlay';

    const messageBox = document.createElement("div");
    messageBox.className = 'message-box';

    const messageTitle = document.createElement('h2');
    messageTitle.textContent = 'Perdiste';

    const okButton = document.createElement('button');
    okButton.id = 'okButton';
    okButton.innerText = 'OK';
    okButton.addEventListener('click', function() {
        overlay.remove();
        window.location.reload();  
    });

    messageBox.appendChild(messageTitle);
    messageBox.appendChild(okButton);

    overlay.appendChild(messageBox);

    const main = document.getElementById('main');
    main.appendChild(overlay);
}

function mostrarMensajeExito2() {
    const overlay = document.createElement("div");
    overlay.className = 'overlay';

    const messageBox = document.createElement("div");
    messageBox.className = 'message-box';

    const messageTitle = document.createElement('h2');
    messageTitle.textContent = 'Ganaste';

    const okButton = document.createElement('button');
    okButton.id = 'okButton';
    okButton.innerText = 'OK';
    okButton.addEventListener('click', function() {
        overlay.remove();
        window.location.reload();  
    });

    messageBox.appendChild(messageTitle);
    messageBox.appendChild(okButton);

    overlay.appendChild(messageBox);

    const main = document.getElementById('main');
    main.appendChild(overlay);
}

function comprobarLabel(ultimosTresCaracteres) {
    const ids = ['info-1', 'info-2', 'info-3', 'info-4'];
    for (let id of ids) {    
        const label = document.getElementById(id); 
        if (label && label.textContent.trim().endsWith(ultimosTresCaracteres)) {
            return id.slice(-1); 
        }
    }
    console.log("Hubo un error innesperado");
    return null; 
}

let clasesBarcosFastRepair = clasesDeBarcos;

function repararEnOtroLado(arrayDeReparar,jugadorP){
    console.log(arrayDeReparar);
    for(let i=0 ; i<arrayDeReparar.length; i++){
        let casilla = document.getElementById(jugadorP+"@"+arrayDeReparar[i]);
        if(casilla){
            casilla.classList.remove("no-click");
            casilla.classList.remove("hit");
        }else{
            console.log("La casilla no existe");
        }
       
    }
}

function FastRepair() {
    const celdasOcupadas = document.querySelectorAll('.grid.occupied');
    const indicesAleatorios = [];
    let salir = false;
    celdasOcupadas.forEach(celda => {
        const tieneBarco = clasesBarcosFastRepair.some(clase => celda.classList.contains(clase));
        if (tieneBarco) {
            const messageToBoard = document.getElementById("notice");
            messageToBoard.style.visibility = "visible";
            messageToBoard.innerText = "Elige un barco a reparar y sino dispara al enemigo";
            celda.addEventListener('click', () => {
                let claseBarcoEncontrada = null;
                for (const clase of clasesBarcosFastRepair) {
                    if (celda.classList.contains(clase)) {
                        claseBarcoEncontrada = clase;
                        break; 
                    }
                }
                if (claseBarcoEncontrada) {
                    const celdasConBarco = document.querySelectorAll(`.grid.${claseBarcoEncontrada}`);  
                    let num=0;
                    
                    celdasConBarco.forEach(celda => {
                        if (celda.classList.contains('no-click') && celda.classList.contains('hit')) {
                            num++
                        }
                    });
                    if (celdasConBarco.length < 4) {
                        celdasConBarco.forEach(celda => {
                            if(num != 0){
                                if (celda.classList.contains('no-click') && celda.classList.contains('hit')) {
                                    indicesAleatorios.push(celda.getAttribute("id").split("@")[1]);
                                    celda.classList.remove('no-click', 'hit');
                                }
                            } else {
                                messageToBoard.style.visibility = "visible";
                                messageToBoard.innerText = "Este barco no necesita reparaciones";
                                salir = true;
                            }
                        });
                        arrayDeBarcosArreglados = indicesAleatorios;
                        console.log(arrayDeBarcosArreglados);
                    } else {
                        if(num != 0){
                            if(num > 2){
                                num = 2;
                            }
                            while (indicesAleatorios.length < num) {
                                const indice = Math.floor(Math.random() * celdasConBarco.length);
                                const celdaAleatoria = celdasConBarco[indice];
                                if (!indicesAleatorios.includes(indice) && celdaAleatoria.classList.contains('no-click') && celdaAleatoria.classList.contains('hit')) {
                                    indicesAleatorios.push(indice);
                                    arrayDeBarcosArreglados.push(celdaAleatoria.getAttribute("id"));
                                }
                            }   
                        } else {
                            messageToBoard.style.visibility = "visible";
                            messageToBoard.innerText = "Este barco no necesita reparaciones";
                            salir = true;
                        }
                        if(salir == false){
                            indicesAleatorios.forEach(indice => {
                                const celdaDestruida = celdasConBarco[indice];
                                celdaDestruida.classList.remove('no-click', 'hit');
                            });
                        }
                    }
                    if(salir == false){
                        const indice = clasesBarcosFastRepair.indexOf(claseBarcoEncontrada);
                        if (indice !== -1) {
                            console.log(arrayDeBarcosArreglados);
                            clasesBarcosFastRepair.splice(indice, 1);
                            puntosDelJugador = puntosDelJugador - 10;
                            document.getElementById("MisPuntos").textContent = puntosDelJugador;
                        }
                        if(arrayDeBarcosArreglados.length > 0){
                            if(gameId === ""){
                                socket.send(JSON.stringify({ type: 'powerUp', gameId: inputId, playerName: currentPlayerTotal, powerUp:"fast repair",target:"none",   move:arrayDeBarcosArreglados ,ship:"none"}));
                            }else if(inputId === ""){
                                socket.send(JSON.stringify({ type: 'powerUp', gameId: gameId, playerName: currentPlayerTotal, powerUp:"fast repair",target:"none",   move:arrayDeBarcosArreglados ,ship:"none"}));
                            }
                        }
                    }
                } 
            });
        }

    });
}

function DefensiveShield(nombreDelDefendido) {
    const celdas = document.querySelectorAll('.grid');
    const messageToBoard = document.getElementById("notice");
    messageToBoard.style.visibility = "visible";
    messageToBoard.innerText = "Pulsar una casilla en tu tabla ";
    celdas.forEach(celda => {
        celda.addEventListener('click', () => {
            if(!EscudoDefensivoActivo){
                const id = celda.id; 
                console.log("ID clicada:", id);
                marcarCercanos(id,'protected');
                EscudoDefensivoActivo = true;
                turnosDelJugadorEnShield = 0;
                turnosDelJugadorEnShield = turnosDelJugador + 3;
                if(gameId === ""){
                    socket.send(JSON.stringify({ type: 'powerUp', gameId: inputId, playerName: nombreDelDefendido, powerUp:"defensive shield", target:"none", move:array3x3 ,ship:"none"}));
                }else if(inputId === ""){
                    socket.send(JSON.stringify({ type: 'powerUp', gameId: gameId, playerName: nombreDelDefendido, powerUp:"defensive shield", target:"none", move:array3x3 ,ship:"none"}));
                }
            } else {
                const messageToBoard = document.getElementById("notice");
                messageToBoard.style.visibility = "visible";
                messageToBoard.innerText = "Solo se puede usar una vez por partida ";
            }
        });
    });
}

function marcarCercanos(id,clase) {
    array3x3 = [];
    const [jugador, posicion] = id.split('@');
    const letra = posicion.charAt(0); 
    const numero = parseInt(posicion.slice(1)); 

    const letraIndex = letra.charCodeAt(0) - 'a'.charCodeAt(0); 
    const numeroIndex = numero - 1; 

    const posicionesRelativas = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1], [0, 0], [0, 1],
        [1, -1], [1, 0], [1, 1]
    ];

    posicionesRelativas.forEach(([dx, dy]) => {
        const nuevoX = letraIndex + dx;
        const nuevoY = numeroIndex + dy;

        if (nuevoX >= 0 && nuevoX < 10 && nuevoY >= 0 && nuevoY < 10) {
            const nuevaLetra = String.fromCharCode('a'.charCodeAt(0) + nuevoX);
            const nuevaNumero = nuevoY + 1; 
            const nuevaID = `${jugador}@${nuevaLetra}${nuevaNumero}`; 

            const celdaCercana = document.getElementById(nuevaID);
            if (celdaCercana) {
                celdaCercana.classList.add(clase);
            }
            array3x3.push(nuevaLetra + nuevaNumero);
        }
    });
    console.log(array3x3);
}

let isPowerUpSent = false;

function SeaMine(nombreDelDefendido) {
    const celdas = document.querySelectorAll('.grid');
    array3x3 = [];
    celdas.forEach(celda => {
        celda.addEventListener('click', () => {
            if (!usoMinaTurno && !isPowerUpSent) {
                const id = celda.id; 
                const parteDeseada = id.split('@')[1];
                celda.classList.add('Mine');
                array3x3.push(parteDeseada);
                usoMinaTurno = true;
                isPowerUpSent = true; // Marca que el power-up ha sido enviado
                console.log(array3x3);
                if (gameId === "") {
                    socket.send(JSON.stringify({ type: 'powerUpMine', gameId: inputId, playerName: nombreDelDefendido, powerUp: "sea mine", move: parteDeseada }));
                } else if (inputId === "") {
                    socket.send(JSON.stringify({ type: 'powerUpMine', gameId: gameId, playerName: nombreDelDefendido, powerUp: "sea mine", move: parteDeseada }));
                }
            } else {
                const messageToBoard = document.getElementById("notice");
                messageToBoard.style.visibility = "visible";
                messageToBoard.innerText = "Solo una mina por turno";
            }
        });
    });
}

function Sonar() {
    if (clasesDeBarcos.includes('submarine')) {
        const celdasOcupadas = document.querySelectorAll('.grid.occupied');
        const idsCeldasOcupadas = [];
        celdasOcupadas.forEach(celda => {
            idsCeldasOcupadas.push(celda.id);
        });
        let celdasValidas = idsCeldasOcupadas.filter(id => { 
            const celda = document.getElementById(id); 
            return !celda.classList.contains('hit') && !celda.classList.contains('protected') && !celda.classList.contains('sonar'); 
        });
        if (celdasValidas.length > 0) {
            let indiceAleatorio = ''; 
            let idSeleccionada = '';
            indiceAleatorio = Math.floor(Math.random() * celdasValidas.length);
            idSeleccionada = celdasValidas[indiceAleatorio];
            const [jugador, posicion] = idSeleccionada.split('@');
            document.getElementById(idSeleccionada).classList.add('sonar');
            posicionSonar = posicion;
        } else {
            const messageToBoard = document.getElementById("notice");
            messageToBoard.style.visibility = "visible";
            messageToBoard.innerText = "Sonar no pudo encontrar mas barcos :(";
        }
    } else {
        const messageToBoard = document.getElementById("notice");
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "Tu submarino ya esta destruido";
    }
}

function Explosion(id){
    const messageToBoard = document.getElementById("notice");
    const [jugador, posicion] = id.split('@');
    const letra = posicion.charAt(0); 
    const numero = parseInt(posicion.slice(1)); 
    let array=[];
    const letraIndex = letra.charCodeAt(0) - 'a'.charCodeAt(0); 
    const numeroIndex = numero - 1; 

    const posicionesRelativas = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1], [0, 0], [0, 1],
        [1, -1], [1, 0], [1, 1]
    ];
    posicionesRelativas.forEach(([dx, dy]) => {
        const nuevoX = letraIndex + dx;
        const nuevoY = numeroIndex + dy;

        if (nuevoX >= 0 && nuevoX < 10 && nuevoY >= 0 && nuevoY < 10) {
            const nuevaLetra = String.fromCharCode('a'.charCodeAt(0) + nuevoX);
            const nuevaNumero = nuevoY + 1; 
            const nuevaID = `${jugador}@${nuevaLetra}${nuevaNumero}`; 
            array.push(nuevaID);
        }
    });
    console.log(array);
    const arrayFiltrado = array.filter(id => { 
        const celda = document.getElementById(id); 
        return celda && !celda.classList.contains('hit') && !celda.classList.contains('protected'); 
    });
    console.log(arrayFiltrado);
    if (array.length === 0) {
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "No se pudo destruir nada porque ya está todo destruido o porque está protegido.";
    } else {
        let indiceAleatorio = Math.floor(Math.random() * arrayFiltrado.length);
        let elementoAleatorio = arrayFiltrado[indiceAleatorio];
        let celdaAleatoriaEscogida = document.getElementById(elementoAleatorio);
        celdaAleatoriaEscogida.classList.add("no-click");
        if(celdaAleatoriaEscogida.classList.contains('occupied')){
            celdaAleatoriaEscogida.classList.add('hit');
        }
    }
    array=[];
}

function obtenerCeldasCircundantes(id) {
    const [jugador, posicion] = id.split('@');
    const letra = posicion.charAt(0); 
    const numero = parseInt(posicion.slice(1)); 
    let array=[];
    const letraIndex = letra.charCodeAt(0) - 'a'.charCodeAt(0); 
    const numeroIndex = numero - 1; 

    const posicionesRelativas = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1], [0, 0], [0, 1],
        [1, -1], [1, 0], [1, 1]
    ];
    posicionesRelativas.forEach(([dx, dy]) => {
        const nuevoX = letraIndex + dx;
        const nuevoY = numeroIndex + dy;

        if (nuevoX >= 0 && nuevoX < 10 && nuevoY >= 0 && nuevoY < 10) {
            const nuevaLetra = String.fromCharCode('a'.charCodeAt(0) + nuevoX);
            const nuevaNumero = nuevoY + 1; 
            const nuevaID = `${jugador}@${nuevaLetra}${nuevaNumero}`; 
            array.push(nuevaID);
        }
    });
    const arrayFiltrado = array.filter(id => { 
        const celda = document.getElementById(id); 
        return celda && !celda.classList.contains('hit') && !celda.classList.contains('protected'); 
    });
    if (array.length === 0) {
        messageToBoard.style.visibility = "visible";
        messageToBoard.innerText = "No se pudo destruir nada porque ya está todo destruido o porque está protegido.";
    } else {
        return arrayFiltrado;
    }
}

function CruiserMisile(nombreDelDefendido) {
    estaUsandoPowerUp = true;
    console.log(estaUsandoPowerUp);
    document.querySelectorAll('.enemy').forEach(celda => { 
        celda.addEventListener('click', function(event) {
            event.preventDefault; 
            const idCelda = event.target.id; 
            const celdasAfectadas = obtenerCeldasCircundantes(idCelda);
            let objetivo = "";
            objetivo = document.getElementById("info-"+idCelda[1]).textContent;
            for (const elemento of celdasAfectadas) { 
                document.getElementById(elemento).classList.add('no-click');
                if(document.getElementById(elemento).classList.contains('occupied')){
                    document.getElementById(elemento).classList.add('hit');
                }
                console.log(elemento);
            }
            if(gameId === ""){
                socket.send(JSON.stringify({ type: 'powerUp', gameId: inputId, playerName: nombreDelDefendido, powerUp:"cruiser misile", target:objetivo, move:celdasAfectadas ,ship:"none"}));
            }else if(inputId === ""){
                socket.send(JSON.stringify({ type: 'powerUp', gameId: gameId, playerName: nombreDelDefendido, powerUp:"cruiser misile", target:objetivo, move:celdasAfectadas ,ship:"none"}));
            }
            estaUsandoPowerUp = false;
        }); 
    });
}

function obtenerCeldaAleatoria(celdas) {
    const indiceAleatorio = Math.floor(Math.random() * celdas.length);
    return celdas[indiceAleatorio];
}

function AircraftStrike(nombreDelDefendido,target,player) {
    const celdas = Array.from(document.querySelectorAll("."+player));
    let array = [];
    let arrayValido = [];
    celdas.forEach(celda => { 
        if (!celda.classList.contains('no-click') && !celda.classList.contains('protected')) {
            array.push(celda.id);
        } 
    });
    if (array.length < 5){
        array.forEach(elemento => { 
            arrayValido.push(elemento);
            document.getElementById(elemento).classList.add('no-click');
        }); 
    } else {
        let celdaAleatoria;
        for(let i=0; i<5; i++){
            arrayValido.push(celdaAleatoria);
            celdaAleatoria = obtenerCeldaAleatoria(array);
            document.getElementById(celdaAleatoria).classList.add('no-click');
        }
    }
    if(gameId === ""){
        socket.send(JSON.stringify({ type: 'powerUp', gameId: inputId, playerName: nombreDelDefendido, powerUp:"aircraft strike", target:target, move:arrayValido ,ship:"none"}));
    }else if(inputId === ""){
        socket.send(JSON.stringify({ type: 'powerUp', gameId: gameId, playerName: nombreDelDefendido, powerUp:"aircraft strike", target:target, move:arrayValido ,ship:"none"}));
    }
}

generarTablaJugador1();

function generarTablaJugador1(){
    const div = document.getElementById("boards-1");
    let numCol = 0;
    let numRow = 1;
    let num = 0;
    let num2 = 0;
    const idArrayHeader = ["p1@","p1@a","p1@b","p1@c","p1@d","p1@e","p1@f","p1@g","p1@h","p1@i","p1@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(i=0;i<11;i++){
        if(i==0){
            for(j=0;j<11;j++){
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
            for(j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header ally row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div1.innerHTML = num;
                    div.appendChild(div1);
                }
                else if(j>0){
                    div1.setAttribute("class","position row-"+numRow+" col-"+numCol);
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

function generarTablaJugador2(){
    const div = document.getElementById("boards-2");
    let numCol = 0;
    let numRow = 1;
    let num = 0; 
    let num2 = 0;
    const idArrayHeader = ["p2@","p2@a","p2@b","p2@c","p2@d","p2@e","p2@f","p2@g","p2@h","p2@i","p2@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(i=0;i<11;i++){
        if(i==0){
            for(j=0;j<11;j++){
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
            for(j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header enemy-1 row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div1.innerHTML = num;
                    div.appendChild(div1);
                }
                else if(j>0){
                    div1.setAttribute("class","position row-"+numRow+" col-"+numCol);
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
    for(i=0;i<11;i++){
        if(i==0){
            for(j=0;j<11;j++){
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
            for(j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header enemy-2 row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div1.innerHTML = num;
                    div.appendChild(div1);
                }
                else if(j>0){
                    div1.setAttribute("class","position row-"+numRow+" col-"+numCol);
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
    for(i=0;i<11;i++){
        if(i==0){
            for(j=0;j<11;j++){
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
            for(j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header enemy-3 row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div1.innerHTML = num;
                    div.appendChild(div1);
                }
                else if(j>0){
                    div1.setAttribute("class","position row-"+numRow+" col-"+numCol);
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
    if(posicion == "horizontal"){
        num=0;
        numTitle=1;
        if(tipoDeBarco == "destructor"){
            for(i=0;i<2;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","destroyer","title-"+numTitle);
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "submarino"){
            for(i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","submarine","title-"+numTitle);
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "crusero"){
            for(i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","cruiser","title-"+numTitle);
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "acorazado"){
            for(i=0;i<4;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","battle","title-"+numTitle);
                num++;
                numTitle++;
            } 
        }
        else if(tipoDeBarco == "portaaviones"){
            for(i=0;i<5;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","aircraft","title-"+numTitle);
                num++;
                numTitle++;
            } 
        }
    }
    else if(posicion == "vertical"){
        num=0;
        numTitle=1;
        if(tipoDeBarco == "destructor"){
            for(i=0;i<2;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","destroyer","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "submarino"){
            for(i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","submarine","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "crusero"){
            for(i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","cruiser","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "acorazado"){
            for(i=0;i<4;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","battle","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            } 
        }
        else if(tipoDeBarco == "portaaviones"){
            for(i=0;i<5;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","aircraft","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            } 
        }
    }
}

function generarTodosLosBarcos(){
    //generarBarcosPosicion("horizontal",["a","b"],"2","destructor");
    generarBarcosPosicion("vertical","a",["3","4"],"destructor");
    generarBarcosPosicion("horizontal",["a","b","c"],"6","submarino");
    generarBarcosPosicion("vertical","g",["3","4","5"],"crusero");
    generarBarcosPosicion("vertical","i",["6","7","8","9"],"acorazado");
    generarBarcosPosicion("horizontal",["d","e","f","g","h"],"1","portaaviones");
}

generarTablaJugador1();
generarTablaJugador2();
generarTablaJugador3();
generarTablaJugador4();
generarTodosLosBarcos();
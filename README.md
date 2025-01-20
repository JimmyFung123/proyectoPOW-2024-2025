# Instrucciones para el Taller 3 y 4

## Requisitos Previos

- Asegúrate de tener Node.js instalado en tu sistema.
- Asegúrate de tener Visual Studio Code (VSCode) instalado.
- Instala la extensión Live Server en VSCode.

## Instrucciones para Ejecutar el Proyecto

1. **Abrir Terminal en VSCode**:
   - Abre Visual Studio Code.
   - Abre una nueva terminal en VSCode y en el directorio donde descargó el proyecto.

2. **Iniciar el Servidor**:
   - Ejecuta el siguiente comando en la terminal:
     npm run dev

3. **Abrir el Archivo `batteships matchmaking.html`**:
   - Tienes dos opciones para abrir el archivo:
     1. Usar Live Server (una extensión de VSCode):
        - Haz clic derecho en el archivo `batteships matchmaking.html` y selecciona `Open with Live Server`.

4. **Conectar Jugadores**:
   - Abre dos pestañas del navegador con el archivo `batteships matchmaking.html` cargado.
   - Llena el formulario del nickname del juego para avanzar en las opciones de juego.
   - En una de las pestañas, un jugador debe crear la partida pulsando el boton create. Esto generará un código alfanumérico.
   - El otro jugador en la otra pestaña debe unirse a la partida pulsando el boton  ingresando el código alfanumérico proporcionado.
   - Puedes comprobar la conexión abriendo las herramientas de desarrollo del navegador (clic derecho en la página y seleccionar `Inspeccionar`), y verificando los mensajes en la consola que se envían a través del WebSocket.

## Limitación de Jugadores
- No se pueden conectar más de 4 jugadores porque el juego esta diseñado para un minimo de 2 jugadores en la partida y un máximo de hasta 4.

## Aclaraciones
- No pudimos terminar el modo torneo 

- El power up de aircraft Strike no funciona porque no pudimos terminarlo

- las funcion basica de disparar y ganar y perder funcionan 

- Power-Ups en el Juego Battleship
1. Sonar
   Descripción: Detecta la presencia de barcos en una zona específica.

Estado: Tiene bugs.

Problema Conocido: No toma en cuenta el submarino y colorea la celda de morado.

2. Aircraft Strike
Descripción: Ataca una zona amplia del tablero.

Estado: No se realizó por falta de tiempo.

3. Sea Mine
Descripción: Coloca una mina en una zona del tablero para dañar a los enemigos que la toquen.

Función:

Clickea la zona de tu tabla que quieras convertir en mina.

Solo se puede usar una mina por turno para mantener el balance del juego.

Estado: Funciona correctamente.

4. Defensive Shield
Descripción: Protege una zona del tablero contra ataques enemigos.

Función:

Clickea la zona de tu tabla que quieras proteger.

Estado: Funciona correctamente.

5. Missile Cruise
Descripción: Dispara a una zona de 3x3 en el tablero enemigo.

Estado: Tiene bugs.

Problema Conocido: Se queda permanentemente en el disparo de 3x3, y los puntos se manejan de manera extraña.

6. Fast Repair
Descripción: Repara una parte de tu barco que no haya sido golpeada.

Función:

Clickea en una parte de un barco que no haya recibido un hit.

Estado: Funciona correctamente.

7. EMP Strike
Descripción: Desactiva temporalmente los sistemas de un jugador enemigo.

Función:

Clickea el nickname de la persona a la que quieres lanzar el EMP Strike.

Estado: Funciona correctamente.

// Funcionalidad del Juego
El juego está totalmente funcional y puede declarar ganadores. Para garantizar una experiencia de juego fluida, sigue estas instrucciones:

Radio Instrucciones: Sigue las instrucciones proporcionadas a través de la radio dentro del juego para una mejor experiencia.

Multijugador
Para jugar con 2, 3 o 4 jugadores, todos los jugadores deben unirse al mismo host utilizando un código. Aquí tienes los pasos:

Ingresar al Host:

Todos los jugadores deben abrir sus pestañas y acceder al mismo host del juego.

Utiliza el código proporcionado para unirse al host.

Código de Unificación:

Cada jugador debe ingresar el código en su pestaña para unirse al juego multijugador.

Configuración del Juego:

Una vez que todos los jugadores estén conectados, sigue las instrucciones de la radio para configurar y comenzar el juego.

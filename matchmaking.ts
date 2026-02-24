import * as readline from "readline";

// Interfaz del jugador
interface Player {
    name: string;
    points: number;
}

// Clase Cola
class Queue {
    private items: Player[] = [];

    enqueue(player: Player): void {
        const exists = this.items.find(p => p.name === player.name);
        if (exists) {
            console.log("⚠ El jugador ya está en la cola.");
            return;
        }
        this.items.push(player);
        console.log(`✔ ${player.name} agregado a la cola.`);
    }

    dequeue(): Player | undefined {
        if (this.isEmpty()) {
            console.log("⚠ La cola está vacía.");
            return undefined;
        }
        return this.items.shift();
    }

    front(): Player | undefined {
        return this.items[0];
    }

    rear(): Player | undefined {
        return this.items[this.items.length - 1];
    }

    size(): number {
        return this.items.length;
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    removeByName(name: string): void {
        const index = this.items.findIndex(p => p.name === name);
        if (index === -1) {
            console.log("⚠ Jugador no encontrado en la cola.");
            return;
        }
        this.items.splice(index, 1);
        console.log(`✖ ${name} eliminado de la cola.`);
    }

    iniciarPartida(playersNeeded: number): void {
        if (this.size() < playersNeeded) {
            console.log("⚠ No hay suficientes jugadores para iniciar la partida.");
            return;
        }

        const match: Player[] = [];
        for (let i = 0; i < playersNeeded; i++) {
            const player = this.dequeue();
            if (player) match.push(player);
        }

        console.log("\n🎮 Partida iniciada con:");
        match.forEach(p => {
            console.log(`- ${p.name} (${p.points} pts)`);
        });
        console.log("");
    }

    mostrarCola(): void {
        if (this.isEmpty()) {
            console.log("Cola vacía.");
            return;
        }

        console.log("\n Jugadores en cola:");
        this.items.forEach((p, index) => {
            console.log(`${index + 1}. ${p.name} (${p.points} pts)`);
        });
        console.log("");
    }
}

// CLI
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const queue = new Queue();

function menu() {
    console.log(`
1️ Agregar jugador
2️Eliminar jugador por nombre
3️ Ver primer jugador (Front)
4️ Ver último jugador (Rear)
5️ Ver tamaño de la cola
6️ Mostrar cola completa
7️ Iniciar partida (requiere 2 jugadores)
0️ Salir
`);

    rl.question("Seleccione una opción: ", (option) => {
        switch (option) {
            case "1":
                rl.question("Nombre del jugador: ", (name) => {
                    rl.question("Puntos del jugador: ", (points) => {
                        queue.enqueue({ name, points: Number(points) });
                        menu();
                    });
                });
                break;

            case "2":
                rl.question("Nombre del jugador a eliminar: ", (name) => {
                    queue.removeByName(name);
                    menu();
                });
                break;

            case "3":
                console.log("Front:", queue.front());
                menu();
                break;

            case "4":
                console.log("Rear:", queue.rear());
                menu();
                break;

            case "5":
                console.log("Size:", queue.size());
                menu();
                break;

            case "6":
                queue.mostrarCola();
                menu();
                break;

            case "7":
                queue.iniciarPartida(2);
                menu();
                break;

            case "0":
                rl.close();
                break;

            default:
                console.log("Opción inválida.");
                menu();
        }
    });
}

menu();
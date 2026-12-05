
import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let salas = [
    [1, 0, 1, 0],
    [0, 1, 1, 0],
    [1, 0, 0, 1]
];

function menu() {
    console.log("\n===== CONTROL DE SALAS =====");
    console.log("1. Mostrar matriz y resumen");
    console.log("2. Actualizar ocupacion");
    console.log("3. Salir");

    rl.question("Seleccione una opcion: ", (op) => {
        switch (op) {
            case "1":
                mostrar();
                menu();
                break;

            case "2":
                actualizar();
                break;

            case "3":
                console.log("Saliendo del programa...");
                rl.close();
                break;

            default:
                console.log("Opcion no valida.");
                menu();
        }
    });
}

function mostrar() {
    let total = 0;

    console.log("\n===== OCUPACION DE SALAS =====");

    for (let f = 0; f < salas.length; f++) {
        let ocupados = 0;

        for (let c = 0; c < salas[f].length; c++) {
            if (salas[f][c] === 1) {
                ocupados++;
            }

            let est = salas[f][c] === 1 ? "Ocupada" : "Disponible";

            console.log("Sala " + (f + 1) + ", Franja " + (c + 1) + ": " + est);
        }

        total += ocupados;

        console.log("Total ocupado en sala " + (f + 1) + ": " + ocupados);
    }

    console.log("Total general de franjas ocupadas: " + total);
}

function actualizar() {
    rl.question("Ingrese el numero de sala (1 a 3): ", (r1) => {
        const f = Number(r1) - 1;

        if (r1 === "" || !Number.isInteger(Number(r1)) || f < 0 || f >= salas.length) {
            console.log("Numero de sala no valido.");
            menu();
            return;
        }

        rl.question("Ingrese la franja horaria (1 a 4): ", (r2) => {
            const c = Number(r2) - 1;

            if (r2 === "" || !Number.isInteger(Number(r2)) || c < 0 || c >= salas[f].length) {
                console.log("Numero de franja no valido.");
                menu();
                return;
            }

            rl.question("Ingrese el nuevo estado (1 = Ocupada, 0 = Disponible): ", (r3) => {
                if (r3 !== "1" && r3 !== "0") {
                    console.log("Estado no valido. Solo puede ingresar 1 o 0.");
                } else {
                    salas[f][c] = Number(r3);
                    console.log("Ocupacion actualizada correctamente.");
                }

                menu();
            });
        });
    });
}

menu();

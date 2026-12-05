
import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let base = ["Cien años de soledad", "Don Quijote", "El principito", "La Odisea"];
let disp = [...base];
let prest = [];

function mostrar(arr, est) {
    if (arr.length === 0) {
        console.log("No hay libros " + est + ".");
        return;
    }

    arr.map((lib, i) => {
        console.log((i + 1) + ". " + lib);
    });
}

function menu() {
    console.log("\n===== BIBLIOTECA CENTRAL =====");
    console.log("1. Ver catalogo disponible");
    console.log("2. Agregar libro");
    console.log("3. Prestar libro");
    console.log("4. Devolver libro");
    console.log("5. Buscar libro");
    console.log("6. Ver libros prestados");
    console.log("7. Salir");

    rl.question("Seleccione una opcion: ", (r) => {
        switch (r) {
            case "1":
                console.log("\nLIBROS DISPONIBLES");
                mostrar(disp, "disponibles");
                menu();
                break;

            case "2":
                agregar();
                break;

            case "3":
                prestar();
                break;

            case "4":
                devolver();
                break;

            case "5":
                buscar();
                break;

            case "6":
                console.log("\nLIBROS PRESTADOS");
                mostrar(prest, "prestados");
                menu();
                break;

            case "7":
                console.log("Saliendo del sistema...");
                rl.close();
                break;

            default:
                console.log("Opcion no valida.");
                menu();
        }
    });
}

function agregar() {
    rl.question("Ingrese el nombre del libro: ", (lib) => {
        if (lib.trim() === "") {
            console.log("El nombre no puede estar vacio.");
            menu();
            return;
        }

        rl.question("¿Donde desea agregarlo? (1. Inicio / 2. Final): ", (op) => {
            if (op === "1") {
                disp.unshift(lib);
                console.log("Libro agregado al inicio.");
            } else if (op === "2") {
                disp.push(lib);
                console.log("Libro agregado al final.");
            } else {
                console.log("Opcion no valida.");
            }

            menu();
        });
    });
}

function prestar() {
    rl.question("Ingrese el nombre del libro: ", (lib) => {
        const i = disp.findIndex((x) => x.toLowerCase() === lib.toLowerCase());

        if (i === -1) {
            console.log("El libro no esta disponible o ya fue prestado.");
        } else {
            const [l] = disp.splice(i, 1);
            prest.push(l);
            console.log("Prestamo registrado: " + l);
        }

        menu();
    });
}

function devolver() {
    rl.question("Ingrese el nombre del libro que devolvera: ", (lib) => {
        const i = prest.findIndex((x) => x.toLowerCase() === lib.toLowerCase());

        if (i === -1) {
            console.log("El libro no se encuentra en prestamos.");
        } else {
            const [l] = prest.splice(i, 1);
            disp.push(l);
            console.log("Devolucion registrada: " + l);
        }

        menu();
    });
}

function buscar() {
    rl.question("Ingrese el nombre o palabra clave del libro: ", (lib) => {
        if (lib.trim() === "") {
            console.log("Debe ingresar un nombre o palabra clave.");
            menu();
            return;
        }

        const clave = lib.toLowerCase();
        const d = disp.filter((x) => x.toLowerCase().includes(clave));
        const p = prest.filter((x) => x.toLowerCase().includes(clave));

        console.log("\nRESULTADO DE BUSQUEDA");

        if (d.length > 0) {
            console.log("\nLibros disponibles:");
            mostrar(d, "disponibles");
        }

        if (p.length > 0) {
            console.log("\nLibros prestados:");
            mostrar(p, "prestados");
        }

        if (d.length === 0 && p.length === 0) {
            console.log("No se encontro ningun libro.");
        }

        menu();
    });
}

menu();

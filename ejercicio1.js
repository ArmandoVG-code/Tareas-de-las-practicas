
import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let inv = [];
let id = 1;

function menu() {
    console.log("\n===== SISTEMA DE INVENTARIO =====");
    console.log("1. Registrar producto");
    console.log("2. Mostrar productos");
    console.log("3. Buscar producto por ID");
    console.log("4. Salir");

    rl.question("Seleccione una opcion: ", (op) => {
        switch (op) {
            case "1":
                registrar();
                break;
            case "2":
                mostrar();
                break;
            case "3":
                buscar();
                break;
            case "4":
                console.log("Saliendo del sistema...");
                rl.close();
                break;
            default:
                console.log("Opcion no valida.");
                menu();
        }
    });
}

function registrar() {
    rl.question("Ingrese el nombre del producto: ", (nom) => {
        if (nom.trim() === "") {
            console.log("Nombre no valido.");
            menu();
            return;
        }

        rl.question("Ingrese el precio: $", (r1) => {
            const pre = Number(r1);

            if (r1 === "" || isNaN(pre) || pre < 0) {
                console.log("Precio no valido.");
                menu();
                return;
            }

            rl.question("Ingrese el stock: ", (r2) => {
                const sto = Number(r2);

                if (r2 === "" || !Number.isInteger(sto) || sto < 0) {
                    console.log("Stock no valido.");
                    menu();
                    return;
                }

                const prod = {
                    id: id,
                    nombre: nom,
                    precio: pre,
                    stock: sto
                };

                inv.push(prod);
                console.log("Producto registrado. ID: " + id);
                id++;
                menu();
            });
        });
    });
}

function mostrar() {
    if (inv.length === 0) {
        console.log("La lista de inventario esta vacia.");
    } else {
        console.log("\n===== PRODUCTOS REGISTRADOS =====");

        inv.forEach(({ id, nombre, precio, stock }) => {
            console.log("ID: " + id);
            console.log("Nombre: " + nombre);
            console.log("Precio: $" + precio.toFixed(2));
            console.log("Stock: " + stock);
            console.log("------------------------");
        });
    }

    menu();
}

function buscar() {
    rl.question("Ingrese el ID del producto: ", (r) => {
        const num = Number(r);

        if (r === "" || !Number.isInteger(num) || num <= 0) {
            console.log("ID no valido.");
        } else {
            const prod = inv.find((p) => p.id === num);

            if (prod) {
                console.log("\nProducto encontrado:");
                console.log("ID: " + prod.id);
                console.log("Nombre: " + prod.nombre);
                console.log("Precio: $" + prod.precio.toFixed(2));
                console.log("Stock: " + prod.stock);
            } else {
                console.log("No se encontro el producto.");
            }
        }

        menu();
    });
}

menu();
    
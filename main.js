let contactos = JSON.parse(localStorage.getItem("misContactos")) || [];
const listaUL = document.getElementById("lista-contactos");

function mostrarContactos() {
    listaUL.innerHTML = "";
    contactos.forEach((c, index) => {
        const li = document.createElement("li");
        li.className = "contacto-item";
        
        let icono = c.genero === "Female" ? "👩" : "👨";

        li.innerHTML = `
            <div class="contacto-info">
                <span>${icono} ${c.nombre} ${c.apellido} - ${c.ciudad}</span>
            </div>
            <div class="acciones">
                <span onclick="editar(${index})">📝</span>
                <span onclick="borrar(${index})">🗑️</span>
            </div>
        `;
        listaUL.appendChild(li);
    });
}

document.getElementById("agregar").onclick = function() {
    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const ciudad = document.getElementById("ciudad").value;
    const genero = document.querySelector('input[name="genero"]:checked')?.value;

    if (nombre == "" || apellido == "" || !genero) {
        alert("Faltan datos");
        return;
    }

    document.getElementById("agregar").innerText = "Cargando...";

    setTimeout(() => {
        const nuevo = { nombre, apellido, ciudad, genero };
        contactos.push(nuevo);
        localStorage.setItem("misContactos", JSON.stringify(contactos));
        
        mostrarContactos();
        
        document.getElementById("nombre").value = "";
        document.getElementById("apellido").value = "";
        document.getElementById("agregar").innerText = "ADD";
    }, 1000);
};

function borrar(index) {
    contactos.splice(index, 1);
    localStorage.setItem("misContactos", JSON.stringify(contactos));
    mostrarContactos();
}

function editar(index) {
    let nuevo = prompt("Cambiar nombre:", contactos[index].nombre);
    if (nuevo) {
        contactos[index].nombre = nuevo;
        localStorage.setItem("misContactos", JSON.stringify(contactos));
        mostrarContactos();
    }
}

mostrarContactos();

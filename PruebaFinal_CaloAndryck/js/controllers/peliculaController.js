import {
    getDataPeliculas,
    newPelicula,
    updatePelicula,
    DeletePelicula
} from "../services/peliculaService.js";
 
let tableBody;
let form;
let modal;
let btnAdd;
let lblModalTitle;
 
document.addEventListener("DOMContentLoaded", () => {
    tableBody = document.querySelector("#tableBodyPeliculas");
    form = document.querySelector("#agregar");
    modal = new bootstrap.Modal(document.getElementById("modalPelicula"));
    btnAdd = document.getElementById("btnAgregar");
    lblModalTitle = document.getElementById("modalTitle");
 
    init();
 
    btnAdd.addEventListener("click", () => {
        form.reset();
        form.id.value = "";
        lblModalTitle.textContent = "Agregar película";
        modal.show();
    });
 
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const id = form.id.value;
        
        const data = {
            titulo: form.tituloPelicula.value.trim(),
            director: form.directorPelicula.value.trim(),
            genero: form.generoPelicula.value.trim(),
            ano_estreno: form.anoEstrenoPelicula.value.trim(),
            duracion_min: form.duracionPelicula.value.trim(),
        };
 
        try {
            if (id) {
                await updatePelicula(id, data);
            } else {
                await newPelicula(data);
            }
 
            modal.hide();
            await LoadPeliculas();
        } catch (err) {
            console.error("Error al guardar la película: ", err);
        }
    });
});
 
async function LoadPeliculas() {
    try {
        const peliculas = await getDataPeliculas();
        tableBody.innerHTML = "";
 
        if (!peliculas || peliculas.length == 0) {
            tableBody.innerHTML = '<tr> <td colspan="8">Actualmente no hay registros</td></tr>';
            return;
        }
 
        peliculas.forEach((pelicula) => {
            const tr = document.createElement("tr");
            tr.setAttribute('data-id', pelicula.Id_Peliculas);
            tr.innerHTML = `
                <td>${pelicula.Id_Peliculas}</td>
                <td>${pelicula.Titulo}</td>
                <td>${pelicula.Director}</td>
                <td>${pelicula.Genero}</td>
                <td>${pelicula.Ano_Estreno}</td>
                <td>${pelicula.Duracion_Min}</td>
                <td>${pelicula.Fecha_Creacion}</td>
                <td>
                    <button class="btn btn-sm btn-outline-secondary edit-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="lucide lucide-square-pen">
                        <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                        <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>
                        </svg>
                    </button>
 
                    <button class="btn btn-sm btn-outline-danger delete-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="lucide lucide-trash">
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
                        <path d="M3 6h18"/>
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </td>
            `;
            tableBody.appendChild(tr);
        });
        
    } catch (err) {
        console.error("Error cargando películas: ", err);
    }
}
 
function init() {
    LoadPeliculas();
};
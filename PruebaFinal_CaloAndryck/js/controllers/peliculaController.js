import {
    getDataPeliculas,
    newPelicula,
    updatePelicula,
    DeletePelicula
} from "../services/peliculaService.js";

document.addEventListener("DOMContentLoaded",()=>{
    const tableBody =  document.querySelector("#agregar + body")
    const form = document.querySelector("#agregar")
    const modal = new bootstrap.modal (document.getElementById("agregar"))
    const btnAdd = document.getElementById("btnAgregar") 
})

int();

btnAdd.addEventListener("click", ()=>{
    form.reset();
    form.categoryId.value="";
    lblModal.txtContext="Agregar pelicula";
    modal.show();
})

form.addEventListener("submit", async (e)=>{
    e.preventDefault(); 
    const id = form.categoryId.value; 
    const data = {
        titulo: form.tituloPelicula.value.trim(),
    };

    try{
        
        if(id) {
            await updatePeliculas(id, data);
        } else { 
            await createPeliculas(data);
        }

        modal.hide(); 
        await LoadPeliculas(); 
    } catch (err) {
        console.error("Error: ", err);
    }
});

async function LoadPeliculas() {
    try {
        const peliculas = await LoadPeliculas();
        tableBody.innerHTML = ""; 

        if(!peliculas || peliculas.length == 0) {
            tableBody.innerHTML = ' <td colspan="5">Actualmente no hay registros</td>';
            return; 
        }

        peliculas.forEach((cat)=>{
            const tr = document.createElement("tr"); 
            tr.innerHTML = `
                <td>${cat.Id_Peliculas}</td>
                <td>${cat.Titulo}</td>
                <td>${cat.Director}</td>
                <td>${cat.Genero}</td>
                <td>${cat.Ano_Estreno}</td>
                <td>${cat.Duracion_Min}</td>
                <td>${cat.Fecha_Creacion}</td>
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

            
        });
    } catch (err) {
        console.error("Error cargando categorías: ", err);
    }
}

function init () {
    LoadPeliculas();
}; //Esto no se toca

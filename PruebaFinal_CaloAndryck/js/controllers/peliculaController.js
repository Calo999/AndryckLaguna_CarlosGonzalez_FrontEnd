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
        await loadCategories(); 
    } catch (err) {
        console.error("Error: ", err);
    }
});

const API_URL = "http://localhost:8081/api/category";
 
export async function getDataPeliculas(){
    const res = await fetch(`${API_URL}/getDataPeliculas`);
    if (!res.ok) {
        throw new Error("Error al obtener la lista de películas");
    }
    return res.json();
}
 
export async function newPelicula(data){
    const res = await fetch(`${API_URL}/newPelicula`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
    if (!res.ok) {
        throw new Error("Error al crear la nueva película");
    }
    return res.json();
}
 
export async function updatePelicula(id, data) {
    const res = await fetch(`${API_URL}/updatePeliculas/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
    if (!res.ok) {
        throw new Error(`Error al actualizar la película con ID: ${id}`);
    }
    return res.status === 204 ? { success: true } : res.json();
}
 
export async function DeletePelicula(id){
    const res = await fetch(`${API_URL}/DeletePelicula/${id}`,{
        method: "DELETE"
    });
    if (!res.ok) {
        throw new Error(`Error al eliminar la película con ID: ${id}`);
    }
    return { success: true, id };
}
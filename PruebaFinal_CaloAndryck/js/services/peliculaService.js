const API_URL = "http://localhost:8081/api/category";

export async function getPeliculas(){
    const res = await fetch(`${API_URL}/getDataPeliculas`);
    return res.json();
}

export async function createPeliculas(){
    await fetch(`${API_URL}/newPelicula`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
}

export async function updatePeliculas(id,data) {
    await fetch(`${API_URL}/updatePeliculas/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
}

export async function DeletePelicula(id){
    await fetch(`${API_URL}/DeletePelicula${id}`,{
        method: "DELETE"
    })
}
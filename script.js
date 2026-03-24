async function getMaquiagem(){
    let response = await fetch("https://makeup-api.herokuapp.com/api/v1/products.json")
    console.log(response)
    let data = await response.json()
    console.log(data)

    let index = Math.floor(Math.random() * data.length);
    let maquiagem = data[index];
    console.log(maquiagem)

    document.getElementById("maquiagem").innerHTML = `
    <h3>${maquiagem.name} </h3>
    <img width = 300px src="${maquiagem.image_link}">
    <p>${maquiagem.description}</p>
    `
}
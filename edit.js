const t = new URLSearchParams(window.location.search);

const id = t.get("id");
const nameElement = document.getElementById("name");
const categoryElement = document.getElementById("category");
const priceElement = document.getElementById("price");
const descriptionElement = document.getElementById("description");
const imageElement = document.getElementById("image");
const stockElement = document.getElementById("stock");
const ratingElement = document.getElementById("rating");

async function fetchAProduct() {
    try {
        const res = await fetch ("http://localhost:5000/products/" + id);
        const resData = await res.json();

        return resData.data;
    }
    catch (err) {
        console.log("error: ", err);
    }
}

async function renderPr() {
    const pr = await fetchAProduct();

    nameElement.value = pr.name;
    categoryElement.value = pr.category;
    priceElement.value = pr.price;
    descriptionElement.value = pr.description;
    stockElement.value = pr.stock;
    ratingElement.value = pr.rating;
}

renderPr();

const form = document.getElementById("productForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    console.log("submit qilinidi ", e);

    const f = new FormData(e.target);

    try{
        const res = await fetch("http://localhost:5000/products/" + id, {
            method: "PATCH",
            body: f
        });

        if(res.status === 200) {
            alert("Muvoffaqqiyatli o'zgartirildi!");
            window.location.href = "product.html?id=" + id;
        }

        const resData = await res.json();
    } catch (err) {
        console.log("error: ", err);
    }
})
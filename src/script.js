const api_url = "https://api.thecatapi.com/v1/images/search";
let image_container = document.querySelector(".image-container");
let img_btn = document.getElementById("load-img-btn");
let status_field = document.getElementById("status_text");


async function fetchImage(api_url) {
    try {
        const response = await fetch(api_url);
        if (!response.ok) {
            throw new Error(`Error while processing HTTP request: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data[0].url;
    } catch (error) {
        console.log(`Error: ${error.message}`);
    }
}

async function appendImage() {
    status_field.textContent = "Loading...";
    clearImage();
    let imgUrl = await fetchImage(api_url);
    let imgElement = document.createElement("img");
    imgElement.src = imgUrl;
    imgElement.width = 500;
    imgElement.height = 280;
    image_container.appendChild(imgElement);
    status_field.textContent = "";
}

function clearImage() {
    image_container.innerHTML = "";
}

img_btn.addEventListener("click", appendImage);
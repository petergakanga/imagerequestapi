let infod = document.querySelector(".meg");

async function getinformation() {
    let res = await fetch("https://dog.ceo/api/breeds/image/random");
    let data = await res.json();

    // Create an image element
    let img = document.createElement("img");
    img.src = data.message; // this is the image URL
    img.style.width = "300px"; // optional styling

    // Show the image inside the .meg element
    infod.innerHTML = ""; // clear previous content
    infod.appendChild(img);
}

getinformation();

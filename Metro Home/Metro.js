
window.onload = function() {
    
    setTimeout(function() {
        document.querySelector("#loader").style.display = "none";
        document.querySelector(".content").style.display = "block";
    }, 500);

};



let searchIcon = document.querySelector("#search-icon");
let searchPanel = document.querySelector("#search-panel");
let Body = document.querySelector("body");

searchIcon.addEventListener("click", (event) => {
    event.stopPropagation();
    searchPanel.classList.toggle("active");
});


searchPanel.addEventListener("click", (event) => {
    event.stopPropagation();
});


document.addEventListener("click", () => {
        searchPanel.classList.remove("active");
})






let searchInput = document.querySelector("#search-input");
let products = document.querySelectorAll(".product");
let noItem = document.querySelector("#no-item");

searchInput.addEventListener("input", function () {

    let searchValue = searchInput.value.trim().toLowerCase();
    let foundItems = 0;

    // Empty input par products hide rahenge
    if (searchValue.length === 0) {
        products.forEach(function (product) {
            product.style.display = "block";
        });

        noItem.style.display = "none";
        return;
    }

    products.forEach(function (product) {

        let productName = product.innerText.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "block";
            foundItems++;
        }
        else {
            product.style.display = "none";
        }

    });

    if (foundItems === 0) {
        noItem.style.display = "block";
    }
    else {
        noItem.style.display = "none";
    }

});
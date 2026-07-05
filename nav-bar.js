$(document).ready(function() {
    $('#category').select2({
        placeholder: "Select a category"
    });
});

document.querySelectorAll(".stars").forEach(starsBox => {

    const stars = starsBox.querySelectorAll("i");

    stars.forEach((star, index) => {

        star.addEventListener("click", () => {

            stars.forEach((s, i) => {

                if(i <= index){
                    s.classList.add("active");
                }else{
                    s.classList.remove("active");
                }

            });

        });

    });

});


const track = document.querySelector(".products-track");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

let currentIndex = 0;

const items = document.querySelectorAll(".product-item");
const itemWidth = 270; 

nextBtn.addEventListener("click", () => {

    if(currentIndex < items.length - 3){
        currentIndex++;
        track.style.transform =
        `translateX(-${currentIndex * itemWidth}px)`;
    }

});

prevBtn.addEventListener("click", () => {

    if(currentIndex > 0){
        currentIndex--;
        track.style.transform =
        `translateX(-${currentIndex * itemWidth}px)`;
    }

});

 const loadBtn = document.getElementById("loadBtn");

const extraProducts = document.querySelector(".extra-products");

const loadedText = document.querySelector(".loaded-text");

loadBtn.addEventListener("click", () => {

    extraProducts.classList.remove("d-none");

    loadedText.classList.remove("d-none");

    loadBtn.style.display = "none";

});

const buttons = document.querySelectorAll(".toggle-btn");

buttons.forEach((btn) => {

    btn.addEventListener("click", () => {

        const subMenu =
        btn.parentElement.nextElementSibling;

        if(subMenu.style.display === "block"){

            subMenu.style.display = "none";
            btn.innerHTML = "+";

        }else{

            subMenu.style.display = "block";
            btn.innerHTML = "-";
        }

    });

});
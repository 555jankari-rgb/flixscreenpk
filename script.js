document.addEventListener("DOMContentLoaded", function(){

let icon = document.querySelector(".menu-icon");
let menu = document.querySelector(".menu");

icon.onclick = function(){
    menu.classList.toggle("show");
}

});
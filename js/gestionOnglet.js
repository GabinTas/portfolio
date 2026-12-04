function openTab(x){
    let contents = document.querySelectorAll(".tab-content");
    let btns = document.querySelectorAll(".tabs button");
    for(let i = 0; i < contents.length; i++){
        contents[i].style.display = "none";
        btns[i].classList.remove("active");
        btns[i].setAttribute("aria-selected", "false");
    }
    contents[x].style.display = "block";
    btns[x].classList.add("active");
    btns[x].setAttribute("aria-selected", "true");
    
}
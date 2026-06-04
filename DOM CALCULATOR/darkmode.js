let topparent = document.getElementById("topparent")
let btnGet = document.getElementById("button")

function ChangeMode() {
    if (btnGet.innerHTML == "lightmode") {
        btnGet.innerHTML = "darkmode";
        topparent.style.backgroundColor = "#fff";
        topparent.style.color="#000";
    } else {
        btnGet.innerHTML= "lightmode";
        topparent.style.backgroundColor= "#000";
        topparent.style.color= "#fff";
    }
}
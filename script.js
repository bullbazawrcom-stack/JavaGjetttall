// Lager et tilfeldig tall mellom 0 og 100
let hemmeligTall = Math.floor(Math.random() * 101);

function sjekkTall() {
    let tall = document.getElementById("inputTall").value;
    let resultat = document.getElementById("resultat");

    tall = Number(tall);

    if (tall < 0 || tall > 100) {
        resultat.innerHTML = "Tallet må være mellom 0 og 100!";
    }
    else if (tall === hemmeligTall) {
        resultat.innerHTML = "Riktig! Du gjettet tallet!";
    }
    else if (tall < hemmeligTall) {
        resultat.innerHTML = "For lavt!";
    }
    else {
        resultat.innerHTML = "For høyt!";
    }
}

function tilfeldigTall() {
    let tilfeldig = Math.floor(Math.random() * 101);
    document.getElementById("inputTall").value = tilfeldig;
}
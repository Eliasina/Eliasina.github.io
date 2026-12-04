const twarz = document.querySelector("#twarz");
const lewe = document.querySelector("#lewe .teczowka");
const prawe = document.querySelector("#prawe .teczowka");
document.addEventListener("mousemove", function(event) {

    const pozycja = twarz.getBoundingClientRect();

    const srodekX = pozycja.left + pozycja.width * 0.485;
    const srodekY = pozycja.top + pozycja.height * 0.315;

    const x = event.clientX - srodekX;
    const y = event.clientY - srodekY;

    const kat = Math.atan2(y, x);

    const odleglosc = Math.sqrt(x * x + y * y);
    const sila = Math.min(odleglosc / 100, 1);

    const ruchX = Math.cos(kat) * 1.8 * sila;
    const ruchY = Math.sin(kat) * 1.8 * sila;

    lewe.style.transform =
        `translate(${ruchX}%, ${ruchY}%)`;

    prawe.style.transform =
        `translate(${ruchX}%, ${ruchY}%)`;

});
function mrugnij() {

    twarz.classList.add("zamkniete");

    setTimeout(function() {

        twarz.classList.remove("zamkniete");

        setTimeout(mrugnij, 3000 + Math.random() * 4000);

    }, 150);

}

setTimeout(mrugnij, 3000);
document.addEventListener("mouseleave", function() {

    lewe.style.transform = "translate(0, 0)";
    prawe.style.transform = "translate(0, 0)";

});
const piosenki = [
    {
        tytul: "All Inclusive",
        wykonawca: "Pokahontaz, Magiera, Kleszcz",
        czas: "1:42",
        dlugosc: "2:04",
        postep: 102,
        maksimum: 124,
        tekst: "~Dziś odróźniam szczęscie od chwilowej przyjemności Jako dwie skrojności na jednej osi wartości~"
    },
    {
        tytul: "Andrzej GOATa",
        wykonawca: "Białas",
        czas: "2:00",
        dlugosc: "3:37",
        postep: 120,
        maksimum: 217,
        tekst: "~ADHHD skupienie mam tylko na tym co jest dla mnie ciekawe~"
    }
];

let numerPiosenki = 0;

function zmienPiosenke() {
    const piosenka = piosenki[numerPiosenki];

    document.getElementById("tytul").textContent = piosenka.tytul;
    document.getElementById("wykonawca").textContent = piosenka.wykonawca;
    document.getElementById("aktualny-czas").textContent = piosenka.czas;
    document.getElementById("dlugosc").textContent = piosenka.dlugosc;
    document.getElementById("postep").max = piosenka.maksimum;
    document.getElementById("postep").value = piosenka.postep;
    document.getElementById("tekst").textContent = piosenka.tekst;
}

function nastepna() {
    numerPiosenki++;

    if (numerPiosenki >= piosenki.length) {
        numerPiosenki = 0;
    }

    zmienPiosenke();
}

function poprzednia() {
    numerPiosenki--;

    if (numerPiosenki < 0) {
        numerPiosenki = piosenki.length - 1;
    }

    zmienPiosenke();
}
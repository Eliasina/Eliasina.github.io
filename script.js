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
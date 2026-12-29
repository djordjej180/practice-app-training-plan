const forma = document.getElementById("forma");
const lista = document.getElementById("lista");
const unosi = [];

forma.addEventListener("submit", function (dogadjaj) {
  dogadjaj.preventDefault();

  const unos = {
    naziv: document.getElementById("naziv").value,
    serije: document.getElementById("serije").value,
    ponavljanja: document.getElementById("ponavljanja").value,
    datum: document.getElementById("datum").value
  };

  unosi.push(unos);
  prikaziUnose();
  forma.reset();
});

function prikaziUnose() {
  lista.textContent = "";

  for (const unos of unosi) {
    const stavka = document.createElement("li");
    stavka.textContent = `${unos.datum}: ${unos.naziv}, ${unos.serije} x ${unos.ponavljanja}`;
    lista.appendChild(stavka);
  }
}

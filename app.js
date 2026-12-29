const forma = document.getElementById("forma");
const lista = document.getElementById("lista");
const unosi = JSON.parse(localStorage.getItem("unosi")) || [];

prikaziUnose();

forma.addEventListener("submit", function (dogadjaj) {
  dogadjaj.preventDefault();

  const unos = {
    naziv: document.getElementById("naziv").value,
    serije: document.getElementById("serije").value,
    ponavljanja: document.getElementById("ponavljanja").value,
    datum: document.getElementById("datum").value
  };

  unosi.push(unos);
  sacuvajUnose();
  prikaziUnose();
  forma.reset();
});

function sacuvajUnose() {
  localStorage.setItem("unosi", JSON.stringify(unosi));
}

function obrisiUnos(unos) {
  const mesto = unosi.indexOf(unos);
  unosi.splice(mesto, 1);
  sacuvajUnose();
  prikaziUnose();
}

function prikaziUnose() {
  lista.textContent = "";

  for (const unos of unosi) {
    const stavka = document.createElement("li");
    stavka.textContent = `${unos.datum}: ${unos.naziv}, ${unos.serije} serije po ${unos.ponavljanja} ponavljanja`;

    const dugme = document.createElement("button");
    dugme.textContent = "Obriši";
    dugme.addEventListener("click", function () {
      obrisiUnos(unos);
    });

    stavka.appendChild(dugme);
    lista.appendChild(stavka);
  }
}

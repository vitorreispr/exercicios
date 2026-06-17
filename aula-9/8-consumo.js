window.onload = function (e) {

    var txtDistancia = document.getElementById("txtDistancia");

    var txtLitros = document.getElementById("txtLitros");

    var btn = document.getElementById("btnCalcular");

    btnCalcular.onclick = function (e) {

        var distancia = txtDistancia.value;

        var litros = txtLitros.value;

       calcularConsumo(distancia, litros);
    } 

    function calcularConsumo(distancia, litros) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                alert(this.responseText);
            }
        });

        xhr.open("GET", "https://localhost:7211/api/aula8/consumo?distancia=" + distancia + "&litros=" + litros);

        xhr.send();
    }
}
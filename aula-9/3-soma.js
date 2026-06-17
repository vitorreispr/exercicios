window.onload = function (e) {

    var txtNumero1 = document.getElementById("txtNumero1");

    var txtNumero2 = document.getElementById("txtNumero2");

    var calcular = document.getElementById("calcular");

    calcular.onclick = function (e) {

        var numero1 = txtNumero1.value;

        var numero2 = txtNumero2.value;

        soma(numero1, numero2);
    } 

    function soma(numero1, numero2) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                alert(this.responseText);
            }
        });

        xhr.open("GET", "https://localhost:7211/api/aula8/somar?valor1=" + numero1 + "&valor2=" + numero2);

        xhr.send();
    }
}
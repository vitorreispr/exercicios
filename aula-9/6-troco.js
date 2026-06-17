window.onload = function (e) {

    var txtPrecounitario = document.getElementById("txtPrecoUnitario");

    var txtQtdeUnidade = document.getElementById("txtQtdeUnidade");

    var txtValorCliente = document.getElementById("txtValorCliente");

    var btn1 = document.getElementById("btn1");

    btn1.onclick = function (e) {

        var precoUnitario = txtPrecounitario.value;

        var qtdeUnidade = txtQtdeUnidade.value;

        var valorCliente = txtValorCliente.value;

        calcularTroco(precoUnitario, qtdeUnidade, valorCliente);
    } 

    function calcularTroco(precoUnitario, qtdeUnidade, valorCliente)
    {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                alert(this.responseText);
            }
        });

        xhr.open("GET", "https://localhost:7211/api/aula8/troco?precoUnitario=" + precoUnitario + "&QtdeUnidade=" + qtdeUnidade + "&valorCliente=" + valorCliente);

        xhr.send();
    }
}
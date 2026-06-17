window.onload = function (e) {

    txtLargura = document.getElementById("txtLargura");

    txtComprimento = document.getElementById("txtComprimento");

    txtValorM2 = document.getElementById("txtValorM2");

    btn1 = document.getElementById("btn1");

    btn1.onclick = function (e) {

        var largura = txtLargura.value;

        var comprimento = txtComprimento.value;

        var valorm2 = txtValorM2.value;

        calcularValorTerreno(largura, comprimento, valorm2);

    } 

    function calcularValorTerreno(largura, comprimento, valorm2) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                alert(this.responseText);
            }
        });

        xhr.open("GET", "https://localhost:7211/api/aula8/terreno?largura=" + largura + "&comprimento=" + comprimento + "&valorm2=" + valorm2);

        xhr.send();
    }
}
window.onload = function (e) {

    var txtNumero1 = document.getElementById("txtNumero1");

    var txtNumero2 = document.getElementById("txtNumero2");

    var btn1 = document.getElementById("btn1");

    btn1.onclick = function (e) {

        var numero1 = txtNumero1.value;

        var numero2 = txtNumero2.value;

        media(numero1, numero2);
    } 

    function media(numero1, numero2) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                alert(this.responseText);
            }
        });

        xhr.open("GET", "https://localhost:7211/api/aula8/Media?numero1=" + numero1 + "&numero2=" + numero2 /2);

        xhr.send();
    }
}
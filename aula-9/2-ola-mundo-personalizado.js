window.onload = function (e) {

    var btnBotao = document.getElementById("btnBotao");

    var txtNome = document.getElementById("txtNome");

    btnBotao.onclick = function (e) {

        var nome = txtNome.value;

        olaMundoPersonalizado(nome);
    } 

    function olaMundoPersonalizado(nome) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                alert(this.responseText);
            }
        });

        xhr.open("GET", "https://localhost:7211/api/aula8/olaMundoPersonalizado?nome=" + nome);

        xhr.send();
    }
}
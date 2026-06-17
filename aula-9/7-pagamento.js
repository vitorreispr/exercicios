window.onload = function (e) {

    var txtNomeFuncionario = document.getElementById("txtNomeFuncionario");

    var txtValorHoras = document.getElementById("txtValorHoras");

    var txtHorasTrabalhadasMes = document.getElementById("txtHorasTrabalhadasMes");

    var btn1 = document.getElementById("btn1");

    btn1.onclick = function (e) {

        var nomeFuncionario = txtNomeFuncionario.value;

        var valorHoras = txtValorHoras.value;

        var horasTrabalhadasMes = txtHorasTrabalhadasMes.value;

        calcularPagamento(nomeFuncionario, valorHoras, horasTrabalhadasMes);
    } 

    function calcularPagamento(nomeFuncionario, valorHoras, horasTrabalhadasMes)
    {
        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                alert(this.responseText);
            }
        });

        xhr.open("GET", "https://localhost:7211/api/aula8/pagamento?nomeFuncionario=" + nomeFuncionario + "&valorHoras=" + valorHoras + "&horasTrabalhadasMes=" + horasTrabalhadasMes);

        xhr.send();
    }
}
window.onload = function (e) {

    var btnRecuperarSenha = document.getElementById("btnRecuperarSenha");

    var txtEmail = document.getElementById("txtEmail");

    txtEmail.focus();

    btnRecuperarSenha.onclick = function (e) {

        e.preventDefault();

       var email = txtEmail.value;

        if (email == "") {
            exibirErro("Email obrigatório!");
        }
        else {
            SenhaRecuperada(email);
        }
    }; 

    function exibirErro(mensagem) {

      var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {
        spnErro.style.display = "none";
        }, 5000);
    }

    function SenhaRecuperada(email) {

        alert("Email realizado com sucesso " + email);
    }
}
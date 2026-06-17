window.onload = function (e) {

    var btnCadastrar = document.getElementById("btnCadastrar");

    var txtNome = document.getElementById("txtNome");

    var txtSobrenome = document.getElementById("txtSobrenome");

    var txtEmail = document.getElementById("txtEmail");

    var txtTelefone = document.getElementById("txtTelefone");

    var SlcGenero = document.getElementById("SlcGenero");

    var txtSenha = document.getElementById("txtSenha");

    txtNome.focus();

    btnCadastrar.onclick = function (e) {

        e.preventDefault();

        var nome = txtNome.value;

        var sobrenome = txtSobrenome.value;

        var email = txtEmail.value;

        var telefone = txtTelefone.value;

        var genero = SlcGenero.value;

        var senha = txtSenha.value;

        if (nome == "") {
            mensagemErro("Nome é obrigatório!");
        }
        else if (sobrenome == "") {
            mensagemErro("Sobrenome é obrigatório!");
        }
        else if (email == "") {
            mensagemErro("Email é obrigatório!");
        }
        else if (telefone == "") {
            mensagemErro("Telefone é obrigatório!");
        }
        else if (genero == "") {
            mensagemErro("Gênero é obrigatório!");
        }
        else if (senha == "") {
            mensagemErro("Senha é obrigatório!");
        }
        else {
            Cadastro(nome, sobrenome, email, telefone, genero, senha);
        }
    }; 

    function mensagemErro(mensagem) {

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {
            spnErro.style.display = "none";
        }, 5000);
    } 

    function Cadastro(nome, sobrenome, email, telefone, genero, senha) {

        alert("O cadastro foi realizado com sucesso para o usuário " + email);
    }
}
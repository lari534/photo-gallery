document.addEventListener('DOMContentLoaded', () => {

    const senha = document.getElementById('senha')
    const email = document.getElementById('email')
    const recado = document.getElementById('recado')
    const botao = document.getElementById('enviar')
    console.log(botao)
    
    botao.addEventListener('click' , () => {
        if(senha.value == "123" && email.value == "admin"){
            document.location.href = "siteee.html";
        }else if(senha.value == "" && email.value == ""){
              recado.innerHTML = "Preencha os campos obrigatórios";
        }else if (senha.value != "123" && email.value != "admin"){
            recado.innerHTML = "dados incorretos";
        }
     
    })

})


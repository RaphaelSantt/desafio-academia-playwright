# language: pt
@desafio

Funcionalidade: Depositar valor na conta do usuário logado
    Como QA 
    Quero entrar na plataforma e acessar o Banco QA 
    Para depositar um valor na conta logada
  
Contexto:
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env

Cenario: Depósito na conta 
   
    Quando vejo a página inicial da plataforma
    E acesso a página Banco QA
    Então preencho o valor desejado
    E envio o depósito
    E devo ver a mensagem "Saldo adicionado com sucesso."



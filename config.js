/* Curso NR-11: configuração do envio por e-mail.

   ENVIO_URL: endereço do app da web do Google Apps Script (termina em /exec).
              Vazio = envio automático desligado; a página mostra só o botão de e-mail
              (plano B, abre o aplicativo de e-mail do aluno já preenchido).
   EMAIL_EMPRESA: endereço que recebe cópia; usado só no plano B. No envio automático
              quem manda a cópia é o Apps Script (constante EMAIL_EMPRESA em Code.gs). */
window.ENVIO_URL = "https://script.google.com/macros/s/AKfycbyo8I9K1nGaSFw9OT4qPmSXQ9Jf-BlxY6bCJFvQ9xsQqDhTfEn4H2EaDZlCoqfdoc2I/exec";
window.EMAIL_EMPRESA = "";

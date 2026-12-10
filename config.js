/* Curso NR-11: configuração do envio por e-mail.

   ENVIO_URL: endereço do app da web do Google Apps Script (termina em /exec).
              Vazio = envio automático desligado; a página mostra só o botão de e-mail
              (plano B, abre o aplicativo de e-mail do aluno já preenchido).
   EMAIL_EMPRESA: endereço da empresa; usado só no plano B (o aluno manda o comprovante pelo
              próprio aplicativo de e-mail). No envio automático, os destinatários ficam no
              Apps Script (EMAIL_RESPONSAVEL e EMAIL_EMPRESA em Code.gs). */
window.ENVIO_URL = "https://script.google.com/macros/s/AKfycbzvuPFxnsMJIkdFl4xSuD3ICDn4AMoCfVzpnXba6YFlPYnlKexn3lhaYWs4q8Yl3go/exec";
window.EMAIL_EMPRESA = "";

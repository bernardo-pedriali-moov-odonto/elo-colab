---
name: Exportação para hospedagem externa
description: Use exportação estática como padrão atual e Node/PostgreSQL apenas se o plano exigir servidor.
---

O destino de hospedagem continua indefinido. Como o formulário foi removido da landing page, a exportação principal deve ser estática, sem APIs, PHP, banco, dados ou segredos. A alternativa Node/PostgreSQL permanece separada para planos que exigem um servidor.

**Why:** A página atual não possui envio de cadastros; empacotar o receptor PHP antigo criaria um endpoint público sem formulário. O usuário ainda não escolheu o plano.

**How to apply:** Validar o ZIP estático e suas referências antes de entregar. Manter a opção Node/PostgreSQL em arquivo separado e sem credenciais/cadastros. Não prometer compatibilidade final antes de testar o plano e as configurações reais do provedor; não alterar DNS nem e-mail durante a geração dos arquivos.

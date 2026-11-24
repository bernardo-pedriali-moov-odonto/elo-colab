---
name: Exportação para hospedagem externa
description: Separar o pacote PHP compartilhado do servidor Node sem alterar a persistência original.
---

O usuário pediu uma entrega transferível para hospedagens como Hostinger, HostGator e Plesk, mas não soube informar os recursos do plano.

**Why:** A hospedagem de destino ainda não foi escolhida; apenas compilar o frontend deixaria o formulário sem backend.

**How to apply:** Manter a alternativa original Node/PostgreSQL e uma exportação separada para PHP. Não trocar o armazenamento original nem exportar cadastros/segredos automaticamente. No pacote PHP, exigir armazenamento fora da raiz pública. Não prometer compatibilidade total sem testar o plano final.

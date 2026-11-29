---
name: Verificação de hover e toque
description: Cuidado com o tipo de ponteiro informado pelo Chromium headless ao verificar microinterações.
---

Ao verificar efeitos distintos para mouse e toque, confirmar os resultados de `matchMedia` para hover e precisão do ponteiro, não apenas o tamanho da viewport.

**Why:** Neste ambiente, o Chromium headless iniciou sem suporte a hover mesmo com viewport desktop; isso ativou corretamente os estilos touch e produziu um falso diagnóstico de falha no hover.

**How to apply:** Emular explicitamente mouse/ponteiro fino para o cenário desktop e toque para o cenário mobile. Não alterar o CSS do site para acomodar um tipo de entrada incorreto do navegador de teste.

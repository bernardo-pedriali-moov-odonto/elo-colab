# Guia de assets — ELO CoLab

## Identidade e estrutura

Por confirmação do usuário, a página mantém as fontes atuais (DM Sans, Cormorant Garamond e Libre Baskerville) e a sequência de seções anterior, com conteúdo adaptado ao coworking. A paleta segue o manual ELO.

## Logotipos oficiais

Os novos arquivos oficiais enviados são utilizados intactos, sem redesenho em SVG, filtros de cor, distorção ou recomposição tipográfica:

- `client/public/brand/logo-elo-colab-horizontal.png` — PNG transparente utilizado no topo e no rodapé.
- `client/public/brand/logo-elo-colab-vertical.jpg` — versão vertical configurada em `siteConfig.brandAssets.vertical`. O componente aceita `variant="vertical"` e aplica `mix-blend-multiply` para superfícies claras.
- `client/public/brand/favicon-elo-colab.png` — ícone de 64 × 64 derivado somente por recorte e redução do símbolo do arquivo oficial vertical.
- `client/public/brand/whatsapp.png` — ícone transparente do botão flutuante, sem alterações nas cores do botão.

No topo, uma faixa grafite ocupa toda a largura do cabeçalho e do menu mobile, integrando a logo sem um bloco de fundo isolado. Links e controles usam cores claras para manter o contraste. No rodapé, a logo usa diretamente o fundo grafite existente. A logo antiga e o texto CoLab separado não são mais renderizados.

## Fotos reais da clínica

As fotografias atuais ficam em `client/public/images/`, com referências e enquadramentos centralizados em `client/src/config/media.ts`:

| Arquivo | Uso |
| --- | --- |
| `recepcao-lounge.jpg` | Hero desktop, fundo mobile e galeria; `object-cover object-center` |
| `consultorio-ambar.jpg` | Card do Âmbar e galeria; `object-cover object-center` |
| `consultorio-bronze.jpg` | Card do Bronze e galeria; `object-cover object-right scale-[1.06]`, origem à direita e container com `overflow-hidden` |
| `lab-digital.jpg` | Mesma fotografia existente, com zoom de 20%, foco em `50% 55%` e hover até 25% |

Os caminhos públicos são `/images/<arquivo>`: a pasta `public` não faz parte da URL. As novas fotos foram otimizadas sem filtros de cor. As fotografias anteriores não são mais referenciadas pela interface. A galeria exibe as quatro imagens atuais e o lightbox usa as mesmas fontes, com recorte de 6% no Bronze e foco de 20% nos equipamentos do laboratório. Caso um arquivo fique indisponível, o site mostra um placeholder identificado. Somente fotografias carregadas abrem no lightbox.

O hero mobile mantém a foto como fundo com opacidade de 60% e a camada de contraste existente. Fontes, sequência de seções, contatos e textos comerciais permanecem preservados.

## Contato e informações pendentes

Editar `client/src/config/siteConfig.ts`:

- WhatsApp configurado: **(11) 97464-5055**, formato internacional `5511974645055`.
- Mensagens específicas para cada chamada de WhatsApp.
- `streetAddress`: substituir pelo endereço exato.
- `hours`: inserir horários confirmados.
- `instagram`: configurado como `https://www.instagram.com/clinicaelo.colab/`.
- `mapsUrl`: URL do Google Maps.
- `mapsEmbedUrl`: URL de incorporação do mapa exato.

Não há rua ou horários inventados. A localização disponível é Brooklin Paulista · Zona Sul, São Paulo – SP.

## Formulário de visita

`POST /api/leads` recebe `{ name, phone, specialty, interest }`, valida os dados e grava na tabela `inquiries` do PostgreSQL existente, preservando dados anteriores. `service` guarda a especialidade e `message` identifica o pedido ELO CoLab e seu interesse. A resposta de sucesso não expõe os dados pessoais.

O envio registra um **pedido de visita**, não uma reserva de horário confirmada. A equipe combina o horário pessoalmente e o visitante pode continuar pelo WhatsApp.

## Verificação

- `npm run check`
- `npm run build`
- `npx tsx --test server/leads.test.ts server/leads.integration.test.ts`

O teste de integração cria e remove apenas seu próprio registro sintético no banco configurado.

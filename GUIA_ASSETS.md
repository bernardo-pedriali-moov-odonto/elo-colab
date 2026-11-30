# Guia de assets — ELO CoLab

## Identidade e estrutura

A página usa Montserrat Light/Regular, conforme brief aprovado, e mantém a sequência de seções anterior, com conteúdo adaptado ao coworking. A paleta segue o manual ELO.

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
| `atmosfera-lockers.jpg` | Atmosfera — lockers privativos; foto real recebida em HEIC e convertida para JPEG compatível com navegadores |
| `fachada-estacionamento.jpg` | Atmosfera — fachada e estacionamento para clientes ELO |
| `esterilizacao.jpg` | Estrutura Real — área de esterilização disponível durante a locação |
| `sala-reuniao.jpg` | Estrutura Real — sala de reunião no piso térreo; **foto ainda não enviada, placeholder identificado** |
| `esterilizacao-apoio.jpg` | Infraestrutura — segundo ângulo real da área de esterilização, usado como apoio ao bloco de inclusões |

Os caminhos públicos são `/images/<arquivo>`: a pasta `public` não faz parte da URL. Os quatro novos caminhos solicitados são `/images/esterilizacao.jpg`, `/images/sala-reuniao.jpg`, `/images/atmosfera-lockers.jpg` e `/images/fachada-estacionamento.jpg`. As fotos recebidas foram otimizadas sem filtros de cor e sem metadados pessoais. As fotografias anteriores não são mais referenciadas pela interface.

**Assets pendentes — mosaico dos consultórios:** os arquivos abaixo ainda não foram recebidos. Até o envio, a interface os representa com placeholders editoriais, sem criar ou simular fotografias:

- `/images/consultorio-ambar-2.jpg`
- `/images/consultorio-ambar-3.jpg`
- `/images/consultorio-bronze-2.jpg`
- `/images/consultorio-bronze-3.jpg`

A Atmosfera / Ambiente Real valoriza lockers e estacionamento sem distorcer as fotos. Os lockers aparecem inteiros; no estacionamento, o topo excedente é recortado para destacar a fachada e as vagas. Cada foto é seguida apenas pelo bloco de informação com ícone, sem a legenda duplicada anterior. O lightbox dessas duas fotos preserva a imagem original completa. A galeria Estrutura Real mantém os quatro ambientes já publicados e acrescenta esterilização e sala de reunião, preservando seus enquadramentos próprios, com recorte de 6% no Bronze e foco de 20% nos equipamentos do laboratório.

**Foto pendente:** não reutilizar a foto de esterilização como se fosse a sala de reunião. Enquanto `client/public/images/sala-reuniao.jpg` não for enviada, manter o placeholder editorial, sem imagem quebrada nem botão de ampliação. Para ativar a foto real, salvar o JPEG nesse caminho e recarregar a página; o carregamento da imagem habilita a ampliação automaticamente. O mesmo fallback vale para qualquer imagem indisponível; a navegação do lightbox passa somente por fotografias carregadas.

O hero mobile mantém a foto como fundo com opacidade de 60% e a camada de contraste existente. Fontes, sequência de seções, contatos e faixa grafite do cabeçalho foram preservados.

## Inclusões e opcionais

O bloco de infraestrutura informa estacionamento para clientes ELO, bebidas e guloseimas na recepção, descartáveis na sala, acesso à área de esterilização, sala de reunião térrea e lockers privativos. Os cinco periféricos — ultrassom, jato de bicarbonato, fotopolimerizador, bomba a vácuo portátil e RX portátil — são locações opcionais, conforme reserva e disponibilidade.

O novo conteúdo fornecido descreve o Bronze como compacto **sem mesa de atendimento**, com acesso à sala de reunião térrea para conversas privativas, anamneses e apresentação de planos de tratamento. Essa informação substitui a descrição anterior.

## Contato e informações pendentes

Editar `client/src/config/siteConfig.ts`:

- WhatsApp configurado: **(11) 97464-5055**, formato internacional `5511974645055`.
- Mensagens específicas para cada chamada de WhatsApp.
- `streetAddress`: substituir pelo endereço exato.
- `hours`: inserir horários confirmados.
- `instagram`: configurado como `https://www.instagram.com/clinicaelo.colab`, sem parâmetros de rastreamento. Os links devem consumir a propriedade e usar `target="_blank"` com `rel="noopener noreferrer"`.
- `mapsUrl`: URL do Google Maps.
- `mapsEmbedUrl`: URL de incorporação do mapa exato.

Não há rua ou horários inventados. A localização disponível é Brooklin Paulista · Zona Sul, São Paulo – SP.

## Agendamento e formulário anterior

A seção “Agende uma visita”, incluindo o formulário, não é mais exibida na landing page. Os links existentes para `#contact` levam agora à área de localização e contato, onde o visitante pode continuar pelo WhatsApp. Nenhum cadastro anterior foi apagado.

A infraestrutura anterior de `POST /api/leads` foi preservada, sem novas alterações no banco de dados. Esse endpoint não é acionado pela landing page sem formulário; os testes abaixo continuam sendo testes do backend existente, não de um formulário ativo na interface.

## Verificação

- `npm run check`
- `npm run build`
- `npx tsx --test server/leads.test.ts server/leads.integration.test.ts`

O teste de integração cria e remove apenas seu próprio registro sintético no banco configurado.

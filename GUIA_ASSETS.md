# Guia de assets — ELO CoLab

## Identidade e estrutura

Por confirmação do usuário, a página mantém as fontes atuais (DM Sans, Cormorant Garamond e Libre Baskerville) e a sequência de seções anterior, com conteúdo adaptado ao coworking. A paleta segue o manual ELO.

## Logotipos oficiais

Os arquivos foram extraídos do PDF fornecido, sem redesenhar o símbolo nem alterar suas proporções:

- `client/public/brand/elo-logo-principal.png` — assinatura positiva.
- `client/public/brand/elo-logo-negativo.png` — assinatura branca para fundos grafite.
- `client/public/brand/elo-logo-horizontal.png` — opcional; na ausência, usa-se a assinatura principal.
- `client/public/brand/elo-sublogo-interno.png` — opcional, exclusivamente como marca-d'água com opacidade de 5% a 10%.

## Fotos reais da clínica

Adicione as novas fotografias aprovadas em `client/public/images/`:

| Arquivo | Uso |
| --- | --- |
| `hero-clinica.jpg` | Destaque inicial |
| `sala-ambar.jpg` | Consultório Âmbar e galeria |
| `sala-bronze.jpg` | Consultório Bronze e galeria |
| `recepcao.jpg` | Recepção na galeria |
| `lab-digital.jpg` | Laboratório digital na galeria |
| `galeria-01.jpg` | Detalhes arquitetônicos |
| `galeria-02.jpg` | Ambiente |
| `galeria-03.jpg` | Detalhes do espaço |
| `galeria-04.jpg` | Opcional, reservado para uma futura imagem complementar |

Os caminhos públicos são `/images/<arquivo>`. As oito fotografias enviadas já foram incorporadas e otimizadas. A galeria inclui também `hero-clinica.jpg` como “Entrada e recepção”, sem depender de `galeria-04.jpg`. Caso um arquivo fique indisponível, o site mostra um placeholder identificado. Somente fotografias carregadas abrem no lightbox.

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

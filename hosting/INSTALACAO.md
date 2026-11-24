# ELO CoLab — instalação em hospedagem compartilhada

## O que está neste pacote

- **site-publico/**: site compilado com imagens, logotipos, ícone do WhatsApp, fontes locais e API PHP.
- **elo-private/**: processamento e armazenamento privado dos pedidos de visita.
- **SHA256SUMS.txt**: hashes para conferir integridade dos arquivos.

Este pacote não precisa de Node.js, npm, Replit, PostgreSQL ou MySQL na hospedagem. O formulário salva **novos pedidos** em arquivos privados JSONL, não envia e-mail automaticamente e não confirma um horário na agenda. O visitante pode continuar o atendimento pelo WhatsApp oficial.

**O banco anterior não está incluído nem será migrado automaticamente.** Nenhuma credencial, arquivo `.env`, segredo ou cadastro real é enviado neste ZIP.

## Requisitos para escolher o plano

Confirme com o provedor:

1. PHP **8.1 ou superior**, preferencialmente uma versão ainda suportada.
2. Execução de arquivos `.php` e funções padrão JSON, preg, random_bytes e flock habilitadas.
3. HTTPS válido no domínio.
4. Permissão para criar **uma pasta fora da raiz pública**, acessível pelo PHP (`open_basedir` deve permitir isso).
5. PHP com permissão de escrita em `elo-private/data/`.
6. Hospedagem no **diretório raiz do domínio**. Este pacote não está configurado para subpastas como `/clinica/`.

Hostinger, HostGator e Plesk são exemplos de provedores/painéis: o que determina a compatibilidade é o plano e sua configuração. Em hospedagem somente estática (sem PHP), as páginas abrem, mas o formulário NÃO grava dados.

## Instalação

Faça uma cópia de segurança do site que já estiver no domínio antes de substituir arquivos. Não sobrescreva arquivos de outro site sem conferir.

1. Extraia o ZIP no seu computador.
2. Identifique a pasta pública do domínio no painel. Geralmente é `public_html`, `httpdocs` ou `www`.
3. Envie **o conteúdo de `site-publico/`**, incluindo o arquivo oculto `.htaccess`, diretamente para essa pasta pública.
4. Coloque a pasta **`elo-private/` um nível acima da pasta pública**, ao lado dela, nunca dentro.
5. Não envie o guia nem `SHA256SUMS.txt` para a pasta pública.

Exemplo:

```
conta-ou-dominio/
├── elo-private/
│   ├── receiver.php
│   ├── contract.json
│   ├── .htaccess
│   └── data/
└── public_html/                  # ou httpdocs, ou www
    ├── index.html
    ├── .htaccess
    ├── api/
    │   └── leads.php
    ├── assets/
    ├── images/
    ├── brand/
    └── fonts/
```

O nome original `site-publico` não precisa existir no servidor. O importante é que `elo-private` seja uma pasta irmã da raiz pública. Se o painel não permitir esse posicionamento, **não coloque os dados dentro da pasta pública**: peça ajuste de permissões ao provedor antes de usar o formulário.

Permissões sugeridas: pastas públicas `755`, arquivos públicos `644`; pasta privada e `data` `700` (ou permissões equivalentes necessárias ao usuário PHP). Os arquivos de cadastro criados pelo PHP usam `600`. Nunca use `777`.

## Apache, LiteSpeed e Nginx/Plesk

O site tem uma única página, com navegação por âncoras. O formulário chama diretamente `/api/leads.php`, sem depender de regras de reescrita.

- Apache/LiteSpeed: mantenha `.htaccess` e ative PHP pelo painel. Se ocorrer erro 500 por restrição do painel às diretivas do `.htaccess`, peça ao provedor para aplicar as diretivas permitidas na configuração do domínio.
- Nginx: `.htaccess` não é interpretado. Ative PHP-FPM no domínio e configure bloqueio de arquivos ocultos e listagem de diretórios pelo painel. Isso não substitui manter `elo-private` fora da raiz pública.
- Nunca configure a raiz do domínio para a pasta que contém simultaneamente `site-publico` e `elo-private`.

## Validação obrigatória no domínio final

1. Acesse `https://SEU-DOMINIO/` pelo servidor web. **Não abra `index.html` com duplo clique** (`file://` não executa PHP nem simula a hospedagem).
2. Confira no celular: foto do hero como fundo, texto legível, dois botões e ícone do WhatsApp.
3. Confira desktop: foto ao lado do texto, salas Âmbar e Bronze **com mesa**, galeria e imagens ampliadas.
4. Abra WhatsApp e Instagram `@clinicaelo.colab` e confira os destinos.
5. Envie um cadastro de teste pelo formulário. Só deve aparecer confirmação após a API responder com sucesso.
6. Pelo gerenciador de arquivos privado/SFTP, confira o registro em `elo-private/data/leads-AAAA-MM.jsonl`.
7. Tente acessar `/elo-private/receiver.php`, `/elo-private/data/` e `/elo-private/contract.json` pelo navegador: devem retornar 403/404, nunca mostrar dados ou código.
8. Confira HTTPS e console/rede do navegador: imagens, fontes e `/api/leads.php` não devem apresentar erros.
9. Exclua o cadastro de teste do arquivo privado, com cuidado para preservar os demais registros.

O pacote foi preparado e pode ser validado localmente, mas não há como garantir o servidor de um plano ainda não escolhido sem executar esta conferência nele.

## Como receber e acompanhar os pedidos

Os registros ficam em `elo-private/data/leads-AAAA-MM.jsonl`, um objeto JSON por linha. Contêm identificador, data UTC, nome, telefone, especialidade e interesse. O atendimento continua humano pelo WhatsApp **(11) 97464-5055**.

Não há painel administrativo, notificação automática nem disparo de e-mail neste pacote. A equipe precisa consultar os arquivos privados por SFTP/gerenciador da hospedagem ou atender os contatos iniciados no WhatsApp. Não coloque esses arquivos em uma URL pública.

Faça backups privados periódicos e defina uma política de retenção/exclusão de dados pessoais adequada à clínica. Não envie cadastros por links públicos.

Há limite básico de 10 envios válidos por IP a cada 10 minutos. Arquivos `rate-AAAA-MM-DD.json` são controles técnicos; os antigos podem ser removidos após o dia indicado (UTC), sem mexer nos `leads-...jsonl`. O limite é uma proteção básica, não substitui controles antiabuso do servidor.

## Problemas comuns

- **Erro 503 no formulário**: falta de `elo-private`, caminho incorreto, `open_basedir`, permissões de escrita ou espaço em disco. Nenhuma mensagem de sucesso é exibida se a gravação falhar.
- **Erro 429**: limite de envios; aguarde 10 minutos ou use WhatsApp.
- **Erro 405 ao abrir a API no navegador**: esperado; ela recebe POST via formulário.
- **API baixada como arquivo ou código PHP visível**: PHP não foi habilitado. Tire o site do ar até corrigir.
- **Página em branco/imagens ausentes**: confira se enviou o conteúdo de `site-publico` na raiz, incluindo `assets`, `brand`, `fonts` e `images`, sem renomeá-los.
- **Alterações antigas em cache**: envie todos os novos arquivos do mesmo build e limpe cache/CDN.

## Atualizar o site sem perder pedidos

Atualize o conteúdo público e, se necessário, `receiver.php` e `contract.json`, **preservando `elo-private/data/`**. Não extraia um ZIP por cima apagando ou substituindo essa pasta.

Neste projeto, o comando `npm run build:hosting` regenera o ZIP; `npm run test:hosting` testa o pacote extraído.

## Alternativa Node.js

O build original segue disponível com `npm run build`: produz `dist/public` e `dist/index.cjs`. Ele requer Node.js 20+, dependências do projeto e PostgreSQL com a tabela `inquiries` preparada. O início é `NODE_ENV=production node dist/index.cjs`. Não envie só `dist/public` esperando que o formulário Node funcione.

Para esta alternativa, a hospedagem precisa configurar o banco/variáveis com segurança, o processo Node, a porta e o proxy HTTPS. Não copie credenciais do ambiente para arquivos públicos.

# ELO CoLab — alternativa Node.js + PostgreSQL

Use esta versão somente se o plano permitir processos Node.js e conexão com PostgreSQL. Para hospedagem compartilhada ou somente estática, use o ZIP `elo-colab-site-estatico.zip`.

## Conteúdo

- `dist/public/`: site pronto, com imagens e fontes locais.
- `dist/index.cjs`: servidor Express compilado.
- `package.json` e `package-lock.json`: dependências fixadas para instalação.
- `schema-banco-novo.sql`: estrutura para um banco PostgreSQL novo/vazio.

Não há credenciais, banco de dados, cadastros ou `.env` no pacote. O servidor precisa de configurações próprias no painel do provedor.

## Instalação

1. Faça backup do site anterior.
2. Extraia em uma **pasta de aplicação**, não na pasta de arquivos públicos. Não exponha o ZIP ou os arquivos do servidor pelo domínio.
3. Selecione Node.js **20 ou superior** e execute `npm ci --omit=dev`.
4. Provisione PostgreSQL na hospedagem e configure **DATABASE_URL** de forma privada no painel. Nunca a escreva no HTML ou nos arquivos públicos.
5. Se o banco for novo, execute `schema-banco-novo.sql` nele. Se precisar preservar cadastros anteriores, faça uma migração separada e controlada; este ZIP não os inclui.
6. Configure `NODE_ENV=production` e `PORT` conforme a hospedagem. Use `npm start` ou o arquivo de inicialização `dist/index.cjs`, conforme o painel.
7. Encaminhe o domínio HTTPS para o processo Node com o proxy do provedor. O servidor atende na porta configurada em `PORT`.
8. Reinicie a aplicação e confira página, imagens, fontes, galeria, WhatsApp e Instagram.

No Plesk, selecione a raiz da aplicação, a raiz pública `dist/public`, o modo de produção e o arquivo inicial `dist/index.cjs`, **se o módulo Node.js do plano aceitar esse formato**. Se não aceitar, peça configuração adequada ao provedor; os recursos variam por plano.

Esta versão mantém as APIs existentes, mas a landing page atual não exibe nem envia um formulário de visita. Para publicar somente a página e seus links de contato, sem banco de dados, use o pacote estático. Não misture arquivos dos dois pacotes.

As configurações de SSL do PostgreSQL dependem do provedor. Confirme a forma de conexão antes de contratar; não desative a verificação de certificados para contornar erros.

## Atualização e backups

Preserve o banco e suas credenciais privadas. Substitua os arquivos de uma versão de forma consistente, instale dependências pelo lockfile e reinicie o processo. Cadastros não devem ser colocados em URLs públicas.

O build mantém a navegação, as fotos e os contatos atuais. Endereço completo e horários continuam como placeholders até a confirmação da clínica.

## Limites da verificação

O build e o servidor podem ser testados neste ambiente, mas a compatibilidade com um plano ainda desconhecido depende da versão do Node, banco, permissões, proxy e configuração do painel. Não há migração de dados nem publicação automática.

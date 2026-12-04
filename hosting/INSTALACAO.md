# ELO CoLab — instalação do site estático em `/colab`

## O que contém o pacote

- `site-publico/colab/`: site compilado para o endereço `/colab/`, com imagens, logotipos, ícone de WhatsApp, fontes, `404.html` e `.htaccess`.
- `SHA256SUMS.txt`: hashes para conferir a integridade do conteúdo.

Esta versão é estática: **não precisa de PHP, Node.js, PostgreSQL, MySQL, formulário ou instalação de dependências**. A galeria, a navegação e os links de WhatsApp e Instagram funcionam no navegador. O formulário “Agende uma visita” não faz parte da versão atual do site.

Nenhum banco de dados, cadastro real, segredo, credencial ou arquivo `.env` está incluído. O pacote não altera DNS nem configura e-mail.

## Instalação

1. Baixe e extraia `elo-colab-site-estatico.zip` no computador.
2. No painel da hospedagem, abra o gerenciador de arquivos ou use SFTP.
3. Localize a pasta pública do domínio — normalmente `public_html`, `httpdocs` ou `www`.
4. Envie a pasta **`colab/`** (que está dentro de `site-publico/`) para dentro da pasta pública do domínio (ficando em `public_html/colab/`), incluindo o arquivo oculto `.htaccess` dentro dela. **Não substitua os arquivos da raiz**, preservando o site principal da Elo.
5. Acesse `https://seudominio.com.br/colab/` e confira o site em computador e celular.

O domínio deve apontar para esta hospedagem para mostrar o site. Esta transferência, por si só, não muda registros de e-mail (MX) nem cria caixas postais. Não remova registros DNS de e-mail ao apontar o site.

Faça uma cópia dos arquivos que já estiverem na pasta pública antes de substituí-los. O ZIP não inclui arquivos de outros sites nem altera os registros DNS.

## Compatibilidade e limites

Hostinger, HostGator e Plesk são exemplos de painéis. Para esta versão estática, a hospedagem precisa apenas servir arquivos HTML, CSS, JavaScript, imagens e fontes. O `.htaccess` auxilia em Apache/LiteSpeed; Nginx ignora esse arquivo, mas ainda pode servir o conteúdo sem ajustes de PHP. Se o plano for configurado em uma subpasta, peça ao suporte as regras de caminho adequadas antes de publicar.

O site não envia pedidos de visita por formulário porque essa seção foi removida. Os visitantes continuam podendo iniciar o contato pelos links de WhatsApp e Instagram.

## Conferência após o envio

- Abra a página inicial em HTTPS.
- Confira menu, fotos, galeria ampliada e visualização em celular.
- Abra os links oficiais de WhatsApp e Instagram.
- Verifique no navegador se imagens, fontes e arquivos carregam sem erros.
- Confirme que o site anterior ou páginas de e-mail não foram removidos por engano.

O pacote pode ser validado localmente, mas o provedor, as permissões e a configuração final do domínio só podem ser confirmados na hospedagem escolhida.

## Versão com servidor

Se o plano exigir um servidor de aplicação Node.js, use o pacote separado `elo-colab-node-postgresql.zip`. Ele requer Node.js 20+, PostgreSQL e configuração privada no painel. Não envie apenas a pasta `dist/public` esperando ter o servidor. Não misture os arquivos dos pacotes.

Neste projeto, `npm run build:hosting` gera o pacote estático, e `npm run test:hosting` valida a versão ZIP extraída.

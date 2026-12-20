# Folhas do Sagrado — Victor Starck

Site estático (HTML, CSS e JavaScript puros) com diário, fundamentos e biblioteca de estudo na Quimbanda.
Publicado via GitHub Pages: https://folhasdosagrado.github.io/victor-starck/

## Estrutura

- `index.html` — marcação e seções (Início, Quem Sou, O Templo, Nganga Bafwa, Livros, Orientações)
- `style.css` — paleta, tipografia e layout responsivo
- `script.js` — navegação entre seções, posts do diário, filtros e modal de leitura
- `hero-bg.webp` / `hero-bg-mobile.webp` — imagem do banner (desktop e celular)

## Como editar

- **WhatsApp:** `WHATSAPP_NUMERO` (Victor) vale para "Fale Conosco" e Orientações. O contato do templo (Nganga) é `TEMPLO.telefone`, no mesmo arquivo.
- **Dados do templo:** preencha o bloco `TEMPLO` no `script.js` (endereço, horários, Instagram, e-mail e link do mapa). Campos vazios mostram "A confirmar" (endereço e horários) ou ficam escondidos (links).
- **Logo do templo:** substitua `logo-templo.webp` mantendo o nome do arquivo (imagem quadrada, por exemplo 640×640).
- **Link do PDF do livro:** altere `LIVRO_LINK_PDF` no `script.js` e cole o link de compartilhamento do Google Drive ("Qualquer pessoa com o link"). O site gera sozinho os botões "Baixar em PDF" e "Ler online".
- **Trocar a capa do livro:** substitua o arquivo `grimorio.jpg` por outro com o mesmo nome (proporção 2:3, por exemplo 800×1200). Ela muda na home e na biblioteca.
- **Descrição do livro:** edite o texto do card `livro-destaque` na seção Livros do `index.html`.

- **Novo texto no diário:** copie um bloco dentro de `posts` no início do `script.js`, com `id` único.
- **WhatsApp:** altere `WHATSAPP_NUMERO` no `script.js` (DDI + DDD + número, só dígitos). Vale para todos os botões.
- **Após mudar CSS/JS:** aumente o `?v=` nas tags `<link>` e `<script>` do `index.html` para o navegador buscar a versão nova.

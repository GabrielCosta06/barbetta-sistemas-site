# Barbetta Sistemas

Site institucional da Barbetta Sistemas. Apresenta o desenvolvimento de sistemas sob medida para lojas, restaurantes e outros negócios, além de um catálogo de cinco demonstrações de sites. As empresas apresentadas nos modelos são fictícias.

## Abrir e editar

- Abra `dist/index.html` no navegador para navegar na versão gerada.
- Use `npm run dev` para reconstruir o site e abrir a prévia HTTP local.
- Use `npm run build` para gerar a versão estática em `dist/`.

O conteúdo dos modelos fica em `scripts/modelos.mjs`. A estrutura das páginas fica em `scripts/build.mjs`. Estilos, scripts do navegador e imagens estão em `src/`.

As páginas por setor e os escopos comerciais são definidos em `scripts/marketing.mjs`. O catálogo aponta para a prévia compartilhável e o comparador de modelos. O build gera também o sitemap e os metadados de compartilhamento.

O [painel de pedidos](dist/sistemas/pedidos/index.html) demonstra como cadastrar um pedido e avançar pelas etapas Recebido, Em preparo e Pronto. Os dados são fictícios e o quadro reinicia ao atualizar a página.

O [painel de estoque](dist/sistemas/estoque/index.html) mostra entradas, saídas e reservas por produto, além do saldo disponível e dos itens para repor. Os saldos fictícios também reiniciam ao atualizar a página.

## Contato

Os links comerciais abrem o WhatsApp no número configurado em `scripts/build.mjs`. A mensagem inicial acompanha o contexto da página, como o setor, o nome do modelo ou o pedido de um sistema sob medida.

Quando o domínio próprio estiver conectado e verificado, ajuste `site.origin` em `scripts/marketing.mjs`. Preencha `site.email` com um endereço comercial ativo. Reconstrua e publique para atualizar os links canônicos, o sitemap e os contatos exibidos.

## Portfólio

Registre em `clientProjects` os trabalhos autorizados para publicação, com nome, pedido, solução, resultado e link. Use resultados que possam ser confirmados. As demonstrações do catálogo têm inscrições próprias como exemplos fictícios.

As animações contínuas rodam enquanto suas seções estão visíveis. O controle de pausa respeita a preferência inicial de movimento reduzido e guarda a escolha na sessão do navegador. A transição de imagem entre as páginas usa a API View Transition quando o navegador oferece suporte.

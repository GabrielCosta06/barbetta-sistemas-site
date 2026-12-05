# Barbetta Sites

Site institucional com catálogo de cinco demonstrações e uma apresentação do serviço de criação sob medida. As empresas apresentadas nos modelos são fictícias.

## Abrir e editar

- Abra `dist/index.html` no navegador para navegar na versão gerada.
- Use `npm run dev` para reconstruir o site e abrir a prévia HTTP local.
- Use `npm run build` para gerar a versão estática em `dist/`.

O conteúdo dos modelos fica em `scripts/modelos.mjs`. A estrutura das páginas fica em `scripts/build.mjs`. Estilos, scripts do navegador e imagens estão em `src/`.

## Contato

Os links comerciais abrem o WhatsApp no número configurado em `scripts/build.mjs`. A mensagem inicial acompanha o contexto da página, como o nome do modelo ou o pedido de site sob medida.

As animações contínuas rodam enquanto suas seções estão visíveis. O controle de pausa respeita a preferência inicial de movimento reduzido e guarda a escolha na sessão do navegador. A transição de imagem entre as páginas usa a API View Transition quando o navegador oferece suporte.

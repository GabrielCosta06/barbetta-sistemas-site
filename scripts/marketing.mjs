export const site = {
  origin: 'https://barbetta-sistemas.gabriexop.chatgpt.site',
  email: '',
};

export const restaurantOffer = {
  modelId: 'terra-e-brasa',
  title: 'Cardápio online e pedidos de reserva pelo WhatsApp',
  description: 'Reúna cardápio, horários e endereço em um site fácil de usar no celular. O cliente consulta as informações e fala direto com a sua equipe.',
  quoteLabel: 'Pedir orçamento no WhatsApp',
  quoteMessage: 'Olá, Barbetta Sistemas! Quero um orçamento para um site com cardápio online para meu restaurante.',
  reviewLabel: 'Pedir análise do meu cardápio',
  reviewMessage: 'Olá, Barbetta Sistemas! Quero uma análise gratuita de como meu cardápio aparece no celular. O link atual é: ',
  guideTitle: 'Quanto custa um site para restaurante?',
  guidePath: 'guias/quanto-custa-site-para-restaurante/',
};

export const orderDemo = {
  path: 'sistemas/pedidos/',
  title: 'Painel de pedidos',
  quoteMessage: 'Olá, Barbetta Sistemas! Testei o painel de pedidos e quero conversar sobre esse fluxo para o meu negócio.',
};

export const inventoryDemo = {
  path: 'sistemas/estoque/',
  title: 'Painel de estoque',
  quoteMessage: 'Olá, Barbetta Sistemas! Testei o painel de estoque e quero conversar sobre controle de estoque e reservas para a minha loja.',
  products: [
    { id: 'CAM-P', name: 'Camiseta básica P', total: 12, reserved: 2, minimum: 4 },
    { id: 'CAM-M', name: 'Camiseta básica M', total: 6, reserved: 3, minimum: 3 },
    { id: 'JEA-40', name: 'Calça jeans 40', total: 8, reserved: 1, minimum: 2 },
    { id: 'TEN-38', name: 'Tênis branco 38', total: 2, reserved: 2, minimum: 1 },
  ],
};

export const sectors = {
  'terra-e-brasa': {
    id: 'gastronomia',
    name: 'Gastronomia',
    title: 'Sites para restaurantes e negócios de gastronomia',
    description: restaurantOffer.description,
    sections: [
      ['Cardápio fácil de consultar', 'Organize pratos, bebidas e preços por categoria para o cliente encontrar o que procura pelo celular.'],
      ['Informações da casa', 'Reúna endereço, horários e fotos do espaço para o visitante planejar a visita.'],
      ['Caminho para a reserva', 'Ofereça um botão para WhatsApp ou inclua a plataforma de reservas na proposta.'],
    ],
  },
  'clinica-horizonte': {
    id: 'clinicas',
    name: 'Clínicas e consultórios',
    title: 'Sites para clínicas e consultórios',
    description: 'Apresente a clínica, as especialidades e o caminho para o paciente solicitar atendimento.',
    sections: [
      ['Especialidades em destaque', 'Dê uma página ou seção para cada área de atendimento com orientações de contato.'],
      ['Apresentação e localização', 'Mostre a equipe, o espaço e os canais da recepção em informações fáceis de encontrar.'],
      ['Solicitação de agendamento', 'Indique o contato da recepção ou avalie a integração com a agenda usada pela clínica.'],
    ],
  },
  'vertice-arquitetura': {
    id: 'arquitetura',
    name: 'Arquitetura',
    title: 'Sites para arquitetos e escritórios de arquitetura',
    description: 'Reúna o portfólio, apresente o processo do escritório e facilite o primeiro contato de quem quer iniciar um projeto.',
    sections: [
      ['Portfólio de projetos', 'Combine imagens, tipologia e descrições para mostrar como o escritório trabalha.'],
      ['Perfil do escritório', 'Apresente serviços e etapas de trabalho para ajudar o cliente a entender a proposta.'],
      ['Contato por tipo de projeto', 'Destaque o caminho para pedir informações sobre arquitetura residencial, comercial ou interiores.'],
    ],
  },
  'nexo-consultoria': {
    id: 'servicos',
    name: 'Prestadores de serviços',
    title: 'Sites para prestadores de serviços e consultorias',
    description: 'Explique quais serviços você oferece, para quem trabalha e como solicitar uma proposta.',
    sections: [
      ['Serviços com exemplos', 'Descreva as entregas de cada serviço com situações que o cliente reconheça.'],
      ['Método de trabalho', 'Apresente as etapas para alinhar expectativas antes da primeira conversa.'],
      ['Pedido de proposta', 'Direcione o visitante para o WhatsApp ou combine um formulário de contato no escopo.'],
    ],
  },
  'forma-casa': {
    id: 'lojas',
    name: 'Lojas',
    title: 'Sistemas, sites e catálogos para lojas',
    description: 'Organize estoque, pedidos e rotinas da loja com um sistema sob medida. Para vender online, apresente produtos em um site ou catálogo.',
    sections: [
      ['Vitrine de produtos', 'Reúna fotos, descrições e preços em uma coleção que o cliente possa consultar pelo celular.'],
      ['Informações da loja', 'Explique como comprar, quais regiões você atende e como falar com a equipe.'],
      ['Pedidos e integrações', 'Comece com um catálogo e contato pelo WhatsApp ou inclua uma integração de comércio eletrônico na proposta.'],
    ],
  },
};

export const offers = [
  {
    title: 'Site institucional',
    description: 'Para apresentar a empresa e abrir um canal de contato.',
    included: ['Apresentação da empresa e dos serviços', 'Seção de contato com WhatsApp', 'Layout adaptado para celular e desktop'],
    optional: ['Páginas por serviço', 'Painel de edição de conteúdo'],
  },
  {
    title: 'Catálogo online',
    description: 'Para apresentar produtos ou serviços que o cliente possa consultar.',
    included: ['Vitrine com fotos e descrições', 'Organização por categorias', 'Caminho para consultar disponibilidade ou pedir'],
    optional: ['Painel para gerenciar itens', 'Integração com plataforma de vendas'],
  },
  {
    title: 'Sistema sob medida',
    description: 'Para organizar uma rotina da empresa, dos pedidos ao estoque, aos agendamentos ou ao atendimento.',
    included: ['Mapeamento do processo e das pessoas que usam o sistema', 'Desenvolvimento do fluxo definido na proposta', 'Testes com uma prévia antes da entrega'],
    optional: ['Integrações com ferramentas que a empresa já usa', 'Perfis de acesso e relatórios'],
  },
];

// Add a case only after confirming that its details can be published.
// Each entry uses name, challenge, solution, outcome and url.
export const clientProjects = [];

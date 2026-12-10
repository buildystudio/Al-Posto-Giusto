export type Locale = 'pt' | 'en' | 'es' | 'fr' | 'de';

export type MenuTabId = 'starters' | 'share' | 'mains' | 'groups' | 'desserts';

export interface MenuDish {
  id: string;
  name: string;
  price: string;
  unit?: string;
  description: string;
  highlightNote?: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  source: string;
  rating: string;
}

export interface LegalDoc {
  title: string;
  paragraphs: string[];
}

export interface LocaleContent {
  metaTitle: string;
  nav: {
    menu: string;
    story: string;
    events: string;
    contact: string;
    reserve: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    locationLine: string;
    hoursPill: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    photoRoomTag: string;
    photoCornerTag: string;
  };
  trust: {
    googleScore: string;
    googleMeta: string;
    theForkScore: string;
    theForkMeta: string;
    pressLabel: string;
    pressMeta: string;
    capacityValue: string;
    capacityMeta: string;
  };
  story: {
    kicker: string;
    title: string;
    lead: string;
    bodyOne: string;
    bodyTwo: string;
    signatureNames: string;
    signatureRoles: string;
    interiorCaption: string;
    atelierTag: string;
    atelierLinkLabel: string;
  };
  menu: {
    kicker: string;
    title: string;
    subtitle: string;
    avgPriceNote: string;
    downloadPdfCta: string;
    tabs: Record<MenuTabId, string>;
    tabDescriptions: Record<MenuTabId, string>;
    items: Record<MenuTabId, MenuDish[]>;
    groupCta: string;
    groupNote: string;
    galleryKicker: string;
    photoPregoTag: string;
    photoPregoCaption: string;
    photoNatasTag: string;
    photoNatasCaption: string;
    photoTartareCaption: string;
    photoCroquetesCaption: string;
    photoPicaPauCaption: string;
    photoMoquecaCaption: string;
    photoPatoCaption: string;
    photoRobaloCaption: string;
    dietaryNote: string;
  };
  events: {
    kicker: string;
    title: string;
    lead: string;
    body: string;
    statInteriorValue: string;
    statInteriorLabel: string;
    statTerraceValue: string;
    statTerraceLabel: string;
    statTotalValue: string;
    statTotalLabel: string;
    ctaWhatsApp: string;
    secondaryNote: string;
    photoCaption: string;
  };
  reviews: {
    kicker: string;
    title: string;
    pressTag: string;
    pressQuote: string;
    pressLinkLabel: string;
    googleMapsLinkLabel: string;
    items: ReviewItem[];
  };
  modal: {
    title: string;
    subtitle: string;
    closeLabel: string;
    umaiTitle: string;
    umaiDescription: string;
    umaiCta: string;
    dividerOr: string;
    whatsappTitle: string;
    whatsappDescription: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    guestsSuffix: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitCta: string;
    readyTitle: string;
    readyDescription: string;
    openWhatsAppCta: string;
    editDetailsCta: string;
    theForkPrefix: string;
    theForkLinkText: string;
    errors: {
      missingDate: string;
      sundayClosed: string;
      missingTime: string;
      invalidGuests: string;
    };
  };
  footer: {
    kicker: string;
    title: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursWeek: string;
    hoursKitchen: string;
    hoursSunday: string;
    servicesLabel: string;
    serviceTerrace: string;
    serviceEvents: string;
    serviceTakeaway: string;
    takeawayLinkLabel: string;
    ctaReserve: string;
    ctaWhatsApp: string;
    ctaCall: string;
    ctaDirections: string;
    instagramLabel: string;
    legalLivro: string;
    legalPrivacy: string;
    legalRal: string;
    rights: string;
  };
  legalModals: {
    privacy: LegalDoc;
    ral: LegalDoc;
  };
}

export const RESTAURANT_LINKS = {
  umai: 'https://reservation.umai.io/pt/widget/essence',
  theFork: 'https://www.thefork.pt/restaurante/essence-r854923',
  theForkReviews: 'https://www.thefork.pt/restaurante/essence-r854923/avaliacoes',
  nitArticle:
    'https://www.nit.pt/comida/restaurantes/comida-portuguesa-com-alma-e-assim-o-novo-restaurante-do-parque-das-nacoes',
  uberEats:
    'https://www.ubereats.com/pt-en/store/essence-restaurante/8b0YxdYNVwGRU6FHwzaXeQ',
  whatsappBase: 'https://wa.me/351965554155',
  phoneHref: 'tel:+351965554155',
  phoneDisplay: '+351 965 554 155',
  googleMaps:
    'https://www.google.com/maps/place/Essence+Restaurante/@38.7552505,-9.09709,17z/data=!3m1!4b1!4m6!3m5!1s0xd19310deee794cb:0xdebf3791b69b13b3!8m2!3d38.7552505!4d-9.09709!16s%2Fg%2F11yskrrmcb',
  instagram: 'https://www.instagram.com/essence.restaurante/',
  livroReclamacoes: 'https://www.livroreclamacoes.pt/Inicio/',
} as const;

export const LOCALES: { code: Locale; label: string; nativeName: string }[] = [
  { code: 'pt', label: 'PT', nativeName: 'Português' },
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'es', label: 'ES', nativeName: 'Español' },
  { code: 'fr', label: 'FR', nativeName: 'Français' },
  { code: 'de', label: 'DE', nativeName: 'Deutsch' },
];

export const CONTENT: Record<Locale, LocaleContent> = {
  pt: {
    metaTitle: 'Essence Restaurante — Comida portuguesa com alma | Lisboa',
    nav: {
      menu: 'A Carta',
      story: 'A Nossa História',
      events: 'Eventos Privados',
      contact: 'Contactos',
      reserve: 'Reservar Mesa',
      openMenuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
    },
    hero: {
      locationLine: 'Alameda dos Oceanos 1 · Parque das Nações, Lisboa',
      hoursPill: 'Seg–Sáb · 12:00 – 23:00',
      headline: 'Comida portuguesa com alma, sem cerimónias.',
      subheadline:
        'Cozinha de conforto com toque contemporâneo, pratos para partilhar e esplanada na Alameda dos Oceanos.',
      ctaPrimary: 'Reservar Mesa',
      ctaSecondary: 'Ver Carta',
      photoRoomTag: 'O Salão · Azulejos & Veludo',
      photoCornerTag: 'Mesa Privada · ESSENCE',
    },
    trust: {
      googleScore: '4.6 ★ Google',
      googleMeta: '53+ avaliações verificadas',
      theForkScore: '9.3 / 10 TheFork',
      theForkMeta: '470+ avaliações',
      pressLabel: 'Destaque na NiT',
      pressMeta: '“Comida portuguesa com alma”',
      capacityValue: '35 Interior · 50 Esplanada',
      capacityMeta: '85 lugares no Parque das Nações',
    },
    story: {
      kicker: 'A Nossa História',
      title: 'Hospitalidade de nome próprio, longe da pressa das avenidas turísticas.',
      lead: 'Aberto no final de 2025 por Creusa Pinheiro e pelo chef Filipe Paiva, o Essence nasceu da vontade de devolver proximidade, tempo e sabor verdadeiro à mesa no Parque das Nações.',
      bodyOne:
        'Aqui não há menus intermináveis nem formalismos frios. A carta é curta de propósito: cada prato parte da memória da cozinha portuguesa de conforto e ganha tensão contemporânea com notas asiáticas e latino-americanas — ponzu, chimichurri de alho assado, sriracha ou mel picante.',
      bodyTwo:
        'Com uma sala acolhedora de 70 m² e uma esplanada soalheira com 50 lugares, recebemos quem vem almoçar sem pressa, partilhar petiscos ao fim da tarde ou celebrar um jantar longo com a família e a equipa.',
      signatureNames: 'Creusa Pinheiro & Filipe Paiva',
      signatureRoles: 'Fundadora & Chef de Cozinha · Desde 2025',
      interiorCaption: 'Garrafeira & luz quente · Seleção de vinhos portugueses',
      atelierTag: 'Canva Atelier · Edição Impressa',
      atelierLinkLabel: 'Abrir Carta (PDF)',
    },
    menu: {
      kicker: 'A Carta',
      title: 'Pratos diretos, nomes atrevidos.',
      subtitle:
        'Pensada para colocar no centro da mesa, partilhar sem regras e pedir mais uma garrafa.',
      avgPriceNote: 'Preço médio aprox. 26 €',
      downloadPdfCta: 'Carta Editorial (PDF)',
      tabs: {
        starters: 'Para Começar',
        share: 'Para Partilhar',
        mains: 'Pratos Principais',
        groups: 'Para Grupos & Partilha',
        desserts: 'Só Mais Uma (Sobremesas)',
      },
      tabDescriptions: {
        starters: 'Pão artesanal de massa mãe, azeitonas e queijos para abrir o apetite.',
        share: 'Entradas e pratos de centro de mesa para começar sem cerimónias.',
        mains: 'Carnes na brasa, peixes do Atlântico e clássicos portugueses com assinatura da casa.',
        groups: 'A nossa tábua icónica pensada para celebrar à volta da mesa.',
        desserts: 'Porque a última colherada nunca é demais.',
      },
      items: {
        starters: [
          {
            id: 'cestinho-pao',
            name: 'Cestinho de pão',
            price: '3 €',
            description: 'Pão artesanal de massa mãe servido quente.',
          },
          {
            id: 'azeitonas-azeite',
            name: 'Azeitonas e azeite',
            price: '3,50 €',
            description: 'Azeitonas temperadas e azeite virgem extra português.',
          },
          {
            id: 'manteiga-porcao',
            name: 'Manteiga',
            price: '1,50 €',
            unit: '/ porção',
            description: 'Porção individual de manteiga para acompanhar o pão.',
          },
          {
            id: 'queijo-seco',
            name: 'Queijo seco',
            price: '7,50 €',
            description: 'Queijo curado português de sabor intenso.',
          },
          {
            id: 'queijo-cabra-atabafado',
            name: 'Queijo de cabra atabafado',
            price: '8,50 €',
            description: 'Queijo de cabra servido com redução balsâmica.',
          },
        ],
        share: [
          {
            id: 'camarao-sem-juizo',
            name: 'Camarão sem juízo',
            price: '22 €',
            description: 'Camarão salteado em molho apurado das cabeças, alho e limão.',
          },
          {
            id: 'tartaro-sem-cerimonias',
            name: 'Tártaro sem cerimónias',
            price: '21 €',
            description:
              'Tártaro de novilho cortado à faca, maionese picante, ponzu, parmesão curado e brioche tostado.',
          },
          {
            id: 'atum-indiscreto',
            name: 'Atum indiscreto',
            price: '21 €',
            description: 'Atum braseado, sriracha, molho ponzu, sésamo tostado e cebolinho.',
          },
          {
            id: 'tacos-fora-da-lei',
            name: 'Tacos fora da lei',
            price: '18 €',
            description:
              'Fraldinha na brasa, maionese de manga e caril, pickle de cebola roxa, cebola crocante, coentros e lima.',
          },
          {
            id: 'camarao-bang-bang',
            name: 'Camarão bang bang',
            price: '16 €',
            description: 'Camarão crocante envolvido em molho bang bang e raspa de lima.',
          },
          {
            id: 'frango-indecente',
            name: 'Frango indecente',
            price: '16 €',
            description:
              'Frango karaage crocante, crème fraîche, maionese sriracha, ovas tobiko e cebola confitada com bacon.',
          },
          {
            id: 'pica-pau-lombo',
            name: 'Pica-pau de lombo',
            price: '14,90 €',
            description: 'Cubos de lombo de novilho salteados com alho, vinho, mostarda e especiarias.',
          },
          {
            id: 'bimis-segundas-intencoes',
            name: 'Bimis com segundas intenções',
            price: '13 €',
            description:
              'Bimis assados, molho dirty caesar com alho assado, cebola crocante e mel picante.',
          },
          {
            id: 'dirty-fries',
            name: 'Dirty Fries',
            price: '13 €',
            description:
              'Batata frita estaladiça com molho de francesinha, chouriço, jalapeños, Queijo da Serra e cebola crocante.',
          },
          {
            id: 'alheira-mel-queijo-serra',
            name: 'Alheira com mel e queijo da serra',
            price: '9 €',
            description: 'Alheira tradicional servida com fio de mel e Queijo da Serra cremoso.',
          },
          {
            id: 'croquetes-novilho',
            name: 'Croquetes de novilho',
            price: '3,50 €',
            unit: '/ un.',
            description: 'Croquetes artesanais de novilho servidos com mostarda e mel.',
          },
        ],
        mains: [
          {
            id: 'moqueca-sem-vergonha',
            name: 'Moqueca sem vergonha',
            price: '35 €',
            description: 'Corvina e camarão em leite de coco, lima, coentros frescos e arroz basmati.',
          },
          {
            id: 'fraldinha-brasa',
            name: 'Fraldinha na brasa',
            price: '32,50 €',
            description:
              'Fraldinha grelhada no ponto, chimichurri de alho assado, batata frita estaladiça e tomate cherry assado.',
          },
          {
            id: 'pato-confitado',
            name: 'Pato confitado',
            price: '31 €',
            description:
              'Pato confitado servido com arroz cremoso de cogumelos, queijo da ilha, cebola crocante, mel e laranja.',
          },
          {
            id: 'robalo-sem-pudor',
            name: 'Robalo sem pudor',
            price: '27 €',
            description:
              'Filete de robalo acompanhado de arroz cremoso de limão e coentros, amêijoa e presunto crocante.',
          },
          {
            id: 'trinchadinho',
            name: 'Trinchadinho',
            price: '27 €',
            description:
              'Bife de vaca trinchado, molho à Marrare com cogumelos salteados e batatas fritas com parmesão e limão.',
          },
          {
            id: 'bife-frigideira',
            name: 'Bife na frigideira',
            price: '25 €',
            description:
              'Bife da alcatra na frigideira, ovo estrelado, presunto curado, batata frita e molho clássico da casa.',
          },
          {
            id: 'caril-camarao-maca-verde',
            name: 'Caril de camarão com maçã verde',
            price: '25 €',
            description:
              'Camarão envolvido em caril aromático com maçã verde, leite de coco, lima, coentros e arroz basmati.',
          },
          {
            id: 'prego-lombo',
            name: 'Prego do lombo',
            price: '22 €',
            description:
              'Lombo de novilho em bolo do caco, presunto, Queijo da Serra, maionese de alho e ervas, acompanhado de batata frita.',
          },
          {
            id: 'arroz-cremoso-camarao',
            name: 'Arroz cremoso de limão, coentros e camarão',
            price: '18 €',
            description: 'Arroz cremoso perfumado com limão, coentros frescos e camarão salteado.',
          },
        ],
        groups: [
          {
            id: 'sem-pudor',
            name: 'Sem pudor',
            price: '129 €',
            description:
              'Grande tábua de partilha com chuletón maturado, bife da vazia com Queijo da Serra e fraldinha na brasa.',
            highlightNote: 'Ideal para 3 a 4 pessoas · Acompanhamentos incluídos',
          },
        ],
        desserts: [
          {
            id: 'natas-do-ceu',
            name: 'Natas do céu 18+',
            price: '9 €',
            description: 'Gelado de natas, doce de ovos aveludado, bolacha estaladiça e canela.',
          },
          {
            id: 'mousse-chocolate',
            name: 'Mousse de chocolate',
            price: '8 €',
            description: 'Chocolate negro intenso finalizado com flor de sal.',
          },
        ],
      },
      groupCta: 'Reservar Mesa para Grupo',
      groupNote: 'Quer preparar um menu de partilha personalizado? Fale connosco no WhatsApp.',
      galleryKicker: 'Na Cozinha · Da Entrada à Sobremesa',
      photoPregoTag: 'Prato Principal',
      photoPregoCaption: 'Prego do lombo · Bolo do caco, presunto, Queijo da Serra e batata frita',
      photoNatasTag: 'Só Mais Uma',
      photoNatasCaption: 'Natas do céu 18+ · Gelado de natas, doce de ovos, bolacha e canela',
      photoTartareCaption: 'Tártaro sem cerimónias · Brioche tostado e parmesão',
      photoCroquetesCaption: 'Croquetes de novilho · Mostarda artesanal e ervas frescas',
      photoPicaPauCaption: 'Pica-pau de lombo · Molho apurado de alho e pickle de cebola roxa',
      photoMoquecaCaption: 'Moqueca sem vergonha · Corvina e camarão em leite de coco',
      photoPatoCaption: 'Pato confitado · Arroz cremoso de cogumelos e queijo da ilha',
      photoRobaloCaption: 'Robalo sem pudor · Puré vibrante e legumes salteados',
      dietaryNote: 'IVA incluído à taxa legal em vigor. Informe a nossa equipa sobre alergénios.',
    },
    events: {
      kicker: 'Eventos Privados & Empresas',
      title: 'Jantares de empresa, aniversários e celebrações à porta fechada.',
      lead: 'No coração empresarial do Parque das Nações, criamos menus de partilha à medida para equipas, grupos de amigos e eventos exclusivos com total privacidade.',
      body: 'Desde jantares corporativos para 12 pessoas até à reserva integral do restaurante (Full-Venue Buyout), tratamos de cada detalhe — seleção de vinhos portugueses, pratos ao centro e ritmo de serviço afinado ao vosso programa.',
      statInteriorValue: '35',
      statInteriorLabel: 'Lugares na sala interior',
      statTerraceValue: '50',
      statTerraceLabel: 'Lugares na esplanada',
      statTotalValue: '85',
      statTotalLabel: 'Capacidade total (Buyout)',
      ctaWhatsApp: 'Pedir Proposta via WhatsApp',
      secondaryNote: 'Resposta direta pela equipa de gestão · Sem intermediários',
      photoCaption: 'Ao balcão & à mesa · Barman, petiscos com caviar, partilha e cocktails de autor',
    },
    reviews: {
      kicker: 'Na Imprensa & À Mesa',
      title: 'O que diz quem já se sentou connosco.',
      pressTag: 'Destaque Editorial · NiT',
      pressQuote:
        '“Comida portuguesa com alma: é assim o novo restaurante do Parque das Nações.”',
      pressLinkLabel: 'Ler artigo na NiT',
      googleMapsLinkLabel: 'Fotos & Críticas Google (4.6 ★)',
      items: [
        {
          id: 'rev-1',
          quote:
            'O tártaro sem cerimónias e o camarão sem juízo são obrigatórios. Carta enxuta, sabores intensos e pratos pensados mesmo para partilhar sem pressa.',
          author: 'Inês M.',
          source: 'TheFork',
          rating: '10 / 10',
        },
        {
          id: 'rev-2',
          quote:
            'Atendimento genuinamente caloroso e atento — sente-se a dedicação da Creusa e da equipa desde o primeiro minuto. Uma lufada de ar fresco no Parque das Nações.',
          author: 'Tiago R.',
          source: 'Google',
          rating: '5 ★',
        },
        {
          id: 'rev-3',
          quote:
            'Ambiente elegante mas zero pretensioso, perfeito tanto para um jantar a dois como para um grupo na esplanada. A fraldinha na brasa veio no ponto exato.',
          author: 'Sophie L.',
          source: 'TheFork',
          rating: '9.5 / 10',
        },
      ],
    },
    modal: {
      title: 'Reservar Mesa',
      subtitle: 'Escolha a reserva instantânea online ou fale diretamente connosco no WhatsApp.',
      closeLabel: 'Fechar janela de reserva',
      umaiTitle: 'Reserva Online Direta (Umai)',
      umaiDescription:
        'Confirmação imediata da sua mesa na sala ou esplanada, diretamente no nosso sistema.',
      umaiCta: 'Confirmar Mesa via Umai',
      dividerOr: 'ou para grupos e pedidos especiais',
      whatsappTitle: 'Reservar por WhatsApp',
      whatsappDescription:
        'Ideal para grupos, esplanada, eventos privados ou restrições alimentares.',
      dateLabel: 'Data',
      timeLabel: 'Hora',
      guestsLabel: 'Pessoas',
      guestsSuffix: 'pessoas',
      notesLabel: 'Observações (opcional)',
      notesPlaceholder: 'Ex.: Esplanada, aniversário, alergias...',
      submitCta: 'Preparar Mensagem WhatsApp',
      readyTitle: 'Mensagem pronta para enviar',
      readyDescription:
        'Clique abaixo para abrir o WhatsApp (+351 965 554 155) com o seu pedido preenchido para o Essence.',
      openWhatsAppCta: 'Abrir no WhatsApp',
      editDetailsCta: 'Alterar dados',
      theForkPrefix: 'Prefere reservar através do TheFork?',
      theForkLinkText: 'Abrir página no TheFork',
      errors: {
        missingDate: 'Selecione uma data para a reserva.',
        sundayClosed: 'Encerramos ao domingo. Por favor escolha um dia entre segunda e sábado.',
        missingTime: 'Selecione um horário disponível.',
        invalidGuests: 'Indique entre 1 e 85 pessoas.',
      },
    },
    footer: {
      kicker: 'Visite-nos',
      title: 'Alameda dos Oceanos 1, Parque das Nações.',
      addressLabel: 'Morada',
      addressValue: 'Alameda dos Oceanos 1, 1990-196 Lisboa, Portugal',
      hoursLabel: 'Horário',
      hoursWeek: 'Segunda a Sábado · 12:00 – 23:00',
      hoursKitchen: 'Cozinha aberta até às 22:30',
      hoursSunday: 'Domingo · Encerrado',
      servicesLabel: 'Serviços',
      serviceTerrace: 'Esplanada com 50 lugares',
      serviceEvents: 'Eventos privados & grupos',
      serviceTakeaway: 'Takeaway & entregas',
      takeawayLinkLabel: 'Pedir via Uber Eats',
      ctaReserve: 'Reservar Online',
      ctaWhatsApp: 'WhatsApp',
      ctaCall: 'Ligar +351 965 554 155',
      ctaDirections: 'Como Chegar',
      instagramLabel: 'Instagram do Essence Restaurante',
      legalLivro: 'Livro de Reclamações Eletrónico',
      legalPrivacy: 'Política de Privacidade (RGPD)',
      legalRal: 'RAL (Resolução Alternativa de Litígios)',
      rights: '© 2026 Essence Restaurante · Lisboa',
    },
    legalModals: {
      privacy: {
        title: 'Política de Privacidade (RGPD)',
        paragraphs: [
          'O Essence Restaurante trata os dados pessoais fornecidos em pedidos de reserva ou contacto (nome, telefone, data e preferências de mesa) exclusivamente para gestão de reservas e atendimento ao cliente, em conformidade com o Regulamento Geral sobre a Proteção de Dados (UE 2016/679).',
          'As reservas efetuadas através das plataformas externas Umai, TheFork, Uber Eats ou WhatsApp regem-se igualmente pelas respetivas políticas de privacidade.',
          'Pode solicitar a consulta, retificação ou eliminação dos seus dados a qualquer momento através do telefone/WhatsApp +351 965 554 155 ou presencialmente na Alameda dos Oceanos 1, 1990-196 Lisboa.',
        ],
      },
      ral: {
        title: 'RAL — Resolução Alternativa de Litígios',
        paragraphs: [
          'Nos termos da Lei n.º 144/2015, de 8 de setembro, informa-se que em caso de litígio de consumo o consumidor pode recorrer à seguinte entidade de Resolução Alternativa de Litígios de Consumo:',
          'CACCL — Centro de Arbitragem de Conflitos de Consumo de Lisboa · Rua dos Douradores, n.º 116 - 2.º, 1100-207 Lisboa · Telefone: +351 218 807 030 · www.centroarbitragemlisboa.pt.',
          'Mais informações no Portal do Consumidor em www.consumidor.gov.pt.',
        ],
      },
    },
  },

  en: {
    metaTitle: 'Essence Restaurante — Portuguese Comfort Food with Soul | Lisbon',
    nav: {
      menu: 'Menu',
      story: 'Our Story',
      events: 'Private Events',
      contact: 'Contact',
      reserve: 'Book a Table',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
    },
    hero: {
      locationLine: 'Alameda dos Oceanos 1 · Parque das Nações, Lisbon',
      hoursPill: 'Mon–Sat · 12:00 – 23:00',
      headline: 'Portuguese comfort food with soul, without the fuss.',
      subheadline:
        'Contemporary Portuguese comfort cuisine, generous sharing plates, and a sunny terrace on Alameda dos Oceanos.',
      ctaPrimary: 'Book a Table',
      ctaSecondary: 'Explore Menu',
      photoRoomTag: 'The Room · Azulejo & Velvet',
      photoCornerTag: 'Evening Corner · ESSENCE',
    },
    trust: {
      googleScore: '4.6 ★ Google',
      googleMeta: '53+ verified reviews',
      theForkScore: '9.3 / 10 TheFork',
      theForkMeta: '470+ guest reviews',
      pressLabel: 'Featured in NiT',
      pressMeta: '“Portuguese food with soul”',
      capacityValue: '35 Inside · 50 Terrace',
      capacityMeta: '85 seats in Parque das Nações',
    },
    story: {
      kicker: 'Our Story',
      title: 'Personal hospitality by name, away from Lisbon’s rushed tourist strips.',
      lead: 'Opened in late 2025 by founder Creusa Pinheiro and head chef Filipe Paiva, Essence was created to bring warmth, unhurried craft, and honest flavor back to Parque das Nações.',
      bodyOne:
        'No sprawling menus and no stiff fine-dining etiquette. Our list is deliberately compact: every dish starts with Portuguese comfort cooking and gains a contemporary edge from Asian and Latin American accents — ponzu, roasted-garlic chimichurri, sriracha, and hot honey.',
      bodyTwo:
        'Between our intimate 70 m² dining room and a 50-seat outdoor esplanada, we welcome unhurried lunches, lively sharing plates at dusk, and long celebratory dinners with friends or colleagues.',
      signatureNames: 'Creusa Pinheiro & Filipe Paiva',
      signatureRoles: 'Founder & Head Chef · Since 2025',
      interiorCaption: 'Wine rack & warm brass light · Curated Portuguese bottles',
      atelierTag: 'Canva Atelier · Print Edition',
      atelierLinkLabel: 'Open Menu (PDF)',
    },
    menu: {
      kicker: 'The Menu',
      title: 'Bold plates, playful names.',
      subtitle:
        'Designed for the middle of the table — made to share freely and pair with another glass.',
      avgPriceNote: 'Average spend approx. €26',
      downloadPdfCta: 'Editorial Menu (PDF)',
      tabs: {
        starters: 'To Start',
        share: 'To Share',
        mains: 'Main Courses',
        groups: 'For Groups & Sharing',
        desserts: 'Just One More (Desserts)',
      },
      tabDescriptions: {
        starters: 'Artisan sourdough bread, olives, and Portuguese cheeses to open the table.',
        share: 'Starters and table-center sharing plates full of character.',
        mains: 'Flame-grilled cuts, Atlantic seafood, and Portuguese bistro classics.',
        groups: 'Our signature centerpiece platter built for celebratory tables.',
        desserts: 'Because there is always room for one final spoonful.',
      },
      items: {
        starters: [
          {
            id: 'cestinho-pao',
            name: 'Cestinho de pão',
            price: '3 €',
            description: 'Warm artisan sourdough bread basket.',
          },
          {
            id: 'azeitonas-azeite',
            name: 'Azeitonas e azeite',
            price: '3,50 €',
            description: 'Marinated olives with Portuguese extra-virgin olive oil.',
          },
          {
            id: 'manteiga-porcao',
            name: 'Manteiga',
            price: '1,50 €',
            unit: '/ portion',
            description: 'Individual butter serving for the bread basket.',
          },
          {
            id: 'queijo-seco',
            name: 'Queijo seco',
            price: '7,50 €',
            description: 'Aged Portuguese cured cheese.',
          },
          {
            id: 'queijo-cabra-atabafado',
            name: 'Queijo de cabra atabafado',
            price: '8,50 €',
            description: 'Warm goat cheese finished with balsamic glaze.',
          },
        ],
        share: [
          {
            id: 'camarao-sem-juizo',
            name: 'Camarão sem juízo',
            price: '22 €',
            description: 'Sautéed prawns in a rich prawn-head, roasted garlic, and lemon sauce.',
          },
          {
            id: 'tartaro-sem-cerimonias',
            name: 'Tártaro sem cerimónias',
            price: '21 €',
            description:
              'Hand-cut beef tartare, spicy mayo, ponzu, aged parmesan, and toasted brioche.',
          },
          {
            id: 'atum-indiscreto',
            name: 'Atum indiscreto',
            price: '21 €',
            description: 'Torched tuna, sriracha, ponzu glaze, toasted sesame, and chives.',
          },
          {
            id: 'tacos-fora-da-lei',
            name: 'Tacos fora da lei',
            price: '18 €',
            description:
              'Grilled flank steak, mango-curry mayo, pickled red onion, crispy shallots, coriander, and lime.',
          },
          {
            id: 'camarao-bang-bang',
            name: 'Camarão bang bang',
            price: '16 €',
            description: 'Crispy prawns tossed in bang bang sauce with fresh lime.',
          },
          {
            id: 'frango-indecente',
            name: 'Frango indecente',
            price: '16 €',
            description:
              'Crispy karaage chicken, crème fraîche, sriracha mayo, tobiko, and bacon-confit onions.',
          },
          {
            id: 'pica-pau-lombo',
            name: 'Pica-pau de lombo',
            price: '14,90 €',
            description: 'Pan-seared beef tenderloin strips with garlic, white wine, mustard, and spices.',
          },
          {
            id: 'bimis-segundas-intencoes',
            name: 'Bimis com segundas intenções',
            price: '13 €',
            description:
              'Roasted broccolini, roasted-garlic dirty Caesar dressing, crispy shallots, and hot honey.',
          },
          {
            id: 'dirty-fries',
            name: 'Dirty Fries',
            price: '13 €',
            description:
              'Crispy fries topped with francesinha sauce, chorizo, jalapeños, Serra da Estrela cheese, and crispy onion.',
          },
          {
            id: 'alheira-mel-queijo-serra',
            name: 'Alheira com mel e queijo da serra',
            price: '9 €',
            description: 'Traditional Portuguese alheira sausage with honey and creamy Serra da Estrela cheese.',
          },
          {
            id: 'croquetes-novilho',
            name: 'Croquetes de novilho',
            price: '3,50 €',
            unit: '/ pc.',
            description: 'House-made veal croquettes served with honey-mustard.',
          },
        ],
        mains: [
          {
            id: 'moqueca-sem-vergonha',
            name: 'Moqueca sem vergonha',
            price: '35 €',
            description: 'Meagre fish and prawns simmered in coconut milk, lime, coriander, and basmati rice.',
          },
          {
            id: 'fraldinha-brasa',
            name: 'Fraldinha na brasa',
            price: '32,50 €',
            description:
              'Char-grilled flank steak, roasted-garlic chimichurri, crisp fries, and roasted cherry tomatoes.',
          },
          {
            id: 'pato-confitado',
            name: 'Pato confitado',
            price: '31 €',
            description:
              'Confit duck leg with creamy mushroom rice, São Jorge island cheese, crispy onion, honey, and orange.',
          },
          {
            id: 'robalo-sem-pudor',
            name: 'Robalo sem pudor',
            price: '27 €',
            description:
              'Sea bass fillet served with creamy lemon-coriander rice, clams, and crispy cured presunto.',
          },
          {
            id: 'trinchadinho',
            name: 'Trinchadinho',
            price: '27 €',
            description:
              'Sliced beef steak in creamy Marrare sauce with roasted mushrooms, parmesan and lemon fries.',
          },
          {
            id: 'bife-frigideira',
            name: 'Bife na frigideira',
            price: '25 €',
            description:
              'Pan-seared rump steak, fried egg, cured presunto ham, crisp fries, and classic house pan sauce.',
          },
          {
            id: 'caril-camarao-maca-verde',
            name: 'Caril de camarão com maçã verde',
            price: '25 €',
            description:
              'Prawns in fragrant green-apple curry with coconut milk, lime, coriander, and basmati rice.',
          },
          {
            id: 'prego-lombo',
            name: 'Prego do lombo',
            price: '22 €',
            description:
              'Beef tenderloin steak sandwich on bolo do caco, presunto, Serra da Estrela cheese, garlic-herb mayo, and fries.',
          },
          {
            id: 'arroz-cremoso-camarao',
            name: 'Arroz cremoso de limão, coentros e camarão',
            price: '18 €',
            description: 'Creamy lemon and fresh coriander rice finished with sautéed prawns.',
          },
        ],
        groups: [
          {
            id: 'sem-pudor',
            name: 'Sem pudor',
            price: '129 €',
            description:
              'Generous sharing board featuring dry-aged chuletón, sirloin steak with Queijo da Serra, and grilled fraldinha.',
            highlightNote: 'Recommended for 3–4 guests · Sides included',
          },
        ],
        desserts: [
          {
            id: 'natas-do-ceu',
            name: 'Natas do céu 18+',
            price: '9 €',
            description: 'Cream ice cream, velvety Portuguese egg custard (doce de ovos), biscuit crumble, and cinnamon.',
          },
          {
            id: 'mousse-chocolate',
            name: 'Mousse de chocolate',
            price: '8 €',
            description: 'Rich dark chocolate mousse finished with flaky flor de sal.',
          },
        ],
      },
      groupCta: 'Book a Group Table',
      groupNote: 'Planning a bespoke sharing menu for your table? Reach us directly on WhatsApp.',
      galleryKicker: 'From the Kitchen · Starters to Dessert',
      photoPregoTag: 'Main Course',
      photoPregoCaption: 'Prego do lombo · Beef tenderloin on bolo do caco, Serra cheese & fries',
      photoNatasTag: 'Dessert',
      photoNatasCaption: 'Natas do céu 18+ · Whipped cream gelato, sweet egg curd & biscuit crumble',
      photoTartareCaption: 'Tártaro sem cerimónias · Toasted brioche & aged parmesan',
      photoCroquetesCaption: 'Croquetes de novilho · House-made beef croquettes with mustard dip',
      photoPicaPauCaption: 'Pica-pau de lombo · Seared tenderloin in garlic jus & pickled red onion',
      photoMoquecaCaption: 'Moqueca sem vergonha · Corvina & prawns in coconut-lime sauce',
      photoPatoCaption: 'Pato confitado · Creamy mushroom risotto & Azores island cheese',
      photoRobaloCaption: 'Robalo sem pudor · Crispy sea bass, purée & charred greens',
      dietaryNote: 'All prices include VAT. Please inform our team of any food allergies.',
    },
    events: {
      kicker: 'Private Events & Corporate Dining',
      title: 'Corporate dinners, birthdays, and full-venue buyouts in Lisbon.',
      lead: 'Steps from Parque das Nações’ business district, we host bespoke sharing menus for executive dinners, celebrations, and private gatherings.',
      body: 'Whether booking a long table for 12 or taking over the entire restaurant and esplanada (85 seats total), our team tailors wine pairings, sharing platters, and service flow directly to your evening.',
      statInteriorValue: '35',
      statInteriorLabel: 'Indoor dining seats',
      statTerraceValue: '50',
      statTerraceLabel: 'Outdoor terrace seats',
      statTotalValue: '85',
      statTotalLabel: 'Full-venue buyout capacity',
      ctaWhatsApp: 'Request Proposal via WhatsApp',
      secondaryNote: 'Direct response from our management team · No middlemen',
      photoCaption: 'Bar craft & private dining · Our bartender, caviar petiscos, sharing table & cocktails',
    },
    reviews: {
      kicker: 'Press & Guest Voices',
      title: 'What guests say around our tables.',
      pressTag: 'Press Feature · NiT Magazine',
      pressQuote:
        '“Portuguese food with soul: inside the new must-visit restaurant in Parque das Nações.”',
      pressLinkLabel: 'Read the NiT feature',
      googleMapsLinkLabel: 'Google Maps Photos & Reviews (4.6 ★)',
      items: [
        {
          id: 'rev-1',
          quote:
            'The hand-cut beef tartare and garlic prawns are unforgettable. A confident, focused menu where every sharing plate hits the mark.',
          author: 'Inês M.',
          source: 'TheFork',
          rating: '10 / 10',
        },
        {
          id: 'rev-2',
          quote:
            'Genuinely warm, attentive hospitality — you feel Creusa and the team’s personal care from the moment you sit down. A breath of fresh air in Parque das Nações.',
          author: 'Tiago R.',
          source: 'Google',
          rating: '5 ★',
        },
        {
          id: 'rev-3',
          quote:
            'Stylish yet completely relaxed atmosphere, equally great for date night or drinks and sharing plates on the terrace. The grilled fraldinha was cooked to perfection.',
          author: 'Sophie L.',
          source: 'TheFork',
          rating: '9.5 / 10',
        },
      ],
    },
    modal: {
      title: 'Book a Table',
      subtitle: 'Book instantly online or message us directly on WhatsApp.',
      closeLabel: 'Close reservation dialog',
      umaiTitle: 'Direct Online Booking (Umai)',
      umaiDescription:
        'Instant confirmation for indoor dining or terrace seating directly through our booking desk.',
      umaiCta: 'Reserve Instantly on Umai',
      dividerOr: 'or for groups & special requests',
      whatsappTitle: 'Book via WhatsApp',
      whatsappDescription:
        'Best for larger parties, terrace preferences, private events, or dietary notes.',
      dateLabel: 'Date',
      timeLabel: 'Time',
      guestsLabel: 'Guests',
      guestsSuffix: 'guests',
      notesLabel: 'Notes (optional)',
      notesPlaceholder: 'e.g. Terrace table, birthday, allergies...',
      submitCta: 'Prepare WhatsApp Message',
      readyTitle: 'Your WhatsApp request is ready',
      readyDescription:
        'Click below to open WhatsApp (+351 965 554 155) with your pre-filled reservation message for Essence.',
      openWhatsAppCta: 'Open in WhatsApp',
      editDetailsCta: 'Edit details',
      theForkPrefix: 'Prefer booking via TheFork?',
      theForkLinkText: 'Open on TheFork',
      errors: {
        missingDate: 'Please select a reservation date.',
        sundayClosed: 'We are closed on Sundays. Please select a date from Monday to Saturday.',
        missingTime: 'Please choose a dining time.',
        invalidGuests: 'Please enter between 1 and 85 guests.',
      },
    },
    footer: {
      kicker: 'Find Us',
      title: 'Alameda dos Oceanos 1, Parque das Nações.',
      addressLabel: 'Address',
      addressValue: 'Alameda dos Oceanos 1, 1990-196 Lisboa, Portugal',
      hoursLabel: 'Opening Hours',
      hoursWeek: 'Monday – Saturday · 12:00 – 23:00',
      hoursKitchen: 'Kitchen open until 22:30',
      hoursSunday: 'Sunday · Closed',
      servicesLabel: 'Services',
      serviceTerrace: '50-seat outdoor terrace',
      serviceEvents: 'Private events & groups',
      serviceTakeaway: 'Takeaway & delivery',
      takeawayLinkLabel: 'Order on Uber Eats',
      ctaReserve: 'Reserve Online',
      ctaWhatsApp: 'WhatsApp',
      ctaCall: 'Call +351 965 554 155',
      ctaDirections: 'Get Directions',
      instagramLabel: 'Essence Restaurante Instagram',
      legalLivro: 'Livro de Reclamações Eletrónico',
      legalPrivacy: 'Privacy Policy (GDPR)',
      legalRal: 'RAL (Alternative Dispute Resolution)',
      rights: '© 2026 Essence Restaurante · Lisbon',
    },
    legalModals: {
      privacy: {
        title: 'Privacy Policy (GDPR / RGPD)',
        paragraphs: [
          'Essence Restaurante processes personal information shared during table booking or inquiries (name, phone number, preferred date, and seating notes) solely to manage reservations and guest communication under EU Regulation 2016/679 (GDPR).',
          'Bookings made through external platforms (Umai, TheFork, Uber Eats, or WhatsApp) are also subject to their respective privacy policies.',
          'You may request access, correction, or deletion of your data at any time via +351 965 554 155 or in person at Alameda dos Oceanos 1, 1990-196 Lisboa.',
        ],
      },
      ral: {
        title: 'RAL — Alternative Dispute Resolution',
        paragraphs: [
          'Under Portuguese Law no. 144/2015, consumers may resort to the following Alternative Consumer Dispute Resolution entity in the event of a dispute:',
          'CACCL — Centro de Arbitragem de Conflitos de Consumo de Lisboa · Rua dos Douradores, 116 - 2º, 1100-207 Lisboa · Phone: +351 218 807 030 · www.centroarbitragemlisboa.pt.',
          'Further details are available on the Portuguese Consumer Portal at www.consumidor.gov.pt.',
        ],
      },
    },
  },

  es: {
    metaTitle: 'Essence Restaurante — Cocina portuguesa con alma | Lisboa',
    nav: {
      menu: 'La Carta',
      story: 'Nuestra Historia',
      events: 'Eventos Privados',
      contact: 'Contacto',
      reserve: 'Reservar Mesa',
      openMenuLabel: 'Abrir menú de navegación',
      closeMenuLabel: 'Cerrar menú de navegación',
    },
    hero: {
      locationLine: 'Alameda dos Oceanos 1 · Parque das Nações, Lisboa',
      hoursPill: 'Lun–Sáb · 12:00 – 23:00',
      headline: 'Cocina portuguesa con alma, sin ceremonias.',
      subheadline:
        'Cocina de confort con acento contemporáneo, platos para compartir y terraza soleada en Alameda dos Oceanos.',
      ctaPrimary: 'Reservar Mesa',
      ctaSecondary: 'Ver Carta',
      photoRoomTag: 'El Salón · Azulejo y Terciopelo',
      photoCornerTag: 'Rincón Privado · ESSENCE',
    },
    trust: {
      googleScore: '4.6 ★ Google',
      googleMeta: '53+ reseñas verificadas',
      theForkScore: '9.3 / 10 TheFork',
      theForkMeta: '470+ opiniones',
      pressLabel: 'Destacado en NiT',
      pressMeta: '“Cocina portuguesa con alma”',
      capacityValue: '35 Interior · 50 Terraza',
      capacityMeta: '85 plazas en Parque das Nações',
    },
    story: {
      kicker: 'Nuestra Historia',
      title: 'Hospitalidad cercana, lejos del ruido de los locales impersonales.',
      lead: 'Inaugurado a finales de 2025 por Creusa Pinheiro junto al chef Filipe Paiva, Essence nace para devolver cercanía, oficio y sabor auténtico a la mesa en Parque das Nações.',
      bodyOne:
        'Sin cartas interminables ni rigidez innecesaria. Nuestra propuesta es deliberadamente concisa: cocina portuguesa reconfortante elevada con matices asiáticos y latinoamericanos — ponzu, chimichurri de ajo asado, sriracha y miel picante.',
      bodyTwo:
        'Con un acogedor salón de 70 m² y una amplia terraza de 50 plazas, recibimos tanto almuerzos relajados como cenas vibrantes para compartir con amigos o compañeros.',
      signatureNames: 'Creusa Pinheiro & Filipe Paiva',
      signatureRoles: 'Fundadora y Chef · Desde 2025',
      interiorCaption: 'Bodega y luz cálida · Selección de vinos portugueses',
      atelierTag: 'Canva Atelier · Edición Impresa',
      atelierLinkLabel: 'Abrir Carta (PDF)',
    },
    menu: {
      kicker: 'La Carta',
      title: 'Platos honestos, nombres con chispa.',
      subtitle:
        'Pensada para poner al centro de la mesa, compartir sin reglas y alargar la sobremesa.',
      avgPriceNote: 'Ticket medio aprox. 26 €',
      downloadPdfCta: 'Carta Editorial (PDF)',
      tabs: {
        starters: 'Para Empezar',
        share: 'Para Compartir',
        mains: 'Platos Principales',
        groups: 'Grupos y Para Compartir',
        desserts: 'Solo Uno Más (Postres)',
      },
      tabDescriptions: {
        starters: 'Pan artesanal de masa madre, aceitunas y quesos portugueses para abrir boca.',
        share: 'Entrantes y platos al centro llenos de carácter.',
        mains: 'Cortes a la brasa, pescados atlánticos y clásicos portugueses con sello propio.',
        groups: 'Nuestra gran tabla diseñada para celebrar alrededor de la mesa.',
        desserts: 'Porque siempre hay sitio para una última cucharada.',
      },
      items: {
        starters: [
          {
            id: 'cestinho-pao',
            name: 'Cestinho de pão',
            price: '3 €',
            description: 'Pan artesanal de masa madre recién horneado.',
          },
          {
            id: 'azeitonas-azeite',
            name: 'Azeitonas e azeite',
            price: '3,50 €',
            description: 'Aceitunas aliñadas con aceite de oliva virgen extra.',
          },
          {
            id: 'manteiga-porcao',
            name: 'Manteiga',
            price: '1,50 €',
            unit: '/ ración',
            description: 'Porción individual de mantequilla para acompañar el pan.',
          },
          {
            id: 'queijo-seco',
            name: 'Queijo seco',
            price: '7,50 €',
            description: 'Queso curado portugués.',
          },
          {
            id: 'queijo-cabra-atabafado',
            name: 'Queijo de cabra atabafado',
            price: '8,50 €',
            description: 'Queso de cabra con reducción de vinagre balsámico.',
          },
        ],
        share: [
          {
            id: 'camarao-sem-juizo',
            name: 'Camarão sem juízo',
            price: '22 €',
            description: 'Langostinos salteados en salsa intensa de sus cabezas, ajo y limón.',
          },
          {
            id: 'tartaro-sem-cerimonias',
            name: 'Tártaro sem cerimónias',
            price: '21 €',
            description:
              'Steak tartar cortado a cuchillo, mayonesa picante, ponzu, parmesano y brioche tostado.',
          },
          {
            id: 'atum-indiscreto',
            name: 'Atum indiscreto',
            price: '21 €',
            description: 'Atún flameado, sriracha, salsa ponzu, sésamo tostado y cebollino.',
          },
          {
            id: 'tacos-fora-da-lei',
            name: 'Tacos fora da lei',
            price: '18 €',
            description:
              'Vacío a la brasa, mayonesa de mango y curry, encurtido de cebolla morada, cebolla crujiente, cilantro y lima.',
          },
          {
            id: 'camarao-bang-bang',
            name: 'Camarão bang bang',
            price: '16 €',
            description: 'Langostinos crujientes con salsa bang bang y lima fresca.',
          },
          {
            id: 'frango-indecente',
            name: 'Frango indecente',
            price: '16 €',
            description:
              'Pollo karaage crujiente, crème fraîche, mayo sriracha, tobiko y cebolla confitada con bacon.',
          },
          {
            id: 'pica-pau-lombo',
            name: 'Pica-pau de lombo',
            price: '14,90 €',
            description: 'Dados de solomillo de ternera salteados con ajo, vino, mostaza y especias.',
          },
          {
            id: 'bimis-segundas-intencoes',
            name: 'Bimis com segundas intenções',
            price: '13 €',
            description:
              'Bimi asado, salsa dirty Caesar de ajo asado, cebolla crujiente y miel picante.',
          },
          {
            id: 'dirty-fries',
            name: 'Dirty Fries',
            price: '13 €',
            description:
              'Patatas fritas con salsa de francesinha, chorizo, jalapeños, Queso da Serra y cebolla crujiente.',
          },
          {
            id: 'alheira-mel-queijo-serra',
            name: 'Alheira com mel e queijo da serra',
            price: '9 €',
            description: 'Alheira tradicional portuguesa con miel y Queso da Serra.',
          },
          {
            id: 'croquetes-novilho',
            name: 'Croquetes de novilho',
            price: '3,50 €',
            unit: '/ ud.',
            description: 'Croquetas caseras de ternera con salsa de miel y mostaza.',
          },
        ],
        mains: [
          {
            id: 'moqueca-sem-vergonha',
            name: 'Moqueca sem vergonha',
            price: '35 €',
            description: 'Corvina y langostinos con leche de coco, lima, cilantro y arroz basmati.',
          },
          {
            id: 'fraldinha-brasa',
            name: 'Fraldinha na brasa',
            price: '32,50 €',
            description:
              'Vacío a la brasa, chimichurri de ajo asado, patatas fritas y tomates cherry asados.',
          },
          {
            id: 'pato-confitado',
            name: 'Pato confitado',
            price: '31 €',
            description:
              'Pato confitado con arroz cremoso de setas, queso de las Azores, cebolla crujiente, miel y naranja.',
          },
          {
            id: 'robalo-sem-pudor',
            name: 'Robalo sem pudor',
            price: '27 €',
            description:
              'Lomo de lubina con arroz cremoso de limón y cilantro, almejas y presunto crujiente.',
          },
          {
            id: 'trinchadinho',
            name: 'Trinchadinho',
            price: '27 €',
            description:
              'Solomillo trinchado, salsa Marrare con setas salteadas y patatas fritas con parmesano y limón.',
          },
          {
            id: 'bife-frigideira',
            name: 'Bife na frigideira',
            price: '25 €',
            description:
              'Filete de cadera a la sartén, huevo frito, jamón curado presunto, patatas fritas y salsa clásica.',
          },
          {
            id: 'caril-camarao-maca-verde',
            name: 'Caril de camarão com maçã verde',
            price: '25 €',
            description:
              'Langostinos al curry aromático con manzana verde, leche de coco, lima, cilantro y arroz basmati.',
          },
          {
            id: 'prego-lombo',
            name: 'Prego do lombo',
            price: '22 €',
            description:
              'Bocadillo de solomillo en bolo do caco, presunto, queso da Serra, mayonesa de ajo y hierbas con patatas fritas.',
          },
          {
            id: 'arroz-cremoso-camarao',
            name: 'Arroz cremoso de limão, coentros e camarão',
            price: '18 €',
            description: 'Arroz cremoso perfumado al limón, cilantro fresco y langostinos salteados.',
          },
        ],
        groups: [
          {
            id: 'sem-pudor',
            name: 'Sem pudor',
            price: '129 €',
            description:
              'Gran tabla para compartir con chuletón madurado, entrecot con Queijo da Serra y fraldinha a la brasa.',
            highlightNote: 'Ideal para 3–4 personas · Guarniciones incluidas',
          },
        ],
        desserts: [
          {
            id: 'natas-do-ceu',
            name: 'Natas do céu 18+',
            price: '9 €',
            description: 'Helado de nata, dulce de huevo tradicional, galleta crujiente y canela.',
          },
          {
            id: 'mousse-chocolate',
            name: 'Mousse de chocolate',
            price: '8 €',
            description: 'Mousse de chocolate negro intenso con escamas de flor de sal.',
          },
        ],
      },
      groupCta: 'Reservar para Grupo',
      groupNote: '¿Buscas un menú de grupo a medida? Escríbenos directamente por WhatsApp.',
      galleryKicker: 'De la Cocina · Entrantes al Postre',
      photoPregoTag: 'Plato Principal',
      photoPregoCaption: 'Prego do lombo · Solomillo en bolo do caco, queso Serra y patatas fritas',
      photoNatasTag: 'Postre',
      photoNatasCaption: 'Natas do céu 18+ · Helado de nata, dulce de huevo, galleta y canela',
      photoTartareCaption: 'Tártaro sem cerimónias · Brioche tostado y parmesano',
      photoCroquetesCaption: 'Croquetes de novilho · Croquetas artesanales de ternera con mostaza y miel',
      photoPicaPauCaption: 'Pica-pau de lombo · Dados de solomillo al ajillo con cebolla encurtida',
      photoMoquecaCaption: 'Moqueca sem vergonha · Corvina y langostinos en leche de coco',
      photoPatoCaption: 'Pato confitado · Arroz cremoso de setas y queso de las Azores',
      photoRobaloCaption: 'Robalo sem pudor · Lubina crujiente y puré de temporada',
      dietaryNote: 'IVA incluido. Consulta con nuestro equipo sobre alérgenos.',
    },
    events: {
      kicker: 'Eventos Privados y Empresas',
      title: 'Cenas de empresa, celebraciones y reservas en exclusiva.',
      lead: 'En el corazón de Parque das Nações, diseñamos menús para compartir pensados para equipos, cumpleaños y eventos privados.',
      body: 'Desde mesas para 12 comensales hasta la reserva completa del restaurante y terraza (85 plazas), cuidamos la selección de vinos portugueses y el ritmo de cada velada.',
      statInteriorValue: '35',
      statInteriorLabel: 'Plazas en salón interior',
      statTerraceValue: '50',
      statTerraceLabel: 'Plazas en terraza',
      statTotalValue: '85',
      statTotalLabel: 'Aforo completo (Exclusiva)',
      ctaWhatsApp: 'Solicitar Propuesta por WhatsApp',
      secondaryNote: 'Trato directo con dirección · Sin intermediarios',
      photoCaption: 'En la barra y en la mesa · Coctelería de autor, tapas y platos al centro',
    },
    reviews: {
      kicker: 'Prensa y Opiniones',
      title: 'Lo que cuentan quienes nos visitan.',
      pressTag: 'Reportaje · Revista NiT',
      pressQuote:
        '“Cocina portuguesa con alma: así es el nuevo restaurante de Parque das Nações.”',
      pressLinkLabel: 'Leer artículo en NiT',
      googleMapsLinkLabel: 'Fotos y Reseñas Google (4.6 ★)',
      items: [
        {
          id: 'rev-1',
          quote:
            'El steak tartar cortado a cuchillo y los langostinos son espectaculares. Carta corta donde cada plato para compartir brilla de verdad.',
          author: 'Inês M.',
          source: 'TheFork',
          rating: '10 / 10',
        },
        {
          id: 'rev-2',
          quote:
            'Servicio cercano y genuinamente atento: se nota el cariño de Creusa y todo el equipo desde el primer momento. Un hallazgo en Parque das Nações.',
          author: 'Tiago R.',
          source: 'Google',
          rating: '5 ★',
        },
        {
          id: 'rev-3',
          quote:
            'Ambiente moderno y relajado sin pretensiones, ideal tanto en pareja como en grupo en la terraza. La fraldinha a la brasa estaba en su punto.',
          author: 'Sophie L.',
          source: 'TheFork',
          rating: '9.5 / 10',
        },
      ],
    },
    modal: {
      title: 'Reservar Mesa',
      subtitle: 'Reserva online al instante o escríbenos directamente por WhatsApp.',
      closeLabel: 'Cerrar ventana de reserva',
      umaiTitle: 'Reserva Online Directa (Umai)',
      umaiDescription:
        'Confirmación inmediata de tu mesa en salón o terraza a través de nuestro sistema directo.',
      umaiCta: 'Confirmar Mesa en Umai',
      dividerOr: 'o para grupos y peticiones especiales',
      whatsappTitle: 'Reservar por WhatsApp',
      whatsappDescription:
        'Ideal para grupos, preferencia de terraza, eventos privados o alergias.',
      dateLabel: 'Fecha',
      timeLabel: 'Hora',
      guestsLabel: 'Comensales',
      guestsSuffix: 'personas',
      notesLabel: 'Notas (opcional)',
      notesPlaceholder: 'Ej.: Terraza, cumpleaños, alergias...',
      submitCta: 'Preparar Mensaje WhatsApp',
      readyTitle: 'Mensaje listo para enviar',
      readyDescription:
        'Haz clic abajo para abrir WhatsApp (+351 965 554 155) con tu solicitud prellenada para Essence.',
      openWhatsAppCta: 'Abrir en WhatsApp',
      editDetailsCta: 'Modificar datos',
      theForkPrefix: '¿Prefieres reservar en TheFork?',
      theForkLinkText: 'Ir a TheFork',
      errors: {
        missingDate: 'Selecciona una fecha para la reserva.',
        sundayClosed: 'Cerramos los domingos. Elige un día entre lunes y sábado.',
        missingTime: 'Selecciona una hora disponible.',
        invalidGuests: 'Indica entre 1 y 85 personas.',
      },
    },
    footer: {
      kicker: 'Visítanos',
      title: 'Alameda dos Oceanos 1, Parque das Nações.',
      addressLabel: 'Dirección',
      addressValue: 'Alameda dos Oceanos 1, 1990-196 Lisboa, Portugal',
      hoursLabel: 'Horario',
      hoursWeek: 'Lunes a Sábado · 12:00 – 23:00',
      hoursKitchen: 'Cocina abierta hasta las 22:30',
      hoursSunday: 'Domingo · Cerrado',
      servicesLabel: 'Servicios',
      serviceTerrace: 'Terraza de 50 plazas',
      serviceEvents: 'Eventos privados y grupos',
      serviceTakeaway: 'Takeaway y envío',
      takeawayLinkLabel: 'Pedir en Uber Eats',
      ctaReserve: 'Reservar Online',
      ctaWhatsApp: 'WhatsApp',
      ctaCall: 'Llamar +351 965 554 155',
      ctaDirections: 'Cómo Llegar',
      instagramLabel: 'Instagram de Essence Restaurante',
      legalLivro: 'Livro de Reclamações Eletrónico',
      legalPrivacy: 'Política de Privacidad (RGPD)',
      legalRal: 'RAL (Resolución Alternativa de Litigios)',
      rights: '© 2026 Essence Restaurante · Lisboa',
    },
    legalModals: {
      privacy: {
        title: 'Política de Privacidad (RGPD)',
        paragraphs: [
          'Essence Restaurante trata los datos personales facilitados en reservas o consultas exclusivamente para la gestión de mesas y atención al cliente conforme al Reglamento (UE) 2016/679 (RGPD).',
          'Las reservas realizadas mediante Umai, TheFork, Uber Eats o WhatsApp también se rigen por las políticas de privacidad de cada plataforma.',
          'Puedes ejercer tus derechos de acceso, rectificación o supresión escribiendo al +351 965 554 155 o presencialmente en Alameda dos Oceanos 1, 1990-196 Lisboa.',
        ],
      },
      ral: {
        title: 'RAL — Resolución Alternativa de Litigios',
        paragraphs: [
          'De conformidad con la Ley portuguesa n.º 144/2015, en caso de litigio de consumo puedes dirigirte a la entidad oficial de arbitraje de Lisboa:',
          'CACCL — Centro de Arbitragem de Conflitos de Consumo de Lisboa · Rua dos Douradores, 116 - 2.º, 1100-207 Lisboa · Tel.: +351 218 807 030 · www.centroarbitragemlisboa.pt.',
          'Más información disponible en www.consumidor.gov.pt.',
        ],
      },
    },
  },

  fr: {
    metaTitle: 'Essence Restaurante — Cuisine portugaise avec âme | Lisbonne',
    nav: {
      menu: 'La Carte',
      story: 'Notre Histoire',
      events: 'Événements Privés',
      contact: 'Contact',
      reserve: 'Réserver',
      openMenuLabel: 'Ouvrir le menu de navigation',
      closeMenuLabel: 'Fermer le menu de navigation',
    },
    hero: {
      locationLine: 'Alameda dos Oceanos 1 · Parque das Nações, Lisbonne',
      hoursPill: 'Lun–Sam · 12:00 – 23:00',
      headline: 'Cuisine portugaise avec âme, sans cérémonie.',
      subheadline:
        'Cuisine réconfortante aux accents contemporains, assiettes à partager et belle terrasse sur l’Alameda dos Oceanos.',
      ctaPrimary: 'Réserver une Table',
      ctaSecondary: 'Voir la Carte',
      photoRoomTag: 'La Salle · Azulejos & Velours',
      photoCornerTag: 'Coin Privé · ESSENCE',
    },
    trust: {
      googleScore: '4.6 ★ Google',
      googleMeta: '53+ avis vérifiés',
      theForkScore: '9.3 / 10 TheFork',
      theForkMeta: '470+ avis clients',
      pressLabel: 'Sélectionné par NiT',
      pressMeta: '« Cuisine portugaise avec âme »',
      capacityValue: '35 Intérieur · 50 Terrasse',
      capacityMeta: '85 couverts à Parque das Nações',
    },
    story: {
      kicker: 'Notre Histoire',
      title: 'Une hospitalité sincère, loin de la restauration impersonnelle.',
      lead: 'Ouvert fin 2025 par la fondatrice Creusa Pinheiro et le chef Filipe Paiva, Essence est né de l’envie de remettre chaleur humaine, justesse et plaisir franc au centre de la table à Parque das Nações.',
      bodyOne:
        'Pas de carte interminable ni de formalisme figé. Notre menu est volontairement court : une cuisine portugaise généreuse relevée de touches asiatiques et latino-américaines — ponzu, chimichurri à l’ail rôti, sriracha et miel épicé.',
      bodyTwo:
        'Entre notre salle intime de 70 m² et une vaste terrasse ensoleillée de 50 places, nous accueillons aussi bien un déjeuner détendu qu’un long dîner à partager entre amis ou entre collègues.',
      signatureNames: 'Creusa Pinheiro & Filipe Paiva',
      signatureRoles: 'Fondatrice & Chef de Cuisine · Depuis 2025',
      interiorCaption: 'Cave en laiton & lumière dorée · Sélection de vins portugais',
      atelierTag: 'Canva Atelier · Édition Imprimée',
      atelierLinkLabel: 'Ouvrir la Carte (PDF)',
    },
    menu: {
      kicker: 'La Carte',
      title: 'Assiettes franches, intitulés espiègles.',
      subtitle:
        'Imaginée pour être posée au centre de la table, partagée librement et savourée sans retenue.',
      avgPriceNote: 'Prix moyen env. 26 €',
      downloadPdfCta: 'Carte Éditoriale (PDF)',
      tabs: {
        starters: 'Pour Commencer',
        share: 'À Partager',
        mains: 'Plats Principaux',
        groups: 'Groupes & Partage',
        desserts: 'Encore Une (Desserts)',
      },
      tabDescriptions: {
        starters: 'Pain artisanal au levain, olives marinées et fromages portugais.',
        share: 'Entrées et assiettes de partage pleines de caractère.',
        mains: 'Pièces grillées à la braise, poissons de l’Atlantique et classiques revisités.',
        groups: 'Notre grande planche signature pour célébrer autour de la table.',
        desserts: 'Parce qu’il reste toujours une place pour la dernière cuillerée.',
      },
      items: {
        starters: [
          {
            id: 'cestinho-pao',
            name: 'Cestinho de pão',
            price: '3 €',
            description: 'Corbeille de pain artisanal au levain.',
          },
          {
            id: 'azeitonas-azeite',
            name: 'Azeitonas e azeite',
            price: '3,50 €',
            description: 'Olives assaisonnées et huile d’olive vierge extra.',
          },
          {
            id: 'manteiga-porcao',
            name: 'Manteiga',
            price: '1,50 €',
            unit: '/ portion',
            description: 'Portion individuelle de beurre.',
          },
          {
            id: 'queijo-seco',
            name: 'Queijo seco',
            price: '7,50 €',
            description: 'Fromage sec affiné portugais.',
          },
          {
            id: 'queijo-cabra-atabafado',
            name: 'Queijo de cabra atabafado',
            price: '8,50 €',
            description: 'Fromage de chèvre relevé au vinaigre balsamique.',
          },
        ],
        share: [
          {
            id: 'camarao-sem-juizo',
            name: 'Camarão sem juízo',
            price: '22 €',
            description: 'Crevettes sautées dans une sauce corsée aux têtes, ail et citron.',
          },
          {
            id: 'tartaro-sem-cerimonias',
            name: 'Tártaro sem cerimónias',
            price: '21 €',
            description:
              'Tartare de bœuf coupé au couteau, mayo épicée, ponzu, parmesan affiné et brioche toastée.',
          },
          {
            id: 'atum-indiscreto',
            name: 'Atum indiscreto',
            price: '21 €',
            description: 'Thon snacké à la flamme, sriracha, sauce ponzu, sésame et ciboulette.',
          },
          {
            id: 'tacos-fora-da-lei',
            name: 'Tacos fora da lei',
            price: '18 €',
            description:
              'Bavette grillée à la braise, mayo mangue-curry, pickles d’oignon rouge, oignons frits, coriandre et citron vert.',
          },
          {
            id: 'camarao-bang-bang',
            name: 'Camarão bang bang',
            price: '16 €',
            description: 'Crevettes croustillantes, sauce bang bang et citron vert.',
          },
          {
            id: 'frango-indecente',
            name: 'Frango indecente',
            price: '16 €',
            description:
              'Poulet karaage croustillant, crème fraîche, mayo sriracha, tobiko et oignons confits au bacon.',
          },
          {
            id: 'pica-pau-lombo',
            name: 'Pica-pau de lombo',
            price: '14,90 €',
            description: 'Dés de filet de bœuf sautés à l’ail, vin blanc, moutarde et épices.',
          },
          {
            id: 'bimis-segundas-intencoes',
            name: 'Bimis com segundas intenções',
            price: '13 €',
            description:
              'Brocolini rôti, sauce dirty Caesar à l’ail rôti, oignons frits et miel épicé.',
          },
          {
            id: 'dirty-fries',
            name: 'Dirty Fries',
            price: '13 €',
            description:
              'Frites croustillantes, sauce francesinha, chorizo, jalapeños, Queijo da Serra et oignons frits.',
          },
          {
            id: 'alheira-mel-queijo-serra',
            name: 'Alheira com mel e queijo da serra',
            price: '9 €',
            description: 'Alheira portugaise traditionnelle au miel et fromage Queijo da Serra.',
          },
          {
            id: 'croquetes-novilho',
            name: 'Croquetes de novilho',
            price: '3,50 €',
            unit: '/ pce.',
            description: 'Croquettes maison de veau servies avec moutarde au miel.',
          },
        ],
        mains: [
          {
            id: 'moqueca-sem-vergonha',
            name: 'Moqueca sem vergonha',
            price: '35 €',
            description: 'Maigre et crevettes au lait de coco, citron vert, coriandre et riz basmati.',
          },
          {
            id: 'fraldinha-brasa',
            name: 'Fraldinha na brasa',
            price: '32,50 €',
            description:
              'Bavette grillée à la braise, chimichurri à l’ail rôti, frites maison et tomates cerises rôties.',
          },
          {
            id: 'pato-confitado',
            name: 'Pato confitado',
            price: '31 €',
            description:
              'Canard confit servi avec riz crémeux aux champignons, fromage des Açores, oignons frits, miel et orange.',
          },
          {
            id: 'robalo-sem-pudor',
            name: 'Robalo sem pudor',
            price: '27 €',
            description:
              'Filet de bar accompagné d’un riz crémeux au citron et coriandre, palourdes et presunto croustillant.',
          },
          {
            id: 'trinchadinho',
            name: 'Trinchadinho',
            price: '27 €',
            description:
              'Steak de bœuf tranché, sauce Marrare aux champignons rôtis, frites au parmesan et citron.',
          },
          {
            id: 'bife-frigideira',
            name: 'Bife na frigideira',
            price: '25 €',
            description:
              'Rumsteck poêlé, œuf au plat, jambon cru presunto, frites et sauce maison classique.',
          },
          {
            id: 'caril-camarao-maca-verde',
            name: 'Caril de camarão com maçã verde',
            price: '25 €',
            description:
              'Crevettes au curry parfumé et pomme verte, lait de coco, citron vert, coriandre et riz basmati.',
          },
          {
            id: 'prego-lombo',
            name: 'Prego do lombo',
            price: '22 €',
            description:
              'Sandwich de filet de bœuf en bolo do caco, presunto, fromage Queijo da Serra, mayo ail-herbes et frites.',
          },
          {
            id: 'arroz-cremoso-camarao',
            name: 'Arroz cremoso de limão, coentros e camarão',
            price: '18 €',
            description: 'Riz crémeux au citron, coriandre fraîche et crevettes sautées.',
          },
        ],
        groups: [
          {
            id: 'sem-pudor',
            name: 'Sem pudor',
            price: '129 €',
            description:
              'Grande planche à partager : côte de bœuf maturée (chuletón), entrecôte au Queijo da Serra et fraldinha à la braise.',
            highlightNote: 'Idéal pour 3 à 4 convives · Accompagnements inclus',
          },
        ],
        desserts: [
          {
            id: 'natas-do-ceu',
            name: 'Natas do céu 18+',
            price: '9 €',
            description: 'Glace à la crème, crème aux œufs portugaise (doce de ovos), biscuit et cannelle.',
          },
          {
            id: 'mousse-chocolate',
            name: 'Mousse de chocolate',
            price: '8 €',
            description: 'Mousse au chocolat noir intense et pointe de fleur de sel.',
          },
        ],
      },
      groupCta: 'Réserver pour un Groupe',
      groupNote: 'Envie d’un menu de partage sur mesure ? Écrivez-nous directement sur WhatsApp.',
      galleryKicker: 'En Cuisine · De l’Entrée au Dessert',
      photoPregoTag: 'Plat Signature',
      photoPregoCaption: 'Prego do lombo · Filet de bœuf, bolo do caco, fromage Serra & frites',
      photoNatasTag: 'Dessert',
      photoNatasCaption: 'Natas do céu 18+ · Crème fouettée glacée, dulce aux œufs & crumble',
      photoTartareCaption: 'Tártaro sem cerimónias · Brioche dorée et parmesan affiné',
      photoCroquetesCaption: 'Croquetes de novilho · Croquettes maison de veau et moutarde au miel',
      photoPicaPauCaption: 'Pica-pau de lombo · Quasi de bœuf au jus d’ail et pickles d’oignon rouge',
      photoMoquecaCaption: 'Moqueca sem vergonha · Maigre et crevettes au lait de coco',
      photoPatoCaption: 'Pato confitado · Risotto crémeux aux champignons & fromage des Açores',
      photoRobaloCaption: 'Robalo sem pudor · Bar croustillant et purée de saison',
      dietaryNote: 'TVA incluse. Merci d’informer notre équipe en cas d’allergies.',
    },
    events: {
      kicker: 'Événements Privés & Entreprises',
      title: 'Dîners d’affaires, anniversaires et privatisations complètes.',
      lead: 'Au cœur du Parque das Nações, nous composons des menus à partager sur mesure pour vos soirées d’entreprise et célébrations privées.',
      body: 'D’une grande tablée de 12 personnes jusqu’à la privatisation totale du lieu et de sa terrasse (85 couverts), nous orchestrons accords mets-vins portugais et accueil attentif.',
      statInteriorValue: '35',
      statInteriorLabel: 'Couverts en salle',
      statTerraceValue: '50',
      statTerraceLabel: 'Couverts en terrasse',
      statTotalValue: '85',
      statTotalLabel: 'Capacité privatisation totale',
      ctaWhatsApp: 'Demander un Devis via WhatsApp',
      secondaryNote: 'Réponse directe par la direction · Sans intermédiaire',
      photoCaption: 'Au bar et à table · Bartender, bouchées caviar, grandes tablées & cocktails',
    },
    reviews: {
      kicker: 'Presse & Avis Clients',
      title: 'Ce que disent nos invités.',
      pressTag: 'Article Presse · Magazine NiT',
      pressQuote:
        '« Cuisine portugaise avec âme : découvrez le nouveau restaurant du Parque das Nações. »',
      pressLinkLabel: 'Lire l’article sur NiT',
      googleMapsLinkLabel: 'Photos & Avis Google (4.6 ★)',
      items: [
        {
          id: 'rev-1',
          quote:
            'Le tartare coupé au couteau et les crevettes à l’ail sont remarquables. Une carte courte et maîtrisée où chaque assiette à partager régale toute la table.',
          author: 'Inês M.',
          source: 'TheFork',
          rating: '10 / 10',
        },
        {
          id: 'rev-2',
          quote:
            'Un accueil chaleureux et sincère — on ressent immédiatement l’attention de Creusa et de son équipe. Une vraie pépite à Parque das Nações.',
          author: 'Tiago R.',
          source: 'Google',
          rating: '5 ★',
        },
        {
          id: 'rev-3',
          quote:
            'Cadre élégant mais détendu, sans aucune prétention, parfait en duo comme entre amis sur la terrasse. La fraldinha grillée était parfaite.',
          author: 'Sophie L.',
          source: 'TheFork',
          rating: '9.5 / 10',
        },
      ],
    },
    modal: {
      title: 'Réserver une Table',
      subtitle: 'Réservez en ligne en un clic ou contactez-nous directement sur WhatsApp.',
      closeLabel: 'Fermer la fenêtre de réservation',
      umaiTitle: 'Réservation Directe en Ligne (Umai)',
      umaiDescription:
        'Confirmation immédiate en salle ou en terrasse via notre système direct.',
      umaiCta: 'Réserver sur Umai',
      dividerOr: 'ou pour groupes & demandes spéciales',
      whatsappTitle: 'Réserver par WhatsApp',
      whatsappDescription:
        'Idéal pour les groupes, la terrasse, les événements privés ou allergies.',
      dateLabel: 'Date',
      timeLabel: 'Heure',
      guestsLabel: 'Convives',
      guestsSuffix: 'convives',
      notesLabel: 'Remarques (optionnel)',
      notesPlaceholder: 'Ex. : Terrasse, anniversaire, allergies...',
      submitCta: 'Préparer le Message WhatsApp',
      readyTitle: 'Votre message est prêt',
      readyDescription:
        'Cliquez ci-dessous pour ouvrir WhatsApp (+351 965 554 155) avec votre demande pré-remplie pour Essence.',
      openWhatsAppCta: 'Ouvrir dans WhatsApp',
      editDetailsCta: 'Modifier',
      theForkPrefix: 'Vous préférez réserver sur TheFork ?',
      theForkLinkText: 'Ouvrir sur TheFork',
      errors: {
        missingDate: 'Veuillez choisir une date.',
        sundayClosed: 'Nous sommes fermés le dimanche. Choisissez un jour du lundi au samedi.',
        missingTime: 'Veuillez choisir une heure.',
        invalidGuests: 'Indiquez entre 1 et 85 convives.',
      },
    },
    footer: {
      kicker: 'Nous Trouver',
      title: 'Alameda dos Oceanos 1, Parque das Nações.',
      addressLabel: 'Adresse',
      addressValue: 'Alameda dos Oceanos 1, 1990-196 Lisboa, Portugal',
      hoursLabel: 'Horaires',
      hoursWeek: 'Lundi – Samedi · 12:00 – 23:00',
      hoursKitchen: 'Cuisine ouverte jusqu’à 22:30',
      hoursSunday: 'Dimanche · Fermé',
      servicesLabel: 'Services',
      serviceTerrace: 'Terrasse de 50 places',
      serviceEvents: 'Événements privés & groupes',
      serviceTakeaway: 'À emporter & livraison',
      takeawayLinkLabel: 'Commander sur Uber Eats',
      ctaReserve: 'Réserver en Ligne',
      ctaWhatsApp: 'WhatsApp',
      ctaCall: 'Appeler +351 965 554 155',
      ctaDirections: 'Itinéraire',
      instagramLabel: 'Instagram Essence Restaurante',
      legalLivro: 'Livro de Reclamações Eletrónico',
      legalPrivacy: 'Politique de Confidentialité (RGPD)',
      legalRal: 'RAL (Médiation des Litiges)',
      rights: '© 2026 Essence Restaurante · Lisbonne',
    },
    legalModals: {
      privacy: {
        title: 'Politique de Confidentialité (RGPD)',
        paragraphs: [
          'Essence Restaurante traite les données personnelles transmises lors des réservations uniquement pour l’accueil et la gestion de votre table, conformément au RGPD (UE 2016/679).',
          'Les réservations effectuées via Umai, TheFork, Uber Eats ou WhatsApp sont également soumises à leurs politiques de confidentialité respectives.',
          'Vous pouvez demander l’accès, la rectification ou la suppression de vos données à tout moment via le +351 965 554 155 ou sur place à Alameda dos Oceanos 1, 1990-196 Lisboa.',
        ],
      },
      ral: {
        title: 'RAL — Résolution Alternative des Litiges',
        paragraphs: [
          'Conformément à la loi portugaise n° 144/2015, en cas de litige de consommation vous pouvez contacter l’organisme compétent de Lisbonne :',
          'CACCL — Centro de Arbitragem de Conflitos de Consumo de Lisboa · Rua dos Douradores, 116 - 2º, 1100-207 Lisboa · Tél. : +351 218 807 030 · www.centroarbitragemlisboa.pt.',
          'Plus d’informations sur www.consumidor.gov.pt.',
        ],
      },
    },
  },

  de: {
    metaTitle: 'Essence Restaurante — Portugiesische Küche mit Seele | Lissabon',
    nav: {
      menu: 'Speisekarte',
      story: 'Unsere Story',
      events: 'Private Events',
      contact: 'Kontakt',
      reserve: 'Tisch reservieren',
      openMenuLabel: 'Navigationsmenü öffnen',
      closeMenuLabel: 'Navigationsmenü schließen',
    },
    hero: {
      locationLine: 'Alameda dos Oceanos 1 · Parque das Nações, Lissabon',
      hoursPill: 'Mo–Sa · 12:00 – 23:00',
      headline: 'Portugiesische Komfortküche mit Seele, ganz ohne Allüren.',
      subheadline:
        'Zeitgenössische Komfortküche, Teller zum Teilen und eine sonnige Esplanada an der Alameda dos Oceanos.',
      ctaPrimary: 'Tisch reservieren',
      ctaSecondary: 'Zur Speisekarte',
      photoRoomTag: 'Der Gastraum · Azulejos & Samt',
      photoCornerTag: 'Separee-Ecke · ESSENCE',
    },
    trust: {
      googleScore: '4.6 ★ Google',
      googleMeta: '53+ verifizierte Bewertungen',
      theForkScore: '9.3 / 10 TheFork',
      theForkMeta: '470+ Gästestimmen',
      pressLabel: 'Feature in NiT',
      pressMeta: '„Comida portuguesa com alma“',
      capacityValue: '35 Innen · 50 Terrasse',
      capacityMeta: '85 Plätze im Parque das Nações',
    },
    story: {
      kicker: 'Unsere Geschichte',
      title: 'Persönliche Gastfreundschaft, bewusst abseits anonymer Touristenmeilen.',
      lead: 'Ende 2025 von Inhaberin Creusa Pinheiro und Küchenchef Filipe Paiva eröffnet, bringt das Essence echte Nähe, Handwerk und ehrliche Aromen in den Parque das Nações.',
      bodyOne:
        'Keine endlosen Karten, keine steife Fine-Dining-Distanz. Unsere Karte ist bewusst kompakt und selbstbewusst: portugiesische Komfortküche, verfeinert mit asiatischen und lateinamerikanischen Akzenten — von Ponzu über geröstetes Knoblauch-Chimichurri bis zu Sriracha und scharfem Honig.',
      bodyTwo:
        'In unserem gemütlichen 70 m² Gastraum und auf der großen Terrasse mit 50 Plätzen empfangen wir entspannte Mittagspausen ebenso herzlich wie lange Abende mit Sharing-Tellern, Wein und guten Gesprächen.',
      signatureNames: 'Creusa Pinheiro & Filipe Paiva',
      signatureRoles: 'Inhaberin & Küchenchef · Seit 2025',
      interiorCaption: 'Messing-Weinregal & warmes Licht · Portugiesische Winzerauswahl',
      atelierTag: 'Canva Atelier · Print-Edition',
      atelierLinkLabel: 'Karte als PDF öffnen',
    },
    menu: {
      kicker: 'Die Speisekarte',
      title: 'Klare Küche, freche Namen.',
      subtitle:
        'Gemacht für die Mitte des Tisches — zum unkomplizierten Teilen und Genießen.',
      avgPriceNote: 'Durchschnittspreis ca. 26 €',
      downloadPdfCta: 'Speisekarte (PDF)',
      tabs: {
        starters: 'Couvert & Käse',
        share: 'Para Partilhar (Zum Teilen)',
        mains: 'Hauptgerichte',
        groups: 'Für Gruppen & Sharing',
        desserts: 'Só Mais Uma (Desserts)',
      },
      tabDescriptions: {
        starters: 'Sauerteigbrot, marinierte Oliven und portugiesischer Käse zum Ankommen.',
        share: 'Kleine Teller und Vorspeisen zum Teilen mitten auf dem Tisch.',
        mains: 'Gegrillte Cuts, Atlantikfisch und portugiesische Klassiker mit moderner Handschrift.',
        groups: 'Unsere große Sharing-Platte für gesellige Runden.',
        desserts: 'Weil ein letzter Löffel immer noch Platz hat.',
      },
      items: {
        starters: [
          {
            id: 'cestinho-pao',
            name: 'Cestinho de pão',
            price: '3 €',
            description: 'Warmer Brotkorb mit hausgemachtem Sauerteigbrot.',
          },
          {
            id: 'azeitonas-azeite',
            name: 'Azeitonas e azeite',
            price: '3,50 €',
            description: 'Marinierte Oliven mit portugiesischem Olivenöl extra vergine.',
          },
          {
            id: 'manteiga-porcao',
            name: 'Manteiga',
            price: '1,50 €',
            unit: '/ Port.',
            description: 'Einzelportion Butter zum Brotkorb.',
          },
          {
            id: 'queijo-seco',
            name: 'Queijo seco',
            price: '7,50 €',
            description: 'Gereifter portugiesischer Hartkäse.',
          },
          {
            id: 'queijo-cabra-atabafado',
            name: 'Queijo de cabra atabafado',
            price: '8,50 €',
            description: 'Ziegenkäse mit feiner Balsamico-Reduktion.',
          },
        ],
        share: [
          {
            id: 'camarao-sem-juizo',
            name: 'Camarão sem juízo',
            price: '22 €',
            description: 'Garnelen in aromatischer Kopf-Knoblauch-Zitronen-Sauce.',
          },
          {
            id: 'tartaro-sem-cerimonias',
            name: 'Tártaro sem cerimónias',
            price: '21 €',
            description:
              'Handgeschnittenes Rindertatar, Spicy Mayo, Ponzu, gereifter Parmesan und geröstetes Brioche.',
          },
          {
            id: 'atum-indiscreto',
            name: 'Atum indiscreto',
            price: '21 €',
            description: 'Geflämmter Thunfisch, Sriracha, Ponzu, gerösteter Sesam und Schnittlauch.',
          },
          {
            id: 'tacos-fora-da-lei',
            name: 'Tacos fora da lei',
            price: '18 €',
            description:
              'Gegrilltes Flanksteak, Mango-Curry-Mayo, eingelegte rote Zwiebeln, Röstzwiebeln, Koriander und Limette.',
          },
          {
            id: 'camarao-bang-bang',
            name: 'Camarão bang bang',
            price: '16 €',
            description: 'Knusprige Garnelen, Bang-Bang-Sauce und frische Limette.',
          },
          {
            id: 'frango-indecente',
            name: 'Frango indecente',
            price: '16 €',
            description:
              'Knuspriges Karaage-Hähnchen, Crème fraîche, Sriracha-Mayo, Tobiko und konfierte Zwiebeln mit Bacon.',
          },
          {
            id: 'pica-pau-lombo',
            name: 'Pica-pau de lombo',
            price: '14,90 €',
            description: 'Rinderfilet-Würfel in Knoblauch, Weißwein, Senf und Gewürzen geschwenkt.',
          },
          {
            id: 'bimis-segundas-intencoes',
            name: 'Bimis com segundas intenções',
            price: '13 €',
            description:
              'Gerösteter Brokkolini, Dirty Caesar mit geröstetem Knoblauch, Röstzwiebeln und scharfer Honig.',
          },
          {
            id: 'dirty-fries',
            name: 'Dirty Fries',
            price: '13 €',
            description:
              'Knusprige Pommes mit Francesinha-Sauce, Chorizo, Jalapeños, Queijo da Serra und Röstzwiebeln.',
          },
          {
            id: 'alheira-mel-queijo-serra',
            name: 'Alheira com mel e queijo da serra',
            price: '9 €',
            description: 'Traditionelle Alheira-Wurst verfeinert mit Honig und cremigem Queijo da Serra.',
          },
          {
            id: 'croquetes-novilho',
            name: 'Croquetes de novilho',
            price: '3,50 €',
            unit: '/ Stk.',
            description: 'Hausgemachte Kalbskroketten mit Honig-Senf.',
          },
        ],
        mains: [
          {
            id: 'moqueca-sem-vergonha',
            name: 'Moqueca sem vergonha',
            price: '35 €',
            description: 'Adlerfisch und Garnelen in Kokosmilch, Limette, Koriander und Basmatireis.',
          },
          {
            id: 'fraldinha-brasa',
            name: 'Fraldinha na brasa',
            price: '32,50 €',
            description:
              'Gegrilltes Flanksteak, Chimichurri mit geröstetem Knoblauch, Pommes und geröstete Kirschtomaten.',
          },
          {
            id: 'pato-confitado',
            name: 'Pato confitado',
            price: '31 €',
            description:
              'Konfierte Ente mit cremigem Pilzreis, Azoren-Käse, Röstzwiebeln, Honig und Orange.',
          },
          {
            id: 'robalo-sem-pudor',
            name: 'Robalo sem pudor',
            price: '27 €',
            description:
              'Wolfsbarschfilet auf cremigem Zitronen-Koriander-Reis mit Venusmuscheln und knusprigem Presunto.',
          },
          {
            id: 'trinchadinho',
            name: 'Trinchadinho',
            price: '27 €',
            description:
              'Tranchiertes Rindersteak, Marrare-Sauce mit gerösteten Pilzen und Parmesan-Zitronen-Pommes.',
          },
          {
            id: 'bife-frigideira',
            name: 'Bife na frigideira',
            price: '25 €',
            description:
              'Hüftsteak aus der Pfanne, Spiegelei, gereifter Presunto, Pommes und klassische Haussauce.',
          },
          {
            id: 'caril-camarao-maca-verde',
            name: 'Caril de camarão com maçã verde',
            price: '25 €',
            description:
              'Garnelen in aromatischem Curry mit grünem Apfel, Kokosmilch, Limette, Koriander und Basmatireis.',
          },
          {
            id: 'prego-lombo',
            name: 'Prego do lombo',
            price: '22 €',
            description:
              'Rinderfilet-Steak-Sandwich im Bolo do Caco, Presunto, Queijo da Serra, Knoblauch-Kräuter-Mayo und Pommes.',
          },
          {
            id: 'arroz-cremoso-camarao',
            name: 'Arroz cremoso de limão, coentros e camarão',
            price: '18 €',
            description: 'Cremiger Risotto-Reis mit Zitrone, frischem Koriander und gebratenen Garnelen.',
          },
        ],
        groups: [
          {
            id: 'sem-pudor',
            name: 'Sem pudor',
            price: '129 €',
            description:
              'Große Sharing-Platte mit gereiftem Chuletón, Rindersteak mit Queijo da Serra und Fraldinha na brasa.',
            highlightNote: 'Empfohlen für 3–4 Personen · Beilagen inklusive',
          },
        ],
        desserts: [
          {
            id: 'natas-do-ceu',
            name: 'Natas do céu 18+',
            price: '9 €',
            description: 'Sahneeis, samtiges Doce de Ovos, Keksbrösel und Zimt.',
          },
          {
            id: 'mousse-chocolate',
            name: 'Mousse de chocolate',
            price: '8 €',
            description: 'Kräftige dunkle Schokoladenmousse mit Flor de Sal.',
          },
        ],
      },
      groupCta: 'Tisch für Gruppe anfragen',
      groupNote: 'Individuelles Sharing-Menü gewünscht? Schreiben Sie uns direkt per WhatsApp.',
      galleryKicker: 'Aus der Küche · Vom Petisco bis zum Dessert',
      photoPregoTag: 'Hauptgericht',
      photoPregoCaption: 'Prego do lombo · Rinderlende im Bolo do Caco, Serra-Käse & Pommes',
      photoNatasTag: 'Dessert',
      photoNatasCaption: 'Natas do céu 18+ · Rahmeis, Doce de Ovos, Keks-Crumble & Zimt',
      photoTartareCaption: 'Tártaro sem cerimónias · Geröstetes Brioche & gereifter Parmesan',
      photoCroquetesCaption: 'Croquetes de novilho · Hausgemachte Rinderkroketten mit Senfdip',
      photoPicaPauCaption: 'Pica-pau de lombo · Rindergeschnetzeltes im Knoblauch-Jus & roten Pickles',
      photoMoquecaCaption: 'Moqueca sem vergonha · Adlerfisch & Garnelen in Kokos-Limetten-Sauce',
      photoPatoCaption: 'Pato confitado · Cremiges Pilzrisotto & Azoren-Käse',
      photoRobaloCaption: 'Robalo sem pudor · Knuspriger Wolfsbarsch & Saisonpüree',
      dietaryNote: 'Alle Preise inkl. gesetzlicher MwSt. Bitte informieren Sie uns über Allergene.',
    },
    events: {
      kicker: 'Private Events & Firmenessen',
      title: 'Firmen-Dinner, Geburtstage und exklusive Full-Venue-Buchungen.',
      lead: 'Mitten im Geschäftsviertel Parque das Nações gestalten wir maßgeschneiderte Sharing-Menüs für Teams, Jubiläen und geschlossene Gesellschaften.',
      body: 'Ob Business-Dinner für 12 Personen oder komplette Anmietung von Gastraum und Esplanada (85 Plätze) — wir stimmen Weinauswahl, Tellerfolge und Ablauf persönlich mit Ihnen ab.',
      statInteriorValue: '35',
      statInteriorLabel: 'Plätze im Gastraum',
      statTerraceValue: '50',
      statTerraceLabel: 'Plätze auf der Terrasse',
      statTotalValue: '85',
      statTotalLabel: 'Gesamtkapazität (Buyout)',
      ctaWhatsApp: 'Unverbindlich per WhatsApp anfragen',
      secondaryNote: 'Direkter Kontakt zur Geschäftsführung · Ohne Vermittler',
      photoCaption: 'An Bar & Tafel · Bartender, Petiscos mit Kaviar, Sharing-Tisch & Cocktails',
    },
    reviews: {
      kicker: 'Presse & Gästestimmen',
      title: 'Was unsere Gäste über uns sagen.',
      pressTag: 'Presse-Feature · NiT Magazin',
      pressQuote:
        '„Comida portuguesa com alma: so ist das neue Restaurant im Parque das Nações.“',
      pressLinkLabel: 'NiT-Artikel lesen',
      googleMapsLinkLabel: 'Google Maps Fotos & Reviews (4.6 ★)',
      items: [
        {
          id: 'rev-1',
          quote:
            'Das handgeschnittene Rindertatar und die Knoblauch-Garnelen sind herausragend. Eine kompakte Karte, bei der jeder einzelne Sharing-Teller begeistert.',
          author: 'Inês M.',
          source: 'TheFork',
          rating: '10 / 10',
        },
        {
          id: 'rev-2',
          quote:
            'Herzlich, aufmerksam und wunderbar persönlich — man spürt sofort die Leidenschaft von Creusa und dem gesamten Team. Ein echtes Highlight im Parque das Nações.',
          author: 'Tiago R.',
          source: 'Google',
          rating: '5 ★',
        },
        {
          id: 'rev-3',
          quote:
            'Stilvolles, völlig entspanntes Bistro-Flair — perfekt für einen Abend zu zweit oder mit Freunden auf der Terrasse. Die Fraldinha na brasa war auf den Punkt.',
          author: 'Sophie L.',
          source: 'TheFork',
          rating: '9.5 / 10',
        },
      ],
    },
    modal: {
      title: 'Tisch reservieren',
      subtitle: 'Direkt online buchen oder unkompliziert per WhatsApp anfragen.',
      closeLabel: 'Reservierungsfenster schließen',
      umaiTitle: 'Direkte Online-Reservierung (Umai)',
      umaiDescription:
        'Sofortige Tischbestätigung für Gastraum oder Terrasse über unser direktes Buchungssystem.',
      umaiCta: 'Direkt über Umai reservieren',
      dividerOr: 'oder für Gruppen & Sonderwünsche',
      whatsappTitle: 'Direkt per WhatsApp anfragen',
      whatsappDescription:
        'Ideal für größere Gruppen, Terrassenwünsche, Private Events oder Unverträglichkeiten.',
      dateLabel: 'Datum',
      timeLabel: 'Uhrzeit',
      guestsLabel: 'Personen',
      guestsSuffix: 'Personen',
      notesLabel: 'Hinweise (optional)',
      notesPlaceholder: 'z. B. Terrasse, Geburtstag, Allergien...',
      submitCta: 'WhatsApp-Nachricht vorbereiten',
      readyTitle: 'Nachricht ist bereit',
      readyDescription:
        'Klicken Sie unten, um WhatsApp (+351 965 554 155) mit Ihrer vorformulierten Anfrage an Essence zu öffnen.',
      openWhatsAppCta: 'In WhatsApp öffnen',
      editDetailsCta: 'Angaben ändern',
      theForkPrefix: 'Lieber über TheFork buchen?',
      theForkLinkText: 'Auf TheFork öffnen',
      errors: {
        missingDate: 'Bitte wählen Sie ein Datum aus.',
        sundayClosed: 'Sonntags haben wir geschlossen. Bitte wählen Sie Montag bis Samstag.',
        missingTime: 'Bitte wählen Sie eine Uhrzeit aus.',
        invalidGuests: 'Bitte geben Sie zwischen 1 und 85 Personen an.',
      },
    },
    footer: {
      kicker: 'Besuchen Sie uns',
      title: 'Alameda dos Oceanos 1, Parque das Nações.',
      addressLabel: 'Adresse',
      addressValue: 'Alameda dos Oceanos 1, 1990-196 Lisboa, Portugal',
      hoursLabel: 'Öffnungszeiten',
      hoursWeek: 'Montag bis Samstag · 12:00 – 23:00 Uhr',
      hoursKitchen: 'Küche geöffnet bis 22:30 Uhr',
      hoursSunday: 'Sonntag · Geschlossen',
      servicesLabel: 'Services',
      serviceTerrace: 'Esplanada mit 50 Plätzen',
      serviceEvents: 'Private Events & Gruppen',
      serviceTakeaway: 'Takeaway & Lieferung',
      takeawayLinkLabel: 'Über Uber Eats bestellen',
      ctaReserve: 'Online reservieren',
      ctaWhatsApp: 'WhatsApp',
      ctaCall: 'Anrufen +351 965 554 155',
      ctaDirections: 'Route planen',
      instagramLabel: 'Essence Restaurante auf Instagram',
      legalLivro: 'Livro de Reclamações Eletrónico',
      legalPrivacy: 'Datenschutz (RGPD / DSGVO)',
      legalRal: 'RAL (Alternative Streitbeilegung)',
      rights: '© 2026 Essence Restaurante · Lissabon',
    },
    legalModals: {
      privacy: {
        title: 'Datenschutz (RGPD / DSGVO)',
        paragraphs: [
          'Das Essence Restaurante verarbeitet personenbezogene Daten aus Reservierungs- oder Eventanfragen (Name, Telefonnummer, Datum und Hinweise) ausschließlich zur Bearbeitung Ihrer Anfrage gemäß EU-DSGVO (2016/679).',
          'Für Buchungen über externe Anbieter (Umai, TheFork, Uber Eats oder WhatsApp) gelten ergänzend deren Datenschutzbestimmungen.',
          'Auskunft, Berichtigung oder Löschung Ihrer Daten können Sie jederzeit unter +351 965 554 155 oder vor Ort in der Alameda dos Oceanos 1, 1990-196 Lisboa anfordern.',
        ],
      },
      ral: {
        title: 'RAL — Alternative Streitbeilegung (Portugal)',
        paragraphs: [
          'Gemäß dem portugiesischen Gesetz Nr. 144/2015 können sich Verbraucher im Streitfall an die zuständige Lissabonner Verbraucherschlichtungsstelle wenden:',
          'CACCL — Centro de Arbitragem de Conflitos de Consumo de Lisboa · Rua dos Douradores, 116 - 2º, 1100-207 Lisboa · Tel.: +351 218 807 030 · www.centroarbitragemlisboa.pt.',
          'Weitere Informationen finden Sie im portugiesischen Verbraucherportal unter www.consumidor.gov.pt.',
        ],
      },
    },
  },
};

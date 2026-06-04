export type Lang = "en" | "pt";

export type Dict = {
  nav: { seeMenu: string; reserve: string; gallery: string; contact: string };
  hero: {
    badge: string;
    title: string;
    slogan: string;
    subtitle: string;
    ctaMenu: string;
    ctaReserve: string;
    scroll: string;
  };
  story: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    b1: string; b2: string; b3: string; b4: string;
  };
  reserves: {
    kicker: string;
    title: string;
    desc: string;
    cta: string;
    phoneLabel: string;
    addressLabel: string;
    hoursLabel: string;
    hours: string;
    closed: string;
  };
  delivery: {
    kicker: string;
    title: string;
    desc: string;
    ubereats: string;
    bolt: string;
    takeaway: string;
  };
  gallery: {
    kicker: string;
    title: string;
    desc: string;
  };
  menu: {
    title: string;
    subtitle: string;
    average: string;
    close: string;
    tags: { v: string; vg: string; gf: string };
  };
  footer: {
    follow: string;
    address: string;
    hours: string;
    contact: string;
    rights: string;
    village: string;
  };
  categories: Record<string, string>;
};

export const translations: Record<Lang, Dict> = {
  en: {
    nav: { seeMenu: "Menu", reserve: "Reserve", gallery: "Gallery", contact: "Contact" },
    hero: {
      badge: "Ericeira · Since 2024",
      title: "Talay Thai House",
      slogan: "Authentic Thai cuisine in Ericeira",
      subtitle: "The first authentic Thai restaurant in the village — fresh herbs, fiery wok, coastal warmth.",
      ctaMenu: "See Menu",
      ctaReserve: "Reserve a Table",
      scroll: "Scroll",
    },
    story: {
      kicker: "Our kitchen",
      title: "A taste of Thailand, by the sea",
      p1: "Cooked from scratch every night with fragrant herbs, hand-pounded pastes and fresh local produce. No shortcuts, no heavy creams — just the bright, bold balance that has made Thai street food a love letter to the senses.",
      p2: "From the buzzing streets of Bangkok to the quiet cliffs of Ericeira — a little piece of Thailand on the Portuguese coast.",
      b1: "House-made curries",
      b2: "Farm vegetables",
      b3: "Coastal fish",
      b4: "Fire & wok",
    },
    reserves: {
      kicker: "Book a table",
      title: "Reserve your evening",
      desc: "Small dining room, warm service, and a table by the window if you are early. Bookings recommended for weekends.",
      cta: "Reserve on WhatsApp",
      phoneLabel: "Phone / WhatsApp",
      addressLabel: "Address",
      hoursLabel: "Opening hours",
      hours: "Thursday to Monday · 17:30 – 21:30",
      closed: "Closed Tuesdays & Wednesdays",
    },
    delivery: {
      kicker: "At home",
      title: "Delivery & take-away",
      desc: "Can't make it to the restaurant? Bring Talay Thai House to your kitchen.",
      ubereats: "Order on Uber Eats",
      bolt: "Order on Bolt Food",
      takeaway: "Take-away on WhatsApp",
    },
    gallery: {
      kicker: "Atmosphere",
      title: "A warm corner of Ericeira",
      desc: "Wooden tables, copper pans, soft golden light and the gentle clink of ceramic — a small room made for long dinners.",
    },
    menu: {
      title: "Our Menu",
      subtitle: "Cooked to order — average price per meal around 15 EUR.",
      average: "Avg. 15 EUR per meal",
      close: "Close",
      tags: { v: "Vegetarian", vg: "Vegan", gf: "Gluten-free" },
    },
    footer: {
      follow: "Follow us",
      address: "Address",
      hours: "Hours",
      contact: "Contact",
      rights: "All rights reserved.",
      village: "The first authentic Thai restaurant in Ericeira.",
    },
    categories: {
      "Starters": "Starters",
      "Soups": "Soups",
      "Noodles": "Noodles",
      "Rice": "Rice",
      "Curries": "Curries",
      "Extras": "Extras",
      "Desserts": "Desserts",
      "Signature Cocktails": "Signature Cocktails",
      "Beer & Wine": "Beer & Wine",
      "Drinks": "Drinks",
    },
  },
  pt: {
    nav: { seeMenu: "Menu", reserve: "Reservas", gallery: "Galeria", contact: "Contacto" },
    hero: {
      badge: "Ericeira · Desde 2024",
      title: "Talay Thai House",
      slogan: "Cozinha tailandesa autêntica na Ericeira",
      subtitle: "O primeiro restaurante tailandês autêntico da vila — ervas frescas, wok em fogo vivo, calor costeiro.",
      ctaMenu: "Ver Menu",
      ctaReserve: "Reservar Mesa",
      scroll: "Explorar",
    },
    story: {
      kicker: "A nossa cozinha",
      title: "Um sabor da Tailândia, junto ao mar",
      p1: "Cozinhado de raiz todas as noites com ervas aromáticas, pastes esmagidos à mão e produtos locais frescos. Sem atalhos, sem cremes pesados — apenas o equilíbrio vivo e ousado que fez da street food tailandesa uma carta de amor aos sentidos.",
      p2: "Das ruas agitadas de Banguecoque até às falésias calmas da Ericeira — um pedacinho da Tailândia na costa portuguesa.",
      b1: "Caris caseiros",
      b2: "Legumes de quinta",
      b3: "Peixe da costa",
      b4: "Fogo & wok",
    },
    reserves: {
      kicker: "Reservar mesa",
      title: "Reserve a sua noite",
      desc: "Sala pequena, serviço caloroso e uma mesa ao lado da janela se chegar cedo. Reservas recomendadas ao fim-de-semana.",
      cta: "Reservar no WhatsApp",
      phoneLabel: "Telefone / WhatsApp",
      addressLabel: "Morada",
      hoursLabel: "Horário",
      hours: "Quinta a Segunda · 17:30 – 21:30",
      closed: "Fechado Terças e Quartas",
    },
    delivery: {
      kicker: "Em casa",
      title: "Entrega & take-away",
      desc: "Não consegue vir ao restaurante? Traga o Talay Thai House até à sua cozinha.",
      ubereats: "Pedir no Uber Eats",
      bolt: "Pedir no Bolt Food",
      takeaway: "Take-away no WhatsApp",
    },
    gallery: {
      kicker: "Atmosfera",
      title: "Um recanto quente da Ericeira",
      desc: "Mesas de madeira, panelas de cobre, luz dourada suave e o tilimpar suave da cerâmica — uma sala pequena feita para jantares longos.",
    },
    menu: {
      title: "O Nosso Menu",
      subtitle: "Cozinhado no momento — preço médio por refeição cerca de 15 EUR.",
      average: "Média de 15 EUR por refeição",
      close: "Fechar",
      tags: { v: "Vegetariano", vg: "Vegan", gf: "Sem glúten" },
    },
    footer: {
      follow: "Siga-nos",
      address: "Morada",
      hours: "Horário",
      contact: "Contacto",
      rights: "Todos os direitos reservados.",
      village: "O primeiro restaurante tailandês autêntico da Ericeira.",
    },
    categories: {
      "Starters": "Entradas",
      "Soups": "Sopas",
      "Noodles": "Noodles",
      "Rice": "Arroz",
      "Curries": "Caris",
      "Extras": "Extras",
      "Desserts": "Sobremesas",
      "Signature Cocktails": "Cocktails Especiais",
      "Beer & Wine": "Cerveja & Vinho",
      "Drinks": "Bebidas",
    },
  },
};

type Item = { name: { en: string; pt: string }; desc: { en: string; pt: string }; price: string; tags?: ("V" | "VG" | "GF")[] };
type Cat = { key: string; items: Item[] };

export const menu: Cat[] = [
  {
    key: "Starters",
    items: [
      { name: { en: "Satay Gai", pt: "Satay Gai" }, desc: { en: "Grilled marinated chicken skewers, peanut sauce, cucumber relish.", pt: "Espetadas de frango marinado grelhado, molho de amendoim, relish de pepino." }, price: "8.50", tags: ["GF"] },
      { name: { en: "Poh Pia Sod", pt: "Poh Pia Sod" }, desc: { en: "Fresh rice paper rolls with herbs, tofu and peanuts, sweet-savoury dip.", pt: "Rolos de papel de arroz fresco com ervas, tofu e amendoins, molho agridoce." }, price: "8.00", tags: ["V", "VG", "GF"] },
      { name: { en: "Gai Tod", pt: "Gai Tod" }, desc: { en: "Crispy Thai-style fried chicken wings with garlic and pepper.", pt: "Asas de frango frito crocantes tailandesas com alho e pimenta." }, price: "8.00", tags: ["GF"] },
      { name: { en: "Som Tum Thai", pt: "Som Tum Thai" }, desc: { en: "Green papaya salad pounded with lime, chilli, tomatoes and peanuts.", pt: "Salada de papaia verde esmagida com lima, chili, tomate e amendoins." }, price: "9.00", tags: ["VG", "GF"] },
    ],
  },
  {
    key: "Soups",
    items: [
      { name: { en: "Tom Yum Goong", pt: "Tom Yum Goong" }, desc: { en: "Hot and sour prawn soup with lemongrass, galangal and lime leaves.", pt: "Sopa de camarão picante e azeda com capim-limão, galanga e folhas de lima." }, price: "12.00", tags: ["GF"] },
      { name: { en: "Tom Kha Gai", pt: "Tom Kha Gai" }, desc: { en: "Coconut and galangal soup with chicken, lime and coriander.", pt: "Sopa de coco e galanga com frango, lima e coentros." }, price: "11.50", tags: ["GF"] },
      { name: { en: "Tom Yum Hed", pt: "Tom Yum Hed" }, desc: { en: "Hot and sour mushroom soup with herbs and lime.", pt: "Sopa de cogumelos picante e azeda com ervas e lima." }, price: "10.50", tags: ["V", "VG", "GF"] },
    ],
  },
  {
    key: "Noodles",
    items: [
      { name: { en: "Pad Thai Goong", pt: "Pad Thai Goong" }, desc: { en: "Rice noodles stir-fried with prawns, egg, bean sprouts, peanuts and lime.", pt: "Noodles de arroz salteados com camarão, ovo, rebentos de soja, amendoins e lima." }, price: "14.00", tags: ["GF"] },
      { name: { en: "Pad See Ew", pt: "Pad See Ew" }, desc: { en: "Wide rice noodles in sweet soy with chicken, greens and egg.", pt: "Noodles de arroz largos em molho de soja doce com frango, legumes e ovo." }, price: "13.50", tags: ["GF"] },
      { name: { en: "Pad Krapow Noodles", pt: "Noodles Pad Krapow" }, desc: { en: "Noodles tossed with holy basil, chilli and your choice of protein.", pt: "Noodles com manjericão sagrado, chili e proteína à escolha." }, price: "14.50", tags: ["GF"] },
      { name: { en: "Khao Soi", pt: "Khao Soi" }, desc: { en: "Northern Thai curry noodle soup with coconut, egg noodles and crisp shallots.", pt: "Sopa de noodles de caril do norte da Tailândia com coco, noodles de ovo e chalotas crocantes." }, price: "15.00" },
    ],
  },
  {
    key: "Rice",
    items: [
      { name: { en: "Khao Pad Goong", pt: "Khao Pad Goong" }, desc: { en: "Thai fried rice with prawns, egg, spring onions and lime.", pt: "Arroz frito tailandês com camarão, ovo, cebolinho e lima." }, price: "13.00", tags: ["GF"] },
      { name: { en: "Khao Pad Hed", pt: "Khao Pad Hed" }, desc: { en: "Fragrant fried rice with mushrooms, tofu, carrot and herbs.", pt: "Arroz frito aromático com cogumelos, tofu, cenoura e ervas." }, price: "12.50", tags: ["V", "VG", "GF"] },
      { name: { en: "Thai Jasmine Rice", pt: "Arroz Jasmine Tailandês" }, desc: { en: "Steamed fragrant jasmine rice, side portion.", pt: "Arroz jasmine aromático cozido no vapor, porção de acompanhamento." }, price: "3.50", tags: ["V", "VG", "GF"] },
    ],
  },
  {
    key: "Curries",
    items: [
      { name: { en: "Gaeng Keow Wan Gai", pt: "Gaeng Keow Wan Gai" }, desc: { en: "Green curry with chicken, coconut, Thai aubergine and basil.", pt: "Caril verde com frango, coco, beringela tailandesa e manjericão." }, price: "15.00", tags: ["GF"] },
      { name: { en: "Gaeng Phet Goong", pt: "Gaeng Phet Goong" }, desc: { en: "Fiery red curry with prawns, bamboo shoots and coconut.", pt: "Caril vermelho picante com camarão, rebentos de bambu e coco." }, price: "16.00", tags: ["GF"] },
      { name: { en: "Massaman Gai", pt: "Massaman Gai" }, desc: { en: "Slow-cooked Persian-inspired curry with potatoes, peanuts and cinnamon.", pt: "Caril de inspiração persa cozido lentamente com batata, amendoins e canela." }, price: "15.00", tags: ["GF"] },
      { name: { en: "Gaeng Keow Wan Hed", pt: "Gaeng Keow Wan Hed" }, desc: { en: "Green curry with mushrooms, tofu, aubergine and basil.", pt: "Caril verde com cogumelos, tofu, beringela e manjericão." }, price: "14.00", tags: ["VG", "GF"] },
      { name: { en: "Panang Nuea", pt: "Panang Nuea" }, desc: { en: "Rich Panang curry with beef, coconut milk and kaffir lime.", pt: "Caril Panang cremoso com vaca, leite de coco e lima kaffir." }, price: "16.50", tags: ["GF"] },
    ],
  },
  {
    key: "Extras",
    items: [
      { name: { en: "Prawn Crackers", pt: "Charcutaria de Camarão" }, desc: { en: "Light, crispy prawn crackers.", pt: "Charcutaria de camarão leve e crocante." }, price: "3.00", tags: ["GF"] },
      { name: { en: "Steamed Pak Choi", pt: "Pak Choi no Vapor" }, desc: { en: "Baby pak choi steamed with oyster sauce.", pt: "Pak Choi pequeno cozido no vapor com molho de ostras." }, price: "5.00", tags: ["V", "GF"] },
      { name: { en: "Golden Tofu", pt: "Tofu Dourado" }, desc: { en: "Crispy fried tofu with sweet soy dip.", pt: "Tofu frito crocante com molho de soja doce." }, price: "5.50", tags: ["V", "VG", "GF"] },
      { name: { en: "Jasmine Rice", pt: "Arroz Jasmine" }, desc: { en: "Side of jasmine rice.", pt: "Porção de arroz jasmine." }, price: "3.50", tags: ["V", "VG", "GF"] },
    ],
  },
  {
    key: "Desserts",
    items: [
      { name: { en: "Mango Sticky Rice", pt: "Manga com Arroz Pegajoso" }, desc: { en: "Ripe mango with coconut sticky rice and toasted sesame.", pt: "Manga madura com arroz pegajoso de coco e sésamo tostado." }, price: "7.00", tags: ["V", "GF"] },
      { name: { en: "Banana in Coconut Milk", pt: "Banana em Leite de Coco" }, desc: { en: "Warm banana simmered in spiced coconut milk.", pt: "Banana quente cozida em leite de coco condimentado." }, price: "6.00", tags: ["V", "VG", "GF"] },
      { name: { en: "Thai Iced Tea Affogato", pt: "Affogato de Chá Tailandês" }, desc: { en: "Vanilla gelato with iced Thai tea poured table-side.", pt: "Gelado de baunilha com chá tailandês gelado servido à mesa." }, price: "6.50", tags: ["V"] },
    ],
  },
  {
    key: "Signature Cocktails",
    items: [
      { name: { en: "Bangkok Spritz", pt: "Bangkok Spritz" }, desc: { en: "Lemongrass, chilli, prosecco, soda.", pt: "Capim-limão, chili, prosecco, soda." }, price: "9.00" },
      { name: { en: "Mango Collins", pt: "Manga Collins" }, desc: { en: "Gin, fresh mango, lime, soda.", pt: "Gin, manga fresca, lima, soda." }, price: "9.00" },
      { name: { en: "Kaffir Lime Sour", pt: "Sour de Lima Kaffir" }, desc: { en: "Rum, kaffir lime, palm sugar, bitters.", pt: "Rum, lima kaffir, açúcar de palma, bitters." }, price: "9.50" },
      { name: { en: "Coconut Old Fashioned", pt: "Old Fashioned de Côco" }, desc: { en: "Dark rum, toasted coconut, orange peel.", pt: "Rum escuro, côco tostado, casca de laranja." }, price: "10.00" },
    ],
  },
  {
    key: "Beer & Wine",
    items: [
      { name: { en: "Singha Lager", pt: "Lager Singha" }, desc: { en: "Classic Thai lager, 330ml.", pt: "Lager tailandesa clássica, 330ml." }, price: "4.50" },
      { name: { en: "Chang Beer", pt: "Cerveja Chang" }, desc: { en: "Refreshing pale lager, 330ml.", pt: "Lager clara refrescante, 330ml." }, price: "4.50" },
      { name: { en: "House White Wine", pt: "Vinho Branco da Casa" }, desc: { en: "Portuguese coastal white, glass.", pt: "Branco costeiro português, copo." }, price: "5.00" },
      { name: { en: "House Red Wine", pt: "Vinho Tinto da Casa" }, desc: { en: "Smooth Portuguese red, glass.", pt: "Tinto português suave, copo." }, price: "5.00" },
    ],
  },
  {
    key: "Drinks",
    items: [
      { name: { en: "Thai Iced Tea", pt: "Chá Tailandês Gelado" }, desc: { en: "Sweet spiced tea with condensed milk.", pt: "Chá condimentado doce com leite condensado." }, price: "3.80", tags: ["V"] },
      { name: { en: "Fresh Lime Soda", pt: "Soda de Lima Fresca" }, desc: { en: "Fresh lime, soda, palm sugar syrup.", pt: "Lima fresca, soda, xarope de açúcar de palma." }, price: "3.50", tags: ["V", "VG", "GF"] },
      { name: { en: "Lemongrass Iced Tea", pt: "Chá Gelado de Capim-Limão" }, desc: { en: "Refreshing iced lemongrass and ginger.", pt: "Chá gelado refrescante de capim-limão e gengibre." }, price: "3.80", tags: ["V", "VG", "GF"] },
      { name: { en: "Coconut Water", pt: "Água de Côco" }, desc: { en: "Young coconut, chilled.", pt: "Côco jovem, gelado." }, price: "4.00", tags: ["V", "VG", "GF"] },
      { name: { en: "Sparkling Water", pt: "Água com Gás" }, desc: { en: "Natural sparkling water.", pt: "Água com gás natural." }, price: "2.00", tags: ["V", "VG", "GF"] },
    ],
  },
];

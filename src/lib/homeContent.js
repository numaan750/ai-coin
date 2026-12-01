export const supportedLocales = ["us", "uk", "de", "fr", "ru", "cn", "br", "jp", "mx", "vn", "it", "sa"];

export const languageAlternates = {
  "en-US": "/",
  "en-GB": "/uk",
  "de-DE": "/de",
  "fr-FR": "/fr",
  "ru-RU": "/ru",
  "zh-CN": "/cn",
  "pt-BR": "/br",
  "ja-JP": "/jp",
  "es-MX": "/mx",
  "vi-VN": "/vn",
  "it-IT": "/it",
  "ar-SA": "/sa",
  "x-default": "/",
};

const appStores = {
  us: "https://apps.apple.com/us/app/coin-identifier-coinora/id6755302284",
  uk: "https://apps.apple.com/gb/app/coin-identifier-coinora/id6755302284",
  de: "https://apps.apple.com/de/app/coin-identifier-coinora/id6755302284",
  fr: "https://apps.apple.com/fr/app/coin-identifier-coinora/id6755302284",
  ru: "https://apps.apple.com/ru/app/coin-identifier-coinora/id6755302284",
  cn: "https://apps.apple.com/cn/app/coin-identifier-coinora/id6755302284",
  br: "https://apps.apple.com/br/app/coin-identifier-coinora/id6755302284",
  jp: "https://apps.apple.com/jp/app/coin-identifier-coinora/id6755302284",
  mx: "https://apps.apple.com/mx/app/coin-identifier-coinora/id6755302284",
  vn: "https://apps.apple.com/vn/app/coin-identifier-coinora/id6755302284",
  it: "https://apps.apple.com/it/app/coin-identifier-coinora/id6755302284",
  sa: "https://apps.apple.com/sa/app/coin-identifier-coinora/id6755302284",
};

function createEnglishContent(locale) {
  const isUk = locale === "uk";
  const organise = isUk ? "organise" : "organize";
  const colour = isUk ? "colour" : "color";
  const language = isUk ? "en-GB" : "en-US";
  const openGraphLocale = isUk ? "en_GB" : "en_US";
  const regionName = isUk ? "United Kingdom" : "United States";

  return {
    locale,
    language,
    openGraphLocale,
    currency: isUk ? "GBP" : "USD",
    appStoreUrl: appStores[locale],
    metadata: {
      title: "AI Coin Identifier – Uncover Every Coin's Story | Coinora",
      description:
        `Use Coinora's AI Coin Identifier to identify old, rare, and modern coins from a photo, explore helpful details, and ${organise} your discoveries.`,
      socialImageAlt: `Coinora AI Coin Identifier app screens for the ${regionName}`,
    },
    hero: {
      title: "AI Coin Identifier: Discover the Story Behind Every Coin",
      description:
        "AI Coin Identifier helps you identify coins from a photo, explore useful details, and learn more about old, rare, and modern coins.",
      cta: "Download AI Coin Identifier",
      imageAlt: "Identify coins with AI Coin Identifier",
    },
    definition: {
      eyebrow: "AI coin identification app",
      title: "What Is an AI Coin Identifier?",
      paragraphs: [
        `An AI coin identifier is a coin identification app that analyses a photo and uses visible details—such as symbols, portraits, lettering, shape, and ${colour}—to suggest possible matches and helpful coin information.`,
        "Coinora turns your phone into an AI coin scanner, giving collectors, beginners, and curious finders a simple place to start researching a coin without manually searching through hundreds of references.",
      ],
      ctaHeading: "Identify your next coin with Coinora",
      cta: "Download for iPhone",
      price: "Free to download on the App Store. Optional in-app purchases are available.",
      imageAlt:
        "AI Coin Identifier app screens showing coin identification features",
    },
    features: {
      title: "AI Coin Identifier Features and Benefits",
      description:
        "Move from a coin photo to a more informed discovery with an AI coin scanner designed for simple research and collection learning.",
      items: [
        {
          title: "Identify Coins From a Photo",
          description:
            "Use a clear image to receive AI-assisted coin identification suggestions based on visible design details.",
        },
        {
          title: "Explore Helpful Coin Details",
          description:
            "Review available information about a coin's possible origin, type, era, appearance, and history in one place.",
        },
        {
          title: "Keep Discoveries Organised".replace("Organised", isUk ? "Organised" : "Organized"),
          description:
            `Revisit scan history and collection features as you learn about more world coins and ${organise} your collection.`,
        },
      ],
    },
    howTo: {
      title: "How the AI Coin Identifier Works",
      description:
        "Wondering how to identify a coin from a photo? Coinora guides you through three clear steps.",
      stepLabel: "Step",
      steps: [
        {
          title: "Photograph",
          text: "Take or upload a clear photo of the front of your coin.",
        },
        {
          title: "Analyse".replace("Analyse", isUk ? "Analyse" : "Analyze"),
          text: `The AI reviews visible designs, text, shape, and ${colour}.`,
        },
        {
          title: "Explore",
          text: "Review possible matches, coin details, and estimated information.",
        },
      ],
    },
    discovery: {
      title: "AI-Powered Coin Discovery",
      description:
        "Discover rare, historical, and modern coins with smart AI categorisation. Search, scan, and learn—AI makes coin discovery effortless.".replace(
          "categorisation",
          isUk ? "categorisation" : "categorization",
        ),
      largeImageAlt: "Hands holding gold coins",
      smallImageAlts: [
        "Close-up of a historic coin",
        "Detailed view of a collectible coin",
        "Rare coin shown for identification",
        "World coin displayed for discovery",
      ],
    },
    about: {
      title: "About Us",
      intro: "Helping curious minds discover the story behind every coin.",
      imageAlt: "Old gold coins on a wooden box",
      eyebrow: "Our Mission",
      heading: "Every coin has a story.",
      headingSecondLine: "We help you uncover it.",
      paragraph:
        "AI Coin Identifier brings coin discovery closer to everyone. From your first find to a growing collection, explore the history and details behind the coins in your hands.",
      highlight: "Built for curiosity. Designed for collectors.",
      closing:
        "Identify with a photo, learn about your discoveries, and keep exploring—one coin at a time.",
    },
    reviews: {
      title: "User Reviews of AI Coin Identifier",
      description:
        "Trusted by collectors and enthusiasts worldwide. See how users identify coins faster with AI technology.",
      items: [
        {
          name: "Sarah Johnson",
          text: "“Amazing app! Identifying old coins has never been easier.”",
        },
        {
          name: "Michael Smith",
          text: "“I love discovering the history behind every coin!”",
        },
        {
          name: "Emily Brown",
          text: "“It makes coin collecting more exciting and enjoyable.”",
        },
      ],
    },
    faq: {
      title: "AI Coin Identifier FAQs",
      description:
        "Find practical answers about using an AI coin identification app, taking better coin photos, and understanding results.",
      imageAlt: "Coins beside question and answer bubbles",
      items: [
        {
          question: "What is an AI coin identifier?",
          answer:
            "An AI coin identifier is a tool that analyses a coin photo and uses visible features to suggest possible matches. It can help you begin researching the coin's origin, type, era, design, and other available details.".replace(
              "analyses",
              isUk ? "analyses" : "analyzes",
            ),
        },
        {
          question: "How do I identify a coin from a photo?",
          answer:
            "Place the coin on a plain surface in good light, keep the camera steady, and capture the design clearly. Upload the image to Coinora so the AI coin scanner can analyse the visible details and suggest possible matches.".replace(
              "analyse",
              isUk ? "analyse" : "analyze",
            ),
        },
        {
          question: "Can Coinora identify old, rare, or foreign coins?",
          answer:
            "Coinora can analyse photos of old, rare, modern, and world coins. Results depend on image quality and visible details, so unusual or valuable coins should also be reviewed by a qualified numismatic professional.".replace(
              "analyse",
              isUk ? "analyse" : "analyze",
            ),
        },
        {
          question: "Does the AI coin identifier show a coin's value?",
          answer:
            "Coinora may provide estimated information when it is available, but this is not a professional appraisal. A coin's actual value can depend on authenticity, condition, rarity, demand, and current market activity.",
        },
        {
          question: "What makes a good photo for coin identification?",
          answer:
            "Use even lighting, avoid glare and shadows, keep the entire coin in focus, and photograph both sides when possible. A sharp, close image gives the coin identification app more visible information to review.",
        },
      ],
    },
    contact: {
      title: "Get in Touch With Us",
      description:
        "Send us your question and our team will get back to you as soon as possible.",
      location: "Faisalabad, Pakistan",
      imageAlt: "Coin being scanned",
      successTitle: "Message sent successfully!",
      successText:
        "Thanks for reaching out. We have received your message and will get back to you soon.",
      fields: {
        firstName: "First Name",
        lastName: "Last Name",
        email: "Email",
        phone: "Phone Number",
        subject: "Subject",
        message: "Message",
      },
      securityTitle: "Security check",
      newCode: "New code",
      newCodeAria: "Get a new security code",
      captchaAlt: "Security code with five characters",
      captchaLoading: "Loading security check...",
      captchaUnavailable: "Security check unavailable",
      captchaLabel: "Enter the characters shown",
      sending: "Sending...",
      send: "Send Message",
      loadingForm: "Loading contact form",
      errors: {
        captcha: "Unable to load the security check. Please try again.",
        submit: "Unable to send your message. Please try again in a moment.",
      },
    },
    shell: {
      nav: {
        home: "Home",
        apps: "App",
        about: "About Us",
        discover: "Discover",
        blog: "Blog",
        contact: "Contact Us",
        getApp: "Get the App",
        toggle: "Toggle menu",
        homepage: "Go to homepage",
        logoAlt: "AI Coin Identifier logo",
      },
      footer: {
        title: "Get the AI Coin Identifier App",
        description:
          "Perfect for collectors—identify, explore, and learn about coins anywhere. Discover coin history and details anytime with smart AI tools.",
        privacy: "Privacy Policy",
        terms: "Terms & Conditions",
        contact: "Contact Us",
        copyright:
          "© 2026 AI Coin Identifier. Built with care by Devsrank Pvt. Ltd. All rights reserved.",
      },
    },
  };
}

const frenchContent = {
  locale: "fr",
  language: "fr-FR",
  openGraphLocale: "fr_FR",
  currency: "EUR",
  appStoreUrl: appStores.fr,
  metadata: {
    title: "AI Coin Identifier – Découvrez l'histoire de chaque pièce | Coinora",
    description:
      "Utilisez Coinora pour identifier une pièce ancienne, rare ou moderne à partir d'une photo, découvrir des informations utiles et organiser vos trouvailles.",
    socialImageAlt: "Écrans de l'application Coinora AI Coin Identifier",
  },
  hero: {
    title: "AI Coin Identifier : Découvrez l'histoire de chaque pièce",
    description:
      "AI Coin Identifier vous aide à identifier des pièces à partir d'une photo, à explorer leurs détails utiles et à en apprendre davantage sur les pièces anciennes, rares et modernes.",
    cta: "Télécharger AI Coin Identifier",
    imageAlt: "Identifier des pièces avec AI Coin Identifier",
  },
  definition: {
    eyebrow: "Application d'identification de pièces par IA",
    title: "Qu'est-ce qu'un AI Coin Identifier ?",
    paragraphs: [
      "Un AI Coin Identifier analyse une photo de pièce et utilise les détails visibles, tels que les symboles, portraits, inscriptions, la forme et la couleur, pour suggérer des correspondances possibles.",
      "Coinora transforme votre téléphone en scanner de pièces IA, offrant aux collectionneurs, débutants et curieux un point de départ simple pour rechercher une pièce.",
    ],
    ctaHeading: "Identifiez votre prochaine pièce avec Coinora",
    cta: "Télécharger pour iPhone",
    price:
      "Téléchargement gratuit sur l'App Store. Des achats intégrés facultatifs sont proposés.",
    imageAlt:
      "Écrans de l'application AI Coin Identifier présentant les fonctions d'identification",
  },
  features: {
    title: "Fonctionnalités et avantages d'AI Coin Identifier",
    description:
      "Passez d'une photo de pièce à une découverte mieux informée grâce à un scanner de pièces IA conçu pour la recherche.",
    items: [
      { title: "Identifier une pièce à partir d'une photo", description: "Utilisez une image nette pour obtenir des suggestions d'identification basées sur les détails visibles." },
      { title: "Découvrir des détails utiles", description: "Consultez les informations disponibles sur l'origine, le type, l'époque, l'apparence et l'histoire possibles d'une pièce." },
      { title: "Organiser vos découvertes", description: "Retrouvez votre historique et vos collections tout en découvrant davantage de pièces du monde entier." },
    ],
  },
  howTo: {
    title: "Comment fonctionne AI Coin Identifier",
    description:
      "Vous vous demandez comment identifier une pièce à partir d'une photo ? Coinora vous guide en trois étapes.",
    stepLabel: "Étape",
    steps: [
      { title: "Photographier", text: "Prenez ou téléchargez une photo nette de l'avers de votre pièce." },
      { title: "Analyser", text: "L'IA examine les motifs, textes, la forme et la couleur visibles." },
      { title: "Explorer", text: "Consultez les correspondances possibles, les détails et les estimations." },
    ],
  },
  discovery: {
    title: "Découverte de pièces par IA",
    description:
      "Découvrez des pièces rares, historiques et modernes grâce à une catégorisation intelligente. Recherchez, scannez et apprenez facilement.",
    largeImageAlt: "Mains tenant des pièces d'or",
    smallImageAlts: [
      "Vue rapprochée d'une pièce historique",
      "Vue détaillée d'une pièce de collection",
      "Pièce rare présentée pour identification",
      "Pièce du monde entier découverte",
    ],
  },
  about: {
    title: "À propos",
    intro: "Aider les esprits curieux à découvrir l'histoire de chaque pièce.",
    imageAlt: "Vieilles pièces d'or sur une boîte en bois",
    eyebrow: "Notre mission",
    heading: "Chaque pièce raconte une histoire.",
    headingSecondLine: "Nous vous aidons à la découvrir.",
    paragraph:
      "AI Coin Identifier rend la découverte des pièces accessible à tous. De votre première trouvaille à une collection grandissante, explorez l'histoire des pièces.",
    highlight: "Conçu pour la curiosité. Créé pour les collectionneurs.",
    closing: "Identifiez avec une photo, apprenez sur vos trouvailles et continuez à explorer, pièce après pièce.",
  },
  reviews: {
    title: "Avis sur AI Coin Identifier",
    description:
      "Approuvé par les collectionneurs du monde entier. Découvrez comment l'IA aide les utilisateurs à identifier les pièces plus rapidement.",
    items: [
      { name: "Sarah Johnson", text: "« Application incroyable ! Identifier d'anciennes pièces n'a jamais été aussi facile. »" },
      { name: "Michael Smith", text: "« J'adore découvrir l'histoire derrière chaque pièce ! »" },
      { name: "Emily Brown", text: "« Elle rend la collection de pièces plus passionnante et agréable. »" },
    ],
  },
  faq: {
    title: "FAQ AI Coin Identifier",
    description:
      "Des réponses pratiques sur l'identification des pièces, les photos réussies et l'interprétation des résultats.",
    imageAlt: "Pièces près de bulles contenant des questions et réponses",
    items: [
      { question: "Qu'est-ce qu'un AI Coin Identifier ?", answer: "Un AI Coin Identifier analyse une photo de pièce et utilise ses caractéristiques visibles pour suggérer des correspondances possibles et fournir des détails utiles." },
      { question: "Comment identifier une pièce à partir d'une photo ?", answer: "Placez la pièce sur une surface neutre avec une bonne lumière, immobilisez l'appareil et prenez une photo nette. Téléchargez-la dans Coinora afin que l'IA analyse les détails visibles." },
      { question: "Coinora peut-il identifier les pièces anciennes, rares ou étrangères ?", answer: "Coinora peut analyser les pièces anciennes, rares, modernes et internationales. Les résultats dépendent de la qualité de l'image. Faites vérifier les pièces précieuses par un numismate qualifié." },
      { question: "AI Coin Identifier indique-t-il la valeur d'une pièce ?", answer: "Coinora peut fournir des estimations disponibles, mais cela ne remplace pas une expertise professionnelle. La valeur dépend de l'authenticité, de l'état, de la rareté, de la demande et du marché." },
      { question: "Qu'est-ce qu'une bonne photo pour identifier une pièce ?", answer: "Utilisez un éclairage uniforme, évitez les reflets et les ombres, gardez toute la pièce nette et photographie les deux faces si possible." },
    ],
  },
  contact: {
    title: "Contactez-nous",
    description: "Envoyez-nous votre question et notre équipe vous répondra dès que possible.",
    location: "Faisalabad, Pakistan",
    imageAlt: "Une pièce est en cours de scan",
    successTitle: "Message envoyé avec succès !",
    successText: "Merci de nous avoir contactés. Nous avons reçu votre message et vous répondrons bientôt.",
    fields: { firstName: "Prénom", lastName: "Nom", email: "E-mail", phone: "Numéro de téléphone", subject: "Sujet", message: "Message" },
    securityTitle: "Contrôle de sécurité",
    newCode: "Nouveau code",
    newCodeAria: "Obtenir un nouveau code de sécurité",
    captchaAlt: "Code de sécurité composé de cinq caractères",
    captchaLoading: "Chargement du contrôle de sécurité...",
    captchaUnavailable: "Contrôle de sécurité indisponible",
    captchaLabel: "Saisissez les caractères affichés",
    sending: "Envoi...",
    send: "Envoyer le message",
    loadingForm: "Chargement du formulaire",
    errors: { captcha: "Impossible de charger le contrôle de sécurité. Veuillez réessayer.", submit: "Impossible d'envoyer votre message. Réessayez dans un instant." },
  },
  shell: {
    nav: { home: "Accueil", apps: "Application", about: "À propos", discover: "Découvrir", blog: "Blog", contact: "Nous contacter", getApp: "Télécharger", toggle: "Ouvrir ou fermer le menu", homepage: "Aller à l'accueil", logoAlt: "Logo AI Coin Identifier" },
    footer: { title: "Téléchargez l'application AI Coin Identifier", description: "Idéale pour les collectionneurs : identifiez, explorez et apprenez partout. Découvrez l'histoire des pièces avec l'IA.", privacy: "Politique de confidentialité", terms: "Conditions générales", contact: "Nous contacter", copyright: "© 2026 AI Coin Identifier. Développé avec soin par Devsrank Pvt. Ltd. Tous droits réservés." },
  },
};

const russianContent = {
  locale: "ru",
  language: "ru-RU",
  openGraphLocale: "ru_RU",
  currency: "RUB",
  appStoreUrl: appStores.ru,
  metadata: {
    title: "AI Coin Identifier — Узнайте историю каждой монеты | Coinora",
    description:
      "Используйте Coinora для определения старых, редких и современных монет по фотографии, получения полезной информации и организации находок.",
    socialImageAlt: "Экраны приложения Coinora AI Coin Identifier",
  },
  hero: {
    title: "AI Coin Identifier: Узнайте историю каждой монеты",
    description:
      "AI Coin Identifier помогает определять монеты по фотографии, изучать полезные сведения и узнавать больше о старых, редких и современных монетах.",
    cta: "Скачать AI Coin Identifier",
    imageAlt: "Определение монет с помощью AI Coin Identifier",
  },
  definition: {
    eyebrow: "Приложение для определения монет с ИИ",
    title: "Что такое AI Coin Identifier?",
    paragraphs: [
      "AI Coin Identifier анализирует фотографию монеты и использует видимые детали — символы, портреты, надписи, форму и цвет — чтобы предложить возможные совпадения.",
      "Coinora превращает телефон в ИИ-сканер монет, помогая коллекционерам, новичкам и любителям начинать исследование монеты без ручного поиска.",
    ],
    ctaHeading: "Определите следующую монету с Coinora",
    cta: "Скачать для iPhone",
    price: "Бесплатно в App Store. Доступны необязательные покупки внутри приложения.",
    imageAlt: "Экраны приложения AI Coin Identifier с функциями определения",
  },
  features: {
    title: "Функции и преимущества AI Coin Identifier",
    description: "Переходите от фотографии монеты к более информированному открытию с ИИ-сканером для удобного изучения.",
    items: [
      { title: "Определяйте монеты по фото", description: "Загрузите четкое изображение для получения ИИ-рекомендаций по видимым элементам." },
      { title: "Изучайте полезные сведения", description: "Просматривайте возможное происхождение, тип, эпоху, внешний вид и историю монеты." },
      { title: "Организуйте находки", description: "Возвращайтесь к истории сканирования и коллекциям, узнавая больше о монетах со всего мира." },
    ],
  },
  howTo: {
    title: "Как работает AI Coin Identifier",
    description: "Хотите определить монету по фотографии? Coinora проведет вас через три простых шага.",
    stepLabel: "Шаг",
    steps: [
      { title: "Сфотографируйте", text: "Сделайте или загрузите четкое фото лицевой стороны монеты." },
      { title: "Проанализируйте", text: "ИИ проверит видимые рисунки, надписи, форму и цвет." },
      { title: "Изучите", text: "Просмотрите возможные совпадения, сведения и примерную оценку." },
    ],
  },
  discovery: {
    title: "Открытие монет с помощью ИИ",
    description: "Находите редкие, исторические и современные монеты благодаря умной ИИ-классификации.",
    largeImageAlt: "Руки держат золотые монеты",
    smallImageAlts: ["Крупный план исторической монеты", "Подробный вид коллекционной монеты", "Редкая монета для определения", "Мировая монета для изучения"],
  },
  about: {
    title: "О нас",
    intro: "Помогаем любопытным людям раскрывать историю каждой монеты.",
    imageAlt: "Старинные золотые монеты на деревянной коробке",
    eyebrow: "Наша миссия",
    heading: "У каждой монеты есть история.",
    headingSecondLine: "Мы помогли вам раскрыть ее.",
    paragraph: "AI Coin Identifier делает изучение монет доступнее. От первой находки до растущей коллекции узнавайте историю и детали монет.",
    highlight: "Создано для любопытства. Разработано для коллекционеров.",
    closing: "Определяйте по фото, узнавайте о находках и продолжайте исследовать одну монету за другой.",
  },
  reviews: {
    title: "Отзывы об AI Coin Identifier",
    description: "Нам доверяют коллекционеры по всему миру. Узнайте, как ИИ помогает определять монеты быстрее.",
    items: [
      { name: "Sarah Johnson", text: "«Потрясающее приложение! Определять старые монеты стало проще простого.»" },
      { name: "Michael Smith", text: "«Мне нравится узнавать историю каждой монеты!»" },
      { name: "Emily Brown", text: "«Коллекционирование монет стало интереснее и увлекательнее.»" },
    ],
  },
  faq: {
    title: "Частые вопросы об AI Coin Identifier",
    description: "Практические ответы об определении монет, качественных фотографиях и понимании результатов.",
    imageAlt: "Монеты рядом с пузырями вопросов и ответов",
    items: [
      { question: "Что такое AI Coin Identifier?", answer: "AI Coin Identifier анализирует фото монеты и использует видимые особенности для предложения возможных совпадений и полезных сведений." },
      { question: "Как определить монету по фотографии?", answer: "Положите монету на ровную поверхность при хорошем освещении, держите камеру неподвижно и сделайте четкое фото. Загрузите изображение в Coinora для анализа." },
      { question: "Может ли Coinora определять старые, редкие или иностранные монеты?", answer: "Coinora анализирует старые, редкие, современные и мировые монеты. Результаты зависят от качества фото. Ценные монеты дополнительно проверяет нумизмат." },
      { question: "Показывает ли AI Coin Identifier стоимость монеты?", answer: "Coinora может предоставить доступную примерную информацию, но это не профессиональная оценка. Стоимость зависит от подлинности, состояния, редкости, спроса и рынка." },
      { question: "Каким должно быть хорошее фото монеты?", answer: "Используйте ровный свет, избегайте бликов и теней, сфокусируйте всю монету и по возможности снимите обе стороны." },
    ],
  },
  contact: {
    title: "Свяжитесь с нами",
    description: "Отправьте вопрос, и наша команда ответит вам как можно скорее.",
    location: "Фейсалабад, Пакистан",
    imageAlt: "Сканирование монеты",
    successTitle: "Сообщение успешно отправлено!",
    successText: "Спасибо за обращение. Мы получили ваше сообщение и скоро ответим.",
    fields: { firstName: "Имя", lastName: "Фамилия", email: "Электронная почта", phone: "Номер телефона", subject: "Тема", message: "Сообщение" },
    securityTitle: "Проверка безопасности",
    newCode: "Новый код",
    newCodeAria: "Получить новый код безопасности",
    captchaAlt: "Код безопасности из пяти символов",
    captchaLoading: "Загрузка проверки безопасности...",
    captchaUnavailable: "Проверка безопасности недоступна",
    captchaLabel: "Введите показанные символы",
    sending: "Отправка...",
    send: "Отправить сообщение",
    loadingForm: "Загрузка формы",
    errors: { captcha: "Не удалось загрузить проверку безопасности. Повторите попытку.", submit: "Не удалось отправить сообщение. Повторите попытку позже." },
  },
  shell: {
    nav: { home: "Главная", apps: "Приложение", about: "О нас", discover: "Открытия", blog: "Блог", contact: "Связаться", getApp: "Скачать приложение", toggle: "Открыть или закрыть меню", homepage: "Перейти на главную", logoAlt: "Логотип AI Coin Identifier" },
    footer: { title: "Скачайте приложение AI Coin Identifier", description: "Для коллекционеров: определяйте, изучайте и узнавайте о монетах везде с помощью ИИ.", privacy: "Политика конфиденциальности", terms: "Условия использования", contact: "Связаться", copyright: "© 2026 AI Coin Identifier. Разработано с заботой Devsrank Pvt. Ltd. Все права защищены." },
  },
};

const chineseContent = {
  locale: "cn",
  language: "zh-CN",
  openGraphLocale: "zh_CN",
  currency: "CNY",
  appStoreUrl: appStores.cn,
  metadata: {
    title: "AI Coin Identifier —— 探索每枚硬币背后的故事 | Coinora",
    description:
      "使用 Coinora 的 AI Coin Identifier，通过照片识别古老、稀有和现代硬币，查看实用信息并整理您的发现。",
    socialImageAlt: "Coinora AI Coin Identifier 应用截图",
  },
  hero: {
    title: "AI Coin Identifier：探索每枚硬币背后的故事",
    description: "AI Coin Identifier 可通过照片识别硬币，查看实用信息，并了解古老、稀有和现代硬币。",
    cta: "下载 AI Coin Identifier",
    imageAlt: "使用 AI Coin Identifier 识别硬币",
  },
  definition: {
    eyebrow: "AI 硬币识别应用",
    title: "什么是 AI Coin Identifier？",
    paragraphs: [
      "AI Coin Identifier 会分析硬币照片，并根据符号、肖像、文字、形状和颜色等可见细节，提供可能的匹配结果。",
      "Coinora 将您的手机变成 AI 硬币扫描器，为收藏者、新手和好奇的发现者提供一个简单的研究起点。",
    ],
    ctaHeading: "使用 Coinora 识别您的下一枚硬币",
    cta: "免费下载 iPhone 版",
    price: "可在 App Store 免费下载，也提供可选的应用内购买。",
    imageAlt: "展示硬币识别功能的 AI Coin Identifier 应用截图",
  },
  features: {
    title: "AI Coin Identifier 功能与优势",
    description: "通过专为简单研究和收藏学习设计的 AI 硬币扫描器，从照片走向更深入的发现。",
    items: [
      { title: "通过照片识别硬币", description: "上传清晰图片，依据可见设计细节获得 AI 辅助的识别建议。" },
      { title: "查看实用硬币信息", description: "在同一位置查看可能的来源、类型、年代、外观和历史信息。" },
      { title: "整理您的发现", description: "了解世界各地硬币时，随时查看扫描历史和收藏功能。" },
    ],
  },
  howTo: {
    title: "AI Coin Identifier 的工作方式",
    description: "想知道如何通过照片识别硬币？Coinora 将引导您完成三个清晰步骤。",
    stepLabel: "步骤",
    steps: [
      { title: "拍摄", text: "拍摄或上传硬币正面的清晰照片。" },
      { title: "分析", text: "AI 会检查可见图案、文字、形状和颜色。" },
      { title: "探索", text: "查看可能的匹配结果、硬币详情和估计信息。" },
    ],
  },
  discovery: {
    title: "AI 智能硬币发现",
    description: "通过智能 AI 分类发现稀有、历史和现代硬币。搜索、扫描和学习变得轻松。",
    largeImageAlt: "双手捧着金币",
    smallImageAlts: ["历史硬币特写", "收藏硬币细节", "用于识别的稀有硬币", "用于探索的世界硬币"],
  },
  about: {
    title: "关于我们",
    intro: "帮助好奇的人探索每枚硬币背后的故事。",
    imageAlt: "木盒上的旧金币",
    eyebrow: "我们的使命",
    heading: "每枚硬币都有故事。",
    headingSecondLine: "我们帮您揭开它。",
    paragraph: "AI Coin Identifier 让更多人能够探索硬币。从您的第一次发现到不断扩大的收藏，了解手中硬币的历史和细节。",
    highlight: "为好奇而打造，为收藏者而设计。",
    closing: "通过照片识别，了解发现，并一枚一枚继续探索。",
  },
  reviews: {
    title: "AI Coin Identifier 用户评价",
    description: "受到世界各地收藏者和爱好者的信赖，了解用户如何借助 AI 更快识别硬币。",
    items: [
      { name: "Sarah Johnson", text: "“太棒了！识别旧硬币从未如此简单。”" },
      { name: "Michael Smith", text: "“我喜欢探索每枚硬币背后的历史！”" },
      { name: "Emily Brown", text: "“它让收藏硬币变得更有趣。”" },
    ],
  },
  faq: {
    title: "AI Coin Identifier 常见问题",
    description: "了解如何使用 AI 硬币识别应用、拍摄更好的照片，以及理解识别结果。",
    imageAlt: "硬币旁的问答气泡",
    items: [
      { question: "什么是 AI Coin Identifier？", answer: "AI Coin Identifier 会分析硬币照片，并使用可见特征提供可能的匹配和实用详情。" },
      { question: "如何通过照片识别硬币？", answer: "将硬币放在光线充足的纯色表面上，保持相机稳定并拍清设计。上传图片后，Coinora 会分析可见细节。" },
      { question: "Coinora 能识别古老、稀有或外国硬币吗？", answer: "Coinora 可以分析古老、稀有、现代和世界各地的硬币。结果取决于图片质量和可见细节；珍贵硬币应由专业钱币鉴定人士复核。" },
      { question: "AI Coin Identifier 会显示硬币价值吗？", answer: "Coinora 可提供可用的估计信息，但不能替代专业鉴定。硬币的实际价值取决于真实性、品相、稀有度、需求和市场活动。" },
      { question: "识别硬币的好照片有什么特点？", answer: "使用均匀光线，避免反光和阴影，使整枚硬币清晰，并尽量拍摄正反两面。" },
    ],
  },
  contact: {
    title: "联系我们",
    description: "发送您的问题，我们的团队会尽快回复。",
    location: "费萨拉巴德，巴基斯坦",
    imageAlt: "正在扫描的硬币",
    successTitle: "消息发送成功！",
    successText: "感谢您的联系。我们已收到您的消息，并会尽快回复。",
    fields: { firstName: "名字", lastName: "姓氏", email: "电子邮箱", phone: "电话号码", subject: "主题", message: "留言" },
    securityTitle: "安全验证",
    newCode: "新验证码",
    newCodeAria: "获取新的安全验证码",
    captchaAlt: "包含五个字符的安全验证码",
    captchaLoading: "正在加载安全验证...",
    captchaUnavailable: "安全验证不可用",
    captchaLabel: "输入所示字符",
    sending: "发送中...",
    send: "发送消息",
    loadingForm: "正在加载联系表单",
    errors: { captcha: "无法加载安全验证，请重试。", submit: "无法发送消息，请稍后再试。" },
  },
  shell: {
    nav: { home: "首页", apps: "应用", about: "关于我们", discover: "发现", blog: "博客", contact: "联系我们", getApp: "下载应用", toggle: "打开或关闭菜单", homepage: "返回首页", logoAlt: "AI Coin Identifier 标志" },
    footer: { title: "下载 AI Coin Identifier 应用", description: "专为收藏者打造：随时识别、探索和了解硬币。借助智能 AI 工具发现硬币历史和详情。", privacy: "隐私政策", terms: "条款与条件", contact: "联系我们", copyright: "© 2026 AI Coin Identifier。由 Devsrank Pvt. Ltd. 精心打造。保留所有权利。" },
  },
};

const brazilianContent = {
  locale: "br",
  language: "pt-BR",
  openGraphLocale: "pt_BR",
  currency: "BRL",
  appStoreUrl: appStores.br,
  metadata: {
    title: "AI Coin Identifier – Descubra a História de Cada Moeda | Coinora",
    description:
      "Use o AI Coin Identifier da Coinora para identificar moedas antigas, raras e modernas por foto, explorar informações úteis e organizar suas descobertas.",
    socialImageAlt: "Telas do aplicativo Coinora AI Coin Identifier",
  },
  hero: {
    title: "AI Coin Identifier: Descubra a História por Trás de Cada Moeda",
    description: "O AI Coin Identifier ajuda você a identificar moedas por foto, explorar detalhes úteis e aprender mais sobre moedas antigas, raras e modernas.",
    cta: "Baixar AI Coin Identifier",
    imageAlt: "Identifique moedas com AI Coin Identifier",
  },
  definition: {
    eyebrow: "Aplicativo de identificação de moedas com IA",
    title: "O Que É um AI Coin Identifier?",
    paragraphs: [
      "Um AI Coin Identifier é um aplicativo que analisa uma foto de moeda e usa detalhes visíveis — como símbolos, retratos, letras, formato e cor — para sugerir possíveis correspondências.",
      "A Coinora transforma seu celular em um scanner de moedas com IA, oferecendo aos colecionadores, iniciantes e curiosos um início simples para pesquisar uma moeda.",
    ],
    ctaHeading: "Identifique sua próxima moeda com a Coinora",
    cta: "Baixar para iPhone",
    price: "Download gratuito na App Store. Compras opcionais dentro do aplicativo estão disponíveis.",
    imageAlt: "Telas do aplicativo AI Coin Identifier mostrando recursos de identificação",
  },
  features: {
    title: "Recursos e Benefícios do AI Coin Identifier",
    description: "Passe de uma foto de moeda para uma descoberta mais informada com um scanner de moedas com IA.",
    items: [
      { title: "Identifique Moedas por Foto", description: "Use uma imagem nítida para receber sugestões de identificação baseadas em detalhes visíveis." },
      { title: "Explore Detalhes Úteis", description: "Veja informações sobre possível origem, tipo, época, aparência e história da moeda." },
      { title: "Organize suas Descobertas", description: "Consulte o histórico de pesquisas e recursos de coleção enquanto aprende sobre moedas do mundo inteiro." },
    ],
  },
  howTo: {
    title: "Como Funciona o AI Coin Identifier",
    description: "Quer saber como identificar uma moeda por foto? A Coinora guia você em três etapas.",
    stepLabel: "Etapa",
    steps: [
      { title: "Fotografe", text: "Tire ou envie uma foto nítida da frente da moeda." },
      { title: "Analise", text: "A IA verifica desenhos, textos, formato e cor visíveis." },
      { title: "Explore", text: "Veja possíveis correspondências, detalhes e informações estimadas." },
    ],
  },
  discovery: {
    title: "Descoberta de Moedas com IA",
    description: "Descubra moedas raras, históricas e modernas com categorização inteligente por IA.",
    largeImageAlt: "Mãos segurando moedas de ouro",
    smallImageAlts: ["Close de uma moeda histórica", "Visão detalhada de uma moeda de coleção", "Moeda rara exibida para identificação", "Moeda mundial exibida para descoberta"],
  },
  about: {
    title: "Sobre Nós",
    intro: "Ajudando pessoas curiosas a descobrir a história por trás de cada moeda.",
    imageAlt: "Moedas antigas de ouro em uma caixa de madeira",
    eyebrow: "Nossa Missão",
    heading: "Cada moeda tem uma história.",
    headingSecondLine: "Nós ajudamos você a descobri-la.",
    paragraph: "O AI Coin Identifier aproxima a descoberta de moedas de todos. Da primeira descoberta a uma coleção crescente, explore a história e os detalhes das moedas.",
    highlight: "Feito para a curiosidade. Projetado para colecionadores.",
    closing: "Identifique por foto, aprenda sobre suas descobertas e continue explorando, uma moeda por vez.",
  },
  reviews: {
    title: "Avaliações do AI Coin Identifier",
    description: "Confiado por colecionadores e entusiastas do mundo todo. Veja como os usuários identificam moedas mais rápido com IA.",
    items: [
      { name: "Sarah Johnson", text: "“Aplicativo incrível! Identificar moedas antigas nunca foi tão fácil.”" },
      { name: "Michael Smith", text: "“Adoro descobrir a história por trás de cada moeda!”" },
      { name: "Emily Brown", text: "“Torna a coleção de moedas mais emocionante e divertida.”" },
    ],
  },
  faq: {
    title: "Perguntas Frequentes sobre AI Coin Identifier",
    description: "Respostas práticas sobre usar o aplicativo, tirar melhores fotos e entender os resultados.",
    imageAlt: "Moedas ao lado de balões de perguntas e respostas",
    items: [
      { question: "O que é um AI Coin Identifier?", answer: "Um AI Coin Identifier analisa uma foto de moeda e usa características visíveis para sugerir possíveis correspondências e informações úteis." },
      { question: "Como identificar uma moeda por foto?", answer: "Coloque a moeda em uma superfície neutra com boa luz, mantenha a câmera firme e capture o desenho claramente. Envie a imagem para a Coinora analisar os detalhes." },
      { question: "A Coinora identifica moedas antigas, raras ou estrangeiras?", answer: "A Coinora pode analisar moedas antigas, raras, modernas e internacionais. Os resultados dependem da qualidade da imagem e de detalhes visíveis; peças valiosas devem ser revisadas por um numismata." },
      { question: "O AI Coin Identifier mostra o valor da moeda?", answer: "A Coinora pode fornecer estimativas disponíveis, mas isso não é uma avaliação profissional. O valor real depende de autenticidade, estado, raridade, demanda e mercado." },
      { question: "Como tirar uma boa foto para identificação?", answer: "Use luz uniforme, evite brilho e sombras, mantenha toda a moeda em foco e fotografe os dois lados quando possível." },
    ],
  },
  contact: {
    title: "Entre em Contato",
    description: "Envie sua pergunta e nossa equipe responderá o mais rápido possível.",
    location: "Faisalabad, Paquistão",
    imageAlt: "Moeda sendo escaneada",
    successTitle: "Mensagem enviada com sucesso!",
    successText: "Obrigado pelo contato. Recebemos sua mensagem e responderemos em breve.",
    fields: { firstName: "Nome", lastName: "Sobrenome", email: "E-mail", phone: "Telefone", subject: "Assunto", message: "Mensagem" },
    securityTitle: "Verificação de segurança",
    newCode: "Novo código",
    newCodeAria: "Obter um novo código de segurança",
    captchaAlt: "Código de segurança com cinco caracteres",
    captchaLoading: "Carregando verificação...",
    captchaUnavailable: "Verificação indisponível",
    captchaLabel: "Digite os caracteres exibidos",
    sending: "Enviando...",
    send: "Enviar mensagem",
    loadingForm: "Carregando formulário",
    errors: { captcha: "Não foi possível carregar a verificação. Tente novamente.", submit: "Não foi possível enviar sua mensagem. Tente novamente em instantes." },
  },
  shell: {
    nav: { home: "Início", apps: "Aplicativo", about: "Sobre Nós", discover: "Descobrir", blog: "Blog", contact: "Contato", getApp: "Baixar App", toggle: "Abrir ou fechar menu", homepage: "Ir para o início", logoAlt: "Logo do AI Coin Identifier" },
    footer: { title: "Baixe o aplicativo AI Coin Identifier", description: "Ideal para colecionadores: identifique, explore e conheça moedas em qualquer lugar com ferramentas de IA.", privacy: "Política de Privacidade", terms: "Termos e Condições", contact: "Contato", copyright: "© 2026 AI Coin Identifier. Desenvolvido com cuidado pela Devsrank Pvt. Ltd. Todos os direitos reservados." },
  },
};

const japaneseContent = {
  locale: "jp",
  language: "ja-JP",
  openGraphLocale: "ja_JP",
  currency: "JPY",
  appStoreUrl: appStores.jp,
  metadata: {
    title: "AI Coin Identifier ― コインの物語を発見 | Coinora",
    description: "CoinoraのAI Coin Identifierで、写真から古いコイン、希少コイン、現代のコインを識別し、詳しい情報を調べて発見を整理できます。",
    socialImageAlt: "Coinora AI Coin Identifier アプリの画面",
  },
  hero: {
    title: "AI Coin Identifier：すべてのコインの物語を発見",
    description: "AI Coin Identifierは写真からコインを識別し、有用な情報を調べ、古いコイン、希少コイン、現代のコインについて詳しく学ぶのに役立ちます。",
    cta: "AI Coin Identifierをダウンロード",
    imageAlt: "AI Coin Identifierでコインを識別",
  },
  definition: {
    eyebrow: "AIコイン識別アプリ",
    title: "AI Coin Identifierとは？",
    paragraphs: [
      "AI Coin Identifierはコインの写真を解析し、シンボル、肖像、文字、形、色などの見える特徴を使って、可能性のある一致を提案するアプリです。",
      "CoinoraはスマートフォンをAIコインスキャナーに変え、コレクター、初心者、好奇心のある人が膨大な資料を手動で調べずにコインを調査できます。",
    ],
    ctaHeading: "Coinoraで次のコインを識別",
    cta: "iPhone版をダウンロード",
    price: "App Storeから無料でダウンロードできます。任意のアプリ内課金が利用できます。",
    imageAlt: "コイン識別機能を示すAI Coin Identifierアプリの画面",
  },
  features: {
    title: "AI Coin Identifierの機能と利点",
    description: "コインの写真から、シンプルな調査とコレクション学習のためのAIスキャナーでより詳しい発見へ進めます。",
    items: [
      { title: "写真からコインを識別", description: "鮮明な画像から、見えるデザイン情報に基づくAI識別候補を取得できます。" },
      { title: "有用なコイン情報を調べる", description: "原産地、種類、年代、外観、歴史などの情報を一か所で確認できます。" },
      { title: "発見を整理", description: "世界のコインを学びながら、スキャン履歴やコレクション機能を確認できます。" },
    ],
  },
  howTo: {
    title: "AI Coin Identifierの使い方",
    description: "写真からコインを識別する方法をお探しですか？Coinoraは3つのステップで案内します。",
    stepLabel: "ステップ",
    steps: [
      { title: "撮影", text: "コインの表面を鮮明に撮影するかアップロードします。" },
      { title: "解析", text: "AIが見えるデザイン、文字、形、色を確認します。" },
      { title: "探索", text: "候補、コイン情報、推定情報を確認します。" },
    ],
  },
  discovery: {
    title: "AIによるコイン発見",
    description: "スマートなAI分類で希少、歴史的、現代のコインを発見します。",
    largeImageAlt: "金貨を持つ手",
    smallImageAlts: ["歴史的なコインのアップ", "収集用コインの詳細", "識別用の希少コイン", "発見用の世界のコイン"],
  },
  about: {
    title: "会社概要",
    intro: "好奇心を持つ人々がコインの物語を発見できるよう支援します。",
    imageAlt: "木箱に置かれた古い金貨",
    eyebrow: "私たちの使命",
    heading: "すべてのコインには物語がある。",
    headingSecondLine: "その物語を明らかにします。",
    paragraph: "AI Coin Identifierは、コイン発見をより身近にします。最初の発見から成長するコレクションまで、手元のコインの歴史や詳細を調べられます。",
    highlight: "好奇心のために。コレクターのために。",
    closing: "写真で識別し、発見を学び、一枚ずつ探索を続けましょう。",
  },
  reviews: {
    title: "AI Coin Identifierのユーザーレビュー",
    description: "世界中のコレクターや愛好家に信頼されています。AIでコインをより速く識別する方法をご覧ください。",
    items: [
      { name: "Sarah Johnson", text: "「素晴らしいアプリです！古いコインの識別が今までより簡単になりました。」" },
      { name: "Michael Smith", text: "「すべてのコインの歴史を発見するのが大好きです！」" },
      { name: "Emily Brown", text: "「コイン収集がより楽しく、魅力的になります。」" },
    ],
  },
  faq: {
    title: "AI Coin Identifierよくある質問",
    description: "アプリの使い方、良い写真の撮り方、結果の理解について実用的な回答を掲載しています。",
    imageAlt: "質問と回答の吹き出しの横にあるコイン",
    items: [
      { question: "AI Coin Identifierとは？", answer: "AI Coin Identifierはコイン写真を分析し、見える特徴から可能性のある一致と有用な情報を提案します。" },
      { question: "写真からコインを識別するには？", answer: "明るい場所でコインを無地の表面に置き、カメラを安定させてデザインを鮮明に撮影してください。Coinoraにアップロードして見える詳細を分析します。" },
      { question: "Coinoraは古い・希少・外国のコインを識別できますか？", answer: "Coinoraは古い、希少、現代、世界のコインを分析できます。結果は画質と見える詳細に左右されます。貴重なコインは専門家に確認してください。" },
      { question: "AI Coin Identifierはコインの価値を表示しますか？", answer: "Coinoraは利用可能な推定情報を提供できますが、専門鑑定ではありません。実際の価値は真正性、状態、希少性、需要、市場動向によって変わります。" },
      { question: "コイン識別に適した写真とは？", answer: "均一な照明を使い、反射や影を避け、コイン全体をピントに合わせ、可能なら両面を撮影してください。" },
    ],
  },
  contact: {
    title: "お問い合わせ",
    description: "ご質問をお送りください。チームができるだけ早くご連絡します。",
    location: "パキスタン、ファイサラーバード",
    imageAlt: "スキャン中のコイン",
    successTitle: "メッセージを送信しました！",
    successText: "お問い合わせありがとうございます。メッセージを受け付けました。まもなくご連絡します。",
    fields: { firstName: "名", lastName: "姓", email: "メール", phone: "電話番号", subject: "件名", message: "メッセージ" },
    securityTitle: "セキュリティ確認",
    newCode: "新しいコード",
    newCodeAria: "新しいセキュリティコードを取得",
    captchaAlt: "5文字のセキュリティコード",
    captchaLoading: "セキュリティ確認を読み込み中...",
    captchaUnavailable: "セキュリティ確認を利用できません",
    captchaLabel: "表示された文字を入力",
    sending: "送信中...",
    send: "メッセージを送信",
    loadingForm: "お問い合わせフォームを読み込み中",
    errors: { captcha: "セキュリティ確認を読み込めませんでした。もう一度お試しください。", submit: "メッセージを送信できませんでした。少ししてから再度お試しください。" },
  },
  shell: {
    nav: { home: "ホーム", apps: "アプリ", about: "会社概要", discover: "発見", blog: "ブログ", contact: "お問い合わせ", getApp: "アプリを取得", toggle: "メニューを開閉", homepage: "ホームへ移動", logoAlt: "AI Coin Identifierロゴ" },
    footer: { title: "AI Coin Identifierアプリをダウンロード", description: "コレクターに最適。スマートAIでコインの識別、探索、学習をどこでも行えます。", privacy: "プライバシーポリシー", terms: "利用規約", contact: "お問い合わせ", copyright: "© 2026 AI Coin Identifier. Devsrank Pvt. Ltd. が丁寧に開発。全著作権所有。" },
  },
};

const mexicanContent = {
  locale: "mx",
  language: "es-MX",
  openGraphLocale: "es_MX",
  currency: "MXN",
  appStoreUrl: appStores.mx,
  metadata: {
    title: "AI Coin Identifier – Descubre la Historia de Cada Moneda | Coinora",
    description: "Usa el AI Coin Identifier de Coinora para identificar monedas antiguas, raras y modernas desde una foto, explorar datos útiles y organizar tus hallazgos.",
    socialImageAlt: "Pantallas de la aplicación Coinora AI Coin Identifier",
  },
  hero: {
    title: "AI Coin Identifier: Descubre la Historia detrás de Cada Moneda",
    description: "AI Coin Identifier te ayuda a identificar monedas desde una foto, explorar detalles útiles y conocer más sobre monedas antiguas, raras y modernas.",
    cta: "Descargar AI Coin Identifier",
    imageAlt: "Identifica monedas con AI Coin Identifier",
  },
  definition: {
    eyebrow: "Aplicación de identificación de monedas con IA",
    title: "¿Qué es un AI Coin Identifier?",
    paragraphs: [
      "Un AI Coin Identifier es una aplicación que analiza una foto de moneda y usa detalles visibles —símbolos, retratos, letras, forma y color— para sugerir posibles coincidencias.",
      "Coinora convierte tu teléfono en un escáner de monedas con IA, ofreciendo a coleccionistas, principiantes y curiosos un punto sencillo para investigar una moneda.",
    ],
    ctaHeading: "Identifica tu próxima moneda con Coinora",
    cta: "Descargar para iPhone",
    price: "Descarga gratis en la App Store. Hay compras opcionales dentro de la aplicación.",
    imageAlt: "Pantallas de la aplicación AI Coin Identifier con funciones de identificación",
  },
  features: {
    title: "Funciones y Beneficios de AI Coin Identifier",
    description: "Pasa de una foto de moneda a un descubrimiento mejor informado con un escáner de monedas con IA.",
    items: [
      { title: "Identifica monedas desde una foto", description: "Usa una imagen nítida para recibir sugerencias de identificación según los detalles visibles." },
      { title: "Explora detalles útiles", description: "Consulta información sobre origen, tipo, época, apariencia e historia posibles." },
      { title: "Organiza tus descubrimientos", description: "Revisa el historial y las funciones de colección mientras conoces monedas de todo el mundo." },
    ],
  },
  howTo: {
    title: "Cómo funciona AI Coin Identifier",
    description: "¿Quieres saber cómo identificar una moneda desde una foto? Coinora te guía en tres pasos.",
    stepLabel: "Paso",
    steps: [
      { title: "Fotografía", text: "Toma o sube una foto clara del anverso de tu moneda." },
      { title: "Analiza", text: "La IA revisa diseños, texto, forma y color visibles." },
      { title: "Explora", text: "Revisa posibles coincidencias, detalles e información estimada." },
    ],
  },
  discovery: {
    title: "Descubrimiento de monedas con IA",
    description: "Descubre monedas raras, históricas y modernas con clasificación inteligente por IA.",
    largeImageAlt: "Manos sosteniendo monedas de oro",
    smallImageAlts: ["Primer plano de una moneda histórica", "Vista detallada de una moneda coleccionable", "Moneda rara mostrada para identificación", "Moneda mundial mostrada para descubrimiento"],
  },
  about: {
    title: "Acerca de Nosotros",
    intro: "Ayudamos a las personas curiosas a descubrir la historia detrás de cada moneda.",
    imageAlt: "Monedas antiguas de oro sobre una caja de madera",
    eyebrow: "Nuestra Misión",
    heading: "Cada moneda tiene una historia.",
    headingSecondLine: "Te ayudamos a descubrirla.",
    paragraph: "AI Coin Identifier acerca el descubrimiento de monedas a todos. Desde tu primer hallazgo hasta una colección creciente, descubre la historia y los detalles.",
    highlight: "Creado para la curiosidad. Diseñado para coleccionistas.",
    closing: "Identifica con una foto, aprende sobre tus hallazgos y sigue explorando una moneda a la vez.",
  },
  reviews: {
    title: "Opiniones de AI Coin Identifier",
    description: "Confiado por coleccionistas y aficionados de todo el mundo. Mira cómo los usuarios identifican monedas más rápido con IA.",
    items: [
      { name: "Sarah Johnson", text: "“¡Una aplicación increíble! Identificar monedas antiguas nunca había sido tan fácil.”" },
      { name: "Michael Smith", text: "“¡Me encanta descubrir la historia detrás de cada moneda!”" },
      { name: "Emily Brown", text: "“Hace que coleccionar monedas sea más emocionante y divertido.”" },
    ],
  },
  faq: {
    title: "Preguntas frecuentes sobre AI Coin Identifier",
    description: "Respuestas prácticas sobre cómo usar la aplicación, tomar mejores fotos y entender los resultados.",
    imageAlt: "Monedas junto a burbujas de preguntas y respuestas",
    items: [
      { question: "¿Qué es un AI Coin Identifier?", answer: "Es una herramienta que analiza una foto de moneda y usa características visibles para sugerir posibles coincidencias y detalles útiles." },
      { question: "¿Cómo identifico una moneda desde una foto?", answer: "Coloca la moneda sobre una superficie neutra con buena luz, mantén la cámara estable y captura claramente el diseño. Sube la imagen a Coinora para analizar los detalles." },
      { question: "¿Coinora identifica monedas antiguas, raras o extranjeras?", answer: "Coinora puede analizar monedas antiguas, raras, modernas y internacionales. Los resultados dependen de la calidad de imagen. Las piezas valiosas deben revisarse con un experto numismático." },
      { question: "¿El AI Coin Identifier muestra el valor de una moneda?", answer: "Coinora puede mostrar información estimada disponible, pero no sustituye una tasación profesional. El valor depende de autenticidad, estado, rareza, demanda y mercado." },
      { question: "¿Qué hace que una foto sea buena para identificar monedas?", answer: "Usa luz uniforme, evita reflejos y sombras, enfoca toda la moneda y fotografía ambos lados cuando sea posible." },
    ],
  },
  contact: {
    title: "Contáctanos",
    description: "Envía tu pregunta y nuestro equipo te responderá lo antes posible.",
    location: "Faisalabad, Pakistán",
    imageAlt: "Una moneda siendo escaneada",
    successTitle: "¡Mensaje enviado correctamente!",
    successText: "Gracias por comunicarte. Hemos recibido tu mensaje y te responderemos pronto.",
    fields: { firstName: "Nombre", lastName: "Apellido", email: "Correo electrónico", phone: "Teléfono", subject: "Asunto", message: "Mensaje" },
    securityTitle: "Verificación de seguridad",
    newCode: "Nuevo código",
    newCodeAria: "Obtener un nuevo código de seguridad",
    captchaAlt: "Código de seguridad con cinco caracteres",
    captchaLoading: "Cargando verificación...",
    captchaUnavailable: "Verificación no disponible",
    captchaLabel: "Ingresa los caracteres mostrados",
    sending: "Enviando...",
    send: "Enviar mensaje",
    loadingForm: "Cargando formulario",
    errors: { captcha: "No se pudo cargar la verificación. Inténtalo de nuevo.", submit: "No se pudo enviar tu mensaje. Inténtalo nuevamente en un momento." },
  },
  shell: {
    nav: { home: "Inicio", apps: "Aplicación", about: "Nosotros", discover: "Descubre", blog: "Blog", contact: "Contáctanos", getApp: "Obtener la app", toggle: "Abrir o cerrar menú", homepage: "Ir al inicio", logoAlt: "Logo de AI Coin Identifier" },
    footer: { title: "Obtén la aplicación AI Coin Identifier", description: "Ideal para coleccionistas: identifica, explora y aprende sobre monedas en cualquier lugar con herramientas inteligentes de IA.", privacy: "Política de privacidad", terms: "Términos y condiciones", contact: "Contáctanos", copyright: "© 2026 AI Coin Identifier. Creado con cuidado por Devsrank Pvt. Ltd. Todos los derechos reservados." },
  },
};

const vietnameseContent = {
  locale: "vn",
  language: "vi-VN",
  openGraphLocale: "vi_VN",
  currency: "VND",
  appStoreUrl: appStores.vn,
  metadata: {
    title: "AI Coin Identifier – Khám phá câu chuyện mỗi đồng xu | Coinora",
    description:
      "Sử dụng AI Coin Identifier của Coinora để nhận diện đồng xu cổ, hiếm và hiện đại qua ảnh, xem thông tin hữu ích và sắp xếp khám phá của bạn.",
    socialImageAlt: "Ảnh màn hình ứng dụng Coinora AI Coin Identifier",
  },
  hero: {
    title: "AI Coin Identifier: Khám phá câu chuyện sau mỗi đồng xu",
    description: "AI Coin Identifier giúp bạn nhận diện đồng xu qua ảnh, khám phá thông tin hữu ích và tìm hiểu thêm về đồng xu cổ, hiếm và hiện đại.",
    cta: "Tải AI Coin Identifier",
    imageAlt: "Nhận diện đồng xu bằng AI Coin Identifier",
  },
  definition: {
    eyebrow: "Ứng dụng nhận diện đồng xu bằng AI",
    title: "AI Coin Identifier là gì?",
    paragraphs: [
      "AI Coin Identifier là ứng dụng nhận diện đồng xu phân tích ảnh và dùng các chi tiết như biểu tượng, chân dung, chữ khắc, hình dạng và màu sắc để gợi ý kết quả phù hợp.",
      "Coinora biến điện thoại của bạn thành máy quét đồng xu AI, giúp nhà sưu tầm, người mới bắt đầu và người tò mò có một nơi đơn giản để bắt đầu nghiên cứu.",
    ],
    ctaHeading: "Nhận diện đồng xu tiếp theo cùng Coinora",
    cta: "Tải cho iPhone",
    price: "Tải miễn phí trên App Store. Có tùy chọn mua hàng trong ứng dụng.",
    imageAlt: "Ảnh màn hình ứng dụng AI Coin Identifier với tính năng nhận diện",
  },
  features: {
    title: "Tính năng và lợi ích của AI Coin Identifier",
    description: "Chuyển từ ảnh đồng xu sang khám phá chi tiết hơn với máy quét đồng xu AI dành cho nghiên cứu đơn giản.",
    items: [
      { title: "Nhận diện đồng xu qua ảnh", description: "Dùng ảnh rõ nét để nhận gợi ý nhận diện dựa trên các chi tiết thiết kế có thể thấy." },
      { title: "Khám phá thông tin hữu ích", description: "Xem thông tin về nguồn gốc, loại, thời kỳ, hình dạng và lịch sử có thể của đồng xu." },
      { title: "Sắp xếp khám phá", description: "Xem lại lịch sử quét và tính năng bộ sưu tập khi tìm hiểu thêm các đồng xu trên thế giới." },
    ],
  },
  howTo: {
    title: "AI Coin Identifier hoạt động như thế nào",
    description: "Bạn muốn biết cách nhận diện đồng xu qua ảnh? Coinora hướng dẫn bạn qua ba bước.",
    stepLabel: "Bước",
    steps: [
      { title: "Chụp ảnh", text: "Chụp hoặc tải lên ảnh rõ mặt trước của đồng xu." },
      { title: "Phân tích", text: "AI kiểm tra thiết kế, chữ viết, hình dạng và màu sắc có thể nhìn thấy." },
      { title: "Khám phá", text: "Xem các kết quả phù hợp, thông tin đồng xu và dữ liệu ước tính." },
    ],
  },
  discovery: {
    title: "Khám phá đồng xu bằng AI",
    description: "Khám phá đồng xu hiếm, lịch sử và hiện đại với phân loại AI thông minh.",
    largeImageAlt: "Hai tay cầm đồng xu vàng",
    smallImageAlts: ["Cận cảnh đồng xu lịch sử", "Chi tiết đồng xu sưu tầm", "Đồng xu hiếm được hiển thị để nhận diện", "Đồng xu thế giới được hiển thị để khám phá"],
  },
  about: {
    title: "Về chúng tôi",
    intro: "Giúp những người tò mò khám phá câu chuyện sau mỗi đồng xu.",
    imageAlt: "Những đồng xu vàng cổ trên hộp gỗ",
    eyebrow: "Sứ mệnh",
    heading: "Mỗi đồng xu đều có câu chuyện.",
    headingSecondLine: "Chúng tôi giúp bạn khám phá.",
    paragraph: "AI Coin Identifier giúp mọi người khám phá đồng xu dễ dàng hơn. Từ lần phát hiện đầu tiên đến bộ sưu tập lớn dần, hãy tìm hiểu lịch sử và chi tiết.",
    highlight: "Dành cho sự tò mò. Thiết kế cho người sưu tầm.",
    closing: "Nhận diện bằng ảnh, tìm hiểu khám phá của bạn và tiếp tục khám phá từng đồng xu.",
  },
  reviews: {
    title: "Đánh giá về AI Coin Identifier",
    description: "Được tin dùng bởi nhà sưu tầm và người yêu đồng xu trên toàn thế giới.",
    items: [
      { name: "Sarah Johnson", text: "“Ứng dụng tuyệt vời! Nhận diện đồng xu cổ chưa bao giờ dễ đến vậy.”" },
      { name: "Michael Smith", text: "“Tôi thích khám phá lịch sử sau mỗi đồng xu!”" },
      { name: "Emily Brown", text: "“Ứng dụng làm việc sưu tầm đồng xu trở nên thú vị hơn.”" },
    ],
  },
  faq: {
    title: "Câu hỏi thường gặp về AI Coin Identifier",
    description: "Câu trả lời thực tế về ứng dụng nhận diện, chụp ảnh tốt hơn và hiểu kết quả.",
    imageAlt: "Đồng xu cạnh bong bóng câu hỏi và câu trả lời",
    items: [
      { question: "AI Coin Identifier là gì?", answer: "AI Coin Identifier là công cụ phân tích ảnh đồng xu và sử dụng đặc điểm có thể nhìn thấy để gợi ý kết quả phù hợp." },
      { question: "Làm thế nào để nhận diện đồng xu từ ảnh?", answer: "Đặt đồng xu trên nền phẳng trong ánh sáng tốt, giữ máy ảnh ổn định và chụp rõ thiết kế. Tải ảnh lên Coinora để phân tích." },
      { question: "Coinora có nhận diện được đồng xu cổ, hiếm hay nước ngoài?", answer: "Coinora có thể phân tích đồng xu cổ, hiếm, hiện đại và quốc tế. Kết quả phụ thuộc chất lượng ảnh; đồng xu quý nên được chuyên gia kiểm tra." },
      { question: "AI Coin Identifier có hiển thị giá trị đồng xu?", answer: "Coinora có thể cung cấp thông tin ước tính khi có, nhưng không thay thế thẩm định chuyên nghiệp. Giá trị phụ thuộc tính xác thực, tình trạng, độ hiếm và thị trường." },
      { question: "Ảnh nào phù hợp để nhận diện đồng xu?", answer: "Dùng ánh sáng đều, tránh bóng và phản chiếu, lấy nét toàn bộ đồng xu và chụp cả hai mặt nếu có thể." },
    ],
  },
  contact: {
    title: "Liên hệ",
    description: "Gửi câu hỏi cho chúng tôi, đội ngũ sẽ phản hồi sớm nhất có thể.",
    location: "Faisalabad, Pakistan",
    imageAlt: "Đồng xu đang được quét",
    successTitle: "Gửi tin nhắn thành công!",
    successText: "Cảm ơn bạn đã liên hệ. Chúng tôi đã nhận tin nhắn và sẽ phản hồi sớm.",
    fields: { firstName: "Tên", lastName: "Họ", email: "Email", phone: "Số điện thoại", subject: "Chủ đề", message: "Tin nhắn" },
    securityTitle: "Kiểm tra bảo mật",
    newCode: "Mã mới",
    newCodeAria: "Tạo mã bảo mật mới",
    captchaAlt: "Mã bảo mật gồm năm ký tự",
    captchaLoading: "Đang tải kiểm tra bảo mật...",
    captchaUnavailable: "Không thể tải kiểm tra bảo mật",
    captchaLabel: "Nhập các ký tự hiển thị",
    sending: "Đang gửi...",
    send: "Gửi tin nhắn",
    loadingForm: "Đang tải biểu mẫu",
    errors: { captcha: "Không thể tải kiểm tra bảo mật. Vui lòng thử lại.", submit: "Không thể gửi tin nhắn. Vui lòng thử lại sau." },
  },
  shell: {
    nav: { home: "Trang chủ", apps: "Ứng dụng", about: "Về chúng tôi", discover: "Khám phá", blog: "Blog", contact: "Liên hệ", getApp: "Tải ứng dụng", toggle: "Mở hoặc đóng menu", homepage: "Về trang chủ", logoAlt: "Logo AI Coin Identifier" },
    footer: { title: "Tải ứng dụng AI Coin Identifier", description: "Hoàn hảo cho nhà sưu tầm: nhận diện, khám phá và tìm hiểu đồng xu mọi lúc bằng công cụ AI.", privacy: "Chính sách bảo mật", terms: "Điều khoản", contact: "Liên hệ", copyright: "© 2026 AI Coin Identifier. Xây dựng với sự chăm chút bởi Devsrank Pvt. Ltd. Đã đăng ký mọi quyền." },
  },
};

const italianContent = {
  locale: "it",
  language: "it-IT",
  openGraphLocale: "it_IT",
  currency: "EUR",
  appStoreUrl: appStores.it,
  metadata: {
    title: "AI Coin Identifier – Scopri la storia di ogni moneta | Coinora",
    description: "Usa AI Coin Identifier di Coinora per identificare monete antiche, rare e moderne da una foto, scoprire dettagli utili e organizzare le tue scoperte.",
    socialImageAlt: "Schermate dell'app Coinora AI Coin Identifier",
  },
  hero: {
    title: "AI Coin Identifier: Scopri la storia dietro ogni moneta",
    description: "AI Coin Identifier ti aiuta a identificare le monete da una foto, esplorare dettagli utili e conoscere monete antiche, rare e moderne.",
    cta: "Scarica AI Coin Identifier",
    imageAlt: "Identifica monete con AI Coin Identifier",
  },
  definition: {
    eyebrow: "App di identificazione monetaria con IA",
    title: "Cos'è un AI Coin Identifier?",
    paragraphs: [
      "Un AI Coin Identifier analizza una foto della moneta e usa dettagli visibili come simboli, ritratti, iscrizioni, forma e colore per suggerire possibili corrispondenze.",
      "Coinora trasforma il tuo telefono in uno scanner di monete con IA, offrendo ai collezionisti, ai principianti e agli curiosi un punto semplice per iniziare.",
    ],
    ctaHeading: "Identifica la tua prossima moneta con Coinora",
    cta: "Scarica per iPhone",
    price: "Gratis sull'App Store. Sono disponibili acquisti opzionali nell'app.",
    imageAlt: "Schermate dell'app AI Coin Identifier con funzioni di identificazione",
  },
  features: {
    title: "Funzioni e vantaggi di AI Coin Identifier",
    description: "Passa dalla foto della moneta a una scoperta più informata con uno scanner IA progettato per una ricerca semplice.",
    items: [
      { title: "Identifica monete da una foto", description: "Usa un'immagine nitida per ricevere suggerimenti di identificazione basati sui dettagli visibili." },
      { title: "Esplora dettagli utili", description: "Consulta informazioni su origine, tipo, epoca, aspetto e storia possibili della moneta." },
      { title: "Organizza le scoperte", description: "Rivedi la cronologia delle scansioni e le funzioni della collezione mentre impari sulle monete del mondo." },
    ],
  },
  howTo: {
    title: "Come funziona AI Coin Identifier",
    description: "Vuoi sapere come identificare una moneta da una foto? Coinora ti guida in tre passaggi.",
    stepLabel: "Passaggio",
    steps: [
      { title: "Fotografa", text: "Scatta o carica una foto nitida del fronte della moneta." },
      { title: "Analizza", text: "L'IA esamina disegni, testi, forma e colore visibili." },
      { title: "Esplora", text: "Controlla possibili corrispondenze, dettagli e informazioni stimate." },
    ],
  },
  discovery: {
    title: "Scoperta delle monete con IA",
    description: "Scopri monete rare, storiche e moderne con una categorizzazione intelligente.",
    largeImageAlt: "Mani che tengono monete d'oro",
    smallImageAlts: ["Primo piano di una moneta storica", "Vista dettagliata di una moneta da collezione", "Moneta rara mostrata per l'identificazione", "Moneta mondiale mostrata per la scoperta"],
  },
  about: {
    title: "Chi siamo",
    intro: "Aiutiamo le menti curiose a scoprire la storia dietro ogni moneta.",
    imageAlt: "Vecchie monete d'oro su una scatola di legno",
    eyebrow: "La nostra missione",
    heading: "Ogni moneta ha una storia.",
    headingSecondLine: "Ti aiutiamo a scoprirla.",
    paragraph: "AI Coin Identifier rende la scoperta delle monete accessibile a tutti. Dal primo ritrovamento alla crescita della collezione, esplora storia e dettagli.",
    highlight: "Creato per la curiosità. Progettato per i collezionisti.",
    closing: "Identifica con una foto, scopri i tuoi ritrovamenti e continua a esplorare una moneta alla volta.",
  },
  reviews: {
    title: "Recensioni di AI Coin Identifier",
    description: "Scelta da collezionisti e appassionati in tutto il mondo. Scopri come l'IA rende più rapida l'identificazione.",
    items: [
      { name: "Sarah Johnson", text: "“App incredibile! Identificare monete antiche non è mai stato così facile.”" },
      { name: "Michael Smith", text: "“Adoro scoprire la storia dietro ogni moneta!”" },
      { name: "Emily Brown", text: "“Rende la collezione di monete più entusiasmante e divertente.”" },
    ],
  },
  faq: {
    title: "Domande frequenti su AI Coin Identifier",
    description: "Risposte pratiche sull'app, fotografie migliori e interpretazione dei risultati.",
    imageAlt: "Monete accanto a fumetti con domande e risposte",
    items: [
      { question: "Cos'è un AI Coin Identifier?", answer: "È uno strumento che analizza una foto di moneta e usa caratteristiche visibili per suggerire possibili corrispondenze e dettagli utili." },
      { question: "Come identifico una moneta da una foto?", answer: "Posiziona la moneta su una superficie neutra in buona luce, tieni ferma la fotocamera e cattura chiaramente il disegno. Carica l'immagine su Coinora." },
      { question: "Coinora identifica monete antiche, rare o straniere?", answer: "Coinora può analizzare monete antiche, rare, moderne e internazionali. I risultati dipendono dalla qualità dell'immagine; le monete preziose devono essere controllate da un numismatico." },
      { question: "AI Coin Identifier mostra il valore di una moneta?", answer: "Coinora può fornire stime disponibili, ma non sostituisce una perizia professionale. Il valore dipende da autenticità, conservazione, rarità, domanda e mercato." },
      { question: "Qual è una buona foto per identificare una moneta?", answer: "Usa luce uniforme, evita riflessi e ombre, mantieni nitida tutta la moneta e fotografa entrambe le facce quando possibile." },
    ],
  },
  contact: {
    title: "Contattaci",
    description: "Inviaci la tua domanda e il nostro team ti risponderà il prima possibile.",
    location: "Faisalabad, Pakistan",
    imageAlt: "Una moneta viene scansionata",
    successTitle: "Messaggio inviato con successo!",
    successText: "Grazie per averci contattato. Abbiamo ricevuto il tuo messaggio e ti risponderemo presto.",
    fields: { firstName: "Nome", lastName: "Cognome", email: "Email", phone: "Telefono", subject: "Oggetto", message: "Messaggio" },
    securityTitle: "Controllo di sicurezza",
    newCode: "Nuovo codice",
    newCodeAria: "Ottieni un nuovo codice di sicurezza",
    captchaAlt: "Codice di sicurezza con cinque caratteri",
    captchaLoading: "Caricamento controllo di sicurezza...",
    captchaUnavailable: "Controllo di sicurezza non disponibile",
    captchaLabel: "Inserisci i caratteri mostrati",
    sending: "Invio...",
    send: "Invia messaggio",
    loadingForm: "Caricamento modulo",
    errors: { captcha: "Impossibile caricare il controllo di sicurezza. Riprova.", submit: "Impossibile inviare il messaggio. Riprova tra poco." },
  },
  shell: {
    nav: { home: "Home", apps: "App", about: "Chi siamo", discover: "Scopri", blog: "Blog", contact: "Contattaci", getApp: "Scarica app", toggle: "Apri o chiudi il menu", homepage: "Vai alla home", logoAlt: "Logo AI Coin Identifier" },
    footer: { title: "Scarica l'app AI Coin Identifier", description: "Ideale per i collezionisti: identifica, esplora e scopri monete ovunque con strumenti IA.", privacy: "Informativa sulla privacy", terms: "Termini e condizioni", contact: "Contattaci", copyright: "© 2026 AI Coin Identifier. Realizzato con cura da Devsrank Pvt. Ltd. Tutti i diritti riservati." },
  },
};

const saudiContent = {
  locale: "sa",
  language: "ar-SA",
  openGraphLocale: "ar_SA",
  currency: "SAR",
  appStoreUrl: appStores.sa,
  metadata: {
    title: "AI Coin Identifier – اكتشف قصة كل عملة | Coinora",
    description: "استخدم تطبيق Coinora للتعرف على العملات القديمة والنادرة والحديثة من صورة، واكتشف معلومات مفيدة ونظم نتائج البحث.",
    socialImageAlt: "شاشات تطبيق Coinora AI Coin Identifier",
  },
  hero: {
    title: "AI Coin Identifier: اكتشف القصة خلف كل عملة",
    description: "يساعدك AI Coin Identifier على التعرف على العملات من الصور واستكشاف التفاصيل المفيدة ومعرفة المزيد عن العملات القديمة والنادرة والحديثة.",
    cta: "تنزيل AI Coin Identifier",
    imageAlt: "التعرف على العملات باستخدام AI Coin Identifier",
  },
  definition: {
    eyebrow: "تطبيق تعريف العملات بالذكاء الاصطناعي",
    title: "ما هو AI Coin Identifier؟",
    paragraphs: [
      "AI Coin Identifier تطبيق يحلل صورة العملة ويستخدم الرموز والصور والنقوش والشكل واللون المرئية لاقتراح التطابقات المحتملة.",
      "يحوّل Coinora هاتفك إلى ماسح عملات ذكي، ويوفر نقطة بداية سهلة للجوامعين والمبتدئين والمهتمين للبحث عن العملة.",
    ],
    ctaHeading: "عرّف عملتك التالية باستخدام Coinora",
    cta: "تنزيل للايفون",
    price: "يتوفر التنزيل مجانًا من App Store، وتوجد مشتريات اختيارية داخل التطبيق.",
    imageAlt: "شاشات تطبيق AI Coin Identifier تعرض ميزات التعريف",
  },
  features: {
    title: "ميزات وفوائد AI Coin Identifier",
    description: "انتقل من صورة العملة إلى اكتشاف أكثر معلومات عبر ماسح عملات ذكي مصمم للبحث البسيط.",
    items: [
      { title: "تعريف العملات من الصور", description: "استخدم صورة واضحة للحصول على اقتراحات التعريف بناءً على تفاصيل التصميم المرئية." },
      { title: "استكشف معلومات مفيدة", description: "راجع المعلومات المتاحة عن المنشأ والنوع والعصر والمظهر والتاريخ المحتملين." },
      { title: "نظم اكتشافاتك", description: "ارجع إلى سجل المسح وميزات المجموعة مع التعرف على المزيد من العملات حول العالم." },
    ],
  },
  howTo: {
    title: "كيف يعمل AI Coin Identifier",
    description: "تريد معرفة كيفية التعرف على عملة من صورة؟ يشرح Coinora ذلك في ثلاث خطوات.",
    stepLabel: "خطوة",
    steps: [
      { title: "التصوير", text: "التقط أو ارفع صورة واضحة للوجه الأمامي لعملتك." },
      { title: "التحليل", text: "يراجع الذكاء الاصطناعي التصاميم والنصوص والشكل واللون المرئية." },
      { title: "الاستكشاف", text: "راجع التطابقات والمعلومات والتقديرات المتاحة." },
    ],
  },
  discovery: {
    title: "اكتشاف العملات بالذكاء الاصطناعي",
    description: "اكتشف العملات النادرة والتاريخية والحديثة باستخدام تصنيف ذكي بالذكاء الاصطناعي.",
    largeImageAlt: "أيدي تحمل عملات ذهبية",
    smallImageAlts: ["لقطة قريبة لعملة تاريخية", "عرض تفصيلي لعملة قابلة للجمع", "عملة نادرة للعرض والتعرف", "عملة عالمية للاكتشاف"],
  },
  about: {
    title: "من نحن",
    intro: "نساعد الفضوليين على اكتشاف قصة كل عملة.",
    imageAlt: "عملات ذهبية قديمة فوق صندوق خشبي",
    eyebrow: "مهمتنا",
    heading: "لكل عملة قصة.",
    headingSecondLine: "نساعدك على كشفها.",
    paragraph: "يجعل AI Coin Identifier اكتشاف العملات أقرب للجميع. من أول اكتشاف إلى مجموعة متنامية، استكشف التاريخ والتفاصيل.",
    highlight: "مصمم للفضول. ومخصص لجوامعي العملات.",
    closing: "عرّف بالصورة وتعلم عن اكتشافاتك واستمر في الاستكشاف عملة تلو الأخرى.",
  },
  reviews: {
    title: "آراء مستخدمي AI Coin Identifier",
    description: "موثوق لدى جامعي العملات والمهتمين حول العالم. تعرف كيف يتعرف المستخدمون على العملات أسرع بالذكاء الاصطناعي.",
    items: [
      { name: "Sarah Johnson", text: "«تطبيق رائع! التعرف على العملات القديمة لم يعد بهذه السهولة من قبل.»" },
      { name: "Michael Smith", text: "«أحب اكتشاف التاريخ خلف كل عملة!»" },
      { name: "Emily Brown", text: "«يجعل جمع العملات أكثر إثارة ومتعة.»" },
    ],
  },
  faq: {
    title: "الأسئلة الشائعة عن AI Coin Identifier",
    description: "إجابات عملية حول استخدام التطبيق والتقاط صور أفضل وفهم النتائج.",
    imageAlt: "عملات بجانب فقاعات الأسئلة والأجوبة",
    items: [
      { question: "ما هو AI Coin Identifier؟", answer: "هو تطبيق يحلل صورة العملة ويستخدم الخصائص المرئية لاقتراح تطابقات ممكنة ومعلومات مفيدة." },
      { question: "كيف أعرف عملة من صورة؟", answer: "ضع العملة على سطح صافٍ بإضاءة جيدة وثبت الكاميرا والتقط التصميم بوضوح. ارفع الصورة إلى Coinora لتحليل التفاصيل." },
      { question: "هل يستطيع Coinora التعرف على العملات القديمة والنادرة والأجنبية؟", answer: "يمكن لـ Coinora تحليل العملات القديمة والنادرة والحديثة والعالمية. تعتمد النتائج على جودة الصورة والتفاصيل المرئية، وينبغي مراجعة العملات القيمة لدى خبير." },
      { question: "هل يعرض AI Coin Identifier قيمة العملة؟", answer: "قد يوفر Coinora تقديرات متاحة، لكنه ليس تقييمًا مهنيًا. تعتمد القيمة على الأصالة والحالة والندرة والطلب والسوق." },
      { question: "ما هي الصورة الجيدة لتعريف العملة؟", answer: "استخدم إضاءة متساوية وتجنب الوهج والظلال وحافظ على وضوح العملة كاملة والتقط الوجهين إن أمكن." },
    ],
  },
  contact: {
    title: "تواصل معنا",
    description: "أرسل لنا سؤالك وسيرد عليك فريقنا في أقرب وقت ممكن.",
    location: "فيصل آباد، باكستان",
    imageAlt: "جاري مسح عملة ضوئيًا",
    successTitle: "تم إرسال الرسالة بنجاح!",
    successText: "شكرًا لتواصلك معنا. استلمنا رسالتك وسنرد عليك قريبًا.",
    fields: { firstName: "الاسم الأول", lastName: "اسم العائلة", email: "البريد الإلكتروني", phone: "رقم الهاتف", subject: "الموضوع", message: "الرسالة" },
    securityTitle: "التحقق الأمني",
    newCode: "رمز جديد",
    newCodeAria: "الحصول على رمز أمني جديد",
    captchaAlt: "رمز أمني مكون من خمسة أحرف",
    captchaLoading: "جارٍ تحميل التحقق الأمني...",
    captchaUnavailable: "التحقق الأمني غير متاح",
    captchaLabel: "أدخل الأحرف الظاهرة",
    sending: "جارٍ الإرسال...",
    send: "إرسال الرسالة",
    loadingForm: "جارٍ تحميل نموذج التواصل",
    errors: { captcha: "تعذر تحميل التحقق الأمني. يرجى المحاولة مرة أخرى.", submit: "تعذر إرسال رسالتك. يرجى المحاولة بعد قليل." },
  },
  shell: {
    nav: { home: "الرئيسية", apps: "التطبيق", about: "من نحن", discover: "اكتشف", blog: "مدونة", contact: "اتصل بنا", getApp: "احصل على التطبيق", toggle: "فتح أو إغلاق القائمة", homepage: "الانتقال إلى الرئيسية", logoAlt: "شعار AI Coin Identifier" },
    footer: { title: "احصل على تطبيق AI Coin Identifier", description: "مثالي للجوامعين: تعرف واستكشف وتعلم عن العملات في أي مكان بأدوات ذكاء اصطناعي ذكية.", privacy: "سياسة الخصوصية", terms: "الشروط والأحكام", contact: "اتصل بنا", copyright: "© 2026 AI Coin Identifier. صمم بعناية بواسطة Devsrank Pvt. Ltd. جميع الحقوق محفوظة." },
  },
};

const germanContent = {
  locale: "de",
  language: "de-DE",
  openGraphLocale: "de_DE",
  currency: "EUR",
  appStoreUrl: appStores.de,
  metadata: {
    title: "AI Coin Identifier – Entdecke jede Münzgeschichte | Coinora",
    description:
      "Nutze Coinoras AI Coin Identifier, um alte, seltene und moderne Münzen per Foto zu bestimmen, Details zu entdecken und Funde zu organisieren.",
    socialImageAlt: "App-Ansichten des Coinora AI Coin Identifier",
  },
  hero: {
    title: "AI Coin Identifier: Entdecke die Geschichte hinter jeder Münze",
    description:
      "Der AI Coin Identifier hilft dir, Münzen anhand eines Fotos zu bestimmen, nützliche Details zu entdecken und mehr über alte, seltene und moderne Münzen zu erfahren.",
    cta: "AI Coin Identifier herunterladen",
    imageAlt: "Münzen mit dem AI Coin Identifier bestimmen",
  },
  definition: {
    eyebrow: "App zur KI-Münzerkennung",
    title: "Was ist ein AI Coin Identifier?",
    paragraphs: [
      "Ein AI Coin Identifier ist eine App zur Münzerkennung. Sie analysiert ein Foto und nutzt sichtbare Merkmale wie Symbole, Porträts, Beschriftung, Form und Farbe, um mögliche Treffer und hilfreiche Münzinformationen vorzuschlagen.",
      "Coinora macht dein Smartphone zum KI-Münzscanner und bietet Sammlern, Einsteigern und neugierigen Findern einen einfachen Ausgangspunkt für die Recherche, ohne Hunderte Quellen manuell durchsuchen zu müssen.",
    ],
    ctaHeading: "Bestimme deine nächste Münze mit Coinora",
    cta: "Für iPhone herunterladen",
    price:
      "Kostenlos im App Store erhältlich. Optionale In-App-Käufe sind verfügbar.",
    imageAlt:
      "Ansichten der AI Coin Identifier App mit Funktionen zur Münzerkennung",
  },
  features: {
    title: "Funktionen und Vorteile des AI Coin Identifier",
    description:
      "Vom Münzfoto zur fundierten Entdeckung: ein KI-Münzscanner für einfache Recherche und den Aufbau deiner Sammlung.",
    items: [
      {
        title: "Münzen per Foto bestimmen",
        description:
          "Nutze ein scharfes Bild, um KI-gestützte Vorschläge anhand sichtbarer Gestaltungsmerkmale zu erhalten.",
      },
      {
        title: "Hilfreiche Münzdetails entdecken",
        description:
          "Sieh verfügbare Informationen zu möglicher Herkunft, Typ, Epoche, Aussehen und Geschichte an einem Ort.",
      },
      {
        title: "Entdeckungen organisieren",
        description:
          "Rufe Scanverlauf und Sammlungsfunktionen erneut auf, während du mehr über Münzen aus aller Welt lernst.",
      },
    ],
  },
  howTo: {
    title: "So funktioniert der AI Coin Identifier",
    description:
      "Du möchtest eine Münze per Foto bestimmen? Coinora führt dich in drei klaren Schritten durch den Vorgang.",
    stepLabel: "Schritt",
    steps: [
      {
        title: "Fotografieren",
        text: "Nimm ein klares Foto der Vorderseite deiner Münze auf oder lade es hoch.",
      },
      {
        title: "Analysieren",
        text: "Die KI prüft sichtbare Motive, Texte, Form und Farbe.",
      },
      {
        title: "Entdecken",
        text: "Prüfe mögliche Treffer, Münzdetails und geschätzte Informationen.",
      },
    ],
  },
  discovery: {
    title: "KI-gestützte Münzentdeckung",
    description:
      "Entdecke seltene, historische und moderne Münzen mit intelligenter KI-Kategorisierung. Suchen, scannen und lernen wird damit ganz einfach.",
    largeImageAlt: "Hände halten Goldmünzen",
    smallImageAlts: [
      "Nahaufnahme einer historischen Münze",
      "Detailansicht einer Sammlermünze",
      "Seltene Münze zur Bestimmung",
      "Weltmünze für die digitale Entdeckung",
    ],
  },
  about: {
    title: "Über uns",
    intro: "Wir helfen neugierigen Menschen, die Geschichte jeder Münze zu entdecken.",
    imageAlt: "Alte Goldmünzen auf einer Holzkiste",
    eyebrow: "Unsere Mission",
    heading: "Jede Münze hat eine Geschichte.",
    headingSecondLine: "Wir helfen dir, sie zu entdecken.",
    paragraph:
      "Der AI Coin Identifier macht Münzentdeckung für alle zugänglicher. Vom ersten Fund bis zur wachsenden Sammlung kannst du Geschichte und Details deiner Münzen erkunden.",
    highlight: "Für Neugier entwickelt. Für Sammler gestaltet.",
    closing:
      "Per Foto bestimmen, Neues über deine Funde lernen und Münze für Münze weiterentdecken.",
  },
  reviews: {
    title: "Stimmen zum AI Coin Identifier",
    description:
      "Sammler und Münzbegeisterte weltweit nutzen KI, um Münzen schneller zu bestimmen.",
    items: [
      {
        name: "Sarah Johnson",
        text: "„Großartige App! Alte Münzen zu bestimmen war noch nie so einfach.“",
      },
      {
        name: "Michael Smith",
        text: "„Ich liebe es, die Geschichte hinter jeder Münze zu entdecken!“",
      },
      {
        name: "Emily Brown",
        text: "„So macht das Münzensammeln noch mehr Spaß.“",
      },
    ],
  },
  faq: {
    title: "Häufige Fragen zum AI Coin Identifier",
    description:
      "Praktische Antworten zur KI-Münzerkennung, zu besseren Münzfotos und zum Verständnis der Ergebnisse.",
    imageAlt: "Münzen neben Symbolen für Fragen und Antworten",
    items: [
      {
        question: "Was ist ein AI Coin Identifier?",
        answer:
          "Ein AI Coin Identifier analysiert ein Münzfoto und nutzt sichtbare Merkmale, um mögliche Treffer vorzuschlagen. So kannst du Herkunft, Typ, Epoche, Gestaltung und weitere verfügbare Details recherchieren.",
      },
      {
        question: "Wie bestimme ich eine Münze anhand eines Fotos?",
        answer:
          "Lege die Münze bei gutem Licht auf eine ruhige Oberfläche, halte die Kamera still und fotografiere das Motiv scharf. Lade das Bild in Coinora hoch, damit der KI-Münzscanner sichtbare Details analysieren kann.",
      },
      {
        question: "Kann Coinora alte, seltene oder ausländische Münzen erkennen?",
        answer:
          "Coinora kann Fotos alter, seltener, moderner und internationaler Münzen analysieren. Die Ergebnisse hängen von Bildqualität und sichtbaren Details ab. Wertvolle Münzen sollten zusätzlich von einem Numismatik-Fachmann geprüft werden.",
      },
      {
        question: "Zeigt der AI Coin Identifier den Wert einer Münze?",
        answer:
          "Coinora kann verfügbare Schätzwerte anzeigen, ersetzt aber keine professionelle Bewertung. Der tatsächliche Wert hängt unter anderem von Echtheit, Zustand, Seltenheit, Nachfrage und Marktgeschehen ab.",
      },
      {
        question: "Was macht ein gutes Foto für die Münzerkennung aus?",
        answer:
          "Nutze gleichmäßiges Licht, vermeide Spiegelungen und Schatten, stelle die ganze Münze scharf und fotografiere nach Möglichkeit beide Seiten. Ein nahes, scharfes Bild liefert mehr sichtbare Informationen.",
      },
    ],
  },
  contact: {
    title: "Kontaktiere uns",
    description:
      "Sende uns deine Frage. Unser Team meldet sich so schnell wie möglich bei dir.",
    location: "Faisalabad, Pakistan",
    imageAlt: "Eine Münze wird gescannt",
    successTitle: "Nachricht erfolgreich gesendet!",
    successText:
      "Vielen Dank für deine Nachricht. Wir haben sie erhalten und melden uns bald bei dir.",
    fields: {
      firstName: "Vorname",
      lastName: "Nachname",
      email: "E-Mail",
      phone: "Telefonnummer",
      subject: "Betreff",
      message: "Nachricht",
    },
    securityTitle: "Sicherheitsprüfung",
    newCode: "Neuer Code",
    newCodeAria: "Neuen Sicherheitscode anfordern",
    captchaAlt: "Sicherheitscode mit fünf Zeichen",
    captchaLoading: "Sicherheitsprüfung wird geladen...",
    captchaUnavailable: "Sicherheitsprüfung nicht verfügbar",
    captchaLabel: "Angezeigte Zeichen eingeben",
    sending: "Wird gesendet...",
    send: "Nachricht senden",
    loadingForm: "Kontaktformular wird geladen",
    errors: {
      captcha:
        "Die Sicherheitsprüfung konnte nicht geladen werden. Bitte versuche es erneut.",
      submit:
        "Deine Nachricht konnte nicht gesendet werden. Bitte versuche es gleich noch einmal.",
    },
  },
  shell: {
    nav: {
      home: "Start",
      apps: "App",
      about: "Über uns",
      discover: "Entdecken",
      blog: "Blog",
      contact: "Kontakt",
      getApp: "App herunterladen",
      toggle: "Menü öffnen oder schließen",
      homepage: "Zur Startseite",
      logoAlt: "Logo des AI Coin Identifier",
    },
    footer: {
      title: "Hol dir die AI Coin Identifier App",
      description:
        "Ideal für Sammler: Münzen überall bestimmen, erkunden und besser verstehen. Entdecke Geschichte und Details mit intelligenten KI-Werkzeugen.",
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
      contact: "Kontakt",
      copyright:
        "© 2026 AI Coin Identifier. Mit Sorgfalt entwickelt von Devsrank Pvt. Ltd. Alle Rechte vorbehalten.",
    },
  },
};

const homeContent = {
  us: createEnglishContent("us"),
  uk: createEnglishContent("uk"),
  de: germanContent,
  fr: frenchContent,
  ru: russianContent,
  cn: chineseContent,
  br: brazilianContent,
  jp: japaneseContent,
  mx: mexicanContent,
  vn: vietnameseContent,
  it: italianContent,
  sa: saudiContent,
};

export function isSupportedLocale(locale) {
  return supportedLocales.includes(locale);
}

export function getHomeContent(locale = "us") {
  const resolvedLocale = isSupportedLocale(locale) ? locale : "us";
  const countryMetadata = {
    us: { code: "US", name: "United States", language: "en-US" },
    uk: { code: "GB", name: "United Kingdom", language: "en-GB" },
    de: { code: "DE", name: "Germany", language: "de-DE" },
    fr: { code: "FR", name: "France", language: "fr-FR" },
    ru: { code: "RU", name: "Russia", language: "ru-RU" },
    cn: { code: "CN", name: "China", language: "zh-CN" },
    br: { code: "BR", name: "Brazil", language: "pt-BR" },
    jp: { code: "JP", name: "Japan", language: "ja-JP" },
    mx: { code: "MX", name: "Mexico", language: "es-MX" },
    vn: { code: "VN", name: "Vietnam", language: "vi-VN" },
    it: { code: "IT", name: "Italy", language: "it-IT" },
    sa: { code: "SA", name: "Saudi Arabia", language: "ar-SA" },
  };

  return {
    ...homeContent[resolvedLocale],
    country: countryMetadata[resolvedLocale],
  };
}

export function getLocaleFromPathname(pathname) {
  const segment = pathname.split("/").filter(Boolean)[0];
  return isSupportedLocale(segment) ? segment : "us";
}

export function getLocalizedHomePath(pathname) {
  const segment = pathname.split("/").filter(Boolean)[0];
  return isSupportedLocale(segment) ? `/${segment}` : "/";
}

export const homeFaqs = getHomeContent("us").faq.items;

export const howToSteps = getHomeContent("us").howTo.steps.map((step, index) => ({
  number: index + 1,
  title: step.title,
  text: step.text,
}));

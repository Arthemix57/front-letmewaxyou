// src/i18n.js
import { createI18n } from "vue-i18n";
const messages = {
  en: {
    placeadroite:"place on the right",
    nomettable:"Name and table",
    renvoyerleticket:"Resend the ticket",
    textedefin:"Soft drinks: Hibiscus juice, tamarind, ginger",
    voirlagalerie: "See the gallery",
    programme: "program",
    quisommesnous: "About us",
    partenaires: "partners",
    artistes: "artists",
    tickets: "tickets",
    seconnecter: "login",
    reservations: "reservations",
    landing: {
      date: "december 6, 2025",
      body: "Join us in 2025 for the 5th edition of the Let Me Wax You Gala, the must-attend event for African and Afro-Caribbean women of African descent in France and beyond! \n\nThis year, the theme “Back to the Roots” invites you to celebrate your origins with boldness, elegance, and creativity. Be extravagant, chic, unique: come dressed for the grandest galas, with an African touch that reflects your identity. \n\nExperience an unforgettable evening dedicated to art, gastronomy, textiles, and African heritage in all its splendor. A vibrant, modern event that proudly embraces its roots.",
      count: {
        day: "days",
        hr: "hours",
        mn: "minutes",
        sc: "seconds",
        title1: "Count",
        title2: "Every Second",
        title3: "until the Event",
        before: "The event will begin in",
        after: "Get ready!",
      },
    },
    aboutus: {
      title: "ABOUT US",
      content:
        "LET ME WAX YOU – The Gala Celebrating African Excellence\n\nFounded in Paris in 2016, LET ME WAX YOU is a prestigious gala dedicated to African culture. A true artistic and cultural crossroads, it brings together enthusiasts, professionals, and young talents through a variety of artistic expressions: dance, music, comedy, painting, sculpture, and more.\n\nThe event also stands out for its fashion show, which highlights the richness of traditional fabrics in a festive, inspiring, and resolutely modern atmosphere.\n\nBeyond the artistic stage, LET ME WAX YOU is a space for discovery, sharing, and showcasing Afro-descendant entrepreneurship. 90% of our partners and suppliers come from this community, including the wine, champagne, and whisky brands enjoyed during the evening.\n\nOur mission: to unite, inspire, and uplift. We believe in the power of African youth — in their ability to create, innovate, and make a difference. Each edition also supports essential causes, with 10% of sales donated to orphanages and organizations supporting women across Africa.\n\nThe word “Wax,” inspired by the Wolof language, means to speak, say, or tell a story. Through this event, we invite you to listen, experience, and celebrate our history.\n\nLet Me WAX You: Let us tell you our world.",
    },
    artist: {
      dj: 'Our DJ this year is Masta Premier.\nSelf-proclaimed "The Dj ambianceur 100% generalist" because of his musical openness and versatility, Dj Masta Premier is able to play different musical styles.\nSince December 2012, he is the official dj of events organized by the event structure EDEN5 in Paris.and many other organizers such as: AFROPOLITAN, AFROWORK, ROOTS MAGAZINE and MISS CAMEROON FRANCE regularly call on him.\nSince October 2014, his mixes are broadcast on average one Friday per month on Radio France Internationale during the program "Couleurs Tropicales".',
      smelo:
        'SMELO a.k.a Mr.NJOKA.\nIs a 28 years old Cameroonian artist who sails in a tricontinental style mixing African music and American sounds, all that seasoned with a French touch.\n\nExpressing himself mainly in English in his lyrics but mixing French and some Cameroonian dialects.\nHe travels through the 3 continents influencing his style and makes his public travel thanks to the mixing of his Afro urban music as he himself named it.\n\nHis first passions were drawing and painting, and he even had a few exhibitions of his work. When he reached high school, he discovered another passion, writing, and then he began to write music for other artists and quickly became the manager of young artists that he placed on different events (parties, festivals, concerts) that he organized mainly in his city of "Massy" (fr).\n\nIn 2011 he creates the collective "Black Arts Empire" and transforms it in 2016 into an independent cultural label that he renames "ARTS EMPIRE".\nIn 2015 he works on a first non-professional project that he names "BEFORE MY COMING" a way for him to introduce himself in the musical world. He built it as a business card to be able to make the scene and canvassed the professionals of the trade.\n\nFrom 2015 to 2019 SMELO makes the choice to make less studio for more scene (a hundred approximately) a way for him to be formed in the Show but leaves all the same several single "WE BETTER" in 2017 and "TOO LATE" in 2018 before returning in very end 2019 with a very first professional EP "MR.NJOKA THE BEGINNING" then a second one in 2021 "MR-NJOKA EXPERIENCE 1" and prepares currently a 3 EP envisaged for the middle of the 2022.',
      abatcha:
        'Saidou Abatcha, a Fulani from the north of Cameroon, is a magician of language.\n\nThis storyteller-humorist delivers his observations of the contemporary world with irony and finesse, on the misappropriation of humanitarian donations, dictatorships, an invasive industry...\nIt is a bottomless pit of hilarious African proverbs, full of wisdom.\n\nHis poetry was rewarded at the Festival de rire de Villard de Lans in 1996, the Festival du Rire in Belgium in 1998, the Festival d\'humour de Monnaie, the same year and many others... Raymond Devos likes him a lot.\n\nHis show "Humour noir" was voted "best show" by the media. You may recognize him by watching "Lili et le baobab", a film released in 2004 and "Le dernier vol" in 2009.\n\nThe audience laughs, meditates, dreams through his tales... so let yourself be tempted, come and take a ticket for LET ME WAX YOU!',
      bdc: "After their debuts in various Cameroonian artistic structures such as the Fokamaise Dance Company, the National Ballet of Cameroon and several University Ballets, many dancers had to disperse all around the world for their non-artistic careers. Under the impetus of the president Mr. Gabin TCHOUPO, these outstanding dancers decided to meet in the French capital in order to renew their passion and continue to express their talent within a dance group: the Ballet de la Diaspora Camerounaise - BDC.\n\nCreated in October 2018, the Ballet de la Diaspora Camerounaise (BDC) is made of around 30 members and aims at promoting Cameroonian and African cultures with traditional dance performances around the world. Our goal is to promote integration and cultural mixing, to share our knowledge of dance by giving master classes, to bring smiles to people's faces thanks to the charitable actions that we organise in Africa, to participate in all the cultural events organised in our town and throughout France (dance shows, fairs, festivals, cultural galas, etc.).",
    },
    partners: {
      plaisir_bachiques:
        "For a decade, young enthusiasts have given Plaisirs Bachiques its base and its strength.\n\nCradled by the sweetness of Champagne, the Gironde and the Dordogne rivers which touch certain plots, by the particular sunshine of their famous hillsides, under the protection of their microclimates, the vines reach the excellence of a unique and rare terroir, in the image of the Grands Crus which they offer us, magnified by the passion and the precision work of our different winegrowers.\n\nIndeed, Plaisirs Bachiques is a true cathedral of wine. A jewel containing within its walls elegant and referenced wines from different chateaux, estates and houses of more than two centuries of history, two centuries of innovation, of an exceptional vineyard, of the respect of the soils and the work of the man.\n\nIt is above all a human adventure.\n\nIt is in this perspective that we have decided to create to share, exchange and offer each of you a part of our dream. We know that when the vineyard and the cellar work together, we are approaching an ideal of perfection. As each wine of our brand attests.\n\nMoreover, the line between tradition and technological innovation has never been so narrow for our partner winemakers and oenologists. Because tradition is neither an example of progress nor of evolution.\n\nTherefore, we are always looking to do better. To find the perfect balance between the power of the tannins, the finesse and the expression of the fruit, in order to offer a nectar where power, elegance and great aromatic complexity are combined.\n\nA wine with exemplary aging potential.\n\nThese wines are the signatures of the regions of New Aquitaine and Champagne, whose subtle blends aim at excellence.\n\nFinally, each vintage is for us, a desire to offer you the Quintessence.\n\nThis is our Objective, our Commitment and our Strength (OEF).\n\nBecause finally ten years of passion are only the beginning of our achievement.",
      diene:
        "DIÉNE CRÉATIONS is the story of a sibling family that grew up in the world of creation. Our creators offer timeless models ranging from classic to ethnic. All our creations are unique pieces or manufactured in mini collections. You will easily find your favorite. DIÉNE CRÉATIONS, our know-how at the service of our customers.",
      artsEmpire:
        'My music makes music lovers travel through the Afro and urban rhythms.\n\nIn the middle of 2011 SMELO creates the collective "Black Arts Empire" which is a musical collective composed of singers, rappers, musicians and with SMELO as manager but later when in 2013 he decides to transform the collective into a label and renamed it ARTS EMPIRE, SMELO wants to touch all kinds of art and not only limited to music, his dream is to create a true empire of the arts.\n\nToday Arts Empire is not only about music but also about fashion and entertainment, because to reach the goal of having a real empire you need to have diversified artistic practices.',
      iyam: "Iyam Paris is a young Franco-Togolese brand created by Assignon Nadia of Togolese origin.\n\nRepresenting the personality of its designer, so it wants to convey the difference, which is in each of us. That's why, IYAM will not define you, because only you can define yourself!",
      gmlk: "MklBeauty.bymiriam is a certified professional hairdresser and make-up artist in Ile de France, who will make you look great for your events.",
      oppe: "The OPPE brand makes its entry into the ready to wear.\n\nWe offer you an immersion in the Afro culture through a collection made for all. \n\nA collection that through the fabrics and patterns will allow you to assert your personality.\n\nAssert yourself with us.",
      bfb: "BFB AGENCY, an agency whose goal is to highlight the black beauty, in all its forms.\n\nIn 2020 the machine starts, and many people rally to its vision.\n\nTogether is the motto of BFB AGENCY.\n\nAn agency that brings together all the know-how and talents to highlight the black community, which for too many years has been trampled.\n\nNevertheless the agency is open to all communities.\n\nBecause the director condemns all forms of discrimination and wishes to give all people the opportunity to unleash their potential.\n",
      ajj: "Independent Artist director.",
      b2m: "MONESS bottled palm wine is a 100% natural drink, it does not contain any food additives, it is just wine collected and bottled. Its shelf life is one year at room temperature.\n\nMONESS palm wine comes to solve the thorny problem of preserving the nectar of the gods, because for years, in our villages the people were faced with the difficulty of preserving palm wine that had to be consumed directly after harvest. Today, with the MONESS you can have your wine at any time and any place.",
      banzey:
        "[EN]Les cuvées Afonso Banzeÿ ont été créées pour transcender l'imaginaire et bouleverser les émotions.\n\n C'est avec le champagne qu'on célèbre ses réalisations, réussites ainsi que toute sorte d'événements joyeux.\nPour que nos célébrations restent des moments mémorables, nos cuvées classifiées Premier Cru vous apporteront de la fraicheur en bouche avec leurs délicieuses notes fruitées obtenues par un long vieillissement en cuve.\n\nLaissez les cuvées Afonso Banzeÿ vous émerveiller par ses robes dorées et ses arômes complexes qui en font un Champagne majestueux et un vin de découverte et de terroir.",
      culturepedia:
        "Initiated in March 2020, CULTUREPEDIA is a registered trademark of the company CULTUREPEDIA based in Luxembourg with a representation in Cameroon.\nCULTUREPEDIA develops and markets board games based on the cultures and traditions of the and traditions of the world. It also works to safeguard of intangible cultural heritage on the four four continents.\n\nOur educational board games have a strong symbolic, historical, craft and symbolic, historical, artisanal and cultural value. They are characterised by a good balance between the leisure function, the pedagogical function and the function of utility.\n\nIn this way, we pass on and perpetuate the cultural heritage of humanity and facilitate a and facilitate a reconnection to the original cultural identity and heritage.Our first creations are collections of card games and games of fun, creativity and educational.",
      luga: "Learning an African language with LUGA means speaking a language shared by millions of people around the world.\n\nLuga accompanies you during your learning process. With our experienced native teachers based on the African continent, learn the most widely spoken African language\n.For a professional project or a trip, join one of our live training courses, while having access to our devices on the platform allowing you to reinforce your knowledge at your own pace.",
      sogbu:
        "Ross Bag is a brand that offers its customers original handbags by combining loincloth with other materials.\nWe wish, thanks to our creations, to show the loincloth in a new light through unique accessories.\n\nOur bags are made by Parisian craftsmen, selected for the quality of their work.\n\nThis project also aims to highlight the talent of these artisans who have an incredible gift",
      muntu:
        "Junior Macdonald Beckley was born and raised in Grenoble, France, with origins from Chad and Sierra Leone. He is a 2D and 3D Character Designer and creator of Muntu Warriors.\n\nHe's a huge believer that talent does not exist. Or at least, it becomes talent through hard work and perseverance. He is the pure example of that because for ten plus years, He got rejected from every art school he did and every career he adventured himself into. He wanted first to be a professional in basketball. For 3 years he was a top athlete. But every year he was rejected from his team because he wasn't good enough. Then he started his art career and got rejected from his first art school, where they clearly made him understand that he has no future as an artist. He survived in his second art school for two years before being rejected the third year, being dead last of his class. He was getting rejection after rejection for 10 years, and all of them were simply because according to them, He was not good enough. \n\nBut everything changed for him in his last art school, New 3Dge, with whom He got his degree and every tools he needed to work in the art industry. During and after that school, he managed to create a children's book, to work at Ubisoft, to have his artworks known all around the world, to be a Next-Gen Gaming finalist in the Rookies 2017 and to have his own brand in Muntu Warriors.\n\nHis key to success is to be passionate first. Because it is the passion that will allow you to go ahead and face the difficulties and the storms when they come. But being passionate is not enough. We must also work hard at our passion. A person who relies only on his talent will sooner or later be beaten by a passionate person who works hard. Also, it is necessary to believe in oneself, be patient, persevere and never give up. Something really worth having will always be difficult to achieve. But the most important thing is to take action. The cavalry ain't coming. Or at least it will be waiting for you along the way. But it's up to you to go on the adventure. \n\nAs far as his art is concerned, when he creates something, it’s not just about him. It's about bringing something valuable to his audience. Something they want to see as much as he wants. Somehow, his art must make their life better.\n\nAnd he recognized a profound need (that he also has) of African fiction. In African culture, there are a lot of legends, kings, deities, treasures. Some unbelievable facts from the golden Stool of the Asante to the Journey to Mecca of Mansa Musa, or creatures like the Ninki Nanka or the Impundulu. \n\nThis is why through Muntu Warriors, he uses his art and knowledge to help people discover the cultural achievements of Africa, as well as its core values and traditions.",
    },
    program: {
      part1: {
        title: "TITLE 1",
        content: "Content 1",
      },
      part2: {
        title: "TITLE 2",
        content: "Content 2",
      },
    },
    ticketpourlevenment: "Event Tickets",
    achetermaintenant: "Buy Now",
    enstock: "In Stock",
    indisponible: "Unavailable",
    disponible: "Available",
    aucuneticketdisponiblepourcetevenement:
      "No tickets available for this event",
    epuise: "Sold out",
    choisissezunetable: "Choose a Table",
    veuillezselectionnerunetablepourcontinuerlachat:
      "Please select a table to continue with the purchase.",
    placesdisponibles: "available seats",
    selectionner: "Select",
    aucunetabledisponiblepourcetevenement: "No table available for this event.",
    nom: "Name",
    prenom: "First name",
    email: "Email",
    nombredeplaces: "Number of seats",
    selectionnervosboissons: "Select your drinks.",
    reservationencours: "Reservation in progress",
    annuler: "Cancel",
    confirmerlareservation: "Confirm ",
    listedesreservations: "Reservation List",
    table: "Table",
    type: "Type",
    place: "Place",
    date: "Date",
    actions: "Actions",
    voir: "More",
    aucunereservationtrouve: "No reservation found.",
    codepromo: "promo code",
    reservermaintenant: "Reserve Now",
    quelleestlatenue: "What is the recommended attire",
    chicettechnique: "Chic, glamorous, extravagant & ethnic",
    ouacheterlesbillets: "Where to buy tickets",
    surnotresite: "On our website",
    yatilundresscode: "Is there a dress code",
    ouiprivilegiezlewax: "Yes, prioritize prints and traditional fabrics.",
    ticketinformation: "Ticket Information",
    billetsetboissonsuniquemenent: "Tickets and Drinks only in Pre-sale",
    vouspouvezcompletervosbillets: "You can add extra drinks to your tickets",
    serviceatableinclus: "Table Service Included",
    billetsnonrembousables: "Non-refundable Tickets",
    chargementdestickets: "Loading Tickets...",
    contacteznous: "Contact Us",
    noussommesdisponibleatoutmoment: "We are available at any time",
    continuez: "continue",
    payement: "payment",
    eventTitle: "Memories in the Spotlight",
    eventSubtitle:
      "Before celebrating the next edition, let’s dive back into the magic of previous years…",
    gallery:
      "Each image, each smile, each outfit tells a story: one of pride, culture, and unity.\nHere are the memories of the Let Me Wax You Gala,\nwhere Africa shines, where our souls dance,\nwhere every edition leaves a trace of love and elegance.\n\nThank you to everyone who helped write these pages with us.\nWhat if you were in the next one?",
    voirlasalle: "See the room",
    issuedesecours: "emergency exit",
    sceneecran: "Stage & Screen",
    chargement: "Loading",
    nouspreparonslasalle: "We are preparing the venue",
    choisirunpaiement: "Choose a payment method",
    paiementenunefois: "One-time payment",
    paiementen2fois: "Payment in instalments",
    paiementselectionner: "Selected payment",
    confirmerlepaiement: "Confirm payment",
    total: "Total",
    valider: "Validate",
    Rechercheruneréservation: "Search for a reservation",
    deuxpaiements: "a 50% payment now and the rest 30 days before the event",
    selectiondesboissons:"Select ",
    attribuerachaqueticketuneboisson: "Assign a drink to each ticket",
    aucuneboisson:"No drink",
    informationdelareservation:"Reservation Information",
    repartitiondestickets:"Ticket Distribution",
    reserverlatable: "Reserve the table",
  quiauraceticket: "Who will have this ticket?",
  nometprenom: "Name and Surname",
  attributionuneboissonaceticket:"Assign a drink to this ticket",
  },
  fr: {
    placeadroite:"place a droite",
    nomettable:"Nom et table",
    renvoyerleticket:"Renvoyer le ticket",
    textedefin:"Boissons soft: Jus de bissap, tamarin, gingembre.",
    voirlagalerie: "Voir la galerie",
    programme: "programme",
    quisommesnous: "qui sommes nous",
    partenaires: "partenaires",
    artistes: "artistes",
    tickets: "tickets",
    seconnecter: "se connecter",
    reservations: "reservations",
    landing: {
      date: " 6 décembre 2025",
      body: "Rejoignez-nous en 2025 pour la 5ᵉ édition du Gala Let Me Wax You, le rendez-vous incontournable des afro-descendant africaines et afro-caribéennes, en France et au-delà!  \n\nCette année, le thème “Back to the Roots” vous invite à célébrer vos origines avec audace, élégance et créativité. Soyez extravagant, chic, unique : venez vêtus comme pour les plus grands galas, avec une touche africaine qui vous ressemble. \n\nVivez une soirée inoubliable dédiée à l’art, à la gastronomie, au textile et à l’héritage africain dans toute sa splendeur. Une expérience vibrante, moderne et fière de ses racines.",
      count: {
        day: "Jours",
        hr: "heures",
        mn: "minutes",
        sc: "secondes",
        title1: "Compte",
        title2: "chaque seconde",
        title3: "avant l'événement",
        before: "L’événement débutera dans",
        after: "Préparez-vous !",
      },
    },
    aboutus: {
      title: "QUI SOMMES NOUS",
      content:
        "LET ME WAX YOU – Le Gala qui Célèbre l’Excellence Africaine\n\nCréé à Paris en 2016, LET ME WAX YOU est un prestigieux gala dédié à la culture africaine. Véritable carrefour artistique et culturel, il rassemble amateurs, professionnels et jeunes talents autour d’expressions variées : danse, chant, humour, peinture, sculpture, et plus encore.\n\nL’événement se distingue également par un défilé de mode mettant en valeur la richesse des tissus traditionnels dans une ambiance festive, inspirante et résolument moderne.\n\nAu-delà de la scène artistique, LET ME WAX YOU est un espace de découverte, de partage et de mise en lumière de l’entrepreneuriat afro-descendant. 90 % de nos partenaires et fournisseurs proviennent de cette communauté, incluant les marques de vin, champagne ou whisky consommées lors de la soirée.\n\nNotre mission : unir, inspirer et transmettre. Nous croyons en la force de la jeunesse africaine, en sa capacité à entreprendre, créer et impacter. Chaque édition soutient également des causes essentielles, avec 10 % des ventes reversés à des orphelinats et associations œuvrant pour les femmes en Afrique.\n\nLe mot “Wax”, inspiré du wolof, signifie parler, dire, raconter. À travers cet événement, nous vous invitons à écouter, vivre et célébrer notre histoire.\n\nLet Me WAX You : Laissez-nous vous raconter notre monde.",
    },

    artist: {
      dj: "Notre Dj cette année est Masta premier.\n Autoproclamé “Le Dj ambianceur 100% généraliste” du fait de son ouverture musicale et sa versatilité sans pareille, Dj Masta Premier est capable de jouer différents styles musicaux.\n\n Depuis Décembre 2012, il est le dj officiel des évènements organisés par la structure événementielle EDEN5 à Paris.  Et beaucoup d’autres organisateurs tels que: AFROPOLITAN, AFROWORK, ROOTS MAGAZINE et MISS CAMEROUN FRANCE font régulièrement appel à lui.\n\n Depuis octobre 2014, ses mix sont diffusés en moyenne un vendredi par mois sur Radio France Internationale au cours de l’émission “Couleurs Tropicales”.",
      smelo:
        'SMELO a.k.a Mr.NJOKA.\n\'Est un artiste camerounais de 28 ans qui navigue dans un style tricontinental bien a lui mélangeant ainsi musique africaine et sonorité américaine, tout cela assaisonné d\'une french touch.\n\nS\'exprimant principalement en anglais dans ses textes mais mélangeant à cela le français et quelques dialectes camerounais.\nIl se balade à travers les 3 continents influençant son style et fait voyager son public grâce au métissage de sa musique afro urbaine comme lui même la nommé.\n\nSes toutes premières passions furent le dessin et la peinture il fit même quelques expositions de ses œuvres. Arrivé au lycée il se découvre une autre passion,l’écriture.Il commence alors la musique en écrivant d\'abord pour d\'autres artistes puis devient rapidement manager de jeune d\'artistes qu\'il place sur les différents événements(soirée, festival, concerts) qu\'il organise principalement dans sa ville de "MASSY"(fr).\n\nEn 2011 il crée le collectif « Black Arts Empire » et le transforme 2016 en un label culturel indépendant qu\'il renomme « ARTS EMPIRE ».\nEn 2015 il travail sur un premier projet non professionnel qu\'il nomme "BEFORE MY COMING" une manière pour lui de s\'introduire dans le monde musical. Il le construit donc comme une carte de visite pour pouvoir faire de la scène et démarcher les professionnels du métier.\n\n De 2015 à 2019 SMELO fait le choix de faire moins de studio pour plus de scène (une centaine environs) une manière pour lui de se former au Spectacle mais sort tout de meme plusieurs single "WE BETTER" en 2017 et "TOO LATE" en 2018 avant de revenir en toute fin 2019 avec un tout premier EP professionnel "MR.NJOKA THE BEGINNING" puis un deuxième en 2021 "MR-NJOKA EXPERIENCE 1" et prepare actuelement un 3 EP prévu pour mi-2022.\n\n',
      abatcha:
        "Peul natif du nord de Cameroun, Saidou Abatcha est un magicien du langage.\n\nCe conteur-humoriste nous livre ses observations du monde contemporain avec ironie, finesse, sur le détournement des dons humanitaires, des dictatures, une industrie envahissante...\nC'est un puits sans fond de proverbes africains assez hilarants, pleins de sagesse.\n\nSa poésie est récompensée lors du Festival de rire de Villard de Lans en 1996, le Festival du Rire en Belgique en 1998, le festival d'humour de Monnaie, la même année et tant d'autres... Raymond Devos l'apprécie beaucoup.\n\nSon spectacle « Humour noir » est sacré « meilleur spectacle » par les médias. Vous le reconnaitrez peut être en regardant « Lili et le baobab », un film sorti en 2004 et « Le dernier vol » en 2009.\n\nLe public rit, médite, rêve à travers ses contes... laissez vous donc tenter, venez prendre un ticket pour LET ME WAX YOU !!",
      bdc: "Après leurs débuts dans diverses structures artistiques camerounaises telles que la Compagnie de Danse Fokamaise, le Ballet National du Cameroun et plusieurs Ballets Universitaires, de nombreux danseurs ont dû se disperser à travers le monde pour leurs carrières non artistiques. Sous l'impulsion du président Monsieur Gabin TCHOUPO, ces danseurs exceptionnels ont décidé de se retrouver dans la capitale française afin de renouer avec leur passion et de continuer à exprimer leur talent au sein d'un groupe de danse : le Ballet de la Diaspora Camerounaise - BDC\n\nCréé en octobre 2018, le Ballet de la Diaspora Camerounaise (BDC) est composé d'une trentaine de membres et vise à promouvoir les cultures camerounaises et africaines avec des spectacles de danse traditionnelle à travers le monde. Notre objectif est de favoriser l'intégration et le brassage culturel, de partager nos connaissances de la danse en donnant des masterclasses, de donner le sourire aux gens grâce aux actions caritatives que nous organisons en Afrique, de participer à tous les événements culturels organisés dans notre ville et dans toute la France (spectacles de danse, foires, festivals, galas culturels, etc).",
    },
    partners: {
      plaisir_bachiques:
        "Durant une décennie, des jeunes passionnés ont donné à Plaisirs Bachiques son socle et sa force.\n\nBercées par les douceurs de Champagne, la Gironde et la Dordogne qui effleurent certaines parcelles, par l’ensoleillement particulier de leurs célèbres croupes, sous la protection de leurs microclimats,  les vignes accèdent à l’excellence d’un terroir unique et rare, à l’image des Grands Crus qu’elles nous offrent,  magnifiées par la passion et le travail de précision de nos différents vignerons.\n\nEn effet, Plaisirs Bachiques est une véritable cathédrale du vin. Un joyau renfermant entre ses murs des vins élégants et référencés de différents châteaux, domaines et maisons de plus de deux siècles d’histoire, deux siècles d’innovation, d’un vignoble d’exception, du respect des terroirs et du travail de l’homme. \n\nIl s’agit avant tout d’une aventure humaine.\nC’est dans cette optique que nous avons décidé de créer pour partager, échanger, offrir à chacun de vous, une part  de notre rêve. Nous savons que lorsque la vigne et le chai travaillent ensemble, nous nous approchons d’un idéal de perfection. Comme l’atteste chaque vin de notre enseigne.\n\nEn outre, la frontière n’a jamais été aussi étroite entre tradition et innovation technologique pour nos vignerons et œnologues partenaires. Car la tradition n’est ni exemple d’avancée, ni d’évolution.\n\nPar conséquent, nous cherchons toujours à mieux faire. À trouver le parfait équilibre entre la puissance des tanins, la finesse et l’expression du fruit, dans le but d’offrir un nectar où se conjuguent puissance, élégance et grande complexité aromatique.\n\nUn vin au potentiel de vieillissement exemplaire. \nCes vins sont les signatures des régions de Nouvelle Aquitaine et Champagne, dont les subtiles assemblages visent l’excellence.\nEnfin, chaque millésime est pour nous, une volonté de vous offrir la Quintessence. \n\nC’est notre Objectif, notre Engagement et notre Force (OEF).\n Car finalement dix ans de passion ne sont qu’un début de réalisation.",
      diene:
        "DIÉNE CRÉATIONS, c'est l'histoire d'une fratrie grandi dans l'univers de la création.Nos créatrices vous proposent des modèles intemporels  allant du classique à l'ethnique.Toutes nos créations sont des pièces uniques ou fabriquées en mini collections.Vous trouverez aisément votre coup de cœur.\nDIÉNE CRÉATIONS, notre savoir-faire au service de nos clients.",
      artsEmpire:
        "Ma musique fait voyager les mélomanes à travers les rythmes afro et urban.\n\nAu milieu de l'année 2011 SMELO crée le collectif « Black Arts Empire » qui est un collectif musical composé de chanteurs,rappeurs, musiciens et avec SMELO comme manager mais par la suite quand en 2013 il décide de transformer le collectif en un label et qu'il le renomme ARTS EMPIRE, SMELO veut tout de suite toucher a toute sorte d'art et ne pas seulement se limiter à la musique, son rêve étant de créer un véritable empire des arts.\n\nAujourd'hui Arts Empire ce n'est donc plus seulement de la musique mais c'est aussi la mode et le divertissement.En effet, pour atteindre l'objectif d'avoir un véritable empire il faut avoir des pratiques artistiques diversifiées.",
      iyam: "Iyam Paris est une Jeune marque franco-togolaise créée par Assignon Nadia d’origine togolaise.\n Représente la personnalité de sa conceptrice, ainsi elle veut avant tout véhiculer la différence, qui se trouve en chacun de nous.C'est pourquoi, IYAM ne vous définira pas, car vous seul pouvez vous définir!\n",
      gmlk: "MklBeauty.bymiriam est une coiffeuse et maquilleuse professionnelle certifié en île de France, qui vous sublimes pour vos événements.",
      oppe: "La marque OPPE fait son entrée dans le prêt à porter.\n Nous vous proposons une immersion dans la culture Afro à travers une collection faite pour tous. \n\nUne collection qui à travers les tissus et les motifs vous permettrons d’affirmer votre personnalité.\n\nAffirmez vous avec nous.",
      bfb: "BFBAGENCY , une agence ayant pour but de mettre en avant la beauté noire, sous toute ses formes.\nEn 2020 la machine se met en route, et plusieurs personnes se ralient à sa vision.\nEnsemble est la devise de BFB AGENCY.\n\nUne agence qui regroupe tout les savoir-faire, et tout les talents afin de mettre en valeur la communauté noire, qui pendant trop d'années a été piétinée.\nNéanmoins l'agence est ouverte à toutes les communautés.\nCar le directeur condamne toutes formes de discriminations, et souhaite laisser à toutes personnes l'occasion de libérer leurs potentiels.\n",
      ajj: "Artiste réalisateur indépendant.",
      b2m: "Le vin de palme embouteillé MONESS est une boisson 100% naturelle, elle ne contient aucun additif alimentaire, c'est juste du vin recueilli et embouteillé. Sa durée de conservation est d'un an à température ambiante.\n\nLe vin de palme MONESS vient résoudre l'épineux problème de conservation du nectar des dieux, car depuis des années, dans nos villages les populations étaient confrontées à la difficulté de conserver le vin de palme qui devait être consommé directement après récolte. Aujourd'hui, avec la MONESS vous pouvez disposer de votre vin de en tout temps et en tout lieu.",
      banzey:
        "Les cuvées Afonso Banzeÿ ont été créées pour transcender l'imaginaire et bouleverser les émotions.\n\n C'est avec le champagne qu'on célèbre ses réalisations, réussites ainsi que toute sorte d'événements joyeux.\nPour que nos célébrations restent des moments mémorables, nos cuvées classifiées Premier Cru vous apporteront de la fraicheur en bouche avec leurs délicieuses notes fruitées obtenues par un long vieillissement en cuve.\n\nLaissez les cuvées Afonso Banzeÿ vous émerveiller par ses robes dorées et ses arômes complexes qui en font un Champagne majestueux et un vin de découverte et de terroir.",
      culturepedia:
        "Initié en MARS 2020, CULTUREPEDIA est une marque déposée de l'entreprise CULTUREPEDIAbasée au Luxembourg avec une représentation au Cameroun.\nCULTUREPEDIA développe et commercialise des jeux de société axés sur les cultures et traditions du monde. Elle travaille également à la sauvegarde des patrimoines culturels immatériels sur les quatre continents.\n\nNos jeux de société à caractère éducatif sont à forte valeur symbolique, historique, artisanale et culturelle. Ils se caractérisent par un juste équilibre entre la fonction loisir, la fonction pédagogique et la fonction d'utilité.\n\nAinsi, nous transmettons et pérennisons le patrimoine culturel de l'humanité. et facilitons une reconnexion à l'identité et l'héritage culturel d'origine.Nos premières créations sont des collections de jeux de cartes et de ludo ludiques, créatifs et éducatifs.",
      luga: "Apprendre une langue africaine avec LUGA, c'est parler une langue partagée par des millions de personnes dans le monde.\n\nLuga vous accompagne durant votre apprentissage. Avec nos professeurs natifs et expérimentés basés sur le continent africain, apprenez la langue africaine la plus parlée.\nPour un projet professionnel ou un voyage, rejoignez l’une de nos formations en direct, tout en ayant accès à nos dispositifs sur la plateforme vous permettant de renforcer vos connaissances à votre rythme.",
      sogbu:
        "Ross Bag est une marque qui propose à ses clients des sacs à mains originaux en associant du pagne à d'autres matières.\nNous souhaitons, grâce à nos créations montrer le pagne sous un nouveau jour à travers des accessoires uniques en leurs genres.\n\nNos sacs sont confectionnés par des artisans parisiens, sélectionnés pour la qualité de leur travail.\n\nCe projet à aussi pour but de mettre en avant le talent de ces artisans qui ont un don incroyable",
      muntu:
        "Junior Macdonald Beckley est né et a grandi à Grenoble, en France, avec des origines du Tchad et de la Sierra Leone. Il est un Character Designer 2D et 3D et le créateur de Muntu Warriors.\n\nIl croit fermement que le talent n'existe pas. Ou du moins, qu'il devient du talent à force de travail et de persévérance. Il en est le pur exemple car pendant plus de dix ans, il a été rejeté de toutes les écoles d'art qu'il a fréquentées et de toutes les carrières dans lesquelles il s'est aventuré. Il voulait d'abord être un professionnel du basket. Pendant 3 ans, il a été un athlète de haut niveau. Mais chaque année, il était rejeté de son équipe parce qu'il n'était pas assez bon. Il a ensuite commencé sa carrière artistique et a été rejeté de sa première école d'art, où on lui a clairement fait comprendre qu'il n'avait aucun avenir en tant qu'artiste. Il a survécu dans sa deuxième école d'art pendant deux ans avant d'être rejeté la troisième année, étant le dernier de sa classe. Il a reçu rejet sur rejet pendant 10 ans, et tous étaient simplement parce que, selon eux, il n'était pas assez bon.\n\nMais tout a changé pour lui dans sa dernière école d'art, New 3Dge, avec laquelle il a obtenu son diplôme et tous les outils dont il avait besoin pour travailler dans l'industrie de l'art. Pendant et après cette école, il a réussi à créer un livre pour enfants, à travailler chez Ubisoft, à faire connaître ses œuvres d'art dans le monde entier, à être finaliste Next-Gen Gaming aux Rookies 2017 et à avoir sa propre marque dans Muntu Warriors.\n\nSa clé du succès est d'être d'abord passionné. Car c'est la passion qui vous permettra d'aller de l'avant et d'affronter les difficultés et les tempêtes lorsqu'elles se présenteront. Mais être passionné ne suffit pas. Il faut aussi travailler dur sur sa passion. Une personne qui ne se fie qu'à son talent sera tôt ou tard battue par une personne passionnée qui travaille dur. Aussi, il faut croire en soi, être patient, persévérer et ne jamais abandonner. Il sera toujours difficile d'obtenir quelque chose qui en vaut vraiment la peine. Mais le plus important est de passer à l'action. La cavalerie ne viendra pas. Ou du moins, elle vous attendra en chemin. Mais c'est à vous de partir à l'aventure. \n\nEn ce qui concerne son art, lorsqu'il crée quelque chose, il ne s'agit pas seulement de lui. Il s'agit d'apporter quelque chose de précieux à son public. Quelque chose qu'ils veulent voir autant que lui. D'une manière ou d'une autre, son art doit rendre leur vie meilleure.\n\nEt il a reconnu un besoin profond (qu'il a aussi) de fiction africaine. Dans la culture africaine, il y a beaucoup de légendes, de rois, de divinités, de trésors. Des faits incroyables, du tabouret d'or des Asante au voyage à la Mecque de Mansa Musa, ou des créatures comme le Ninki Nanka ou l'Impundulu. \n\nC'est pourquoi, à travers Muntu Warriors, il utilise son art et ses connaissances pour aider les gens à découvrir les réalisations culturelles de l'Afrique, ainsi que ses valeurs fondamentales et ses traditions.",
    },
    program: {
      part1: {
        title: "Programme",
        subtitle: "Partie 1",
        content:
          "À partir de 20h30\n\nOuverture des portes\nPhotos tapis rouges\nInstallation\nRéseautage\nMicro libre pour ceux qui veulent présenter leurs projets ou entreprise\n\nÀ partir de 21h30\nService à table",
      },
      part2: {
        title: "Programme",
        subtitle: "Partie 2",
        content:
          "À partir de 22h\n\nIntroduction à la soirée\nDéfilé\nChanteurs\nDanseurs\nJeux concours\n….\n\nÀ partir de 00h30 \nSoirée dansante",
      },
    },

    ticketpourlevenment: "Tickets pour l'Événement",
    achetermaintenant: "Acheter maintenant",
    enstock: "en stock",
    indisponible: "Indisponible",
    disponible: "disponible",
    aucuneticketdisponiblepourcetevenement:
      "Aucun ticket disponible pour cet événement",
    epuise: "Épuisé",
    choisissezunetable: "Choisissez une Table",
    veuillezselectionnerunetablepourcontinuerlachat:
      "Veuillez sélectionner une table pour continuer l'achat.",
    placesdisponibles: "places disponibles",
    selectionner: "Sélectionner",
    aucunetabledisponiblepourcetevenement:
      "Aucune table disponible pour cet événement.",
    nom: "Nom",
    prenom: "prénom",
    email: "email",
    nombredeplaces: "Nombre de places",
    selectionnervosboissons: "Sélectionnez vos boissons.",
    reservationencours: "Reservation en cours",
    annuler: "Annuler",
    confirmerlareservation: "Confirmer",
    listedesreservations: "Liste des Réservations",
    table: "Table",
    type: "Type",
    place: "Place",
    date: "Date",
    actions: "Actions",
    voir: "Voir",
    aucunereservationtrouve: "Aucune réservation trouvée.",
    codepromo: "code promo",
    reservermaintenant: "Réserver Maintenant",
    quelleestlatenue: "Quelle est la tenue recommandée",
    chicettechnique: " Chic, glamour, extravagant & ethnique",
    ouacheterlesbillets: "Où acheter les billets",
    surnotresite: "Sur notre site",
    yatilundresscode: "Y a-t-il un dress code",
    ouiprivilegiezlewax:
      "Oui, privilégiez les imprimés et les tissus traditionnels.",
    ticketinformation: "Ticket Information",
    billetsetboissonsuniquemenent:
      " Billets et Boissons uniquement en Prévente",
    vouspouvezcompletervosbillets:
      "Vous pouvez compléter vos billets avec des boissons supplémentaires",
    serviceatableinclus: "Service à table Inclus",
    billetsnonrembousables: "Billets non remboursables",
    chargementdestickets: "Chargement des tickets...",
    contacteznous: "Contactez-nous",
    noussommesdisponibleatoutmoment: "Nous sommes disponibles à tout moment",
    continuez: "continuez",
    payement: "paiement",
    eventTitle: "Souvenir en lumière",
    eventSubtitle:
      "Avant de célébrer la prochaine édition, replongeons ensemble dans la magie des années précédentes…",
    gallery:
      "Chaque image, chaque sourire, chaque tenue raconte une histoire : celle d’une fierté, d’une culture, d’une union.\nVoici les souvenirs du Gala Let Me Wax You,\noù l’Afrique rayonne, où nos âmes dansent,\noù chaque édition laisse une empreinte d’amour et d’élégance.\n\nMerci à tous ceux qui ont écrit ces pages avec nous.\nEt si tu étais sur la prochaine ?",
    voirlasalle: "Voir la salle",
    issuedesecours: "issue de secours",
    sceneecran: "Scène et Écran",
    chargement: "Chargement",
    nouspreparonslasalle: "Nous préparons la salle",
    choisirunpaiement: "Choisir un paiement",
    paiementenunefois: "Paiement en une fois",
    paiementen2fois: "Paiement en plusieurs fois",
    paiementselectionner: "Paiement sélectionné",
    confirmerlepaiement: "Confirmer le paiement",
    total: "Total",

    // searchcomponent
    valider: "Valider.",
    Rechercheruneréservation: "Rechercher une réservation",
    deuxpaiements:
      "une prelevement de 50% et le reste 30 jours avant l'événement",
      selectiondesboissons:"Select your drinks",
      Paiement:"Paiement",
      montanttotal:"Montant total",
      choisissezunmodedepaiement:"Choisissez un mode de paiement",
      attribuerachaqueticketuneboisson:"Attribuer a chaque ticket une boisson",
      aucuneboisson:"Aucune Boisson",
      informationdelareservation:"Information de la réservation",
      repartitiondestickets:"Répartition des tickets",
      reserverlatable: "Réserver la table",
      quiauraceticket:"Qui aura ce ticket ?",
      nometprenom: "Nom et Prénom",
      attributionuneboissonaceticket:"Attribuer une boisson a ce ticket"
  },
};

const savedLang = localStorage.getItem("lang") || "fr";

const i18n = createI18n({
  legacy: false,
  locale: savedLang,
  fallbackLocale: "fr",
  messages,
});

export default i18n;

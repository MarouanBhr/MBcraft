/* ── TRADUCTIONS ── */
const translations = {
  fr: {
    'nav-services': 'Services',
    'nav-method': 'Méthode',
    'nav-portfolio': 'Portfolio',
    'nav-home': 'Accueil', 'nav-loyalty': 'Fidélité', 'incl-tag': 'Ce que vous payez', 'incl-title': 'Inclus<br><em style="color:var(--or);font-style:italic;">et non inclus</em>', 'incl-sub': 'Pas de mauvaise surprise : voici ce que comprend votre site.', 'incl-yes': 'Inclus', 'incl-no': 'Non inclus', 'incl-y1': 'Un design adapté au téléphone, à la tablette et à l\'ordinateur', 'incl-y2': 'Un formulaire de contact et votre adresse sur Google Maps', 'incl-y3': 'La mise en ligne de votre site', 'incl-y4': 'Une formation pour modifier vos textes vous-même', 'incl-y5': '30 jours de support après la mise en ligne', 'incl-y6': 'Un devis gratuit et sans engagement', 'incl-n1': 'Le nom de domaine (votre adresse .be ou .com)', 'incl-n2': 'L\'hébergement du site', 'incl-n3': 'La maintenance après les 30 jours : en option, 15 €/mois', 'more-services': 'Voir tous nos services →', 'more-portfolio': 'Voir tout le portfolio →', 'more-pricing': 'Voir le détail des tarifs →', 'optin': 'Je souhaite recevoir les nouveautés et offres de MBCraft par e-mail. Désinscription possible à tout moment.', 'fact1-t': 'Où', 'fact1': 'Basé à Bruxelles', 'fact2-t': 'Langues', 'fact2': 'Français et anglais', 'fact3-t': 'Interlocuteur', 'fact3': 'Une seule personne, du premier appel à la mise en ligne', 'fact4-t': 'Réponse', 'fact4': 'Sous 24 h, par e-mail, téléphone ou WhatsApp', 'services-opt': 'En option, pour aller plus loin', 'price-loyalty': '<strong>34,99 €/mois</strong>, installation comprise : votre carte à vos couleurs, l\'application pour scanner et les QR codes pour la caisse et les tables.', 'price-plaque': '<strong>39 € la plaquette</strong>, personnalisée avec votre logo et vos couleurs. QR code + puce NFC reliés à votre page d\'avis Google : le client scanne ou approche son téléphone, et l\'avis s\'ouvre. Dites-nous combien il vous en faut, nous vous répondons sous 24 h.', 'pf-client': 'Client', 'pf8-type': 'Torréfacteur · Newsletters, e-mails, ateliers',
    'pk-pill': 'Site + fiche Google + 2 plaquettes avis : 499 €', 'pk-tag': 'Promo', 'pk-save': 'Économisez 77 €', 'pk-title': 'Pack Visibilité : être trouvé, bien noté et choisi', 'pk-i1': 'Un site vitrine jusqu\'à 5 pages', 'pk-i2': 'Votre fiche Google créée ou remise au propre', 'pk-i3': '2 plaquettes avis Google (QR + NFC) à votre logo et vos couleurs, pour le comptoir et les tables', 'pk-note': 'Payé une seule fois, sans abonnement', 'pk-btn': 'Je veux ce pack', 'opt-pack': 'Pack Visibilité (499 €)', 'price-pack': '<strong>499 € au lieu de 576 €</strong>, payé une seule fois : site vitrine jusqu\'à 5 pages, fiche Google créée ou remise au propre et 2 plaquettes avis Google (QR + NFC).',
    'aa-open': 'Ouvrir le site', 'nav-story': 'Histoire', 'about-more': 'Lire mon histoire →', 'aa-tag': 'Ce que ça change', 'aa-title': 'Google vous fait trouver. <em>Votre site donne envie de venir.</em>', 'aa-sub': 'Votre fiche Google reste indispensable. Le site prend le relais au moment où le client hésite encore.', 'aa-left': 'Fiche Google seule', 'aa-qtitle': 'Le client se demande encore :', 'aa-q1': '« Qu\'est-ce qu\'on y mange ? »', 'aa-q2': '« Combien ça coûte ? »', 'aa-q3': '« C\'est quel genre d\'endroit ? »', 'aa-mid': 'Fiche Google + site (maquette)', 'aa-p1t': 'Votre image, vos couleurs', 'aa-p1': 'On sent l\'ambiance avant même de pousser la porte.', 'aa-p2t': 'Menu et prix à jour', 'aa-p2': 'Votre vraie carte, pas une photo prise il y a deux ans.', 'aa-p3t': 'Venir en 1 clic', 'aa-p3': 'Itinéraire, horaires et contact toujours sous la main.', 'aa-gonzaz': 'Gonza\'z n\'a pas de site web : sur sa fiche Google, il n\'y a aucun lien vers un site. Notre maquette lui donne une page avec sa carte, ses soirées et ses contacts. Elle est en anglais pour que les touristes la comprennent aussi.', 'aa-note': 'Vraies fiches Google. Les sites sont des maquettes que nous leur proposons.', 'aa-cta': 'Voir ce que ça donnerait pour moi',
    'nav-pricing': 'Tarifs',
    'nav-contact': 'Contact',
    'hero-badge': 'Studio · Création web',
    'hero-title': 'Des sites qui<br><em>attirent</em><br>des clients.',
    'hero-desc': 'Nous créons des sites web sur-mesure — vitrines, boutiques en ligne, portfolios — pensés pour convertir vos visiteurs en clients.',
    'hero-btn1': 'Démarrer un projet',
    'hero-btn2': 'Voir nos réalisations',
    'hero-discover': 'Découvrir',
    'section-tag-services': 'Ce que nous proposons',
    'section-title-services': 'Nos<br>services',
    'section-sub-services': 'Des solutions adaptées à chaque besoin, livrées clé en main.',
    's1-name': 'Site Vitrine', 's1-desc': 'Un site soigné et rapide qui présente votre commerce et donne envie de venir. Vous avez déjà un site ? Nous le refaisons.',
    's2-name': 'Boutique en ligne', 's2-desc': 'Vendez 24h/24. E-commerce complet avec gestion de stocks, paiement sécurisé et tableaux de bord.',
    's3-name': 'Portfolio & Blog', 's3-desc': 'Mettez en valeur votre travail ou publiez du contenu facilement via une interface d\'administration intuitive.',
    's4-name': 'Landing Page', 's4-desc': 'Une page unique et percutante pour lancer un produit, capturer des leads ou promouvoir un événement.',
    's5-name': 'Refonte & Maintenance', 's5-desc': 'Votre site est vieillissant ? Nous le modernisons, l\'accélérons et assurons son bon fonctionnement dans la durée.',
    's6-name': 'Référencement Google', 's6-desc': 'Pour apparaître quand on cherche votre métier près de chez vous : fiche Google soignée, titres et textes pensés pour votre quartier, suivi des visites.', 's8-name': 'Carte de fidélité digitale', 's8-desc': 'Fini les cartes papier oubliées : vos clients gardent leur carte dans leur téléphone. Un tampon à chaque passage, une récompense au bout, et un message quand vous avez une offre.', 's8-demo': 'Voir l\'offre : 34,99 €/mois →', 's9-name': 'Plaquette avis Google (QR + NFC)', 's9-desc': 'Vos clients contents oublient souvent de laisser un avis. Posée sur le comptoir ou sur la table, cette plaquette leur simplifie la vie : ils approchent leur téléphone ou scannent le code, et la page d\'avis Google s\'ouvre directement. Plus d\'avis, c\'est plus de visibilité sur Google Maps.', 's9-note': '39 € la plaquette, à votre logo et à vos couleurs. Le même support peut aussi mener à votre Instagram, votre menu ou votre Wi-Fi.',
    's7-name': 'Logo & identité visuelle', 's7-desc': 'Pas encore de logo ? Nous créons le vôtre : un logo unique, vos couleurs et vos polices, prêts pour votre site, vos réseaux sociaux et vos cartes de visite.', 'opt-loyalty': 'Carte de fidélité digitale', 'opt-plaque': 'Plaquette avis Google (QR + NFC)', 'opt-logo': 'Logo / identité visuelle',
    'video-sound': 'Activer le son', 'video-mute': 'Couper le son',
    'section-tag-process': 'Comment ça marche',
    'section-title-process': 'Notre<br>méthode',
    'section-sub-process': 'Un processus clair et transparent de la première idée à la mise en ligne.',
    'step1-title': 'Découverte', 'step1-desc': 'Appel gratuit pour comprendre vos objectifs, votre cible et votre budget.',
    'step2-title': 'Devis & Contrat', 'step2-desc': 'Proposition détaillée, planning et signature. Aucune surprise.',
    'step3-title': 'Design', 'step3-desc': 'Maquettes visuelles à valider avant tout développement.',
    'step4-title': 'Développement', 'step4-desc': 'Intégration, tests et accès à un lien de prévisualisation.',
    'step5-title': 'Mise en ligne', 'step5-desc': 'Déploiement, formation et 30 jours de support inclus.',
    'section-tag-portfolio': 'Nos réalisations',
    'section-title-portfolio': 'Portfolio',
    'section-sub-portfolio': 'Nos réalisations — et bientôt la vôtre.',
    'about-tag': 'À propos', 'about-title': 'Qui est derrière<br><em style="color:var(--or);font-style:italic;">MBCraft ?</em>', 'about-p1': 'Je m\'appelle Marouan, informaticien basé à Bruxelles et diplômé en développement web.', 'about-p2': 'Autour de moi, beaucoup de commerçants n\'avaient pas de vrai site, ou un site qui ne leur ressemblait pas. J\'ai commencé par les aider, puis je me suis lancé en freelance.', 'about-p3': 'J\'aime créer, et c\'est ce que je fais chaque jour : des sites simples, beaux et vraiment utiles pour ceux qui les visitent. Je travaille en français ou en anglais, sur place à Bruxelles ou à distance.',
    'pf5-type': 'Application web · Réservations & panel admin', 'pf6-type': 'Coffee & brunch · Site vitrine', 'pf7-type': 'Bar latino · Site vitrine', 'pf1-type': 'Site vitrine · 3D', 'pf2-type': 'Prochain projet', 'pf2-name': 'Votre site ici ?<br>Devis gratuit →',
    'section-tag-pricing': 'Combien ça coûte ?',
    'section-title-pricing': 'Devis gratuit<br><em style="color:var(--or);font-style:italic;">& sans engagement</em>',
    'section-sub-pricing': 'Des prix clairs, sans surprise.',
    'pr-from': 'dès', 'pr-elsewhere': 'Au lieu de', 'pr-btn': 'Demander un devis',
    'pr1-name': 'Essentiel', 'pr1-desc': 'Une page complète : accueil, services, contact et Google Maps. Adaptée au mobile, avec formulaire de contact.',
    'pr2-name': 'Vitrine', 'pr2-desc': 'Jusqu\'à 5 pages, design sur-mesure, référencement Google de base et formation pour modifier vos textes.',
    'pr3-name': 'Boutique', 'pr3-desc': 'Boutique en ligne WooCommerce, jusqu\'à 20 produits, paiement en ligne sécurisé.',
    'pr-note': 'Maintenance en option : 15 €/mois. Nom de domaine et hébergement non inclus.',
    'pricing-banner-title': 'Un simple échange suffit',
    'pricing-banner-desc': 'Décrivez-nous votre projet par message ou par téléphone. Nous vous répondons sous 24h avec une estimation claire, honnête et gratuite. Aucune obligation de suite.',
    'pricing-banner-btn': 'Demander mon devis →',
    'pricing-tag': 'Ce qui influence le prix',
    'p1-name': 'Nombre de pages', 'p1-desc': 'Un site 3 pages (accueil, services, contact) coûte moins cher qu\'un site 15 pages avec blog.',
    'p2-name': 'Fonctionnalités', 'p2-desc': 'Boutique en ligne, système de réservation, espace membre : chaque fonctionnalité ajoutée influence le prix.',
    'p3-name': 'Niveau de design', 'p3-desc': 'Un design simple et efficace ou un site haut de gamme avec animations ? À vous de choisir.',
    'p4-name': 'Contenu fourni', 'p4-desc': 'Si vous fournissez textes et photos, c\'est plus rapide. Sinon nous pouvons vous aider à les créer.',
    'p5-name': 'Délai souhaité', 'p5-desc': 'Un projet urgent demande plus d\'organisation. En général, nous livrons en 2 à 6 semaines.',
    'p6-name': 'Maintenance', 'p6-desc': '30 jours de support inclus après la mise en ligne, puis maintenance en option : mises à jour, corrections, petites modifications.',
    'section-tag-contact': 'Parlons de votre projet',
    'section-title-contact': 'Contact',
    'section-sub-contact': 'Premier échange gratuit et sans engagement.',
    'contact-title': 'Votre projet mérite un site à la hauteur.',
    'review-btn': 'Laisser un avis Google', 'review-footer': 'Laisser un avis', 'contact-social': 'Suivez-nous', 'contact-desc': 'Que vous ayez une idée précise ou que vous débutiez, nous vous accompagnons de A à Z. Décrivez-nous votre projet et nous vous recontactons sous 24h.',
    'avis-tag': 'Avis Google', 'avis-title': 'Ce qu\'en disent<br><em style="color:var(--or);font-style:italic;">nos clients</em>', 'avis-sub': 'Note de 5/5 sur Google.', 'avis-src': 'avis Google',
    'label-firstname': 'Prénom', 'label-lastname': 'Nom', 'label-phone': 'Téléphone', 'label-email': 'Email',
    'label-project': 'Type de projet', 'label-budget': 'Budget indicatif', 'label-message': 'Décrivez votre projet',
    'placeholder-firstname': 'Votre prénom', 'placeholder-lastname': 'Votre nom', 'placeholder-email': 'Votre adresse e-mail',
    'placeholder-message': 'Parlez-nous de votre activité, de vos besoins, de votre délai...',
    'btn-send': 'Envoyer ma demande →',
    'form-sending': 'Envoi en cours…',
    'form-fallback': 'Le formulaire est en maintenance. Appelez-nous ou envoyez un SMS au +32 4 95 94 17 06.',
    'form-success': 'Merci ! Votre demande est bien envoyée. Nous vous répondons sous 24h.',
    'done-title': 'Message envoyé', 'done-thanks': 'Merci pour votre message et pour votre confiance.', 'done-delay': 'Nous vous répondons sous 24h, par e-mail ou par téléphone.', 'done-again': 'Envoyer un autre message',
    'form-error': 'Oups, l\'envoi n\'a pas fonctionné. Réessayez dans un instant.',
    'opt-select': 'Sélectionner...', 'opt-vitrine': 'Site vitrine', 'opt-ecom': 'Boutique en ligne',
    'opt-portfolio': 'Portfolio / Blog', 'opt-landing': 'Landing page', 'opt-refonte': 'Refonte de site existant',
    'opt-seo': 'Référencement Google', 'opt-other': 'Autre',
    'opt-budget0': 'Sélectionner...', 'opt-budget1': 'Dès 199 € – Essentiel', 'opt-budget2': 'Dès 399 € – Vitrine',
    'opt-budget3': 'Dès 790 € – Boutique', 'opt-budget4': '+ de 799 €', 'opt-budget5': 'À définir',
    'footer-copy': '© 2026 MBCraft — Création de sites web sur-mesure',
    'footer-legal': 'Mentions légales', 'footer-privacy': 'Politique de confidentialité',
  },
  en: {
    'nav-services': 'Services', 'nav-method': 'Method', 'nav-portfolio': 'Portfolio',
    'nav-home': 'Home', 'nav-loyalty': 'Loyalty card', 'incl-tag': 'What you pay for', 'incl-title': 'Included<br><em style="color:var(--or);font-style:italic;">and not included</em>', 'incl-sub': 'No bad surprises: here is what your website includes.', 'incl-yes': 'Included', 'incl-no': 'Not included', 'incl-y1': 'A design that works on phone, tablet and computer', 'incl-y2': 'A contact form and your address on Google Maps', 'incl-y3': 'Putting your website online', 'incl-y4': 'Training to edit your texts yourself', 'incl-y5': '30 days of support after launch', 'incl-y6': 'A free quote, no commitment', 'incl-n1': 'The domain name (your .be or .com address)', 'incl-n2': 'Website hosting', 'incl-n3': 'Maintenance after the 30 days: optional, €15/month', 'more-services': 'See all our services →', 'more-portfolio': 'See the full portfolio →', 'more-pricing': 'See full pricing details →', 'optin': 'I would like to receive news and offers from MBCraft by email. I can unsubscribe at any time.', 'fact1-t': 'Where', 'fact1': 'Based in Brussels', 'fact2-t': 'Languages', 'fact2': 'French and English', 'fact3-t': 'Contact', 'fact3': 'One single person, from the first call to launch', 'fact4-t': 'Reply', 'fact4': 'Within 24 h, by email, phone or WhatsApp', 'services-opt': 'Optional extras', 'price-loyalty': '<strong>€34.99/month</strong>, setup included: your card in your colours, the scanning app and QR codes for the till and tables.', 'price-plaque': '<strong>€39 per plaque</strong>, customised with your logo and colours. QR code + NFC chip linked to your Google review page: customers scan or tap their phone and the review page opens. Tell us how many you need and we will reply within 24 h.', 'pf-client': 'Client', 'pf8-type': 'Coffee roaster · Newsletters, e-mails, workshops',
    'pk-pill': 'Website + Google profile + 2 review plaques: €499', 'pk-tag': 'Special offer', 'pk-save': 'Save €77', 'pk-title': 'Visibility Pack: get found, get reviewed, get chosen', 'pk-i1': 'A showcase website of up to 5 pages', 'pk-i2': 'Your Google Business Profile created or cleaned up', 'pk-i3': '2 Google review plaques (QR + NFC) with your logo and colours, for the counter and the tables', 'pk-note': 'One-time payment, no subscription', 'pk-btn': 'I want this pack', 'opt-pack': 'Visibility Pack (€499)', 'price-pack': '<strong>€499 instead of €576</strong>, paid once: a showcase website of up to 5 pages, your Google Business Profile created or cleaned up and 2 Google review plaques (QR + NFC).',
    'aa-open': 'Open the website', 'nav-story': 'About', 'about-more': 'Read my story →', 'aa-tag': 'What it changes', 'aa-title': 'Google gets you found. <em>Your website makes people want to come.</em>', 'aa-sub': 'Your Google listing is still essential. The website takes over when the customer is still hesitating.', 'aa-left': 'Google listing only', 'aa-qtitle': 'The customer still wonders:', 'aa-q1': '“What do they serve?”', 'aa-q2': '“How much does it cost?”', 'aa-q3': '“What kind of place is it?”', 'aa-mid': 'Google listing + website (mockup)', 'aa-p1t': 'Your image, your colours', 'aa-p1': 'People feel the atmosphere before they walk in.', 'aa-p2t': 'Up-to-date menu and prices', 'aa-p2': 'Your real menu, not a photo taken two years ago.', 'aa-p3t': 'Get there in 1 click', 'aa-p3': 'Directions, opening hours and contact always at hand.', 'aa-gonzaz': 'Gonza\'z has no website: its Google listing leads nowhere. Our mockup gives it a page with its menu, its events and its contact details. It is in English so tourists can read it too.', 'aa-note': 'Real Google listings. The websites are mockups we are proposing to them.', 'aa-cta': 'See what it could look like for me',
    'nav-pricing': 'Pricing', 'nav-contact': 'Contact',
    'hero-badge': 'Studio · Web Design',
    'hero-title': 'Websites that<br><em>attract</em><br>customers.',
    'hero-desc': 'We create custom websites — showcase sites, online stores, portfolios — designed to turn your visitors into clients.',
    'hero-btn1': 'Start a project', 'hero-btn2': 'View our work',
    'hero-discover': 'Discover',
    'section-tag-services': 'What we offer', 'section-title-services': 'Our<br>services',
    'section-sub-services': 'Tailored solutions for every need, delivered turnkey.',
    's1-name': 'Showcase Website', 's1-desc': 'A polished, fast website that presents your business and makes people want to come. Already have a site? We redesign it.',
    's2-name': 'Online Store', 's2-desc': 'Sell 24/7. Full e-commerce with stock management, secure payment and dashboards.',
    's3-name': 'Portfolio & Blog', 's3-desc': 'Showcase your work or publish content easily via an intuitive admin interface.',
    's4-name': 'Landing Page', 's4-desc': 'A sharp single page to launch a product, capture leads or promote an event.',
    's5-name': 'Redesign & Maintenance', 's5-desc': 'Is your site outdated? We modernise it, speed it up and keep it running smoothly.',
    's6-name': 'Local SEO & Google', 's6-desc': 'Show up when people search for your trade nearby: a polished Google listing, titles and texts written for your area, visitor tracking.', 's8-name': 'Digital loyalty card', 's8-desc': 'No more forgotten paper cards: your customers keep their card on their phone. A stamp at every visit, a reward at the end, and a message when you have an offer.', 's8-demo': 'See the offer: €34.99/month →', 's9-name': 'Google review plaque (QR + NFC)', 's9-desc': 'Happy customers often forget to leave a review. Placed on the counter or the table, this plaque makes it easy: they tap their phone or scan the code, and your Google review page opens right away. More reviews means more visibility on Google Maps.', 's9-note': '€39 per plaque, with your logo and colours. The same plaque can also lead to your Instagram, your menu or your Wi-Fi.',
    's7-name': 'Logo & Visual Identity', 's7-desc': 'No logo yet? We design yours: a unique logo, your colours and fonts, ready for your website, social media and business cards.', 'opt-loyalty': 'Digital loyalty card', 'opt-plaque': 'Google review plaque (QR + NFC)', 'opt-logo': 'Logo / visual identity',
    'video-sound': 'Turn sound on', 'video-mute': 'Mute',
    'section-tag-process': 'How it works', 'section-title-process': 'Our<br>method',
    'section-sub-process': 'A clear and transparent process from first idea to launch.',
    'step1-title': 'Discovery', 'step1-desc': 'Free call to understand your goals, target audience and budget.',
    'step2-title': 'Quote & Contract', 'step2-desc': 'Detailed proposal, timeline and signature. No surprises.',
    'step3-title': 'Design', 'step3-desc': 'Visual mockups to approve before any development begins.',
    'step4-title': 'Development', 'step4-desc': 'Integration, testing and access to a preview link.',
    'step5-title': 'Go Live', 'step5-desc': 'Deployment, training and 30 days of support included.',
    'section-tag-portfolio': 'Our work', 'section-title-portfolio': 'Portfolio',
    'section-sub-portfolio': 'Our work — and soon yours.',
    'about-tag': 'About me', 'about-title': 'Who\'s behind<br><em style="color:var(--or);font-style:italic;">MBCraft?</em>', 'about-p1': 'I\'m Marouan, a Brussels-based IT developer with a degree in web development.', 'about-p2': 'Many shop owners around me had no proper website, or one that didn\'t reflect who they are. I started by helping them, then went freelance.', 'about-p3': 'I love creating, and that\'s what I do every day: simple, good-looking websites that are genuinely useful to their visitors. I work in French or English, on site in Brussels or remotely.',
    'pf5-type': 'Web app · Bookings & admin panel', 'pf6-type': 'Coffee & brunch · Showcase site', 'pf7-type': 'Latin bar · Showcase site', 'pf1-type': 'Showcase site · 3D', 'pf2-type': 'Next project', 'pf2-name': 'Your site here?<br>Free quote →',
    'section-tag-pricing': 'How much does it cost?',
    'section-title-pricing': 'Free quote<br><em style="color:var(--or);font-style:italic;">& no commitment</em>',
    'section-sub-pricing': 'Clear prices, no surprises.',
    'pr-from': 'from', 'pr-elsewhere': 'Instead of', 'pr-btn': 'Request a quote',
    'pr1-name': 'Essential', 'pr1-desc': 'One complete page: home, services, contact and Google Maps. Mobile-friendly, with a contact form.',
    'pr2-name': 'Showcase', 'pr2-desc': 'Up to 5 pages, custom design, basic Google SEO and training to edit your texts.',
    'pr3-name': 'Shop', 'pr3-desc': 'WooCommerce online shop, up to 20 products, secure online payment.',
    'pr-note': 'Optional maintenance: €15/month. Domain name and hosting not included.',
    'pricing-banner-title': 'A simple conversation is enough',
    'pricing-banner-desc': 'Tell us about your project by message or phone. We\'ll get back to you within 24h with a clear, honest and free estimate. No obligation.',
    'pricing-banner-btn': 'Get my free quote →',
    'pricing-tag': 'What affects the price',
    'p1-name': 'Number of pages', 'p1-desc': 'A 3-page site costs less than a 15-page site with a blog.',
    'p2-name': 'Features', 'p2-desc': 'Online store, booking system, member area: each added feature affects the price.',
    'p3-name': 'Design level', 'p3-desc': 'Simple and effective or high-end with animations? Your choice.',
    'p4-name': 'Content provided', 'p4-desc': 'If you provide texts and photos, it\'s faster. Otherwise we can help create them.',
    'p5-name': 'Deadline', 'p5-desc': 'An urgent project requires more organisation. We usually deliver in 2 to 6 weeks.',
    'p6-name': 'Maintenance', 'p6-desc': '30 days of support included after launch, then optional maintenance: updates, fixes, small changes.',
    'section-tag-contact': 'Let\'s talk about your project', 'section-title-contact': 'Contact',
    'section-sub-contact': 'First conversation free and without commitment.',
    'contact-title': 'Your project deserves a website that delivers.',
    'review-btn': 'Leave a Google review', 'review-footer': 'Leave a review', 'contact-social': 'Follow us', 'contact-desc': 'Whether you have a clear idea or are just starting out, we guide you from A to Z. Describe your project and we\'ll get back to you within 24h.',
    'avis-tag': 'Google reviews', 'avis-title': 'What our<br><em style="color:var(--or);font-style:italic;">clients say</em>', 'avis-sub': 'Rated 5/5 on Google. Reviews are shown in their original language.', 'avis-src': 'Google review',
    'label-firstname': 'First name', 'label-lastname': 'Last name', 'label-phone': 'Phone', 'label-email': 'Email',
    'label-project': 'Project type', 'label-budget': 'Estimated budget', 'label-message': 'Describe your project',
    'placeholder-firstname': 'Your first name', 'placeholder-lastname': 'Your last name', 'placeholder-email': 'Your email address',
    'placeholder-message': 'Tell us about your business, your needs, your timeline...',
    'btn-send': 'Send my request →',
    'form-sending': 'Sending…',
    'form-fallback': 'The form is under maintenance. Call or text us at +32 4 95 94 17 06.',
    'form-success': 'Thank you! Your request has been sent. We\'ll get back to you within 24h.',
    'done-title': 'Message sent', 'done-thanks': 'Thank you for your message and for your trust.', 'done-delay': 'We will get back to you within 24 hours, by email or phone.', 'done-again': 'Send another message',
    'form-error': 'Oops, sending failed. Please try again in a moment.',
    'opt-select': 'Select...', 'opt-vitrine': 'Showcase website', 'opt-ecom': 'Online shop',
    'opt-portfolio': 'Portfolio / Blog', 'opt-landing': 'Landing page', 'opt-refonte': 'Website redesign',
    'opt-seo': 'Local SEO & Google', 'opt-other': 'Other',
    'opt-budget0': 'Select...', 'opt-budget1': 'From €199 – Essential', 'opt-budget2': 'From €399 – Showcase',
    'opt-budget3': 'From €790 – Shop', 'opt-budget4': '€799+', 'opt-budget5': 'To be defined',
    'footer-copy': '© 2026 MBCraft — Custom web design',
    'footer-legal': 'Legal notice', 'footer-privacy': 'Privacy policy',
  },
  nl: {
    'nav-services': 'Diensten', 'nav-method': 'Methode', 'nav-portfolio': 'Portfolio',
    'nav-home': 'Home', 'nav-loyalty': 'Klantenkaart', 'incl-tag': 'Waarvoor u betaalt', 'incl-title': 'Inbegrepen<br><em style="color:var(--or);font-style:italic;">en niet inbegrepen</em>', 'incl-sub': 'Geen onaangename verrassingen: dit krijgt u bij uw website.', 'incl-yes': 'Inbegrepen', 'incl-no': 'Niet inbegrepen', 'incl-y1': 'Een ontwerp dat werkt op gsm, tablet en computer', 'incl-y2': 'Een contactformulier en uw adres op Google Maps', 'incl-y3': 'Het online zetten van uw website', 'incl-y4': 'Een opleiding om uw teksten zelf aan te passen', 'incl-y5': '30 dagen ondersteuning na de lancering', 'incl-y6': 'Een gratis offerte zonder verplichting', 'incl-n1': 'De domeinnaam (uw .be- of .com-adres)', 'incl-n2': 'De hosting van de website', 'incl-n3': 'Onderhoud na de 30 dagen: optioneel, 15 €/maand', 'more-services': 'Bekijk al onze diensten →', 'more-portfolio': 'Bekijk het volledige portfolio →', 'more-pricing': 'Bekijk alle prijsdetails →', 'optin': 'Ik ontvang graag nieuws en aanbiedingen van MBCraft per e-mail. Uitschrijven kan altijd.', 'fact1-t': 'Waar', 'fact1': 'Gevestigd in Brussel', 'fact2-t': 'Talen', 'fact2': 'Frans en Engels', 'fact3-t': 'Aanspreekpunt', 'fact3': 'Eén persoon, van het eerste gesprek tot de lancering', 'fact4-t': 'Antwoord', 'fact4': 'Binnen 24 u, per e-mail, telefoon of WhatsApp', 'services-opt': 'Optioneel, om verder te gaan', 'price-loyalty': '<strong>34,99 €/maand</strong>, installatie inbegrepen: uw kaart in uw kleuren, de scan-app en QR-codes voor de kassa en de tafels.', 'price-plaque': '<strong>39 € per bordje</strong>, gepersonaliseerd met uw logo en kleuren. QR-code + NFC-chip gekoppeld aan uw Google-reviewpagina: de klant scant of houdt zijn telefoon ertegen en de reviewpagina opent. Laat ons weten hoeveel u er nodig hebt, wij antwoorden binnen 24 u.', 'pf-client': 'Klant', 'pf8-type': 'Koffiebrander · Nieuwsbrieven, e-mails, workshops',
    'pk-pill': 'Website + Google-profiel + 2 reviewbordjes: 499 €', 'pk-tag': 'Promo', 'pk-save': 'Bespaar 77 €', 'pk-title': 'Zichtbaarheidspakket: gevonden, goed beoordeeld en gekozen', 'pk-i1': 'Een vitrinewebsite tot 5 pagina\'s', 'pk-i2': 'Uw Google-bedrijfsprofiel aangemaakt of opgefrist', 'pk-i3': '2 Google-reviewbordjes (QR + NFC) met uw logo en kleuren, voor de toonbank en de tafels', 'pk-note': 'Eenmalig betaald, geen abonnement', 'pk-btn': 'Ik wil dit pakket', 'opt-pack': 'Zichtbaarheidspakket (499 €)', 'price-pack': '<strong>499 € in plaats van 576 €</strong>, eenmalig betaald: vitrinewebsite tot 5 pagina\'s, Google-bedrijfsprofiel aangemaakt of opgefrist en 2 Google-reviewbordjes (QR + NFC).',
    'aa-open': 'Open de website', 'nav-story': 'Over mij', 'about-more': 'Lees mijn verhaal →', 'aa-tag': 'Wat het verandert', 'aa-title': 'Google laat u vinden. <em>Uw website doet mensen langskomen.</em>', 'aa-sub': 'Uw Google-fiche blijft onmisbaar. De website neemt het over wanneer de klant nog twijfelt.', 'aa-left': 'Alleen een Google-fiche', 'aa-qtitle': 'De klant vraagt zich nog af:', 'aa-q1': '“Wat eet je er?”', 'aa-q2': '“Hoeveel kost het?”', 'aa-q3': '“Wat voor zaak is het?”', 'aa-mid': 'Google-fiche + website (ontwerp)', 'aa-p1t': 'Uw imago, uw kleuren', 'aa-p1': 'Men voelt de sfeer nog voor men binnenstapt.', 'aa-p2t': 'Actuele kaart en prijzen', 'aa-p2': 'Uw echte kaart, geen foto van twee jaar geleden.', 'aa-p3t': 'In 1 klik ter plaatse', 'aa-p3': 'Route, openingsuren en contact altijd bij de hand.', 'aa-gonzaz': 'Gonza\'z heeft geen website: de Google-fiche leidt nergens naartoe. Ons ontwerp geeft de zaak een pagina met de kaart, de avonden en de contactgegevens. Ze is in het Engels zodat ook toeristen ze kunnen lezen.', 'aa-note': 'Echte Google-fiches. De websites zijn ontwerpen die wij hen voorstellen.', 'aa-cta': 'Bekijk wat het voor mij zou geven',
    'nav-pricing': 'Prijzen', 'nav-contact': 'Contact',
    'hero-badge': 'Studio · Webdesign',
    'hero-title': 'Websites die<br><em>klanten</em><br>aantrekken.',
    'hero-desc': 'Wij maken websites op maat — visitekaartjes, webshops, portfolio\'s — ontworpen om bezoekers in klanten te omzetten.',
    'hero-btn1': 'Project starten', 'hero-btn2': 'Ons werk bekijken',
    'hero-discover': 'Ontdekken',
    'section-tag-services': 'Wat wij aanbieden', 'section-title-services': 'Onze<br>diensten',
    'section-sub-services': 'Oplossingen op maat voor elke behoefte, sleutelklaar geleverd.',
    's1-name': 'Visitekaartjesite', 's1-desc': 'Een verzorgde, snelle website die uw zaak voorstelt en mensen doet langskomen. Hebt u al een site? Wij vernieuwen hem.',
    's2-name': 'Webshop', 's2-desc': 'Verkoop 24/7. Volledige e-commerce met voorraadbeheer, veilige betaling en dashboards.',
    's3-name': 'Portfolio & Blog', 's3-desc': 'Toon uw werk of publiceer eenvoudig content via een intuïtieve beheerdersomgeving.',
    's4-name': 'Landingspagina', 's4-desc': 'Een krachtige enkele pagina om een product te lanceren, leads te verzamelen of een evenement te promoten.',
    's5-name': 'Redesign & Onderhoud', 's5-desc': 'Is uw site verouderd? Wij moderniseren, versnellen en zorgen voor een soepele werking.',
    's6-name': 'Vindbaar op Google', 's6-desc': 'Gevonden worden wanneer men uw vak in de buurt zoekt: een verzorgde Google-fiche, titels en teksten voor uw wijk, opvolging van bezoekers.', 's8-name': 'Digitale klantenkaart', 's8-desc': 'Geen vergeten papieren kaarten meer: uw klanten hebben hun kaart op hun telefoon. Een stempel bij elk bezoek, een beloning op het einde, en een bericht wanneer u een aanbieding heeft.', 's8-demo': 'Bekijk het aanbod: € 34,99/maand →', 's9-name': 'Google-reviewbordje (QR + NFC)', 's9-desc': 'Tevreden klanten vergeten vaak een review achter te laten. Op de toog of op tafel maakt dit bordje het makkelijk: ze houden hun telefoon ertegen of scannen de code, en uw Google-reviewpagina opent meteen. Meer reviews betekent meer zichtbaarheid op Google Maps.', 's9-note': '39 € per bordje, met uw logo en kleuren. Hetzelfde bordje kan ook naar uw Instagram, uw menu of uw wifi leiden.',
    's7-name': 'Logo & huisstijl', 's7-desc': 'Nog geen logo? Wij ontwerpen het voor u: een uniek logo, uw kleuren en lettertypes, klaar voor uw website, sociale media en visitekaartjes.', 'opt-loyalty': 'Digitale klantenkaart', 'opt-plaque': 'Google-reviewbordje (QR + NFC)', 'opt-logo': 'Logo / huisstijl',
    'video-sound': 'Geluid aan', 'video-mute': 'Geluid uit',
    'section-tag-process': 'Hoe het werkt', 'section-title-process': 'Onze<br>methode',
    'section-sub-process': 'Een helder en transparant proces van eerste idee tot lancering.',
    'step1-title': 'Ontdekking', 'step1-desc': 'Gratis gesprek om uw doelen, doelgroep en budget te begrijpen.',
    'step2-title': 'Offerte & Contract', 'step2-desc': 'Gedetailleerd voorstel, planning en ondertekening. Geen verrassingen.',
    'step3-title': 'Design', 'step3-desc': 'Visuele mockups ter goedkeuring vóór de ontwikkeling begint.',
    'step4-title': 'Ontwikkeling', 'step4-desc': 'Integratie, testen en toegang tot een voorbeeldlink.',
    'step5-title': 'Online zetten', 'step5-desc': 'Lancering, opleiding en 30 dagen support inbegrepen.',
    'section-tag-portfolio': 'Ons werk', 'section-title-portfolio': 'Portfolio',
    'section-sub-portfolio': 'Onze realisaties — en binnenkort de uwe.',
    'about-tag': 'Over mij', 'about-title': 'Wie zit er<br><em style="color:var(--or);font-style:italic;">achter MBCraft?</em>', 'about-p1': 'Ik ben Marouan, informaticus uit Brussel met een diploma in webontwikkeling.', 'about-p2': 'In mijn omgeving hadden veel handelaars geen echte website, of een site die niet bij hen paste. Ik ben begonnen met hen te helpen en heb daarna de stap gezet als freelancer.', 'about-p3': 'Ik hou van creëren, en dat doe ik elke dag: eenvoudige, mooie websites die echt nuttig zijn voor hun bezoekers. Ik werk in het Frans of het Engels, ter plaatse in Brussel of op afstand.',
    'pf5-type': 'Webapplicatie · Reservaties & adminpaneel', 'pf6-type': 'Coffee & brunch · Visitekaartjesite', 'pf7-type': 'Latin bar · Visitekaartjesite', 'pf1-type': 'Visitekaartjesite · 3D', 'pf2-type': 'Volgend project', 'pf2-name': 'Uw site hier?<br>Gratis offerte →',
    'section-tag-pricing': 'Hoeveel kost het?',
    'section-title-pricing': 'Gratis offerte<br><em style="color:var(--or);font-style:italic;">& vrijblijvend</em>',
    'section-sub-pricing': 'Duidelijke prijzen, zonder verrassingen.',
    'pr-from': 'vanaf', 'pr-elsewhere': 'In plaats van', 'pr-btn': 'Offerte aanvragen',
    'pr1-name': 'Essentieel', 'pr1-desc': 'Eén volledige pagina: home, diensten, contact en Google Maps. Mobielvriendelijk, met contactformulier.',
    'pr2-name': 'Vitrine', 'pr2-desc': 'Tot 5 pagina\'s, design op maat, basis-SEO voor Google en opleiding om uw teksten aan te passen.',
    'pr3-name': 'Webshop', 'pr3-desc': 'WooCommerce-webshop, tot 20 producten, veilige online betaling.',
    'pr-note': 'Onderhoud optioneel: €15/maand. Domeinnaam en hosting niet inbegrepen.',
    'pricing-banner-title': 'Een eenvoudig gesprek volstaat',
    'pricing-banner-desc': 'Beschrijf uw project per bericht of telefoon. Wij antwoorden binnen 24u met een duidelijke, eerlijke en gratis schatting. Geen verplichtingen.',
    'pricing-banner-btn': 'Mijn gratis offerte →',
    'pricing-tag': 'Wat de prijs beïnvloedt',
    'p1-name': 'Aantal pagina\'s', 'p1-desc': 'Een site van 3 pagina\'s kost minder dan een site van 15 pagina\'s met blog.',
    'p2-name': 'Functionaliteiten', 'p2-desc': 'Webshop, reserveringssysteem, ledenzone: elke extra functie beïnvloedt de prijs.',
    'p3-name': 'Designniveau', 'p3-desc': 'Eenvoudig en doeltreffend of high-end met animaties? Uw keuze.',
    'p4-name': 'Aangeleverde content', 'p4-desc': 'Als u teksten en foto\'s aanlevert, gaat het sneller. Anders kunnen wij helpen.',
    'p5-name': 'Gewenste deadline', 'p5-desc': 'Een dringend project vraagt meer organisatie. Wij leveren meestal in 2 à 6 weken.',
    'p6-name': 'Onderhoud', 'p6-desc': '30 dagen support inbegrepen na de lancering, daarna optioneel onderhoud: updates, correcties, kleine aanpassingen.',
    'section-tag-contact': 'Laten we praten over uw project', 'section-title-contact': 'Contact',
    'section-sub-contact': 'Eerste gesprek gratis en vrijblijvend.',
    'contact-title': 'Uw project verdient een website die resultaten levert.',
    'review-btn': 'Laat een Google-review achter', 'review-footer': 'Review schrijven', 'contact-social': 'Volg ons', 'contact-desc': 'Of u nu een duidelijk idee heeft of net begint, wij begeleiden u van A tot Z. Beschrijf uw project en wij nemen binnen 24u contact op.',
    'avis-tag': 'Google-reviews', 'avis-title': 'Wat onze<br><em style="color:var(--or);font-style:italic;">klanten zeggen</em>', 'avis-sub': 'Score van 5/5 op Google. Reviews in de originele taal.', 'avis-src': 'Google-review',
    'label-firstname': 'Voornaam', 'label-lastname': 'Achternaam', 'label-phone': 'Telefoon', 'label-email': 'E-mail',
    'label-project': 'Type project', 'label-budget': 'Geschat budget', 'label-message': 'Beschrijf uw project',
    'placeholder-firstname': 'Uw voornaam', 'placeholder-lastname': 'Uw achternaam', 'placeholder-email': 'Uw e-mailadres',
    'placeholder-message': 'Vertel ons over uw bedrijf, uw behoeften, uw deadline...',
    'btn-send': 'Mijn aanvraag versturen →',
    'form-sending': 'Bezig met verzenden…',
    'form-fallback': 'Het formulier is in onderhoud. Bel of sms ons op +32 4 95 94 17 06.',
    'form-success': 'Bedankt! Uw aanvraag is verzonden. Wij antwoorden binnen 24u.',
    'done-title': 'Bericht verzonden', 'done-thanks': 'Bedankt voor uw bericht en uw vertrouwen.', 'done-delay': 'Wij antwoorden binnen 24u, per e-mail of telefonisch.', 'done-again': 'Nog een bericht sturen',
    'form-error': 'Oeps, het verzenden is mislukt. Probeer het zo meteen opnieuw.',
    'opt-select': 'Selecteer...', 'opt-vitrine': 'Visitekaartjesite', 'opt-ecom': 'Webshop',
    'opt-portfolio': 'Portfolio / Blog', 'opt-landing': 'Landingspagina', 'opt-refonte': 'Redesign bestaande site',
    'opt-seo': 'Vindbaar op Google', 'opt-other': 'Andere',
    'opt-budget0': 'Selecteer...', 'opt-budget1': 'Vanaf €199 – Essentieel', 'opt-budget2': 'Vanaf €399 – Vitrine',
    'opt-budget3': 'Vanaf €790 – Webshop', 'opt-budget4': '+ €799', 'opt-budget5': 'Nog te bepalen',
    'footer-copy': '© 2026 MBCraft — Webdesign op maat',
    'footer-legal': 'Wettelijke vermeldingen', 'footer-privacy': 'Privacybeleid',
  },
  ar: {
    'nav-services': 'الخدمات', 'nav-method': 'طريقتنا', 'nav-portfolio': 'أعمالنا',
    'nav-pricing': 'الأسعار', 'nav-contact': 'اتصل بنا',
    'hero-badge': 'استوديو · تصميم مواقع الويب',
    'hero-title': 'مواقع<br><em>تجذب</em><br>الزبائن.',
    'hero-desc': 'نصمّم مواقع ويب حسب الطلب — مواقع تعريفية، متاجر إلكترونية، معارض أعمال — مصمّمة لتحويل زوّارك إلى عملاء.',
    'hero-btn1': 'ابدأ مشروعك', 'hero-btn2': 'شاهد أعمالنا',
    'hero-discover': 'اكتشف',
    'section-tag-services': 'ماذا نقدّم', 'section-title-services': 'خدماتنا',
    'section-sub-services': 'حلول مناسبة لكل احتياج، تُسلَّم جاهزة للاستخدام.',
    's1-name': 'موقع تعريفي', 's1-desc': 'قدّم نشاطك بأناقة. موقع متقن وسريع ومهيّأ لمحركات البحث.',
    's2-name': 'متجر إلكتروني', 's2-desc': 'بِع على مدار الساعة. متجر متكامل مع إدارة المخزون والدفع الآمن ولوحات المتابعة.',
    's3-name': 'معرض أعمال ومدوّنة', 's3-desc': 'اعرض أعمالك أو انشر محتواك بسهولة عبر لوحة تحكم بسيطة.',
    's4-name': 'صفحة هبوط', 's4-desc': 'صفحة واحدة قوية لإطلاق منتج، أو جمع العملاء المحتملين، أو الترويج لحدث.',
    's5-name': 'تجديد وصيانة', 's5-desc': 'موقعك أصبح قديماً؟ نجدّده ونسرّعه ونضمن عمله بشكل جيد على المدى الطويل.',
    's6-name': 'الظهور على Google', 's6-desc': 'اظهر على Google. تدقيق وتحسين تقني ومتابعة أداء موقعك.',
    's7-name': 'الشعار والهوية البصرية', 's7-desc': 'ليس لديك شعار بعد؟ نصمّم لك شعاراً فريداً مع ألوانك وخطوطك، جاهزاً لموقعك وشبكات التواصل وبطاقات العمل.', 'opt-logo': 'شعار / هوية بصرية',
    'video-sound': 'تشغيل الصوت', 'video-mute': 'كتم الصوت',
    'section-tag-process': 'كيف نعمل', 'section-title-process': 'طريقتنا',
    'section-sub-process': 'مراحل واضحة وشفّافة من الفكرة الأولى إلى إطلاق الموقع.',
    'step1-title': 'التعارف', 'step1-desc': 'مكالمة مجانية لفهم أهدافك وجمهورك وميزانيتك.',
    'step2-title': 'عرض السعر والعقد', 'step2-desc': 'عرض مفصّل وجدول زمني وتوقيع. بدون مفاجآت.',
    'step3-title': 'التصميم', 'step3-desc': 'نماذج مرئية توافق عليها قبل بدء البرمجة.',
    'step4-title': 'البرمجة', 'step4-desc': 'التنفيذ والاختبار ورابط لمعاينة موقعك.',
    'step5-title': 'الإطلاق', 'step5-desc': 'نشر الموقع، تدريب، و30 يوماً من الدعم مشمولة.',
    'section-tag-portfolio': 'أعمالنا', 'section-title-portfolio': 'أعمالنا',
    'section-sub-portfolio': 'أعمالنا — وقريباً موقعك أنت.',
    'pf1-type': 'موقع تعريفي · ثلاثي الأبعاد', 'pf2-type': 'المشروع القادم', 'pf2-name': 'موقعك هنا؟<br>عرض سعر مجاني ←',
    'section-tag-pricing': 'كم التكلفة؟',
    'section-title-pricing': 'عرض سعر مجاني<br><em style="color:var(--or);font-style:normal;">وبدون التزام</em>',
    'section-sub-pricing': 'أسعار واضحة، بدون مفاجآت.',
    'pr-from': 'ابتداءً من', 'pr-elsewhere': 'بدلاً من', 'pr-btn': 'اطلب عرض سعر',
    'pr1-name': 'الأساسي', 'pr1-desc': 'صفحة واحدة متكاملة: الرئيسية، الخدمات، التواصل وخريطة Google. متوافقة مع الهاتف، مع نموذج تواصل.',
    'pr2-name': 'التعريفي', 'pr2-desc': 'حتى 5 صفحات، تصميم حسب الطلب، تهيئة أساسية لـGoogle وتدريب لتعديل نصوصك.',
    'pr3-name': 'المتجر', 'pr3-desc': 'متجر إلكتروني WooCommerce، حتى 20 منتجاً، مع دفع إلكتروني آمن.',
    'pr-note': 'الصيانة اختيارية: 15 € شهرياً. اسم النطاق والاستضافة غير مشمولين.',
    'pricing-banner-title': 'محادثة بسيطة تكفي',
    'pricing-banner-desc': 'صِف لنا مشروعك برسالة أو مكالمة. نردّ عليك خلال 24 ساعة بتقدير واضح وصادق ومجاني. بدون أي التزام.',
    'pricing-banner-btn': 'اطلب عرض السعر ←',
    'pricing-tag': 'ما الذي يحدّد السعر',
    'p1-name': 'عدد الصفحات', 'p1-desc': 'موقع من 3 صفحات أقل تكلفة من موقع من 15 صفحة مع مدوّنة.',
    'p2-name': 'الخصائص', 'p2-desc': 'متجر إلكتروني، نظام حجز، مساحة أعضاء: كل خاصية إضافية تؤثّر على السعر.',
    'p3-name': 'مستوى التصميم', 'p3-desc': 'تصميم بسيط وفعّال أم موقع راقٍ مع مؤثرات حركية؟ الاختيار لك.',
    'p4-name': 'المحتوى', 'p4-desc': 'إذا وفّرت النصوص والصور يكون العمل أسرع. وإلا يمكننا مساعدتك في إعدادها.',
    'p5-name': 'المدة المطلوبة', 'p5-desc': 'المشروع المستعجل يتطلب تنظيماً أكبر. عادةً نسلّم خلال 2 إلى 6 أسابيع.',
    'p6-name': 'الصيانة', 'p6-desc': '30 يوماً من الدعم مشمولة بعد الإطلاق، ثم صيانة اختيارية: تحديثات، تصحيحات وتعديلات صغيرة.',
    'section-tag-contact': 'لنتحدّث عن مشروعك', 'section-title-contact': 'اتصل بنا',
    'section-sub-contact': 'المحادثة الأولى مجانية وبدون التزام.',
    'contact-title': 'مشروعك يستحق موقعاً في المستوى.',
    'review-btn': 'اترك تقييمًا على Google', 'review-footer': 'اترك تقييمًا', 'contact-social': 'تابعونا', 'contact-desc': 'سواء كانت لديك فكرة واضحة أو كنت في البداية، نرافقك من الألف إلى الياء. صِف لنا مشروعك وسنتواصل معك خلال 24 ساعة.',
    'label-firstname': 'الاسم', 'label-lastname': 'اللقب', 'label-phone': 'الهاتف (اختياري)', 'label-email': 'البريد الإلكتروني',
    'label-project': 'نوع المشروع', 'label-budget': 'الميزانية التقريبية', 'label-message': 'صِف مشروعك',
    'placeholder-firstname': 'أحمد', 'placeholder-lastname': 'العلوي', 'placeholder-email': 'ahmed@exemple.be',
    'placeholder-message': 'حدّثنا عن نشاطك واحتياجاتك والمدة التي تناسبك...',
    'btn-send': 'أرسل طلبي ←',
    'form-sending': 'جارٍ الإرسال…',
    'form-fallback': 'النموذج قيد الصيانة. اتصل بنا أو أرسل رسالة نصية إلى <span dir="ltr">+32 4 95 94 17 06</span>.',
    'form-success': 'شكراً! تم إرسال طلبك بنجاح. سنردّ عليك خلال 24 ساعة.',
    'form-error': 'عذراً، لم يتم الإرسال. حاول مرة أخرى بعد قليل.',
    'opt-select': 'اختر...', 'opt-vitrine': 'موقع تعريفي', 'opt-ecom': 'متجر إلكتروني',
    'opt-portfolio': 'معرض أعمال / مدوّنة', 'opt-landing': 'صفحة هبوط', 'opt-refonte': 'تجديد موقع موجود',
    'opt-seo': 'صيانة / الظهور على Google', 'opt-other': 'أخرى',
    'opt-budget0': 'اختر...', 'opt-budget1': 'أقل من 500 €', 'opt-budget2': '399 – 790 €',
    'opt-budget3': '800 – 1500 €', 'opt-budget4': 'أكثر من 1500 €', 'opt-budget5': 'لم تُحدَّد بعد',
    'footer-copy': '© 2026 MBCraft — تصميم مواقع ويب حسب الطلب',
    'footer-legal': 'الإشعارات القانونية', 'footer-privacy': 'سياسة الخصوصية',
  }
};

function setLang(lang) {
  const t = translations[lang];
  const set = (key, html) => {
    document.querySelectorAll(`[data-i18n="${key}"]`).forEach(el => { el.innerHTML = html; });
  };
  const setPlaceholder = (key, val) => {
    const el = document.querySelector(`[data-i18n-placeholder="${key}"]`);
    if (el) el.placeholder = val;
  };
  Object.keys(t).forEach(key => {
    if (key.startsWith('placeholder-')) setPlaceholder(key.replace('placeholder-', ''), t[key]);
    else set(key, t[key]);
  });
  // Boutons actifs
  document.querySelectorAll('.lang').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === lang);
  });
  // Arabe : texte de droite à gauche et police adaptée
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle('lang-ar', lang === 'ar');
  localStorage.setItem('lang', lang);
}

document.querySelectorAll('.lang').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    setLang(el.dataset.lang);
  });
});

// Langue par défaut
if (!['fr', 'en', 'nl'].includes(localStorage.getItem('lang'))) localStorage.setItem('lang', 'fr');
setLang(localStorage.getItem('lang'));

// Type de projet choisi d'avance depuis un lien (contact.html?type=fidelite)
{
  const t = new URLSearchParams(location.search).get('type');
  const map = { fidelite: 'opt-loyalty', plaquette: 'opt-plaque', pack: 'opt-pack' };
  const opt = map[t] && document.querySelector(`select[name="type_projet"] option[data-i18n="${map[t]}"]`);
  if (opt) opt.selected = true;
}

// Budget : caché pour la carte de fidélité et la plaquette (ce ne sont pas des prix de site)
{
  const type = document.querySelector('select[name="type_projet"]');
  const budget = document.querySelector('select[name="budget"]');
  if (type && budget) {
    const group = budget.closest('.form-group');
    const sync = () => {
      const key = type.options[type.selectedIndex].dataset.i18n;
      const infoKey = { 'opt-loyalty': 'price-loyalty', 'opt-plaque': 'price-plaque', 'opt-pack': 'price-pack' }[key];
      const hide = !!infoKey;
      group.hidden = hide;
      if (hide) budget.selectedIndex = 0;
      const info = document.getElementById('price-info');
      if (info) {
        const lang = localStorage.getItem('lang') || 'fr';
        info.hidden = !hide;
        if (hide) info.innerHTML = (translations[lang] || translations.fr)[infoKey] || translations.fr[infoKey];
      }
    };
    type.addEventListener('change', sync);
    document.querySelectorAll('.lang').forEach(l => l.addEventListener('click', () => setTimeout(sync)));
    sync();
  }
}

document.addEventListener('DOMContentLoaded', () => {

/* ── HAMBURGER ── */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-menu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
    document.body.classList.toggle('menu-open', navMenu.classList.contains('open'));
  });
  navMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
}

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity   = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

// Avec GSAP, les apparitions sont gérées par cinematic.js
if (!window.gsap) {
  document.querySelectorAll('.service-card, .process-step, .portfolio-item').forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    revealObserver.observe(el);
  });
}


/* ── FORMULAIRE DE CONTACT (Web3Forms) ── */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const status = contactForm.querySelector('.form-status');
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const msg = key => translations[localStorage.getItem('lang') || 'fr'][key];
  const done = document.getElementById('form-done');
  if (done) done.querySelector('.form-done-again').addEventListener('click', () => {
    done.hidden = true; contactForm.hidden = false;
    contactForm.querySelector('.form-group input')?.focus();
  });

  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = Object.fromEntries(new FormData(contactForm));
    if (data.access_key === 'WEB3FORMS_ACCESS_KEY') {
      // Formulaire pas encore branché : on oriente vers le téléphone
      status.className = 'form-status is-error';
      status.textContent = msg('form-fallback');
      return;
    }
    data.newsletter = data.newsletter ? 'OUI, accepte de recevoir les nouveautés' : 'Non';
    contactForm.querySelectorAll('select').forEach(sel => {
      data[sel.name] = sel.selectedIndex > 0 ? sel.options[sel.selectedIndex].text : '—';
    });

    submitBtn.disabled = true;
    status.className = 'form-status';
    status.textContent = msg('form-sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      contactForm.reset();
      status.className = 'form-status';
      status.textContent = '';
      contactForm.hidden = true;
      if (done) { done.hidden = false; done.focus(); }
    } catch (err) {
      status.classList.add('is-error');
      status.textContent = msg('form-error');
    } finally {
      submitBtn.disabled = false;
    }
  });
}

}); // fin DOMContentLoaded

/* ── Vidéo « de A à Z » : bonne version selon l'écran et la langue, lecture quand elle est visible ── */
(function () {
  const v = document.getElementById('az-video'), btn = document.getElementById('az-sound');
  if (!v) return;
  const mob = window.matchMedia('(max-width: 700px)').matches;
  const curLang = () => localStorage.getItem('lang') || 'fr';
  const file = (ext, lang) => 'video/de-a-a-z' + (mob ? '-mobile' : '') + (lang === 'fr' ? '' : '-' + lang) + '.' + ext;
  let loaded = null, visible = false;
  const setPoster = () => { v.poster = file('jpg', curLang()); };
  const load = () => {
    const lang = curLang(); if (loaded === lang) return;
    v.src = file('mp4', lang); loaded = lang;
    if (visible) v.play().catch(() => {});
  };
  setPoster();
  let userPaused = false;
  const io = new IntersectionObserver(es => es.forEach(e => {
    visible = e.isIntersecting;
    if (visible) { load(); if (!userPaused) v.play().catch(() => {}); } else v.pause();
  }), { threshold: .35 });
  // Pause / lecture : bouton ou toucher la vidéo
  const playBtn = document.getElementById('az-play'), box = v.parentElement;
  const syncPlay = () => {
    box.classList.toggle('paused', userPaused);
    const l = curLang();
    if (playBtn) playBtn.setAttribute('aria-label', userPaused ? (l === 'nl' ? 'Afspelen' : l === 'en' ? 'Play' : 'Lecture') : 'Pause');
  };
  const togglePlay = () => {
    load();
    if (v.paused) { userPaused = false; v.play().catch(() => {}); } else { userPaused = true; v.pause(); }
    syncPlay();
  };
  if (playBtn) playBtn.addEventListener('click', e => { e.stopPropagation(); togglePlay(); });
  v.addEventListener('click', togglePlay);
  const big = box.querySelector('.az-big-play');
  if (big) big.addEventListener('click', togglePlay);
  io.observe(v);
  const label = () => {
    btn.querySelector('span').textContent = translations[curLang()][v.muted ? 'video-sound' : 'video-mute'];
    btn.classList.toggle('on', !v.muted);
  };
  btn.addEventListener('click', () => {
    load(); v.muted = !v.muted;
    if (!v.muted) { v.currentTime = 0; userPaused = false; v.play().catch(() => {}); syncPlay(); }
    label();
  });
  document.querySelectorAll('.lang').forEach(el => el.addEventListener('click', () => setTimeout(() => {
    label(); setPoster(); if (loaded) load();
  }, 0)));
})();

// Cartes agrandies au toucher : services et « Ce qui influence le prix »
(function () {
  const cards = document.querySelectorAll('.services-grid .service-card, #tarifs .service-card');
  if (!cards.length) return;
  const hint = '<span class="card-zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>';
  let modal = null, last = null;
  const close = () => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.classList.remove('card-modal-on');
    const m = modal; modal = null;
    setTimeout(() => m.remove(), 200);
    if (last) last.focus({ preventScroll: true });
  };
  const open = card => {
    last = card;
    const lang = document.documentElement.lang;
    const closeLabel = lang === 'nl' ? 'Sluiten' : lang === 'en' ? 'Close' : 'Fermer';
    modal = document.createElement('div');
    modal.className = 'card-modal';
    modal.innerHTML = '<div class="card-modal-box" role="dialog" aria-modal="true"><button type="button" class="card-modal-close" aria-label="' + closeLabel + '">&times;</button></div>';
    const box = modal.firstChild;
    const copy = card.cloneNode(true);
    copy.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    while (copy.firstChild) box.appendChild(copy.firstChild);
    modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.card-modal-close')) close(); });
    document.body.appendChild(modal);
    document.body.classList.add('card-modal-on');
    requestAnimationFrame(() => modal.classList.add('open'));
    box.querySelector('.card-modal-close').focus({ preventScroll: true });
  };
  cards.forEach(card => {
    if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
    card.insertAdjacentHTML('beforeend', hint);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('click', e => { if (!e.target.closest('a')) open(card); });
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); } });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

// Maquettes vivantes : le site de démo affiché en taille téléphone (390 px) et réduit pour tenir dans le cadre.
// Un clic sur un lien du site l'ouvre dans un nouvel onglet.
{
  const frames = document.querySelectorAll('.ll-frame');
  const fit = () => frames.forEach(f => {
    const box = f.parentElement, k = box.clientWidth / 390;
    f.style.transform = `scale(${k})`;
    f.style.height = (box.clientHeight / k) + 'px';
  });
  frames.forEach(f => f.addEventListener('load', () => {
    try {
      const d = f.contentDocument;
      if (d && !d.querySelector('base[target]')) { const b = d.createElement('base'); b.target = '_blank'; d.head.prepend(b); }
    } catch (_) {}
  }));
  if (frames.length) { fit(); addEventListener('resize', fit); }
}

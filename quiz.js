/* ── Quiz « Quel site vous faut-il ? » : 4 questions, formule conseillée, demande de contact ── */
(function () {
  const root = document.getElementById('mbq');
  if (!root) return;
  const KEY = 'c78dafa2-905e-450a-adbe-e74f7b208c8d'; // même clé Web3Forms que le formulaire de contact

  const T = {
    fr: {
      tag: 'Quiz · 30 secondes', title: 'Quel site vous faut-il ?',
      intro: 'Quatre questions, 30 secondes : vous savez quelle formule vous convient et à partir de combien. Ensuite, on vous recontacte gratuitement.',
      skip: 'Passer le quiz et voir le site ↓',
      pack: ['Promo', 'Pack site + fiche Google + 2 plaquettes avis : 499 € au lieu de 576 €'],
      qn: (i, n) => `Question ${i} sur ${n}`, back: '← Retour', result: 'Votre résultat', advice: 'On vous conseille la formule', from: 'dès',
      note: 'Maintenance en option : 15 €/mois. Nom de domaine et hébergement non inclus.',
      shop: k => `La vente en ligne demande la formule Boutique (dès 790 €). Avec votre budget, on peut commencer par la formule ${k} et ajouter la boutique plus tard. Parlons-en.`,
      cta: 'Être recontacté gratuitement', coords: 'Vos coordonnées',
      first: 'Prénom', last: 'Nom', email: 'E-mail', phone: 'Téléphone', msg: 'Un mot sur votre projet (facultatif)', send: 'Envoyer ma demande', sending: 'Envoi…',
      errName: 'Indiquez votre prénom et votre nom.', errContact: 'Indiquez un e-mail ou un téléphone valide pour qu’on puisse vous recontacter.',
      errSend: 'L’envoi n’a pas marché. Écrivez-nous à contact@mbcraft.be ou appelez le +32 495 94 17 06.',
      thanks: 'Merci !', thanksTxt: 'Votre demande est bien arrivée. On vous recontacte rapidement.', again: 'Refaire le quiz',
      Q: [
        ['Activité', 'Vous faites quoi ?', ['Restaurant / café', 'Coiffure / beauté', 'Artisan / bâtiment', 'Commerce / boutique', 'Coach / indépendant', 'Autre']],
        ['Site actuel', 'Vous avez déjà un site ?', ['Non, rien du tout', 'Oui, mais il est vieux', 'Oui, mais il ne ramène personne', 'Juste Facebook / Instagram']],
        ['Objectif', 'Vous voulez surtout…', ['Être trouvé sur Google', 'Présenter mon activité simplement', 'Montrer mes réalisations', 'Vendre en ligne']],
        ['Budget', 'Votre budget à peu près ?', ['Moins de 300 €', '300 à 600 €', '600 à 1 000 €', 'Plus de 1 000 €', 'Je ne sais pas']]
      ],
      P: {
        ess: ['Essentiel', ['Une page complète : accueil, services, contact', 'Google Maps intégré', 'Adapté au mobile', 'Formulaire de contact']],
        vit: ['Vitrine', ['Jusqu’à 5 pages', 'Design à votre image', 'Référencement Google de base', 'Formation pour modifier vos textes']],
        bou: ['Boutique', ['Boutique en ligne jusqu’à 20 produits', 'Paiement en ligne sécurisé', 'Adaptée au mobile']]
      }
    },
    nl: {
      tag: 'Quiz · 30 seconden', title: 'Welke website heeft u nodig?',
      intro: 'Vier vragen, 30 seconden: u weet welke formule bij u past en vanaf welke prijs. Daarna nemen we gratis contact met u op.',
      skip: 'Quiz overslaan en de site bekijken ↓',
      pack: ['Promo', 'Pakket website + Google-profiel + 2 reviewbordjes: 499 € in plaats van 576 €'],
      qn: (i, n) => `Vraag ${i} van ${n}`, back: '← Terug', result: 'Uw resultaat', advice: 'Wij raden u de formule aan', from: 'vanaf',
      note: 'Onderhoud optioneel: €15/maand. Domeinnaam en hosting niet inbegrepen.',
      shop: k => `Online verkopen vraagt de formule Webshop (vanaf €790). Met uw budget kunnen we starten met de formule ${k} en de webshop later toevoegen. Laten we erover praten.`,
      cta: 'Gratis teruggebeld worden', coords: 'Uw gegevens',
      first: 'Voornaam', last: 'Achternaam', email: 'E-mail', phone: 'Telefoon', msg: 'Een woordje over uw project (optioneel)', send: 'Aanvraag versturen', sending: 'Bezig…',
      errName: 'Vul uw voornaam en achternaam in.', errContact: 'Vul een geldig e-mailadres of telefoonnummer in zodat we u kunnen contacteren.',
      errSend: 'Het versturen is mislukt. Mail ons op contact@mbcraft.be of bel +32 495 94 17 06.',
      thanks: 'Bedankt!', thanksTxt: 'Uw aanvraag is goed aangekomen. We nemen snel contact met u op.', again: 'Quiz opnieuw doen',
      Q: [
        ['Activiteit', 'Wat doet u?', ['Restaurant / café', 'Kapper / schoonheid', 'Vakman / bouw', 'Winkel / handel', 'Coach / zelfstandige', 'Andere']],
        ['Huidige site', 'Heeft u al een website?', ['Nee, helemaal niets', 'Ja, maar hij is verouderd', 'Ja, maar hij brengt niemand binnen', 'Alleen Facebook / Instagram']],
        ['Doel', 'U wilt vooral…', ['Gevonden worden op Google', 'Mijn zaak eenvoudig voorstellen', 'Mijn realisaties tonen', 'Online verkopen']],
        ['Budget', 'Uw budget ongeveer?', ['Minder dan €300', '€300 tot €600', '€600 tot €1.000', 'Meer dan €1.000', 'Ik weet het niet']]
      ],
      P: {
        ess: ['Essentieel', ['Eén volledige pagina: home, diensten, contact', 'Google Maps geïntegreerd', 'Mobielvriendelijk', 'Contactformulier']],
        vit: ['Vitrine', ['Tot 5 pagina’s', 'Design naar uw smaak', 'Basis Google-vindbaarheid', 'Opleiding om uw teksten aan te passen']],
        bou: ['Webshop', ['Webshop tot 20 producten', 'Veilige online betaling', 'Mobielvriendelijk']]
      }
    },
    en: {
      tag: 'Quiz · 30 seconds', title: 'Which website do you need?',
      intro: 'Four questions, 30 seconds: you’ll know which package suits you and from what price. Then we’ll get back to you, free of charge.',
      skip: 'Skip the quiz and see the site ↓',
      pack: ['Special offer', 'Website + Google profile + 2 review plaques: €499 instead of €576'],
      qn: (i, n) => `Question ${i} of ${n}`, back: '← Back', result: 'Your result', advice: 'We recommend the package', from: 'from',
      note: 'Optional maintenance: €15/month. Domain name and hosting not included.',
      shop: k => `Selling online needs the Shop package (from €790). With your budget, we can start with the ${k} package and add the shop later. Let’s talk.`,
      cta: 'Get a free callback', coords: 'Your details',
      first: 'First name', last: 'Last name', email: 'Email', phone: 'Phone', msg: 'A word about your project (optional)', send: 'Send my request', sending: 'Sending…',
      errName: 'Please enter your first and last name.', errContact: 'Please enter a valid email or phone number so we can get back to you.',
      errSend: 'Sending failed. Email us at contact@mbcraft.be or call +32 495 94 17 06.',
      thanks: 'Thank you!', thanksTxt: 'Your request has arrived. We’ll get back to you shortly.', again: 'Take the quiz again',
      Q: [
        ['Business', 'What do you do?', ['Restaurant / café', 'Hair / beauty', 'Trades / construction', 'Shop / retail', 'Coach / freelancer', 'Other']],
        ['Current site', 'Do you already have a website?', ['No, nothing at all', 'Yes, but it’s outdated', 'Yes, but it brings in nobody', 'Just Facebook / Instagram']],
        ['Goal', 'Above all, you want to…', ['Be found on Google', 'Present my business simply', 'Show my work', 'Sell online']],
        ['Budget', 'Your rough budget?', ['Under €300', '€300 to €600', '€600 to €1,000', 'Over €1,000', 'I don’t know']]
      ],
      P: {
        ess: ['Essential', ['One complete page: home, services, contact', 'Google Maps included', 'Mobile-friendly', 'Contact form']],
        vit: ['Showcase', ['Up to 5 pages', 'Design that fits you', 'Basic Google SEO', 'Training to edit your texts']],
        bou: ['Shop', ['Online shop up to 20 products', 'Secure online payment', 'Mobile-friendly']]
      }
    }
  };
  const PRICE = { ess: ['199 €', '399 €'], vit: ['399 €', '799 €'], bou: ['790 €', '1 490 €'] };
  const lang = () => { const l = (localStorage.getItem('lang') || 'fr'); return T[l] ? l : 'fr'; };
  const t = () => T[lang()];

  // Réponses gardées par numéro, pour pouvoir changer de langue en cours de route
  let st = 0, ans = [], sent = false, busy = false;
  // Budget : 0 = moins de 300 €, 1 = 300-600 €, 2 = 600-1 000 €, 3 = plus de 1 000 €, 4 = je ne sais pas
  const pickKey = () => {
    const goal = ans[2], bud = ans[3];
    if (goal === 3) return (bud === 0) ? 'ess' : (bud === 1) ? 'vit' : 'bou';
    if (goal === 1 || bud === 0) return 'ess';
    return 'vit';
  };
  // Vendre en ligne mais budget trop bas pour la Boutique : on le dit franchement
  const shopNote = () => ans[2] === 3 && (ans[3] === 0 || ans[3] === 1);
  const head = (txt, back, w) => `<div class="mbq-top"><span>${txt}</span>${back ? `<button type="button" class="mbq-bk" data-a="bk">${t().back}</button>` : ''}</div><div class="mbq-bar"><i style="width:${w}%"></i></div>`;

  function staticTexts() {
    const L = t(), box = root.closest('.mbq-in');
    box.querySelector('.mbq-tag').textContent = L.tag;
    // le dernier mot reste entier (évite « faut- / il ? » sur deux lignes)
    box.querySelector('.mbq-title').innerHTML = L.title.replace(/(\S+(?:\u00a0\S+)?)$/, '<span style="white-space:nowrap">$1</span>');
    box.querySelector('.mbq-lead').textContent = L.intro;
    box.querySelector('.mbq-skip').textContent = L.skip;
    const pk = box.querySelector('.mbq-pack');
    if (pk && L.pack) { pk.querySelector('b').textContent = L.pack[0]; pk.querySelector('span').textContent = L.pack[1]; }
  }

  function draw() {
    const L = t(), n = L.Q.length;
    staticTexts();
    if (sent) { root.innerHTML = `<div class="mbq-ok"><h3>${L.thanks}</h3><p>${L.thanksTxt}</p><button type="button" class="mbq-cta" data-a="re">${L.again}</button></div>`; return; }
    if (st < n) {
      const q = L.Q[st];
      root.innerHTML = head(L.qn(st + 1, n), st > 0, st / n * 100) + `<h3>${q[1]}</h3><div class="mbq-opts">${q[2].map((o, j) => `<button type="button" class="mbq-o" data-j="${j}">${o}</button>`).join('')}</div>`;
      return;
    }
    const k = pickKey(), f = L.P[k];
    if (st === n) {
      root.innerHTML = head(L.result, true, 100) + `<div class="mbq-rec"><span>${L.advice}</span><b>${f[0]}</b></div>
        <div class="mbq-price"><span class="mbq-from">${L.from}</span> ${PRICE[k][0]} <s>${PRICE[k][1]}</s></div>
        <ul>${f[1].map(x => `<li>${x}</li>`).join('')}</ul>
        ${shopNote() ? `<p class="mbq-warn">${L.shop(f[0])}</p>` : ''}
        <p class="mbq-note">${L.note}</p>
        <button type="button" class="mbq-cta" data-a="go">${L.cta}</button>`;
      return;
    }
    root.innerHTML = head(L.coords, true, 100) + `<form id="mbq-f" novalidate>
      <div class="mbq-row"><div><label for="mbq-pn">${L.first}</label><input id="mbq-pn" autocomplete="given-name"></div>
      <div><label for="mbq-nm">${L.last}</label><input id="mbq-nm" autocomplete="family-name"></div></div>
      <div class="mbq-row"><div><label for="mbq-em">${L.email}</label><input id="mbq-em" type="email" autocomplete="email"></div>
      <div><label for="mbq-tel">${L.phone}</label><input id="mbq-tel" type="tel" inputmode="tel" autocomplete="tel"></div></div>
      <label for="mbq-msg">${L.msg}</label><textarea id="mbq-msg"></textarea>
      <div class="mbq-err" id="mbq-err"></div>
      <button class="mbq-cta" type="submit">${busy ? L.sending : L.send}</button></form>`;
  }

  root.addEventListener('click', e => {
    const o = e.target.closest('.mbq-o'), act = e.target.dataset.a;
    if (o) { ans[st] = +o.dataset.j; st++; draw(); }
    else if (act === 'bk') { st = Math.max(0, st - 1); draw(); }
    else if (act === 'go') { st = t().Q.length + 1; draw(); }
    else if (act === 're') { st = 0; ans = []; sent = false; draw(); }
  });
  root.addEventListener('input', () => { const r = document.getElementById('mbq-err'); if (r) r.textContent = ''; });
  root.addEventListener('submit', async e => {
    e.preventDefault(); if (busy) return;
    const L = t(), v = id => document.getElementById(id).value.trim();
    const pn = v('mbq-pn'), nm = v('mbq-nm'), em = v('mbq-em'), tel = v('mbq-tel'), msg = v('mbq-msg');
    const err = document.getElementById('mbq-err');
    if (!pn || !nm) { err.textContent = L.errName; return; }
    const okMail = /^\S+@\S+\.\S+$/.test(em), okTel = tel.replace(/\D/g, '').length >= 8;
    if (!okMail && !okTel) { err.textContent = L.errContact; return; }
    // L'e-mail reçu est toujours en français, quelle que soit la langue du visiteur
    const F = T.fr, k = pickKey();
    const data = {
      access_key: KEY,
      subject: `Quiz mbcraft : ${pn} ${nm} (${F.P[k][0]})`,
      from_name: 'Quiz MBCraft',
      'Prénom': pn, 'Nom': nm, 'E-mail': em || '—', 'Téléphone': tel || '—',
      'Langue du visiteur': lang().toUpperCase()
    };
    F.Q.forEach((q, i) => { data[q[0]] = ans[i] != null ? q[2][ans[i]] : '—'; });
    data['Formule conseillée'] = `${F.P[k][0]} (dès ${PRICE[k][0]})`;
    if (shopNote()) data['Remarque'] = 'Veut vendre en ligne mais budget sous la formule Boutique';
    data['Message'] = msg || '—';
    if (okMail) data.replyto = em;
    busy = true; e.target.querySelector('button[type=submit]').textContent = L.sending;
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === false) throw 0;
      sent = true; busy = false; draw();
    } catch (_) {
      busy = false; err.textContent = L.errSend;
      e.target.querySelector('button[type=submit]').textContent = L.send;
    }
  });
  // ── Fenêtre à l'arrivée sur le site (une fois par visite) ──
  const inner = document.querySelector('#quiz .mbq-in');
  let pop = null;
  const closePop = () => {
    if (!pop) return;
    document.querySelector('#quiz').appendChild(inner);
    pop.remove(); pop = null;
    document.body.classList.remove('mbq-pop-on');
    try { sessionStorage.setItem('mbq-seen', '1'); } catch (_) {}
  };
  const openPop = () => {
    pop = document.createElement('div');
    pop.className = 'mbq-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-modal', 'true');
    pop.innerHTML = '<div class="mbq-pop-box"><button type="button" class="mbq-pop-x" aria-label="×">&times;</button></div>';
    pop.firstChild.appendChild(inner);
    pop.addEventListener('click', e => { if (e.target === pop || e.target.closest('.mbq-pop-x')) closePop(); });
    document.body.appendChild(pop);
    document.body.classList.add('mbq-pop-on');
    requestAnimationFrame(() => pop && pop.classList.add('open'));
  };
  let seen = false;
  try { seen = sessionStorage.getItem('mbq-seen') === '1'; } catch (_) {}
  if (!seen && !location.hash) setTimeout(openPop, 900);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePop(); });

  const packLink = document.querySelector('#quiz .mbq-pack');
  if (packLink) packLink.addEventListener('click', e => {
    e.preventDefault();
    closePop();
    const p = document.getElementById('pack');
    if (p) p.scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelector('#quiz .mbq-skip').addEventListener('click', e => {
    e.preventDefault();
    if (pop) { closePop(); return; }
    const s = document.getElementById('services');
    if (s) s.scrollIntoView({ behavior: 'smooth' });
  });
  // Changement de langue : on redessine dans la nouvelle langue sans perdre les réponses
  document.querySelectorAll('.lang').forEach(el => el.addEventListener('click', () => setTimeout(() => { if (!busy) draw(); }, 0)));
  draw();
})();

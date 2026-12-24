
/* ===== Langues ===== */
const LANGS=[['fr','🇫🇷','Français'],['en','🇬🇧','English'],['es','🇪🇸','Español'],['de','🇩🇪','Deutsch'],['it','🇮🇹','Italiano'],['nl','🇳🇱','Nederlands'],['pt','🇵🇹','Português'],['ar','🇸🇦','العربية']];
/* français|anglais|espagnol|allemand|italien|néerlandais|portugais|arabe */
const DICO=`Chaussures|Shoes|Calzado|Schuhe|Scarpe|Schoenen|Calçado|أحذية
Doudounes & Vestes|Puffers & Jackets|Plumíferos y chaquetas|Daunen & Jacken|Piumini e giacche|Donsjassen & jassen|Casacos e blusões|سترات ومعاطف
Doudounes|Puffers|Plumíferos|Daunen|Piumini|Donsjassen|Casacos|سترات
Vêtements|Clothing|Ropa|Kleidung|Abbigliamento|Kleding|Roupa|ملابس
Lacets & Chaussettes|Laces & Socks|Cordones y calcetines|Schnürsenkel & Socken|Lacci e calze|Veters & sokken|Atacadores e meias|أربطة وجوارب
Lacets|Laces|Cordones|Schnürsenkel|Lacci|Veters|Atacadores|أربطة
Suivre ma commande|Track my order|Seguir mi pedido|Bestellung verfolgen|Traccia il mio ordine|Volg mijn bestelling|Seguir a minha encomenda|تتبع طلبي
FAQ|FAQ|Preguntas frecuentes|FAQ|FAQ|Veelgestelde vragen|Perguntas frequentes|الأسئلة الشائعة
F.A.Q.|F.A.Q.|Preguntas frecuentes|F.A.Q.|F.A.Q.|F.A.Q.|F.A.Q.|الأسئلة الشائعة
Menu|Menu|Menú|Menü|Menu|Menu|Menu|القائمة
Rechercher|Search|Buscar|Suchen|Cerca|Zoeken|Pesquisar|بحث
Compte|Account|Cuenta|Konto|Account|Account|Conta|الحساب
Panier|Cart|Cesta|Warenkorb|Carrello|Winkelwagen|Carrinho|السلة
Livraison rapide|Fast delivery|Envío rápido|Schnelle Lieferung|Consegna rapida|Snelle levering|Entrega rápida|توصيل سريع
Paiement sécurisé|Secure payment|Pago seguro|Sichere Zahlung|Pagamento sicuro|Veilig betalen|Pagamento seguro|دفع آمن
Support 7j/7|Support 7 days a week|Atención 7 días|Support 7 Tage die Woche|Assistenza 7 giorni su 7|Support 7 dagen per week|Apoio 7 dias por semana|دعم طوال الأسبوع
Satisfait ou remboursé|Money-back guarantee|Satisfecho o reembolsado|Geld-zurück-Garantie|Soddisfatti o rimborsati|Niet goed, geld terug|Satisfeito ou reembolsado|ضمان استرداد المال
Offre de Noël|Christmas offer|Oferta de Navidad|Weihnachtsangebot|Offerta di Natale|Kerstaanbieding|Oferta de Natal|عرض عيد الميلاد
Jusqu’à|Up to|Hasta|Bis zu|Fino a|Tot|Até|حتى
sur tout le site|on everything|en toda la web|auf alles|su tutto il sito|op de hele site|em todo o site|على كل الموقع
-{n} % sur tout le site|{n}% off everything|-{n} % en toda la web|-{n} % auf alles|-{n}% su tutto il sito|-{n}% op de hele site|-{n}% em todo o site|خصم {n}% على كل الموقع
J’en profite|Shop the deal|Aprovechar|Jetzt sparen|Ne approfitto|Profiteer nu|Aproveitar|استفد الآن
Nouveautés|New in|Novedades|Neuheiten|Novità|Nieuw|Novidades|جديدنا
sur les sneakers|on sneakers|en zapatillas|auf Sneaker|sulle sneakers|op sneakers|em sneakers|على الأحذية الرياضية
Découvrir|Discover|Descubrir|Entdecken|Scopri|Ontdekken|Descobrir|اكتشف
Code {c}|Code {c}|Código {c}|Code {c}|Codice {c}|Code {c}|Código {c}|الرمز {c}
Fin dans|Ends in|Termina en|Endet in|Termina tra|Eindigt over|Termina em|ينتهي خلال
Votre note clients|Customer rating|Nota de clientes|Kundenbewertung|Voto dei clienti|Klantbeoordeling|Nota dos clientes|تقييم العملاء
Nos best-sellers|Our best-sellers|Los más vendidos|Unsere Bestseller|I più venduti|Onze bestsellers|Os mais vendidos|الأكثر مبيعاً
Vu sur TikTok|Seen on TikTok|Visto en TikTok|Bekannt von TikTok|Visto su TikTok|Gezien op TikTok|Visto no TikTok|شوهد على تيك توك
Nos collections|Our collections|Nuestras colecciones|Unsere Kollektionen|Le nostre collezioni|Onze collecties|As nossas coleções|مجموعاتنا
Nos sneakers|Our sneakers|Nuestras zapatillas|Unsere Sneaker|Le nostre sneakers|Onze sneakers|Os nossos sneakers|أحذيتنا الرياضية
À l’affiche|Featured|Destacados|Im Rampenlicht|In evidenza|Uitgelicht|Em destaque|مختاراتنا
La prochaine photo, c’est toi !|The next photo could be you!|¡La próxima foto eres tú!|Das nächste Foto bist du!|La prossima foto sei tu!|De volgende foto ben jij!|A próxima foto és tua!|الصورة القادمة لك!
Les avis de nos clients|What our customers say|Opiniones de nuestros clientes|Das sagen unsere Kunden|Le opinioni dei clienti|Wat onze klanten zeggen|A opinião dos clientes|آراء عملائنا
À chaque saison sa collection|A collection for every season|Una colección para cada temporada|Für jede Saison eine Kollektion|Ogni stagione la sua collezione|Elk seizoen zijn collectie|Uma coleção para cada estação|لكل موسم مجموعته
Nos marques|Our brands|Nuestras marcas|Unsere Marken|I nostri marchi|Onze merken|As nossas marcas|علاماتنا
Soyez au courant de nos promotions !|Get our latest deals!|¡Entérate de nuestras ofertas!|Verpasse keine Angebote!|Resta aggiornato sulle offerte!|Blijf op de hoogte van onze acties!|Fica a par das promoções!|تابع عروضنا!
Tout afficher|View all|Ver todo|Alle anzeigen|Mostra tutto|Alles bekijken|Ver tudo|عرض الكل
Voir tout le catalogue|View the full catalogue|Ver todo el catálogo|Ganzen Katalog ansehen|Vedi tutto il catalogo|Hele catalogus bekijken|Ver o catálogo completo|عرض كل المنتجات
Voir plus|See more|Ver más|Mehr sehen|Vedi di più|Meer zien|Ver mais|المزيد
Suis-nous|Follow us|Síguenos|Folge uns|Seguici|Volg ons|Segue-nos|تابعنا
Suis-nous {x}|Follow us {x}|Síguenos {x}|Folge uns {x}|Seguici {x}|Volg ons {x}|Segue-nos {x}|تابعنا {x}
Unboxings et réactions honnêtes. Sans filtre.|Unboxings and honest reactions. No filter.|Unboxings y reacciones sinceras. Sin filtros.|Unboxings und ehrliche Reaktionen. Ohne Filter.|Unboxing e reazioni sincere. Senza filtri.|Unboxings en eerlijke reacties. Zonder filter.|Unboxings e reações honestas. Sem filtros.|فتح الطرود وردود صادقة بلا تصفية.
Déballage {n}|Unboxing {n}|Unboxing {n}|Unboxing {n}|Unboxing {n}|Unboxing {n}|Unboxing {n}|فتح الطرد {n}
Lifestyle, sneakers & streetwear.|Lifestyle, sneakers & streetwear.|Estilo de vida, zapatillas y moda urbana.|Lifestyle, Sneaker & Streetwear.|Lifestyle, sneakers e streetwear.|Lifestyle, sneakers & streetwear.|Lifestyle, sneakers e streetwear.|أسلوب حياة وأحذية وأزياء الشارع.
Photo client|Customer photo|Foto de cliente|Kundenfoto|Foto del cliente|Klantfoto|Foto de cliente|صورة عميل
Votre photo|Your photo|Tu foto|Dein Foto|La tua foto|Jouw foto|A tua foto|صورتك
Voir la collection|View the collection|Ver la colección|Kollektion ansehen|Vedi la collezione|Bekijk de collectie|Ver a coleção|عرض المجموعة
Prêts pour l’hiver|Ready for winter|Listos para el invierno|Bereit für den Winter|Pronti per l’inverno|Klaar voor de winter|Prontos para o inverno|جاهزون للشتاء
Le chaud sans sacrifier le style.|Warmth without giving up style.|Abrigo sin renunciar al estilo.|Warm, ohne auf Stil zu verzichten.|Caldo senza rinunciare allo stile.|Warm zonder stijl in te leveren.|Calor sem perder o estilo.|دفء دون التخلي عن الأناقة.
La veste qui fait la tenue|The jacket that makes the outfit|La chaqueta que hace el look|Die Jacke, die den Look macht|La giacca che fa il look|De jas die de look maakt|O casaco que faz o visual|السترة التي تصنع الإطلالة
Les pièces légères de mi-saison.|Light layers for the in-between season.|Prendas ligeras de entretiempo.|Leichte Teile für die Übergangszeit.|Capi leggeri per la mezza stagione.|Lichte items voor het tussenseizoen.|Peças leves de meia-estação.|قطع خفيفة لما بين المواسم.
La culture sneaker, sans compromis|Sneaker culture, no compromise|Cultura sneaker, sin concesiones|Sneakerkultur ohne Kompromisse|Cultura sneaker, senza compromessi|Sneakercultuur zonder compromis|Cultura sneaker, sem concessões|ثقافة الأحذية الرياضية بلا تنازلات
La culture sneaker, sans compromis.|Sneaker culture, no compromise.|Cultura sneaker, sin concesiones.|Sneakerkultur ohne Kompromisse.|Cultura sneaker, senza compromessi.|Sneakercultuur zonder compromis.|Cultura sneaker, sem concessões.|ثقافة الأحذية الرياضية بلا تنازلات.
Chaque paire est sélectionnée à la main.|Every pair is hand-picked.|Cada par se elige a mano.|Jedes Paar ist handverlesen.|Ogni paio è scelto a mano.|Elk paar is met de hand geselecteerd.|Cada par é escolhido à mão.|كل زوج يُختار بعناية.
Depuis le premier drop|Since the first drop|Desde el primer drop|Seit dem ersten Drop|Dal primo drop|Sinds de eerste drop|Desde o primeiro drop|منذ الإصدار الأول
Prénom du client|Customer name|Nombre del cliente|Name des Kunden|Nome del cliente|Naam van de klant|Nome do cliente|اسم العميل
Ajoutez ici un vrai avis reçu.|Add a real review here.|Añade aquí una opinión real.|Hier eine echte Bewertung einfügen.|Aggiungi qui una recensione vera.|Voeg hier een echte review toe.|Adiciona aqui uma opinião real.|أضف هنا رأياً حقيقياً.
Rejoins le club|Join the club|Únete al club|Komm in den Club|Entra nel club|Word lid van de club|Junta-te ao clube|انضم إلى النادي
Crée ton compte pour suivre tes commandes.|Create an account to track your orders.|Crea tu cuenta para seguir tus pedidos.|Erstelle ein Konto, um Bestellungen zu verfolgen.|Crea un account per seguire i tuoi ordini.|Maak een account om je bestellingen te volgen.|Cria conta para seguir as encomendas.|أنشئ حساباً لتتبع طلباتك.
Créer un compte|Create account|Crear cuenta|Konto erstellen|Crea account|Account aanmaken|Criar conta|إنشاء حساب
Se connecter|Sign in|Iniciar sesión|Anmelden|Accedi|Inloggen|Iniciar sessão|تسجيل الدخول
Entrez votre email|Enter your email|Introduce tu email|E-Mail eingeben|Inserisci la tua email|Vul je e-mail in|Insere o teu email|أدخل بريدك الإلكتروني
S’inscrire|Subscribe|Suscribirme|Anmelden|Iscriviti|Inschrijven|Subscrever|اشترك
Merci (démo)|Thanks (demo)|Gracias (demo)|Danke (Demo)|Grazie (demo)|Bedankt (demo)|Obrigado (demo)|شكراً (تجريبي)
Contact|Contact|Contacto|Kontakt|Contatti|Contact|Contacto|اتصل بنا
Nous contacter|Contact us|Contáctanos|Kontaktiere uns|Contattaci|Neem contact op|Contacta-nos|راسلنا
À propos|About|Acerca de|Über uns|Chi siamo|Over ons|Sobre nós|من نحن
Mentions légales|Legal notice|Aviso legal|Impressum|Note legali|Juridische informatie|Aviso legal|إشعار قانوني
CGV|Terms of sale|Condiciones de venta|AGB|Condizioni di vendita|Verkoopvoorwaarden|Condições de venda|شروط البيع
Confidentialité|Privacy|Privacidad|Datenschutz|Privacy|Privacy|Privacidade|الخصوصية
Livraison|Delivery|Envío|Lieferung|Consegna|Levering|Entrega|التوصيل
Remboursement|Refunds|Reembolsos|Erstattung|Rimborsi|Terugbetaling|Reembolsos|استرداد المال
Retours|Returns|Devoluciones|Rückgabe|Resi|Retourneren|Devoluções|الإرجاع
Administration|Admin|Administración|Verwaltung|Amministrazione|Beheer|Administração|الإدارة
Collection {x}|{x} collection|Colección {x}|{x} Kollektion|Collezione {x}|{x}-collectie|Coleção {x}|مجموعة {x}
Découvrir la collection|Discover the collection|Descubrir la colección|Kollektion entdecken|Scopri la collezione|Ontdek de collectie|Descobrir a coleção|اكتشف المجموعة
{n} modèles|{n} styles|{n} modelos|{n} Modelle|{n} modelli|{n} modellen|{n} modelos|{n} موديل
Choisis ta marque|Choose your brand|Elige tu marca|Wähle deine Marke|Scegli il tuo marchio|Kies je merk|Escolhe a tua marca|اختر علامتك
Tout voir|See everything|Ver todo|Alles sehen|Vedi tutto|Alles zien|Ver tudo|عرض الكل
Précédent|Previous|Anterior|Zurück|Precedente|Vorige|Anterior|السابق
Suivant|Next|Siguiente|Weiter|Successivo|Volgende|Seguinte|التالي
Tous nos produits|All our products|Todos nuestros productos|Alle Produkte|Tutti i prodotti|Al onze producten|Todos os produtos|كل منتجاتنا
Rechercher un produit…|Search for a product…|Buscar un producto…|Produkt suchen…|Cerca un prodotto…|Zoek een product…|Procurar um produto…|ابحث عن منتج…
Rechercher un produit|Search for a product|Buscar un producto|Produkt suchen|Cerca un prodotto|Zoek een product|Procurar um produto|ابحث عن منتج
Rechercher une paire…|Search for a pair…|Buscar un par…|Paar suchen…|Cerca un paio…|Zoek een paar…|Procurar um par…|ابحث عن حذاء…
Tout|All|Todo|Alle|Tutto|Alles|Tudo|الكل
Trier|Sort|Ordenar|Sortieren|Ordina|Sorteren|Ordenar|ترتيب
Prix croissant|Price: low to high|Precio: de menor a mayor|Preis aufsteigend|Prezzo crescente|Prijs oplopend|Preço crescente|السعر: من الأقل
Prix décroissant|Price: high to low|Precio: de mayor a menor|Preis absteigend|Prezzo decrescente|Prijs aflopend|Preço decrescente|السعر: من الأعلى
{n} produits|{n} products|{n} productos|{n} Produkte|{n} prodotti|{n} producten|{n} produtos|{n} منتجات
Aucun produit trouvé. Essaie un autre mot.|No products found. Try another word.|No hay resultados. Prueba otra palabra.|Nichts gefunden. Versuch ein anderes Wort.|Nessun prodotto. Prova un’altra parola.|Niets gevonden. Probeer een ander woord.|Nada encontrado. Tenta outra palavra.|لا نتائج. جرّب كلمة أخرى.
Aucun produit ici pour le moment.|No products here yet.|Aún no hay productos aquí.|Hier gibt es noch keine Produkte.|Ancora nessun prodotto qui.|Hier zijn nog geen producten.|Ainda não há produtos aqui.|لا توجد منتجات بعد.
Promo|Sale|Oferta|Sale|Offerta|Actie|Promoção|تخفيض
Boutique|Shop|Tienda|Shop|Negozio|Winkel|Loja|المتجر
Aide|Help|Ayuda|Hilfe|Aiuto|Hulp|Ajuda|مساعدة
Langue|Language|Idioma|Sprache|Lingua|Taal|Idioma|اللغة
Fermer|Close|Cerrar|Schließen|Chiudi|Sluiten|Fechar|إغلاق
Ton panier|Your cart|Tu cesta|Dein Warenkorb|Il tuo carrello|Je winkelwagen|O teu carrinho|سلتك
Mon panier|My cart|Mi cesta|Mein Warenkorb|Il mio carrello|Mijn winkelwagen|O meu carrinho|سلتي
Voir le panier|View cart|Ver la cesta|Warenkorb ansehen|Vedi il carrello|Bekijk winkelwagen|Ver o carrinho|عرض السلة
Ton panier est vide.|Your cart is empty.|Tu cesta está vacía.|Dein Warenkorb ist leer.|Il carrello è vuoto.|Je winkelwagen is leeg.|O carrinho está vazio.|سلتك فارغة.
Découvrir la boutique|Browse the shop|Ir a la tienda|Zum Shop|Scopri il negozio|Ontdek de winkel|Descobrir a loja|تصفح المتجر
Plus que {n} article(s) pour : {x}|{n} more item(s) to get: {x}|Faltan {n} artículo(s) para: {x}|Noch {n} Artikel für: {x}|Ancora {n} articolo/i per: {x}|Nog {n} artikel(en) voor: {x}|Faltam {n} artigo(s) para: {x}|بقي {n} قطعة للحصول على: {x}
{x} débloqué|{x} unlocked|{x} desbloqueado|{x} freigeschaltet|{x} sbloccato|{x} vrijgespeeld|{x} desbloqueado|حصلت على {x}
Chaussettes offertes|Free socks|Calcetines gratis|Gratis-Socken|Calze in omaggio|Gratis sokken|Meias grátis|جوارب مجانية
Taille|Size|Talla|Größe|Taglia|Maat|Tamanho|المقاس
Taille {x}|Size {x}|Talla {x}|Größe {x}|Taglia {x}|Maat {x}|Tamanho {x}|المقاس {x}
Retirer|Remove|Quitar|Entfernen|Rimuovi|Verwijderen|Remover|حذف
Moins|Less|Menos|Weniger|Meno|Minder|Menos|أقل
Plus|More|Más|Mehr|Più|Meer|Mais|أكثر
Code promo|Promo code|Código promocional|Gutscheincode|Codice sconto|Kortingscode|Código promocional|رمز الخصم
Code|Code|Código|Code|Codice|Code|Código|الرمز
Code appliqué.|Code applied.|Código aplicado.|Code eingelöst.|Codice applicato.|Code toegepast.|Código aplicado.|تم تطبيق الرمز.
Code non reconnu.|Code not recognised.|Código no válido.|Code ungültig.|Codice non valido.|Code niet herkend.|Código não reconhecido.|رمز غير صالح.
Sous-total|Subtotal|Subtotal|Zwischensumme|Subtotale|Subtotaal|Subtotal|المجموع الفرعي
Remise {n} %|{n}% discount|Descuento {n} %|{n} % Rabatt|Sconto {n}%|{n}% korting|Desconto {n}%|خصم {n}%
Total|Total|Total|Gesamt|Totale|Totaal|Total|المجموع
Commander|Checkout|Pedir|Bestellen|Ordina|Bestellen|Encomendar|إتمام الطلب
Commande|Order|Pedido|Bestellung|Ordine|Bestelling|Encomenda|الطلب
Déjà client ?|Already a customer?|¿Ya eres cliente?|Schon Kunde?|Sei già cliente?|Al klant?|Já és cliente?|هل أنت عميل؟
Connecte-toi|Sign in|Inicia sesión|Melde dich an|Accedi|Log in|Inicia sessão|سجّل الدخول
Nom complet|Full name|Nombre completo|Vollständiger Name|Nome completo|Volledige naam|Nome completo|الاسم الكامل
Téléphone|Phone|Teléfono|Telefon|Telefono|Telefoon|Telefone|الهاتف
Adresse|Address|Dirección|Adresse|Indirizzo|Adres|Morada|العنوان
Code postal|Postcode|Código postal|Postleitzahl|CAP|Postcode|Código postal|الرمز البريدي
Ville|City|Ciudad|Stadt|Città|Plaats|Cidade|المدينة
Récapitulatif|Summary|Resumen|Übersicht|Riepilogo|Overzicht|Resumo|الملخص
Remplis tous les champs.|Please fill in every field.|Rellena todos los campos.|Bitte alle Felder ausfüllen.|Compila tutti i campi.|Vul alle velden in.|Preenche todos os campos.|املأ جميع الحقول.
Commander par WhatsApp|Order via WhatsApp|Pedir por WhatsApp|Per WhatsApp bestellen|Ordina su WhatsApp|Bestel via WhatsApp|Encomendar por WhatsApp|اطلب عبر WhatsApp
Commander sur WhatsApp|Order on WhatsApp|Pedir por WhatsApp|Auf WhatsApp bestellen|Ordina su WhatsApp|Bestel via WhatsApp|Encomendar no WhatsApp|اطلب على WhatsApp
Confirmer (test)|Confirm (test)|Confirmar (prueba)|Bestätigen (Test)|Conferma (prova)|Bevestigen (test)|Confirmar (teste)|تأكيد (تجريبي)
Paiement non branché : aucune somme n’est débitée.|Payment not connected: you won’t be charged.|Pago no activado: no se cobra nada.|Zahlung nicht aktiv: nichts wird abgebucht.|Pagamento non attivo: nessun addebito.|Betaling niet actief: er wordt niets afgeschreven.|Pagamento não ativo: nada é cobrado.|الدفع غير مفعّل: لن يتم خصم أي مبلغ.
Merci !|Thank you!|¡Gracias!|Danke!|Grazie!|Bedankt!|Obrigado!|شكراً!
Ta commande|Your order|Tu pedido|Deine Bestellung|Il tuo ordine|Je bestelling|A tua encomenda|طلبك
est enregistrée.|has been recorded.|está registrado.|wurde erfasst.|è registrato.|is geregistreerd.|foi registada.|تم تسجيله.
Confirmée|Confirmed|Confirmado|Bestätigt|Confermato|Bevestigd|Confirmada|مؤكد
Préparation|Preparing|Preparando|In Vorbereitung|In preparazione|In voorbereiding|Em preparação|قيد التحضير
Expédiée|Shipped|Enviado|Versendet|Spedito|Verzonden|Enviada|تم الشحن
Livrée|Delivered|Entregado|Geliefert|Consegnato|Geleverd|Entregue|تم التسليم
Suivre|Track|Seguir|Verfolgen|Traccia|Volgen|Seguir|تتبع
Continuer mes achats|Continue shopping|Seguir comprando|Weiter einkaufen|Continua lo shopping|Verder winkelen|Continuar a comprar|متابعة التسوق
Numéro de commande (CMD…)|Order number (CMD…)|Número de pedido (CMD…)|Bestellnummer (CMD…)|Numero d’ordine (CMD…)|Bestelnummer (CMD…)|Número da encomenda (CMD…)|رقم الطلب (CMD…)
Commande introuvable sur cet appareil.|Order not found on this device.|Pedido no encontrado en este dispositivo.|Bestellung auf diesem Gerät nicht gefunden.|Ordine non trovato su questo dispositivo.|Bestelling niet gevonden op dit apparaat.|Encomenda não encontrada neste dispositivo.|الطلب غير موجود على هذا الجهاز.
Quels sont les délais de livraison ?|How long does delivery take?|¿Cuánto tarda el envío?|Wie lange dauert die Lieferung?|Quali sono i tempi di consegna?|Hoe lang duurt de levering?|Qual é o prazo de entrega?|كم يستغرق التوصيل؟
Comment faire un retour ?|How do I return an item?|¿Cómo hago una devolución?|Wie sende ich etwas zurück?|Come faccio un reso?|Hoe retourneer ik?|Como faço uma devolução?|كيف أرجع منتجاً؟
À compléter.|To be completed.|Por completar.|Wird ergänzt.|Da completare.|Nog in te vullen.|Por preencher.|قيد الإضافة.
Texte à compléter.|Text to be completed.|Texto por completar.|Text wird ergänzt.|Testo da completare.|Tekst nog in te vullen.|Texto por preencher.|النص قيد الإضافة.
Nom|Name|Nombre|Name|Nome|Naam|Nome|الاسم
Email|Email|Email|E-Mail|Email|E-mail|Email|البريد الإلكتروني
Message|Message|Mensaje|Nachricht|Messaggio|Bericht|Mensagem|رسالة
Envoyer par WhatsApp|Send via WhatsApp|Enviar por WhatsApp|Per WhatsApp senden|Invia su WhatsApp|Verstuur via WhatsApp|Enviar por WhatsApp|أرسل عبر WhatsApp
Écris ton message.|Write your message.|Escribe tu mensaje.|Schreib deine Nachricht.|Scrivi il messaggio.|Schrijf je bericht.|Escreve a mensagem.|اكتب رسالتك.
Envoi pas encore disponible.|Sending isn’t available yet.|El envío aún no está disponible.|Senden noch nicht möglich.|Invio non ancora disponibile.|Versturen is nog niet mogelijk.|Envio ainda indisponível.|الإرسال غير متاح بعد.
Espace client|My account|Mi cuenta|Kundenbereich|Area clienti|Mijn account|Área de cliente|حسابي
Connexion|Sign in|Acceso|Anmeldung|Accesso|Inloggen|Entrar|الدخول
Prénom et nom|First and last name|Nombre y apellidos|Vor- und Nachname|Nome e cognome|Voor- en achternaam|Nome e apelido|الاسم واللقب
Mot de passe (6 caractères minimum)|Password (at least 6 characters)|Contraseña (mínimo 6 caracteres)|Passwort (min. 6 Zeichen)|Password (minimo 6 caratteri)|Wachtwoord (min. 6 tekens)|Palavra-passe (mín. 6 caracteres)|كلمة المرور (6 أحرف على الأقل)
Créer mon compte|Create my account|Crear mi cuenta|Mein Konto erstellen|Crea il mio account|Mijn account aanmaken|Criar a minha conta|أنشئ حسابي
Entrez un email et un mot de passe d’au moins 6 caractères.|Enter an email and a password of 6+ characters.|Introduce un email y una contraseña de 6 caracteres o más.|E-Mail und Passwort mit min. 6 Zeichen eingeben.|Inserisci email e password di almeno 6 caratteri.|Vul een e-mail en wachtwoord van 6+ tekens in.|Insere email e palavra-passe com 6+ caracteres.|أدخل بريداً وكلمة مرور من 6 أحرف على الأقل.
Ce compte existe déjà.|This account already exists.|Esta cuenta ya existe.|Dieses Konto existiert bereits.|Questo account esiste già.|Dit account bestaat al.|Esta conta já existe.|هذا الحساب موجود.
Email ou mot de passe incorrect.|Wrong email or password.|Email o contraseña incorrectos.|E-Mail oder Passwort falsch.|Email o password errati.|E-mail of wachtwoord onjuist.|Email ou palavra-passe incorretos.|البريد أو كلمة المرور خطأ.
Commandes ({n})|Orders ({n})|Pedidos ({n})|Bestellungen ({n})|Ordini ({n})|Bestellingen ({n})|Encomendas ({n})|الطلبات ({n})
Mes infos|My details|Mis datos|Meine Daten|I miei dati|Mijn gegevens|Os meus dados|بياناتي
Aucune commande pour le moment.|No orders yet.|Aún no hay pedidos.|Noch keine Bestellungen.|Ancora nessun ordine.|Nog geen bestellingen.|Ainda sem encomendas.|لا توجد طلبات بعد.
Voir la boutique|Visit the shop|Ver la tienda|Zum Shop|Vai al negozio|Naar de winkel|Ver a loja|زيارة المتجر
Enregistrer|Save|Guardar|Speichern|Salva|Opslaan|Guardar|حفظ
Enregistré|Saved|Guardado|Gespeichert|Salvato|Opgeslagen|Guardado|تم الحفظ
Se déconnecter|Sign out|Cerrar sesión|Abmelden|Esci|Uitloggen|Terminar sessão|تسجيل الخروج
Produit introuvable|Product not found|Producto no encontrado|Produkt nicht gefunden|Prodotto non trovato|Product niet gevonden|Produto não encontrado|المنتج غير موجود
Ajouter au panier|Add to cart|Añadir a la cesta|In den Warenkorb|Aggiungi al carrello|In winkelwagen|Adicionar ao carrinho|أضف إلى السلة
Choisis ta taille|Choose your size|Elige tu talla|Wähle deine Größe|Scegli la taglia|Kies je maat|Escolhe o tamanho|اختر مقاسك
Vous aimerez aussi|You may also like|También te gustará|Das gefällt dir auch|Ti piacerà anche|Dit vind je ook leuk|Também vais gostar|قد يعجبك أيضاً
Description|Description|Descripción|Beschreibung|Descrizione|Beschrijving|Descrição|الوصف
Copier le code|Copy the code|Copiar el código|Code kopieren|Copia il codice|Code kopiëren|Copiar o código|انسخ الرمز
Copier|Copy|Copiar|Kopieren|Copia|Kopiëren|Copiar|نسخ
Code copié|Code copied|Código copiado|Code kopiert|Codice copiato|Code gekopieerd|Código copiado|تم نسخ الرمز
Non merci|No thanks|No, gracias|Nein, danke|No, grazie|Nee, bedankt|Não, obrigado|لا، شكراً
Best-seller|Best-seller|Superventas|Bestseller|Più venduto|Bestseller|Mais vendido|الأكثر مبيعاً
Tu économises {n}|You save {n}|Ahorras {n}|Du sparst {n}|Risparmi {n}|Je bespaart {n}|Poupas {n}|توفّر {n}
En stock, prêt à partir|In stock, ready to ship|En stock, listo para enviar|Auf Lager, versandbereit|Disponibile, pronto a partire|Op voorraad, klaar voor verzending|Em stock, pronto a enviar|متوفر وجاهز للشحن
Plus que {n} en stock !|Only {n} left!|¡Solo quedan {n}!|Nur noch {n} auf Lager!|Ne restano solo {n}!|Nog maar {n} op voorraad!|Só restam {n}!|لم يتبق سوى {n}!
Épuisé|Sold out|Agotado|Ausverkauft|Esaurito|Uitverkocht|Esgotado|نفد المخزون
Commande dans les {t} : expédiée aujourd’hui|Order within {t}: ships today|Pide en {t}: sale hoy|Bestell in {t}: Versand heute|Ordina entro {t}: spedito oggi|Bestel binnen {t}: vandaag verzonden|Encomenda em {t}: enviada hoje|اطلب خلال {t} ليُشحن اليوم
-{n} % en plus avec le code|Extra {n}% off with code|-{n} % extra con el código|Extra {n} % mit dem Code|Extra -{n}% con il codice|Extra {n}% korting met code|-{n}% extra com o código|خصم إضافي {n}% بالرمز
{x} dès {n} articles|{x} when you buy {n} items|{x} a partir de {n} artículos|{x} ab {n} Artikeln|{x} con {n} articoli|{x} vanaf {n} artikelen|{x} a partir de {n} artigos|{x} عند شراء {n} قطع
Demander le retour en stock|Ask about restocking|Preguntar por reposición|Nach Nachschub fragen|Chiedi il riassortimento|Vraag naar nieuwe voorraad|Perguntar pela reposição|اسأل عن توفره
Avis clients|Customer reviews|Opiniones de clientes|Kundenbewertungen|Recensioni clienti|Klantreviews|Opiniões de clientes|آراء العملاء
{n} avis|{n} review(s)|{n} opinión(es)|{n} Bewertung(en)|{n} recensioni|{n} review(s)|{n} opiniões|{n} تقييم
Sois le premier à donner ton avis|Be the first to leave a review|Sé el primero en opinar|Schreib die erste Bewertung|Lascia la prima recensione|Schrijf de eerste review|Sê o primeiro a opinar|كن أول من يقيّم
Pas encore d’avis sur ce produit.|No reviews for this product yet.|Aún no hay opiniones de este producto.|Noch keine Bewertungen.|Ancora nessuna recensione.|Nog geen reviews voor dit product.|Ainda sem opiniões sobre este produto.|لا توجد تقييمات لهذا المنتج بعد.
Avis reçus de nos clients et publiés par la boutique.|Reviews sent by our customers and published by the shop.|Opiniones enviadas por clientes y publicadas por la tienda.|Von Kunden gesendet, vom Shop veröffentlicht.|Recensioni inviate dai clienti e pubblicate dal negozio.|Door klanten gestuurd, door de winkel geplaatst.|Enviadas por clientes e publicadas pela loja.|آراء أرسلها عملاؤنا ونشرها المتجر.
Donner mon avis|Write a review|Dar mi opinión|Bewertung schreiben|Scrivi una recensione|Review schrijven|Dar a minha opinião|أضف تقييمك
Ton prénom|Your first name|Tu nombre|Dein Vorname|Il tuo nome|Je voornaam|O teu nome|اسمك
Ton avis|Your review|Tu opinión|Deine Meinung|La tua opinione|Jouw mening|A tua opinião|رأيك
Écris ton prénom et ton avis.|Enter your name and review.|Escribe tu nombre y tu opinión.|Bitte Vorname und Bewertung eingeben.|Scrivi nome e recensione.|Vul je naam en review in.|Escreve o nome e a opinião.|اكتب اسمك ورأيك.`;
const norm=s=>String(s).replace(/’/g,"'").trim(),TRAD={},TRADS={};
DICO.split('\n').forEach(l=>{const[k,...v]=l.split('|');TRAD[norm(k)]=v;if(slug(k).length>2)TRADS[slug(k)]??=v});
let LANG=get('lang',null)||(navigator.language||'fr').slice(0,2);if(!LANGS.some(l=>l[0]==LANG))LANG='fr';
const li=()=>LANGS.findIndex(l=>l[0]==LANG)-1;
const mot=s=>{const k=norm(s);if(LANG=='fr'||!k)return null;const v=TRAD[k]||(slug(k).length>2?TRADS[slug(k)]:null);return v?v[li()]:null};
const tf=(k,o={})=>{let s=mot(k)??k;for(const n in o)s=s.replace('{'+n+'}',()=>o[n]);return s};
const RX=[
[/^-(\d+) ?% sur tout le site$/,m=>tf('-{n} % sur tout le site',{n:m[1]})],
[/^Code ([A-Z0-9]+)$/,m=>tf('Code {c}',{c:m[1]})],
[/^Déballage (\d+)$/,m=>tf('Déballage {n}',{n:m[1]})],
[/^(\d+) modèles$/,m=>tf('{n} modèles',{n:m[1]})],
[/^(\d+) produits?$/,m=>tf('{n} produits',{n:m[1]})],
[/^Collection (.+)$/,m=>tf('Collection {x}',{x:trad(m[1])})],
[/^Plus que (\d+) article\(s\) pour : (.+)$/,m=>tf('Plus que {n} article(s) pour : {x}',{n:m[1],x:trad(m[2])})],
[/^(.+) débloqué$/,m=>tf('{x} débloqué',{x:trad(m[1])})],
[/^Taille ([\w./-]+)$/,m=>tf('Taille {x}',{x:m[1]})],
[/^Remise (\d+) %$/,m=>tf('Remise {n} %',{n:m[1]})],
[/^Commandes \((\d+)\)$/,m=>tf('Commandes ({n})',{n:m[1]})],
[/^Suis-nous (@.*)$/,m=>tf('Suis-nous {x}',{x:m[1]})],
[/^du (\d.+)$/,m=>m[1]],
[/^(\d+)j$/,m=>m[1]+['d','d','T','g','d','d','ي'][li()]],
[/^(chaussures|doudounes vestes|vetements|lacets chaussettes) (.+)$/i,m=>trad(m[1])+' '+m[2]]
];
function trad(s){
if(LANG=='fr')return s;const k=s.trim();if(!k)return s;let r=mot(k);
if(r==null&&k.includes('•'))r=k.split(/(\s*•\s*)/).map((x,j)=>j%2?x:trad(x)).join('');
if(r==null)for(const[re,f]of RX){const m=k.match(re);if(m){r=f(m);break}}
if(r==null){const m=k.match(/^([^\p{L}\p{N}]*)([\s\S]*?)([^\p{L}\p{N}.!?)…]*)$/u);if(m&&(m[1]||m[3])&&m[2]){const x=trad(m[2]);if(x!==m[2])r=m[1]+x+m[3]}}
return r==null?s:s.replace(k,()=>r)}
const NOTR='.adm,.lg,.lang,script,style,textarea';
function trNode(n){const p=n.parentElement;if(!p||p.closest(NOTR)||n.nodeValue===n._tr)return;const v=trad(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=n._tr=v}
function trTree(n){
if(LANG=='fr')return;if(n.nodeType==3)return trNode(n);if(n.nodeType!=1||n.closest('.adm,.lg,.lang,script,style'))return;
(n.matches('h2')?[n]:n.querySelectorAll('h2')).forEach(h=>{const v=mot(h.textContent);if(v!=null&&h.querySelector('.br'))h.innerHTML=br(v)});
[n,...n.querySelectorAll('[placeholder],[aria-label]')].forEach(x=>['placeholder','aria-label'].forEach(a=>{const v=x.getAttribute(a);if(v){const w=trad(v);if(w!==v)x.setAttribute(a,w)}}));
const w=document.createTreeWalker(n,4);while(w.nextNode())trNode(w.currentNode)}
const applyDir=()=>{document.documentElement.lang=LANG;document.documentElement.dir=LANG=='ar'?'rtl':'ltr'};
const langBtns=()=>LANGS.map(l=>`<button class="lg" data-act="lang" data-l="${l[0]}">${l[1]} ${l[2]}${l[0]==LANG?' ✓':''}</button>`).join('');
function openLang(){const s=$('#side');s.className='menu on';s.innerHTML=`<button data-act="close">Fermer</button><h4>Langue</h4><div class="grid two">${langBtns()}</div>`}
function setLang(l){LANG=l;set('lang',l);applyDir();$('#side').classList.remove('on');$('#pop').hidden=true;render()}

/* ===== Données ajoutées ===== */
const FIN='2026-12-31T23:59',EMO=['','','',''];
function compl(){D.general.coupure??='';D.panier.finOffre??=FIN;D.panier.titrePopup??='Offre de Noël';D.avisProduits??=[];D.produits.forEach(p=>p.stock??='')}
DEF.general.coupure='';DEF.panier.finOffre=FIN;DEF.panier.titrePopup='Offre de Noël';DEF.avisProduits=[];DEF.produits.forEach(p=>p.stock='');
NEW.produits.stock='';NEW.avisProduits={auteur:'',produit:'',note:5,texte:'',image:''};
Object.assign(L,{stock:'Stock réel (vide = non affiché, 0 = épuisé)',coupure:'Expédié le jour même si commandé avant (heure, ex : 14, lundi au vendredi)',titrePopup:'Titre du pop-up',avisProduits:'Avis produits',produit:'Produit',note:'Note sur 5'});
TABS.splice(2,0,['avisProduits','Avis produits','avisProduits']);
const field1=field;
field=function(v,p,k,flat){
if(k=='produit')return `<label>Produit<select data-p="${p}"><option value="">— Choisir —</option>${D.produits.map(x=>`<option ${x.nom==v?'selected':''}>${e(x.nom)}</option>`).join('')}</select></label>`;
const h=field1(v,p,k,flat);return k=='stock'||k=='coupure'?h.replace('<input ','<input inputmode="numeric" '):h};
const admin1=admin;
admin=function(){const h=admin1();return atab=='avisProduits'?h.replace('<div class="box">',()=>'<div class="box"><p>Ajoute uniquement de vrais avis reçus (WhatsApp, Instagram…) : les faux avis sont interdits.</p>'):h};
const avisOk=a=>a.texte?.trim()&&a.auteur?.trim();
const avisDe=nom=>(D.avisProduits||[]).filter(a=>a.produit==nom&&avisOk(a));
const noteDe=a=>Math.min(5,Math.max(1,Math.round(+a.note||5)));
const moyenne=l=>l.reduce((s,a)=>s+noteDe(a),0)/(l.length||1);
const etoiles=n=>'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n));
const un=n=>n.toFixed(1).replace('.',',');
const codeActif=()=>!!D.panier.code&&+D.panier.remisePourcent>0&&!(Date.now()>=new Date(D.panier.finOffre));
const stockDe=p=>{const n=parseInt(p.stock,10);return Number.isNaN(n)?null:Math.max(0,n)};
function depart(){const h=parseInt(D.general.coupure,10),n=new Date(),f=new Date(n);if(!(h>0&&h<24)||n.getDay()%6==0)return '';f.setHours(h,0,0,0);const s=f-n;return s<=0?'':tf('Commande dans les {t} : expédiée aujourd’hui',{t:`${Math.floor(s/36e5)} h ${Math.floor(s/6e4)%60} min`})}

/* ===== Fiche produit ===== */
product=function(i){
const x=D.produits[i];if(!x)return wrap('Produit introuvable','');
const tailles=(x.tailles||'').split(',').map(v=>v.trim()).filter(Boolean),imgs=[x.image,x.image2,...(x.photos||[])].filter(Boolean),av=avisDe(x.nom),moy=moyenne(av),stk=stockDe(x),fini=stk===0,pct=x.ancien>x.prix?Math.round(100-x.prix/x.ancien*100):0,g=D.panier,dep=depart();
const desc=x.description&&x.description!='Décrivez votre produit ici.'?x.description:'';
const texte=n=>{const c=D.pages.find(q=>slug(q.nom)==n)?.contenu;return c&&c!='Texte à compléter.'?c:''};
const acc=(t,c)=>c?`<details><summary>${t}</summary><p style="white-space:pre-line">${e(c)}</p></details>`:'';
const urg=(fini?`<p class="rouge">${tf('Épuisé')}</p>`:stk===null?'':stk<=5?`<p class="rouge">${tf('Plus que {n} en stock !',{n:stk})}</p>`:`<p class="vert">${tf('En stock, prêt à partir')}</p>`)+(!fini&&dep?`<p data-depart>${dep}</p>`:'');
const offre=(codeActif()?`<b>${tf('-{n} % en plus avec le code',{n:+g.remisePourcent})}</b><div class="code"><span>${e(g.code)}</span><button data-act="copy">${tf('Copier')}</button></div>${g.finOffre?`<div class="cd">${tf('Fin dans')} <span data-end="${e(g.finOffre)}"></span></div>`:''}`:'')+(g.cadeau&&g.articlesPourCadeau>0?`<div class="lot">${tf('{x} dès {n} articles',{x:e(trad(g.cadeau)),n:+g.articlesPourCadeau})}</div>`:'');
return `<section class="fiche"><div class="grid pd"><div><div class="photos"><div class="badges">${pct?`<span class="bdg hot">-${pct}%</span>`:''}${x.bestseller?`<span class="bdg top">${tf('Best-seller')}</span>`:''}</div><div class="gal2">${imgs.length?imgs.map(v=>pic(v,x.nom)).join(''):pic('',x.nom)}</div></div>${imgs.length>1?`<div class="dots">${imgs.map((v,k)=>`<button data-img="${k}" class="${k?'':'on'}" aria-label="Photo ${k+1}">${isV(v)?'▶':media(v)}</button>`).join('')}</div>`:''}</div>
<div><small class="marque">${e(x.marque)}</small><h1>${e(x.nom)}</h1><a class="noteg" data-scroll="avis-produit">${av.length?`<span class="etoiles">${etoiles(moy)}</span> <b>${un(moy)}/5</b> · ${tf('{n} avis',{n:av.length})}`:`✍️ ${tf('Sois le premier à donner ton avis')}`}</a>
<div class="prix"><b>${eur(x.prix)}</b>${pct?`<s>${eur(x.ancien)}</s><span class="bdg hot">-${pct}%</span>`:''}</div>${pct?`<p class="eco">${tf('Tu économises {n}',{n:eur(x.ancien-x.prix)})}</p>`:''}
<div class="urg">${urg}</div>${offre&&!fini?`<div class="offre">${offre}</div>`:''}
${tailles.length?`<h4>${tf('Taille')}</h4><input type="hidden" id="size"><div class="tailles">${tailles.map(v=>`<button class="line sz" data-size="${e(v)}">${e(v)}</button>`).join('')}</div>`:''}
${fini?`<button class="cta off" disabled>${tf('Épuisé')}</button>`:`<button class="cta" data-add="${i}">${tf('Ajouter au panier')} · ${eur(x.prix)}</button>`}${D.general.whatsapp?`<button class="cta wab" data-wa="${i}">${tf(fini?'Demander le retour en stock':'Commander sur WhatsApp')}</button>`:''}
<div class="gar">${D.bandeau.slice(0,4).map((v,k)=>`<div><i>${EMO[k]}</i>${e(v)}</div>`).join('')}</div>
${acc(''+tf('Description'),desc)}${acc(''+tf('Livraison'),texte('livraison'))}${acc('↩️ '+tf('Retours'),texte('remboursement'))}</div></div></section>
<section id="avis-produit"><h2>${tf('Avis clients')}</h2>${av.map(a=>`<div class="avc"><span class="etoiles">${etoiles(noteDe(a))}</span><p>${e(a.texte)}</p>${a.image?pic(a.image,''):''}<b>${e(a.auteur)}</b></div>`).join('')}<p class="center"><small>${tf(av.length?'Avis reçus de nos clients et publiés par la boutique.':'Pas encore d’avis sur ce produit.')}</small></p>${D.general.whatsapp?`<details class="donner"><summary>✍️ ${tf('Donner mon avis')}</summary><div class="pick">${[1,2,3,4,5].map(n=>`<button data-star="${n}" class="on" aria-label="${n}/5">★</button>`).join('')}</div>${inp('av-nom',tf('Ton prénom'))}<textarea id="av-txt" rows="3" placeholder="${tf('Ton avis')}"></textarea><button class="cta wab" data-avis="${i}">${tf('Envoyer par WhatsApp')}</button><p id="av-err" role="alert"></p></details>`:''}</section>
${fini?'':`<div class="buybar"><div><small>${e(x.nom)}</small><b>${eur(x.prix)}</b></div><button data-add="${i}">${tf('Ajouter au panier')}</button></div>`}`+wrap('Vous aimerez aussi',row(D.produits.filter(y=>y!=x&&y.categorie==x.categorie).map(card).join('')))};

/* ===== Ajustement automatique des photos ===== */
function ajuster(el){
const k=el.dataset.m;if(!k||D.adj[k]||el.closest('.marq,.th,header,#zoom,#load,.adm,.dots'))return;
const box=el.parentElement;if(el.closest('.mq')&&!box.classList.contains('solo'))return;
el.style.objectFit='cover';el.style.objectPosition=box.classList.contains('bgm')?'50% 25%':'50% 50%';
box.classList.remove('entier','flou');box.style.background=''}
const ajusterTout=()=>$$('img[data-m],video[data-m]').forEach(ajuster);
['load','loadedmetadata'].forEach(n=>document.addEventListener(n,ev=>ev.target.dataset?.m&&ajuster(ev.target),true));
addEventListener('resize',ajusterTout);

/* ===== Habillage après affichage ===== */
let obsBar;
function deco(){
const lb=$('#head .lang');if(lb)lb.textContent=LANGS.find(l=>l[0]==LANG)[1]+' ⌄';
const tk=$('.tick div');if(tk)tk.textContent=(D.bandeau.map((x,i)=>EMO[i%4]+' '+trad(x)).join('  •  ')+'  •  ').repeat(6);
$$('.promo').forEach(n=>n.textContent=''+tf('Promo'));
$$('a.card[href^="#produit-"]').forEach(c=>{const p=D.produits[c.hash.slice(9)];if(!p)return;const s=stockDe(p),av=avisDe(p.nom);
if(s!==null&&s<=5)c.querySelector('h3').insertAdjacentHTML('beforebegin',`<span class="stk">${s?''+tf('Plus que {n} en stock !',{n:s}):''+tf('Épuisé')}</span>`);
if(av.length)c.insertAdjacentHTML('beforeend',`<p class="note"><b>★ ${un(moyenne(av))}</b> (${av.length})</p>`)});
if(D.textes.preuve=='Votre note clients'){const all=(D.avisProduits||[]).filter(avisOk),h=`<span class="st">★</span> <b>${un(moyenne(all))}/5</b> · ${tf('{n} avis',{n:all.length})}`;
$$('.proof,#avis>p').forEach(n=>all.length?n.innerHTML=h:n.remove())}
$$('.mq>div').forEach(d=>{if(d.querySelectorAll('img,video').length==1)d.classList.add('solo');const s=d.querySelector('small');if(s&&/^0 /.test(s.textContent))s.hidden=true});
obsBar?.disconnect();document.body.classList.remove('bar-on');
const bar=$('.buybar'),cta=$('.fiche .cta');if(bar&&cta){obsBar=new IntersectionObserver(([z])=>{bar.classList.toggle('on',!z.isIntersecting);document.body.classList.toggle('bar-on',!z.isIntersecting)});obsBar.observe(cta)}
const gl=$('.gal2');if(gl)gl.onscroll=()=>{const k=Math.round(gl.scrollLeft/gl.clientWidth);$$('.dots button').forEach((b,j)=>b.classList.toggle('on',j==k))}}
const draw1=draw;
draw=function(){compl();draw1();deco();requestAnimationFrame(ajusterTout)};
setInterval(()=>{const n=$('[data-depart]');if(n){const d=depart();n.textContent=d?''+d:'';n.hidden=!d}},30000);

/* ===== Actions ===== */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-add],[data-wa]');if(!b)return;b.dataset.h??=b.innerHTML;const z=$('#size');if(z&&!z.value)$('.tailles')?.scrollIntoView({block:'center',behavior:'smooth'})},true);
document.addEventListener('click',ev=>{const q=s=>ev.target.closest(s);let b;
if(q('[data-size]'))$$('[data-h]').forEach(n=>n.innerHTML=n.dataset.h);
if(b=q('[data-wa]')){const x=D.produits[b.dataset.wa],z=$('#size'),fini=stockDe(x)===0;if(!fini&&z&&!z.value){b.textContent=tf('Choisis ta taille');return}
window.open(waLink(`Bonjour, ${fini?'sera-t-il de retour en stock ? ':'je voudrais commander : '}${x.nom}${z?.value?' (taille '+z.value+')':''}, ${eur(x.prix)}`),'_blank')}
if(b=q('[data-star]'))$$('[data-star]').forEach(s=>s.classList.toggle('on',+s.dataset.star<=+b.dataset.star));
if(b=q('[data-avis]')){const n=$('#av-nom').value.trim(),t=$('#av-txt').value.trim();if(!n||!t){$('#av-err').textContent=tf('Écris ton prénom et ton avis.');return}
window.open(waLink(`Avis sur ${D.produits[b.dataset.avis].nom} : ${$$('[data-star].on').length}/5\n« ${t} »\n${n}\nJ’accepte que mon avis soit publié.`),'_blank')}
if(b=q('[data-img]')){const g=$('.gal2');g.scrollTo({left:g.clientWidth*b.dataset.img,behavior:'smooth'})}
if(b=q('[data-scroll]'))$('#'+b.dataset.scroll)?.scrollIntoView();
if(q('[data-profite]')){off=+D.panier.remisePourcent;cmsg='Code appliqué.';$('#pop').hidden=true}
if(ev.target.id=='pop')$('#pop').hidden=true});

/* ===== Pop-up de solde ===== */
function popup(){
if(!D.sections.popup||!codeActif()||/^#(admin|commande|merci)/.test(location.hash))return;
try{if(sessionStorage.getItem('popVu'))return;sessionStorage.setItem('popVu','1')}catch{}
const g=D.panier,p=$('#pop');
p.innerHTML=`<div class="solde center" role="dialog" aria-modal="true"><button class="ico" data-act="nopop" aria-label="Fermer" style="position:absolute;top:8px;right:12px;color:#FFFFFF">✕</button><div class="top"><div class="emo"></div><b class="titre">${e(g.titrePopup)}</b><div class="pct">-${+g.remisePourcent}%</div><b>${tf('sur tout le site')}</b></div><div class="bas">${gal('popup')}${g.finOffre?`<div class="cd">${tf('Fin dans')} <span data-end="${e(g.finOffre)}"></span></div>`:''}<div class="code"><span>${e(g.code)}</span><button data-act="copy">${tf('Copier le code')}</button></div><a class="cta btn" href="#c-tout" data-profite>${tf('J’en profite')}</a><a class="non" data-act="nopop">${tf('Non merci')}</a></div></div>`;
p.hidden=false;tick()}

compl();applyDir();
new MutationObserver(ms=>ms.forEach(m=>m.type=='characterData'?LANG!='fr'&&trNode(m.target):m.addedNodes.forEach(trTree))).observe(document.body,{childList:true,subtree:true,characterData:true});
render();
setTimeout(popup,6000);

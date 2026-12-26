// ==========================================================================
// WestBox Fulfillment Oradea — Interactive App Logic, i18n (RO/EN/HU/PL) & Dark Mode
// ==========================================================================

let currentLang = localStorage.getItem("westbox_lang") || "ro";
let activeServiceKey = "storage";
let activeDestKey = "ro";

const translations = {
  ro: {
    page_title: "WestBox Fulfillment Oradea — Logistică eCommerce & Cross-Border UE",
    nav_services: "Servicii",
    nav_hub: "Avantajul Oradea",
    nav_faq: "FAQ",
    nav_cta: "Solicită Ofertă",
    hero_badge: "Hub Logistic Oradea · La 15 min de granița Borș (A3)",
    hero_title: 'Fulfillment rapid din <span class="text-gradient">Oradea</span> pentru magazine online fără limite.',
    hero_subtitle: "Externalizează complet depozitarea, ambalarea și expedierea comenzilor. Procesăm în aceeași zi până la <strong>17:00</strong>, cu livrare <strong>24h în România</strong> și <strong>48h în Europa Centrală</strong>.",
    hero_cta_primary: "Solicită Ofertă Personalizată",
    hero_cta_secondary: "Explorează Serviciile",
    kpi_1: "Acuratețe Pick & Pack",
    kpi_2: "Cut-off Same-Day Dispatch",
    kpi_3: "Livrare Cross-Border UE",
    trust_title: "Expediere zilnică din Oradea prin:",
    srv_eyebrow: "Servicii B2B Complete",
    srv_title: "Tot fluxul tău logistic, într-un singur hub din Oradea",
    srv_desc: "De la recepția containerelor și depozitare inteligentă, până la ambalare personalizată și procesarea retururilor.",
    tab_storage: "Depozitare WMS",
    tab_pickpack: "Pick & Pack",
    tab_shipping: "Expediere RO & UE",
    tab_returns: "Retururi & QC",
    tab_b2b: "Kitting & Marketplace",
    hub_eyebrow: "Poziționare Strategică",
    hub_title: "De ce Oradea este cel mai bun hub de fulfillment din România",
    hub_desc: "Situat lângă autostrada A3 și punctul de frontieră Borș II, depozitul nostru îți deschide simultan piața din România și Europa Centrală.",
    hub_select_title: "Selectează o destinație pentru timpii de tranzit",
    hub_origin: "Origine: Oradea (Bihor)",
    dest_ro_name: "România (Național)",
    dest_ro_cities: "București, Cluj, Timișoara, Iași",
    dest_hu_name: "Ungaria",
    dest_hu_cities: "Budapesta, Debrețin, Szeged",
    dest_at_name: "Austria & Slovacia",
    dest_at_cities: "Viena, Graz, Bratislava",
    dest_de_name: "Germania & Cehia",
    dest_de_cities: "München, Praga, Berlin",
    dest_pl_name: "Polonia & Italia Nord",
    dest_pl_cities: "Varșovia, Cracovia, Milano",
    hd_avg_time: "Timp mediu livrare",
    hd_lbl_couriers: "Curieri disponibili",
    hd_lbl_cod: "Ramburs (COD)",
    hd_lbl_adv: "Avantaj Oradea",
    hd_cta: "Solicită ofertă pentru această rută",
    faq_eyebrow: "Întrebări Frecvente",
    faq_title: "Tot ce trebuie să știi înainte de start",
    faq_q1: "Există un volum minim de comenzi pentru a colabora cu WestBox Oradea?",
    faq_a1: "Nu impunem un prag rigid pentru magazinele aflate la început de drum. Lucrăm atât cu branduri care procesează 50–100 de comenzi pe lună, cât și cu retaileri care depășesc 10.000 de colete lunar.",
    faq_q2: "Cum trimit marfa către depozitul vostru din Oradea?",
    faq_a2: "Poți trimite marfa direct de la furnizor/fabrică sau prin orice transportator paletizat/curier către hub-ul nostru din Oradea (Zona Industrială Borș / Eurobusiness). Echipa noastră face recepția, numărătoarea și introducerea în WMS în maximum 24 de ore.",
    faq_q3: "Puteți folosi cutiile și materialele noastre personalizate (branding)?",
    faq_a3: "Da! Putem ambala comenzile în cutii standard optimizate sau în ambalajele tale personalizate, incluzând flyere, vouchere, bandă adezivă cu logo sau hârtie de mătase pentru o experiență premium de unboxing.",
    faq_q4: "Cum gestionați livrările cu ramburs (Cash on Delivery) și retururile?",
    faq_a4: "Poți folosi contractele tale cu curierii sau tarifele noastre negociate de volum (cu decontare directă în contul tău). Retururile ajung înapoi la Oradea, sunt inspectate foto/calitativ, iar produsele conforme reintră imediat în stocul vandabil.",
    faq_q5: "Sunteți un serviciu B2B sau vindeți și către clienți finali?",
    faq_a5: "WestBox Fulfillment este un operator logistic exclusiv B2B dedicat magazinelor online și distribuitorilor. Nu vindem produse către consumatorii finali — brandul tău rămâne mereu în centrul experienței clientului.",
    cnt_eyebrow: "Hai să scalăm împreună",
    cnt_title: "Solicită o ofertă personalizată pentru magazinul tău",
    cnt_desc: "Completează detaliile de mai jos, iar un specialist logistic din Oradea îți va trimite oferta tarifară și un demo WMS în mai puțin de 4 ore lucrătoare.",
    cnt_loc_lbl: "Locație Hub Logistic",
    cnt_loc_val: "Parcul Industrial Eurobusiness / Șoseaua Borșului, Oradea, Bihor",
    cnt_hrs_lbl: "Program Operare",
    cnt_hrs_val: "Luni – Vineri: 08:00 – 18:00 (Cut-off comenzi: 17:00)",
    cnt_dir_lbl: "Contact Direct B2B",
    frm_name: "Nume complet *",
    frm_name_ph: "Ex: Andrei Popescu",
    frm_company: "Magazin Online / Companie *",
    frm_company_ph: "Ex: BrandShop.ro SRL",
    frm_email: "Email business *",
    frm_phone: "Telefon *",
    frm_cat: "Categorie produse",
    cat_fashion: "Fashion & Încălțăminte",
    cat_beauty: "Cosmetice & Beauty",
    cat_electronics: "Electronice & Gadgeturi",
    cat_home: "Casă & Grădină",
    cat_other: "Altele",
    frm_orders: "Volum estimat (comenzi/lună)",
    frm_orders_ph: "500 / lună",
    frm_notes: "Detalii produse / cerințe speciale",
    frm_notes_ph: "Tip produse, greutate medie, necesar livrare Ungaria/UE...",
    frm_submit: "Trimite Cererea de Ofertă",
    ftr_desc: "Operator logistic B2B pentru eCommerce. Depozitare, Pick & Pack și expediere rapidă în România și Europa Centrală.",
    ftr_hub: "Hub Oradea",
    ftr_contact: "Contact",
    ftr_rights: "Toate drepturile rezervate.",
    form_error: "Te rugăm să completezi toate câmpurile obligatorii (*).",
    form_success: "Mulțumim, {name}! Cererea pentru {company} a fost înregistrată. Vei primi oferta din Oradea în < 4h.",
    toast_sent: "Cererea de ofertă a fost trimisă cu succes!"
  },
  en: {
    page_title: "WestBox Fulfillment Oradea — eCommerce & Cross-Border EU Logistics",
    nav_services: "Services",
    nav_hub: "Oradea Advantage",
    nav_faq: "FAQ",
    nav_cta: "Request Quote",
    hero_badge: "Oradea Logistics Hub · 15 min from Borș Border (A3)",
    hero_title: 'Fast fulfillment from <span class="text-gradient">Oradea</span> for online stores without limits.',
    hero_subtitle: "Outsource storage, packing, and shipping completely. Same-day processing until <strong>17:00</strong>, with <strong>24h delivery in Romania</strong> and <strong>48h across Central Europe</strong>.",
    hero_cta_primary: "Request Custom Quote",
    hero_cta_secondary: "Explore Services",
    kpi_1: "Pick & Pack Accuracy",
    kpi_2: "Same-Day Dispatch Cut-off",
    kpi_3: "Cross-Border EU Delivery",
    trust_title: "Daily dispatch from Oradea via:",
    srv_eyebrow: "Complete B2B Services",
    srv_title: "Your entire logistics flow in a single Oradea hub",
    srv_desc: "From container receiving and smart warehousing to custom branded packaging and returns management.",
    tab_storage: "WMS Storage",
    tab_pickpack: "Pick & Pack",
    tab_shipping: "RO & EU Shipping",
    tab_returns: "Returns & QC",
    tab_b2b: "Kitting & Marketplace",
    hub_eyebrow: "Strategic Location",
    hub_title: "Why Oradea is Romania's top eCommerce fulfillment hub",
    hub_desc: "Located next to the A3 highway and Borș II border crossing, our warehouse unlocks both Romania and Central Europe simultaneously.",
    hub_select_title: "Select a destination to check transit times",
    hub_origin: "Origin: Oradea (Bihor)",
    dest_ro_name: "Romania (National)",
    dest_ro_cities: "Bucharest, Cluj, Timișoara, Iași",
    dest_hu_name: "Hungary",
    dest_hu_cities: "Budapest, Debrecen, Szeged",
    dest_at_name: "Austria & Slovakia",
    dest_at_cities: "Vienna, Graz, Bratislava",
    dest_de_name: "Germany & Czechia",
    dest_de_cities: "Munich, Prague, Berlin",
    dest_pl_name: "Poland & North Italy",
    dest_pl_cities: "Warsaw, Krakow, Milan",
    hd_avg_time: "Average transit time",
    hd_lbl_couriers: "Available couriers",
    hd_lbl_cod: "Cash on Delivery (COD)",
    hd_lbl_adv: "Oradea Advantage",
    hd_cta: "Request a quote for this route",
    faq_eyebrow: "Frequently Asked Questions",
    faq_title: "Everything you need to know before starting",
    faq_q1: "Is there a minimum monthly order volume to work with WestBox Oradea?",
    faq_a1: "We don't impose rigid minimums for growing stores. We work with brands shipping 50–100 orders/month as well as high-volume retailers exceeding 10,000 parcels monthly.",
    faq_q2: "How do I send inventory to your Oradea warehouse?",
    faq_a2: "You can ship directly from your supplier/factory or via any palletized carrier or courier to our Oradea hub (Borș Industrial Zone / Eurobusiness). We receive, count, and book stock into WMS within 24 hours.",
    faq_q3: "Can you use our custom branded boxes and inserts?",
    faq_a3: "Yes! We can pack orders in optimized standard boxes or your custom branded packaging, including flyers, vouchers, logo tape, or tissue paper for a premium unboxing experience.",
    faq_q4: "How do you handle Cash on Delivery (COD) and returns?",
    faq_a4: "You can use your own courier contracts or our volume-negotiated rates with direct COD payout to your bank account. Returns arrive back in Oradea, are photo-inspected, and sellable items return to stock the same day.",
    faq_q5: "Are you strictly B2B or do you also sell to end consumers?",
    faq_a5: "WestBox Fulfillment is an exclusively B2B logistics operator dedicated to online stores and distributors. We never sell directly to end consumers — your brand always stays front and center.",
    cnt_eyebrow: "Let's scale together",
    cnt_title: "Request a tailored quote for your online store",
    cnt_desc: "Fill in the details below and an Oradea logistics specialist will send your pricing proposal and WMS demo within 4 business hours.",
    cnt_loc_lbl: "Logistics Hub Location",
    cnt_loc_val: "Eurobusiness Industrial Park / Borșului Rd, Oradea, Bihor",
    cnt_hrs_lbl: "Operating Hours",
    cnt_hrs_val: "Monday – Friday: 08:00 – 18:00 (Order cut-off: 17:00)",
    cnt_dir_lbl: "Direct B2B Contact",
    frm_name: "Full Name *",
    frm_name_ph: "e.g. Alex Popescu",
    frm_company: "Online Store / Company *",
    frm_company_ph: "e.g. BrandShop Ltd",
    frm_email: "Business Email *",
    frm_phone: "Phone *",
    frm_cat: "Product Category",
    cat_fashion: "Fashion & Footwear",
    cat_beauty: "Cosmetics & Beauty",
    cat_electronics: "Electronics & Gadgets",
    cat_home: "Home & Garden",
    cat_other: "Other",
    frm_orders: "Estimated Volume (orders/mo)",
    frm_orders_ph: "500 / month",
    frm_notes: "Product details / special requirements",
    frm_notes_ph: "Product types, average weight, Hungary/EU shipping needs...",
    frm_submit: "Send Quote Request",
    ftr_desc: "B2B eCommerce logistics operator. Warehousing, Pick & Pack, and fast shipping across Romania and Central Europe.",
    ftr_hub: "Oradea Hub",
    ftr_contact: "Contact",
    ftr_rights: "All rights reserved.",
    form_error: "Please fill in all required fields (*).",
    form_success: "Thank you, {name}! Your request for {company} has been registered. You will receive our Oradea quote in < 4h.",
    toast_sent: "Quote request sent successfully!"
  },
  hu: {
    page_title: "WestBox Fulfillment Nagyvárad — eCommerce & Határon Átnyúló EU Logisztika",
    nav_services: "Szolgáltatások",
    nav_hub: "Nagyvárad Előnye",
    nav_faq: "GYIK",
    nav_cta: "Ajánlatkérés",
    hero_badge: "Nagyváradi Logisztikai Központ · 15 percre a Bors határátkelőtől (A3)",
    hero_title: 'Gyors fulfillment <span class="text-gradient">Nagyváradról</span> határok nélküli webáruházaknak.',
    hero_subtitle: "Kiszervezett raktározás, csomagolás és kiszállítás. A <strong>17:00</strong>-ig beérkező rendeléseket aznap feldolgozzuk, <strong>24 órás</strong> romániai és <strong>48 órás</strong> közép-európai kiszállítással.",
    hero_cta_primary: "Személyre Szabott Ajánlat",
    hero_cta_secondary: "Szolgáltatások Megtekintése",
    kpi_1: "Pick & Pack Pontosság",
    kpi_2: "Aznapi Feladási Határidő",
    kpi_3: "EU Határon Átnyúló Szállítás",
    trust_title: "Napi csomagfeladás Nagyváradról:",
    srv_eyebrow: "Teljes B2B Szolgáltatások",
    srv_title: "Teljes logisztikai folyamat egyetlen nagyváradi központban",
    srv_desc: "Az áruátvételtől és intelligens raktározástól az egyedi csomagolásig és visszáru-kezelésig.",
    tab_storage: "WMS Raktározás",
    tab_pickpack: "Pick & Pack",
    tab_shipping: "RO & EU Szállítás",
    tab_returns: "Visszáru & QC",
    tab_b2b: "Kitting & Marketplace",
    hub_eyebrow: "Stratégiai Elhelyezkedés",
    hub_title: "Miért Nagyvárad a legjobb eCommerce logisztikai központ",
    hub_desc: "Az A3-as autópálya és a Bors II határátkelő mellett fekvő raktárunk egyszerre nyitja meg a romániai és a magyar/közép-európai piacot.",
    hub_select_title: "Válasszon célországot a tranzitidőkhöz",
    hub_origin: "Kiindulópont: Nagyvárad (Bihar)",
    dest_ro_name: "Románia (Belföld)",
    dest_ro_cities: "Bukarest, Kolozsvár, Temesvár, Jászvásár",
    dest_hu_name: "Magyarország",
    dest_hu_cities: "Budapest, Debrecen, Szeged",
    dest_at_name: "Ausztria & Szlovákia",
    dest_at_cities: "Bécs, Graz, Pozsony",
    dest_de_name: "Németország & Csehország",
    dest_de_cities: "München, Prága, Berlin",
    dest_pl_name: "Lengyelország & Észak-Olaszország",
    dest_pl_cities: "Varsó, Krakkó, Milánó",
    hd_avg_time: "Átlagos szállítási idő",
    hd_lbl_couriers: "Elérhető futárszolgálatok",
    hd_lbl_cod: "Utánvét (COD)",
    hd_lbl_adv: "Nagyváradi Előny",
    hd_cta: "Ajánlatkérés erre az útvonalra",
    faq_eyebrow: "Gyakori Kérdések",
    faq_title: "Minden, amit az indulás előtt tudnia érdemes",
    faq_q1: "Van minimális havi rendelésszám a WestBox Nagyváraddal való együttműködéshez?",
    faq_a1: "Nem szabunk merev minimumot a növekvő webáruházaknak. Együttműködünk havi 50–100 rendelést kezelő márkákkal és havi 10 000+ csomagot feladó kereskedőkkel is.",
    faq_q2: "Hogyan küldhetem el az árut a nagyváradi raktárba?",
    faq_a2: "Az árut közvetlenül a gyártótól/beszállítótól vagy bármely raklapos/futárszolgálattal elküldheti nagyváradi központunkba (Eurobusiness Ipari Park). Csapatunk 24 órán belül átveszi és rögzíti a WMS-ben.",
    faq_q3: "Használhatják az egyedi márkázott dobozainkat és szórólapjainkat?",
    faq_a3: "Igen! Csomagolhatunk optimalizált standard dobozokba vagy az Ön egyedi csomagolásába, szórólapokkal, kuponokkal vagy logózott ragasztószalaggal a prémium unboxing élményért.",
    faq_q4: "Hogyan kezelik az utánvétes (COD) kiszállításokat és a visszárukat?",
    faq_a4: "Használhatja saját futárszerződéseit vagy kedvezményes mennyiségi díjainkat közvetlen utánvét-elszámolással. A visszáruk Nagyváradra érkeznek, fotós ellenőrzés után pedig aznap visszakerülnek az eladható készletbe.",
    faq_q5: "Kizárólag B2B szolgáltatók, vagy végfelhasználóknak is értékesítenek?",
    faq_a5: "A WestBox Fulfillment kizárólag B2B logisztikai operátor webáruházak és forgalmazók számára. Nem értékesítünk közvetlenül végfelhasználóknak — az Ön márkája marad a középpontban.",
    cnt_eyebrow: "Növekedjünk együtt",
    cnt_title: "Kérjen személyre szabott ajánlatot webáruházának",
    cnt_desc: "Töltse ki az alábbi adatokat, és nagyváradi logisztikai szakértőnk 4 munkaórán belül elküldi árajánlatát és WMS bemutatóját.",
    cnt_loc_lbl: "Logisztikai Központ Helyszíne",
    cnt_loc_val: "Eurobusiness Ipari Park / Borsi út, Nagyvárad (Oradea), Bihar",
    cnt_hrs_lbl: "Nyitvatartás",
    cnt_hrs_val: "Hétfő – Péntek: 08:00 – 18:00 (Rendelési határidő: 17:00)",
    cnt_dir_lbl: "Közvetlen B2B Kapcsolat",
    frm_name: "Teljes név *",
    frm_name_ph: "Pl.: Kovács Péter",
    frm_company: "Webáruház / Cég *",
    frm_company_ph: "Pl.: BrandShop Kft.",
    frm_email: "Üzleti e-mail *",
    frm_phone: "Telefonszám *",
    frm_cat: "Termékkategória",
    cat_fashion: "Divat & Cipő",
    cat_beauty: "Kozmetika & Szépségápolás",
    cat_electronics: "Elektronika & Kütyük",
    cat_home: "Otthon & Kert",
    cat_other: "Egyéb",
    frm_orders: "Becsült volumen (rendelés/hó)",
    frm_orders_ph: "500 / hó",
    frm_notes: "Termékadatok / egyedi igények",
    frm_notes_ph: "Terméktípus, átlagos súly, magyar/EU szállítási igények...",
    frm_submit: "Ajánlatkérés Küldése",
    ftr_desc: "B2B eCommerce logisztikai operátor. Raktározás, Pick & Pack és gyors kiszállítás Romániában és Közép-Európában.",
    ftr_hub: "Nagyváradi Hub",
    ftr_contact: "Kapcsolat",
    ftr_rights: "Minden jog fenntartva.",
    form_error: "Kérjük, töltse ki az összes kötelező mezőt (*).",
    form_success: "Köszönjük, {name}! A(z) {company} ajánlatkérését rögzítettük. 4 órán belül jelentkezünk.",
    toast_sent: "Ajánlatkérés sikeresen elküldve!"
  },
  pl: {
    page_title: "WestBox Fulfillment Oradea — Logistyka eCommerce & Cross-Border UE",
    nav_services: "Usługi",
    nav_hub: "Atut Oradea",
    nav_faq: "FAQ",
    nav_cta: "Zapytaj o Ofertę",
    hero_badge: "Hub Logistyczny Oradea · 15 min od granicy Borș (A3)",
    hero_title: 'Szybki fulfillment z <span class="text-gradient">Oradei</span> dla sklepów online bez granic.',
    hero_subtitle: "Powierz nam magazynowanie, pakowanie i wysyłkę. Realizujemy zamówienia tego samego dnia do <strong>17:00</strong>, z dostawą <strong>24h w Rumunii</strong> i <strong>48h w Europie Środkowej</strong>.",
    hero_cta_primary: "Poproś o Wycenę",
    hero_cta_secondary: "Poznaj Usługi",
    kpi_1: "Dokładność Pick & Pack",
    kpi_2: "Wysyłka Tego Samego Dnia",
    kpi_3: "Dostawa Cross-Border UE",
    trust_title: "Codzienna wysyłka z Oradei przez:",
    srv_eyebrow: "Kompleksowe Usługi B2B",
    srv_title: "Cały proces logistyczny w jednym centrum w Oradei",
    srv_desc: "Od przyjęcia towaru i inteligentnego magazynowania po pakowanie brandowane i obsługę zwrotów.",
    tab_storage: "Magazynowanie WMS",
    tab_pickpack: "Pick & Pack",
    tab_shipping: "Wysyłka RO & UE",
    tab_returns: "Zwroty & QC",
    tab_b2b: "Kitting & Marketplace",
    hub_eyebrow: "Położenie Strategiczne",
    hub_title: "Dlaczego Oradea to najlepszy hub fulfillmentowy w Rumunii",
    hub_desc: "Położony tuż przy autostradzie A3 i przejściu granicznym Borș II magazyn otwiera jednocześnie rynek rumuński i Europę Środkową.",
    hub_select_title: "Wybierz kierunek, aby sprawdzić czas tranzytu",
    hub_origin: "Punkt nadania: Oradea (Bihor)",
    dest_ro_name: "Rumunia (Krajowy)",
    dest_ro_cities: "Bukareszt, Kluż, Timișoara, Jassy",
    dest_hu_name: "Węgry",
    dest_hu_cities: "Budapeszt, Debreczyn, Segedyn",
    dest_at_name: "Austria & Słowacja",
    dest_at_cities: "Wiedeń, Graz, Bratysława",
    dest_de_name: "Niemcy & Czechy",
    dest_de_cities: "Monachium, Praga, Berlin",
    dest_pl_name: "Polska & Północne Włochy",
    dest_pl_cities: "Warszawa, Kraków, Mediolan",
    hd_avg_time: "Średni czas dostawy",
    hd_lbl_couriers: "Dostępni kurierzy",
    hd_lbl_cod: "Pobranie (COD)",
    hd_lbl_adv: "Atut Oradei",
    hd_cta: "Poproś o wycenę dla tej trasy",
    faq_eyebrow: "Częste Pytania",
    faq_title: "Wszystko, co warto wiedzieć przed startem",
    faq_q1: "Czy obowiązuje minimalna liczba zamówień do współpracy z WestBox Oradea?",
    faq_a1: "Nie narzucamy sztywnych minimów dla rozwijających się sklepów. Współpracujemy zarówno z markami wysyłającymi 50–100 paczek miesięcznie, jak i ze sprzedawcami powyżej 10 000 przesyłek.",
    faq_q2: "Jak dostarczyć towar do Waszego magazynu w Oradei?",
    faq_a2: "Towar możesz wysłać bezpośrednio od producenta lub dowolnym przewoźnikiem paletowym/kurierem do naszego hubu w Oradei (Eurobusiness Industrial Park). Przyjęcie do WMS trwa do 24h.",
    faq_q3: "Czy możecie pakować w nasze pudełka i materiały z logo (branding)?",
    faq_a3: "Tak! Pakujemy w zoptymalizowane kartony standardowe lub w Twoje opakowania z logo, ulotkami, voucherami czy taśmą firmową dla wyjątkowego unboxingu.",
    faq_q4: "Jak obsługujecie przesyłki pobraniowe (COD) i zwroty?",
    faq_a4: "Możesz korzystać ze swoich umów kurierskich lub naszych stawek wolumenowych z bezpośrednim rozliczeniem pobrania. Zwroty trafiają do Oradei, przechodzą kontrolę foto i wracają na stan tego samego dnia.",
    faq_q5: "Czy jesteście operatorem wyłącznie B2B, czy sprzedajecie też detalicznie?",
    faq_a5: "WestBox Fulfillment to wyłącznie operator logistyczny B2B dla sklepów internetowych i dystrybutorów. Nie prowadzimy sprzedaży detalicznej — Twoja marka zawsze jest na pierwszym planie.",
    cnt_eyebrow: "Skalujmy razem",
    cnt_title: "Poproś o indywidualną wycenę dla swojego sklepu",
    cnt_desc: "Wypełnij formularz poniżej, a nasz specjalista z Oradei prześle cennik i demo WMS w ciągu 4 godzin roboczych.",
    cnt_loc_lbl: "Lokalizacja Hubu Logistycznego",
    cnt_loc_val: "Park Przemysłowy Eurobusiness / ul. Borșului, Oradea, Bihor",
    cnt_hrs_lbl: "Godziny Pracy",
    cnt_hrs_val: "Poniedziałek – Piątek: 08:00 – 18:00 (Cut-off: 17:00)",
    cnt_dir_lbl: "Bezpośredni Kontakt B2B",
    frm_name: "Imię i nazwisko *",
    frm_name_ph: "Np. Jan Kowalski",
    frm_company: "Sklep Online / Firma *",
    frm_company_ph: "Np. BrandShop Sp. z o.o.",
    frm_email: "E-mail firmowy *",
    frm_phone: "Telefon *",
    frm_cat: "Kategoria produktów",
    cat_fashion: "Moda & Obuwie",
    cat_beauty: "Kosmetyki & Beauty",
    cat_electronics: "Elektronika & Gadżety",
    cat_home: "Dom & Ogród",
    cat_other: "Inne",
    frm_orders: "Szacowany wolumen (zam./mies.)",
    frm_orders_ph: "500 / mies.",
    frm_notes: "Szczegóły produktów / wymagania",
    frm_notes_ph: "Rodzaj produktów, średnia waga, wysyłka Węgry/UE...",
    frm_submit: "Wyślij Zapytanie",
    ftr_desc: "Operator logistyczny B2B dla eCommerce. Magazynowanie, Pick & Pack oraz szybka wysyłka w Rumunii i Europie Środkowej.",
    ftr_hub: "Hub Oradea",
    ftr_contact: "Kontakt",
    ftr_rights: "Wszelkie prawa zastrzeżone.",
    form_error: "Proszę wypełnić wszystkie wymagane pola (*).",
    form_success: "Dziękujemy, {name}! Zgłoszenie dla {company} zostało przyjęte. Wycenę z Oradei wyślemy w < 4h.",
    toast_sent: "Zapytanie o ofertę zostało wysłane!"
  }
};

const servicesDataByLang = {
  ro: {
    storage: {
      tag: "Recepție & Stocare Clasa A",
      title: "Depozitare Securizată & Gestiune WMS în Timp Real",
      desc: "Fiecare produs primit în centrul nostru din Oradea este verificat cantitativ și calitativ, etichetat cu cod de bare și alocat unei locații exacte. Vezi stocul în timp real, alerte de stoc minim și loturi/expirări direct din dashboard.",
      list: [
        "Recepție paleți, cutii sau containere cu raport foto în 24h",
        "Zone dedicate pentru produse standard, fragile sau cu temperatură controlată",
        "Plătești strict spațiul ocupat (pe raft sau pe palet), fără chirii fixe",
        "Inventar continuu (cycle count) cu acuratețe garantată 99.8%"
      ],
      metrics: [["< 24h", "Timp recepție marfă"], ["24/7", "Acces dashboard WMS"], ["0 RON", "Costuri fixe chirie"]]
    },
    pickpack: {
      tag: "Procesare Rapidă & Unboxing Premium",
      title: "Pick & Pack cu Scanare Barcode și Zero Erori",
      desc: "Comenzile intră automat în sistemul WMS, iar operatorii noștri colectează produsele prin scanare dublă de coduri de bare. Fiecare colet este protejat optim și ambalat standard sau cu materialele tale de branding.",
      list: [
        "Procesare în aceeași zi pentru comenzile primite până la ora 17:00",
        "Verificare 100% prin scanner pentru eliminarea coletelor greșite",
        "Ambalaje eco, folie cu bule, hârtie kraft sau cutii personalizate",
        "Inserare automată de facturi, flyere, vouchere sau mostre cadou"
      ],
      metrics: [["17:00", "Cut-off Same-Day"], ["99.8%", "Acuratețe expediere"], ["14 sec", "Timp mediu scanare"]]
    },
    shipping: {
      tag: "România & Europa Centrală",
      title: "Expediere Multi-Curier din Poarta de Vest a Țării",
      desc: "Din Oradea expediem rapid atât în toată România (24h), cât și în Ungaria, Austria, Slovacia, Cehia și Germania (24–72h). Beneficiezi de tarife negociate de volum sau îți poți conecta propriul contract de curierat.",
      list: [
        "Ridicări zilnice la 17:00 cu Sameday, FAN Courier, Cargus, GLS, DPD și Packeta",
        "Livrare națională la ușă sau la rețelele Easybox / FANbox",
        "Linii directe rutiere spre Budapesta (la 3h distanță) și Viena",
        "Generare automată AWB și trimitere link de tracking către client"
      ],
      metrics: [["24h", "Livrare România"], ["24-48h", "HU / AT / SK"], ["-30%", "Cost curier negociat"]]
    },
    returns: {
      tag: "Reverse Logistics Simplificat",
      title: "Gestionare Retururi, Inspecție Foto & Reintrare în Stoc",
      desc: "Retururile nu mai sunt o bătaie de cap. Coletele returnate ajung direct în centrul din Oradea, sunt despachetate, fotografiate dacă prezintă urme și reintroduse în stocul vandabil în aceeași zi.",
      list: [
        "Verificare integritate produs și ambalaj cu raport foto în dashboard",
        "Recondiționare, reetichetare și repunere rapidă la vânzare",
        "Notificare automată către departamentul tău de suport pentru rambursări",
        "Rapoarte lunare cu motivele principale de retur per SKU"
      ],
      metrics: [["< 24h", "Procesare retur"], ["100%", "Trasabilitate foto"], ["Auto", "Actualizare stoc WMS"]]
    },
    b2b: {
      tag: "Servicii cu Valoare Adăugată",
      title: "Kitting, Bundle-uri Promoționale & Pregătire eMAG / Amazon",
      desc: "Ai nevoie de seturi cadou, etichetare în limba maghiară/germană sau pregătirea paleților pentru depozitele eMAG Genius ori Amazon FBA? Echipa noastră execută operațiuni speciale la cerere.",
      list: [
        "Asamblare pachete promoționale (bundle-uri 1+1, seturi sezoniere)",
        "Etichetare EAN, traduceri și aplicare timbre/etichete conform normelor UE",
        "Pregătire și paletizare conform standardelor eMAG FBE și Amazon FBA",
        "Expedieri B2B paletizate către retaileri și parteneri fizici"
      ],
      metrics: [["FBE/FBA", "Conformitate 100%"], ["Custom", "Kitting & Co-packing"], ["RO+UE", "Etichetare multilingvă"]]
    }
  },
  en: {
    storage: {
      tag: "Class-A Receiving & Storage",
      title: "Secure Warehousing & Real-Time WMS Inventory",
      desc: "Every item arriving at our Oradea facility is checked for quantity and quality, barcoded, and assigned a dedicated bin. Track live stock, low-stock alerts, and batch/expiry dates from your dashboard.",
      list: [
        "Pallet, carton, or container receiving with photo report within 24h",
        "Dedicated zones for standard, fragile, or temperature-controlled goods",
        "Pay strictly for the space you use (shelf or pallet), zero fixed rent",
        "Continuous cycle counting with guaranteed 99.8% accuracy"
      ],
      metrics: [["< 24h", "Inbound receiving"], ["24/7", "WMS dashboard access"], ["0 RON", "Fixed rent fees"]]
    },
    pickpack: {
      tag: "Fast Processing & Premium Unboxing",
      title: "Barcode-Verified Pick & Pack with Zero Errors",
      desc: "Orders flow automatically into our WMS and operators pick items with double barcode scanning. Every parcel is safely cushioned and packed in standard or custom branded materials.",
      list: [
        "Same-day processing for all orders received before 17:00",
        "100% scanner verification to eliminate wrong-item shipments",
        "Eco packaging, bubble wrap, kraft paper, or custom branded boxes",
        "Automatic insertion of invoices, flyers, vouchers, or gift samples"
      ],
      metrics: [["17:00", "Same-Day Cut-off"], ["99.8%", "Dispatch accuracy"], ["14 sec", "Avg. scan time"]]
    },
    shipping: {
      tag: "Romania & Central Europe",
      title: "Multi-Carrier Dispatch from Romania's Western Gateway",
      desc: "From Oradea we ship rapidly across Romania (24h) as well as Hungary, Austria, Slovakia, Czechia, and Germany (24–72h). Use our negotiated volume rates or your own carrier contracts.",
      list: [
        "Daily 17:00 pickups with Sameday, FAN Courier, Cargus, GLS, DPD & Packeta",
        "National door-to-door or Easybox / FANbox locker delivery",
        "Direct road linehauls to Budapest (3h away) and Vienna",
        "Automated AWB generation and instant tracking link notifications"
      ],
      metrics: [["24h", "Romania delivery"], ["24-48h", "HU / AT / SK"], ["-30%", "Negotiated shipping"]]
    },
    returns: {
      tag: "Simplified Reverse Logistics",
      title: "Returns Handling, Photo Inspection & Fast Restocking",
      desc: "Returns are no longer a headache. Returned parcels arrive directly at our Oradea hub, are unboxed, photographed if damaged, and restocked as sellable inventory the same day.",
      list: [
        "Product and packaging integrity check with photo report in dashboard",
        "Refurbishing, relabeling, and rapid return to sellable stock",
        "Automated notifications to your support team for fast refunds",
        "Monthly analytics on top return reasons per SKU"
      ],
      metrics: [["< 24h", "Return processing"], ["100%", "Photo traceability"], ["Auto", "WMS stock update"]]
    },
    b2b: {
      tag: "Value-Added Services",
      title: "Kitting, Promo Bundles & eMAG / Amazon Prep",
      desc: "Need gift sets, Hungarian/German labeling, or pallet prep for eMAG Genius or Amazon FBA warehouses? Our Oradea team handles custom B2B operations on demand.",
      list: [
        "Promotional bundle assembly (1+1 packs, seasonal gift sets)",
        "EAN barcoding, translations, and EU-compliant labeling",
        "Palletization and prep matching eMAG FBE and Amazon FBA rules",
        "Palletized B2B shipments to retail chains and physical partners"
      ],
      metrics: [["FBE/FBA", "100% Compliance"], ["Custom", "Kitting & Co-packing"], ["RO+EU", "Multilingual labels"]]
    }
  },
  hu: {
    storage: {
      tag: "A-Kategóriás Áruátvétel & Tárolás",
      title: "Biztonságos Raktározás & Valós Idejű WMS Készletkezelés",
      desc: "A nagyváradi központunkba érkező minden terméket mennyiségileg és minőségileg ellenőrzünk, vonalkódozunk és pontos tárhelyre helyezünk.",
      list: [
        "Raklapok, kartonok vagy konténerek átvétele 24 órán belül fotóriporttal",
        "Külön zónák standard, törékeny vagy hőmérséklet-érzékeny termékeknek",
        "Csak a ténylegesen elfoglalt helyért fizet, fix bérleti díj nélkül",
        "Folyamatos leltárellenőrzés 99,8%-os garantált pontossággal"
      ],
      metrics: [["< 24h", "Áruátvételi idő"], ["24/7", "WMS dashboard elérés"], ["0 RON", "Fix bérleti díj"]]
    },
    pickpack: {
      tag: "Gyors Feldolgozás & Prémium Csomagolás",
      title: "Vonalkódos Pick & Pack Nulla Hibával",
      desc: "A rendelések automatikusan beérkeznek a WMS-be, munkatársaink pedig dupla vonalkód-leolvasással gyűjtik össze és csomagolják a termékeket.",
      list: [
        "17:00-ig beérkező rendelések aznapi feldolgozása",
        "100%-os szkenneres ellenőrzés a téves küldemények kizárására",
        "Környezetbarát töltőanyag vagy egyedi márkázott dobozok",
        "Számlák, szórólapok, kuponok vagy ajándékminták automatikus elhelyezése"
      ],
      metrics: [["17:00", "Aznapi határidő"], ["99.8%", "Pontosság"], ["14 mp", "Átl. szkennelési idő"]]
    },
    shipping: {
      tag: "Románia & Közép-Európa",
      title: "Többfutáros Kiszállítás az Ország Nyugati Kapujából",
      desc: "Nagyváradról gyorsan szállítunk egész Romániába (24h), valamint Magyarországra, Ausztriába, Szlovákiába, Csehországba és Németországba (24–72h).",
      list: [
        "Napi 17:00-s felvétel: Sameday, FAN Courier, Cargus, GLS, DPD és Packeta",
        "Házhozszállítás vagy csomagautomata (Easybox / Foxpost / Packeta)",
        "Közvetlen közúti járatok Budapestre (3 óra) és Bécsbe",
        "Automatikus fuvarlevél (AWB) és nyomkövetési link küldése"
      ],
      metrics: [["24h", "Románia szállítás"], ["24-48h", "HU / AT / SK"], ["-30%", "Flottakedvezmény"]]
    },
    returns: {
      tag: "Egyszerűsített Visszáru-kezelés",
      title: "Visszáru Feldolgozás, Fotós Ellenőrzés & Visszavételezés",
      desc: "A visszaküldött csomagok közvetlenül Nagyváradra érkeznek, ahol ellenőrizzük és aznap visszahelyezzük az eladható készletbe.",
      list: [
        "Termék és csomagolás épségének ellenőrzése fotóriporttal",
        "Újracsomagolás, újracímkézés és gyors visszavezetés a készletbe",
        "Automatikus értesítés az ügyfélszolgálatnak a visszatérítéshez",
        "Havi kimutatás a visszaküldési okokról termékenként"
      ],
      metrics: [["< 24h", "Visszáru kezelés"], ["100%", "Fotós követhetőség"], ["Auto", "WMS készletfrissítés"]]
    },
    b2b: {
      tag: "Értéknövelt Szolgáltatások",
      title: "Kitting, Promóciós Csomagok & eMAG / Amazon Előkészítés",
      desc: "Ajándékszett összeállításra, magyar/német címkézésre vagy eMAG Genius / Amazon FBA raklapozásra van szüksége? Csapatunk igény szerint elvégzi.",
      list: [
        "Promóciós csomagok összeállítása (1+1 akciók, szezonális szettek)",
        "EAN vonalkódozás, fordítás és EU-kompatibilis címkézés",
        "eMAG FBE és Amazon FBA előírásoknak megfelelő raklapozás",
        "Raklapos B2B kiszállítás kiskereskedelmi láncok felé"
      ],
      metrics: [["FBE/FBA", "100% Megfelelőség"], ["Egyedi", "Kitting & Co-packing"], ["RO+EU", "Többnyelvű címke"]]
    }
  },
  pl: {
    storage: {
      tag: "Przyjęcia & Magazynowanie Klasy A",
      title: "Bezpieczne Magazynowanie & Zarządzanie WMS w Czasie Rzeczywistym",
      desc: "Każdy produkt trafiający do naszego centrum w Oradei jest weryfikowany ilościowo i jakościowo, znakowany kodem kreskowym i przypisywany do lokalizacji.",
      list: [
        "Przyjęcie palet, kartonów i kontenerów z raportem foto w 24h",
        "Dedykowane strefy dla towarów standardowych, delikatnych i wrażliwych",
        "Płacisz wyłącznie za zajętą przestrzeń, bez stałych opłat za czynsz",
        "Ciągła inwentaryzacja (cycle count) z dokładnością 99,8%"
      ],
      metrics: [["< 24h", "Czas przyjęcia"], ["24/7", "Dostęp do WMS"], ["0 RON", "Stałych opłat"]]
    },
    pickpack: {
      tag: "Szybka Realizacja & Unboxing Premium",
      title: "Pick & Pack ze Skanowaniem Kodów i Zerem Błędów",
      desc: "Zamówienia trafiają automatycznie do WMS, a operatorzy kompletują je z podwójnym skanowaniem kodów kreskowych i bezpiecznym pakowaniem.",
      list: [
        "Realizacja tego samego dnia dla zamówień złożonych do 17:00",
        "100% weryfikacji skanerem eliminującej pomyłki",
        "Ekologiczne wypełniacze lub pudełka z Twoim brandingiem",
        "Automatyczne dokładanie faktur, ulotek, voucherów lub próbek"
      ],
      metrics: [["17:00", "Cut-off Same-Day"], ["99.8%", "Dokładność wysyłki"], ["14 sek", "Średni czas skanu"]]
    },
    shipping: {
      tag: "Rumunia & Europa Środkowa",
      title: "Wysyłka Multi-Kurier z Zachodniej Bramy Rumunii",
      desc: "Z Oradei wysyłamy błyskawicznie w całej Rumunii (24h) oraz na Węgry, do Austrii, Słowacji, Czech i Niemiec (24–72h).",
      list: [
        "Codzienne odbiory o 17:00: Sameday, FAN Courier, Cargus, GLS, DPD i Packeta",
        "Dostawa pod drzwi lub do automatów Easybox / Packeta",
        "Bezpośrednie linie drogowe do Budapesztu (3h drogi) i Wiednia",
        "Automatyczne generowanie listów AWB i linków śledzenia"
      ],
      metrics: [["24h", "Dostawa Rumunia"], ["24-48h", "HU / AT / SK"], ["-30%", "Niższe stawki"]]
    },
    returns: {
      tag: "Uproszczona Logistyka Zwrotów",
      title: "Obsługa Zwrotów, Inspekcja Foto & Szybki Powrót na Stan",
      desc: "Zwrócone paczki trafiają bezpośrednio do Oradei, przechodzą kontrolę jakości ze zdjęciami i tego samego dnia wracają do sprzedaży.",
      list: [
        "Kontrola stanu produktu i opakowania z raportem foto w panelu",
        "Odświeżanie, ponowne etykietowanie i szybki powrót na stan",
        "Automatyczne powiadomienia dla działu obsługi klienta",
        "Miesięczne raporty najczęstszych powodów zwrotów per SKU"
      ],
      metrics: [["< 24h", "Obsługa zwrotu"], ["100%", "Dokumentacja foto"], ["Auto", "Aktualizacja WMS"]]
    },
    b2b: {
      tag: "Usługi Dodatkowe (VAS)",
      title: "Kitting, Zestawy Promocyjne & Przygotowanie eMAG / Amazon",
      desc: "Potrzebujesz zestawów prezentowych, etykiet w języku węgierskim/niemieckim lub paletyzacji pod eMAG Genius i Amazon FBA? Zrobimy to na zlecenie.",
      list: [
        "Kompletacja zestawów promocyjnych (1+1, pakiety sezonowe)",
        "Etykietowanie EAN, tłumaczenia i oznaczenia zgodne z normami UE",
        "Przygotowanie i paletyzacja pod standardy eMAG FBE oraz Amazon FBA",
        "Wysyłki paletowe B2B do sieci handlowych i partnerów"
      ],
      metrics: [["FBE/FBA", "100% Zgodności"], ["Custom", "Kitting & Co-packing"], ["RO+UE", "Etykiety wielojęzyczne"]]
    }
  }
};

const routesDataByLang = {
  ro: {
    ro: {
      badge: "🇷🇴 Piața Națională",
      transit: "24 ore",
      title: "Acoperire 100% România cu ridicare la ora 17:00",
      desc: "Preluăm comenzile plasate până la ora 17:00 și le predăm în aceeași seară către hub-urile naționale Sameday, FAN Courier și Cargus, inclusiv pentru livrare la Easybox.",
      couriers: "Sameday, FAN Courier, Cargus, DPD",
      cod: "Da, decontare rapidă",
      advantage: "Costuri operaționale cu ~25% mai mici față de București"
    },
    hu: {
      badge: "🇭🇺 Piața Ungaria",
      transit: "24–36 ore",
      title: "La doar 15 minute de granița Borș II / A3",
      desc: "Oradea este poarta naturală spre Ungaria. Coletele pleacă direct pe autostrada M4/M35 spre Budapesta și Debrețin, fără întârzieri de tranzit prin alte hub-uri din țară.",
      couriers: "GLS Hungary, DPD HU, Packeta (Foxpost)",
      cod: "Da (HUF ramburs suportat)",
      advantage: "Livrare la fel de rapidă ca dintr-un depozit din Budapesta"
    },
    at: {
      badge: "🇦🇹🇸🇰 Austria & Slovacia",
      transit: "48 ore",
      title: "Acces direct în Europa Centrală pe coridorul Vest",
      desc: "Economisești până la 24–48 de ore față de expedierea din sudul sau estul României. Ideal pentru branduri românești care vând în Viena, Graz sau Bratislava.",
      couriers: "GLS Europe, DPD, Austrian Post",
      cod: "Da / Card & Transfer",
      advantage: "Tranzit redus cu 1–2 zile față de București"
    },
    de: {
      badge: "🇩🇪🇨🇿 Germania & Cehia",
      transit: "48–72 ore",
      title: "Livrare rutieră rapidă și predictibilă în DACH & CEE",
      desc: "Conectăm magazinul tău online cu cele mai mari piețe de eCommerce din Europa Centrală, cu tarife de coletărie optimizate și gestionare centralizată a retururilor.",
      couriers: "DHL Paket, GLS, DPD, Packeta CZ",
      cod: "Card / Ramburs CZ",
      advantage: "Stoc unic în Oradea pentru 5+ țări europene"
    },
    pl: {
      badge: "🇵🇱🇮🇹 Polonia & Italia Nord",
      transit: "48–72 ore",
      title: "Extindere cross-border fără depozite multiple",
      desc: "Nu trebuie să împarți stocul în 3 țări diferite. Din Oradea deservești simultan România, Polonia și nordul Italiei cu un singur inventar unificat în WMS.",
      couriers: "GLS, DPD, InPost / Packeta",
      cod: "Card / Ramburs PL",
      advantage: "Zero blocaj de capital în stocuri fragmentate"
    }
  },
  en: {
    ro: {
      badge: "🇷🇴 Domestic Market",
      transit: "24 hours",
      title: "100% Romania coverage with 17:00 daily pickup",
      desc: "Orders placed before 17:00 are handed over the same evening to Sameday, FAN Courier, and Cargus national hubs, including Easybox lockers.",
      couriers: "Sameday, FAN Courier, Cargus, DPD",
      cod: "Yes, fast payout",
      advantage: "~25% lower operational costs compared to Bucharest"
    },
    hu: {
      badge: "🇭🇺 Hungary Market",
      transit: "24–36 hours",
      title: "Just 15 minutes from the Borș II / A3 border",
      desc: "Oradea is the natural gateway to Hungary. Parcels travel directly via M4/M35 highways to Budapest and Debrecen with zero domestic transit delays.",
      couriers: "GLS Hungary, DPD HU, Packeta (Foxpost)",
      cod: "Yes (HUF COD supported)",
      advantage: "As fast as shipping from a Budapest warehouse"
    },
    at: {
      badge: "🇦🇹🇸🇰 Austria & Slovakia",
      transit: "48 hours",
      title: "Direct access to Central Europe via the Western corridor",
      desc: "Save 24–48 hours compared to shipping from southern or eastern Romania. Ideal for brands selling in Vienna, Graz, or Bratislava.",
      couriers: "GLS Europe, DPD, Austrian Post",
      cod: "Yes / Card & Bank",
      advantage: "1–2 days faster transit than Bucharest"
    },
    de: {
      badge: "🇩🇪🇨🇿 Germany & Czechia",
      transit: "48–72 hours",
      title: "Fast and predictable road delivery into DACH & CEE",
      desc: "Connect your store to Central Europe's largest eCommerce markets with optimized parcel rates and centralized returns handling.",
      couriers: "DHL Paket, GLS, DPD, Packeta CZ",
      cod: "Card / COD in CZ",
      advantage: "Single inventory in Oradea serving 5+ EU countries"
    },
    pl: {
      badge: "🇵🇱🇮🇹 Poland & North Italy",
      transit: "48–72 hours",
      title: "Cross-border expansion without splitting inventory",
      desc: "No need to split stock across 3 countries. From Oradea you serve Romania, Poland, and Northern Italy from one unified WMS inventory.",
      couriers: "GLS, DPD, InPost / Packeta",
      cod: "Card / COD in PL",
      advantage: "Zero capital locked in fragmented warehouses"
    }
  },
  hu: {
    ro: {
      badge: "🇷🇴 Romániai Piac",
      transit: "24 óra",
      title: "100%-os romániai lefedettség 17:00-s felvétellel",
      desc: "A 17:00-ig leadott rendeléseket még aznap este átadjuk a Sameday, FAN Courier és Cargus országos központjainak, beleértve az Easybox automatákat is.",
      couriers: "Sameday, FAN Courier, Cargus, DPD",
      cod: "Igen, gyors elszámolás",
      advantage: "~25%-kal alacsonyabb működési költség Bukaresthez képest"
    },
    hu: {
      badge: "🇭🇺 Magyarországi Piac",
      transit: "24–36 óra",
      title: "Mindössze 15 percre a Bors II / A3 határátkelőtől",
      desc: "Nagyvárad a természetes kapu Magyarország felé. A csomagok közvetlenül az M4/M35-ös autópályán indulnak Budapestre és Debrecenbe.",
      couriers: "GLS Hungary, DPD HU, Packeta (Foxpost)",
      cod: "Igen (HUF utánvét támogatott)",
      advantage: "Olyan gyors, mintha budapesti raktárból adná fel"
    },
    at: {
      badge: "🇦🇹🇸🇰 Ausztria & Szlovákia",
      transit: "48 óra",
      title: "Közvetlen kijutás Közép-Európába a nyugati folyosón",
      desc: "Akár 24–48 órát is megspórolhat a dél- vagy kelet-romániai feladáshoz képest. Ideális Bécsbe, Grazba és Pozsonyba.",
      couriers: "GLS Europe, DPD, Austrian Post",
      cod: "Igen / Kártya & Utalás",
      advantage: "1–2 nappal gyorsabb tranzit Bukaresthez képest"
    },
    de: {
      badge: "🇩🇪🇨🇿 Németország & Csehország",
      transit: "48–72 óra",
      title: "Gyors, kiszámítható közúti szállítás a DACH & CEE régióba",
      desc: "Összekötjük webáruházát Közép-Európa legnagyobb piacaival kedvező csomagdíjakkal és központi visszáru-kezeléssel.",
      couriers: "DHL Paket, GLS, DPD, Packeta CZ",
      cod: "Kártya / Cseh utánvét",
      advantage: "Egyetlen nagyváradi készlet 5+ európai országhoz"
    },
    pl: {
      badge: "🇵🇱🇮🇹 Lengyelország & Észak-Olaszország",
      transit: "48–72 óra",
      title: "Nemzetközi terjeszkedés több raktár fenntartása nélkül",
      desc: "Nem kell 3 országban külön készletet tartania. Nagyváradról egyszerre szolgálja ki Romániát, Lengyelországot és Észak-Olaszországot.",
      couriers: "GLS, DPD, InPost / Packeta",
      cod: "Kártya / Lengyel utánvét",
      advantage: "Nincs szétaprózott tőke több raktárban"
    }
  },
  pl: {
    ro: {
      badge: "🇷🇴 Rynek Krajowy RO",
      transit: "24 godziny",
      title: "100% pokrycia Rumunii z odbiorem o 17:00",
      desc: "Zamówienia złożone do 17:00 przekazujemy tego samego wieczoru do krajowych hubów Sameday, FAN Courier i Cargus, w tym do automatów Easybox.",
      couriers: "Sameday, FAN Courier, Cargus, DPD",
      cod: "Tak, szybkie rozliczenie",
      advantage: "~25% niższe koszty operacyjne niż w Bukareszcie"
    },
    hu: {
      badge: "🇭🇺 Rynek Węgierski",
      transit: "24–36 godzin",
      title: "Tylko 15 minut od przejścia granicznego Borș II / A3",
      desc: "Oradea to naturalna brama na Węgry. Paczki jadą bezpośrednio autostradą M4/M35 do Budapesztu i Debreczyna bez zbędnych przeładunków.",
      couriers: "GLS Hungary, DPD HU, Packeta (Foxpost)",
      cod: "Tak (obsługa pobrania HUF)",
      advantage: "Szybkość dostawy jak z magazynu w Budapeszcie"
    },
    at: {
      badge: "🇦🇹🇸🇰 Austria & Słowacja",
      transit: "48 godzin",
      title: "Bezpośredni dostęp do Europy Środkowej korytarzem zachodnim",
      desc: "Oszczędzasz 24–48 godzin w porównaniu do wysyłki ze wschodu lub południa Rumunii. Idealne dla sprzedaży w Wiedniu, Grazu i Bratysławie.",
      couriers: "GLS Europe, DPD, Austrian Post",
      cod: "Tak / Karta & Przelew",
      advantage: "Tranzyt krótszy o 1–2 dni względem Bukaresztu"
    },
    de: {
      badge: "🇩🇪🇨🇿 Niemcy & Czechy",
      transit: "48–72 godzin",
      title: "Szybka i przewidywalna dostawa drogowa do DACH & CEE",
      desc: "Łączymy Twój sklep z największymi rynkami eCommerce w Europie Środkowej przy zoptymalizowanych stawkach i centralnej obsłudze zwrotów.",
      couriers: "DHL Paket, GLS, DPD, Packeta CZ",
      cod: "Karta / Pobranie w CZ",
      advantage: "Jeden magazyn w Oradei dla 5+ krajów UE"
    },
    pl: {
      badge: "🇵🇱🇮🇹 Polska & Północne Włochy",
      transit: "48–72 godzin",
      title: "Ekspansja cross-border bez dzielenia zapasów",
      desc: "Nie musisz rozdzielać towaru na 3 kraje. Z Oradei obsługujesz jednocześnie Rumunię, Polskę i północne Włochy z jednego stanu w WMS.",
      couriers: "GLS, DPD, InPost / Packeta",
      cod: "Karta / Pobranie w PL",
      advantage: "Zero zamrożonego kapitału w kilku magazynach"
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initThemeToggle();
  initLanguageSwitcher();
  initScrollEffects();
  initMobileMenu();
  initServiceTabs();
  initOradeaHubMap();
  initFaqAccordion();
  initQuoteForm();
  init3DTilt();
  initScrollReveal3D();
  initKpiCounters();
});

/* --------------------------------------------------------------------------
   0. Dark Mode & Multi-Language (RO / EN / HU / PL)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("westbox_theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  document.documentElement.setAttribute("data-theme", initialTheme);

  if (!btn) return;
  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("westbox_theme", next);
  });
}

function initLanguageSwitcher() {
  const buttons = document.querySelectorAll("#langSwitcher .lang-btn");
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (!translations[lang]) return;
      currentLang = lang;
      localStorage.setItem("westbox_lang", lang);
      buttons.forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
      applyTranslations(lang);
    });
  });

  applyTranslations(currentLang);
}

function applyTranslations(lang) {
  const dict = translations[lang] || translations.ro;
  document.documentElement.setAttribute("lang", lang);
  document.title = dict.page_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  renderServicePanel(activeServiceKey);
  renderHubRoute(activeDestKey);
}

/* --------------------------------------------------------------------------
   1. Scroll Progress & Sticky Navbar
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const progress = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progress) progress.style.width = `${pct}%`;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 20);
    }

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) currentId = sec.getAttribute("id");
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* --------------------------------------------------------------------------
   3. Interactive Service Tabs (#services)
   -------------------------------------------------------------------------- */
function renderServicePanel(key) {
  const langMap = servicesDataByLang[currentLang] || servicesDataByLang.ro;
  const data = langMap[key];
  if (!data) return;

  const titleEl = document.getElementById("spTitle");
  const descEl = document.getElementById("spDesc");
  const listEl = document.getElementById("spList");
  const metricsEl = document.getElementById("spMetrics");
  const tagEl = document.querySelector(".service-tag");

  if (tagEl) tagEl.textContent = data.tag;
  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;
  if (listEl) {
    listEl.innerHTML = data.list.map((item) => `<li>${item}</li>`).join("");
  }
  if (metricsEl) {
    metricsEl.innerHTML = data.metrics
      .map(([val, lbl]) => `<div class="sm-box"><strong>${val}</strong><span>${lbl}</span></div>`)
      .join("");
  }
}

function initServiceTabs() {
  const tabs = document.querySelectorAll(".service-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeServiceKey = tab.dataset.service;
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderServicePanel(activeServiceKey);
    });
  });
}

/* --------------------------------------------------------------------------
   4. Oradea Strategic Hub Map (#oradea-hub)
   -------------------------------------------------------------------------- */
function renderHubRoute(dest) {
  const langRoutes = routesDataByLang[currentLang] || routesDataByLang.ro;
  const d = langRoutes[dest];
  if (!d) return;

  const badgeEl = document.getElementById("hdBadge");
  const transitEl = document.getElementById("hdTransit");
  const titleEl = document.getElementById("hdTitle");
  const descEl = document.getElementById("hdDesc");
  const couriersEl = document.getElementById("hdCouriers");
  const codEl = document.getElementById("hdCod");
  const advEl = document.getElementById("hdAdvantage");

  if (badgeEl) badgeEl.textContent = d.badge;
  if (transitEl) transitEl.textContent = d.transit;
  if (titleEl) titleEl.textContent = d.title;
  if (descEl) descEl.textContent = d.desc;
  if (couriersEl) couriersEl.textContent = d.couriers;
  if (codEl) codEl.textContent = d.cod;
  if (advEl) advEl.textContent = d.advantage;
}

function initOradeaHubMap() {
  const buttons = document.querySelectorAll("#hubRoutes .route-node");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDestKey = btn.dataset.dest;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderHubRoute(activeDestKey);
    });
  });
}

/* --------------------------------------------------------------------------
   5. 3D Interactive Card Tilt, Scroll Reveal & KPI Counters
   -------------------------------------------------------------------------- */
function init3DTilt() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const tiltTargets = document.querySelectorAll(
    ".hero-image-card, .service-panel, .hub-detail-card, .hub-map-card"
  );

  tiltTargets.forEach((el) => {
    el.classList.add("tilt-3d");
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const maxDeg = el.classList.contains("hero-image-card") ? 7 : 3.5;
      const rotX = (-y * maxDeg).toFixed(2);
      const rotY = (x * maxDeg).toFixed(2);
      el.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  });
}

function initScrollReveal3D() {
  const targets = document.querySelectorAll(
    ".section-header, .service-tabs, .service-panel, .hub-map-card, .hub-detail-card, .faq-item, .contact-card"
  );

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => {
    el.classList.add("reveal-3d");
    observer.observe(el);
  });
}

function initKpiCounters() {
  const counters = document.querySelectorAll(".kpi-value[data-count]");
  counters.forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const isDecimal = String(target).includes(".");
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = `${isDecimal ? val.toFixed(1) : Math.round(val)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* --------------------------------------------------------------------------
   6. FAQ Accordion (#faq)
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const items = document.querySelectorAll("#faqList .faq-item");

  items.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");
      items.forEach((i) => {
        i.classList.remove("active");
        i.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("active");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. Quote Form Validation & Submission (#quoteForm)
   -------------------------------------------------------------------------- */
function initQuoteForm() {
  const form = document.getElementById("quoteForm");
  const statusEl = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = translations[currentLang] || translations.ro;
    const name = document.getElementById("qName")?.value.trim();
    const company = document.getElementById("qCompany")?.value.trim();
    const email = document.getElementById("qEmail")?.value.trim();
    const phone = document.getElementById("qPhone")?.value.trim();

    if (!name || !company || !email || !phone) {
      if (statusEl) {
        statusEl.textContent = dict.form_error;
        statusEl.style.color = "#dc2626";
      }
      return;
    }

    if (statusEl) {
      statusEl.textContent = dict.form_success
        .replace("{name}", name)
        .replace("{company}", company);
      statusEl.style.color = "#10b981";
    }
    showToast(dict.toast_sent);
    form.reset();
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3600);
}

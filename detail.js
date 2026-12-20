/* Günlük ayrıntılar: hangi sayfalar, A4 özeti, terimler.
   Anahtar: "hafta-gün" (0'dan başlar). Sayfa görselleri s/ klasöründe (4'erli paket).
   sum: [[başlık, [madde, ...]], ...]  · **kalın** yazılabilir
   memo: "Akılda kalsın" satırı */
/* Sayfalar 4'erli paketlerde: s/<kitap>/NNN.jpg, NNN = 4'ün katı. Sayfa n, paketin (n % 4). sırasında. */
const SHEET = 4;
const sheet = k => n => 's/' + k + '/' + String(n - n % SHEET).padStart(3, '0') + '.jpg';
const BOOKS = {
 gy: {name: 'GTMSA · Yağlama Sistemi', src: sheet('gy'), w: 960, h: 1354},
 gk: {name: 'GTMSA · Motor Yakıt Sistemi', src: sheet('gk'), w: 960, h: 1354},
 mev: {name: 'Havacılık Mevzuatı ve İnsan Faktörleri', src: sheet('mev'), w: 990, h: 1383},
 gh: {name: 'GTMSA · Hava Sistemi', src: sheet('gh'), w: 959, h: 1353},
 gi: {name: 'GTMSA · İlk Hareket Sistemleri', src: sheet('gi'), w: 959, h: 1353},
 ga: {name: 'GTMSA · Ateşleme Sistemleri', src: sheet('ga'), w: 960, h: 1354},
 gg: {name: 'GTMSA · Güç Artırma Sistemleri', src: sheet('gg'), w: 959, h: 1353},
 gm: {name: 'GTMSA · Motor Çalıştırma ve Bremzesi', src: sheet('gm'), w: 959, h: 1353},
 gs: {name: 'GTMSA · Motor Gösterge Sistemleri', src: sheet('gs'), w: 960, h: 1354},
 gr: {name: 'GTMSA · Motor Yerleşimi ve Koruma', src: sheet('gr'), w: 959, h: 1353},
 up: {name: 'USA · Pnömatik Sistemler', src: sheet('up'), w: 960, h: 1354},
 uh: {name: 'USA · Hidrolik Sistemler', src: sheet('uh'), w: 960, h: 1354},
 eng: {name: 'Mesleki Yabancı Dil (Uçak Bakımı)', src: sheet('eng'), w: 990, h: 1383}
};

const DETAIL = {
 /* ---------- 1. HAFTA: GTMSA yağlama ve yakıt ---------- */
 '0-0': {
  tasks: ['Oku: GTMSA Yağlama Sistemi s. 3–14 (motor yağları)', 'A4 özetini kendi el yazınla deftere geçir', 's. 14 ölçme sorularını çöz (cevaplar s. 39)'],
  read: [{b: 'gy', f: 3, t: 14, title: 'Motor yağları: görevleri, çeşitleri ve karakteristikleri'}],
  sum: [
   ['Yağın 4 görevi', [
    '**Yağlama**: metal yüzeyler arasında film oluşturur, sürtünmeyi ve aşınmayı azaltır.',
    '**Soğutma**: parçalarda oluşan ısıyı alır.',
    '**Temizleme**: talaş, toz ve kumu taşır; bunlar **yağ filtresinde** toplanır. Filtrenin tutamadığı çok küçük parçalar laboratuvarda **SOAP** (spektrometrik yağ analizi) ile bulunur.',
    '**Korozyon önleme**: metal yüzeyleri nem ve oksijenden korur.'
   ]],
   ['Uygun yağı seçmek', [
    'Üç ana etken: **dönüş hızı**, **yatak-şaft aralığı**, **yük**. Ortam ve çalışma sıcaklığı da etkiler.',
    'Yüksek devir → aralık az → **ince** yağ. Düşük devir → aralık fazla → **kalın** (yüksek viskoziteli) yağ.'
   ]],
   ['Mineral ve sentetik yağ', [
    '**Mineral yağ**: petrolden elde edilir, ucuz, ortalama performans. Sadece **pistonlu motorlarda** kullanılır.',
    '**Sentetik yağ**: laboratuvarda üretilir, pahalı ama daha dayanıklı, daha uzun ömürlü. **Jet motorlarında** kullanılır.',
    'Sentetik tipler: **Tip 1** eski gaz türbinli motorlar · **Tip 2** modern gaz türbinli motorlar · **Tip 3** özel uçaklar (Concorde).',
    'Artısı: daha iyi viskozite, ısıl kararlılık, basınca direnç. Eksisi: pahalı, cilde zararlı, **farklı marka yağlar karıştırılamaz**.',
    'Yarı sentetik: %70–80 mineral + %20–30 sentetik.'
   ]],
   ['Yağın ana karakteristikleri (Tip 2 değerleri)', [
    '**Viskozite**: akışkanın akmaya karşı iç direnci. Sıcaklık düşünce viskozite artar, sıcaklık artınca azalır. Birimi **centistoke (cs)**.',
    '**Akma noktası**: yağın kalınlaşıp akışının durduğu sıcaklık · **≈ –57 °C**',
    '**Parlama noktası**: yağ buharının alev alacağı sıcaklık; ne kadar yüksekse yangın riski o kadar az · **250 °C üstü**',
    '**Oksidasyon direnci**: yağın oksijenle tepkimeye direnci · **≈ 220 °C**',
    '**Isıl kararlılık**: yüksek sıcaklıkta bozulmaya direnç · **≈ 340 °C**',
    '**Basınç direnci**: yağ filmi yükü taşır, eş çalışan yüzeylerin temasını önler.'
   ]],
   ['Viskozite sınıfları', [
    '**SAE**: 10W40 → **W** (winter) soğuktaki viskozite, ikinci sayı sıcaktaki viskozite. İkinci sayı büyüdükçe yağ sıcakken daha kalındır.',
    '**API**: ilk harf S benzinli, C dizel; ikinci harf performans (SA…SJ, CA…CF).',
    '**ACEA**: A benzinli, B dizel otomobil, C dizel kamyon; rakam performans (1 ekonomi, 2 genel, 3 yüksek).'
   ]]
  ],
  memo: 'yağla · soğut · temizle · koru · mineral = pistonlu, sentetik = jet · Tip 2 = modern jet · –57 / 250 / 220 / 340 °C',
  terms: ['friction|sürtünme', 'wear|aşınma', 'viscosity|viskozite', 'mineral oil|mineral yağ', 'synthetic oil|sentetik yağ', 'flash point|parlama noktası', 'pour point|akma noktası', 'oxidation|oksidasyon', 'thermal stability|ısıl kararlılık', 'piston engine|pistonlu motor'],
  words: [0, 5]
 },
 '0-1': {
  tasks: ['Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz', 'Pazartesi A4 notuna 10 dk göz at'],
  lesson: true
 },
 '0-2': {
  tasks: ['Oku: GTMSA Yağlama Sistemi s. 15–30 (sistem ve parçalar)', 'A4 özetini kendi el yazınla deftere geçir', 's. 37 ölçme sorularını çöz (cevaplar s. 39)'],
  read: [{b: 'gy', f: 15, t: 30, title: 'Yağlama sistemi: ıslak/kuru karter, alt sistemler, parçalar'}, {b: 'gy', f: 31, t: 39, title: 'Bakım uygulaması, ölçme-değerlendirme ve cevap anahtarı', skim: true}],
  sum: [
   ['Islak ve kuru karter', [
    '**Islak karter (wet sump)**: yağ motorun altındaki karterde durur. Genelde **pistonlu** motorlarda.',
    '**Kuru karter (dry sump)**: yağ **ayrı bir tankta** durur. Büyük gaz türbinli motorlarda.',
    'Ortak parçalar: dişli pompa, boşaltma pompası, **basınç tahliye valfi**, filtre ve strainer, yağ soğutucusu, parça dedektörü, sıcaklık ve basınç göstergeleri.',
    'Basınç tahliye valfi yüksek devirde basıncı sabit tutar. **Strainer** büyük, **filtre** küçük parçaları tutar. Kokpitte basınç **psi**, sıcaklık **°C** gösterilir.'
   ]],
   ['Gaz türbinli motorda yağlama', [
    'Prensip: **kapalı devre ve kuru sump**.',
    '4 alt sistem: **basınç (rezervuar)** · **scavenge (dönüş)** · **vent** · **indikasyon**.',
    'Basınç: tank → basınç pompası → basınç filtresi → yatak ve dişli kutusundaki **yağ nozulları**.',
    'Yataklarda **oil seal + air seal** birlikte kullanılır; hava basıncı yağın sump dışına kaçmasını önler.',
    '**Scavenge**: kullanılan yağı tanka geri pompalar; her kuru sump sisteminde olmak zorunda. Yağ soğutucusu bu hattadır.',
    '**Vent**: devredeki havayı atmosfere atar. **De-oiler** santrifüj ayırıcıdır, havadaki yağı ayırıp geri gönderir.',
    '**İndikasyon**: low oil pressure switch, filter clogging switch, yağ miktarı, basıncı ve sıcaklığı sensörleri.'
   ]],
   ['Parçalar', [
    '**Yağ tankı**: genelde fan kasası üzerinde. Sifon önleyici motor durunca akışı keser; **de-aerator** dönen yağdaki havayı ayırır; tank basınç valfi köpüklenmeyi önler.',
    '**Yağ pompası** ve **geri dönüş pompası**: aksesuar dişli kutusunda. Tipleri: dişli, geratör, kanatçıklı (vane).',
    '**Yağ filtresi**: kâğıt, keçe veya tel elemanlı. Biriken parçalar analize gider ve motorun durumunu gösterir.',
    '**Oil cooler**: geri dönüş hattında, tanka dönen yağı soğutur. Hava ile soğutmalı (turboprop, APU) veya **yakıtla** soğutmalı (yakıt ısınır, yağ soğur).',
    '**Magnetic chip detector**: dönüş hattında metal parçaları mıknatısla toplar; aletsiz, **elle** sökülür.'
   ]],
   ['Bakımda dikkat', [
    'Motor çalıştırılmaz, **FADEC enerjilendirilmez**; motorun önüne "Motoru çalıştırmayınız" levhası konur.',
    'Yağ sarfiyatı artarsa veya basınç düşerse dış kısımlarda kaçak kontrolü yapılır.',
    'Yağ pompasının **tamiri yoktur**: şüphelenirsen değiştir. Yeni contaları yağlayarak tak, gerekli torkta sık.',
    'Filtre bakımı **100 saatte** bir; filtre **15 mikrona** kadar tozu tutar. Yağı beyaz kâğıda dök, talaş varsa analize gönder.',
    'Tank kapağında **yakıt kokusu** varsa oil cooler kaçırıyordur.'
   ]]
  ],
  memo: 'ıslak karter = pistonlu, kuru karter = jet · basınç-scavenge-vent-indikasyon · filtre 100 saat, 15 mikron · yakıt kokusu = oil cooler kaçağı',
  terms: ['wet sump|ıslak karter', 'dry sump|kuru karter', 'pressure relief valve|basınç tahliye valfi', 'strainer|süzgeç', 'oil cooler|yağ soğutucusu', 'de-oiler|yağ ayırıcı', 'de-aerator|hava ayırıcı', 'vent|havalandırma', 'seal|sızdırmazlık elemanı', 'accessory gearbox|aksesuar dişli kutusu'],
  words: [1, 2, 3, 4]
 },
 '0-3': {
  tasks: ['İngilizce kitap: Module One – Aircraft Engines (s. 90–95), alıştırma 1–17', 'A4 özetini deftere geçir', 'Cümle kur: {L} ile 2 cümle'],
  read: [{b: 'eng', f: 90, t: 95, title: 'Module One – Aircraft Engines: thrust, pistonlu motor, gaz türbinli motor'}],
  sum: [
   ['Thrust ve Newton\'un 3. yasası', [
    '"To every action, there is an equal and opposite reaction." Her etkiye eşit ve zıt bir tepki vardır.',
    'Motor gazı hızlandırır; bu hızlanmanın tepkisi **thrust** (itki) üretir. **Propulsion** = bir cismi ileri itmek.'
   ]],
   ['Motor türleri', [
    '**Reciprocating (piston) engines**: pistonlu motorlar',
    '**Gas turbine engines**: turbojet · turbofan · turboprop · turboshaft'
   ]],
   ['Uçak motorundan beklenenler', [
    '**reliable** güvenilir · **lightweight** hafif · **powerful** güçlü · **streamlined** aerodinamik',
    '**repairable** tamir edilebilir · **fuel efficient** yakıt tasarruflu · **practical** pratik (her şeyden iki set: buji, manyeto, pompa)'
   ]],
   ['Pistonlu motorun parçaları', [
    '**cylinder** silindir · **piston** piston · **connecting rod** biyel kolu · **crankshaft** krank mili',
    '**crankcase** karter · **spark plug** buji · **intake valve** emme valfi · **exhaust valve** egzoz valfi'
   ]],
   ['Pistonlu motor 4 adımda', [
    '**Intake**: emme valfi havayı silindire alır.',
    '**Compression**: piston havayı sıkıştırır, yakıt püskürtülür.',
    '**Power**: buji karışımı ateşler, patlama pistonu iter.',
    '**Exhaust**: egzoz gazları dışarı atılır. Yakıt: **AVGAS**.'
   ]],
   ['Gaz türbinli motor', [
    '5 ana parça: **inlet → compressor → combustion chamber → turbine → exhaust nozzle**.',
    'Türbin, şaft ile kompresörü döndürür. Kalan enerji nozzle\'dan çıkar ve thrust üretir.'
   ]],
   ['Okurken dikkat', [
    'Metindeki bağlaçların altını çiz: **because**, **so**, **not only … but also**, **when**. Hangi iki fikri bağladıklarına bak.'
   ]]
  ],
  memo: 'action = reaction · intake → compression → power → exhaust · inlet → compressor → combustor → turbine → nozzle',
  terms: ['thrust|itki', 'propulsion|tahrik, ileri itme', 'reciprocating engine|pistonlu motor', 'cylinder|silindir', 'connecting rod|biyel kolu', 'crankshaft|krank mili', 'crankcase|karter', 'spark plug|buji', 'intake valve|emme valfi', 'exhaust valve|egzoz valfi', 'combustion|yanma', 'nozzle|lüle, nozul', 'ignite|ateşlemek', 'ambient|ortamdaki, çevredeki'],
  build: true
 },
 '0-5': {
  tasks: ['Oku: GTMSA Motor Yakıt Sistemi s. 3–25 ve 30–33 (FADEC)', 'A4 özetini kendi el yazınla deftere geçir', 's. 28 ve 36 sorularını çöz (cevaplar s. 38)', 'Haftanın kelimeleriyle 5 cümle yaz ve Claude\'a gönder'],
  read: [{b: 'gk', f: 3, t: 25, title: 'Yüksek basınç yakıt sistemi, FCU, nozullar, motor kumandaları'}, {b: 'gk', f: 30, t: 33, title: 'FADEC: dijital motor kontrolü'}, {b: 'gk', f: 26, t: 29, title: 'Uygulama ve ölçme-değerlendirme (s. 28 soruları)', skim: true}, {b: 'gk', f: 34, t: 38, title: 'FADEC uygulaması, sorular ve cevap anahtarı', skim: true}],
  sum: [
   ['Yüksek basınç (motor) yakıt sistemi', [
    'Alçak basınç sisteminden gelen yakıtı **yanma odasına** gönderir. Parçaları motor üzerindedir. AMM\'de **ATA 73**.',
    'Görevleri: yakıtın basıncını yükseltmek, ısıtmak, filtrelemek, ölçüp yanma odasına püskürtmek.'
   ]],
   ['Yakıtın yolu', [
    'LP kapama valfi → **~50 psi** ile LP pompa → çıkış **175 psi** → yağ soğutucu ve filtre → **HP pompa** (max devirde **~900 psi**) → FCU → manifold → **nozullar**.',
    'HP pompa yakıtı emerek çekemez; girişte basınç yoksa **kavitasyon** (buhar kabarcığı) olur, pompa hasar görür.',
    'Pompadaki relief valf **1200 psi**\'da açılır, yakıtı HP pompa girişine geri gönderir.',
    'Fazla yakıt baypas hattıyla pompaya döner ve **IDG yağını** soğutur.'
   ]],
   ['Ana parçalar', [
    '**LP fuel shut-off valve** (fire shut-off valve): elektrik kumandalı; **engine master switch** veya **engine fire switch** kumanda eder.',
    '**LP pompa**: impeller tip, sürekli akış, düşük basınç. **HP pompa**: sabit hacimli; **dişli tip** (turbofanlarda en yaygın) veya **çok pistonlu** tip (2000 psi üstü).',
    '**Isı değiştiriciler**: motor yağ soğutucusu, servo yakıt ısıtıcısı, IDG yağ soğutucusu. Yakıt ısınınca filtrede **buzlanma** önlenir.',
    '**Filtre**: LP filtre kâğıt (atılır), HP filtre tel (temizlenir). Tıkanınca **bypass valfi** açılır.',
    '**Manifold**: yakıtı nozullara dağıtır. Kaçak yakıt **shroud** içinde toplanıp **drain mast**\'a gider.',
    '**Nozul**: yakıtı **atomize** eder. Simplex (tek akışlı) ve **duplex** (primer + sekonder, flow divider valve); bir de hava püskürtmeli nozul.'
   ]],
   ['FCU (yakıt kontrol ünitesi)', [
    'Görevi: her çalışma durumunda gereken yakıtı **ölçülendirmek**.',
    '**Steady state**: idle, sabit hız. **Transient**: start, hızlanma, yavaşlama, shut-down.',
    'Bölümleri: **metering** (ölçme) · **computing** (hesaplama) · **governing** (güç kontrolü, flyweight governor) · **limiting** (motoru koruma: stall, aşırı sıcaklık, flame-out).',
    'Metering bölümünde: fuel metering valve, bypass valve, **HP shut-off valve**.'
   ]],
   ['Kumandalar ve göstergeler', [
    'Start: master switch ON → LP ve HP valfler açılır, ateşleme başlar.',
    '**Throttle** (fwd thrust lever): idle ile take-off arası; motoru durdurmak için kullanılmaz. Sürtünme freni kolu yerinde tutar.',
    'Reverse kolu: NORMAL · REVERSE IDLE · FULL REVERSE. Lever lock iki kolun aynı anda kullanılmasını engeller.',
    '**Fuel flow** (kg/saat) anlık akışı, **fuel used** (kg) son start\'tan beri yakılanı gösterir.'
   ]],
   ['FADEC', [
    '**Full Authority Digital Engine Control**: motoru tamamen yöneten bilgisayar.',
    'Parçaları: **ECU / EEC** (beyin) · **FMU** (yakıt ölçme ünitesi) · sensörler · alt sistemler.',
    'ECU\'da birbirinden bağımsız **2 kanal**: Channel A ve Channel B. Gücünü **PMA** (sabit mıknatıslı alternatör) de sağlar.',
    'Arızaları **CMCS**\'e gönderir. Bilgiler Airbus\'ta **ECAM**, Boeing\'de **EICAS** ekranında görünür.'
   ]]
  ],
  memo: '50 → 175 → 900 psi · relief 1200 psi · ATA 73 · FCU: metering, computing, governing, limiting · FADEC = ECU + FMU, 2 kanal',
  terms: ['low / high pressure (LP / HP)|alçak / yüksek basınç', 'shut-off valve|kapama valfi', 'cavitation|kavitasyon', 'fuel control unit (FCU)|yakıt kontrol ünitesi', 'metering|ölçülendirme', 'atomize|zerrelere ayırmak', 'manifold|dağıtım borusu', 'shroud|koruyucu kılıf', 'throttle|gaz kolu', 'fuel flow|yakıt akışı', 'engine control unit (ECU)|motor kontrol ünitesi'],
  words: [6, 7, 8, 9]
 },
 '0-6': {
  tasks: ['Kelime quizi: bu haftanın 10 kelimesi', 'Dil quizi: {L}', 'A4 notlarını bir kez baştan oku. Öğleden sonra serbest'],
  quiz: true
 },

 /* ---------- 2. HAFTA: GTMSA hava, ilk hareket, ateşleme ---------- */
 '1-0': {
  tasks: ['Oku: GTMSA Hava Sistemi s. 3–22 (hava dağıtımı, buz ve yağmur koruma)', 'A4 özetini kendi el yazınla deftere geçir', 's. 9–10 ve 21–22 sorularını çöz (cevaplar s. 37)'],
  read: [{b: 'gh', f: 3, t: 22, title: 'Motor hava dağıtımı ve buz/yağmur koruma sistemi'}, {b: 'gh', f: 23, t: 38, title: 'İç hava sistemi, sızdırmazlık, modül değerlendirme ve cevaplar', skim: true}],
  sum: [
   ['Motordaki 3 hava akışı', [
    '**Birinci (primary) akış**: fandan çıkıp motorun içinden (core) geçerek yanma odasına giden hava.',
    '**İkinci (bypass / secondary) akış**: fandan sonra core\'a girmeyen hava; fan kanalından geçer, mixing duct\'ta birinci hava ile karışır.',
    '**Parazit akış**: soğutma, sump basınçlandırma, buzlanma önleme ve **uçak sistemleri** (pnömatik, klima) için alınan hava.'
   ]],
   ['Bleed havası', [
    '**Bleed** havası kompresörün alçak (**LP**) veya yüksek (**HP**) kademesinden alınır.',
    'Motor düşük devirdeyken LP kademe basıncı yetmez, **high stage valve** açılır ve HP kademeden hava alınır.',
    '**Check valve** havanın geri akmasını önler. **PRSOV** (basınç regülatörü ve kapama valfi) basıncı **45 psi** civarında tutar.',
    '**Precooler** fan havası ile bleed havasını **199–227 °C**\'ye soğutur. Çıkış **254 °C**\'yi geçerse overheat switch valfi kapatır, kokpitte amber **BLEED TRIP OFF** ışığı yanar.',
    'Pnömatik hava nereye gider: klima, kabin basınçlandırma, kanat (slat) ve motor kaportası buz önleme, su sistemi, hidrolik depo, **motor çalıştırma**.'
   ]],
   ['Buz ve yağmur koruma', [
    '**Sıcak hava (pnömatik)** ile ısıtılanlar: kanat önündeki slat\'lar ve motor giriş kaportası (inlet cowl).',
    '**Elektrikle** ısıtılanlar: kokpit camları, probe\'lar (pitot vb.), alpha vane\'ler, su tahliye boruları (drain).',
    'Kanat buz önleme: kalkışta gaz kolları ileri itilince valfler **otomatik kapanır**. Mavi ışık **parlak** = valf hareket ediyor, **sönük** = valf açık.',
    '**Motor kaporta (TAI) valfi**: fan kasası üzerinde kelebek valf; elektrikle kumanda edilir, havayla çalışır, **yay ile kapalı** tutulur. Kumanda **28 V DC**, basınç anahtarı **65 psi**\'da kapanır.',
    'Cam ısıtma: E/E bölmesinde **4 kontrol ünitesi**; test anahtarı OVHT TEST / PWR TEST. Yeşil ON = ısıtma çalışıyor, amber = aşırı ısınma.',
    'Probe ısıtma: ısıtıcılara **115 V AC**, ışıklara **28 V DC**. Drain ısıtma otomatik çalışır.'
   ]],
   ['Göz at: iç hava sistemi (s. 23–34)', [
    'Görevleri: **sızdırmazlık** (yatakların air/oil seal\'larına LP hava), **basınç dengeleme** (yataklardaki eksenel yük), **iç soğutma** (HPC arka kademe havası HP türbin kanatlarını soğutur).',
    '**Labyrinth seal** dönen ve sabit parça arasında hava ile yağı ayırır.'
   ]]
  ],
  memo: 'primary · bypass · parazit · PRSOV 45 psi · precooler 199–227 °C, 254 °C\'de BLEED TRIP OFF · TAI 28 V DC · probe 115 V AC',
  terms: ['primary airflow|birinci hava akışı', 'bypass air|baypas havası', 'high stage valve|yüksek kademe valfi', 'check valve|çek valf, geri akış önleyici', 'pressure regulating and shut-off valve (PRSOV)|basınç regülatörü ve kapama valfi', 'precooler|ön soğutucu', 'overheat|aşırı ısınma', 'anti-ice|buzlanma önleme', 'inlet cowl|motor giriş kaportası', 'probe|sonda, prob', 'labyrinth seal|labirent sızdırmazlık'],
  words: [0, 1, 2]
 },
 '1-1': {
  tasks: ['Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz', 'Pazartesi A4 notuna 10 dk göz at'],
  lesson: true
 },
 '1-2': {
  tasks: ['Oku: GTMSA İlk Hareket Sistemleri s. 3–24 (marş motoru ve start sistemi)', 'A4 özetini kendi el yazınla deftere geçir', 's. 11–12 ve 23–24 sorularını çöz (cevaplar s. 47)'],
  read: [{b: 'gi', f: 3, t: 12, title: 'Marş motoru: görevi, çeşitleri, start sırası'}, {b: 'gi', f: 13, t: 24, title: 'Pnömatik ve elektrikli start sistemi, start valfi, limitler'}],
  sum: [
   ['Marş motoru (starter) ne yapar?', [
    'Motor kendi kendine dönemez; **starter** kompresörü ve yakıt pompasını döndürür.',
    'Ayrıca bakımda motoru **çevirmek (cranking)** ve uçuşta motoru **yeniden çalıştırmak** için kullanılır.',
    '2 tip: **pnömatik** (havayla, büyük motorlar) ve **elektrikli** (APU, küçük motorlar). Hareket **AGB** (aksesuar dişli kutusu) üzerinden verilir.'
   ]],
   ['Start sırası', [
    'Starter motoru döndürür → ateşleme ON ve HP yakıt ON → **yanma başlar (light-up)** → motor **kendi kendine dönebildiği devre (self-sustaining)** ulaşır → **starter kesilir (cut-off)** → motor **rölantiye (idle)** gelir.',
    'Starter kesme devri ve rölanti devri her zaman self-sustaining devrin **üstündedir**.'
   ]],
   ['Pnömatik starter', [
    'İçinde küçük bir **türbin**, **redüksiyon dişlileri** ve **kavrama (clutch)** var. Kavrama (pawl veya sprag tip) motor hızlanınca **otomatik** ayrılır.',
    'Yağlaması **çarpma (splash)** ile. Yağ doldurma ve taşma portları ile **seviye camı (sight gage)** vardır.',
    'APU\'nun elektrikli starter\'ı fırçalı DC motordur; **fırça aşınma göstergesi** vardır.'
   ]],
   ['Pnömatik start sistemi', [
    '4 parça: **starter** · **hava kanalı** · **starter shut-off valve (SOV)** · **kokpit kumandaları**.',
    'Hava kaynağı: **APU**, çalışan **diğer motor** veya **yer hava arabası (ground cart)**.',
    '**SOV**: solenoid ile kumanda edilir, havayla çalışır. Parçaları: aktüatör, kelebek, solenoid, **manuel kumanda kolu**, pozisyon anahtarı.',
    'Engine master switch ON → (modern motorlarda ECU sinyal verir) → valf açılır. Durum **ECAM / EICAS**\'ta görünür.',
    'Valf arızalıysa elle açılabilir, ama sadece kanalda hava varken.'
   ]],
   ['Starter limitleri', [
    'Starter uzun süre çalışırsa ısınır. AMM\'de **çalışma süresi**, **soğuma süresi** ve **görev döngüsü (duty cycle)** limitleri verilir; bunlara uyulur.'
   ]]
  ],
  memo: 'starter → light-up → self-sustaining → cut-off → idle · hava: APU, diğer motor, ground cart · SOV = solenoid + hava · duty cycle\'a uy',
  terms: ['starter|marş motoru', 'cranking|motoru çevirmek', 'light-up|yanmanın başlaması', 'self-sustaining speed|kendi kendine dönme devri', 'cut-off|kesme', 'clutch|kavrama', 'reduction gear|redüksiyon (hız düşürme) dişlisi', 'shut-off valve (SOV)|kapama valfi', 'ground cart|yer hava/güç arabası', 'manual override|elle kumanda', 'duty cycle|görev döngüsü'],
  words: [5, 8, 9]
 },
 '1-3': {
  tasks: ['İngilizce kitap: Module One – Aircraft Engines (s. 96–101), alıştırma 18–30', 'A4 özetini deftere geçir', 'Cümle kur: {L} ile 2 cümle'],
  read: [{b: 'eng', f: 96, t: 101, title: 'Gas turbine components, turbojet, turboprop, turbofan, turboshaft, mühendis röportajı'}],
  sum: [
   ['Gaz türbinli motorun 5 parçası', [
    '**Inlet**: havayı motora çeker. İyi tasarım = düşük yakıtla yüksek thrust.',
    '**Compressor**: havanın basıncını artırıp yanma odasına verir; **bleed air** kaynağıdır. İki tip: **axial flow** ve **centrifugal flow**.',
    '**Combustion chamber**: kompresör ile türbin arasında; yakıt-hava karışımını yakar. Örnekte **20 fuel nozzle** ve **2 igniter plug** var.',
    '**Turbine**: gazın kinetik enerjisini mekanik enerjiye çevirir; **shaft** ile kompresörü döndürür. Parçaları: inlet guide vanes + turbine blades.',
    '**Exhaust nozzle**: kalan enerjiyi hıza çevirir → **thrust**.'
   ]],
   ['4 jet motoru tipi', [
    '**Turbojet**: ilk gaz türbinli motor. Çok fakir karışım: **50 parça hava, 1 parça yakıt**. ✓ basit, hızlı, hızlı tırmanır ✗ gürültülü, çok yakıt yakar, düşük hızda verimsiz.',
    '**Turboprop**: türbin + şaft + **redüksiyon dişli kutusu** pervaneyi döndürür. ✓ yakıt tasarruflu, hafif, kısa mesafe ✗ yüksek hızda verimsiz, dişli sistemi ağır. Örnek: **Hürkuş**.',
    '**Turbofan**: önde büyük **fan**; hava ikiye ayrılır, **bypass air** motorun çevresinden geçip ekstra thrust verir. Ticari jetlerin çoğu.',
    '**Turboshaft**: gücü thrust için değil **şaftı döndürmek** için kullanır. **Helikopterlerde**.'
   ]],
   ['Okurken dikkat', [
    'Metindeki bağlaçlara bak: **because** the air needs to be subsonic · **although** they seem very different · **but** their gearing systems are heavy · **as** they are more lightweight (as = because).',
    'Röportajı (s. 101) oku: soru (A–G) ve cevap eşleştirmesi; cevapların ilk cümlesi ipucu verir.'
   ]]
  ],
  memo: 'inlet → compressor → combustion chamber → turbine → nozzle · turbojet 50:1 · turboprop = gearbox + pervane · turbofan = bypass · turboshaft = helikopter',
  terms: ['axial flow|eksenel akış', 'centrifugal flow|merkezkaç akış', 'blade|kanatçık, pala', 'stationary|sabit, dönmeyen', 'shaft|şaft, mil', 'inlet guide vane|giriş yönlendirme kanatçığı', 'lean|fakir (az yakıtlı) karışım', 'reduction gearbox|redüksiyon dişli kutusu', 'propeller|pervane', 'fan|fan', 'bypass air|baypas havası', 'rotor blade|rotor palası'],
  build: true
 },
 '1-5': {
  tasks: ['Oku: GTMSA Ateşleme Sistemleri s. 3–22', 'Oku: GTMSA İlk Hareket Sistemleri s. 25–44 (dişli kutuları, starter bakımı)', 'A4 özetini kendi el yazınla deftere geçir', 'Ateşleme s. 12 ve 22 sorularını çöz (cevaplar s. 24)', 'Haftanın kelimeleriyle 5 cümle yaz ve Claude\'a gönder'],
  read: [{b: 'ga', f: 3, t: 12, title: 'Ateşleme sistemi: exciter, buji, ateşleme kablosu'}, {b: 'ga', f: 13, t: 22, title: 'Ateşleme sisteminin bakımı ve EEC bakım mesajları'}, {b: 'gi', f: 25, t: 44, title: 'Dişli kutuları (AGB) ve starter bakımı'}, {b: 'ga', f: 23, t: 24, title: 'Ateşleme modül değerlendirme ve cevap anahtarı', skim: true}, {b: 'gi', f: 45, t: 48, title: 'İlk Hareket modül değerlendirme ve cevap anahtarı', skim: true}],
  sum: [
   ['Ateşleme sistemi', [
    'Gaz türbinli motor **kesintisiz yanar**; ateşleme sadece yanmayı **başlatmak** için gerekir: **start ignition**.',
    'Buzlanma, yoğun yağmur gibi **flame-out** (alev sönmesi) riskinde **continuous ignition** (sürekli ateşleme) açılır. Bazı uçaklarda anti-ice açılınca otomatik devreye girer.',
    'Her motorda **2 bağımsız sistem**: A ve B. Biri **acil durum barası (emergency bus)**\'ndan beslenir. Start\'ta genelde biri, sürekli ateşlemede ikisi birden çalışır.',
    'Parçalar: **exciter** · **igniter plug** (buji) · **ignition lead** (kablo) · güç kaynağı **115 V AC** · kokpit anahtarları. Modern motorlarda FADEC\'in parçası.'
   ]],
   ['Exciter (uyarıcı)', [
    '115 V AC girer → transformatör ile **2000 V** üstü → kapasitör → çıkışta **20.000 V**\'a kadar. Akım **1500 A**\'e kadar çıkar.',
    'Kapasitörler yaklaşık **1 saniyede bir** boşalıp kıvılcım üretir. Enerji **2–20 joule**.',
    '**Discharge resistor** kapasitördeki enerjiyi boşaltır; **safety resistor** buji bağlı değilken exciter\'ı korur.',
    '**Dikkat**: sistem kapalı olsa bile arızalı exciter\'da yüksek voltaj kalmış olabilir. Önce giriş fişini ayır.'
   ]],
   ['Buji ve kablo', [
    'İki buji yanma odasında, motorun **alt yarısında**. Parçaları: **dış kılıf**, **izolatör**, **merkez elektrot**.',
    '**Dalma derinliği (immersion depth)** emniyet ve ömür için kontrol edilir; ayar **bushing**\'de spacer ile bir kez yapılır.',
    '**İki mavi halka** = izolatör **berilyum oksit** (zehirli) → çıplak elle tutma. Seramik bujiler kırılgandır.',
    'Kablo: içte bakır tel, silikon kauçuk izolasyon, dışta esnek boru. Sıcak bölgede **kompresör havası** ile soğutulur; çünkü sıcaklık artınca direnç artar.'
   ]],
   ['Ateşleme bakımı: ne zaman değiştirilir?', [
    'Exciter: kılıfta ezik/çatlak, soket ayaklarında hasar, vida dişi hasarı.',
    'Kablo: izolasyonda sürtünme/aşınma veya çatlak, bozuk bağlantı ucu.',
    'Buji: darbe hasarı, gevşek/çatlak yalıtkan, uçta **katalog değerinden fazla** aşınma, şişme, karbon birikintisi. Karbonu **kazıyarak temizleme**.',
    'EEC bakım mesajı **74-AxxxB**: A = kanal (1, 2 ya da 3 = iki kanal), B = motor numarası.'
   ]],
   ['Dişli kutuları (İlk Hareket s. 25–44)', [
    'Motordan güç alıp aksesuarları döndürür; **400 kW**\'a kadar güç.',
    'Güç yolu: **IGB** (iç dişli kutusu) → **RDS** (radyal şaft, 25.000 rpm üstü) → **TGB** → **HDS** → **AGB**.',
    'AGB genelde **fan kasasında** (kolay erişim). Üzerindekiler: **starter**, AC jeneratör, yağ pompası, hidrolik pompa, yakıt pompası/FCU, FADEC alternatörü ve el ile çevirme yeri (hand crank pad).',
    'Aksesuar bağlantısı: cıvata, **V-kelepçe** veya **QAD** (hızlı sökülür) halka. **Karbon seal** yağ kaçağını önler.'
   ]],
   ['Starter bakımı', [
    'Tahliye tapasındaki **manyetik parça dedektörü** kontrol edilir; **0,10 inç (2,54 mm)**\'den büyük parça varsa starter sökülür.',
    'Yağ seviyesi sight gage\'den kontrol edilir, O-ringler yenilenir.',
    'Takarken: spline\'ları temizle, AGB yuvasını kapat, O-ringleri yağla, kılavuz pimlerini hizala, starter\'ın ağırlığını **şafta asma**, **AMM torkunda** sık.'
   ]]
  ],
  memo: 'start / continuous ignition · 2 sistem A-B · 115 V → 20.000 V, 2–20 J · iki mavi halka = zehirli · IGB → RDS → TGB → HDS → AGB · parça > 2,54 mm = starter sök',
  terms: ['start ignition|çalıştırma ateşlemesi', 'continuous ignition|sürekli ateşleme', 'flame-out|alev sönmesi', 'ignition lead|ateşleme kablosu', 'capacitor|kondansatör, kapasitör', 'discharge|boşalma, deşarj', 'insulator|yalıtkan, izolatör', 'electrode|elektrot', 'immersion depth|dalma derinliği', 'accessory gearbox (AGB)|aksesuar dişli kutusu', 'radial drive shaft|radyal tahrik şaftı', 'spline|kanallı mil (spline)', 'torque|tork'],
  words: [3, 4, 6, 7]
 },
 '1-6': {
  tasks: ['Kelime quizi: bu haftanın 10 kelimesi', 'Dil quizi: {L}', 'A4 notlarını bir kez baştan oku. Öğleden sonra serbest'],
  quiz: true
 },

 /* ---------- 3. HAFTA: GTMSA güç artırma, motor çalıştırma ve bremze ---------- */
 '2-0': {
  tasks: ['Oku: GTMSA Güç Artırma Sistemleri s. 3–20 (su enjeksiyonu ve su/metanol)', 'A4 özetini kendi el yazınla deftere geçir', 's. 10 ve 20 sorularını çöz (cevaplar s. 48)'],
  read: [{b: 'gg', f: 3, t: 10, title: 'Su enjeksiyonlu itki artırma sistemi'}, {b: 'gg', f: 11, t: 20, title: 'Su/metanol karışımı ile güç artırma'}],
  sum: [
   ['Neden güç artırma?', [
    'Amaç: gerektiğinde uçağın hızını ve motorun **itkisini artırmak**.',
    'Sıcak havada hava yoğunluğu düşer, motor daha az güç verir. Havaya **atomize su** püskürtülünce su buharlaşır, **havanın sıcaklığı düşer**, yoğunluk artar → kompresör verimi ve itki artar.',
    'Yan faydası: yanma odası giriş sıcaklığı düşer, **NOx emisyonu azalır**.'
   ]],
   ['Su enjeksiyonu (water injection)', [
    'Su tankı **gövdede**; **elektrikli pompa** suyu motorlara dağıtır, enjeksiyon basıncı **400 psi**.',
    '4 uygulama yeri: **LPC** öncesi · **HPC** öncesi · HPC sonrası (yanma odasına giden havaya sprey bar ile; B747 JT9D motorları) · LPC + HPC birlikte.',
    'LPC\'ye püskürtme daha çok performans verir. Su oranı %2,2 olunca NOx **%50** azalır.',
    'Dondurucu havada su donmasın diye **HPC**\'ye püskürtme tercih edilir.',
    'Yanma odasına direkt enjeksiyon: NOx **%90**\'a kadar azalır, core sıcaklığı düşer, sıcak parçaların ömrü uzar. **HRSG** egzoz ısısıyla **su buharı** üretip yanma odasına gönderir.'
   ]],
   ['Su/metanol (W/M) sistemi', [
    'Sıcak havada **TGT** limitini aşmamak için yakıt kısılır, güç düşer. Kompresöre **su/metanol** püskürtülür: hava soğur, kütle akışı artar, metanol de yanar → güç geri gelir.',
    'Karışım (ağırlık): **%36–38 metanol, %62–64 su**. Hacim: **%43,8 metanol, %56,2 su**.',
    'Gövdedeki depodan **elektrikli pompa** ile W/M kontrol cihazına gönderilir. Tork basıncı **75 psi**\'ın altındaysa sistem devreye girmez.',
    'Kontrol cihazı: **ölçü valfi + servo piston**, kontrol sistemi (tork basınç pistonu + **barometrik basınç kutusu**), servo sistem. Servo sıvısı olarak **motor yağı** kullanır.',
    'Göstergeler: tıkaç valfi SHUT / INDIFFERENT / OPEN · yeşil PRESSION lambası **7 psi** üstünde yanar.',
    'Bakım: hasar ve korozyon kontrolü, filtre el lambasıyla kontrol, karışım **saydam ve tortusuz** olmalı. **Metanol buharı zehirlidir**, cilde değdirme.'
   ]]
  ],
  memo: 'su → hava soğur → yoğunluk ↑ → itki ↑, NOx ↓ · pompa 400 psi · W/M ağırlıkça %36–38 metanol · metanol zehirli',
  terms: ['thrust augmentation|itki artırma', 'water injection|su enjeksiyonu', 'atomize|zerrelere ayırmak', 'density|yoğunluk', 'emission|salım, emisyon', 'spray bar|püskürtme çubuğu', 'water/methanol|su/metanol', 'metering valve|ölçü valfi', 'servo piston|servo piston', 'toxic|zehirli'],
  words: [1]
 },
 '2-1': {
  tasks: ['Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz', 'Pazartesi A4 notuna 10 dk göz at'],
  lesson: true
 },
 '2-2': {
  tasks: ['Oku: GTMSA Güç Artırma Sistemleri s. 21–28 (art yakıcı)', 'Göz at: s. 29–45 (J-79 lüle kontrolü, söküm-takma, bakım)', 'A4 özetini kendi el yazınla deftere geçir', 's. 44–45 sorularını çöz (cevaplar s. 48)'],
  read: [{b: 'gg', f: 21, t: 28, title: 'Art yakıcı (afterburner): yapısı, difüzör, egzoz konisi, hareketli lüle'}, {b: 'gg', f: 29, t: 49, title: 'J-79 değişken lüle sistemi, söküm-takma, bakım, sorular ve cevaplar', skim: true}],
  sum: [
   ['Art yakıcı (afterburner, A/B)', [
    'Türbinden çıkan gazda hâlâ **oksijen** vardır. A/B bu gaza **ek yakıt** püskürtüp yakar → ek itki.',
    'İtki artışı motor tipine göre **%25–76**. Savaş uçaklarında, Concorde ve TU-144\'te kullanılır.',
    'Yeri: türbin çerçevesi arka flanşından **hareketli lüleye** kadar.'
   ]],
   ['A/B difüzör kısmı', [
    'Görevi: türbinden çıkan gazın **hızını düşürüp basıncını artırmak**.',
    '**İç koni**: gazın türbülansını önler.',
    '**Spray bar** (20 çift): A/B yakıtını püskürtür.',
    '**Flame holder** (alev tutucu): A/B alevinin **türbine geçmesini önler**.',
    '**Liner** (gömlekler): aralarından geçen gaz egzoz kısmını soğutur.',
    '**Pilot burner**: saat 6 konumunda; A/B yakıtını ateşler (buji, yanma hücresi, yakıt ve hava borusu).'
   ]],
   ['Egzoz konisi ve hareketli lüle', [
    'Egzoz konisi A/B için **yanma odası** görevi yapar. İç gömlekler delikli ve **seramik kaplı**; 17. kademe havası alevi ortalar ve soğutur.',
    'Hareketli lüle EGT\'yi kontrol eder. **24 birinci flap** (dar boğaz) + **24 ikinci flap**; **4 hidrolik silindir** flap taşıyıcı çemberi hareket ettirir.'
   ]],
   ['Göz at: J-79 lüle kontrolü ve bakım (s. 29–41)', [
    '**Termokupl**: **kromel + alumel**; sıcaklık farkı voltaj üretir (**14–28 mV**). Sıcaklık amplifikatörü bu sinyale göre lüleyi açar veya kapatır.',
    'Lüle pompası silindirlere basınçlı yağ gönderir; silindirler **çift etkili**. Filtre **46 mikron**dan büyük parçaları tutar.',
    'Bakım: pilot burner, flap ve contalar, alev tutucu, iç koni, spray bar ve termokupllar **çatlak, aşınma, yanma** için kontrol edilir. Silindir basıncı **100–300 psi**.'
   ]]
  ],
  memo: 'A/B = egzozdaki oksijene ek yakıt · itki %25–76 · flame holder alevi türbinden uzak tutar · 24+24 flap, 4 silindir · termokupl kromel-alumel',
  terms: ['afterburner|art yakıcı', 'diffuser|difüzör', 'inner cone|iç koni', 'flame holder|alev tutucu', 'liner|gömlek', 'pilot burner|pilot ateşleyici', 'variable nozzle|değişken lüle', 'flap|flap, kapakçık', 'thermocouple|termokupl', 'actuator|çalıştırma silindiri'],
  words: [0, 2, 5]
 },
 '2-3': {
  tasks: ['İngilizce kitap: Module Five – Electrical and Electronic Terms (s. 60–69), alıştırma 1–25', 'A4 özetini deftere geçir', 'Cümle kur: {L} ile 2 cümle'],
  read: [{b: 'eng', f: 60, t: 69, title: 'Module Five – elektrik, AC/DC, iletken-yalıtkan, devreler'}],
  sum: [
   ['Electricity nedir?', [
    'Her madde **atom**lardan oluşur. Çekirdek (nucleus) = **proton** (+) + **neutron** (yüksüz); çevresinde **electron** (–) döner.',
    'Elektronların bir atomdan diğerine hareketi **electric current** oluşturur. Akımın geçtiği yol **circuit**.',
    'Mucitler: Franklin (yıldırım = statik elektrik) · Volta (ilk pil) · Faraday (elektrik motoru) · Edison (ampul, ilk santral) · Tesla (AC motor).'
   ]],
   ['AC ve DC', [
    '**DC (direct current)**: akım **tek yönde** akar. Pil, güneş paneli, termokupl üretir. Uçak, araba, pil şarjı.',
    '**AC (alternating current)**: akımın yönü sürekli **ileri-geri** değişir. Santrallerde üretilir; **uzak mesafeye az kayıpla** taşınır, evlerde kullanılır.'
   ]],
   ['Malzemeler', [
    '**Conductor** (iletken): akımı geçirir: bakır, demir, gümüş, altın.',
    '**Insulator** (yalıtkan): geçirmez: cam, kâğıt, kauçuk, plastik.',
    '**Semi-conductor** (yarı iletken): az geçirir: silisyum, germanyum.'
   ]],
   ['Devre parçaları ve türleri', [
    '**power source** (pil, jeneratör) · **protection device** (fuse, circuit breaker) · **control device** (switch, relay) · **load** (lamba, motor) · **conductor** (kablo).',
    '**Open circuit**: dönüş yolu yok, lamba yanmaz. **Closed circuit**: tamamlanmış, lamba yanar. **Short circuit**: direnç sıfır, yük yok; sigorta atar.',
    '**Series**: tek yol; bir lamba bozulursa **hepsi söner**. **Parallel**: birden çok yol; biri bozulsa **diğerleri yanmaya devam eder**.'
   ]],
   ['Okurken dikkat', [
    'Bağlaçlara bak: **If** the circuit is broken, charges cannot move · **so** the fuse will blow · **as** it is easier and cheaper (as = because) · DC is not used **as** it loses energy.'
   ]]
  ],
  memo: 'proton + · electron – · DC tek yön, AC ileri-geri · conductor / insulator / semi-conductor · series tek yol, parallel çok yol',
  terms: ['electric current|elektrik akımı', 'circuit|devre', 'charge|yük', 'direct current (DC)|doğru akım', 'alternating current (AC)|alternatif akım', 'conductor|iletken', 'insulator|yalıtkan', 'semi-conductor|yarı iletken', 'circuit breaker|devre kesici', 'fuse|sigorta', 'switch|anahtar', 'load|yük (tüketici)', 'short circuit|kısa devre', 'series / parallel|seri / paralel'],
  build: true
 },
 '2-5': {
  tasks: ['Oku: GTMSA Motor Çalıştırma ve Bremzesi s. 3–10, 16–19, 23–32 ve 49–57', 'Göz at: s. 38–45 (J-79 elle start, rölanti ve stol kontrolleri)', 'A4 özetini kendi el yazınla deftere geçir', 's. 14–15 ve 60 sorularını çöz (cevaplar s. 63–64)', 'Haftanın kelimeleriyle 5 cümle yaz ve Claude\'a gönder'],
  read: [{b: 'gm', f: 3, t: 10, title: 'Bremze, motor start sistemleri, otomatik ve manuel start'}, {b: 'gm', f: 16, t: 19, title: 'Motor indikasyon sistemi ve performans göstergeleri'}, {b: 'gm', f: 23, t: 32, title: 'Trend monitoring: vibrasyon, motor gözleme sistemi, yağ analizi, boroskop'}, {b: 'gm', f: 49, t: 57, title: 'Motor temizleme ve yabancı cisim hasarı (FOD)'}, {b: 'gm', f: 38, t: 45, title: 'J-79: elle start, rölanti, tam gaz, stol kontrolleri', skim: true}, {b: 'gm', f: 61, t: 64, title: 'Modül değerlendirme ve cevap anahtarı', skim: true}],
  sum: [
   ['Bremze', [
    'Motorun kaçak (yağ, yakıt, hidrolik) ve performans kontrollerinin **uçuştaymış gibi** yapıldığı test yeri.',
    'Ne zaman: **200–400–600 saatlik** büyük bakımlar, motor parçalarına ayrıldıktan (tear-down) sonra, aşırı devir/aşırı sıcaklık sonrası, ana parça değişince, takat düşüklüğü veya sarsıntıda.',
    'Gürültü, hava alığı ve egzoz tehlikesi, **FOD** riski yüzünden binalardan uzağa kurulur. İki tip: **sabit (kapalı)** ve **portatif**.'
   ]],
   ['Start öncesi hazırlık', [
    '**Dış**: checklist · **takozlar** · iniş takımı **pinleri** · steering by-pass pini · hava girişi ve egzoz temiz · kaportalar kilitli · alan temiz.',
    '**Kokpit**: checklist · **Technical Log Book** · APU elektrik ve hava verir · yangın ikaz testi · **fren akümülatör basıncı** yeşil bölgede · uyarı ışıkları → herkes tehlike bölgesinden uzak.'
   ]],
   ['Otomatik ve manuel start', [
    '**Auto start**: ECU/FADEC sırayı yönetir. Duct basıncı min **25 psi**. Master ON → LP yakıt valfi açılır, starter valfi açılır → N2 **%16**: ateşleme → N2 **%22**: yakıt → EGT artar → rölantide starter valfi ve ateşleme kapanır.',
    '**Manuel start**: auto arızalıysa. Starter valfi butonla açılır; N2 **%20** olunca master ON. En önemlisi **light-up** göstergesini izlemek. N2 ≈ %50\'de starter kesilir.',
    '**Engine motoring**: ateşleme **yok**, motor sadece starter ile döner. **Islak** (yakıtlı) ve **kuru** motoring; ıslaktan sonra yakıt 1 dk kuru motoring ile atılır.'
   ]],
   ['Göstergeler ve trend monitoring', [
    'Thrust doğrudan ölçülemez: **N1** (fan devri) veya **EPR** ile ayarlanır. Diğerleri: **EGT**, **N2**, **fuel flow**.',
    '**Vibrasyon**: harmonik (sabit) ve random. **Buffet** hava akımından, **flutter** yapıdaki boşluktan. Yüksek frekans (**25 Hz+**) küçük parçalar, düşük (**20 Hz-**) büyük parçalar.',
    '**Yağ analizi**: numune **depo kapağından** alınır (drain değil). **Boroskop**: motoru sökmeden içini görmek; **sabit** ve **flexible** tip.',
    'Start anında normal EGT **600–800 °C**.'
   ]],
   ['Temizleme ve FOD', [
    '3 temizleme metodu: **mekanik** (küçük çatlakları kapatabilir) · **kimyasal** (zehirli) · **ultrasonik** (ses dalgası). Pirince **nitrik asit**, alüminyuma **alkalin** kullanılmaz.',
    '**FOD** (foreign object damage): motora giren yabancı cismin kompresör/türbin palelerine verdiği hasar. Kaynaklar: cıvata, emniyet teli, **unutulan alet**, kalem, bozuk para, taş.',
    'Önlem: **aletleri say**, cebini boşalt, **FOD yürüyüşü**, hava alığını kontrol et, toz kapaklarını tak. Stall olan motorların **%60**\'ı FOD\'dur.',
    'FOD kontrol aletleri: **el feneri, pens, prob, ayna, mıknatıs**. En iyi alet: **gözlerin**.'
   ]]
  ],
  memo: 'bremze: 200–400–600 saat · takoz + pin + checklist · auto start: %16 ateşleme, %22 yakıt · motoring = ateşleme yok · FOD: aletleri say',
  terms: ['test cell|bremze, motor test yeri', 'checklist|kontrol listesi', 'landing gear pin|iniş takımı pimi', 'auto start|otomatik start', 'motoring|motoru ateşlemesiz çevirme', 'light-up|yanmanın başlaması', 'engine pressure ratio (EPR)|motor basınç oranı', 'trend monitoring|eğilim izleme', 'borescope|boroskop', 'foreign object damage (FOD)|yabancı cisim hasarı', 'stall|stol, akış kopması'],
  words: [3, 4, 6, 7, 8, 9]
 },
 '2-6': {
  tasks: ['Kelime quizi: bu haftanın 10 kelimesi', 'Dil quizi: {L}', 'A4 notlarını bir kez baştan oku. Öğleden sonra serbest'],
  quiz: true
 },

 /* ---------- 4. HAFTA: GTMSA göstergeler, yerleşim ve koruma ---------- */
 '3-0': {
  tasks: ['Oku: GTMSA Motor Gösterge Sistemleri s. 3–23 (sıcaklık, basınç, yakıt akışı, EPR)', 'A4 özetini kendi el yazınla deftere geçir', 's. 23 sorularını çöz (cevaplar s. 39)'],
  read: [{b: 'gs', f: 3, t: 19, title: 'EGT, yağ ve yakıt göstergeleri, manifold basıncı, EPR'}, {b: 'gs', f: 20, t: 23, title: 'Uygulama, kontrol listesi ve sorular', skim: true}],
  sum: [
   ['Motor göstergeleri', [
    '3 kategori: **performans (primer)** · **sistem (sekonder)** · **trend izleme** (genelde kokpitte değil).',
    '**Analog** gösterge trendi izlemeyi kolaylaştırır (saat tipi, bar tipi). **Dijital** gösterge tam değeri verir (elektromekanik, ECAM/EICAS).',
    'Limit aşımı, düşük yağ basıncı, tıkalı filtre, reverser unlock gibi durumlarda ECAM/EICAS\'ta **WARNING / CAUTION** çıkar.',
    'Veri yolu: **sensör / probe → (FADEC) → kokpit göstergesi**.'
   ]],
   ['EGT (egzoz gazı sıcaklığı)', [
    'En yüksek sıcaklık **türbin girişinde** (1400 °C üstü); burayı ölçmek zor olduğu için ölçüm **HP–LP türbin arasında** veya **LP türbin çıkışında** yapılır.',
    'Maksimum EGT yaklaşık **600–950 °C**. Sensör: **thermocouple**; sıcaklıkla orantılı **DC voltaj** üretir.',
    'Türbin kasasında birden çok termokupl **paralel** bağlıdır → **ortalama** değer alınır. Sinyal **junction box**\'tan geçer.'
   ]],
   ['Yağ ve yakıt göstergeleri', [
    'Yağ: **miktar**, **basınç** (0–75 psi), **sıcaklık** (–30…+120 °C), **filter clogged**.',
    '**Nacelle sıcaklığı**: motor ile kaporta arası; artarsa **sıcak hava kaçağı** var demektir.',
    'Yakıt: basınç (3–30 psi) ve sıcaklık (–60…+90 °C), sistem **28 V DC**.',
    '**Fuel flow**: anlık akış (kg/saat). **Fuel used**: son start\'tan beri yakılan; master switch ON yapılınca sıfırlanır.',
    'Gerçek yakıt = kalkıştaki yakıt – **fuel used**. Fuel flow transmitter **FCU ile nozullar** arasındadır.'
   ]],
   ['Manifold basıncı ve thrust göstergeleri', [
    '**Manifold basıncı** (pistonlu motor): emme manifoldundaki karışımın basıncı, **inHg**. Gaz kolu ileri → artar. Motor dururken yerin atmosfer basıncını gösterir (deniz seviyesi **29,92 inHg**); her 1000 ft\'te ≈ 1 inHg azalır.',
    'Thrust **doğrudan ölçülemez**: **N1** (fan devri) veya **EPR** ile ayarlanır.',
    '**EPR** = türbin çıkışı toplam basıncı / fan girişi toplam basıncı. Parçaları: **2 basınç sensörü**, computer (transmitter veya FADEC), kokpit göstergesi.'
   ]]
  ],
  memo: 'primer / sekonder / trend · EGT: HP–LP türbin arası, termokupl paralel = ortalama · fuel used master ON\'da sıfırlanır · thrust = N1 veya EPR',
  terms: ['parameter|parametre, değer', 'primary / secondary indication|birincil / ikincil gösterge', 'probe|prob, sonda', 'junction box|bağlantı kutusu', 'oil quantity|yağ miktarı', 'filter clogged|tıkalı filtre', 'fuel used|kullanılan yakıt', 'manifold pressure|manifold basıncı', 'engine pressure ratio (EPR)|motor basınç oranı', 'transmitter|verici'],
  words: [0, 1, 2, 3]
 },
 '3-1': {
  tasks: ['Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz', 'Pazartesi A4 notuna 10 dk göz at'],
  lesson: true
 },
 '3-2': {
  tasks: ['Oku: GTMSA Motor Gösterge Sistemleri s. 24–33 (motor hızı, tork, vibrasyon)', 'A4 özetini kendi el yazınla deftere geçir', 's. 36–38 sorularını çöz (cevaplar s. 39)'],
  read: [{b: 'gs', f: 24, t: 33, title: 'Motor hızı (N1, N2), pervane hızı, tork ve vibrasyon göstergeleri'}, {b: 'gs', f: 34, t: 39, title: 'Uygulama, sorular, modül değerlendirme ve cevaplar', skim: true}],
  sum: [
   ['Motor hızı (N1, N2, N3)', [
    'Her rotorun kendi göstergesi var: **N1** fan / LP rotor · **N2** core / HP rotor · üç rotorlu motorlarda **N3**.',
    'Gösterge **tasarım hızının yüzdesi (%)** olarak okunur. Sistem: **sensör → veri iletimi → gösterge**.',
    '**Variable reluctance** sensör: genelde **N1**; manyetik alan değişimini elektrik sinyaline çevirir.',
    '**Tachometer generator**: genelde **N2**; **dişli kutusu** üzerindedir.'
   ]],
   ['Red line ve N1 command', [
    'Gösterge üzerinde **red line** (kırmızı limit) vardır. Aşılırsa uyarı çıkar; analog göstergede kırmızı ibre **maksimum değerde kalır**.',
    'Reset ancak **gerekli bakım yapıldıktan sonra** yapılır.',
    '**N1 command / N1 limit**: kalkış, tırmanış gibi faz için gereken N1; FMS veya autothrottle hesaplar.'
   ]],
   ['Pervane hızı ve tork', [
    'Pervane hızını gösteren ayrı gösterge **yoktur**; motor devrine sabit oranla bağlıdır.',
    'Pistonlu motorda oran **1/1**; türbinli motorda devir düşürülür (C-130: **1/13,5**, Casa: **1/16**).',
    '**Tork göstergesi**: tork transmitteri yağ basıncını elektrik sinyaline çevirir; skala **0–1000 psi**. 75 psi anahtarı W/M sistemi için şarttır.'
   ]],
   ['Vibrasyon göstergesi', [
    'En önemli sekonder göstergelerden biri. Vibrasyon = rotorun **balanssızlığı** → blade veya yatak hasarının **ilk işareti**.',
    'Gösterge **unit** (genelde **0–6**) olarak okunur.',
    'Sensör: **accelerometer** (elektromanyetik veya **piezoelektrik kristal**). Genelde 2 tane: biri **kompresör**, biri **türbin** bölgesinde.',
    '**EVMU** (engine vibration monitoring unit) verileri toplar, filtreler, göstergeye ve trend sistemine gönderir.'
   ]]
  ],
  memo: 'N1 = fan, N2 = core · reluctance → N1, tacho generator → N2 · red line aşılırsa ibre takılı kalır · vibrasyon = balanssızlık, 0–6 unit',
  terms: ['rotor speed|rotor devri', 'variable reluctance sensor|değişken relüktans sensörü', 'tachometer generator|takometre jeneratörü', 'red line|kırmızı limit çizgisi', 'reset|sıfırlamak', 'torque|tork', 'imbalance|balanssızlık', 'accelerometer|ivmeölçer', 'piezoelectric|piezoelektrik'],
  words: [4, 9]
 },
 '3-3': {
  tasks: ['İngilizce kitap: Module Six – Electrical and Electronic Measuring Instruments (s. 70–79), alıştırma 1–32', 'Göz at: s. 80–84 (power, wattmeter, oscilloscope, multimeter)', 'A4 özetini deftere geçir', 'Cümle kur: {L} ile 2 cümle'],
  read: [{b: 'eng', f: 70, t: 79, title: 'Module Six – ölçme, direnç, renk kodları, voltaj, akım, Ohm yasası'}, {b: 'eng', f: 80, t: 84, title: 'Power, wattmeter, oscilloscope, multimeter', skim: true}],
  sum: [
   ['Su borusu benzetmesi', [
    'Kablodaki elektron akışı borudaki su akışına benzer.',
    '**Voltage** = su basıncı (elektronları iten kuvvet) · **Current** = akan su miktarı · **Resistance** = borunun darlığı (akışa karşı direnç).'
   ]],
   ['4 temel büyüklük', [
    '**Resistance (R)**: birimi **ohm (Ω)**; ölçüm aleti **ohmmeter**. Direnç artınca akım azalır.',
    '**Voltage (V)**: birimi **volt (V)**; **voltmeter** devreye **paralel** bağlanır (iç direnci yüksek).',
    '**Current (I)**: birimi **ampere (A)**; **ammeter** devreye **seri** bağlanır (iç direnci düşük). **Clamp meter** kabloyu kıskaçla sararak ölçer.',
    '**Power (P)**: birimi **watt (W)**; **wattmeter** (akım bobini seri, voltaj bobini paralel).'
   ]],
   ['Ohm yasası', [
    '**V = I × R** · **I = V / R** · **R = V / I**',
    'Örnek: 12 V, 0,4 A → R = 12 / 0,4 = **30 Ω**.'
   ]],
   ['Direnç renk kodu ve birimler', [
    '4 bantlı: 1. ve 2. bant = rakamlar · 3. bant = **multiplier** (sıfır sayısı) · 4. bant = **tolerance** (%).',
    'Örnek: kahverengi-siyah-turuncu-altın = 1, 0, ×1000, %5 → **10 kΩ ± %5**.',
    'Ön ekler: **mega** 10⁶ · **kilo** 10³ · **milli** 10⁻³ · **micro** 10⁻⁶. Örnek: 7500 Ω = 7,5 kΩ.',
    'Çok engineli uçaklarda DC sistem **28 V**.'
   ]],
   ['Göz at: s. 80–84', [
    '**Oscilloscope**: sinyallerin zamanla değişimini ekranda gösterir; arıza bulmada kullanılır.',
    '**Multimeter / AVOmeter**: voltaj, akım ve direnci tek cihazla ölçer.'
   ]],
   ['Okurken dikkat', [
    'Bağlaçlar: **when** the voltage increases, the current increases · voltmeter is connected in parallel **as** its internal resistance is very high · **if** we make an analogy…'
   ]]
  ],
  memo: 'V = I × R · voltmeter paralel, ammeter seri · ohm / volt / ampere / watt · kilo 10³, milli 10⁻³',
  terms: ['measurement|ölçüm', 'resistance|direnç', 'voltage|gerilim', 'potential difference|potansiyel farkı', 'ammeter|ampermetre', 'voltmeter|voltmetre', 'ohmmeter|ohmmetre', 'clamp meter|pens ampermetre', 'multimeter|multimetre', 'resistor|direnç (devre elemanı)', 'tolerance|tolerans', 'multiplier|çarpan', 'proportional|orantılı', 'oscilloscope|osiloskop'],
  build: true
 },
 '3-5': {
  tasks: ['Oku: GTMSA Motor Yerleşimi ve Koruma s. 2–11 ve 16–19 (kaportalar, mount\'lar, borular, kumandalar)', 'Oku: s. 23–25 ve 29–30 (motor değişim yöntemleri, dreyn, koruma)', 'Göz at: s. 31–35 (koruma ve kazanlama detayları)', 'A4 özetini kendi el yazınla deftere geçir', 's. 14–15 ve 28 sorularını çöz (cevaplar s. 41)', 'Haftanın kelimeleriyle 5 cümle yaz ve Claude\'a gönder'],
  read: [{b: 'gr', f: 2, t: 11, title: 'Yangın duvarı, kaportalar, access paneller, akustik paneller, motor mount\'ları'}, {b: 'gr', f: 16, t: 19, title: 'Borular, hortumlar, pompalar, kablolar ve motor kumandaları'}, {b: 'gr', f: 23, t: 25, title: 'Motor değişim yöntemleri ve dreyn sistemi'}, {b: 'gr', f: 29, t: 30, title: 'Motorun korunması ve depolanması'}, {b: 'gr', f: 31, t: 35, title: 'Koruma, stokaj ve kazanlama detayları', skim: true}, {b: 'gr', f: 12, t: 15, title: 'Uygulama ve 1. bölüm soruları', skim: true}, {b: 'gr', f: 39, t: 42, title: 'Modül değerlendirme ve cevap anahtarı', skim: true}],
  sum: [
   ['Yangın duvarı ve kaportalar', [
    'Kaportanın iç yüzünde **fire protection coating**; fan frame bölgesinde **silikon tabakalı titanyum fire seal**. Sıcak bölgedeki yangının diğer bölgelere geçmesini önler.',
    '**Cowling** görevleri: aerodinamik şekil vermek, motoru hava basıncı ve **FOD**\'a karşı korumak.',
    'Bölümler: **air inlet cowl** · **fan cowl** · **fan reverser cowl** · **core cowl** · **exhaust nozzle**.',
    'Açma sırası: **fan cowl daima ilk açılır**; kapatırken ters sıra. Fan cowl **40–55°** açılır, **hold open rod** ile tutulur.',
    'Inlet cowl\'un **noselip**\'i anti-ice havasıyla ısıtılır; inner barrel\'daki **akustik liner** fan gürültüsünü azaltır. **Core cowl** metaldir (sıcak bölge).',
    '**Pressure relief door** kompartımanda aşırı basınçta açılır; açılmışsa o bölgede **hava kaçağı kontrolü** yapılır.'
   ]],
   ['Motor mount\'ları', [
    'Motor uçağın **pylon**\'una bağlanır: **forward mount** (fan frame) + **aft mount** (türbin frame).',
    'Taşınan yükler: motor ağırlığı (y), **thrust** (x), yanal yükler (z).',
    '**Thrust sadece forward mount**\'tan aktarılır. Aft mount küresel yataklar yüzünden eksenel yük taşıyamaz; ana parçası **cross beam**.'
   ]],
   ['Borular ve kumandalar', [
    'Metal borular: yakıt, yağ, hidrolik, oksijen hatları. **Flexible hortum**: sıcak ve **titreşimli** yerlerde. Bakır boru sert ve gevrek, titreşimde çabuk kırılır.',
    'Pompalarda daima **pressure relief valve** bulunur.',
    'Motor kumandaları: **start** · **forward thrust** · **reverse thrust**. Throttle **orta konsolda**; idle–take-off arası; motoru durdurmak için kullanılmaz. Reverser\'da **interlock** vardır.'
   ]],
   ['Motor değişimi ve dreyn', [
    '**Bootstrap**: standart ama en yavaş · **kreyn destekli askı**: %30 daha hızlı · **uplift loader**: en hızlı (%40), pahalı.',
    '**Dreyn sistemi** sızan sıvıları dışarı atar; hatlar **drain mast**\'ta biter. Kaçak limit içinde mi diye hat ayrılır, şişe takılır, motor çalıştırılır, miktar **AMM** ile karşılaştırılır.'
   ]],
   ['Motorun korunması', [
    'Açık yerlere **örtü / kapak** tak; her emniyetleme için **yeni emniyet teli** kullan; ağır parçayı **caraskal** ile kaldır.',
    'Motor **45 günden** fazla depolanacaksa yakıt sistemi, aktüatörler ve kompresör korumaya alınır. Önce motor **10 dk** IDLE\'da çalıştırılır.',
    'Yakıt sistemindeki yakıt **koruma yağı** ile değiştirilir (15 mikron filtre). Park halinde inlet ve egzoza **plastik kapaklar**; tekrar kullanmadan önce söküldüğünü kontrol et.'
   ]]
  ],
  memo: 'fan cowl ilk açılır, 40–55° · thrust sadece fwd mount\'tan · bootstrap < kreyn %30 < uplift %40 · drain mast · 45 gün üstü = korumaya al',
  terms: ['cowling|kaporta', 'fire seal|yangın contası', 'hinge|menteşe', 'latch|mandal, kilit', 'hold open rod|açık tutma çubuğu', 'acoustic panel|akustik (ses yalıtım) panel', 'pylon|pilon, motor askısı', 'forward / aft mount|ön / arka bağlantı', 'flexible hose|esnek hortum', 'drain mast|tahliye borusu', 'preservation|korumaya alma'],
  words: [5, 6, 7, 8]
 },
 '3-6': {
  tasks: ['Kelime quizi: bu haftanın 10 kelimesi', 'Dil quizi: {L}', 'A4 notlarını bir kez baştan oku. Öğleden sonra serbest'],
  quiz: true
 },

 '4-0': {
  tasks: ['Oku: USA Pnömatik Sistemler s. 3–10 (hava kaynakları ve pnömatik valfler)', 'A4 özetini kendi el yazınla deftere geçir', 's. 12 sorularını çöz (cevaplar s. 48)'],
  read: [{b: 'up', f: 3, t: 10, title: 'Motor, APU, yer ünitesi, depolar ve bleed valfleri'}, {b: 'up', f: 11, t: 12, title: 'Uygulama ve sorular', skim: true}],
  sum: [
   ['Basınçlı hava kaynakları', [
    'Pnömatik havanın 3 kaynağı: **motor kompresörü (bleed air)** · **APU** · **yer ünitesi (ground cart)**.',
    'Motordan hava kompresörün iki kademesinden alınır: **düşük basınç (ara kademe)** ve **yüksek basınç (high stage)**.',
    'Yer ünitesi en fazla **60 psi** ve **232 °C (450 °F)** hava verir. Bağlarken B737\'de **pack switch\'ler OFF** olmalı.'
   ]],
   ['Bleed hattındaki valfler', [
    '**High stage valve**: yayla kapalı tutulur; pnömatik olarak kumanda edilir ve çalışır. Ara kademe basıncı yetmezse açılır.',
    '**Check valve**: iki yarım daire kelebekli; havanın yüksek basınç tarafından alçak basınç portuna **geri akmasını** önler.',
    '**PRSOV** (pressure regulating & shutoff valve): **elektrikle kumanda, pnömatikle çalışır**; çıkışı yaklaşık **45 psi**\'a ayarlar.',
    'Basınç **180 psi**\'ı geçerse overpressure switch → **BLEED TRIP OFF** lambası. Reference regulator **24 psi**, relief **28 psi**.'
   ]],
   ['Precooler ve izolasyon valfi', [
    '**Precooler**: sıcak bleed havasını **fan havası** ile soğutur. Precooler control valve **normalde açık**, tamamen pnömatik.',
    'Sıcaklık **254 °C**\'yi geçerse **BLEED TRIP OFF** yanar ve bleed valf kapanır.',
    '**Isolation (crossfeed) valve**: sol ve sağ pnömatik hattı ayırır veya birleştirir; **115 V AC motorlu**.'
   ]],
   ['Kokpit paneli', [
    '3 bleed switch (motor 1, motor 2, APU) · **DUAL BLEED** lambası (APU ve motor bleed aynı anda açık) · **çift ibreli basınç göstergesi** · **WING/BODY OVERHEAT** lambası.'
   ]]
  ],
  memo: 'motor / APU / ground cart · PRSOV = elektrikle kumanda, pnömatikle çalışır, 45 psi · 180 psi veya 254 °C → BLEED TRIP OFF · isolation valve 115 V AC',
  terms: ['bleed air|motordan alınan basınçlı hava', 'ground cart|yer hava ünitesi', 'high stage valve|yüksek kademe valfi', 'check valve|çek valf, tek yönlü valf', 'pressure regulating and shutoff valve|basınç ayar ve kesme valfi', 'overpressure|aşırı basınç', 'precooler|ön soğutucu', 'isolation valve|ayırma valfi', 'spring-loaded closed|yayla kapalı tutulan', 'duct|kanal'],
  words: [9, 2, 8]
 },
 '4-1': {
  tasks: ['Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz', 'Pazartesi A4 notuna 10 dk göz at'],
  lesson: true
 },
 '4-2': {
  tasks: ['Oku: USA Pnömatik Sistemler s. 34–42 (kabin basınçlandırma)', 'A4 özetini kendi el yazınla deftere geçir', 's. 45 sorularını çöz (cevaplar s. 49)'],
  read: [{b: 'up', f: 34, t: 42, title: 'Basınçlandırma kontrolleri, outflow valf, kontrol paneli, emniyet valfleri'}, {b: 'up', f: 43, t: 45, title: 'Uygulama, kontrol listesi ve sorular', skim: true}],
  sum: [
   ['Neden basınçlandırma?', [
    '**10.000 ft** üstünde oksijen yetersizliği başlar. Kabin irtifası yaklaşık **8.000 ft** civarında tutulur.',
    'Kabin irtifası **10.000 ft**: mürettebat oksijen kullanır · **14.000 ft**: yolcu maskeleri.',
    'Kabin basıncı, **outflow valve**\'in ne kadar açık olduğuyla ayarlanır: içeri giren hava sabit, dışarı atılan hava kontrol edilir.'
   ]],
   ['Kontrol sistemi', [
    'Modlar: **AUTO** · **STANDBY** · **MANUAL AC** · **MANUAL DC**.',
    '**Aft outflow valve**: AC veya DC motorla çalışır; **yerde tam açık**tır.',
    'Pressure controller **E/E bay**\'de, kontrol paneli **P5**\'te.',
    'AUTO modda kabin irtifası değişim hızı: tırmanışta **500 fpm**, alçalışta **350 fpm**.'
   ]],
   ['Emniyet valfleri', [
    '**Safety relief valve** (2 adet): fark basınç **8,65 psi** olunca açılır. Tipik maksimum fark basıncı **8–9 psi**.',
    '**Negative relief valve**: dış basınç kabinden **1 psid** fazla olursa açılır (gövdeyi ters basınçtan korur).',
    '**Cabin altitude warning horn**: kabin irtifası **10.000 ft**\'ı geçince çalar.'
   ]],
   ['AUTO FAIL', [
    'Otomatik mod şu durumlarda düşer: **97 V AC altı (14,9 sn)** · aşırı basınç · kabin irtifası **13.875 ft** üstü.',
    'Lambalar: **AUTO FAIL** (amber) · **STANDBY** (yeşil) · **MASTER CAUTION**. Sistem STANDBY\'a geçer.'
   ]]
  ],
  memo: 'kabin ≈ 8.000 ft · korna 10.000 ft · relief 8,65 psi · negative relief 1 psid · tırmanış 500 / alçalış 350 fpm · AUTO FAIL → STANDBY',
  terms: ['pressurization|basınçlandırma', 'cabin altitude|kabin irtifası', 'differential pressure|fark basıncı', 'outflow valve|tahliye valfi', 'safety relief valve|emniyet tahliye valfi', 'negative relief valve|negatif basınç valfi', 'rate of climb|tırmanma hızı', 'warning horn|uyarı kornası', 'controller|kontrolör'],
  words: [3]
 },
 '4-3': {
  tasks: ['İngilizce kitap: Module Three – Aircraft Systems (s. 112–119), alıştırma 1–17', 'Göz at: s. 131–132 (HYDRAULIC)', 'A4 özetini deftere geçir', 'Cümle kur: {L} ile 2 cümle'],
  read: [{b: 'eng', f: 112, t: 119, title: 'Module Three – aircraft systems, pneumatics, air conditioning, heating'}, {b: 'eng', f: 131, t: 132, title: 'HYDRAULIC – components, advantages, fluid types', skim: true}],
  sum: [
   ['Aircraft systems', [
    'Kitaptaki sistemler: **pneumatics** · **air conditioning** · **flight instruments** · **safety and warning** · **electrical power unit** · **aviation fuel** · **hydraulic** · **ice and rain protection** · **oxygen** · **aviation lights**.'
   ]],
   ['Pneumatics (s. 114–116)', [
    '**Pneumatics** = gaz veya basınçlı hava kullanan mühendislik dalı.',
    'Pnömatik havayı kullananlar: **engine starters**, **air conditioning packs**, **thermal anti-ice**, **hydraulic reservoirs**, **potable water**.',
    'Kaynaklar: **engine bleed air** · **APU load compressor** · **external ground source**.',
    'Bleed hava yaklaşık **250 °C**; **fan air** ile soğutulur. **Check valve**, havanın yüksek basınç portundan alçak basınç portuna gitmesini önler.',
    'Avantaj: hava sınırsız ve temiz, yanma tehlikesi yok, aşırı yüke karşı güvenli. Dezavantaj: basınç **6–7 bar** → büyük kuvvet yok, susturucu yoksa gürültü.'
   ]],
   ['Air conditioning ve heating (s. 116–119)', [
    'Kaynaklar: **air conditioning packs**, **ground conditioned air**, **recirculation system** → hepsi **mixing manifold**\'da karışır.',
    'Kokpit havası **left pack** + mixing manifold\'dan gelir; left pack çalışmıyorsa **right pack**\'ten.',
    'Kabin havası saatte **20–30 kez** değişir; bunun **%50**\'si filtreden geçerek tekrar kullanılır.',
    'Kargo bölümleri **pasif** ısıtılır: kabinden gelen hava kargo yan panellerinin dışından geçer.'
   ]],
   ['Göz at: Hydraulic (s. 131–132)', [
    'Parçalar: **pump**, **reservoir**, **actuating cylinder**, **pressure relief valve**, **heat exchanger**.',
    'Sıvılar: **mineral** (kırmızı) · **vegetable** (mavi, castor oil) · **synthetic** (mor, fosfat ester).'
   ]],
   ['Okurken dikkat: bu haftanın bağlaçları', [
    'The low pressure port is open when the engine is in danger, **whereas** the high pressure port is open when the pressure is not enough.',
    '**Even though** it seems to be very effective, there are some doubts that it causes corrosion.',
    '**Despite** its benefits, it can soften some plastic. → despite + isim; although + cümle.',
    '**Although** the pilots turn off the engines, the air conditioning system still continues working.'
   ]]
  ],
  memo: 'bleed ≈ 250 °C, fan air ile soğur · mixing manifold · kokpit = left pack · although / even though + cümle, despite + isim, whereas = oysa',
  terms: ['compressed air|basınçlı hava', 'bleed|hava almak', 'intermediate stage|ara kademe', 'mixing manifold|karışım odası', 'recirculation|yeniden dolaşım', 'ventilation|havalandırma', 'moisture|nem', 'outlet|çıkış ağzı', 'distribution|dağıtım', 'adjust|ayarlamak', 'determine|belirlemek', 'actuating cylinder|çalıştırma silindiri'],
  build: true
 },
 '4-5': {
  tasks: ['Oku: USA Pnömatik Sistemler s. 13–25 (klima: pack, ACM, su ayırıcı)', 'Göz at: s. 26–33 (dağıtım, kontrol, ısıtma ve sorular)', 'Oku: USA Hidrolik Sistemler s. 3–12 (depo, pompa, filtre, valfler, akü, yağlar)', 'Göz at: Hidrolik s. 16–19, 23–26, 30–34, 38 (iniş takımı, lastik, fren, steering)', 'A4 özetini kendi el yazınla deftere geçir', 'Hidrolik s. 15 sorularını çöz (cevaplar s. 44)', 'Haftanın kelimeleriyle 5 cümle yaz ve Claude\'a gönder'],
  read: [{b: 'up', f: 13, t: 25, title: 'Klima: pack, ACM, ısı eşanjörleri, su ayırıcı'}, {b: 'up', f: 26, t: 33, title: 'Dağıtım, akış ve sıcaklık kontrolü, ısıtma, sorular', skim: true}, {b: 'uh', f: 3, t: 12, title: 'Hidrolik sistem elemanları ve hidrolik yağlar'}, {b: 'uh', f: 13, t: 15, title: 'Uygulama ve sorular', skim: true}, {b: 'uh', f: 16, t: 19, title: 'İniş takımları', skim: true}, {b: 'uh', f: 23, t: 26, title: 'Tekerlekler ve lastikler', skim: true}, {b: 'uh', f: 30, t: 34, title: 'Frenler', skim: true}, {b: 'uh', f: 38, t: 39, title: 'Steering (dönüş) sistemi', skim: true}],
  sum: [
   ['Klima: pack ve soğutma yolu', [
    'Bleed hava → **flow control & shutoff valve** → **primary heat exchanger** (ram hava ile) → **ACM kompresörü** → **secondary heat exchanger** → **reheater** → **condenser** → **water extractor** → **ACM türbini** (genleşir, çok soğur).',
    '**ACM** (air cycle machine) yaklaşık **35.000 rpm** döner; yağ seviyesi için **sight gage**, metal parçacık için **magnetic plug** var.',
    '**Pack temperature control valve** (115 V AC): sıcak bleed havasını **ACM türbin çıkışına** verir → hem buzlanmayı önler hem pack çıkış sıcaklığını ayarlar.'
   ]],
   ['Su ayırma ve dağıtım', [
    '**HPWS** (yüksek basınç su ayırma): reheater + condenser + water extractor. Water extractor **santrifüj** çalışır; ayrılan su **ram hava kanalına** püskürtülür.',
    '**Mix manifold**: sağ pack\'in tamamı + sol pack\'in **%81**\'i. Sol pack\'in **%19**\'u kokpite gider.',
    'Akış: normal **55 lb/min** · high **105** · yerde APU ile **131**.',
    'Overheat switch\'ler: kompresör çıkışı **199 °C** · türbin girişi **99 °C** · pack çıkışı **121 °C**. Kargo bölümleri **pasif** ısıtılır.'
   ]],
   ['Hidrolik sistem elemanları', [
    '**Depo (reservoir)**: sıvıyı saklar, geri dönen sıvıyı soğutur; köpüklenmeyi önlemek için **pnömatik hava** veya sistemin kendi basıncı ile basınçlandırılır. Üzerinde **sight gage** var.',
    '**Pompa**: sistemin güç kaynağı. Motor tahrikli (ana, switch\'i daima **ON**) + **elektrikli** (yerde veya motor arızasında). Kendini **case drain** hattıyla yağlar ve soğutur.',
    '**Filtre**: **baypaslı** ve baypassız. Tıkanınca fark basınçla baypas açılır, sıvı **filtrelenmeden** geçer. Tel filtre temizlenir, **kâğıt filtre tekrar kullanılmaz**.',
    '**Akü (accumulator)**: gaz + sıvı hücresi (diyafram veya piston). Pompa darbelerini sönümler, acil basınç verir. Gaz ikmalinde **sistem basıncı sıfırlanır**.'
   ]],
   ['Hidrolik valfler ve borular', [
    '**Check valve**: tek yönlü akış, üzerinde **ok** var · **Restrictor**: akışı yavaşlatır · **Relief (emniyet) valfi**: aşırı basınçtan korur · **Priority valve**: önemli alıcılara öncelik · **Shuttle valve**: ana ve acil sistemden hangisi yüksekse onu geçirir · **Fire shutoff valve**: yangında pompaya giden sıvıyı keser.',
    'Borular **alüminyum** (≈ 1500 psi) veya **alaşımlı özel borular** (3000 psi). Üzerinde **renk kodlu tanıtım bandı**; titreşimli yerlerde **flexible hose**.'
   ]],
   ['Hidrolik yağlar ve göz at', [
    '**Bitkisel**: mavi, doğal kauçuk conta · **Mineral** (Mil-H-5606): **kırmızı**, sentetik kauçuk conta · **Fosfat ester** (**Skydrol 500 B4**): açık mor, yanmaz.',
    'Yanlış yağ konursa **24 saat** içinde yağ **contalarla birlikte** değiştirilir. Airbus: **yeşil, mavi, sarı** sistem.',
    'Göz at: lastikler **nitrojen** ile şişirilir, **fuse plug** aşırı basınçta havayı boşaltır · fren diski aşınması **wear indicator** ile görülür · steering yerde **hidromekanik** çalışır.'
   ]]
  ],
  memo: 'ACM 35.000 rpm · su ayırıcı santrifüj · %81 / %19 · depo basınçlı, pompa case drain · kâğıt filtre tekrar kullanılmaz · kırmızı = mineral, mor = Skydrol',
  terms: ['air conditioning pack|klima paketi', 'air cycle machine (ACM)|hava çevrim makinesi', 'heat exchanger|ısı eşanjörü', 'ram air|dinamik dış hava', 'water extractor|su ayırıcı', 'case drain|gövde boşaltma hattı', 'filter bypass|filtre baypası', 'restrictor|kısıtlayıcı', 'shuttle valve|mekik valf', 'priority valve|öncelik valfi', 'fire shutoff valve|yangın kesme valfi', 'nitrogen|azot (nitrojen)', 'fuse plug|sigorta tapa'],
  words: [0, 1, 4, 5, 6, 7]
 },
 '4-6': {
  tasks: ['Kelime quizi: bu haftanın 10 kelimesi', 'Dil quizi: {L}', 'A4 notlarını bir kez baştan oku. Öğleden sonra serbest'],
  quiz: true
 },
 /* ---------- 12. HAFTA: Mevzuat 1 ---------- */
 '11-0': {
  tasks: ['Oku: Mevzuat s. 18–25', 'A4 özetini kendi el yazınla deftere geçir', 'Bugünün kelimeleri: 5 kelime + 5 terim'],
  read: [{b: 'mev', f: 18, t: 25, title: 'Havacılık meslekleri, lisans kategorileri, ICAO ve Annex listesi'}],
  sum: [
   ['Havacılık meslekleri', [
    'Pilot, hava trafik kontrolörü, kabin memuru, ATSEP, uçuş harekat uzmanı (dispeçer) ve **hava aracı bakım teknisyeni**.'
   ]],
   ['Teknisyen ve lisans', [
    'Bakım çıkış sertifikasını (CRS) imzalamak için SHGM\'den **SHY-66 lisansı** alınır ve uçak tipi lisansa işlenir.',
    'Kategoriler: **A** hat bakım mekanik · **B1** mekanik · **B2** aviyonik · **C** üs bakım.'
   ]],
   ['ICAO (Uluslararası Sivil Havacılık Teşkilatı)', [
    '**7 Aralık 1944**\'te 52 ülke imzaladı; Türkiye kurucu üye.',
    'Birleşmiş Milletlere bağlı · merkezi **Montreal** · 192 üye.',
    'Kuralları **SARPs** (standartlar ve tavsiye edilen uygulamalar) adıyla **19 Annex** olarak yayımlanır.'
   ]],
   ['Teknisyen için önemli Annex\'ler', [
    '**Annex 1** personel lisansı · **Annex 6** uçak işletimi · **Annex 7** tescil işaretleri',
    '**Annex 8** uçuşa elverişlilik · **Annex 13** kaza ve olay incelemesi',
    '**Annex 16** çevre koruma (gürültü) · **Annex 18** tehlikeli madde taşıma · **Annex 19** emniyet yönetim sistemi (SMS)'
   ]],
   ['Türk Sivil Havacılık Kanunu', [
    '**2920 sayılı** kanun, 19.10.1983\'te yürürlüğe girdi: 7 kısım, 150 madde.'
   ]]
  ],
  memo: '1944 · 52 ülke · Montreal · 19 Annex · Annex 8 = uçuşa elverişlilik',
  terms: ['Personnel Licencing|personel lisansı (Annex 1)', 'Rules of the Air|hava kuralları (Annex 2)', 'Airworthiness of Aircraft|uçağın uçuşa elverişliliği (Annex 8)', 'Accident and Incident Investigation|kaza ve olay incelemesi (Annex 13)', 'Safety Management System|emniyet yönetim sistemi, SMS (Annex 19)'],
  words: [0, 1, 2, 3, 4]
 },
 '11-1': {
  tasks: ['Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz', 'Pazartesi A4 notuna 10 dk göz at'],
  lesson: true
 },
 '11-2': {
  tasks: ['Oku: Mevzuat s. 51–57', 'A4 özetini kendi el yazınla deftere geçir', 'Bugünün kelimeleri: 5 kelime + 5 terim'],
  read: [{b: 'mev', f: 51, t: 57, title: 'SHGM, IATA, ECAC, JAA, FAA, EASA, EUROCONTROL ve SHY/SHT mevzuatı'}],
  sum: [
   ['SHGM (Sivil Havacılık Genel Müdürlüğü)', [
    'Ulaştırma Bakanlığına bağlı, merkezi **Ankara**.',
    'Görevleri: uçuşa elverişlilik şartlarını belirlemek, personel lisansı vermek, kazaları incelemek, eğitim ve bakım kuruluşlarını denetlemek.'
   ]],
   ['Uluslararası kuruluşlar', [
    '**IATA**: 1945, Havana. Sadece **havayolu şirketleri** üye olur (~290). Merkezi Montreal.',
    '**ECAC**: 1955, 44 üye, merkezi Paris.',
    '**JAA**: 1987, kuralları **JAR**. 2010\'da yerini EASA aldı.',
    '**FAA**: ABD otoritesi, 1958, kuralları **FAR**.',
    '**EASA**: Avrupa otoritesi, merkezi **Köln**, 2003\'te tam faaliyete geçti.',
    '**EUROCONTROL**: Brüksel, 39 üye, Avrupa hava trafik yönetimi.'
   ]],
   ['Türk mevzuatı', [
    '**SHY** = yönetmelik · **SHT** = talimat.',
    '**SHY-66** personel lisansı · **SHY-145** bakım kuruluşu · **SHY-147** bakım eğitim kuruluşu · **SHY-21** sertifikasyon.'
   ]]
  ],
  memo: 'IATA = havayolları · EASA = Köln · FAA = FAR · SHY-66 lisans, SHY-145 bakım kuruluşu',
  terms: ['International Air Transport Association|Uluslararası Hava Taşımacılığı Birliği (IATA)', 'European Aviation Safety Agency|Avrupa Havacılık Emniyeti Ajansı (EASA)', 'Federal Aviation Regulations|ABD federal havacılık kuralları (FAR)', 'Joint Aviation Requirements|ortak havacılık kuralları (JAR)', 'instruction|talimat (SHT)'],
  words: [5, 6, 7, 8, 9]
 },
 '11-3': {
  tasks: ['İngilizce kitap: Module One – Personal Protective Equipment (s. 13–15), alıştırmaları çöz', 'A4 özetini deftere geçir', 'Cümle kur: {L} ile 2 cümle'],
  read: [{b: 'eng', f: 13, t: 15, title: 'Unit One – Personal Protective Equipment'}],
  sum: [
   ['Koruyucu ekipman (PPE)', [
    '**helmet** baret · **safety glasses** gözlük · **ear plugs** kulak tıkacı · **dust mask** toz maskesi · **safety gloves** eldiven · **protective boots** iş botu'
   ]],
   ['Bakım dilinde kalıplar', [
    '**Wear … to …**: "Wear ear plugs **to** prevent hearing loss." Buradaki to = -mek için (amaç).',
    '**Make sure that …**: "Make sure that the area is clean." (… olduğundan emin ol)',
    '**You must …** (zorunlu) · **Do not …** (yasak): "Do not wear jewellery in the hangar."'
   ]],
   ['Okuma ipucu', [
    'Bilmediğin kelimeyi önce cümlenin içinde tahmin et, sonra listeden kontrol et.',
    '1. alıştırmayı İngilizce 2–3 kısa cümleyle cevapla.'
   ]]
  ],
  memo: 'Wear + ekipman + to + fiil · Make sure that … · Do not …',
  terms: ['helmet|baret, kask', 'safety glasses|koruyucu gözlük', 'ear plugs|kulak tıkacı', 'dust mask|toz maskesi', 'safety gloves|koruyucu eldiven', 'protective boots|iş botu', 'jewellery|takı', 'flammable|yanıcı', 'prevent|önlemek', 'hearing loss|işitme kaybı'],
  build: true
 },
 '11-5': {
  tasks: ['Oku: SHY-66 bakım personeli lisansı (s. 58–71)', 'A4 özetini deftere geçir', 'Göz gezdir: 2920 sayılı kanun (s. 26–50), sadece başlıklar', 'Haftanın kelimeleriyle 5 cümle yaz ve Claude\'a gönder'],
  read: [{b: 'mev', f: 58, t: 71, title: 'SHY-66: lisans kategorileri, imtiyazlar, deneyim şartları ve formlar'}, {b: 'mev', f: 26, t: 50, title: '2920 sayılı Türk Sivil Havacılık Kanunu', skim: true}],
  sum: [
   ['Lisans kategorileri', [
    'Başvuru için en az **18 yaş**.',
    '**B1** yapı, motor, mekanik ve elektrik; aviyonikte yalnızca basit testler. Alt kategoriler: **B1.1** türbin uçak · **B1.2** pistonlu uçak · **B1.3** türbin helikopter · **B1.4** pistonlu helikopter.',
    '**B2** aviyonik ve elektrik sistemleri.',
    '**B3** 2000 kg ve altı, pistonlu, basınçsız uçaklar.',
    '**C** üs bakım sonrası sertifika.'
   ]],
   ['Deneyim şartı (B1.1 ve B2)', [
    'Teknik eğitim yoksa **5 yıl** · kabul edilen teknik eğitimle **3 yıl** · SHY-147 temel kursuyla **2 yıl**.',
    'Sınavlar ve deneyim başvurudan önceki **10 yıl** içinde olmalı.',
    'Lisans istendiğinde **24 saat** içinde gösterilir.'
   ]],
   ['Formlar', [
    '**19M** ilk başvuru · **19K** kredilendirme · **19T** tip ilavesi · **19** temdit (yenileme) · **19D** dönüşüm'
   ]],
   ['2920 sayılı kanun (göz gezdir)', [
    'Teknisyeni en çok ilgilendiren: **madde 85–89** (muayene, uçuşa elverişlilik belgesi, uçakta bulunması gereken belgeler).'
   ]]
  ],
  memo: '18 yaş · 5/3/2 yıl deneyim · 10 yıl içinde · 24 saatte göster',
  terms: ['line maintenance|hat bakım', 'base maintenance|üs bakım', 'certificate of release to service|bakım çıkış sertifikası', 'type endorsement|lisansa tip işleme', 'support staff|destek personeli', 'renewal|temdit, yenileme']
 },
 '11-6': {
  tasks: ['Kelime quizi: bu haftanın 10 kelimesi', 'Dil quizi: {L}', 'Zorlandığın 3 şeyi not et. Öğleden sonra serbest'],
  quiz: true
 },

 /* ---------- 13. HAFTA: Mevzuat 2 ---------- */
 '12-0': {
  tasks: ['Oku: Mevzuat s. 72–78', 'A4 özetini kendi el yazınla deftere geçir', 'Bugünün kelimeleri: 3 kelime + 10 terim'],
  read: [{b: 'mev', f: 72, t: 78, title: 'SHY-145 bakım kuruluşları: tesis, personel, aletler ve komponentler'}],
  sum: [
   ['SHY-145 nedir?', [
    'Hava aracına ve parçalarına bakım yapmak için SHGM\'den **SHY-145 yetkisi** gerekir. Avrupa\'daki karşılığı **EASA Part-145**.',
    'Azami kalkış ağırlığı **5700 kg** altı: hafif hava aracı · üstü: büyük hava aracı.'
   ]],
   ['Tesis şartları', [
    'Hangar, bakımı yapılacak uçağı içine alacak büyüklükte olmalı.',
    'Atölyelerde aydınlatma, gürültü, sıcaklık ve toz kontrol altında olmalı.',
    '**Kullanılabilir (serviceable)** ve **kullanılamaz (unserviceable)** parçalar **ayrı** depolanır.'
   ]],
   ['Yönetim ve personel', [
    '**Sorumlu müdür** (accountable manager): kuruluşun parasından ve yönetmeliğe uymasından sorumlu.',
    '**Kalite yöneticisi** (quality manager): kalite sistemini izler, sorumlu müdüre bağlıdır.',
    'Adam-saat planı: işi yapacak yeterli personel olduğunu gösterir.',
    'Onaylayıcı personel insan faktörleri eğitimi alır. Komponent bakımında deneyim: kompleks olmayan komponent **2 yıl**, motor/APU, iniş takımı gibi kompleks komponent daha fazla.'
   ]],
   ['Onaylayıcı personel kuralları', [
    'En az **21 yaş**.',
    'Her **2 yılda en az 6 ay** fiili bakım deneyimi ve her 2 yılda **sürekli eğitim** (continuation training).',
    'Yetki belgesi istenince **24 saat** içinde gösterilir; personel kayıtları **3 yıl** saklanır.',
    '**Destek personeli** (support staff): üs bakımda onaylayıcı personele yardım eden B1/B2 lisanslı teknisyen.'
   ]],
   ['Aletler ve komponentler', [
    'Aletler düzenli **kalibre** edilir.',
    'Komponent sınıfları: kullanılabilir (**SHGM Form 1** belgeli), kullanılamaz ve **kurtarılamaz** (unsalvageable). Kurtarılamaz parça, ömrü uzatılana ya da onaylı bir tamir çözümü çıkana kadar sisteme geri giremez.'
   ]]
  ],
  memo: 'Part-145 · 21 yaş · 2 yılda 6 ay · 24 saatte göster · 3 yıl kayıt · Form 1',
  terms: ['accountable manager|sorumlu müdür', 'quality manager|kalite yöneticisi', 'certifying staff|onaylayıcı (sertifika yetkili) personel', 'support staff|destek personeli', 'continuation training|sürekli eğitim', 'calibration|kalibrasyon', 'serviceable|kullanılabilir', 'unserviceable|kullanılamaz', 'unsalvageable|kurtarılamaz', 'hangar|hangar'],
  words: [8, 7, 5]
 },
 '12-1': {
  tasks: ['Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz', 'Pazartesi A4 notuna 10 dk göz at'],
  lesson: true
 },
 '12-2': {
  tasks: ['Oku: Mevzuat s. 79–86 (s. 83–85 form, göz gezdir)', 'A4 özetini kendi el yazınla deftere geçir', 's. 86 ölçme-değerlendirme sorularını çöz'],
  read: [{b: 'mev', f: 79, t: 86, title: 'Bakım verisi, CRS, kayıtlar, raporlama, BKEK ve ölçme-değerlendirme'}],
  sum: [
   ['Bakım verisi ve planlama', [
    'Bakımda kullanılan veri (AMM, CMM, AD, SB…) **güncel ve geçerli** olmalı.',
    'İşler **görev kartı** (task card) sistemiyle yürür; her adım kartta imzalanır.',
    'Üretim planlaması: personel, alet, malzeme ve hangar zamanı önceden planlanır.',
    '**Vardiya devri** (shift handover): yarım kalan işler bir sonraki vardiyaya yazılı ve açık şekilde aktarılır.'
   ]],
   ['Bakım çıkış sertifikası (CRS)', [
    'Bakım bittikten sonra, **uçuştan önce** onaylayıcı personel tarafından imzalanır.',
    'Uzak bir istasyonda CRS\'si olmayan bir komponent **en fazla 30 uçuş saati** ya da uçak ana üsse ilk dönene kadar (hangisi önce gelirse) takılı kalabilir.'
   ]],
   ['Kayıtlar ve raporlama', [
    'Bakım kayıtları **3 yıl** saklanır.',
    'Uçuş emniyetini tehdit eden durum, fark edildikten sonra **en geç 72 saat** içinde SHGM\'ye ve işleticiye raporlanır.',
    'Kuruluşun yazılı bir **emniyet ve kalite politikası** olur.'
   ]],
   ['BKEK (Bakım Kuruluşu El Kitabı, MOE)', [
    'Kuruluşun nasıl çalıştığını anlatan el kitabı. **SHY-145 sertifikası almak için hazırlanır.**',
    'Yetki belgesi **süresizdir**; şartlar korunduğu sürece geçerlidir.'
   ]],
   ['Yetki sınıfları (başvuru formu)', [
    '**A** hava aracı: A1 5700 kg üstü · A2 5700 kg ve altı · A3 helikopter · A4 diğerleri',
    '**B** motor: B1 türbin · B2 piston · B3 APU',
    '**C** komponentler (C1–C22) · **D1** tahribatsız muayene (NDT)'
   ]]
  ],
  memo: 'CRS uçuştan önce · 30 uçuş saati · 72 saatte rapor · 3 yıl kayıt · BKEK = MOE',
  terms: ['maintenance data|bakım verisi', 'task card|görev kartı', 'shift handover|vardiya devri', 'certificate of release to service (CRS)|bakım çıkış sertifikası', 'occurrence report|olay raporu', 'maintenance organisation exposition (MOE)|bakım kuruluşu el kitabı (BKEK)', 'non-destructive testing (NDT)|tahribatsız muayene', 'auxiliary power unit (APU)|yardımcı güç ünitesi'],
  words: [6, 9]
 },
 '12-3': {
  tasks: ['İngilizce kitap: Module Four – Technical Translation (s. 142–149), alıştırma 1–9', 'A4 özetini deftere geçir', 'Cümle kur: {L} ile 2 cümle'],
  read: [{b: 'eng', f: 142, t: 149, title: 'Module Four – Technical Translation of Maintenance Manuals'}, {b: 'eng', f: 150, t: 155, title: 'AMM prosedürü, uyarılar ve hasar türleri (isteğe bağlı)', skim: true}],
  sum: [
   ['Uçak el kitapları', [
    '**AMM** Aircraft Maintenance Manual: bakımın ana kitabı.',
    '**SRM** Structural Repair Manual: yapısal tamir.',
    '**TSM / FIM** Troubleshooting / Fault Isolation Manual: arıza arama adımları.',
    '**CMM** Component Maintenance Manual: komponent bakımı ve testi.',
    '**IPB / IPC** Illustrated Parts Breakdown / Catalog: parça kataloğu. Malzeme isterken kullanılır.'
   ]],
   ['ATA chapter numarası: 55-10-09', [
    '**55** chapter (sistem: stabilizers) · **10** section (alt sistem: horizontal stabilizer) · **09** subject (parça: ribs).',
    'Numaralar her uçakta aynıdır: F-16\'da da Boeing 747\'de de iniş takımı **32**.',
    'Bilmen gerekenler: **27** flight controls · **28** fuel · **32** landing gear.'
   ]],
   ['Çeviri ipuçları', [
    'Metni iki kez oku, ana fikri anla. Yeni kelimeyi teknik sözlükte bak.',
    'Önce paragraf paragraf, sonra cümle cümle çevir. Kelimeyi değil **anlamı** koru.',
    'Türkçede fiil **sonda**, İngilizcede **özneden hemen sonra** gelir.',
    'Cümleye başlarken önce **ana fiili** ve **özneyi** bul.'
   ]],
   ['Teknik cümlenin parçaları', [
    '**Subject + Verb + Object + Means + Purpose**',
    'The piping | is fastened | with two clamps (means) | in order to prevent vibration (purpose).',
    'Means genelde **with / by / through / via** ile, purpose **to / in order to** ile gelir.'
   ]],
   ['Passive voice (edilgen): be + V3', [
    'is/are + V3: The O-ring **is inserted** into its groove.',
    'will be + V3: Special coatings **will be applied**.',
    'must be + V3: A thorough inspection **must be done**.',
    'needs to be + V3: This component **needs to be changed**.'
   ]]
  ],
  memo: 'AMM-SRM-TSM-CMM-IPC · 27/28/32 · S+V+O+Means+Purpose · be + V3',
  terms: ['troubleshooting|arıza arama', 'fault isolation|arıza tespiti', 'structural repair|yapısal tamir', 'chapter / section / subject|bölüm / kısım / konu (ATA)', 'corrosion|korozyon', 'pitting corrosion|çukurcuk korozyonu', 'intergranular corrosion|taneler arası korozyon', 'check valve|tek yönlü valf', 'clamp|kelepçe', 'duct|hava kanalı, boru', 'torque wrench|tork anahtarı', 'crack|çatlak', 'dent|ezik, göçük', 'scratch|çizik'],
  words: [0, 1],
  build: true
 },
 '12-5': {
  tasks: ['Oku: Mevzuat s. 88–99 ve 109–114', 'A4 özetini kendi el yazınla deftere geçir', 'Göz gezdir: s. 100–108 (formlar, SHY-21, tip sertifikası)', 'Haftanın kelimeleriyle 5 cümle yaz ve Claude\'a gönder'],
  read: [{b: 'mev', f: 88, t: 99, title: 'İşletme, bakım türleri, tescil, MEL/CDL, uçakta bulunması gereken belgeler'}, {b: 'mev', f: 109, t: 114, title: 'AD, servis bültenleri, AMM/CMM/SRM/IPC, ETOPS, teçhizat ve ölçme-değerlendirme'}, {b: 'mev', f: 100, t: 108, title: 'Formlar, SHY-21 ve tip sertifikası', skim: true}],
  sum: [
   ['İşletme ve AOC', [
    '**EU-OPS / SHT-OPS**: ticari yolcu ve kargo taşıyan işletmeler için asgari güvenlik kuralları.',
    '**AOC** (Hava İşletme Ruhsatı): havayolunun belirli uçak tipleriyle yolcu ve yük taşımaya yetkili olduğunu gösterir.',
    'İşletmeci istenen belgeleri **en geç 24 saat** içinde sunabilmeli.'
   ]],
   ['Bakım programı yöntemleri', [
    '**Hard-time**: belli bir süre veya saat dolunca değiştir.',
    '**On-condition**: muayene et, durumuna göre karar ver.',
    '**Condition monitoring**: arıza verilerini izleyerek takip et.'
   ]],
   ['Bakım türleri', [
    'Yerine göre: **hat bakım** (line) ve **üs bakım** (base).',
    'Süresine göre: küçük **≤ 24 saat** · orta ~7 güne kadar · büyük **7 günden fazla**.',
    'Amacına göre: **planlı / önleyici** (A, B, C, D check) · **plansız / düzeltici** (kuş çarpması, yıldırım, sert iniş).'
   ]],
   ['Tescil', [
    'Türk hava araçları **TC-** ile başlar, ardından harfler gelir (ör. TC-JFK).',
    'Bazı ilk harfler türü gösterir: U ultra hafif · B balon · H helikopter · Z tarım · P planör.'
   ]],
   ['MMEL, MEL ve CDL', [
    '**MMEL**: üretici hazırlar, kendi ülkesinin otoritesine onaylatır.',
    '**MEL**: işletmeci MMEL\'den hazırlar, **SHGM onaylar**. MEL en az MMEL kadar kısıtlayıcıdır, daha gevşek olamaz.',
    'Arıza kategorileri: **A** MEL\'de yazan süre · **B** 3 gün · **C** 10 gün · **D** 120 gün.',
    '**CDL**: panel, fairing, statik deşarj fitili gibi dış parçalar eksikken uçuş şartları.'
   ]],
   ['Uçakta bulunan belgeler ve özel onaylar', [
    'Tescil · uçuşa elverişlilik · gürültü (Annex 16) · radyo lisansı · 3. şahıs sigortası · teknik kayıt defteri (tech log) · ağırlık-denge.',
    '**ETOPS**: çift motorlu uçağın tek motorla **90 / 120 / 180 dk** uçabilme onayı.',
    '**RVSM** 1000 ft dikey ayırma · **CAT II** 100 ft karar yüksekliği, 350 m görüş.'
   ]],
   ['Güncel gereklilikler', [
    '**AD** (uçuşa elverişlilik direktifi): otorite yayımlar, **uygulanması zorunlu**, **15 günde bir** yayımlanır.',
    '**SB** (servis bülteni): üretici yayımlar. Türleri: alert (zorunlu) · recommended (önerilen) · optional (isteğe bağlı).',
    '**AMM** uçak bakımının ana kitabı · **CMM** komponent · **SRM** yapısal tamir (ATA 51–57) · **IPC** parça kataloğu.'
   ]],
   ['Teçhizat (s. 111–112)', [
    'Uçuş veri kayıt cihazı (FDR): 5700 kg üstü türbinli uçaklar.',
    'Kokpit ses kayıt cihazı (CVR): 27.000 kg üstü, 1975 sonrası türbinli uçaklar.',
    'IFR uçuşta: suni ufuk, iki hassas altimetre, istikamet cayrosu, dönüş-yatış göstergesi, varyometre, manyetik pusula.'
   ]]
  ],
  memo: 'MEL B 3 · C 10 · D 120 gün · AD 15 günde bir, zorunlu · ETOPS 90/120/180 · küçük bakım ≤ 24 saat',
  terms: ['air operator certificate (AOC)|hava işletme ruhsatı', 'hard-time|belirli sürede değiştirme', 'on-condition|duruma bağlı bakım', 'line maintenance|hat bakım', 'base maintenance|üs bakım', 'master minimum equipment list (MMEL)|ana asgari teçhizat listesi', 'configuration deviation list (CDL)|konfigürasyon sapma listesi', 'technical log|teknik kayıt defteri', 'structural repair manual (SRM)|yapısal tamir el kitabı', 'flight data recorder|uçuş veri kayıt cihazı'],
  words: [2, 3, 4]
 },
 '12-6': {
  tasks: ['Kelime quizi: bu haftanın 10 kelimesi', 'Dil quizi: {L}', 'A4 notlarını bir kez baştan oku. Öğleden sonra serbest'],
  quiz: true
 }
};

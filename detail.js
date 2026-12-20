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
 ua: {name: 'USA · Aletli Gösterge ve Aviyonik Sistemler', src: sheet('ua'), w: 960, h: 1354},
 uy: {name: 'USA · Yangın Koruma Sistemleri', src: sheet('uy'), w: 960, h: 1354},
 eng: {name: 'Mesleki Yabancı Dil (Uçak Bakımı)', src: sheet('eng'), w: 990, h: 1383}
};

const DETAIL = {
 '0-0': {
  "tasks": [
   "Oku: GTMSA İlk Hareket s. 37–44 (starter bakımı ve motora takılması)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 44 doğru-yanlış sorularını çöz (cevaplar modül sonunda, s. 47–48)"
  ],
  "read": [
   {
    "b": "gi",
    "f": 37,
    "t": 44,
    "title": "Starter bakımı ve motora takılması"
   },
   {
    "b": "gi",
    "f": 3,
    "t": 24,
    "skim": true,
    "title": "Tekrar: marş motoru, start sırası, pnömatik start sistemi"
   },
   {
    "b": "gi",
    "f": 25,
    "t": 36,
    "skim": true,
    "title": "Tekrar: dişli kutuları (IGB, TGB, AGB)"
   },
   {
    "b": "gi",
    "f": 45,
    "t": 48,
    "skim": true,
    "title": "Modül değerlendirme ve cevap anahtarı"
   }
  ],
  "sum": [
   [
    "Starter ne zaman sökülür?",
    [
     "Starter **servis dışı olmadıkça sökülmez**. Sökme sebebi iki şeydir: **aşırı yağ kaçağı** ve **manyetik parça dedektöründe metal**.",
     "Kontrol için **boşaltma tapası** üzerindeki manyetik parça dedektörü çıkarılır. Tapadaki **check valf** sayesinde yağ akmadan çıkar."
    ]
   ],
   [
    "Manyetik parça dedektörü kontrolü",
    [
     "Prop ucundaki kirliliğin **tipine ve miktarına** bakılır. Karbon ve pislik, metal parçalarla kalıp hâlinde olabilir.",
     "Temizle, **büyüteçle** muayene et.",
     "Parça **0,10 inç (2,54 mm)**'den büyükse iç ekipman arızalı demektir: **starter sökülür**.",
     "Az ve küçükse sökme yok: **O-ringleri yenile, yağla**, dedektörü yerine tak. Tapa çevresinde kaçak varsa tapanın O-ringi de değişir."
    ]
   ],
   [
    "Yağ seviyesi",
    [
     "Gövdedeki **görsel göstergeden (sight gage)** bakılır. Eksikse **doldurma tapası** açılır, tamamlanır.",
     "Dış yüzeydeki aşırı kaçak giderildiyse starter takılabilir."
    ]
   ],
   [
    "Motora takma sırası",
    [
     "**Emniyet**: atölye havalandırması, yakında yangın söndürücü, iniş takımı **emniyet pimleri**, tekerlek **takozları**. Kokpitte **engine master OFF**, mode selector **NORM**.",
     "Kaportayı (cowl) aç, **rod** ile tam açık sabitle. AGB adaptöründeki **kapağı** çıkar (söküldüğünde içeri pislik girmesin diye takılır).",
     "Tahrik dişlileri **temiz** olmalı; kirli dişli çalışırken şafttan **yağ kaçağı** yapar. Tahrik şaftındaki **O-ringleri yenile ve yağla**.",
     "**Bağlantı kelepçesi** starter flanşı ile AGB adaptörü arasına hizalanır. Starter **kılavuz pimlerine** hizalanarak takılır.",
     "Starterin **ağırlığı tahrik şaftına binmemeli**, yoksa iç ekipman hasar görür.",
     "Kelepçe somunları **tork anahtarıyla, AMM değerinde** sıkılır. Sonra jeneratör besleme bağlantısı, **starter shut-off valf** bağlantısı, yağ seviyesi ve AMM'ye göre **test**."
    ]
   ]
  ],
  "memo": "Parça > 2,54 mm (0,10 inç) = starter sök · check valf: yağ akmadan dedektör çıkar · kılavuz pim + kelepçe + AMM torku · ağırlık şafta binmez",
  "terms": [
   "magnetic chip detector|manyetik parça dedektörü",
   "drain plug|boşaltma tapası",
   "sight gage|seviye gözetleme camı",
   "guide pin|kılavuz pim",
   "clamp|kelepçe",
   "flange|flanş",
   "drive shaft|tahrik şaftı",
   "cowl|motor kaportası",
   "shut-off valve|kesme valfi",
   "lubricate|yağlamak"
  ],
  "words": [
   0,
   1,
   2,
   3
  ]
 },
 '0-1': {
  "tasks": [
   "Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz",
   "Pazartesi A4 notuna 10 dk göz at"
  ],
  "lesson": true
 },
 '0-2': {
  "tasks": [
   "Oku: USA Hidrolik Sistemler s. 3–8 (depo, pompa, filtre, regülatör, ilk valfler)",
   "A4 özetini kendi el yazınla deftere geçir",
   "Basit hidrolik devreyi (s. 4) defterine çiz: depo → pompa → filtre → valf → alıcı → depo"
  ],
  "read": [
   {
    "b": "uh",
    "f": 3,
    "t": 8,
    "title": "Hidrolik sistem elemanları: depo, pompa, filtre, regülatör, valfler"
   }
  ],
  "sum": [
   [
    "Hidrolik sistem nedir?",
    [
     "Sıvının (hidrolik yağ) gücüyle, insan gücünün yetmediği ya da insanın bulunamayacağı yerlerdeki işleri yapan sistem. ATA **29**.",
     "Basit devre: **depo → pompa → filtre → valf → alıcı (aktüatör) → depoya dönüş**."
    ]
   ],
   [
    "Depo (reservoir)",
    [
     "Sıvıyı saklar, **kaçakları karşılayacak** kadar fazla hacimlidir, geri dönen sıvıyı **durgunlaştırıp soğutur**.",
     "Üzerinde **sıcaklık ve miktar sensörleri**, ikmal ve boşaltma portları, **seviye göstergesi (sight gage)** var.",
     "Modern uçaklarda **SKYDROL 500 B-4** (fosfat ester). İkmal **sistem basınçsızken**, kullanıcılar **nötrde** yapılır.",
     "Yüksek irtifada pompa verimi düşmesin, **köpüklenme** olmasın diye depo **basınçlandırılır**."
    ]
   ],
   [
    "Pompa",
    [
     "Sistemin **güç kaynağı**. Çalışması için dönme ya da doğrusal hareket gerekir.",
     "Kendi sıvısıyla yağlanır, soğur: bu iç hatta **case drain** (gövde boşaltma) denir.",
     "Tipler: **dişli, trokoid, kanatlı, pistonlu, açılı, kamlı**.",
     "Uçakta daima iki çeşit: **motor tahrikli** ana pompa (şalteri **daima ON**) ve **elektrikli** pompa (yerde veya motor arızasında, isteğe göre)."
    ]
   ],
   [
    "Filtre ve regülatör",
    [
     "Filtre: **baş, gövde, süzme elemanı**. Sıvı **dıştan içe** geçer. Kirlenince **indikatör** çıkar.",
     "**Baypaslı** tip: tıkanınca fark basıncıyla baypas açılır, sıvı temizlenmeden gider.",
     "**Tel** eleman (mesh sayısı) temizlenip tekrar kullanılır. **Kâğıt** eleman (mikron) **tekrar kullanılmaz**.",
     "**Akış regülatörü**: basınç değişse de debiyi sabit tutar, alıcı sabit hızda çalışır."
    ]
   ],
   [
    "İlk üç valf",
    [
     "**Yangın kesme (fire shut-off)**: depo ile pompa arasında. Motor yangınında pompaya giden sıvıyı keser.",
     "**Çek valf**: **tek yönlü** akış; üzerindeki **ok** akış yönünü gösterir. Bilye ve konik tip.",
     "**Kısıtlayıcı (restrictor/orifice)**: alıcıyı yavaşlatır. **Çift yollu** iki yöne de yavaşlatır · **tek yollu** bir yöne yavaşlatır, diğerine serbest · **kısıtlayıcı çek valf** bir yöne yavaş, diğer yöne hiç akış yok."
    ]
   ]
  ],
  "memo": "Depo basınçlı (köpük olmasın) · pompa = güç kaynağı, case drain · ana pompa daima ON · kâğıt filtre tekrar kullanılmaz · çek valf oku = akış yönü",
  "terms": [
   "reservoir|depo",
   "case drain|gövde boşaltma hattı",
   "engine-driven pump|motor tahrikli pompa",
   "electric motor pump|elektrikli pompa",
   "bypass|baypas, kısa devre",
   "filter element|süzme elemanı",
   "flow regulator|akış regülatörü",
   "fire shut-off valve|yangın kesme valfi",
   "restrictor|kısıtlayıcı",
   "foaming|köpüklenme"
  ],
  "words": [
   6,
   7,
   8,
   9
  ]
 },
 '0-3': {
  "tasks": [
   "İngilizce kitap: Module Three – Hydraulic (s. 131–132), alıştırma 36–38",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 131,
    "t": 132,
    "title": "HYDRAULIC: aviation hydraulics, components, advantages, fluid types"
   }
  ],
  "sum": [
   [
    "What are aviation hydraulics?",
    [
     "Hydraulic systems help planes **take off, fly and land**. They control **brakes, flaps, thrust reversers, flight controls** and **landing gear**.",
     "Basic parts: **pump**, **reservoir**, **actuating cylinder**, **pressure relief valve**, **heat exchanger**."
    ]
   ],
   [
    "Advantages",
    [
     "**Cost-effective** to install and maintain · **energy efficient** (constant speed) · **dependable and reliable** · respond to control inputs **quickly**.",
     "The fluid is **resistant to compression** (sıkıştırılamaz): basınç anında iletilir."
    ]
   ],
   [
    "Three fluid types",
    [
     "**Mineral-based**: dyed **red**, petrochemical, prevents corrosion.",
     "**Vegetable-based**: dyed **blue**, made of **castor oil**; may cause corrosion.",
     "**Synthetic-based**: dyed **purple**, alcohol + phosphoric acid; can **soften some plastic**.",
     "Önemli özellikler: **viscosity** (sıcaklığa direnç) ve **density** (yoğunluk artarsa aşındırma artar)."
    ]
   ],
   [
    "Components (s. 132)",
    [
     "**Pumps**: one or two power-driven + a hand one; they **pressurize** the system.",
     "**Reservoir**: a tank that **stores** fluid; fluid goes to the pump and **returns** to it.",
     "**Actuating cylinder**: converts fluid pressure into **linear motion**.",
     "**Pressure relief valve**: limits pressure so lines do not **rupture**."
    ]
   ],
   [
    "Okurken dikkat: and, but, or",
    [
     "They control brakes, flaps **and** landing gear. → **and** = ekleme",
     "It seems to be very effective, **but** there are some doubts. → **but** = zıtlık",
     "The system may have one **or** two power-driven pumps. → **or** = seçenek"
    ]
   ]
  ],
  "memo": "red = mineral · blue = vegetable · purple = synthetic (Skydrol) · fluid is resistant to compression · relief valve = lines do not rupture",
  "terms": [
   "actuating cylinder|çalıştırma silindiri",
   "pressure relief valve|basınç emniyet valfi",
   "heat exchanger|ısı eşanjörü",
   "castor oil|hint yağı",
   "compression|sıkıştırma",
   "rupture|yırtılmak, patlamak",
   "dyed|boyanmış",
   "viscosity|viskozite, akmazlık",
   "density|yoğunluk",
   "reliable|güvenilir"
  ],
  "build": true
 },
 '0-5': {
  "tasks": [
   "Oku: GTMSA Ateşleme Sistemleri s. 3–22",
   "Ateşleme s. 12 ve 22 sorularını çöz (cevaplar s. 24)",
   "Oku: USA Hidrolik s. 9–12 (diğer valfler, borular, aküler, yağlar, göstergeler)",
   "Hidrolik s. 15 sorularını çöz (cevaplar s. 44)",
   "A4 özetini kendi el yazınla deftere geçir",
   "Haftanın kelimeleriyle 5 cümle yaz ve Claude'a gönder"
  ],
  "read": [
   {
    "b": "ga",
    "f": 3,
    "t": 12,
    "title": "Ateşleme sistemi: exciter, buji, ateşleme kablosu"
   },
   {
    "b": "ga",
    "f": 13,
    "t": 22,
    "title": "Ateşleme sisteminin bakımı ve EEC bakım mesajları"
   },
   {
    "b": "ga",
    "f": 23,
    "t": 24,
    "title": "Ateşleme modül değerlendirme ve cevap anahtarı",
    "skim": true
   },
   {
    "b": "uh",
    "f": 9,
    "t": 12,
    "title": "Valfler, borular, aküler, hidrolik yağlar, göstergeler"
   },
   {
    "b": "uh",
    "f": 13,
    "t": 15,
    "skim": true,
    "title": "Uygulama ve ölçme-değerlendirme"
   }
  ],
  "sum": [
   [
    "GTMSA · Ateşleme sistemi",
    [
     "Gaz türbinli motor **kesintisiz yanar**; ateşleme sadece yanmayı **başlatmak** için gerekir: **start ignition**.",
     "Buzlanma, yoğun yağmur gibi **flame-out** (alev sönmesi) riskinde **continuous ignition** (sürekli ateşleme) açılır. Bazı uçaklarda anti-ice açılınca otomatik devreye girer.",
     "Her motorda **2 bağımsız sistem**: A ve B. Biri **acil durum barası (emergency bus)**'ndan beslenir. Start'ta genelde biri, sürekli ateşlemede ikisi birden çalışır.",
     "Parçalar: **exciter** · **igniter plug** (buji) · **ignition lead** (kablo) · güç kaynağı **115 V AC** · kokpit anahtarları. Modern motorlarda FADEC'in parçası."
    ]
   ],
   [
    "GTMSA · Exciter (uyarıcı)",
    [
     "115 V AC girer → transformatör ile **2000 V** üstü → kapasitör → çıkışta **20.000 V**'a kadar. Akım **1500 A**'e kadar çıkar.",
     "Kapasitörler yaklaşık **1 saniyede bir** boşalıp kıvılcım üretir. Enerji **2–20 joule**.",
     "**Discharge resistor** kapasitördeki enerjiyi boşaltır; **safety resistor** buji bağlı değilken exciter'ı korur.",
     "**Dikkat**: sistem kapalı olsa bile arızalı exciter'da yüksek voltaj kalmış olabilir. Önce giriş fişini ayır."
    ]
   ],
   [
    "GTMSA · Buji ve kablo",
    [
     "İki buji yanma odasında, motorun **alt yarısında**. Parçaları: **dış kılıf**, **izolatör**, **merkez elektrot**.",
     "**Dalma derinliği (immersion depth)** emniyet ve ömür için kontrol edilir; ayar **bushing**'de spacer ile bir kez yapılır.",
     "**İki mavi halka** = izolatör **berilyum oksit** (zehirli) → çıplak elle tutma. Seramik bujiler kırılgandır.",
     "Kablo: içte bakır tel, silikon kauçuk izolasyon, dışta esnek boru. Sıcak bölgede **kompresör havası** ile soğutulur; çünkü sıcaklık artınca direnç artar."
    ]
   ],
   [
    "GTMSA · Ateşleme bakımı: ne zaman değiştirilir?",
    [
     "Exciter: kılıfta ezik/çatlak, soket ayaklarında hasar, vida dişi hasarı.",
     "Kablo: izolasyonda sürtünme/aşınma veya çatlak, bozuk bağlantı ucu.",
     "Buji: darbe hasarı, gevşek/çatlak yalıtkan, uçta **katalog değerinden fazla** aşınma, şişme, karbon birikintisi. Karbonu **kazıyarak temizleme**.",
     "EEC bakım mesajı **74-AxxxB**: A = kanal (1, 2 ya da 3 = iki kanal), B = motor numarası."
    ]
   ],
   [
    "USA · diğer valfler",
    [
     "**Basınç düşürme**: sistemden **düşük basınçla** çalışan alıcılar için; ters akışa izin vermez.",
     "**Emniyet (relief)**: basınç fazla olursa elemanları korur. **Öncelik (priority)**: arızada en önemli alıcıların basıncı kesilmez.",
     "**Mekik (shuttle)**: ana ve acil sistemi ayırır; **hangisinin basıncı yüksekse** onu geçirir.",
     "**Boşaltma** (hava/sıvı çıkarır) · **kaçak kontrol** · **numune alma** (sıvı örneği için musluk)."
    ]
   ],
   [
    "USA · borular ve aküler",
    [
     "Borular alüminyum veya paslanmaz çelik. Üzerinde sisteme ait **renk kodlu tanıtım bandı**. Hareketli yerlerde **esnek hortum**.",
     "**Alüminyum 1500 psi**, **alaşımlı özel boru 3000 psi**.",
     "Akü (accumulator): genelde **küre**; sıvı ve gaz hücresi **diyafram** veya **piston** ile ayrılır.",
     "Görevleri: pompa **darbelerini sönümler**, ani basınç düşümünü önler, çok alıcı çalışınca **pompaya yardım** eder, ana pompa giderse **acil basınç** verir.",
     "Aküye gaz ikmalinde **sistem basıncı sıfırlanır**, gaz basıncı izlenir."
    ]
   ],
   [
    "USA · Hidrolik yağlar ve genel hat",
    [
     "**Bitkisel**: **mavi**, sert kokulu, **tabii kauçuk** conta (Mil-H-7644).",
     "**Mineral**: **kırmızı**, **sentetik kauçuk** conta (**Mil-H-5606**).",
     "**Fosfat ester**: **açık menekşe**, yüksek ısıya dayanıklı, yanmaz, sentetik conta. Türkiye'de **SKYDROL 500 B4**.",
     "Yanlış yağ konursa yağ **24 saat içinde contalarıyla birlikte** değişir.",
     "Hat isimleri: Airbus **yeşil, mavi, sarı** · Boeing **A, B, standby**. Göstergeler: **basınç, miktar, sıcaklık** + ikaz lambası ve sesli ikaz."
    ]
   ]
  ],
  "memo": "GTMSA: start / continuous ignition · 2 sistem A-B · 115 V → 20.000 V, 2–20 J · iki mavi halka = zehirli  |  USA: Shuttle = yüksek basınçlı hat geçer · alüminyum 1500, alaşım 3000 psi · akü gaz ikmali = sistem basıncı 0 · kırmızı mineral, mavi bitkisel, mor Skydrol · yanlış yağ 24 saat",
  "terms": [
   "start ignition|çalıştırma ateşlemesi",
   "continuous ignition|sürekli ateşleme",
   "flame-out|alev sönmesi",
   "ignition lead|ateşleme kablosu",
   "capacitor|kondansatör, kapasitör",
   "discharge|boşalma, deşarj",
   "insulator|yalıtkan, izolatör",
   "electrode|elektrot",
   "immersion depth|dalma derinliği",
   "pressure reducing valve|basınç düşürme valfi",
   "priority valve|öncelik valfi",
   "shuttle valve|mekik valf",
   "sampling valve|numune alma valfi",
   "flexible hose|esnek hortum",
   "diaphragm|diyafram",
   "surge|darbe, dalgalanma",
   "phosphate ester|fosfat ester"
  ],
  "words": [
   5,
   4,
   10,
   11
  ]
 },
 '0-6': {
  "tasks": [
   "Kelime quizi: bu haftanın 10 kelimesi",
   "Dil quizi: {L}",
   "A4 notlarını bir kez baştan oku. Öğleden sonra serbest"
  ],
  "quiz": true
 },
 '1-0': {
  "tasks": [
   "Oku: GTMSA Güç Artırma Sistemleri s. 3–20 (su enjeksiyonu ve su/metanol)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 10 ve 20 sorularını çöz (cevaplar s. 48)"
  ],
  "read": [
   {
    "b": "gg",
    "f": 3,
    "t": 10,
    "title": "Su enjeksiyonlu itki artırma sistemi"
   },
   {
    "b": "gg",
    "f": 11,
    "t": 20,
    "title": "Su/metanol karışımı ile güç artırma"
   }
  ],
  "sum": [
   [
    "Neden güç artırma?",
    [
     "Amaç: gerektiğinde uçağın hızını ve motorun **itkisini artırmak**.",
     "Sıcak havada hava yoğunluğu düşer, motor daha az güç verir. Havaya **atomize su** püskürtülünce su buharlaşır, **havanın sıcaklığı düşer**, yoğunluk artar → kompresör verimi ve itki artar.",
     "Yan faydası: yanma odası giriş sıcaklığı düşer, **NOx emisyonu azalır**."
    ]
   ],
   [
    "Su enjeksiyonu (water injection)",
    [
     "Su tankı **gövdede**; **elektrikli pompa** suyu motorlara dağıtır, enjeksiyon basıncı **400 psi**.",
     "4 uygulama yeri: **LPC** öncesi · **HPC** öncesi · HPC sonrası (yanma odasına giden havaya sprey bar ile; B747 JT9D motorları) · LPC + HPC birlikte.",
     "LPC'ye püskürtme daha çok performans verir. Su oranı %2,2 olunca NOx **%50** azalır.",
     "Dondurucu havada su donmasın diye **HPC**'ye püskürtme tercih edilir.",
     "Yanma odasına direkt enjeksiyon: NOx **%90**'a kadar azalır, core sıcaklığı düşer, sıcak parçaların ömrü uzar. **HRSG** egzoz ısısıyla **su buharı** üretip yanma odasına gönderir."
    ]
   ],
   [
    "Su/metanol (W/M) sistemi",
    [
     "Sıcak havada **TGT** limitini aşmamak için yakıt kısılır, güç düşer. Kompresöre **su/metanol** püskürtülür: hava soğur, kütle akışı artar, metanol de yanar → güç geri gelir.",
     "Karışım (ağırlık): **%36–38 metanol, %62–64 su**. Hacim: **%43,8 metanol, %56,2 su**.",
     "Gövdedeki depodan **elektrikli pompa** ile W/M kontrol cihazına gönderilir. Tork basıncı **75 psi**'ın altındaysa sistem devreye girmez.",
     "Kontrol cihazı: **ölçü valfi + servo piston**, kontrol sistemi (tork basınç pistonu + **barometrik basınç kutusu**), servo sistem. Servo sıvısı olarak **motor yağı** kullanır.",
     "Göstergeler: tıkaç valfi SHUT / INDIFFERENT / OPEN · yeşil PRESSION lambası **7 psi** üstünde yanar.",
     "Bakım: hasar ve korozyon kontrolü, filtre el lambasıyla kontrol, karışım **saydam ve tortusuz** olmalı. **Metanol buharı zehirlidir**, cilde değdirme."
    ]
   ]
  ],
  "memo": "su → hava soğur → yoğunluk ↑ → itki ↑, NOx ↓ · pompa 400 psi · W/M ağırlıkça %36–38 metanol · metanol zehirli",
  "terms": [
   "thrust augmentation|itki artırma",
   "water injection|su enjeksiyonu",
   "atomize|zerrelere ayırmak",
   "density|yoğunluk",
   "emission|salım, emisyon",
   "spray bar|püskürtme çubuğu",
   "water/methanol|su/metanol",
   "metering valve|ölçü valfi",
   "servo piston|servo piston",
   "toxic|zehirli"
  ],
  "words": [
   0
  ]
 },
 '1-1': {
  "tasks": [
   "Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz",
   "Pazartesi A4 notuna 10 dk göz at"
  ],
  "lesson": true
 },
 '1-2': {
  "tasks": [
   "Oku: USA Hidrolik s. 16–19 (iniş takımları) ve s. 23–26 (tekerlek ve lastikler)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 22 ve 29 sorularını çöz (cevaplar s. 44)"
  ],
  "read": [
   {
    "b": "uh",
    "f": 16,
    "t": 19,
    "title": "İniş takımları: görevleri, dikmeler, açma-toplama, göstergeler"
   },
   {
    "b": "uh",
    "f": 23,
    "t": 26,
    "title": "Tekerlekler ve lastikler: nitrojen, ömür, depolama"
   },
   {
    "b": "uh",
    "f": 20,
    "t": 22,
    "skim": true,
    "title": "Uygulama ve 2. bölüm soruları"
   },
   {
    "b": "uh",
    "f": 27,
    "t": 29,
    "skim": true,
    "title": "Uygulama ve 3. bölüm soruları"
   }
  ],
  "sum": [
   [
    "İniş takımının 3 görevi (ATA 32)",
    [
     "**Yerde hareket**: uçak yerde de kendi motor gücüyle (pervane çekişi ya da jet tepkisi) gider. En önemli konu **yön verebilmek**.",
     "**Kalkış**: kalkıştan vazgeçerse pist sonuna kadar frenleyip durdurabilmeli; kalkınca **hızla içeri alınmalı** (parazit direnç azalsın).",
     "**İniş**: yatay enerji aerodinamik, motor ve tekerlek frenleriyle; **düşey enerji** yaylar, **amortisörler** ve tekerlekle **ısıya** çevrilerek yutulur."
    ]
   ],
   [
    "Dikmeler, açma-toplama, göstergeler",
    [
     "Üç tekerlekli düzen: iki **ana** iniş takımı (ana yükü taşır) + **burun** dikmesi (denge ve yön).",
     "**Normal** açma-toplama: kol, kablo-makara ile yön seçme valfine bağlı. Kumanda kolundaki **solenoid**, uçak yerdeyken kolu **DOWN**'da kilitler.",
     "**Acil**: hidrolik arızasında takımlar **el ile açma** mekanizmasıyla açılıp kilitlenir.",
     "Her dikmenin kokpitte ayrı **lambası** var. Gösterge çalışmazsa pim, çizgi ve gözetleme pencereleriyle **visual check**."
    ]
   ],
   [
    "Tekerlek ve lastik",
    [
     "Jant **alüminyum alaşım**, **iki parçalı**, cıvatalarla birleşir. **Fren iç janttadır**.",
     "Lastik aşırı ısıda patlamasın diye **fuse plug (sigorta tapa)** ile korunur. Lastikler **yanal yük** için tasarlanmamıştır.",
     "Lastik **nitrojen** ile şişirilir: ısıyı düşürür, **yangın riskini** azaltır.",
     "Basınç **günde en az bir kez, lastik soğukken** ölçülür. Hasar sebebi çoğunlukla **FOD** ve **aşırı ısınma** (düşük basınç, uzun ve hızlı taksi, keskin dönüş, sıcak fren).",
     "Taksi: **45° dönüşte 15 kts**, **90° dönüşte 10 kts**'ı geçme. Frenler pompalanmaz, sürekli basılmaz."
    ]
   ],
   [
    "Lastik ömrü ve depolama",
    [
     "Ömür imal tarihinden: **pervaneli 5 yıl**, **jet 7 yıl**.",
     "Yeni lastik **100–120 inişte** kaplamaya gider; kaplamalı lastik **80–120 iniş**. **6–7 kez** kaplanan lastik bir daha kullanılmaz.",
     "Depolama: **karanlık, serin, kuru**; hava akımı, nem ve pislik olmayan yer."
    ]
   ]
  ],
  "memo": "Düşey enerji = amortisör · solenoid kolu yerde DOWN kilitler · nitrojen + fuse plug · 45° 15 kts, 90° 10 kts · 5 yıl pervaneli / 7 yıl jet · 6–7 kaplama sonra hurda",
  "terms": [
   "nose gear|burun iniş takımı",
   "main gear|ana iniş takımı",
   "shock absorber|amortisör",
   "retract|içeri almak, toplamak",
   "extend|açmak, dışarı çıkarmak",
   "downlock|aşağı kilit",
   "fuse plug|sigorta tapa",
   "nitrogen|azot (nitrojen)",
   "retread|lastik kaplama",
   "taxi|taksi yapmak"
  ],
  "words": [
   4,
   5,
   6,
   7
  ]
 },
 '1-3': {
  "tasks": [
   "İngilizce kitap: Module One – Aircraft Engines (s. 90–95), alıştırma 1–17",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 90,
    "t": 95,
    "title": "Module One – Aircraft Engines: thrust, pistonlu motor, gaz türbinli motor"
   }
  ],
  "sum": [
   [
    "Thrust ve Newton'un 3. yasası",
    [
     "\"To every action, there is an equal and opposite reaction.\" Her etkiye eşit ve zıt bir tepki vardır.",
     "Motor gazı hızlandırır; bu hızlanmanın tepkisi **thrust** (itki) üretir. **Propulsion** = bir cismi ileri itmek."
    ]
   ],
   [
    "Motor türleri",
    [
     "**Reciprocating (piston) engines**: pistonlu motorlar",
     "**Gas turbine engines**: turbojet · turbofan · turboprop · turboshaft"
    ]
   ],
   [
    "Uçak motorundan beklenenler",
    [
     "**reliable** güvenilir · **lightweight** hafif · **powerful** güçlü · **streamlined** aerodinamik",
     "**repairable** tamir edilebilir · **fuel efficient** yakıt tasarruflu · **practical** pratik (her şeyden iki set: buji, manyeto, pompa)"
    ]
   ],
   [
    "Pistonlu motorun parçaları",
    [
     "**cylinder** silindir · **piston** piston · **connecting rod** biyel kolu · **crankshaft** krank mili",
     "**crankcase** karter · **spark plug** buji · **intake valve** emme valfi · **exhaust valve** egzoz valfi"
    ]
   ],
   [
    "Pistonlu motor 4 adımda",
    [
     "**Intake**: emme valfi havayı silindire alır.",
     "**Compression**: piston havayı sıkıştırır, yakıt püskürtülür.",
     "**Power**: buji karışımı ateşler, patlama pistonu iter.",
     "**Exhaust**: egzoz gazları dışarı atılır. Yakıt: **AVGAS**."
    ]
   ],
   [
    "Gaz türbinli motor",
    [
     "5 ana parça: **inlet → compressor → combustion chamber → turbine → exhaust nozzle**.",
     "Türbin, şaft ile kompresörü döndürür. Kalan enerji nozzle'dan çıkar ve thrust üretir."
    ]
   ]
  ],
  "memo": "action = reaction · intake → compression → power → exhaust · inlet → compressor → combustor → turbine → nozzle",
  "terms": [
   "thrust|itki",
   "propulsion|tahrik, ileri itme",
   "reciprocating engine|pistonlu motor",
   "cylinder|silindir",
   "connecting rod|biyel kolu",
   "crankshaft|krank mili",
   "crankcase|karter",
   "spark plug|buji",
   "intake valve|emme valfi",
   "exhaust valve|egzoz valfi",
   "combustion|yanma",
   "nozzle|lüle, nozul",
   "ignite|ateşlemek",
   "ambient|ortamdaki, çevredeki"
  ],
  "build": true
 },
 '1-5': {
  "tasks": [
   "Oku: GTMSA Güç Artırma Sistemleri s. 21–28 (art yakıcı)",
   "Göz at: s. 29–45 (J-79 lüle kontrolü, söküm-takma, bakım)",
   "s. 44–45 sorularını çöz (cevaplar s. 48)",
   "Oku: USA Hidrolik s. 30–34 (frenler) ve s. 38–39 (steering)",
   "s. 37 ve 42 sorularını çöz (cevaplar s. 44)",
   "A4 özetini kendi el yazınla deftere geçir",
   "Haftanın kelimeleriyle 5 cümle yaz ve Claude'a gönder"
  ],
  "read": [
   {
    "b": "gg",
    "f": 21,
    "t": 28,
    "title": "Art yakıcı (afterburner): yapısı, difüzör, egzoz konisi, hareketli lüle"
   },
   {
    "b": "gg",
    "f": 29,
    "t": 49,
    "title": "J-79 değişken lüle sistemi, söküm-takma, bakım, sorular ve cevaplar",
    "skim": true
   },
   {
    "b": "uh",
    "f": 30,
    "t": 34,
    "title": "Frenler: diskler, aşınma göstergesi, fren çeşitleri"
   },
   {
    "b": "uh",
    "f": 38,
    "t": 39,
    "title": "Dönüş (steering) sistemi"
   },
   {
    "b": "uh",
    "f": 35,
    "t": 37,
    "skim": true,
    "title": "Uygulama ve 4. bölüm soruları"
   },
   {
    "b": "uh",
    "f": 40,
    "t": 44,
    "skim": true,
    "title": "Uygulama, modül değerlendirme ve cevap anahtarı"
   }
  ],
  "sum": [
   [
    "GTMSA · Art yakıcı (afterburner, A/B)",
    [
     "Türbinden çıkan gazda hâlâ **oksijen** vardır. A/B bu gaza **ek yakıt** püskürtüp yakar → ek itki.",
     "İtki artışı motor tipine göre **%25–76**. Savaş uçaklarında, Concorde ve TU-144'te kullanılır.",
     "Yeri: türbin çerçevesi arka flanşından **hareketli lüleye** kadar."
    ]
   ],
   [
    "GTMSA · A/B difüzör kısmı",
    [
     "Görevi: türbinden çıkan gazın **hızını düşürüp basıncını artırmak**.",
     "**İç koni**: gazın türbülansını önler.",
     "**Spray bar** (20 çift): A/B yakıtını püskürtür.",
     "**Flame holder** (alev tutucu): A/B alevinin **türbine geçmesini önler**.",
     "**Liner** (gömlekler): aralarından geçen gaz egzoz kısmını soğutur.",
     "**Pilot burner**: saat 6 konumunda; A/B yakıtını ateşler (buji, yanma hücresi, yakıt ve hava borusu)."
    ]
   ],
   [
    "GTMSA · Egzoz konisi ve hareketli lüle",
    [
     "Egzoz konisi A/B için **yanma odası** görevi yapar. İç gömlekler delikli ve **seramik kaplı**; 17. kademe havası alevi ortalar ve soğutur.",
     "Hareketli lüle EGT'yi kontrol eder. **24 birinci flap** (dar boğaz) + **24 ikinci flap**; **4 hidrolik silindir** flap taşıyıcı çemberi hareket ettirir."
    ]
   ],
   [
    "GTMSA · Göz at: J-79 lüle kontrolü ve bakım (s. 29–41)",
    [
     "**Termokupl**: **kromel + alumel**; sıcaklık farkı voltaj üretir (**14–28 mV**). Sıcaklık amplifikatörü bu sinyale göre lüleyi açar veya kapatır.",
     "Lüle pompası silindirlere basınçlı yağ gönderir; silindirler **çift etkili**. Filtre **46 mikron**dan büyük parçaları tutar.",
     "Bakım: pilot burner, flap ve contalar, alev tutucu, iç koni, spray bar ve termokupllar **çatlak, aşınma, yanma** için kontrol edilir. Silindir basıncı **100–300 psi**."
    ]
   ],
   [
    "USA · Frenler",
    [
     "Görevi: uçağı yerde **durdurmak**, **yön değiştirmek**, inişte **yavaşlatmak**, havada **tekerleği durdurmak**.",
     "Parçalar: **fren pedalları**, **kontrol valfi**, **fren üniteleri** (en değerlisi). Ünite: **rotor ve stator diskleri** (çoğu **karbon**), hidrolik pistonlar, geri dönüş yayları.",
     "Sıcaklık için **göstergeler** ve **soğutma fanları** var. Diskler aşındıkça **wear indicator (aşınma pimi) kısalır**."
    ]
   ],
   [
    "USA · Fren çeşitleri",
    [
     "**Normal**: rudder pedallarına basınca hidrolik basınç rotor ile statoru sıkıştırır.",
     "**Anti-skid**: tekerleği **kilitlemeden, kaydırmadan** yavaşlatır; kendi devresi var.",
     "**Auto brake**: pilotun iş yükünü azaltır, anti-skid'e **kontrol ünitesi** ve **seçme düğmesi** (fren şiddeti) eklenir.",
     "**Park freni**: yerde sabit tutar. **Uçuş freni**: takım toplanırken dönen tekerleği otomatik durdurur, **jiroskopik etkiyi** önler.",
     "**Acil fren**: birden fazla hidrolik sistem varsa fren en az **iki sistemden** beslenir; biri giderse diğeri."
    ]
   ],
   [
    "USA · Steering (dönüş) sistemi",
    [
     "Burun tekerleğini yerde yönlendirir; ana tekerleklere fren uygulamadan döner.",
     "Kumanda: **rudder pedalları** ve el **volanı (tiller)**. Kitap \"düşük hızda pedal, yüksek hızda volan\" diyor; sahada tersi geçerli: **tiller** taksi ve keskin dönüşte (düşük hız), **pedallar** kalkış-inişte (yüksek hız). Okul sınavında kitabın cümlesini bil.",
     "Sadece uçak **yer modundayken**, **hidromekanik** çalışır. Hidrolik basınç yoksa tekerlek **nötrde** kalır.",
     "**Towing (çekme)** için **baypas valfi** sistemi devreden çıkarır, tekerlek serbest döner.",
     "Frenle dönüş: bir tekerlek frenlenir, diğeri serbest. Küçük uçaklarda buruna bastırarak yönlendirme."
    ]
   ]
  ],
  "memo": "GTMSA: A/B = egzozdaki oksijene ek yakıt · itki %25–76 · flame holder alevi türbinden uzak tutar · 24+24 flap, 4 silindir · termokupl kromel-alumel  |  USA: Karbon rotor-stator · wear pin kısalır = disk aşındı · anti-skid kilitlemez · uçuş freni = jiroskopik etki · towing = steering baypas",
  "terms": [
   "afterburner|art yakıcı",
   "diffuser|difüzör",
   "inner cone|iç koni",
   "flame holder|alev tutucu",
   "liner|gömlek",
   "pilot burner|pilot ateşleyici",
   "variable nozzle|değişken lüle",
   "flap|flap, kapakçık",
   "thermocouple|termokupl",
   "actuator|çalıştırma silindiri",
   "rotor|rotor (dönen disk)",
   "stator|stator (sabit disk)",
   "anti-skid|kayma önleyici",
   "autobrake|otomatik fren",
   "parking brake|park freni",
   "tiller|el volanı",
   "towing|çekme",
   "bypass valve|baypas valfi"
  ],
  "words": [
   1,
   2,
   3,
   8,
   9,
   10
  ]
 },
 '1-6': {
  "tasks": [
   "Kelime quizi: bu haftanın 10 kelimesi",
   "Dil quizi: {L}",
   "A4 notlarını bir kez baştan oku. Öğleden sonra serbest"
  ],
  "quiz": true
 },
 '2-0': {
  "tasks": [
   "Oku: GTMSA Motor Çalıştırma ve Bremzesi s. 3–10 ve 16–19",
   "Göz at: s. 23–32 (trend monitoring) ve 49–57 (temizleme, FOD); A4 özeti yeterli",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 14–15 sorularını çöz (cevaplar s. 63–64)"
  ],
  "read": [
   {
    "b": "gm",
    "f": 3,
    "t": 10,
    "title": "Bremze, motor start sistemleri, otomatik ve manuel start"
   },
   {
    "b": "gm",
    "f": 16,
    "t": 19,
    "title": "Motor indikasyon sistemi ve performans göstergeleri"
   },
   {
    "b": "gm",
    "f": 23,
    "t": 32,
    "title": "Trend monitoring: vibrasyon, motor gözleme sistemi, yağ analizi, boroskop (özetten çalış)",
    "skim": true
   },
   {
    "b": "gm",
    "f": 49,
    "t": 57,
    "title": "Motor temizleme ve yabancı cisim hasarı (FOD) (özetten çalış)",
    "skim": true
   },
   {
    "b": "gm",
    "f": 38,
    "t": 45,
    "title": "J-79: elle start, rölanti, tam gaz, stol kontrolleri",
    "skim": true
   },
   {
    "b": "gm",
    "f": 61,
    "t": 64,
    "title": "Modül değerlendirme ve cevap anahtarı",
    "skim": true
   }
  ],
  "sum": [
   [
    "Bremze",
    [
     "Motorun kaçak (yağ, yakıt, hidrolik) ve performans kontrollerinin **uçuştaymış gibi** yapıldığı test yeri.",
     "Ne zaman: **200–400–600 saatlik** büyük bakımlar, motor parçalarına ayrıldıktan (tear-down) sonra, aşırı devir/aşırı sıcaklık sonrası, ana parça değişince, takat düşüklüğü veya sarsıntıda.",
     "Gürültü, hava alığı ve egzoz tehlikesi, **FOD** riski yüzünden binalardan uzağa kurulur. İki tip: **sabit (kapalı)** ve **portatif**."
    ]
   ],
   [
    "Start öncesi hazırlık",
    [
     "**Dış**: checklist · **takozlar** · iniş takımı **pinleri** · steering by-pass pini · hava girişi ve egzoz temiz · kaportalar kilitli · alan temiz.",
     "**Kokpit**: checklist · **Technical Log Book** · APU elektrik ve hava verir · yangın ikaz testi · **fren akümülatör basıncı** yeşil bölgede · uyarı ışıkları → herkes tehlike bölgesinden uzak."
    ]
   ],
   [
    "Otomatik ve manuel start",
    [
     "**Auto start**: ECU/FADEC sırayı yönetir. Duct basıncı min **25 psi**. Master ON → LP yakıt valfi açılır, starter valfi açılır → N2 **%16**: ateşleme → N2 **%22**: yakıt → EGT artar → rölantide starter valfi ve ateşleme kapanır.",
     "**Manuel start**: auto arızalıysa. Starter valfi butonla açılır; N2 **%20** olunca master ON. En önemlisi **light-up** göstergesini izlemek. N2 ≈ %50'de starter kesilir.",
     "**Engine motoring**: ateşleme **yok**, motor sadece starter ile döner. **Islak** (yakıtlı) ve **kuru** motoring; ıslaktan sonra yakıt 1 dk kuru motoring ile atılır."
    ]
   ],
   [
    "Göstergeler ve trend monitoring",
    [
     "Thrust doğrudan ölçülemez: **N1** (fan devri) veya **EPR** ile ayarlanır. Diğerleri: **EGT**, **N2**, **fuel flow**.",
     "**Vibrasyon**: harmonik (sabit) ve random. **Buffet** hava akımından, **flutter** yapıdaki boşluktan. Yüksek frekans (**25 Hz+**) küçük parçalar, düşük (**20 Hz-**) büyük parçalar.",
     "**Yağ analizi**: numune **depo kapağından** alınır (drain değil). **Boroskop**: motoru sökmeden içini görmek; **sabit** ve **flexible** tip.",
     "Start anında normal EGT **600–800 °C**."
    ]
   ],
   [
    "Temizleme ve FOD",
    [
     "3 temizleme metodu: **mekanik** (küçük çatlakları kapatabilir) · **kimyasal** (zehirli) · **ultrasonik** (ses dalgası). Pirince **nitrik asit**, alüminyuma **alkalin** kullanılmaz.",
     "**FOD** (foreign object damage): motora giren yabancı cismin kompresör/türbin palelerine verdiği hasar. Kaynaklar: cıvata, emniyet teli, **unutulan alet**, kalem, bozuk para, taş.",
     "Önlem: **aletleri say**, cebini boşalt, **FOD yürüyüşü**, hava alığını kontrol et, toz kapaklarını tak. Stall olan motorların **%60**'ı FOD'dur.",
     "FOD kontrol aletleri: **el feneri, pens, prob, ayna, mıknatıs**. En iyi alet: **gözlerin**."
    ]
   ]
  ],
  "memo": "bremze: 200–400–600 saat · takoz + pin + checklist · auto start: %16 ateşleme, %22 yakıt · motoring = ateşleme yok · FOD: aletleri say",
  "terms": [
   "test cell|bremze, motor test yeri",
   "checklist|kontrol listesi",
   "landing gear pin|iniş takımı pimi",
   "auto start|otomatik start",
   "motoring|motoru ateşlemesiz çevirme",
   "light-up|yanmanın başlaması",
   "engine pressure ratio (EPR)|motor basınç oranı",
   "trend monitoring|eğilim izleme",
   "borescope|boroskop",
   "foreign object damage (FOD)|yabancı cisim hasarı",
   "stall|stol, akış kopması"
  ],
  "words": [
   0,
   1
  ]
 },
 '2-1': {
  "tasks": [
   "Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz",
   "Pazartesi A4 notuna 10 dk göz at"
  ],
  "lesson": true
 },
 '2-2': {
  "tasks": [
   "Oku: USA Aletli Gösterge ve Aviyonik s. 3–16 (pitot-statik, altimetre, hız, varyometre, jiroskop, suni ufuk)",
   "A4 özetini kendi el yazınla deftere geçir",
   "Altimetre okuma sırasını (10.000 → 1000 → 100) defterine örnekle yaz"
  ],
  "read": [
   {
    "b": "ua",
    "f": 3,
    "t": 16,
    "title": "Pitot-statik göstergeler ve jiroskop prensipleri"
   }
  ],
  "sum": [
   [
    "Pitot-statik sistem (ATA 34)",
    [
     "Amaç: uçak sistemlerine **dinamik (pitot)** ve **ortam (statik)** basıncı vermek. Bunlar **irtifa** ve **hız** sinyaline çevrilir.",
     "Problar buzlanmasın diye **ısıtılır**. **Drain fitting**'ler birikmiş suyu boşaltır. **Alternatif statik port** standby göstergeleri besler.",
     "Pitot ve statik kullananlar: **hız göstergesi** (pitot + statik) · **altimetre** (statik) · **varyometre** (statik).",
     "Uçak uzun süre park edecekse pitot tüpüne **kılıf** takılır (böcek, toz). Yoksa uçuşta yanlış bilgi."
    ]
   ],
   [
    "Altimetre",
    [
     "Deniz seviyesine göre yüksekliği **feet** olarak gösterir; **statik basınç** ile çalışır. Hassas elemanı **aneroid** (içinde standart gün basıncı: **29,92 inHg, 1013,2 mb, 14,7 psi**).",
     "İrtifa artınca statik basınç düşer, aneroid **genişler**, ibre döner.",
     "Okuma: önce **10.000 ft** (ters üçgen uçlu), sonra **1000 ft** (kısa kalın), en son **100 ft** (uzun) ibresi.",
     "**Barber pole**: 10.000 ft altında görünen alçak irtifa uyarısı. **Barometrik ayar** penceresi 28,1–31,00 inHg veya 950–1050 mb.",
     "**Kabin altimetresi**: kabin basıncını feet olarak. **Radyo altimetre**: **2500 ft altında** çalışır, sinyalin gidip gelme süresiyle gerçek yüksekliği bulur."
    ]
   ],
   [
    "Hız göstergesi ve varyometre",
    [
     "Hız göstergesi: **pitot ile statik basınç farkını** ölçer. Birimi **knot** (1 deniz mili = 1852 m).",
     "Renkler: beyaz flap çizgisinin bittiği yer **Vso** (flap açık stall hızı) · kırmızı çizgi **Vmc** · mavi çizgi **Vyse** (tek motorla en iyi tırmanma). **Barber pole** ibresi maksimum hız sınırı.",
     "Gelişmiş uçaklarda pitot-statik bilgisi **ADC (Air Data Computer)**'a gider.",
     "Varyometre (VSI): **feet/dakika** tırmanma-alçalma. **Diyafram** + **difüzör valf** (kalibreli delik) gecikme yaratır. Düz uçuşta **0**."
    ]
   ],
   [
    "Jiroskop",
    [
     "Kendi ekseni etrafında yüksek devirle dönen **balanslı rotor**, birbirine dik çemberlere yataklanmış.",
     "**Rigidity**: dönüş düzlemini korur, uçak onun etrafında hareket eder → **suni ufuk**, **yön jiroskopu**.",
     "**Precession**: kuvvet uygulanınca etki **90° ileride** çıkar → **dönüş (rate of turn)** göstergesi.",
     "Rotor **115 V AC, 400 Hz, 3 faz**; **12.000–24.000 rpm**. Devrini **3–5 dakikada** alır, durması **10–15 dakika** sürer. Taşırken çok dikkat.",
     "**Suni ufuk (standby horizon)**: pitch ve roll, mavi gökyüzü + kahverengi yer. **Cage knob** ile düzeltme ~30 sn. 28 V DC, 23.000 rpm."
    ]
   ]
  ],
  "memo": "Hız = pitot + statik · altimetre ve VSI = statik · aneroid 29,92 inHg · okuma 10.000 → 1000 → 100 · radyo altimetre < 2500 ft · rigidity = suni ufuk, precession = dönüş göstergesi",
  "terms": [
   "pitot pressure|pitot (dinamik) basınç",
   "static pressure|statik basınç",
   "probe|prob, algılayıcı uç",
   "drain fitting|su boşaltma bağlantısı",
   "aneroid|aneroid kapsül",
   "barometric setting|barometrik ayar",
   "radio altimeter|radyo altimetre",
   "air data computer|hava veri bilgisayarı",
   "rigidity|katılık (yönünü koruma)",
   "precession|presesyon",
   "cage knob|kilitleme düğmesi"
  ],
  "words": [
   2,
   3,
   4,
   5,
   6,
   7
  ]
 },
 '2-3': {
  "tasks": [
   "İngilizce kitap: Module Three – Flight Instruments (s. 120–122), alıştırma 18–24",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 120,
    "t": 122,
    "title": "FLIGHT INSTRUMENTS: pitot-static, attitude, compass, airspeed colours"
   }
  ],
  "sum": [
   [
    "Flight instruments",
    [
     "A pilot must know how to **read and use** the flight instruments and **spot mistakes** in them.",
     "Groups: **pitot-static system**, **vacuum system**, **gyroscopic instruments**, **magnetic compass**.",
     "They give information about the aircraft's **altitude**, **airspeed** and **attitude**."
    ]
   ],
   [
    "Four basic instruments (s. 121)",
    [
     "**Altimeter**: height above **sea level** by measuring local air pressure; needs a **barometric pressure adjustment**.",
     "**Attitude indicator**: attitude toward the **horizon**; wings level? nose **up or down**? Very useful when **vision is bad**.",
     "**Vertical speed indicator (VSI)**: climbing, descending or level, in **feet per minute (fpm)**; shows **0** in level flight.",
     "**Airspeed indicator**: speed in **knots**, from **ram-air pressure** in the **pitot tube**. Indicated airspeed is corrected for **air density**."
    ]
   ],
   [
    "Compass and colours",
    [
     "**Magnetic compass**: direction relative to **magnetic north**; reliable in level flight, **confusing** in turns and acceleration → also use the **heading indicator**.",
     "**Turn coordinator**: helps fly a **standard-rate turn**.",
     "Airspeed colours (s. 122): **green** = normal range · **white** = flap range · **yellow** = caution range · **red** = never enter (never exceed)."
    ]
   ],
   [
    "Okurken dikkat: when, while",
    [
     "It gives confusing signals **when** turning, rising or descending. → **when** = -dığında",
     "The attitude indicator is helpful **when** vision is bad.",
     "Kendi cümlen: The pilot watches the VSI **while** the aircraft is climbing. → **while** = -irken (aynı anda)"
    ]
   ]
  ],
  "memo": "altitude – airspeed – attitude · pitot-static = ASI + VSI + altimeter · green normal, white flap, yellow caution, red never",
  "terms": [
   "attitude|uçağın duruşu (pitch ve roll)",
   "altitude|irtifa",
   "sea level|deniz seviyesi",
   "horizon|ufuk",
   "ascend|tırmanmak",
   "descend|alçalmak",
   "heading|burun yönü",
   "magnetic north|manyetik kuzey",
   "ram air|çarpma (dinamik) hava",
   "calibrate|kalibre etmek"
  ],
  "build": true
 },
 '2-5': {
  "tasks": [
   "Oku: GTMSA Motor Gösterge Sistemleri s. 3–23 (sıcaklık, basınç, yakıt akışı, EPR)",
   "s. 23 sorularını çöz (cevaplar s. 39)",
   "Oku: USA Aletli Gösterge s. 17–30 (ADI, HSI, pusula, hücum açısı, stall uyarısı, diğer göstergeler)",
   "Aletli Gösterge s. 34–35 sorularını çöz (cevaplar s. 61)",
   "A4 özetini kendi el yazınla deftere geçir",
   "Haftanın kelimeleriyle 5 cümle yaz ve Claude'a gönder"
  ],
  "read": [
   {
    "b": "gs",
    "f": 3,
    "t": 19,
    "title": "EGT, yağ ve yakıt göstergeleri, manifold basıncı, EPR"
   },
   {
    "b": "gs",
    "f": 20,
    "t": 23,
    "title": "Uygulama, kontrol listesi ve sorular",
    "skim": true
   },
   {
    "b": "ua",
    "f": 17,
    "t": 30,
    "title": "Jiroskopik göstergeler, pusula, hücum açısı, stall uyarısı"
   },
   {
    "b": "ua",
    "f": 31,
    "t": 35,
    "skim": true,
    "title": "EHSI sökme-takma uygulaması ve sorular"
   }
  ],
  "sum": [
   [
    "GTMSA · Motor göstergeleri",
    [
     "3 kategori: **performans (primer)** · **sistem (sekonder)** · **trend izleme** (genelde kokpitte değil).",
     "**Analog** gösterge trendi izlemeyi kolaylaştırır (saat tipi, bar tipi). **Dijital** gösterge tam değeri verir (elektromekanik, ECAM/EICAS).",
     "Limit aşımı, düşük yağ basıncı, tıkalı filtre, reverser unlock gibi durumlarda ECAM/EICAS'ta **WARNING / CAUTION** çıkar.",
     "Veri yolu: **sensör / probe → (FADEC) → kokpit göstergesi**."
    ]
   ],
   [
    "GTMSA · EGT (egzoz gazı sıcaklığı)",
    [
     "En yüksek sıcaklık **türbin girişinde** (1400 °C üstü); burayı ölçmek zor olduğu için ölçüm **HP–LP türbin arasında** veya **LP türbin çıkışında** yapılır.",
     "Maksimum EGT yaklaşık **600–950 °C**. Sensör: **thermocouple**; sıcaklıkla orantılı **DC voltaj** üretir.",
     "Türbin kasasında birden çok termokupl **paralel** bağlıdır → **ortalama** değer alınır. Sinyal **junction box**'tan geçer."
    ]
   ],
   [
    "GTMSA · Yağ ve yakıt göstergeleri",
    [
     "Yağ: **miktar**, **basınç** (0–75 psi), **sıcaklık** (–30…+120 °C), **filter clogged**.",
     "**Nacelle sıcaklığı**: motor ile kaporta arası; artarsa **sıcak hava kaçağı** var demektir.",
     "Yakıt: basınç (3–30 psi) ve sıcaklık (–60…+90 °C), sistem **28 V DC**.",
     "**Fuel flow**: anlık akış (kg/saat). **Fuel used**: son start'tan beri yakılan; master switch ON yapılınca sıfırlanır.",
     "Gerçek yakıt = kalkıştaki yakıt – **fuel used**. Fuel flow transmitter **FCU ile nozullar** arasındadır."
    ]
   ],
   [
    "GTMSA · Manifold basıncı ve thrust göstergeleri",
    [
     "**Manifold basıncı** (pistonlu motor): emme manifoldundaki karışımın basıncı, **inHg**. Gaz kolu ileri → artar. Motor dururken yerin atmosfer basıncını gösterir (deniz seviyesi **29,92 inHg**); her 1000 ft'te ≈ 1 inHg azalır.",
     "Thrust **doğrudan ölçülemez**: **N1** (fan devri) veya **EPR** ile ayarlanır.",
     "**EPR** = türbin çıkışı toplam basıncı / fan girişi toplam basıncı. Parçaları: **2 basınç sensörü**, computer (transmitter veya FADEC), kokpit göstergesi."
    ]
   ],
   [
    "USA · jiroskopik göstergeler",
    [
     "**ADI** (attitude director indicator): pitch, roll, flight director, glide slope. Küre: **mavi üst = tırmanış**, siyah alt = dalış.",
     "**Yön jiroskopu**: **flux valf**ten gelen manyetik yönle set edilir. **Flux valf** kanat uçlarında; söküp takarken **mıknatıslanmayan takım**.",
     "**HSI**: manyetik heading, course, course deviation, glide slope, **DME** mesafesi; kırmızı **HDG bayrağı** = yön arızası.",
     "**Vertical gyro**: pitch ve roll'u ADI, otopilot ve radara verir. Üzerindeki **ok uçağın burnunu** göstermeli.",
     "**Turn and slip**: bilye ortada = koordineli dönüş. Bilye dışa kayarsa **savrulma (skid)**, içe kayarsa **kayış (slip)**."
    ]
   ],
   [
    "USA · pusula, AOA, stall",
    [
     "**Manyetik pusula** serbest dönen mıknatıs; manyetik alanın en az olduğu yere konur. Uçuş öncesi **sıvısı tam** olmalı; arızalıysa **uçulmaz**.",
     "**Hücum açısı (AOA)**: kord hattı ile hava akışı arasındaki açı. **Kritik açı** aşılırsa **stall**. Kanat ucu **washout/twist** ile daha geç stall olur.",
     "Stall hızını **artıran**: türbülans, yatış, **ağırlık**, ağırlık merkezi önde, **buzlanma**. **Flaplar** stall hızını düşürür.",
     "Uyarı: ışık + ses + **stick shaker** (levye titrer); bazı uçaklarda **stick pusher** burnu indirir.",
     "**Suction göstergesi**: vakum pompası **4,5–5,5 inHg** vermeli, yoksa jiroskoplar yavaşlar."
    ]
   ]
  ],
  "memo": "GTMSA: primer / sekonder / trend · EGT: HP–LP türbin arası, termokupl paralel = ortalama · fuel used master ON'da sıfırlanır · thrust = N1 veya EPR  |  USA: Flux valf kanat ucunda, mıknatıssız takım · vertical gyro oku = burun · bilye ortada = koordineli · stall: ağırlık ve buz artırır, flap düşürür · suction 4,5–5,5 inHg",
  "terms": [
   "parameter|parametre, değer",
   "primary / secondary indication|birincil / ikincil gösterge",
   "probe|prob, sonda",
   "junction box|bağlantı kutusu",
   "oil quantity|yağ miktarı",
   "filter clogged|tıkalı filtre",
   "fuel used|kullanılan yakıt",
   "manifold pressure|manifold basıncı",
   "engine pressure ratio (EPR)|motor basınç oranı",
   "transmitter|verici",
   "heading indicator|yön göstergesi",
   "flux valve|flux valf",
   "glide slope|süzülüş yolu",
   "course deviation|rotadan sapma",
   "angle of attack|hücum açısı",
   "stall warning|stall uyarısı",
   "stick shaker|levye titreştirici",
   "suction|vakum, emme"
  ],
  "words": [
   9,
   10,
   11,
   1,
   8
  ]
 },
 '2-6': {
  "tasks": [
   "Kelime quizi: bu haftanın 10 kelimesi",
   "Dil quizi: {L}",
   "A4 notlarını bir kez baştan oku. Öğleden sonra serbest"
  ],
  "quiz": true
 },
 '3-0': {
  "tasks": [
   "Oku: GTMSA Motor Gösterge Sistemleri s. 24–33 (motor hızı, tork, vibrasyon)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 36–38 sorularını çöz (cevaplar s. 39)"
  ],
  "read": [
   {
    "b": "gs",
    "f": 24,
    "t": 33,
    "title": "Motor hızı (N1, N2), pervane hızı, tork ve vibrasyon göstergeleri"
   },
   {
    "b": "gs",
    "f": 34,
    "t": 39,
    "title": "Uygulama, sorular, modül değerlendirme ve cevaplar",
    "skim": true
   }
  ],
  "sum": [
   [
    "Motor hızı (N1, N2, N3)",
    [
     "Her rotorun kendi göstergesi var: **N1** fan / LP rotor · **N2** core / HP rotor · üç rotorlu motorlarda **N3**.",
     "Gösterge **tasarım hızının yüzdesi (%)** olarak okunur. Sistem: **sensör → veri iletimi → gösterge**.",
     "**Variable reluctance** sensör: genelde **N1**; manyetik alan değişimini elektrik sinyaline çevirir.",
     "**Tachometer generator**: genelde **N2**; **dişli kutusu** üzerindedir."
    ]
   ],
   [
    "Red line ve N1 command",
    [
     "Gösterge üzerinde **red line** (kırmızı limit) vardır. Aşılırsa uyarı çıkar; analog göstergede kırmızı ibre **maksimum değerde kalır**.",
     "Reset ancak **gerekli bakım yapıldıktan sonra** yapılır.",
     "**N1 command / N1 limit**: kalkış, tırmanış gibi faz için gereken N1; FMS veya autothrottle hesaplar."
    ]
   ],
   [
    "Pervane hızı ve tork",
    [
     "Pervane hızını gösteren ayrı gösterge **yoktur**; motor devrine sabit oranla bağlıdır.",
     "Pistonlu motorda oran **1/1**; türbinli motorda devir düşürülür (C-130: **1/13,5**, Casa: **1/16**).",
     "**Tork göstergesi**: tork transmitteri yağ basıncını elektrik sinyaline çevirir; skala **0–1000 psi**. 75 psi anahtarı W/M sistemi için şarttır."
    ]
   ],
   [
    "Vibrasyon göstergesi",
    [
     "En önemli sekonder göstergelerden biri. Vibrasyon = rotorun **balanssızlığı** → blade veya yatak hasarının **ilk işareti**.",
     "Gösterge **unit** (genelde **0–6**) olarak okunur.",
     "Sensör: **accelerometer** (elektromanyetik veya **piezoelektrik kristal**). Genelde 2 tane: biri **kompresör**, biri **türbin** bölgesinde.",
     "**EVMU** (engine vibration monitoring unit) verileri toplar, filtreler, göstergeye ve trend sistemine gönderir."
    ]
   ]
  ],
  "memo": "N1 = fan, N2 = core · reluctance → N1, tacho generator → N2 · red line aşılırsa ibre takılı kalır · vibrasyon = balanssızlık, 0–6 unit",
  "terms": [
   "rotor speed|rotor devri",
   "variable reluctance sensor|değişken relüktans sensörü",
   "tachometer generator|takometre jeneratörü",
   "red line|kırmızı limit çizgisi",
   "reset|sıfırlamak",
   "torque|tork",
   "imbalance|balanssızlık",
   "accelerometer|ivmeölçer",
   "piezoelectric|piezoelektrik"
  ],
  "words": [
   0,
   1
  ]
 },
 '3-1': {
  "tasks": [
   "Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz",
   "Pazartesi A4 notuna 10 dk göz at"
  ],
  "lesson": true
 },
 '3-2': {
  "tasks": [
   "Oku: USA Aviyonik s. 36–45 (otomatik uçuş ve haberleşme)",
   "A4 özetini kendi el yazınla deftere geçir",
   "Otopilotun 3 temel birimini (alıcı → amplifikatör → servo) ok çizerek defterine çiz"
  ],
  "read": [
   {
    "b": "ua",
    "f": 36,
    "t": 45,
    "title": "Otomatik uçuş (otopilot) ve haberleşme sistemleri"
   }
  ],
  "sum": [
   [
    "Otopilot (ATA 22)",
    [
     "Uçağı verilen doğrultuda sürekli **yatay uçuşta** tutan seri kontrol mekanizması. Uzun uçuşta pilotun yükünü alır.",
     "Görevleri: pilotun işini **hafifletmek** · kötü havada pist yaklaşması gibi **hassas manevralar** · uçuş özelliklerini (kararlılık) **geliştirmek**.",
     "Otopilot **VOR** ve **ILS**'e bağlanırsa rota ve yaklaşma otomatik izlenir. Kalkıştan hemen sonra inişe kadar kullanılabilir."
    ]
   ],
   [
    "Otopilotun birimleri",
    [
     "**Alıcı**: insan beyni gibi; **düşey jiroskop** (pitch, roll) ve **yön jiroskopu** sapmayı algılar.",
     "**İletici + amplifikatör/röle**: zayıf jiroskop sinyalini büyütür, servoya komut verir.",
     "**İşletici (servo-motor)**: her eksen için bir tane, toplam **3**: kanatçık, yatay ve düşey dümen.",
     "4. birim **gözetleyici (feedback)**: yüzey hareketini geri bildirir, yüzeyi doğru yerde durdurur.",
     "Kısaca temel otopilot: **kontrolör, gyro, servolar, bilgisayar amplifikatör**."
    ]
   ],
   [
    "Haberleşme (ATA 23)",
    [
     "**İç**: interkom (kulaklık-mikrofon, telefon, anons). **Dış**: radyo.",
     "**HF (3–30 MHz)**: **iyonosferden yansır**, uzun menzil. Parçaları: kontrol paneli, transceiver, **anten coupler**, anten (**dikey stabilize** hücum kenarında). 115 V AC 400 Hz.",
     "**VHF (118.000–136.975 MHz** ticari): kısa menzil, No:1 ve No:2. **PTT** (bas-konuş). VHF/UHF'de antenler **birbirini görmeli**.",
     "**SELCAL**: yer istasyonu **4 tonluk kodla** belirli bir uçağı çağırır; ekip kanalı sürekli dinlemez.",
     "**PA**: kabine anons; öncelik **pilot → hostes → bant kaydı**. **Statik deşarj püskülleri** statik yükü firar kenarından atar. **Voice recorder**: son **30 dakika**, yerde ve park freni çekiliyken silinebilir."
    ]
   ]
  ],
  "memo": "Alıcı (gyro) → amplifikatör → servo (3 eksen) + gözetleyici · HF iyonosfer, uzun menzil · VHF 118–137 MHz, görüş hattı · SELCAL 4 ton · CVR 30 dk",
  "terms": [
   "automatic flight|otomatik uçuş",
   "amplifier|yükselteç, amplifikatör",
   "feedback|geri besleme",
   "interphone|interkom, dahili telefon",
   "transceiver|alıcı-verici",
   "antenna coupler|anten uyumlayıcı",
   "push-to-talk (PTT)|bas-konuş",
   "selective calling (SELCAL)|seçmeli çağrı",
   "passenger address (PA)|yolcu anons sistemi",
   "static discharger|statik deşarj püskülü",
   "cockpit voice recorder|kokpit ses kayıt cihazı"
  ],
  "words": [
   5,
   6,
   8
  ]
 },
 '3-3': {
  "tasks": [
   "İngilizce kitap: Module Six – Electrical and Electronic Measuring Instruments (s. 70–79), alıştırma 1–32",
   "Göz at: s. 80–84 (power, wattmeter, oscilloscope, multimeter)",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 70,
    "t": 79,
    "title": "Module Six – ölçme, direnç, renk kodları, voltaj, akım, Ohm yasası"
   },
   {
    "b": "eng",
    "f": 80,
    "t": 84,
    "title": "Power, wattmeter, oscilloscope, multimeter",
    "skim": true
   }
  ],
  "sum": [
   [
    "Su borusu benzetmesi",
    [
     "Kablodaki elektron akışı borudaki su akışına benzer.",
     "**Voltage** = su basıncı (elektronları iten kuvvet) · **Current** = akan su miktarı · **Resistance** = borunun darlığı (akışa karşı direnç)."
    ]
   ],
   [
    "4 temel büyüklük",
    [
     "**Resistance (R)**: birimi **ohm (Ω)**; ölçüm aleti **ohmmeter**. Direnç artınca akım azalır.",
     "**Voltage (V)**: birimi **volt (V)**; **voltmeter** devreye **paralel** bağlanır (iç direnci yüksek).",
     "**Current (I)**: birimi **ampere (A)**; **ammeter** devreye **seri** bağlanır (iç direnci düşük). **Clamp meter** kabloyu kıskaçla sararak ölçer.",
     "**Power (P)**: birimi **watt (W)**; **wattmeter** (akım bobini seri, voltaj bobini paralel)."
    ]
   ],
   [
    "Ohm yasası",
    [
     "**V = I × R** · **I = V / R** · **R = V / I**",
     "Örnek: 12 V, 0,4 A → R = 12 / 0,4 = **30 Ω**."
    ]
   ],
   [
    "Direnç renk kodu ve birimler",
    [
     "4 bantlı: 1. ve 2. bant = rakamlar · 3. bant = **multiplier** (sıfır sayısı) · 4. bant = **tolerance** (%).",
     "Örnek: kahverengi-siyah-turuncu-altın = 1, 0, ×1000, %5 → **10 kΩ ± %5**.",
     "Ön ekler: **mega** 10⁶ · **kilo** 10³ · **milli** 10⁻³ · **micro** 10⁻⁶. Örnek: 7500 Ω = 7,5 kΩ.",
     "Çok engineli uçaklarda DC sistem **28 V**."
    ]
   ],
   [
    "Göz at: s. 80–84",
    [
     "**Oscilloscope**: sinyallerin zamanla değişimini ekranda gösterir; arıza bulmada kullanılır.",
     "**Multimeter / AVOmeter**: voltaj, akım ve direnci tek cihazla ölçer."
    ]
   ],
   [
    "Okurken dikkat",
    [
     "Bağlaçlar: **when** the voltage increases, the current increases · voltmeter is connected in parallel **as** its internal resistance is very high · **if** we make an analogy…"
    ]
   ]
  ],
  "memo": "V = I × R · voltmeter paralel, ammeter seri · ohm / volt / ampere / watt · kilo 10³, milli 10⁻³",
  "terms": [
   "measurement|ölçüm",
   "resistance|direnç",
   "voltage|gerilim",
   "potential difference|potansiyel farkı",
   "ammeter|ampermetre",
   "voltmeter|voltmetre",
   "ohmmeter|ohmmetre",
   "clamp meter|pens ampermetre",
   "multimeter|multimetre",
   "resistor|direnç (devre elemanı)",
   "tolerance|tolerans",
   "multiplier|çarpan",
   "proportional|orantılı",
   "oscilloscope|osiloskop"
  ],
  "build": true
 },
 '3-5': {
  "tasks": [
   "Oku: GTMSA Motor Yerleşimi ve Koruma s. 2–11 ve 16–19 (kaportalar, mount'lar, borular, kumandalar)",
   "Oku: s. 23–25 ve 29–30 (motor değişim yöntemleri, dreyn, koruma)",
   "Göz at: s. 31–35 (koruma ve kazanlama detayları)",
   "s. 14–15 ve 28 sorularını çöz (cevaplar s. 41)",
   "Oku: USA Aviyonik s. 47–52 (navigasyon sistemleri)",
   "Aviyonik s. 57–58 sorularını çöz (cevaplar s. 61)",
   "A4 özetini kendi el yazınla deftere geçir",
   "Haftanın kelimeleriyle 5 cümle yaz ve Claude'a gönder"
  ],
  "read": [
   {
    "b": "gr",
    "f": 2,
    "t": 11,
    "title": "Yangın duvarı, kaportalar, access paneller, akustik paneller, motor mount'ları"
   },
   {
    "b": "gr",
    "f": 16,
    "t": 19,
    "title": "Borular, hortumlar, pompalar, kablolar ve motor kumandaları"
   },
   {
    "b": "gr",
    "f": 23,
    "t": 25,
    "title": "Motor değişim yöntemleri ve dreyn sistemi"
   },
   {
    "b": "gr",
    "f": 29,
    "t": 30,
    "title": "Motorun korunması ve depolanması"
   },
   {
    "b": "gr",
    "f": 31,
    "t": 35,
    "title": "Koruma, stokaj ve kazanlama detayları",
    "skim": true
   },
   {
    "b": "gr",
    "f": 12,
    "t": 15,
    "title": "Uygulama ve 1. bölüm soruları",
    "skim": true
   },
   {
    "b": "gr",
    "f": 39,
    "t": 42,
    "title": "Modül değerlendirme ve cevap anahtarı",
    "skim": true
   },
   {
    "b": "ua",
    "f": 47,
    "t": 52,
    "title": "Navigasyon: EFIS, marker, ATC, NDB, VOR, ILS, DME, INS, GPS"
   },
   {
    "b": "ua",
    "f": 53,
    "t": 61,
    "skim": true,
    "title": "Uygulama, sorular, modül değerlendirme ve cevaplar"
   }
  ],
  "sum": [
   [
    "GTMSA · Yangın duvarı ve kaportalar",
    [
     "Kaportanın iç yüzünde **fire protection coating**; fan frame bölgesinde **silikon tabakalı titanyum fire seal**. Sıcak bölgedeki yangının diğer bölgelere geçmesini önler.",
     "**Cowling** görevleri: aerodinamik şekil vermek, motoru hava basıncı ve **FOD**'a karşı korumak.",
     "Bölümler: **air inlet cowl** · **fan cowl** · **fan reverser cowl** · **core cowl** · **exhaust nozzle**.",
     "Açma sırası: **fan cowl daima ilk açılır**; kapatırken ters sıra. Fan cowl **40–55°** açılır, **hold open rod** ile tutulur.",
     "Inlet cowl'un **noselip**'i anti-ice havasıyla ısıtılır; inner barrel'daki **akustik liner** fan gürültüsünü azaltır. **Core cowl** metaldir (sıcak bölge).",
     "**Pressure relief door** kompartımanda aşırı basınçta açılır; açılmışsa o bölgede **hava kaçağı kontrolü** yapılır."
    ]
   ],
   [
    "GTMSA · Motor mount'ları",
    [
     "Motor uçağın **pylon**'una bağlanır: **forward mount** (fan frame) + **aft mount** (türbin frame).",
     "Taşınan yükler: motor ağırlığı (y), **thrust** (x), yanal yükler (z).",
     "**Thrust sadece forward mount**'tan aktarılır. Aft mount küresel yataklar yüzünden eksenel yük taşıyamaz; ana parçası **cross beam**."
    ]
   ],
   [
    "GTMSA · Borular ve kumandalar",
    [
     "Metal borular: yakıt, yağ, hidrolik, oksijen hatları. **Flexible hortum**: sıcak ve **titreşimli** yerlerde. Bakır boru sert ve gevrek, titreşimde çabuk kırılır.",
     "Pompalarda daima **pressure relief valve** bulunur.",
     "Motor kumandaları: **start** · **forward thrust** · **reverse thrust**. Throttle **orta konsolda**; idle–take-off arası; motoru durdurmak için kullanılmaz. Reverser'da **interlock** vardır."
    ]
   ],
   [
    "GTMSA · Motor değişimi ve dreyn",
    [
     "**Bootstrap**: standart ama en yavaş · **kreyn destekli askı**: %30 daha hızlı · **uplift loader**: en hızlı (%40), pahalı.",
     "**Dreyn sistemi** sızan sıvıları dışarı atar; hatlar **drain mast**'ta biter. Kaçak limit içinde mi diye hat ayrılır, şişe takılır, motor çalıştırılır, miktar **AMM** ile karşılaştırılır."
    ]
   ],
   [
    "GTMSA · Motorun korunması",
    [
     "Açık yerlere **örtü / kapak** tak; her emniyetleme için **yeni emniyet teli** kullan; ağır parçayı **caraskal** ile kaldır.",
     "Motor **45 günden** fazla depolanacaksa yakıt sistemi, aktüatörler ve kompresör korumaya alınır. Önce motor **10 dk** IDLE'da çalıştırılır.",
     "Yakıt sistemindeki yakıt **koruma yağı** ile değiştirilir (15 mikron filtre). Park halinde inlet ve egzoza **plastik kapaklar**; tekrar kullanmadan önce söküldüğünü kontrol et."
    ]
   ],
   [
    "USA · navigasyon (seyrüsefer)",
    [
     "Navigasyon: uçağın **konumunu**, yüksekliğini ve gideceği yere göre yerini bulmak. **VFR** (görerek) ve **IFR** (aletli).",
     "**EFIS**: pitch-roll, harita, hava durumu, irtifa, otopilot bilgisi **renkli ekranda**.",
     "**ATC transponder**: sorgulamaya **kodlu cevap** verir; veriler radar ekranında ve diğer uçakların **TCAS**'ında kullanılır.",
     "**NDB** (200–400 kHz, her yöne yayın) + uçakta **ADF** ibresi istasyonu gösterir. **VOR** (108–117,95 MHz): 360 radyal; engel olmamalı.",
     "**ILS**: pist yönü, yaklaşma ve iniş açısı; **CAT I, II, III**. **Marker beacon** (3 adet) piste kalan mesafeyi bildirir. **DH** (karar yüksekliği) geçilince iniş yapılır.",
     "**DME**: mesafe (deniz mili), UHF **962–1213 MHz**. **INS**: jiroskop + **3 eksen ivmeölçer**, yer ve uyduya muhtaç değil (**ring laser**, **fiber optik** gyro). **GPS**: uydu + **atom saati**."
    ]
   ]
  ],
  "memo": "GTMSA: fan cowl ilk açılır, 40–55° · thrust sadece fwd mount'tan · bootstrap < kreyn %30 < uplift %40 · drain mast · 45 gün üstü = korumaya al  |  USA: Transponder → TCAS · NDB + ADF · VOR 108–118 MHz · ILS + marker + DH · DME mesafe · INS bağımsız · GPS uydu",
  "terms": [
   "cowling|kaporta",
   "fire seal|yangın contası",
   "hinge|menteşe",
   "latch|mandal, kilit",
   "hold open rod|açık tutma çubuğu",
   "acoustic panel|akustik (ses yalıtım) panel",
   "pylon|pilon, motor askısı",
   "forward / aft mount|ön / arka bağlantı",
   "flexible hose|esnek hortum",
   "drain mast|tahliye borusu",
   "preservation|korumaya alma",
   "transponder|cevap verici",
   "decision height|karar yüksekliği",
   "inertial navigation|ataletsel seyrüsefer",
   "accelerometer|ivmeölçer",
   "glide path|süzülüş yolu"
  ],
  "words": [
   2,
   3,
   4,
   10,
   7,
   9
  ]
 },
 '3-6': {
  "tasks": [
   "Kelime quizi: bu haftanın 10 kelimesi",
   "Dil quizi: {L}",
   "A4 notlarını bir kez baştan oku. Öğleden sonra serbest"
  ],
  "quiz": true
 },
 '4-0': {
  "tasks": [
   "Oku: GTMSA Yağlama Sistemi s. 3–14 (motor yağları)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 14 ölçme sorularını çöz (cevaplar s. 39)"
  ],
  "read": [
   {
    "b": "gy",
    "f": 3,
    "t": 14,
    "title": "Motor yağları: görevleri, çeşitleri ve karakteristikleri"
   }
  ],
  "sum": [
   [
    "Yağın 4 görevi",
    [
     "**Yağlama**: metal yüzeyler arasında film oluşturur, sürtünmeyi ve aşınmayı azaltır.",
     "**Soğutma**: parçalarda oluşan ısıyı alır.",
     "**Temizleme**: talaş, toz ve kumu taşır; bunlar **yağ filtresinde** toplanır. Filtrenin tutamadığı çok küçük parçalar laboratuvarda **SOAP** (spektrometrik yağ analizi) ile bulunur.",
     "**Korozyon önleme**: metal yüzeyleri nem ve oksijenden korur."
    ]
   ],
   [
    "Uygun yağı seçmek",
    [
     "Üç ana etken: **dönüş hızı**, **yatak-şaft aralığı**, **yük**. Ortam ve çalışma sıcaklığı da etkiler.",
     "Yüksek devir → aralık az → **ince** yağ. Düşük devir → aralık fazla → **kalın** (yüksek viskoziteli) yağ."
    ]
   ],
   [
    "Mineral ve sentetik yağ",
    [
     "**Mineral yağ**: petrolden elde edilir, ucuz, ortalama performans. Sadece **pistonlu motorlarda** kullanılır.",
     "**Sentetik yağ**: laboratuvarda üretilir, pahalı ama daha dayanıklı, daha uzun ömürlü. **Jet motorlarında** kullanılır.",
     "Sentetik tipler: **Tip 1** eski gaz türbinli motorlar · **Tip 2** modern gaz türbinli motorlar · **Tip 3** özel uçaklar (Concorde).",
     "Artısı: daha iyi viskozite, ısıl kararlılık, basınca direnç. Eksisi: pahalı, cilde zararlı, **farklı marka yağlar karıştırılamaz**.",
     "Yarı sentetik: %70–80 mineral + %20–30 sentetik."
    ]
   ],
   [
    "Yağın ana karakteristikleri (Tip 2 değerleri)",
    [
     "**Viskozite**: akışkanın akmaya karşı iç direnci. Sıcaklık düşünce viskozite artar, sıcaklık artınca azalır. Birimi **centistoke (cs)**.",
     "**Akma noktası**: yağın kalınlaşıp akışının durduğu sıcaklık · **≈ –57 °C**",
     "**Parlama noktası**: yağ buharının alev alacağı sıcaklık; ne kadar yüksekse yangın riski o kadar az · **250 °C üstü**",
     "**Oksidasyon direnci**: yağın oksijenle tepkimeye direnci · **≈ 220 °C**",
     "**Isıl kararlılık**: yüksek sıcaklıkta bozulmaya direnç · **≈ 340 °C**",
     "**Basınç direnci**: yağ filmi yükü taşır, eş çalışan yüzeylerin temasını önler."
    ]
   ],
   [
    "Viskozite sınıfları",
    [
     "**SAE**: 10W40 → **W** (winter) soğuktaki viskozite, ikinci sayı sıcaktaki viskozite. İkinci sayı büyüdükçe yağ sıcakken daha kalındır.",
     "**API**: ilk harf S benzinli, C dizel; ikinci harf performans (SA…SJ, CA…CF).",
     "**ACEA**: A benzinli, B dizel otomobil, C dizel kamyon; rakam performans (1 ekonomi, 2 genel, 3 yüksek)."
    ]
   ]
  ],
  "memo": "yağla · soğut · temizle · koru · mineral = pistonlu, sentetik = jet · Tip 2 = modern jet · –57 / 250 / 220 / 340 °C",
  "terms": [
   "friction|sürtünme",
   "wear|aşınma",
   "viscosity|viskozite",
   "mineral oil|mineral yağ",
   "synthetic oil|sentetik yağ",
   "flash point|parlama noktası",
   "pour point|akma noktası",
   "oxidation|oksidasyon",
   "thermal stability|ısıl kararlılık",
   "piston engine|pistonlu motor"
  ],
  "words": [
   0,
   10
  ]
 },
 '4-1': {
  "tasks": [
   "Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz",
   "Pazartesi A4 notuna 10 dk göz at"
  ],
  "lesson": true
 },
 '4-2': {
  "tasks": [
   "Oku: USA Yangın Koruma Sistemleri s. 3–18 (sıcaklık ve duman algılama)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 20–22 sorularını çöz (cevaplar s. 45)"
  ],
  "read": [
   {
    "b": "uy",
    "f": 3,
    "t": 18,
    "title": "Yangın algılama: dedektörler, yerleri, duman dedektörleri, kargo sınıfları"
   },
   {
    "b": "uy",
    "f": 19,
    "t": 22,
    "skim": true,
    "title": "Uygulama ve 1. bölüm soruları"
   }
  ],
  "sum": [
   [
    "Yangın koruma sistemi (ATA 26)",
    [
     "İki ana kısım: **yangın algılama** ve **yangın söndürme**. Motor, APU, kompartımanlar, tuvalet, tekerlek kabini ve pnömatik borularda çalışır.",
     "Aşırı sıcaklık **sıcaklık dedektörüyle**, duman **duman dedektörüyle** algılanır.",
     "Algılama sistemi: **dedektör**, **kontrol paneli**, **alarm ünitesi**."
    ]
   ],
   [
    "Sıcaklık dedektörleri",
    [
     "**Yarı iletken (semiconductor loop)**: paslanmaz çelik tüpte seramik + iletken. **NTC**: sıcaklık artınca **direnç düşer**. Normalde ~1 MΩ, alarmda **500 Ω altı**. Fenwal, Graviner (tek iletken), Kidde (iki iletken).",
     "Kablo **3,2 mm**'den fazla eğilmemeli, **25,4 mm**'den küçük yarıçaplı dirsek olmamalı; gövdeye değerse yanlış alarm.",
     "**Gaz basınçlı (pneumatic loop)**: ısınınca tüpteki gaz basıncı artar, röle kapanır. **Monitor switch** basınç düşerse (delinme) arıza verir; **alarm switch** ısıda kapanır."
    ]
   ],
   [
    "Dedektörlerin yerleri",
    [
     "**Motor**: fan kasası + çekirdek (HP türbin kasası). **Çift algılayıcı (dual loop)** zorunlu; ikisi de alarm verirse **VE (AND) kapısı** genel alarm.",
     "Motor: aşırı sıcaklık **amber** lamba · yangın **kırmızı** lamba + **siren**. Yangın kolu ve FIRE düğmesi kokpitte; bilgi **ECAM/EICAS**'ta.",
     "**APU**: yangında APU **otomatik kapanır**. **Yer kumanda paneli** sağ ana iniş takımı yuvasında: lamba, korna, yangın kolu, söndürme şalteri.",
     "**Ana iniş takımı yuvası**: çift algılayıcı yok; nikel tel **204 °C (400 °F)**'de alarm. Kanat/gövde aşırı sıcaklık **155 °C** veya **125 °C**.",
     "**Pnömatik borular**: spot (bi-metal) ve yarı iletken sensörler; sızıntıyı sıcaklıktan anlar."
    ]
   ],
   [
    "Duman dedektörleri ve kargo",
    [
     "Yerleri: **kargo**, **tuvalet**, **aviyonik** bölüm.",
     "**Optik**: ışık kaynağı + **foto direnç**. Duman ışığı kırar, foto dirence ışık düşer, direnç azalır → alarm. Test lambası ile denenir.",
     "**İyonizasyon**: **Americium 241** (radyoaktif) içerir; **kesinlikle açılmaz**, üreticiye gönderilir. Referans ve ölçüm odası karşılaştırılır.",
     "Kargo sınıfları: **A** dolaplar (algılama yok) · **B** girilebilir, algılama var, söndürme elle · **C** girilemez, algılama **ve otomatik söndürme** · **D** küçük, ikisi de yok (yangın oksijensiz söner) · **E** büyük kargo uçağı, algılama var, söndürme yok.",
     "**Tuvalette** duman dedektörü **zorunlu**; kapı üstünde sesli ve ışıklı uyarı."
    ]
   ]
  ],
  "memo": "Yarı iletken: ısı ↑ direnç ↓ · motor = dual loop + AND kapısı · amber = aşırı sıcak, kırmızı + siren = yangın · iyonizasyon dedektörü açılmaz · kargo C = algılama + otomatik söndürme",
  "terms": [
   "fire detection|yangın algılama",
   "loop|algılama hattı (loop)",
   "semiconductor|yarı iletken",
   "resistance|direnç",
   "dual loop|çift algılama hattı",
   "fire handle|yangın kolu",
   "aural warning|sesli uyarı",
   "photo resistor|foto direnç",
   "ionization|iyonizasyon",
   "cargo compartment|kargo bölmesi",
   "false alarm|yanlış alarm"
  ],
  "words": [
   4,
   5,
   8
  ]
 },
 '4-3': {
  "tasks": [
   "İngilizce kitap: Module Three – Safety and Warning (s. 122–126), alıştırma 25–30",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 122,
    "t": 126,
    "title": "SAFETY AND WARNING: fire protection, aural warnings, TCAS, wind shear"
   }
  ],
  "sum": [
   [
    "Fire protection (s. 123)",
    [
     "Fire is one of the **most significant threats** to an aircraft. A **fire zone** is built with high **fire resistance**.",
     "**Fixed** = permanently installed (opposite: **portable**, e.g. hand-held Halon or water extinguisher).",
     "A full system = **fire detection** + **fire extinguishing**.",
     "Fixed systems: **engines and APU**, **cargo and baggage compartments**, **lavatories**, **electronic bays**, **wheel wells**, **bleed air ducts**.",
     "Detectors: **overheat**, **rate-of-temperature-rise**, **flame**, **smoke**, and **crew observation**."
    ]
   ],
   [
    "Aural warnings (s. 124)",
    [
     "**Intermittent horn**: takeoff configuration wrong (speed brakes not down, flaps not in takeoff range) or pressurization.",
     "**Clacker**: **Mach / airspeed** limit exceeded.",
     "**Landing gear** warning: gear not **down and locked** while throttle is at idle.",
     "**Continuous bell**: **fire warning** or overheat. Silence it with the **bell cutout switch**.",
     "**High chime**: communication, captain's call button."
    ]
   ],
   [
    "TCAS and wind shear (s. 125–126)",
    [
     "**TCAS** = traffic collision avoidance system; reduces the risk of **mid-air collisions**.",
     "**TA** = traffic advisory · **RA** = resolution advisory (vertical escape manoeuvre). No protection against aircraft **without a working transponder**.",
     "**Wind shear**: sudden change of wind **speed or direction** over a short distance. Sources: fronts, **thunderstorms**, temperature inversions, surface obstructions."
    ]
   ],
   [
    "Okurken dikkat: although, however",
    [
     "**Although** the compass is reliable in level flight, it gives confusing signals in turns. → **although** + cümle",
     "TCAS reduces collision risk. **However**, it gives no protection against aircraft without a transponder. → **however** cümle başında, virgülle",
     "Kendi cümlen: **Although** Halon is very effective, it damages the ozone layer."
    ]
   ]
  ],
  "memo": "fixed = permanent · detection + extinguishing · continuous bell = fire · clacker = overspeed · TA / RA · TCAS needs a transponder",
  "terms": [
   "threat|tehdit",
   "fire zone|yangın bölgesi",
   "permanently installed|kalıcı olarak takılı",
   "extinguish|söndürmek",
   "wheel well|tekerlek yuvası",
   "intermittent|aralıklı",
   "continuous|sürekli",
   "cutout switch|susturma şalteri",
   "collision|çarpışma",
   "wind shear|rüzgâr kesmesi"
  ],
  "build": true
 },
 '4-5': {
  "tasks": [
   "Oku: GTMSA Yağlama Sistemi s. 15–30 (sistem ve parçalar)",
   "s. 37 ölçme sorularını çöz (cevaplar s. 39)",
   "Oku: USA Yangın Koruma s. 23–39 (söndürme maddeleri, yangın küresi, motor, APU, kargo, lavabo, portatif)",
   "Yangın s. 41–44 sorularını çöz (cevaplar s. 45)",
   "A4 özetini kendi el yazınla deftere geçir",
   "Haftanın kelimeleriyle 5 cümle yaz ve Claude'a gönder"
  ],
  "read": [
   {
    "b": "gy",
    "f": 15,
    "t": 30,
    "title": "Yağlama sistemi: ıslak/kuru karter, alt sistemler, parçalar"
   },
   {
    "b": "gy",
    "f": 31,
    "t": 39,
    "title": "Bakım uygulaması, ölçme-değerlendirme ve cevap anahtarı",
    "skim": true
   },
   {
    "b": "uy",
    "f": 23,
    "t": 39,
    "title": "Yangın söndürme: tipler, maddeler, yangın küresi ve sistemler"
   },
   {
    "b": "uy",
    "f": 40,
    "t": 45,
    "skim": true,
    "title": "Uygulama, sorular, modül değerlendirme ve cevaplar"
   }
  ],
  "sum": [
   [
    "GTMSA · Islak ve kuru karter",
    [
     "**Islak karter (wet sump)**: yağ motorun altındaki karterde durur. Genelde **pistonlu** motorlarda.",
     "**Kuru karter (dry sump)**: yağ **ayrı bir tankta** durur. Büyük gaz türbinli motorlarda.",
     "Ortak parçalar: dişli pompa, boşaltma pompası, **basınç tahliye valfi**, filtre ve strainer, yağ soğutucusu, parça dedektörü, sıcaklık ve basınç göstergeleri.",
     "Basınç tahliye valfi yüksek devirde basıncı sabit tutar. **Strainer** büyük, **filtre** küçük parçaları tutar. Kokpitte basınç **psi**, sıcaklık **°C** gösterilir."
    ]
   ],
   [
    "GTMSA · Gaz türbinli motorda yağlama",
    [
     "Prensip: **kapalı devre ve kuru sump**.",
     "4 alt sistem: **basınç (rezervuar)** · **scavenge (dönüş)** · **vent** · **indikasyon**.",
     "Basınç: tank → basınç pompası → basınç filtresi → yatak ve dişli kutusundaki **yağ nozulları**.",
     "Yataklarda **oil seal + air seal** birlikte kullanılır; hava basıncı yağın sump dışına kaçmasını önler.",
     "**Scavenge**: kullanılan yağı tanka geri pompalar; her kuru sump sisteminde olmak zorunda. Yağ soğutucusu bu hattadır.",
     "**Vent**: devredeki havayı atmosfere atar. **De-oiler** santrifüj ayırıcıdır, havadaki yağı ayırıp geri gönderir.",
     "**İndikasyon**: low oil pressure switch, filter clogging switch, yağ miktarı, basıncı ve sıcaklığı sensörleri."
    ]
   ],
   [
    "GTMSA · Parçalar",
    [
     "**Yağ tankı**: genelde fan kasası üzerinde. Sifon önleyici motor durunca akışı keser; **de-aerator** dönen yağdaki havayı ayırır; tank basınç valfi köpüklenmeyi önler.",
     "**Yağ pompası** ve **geri dönüş pompası**: aksesuar dişli kutusunda. Tipleri: dişli, geratör, kanatçıklı (vane).",
     "**Yağ filtresi**: kâğıt, keçe veya tel elemanlı. Biriken parçalar analize gider ve motorun durumunu gösterir.",
     "**Oil cooler**: geri dönüş hattında, tanka dönen yağı soğutur. Hava ile soğutmalı (turboprop, APU) veya **yakıtla** soğutmalı (yakıt ısınır, yağ soğur).",
     "**Magnetic chip detector**: dönüş hattında metal parçaları mıknatısla toplar; aletsiz, **elle** sökülür."
    ]
   ],
   [
    "GTMSA · Bakımda dikkat",
    [
     "Motor çalıştırılmaz, **FADEC enerjilendirilmez**; motorun önüne \"Motoru çalıştırmayınız\" levhası konur.",
     "Yağ sarfiyatı artarsa veya basınç düşerse dış kısımlarda kaçak kontrolü yapılır.",
     "Yağ pompasının **tamiri yoktur**: şüphelenirsen değiştir. Yeni contaları yağlayarak tak, gerekli torkta sık.",
     "Filtre bakımı **100 saatte** bir; filtre **15 mikrona** kadar tozu tutar. Yağı beyaz kâğıda dök, talaş varsa analize gönder.",
     "Tank kapağında **yakıt kokusu** varsa oil cooler kaçırıyordur."
    ]
   ],
   [
    "USA · Yangın tipleri ve söndürücüler",
    [
     "Yanma için üçü gerekir: **yanıcı madde, oksijen, ısı**. Biri yoksa yanma olmaz.",
     "**A**: ağaç, kâğıt, giysi (kabin, tuvalet, kokpit) · **B**: benzin, yağ (motor, APU) · **C**: gazlar · **D**: alüminyum, magnezyum gibi **metaller**.",
     "**Su**: A tipi; elektriğe zarar verir. **Halon**: B ve C; az miktarla söndürür, elektriğe zarar vermez, iz bırakmaz ama **ozon** nedeniyle 1994'ten sonra yasak (uçakta özel izinle).",
     "**Halon 1301 (BTM)**: −60 °C, **otomatik** sistemlerde. **Halon 1211 (BCF)**: **portatif** söndürücülerde, **4 m**'den uygulanır.",
     "**CO₂**: hangar ve atölyede, elektrik yangını; kapalı yerde boğar. **Kuru kimyasal toz**: bütün tipler, kargo; görüşü azaltır."
    ]
   ],
   [
    "USA · Yangın küresi (bottle)",
    [
     "Parçalar: **küre**, **kontrol ünitesi** (discharge head + **kartuş**), **sprey boru**, **elektrik devresi**.",
     "Paslanmaz çelik; içinde sıvı **Halon 1301** + **nitrojen** (600 psi). Kargo ~**20 kg**, motor ~**10 kg**, APU ~**5 kg**.",
     "Çalışma: elektrik → **squib** kıvılcım → **patlayıcı toz** (~400 mg) → **kırılgan disk** parçalanır → gaz **filtre**den (disk parçalarını tutar) geçip sprey boruya.",
     "Kartuş ömrü en fazla **10 yıl**, uçakta en fazla **6 yıl**. **Çıplak elle dokunma** (statik elektrik). Basınç **%50** altına düşerse uyarı.",
     "Aşırı ısıda **thermal fuse** ile gaz dışarı atılır, gövdedeki **kırmızı disk** çıkar. **Sarı disk**: normal boşaltım (sprey boru tıkalıysa dışarı). Test için **SQUIB TEST** paneli."
    ]
   ],
   [
    "USA · Sistemler",
    [
     "**Motor**: **iki küre**, biri diğerinin yedeği; 800 psi (70 °F). Yangın kolu çekilince **yakıt, pnömatik, hidrolik kesme valfleri** kapanır, jeneratör devreden çıkar; kol çevrilince **28 V DC** fişeği patlatır. Sönmezse **30 sn** sonra ikinci küre.",
     "**APU**: tek küre, kokpitten, **yer panelinden** ya da **otomatik**. Basınç düşük olunca **BOTTLE DISCHARGED** lambası (250 psi altı).",
     "**Kargo**: CARGO SMOKE panelinden DISCH; havalandırma kapanır. 20 kg küre **180 sn**'de boşalır.",
     "**Lavabo** (çöp kutusu): **elektrik bağlantısı yok**; **80 °C**'de uç erir, gaz boşalır.",
     "**Portatif** (Halon 1211): basınç **100 psi**, ibre **yeşilde** olmalı. Pimi çek, **4 m**'den, rüzgârı arkana al, **alevin dibine** sık; **6 sn**'de boşalır."
    ]
   ]
  ],
  "memo": "GTMSA: ıslak karter = pistonlu, kuru karter = jet · basınç-scavenge-vent-indikasyon · filtre 100 saat, 15 mikron · yakıt kokusu = oil cooler kaçağı  |  USA: A katı, B sıvı, C gaz, D metal · 1301 otomatik, 1211 portatif · squib → toz → disk → filtre → sprey · kartuş 10/6 yıl · kırmızı disk = aşırı ısı, sarı disk = normal boşaltma · lavabo 80 °C",
  "terms": [
   "wet sump|ıslak karter",
   "dry sump|kuru karter",
   "pressure relief valve|basınç tahliye valfi",
   "strainer|süzgeç",
   "oil cooler|yağ soğutucusu",
   "de-oiler|yağ ayırıcı",
   "de-aerator|hava ayırıcı",
   "vent|havalandırma",
   "seal|sızdırmazlık elemanı",
   "accessory gearbox|aksesuar dişli kutusu",
   "extinguishing agent|söndürme maddesi",
   "bottle|yangın küresi (tüp)",
   "discharge head|boşaltma kafası",
   "cartridge|kartuş",
   "frangible disc|kırılgan disk",
   "thermal fuse|ısıl sigorta",
   "spray nozzle|püskürtme memesi",
   "portable extinguisher|portatif söndürücü"
  ],
  "words": [
   1,
   2,
   11,
   3,
   6,
   7,
   9
  ]
 },
 '4-6': {
  "tasks": [
   "Kelime quizi: bu haftanın 10 kelimesi",
   "Dil quizi: {L}",
   "A4 notlarını bir kez baştan oku. Öğleden sonra serbest"
  ],
  "quiz": true
 },
 '5-0': {
  "tasks": [
   "Oku: GTMSA Motor Yakıt Sistemi s. 3–25 ve 30–33 (FADEC)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 28 ve 36 sorularını çöz (cevaplar s. 38)"
  ],
  "read": [
   {
    "b": "gk",
    "f": 3,
    "t": 25,
    "title": "Yüksek basınç yakıt sistemi, FCU, nozullar, motor kumandaları"
   },
   {
    "b": "gk",
    "f": 30,
    "t": 33,
    "title": "FADEC: dijital motor kontrolü"
   },
   {
    "b": "gk",
    "f": 26,
    "t": 29,
    "title": "Uygulama ve ölçme-değerlendirme (s. 28 soruları)",
    "skim": true
   },
   {
    "b": "gk",
    "f": 34,
    "t": 38,
    "title": "FADEC uygulaması, sorular ve cevap anahtarı",
    "skim": true
   }
  ],
  "sum": [
   [
    "Yüksek basınç (motor) yakıt sistemi",
    [
     "Alçak basınç sisteminden gelen yakıtı **yanma odasına** gönderir. Parçaları motor üzerindedir. AMM'de **ATA 73**.",
     "Görevleri: yakıtın basıncını yükseltmek, ısıtmak, filtrelemek, ölçüp yanma odasına püskürtmek."
    ]
   ],
   [
    "Yakıtın yolu",
    [
     "LP kapama valfi → **~50 psi** ile LP pompa → çıkış **175 psi** → yağ soğutucu ve filtre → **HP pompa** (max devirde **~900 psi**) → FCU → manifold → **nozullar**.",
     "HP pompa yakıtı emerek çekemez; girişte basınç yoksa **kavitasyon** (buhar kabarcığı) olur, pompa hasar görür.",
     "Pompadaki relief valf **1200 psi**'da açılır, yakıtı HP pompa girişine geri gönderir.",
     "Fazla yakıt baypas hattıyla pompaya döner ve **IDG yağını** soğutur."
    ]
   ],
   [
    "Ana parçalar",
    [
     "**LP fuel shut-off valve** (fire shut-off valve): elektrik kumandalı; **engine master switch** veya **engine fire switch** kumanda eder.",
     "**LP pompa**: impeller tip, sürekli akış, düşük basınç. **HP pompa**: sabit hacimli; **dişli tip** (turbofanlarda en yaygın) veya **çok pistonlu** tip (2000 psi üstü).",
     "**Isı değiştiriciler**: motor yağ soğutucusu, servo yakıt ısıtıcısı, IDG yağ soğutucusu. Yakıt ısınınca filtrede **buzlanma** önlenir.",
     "**Filtre**: LP filtre kâğıt (atılır), HP filtre tel (temizlenir). Tıkanınca **bypass valfi** açılır.",
     "**Manifold**: yakıtı nozullara dağıtır. Kaçak yakıt **shroud** içinde toplanıp **drain mast**'a gider.",
     "**Nozul**: yakıtı **atomize** eder. Simplex (tek akışlı) ve **duplex** (primer + sekonder, flow divider valve); bir de hava püskürtmeli nozul."
    ]
   ],
   [
    "FCU (yakıt kontrol ünitesi)",
    [
     "Görevi: her çalışma durumunda gereken yakıtı **ölçülendirmek**.",
     "**Steady state**: idle, sabit hız. **Transient**: start, hızlanma, yavaşlama, shut-down.",
     "Bölümleri: **metering** (ölçme) · **computing** (hesaplama) · **governing** (güç kontrolü, flyweight governor) · **limiting** (motoru koruma: stall, aşırı sıcaklık, flame-out).",
     "Metering bölümünde: fuel metering valve, bypass valve, **HP shut-off valve**."
    ]
   ],
   [
    "Kumandalar ve göstergeler",
    [
     "Start: master switch ON → LP ve HP valfler açılır, ateşleme başlar.",
     "**Throttle** (fwd thrust lever): idle ile take-off arası; motoru durdurmak için kullanılmaz. Sürtünme freni kolu yerinde tutar.",
     "Reverse kolu: NORMAL · REVERSE IDLE · FULL REVERSE. Lever lock iki kolun aynı anda kullanılmasını engeller.",
     "**Fuel flow** (kg/saat) anlık akışı, **fuel used** (kg) son start'tan beri yakılanı gösterir."
    ]
   ],
   [
    "FADEC",
    [
     "**Full Authority Digital Engine Control**: motoru tamamen yöneten bilgisayar.",
     "Parçaları: **ECU / EEC** (beyin) · **FMU** (yakıt ölçme ünitesi) · sensörler · alt sistemler.",
     "ECU'da birbirinden bağımsız **2 kanal**: Channel A ve Channel B. Gücünü **PMA** (sabit mıknatıslı alternatör) de sağlar.",
     "Arızaları **CMCS**'e gönderir. Bilgiler Airbus'ta **ECAM**, Boeing'de **EICAS** ekranında görünür."
    ]
   ]
  ],
  "memo": "50 → 175 → 900 psi · relief 1200 psi · ATA 73 · FCU: metering, computing, governing, limiting · FADEC = ECU + FMU, 2 kanal",
  "terms": [
   "low / high pressure (LP / HP)|alçak / yüksek basınç",
   "shut-off valve|kapama valfi",
   "cavitation|kavitasyon",
   "fuel control unit (FCU)|yakıt kontrol ünitesi",
   "metering|ölçülendirme",
   "atomize|zerrelere ayırmak",
   "manifold|dağıtım borusu",
   "shroud|koruyucu kılıf",
   "throttle|gaz kolu",
   "fuel flow|yakıt akışı",
   "engine control unit (ECU)|motor kontrol ünitesi"
  ],
  "words": [
   0,
   1,
   2,
   3
  ]
 },
 '5-1': {
  "tasks": [
   "Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz",
   "Pazartesi A4 notuna 10 dk göz at"
  ],
  "lesson": true
 },
 '5-3': {
  "tasks": [
   "İngilizce kitap: Module One – Aircraft Engines (s. 96–101), alıştırma 18–30",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 96,
    "t": 101,
    "title": "Gas turbine components, turbojet, turboprop, turbofan, turboshaft, mühendis röportajı"
   }
  ],
  "sum": [
   [
    "Gaz türbinli motorun 5 parçası",
    [
     "**Inlet**: havayı motora çeker. İyi tasarım = düşük yakıtla yüksek thrust.",
     "**Compressor**: havanın basıncını artırıp yanma odasına verir; **bleed air** kaynağıdır. İki tip: **axial flow** ve **centrifugal flow**.",
     "**Combustion chamber**: kompresör ile türbin arasında; yakıt-hava karışımını yakar. Örnekte **20 fuel nozzle** ve **2 igniter plug** var.",
     "**Turbine**: gazın kinetik enerjisini mekanik enerjiye çevirir; **shaft** ile kompresörü döndürür. Parçaları: inlet guide vanes + turbine blades.",
     "**Exhaust nozzle**: kalan enerjiyi hıza çevirir → **thrust**."
    ]
   ],
   [
    "4 jet motoru tipi",
    [
     "**Turbojet**: ilk gaz türbinli motor. Çok fakir karışım: **50 parça hava, 1 parça yakıt**. ✓ basit, hızlı, hızlı tırmanır ✗ gürültülü, çok yakıt yakar, düşük hızda verimsiz.",
     "**Turboprop**: türbin + şaft + **redüksiyon dişli kutusu** pervaneyi döndürür. ✓ yakıt tasarruflu, hafif, kısa mesafe ✗ yüksek hızda verimsiz, dişli sistemi ağır. Örnek: **Hürkuş**.",
     "**Turbofan**: önde büyük **fan**; hava ikiye ayrılır, **bypass air** motorun çevresinden geçip ekstra thrust verir. Ticari jetlerin çoğu.",
     "**Turboshaft**: gücü thrust için değil **şaftı döndürmek** için kullanır. **Helikopterlerde**."
    ]
   ]
  ],
  "memo": "inlet → compressor → combustion chamber → turbine → nozzle · turbojet 50:1 · turboprop = gearbox + pervane · turbofan = bypass · turboshaft = helikopter",
  "terms": [
   "axial flow|eksenel akış",
   "centrifugal flow|merkezkaç akış",
   "blade|kanatçık, pala",
   "stationary|sabit, dönmeyen",
   "shaft|şaft, mil",
   "inlet guide vane|giriş yönlendirme kanatçığı",
   "lean|fakir (az yakıtlı) karışım",
   "reduction gearbox|redüksiyon dişli kutusu",
   "propeller|pervane",
   "fan|fan",
   "bypass air|baypas havası",
   "rotor blade|rotor palası"
  ],
  "build": true
 },
 '5-5': {
  "tasks": [
   "Oku: GTMSA Hava Sistemi s. 3–22 (hava dağıtımı, buz ve yağmur koruma)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 9–10 ve 21–22 sorularını çöz (cevaplar s. 37)",
   "Haftanın kelimeleriyle 5 cümle yaz ve Claude'a gönder"
  ],
  "read": [
   {
    "b": "gh",
    "f": 3,
    "t": 22,
    "title": "Motor hava dağıtımı ve buz/yağmur koruma sistemi"
   },
   {
    "b": "gh",
    "f": 23,
    "t": 38,
    "title": "İç hava sistemi, sızdırmazlık, modül değerlendirme ve cevaplar",
    "skim": true
   }
  ],
  "sum": [
   [
    "Motordaki 3 hava akışı",
    [
     "**Birinci (primary) akış**: fandan çıkıp motorun içinden (core) geçerek yanma odasına giden hava.",
     "**İkinci (bypass / secondary) akış**: fandan sonra core'a girmeyen hava; fan kanalından geçer, mixing duct'ta birinci hava ile karışır.",
     "**Parazit akış**: soğutma, sump basınçlandırma, buzlanma önleme ve **uçak sistemleri** (pnömatik, klima) için alınan hava."
    ]
   ],
   [
    "Bleed havası",
    [
     "**Bleed** havası kompresörün alçak (**LP**) veya yüksek (**HP**) kademesinden alınır.",
     "Motor düşük devirdeyken LP kademe basıncı yetmez, **high stage valve** açılır ve HP kademeden hava alınır.",
     "**Check valve** havanın geri akmasını önler. **PRSOV** (basınç regülatörü ve kapama valfi) basıncı **45 psi** civarında tutar.",
     "**Precooler** fan havası ile bleed havasını **199–227 °C**'ye soğutur. Çıkış **254 °C**'yi geçerse overheat switch valfi kapatır, kokpitte amber **BLEED TRIP OFF** ışığı yanar.",
     "Pnömatik hava nereye gider: klima, kabin basınçlandırma, kanat (slat) ve motor kaportası buz önleme, su sistemi, hidrolik depo, **motor çalıştırma**."
    ]
   ],
   [
    "Buz ve yağmur koruma",
    [
     "**Sıcak hava (pnömatik)** ile ısıtılanlar: kanat önündeki slat'lar ve motor giriş kaportası (inlet cowl).",
     "**Elektrikle** ısıtılanlar: kokpit camları, probe'lar (pitot vb.), alpha vane'ler, su tahliye boruları (drain).",
     "Kanat buz önleme: kalkışta gaz kolları ileri itilince valfler **otomatik kapanır**. Mavi ışık **parlak** = valf hareket ediyor, **sönük** = valf açık.",
     "**Motor kaporta (TAI) valfi**: fan kasası üzerinde kelebek valf; elektrikle kumanda edilir, havayla çalışır, **yay ile kapalı** tutulur. Kumanda **28 V DC**, basınç anahtarı **65 psi**'da kapanır.",
     "Cam ısıtma: E/E bölmesinde **4 kontrol ünitesi**; test anahtarı OVHT TEST / PWR TEST. Yeşil ON = ısıtma çalışıyor, amber = aşırı ısınma.",
     "Probe ısıtma: ısıtıcılara **115 V AC**, ışıklara **28 V DC**. Drain ısıtma otomatik çalışır."
    ]
   ],
   [
    "Göz at: iç hava sistemi (s. 23–34)",
    [
     "Görevleri: **sızdırmazlık** (yatakların air/oil seal'larına LP hava), **basınç dengeleme** (yataklardaki eksenel yük), **iç soğutma** (HPC arka kademe havası HP türbin kanatlarını soğutur).",
     "**Labyrinth seal** dönen ve sabit parça arasında hava ile yağı ayırır."
    ]
   ]
  ],
  "memo": "primary · bypass · parazit · PRSOV 45 psi · precooler 199–227 °C, 254 °C'de BLEED TRIP OFF · TAI 28 V DC · probe 115 V AC",
  "terms": [
   "primary airflow|birinci hava akışı",
   "bypass air|baypas havası",
   "high stage valve|yüksek kademe valfi",
   "check valve|çek valf, geri akış önleyici",
   "pressure regulating and shut-off valve (PRSOV)|basınç regülatörü ve kapama valfi",
   "precooler|ön soğutucu",
   "overheat|aşırı ısınma",
   "anti-ice|buzlanma önleme",
   "inlet cowl|motor giriş kaportası",
   "probe|sonda, prob",
   "labyrinth seal|labirent sızdırmazlık"
  ],
  "words": [
   4,
   5,
   6
  ]
 },
 '5-6': {
  "tasks": [
   "Kelime quizi: bu haftanın 10 kelimesi",
   "Dil quizi: {L}",
   "A4 notlarını bir kez baştan oku. Öğleden sonra serbest"
  ],
  "quiz": true
 },
 '6-3': {
  "tasks": [
   "İngilizce kitap: Module Five – Electrical and Electronic Terms (s. 60–69), alıştırma 1–25",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 60,
    "t": 69,
    "title": "Module Five – elektrik, AC/DC, iletken-yalıtkan, devreler"
   }
  ],
  "sum": [
   [
    "Electricity nedir?",
    [
     "Her madde **atom**lardan oluşur. Çekirdek (nucleus) = **proton** (+) + **neutron** (yüksüz); çevresinde **electron** (–) döner.",
     "Elektronların bir atomdan diğerine hareketi **electric current** oluşturur. Akımın geçtiği yol **circuit**.",
     "Mucitler: Franklin (yıldırım = statik elektrik) · Volta (ilk pil) · Faraday (elektrik motoru) · Edison (ampul, ilk santral) · Tesla (AC motor)."
    ]
   ],
   [
    "AC ve DC",
    [
     "**DC (direct current)**: akım **tek yönde** akar. Pil, güneş paneli, termokupl üretir. Uçak, araba, pil şarjı.",
     "**AC (alternating current)**: akımın yönü sürekli **ileri-geri** değişir. Santrallerde üretilir; **uzak mesafeye az kayıpla** taşınır, evlerde kullanılır."
    ]
   ],
   [
    "Malzemeler",
    [
     "**Conductor** (iletken): akımı geçirir: bakır, demir, gümüş, altın.",
     "**Insulator** (yalıtkan): geçirmez: cam, kâğıt, kauçuk, plastik.",
     "**Semi-conductor** (yarı iletken): az geçirir: silisyum, germanyum."
    ]
   ],
   [
    "Devre parçaları ve türleri",
    [
     "**power source** (pil, jeneratör) · **protection device** (fuse, circuit breaker) · **control device** (switch, relay) · **load** (lamba, motor) · **conductor** (kablo).",
     "**Open circuit**: dönüş yolu yok, lamba yanmaz. **Closed circuit**: tamamlanmış, lamba yanar. **Short circuit**: direnç sıfır, yük yok; sigorta atar.",
     "**Series**: tek yol; bir lamba bozulursa **hepsi söner**. **Parallel**: birden çok yol; biri bozulsa **diğerleri yanmaya devam eder**."
    ]
   ]
  ],
  "memo": "proton + · electron – · DC tek yön, AC ileri-geri · conductor / insulator / semi-conductor · series tek yol, parallel çok yol",
  "terms": [
   "electric current|elektrik akımı",
   "circuit|devre",
   "charge|yük",
   "direct current (DC)|doğru akım",
   "alternating current (AC)|alternatif akım",
   "conductor|iletken",
   "insulator|yalıtkan",
   "semi-conductor|yarı iletken",
   "circuit breaker|devre kesici",
   "fuse|sigorta",
   "switch|anahtar",
   "load|yük (tüketici)",
   "short circuit|kısa devre",
   "series / parallel|seri / paralel"
  ],
  "build": true
 },
 '8-0': {
  "tasks": [
   "Oku: USA Pnömatik Sistemler s. 3–10 (hava kaynakları ve pnömatik valfler)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 12 sorularını çöz (cevaplar s. 48)"
  ],
  "read": [
   {
    "b": "up",
    "f": 3,
    "t": 10,
    "title": "Motor, APU, yer ünitesi, depolar ve bleed valfleri"
   },
   {
    "b": "up",
    "f": 11,
    "t": 12,
    "title": "Uygulama ve sorular",
    "skim": true
   }
  ],
  "sum": [
   [
    "Basınçlı hava kaynakları",
    [
     "Pnömatik havanın 3 kaynağı: **motor kompresörü (bleed air)** · **APU** · **yer ünitesi (ground cart)**.",
     "Motordan hava kompresörün iki kademesinden alınır: **düşük basınç (ara kademe)** ve **yüksek basınç (high stage)**.",
     "Yer ünitesi en fazla **60 psi** ve **232 °C (450 °F)** hava verir. Bağlarken B737'de **pack switch'ler OFF** olmalı."
    ]
   ],
   [
    "Bleed hattındaki valfler",
    [
     "**High stage valve**: yayla kapalı tutulur; pnömatik olarak kumanda edilir ve çalışır. Ara kademe basıncı yetmezse açılır.",
     "**Check valve**: iki yarım daire kelebekli; havanın yüksek basınç tarafından alçak basınç portuna **geri akmasını** önler.",
     "**PRSOV** (pressure regulating & shutoff valve): **elektrikle kumanda, pnömatikle çalışır**; çıkışı yaklaşık **45 psi**'a ayarlar.",
     "Basınç **180 psi**'ı geçerse overpressure switch → **BLEED TRIP OFF** lambası. Reference regulator **24 psi**, relief **28 psi**."
    ]
   ],
   [
    "Precooler ve izolasyon valfi",
    [
     "**Precooler**: sıcak bleed havasını **fan havası** ile soğutur. Precooler control valve **normalde açık**, tamamen pnömatik.",
     "Sıcaklık **254 °C**'yi geçerse **BLEED TRIP OFF** yanar ve bleed valf kapanır.",
     "**Isolation (crossfeed) valve**: sol ve sağ pnömatik hattı ayırır veya birleştirir; **115 V AC motorlu**."
    ]
   ],
   [
    "Kokpit paneli",
    [
     "3 bleed switch (motor 1, motor 2, APU) · **DUAL BLEED** lambası (APU ve motor bleed aynı anda açık) · **çift ibreli basınç göstergesi** · **WING/BODY OVERHEAT** lambası."
    ]
   ]
  ],
  "memo": "motor / APU / ground cart · PRSOV = elektrikle kumanda, pnömatikle çalışır, 45 psi · 180 psi veya 254 °C → BLEED TRIP OFF · isolation valve 115 V AC",
  "terms": [
   "bleed air|motordan alınan basınçlı hava",
   "ground cart|yer hava ünitesi",
   "high stage valve|yüksek kademe valfi",
   "check valve|çek valf, tek yönlü valf",
   "pressure regulating and shutoff valve|basınç ayar ve kesme valfi",
   "overpressure|aşırı basınç",
   "precooler|ön soğutucu",
   "isolation valve|ayırma valfi",
   "spring-loaded closed|yayla kapalı tutulan",
   "duct|kanal"
  ],
  "words": [
   0,
   1,
   2
  ]
 },
 '8-1': {
  "tasks": [
   "Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz",
   "Pazartesi A4 notuna 10 dk göz at"
  ],
  "lesson": true
 },
 '8-2': {
  "tasks": [
   "Oku: USA Pnömatik s. 13–25 (klima: pack, ACM, su ayırıcı)",
   "Göz at: s. 26–33 (dağıtım, kontrol, ısıtma ve sorular)",
   "A4 özetini kendi el yazınla deftere geçir"
  ],
  "read": [
   {
    "b": "up",
    "f": 13,
    "t": 25,
    "title": "Klima: pack, ACM, ısı eşanjörleri, su ayırıcı"
   },
   {
    "b": "up",
    "f": 26,
    "t": 33,
    "title": "Dağıtım, akış ve sıcaklık kontrolü, ısıtma, sorular",
    "skim": true
   }
  ],
  "sum": [
   [
    "Klima: pack ve soğutma yolu",
    [
     "Bleed hava → **flow control & shutoff valve** → **primary heat exchanger** (ram hava ile) → **ACM kompresörü** → **secondary heat exchanger** → **reheater** → **condenser** → **water extractor** → **ACM türbini** (genleşir, çok soğur).",
     "**ACM** (air cycle machine) yaklaşık **35.000 rpm** döner; yağ seviyesi için **sight gage**, metal parçacık için **magnetic plug** var.",
     "**Pack temperature control valve** (115 V AC): sıcak bleed havasını **ACM türbin çıkışına** verir → hem buzlanmayı önler hem pack çıkış sıcaklığını ayarlar."
    ]
   ],
   [
    "Su ayırma ve dağıtım",
    [
     "**HPWS** (yüksek basınç su ayırma): reheater + condenser + water extractor. Water extractor **santrifüj** çalışır; ayrılan su **ram hava kanalına** püskürtülür.",
     "**Mix manifold**: sağ pack'in tamamı + sol pack'in **%81**'i. Sol pack'in **%19**'u kokpite gider.",
     "Akış: normal **55 lb/min** · high **105** · yerde APU ile **131**.",
     "Overheat switch'ler: kompresör çıkışı **199 °C** · türbin girişi **99 °C** · pack çıkışı **121 °C**. Kargo bölümleri **pasif** ısıtılır."
    ]
   ]
  ],
  "memo": "ACM 35.000 rpm · su ayırıcı santrifüj · sağ pack + sol pack'in %81'i kabine, %19'u kokpite",
  "terms": [
   "air conditioning pack|klima paketi",
   "air cycle machine (ACM)|hava çevrim makinesi",
   "heat exchanger|ısı eşanjörü",
   "ram air|dinamik dış hava",
   "water extractor|su ayırıcı"
  ],
  "words": [
   4,
   5,
   6
  ]
 },
 '8-3': {
  "tasks": [
   "İngilizce kitap: Module Three – Aircraft Systems (s. 112–119), alıştırma 1–17",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 112,
    "t": 119,
    "title": "Module Three – aircraft systems, pneumatics, air conditioning, heating"
   }
  ],
  "sum": [
   [
    "Aircraft systems",
    [
     "Kitaptaki sistemler: **pneumatics** · **air conditioning** · **flight instruments** · **safety and warning** · **electrical power unit** · **aviation fuel** · **hydraulic** · **ice and rain protection** · **oxygen** · **aviation lights**."
    ]
   ],
   [
    "Pneumatics (s. 114–116)",
    [
     "**Pneumatics** = gaz veya basınçlı hava kullanan mühendislik dalı.",
     "Pnömatik havayı kullananlar: **engine starters**, **air conditioning packs**, **thermal anti-ice**, **hydraulic reservoirs**, **potable water**.",
     "Kaynaklar: **engine bleed air** · **APU load compressor** · **external ground source**.",
     "Bleed hava yaklaşık **250 °C**; **fan air** ile soğutulur. **Check valve**, havanın yüksek basınç portundan alçak basınç portuna gitmesini önler.",
     "Avantaj: hava sınırsız ve temiz, yanma tehlikesi yok, aşırı yüke karşı güvenli. Dezavantaj: basınç **6–7 bar** → büyük kuvvet yok, susturucu yoksa gürültü."
    ]
   ],
   [
    "Air conditioning ve heating (s. 116–119)",
    [
     "Kaynaklar: **air conditioning packs**, **ground conditioned air**, **recirculation system** → hepsi **mixing manifold**'da karışır.",
     "Kokpit havası **left pack** + mixing manifold'dan gelir; left pack çalışmıyorsa **right pack**'ten.",
     "Kabin havası saatte **20–30 kez** değişir; bunun **%50**'si filtreden geçerek tekrar kullanılır.",
     "Kargo bölümleri **pasif** ısıtılır: kabinden gelen hava kargo yan panellerinin dışından geçer."
    ]
   ]
  ],
  "memo": "bleed ≈ 250 °C, fan air ile soğur · mixing manifold · kokpit = left pack",
  "terms": [
   "compressed air|basınçlı hava",
   "bleed|hava almak",
   "intermediate stage|ara kademe",
   "mixing manifold|karışım odası",
   "recirculation|yeniden dolaşım",
   "ventilation|havalandırma",
   "moisture|nem",
   "outlet|çıkış ağzı",
   "distribution|dağıtım",
   "adjust|ayarlamak",
   "determine|belirlemek",
   "actuating cylinder|çalıştırma silindiri"
  ],
  "build": true
 },
 '8-5': {
  "tasks": [
   "Oku: USA Pnömatik Sistemler s. 34–42 (kabin basınçlandırma)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 45 sorularını çöz (cevaplar s. 49)",
   "Haftanın kelimeleriyle 5 cümle yaz ve Claude'a gönder"
  ],
  "read": [
   {
    "b": "up",
    "f": 34,
    "t": 42,
    "title": "Basınçlandırma kontrolleri, outflow valf, kontrol paneli, emniyet valfleri"
   },
   {
    "b": "up",
    "f": 43,
    "t": 45,
    "title": "Uygulama, kontrol listesi ve sorular",
    "skim": true
   }
  ],
  "sum": [
   [
    "Neden basınçlandırma?",
    [
     "**10.000 ft** üstünde oksijen yetersizliği başlar. Kabin irtifası yaklaşık **8.000 ft** civarında tutulur.",
     "Kabin irtifası **10.000 ft**: mürettebat oksijen kullanır · **14.000 ft**: yolcu maskeleri.",
     "Kabin basıncı, **outflow valve**'in ne kadar açık olduğuyla ayarlanır: içeri giren hava sabit, dışarı atılan hava kontrol edilir."
    ]
   ],
   [
    "Kontrol sistemi",
    [
     "Modlar: **AUTO** · **STANDBY** · **MANUAL AC** · **MANUAL DC**.",
     "**Aft outflow valve**: AC veya DC motorla çalışır; **yerde tam açık**tır.",
     "Pressure controller **E/E bay**'de, kontrol paneli **P5**'te.",
     "AUTO modda kabin irtifası değişim hızı: tırmanışta **500 fpm**, alçalışta **350 fpm**."
    ]
   ],
   [
    "Emniyet valfleri",
    [
     "**Safety relief valve** (2 adet): fark basınç **8,65 psi** olunca açılır. Tipik maksimum fark basıncı **8–9 psi**.",
     "**Negative relief valve**: dış basınç kabinden **1 psid** fazla olursa açılır (gövdeyi ters basınçtan korur).",
     "**Cabin altitude warning horn**: kabin irtifası **10.000 ft**'ı geçince çalar."
    ]
   ],
   [
    "AUTO FAIL",
    [
     "Otomatik mod şu durumlarda düşer: **97 V AC altı (14,9 sn)** · aşırı basınç · kabin irtifası **13.875 ft** üstü.",
     "Lambalar: **AUTO FAIL** (amber) · **STANDBY** (yeşil) · **MASTER CAUTION**. Sistem STANDBY'a geçer."
    ]
   ]
  ],
  "memo": "kabin ≈ 8.000 ft · korna 10.000 ft · relief 8,65 psi · negative relief 1 psid · tırmanış 500 / alçalış 350 fpm · AUTO FAIL → STANDBY",
  "terms": [
   "pressurization|basınçlandırma",
   "cabin altitude|kabin irtifası",
   "differential pressure|fark basıncı",
   "outflow valve|tahliye valfi",
   "safety relief valve|emniyet tahliye valfi",
   "negative relief valve|negatif basınç valfi",
   "rate of climb|tırmanma hızı",
   "warning horn|uyarı kornası",
   "controller|kontrolör"
  ],
  "words": [
   7,
   8,
   9
  ]
 },
 '8-6': {
  "tasks": [
   "Kelime quizi: bu haftanın 10 kelimesi",
   "Dil quizi: {L}",
   "A4 notlarını bir kez baştan oku. Öğleden sonra serbest"
  ],
  "quiz": true
 },
 '11-0': {
  "tasks": [
   "Oku: Mevzuat s. 18–25",
   "A4 özetini kendi el yazınla deftere geçir",
   "Bugünün kelimeleri: 5 kelime + 5 terim"
  ],
  "read": [
   {
    "b": "mev",
    "f": 18,
    "t": 25,
    "title": "Havacılık meslekleri, lisans kategorileri, ICAO ve Annex listesi"
   }
  ],
  "sum": [
   [
    "Havacılık meslekleri",
    [
     "Pilot, hava trafik kontrolörü, kabin memuru, ATSEP, uçuş harekat uzmanı (dispeçer) ve **hava aracı bakım teknisyeni**."
    ]
   ],
   [
    "Teknisyen ve lisans",
    [
     "Bakım çıkış sertifikasını (CRS) imzalamak için SHGM'den **SHY-66 lisansı** alınır ve uçak tipi lisansa işlenir.",
     "Kategoriler: **A** hat bakım mekanik · **B1** mekanik · **B2** aviyonik · **C** üs bakım."
    ]
   ],
   [
    "ICAO (Uluslararası Sivil Havacılık Teşkilatı)",
    [
     "**7 Aralık 1944**'te 52 ülke imzaladı; Türkiye kurucu üye.",
     "Birleşmiş Milletlere bağlı · merkezi **Montreal** · 192 üye.",
     "Kuralları **SARPs** (standartlar ve tavsiye edilen uygulamalar) adıyla **19 Annex** olarak yayımlanır."
    ]
   ],
   [
    "Teknisyen için önemli Annex'ler",
    [
     "**Annex 1** personel lisansı · **Annex 6** uçak işletimi · **Annex 7** tescil işaretleri",
     "**Annex 8** uçuşa elverişlilik · **Annex 13** kaza ve olay incelemesi",
     "**Annex 16** çevre koruma (gürültü) · **Annex 18** tehlikeli madde taşıma · **Annex 19** emniyet yönetim sistemi (SMS)"
    ]
   ],
   [
    "Türk Sivil Havacılık Kanunu",
    [
     "**2920 sayılı** kanun, 19.10.1983'te yürürlüğe girdi: 7 kısım, 150 madde."
    ]
   ]
  ],
  "memo": "1944 · 52 ülke · Montreal · 19 Annex · Annex 8 = uçuşa elverişlilik",
  "terms": [
   "Personnel Licencing|personel lisansı (Annex 1)",
   "Rules of the Air|hava kuralları (Annex 2)",
   "Airworthiness of Aircraft|uçağın uçuşa elverişliliği (Annex 8)",
   "Accident and Incident Investigation|kaza ve olay incelemesi (Annex 13)",
   "Safety Management System|emniyet yönetim sistemi, SMS (Annex 19)"
  ],
  "words": [
   0,
   1,
   2,
   3,
   4
  ]
 },
 '11-1': {
  "tasks": [
   "Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz",
   "Pazartesi A4 notuna 10 dk göz at"
  ],
  "lesson": true
 },
 '11-2': {
  "tasks": [
   "Oku: Mevzuat s. 51–57",
   "A4 özetini kendi el yazınla deftere geçir",
   "Bugünün kelimeleri: 5 kelime + 5 terim"
  ],
  "read": [
   {
    "b": "mev",
    "f": 51,
    "t": 57,
    "title": "SHGM, IATA, ECAC, JAA, FAA, EASA, EUROCONTROL ve SHY/SHT mevzuatı"
   }
  ],
  "sum": [
   [
    "SHGM (Sivil Havacılık Genel Müdürlüğü)",
    [
     "Ulaştırma Bakanlığına bağlı, merkezi **Ankara**.",
     "Görevleri: uçuşa elverişlilik şartlarını belirlemek, personel lisansı vermek, kazaları incelemek, eğitim ve bakım kuruluşlarını denetlemek."
    ]
   ],
   [
    "Uluslararası kuruluşlar",
    [
     "**IATA**: 1945, Havana. Sadece **havayolu şirketleri** üye olur (~290). Merkezi Montreal.",
     "**ECAC**: 1955, 44 üye, merkezi Paris.",
     "**JAA**: 1987, kuralları **JAR**. 2010'da yerini EASA aldı.",
     "**FAA**: ABD otoritesi, 1958, kuralları **FAR**.",
     "**EASA**: Avrupa otoritesi, merkezi **Köln**, 2003'te tam faaliyete geçti.",
     "**EUROCONTROL**: Brüksel, 39 üye, Avrupa hava trafik yönetimi."
    ]
   ],
   [
    "Türk mevzuatı",
    [
     "**SHY** = yönetmelik · **SHT** = talimat.",
     "**SHY-66** personel lisansı · **SHY-145** bakım kuruluşu · **SHY-147** bakım eğitim kuruluşu · **SHY-21** sertifikasyon."
    ]
   ]
  ],
  "memo": "IATA = havayolları · EASA = Köln · FAA = FAR · SHY-66 lisans, SHY-145 bakım kuruluşu",
  "terms": [
   "International Air Transport Association|Uluslararası Hava Taşımacılığı Birliği (IATA)",
   "European Aviation Safety Agency|Avrupa Havacılık Emniyeti Ajansı (EASA)",
   "Federal Aviation Regulations|ABD federal havacılık kuralları (FAR)",
   "Joint Aviation Requirements|ortak havacılık kuralları (JAR)",
   "instruction|talimat (SHT)"
  ],
  "words": [
   5,
   6,
   7,
   8,
   9
  ]
 },
 '11-3': {
  "tasks": [
   "İngilizce kitap: Module One – Personal Protective Equipment (s. 13–15), alıştırmaları çöz",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 13,
    "t": 15,
    "title": "Unit One – Personal Protective Equipment"
   }
  ],
  "sum": [
   [
    "Koruyucu ekipman (PPE)",
    [
     "**helmet** baret · **safety glasses** gözlük · **ear plugs** kulak tıkacı · **dust mask** toz maskesi · **safety gloves** eldiven · **protective boots** iş botu"
    ]
   ],
   [
    "Bakım dilinde kalıplar",
    [
     "**Wear … to …**: \"Wear ear plugs **to** prevent hearing loss.\" Buradaki to = -mek için (amaç).",
     "**Make sure that …**: \"Make sure that the area is clean.\" (… olduğundan emin ol)",
     "**You must …** (zorunlu) · **Do not …** (yasak): \"Do not wear jewellery in the hangar.\""
    ]
   ],
   [
    "Okuma ipucu",
    [
     "Bilmediğin kelimeyi önce cümlenin içinde tahmin et, sonra listeden kontrol et.",
     "1. alıştırmayı İngilizce 2–3 kısa cümleyle cevapla."
    ]
   ]
  ],
  "memo": "Wear + ekipman + to + fiil · Make sure that … · Do not …",
  "terms": [
   "helmet|baret, kask",
   "safety glasses|koruyucu gözlük",
   "ear plugs|kulak tıkacı",
   "dust mask|toz maskesi",
   "safety gloves|koruyucu eldiven",
   "protective boots|iş botu",
   "jewellery|takı",
   "flammable|yanıcı",
   "prevent|önlemek",
   "hearing loss|işitme kaybı"
  ],
  "build": true
 },
 '11-5': {
  "tasks": [
   "Oku: SHY-66 bakım personeli lisansı (s. 58–71)",
   "A4 özetini deftere geçir",
   "Göz gezdir: 2920 sayılı kanun (s. 26–50), sadece başlıklar",
   "Haftanın kelimeleriyle 5 cümle yaz ve Claude'a gönder"
  ],
  "read": [
   {
    "b": "mev",
    "f": 58,
    "t": 71,
    "title": "SHY-66: lisans kategorileri, imtiyazlar, deneyim şartları ve formlar"
   },
   {
    "b": "mev",
    "f": 26,
    "t": 50,
    "title": "2920 sayılı Türk Sivil Havacılık Kanunu",
    "skim": true
   }
  ],
  "sum": [
   [
    "Lisans kategorileri",
    [
     "Başvuru için en az **18 yaş**.",
     "**B1** yapı, motor, mekanik ve elektrik; aviyonikte yalnızca basit testler. Alt kategoriler: **B1.1** türbin uçak · **B1.2** pistonlu uçak · **B1.3** türbin helikopter · **B1.4** pistonlu helikopter.",
     "**B2** aviyonik ve elektrik sistemleri.",
     "**B3** 2000 kg ve altı, pistonlu, basınçsız uçaklar.",
     "**C** üs bakım sonrası sertifika."
    ]
   ],
   [
    "Deneyim şartı (B1.1 ve B2)",
    [
     "Teknik eğitim yoksa **5 yıl** · kabul edilen teknik eğitimle **3 yıl** · SHY-147 temel kursuyla **2 yıl**.",
     "Sınavlar ve deneyim başvurudan önceki **10 yıl** içinde olmalı.",
     "Lisans istendiğinde **24 saat** içinde gösterilir."
    ]
   ],
   [
    "Formlar",
    [
     "**19M** ilk başvuru · **19K** kredilendirme · **19T** tip ilavesi · **19** temdit (yenileme) · **19D** dönüşüm"
    ]
   ],
   [
    "2920 sayılı kanun (göz gezdir)",
    [
     "Teknisyeni en çok ilgilendiren: **madde 85–89** (muayene, uçuşa elverişlilik belgesi, uçakta bulunması gereken belgeler)."
    ]
   ]
  ],
  "memo": "18 yaş · 5/3/2 yıl deneyim · 10 yıl içinde · 24 saatte göster",
  "terms": [
   "line maintenance|hat bakım",
   "base maintenance|üs bakım",
   "certificate of release to service|bakım çıkış sertifikası",
   "type endorsement|lisansa tip işleme",
   "support staff|destek personeli",
   "renewal|temdit, yenileme"
  ]
 },
 '11-6': {
  "tasks": [
   "Kelime quizi: bu haftanın 10 kelimesi",
   "Dil quizi: {L}",
   "Zorlandığın 3 şeyi not et. Öğleden sonra serbest"
  ],
  "quiz": true
 },
 '12-0': {
  "tasks": [
   "Oku: Mevzuat s. 72–78",
   "A4 özetini kendi el yazınla deftere geçir",
   "Bugünün kelimeleri: 3 kelime + 10 terim"
  ],
  "read": [
   {
    "b": "mev",
    "f": 72,
    "t": 78,
    "title": "SHY-145 bakım kuruluşları: tesis, personel, aletler ve komponentler"
   }
  ],
  "sum": [
   [
    "SHY-145 nedir?",
    [
     "Hava aracına ve parçalarına bakım yapmak için SHGM'den **SHY-145 yetkisi** gerekir. Avrupa'daki karşılığı **EASA Part-145**.",
     "Azami kalkış ağırlığı **5700 kg** altı: hafif hava aracı · üstü: büyük hava aracı."
    ]
   ],
   [
    "Tesis şartları",
    [
     "Hangar, bakımı yapılacak uçağı içine alacak büyüklükte olmalı.",
     "Atölyelerde aydınlatma, gürültü, sıcaklık ve toz kontrol altında olmalı.",
     "**Kullanılabilir (serviceable)** ve **kullanılamaz (unserviceable)** parçalar **ayrı** depolanır."
    ]
   ],
   [
    "Yönetim ve personel",
    [
     "**Sorumlu müdür** (accountable manager): kuruluşun parasından ve yönetmeliğe uymasından sorumlu.",
     "**Kalite yöneticisi** (quality manager): kalite sistemini izler, sorumlu müdüre bağlıdır.",
     "Adam-saat planı: işi yapacak yeterli personel olduğunu gösterir.",
     "Onaylayıcı personel insan faktörleri eğitimi alır. Komponent bakımında deneyim: kompleks olmayan komponent **2 yıl**, motor/APU, iniş takımı gibi kompleks komponent daha fazla."
    ]
   ],
   [
    "Onaylayıcı personel kuralları",
    [
     "En az **21 yaş**.",
     "Her **2 yılda en az 6 ay** fiili bakım deneyimi ve her 2 yılda **sürekli eğitim** (continuation training).",
     "Yetki belgesi istenince **24 saat** içinde gösterilir; personel kayıtları **3 yıl** saklanır.",
     "**Destek personeli** (support staff): üs bakımda onaylayıcı personele yardım eden B1/B2 lisanslı teknisyen."
    ]
   ],
   [
    "Aletler ve komponentler",
    [
     "Aletler düzenli **kalibre** edilir.",
     "Komponent sınıfları: kullanılabilir (**SHGM Form 1** belgeli), kullanılamaz ve **kurtarılamaz** (unsalvageable). Kurtarılamaz parça, ömrü uzatılana ya da onaylı bir tamir çözümü çıkana kadar sisteme geri giremez."
    ]
   ]
  ],
  "memo": "Part-145 · 21 yaş · 2 yılda 6 ay · 24 saatte göster · 3 yıl kayıt · Form 1",
  "terms": [
   "accountable manager|sorumlu müdür",
   "quality manager|kalite yöneticisi",
   "certifying staff|onaylayıcı (sertifika yetkili) personel",
   "support staff|destek personeli",
   "continuation training|sürekli eğitim",
   "calibration|kalibrasyon",
   "serviceable|kullanılabilir",
   "unserviceable|kullanılamaz",
   "unsalvageable|kurtarılamaz",
   "hangar|hangar"
  ],
  "words": [
   8,
   7,
   5
  ]
 },
 '12-1': {
  "tasks": [
   "Dil dersi: {L}. Açıklamayı oku, 4 soruyu çöz",
   "Pazartesi A4 notuna 10 dk göz at"
  ],
  "lesson": true
 },
 '12-2': {
  "tasks": [
   "Oku: Mevzuat s. 79–86 (s. 83–85 form, göz gezdir)",
   "A4 özetini kendi el yazınla deftere geçir",
   "s. 86 ölçme-değerlendirme sorularını çöz"
  ],
  "read": [
   {
    "b": "mev",
    "f": 79,
    "t": 86,
    "title": "Bakım verisi, CRS, kayıtlar, raporlama, BKEK ve ölçme-değerlendirme"
   }
  ],
  "sum": [
   [
    "Bakım verisi ve planlama",
    [
     "Bakımda kullanılan veri (AMM, CMM, AD, SB…) **güncel ve geçerli** olmalı.",
     "İşler **görev kartı** (task card) sistemiyle yürür; her adım kartta imzalanır.",
     "Üretim planlaması: personel, alet, malzeme ve hangar zamanı önceden planlanır.",
     "**Vardiya devri** (shift handover): yarım kalan işler bir sonraki vardiyaya yazılı ve açık şekilde aktarılır."
    ]
   ],
   [
    "Bakım çıkış sertifikası (CRS)",
    [
     "Bakım bittikten sonra, **uçuştan önce** onaylayıcı personel tarafından imzalanır.",
     "Uzak bir istasyonda CRS'si olmayan bir komponent **en fazla 30 uçuş saati** ya da uçak ana üsse ilk dönene kadar (hangisi önce gelirse) takılı kalabilir."
    ]
   ],
   [
    "Kayıtlar ve raporlama",
    [
     "Bakım kayıtları **3 yıl** saklanır.",
     "Uçuş emniyetini tehdit eden durum, fark edildikten sonra **en geç 72 saat** içinde SHGM'ye ve işleticiye raporlanır.",
     "Kuruluşun yazılı bir **emniyet ve kalite politikası** olur."
    ]
   ],
   [
    "BKEK (Bakım Kuruluşu El Kitabı, MOE)",
    [
     "Kuruluşun nasıl çalıştığını anlatan el kitabı. **SHY-145 sertifikası almak için hazırlanır.**",
     "Yetki belgesi **süresizdir**; şartlar korunduğu sürece geçerlidir."
    ]
   ],
   [
    "Yetki sınıfları (başvuru formu)",
    [
     "**A** hava aracı: A1 5700 kg üstü · A2 5700 kg ve altı · A3 helikopter · A4 diğerleri",
     "**B** motor: B1 türbin · B2 piston · B3 APU",
     "**C** komponentler (C1–C22) · **D1** tahribatsız muayene (NDT)"
    ]
   ]
  ],
  "memo": "CRS uçuştan önce · 30 uçuş saati · 72 saatte rapor · 3 yıl kayıt · BKEK = MOE",
  "terms": [
   "maintenance data|bakım verisi",
   "task card|görev kartı",
   "shift handover|vardiya devri",
   "certificate of release to service (CRS)|bakım çıkış sertifikası",
   "occurrence report|olay raporu",
   "maintenance organisation exposition (MOE)|bakım kuruluşu el kitabı (BKEK)",
   "non-destructive testing (NDT)|tahribatsız muayene",
   "auxiliary power unit (APU)|yardımcı güç ünitesi"
  ],
  "words": [
   6,
   9
  ]
 },
 '12-3': {
  "tasks": [
   "İngilizce kitap: Module Four – Technical Translation (s. 142–149), alıştırma 1–9",
   "A4 özetini deftere geçir",
   "Cümle kur: {L} ile 2 cümle"
  ],
  "read": [
   {
    "b": "eng",
    "f": 142,
    "t": 149,
    "title": "Module Four – Technical Translation of Maintenance Manuals"
   },
   {
    "b": "eng",
    "f": 150,
    "t": 155,
    "title": "AMM prosedürü, uyarılar ve hasar türleri (isteğe bağlı)",
    "skim": true
   }
  ],
  "sum": [
   [
    "Uçak el kitapları",
    [
     "**AMM** Aircraft Maintenance Manual: bakımın ana kitabı.",
     "**SRM** Structural Repair Manual: yapısal tamir.",
     "**TSM / FIM** Troubleshooting / Fault Isolation Manual: arıza arama adımları.",
     "**CMM** Component Maintenance Manual: komponent bakımı ve testi.",
     "**IPB / IPC** Illustrated Parts Breakdown / Catalog: parça kataloğu. Malzeme isterken kullanılır."
    ]
   ],
   [
    "ATA chapter numarası: 55-10-09",
    [
     "**55** chapter (sistem: stabilizers) · **10** section (alt sistem: horizontal stabilizer) · **09** subject (parça: ribs).",
     "Numaralar her uçakta aynıdır: F-16'da da Boeing 747'de de iniş takımı **32**.",
     "Bilmen gerekenler: **27** flight controls · **28** fuel · **32** landing gear."
    ]
   ],
   [
    "Çeviri ipuçları",
    [
     "Metni iki kez oku, ana fikri anla. Yeni kelimeyi teknik sözlükte bak.",
     "Önce paragraf paragraf, sonra cümle cümle çevir. Kelimeyi değil **anlamı** koru.",
     "Türkçede fiil **sonda**, İngilizcede **özneden hemen sonra** gelir.",
     "Cümleye başlarken önce **ana fiili** ve **özneyi** bul."
    ]
   ],
   [
    "Teknik cümlenin parçaları",
    [
     "**Subject + Verb + Object + Means + Purpose**",
     "The piping | is fastened | with two clamps (means) | in order to prevent vibration (purpose).",
     "Means genelde **with / by / through / via** ile, purpose **to / in order to** ile gelir."
    ]
   ],
   [
    "Passive voice (edilgen): be + V3",
    [
     "is/are + V3: The O-ring **is inserted** into its groove.",
     "will be + V3: Special coatings **will be applied**.",
     "must be + V3: A thorough inspection **must be done**.",
     "needs to be + V3: This component **needs to be changed**."
    ]
   ]
  ],
  "memo": "AMM-SRM-TSM-CMM-IPC · 27/28/32 · S+V+O+Means+Purpose · be + V3",
  "terms": [
   "troubleshooting|arıza arama",
   "fault isolation|arıza tespiti",
   "structural repair|yapısal tamir",
   "chapter / section / subject|bölüm / kısım / konu (ATA)",
   "corrosion|korozyon",
   "pitting corrosion|çukurcuk korozyonu",
   "intergranular corrosion|taneler arası korozyon",
   "check valve|tek yönlü valf",
   "clamp|kelepçe",
   "duct|hava kanalı, boru",
   "torque wrench|tork anahtarı",
   "crack|çatlak",
   "dent|ezik, göçük",
   "scratch|çizik"
  ],
  "words": [
   0,
   1
  ],
  "build": true
 },
 '12-5': {
  "tasks": [
   "Oku: Mevzuat s. 88–99 ve 109–114",
   "A4 özetini kendi el yazınla deftere geçir",
   "Göz gezdir: s. 100–108 (formlar, SHY-21, tip sertifikası)",
   "Haftanın kelimeleriyle 5 cümle yaz ve Claude'a gönder"
  ],
  "read": [
   {
    "b": "mev",
    "f": 88,
    "t": 99,
    "title": "İşletme, bakım türleri, tescil, MEL/CDL, uçakta bulunması gereken belgeler"
   },
   {
    "b": "mev",
    "f": 109,
    "t": 114,
    "title": "AD, servis bültenleri, AMM/CMM/SRM/IPC, ETOPS, teçhizat ve ölçme-değerlendirme"
   },
   {
    "b": "mev",
    "f": 100,
    "t": 108,
    "title": "Formlar, SHY-21 ve tip sertifikası",
    "skim": true
   }
  ],
  "sum": [
   [
    "İşletme ve AOC",
    [
     "**EU-OPS / SHT-OPS**: ticari yolcu ve kargo taşıyan işletmeler için asgari güvenlik kuralları.",
     "**AOC** (Hava İşletme Ruhsatı): havayolunun belirli uçak tipleriyle yolcu ve yük taşımaya yetkili olduğunu gösterir.",
     "İşletmeci istenen belgeleri **en geç 24 saat** içinde sunabilmeli."
    ]
   ],
   [
    "Bakım programı yöntemleri",
    [
     "**Hard-time**: belli bir süre veya saat dolunca değiştir.",
     "**On-condition**: muayene et, durumuna göre karar ver.",
     "**Condition monitoring**: arıza verilerini izleyerek takip et."
    ]
   ],
   [
    "Bakım türleri",
    [
     "Yerine göre: **hat bakım** (line) ve **üs bakım** (base).",
     "Süresine göre: küçük **≤ 24 saat** · orta ~7 güne kadar · büyük **7 günden fazla**.",
     "Amacına göre: **planlı / önleyici** (A, B, C, D check) · **plansız / düzeltici** (kuş çarpması, yıldırım, sert iniş)."
    ]
   ],
   [
    "Tescil",
    [
     "Türk hava araçları **TC-** ile başlar, ardından harfler gelir (ör. TC-JFK).",
     "Bazı ilk harfler türü gösterir: U ultra hafif · B balon · H helikopter · Z tarım · P planör."
    ]
   ],
   [
    "MMEL, MEL ve CDL",
    [
     "**MMEL**: üretici hazırlar, kendi ülkesinin otoritesine onaylatır.",
     "**MEL**: işletmeci MMEL'den hazırlar, **SHGM onaylar**. MEL en az MMEL kadar kısıtlayıcıdır, daha gevşek olamaz.",
     "Arıza kategorileri: **A** MEL'de yazan süre · **B** 3 gün · **C** 10 gün · **D** 120 gün.",
     "**CDL**: panel, fairing, statik deşarj fitili gibi dış parçalar eksikken uçuş şartları."
    ]
   ],
   [
    "Uçakta bulunan belgeler ve özel onaylar",
    [
     "Tescil · uçuşa elverişlilik · gürültü (Annex 16) · radyo lisansı · 3. şahıs sigortası · teknik kayıt defteri (tech log) · ağırlık-denge.",
     "**ETOPS**: çift motorlu uçağın tek motorla **90 / 120 / 180 dk** uçabilme onayı.",
     "**RVSM** 1000 ft dikey ayırma · **CAT II** 100 ft karar yüksekliği, 350 m görüş."
    ]
   ],
   [
    "Güncel gereklilikler",
    [
     "**AD** (uçuşa elverişlilik direktifi): otorite yayımlar, **uygulanması zorunlu**, **15 günde bir** yayımlanır.",
     "**SB** (servis bülteni): üretici yayımlar. Türleri: alert (zorunlu) · recommended (önerilen) · optional (isteğe bağlı).",
     "**AMM** uçak bakımının ana kitabı · **CMM** komponent · **SRM** yapısal tamir (ATA 51–57) · **IPC** parça kataloğu."
    ]
   ],
   [
    "Teçhizat (s. 111–112)",
    [
     "Uçuş veri kayıt cihazı (FDR): 5700 kg üstü türbinli uçaklar.",
     "Kokpit ses kayıt cihazı (CVR): 27.000 kg üstü, 1975 sonrası türbinli uçaklar.",
     "IFR uçuşta: suni ufuk, iki hassas altimetre, istikamet cayrosu, dönüş-yatış göstergesi, varyometre, manyetik pusula."
    ]
   ]
  ],
  "memo": "MEL B 3 · C 10 · D 120 gün · AD 15 günde bir, zorunlu · ETOPS 90/120/180 · küçük bakım ≤ 24 saat",
  "terms": [
   "air operator certificate (AOC)|hava işletme ruhsatı",
   "hard-time|belirli sürede değiştirme",
   "on-condition|duruma bağlı bakım",
   "line maintenance|hat bakım",
   "base maintenance|üs bakım",
   "master minimum equipment list (MMEL)|ana asgari teçhizat listesi",
   "configuration deviation list (CDL)|konfigürasyon sapma listesi",
   "technical log|teknik kayıt defteri",
   "structural repair manual (SRM)|yapısal tamir el kitabı",
   "flight data recorder|uçuş veri kayıt cihazı"
  ],
  "words": [
   2,
   3,
   4
  ]
 },
 '12-6': {
  "tasks": [
   "Kelime quizi: bu haftanın 10 kelimesi",
   "Dil quizi: {L}",
   "A4 notlarını bir kez baştan oku. Öğleden sonra serbest"
  ],
  "quiz": true
 }
};

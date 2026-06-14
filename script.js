const starterMedicines = [
  {
    name: "Parol",
    ingredient: "Parasetamol",
    summary: "Ateş ve hafif-orta şiddette ağrının kısa süreli kontrolünde kullanılır.",
    category: "Ağrı / ateş",
    form: "Tablet, şurup",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Minoset",
    ingredient: "Parasetamol",
    summary: "Baş ağrısı, kas ağrısı ve ateş gibi durumlarda semptom rahatlatmaya yardımcı olur.",
    category: "Ağrı / ateş",
    form: "Tablet, pediatrik formlar",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Nurofen",
    ingredient: "İbuprofen",
    summary: "Ağrı, ateş ve iltihapla ilişkili yakınmaların azaltılmasında kullanılır.",
    category: "Ağrı / iltihap",
    form: "Tablet, süspansiyon",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Arveles",
    ingredient: "Deksketoprofen",
    summary: "Kısa süreli akut ağrılarda hızlı ağrı kesici etki için kullanılır.",
    category: "Ağrı / iltihap",
    form: "Tablet, ampul",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Majezik",
    ingredient: "Flurbiprofen",
    summary: "Ağrı ve iltihap kaynaklı şikayetlerde semptomları azaltmaya yardımcı olur.",
    category: "Ağrı / iltihap",
    form: "Tablet, sprey",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Apranax",
    ingredient: "Naproksen sodyum",
    summary: "Kas-iskelet ağrıları, adet ağrısı ve iltihaplı ağrılarda kullanılır.",
    category: "Ağrı / iltihap",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Aspirin",
    ingredient: "Asetilsalisilik asit",
    summary: "Ağrı ve ateşte; bazı dozlarda pıhtılaşma riskini azaltma amacıyla kullanılır.",
    category: "Ağrı / dolaşım",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Aferin",
    ingredient: "Parasetamol + klorfeniramin + psödoefedrin",
    summary: "Soğuk algınlığında ateş, ağrı, burun akıntısı ve tıkanıklık şikayetlerini azaltır.",
    category: "Soğuk algınlığı",
    form: "Tablet, kapsül",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Theraflu",
    ingredient: "Parasetamol + fenilefrin + feniramin",
    summary: "Grip/nezle belirtilerinde ateş, ağrı, burun tıkanıklığı ve akıntıyı hafifletir.",
    category: "Soğuk algınlığı",
    form: "Saşe",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Zyrtec",
    ingredient: "Setirizin",
    summary: "Alerjik nezle ve ürtikerde kaşıntı, hapşırma ve akıntı belirtilerini azaltır.",
    category: "Alerji",
    form: "Tablet, damla",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Aerius",
    ingredient: "Desloratadin",
    summary: "Alerjik nezle ve kurdeşende burun, göz ve cilt belirtilerini hafifletir.",
    category: "Alerji",
    form: "Tablet, şurup",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Claritine",
    ingredient: "Loratadin",
    summary: "Alerjiye bağlı hapşırma, burun akıntısı, göz sulanması ve kaşıntıyı azaltır.",
    category: "Alerji",
    form: "Tablet, şurup",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Augmentin",
    ingredient: "Amoksisilin + klavulanik asit",
    summary: "Duyarlı bakterilerin neden olduğu bazı enfeksiyonlarda kullanılan antibiyotiktir.",
    category: "Antibiyotik",
    form: "Tablet, süspansiyon",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Klamoks",
    ingredient: "Amoksisilin + klavulanik asit",
    summary: "Solunum yolu, idrar yolu ve cilt gibi uygun bakteriyel enfeksiyonlarda kullanılır.",
    category: "Antibiyotik",
    form: "Tablet, süspansiyon",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Cipro",
    ingredient: "Siprofloksasin",
    summary: "Belirli bakteriyel enfeksiyonlarda reçeteyle kullanılan geniş etkili antibiyotiktir.",
    category: "Antibiyotik",
    form: "Tablet, infüzyon",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Klacid",
    ingredient: "Klaritromisin",
    summary: "Solunum yolu ve bazı cilt enfeksiyonlarında kullanılan makrolid antibiyotiktir.",
    category: "Antibiyotik",
    form: "Tablet, süspansiyon",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Majezik Duo",
    ingredient: "Flurbiprofen + tiyokolşikosid",
    summary: "Ağrılı kas spazmı ve iltihap eşlik eden durumlarda semptom kontrolüne yardımcı olur.",
    category: "Kas / ağrı",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Muscoflex",
    ingredient: "Tiyokolşikosid",
    summary: "Kas spazmı kaynaklı ağrılı sertliklerde kas gevşetici olarak kullanılır.",
    category: "Kas gevşetici",
    form: "Kapsül, ampul",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Nexium",
    ingredient: "Esomeprazol",
    summary: "Mide asidini azaltır; reflü, mide yanması ve ülser tedavisinde kullanılır.",
    category: "Mide",
    form: "Tablet, saşe",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Lansor",
    ingredient: "Lansoprazol",
    summary: "Mide asidini baskılayarak reflü ve ülserle ilişkili şikayetleri azaltır.",
    category: "Mide",
    form: "Kapsül",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Gaviscon",
    ingredient: "Sodyum aljinat + antasitler",
    summary: "Reflüde mide içeriğinin yukarı kaçmasını azaltarak yanma hissini hafifletir.",
    category: "Mide",
    form: "Şurup, tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Rennie",
    ingredient: "Kalsiyum karbonat + magnezyum karbonat",
    summary: "Mide asidini nötralize eder; hazımsızlık ve yanmada hızlı rahatlama sağlar.",
    category: "Mide",
    form: "Çiğneme tableti",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Motilium",
    ingredient: "Domperidon",
    summary: "Bulantı-kusma ve mide boşalması yavaşlığına bağlı yakınmalarda kullanılır.",
    category: "Mide / bulantı",
    form: "Tablet, süspansiyon",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Metpamid",
    ingredient: "Metoklopramid",
    summary: "Bulantı ve kusmanın kısa süreli kontrolünde kullanılan mide-bağırsak düzenleyicidir.",
    category: "Mide / bulantı",
    form: "Tablet, ampul, damla",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Duspatalin",
    ingredient: "Mebeverin",
    summary: "Bağırsak spazmına bağlı karın ağrısı ve krampları azaltmaya yardımcı olur.",
    category: "Bağırsak",
    form: "Kapsül",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Dulcolax",
    ingredient: "Bisakodil",
    summary: "Kabızlıkta bağırsak hareketini artırarak dışkılamayı kolaylaştırır.",
    category: "Bağırsak",
    form: "Tablet, supozituvar",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Ventolin",
    ingredient: "Salbutamol",
    summary: "Astım/KOAH gibi durumlarda bronşları gevşeterek nefes darlığını rahatlatır.",
    category: "Solunum",
    form: "İnhaler, nebül",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Pulmicort",
    ingredient: "Budesonid",
    summary: "Hava yolu iltihabını azaltarak astım kontrolünde düzenli tedaviye yardımcı olur.",
    category: "Solunum",
    form: "İnhalasyon formu",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Seretide",
    ingredient: "Salmeterol + flutikazon",
    summary: "Astım/KOAH kontrolünde bronş açıcı ve iltihap azaltıcı etkiyi birlikte sağlar.",
    category: "Solunum",
    form: "Diskus, inhaler",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Coversyl",
    ingredient: "Perindopril",
    summary: "Yüksek tansiyon ve bazı kalp-damar hastalıklarında damar gevşetici tedavidir.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Norvasc",
    ingredient: "Amlodipin",
    summary: "Yüksek tansiyon ve anjina tedavisinde damarları gevşeterek etki eder.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Beloc",
    ingredient: "Metoprolol",
    summary: "Kalp hızını ve tansiyonu düzenlemeye yardımcı olan beta bloker tedavidir.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Coraspin",
    ingredient: "Asetilsalisilik asit",
    summary: "Düşük dozda pıhtı oluşum riskini azaltmak için doktor kontrolünde kullanılır.",
    category: "Dolaşım",
    form: "Enterik tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Ecopirin",
    ingredient: "Asetilsalisilik asit",
    summary: "Pıhtılaşma riskini azaltma amacıyla düşük doz koruyucu tedavide kullanılabilir.",
    category: "Dolaşım",
    form: "Enterik tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Lipitor",
    ingredient: "Atorvastatin",
    summary: "Kolesterol ve trigliserid düzeylerini düşürerek kalp-damar riskini azaltmaya yardım eder.",
    category: "Kolesterol",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Crestor",
    ingredient: "Rosuvastatin",
    summary: "LDL kolesterolü düşürür; kalp-damar risk yönetiminde kullanılır.",
    category: "Kolesterol",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Glifor",
    ingredient: "Metformin",
    summary: "Tip 2 diyabette kan şekerinin kontrolüne yardımcı olan temel tedavilerden biridir.",
    category: "Diyabet",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Diamicron",
    ingredient: "Gliklazid",
    summary: "Tip 2 diyabette pankreastan insülin salgısını artırarak kan şekeri kontrolüne yardım eder.",
    category: "Diyabet",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Lustral",
    ingredient: "Sertralin",
    summary: "Depresyon, kaygı bozuklukları ve benzeri durumlarda serotonin dengesini etkileyen tedavidir.",
    category: "Ruh sağlığı",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Cipralex",
    ingredient: "Essitalopram",
    summary: "Depresyon ve kaygı bozukluklarında kullanılan serotonin geri alım inhibitörüdür.",
    category: "Ruh sağlığı",
    form: "Tablet, damla",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Dideral",
    ingredient: "Propranolol",
    summary: "Tansiyon, ritim, titreme ve bazı anksiyete belirtilerinde doktor kontrolünde kullanılır.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Madecassol",
    ingredient: "Centella asiatica ekstresi",
    summary: "Cilt onarımını desteklemek için yüzeysel yara ve tahrişlerde haricen kullanılır.",
    category: "Cilt",
    form: "Krem, pomad",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Fucidin",
    ingredient: "Fusidik asit",
    summary: "Duyarlı bakterilerin neden olduğu yüzeysel cilt enfeksiyonlarında kullanılan antibiyotiktir.",
    category: "Cilt",
    form: "Krem, pomad",
    status: "Ruhsatlı ürün örneği"
  },
  {
    name: "Canesten",
    ingredient: "Klotrimazol",
    summary: "Mantar enfeksiyonlarında etken mantarın çoğalmasını durdurmaya yardımcı olur.",
    category: "Mantar",
    form: "Krem, vajinal tablet",
    status: "Ruhsatlı ürün örneği"
  }
];

const medicineFamilies = [
  {
    ingredient: "Parasetamol",
    summary: "Ateş ve hafif-orta şiddette ağrının kısa süreli kontrolünde kullanılır.",
    category: "Ağrı / ateş",
    form: "Tablet, şurup, süspansiyon",
    products: ["Calpol", "Tylol", "Panadol", "Termalgine", "Tamol", "Paranox S", "Setamol", "Pedifenol"]
  },
  {
    ingredient: "İbuprofen",
    summary: "Ağrı, ateş ve iltihapla ilişkili yakınmaların azaltılmasında kullanılır.",
    category: "Ağrı / iltihap",
    form: "Tablet, kapsül, süspansiyon",
    products: ["Advil", "Brufen", "Dolven", "Pedifen", "Ibufen", "Iburamin Zero", "Nurofen Cold & Flu", "Apireks"]
  },
  {
    ingredient: "Deksketoprofen",
    summary: "Kısa süreli akut ağrılarda ağrı kesici olarak kullanılır.",
    category: "Ağrı / iltihap",
    form: "Tablet, ampul, saşe",
    products: ["Deksalgin", "Dexofen", "Dexday", "Dexpadu", "Ketavel", "Arveles Saşe"]
  },
  {
    ingredient: "Diklofenak",
    summary: "Ağrı ve iltihapla seyreden kas, eklem ve yumuşak doku şikayetlerinde kullanılır.",
    category: "Ağrı / iltihap",
    form: "Tablet, jel, ampul",
    products: ["Voltaren", "Diclomec", "Dolorex", "Dikloron", "Dicloflam", "Voltaren Emulgel"]
  },
  {
    ingredient: "Etodolak",
    summary: "Eklem, kas ve romatizmal kaynaklı ağrı-iltihap belirtilerini azaltmaya yardımcı olur.",
    category: "Ağrı / iltihap",
    form: "Tablet, kapsül",
    products: ["Etol", "Tadolak", "Etotio", "Lodine", "Etodin"]
  },
  {
    ingredient: "Naproksen sodyum",
    summary: "Kas-iskelet ağrıları, adet ağrısı ve iltihaplı ağrılarda kullanılır.",
    category: "Ağrı / iltihap",
    form: "Tablet",
    products: ["Apranax Fort", "Naprosyn", "Aprol", "Aleve", "Naproff"]
  },
  {
    ingredient: "Meloksikam",
    summary: "Romatizmal hastalıklarda ağrı ve iltihap belirtilerini azaltmak için kullanılır.",
    category: "Ağrı / iltihap",
    form: "Tablet, ampul",
    products: ["Movalis", "Melox", "Mobic", "Melcam", "Zeloxim"]
  },
  {
    ingredient: "Piroksikam",
    summary: "Romatizmal ve kas-iskelet sistemi ağrılarında iltihap giderici olarak kullanılır.",
    category: "Ağrı / iltihap",
    form: "Kapsül, jel",
    products: ["Felden", "Piroks", "Pirofen", "Piroxicam"]
  },
  {
    ingredient: "Tiyokolşikosid",
    summary: "Kas spazmı kaynaklı ağrılı sertliklerde kas gevşetici olarak kullanılır.",
    category: "Kas gevşetici",
    form: "Kapsül, tablet, ampul",
    products: ["Muscoril", "Muscobloc", "Thiospa", "Miorel", "Tiofix"]
  },
  {
    ingredient: "Tolperison",
    summary: "Kas spazmı ve kas gerginliğine bağlı yakınmalarda gevşetici tedavidir.",
    category: "Kas gevşetici",
    form: "Tablet",
    products: ["Mydocalm", "Tolperil", "Tolser", "Tolperon"]
  },
  {
    ingredient: "Setirizin",
    summary: "Alerjik nezle ve ürtikerde kaşıntı, hapşırma ve akıntı belirtilerini azaltır.",
    category: "Alerji",
    form: "Tablet, damla, şurup",
    products: ["Allerset", "Cetirizin", "Cetrizet", "Zyrtec Damla", "Reactine"]
  },
  {
    ingredient: "Levocetirizin",
    summary: "Alerjik nezle ve ürtiker belirtilerini azaltmak için kullanılan antihistaminiktir.",
    category: "Alerji",
    form: "Tablet, oral damla",
    products: ["Xyzal", "Crebros", "Levmont", "Levoset", "Fixdual"]
  },
  {
    ingredient: "Desloratadin",
    summary: "Alerjik nezle ve kurdeşende burun, göz ve cilt belirtilerini hafifletir.",
    category: "Alerji",
    form: "Tablet, şurup",
    products: ["Deloday", "Desmont", "Lordes", "Dasselta", "Rinoclenil"]
  },
  {
    ingredient: "Bilastin",
    summary: "Alerjik nezle ve kurdeşende kaşıntı, hapşırma ve burun akıntısını azaltır.",
    category: "Alerji",
    form: "Tablet",
    products: ["Bilaxten", "Bilargo", "Bilastin", "Bilaxon"]
  },
  {
    ingredient: "Montelukast",
    summary: "Alerjik nezle ve astım kontrolünde hava yolu hassasiyetini azaltmaya yardımcı olur.",
    category: "Alerji / solunum",
    form: "Tablet, çiğneme tableti, saşe",
    products: ["Singulair", "Notta", "Montelair", "Aircomb", "Zespira"]
  },
  {
    ingredient: "Amoksisilin + klavulanik asit",
    summary: "Duyarlı bakterilerin neden olduğu bazı enfeksiyonlarda kullanılan antibiyotiktir.",
    category: "Antibiyotik",
    form: "Tablet, süspansiyon",
    products: ["Amoklavin", "Klavunat", "Croxilex", "Augmentin BID", "Klamoks BID", "Bioment"]
  },
  {
    ingredient: "Sefuroksim aksetil",
    summary: "Solunum yolu, idrar yolu ve cilt gibi uygun bakteriyel enfeksiyonlarda kullanılır.",
    category: "Antibiyotik",
    form: "Tablet, süspansiyon",
    products: ["Zinnat", "Cefaks", "Aksef", "Cefurol", "Enfexia"]
  },
  {
    ingredient: "Sefiksim",
    summary: "Duyarlı bakterilere bağlı bazı solunum ve idrar yolu enfeksiyonlarında kullanılır.",
    category: "Antibiyotik",
    form: "Tablet, süspansiyon",
    products: ["Suprax", "Fixef", "Zimaks", "Cefix", "Sef"]
  },
  {
    ingredient: "Azitromisin",
    summary: "Bazı solunum yolu, kulak ve cilt enfeksiyonlarında kullanılan makrolid antibiyotiktir.",
    category: "Antibiyotik",
    form: "Tablet, süspansiyon",
    products: ["Zithromax", "Azro", "Azitro", "Azeltin", "Zitromax"]
  },
  {
    ingredient: "Klaritromisin",
    summary: "Solunum yolu ve bazı cilt enfeksiyonlarında kullanılan makrolid antibiyotiktir.",
    category: "Antibiyotik",
    form: "Tablet, süspansiyon",
    products: ["Macrol", "Klacid MR", "Deklarit", "Klaromin", "Claricide"]
  },
  {
    ingredient: "Siprofloksasin",
    summary: "Belirli bakteriyel enfeksiyonlarda reçeteyle kullanılan florokinolon antibiyotiktir.",
    category: "Antibiyotik",
    form: "Tablet, infüzyon, damla",
    products: ["Ciproxin", "Ciprasid", "Ciflosin", "Ciprolet", "Siprogut"]
  },
  {
    ingredient: "Levofloksasin",
    summary: "Duyarlı bakterilerin neden olduğu bazı enfeksiyonlarda kullanılan antibiyotiktir.",
    category: "Antibiyotik",
    form: "Tablet, infüzyon",
    products: ["Tavanic", "Cravit", "Levoflox", "Levotek", "Levox"]
  },
  {
    ingredient: "Metronidazol",
    summary: "Bazı anaerob bakteriler ve paraziter enfeksiyonlarda kullanılan antimikrobiyaldir.",
    category: "Antibiyotik / parazit",
    form: "Tablet, ovül, infüzyon",
    products: ["Flagyl", "Nidazol", "Metrajil", "Metronidazol", "Roxinel"]
  },
  {
    ingredient: "Flukonazol",
    summary: "Duyarlı mantar enfeksiyonlarında kullanılan sistemik antifungal tedavidir.",
    category: "Mantar",
    form: "Kapsül, şurup, infüzyon",
    products: ["Diflucan", "Flucan", "Fungostatin", "Triflucan", "Zolax"]
  },
  {
    ingredient: "Terbinafin",
    summary: "Cilt ve tırnak mantarlarında mantarın çoğalmasını durdurmaya yardımcı olur.",
    category: "Mantar",
    form: "Tablet, krem, sprey",
    products: ["Lamisil", "Terbisil", "Terbin", "Terbinafin", "Fungotek"]
  },
  {
    ingredient: "Pantoprazol",
    summary: "Mide asidini azaltır; reflü ve ülserle ilişkili şikayetlerde kullanılır.",
    category: "Mide",
    form: "Tablet, flakon",
    products: ["Panto", "Pantpas", "Protonex", "Panocer", "Pulcet", "Pandev"]
  },
  {
    ingredient: "Omeprazol",
    summary: "Mide asidini baskılayarak reflü, mide yanması ve ülser tedavisinde kullanılır.",
    category: "Mide",
    form: "Kapsül",
    products: ["Losec", "Omeprol", "Demeprazol", "Omeref", "Oprazol"]
  },
  {
    ingredient: "Rabeprazol",
    summary: "Reflü ve ülser gibi asit ilişkili mide sorunlarında asit salgısını azaltır.",
    category: "Mide",
    form: "Tablet",
    products: ["Pariet", "Rabiza", "Rabeprazol", "Rabelis", "Rabelox"]
  },
  {
    ingredient: "Famotidin",
    summary: "Mide asidini azaltarak yanma, reflü ve ülser yakınmalarında kullanılır.",
    category: "Mide",
    form: "Tablet, flakon",
    products: ["Famodin", "Pepcid", "Famogast", "Famotidin"]
  },
  {
    ingredient: "Trimebutin",
    summary: "Bağırsak hareket bozuklukları ve spazma bağlı karın rahatsızlığında kullanılır.",
    category: "Bağırsak",
    form: "Tablet, süspansiyon",
    products: ["Debridat", "Tribudat", "Trimebutin", "Trimefort"]
  },
  {
    ingredient: "Laktuloz",
    summary: "Kabızlıkta dışkıyı yumuşatarak bağırsak hareketini kolaylaştırır.",
    category: "Bağırsak",
    form: "Şurup",
    products: ["Duphalac", "Osmolak", "Laktuloz", "Lacdigest"]
  },
  {
    ingredient: "Loperamid",
    summary: "Uygun durumlarda kısa süreli ishal kontrolü için bağırsak hareketini yavaşlatır.",
    category: "Bağırsak",
    form: "Kapsül, tablet",
    products: ["Imodium", "Lopermid", "Loperamid", "Loperon"]
  },
  {
    ingredient: "Budesonid",
    summary: "Hava yolu iltihabını azaltarak astım kontrolünde düzenli tedaviye yardımcı olur.",
    category: "Solunum",
    form: "İnhalasyon formu, nebül",
    products: ["Budenofalk", "Pulmicort Respules", "Budecort", "Budesonid", "Miflonide"]
  },
  {
    ingredient: "Formoterol + budesonid",
    summary: "Astım/KOAH kontrolünde bronş açıcı ve iltihap azaltıcı etkiyi birlikte sağlar.",
    category: "Solunum",
    form: "İnhaler",
    products: ["Symbicort", "Foradil Combi", "Bufomix", "Foster", "Airfix"]
  },
  {
    ingredient: "Salbutamol",
    summary: "Astım/KOAH gibi durumlarda bronşları gevşeterek nefes darlığını rahatlatır.",
    category: "Solunum",
    form: "İnhaler, nebül",
    products: ["Ventolin Nebül", "Salbutol", "Asthalin", "Butovent", "Salres"]
  },
  {
    ingredient: "Tiotropium",
    summary: "KOAH ve bazı astım tedavilerinde bronşları uzun süre açık tutmaya yardımcı olur.",
    category: "Solunum",
    form: "İnhalasyon kapsülü, inhaler",
    products: ["Spiriva", "Tiova", "Tiopati", "Tiofix"]
  },
  {
    ingredient: "Amlodipin",
    summary: "Yüksek tansiyon ve anjina tedavisinde damarları gevşeterek etki eder.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    products: ["Vasocard", "Amlokard", "Amlodis", "Amlodipin", "Norlopin"]
  },
  {
    ingredient: "Perindopril",
    summary: "Yüksek tansiyon ve bazı kalp-damar hastalıklarında damar gevşetici tedavidir.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    products: ["Coversyl Plus", "Perlinganit", "Perindopril", "Prestarium", "Periver"]
  },
  {
    ingredient: "Ramipril",
    summary: "Yüksek tansiyon ve kalp-damar risk yönetiminde kullanılan ACE inhibitörüdür.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    products: ["Delix", "Ramipril", "Ramizol", "Ramil", "Hipril"]
  },
  {
    ingredient: "Valsartan",
    summary: "Yüksek tansiyon ve bazı kalp yetmezliği durumlarında damarları gevşetir.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    products: ["Diovan", "Valtan", "Valsacor", "Nortivan", "Vasoxen Plus"]
  },
  {
    ingredient: "Losartan potasyum",
    summary: "Yüksek tansiyon ve bazı böbrek-kalp koruma hedeflerinde kullanılan tansiyon ilacıdır.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    products: ["Cozaar", "Losacor", "Losartan", "Lozap", "Sarilen"]
  },
  {
    ingredient: "Kandesartan",
    summary: "Yüksek tansiyon ve kalp yetmezliği tedavisinde damar gevşetici etki sağlar.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    products: ["Atacand", "Candexil", "Kandesartan", "Candecard", "Kandesar"]
  },
  {
    ingredient: "Nebivolol",
    summary: "Kalp hızını ve tansiyonu düzenlemeye yardımcı olan beta bloker tedavidir.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    products: ["Vasoxen", "Nebilox", "Nebilet", "Nebivolol", "Nexivol"]
  },
  {
    ingredient: "Bisoprolol",
    summary: "Tansiyon, kalp ritmi ve kalp yetmezliği tedavisinde kalp yükünü azaltmaya yardım eder.",
    category: "Tansiyon / kalp",
    form: "Tablet",
    products: ["Concor", "Bisohexal", "Bisoprolol", "Biselect", "Bisocard"]
  },
  {
    ingredient: "Furosemid",
    summary: "Vücuttaki fazla sıvının atılmasına yardımcı olan güçlü idrar söktürücüdür.",
    category: "Tansiyon / ödem",
    form: "Tablet, ampul",
    products: ["Lasix", "Desal", "Furosemid", "Furomid"]
  },
  {
    ingredient: "Spironolakton",
    summary: "Ödem, kalp yetmezliği ve bazı hormonal durumlarda kullanılan idrar söktürücüdür.",
    category: "Tansiyon / ödem",
    form: "Tablet",
    products: ["Aldactone", "Spironolakton", "Spirocard", "Aldactazide"]
  },
  {
    ingredient: "Atorvastatin",
    summary: "Kolesterol ve trigliserid düzeylerini düşürerek kalp-damar riskini azaltmaya yardım eder.",
    category: "Kolesterol",
    form: "Tablet",
    products: ["Ator", "Tarden", "Atorvastatin", "Kolestor", "Atorcor"]
  },
  {
    ingredient: "Rosuvastatin",
    summary: "LDL kolesterolü düşürür; kalp-damar risk yönetiminde kullanılır.",
    category: "Kolesterol",
    form: "Tablet",
    products: ["Rosucor", "Rosuvastatin", "Roxera", "Roswera", "Crestor Plus"]
  },
  {
    ingredient: "Ezetimib",
    summary: "Bağırsaktan kolesterol emilimini azaltarak kan kolesterolünü düşürmeye yardım eder.",
    category: "Kolesterol",
    form: "Tablet",
    products: ["Ezetrol", "Ezetec", "Ezetimib", "Zetia"]
  },
  {
    ingredient: "Metformin",
    summary: "Tip 2 diyabette kan şekerinin kontrolüne yardımcı olan temel tedavilerden biridir.",
    category: "Diyabet",
    form: "Tablet, XR tablet",
    products: ["Glucophage", "Matofin", "Diaformin", "Metformin", "Glifor XR"]
  },
  {
    ingredient: "Sitagliptin",
    summary: "Tip 2 diyabette kan şekeri kontrolünü destekleyen DPP-4 inhibitörüdür.",
    category: "Diyabet",
    form: "Tablet",
    products: ["Januvia", "Xelevia", "Tesavel", "Sitagliptin", "Janumet"]
  },
  {
    ingredient: "Empagliflozin",
    summary: "Tip 2 diyabette idrarla şeker atılımını artırarak kan şekeri kontrolüne yardım eder.",
    category: "Diyabet",
    form: "Tablet",
    products: ["Jardiance", "Synjardy", "Empagliflozin", "Glyxambi"]
  },
  {
    ingredient: "Dapagliflozin",
    summary: "Tip 2 diyabette kan şekeri kontrolüne ve bazı kalp-böbrek hedeflerine yardım eder.",
    category: "Diyabet",
    form: "Tablet",
    products: ["Forxiga", "Xigduo", "Dapagliflozin", "Edistride"]
  },
  {
    ingredient: "İnsülin glarjin",
    summary: "Diyabette bazal insülin ihtiyacını karşılamak için uzun etkili insülin olarak kullanılır.",
    category: "Diyabet",
    form: "Enjeksiyon kalemi",
    products: ["Lantus", "Toujeo", "Abasaglar", "Basaglar"]
  },
  {
    ingredient: "Levotiroksin sodyum",
    summary: "Tiroid hormonu eksikliğinde eksik hormonun yerine konması için kullanılır.",
    category: "Tiroid",
    form: "Tablet",
    products: ["Euthyrox", "Levotiron", "Tefor", "Levotiroksin"]
  },
  {
    ingredient: "Sertralin",
    summary: "Depresyon, kaygı bozuklukları ve benzeri durumlarda serotonin dengesini etkiler.",
    category: "Ruh sağlığı",
    form: "Tablet",
    products: ["Selectra", "Seralin", "Serdep", "Sertralin", "Misol"]
  },
  {
    ingredient: "Essitalopram",
    summary: "Depresyon ve kaygı bozukluklarında kullanılan serotonin geri alım inhibitörüdür.",
    category: "Ruh sağlığı",
    form: "Tablet, damla",
    products: ["Eslorex", "Citoles", "Secita", "Esmax", "Essitalopram"]
  },
  {
    ingredient: "Fluoksetin",
    summary: "Depresyon, obsesif kompulsif bozukluk ve bazı kaygı durumlarında kullanılır.",
    category: "Ruh sağlığı",
    form: "Kapsül",
    products: ["Prozac", "Depreks", "Fulsac", "Fluoksetin", "Zedprex"]
  },
  {
    ingredient: "Duloksetin",
    summary: "Depresyon, kaygı ve bazı nöropatik ağrı durumlarında kullanılan antidepresandır.",
    category: "Ruh sağlığı",
    form: "Kapsül",
    products: ["Cymbalta", "Duxet", "Duloksetin", "Duloxx", "Duxalta"]
  },
  {
    ingredient: "Ketiapin",
    summary: "Bipolar bozukluk, şizofreni ve bazı depresyon tedavilerinde kullanılan antipsikotiktir.",
    category: "Ruh sağlığı",
    form: "Tablet, XR tablet",
    products: ["Seroquel", "Ketya", "Quet", "Ketiapin", "Quelept"]
  },
  {
    ingredient: "Metilfenidat",
    summary: "DEHB tedavisinde dikkat ve dürtü kontrolünü desteklemek için kullanılır.",
    category: "Sinir sistemi",
    form: "Tablet, uzatılmış salım tablet",
    products: ["Concerta", "Ritalin", "Medikinet", "Metilfenidat"]
  },
  {
    ingredient: "Pregabalin",
    summary: "Nöropatik ağrı, epilepsi ek tedavisi ve bazı kaygı bozukluklarında kullanılır.",
    category: "Sinir sistemi",
    form: "Kapsül",
    products: ["Lyrica", "Geralgine-P", "Pregabalin", "Prega", "Neurica"]
  },
  {
    ingredient: "Gabapentin",
    summary: "Nöropatik ağrı ve epilepsi tedavisinde sinir uyarılabilirliğini azaltmaya yardım eder.",
    category: "Sinir sistemi",
    form: "Kapsül, tablet",
    products: ["Neurontin", "Gabateva", "Gabapentin", "Gabaset", "Gabtin"]
  },
  {
    ingredient: "Betahistin",
    summary: "Baş dönmesi ve Meniere hastalığına bağlı denge yakınmalarında kullanılır.",
    category: "Kulak / denge",
    form: "Tablet",
    products: ["Betaserc", "Vasoserc", "Betahistin", "Betanorm", "Histaverin"]
  },
  {
    ingredient: "Sinnarizin",
    summary: "Baş dönmesi ve taşıt tutması gibi denge sistemi yakınmalarında kullanılır.",
    category: "Kulak / denge",
    form: "Tablet",
    products: ["Sibelium", "Stugeron", "Cinnarizin", "Sinaral"]
  },
  {
    ingredient: "Fusidik asit",
    summary: "Duyarlı bakterilerin neden olduğu yüzeysel cilt enfeksiyonlarında kullanılır.",
    category: "Cilt",
    form: "Krem, pomad",
    products: ["Fucicort", "Stafine", "Fucithalmic", "Fusix", "Fusidik Asit"]
  },
  {
    ingredient: "Mupirosin",
    summary: "Yüzeysel bakteriyel cilt enfeksiyonlarında lokal antibiyotik olarak kullanılır.",
    category: "Cilt",
    form: "Pomad, krem",
    products: ["Bactroban", "Mupiron", "Mupiderm", "Mupirosin"]
  },
  {
    ingredient: "İzotretinoin",
    summary: "Şiddetli akne tedavisinde yağ bezlerini ve iltihabı azaltmak için kullanılır.",
    category: "Cilt",
    form: "Kapsül",
    products: ["Roaccutane", "Zoretanin", "Aknetrent", "Acnegen", "İzotretinoin"]
  },
  {
    ingredient: "Asiklovir",
    summary: "Herpes virüsüne bağlı uçuk ve bazı viral enfeksiyonlarda kullanılır.",
    category: "Antiviral",
    form: "Krem, tablet, flakon",
    products: ["Zovirax", "Aklovir", "Asiviral", "Acyclovir", "Herpavir"]
  },
  {
    ingredient: "Valasiklovir",
    summary: "Uçuk, zona ve bazı herpes enfeksiyonlarında kullanılan antiviral tedavidir.",
    category: "Antiviral",
    form: "Tablet",
    products: ["Valtrex", "Valasiklovir", "Valcyte", "Valavir"]
  },
  {
    ingredient: "Demir III hidroksit polimaltoz",
    summary: "Demir eksikliği tedavisinde demir depolarını desteklemek için kullanılır.",
    category: "Vitamin / mineral",
    form: "Tablet, şurup, damla",
    products: ["Ferrum Hausmann", "Ferro Sanol", "Ferifer", "Maltofer", "FerroZinc"]
  },
  {
    ingredient: "Kolekalsiferol",
    summary: "D vitamini eksikliğinde kemik ve mineral metabolizmasını desteklemek için kullanılır.",
    category: "Vitamin / mineral",
    form: "Damla, ampul, kapsül",
    products: ["Devit-3", "D-Colefor", "D Vitamini", "Vigantol", "Monovit D3"]
  }
];

const supplementalMedicines = medicineFamilies.flatMap((family) =>
  family.products.map((product) => ({
    name: product,
    ingredient: family.ingredient,
    summary: family.summary,
    category: family.category,
    form: family.form,
    status: "Liste kaydı - doğrulayın"
  }))
);

function uniqueByName(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = normalize(item.name);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

let medicines = uniqueByName([...starterMedicines, ...supplementalMedicines]);

const elements = {
  searchInput: document.querySelector("#searchInput"),
  categoryFilter: document.querySelector("#categoryFilter"),
  sortSelect: document.querySelector("#sortSelect"),
  resetButton: document.querySelector("#resetButton"),
  resultCount: document.querySelector("#resultCount"),
  grid: document.querySelector("#medicineGrid"),
  template: document.querySelector("#medicineTemplate"),
  csvInput: document.querySelector("#csvInput")
};

function normalize(value) {
  return String(value || "")
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getCategories() {
  return ["Tümü", ...new Set(medicines.map((item) => item.category).sort((a, b) => a.localeCompare(b, "tr")))];
}

function populateCategories() {
  const current = elements.categoryFilter.value || "Tümü";
  elements.categoryFilter.innerHTML = "";

  getCategories().forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    elements.categoryFilter.append(option);
  });

  elements.categoryFilter.value = getCategories().includes(current) ? current : "Tümü";
}

function getFilteredMedicines() {
  const term = normalize(elements.searchInput.value);
  const category = elements.categoryFilter.value;
  const sortBy = elements.sortSelect.value;

  return medicines
    .filter((item) => {
      const haystack = normalize(`${item.name} ${item.ingredient} ${item.summary} ${item.category} ${item.form}`);
      const matchesTerm = !term || haystack.includes(term);
      const matchesCategory = category === "Tümü" || item.category === category;
      return matchesTerm && matchesCategory;
    })
    .sort((a, b) => {
      const fieldMap = {
        name: "name",
        category: "category",
        ingredient: "ingredient"
      };
      return a[fieldMap[sortBy]].localeCompare(b[fieldMap[sortBy]], "tr");
    });
}

function renderMedicines() {
  const filtered = getFilteredMedicines();
  elements.resultCount.textContent = filtered.length;
  elements.grid.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "Bu arama için kayıt bulunamadı. Yazımı sadeleştirerek veya kategori filtresini kaldırarak tekrar deneyin.";
    elements.grid.append(empty);
    return;
  }

  filtered.forEach((medicine) => {
    const node = elements.template.content.cloneNode(true);
    node.querySelector("h2").textContent = medicine.name;
    node.querySelector(".category").textContent = medicine.category;
    node.querySelector(".status").textContent = medicine.status || "Kontrol gerekli";
    node.querySelector(".ingredient").textContent = medicine.ingredient;
    node.querySelector(".form").textContent = medicine.form || "Belirtilmedi";
    node.querySelector(".summary").textContent = medicine.summary;
    elements.grid.append(node);
  });
}

function resetFilters() {
  elements.searchInput.value = "";
  elements.categoryFilter.value = "Tümü";
  elements.sortSelect.value = "name";
  renderMedicines();
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let insideQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"' && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === "," && !insideQuotes) {
      row.push(cell.trim());
      cell = "";
    } else if ((char === "\n" || char === "\r") && !insideQuotes) {
      if (cell || row.length) {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = "";
      }
      if (char === "\r" && next === "\n") index += 1;
    } else {
      cell += char;
    }
  }

  if (cell || row.length) {
    row.push(cell.trim());
    rows.push(row);
  }

  return rows;
}

function importCsv(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const rows = parseCsv(reader.result);
    const headers = rows.shift()?.map((header) => normalize(header)) || [];
    const required = ["name", "ingredient", "summary", "category"];

    if (!required.every((key) => headers.includes(key))) {
      alert("CSV dosyasında name, ingredient, summary ve category kolonları olmalı.");
      return;
    }

    const imported = rows
      .map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index] || ""])))
      .filter((item) => item.name && item.ingredient && item.summary && item.category)
      .map((item) => ({
        name: item.name,
        ingredient: item.ingredient,
        summary: item.summary,
        category: item.category,
        form: item.form || "Belirtilmedi",
        status: item.status || "CSV kaydı"
      }));

    medicines = [...imported, ...starterMedicines];
    populateCategories();
    renderMedicines();
  };
  reader.readAsText(file, "utf-8");
}

elements.searchInput.addEventListener("input", renderMedicines);
elements.categoryFilter.addEventListener("change", renderMedicines);
elements.sortSelect.addEventListener("change", renderMedicines);
elements.resetButton.addEventListener("click", resetFilters);
elements.csvInput.addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (file) importCsv(file);
});

populateCategories();
renderMedicines();

'use strict';
/* ------------------------------------------------------------------
   TravelLab v2 — static reference data
   ------------------------------------------------------------------ */
window.LANGS = [
  {code:"ko",    name:"한국어",        flag:"🇰🇷", cur:"KRW", intl:"ko-KR", dir:"ltr", tripHost:"kr.trip.com", klook:"ko",    agoda:"ko-kr", booking:"ko",    defOrigin:"ICN", loc:"ko"},
  {code:"en",    name:"English",       flag:"🇺🇸", cur:"USD", intl:"en-US", dir:"ltr", tripHost:"www.trip.com",klook:"en",    agoda:"en-us", booking:"en-us", defOrigin:"JFK", loc:"en"},
  {code:"ja",    name:"日本語",         flag:"🇯🇵", cur:"JPY", intl:"ja-JP", dir:"ltr", tripHost:"jp.trip.com", klook:"ja",    agoda:"ja-jp", booking:"ja",    defOrigin:"NRT", loc:"ja"},
  {code:"zh-CN", name:"中文(简体)",     flag:"🇨🇳", cur:"CNY", intl:"zh-CN", dir:"ltr", tripHost:"www.trip.com",klook:"zh-CN", agoda:"zh-cn", booking:"zh-cn", defOrigin:"PVG", loc:"zh-CN"},
  {code:"zh-TW", name:"中文(繁體)",     flag:"🇹🇼", cur:"TWD", intl:"zh-TW", dir:"ltr", tripHost:"tw.trip.com", klook:"zh-TW", agoda:"zh-tw", booking:"zh-tw", defOrigin:"TPE", loc:"zh-TW"},
  {code:"es",    name:"Español",       flag:"🇪🇸", cur:"EUR", intl:"es-ES", dir:"ltr", tripHost:"es.trip.com", klook:"es",    agoda:"es-es", booking:"es",    defOrigin:"MAD", loc:"es"},
  {code:"fr",    name:"Français",      flag:"🇫🇷", cur:"EUR", intl:"fr-FR", dir:"ltr", tripHost:"fr.trip.com", klook:"fr",    agoda:"fr-fr", booking:"fr",    defOrigin:"CDG", loc:"fr"},
  {code:"de",    name:"Deutsch",       flag:"🇩🇪", cur:"EUR", intl:"de-DE", dir:"ltr", tripHost:"de.trip.com", klook:"de",    agoda:"de-de", booking:"de",    defOrigin:"FRA", loc:"de"},
  {code:"it",    name:"Italiano",      flag:"🇮🇹", cur:"EUR", intl:"it-IT", dir:"ltr", tripHost:"it.trip.com", klook:"it",    agoda:"it-it", booking:"it",    defOrigin:"FCO", loc:"it"},
  {code:"pt",    name:"Português",     flag:"🇧🇷", cur:"USD", intl:"pt-BR", dir:"ltr", tripHost:"www.trip.com",klook:"pt",    agoda:"pt-br", booking:"pt-br", defOrigin:"GRU", loc:"pt"},
  {code:"vi",    name:"Tiếng Việt",    flag:"🇻🇳", cur:"VND", intl:"vi-VN", dir:"ltr", tripHost:"vn.trip.com", klook:"vi",    agoda:"vi-vn", booking:"vi",    defOrigin:"SGN", loc:"vi"},
  {code:"th",    name:"ภาษาไทย",       flag:"🇹🇭", cur:"THB", intl:"th-TH", dir:"ltr", tripHost:"th.trip.com", klook:"th",    agoda:"th-th", booking:"th",    defOrigin:"BKK", loc:"th"},
  {code:"id",    name:"Bahasa Indonesia",flag:"🇮🇩",cur:"IDR", intl:"id-ID", dir:"ltr", tripHost:"id.trip.com", klook:"id",    agoda:"id-id", booking:"id",    defOrigin:"CGK", loc:"id"},
  {code:"ms",    name:"Bahasa Melayu", flag:"🇲🇾", cur:"MYR", intl:"ms-MY", dir:"ltr", tripHost:"my.trip.com", klook:"ms",    agoda:"ms-my", booking:"ms",    defOrigin:"KUL", loc:"ms"},
  {code:"tl",    name:"Filipino",      flag:"🇵🇭", cur:"PHP", intl:"fil-PH",dir:"ltr", tripHost:"ph.trip.com", klook:"tl",    agoda:"en-ph", booking:"en-us", defOrigin:"MNL", loc:"tl"},
  {code:"ar",    name:"العربية",        flag:"🇸🇦", cur:"USD", intl:"ar-SA", dir:"rtl", tripHost:"www.trip.com",klook:"ar",    agoda:"ar-sa", booking:"ar",    defOrigin:"DXB", loc:"ar"},
  {code:"hi",    name:"हिन्दी",         flag:"🇮🇳", cur:"INR", intl:"hi-IN", dir:"ltr", tripHost:"in.trip.com", klook:"hi",    agoda:"hi-in", booking:"hi",    defOrigin:"DEL", loc:"hi"},
  {code:"ru",    name:"Русский",       flag:"🇷🇺", cur:"USD", intl:"ru-RU", dir:"ltr", tripHost:"ru.trip.com", klook:"ru",    agoda:"ru-ru", booking:"ru",    defOrigin:"SVO", loc:"ru"},
  {code:"tr",    name:"Türkçe",        flag:"🇹🇷", cur:"TRY", intl:"tr-TR", dir:"ltr", tripHost:"tr.trip.com", klook:"tr",    agoda:"tr-tr", booking:"tr",    defOrigin:"IST", loc:"tr"},
  {code:"nl",    name:"Nederlands",    flag:"🇳🇱", cur:"EUR", intl:"nl-NL", dir:"ltr", tripHost:"nl.trip.com", klook:"nl",    agoda:"nl-nl", booking:"nl",    defOrigin:"AMS", loc:"nl"}
];

/* KRW → currency (indicative fixed rates, for planning estimates only) */
window.RATES = {KRW:1, USD:0.00072, JPY:0.112, CNY:0.0052, TWD:0.0233, EUR:0.00068, VND:18.6, THB:0.0258, IDR:11.7, MYR:0.0032, PHP:0.041, INR:0.061, TRY:0.028, RUB:0.068};

/* Popular destination catalogue.
   flight = round-trip airfare per person (KRW, reference)
   hotel  = per room per night (KRW, mid 4-star reference)
   daily  = food + local transport + tours per person per day (KRW) */
window.DEST_BASE = [
  {id:"danang",       flag:"🇻🇳", country:"vietnam",   flight:420000,  hotel:160000, daily:95000,  cityId:1356,  trip:"dad", sky:"dad", klook:"Da Nang",       kslug:"c74-da-nang",           en:"Da Nang"},
  {id:"hanoi",        flag:"🇻🇳", country:"vietnam",   flight:450000,  hotel:150000, daily:90000,  cityId:286,   trip:"han", sky:"han", klook:"Hanoi",         kslug:"c34-hanoi",             en:"Hanoi"},
  {id:"phuquoc",      flag:"🇻🇳", country:"vietnam",   flight:480000,  hotel:200000, daily:95000,  cityId:5649,  trip:"pqc", sky:"pqc", klook:"Phu Quoc",      kslug:"c130-phu-quoc",         en:"Phu Quoc"},
  {id:"bangkok",      flag:"🇹🇭", country:"thailand",  flight:430000,  hotel:140000, daily:90000,  cityId:359,   trip:"bkk", sky:"bkk", klook:"Bangkok",       kslug:"c4-bangkok",            en:"Bangkok"},
  {id:"samui",        flag:"🇹🇭", country:"thailand",  flight:560000,  hotel:230000, daily:110000, cityId:1229,  trip:"usm", sky:"usm", klook:"Koh Samui",     kslug:"c702414-koh-samui",     en:"Koh Samui"},
  {id:"bali",         flag:"🇮🇩", country:"indonesia", flight:620000,  hotel:180000, daily:100000, cityId:723,   trip:"dps", sky:"dps", klook:"Bali",          kslug:"c8-bali",               en:"Bali"},
  {id:"kotakinabalu", flag:"🇲🇾", country:"malaysia",  flight:550000,  hotel:190000, daily:100000, cityId:1393,  trip:"bki", sky:"bki", klook:"Kota Kinabalu", kslug:"c364959-kota-kinabalu", en:"Kota Kinabalu"},
  {id:"singapore",    flag:"🇸🇬", country:"singapore", flight:650000,  hotel:320000, daily:130000, cityId:73,    trip:"sin", sky:"sin", klook:"Singapore",     kslug:"c6-singapore",          en:"Singapore"},
  {id:"tokyo",        flag:"🇯🇵", country:"japan",     flight:380000,  hotel:260000, daily:140000, cityId:228,   trip:"tyo", sky:"tyo", klook:"Tokyo",         kslug:"c28-tokyo",             en:"Tokyo"},
  {id:"osaka",        flag:"🇯🇵", country:"japan",     flight:350000,  hotel:230000, daily:130000, cityId:219,   trip:"osa", sky:"osa", klook:"Osaka",         kslug:"c29-osaka",             en:"Osaka"},
  {id:"fukuoka",      flag:"🇯🇵", country:"japan",     flight:260000,  hotel:180000, daily:115000, cityId:248,   trip:"fuk", sky:"fuk", klook:"Fukuoka",       kslug:"c5209-fukuoka",         en:"Fukuoka"},
  {id:"taipei",       flag:"🇹🇼", country:"taiwan",    flight:330000,  hotel:180000, daily:110000, cityId:617,   trip:"tpe", sky:"tpe", klook:"Taipei",        kslug:"c19-taipei",            en:"Taipei"},
  {id:"paris",        flag:"🇫🇷", country:"france",    flight:1250000, hotel:330000, daily:180000, cityId:192,   trip:"par", sky:"par", klook:"Paris",         kslug:"c107-paris",            en:"Paris"},
  {id:"barcelona",    flag:"🇪🇸", country:"spain",     flight:1300000, hotel:280000, daily:170000, cityId:40795, trip:"bcn", sky:"bcn", klook:"Barcelona",     kslug:"c108-barcelona",        en:"Barcelona"},
  {id:"rome",         flag:"🇮🇹", country:"italy",     flight:1280000, hotel:280000, daily:170000, cityId:343,   trip:"rom", sky:"rom", klook:"Rome",          kslug:"c92-rome",              en:"Rome"},
  {id:"istanbul",     flag:"🇹🇷", country:"turkiye",   flight:1150000, hotel:200000, daily:130000, cityId:532,   trip:"ist", sky:"ist", klook:"Istanbul",      kslug:"c186-istanbul",         en:"Istanbul"},
  {id:"newyork",      flag:"🇺🇸", country:"usa",       flight:1650000, hotel:380000, daily:210000, cityId:633,   trip:"nyc", sky:"nyc", klook:"New York",      kslug:"c93-new-york",          en:"New York"}
];

/* Spot names: CJK localised, default Latin names used for other languages (place names). */
window.SPOTS = {
  danang:       {default:["My Khe Beach","Hoi An Ancient Town","Ba Na Hills","Han Market"], ko:["미케 비치","호이안 구시가지","바나힐","한시장"], ja:["ミーケビーチ","ホイアン旧市街","バーナーヒルズ","ハン市場"], "zh-CN":["美溪海滩","会安古镇","巴拿山","韩市场"], "zh-TW":["美溪海灘","會安古鎮","巴拿山","韓市場"]},
  hanoi:        {default:["Hoan Kiem Lake","Old Quarter","Halong Bay Cruise","Temple of Literature"], ko:["호안끼엠 호수","구시가지","하롱베이 유람선","문묘"], ja:["ホアンキエム湖","旧市街","ハロン湾クルーズ","文廟"], "zh-CN":["还剑湖","老城区","下龙湾游船","文庙"], "zh-TW":["還劍湖","老城區","下龍灣遊船","文廟"]},
  phuquoc:      {default:["Long Beach","Duong Dong Night Market","Sao Beach","Hon Thom Cable Car"], ko:["롱비치","즈엉동 야시장","사오비치","혼톰 케이블카"], ja:["ロンビーチ","ズオンドン夜市","サオビーチ","ホントムケーブルカー"], "zh-CN":["长滩","阳东夜市","星滩","香岛缆车"], "zh-TW":["長灘","陽東夜市","星灘","香島纜車"]},
  bangkok:      {default:["Grand Palace","Wat Arun","Chatuchak Market","Chao Phraya River"], ko:["왕궁","왓아룬","짜뚜짝 시장","짜오프라야강"], ja:["王宮","ワット・アルン","チャトゥチャック市場","チャオプラヤー川"], "zh-CN":["大皇宫","黎明寺","乍都乍市场","湄南河"], "zh-TW":["大皇宮","黎明寺","恰圖恰市集","湄南河"]},
  samui:        {default:["Chaweng Beach","Fisherman's Village","Big Buddha Temple","Ang Thong Marine Park"], ko:["차웽 비치","피셔맨스 빌리지","빅부다 사원","앙통 해양공원"], ja:["チャウエンビーチ","フィッシャーマンズビレッジ","ビッグブッダ寺院","アントン海洋公園"], "zh-CN":["查汶海滩","渔人村","大佛寺","安通国家海洋公园"], "zh-TW":["查汶海灘","漁人村","大佛寺","安通國家海洋公園"]},
  bali:         {default:["Ubud Rice Terraces","Tanah Lot Temple","Uluwatu Cliff","Seminyak Beach"], ko:["우붓 계단식 논","타나롯 사원","울루와투 절벽","스미냑 해변"], ja:["ウブドの棚田","タナロット寺院","ウルワツ断崖","スミニャックビーチ"], "zh-CN":["乌布梯田","海神庙","乌鲁瓦图断崖","水明漾海滩"], "zh-TW":["烏布梯田","海神廟","烏魯瓦圖斷崖","水明漾海灘"]},
  kotakinabalu: {default:["Tanjung Aru Beach","Gaya Street","Signal Hill","Tunku Abdul Rahman Park"], ko:["탄중아루 해변","가야 스트리트","시그널 힐","툰쿠 압둘 라만 공원"], ja:["タンジュンアルビーチ","ガヤストリート","シグナルヒル","トゥンク・アブドゥル・ラーマン公園"], "zh-CN":["丹绒亚路海滩","加雅街","信号山","东姑阿都拉曼公园"], "zh-TW":["丹絨亞路海灘","加雅街","訊號山","東姑阿都拉曼公園"]},
  singapore:    {default:["Marina Bay Sands","Gardens by the Bay","Sentosa Island","Merlion Park"], ko:["마리나베이 샌즈","가든스 바이 더 베이","센토사섬","멀라이언 파크"], ja:["マリーナベイ・サンズ","ガーデンズ・バイ・ザ・ベイ","セントーサ島","マーライオン公園"], "zh-CN":["滨海湾金沙","滨海湾花园","圣淘沙岛","鱼尾狮公园"], "zh-TW":["濱海灣金沙","濱海灣花園","聖淘沙島","魚尾獅公園"]},
  tokyo:        {default:["Senso-ji Temple","Shibuya Crossing","Tokyo Skytree","Meiji Shrine"], ko:["센소지","시부야 스크램블 교차로","도쿄 스카이트리","메이지 신궁"], ja:["浅草寺","渋谷スクランブル交差点","東京スカイツリー","明治神宮"], "zh-CN":["浅草寺","涩谷十字路口","东京晴空塔","明治神宫"], "zh-TW":["淺草寺","澀谷十字路口","東京晴空塔","明治神宮"]},
  osaka:        {default:["Dotonbori","Osaka Castle","Fushimi Inari Shrine","Arashiyama"], ko:["도톤보리","오사카성","후시미 이나리 신사","아라시야마"], ja:["道頓堀","大阪城","伏見稲荷大社","嵐山"], "zh-CN":["道顿堀","大阪城","伏见稻荷大社","岚山"], "zh-TW":["道頓堀","大阪城","伏見稻荷大社","嵐山"]},
  fukuoka:      {default:["Ohori Park","Hakata Station","Momochi Beach","Canal City"], ko:["오호리 공원","하카타역","모모치 해변","캐널시티"], ja:["大濠公園","博多駅","ももち海岸","キャナルシティ"], "zh-CN":["大濠公园","博多站","百道海滩","博多运河城"], "zh-TW":["大濠公園","博多站","百道海灘","博多運河城"]},
  taipei:       {default:["Taipei 101","Ximending","Jiufen Old Street","Shilin Night Market"], ko:["타이베이 101","시먼딩","지우펀","스린 야시장"], ja:["台北101","西門町","九份老街","士林夜市"], "zh-CN":["台北101","西门町","九份老街","士林夜市"], "zh-TW":["台北101","西門町","九份老街","士林夜市"]},
  paris:        {default:["Eiffel Tower","Louvre Museum","Montmartre","Seine River Cruise"], ko:["에펠탑","루브르 박물관","몽마르트르","센강 유람선"], ja:["エッフェル塔","ルーブル美術館","モンマルトル","セーヌ川クルーズ"], "zh-CN":["埃菲尔铁塔","卢浮宫","蒙马特高地","塞纳河游船"], "zh-TW":["艾菲爾鐵塔","羅浮宮","蒙馬特高地","塞納河遊船"]},
  barcelona:    {default:["Sagrada Familia","Park Güell","La Rambla","Barceloneta Beach"], ko:["사그라다 파밀리아","구엘 공원","라 람블라스","바르셀로네타 해변"], ja:["サグラダ・ファミリア","グエル公園","ラ・ランブラス通り","バルセロネータビーチ"], "zh-CN":["圣家堂","古埃尔公园","兰布拉大道","巴塞罗内塔海滩"], "zh-TW":["聖家堂","奎爾公園","蘭布拉大道","巴塞羅內塔海灘"]},
  rome:         {default:["Colosseum","Trevi Fountain","Pantheon","St. Peter's Basilica"], ko:["콜로세움","트레비 분수","판테온","성 베드로 대성당"], ja:["コロッセオ","トレビの泉","パンテオン","サン・ピエトロ大聖堂"], "zh-CN":["斗兽场","特雷维喷泉","万神殿","圣彼得大教堂"], "zh-TW":["羅馬競技場","特雷維噴泉","萬神殿","聖彼得大教堂"]},
  istanbul:     {default:["Hagia Sophia","Blue Mosque","Grand Bazaar","Bosphorus Cruise"], ko:["아야 소피아","블루 모스크","그랜드 바자르","보스포러스 유람선"], ja:["アヤソフィア","ブルーモスク","グランドバザール","ボスポラス海峡クルーズ"], "zh-CN":["圣索菲亚大教堂","蓝色清真寺","大巴扎","博斯普鲁斯海峡游船"], "zh-TW":["聖索菲亞大教堂","藍色清真寺","大巴扎","博斯普魯斯海峽遊船"]},
  newyork:      {default:["Times Square","Central Park","Statue of Liberty","Brooklyn Bridge"], ko:["타임스퀘어","센트럴 파크","자유의 여신상","브루클린 브리지"], ja:["タイムズスクエア","セントラルパーク","自由の女神","ブルックリン橋"], "zh-CN":["时代广场","中央公园","自由女神像","布鲁克林大桥"], "zh-TW":["時代廣場","中央公園","自由女神像","布魯克林大橋"]}
};

/* Origin airports / cities.  code = IATA, sky = Skyscanner city code, trip = Trip.com dcity code */
window.ORIGINS = [
  {code:"ICN", name:"Seoul Incheon", flag:"🇰🇷", sky:"icn", trip:"sel", al:["인천","서울","Incheon","Seoul","仁川","首尔","首爾","ソウル","Инчхон","Сеул"]},
  {code:"GMP", name:"Seoul Gimpo", flag:"🇰🇷", sky:"gmp", trip:"sel", al:["김포","인천","서울","Gimpo"]},
  {code:"PUS", name:"Busan Gimhae", flag:"🇰🇷", sky:"pus", trip:"pus", al:["부산","김해","Busan","Gimhae"]},
  {code:"TAE", name:"Daegu", flag:"🇰🇷", sky:"tae", trip:"tae", al:["대구","Daegu"]},
  {code:"CJJ", name:"Cheongju", flag:"🇰🇷", sky:"cjj", trip:"cju", al:["청주","Cheongju"]},
  {code:"MWX", name:"Muan", flag:"🇰🇷", sky:"mwx", trip:"mwx", al:["무안","Muan"]},
  {code:"CJU", name:"Jeju", flag:"🇰🇷", sky:"cju", trip:"cju", al:["제주","Jeju"]},
  {code:"NRT", name:"Tokyo Narita", flag:"🇯🇵", sky:"tyo", trip:"tyo", al:["나리타","도쿄"," Tokyo","Narita","成田","東京","Токио","Токио"]},
  {code:"HND", name:"Tokyo Haneda", flag:"🇯🇵", sky:"tyo", trip:"tyo", al:["하네다","도쿄","Haneda"]},
  {code:"KIX", name:"Osaka Kansai", flag:"🇯🇵", sky:"osa", trip:"osa", al:["간사이","오사카","Osaka","Kansai","関西","大阪"]},
  {code:"FUK", name:"Fukuoka", flag:"🇯🇵", sky:"fuk", trip:"fuk", al:["후쿠오카","Fukuoka","福岡"]},
  {code:"CTS", name:"Sapporo New Chitose", flag:"🇯🇵", sky:"cts", trip:"spk", al:["삿포로","Sapporo"]},
  {code:"NGO", name:"Nagoya Chubu", flag:"🇯🇵", sky:"ngo", trip:"ngo", al:["나고야","Nagoya"]},
  {code:"PEK", name:"Beijing Capital", flag:"🇨🇳", sky:"bjx", trip:"bjx", al:["베이징","북경","Beijing","北京"]},
  {code:"PVG", name:"Shanghai Pudong", flag:"🇨🇳", sky:"sha", trip:"sha", al:["상하이","상해","Shanghai","上海"]},
  {code:"CAN", name:"Guangzhou", flag:"🇨🇳", sky:"can", trip:"can", al:["광저우","Guangzhou","广州"]},
  {code:"HKG", name:"Hong Kong", flag:"🇭🇰", sky:"hkg", trip:"hkg", al:["홍콩","Hong Kong","香港"]},
  {code:"TPE", name:"Taipei Taoyuan", flag:"🇹🇼", sky:"tpe", trip:"tpe", al:["타이베이","대만","Taipei","台北"]},
  {code:"KHH", name:"Kaohsiung", flag:"🇹🇼", sky:"khh", trip:"khh", al:["가오슝","Kaohsiung","高雄"]},
  {code:"SIN", name:"Singapore Changi", flag:"🇸🇬", sky:"sin", trip:"sin", al:["싱가포르","Singapore","新加坡","シンガポール"]},
  {code:"BKK", name:"Bangkok Suvarnabhumi", flag:"🇹🇭", sky:"bkk", trip:"bkk", al:["방콕","Bangkok","กรุงเทพ"]},
  {code:"DMK", name:"Bangkok Don Mueang", flag:"🇹🇭", sky:"bkk", trip:"bkk", al:["돈무앙","Don Mueang"]},
  {code:"HKT", name:"Phuket", flag:"🇹🇭", sky:"hkt", trip:"hkt", al:["푸켓","Phuket"]},
  {code:"CNX", name:"Chiang Mai", flag:"🇹🇭", sky:"cnx", trip:"cnx", al:["치앙마이","Chiang Mai"]},
  {code:"HAN", name:"Hanoi Noi Bai", flag:"🇻🇳", sky:"han", trip:"han", al:["하노이","Hanoi","Hà Nội"]},
  {code:"SGN", name:"Ho Chi Minh Tan Son Nhat", flag:"🇻🇳", sky:"sgn", trip:"sgn", al:["호치민","Ho Chi Minh","Saigon"]},
  {code:"DAD", name:"Da Nang", flag:"🇻🇳", sky:"dad", trip:"dad", al:["다낭","Da Nang","Đà Nẵng"]},
  {code:"PQC", name:"Phu Quoc", flag:"🇻🇳", sky:"pqc", trip:"pqc", al:["푸꾸옥","Phu Quoc"]},
  {code:"KUL", name:"Kuala Lumpur", flag:"🇲🇾", sky:"kul", trip:"kul", al:["쿠알라룸푸르","Kuala Lumpur"]},
  {code:"BKI", name:"Kota Kinabalu", flag:"🇲🇾", sky:"bki", trip:"bki", al:["코타키나발루","Kota Kinabalu"]},
  {code:"PEN", name:"Penang", flag:"🇲🇾", sky:"pen", trip:"pen", al:["페낭","Penang"]},
  {code:"CGK", name:"Jakarta Soekarno-Hatta", flag:"🇮🇩", sky:"jkt", trip:"jkt", al:["자카르타","Jakarta"]},
  {code:"DPS", name:"Bali Denpasar", flag:"🇮🇩", sky:"dps", trip:"dps", al:["발리","덴파사르","Bali","Denpasar"]},
  {code:"SUB", name:"Surabaya", flag:"🇮🇩", sky:"sub", trip:"sub", al:["수라바야","Surabaya"]},
  {code:"MNL", name:"Manila", flag:"🇵🇭", sky:"mnl", trip:"mnl", al:["마닐라","Manila"]},
  {code:"CEB", name:"Cebu", flag:"🇵🇭", sky:"ceb", trip:"ceb", al:["세부","Cebu"]},
  {code:"DEL", name:"Delhi", flag:"🇮🇳", sky:"del", trip:"del", al:["델리","Delhi","दिल्ली"]},
  {code:"BOM", name:"Mumbai", flag:"🇮🇳", sky:"bom", trip:"bom", al:["뭄바이","Mumbai","मुंबई"]},
  {code:"DXB", name:"Dubai", flag:"🇦🇪", sky:"dxb", trip:"dxb", al:["두바이","Dubai","دبي"]},
  {code:"DOH", name:"Doha", flag:"🇶🇦", sky:"doh", trip:"doh", al:["도하","Doha"]},
  {code:"IST", name:"Istanbul", flag:"🇹🇷", sky:"ist", trip:"ist", al:["이스탄불","Istanbul","İstanbul"]},
  {code:"SVO", name:"Moscow Sheremetyevo", flag:"🇷🇺", sky:"mow", trip:"mow", al:["모스크바","Moscow","Москва"]},
  {code:"LHR", name:"London Heathrow", flag:"🇬🇧", sky:"lon", trip:"lon", al:["런던","London"]},
  {code:"CDG", name:"Paris Charles de Gaulle", flag:"🇫🇷", sky:"par", trip:"par", al:["파리","Paris"]},
  {code:"FRA", name:"Frankfurt", flag:"🇩🇪", sky:"fra", trip:"fra", al:["프랑크푸르트","Frankfurt"]},
  {code:"AMS", name:"Amsterdam Schiphol", flag:"🇳🇱", sky:"ams", trip:"ams", al:["암스테르담","Amsterdam","Schiphol"]},
  {code:"MAD", name:"Madrid Barajas", flag:"🇪🇸", sky:"mad", trip:"mad", al:["마드리드","Madrid"]},
  {code:"BCN", name:"Barcelona", flag:"🇪🇸", sky:"bcn", trip:"bcn", al:["바르셀로나","Barcelona"]},
  {code:"FCO", name:"Rome Fiumicino", flag:"🇮🇹", sky:"rom", trip:"rom", al:["로마","Rome","Roma"]},
  {code:"ZRH", name:"Zurich", flag:"🇨🇭", sky:"zrh", trip:"zrh", al:["취리히","Zurich"]},
  {code:"VIE", name:"Vienna", flag:"🇦🇹", sky:"vie", trip:"vie", al:["빈","Vienna","Wien"]},
  {code:"JFK", name:"New York JFK", flag:"🇺🇸", sky:"nyc", trip:"nyc", al:["뉴욕","New York"]},
  {code:"LAX", name:"Los Angeles", flag:"🇺🇸", sky:"lax", trip:"lax", al:["로스앤젤레스","Los Angeles","LA"]},
  {code:"SFO", name:"San Francisco", flag:"🇺🇸", sky:"sfo", trip:"sfo", al:["샌프란시스코","San Francisco"]},
  {code:"ORD", name:"Chicago O'Hare", flag:"🇺🇸", sky:"chi", trip:"chi", al:["시카고","Chicago"]},
  {code:"YYZ", name:"Toronto", flag:"🇨🇦", sky:"yto", trip:"yto", al:["토론토","Toronto"]},
  {code:"YVR", name:"Vancouver", flag:"🇨🇦", sky:"yvr", trip:"yvr", al:["밴쿠버","Vancouver"]},
  {code:"SYD", name:"Sydney", flag:"🇦🇺", sky:"syd", trip:"syd", al:["시드니","Sydney"]},
  {code:"MEL", name:"Melbourne", flag:"🇦🇺", sky:"mel", trip:"mel", al:["멜버른","Melbourne"]},
  {code:"AKL", name:"Auckland", flag:"🇳🇿", sky:"akl", trip:"akl", al:["오클랜드","Auckland"]},
  {code:"GRU", name:"São Paulo", flag:"🇧🇷", sky:"sao", trip:"sao", al:["상파울루","São Paulo","Sao Paulo"]},
  {code:"MEX", name:"Mexico City", flag:"🇲🇽", sky:"mex", trip:"mex", al:["멕시코시티","Mexico City"]},
  {code:"CAI", name:"Cairo", flag:"🇪🇬", sky:"cai", trip:"cai", al:["카이로","Cairo","القاهرة"]},
  {code:"JNB", name:"Johannesburg", flag:"🇿🇦", sky:"jnb", trip:"jnb", al:["요하네스버그","Johannesburg"]}
];

/* Airline brands (names stay as brands across languages) */
window.AIRLINES = ["Korean Air","Asiana Airlines","Jeju Air","T\'way Air","Jin Air","ANA","JAL","Singapore Airlines","AirAsia","VietJet Air","Thai Airways","Emirates","Qatar Airways","Lufthansa","Air France","KLM","British Airways","Turkish Airlines"];

/* Coupang Partners (한국어 모드 전용 · 검증된 제휴 단축 링크) */
window.COUPANG = [
  {key:"cpWaterproof", url:"https://link.coupang.com/a/jJOTXhf70u"},
  {key:"cpAdapter",    url:"https://link.coupang.com/a/jJOTXlWl3Y"},
  {key:"cpPouch",      url:"https://link.coupang.com/a/jJOTXtnIVU"}
];

/* Decorative destination emojis (render consistently on Windows/Linux where flag emojis show as letters) */
window.DEST_EMOJI = {vietnam:"🏮", thailand:"🛕", indonesia:"🌋", malaysia:"🌇", singapore:"🌉", japan:"⛩️", taiwan:"🧋", france:"🗼", spain:"🏛️", italy:"🏟️", turkiye:"🕌", usa:"🗽"};

/* LinkPrice affiliates (승인 2026-12-25): Agoda & USIMSA eSIM */
window.AGODA_AFF = "https://lpweb.kr/click.php?m=agoda&a=A100712856&l=0000";
window.USIMSA_AFF = "https://lpweb.kr/click.php?m=usimsa&a=A100712856&l=0000";

window.TRIP_AFF = {Allianceid:"11823883", SID:"339054304", trip_sub1:"", trip_sub3:"D22593034"};
window.KLOOK_AFF = {aid:"149854", aff_adid:"1702548"};

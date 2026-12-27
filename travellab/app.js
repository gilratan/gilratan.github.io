'use strict';
const LANGS=[{"code": "ko", "name": "한국어", "cur": "KRW", "rate": 1}, {"code": "en", "name": "English", "cur": "USD", "rate": 0.00072}, {"code": "ja", "name": "日本語", "cur": "JPY", "rate": 0.11}, {"code": "zh-CN", "name": "中文简体", "cur": "CNY", "rate": 0.0052}, {"code": "zh-TW", "name": "中文繁體", "cur": "TWD", "rate": 0.023}, {"code": "es", "name": "Español", "cur": "EUR", "rate": 0.00066}, {"code": "fr", "name": "Français", "cur": "EUR", "rate": 0.00066}, {"code": "de", "name": "Deutsch", "cur": "EUR", "rate": 0.00066}, {"code": "it", "name": "Italiano", "cur": "EUR", "rate": 0.00066}, {"code": "pt", "name": "Português", "cur": "USD", "rate": 0.00072}, {"code": "vi", "name": "Tiếng Việt", "cur": "VND", "rate": 18}, {"code": "th", "name": "ภาษาไทย", "cur": "THB", "rate": 0.026}, {"code": "id", "name": "Bahasa Indonesia", "cur": "IDR", "rate": 11.5}, {"code": "ms", "name": "Bahasa Melayu", "cur": "MYR", "rate": 0.0034}, {"code": "fil", "name": "Filipino", "cur": "PHP", "rate": 0.042}, {"code": "ar", "name": "العربية", "cur": "USD", "rate": 0.00072}, {"code": "hi", "name": "हिन्दी", "cur": "INR", "rate": 0.06}, {"code": "ru", "name": "Русский", "cur": "USD", "rate": 0.00072}, {"code": "tr", "name": "Türkçe", "cur": "TRY", "rate": 0.025}, {"code": "nl", "name": "Nederlands", "cur": "EUR", "rate": 0.00066}];
const I18N={"ko": {"subtitle": "글로벌 여행 가이드", "heroTitle": "전 세계 어디든, 나만의 여행 일정", "heroText": "혼자, 커플, 친구, 가족, 효도, 비즈니스까지. 여행지를 고르면 일정과 예약 연결을 한 번에 만듭니다.", "plan": "여행 조건", "from": "출발 공항/도시", "destinations": "여행지", "addDest": "+ 여행지 추가", "remove": "삭제", "date": "출발일", "nights": "박", "people": "인원", "purpose": "여행 목적", "budget": "총 예산", "outbound": "가는 편", "inbound": "오는 편", "timeSlot": "출발 시간대", "airline": "항공사", "airlinePh": "항공사 직접 입력", "generate": "맞춤 일정 만들기", "itinerary": "맞춤 일정표", "day": "일차", "move": "이동", "intro": "여행지 소개", "booking": "가격 비교·예약 연결", "disclosure": "일부 링크는 제휴 링크입니다. 링크를 통해 예약하시면 일정 수수료를 지급받을 수 있습니다.", "save": "나만의 여행상품 저장", "share": "공유 URL 복사", "saved": "저장한 여행상품", "load": "불러오기", "del": "삭제", "estimate": "예상 경비", "perPerson": "1인당", "total": "전체", "affiliate": "제휴 링크", "general": "일반 비교 링크", "recommended": "추천 도시", "solo": "혼자", "couple": "커플", "friends": "친구", "family": "가족", "parents": "효도", "business": "비즈니스", "dawn": "새벽", "morning": "오전", "afternoon": "오후", "evening": "저녁", "night": "심야", "arrival": "도착 및 숙소 이동", "departure": "공항으로 이동 및 출발", "free": "자유 시간과 현지 맛집", "checkin": "숙소 체크인과 휴식", "checkout": "체크아웃", "copied": "공유 URL을 복사했습니다.", "savedMsg": "저장했습니다.", "lang": "언어", "copyPlan": "일정 복사", "copiedPlan": "일정을 복사했습니다.", "purposeGolf": "⛳ 골프", "shareNow": "바로 공유하기", "appShare": "앱 공유", "shareCopied": "공유 링크를 복사했어요", "appShareText": "전 세계 여행 일정과 예약 링크를 한 번에 만들어 주는 무료 여행 가이드예요. TravelLab에서 나만의 여행 일정을 만들어 보세요!"}, "en": {"subtitle": "Global Travel Guide", "heroTitle": "Your trip, anywhere in the world", "heroText": "Solo, couple, friends, family, parents or business. Pick destinations and get an itinerary with booking links.", "plan": "Trip details", "from": "Departure airport/city", "destinations": "Destinations", "addDest": "+ Add destination", "remove": "Remove", "date": "Departure date", "nights": "Nights", "people": "Travelers", "purpose": "Purpose", "budget": "Total budget", "outbound": "Outbound", "inbound": "Return", "timeSlot": "Departure time", "airline": "Airline", "airlinePh": "Type airline", "generate": "Create itinerary", "itinerary": "Your itinerary", "day": "Day", "move": "Transfer", "intro": "Destination guide", "booking": "Compare prices & book", "disclosure": "Some links are affiliate links. We may earn a commission if you book through them.", "save": "Save my trip", "share": "Copy share URL", "saved": "Saved trips", "load": "Load", "del": "Delete", "estimate": "Estimated cost", "perPerson": "Per person", "total": "Total", "affiliate": "Affiliate link", "general": "General comparison link", "recommended": "Recommended cities", "solo": "Solo", "couple": "Couple", "friends": "Friends", "family": "Family", "parents": "Parents", "business": "Business", "dawn": "Dawn", "morning": "Morning", "afternoon": "Afternoon", "evening": "Evening", "night": "Late night", "arrival": "Arrive and transfer to hotel", "departure": "Transfer to airport and depart", "free": "Free time and local food", "checkin": "Hotel check-in and rest", "checkout": "Check-out", "copied": "Share URL copied.", "savedMsg": "Saved.", "lang": "Language", "copyPlan": "Copy itinerary", "copiedPlan": "Itinerary copied.", "purposeGolf": "⛳ Golf", "shareNow": "Share now", "appShare": "Share app", "shareCopied": "Share link copied", "appShareText": "Free travel planner that builds your itinerary and booking links in one place. Plan your own trip with TravelLab!"}, "ja": {"subtitle": "グローバル旅行ガイド", "heroTitle": "世界中どこへでも、あなただけの旅程", "heroText": "一人、カップル、友人、家族、親孝行、ビジネスまで。目的地を選ぶと旅程と予約リンクを作成します。", "plan": "旅行条件", "from": "出発空港/都市", "destinations": "目的地", "addDest": "+ 目的地を追加", "remove": "削除", "date": "出発日", "nights": "泊数", "people": "人数", "purpose": "旅行目的", "budget": "総予算", "outbound": "往路", "inbound": "復路", "timeSlot": "出発時間帯", "airline": "航空会社", "airlinePh": "航空会社を入力", "generate": "旅程を作成", "itinerary": "カスタム旅程", "day": "日目", "move": "移動", "intro": "目的地紹介", "booking": "価格比較・予約", "disclosure": "一部のリンクはアフィリエイトリンクです。予約により手数料を受け取る場合があります。", "save": "マイ旅行を保存", "share": "共有URLをコピー", "saved": "保存した旅行", "load": "読み込む", "del": "削除", "estimate": "予想費用", "perPerson": "1人あたり", "total": "合計", "affiliate": "提携リンク", "general": "一般比較リンク", "recommended": "おすすめ都市", "solo": "一人", "couple": "カップル", "friends": "友人", "family": "家族", "parents": "親孝行", "business": "ビジネス", "dawn": "早朝", "morning": "午前", "afternoon": "午後", "evening": "夕方", "night": "深夜", "arrival": "到着とホテル移動", "departure": "空港へ移動し出発", "free": "自由時間と地元グルメ", "checkin": "チェックインと休憩", "checkout": "チェックアウト", "copied": "共有URLをコピーしました。", "savedMsg": "保存しました。", "lang": "言語", "copyPlan": "日程をコピー", "copiedPlan": "日程をコピーしました。", "purposeGolf": "⛳ ゴルフ", "shareNow": "今すぐ共有", "appShare": "アプリを共有", "shareCopied": "共有リンクをコピーしました", "appShareText": "世界の旅行プランと予約リンクをまとめて作れる無料の旅行ガイド。TravelLabで自分だけの旅程を作ってみましょう！"}, "zh-CN": {"subtitle": "全球旅行指南", "heroTitle": "世界任何地方，专属您的行程", "heroText": "独行、情侣、朋友、家庭、孝亲、商务均可。选择目的地即可生成行程和预订链接。", "plan": "旅行条件", "from": "出发机场/城市", "destinations": "目的地", "addDest": "+ 添加目的地", "remove": "删除", "date": "出发日期", "nights": "晚数", "people": "人数", "purpose": "旅行目的", "budget": "总预算", "outbound": "去程", "inbound": "回程", "timeSlot": "出发时段", "airline": "航空公司", "airlinePh": "输入航空公司", "generate": "生成行程", "itinerary": "定制行程", "day": "天", "move": "移动", "intro": "目的地介绍", "booking": "比价与预订", "disclosure": "部分链接为联盟链接。通过链接预订，我们可能获得佣金。", "save": "保存我的旅行", "share": "复制分享链接", "saved": "已保存旅行", "load": "打开", "del": "删除", "estimate": "预计费用", "perPerson": "每人", "total": "总计", "affiliate": "联盟链接", "general": "普通比价链接", "recommended": "推荐城市", "solo": "独行", "couple": "情侣", "friends": "朋友", "family": "家庭", "parents": "孝亲", "business": "商务", "dawn": "凌晨", "morning": "上午", "afternoon": "下午", "evening": "傍晚", "night": "深夜", "arrival": "抵达并前往酒店", "departure": "前往机场并出发", "free": "自由活动与当地美食", "checkin": "入住酒店并休息", "checkout": "退房", "copied": "分享链接已复制。", "savedMsg": "已保存。", "lang": "语言", "copyPlan": "复制行程", "copiedPlan": "行程已复制。", "purposeGolf": "⛳ 高尔夫", "shareNow": "立即分享", "appShare": "分享应用", "shareCopied": "已复制分享链接", "appShareText": "一站式生成全球旅行行程和预订链接的免费旅行指南。用 TravelLab 定制你的专属行程吧！"}, "zh-TW": {"subtitle": "全球旅遊指南", "heroTitle": "世界任何地方，專屬您的行程", "heroText": "獨行、情侶、朋友、家庭、孝親、商務皆可。選擇目的地即可產生行程和預訂連結。", "plan": "旅遊條件", "from": "出發機場/城市", "destinations": "目的地", "addDest": "+ 新增目的地", "remove": "刪除", "date": "出發日期", "nights": "晚數", "people": "人數", "purpose": "旅遊目的", "budget": "總預算", "outbound": "去程", "inbound": "回程", "timeSlot": "出發時段", "airline": "航空公司", "airlinePh": "輸入航空公司", "generate": "產生行程", "itinerary": "客製行程", "day": "天", "move": "移動", "intro": "目的地介紹", "booking": "比價與預訂", "disclosure": "部分連結為聯盟連結。透過連結預訂，我們可能獲得佣金。", "save": "儲存我的旅遊", "share": "複製分享連結", "saved": "已儲存旅遊", "load": "開啟", "del": "刪除", "estimate": "預估費用", "perPerson": "每人", "total": "總計", "affiliate": "聯盟連結", "general": "一般比價連結", "recommended": "推薦城市", "solo": "獨行", "couple": "情侶", "friends": "朋友", "family": "家庭", "parents": "孝親", "business": "商務", "dawn": "凌晨", "morning": "上午", "afternoon": "下午", "evening": "傍晚", "night": "深夜", "arrival": "抵達並前往飯店", "departure": "前往機場並出發", "free": "自由活動與在地美食", "checkin": "入住飯店並休息", "checkout": "退房", "copied": "分享連結已複製。", "savedMsg": "已儲存。", "lang": "語言", "copyPlan": "複製行程", "copiedPlan": "行程已複製。", "purposeGolf": "⛳ 高爾夫", "shareNow": "立即分享", "appShare": "分享應用", "shareCopied": "已複製分享連結", "appShareText": "一站式產生全球旅遊行程和預訂連結的免費旅遊指南。用 TravelLab 打造專屬你的行程吧！"}, "es": {"subtitle": "Guía global de viajes", "heroTitle": "Tu viaje, a cualquier lugar del mundo", "heroText": "Solo, pareja, amigos, familia, padres o negocios. Elige destinos y crea tu itinerario con enlaces de reserva.", "plan": "Detalles del viaje", "from": "Aeropuerto/ciudad de salida", "destinations": "Destinos", "addDest": "+ Añadir destino", "remove": "Eliminar", "date": "Fecha de salida", "nights": "Noches", "people": "Viajeros", "purpose": "Motivo", "budget": "Presupuesto total", "outbound": "Ida", "inbound": "Vuelta", "timeSlot": "Horario de salida", "airline": "Aerolínea", "airlinePh": "Escribe la aerolínea", "generate": "Crear itinerario", "itinerary": "Tu itinerario", "day": "Día", "move": "Traslado", "intro": "Guía del destino", "booking": "Comparar precios y reservar", "disclosure": "Algunos enlaces son de afiliado. Podemos ganar una comisión si reservas a través de ellos.", "save": "Guardar mi viaje", "share": "Copiar URL para compartir", "saved": "Viajes guardados", "load": "Abrir", "del": "Eliminar", "estimate": "Costo estimado", "perPerson": "Por persona", "total": "Total", "affiliate": "Enlace afiliado", "general": "Enlace general", "recommended": "Ciudades recomendadas", "solo": "Solo", "couple": "Pareja", "friends": "Amigos", "family": "Familia", "parents": "Padres", "business": "Negocios", "dawn": "Madrugada", "morning": "Mañana", "afternoon": "Tarde", "evening": "Noche", "night": "Madrugada tardía", "arrival": "Llegada y traslado al hotel", "departure": "Traslado al aeropuerto y salida", "free": "Tiempo libre y comida local", "checkin": "Registro en hotel y descanso", "checkout": "Salida del hotel", "copied": "URL copiada.", "savedMsg": "Guardado.", "lang": "Idioma", "copyPlan": "Copiar itinerario", "copiedPlan": "Itinerario copiado.", "purposeGolf": "⛳ Golf", "shareNow": "Compartir ahora", "appShare": "Compartir app", "shareCopied": "Enlace de compartir copiado", "appShareText": "Guía de viaje gratuita que crea tu itinerario y enlaces de reserva en un solo lugar. ¡Planifica tu viaje con TravelLab!"}, "fr": {"subtitle": "Guide de voyage mondial", "heroTitle": "Votre voyage, partout dans le monde", "heroText": "Solo, couple, amis, famille, parents ou affaires. Choisissez vos destinations et créez un itinéraire avec liens de réservation.", "plan": "Détails du voyage", "from": "Aéroport/ville de départ", "destinations": "Destinations", "addDest": "+ Ajouter une destination", "remove": "Supprimer", "date": "Date de départ", "nights": "Nuits", "people": "Voyageurs", "purpose": "Motif", "budget": "Budget total", "outbound": "Aller", "inbound": "Retour", "timeSlot": "Horaire de départ", "airline": "Compagnie aérienne", "airlinePh": "Saisir la compagnie", "generate": "Créer l'itinéraire", "itinerary": "Votre itinéraire", "day": "Jour", "move": "Transfert", "intro": "Guide de destination", "booking": "Comparer et réserver", "disclosure": "Certains liens sont affiliés. Nous pouvons recevoir une commission si vous réservez via ces liens.", "save": "Enregistrer mon voyage", "share": "Copier l'URL de partage", "saved": "Voyages enregistrés", "load": "Ouvrir", "del": "Supprimer", "estimate": "Coût estimé", "perPerson": "Par personne", "total": "Total", "affiliate": "Lien affilié", "general": "Lien général", "recommended": "Villes recommandées", "solo": "Solo", "couple": "Couple", "friends": "Amis", "family": "Famille", "parents": "Parents", "business": "Affaires", "dawn": "Aube", "morning": "Matin", "afternoon": "Après-midi", "evening": "Soir", "night": "Nuit tardive", "arrival": "Arrivée et transfert à l'hôtel", "departure": "Transfert à l'aéroport et départ", "free": "Temps libre et cuisine locale", "checkin": "Enregistrement à l'hôtel et repos", "checkout": "Départ de l'hôtel", "copied": "URL copiée.", "savedMsg": "Enregistré.", "lang": "Langue", "copyPlan": "Copier l'itinéraire", "copiedPlan": "Itinéraire copié.", "purposeGolf": "⛳ Golf", "shareNow": "Partager maintenant", "appShare": "Partager l'app", "shareCopied": "Lien de partage copié", "appShareText": "Un guide de voyage gratuit qui crée votre itinéraire et vos liens de réservation au même endroit. Planifiez votre voyage avec TravelLab !"}, "de": {"subtitle": "Globaler Reiseführer", "heroTitle": "Ihre Reise, überall auf der Welt", "heroText": "Allein, Paar, Freunde, Familie, Eltern oder Geschäft. Ziele wählen und Reiseplan mit Buchungslinks erstellen.", "plan": "Reisedetails", "from": "Abflughafen/-stadt", "destinations": "Reiseziele", "addDest": "+ Ziel hinzufügen", "remove": "Entfernen", "date": "Abreisedatum", "nights": "Nächte", "people": "Reisende", "purpose": "Zweck", "budget": "Gesamtbudget", "outbound": "Hinflug", "inbound": "Rückflug", "timeSlot": "Abflugzeit", "airline": "Fluggesellschaft", "airlinePh": "Fluggesellschaft eingeben", "generate": "Reiseplan erstellen", "itinerary": "Ihr Reiseplan", "day": "Tag", "move": "Transfer", "intro": "Zielguide", "booking": "Preise vergleichen & buchen", "disclosure": "Einige Links sind Affiliate-Links. Bei Buchung darüber erhalten wir möglicherweise eine Provision.", "save": "Meine Reise speichern", "share": "Teilen-URL kopieren", "saved": "Gespeicherte Reisen", "load": "Öffnen", "del": "Löschen", "estimate": "Geschätzte Kosten", "perPerson": "Pro Person", "total": "Gesamt", "affiliate": "Affiliate-Link", "general": "Allgemeiner Vergleichslink", "recommended": "Empfohlene Städte", "solo": "Allein", "couple": "Paar", "friends": "Freunde", "family": "Familie", "parents": "Eltern", "business": "Geschäft", "dawn": "Morgengrauen", "morning": "Morgen", "afternoon": "Nachmittag", "evening": "Abend", "night": "Späte Nacht", "arrival": "Ankunft und Transfer zum Hotel", "departure": "Transfer zum Flughafen und Abflug", "free": "Freizeit und lokales Essen", "checkin": "Hotel-Check-in und Ruhe", "checkout": "Check-out", "copied": "URL kopiert.", "savedMsg": "Gespeichert.", "lang": "Sprache", "copyPlan": "Reiseplan kopieren", "copiedPlan": "Reiseplan kopiert.", "purposeGolf": "⛳ Golf", "shareNow": "Jetzt teilen", "appShare": "App teilen", "shareCopied": "Share-Link kopiert", "appShareText": "Kostenloser Reiseplaner, der Ihren Reiseplan und Buchungslinks an einem Ort erstellt. Planen Sie Ihre Reise mit TravelLab!"}, "it": {"subtitle": "Guida di viaggio globale", "heroTitle": "Il tuo viaggio, ovunque nel mondo", "heroText": "Solo, coppia, amici, famiglia, genitori o lavoro. Scegli le destinazioni e crea l'itinerario con link di prenotazione.", "plan": "Dettagli viaggio", "from": "Aeroporto/città di partenza", "destinations": "Destinazioni", "addDest": "+ Aggiungi destinazione", "remove": "Rimuovi", "date": "Data di partenza", "nights": "Notti", "people": "Viaggiatori", "purpose": "Motivo", "budget": "Budget totale", "outbound": "Andata", "inbound": "Ritorno", "timeSlot": "Orario di partenza", "airline": "Compagnia aerea", "airlinePh": "Inserisci compagnia", "generate": "Crea itinerario", "itinerary": "Il tuo itinerario", "day": "Giorno", "move": "Trasferimento", "intro": "Guida destinazione", "booking": "Confronta prezzi e prenota", "disclosure": "Alcuni link sono affiliati. Potremmo guadagnare una commissione se prenoti tramite essi.", "save": "Salva il mio viaggio", "share": "Copia URL di condivisione", "saved": "Viaggi salvati", "load": "Apri", "del": "Elimina", "estimate": "Costo stimato", "perPerson": "A persona", "total": "Totale", "affiliate": "Link affiliato", "general": "Link generale", "recommended": "Città consigliate", "solo": "Solo", "couple": "Coppia", "friends": "Amici", "family": "Famiglia", "parents": "Genitori", "business": "Lavoro", "dawn": "Alba", "morning": "Mattina", "afternoon": "Pomeriggio", "evening": "Sera", "night": "Notte fonda", "arrival": "Arrivo e trasferimento in hotel", "departure": "Trasferimento in aeroporto e partenza", "free": "Tempo libero e cibo locale", "checkin": "Check-in in hotel e riposo", "checkout": "Check-out", "copied": "URL copiato.", "savedMsg": "Salvato.", "lang": "Lingua", "copyPlan": "Copia itinerario", "copiedPlan": "Itinerario copiato.", "purposeGolf": "⛳ Golf", "shareNow": "Condividi ora", "appShare": "Condividi app", "shareCopied": "Link di condivisione copiato", "appShareText": "Guida di viaggio gratuita che crea itinerario e link di prenotazione in un unico posto. Pianifica il tuo viaggio con TravelLab!"}, "pt": {"subtitle": "Guia global de viagens", "heroTitle": "Sua viagem, para qualquer lugar do mundo", "heroText": "Sozinho, casal, amigos, família, pais ou negócios. Escolha destinos e crie seu roteiro com links de reserva.", "plan": "Detalhes da viagem", "from": "Aeroporto/cidade de partida", "destinations": "Destinos", "addDest": "+ Adicionar destino", "remove": "Remover", "date": "Data de partida", "nights": "Noites", "people": "Viajantes", "purpose": "Motivo", "budget": "Orçamento total", "outbound": "Ida", "inbound": "Volta", "timeSlot": "Horário de partida", "airline": "Companhia aérea", "airlinePh": "Digite a companhia", "generate": "Criar roteiro", "itinerary": "Seu roteiro", "day": "Dia", "move": "Transferência", "intro": "Guia do destino", "booking": "Comparar preços e reservar", "disclosure": "Alguns links são de afiliado. Podemos ganhar comissão se você reservar por eles.", "save": "Salvar minha viagem", "share": "Copiar URL de compartilhamento", "saved": "Viagens salvas", "load": "Abrir", "del": "Excluir", "estimate": "Custo estimado", "perPerson": "Por pessoa", "total": "Total", "affiliate": "Link afiliado", "general": "Link geral", "recommended": "Cidades recomendadas", "solo": "Sozinho", "couple": "Casal", "friends": "Amigos", "family": "Família", "parents": "Pais", "business": "Negócios", "dawn": "Madrugada", "morning": "Manhã", "afternoon": "Tarde", "evening": "Noite", "night": "Noite tarde", "arrival": "Chegada e transfer ao hotel", "departure": "Transfer ao aeroporto e partida", "free": "Tempo livre e comida local", "checkin": "Check-in no hotel e descanso", "checkout": "Check-out", "copied": "URL copiada.", "savedMsg": "Salvo.", "lang": "Idioma", "copyPlan": "Copiar roteiro", "copiedPlan": "Roteiro copiado.", "purposeGolf": "⛳ Golfe", "shareNow": "Compartilhar agora", "appShare": "Compartilhar app", "shareCopied": "Link de compartilhamento copiado", "appShareText": "Guia de viagem gratuito que cria seu roteiro e links de reserva em um só lugar. Planeje sua viagem com o TravelLab!"}, "vi": {"subtitle": "Hướng dẫn du lịch toàn cầu", "heroTitle": "Chuyến đi của bạn, đến mọi nơi trên thế giới", "heroText": "Một mình, cặp đôi, bạn bè, gia đình, cha mẹ hoặc công tác. Chọn điểm đến để tạo lịch trình và liên kết đặt chỗ.", "plan": "Chi tiết chuyến đi", "from": "Sân bay/thành phố khởi hành", "destinations": "Điểm đến", "addDest": "+ Thêm điểm đến", "remove": "Xóa", "date": "Ngày khởi hành", "nights": "Số đêm", "people": "Số khách", "purpose": "Mục đích", "budget": "Tổng ngân sách", "outbound": "Chiều đi", "inbound": "Chiều về", "timeSlot": "Giờ khởi hành", "airline": "Hãng hàng không", "airlinePh": "Nhập hãng hàng không", "generate": "Tạo lịch trình", "itinerary": "Lịch trình của bạn", "day": "Ngày", "move": "Di chuyển", "intro": "Giới thiệu điểm đến", "booking": "So sánh giá & đặt chỗ", "disclosure": "Một số liên kết là liên kết tiếp thị. Chúng tôi có thể nhận hoa hồng khi bạn đặt qua đó.", "save": "Lưu chuyến đi", "share": "Sao chép URL chia sẻ", "saved": "Chuyến đi đã lưu", "load": "Mở", "del": "Xóa", "estimate": "Chi phí ước tính", "perPerson": "Mỗi người", "total": "Tổng", "affiliate": "Liên kết tiếp thị", "general": "Liên kết so sánh chung", "recommended": "Thành phố gợi ý", "solo": "Một mình", "couple": "Cặp đôi", "friends": "Bạn bè", "family": "Gia đình", "parents": "Cha mẹ", "business": "Công tác", "dawn": "Rạng sáng", "morning": "Buổi sáng", "afternoon": "Buổi chiều", "evening": "Buổi tối", "night": "Đêm khuya", "arrival": "Đến nơi và về khách sạn", "departure": "Ra sân bay và khởi hành", "free": "Thời gian tự do và ẩm thực địa phương", "checkin": "Nhận phòng và nghỉ ngơi", "checkout": "Trả phòng", "copied": "Đã sao chép URL.", "savedMsg": "Đã lưu.", "lang": "Ngôn ngữ", "copyPlan": "Sao chép lịch trình", "copiedPlan": "Đã sao chép lịch trình.", "purposeGolf": "⛳ Golf", "shareNow": "Chia sẻ ngay", "appShare": "Chia sẻ ứng dụng", "shareCopied": "Đã sao chép liên kết chia sẻ", "appShareText": "Hướng dẫn du lịch miễn phí tạo lịch trình và liên kết đặt chỗ trong một nơi. Hãy lên kế hoạch chuyến đi của bạn với TravelLab!"}, "th": {"subtitle": "คู่มือท่องเที่ยวทั่วโลก", "heroTitle": "ทริปของคุณ ไปได้ทุกที่ทั่วโลก", "heroText": "คนเดียว คู่รัก เพื่อน ครอบครัว พ่อแม่ หรือธุรกิจ เลือกจุดหมายเพื่อสร้างแผนเที่ยวและลิงก์จอง", "plan": "รายละเอียดทริป", "from": "สนามบิน/เมืองต้นทาง", "destinations": "จุดหมาย", "addDest": "+ เพิ่มจุดหมาย", "remove": "ลบ", "date": "วันเดินทาง", "nights": "จำนวนคืน", "people": "จำนวนผู้เดินทาง", "purpose": "วัตถุประสงค์", "budget": "งบทั้งหมด", "outbound": "ขาไป", "inbound": "ขากลับ", "timeSlot": "เวลาออกเดินทาง", "airline": "สายการบิน", "airlinePh": "พิมพ์สายการบิน", "generate": "สร้างแผนเที่ยว", "itinerary": "แผนเที่ยวของคุณ", "day": "วันที่", "move": "การเดินทาง", "intro": "แนะนำจุดหมาย", "booking": "เปรียบเทียบราคาและจอง", "disclosure": "บางลิงก์เป็นลิงก์พันธมิตร เราอาจได้รับค่าคอมมิชชันเมื่อคุณจองผ่านลิงก์", "save": "บันทึกทริปของฉัน", "share": "คัดลอก URL แชร์", "saved": "ทริปที่บันทึก", "load": "เปิด", "del": "ลบ", "estimate": "ค่าใช้จ่ายโดยประมาณ", "perPerson": "ต่อคน", "total": "รวม", "affiliate": "ลิงก์พันธมิตร", "general": "ลิงก์เปรียบเทียบทั่วไป", "recommended": "เมืองแนะนำ", "solo": "คนเดียว", "couple": "คู่รัก", "friends": "เพื่อน", "family": "ครอบครัว", "parents": "พ่อแม่", "business": "ธุรกิจ", "dawn": "เช้ามืด", "morning": "เช้า", "afternoon": "บ่าย", "evening": "เย็น", "night": "ดึก", "arrival": "เดินทางถึงและไปโรงแรม", "departure": "ไปสนามบินและออกเดินทาง", "free": "เวลาว่างและอาหารท้องถิ่น", "checkin": "เช็กอินโรงแรมและพักผ่อน", "checkout": "เช็กเอาต์", "copied": "คัดลอก URL แล้ว", "savedMsg": "บันทึกแล้ว", "lang": "ภาษา", "copyPlan": "คัดลอกแผนเที่ยว", "copiedPlan": "คัดลอกแผนเที่ยวแล้ว", "purposeGolf": "⛳ กอล์ฟ", "shareNow": "แชร์ทันที", "appShare": "แชร์แอป", "shareCopied": "คัดลอกลิงก์แชร์แล้ว", "appShareText": "คู่มือท่องเที่ยวฟรีที่สร้างแผนเที่ยวและลิงก์จองไว้ในที่เดียว วางแผนทริปของคุณกับ TravelLab!"}, "id": {"subtitle": "Panduan perjalanan global", "heroTitle": "Perjalanan Anda, ke mana pun di dunia", "heroText": "Sendiri, pasangan, teman, keluarga, orang tua, atau bisnis. Pilih destinasi dan buat itinerary dengan tautan pemesanan.", "plan": "Detail perjalanan", "from": "Bandara/kota keberangkatan", "destinations": "Destinasi", "addDest": "+ Tambah destinasi", "remove": "Hapus", "date": "Tanggal berangkat", "nights": "Malam", "people": "Wisatawan", "purpose": "Tujuan", "budget": "Total anggaran", "outbound": "Pergi", "inbound": "Pulang", "timeSlot": "Waktu berangkat", "airline": "Maskapai", "airlinePh": "Ketik maskapai", "generate": "Buat itinerary", "itinerary": "Itinerary Anda", "day": "Hari", "move": "Transfer", "intro": "Panduan destinasi", "booking": "Bandingkan harga & pesan", "disclosure": "Beberapa tautan adalah afiliasi. Kami dapat menerima komisi jika Anda memesan melalui tautan tersebut.", "save": "Simpan perjalanan saya", "share": "Salin URL berbagi", "saved": "Perjalanan tersimpan", "load": "Buka", "del": "Hapus", "estimate": "Perkiraan biaya", "perPerson": "Per orang", "total": "Total", "affiliate": "Tautan afiliasi", "general": "Tautan perbandingan umum", "recommended": "Kota rekomendasi", "solo": "Sendiri", "couple": "Pasangan", "friends": "Teman", "family": "Keluarga", "parents": "Orang tua", "business": "Bisnis", "dawn": "Subuh", "morning": "Pagi", "afternoon": "Siang", "evening": "Sore/malam", "night": "Larut malam", "arrival": "Tiba dan transfer ke hotel", "departure": "Transfer ke bandara dan berangkat", "free": "Waktu bebas dan kuliner lokal", "checkin": "Check-in hotel dan istirahat", "checkout": "Check-out", "copied": "URL disalin.", "savedMsg": "Tersimpan.", "lang": "Bahasa", "copyPlan": "Salin itinerary", "copiedPlan": "Itinerary disalin.", "purposeGolf": "⛳ Golf", "shareNow": "Bagikan sekarang", "appShare": "Bagikan aplikasi", "shareCopied": "Tautan berbagi disalin", "appShareText": "Panduan perjalanan gratis yang membuat itinerary dan tautan pemesanan dalam satu tempat. Rencanakan perjalanan Anda dengan TravelLab!"}, "ms": {"subtitle": "Panduan perjalanan global", "heroTitle": "Perjalanan anda, ke mana sahaja di dunia", "heroText": "Solo, pasangan, rakan, keluarga, ibu bapa atau perniagaan. Pilih destinasi dan bina itinerari dengan pautan tempahan.", "plan": "Butiran perjalanan", "from": "Lapangan terbang/bandar berlepas", "destinations": "Destinasi", "addDest": "+ Tambah destinasi", "remove": "Buang", "date": "Tarikh berlepas", "nights": "Malam", "people": "Pengembara", "purpose": "Tujuan", "budget": "Jumlah bajet", "outbound": "Pergi", "inbound": "Balik", "timeSlot": "Waktu berlepas", "airline": "Syarikat penerbangan", "airlinePh": "Taip syarikat penerbangan", "generate": "Bina itinerari", "itinerary": "Itinerari anda", "day": "Hari", "move": "Pemindahan", "intro": "Panduan destinasi", "booking": "Banding harga & tempah", "disclosure": "Sesetengah pautan ialah pautan afiliasi. Kami mungkin menerima komisen jika anda menempah melaluinya.", "save": "Simpan perjalanan saya", "share": "Salin URL kongsi", "saved": "Perjalanan tersimpan", "load": "Buka", "del": "Padam", "estimate": "Anggaran kos", "perPerson": "Seorang", "total": "Jumlah", "affiliate": "Pautan afiliasi", "general": "Pautan perbandingan umum", "recommended": "Bandar disyorkan", "solo": "Solo", "couple": "Pasangan", "friends": "Rakan", "family": "Keluarga", "parents": "Ibu bapa", "business": "Perniagaan", "dawn": "Subuh", "morning": "Pagi", "afternoon": "Petang", "evening": "Malam", "night": "Lewat malam", "arrival": "Tiba dan pindah ke hotel", "departure": "Pindah ke lapangan terbang dan berlepas", "free": "Masa bebas dan makanan tempatan", "checkin": "Daftar masuk hotel dan rehat", "checkout": "Daftar keluar", "copied": "URL disalin.", "savedMsg": "Disimpan.", "lang": "Bahasa", "copyPlan": "Salin itinerari", "copiedPlan": "Itinerari disalin.", "purposeGolf": "⛳ Golf", "shareNow": "Kongsi sekarang", "appShare": "Kongsi aplikasi", "shareCopied": "Pautan kongsi disalin", "appShareText": "Panduan perjalanan percuma yang membina itinerari dan pautan tempahan di satu tempat. Rancang perjalanan anda dengan TravelLab!"}, "fil": {"subtitle": "Global na gabay sa paglalakbay", "heroTitle": "Ang biyahe mo, saanman sa mundo", "heroText": "Solo, magkasintahan, kaibigan, pamilya, magulang o negosyo. Pumili ng destinasyon at gumawa ng itinerary na may booking links.", "plan": "Detalye ng biyahe", "from": "Paliparan/lungsod ng alis", "destinations": "Mga destinasyon", "addDest": "+ Magdagdag ng destinasyon", "remove": "Alisin", "date": "Petsa ng alis", "nights": "Gabi", "people": "Manlalakbay", "purpose": "Layunin", "budget": "Kabuuang budget", "outbound": "Papunta", "inbound": "Pabalik", "timeSlot": "Oras ng alis", "airline": "Airline", "airlinePh": "I-type ang airline", "generate": "Gumawa ng itinerary", "itinerary": "Itinerary mo", "day": "Araw", "move": "Transfer", "intro": "Gabay sa destinasyon", "booking": "Ihambing ang presyo at mag-book", "disclosure": "Ang ilang link ay affiliate. Maaari kaming kumita ng komisyon kung mag-book ka sa pamamagitan nito.", "save": "I-save ang biyahe ko", "share": "Kopyahin ang share URL", "saved": "Na-save na biyahe", "load": "Buksan", "del": "Tanggalin", "estimate": "Tinatayang gastos", "perPerson": "Bawat tao", "total": "Kabuuan", "affiliate": "Affiliate link", "general": "Pangkalahatang link", "recommended": "Inirerekomendang lungsod", "solo": "Solo", "couple": "Magkasintahan", "friends": "Kaibigan", "family": "Pamilya", "parents": "Magulang", "business": "Negosyo", "dawn": "Madaling-araw", "morning": "Umaga", "afternoon": "Hapon", "evening": "Gabi", "night": "Hatinggabi", "arrival": "Dumating at pumunta sa hotel", "departure": "Pumunta sa paliparan at umalis", "free": "Free time at lokal na pagkain", "checkin": "Hotel check-in at pahinga", "checkout": "Check-out", "copied": "Nakopya ang URL.", "savedMsg": "Na-save.", "lang": "Wika", "copyPlan": "Kopyahin ang itinerary", "copiedPlan": "Nakopya ang itinerary.", "purposeGolf": "⛳ Golf", "shareNow": "Ibahagi ngayon", "appShare": "Ibahagi ang app", "shareCopied": "Nakopya ang share link", "appShareText": "Libreng gabay sa paglalakbay na gumagawa ng itinerary at booking links sa isang lugar. Planuhin ang biyahe mo sa TravelLab!"}, "ar": {"subtitle": "دليل سفر عالمي", "heroTitle": "رحلتك إلى أي مكان في العالم", "heroText": "منفرد أو زوجان أو أصدقاء أو عائلة أو والدين أو عمل. اختر الوجهات وأنشئ خطة مع روابط الحجز.", "plan": "تفاصيل الرحلة", "from": "مطار/مدينة المغادرة", "destinations": "الوجهات", "addDest": "+ إضافة وجهة", "remove": "حذف", "date": "تاريخ المغادرة", "nights": "الليالي", "people": "المسافرون", "purpose": "الغرض", "budget": "الميزانية الكلية", "outbound": "الذهاب", "inbound": "العودة", "timeSlot": "وقت المغادرة", "airline": "شركة الطيران", "airlinePh": "اكتب شركة الطيران", "generate": "إنشاء الخطة", "itinerary": "خطتك", "day": "اليوم", "move": "الانتقال", "intro": "دليل الوجهة", "booking": "مقارنة الأسعار والحجز", "disclosure": "بعض الروابط تابعة. قد نحصل على عمولة إذا حجزت من خلالها.", "save": "حفظ رحلتي", "share": "نسخ رابط المشاركة", "saved": "الرحلات المحفوظة", "load": "فتح", "del": "حذف", "estimate": "التكلفة التقديرية", "perPerson": "للشخص", "total": "المجموع", "affiliate": "رابط تابع", "general": "رابط مقارنة عام", "recommended": "مدن موصى بها", "solo": "منفرد", "couple": "زوجان", "friends": "أصدقاء", "family": "عائلة", "parents": "والدين", "business": "عمل", "dawn": "فجر", "morning": "صباح", "afternoon": "بعد الظهر", "evening": "مساء", "night": "ليل متأخر", "arrival": "الوصول والانتقال إلى الفندق", "departure": "الانتقال إلى المطار والمغادرة", "free": "وقت حر وطعام محلي", "checkin": "تسجيل الوصول والراحة", "checkout": "تسجيل المغادرة", "copied": "تم نسخ الرابط.", "savedMsg": "تم الحفظ.", "lang": "اللغة", "copyPlan": "نسخ الخطة", "copiedPlan": "تم نسخ الخطة.", "purposeGolf": "⛳ غولف", "shareNow": "مشاركة الآن", "appShare": "مشاركة التطبيق", "shareCopied": "تم نسخ رابط المشاركة", "appShareText": "دليل سفر مجاني ينشئ خطتك وروابط الحجز في مكان واحد. خطط لرحلتك مع TravelLab!"}, "hi": {"subtitle": "वैश्विक यात्रा गाइड", "heroTitle": "आपकी यात्रा, दुनिया में कहीं भी", "heroText": "अकेले, जोड़ा, दोस्त, परिवार, माता-पिता या व्यवसाय। गंतव्य चुनें और बुकिंग लिंक के साथ यात्रा योजना बनाएं।", "plan": "यात्रा विवरण", "from": "प्रस्थान हवाईअड्डा/शहर", "destinations": "गंतव्य", "addDest": "+ गंतव्य जोड़ें", "remove": "हटाएं", "date": "प्रस्थान तिथि", "nights": "रातें", "people": "यात्री", "purpose": "उद्देश्य", "budget": "कुल बजट", "outbound": "जाना", "inbound": "वापसी", "timeSlot": "प्रस्थान समय", "airline": "एयरलाइन", "airlinePh": "एयरलाइन लिखें", "generate": "यात्रा योजना बनाएं", "itinerary": "आपकी यात्रा योजना", "day": "दिन", "move": "स्थानांतरण", "intro": "गंतव्य गाइड", "booking": "कीमत तुलना और बुकिंग", "disclosure": "कुछ लिंक एफिलिएट हैं। उनके माध्यम से बुकिंग पर हमें कमीशन मिल सकता है।", "save": "मेरी यात्रा सहेजें", "share": "शेयर URL कॉपी करें", "saved": "सहेजी गई यात्राएं", "load": "खोलें", "del": "हटाएं", "estimate": "अनुमानित लागत", "perPerson": "प्रति व्यक्ति", "total": "कुल", "affiliate": "एफिलिएट लिंक", "general": "सामान्य तुलना लिंक", "recommended": "सुझाए गए शहर", "solo": "अकेले", "couple": "जोड़ा", "friends": "दोस्त", "family": "परिवार", "parents": "माता-पिता", "business": "व्यवसाय", "dawn": "भोर", "morning": "सुबह", "afternoon": "दोपहर", "evening": "शाम", "night": "देर रात", "arrival": "पहुंचना और होटल जाना", "departure": "हवाईअड्डा जाना और प्रस्थान", "free": "खाली समय और स्थानीय भोजन", "checkin": "होटल चेक-इन और आराम", "checkout": "चेक-आउट", "copied": "URL कॉपी हो गया।", "savedMsg": "सहेजा गया।", "lang": "भाषा", "copyPlan": "यात्रा योजना कॉपी करें", "copiedPlan": "यात्रा योजना कॉपी हो गई।", "purposeGolf": "⛳ गोल्फ", "shareNow": "अभी शेयर करें", "appShare": "ऐप शेयर करें", "shareCopied": "शेयर लिंक कॉपी हो गया", "appShareText": "मुफ़्त यात्रा गाइड जो आपकी यात्रा योजना और बुकिंग लिंक एक ही जगह बनाता है। TravelLab के साथ अपनी यात्रा की योजना बनाएं!"}, "ru": {"subtitle": "Глобальный гид по путешествиям", "heroTitle": "Ваша поездка в любую точку мира", "heroText": "Соло, пара, друзья, семья, родители или бизнес. Выберите направления и создайте маршрут со ссылками для бронирования.", "plan": "Детали поездки", "from": "Аэропорт/город вылета", "destinations": "Направления", "addDest": "+ Добавить направление", "remove": "Удалить", "date": "Дата вылета", "nights": "Ночей", "people": "Путешественники", "purpose": "Цель", "budget": "Общий бюджет", "outbound": "Туда", "inbound": "Обратно", "timeSlot": "Время вылета", "airline": "Авиакомпания", "airlinePh": "Введите авиакомпанию", "generate": "Создать маршрут", "itinerary": "Ваш маршрут", "day": "День", "move": "Переезд", "intro": "Гид по направлению", "booking": "Сравнить цены и забронировать", "disclosure": "Некоторые ссылки партнёрские. Мы можем получить комиссию при бронировании по ним.", "save": "Сохранить поездку", "share": "Копировать ссылку", "saved": "Сохранённые поездки", "load": "Открыть", "del": "Удалить", "estimate": "Оценка стоимости", "perPerson": "На человека", "total": "Итого", "affiliate": "Партнёрская ссылка", "general": "Обычная ссылка", "recommended": "Рекомендуемые города", "solo": "Соло", "couple": "Пара", "friends": "Друзья", "family": "Семья", "parents": "Родители", "business": "Бизнес", "dawn": "Рассвет", "morning": "Утро", "afternoon": "День", "evening": "Вечер", "night": "Поздняя ночь", "arrival": "Прибытие и трансфер в отель", "departure": "Трансфер в аэропорт и вылет", "free": "Свободное время и местная еда", "checkin": "Заселение в отель и отдых", "checkout": "Выезд", "copied": "Ссылка скопирована.", "savedMsg": "Сохранено.", "lang": "Язык", "copyPlan": "Копировать маршрут", "copiedPlan": "Маршрут скопирован.", "purposeGolf": "⛳ Гольф", "shareNow": "Поделиться сейчас", "appShare": "Поделиться", "shareCopied": "Ссылка скопирована", "appShareText": "Бесплатный гид по путешествиям: маршрут и ссылки для бронирования в одном месте. Планируйте поездку с TravelLab!"}, "tr": {"subtitle": "Küresel seyahat rehberi", "heroTitle": "Dünyanın her yerine seyahatiniz", "heroText": "Tek, çift, arkadaşlar, aile, ebeveynler veya iş. Destinasyonları seçin, rezervasyon bağlantılarıyla program oluşturun.", "plan": "Seyahat detayları", "from": "Kalkış havaalanı/şehri", "destinations": "Destinasyonlar", "addDest": "+ Destinasyon ekle", "remove": "Kaldır", "date": "Kalkış tarihi", "nights": "Gece", "people": "Yolcular", "purpose": "Amaç", "budget": "Toplam bütçe", "outbound": "Gidiş", "inbound": "Dönüş", "timeSlot": "Kalkış saati", "airline": "Havayolu", "airlinePh": "Havayolunu yazın", "generate": "Program oluştur", "itinerary": "Programınız", "day": "Gün", "move": "Transfer", "intro": "Destinasyon rehberi", "booking": "Fiyat karşılaştır ve rezervasyon yap", "disclosure": "Bazı bağlantılar ortaklık bağlantısıdır. Onlarla rezervasyon yaparsanız komisyon alabiliriz.", "save": "Seyahatimi kaydet", "share": "Paylaşım URL'sini kopyala", "saved": "Kaydedilen seyahatler", "load": "Aç", "del": "Sil", "estimate": "Tahmini maliyet", "perPerson": "Kişi başı", "total": "Toplam", "affiliate": "Ortaklık bağlantısı", "general": "Genel karşılaştırma bağlantısı", "recommended": "Önerilen şehirler", "solo": "Tek", "couple": "Çift", "friends": "Arkadaşlar", "family": "Aile", "parents": "Ebeveynler", "business": "İş", "dawn": "Şafak", "morning": "Sabah", "afternoon": "Öğleden sonra", "evening": "Akşam", "night": "Gece geç", "arrival": "Varış ve otele transfer", "departure": "Havaalanına transfer ve kalkış", "free": "Serbest zaman ve yerel yemek", "checkin": "Otele giriş ve dinlenme", "checkout": "Çıkış", "copied": "URL kopyalandı.", "savedMsg": "Kaydedildi.", "lang": "Dil", "copyPlan": "Programı kopyala", "copiedPlan": "Program kopyalandı.", "purposeGolf": "⛳ Golf", "shareNow": "Şimdi paylaş", "appShare": "Uygulamayı paylaş", "shareCopied": "Paylaşım bağlantısı kopyalandı", "appShareText": "Seyahat planınızı ve rezervasyon bağlantılarını tek yerde oluşturan ücretsiz seyahat rehberi. Seyahatinizi TravelLab ile planlayın!"}, "nl": {"subtitle": "Wereldwijde reisgids", "heroTitle": "Uw reis, overal ter wereld", "heroText": "Solo, koppel, vrienden, familie, ouders of zaken. Kies bestemmingen en maak een reisplan met boekingslinks.", "plan": "Reisgegevens", "from": "Vertrekluchthaven/-stad", "destinations": "Bestemmingen", "addDest": "+ Bestemming toevoegen", "remove": "Verwijderen", "date": "Vertrekdatum", "nights": "Nachten", "people": "Reizigers", "purpose": "Doel", "budget": "Totaalbudget", "outbound": "Heen", "inbound": "Terug", "timeSlot": "Vertrektijd", "airline": "Luchtvaartmaatschappij", "airlinePh": "Typ luchtvaartmaatschappij", "generate": "Reisplan maken", "itinerary": "Uw reisplan", "day": "Dag", "move": "Transfer", "intro": "Bestemmingsgids", "booking": "Prijzen vergelijken & boeken", "disclosure": "Sommige links zijn affiliatelinks. We kunnen commissie ontvangen als u via hen boekt.", "save": "Mijn reis opslaan", "share": "Deel-URL kopiëren", "saved": "Opgeslagen reizen", "load": "Openen", "del": "Verwijderen", "estimate": "Geschatte kosten", "perPerson": "Per persoon", "total": "Totaal", "affiliate": "Affiliatelink", "general": "Algemene vergelijkingslink", "recommended": "Aanbevolen steden", "solo": "Solo", "couple": "Koppel", "friends": "Vrienden", "family": "Familie", "parents": "Ouders", "business": "Zaken", "dawn": "Dageraad", "morning": "Ochtend", "afternoon": "Middag", "evening": "Avond", "night": "Late nacht", "arrival": "Aankomst en transfer naar hotel", "departure": "Transfer naar luchthaven en vertrek", "free": "Vrije tijd en lokaal eten", "checkin": "Hotel inchecken en rusten", "checkout": "Uitchecken", "copied": "URL gekopieerd.", "savedMsg": "Opgeslagen.", "lang": "Taal", "copyPlan": "Reisplan kopiëren", "copiedPlan": "Reisplan gekopieerd.", "purposeGolf": "⛳ Golf", "shareNow": "Nu delen", "appShare": "App delen", "shareCopied": "Deellink gekopieerd", "appShareText": "Gratis reisgids die je reisplan en boekingslinks op één plek maakt. Plan je reis met TravelLab!"}};

const CITIES=["Seoul","Busan","Jeju","Tokyo","Osaka","Fukuoka","Okinawa","Sapporo","Miyazaki","Taipei","Hong Kong","Shanghai","Beijing","Bangkok","Da Nang","Hanoi","Ninh Binh","Ha Long Bay","Ho Chi Minh","Manila","Cebu","Kuala Lumpur","Singapore","Jakarta","Bali","Manado","Labuan Bajo","Kota Kinabalu","Koh Samui","Khao Lak","Delhi","Dubai","Istanbul","Paris","London","Rome","Barcelona","New York","Los Angeles","Sydney"];
const AIRLINES=["Korean Air","Asiana","Jeju Air","Jin Air","T'way","Air Busan","ANA","JAL","China Airlines","EVA Air","Cathay Pacific","Singapore Airlines","Thai Airways","Vietnam Airlines","AirAsia","Emirates","Qatar Airways","Turkish Airlines","Lufthansa","Air France"];

const KR_AIRPORTS=[
 {code:'ICN',ko:'인천국제공항',en:'Incheon Intl',city:'Seoul'},
 {code:'GMP',ko:'김포국제공항',en:'Gimpo Intl',city:'Seoul'},
 {code:'PUS',ko:'김해국제공항',en:'Gimhae Intl (Busan)',city:'Busan'},
 {code:'TAE',ko:'대구국제공항',en:'Daegu Intl',city:'Daegu'},
 {code:'CJJ',ko:'청주국제공항',en:'Cheongju Intl',city:'Cheongju'},
 {code:'CJU',ko:'제주국제공항',en:'Jeju Intl',city:'Jeju'},
 {code:'MWX',ko:'무안국제공항',en:'Muan Intl',city:'Muan'},
 {code:'YNY',ko:'양양국제공항',en:'Yangyang Intl',city:'Yangyang'},
 {code:'KWJ',ko:'광주공항',en:'Gwangju Airport',city:'Gwangju'},
 {code:'USN',ko:'울산공항',en:'Ulsan Airport',city:'Ulsan'},
 {code:'RSU',ko:'여수공항',en:'Yeosu Airport',city:'Yeosu'},
 {code:'KUV',ko:'군산공항',en:'Gunsan Airport',city:'Gunsan'}];
const DEST_AIRPORTS={
 'Seoul':[['ICN','인천국제공항','Incheon Intl'],['GMP','김포국제공항','Gimpo Intl']],
 'Busan':[['PUS','김해국제공항','Gimhae Intl']],
 'Jeju':[['CJU','제주국제공항','Jeju Intl']],
 'Tokyo':[['NRT','나리타국제공항','Narita Intl'],['HND','하네다공항','Haneda Airport']],
 'Osaka':[['KIX','간사이국제공항','Kansai Intl'],['ITM','이타미공항','Itami Airport']],
 'Fukuoka':[['FUK','후쿠오카공항','Fukuoka Airport']],
 'Okinawa':[['OKA','나하공항(오키나와)','Naha Airport (Okinawa)']],
 'Sapporo':[['CTS','신치토세공항','New Chitose Airport']],
 'Miyazaki':[['KMI','미야자키공항','Miyazaki Airport']],
 'Taipei':[['TPE','타오위안국제공항','Taoyuan Intl'],['TSA','쑹산공항','Songshan Airport']],
 'Hong Kong':[['HKG','홍콩국제공항','Hong Kong Intl']],
 'Shanghai':[['PVG','푸둥국제공항','Pudong Intl'],['SHA','훙차오공항','Hongqiao Airport']],
 'Beijing':[['PEK','베이징 수도국제공항','Beijing Capital Intl'],['PKX','베이징 다싱국제공항','Beijing Daxing Intl']],
 'Bangkok':[['BKK','수완나품공항','Suvarnabhumi Airport'],['DMK','돈므앙공항','Don Mueang Airport']],
 'Da Nang':[['DAD','다낭국제공항','Da Nang Intl']],
 'Hanoi':[['HAN','노이바이국제공항','Noi Bai Intl']],
 'Ninh Binh':[['HAN','하노이 노이바이국제공항 경유','via Hanoi Noi Bai Intl']],
 'Ha Long Bay':[['HAN','하노이 노이바이국제공항 경유','via Hanoi Noi Bai Intl']],
 'Ho Chi Minh':[['SGN','떤선녓국제공항','Tan Son Nhat Intl']],
 'Manila':[['MNL','니노이아키노국제공항','Ninoy Aquino Intl']],
 'Cebu':[['CEB','막탄세부국제공항','Mactan-Cebu Intl']],
 'Kuala Lumpur':[['KUL','쿠알라룸푸르국제공항','Kuala Lumpur Intl']],
 'Singapore':[['SIN','창이국제공항','Changi Airport']],
 'Jakarta':[['CGK','수카르노하타국제공항','Soekarno-Hatta Intl']],
 'Bali':[['DPS','응우라라이국제공항','Ngurah Rai Intl']],
 'Manado':[['MDC','샘라툴랑이국제공항','Sam Ratulangi Intl']],
 'Labuan Bajo':[['LBJ','코모도공항','Komodo Airport']],
 'Kota Kinabalu':[['BKI','코타키나발루국제공항','Kota Kinabalu Intl']],
 'Koh Samui':[['USM','사무이공항','Samui Airport']],
 'Khao Lak':[['HKT','푸켓국제공항 경유','via Phuket Intl']],
 'Delhi':[['DEL','인디라간디국제공항','Indira Gandhi Intl']],
 'Dubai':[['DXB','두바이국제공항','Dubai Intl']],
 'Istanbul':[['IST','이스탄불공항','Istanbul Airport'],['SAW','사비하괵첸공항','Sabiha Gokcen Airport']],
 'Paris':[['CDG','샤를드골공항','Charles de Gaulle Airport'],['ORY','오를리공항','Orly Airport']],
 'London':[['LHR','히드로공항','Heathrow Airport'],['LGW','개트윅공항','Gatwick Airport']],
 'Rome':[['FCO','피우미치노공항','Fiumicino Airport'],['CIA','참피노공항','Ciampino Airport']],
 'Barcelona':[['BCN','엘프라트공항','El Prat Airport']],
 'New York':[['JFK','JFK국제공항','JFK Intl'],['EWR','뉴어크공항','Newark Airport'],['LGA','라과디아공항','LaGuardia Airport']],
 'Los Angeles':[['LAX','로스앤젤레스국제공항','Los Angeles Intl']],
 'Sydney':[['SYD','시드니공항','Sydney Airport']]};
// Flight duration (minutes from Korea) and timezone offset vs KST (hours) per destination city
const FLIGHT_META={
 'Seoul':[65,0],'Busan':[60,0],'Jeju':[65,0],'Tokyo':[150,0],'Osaka':[110,0],'Fukuoka':[80,0],'Okinawa':[130,0],'Sapporo':[165,0],'Miyazaki':[95,0],
 'Taipei':[165,-1],'Hong Kong':[245,0],'Shanghai':[125,-1],'Beijing':[135,-1],
 'Bangkok':[355,-2],'Da Nang':[285,-2],'Hanoi':[275,-2],'Ninh Binh':[275,-2],'Ha Long Bay':[275,-2],
 'Ho Chi Minh':[335,-2],'Manila':[245,-1],'Cebu':[275,-1],'Kuala Lumpur':[385,-1],'Singapore':[395,-1],
 'Jakarta':[435,-2],'Bali':[445,0],'Manado':[420,0],'Labuan Bajo':[480,0],'Kota Kinabalu':[325,-1],
 'Koh Samui':[420,-2],'Khao Lak':[375,-2],'Delhi':[485,-3.5],'Dubai':[575,-5],'Istanbul':[665,-6],
 'Paris':[845,-8],'London':[845,-9],'Rome':[785,-8],'Barcelona':[845,-8],
 'New York':[845,-14],'Los Angeles':[725,-17],'Sydney':[615,1]};
const AIRLINE_KO={'Korean Air':'대한항공','Asiana':'아시아나항공','Jeju Air':'제주항공','Jin Air':'진에어',"T'way":'티웨이항공','Air Busan':'에어부산','Air Seoul':'에어서울','ANA':'전일본공수(ANA)','JAL':'일본항공(JAL)','China Airlines':'중화항공','EVA Air':'에바항공','Cathay Pacific':'캐세이퍼시픽','Singapore Airlines':'싱가포르항공','Thai Airways':'타이항공','Vietnam Airlines':'베트남항공','VietJet Air':'비엣젯항공','AirAsia':'에어아시아','AirAsia X':'에어아시아 X','Cebu Pacific':'세부퍼시픽','Philippine Airlines':'필리핀항공','Malaysia Airlines':'말레이시아항공','Garuda Indonesia':'가루다인도네시아','Emirates':'에미레이트항공','Qatar Airways':'카타르항공','Turkish Airlines':'터키항공','Lufthansa':'루프트한자','Air France':'에어프랑스','Eastar Jet':'이스타항공','Aero K':'에어로케이','Parata Air':'파라타항공'};
function airlineName(a){return lang==='ko'?(AIRLINE_KO[a]||a):a}
// Sample outbound timetables per origin airport > destination city: [airline, departure time]
const ROUTE_TIMETABLE={
 'PUS>Hanoi':[['VietJet Air','08:10'],['Air Busan','21:55'],['Jeju Air','22:35']],
 'ICN>Hanoi':[['VietJet Air','06:40'],['Korean Air','09:05'],['Vietnam Airlines','10:35'],['Asiana','19:20'],['Jeju Air','21:25']],
 'TAE>Hanoi':[['VietJet Air','07:00'],["T'way",'21:40']],
 'CJJ>Hanoi':[['VietJet Air','06:55']],
 'CJU>Hanoi':[['VietJet Air','22:10']],
 'PUS>Da Nang':[['VietJet Air','07:30'],['Air Busan','09:00'],['Jeju Air','21:40']],
 'ICN>Da Nang':[['VietJet Air','06:50'],['Korean Air','18:40'],['Asiana','19:10'],["T'way",'20:35'],['Jeju Air','21:00']],
 'TAE>Da Nang':[['VietJet Air','06:40'],["T'way",'21:30']],
 'CJJ>Da Nang':[['VietJet Air','07:10'],['Aero K','20:50']],
 'PUS>Ho Chi Minh':[['VietJet Air','07:20'],['Air Busan','20:30']],
 'ICN>Ho Chi Minh':[['VietJet Air','06:30'],['Korean Air','09:00'],['Vietnam Airlines','10:20'],['Asiana','19:30']],
 'PUS>Bangkok':[['Air Busan','08:30'],['Jin Air','19:40'],['Jeju Air','20:10']],
 'ICN>Bangkok':[['Thai Airways','09:35'],['Korean Air','09:40'],['Asiana','10:10'],['Jeju Air','20:05'],['Jin Air','20:40'],['AirAsia X','21:15']],
 'TAE>Bangkok':[["T'way",'20:20']],
 'PUS>Tokyo':[['Air Busan','09:00'],['Jeju Air','10:30'],['Korean Air','13:20']],
 'ICN>Tokyo':[['Korean Air','09:00'],['Asiana','09:10'],['ANA','12:40'],['Jeju Air','13:00'],['Jin Air','14:10']],
 'GMP>Tokyo':[['Korean Air','08:40'],['Asiana','09:00'],['ANA','12:30'],['JAL','19:50']],
 'PUS>Osaka':[['Air Busan','08:40'],['Jeju Air','09:20'],['Korean Air','12:50']],
 'ICN>Osaka':[['Korean Air','09:05'],['Asiana','09:15'],['Jeju Air','10:20'],['Jin Air','13:40']],
 'PUS>Fukuoka':[['Air Busan','08:20'],['Jeju Air','09:10'],['Korean Air','11:30']],
 'ICN>Fukuoka':[['Korean Air','08:50'],['Asiana','09:00'],['Jeju Air','10:40']],
 'PUS>Taipei':[['Air Busan','09:10'],['Jeju Air','10:00'],['China Airlines','13:00']],
 'ICN>Taipei':[['Korean Air','09:10'],['EVA Air','12:40'],['China Airlines','13:10'],['Jeju Air','20:30']],
 'TAE>Taipei':[["T'way",'10:30']],
 'PUS>Cebu':[['Air Busan','20:20'],['Jeju Air','21:00']],
 'ICN>Cebu':[['Korean Air','19:30'],['Jeju Air','20:40'],['Jin Air','21:10'],['Cebu Pacific','01:00']],
 'PUS>Manila':[['Air Busan','20:00'],['Cebu Pacific','01:20']],
 'ICN>Manila':[['Korean Air','09:20'],['Asiana','19:50'],['Cebu Pacific','00:50'],['Philippine Airlines','12:30']],
 'PUS>Kuala Lumpur':[['AirAsia X','09:30']],
 'ICN>Kuala Lumpur':[['Korean Air','10:00'],['Malaysia Airlines','11:00'],['AirAsia X','08:20'],['Jin Air','16:30']],
 'PUS>Singapore':[['Air Busan','18:30']],
 'ICN>Singapore':[['Korean Air','09:30'],['Singapore Airlines','09:00'],['Asiana','16:40'],["T'way",'20:20']],
 'ICN>Bali':[['Korean Air','18:20'],['Garuda Indonesia','11:20'],['Jeju Air','17:30']],
 'PUS>Bali':[['Air Busan','17:40']],
 'ICN>Kota Kinabalu':[['Jeju Air','19:00'],['Jin Air','19:30'],['Air Busan','20:10']],
 'PUS>Kota Kinabalu':[['Air Busan','19:50']],
 'ICN>Hong Kong':[['Korean Air','09:00'],['Asiana','09:20'],['Cathay Pacific','13:40'],['Jeju Air','20:30']],
 'PUS>Hong Kong':[['Air Busan','09:30'],['Hong Kong Express','14:00']],
 'ICN>Shanghai':[['Korean Air','09:00'],['Asiana','09:30'],['China Eastern','13:00']],
 'PUS>Shanghai':[['Air Busan','10:00'],['Korean Air','12:40']],
 'ICN>Beijing':[['Korean Air','09:00'],['Asiana','09:20'],['Air China','13:30']],
 'PUS>Beijing':[['Air Busan','09:40']],
 'ICN>Jakarta':[['Korean Air','15:40'],['Garuda Indonesia','11:00'],['Asiana','16:20']],
 'ICN>Dubai':[['Emirates','23:55'],['Korean Air','13:20']],
 'ICN>Istanbul':[['Turkish Airlines','23:20'],['Asiana','10:20']],
 'ICN>Paris':[['Korean Air','13:20'],['Air France','09:00'],["T'way",'11:30']],
 'ICN>London':[['Korean Air','13:00'],['Asiana','12:40']],
 'ICN>Rome':[['Korean Air','12:50'],["T'way",'11:00']],
 'ICN>Barcelona':[['Korean Air','13:10'],["T'way",'11:20']],
 'ICN>New York':[['Korean Air','10:00'],['Asiana','10:20'],['Air Premia','21:30']],
 'ICN>Los Angeles':[['Korean Air','14:30'],['Asiana','14:50'],['Air Premia','13:20']],
 'ICN>Sydney':[['Korean Air','19:00'],['Asiana','20:00'],['Jetstar','21:30']],
 'PUS>Jeju':[['Air Busan','07:00'],['Jeju Air','08:30'],['Korean Air','10:00'],['Jin Air','13:00']],
 'GMP>Jeju':[['Korean Air','06:30'],['Asiana','07:00'],['Jeju Air','08:00'],['Jin Air','09:30']],
 'GMP>Busan':[['Korean Air','07:00'],['Air Busan','08:30'],['Jin Air','10:00']]};
// Return departure time patterns (local time at destination) rotated by airline index
const RETURN_TIMES=['23:55','10:30','01:10','21:40','09:15','13:20'];
const GENERIC_AIRLINES=['Korean Air','Jeju Air','Jin Air',"T'way",'Asiana'];
function krAirport(code){return KR_AIRPORTS.find(a=>a.code===code)}
const EXTRA_CITY_IATA={'나트랑':'NHA','nha trang':'NHA','냐짱':'NHA','푸꾸옥':'PQC','phu quoc':'PQC','달랏':'DLI','다랏':'DLI','da lat':'DLI','달라트':'DLI','나하':'OKA','naha':'OKA','오키나와':'OKA','okinawa':'OKA','삿포로':'CTS','sapporo':'CTS','미야자키':'KMI','miyazaki':'KMI','교토':'KIX','kyoto':'KIX','고베':'KIX','kobe':'KIX','보라카이':'MPH','boracay':'MPH','푸켓':'HKT','phuket':'HKT','치앙마이':'CNX','chiang mai':'CNX','끄라비':'KBV','krabi':'KBV','파타야':'BKK','pattaya':'BKK','시엠립':'REP','siem reap':'REP','프놈펜':'PNH','phnom penh':'PNH','비엔티안':'VTE','vientiane':'VTE','양곤':'RGN','yangon':'RGN','울란바토르':'UBN','ulaanbaatar':'UBN','광저우':'CAN','guangzhou':'CAN','선전':'SZX','shenzhen':'SZX','청두':'CTU','chengdu':'CTU','시안':'XIY','xi an':'XIY','칭다오':'TAO','qingdao':'TAO','다롄':'DLC','dalian':'DLC','항저우':'HGH','hangzhou':'HGH','샤먼':'XMN','xiamen':'XMN','충칭':'CKG','chongqing':'CKG','마카오':'MFM','macau':'MFM','덴파사르':'DPS','denpasar':'DPS','클라크':'CRK','clark':'CRK','다바오':'DVO','davao':'DVO','뉴욕':'JFK','로스앤젤레스':'LAX','샌프란시스코':'SFO','san francisco':'SFO','시애틀':'SEA','seattle':'SEA','시카고':'ORD','chicago':'ORD','호놀룰루':'HNL','honolulu':'HNL','괌':'GUM','guam':'GUM','사이판':'SPN','saipan':'SPN','파리':'CDG','런던':'LHR','로마':'FCO','바르셀로나':'BCN','프라하':'PRG','prague':'PRG','빈':'VIE','vienna':'VIE','취리히':'ZRH','zurich':'ZRH','암스테르담':'AMS','amsterdam':'AMS','프랑크푸르트':'FRA','frankfurt':'FRA','뮌헨':'MUC','munich':'MUC','베를린':'BER','berlin':'BER','마드리드':'MAD','madrid':'MAD','리스본':'LIS','lisbon':'LIS','이스탄불':'IST','두바이':'DXB','카이로':'CAI','cairo':'CAI','케이프타운':'CPT','cape town':'CPT','시드니':'SYD','멜버른':'MEL','melbourne':'MEL','브리즈번':'BNE','brisbane':'BNE','오클랜드':'AKL','auckland':'AKL','델리':'DEL','뭄바이':'BOM','mumbai':'BOM'};
const EXTRA_CITY_KO={'Nha Trang':'나트랑','Phu Quoc':'푸꾸옥','Da Lat':'달랏','Naha':'나하','Okinawa':'오키나와','Sapporo':'삿포로','Miyazaki':'미야자키','Kyoto':'교토','Kobe':'고베','Boracay':'보라카이','Phuket':'푸켓','Chiang Mai':'치앙마이','Krabi':'끄라비','Pattaya':'파타야','Siem Reap':'시엠립','Phnom Penh':'프놈펜','Vientiane':'비엔티안','Yangon':'양곤','Ulaanbaatar':'울란바토르','Guangzhou':'광저우','Shenzhen':'선전','Chengdu':'청두','Qingdao':'칭다오','Dalian':'다롄','Hangzhou':'항저우','Xiamen':'샤먼','Chongqing':'충칭','Macau':'마카오','Denpasar':'덴파사르','Clark':'클라크','Davao':'다바오','San Francisco':'샌프란시스코','Seattle':'시애틀','Chicago':'시카고','Honolulu':'호놀룰루','Guam':'괌','Saipan':'사이판','Prague':'프라하','Vienna':'빈','Zurich':'취리히','Amsterdam':'암스테르담','Frankfurt':'프랑크푸르트','Munich':'뮌헨','Berlin':'베를린','Madrid':'마드리드','Lisbon':'리스본','Cairo':'카이로','Cape Town':'케이프타운','Melbourne':'멜버른','Brisbane':'브리즈번','Auckland':'오클랜드','Mumbai':'뭄바이'};
const ALL_IATA=(function(){const s=new Set();KR_AIRPORTS.forEach(a=>s.add(a.code));Object.values(DEST_AIRPORTS).forEach(l=>l.forEach(a=>s.add(a[0])));Object.values(EXTRA_CITY_IATA).forEach(c=>s.add(c));return s})();
function iataFromText(text){
 const up=String(text||'').trim().toUpperCase(); if(!up)return '';
 const parts=up.split(/[^A-Z]+/);
 for(const p of parts){if(p.length===3&&ALL_IATA.has(p))return p}
 return '';
}
function cityIata(name){
 const raw=String(name||'').trim(); if(!raw)return '';
 const inf=cityInfo(raw);
 if(DEST_AIRPORTS[inf.name])return DEST_AIRPORTS[inf.name][0][0];
 if(EXTRA_CITY_IATA[raw])return EXTRA_CITY_IATA[raw];
 if(EXTRA_CITY_IATA[raw.toLowerCase()])return EXTRA_CITY_IATA[raw.toLowerCase()];
 if(EXTRA_CITY_IATA[inf.name])return EXTRA_CITY_IATA[inf.name];
 return '';
}
function originAirportFor(name){
 const s=String(name||'').trim(); if(!s)return '';
 const k=s.toLowerCase().replace(/\s+/g,'');
 if(k.indexOf('김포')>=0||k.indexOf('gimpo')>=0)return 'GMP';
 if(k.indexOf('부산')>=0||k.indexOf('김해')>=0||k.indexOf('busan')>=0||k.indexOf('gimhae')>=0)return 'PUS';
 if(k.indexOf('제주')>=0||k.indexOf('jeju')>=0)return 'CJU';
 if(k.indexOf('대구')>=0||k.indexOf('daegu')>=0)return 'TAE';
 if(k.indexOf('청주')>=0||k.indexOf('cheongju')>=0)return 'CJJ';
 if(k.indexOf('무안')>=0||k.indexOf('muan')>=0)return 'MWX';
 if(k.indexOf('양양')>=0||k.indexOf('yangyang')>=0)return 'YNY';
 if(k.indexOf('광주')>=0||k.indexOf('gwangju')>=0)return 'KWJ';
 if(k.indexOf('울산')>=0||k.indexOf('ulsan')>=0)return 'USN';
 if(k.indexOf('여수')>=0||k.indexOf('yeosu')>=0)return 'RSU';
 if(k.indexOf('군산')>=0||k.indexOf('gunsan')>=0)return 'KUV';
 const up=iataFromText(s); if(up&&krAirport(up))return up;
 if(k.indexOf('인천')>=0||k.indexOf('incheon')>=0||k.indexOf('서울')>=0||k.indexOf('seoul')>=0||k==='icn')return 'ICN';
 return '';
}
function codeFromText(text){
 const i=iataFromText(text); if(i)return i;
 const t=String(text||'').trim(); if(!t)return '';
 const o=originAirportFor(t); if(o)return o;
 return cityIata(t);
}
function airportLabel(code,custom){
 if(code==='CUSTOM'){const c=codeFromText(custom);const t=String(custom||'').trim();return t?(c&&t.toUpperCase().indexOf(c)<0?t+' ('+c+')':t):F('customAirport')}
 if(!code)return '';
 const kr=krAirport(code);
 if(kr)return (lang==='ko'?kr.ko:kr.en)+' ('+kr.code+')';
 for(const city of Object.keys(DEST_AIRPORTS)){const hit=DEST_AIRPORTS[city].find(a=>a[0]===code);if(hit)return (lang==='ko'?hit[1]:hit[2])+' ('+hit[0]+')'}
 if(custom&&String(custom).trim())return String(custom).trim()+' ('+code+')';
 return code;
}
function destAirportOptions(cityName){
 const inf=cityInfo(cityName);
 if(DEST_AIRPORTS[inf.name])return DEST_AIRPORTS[inf.name];
 const code=cityIata(cityName);
 if(code)return [[code,(EXTRA_CITY_KO[inf.name]||inf.ko||inf.name)+' 국제공항',(inf.name||String(cityName||''))+' Intl']];
 return [];
}
function destDefaultCode(cityName){const o=destAirportOptions(cityName);return o.length?o[0][0]:''}
function effectiveCode(sel,custom,fallback){
 let c='';
 if(sel==='CUSTOM')c=codeFromText(custom);
 else if(sel)c=/^[A-Z]{3}$/.test(sel)?sel:cityIata(sel);
 else c=(fallback==='CUSTOM'?'':(fallback||''));
 return c||'';
}
const EXTRA_CITY_ALIAS={'나트랑':'Nha Trang','냐짱':'Nha Trang','푸꾸옥':'Phu Quoc','달랏':'Da Lat','다랏':'Da Lat','달라트':'Da Lat','나하':'Naha','오키나와':'Okinawa','오키나와섬':'Okinawa','삿포로':'Sapporo','미야자키':'Miyazaki','miyazaki':'Miyazaki','교토':'Kyoto','고베':'Kobe','보라카이':'Boracay','푸켓':'Phuket','치앙마이':'Chiang Mai','끄라비':'Krabi','파타야':'Pattaya','시엠립':'Siem Reap','프놈펜':'Phnom Penh','비엔티안':'Vientiane','양곤':'Yangon','울란바토르':'Ulaanbaatar','광저우':'Guangzhou','선전':'Shenzhen','청두':'Chengdu','시안':"Xi'an",'칭다오':'Qingdao','다롄':'Dalian','항저우':'Hangzhou','샤먼':'Xiamen','충칭':'Chongqing','마카오':'Macau','덴파사르':'Denpasar','클라크':'Clark','다바오':'Davao','샌프란시스코':'San Francisco','시애틀':'Seattle','시카고':'Chicago','호놀룰루':'Honolulu','괌':'Guam','사이판':'Saipan','파리':'Paris','런던':'London','로마':'Rome','바르셀로나':'Barcelona','프라하':'Prague','빈':'Vienna','취리히':'Zurich','암스테르담':'Amsterdam','프랑크푸르트':'Frankfurt','뮌헨':'Munich','베를린':'Berlin','마드리드':'Madrid','리스본':'Lisbon','이스탄불':'Istanbul','두바이':'Dubai','카이로':'Cairo','케이프타운':'Cape Town','시드니':'Sydney','멜버른':'Melbourne','브리즈번':'Brisbane','오클랜드':'Auckland','델리':'Delhi','뭄바이':'Mumbai'};
function displayCity(name){const v=String(name==null?'':name).trim();if(!v)return '';const inf=cityInfo(v);if(lang==='ko'){return (inf.ko&&inf.ko!==v)?inf.ko:(EXTRA_CITY_KO[inf.name]||inf.ko||v)}return v}
function canonicalCity(text){const v=String(text||'').trim();if(!v)return '';const n=cityInfo(v).name||v;if(EXTRA_CITY_ALIAS[n])return EXTRA_CITY_ALIAS[n];const en=Object.keys(EXTRA_CITY_KO).find(k=>EXTRA_CITY_KO[k]===n);return en||n}
function flightMeta(cityName){const inf=cityInfo(cityName);return FLIGHT_META[inf.name]||[300,-1]}
function addMinutesToTime(hhmm,mins){const total=timeMin(hhmm,540)+Math.round(mins);const day=Math.floor(total/1440);return {time:fmtTime(total),nextDay:day>0}}
function slotOf(hhmm){const m=timeMin(hhmm,540);return m<360?'dawn':m<720?'morning':m<1080?'afternoon':m<1320?'evening':'night'}
// Build sample flight options. dir: 'out' (Korea -> first destination) or 'in' (last destination -> Korea)
function flightOptions(dir){
 const dests=(state.dests||[]).filter(Boolean);
 if(!dests.length)return [];
 const cityName=dir==='out'?cityInfo(dests[0]).name:cityInfo(dests[dests.length-1]).name;
 const [dur,tz]=flightMeta(cityName);
 const krCode=dir==='out'?effectiveCode(state.fromAirport,state.fromAirportCustom,''):effectiveCode(state.inDestAirport,state.inDestAirportCustom,'');
 const destCode=dir==='out'?effectiveCode(state.outDestAirport,state.outDestAirportCustom,destDefaultCode(dests[0])):effectiveCode(state.inFromAirport,state.inFromAirportCustom,destDefaultCode(dests[dests.length-1]));
 if(!krCode||!destCode)return [];
 const gateway={'Ninh Binh':'Hanoi','Ha Long Bay':'Hanoi'}[cityName]||cityName;
 let entries=ROUTE_TIMETABLE[krCode+'>'+gateway];
 if(dir==='in'&&entries)entries=entries.map(([air],i)=>[air,RETURN_TIMES[i%RETURN_TIMES.length]]);
 if(!entries){
   const pool=krCode==='PUS'?['Air Busan','Jeju Air','Jin Air','Korean Air']:GENERIC_AIRLINES;
   const starts=dir==='out'?['06:40','09:05','13:20','19:30','22:10']:['01:10','10:30','13:20','21:40','23:55'];
   entries=pool.map((air,i)=>[air,starts[i%starts.length]]);
 }
 return entries.map(([air,dep])=>{
   const arr=dir==='out'?addMinutesToTime(dep,dur+tz*60):addMinutesToTime(dep,dur-tz*60);
   return {airline:air,dep,arr:arr.time,nextDay:arr.nextDay,dur,
     fromCode:dir==='out'?krCode:destCode,toCode:dir==='out'?destCode:krCode,city:cityName};
 });
}
function durLabel(mins){const h=Math.floor(mins/60),m=mins%60;return lang==='ko'?h+'시간'+(m?' '+m+'분':''):h+'h'+(m?' '+m+'m':'')}

const $=s=>document.querySelector(s);
const esc=x=>String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const LS_LANG='travellab-v2-lang',LS_TRIPS='travellab-v2-trips';
function storageGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function storageSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
(function purgeLegacyStorage(){try{['travellab-lang-v1','travellab-trips-v1','travellab-peter','travellab-draft','travellab-v1-lang','travellab-v1-trips','travellab-v1-draft','tl-lang','tl-trips','tl-draft','tl-state','tl-config','tl-form'].forEach(k=>localStorage.removeItem(k))}catch(e){}})();
function normalizeLangCode(c){const q=String(c||'').trim().toLowerCase();if(!q)return null;if(q==='zh'||q==='zh-cn'||q==='zh-hans'||q==='cn')return 'zh-CN';if(q==='zh-tw'||q==='zh-hant'||q==='tw')return 'zh-TW';const hit=LANGS.find(l=>l.code.toLowerCase()===q);return hit?hit.code:null}
function queryLang(){try{const q=new URLSearchParams(location.search).get('lang');return q?normalizeLangCode(q):null}catch(e){return null}}
function pathLang(){try{const m=location.pathname.match(/\/travellab\/([a-z]{2}(?:-[a-z]{2})?)(?:\/|$)/i);return m?normalizeLangCode(m[1]):null}catch(e){return null}}
let lang=queryLang()||pathLang()||storageGet(LS_LANG)||detectLang();
let state=defaultState();
function detectLang(){const n=(navigator.language||'en').toLowerCase();if(n.startsWith('zh-tw')||n.startsWith('zh-hk'))return 'zh-TW';if(n.startsWith('zh'))return 'zh-CN';const base=n.split('-')[0];return LANGS.some(l=>l.code===base)?base:'en'}
function defaultState(){return {from:'',fromAirport:'',fromAirportCustom:'',outDestAirport:'',outDestAirportCustom:'',inFromAirport:'',inFromAirportCustom:'',inDestAirport:'',inDestAirportCustom:'',outFlightPick:'',inFlightPick:'',dests:[''],date:'',nights:'',people:'',purpose:'',purposes:[],stayTypes:[],budget:'',outTime:'',outAir:'',outDepTime:'',outArrTime:'',inTime:'',inAir:'',inDepTime:'',inArrTime:'',flightConfirmed:false,destNights:[],cityStay:{}}}

const PURPOSES=['healing','food','sightseeing','activity','relaxation','shopping','nature','golf','parents','family','business'];
const STAY_TYPES=['hotel','resort','poolVilla','ryokan','guesthouse','apartment','cruise','other'];
function normalizeState(){
 if(!state||typeof state!=='object')state=defaultState();
 const d=defaultState();
 for(const k of Object.keys(d))if(state[k]===undefined)state[k]=d[k];
 if(!Array.isArray(state.dests)||!state.dests.length)state.dests=d.dests;
 state.dests=state.dests.map(x=>x==null?'':String(x));
 if(!Array.isArray(state.purposes)){
  const legacy={family:['family'],parents:['parents'],business:['business'],couple:['healing','food'],friends:['sightseeing','food'],solo:['sightseeing']};
  state.purposes=legacy[state.purpose]||[];
 }
 state.purposes=state.purposes.filter(x=>PURPOSES.includes(x));
 state.purpose=state.purposes[0]||'sightseeing';
 if(!Array.isArray(state.stayTypes))state.stayTypes=[];
 state.stayTypes=state.stayTypes.filter(x=>STAY_TYPES.includes(x));
 state.flightConfirmed=!!state.flightConfirmed;
 state.outTime=state.outDepTime?slotOf(state.outDepTime):'';
 state.inTime=state.inDepTime?slotOf(state.inDepTime):'';
 if(!state.fromAirport&&String(state.from||'').trim())state.fromAirport=originAirportFor(state.from);
 if(state.fromAirport&&state.fromAirport!=='CUSTOM'&&!krAirport(state.fromAirport))state.fromAirport='';
 if(state.fromAirport!=='CUSTOM')state.fromAirportCustom='';
 if(!state.inDestAirport)state.inDestAirport=state.fromAirport||'';
 if(state.inDestAirport&&state.inDestAirport!=='CUSTOM'&&!krAirport(state.inDestAirport))state.inDestAirport='';
 if(state.inDestAirport!=='CUSTOM')state.inDestAirportCustom='';
 const firstD=(state.dests||[]).find(Boolean)||'';
 const lastD=[...state.dests].reverse().find(Boolean)||'';
 if(firstD){const outOpts=destAirportOptions(firstD).map(o=>o[0]);if(state.outDestAirport&&state.outDestAirport!=='CUSTOM'&&!outOpts.includes(state.outDestAirport))state.outDestAirport=''}else state.outDestAirport='';
 if(state.outDestAirport!=='CUSTOM')state.outDestAirportCustom='';
 if(lastD){const inOpts=destAirportOptions(lastD).map(o=>o[0]);if(state.inFromAirport&&state.inFromAirport!=='CUSTOM'&&!inOpts.includes(state.inFromAirport))state.inFromAirport=''}else state.inFromAirport='';
 if(state.inFromAirport!=='CUSTOM')state.inFromAirportCustom='';
 if(!state.cityStay||typeof state.cityStay!=='object'||Array.isArray(state.cityStay))state.cityStay={};
 Object.keys(state.cityStay).forEach(k=>{const v=state.cityStay[k];const ok=k==='Ha Long Bay'?['cruise','dayPoolVilla','dayHotel','dayResort'].includes(v):(STAY_TYPES.includes(v)&&v!=='cruise');if(!ok)delete state.cityStay[k]});
 if(!Array.isArray(state.destNights))state.destNights=[];
 state.destNights=state.dests.map((d,i)=>{const v=Math.round(Number((state.destNights||[])[i]));return (d&&Number.isFinite(v)&&v>0)?Math.min(30,v):0});
 if(state.destNights.some((v,i)=>v>0&&state.dests[i])){
  state.destNights=state.destNights.map((v,i)=>state.dests[i]?(v>0?v:1):0);
  state.nights=state.destNights.reduce((a,b)=>a+b,0);
 }
 return state;
}
function F(k){
 const D={
 ko:{purposeHint:'여러 개 선택 가능',depTime:'출발 시간',arrTime:'도착 시간',flightCheck:'항공 시간 확인',flightCheckText:'가는 편과 오는 편의 출발·도착 시간을 확인했습니다. 이 시간을 기준으로 1일차와 마지막 날 일정을 짜겠습니다.',confirmFirst:'항공 시간을 먼저 확인해 주세요',confirmFirstText:'가는 편·오는 편의 출발 시간과 도착 시간을 입력한 뒤 “항공 시간 확인”에 체크하면 맞춤 일정과 예약 상품을 만들 수 있습니다.',purposeReflect:'선택한 여행 목적 반영',flightSummary:'확인한 항공 일정',outboundFlight:'가는 편',inboundFlight:'오는 편',airportExit:'입국·수하물 수령 후 공항 출발 예상',hotelArrive:'숙소 도착·체크인 예상',earlyCheckin:'체크인 시간 전 도착할 수 있어 짐 보관 또는 얼리 체크인을 미리 요청하세요.',lateCheckin:'늦게 도착하므로 첫날은 가벼운 저녁과 휴식 위주로 잡았습니다.',leaveHotel:'숙소에서 공항으로 출발',airportBy:'공항 도착 권장',nextDay:'다음 날 도착 가능',purposeBox:'목적 반영 포인트',bookingForPlan:'이 일정에 맞는 여행상품',planFirst:'먼저 위 상세 플랜을 확인하고, 아래 상품을 예약하세요.',transfer:'이동',cruiseStay:'크루즈 선실 1박',noPurpose:'선택한 목적 없음 · 기본 관광 일정',fromAirport:'출발 공항',destAirport:'도착 공항',returnFromAirport:'오는 편 출발 공항',returnDestAirport:'오는 편 도착 공항',customAirport:'직접 입력',customAirportPh:'공항 이름/코드 직접 입력 (예: 김해국제공항 PUS)',timetable:'항공사·시간표에서 선택',timetableNote:'예시 시간표입니다. 실제 운항 요일·시간은 예약 페이지에서 꼭 확인하세요.',chooseFlight:'항공편을 선택하면 항공사와 출발·도착 시간이 자동 입력됩니다.',flightDur:'비행시간 약',nextDayMark:'다음 날 도착',selectedFlight:'선택한 항공편',needFields:'필수 항목을 입력해 주세요: ',needFrom:'출발 도시·공항',needDest:'여행지',needDate:'출발일',needNights:'숙박 박 수',needPeople:'인원',blankHint:'출발 도시·여행지·출발일·숙박 박 수·인원을 입력하면 맞춤 일정표와 예약 링크가 만들어집니다.',flightTimesMissing:'가는 편·오는 편의 출발 시간과 도착 시간을 입력해 주세요.',phFrom:'출발 도시 선택 (예: 부산, 서울)',phDest:'여행지 선택 (예: 하노이, 도쿄)',phNights:'예: 3',phPeople:'예: 2',phBudget:'예: 1500000',phAirport:'공항 선택',phTimeSlot:'선택 안 함',timetableNeed:'출발 도시와 여행지를 고르면 항공 시간표가 표시됩니다.',returnDate:'귀국일'},
 en:{purposeHint:'Select multiple',depTime:'Departure time',arrTime:'Arrival time',flightCheck:'Flight times checked',flightCheckText:'I have checked outbound and return departure/arrival times. Day 1 and the final day will be planned around them.',confirmFirst:'Please check flight times first',confirmFirstText:'Enter outbound and return departure/arrival times, tick “Flight times checked”, then create the itinerary and booking options.',purposeReflect:'How your purposes shape this plan',flightSummary:'Checked flights',outboundFlight:'Outbound',inboundFlight:'Return',airportExit:'Estimated airport exit after immigration/baggage',hotelArrive:'Estimated hotel arrival/check-in',earlyCheckin:'You may arrive before check-in; request luggage storage or early check-in ahead.',lateCheckin:'Late arrival: keep day 1 to a light dinner and rest.',leaveHotel:'Leave hotel for airport',airportBy:'Recommended airport arrival',nextDay:'May arrive next day',purposeBox:'Purpose highlights',bookingForPlan:'Travel products for this itinerary',planFirst:'Review the detailed plan above, then book the products below.',transfer:'Transfer',cruiseStay:'Overnight cruise cabin',noPurpose:'No purpose selected · standard sightseeing plan',fromAirport:'Departure airport',destAirport:'Arrival airport',returnFromAirport:'Return departure airport',returnDestAirport:'Return arrival airport',customAirport:'Type manually',customAirportPh:'Type airport name/code (e.g. Gimhae PUS)',timetable:'Choose airline & timetable',timetableNote:'Sample timetable. Always confirm actual operating days/times on the booking page.',chooseFlight:'Picking a flight auto-fills the airline and departure/arrival times.',flightDur:'Flight time approx.',nextDayMark:'arrives next day',selectedFlight:'Selected flight',needFields:'Please fill in: ',needFrom:'Departure city/airport',needDest:'Destination',needDate:'Departure date',needNights:'Nights',needPeople:'Travelers',blankHint:'Enter your departure city, destination, departure date, nights and travelers to build a custom itinerary with booking links.',flightTimesMissing:'Enter the outbound and return departure and arrival times.',phFrom:'Choose departure city (e.g. Busan, Seoul)',phDest:'Choose destination (e.g. Hanoi, Tokyo)',phNights:'e.g. 3',phPeople:'e.g. 2',phBudget:'e.g. 1500',phAirport:'Select airport',phTimeSlot:'No preference',timetableNeed:'Select the departure city and destination to see the sample timetable.',returnDate:'Return date'}};
 return (D[lang]||D.en)[k]||D.en[k]||k;
}
function purposeLabel(k){
 if(k==='golf')return (I18N[lang]&&I18N[lang].purposeGolf)||I18N.en.purposeGolf||'⛳ Golf';
 const ko={healing:'힐링',food:'미식',sightseeing:'관광',activity:'액티비티',relaxation:'휴양',shopping:'쇼핑',nature:'자연·풍경',parents:'효도',family:'가족',business:'비즈니스'};
 const en={healing:'Healing',food:'Food',sightseeing:'Sightseeing',activity:'Activities',relaxation:'Relaxation',shopping:'Shopping',nature:'Nature & scenery',parents:'Parents',family:'Family',business:'Business'};
 return (lang==='ko'?ko:en)[k]||k;
}
function purposeLabels(){normalizeState();return state.purposes.length?state.purposes.map(purposeLabel).join(' · '):F('noPurpose')}
function hasPurpose(k){return Array.isArray(state.purposes)&&state.purposes.includes(k)}
function stayLabel(k){
 const ko={hotel:'호텔',resort:'리조트',poolVilla:'풀빌라',ryokan:'온천 료칸',guesthouse:'게스트하우스',apartment:'아파트·레지던스',cruise:'크루즈',other:'기타'};
 const en={hotel:'Hotel',resort:'Resort',poolVilla:'Pool villa',ryokan:'Onsen ryokan',guesthouse:'Guesthouse',apartment:'Apartment / residence',cruise:'Cruise',other:'Other'};
 const ja={hotel:'ホテル',resort:'リゾート',poolVilla:'プールヴィラ',ryokan:'温泉旅館',guesthouse:'ゲストハウス',apartment:'アパート・レジデンス',cruise:'クルーズ',other:'その他'};
 const zh={hotel:'酒店',resort:'度假村',poolVilla:'泳池别墅',ryokan:'温泉旅馆',guesthouse:'民宿/客栈',apartment:'公寓·酒店式公寓',cruise:'游轮',other:'其他'};
 const tw={hotel:'飯店',resort:'度假村',poolVilla:'泳池別墅',ryokan:'溫泉旅館',guesthouse:'民宿/客棧',apartment:'公寓·酒店式公寓',cruise:'郵輪',other:'其他'};
 const m=lang==='ko'?ko:lang==='ja'?ja:lang==='zh-CN'?zh:lang==='zh-TW'?tw:en;
 return m[k]||k;
}
function stayLabels(){normalizeState();return state.stayTypes.map(stayLabel).join(' · ')}
function staySearchTerm(k){
 const ko={hotel:'호텔',resort:'리조트',poolVilla:'풀빌라',ryokan:'온천 료칸',guesthouse:'게스트하우스',apartment:'레지던스 아파트',cruise:'크루즈',other:'숙소'};
 const en={hotel:'hotel',resort:'resort',poolVilla:'pool villa',ryokan:'onsen ryokan',guesthouse:'guesthouse',apartment:'apartment residence',cruise:'cruise',other:'accommodation'};
 return (lang==='ko'?ko:en)[k]||k;
}
function stayGuideLine(k,dest){
 const ko={
  hotel:`호텔 위주: ${dest} 주요 역·관광지 가까운 호텔을 우선하고, 조식 포함 여부와 체크인 시간, 엘리베이터·프런트 24시간 운영을 확인하세요.`,
  resort:`리조트 위주: ${dest} 해변·전망 좋은 리조트에서 수영장·조식·셔틀을 즐기는 일정으로, 시설 이용 시간과 해변까지 거리를 확인하세요.`,
  poolVilla:`풀빌라 위주: ${dest} 프라이빗 풀빌라에서 수영과 휴식을 중심으로 잡고, 진짜 전용 풀인지·조식/플로팅 조식·픽업 포함 여부를 확인하세요.`,
  ryokan:`온천 료칸 위주: ${dest} 온천 료칸에서 대욕장·객실 노천탕과 가이세키 석식을 즐기고, 석식 시간과 이용 규칙을 확인하세요.`,
  guesthouse:`게스트하우스 위주: ${dest} 게스트하우스에서 가성비와 현지 분위기를 살리고, 공용 욕실 여부·소음·짐 보관과 체크인 방식을 확인하세요.`,
  apartment:`아파트·레지던스 위주: ${dest} 주방·세탁기가 있는 레지던스로 장기·가족 여행에 맞추고, 청소 주기와 보증금·관리비 포함 여부를 확인하세요.`,
  cruise:`크루즈 위주: ${dest} 크루즈 선실에서 숙박하며 석양·동굴·카약 일정을 즐기고, 승선 시간·선실 등급·식사 포함 범위를 확인하세요.`,
  other:`기타 숙소 위주: ${dest} 한옥·민박·캠핑 등 이색 숙소를 비교하고, 화장실·난방/냉방과 이동 편의성을 확인하세요.`};
 const en={
  hotel:`Hotel focus: prioritize hotels near ${dest} stations/sights; check breakfast, check-in time, elevator and 24-hour front desk.`,
  resort:`Resort focus: enjoy pool, breakfast and shuttles at a scenic ${dest} resort; check facility hours and beach distance.`,
  poolVilla:`Pool-villa focus: center the stay on private-pool swimming and rest in ${dest}; confirm the pool is truly private and whether breakfast/floating breakfast and pickup are included.`,
  ryokan:`Onsen ryokan focus: enjoy communal/private open-air baths and kaiseki dinner in ${dest}; check dinner time and bathing rules.`,
  guesthouse:`Guesthouse focus: value and local atmosphere in ${dest}; check shared bathrooms, noise, luggage storage and check-in method.`,
  apartment:`Apartment/residence focus: kitchen and laundry for longer/family stays in ${dest}; check cleaning schedule, deposit and fees.`,
  cruise:`Cruise focus: sleep in a cabin in ${dest} with sunset, caves and kayaking; check boarding time, cabin grade and included meals.`,
  other:`Other stays focus: compare hanok, homestays or glamping in ${dest}; check bathroom, heating/cooling and transport convenience.`};
 return (lang==='ko'?ko:en)[k]||'';
}
function t(k){return (I18N[lang]&&I18N[lang][k])||I18N.en[k]||k}
function cur(){return LANGS.find(l=>l.code===lang)||LANGS[1]}
function money(krw){try{return new Intl.NumberFormat(lang,{style:'currency',currency:cur().cur,maximumFractionDigits:0}).format(krw*cur().rate)}catch(e){return Math.round(krw*cur().rate).toLocaleString()+' '+cur().cur}}
function toast(msg){const el=$('#toast');el.textContent=msg;el.className='show';setTimeout(()=>el.className='',2600)}

function krAirportOptions(sel){
 return `<option value="" ${!sel?'selected':''}>${F('phAirport')}</option>`+KR_AIRPORTS.map(a=>`<option value="${a.code}" ${sel===a.code?'selected':''}>${lang==='ko'?a.ko:a.en} (${a.code})</option>`).join('')
  +`<option value="CUSTOM" ${sel==='CUSTOM'?'selected':''}>${F('customAirport')}</option>`;
}
function destAirportOptionsHtml(cityName,sel){
 const opts=destAirportOptions(cityName);
 if(!opts.length)return `<option value="" ${!sel?'selected':''}>${F('phAirport')}</option><option value="CUSTOM" ${sel==='CUSTOM'?'selected':''}>${F('customAirport')}</option>`;
 const cur=sel||opts[0][0];
 return opts.map(a=>`<option value="${a[0]}" ${cur===a[0]?'selected':''}>${lang==='ko'?a[1]:a[2]} (${a[0]})</option>`).join('')
  +`<option value="CUSTOM" ${sel==='CUSTOM'?'selected':''}>${F('customAirport')}</option>`;
}
function flightOptionsHtml(dir){
 const opts=flightOptions(dir);
 const pickKey=dir==='out'?state.outFlightPick:state.inFlightPick;
 if(!opts.length)return `<div class="field" style="margin-top:10px"><span>${F('timetable')}</span><small class="muted">${F('timetableNeed')}</small></div>`;
 const rows=opts.map((o,i)=>{
  const key=o.airline+'|'+o.dep;
  return `<label class="flight-option"><input type="radio" name="${dir}FlightPick" class="flight-pick" data-dir="${dir}" value="${esc(key)}" ${pickKey===key?'checked':''}>
   <span class="flight-option-body"><b>${esc(airlineName(o.airline))}</b>
   <span class="flight-route">${esc(o.fromCode)} <b>${o.dep}</b> → ${esc(o.toCode)} <b>${o.arr}</b>${o.nextDay?' <small class="muted">('+F('nextDayMark')+')</small>':''}</span>
   <small class="muted">${F('flightDur')} ${durLabel(o.dur)}</small></span></label>`;
 }).join('');
 return `<div class="field" style="margin-top:10px"><span>${F('timetable')}</span>
  <div class="flight-options">${rows}</div>
  <small class="muted">${F('chooseFlight')} ${F('timetableNote')}</small></div>`;
}
function comboHtml(trigger,kind){
 const ph=kind==='airlines'
  ? (lang==='ko'?'항공사명 직접 입력 (예: 비엣젯항공)':'Type airline name (e.g. VietJet Air)')
  : (lang==='ko'?'도시명 직접 입력 (예: 나트랑)':'Type a city (e.g. Nha Trang)');
 const back=lang==='ko'?'목록':'List';
 return `<span class="combo">${trigger}<input type="text" class="combo-manual-input" hidden inputmode="text" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="${esc(ph)}" aria-label="${esc(ph)}"><button type="button" class="combo-list-btn" hidden>${back}</button></span>`;
}
function render(){
 normalizeState();
 document.documentElement.lang=lang;document.documentElement.dir=(lang==='ar'?'rtl':'ltr');
 $('#brandSub').textContent=t('subtitle');$('#langLabel').textContent=t('lang');
 const appShareEl=$('#appShare');if(appShareEl){const asl=$('#appShareLabel');if(asl)asl.textContent=t('appShare');appShareEl.setAttribute('aria-label','📤 '+t('appShare'))}
 const sel=$('#langSelect');sel.innerHTML=LANGS.map(l=>`<option value="${l.code}" ${l.code===lang?'selected':''}>${l.name} (${l.cur})</option>`).join('');
 $('#footer').textContent='TravelLab · '+t('disclosure');
 const destList=state.dests.length?state.dests:[''];
 const firstD=destList.find(Boolean)||'';
 const lastD=[...destList].reverse().find(Boolean)||'';
 const miss=missingFields();
 const retDate=(state.date&&state.nights!=='')?dateAdd(state.date,Number(state.nights)||0):'';
 $('#main').innerHTML=`
 <section class="hero"><h1>${t('heroTitle')}</h1><p>${t('heroText')}</p></section>
 <section class="card"><h2>${t('plan')}</h2>
  <div class="grid">
   <label class="field">${t('from')}${comboHtml(`<input id="from" class="combo-input" data-options="cities" autocomplete="off" inputmode="none" readonly placeholder="${F('phFrom')}" value="${esc(displayCity(state.from))}">`,'cities')}</label>
   <label class="field">${t('date')}<input id="date" type="date" value="${state.date||''}"><small class="muted" id="returnHint">${F('returnDate')}: ${retDate||'-'}</small></label>
   <label class="field">${t('nights')}<input id="nights" type="number" min="1" max="30" placeholder="${F('phNights')}" value="${state.nights===''?'':state.nights}"></label>
   <label class="field">${t('people')}<input id="people" type="number" min="1" max="20" placeholder="${F('phPeople')}" value="${state.people===''?'':state.people}"></label>
   <div class="field purpose-field"><span>${t('purpose')} <small class="muted">(${F('purposeHint')})</small></span><div class="check-grid">${PURPOSES.map(p=>`<label class="check-chip"><input type="checkbox" class="purpose-check" value="${p}" ${state.purposes.includes(p)?'checked':''}><span>${purposeLabel(p)}</span></label>`).join('')}</div></div>
   <div class="field purpose-field"><span>${lang==='ko'?'숙소 유형':'Accommodation type'} <small class="muted">(${lang==='ko'?'여러 개 선택 가능 · 선택한 유형 위주로 숙소 추천':'Select multiple · stays will focus on your picks'})</small></span><div class="check-grid">${STAY_TYPES.map(k=>`<label class="check-chip"><input type="checkbox" class="stay-check" value="${k}" ${state.stayTypes.includes(k)?'checked':''}><span>${stayLabel(k)}</span></label>`).join('')}</div></div>
   <label class="field">${t('budget')} (${cur().cur})<input id="budget" type="number" min="0" placeholder="${F('phBudget')}" value="${state.budget===''?'':Math.round(state.budget*cur().rate)}"></label>
  </div>
  <h3>${t('destinations')}</h3>
  <div id="dests">${destRowsHtml(destList)}</div>
  <button class="secondary" id="addDest">${t('addDest')}</button>
  <div class="small muted" style="margin-top:10px">${t('recommended')}</div>
  <div class="chips">${CITIES.slice(0,18).map(c=>`<button class="chip" data-city="${c}">${esc(displayCity(c))}</button>`).join('')}</div>
  <div class="grid" style="margin-top:14px">
   <fieldset class="card" style="margin:0"><legend><b>${t('outbound')}</b></legend>
    <label class="field">${F('fromAirport')}<select id="fromAirport" class="airport-select">${krAirportOptions(state.fromAirport)}</select></label>
    ${state.fromAirport==='CUSTOM'?`<label class="field">${F('customAirport')}<input id="fromAirportCustom" placeholder="${F('customAirportPh')}" value="${esc(state.fromAirportCustom)}"></label>`:''}
    <label class="field">${F('destAirport')}<select id="outDestAirport" class="airport-select">${destAirportOptionsHtml(firstD,state.outDestAirport)}</select></label>
    ${state.outDestAirport==='CUSTOM'?`<label class="field">${F('customAirport')}<input id="outDestAirportCustom" placeholder="${F('customAirportPh')}" value="${esc(state.outDestAirportCustom)}"></label>`:''}
    ${flightOptionsHtml('out')}
    <div class="time-grid"><label class="field">${F('depTime')}<input id="outDepTime" class="flight-time" type="time" value="${esc(state.outDepTime)}"></label>
    <label class="field">${F('arrTime')}<input id="outArrTime" class="flight-time" type="time" value="${esc(state.outArrTime)}"></label></div>
    <label class="field">${t('airline')}${comboHtml(`<input id="outAir" class="combo-input" data-options="airlines" autocomplete="off" inputmode="none" readonly placeholder="${t('airlinePh')}" value="${esc(airlineName(state.outAir))}">`,'airlines')}</label></fieldset>
   <fieldset class="card" style="margin:0"><legend><b>${t('inbound')}</b></legend>
    <label class="field">${F('returnFromAirport')}<select id="inFromAirport" class="airport-select">${destAirportOptionsHtml(lastD,state.inFromAirport)}</select></label>
    ${state.inFromAirport==='CUSTOM'?`<label class="field">${F('customAirport')}<input id="inFromAirportCustom" placeholder="${F('customAirportPh')}" value="${esc(state.inFromAirportCustom)}"></label>`:''}
    <label class="field">${F('returnDestAirport')}<select id="inDestAirport" class="airport-select">${krAirportOptions(state.inDestAirport)}</select></label>
    ${state.inDestAirport==='CUSTOM'?`<label class="field">${F('customAirport')}<input id="inDestAirportCustom" placeholder="${F('customAirportPh')}" value="${esc(state.inDestAirportCustom)}"></label>`:''}
    ${flightOptionsHtml('in')}
    <div class="time-grid"><label class="field">${F('depTime')}<input id="inDepTime" class="flight-time" type="time" value="${esc(state.inDepTime)}"></label>
    <label class="field">${F('arrTime')}<input id="inArrTime" class="flight-time" type="time" value="${esc(state.inArrTime)}"></label></div>
    <label class="field">${t('airline')}${comboHtml(`<input id="inAir" class="combo-input" data-options="airlines" autocomplete="off" inputmode="none" readonly placeholder="${t('airlinePh')}" value="${esc(airlineName(state.inAir))}">`,'airlines')}</label></fieldset>
  </div>
  <label class="flight-confirm"><input type="checkbox" id="flightConfirmed" ${state.flightConfirmed?'checked':''}><span><b>${F('flightCheck')}</b><br><small>${F('flightCheckText')}</small></span></label>
  <div class="notice" id="flightNotice" ${state.flightConfirmed?'hidden':''}>${miss.length?F('blankHint'):F('confirmFirstText')}</div>
  <div class="actions"><button class="primary" id="generate">${t('generate')}</button>
  <button class="secondary" id="save">${t('save')}</button>
  <button class="secondary" id="share">🔗 ${t('share')}</button>
  <button class="secondary" id="copyPlan">📋 ${t('copyPlan')}</button>
  <button class="secondary share-now" id="shareNow">📤 ${t('shareNow')}</button></div>
 </section>
 <section id="result">${itineraryHtml()}</section>
 <section class="card"><h2>${t('saved')}</h2><div id="savedList">${savedHtml()}</div></section>`;
 bind();initRouteMap();
}
function readForm(){
 const fEl=$('#from'); state.from=canonicalCity(fEl?fEl.value:'');
 state.dests=[...document.querySelectorAll('.dest')].map(x=>canonicalCity(x.value));
 if(!state.dests.length)state.dests=[''];
 const dEl=$('#date'); state.date=dEl?dEl.value:'';
 const nEl=$('#nights'); const nv=nEl?String(nEl.value).trim():''; state.nights=nv===''?'':Math.max(1,Math.min(30,Math.round(Number(nv))||1));
 if(hasExplicitNights()&&state.nights!==''){const sumExp=state.dests.reduce((a,d,i)=>a+(d?(state.destNights[i]||0):0),0);if(sumExp!==Number(state.nights))redistributeNights(Number(state.nights))}
 const pEl=$('#people'); const pv=pEl?String(pEl.value).trim():''; state.people=pv===''?'':Math.max(1,Math.min(20,Math.round(Number(pv))||1));
 state.purposes=[...document.querySelectorAll('.purpose-check:checked')].map(x=>x.value);
 state.purpose=state.purposes[0]||'sightseeing';
 state.stayTypes=[...document.querySelectorAll('.stay-check:checked')].map(x=>x.value);
 const bEl=$('#budget'); const bv=bEl?String(bEl.value).trim():''; state.budget=bv===''?'':(Number(bv)||0)/cur().rate;
 state.outAir=$('#outAir').value;state.outDepTime=$('#outDepTime').value;state.outArrTime=$('#outArrTime').value;state.outTime=state.outDepTime?slotOf(state.outDepTime):'';
 state.inAir=$('#inAir').value;state.inDepTime=$('#inDepTime').value;state.inArrTime=$('#inArrTime').value;state.inTime=state.inDepTime?slotOf(state.inDepTime):'';
 const val=id=>{const el=$(id);return el?el.value:undefined};
 if(val('#fromAirport')!==undefined)state.fromAirport=val('#fromAirport');
 if(val('#fromAirportCustom')!==undefined)state.fromAirportCustom=val('#fromAirportCustom').trim();
 if(val('#outDestAirport')!==undefined)state.outDestAirport=val('#outDestAirport');
 if(val('#outDestAirportCustom')!==undefined)state.outDestAirportCustom=val('#outDestAirportCustom').trim();
 if(val('#inFromAirport')!==undefined)state.inFromAirport=val('#inFromAirport');
 if(val('#inFromAirportCustom')!==undefined)state.inFromAirportCustom=val('#inFromAirportCustom').trim();
 if(val('#inDestAirport')!==undefined)state.inDestAirport=val('#inDestAirport');
 if(val('#inDestAirportCustom')!==undefined)state.inDestAirportCustom=val('#inDestAirportCustom').trim();
 const outPick=document.querySelector('input[name="outFlightPick"]:checked');
 const inPick=document.querySelector('input[name="inFlightPick"]:checked');
 state.outFlightPick=outPick?outPick.value:'';
 state.inFlightPick=inPick?inPick.value:'';
 state.flightConfirmed=!!($('#flightConfirmed')&&$('#flightConfirmed').checked);
}
// Detailed destination data: [Korean, English] pairs. Korean mode shows Korean, other languages show English.
const CITY_INFO={
'Seoul':{ko:'서울',intro:['궁궐과 한옥마을, 현대적인 쇼핑·미식 거리가 한 도시에 모인 한국의 수도입니다. 지하철이 촘촘해 처음 방문해도 동선을 짜기 쉽습니다.','South Korea’s capital blends palaces and hanok villages with modern shopping and food streets, all linked by an excellent subway network.'],spots:[['경복궁·북촌한옥마을','Gyeongbokgung Palace & Bukchon Hanok Village'],['명동·남산서울타워','Myeongdong & N Seoul Tower'],['홍대·연남동 거리','Hongdae & Yeonnam-dong streets'],['광장시장·청계천','Gwangjang Market & Cheonggyecheon Stream'],['성수동 카페거리·서울숲','Seongsu cafe street & Seoul Forest'],['한강공원·여의도','Hangang Park & Yeouido']],foods:[['광장시장 빈대떡·육회·마약김밥','Gwangjang Market bindaetteok, yukhoe and mini gimbap'],['을지로 골목 노포와 힙한 식당','Euljiro alley eateries, old and new'],['홍대·연남동 카페와 세계 음식','Hongdae and Yeonnam cafes and global food'],['명동 칼국수·만두와 길거리 간식','Myeongdong kalguksu, dumplings and street snacks']],stay:['명동·을지로(관광·쇼핑 중심), 홍대(젊은 분위기·공항철도), 강남(비즈니스·쇼핑). 지하철역 도보 5분 이내 호텔을 고르면 이동이 편합니다.','Myeongdong/Euljiro for sightseeing, Hongdae for nightlife and the airport rail link, Gangnam for business and shopping. Pick a hotel within a 5-minute walk of a subway station.'],airport:['인천국제공항(ICN) 또는 김포국제공항(GMP)','Incheon (ICN) or Gimpo (GMP) Airport'],move:['공항철도·리무진버스·택시로 숙소 이동, 시내는 지하철+도보가 가장 빠릅니다.','Airport rail, limousine bus or taxi to your hotel; use subway plus walking in the city.']},
'Busan':{ko:'부산',intro:['바다와 산, 항구 시장이 어우러진 한국 제2의 도시입니다. 해운대·광안리 해변과 감천문화마을, 자갈치시장이 대표 코스입니다.','Korea’s second city mixes beaches, mountains and harbor markets, from Haeundae and Gwangalli to Gamcheon Culture Village and Jagalchi Market.'],spots:[['해운대해수욕장·동백섬','Haeundae Beach & Dongbaek Island'],['광안리해변·광안대교 야경','Gwangalli Beach & bridge night view'],['감천문화마을','Gamcheon Culture Village'],['자갈치시장·BIFF광장','Jagalchi Market & BIFF Square'],['태종대·흰여울문화마을','Taejongdae & Huinnyeoul Culture Village'],['송도해상케이블카·용궁사','Songdo cable car & Haedong Yonggungsa Temple']],foods:[['자갈치시장 회와 해산물','Jagalchi Market sashimi and seafood'],['돼지국밥·밀면·씨앗호떡','Pork soup rice, milmyeon noodles and seed hotteok'],['광안리 해변 카페와 조개구이','Gwangalli beach cafes and grilled shellfish'],['해운대 시장 곰장어·떡볶이','Haeundae Market eel and tteokbokki']],stay:['해운대(해변 리조트), 광안리(야경·카페), 서면(교통 중심·가성비), 남포동(시장·관광). 바다 전망 객실은 성수기 요금이 크게 오르니 미리 예약하세요.','Haeundae for beach resorts, Gwangalli for night views, Seomyeon for transport and value, Nampo-dong for markets. Book sea-view rooms early in peak season.'],airport:['김해국제공항(PUS)','Gimhae Airport (PUS)'],move:['공항에서 경전철+지하철 또는 리무진버스, 해변 간 이동은 지하철·버스·택시를 섞어 쓰세요.','Light rail plus subway or limousine bus from the airport; mix subway, bus and taxi between beaches.']},
'Jeju':{ko:'제주',intro:['화산섬 특유의 오름과 해안 절벽, 폭포와 숲길이 있는 한국의 대표 휴양지입니다. 동·서·남 권역을 나눠 하루씩 도는 동선이 효율적입니다.','A volcanic island of oreum hills, coastal cliffs, waterfalls and forest trails. Tour it by east, west and south zones, one per day.'],spots:[['성산일출봉·섭지코지','Seongsan Ilchulbong & Seopjikoji'],['우도','Udo Island'],['천지연·정방폭포와 서귀포','Cheonjiyeon & Jeongbang Falls, Seogwipo'],['한림공원·협재해변','Hallim Park & Hyeopjae Beach'],['사려니숲길·절물자연휴양림','Saryeoni Forest Trail'],['동문시장·용두암','Dongmun Market & Yongduam Rock']],foods:[['흑돼지 구이와 고기국수','Black pork barbecue and pork noodle soup'],['갈치조림·옥돔구이·전복죽','Braised cutlassfish, grilled tilefish and abalone porridge'],['동문시장 회·귤 디저트','Dongmun Market seafood and tangerine desserts'],['해녀의 집 해산물 모둠','Haenyeo diver seafood platters']],stay:['제주시 연동·노형(공항 가까움), 서귀포 중문(리조트), 애월·협재(카페·바다), 성산(일출). 렌터카를 쓸 계획이면 주차 무료 숙소를 고르세요.','Yeon-dong near the airport, Jungmun resorts in Seogwipo, Aewol/Hyeopjae for cafes and sea, Seongsan for sunrise. Choose free parking if renting a car.'],airport:['제주국제공항(CJU)','Jeju Airport (CJU)'],move:['렌터카가 가장 편하고, 버스 이용 시 권역별로 숙소를 옮기는 편이 좋습니다.','A rental car is easiest; by bus, change hotels by zone to save time.']},
'Tokyo':{ko:'도쿄',intro:['전통 사찰과 최신 쇼핑·애니메이션 문화가 공존하는 일본의 수도입니다. 권역별로 나눠 다니면 전철 이동 시간을 크게 줄일 수 있습니다.','Japan’s capital pairs historic temples with cutting-edge shopping and pop culture. Sightsee by district to cut train time.'],spots:[['아사쿠사 센소지·나카미세 거리','Asakusa Senso-ji & Nakamise street'],['시부야 스크램블·하라주쿠','Shibuya Crossing & Harajuku'],['신주쿠·도쿄도청 전망대','Shinjuku & Tokyo Metropolitan Government observatory'],['츠키지 장외시장·긴자','Tsukiji Outer Market & Ginza'],['우에노 공원·아메요코 시장','Ueno Park & Ameyoko Market'],['오다이바·팀랩 플래닛','Odaiba & teamLab Planets']],foods:[['츠키지 장외시장 스시·해산물 덮밥','Tsukiji sushi and seafood bowls'],['아사쿠사 텐동·몬자야키','Asakusa tendon and monjayaki'],['신주쿠 라멘·이자카야 골목','Shinjuku ramen and izakaya alleys'],['긴자 카페·디저트와 백화점 식품관','Ginza cafes and department-store food halls']],stay:['신주쿠(교통 허브), 아사쿠사(전통 분위기·가성비), 긴자(쇼핑·고급), 우에노(공항 접근). 야마노테선 역 근처가 동선에 유리합니다.','Shinjuku as transport hub, Asakusa for tradition and value, Ginza for upscale shopping, Ueno for airport access. Stay near a Yamanote Line station.'],airport:['나리타국제공항(NRT) 또는 하네다공항(HND)','Narita (NRT) or Haneda (HND) Airport'],move:['나리타는 스카이라이너·넥스, 하네다는 모노레일·게이큐선. 시내는 전철+도보, 교통카드(스이카)를 준비하세요.','Skyliner/N’EX from Narita, monorail/Keikyu from Haneda. Use trains plus walking with a Suica card.']},
'Osaka':{ko:'오사카',intro:['“먹다 지치는 도시”라는 별명처럼 길거리 음식과 활기찬 상점가가 매력입니다. 교토·나라 당일치기 거점으로도 좋습니다.','Famous for street food and lively shopping arcades, Osaka is also a great base for Kyoto and Nara day trips.'],spots:[['도톤보리·신사이바시','Dotonbori & Shinsaibashi'],['오사카성·니시노마루 정원','Osaka Castle & Nishinomaru Garden'],['구로몬시장','Kuromon Market'],['신세카이·쓰텐카쿠','Shinsekai & Tsutenkaku Tower'],['우메다 스카이빌딩 공중정원','Umeda Sky Building observatory'],['유니버설 스튜디오 재팬','Universal Studios Japan']],foods:[['도톤보리 타코야키·오코노미야키','Dotonbori takoyaki and okonomiyaki'],['구로몬시장 해산물·와규 꼬치','Kuromon seafood and wagyu skewers'],['신세카이 쿠시카츠','Shinsekai kushikatsu skewers'],['우메다 라멘·백화점 식품관','Umeda ramen and food halls']],stay:['난바·도톤보리(먹거리·쇼핑), 우메다(교통·백화점), 신사이바시(쇼핑 중심). 교토 이동이 많으면 우메다가 편합니다.','Namba/Dotonbori for food, Umeda for transport, Shinsaibashi for shopping. Umeda is best for frequent Kyoto trips.'],airport:['간사이국제공항(KIX) 또는 이타미공항(ITM)','Kansai (KIX) or Itami (ITM) Airport'],move:['간사이공항에서 난카이 라피트(난바) 또는 JR 하루카(우메다·교토). 시내는 지하철 1일권이 유리합니다.','Nankai Rapi:t to Namba or JR Haruka to Umeda/Kyoto; a subway day pass pays off in the city.']},
'Fukuoka':{ko:'후쿠오카',intro:['공항에서 시내까지 10분 남짓, 짧은 일정에도 알찬 일본 규슈의 관문입니다. 포장마차 야타이와 돈코츠 라멘이 유명합니다.','Kyushu’s gateway is minutes from the airport and famous for yatai food stalls and tonkotsu ramen — ideal for short trips.'],spots:[['캐널시티·나카스 강변','Canal City & Nakasu riverside'],['오호리공원·후쿠오카성터','Ohori Park & Fukuoka Castle ruins'],['다자이후 텐만구','Dazaifu Tenmangu Shrine'],['모모치 해변·후쿠오카타워','Momochi Beach & Fukuoka Tower'],['구시다신사·하카타 구시가지','Kushida Shrine & old Hakata'],['야나가와 뱃놀이(근교)','Yanagawa canal boats (day trip)']],foods:[['하카타 돈코츠 라멘','Hakata tonkotsu ramen'],['나카스 야타이 포장마차','Nakasu yatai food stalls'],['모츠나베·미즈타키','Motsunabe and mizutaki hot pots'],['멘타이코(명란) 요리와 시장 먹거리','Mentaiko dishes and market snacks']],stay:['하카타역 주변(교통·쇼핑), 텐진(백화점·밤거리), 나카스(야타이). 공항이 가까워 마지막 날도 여유롭습니다.','Hakata Station for transport, Tenjin for shopping and nightlife, Nakasu for yatai stalls. The close airport makes departure day easy.'],airport:['후쿠오카공항(FUK)','Fukuoka Airport (FUK)'],move:['공항에서 지하철로 하카타 약 5분, 텐진 약 11분. 다자이후는 니시테츠 전철을 이용하세요.','Subway: about 5 min to Hakata, 11 min to Tenjin. Use Nishitetsu rail for Dazaifu.']},
'Okinawa':{ko:'오키나와',intro:['에메랄드빛 바다와 류큐 왕국의 유적, 미국 문화가 어우러진 일본 남쪽의 휴양지입니다. 나하를 거점으로 북부 해변·수족관과 남부 유적을 권역별로 나눠 돌기 좋습니다.','Japan’s southern island resort blends emerald seas, Ryukyu Kingdom ruins and American-influenced culture; base in Naha and tour by northern beaches and southern sites.'],spots:[['슈리성 공원·국제거리','Shurijo Castle Park & Kokusai Street'],['추라우미 수족관·모토부 반도','Churaumi Aquarium & Motobu Peninsula'],['만좌모 절벽 해안','Cape Manzamo cliffs'],['아메리칸빌리지·선셋 비치','American Village & Sunset Beach'],['세소코섬 해변','Sesoko Island beach'],['오키나와 월드·류큐 마을','Okinawa World & Ryukyu village']],foods:[['오키나와 소바·타코라이스','Okinawa soba & taco rice'],['고야참푸루·라프테 요리','Goya champuru & rafute pork'],['블루씰 아이스크림·스테이크 하우스','Blue Seal ice cream & steak houses'],['국제거리 시장 간식','Kokusai Street market snacks']],stay:['나하 국제거리·현청앞(쇼핑·교통), 온나손(해변 리조트), 모토부·나고(수족관·골프 리조트), 아메리칸빌리지(쇼핑·식당). 북부 골프장은 렌터카를 쓰면 이동이 편합니다.','Naha Kokusai Street for shopping, Onna Village for beach resorts, Motobu/Nago for the aquarium and golf resorts, American Village for dining. A rental car helps for northern courses.'],airport:['나하공항(OKA)','Naha Airport (OKA)'],move:['나하 시내는 유이레일(모노레일), 북부 리조트·골프장은 렌터카나 택시가 편합니다.','Yui Rail for Naha; rental car or taxi for northern resorts and golf courses.']},
'Sapporo':{ko:'삿포로',intro:['맥주와 해산물, 겨울 스키와 여름 골프·라벤더 들판으로 사계절이 뚜렷한 홋카이도의 중심 도시입니다. 여름은 서늘해 골프 여행 성수기입니다.','Hokkaido’s hub for beer, seafood and clear seasons — ski in winter, golf and lavender fields in a cool summer, the peak golf season.'],spots:[['오도리 공원·삿포로 TV탑','Odori Park & Sapporo TV Tower'],['스스키노·라멘 골목','Susukino & ramen alleys'],['오타루 운하·사케로(근교)','Otaru Canal & Sakaimachi (day trip)'],['조잔케이 온천','Jozankei Onsen'],['모에레누마 공원','Moerenuma Park'],['삿포로 맥주 박물관·사과주 공장','Sapporo Beer Museum & sake brewery']],foods:[['삿포로 미소 라멘','Sapporo miso ramen'],['징기스칸 양고기 구이','Jingisukan grilled lamb'],['게·해산물 가이세키','Crab and seafood kaiseki'],['삿포로 맥주·낙농 디저트','Sapporo beer & dairy desserts']],stay:['삿포로역·오도리(교통·관광), 스스키노(식당·밤거리), 조잔케이 온천(휴식), 루스쓰·니세코(리조트·골프장). 골프 시즌에는 렌터카가 편합니다.','Sapporo Station/Odori for transport, Susukino for dining, Jozankei for onsen, Rusutsu/Niseko for resorts and courses. A rental car helps in golf season.'],airport:['신치토세공항(CTS)','New Chitose Airport (CTS)'],move:['신치토세공항에서 JR 라피드 공항열차로 삿포로역 약 40분. 골프장·니세코·루스쓰는 렌터카로 이동하세요.','JR Rapid Airport train to Sapporo Station in about 40 min; use a rental car for courses, Niseko and Rusutsu.']},
'Miyazaki':{ko:'미야자키',intro:['규슈 남동부 태평양 연안의 따뜻한 기후 도시로, 프로야구·프로골프 전지훈련지이자 아오시마섬과 미야자키 신궁, 해안 드라이브 코스가 매력입니다. 겨울에도 비교적 온화해 12~2월 골프 여행지로 인기가 높습니다.','A mild coastal city in southeastern Kyushu — a spring-training base for pro baseball and golf, with Aoshima Island, Miyazaki Shrine and scenic coastal drives. Mild winters make it popular for golf from December to February.'],spots:[['아오시마섬·아오시마 신사','Aoshima Island & Aoshima Shrine'],['미야자키 신궁','Miyazaki Shrine'],['우도 신궁','Udo Shrine'],['썬메시 아일랜드·피닉스 리조트','Sunmesse Nichinan & Phoenix Resort'],['다카치호 협곡·아마노야스히코 신사(근교)','Takachiho Gorge & Amano Yasugawara (day trip)'],['미야자키역·다치바나도리 상점가','Miyazaki Station & Tachibana-dori arcade']],foods:[['미야자키 치킨난반','Miyazaki chicken nanban'],['규슈지도리 숯불구이','Kyushu jidori charcoal-grilled chicken'],['히야시루·냉 국물 요리','Hiyajiru cold soup'],['미야자키 망고·하이비 스위츠','Miyazaki mango & hyuganatsu sweets']],stay:['미야자키역·다치바나도리(시내 식당·교통), 아오시마·시가이아(해변 리조트·골프장), 미야자키공항 근처(이동 편의). 골프장은 렌터카로 이동하는 것이 편합니다.','Miyazaki Station/Tachibana-dori for dining and transport, Aoshima/Seagaia for beach resorts and golf, near the airport for convenience. A rental car is easiest for courses.'],airport:['미야자키공항(KMI)','Miyazaki Airport (KMI)'],move:['공항에서 JR 미야자키공항선으로 시내 약 10분, 아오시마·리조트·골프장은 차량·택시로 20~40분. 렌터카가 편합니다.','JR Miyazaki Airport Line to the city in about 10 min; 20–40 min by car or taxi to Aoshima, resorts and courses. A rental car helps.']},
'Taipei':{ko:'타이베이',intro:['야시장 먹거리와 온천, 근교 산골 마을까지 즐길 수 있는 대만의 수도입니다. MRT가 잘 갖춰져 자유여행이 쉽습니다.','Taiwan’s capital offers night-market food, hot springs and mountain day trips, all easy by MRT.'],spots:[['타이베이101·신용지구','Taipei 101 & Xinyi district'],['중정기념당·용산사','Chiang Kai-shek Memorial Hall & Longshan Temple'],['시먼딩 거리','Ximending'],['스린 야시장','Shilin Night Market'],['베이터우 온천','Beitou hot springs'],['지우펀·스펀(근교)','Jiufen & Shifen (day trip)']],foods:[['딘타이펑 샤오롱바오','Din Tai Fung xiaolongbao'],['스린·라오허제 야시장 길거리 음식','Shilin and Raohe night-market street food'],['우육면·루러우판·버블티','Beef noodles, braised pork rice and bubble tea'],['융캉제 망고빙수·카페','Yongkang Street mango shaved ice and cafes']],stay:['시먼딩(쇼핑·야시장), 타이베이역 주변(교통 허브), 중산(카페·쇼핑), 신용지구(고급 호텔). MRT역 도보권을 고르세요.','Ximending for shopping, Taipei Main Station as hub, Zhongshan for cafes, Xinyi for upscale hotels. Stay near an MRT station.'],airport:['타오위안국제공항(TPE) 또는 쑹산공항(TSA)','Taoyuan (TPE) or Songshan (TSA) Airport'],move:['타오위안에서 공항 MRT로 타이베이역 약 35분. 시내는 MRT+버스, 이지카드가 편리합니다.','Airport MRT to Taipei Main Station in about 35 min; use MRT/bus with an EasyCard.']},
'Hong Kong':{ko:'홍콩',intro:['마천루 야경과 딤섬, 섬·산 트레킹까지 압축된 도시입니다. 홍콩섬과 구룡반도를 나눠 다니는 동선이 기본입니다.','Skyscraper skylines, dim sum and island hikes in one compact city. Split days between Hong Kong Island and Kowloon.'],spots:[['빅토리아 피크·피크트램','Victoria Peak & Peak Tram'],['침사추이 해변산책로·스타의 거리','Tsim Sha Tsui promenade & Avenue of Stars'],['몽콕 레이디스마켓·템플스트리트','Mong Kok markets & Temple Street'],['센트럴·미드레벨 에스컬레이터','Central & Mid-Levels Escalator'],['란타우섬 빅부다·타이오 어촌','Lantau Big Buddha & Tai O fishing village'],['스타페리·홍콩섬 야경','Star Ferry & island skyline']],foods:[['딤섬·하가우·차슈바오','Dim sum, har gow and char siu bao'],['완탕면·로스트구스','Wonton noodles and roast goose'],['차찬텡 밀크티·파인애플번','Cha chaan teng milk tea and pineapple buns'],['템플스트리트 해산물·클레이팟 라이스','Temple Street seafood and claypot rice']],stay:['침사추이(야경·쇼핑), 몽콕(가성비·시장), 센트럴·완차이(비즈니스), 코즈웨이베이(쇼핑). 객실이 좁은 편이라 침대 크기를 확인하세요.','Tsim Sha Tsui for views, Mong Kok for value, Central/Wan Chai for business, Causeway Bay for shopping. Rooms run small — check bed size.'],airport:['홍콩국제공항(HKG)','Hong Kong Airport (HKG)'],move:['공항고속철도(AEL)로 홍콩역 약 24분, 공항버스도 촘촘합니다. 옥토퍼스카드 하나로 MTR·버스·페리를 타세요.','Airport Express to Hong Kong Station in about 24 min; one Octopus card covers MTR, bus and ferry.']},
'Shanghai':{ko:'상하이',intro:['와이탄의 유럽풍 건축과 푸둥 마천루가 강을 사이에 두고 마주 보는 중국 최대 도시입니다. 옛 골목과 현대 쇼핑을 함께 즐길 수 있습니다.','China’s largest city faces the Bund’s colonial facades against Pudong’s skyscrapers, mixing old lanes with modern shopping.'],spots:[['와이탄·황푸강 야경','The Bund & Huangpu River night view'],['예원·청황묘 상가','Yu Garden & City God Temple bazaar'],['난징루 보행가·인민광장','Nanjing Road & People’s Square'],['신천지·프랑스 조계지','Xintiandi & the former French Concession'],['동방명주·상하이타워 전망대','Oriental Pearl Tower & Shanghai Tower'],['주자자오 수향마을(근교)','Zhujiajiao water town (day trip)']],foods:[['샤오롱바오·성젠바오','Xiaolongbao and shengjianbao'],['예원 남상만두와 상하이 본방요리','Yu Garden dumplings and Shanghainese dishes'],['훠궈·마라탕','Hot pot and malatang'],['프랑스 조계지 카페·베이커리','French Concession cafes and bakeries']],stay:['와이탄·난징루(관광 중심), 인민광장(교통 허브), 신천지(분위기·카페), 푸둥 루자쭈이(야경·고급). 지하철 환승역 근처가 편합니다.','The Bund/Nanjing Road for sightseeing, People’s Square as hub, Xintiandi for atmosphere, Lujiazui for skyline hotels. Stay near a metro interchange.'],airport:['푸둥국제공항(PVG) 또는 훙차오공항(SHA)','Pudong (PVG) or Hongqiao (SHA) Airport'],move:['푸둥에서 자기부상열차+지하철 또는 공항버스, 훙차오는 지하철 직결. 결제는 알리페이·위챗페이 준비가 중요합니다.','Maglev plus metro or airport bus from Pudong; Hongqiao connects by metro. Set up Alipay/WeChat Pay before arrival.']},
'Beijing':{ko:'베이징',intro:['자금성과 만리장성 등 세계유산이 밀집한 중국의 수도입니다. 명소 간 거리가 멀어 하루 1~2곳씩 여유 있게 잡는 것이 좋습니다.','China’s capital concentrates World Heritage sites from the Forbidden City to the Great Wall. Distances are large — plan 1–2 major sights a day.'],spots:[['자금성·천안문광장','Forbidden City & Tiananmen Square'],['만리장성 무톈위 구간','Mutianyu Great Wall'],['천단공원','Temple of Heaven'],['이화원','Summer Palace'],['후퉁 골목·스차하이','Hutong alleys & Shichahai lakes'],['왕푸징 거리·798 예술구','Wangfujing & 798 Art District']],foods:[['베이징덕(카오야)','Peking duck'],['후퉁 골목 자장면·두부요리','Hutong zhajiang noodles and tofu dishes'],['양고기 훠궈(솬양러우)','Lamb hot pot (shuan yangrou)'],['왕푸징 길거리 간식','Wangfujing street snacks']],stay:['왕푸징·둥청(자금성 가까움), 첸먼(전통 분위기), 싼리툰(밤거리·쇼핑), 궈마오(비즈니스). 자금성·박물관은 사전 예약이 필수입니다.','Wangfujing/Dongcheng near the Forbidden City, Qianmen for tradition, Sanlitun for nightlife, Guomao for business. Reserve Forbidden City tickets in advance.'],airport:['수도국제공항(PEK) 또는 다싱국제공항(PKX)','Capital (PEK) or Daxing (PKX) Airport'],move:['공항철도·공항버스로 시내 이동, 만리장성은 전용차량·투어·버스 중 체력에 맞게 고르세요.','Airport rail or bus into the city; choose private car, tour or bus for the Great Wall by stamina.']},
'Bangkok':{ko:'방콕',intro:['왕궁과 사원, 야시장과 루프탑바가 어우러진 태국의 수도입니다. 짜오프라야강 보트와 BTS를 조합하면 교통체증을 피할 수 있습니다.','Thailand’s capital blends the Grand Palace and temples with night markets and rooftop bars. Combine river boats and BTS to dodge traffic.'],spots:[['왕궁·왓포·왓아룬','Grand Palace, Wat Pho & Wat Arun'],['짜뚜짝 주말시장','Chatuchak Weekend Market'],['카오산로드','Khao San Road'],['아이콘시암·강변 야경','ICONSIAM & riverside night view'],['아유타야(근교 당일치기)','Ayutthaya day trip'],['담넌사두억 수상시장·메끌롱 기찻길시장','Damnoen Saduak floating market & Maeklong Railway Market']],foods:[['팟타이·똠얌꿍·솜땀','Pad thai, tom yum goong and som tam'],['야오와랏 차이나타운 길거리 음식','Yaowarat Chinatown street food'],['망고 스티키라이스·코코넛 아이스크림','Mango sticky rice and coconut ice cream'],['짜뚜짝 시장 먹거리 골목','Chatuchak market food lanes']],stay:['수쿰윗·아속(교통·쇼핑), 실롬·사톤(강변·비즈니스), 카오산(배낭여행), 강변 리조트(휴양). BTS/MRT역 근처가 체증 회피에 유리합니다.','Sukhumvit/Asok for transport, Silom/Sathorn riverside, Khao San for backpackers, river resorts for relaxation. Stay near BTS/MRT to beat traffic.'],airport:['수완나품공항(BKK) 또는 돈므앙공항(DMK)','Suvarnabhumi (BKK) or Don Mueang (DMK) Airport'],move:['수완나품은 공항철도(ARL)+BTS, 돈므앙은 버스·택시. 그랩 앱과 강 보트를 함께 쓰세요.','Airport Rail Link plus BTS from Suvarnabhumi; bus/taxi from Don Mueang. Use Grab and river boats too.']},
'Da Nang':{ko:'다낭',intro:['미케 해변과 한강 야경, 호이안·후에 근교까지 묶기 좋은 베트남 중부의 휴양 도시입니다. 바나힐 골든브릿지가 대표 명소입니다.','Central Vietnam’s resort city pairs My Khe Beach and Han River nights with Hoi An and Hue day trips; Ba Na Hills’ Golden Bridge is the icon.'],spots:[['미케 해변·린응사','My Khe Beach & Linh Ung Pagoda'],['바나힐 골든브릿지','Ba Na Hills Golden Bridge'],['호이안 올드타운·등불 야경','Hoi An Old Town lantern nights'],['한시장·용다리 야경','Han Market & Dragon Bridge'],['마블마운틴·미선 유적','Marble Mountains & My Son Sanctuary'],['후에 황궁(근교)','Hue Imperial City (day trip)']],foods:[['미꽝·까오러우·반미','Mi quang, cao lau and banh mi'],['해산물 바비큐와 코코넛 커피','Seafood barbecue and coconut coffee'],['호이안 화이트로즈·완탕','Hoi An white rose dumplings and wontons'],['한시장 길거리 간식','Han Market street snacks']],stay:['미케 해변(리조트·바다), 한강변 시내(야경·시장), 호이안 올드타운(분위기·등불). 해변과 시내를 나눠 묵는 것도 좋습니다.','My Khe Beach resorts, Han River city hotels, or Hoi An Old Town for lantern atmosphere. Splitting beach and city stays works well.'],airport:['다낭국제공항(DAD)','Da Nang Airport (DAD)'],move:['공항에서 시내·해변까지 택시·그랩 10~20분. 호이안은 차량 40분, 바나힐은 셔틀·투어를 이용하세요.','Taxi/Grab 10–20 min to city or beach; Hoi An is 40 min by car, Ba Na Hills by shuttle or tour.']},
'Hanoi':{ko:'하노이',intro:['천년 고도의 구시가지와 호안끼엠 호수, 기찻길 카페가 있는 베트남의 수도입니다. 하롱베이·닌빈 근교 여행의 거점입니다.','Vietnam’s thousand-year capital centers on the Old Quarter, Hoan Kiem Lake and Train Street cafes, and bases Ha Long Bay and Ninh Binh trips.'],spots:[['호안끼엠 호수·응옥선 사당','Hoan Kiem Lake & Ngoc Son Temple'],['하노이 구시가지 36거리','Old Quarter 36 streets'],['기찻길 카페 거리','Train Street cafes'],['문묘·호치민 묘소','Temple of Literature & Ho Chi Minh Mausoleum'],['하롱베이 크루즈(근교)','Ha Long Bay cruise (day/overnight)'],['닌빈 짱안·항무아(근교)','Ninh Binh Trang An & Hang Mua (day trip)']],foods:[['퍼(쌀국수)·분짜','Pho and bun cha'],['반미·에그커피','Banh mi and egg coffee'],['구시가지 길거리 음식 투어','Old Quarter street-food tour'],['짜까 라봉 생선요리','Cha ca grilled fish']],stay:['호안끼엠·구시가지(관광 중심), 서호(조용한 호숫가·카페), 바딘(관공서·조용함). 구시가지는 밤 소음이 있을 수 있어 후기를 확인하세요.','Hoan Kiem/Old Quarter for sightseeing, West Lake for quiet cafes, Ba Dinh for calm. Check reviews for Old Quarter night noise.'],airport:['노이바이국제공항(HAN)','Noi Bai Airport (HAN)'],move:['공항버스 86번 또는 그랩·택시로 구시가지 약 45분. 하롱베이·닌빈은 투어 차량이 편합니다.','Bus 86 or Grab/taxi about 45 min to the Old Quarter; use tour transfers for Ha Long Bay and Ninh Binh.']},
'Ninh Binh':{ko:'닌빈',intro:['석회암 봉우리와 강, 논이 어우러져 “육지의 하롱베이”로 불리는 베트남 북부의 자연 여행지입니다. 짱안 보트투어와 항무아 전망, 땀꼭·빅동 사원이 핵심이며 하노이에서 차량으로 약 1시간 30분~2시간 걸립니다.','Limestone peaks, rivers and rice fields make Ninh Binh the “Ha Long Bay on land.” Trang An boat rides, Hang Mua viewpoint, Tam Coc and Bich Dong are the highlights, about 1.5–2 hours by road from Hanoi.'],spots:[['짱안 보트투어(동굴·사원 경유)','Trang An boat tour through caves and temples'],['항무아 전망대·연꽃 연못','Hang Mua viewpoint & lotus pond'],['땀꼭 보트·논 풍경','Tam Coc boat ride & rice-field scenery'],['빅동 사원','Bich Dong Pagoda'],['호아루 고대 수도','Hoa Lu ancient capital'],['바이딘 사원','Bai Dinh Pagoda']],foods:[['염소고기 요리·꼼짜이(누룽지밥)','Goat meat dishes & com chay crispy rice'],['닌빈 쌀국수·분보','Ninh Binh pho & bun bo'],['땀꼭 카페·코코넛 커피','Tam Coc cafes & coconut coffee'],['현지 시장 간식','Local market snacks']],stay:['땀꼭·짱안 인근 리조트와 부티크 호텔이 보트투어와 일출·일몰 일정에 편합니다. 닌빈 시내는 교통은 편하지만 풍경 숙소는 적습니다. 수영장, 자전거 대여, 조식 포함 여부와 하롱베이행 픽업 가능 여부를 확인하세요.','Resorts and boutique hotels near Tam Coc/Trang An suit boat tours and sunrise/sunset plans. Ninh Binh city is convenient for transport but has fewer scenic stays. Check pool, bicycles, breakfast and Ha Long transfer pickup.'],airport:['하노이 노이바이국제공항(HAN) 경유','Via Hanoi Noi Bai Airport (HAN)'],move:['하노이 구시가지에서 리무진 버스·전용 차량으로 약 90km, 1시간 30분~2시간. 짱안·땀꼭 숙소까지 문전 픽업 차량이 가장 편합니다.','About 90 km from Hanoi Old Quarter by limousine bus/private car, 1.5–2 hours. Door-to-door pickup to Tam Coc/Trang An stays is easiest.']},
'Ha Long Bay':{ko:'하롱베이',intro:['수천 개의 석회암 섬과 에메랄드빛 바다가 펼쳐지는 유네스코 세계유산입니다. 당일 투어보다 크루즈 1박을 하면 석양, 동굴, 카약, 일출을 여유 있게 즐길 수 있으며, 한적한 란하베이 노선도 인기입니다.','A UNESCO seascape of thousands of limestone islands and emerald water. An overnight cruise adds sunset, caves, kayaking and sunrise; quieter Lan Ha Bay routes are also popular.'],spots:[['하롱베이 크루즈 1박·선상 석양','Ha Long Bay overnight cruise & sunset on deck'],['승솟 동굴','Sung Sot (Surprise) Cave'],['티톱섬 전망대·해변','Ti Top Island viewpoint & beach'],['루온 동굴 카약·뱀부 보트','Luon Cave kayaking / bamboo boat'],['란하베이·깟바섬 인근 항해','Lan Ha Bay & Cat Ba area cruising'],['선상 타이치·오징어 낚시 체험','Onboard tai chi & squid fishing']],foods:[['크루즈 해산물 코스·조식 뷔페','Cruise seafood courses & breakfast buffet'],['하롱 해산물 시장·게·조개 요리','Ha Long seafood market, crab & shellfish'],['짜오 하우(굴죽)·반꾸온 짜오무억','Oyster congee & banh cuon cha muc'],['선상 쿠킹 클래스·과일 디저트','Onboard cooking class & fruit desserts']],stay:['하롱베이에서는 호텔보다 크루즈 선실 1박이 핵심입니다. 출발 항구(투안차우·하롱 국제항), 항로(하롱베이/란하베이), 발코니 선실, 식사·카약·입장료 포함 여부와 취소 규정을 확인하세요. 육상 숙소는 바이짜이 지역이 편합니다.','The key stay is an overnight cruise cabin rather than a hotel. Check departure port (Tuan Chau/Ha Long International), route (Ha Long/Lan Ha), balcony cabin, included meals/kayaking/fees and cancellation terms. Bai Chay is the convenient land base.'],airport:['하노이 노이바이국제공항(HAN) 경유','Via Hanoi Noi Bai Airport (HAN)'],move:['하노이 구시가지에서 고속도로 리무진으로 약 2시간 30분~3시간, 투안차우 항구 크루즈 체크인은 보통 11:30~12:00입니다. 닌빈에서는 약 3시간 30분~4시간 30분 걸려 아침 일찍 출발해야 합니다.','About 2.5–3 hours by expressway limousine from Hanoi Old Quarter; Tuan Chau cruise check-in is usually 11:30–12:00. From Ninh Binh allow 3.5–4.5 hours and leave early.']},
'Ho Chi Minh':{ko:'호찌민',intro:['베트남 최대 상업 도시로, 프랑스 식민 건축과 활기찬 시장·루프탑이 매력입니다. 메콩델타·꾸찌터널 근교 여행 거점입니다.','Vietnam’s commercial hub mixes French colonial buildings, busy markets and rooftops, and bases Mekong Delta and Cu Chi trips.'],spots:[['노트르담 대성당·중앙우체국','Notre-Dame Cathedral & Central Post Office'],['전쟁증적박물관·통일궁','War Remnants Museum & Reunification Palace'],['벤탄시장·부이비엔 거리','Ben Thanh Market & Bui Vien Street'],['메콩델타(근교)','Mekong Delta (day trip)'],['꾸찌터널(근교)','Cu Chi Tunnels (day trip)'],['랜드마크81 전망대·사이공강 야경','Landmark 81 & Saigon River night view']],foods:[['퍼·후띠에우·껌땀','Pho, hu tieu and com tam'],['반미·고이꾸온·짜조','Banh mi, goi cuon and cha gio'],['벤탄시장 길거리 음식','Ben Thanh Market street food'],['루프탑바와 스페셜티 커피','Rooftop bars and specialty coffee']],stay:['1군 벤탄·동코이(관광 중심), 3군(조용한 카페 거리), 투득·랜드마크(신도시). 오토바이 교통이 많으니 횡단 시 천천히 일정하게 걸으세요.','District 1 Ben Thanh/Dong Khoi for sightseeing, District 3 for quiet cafes, Thu Duc/Landmark for new-city stays. Cross streets slowly and steadily amid motorbikes.'],airport:['떤선녓국제공항(SGN)','Tan Son Nhat Airport (SGN)'],move:['공항에서 1군까지 택시·그랩 20~40분(체증 변수). 시내는 그랩 오토바이·자동차가 편리합니다.','Taxi/Grab 20–40 min to District 1 depending on traffic; Grab bikes/cars work well in the city.']},
'Manila':{ko:'마닐라',intro:['스페인 식민 요새 인트라무로스와 현대 쇼핑몰이 공존하는 필리핀의 수도입니다. 교통체증이 심해 권역을 나눠 다니는 것이 중요합니다.','The Philippine capital pairs Spanish-era Intramuros with modern malls. Traffic is heavy, so plan by district.'],spots:[['인트라무로스·산티아고 요새','Intramuros & Fort Santiago'],['리잘공원·마닐라 대성당','Rizal Park & Manila Cathedral'],['마카티 그린벨트·아얄라 박물관','Makati Greenbelt & Ayala Museum'],['BGC 보니파시오 하이스트리트','BGC Bonifacio High Street'],['따가이따이·따알화산(근교)','Tagaytay & Taal Volcano (day trip)'],['마닐라베이 석양·몰 오브 아시아','Manila Bay sunset & Mall of Asia']],foods:[['아도보·시니강·레촌','Adobo, sinigang and lechon'],['비논도 차이나타운 먹거리','Binondo Chinatown food crawl'],['할로할로·망고 디저트','Halo-halo and mango desserts'],['마카티·BGC 레스토랑 거리','Makati and BGC restaurant rows']],stay:['마카티(비즈니스·쇼핑), BGC(신도시·안전·카페), 말라테·에르미타(베이 전망), 파사이(공항 가까움). 이동 시간을 넉넉히 잡으세요.','Makati for business, BGC for a modern safe district, Malate/Ermita for bay views, Pasay near the airport. Allow generous transfer time.'],airport:['니노이아키노국제공항(MNL)','Ninoy Aquino Airport (MNL)'],move:['공항에서 그랩·공식 택시 이용, 출퇴근 시간 체증을 피한 일정이 좋습니다.','Use Grab or official airport taxis and avoid rush-hour transfers.']},
'Cebu':{ko:'세부',intro:['막탄섬 리조트와 오슬롭 고래상어, 모알보알 거북이 스노클링으로 유명한 필리핀 중부의 휴양지입니다.','Central Philippines resort hub known for Mactan resorts, Oslob whale sharks and Moalboal turtle snorkeling.'],spots:[['막탄섬 해변·아일랜드 호핑','Mactan beaches & island hopping'],['오슬롭 고래상어·투말록 폭포','Oslob whale sharks & Tumalog Falls'],['모알보알 정어리떼·거북이','Moalboal sardine run & turtles'],['카와산 폭포 캐녀닝','Kawasan Falls canyoneering'],['산토니뇨 성당·마젤란 십자가','Basilica del Santo Niño & Magellan’s Cross'],['시라오 가든·탑스 전망대','Sirao Garden & Tops Lookout']],foods:[['레촌(통돼지구이)·수투킬 해산물','Lechon and sutukil seafood'],['망고·망고 쉐이크','Mangoes and mango shakes'],['라르시안 바비큐 거리','Larsian barbecue stalls'],['막탄 해산물 시장 요리','Mactan seafood market cooking']],stay:['막탄섬 리조트(바다·공항 가까움), 세부시티(쇼핑·관광), 모알보알(스노클링 거점). 오슬롭·모알보알은 새벽 출발이 많아 전날 위치를 정하세요.','Mactan resorts by the sea and airport, Cebu City for shopping, Moalboal as snorkeling base. Oslob/Moalboal trips start early — sleep nearby the night before.'],airport:['막탄세부국제공항(CEB)','Mactan-Cebu Airport (CEB)'],move:['공항에서 막탄 리조트 15~30분, 세부시티 45분 이상. 남부 투어는 전용차량·조인투어가 편합니다.','15–30 min to Mactan resorts, 45+ min to Cebu City. Use private car or join tours for the south.']},
'Kuala Lumpur':{ko:'쿠알라룸푸르',intro:['페트로나스 트윈타워와 다문화 먹거리, 바투동굴이 있는 말레이시아의 수도입니다. 그랩 이동이 저렴해 동선이 편합니다.','Malaysia’s capital offers the Petronas Towers, multicultural food and Batu Caves, with cheap Grab rides easing logistics.'],spots:[['페트로나스 트윈타워·KLCC 공원','Petronas Towers & KLCC Park'],['바투동굴','Batu Caves'],['부킷빈탕·잘란알로 야시장','Bukit Bintang & Jalan Alor food street'],['메르데카 광장·술탄 압둘 사마드 빌딩','Merdeka Square & Sultan Abdul Samad Building'],['겐팅하이랜드(근교)','Genting Highlands (day trip)'],['말라카(근교 당일치기)','Malacca (day trip)']],foods:[['나시르막·사테·로티차나이','Nasi lemak, satay and roti canai'],['잘란알로 해산물·꼬치','Jalan Alor seafood and skewers'],['차이나타운 페탈링거리 먹거리','Petaling Street Chinatown food'],['바쿠테·판미 국수','Bak kut teh and pan mee noodles']],stay:['KLCC(타워 전망), 부킷빈탕(쇼핑·먹거리), KL센트럴(교통 허브). 인피니티풀 있는 레지던스형 숙소가 가성비 좋습니다.','KLCC for tower views, Bukit Bintang for shopping and food, KL Sentral as hub. Serviced residences with infinity pools are great value.'],airport:['쿠알라룸푸르국제공항(KUL)','Kuala Lumpur Airport (KUL)'],move:['공항에서 KLIA 익스프레스로 KL센트럴 약 28분, 또는 그랩. 시내는 그랩+MRT 조합이 편합니다.','KLIA Ekspres to KL Sentral in about 28 min, or Grab. Combine Grab and MRT in the city.']},
'Singapore':{ko:'싱가포르',intro:['마리나베이 야경과 가든스바이더베이, 다문화 호커센터 먹거리가 압축된 도시국가입니다. 대중교통이 정확해 일정 짜기가 쉽습니다.','A compact city-state of Marina Bay views, Gardens by the Bay and multicultural hawker food, with precise public transport.'],spots:[['마리나베이샌즈·머라이언파크','Marina Bay Sands & Merlion Park'],['가든스바이더베이 슈퍼트리쇼','Gardens by the Bay Supertree show'],['센토사섬·유니버설 스튜디오','Sentosa & Universal Studios'],['차이나타운·리틀인디아·캄퐁글람','Chinatown, Little India & Kampong Glam'],['싱가포르 동물원·나이트사파리','Singapore Zoo & Night Safari'],['주얼 창이공항·레인보텍스','Jewel Changi & Rain Vortex']],foods:[['호커센터 치킨라이스·락사','Hawker chicken rice and laksa'],['칠리크랩·시리얼새우','Chilli crab and cereal prawns'],['카야토스트·코피','Kaya toast and kopi'],['사테·바쿠테','Satay and bak kut teh']],stay:['마리나베이(야경·고급), 오차드(쇼핑), 부기스·시티홀(교통 중심), 차이나타운(가성비). MRT역 근처면 어디든 30분 안입니다.','Marina Bay for views, Orchard for shopping, Bugis/City Hall central, Chinatown for value. Near an MRT station, everything is within 30 min.'],airport:['창이국제공항(SIN)','Changi Airport (SIN)'],move:['공항에서 MRT로 시내 약 45분, 택시·그랩 약 25분. EZ-Link 또는 컨택리스 카드로 탑승하세요.','MRT about 45 min or taxi/Grab about 25 min; tap with EZ-Link or contactless cards.']},
'Jakarta':{ko:'자카르타',intro:['인도네시아의 수도로, 구시가지 코타투아와 현대 쇼핑몰, 다채로운 음식이 공존합니다. 교통체증을 고려한 권역별 일정이 필요합니다.','Indonesia’s capital mixes Old Town Kota Tua with modern malls and diverse food. Plan by district around traffic.'],spots:[['코타투아·파타힐라 광장','Kota Tua & Fatahillah Square'],['모나스 국립기념탑','Monas National Monument'],['이스티클랄 모스크·자카르타 대성당','Istiqlal Mosque & Jakarta Cathedral'],['그랜드인도네시아·플라자인도네시아','Grand Indonesia & Plaza Indonesia'],['안쫄 해변·따만미니','Ancol beach & Taman Mini'],['천섬 제도 아일랜드 투어','Thousand Islands boat tour']],foods:[['나시고렝·미고렝·사테','Nasi goreng, mie goreng and satay'],['소토 아얌·바소 국수','Soto ayam and bakso'],['코타투아 카페 바타비아','Cafe Batavia in Old Town'],['야시장 길거리 간식','Night-market street snacks']],stay:['수디르만·탐린(비즈니스·쇼핑), 멘텡(조용한 고급), 켐앙(카페·외국인 거리), 공항 근처(경유). 체증 때문에 목적지 권역에 묵으세요.','Sudirman/Thamrin for business, Menteng quiet upscale, Kemang cafes, airport hotels for transit. Stay in the district you will visit most.'],airport:['수카르노하타국제공항(CGK)','Soekarno-Hatta Airport (CGK)'],move:['공항철도·버스·그랩 이용, 출퇴근 시간에는 이동 시간을 두 배로 잡으세요.','Airport train, bus or Grab; double transfer times at rush hour.']},
'Bali':{ko:'발리',intro:['사원과 계단식 논, 서핑 해변과 요가·카페 문화가 어우러진 인도네시아의 대표 휴양지입니다. 지역마다 분위기가 달라 숙소를 나눠 묵기 좋습니다.','Indonesia’s iconic island blends temples, rice terraces, surf beaches and yoga-cafe culture. Each area feels different — split your stay.'],spots:[['우붓 왕궁·원숭이숲·뜨갈랄랑 논','Ubud Palace, Monkey Forest & Tegalalang terraces'],['울루와뚜 사원·케짝 댄스','Uluwatu Temple & Kecak dance'],['따나롯 해상사원','Tanah Lot sea temple'],['스미냑·짱구 해변과 비치클럽','Seminyak & Canggu beaches and beach clubs'],['누사페니다 섬 투어','Nusa Penida island tour'],['사누르 해변 산책로','Sanur beach promenade']],foods:[['바비굴링·나시짬뿌르','Babi guling and nasi campur'],['짱구·스미냑 카페 브런치','Canggu and Seminyak cafe brunch'],['짐바란 해변 해산물 바비큐','Jimbaran beach seafood barbecue'],['우붓 로컬 와룽과 스무디볼','Ubud warungs and smoothie bowls']],stay:['스미냑·짱구(카페·서핑), 우붓(숲·요가), 누사두아(리조트), 사누르(조용한 해변), 울루와뚜(절벽 전망). 지역 이동이 길어 2곳 이상 나눠 묵으세요.','Seminyak/Canggu cafes and surf, Ubud jungle and yoga, Nusa Dua resorts, Sanur quiet beach, Uluwatu cliffs. Split stays across 2+ areas.'],airport:['응우라라이국제공항(DPS)','Ngurah Rai Airport (DPS)'],move:['공항에서 스미냑 약 40분, 우붓 약 1시간 30분. 그랩·고젝 또는 기사 포함 차량 대절이 편합니다.','About 40 min to Seminyak, 1.5 hours to Ubud. Use Grab/Gojek or a car with driver.']},
'Manado':{ko:'마나도',intro:['인도네시아 북술라웨시의 해양 도시로, 부나켄 해양국립공원의 산호초와 거북이 스노클링으로 유명합니다. 발리보다 한적한 휴양을 즐길 수 있습니다.','North Sulawesi’s marine city, famous for Bunaken National Park coral reefs and turtle snorkeling — quieter than Bali.'],spots:[['부나켄 해양국립공원 스노클링·다이빙','Bunaken Marine Park snorkeling & diving'],['실라덴섬 거북이 스노클링','Siladen Island turtle snorkeling'],['마나도 해변 산책로·예수상','Manado boulevard & Christ Blessing statue'],['토모혼 고원 마을·리노우 호수','Tomohon highlands & Lake Linow'],['탕코코 자연보호구역 안경원숭이','Tangkoko Nature Reserve tarsiers'],['리쿠팡 해변·섬 투어','Likupang beaches & island tours']],foods:[['마나도식 매운 생선요리·리카리카','Manadonese spicy fish and rica-rica'],['티누투안(마나도 죽)·피상고렝','Tinutuan porridge and pisang goreng'],['해산물 바비큐와 삼발 소스','Seafood barbecue with sambal'],['토모혼 시장 로컬 음식','Tomohon market local food']],stay:['마나도 시내 해변가(식당·투어 출발), 부나켄·실라덴섬 리조트(다이빙 중심), 리쿠팡(신흥 리조트). 섬 숙소는 보트 일정과 식사 포함 여부를 확인하세요.','Manado boulevard for restaurants and tours, Bunaken/Siladen island resorts for diving, Likupang new resorts. Check boat schedules and meal inclusion for island stays.'],airport:['샘라툴랑이국제공항(MDC)','Sam Ratulangi Airport (MDC)'],move:['공항에서 시내 약 30분 차량 이동. 부나켄은 보트로 약 45분, 토모혼은 차량 약 1시간입니다.','About 30 min by car to the city; Bunaken by boat about 45 min, Tomohon by car about 1 hour.']},
'Labuan Bajo':{ko:'라부안 바조',intro:['인도네시아 플로레스섬 서쪽 항구도시로, 코모도 국립공원 보트투어의 출발지입니다. 코모도왕도마뱀, 핑크비치, 파다르섬 전망이 핵심입니다.','Flores’ western port town and gateway to Komodo National Park: Komodo dragons, Pink Beach and Padar Island views.'],spots:[['코모도섬 왕도마뱀 트레킹','Komodo Island dragon trekking'],['핑크비치 스노클링','Pink Beach snorkeling'],['파다르섬 전망대','Padar Island viewpoint'],['타카마카사르 모래섬·만타포인트','Taka Makassar sandbar & Manta Point'],['켈로르섬·마자라이트 해변','Kelor Island & nearby beaches'],['라부안 바조 항구 석양·해산물 거리','Harbor sunset & seafood street']],foods:[['항구 해산물 바비큐·생선구이','Harbor seafood barbecue and grilled fish'],['나시짬뿌르·미고렝 로컬 식당','Nasi campur and mie goreng warungs'],['카페 거리 브런치·커피','Cafe-street brunch and coffee'],['야시장 꼬치·옥수수구이','Night-market skewers and grilled corn']],stay:['항구·시내 호텔(투어 픽업 편리), 언덕 전망 리조트(석양), 리브어보드 보트 숙박(코모도 집중). 보트투어는 체력과 해상 날씨, 취소 규정을 꼭 확인하세요.','Harbor town hotels for tour pickup, hill resorts for sunset, liveaboard boats for Komodo focus. Check stamina, sea conditions and cancellation terms for boat tours.'],airport:['코모도공항(LBJ)','Komodo Airport (LBJ)'],move:['공항에서 시내 차량 약 10분. 코모도 투어는 새벽 보트 출발이 많아 전날 일찍 쉬세요.','About 10 min by car to town. Komodo boats leave early — rest well the night before.']},
'Kota Kinabalu':{ko:'코타키나발루',intro:['말레이시아 사바주의 주도 로, 석양과 반딧불, 섬 호핑과 키나발루산이 어우러진 휴양 도시입니다. 가족 여행지로 인기가 높습니다.','Sabah’s capital in Malaysian Borneo, loved for sunsets, fireflies, island hopping and Mount Kinabalu. Great for families.'],spots:[['툰구압둘라만 해양공원 섬 호핑','Tunku Abdul Rahman Park island hopping'],['탄중아루 해변 석양','Tanjung Aru Beach sunset'],['반딧불·맹그로브 투어','Firefly & mangrove tour'],['키나발루산 국립공원','Kinabalu Park'],['블루모스크·시립모스크','City Mosque (floating mosque)'],['가야스트리트 선데이마켓·필리피노마켓','Gaya Street Sunday Market & Filipino Market']],foods:[['필리피노마켓 해산물·닭날개구이','Filipino Market seafood and grilled chicken wings'],['바쿠테·락사·꼴로미','Bak kut teh, laksa and kolo mee'],['망고·두리안 등 열대과일','Tropical fruits like mango and durian'],['해변 카페와 석양 디너','Beach cafes and sunset dinners']],stay:['시내 워터프론트(시장·투어 출발), 탄중아루 리조트(석양·해변), 수트라하버(리조트 단지). 섬 투어 선착장과의 거리를 확인하세요.','City waterfront for markets and tours, Tanjung Aru resorts for sunsets, Sutera Harbour resort complex. Check distance to the island-tour jetty.'],airport:['코타키나발루국제공항(BKI)','Kota Kinabalu Airport (BKI)'],move:['공항에서 시내 차량 약 15분, 그랩 이용 편리. 키나발루산은 차량 약 2시간입니다.','About 15 min by car/Grab to the city; Kinabalu Park is about 2 hours by road.']},
'Koh Samui':{ko:'코사무이',intro:['태국만 섬으로 프라이빗 풀빌라와 해변 리조트 휴양에 특화된 여행지입니다. 차웡·라마이·보풋 지역마다 분위기가 다릅니다.','A Gulf of Thailand island specialized in private pool villas and beach resorts, with distinct Chaweng, Lamai and Bophut vibes.'],spots:[['차웡 해변','Chaweng Beach'],['라마이 해변·힌타힌야이 바위','Lamai Beach & Hin Ta Hin Yai rocks'],['보풋 피셔맨스빌리지 야시장','Bophut Fisherman’s Village night market'],['빅부다 사원·왓플라이램','Big Buddha Temple & Wat Plai Laem'],['나무앙 폭포','Na Muang Waterfall'],['앙통 해양국립공원 보트투어','Ang Thong Marine Park boat tour']],foods:[['태국 남부 커리·해산물','Southern Thai curry and seafood'],['피셔맨스빌리지 해변 레스토랑','Fisherman’s Village beach restaurants'],['코코넛 아이스크림·망고 디저트','Coconut ice cream and mango desserts'],['차웡 야시장 길거리 음식','Chaweng night-market street food']],stay:['차웡(번화·쇼핑), 보풋(조용한 고급 리조트), 라마이(가성비·한적), 언덕 풀빌라(전망·프라이빗). “풀빌라”가 단독 풀인지 공용 풀인지 꼭 확인하세요.','Chaweng lively, Bophut quiet upscale, Lamai value and calm, hill pool villas for views and privacy. Verify whether the pool is truly private or shared.'],airport:['사무이공항(USM)','Samui Airport (USM)'],move:['공항에서 차웡 약 15분, 보풋 약 20분. 섬 내 이동은 송태우·택시·렌탈 오토바이/자동차를 이용하세요.','About 15 min to Chaweng, 20 min to Bophut. Use songthaews, taxis or rentals around the island.']},
'Khao Lak':{ko:'카오락',intro:['태국 푸켓 북쪽의 조용한 해변 휴양지로, 시밀란·수린 제도 다이빙·스노클링 투어의 출발지입니다. 40~60대 부부 휴양에 잘 맞습니다.','A quiet beach resort area north of Phuket and gateway to Similan and Surin island diving and snorkeling. Ideal for relaxed couples’ stays.'],spots:[['낭통·방니앙 해변','Nang Thong & Bang Niang beaches'],['시밀란 제도 스노클링 투어','Similan Islands snorkeling tour'],['수린 제도·모켄족 마을','Surin Islands & Moken village'],['카오락-람루 국립공원 폭포','Khao Lak-Lam Ru National Park waterfalls'],['방니앙 야시장','Bang Niang night market'],['쓰나미 기념관·경찰 순찰선','Tsunami Memorial & police boat']],foods:[['태국 남부 해산물·커리','Southern Thai seafood and curry'],['방니앙 야시장 길거리 음식','Bang Niang night-market food'],['해변 레스토랑 석양 디너','Beach-restaurant sunset dinners'],['로컬 카페·과일 쉐이크','Local cafes and fruit shakes']],stay:['방니앙(야시장·식당 가까움), 낭통(시내 접근), 팍위프·쿠카칵(조용한 리조트). 시밀란 투어는 건기 시즌(대체로 10월 중순~5월 중순)에만 운영됩니다.','Bang Niang near market and restaurants, Nang Thong central, Pak Weep/Khuk Khak quiet resorts. Similan tours run only in dry season, roughly mid-Oct to mid-May.'],airport:['푸켓국제공항(HKT)에서 차량 이동','Via Phuket Airport (HKT) by road'],move:['푸켓공항에서 카오락까지 차량 약 1시간 15분. 공항 픽업 차량을 미리 예약하면 편합니다.','About 1h15 by car from Phuket Airport. Pre-book an airport pickup.']},
'Delhi':{ko:'델리',intro:['무굴제국 유적과 활기찬 구시가지, 현대적인 뉴델리가 공존하는 인도의 수도입니다. 아그라 타지마할 당일치기 거점입니다.','India’s capital pairs Mughal monuments and Old Delhi bazaars with modern New Delhi, and bases Taj Mahal day trips to Agra.'],spots:[['레드포트·자마마스지드','Red Fort & Jama Masjid'],['후마윤 묘·로디가든','Humayun’s Tomb & Lodi Gardens'],['쿠틉미나르','Qutub Minar'],['인디아게이트·대통령궁','India Gate & Rashtrapati Bhavan'],['찬드니초크 시장·릭샤 투어','Chandni Chowk market & rickshaw ride'],['아그라 타지마할(근교)','Agra Taj Mahal (day trip)']],foods:[['버터치킨·난·탄두리','Butter chicken, naan and tandoori'],['찬드니초크 파라타·자이푸리 간식','Chandni Chowk parathas and snacks'],['차트·사모사 길거리 음식','Chaat and samosa street food'],['카페·베이커리와 마살라 차이','Cafes and masala chai']],stay:['콘노트플레이스(중심·쇼핑), 파하르간지(가성비·역 가까움), 남델리(조용한 고급). 공기질과 소음을 고려해 후기를 확인하세요.','Connaught Place central, Paharganj value near the station, South Delhi quiet upscale. Check reviews for air quality and noise.'],airport:['인디라간디국제공항(DEL)','Indira Gandhi Airport (DEL)'],move:['공항 메트로 익스프레스로 뉴델리역 약 20분, 또는 택시·우버. 아그라는 기차·전용차량을 이용하세요.','Airport Metro Express to New Delhi station in about 20 min, or taxi/Uber. Train or private car to Agra.']},
'Dubai':{ko:'두바이',intro:['세계 최고층 부르즈할리파와 인공섬, 사막 사파리와 수크 시장이 있는 UAE의 미래 도시입니다. 여름 고온을 고려한 일정이 중요합니다.','Home to Burj Khalifa, artificial islands, desert safaris and souks. Plan around extreme summer heat.'],spots:[['부르즈할리파·두바이몰·분수쇼','Burj Khalifa, Dubai Mall & fountain show'],['팜주메이라·아틀란티스','Palm Jumeirah & Atlantis'],['두바이 마리나·JBR 해변','Dubai Marina & JBR Beach'],['알파히디 역사 지구·수크 시장','Al Fahidi historic district & souks'],['사막 사파리·듄베이싱','Desert safari & dune bashing'],['미래박물관·두바이 프레임','Museum of the Future & Dubai Frame']],foods:[['샤와르마·후무스·메제','Shawarma, hummus and mezze'],['수크 주변 중동·인도 음식','Middle Eastern and Indian food near the souks'],['마리나 해변 레스토랑','Marina waterfront restaurants'],['아랍 커피·대추야자 디저트','Arabic coffee and date desserts']],stay:['다운타운(부르즈할리파 전망), 마리나·JBR(해변), 데이라·버두바이(가성비·구시가지), 팜주메이라(리조트). 메트로역과의 거리를 확인하세요.','Downtown for Burj views, Marina/JBR beach, Deira/Bur Dubai value and old town, Palm Jumeirah resorts. Check metro distance.'],airport:['두바이국제공항(DXB)','Dubai Airport (DXB)'],move:['공항에서 메트로·택시로 시내 이동. 여름에는 실내 명소와 저녁 일정을 중심으로 짜세요.','Metro or taxi from the airport. In summer, center days on indoor sights and evenings.']},
'Istanbul':{ko:'이스탄불',intro:['유럽과 아시아를 잇는 보스포루스 해협 도시로, 아야소피아·블루모스크 등 오스만 유산이 밀집해 있습니다.','Straddling Europe and Asia on the Bosphorus, Istanbul concentrates Ottoman heritage like Hagia Sophia and the Blue Mosque.'],spots:[['아야소피아·블루모스크','Hagia Sophia & Blue Mosque'],['톱카프 궁전·지하궁전','Topkapi Palace & Basilica Cistern'],['그랜드바자르·이집션바자르','Grand Bazaar & Spice Bazaar'],['갈라타탑·이스티클랄 거리','Galata Tower & Istiklal Street'],['보스포루스 크루즈','Bosphorus cruise'],['돌마바흐체 궁전·오르타쾨이','Dolmabahce Palace & Ortakoy']],foods:[['케밥·피데·라흐마준','Kebab, pide and lahmacun'],['발륵 에크멕(고등어 샌드위치)','Balik ekmek fish sandwich'],['터키식 아침식사·차이','Turkish breakfast and tea'],['바클라바·터키쉬딜라이트','Baklava and Turkish delight']],stay:['술탄아흐멧(유적 중심), 베이오울루·탁심(밤거리·쇼핑), 카디쾨이(아시아 쪽 로컬 분위기). 트램 노선 근처가 편합니다.','Sultanahmet for sights, Beyoglu/Taksim nightlife and shopping, Kadikoy local Asian side. Stay near a tram line.'],airport:['이스탄불공항(IST) 또는 사비하괵첸공항(SAW)','Istanbul (IST) or Sabiha Gokcen (SAW) Airport'],move:['공항버스·메트로로 시내 이동, 시내는 트램+페리 조합이 효율적입니다. 이스탄불카드를 준비하세요.','Airport bus/metro into the city; tram plus ferry works best, with an Istanbulkart.']},
'Paris':{ko:'파리',intro:['에펠탑과 루브르, 센강변 산책과 카페 문화의 도시입니다. 박물관·궁전은 사전 예약이 일정을 좌우합니다.','The city of the Eiffel Tower, the Louvre, Seine walks and cafe culture. Museum and palace reservations make or break the schedule.'],spots:[['에펠탑·트로카데로','Eiffel Tower & Trocadero'],['루브르 박물관·튈르리 정원','Louvre Museum & Tuileries Garden'],['몽마르트·사크레쾨르 대성당','Montmartre & Sacre-Coeur'],['노트르담·시테섬·생트샤펠','Notre-Dame, Ile de la Cite & Sainte-Chapelle'],['오르세 미술관·생제르맹','Musee d’Orsay & Saint-Germain'],['베르사유 궁전(근교)','Versailles Palace (day trip)']],foods:[['크로와상·바게트 베이커리 아침','Croissant and baguette bakery breakfasts'],['비스트로 스테이크프리트·오리콩피','Bistro steak-frites and duck confit'],['마레 지구 카페·파티세리','Le Marais cafes and patisseries'],['시장 치즈·와인과 피크닉','Market cheese, wine and picnics']],stay:['마레(분위기·관광), 생제르맹(카페·고급), 오페라·루브르 주변(교통), 몽마르트(전망·가성비). 엘리베이터 유무와 객실 크기를 확인하세요.','Le Marais atmosphere, Saint-Germain cafes, Opera/Louvre transport, Montmartre views and value. Check elevator and room size.'],airport:['샤를드골공항(CDG) 또는 오를리공항(ORY)','Charles de Gaulle (CDG) or Orly (ORY) Airport'],move:['CDG에서 RER B선으로 시내 약 35분, 오를리는 메트로·버스. 시내는 메트로+도보가 기본입니다.','RER B from CDG about 35 min; metro/bus from Orly. Metro plus walking in the city.']},
'London':{ko:'런던',intro:['왕실 유적과 무료 박물관, 뮤지컬과 마켓이 가득한 영국의 수도입니다. 날씨 변화에 대비한 실내·실외 혼합 일정이 좋습니다.','Britain’s capital offers royal landmarks, free museums, musicals and markets. Mix indoor and outdoor plans for changeable weather.'],spots:[['빅벤·웨스트민스터·런던아이','Big Ben, Westminster & London Eye'],['버킹엄궁전 근위병 교대식','Buckingham Palace Changing of the Guard'],['대영박물관·내셔널갤러리','British Museum & National Gallery'],['타워브리지·런던탑','Tower Bridge & Tower of London'],['노팅힐·포토벨로 마켓','Notting Hill & Portobello Market'],['캠든마켓·리젠트운하','Camden Market & Regent’s Canal']],foods:[['피시앤칩스·선데이로스트','Fish and chips and Sunday roast'],['버러마켓 길거리 음식','Borough Market street food'],['애프터눈티','Afternoon tea'],['인도 커리·브릭레인 베이글','Indian curry and Brick Lane bagels']],stay:['웨스트민스터·사우스뱅크(관광 중심), 코벤트가든·소호(공연·밤거리), 켄싱턴(박물관·조용함), 킹스크로스(교통 허브). 지하철역 도보권을 고르세요.','Westminster/South Bank sightseeing, Covent Garden/Soho theatre, Kensington museums, King’s Cross hub. Stay near a Tube station.'],airport:['히드로공항(LHR) 등 런던 공항','Heathrow (LHR) and other London airports'],move:['히드로에서 엘리자베스선·피카딜리선·히드로익스프레스. 컨택리스 카드로 지하철·버스를 타세요.','Elizabeth line, Piccadilly line or Heathrow Express from Heathrow; tap contactless on Tube and bus.']},
'Rome':{ko:'로마',intro:['콜로세움과 포로로마노 등 고대 로마 유적 위에 중세·르네상스 도시가 겹쳐 있는 이탈리아의 수도입니다. 주요 유적은 사전 예약이 필수입니다.','Italy’s capital layers medieval and Renaissance streets over ancient ruins like the Colosseum. Book major sites in advance.'],spots:[['콜로세움·포로로마노·팔라티노 언덕','Colosseum, Roman Forum & Palatine Hill'],['바티칸 박물관·시스티나 성당·성베드로 대성당','Vatican Museums, Sistine Chapel & St Peter’s'],['트레비분수·판테온·나보나광장','Trevi Fountain, Pantheon & Piazza Navona'],['트라스테베레 골목','Trastevere lanes'],['보르게세 미술관·공원','Borghese Gallery & gardens'],['아피아가도·카타콤베','Appian Way & catacombs']],foods:[['카르보나라·아마트리치아나 파스타','Carbonara and amatriciana pasta'],['로마식 피자·수플리','Roman pizza and suppli'],['젤라토·티라미수','Gelato and tiramisu'],['트라스테베레 트라토리아','Trastevere trattorias']],stay:['첸트로 스토리코(관광 중심), 트라스테베레(분위기·맛집), 테르미니역 주변(교통·가성비), 프라티(바티칸 가까움). 돌길이 많아 캐리어 이동을 고려하세요.','Centro Storico sightseeing, Trastevere atmosphere and food, Termini transport and value, Prati near the Vatican. Cobblestones make rolling luggage slow.'],airport:['피우미치노공항(FCO) 또는 참피노공항(CIA)','Fiumicino (FCO) or Ciampino (CIA) Airport'],move:['FCO에서 레오나르도 익스프레스로 테르미니 약 32분. 시내는 도보+버스·메트로 조합이 좋습니다.','Leonardo Express to Termini in about 32 min; walk plus bus/metro in the city.']},
'Barcelona':{ko:'바르셀로나',intro:['가우디 건축과 지중해 해변, 고딕지구 골목이 어우러진 카탈루냐의 수도입니다. 사그라다파밀리아 등 인기 명소는 예약이 필수입니다.','Catalonia’s capital blends Gaudi architecture, Mediterranean beaches and Gothic lanes. Book Sagrada Familia and other icons ahead.'],spots:[['사그라다파밀리아','Sagrada Familia'],['구엘공원','Park Guell'],['카사바트요·카사밀라(그라시아 거리)','Casa Batllo & Casa Mila on Passeig de Gracia'],['고딕지구·바르셀로나 대성당','Gothic Quarter & Barcelona Cathedral'],['람블라스 거리·보케리아 시장','La Rambla & La Boqueria Market'],['바르셀로네타 해변·몬주익','Barceloneta Beach & Montjuic']],foods:[['타파스·파에야','Tapas and paella'],['보케리아 시장 해산물·하몬','La Boqueria seafood and jamon'],['추로스·핫초콜릿','Churros with hot chocolate'],['엘보른 지구 카페·베르무트 바','El Born cafes and vermouth bars']],stay:['에이샴플레(가우디·쇼핑), 고딕지구·엘보른(골목 분위기), 그라시아(로컬 카페), 바르셀로네타(해변). 소매치기 주의와 함께 숙소 보안 후기를 확인하세요.','Eixample for Gaudi and shopping, Gothic/El Born lanes, Gracia local cafes, Barceloneta beach. Check security reviews and watch for pickpockets.'],airport:['엘프라트공항(BCN)','El Prat Airport (BCN)'],move:['공항버스·메트로·기차로 시내 이동. 시내는 메트로+도보, T-모빌리타트 교통권이 경제적입니다.','Aerobus, metro or train into the city; metro plus walking with a T-mobilitat pass.']},
'New York':{ko:'뉴욕',intro:['맨해튼 마천루와 브로드웨이, 세계적 박물관과 다문화 음식이 압축된 미국 최대 도시입니다. 권역별로 나눠 다니는 것이 핵심입니다.','America’s largest city packs Manhattan skylines, Broadway, world museums and global food. Plan district by district.'],spots:[['타임스스퀘어·브로드웨이','Times Square & Broadway'],['센트럴파크·메트로폴리탄 미술관','Central Park & the Met'],['자유의 여신상·엘리스섬 페리','Statue of Liberty & Ellis Island ferry'],['브루클린브리지·덤보','Brooklyn Bridge & DUMBO'],['엠파이어스테이트·서밋 전망대','Empire State & SUMMIT observatories'],['첼시마켓·하이라인','Chelsea Market & the High Line']],foods:[['뉴욕 베이글·피자 슬라이스','New York bagels and pizza slices'],['첼시마켓·타임아웃마켓 푸드홀','Chelsea Market and Time Out Market food halls'],['스테이크하우스·델리 파스트라미','Steakhouses and deli pastrami'],['차이나타운·리틀인디아 먹거리','Chinatown and Little India eats']],stay:['미드타운(관광·공연), 어퍼웨스트(센트럴파크·조용함), 로어맨해튼(금융·전망), 브루클린 윌리엄스버그(분위기·가성비). 세금·리조트피 포함 총액을 확인하세요.','Midtown sightseeing and theatre, Upper West Side parks, Lower Manhattan views, Williamsburg Brooklyn value. Check totals including taxes and resort fees.'],airport:['JFK·라과디아(LGA)·뉴어크(EWR) 공항','JFK, LaGuardia (LGA) or Newark (EWR) Airport'],move:['JFK는 에어트레인+지하철 또는 택시 정액, LGA는 버스+지하철. OMNY 컨택리스로 지하철을 타세요.','AirTrain plus subway or flat-fare taxi from JFK; bus plus subway from LGA. Tap OMNY contactless on the subway.']},
'Los Angeles':{ko:'로스앤젤레스',intro:['할리우드와 해변 도시들, 미술관과 다문화 음식이 넓게 퍼진 미국 서부의 대도시입니다. 이동 거리가 길어 렌터카·권역 숙소가 중요합니다.','Hollywood, beach cities, museums and global food spread across a vast metro. A car and well-chosen base matter.'],spots:[['할리우드 명예의 거리·그리피스 천문대','Hollywood Walk of Fame & Griffith Observatory'],['산타모니카 피어·베니스 해변','Santa Monica Pier & Venice Beach'],['게티센터·LACMA','Getty Center & LACMA'],['다운타운·그랜드센트럴마켓','Downtown & Grand Central Market'],['유니버설 스튜디오 할리우드','Universal Studios Hollywood'],['말리부 해안 드라이브','Malibu coastal drive']],foods:[['타코 트럭·멕시칸 음식','Taco trucks and Mexican food'],['그랜드센트럴마켓 푸드홀','Grand Central Market food hall'],['코리아타운 바비큐·카페','Koreatown barbecue and cafes'],['인앤아웃 버거·브런치 카페','In-N-Out burgers and brunch cafes']],stay:['산타모니카·웨스트LA(해변·쾌적), 할리우드(관광), 다운타운(교통·경기장), 애너하임(디즈니랜드). 주차비와 이동 시간을 꼭 확인하세요.','Santa Monica/West LA beaches, Hollywood sightseeing, Downtown transport, Anaheim for Disneyland. Check parking fees and drive times.'],airport:['로스앤젤레스국제공항(LAX)','Los Angeles Airport (LAX)'],move:['렌터카가 기본이며, 공항에서 우버·리프트·셔틀 이용 시 지정 승차 구역을 확인하세요.','A rental car is standard; check designated pickup zones for Uber/Lyft and shuttles.']},
'Sydney':{ko:'시드니',intro:['오페라하우스와 하버브리지, 본다이 해변과 페리 여행이 매력인 호주 최대 도시입니다. 항구를 중심으로 동선을 짜면 효율적입니다.','Australia’s largest city centers on the Opera House, Harbour Bridge, Bondi Beach and ferry rides. Plan around the harbour.'],spots:[['시드니 오페라하우스·서큘러키','Sydney Opera House & Circular Quay'],['하버브리지·더록스','Harbour Bridge & The Rocks'],['본다이 해변·해안 산책로','Bondi Beach & coastal walk'],['맨리 페리·맨리 해변','Manly ferry & beach'],['타롱가 동물원','Taronga Zoo'],['블루마운틴(근교)','Blue Mountains (day trip)']],foods:[['시드니 피시마켓 해산물','Sydney Fish Market seafood'],['플랫화이트 커피·브런치 카페','Flat white coffee and brunch cafes'],['서큘러키·더록스 펍 음식','Circular Quay and Rocks pub food'],['차이나타운·헤이마켓 아시아 음식','Chinatown and Haymarket Asian food']],stay:['서큘러키·CBD(관광 중심), 더록스(역사·전망), 서리힐스(카페·로컬), 본다이(해변). 페리·기차역 도보권이면 이동이 편합니다.','Circular Quay/CBD sightseeing, The Rocks history, Surry Hills cafes, Bondi beach. Stay near ferry or train stations.'],airport:['시드니공항(SYD)','Sydney Airport (SYD)'],move:['공항에서 기차로 서큘러키 약 20분, 또는 택시·우버. 오팔카드·컨택리스로 대중교통을 타세요.','Train to Circular Quay in about 20 min, or taxi/Uber. Tap Opal or contactless on transit.']}
};
const CITY_ALIASES={'서울':'Seoul','부산':'Busan','제주':'Jeju','제주도':'Jeju','도쿄':'Tokyo','오사카':'Osaka','후쿠오카':'Fukuoka','타이베이':'Taipei','대만':'Taipei','홍콩':'Hong Kong','상하이':'Shanghai','베이징':'Beijing','방콕':'Bangkok','다낭':'Da Nang','하노이':'Hanoi','닌빈':'Ninh Binh','하롱베이':'Ha Long Bay','하롱':'Ha Long Bay','호찌민':'Ho Chi Minh','호치민':'Ho Chi Minh','마닐라':'Manila','세부':'Cebu','쿠알라룸푸르':'Kuala Lumpur','싱가포르':'Singapore','자카르타':'Jakarta','발리':'Bali','마나도':'Manado','라부안 바조':'Labuan Bajo','라부안바조':'Labuan Bajo','코타키나발루':'Kota Kinabalu','코사무이':'Koh Samui','카오락':'Khao Lak','델리':'Delhi','두바이':'Dubai','이스탄불':'Istanbul','파리':'Paris','런던':'London','로마':'Rome','바르셀로나':'Barcelona','뉴욕':'New York','로스앤젤레스':'Los Angeles','엘에이':'Los Angeles','시드니':'Sydney','오키나와':'Okinawa','나하':'Okinawa','삿포로':'Sapporo','미야자키':'Miyazaki'};
function cityInfo(name){
 const raw=String(name||'').trim();
 const key=CITY_ALIASES[raw]||Object.keys(CITY_INFO).find(k=>k.toLowerCase()===raw.toLowerCase())||Object.keys(CITY_INFO).find(k=>k.toLowerCase().replace(/[^a-z]/g,'')===raw.toLowerCase().replace(/[^a-z]/g,''));
 if(key)return Object.assign({name:key},CITY_INFO[key]);
 const ko=lang==='ko';
 return {name:raw,ko:raw,
  intro:[`${raw}은(는) 대표 명소와 현지 음식, 숙소 권역을 중심으로 동선을 짜면 알차게 둘러볼 수 있는 여행지입니다. 도착 전에 대표 명소의 운영시간과 예약 필요 여부를 확인하세요.`,`${raw} rewards a plan built around its landmark sights, local food and a well-chosen hotel district. Check opening hours and reservation needs before you arrive.`],
  spots:[[`${raw} 대표 명소`,`${raw} landmark sights`],[`${raw} 구시가지·중심 거리`,`${raw} old town & main streets`],[`${raw} 전망 명소`,`${raw} viewpoints`],[`${raw} 시장·쇼핑 거리`,`${raw} markets & shopping streets`],[`${raw} 공원·강변·해변`,`${raw} parks, riverside or beach`],[`${raw} 근교 당일치기 명소`,`${raw} nearby day-trip sights`]],
  foods:[[`${raw} 대표 현지 음식`,`${raw} signature local dishes`],[`${raw} 시장 길거리 음식`,`${raw} market street food`],[`${raw} 인기 카페·디저트`,`${raw} popular cafes & desserts`],[`${raw} 야시장·밤 먹거리`,`${raw} night-market eats`]],
  stay:[`${raw} 중심가·대중교통 거점 근처 숙소가 이동에 유리합니다. 후기에서 소음, 청결, 체크인 방식, 주차 여부를 확인하고 고르세요.`,`Stay near ${raw}’s center and transit hub. Check reviews for noise, cleanliness, check-in method and parking before booking.`],
  airport:[`${raw} 공항 또는 인근 관문 공항`,`${raw} airport or nearest gateway airport`],
  move:[`공항에서 숙소까지는 공식 택시·공항버스·철도 중 도착 시간과 짐 양에 맞는 수단을 고르세요.`,`Choose official taxi, airport bus or rail to your hotel based on arrival time and luggage.`]};
}
function L(k){
 const D={
 ko:{intro:'여행지 소개',route:'이동경로',food:'맛집 소개',stay:'숙박시설 소개',morning:'오전',afternoon:'오후',evening:'저녁',spots:'오늘의 핵심 명소',lunch:'점심 추천',dinner:'저녁 추천',stayArea:'추천 숙박 지역·숙소 유형',stayTip:'고르는 팁',checkin:'숙소 체크인 후 가볍게 주변 산책',checkout:'숙소 체크아웃·짐 보관',airportGo:'공항으로 이동',home:'귀국·집으로 이동',rest:'숙소 휴식·자유시간',moveCity:'도시 간 이동',depart:'출발',arrive:'도착',hotel:'숙소',tip:'여행 팁',lastNight:'마지막 밤 — 다음 날 출발 시간을 확인하고 짐을 미리 정리하세요.',noStay:'오늘은 귀국일이라 숙박이 없습니다. 체크아웃 후 짐 보관 서비스를 이용하세요.',overview:'여행 개요',routeAll:'전체 이동경로'},
 en:{intro:'Destination guide',route:'Route',food:'Food guide',stay:'Where to stay',morning:'Morning',afternoon:'Afternoon',evening:'Evening',spots:'Today’s highlights',lunch:'Lunch pick',dinner:'Dinner pick',stayArea:'Recommended areas & hotel types',stayTip:'Choosing tips',checkin:'Check in, then a light neighborhood walk',checkout:'Check out / store luggage',airportGo:'Head to the airport',home:'Fly home',rest:'Rest at the hotel / free time',moveCity:'Intercity transfer',depart:'Depart',arrive:'Arrive',hotel:'Hotel',tip:'Travel tip',lastNight:'Last night — confirm tomorrow’s departure time and pack ahead.',noStay:'Departure day: no overnight stay. Use luggage storage after checkout.',overview:'Trip overview',routeAll:'Full route'}};
 return (D[lang]||D.en)[k]||D.en[k]||k;
}
function pick(pair){return pair[lang==='ko'?0:1]||pair[0]}
function rotate(arr,start,count){const out=[];for(let j=0;j<Math.min(count,arr.length);j++)out.push(arr[(start+j)%arr.length]);return out}
function timeMin(v,fallback){const m=String(v||'').match(/^(\d{1,2}):(\d{2})$/);return m?Number(m[1])*60+Number(m[2]):fallback}
function fmtTime(min){min=((Math.round(min)%1440)+1440)%1440;return String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0')}
function airportTransferMins(inf){
 const n=(inf&&inf.name)||'';
 if(n==='Hanoi')return 60;
 if(n==='Ninh Binh')return 150;
 if(n==='Ha Long Bay')return 210;
 return 75;
}
function transferInfo(prevInf,nextInf){
 const a=prevInf&&prevInf.name,b=nextInf&&nextInf.name,ko=lang==='ko';
 const key=a+'>'+b;
 const known={
  'Hanoi>Ninh Binh':ko?{time:'08:00 출발 → 09:45~10:00 도착',text:'하노이 구시가지 숙소에서 리무진 버스 또는 전용 차량으로 약 90km 이동합니다. 소요시간은 약 1시간 30분~2시간이며, 짱안·땀꼭 숙소 문전까지 가는 차량을 예약하면 짐 이동이 편합니다. 도착 후 짐을 맡기고 짱안 보트투어부터 시작하세요.'}:{time:'Depart 08:00 → arrive 09:45–10:00',text:'Limousine bus or private car about 90 km from Hanoi Old Quarter, 1.5–2 hours. Book door-to-door to your Trang An/Tam Coc stay, drop bags, then start the Trang An boat tour.'},
  'Ninh Binh>Ha Long Bay':ko?{time:'07:30 출발 → 11:30~12:00 투안차우 항구 도착',text:'닌빈에서 하이퐁 고속도로를 이용해 하롱베이 투안차우 항구까지 약 3시간 30분~4시간 30분 이동합니다. 크루즈 체크인이 보통 11:30~12:00라 아침 일찍 출발하고, 조식 도시락과 휴게소 정차를 미리 확인하세요.'}:{time:'Depart 07:30 → arrive Tuan Chau Port 11:30–12:00',text:'About 3.5–4.5 hours via the Hai Phong expressway to Tuan Chau Port. Cruise check-in is usually 11:30–12:00, so leave early and confirm breakfast box and rest stops.'},
  'Ha Long Bay>Hanoi':ko?{time:'10:30~11:30 하선 → 14:30~15:30 하노이 구시가지 도착',text:'크루즈 브런치 후 하선해 리무진 버스로 고속도로를 달려 하노이로 돌아옵니다. 소요시간은 약 2시간 30분~3시간입니다. 하노이 숙소 체크인 후 마사지와 가벼운 미식 일정으로 회복하세요.'}:{time:'Disembark 10:30–11:30 → arrive Hanoi Old Quarter 14:30–15:30',text:'After cruise brunch, return by expressway limousine in about 2.5–3 hours. Check in in Hanoi, then recover with a massage and light food plans.'},
  'Hanoi>Ha Long Bay':ko?{time:'08:00 출발 → 11:30~12:00 투안차우 항구 도착',text:'하노이 구시가지에서 고속도로 리무진으로 약 2시간 30분~3시간 이동합니다. 크루즈 체크인 시간에 맞춰 08:00 전후 출발이 적당합니다.'}:{time:'Depart 08:00 → arrive Tuan Chau Port 11:30–12:00',text:'Expressway limousine from Hanoi Old Quarter takes about 2.5–3 hours. Leave around 08:00 for cruise check-in.'},
  'Ha Long Bay>Ninh Binh':ko?{time:'10:30~11:30 하선 → 15:00~16:00 닌빈 도착',text:'크루즈 하선 후 전용 차량으로 닌빈까지 약 3시간 30분~4시간 30분 이동합니다. 도착일에는 무리한 명소 일정보다 숙소 휴식과 저녁 식사를 권합니다.'}:{time:'Disembark 10:30–11:30 → arrive Ninh Binh 15:00–16:00',text:'Private transfer after disembarking takes about 3.5–4.5 hours. Keep arrival day light with rest and dinner.'}
 };
 if(known[key])return known[key];
 return ko?{time:'09:00 출발 → 늦은 오전~점심 도착',text:`${prevInf.ko||a} 숙소에서 체크아웃 후 기차·버스·전용 차량·국내선 중 거리와 짐 양에 맞는 수단으로 ${nextInf.ko||b} 숙소까지 이동합니다. 출발 전날 픽업 장소와 소요시간을 확인하세요.`}
 :{time:'Depart 09:00 → arrive late morning/lunch',text:`Check out in ${a} and transfer to ${b} by train, bus, private car or domestic flight depending on distance and luggage. Confirm pickup point and duration the day before.`};
}
// ── Golf trip: regions (Japan / Southeast Asia / other), courses, budget & day plans ──
const GOLF_CITIES={
 Bangkok:{region:'sea',fee:[250000,450000],courses:{ko:'알파인 골프클럽 · 타이 컨트리 클럽 · 무앙까우 GC · 썸밋 윈드밀 GC',en:'Alpine Golf Club · Thai Country Club · Muang Kaew GC · Summit Windmill GC'},tip:{ko:'방콕 시내에서 차로 45분~1시간 30분(빠뚬타니·람루카 권역). 주말 티오프는 조기 마감되니 평일 오전 티오프와 왕복 픽업 차량을 함께 예약하세요. 더운 계절에는 이른 티오프가 필수입니다.',en:'45–90 min by car from central Bangkok (Pathum Thani / Lam Luk Ka). Weekend tee times sell out — book a weekday morning tee time with round-trip pickup; early tee times are essential in the hot season.'}},
 Pattaya:{region:'sea',fee:[200000,400000],courses:{ko:'시암 컨트리 클럽(올드·플랜테이션·워터사이드) · 램차방 인터내셔널 · 치산 GC · 피닉스 골드',en:'Siam Country Club (Old · Plantation · Waterside) · Laem Chabang International · Chee Chan GC · Phoenix Gold'},tip:{ko:'방콕에서 차로 약 2시간, 파타야 시내에서 20~40분. 시암 컨트리 클럽은 인기 코스라 사전 예약과 캐디·카트 포함 여부를 확인하세요.',en:'About 2 hours from Bangkok, 20–40 min from central Pattaya. Siam Country Club is in high demand — book ahead and confirm caddie and cart inclusion.'}},
 'Chiang Mai':{region:'sea',fee:[180000,350000],courses:{ko:'알파인 골프 리조트 치앙마이 · 치앙마이 하이랜드 · 썸밋 그린 밸리 · 매조 GC',en:'Alpine Golf Resort Chiang Mai · Chiang Mai Highlands · Summit Green Valley · Mae Jo GC'},tip:{ko:'시내에서 차로 30~50분. 산악 지형 코스가 많아 오전 라운드가 쾌적하고, 우기(6~10월)에는 우천 취소 규정을 확인하세요.',en:'30–50 min by car from the city. Mountain courses are cooler in the morning; check rain cancellation rules in the green season (Jun–Oct).'}},
 'Da Nang':{region:'sea',fee:[150000,320000],courses:{ko:'BRG 다낭 골프 리조트 · 바나힐스 골프 클럽 · 몽고메리 링크스 · 호이아나 쇼어스',en:'BRG Da Nang Golf Resort · Ba Na Hills Golf Club · Montgomerie Links · Hoiana Shores'},tip:{ko:'다낭 시내·미케 해변에서 차로 20~40분. 호이안 남쪽 호이아나·바나힐은 45~60분 거리이며, 오전 티오프가 바람과 더위를 피하기 좋습니다. 그린피·캐디피·카트비가 분리 청구되는 경우가 많습니다.',en:'20–40 min by car from Da Nang city and My Khe Beach; Hoiana and Ba Na Hills are 45–60 min away. Morning tee times avoid heat and wind. Green fee, caddie fee and cart fee are often billed separately.'}},
 'Nha Trang':{region:'sea',fee:[130000,280000],courses:{ko:'빈펄 골프 나트랑(혼트레섬) · 다이아몬드 베이 골프 · KN 골프 링크스 깜란 · 나라 골프',en:'Vinpearl Golf Nha Trang (Hon Tre Island) · Diamond Bay Golf · KN Golf Links Cam Ranh · Nara Golf'},tip:{ko:'빈펄 골프는 혼트레섬으로 케이블카 또는 보트를 이용하고, KN 골프 링크스는 깜란공항에서 차로 약 15분이라 마지막 날 라운드 코스로도 좋습니다.',en:'Vinpearl Golf is on Hon Tre Island via cable car or boat; KN Golf Links is about 15 min from Cam Ranh Airport, handy for a final-day round.'}},
 Hanoi:{region:'sea',fee:[180000,350000],courses:{ko:'롱비엔 GC · 반찌 GC · 스카이레이크 GC · BRG 레전드 힐 GC · 킹스 아일랜드 GC',en:'Long Bien GC · Van Tri GC · Sky Lake GC · BRG Legend Hill GC · Kings Island GC'},tip:{ko:'시내에서 차로 30~60분(서호·속선 방면). 주말은 조기 마감되니 평일 오전을 노리고, 하롱베이행 일정이 있으면 그날은 라운드를 빼세요.',en:'30–60 min by car from the city (West Lake / Soc Son directions). Weekends fill early — aim for a weekday morning and skip golf on any Ha Long Bay transfer day.'}},
 'Ho Chi Minh':{region:'sea',fee:[180000,350000],courses:{ko:'떤선녓 GC · 롱타인 GC · 트윈 도브스 GC · 베트남 골프 앤 컨트리 클럽',en:'Tan Son Nhat GC · Long Thanh GC · Twin Doves GC · Vietnam Golf & Country Club'},tip:{ko:'떤선녓 GC는 공항 바로 옆(차로 15분)이라 도착일·출발일 라운드에 유리합니다. 시내에서 30~60분 거리 코스가 많습니다.',en:'Tan Son Nhat GC is next to the airport (15 min) — handy for arrival or departure day. Most courses are 30–60 min from District 1.'}},
 'Phu Quoc':{region:'sea',fee:[150000,300000],courses:{ko:'빈펄 골프 푸꾸옥 · 코로나 리조트 골프(바이자이) · 에슈리 붕바우',en:'Vinpearl Golf Phu Quoc · Corona Resort Golf (Bai Dai) · Eschuri Vung Bau'},tip:{ko:'섬 북부·서부에 코스가 모여 있어 공항에서 차로 30~50분. 리조트 숙소라면 셔틀 포함 여부를 먼저 확인하세요.',en:'Courses are in the north and west of the island, 30–50 min from the airport. At resorts, confirm shuttle inclusion first.'}},
 'Kota Kinabalu':{region:'sea',fee:[120000,260000],courses:{ko:'수테라 하버 골프 앤 컨트리 클럽(시내 5분) · 넥서스 골프 리조트 카람부나이 · 보르네오 골프 리조트',en:'Sutera Harbour Golf & Country Club (5 min from town) · Nexus Golf Resort Karambunai · Borneo Golf Resort'},tip:{ko:'수테라 하버는 시내에서 5분 거리라 반나절 일정에 좋습니다. 보르네오 골프 리조트는 공항에서 차로 약 1시간 30분 거리입니다.',en:'Sutera Harbour is 5 min from town — good for a half-day round. Borneo Golf Resort is about 1.5 hours from the airport.'}},
 Clark:{region:'sea',fee:[100000,200000],courses:{ko:'미모사 골프 앤 컨트리 클럽(공항 15분) · 루이시타 골프 앤 컨트리 클럽 · 폰타나 골프 앤 컨트리 클럽',en:'Mimosa Golf & Country Club (15 min from airport) · Luisita Golf & Country Club · Fontana Golf & Country Club'},tip:{ko:'클락공항에서 미모사까지 차로 약 15분. 그린피·캐디피·카트비를 현장에서 따로 내는 경우가 많아 현금(페소)을 준비하세요.',en:'About 15 min by car from Clark Airport to Mimosa. Green, caddie and cart fees are often paid separately on site — bring pesos in cash.'}},
 Cebu:{region:'sea',fee:[100000,220000],courses:{ko:'막탄 아일랜드 골프 앤 컨트리 클럽 · 세부 컨트리 클럽 · 클럽 필리피노 골프',en:'Mactan Island Golf & Country Club · Cebu Country Club · Club Filipino Golf'},tip:{ko:'막탄 리조트에서 차로 15~30분. 세부시티 코스는 교통체증을 고려해 출발 시간을 넉넉히 잡으세요.',en:'15–30 min by car from Mactan resorts. For Cebu City courses, allow extra time for traffic.'}},
 Manila:{region:'sea',fee:[120000,260000],courses:{ko:'마닐라 골프 앤 컨트리 클럽 · 왁왁 골프 클럽 · 이스트리지 GC · 타가이타이 미들랜드',en:'Manila Golf & Country Club · Wack Wack Golf Club · Eastridge GC · Tagaytay Midlands'},tip:{ko:'마카티·BGC에서 차로 20~40분, 타가이타이는 1시간 30분~2시간. 회원제 코스는 게스트 동반·예약 가능 여부를 먼저 확인하세요.',en:'20–40 min from Makati/BGC; Tagaytay is 1.5–2 hours. For private clubs, confirm guest play and booking first.'}},
 'Kuala Lumpur':{region:'sea',fee:[120000,260000],courses:{ko:'TPC 쿠알라룸푸르(KLGCC) · 소자나 GC · 글렌마리 GC · 트로피카나 GC',en:'TPC Kuala Lumpur (KLGCC) · Saujana GC · Glenmarie GC · Tropicana GC'},tip:{ko:'시내에서 차로 20~40분. 그랩으로 갈 수 있고, 주말 그린피가 높으니 평일 오전을 추천합니다.',en:'20–40 min by Grab from the city. Weekend fees are higher — a weekday morning is best.'}},
 Singapore:{region:'sea',fee:[180000,380000],courses:{ko:'센토사 골프 클럽 · 마리나 베이 골프 코스 · 라구나 내셔널',en:'Sentosa Golf Club · Marina Bay Golf Course · Laguna National'},tip:{ko:'대부분의 코스가 예약제이며 비회원 그린피가 높습니다. 공공 코스(마리나 베이)는 온라인 티오프 예약을 먼저 확인하세요.',en:'Most courses are booking-only with high visitor green fees; check online tee times for public Marina Bay Golf Course first.'}},
 Bali:{region:'sea',fee:[120000,300000],courses:{ko:'발리 내셔널 골프 클럽(누사두아) · 뉴쿠타 골프(울루와뚜) · 한다라 골프 코스',en:'Bali National Golf Club (Nusa Dua) · New Kuta Golf (Uluwatu) · Handara Golf Course'},tip:{ko:'누사두아·울루와뚜 권역은 우기 정오 소나기가 잦아 이른 티오프가 좋습니다. 리조트 셔틀·픽업 포함 여부를 확인하세요.',en:'In Nusa Dua/Uluwatu, early tee times avoid afternoon rain in the wet season. Confirm resort shuttle/pickup inclusion.'}},
 'Koh Samui':{region:'sea',fee:[150000,300000],courses:{ko:'산티부리 컨트리 클럽 · 로열 사무이 GC',en:'Santiburi Country Club · Royal Samui GC'},tip:{ko:'섬 안에 코스가 적어 사전 예약이 필수입니다. 리조트에서 차로 15~40분 거리입니다.',en:'The island has few courses — book ahead. 15–40 min by car from resorts.'}},
 Fukuoka:{region:'japan',fee:[90000,180000],courses:{ko:'후쿠오카 근교 골프장(우미노나카미치·하기·시마 권역, 차로 40~60분)',en:'Courses around Fukuoka (Umi-no-Nakamichi, Hagi, Shima areas; 40–60 min by car)'},tip:{ko:'규슈 골프의 관문. 후쿠오카 시내·공항에서 차로 40~60분 거리 코스가 많고, 렌터카나 택시가 편합니다. 주중 그린피가 주말보다 저렴하며 셀프 카트·노캐디 플레이가 일반적입니다.',en:'Kyushu’s golf gateway: many courses 40–60 min by car from Fukuoka city/airport; rental car or taxi is easiest. Weekday green fees are lower and self-cart, no-caddie play is the norm.'}},
 Miyazaki:{region:'japan',fee:[90000,170000],courses:{ko:'피닉스 리조트 앤 골프 클럽(시가이아) · 아오시마 골프 클럽 · 미야자키 컨트리 클럽',en:'Phoenix Resort & Golf Club (Seagaia) · Aoshima Golf Club · Miyazaki Country Club'},tip:{ko:'미야자키공항에서 차로 20~40분. 피닉스 코스는 리조트 숙박과 함께 예약하면 편하고, 겨울에도 비교적 따뜻해 12~2월 라운드가 인기입니다. 렌터카로 이동하세요.',en:'20–40 min by car from Miyazaki Airport. Booking the Phoenix courses with a resort stay is convenient; mild winters make Dec–Feb rounds popular. Travel by rental car.'}},
 Okinawa:{region:'japan',fee:[100000,200000],courses:{ko:'오키나와 골프 리조트 · 카누차 리조트 골프 코스 · PGM 골프 리조트 오키나와(기노완) · 류큐 골프 클럽',en:'Okinawa Golf Resort · Kanucha Resort Golf Course · PGM Golf Resort Okinawa (Kinowan) · Ryukyu Golf Club'},tip:{ko:'나하 시내에서 차로 30~60분. 렌터카나 택시로 이동하고, 그린피·카트·클럽 렌탈을 각각 확인하세요. 오전 티오프 후 오후에는 해변·온천에서 휴식하기 좋습니다.',en:'30–60 min by car from Naha. Travel by rental car or taxi; check green fee, cart and club rental separately. An early tee time leaves the afternoon for beach or onsen rest.'}},
 Naha:{region:'japan',fee:[100000,200000],courses:{ko:'나하 근교 골프장(기노완·난조·중부 권역, 차로 20~50분) · 오키나와 골프 리조트',en:'Courses near Naha (Kinowan, Nanjo, central Okinawa; 20–50 min by car) · Okinawa Golf Resort'},tip:{ko:'나하공항에서 차로 20~50분. 렌터카나 택시가 편하고, 셀프 카트·노캐디 플레이와 카트 별도가 일반적입니다.',en:'20–50 min by car from Naha Airport. Rental car or taxi is easiest; self-cart, no-caddie play with a separate cart fee is common.'}},
 Tokyo:{region:'japan',fee:[120000,260000],courses:{ko:'도쿄 근교 지바·사이타마·가나가와 권역 골프장(차로 60~120분)',en:'Courses around Tokyo in Chiba/Saitama/Kanagawa (60–120 min by car)'},tip:{ko:'도쿄·치바 근교는 대중교통보다 렌터카·클럽버스·송영이 편합니다. 셀프 카트·노캐디 스루 플레이가 일반적이라 클럽·카트 렌탈 예약을 먼저 확인하고, 라운드 후 온천·료칸 휴식을 붙이면 좋습니다.',en:'Around Tokyo/Chiba, rental car, club bus or shuttle beats trains. Self-cart, no-caddie through play is common — book club and cart rental first, and add an onsen/ryokan rest after the round.'}},
 Osaka:{region:'japan',fee:[110000,240000],courses:{ko:'오사카 근교 효고·교토·나라·시가 권역 골프장(차로 60~90분)',en:'Courses around Osaka in Hyogo/Kyoto/Nara/Shiga (60–90 min by car)'},tip:{ko:'간사이 국제공항·오사카 시내에서 차로 60~90분. 셀프·캐디 선택제가 많아 예약 시 카트·클럽 렌탈과 왕복 차량을 함께 확인하고, 라운드 후 온천·료칸 일정을 고려하세요.',en:'60–90 min by car from Kansai Airport or Osaka city. Self or caddie options vary — confirm cart, rental clubs and round-trip transport when booking, and consider an onsen/ryokan after the round.'}},
 Sapporo:{region:'japan',fee:[90000,180000],courses:{ko:'삿포로 근교 이시카리·시오리 권역 골프장(차로 30~60분) · 루스쓰·니세코 리조트 코스',en:'Courses around Sapporo in Ishikari/Shiori (30–60 min by car) · Rusutsu/Niseko resort courses'},tip:{ko:'여름(6~9월)이 성수기이고 겨울은 눈으로 대부분 휴장합니다. 렌터카로 이동하고 아침 기온이 낮아 긴소매 겉옷을 챙기세요. 라운드 후 온천·료칸 숙박이 잘 어울립니다.',en:'Summer (Jun–Sep) is peak season; most courses close for snow in winter. Use a rental car, pack a light jacket for cool mornings, and pair the round with an onsen/ryokan stay.'}},
 Kyoto:{region:'japan',fee:[110000,230000],courses:{ko:'교토·시가·오사카 권역 골프장(차로 40~80분)',en:'Courses in Kyoto/Shiga/Osaka (40–80 min by car)'},tip:{ko:'교토 시내에서 차로 40~80분. 렌터카 또는 송영 버스를 예약하고, 라운드 후 온천·료칸 휴식을 함께 잡으세요.',en:'40–80 min by car from Kyoto. Book a rental car or shuttle bus, and add an onsen/ryokan rest after the round.'}},
 Kobe:{region:'japan',fee:[110000,230000],courses:{ko:'고베·효고 권역 골프장(차로 30~60분)',en:'Courses in Kobe/Hyogo (30–60 min by car)'},tip:{ko:'고베 시내·간사이공항에서 차로 30~60분. 아리마 온천·료칸과 묶으면 이동이 적은 골프 휴양이 됩니다.',en:'30–60 min by car from Kobe or Kansai Airport. Pair it with Arima Onsen or a ryokan for a low-transfer golf break.'}},
 Jeju:{region:'other',fee:[150000,300000],courses:{ko:'라온 GC · 세인트포 GC · 크라운 CC · 오라 CC',en:'Raon GC · Saint Four GC · Crown CC · Ora CC'},tip:{ko:'공항에서 차로 20~50분. 바람이 강한 날이 많아 오전 티오프와 렌터카·그린피 예약을 함께 잡으세요.',en:'20–50 min by car from the airport. It is often windy — book a morning tee time together with a rental car.'}},
 Seoul:{region:'other',fee:[150000,300000],courses:{ko:'서울 근교 경기·강원 권역 골프장(차로 40~90분)',en:'Courses around Seoul in Gyeonggi/Gangwon (40–90 min by car)'},tip:{ko:'주말 예약이 어려워 평일 오전 티오프를 권합니다. 골프장 셔틀·대리운전 포함 여부를 확인하세요.',en:'Weekends are hard to book — aim for weekday mornings. Check shuttle or driver inclusion.'}},
 Busan:{region:'other',fee:[140000,280000],courses:{ko:'부산·김해·양산 권역 골프장(차로 30~60분)',en:'Courses in Busan/Gimhae/Yangsan (30–60 min by car)'},tip:{ko:'김해공항에서 차로 30~50분 코스가 많아 마지막 날 이른 라운드도 가능합니다.',en:'Many courses are 30–50 min from Gimhae Airport — an early final-day round can work.'}},
 Taipei:{region:'other',fee:[90000,190000],courses:{ko:'타이베이 근교 신베이·타오위안 권역 골프장(차로 40~60분)',en:'Courses around Taipei in New Taipei/Taoyuan (40–60 min by car)'},tip:{ko:'주말 그린피가 높고 예약제 코스가 많아 평일 오전 티오프를 추천합니다.',en:'Weekend fees are higher and many courses require booking — weekday morning tee times are best.'}},
 'Hong Kong':{region:'other',fee:[150000,350000],courses:{ko:'홍콩 근교 골프장(커우룽·뉴테리토리, 차로 40~60분) · 선전 국경 건너 코스',en:'Courses in Hong Kong (Kowloon/New Territories, 40–60 min by car) · Shenzhen courses across the border'},tip:{ko:'공공 코스는 온라인 예약이 필수이고, 선전 코스는 중국 비자·통관 시간을 함께 고려하세요.',en:'Public courses require online booking; for Shenzhen courses, factor in China visa and border crossing time.'}},
 Guam:{region:'other',fee:[150000,300000],courses:{ko:'괌 근교 리조트 골프장(차로 15~30분)',en:'Resort courses around Guam (15–30 min by car)'},tip:{ko:'리조트 숙소라면 셔틀 포함 여부를 확인하고, 오전 티오프로 더위를 피하세요.',en:'At resorts, check shuttle inclusion; morning tee times avoid the heat.'}}
};
const JAPAN_GOLF_NAMES=['Fukuoka','Miyazaki','Okinawa','Naha','Tokyo','Osaka','Sapporo','Kyoto','Kobe','Nagoya','Hiroshima','Sendai','Nara','Kanazawa','Hakone','Yokohama'];
const SEA_GOLF_NAMES=['Bangkok','Pattaya','Chiang Mai','Phuket','Krabi','Koh Samui','Da Nang','Nha Trang','Hanoi','Ho Chi Minh','Phu Quoc','Da Lat','Kota Kinabalu','Kuala Lumpur','Singapore','Clark','Cebu','Manila','Bali','Jakarta','Manado','Labuan Bajo','Siem Reap','Vientiane','Yangon','Boracay'];
function isGolfTrip(){return hasPurpose('golf')}
function golfCity(inf){
 const name=(inf&&inf.name)||'';
 const e=GOLF_CITIES[name];
 if(e)return {region:e.region,fee:e.fee,courses:(lang==='ko'?e.courses.ko:e.courses.en)||e.courses.en,tip:(lang==='ko'?e.tip.ko:e.tip.en)||e.tip.en};
 const ko=lang==='ko';
 const nm=ko?((inf&&(inf.ko||inf.name))||name||''):(name||'');
 const jp=JAPAN_GOLF_NAMES.includes(name),sea=SEA_GOLF_NAMES.includes(name);
 if(jp)return {region:'japan',fee:[100000,220000],courses:ko?`${nm} 근교 골프장`:`${name} area golf courses`,tip:ko?`${nm} 시내·공항에서 차로 30~60분 거리 골프장을 고르고 렌터카·송영 버스를 예약하세요. 셀프 카트·노캐디 스루 플레이가 일반적이며 라운드 후 온천·료칸 휴식을 함께 잡으면 좋습니다.`:`Choose a course 30–60 min by car from ${name}; book a rental car or shuttle. Self-cart, no-caddie through play is common — pair it with an onsen/ryokan rest.`};
 if(sea)return {region:'sea',fee:[130000,320000],courses:ko?`${nm} 근교 골프장`:`${name} area golf courses`,tip:ko?`${nm} 지역은 캐디 동반이 일반적이고 그린피·캐디피·카트비가 분리 청구되는 경우가 많습니다. 이른 오전 티오프로 더위를 피하고 라운드 후 마사지·리조트 휴식을 잡으세요.`:`In ${name} a caddie usually accompanies you and green, caddie and cart fees are often split. Take an early tee time and add a post-round massage/resort rest.`};
 return {region:'other',fee:[120000,300000],courses:ko?`${nm} 근교 골프장`:`${name} area golf courses`,tip:ko?`${nm} 시내·리조트에서 차로 30~60분 거리 골프장을 고르고, 그린피·캐디피·카트비·왕복 픽업 포함 여부와 렌탈 클럽 가능 여부를 예약 전에 확인하세요.`:`Choose a course 30–60 min by car from ${name}; confirm green/caddie/cart fees, round-trip pickup and rental clubs before booking.`};
}
function golfDayIsRound(c){
 if(!isGolfTrip())return false;
 if(c.isFirst||c.isCityArrival)return false;
 if(c.isLast){const leave=c.inDep-180-airportTransferMins(c.inf)-30;return leave>=13*60+30}
 return true;
}
function golfRoundDays(A,inDep){
 const out=[];
 for(let i=0;i<A.days;i++){
  const dd=A.dayDest[i]||{di:A.dests.length-1};const di=dd.di;
  const isFirst=i===0,isLast=i===A.days-1;
  const prevDi=i>0?A.dayDest[i-1].di:di;
  const isCityArrival=!isFirst&&prevDi!==di;
  if(golfDayIsRound({isFirst,isLast,isCityArrival,inf:A.infos[di],inDep}))out.push(i);
 }
 return out;
}
function golfBudgetInfo(){
 const A=allocateDays();
 const inDep=timeMin(state.inDepTime,1380);
 const roundIdx=golfRoundDays(A,inDep);
 let gMin=0,gMax=0;const regions=[];
 roundIdx.forEach(i=>{const di=(A.dayDest[i]||{di:0}).di;const gi=golfCity(A.infos[di]);gMin+=gi.fee[0];gMax+=gi.fee[1];if(!regions.includes(gi.region))regions.push(gi.region)});
 const peopleN=Math.max(1,Number(state.people)||1);
 return {rounds:roundIdx.length,roundIdx,gMin,gMax,regions,people:peopleN,totalMin:gMin*peopleN,totalMax:gMax*peopleN};
}
function golfFeeText(gi){return money(gi.fee[0])+'~'+money(gi.fee[1])}
function golfDayPlan(i,c){
 if(!isGolfTrip())return null;
 const ko=lang==='ko';
 const e=c.e||(x=>x);
 const gi=golfCity(c.inf);
 const jp=gi.region==='japan',sea=gi.region==='sea';
 const course=e(gi.courses),tip=e(gi.tip),fee=e(golfFeeText(gi));
 const out={region:gi.region,round:false,course:course,tip:tip,feeText:fee};
 const oDep=fmtTime(c.outDep),oArr=fmtTime(c.outArr),iDep=fmtTime(c.inDep),iArr=fmtTime(c.inArr);
 const fOut=e(airlineName(state.outAir)),fIn=e(airlineName(state.inAir));
 const nAir=state.outAir?' · '+fOut:'';
 const nAirIn=state.inAir?' · '+fIn:'';
 const lbl=o=>e(o);
 if(c.isFirst){
  const exit=c.outArr+60,hotelAt=exit+airportTransferMins(c.inf);
  const checkNote=hotelAt<14*60?F('earlyCheckin'):(hotelAt>=21*60?F('lateCheckin'):(ko?'일반 체크인 시간대에 도착합니다.':'Arrival fits standard check-in hours.'));
  const late=hotelAt>=19*60;
  const gearLine=jp?(ko?'장비 점검·골프백 정리, 렌터카 수령 또는 송영 버스 예약 확인':'Gear check, golf bag prep, pick up rental car or confirm shuttle bus')
   :(ko?'장비 점검·골프백 정리 (렌탈 클럽·티오프 시간 확인)':'Gear check & golf bag prep (confirm rental clubs and tee time)');
  const restLine=jp?(ko?'온천·료칸(또는 리조트) 체크인 후 휴식·마사지':'Unwind after check-in at the onsen/ryokan (or resort)')
   :(ko?'마사지·휴식':'Massage & rest');
  out.plan=[
   [oDep,`${F('outboundFlight')}: ${lbl(c.outFromLbl)} → ${lbl(c.outToLbl)}${nAir}`],
   [oArr,`${lbl(c.outToLbl)} ${L('arrive')} · ${F('airportExit')} ${fmtTime(exit)}`],
   [fmtTime(hotelAt),`${F('hotelArrive')} · ${checkNote}`],
   [L('afternoon'),late?(ko?'늦은 도착 — 체크인·장비 점검 후 휴식·마사지':gearLine):gearLine],
   [L('evening'),`${restLine} · ${L('dinner')}: ${c.foods[0]}`]
  ];
  out.route=[`${oDep} ${lbl(c.outFromLbl)} ${L('depart')} (${fOut})`,`${oArr} ${lbl(c.outToLbl)} ${L('arrive')}`,`${fmtTime(exit)} ${F('airportExit')}`,`${e(pick(c.inf.move))}`,`${fmtTime(hotelAt)} ${F('hotelArrive')} — ${checkNote}`,gearLine,restLine,`${L('dinner')}: ${c.foods[0]}`];
  out.special=ko?(late?'첫날은 늦게 도착하므로 라운드 없이 체크인·장비 점검·마사지·휴식 위주로 잡았습니다.':'첫날은 도착 후 장비 점검과 휴식 위주로 잡고, 첫 라운드는 다음 날 오전에 배치했습니다.'):'Day 1 keeps to check-in, gear check and rest around your arrival; the first round is placed on the next morning.';
  return out;
 }
 if(c.isLast){
  const airportBy=c.inDep-180,leave=airportBy-airportTransferMins(c.inf)-30;
  out.leave=leave;
  if(golfDayIsRound({isFirst:false,isLast:true,isCityArrival:false,inf:c.inf,inDep:c.inDep})){
   out.round=true;
   const tee=jp?'06:40':'06:30';
   out.plan=[
    ['06:00',ko?'조식 · 체크아웃 준비(짐은 프런트 보관)':'Breakfast · prepare checkout (store bags at front desk)'],
    [tee,ko?`티오프 · 18홀 라운드 — ${course}`:`Tee off · 18-hole round — ${course}`],
    ['11:30',jp?(ko?'클럽하우스 샤워·점심 후 렌터카 반납':'Clubhouse shower & lunch, then return rental car'):(ko?'클럽하우스 샤워·점심':'Clubhouse shower & lunch')],
    [fmtTime(leave),`${F('leaveHotel')} (${ko?'항공 출발 3시간 전 공항 도착 기준 역산':'back-timed for airport arrival 3 hours before departure'})`],
    [fmtTime(airportBy),`${F('airportBy')} · ${lbl(c.inFromLbl)}`],
    [iDep,`${F('inboundFlight')}: ${lbl(c.inFromLbl)} → ${lbl(c.inToLbl)} · ${fIn} · ${iArr} ${L('arrive')}${c.inArr<c.inDep?' · '+F('nextDay'):''}`]
   ];
   out.route=[L('checkout'),ko?`골프장 이동 · 18홀 라운드 (${course})`:`Golf course · 18-hole round (${course})`,ko?'클럽하우스 샤워·점심':'Clubhouse shower & lunch',`${fmtTime(leave)} ${F('leaveHotel')} — ${e(pick(c.inf.move))}`,`${fmtTime(airportBy)} ${F('airportBy')} · ${lbl(c.inFromLbl)}`,`${iDep} ${F('inboundFlight')} ${lbl(c.inFromLbl)} ${L('depart')}`,`${iArr} ${lbl(c.inToLbl)} ${L('arrive')}${c.inArr<c.inDep?' · '+F('nextDay'):''}`];
   out.special=ko?`마지막 날 출발 시각(${iDep})이 늦어 오전 18홀 라운드 후 공항으로 이동합니다.`:`Departure is at ${iDep}, late enough for an 18-hole morning round before the airport.`;
  }else{
   out.plan=[
    [L('morning'),`${L('checkout')} · ${ko?'기념품·카페 쇼핑 (출발 시각이 일러 마지막 날은 라운드 없음)':'souvenirs & cafe (no round — early departure)'}`],
    [fmtTime(leave),`${F('leaveHotel')} (${ko?'항공 출발 3시간 전 공항 도착 기준 역산':'back-timed for airport arrival 3 hours before departure'})`],
    [fmtTime(airportBy),`${F('airportBy')} · ${lbl(c.inFromLbl)}`],
    [iDep,`${F('inboundFlight')}: ${lbl(c.inFromLbl)} → ${lbl(c.inToLbl)}${nAirIn} · ${iArr} ${L('arrive')}${c.inArr<c.inDep?' · '+F('nextDay'):''}`]
   ];
   out.route=[L('checkout'),ko?'기념품·카페 쇼핑':'Souvenirs & cafe',`${fmtTime(leave)} ${F('leaveHotel')} — ${e(pick(c.inf.move))}`,`${fmtTime(airportBy)} ${F('airportBy')} · ${lbl(c.inFromLbl)}`,`${iDep} ${F('inboundFlight')} ${lbl(c.inFromLbl)} ${L('depart')}`,`${iArr} ${lbl(c.inToLbl)} ${L('arrive')}${c.inArr<c.inDep?' · '+F('nextDay'):''}`];
   out.special=ko?`마지막 날 출발 시각(${iDep})이 일러 라운드는 제외하고, 공항 이동·기념품 쇼핑 중심으로 맞췄습니다.`:`With an early departure (${iDep}), the last day skips golf and focuses on airport transfer and shopping.`;
  }
  return out;
 }
 if(c.isCityArrival){
  const tr=c.transfer||transferInfo(c.inf,c.inf);
  out.plan=[
   [ko?'이동':'Transfer',`${e(tr.time)}`],
   [L('afternoon'),`${L('checkin')} · ${jp?(ko?'장비 점검·온천·료칸 휴식':'gear check, onsen/ryokan rest'):(ko?'장비 점검·골프백 정리':'gear check & golf bag prep')}`],
   [L('evening'),`${ko?'리조트 휴식·마사지 · 저녁':'Resort rest/massage · dinner'}: ${c.foods[0]}`]
  ];
  out.special=ko?'도시 이동일에는 라운드를 넣지 않고 이동·체크인·장비 점검·휴식 위주로 잡았습니다.':'Transfer day: no round — travel, check-in, gear check and rest.';
  return out;
 }
 out.round=true;
 const dinner=c.foods[1]||c.foods[0];
 if(jp){
  out.plan=[
   ['07:00',ko?'조식 후 렌터카 또는 송영 버스로 골프장 이동':'Breakfast, then rental car or shuttle bus to the course'],
   ['08:00',ko?`티오프 · 18홀 스루 플레이(노캐디·셀프 카트) — ${course}`:`Tee off · 18-hole through play (no caddie, self cart) — ${course}`],
   ['12:30',ko?'클럽하우스 점심 (일본식 정식·소바, 목욕탕 이용)':'Clubhouse lunch (Japanese set meal/soba, public bath)'],
   ['14:00',ko?'복귀 후 온천·료칸 휴식 또는 리조트 자유시간':'Back for onsen/ryokan rest or resort free time'],
   ['18:30',ko?`저녁: 료칸 가이세키 또는 ${dinner}`:`Dinner: ryokan kaiseki or ${dinner}`]
  ];
  out.route=[L('hotel'),ko?`렌터카·송영 버스로 골프장 이동 · ${course}`:`Rental car/shuttle to the course · ${course}`,ko?'18홀 스루 플레이 (노캐디·셀프 카트, 캐디는 선택)':'18-hole through play (no caddie, self cart; caddie optional)',ko?'클럽하우스 점심·목욕탕':'Clubhouse lunch & bath',ko?'온천·료칸 복귀·휴식':'Onsen/ryokan rest',`${L('dinner')}: ${dinner}`];
  out.special=ko?`일본 골프: 캐디 없이 셀프 카트로 18홀을 연속(스루 플레이)하는 경우가 많고, 클럽하우스 점심과 라운드 후 온천·료칸 휴식이 기본 문화입니다. ${tip} 그린피·카트·캐디(선택)는 별도 청구가 많습니다.`:`Japan golf: 18 continuous holes (through play) with a self cart and no caddie is the norm; a clubhouse lunch and an onsen/ryokan rest after the round are part of the ritual. ${tip} Green fee, cart and optional caddie are often billed separately.`;
 }else if(sea){
  out.plan=[
   ['06:30',ko?'조식 후 골프장 픽업·이동':'Breakfast, then golf course pickup & transfer'],
   ['07:30',ko?`티오프 · 18홀 라운드(캐디 동반) — ${course}`:`Tee off · 18-hole round (with caddie) — ${course}`],
   ['12:30',ko?'클럽하우스 점심 (그늘집 휴식)':'Clubhouse lunch & shade-hut break'],
   ['14:30',ko?'리조트 복귀 · 마사지·휴식':'Return to resort · massage & rest'],
   ['18:30',ko?`저녁: ${dinner}`:`Dinner: ${dinner}`]
  ];
  out.route=[L('hotel'),ko?`골프장 픽업·이동 · ${course}`:`Golf course pickup · ${course}`,ko?'18홀 라운드 (캐디·카트 포함 확인)':'18-hole round (confirm caddie & cart)',ko?'클럽하우스 점심·그늘집 휴식':'Clubhouse lunch & shade-hut break',ko?'리조트 복귀·마사지':'Resort return · massage',`${L('dinner')}: ${dinner}`];
  out.special=ko?`동남아 골프: 캐디 동반이 기본이고 그린피·캐디피·카트비가 분리 청구되는 경우가 많습니다. 이른 티오프로 더위를 피하고 그늘집 휴식과 라운드 후 마사지를 넣었습니다. ${tip} 캐디 팁용 소액 현금도 준비하세요.`:`Southeast Asia golf: a caddie is standard and green, caddie and cart fees are often billed separately. An early tee time beats the heat, with a shade-hut break and post-round massage built in. ${tip} Bring small cash for caddie tips.`;
 }else{
  out.plan=[
   ['07:00',ko?'조식 후 골프장 이동':'Breakfast, then transfer to the golf course'],
   ['08:00',ko?`티오프 · 18홀 라운드 — ${course}`:`Tee off · 18-hole round — ${course}`],
   ['12:30',ko?'클럽하우스 점심':'Clubhouse lunch'],
   ['14:30',ko?'리조트 복귀 · 휴식·마사지':'Return to resort · rest & massage'],
   ['18:30',ko?`저녁: ${dinner}`:`Dinner: ${dinner}`]
  ];
  out.route=[L('hotel'),ko?`골프장 이동 · ${course}`:`Golf course · ${course}`,ko?'18홀 라운드':'18-hole round',ko?'클럽하우스 점심':'Clubhouse lunch',ko?'리조트 복귀·휴식':'Return to resort · rest',`${L('dinner')}: ${dinner}`];
  out.special=ko?`오전 18홀 라운드 중심으로 짰습니다. ${tip}`:`Built around an 18-hole morning round. ${tip}`;
 }
 return out;
}
function golfRegionsFor(){
 const A=allocateDays();const rs=[];
 A.infos.forEach(inf=>{const r=golfCity(inf).region;if(!rs.includes(r))rs.push(r)});
 return rs;
}
function golfBudgetLine(gb,ko){
 if(!gb||!gb.rounds)return ko?'⛳ 골프 예산: 선택한 일정에는 18홀 라운드가 들어가지 않았습니다(첫날 도착·마지막 날 이른 출발·도시 이동일 제외).':'⛳ Golf budget: no 18-hole round is scheduled on this itinerary (arrival day, early departure, or transfer day).';
 const n=gb.rounds,p=gb.people;
 let extra='';
 if(gb.regions.includes('japan'))extra+=ko?' · 일본은 그린피 외 셀프 카트 이용료·캐디(선택)·클럽하우스 식사가 별도일 수 있습니다.':' · In Japan, cart fee, optional caddie and clubhouse meals may be extra.';
 if(gb.regions.includes('sea'))extra+=ko?' · 동남아는 그린피·캐디피·카트비 분리 청구와 캐디 팁을 확인하세요.':' · In Southeast Asia, green, caddie and cart fees are often split — check caddie tips too.';
 return ko?`⛳ 골프 예산: 라운드 ${n}회 · 1인 그린피·캐디·카트 참고 ${money(gb.gMin)}~${money(gb.gMax)} · ${p}명 합계 ${money(gb.totalMin)}~${money(gb.totalMax)} (항공·숙소·식비 별도)${extra}`
  :`⛳ Golf budget: ${n} round${n>1?'s':''} · green fee/caddie/cart reference ${money(gb.gMin)}–${money(gb.gMax)} per person · total for ${p}: ${money(gb.totalMin)}–${money(gb.totalMax)} (excl. flights, hotels, meals)${extra}`;
}
function golfPrepHtml(){
 const ko=lang==='ko';
 const rs=golfRegionsFor();
 const jp=rs.includes('japan'),sea=rs.includes('sea');
 const li=arr=>arr.map(x=>`<li>${esc(x)}</li>`).join('');
 let h=`<div class="overview"><h3>⛳ ${ko?'골프 준비물·골프백 항공 수하물 체크':'Golf gear & golf bag baggage check'}</h3>`;
 if(jp){
  h+=`<h4>♨ ${ko?'일본 골프 특화 안내':'Japan golf notes'}</h4><ul class="route-list">${li(ko?[
   '일본은 캐디 없이 셀프 카트로 18홀을 연속(스루 플레이)하는 경우가 일반적입니다. 캐디는 선택 사항이며 별도 요금인 경우가 많습니다.',
   '라운드 후 온천·료칸 숙박을 붙이면 이동 없는 휴양 골프 여행이 됩니다. 료칸은 체크인 시간과 저녁 가이세키 식사 시간을 미리 확인하세요.',
   '골프장은 대중교통으로 가기 어려워 렌터카 또는 호텔·리조트 송영 버스가 기본입니다. 렌터카 이용 시 국제운전면허증을 지참하세요.',
   '클럽하우스 점심은 일본 골프 문화의 일부입니다. 라운드 전 미리 주문하고, 라운드 후 목욕탕을 이용하세요.',
   '티오프 시간은 엄수하고 20~30분 전 도착이 안전합니다. 코스에서는 통화를 삼가세요.'
  ]:[
   'Japan golf is mostly self-cart, no-caddie 18-hole through play; a caddie is optional and usually costs extra.',
   'Pair the round with an onsen and ryokan stay — check check-in time and the kaiseki dinner time in advance.',
   'Courses are hard to reach by public transport: rent a car (bring an International Driving Permit) or use the hotel/resort shuttle bus.',
   'A clubhouse lunch is part of Japanese golf culture — order before the round, then use the bath after it.',
   'Arrive 20–30 min before your tee time and keep phone calls off the course.'
  ])}</ul>`;
 }
 if(sea){
  h+=`<h4>🌴 ${ko?'동남아 골프 특화 안내':'Southeast Asia golf notes'}</h4><ul class="route-list">${li(ko?[
   '캐디 동반이 기본이며 그린피·캐디피·카트비가 분리 청구되는 경우가 많습니다. 예약 시 포함 항목을 확인하세요.',
   '이른 오전 티오프로 더위와 오후 소나기를 피하고, 그늘집에서 물·수건을 챙기세요.',
   '라운드 후 마사지·스파와 리조트 휴식을 일정에 넣고, 공항↔골프장 픽업 차량을 미리 예약하세요.',
   '캐디 팁·음료 등 소액 현금을 준비하고, 클럽 렌탈 가능 여부와 골프화 규정을 확인하세요.'
  ]:[
   'A caddie is standard and green, caddie and cart fees are often split — confirm inclusions when booking.',
   'Take an early tee time to avoid heat and afternoon showers; carry water and a towel from the shade hut.',
   'Add a post-round massage/spa and resort rest, and pre-book airport↔course pickup.',
   'Bring small cash for caddie tips and drinks; check rental clubs and shoe rules.'
  ])}</ul>`;
 }
 if(!jp&&!sea){
  h+=`<ul class="route-list">${li(ko?['이른 오전 티오프로 하루 일정을 비우고, 라운드 후 휴식·마사지 시간을 확보했습니다.','그린피·카트·클럽 렌탈·왕복 이동 포함 여부를 예약 전에 확인하세요.']:['Keep the morning for the 18-hole round and the afternoon for rest/massage.','Confirm green fee, cart, club rental and round-trip transport inclusions before booking.'])}</ul>`;
 }
 h+=`<h4>✈ ${ko?'골프백 항공사 수하물 체크 팁':'Golf bag airline baggage tips'}</h4><ul class="route-list">${li(ko?[
  '국제선 골프백 무게·개수는 항공사와 운임에 따라 다릅니다. 예약 전에 수탁 수하물 한도와 골프백 요금을 확인하세요(일반적으로 국제선 15~23kg 이내 1개).',
  '제주항공·진에어·티웨이·에어부산 등 저비용 항공사는 골프백을 유상 수하물로 사전 결제하면 공항 현장 결제보다 저렴합니다.',
  '클럽은 항공용 하드·소프트 커버에 넣고 드라이버 헤드 커버·클럽 보호대를 챙기세요. 출발 전 집에서 클럽·케이스 포함 무게를 재어 두세요.',
  '수하물 표는 골프백 손잡이에 단단히 붙이고, 수령 후 클럽 개수와 파손 여부를 공항에서 바로 확인하세요.'
 ]:[
  'Golf bag weight and allowance vary by airline and fare. Check checked-bag limits and golf bag fees before booking (commonly 1 bag up to 15–23 kg on international flights).',
  'Low-cost carriers such as Jeju Air, Jin Air, T’way and Air Busan charge for golf bags — prepay online, which is cheaper than paying at the airport.',
  'Use a hard or soft flight cover, plus a driver head cover and club guards. Weigh the bag with clubs and case at home before departure.',
  'Attach the baggage tag firmly to the golf bag handle and check club count and damage at the airport right after pickup.'
 ])}</ul>`;
 h+=`<h4>🎒 ${ko?'골프 준비물 체크리스트':'Golf packing checklist'}</h4><ul class="route-list">${li(ko?[
  '골프백 + 항공용 커버, 클럽(렌탈 가능 여부 사전 확인)',
  '골프화(스파이크 규정 확인)·장갑 2~3켤레·모자·선글라스·선크림',
  '우의·여분 양말·수건, 볼·티·마커',
  jp?'긴소매 겉옷(이른 아침·환절기 대비), 온천·목욕탕용 수건·세면도구, 렌터카 이용 시 국제운전면허증':'얇은 긴소매·방수팩·모기 기피제, 소액 현금(캐디 팁)'
 ]:[
  'Golf bag + flight cover, clubs (confirm rental availability in advance)',
  'Golf shoes (check spike rules), 2–3 gloves, cap, sunglasses, sunscreen',
  'Rain jacket, spare socks, towel, balls, tees, markers',
  jp?'Light jacket for cool mornings, towel/toiletries for the onsen/bath, International Driving Permit for a rental car':'Light long sleeves, waterproof pouch, mosquito repellent, small cash for caddie tips'
 ])}</ul>`;
 if(ko)h+=`<p class="small muted">방수팩·멀티 어댑터·압축 파우치 등 여행 준비물 링크는 아래 🧳 여행 준비물 항목에서 확인하세요.</p>`;
 h+=`</div>`;
 return h;
}
function purposeGuideLines(inf,foods,spots,ctx){
 const ko=lang==='ko',out=[];
 if(hasPurpose('golf'))out.push(ko?'골프: 오전 18홀 라운드(이동·티오프·클럽하우스 점심) 후 오후는 휴식·마사지, 저녁은 로컬 맛집으로 여유 있게 짰습니다. 첫날은 도착 시간에 맞춘 체크인·장비 점검, 마지막 날은 출발 시각이 이르면 라운드 없이 공항 이동·쇼핑으로 맞췄습니다.':'Golf: an 18-hole morning round (transfer, tee time, clubhouse lunch), afternoon rest/massage and a local dinner. Day 1 is check-in and gear check around your arrival; the last day drops golf for airport transfer and shopping when departure is early.');
 if(hasPurpose('healing'))out.push(ko?'힐링: 오전 일정을 늦게 시작하고 오후에 숙소·카페 휴식 또는 마사지 시간을 비워 두었습니다.':'Healing: later starts, with afternoon hotel/cafe rest or massage time protected.');
 if(hasPurpose('relaxation'))out.push(ko?'휴양: 명소를 몰아넣지 않고 숙소 시설과 전망 좋은 카페에서 쉬는 시간을 확보했습니다.':'Relaxation: fewer packed sights, more time for hotel facilities and scenic cafes.');
 if(hasPurpose('food'))out.push(ko?`미식: 아침 현지식, 점심 ${foods[0]}, 오후 카페·간식, 저녁 ${foods[1]||foods[0]}까지 맛집 비중을 높였습니다.`:`Food: local breakfast, lunch (${foods[0]}), cafe/snack break and dinner (${foods[1]||foods[0]}) are weighted heavily.`);
 if(hasPurpose('activity'))out.push(ko?`액티비티: ${spots[0]} 중심 체험·투어를 넣고, 날씨와 예약 마감 시간을 전날 확인하도록 했습니다.`:`Activities: an experience/tour around ${spots[0]} is included; check weather and booking cutoffs the day before.`);
 if(hasPurpose('sightseeing'))out.push(ko?`관광: 핵심 명소 ${spots.join(' · ')}를 권역별로 묶어 이동을 줄였습니다.`:`Sightseeing: highlights ${spots.join(' · ')} are grouped by area to reduce transfers.`);
 if(hasPurpose('shopping'))out.push(ko?'쇼핑: 시장·쇼핑 거리와 기념품 구매 시간을 저녁 전에 배치했습니다.':'Shopping: markets, shopping streets and souvenir time are placed before evening.');
 if(hasPurpose('nature'))out.push(ko?'자연·풍경: 일출·일몰 전망과 공원·강변·해변 산책 시간을 우선했습니다.':'Nature: sunrise/sunset viewpoints and park, riverside or beach walks are prioritized.');
 if(hasPurpose('parents'))out.push(ko?'효도: 계단과 긴 도보를 줄이고, 엘리베이터 숙소·차량 이동·이른 저녁을 기준으로 잡았습니다.':'Parents: fewer stairs and long walks, elevator hotels, car transfers and earlier dinners.');
 if(hasPurpose('family'))out.push(ko?'가족: 아이·어른 모두 쉬기 쉬운 숙소 권역과 중간 휴식, 이른 저녁을 반영했습니다.':'Family: a convenient hotel area, mid-day breaks and earlier dinners for all ages.');
 if(hasPurpose('business'))out.push(ko?'비즈니스: 공항·업무 지구 접근성, 빠른 Wi-Fi, 조용한 객실과 늦은 체크아웃 가능 여부를 우선 확인하세요.':'Business: prioritize airport/business-district access, fast Wi-Fi, quiet rooms and late checkout.');
 if(ctx&&ctx.special)out.push(ctx.special);
 if(!out.length)out.push(ko?'기본 관광 중심으로 핵심 명소와 현지 음식을 균형 있게 배치했습니다.':'A balanced standard plan of highlights and local food.');
 return out;
}
function dateAdd(dateStr,days){
 const s=String(dateStr||''); if(!s)return '';
 const d=new Date(s+'T12:00:00'); if(isNaN(d.getTime()))return '';
 d.setDate(d.getDate()+Number(days||0)); return d.toISOString().slice(0,10);
}
function autoAllocate(dests,days){
 const infos=dests.map(cityInfo);
 const names=infos.map(inf=>inf.name);
 const isVietnamRoute=names.join('>')==='Hanoi>Ninh Binh>Ha Long Bay';
 let dayDest=[];
 if(isVietnamRoute&&days>=4){
  const seq=[0,1,2];while(seq.length<days)seq.push(0);
  const counts={};seq.forEach(di=>counts[di]=(counts[di]||0)+1);
  const seen={};dayDest=seq.map(di=>{const dayInCity=seen[di]||0;seen[di]=dayInCity+1;return{di,dayInCity,cityDays:counts[di]}});
 }else{
  const seg=dests.map(()=>1);let extra=days-dests.length;
  if(extra>0){let i=0;while(extra>0){seg[i%dests.length]++;extra--;i++}}
  else if(extra<0){seg.fill(0);for(let i=0;i<days;i++)seg[i]=1}
  seg.forEach((n,di)=>{for(let j=0;j<n;j++)dayDest.push({di,dayInCity:j,cityDays:n})});
 }
 return {isVietnamRoute,dayDest};
}
function allocateDays(){
 const dests=(state.dests||[]).filter(Boolean);
 const days=(Number(state.nights)||0)+1;
 const infos=dests.map(cityInfo);
 const names=infos.map(inf=>inf.name);
 const isVietnamRoute=names.join('>')==='Hanoi>Ninh Binh>Ha Long Bay';
 let dayDest=[];
 if(hasExplicitNights()&&dests.length){
  const rn=resolveDestNights();
  const nights=state.dests.map((d,i)=>d?rn[i]:null).filter(v=>v!==null);
  nights.forEach((n,di)=>{const cityDays=di===nights.length-1?n+1:n;for(let j=0;j<cityDays;j++)dayDest.push({di,dayInCity:j,cityDays})});
  if(dayDest.length!==days)dayDest=[];
 }
 if(!dayDest.length){const auto=autoAllocate(dests,days);dayDest=auto.dayDest}
 return {dests,days,infos,names,isVietnamRoute,dayDest};
}
function staySegments(){
 if(state.nights===''||state.nights==null||!state.date)return [];
 const A=allocateDays();
 if(!A.dests.length)return [];
 const out=[];
 for(let i=0;i<A.days-1;i++){
  const dd=A.dayDest[i]; if(!dd)continue; const di=dd.di;
  const last=out[out.length-1];
  if(last&&last.di===di){last.checkout=dateAdd(state.date,i+1);last.nights++}
  else out.push({di,city:A.dests[di],checkin:dateAdd(state.date,i),checkout:dateAdd(state.date,i+1),nights:1});
 }
 return out;
}
function cityLabel(name){return lang==='ko'?displayCity(name):(cityInfo(name).name||String(name||''))}
function tripSummaryOf(s){
 const hasN=s.nights!==''&&s.nights!=null;
 const hasP=s.people!==''&&s.people!=null;
 const n=Number(s.nights)||0;
 if(lang==='ko'){
  const a=hasN?`${n}박 / ${n+1}일`:'';
  const b=hasP?`${s.people}명`:'';
  return [a,b].filter(Boolean).join(' · ');
 }
 const a=hasN?`${n} ${t('nights')}`:'';
 const b=hasP?`${s.people} ${t('people')}`:'';
 return [a,b].filter(Boolean).join(' · ');
}
function tripSummary(){return tripSummaryOf(state)}
function missingFields(){
 normalizeState();
 const m=[];
 if(!state.from||!effectiveCode(state.fromAirport,state.fromAirportCustom,''))m.push(F('needFrom'));
 if(!(state.dests||[]).filter(Boolean).length)m.push(F('needDest'));
 if(!state.date)m.push(F('needDate'));
 if(state.nights===''||state.nights==null||isNaN(Number(state.nights)))m.push(F('needNights'));
 if(state.people===''||state.people==null||isNaN(Number(state.people)))m.push(F('needPeople'));
 return m;
}
// ── Country travel guide: country-level travel features shown at the top of the itinerary ──
const COUNTRY_OF_CITY={"Seoul":"KR","Busan":"KR","Jeju":"KR","Tokyo":"JP","Osaka":"JP","Fukuoka":"JP","Okinawa":"JP","Sapporo":"JP","Miyazaki":"JP","Kyoto":"JP","Kobe":"JP","Naha":"JP","Taipei":"TW","Hong Kong":"HK","Shanghai":"CN","Beijing":"CN","Guangzhou":"CN","Shenzhen":"CN","Chengdu":"CN","Xi'an":"CN","Qingdao":"CN","Dalian":"CN","Hangzhou":"CN","Xiamen":"CN","Chongqing":"CN","Bangkok":"TH","Koh Samui":"TH","Khao Lak":"TH","Pattaya":"TH","Chiang Mai":"TH","Phuket":"TH","Krabi":"TH","Da Nang":"VN","Hanoi":"VN","Ninh Binh":"VN","Ha Long Bay":"VN","Ho Chi Minh":"VN","Nha Trang":"VN","Phu Quoc":"VN","Da Lat":"VN","Manila":"PH","Cebu":"PH","Clark":"PH","Boracay":"PH","Davao":"PH","Kuala Lumpur":"MY","Kota Kinabalu":"MY","Singapore":"SG","Jakarta":"ID","Bali":"ID","Manado":"ID","Labuan Bajo":"ID","Denpasar":"ID","Delhi":"IN","Dubai":"AE","Istanbul":"TR","Paris":"FR","London":"GB","Rome":"IT","Barcelona":"ES","New York":"US","Los Angeles":"US","San Francisco":"US","Seattle":"US","Chicago":"US","Honolulu":"US","Sydney":"AU"};
const COUNTRY_GUIDE_LANGS=['ko','en','ja','zh-CN','zh-TW'];
const COUNTRY_GUIDE_TITLES={ko:'{n} 여행 전 꼭 알면 좋은 특징',en:'{n} — What to know before you go',ja:'{n} 旅行前に知っておきたい特徴','zh-CN':'{n} 行前必知旅行特点','zh-TW':'{n} 行前必知旅遊特點'};
const COUNTRY_GUIDES={"KR":{"flag":"🇰🇷","name":{"ko":"한국","en":"South Korea","ja":"韓国","zh-CN":"韩国","zh-TW":"韓國"},"sec":{"ko":[["📱","필수 앱·교통",["구글맵 대신 **네이버지도·카카오맵**을 쓰세요. 길 찾기·대중교통·영업시간 안내가 훨씬 정확합니다.","**티머니(T-money) 교통카드** 하나로 지하철·버스를 타고 편의점에서도 결제하세요. 서울 장기 체류는 **기후동행카드**, 외국인은 충전·결제·교통이 하나로 되는 **WOWPASS**가 편합니다.","도시 간 이동은 **KTX**(고속열차), 인천공항↔서울역은 **공항철도(AREX)** 직통 43분이 가장 빠릅니다."]],["💳","결제·식사·팁 문화",["카드·간편결제(삼성페이·애플페이·카카오페이)가 노점까지 거의 다 됩니다. 예비로 소액 현금만 있으면 됩니다.","**팁 문화가 없습니다.** 계산서에 별도 봉사료가 붙지 않습니다.","식당 **반찬은 무료 리필**, 물은 셀프인 곳이 많고 수돗물도 마실 수 있습니다. 카페·식당의 생수는 유료입니다."]],["🏙","대표 도시·관광지 특징",["**서울** — 경복궁·북촌 고궁, 명동·강남 쇼핑, 한강·남산 야경","**부산** — 해운대·광안리 해변, 자갈치시장·야시장","**제주** — 성산일출봉·한라산 자연, 렌터카 여행","**경주** — 불국사·첨성대 등 천년 신라 역사 · **순천** — 국가정원·순천만 생태습지"]],["⚠️","여행 전 알아둘 점",["**K-ETA·비자** 요건은 국가·시기마다 달라지니 출발 전 공식 사이트에서 확인하세요.","지하철 막차는 23~24시 무렵, 이후에는 심야버스나 택시를 이용하세요. 긴급전화 112(경찰)·119(소방·구급).","식당 실내·길거리 흡연은 금지(지정 흡연 부스 이용), 지하철 노약자석·임산부석은 비워 둡니다."]]],"en":[["📱","Apps & transport",["Use **Naver Map or KakaoMap** instead of Google Maps — directions, transit and opening hours are far more accurate.","Tap a **T-money** card on subways and buses (and pay at convenience stores). Long stays in Seoul can use the **Climate Card**; visitors like **WOWPASS** for one-card payment and transit.","Between cities, ride the **KTX** high-speed train. From Incheon Airport to Seoul Station, the **AREX express** takes about 43 minutes."]],["💳","Payment, dining & tipping",["Cards and mobile pay (Samsung Pay, Apple Pay, KakaoPay) work almost everywhere, even small stalls — carry only a little cash as backup.","**No tipping culture**; no service charge is added to your bill.","**Free refills on side dishes (banchan)**; water is often self-serve and tap water is drinkable. Bottled water at cafes and restaurants is paid."]],["🏙","Cities & highlights",["**Seoul** — Gyeongbokgung & Bukchon palaces, Myeongdong/Gangnam shopping, Hangang & Namsan night views","**Busan** — Haeundae & Gwangalli beaches, Jagalchi Market & night stalls","**Jeju** — Seongsan Ilchulbong, Hallasan nature — best by rental car","**Gyeongju** — Silla-era history (Bulguksa, Cheomseongdae) · **Suncheon** — National Garden & Suncheonman wetland"]],["⚠️","Before you go",["Check your **visa / K-ETA** status on the official site before flying — rules differ by nationality and change over time.","Last subways run around 23:00–24:00 — after that take a night bus or taxi. Emergency: 112 police, 119 fire/ambulance.","No smoking indoors or on the street (use marked booths); leave priority seats for elderly and pregnant passengers."]]],"ja":[["📱","必須アプリ・交通",["Googleマップより**NAVERマップ・KakaoMap**がおすすめ。道案内・公共交通・営業時間の情報が正確です。","**T-money（ティーマネー）**カードで地下鉄・バスに乗り、コンビニでも支払えます。ソウル長期滞在は**気候同行カード**、旅行者なら決済と交通が1枚で済む**WOWPASS**が便利。","都市間移動は**KTX**（高速鉄道）、仁川空港↔ソウル駅は**空港鉄道（AREX）急行**で約43分。"]],["💳","支払い・食事・チップ",["カードやスマホ決済（Samsung Pay・Apple Pay・KakaoPay）は屋台でもほぼ使えます。現金は少額の予備だけ。","**チップ文化はありません。** サービス料が別に付くこともありません。","食堂の**おかず（パンチャン）はおかわり無料**、水はセルフの店が多く水道水も飲めます。カフェ・食堂のペットボトルは有料。"]],["🏙","主な都市・観光地",["**ソウル** — 景福宮・北村の宮殿、明洞・江南のショッピング、漢江・南山の夜景","**プサン** — ヘウンデ・クァンアリのビーチ、チャガルチ市場と夜市","**チェジュ** — 城山日出峰・漢拏山の自然、レンタカー旅行","**キョンジュ** — 仏国寺など新羅千年の歴史 ／ **スンチョン** — 国家庭園・順天湾の干潟"]],["⚠️","旅行前の注意",["**K-ETA・ビザ**の要否は国籍・時期で変わるので、出発前に公式サイトで確認を。","地下鉄の終電は23〜24時ごろ。それ以降は夜間バスかタクシーを。緊急は112（警察）・119（消防・救急）。","屋内・路上喫煙は禁止（指定ブースのみ）。優先席はお年寄り・妊婦さんに譲りましょう。"]]],"zh-CN":[["📱","必备应用·交通",["别用谷歌地图，请用**Naver地图或KakaoMap**，路线、公交和营业时间信息准确得多。","一张**T-money交通卡**可乘地铁、公交，也能在便利店消费。首尔长住可用**气候同行卡**，游客用集支付与交通于一体的**WOWPASS**更方便。","城际出行选**KTX**高速列车；仁川机场↔首尔站乘**机场铁路AREX直达**约43分钟。"]],["💳","支付·用餐·小费",["信用卡和手机支付（Samsung Pay、Apple Pay、KakaoPay）连街边摊也几乎都能用，备少量现金即可。","**没有小费文化**，账单通常不加服务费。","餐厅**小菜免费续**，许多店水是自助，自来水可直接饮用；咖啡店、餐厅的瓶装水要收费。"]],["🏙","代表城市·景点",["**首尔** — 景福宫·北村古宫，明洞·江南购物，汉江·南山夜景","**釜山** — 海云台·广安里海滩，札嘎其市场与夜市","**济州** — 城山日出峰·汉拿山自然，适合租车游","**庆州** — 佛国寺等千年新罗历史 · **顺天** — 国家庭园·顺天湾生态湿地"]],["⚠️","出行须知",["出发前请在官方渠道确认**签证/K-ETA电子旅行许可**（要求因国籍和时期而异）。","地铁末班车约23~24点，之后搭夜班公交或出租车。紧急电话112（警察）、119（消防急救）。","室内及街道禁烟（仅限指定吸烟区）；给老人、孕妇让出优先座。"]]],"zh-TW":[["📱","必備App·交通",["別用Google地圖，請用**Naver地圖或KakaoMap**，路線、大眾運輸與營業時間資訊準確得多。","一張**T-money交通卡**可搭地鐵、公車，也能在便利商店消費。首爾長住可用**氣候同行卡**，旅客用結合支付與交通的**WOWPASS**更方便。","城際移動搭**KTX**高速列車；仁川機場↔首爾站搭**機場鐵路AREX直達**約43分鐘。"]],["💳","支付·用餐·小費",["信用卡與行動支付（Samsung Pay、Apple Pay、KakaoPay）連路邊攤幾乎都能用，備少量現金即可。","**沒有小費文化**，帳單通常不會另加服務費。","餐廳**小菜免費續**，許多店的水是自助，自來水可生飲；咖啡店、餐廳的瓶裝水要付費。"]],["🏙","代表城市·景點",["**首爾** — 景福宮·北村古宮，明洞·江南購物，漢江·南山夜景","**釜山** — 海雲台·廣安里海灘，札嘎其市場與夜市","**濟州** — 城山日出峰·漢拏山自然，適合租車遊","**慶州** — 佛國寺等千年新羅歷史 · **順天** — 國家庭園·順天灣生態濕地"]],["⚠️","行前須知",["出發前請在官方管道確認**簽證/K-ETA電子旅行許可**（要求因國籍和時期而異）。","地鐵末班車約23~24點，之後搭夜班公車或計程車。緊急電話112（警察）、119（消防急救）。","室內及街道禁菸（僅限指定吸菸區）；優先座請讓給長者、孕婦。"]]]}},"JP":{"flag":"🇯🇵","name":{"ko":"일본","en":"Japan","ja":"日本","zh-CN":"日本","zh-TW":"日本"},"sec":{"ko":[["📱","교통·필수 앱",["시내 이동은 지하철·전철 중심이라 **구글맵** 동선 안내가 정확합니다. JR·지하철·버스·편의점에서 쓰는 **IC 교통카드(Suica·ICOCA·PASMO)**를 준비하세요.","도시 간은 신칸센·JR 특급, 나리타공항은 스카이라이너·N'EX, 하네다공항은 모노레일·게이큐선이 빠릅니다."]],["💳","결제·팁 문화",["카드·IC결제·QR페이가 늘었지만 노포·시장·작은 식당은 **현금(엔화)**도 필요합니다.","**팁 문화 없음** — 봉사료는 계산서에 포함. 라멘·규동은 입구 식권기 선결제가 흔하고, 물·녹차는 무료입니다."]],["🏙","대표 도시·관광지",["**도쿄** — 아사쿠사 전통, 시부야·신주쿠, 긴자 쇼핑","**오사카** — 도톤보리 먹거리, 교토·나라 당일치기","**후쿠오카** — 공항에서 10분, 야타이 포장마차","**오키나와·삿포로·미야자키** — 해변·자연·겨울 스키, 골프 여행"]],["⚠️","여행 전 주의사항",["쓰레기통이 드물어 **쓰레기는 되가져가기**가 기본, 전철 안 통화는 자제합니다.","사찰·료칸·일부 식당은 신발을 벗고, 식당은 정기휴일·라스트오더(21~22시)를 확인하세요.","골프장은 셀프 카트·노캐디가 일반적이고 캐디팁은 없습니다."]]],"en":[["📱","Transport & apps",["Subways and trains run the cities, and **Google Maps** gives accurate routes. Get an **IC transit card (Suica/ICOCA/PASMO)** for JR, subway, buses and convenience stores.","Between cities use the Shinkansen or JR limited express; Narita→Skyliner/N'EX, Haneda→monorail/Keikyu Line."]],["💳","Payment & tipping",["Cards, IC and QR pay are spreading, but old shops, markets and small eateries still take **cash (yen)**.","**No tipping** — service is included in the bill. Ramen and gyudon shops often use ticket machines at the entrance; water and tea are free."]],["🏙","Cities & highlights",["**Tokyo** — Asakusa tradition, Shibuya/Shinjuku, Ginza shopping","**Osaka** — Dotonbori food, Kyoto & Nara day trips","**Fukuoka** — 10 min from the airport, yatai stalls","**Okinawa, Sapporo, Miyazaki** — beaches, nature, ski and golf trips"]],["⚠️","Before you go",["Trash bins are rare — **carry your trash home** and keep phone calls quiet on trains.","Remove shoes at temples, ryokan and some restaurants; check closing days and last orders (21–22:00).","Golf is usually self-cart, no caddie, and no caddie tip."]]],"ja":[["📱","交通・アプリ",["市内は鉄道・地下鉄中心で、**Googleマップ**のルート案内が正確です。JR・地下鉄・バス・コンビニで使える**IC乗車カード（Suica・ICOCA・PASMO）**を用意しましょう。","都市間は新幹線・JR特急。成田はスカイライナー・N'EX、羽田はモノレール・京急線が便利です。"]],["💳","支払い・チップ",["カード・IC・QR決済が増えましたが、老舗・市場・小さな食堂では**現金（円）**も必要です。","**チップ文化なし**（サービス料は会計に込み）。ラーメン・牛丼は入口の食券機で先払いが多く、水・お茶は無料です。"]],["🏙","主な都市・観光地",["**東京** — 浅草の伝統、渋谷・新宿、銀座の買い物","**大阪** — 道頓堀の食べ歩き、京都・奈良への日帰り","**福岡** — 空港から10分、屋台","**沖縄・札幌・宮崎** — ビーチ・自然・スキー、ゴルフ旅行"]],["⚠️","旅行前の注意",["ゴミ箱が少ないので**ゴミは持ち帰り**、電車内の通話は控えめに。","寺院・旅館・一部の飲食店では靴を脱ぎ、定休日とラストオーダー（21〜22時）を確認。","ゴルフ場はセルフカート・キャディなしが一般的で、キャディチップはありません。"]]],"zh-CN":[["📱","交通·应用",["市内以地铁和电车为主，**谷歌地图**路线准确。准备一张可在JR、地铁、公交和便利店使用的**IC交通卡（Suica/ICOCA/PASMO）**。","城际乘新干线或JR特急；成田机场选Skyliner/N'EX，羽田机场选单轨/京急线。"]],["💳","支付·小费",["信用卡、IC卡、二维码支付普及，但老店、市场和小餐馆仍需**现金（日元）**。","**没有小费文化**，服务费已含在账单里。拉面、牛肉饭多在门口售票机先付款，水和茶免费。"]],["🏙","代表城市·景点",["**东京** — 浅草传统、涩谷·新宿、银座购物","**大阪** — 道顿堀美食、京都·奈良一日游","**福冈** — 距机场10分钟、屋台","**冲绳·札幌·宫崎** — 海滩、自然、滑雪与高尔夫"]],["⚠️","出行须知",["垃圾桶少，**垃圾请带回**；电车内请勿大声通话。","寺院、旅馆和部分餐厅需脱鞋，留意定休日和最后点单时间（21~22点）。","高尔夫多为自助球车、无球童，也没有球童小费。"]]],"zh-TW":[["📱","交通·App",["市內以地鐵和電車為主，**Google地圖**路線準確。準備一張可在JR、地鐵、公車與便利商店使用的**IC交通卡（Suica/ICOCA/PASMO）**。","城際搭新幹線或JR特急；成田機場選Skyliner/N'EX，羽田機場選單軌/京急線。"]],["💳","支付·小費",["信用卡、IC卡、QR支付普及，但老店、市場和小餐館仍需**現金（日圓）**。","**沒有小費文化**，服務費已含在帳單。拉麵、牛丼多在門口食券機先付款，水和茶免費。"]],["🏙","代表城市·景點",["**東京** — 淺草傳統、澀谷·新宿、銀座購物","**大阪** — 道頓堀美食、京都·奈良一日遊","**福岡** — 距機場10分鐘、屋台","**沖繩·札幌·宮崎** — 海灘、自然、滑雪與高爾夫"]],["⚠️","行前須知",["垃圾桶少，**垃圾請帶回**；電車內請勿大聲通話。","寺院、旅館和部分餐廳需脫鞋，留意公休日與最後點餐時間（21~22點）。","高爾夫多為自助球車、無球童，也沒有球童小費。"]]]}},"VN":{"flag":"🇻🇳","name":{"ko":"베트남","en":"Vietnam","ja":"ベトナム","zh-CN":"越南","zh-TW":"越南"},"sec":{"ko":[["📱","교통·필수 앱",["택시보다 **그랩(Grab)**이 안전하고 요금이 미리 나옵니다. 하노이·호찌민은 오토바이가 많아 **횡단보도에서 일정한 속도로 천천히** 건너세요.","도시 간은 국내선·리무진 버스, 하노이→닌빈·하롱베이는 리무진/전용차로 1.5~3시간입니다."]],["💳","결제·팁 문화",["카드 가능 매장이 늘었지만 노점·시장·택시는 **현금(동, VND)**이 기본입니다.","팁은 관례이지 의무가 아닙니다 — 마사지·가이드·기사에게 5만~10만동 정도 참고. 길거리 음식은 손님이 많은 바쁜 집을 고르세요."]],["🏙","대표 도시·관광지",["**하노이** — 구시가지·호안끼엠·기찻길 카페","**다낭** — 미케 해변, 호이안 올드타운, 바나힐","**호찌민** — 프랑스풍 건축·메콩델타","**하롱베이·닌빈** — 크루즈 1박, 짱안 보트·항무아 전망 · **푸꾸옥·나트랑** — 휴양·골프"]],["⚠️","여행 전 주의사항",["더위와 갑작스러운 스콜이 있으니 **우산·생수**를 챙기고, 우기(대략 5~10월)에는 야외 일정을 유연하게.","오토바이 소매치기(핸드폰·가방) 주의 — 가방은 몸 앞쪽으로.","비자·무비자 체류 기간은 국가별로 다르니 출발 전 확인하세요."]]],"en":[["📱","Transport & apps",["**Grab** is safer than street taxis and shows the fare upfront. Hanoi and Ho Chi Minh are full of motorbikes — **cross the street slowly at a steady pace**.","Between cities use domestic flights or limousine buses; Hanoi→Ninh Binh/Ha Long is 1.5–3 hours by limousine or private car."]],["💳","Payment & tipping",["Cards are spreading, but stalls, markets and taxis still run on **cash (VND)**.","Tipping is customary, not required — around 50,000–100,000 VND for massages, guides and drivers. Choose busy street-food stalls with lots of customers."]],["🏙","Cities & highlights",["**Hanoi** — Old Quarter, Hoan Kiem Lake, Train Street cafes","**Da Nang** — My Khe Beach, Hoi An Old Town, Ba Na Hills","**Ho Chi Minh** — colonial architecture, Mekong Delta","**Ha Long Bay & Ninh Binh** — overnight cruise, Trang An boats, Hang Mua · **Phu Quoc, Nha Trang** — resorts and golf"]],["⚠️","Before you go",["Expect heat and sudden downpours — carry an **umbrella and bottled water**; stay flexible outdoors in the rainy season (roughly May–Oct).","Watch for bag and phone snatching from motorbikes — keep bags in front of you.","Visa and visa-free stays differ by nationality — check before you fly."]]],"ja":[["📱","交通・アプリ",["街のタクシーより**Grab（グラブ）**が安全で料金も事前に表示されます。ハノイ・ホーチミンはバイクが多いので、**横断歩道は一定の速さでゆっくり**渡りましょう。","都市間は国内線かリムジンバス。ハノイ→ニンビン・ハロン湾はリムジン/専用車で1.5〜3時間。"]],["💳","支払い・チップ",["カード可の店は増えましたが、屋台・市場・タクシーは**現金（ドン）**が基本。","チップは習慣であり義務ではありません — マッサージ・ガイド・ドライバーに5万〜10万ドンが目安。屋台は客の多い店を選びましょう。"]],["🏙","主な都市・観光地",["**ハノイ** — 旧市街・ホアンキエム湖・線路カフェ","**ダナン** — ミーケービーチ、ホイアン旧市街、バーナーヒルズ","**ホーチミン** — フランス風建築・メコンデルタ","**ハロン湾・ニンビン** — 1泊クルーズ、チャンアンの舟下り、ハンムア展望台 · **フーコック・ニャチャン** — リゾート・ゴルフ"]],["⚠️","旅行前の注意",["暑さと突然のスコールに備え**傘とミネラルウォーター**を。雨期（おおむね5〜10月）は屋外予定を柔軟に。","バイクからのひったくり（スマホ・カバン）に注意し、カバンは体の前に。","ビザ・免除滞在日数は国籍で異なるので出発前に確認。"]]],"zh-CN":[["📱","交通·应用",["打车请用**Grab**，比路边出租车更安全、价格预先显示。河内、胡志明市摩托车极多，**过马路请匀速慢走**。","城际乘国内航班或豪华小巴；河内→宁平/下龙湾乘小巴或专车约1.5~3小时。"]],["💳","支付·小费",["刷卡商家渐多，但路边摊、市场、出租车仍以**现金（越南盾）**为主。","小费是习惯不是强制——按摩、导游、司机约5万~10万盾。街头小吃挑客人多的热闹摊。"]],["🏙","代表城市·景点",["**河内** — 老城区·还剑湖·火车街咖啡","**岘港** — 美溪海滩、会安古镇、巴拿山","**胡志明市** — 法式建筑·湄公河三角洲","**下龙湾·宁平** — 过夜游轮、长安游船、卧龙山 · **富国岛·芽庄** — 度假与高尔夫"]],["⚠️","出行须知",["天气炎热且常突降阵雨，带好**雨伞和瓶装水**；雨季（约5~10月）户外行程留弹性。","提防摩托车抢夺手机、包袋，包背在身前。","签证与免签停留天数因国籍而异，出发前确认。"]]],"zh-TW":[["📱","交通·App",["叫車請用**Grab**，比路邊計程車安全、價格事先顯示。河內、胡志明市機車極多，**過馬路請等速慢走**。","城際搭國內線或豪華小巴；河內→寧平/下龍灣搭小巴或專車約1.5~3小時。"]],["💳","支付·小費",["刷卡店家漸多，但路邊攤、市場、計程車仍以**現金（越南盾）**為主。","小費是習慣非強制——按摩、導遊、司機約5萬~10萬盾。街頭小吃挑客人多的熱鬧攤。"]],["🏙","代表城市·景點",["**河內** — 老城區·還劍湖·火車街咖啡","**峴港** — 美溪海灘、會安古鎮、巴拿山","**胡志明市** — 法式建築·湄公河三角洲","**下龍灣·寧平** — 過夜遊輪、長安遊船、臥龍山 · **富國島·芽莊** — 度假與高爾夫"]],["⚠️","行前須知",["天氣炎熱且常突降陣雨，帶好**雨傘和瓶裝水**；雨季（約5~10月）戶外行程留彈性。","提防機車搶奪手機、包袋，包背在身前。","簽證與免簽停留天數因國籍而異，出發前確認。"]]]}},"TH":{"flag":"🇹🇭","name":{"ko":"태국","en":"Thailand","ja":"タイ","zh-CN":"泰国","zh-TW":"泰國"},"sec":{"ko":[["📱","교통·필수 앱",["방콕은 **BTS·MRT + 짜오프라야강 보트**로 교통체증을 피하세요. 수완나품공항은 공항철도(ARL) 또는 공식 택시 카운터, 시내 이동은 **그랩**이 편합니다.","섬·휴양지는 송태우·호텔 셔틀·렌터카를 쓰고, 섬 간 이동은 페리·국내선을 확인하세요."]],["💳","결제·팁 문화",["카드·QR(프롬페이)가 대도시에서 늘었지만 시장·노점·송태우는 **현금(바트)**이 필요합니다.","팁은 관례 — 마사지 50~100밧, 기사 잔돈, 레스토랑 봉사료 10% 포함 여부를 먼저 확인하세요."]],["🏙","대표 도시·관광지",["**방콕** — 왕궁·왓포·왓아룬, 짜뚜짝 시장, 카오산로드","**치앙마이** — 고대 사원·산악 자연","**푸켓·끄라비·코사무이·카오락** — 해변·섬 호핑·풀빌라","**파타야** — 방콕에서 가까운 해변"]],["⚠️","여행 전 주의사항",["**왕실·불상 모독은 중대 범죄**입니다. 사원에서는 어깨와 무릎을 가리는 복장을 갖추세요.","우기(대략 6~10월)에는 스콜과 거친 바다로 섬 투어가 취소될 수 있고, 건기(11~2월)가 성수기입니다.","물은 생수만 마시고, 얼음·길거리 음식은 위생 좋은 곳에서 드세요."]]],"en":[["📱","Transport & apps",["In Bangkok, beat traffic with the **BTS/MRT plus Chao Phraya river boats**. From Suvarnabhumi take the Airport Rail Link or the official taxi counter; **Grab** works well in the city.","At beach resorts use songthaews, hotel shuttles or rental cars; check ferries and domestic flights between islands."]],["💳","Payment & tipping",["Cards and QR (PromptPay) are common in cities, but markets, street stalls and songthaews need **cash (baht)**.","Tipping is customary — 50–100 baht for massages, round up taxi fares, and check whether a 10% service charge is already on the restaurant bill."]],["🏙","Cities & highlights",["**Bangkok** — Grand Palace, Wat Pho, Wat Arun, Chatuchak, Khao San Road","**Chiang Mai** — ancient temples and mountains","**Phuket, Krabi, Koh Samui, Khao Lak** — beaches, island hopping, pool villas","**Pattaya** — easy beach near Bangkok"]],["⚠️","Before you go",["**Insulting the royal family or Buddha images is a serious offence.** Cover shoulders and knees at temples.","In the rainy season (roughly Jun–Oct) storms can cancel island tours; Nov–Feb is high season.","Drink only bottled water and eat street food at busy, hygienic stalls."]]],"ja":[["📱","交通・アプリ",["バンコクは**BTS・MRT＋チャオプラヤー川のボート**で渋滞を回避。スワンナプーム空港は空港鉄道（ARL）か公式タクシーカウンター、市内は**Grab**が便利。","ビーチリゾートはソンテウ・ホテルシャトル・レンタカー、島間はフェリーと国内線を確認。"]],["💳","支払い・チップ",["都市部ではカード・QR（プロンプトペイ）が増えましたが、市場・屋台・ソンテウは**現金（バーツ）**が必要。","チップは習慣 — マッサージ50〜100バーツ、タクシーは端数、レストランは10%サービス料込みか会計で確認。"]],["🏙","主な都市・観光地",["**バンコク** — 王宮・ワットポー・ワットアルン、チャトゥチャック市場、カオサン通り","**チェンマイ** — 古都の寺院と山並み","**プーケット・クラビ・サムイ島・カオラック** — ビーチ・島めぐり・プールヴィラ","**パタヤ** — バンコクから近いビーチ"]],["⚠️","旅行前の注意",["**王室・仏像への不敬は重罪**です。寺院では肩と膝を隠す服装を。","雨期（おおむね6〜10月）はスコールや荒波で島ツアーが中止になることがあり、11〜2月がハイシーズン。","水はミネラルウォーターのみ、屋台は清潔で客の多い店を。"]]],"zh-CN":[["📱","交通·应用",["曼谷用**BTS/MRT＋湄南河游船**避开堵车。素万那普机场乘机场快线（ARL）或官方出租车柜台，市内用**Grab**方便。","海岛度假区用双条车、酒店班车或租车，岛间留意渡船与国内航班。"]],["💳","支付·小费",["大城市信用卡和二维码支付（PromptPay）渐多，但市场、路边摊、双条车仍需**现金（泰铢）**。","小费是习惯——按摩50~100铢、出租车凑整，餐厅先确认是否已含10%服务费。"]],["🏙","代表城市·景点",["**曼谷** — 大皇宫·卧佛寺·郑王庙、恰图恰市场、考山路","**清迈** — 古城寺庙与山景","**普吉·甲米·苏梅岛·拷叻** — 海滩、跳岛、泳池别墅","**芭堤雅** — 离曼谷近的海滩"]],["⚠️","出行须知",["**侮辱王室或佛像属重罪**，进寺庙请遮住肩和膝。","雨季（约6~10月）暴雨大浪可能导致跳岛团取消，11~2月为旺季。","只喝瓶装水，街头小吃选人多的干净摊。"]]],"zh-TW":[["📱","交通·App",["曼谷用**BTS/MRT＋昭披耶河遊船**避開塞車。蘇凡納布機場搭機場快線（ARL）或官方計程車櫃檯，市內用**Grab**方便。","海島度假區搭雙條車、飯店接駁或租車，島間留意渡輪與國內線。"]],["💳","支付·小費",["大城市信用卡與QR支付（PromptPay）漸多，但市場、路邊攤、雙條車仍需**現金（泰銖）**。","小費是習慣——按摩50~100銖、計程車湊整，餐廳先確認是否已含10%服務費。"]],["🏙","代表城市·景點",["**曼谷** — 大皇宮·臥佛寺·鄭王廟、恰圖恰市集、考山路","**清邁** — 古城寺廟與山景","**普吉·喀比·蘇美島·拷叻** — 海灘、跳島、泳池別墅","**芭達雅** — 離曼谷近的海灘"]],["⚠️","行前須知",["**侮辱王室或佛像屬重罪**，進寺廟請遮住肩和膝。","雨季（約6~10月）暴雨大浪可能取消跳島行程，11~2月為旺季。","只喝瓶裝水，街頭小吃選人多的乾淨攤。"]]]}},"TW":{"flag":"🇹🇼","name":{"ko":"대만","en":"Taiwan","ja":"台湾","zh-CN":"台湾","zh-TW":"台灣"},"sec":{"ko":[["📱","교통·필수 앱",["타이베이 시내는 **MRT·버스**, 편의점에서 사고 충전하는 **이지카드(悠遊卡)** 하나면 편합니다.","타이베이공항은 공항 MRT로 타이베이역 약 35분, 지방은 고속철도(THSR)로 빠르게 이동하세요."]],["💳","결제·팁 문화",["야시장·노점은 **현금** 위주, 편의점·상점은 카드·이지카드도 됩니다.","**팁 없음** — 레스토랑은 10% 봉사료가 붙는 곳이 있고 계산서에 표시됩니다."]],["🏙","대표 도시·관광지",["**타이베이** — 101·시먼딩·스린 야시장, 베이터우 온천, 지우펀·스펀 당일치기","**타이중·타이난·가오슝** — 옛 거리와 야시장","**화롄·타이둥** — 동해안 자연"]],["⚠️","여행 전 주의사항",["태풍·지진이 잦아 **7~9월 태풍 시즌**에는 항공·기차 운항 정보를 확인하세요.","비가 잦으니 우산을 챙기고, 타이베이는 대중교통 정액권으로 저렴하게 다닐 수 있습니다."]]],"en":[["📱","Transport & apps",["Taipei runs on the **MRT and buses**; an **EasyCard** (bought and topped up at convenience stores) covers transit and small purchases.","The Airport MRT reaches Taipei Main Station in about 35 min; use the high-speed rail (THSR) between cities."]],["💳","Payment & tipping",["Night markets and stalls are mostly **cash**; convenience stores and shops take cards and EasyCard.","**No tipping** — some restaurants add a 10% service charge, shown on the bill."]],["🏙","Cities & highlights",["**Taipei** — 101, Ximending, Shilin Night Market, Beitou hot springs, Jiufen & Shifen day trips","**Taichung, Tainan, Kaohsiung** — old streets and night markets","**Hualien, Taitung** — east-coast nature"]],["⚠️","Before you go",["Typhoons and earthquakes are common — check flight and rail updates in **typhoon season (Jul–Sep)**.","It rains often, so bring an umbrella; Taipei transit passes make city travel cheap."]]],"ja":[["📱","交通・アプリ",["台北市内は**MRTとバス**、コンビニで買えてチャージもできる**悠遊カード（EasyCard）**が便利。","空港MRTで台北駅まで約35分、地方へは高速鉄道（THSR）が速いです。"]],["💳","支払い・チップ",["夜市・屋台は**現金**中心、コンビニや店舗はカード・悠遊カードも可。","**チップなし** — レストランは10%のサービス料が加算される店もあり、会計に明記されます。"]],["🏙","主な都市・観光地",["**台北** — 101・西門町・士林夜市、北投温泉、九份・十分への日帰り","**台中・台南・高雄** — 老街と夜市","**花蓮・台東** — 東海岸の自然"]],["⚠️","旅行前の注意",["台風・地震が多く、**7〜9月の台風シーズン**は航空・鉄道の運行情報を確認。","雨が多いので傘を。台北は交通パスで安く移動できます。"]]],"zh-CN":[["📱","交通·应用",["台北市内靠**捷运MRT和公交**，一张可在便利店购买、充值的**悠游卡（EasyCard）**就够用。","机场捷运到台北车站约35分钟，城际乘高铁（THSR）最快。"]],["💳","支付·小费",["夜市、路边摊以**现金**为主，便利店和商场可用信用卡、悠游卡。","**不收小费**——部分餐厅加收10%服务费，会写在账单上。"]],["🏙","代表城市·景点",["**台北** — 101·西门町·士林夜市，北投温泉，九份·十分一日游","**台中·台南·高雄** — 老街与夜市","**花莲·台东** — 东海岸自然"]],["⚠️","出行须知",["台风、地震频繁，**7~9月台风季**要留意航班与铁路信息。","雨水多备好雨伞；台北用交通票卡出行很便宜。"]]],"zh-TW":[["📱","交通·App",["台北市內靠**捷運MRT和公車**，一張可在便利商店購買、加值的**悠遊卡**就夠用。","機場捷運到台北車站約35分鐘，城際搭高鐵最省時。"]],["💳","支付·小費",["夜市、路邊攤以**現金**為主，便利商店與商場可用信用卡、悠遊卡。","**不收小費**——部分餐廳加收10%服務費，會列在帳單上。"]],["🏙","代表城市·景點",["**台北** — 101·西門町·士林夜市，北投溫泉，九份·十分一日遊","**台中·台南·高雄** — 老街與夜市","**花蓮·台東** — 東海岸自然"]],["⚠️","行前須知",["颱風、地震頻繁，**7~9月颱風季**留意航班與鐵路資訊。","雨水多備好雨具；台北用交通票卡出行很便宜。"]]]}},"HK":{"flag":"🇭🇰","name":{"ko":"홍콩","en":"Hong Kong","ja":"香港","zh-CN":"香港","zh-TW":"香港"},"sec":{"ko":[["📱","교통·필수 앱",["**옥토퍼스 카드** 하나로 MTR·버스·트램·스타페리·편의점 결제까지 됩니다.","공항에서 **공항고속철도(AEL)**로 홍콩역 약 24분, 시내는 MTR+도보·에스컬레이터를 이용하세요."]],["💳","결제·팁 문화",["택시·노점은 **현금(홍콩달러)**이 필요하고, 나머지는 카드·옥토퍼스가 통합니다.","호텔·레스토랑은 보통 **10% 봉사료 포함**, 추가 팁은 선택입니다."]],["🏙","대표 도시·관광지",["**홍콩섬** — 빅토리아 피크·피크트램, 센트럴·코즈웨이베이","**구룡** — 침사추이 야경·몽콕 시장","**란타우** — 빅부다·타이오 어촌, 스타페리 야경 크루즈"]],["⚠️","여행 전 주의사항",["객실이 좁아 **침대 크기·창문 유무**를 꼭 확인하세요.","여름은 고온다습·태풍 시즌, 실내 냉방이 강해 얇은 겉옷을 챙기세요.","홍콩 입국 규정은 중국 본토와 달라 여권·비자 조건을 확인하세요."]]],"en":[["📱","Transport & apps",["One **Octopus card** covers the MTR, buses, trams, Star Ferry and even convenience stores.","The **Airport Express** reaches Hong Kong Station in about 24 min; in town use the MTR, walking and escalators."]],["💳","Payment & tipping",["Taxis and street stalls need **cash (HKD)**; elsewhere cards and Octopus work.","Hotels and restaurants usually add **10% service charge**; extra tips are optional."]],["🏙","Cities & highlights",["**Hong Kong Island** — Victoria Peak & Peak Tram, Central, Causeway Bay","**Kowloon** — Tsim Sha Tsui skyline, Mong Kok markets","**Lantau** — Big Buddha, Tai O fishing village, Star Ferry night cruise"]],["⚠️","Before you go",["Rooms are small — check **bed size and whether there is a window**.","Summers are hot, humid and typhoon-prone; indoor air-con is strong, so bring a light layer.","Hong Kong immigration rules differ from mainland China — check passport and visa terms."]]],"ja":[["📱","交通・アプリ",["**オクトパスカード**1枚でMTR・バス・トラム・スターフェリー・コンビニ決済まで使えます。","空港から**エアポートエクスプレス**で香港駅まで約24分、市内はMTRと徒歩・エスカレーターで。"]],["💳","支払い・チップ",["タクシー・屋台は**現金（香港ドル）**が必要、その他はカード・オクトパスで可。","ホテル・レストランは通常**10%サービス料込み**、追加チップは任意です。"]],["🏙","主な都市・観光地",["**香港島** — ビクトリアピーク・ピークトラム、セントラル、コーズウェイベイ","**九龍** — チムサアチョイの夜景、モンコックの市場","**ランタオ島** — 天壇大仏・タイオ漁村、スターフェリー夜景"]],["⚠️","旅行前の注意",["客室は狭めなので**ベッドのサイズと窓の有無**を確認。","夏は高温多湿・台風シーズン、屋内は冷房が強いので薄手の上着を。","香港の入国規定は中国本土と異なります。パスポート・ビザ条件を確認。"]]],"zh-CN":[["📱","交通·应用",["一张**八达通卡**可乘港铁、巴士、电车、天星小轮，还能在便利店消费。","从机场乘**机场快线**到香港站约24分钟，市内靠港铁、步行和扶手电梯。"]],["💳","支付·小费",["出租车和路边摊需**现金（港币）**，其余可用信用卡、八达通。","酒店和餐厅通常已含**10%服务费**，额外小费随意。"]],["🏙","代表城市·景点",["**香港岛** — 太平山顶·山顶缆车、中环、铜锣湾","**九龙** — 尖沙咀夜景、旺角市集","**大屿山** — 天坛大佛·大澳渔村、天星小轮夜景"]],["⚠️","出行须知",["房间狭小，务必确认**床的大小和有窗与否**。","夏季高温潮湿多台风，室内冷气强，带件薄外套。","香港入境规定与中国内地不同，请确认护照与签证条件。"]]],"zh-TW":[["📱","交通·App",["一張**八達通卡**可搭港鐵、巴士、電車、天星小輪，還能在便利商店消費。","從機場搭**機場快線**到香港站約24分鐘，市內靠港鐵、步行和手扶梯。"]],["💳","支付·小費",["計程車和路邊攤需**現金（港幣）**，其餘可用信用卡、八達通。","飯店和餐廳通常已含**10%服務費**，額外小費隨意。"]],["🏙","代表城市·景點",["**香港島** — 太平山頂·山頂纜車、中環、銅鑼灣","**九龍** — 尖沙咀夜景、旺角市集","**大嶼山** — 天壇大佛·大澳漁村、天星小輪夜景"]],["⚠️","行前須知",["房間狹小，務必確認**床的大小與是否有窗**。","夏季高溫潮濕多颱風，室內冷氣強，帶件薄外套。","香港入境規定與中國內地不同，請確認護照與簽證條件。"]]]}},"CN":{"flag":"🇨🇳","name":{"ko":"중국","en":"China","ja":"中国","zh-CN":"中国","zh-TW":"中國"},"sec":{"ko":[["📱","교통·필수 앱",["지하철·택시·매장 결제가 **알리페이·위챗페이** 중심이라 출발 전 해외 카드 등록을 마치세요.","도시 이동은 지하철·디디(디디추싱), 상하이 푸둥공항은 자기부상열차+지하철, 도시 간은 고속철도가 편합니다."]],["💳","결제·팁 문화",["현금을 받지 않는 가게가 많아 **알리페이·위챗페이가 사실상 필수**입니다.","**팁 문화 없음** — 계산서에 봉사료가 붙지 않습니다."]],["🏙","대표 도시·관광지",["**상하이** — 와이탄·푸둥 야경, 예원, 신천지","**베이징** — 자금성·천안문, 만리장성(무톈위), 후퉁 골목","**광저우·청두·시안** — 지역 음식과 역사 유적"]],["⚠️","여행 전 주의사항",["자금성·인기 박물관은 **여권 정보로 사전 예약**이 필수인 경우가 많습니다.","구글·Gmail·인스타그램 등 일부 서비스가 제한될 수 있어 **VPN·오프라인 지도**를 준비하세요.","무비자 정책이 자주 바뀌니 출발 전 비자 요건을 확인하세요."]]],"en":[["📱","Transport & apps",["Subways, taxis and shops run on **Alipay and WeChat Pay** — link your foreign card before you fly.","In town use the metro and DiDi; from Shanghai Pudong take the Maglev plus metro; use high-speed rail between cities."]],["💳","Payment & tipping",["Many shops no longer accept cash, so **Alipay/WeChat Pay is effectively essential**.","**No tipping culture** — no service charge is added."]],["🏙","Cities & highlights",["**Shanghai** — the Bund & Pudong skyline, Yu Garden, Xintiandi","**Beijing** — Forbidden City, Tiananmen, Mutianyu Great Wall, hutongs","**Guangzhou, Chengdu, Xi'an** — regional food and historic sites"]],["⚠️","Before you go",["The Forbidden City and popular museums often require **advance booking with your passport details**.","Some services (Google, Gmail, Instagram) may be blocked — prepare a **VPN and offline maps**.","Visa-free rules change often — confirm entry requirements before departure."]]],"ja":[["📱","交通・アプリ",["地下鉄・タクシー・店の支払いは**アリペイ・WeChat Pay**中心。出発前に海外カードを登録しておきましょう。","市内は地下鉄とDiDi、上海浦東空港はリニアモーターカー＋地下鉄、都市間は高速鉄道が便利。"]],["💳","支払い・チップ",["現金を受け取らない店も多く、**アリペイ・WeChat Payは実質必須**。","**チップ文化なし** — サービス料が別に付くことはありません。"]],["🏙","主な都市・観光地",["**上海** — 外灘・浦東の夜景、豫園、新天地","**北京** — 故宮・天安門、万里の長城（慕田峪）、胡同","**広州・成都・西安** — ご当地グルメと歴史遺産"]],["⚠️","旅行前の注意",["故宮や人気の博物館は**パスポート情報での事前予約**が必要なことが多いです。","Google・Gmail・Instagramなどが使えない場合があるため、**VPNとオフラインマップ**を準備。","ビザ免除の条件は変わりやすいので出発前に確認を。"]]],"zh-CN":[["📱","交通·应用",["地铁、出租车和店铺普遍使用**支付宝、微信支付**，出发前请先绑定境外银行卡。","市内乘地铁和滴滴，上海浦东机场乘磁悬浮+地铁，城际乘高铁最方便。"]],["💳","支付·小费",["不少店铺已不收现金，**支付宝/微信支付几乎是必备**。","**没有小费文化**，账单不加服务费。"]],["🏙","代表城市·景点",["**上海** — 外滩·浦东夜景、豫园、新天地","**北京** — 故宫·天安门、慕田峪长城、胡同","**广州·成都·西安** — 地方美食与历史遗迹"]],["⚠️","出行须知",["故宫和热门博物馆多需**用护照信息提前预约**。","谷歌、Gmail、Instagram等服务可能受限，请准备**VPN和离线地图**。","免签政策变化较快，出发前确认签证要求。"]]],"zh-TW":[["📱","交通·App",["地鐵、計程車和店家普遍使用**支付寶、微信支付**，出發前先綁定海外信用卡。","市內搭地鐵和滴滴，上海浦東機場搭磁浮+地鐵，城際搭高鐵最方便。"]],["💳","支付·小費",["不少店家已不收現金，**支付寶/微信支付幾乎必備**。","**沒有小費文化**，帳單不加服務費。"]],["🏙","代表城市·景點",["**上海** — 外灘·浦東夜景、豫園、新天地","**北京** — 故宮·天安門、慕田峪長城、胡同","**廣州·成都·西安** — 地方美食與歷史遺跡"]],["⚠️","行前須知",["故宮和熱門博物館多需**以護照資料提前預約**。","Google、Gmail、Instagram等服務可能受限，請準備**VPN與離線地圖**。","免簽政策變動快，出發前確認簽證規定。"]]]}},"PH":{"flag":"🇵🇭","name":{"ko":"필리핀","en":"Philippines","ja":"フィリピン","zh-CN":"菲律宾","zh-TW":"菲律賓"},"sec":{"ko":[["📱","교통·필수 앱",["마닐라는 교통체증이 심해 **권역별 일정**이 중요합니다. 공항·시내 이동은 **그랩 또는 공식 택시**만 이용하세요.","세부·보라카이 등 섬 지역은 공항→리조트 셔틀·전용차, 오슬롭·모알보알 투어는 전날 근처 숙소를 잡으세요."]],["💳","결제·팁 문화",["도시 매장은 카드가 되지만 **시장·노점·소도시는 현금(페소)**이 필요합니다.","팁은 관례 — 레스토랑 10%, 마사지·가이드·기사 20~50페소 정도."]],["🏙","대표 도시·관광지",["**마닐라** — 인트라무로스·BGC·따가이따이(근교)","**세부** — 막탄 리조트, 오슬롭 고래상어, 모알보알 거북이","**보라카이·엘니도·시아르가오** — 해변·서핑"]],["⚠️","여행 전 주의사항",["**우기·태풍 시즌(대략 6~11월)**에는 해상 투어가 날씨로 취소될 수 있어 일정에 여유를 두세요.","물은 생수만, 자외선·모기 대비(선크림·모기 기피제)를 챙기세요."]]],"en":[["📱","Transport & apps",["Manila traffic is heavy — plan **by district** and use only **Grab or official taxis** to and from the airport.","On islands like Cebu and Boracay use airport–resort shuttles or private cars; for Oslob/Moalboal tours, stay nearby the night before."]],["💳","Payment & tipping",["City shops take cards, but **markets, stalls and smaller towns need cash (peso)**.","Tipping is customary — 10% in restaurants, 20–50 pesos for massages, guides and drivers."]],["🏙","Cities & highlights",["**Manila** — Intramuros, BGC, Tagaytay (day trip)","**Cebu** — Mactan resorts, Oslob whale sharks, Moalboal turtles","**Boracay, El Nido, Siargao** — beaches and surfing"]],["⚠️","Before you go",["In **rainy/typhoon season (roughly Jun–Nov)** sea tours can be cancelled — keep plans flexible.","Drink only bottled water and pack sunscreen and mosquito repellent."]]],"ja":[["📱","交通・アプリ",["マニラは渋滞が深刻なので**地区ごとに日程**を組み、空港・市内は**Grabか公式タクシー**だけを使いましょう。","セブ・ボラカイなど島は空港〜リゾートのシャトル・専用車、オスロブ・モアルボアルツアーは前泊がおすすめ。"]],["💳","支払い・チップ",["都市部の店はカード可ですが、**市場・屋台・小都市は現金（ペソ）**が必要。","チップは習慣 — レストラン10%、マッサージ・ガイド・ドライバーに20〜50ペソ。"]],["🏙","主な都市・観光地",["**マニラ** — イントラムロス・BGC・タガイタイ（日帰り）","**セブ** — マクタンのリゾート、オスロブのジンベエザメ、モアルボアルのカメ","**ボラカイ・エルニド・シアアルガオ** — ビーチ・サーフィン"]],["⚠️","旅行前の注意",["**雨期・台風シーズン（おおむね6〜11月）**は海上ツアーが天候で中止になることがあるので余裕を。","水はミネラルウォーターのみ、日焼け止めと虫よけを携帯。"]]],"zh-CN":[["📱","交通·应用",["马尼拉堵车严重，**按区域安排行程**，往返机场和市内只用**Grab或官方出租车**。","宿务、长滩等海岛用机场—酒店班车或包车；奥斯洛布、墨宝行程建议前一晚住附近。"]],["💳","支付·小费",["城市商店可刷卡，但**市场、路边摊和小城镇需现金（比索）**。","小费是习惯——餐厅10%，按摩、导游、司机约20~50比索。"]],["🏙","代表城市·景点",["**马尼拉** — 王城区·BGC·大雅台（近郊）","**宿务** — 麦克坦度假区、奥斯洛布鲸鲨、墨宝海龟","**长滩岛·爱妮岛·锡亚高** — 海滩与冲浪"]],["⚠️","出行须知",["**雨季/台风季（约6~11月）**海上行程可能因天气取消，行程留弹性。","只喝瓶装水，备好防晒霜与防蚊液。"]]],"zh-TW":[["📱","交通·App",["馬尼拉塞車嚴重，**分區安排行程**，往返機場和市內只用**Grab或官方計程車**。","宿霧、長灘等海島用機場—飯店接駁或包車；歐斯陸、墨寶行程建議前一晚住附近。"]],["💳","支付·小費",["城市商店可刷卡，但**市場、路邊攤和小城鎮需現金（披索）**。","小費是習慣——餐廳10%，按摩、導遊、司機約20~50披索。"]],["🏙","代表城市·景點",["**馬尼拉** — 王城區·BGC·大雅台（近郊）","**宿霧** — 麥克坦度假區、歐斯陸鯨鯊、墨寶海龜","**長灘島·愛妮島·錫亞高** — 海灘與衝浪"]],["⚠️","行前須知",["**雨季/颱風季（約6~11月）**海上行程可能因天氣取消，行程留彈性。","只喝瓶裝水，備好防曬乳與防蚊液。"]]]}},"MY":{"flag":"🇲🇾","name":{"ko":"말레이시아","en":"Malaysia","ja":"マレーシア","zh-CN":"马来西亚","zh-TW":"馬來西亞"},"sec":{"ko":[["📱","교통·필수 앱",["**그랩**이 저렴해 시내 이동이 편하고, 공항→KL센트럴은 **KLIA 익스프레스** 약 28분입니다.","코타키나발루는 그랩+렌터카, 쿠알라룸푸르 시내는 MRT·모노레일을 함께 쓰세요."]],["💳","결제·팁 문화",["노점·시장은 **현금(링깃)**, 쇼핑몰·식당은 카드·QR페이(터치앤고·그랩페이)가 됩니다.","**팁 없음** — 레스토랑은 봉사료 10%가 계산서에 포함된 곳이 많습니다."]],["🏙","대표 도시·관광지",["**쿠알라룸푸르** — 페트로나스 트윈타워, 바투동굴, 부킷빈탕·잘란알로","**코타키나발루** — 탄중아루 석양, 반딧불 투어, 키나발루산","**페낭·말라카** — 옛 거리와 음식"]],["⚠️","여행 전 주의사항",["이슬람 국가라 사원에서는 **어깨·무릎을 가리는 복장**과 예절을 지키세요.","열대 스콜과 **우기(대략 5~9월 서해안)**를 고려하고, 해변 투어는 날씨를 확인하세요.","택시 미터기 거부·환전 사기에 주의해 그랩이나 공식 카운터를 이용하세요."]]],"en":[["📱","Transport & apps",["**Grab** is cheap for city trips, and the **KLIA Ekspres** runs from the airport to KL Sentral in about 28 min.","In Kota Kinabalu use Grab plus a rental car; in Kuala Lumpur combine the MRT and monorail."]],["💳","Payment & tipping",["Stalls and markets are **cash (ringgit)**; malls and restaurants take cards and QR pay (Touch 'n Go, GrabPay).","**No tipping culture** — many restaurants already include a 10% service charge."]],["🏙","Cities & highlights",["**Kuala Lumpur** — Petronas Towers, Batu Caves, Bukit Bintang & Jalan Alor","**Kota Kinabalu** — Tanjung Aru sunset, firefly tours, Mount Kinabalu","**Penang & Malacca** — old streets and food"]],["⚠️","Before you go",["Malaysia is a Muslim country — cover **shoulders and knees** and respect etiquette in mosques.","Expect tropical downpours and **the wet season (roughly May–Sep on the west coast)**; check weather for island tours.","Avoid taxi meter refusals and exchange scams — use Grab or official counters."]]],"ja":[["📱","交通・アプリ",["市内移動は**Grab**が安く便利、空港→KLセントラルは**KLIAエクスプレス**で約28分。","コタキナバルはGrab＋レンタカー、クアラルンプールはMRT・モノレールも活用。"]],["💳","支払い・チップ",["屋台・市場は**現金（リンギット）**、モール・レストランはカード・QR決済（タッチンゴー・GrabPay）可。","**チップなし** — レストランは10%サービス料込みの店が多いです。"]],["🏙","主な都市・観光地",["**クアラルンプール** — ペトロナスツインタワー、バトゥ洞窟、ブキッビンタン・ジャランアロー","**コタキナバル** — タンジュンアルの夕日、ホタルツアー、キナバル山","**ペナン・マラッカ** — 旧市街とグルメ"]],["⚠️","旅行前の注意",["イスラム教国なので、モスクでは**肩と膝を隠す服装**と作法を守りましょう。","熱帯のスコールと**雨期（おおむね5〜9月の西海岸）**を考慮し、ビーチツアーは天気を確認。","タクシーのメーター拒否や両替詐欺に注意し、Grabか公式カウンターを使いましょう。"]]],"zh-CN":[["📱","交通·应用",["市内出行用**Grab**便宜方便，机场→KL Sentral乘**KLIA快线**约28分钟。","亚庇用Grab+租车，吉隆坡可搭配MRT和单轨。"]],["💳","支付·小费",["路边摊、市场用**现金（林吉特）**，商场和餐厅可刷卡、QR支付（Touch 'n Go、GrabPay）。","**没有小费文化**——不少餐厅账单已含10%服务费。"]],["🏙","代表城市·景点",["**吉隆坡** — 双子塔、黑风洞、武吉免登·阿罗街","**亚庇** — 丹绒亚路日落、萤火虫之旅、神山","**槟城·马六甲** — 老街与美食"]],["⚠️","出行须知",["马来西亚是伊斯兰国家，进清真寺请**遮住肩和膝**并遵守礼仪。","注意热带阵雨与**雨季（约5~9月西海岸）**，海岛行程看天气。","提防出租车拒打表与换汇骗局，用Grab或官方柜台。"]]],"zh-TW":[["📱","交通·App",["市內出行用**Grab**便宜方便，機場→KL Sentral搭**KLIA快線**約28分鐘。","亞庇用Grab+租車，吉隆坡可搭配MRT和單軌。"]],["💳","支付·小費",["路邊攤、市場用**現金（令吉）**，商場和餐廳可刷卡、QR支付（Touch 'n Go、GrabPay）。","**沒有小費文化**——不少餐廳帳單已含10%服務費。"]],["🏙","代表城市·景點",["**吉隆坡** — 雙子星塔、黑風洞、武吉免登·阿羅街","**亞庇** — 丹絨亞路日落、螢火蟲之旅、神山","**檳城·馬六甲** — 老街與美食"]],["⚠️","行前須知",["馬來西亞是伊斯蘭國家，進清真寺請**遮住肩和膝**並遵守禮儀。","注意熱帶陣雨與**雨季（約5~9月西海岸）**，海島行程看天氣。","提防計程車拒跳表與換匯騙局，用Grab或官方櫃檯。"]]]}},"SG":{"flag":"🇸🇬","name":{"ko":"싱가포르","en":"Singapore","ja":"シンガポール","zh-CN":"新加坡","zh-TW":"新加坡"},"sec":{"ko":[["📱","교통·필수 앱",["**MRT+버스**가 정확하고 깨끗합니다. **EZ-Link 카드나 해외 컨택리스 카드**로 탑승하세요.","창이공항→시내는 MRT 약 45분, 택시·그랩 약 25분입니다."]],["💳","결제·팁 문화",["카드·컨택리스·페이웨이·그랩페이가 거의 다 되고, 호커센터는 QR·현금을 준비하세요.","**팁 없음** — 봉사료 10%·GST가 계산서에 포함된 곳이 많습니다."]],["🏙","대표 도시·관광지",["**마리나베이** — 마리나베이샌즈·머라이언파크·가든스바이더베이 슈퍼트리 쇼","**센토사** — 유니버설 스튜디오·해변","**차이나타운·리틀인디아·캄퐁글람** — 호커 음식, **주얼 창이** — 공항 자체가 명소"]],["⚠️","여행 전 주의사항",["**껌 반입·판매 금지, 지정 구역 밖 흡연·전자담배·쓰레기 투기에는 고액 벌금**이 있습니다.","호텔 요금이 높으니 미리 예약하고, 실내 냉방이 강해 얇은 겉옷을 챙기세요."]]],"en":[["📱","Transport & apps",["The **MRT and buses** are clean and punctual — tap in with an **EZ-Link card or a contactless bank card**.","Changi Airport to town is about 45 min by MRT or 25 min by taxi/Grab."]],["💳","Payment & tipping",["Cards, contactless, PayNow and GrabPay work almost everywhere; bring QR/cash for hawker centres.","**No tipping** — a 10% service charge and GST are usually already on the bill."]],["🏙","Cities & highlights",["**Marina Bay** — Marina Bay Sands, Merlion Park, Gardens by the Bay Supertree show","**Sentosa** — Universal Studios and beaches","**Chinatown, Little India, Kampong Glam** — hawker food; **Jewel Changi** — the airport itself is a sight"]],["⚠️","Before you go",["**Chewing gum cannot be imported or sold**, and smoking outside marked areas, vaping and littering carry heavy fines.","Hotel rates are high — book early, and bring a light layer for strong indoor air-con."]]],"ja":[["📱","交通・アプリ",["**MRTとバス**は正確で清潔。**EZ-Linkカードかタッチ決済対応カード**で乗車します。","チャンギ空港→市内はMRT約45分、タクシー・Grab約25分。"]],["💳","支払い・チップ",["カード・タッチ決済・PayNow・GrabPayはほぼどこでも使え、ホーカーセンターはQR・現金を用意。","**チップなし** — サービス料10%とGSTが会計に含まれる店が多いです。"]],["🏙","主な都市・観光地",["**マリーナベイ** — マリーナベイサンズ・マーライオン公園・ガーデンズ・バイ・ザ・ベイのスーパーツリーショー","**セントーサ** — ユニバーサルスタジオとビーチ","**チャイナタウン・リトルインディア・カンポングラム** — ホーカーグルメ、**ジュエル・チャンギ** — 空港自体が名所"]],["⚠️","旅行前の注意",["**チューインガムの持ち込み・販売は禁止**、指定場所以外での喫煙・電子タバコ・ポイ捨ては高額罰金。","ホテル代が高いので早めに予約し、冷房対策に薄手の上着を。"]]],"zh-CN":[["📱","交通·应用",["**MRT和公交**准时整洁，用**EZ-Link卡或境外感应卡**乘车。","樟宜机场到市区：MRT约45分钟，出租车/Grab约25分钟。"]],["💳","支付·小费",["信用卡、感应支付、PayNow、GrabPay几乎通用，小贩中心准备QR或现金。","**不收小费**——多数账单已含10%服务费与消费税（GST）。"]],["🏙","代表城市·景点",["**滨海湾** — 滨海湾金沙·鱼尾狮公园·滨海湾花园超级树灯光秀","**圣淘沙** — 环球影城与海滩","**牛车水·小印度·甘榜格南** — 小贩美食，**星耀樟宜** — 机场本身就是景点"]],["⚠️","出行须知",["**禁止携带和销售口香糖**，在指定区外吸烟、电子烟、乱扔垃圾都会重罚。","酒店价格高，请提前预订；室内冷气强，带件薄外套。"]]],"zh-TW":[["📱","交通·App",["**MRT和公車**準時整潔，用**EZ-Link卡或境外感應卡**乘車。","樟宜機場到市區：MRT約45分鐘，計程車/Grab約25分鐘。"]],["💳","支付·小費",["信用卡、感應支付、PayNow、GrabPay幾乎通用，小販中心準備QR或現金。","**不收小費**——多數帳單已含10%服務費與消費稅（GST）。"]],["🏙","代表城市·景點",["**濱海灣** — 濱海灣金沙·魚尾獅公園·濱海灣花園超級樹燈光秀","**聖淘沙** — 環球影城與海灘","**牛車水·小印度·甘榜格南** — 小販美食，**星耀樟宜** — 機場本身就是景點"]],["⚠️","行前須知",["**禁止攜帶和販售口香糖**，在指定區外吸菸、電子煙、亂丟垃圾都會重罰。","飯店價格高，請提早預訂；室內冷氣強，帶件薄外套。"]]]}},"ID":{"flag":"🇮🇩","name":{"ko":"인도네시아","en":"Indonesia","ja":"インドネシア","zh-CN":"印度尼西亚","zh-TW":"印度尼西亞"},"sec":{"ko":[["📱","교통·필수 앱",["자카르타는 MRT·트랜스자카르타·그랩을 조합하고, **발리·마나도·라부안바조는 기사 포함 차량 대절**이 가장 편합니다.","섬 간 이동은 국내선 비행, 공항 픽업은 호텔 예약 시 미리 요청하세요."]],["💳","결제·팁 문화",["도시 카드 매장은 늘었지만 **시장·사원 입장료·소도시는 현금(루피아)**이 필요합니다.","팁은 관례이자 의무는 아님 — 마사지·기사·가이드에게 2만~5만 루피아 정도를 참고하세요."]],["🏙","대표 도시·관광지",["**발리** — 우붓·울루와뚜·스미냑, 누사페니다","**자카르타** — 코타투아·모나스","**마나도** — 부나켄 스노클링·다이빙","**라부안바조** — 코모도 국립공원·파다르섬 · **조그자** — 보로부두르 사원"]],["⚠️","여행 전 주의사항",["발리 사원은 **사롱 착용**이 필요하고, 사원 안에서는 부적절한 복장·행동을 삼가세요.","화산·지진이 있는 지역이라 여행 전 안전 공지를 확인하고, 보트 투어는 날씨·취소 규정을 확인하세요.","환전은 공식 환전소에서만 하세요."]]],"en":[["📱","Transport & apps",["In Jakarta combine the MRT, TransJakarta and Grab; in **Bali, Manado and Labuan Bajo a car with a driver** is easiest.","Travel between islands by domestic flight and arrange airport pickup with your hotel."]],["💳","Payment & tipping",["Cards are common in cities, but **markets, temple entries and small towns need cash (rupiah)**.","Tipping is customary but not required — around 20,000–50,000 IDR for massages, drivers and guides."]],["🏙","Cities & highlights",["**Bali** — Ubud, Uluwatu, Seminyak, Nusa Penida","**Jakarta** — Kota Tua, Monas","**Manado** — Bunaken snorkeling and diving","**Labuan Bajo** — Komodo National Park, Padar Island · **Yogyakarta** — Borobudur temple"]],["⚠️","Before you go",["Temples in Bali require a **sarong**, and modest behavior inside temples.","Volcanic and seismic areas exist — check safety notices before travelling, and check weather and cancellation terms for boat tours.","Change money only at official exchange offices."]]],"ja":[["📱","交通・アプリ",["ジャカルタはMRT・トランスジャカルタ・Grabを組み合わせ、**バリ・マナド・ラブアンバジョは運転手付きチャーター車**が最も楽です。","島間は国内線、空港送迎はホテル予約時に手配を。"]],["💳","支払い・チップ",["都市部はカード可の店が増えましたが、**市場・寺院の入場料・小都市は現金（ルピア）**が必要。","チップは習慣であり必須ではありません — マッサージ・ドライバー・ガイドに2万〜5万ルピアが目安。"]],["🏙","主な都市・観光地",["**バリ** — ウブド・ウルワツ・スミニャック、ヌサペニダ","**ジャカルタ** — コタトゥア・モナス","**マナド** — ブナケンのシュノーケル・ダイビング","**ラブアンバジョ** — コモド国立公園・パダール島 · **ジョグジャカルタ** — ボロブドゥール寺院"]],["⚠️","旅行前の注意",["バリの寺院では**サロン着用**が必要で、境内での不適切な服装・行動は避けましょう。","火山・地震がある地域なので安全情報を確認し、ボートツアーは天候と中止規定を確認。","両替は公式両替所のみで。"]]],"zh-CN":[["📱","交通·应用",["雅加达搭配MRT、TransJakarta和Grab；**巴厘岛、美娜多、拉布安巴焦包车配司机**最方便。","岛间乘国内航班，机场接送提前跟酒店确认。"]],["💳","支付·小费",["城市可刷卡商家渐多，但**市场、寺庙门票和小城镇需现金（印尼盾）**。","小费是习惯非强制——按摩、司机、导游约2万~5万印尼盾。"]],["🏙","代表城市·景点",["**巴厘岛** — 乌布·乌鲁瓦图·水明漾，佩尼达岛","**雅加达** — 老城·独立纪念碑","**美娜多** — 布纳肯浮潜与潜水","**拉布安巴焦** — 科莫多国家公园·帕达尔岛 · **日惹** — 婆罗浮屠"]],["⚠️","出行须知",["巴厘岛寺庙需**围纱笼**，寺内避免不恰当的衣着与行为。","有火山、地震地区，行前查看安全通告；游船团先确认天气与取消条款。","换汇只在官方兑换点。"]]],"zh-TW":[["📱","交通·App",["雅加達搭配MRT、TransJakarta和Grab；**峇里島、美娜多、拉布安巴焦包車含司機**最方便。","島間搭國內航班，機場接送提前與飯店確認。"]],["💳","支付·小費",["城市可刷卡店家漸多，但**市場、寺廟門票和小城鎮需現金（印尼盾）**。","小費是習慣非強制——按摩、司機、導遊約2萬~5萬印尼盾。"]],["🏙","代表城市·景點",["**峇里島** — 烏布·烏魯瓦圖·水明漾，佩尼達島","**雅加達** — 老城·獨立紀念碑","**美娜多** — 布納肯浮潛與潛水","**拉布安巴焦** — 科莫多國家公園·帕達爾島 · **日惹** — 婆羅浮屠"]],["⚠️","行前須知",["峇里島寺廟需**圍沙龍**，寺內避免不當衣著與行為。","有火山、地震地區，行前查看安全公告；遊船團先確認天氣與取消條款。","換匯只在官方兌換點。"]]]}},"IN":{"flag":"🇮🇳","name":{"ko":"인도","en":"India","ja":"インド","zh-CN":"印度","zh-TW":"印度"},"sec":{"ko":[["📱","교통·필수 앱",["델리는 **메트로+우버/올라**가 기본이고, 아그라 타지마할은 기차나 전용차로 당일치기합니다.","공항은 메트로 익스프레스(뉴델리역 약 20분) 또는 공식 택시·우버를 이용하세요."]],["💳","결제·팁 문화",["도시는 카드·UPI가 흔하지만 **시장·노점·소도시는 루피 현금**이 필요합니다.","팁은 관례 — 레스토랑 10%, 기사·가이드·포터에게 소액."]],["🏙","대표 도시·관광지",["**델리** — 레드포트·자마마스지드, 후마윤 묘, 찬드니초크 시장","**아그라** — 타지마할 당일치기","**자이푸르** — 분홍 도시·암베르 요새"]],["⚠️","여행 전 주의사항",["**수돗물은 마시지 말고 생수만**, 길거리 음식은 위생 좋은 곳에서 드세요.","타지마할은 **금요일 휴관**, 인기 유적은 온라인 사전 예약과 여권을 챙기세요.","공기질·소음이 심한 날이 있어 마스크를 준비하면 좋습니다."]]],"en":[["📱","Transport & apps",["In Delhi use the **Metro plus Uber/Ola**; reach the Taj Mahal in Agra by train or private car for a day trip.","From the airport take the Metro Express (about 20 min to New Delhi station) or an official taxi/Uber."]],["💳","Payment & tipping",["Cards and UPI are common in cities, but **bazaars, stalls and smaller towns need rupees in cash**.","Tipping is customary — 10% in restaurants and a small amount for drivers, guides and porters."]],["🏙","Cities & highlights",["**Delhi** — Red Fort, Jama Masjid, Humayun's Tomb, Chandni Chowk","**Agra** — Taj Mahal day trip","**Jaipur** — the Pink City and Amber Fort"]],["⚠️","Before you go",["**Don't drink tap water** — stick to bottled; eat street food at clean, busy stalls.","The Taj Mahal is **closed on Fridays**; book popular monuments online in advance and carry your passport.","Air quality and noise can be rough — bring a mask."]]],"ja":[["📱","交通・アプリ",["デリーは**メトロ＋Uber/Ola**が基本。アグラのタージマハルへは列車か専用車で日帰り。","空港からはメトロエクスプレス（ニューデリー駅まで約20分）か公式タクシー・Uberを。"]],["💳","支払い・チップ",["都市部はカード・UPIが一般的ですが、**市場・屋台・小都市はルピー現金**が必要。","チップは習慣 — レストラン10%、ドライバー・ガイド・ポーターに少額を。"]],["🏙","主な都市・観光地",["**デリー** — レッド・フォート・ジャマーマスジッド、フマユーン廟、チャンドニーチョーク","**アグラ** — タージマハル日帰り","**ジャイプール** — ピンクシティとアンベール城"]],["⚠️","旅行前の注意",["**水道水は飲まずミネラルウォーターのみ**、屋台は清潔で客の多い店で。","タージマハルは**金曜休館**、人気の遺跡はオンライン事前予約とパスポートを。","大気汚染や騒音がひどい日があるのでマスクがあると安心。"]]],"zh-CN":[["📱","交通·应用",["德里以**地铁+Uber/Ola**为主，去阿格拉看泰姬陵可乘火车或包车一日游。","机场乘地铁快线（到新德里站约20分钟）或官方出租车/Uber。"]],["💳","支付·小费",["城市常用信用卡与UPI，但**集市、路边摊和小城镇需卢比现金**。","小费是习惯——餐厅10%，司机、导游、行李员给少量即可。"]],["🏙","代表城市·景点",["**德里** — 红堡·贾玛清真寺、胡马雍陵、月光集市","**阿格拉** — 泰姬陵一日游","**斋浦尔** — 粉红之城与琥珀堡"]],["⚠️","出行须知",["**不要喝自来水**，只喝瓶装水；街头小吃选干净、人多的摊。","泰姬陵**周五闭馆**，热门古迹请提前网上预约并带护照。","空气质量和噪音有时较差，可备口罩。"]]],"zh-TW":[["📱","交通·App",["德里以**地鐵+Uber/Ola**為主，去阿格拉看泰姬瑪哈陵可搭火車或包車一日遊。","機場搭地鐵快線（到新德里站約20分鐘）或官方計程車/Uber。"]],["💳","支付·小費",["城市常用信用卡與UPI，但**市集、路邊攤和小城鎮需盧比現金**。","小費是習慣——餐廳10%，司機、導遊、行李員給少量即可。"]],["🏙","代表城市·景點",["**德里** — 紅堡·賈瑪清真寺、胡馬雍陵、月光市集","**阿格拉** — 泰姬瑪哈陵一日遊","**齋浦爾** — 粉紅之城與琥珀堡"]],["⚠️","行前須知",["**不要喝自來水**，只喝瓶裝水；街頭小吃選乾淨、人多的攤。","泰姬瑪哈陵**週五休館**，熱門古蹟請提前網路預約並帶護照。","空氣品質和噪音有時較差，可備口罩。"]]]}},"AE":{"flag":"🇦🇪","name":{"ko":"아랍에미리트(UAE)","en":"United Arab Emirates","ja":"アラブ首長国連邦","zh-CN":"阿联酋","zh-TW":"阿聯"},"sec":{"ko":[["📱","교통·필수 앱",["두바이 시내는 **메트로+택시·우버**가 편하고, 공항에서 메트로·택시로 바로 연결됩니다.","사막 사파리·아부다비 당일치기는 투어·전용차 예약을 권합니다."]],["💳","결제·팁 문화",["디르함(또는 카드 통화) 카드가 거의 다 되고 현금은 소액만 준비하세요.","팁은 관례 — 레스토랑 10~15%(봉사료·세금 포함 여부 확인), 호텔·발레파킹 소액."]],["🏙","대표 도시·관광지",["**두바이** — 부르즈할리파·두바이몰 분수쇼, 마리나·JBR 해변, 알파히디 수크","**아부다비** — 셰이크 자이드 모스크","**사막 사파리·미래박물관**"]],["⚠️","여행 전 주의사항",["여름(5~9월)은 **40℃를 넘는 극한 더위**라 실내 명소와 저녁 일정 중심으로 짜세요.","이슬람 국가라 공공장소 복장 예절, 라마단 기간 규정, 공공장소 음주·애정표현 규정을 지키세요."]]],"en":[["📱","Transport & apps",["In Dubai the **Metro plus taxis/Uber** works well, and both connect straight from the airport.","Book tours or private cars for desert safaris and Abu Dhabi day trips."]],["💳","Payment & tipping",["Cards are accepted almost everywhere (dirhams or card currency); carry only a little cash.","Tipping is customary — 10–15% in restaurants (check whether service and tax are included), a little for hotel staff and valet."]],["🏙","Cities & highlights",["**Dubai** — Burj Khalifa, Dubai Mall fountain show, Marina & JBR Beach, Al Fahidi souks","**Abu Dhabi** — Sheikh Zayed Grand Mosque","**Desert safari & Museum of the Future**"]],["⚠️","Before you go",["Summers (May–Sep) exceed **40°C** — center days on indoor sights and evenings.","As a Muslim country, follow dress codes in public, Ramadan rules, and rules on public drinking and affection."]]],"ja":[["📱","交通・アプリ",["ドバイ市内は**メトロ＋タクシー/Uber**が便利で、空港からも直結。","砂漠サファリやアブダビ日帰りはツアーか専用車の予約がおすすめ。"]],["💳","支払い・チップ",["カードはほぼどこでも可（ディルハムまたはカード通貨）、現金は少額で。","チップは習慣 — レストラン10〜15%（サービス料・税込みか確認）、ホテル・バレーに少額。"]],["🏙","主な都市・観光地",["**ドバイ** — ブルジュ・ハリファ・ドバイモールの噴水ショー、マリーナ・JBRビーチ、アルファヒディのスーク","**アブダビ** — シェイク・ザイード・グランドモスク","**砂漠サファリ・未来博物館**"]],["⚠️","旅行前の注意",["夏（5〜9月）は**40℃超の猛暑**なので屋内名所と夕方の予定中心に。","イスラム教国なので公共の場での服装、ラマダン中の規定、飲酒・スキンシップの規則を守りましょう。"]]],"zh-CN":[["📱","交通·应用",["迪拜市内**地铁+出租车/Uber**方便，机场也能直接接驳。","沙漠冲沙和阿布扎比一日游建议预订团或专车。"]],["💳","支付·小费",["几乎处处可刷卡（迪拉姆或卡片币种），现金备少量即可。","小费是习惯——餐厅10~15%（确认是否含服务费与税），酒店行李员给少量。"]],["🏙","代表城市·景点",["**迪拜** — 哈利法塔·迪拜购物中心喷泉秀、码头区·JBR海滩、阿法迪老城","**阿布扎比** — 谢赫扎耶德大清真寺","**沙漠冲沙·未来博物馆**"]],["⚠️","出行须知",["夏季（5~9月）**超过40℃**酷热，行程以室内景点和傍晚为主。","伊斯兰国家，遵守公共场所着装、斋月规定及公共饮酒、亲昵行为的限制。"]]],"zh-TW":[["📱","交通·App",["杜拜市內**地鐵+計程車/Uber**方便，機場也能直接接駁。","沙漠衝沙和阿布達比一日遊建議預訂團體或專車。"]],["💳","支付·小費",["幾乎處處可刷卡（迪拉姆或卡片幣別），現金備少量即可。","小費是習慣——餐廳10~15%（確認是否含服務費與稅），飯店行李員給少量。"]],["🏙","代表城市·景點",["**杜拜** — 哈里發塔·杜拜購物中心噴泉秀、碼頭區·JBR海灘、阿法迪老城","**阿布達比** — 謝赫扎耶德大清真寺","**沙漠衝沙·未來博物館**"]],["⚠️","行前須知",["夏季（5~9月）**超過40℃**酷熱，行程以室內景點和傍晚為主。","伊斯蘭國家，遵守公共場所衣著、齋月規定及公共飲酒、親暱行為的限制。"]]]}},"TR":{"flag":"🇹🇷","name":{"ko":"튀르키예","en":"Türkiye","ja":"トルコ","zh-CN":"土耳其","zh-TW":"土耳其"},"sec":{"ko":[["📱","교통·필수 앱",["이스탄불은 **이스탄불카드**로 트램·메트로·페리를 타고, 공항은 공항버스·메트로를 이용하세요.","도시 간은 국내선 비행이 빠르고, 택시는 미터기·흐비르(정액) 여부를 타기 전에 확인하세요."]],["💳","결제·팁 문화",["카드가 대부분 되지만 그랜드바자르·수크·노점은 **현금(리라)**이 필요합니다.","팁은 관례 — 레스토랑 10%, 호텔·바·가이드에게 소액. 바자르에서는 흥정이 기본입니다."]],["🏙","대표 도시·관광지",["**이스탄불** — 아야소피아·블루모스크·톱카프 궁전, 보스포루스 크루즈, 그랜드바자르","**카파도키아** — 열기구·계곡","**파묵칼레** — 석회화 계단"]],["⚠️","여행 전 주의사항",["**모스크는 기도 시간에 관광이 제한**될 수 있고, 입장 시 신발을 벗고 여성은 머리를 가리는 스카프를 준비하세요.","관광지 소매치기·택시 요금 사기에 주의하고, 여권을 항상 소지하세요."]]],"en":[["📱","Transport & apps",["In Istanbul use an **Istanbulkart** for trams, metro and ferries, and airport buses or metro from the airport.","Between cities domestic flights are fastest; before taking a taxi, confirm the meter or a fixed price."]],["💳","Payment & tipping",["Cards work almost everywhere, but the Grand Bazaar, markets and stalls need **cash (lira)**.","Tipping is customary — 10% in restaurants and a little for hotel staff, bars and guides. Bargaining is expected in bazaars."]],["🏙","Cities & highlights",["**Istanbul** — Hagia Sophia, Blue Mosque, Topkapi Palace, Bosphorus cruise, Grand Bazaar","**Cappadocia** — hot-air balloons and valleys","**Pamukkale** — travertine terraces"]],["⚠️","Before you go",["**Mosques limit visits during prayer times** — remove shoes and bring a scarf for women to cover their heads.","Watch for pickpockets and taxi fare scams at sights, and carry your passport."]]],"ja":[["📱","交通・アプリ",["イスタンブールは**イスタンブールカード**でトラム・メトロ・フェリーに乗車し、空港からは空港バスかメトロを。","都市間は国内線が速く、タクシーは乗る前にメーターか定額かを確認。"]],["💳","支払い・チップ",["カードはほぼ使えますが、グランドバザール・市場・屋台は**現金（リラ）**が必要。","チップは習慣 — レストラン10%、ホテル・バー・ガイドに少額。バザールでの値段交渉は基本です。"]],["🏙","主な都市・観光地",["**イスタンブール** — アヤソフィア・ブルーモスク・トプカプ宮殿、ボスポラスクルーズ、グランドバザール","**カッパドキア** — 気球と渓谷","**パムッカレ** — 石灰棚"]],["⚠️","旅行前の注意",["**モスクは礼拝時間に観光が制限**され、入場時は靴を脱ぎ、女性は頭を覆うスカーフを用意。","観光地のスリやタクシーのぼったくりに注意し、パスポートを常に携帯。"]]],"zh-CN":[["📱","交通·应用",["伊斯坦布尔用**伊斯坦布尔卡**乘电车、地铁、渡轮，机场乘机场巴士或地铁。","城际乘国内航班最快；打车前先确认是否打表或谈好固定价。"]],["💳","支付·小费",["刷卡很普遍，但大巴扎、市场、路边摊需**现金（里拉）**。","小费是习惯——餐厅10%，酒店、酒吧、导游给少量。巴扎里砍价是常态。"]],["🏙","代表城市·景点",["**伊斯坦布尔** — 圣索菲亚、蓝色清真寺、托普卡帕宫、博斯普鲁斯游船、大巴扎","**卡帕多奇亚** — 热气球与峡谷","**棉花堡** — 石灰华梯田"]],["⚠️","出行须知",["**清真寺在礼拜时间可能限制参观**，入内脱鞋，女性备好头巾。","景区注意扒手与出租车宰客，随身携带护照。"]]],"zh-TW":[["📱","交通·App",["伊斯坦堡用**伊斯坦堡卡**搭電車、地鐵、渡輪，機場搭機場巴士或地鐵。","城際搭國內線最快；搭計程車前先確認是否跳表或談好固定價。"]],["💳","支付·小費",["刷卡很普遍，但大巴扎、市場、路邊攤需**現金（里拉）**。","小費是習慣——餐廳10%，飯店、酒吧、導遊給少量。巴扎裡殺價是常態。"]],["🏙","代表城市·景點",["**伊斯坦堡** — 聖索菲亞、藍色清真寺、托普卡帕宮、博斯普魯斯遊船、大巴扎","**卡帕多奇亞** — 熱氣球與峽谷","**棉堡** — 石灰華梯田"]],["⚠️","行前須知",["**清真寺在禮拜時間可能限制參觀**，入內脫鞋，女性備好頭巾。","景區注意扒手與計程車哄抬，隨身攜帶護照。"]]]}},"FR":{"flag":"🇫🇷","name":{"ko":"프랑스","en":"France","ja":"フランス","zh-CN":"法国","zh-TW":"法國"},"sec":{"ko":[["📱","교통·필수 앱",["파리는 **메트로·RER**로 어디든 갑니다. CDG공항→시내는 RER B 약 35분, 오를리공항은 메트로·버스입니다.","기차표는 미리 살수록 싸고, 인기 명소는 **온라인 사전 예약**이 필수에 가깝습니다."]],["💳","결제·팁 문화",["카드가 소액도 통하고 현금은 거의 필요 없습니다.","**팁 없음** — 봉사료가 포함돼 있어 추가 팁은 반올림·선택입니다. 물은 “une carafe d'eau”라고 하면 무료입니다."]],["🏙","대표 도시·관광지",["**파리** — 에펠탑·루브르·몽마르트·노트르담, 베르사유 당일치기","**니스·프로방스** — 지중해 해변","**리옹·스트라스부르** — 미식과 구시가지"]],["⚠️","여행 전 주의사항",["메트로·관광지 **소매치기·가방 사기**가 많으니 소지품을 몸 앞에 두세요.","가게에 들어갈 때 “Bonjour” 인사를 하면 응대가 좋아지고, 8월 휴가철에는 영업시간이 달라질 수 있습니다."]]],"en":[["📱","Transport & apps",["In Paris the **Metro and RER** reach everywhere. CDG Airport to the city is about 35 min on RER B; Orly by metro/bus.","Book train tickets early for lower fares, and reserve popular sights **online in advance**."]],["💳","Payment & tipping",["Cards work even for small amounts and cash is rarely needed.","**No tipping** — service is included; rounding up is optional. Tap water is free if you ask for “une carafe d'eau”."]],["🏙","Cities & highlights",["**Paris** — Eiffel Tower, the Louvre, Montmartre, Notre-Dame, Versailles day trip","**Nice & Provence** — Riviera beaches","**Lyon & Strasbourg** — food and old quarters"]],["⚠️","Before you go",["**Pickpockets** and bag scams are common on the Metro and at sights — keep valuables in front.","Say “Bonjour” when entering a shop; opening hours can shift during the August holiday season."]]],"ja":[["📱","交通・アプリ",["パリは**メトロ・RER**でどこへでも。CDG空港→市内はRER Bで約35分、オルリー空港はメトロ・バス。","列車は早めに買うほど安く、人気の名所は**オンライン事前予約**がほぼ必須。"]],["💳","支払い・チップ",["カードは少額でも使え、現金はほとんど不要。","**チップなし** — サービス料込みで、端数調整は任意。水は「une carafe d'eau」と頼めば無料。"]],["🏙","主な都市・観光地",["**パリ** — エッフェル塔・ルーヴル・モンマルトル・ノートルダム、ヴェルサイユ日帰り","**ニース・プロヴァンス** — 地中海ビーチ","**リヨン・ストラスブール** — グルメと旧市街"]],["⚠️","旅行前の注意",["メトロや観光地での**スリ・詐欺**が多いので貴重品は体の前に。","店に入るときは“Bonjour”と挨拶すると応対が良く、8月のバカンス期は営業時間が変わることも。"]]],"zh-CN":[["📱","交通·应用",["巴黎靠**地铁和RER**哪里都能到。戴高乐机场到市区乘RER B约35分钟，奥利机场乘地铁/公交。","火车票越早买越便宜，热门景点几乎必须**网上提前预约**。"]],["💳","支付·小费",["刷卡连小额也行，现金很少用得上。","**不收小费**——服务费已含，凑整随意。想喝免费水可说“une carafe d'eau”。"]],["🏙","代表城市·景点",["**巴黎** — 埃菲尔铁塔·卢浮宫·蒙马特·圣母院，凡尔赛一日游","**尼斯·普罗旺斯** — 地中海海滩","**里昂·斯特拉斯堡** — 美食与老城"]],["⚠️","出行须知",["地铁和景区**扒手、骗局**多，贵重物品放在身前。","进店先说“Bonjour”，8月假期期间营业时间可能变化。"]]],"zh-TW":[["📱","交通·App",["巴黎靠**地鐵和RER**哪裡都能到。戴高樂機場到市區搭RER B約35分鐘，奧利機場搭地鐵/公車。","火車票越早買越便宜，熱門景點幾乎必須**網路提前預約**。"]],["💳","支付·小費",["刷卡連小額也行，現金很少用得上。","**不收小費**——服務費已含，湊整隨意。想喝免費水可說“une carafe d'eau”。"]],["🏙","代表城市·景點",["**巴黎** — 艾菲爾鐵塔·羅浮宮·蒙馬特·聖母院，凡爾賽一日遊","**尼斯·普羅旺斯** — 地中海海灘","**里昂·史特拉斯堡** — 美食與老城"]],["⚠️","行前須知",["地鐵和景區**扒手、騙局**多，貴重物品放在身前。","進店先說“Bonjour”，8月假期期間營業時間可能變化。"]]]}},"GB":{"flag":"🇬🇧","name":{"ko":"영국","en":"United Kingdom","ja":"イギリス","zh-CN":"英国","zh-TW":"英國"},"sec":{"ko":[["📱","교통·필수 앱",["런던은 **컨택리스 카드·오이스터**로 튜브·버스 탑승(일일 상한 자동 적용). 히드로공항은 엘리자베스선·피카딜리선·히드로익스프레스.","도시 간은 기차·코치, 미리 예약하면 크게 쌉니다."]],["💳","결제·팁 문화",["파운드 카드·컨택리스가 거의 다 되고 현금은 드뭅니다.","팁은 관례 — 레스토랑 10~15%(봉사료 포함 여부 확인), 택시는 10% 정도 반올림."]],["🏙","대표 도시·관광지",["**런던** — 빅벤·웨스트민스터, 대영박물관(무료), 타워브리지·런던탑, 노팅힐·캠든 마켓","**에든버러** — 성과 구시가지","**옥스퍼드·코츠월드** — 근교 당일치기"]],["⚠️","여행 전 주의사항",["날씨가 자주 변해 **우산·겉옷**을 챙기고, 횡단보도에서는 **왼쪽에서 오는 차**를 먼저 보세요(“LOOK RIGHT”).","다수 박물관·미술관이 무료지만 인기 전시는 예약이 필요하고, 카드 대면결제·비밀번호를 확인하세요."]]],"en":[["📱","Transport & apps",["In London tap a **contactless card or Oyster** on the Tube and buses (a daily cap applies). From Heathrow use the Elizabeth line, Piccadilly line or Heathrow Express.","Between cities book trains or coaches early for big savings."]],["💳","Payment & tipping",["Pound cards and contactless work nearly everywhere; cash is rare.","Tipping is customary — 10–15% in restaurants (check if service is included), about 10% for taxis."]],["🏙","Cities & highlights",["**London** — Big Ben/Westminster, British Museum (free), Tower Bridge & Tower of London, Notting Hill & Camden markets","**Edinburgh** — castle and old town","**Oxford & the Cotswolds** — day trips"]],["⚠️","Before you go",["Weather changes fast — bring an **umbrella and a layer**, and when crossing look **right first** for oncoming traffic.","Many museums are free but popular exhibitions need booking; check card PIN/contactless limits."]]],"ja":[["📱","交通・アプリ",["ロンドンは**タッチ決済カードかOyster**でチューブ・バスに乗車（1日上限あり）。ヒースローからはエリザベス線・ピカデリー線・ヒースロー・エクスプレス。","都市間は列車・長距離バスを早めに予約すると安くなります。"]],["💳","支払い・チップ",["ポンドのカード・タッチ決済はほぼどこでも可、現金はあまり使いません。","チップは習慣 — レストラン10〜15%（サービス料込みか確認）、タクシーは10%ほど。"]],["🏙","主な都市・観光地",["**ロンドン** — ビッグベン・ウェストミンスター、大英博物館（無料）、タワーブリッジ・ロンドン塔、ノッティングヒル・カムデン市場","**エディンバラ** — 城と旧市街","**オックスフォード・コッツウォルズ** — 日帰り"]],["⚠️","旅行前の注意",["天気が変わりやすいので**傘と上着**を、横断歩道では**右から来る車**を先に確認（“LOOK RIGHT”）。","多くの博物館は無料ですが人気展は予約が必要。カードの暗証番号・タッチ上限を確認。"]]],"zh-CN":[["📱","交通·应用",["伦敦用**感应银行卡或Oyster卡**乘地铁和公交（自动计入每日上限）。希思罗机场乘伊丽莎白线、皮卡迪利线或希思罗快线。","城际火车、长途客车提前买票可省很多。"]],["💳","支付·小费",["英镑卡和感应支付几乎到处可用，现金很少见。","小费是习惯——餐厅10~15%（确认是否含服务费），出租车约10%。"]],["🏙","代表城市·景点",["**伦敦** — 大本钟·威斯敏斯特、大英博物馆（免费）、塔桥·伦敦塔、诺丁山·卡姆登市集","**爱丁堡** — 城堡与老城","**牛津·科茨沃尔德** — 一日游"]],["⚠️","出行须知",["天气多变，带**雨伞和外套**；过马路先看**右侧来车**（“LOOK RIGHT”）。","许多博物馆免费但热门展览需预约；留意银行卡密码与感应限额。"]]],"zh-TW":[["📱","交通·App",["倫敦用**感應信用卡或Oyster卡**搭地鐵和公車（自動計入每日上限）。希斯洛機場搭伊莉莎白線、皮卡迪利線或希斯洛快線。","城際火車、長途巴士提早買票可省很多。"]],["💳","支付·小費",["英鎊卡和感應支付幾乎到處可用，現金很少見。","小費是習慣——餐廳10~15%（確認是否含服務費），計程車約10%。"]],["🏙","代表城市·景點",["**倫敦** — 大笨鐘·西敏寺、大英博物館（免費）、塔橋·倫敦塔、諾丁丘·肯頓市集","**愛丁堡** — 城堡與老城","**牛津·科茲窩** — 一日遊"]],["⚠️","行前須知",["天氣多變，帶**雨傘和外套**；過馬路先看**右側來車**（“LOOK RIGHT”）。","許多博物館免費但熱門展覽需預約；留意信用卡密碼與感應限額。"]]]}},"IT":{"flag":"🇮🇹","name":{"ko":"이탈리아","en":"Italy","ja":"イタリア","zh-CN":"意大利","zh-TW":"義大利"},"sec":{"ko":[["📱","교통·필수 앱",["로마는 메트로·트램·버스, 피우미치노공항→테르미니역 **레오나르도 익스프레스** 약 32분. 도시 간은 기차(트레니탈리아)가 편합니다.","콜로세움·바티칸 등 인기 유적은 **시간 지정 사전 예약**이 필수에 가깝습니다."]],["💳","결제·팁 문화",["카드가 대부분 되지만 작은 식당·시장·노점은 현금(유로)도 준비하세요.","**팁 없음** — “coperto”(자리세)가 메뉴에 적혀 있을 수 있고, 봉사료는 포함이 기본입니다."]],["🏙","대표 도시·관광지",["**로마** — 콜로세움·포로로마노, 바티칸·시스티나 성당, 트레비분수·판테온","**피렌체** — 르네상스 미술","**베네치아** — 수상 교통 · **밀라노** — 패션·두오모"]],["⚠️","여행 전 주의사항",["관광지·메트로 **소매치기와 사기**가 많으니 가방을 몸 앞으로 두세요.","성당은 어깨·무릎을 가리세요. 8월은 더위와 휴가철, 낮에는 일부 상점이 문을 닫습니다."]]],"en":[["📱","Transport & apps",["Rome has metro, trams and buses; Fiumicino Airport to Termini is about 32 min on the Leonardo Express. Trains (Trenitalia) are best between cities.","Book timed tickets **in advance** for the Colosseum, Vatican and other popular sites."]],["💳","Payment & tipping",["Cards work almost everywhere, but carry some euro cash for small restaurants, markets and stalls.","**No tipping** — a “coperto” (cover charge) may be listed on the menu; service is included."]],["🏙","Cities & highlights",["**Rome** — Colosseum & Forum, Vatican & Sistine Chapel, Trevi Fountain & Pantheon","**Florence** — Renaissance art","**Venice** — water transport · **Milan** — fashion and the Duomo"]],["⚠️","Before you go",["**Pickpockets and scams** are common at sights and on the metro — keep bags in front.","Cover shoulders and knees in churches. August is hot and holiday season, with some shops closed midday."]]],"ja":[["📱","交通・アプリ",["ローマはメトロ・トラム・バス、フィウミチーノ空港→テルミニ駅は**レオナルド・エクスプレス**で約32分。都市間は列車（トレニタリア）が便利。","コロッセオ・バチカンなど人気名所は**時間指定の事前予約**がほぼ必須。"]],["💳","支払い・チップ",["カードはほぼ可ですが、小さなレストラン・市場・屋台はユーロ現金も用意。","**チップなし** — メニューに“coperto”（席料）がある場合があり、サービス料は込みが基本。"]],["🏙","主な都市・観光地",["**ローマ** — コロッセオ・フォロ・ロマーノ、バチカン・システィーナ礼拝堂、トレビの泉・パンテオン","**フィレンツェ** — ルネサンス美術","**ヴェネツィア** — 水上交通 · **ミラノ** — ファッションとドゥオーモ"]],["⚠️","旅行前の注意",["観光地やメトロは**スリ・詐欺**が多いのでカバンは体の前に。","教会では肩と膝を隠しましょう。8月は暑さとバカンス期で、日中は閉まる店もあります。"]]],"zh-CN":[["📱","交通·应用",["罗马有地铁、电车和公交，菲乌米奇诺机场到特米尼站乘**莱昂纳多快线**约32分钟。城际乘火车（Trenitalia）最方便。","斗兽场、梵蒂冈等热门景点几乎必须**预约指定时间**。"]],["💳","支付·小费",["刷卡很普遍，但小餐馆、市场、路边摊也备些欧元现金。","**不收小费**——菜单上可能有“coperto”（座位费），服务费已含。"]],["🏙","代表城市·景点",["**罗马** — 斗兽场·古罗马广场、梵蒂冈·西斯廷礼拜堂、特雷维喷泉·万神殿","**佛罗伦萨** — 文艺复兴艺术","**威尼斯** — 水上交通 · **米兰** — 时尚与大教堂"]],["⚠️","出行须知",["景区和地铁**扒手、骗局**多，包放在身前。","进教堂遮住肩和膝。8月炎热又是假期，部分商店中午关门。"]]],"zh-TW":[["📱","交通·App",["羅馬有地鐵、電車和公車，菲烏米奇諾機場到特米尼站搭**李奧納多快線**約32分鐘。城際搭火車（Trenitalia）最方便。","羅馬競技場、梵蒂岡等熱門景點幾乎必須**預約指定時間**。"]],["💳","支付·小費",["刷卡很普遍，但小餐館、市場、路邊攤也備些歐元現金。","**不收小費**——菜單上可能有“coperto”（座位費），服務費已含。"]],["🏙","代表城市·景點",["**羅馬** — 競技場·古羅馬廣場、梵蒂岡·西斯汀禮拜堂、特雷維噴泉·萬神殿","**佛羅倫斯** — 文藝復興藝術","**威尼斯** — 水上交通 · **米蘭** — 時尚與大教堂"]],["⚠️","行前須知",["景區和地鐵**扒手、騙局**多，包放在身前。","進教堂遮住肩和膝。8月炎熱又是假期，部分商店中午關門。"]]]}},"ES":{"flag":"🇪🇸","name":{"ko":"스페인","en":"Spain","ja":"スペイン","zh-CN":"西班牙","zh-TW":"西班牙"},"sec":{"ko":[["📱","교통·필수 앱",["바르셀로나는 메트로·버스, 공항은 공항버스·메트로·기차. 도시 간은 **렌페(AVE 고속열차)**가 빠릅니다.","인기 명소(사그라다파밀리아·구엘공원 등)는 시간 지정 사전 예약이 필수입니다."]],["💳","결제·팁 문화",["카드가 대부분 되고, 작은 바·노점은 현금(유로)을 준비하세요.","**팁 없음/선택** — 봉사료 포함이 기본이라 반올림 정도면 충분합니다."]],["🏙","대표 도시·관광지",["**바르셀로나** — 사그라다파밀리아·구엘공원·고딕지구·람블라스","**마드리드** — 프라도 미술관·왕궁","**세비야·그라나다** — 알함브라·플라멩코"]],["⚠️","여행 전 주의사항",["람블라스·메트로 **소매치기**가 유명하니 가방·휴대폰을 조심하세요.","저녁 식사가 20~22시로 늦고 낮에는 시에스타로 문을 닫는 가게가 있어요."]]],"en":[["📱","Transport & apps",["Barcelona has metro and buses; the airport connects by bus, metro and train. **Renfe AVE high-speed trains** are best between cities.","Book timed tickets in advance for Sagrada Familia, Park Guell and other icons."]],["💳","Payment & tipping",["Cards work almost everywhere — bring some euro cash for small bars and stalls.","**No tipping / optional** — service is included, so rounding up is enough."]],["🏙","Cities & highlights",["**Barcelona** — Sagrada Familia, Park Guell, Gothic Quarter, La Rambla","**Madrid** — Prado Museum and Royal Palace","**Seville & Granada** — the Alhambra and flamenco"]],["⚠️","Before you go",["La Rambla and the metro are famous for **pickpockets** — watch bags and phones.","Dinner is late (20:00–22:00) and some shops close for the midday siesta."]]],"ja":[["📱","交通・アプリ",["バルセロナはメトロ・バス、空港は空港バス・メトロ・鉄道。都市間は**レンフェ（AVE高速列車）**が速いです。","サグラダ・ファミリアやグエル公園など人気名所は時間指定の事前予約が必須。"]],["💳","支払い・チップ",["カードはほぼ可。小さなバル・屋台用にユーロ現金も少し。","**チップなし／任意** — サービス料込みなので端数調整で十分。"]],["🏙","主な都市・観光地",["**バルセロナ** — サグラダ・ファミリア・グエル公園・ゴシック地区・ランブラス通り","**マドリード** — プラド美術館・王宮","**セビリア・グラナダ** — アルハンブラ宮殿・フラメンコ"]],["⚠️","旅行前の注意",["ランブラス通りやメトロは**スリ**で有名。カバンとスマホに注意。","夕食は20〜22時と遅く、昼はシエスタで閉まる店もあります。"]]],"zh-CN":[["📱","交通·应用",["巴塞罗那有地铁和公交，机场通机场巴士、地铁、火车。城际乘**Renfe AVE高铁**最快。","圣家堂、奎尔公园等热门景点必须提前预约指定时间。"]],["💳","支付·小费",["刷卡很普遍，小酒吧、路边摊备些欧元现金。","**不收小费/随意**——服务费已含，凑整即可。"]],["🏙","代表城市·景点",["**巴塞罗那** — 圣家堂·奎尔公园·哥特区·兰布拉大道","**马德里** — 普拉多美术馆·皇宫","**塞维利亚·格拉纳达** — 阿尔罕布拉宫·弗拉门戈"]],["⚠️","出行须知",["兰布拉大道和地铁**扒手**出名，注意包和手机。","晚餐很晚（20~22点），中午部分商店因午休关门。"]]],"zh-TW":[["📱","交通·App",["巴塞隆納有地鐵和公車，機場通機場巴士、地鐵、火車。城際搭**Renfe AVE高鐵**最快。","聖家堂、奎爾公園等熱門景點必須提前預約指定時間。"]],["💳","支付·小費",["刷卡很普遍，小酒吧、路邊攤備些歐元現金。","**不收小費/隨意**——服務費已含，湊整即可。"]],["🏙","代表城市·景點",["**巴塞隆納** — 聖家堂·奎爾公園·哥德區·蘭布拉大道","**馬德里** — 普拉多美術館·皇宮","**塞維亞·格拉納達** — 阿爾罕布拉宮·佛朗明哥"]],["⚠️","行前須知",["蘭布拉大道和地鐵**扒手**出名，注意包和手機。","晚餐很晚（20~22點），中午部分商店因午休關門。"]]]}},"US":{"flag":"🇺🇸","name":{"ko":"미국","en":"United States","ja":"アメリカ","zh-CN":"美国","zh-TW":"美國"},"sec":{"ko":[["📱","교통·필수 앱",["뉴욕은 **OMNY 컨택리스**로 지하철·버스, JFK는 에어트레인+지하철. LA는 **렌터카·우버**가 기본입니다.","도시마다 이동 거리가 길어 하루 일정을 권역별로 묶으세요."]],["💳","결제·팁 문화",["달러 카드가 기본이고, **팁이 필수적**입니다 — 레스토랑 15~20%, 택시 15~20%, 호텔·짐꾼 소액.","가격표에 세금이 별도로 붙어 계산서가 더 나옵니다."]],["🏙","대표 도시·관광지",["**뉴욕** — 타임스스퀘어·센트럴파크·자유의 여신상·브루클린브리지","**로스앤젤레스** — 할리우드·산타모니카·게티센터","**샌프란시스코·라스베이거스** — 서부 여행"]],["⚠️","여행 전 주의사항",["**여권(신분증)을 항상 소지**하고, 의료비가 매우 비싸 **여행자보험**을 권합니다.","ESTA·비자 요건을 출발 전 확인하고, 대도시 일부 지역은 밤에 다니지 마세요."]]],"en":[["📱","Transport & apps",["In New York tap **OMNY contactless** on subway and bus; from JFK take the AirTrain plus subway. In LA a **rental car or Uber** is the norm.","Distances are long — group each day by neighborhood."]],["💳","Payment & tipping",["US-dollar cards are standard, and **tipping is expected** — 15–20% at restaurants, 15–20% for taxis, a few dollars for hotel staff.","Sales tax is added at checkout, so the total is higher than the shelf price."]],["🏙","Cities & highlights",["**New York** — Times Square, Central Park, Statue of Liberty, Brooklyn Bridge","**Los Angeles** — Hollywood, Santa Monica, the Getty","**San Francisco & Las Vegas** — West Coast trips"]],["⚠️","Before you go",["**Carry your passport (ID) at all times**, and get **travel insurance** — medical care is very expensive.","Check ESTA/visa rules before flying and avoid some city districts at night."]]],"ja":[["📱","交通・アプリ",["ニューヨークは**OMNYタッチ決済**で地下鉄・バス、JFKからはエアトレイン＋地下鉄。LAは**レンタカーかUber**が基本。","移動距離が長いので、1日の予定は地区ごとにまとめましょう。"]],["💳","支払い・チップ",["ドルカードが基本で、**チップは必須級** — レストラン15〜20%、タクシー15〜20%、ホテル・ポーターに少額。","表示価格に税金が別添され、会計が高くなります。"]],["🏙","主な都市・観光地",["**ニューヨーク** — タイムズスクエア・セントラルパーク・自由の女神・ブルックリン橋","**ロサンゼルス** — ハリウッド・サンタモニカ・ゲッティ","**サンフランシスコ・ラスベガス** — 西海岸旅行"]],["⚠️","旅行前の注意",["**パスポート（身分証）を常に携帯**し、医療費が非常に高いので**海外旅行保険**を。","ESTA・ビザ要件を出発前に確認し、大都市の一部地域は夜に近づかない。"]]],"zh-CN":[["📱","交通·应用",["纽约用**OMNY感应支付**乘地铁、公交，JFK乘AirTrain+地铁。洛杉矶基本靠**租车或Uber**。","城市和景点间距离长，把每天的行程按区域安排。"]],["💳","支付·小费",["美元信用卡是常态，**小费是必须的**——餐厅15~20%、出租车15~20%、酒店和行李员给少量。","标价之外另加消费税，结账比标价高。"]],["🏙","代表城市·景点",["**纽约** — 时代广场·中央公园·自由女神像·布鲁克林大桥","**洛杉矶** — 好莱坞·圣莫尼卡·盖蒂中心","**旧金山·拉斯维加斯** — 西海岸之旅"]],["⚠️","出行须知",["**护照（身份证件）随身带**，医疗费极高，建议买**旅行保险**。","出发前确认ESTA/签证要求，大都市部分区域夜间不要去。"]]],"zh-TW":[["📱","交通·App",["紐約用**OMNY感應支付**搭地鐵、公車，JFK搭AirTrain+地鐵。洛杉磯基本靠**租車或Uber**。","城市和景點間距離長，把每天的行程按區域安排。"]],["💳","支付·小費",["美元信用卡是常態，**小費是必須的**——餐廳15~20%、計程車15~20%、飯店和行李員給少量。","標價之外另加消費稅，結帳比標價高。"]],["🏙","代表城市·景點",["**紐約** — 時代廣場·中央公園·自由女神像·布魯克林大橋","**洛杉磯** — 好萊塢·聖塔莫尼卡·蓋蒂中心","**舊金山·拉斯維加斯** — 西海岸之旅"]],["⚠️","行前須知",["**護照（身分證件）隨身帶**，醫療費極高，建議買**旅遊保險**。","出發前確認ESTA/簽證要求，大都市部分區域夜間不要去。"]]]}},"AU":{"flag":"🇦🇺","name":{"ko":"호주","en":"Australia","ja":"オーストラリア","zh-CN":"澳大利亚","zh-TW":"澳洲"},"sec":{"ko":[["📱","교통·필수 앱",["시드니는 **오팔카드·컨택리스**로 기차·버스·페리, 공항→서큘러키 기차 약 20분. 도시 간은 국내선 비행이 일반적입니다.","도심 주차비가 비싸 대중교통이 편리합니다."]],["💳","결제·팁 문화",["호주달러 카드·컨택리스가 거의 다 되고 현금은 드뭅니다.","**팁 없음/선택** — 봉사료가 포함돼 있어 반올림 정도면 충분합니다."]],["🏙","대표 도시·관광지",["**시드니** — 오페라하우스·하버브리지·본다이 해변, 블루마운틴 당일치기","**멜버른** — 카페·골목·그레이트오션로드","**케언즈·골드코스트** — 리프·테마파크"]],["⚠️","여행 전 주의사항",["**자외선이 매우 강해** 선크림·모자·선글라스가 필수이고, 계절이 한국과 반대입니다(12~2월 여름).","음식물·씨앗·식물은 **세관 신고** 대상(미신고 과태료)이고, 도시 간 거리가 멉니다."]]],"en":[["📱","Transport & apps",["In Sydney tap an **Opal card or contactless** on trains, buses and ferries; the airport to Circular Quay takes about 20 min by train. Domestic flights are standard between cities.","Parking is expensive downtown — public transport is easier."]],["💳","Payment & tipping",["Australian-dollar cards and contactless work almost everywhere; cash is rare.","**No tipping / optional** — service is included, so rounding up is fine."]],["🏙","Cities & highlights",["**Sydney** — Opera House, Harbour Bridge, Bondi Beach, Blue Mountains day trip","**Melbourne** — cafes, laneways, Great Ocean Road","**Cairns & Gold Coast** — reef and theme parks"]],["⚠️","Before you go",["**UV is extremely strong** — sunscreen, hat and sunglasses are essential; seasons are opposite to Korea (Dec–Feb summer).","Food, seeds and plants must be **declared to customs** (fines apply), and distances between cities are long."]]],"ja":[["📱","交通・アプリ",["シドニーは**Opalカード・タッチ決済**で電車・バス・フェリー、空港→サーキュラーキーは電車約20分。都市間は国内線が一般的。","都心の駐車場は高く、公共交通が便利です。"]],["💳","支払い・チップ",["豪ドルのカード・タッチ決済はほぼ可、現金は少なめ。","**チップなし／任意** — サービス料込みなので端数調整で十分。"]],["🏙","主な都市・観光地",["**シドニー** — オペラハウス・ハーバーブリッジ・ボンダイビーチ、ブルーマウンテン日帰り","**メルボルン** — カフェ・路地・グレートオーシャンロード","**ケアンズ・ゴールドコースト** — リーフ・テーマパーク"]],["⚠️","旅行前の注意",["**紫外線が非常に強い**ので日焼け止め・帽子・サングラスが必須。季節は日本と逆（12〜2月が夏）。","食品・種・植物は**税関申告**が必要で、都市間は距離が長いです。"]]],"zh-CN":[["📱","交通·应用",["悉尼用**Opal卡或感应支付**乘火车、公交、渡轮，机场到环形码头乘火车约20分钟。城际通常乘国内航班。","市中心停车贵，公共交通更方便。"]],["💳","支付·小费",["澳元卡和感应支付几乎通用，现金少见。","**不收小费/随意**——服务费已含，凑整即可。"]],["🏙","代表城市·景点",["**悉尼** — 歌剧院·海港大桥·邦迪海滩，蓝山一日游","**墨尔本** — 咖啡·小巷·大洋路","**凯恩斯·黄金海岸** — 大堡礁与主题乐园"]],["⚠️","出行须知",["**紫外线极强**，防晒霜、帽子、墨镜必备；季节与北半球相反（12~2月为夏）。","食品、种子、植物必须**向海关申报**（未申报会罚款），城市间距离很远。"]]],"zh-TW":[["📱","交通·App",["雪梨用**Opal卡或感應支付**搭火車、公車、渡輪，機場到環形碼頭搭火車約20分鐘。城際通常搭國內線。","市中心停車貴，大眾運輸更方便。"]],["💳","支付·小費",["澳幣卡和感應支付幾乎通用，現金少見。","**不收小費/隨意**——服務費已含，湊整即可。"]],["🏙","代表城市·景點",["**雪梨** — 歌劇院·港灣大橋·邦代海灘，藍山一日遊","**墨爾本** — 咖啡·小巷·大洋路","**凱恩斯·黃金海岸** — 大堡礁與主題樂園"]],["⚠️","行前須知",["**紫外線極強**，防曬乳、帽子、墨鏡必備；季節與北半球相反（12~2月為夏）。","食品、種子、植物必須**向海關申報**（未申報罰款），城市間距離很遠。"]]]}}};
function countryGuideLang(){return COUNTRY_GUIDE_LANGS.includes(lang)?lang:'en'}
function countryCodeOf(cityName){const inf=cityInfo(cityName);return COUNTRY_OF_CITY[inf&&inf.name]||COUNTRY_OF_CITY[String(cityName||'').trim()]||''}
function guideFmt(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}
function countryGuideCard(code){
 const g=COUNTRY_GUIDES[code];if(!g)return '';
 const gl=countryGuideLang();
 const name=(g.name[gl]||g.name.en||code);
 const tmpl=COUNTRY_GUIDE_TITLES[gl]||COUNTRY_GUIDE_TITLES.en;
 const title=((g.flag?g.flag+' ':'')+tmpl.replace('{n}',name)).trim();
 const secs=((g.sec[gl]||g.sec.en)||[]).map(([icon,t,items])=>`<div class="cg-sec"><h3><span class="cg-ico" aria-hidden="true">${icon}</span>${esc(t)}</h3><ul>${items.map(x=>`<li>${guideFmt(x)}</li>`).join('')}</ul></div>`).join('');
 return `<section class="card country-guide" lang="${esc(gl)}" aria-label="${esc(title)}"><h2 class="cg-title">${esc(title)}</h2><div class="cg-grid">${secs}</div></section>`;
}
function countryGuideHtml(){
 const codes=[];
 (state.dests||[]).filter(Boolean).forEach(d=>{const c=countryCodeOf(d);if(c&&COUNTRY_GUIDES[c]&&!codes.includes(c))codes.push(c)});
 return codes.map(countryGuideCard).join('');
}
function itineraryHtml(){
 normalizeState();
 const miss=missingFields();
 if(miss.length)return countryGuideHtml()+routeMapHtml()+`<div class="card"><h2>${t('itinerary')}</h2><div class="notice">${F('blankHint')}</div></div>`;
 if(!state.flightConfirmed){
  const dlist=(state.dests||[]).filter(Boolean);
  const outFromLbl=airportLabel(state.fromAirport,state.fromAirportCustom);
  const outToLbl=airportLabel(effectiveCode(state.outDestAirport,state.outDestAirportCustom,destDefaultCode(dlist[0])),state.outDestAirportCustom);
  const inFromLbl=airportLabel(effectiveCode(state.inFromAirport,state.inFromAirportCustom,destDefaultCode(dlist[dlist.length-1])),state.inFromAirportCustom);
  const inToLbl=airportLabel(state.inDestAirport,state.inDestAirportCustom);
  return countryGuideHtml()+routeMapHtml()+`<div class="card"><h2>${F('confirmFirst')}</h2><div class="notice">${F('confirmFirstText')}</div><p class="muted">${F('outboundFlight')} ${esc(outFromLbl)} ${esc(state.outDepTime)} → ${esc(outToLbl)} ${esc(state.outArrTime)} (${esc(airlineName(state.outAir))}) · ${F('inboundFlight')} ${esc(inFromLbl)} ${esc(state.inDepTime)} → ${esc(inToLbl)} ${esc(state.inArrTime)} (${esc(airlineName(state.inAir))})</p></div>`;
 }
 const A=allocateDays();
 const days=A.days, dests=A.dests, infos=A.infos, dayDest=A.dayDest, isVietnamRoute=A.isVietnamRoute;
 const disp=infos.map((inf,i)=>lang==='ko'?displayCity(dests[i]):dests[i]);
 const ko=lang==='ko';
 const outDep=timeMin(state.outDepTime,540),outArr=timeMin(state.outArrTime,750);
 const inDep=timeMin(state.inDepTime,1380),inArr=timeMin(state.inArrTime,330);
 const outFromLbl=airportLabel(state.fromAirport,state.fromAirportCustom);
 const outToLbl=airportLabel(effectiveCode(state.outDestAirport,state.outDestAirportCustom,destDefaultCode(dests[0])),state.outDestAirportCustom);
 const inFromLbl=airportLabel(effectiveCode(state.inFromAirport,state.inFromAirportCustom,destDefaultCode(dests[dests.length-1])),state.inFromAirportCustom);
 const inToLbl=airportLabel(state.inDestAirport,state.inDestAirportCustom);
 let html=countryGuideHtml()+routeMapHtml()+`<div class="card"><h2>${t('itinerary')}</h2><p class="muted">${esc(outFromLbl)} → ${disp.map(esc).join(' → ')} · ${state.date} · ${esc(tripSummary())} · ${esc(purposeLabels())}</p>`;
 html+=`<div class="overview"><h3>🗺 ${L('overview')}</h3><p class="route-line"><b>${L('routeAll')}:</b> ${esc(outFromLbl)} ✈ ${disp.map(esc).join(' → ')} ✈ ${esc(inToLbl)}</p>`;
 html+=`<p><b>✈ ${F('flightSummary')}:</b> ${F('outboundFlight')} ${fmtTime(outDep)} ${esc(outFromLbl)} → ${fmtTime(outArr)} ${esc(outToLbl)} (${esc(airlineName(state.outAir))}) · ${F('inboundFlight')} ${fmtTime(inDep)} ${esc(inFromLbl)} → ${fmtTime(inArr)} ${esc(inToLbl)} (${esc(airlineName(state.inAir))})${inArr<inDep?' · '+F('nextDay'):''}</p>`;
 html+=`<p><b>🎯 ${F('purposeReflect')}:</b> ${esc(purposeLabels())}</p>`;
  if(state.stayTypes.length)html+=`<p><b>🏨 ${ko?'선택한 숙소 유형':'Selected accommodation'}:</b> ${esc(stayLabels())} — ${ko?'아래 숙박시설 소개와 예약 숙소 비교를 선택한 유형 위주로 구성했습니다.':'Stay guidance and booking comparisons below focus on these types.'}</p>`;
 html+=routeNightsLine(ko);
 if(isVietnamRoute)html+=`<p>${esc(vietnamRouteText(ko))}</p>`;
 infos.forEach((inf,i)=>{html+=`<p><b>${esc(disp[i])}</b> — ${esc(pick(inf.intro))}</p>`});
 html+=`</div>`;
 for(let i=0;i<days;i++){
   const {di,dayInCity,cityDays}=dayDest[i]||{di:dests.length-1,dayInCity:0,cityDays:1};
   const inf=infos[di],dest=disp[di];
   const d=new Date(state.date+'T12:00:00');d.setDate(d.getDate()+i);
   const isFirst=i===0,isLast=i===days-1;
   const prevDi=i>0?dayDest[i-1].di:di,nextDi=i<days-1?dayDest[i+1].di:di;
   const isCityArrival=!isFirst&&prevDi!==di;
   const isCityLast=!isLast&&nextDi!==di;
   const spots=rotate(inf.spots,dayInCity*2,3).map(f=>esc(pick(f)));
   const foods=rotate(inf.foods,dayInCity,2).map(f=>esc(pick(f)));
   const transfer=isCityArrival?transferInfo(infos[prevDi],inf):null;
   const nextTransfer=isCityLast?transferInfo(inf,infos[nextDi]):null;
   let route=[],plan=[],special='';
   if(isVietnamRoute){
     if(i===1)special=ko?'닌빈에서는 짱안 보트투어 2~3시간, 항무아 전망대 일몰, 염소고기·꼼짜이 저녁을 핵심으로 잡았습니다.':'In Ninh Binh: 2–3 hour Trang An boat tour, Hang Mua sunset, and goat meat/com chay dinner.';
     if(i===2)special=hltIsDay()?(ko?'하롱베이 당일 유람선 + 풀빌라: 오전 유람선 승선 후 해산물 점심, 송솟 동굴·티톱섬·카약, 오후 하선 후 풀빌라 체크인·수영·휴식.':'Ha Long Bay day cruise + pool villa: board in the morning, seafood lunch, Sung Sot Cave & kayaking, then check in to the pool villa for a swim and rest.'):(ko?'하롱베이 크루즈 1박: 점심 후 승솟 동굴·티톱섬 또는 카약, 선상 석양과 오징어 낚시, 다음 날 일출 타이치를 즐깁니다.':'Ha Long overnight cruise: lunch, Sung Sot Cave/Ti Top or kayaking, sunset on deck, squid fishing and sunrise tai chi.');
     if(i===3)special=hltIsDay()?(ko?'풀빌라 체크아웃 후 하노이로 돌아와 마사지, 에그커피, 구시가지 미식으로 회복하는 날입니다.':'After checking out of the pool villa, return to Hanoi for massage, egg coffee and Old Quarter food recovery.'):(ko?'크루즈 하선 후 하노이로 돌아와 마사지, 에그커피, 구시가지 미식으로 회복하는 날입니다.':'After disembarking, return to Hanoi for massage, egg coffee and Old Quarter food recovery.');
   }
   if(isFirst){
     const exit=outArr+60,hotelAt=exit+airportTransferMins(inf);
     const checkNote=hotelAt<14*60?F('earlyCheckin'):(hotelAt>=21*60?F('lateCheckin'):(ko?'일반 체크인 시간대에 도착합니다.':'Arrival fits standard check-in hours.'));
     route=[`${fmtTime(outDep)} ${esc(outFromLbl)} ${L('depart')} (${esc(airlineName(state.outAir))})`,
       `${fmtTime(outArr)} ${esc(outToLbl)} ${L('arrive')}`,
       `${fmtTime(exit)} ${F('airportExit')}`,
       `${esc(pick(inf.move))}`,
       `${fmtTime(hotelAt)} ${F('hotelArrive')} — ${checkNote}`,
       hotelAt<=19*60?spots[0]:L('rest')];
     plan=[[fmtTime(outDep),`${F('outboundFlight')}: ${esc(outFromLbl)} → ${esc(outToLbl)} · ${esc(airlineName(state.outAir))}`],
       [fmtTime(outArr),`${esc(outToLbl)} ${L('arrive')} · ${F('airportExit')} ${fmtTime(exit)}`],
       [fmtTime(hotelAt),`${F('hotelArrive')} · ${checkNote}`],
       [L('evening'),hotelAt<=19*60?`${spots[0]} · ${L('dinner')}: ${foods[0]}`:`${L('dinner')}: ${foods[0]} · ${L('rest')}`]];
   }else if(isLast){
     const airportBy=inDep-180;
     const leave=airportBy-airportTransferMins(inf)-30;
     const sightUntil=leave-60;
     route=[`${L('checkout')} · ${ko?'짐 보관 또는 프런트 맡기기':'store luggage at front desk'}`,
       `${spots[0]} (${ko?'늦어도':'until'} ${fmtTime(sightUntil)})`,
       `${fmtTime(leave)} ${F('leaveHotel')} — ${esc(pick(inf.move))}`,
       `${fmtTime(airportBy)} ${F('airportBy')} · ${esc(inFromLbl)}`,
       `${fmtTime(inDep)} ${F('inboundFlight')} ${esc(inFromLbl)} ${L('depart')} (${esc(airlineName(state.inAir))})`,
       `${fmtTime(inArr)} ${esc(inToLbl)} ${L('arrive')}${inArr<inDep?' · '+F('nextDay'):''}`];
     plan=[[L('morning'),`${L('checkout')} · ${spots[0]} · ${ko?'마지막 기념품·카페':'last souvenirs/cafe'}`],
       [fmtTime(leave),`${F('leaveHotel')} (${ko?'항공 출발 3시간 전 공항 도착 기준 역산':'back-timed for airport arrival 3 hours before departure'})`],
       [fmtTime(airportBy),`${F('airportBy')} · ${esc(inFromLbl)}`],
       [fmtTime(inDep),`${F('inboundFlight')}: ${esc(inFromLbl)} → ${esc(inToLbl)} · ${esc(airlineName(state.inAir))} · ${fmtTime(inArr)} ${L('arrive')}`]];
   }else if(isCityArrival){
     const hlt=inf.name==='Ha Long Bay';
     const hltDay=hlt&&hltIsDay();
     const ltLabel=stayLabel(hltLandType());
     route=hlt?[
       `${esc(disp[prevDi])} ${L('checkout')}`,
       `${F('transfer')}: ${esc(disp[prevDi])} → ${esc(dest)} · ${esc(transfer.time)}`,
       hltDay?(ko?'당일 유람선 승선(투안차우 항구) · 해산물 점심':'Board day cruise at Tuan Chau Port · seafood lunch'):(ko?'크루즈 승선·선실 체크인·해산물 점심':'Board cruise, cabin check-in, seafood lunch'),
       hltDay?(ko?`유람선 하선 후 ${ltLabel} 체크인 · 전용 수영장`:`Disembark, check in to the ${ltLabel}`):(ko?'선상 석양·저녁·오징어 낚시':'Sunset on deck, dinner, squid fishing'),
       spots[0]]:[
       `${esc(disp[prevDi])} ${L('checkout')}`,
       `${F('transfer')}: ${esc(disp[prevDi])} → ${esc(dest)} · ${esc(transfer.time)}`,
       esc(transfer.text),
       `${L('checkin')}`,
       spots[0],spots[1]||L('rest')];
     plan=[[ko?'이동':'Transfer',`${esc(disp[prevDi])} → ${esc(dest)} · ${esc(transfer.time)}`],
       [L('afternoon'),`${L('checkin')} · ${spots[0]}`],
       [L('evening'),`${spots[1]||spots[0]} · ${L('dinner')}: ${foods[0]}`]];
     if(hlt&&hltDay)plan=[[ko?'이동':'Transfer',esc(transfer.time)],[ko?'오전':'Morning',ko?'당일 유람선 승선(투안차우 항구)·해산물 점심·송솟 동굴·카약':'Board day cruise (Tuan Chau Port), seafood lunch, Sung Sot Cave, kayaking'],[L('afternoon'),spots[1]||spots[0]],[L('evening'),ko?`유람선 하선 후 ${ltLabel} 체크인 · 전용 수영장·저녁`:`Disembark, check in to the ${ltLabel}, private pool & dinner`]];
     else if(hlt)plan=[[ko?'이동':'Transfer',esc(transfer.time)],[ko?'점심':'Lunch',ko?'크루즈 승선·선실 체크인·해산물 점심':'Board cruise, cabin check-in, seafood lunch'],[L('afternoon'),spots[1]||spots[0]],[L('evening'),ko?'선상 석양·저녁·오징어 낚시':'Sunset on deck, dinner, squid fishing']];
   }else{
     route=[L('hotel'),spots[0],`${L('lunch')}: ${foods[0]}`,spots[1]||spots[0],spots[2]||L('rest'),`${L('dinner')}: ${foods[1]||foods[0]}`,L('hotel')];
     plan=[[L('morning'),hasPurpose('healing')||hasPurpose('relaxation')?`${ko?'늦은 아침 식사 후':'Late breakfast, then'} ${spots[0]}`:spots[0]],
       [L('afternoon'),`${spots[1]||spots[0]} · ${L('lunch')}: ${foods[0]}${hasPurpose('healing')||hasPurpose('relaxation')?' · '+L('rest'):''}`],
       [L('evening'),`${spots[2]||L('rest')} · ${L('dinner')}: ${foods[1]||foods[0]}`]];
     if(inf.name==='Ha Long Bay'){
       if(hltIsDay()){
         plan=[[L('morning'),ko?'풀빌라에서 여유 있는 아침 · 전용 수영장 물놀이':'Relaxed breakfast & private pool at the villa'],
           [L('afternoon'),`${spots[0]} · ${L('lunch')}: ${foods[0]}`],
           [L('evening'),`${L('dinner')}: ${foods[1]||foods[0]}`]];
       }else{
         plan=[[L('morning'),ko?'선상 일출·타이치·아침 식사 후 카약':'Sunrise tai chi, breakfast, kayaking on board'],
           [L('afternoon'),ko?'선상 브런치 후 하선 · 이동 준비':'Brunch on board, disembark, prepare for transfer'],
           [L('evening'),`${L('dinner')}: ${foods[1]||foods[0]}`]];
       }
     }
   }
   let golfRound=false,golfCourse='',golfTip='',golfFee='';
   if(isGolfTrip()){const g=golfDayPlan(i,{isFirst,isLast,isCityArrival,inf,dest,spots,foods,outDep,outArr,inDep,inArr,outFromLbl,outToLbl,inFromLbl,inToLbl,transfer,e:esc});if(g){plan=g.plan;if(g.route)route=g.route;if(g.special)special=g.special;golfRound=g.round;golfCourse=g.course||'';golfTip=g.tip||'';golfFee=g.feeText||'';}}
   if(hasPurpose('food')&&!isFirst&&!isLast&&!golfRound)plan.splice(1,0,[ko?'간식·카페':'Snack/cafe',rotate(inf.foods,dayInCity+2,1).map(f=>esc(pick(f)))[0]]);
   if(hasPurpose('activity')&&!isFirst&&!isLast)plan.push([ko?'체험':'Experience',ko?`${spots[0]} 연계 투어·체험 예약 확인`:`Book/confirm an experience linked to ${spots[0]}`]);
   const purposeLines=purposeGuideLines(inf,foods,spots,{special});
   let stayText=isLast?L('noStay'):pick(inf.stay);
   if(!isLast&&inf.name==='Ha Long Bay'&&hltIsDay())stayText=ko?'육상 숙소는 바이채이 해변(프라이빗 풀빌라·리조트 밀집)이나 투안차우 항구 인근(유람선 승선 편리)이 편합니다. 유람선 승선장 픽업과 체크인 시간을 확인하세요.':'Land stays work best at Bai Chay Beach (pool villas & resorts) or near Tuan Chau Port (easy day-cruise boarding). Check pier pickup and check-in time.';
   const cst=isLast?'':cityStayType(inf.name||dest);
   if(!isLast&&cst)stayText=stayGuideLine(cst,dest)+' '+(ko?'추천 지역: ':'Recommended areas: ')+stayText;
   else if(!isLast&&state.stayTypes.length)stayText=state.stayTypes.map(k=>stayGuideLine(k,dest)).join(' ')+' '+(ko?'추천 지역: ':'Recommended areas: ')+stayText;
   if(inf.name==='Ha Long Bay'&&!isLast){
     stayText=hltIsDay()
       ? (ko?'하롱베이 당일 유람선 + '+stayLabel(hltLandType())+' 숙박 — ':'Ha Long Bay day cruise + '+stayLabel(hltLandType())+' stay — ')+stayText
       : (ko?'크루즈 선실 1박 — ':'Overnight cruise cabin — ')+stayText;
   }
   if(i===days-2&&!isLast)stayText+=' '+L('lastNight');
   if(nextTransfer)stayText+=` ${ko?'다음 날 이동':'Next transfer'}: ${esc(nextTransfer.time)}. ${esc(nextTransfer.text)}`;
   const foodExtra=hasPurpose('food')
     ?`<p><b>${ko?'아침·간식':'Breakfast/snacks'}:</b> ${rotate(inf.foods,dayInCity+2,2).map(f=>esc(pick(f))).join(' · ')}</p><p class="muted small">${ko?'인기 맛집은 예약·대기 시간을 확인하고, 길거리 음식은 회전율이 높은 가게를 고르세요.':'Check reservations/queues for popular spots; choose busy street-food stalls with high turnover.'}</p>`
     :`<p class="muted small">${rotate(inf.foods,dayInCity+2,2).map(f=>esc(pick(f))).join(' · ')}</p>`;
   if(!golfRound)plan=attachPlanLinks(plan,{i,days,isFirst,isLast,isCityArrival,inf,infos,dests,disp,di,prevDi,nextDi,transfer,ko});
   html+=`<article class="card day"><h3>${lang==='ko'?(i+1)+'일차':t('day')+' '+(i+1)} · ${d.toISOString().slice(0,10)} · ${esc(dest)}${cityDays>1?` <span class="muted small">(${dayInCity+1}/${cityDays})</span>`:''}</h3>
   <div class="day-plan">${plan.map(([when,what,links])=>`<div class="plan-row"><span class="plan-when">${when}</span><span>${what}${links&&links.length?' '+inlineLinksHtml(links):''}</span></div>`).join('')}</div>
   <div class="day-grid">
    <section class="day-box"><h4>📍 ${L('intro')} · ${esc(dest)}</h4><p>${esc(pick(inf.intro))}</p><p><b>${golfRound?(ko?'⛳ 오늘의 골프 코스':'⛳ Today’s golf course'):L('spots')}:</b> ${golfRound?golfCourse:spots.join(' · ')}</p>${golfRound?`<p class="small muted">${golfTip}</p><p class="small"><b>${ko?'그린피·캐디·카트 참고':'Green fee / caddie / cart ref.'}:</b> ${golfFee}</p>`:''}</section>
    <section class="day-box"><h4>🧭 ${L('route')}</h4><ol class="route-list">${route.map(r=>`<li>${r}</li>`).join('')}</ol></section>
    <section class="day-box"><h4>🍽 ${L('food')}</h4><p><b>${L('lunch')}:</b> ${foods[0]}</p><p><b>${L('dinner')}:</b> ${foods[1]||foods[0]}</p>${foodExtra}</section>
    <section class="day-box"><h4>🏨 ${L('stay')}</h4><p><b>${L('stayArea')}:</b> ${esc(stayText)}</p>${isLast?'':stayPicksHtml(inf,di,i)}</section>
    <section class="day-box"><h4>🎯 ${F('purposeBox')}</h4><ul class="route-list">${purposeLines.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
   </div></article>`;
 }
 const gb=golfBudgetInfo();
 const golfAdded=isGolfTrip()?Math.round((gb.gMin+gb.gMax)/2*gb.people):0;
 const est=state.budget||(state.people*state.nights*180000+golfAdded);
 html+=`<p><b>${t('estimate')} ${t('total')}: ${money(est)}</b> · ${t('perPerson')}: ${money(est/state.people)}${isGolfTrip()&&!state.budget&&golfAdded?` <span class="small muted">(${ko?'기본 경비 + 골프 라운드 참고 비용 포함':'incl. base costs + estimated golf round costs'})</span>`:''}</p>`;
 if(isGolfTrip()){html+=`<p class="small"><b>${golfBudgetLine(gb,ko)}</b></p>`;html+=golfPrepHtml();}
 html+=`<div class="notice">${F('planFirst')}</div></div>`;
 html+=bookingHtml();return html;
}
function buildShareUrl(){
 normalizeState();
 const hash=btoa(unescape(encodeURIComponent(JSON.stringify({lang,state}))));
 return location.origin+location.pathname+'#trip='+hash;
}
const APP_SHARE_URL='https://gilratan.github.io/travellab/';
function isShareAbort(e){return !!e&&(e.name==='AbortError'||e.code===20||/abort/i.test(String(e.message||'')))}
async function webShareOrCopy(data,fallbackText){
 if(typeof navigator!=='undefined'&&typeof navigator.share==='function'){
  try{await navigator.share(data);return 'shared'}
  catch(e){if(isShareAbort(e))return 'aborted'}
 }
 const text=fallbackText||data.url;
 const ok=await copyPlainText(text);
 if(ok){toast(t('shareCopied'));return 'copied'}
 prompt(t('shareNow'),text);
 return 'prompt';
}
function shareTripPayload(){
 normalizeState();
 const ko=lang==='ko';
 const A=allocateDays();
 const days=A.days,dests=A.dests,infos=A.infos,dayDest=A.dayDest;
 const disp=infos.map((inf,i)=>ko?displayCity(dests[i]):dests[i]);
 const nights=Number(state.nights)||0;
 const nd=ko?`${nights}박 ${days}일`:`${nights} ${nights===1?'night':'nights'}, ${days} ${days===1?'day':'days'}`;
 const fromCity=displayCity(state.from)||airportLabel(state.fromAirport,state.fromAirportCustom);
 const endDate=dateAdd(state.date,nights);
 const gb=golfBudgetInfo();
 const golfAdded=isGolfTrip()?Math.round((gb.gMin+gb.gMax)/2*gb.people):0;
 const est=state.budget||(state.people*state.nights*180000+golfAdded);
 const rnShare=resolveDestNights();const rawShare=[];state.dests.forEach((d,i)=>{if(d)rawShare.push(i)});
 const route=disp.map((x,i)=>x+' '+nightsText(rnShare[rawShare[i]]||0)).join(' → ');
 const title=`TravelLab · ${route} · ${nd}`;
 const lines=[];
 lines.push(`🗺 ${fromCity} → ${route} · ${nd} ${ko?'여행':'trip'}`);
 lines.push(`📅 ${state.date} ~ ${endDate} (${nd})`);
 lines.push(`👥 ${state.people}${ko?'명':''} · 🎯 ${purposeLabels()}`);
 lines.push(`💰 ${t('total')} ${money(est)} · ${t('perPerson')} ${money(est/state.people)}`);
 if(isGolfTrip())lines.push(golfBudgetLine(gb,ko));
 lines.push('');
 const roundIdx=isGolfTrip()?golfRoundDays(A,timeMin(state.inDepTime,1380)):[];
 for(let i=0;i<days;i++){
  const {di,dayInCity}=dayDest[i]||{di:dests.length-1,dayInCity:0};
  const inf=infos[di],dest=disp[di];
  const d=new Date(state.date+'T12:00:00');d.setDate(d.getDate()+i);
  const spots=rotate(inf.spots,dayInCity*2,2).map(f=>pick(f));
  const summary=roundIdx.includes(i)?`⛳ ${ko?'18홀 라운드':'18-hole round'} · ${golfCity(inf).courses}`:spots.join(' · ');
  lines.push(`• ${ko?(i+1)+'일차':'Day '+(i+1)} ${d.toISOString().slice(5,10)} ${dest}: ${summary}`);
 }
 lines.push('');
 lines.push(ko?'👉 전체 일정과 예약 링크는 링크를 열어 확인하세요.':'👉 Open the link for the full itinerary and booking links.');
 return {title,text:lines.join('\n'),url:buildShareUrl()};
}
async function copyPlainText(text){
 try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(text);return true}}catch(e){}
 try{
  const ta=document.createElement('textarea');
  ta.value=text;ta.setAttribute('readonly','');
  ta.style.position='fixed';ta.style.top='-1000px';ta.style.left='-1000px';ta.style.opacity='0';
  document.body.appendChild(ta);
  ta.focus();ta.select();ta.setSelectionRange(0,text.length);
  const ok=document.execCommand('copy');
  document.body.removeChild(ta);
  return !!ok;
 }catch(e){return false}
}
function itineraryPlainText(){
 normalizeState();
 const ko=lang==='ko';
 const T=ko?{period:'기간',people:'인원',cost:'예상 경비',purpose:'여행 목적',flights:'항공 일정',outbound:'가는 편',inbound:'오는 편',nextDay:'다음 날 도착',days:'일자별 일정',highlights:'오늘의 핵심 명소'}
  :{period:'Dates',people:'Travelers',cost:'Estimated cost',purpose:'Purpose',flights:'Flights',outbound:'Outbound',inbound:'Return',nextDay:'arrives next day',days:'Day-by-day itinerary',highlights:'Today’s highlights'};
 const A=allocateDays();
 const days=A.days,dests=A.dests,infos=A.infos,dayDest=A.dayDest,isVietnamRoute=A.isVietnamRoute;
 const disp=infos.map((inf,i)=>ko?displayCity(dests[i]):dests[i]);
 const outDep=timeMin(state.outDepTime,540),outArr=timeMin(state.outArrTime,750);
 const inDep=timeMin(state.inDepTime,1380),inArr=timeMin(state.inArrTime,330);
 const outFromLbl=airportLabel(state.fromAirport,state.fromAirportCustom);
 const outToLbl=airportLabel(effectiveCode(state.outDestAirport,state.outDestAirportCustom,destDefaultCode(dests[0])),state.outDestAirportCustom);
 const inFromLbl=airportLabel(effectiveCode(state.inFromAirport,state.inFromAirportCustom,destDefaultCode(dests[dests.length-1])),state.inFromAirportCustom);
 const inToLbl=airportLabel(state.inDestAirport,state.inDestAirportCustom);
 const fromCity=displayCity(state.from)||outFromLbl;
 const endDate=dateAdd(state.date,Number(state.nights)||0);
 const nights=Number(state.nights)||0;
 const nd=ko?`${nights}박 ${days}일`:`${nights} ${nights===1?'night':'nights'}, ${days} ${days===1?'day':'days'}`;
 const gbP=golfBudgetInfo();
 const golfAddedP=isGolfTrip()?Math.round((gbP.gMin+gbP.gMax)/2*gbP.people):0;
 const est=state.budget||(state.people*state.nights*180000+golfAddedP);
 const outLines=[];
 outLines.push(`🗺 ${fromCity} → ${disp.join(' → ')} · ${nd} ${ko?'여행':'trip'}`);
 outLines.push(`📅 ${T.period}: ${state.date} ~ ${endDate} (${nd})`);
 outLines.push(`👥 ${T.people}: ${state.people}${ko?'명':''}`);
 outLines.push(`💰 ${T.cost}: ${t('total')} ${money(est)} · ${t('perPerson')} ${money(est/state.people)}`);
 outLines.push(`🎯 ${T.purpose}: ${purposeLabels()}`);
 if(isGolfTrip())outLines.push(golfBudgetLine(gbP,ko));
 const flines=[];
 if(state.outDepTime||state.outArrTime){
  const al=state.outAir?' · '+airlineName(state.outAir):'';
  flines.push(`- ${T.outbound}: ${state.date||''} ${outFromLbl} ${fmtTime(outDep)} → ${outToLbl} ${fmtTime(outArr)}${(state.outArrTime&&outArr<outDep)?' ('+T.nextDay+')':''}${al}`);
 }
 if(state.inDepTime||state.inArrTime){
  const al=state.inAir?' · '+airlineName(state.inAir):'';
  flines.push(`- ${T.inbound}: ${endDate} ${inFromLbl} ${fmtTime(inDep)} → ${inToLbl} ${fmtTime(inArr)}${(state.inArrTime&&inArr<inDep)?' ('+T.nextDay+')':''}${al}`);
 }
 if(flines.length){outLines.push('');outLines.push(`✈ ${T.flights}`);flines.forEach(x=>outLines.push(x))}
 outLines.push('');outLines.push(`📆 ${T.days}`);
 for(let i=0;i<days;i++){
  const {di,dayInCity,cityDays}=dayDest[i]||{di:dests.length-1,dayInCity:0,cityDays:1};
  const inf=infos[di],dest=disp[di];
  const d=new Date(state.date+'T12:00:00');d.setDate(d.getDate()+i);
  const dateStr=d.toISOString().slice(0,10);
  const isFirst=i===0,isLast=i===days-1;
  const prevDi=i>0?dayDest[i-1].di:di,nextDi=i<days-1?dayDest[i+1].di:di;
  const isCityArrival=!isFirst&&prevDi!==di;
  const spots=rotate(inf.spots,dayInCity*2,3).map(f=>pick(f));
  const foods=rotate(inf.foods,dayInCity,2).map(f=>pick(f));
  const transfer=isCityArrival?transferInfo(infos[prevDi],inf):null;
  let plan=[];
  if(isFirst){
   const exit=outArr+60,hotelAt=exit+airportTransferMins(inf);
   const checkNote=hotelAt<14*60?F('earlyCheckin'):(hotelAt>=21*60?F('lateCheckin'):(ko?'일반 체크인 시간대에 도착합니다.':'Arrival fits standard check-in hours.'));
   plan=[[fmtTime(outDep),`${F('outboundFlight')}: ${outFromLbl} → ${outToLbl}${state.outAir?' · '+airlineName(state.outAir):''}`],
    [fmtTime(outArr),`${outToLbl} ${L('arrive')} · ${F('airportExit')} ${fmtTime(exit)}`],
    [fmtTime(hotelAt),`${F('hotelArrive')} · ${checkNote}`],
    [L('evening'),hotelAt<=19*60?`${spots[0]} · ${L('dinner')}: ${foods[0]}`:`${L('dinner')}: ${foods[0]} · ${L('rest')}`]];
  }else if(isLast){
   const airportBy=inDep-180;
   const leave=airportBy-airportTransferMins(inf)-30;
   plan=[[L('morning'),`${L('checkout')} · ${spots[0]} · ${ko?'마지막 기념품·카페':'last souvenirs/cafe'}`],
    [fmtTime(leave),`${F('leaveHotel')} (${ko?'항공 출발 3시간 전 공항 도착 기준 역산':'back-timed for airport arrival 3 hours before departure'})`],
    [fmtTime(airportBy),`${F('airportBy')} · ${inFromLbl}`],
    [fmtTime(inDep),`${F('inboundFlight')}: ${inFromLbl} → ${inToLbl}${state.inAir?' · '+airlineName(state.inAir):''} · ${fmtTime(inArr)} ${L('arrive')}${inArr<inDep?' · '+F('nextDay'):''}`]];
  }else if(isCityArrival){
   plan=[[ko?'이동':'Transfer',`${disp[prevDi]} → ${dest} · ${transfer.time}`],
    [L('afternoon'),`${L('checkin')} · ${spots[0]}`],
    [L('evening'),`${spots[1]||spots[0]} · ${L('dinner')}: ${foods[0]}`]];
   if(inf.name==='Ha Long Bay'){ if(hltIsDay())plan=[[ko?'이동':'Transfer',transfer.time],[ko?'오전':'Morning',ko?'당일 유람선 승선·해산물 점심·송솟 동굴·카약':'Board day cruise, seafood lunch, Sung Sot Cave, kayaking'],[L('afternoon'),spots[1]||spots[0]],[L('evening'),ko?`유람선 하선 후 ${stayLabel(hltLandType())} 체크인 · 저녁`:`Disembark, check in to the ${stayLabel(hltLandType())}, dinner`]]; else plan=[[ko?'이동':'Transfer',transfer.time],[ko?'점심':'Lunch',ko?'크루즈 승선·선실 체크인·해산물 점심':'Board cruise, cabin check-in, seafood lunch'],[L('afternoon'),spots[1]||spots[0]],[L('evening'),ko?'선상 석양·저녁·오징어 낚시':'Sunset on deck, dinner, squid fishing']]; }
  }else{
   plan=[[L('morning'),hasPurpose('healing')||hasPurpose('relaxation')?`${ko?'늦은 아침 식사 후':'Late breakfast, then'} ${spots[0]}`:spots[0]],
    [L('afternoon'),`${spots[1]||spots[0]} · ${L('lunch')}: ${foods[0]}${hasPurpose('healing')||hasPurpose('relaxation')?' · '+L('rest'):''}`],
    [L('evening'),`${spots[2]||L('rest')} · ${L('dinner')}: ${foods[1]||foods[0]}`]];
  }
  let golfRound=false,golfCourse='';
  if(isGolfTrip()){const g=golfDayPlan(i,{isFirst,isLast,isCityArrival,inf,dest,spots,foods,outDep,outArr,inDep,inArr,outFromLbl,outToLbl,inFromLbl,inToLbl,transfer,e:x=>x});if(g){plan=g.plan;golfRound=g.round;golfCourse=g.course||'';}}
  if(hasPurpose('food')&&!isFirst&&!isLast&&!golfRound)plan.splice(1,0,[ko?'간식·카페':'Snack/cafe',rotate(inf.foods,dayInCity+2,1).map(f=>pick(f))[0]]);
  if(hasPurpose('activity')&&!isFirst&&!isLast)plan.push([ko?'체험':'Experience',ko?`${spots[0]} 연계 투어·체험 예약 확인`:`Book/confirm an experience linked to ${spots[0]}`]);
  outLines.push('');
  outLines.push(`■ ${ko?(i+1)+'일차':'Day '+(i+1)} · ${dateStr} · ${dest}${cityDays>1?` (${dayInCity+1}/${cityDays})`:''}`);
  plan.forEach(([when,what])=>outLines.push(`- ${when}: ${what}`));
  outLines.push(golfRound?`⛳ ${ko?'오늘의 골프 코스':'Today’s golf course'}: ${golfCourse}`:`📍 ${T.highlights}: ${spots.join(' · ')}`);
 }
 return outLines.join('\n');
}
function cat(k){
 const C={
 ko:{flight:'✈ 항공권',hotel:'🏨 숙소',tour:'🎫 투어·입장권',car:'🚗 렌트카·공항 이동',esim:'📱 eSIM·유심',food:'🍽 음식점·맛집',gear:'🧳 여행 준비물',lowest:'최저가 예상',book:'클릭해서 예약',priceNote:'표시 가격은 예상 비교가이며, 실제 가격은 예약 페이지에서 확인하세요.'},
 en:{flight:'✈ Flights',hotel:'🏨 Hotels',tour:'🎫 Tours & Tickets',car:'🚗 Rental car & Transfers',esim:'📱 eSIM',food:'🍽 Restaurants',gear:'🧳 Travel gear',lowest:'Lowest estimate',book:'Tap to book',priceNote:'Prices shown are estimates. Check the booking page for the actual price.'},
 ja:{flight:'✈ 航空券',hotel:'🏨 宿泊',tour:'🎫 ツアー・チケット',car:'🚗 レンタカー・送迎',esim:'📱 eSIM',food:'🍽 レストラン',gear:'🧳 旅行用品',lowest:'最安値予想',book:'タップして予約',priceNote:'表示価格は目安です。実際の価格は予約ページでご確認ください。'},
 'zh-CN':{flight:'✈ 机票',hotel:'🏨 酒店',tour:'🎫 行程与门票',car:'🚗 租车与接送',esim:'📱 eSIM',food:'🍽 餐厅',gear:'🧳 旅行用品',lowest:'预计最低价',book:'点击预订',priceNote:'显示价格为估算，请在预订页面确认实际价格。'},
 'zh-TW':{flight:'✈ 機票',hotel:'🏨 飯店',tour:'🎫 行程與門票',car:'🚗 租車與接送',esim:'📱 eSIM',food:'🍽 餐廳',gear:'🧳 旅遊用品',lowest:'預估最低價',book:'點選預訂',priceNote:'顯示價格為估算，請在預訂頁面確認實際價格。'}
 };
 return (C[lang]||C.en)[k]||C.en[k];
}
function bookingHtml(){
 normalizeState();
 const dests=(state.dests||[]).filter(Boolean);
 const infos=dests.map(cityInfo);
 const destNames=infos.map(inf=>inf.name);
 const dest=destNames[0], q=encodeURIComponent(dest), date=state.date;
 const routeLabel=dests.map(d=>cityLabel(d)).join(' → ');
 const tripHost=lang==='ko'?'https://kr.trip.com':'https://www.trip.com';
 const tripQ=`Allianceid=11823883&SID=339054304&trip_sub3=D22593034`;
 const tripLocale={ko:'ko-KR',en:'en-US',ja:'ja-JP','zh-CN':'zh-CN','zh-TW':'zh-TW',es:'es-ES',fr:'fr-FR',de:'de-DE',it:'it-IT',pt:'pt-BR',vi:'vi-VN',th:'th-TH',id:'id-ID',ms:'ms-MY',fil:'fil-PH',ar:'ar',hi:'hi-IN',ru:'ru-RU',tr:'tr-TR',nl:'nl-NL'}[lang]||'en-US';
 const curCode=cur().cur;
 const klookLang={ko:'ko',ja:'ja','zh-CN':'zh-CN','zh-TW':'zh-TW',th:'th',vi:'vi',id:'id',ms:'ms',fil:'en',es:'es',fr:'fr',de:'de',it:'it',pt:'pt',nl:'nl',ru:'ru',ar:'ar',hi:'en',tr:'tr',en:'en'}[lang]||'en';
 const klook=(query)=>`https://affiliate.klook.com/redirect?aid=149854&aff_adid=1702548&k_site=${encodeURIComponent(`https://www.klook.com/${klookLang}/search/result/?query=${encodeURIComponent(query)}`)}`;
 const mrt=(query)=>`https://www.myrealtrip.com/search?q=${encodeURIComponent(query)}`;
 const ko=lang==='ko';
 const kq=(en,koQ)=>klook(ko?koQ:en);
 const base=(state.budget||state.people*state.nights*180000);
 const fromCode=effectiveCode(state.fromAirport,state.fromAirportCustom,'');
 const outToCode=effectiveCode(state.outDestAirport,state.outDestAirportCustom,destDefaultCode(dests[0]));
 const inFromCode=effectiveCode(state.inFromAirport,state.inFromAirportCustom,destDefaultCode(dests[dests.length-1]));
 const inToCode=effectiveCode(state.inDestAirport,state.inDestAirportCustom,'');
 const endDate=dateAdd(state.date,Number(state.nights)||0);
 const tripFlight=(dc,ac,dd)=>`${tripHost}/flights/?${tripQ}&dcity=${encodeURIComponent(dc)}&acity=${encodeURIComponent(ac)}&ddate=${dd}&triptype=ow&quantity=${state.people}&adult=${state.people}&locale=${encodeURIComponent(tripLocale)}&curr=${encodeURIComponent(curCode)}`;
 const tripFlightGeneric=()=>`${tripHost}/flights/?${tripQ}&triptype=ow&quantity=${state.people}&locale=${encodeURIComponent(tripLocale)}&curr=${encodeURIComponent(curCode)}`;
 const sky=(fc,tc,dd)=>(fc&&tc&&fc!==tc)?`https://www.skyscanner.net/transport/flights/${fc.toLowerCase()}/${tc.toLowerCase()}/${String(dd||'').replaceAll('-','').slice(2)}/?adults=${state.people}&cabinclass=economy&currency=${encodeURIComponent(curCode)}&locale=${encodeURIComponent(tripLocale)}`:`https://www.skyscanner.net/?adults=${state.people}&currency=${encodeURIComponent(curCode)}`;
 const tripHot=(city,ci,co,kw)=>`${tripHost}/hotels/list?${tripQ}&cityName=${encodeURIComponent(city)}${kw?'&keyword='+encodeURIComponent(city+' '+kw):''}&checkin=${ci}&checkout=${co}&adult=${state.people}`;
 const bookingHot=(city,ci,co,kw)=>`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(city+(kw?' '+kw:''))}&checkin=${ci}&checkout=${co}&group_adults=${state.people}&no_rooms=${Math.max(1,Math.ceil((Number(state.people)||1)/2))}`;
 const segs=staySegments();
 const hotelCats=()=>{
  if(!segs.length)return [];
  const factor={hotel:0.30,resort:0.36,poolVilla:0.42,ryokan:0.34,guesthouse:0.16,apartment:0.22,cruise:0.38,other:0.24};
  const segStayType=(s)=>{
   const n=cityInfo(s.city).name;
   if(n==='Ha Long Bay')return hltIsDay()?hltLandType():'cruise';
   const v=state.cityStay&&state.cityStay[n];
   return (v&&v!=='cruise')?v:(state.stayTypes[0]||'');
  };
  const anyCityStay=segs.some(s=>segStayType(s));
  const groups=[];
  if(!state.stayTypes.length&&!anyCityStay)groups.push('');
  else{
   const keys=[...state.stayTypes];
   segs.forEach(s=>{const t=segStayType(s);if(t&&t!=='cruise'&&!keys.includes(t))keys.push(t)});
   if(!keys.length)keys.push('');
   keys.forEach(k=>groups.push(k));
  }
  const landSegs=segs.filter(s=>segStayType(s)!=='cruise');
  const useSegs=landSegs.length?landSegs:segs;
  return groups.map(k=>{
   const term=k?staySearchTerm(k):'',label=k?stayLabel(k):'',f=k?(factor[k]||0.28):0.30;const rows=[];
   useSegs.forEach((s,i)=>{rows.push(['Trip.com · '+cityLabel(s.city)+(label?' '+label:'')+' · '+s.checkin+'~'+s.checkout, k?(i===0?base*f:base*f*0.55/(i+1)):(i===0?base*0.30:base*0.16/(i+1)), tripHot(s.city,s.checkin,s.checkout,term), true])});
   rows.push([k?'Agoda · '+label:'Agoda',base*f*0.93,'https://lpweb.kr/click.php?m=agoda&a=A100712856&l=0000',true]);
   useSegs.forEach((s,i)=>{rows.push(['Booking.com · '+cityLabel(s.city)+(label?' '+label:'')+' · '+s.checkin+'~'+s.checkout, k?(i===0?base*f*1.07:base*f*0.6/(i+1)):(i===0?base*0.32:base*0.17/(i+1)), bookingHot(s.city,s.checkin,s.checkout,term), false])});
   return [cat('hotel')+(label?' · '+label:''),rows];
  });
 };
 const flightRows=[];
 const fl=(name,price,url,aff)=>flightRows.push([name,price,url,aff]);
 if(fromCode&&outToCode){fl('Trip.com · '+F('outboundFlight'),base*0.34,tripFlight(fromCode,outToCode,date),true);fl('Skyscanner · '+F('outboundFlight'),base*0.36,sky(fromCode,outToCode,date),false)}
 if(inFromCode&&inToCode&&endDate){fl('Trip.com · '+F('inboundFlight'),base*0.33,tripFlight(inFromCode,inToCode,endDate),true);fl('Skyscanner · '+F('inboundFlight'),base*0.35,sky(inFromCode,inToCode,endDate),false)}
 if(!flightRows.length){fl('Trip.com',base*0.34,tripFlightGeneric(),true);fl('Skyscanner',base*0.36,sky('','',''),false)}
 if(dests.length>1){
  const AD=allocateDays();
  for(let k=1;k<dests.length;k++){
   const fc=cityIata(dests[k-1]),tc=cityIata(dests[k]);
   if(!fc||!tc||fc===tc)continue;
   const idx=AD.dayDest.findIndex(dd=>dd&&dd.di===k); if(idx<1)continue;
   const tdate=dateAdd(state.date,idx); if(!tdate)continue;
   const legLbl=cityLabel(dests[k-1])+' → '+cityLabel(dests[k]);
   fl('Trip.com · '+legLbl,base*0.12/(k+1),tripFlight(fc,tc,tdate),true);
   fl('Skyscanner · '+legLbl,base*0.13/(k+1),sky(fc,tc,tdate),false);
  }
 }
 if(lang==='ko')fl('MyRealTrip',base*0.37,mrt(cityLabel(dest)+' 항공권'),false);
 const cats=[
  [cat('flight'),flightRows],
  ...hotelCats(),
  [cat('tour'),[
   ...destNames.map((d,i)=>['Klook · '+cityLabel(d)+(ko?' 투어':''),base*0.08/(i+1),kq(d+' tour tickets',cityLabel(d)+' 투어'),true]),
   ...(lang==='ko'?destNames.map((d,i)=>['MyRealTrip · '+cityLabel(d),base*0.09/(i+1),mrt(cityLabel(d)+' 투어'),false]):[])
  ]],
  [cat('car'),[
   ...destNames.map((d,i)=>['Klook · '+cityLabel(d)+(ko?' 공항 픽업':' airport transfer'),base*0.04/(i+1),kq(d+' airport transfer',cityLabel(d)+' 공항 픽업'),true]),
   ...destNames.slice(0,-1).map((d,i)=>['Klook · '+cityLabel(d)+' → '+cityLabel(destNames[i+1])+(ko?' 리무진':''),base*0.05,kq(d+' to '+destNames[i+1]+' transfer',cityLabel(d)+' '+cityLabel(destNames[i+1])+' 리무진'),true]),
   ...(ko?[
    ...destNames.map((d,i)=>['MyRealTrip · '+cityLabel(d)+' 공항 픽업',base*0.045/(i+1),mrt(cityLabel(d)+' 공항 픽업'),false]),
    ...destNames.slice(0,-1).map((d,i)=>['MyRealTrip · '+cityLabel(d)+' → '+cityLabel(destNames[i+1])+' 리무진',base*0.055,mrt(cityLabel(d)+' '+cityLabel(destNames[i+1])+' 리무진'),false])
   ]:[]),
   ['Klook · '+(ko?cityLabel(dest)+' 렌터카':'Rental car'),base*0.06,kq(dest+' rental car',cityLabel(dest)+' 렌터카'),true]
  ]],
  [cat('esim'),[
   ['USIMSA',25000*state.people,'https://lpweb.kr/click.php?m=usimsa&a=A100712856&l=0000',true],
   ['Klook eSIM',27000*state.people,kq(dest+' eSIM',cityLabel(dest)+' eSIM'),true]
  ]],
  [cat('food'),[
   ...destNames.map((d,i)=>['Klook · '+cityLabel(d)+(ko?' 맛집 투어':''),base*(hasPurpose('food')?0.07:0.05)/(i+1),kq(d+' food tour restaurant',cityLabel(d)+' 맛집 투어'),true]),
   ...(lang==='ko'&&hasPurpose('food')?[['MyRealTrip · Food tour',base*0.08,mrt(cityLabel(dest)+' 맛집 투어'),false]]:[])
  ]]
 ];
 if(isGolfTrip()){
   const koB=lang==='ko';
   const rsB=golfRegionsFor();
   const jpB=rsB.includes('japan');
   const gItems=[];
   destNames.forEach(d=>{const g=golfCity(cityInfo(d));const avg=Math.round((g.fee[0]+g.fee[1])/2);gItems.push(['Klook · '+cityLabel(d)+(koB?' 골프 라운드 (1인·1회)':' golf round (per person/round)'),avg,kq(d+' golf round green fee',cityLabel(d)+' 골프 라운드'),true]);});
   if(koB)destNames.forEach(d=>{const g=golfCity(cityInfo(d));const avg=Math.round((g.fee[0]+g.fee[1])/2);gItems.push(['MyRealTrip · '+cityLabel(d)+' 골프',avg,mrt(cityLabel(d)+' 골프 라운드'),false]);});
   gItems.push(['Klook · '+cityLabel(dest)+(koB?' 공항↔골프장 픽업·이동':' airport↔golf course transfer'),Math.round(golfCity(infos[0]).fee[0]*0.25),kq(dest+' golf course airport transfer pickup',cityLabel(dest)+' 골프장 공항 픽업'),true]);
   gItems.push(['Trip.com · '+cityLabel(dest)+(koB?' 공항↔골프장·리조트 픽업':' airport↔golf course/resort transfer'),Math.round(golfCity(infos[0]).fee[0]*0.25),`${tripHost}/airport-transfers/?${tripQ}&keyword=${encodeURIComponent(dest+' golf')}&locale=${encodeURIComponent(tripLocale)}&curr=${encodeURIComponent(curCode)}`,true]);
   if(jpB){
     gItems.push(['Klook · '+cityLabel(dest)+(koB?' 골프장 렌터카·송영':' golf rental car / shuttle'),Math.round(golfCity(infos[0]).fee[0]*0.45),kq(dest+' golf rental car shuttle',cityLabel(dest)+' 골프 렌터카 셔틀'),true]);
     destNames.forEach(d=>gItems.push(['Trip.com · '+cityLabel(d)+(koB?' 온천·료칸 숙소':' onsen ryokan hotel'),Math.round(golfCity(cityInfo(d)).fee[0]*3.4),tripHot(d,date,endDate,'onsen ryokan'),true]));
   }else{
     destNames.forEach(d=>gItems.push(['Trip.com · '+cityLabel(d)+(koB?' 골프 리조트 숙소':' golf resort hotel'),Math.round(golfCity(cityInfo(d)).fee[0]*3.2),tripHot(d,date,endDate,'golf resort'),true]));
   }
   cats.splice(2,0,[koB?'⛳ 골프 라운드·픽업·리조트':'⛳ Golf rounds, pickups & resorts',gItems]);
 }
 if(destNames.includes('Ha Long Bay')){
   const hlb=segs.find(s=>cityInfo(s.city).name==='Ha Long Bay')||segs[0];
   const hci=hlb?hlb.checkin:date, hco=hlb?hlb.checkout:endDate;
   if(hltIsDay()){
     const lt=hltLandType(), ltLabel=stayLabel(lt);
     cats.splice(3,0,[lang==='ko'?'⛵ 하롱베이 당일 유람선 + 육지 숙소 · '+ltLabel:'⛵ Ha Long Bay day cruise + land stay · '+ltLabel,[
       ['Klook · '+(ko?'하롱베이 당일 유람선':'Ha Long Bay day cruise'),base*0.08,kq('Ha Long Bay day cruise','하롱베이 당일 유람선'),true],
       ...(lang==='ko'?[['MyRealTrip · 하롱베이 당일 유람선',base*0.09,mrt('하롱베이 당일 유람선'),false]]:[]),
       ['Trip.com · Ha Long Bay '+ltLabel,base*0.20,tripHot('Ha Long Bay',hci,hco,staySearchTerm(lt)),true]
     ]]);
   }else{
     cats.splice(3,0,[lang==='ko'?'🚢 하롱베이 크루즈 1박':'🚢 Ha Long Bay overnight cruise',[
       ['Klook · '+(ko?'하롱베이 크루즈 1박':'Ha Long Bay cruise'),base*0.18,kq('Ha Long Bay overnight cruise','하롱베이 크루즈 1박'),true],
       ...(lang==='ko'?[['MyRealTrip · 하롱베이 크루즈',base*0.20,mrt('하롱베이 크루즈 1박'),false]]:[]),
       ['Trip.com · Ha Long Bay',base*0.19,tripHot('Ha Long Bay',hci,hco,''),true]
     ]]);
   }
 }
 if(destNames.includes('Ninh Binh')){
   cats.splice(3,0,[lang==='ko'?'🛶 닌빈 짱안·항무아 투어':'🛶 Ninh Binh Trang An & Hang Mua tour',[
     ['Klook · '+(ko?'닌빈 짱안·항무아 투어':'Ninh Binh tour'),base*0.06,kq('Ninh Binh Trang An Hang Mua tour','닌빈 짱안 항무아 투어'),true],
     ...(lang==='ko'?[['MyRealTrip · 닌빈 투어',base*0.07,mrt('닌빈 짱안 항무아 투어'),false]]:[])
   ]]);
 }
 if(hasPurpose('activity'))cats.push([lang==='ko'?'🎢 액티비티·체험':'🎢 Activities & experiences',destNames.map((d,i)=>['Klook · '+cityLabel(d),base*0.07/(i+1),kq(d+' activity experience',cityLabel(d)+' 액티비티'),true])]);
 if(hasPurpose('healing')||hasPurpose('relaxation'))cats.push([lang==='ko'?'💆 힐링·마사지·스파':'💆 Healing, massage & spa',destNames.map((d,i)=>['Klook · '+cityLabel(d),base*0.04/(i+1),kq(d+' massage spa',cityLabel(d)+' 마사지 스파'),true])]);
 if(hasPurpose('shopping'))cats.push([lang==='ko'?'🛍 쇼핑·시장':'🛍 Shopping & markets',destNames.map((d,i)=>['Klook · '+cityLabel(d),base*0.04/(i+1),kq(d+' shopping market',cityLabel(d)+' 쇼핑 마켓'),true])]);
 if(lang==='ko')cats.push([cat('gear')+(isGolfTrip()?' · 골프 준비물 체크리스트 연계':''),[
   ['Coupang · 스마트폰 방수팩',15000,'https://link.coupang.com/a/jJOTXhf70u',true],
   ['Coupang · 해외여행 멀티 어댑터',12000,'https://link.coupang.com/a/jJOTXlWl3Y',true],
   ['Coupang · 여행용 압축 파우치',10000,'https://link.coupang.com/a/jJOTXtnIVU',true]
 ]]);
 const section=([title,rows])=>{
  const sorted=[...rows].sort((a,b)=>a[1]-b[1]);
  return `<section style="margin-top:18px"><h3>${title}</h3><div class="book-grid">${sorted.map(([name,price,url,aff],i)=>`<a class="book ${i===0?'featured':''}" href="${url}" target="_blank" rel="noopener noreferrer"><span class="tag ${aff?'':'general'}">${i===0?cat('lowest')+' · ':''}${aff?t('affiliate'):t('general')}</span><br><b>${esc(name)}</b><div style="font-size:1.25rem;font-weight:800;margin:6px 0">${money(price)}</div><div class="small muted">${esc(routeLabel)} · ${date} · ${esc(tripSummary())} · ${cat('book')}</div></a>`).join('')}</div></section>`;
 };
 const fromLbl=state.fromAirport==='CUSTOM'?airportLabel('CUSTOM',state.fromAirportCustom):airportLabel(fromCode,state.fromAirportCustom);
 const outToLbl=state.outDestAirport==='CUSTOM'?airportLabel('CUSTOM',state.outDestAirportCustom):airportLabel(outToCode,state.outDestAirportCustom);
 const inFromLbl=state.inFromAirport==='CUSTOM'?airportLabel('CUSTOM',state.inFromAirportCustom):airportLabel(inFromCode,state.inFromAirportCustom);
 const inToLbl=state.inDestAirport==='CUSTOM'?airportLabel('CUSTOM',state.inDestAirportCustom):airportLabel(inToCode,state.inDestAirportCustom);
 return `<div class="card"><h2>${F('bookingForPlan')} · ${t('booking')}</h2><p class="muted">${esc(routeLabel)} · ${date} · ${esc(tripSummary())} · ${esc(purposeLabels())}${state.stayTypes&&state.stayTypes.length?' · 🏨 '+esc(stayLabels()):''} · ✈ ${F('outboundFlight')} ${esc(fromLbl)} ${esc(state.outDepTime)} → ${esc(outToLbl)} ${esc(state.outArrTime)} / ${F('inboundFlight')} ${esc(inFromLbl)} ${esc(state.inDepTime)} → ${esc(inToLbl)} ${esc(state.inArrTime)}</p><div class="notice">${t('disclosure')} ${cat('priceNote')}</div>${cats.map(section).join('')}</div>`;
}
function savedList(){try{return JSON.parse(storageGet(LS_TRIPS)||'[]')||[]}catch(e){return[]}}
function savedHtml(){const list=savedList();if(!list.length)return '<p class="muted">-</p>';return list.map((s,i)=>{const destLbl=(s.dests||[]).filter(Boolean).map(d=>cityLabel(d)).join(' → ');const fromLbl=s.fromAirport?airportLabel(s.fromAirport,s.fromAirportCustom):displayCity(s.from||'');const meta=[s.date,esc(tripSummaryOf(s)),(s.purposes||[]).map(purposeLabel).join(' · '),s.outDepTime?`✈ ${s.outDepTime}→${s.outArrTime} / ${s.inDepTime}→${s.inArrTime}`:''].filter(Boolean).join(' · ');return `<div class="card"><b>${esc(fromLbl)} → ${esc(destLbl)}</b><div class="small muted">${meta}</div><div class="actions"><button class="secondary" data-load="${i}">${t('load')}</button><button class="danger" data-del="${i}">${t('del')}</button></div></div>`}).join('')}
function bind(){
document.querySelectorAll('.combo-input').forEach(inp=>{
 const wrap=inp.parentElement;
 const arrow=document.createElement('span');arrow.className='combo-arrow';arrow.textContent='▼';arrow.setAttribute('aria-hidden','true');wrap.appendChild(arrow);
 const list=document.createElement('div');list.className='combo-list';list.hidden=true;wrap.appendChild(list);
 const manual=wrap.querySelector('.combo-manual-input');
 const listBtn=wrap.querySelector('.combo-list-btn');
 // Pure-input split (iOS Safari / KakaoTalk in-app browser):
 // - .combo-input is ALWAYS a read-only select display / list opener and is never made editable.
 // - .combo-manual-input is a separate plain <input type="text" inputmode="text"> that starts hidden.
 //   It never gets readOnly, inputmode="none", a beforeinput guard, or a blur lock/hide timer, so
 //   tapping it on iOS always raises the virtual keyboard even when the synchronous focus right
 //   after "✏ 직접 입력" is refused by the browser.
 inp.type='text';inp.readOnly=true;inp.setAttribute('readonly','');inp.setAttribute('inputmode','none');
 const options=()=>inp.dataset.options==='airlines'
   ? [...AIRLINES,'VietJet Air','AirAsia X','Cebu Pacific','Philippine Airlines','Malaysia Airlines','Garuda Indonesia','Eastar Jet','Aero K'].map(a=>airlineName(a))
   : CITIES.map(c=>displayCity(c));
 const close=()=>{list.hidden=true};
 const enterManual=()=>{
   if(!manual)return;
   close();
   inp.dataset.prev=inp.value;
   manual.value='';
   inp.hidden=true;arrow.hidden=true;
   manual.hidden=false;if(listBtn)listBtn.hidden=false;
   wrap.classList.add('manual');
   // Focus synchronously inside the tap gesture so iOS may raise the keyboard right away.
   try{manual.focus({preventScroll:true});}catch(err){try{manual.focus();}catch(err2){}}
 };
 const exitManual=()=>{
   if(manual){manual.value='';manual.hidden=true;}
   if(listBtn)listBtn.hidden=true;
   inp.hidden=false;arrow.hidden=false;
   wrap.classList.remove('manual');
 };
 const commitManual=(text)=>{
   const prev=inp.dataset.prev||'';
   const next=String(text||'').trim()||prev;
   inp.value=next;
   exitManual();
   if(next!==prev)inp.dispatchEvent(new Event('change',{bubbles:true}));
 };
 if(manual){
   // Live sync: readForm()/generate always sees the typed value through the .combo-input.
   manual.addEventListener('input',()=>{inp.value=manual.value;});
   manual.addEventListener('keydown',e=>{
     if(e.isComposing||e.keyCode===229)return;
     if(e.key==='Enter'){e.preventDefault();const v=manual.value;manual.blur();commitManual(v);}
     else if(e.key==='Escape'){e.preventDefault();inp.value=inp.dataset.prev||inp.value;manual.blur();exitManual();}
   });
 }
 if(listBtn){
   listBtn.addEventListener('click',e=>{
     e.preventDefault();e.stopPropagation();
     if(manual&&!String(manual.value||'').trim())inp.value=inp.dataset.prev||inp.value;
     exitManual();
     show();
   });
 }
 const show=()=>{
   const items=options();
   const manualLabel=lang==='ko'?'✏ 직접 입력':'✏ Type manually';
   // Manual entry first: at the bottom of a long city list on mobile it is easy to miss.
   list.innerHTML=`<div class="combo-item combo-manual" role="option">${manualLabel}</div>`+items.map(o=>`<div class="combo-item" role="option">${esc(o)}</div>`).join('');
   list.hidden=false;list.scrollTop=0;
   list.querySelectorAll('.combo-item').forEach(item=>{
     const pick=e=>{
       e.preventDefault();e.stopPropagation();
       if(item.classList.contains('combo-manual')){enterManual();return;}
       inp.value=item.textContent;inp.dataset.prev=item.textContent;close();inp.blur();
       inp.dispatchEvent(new Event('change',{bubbles:true}));
     };
     item.addEventListener('click',pick);
   });
 };
 inp.addEventListener('click',e=>{
   e.preventDefault();
   if(list.hidden)show();else close();
 });
 inp.addEventListener('keydown',e=>{
   if(e.key==='Enter'||e.key===' '||e.key==='ArrowDown'){e.preventDefault();if(list.hidden)show();}
   else if(e.key==='Escape')close();
 });
 document.addEventListener('mousedown',e=>{if(!wrap.contains(e.target))close();});
 document.addEventListener('touchstart',e=>{if(!wrap.contains(e.target))close();},{passive:true});
});
 const resetDestAirports=()=>{state.outDestAirport='';state.outDestAirportCustom='';state.inFromAirport='';state.inFromAirportCustom='';state.outFlightPick='';state.inFlightPick='';state.flightConfirmed=false};
 $('#langSelect').onchange=e=>{readForm();lang=e.target.value;storageSet(LS_LANG,lang);render()};
 $('#addDest').onclick=()=>{addDestRaw('')};
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{removeDestAt(Number(b.dataset.remove))});
 document.querySelectorAll('[data-city]').forEach(b=>b.onclick=()=>{addDestRaw(b.dataset.city)});
 document.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.up);swapDestAt(i,i-1)});
 document.querySelectorAll('[data-down]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.down);swapDestAt(i,i+1)});
 document.querySelectorAll('[data-nminus]').forEach(b=>b.onclick=()=>{stepDestNights(Number(b.dataset.nminus),-1)});
 document.querySelectorAll('[data-nplus]').forEach(b=>b.onclick=()=>{stepDestNights(Number(b.dataset.nplus),1)});
 document.querySelectorAll('.stay-sel').forEach(el=>el.onchange=()=>{readForm();const i=Number(el.dataset.stay);const d=state.dests[i];if(!d)return;const nm=cityInfo(d).name;state.cityStay=state.cityStay||{};if(el.value)state.cityStay[nm]=el.value;else delete state.cityStay[nm];render()});
 const fc=$('#flightConfirmed'),gen=$('#generate');
 if(fc)fc.onchange=()=>{readForm();if(fc.checked&&(!state.outDepTime||!state.outArrTime||!state.inDepTime||!state.inArrTime)){fc.checked=false;state.flightConfirmed=false;toast(F('flightTimesMissing'));}else state.flightConfirmed=fc.checked;render()};
 document.querySelectorAll('.flight-time').forEach(el=>el.oninput=()=>{state.flightConfirmed=false;const f=$('#flightConfirmed');if(f)f.checked=false;const n=$('#flightNotice');if(n){n.textContent=F('confirmFirstText');n.hidden=false}});
 document.querySelectorAll('.airport-select').forEach(el=>el.onchange=()=>{readForm();state.outFlightPick='';state.inFlightPick='';state.flightConfirmed=false;render()});
 document.querySelectorAll('.flight-pick').forEach(el=>el.onchange=()=>{
   readForm();
   const dir=el.dataset.dir;
   const opt=flightOptions(dir).find(o=>o.airline+'|'+o.dep===el.value);
   if(opt){
     if(dir==='out'){state.outFlightPick=el.value;state.outAir=opt.airline;state.outDepTime=opt.dep;state.outArrTime=opt.arr;state.outTime=slotOf(opt.dep)}
     else{state.inFlightPick=el.value;state.inAir=opt.airline;state.inDepTime=opt.dep;state.inArrTime=opt.arr;state.inTime=slotOf(opt.dep)}
   }
   state.flightConfirmed=false;render();
 });
 document.querySelectorAll('.dest').forEach(el=>el.onchange=()=>{readForm();resetDestAirports();render()});
 const fromEl=$('#from');if(fromEl)fromEl.onchange=()=>{readForm();const code=originAirportFor(state.from);state.fromAirport=code;state.fromAirportCustom='';state.inDestAirport=code;state.inDestAirportCustom='';state.outFlightPick='';state.inFlightPick='';state.flightConfirmed=false;render()};
 const dateEl=$('#date'),nightsEl=$('#nights');
 const updateReturn=()=>{const hint=$('#returnHint');if(!hint)return;const dv=dateEl?dateEl.value:'',nv=nightsEl?nightsEl.value:'';const r=(dv&&nv!=='')?dateAdd(dv,Number(nv)||0):'';hint.textContent=F('returnDate')+': '+(r||'-')};
 if(dateEl)dateEl.oninput=updateReturn;if(nightsEl){nightsEl.oninput=updateReturn;nightsEl.onchange=()=>{readForm();refreshNightVals()}}
 const firstMissing=()=>{if(!state.from||!effectiveCode(state.fromAirport,state.fromAirportCustom,''))return $('#from');if(!(state.dests||[]).filter(Boolean).length)return document.querySelector('.dest');if(!state.date)return $('#date');if(state.nights===''||state.nights==null)return $('#nights');if(state.people===''||state.people==null)return $('#people');return null};
 if(gen)gen.onclick=()=>{readForm();const miss=missingFields();if(miss.length){toast(F('needFields')+miss.join(' · '));const el=firstMissing();if(el&&el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'center'});return}if(!state.outDepTime||!state.outArrTime||!state.inDepTime||!state.inArrTime){toast(F('flightTimesMissing'));return}if(!state.flightConfirmed){toast(F('confirmFirst'));const n=$('#flightNotice');if(n){n.hidden=false;if(n.scrollIntoView)n.scrollIntoView({behavior:'smooth',block:'center'})}return}render();const r=$('#result');if(r&&r.scrollIntoView)r.scrollIntoView({behavior:'smooth'})};
 $('#save').onclick=()=>{readForm();const miss=missingFields();if(miss.length){toast(F('needFields')+miss.join(' · '));return}const list=savedList();list.unshift(JSON.parse(JSON.stringify(state)));storageSet(LS_TRIPS,JSON.stringify(list.slice(0,30)));render();toast(t('savedMsg'))};
 $('#share').onclick=async()=>{readForm();const miss=missingFields();if(miss.length){toast(F('needFields')+miss.join(' · '));return}const url=buildShareUrl();history.replaceState(null,'','#trip='+url.slice(url.indexOf('#trip=')+6));const ok=await copyPlainText(url);if(ok)toast(t('copied'));else prompt(t('share'),url)};
 $('#copyPlan').onclick=async()=>{readForm();const miss=missingFields();if(miss.length){toast(F('needFields')+miss.join(' · '));return}if(!state.flightConfirmed){toast(F('confirmFirst'));return}const text=itineraryPlainText();const ok=await copyPlainText(text);if(ok)toast(t('copiedPlan'));else prompt(t('copyPlan'),text)};
 $('#shareNow').onclick=async()=>{readForm();const miss=missingFields();if(miss.length){toast(F('needFields')+miss.join(' · '));return}if(!state.flightConfirmed){toast(F('confirmFirst'));return}const data=shareTripPayload();history.replaceState(null,'','#trip='+data.url.slice(data.url.indexOf('#trip=')+6));await webShareOrCopy(data,data.url)};
 const appShareEl=$('#appShare');if(appShareEl)appShareEl.onclick=async()=>{const data={title:'TravelLab · '+t('subtitle'),text:t('appShareText'),url:APP_SHARE_URL};await webShareOrCopy(data,APP_SHARE_URL)};
 document.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>{state=Object.assign(defaultState(),savedList()[Number(b.dataset.load)]);normalizeState();render()});
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const list=savedList();list.splice(Number(b.dataset.del),1);storageSet(LS_TRIPS,JSON.stringify(list));render()});
}
function restoreHash(){if(location.hash.startsWith('#trip=')){try{const data=JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(6)))));if(data.state){state=Object.assign(defaultState(),data.state);normalizeState()}if(data.lang&&LANGS.some(l=>l.code===data.lang))lang=data.lang}catch(e){}}}
// ── 2026-12-27: 도시별 순서(▲▼)·박수(− +) 직접 조절, 숙소 형태·하롱베이 유람선 방식 선택, 추천 숙소·인라인 예약 링크, Leaflet+OSM 동선 지도 ──
const USIMSA_URL='https://lpweb.kr/click.php?m=usimsa&a=A100712856&l=0000';
const AGODA_AFF_URL='https://lpweb.kr/click.php?m=agoda&a=A100712856&l=0000';
// City coordinates (lat, lng) for the route map — Leaflet + OpenStreetMap, no API key.
const CITY_COORDS={
 'Seoul':[37.5665,126.9780],'Busan':[35.1796,129.0756],'Jeju':[33.4996,126.5312],'Tokyo':[35.6762,139.6503],'Osaka':[34.6937,135.5023],
 'Fukuoka':[33.5902,130.4017],'Okinawa':[26.2124,127.6809],'Naha':[26.2124,127.6809],'Sapporo':[43.0618,141.3545],'Miyazaki':[31.9077,131.4202],
 'Kyoto':[35.0116,135.7681],'Kobe':[34.6901,135.1955],'Taipei':[25.0330,121.5654],'Hong Kong':[22.3193,114.1694],'Macau':[22.1987,113.5439],
 'Shanghai':[31.2304,121.4737],'Beijing':[39.9042,116.4074],'Guangzhou':[23.1291,113.2644],'Shenzhen':[22.5431,114.0579],'Chengdu':[30.5728,104.0668],
 'Xi\'an':[34.3416,108.9398],'Qingdao':[36.0671,120.3826],'Dalian':[38.9140,121.6147],'Hangzhou':[30.2741,120.1551],'Xiamen':[24.4798,118.0894],
 'Chongqing':[29.5630,106.5516],'Bangkok':[13.7563,100.5018],'Koh Samui':[9.5120,100.0136],'Khao Lak':[8.6320,98.2460],'Pattaya':[12.9236,100.8825],
 'Chiang Mai':[18.7883,98.9853],'Phuket':[7.8804,98.3923],'Krabi':[8.0863,98.9063],'Da Nang':[16.0544,108.2022],'Hanoi':[21.0278,105.8342],
 'Ninh Binh':[20.2506,105.9745],'Ha Long Bay':[20.9101,107.1839],'Ho Chi Minh':[10.8231,106.6297],'Nha Trang':[12.2388,109.1967],'Phu Quoc':[10.2899,103.9840],
 'Da Lat':[11.9404,108.4583],'Siem Reap':[13.3671,103.8448],'Phnom Penh':[11.5564,104.9282],'Vientiane':[17.9757,102.6331],'Yangon':[16.8661,96.1951],
 'Ulaanbaatar':[47.8864,106.9057],'Manila':[14.5995,120.9842],'Cebu':[10.3157,123.8854],'Clark':[15.1859,120.5598],'Boracay':[11.9674,121.9248],
 'Davao':[7.1907,125.4553],'Kuala Lumpur':[3.1390,101.6869],'Kota Kinabalu':[5.9804,116.0735],'Singapore':[1.3521,103.8198],'Jakarta':[-6.2088,106.8456],
 'Bali':[-8.6705,115.2126],'Denpasar':[-8.6705,115.2126],'Manado':[1.4748,124.8421],'Labuan Bajo':[-8.4964,119.8877],'Delhi':[28.6139,77.2090],
 'Mumbai':[19.0760,72.8777],'Dubai':[25.2048,55.2708],'Istanbul':[41.0082,28.9784],'Paris':[48.8566,2.3522],'London':[51.5074,-0.1278],
 'Rome':[41.9028,12.4964],'Barcelona':[41.3874,2.1686],'Prague':[50.0755,14.4378],'Vienna':[48.2082,16.3738],'Zurich':[47.3769,8.5417],
 'Amsterdam':[52.3676,4.9041],'Frankfurt':[50.1109,8.6821],'Munich':[48.1351,11.5820],'Berlin':[52.5200,13.4050],'Madrid':[40.4168,-3.7038],
 'Lisbon':[38.7223,-9.1393],'Cairo':[30.0444,31.2357],'Cape Town':[-33.9249,18.4241],'New York':[40.7128,-74.0060],'Los Angeles':[34.0522,-118.2437],
 'San Francisco':[37.7749,-122.4194],'Seattle':[47.6062,-122.3321],'Chicago':[41.8781,-87.6298],'Honolulu':[21.3069,-157.8583],'Guam':[13.4443,144.7937],
 'Saipan':[15.1778,145.7509],'Sydney':[-33.8688,151.2093],'Melbourne':[-37.8136,144.9631],'Brisbane':[-27.4698,153.0251],'Auckland':[-36.8485,174.7633]
};
// Curated, verified popular stays per city and stay type: [name, Korean tag, English tag]. No prices are stored here.
const CITY_STAYS={
 'Seoul':{hotel:[['Signiel Seoul','잠실 롯데월드타워 · 스카이라인 뷰 5성','Jamsil, Lotte World Tower · skyline views 5★'],['The Shilla Seoul','장충동 남산 · 전통 그랜드 호텔','Jangchung-dong, Namsan · classic grand hotel']]},
 'Busan':{hotel:[['Park Hyatt Busan','해운대 마린시티 · 광안대교 뷰 5성','Haeundae Marine City · Gwangan Bridge views 5★'],['Signiel Busan','해운대 LCT · 오션뷰 5성','Haeundae LCT · ocean-view 5★']],resort:[['Hilton Busan','기장 해안 리조트','Gijang coastal resort']]},
 'Jeju':{resort:[['The Shilla Jeju','중문 관광단지 · 클래식 리조트','Jungmun resort area · classic resort'],['JW Marriott Jeju Resort & Spa','서귀포 절벽 위 오션뷰 리조트','Seogwipo clifftop ocean-view resort']],hotel:[['Grand Hyatt Jeju','제주시 드림타워 · 공항 가까움','Jeju City Dream Tower · near airport']]},
 'Tokyo':{hotel:[['Aman Tokyo','오테마치 타워 상층부 · 일본풍 스위트','Top floors of Otemachi Tower · ryokan-inspired suites'],['The Peninsula Tokyo','유라쿠초 · 긴자 도보권 5성','Yurakucho · walk to Ginza 5★'],['Park Hyatt Tokyo','니시신주쿠 · 2025년 12월 리뉴얼 오픈','Nishi-Shinjuku · reopened Dec 2025']]},
 'Osaka':{hotel:[['The Ritz-Carlton, Osaka','우메다 · 클래식 5성','Umeda · classic 5★'],['W Osaka','신사이바시 · 디자인 호텔','Shinsaibashi · design hotel'],['Zentis Osaka','기타구 · 감각적인 부티크','Kita-ku · contemporary boutique']]},
 'Fukuoka':{hotel:[['Grand Hyatt Fukuoka','하카타 · 캐널시티 옆 5성','Hakata · beside Canal City 5★'],['Hilton Fukuoka Sea Hawk','야후오쿠돔 인근 오션뷰','Oceanfront by Fukuoka Dome']]},
 'Okinawa':{resort:[['Hyatt Regency Seragaki Island, Okinawa','온나손 세라가키섬 리조트','Onna-son Seragaki Island resort'],['The Busena Terrace','부세나 곶 · 명문 비치 리조트','Cape Busena · legendary beach resort']]},
 'Sapporo':{hotel:[['JR Tower Hotel Nikko Sapporo','삿포로역 직결 · 전망 온천','Direct at JR Sapporo Station · onsen views'],['Hotel Sosei Sapporo MGallery','삿포로 팩토리 인접 부티크','By Sapporo Factory · boutique']]},
 'Miyazaki':{resort:[['Phoenix Seagaia Ocean Tower','피닉스 시가이아 · 전 객실 오션뷰(2025년 셰라톤에서 개명)','Phoenix Seagaia · all ocean-view rooms (renamed from Sheraton in 2025)']]},
 'Taipei':{hotel:[['Mandarin Oriental Taipei','쑹산 · 대형 5성','Songshan · grand 5★'],['W Taipei','신이구 · 타이베이 101 뷰','Xinyi · Taipei 101 views'],['Capella Taipei','쑹산 · 2025년 개관 럭셔리','Songshan · opened 2025 luxury']]},
 'Hong Kong':{hotel:[['The Peninsula Hong Kong','침사추이 · 1928년 헤리티지 5성','Tsim Sha Tsui · heritage 5★ since 1928'],['Rosewood Hong Kong','침사추이 워터프런트 · 하버뷰','Tsim Sha Tsui waterfront · harbour views'],['Mandarin Oriental Hong Kong','센트럴 · 클래식 5성','Central · classic 5★']]},
 'Shanghai':{hotel:[['The Peninsula Shanghai','와이탄 · 외탄 최상급 5성','The Bund · top-tier 5★'],['Waldorf Astoria Shanghai on the Bund','와이탄 · 옛 상하이클럽 건물','The Bund · historic Shanghai Club building'],['Capella Shanghai','옛 프랑스 조계지 · 스쿠먼 빌라','Former French Concession · shikumen villas']]},
 'Beijing':{hotel:[['Waldorf Astoria Beijing','왕푸징 · 자금성 도보권','Wangfujing · walk to Forbidden City'],['Rosewood Beijing','차오양 CBD · 5성','Chaoyang CBD · 5★'],['Aman Summer Palace','이화원 옆 · 고궁 정원 호텔','Beside Summer Palace · courtyard retreat']]},
 'Bangkok':{hotel:[['Mandarin Oriental Bangkok','차오프라야 강변 · 150년 전통 5성','Chao Phraya riverside · 150-year grand dame'],['Capella Bangkok','사톤 · 강변 빌라형 럭셔리','Sathorn · riverfront luxury'],['The Peninsula Bangkok','끌롱산 · 강변 5성','Khlong San · riverside 5★']]},
 'Da Nang':{resort:[['InterContinental Danang Sun Peninsula Resort','선반도 · 빌리지 리조트','Son Tra Peninsula · hillside resort'],['Hyatt Regency Danang Resort and Spa','미케 해변 · 패밀리 리조트','My Khe Beach · family resort']]},
 'Hanoi':{hotel:[['Sofitel Legend Metropole Hanoi','프렌치 쿼터 · 1901년 개관 5성','French Quarter · opened 1901, 5★'],['Peridot Grand Luxury Boutique Hotel','올드쿼터 · 루프탑 인피니티풀 5성','Old Quarter · rooftop infinity pool 5★'],['Apricot Hotel','호안끼엠 호수 앞 · 루프탑 바','Facing Hoan Kiem Lake · rooftop bar']]},
 'Ninh Binh':{resort:[['Tam Coc Garden Resort','땀꼭 · 논밭 전망 리조트','Tam Coc · rice-field resort'],['Emeralda Resort Tam Coc','짱안 · 리조트','Trang An · resort'],['Emeralda Resort Ninh Binh','반롱 습지 옆 리조트·스파','By Van Long wetland · resort & spa']],poolVilla:[['La Lua Resort Ninh Binh','응오트엉 · 카르스트 뷰 빌라','Ngo Thuong · villa resort with karst views']]},
 'Ha Long Bay':{poolVilla:[['Oakwood Ha Long','바이채이 해변 · 전 빌라 프라이빗 풀 (구 Premier Village Ha Long Bay Resort)','Bai Chay Beach · villas with private pools (formerly Premier Village Ha Long Bay Resort)'],['Vinpearl Resort & Spa Ha Long','레우섬 · 프라이빗 비치 리조트','Reu Island · private-beach resort']],resort:[['Vinpearl Resort & Spa Ha Long','레우섬 · 실내외 풀·프라이빗 비치','Reu Island · pools & private beach'],['Wyndham Legend Halong','바이채이 · 베이 뷰 5성','Bai Chay · bay-view 5★']],hotel:[['Wyndham Legend Halong','바이채이 · 베이 뷰 5성','Bai Chay · bay-view 5★'],['Paradise Suites Halong','투안차우섬 · 올스위트(크루즈 승선장 인근)','Tuan Chau Island · all-suite, near cruise pier']]},
 'Ho Chi Minh':{hotel:[['The Reverie Saigon','1군 응우옌후에 · 이탈리안 럭셔리','District 1 Nguyen Hue · Italian luxury'],['Park Hyatt Saigon','1군 람선광장 · 오페라하우스 앞','District 1 Lam Son Square · by the Opera House']]},
 'Manila':{hotel:[['Raffles Makati','마카티 · 스위트 5성','Makati · all-suite 5★'],['Conrad Manila','MOA · 베이뷰 5성','MOA complex · bay-view 5★'],['Okada Manila','엔터테인먼트 리조트','Integrated entertainment resort']]},
 'Cebu':{resort:[['Shangri-La Mactan, Cebu','막탄섬 · 프라이빗 비치 리조트','Mactan Island · private-beach resort'],['Crimson Resort and Spa Mactan','막탄 · 올풀빌라 리조트','Mactan · pool-villa resort']]},
 'Kuala Lumpur':{hotel:[['Mandarin Oriental, Kuala Lumpur','페트로나스 트윈타워 옆 5성','Beside Petronas Twin Towers 5★'],['Grand Hyatt Kuala Lumpur','KLCC · 트윈타워 뷰','KLCC · Twin Towers views'],['Banyan Tree Kuala Lumpur','KLCC · 스카이풀 5성','KLCC · sky-pool 5★']]},
 'Singapore':{hotel:[['Marina Bay Sands','마리나베이 · 인피니티풀','Marina Bay · infinity pool'],['Raffles Singapore','시청역 · 1887년 헤리티지','City Hall · heritage since 1887'],['Capella Singapore','센토사섬 · 리조트','Sentosa Island · resort']]},
 'Jakarta':{hotel:[['Park Hyatt Jakarta','멘텡 · 5성','Menteng · 5★'],['The Ritz-Carlton Jakarta, Pacific Place','SCBD · 5성','SCBD · 5★'],['Mandarin Oriental, Jakarta','중앙 자카르타 · 5성','Central Jakarta · 5★']]},
 'Bali':{resort:[['Four Seasons Resort Bali at Sayan','우붓 · 아융강 숲속 리조트','Ubud · Ayung river valley resort'],['Four Seasons Resort Bali at Jimbaran Bay','짐바란 만 · 프라이빗 풀빌라','Jimbaran Bay · private pool villas'],['AYANA Resort Bali','부킷반도 절벽 · 12개 풀','Bukit Peninsula clifftop · 12 pools']],poolVilla:[['Four Seasons Resort Bali at Jimbaran Bay','짐바란 만 · 전 빌라 프라이빗 풀','Jimbaran Bay · private-pool villas'],['AYANA Resort Bali','부킷반도 · 프라이빗 풀빌라','Bukit Peninsula · private pool villas']]},
 'Manado':{resort:[['Grand Luley Manado','통케이나 · 부나켄 다이빙 리조트','Tongkeina · Bunaken dive resort'],['Siladen Resort & Spa','실라덴섬 · 부나켄 국립공원 리조트','Siladen Island · Bunaken park resort']],hotel:[['Four Points by Sheraton Manado','시내 · 베이뷰 루프탑 풀','City center · bay-view rooftop pool'],['Aston Manado Hotel','수디르만 거리 · 시내 호텔','Jl. Sudirman · city hotel']]},
 'Labuan Bajo':{resort:[['AYANA Komodo Waecicu Beach','와에치쿠 해변 · 5성 리조트','Waecicu Beach · 5★ resort'],['Plataran Komodo Resort & Spa','와에치쿠 · 프라이빗 빌라','Waecicu · private villas'],['TA\'AKTANA Luxury Collection Resort','와에라나 해변 · 2024년 개관','Wae Rana Beach · opened 2024']],poolVilla:[['Sudamala Resort Komodo','페데 해변 · 프라이빗 풀빌라','Pede Beach · private pool villas']]},
 'Kota Kinabalu':{hotel:[['Hyatt Centric Kota Kinabalu','시내 · 루프탑 선셋 풀','City center · rooftop sunset pool'],['Le Méridien Kota Kinabalu','워터프런트 · 선셋 뷰','Waterfront · sunset views']],resort:[['Shangri-La Tanjung Aru, Kota Kinabalu','탄중아루 해변 · 프라이빗 비치','Tanjung Aru Beach · private beach'],['The Magellan Sutera Resort','수테라하버 · 리조트','Sutera Harbour · resort']]},
 'Koh Samui':{resort:[['Four Seasons Resort Koh Samui','라엠야이 · 전 빌라 프라이빗 풀','Laem Yai · all-villa private pools'],['Banyan Tree Samui','라마이 · 프라이빗 베이 풀빌라','Lamai · private-bay pool villas'],['W Koh Samui','매남 해변 · 디자인 리조트','Mae Nam Beach · design resort']],poolVilla:[['Banyan Tree Samui','라마이 · 전 객실 프라이빗 풀','Lamai · every villa with private pool'],['Conrad Koh Samui','딸링응암 · 힐사이드 풀빌라','Taling Ngam · hillside pool villas']]},
 'Khao Lak':{resort:[['JW Marriott Khao Lak Resort & Spa','쿡칵 해변 · 라군 풀 리조트','Khuk Khak Beach · lagoon-pool resort'],['The Sarojin','쿡칵 · 56실 부티크 리조트','Khuk Khak · 56-residence boutique'],['Devasom Khao Lak','쿡칵 · 69실 비치 리조트','Khuk Khak · 69-room beach resort']],poolVilla:[['The Sarojin','쿡칵 · 풀 레지던스 보유','Khuk Khak · pool residences'],['Devasom Khao Lak','쿡칵 · 풀빌라 보유','Khuk Khak · pool villas']]},
 'Delhi':{hotel:[['The Leela Palace New Delhi','외교관 지구 · 팰리스 5성','Diplomatic Enclave · palatial 5★'],['The Imperial New Delhi','헤리티지 5성 · 1936년 개관','Heritage 5★ · opened 1936'],['ITC Maurya','외교관 지구 · 부카라 레스토랑','Diplomatic Enclave · home of Bukhara']]},
 'Dubai':{hotel:[['Jumeirah Burj Al Arab','부르즈 알 아랍 · 세일 모양 7성급','Burj Al Arab · sail-shaped icon'],['Atlantis The Royal','팜 주메이라 · 울트라 럭셔리 리조트','Palm Jumeirah · ultra-luxury resort'],['Jumeirah Al Naseem','마디나트 주메이라 · 비치 리조트','Madinat Jumeirah · beach resort']]},
 'Istanbul':{hotel:[['Çırağan Palace Kempinski Istanbul','보스포루스 해협 · 옛 오스만 궁전','Bosphorus · former Ottoman palace'],['Four Seasons Hotel Istanbul at the Bosphorus','보스포루스 · 5성','Bosphorus · 5★'],['The Peninsula Istanbul','카라쾨이 · 2023년 개관 5성','Karaköy · opened 2023, 5★']]},
 'Paris':{hotel:[['Ritz Paris','방돔 광장 · 1898년 5성','Place Vendôme · 5★ since 1898'],['Le Bristol Paris','포부르 생토노레 · 팔레스 5성','Faubourg Saint-Honoré · palace hotel'],['Hôtel Plaza Athénée','몽테뉴 거리 · 팔레스 5성','Avenue Montaigne · palace hotel']]},
 'London':{hotel:[['Claridge\'s','메이페어 · 5성','Mayfair · 5★'],['The Connaught','메이페어 · 5성','Mayfair · 5★'],['Raffles London at The OWO','화이트홀 · 옛 전쟁성 건물','Whitehall · Old War Office building']]},
 'Rome':{hotel:[['Hotel de Russie','판테온·스페인 광장 사이 · 5성','Between Piazza del Popolo & Spanish Steps · 5★'],['Bulgari Hotel Roma','캄푸스 마르티우스 · 2023년 개관','Campus Martius · opened 2023']]},
 'Barcelona':{hotel:[['W Barcelona','바르셀로네타 해변 · 세일 모양 5성','Barceloneta Beach · sail-shaped 5★'],['Hotel Arts Barcelona','포트 올림픽 · 오션뷰 5성','Port Olímpic · ocean-view 5★']]},
 'New York':{hotel:[['Aman New York','5번가 · 5성','Fifth Avenue · 5★'],['The Greenwich Hotel','트라이베카 · 부티크','Tribeca · boutique'],['The Mark','어퍼이스트사이드 · 5성','Upper East Side · 5★']]},
 'Los Angeles':{hotel:[['Fairmont Century Plaza','센추리시티 · 5성','Century City · 5★'],['Four Seasons Hotel Los Angeles at Beverly Hills','비벌리힐스 · 5성','Beverly Hills · 5★'],['L\'Ermitage Beverly Hills','비벌리힐스 · 올스위트','Beverly Hills · all-suite']]},
 'Sydney':{hotel:[['Park Hyatt Sydney','더 록스 · 오페라하우스 정면','The Rocks · facing the Opera House'],['Capella Sydney','서큘러 키 · 5성','Circular Quay · 5★'],['Shangri-La Sydney','더 록스 · 하버브리지 뷰','The Rocks · Harbour Bridge views']]},
 'Kyoto':{ryokan:[['Hiiragiya','나카교구 · 1818년 전통 료칸','Nakagyo · ryokan since 1818'],['Sowaka','히가시야마 · 모던 료칸','Higashiyama · modern ryokan']],hotel:[['Four Seasons Hotel Kyoto','히가시야마 · 연못 정원 호텔','Higashiyama · pond-garden hotel'],['Park Hyatt Kyoto','니넨자카 · 야사카탑 뷰','Ninenzaka · Yasaka Pagoda views']]},
 'Da Lat':{hotel:[['Dalat Palace Heritage Hotel','쑤언흐엉 호수 앞 · 1922년 프렌치 식민지풍','Overlooking Xuan Huong Lake · French colonial since 1922']]},
 'Phu Quoc':{resort:[['Regent Phu Quoc','롱비치 · 럭셔리 리조트','Long Beach · luxury resort'],['Park Hyatt Phu Quoc','남서 해안 · 2026년 12월 개관','Southwest coast · opened Dec 2026']],poolVilla:[['Park Hyatt Phu Quoc','프라이빗 풀빌라 54채','54 private pool villas'],['Regent Phu Quoc','빌라·풀빌라 보유','Villas & pool villas']]},
 'Phuket':{resort:[['Amanpuri','판세 해변 · 아만 첫 리조트','Pansea Beach · Aman\'s first resort']]}
};
const UI5={
 ko:{mapUnavailable:'지도를 불러오지 못했습니다. 아래 구글 지도 링크를 이용해 주세요.',orderUp:'도시 순서 위로',orderDown:'도시 순서 아래로',nightsMinus:'박수 줄이기',nightsPlus:'박수 늘리기',stayType:'숙소 형태',stayDefault:'선택 안 함(전체 유형)',cruiseOvernight:'🚢 선박 1박(크루즈 숙박)',cruiseDayPool:'⛵ 당일 유람선 + 풀빌라',cruiseDayHotel:'⛵ 당일 유람선 + 호텔',cruiseDayResort:'⛵ 당일 유람선 + 리조트',hltHint:'선박 1박 또는 당일 유람선 + 육지 숙소',nightsByCity:'숙박 배분',totalNights:'총',routeMapTitle:'여행 동선 지도',routeMapAria:'여행 동선 지도',routeMapNote:'① → ② → ③ 번호는 일정표의 도시 순서입니다. 마커를 누르면 도시 이름과 박수가 표시됩니다.',openGoogleMaps:'구글 지도에서 동선 열기',mapNoCoords:'지도에 표시할 도시 좌표를 찾지 못했습니다.',recommendedStays:'추천 숙소',cruiseBooking:'크루즈 예약',bookTrip:'Trip.com 예약',compareAgoda:'아고다 비교',agodaDeals:'아고다 최저가 제휴',tripSearch:'Trip.com 숙소 검색',bookingCompare:'Booking.com 비교',noCurated:'날짜·인원이 반영된 실시간 가격은 아래 예약 검색에서 확인하세요.',inlPickup:'🚗 공항 픽업 예약',inlTransfer:'🚐 리무진·차량 예약',inlDayCruise:'⛵ 당일 유람선 예약',inlCruise:'🚢 크루즈 1박 예약',inlTour:'🎫 데이투어·입장권',inlEsim:'📱 eSIM·유심 예약',hltOvernightShort:'크루즈 1박',hltDayShort:'당일 유람선+육지 숙소',guestN:'명'},
 en:{mapUnavailable:'Could not load the map. Please use the Google Maps link below.',orderUp:'Move city up',orderDown:'Move city down',nightsMinus:'One night less',nightsPlus:'One night more',stayType:'Stay type',stayDefault:'No preference (all types)',cruiseOvernight:'🚢 Overnight cruise (ship, 1 night)',cruiseDayPool:'⛵ Day cruise + pool villa',cruiseDayHotel:'⛵ Day cruise + hotel',cruiseDayResort:'⛵ Day cruise + resort',hltHint:'Choose an overnight ship or a day cruise + land stay',nightsByCity:'Nights by city',totalNights:'total',routeMapTitle:'Trip route map',routeMapAria:'Trip route map',routeMapNote:'Numbers ① → ② → ③ follow the city order in your itinerary. Tap a marker to see the city and nights.',openGoogleMaps:'Open this route in Google Maps',mapNoCoords:'No coordinates found for the selected cities.',recommendedStays:'Recommended stays',cruiseBooking:'Cruise booking',bookTrip:'Book on Trip.com',compareAgoda:'Compare on Agoda',agodaDeals:'Agoda deals (affiliate)',tripSearch:'Search stays on Trip.com',bookingCompare:'Compare on Booking.com',noCurated:'Check live prices for your dates and group size with the booking searches below.',inlPickup:'🚗 Airport pickup',inlTransfer:'🚐 Limousine / car',inlDayCruise:'⛵ Day cruise booking',inlCruise:'🚢 Overnight cruise booking',inlTour:'🎫 Day tour & tickets',inlEsim:'📱 eSIM',hltOvernightShort:'overnight cruise',hltDayShort:'day cruise + land stay',guestN:''},
 ja:{mapUnavailable:'地図を読み込めませんでした。下のGoogleマップのリンクをご利用ください。',orderUp:'都市を上へ',orderDown:'都市を下へ',nightsMinus:'泊数を減らす',nightsPlus:'泊数を増やす',stayType:'宿タイプ',stayDefault:'指定なし（全タイプ）',cruiseOvernight:'🚢 船上1泊（クルーズ泊）',cruiseDayPool:'⛵ 日帰りクルーズ＋プールヴィラ',cruiseDayHotel:'⛵ 日帰りクルーズ＋ホテル',cruiseDayResort:'⛵ 日帰りクルーズ＋リゾート',hltHint:'船上1泊か日帰りクルーズ＋陸上宿泊を選択',nightsByCity:'宿泊配分',totalNights:'合計',routeMapTitle:'旅行ルートマップ',routeMapAria:'旅行ルートマップ',routeMapNote:'① → ② → ③ の番号は旅程の都市順です。マーカーをタップすると都市名と泊数が表示されます。',openGoogleMaps:'Googleマップでルートを開く',mapNoCoords:'選択した都市の座標が見つかりません。',recommendedStays:'おすすめ宿',cruiseBooking:'クルーズ予約',bookTrip:'Trip.comで予約',compareAgoda:'Agodaで比較',agodaDeals:'Agoda最安値（提携）',tripSearch:'Trip.comで宿を検索',bookingCompare:'Booking.comで比較',noCurated:'日付・人数を反映した最新価格は下の予約検索でご確認ください。',inlPickup:'🚗 空港送迎を予約',inlTransfer:'🚐 リムジン・車移動',inlDayCruise:'⛵ 日帰りクルーズ',inlCruise:'🚢 船上1泊クルーズ',inlTour:'🎫 日帰りツアー・入場券',inlEsim:'📱 eSIM',hltOvernightShort:'船上1泊クルーズ',hltDayShort:'日帰りクルーズ＋陸上宿泊',guestN:'名'},
 'zh-CN':{mapUnavailable:'地图加载失败，请使用下方的谷歌地图链接。',orderUp:'城市上移',orderDown:'城市下移',nightsMinus:'减少一晚',nightsPlus:'增加一晚',stayType:'住宿类型',stayDefault:'不指定（全部类型）',cruiseOvernight:'🚢 船上1晚（游轮住宿）',cruiseDayPool:'⛵ 一日游船＋泳池别墅',cruiseDayHotel:'⛵ 一日游船＋酒店',cruiseDayResort:'⛵ 一日游船＋度假村',hltHint:'选择船上1晚或一日游船＋陆地住宿',nightsByCity:'住宿分配',totalNights:'共',routeMapTitle:'行程路线图',routeMapAria:'行程路线图',routeMapNote:'① → ② → ③ 数字与行程中的城市顺序一致。点击标记可查看城市与晚数。',openGoogleMaps:'在谷歌地图中打开路线',mapNoCoords:'未找到所选城市的坐标。',recommendedStays:'推荐住宿',cruiseBooking:'游轮预订',bookTrip:'在 Trip.com 预订',compareAgoda:'在 Agoda 比较',agodaDeals:'Agoda 最低价（联盟）',tripSearch:'在 Trip.com 搜索住宿',bookingCompare:'在 Booking.com 比较',noCurated:'请在下方预订搜索中查看含日期与人数的最新价格。',inlPickup:'🚗 机场接送预订',inlTransfer:'🚐 专车·豪华巴士',inlDayCruise:'⛵ 一日游船预订',inlCruise:'🚢 游轮过夜预订',inlTour:'🎫 一日游·门票',inlEsim:'📱 eSIM',hltOvernightShort:'游轮1晚',hltDayShort:'一日游船＋陆地住宿',guestN:'人'},
 'zh-TW':{mapUnavailable:'地圖載入失敗，請使用下方的 Google 地圖連結。',orderUp:'城市上移',orderDown:'城市下移',nightsMinus:'減少一晚',nightsPlus:'增加一晚',stayType:'住宿類型',stayDefault:'不指定（全部類型）',cruiseOvernight:'🚢 船上1晚（郵輪住宿）',cruiseDayPool:'⛵ 一日遊船＋泳池別墅',cruiseDayHotel:'⛵ 一日遊船＋飯店',cruiseDayResort:'⛵ 一日遊船＋度假村',hltHint:'選擇船上1晚或一日遊船＋陸地住宿',nightsByCity:'住宿分配',totalNights:'共',routeMapTitle:'行程路線圖',routeMapAria:'行程路線圖',routeMapNote:'① → ② → ③ 數字與行程中的城市順序一致。點選標記可查看城市與晚數。',openGoogleMaps:'在 Google 地圖中開啟路線',mapNoCoords:'找不到所選城市的座標。',recommendedStays:'推薦住宿',cruiseBooking:'郵輪預訂',bookTrip:'在 Trip.com 預訂',compareAgoda:'在 Agoda 比較',agodaDeals:'Agoda 最低價（聯盟）',tripSearch:'在 Trip.com 搜尋住宿',bookingCompare:'在 Booking.com 比較',noCurated:'請在下方預訂搜尋查看含日期與人數的最新價格。',inlPickup:'🚗 機場接送預訂',inlTransfer:'🚐 專車·豪華巴士',inlDayCruise:'⛵ 一日遊船預訂',inlCruise:'🚢 郵輪過夜預訂',inlTour:'🎫 一日遊·門票',inlEsim:'📱 eSIM',hltOvernightShort:'郵輪1晚',hltDayShort:'一日遊船＋陸地住宿',guestN:'人'}
};
function U(k){const D=UI5[lang]||UI5.en;const v=D&&D[k];return (v!==undefined&&v!==null)?v:(UI5.en[k]!==undefined?UI5.en[k]:k)}
function nightsText(n){n=Number(n)||0;if(lang==='ko')return n+'박';if(lang==='ja')return n+'泊';if(lang==='zh-CN'||lang==='zh-TW')return n+'晚';return n+' '+(n===1?'night':'nights')}
function hltStayRaw(){return (state.cityStay&&state.cityStay['Ha Long Bay'])||'cruise'}
function hltIsDay(){const v=hltStayRaw();return v==='dayPoolVilla'||v==='dayHotel'||v==='dayResort'}
function hltLandType(){const v=hltStayRaw();return v==='dayHotel'?'hotel':(v==='dayResort'?'resort':'poolVilla')}
function hltModeShort(){return hltIsDay()?U('hltDayShort'):U('hltOvernightShort')}
function cityStayType(cityName){
 const n=cityInfo(cityName).name;
 if(n==='Ha Long Bay')return hltIsDay()?hltLandType():'cruise';
 const v=state.cityStay&&state.cityStay[n];
 if(v&&STAY_TYPES.includes(v)&&v!=='cruise')return v;
 return (state.stayTypes&&state.stayTypes[0])||'';
}
function hasExplicitNights(){return Array.isArray(state.destNights)&&(state.dests||[]).some((d,i)=>d&&state.destNights[i]>0)}
function resolveDestNights(){
 const dests=state.dests||[];const res=dests.map(()=>0);const nonEmpty=dests.filter(Boolean);
 if(!nonEmpty.length)return res;
 if(hasExplicitNights()){dests.forEach((d,i)=>{if(d)res[i]=state.destNights[i]>0?state.destNights[i]:1});return res}
 const days=(Number(state.nights)||0)+1;
 if(days<2)return res;
 const auto=autoAllocate(nonEmpty,days);
 const rawIdx=[];dests.forEach((d,i)=>{if(d)rawIdx.push(i)});
 for(let i=0;i<days-1;i++){const x=auto.dayDest[i];if(x&&rawIdx[x.di]!==undefined)res[rawIdx[x.di]]++}
 return res;
}
function redistributeNights(total){
 const idxs=[];state.dests.forEach((d,i)=>{if(d)idxs.push(i)});const n=idxs.length;if(!n)return;
 const t=Math.max(n,Math.min(30*n,Math.round(Number(total)||n)));
 const weights=idxs.map(i=>Math.max(1,state.destNights[i]||1));const sumW=weights.reduce((a,b)=>a+b,0);
 const rem=t-n;const ideal=weights.map(w=>rem*w/sumW);const floor=ideal.map(x=>Math.floor(x));
 const left=rem-floor.reduce((a,b)=>a+b,0);
 const order=ideal.map((x,j)=>({j,frac:x-Math.floor(x)})).sort((a,b)=>b.frac-a.frac);
 const base=idxs.map(()=>1);floor.forEach((f,j)=>base[j]+=f);
 for(let k=0;k<left;k++)base[order[k%n].j]++;
 idxs.forEach((i,j)=>{state.destNights[i]=base[j]});
 state.destNights=state.dests.map((d,i)=>d?(state.destNights[i]||1):0);
 state.nights=idxs.reduce((a,i)=>a+state.destNights[i],0);
}
function nightPlanList(){const rn=resolveDestNights();const out=[];state.dests.forEach((d,i)=>{if(!d)return;const inf=cityInfo(d);out.push({name:inf.name,label:cityLabel(d),nights:rn[i],city:d})});return out}
function routeNightsLine(ko){
 if(!state.date||state.nights===''||state.nights==null)return '';
 const list=nightPlanList();if(list.length<2&&!hasExplicitNights())return '';
 const parts=list.map(x=>`${esc(x.label)} ${esc(nightsText(x.nights))}${x.name==='Ha Long Bay'?' ('+esc(hltModeShort())+')':''}`);
 const tot=Number(state.nights)||0;
 return `<p class="route-nights"><b>🛏 ${ko?'숙박 배분':'Nights by city'}:</b> ${parts.join(' → ')} · ${ko?`총 ${tot}박`:`${tot} ${tot===1?'night':'nights'} total`}</p>`;
}
function vietnamRouteText(ko){
 const list=nightPlanList();const s=list.map(x=>`${x.label} ${nightsText(x.nights)}`).join(' → ');
 if(ko){
  if(hltIsDay())return `${s} 동선으로, 도시 간 차량 이동 시간을 기준으로 짰습니다. 하롱베이는 당일치기 유람선 후 육지 숙소(${stayLabel(hltLandType())})에 묵고, 닌빈에서 하롱베이까지는 이동이 길어 아침 일찍 출발하는 것이 핵심입니다.`;
  return `${s} 동선으로, 도시 간 차량 이동 시간과 크루즈 체크인·하선 시간을 기준으로 짰습니다. 닌빈에서 하롱베이까지는 이동이 길어 아침 일찍 출발하는 것이 핵심입니다.`;
 }
 if(hltIsDay())return `Route: ${s}, timed around road transfers. In Ha Long Bay you take a day cruise and sleep on land (${stayLabel(hltLandType())}); the Ninh Binh to Ha Long leg is long, so an early start is essential.`;
 return `Route: ${s}, timed around road transfers and cruise check-in/disembarkation. The Ninh Binh to Ha Long leg is long, so an early start is essential.`;
}
function destRowsHtml(list){
 const rn=resolveDestNights();
 return list.map((d,i)=>{
  const inf=d?cityInfo(d):null;const nm=inf?inf.name:'';const nights=d?(rn[i]||0):0;const isHlt=nm==='Ha Long Bay';
  const stayVal=isHlt?hltStayRaw():((state.cityStay&&state.cityStay[nm])||'');
  const stayOpts=isHlt?[['cruise',U('cruiseOvernight')],['dayPoolVilla',U('cruiseDayPool')],['dayHotel',U('cruiseDayHotel')],['dayResort',U('cruiseDayResort')]]
   :[['',U('stayDefault')],...STAY_TYPES.filter(k=>k!=='cruise').map(k=>[k,stayLabel(k)])];
  const staySel=`<select class="stay-sel" data-stay="${i}" aria-label="${esc(U('stayType'))}">${stayOpts.map(([v,l])=>`<option value="${v}" ${stayVal===v?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
  const tools=d?`<div class="dest-tools">
    <span class="ord-ctl"><button type="button" class="ord-btn" data-up="${i}" ${i===0?'disabled':''} aria-label="${esc(U('orderUp'))}" title="${esc(U('orderUp'))}">▲</button><button type="button" class="ord-btn" data-down="${i}" ${i===list.length-1?'disabled':''} aria-label="${esc(U('orderDown'))}" title="${esc(U('orderDown'))}">▼</button></span>
    <span class="nights-ctl"><button type="button" class="n-btn" data-nminus="${i}" ${nights<=1?'disabled':''} aria-label="${esc(U('nightsMinus'))}" title="${esc(U('nightsMinus'))}">−</button><span class="n-val" aria-live="polite">${nights?esc(nightsText(nights)):'—'}</span><button type="button" class="n-btn" data-nplus="${i}" ${nights>=30?'disabled':''} aria-label="${esc(U('nightsPlus'))}" title="${esc(U('nightsPlus'))}">+</button></span>
    <span class="stay-ctl"><label class="stay-lbl">${esc(U('stayType'))}</label>${staySel}</span>${isHlt?`<small class="muted stay-hint">${esc(U('hltHint'))}</small>`:''}
   </div>`:'';
  return `<div class="dest-item" data-dest-item="${i}"><div class="dest-row">${comboHtml(`<input class="dest combo-input" data-options="cities" autocomplete="off" inputmode="none" readonly placeholder="${F('phDest')}" value="${esc(displayCity(d))}" data-i="${i}">`,'cities')}<button class="danger" data-remove="${i}">${t('remove')}</button></div>${tools}</div>`;
 }).join('');
}
function resetAirportsAfterDestChange(){state.outDestAirport='';state.outDestAirportCustom='';state.inFromAirport='';state.inFromAirportCustom='';state.outFlightPick='';state.inFlightPick='';state.flightConfirmed=false}
function addDestRaw(city){
 readForm();
 if(state.dests.length===1&&!state.dests[0])state.dests=[city];else state.dests.push(city);
 state.destNights=Array.isArray(state.destNights)?state.destNights:[];
 state.destNights.push(0);
 if(hasExplicitNights()){
  const idx=state.dests.length-1;state.destNights[idx]=1;
  let maxI=-1,maxV=1;state.dests.forEach((d,k)=>{if(k!==idx&&d&&(state.destNights[k]||0)>maxV){maxV=state.destNights[k];maxI=k}});
  if(maxI>=0)state.destNights[maxI]-=1;
  state.nights=state.destNights.reduce((a,b)=>a+b,0);
 }
 resetAirportsAfterDestChange();render();
}
function removeDestAt(i){
 readForm();
 state.dests.splice(i,1);if(Array.isArray(state.destNights))state.destNights.splice(i,1);
 if(!state.dests.length){state.dests=[''];state.destNights=[]}
 if(hasExplicitNights())state.nights=state.destNights.reduce((a,b)=>a+b,0);
 resetAirportsAfterDestChange();render();
}
function swapDestAt(i,j){
 readForm();const ds=state.dests;if(j<0||j>=ds.length||i<0||i>=ds.length)return;
 if(!hasExplicitNights()){const rn=resolveDestNights();state.destNights=ds.map((d,k)=>d?(rn[k]||1):0)}
 const tmp=ds[i];ds[i]=ds[j];ds[j]=tmp;
 if(Array.isArray(state.destNights)){const t2=state.destNights[i]||0;state.destNights[i]=state.destNights[j]||0;state.destNights[j]=t2}
 resetAirportsAfterDestChange();render();
}
function refreshNightVals(){const rn=resolveDestNights();document.querySelectorAll('.n-val').forEach((el,i)=>{const v=rn[i]||0;el.textContent=v?nightsText(v):'—'});const ni=document.getElementById('nights');if(ni&&state.nights!==''&&String(state.nights)!==ni.value)ni.value=state.nights}
function stepDestNights(i,delta){
 readForm();
 const rn=resolveDestNights();
 const auto=state.dests.map((d,k)=>d?(rn[k]||1):0);
 if(!hasExplicitNights())state.destNights=auto.slice();
 const cur=(state.destNights[i]>0?state.destNights[i]:auto[i])||1;
 const next=Math.max(1,Math.min(30,cur+delta));
 if(next===cur)return;
 state.destNights[i]=next;
 state.destNights=state.dests.map((d,k)=>d?(state.destNights[k]>0?state.destNights[k]:auto[k]):0);
 state.nights=state.destNights.reduce((a,b)=>a+b,0);
 render();
}
function klookLangOf(){return {ko:'ko',ja:'ja','zh-CN':'zh-CN','zh-TW':'zh-TW',th:'th',vi:'vi',id:'id',ms:'ms',fil:'en',es:'es',fr:'fr',de:'de',it:'it',pt:'pt',nl:'nl',ru:'ru',ar:'ar',hi:'en',tr:'tr',en:'en'}[lang]||'en'}
function klookLink(query){return `https://affiliate.klook.com/redirect?aid=149854&aff_adid=1702548&k_site=${encodeURIComponent(`https://www.klook.com/${klookLangOf()}/search/result/?query=${encodeURIComponent(query)}`)}`}
function mrtLink(query){return `https://www.myrealtrip.com/search?q=${encodeURIComponent(query)}`}
function tripLocaleOf(){return {ko:'ko-KR',en:'en-US',ja:'ja-JP','zh-CN':'zh-CN','zh-TW':'zh-TW',es:'es-ES',fr:'fr-FR',de:'de-DE',it:'it-IT',pt:'pt-BR',vi:'vi-VN',th:'th-TH',id:'id-ID',ms:'ms-MY',fil:'fil-PH',ar:'ar',hi:'hi-IN',ru:'ru-RU',tr:'tr-TR',nl:'nl-NL'}[lang]||'en-US'}
function tripHotUrl(city,ci,co,kw){
 const host=lang==='ko'?'https://kr.trip.com':'https://www.trip.com';
 const q='Allianceid=11823883&SID=339054304&trip_sub3=D22593034';
 const ad=Number(state.people)||1;
 return `${host}/hotels/list?${q}&cityName=${encodeURIComponent(city)}${kw?'&keyword='+encodeURIComponent(city+' '+kw):''}&checkin=${ci||''}&checkout=${co||''}&adult=${ad}&locale=${encodeURIComponent(tripLocaleOf())}&curr=${encodeURIComponent(cur().cur)}`;
}
function agodaSearchUrl(city,ci,co,kw){
 const ad=Number(state.people)||1;const rooms=Math.max(1,Math.ceil(ad/2));
 return `https://www.agoda.com/search?q=${encodeURIComponent(kw?kw+', '+city:city)}&checkIn=${ci||''}&checkOut=${co||''}&adults=${ad}&rooms=${rooms}&currency=${encodeURIComponent(cur().cur)}`;
}
function bookingSearchUrl(city,ci,co,kw){
 const ad=Number(state.people)||1;const rooms=Math.max(1,Math.ceil(ad/2));
 return `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(city+(kw?' '+kw:''))}&checkin=${ci||''}&checkout=${co||''}&group_adults=${ad}&no_rooms=${rooms}`;
}
function stayPicksResolved(inf,type){
 const cs=CITY_STAYS[inf&&inf.name];if(!cs)return {list:[],kind:'',matched:false};
 let kind='';
 if(type&&Array.isArray(cs[type])&&cs[type].length)kind=type;
 if(!kind){for(const k of ['hotel','resort','poolVilla','ryokan','apartment','guesthouse','other']){if(Array.isArray(cs[k])&&cs[k].length){kind=k;break}}}
 if(!kind){for(const k of Object.keys(cs)){if(Array.isArray(cs[k])&&cs[k].length){kind=k;break}}}
 return {list:(cs[kind]||[]).slice(0,2),kind,matched:!!type&&kind===type};
}
function stayPicksFor(inf,type){return stayPicksResolved(inf,type).list}
function stayPicksHeading(type,resolved){
 if(!type||type==='cruise')return U('recommendedStays');
 if(resolved&&resolved.matched)return U('recommendedStays')+' · '+stayLabel(type);
 if(resolved&&resolved.kind){const pre={ko:'추천',en:'Recommended',ja:'おすすめ','zh-CN':'推荐','zh-TW':'推薦'}[lang]||'Recommended';return pre+' '+stayLabel(resolved.kind)}
 return U('recommendedStays');
}
function stayPicksHtml(inf,di,dayIdx){
 const ko=lang==='ko';const name=inf.name;
 const segs=staySegments();const seg=segs.find(s=>s.di===di);
 const ci=seg?seg.checkin:(state.date?dateAdd(state.date,dayIdx):'');
 const co=seg?seg.checkout:(state.date?dateAdd(state.date,dayIdx+1):'');
 const nights=seg?seg.nights:1;
 const type=cityStayType(name)||'';
 const meta=ci&&co?`<span class="muted small">${ci}~${co} · ${esc(nightsText(nights))} · ${state.people||1}${esc(U('guestN'))}</span>`:'';
 if(name==='Ha Long Bay'&&!hltIsDay()){
  const cruiseQ=ko?'하롱베이 크루즈 1박':'Ha Long Bay overnight cruise';
  const chips=[
   `<a class="sp-chip aff" href="${klookLink(cruiseQ)}" target="_blank" rel="noopener noreferrer">🚢 Klook · ${ko?'하롱베이 크루즈 1박':'Ha Long Bay overnight cruise'}</a>`,
   ...(ko?[`<a class="sp-chip" href="${mrtLink('하롱베이 크루즈 1박')}" target="_blank" rel="noopener noreferrer">🚢 MyRealTrip · 하롱베이 크루즈 1박</a>`]:[]),
   `<a class="sp-chip aff" href="${tripHotUrl(name,ci,co,'')}" target="_blank" rel="noopener noreferrer">🔎 Trip.com · ${ko?'하롱베이 숙소 검색':'Ha Long Bay stays'}</a>`
  ].join('');
  return `<div class="stay-picks"><div class="sp-head">🚢 ${esc(U('cruiseBooking'))} ${meta}</div><div class="sp-chips">${chips}</div></div>`;
 }
 const resolved=stayPicksResolved(inf,type);
 const picks=resolved.list;
 const headLbl=stayPicksHeading(type,resolved);
 const cards=picks.map(p=>{
  const tag=pick([p[1]||'',p[2]||p[1]||'']);
  return `<div class="sp-card"><div class="sp-name">🏨 ${esc(p[0])}</div>${tag?`<div class="sp-tag">${esc(tag)}</div>`:''}<div class="sp-links"><a class="sp-btn primary" href="${tripHotUrl(name,ci,co,p[0])}" target="_blank" rel="noopener noreferrer">${esc(U('bookTrip'))} →</a><a class="sp-btn" href="${agodaSearchUrl(name,ci,co,p[0])}" target="_blank" rel="noopener noreferrer">${esc(U('compareAgoda'))} →</a></div></div>`;
 }).join('');
 const chips=[
  `<a class="sp-chip aff" href="${AGODA_AFF_URL}" target="_blank" rel="noopener noreferrer">🏷 ${esc(U('agodaDeals'))}</a>`,
  `<a class="sp-chip aff" href="${tripHotUrl(name,ci,co,type&&type!=='cruise'?staySearchTerm(type):'')}" target="_blank" rel="noopener noreferrer">🔎 ${esc(U('tripSearch'))}</a>`,
  `<a class="sp-chip" href="${bookingSearchUrl(name,ci,co,type&&type!=='cruise'?type:'')}" target="_blank" rel="noopener noreferrer">${esc(U('bookingCompare'))}</a>`
 ].join('');
 return `<div class="stay-picks"><div class="sp-head">🛏 ${esc(headLbl)} ${meta}</div>${cards?`<div class="sp-cards">${cards}</div>`:`<p class="small muted sp-none">${esc(U('noCurated'))}</p>`}<div class="sp-chips">${chips}</div></div>`;
}
function attachPlanLinks(plan,ctx){
 const {isFirst,isLast,isCityArrival,inf,disp,di,prevDi}=ctx;
 const out=plan.map(p=>[p[0],p[1],Array.isArray(p[2])?p[2].slice():null]);
 const city=inf.name;const ko=lang==='ko';
 const cityLbl=cityLabel(city);
 const esim={label:U('inlEsim'),url:USIMSA_URL};
 const pair=(label,enQ,koQ)=>ko?[{label:label+' · Klook',url:klookLink(koQ)},{label:label+' · 마이리얼트립',url:mrtLink(koQ)}]:[{label,url:klookLink(enQ)}];
 const pickup=pair(U('inlPickup'),city+' airport transfer',cityLbl+' 공항 픽업');
 const tour=pair(U('inlTour'),city+' tour tickets',cityLbl+' 투어');
 const add=(idx,ls)=>{if(out[idx])out[idx][2]=(out[idx][2]||[]).concat(Array.isArray(ls)?ls:[ls])};
 if(isFirst){add(0,esim);add(2,pickup)}
 else if(isLast){add(1,pickup)}
 else if(isCityArrival){
  const pvName=(ctx.infos&&ctx.infos[prevDi]&&ctx.infos[prevDi].name)||disp[prevDi];
  const pvLbl=cityLabel(pvName);
  add(0,pair(U('inlTransfer'),pvName+' to '+city+' transfer',pvLbl+' '+cityLbl+' 리무진'));
  if(city==='Ha Long Bay'){
   add(1,pair(hltIsDay()?U('inlDayCruise'):U('inlCruise'),hltIsDay()?'Ha Long Bay day cruise':'Ha Long Bay overnight cruise',hltIsDay()?'하롱베이 당일 유람선':'하롱베이 크루즈 1박'));
   add(2,tour);
  }else add(1,tour);
 }else{add(0,tour)}
 return out;
}
function inlineLinksHtml(arr){return (arr||[]).map(l=>`<a class="inl" href="${l.url}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join(' ')}
function routePoints(){
 const rn=resolveDestNights();const pts=[];
 state.dests.forEach((d,i)=>{
  if(!d)return;const inf=cityInfo(d);const c=CITY_COORDS[inf.name]||CITY_COORDS[d];if(!c)return;
  pts.push({name:inf.name,label:cityLabel(d),lat:c[0],lng:c[1],nights:rn[i]||0});
 });
 return pts;
}
function countryNameEn(cityName){const code=countryCodeOf(cityName);const g=code&&COUNTRY_GUIDES[code];return (g&&g.name&&g.name.en)||''}
function googlePlaceLabel(p){const nm=(p&&p.name)||'';const cn=countryNameEn(p&&p.name);return cn?`${nm}, ${cn}`:nm}
function googleRouteUrl(pts){
 if(!pts.length)return 'https://www.google.com/maps';
 const enc=p=>encodeURIComponent(googlePlaceLabel(p));
 if(pts.length===1)return `https://www.google.com/maps/search/?api=1&query=${enc(pts[0])}`;
 const origin=enc(pts[0]);
 const destination=enc(pts[pts.length-1]);
 const mid=pts.slice(1,-1).map(enc).join('|');
 return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${mid?`&waypoints=${mid}`:''}&travelmode=driving`;
}
function routeMapHtml(){
 const pts=routePoints();if(!pts.length)return '';
 const link=googleRouteUrl(pts);
 return `<section class="card route-map-card"><h2 class="rm-title">🗺️ ${esc(U('routeMapTitle'))}</h2><div id="routeMap" class="route-map" role="region" aria-label="${esc(U('routeMapAria'))}"></div><p class="small muted rm-note">${esc(U('routeMapNote'))}</p><a class="btn rm-google" id="routeGoogleLink" href="${link}" target="_blank" rel="noopener noreferrer">🗺️ ${esc(U('openGoogleMaps'))}</a></section>`;
}
function initRouteMap(){
 const el=document.getElementById('routeMap');if(!el)return;
 if(window.__tlMap){try{window.__tlMap.remove()}catch(e){}window.__tlMap=null}
 const pts=routePoints();
 const LL=window.__TL_L||((window.L&&typeof window.L.map==='function')?window.L:null);
 if(!LL){el.innerHTML=`<p class="small muted" style="padding:14px">${esc(U('mapUnavailable'))}</p>`;return}
 if(!pts.length)return;
 const map=LL.map(el,{scrollWheelZoom:false,worldCopyJump:true});
 const osmAttr='© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
 const esriAttr='Tiles © <a href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a> — Esri, HERE, Garmin, USGS, OpenStreetMap contributors';
 const baseLayer=LL.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:esriAttr});
 let fellBack=false,tileErrs=0;
 const useOsm=()=>{if(fellBack)return;fellBack=true;try{if(map.hasLayer(baseLayer))map.removeLayer(baseLayer)}catch(e){}LL.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:osmAttr}).addTo(map)};
 baseLayer.on('tileerror',()=>{tileErrs++;if(tileErrs>=3)useOsm()});
 baseLayer.addTo(map);
 const latlngs=pts.map(p=>[p.lat,p.lng]);
 if(latlngs.length>1)LL.polyline(latlngs,{color:'#177e70',weight:4,opacity:.85}).addTo(map);
 const markers=[];
 pts.forEach((p,i)=>{
  const num=i<20?String.fromCharCode(0x2460+i):String(i+1);
  const icon=LL.divIcon({className:'tl-marker-wrap',html:`<div class="tl-marker">${num}</div>`,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-14]});
  const nTxt=p.nights?nightsText(p.nights):'';
  const extra=p.name==='Ha Long Bay'?' · '+hltModeShort():'';
  const m=LL.marker([p.lat,p.lng],{icon}).addTo(map).bindPopup(`<b>${num} ${esc(p.label)}</b><br>${esc(nTxt+extra)}`);
  m.bindTooltip(`${num} ${esc(p.label)}`,{permanent:true,direction:'top',className:'map-city-label',opacity:1});
  markers.push(m);
 });
 if(latlngs.length>1)map.fitBounds(LL.latLngBounds(latlngs),{paddingTopLeft:[68,56],paddingBottomRight:[24,44],maxZoom:11});
 else map.setView(latlngs[0],9);
 window.__tlMap=map;
 const labelBox=m=>{const tt=m.getTooltip();const node=tt&&tt.getElement&&tt.getElement();if(!node)return null;const r=node.getBoundingClientRect(),mr=el.getBoundingClientRect();return {x1:r.left-mr.left,y1:r.top-mr.top,x2:r.right-mr.left,y2:r.bottom-mr.top}};
 const setDir=(m,dir)=>{const tt=m.getTooltip();if(!tt||tt.options.direction===dir)return;const html=`${m.__tlNum} ${esc(m.__tlLabel)}`;m.unbindTooltip();m.bindTooltip(html,{permanent:true,direction:dir,className:'map-city-label',opacity:1})};
 markers.forEach((m,i)=>{m.__tlNum=i<20?String.fromCharCode(0x2460+i):String(i+1);m.__tlLabel=pts[i].label});
 const placeLabels=()=>{
  const W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;
  const placed=[];
  markers.forEach(m=>{
   let fallback=null;
   for(const d of ['top','bottom','right','left']){
    setDir(m,d);
    const b=labelBox(m);if(!b)continue;
    const inB=b.x1>=2&&b.y1>=2&&b.x2<=W-2&&b.y2<=H-2;
    const clash=placed.some(o=>b.x1<o.x2+3&&b.x2>o.x1-3&&b.y1<o.y2+3&&b.y2>o.y1-3);
    if(!fallback)fallback={d,b};
    if(inB&&!clash){fallback={d,b};break}
   }
   if(fallback){setDir(m,fallback.d);placed.push(fallback.b)}
  });
 };
 setTimeout(()=>{try{map.invalidateSize();placeLabels()}catch(e){}},250);
 map.on('zoomend resize',()=>setTimeout(placeLabels,40));
}
restoreHash();render();

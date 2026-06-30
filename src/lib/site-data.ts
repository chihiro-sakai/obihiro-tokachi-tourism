import type { Locale } from "@/i18n/config";

type Text = Record<Locale, string>;

export type PlaceCard = {
  id: string;
  title: Text;
  description: Text;
  image: string;
  mapUrl: string;
};

export type NatureFeature = {
  id: string;
  title: Text;
  description: Text;
  image: string;
};

export const copy = {
  nav: {
    gourmet: {
      ja: "グルメ",
      en: "Food",
      "zh-CN": "美食",
      "zh-TW": "美食",
      ko: "미식",
    },
    nature: {
      ja: "自然",
      en: "Nature",
      "zh-CN": "自然",
      "zh-TW": "自然",
      ko: "자연",
    },
    spots: {
      ja: "観光",
      en: "Sights",
      "zh-CN": "景点",
      "zh-TW": "景點",
      ko: "명소",
    },
    fireworks: {
      ja: "花火",
      en: "Fireworks",
      "zh-CN": "烟花",
      "zh-TW": "煙火",
      ko: "불꽃",
    },
    courses: {
      ja: "モデルコース",
      en: "Routes",
      "zh-CN": "行程",
      "zh-TW": "行程",
      ko: "코스",
    },
    access: {
      ja: "アクセス",
      en: "Access",
      "zh-CN": "交通",
      "zh-TW": "交通",
      ko: "교통",
    },
  },
  hero: {
    eyebrow: {
      ja: "Obihiro / Tokachi, Hokkaido",
      en: "Obihiro / Tokachi, Hokkaido",
      "zh-CN": "北海道 带广 / 十胜",
      "zh-TW": "北海道 帶廣 / 十勝",
      ko: "홋카이도 오비히로 / 도카치",
    },
    title: {
      ja: "北海道・十勝の感動が、ここにある。",
      en: "Experience the Beauty of Tokachi",
      "zh-CN": "在北海道十胜，邂逅令人难忘的感动。",
      "zh-TW": "在北海道十勝，遇見令人難忘的感動。",
      ko: "홋카이도 도카치의 감동이 여기에.",
    },
    lead: {
      ja: "大地の恵み、雄大な自然、夜空を彩る花火。帯広・十勝を巡る旅へ。",
      en: "Wide horizons, generous food culture, and fireworks over a northern river.",
      "zh-CN": "广阔大地、丰饶美食与夜空烟花，开启带广・十胜之旅。",
      "zh-TW": "遼闊大地、豐饒美食與夜空煙火，開啟帶廣・十勝之旅。",
      ko: "넓은 대지, 풍요로운 음식, 강 위로 피어나는 불꽃을 만나는 여행.",
    },
    cta: {
      ja: "旅を見つける",
      en: "Explore",
      "zh-CN": "开始探索",
      "zh-TW": "開始探索",
      ko: "여행 보기",
    },
  },
  labels: {
    map: {
      ja: "Googleマップで見る",
      en: "View on Google Maps",
      "zh-CN": "在 Google 地图查看",
      "zh-TW": "在 Google 地圖查看",
      ko: "Google 지도에서 보기",
    },
    video: {
      ja: "動画埋め込みスペース",
      en: "Video embed area",
      "zh-CN": "视频嵌入区域",
      "zh-TW": "影片嵌入區域",
      ko: "동영상 삽입 영역",
    },
    mapEmbed: {
      ja: "Googleマップ埋め込みスペース",
      en: "Google Maps embed area",
      "zh-CN": "Google 地图嵌入区域",
      "zh-TW": "Google 地圖嵌入區域",
      ko: "Google 지도 삽입 영역",
    },
  },
  sections: {
    gourmet: {
      kicker: {
        ja: "Tokachi Gourmet",
        en: "Tokachi Gourmet",
        "zh-CN": "十胜美食",
        "zh-TW": "十勝美食",
        ko: "도카치 미식",
      },
      title: {
        ja: "大地が育てる、豊かな味。",
        en: "A generous table from wide northern fields.",
        "zh-CN": "大地孕育的丰饶滋味。",
        "zh-TW": "大地孕育的豐饒滋味。",
        ko: "대지가 키운 풍요로운 맛.",
      },
    },
    nature: {
      kicker: {
        ja: "Grand Nature",
        en: "Grand Nature",
        "zh-CN": "壮阔自然",
        "zh-TW": "壯闊自然",
        ko: "대자연",
      },
      title: {
        ja: "空と畑と山が、どこまでも続く。",
        en: "Skies, fields, and mountains that seem to go on forever.",
        "zh-CN": "天空、田野与山脉，无尽延展。",
        "zh-TW": "天空、田野與山脈，無盡延展。",
        ko: "하늘과 밭, 산맥이 끝없이 이어지는 곳.",
      },
    },
    spots: {
      kicker: {
        ja: "Sightseeing",
        en: "Sightseeing",
        "zh-CN": "观光景点",
        "zh-TW": "觀光景點",
        ko: "관광 명소",
      },
      title: {
        ja: "静けさも、熱気も、旅の記憶になる。",
        en: "Quiet gardens, spirited races, and places with a story.",
        "zh-CN": "宁静庭园、热烈赛马与有故事的地点。",
        "zh-TW": "寧靜庭園、熱烈賽馬與有故事的地點。",
        ko: "고요한 정원과 힘찬 경주, 이야기가 있는 장소들.",
      },
    },
    fireworks: {
      kicker: {
        ja: "Kachimai Fireworks",
        en: "Kachimai Fireworks",
        "zh-CN": "胜毎烟花大会",
        "zh-TW": "勝毎煙火大會",
        ko: "가치마이 불꽃축제",
      },
      title: {
        ja: "十勝川の夜空を、音楽と光が満たす。",
        en: "Music and light fill the night sky above the Tokachi River.",
        "zh-CN": "音乐与光芒点亮十胜川夜空。",
        "zh-TW": "音樂與光芒點亮十勝川夜空。",
        ko: "음악과 빛이 도카치강의 밤하늘을 채웁니다.",
      },
      body: {
        ja: "日本有数の規模を誇る花火大会。音楽とシンクロした演出、十勝川河川敷の開放感、全国から集まる観光客の熱気が、帯広の夏を象徴します。",
        en: "One of Japan's celebrated fireworks events, known for music-synced staging, an open riverside setting, and the excitement of visitors from across the country.",
        "zh-CN": "日本屈指可数的烟花大会，以音乐同步演出、十胜川河川敷的开阔感，以及来自全国游客的热情闻名。",
        "zh-TW": "日本屈指可數的煙火大會，以音樂同步演出、十勝川河川敷的開闊感，以及來自全國遊客的熱情聞名。",
        ko: "일본에서도 손꼽히는 규모의 불꽃축제로, 음악과 어우러진 연출과 도카치강 둔치의 탁 트인 분위기가 오비히로의 여름을 상징합니다.",
      },
    },
    courses: {
      kicker: {
        ja: "Suggested Routes",
        en: "Suggested Routes",
        "zh-CN": "推荐行程",
        "zh-TW": "推薦行程",
        ko: "추천 코스",
      },
      title: {
        ja: "季節に合わせて、十勝を味わう。",
        en: "Choose your Tokachi by season and mood.",
        "zh-CN": "随季节与心情，品味十胜。",
        "zh-TW": "隨季節與心情，品味十勝。",
        ko: "계절과 기분에 맞춰 도카치를 즐기세요.",
      },
    },
    access: {
      kicker: {
        ja: "Access",
        en: "Access",
        "zh-CN": "交通",
        "zh-TW": "交通",
        ko: "오시는 길",
      },
      title: {
        ja: "帯広へ、空からも陸からも。",
        en: "Reach Obihiro by air, rail, or open road.",
        "zh-CN": "从天空、铁路与公路抵达带广。",
        "zh-TW": "從天空、鐵路與公路抵達帶廣。",
        ko: "하늘길, 철도, 드라이브로 오비히로까지.",
      },
    },
  },
} satisfies Record<string, unknown>;

const placeholder = () => "/images/placeholder.svg";

const gourmetImages: Record<string, string> = {
  butadon: "/images/food-butadon.png",
  jingisukan: "/images/food-jingisukan.png",
  "tokachi-beef": "/images/food-beef.png",
  cheese: "/images/food-cheese.png",
  "soft-cream": "/images/food-soft-cream.png",
  vegetables: "/images/food-vegetables.png",
  bakery: "/images/food-bakery.png",
};

const gourmetJaDescriptions: Record<string, string> = {
  butadon: "甘辛いタレをまとった香ばしい豚肉を、ご飯にのせる帯広の名物です。",
  jingisukan: "野菜と一緒に焼き上げる北海道らしい羊肉料理。旅の夜にぴったりです。",
  "tokachi-beef": "澄んだ空気と広い大地が育てる、旨み豊かな十勝の牛肉です。",
  cheese: "新鮮な牛乳から生まれる、なめらかで奥行きのある乳製品です。",
  "soft-cream": "北海道ミルクの清らかな味わいを楽しめる、旅の途中の小さな贅沢。",
  vegetables: "じゃがいも、人参、とうもろこし、玉ねぎなど、北海道の大地で育つ新鮮な野菜です。",
  bakery: "十勝産小麦の香りを楽しめるパンや焼き菓子。朝の散策にも合います。",
};

export const gourmetItems: PlaceCard[] = [
  ["butadon", "豚丼", "Pork Rice Bowl", "豚肉盖饭", "豬肉蓋飯", "부타동", "Charcoal-grilled pork glazed with a sweet-savory sauce, the iconic Obihiro comfort food."],
  ["jingisukan", "ジンギスカン", "Jingisukan", "成吉思汗烤羊肉", "成吉思汗烤羊肉", "징기스칸", "Hokkaido-style grilled lamb with vegetables, best enjoyed hot from the grill."],
  ["tokachi-beef", "十勝牛", "Tokachi Beef", "十胜牛", "十勝牛", "도카치 소고기", "Rich local beef shaped by clean air, pastureland, and careful producers."],
  ["cheese", "チーズ", "Cheese", "奶酪", "起司", "치즈", "Creamy dairy made from Tokachi milk, from fresh cheeses to aged varieties."],
  ["soft-cream", "ソフトクリーム", "Soft Serve", "软冰淇淋", "霜淇淋", "소프트크림", "A simple luxury: cool, silky soft serve with the clean taste of Hokkaido milk."],
  ["vegetables", "十勝野菜", "Tokachi Vegetables", "十胜蔬菜", "十勝蔬菜", "도카치 채소", "Fresh potatoes, carrots, corn, onions, and seasonal vegetables grown in Hokkaido's generous fields."],
  ["bakery", "小麦・パン", "Tokachi Wheat and Bread", "小麦・面包", "小麥・麵包", "밀과 빵", "Bread and baked sweets made with Tokachi wheat, a signature taste of the region."],
].map(([id, ja, en, zhCN, zhTW, ko, desc]) => ({
  id,
  title: { ja, en, "zh-CN": zhCN, "zh-TW": zhTW, ko },
  description: {
    ja: gourmetJaDescriptions[id],
    en: desc,
    "zh-CN": desc,
    "zh-TW": desc,
    ko: desc,
  },
  image: gourmetImages[id] ?? placeholder(),
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ja + " 帯広 十勝")}`,
}));

export const natureFeatures: NatureFeature[] = [
  {
    id: "fields",
    title: {
      ja: "広大な畑と日高山脈",
      en: "Fields and the Hidaka Mountains",
      "zh-CN": "广阔田野与日高山脉",
      "zh-TW": "廣闊田野與日高山脈",
      ko: "넓은 밭과 히다카 산맥",
    },
    description: {
      ja: "地平線まで続く畑の向こうに、日高山脈が静かに連なります。十勝らしい開放感を味わえる風景です。",
      en: "Beyond fields that stretch to the horizon, the Hidaka range rises quietly in the distance.",
      "zh-CN": "延伸至地平线的田野尽头，日高山脉静静铺展。",
      "zh-TW": "延伸至地平線的田野盡頭，日高山脈靜靜鋪展。",
      ko: "지평선까지 이어지는 밭 너머로 히다카 산맥이 차분히 펼쳐집니다.",
    },
    image: "/images/tokachi-fields.png",
  },
  {
    id: "seasons",
    title: {
      ja: "四季が描く、北の景色",
      en: "Northern scenery in every season",
      "zh-CN": "四季描绘的北国风景",
      "zh-TW": "四季描繪的北國風景",
      ko: "사계절이 그리는 북쪽 풍경",
    },
    description: {
      ja: "白樺並木、星空、雪景色。季節ごとに表情を変える自然が、旅の余白を美しく満たします。",
      en: "Birch avenues, starry skies, and winter quiet give every visit a different texture.",
      "zh-CN": "白桦林荫道、星空与雪景，让每次旅行都有不同的质感。",
      "zh-TW": "白樺林蔭道、星空與雪景，讓每次旅行都有不同的質感。",
      ko: "자작나무길, 별하늘, 설경이 계절마다 다른 여행의 결을 만듭니다.",
    },
    image: "/images/nature-winter.png",
  },
];

const spotImages: Record<string, string> = {
  kofuku: "/images/spot-kofuku.png",
  rokkatei: "/images/spot-rokkano-mori.png",
  manabe: "/images/spot-manabe.png",
  millennium: "/images/spot-millennium.png",
  shichiku: "/images/spot-shichiku.png",
  banei: "/images/spot-banei.png",
  onsen: "/images/spot-onsen.png",
};

export const spotItems: PlaceCard[] = [
  ["kofuku", "幸福駅", "Kofuku Station", "幸福站", "幸福車站", "고후쿠역"],
  ["rokkatei", "六花の森", "Rokka no Mori", "六花之森", "六花之森", "롯카노모리"],
  ["manabe", "真鍋庭園", "Manabe Garden", "真锅庭园", "真鍋庭園", "마나베 정원"],
  ["millennium", "十勝千年の森", "Tokachi Millennium Forest", "十胜千年之森", "十勝千年之森", "도카치 천년의 숲"],
  ["shichiku", "紫竹ガーデン", "Shichiku Garden", "紫竹花园", "紫竹花園", "시치쿠 가든"],
  ["banei", "帯広競馬場", "Obihiro Racecourse", "带广赛马场", "帶廣賽馬場", "오비히로 경마장"],
  ["onsen", "十勝川温泉", "Tokachigawa Onsen", "十胜川温泉", "十勝川溫泉", "도카치가와 온천"],
].map(([id, ja, en, zhCN, zhTW, ko]) => ({
  id,
  title: { ja, en, "zh-CN": zhCN, "zh-TW": zhTW, ko },
  description: {
    ja: "十勝らしい物語と美しい時間に出会える、旅程に加えたいスポットです。",
    en: "A memorable stop where Tokachi's landscapes, culture, and calm atmosphere come together.",
    "zh-CN": "能感受十胜风景、文化与宁静氛围的推荐景点。",
    "zh-TW": "能感受十勝風景、文化與寧靜氛圍的推薦景點。",
    ko: "도카치의 풍경과 문화, 차분한 분위기를 함께 느낄 수 있는 명소입니다.",
  },
  image: spotImages[id] ?? placeholder(),
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ja + " 十勝")}`,
}));

export const courses = [
  {
    id: "one-day",
    title: {
      ja: "1日コース",
      en: "One Day",
      "zh-CN": "一日行程",
      "zh-TW": "一日行程",
      ko: "하루 코스",
    },
    steps: {
      ja: ["朝：豚丼", "昼：ガーデン巡り", "夕方：ばんえい競馬", "夜：温泉"],
      en: ["Morning: pork rice bowl", "Noon: garden tour", "Evening: Banei racing", "Night: onsen"],
      "zh-CN": ["早晨：豚丼", "中午：庭园巡礼", "傍晚：ばんえい赛马", "夜晚：温泉"],
      "zh-TW": ["早晨：豚丼", "中午：庭園巡禮", "傍晚：ばんえい賽馬", "夜晚：溫泉"],
      ko: ["아침: 부타동", "점심: 정원 산책", "저녁 전: 반에이 경마", "밤: 온천"],
    },
  },
  {
    id: "summer",
    title: {
      ja: "夏限定",
      en: "Summer",
      "zh-CN": "夏季限定",
      "zh-TW": "夏季限定",
      ko: "여름 한정",
    },
    steps: {
      ja: ["畑の風景", "十勝グルメ", "勝毎花火大会", "市内ステイ"],
      en: ["Field views", "Tokachi dining", "Kachimai Fireworks", "Stay in Obihiro"],
      "zh-CN": ["田野风景", "十胜美食", "胜毎烟花大会", "市区住宿"],
      "zh-TW": ["田野風景", "十勝美食", "勝毎煙火大會", "市區住宿"],
      ko: ["밭 풍경", "도카치 미식", "가치마이 불꽃축제", "시내 숙박"],
    },
  },
  {
    id: "winter",
    title: {
      ja: "冬",
      en: "Winter",
      "zh-CN": "冬季",
      "zh-TW": "冬季",
      ko: "겨울",
    },
    steps: {
      ja: ["雪景色ドライブ", "カフェ時間", "十勝川温泉", "星空観察"],
      en: ["Snowy drive", "Cafe break", "Tokachigawa Onsen", "Stargazing"],
      "zh-CN": ["雪景兜风", "咖啡时间", "十胜川温泉", "观星"],
      "zh-TW": ["雪景兜風", "咖啡時間", "十勝川溫泉", "觀星"],
      ko: ["설경 드라이브", "카페 시간", "도카치가와 온천", "별 관찰"],
    },
  },
];

export const accessItems = [
  {
    from: { ja: "東京から", en: "From Tokyo", "zh-CN": "从东京", "zh-TW": "從東京", ko: "도쿄에서" },
    detail: { ja: "羽田空港からとかち帯広空港へ直行便。空港から市街地へは車で約40分。", en: "Fly direct from Haneda to Tokachi-Obihiro Airport, then about 40 minutes by car to the city.", "zh-CN": "从羽田机场直飞十胜带广机场，再乘车约40分钟到市区。", "zh-TW": "從羽田機場直飛十勝帶廣機場，再乘車約40分鐘到市區。", ko: "하네다에서 도카치 오비히로 공항까지 직항, 공항에서 시내까지 차로 약 40분." },
  },
  {
    from: { ja: "大阪から", en: "From Osaka", "zh-CN": "从大阪", "zh-TW": "從大阪", ko: "오사카에서" },
    detail: { ja: "新千歳空港で乗り継ぎ、JRまたはレンタカーで十勝方面へ。", en: "Connect via New Chitose Airport, then continue by JR train or rental car.", "zh-CN": "经新千岁机场转乘，再搭乘JR或租车前往十胜。", "zh-TW": "經新千歲機場轉乘，再搭乘JR或租車前往十勝。", ko: "신치토세 공항을 경유해 JR 또는 렌터카로 도카치 방면으로 이동." },
  },
  {
    from: { ja: "新千歳空港から", en: "From New Chitose", "zh-CN": "从新千岁机场", "zh-TW": "從新千歲機場", ko: "신치토세 공항에서" },
    detail: { ja: "JR特急またはレンタカーで帯広へ。北海道らしい道中の景色も魅力です。", en: "Take a limited express train or rent a car; the route itself is part of the experience.", "zh-CN": "可搭乘JR特急或租车前往带广，沿途风景也很迷人。", "zh-TW": "可搭乘JR特急或租車前往帶廣，沿途風景也很迷人。", ko: "JR 특급 또는 렌터카로 오비히로까지. 이동 중 풍경도 매력적입니다." },
  },
];

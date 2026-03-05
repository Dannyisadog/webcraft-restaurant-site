export type DietaryTag = "純素" | "無麩質";

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tags?: DietaryTag[];
};

export const menuCategories = [
  "開胃前菜",
  "主餐",
  "木火直烤精選",
  "甜點",
  "調酒",
  "葡萄酒",
] as const;

export type MenuCategory = (typeof menuCategories)[number];

export const menuItemsByCategory: Record<MenuCategory, MenuItem[]> = {
  開胃前菜: [
    {
      name: "炙燒西蘭花凱薩沙拉",
      description: "清脆西蘭花苗、佩科里諾起司、煙燻酸種麵包酥與檸檬鯷魚醬",
      price: "$15",
    },
    {
      name: "傳承番茄塔塔",
      description: "油封番茄、羅勒油、輕打菲達起司與炙烤鄉村麵包",
      price: "$16",
      tags: ["無麩質"],
    },
    {
      name: "橡木煙燻墨西哥灣鮮蝦",
      description: "溫熱辣椒萊姆奶油、炙烤青蔥與醃漬茴香",
      price: "$19",
    },
  ],
  主餐: [
    {
      name: "香煎 Ora King 鮭魚",
      description: "春豌豆泥、炙燒番茄、鹽漬檸檬與香草",
      price: "$34",
      tags: ["無麩質"],
    },
    {
      name: "傳統飼養雞胸佐雞汁",
      description: "脆皮雞肉、黑蒜醬汁與石磨玉米糊",
      price: "$31",
    },
    {
      name: "野菇寬管麵",
      description: "烘烤舞菇、山核桃碎、鼠尾草焦化奶油與佩科里諾起司",
      price: "$27",
      tags: ["純素"],
    },
  ],
  木火直烤精選: [
    {
      name: "木火直烤肋眼牛排",
      description: "乾式熟成肋眼以橡木火直烤，搭配烘烤蒜香奶油",
      price: "$48",
      tags: ["無麩質"],
    },
    {
      name: "炭火德州紅魚",
      description: "雪松木板紅魚、炙燒柑橘醬與烘烤杏仁青醬",
      price: "$39",
      tags: ["無麩質"],
    },
    {
      name: "炭烤花椰菜排",
      description: "石榴糖醋醬、芝麻醬乳化與烘烤南瓜籽",
      price: "$26",
      tags: ["純素", "無麩質"],
    },
  ],
  甜點: [
    {
      name: "焦香蜂蜜巴斯克乳酪蛋糕",
      description: "海鹽焦糖、糖漬橙皮與杏仁果仁糖",
      price: "$13",
    },
    {
      name: "黑巧克力炭火蛋糕",
      description: "法芙娜甘納許、咖啡英式醬與可可脆片",
      price: "$14",
      tags: ["無麩質"],
    },
    {
      name: "當季核果水果酥",
      description: "燕麥酥粒、香草豆義式冰淇淋與焦化奶油糖漿",
      price: "$12",
    },
  ],
  調酒: [
    {
      name: "煙燻古典",
      description: "波本威士忌、楓糖、苦精與橡木煙罩呈現",
      price: "$17",
    },
    {
      name: "琥珀帕洛瑪",
      description: "陳年龍舌蘭、炙燒葡萄柚、龍舌蘭糖漿與海鹽",
      price: "$16",
    },
    {
      name: "暮色花園",
      description: "琴酒、小黃瓜、羅勒、接骨木花與柑橘香霧",
      price: "$16",
    },
  ],
  葡萄酒: [
    {
      name: "威拉米特谷黑皮諾",
      description: "柔順紅果香、溫暖辛香與平衡酸度",
      price: "$15 / $58",
    },
    {
      name: "索諾瑪夏多內",
      description: "橡木柑橘氣息、烘烤蘋果與香草尾韻",
      price: "$14 / $54",
    },
    {
      name: "傳統法粉紅氣泡酒",
      description: "明亮莓果、細緻氣泡與清爽礦石感",
      price: "$16 / $62",
    },
  ],
};

export const featuredDishes = [
  {
    name: "48 小時慢燉牛小排",
    description: "慢燉牛小排再以炭火收汁，搭配綿密玉米糊與炙燒珠蔥",
    image: "/images/home/featured-short-rib.jpg",
  },
  {
    name: "炭煎干貝",
    description: "生食級干貝、甜玉米濃醬、煙燻辣椒油與酥炸紅蔥頭",
    image: "/images/home/featured-scallops.jpg",
  },
  {
    name: "橡木炙烤豬排",
    description: "傳統飼養豬排、核果酸甜醬與烘烤法羅麥沙拉",
    image: "/images/home/featured-pork-chop.jpg",
  },
];

export const signatureCocktails = [
  {
    name: "火光尼格羅尼",
    notes: "桶陳琴酒、甜苦艾、開胃酒與橙皮煙香",
    image: "/images/home/cocktail-negroni.jpg",
  },
  {
    name: "德州日落酸酒",
    notes: "裸麥威士忌、檸檬、仙人掌果、蛋白與芳香苦精",
    image: "/images/home/cocktail-sour.jpg",
  },
  {
    name: "橡木柑橘氣泡",
    notes: "阿瑪羅調和、血橙、氣泡酒與迷迭香香霧",
    image: "/images/home/cocktail-spritz.jpg",
  },
];

export const testimonials = [
  {
    name: "Maya R.",
    role: "美食專欄作家",
    quote:
      "每一道菜都看得出細節與節奏，擺盤與味道都很到位Ember & Oak 是奧斯汀值得特地前往的高質感餐廳",
  },
  {
    name: "Daniel T.",
    role: "在地常客",
    quote: "木火肋眼牛排和煙燻古典都非常出色，服務專業但不拘謹，整體體驗很舒服",
  },
  {
    name: "Sophia L.",
    role: "客座主廚",
    quote: "當季食材運用到位、烹調精準，空間氛圍同時兼具溫度與高級感",
  },
];

export const galleryImages = [
  {
    src: "/images/gallery/gallery-01.jpg",
    alt: "柴火炙烤牛排上桌畫面",
  },
  {
    src: "/images/gallery/gallery-02.jpg",
    alt: "柑橘裝飾的手作調酒",
  },
  {
    src: "/images/gallery/gallery-03.jpg",
    alt: "主廚在出餐口完成最後擺盤",
  },
  {
    src: "/images/gallery/gallery-04.jpg",
    alt: "Ember and Oak 室內暖光氛圍",
  },
  {
    src: "/images/gallery/gallery-05.jpg",
    alt: "賓客在現代美式餐廳中用餐",
  },
  {
    src: "/images/gallery/gallery-06.jpg",
    alt: "開放式廚房中的柴火烤台",
  },
  {
    src: "/images/gallery/gallery-07.jpg",
    alt: "石器餐盤上的當季甜點",
  },
  {
    src: "/images/gallery/gallery-08.jpg",
    alt: "週末吧台品飲活動",
  },
  {
    src: "/images/gallery/gallery-09.jpg",
    alt: "海鮮主餐近拍",
  },
];

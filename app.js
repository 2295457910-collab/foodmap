const schools = [
  {
    id: "scut",
    name: "华南理工大学（大学城校区）",
    short: "华工",
    lat: 23.05084,
    lng: 113.39262,
    address: "广州市番禺区外环东路382号"
  },
  {
    id: "sysu",
    name: "中山大学（大学城校区）",
    short: "中大",
    lat: 23.06041,
    lng: 113.39903,
    address: "广州市番禺区外环东路132号"
  },
  {
    id: "scnu",
    name: "华南师范大学（大学城校区）",
    short: "华师",
    lat: 23.05322,
    lng: 113.38498,
    address: "广州市番禺区外环西路378号"
  },
  {
    id: "gdu",
    name: "广东工业大学（大学城校区）",
    short: "广工",
    lat: 23.04818,
    lng: 113.39514,
    address: "广州市番禺区外环西路100号"
  },
  {
    id: "gzhu",
    name: "广州大学（大学城校区）",
    short: "广大",
    lat: 23.05183,
    lng: 113.4127,
    address: "广州市番禺区大学城外环西路230号"
  }
];

const schoolStreetPool = {
  scut: ["中环东路", "中环西路", "贝岗商业街", "华工南路", "穗石村美食街"],
  sysu: ["中环南路", "中大南路", "大学城南亭村", "新港东路辅路", "外环东路沿线"],
  scnu: ["华师一路", "中环西路", "北亭广场街", "外环西路", "师大生活街"],
  gdu: ["广工东路", "内环中路", "谷围新街", "外环西路", "大学城北亭街"],
  gzhu: ["广大商业街", "中环东路", "广大南一路", "穗石南路", "外环东路"]
};

const mapConfig = {
  center: [23.0537, 113.3972],
  zoom: 14,
  schoolZoom: 16,
  tileUrl:
    "https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}",
  tileOptions: {
    subdomains: ["1", "2", "3", "4"],
    maxZoom: 18,
    minZoom: 12,
    attribution: "地图数据 © 高德地图"
  }
};

const cuisineMenus = {
  "盖饭快餐": [
    ["黑椒鸡排饭", 18],
    ["藤椒鸡腿饭", 19],
    ["蒜香肥牛饭", 24],
    ["番茄滑蛋饭", 16],
    ["辣子鸡双拼饭", 22]
  ],
  "川湘菜": [
    ["小炒黄牛肉", 32],
    ["外婆菜炒蛋", 18],
    ["鱼香茄子煲", 20],
    ["毛血旺小锅", 30],
    ["干锅花菜", 21]
  ],
  "粉面": [
    ["番茄牛腩面", 20],
    ["酸汤肥牛粉", 18],
    ["重庆小面", 14],
    ["潮汕牛肉粿条", 22],
    ["炸酱拌面", 16]
  ],
  "烧烤夜宵": [
    ["炭烤鸡翅中", 14],
    ["蒜蓉生蚝", 16],
    ["秘制烤五花", 24],
    ["麻辣小龙虾", 58],
    ["烤茄子", 12]
  ],
  "轻食沙拉": [
    ["牛油果鸡胸能量碗", 26],
    ["藜麦虾仁沙拉", 29],
    ["金枪鱼玉米卷", 24],
    ["酸奶莓果杯", 14],
    ["全麦火鸡三明治", 20]
  ],
  "饺子馄饨": [
    ["韭菜鲜肉水饺", 16],
    ["玉米鸡肉水饺", 17],
    ["红油抄手", 18],
    ["番茄鸡蛋馄饨", 15],
    ["酸菜猪肉饺", 17]
  ],
  "砂锅煲仔": [
    ["牛杂煲", 34],
    ["土豆焖鸡煲", 29],
    ["海鲜豆腐煲", 32],
    ["腊味煲仔饭", 24],
    ["香菇滑鸡煲", 27]
  ],
  "港式茶餐": [
    ["海盐柠檬鸡扒饭", 28],
    ["黯然销魂叉烧饭", 29],
    ["菠萝油", 10],
    ["冻柠茶", 9],
    ["咖喱鱼蛋", 12]
  ],
  日料: [
    ["鳗鱼温泉蛋丼", 39],
    ["炙烤三文鱼丼", 42],
    ["照烧鸡腿丼", 28],
    ["豚骨拉面", 30],
    ["芝士可乐饼", 16]
  ],
  麻辣烫: [
    ["牛肉丸麻辣烫", 22],
    ["番茄汤麻辣拌", 20],
    ["麻酱拌拌碗", 19],
    ["藤椒肥牛串", 24],
    ["魔芋豆腐拼盘", 15]
  ],
  韩式料理: [
    ["韩式石锅拌饭", 26],
    ["部队锅", 58],
    ["芝士炸鸡", 39],
    ["韩式冷面", 24],
    ["辣炒年糕", 22]
  ],
  "粤式点心": [
    ["虾饺皇", 18],
    ["叉烧包", 14],
    ["豉汁凤爪", 16],
    ["艇仔粥", 12],
    ["干蒸烧卖", 15]
  ],
  烘焙甜品: [
    ["芋泥麻薯盒子", 19],
    ["巴斯克芝士蛋糕", 22],
    ["生椰拿铁", 16],
    ["杨枝甘露", 18],
    ["可可泡芙", 11]
  ],
  "咖啡甜品": [
    ["焦糖松饼", 22],
    ["美式咖啡", 15],
    ["拿铁", 18],
    ["草莓奶油华夫", 24],
    ["提拉米苏", 20]
  ],
  砂锅粥: [
    ["皮蛋瘦肉砂锅粥", 18],
    ["鲜虾蟹柳粥", 24],
    ["牛肉滑蛋粥", 22],
    ["香菇鸡丝粥", 20],
    ["酱爆小菜", 8]
  ],
  火锅: [
    ["鲜切牛肉", 42],
    ["手打牛筋丸", 22],
    ["潮汕牛骨汤底", 28],
    ["鸭血豆腐拼盘", 18],
    ["青菜拼盘", 14]
  ],
  煲仔饭: [
    ["腊味煲仔饭", 22],
    ["滑鸡窝蛋饭", 24],
    ["香菇排骨饭", 26],
    ["豉汁排骨煲", 24],
    ["干煎菜心", 14]
  ],
  咖喱饭: [
    ["厚切猪排咖喱饭", 29],
    ["嫩滑鸡腿咖喱饭", 26],
    ["双拼咖喱蛋包饭", 32],
    ["炸虾咖喱乌冬", 30],
    ["芝士土豆饼", 14]
  ],
  "西式简餐": [
    ["意式肉酱意面", 27],
    ["学生双拼披萨", 32],
    ["香草炸鸡篮", 25],
    ["黑胡椒牛排饭", 34],
    ["柠檬汽水", 10]
  ]
};

const cuisineCover = {
  "盖饭快餐": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  "川湘菜": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
  "粉面": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
  "烧烤夜宵": "https://images.unsplash.com/photo-1526318472351-c75fcf070305?auto=format&fit=crop&w=800&q=80",
  "轻食沙拉": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
  "饺子馄饨": "https://images.unsplash.com/photo-1604908554027-57680f6fb4ff?auto=format&fit=crop&w=800&q=80",
  "砂锅煲仔": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  "港式茶餐": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
  日料: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=800&q=80",
  麻辣烫: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
  韩式料理: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=800&q=80",
  "粤式点心": "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
  烘焙甜品: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
  "咖啡甜品": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
  砂锅粥: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=800&q=80",
  火锅: "https://images.unsplash.com/photo-1617196034738-26c5f7c977ce?auto=format&fit=crop&w=800&q=80",
  煲仔饭: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=800&q=80",
  咖喱饭: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  "西式简餐": "https://images.unsplash.com/photo-1565299585323-38174c4a6c0a?auto=format&fit=crop&w=800&q=80"
};

const seedMerchants = [
  {
    id: "m1",
    name: "饭圈食堂·超值盖饭",
    schoolId: "scut",
    cuisine: "盖饭快餐",
    avgPrice: 22,
    distance: 320,
    rating: 4.4,
    studentScore: 90,
    popularity: 96,
    queue: 2,
    openFrom: 10,
    openTo: 22,
    coupon: { threshold: 20, cut: 6, source: "美团", expiry: "03-20" },
    tags: ["快吃", "外卖", "考试周"]
  },
  {
    id: "m2",
    name: "川味实验室",
    schoolId: "scut",
    cuisine: "川湘菜",
    avgPrice: 34,
    distance: 540,
    rating: 4.6,
    studentScore: 87,
    popularity: 90,
    queue: 3,
    openFrom: 11,
    openTo: 22,
    coupon: { threshold: 30, cut: 8, source: "大众点评", expiry: "03-19" },
    tags: ["重口味", "聚餐", "外卖"]
  },
  {
    id: "m3",
    name: "华工北门酸汤粉",
    schoolId: "scut",
    cuisine: "粉面",
    avgPrice: 19,
    distance: 260,
    rating: 4.3,
    studentScore: 91,
    popularity: 88,
    queue: 2,
    openFrom: 7,
    openTo: 1,
    coupon: { threshold: 15, cut: 4, source: "美团", expiry: "03-17" },
    tags: ["快吃", "夜宵", "考试周"]
  },
  {
    id: "m4",
    name: "深夜炭火局",
    schoolId: "scut",
    cuisine: "烧烤夜宵",
    avgPrice: 39,
    distance: 680,
    rating: 4.5,
    studentScore: 86,
    popularity: 94,
    queue: 4,
    openFrom: 17,
    openTo: 2,
    coupon: { threshold: 35, cut: 10, source: "大众点评", expiry: "03-18" },
    tags: ["夜宵", "聚餐", "重口味"]
  },
  {
    id: "m5",
    name: "轻卡研究所",
    schoolId: "scut",
    cuisine: "轻食沙拉",
    avgPrice: 28,
    distance: 450,
    rating: 4.2,
    studentScore: 84,
    popularity: 77,
    queue: 1,
    openFrom: 9,
    openTo: 21,
    coupon: { threshold: 25, cut: 6, source: "美团", expiry: "03-20" },
    tags: ["轻食", "快吃", "外卖"]
  },
  {
    id: "m6",
    name: "东门饺子工坊",
    schoolId: "scut",
    cuisine: "饺子馄饨",
    avgPrice: 21,
    distance: 380,
    rating: 4.1,
    studentScore: 85,
    popularity: 79,
    queue: 2,
    openFrom: 9,
    openTo: 22,
    coupon: { threshold: 20, cut: 5, source: "美团", expiry: "03-21" },
    tags: ["快吃", "考试周", "外卖"]
  },
  {
    id: "m7",
    name: "中大码头牛杂煲",
    schoolId: "sysu",
    cuisine: "砂锅煲仔",
    avgPrice: 36,
    distance: 420,
    rating: 4.7,
    studentScore: 89,
    popularity: 95,
    queue: 3,
    openFrom: 11,
    openTo: 23,
    coupon: { threshold: 30, cut: 9, source: "大众点评", expiry: "03-22" },
    tags: ["聚餐", "重口味", "夜宵"]
  },
  {
    id: "m8",
    name: "岭南手作肠粉",
    schoolId: "sysu",
    cuisine: "粉面",
    avgPrice: 17,
    distance: 190,
    rating: 4.4,
    studentScore: 92,
    popularity: 87,
    queue: 2,
    openFrom: 7,
    openTo: 21,
    coupon: { threshold: 15, cut: 3, source: "美团", expiry: "03-18" },
    tags: ["快吃", "考试周", "外卖", "早饭"]
  },
  {
    id: "m9",
    name: "海盐柠檬鸡茶餐厅",
    schoolId: "sysu",
    cuisine: "港式茶餐",
    avgPrice: 31,
    distance: 360,
    rating: 4.5,
    studentScore: 88,
    popularity: 83,
    queue: 3,
    openFrom: 10,
    openTo: 22,
    coupon: { threshold: 30, cut: 7, source: "美团", expiry: "03-19" },
    tags: ["聚餐", "外卖", "考试周"]
  },
  {
    id: "m10",
    name: "山海日式丼屋",
    schoolId: "sysu",
    cuisine: "日料",
    avgPrice: 42,
    distance: 610,
    rating: 4.6,
    studentScore: 86,
    popularity: 82,
    queue: 3,
    openFrom: 11,
    openTo: 22,
    coupon: { threshold: 40, cut: 10, source: "大众点评", expiry: "03-20" },
    tags: ["聚餐", "轻食", "外卖"]
  },
  {
    id: "m11",
    name: "同舟麻辣烫",
    schoolId: "sysu",
    cuisine: "麻辣烫",
    avgPrice: 24,
    distance: 280,
    rating: 4.3,
    studentScore: 89,
    popularity: 91,
    queue: 2,
    openFrom: 10,
    openTo: 0,
    coupon: { threshold: 20, cut: 6, source: "美团", expiry: "03-17" },
    tags: ["快吃", "重口味", "夜宵"]
  },
  {
    id: "m12",
    name: "中大南门潮汕粿条",
    schoolId: "sysu",
    cuisine: "粉面",
    avgPrice: 23,
    distance: 340,
    rating: 4.5,
    studentScore: 90,
    popularity: 80,
    queue: 2,
    openFrom: 8,
    openTo: 23,
    coupon: { threshold: 20, cut: 5, source: "大众点评", expiry: "03-21" },
    tags: ["快吃", "考试周", "外卖"]
  },
  {
    id: "m13",
    name: "华师后街小龙虾档",
    schoolId: "scnu",
    cuisine: "烧烤夜宵",
    avgPrice: 58,
    distance: 730,
    rating: 4.5,
    studentScore: 85,
    popularity: 92,
    queue: 4,
    openFrom: 17,
    openTo: 2,
    coupon: { threshold: 50, cut: 15, source: "美团", expiry: "03-18" },
    tags: ["夜宵", "聚餐", "重口味"]
  },
  {
    id: "m14",
    name: "师大番茄牛腩面",
    schoolId: "scnu",
    cuisine: "粉面",
    avgPrice: 25,
    distance: 240,
    rating: 4.4,
    studentScore: 91,
    popularity: 88,
    queue: 2,
    openFrom: 8,
    openTo: 23,
    coupon: { threshold: 20, cut: 6, source: "大众点评", expiry: "03-22" },
    tags: ["快吃", "考试周", "外卖"]
  },
  {
    id: "m15",
    name: "三号路韩式拌饭",
    schoolId: "scnu",
    cuisine: "韩式料理",
    avgPrice: 30,
    distance: 390,
    rating: 4.2,
    studentScore: 84,
    popularity: 76,
    queue: 2,
    openFrom: 10,
    openTo: 22,
    coupon: { threshold: 25, cut: 6, source: "美团", expiry: "03-19" },
    tags: ["快吃", "聚餐", "外卖"]
  },
  {
    id: "m16",
    name: "晨光蒸笼点心铺",
    schoolId: "scnu",
    cuisine: "粤式点心",
    avgPrice: 26,
    distance: 310,
    rating: 4.6,
    studentScore: 90,
    popularity: 86,
    queue: 3,
    openFrom: 6,
    openTo: 14,
    coupon: { threshold: 20, cut: 5, source: "大众点评", expiry: "03-16" },
    tags: ["早饭", "快吃", "考试周"]
  },
  {
    id: "m17",
    name: "纸飞机甜品社",
    schoolId: "scnu",
    cuisine: "烘焙甜品",
    avgPrice: 23,
    distance: 420,
    rating: 4.5,
    studentScore: 87,
    popularity: 79,
    queue: 2,
    openFrom: 11,
    openTo: 22,
    coupon: { threshold: 20, cut: 5, source: "美团", expiry: "03-21" },
    tags: ["下午茶", "轻食", "外卖"]
  },
  {
    id: "m18",
    name: "华师松饼咖啡",
    schoolId: "scnu",
    cuisine: "咖啡甜品",
    avgPrice: 29,
    distance: 480,
    rating: 4.4,
    studentScore: 83,
    popularity: 74,
    queue: 1,
    openFrom: 9,
    openTo: 23,
    coupon: { threshold: 25, cut: 5, source: "大众点评", expiry: "03-20" },
    tags: ["学习友好", "下午茶", "考试周"]
  },
  {
    id: "m19",
    name: "广工铁板烧肉饭",
    schoolId: "gdu",
    cuisine: "盖饭快餐",
    avgPrice: 27,
    distance: 350,
    rating: 4.3,
    studentScore: 88,
    popularity: 89,
    queue: 2,
    openFrom: 10,
    openTo: 22,
    coupon: { threshold: 25, cut: 7, source: "美团", expiry: "03-19" },
    tags: ["快吃", "外卖", "重口味"]
  },
  {
    id: "m20",
    name: "工科人自选快炒",
    schoolId: "gdu",
    cuisine: "川湘菜",
    avgPrice: 33,
    distance: 290,
    rating: 4.5,
    studentScore: 90,
    popularity: 94,
    queue: 3,
    openFrom: 10,
    openTo: 23,
    coupon: { threshold: 30, cut: 8, source: "美团", expiry: "03-20" },
    tags: ["快吃", "聚餐", "外卖"]
  },
  {
    id: "m21",
    name: "科创园砂锅粥",
    schoolId: "gdu",
    cuisine: "砂锅粥",
    avgPrice: 29,
    distance: 430,
    rating: 4.6,
    studentScore: 92,
    popularity: 84,
    queue: 2,
    openFrom: 16,
    openTo: 1,
    coupon: { threshold: 25, cut: 7, source: "大众点评", expiry: "03-18" },
    tags: ["夜宵", "考试周", "外卖"]
  },
  {
    id: "m22",
    name: "社团聚会烤肉店",
    schoolId: "gdu",
    cuisine: "韩式料理",
    avgPrice: 56,
    distance: 670,
    rating: 4.4,
    studentScore: 84,
    popularity: 90,
    queue: 4,
    openFrom: 11,
    openTo: 1,
    coupon: { threshold: 50, cut: 12, source: "美团", expiry: "03-22" },
    tags: ["聚餐", "夜宵", "重口味"]
  },
  {
    id: "m23",
    name: "运动场低脂轻食碗",
    schoolId: "gdu",
    cuisine: "轻食沙拉",
    avgPrice: 26,
    distance: 270,
    rating: 4.2,
    studentScore: 86,
    popularity: 72,
    queue: 1,
    openFrom: 9,
    openTo: 21,
    coupon: { threshold: 20, cut: 5, source: "大众点评", expiry: "03-17" },
    tags: ["轻食", "快吃", "外卖"]
  },
  {
    id: "m24",
    name: "广工北区重庆小面",
    schoolId: "gdu",
    cuisine: "粉面",
    avgPrice: 18,
    distance: 210,
    rating: 4.3,
    studentScore: 89,
    popularity: 82,
    queue: 2,
    openFrom: 7,
    openTo: 0,
    coupon: { threshold: 15, cut: 4, source: "美团", expiry: "03-21" },
    tags: ["快吃", "重口味", "考试周"]
  },
  {
    id: "m25",
    name: "广大西门牛肉火锅",
    schoolId: "gzhu",
    cuisine: "火锅",
    avgPrice: 63,
    distance: 590,
    rating: 4.6,
    studentScore: 88,
    popularity: 93,
    queue: 4,
    openFrom: 11,
    openTo: 1,
    coupon: { threshold: 60, cut: 18, source: "大众点评", expiry: "03-22" },
    tags: ["聚餐", "夜宵", "重口味"]
  },
  {
    id: "m26",
    name: "桂花巷煲仔饭",
    schoolId: "gzhu",
    cuisine: "煲仔饭",
    avgPrice: 24,
    distance: 260,
    rating: 4.4,
    studentScore: 91,
    popularity: 87,
    queue: 2,
    openFrom: 10,
    openTo: 22,
    coupon: { threshold: 20, cut: 6, source: "美团", expiry: "03-20" },
    tags: ["快吃", "考试周", "外卖"]
  },
  {
    id: "m27",
    name: "青春麻辣拌",
    schoolId: "gzhu",
    cuisine: "麻辣烫",
    avgPrice: 23,
    distance: 230,
    rating: 4.2,
    studentScore: 87,
    popularity: 85,
    queue: 2,
    openFrom: 10,
    openTo: 23,
    coupon: { threshold: 20, cut: 5, source: "美团", expiry: "03-18" },
    tags: ["快吃", "重口味", "外卖"]
  },
  {
    id: "m28",
    name: "考前续命咖喱屋",
    schoolId: "gzhu",
    cuisine: "咖喱饭",
    avgPrice: 32,
    distance: 330,
    rating: 4.5,
    studentScore: 90,
    popularity: 81,
    queue: 2,
    openFrom: 10,
    openTo: 22,
    coupon: { threshold: 30, cut: 7, source: "大众点评", expiry: "03-21" },
    tags: ["考试周", "外卖", "快吃"]
  },
  {
    id: "m29",
    name: "学生价披萨工坊",
    schoolId: "gzhu",
    cuisine: "西式简餐",
    avgPrice: 36,
    distance: 500,
    rating: 4.3,
    studentScore: 84,
    popularity: 78,
    queue: 3,
    openFrom: 11,
    openTo: 0,
    coupon: { threshold: 30, cut: 8, source: "美团", expiry: "03-19" },
    tags: ["聚餐", "外卖", "夜宵"]
  },
  {
    id: "m30",
    name: "广大甜辣炸鸡站",
    schoolId: "gzhu",
    cuisine: "西式简餐",
    avgPrice: 28,
    distance: 370,
    rating: 4.1,
    studentScore: 82,
    popularity: 75,
    queue: 2,
    openFrom: 12,
    openTo: 2,
    coupon: { threshold: 25, cut: 6, source: "大众点评", expiry: "03-22" },
    tags: ["夜宵", "重口味", "外卖"]
  }
];

const spreadMetaById = (() => {
  const grouped = {};
  seedMerchants.forEach((item) => {
    if (!grouped[item.schoolId]) {
      grouped[item.schoolId] = [];
    }
    grouped[item.schoolId].push(item.id);
  });

  Object.values(grouped).forEach((ids) => ids.sort((a, b) => a.localeCompare(b)));

  const meta = {};
  Object.entries(grouped).forEach(([schoolId, ids]) => {
    ids.forEach((id, index) => {
      meta[id] = { schoolId, index, total: ids.length };
    });
  });
  return meta;
})();

const quickTags = [
  { id: "all", label: "全部" },
  { id: "cheap20", label: "人均20内" },
  { id: "fast", label: "10分钟快吃" },
  { id: "late", label: "夜宵回血" },
  { id: "group", label: "社团聚餐" },
  { id: "delivery", label: "可拼单外卖" },
  { id: "healthy", label: "低脂轻食" },
  { id: "queueLow", label: "免排队" },
  { id: "spicy", label: "重口味" },
  { id: "exam", label: "考试周友好" },
  { id: "saveMore", label: "立减8元+" }
];

const reviewSamples = [
  "课后直奔这家，出餐快，晚自习前来得及。",
  "券后价格很顶，宿舍群已经二刷。",
  "分量比想象大，男生吃也够饱。",
  "味道稳定，考试周不想踩雷就选它。",
  "高峰期稍微排队，但翻台速度还可以。",
  "适合拼单，外卖到宿舍温度还不错。",
  "性价比在线，和点评评分基本一致。",
  "老板态度不错，备注口味会认真看。"
];

const userNames = ["大一学妹", "理工男", "研一同学", "社团团长", "宿舍4号", "考研人", "夜猫子"];

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

function seededBetween(seed, min, max) {
  const base = Math.abs(hashCode(seed)) % 1000;
  return min + (base / 1000) * (max - min);
}

function clamp(num, min, max) {
  return Math.min(max, Math.max(min, num));
}

function toRadian(value) {
  return (value * Math.PI) / 180;
}

function distanceMeters(latA, lngA, latB, lngB) {
  const earthRadius = 6371000;
  const dLat = toRadian(latB - latA);
  const dLng = toRadian(lngB - lngA);
  const lat1 = toRadian(latA);
  const lat2 = toRadian(latB);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return Math.round(earthRadius * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))));
}

function toGeoOffset(lat, meterNorth, meterEast) {
  const dLat = meterNorth / 111320;
  const cosLat = Math.max(Math.cos(toRadian(lat)), 0.2);
  const dLng = meterEast / (111320 * cosLat);
  return { dLat, dLng };
}

function getDistributedPosition(school, spreadMeta, seed) {
  const safeTotal = Math.max(1, spreadMeta.total);
  const i = spreadMeta.index;
  const baseAngle = (2 * Math.PI * i) / safeTotal;
  const spiralAngle = i * 0.58;
  const jitterAngle = seededBetween(`${seed}-ang`, -0.26, 0.26);
  const angle = baseAngle + spiralAngle + jitterAngle;

  const ring = Math.floor(i / 4);
  const baseRadius = 360 + ring * 165 + (i % 4) * 120;
  const jitterRadius = seededBetween(`${seed}-rad`, 40, 190);
  const radius = clamp(baseRadius + jitterRadius, 320, 1800);

  const meterEast = radius * Math.sin(angle);
  const meterNorth = radius * Math.cos(angle);
  const offset = toGeoOffset(school.lat, meterNorth, meterEast);
  const lat = Number((school.lat + offset.dLat).toFixed(6));
  const lng = Number((school.lng + offset.dLng).toFixed(6));
  const distance = distanceMeters(school.lat, school.lng, lat, lng);

  return { lat, lng, distance };
}

function buildMerchantAddress(merchant, school) {
  const pool = schoolStreetPool[merchant.schoolId] || ["外环东路"];
  const street = pool[Math.abs(hashCode(`${merchant.id}-street`)) % pool.length];
  const number = 8 + (Math.abs(hashCode(`${merchant.id}-number`)) % 160);
  return `广州市番禺区大学城${street}${number}号（近${school.short}校区）`;
}

function hourText(hour) {
  const safe = ((hour % 24) + 24) % 24;
  return `${String(safe).padStart(2, "0")}:00`;
}

function isOpenNow(merchant) {
  const h = new Date().getHours();
  if (merchant.openFrom === merchant.openTo) {
    return true;
  }
  if (merchant.openFrom < merchant.openTo) {
    return h >= merchant.openFrom && h < merchant.openTo;
  }
  return h >= merchant.openFrom || h < merchant.openTo;
}

function getSchoolById(id) {
  return schools.find((item) => item.id === id);
}

function getNearestSchool(lat, lng) {
  let nearest = null;
  schools.forEach((school) => {
    const meter = distanceMeters(lat, lng, school.lat, school.lng);
    if (!nearest || meter < nearest.distance) {
      nearest = { school, distance: meter };
    }
  });
  return nearest;
}

function normalizePoiName(rawName) {
  return String(rawName || "")
    .replace(/\s+/g, " ")
    .trim();
}

function isInvalidPoiName(name) {
  if (!name || name.length < 2 || name.length > 42) return true;
  if (/^\d+栋$/.test(name) || /^\d+号楼$/.test(name) || /^\d+楼$/.test(name)) return true;
  if (/^(A|B|C|D)\d+$/i.test(name)) return true;
  if (/教学楼|实验楼|图书馆|停车场|宿舍楼|学院楼/.test(name)) return true;
  return false;
}

function inferCuisineFromPoi(name, cuisineRaw, amenity) {
  const text = `${name} ${cuisineRaw || ""} ${amenity || ""}`.toLowerCase();
  if (/咖啡|茶|奶茶|甜品|雪|冰城|喜茶|瑞幸|库迪|茶百道|霸王茶姬|coffee|cafe/.test(text)) return "咖啡甜品";
  if (/麦当劳|肯德基|萨莉亚|披萨|汉堡|牛排|炸鸡|western|pizza|burger/.test(text)) return "西式简餐";
  if (/火锅|鸡锅|锅物|粥底|麻辣烫|串串|hotpot/.test(text)) return "火锅";
  if (/烧烤|烤肉|餐吧|龙虾|barbecue|grill/.test(text)) return "烧烤夜宵";
  if (/面|粉|米线|沙县|馄饨|肠粉|粿条|noodle/.test(text)) return "粉面";
  if (/粥/.test(text)) return "砂锅粥";
  if (/点心|茶楼|早茶|虾饺|烧卖|dim/.test(text)) return "粤式点心";
  if (/寿司|日料|刺身|丼|拉面|japanese/.test(text)) return "日料";
  if (/韩式|石锅|年糕|部队锅|korean/.test(text)) return "韩式料理";
  if (/轻食|沙拉/.test(text)) return "轻食沙拉";
  if (/食堂|饭堂|盖饭|快餐|饭/.test(text)) return "盖饭快餐";
  return "川湘菜";
}

function estimateAvgPrice(cuisine, seed) {
  const base = {
    "盖饭快餐": 23,
    川湘菜: 34,
    粉面: 21,
    "烧烤夜宵": 43,
    "轻食沙拉": 29,
    "饺子馄饨": 20,
    "砂锅煲仔": 32,
    "港式茶餐": 30,
    日料: 40,
    麻辣烫: 24,
    韩式料理: 33,
    "粤式点心": 26,
    烘焙甜品: 22,
    "咖啡甜品": 24,
    砂锅粥: 27,
    火锅: 58,
    煲仔饭: 25,
    咖喱饭: 31,
    "西式简餐": 31
  }[cuisine] || 28;
  const jitter = Math.round(seededBetween(`${seed}-price`, -4, 8));
  return clamp(base + jitter, 12, 78);
}

function deriveOpenHours(name, cuisine, amenity) {
  const text = `${name} ${cuisine} ${amenity || ""}`;
  let openFrom = 10;
  let openTo = 22;
  if (/食堂|饭堂|面|粉|粥|早餐|早茶|点心/.test(text)) {
    openFrom = 7;
    openTo = 21;
  }
  if (/咖啡|茶|奶茶|甜品|cafe|coffee/.test(text)) {
    openFrom = 9;
    openTo = 23;
  }
  if (/火锅|烧烤|餐吧|龙虾|鸡锅|夜/.test(text)) {
    openFrom = 16;
    openTo = 2;
  }
  return { openFrom, openTo };
}

function buildCoupon(avgPrice, seed) {
  const thresholdBase = Math.max(15, Math.floor(avgPrice / 5) * 5);
  const threshold = thresholdBase > avgPrice ? Math.max(10, thresholdBase - 5) : thresholdBase;
  const maxCut = Math.min(18, Math.max(4, Math.floor(threshold * 0.35)));
  const cut = clamp(Math.round(seededBetween(`${seed}-coupon`, 3, maxCut)), 3, 18);
  const source = Math.abs(hashCode(seed)) % 2 === 0 ? "美团" : "大众点评";
  const expireInDays = 2 + (Math.abs(hashCode(`${seed}-exp`)) % 9);
  const expiryDate = new Date(Date.now() + expireInDays * 24 * 60 * 60 * 1000);
  const expiry = `${String(expiryDate.getMonth() + 1).padStart(2, "0")}-${String(expiryDate.getDate()).padStart(2, "0")}`;
  return { threshold, cut, source, expiry };
}

function deriveTagsFromPoi(name, cuisine, avgPrice) {
  const tags = ["外卖"];
  const text = `${name} ${cuisine}`;
  if (avgPrice <= 28 || /快餐|食堂|饭堂|面|粉|粥/.test(text)) {
    tags.push("快吃", "考试周");
  }
  if (/火锅|烧烤|烤|餐吧|龙虾|鸡锅/.test(text)) {
    tags.push("夜宵", "聚餐", "重口味");
  }
  if (/咖啡|茶|奶茶|甜品|雪|冰城/.test(text)) {
    tags.push("下午茶", "学习友好");
  }
  if (/轻食|沙拉/.test(text)) {
    tags.push("轻食");
  }
  if (avgPrice >= 42) {
    tags.push("聚餐");
  }
  if (tags.length < 3) {
    tags.push("快吃");
  }
  return [...new Set(tags)].slice(0, 4);
}

function buildPlatformLinks(name) {
  const keyword = encodeURIComponent(name);
  return {
    meituan: `https://www.meituan.com/s/${keyword}/`,
    dianping: `https://www.dianping.com/search/keyword/4/0_${keyword}`
  };
}

function buildMerchantFromRealPoi(poi, index) {
  const lat = Number(poi.lat);
  const lng = Number(poi.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  const name = normalizePoiName(poi.name);
  if (isInvalidPoiName(name)) return null;

  const nearest = getNearestSchool(lat, lng);
  const preferredSchool = getSchoolById(poi.schoolId);
  const preferredDistance = preferredSchool ? distanceMeters(lat, lng, preferredSchool.lat, preferredSchool.lng) : Infinity;
  const picked = preferredSchool && preferredDistance <= 2800 ? { school: preferredSchool, distance: preferredDistance } : nearest;
  if (!picked || picked.distance > 2800) return null;

  const seed = `${poi.id || index}-${name}`;
  const cuisine = inferCuisineFromPoi(name, poi.cuisineRaw, poi.amenity);
  const avgPrice = estimateAvgPrice(cuisine, seed);
  const { openFrom, openTo } = deriveOpenHours(name, cuisine, poi.amenity);
  const school = picked.school;

  return {
    id: `real-${poi.id || hashCode(seed)}`,
    name,
    schoolId: school.id,
    cuisine,
    avgPrice,
    distance: picked.distance,
    rating: Number(seededBetween(`${seed}-rating`, 4.1, 4.8).toFixed(1)),
    studentScore: Math.round(seededBetween(`${seed}-student`, 82, 95)),
    popularity: Math.round(seededBetween(`${seed}-pop`, 74, 97)),
    queue: Math.round(seededBetween(`${seed}-queue`, 1, 4)),
    openFrom,
    openTo,
    coupon: buildCoupon(avgPrice, seed),
    tags: deriveTagsFromPoi(name, cuisine, avgPrice),
    lat: Number(lat.toFixed(6)),
    lng: Number(lng.toFixed(6)),
    address: poi.address && !poi.address.endsWith("周边") ? poi.address : `${school.name}周边（以地图点位为准）`,
    links: buildPlatformLinks(name)
  };
}

function buildMerchantsFromRealPoi(poiList) {
  if (!Array.isArray(poiList) || !poiList.length) return [];

  const seen = new Set();
  const mapped = [];
  poiList.forEach((poi, index) => {
    const merchant = buildMerchantFromRealPoi(poi, index);
    if (!merchant) return;
    const key = `${merchant.schoolId}-${merchant.name}-${merchant.lat.toFixed(5)}-${merchant.lng.toFixed(5)}`;
    if (seen.has(key)) return;
    seen.add(key);
    mapped.push(merchant);
  });

  const grouped = {};
  mapped.forEach((merchant) => {
    if (!grouped[merchant.schoolId]) grouped[merchant.schoolId] = [];
    grouped[merchant.schoolId].push(merchant);
  });

  const selected = schools.flatMap((school) =>
    (grouped[school.id] || []).sort((a, b) => a.distance - b.distance || b.popularity - a.popularity).slice(0, 12)
  );

  return selected;
}

function getFinalPrice(merchant) {
  if (!merchant.coupon) return merchant.avgPrice;
  const cut = merchant.avgPrice >= merchant.coupon.threshold ? merchant.coupon.cut : 0;
  return Math.max(6, merchant.avgPrice - cut);
}

function getSaving(merchant) {
  return Math.max(0, merchant.avgPrice - getFinalPrice(merchant));
}

function getRecommendScore(merchant) {
  return (
    merchant.studentScore * 0.45 +
    merchant.rating * 12 +
    merchant.popularity * 0.25 +
    getSaving(merchant) * 2.2 -
    merchant.distance * 0.03 -
    merchant.queue * 2
  );
}

function getQueueText(queue) {
  if (queue <= 1) return "基本免排队";
  if (queue === 2) return "排队10分钟内";
  if (queue === 3) return "高峰排队中等";
  return "高峰排队较长";
}

function getFeatureList(merchant) {
  const byTag = {
    快吃: "课间快吃友好",
    外卖: "支持宿舍配送",
    夜宵: "夜间时段可吃",
    聚餐: "多人AA体验好",
    重口味: "辣度可调更下饭",
    轻食: "减脂期可选",
    考试周: "考试周稳妥套餐",
    早饭: "早八可冲",
    下午茶: "下午茶搭配丰富",
    学习友好: "有座位可学习"
  };

  const features = merchant.tags.map((tag) => byTag[tag]).filter(Boolean);
  features.push(getQueueText(merchant.queue));

  if (merchant.distance <= 300) {
    features.push("步行5分钟可达");
  }
  return [...new Set(features)].slice(0, 3);
}

function getHotMenu(merchant) {
  const pool = cuisineMenus[merchant.cuisine] || cuisineMenus["西式简餐"];
  const start = Math.abs(hashCode(`${merchant.id}-menu`)) % pool.length;
  return Array.from({ length: 4 }).map((_, index) => {
    const item = pool[(start + index) % pool.length];
    const delta = (Math.abs(hashCode(`${merchant.id}-${index}`)) % 5) - 2;
    return {
      name: item[0],
      price: Math.max(6, item[1] + delta)
    };
  });
}

function getCoverKeyword(cuisine) {
  const map = {
    "盖饭快餐": "rice,bowl",
    川湘菜: "spicy,chinese",
    粉面: "noodle,soup",
    "烧烤夜宵": "bbq,grill",
    "轻食沙拉": "salad,healthy",
    "饺子馄饨": "dumpling,food",
    "砂锅煲仔": "claypot,stew",
    "港式茶餐": "hongkong,cafe",
    日料: "sushi,japanese",
    麻辣烫: "hotpot,spicy",
    韩式料理: "korean,food",
    "粤式点心": "dimsum,steamer",
    烘焙甜品: "dessert,bakery",
    "咖啡甜品": "coffee,dessert",
    砂锅粥: "congee,rice",
    火锅: "hotpot,dinner",
    煲仔饭: "claypot,rice",
    咖喱饭: "curry,rice",
    "西式简餐": "burger,pasta"
  };
  return map[cuisine] || "food,restaurant";
}

function getUniqueCover(merchant) {
  const keyword = getCoverKeyword(merchant.cuisine);
  const lock = (Math.abs(hashCode(`${merchant.id}-${merchant.name}`)) % 8000) + 1;
  return `https://loremflickr.com/1400/960/${keyword},food?lock=${lock}`;
}

function seedReviews(merchant) {
  const count = 3 + (Math.abs(hashCode(`${merchant.id}-rv`)) % 2);
  return Array.from({ length: count }).map((_, index) => {
    const text = reviewSamples[(Math.abs(hashCode(`${merchant.id}-txt-${index}`)) + index) % reviewSamples.length];
    const score = 4 + (Math.abs(hashCode(`${merchant.id}-score-${index}`)) % 2);
    const user = userNames[(Math.abs(hashCode(`${merchant.id}-user-${index}`)) + index) % userNames.length];
    const daysAgo = 1 + (Math.abs(hashCode(`${merchant.id}-days-${index}`)) % 18);
    const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
    return {
      user,
      score,
      text,
      verified: index % 2 === 0,
      date: `${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    };
  });
}

function withMapPosition(merchant) {
  const school = getSchoolById(merchant.schoolId);
  const spreadMeta = spreadMetaById[merchant.id] || { index: 0, total: 1 };
  const distributed = getDistributedPosition(school, spreadMeta, merchant.id);
  const hasRealCoords = Number.isFinite(merchant.lat) && Number.isFinite(merchant.lng);
  const lat = hasRealCoords ? Number(merchant.lat) : distributed.lat;
  const lng = hasRealCoords ? Number(merchant.lng) : distributed.lng;
  const distance = Number.isFinite(merchant.distance) ? merchant.distance : distanceMeters(school.lat, school.lng, lat, lng);

  return {
    ...merchant,
    distance,
    lat,
    lng,
    address: merchant.address || buildMerchantAddress(merchant, school),
    cover: getUniqueCover(merchant),
    hotMenu: getHotMenu(merchant),
    reviews: seedReviews(merchant),
    features: getFeatureList({ ...merchant, distance }),
    links: merchant.links || {
      meituan: "https://www.meituan.com/",
      dianping: "https://www.dianping.com/"
    }
  };
}

const merchants = seedMerchants.map(withMapPosition);

const ultraHdAdCoverPool = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2400&q=90",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=2400&q=90",
  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=2400&q=90",
  "https://images.unsplash.com/photo-1526318472351-c75fcf070305?auto=format&fit=crop&w=2400&q=90",
  "https://images.unsplash.com/photo-1604908554027-57680f6fb4ff?auto=format&fit=crop&w=2400&q=90",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2400&q=90",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=2400&q=90",
  "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=2400&q=90"
];

const ANALYTICS_STORAGE_KEY = "campusFoodAnalyticsEventsV1";
const ANALYTICS_EVENT_TYPES = {
  page_view: { label: "页面访问", desc: "页面初始化或刷新访问行为" },
  ad_click: { label: "广告点击", desc: "点击顶部滚动广告查看商家详情" },
  school_select: { label: "校区选择", desc: "通过筛选、地图或定位触发校区切换" },
  filter_change: { label: "筛选变化", desc: "菜系/预算/排序等筛选行为" },
  quick_tag_toggle: { label: "快捷标签", desc: "点击快捷标签进行场景筛选" },
  search_use: { label: "搜索使用", desc: "输入搜索关键词触发搜索行为" },
  search_clear: { label: "搜索清空", desc: "点击清空搜索栏" },
  search_card_click: { label: "搜索结果点击", desc: "点击顶部搜索下拉匹配项" },
  map_merchant_click: { label: "地图点位点击", desc: "点击地图上的餐厅点位" },
  list_detail_click: { label: "列表详情点击", desc: "点击列表中的查看详情" },
  detail_toast_open: { label: "详情弹层打开", desc: "打开餐厅详情弹层" },
  coupon_click: { label: "优惠点击", desc: "点击领券/平台跳转" },
  review_submit: { label: "评价提交", desc: "提交餐厅评价并回流口碑分" },
  plan_generate: { label: "计划生成", desc: "预算计划器生成方案" },
  planner_filter_change: { label: "计划筛选", desc: "预算计划器校区切换" },
  locate_school: { label: "定位校区", desc: "点击定位到我的学校" }
};

const state = {
  search: "",
  school: "all",
  cuisine: "all",
  budget: "all",
  sort: "recommend",
  quickTag: "all",
  selectedId: null,
  mapPinnedMerchantId: null
};

const schoolFilterEl = document.getElementById("school-filter");
const cuisineFilterEl = document.getElementById("cuisine-filter");
const budgetFilterEl = document.getElementById("budget-filter");
const sortFilterEl = document.getElementById("sort-filter");
const searchInputEl = document.getElementById("search-input");
const searchDropdownEl = document.getElementById("search-dropdown");
const quickTagsEl = document.getElementById("quick-tags");
const resultCountEl = document.getElementById("result-count");
const listEl = document.getElementById("merchant-list");
const mapEl = document.getElementById("campus-map");
const mapCampusTabsEl = document.getElementById("map-campus-tabs");
const detailToastEl = document.getElementById("detail-toast");
const detailToastMaskEl = document.getElementById("detail-toast-mask");
const detailToastCloseEl = document.getElementById("detail-toast-close");
const detailToastContentEl = document.getElementById("detail-toast-content");
const couponGridEl = document.getElementById("coupon-grid");
const rankingGridEl = document.getElementById("ranking-grid");
const statsRowEl = document.getElementById("stats-row");
const planBudgetEl = document.getElementById("plan-budget");
const planDaysEl = document.getElementById("plan-days");
const planSchoolEl = document.getElementById("plan-school");
const planOutputEl = document.getElementById("plan-output");
const planGenerateBtnEl = document.getElementById("plan-generate-btn");
const loopGridEl = document.getElementById("loop-grid");
const toastEl = document.getElementById("app-toast");
const dashboardDateEl = document.getElementById("dashboard-date");
const dashboardSchoolEl = document.getElementById("dashboard-school");
const dashboardTodayBtnEl = document.getElementById("dashboard-today-btn");
const analyticsKpisEl = document.getElementById("analytics-kpis");
const analyticsTrendEl = document.getElementById("analytics-trend");
const analyticsEventsEl = document.getElementById("analytics-events");
const analyticsHoursEl = document.getElementById("analytics-hours");
const analyticsCatalogEl = document.getElementById("analytics-catalog");
const analyticsEventRowsEl = document.getElementById("analytics-event-rows");
const cardTemplate = document.getElementById("merchant-card-template");
const topAdTrackEl = document.getElementById("top-ad-track");
const topAdDotsEl = document.getElementById("top-ad-dots");

let lbsMap = null;
let schoolMarkers = [];
let merchantMarkers = [];
let lastMapFocusKey = "";
let pendingMapFlyToId = null;
let toastTimer = null;
let searchTrackTimer = null;
let mapResizeTimer = null;
let topAdTimer = null;
const analyticsState = {
  events: [],
  inited: false
};

function initFilters() {
  schoolFilterEl.innerHTML =
    `<option value="all">全部学校</option>` +
    schools.map((item) => `<option value="${item.id}">${item.name}</option>`).join("");

  const cuisineSet = [...new Set(merchants.map((item) => item.cuisine))].sort((a, b) => a.localeCompare(b, "zh"));
  cuisineFilterEl.innerHTML =
    `<option value="all">全部菜系</option>` + cuisineSet.map((item) => `<option value="${item}">${item}</option>`).join("");

  schoolFilterEl.value = state.school;
  cuisineFilterEl.value = state.cuisine;
  budgetFilterEl.value = state.budget;
  sortFilterEl.value = state.sort;
}

function initPlannerSchoolOptions() {
  planSchoolEl.innerHTML =
    `<option value="all">全部校区</option>` +
    schools.map((item) => `<option value="${item.id}">${item.name}</option>`).join("");
  if (state.school !== "all") {
    planSchoolEl.value = state.school;
  }
}

function pad2(num) {
  return String(num).padStart(2, "0");
}

function toDateKey(dateValue) {
  const d = new Date(dateValue);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function toTimeKey(dateValue) {
  const d = new Date(dateValue);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

function parseDateKey(dateKey) {
  const [y, m, d] = String(dateKey).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function merchantById(id) {
  return merchants.find((item) => item.id === id);
}

function merchantNameById(id) {
  return merchantById(id)?.name || "-";
}

function schoolShortById(id) {
  return getSchoolById(id)?.short || "-";
}

function eventLabel(type) {
  return ANALYTICS_EVENT_TYPES[type]?.label || type;
}

function readStoredAnalytics() {
  try {
    const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveAnalytics() {
  try {
    localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(analyticsState.events));
  } catch (error) {
    // ignore write failures
  }
}

function buildEventRecord(type, payload = {}, dateObj = new Date(), synthetic = false) {
  return {
    id: `e_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    ts: new Date(dateObj).toISOString(),
    date: toDateKey(dateObj),
    time: toTimeKey(dateObj),
    type,
    schoolId: payload.schoolId || (state.school !== "all" ? state.school : ""),
    merchantId: payload.merchantId || "",
    source: payload.source || "",
    value: payload.value ?? "",
    meta: payload.meta || "",
    synthetic
  };
}

function randomMerchantForSchool(schoolId) {
  const pool = merchants.filter((item) => item.schoolId === schoolId);
  if (!pool.length) return null;
  return pool[randInt(0, pool.length - 1)];
}

function randomDateTimeInDay(dateKey) {
  const d = parseDateKey(dateKey);
  d.setHours(randInt(8, 23), randInt(0, 59), randInt(0, 59), 0);
  return d;
}

function seedAnalyticsHistoryIfNeeded() {
  if (analyticsState.events.length) return;

  const totalDays = 14;
  const today = new Date();
  const seeds = [];

  for (let diff = totalDays; diff >= 1; diff -= 1) {
    const target = new Date(today);
    target.setDate(today.getDate() - diff);
    const dateKey = toDateKey(target);

    schools.forEach((school) => {
      const plan = {
        page_view: randInt(28, 72),
        school_select: randInt(8, 22),
        filter_change: randInt(10, 28),
        quick_tag_toggle: randInt(4, 16),
        search_use: randInt(6, 20),
        map_merchant_click: randInt(10, 30),
        list_detail_click: randInt(8, 22),
        detail_toast_open: randInt(8, 22),
        coupon_click: randInt(5, 16),
        plan_generate: randInt(1, 6),
        review_submit: randInt(0, 5)
      };

      Object.entries(plan).forEach(([type, count]) => {
        for (let i = 0; i < count; i += 1) {
          const merchant = randomMerchantForSchool(school.id);
          const withMerchant = ["map_merchant_click", "list_detail_click", "detail_toast_open", "coupon_click", "review_submit"];
          seeds.push(
            buildEventRecord(
              type,
              {
                schoolId: school.id,
                merchantId: withMerchant.includes(type) ? merchant?.id || "" : "",
                source: "seed",
                value: type === "review_submit" ? randInt(3, 5) : ""
              },
              randomDateTimeInDay(dateKey),
              true
            )
          );
        }
      });
    });
  }

  analyticsState.events = seeds.sort((a, b) => String(a.ts).localeCompare(String(b.ts)));
  saveAnalytics();
}

function syncAnalyticsDateBounds() {
  const dates = [...new Set(analyticsState.events.map((item) => item.date))].sort();
  const today = toDateKey(new Date());
  const min = dates[0] || today;
  const max = dates[dates.length - 1] || today;

  dashboardDateEl.min = min;
  dashboardDateEl.max = max;
  if (!dashboardDateEl.value || dashboardDateEl.value < min || dashboardDateEl.value > max) {
    dashboardDateEl.value = max;
  }
}

function trackEvent(type, payload = {}) {
  const event = buildEventRecord(type, payload, new Date(), false);
  analyticsState.events.push(event);

  if (analyticsState.events.length > 14000) {
    analyticsState.events.splice(0, analyticsState.events.length - 14000);
  }

  saveAnalytics();
  renderAnalyticsDashboard();
}

function getFilteredAnalyticsEvents(dateKey, schoolId) {
  return analyticsState.events.filter(
    (item) => item.date === dateKey && (schoolId === "all" || item.schoolId === schoolId)
  );
}

function renderAnalyticsDashboard() {
  if (!analyticsState.inited) return;

  syncAnalyticsDateBounds();
  const dateKey = dashboardDateEl.value || toDateKey(new Date());
  const schoolId = dashboardSchoolEl.value || "all";
  const dayEvents = getFilteredAnalyticsEvents(dateKey, schoolId);

  const counts = {};
  dayEvents.forEach((item) => {
    counts[item.type] = (counts[item.type] || 0) + 1;
  });

  const kpis = [
    { label: "当日总事件", value: dayEvents.length },
    { label: "事件类型覆盖", value: `${Object.keys(ANALYTICS_EVENT_TYPES).filter((key) => (counts[key] || 0) > 0).length}/${Object.keys(ANALYTICS_EVENT_TYPES).length}` },
    { label: "地图点位点击", value: counts.map_merchant_click || 0 },
    { label: "详情弹层打开", value: counts.detail_toast_open || 0 },
    { label: "领券点击", value: counts.coupon_click || 0 },
    { label: "搜索行为", value: counts.search_use || 0 },
    { label: "计划生成", value: counts.plan_generate || 0 },
    { label: "评价提交", value: counts.review_submit || 0 }
  ];

  analyticsKpisEl.innerHTML = kpis
    .map((item) => `<div class="kpi-item"><small>${item.label}</small><strong>${item.value}</strong></div>`)
    .join("");

  const baseDate = parseDateKey(dateKey);
  const trendDates = Array.from({ length: 7 }).map((_, idx) => {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() - (6 - idx));
    return toDateKey(d);
  });
  const trendData = trendDates.map((key) =>
    analyticsState.events.filter((item) => item.date === key && (schoolId === "all" || item.schoolId === schoolId)).length
  );
  const trendMax = Math.max(1, ...trendData);
  analyticsTrendEl.innerHTML = trendDates
    .map((key, idx) => {
      const value = trendData[idx];
      const height = Math.max(6, Math.round((value / trendMax) * 100));
      return `
        <div class="trend-col">
          <div class="trend-track"><span class="trend-fill" style="height:${height}%"></span></div>
          <b>${value}</b>
          <small>${key.slice(5)}</small>
        </div>`;
    })
    .join("");

  const eventDist = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const eventMax = Math.max(1, ...eventDist.map((item) => item[1]));
  analyticsEventsEl.innerHTML = eventDist.length
    ? eventDist
        .map(
          ([type, value]) => `
            <div class="hbar-row">
              <label>${eventLabel(type)}</label>
              <div class="hbar-track"><i style="width:${Math.max(8, Math.round((value / eventMax) * 100))}%"></i></div>
              <b>${value}</b>
            </div>`
        )
        .join("")
    : `<div class="hbar-row"><label>暂无数据</label><div class="hbar-track"><i style="width:0%"></i></div><b>0</b></div>`;

  const hourData = Array.from({ length: 24 }).fill(0);
  dayEvents.forEach((item) => {
    const h = Number(String(item.time || "00:00:00").slice(0, 2));
    if (Number.isFinite(h) && h >= 0 && h < 24) {
      hourData[h] += 1;
    }
  });
  const hourMax = Math.max(1, ...hourData);
  analyticsHoursEl.innerHTML = hourData
    .map((value, hour) => {
      const height = Math.max(4, Math.round((value / hourMax) * 100));
      const label = hour % 3 === 0 ? pad2(hour) : "";
      return `
        <div class="hour-cell">
          <div class="hour-track"><span class="hour-fill" style="height:${height}%"></span></div>
          <small>${label}</small>
        </div>`;
    })
    .join("");

  analyticsCatalogEl.innerHTML = Object.entries(ANALYTICS_EVENT_TYPES)
    .map(([type, meta]) => {
      const value = counts[type] || 0;
      return `<div class="catalog-item"><strong><span>${meta.label}</span><span>${value}</span></strong><p>${meta.desc}</p></div>`;
    })
    .join("");

  const rows = [...dayEvents].sort((a, b) => String(b.ts).localeCompare(String(a.ts))).slice(0, 120);
  analyticsEventRowsEl.innerHTML = rows.length
    ? rows
        .map((item) => {
          const valueText = item.value !== "" && item.value !== null ? `v:${item.value}` : "";
          const sourceText = item.source || "-";
          const info = [sourceText, valueText].filter(Boolean).join(" / ");
          return `
          <tr>
            <td>${item.time}</td>
            <td>${eventLabel(item.type)}</td>
            <td>${schoolShortById(item.schoolId)}</td>
            <td>${merchantNameById(item.merchantId)}</td>
            <td>${info || "-"}</td>
          </tr>`;
        })
        .join("")
    : `<tr><td colspan="5">该日期暂无事件数据</td></tr>`;
}

function initAnalyticsBoard() {
  analyticsState.events = readStoredAnalytics();
  seedAnalyticsHistoryIfNeeded();

  dashboardSchoolEl.innerHTML =
    `<option value="all">全部校区</option>` +
    schools.map((item) => `<option value="${item.id}">${item.short}</option>`).join("");
  dashboardSchoolEl.value = "all";

  syncAnalyticsDateBounds();
  dashboardDateEl.value = dashboardDateEl.max || toDateKey(new Date());

  dashboardDateEl.addEventListener("change", () => {
    renderAnalyticsDashboard();
  });
  dashboardSchoolEl.addEventListener("change", () => {
    renderAnalyticsDashboard();
  });
  dashboardTodayBtnEl.addEventListener("click", () => {
    dashboardDateEl.value = toDateKey(new Date());
    renderAnalyticsDashboard();
  });

  analyticsState.inited = true;
  renderAnalyticsDashboard();
}

function renderQuickTags() {
  quickTagsEl.innerHTML = quickTags
    .map(
      (item) =>
        `<button class="tag ${state.quickTag === item.id ? "active" : ""}" data-tag="${item.id}">${item.label}</button>`
    )
    .join("");

  quickTagsEl.querySelectorAll("[data-tag]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.tag;
      state.quickTag = state.quickTag === next ? "all" : next;
      state.mapPinnedMerchantId = null;
      trackEvent("quick_tag_toggle", { source: state.quickTag, schoolId: state.school });
      renderAll();
    });
  });
}

function tagMatches(merchant) {
  const map = {
    all: () => true,
    cheap20: () => getFinalPrice(merchant) <= 20,
    fast: () => merchant.tags.includes("快吃"),
    late: () => merchant.tags.includes("夜宵"),
    group: () => merchant.tags.includes("聚餐"),
    delivery: () => merchant.tags.includes("外卖"),
    healthy: () => merchant.tags.includes("轻食"),
    queueLow: () => merchant.queue <= 2,
    spicy: () => merchant.tags.includes("重口味"),
    exam: () => merchant.tags.includes("考试周"),
    saveMore: () => getSaving(merchant) >= 8
  };
  return map[state.quickTag]();
}

function getFilteredMerchants(options = {}) {
  const { ignoreSchool = false, ignoreSort = false } = options;
  const keyword = state.search.trim().toLowerCase();

  const filtered = merchants.filter((merchant) => {
    const schoolOk = ignoreSchool || state.school === "all" || merchant.schoolId === state.school;
    const cuisineOk = state.cuisine === "all" || merchant.cuisine === state.cuisine;
    const budgetOk = state.budget === "all" || getFinalPrice(merchant) <= Number(state.budget);

    const keywordTarget = [
      merchant.name,
      merchant.cuisine,
      merchant.address,
      getSchoolById(merchant.schoolId)?.name || "",
      ...merchant.tags,
      ...merchant.features,
      ...merchant.hotMenu.map((item) => item.name)
    ]
      .join(" ")
      .toLowerCase();

    const keywordOk = !keyword || keywordTarget.includes(keyword);

    return schoolOk && cuisineOk && budgetOk && keywordOk && tagMatches(merchant);
  });

  const sorter = {
    recommend: (a, b) => getRecommendScore(b) - getRecommendScore(a),
    finalPrice: (a, b) => getFinalPrice(a) - getFinalPrice(b),
    rating: (a, b) => b.rating - a.rating,
    studentScore: (a, b) => b.studentScore - a.studentScore,
    distance: (a, b) => a.distance - b.distance,
    popularity: (a, b) => b.popularity - a.popularity
  };

  return ignoreSort ? filtered : filtered.sort(sorter[state.sort]);
}

function renderStats(filtered) {
  const useList = filtered.length ? filtered : merchants;
  const openCount = useList.filter((item) => isOpenNow(item)).length;
  const currentSchool =
    state.school === "all"
      ? "全部校区"
      : (getSchoolById(state.school)?.name || "未定位").replace("（大学城校区）", "");
  const avgFinal = useList.reduce((sum, item) => sum + getFinalPrice(item), 0) / useList.length;
  const avgSave = useList.reduce((sum, item) => sum + getSaving(item), 0) / useList.length;
  const couponCount = useList.filter((item) => getSaving(item) > 0).length;

  const stats = [
    { label: "当前可选店铺", value: `${useList.length}` },
    { label: "当前定位校区", value: currentSchool },
    { label: "券后均价", value: `¥${avgFinal.toFixed(1)}` },
    { label: "平均可省", value: `¥${avgSave.toFixed(1)}` },
    { label: "当前营业/可领券", value: `${openCount}/${couponCount}` }
  ];

  statsRowEl.innerHTML = stats
    .map(
      (item) => `
      <div class="stat-item">
        <div class="stat-label">${item.label}</div>
        <div class="stat-value">${item.value}</div>
      </div>`
    )
    .join("");
}

function renderMapCampusTabs(countSource) {
  const total = countSource.length;
  mapCampusTabsEl.innerHTML =
    `<button class="map-campus-chip ${state.school === "all" ? "active" : ""}" data-school="all">全部校区 · ${total}家</button>` +
    schools
      .map((school) => {
        const count = countSource.filter((item) => item.schoolId === school.id).length;
        return `<button class="map-campus-chip ${state.school === school.id ? "active" : ""}" data-school="${school.id}">${school.short} · ${count}家</button>`;
      })
      .join("");

  mapCampusTabsEl.querySelectorAll("[data-school]").forEach((node) => {
    node.addEventListener("click", () => {
      state.school = node.dataset.school;
      state.mapPinnedMerchantId = null;
      trackEvent("school_select", { source: "map_tab", schoolId: state.school });
      schoolFilterEl.value = state.school;
      localStorage.setItem("favSchool", state.school);
      if (planSchoolEl.value === "all" && state.school !== "all") {
        planSchoolEl.value = state.school;
      }
      lastMapFocusKey = "";
      renderAll();
    });
  });
}

function showMerchantToast(merchant, prefix = "已打开餐厅详情") {
  if (!toastEl || !merchant) return;
  const schoolShort = getSchoolById(merchant.schoolId)?.short || "校区";
  toastEl.innerHTML = `<strong>${prefix}</strong>${merchant.name} · ${schoolShort} · ${merchant.distance}m · 券后¥${getFinalPrice(
    merchant
  )}`;
  toastEl.classList.add("show");
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

function hideSearchDropdown() {
  if (!searchDropdownEl) return;
  searchDropdownEl.classList.add("hidden");
  searchDropdownEl.innerHTML = "";
}

function renderSearchDropdown(sourceList) {
  if (!searchDropdownEl) return;

  const keyword = state.search.trim();
  if (!keyword) {
    hideSearchDropdown();
    return;
  }

  const items = [...sourceList]
    .sort((a, b) => getRecommendScore(b) - getRecommendScore(a))
    .slice(0, 8);

  if (!items.length) {
    searchDropdownEl.innerHTML = `<div class="search-dropdown-empty">未找到匹配商家，请换个关键词试试</div>`;
    searchDropdownEl.classList.remove("hidden");
    return;
  }

  searchDropdownEl.innerHTML = items
    .map(
      (item) => `
        <button class="search-dropdown-item" type="button" data-search-merchant-id="${item.id}">
          <img class="search-dropdown-cover" src="${item.cover}" alt="${item.name}" />
          <div class="search-dropdown-meta">
            <span class="search-dropdown-name">${item.name}</span>
            <span class="search-dropdown-desc">${getSchoolById(item.schoolId).short} · ${item.cuisine} · 券后¥${getFinalPrice(item)}</span>
          </div>
        </button>`
    )
    .join("");
  searchDropdownEl.classList.remove("hidden");

  searchDropdownEl.querySelectorAll("[data-search-merchant-id]").forEach((node) => {
    node.addEventListener("click", () => {
      const merchant = merchants.find((item) => item.id === node.dataset.searchMerchantId);
      if (!merchant) return;

      state.selectedId = merchant.id;
      state.school = merchant.schoolId;
      state.mapPinnedMerchantId = null;
      pendingMapFlyToId = merchant.id;
      schoolFilterEl.value = state.school;
      if (planSchoolEl.value === "all") {
        planSchoolEl.value = state.school;
      }
      localStorage.setItem("favSchool", state.school);
      lastMapFocusKey = "";
      trackEvent("search_card_click", {
        source: "search_dropdown",
        schoolId: merchant.schoolId,
        merchantId: merchant.id
      });

      state.search = "";
      searchInputEl.value = "";
      hideSearchDropdown();
      renderAll();
      openDetailToast(merchant.id, "搜索结果详情");
    });
  });
}

function renderTopAds() {
  if (!topAdTrackEl || !topAdDotsEl) return;

  const adList = [...merchants]
    .sort((a, b) => b.popularity - a.popularity || getRecommendScore(b) - getRecommendScore(a))
    .slice(0, 6)
    .map((merchant, index) => ({
      ...merchant,
      adCover: ultraHdAdCoverPool[index % ultraHdAdCoverPool.length]
    }));

  if (!adList.length) {
    topAdTrackEl.innerHTML = `<div class="ad-hero-empty">暂无广告数据</div>`;
    topAdDotsEl.innerHTML = "";
    return;
  }

  const loopSlides = [...adList, adList[0]];
  topAdTrackEl.innerHTML = loopSlides
    .map(
      (merchant, index) => `
      <button class="ad-hero-card" type="button" data-ad-merchant-id="${merchant.id}">
        <img class="ad-hero-image" src="${merchant.adCover}" alt="${merchant.name}" ${index === 0 ? "loading=\"eager\"" : "loading=\"lazy\""} />
        <span class="ad-hero-mask"></span>
        <div class="ad-hero-caption">
          <span class="ad-hero-badge">大学生热推广告</span>
          <h3 class="ad-hero-title">${merchant.name}</h3>
          <p class="ad-hero-meta">${getSchoolById(merchant.schoolId).short} · ${merchant.cuisine} · 券后¥${getFinalPrice(
            merchant
          )} · 点击查看详情</p>
        </div>
      </button>`
    )
    .join("");

  topAdDotsEl.innerHTML = adList
    .map(
      (_, index) =>
        `<button class="ad-hero-dot ${index === 0 ? "active" : ""}" type="button" data-ad-dot="${index}" aria-label="查看第${index + 1}张广告"></button>`
    )
    .join("");

  let currentIndex = 0;
  const total = adList.length;

  const syncDots = () => {
    const realIndex = currentIndex % total;
    topAdDotsEl.querySelectorAll("[data-ad-dot]").forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === realIndex);
    });
  };

  const moveTo = (targetIndex, animate = true) => {
    topAdTrackEl.style.transition = animate ? "transform 460ms cubic-bezier(0.4, 0, 0.2, 1)" : "none";
    topAdTrackEl.style.transform = `translateX(-${targetIndex * 100}%)`;
    currentIndex = targetIndex;
    syncDots();
  };

  const startAuto = () => {
    if (topAdTimer) {
      clearInterval(topAdTimer);
    }
    topAdTimer = setInterval(() => {
      moveTo(currentIndex + 1, true);
    }, 3000);
  };

  moveTo(0, false);
  startAuto();

  topAdTrackEl.ontransitionend = () => {
    if (currentIndex === total) {
      moveTo(0, false);
    }
  };

  const adHeroEl = topAdTrackEl.closest(".ad-hero");
  if (adHeroEl) {
    adHeroEl.onmouseenter = () => {
      if (topAdTimer) {
        clearInterval(topAdTimer);
      }
    };
    adHeroEl.onmouseleave = () => {
      startAuto();
    };
  }

  topAdDotsEl.querySelectorAll("[data-ad-dot]").forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = Number(dot.dataset.adDot || 0);
      if (!Number.isFinite(target)) return;
      moveTo(target, true);
      startAuto();
    });
  });

  topAdTrackEl.querySelectorAll("[data-ad-merchant-id]").forEach((node) => {
    node.addEventListener("click", () => {
      const merchant = merchants.find((item) => item.id === node.dataset.adMerchantId);
      if (!merchant) return;

      state.selectedId = merchant.id;
      state.school = merchant.schoolId;
      state.mapPinnedMerchantId = null;
      pendingMapFlyToId = merchant.id;
      schoolFilterEl.value = state.school;
      if (planSchoolEl.value === "all") {
        planSchoolEl.value = state.school;
      }
      localStorage.setItem("favSchool", state.school);
      lastMapFocusKey = "";

      trackEvent("ad_click", { source: "top_ad", schoolId: merchant.schoolId, merchantId: merchant.id });
      renderAll();
      openDetailToast(merchant.id, "广告商家详情");
    });
  });
}

function createSchoolIcon(short) {
  return window.L.divIcon({
    className: "",
    html: `<span class="school-lbs-icon">${short}</span>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });
}

function createMerchantIcon(merchant, active, highlighted) {
  const size = active ? 56 : 48;
  return window.L.divIcon({
    className: "",
    html: `<span class="merchant-photo-icon ${active ? "active" : ""} ${highlighted ? "highlighted" : ""}" style="background-image:url('${merchant.cover}');"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
}

function refreshLbsMapSize(delay = 0) {
  if (!lbsMap) return;
  const run = () => lbsMap.invalidateSize({ pan: false, animate: false });
  if (delay > 0) {
    setTimeout(run, delay);
  } else {
    run();
  }
}

function ensureLbsMap() {
  if (lbsMap) {
    return true;
  }

  if (!window.L) {
    mapEl.innerHTML = `<div class="map-fallback"><h3>地图加载失败</h3><p>请检查网络后刷新页面。</p></div>`;
    return false;
  }

  lbsMap = window.L.map("campus-map", { zoomControl: true }).setView(mapConfig.center, mapConfig.zoom);
  window.L.tileLayer(mapConfig.tileUrl, mapConfig.tileOptions).addTo(lbsMap);
  requestAnimationFrame(() => {
    refreshLbsMapSize();
    refreshLbsMapSize(100);
  });

  lbsMap.on("click", (event) => {
    const nearestSchool = schools.reduce((best, school) => {
      const meter = distanceMeters(event.latlng.lat, event.latlng.lng, school.lat, school.lng);
      if (!best || meter < best.meter) {
        return { school, meter };
      }
      return best;
    }, null);

    if (nearestSchool && nearestSchool.school.id !== state.school) {
      state.school = nearestSchool.school.id;
      schoolFilterEl.value = state.school;
      trackEvent("school_select", { source: "map_blank_click", schoolId: state.school });
      localStorage.setItem("favSchool", state.school);
      lastMapFocusKey = "";
      renderAll();
    }
  });

  window.addEventListener("resize", () => {
    if (mapResizeTimer) {
      clearTimeout(mapResizeTimer);
    }
    refreshLbsMapSize();
    mapResizeTimer = setTimeout(() => refreshLbsMapSize(), 120);
  });
  return true;
}

function clearMapMarkers(list) {
  list.forEach((marker) => marker.remove());
  list.length = 0;
}

function syncMapFocus(filtered) {
  if (!lbsMap) return;
  const focusKey = `${state.school || "all"}-${filtered.length}`;
  if (focusKey === lastMapFocusKey) {
    return;
  }

  if (state.school === "all") {
    const points = (filtered.length ? filtered : merchants).map((item) => [item.lat, item.lng]);
    if (points.length) {
      lbsMap.fitBounds(window.L.latLngBounds(points).pad(0.15), { maxZoom: mapConfig.zoom });
    } else {
      lbsMap.setView(mapConfig.center, mapConfig.zoom);
    }
  } else {
    const school = getSchoolById(state.school);
    const schoolPoints = filtered.filter((item) => item.schoolId === state.school).map((item) => [item.lat, item.lng]);
    if (schoolPoints.length) {
      lbsMap.fitBounds(window.L.latLngBounds(schoolPoints).pad(0.25), { maxZoom: mapConfig.schoolZoom });
    } else if (school) {
      lbsMap.setView([school.lat, school.lng], mapConfig.schoolZoom);
    }
  }
  lastMapFocusKey = focusKey;
}

function renderMap(filtered, countSource) {
  renderMapCampusTabs(countSource);
  if (!ensureLbsMap()) return;
  refreshLbsMapSize();

  clearMapMarkers(schoolMarkers);
  clearMapMarkers(merchantMarkers);
  const countBySchool = schools.reduce((acc, school) => {
    acc[school.id] = countSource.filter((item) => item.schoolId === school.id).length;
    return acc;
  }, {});

  schools.forEach((school) => {
    const currentCount = countBySchool[school.id];
    const marker = window.L.marker([school.lat, school.lng], {
      icon: createSchoolIcon(school.short),
      keyboard: false
    }).addTo(lbsMap);

    marker.bindPopup(
      `<div class="map-school-popup"><b>${school.name}</b><span>${school.address}</span><br/><span>当前筛选：${currentCount}家店</span></div>`
    );

    marker.on("click", () => {
      state.school = school.id;
      state.mapPinnedMerchantId = null;
      trackEvent("school_select", { source: "map_school_marker", schoolId: school.id });
      schoolFilterEl.value = state.school;
      localStorage.setItem("favSchool", state.school);
      if (planSchoolEl.value === "all") {
        planSchoolEl.value = state.school;
      }
      lastMapFocusKey = "";
      renderAll();
    });
    schoolMarkers.push(marker);
  });

  const visibleMerchants = filtered;
  visibleMerchants.forEach((merchant) => {
    const marker = window.L.marker([merchant.lat, merchant.lng], {
      icon: createMerchantIcon(merchant, state.selectedId === merchant.id, state.school !== "all"),
      keyboard: false
    }).addTo(lbsMap);

    marker.bindPopup(
      `<div class="map-merchant-popup"><b>${merchant.name}</b><span>${merchant.address}</span><br/><span>券后 ¥${getFinalPrice(
        merchant
      )} · 距${getSchoolById(merchant.schoolId).short}约${merchant.distance}m</span></div>`
    );

    marker.on("click", () => {
      state.selectedId = merchant.id;
      state.mapPinnedMerchantId = merchant.id;
      trackEvent("map_merchant_click", { source: "map_marker", schoolId: merchant.schoolId, merchantId: merchant.id });
      renderAll();
      showMerchantToast(merchant, "地图点位详情");
    });
    marker.__merchantId = merchant.id;
    merchantMarkers.push(marker);
  });

  syncMapFocus(filtered);

  if (pendingMapFlyToId) {
    const target = merchants.find((item) => item.id === pendingMapFlyToId);
    const marker = merchantMarkers.find((item) => item.__merchantId === pendingMapFlyToId);
    if (target) {
      lbsMap.flyTo([target.lat, target.lng], Math.max(lbsMap.getZoom(), mapConfig.schoolZoom), {
        duration: 0.4
      });
    }
    if (marker) {
      marker.openPopup();
    }
    pendingMapFlyToId = null;
  }
  refreshLbsMapSize(80);
}

function renderMerchantList(filtered) {
  listEl.innerHTML = "";
  resultCountEl.textContent = `共 ${filtered.length} 家`; 

  if (!filtered.length) {
    listEl.innerHTML = `<div class="detail-empty"><h3>未找到匹配店铺</h3><p>可尝试放宽预算或取消标签筛选。</p></div>`;
    return;
  }

  const ordered = [...filtered];
  const pinnedId = state.mapPinnedMerchantId;
  const pinnedIndex = ordered.findIndex((item) => item.id === pinnedId);
  if (pinnedIndex > 0) {
    const [pinned] = ordered.splice(pinnedIndex, 1);
    ordered.unshift(pinned);
  }

  ordered.forEach((merchant) => {
    const cardNode = cardTemplate.content.firstElementChild.cloneNode(true);
    if (merchant.id === pinnedId) {
      cardNode.classList.add("is-map-focus");
    }
    cardNode.querySelector(".merchant-cover").src = merchant.cover;
    cardNode.querySelector(".merchant-name").textContent = merchant.name;
    cardNode.querySelector(".merchant-tag").textContent = getSchoolById(merchant.schoolId).short;

    const openText = isOpenNow(merchant) ? "营业中" : "休息中";
    cardNode.querySelector(
      ".merchant-meta"
    ).textContent = `${merchant.cuisine} · ${merchant.distance}m · ${hourText(merchant.openFrom)}-${hourText(merchant.openTo)} · ${openText} · ${merchant.address}`;

    cardNode.querySelector(".merchant-features").textContent = merchant.features.join(" · ");

    cardNode.querySelector(".merchant-pricing").innerHTML = `
      <span class="price-raw">人均 ¥${merchant.avgPrice}</span>
      <span class="price-final">券后 ¥${getFinalPrice(merchant)}</span>
      <span class="save-pill">立减 ¥${getSaving(merchant)}</span>
    `;

    cardNode.querySelector(
      ".merchant-score"
    ).textContent = `点评 ${merchant.rating.toFixed(1)} ｜ 学生 ${(merchant.studentScore / 20).toFixed(1)} ｜ 热度 ${merchant.popularity}`;

    const btn = cardNode.querySelector(".view-detail-btn");
    btn.addEventListener("click", () => {
      state.selectedId = merchant.id;
      state.mapPinnedMerchantId = null;
      trackEvent("list_detail_click", { source: "merchant_list", schoolId: merchant.schoolId, merchantId: merchant.id });
      pendingMapFlyToId = merchant.id;
      renderAll();
      openDetailToast(merchant.id, "附近餐厅详情");
    });

    listEl.appendChild(cardNode);
  });

  if (pinnedIndex >= 0) {
    listEl.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function getSelectedMerchant(filtered) {
  if (!filtered.length) {
    return null;
  }
  const existing = filtered.find((item) => item.id === state.selectedId);
  if (!existing) {
    state.selectedId = filtered[0].id;
    return filtered[0];
  }
  return existing;
}

function getDetailMarkup(merchant) {
  const valueScore = clamp((5.4 - getFinalPrice(merchant) / 13 + getSaving(merchant) / 10), 3.2, 5).toFixed(1);
  const speedScore = clamp((merchant.tags.includes("快吃") ? 4.8 : 4.3) - (merchant.queue - 1) * 0.2, 3.4, 5).toFixed(1);
  const queueScore = clamp(5.3 - merchant.queue * 0.7, 2.8, 5).toFixed(1);
  const openText = isOpenNow(merchant) ? "营业中" : "休息中";
  const recentReviews = merchant.reviews.slice(0, 4);
  const amapLink = `https://uri.amap.com/marker?position=${merchant.lng},${merchant.lat}&name=${encodeURIComponent(
    merchant.name
  )}&src=campus-food-map&coordinate=gaode&callnative=0`;

  return `
    <img class="detail-banner" src="${merchant.cover}" alt="${merchant.name}" />
    <div class="detail-title">
      <h3>${merchant.name}</h3>
      <div class="badges">
        <span class="badge">${merchant.cuisine}</span>
        <span class="badge">券后 ¥${getFinalPrice(merchant)}</span>
        <span class="badge">${openText}</span>
      </div>
    </div>
    <p class="detail-meta">${getSchoolById(merchant.schoolId).name} · ${merchant.distance}m · 营业时间 ${hourText(merchant.openFrom)}-${hourText(merchant.openTo)} · ${getQueueText(merchant.queue)}</p>
    <p class="detail-meta">定位地址：${merchant.address}（${merchant.lat.toFixed(6)}, ${merchant.lng.toFixed(6)}）</p>

    <div class="action-row">
      <a class="action-link meituan" href="${merchant.links.meituan}" target="_blank" rel="noreferrer noopener">去美团领券/下单</a>
      <a class="action-link dianping" href="${merchant.links.dianping}" target="_blank" rel="noreferrer noopener">去大众点评看评价</a>
      <a class="action-link meituan" href="${amapLink}" target="_blank" rel="noreferrer noopener">高德地图定位</a>
    </div>

    <div class="score-grid">
      <div class="score-item"><small>大众点评评分</small><strong>${merchant.rating.toFixed(1)}</strong></div>
      <div class="score-item"><small>学生口碑分</small><strong>${(merchant.studentScore / 20).toFixed(1)}</strong></div>
      <div class="score-item"><small>性价比</small><strong>${valueScore}</strong></div>
      <div class="score-item"><small>出餐/排队友好</small><strong>${speedScore}/${queueScore}</strong></div>
    </div>

    <div>
      <h4>热门菜品</h4>
      <div class="menu-list">
        ${merchant.hotMenu
          .map(
            (item) => `
            <div class="menu-item">
              <span>${item.name}</span>
              <b>¥${item.price}</b>
            </div>`
          )
          .join("")}
      </div>
    </div>

    <div>
      <h4>学生优惠</h4>
      <div class="menu-item">
        <span>${merchant.coupon.source}券：满${merchant.coupon.threshold}减${merchant.coupon.cut}（有效期至 ${merchant.coupon.expiry}）</span>
        <b>立减 ¥${getSaving(merchant)}</b>
      </div>
    </div>

    <div>
      <h4>最新学生评价</h4>
      <div class="review-list">
        ${recentReviews
          .map(
            (review) => `
              <div class="review-item">
                <p>${review.text}</p>
                <div class="review-meta">${review.user} · ${"★".repeat(review.score)} · ${review.verified ? "已核销" : "未核销"} · ${review.date}</div>
              </div>`
          )
          .join("")}
      </div>
    </div>

    <form class="review-form" id="review-form">
      <strong>我也来评价（提交后计入口碑分）</strong>
      <textarea id="review-text" placeholder="说说分量、口味、排队、是否值得复购"></textarea>
      <div class="form-row">
        <select id="review-score">
          <option value="5">5分</option>
          <option value="4" selected>4分</option>
          <option value="3">3分</option>
          <option value="2">2分</option>
          <option value="1">1分</option>
        </select>
        <label><input id="review-verified" type="checkbox" checked /> 我已领券/核销</label>
        <button type="submit">提交评价</button>
      </div>
    </form>
  `;
}

function closeDetailToast() {
  detailToastEl.classList.remove("show");
  document.body.classList.remove("no-scroll");
}

function bindDetailFormSubmit(merchantId) {
  const form = detailToastContentEl.querySelector("#review-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const merchant = merchants.find((item) => item.id === merchantId);
    if (!merchant) return;

    const text = detailToastContentEl.querySelector("#review-text").value.trim();
    const score = Number(detailToastContentEl.querySelector("#review-score").value);
    const verified = detailToastContentEl.querySelector("#review-verified").checked;

    const finalText = text || "口味稳定，整体体验不错，后续会回购。";
    const prevCount = merchant.reviews.length;

    merchant.reviews.unshift({
      user: "校园用户",
      score,
      text: finalText,
      verified,
      date: `${String(new Date().getMonth() + 1).padStart(2, "0")}-${String(new Date().getDate()).padStart(2, "0")}`
    });

    const weightedScore = verified ? score * 22 : score * 20;
    const maxClamp = verified ? 100 : 98;
    merchant.studentScore = clamp((merchant.studentScore * prevCount + weightedScore) / (prevCount + 1), 72, maxClamp);
    trackEvent("review_submit", {
      source: verified ? "verified" : "unverified",
      schoolId: merchant.schoolId,
      merchantId: merchant.id,
      value: score
    });

    renderAll();
    openDetailToast(merchant.id, "详情已更新");
  });
}

function openDetailToast(merchantId, title = "附近餐厅详情") {
  const merchant = merchants.find((item) => item.id === merchantId);
  if (!merchant) return;
  state.selectedId = merchant.id;
  trackEvent("detail_toast_open", { source: title, schoolId: merchant.schoolId, merchantId: merchant.id });

  detailToastContentEl.innerHTML = getDetailMarkup(merchant);
  detailToastEl.classList.add("show");
  document.body.classList.add("no-scroll");
  bindDetailFormSubmit(merchant.id);
  showMerchantToast(merchant, title);
}

function initDetailToastEvents() {
  detailToastCloseEl.addEventListener("click", closeDetailToast);
  detailToastMaskEl.addEventListener("click", closeDetailToast);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDetailToast();
    }
  });
}

function renderCoupons() {
  const list = merchants
    .filter((item) => getSaving(item) > 0)
    .sort((a, b) => getSaving(b) - getSaving(a) || getFinalPrice(a) - getFinalPrice(b))
    .slice(0, 12);

  couponGridEl.innerHTML = list
    .map(
      (item) => `
      <article class="coupon-card">
        <h4>${item.name}</h4>
        <p>${getSchoolById(item.schoolId).short} · ${item.cuisine}</p>
        <div class="coupon-amount">¥${item.coupon.cut}</div>
        <p>满${item.coupon.threshold}可用 · 券后人均 ¥${getFinalPrice(item)}</p>
        <p>来源：${item.coupon.source} · 有效期：${item.coupon.expiry}</p>
        <button data-link="${item.coupon.source === "美团" ? item.links.meituan : item.links.dianping}" data-merchant-id="${item.id}" data-source="${item.coupon.source}">
          去${item.coupon.source}领券
        </button>
      </article>`
    )
    .join("");

  couponGridEl.querySelectorAll("button[data-link]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const merchantId = btn.dataset.merchantId || "";
      const merchant = merchantById(merchantId);
      trackEvent("coupon_click", {
        source: btn.dataset.source || "coupon_card",
        schoolId: merchant?.schoolId || state.school,
        merchantId
      });
      window.open(btn.dataset.link, "_blank", "noopener,noreferrer");
    });
  });
}

function makeRankItems(list, take = 5) {
  return list
    .slice(0, take)
    .map((item) => `${item.name} · ¥${getFinalPrice(item)} · 学生 ${(item.studentScore / 20).toFixed(1)}`)
    .map((text) => `<li>${text}</li>`)
    .join("");
}

function renderRankings() {
  const recommendTop = [...merchants].sort((a, b) => getRecommendScore(b) - getRecommendScore(a));
  const cheapTop = [...merchants].sort((a, b) => getFinalPrice(a) - getFinalPrice(b) || b.studentScore - a.studentScore);
  const nightTop = merchants
    .filter((item) => item.tags.includes("夜宵"))
    .sort((a, b) => b.popularity - a.popularity || b.rating - a.rating);
  const groupTop = merchants
    .filter((item) => item.tags.includes("聚餐"))
    .sort((a, b) => b.studentScore - a.studentScore || getFinalPrice(a) - getFinalPrice(b));

  const cards = [
    { title: "综合推荐 TOP5", items: recommendTop },
    { title: "穷鬼快乐 TOP5", items: cheapTop },
    { title: "夜宵回血 TOP5", items: nightTop },
    { title: "社团聚餐 TOP5", items: groupTop }
  ];

  rankingGridEl.innerHTML = cards
    .map(
      (card) => `
      <article class="rank-card">
        <h4>${card.title}</h4>
        <ol>${makeRankItems(card.items)}</ol>
      </article>`
    )
    .join("");
}

function buildBudgetPlan(baseList) {
  const budget = clamp(Number(planBudgetEl.value) || 150, 60, 600);
  const days = clamp(Number(planDaysEl.value) || 5, 3, 7);
  const planSchoolId = planSchoolEl.value || "all";
  const schoolName =
    planSchoolId === "all"
      ? "全部校区"
      : (getSchoolById(planSchoolId)?.name || "未知校区").replace("（大学城校区）", "");
  const scoped = (baseList.length ? baseList : merchants).filter(
    (item) => planSchoolId === "all" || item.schoolId === planSchoolId
  );
  const source = (scoped.length ? scoped : merchants).slice().sort((a, b) => {
    return getRecommendScore(b) - getRecommendScore(a) || getFinalPrice(a) - getFinalPrice(b);
  });

  const picks = [];
  let total = 0;
  let saved = 0;
  const usedCount = {};
  let repeatCap = source.length >= days ? 1 : source.length >= Math.ceil(days / 2) ? 2 : 3;

  while (picks.length < days && source.length) {
    const previousId = picks[picks.length - 1]?.id;
    const remaining = days - picks.length;
    const budgetPerDay = (budget - total) / Math.max(1, remaining);

    let candidates = source.filter((item) => {
      const used = usedCount[item.id] || 0;
      if (used >= repeatCap) return false;
      if (item.id === previousId && source.length > 1) return false;
      return true;
    });

    if (!candidates.length) {
      repeatCap += 1;
      if (repeatCap > days) break;
      continue;
    }

    candidates = candidates.sort((a, b) => {
      const usedDelta = (usedCount[a.id] || 0) - (usedCount[b.id] || 0);
      if (usedDelta !== 0) return usedDelta;
      const aAffordable = Math.abs(getFinalPrice(a) - budgetPerDay);
      const bAffordable = Math.abs(getFinalPrice(b) - budgetPerDay);
      if (aAffordable !== bAffordable) return aAffordable - bAffordable;
      return getRecommendScore(b) - getRecommendScore(a);
    });

    let pick = candidates.find((item) => total + getFinalPrice(item) <= budget + 8);
    if (!pick) {
      pick = candidates[0];
    }

    picks.push(pick);
    usedCount[pick.id] = (usedCount[pick.id] || 0) + 1;
    total += getFinalPrice(pick);
    saved += getSaving(pick);
  }

  while (picks.length < days && source.length) {
    const prev = picks[picks.length - 1]?.id;
    const fallback = source.find((item) => item.id !== prev) || source[0];
    picks.push(fallback);
    usedCount[fallback.id] = (usedCount[fallback.id] || 0) + 1;
    total += getFinalPrice(fallback);
    saved += getSaving(fallback);
  }

  return { budget, days, picks, total, saved, schoolName };
}

function renderPlanner(baseList) {
  const plan = buildBudgetPlan(baseList);
  const remain = plan.budget - plan.total;

  planOutputEl.innerHTML = `
    <div class="plan-summary">
      <span class="plan-pill">所在校区：${plan.schoolName}</span>
      <span class="plan-pill">预算：¥${plan.budget}</span>
      <span class="plan-pill">预计总花费：¥${plan.total}</span>
      <span class="plan-pill">预计累计立减：¥${plan.saved}</span>
      <span class="plan-pill">${remain >= 0 ? `预算剩余：¥${remain}` : `超预算：¥${Math.abs(remain)}`}</span>
    </div>
    <div class="plan-list">
      ${plan.picks
        .map(
          (merchant, index) => `
          <div class="plan-item">
            <span class="plan-day">Day ${index + 1}</span>
            <span>${merchant.name}（${merchant.cuisine} · ${getSchoolById(merchant.schoolId).short}）</span>
            <b>¥${getFinalPrice(merchant)}</b>
          </div>`
        )
        .join("")}
    </div>
  `;
}

function renderLoopMetrics(filtered) {
  const baseSize = filtered.length || merchants.length;
  const exposures = Math.round(baseSize * 126);
  const detailClicks = Math.round(exposures * 0.44);
  const couponJumps = Math.round(detailClicks * 0.58);
  const paidOrders = Math.round(couponJumps * 0.63);
  const reviewCount = merchants.reduce((sum, item) => sum + item.reviews.length, 0);
  const reviewed = Math.min(reviewCount, paidOrders);

  const steps = [
    { label: "地图曝光", value: exposures, note: "来自地图/榜单浏览" },
    { label: "详情点击", value: detailClicks, note: `转化率 ${(detailClicks / exposures * 100).toFixed(1)}%` },
    { label: "领券跳转", value: couponJumps, note: `转化率 ${(couponJumps / detailClicks * 100).toFixed(1)}%` },
    { label: "消费回评", value: reviewed, note: `回评率 ${(reviewed / paidOrders * 100).toFixed(1)}%` }
  ];

  loopGridEl.innerHTML = steps
    .map(
      (step) => `
      <article class="loop-step">
        <small>${step.label}</small>
        <strong>${step.value}</strong>
        <span>${step.note}</span>
      </article>`
    )
    .join("");
}

function renderAll() {
  const filtered = getFilteredMerchants();
  const crossSchoolFiltered = getFilteredMerchants({ ignoreSchool: true, ignoreSort: true });
  if (filtered.length && !filtered.some((item) => item.id === state.selectedId)) {
    state.selectedId = filtered[0].id;
  }

  renderSearchDropdown(crossSchoolFiltered);
  renderQuickTags();
  renderStats(filtered);
  renderMap(filtered, crossSchoolFiltered);
  renderMerchantList(filtered);
  renderCoupons();
  renderRankings();
  renderPlanner(crossSchoolFiltered);
  renderLoopMetrics(filtered);
  renderAnalyticsDashboard();
}

function bindControls() {
  schoolFilterEl.addEventListener("change", (event) => {
    state.school = event.target.value;
    state.mapPinnedMerchantId = null;
    trackEvent("school_select", { source: "school_filter", schoolId: state.school });
    localStorage.setItem("favSchool", state.school);
    if (planSchoolEl.value === "all" && state.school !== "all") {
      planSchoolEl.value = state.school;
    }
    lastMapFocusKey = "";
    renderAll();
  });

  cuisineFilterEl.addEventListener("change", (event) => {
    state.cuisine = event.target.value;
    state.mapPinnedMerchantId = null;
    trackEvent("filter_change", { source: "cuisine_filter", schoolId: state.school, meta: state.cuisine });
    renderAll();
  });

  budgetFilterEl.addEventListener("change", (event) => {
    state.budget = event.target.value;
    state.mapPinnedMerchantId = null;
    trackEvent("filter_change", { source: "budget_filter", schoolId: state.school, value: state.budget });
    renderAll();
  });

  sortFilterEl.addEventListener("change", (event) => {
    state.sort = event.target.value;
    state.mapPinnedMerchantId = null;
    trackEvent("filter_change", { source: "sort_filter", schoolId: state.school, meta: state.sort });
    renderAll();
  });

  searchInputEl.addEventListener("input", (event) => {
    state.search = event.target.value;
    state.mapPinnedMerchantId = null;
    if (searchTrackTimer) {
      clearTimeout(searchTrackTimer);
    }
    searchTrackTimer = setTimeout(() => {
      const keyword = state.search.trim();
      if (keyword) {
        trackEvent("search_use", {
          source: "top_search",
          schoolId: state.school,
          value: keyword.length,
          meta: keyword.slice(0, 20)
        });
      }
    }, 500);
    renderAll();
  });

  searchInputEl.addEventListener("focus", () => {
    renderSearchDropdown(getFilteredMerchants({ ignoreSchool: true, ignoreSort: true }));
  });

  searchInputEl.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hideSearchDropdown();
    }
  });

  document.getElementById("clear-search").addEventListener("click", () => {
    state.search = "";
    state.mapPinnedMerchantId = null;
    trackEvent("search_clear", { source: "clear_button", schoolId: state.school });
    searchInputEl.value = "";
    hideSearchDropdown();
    renderAll();
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest(".top-search")) {
      hideSearchDropdown();
    }
  });

  document.getElementById("locate-btn").addEventListener("click", () => {
    const fixedSchoolId = "sysu";
    const fixedSchool = getSchoolById(fixedSchoolId);
    state.school = fixedSchoolId;
    state.mapPinnedMerchantId = null;
    trackEvent("locate_school", { source: "locate_btn", schoolId: state.school });
    schoolFilterEl.value = state.school;
    if (planSchoolEl.value === "all") {
      planSchoolEl.value = state.school;
    }
    localStorage.setItem("favSchool", state.school);
    lastMapFocusKey = "";
    renderAll();
    if (toastEl && fixedSchool) {
      toastEl.innerHTML = `<strong>定位到中山大学</strong>当前定位校区：${fixedSchool.name}`;
      toastEl.classList.add("show");
      if (toastTimer) {
        clearTimeout(toastTimer);
      }
      toastTimer = setTimeout(() => {
        toastEl.classList.remove("show");
      }, 2200);
    }
  });

  planGenerateBtnEl.addEventListener("click", () => {
    trackEvent("plan_generate", {
      source: "plan_generate_btn",
      schoolId: planSchoolEl.value,
      value: Number(planDaysEl.value || 0)
    });
    renderPlanner(getFilteredMerchants({ ignoreSchool: true, ignoreSort: true }));
  });

  planSchoolEl.addEventListener("change", () => {
    trackEvent("planner_filter_change", { source: "plan_school_change", schoolId: planSchoolEl.value });
    renderPlanner(getFilteredMerchants({ ignoreSchool: true, ignoreSort: true }));
  });
}

function boot() {
  const saved = localStorage.getItem("favSchool");
  if (saved && schools.some((item) => item.id === saved)) {
    state.school = saved;
  }

  initFilters();
  initPlannerSchoolOptions();
  initAnalyticsBoard();
  initDetailToastEvents();
  bindControls();
  renderTopAds();
  renderAll();
  refreshLbsMapSize(120);
  trackEvent("page_view", { source: "boot", schoolId: state.school });
}

boot();

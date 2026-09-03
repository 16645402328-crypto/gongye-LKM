import { Project, EducationItem, AwardItem, SkillItem, InterestItem } from './types';

export const personalInfo = {
  name: '刘柯梦',
  englishName: 'Liu KeMeng',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
  title: '产品与视觉设计师',
  englishTitle: 'Product & Visual Designer',
  phone: '15188914733',
  email: '3253673479@qq.com',
  wechat: 'LKM09201025',
  location: '中国',
  introduction: '性格外向，属于ENTJ人格。富有好奇心和动力，善于观察周围的人和事，喜欢创新和一切新鲜事物，热爱团队工作，既能成为团队工作的领导者也能成为团队工作的追随者。',
  englishIntroduction: 'Outgoing, ENTJ personality. Filled with curiosity and drive, observant of people and environments, loves innovation and new things. Passionate about teamwork, capable of serving as both a leader and a dedicated follower in team collaborations.',
  mbti: {
    type: 'ENTJ',
    label: '指挥官',
    description: '天生的领导者，充满自信与好奇心，擅长系统性规划，精于逻辑与执行。'
  },
  languages: [
    { name: '中文 (Chinese)', level: 'Native' },
    { name: '英文 (English)', level: 'Professional Working Proficiency' }
  ]
};

export const education: EducationItem = {
  degree: '工学学士',
  school: '河北农业大学',
  major: '设计专业',
  courses: [
    { name: '产品造型设计与结构', score: 92 },
    { name: '视觉传达与排版美学', score: 90 },
    { name: '设计工程与材料应用', score: 89 },
    { name: '设计综合Studio课程设计', score: 92 },
    { name: '人机工程学与交互分析', score: 88 }
  ]
};

export const awards: AwardItem[] = [
  { year: '2022', title: '保定市国画新生艺术展一等奖' },
  { year: '2023', title: '艺术设计文化节视觉组优秀奖' },
  { year: '2025', title: '未来居住产品概念设计创新奖' }
];

export const skills: SkillItem[] = [
  { name: 'Photoshop', level: 90 },
  { name: 'Illustrator', level: 85 },
  { name: 'InDesign', level: 80 },
  { name: 'Rhino / 3D建模', level: 85 },
  { name: 'AutoCAD', level: 80 },
  { name: 'KeyShot / 渲染', level: 85 },
  { name: 'Figma', level: 75 }
];

export const interests: InterestItem[] = [
  { icon: 'Palette', name: '绘画', englishName: 'Drawing' },
  { icon: 'Compass', name: '旅行', englishName: 'Travelling' },
  { icon: 'Camera', name: '摄影', englishName: 'Photography' },
  { icon: 'Zap', name: '滑冰', englishName: 'Skating' },
  { icon: 'BookOpen', name: '阅读', englishName: 'Reading' },
  { icon: 'Music', name: '吉他', englishName: 'Guitar' }
];

export const projects: Project[] = [
  {
    id: '01',
    number: '01',
    title: '奇遇小光',
    englishTitle: 'LumiQuest - Smart Companion Light',
    category: 'ProductDesign',
    location: '交互式儿童情感陪伴与助眠夜灯设计',
    englishLocation: 'Interactive Children’s Emotional Companion & Sleep Aid Lamp',
    description: '专为儿童设计的智能情感陪伴夜灯。采用仿生圆润形态与食品级亲肤硅胶，融合护眼调光、拍捏交互、声控陪伴与睡眠引导，为孩子营造安全温馨的就寝与成长氛围。',
    englishDescription: 'An interactive smart companion night light tailored for children. Featuring organic biomimetic contours and skin-friendly food-grade silicone, it integrates eye-friendly ambient lighting, tap-to-dim interaction, voice companionship, and healthy sleep routines.',
    image: '/儿童夜灯 (1).jpg',
    year: '2026',
    tags: ['产品设计', '智能硬件', '儿童人机工学', '情感化交互', 'CMF工艺'],
    details: {
      overview: '本设计立足于儿童夜间情感诉求与睡眠健康，通过温暖童趣的造型语言、安全的食品级硅胶材质和智能软硬件交互，消除孩子对黑暗的恐惧。支持触控捏拍调光、温湿度感知、智能语音故事播报与渐暗助眠模式，是兼具实用照明与情感疗愈的儿童成长伙伴。',
      enOverview: 'Designed to address children’s nighttime emotional security and healthy sleep patterns. Through gentle organic styling, food-grade safe silicone, and intuitive sensory interactions, it mitigates fear of the dark while providing progressive dimming, lullabies, and smart ambient sensing.',
      analysis: [
        '儿童人机工程与抓握尺度分析：针对儿童小手掌的握力与弧度进行反复模型打样，尺寸定在115mm×110mm×140mm，边角全倒圆无锐角，重约285g，便于儿童抱持与床头摆放。',
        '视觉光健康与生理节律分析：采用无蓝光、无频闪的RG0级护眼LED光源，色温在1800K-3000K无级调节，夜间开启暖橙微光不抑制褪黑素分泌，呵护儿童视力发育。',
        '材质安全性与触觉交互：外壳选用食品级液态硅胶（BPA Free），具备IP65防尘抗摔性能；内部置入高灵敏度压力传感器，支持拍打/捏捏变色调光，提供解压与童趣互动。',
        '智能情境与睡眠引导：结合低功耗蓝牙与Wi-Fi双模芯片，支持手机App自定义睡眠作息、早晨唤醒闹钟、定时呼吸灯律动及白噪音陪伴。'
      ],
      strategies: [
        '形态仿生与去棱角化：提炼软萌温和的有机生物形态，大曲率弧面消除儿童触碰划伤隐患，传递亲近与安全感。',
        '模块化结构分层设计：顶部软胶发光层、中部微型PCBA控制模组、底部无线充电阻燃底座，三层嵌套式结构方便无损拆装检修与环保回收。',
        '多模态交互体验体系：融合拍打感应（微触/重按变色）、语音交互唤醒（讲故事/放儿歌）、以及APP远程看护设定，满足儿童与家长的双重诉求。',
        'CMF工艺精细化选配：柔雾哑光亲肤涂层防尘防污渍，搭配低饱和马卡龙暖色系，兼具耐脏与现代家居美学质感。'
      ],
      indicators: [
        { label: '产品尺寸', value: '115mm × 110mm × 140mm' },
        { label: '整机净重', value: '约 285g' },
        { label: '主要材质', value: '食品级液态硅胶 + 阻燃ABS/PC + 环保铝合金' },
        { label: '电池与续航', value: '2500mAh 锂电池 / 低亮度可持续点亮 36+ 小时' },
        { label: '光源参数', value: 'RG0豁免级低蓝光护眼LED (1800K-3000K, Ra≥95)' },
        { label: '通信与交互', value: 'BLE 5.2 + 2.4G Wi-Fi / 压感震动感应 / 语音播报' },
        { label: '充电方式', value: '磁吸无线底座 / Type-C 应急接口 (5V/2A)' }
      ]
    }
  },
  {
    id: '02',
    number: '02',
    title: '悠青出行',
    englishTitle: 'Youqing Mobility',
    category: 'ProductDesign',
    location: '城市共享微出行智能电动车设计',
    englishLocation: 'Urban Shared Micro-Mobility Smart E-Bike Design',
    description: '针对现代城市“最后一公里”高效低碳出行需求打造的共享电动车。以轻量化一体式车架、智慧中控人机交互、模块化换电与防盗自锁头盔为核心，兼顾骑行舒适性、耐候安全性与高效运维。',
    englishDescription: 'A smart shared e-bike system tailored for urban last-mile micro-mobility. Featuring a lightweight integrated frame, smart IoT dashboard, modular battery-swapping system, and smart auto-locking helmet, it balances riding comfort, all-weather durability, and low fleet maintenance.',
    image: '/共享电动车 (1).jpg',
    year: '2026',
    tags: ['产品设计', '微出行交通', '智能硬件', '人机工学', 'CMF工艺', '共享运维'],
    details: {
      overview: '“悠青出行”聚焦于高密度城市中短途通勤场景，直击传统共享电动车车体笨重、头盔易丢、故障率高与运维成本大等痛点。通过极简轻快的视觉几何语言、高强度轻质镁铝合金一体压铸车身、符合95百分位人体尺度的鞍座与车把几何，以及集成GPS/北斗高精定位的智能IoT中控，提供安全、优雅且畅快的绿色城市微出行体验。',
      enOverview: 'Youqing Mobility addresses urban short-to-medium commuting bottlenecks. By adopting minimalist geometric aesthetics, high-integrity die-cast magnesium-aluminum alloy body, 95th percentile ergonomic riding geometry, and high-precision Beidou/GPS IoT module, it delivers a secure, sustainable, and reliable shared transit experience.',
      analysis: [
        '骑行姿态与人机工学三角分析：精确测算把手高度、鞍座倾角与脚踏中心构成的“骑行三角”，满足身高150cm-190cm广泛人群的直立舒适坐姿，降低长途骑行疲劳度。',
        '城市路况与被动安全防护：采用前20寸后16寸防扎实心耐磨胎与前后高敏双碟刹系统，制动距离缩短30%；全包围防泥水溅射挡泥板，保障雨雪天气安全骑行。',
        '智能防盗与共享头盔收纳：前置磁吸电子锁卡扣头盔盒，还车必须扣锁头盔，配合APP传感器检测佩戴状态，从源头解决头盔丢失与卫生问题。',
        '快速换电与低碳生命周期：侧抽式48V 24Ah锂电换电模组，IP67级全防水防尘设计，支持城市换电柜30秒极速换电，大幅提升车队周转效率。'
      ],
      strategies: [
        '一体化轻量压铸车架：精简焊点与外露线缆，全车走线内藏式设计，减少日晒雨淋老化故障，提升车体整体刚性与美感。',
        '智慧交互光显矩阵：把手中央内嵌高清透光LED仪表盘与无线手机支架，车头配置环形流水日行灯与广角铺地高亮大灯，尾部智能感应刹车灯，全面提升夜间骑行安全。',
        '模块化易损件快拆设计：脚踏、车筐、前后泥瓦等易损部件均支持标准化快拆替换，单车日常维护时间减少50%以上。',
        '品牌色彩与耐候涂装：采用清新醒目的“悠青绿”与极简哑光浅灰搭配，车身覆盖耐紫外线抗刮擦氟碳烤漆，长效抵抗户外暴晒与酸雨侵蚀。'
      ],
      indicators: [
        { label: '产品整车尺寸', value: '1580mm(长) × 620mm(宽) × 1060mm(高)' },
        { label: '轴距 / 鞍座高度', value: '轴距 1080mm / 鞍座高 780mm (适中直立坐姿)' },
        { label: '整车重量 / 载重', value: '整备质量 ≤ 42kg (含电池) / 最大载重 150kg' },
        { label: '最高设计时速', value: '25 km/h (符合新国标安全规范)' },
        { label: '动力与续航', value: '400W 高效无刷电机 / 48V 24Ah 换电模组 / 续航 70+ km' },
        { label: '制动系统', value: '前后高灵敏线拉/油压双碟刹 + E-ABS 电子刹车' },
        { label: '车联网通信', value: '4G Cat.1 / RTK 高精度北斗+GPS 双模定位 / 蓝牙 5.2' }
      ]
    }
  },
  {
    id: '03',
    number: '03',
    title: '未来微宿',
    englishTitle: 'Future Micro-lodging',
    category: 'ProductDesign',
    location: '移动式微型生态客房设计',
    englishLocation: 'Mobile Micro Ecological Lodging Design',
    description: '本设计针对未来文旅与野奢度假需求，打造一款模块化、装配式的微型生态客房。通过极简的空间尺度与高新技术集成，实现环境低干扰与高舒适度的和谐统一。',
    englishDescription: 'Designed for future ecotourism and glamping, this project creates a modular, prefabricated micro-lodging cabin. Integrating compact spatial planning and advanced environmental systems, it achieves minimal site impact and optimal user comfort.',
    image: '/12-1.jpg',
    year: '2026',
    tags: ['产品设计', '微型居住', '模块化装配', '野奢度假'],
    details: {
      overview: '未来微宿旨在打破传统建筑的固定束缚，提供一种可快速组装、环境友好、且科技感十足的移动式野奢度假体验。产品采用高强度轻质钢架与环保竹木复合材料，完美融入自然荒野之中。',
      enOverview: 'Future Micro-lodging aims to break the constraints of traditional fixed architecture, offering a fast-assembly, eco-friendly, and tech-driven mobile holiday experience. The structure uses light-gauge steel and bamboo-polymer composites to blend into the wild.',
      analysis: [
        '空间多功能集成分析：在仅有18平米的空间内，集成卧室、干湿分离卫浴、迷你吧和景观露台，研究人体工程学与行为动线的极致优化。',
        '离网自给系统分析：集成屋顶太阳能光伏发电、雨水收集过滤系统和自循环生态净化卫浴，达到真正的离网零碳运行。',
        '热工与环境能效：采用双层中空超白电控调光玻璃，阻挡强温差传导的同时保持全景视野，优化保温隔热效能。'
      ],
      strategies: [
        '工厂化预制与整体吊装：产品100%在工厂精密预制，整体通过平板车运输至现场，由起重机进行无基础吊装，施工过程对场地实现零破坏。',
        '智慧微气候管家：搭载智能中控系统，通过语音和APP控制照明、电控玻璃、温度及新风系统，为住客提供智能舒适交互。',
        '可循环生态设计：主体材料皆为可拆解、可循环利用材料，生命周期结束后可完全回收，实现真正绿色可持续。'
      ],
      indicators: [
        { label: '舱体外形尺寸', value: '7.5m(长) x 2.8m(宽) x 3.1m(高)' },
        { label: '室内使用面积', value: '18.2 平方米' },
        { label: '产品主体重量', value: '约 4.5 吨' },
        { label: '主要用材', value: '航空铝材、高透电控玻璃、环保竹木纤维板' },
        { label: '能源系统', value: '5kW屋顶光伏瓦 + 15kWh磷酸铁锂储能电池' }
      ]
    }
  },
  {
    id: '04',
    number: '04',
    title: '口袋伙伴',
    englishTitle: 'Pocket Pal - Smartwatch UI/UX Design',
    category: 'ProductDesign',
    location: '儿童与青少年智能穿戴手表界面设计',
    englishLocation: 'Smartwatch UI/UX & Emotional Wearable Interface Design',
    description: '专为年轻用户与儿童打造的“口袋伙伴”智能手表交互系统。以趣味微动效、拟人化虚拟伙伴陪伴、健康运动打卡与亲子即时互联为核心，构建温润、易用且富有生命力的小屏穿戴人机交互体验。',
    englishDescription: 'An interactive smartwatch UI/UX system crafted for young users. Featuring a playful virtual companion, vibrant micro-animations, health habit tracking, and seamless family connectivity.',
    image: '/1.png',
    year: '2026',
    tags: ['产品设计', '手表UI设计', '智能穿戴', '交互设计', '微动效', 'UI/UX'],
    details: {
      overview: '“口袋伙伴”是一款将情感化陪伴与健康习惯养成深度融合的智能手表交互系统。针对小屏穿戴设备的显示边界与儿童指尖触控特征，提炼大字号层级、拟态圆角色块与高灵敏手势反馈；通过“桌面动态宠物蛋/虚拟伙伴”的主题设计，赋予时间流逝、步数达标、心率提醒以生动的视觉反馈，并搭配全套高保真动态演示动画。',
      enOverview: 'Pocket Pal is an emotional smartwatch interface design that balances playful companion interactions with daily habit formation for children and youth. Optimized for compact screen real estate with fluid gesture controls and lively micro-animations.',
      analysis: [
        '小屏触控人机工学与视觉视距：基于手表 1.4-1.78 英寸微型表盘视域，建立 44px+ 黄金指尖触控热区与高饱和对比度色彩阶梯，确保户外强光下清晰可读。',
        '儿童心理与情感化陪伴机制：将冷冰冰的数字指标（如步数、饮水、睡眠）转变为与“口袋伙伴”虚拟宠物的互动喂养与进化成长，激发主动健康习惯。',
        '手势流与微交互反馈：设计“上滑快捷控制台、下滑消息通知、左滑健康环、右滑伙伴空间”的直觉手势动线，配合触觉振动反馈形成闭环。'
      ],
      strategies: [
        '低认知负荷的模块化胶囊卡片：采用大圆角胶囊组件组织日程提醒与亲子通话，单屏仅呈现最核心的单一操作，避免误触与视觉过载。',
        '拟人化多模态微动效体系：制作全套手表端关键帧动态演绎（开机、伙伴喜怒哀乐、运动激励勋章、电量预警），赋予界面呼吸感与生命力。',
        '全套落地演示交付：输出涵盖核心功能展板、组件规范与 50+ 秒完整交互流程的高清实机动态演示动画。'
      ],
      indicators: [
        { label: '设计平台', value: '智能手表 OS / 穿戴触控屏 (Wearable Watch UI)' },
        { label: '表盘规格', value: '410 × 502 px / 326 ppi 超视网膜 AMOLED' },
        { label: '交互动效', value: '60fps 关键帧微动效 / 手势物理阻尼系统' },
        { label: '核心模块', value: '表盘主屏、伙伴空间、运动健康、亲子互联、任务勋章' },
        { label: '交付成果', value: '手表交互动态演示 (MP4 60fps 全流程实机演示)' }
      ]
    }
  },
  {
    id: '05',
    number: '05',
    title: '又见毗卢',
    englishTitle: 'Echoes of Pilu',
    category: 'GraphicDesign',
    location: '视觉传达与作品集版面重构',
    englishLocation: 'Visual Communication & Portfolio Layout',
    description: '探索网格系统、中英文字体搭配以及信息层级的平面表达。通过海报、图册等载体，让理性严谨的数据与图形以极具美学和可读性的方式呈现。',
    englishDescription: 'Exploring grid systems, font pairings, and hierarchical presentation of complex design data. This covers conceptual posters, layout blueprints, and multi-scale visual branding.',
    image: '/05-1.jpg',
    year: '2025',
    tags: ['版面设计', '信息可视化', '网格系统', '品牌视觉'],
    details: {
      overview: '平面设计是把多维设计构想传递给公众的桥梁。本项工作展示了在图纸排版、概念海报、个人视觉识别系统中的平面设计实践。坚持严谨的排版网络，实现形式与功能的无缝契合。',
      enOverview: 'Graphic design acts as a crucial bridge for translating multi-dimensional spatial concepts to the public. This section demonstrates meticulous typographic grids, analytical diagram formatting, and visual layout systems.',
      analysis: [
        '视觉阻尼与视线流向分析：研究图册版面中，人眼对大图、标题、说明文字及留白的视觉停留顺序，建立自然舒适的信息层级。',
        '中英文字体搭配度：甄选经典的无衬线中文字体与现代比例的英文字体（如 Inter/Space Grotesk），保障双语混排的高清易读性。',
        '网格系统逻辑性：建立基线网格（Baseline Grid）和多栏对齐系统，确保图、文、图表在跨页 and 单页中的一致性与秩序感。'
      ],
      strategies: [
        '留白美学（Negative Space）：大胆运用超过35%的留白率，让复杂的技术指标在呼吸感十足的版面上沉淀下来。',
        '信息图表化（Infographics）：拒绝枯燥的数据列表，将日照时数、植物种类数量、资金预算等复杂指标转化为色彩直观、逻辑清晰的三维饼图、折线及拓扑关系图。',
        '色彩调色盘统一：为每个平面专题制定专属的三色配色方案，通过色块填充与线框对比，实现强烈的整体感。'
      ],
      indicators: [
        { label: '核心工具链', value: 'Adobe InDesign, Illustrator, Photoshop, Figma' },
        { label: '排版标准', value: '瑞士现代主义风格 (Swiss Style Grid System)' },
        { label: '主要输出物', value: '设计竞赛展板, 概念海报, 双语作品集, 画册' },
        { label: '信息层级', value: '主标题、副标题、正文、注释四级分明' },
        { label: '设计规范', value: '遵循严格的无衬线字体体系与RGB/CMYK色彩校验' }
      ]
    }
  },
  {
    id: '06',
    number: '06',
    title: '光语童匣',
    englishTitle: 'LumiBox - Packaging & Advertising Design',
    category: 'GraphicDesign',
    location: '儿童智能产品包装结构与商业广告视觉',
    englishLocation: 'Children’s Smart Product Packaging & Commercial Campaign',
    description: '专为“奇遇小光”儿童夜灯打造的系统化包装与整合传播视觉。以“开启童趣光芒”为核心，融合环保折叠结构、立体开箱仪式感、温情插画系统与多渠道商业广告矩阵。',
    englishDescription: 'A systematic packaging and integrated visual campaign created for the LumiQuest smart night light. Centered on "Unboxing Childhood Wonders", it blends eco-friendly structural folding, warm illustrative IP aesthetics, and multi-channel commercial promotional layouts.',
    image: '/奇遇小光包装（2）.jpg',
    year: '2026',
    tags: ['包装设计', '广告设计', '品牌视觉', '插画系统', '印刷工艺', '开箱体验'],
    details: {
      overview: '“光语童匣”是为“奇遇小光”儿童智能陪伴灯量身定制的完整品牌视觉与包装广告系统。方案从儿童心理与家庭送礼场景出发，将传统的保护性外包装升级为互动式“探索宝盒”。包装采用环保大豆油墨与高强度可回收瓦楞纸板，辅以趣味手绘插画和抽拉式立体结构；配合温情明亮的商业广告海报与社媒宣发图矩阵，构建从货架陈列、开箱体验到居家使用的完整品牌情感链路。',
      enOverview: 'LumiBox is an integrated visual identity, structural packaging, and advertising campaign crafted for the LumiQuest children’s smart companion light. Tailored for family gifting and emotional resonance, it elevates protective packaging into an interactive discovery box, featuring eco-friendly soy inks, recyclable corrugated boards, tactile pull-out mechanisms, and heartwarming commercial ad posters.',
      analysis: [
        '目标客群与开箱心理洞察：针对3-8岁儿童与年轻父母的审美偏好，研究儿童开箱时的探索心理，避免繁琐胶带与复杂卡扣，打造一拉即开的童趣互动体验。',
        '包装力学防护与结构紧凑度：针对电商物流与货架陈列，内部定制精密环保防震内托，完美贴合硅胶灯体、无线充电底座与配件线材，抗跌落性能优异。',
        '广告信息流与视觉动线：商业宣传海报严格遵循三段式视觉法则（温情主视觉吸引眼球 -> 核心卖点图标化解析 -> 品牌标语与行动号召），保障3秒内传递产品核心价值。',
        '环保低碳与可持续生命周期：全包装无塑料薄膜覆膜，选用FSC认证环保特种纸与可水解大豆油墨印刷，外盒还可二次改造为儿童储物盒或手绘小画架。'
      ],
      strategies: [
        '情感化插画与色彩体系：以低饱和温润暖黄、晨曦蓝与奶油白为主色调，绘制夜空星辰与萌趣陪伴小动物插画，唤醒温馨陪伴的情感共鸣。',
        '结构创新与趣味开箱仪式：采用天地盖抽拉+磁吸翻盖组合结构，拉开时内部夜光插画立体微升起，让孩子从拆开包装的那一刻起便开启“奇遇小光”的探索旅程。',
        '多场景商业广告矩阵：规划包括电商主图详情页Banner、线下体验店灯箱立牌、社交媒体概念海报及送礼节日限定礼盒版面，确保多触点视觉规范统一。',
        '精细化印刷工艺搭配：在LOGO与重点图形部位运用局部立体UV、浮雕压印和环保温变油墨，强化指尖触摸质感与品质感知。'
      ],
      indicators: [
        { label: '包装外廓尺寸', value: '160mm × 150mm × 185mm (紧凑便携礼盒)' },
        { label: '结构形式', value: '抽拉式双层天地盒 + 环保纸浆定制抗震内托' },
        { label: '印刷用纸与材质', value: '350g FSC认证环保白卡纸 + 细坑瓦楞 + 特种触感纸' },
        { label: '印刷工艺', value: '大豆油墨四色高精印刷 + 局部立体UV + 凹凸击凸工艺' },
        { label: '广告海报画幅', value: '主视觉海报(A1)、电商首焦横幅(1920×1080)、社交长图' },
        { label: '品牌主张', value: '“每晚的温情光芒，都是成长的奇遇冒险”' }
      ]
    }
  },
  {
    id: '07',
    number: '07',
    title: '瞬时华彩',
    englishTitle: 'Fleeting Splendor',
    category: 'OtherWorks',
    location: '大自然与城市光影摄影',
    englishLocation: 'Nature & Urban Light Photography',
    description: '精选一组关于空间肌理、建筑与日常生活的光影捕捉，展现对空间、色彩 and 质感的微观洞察，把镜头作为探索自然与形态肌理的媒介。',
    englishDescription: 'A curated photographic series capturing spatial textures, architectures, and daily life. It documents spatial textures and dramatic lighting, utilizing the lens as an investigative medium for visual observation.',
    image: '/07-1.jpg',
    year: '2023-2026',
    tags: ['人文摄影', '建筑光影', '自然肌理', '视觉艺术'],
    details: {
      overview: '摄影是设计师训练眼力的第二媒介。本摄影专题包含“自然本色”、“老城记忆”和“瞬时几何”三个板块，试图捕捉瞬时变化的风光、光影交错的传统古建筑群落，以及微观尺度下的树叶、砂石纹理。',
      enOverview: 'Photography serves as a vital parallel medium for visual training. This special curation encompasses "Nature\'s True Color", "Old City Memories", and "Fleeting Geometry", capturing evanescent moments of weather, traditional shadows, and rich organic materials.',
      analysis: [
        '自然光照条件分析：通过不同时段的日光照射，研究立面反射率和阴影随时间推移的动态构图。',
        '色彩冷暖对比：在日落或黄昏黄金时刻，捕捉天空冷蓝色调与自然暖光斑的色彩张力。',
        '几何透视分析：通过长焦与广角镜头的切换，解析天然山水与人造秩序的视觉节奏和透视灭点。'
      ],
      strategies: [
        '视角转换策略：采用低角度仰拍突出林冠线与天空的接缝，或使用微距摄影放大叶脉与石纹等微观自然肌理。',
        '框景与借景：运用现场的树枝、拱门、窗框作为前景框景，营造“画中画”透视纵深感。',
        '动态模糊与定格：在溪流、雨滴等动态题材中，通过慢门和高速快门的不同设置，表现水的灵动与静止。'
      ],
      indicators: [
        { label: '摄影主题', value: '自然风光、空间肌理、生活微观' },
        { label: '拍摄设备', value: '单反相机 (Full-frame DSLR), 胶片相机' },
        { label: '作品数量', value: '精选 40+ 幅画幅' },
        { label: '主要拍摄地', value: '北京、山东、河北、江南等' },
        { label: '展览/荣誉', value: '多幅作品在校摄影展、新生艺术展中展出并获一等奖' }
      ]
    }
  },
  {
    id: '08',
    number: '08',
    title: '心相山水',
    englishTitle: 'Imagery Landscapes',
    category: 'OtherWorks',
    location: '水彩、素描与硬笔艺术手绘',
    englishLocation: 'Watercolor & Sketch Art Practice',
    description: '通过传统水墨、国画以及现代水彩、快写等媒介，将现实的树木、山水和空间构型转译为纸面上的写意空间，以此锻炼手脑协同与艺术直觉。',
    englishDescription: 'Translating real-world forms and streetscapes into expressive forms on paper using watercolors, ink, and pen sketch studies. This regular studio practice trains hand-brain coordination and spatial intuition.',
    image: '/08-1.jpg',
    year: '2023-2026',
    tags: ['手绘写生', '水彩渲染', '国画意境', '空间构成'],
    details: {
      overview: '本部分收录了作者在设计写生过程中的手绘艺术创作，包括水彩、硬笔速写、水粉和国画。写意的手法不只是记录，更是设计师对空间深度、形态质感、虚实关系的艺术重构与自我表达。',
      enOverview: 'This compilation brings together artistic drawings, watercolors, and ink paintings created during field sketching trips, capturing textures, spatial depth, and voids of natural and designed environments.',
      analysis: [
        '黑白虚实关系分析：利用国画“留白”技法和素描中的明暗对比，研究山石与云雾、密林与空地的虚实咬合关系。',
        '色彩情感表达：在水彩风景画中运用冷暖调的渐变和重叠，营造清晨山谷的湿润感与夕阳余晖的寂静感。',
        '形体结构解构：通过硬笔速写快速捕捉结构榫卯、斗拱和自然老树的生长势态，强化对复杂形体骨架的敏感度。'
      ],
      strategies: [
        '线条与笔触控制：运用粗犷与细腻交织的线条表现岩石硬度与水流柔美，以皴擦点染等传统笔法表现质感层次。',
        '视域重组与提炼：在写生现场不拘泥于机械拍照式的透视，而是根据画面意境主动调整远、中、近景的物体，进行构图美学重组。',
        '湿画法与重叠法：水彩中采用“湿画法”表现水体和天空的朦胧，用“重叠法”刻画老旧砖墙与木材多层次的斑驳岁月感。'
      ],
      indicators: [
        { label: '艺术媒介', value: '透明水彩, 软笔国画, 针管笔速写, 固体水粉' },
        { label: '核心创作题材', value: '江南水乡、北方山石、古树名木、形态结构' },
        { label: '画作尺寸', value: 'A4 至 八开画幅' },
        { label: '作品累积', value: '写生手稿 120+ 篇' },
        { label: '获奖情况', value: '保定市国画新生艺术展一等奖等多项荣誉' }
      ]
    }
  }
];

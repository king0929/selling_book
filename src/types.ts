export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  originalPrice?: number;
  coverImage: string;
  description: string;
  detail?: string;
  tags?: string[];
  specs?: string;
}

export interface BookPackage {
  id: string;
  title: string;
  category: string;
  price: number;
  description: string;
  booksCount: number;
  booksList: string[];
  coverImage: string;
  longDescription?: string;
  targetAudience?: string;
  detailedBooks?: { title: string; category: string; author: string; description: string }[];
}

export interface CartItem {
  type: 'package' | 'book';
  id: string;
  quantity: number;
  price: number;
  title: string;
  subtitle: string;
  coverImage?: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  time: string;
  packagesCount: number;
  booksCount: number;
  actualCount: number;
  totalPrice: number;
  status: '待确认' | '已提交' | '已完成';
  customerInfo: {
    name: string;
    phone: string;
    school: string;
    location: string;
    remarks: string;
  };
  items: CartItem[];
}

export const BOOK_PACKAGES: BookPackage[] = [
  {
    id: 'pkg-leadership',
    title: '高管领导力必读',
    category: '管理领导',
    price: 149.0,
    description: '内含 5 本书 · 提升高管的战略思维',
    booksCount: 5,
    booksList: ['精益创业', '从优秀到卓越', '思考，快与慢', '原子习惯', '衡量什么最重要'],
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwsef2yjhJl-75OGhZ9xTqy1_5iic1B8pZst1L1lvmNfpmzDuPapsq5O8ci1lkI_FTc4_uY_3PUkB0mAbrDidyYV65IHM0JvpLc6p1D8wf-gRsoCLp1x7dKXwXbsfGHlqv7qPcX_B8R5Cqv2vThTVmEoHt-MSLrhXCiGT2ExNq05sPkRNe9XEF3wA6WkBr4DO3jYxc0fZg_7uN6LBkwv0uKhzwF4fVHOih6e9y2r4yj1H35PQRpJ_3XQ5NzKiEtkN9zsGkzsnLjNY',
    longDescription: '精心挑选的基础读物，旨在提升现代高管的战略思维、团队管理和个人效能。该组合提供了在动态企业环境中领导高绩效团队的全面见解。',
    targetAudience: '中高级管理人员、初创公司创始人以及寻求组织成功实用框架的有抱负的企业领导者。',
    detailedBooks: [
      { title: '精益创业', category: '策略', author: '埃里克·莱斯', description: '当今企业家如何利用持续创新创造极度成功的企业。' },
      { title: '从优秀到卓越', category: '领导力', author: '吉姆·柯林斯', description: '为什么有些公司能实现飞跃而有些则不能，探讨长期持续的业绩。' },
      { title: '思考，快与慢', category: '心理学', author: '丹尼尔·卡尼曼', description: '开创性的心灵之旅，解释了驱动我们思考方式的两个系统。' },
      { title: '原子习惯', category: '自我成长', author: '詹姆斯·克莱尔', description: '一种建立好习惯和打破坏习惯的简单有效方法。' },
      { title: '衡量什么最重要', category: '管理', author: '约翰·杜尔', description: '谷歌、波诺和盖茨基金会如何利用 OKR 改变世界。' }
    ]
  },
  {
    id: 'pkg-history',
    title: '历史人文入门书册',
    category: '历史人文',
    price: 89.0,
    description: '内含 5 本书 · 适合历史爱好者',
    booksCount: 5,
    booksList: ['人类简史', '万历十五年', '全球通史', '罗马帝国衰亡史', '枪炮、病菌与钢铁'],
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRPtC7MvCQCHkPuOFA-gnHQ1rb9EYpF-izYXRrjPchYlTjvXFtANuvZBdoyL0QKl5iksoZ3jaEu-bz4hqzxxHGgHRloyH5VRuRZ4X2Jdc2lDrAkMz-FeQ3GJ9HGOpIc0uwDLlRoehITl6V7rdYraZtcRkn9MT9oK-n7_gvZkP460oRUsUNfIdfxA5M4DKccOVlz7VFITgvGsOP9WgZxDdyAIKOeDuNV8Abgi_2aDtHdHJUs5k9kTNvMMNN1lfGK_N6f8GJq1sgGuI',
    longDescription: '精选全球史与思想史的核心著作，以宏大的视角重组人类历史图景，打破专业壁垒，适合所有对人文思想怀有求知欲的读者。',
    targetAudience: '历史人文科学爱好者、人文学科学生，以及希望开阔全球化历史视野的各行各业读者。',
    detailedBooks: [
      { title: '人类简史', category: '历史', author: '尤瓦尔·赫拉利', description: '从十万年前有生命迹象开始到21世纪人类历史的宏大叙事。' },
      { title: '万历十五年', category: '人文', author: '黄仁宇', description: '通过大明万历十五年微小的历史事件，解构传统帝国的底层肌理与宿命。' },
      { title: '全球通史', category: '史学', author: '斯塔夫里阿诺斯', description: '全球史观的奠基之作，探讨人类文明从孤立走向交融的完整拼图。' },
      { title: '罗马帝国衰亡史', category: '西方史', author: '爱德华·吉本', description: '西方历史叙事的典范巨著，重现地中海文明帝国的崩塌轨迹。' },
      { title: '枪炮、病菌与钢铁', category: '地理历史', author: '贾雷德·戴蒙德', description: '剖析人类社会命运的关键之作，解答各大洲发展不均衡的地理根源。' }
    ]
  },
  {
    id: 'pkg-literature',
    title: '现代文学精选辑',
    category: '文学小说',
    price: 68.0,
    description: '内含 4 本书 · 提升阅读品味',
    booksCount: 4,
    booksList: ['百年孤独', '局外人', '活着', '挪威的森林'],
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKY8-HVnjRQJ887kNdfCMDOBiSuAcncJBzny1EI1S4gb8sIRaQJAUvQPW1_TW4flClKRNzhOa_i-FDC4S18rtEPf_gaFGla78UAYgwT6g0b93Z7mlYHmMwRP3JQ4lcdmV0zOlK3Y0byx_SBrv1ZabWqHRAH7DvoKZtOXMEF9pfRjzn2iB_mgFzFKf7W6erg-uBg5lyXPKNkmJHP_6ySmP8ingfRGTOdWE_BiPdK5XYxAKtUTjxfavbWJX6bMFM3EKpCYEAGCy2YXE',
    longDescription: '跨越国界的现代经典巨著合辑。魔幻现实、存在哲学、命运挣扎与青春迷惘，四个维度重整心灵的文学景观。',
    targetAudience: '追求思想深度与审美趣味的文学青年、小说发烧友，以及渴望净化心灵浮躁的都市群体。',
    detailedBooks: [
      { title: '百年孤独', category: '拉美文学', author: '加西亚·马尔克斯', description: '魔幻现实主义的巅峰，布恩迪亚家族七代人在孤独中轮回的宿命。' },
      { title: '局外人', category: '存在主义', author: '阿尔贝·加缪', description: '诺奖得主代表作，对社会规则荒诞本质的冰冷抗议与自我拯救。' },
      { title: '活着', category: '当代文学', author: '余华', description: '用朴素沉重的笔触，写尽中国普通百姓在严酷苦难中对生命本能的执着。' },
      { title: '挪威的森林', category: '日本文学', author: '村上春树', description: '关于迷茫、爱欲与死亡的主题，引起几代青年强烈共鸣的青春之歌。' }
    ]
  },
  {
    id: 'pkg-business',
    title: '商业认知升级包',
    category: '商业财经',
    price: 128.0,
    description: '内含 6 本书 · 职场进阶必读',
    booksCount: 6,
    booksList: ['思考，快与慢', '穷查理宝典', '基业长青', '创新者的窘境', '影响力', '穷爸爸富爸爸'],
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu8laX0aasPRXVeeiM2J4HMDgFClmb2mG3KleVkZs_Ma5iupGIGzxrolBZg0ixpHyHWPiYfXams2mvzVKXIiJ8-J0iO06f4jBc1TVzpRjgjVzNnoTCMdfeW_D9F07sEllhgWJ9Mg-2qvM880Uw89YUYApEIhDZVF1JB-HIPg4_77MrIDq5_1cCOMpumWy4qhP8Of0Tkx6RrCgXcgSS87MsrGa_NZUnVTZeVEtBolSu8i3Ff5LZzwTado1-mhDz90zXMNuD5HbF2s8',
    longDescription: '构建从底层认知、大师智慧、到实操策略的商业思维。打破直觉偏见，建立多元思维模型，帮助你在职场与创业中掌握顶级竞争决策。',
    targetAudience: '中基层管理者、创业公司骨干、商务拓展精英以及希望重组个人金融商业认知的知识型员工。',
    detailedBooks: [
      { title: '思考，快与慢', category: '心理/决策', author: '丹尼尔·卡尼曼', description: '诺奖大师的决策圣经，解读系统一与系统二的偏差。' },
      { title: '穷查理宝典', category: '思想/成长', author: '查理·芒格', description: '巴菲特黄金搭档的智慧真传，教你运用多学科跨界思维。' },
      { title: '基业长青', category: '管理/组织', author: '吉姆·柯林斯', description: '深度解析有愿景的公司超越时代的长期成功秘密。' },
      { title: '创新者的窘境', category: '机制/战略', author: '克莱顿·克里斯坦森', description: '商学院公认教案，讲述技术迭代时行业领袖被颠覆的深刻教训。' }
    ]
  },
  {
    id: 'pkg-psychology',
    title: '自我探索与心理治愈',
    category: '心理成长',
    price: 95.0,
    description: '内含 5 本书 · 寻找内心的平静',
    booksCount: 5,
    booksList: ['被讨厌的勇气', '蛤蟆先生去看心理医生', '非暴力沟通', '亲密关系', '少有人走的路'],
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAW-BtR0TpJaYIRMR1q8xtkwJtGozeu_U5EsxueP-rO-ogh5owmlFcco-XXQqMAUmfP1V7zyNNmD_lM6wlG-l0QyVZEBA7fq9ctPMviyOH66aakDSVy1bUHNxKuytHYvcuhGej4l5QHn6Af6Kyv1zC6pQsWHx6iT266Nz5b4nqybGr0Qiu-AXjKth7tpGboqm3ySziC_Duxkv4xT34WHEfK8wU_xN-pbQoYHavd-zcvFEqj2gYqohty0pLctER0r2nbjJfJUHjYVHA',
    longDescription: '这是一套心理疗愈与亲密沟通的成长药箱。从阿德勒勇气的建立，到分析性心理辅导、友善倾听、解决亲密僵局，一步步抚平都市内卷焦虑。',
    targetAudience: '遭受亚健康焦虑折磨、希望改善人际沟通/亲密关系，以及渴求深入认识自我的普通人群。',
    detailedBooks: [
      { title: '被讨厌的勇气', category: '阿德勒学说', author: '岸见一郎', description: '如何通过主动斩断课题，获得彻底脱离他人期待束缚的幸福自在。' },
      { title: '蛤蟆先生去看心理医生', category: '精神分析', author: '罗伯特·戴博德', description: '暖心生动的心理学入门书，用真实温暖的咨询历程指引内心疗愈。' },
      { title: '非暴力沟通', category: '沟通艺术', author: '马歇尔·卢森堡', description: '教导如何通过观察、感受、需要、请求四部法，消除家庭与职场言语伤害。' },
      { title: '亲密关系', category: '情感成长', author: '克里斯多福·孟', description: '穿透情感关系里的投射与期待伤痛，收获灵魂真正的和谐共振。' }
    ]
  }
];

export const SINGLE_BOOKS: Book[] = [
  {
    id: 'book-habits',
    title: '《高效能人士的七个习惯》',
    author: '史蒂芬·柯维',
    category: '职场技能',
    price: 49.0,
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6M9jaLk9Nv3kVbUUmrkbv8RoW54mudnXucdsLX1eE1alXBZqKVjFub3diUEu9KyO3GIe_3aHbvkro0ACjiTw-tE0EqzS7s-synIc76igj2CWA1QFGhioH0slqXnehHs7InlHIRNVJnLFsfhkT4Sy9bFlqFOskRGe2C71hUE_dShYKe8AA3tyzmKmIuGmWbmvhCsOKgZp35U0yX034DNCUgXbRu3j-PosO5Ize2o6zf53z5cdXEyFHVudtRhMICB1a99Qk_tYSAnw',
    description: '全球亿万读者奉为圭臬的个人成长圣经，帮助你实现个人效能与人际效能的全面提升。',
    detail: '史蒂芬·柯维的这本里程碑式经典，提出了从依赖到独立、再到互赖的成长路径。通过践行积极主动、以终为始、要事第一、双赢思维、知彼解己、统合综效、不断更新七个基本习惯，不仅能重组职场高产效能，更能获得个人心灵与人际关系的持久幸福。',
    tags: ['个人成长', '职场圣经', '时间管理', '高效法则'],
    specs: '平装本，408页。出版商：电子工业出版社。出版日期：2020年6月。'
  },
  {
    id: 'book-practice',
    title: '《刻意练习》',
    author: '安德斯·艾利克森',
    category: '心理成长',
    price: 55.0,
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3x4TSQ9B3jLB9zUhzNlOTvi0Pnu_q4C8y5AYPX1ED-ZeO4rhtstaaybnTBVOFB0T085wtqruQm0Ouzj0dYda2Wecw4fkdMUsuFqhsDgf3FaeHqngA2RVWJ21t8z22xo4QrXAgtTMzjoYA8OswwrHq4Fj_r7Guv123EvS4Tj2lMpvpppX-_-CZiYY2hUgrOxGLnEhuceiTJ83MOD_wIb0m9niI0x65P2rvq-3Q-GRDVf9toBu-FaANCnc_otznHDHCx5fG2pK0Dck',
    description: '从新手到大师的必经之路，揭秘天才背后的科学训练法则。',
    detail: '艾利克森的研究表明，决定卓越高度的绝非神秘天赋，而是“刻意练习”的质与量。全书剖析了刻意练习的四大基本特质：具有明确具体的目标、注意力高度集中、获取即时的反馈、以及在温和不适的心灵舒适区边缘试探。本书为任何求知个体打通技能天花板提供了实用指南。',
    tags: ['刻意练习', '天性解密', '心智升级', '脑力科学'],
    specs: '精装本，312页。出版商：机械工业出版社。出版日期：2016年11月。'
  },
  {
    id: 'book-principles',
    title: '《原则》',
    author: '瑞·达利欧',
    category: '管理领导',
    price: 98.0,
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQiqYi1gAeTGRQvTTXw5bl-OBExKDtFtpHEa68ziUbe1lmqbhkJ0XWfnlVpTQ8r1QP1GnA4vCWIc4mZmL5noIHYIUoltozu5J_8OUGR-3Qvs-kEd5O7UxO6pRKTZ7ffcgVbuOj871Pt5xmHKIZTlKzUwOC-C1BdS634P_4VCyWc-Z0t5q7TnY2dNe3jkvCvkmS0TTfqmcVfMQB49gk3RjbTH0ZdUx88VFh3F7fWFo-ZdTGh3xJ9cBrqXXdhkjOK3FRMW8IuJHIUOI',
    description: '桥水基金创始人半个世纪的人生与投资智慧，打造坚不可摧的底层逻辑。',
    detail: '达利欧将自己半世纪的决策历程条理化，提炼为生活原则与工作原则。通过客观面对现实、实施极度透明与求真主义、建立由想法主宰而非职位主宰的组织机制，任何人与组织都能像运转精密机器一样分析自我失误、制定优化反馈。',
    tags: ['多元思维', '系统工作', '极度透明', '组织架构'],
    specs: '极简硬套本，562页。出版商：中信出版集团。出版日期：2018年1月。'
  },
  {
    id: 'book-thinking',
    title: '《思考，快与慢》',
    author: '丹尼尔·卡尼曼',
    category: '心理成长',
    price: 68.0,
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6eKaIpLS21Z_Lqj229igByqKn-iX12GDmIehQXbuRCGhYuDAdBmnXTCUAIYUwWs1SxFY_nSzrEkp032WEOjKGUoqQBBmWnIkZ8ybHiF0YY4CXf93q_DOGr_kpa1hLRDoDH63tIetySlDb9keq0YpAUmqiQF9GfWlni1iiyT92PY1GYRetPdBFDs9XaW-VtalGmDq1oG7BJMJVev1bmklAN7NACRij3wcXWiuxUgZ0wcc5XsxBQWU1AkKMP0WC25u-z4NNjyNoGXs',
    description: '诺贝尔经济学奖得主重磅力作，深度解析人类行为与决策机制。',
    detail: '本书是卡尼曼数十年来关于非理性行为的学术总结。大脑中存在负责无意识直觉的“系统一”与负责专注反思的“系统二”。当我们的系统一在处理复杂场景时出现认知捷径，便会衍生出偏见谬误。卡尼曼将框架效应、可得性偏差、展望理论深入浅出展现，是纠正思维习惯的巨著。',
    tags: ['认知偏见', '大脑心理学', '非理性行为', '诺奖著作'],
    specs: '平装本，436页。出版商：中信出版社。出版日期：2012年7月。'
  },
  {
    id: 'book-strategy',
    title: '《企业战略的架构》',
    author: '埃莉诺·万斯博士',
    category: '商业与战略',
    price: 45.0,
    originalPrice: 55.0,
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAauv_6Rt5irQVznaEXmIqPbQ_7WimLab7fzOTkEpXcBNTC9ic08b3Ie6xkNaYq_Ss9YOEG0mu7Eh39iWsKonBk4e5Vc5IQm-iLyL39kKxiCX1nseHOM-4i8lxUfAbNAfIAtwhVTf-WBLEMdPwVkV1F5WxRV7n3aLpLWZnitIDBaE86pePuTG_X1bNrxqDwrQAdDLdrTIX00xqEyw4skuoxQo7p-dSKpPazEIl32XMbRB1QMsdsBRnJf6xv-dwG1oNNDfuY4CORoHo',
    description: '这本综合指南探讨了成功现代企业的结构基础。超越表面上的管理趋势，万斯博士详细阐述了一个强大的框架，用于将运营能力与长期战略意图相一致。',
    detail: '这本综合指南探讨了成功现代企业的结构基础。超越表面上的管理趋势，万斯博士详细阐述了一个强大的框架，用于将运营能力与长期战略意图相一致。\n\n利用在财富500强企业中积累的二十多年咨询经验，本书为快速变化市场中的资源分配、竞争定位和组织设计提供了可操作的方法论。',
    tags: ['领导力', '组织设计', '经济学', '案例研究'],
    specs: '精装本，342页。出版商：Apex Press。出版日期：2023年10月。'
  }
];

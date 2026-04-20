// 草木染文化内容数据
// 图片使用 picsum.photos 占位，未来可替换为真实作品图

export const timelineEvents = [
  {
    era: '先秦',
    year: '公元前 1000 年',
    title: '草木染的起源',
    desc: '《诗经》中已有"绿兮衣兮"的记载，蓝草染青、茜草染红成为早期主要工艺。',
    image: '/images/timeline/pre-qin.png',
  },
  {
    era: '汉唐',
    year: '公元 200 – 900 年',
    title: '色谱的丰富',
    desc: '汉代建立"染色工官"制度，唐代出现"青、绛、黄、白、皂"五色，工艺达到鼎盛。',
    image: '/images/timeline/han-tang.png',
  },
  {
    era: '宋元',
    year: '公元 1000 – 1300 年',
    title: '技艺的精细化',
    desc: '型版印染、夹缬、绞缬（扎染）、蜡缬（蜡染）等工艺成熟并广泛流传于民间。',
    image: '/images/timeline/song-yuan.png',
  },
  {
    era: '明清',
    year: '公元 1400 – 1900 年',
    title: '走入民间生活',
    desc: '染坊林立，蓝印花布、香云纱、夏布染色等区域特色工艺形成。',
    image: '/images/timeline/ming-qing.png',
  },
  {
    era: '当代',
    year: '2006 年至今',
    title: '列入非物质文化遗产',
    desc: '扎染、蜡染、蓝印花布印染技艺相继列入国家级非遗名录，焕发新的生机。',
    image: '/images/timeline/modern.png',
  },
];

export const dyeMaterials = [
  {
    name: '蓝靛（靛蓝）',
    plant: '马蓝 · 蓼蓝 · 菘蓝',
    colors: ['#3A5F7D', '#5F7FA0', '#7899BA'],
    desc: '以蓼蓝、马蓝等叶片发酵制成靛泥，氧化后呈现沉稳蓝调。多次复染可得深邃靛青。',
    tip: '需要 pH 值稳定的还原染缸环境，讲师示范最关键的一步。',
  },
  {
    name: '茜草红',
    plant: '茜草根',
    colors: ['#B33A3A', '#C9584E', '#E07B71'],
    desc: '中国最古老的红色染料，根茎煮沸后得到温暖的朱红到砖红色谱。',
    tip: '配合明矾媒染可得艳红，铁媒染则转为暗紫。',
  },
  {
    name: '栀子黄',
    plant: '栀子果实',
    colors: ['#D9A441', '#E8C16A', '#F2D68E'],
    desc: '取栀子果实直接煮染，染液不需媒染就能得到明亮温暖的金黄。',
    tip: '是儿童课堂最友好的染材之一，色彩鲜亮且气味清香。',
  },
  {
    name: '洋葱皮棕',
    plant: '洋葱外皮',
    colors: ['#8B6F47', '#A68A5B', '#C3AA7C'],
    desc: '厨余可再利用的染材。红皮洋葱得橙棕色，黄皮洋葱得温润的金茶色。',
    tip: '最适合作为"零废弃"课程的导入染材，易得易上色。',
  },
  {
    name: '紫甘蓝',
    plant: '紫甘蓝叶片',
    colors: ['#6B4E7D', '#8B6FA0', '#A692BA'],
    desc: '煮染后得到柔和的紫灰调，随 pH 值变化可调出蓝紫到粉紫。',
    tip: '孩子们最爱的"酸碱魔法实验"环节。',
  },
  {
    name: '紫草',
    plant: '紫草根',
    colors: ['#5E3A5F', '#7D5A7F', '#A280A4'],
    desc: '油浸法提取，色彩沉静典雅，多用于丝绸染色，成品光泽优雅。',
    tip: '染色温度不宜过高，否则色调会偏灰。',
  },
];

export const processSteps = [
  {
    no: '01',
    name: '选材',
    desc: '选择棉、麻、丝等天然纤维布料，纺织企业边角料同样适用，让废料焕发新生。',
    image: '/images/process/step1-select.png',
  },
  {
    no: '02',
    name: '精炼',
    desc: '去除布料表面的蜡质与浆料，使纤维吸色更均匀，是专业与家用的分水岭。',
    image: '/images/process/step2-scour.png',
  },
  {
    no: '03',
    name: '媒染',
    desc: '使用明矾、柿染液、铁浆水等天然媒染剂，帮助色素与纤维结合。',
    image: '/images/process/step3-mordant.png',
  },
  {
    no: '04',
    name: '扎结（可选）',
    desc: '通过捆扎、折叠、缝缀等手法在布料上塑造图案，这是扎染的灵魂工序。',
    image: '/images/process/step4-tie.png',
  },
  {
    no: '05',
    name: '煮染',
    desc: '把准备好的布料投入染液，控制温度与时间，反复浸染以达到期望的色深。',
    image: '/images/process/step5-dye.png',
  },
  {
    no: '06',
    name: '氧化与水洗',
    desc: '尤其蓝染需要充分空气氧化，随后温水漂洗去除浮色，晾晒后即得成品。',
    image: '/images/process/step6-dry.png',
  },
];

export const features = [
  {
    icon: '🌿',
    title: '千年非遗文化',
    desc: '植物染色已在中华大地传承三千余年，是国家级非物质文化遗产的活态载体。',
    color: 'var(--color-plant)',
  },
  {
    icon: '♻️',
    title: '废料创意再生',
    desc: '使用纺织企业边角料与厨余染材（洋葱皮、果皮等），让每一寸布料都讲述环保故事。',
    color: 'var(--color-earth)',
  },
  {
    icon: '💞',
    title: '公益赋能妈妈',
    desc: '培训来深建设者家庭（含特殊儿童妈妈）成为种子讲师，再就业与文化传播同行。',
    color: 'var(--color-madder)',
  },
  {
    icon: '🤖',
    title: 'AI 智能助教',
    desc: '右下角浮窗随时呼叫"草木染文化助手"，解答知识、生成教案、推荐染色方案。',
    color: 'var(--color-indigo)',
  },
];

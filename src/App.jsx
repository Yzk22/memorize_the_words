import { INITIAL_WORDS } from './words';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  BookOpen,
  Layers,
  BrainCircuit,
  BarChart3,
  Volume2,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Flame,
  Target,
  ChevronRight,
  Download,
  Trash2,
  RefreshCw,
} from 'lucide-react';

const STORAGE_KEY = 'lexiflow_aiwork_v1';

const WORD_DECKS = [
  { id: 'kaoyan', name: '考研核心', desc: '高频学术与阅读必背', tag: '进阶' },
  { id: 'cet6', name: 'CET-6 高频', desc: '六级听力与写作常考', tag: '实用' },
  { id: 'toefl', name: '托福学术', desc: '自然科学与人文社科', tag: '挑战' },
];

const INITIAL_WORDS = [
  {
    id: 1,
    deck: 'kaoyan',
    word: 'ephemeral',
    phonetic: '/ɪˈfem.ər.əl/',
    pos: 'adj.',
    meaning: '短暂的；转瞬即逝的',
    root: 'epi- (在……上) + hemera (一天)',
    mnemonic: '联想 “e-phemeral” ≈ 一天（hemera）就飞走的蝴蝶，形容生命或流行非常短暂。',
    examples: [
      { scene: '日常', en: 'Fame on social media can be surprisingly ephemeral.', zh: '社交媒体上的名气可能会出奇地短暂。' },
      { scene: '学术', en: 'The botanist studied ephemeral wildflowers that bloom for only a week.', zh: '植物学家研究了只开花一周的短生野花。' },
      { scene: '职场', en: 'Short-term discounts bring ephemeral traffic rather than loyal users.', zh: '短期折扣带来的是短暂流量，而非忠实用户。' },
    ],
  },
  {
    id: 2,
    deck: 'kaoyan',
    word: 'resilient',
    phonetic: '/rɪˈzɪl.jənt/',
    pos: 'adj.',
    meaning: '有韧性的；能迅速恢复的',
    root: 're- (向后) + salire (跳)',
    mnemonic: '像弹簧一样被压下去还能 “re-弹” 回来，就是有韧性、恢复力强。',
    examples: [
      { scene: '日常', en: 'Kids are often more resilient than adults expect.', zh: '孩子往往比大人想象中更有韧性。' },
      { scene: '学术', en: 'Resilient ecosystems recover faster after extreme weather events.', zh: '有韧性的生态系统在极端天气后恢复得更快。' },
      { scene: '职场', en: 'Our team stayed resilient despite the tight launch deadline.', zh: '尽管上线期限紧张，我们团队依然保持了韧性。' },
    ],
  },
  {
    id: 3,
    deck: 'cet6',
    word: 'pragmatic',
    phonetic: '/præɡˈmæt.ɪk/',
    pos: 'adj.',
    meaning: '务实的；实用主义的',
    root: 'pragmat- (行动、事务)',
    mnemonic: '谐音 “扑来个卖踢客”——不讲空话，直接扑上来卖货成交，非常务实。',
    examples: [
      { scene: '日常', en: 'Let’s take a pragmatic approach to planning this trip.', zh: '我们用务实的方法来规划这次旅行吧。' },
      { scene: '学术', en: 'Pragmatic philosophy judges ideas by their practical consequences.', zh: '实用主义哲学通过实际后果来评判观念。' },
      { scene: '职场', en: 'She offered a pragmatic solution that cut costs by 20%.', zh: '她提出了一个务实的方案，将成本降低了 20%。' },
    ],
  },
  {
    id: 4,
    deck: 'cet6',
    word: 'ambiguous',
    phonetic: '/æmˈbɪɡ.ju.əs/',
    pos: 'adj.',
    meaning: '模棱两可的；含糊不清的',
    root: 'ambi- (两边) + agere (驱动)',
    mnemonic: '“ambi” 表示两边，两边都能说得通，意思自然就模棱两可。',
    examples: [
      { scene: '日常', en: 'His reply was ambiguous, so I still don’t know if he’s coming.', zh: '他的回复很含糊，我还是不知道他来不来。' },
      { scene: '学术', en: 'The contract avoided ambiguous wording to prevent disputes.', zh: '合同避免了模棱两可的措辞以防止纠纷。' },
      { scene: '职场', en: 'Ambiguous goals often slow down project execution.', zh: '目标不明确往往会拖慢项目执行进度。' },
    ],
  },
  {
    id: 5,
    deck: 'toefl',
    word: 'ubiquitous',
    phonetic: '/juːˈbɪk.wɪ.təs/',
    pos: 'adj.',
    meaning: '无处不在的；普遍存在的',
    root: 'ubique (到处)',
    mnemonic: '发音像 “你比亏她死”——不管去哪都能撞见，无处不在。',
    examples: [
      { scene: '日常', en: 'Smartphones have become ubiquitous in modern life.', zh: '智能手机在现代生活中已经无处不在。' },
      { scene: '学术', en: 'Microplastics are now ubiquitous across marine environments.', zh: '微塑料如今已广泛存在于海洋环境中。' },
      { scene: '职场', en: 'Cloud collaboration tools are ubiquitous in remote teams.', zh: '云端协作工具在远程团队中随处可见。' },
    ],
  },
  {
    id: 6,
    deck: 'toefl',
    word: 'mitigate',
    phonetic: '/ˈmɪt.ɪ.ɡeɪt/',
    pos: 'v.',
    meaning: '缓解；减轻；缓和',
    root: 'mitis (温和的) + -igate (使……)',
    mnemonic: '“miti” 联想 “mini（变小）”，把风险或痛苦变小，就是缓解。',
    examples: [
      { scene: '日常', en: 'Warm tea helped mitigate the chill from the rain.', zh: '热茶缓解了雨天带来的寒意。' },
      { scene: '学术', en: 'Planting urban trees can mitigate the heat island effect.', zh: '种植城市树木可以缓解热岛效应。' },
      { scene: '职场', en: 'We added backup servers to mitigate downtime risks.', zh: '我们增加了备用服务器以降低宕机风险。' },
    ],
  },
  // ===== 考研核心 (kaoyan) 新增 5 词 =====
  {
    id: 7,
    deck: 'kaoyan',
    word: 'lucid',
    phonetic: '/ˈluː.sɪd/',
    pos: 'adj.',
    meaning: '清晰的；易懂的',
    root: 'luc- (光)',
    mnemonic: '“luc” 表示光（如 translucent 半透明），像灯光照亮一样清晰易懂。',
    examples: [
      { scene: '日常', en: 'She gave a lucid explanation of the game rules.', zh: '她把游戏规则解释得非常清楚。' },
      { scene: '学术', en: 'His essay is praised for its lucid and logical style.', zh: '他的论文因风格清晰且逻辑严密而受赞誉。' },
      { scene: '职场', en: 'Please write a lucid summary before the Monday meeting.', zh: '请在周一会议前写一份清晰的摘要。' },
    ],
  },
  {
    id: 8,
    deck: 'kaoyan',
    word: 'scrutinize',
    phonetic: '/ˈskruː.tɪ.naɪz/',
    pos: 'v.',
    meaning: '仔细检查；详审',
    root: 'scruta (细小的碎片)',
    mnemonic: '联想拿着放大镜检查每一颗“screw（螺丝）”，就是仔细审查。',
    examples: [
      { scene: '日常', en: 'He scrutinized the menu before ordering.', zh: '他在点餐前仔细研究了一遍菜单。' },
      { scene: '学术', en: 'Reviewers will scrutinize the data for potential errors.', zh: '审稿人会仔细审查数据中可能存在的错误。' },
      { scene: '职场', en: 'Legal teams must scrutinize every clause in the contract.', zh: '法务团队必须详审合同中的每一项条款。' },
    ],
  },
  {
    id: 9,
    deck: 'kaoyan',
    word: 'paradox',
    phonetic: '/ˈpær.ə.dɒks/',
    pos: 'n.',
    meaning: '悖论；自相矛盾的人或事',
    root: 'para- (违背) + dox (观点)',
    mnemonic: '与常规观点（dox）唱反调（para-），就是让人费解的悖论。',
    examples: [
      { scene: '日常', en: 'It is a paradox that having more choices can make us less happy.', zh: '选择越多反而越不开心，这真是个悖论。' },
      { scene: '学术', en: 'The philosopher introduced a classic paradox about time travel.', zh: '哲学家提出了一个关于时间旅行的经典悖论。' },
      { scene: '职场', en: 'Fast growth often creates a paradox between speed and quality.', zh: '高速增长常在速度与质量之间造成两难悖论。' },
    ],
  },
  {
    id: 10,
    deck: 'kaoyan',
    word: 'tangible',
    phonetic: '/ˈtæn.dʒə.bəl/',
    pos: 'adj.',
    meaning: '切实的；可触摸的；明确的',
    root: 'tang- (触摸) + -ible (可……的)',
    mnemonic: '词根 “tang” 和 “touch” 同源，能摸得着的，就是切实可见的。',
    examples: [
      { scene: '日常', en: 'The warm sun brought a tangible sense of spring.', zh: '温暖的阳光带来了真切的春意。' },
      { scene: '学术', en: 'Archaeologists found tangible evidence of ancient trade routes.', zh: '考古学家发现了古代贸易路线的确凿物证。' },
      { scene: '职场', en: 'Investors want to see tangible progress this quarter.', zh: '投资者希望看到本季度有切实的进展。' },
    ],
  },
  {
    id: 11,
    deck: 'kaoyan',
    word: 'bolster',
    phonetic: '/ˈbəʊl.stər/',
    pos: 'v.',
    meaning: '支持；加强；巩固',
    root: 'bolster (长枕，支撑物)',
    mnemonic: '本意是沙发靠枕，垫在背后给你支撑，引申为支持、巩固信心。',
    examples: [
      { scene: '日常', en: 'A good night’s sleep can bolster your mood.', zh: '睡个好觉能提振你的情绪。' },
      { scene: '学术', en: 'Additional surveys were used to bolster the main argument.', zh: '额外的调查数据被用来支撑核心论点。' },
      { scene: '职场', en: 'The new feature helped bolster user retention.', zh: '新功能帮助提升了用户留存率。' },
    ],
  },

  // ===== CET-6 高频 (cet6) 新增 5 词 =====
  {
    id: 12,
    deck: 'cet6',
    word: 'coherent',
    phonetic: '/kəʊˈhɪə.rənt/',
    pos: 'adj.',
    meaning: '连贯的；条理清晰的',
    root: 'co- (共同) + her (粘附)',
    mnemonic: '所有句子都紧紧粘在一起（co-her），逻辑自然连贯清晰。',
    examples: [
      { scene: '日常', en: 'Please give a coherent story of what happened.', zh: '请把事情经过连贯地说清楚。' },
      { scene: '学术', en: 'A coherent paragraph centers on one clear topic sentence.', zh: '一个连贯的段落应围绕一个清晰的主题句展开。' },
      { scene: '职场', en: 'We need a coherent brand strategy across all channels.', zh: '我们需要在所有渠道保持一致的品牌策略。' },
    ],
  },
  {
    id: 13,
    deck: 'cet6',
    word: 'incentive',
    phonetic: '/ɪnˈsen.tɪv/',
    pos: 'n.',
    meaning: '激励；刺激因素',
    root: 'in- (进入) + cent (唱)',
    mnemonic: '在耳边不停唱赞歌鼓劲，就是给你动力与激励。',
    examples: [
      { scene: '日常', en: 'The discount gave me an incentive to buy early.', zh: '这个折扣促使我提前下单了。' },
      { scene: '学术', en: 'Tax breaks act as an incentive for green energy research.', zh: '税收减免是对绿色能源研究的激励。' },
      { scene: '职场', en: 'Performance bonuses serve as a strong incentive for the sales team.', zh: '绩效奖金是销售团队强有力的激励机制。' },
    ],
  },
  {
    id: 14,
    deck: 'cet6',
    word: 'deteriorate',
    phonetic: '/dɪˈtɪə.ri.ə.reɪt/',
    pos: 'v.',
    meaning: '恶化；变糟',
    root: 'de- (向下) + terior (更差)',
    mnemonic: '“de-” 表示往下走，情况一路往下滑，就是不断恶化。',
    examples: [
      { scene: '日常', en: 'The weather began to deteriorate in the afternoon.', zh: '下午天气开始恶化。' },
      { scene: '学术', en: 'Air quality can deteriorate rapidly during dry seasons.', zh: '干燥季节里空气质量可能会迅速恶化。' },
      { scene: '职场', en: 'Without regular updates, app stability tends to deteriorate.', zh: '如果缺乏定期更新，应用的稳定性往往会下降。' },
    ],
  },
  {
    id: 15,
    deck: 'cet6',
    word: 'versatile',
    phonetic: '/ˈvɜː.sə.taɪl/',
    pos: 'adj.',
    meaning: '多才多艺的；多功能的',
    root: 'vers- (转) + -atile (易于……的)',
    mnemonic: '“vers” 表示旋转变换，能灵活切换各种角色，就是多才多艺、多用途的。',
    examples: [
      { scene: '日常', en: 'Eggs are a versatile ingredient in almost every cuisine.', zh: '鸡蛋是几乎每种菜系里都百搭的食材。' },
      { scene: '学术', en: 'She is a versatile researcher skilled in both theory and coding.', zh: '她是一位兼通理论与编程的多面手研究员。' },
      { scene: '职场', en: 'This versatile tool handles notes, tasks, and calendars in one place.', zh: '这款多功能工具集笔记、任务和日历于一体。' },
    ],
  },
  {
    id: 16,
    deck: 'cet6',
    word: 'compile',
    phonetic: '/kəmˈpaɪl/',
    pos: 'v.',
    meaning: '汇编；收集整理；编译',
    root: 'com- (一起) + pil (堆积)',
    mnemonic: '把零散资料堆到一起（com-pil），就是整理汇编（编程里也叫编译）。',
    examples: [
      { scene: '日常', en: 'I compiled a playlist of my favorite study songs.', zh: '我整理了一份最喜欢的学习歌单。' },
      { scene: '学术', en: 'The team compiled data from over fifty previous studies.', zh: '团队汇总了超过五十项既往研究的数据。' },
      { scene: '职场', en: 'Please compile the quarterly metrics into a single report.', zh: '请把季度指标汇总成一份报告。' },
    ],
  },

  // ===== 托福学术 (toefl) 新增 5 词 =====
  {
    id: 17,
    deck: 'toefl',
    word: 'anomaly',
    phonetic: '/əˈnɒm.ə.li/',
    pos: 'n.',
    meaning: '异常现象；反常事物',
    root: 'a- (不) + homalos (平坦、规则)',
    mnemonic: '不（a-）按正常规则（nomal ≈ normal）出现的东西，就是异常现象。',
    examples: [
      { scene: '日常', en: 'Snow in May is a rare weather anomaly here.', zh: '五月下雪在这里是罕见的反常天气。' },
      { scene: '学术', en: 'Scientists noticed an anomaly in the satellite temperature readings.', zh: '科学家发现卫星温度读数存在异常。' },
      { scene: '职场', en: 'Automated alerts immediately flag any traffic anomaly.', zh: '自动告警系统会立即标记任何流量异常。' },
    ],
  },
  {
    id: 18,
    deck: 'toefl',
    word: 'catalyst',
    phonetic: '/ˈkæt.əl.ɪst/',
    pos: 'n.',
    meaning: '催化剂；促成因素',
    root: 'cata- (向下) + lysis (松开、分解)',
    mnemonic: '化学里的“催化剂”，引申为加速事件或变革发生的关键人物/因素。',
    examples: [
      { scene: '日常', en: 'Moving to a new city was a catalyst for personal growth.', zh: '搬到新城市成了我个人成长的催化剂。' },
      { scene: '学术', en: 'Enzymes act as biological catalysts inside living cells.', zh: '酶在活细胞内起到生物催化剂的作用。' },
      { scene: '职场', en: 'User feedback became the catalyst for the redesign.', zh: '用户反馈成为产品改版的推动力。' },
    ],
  },
  {
    id: 19,
    deck: 'toefl',
    word: 'fluctuate',
    phonetic: '/ˈflʌk.tʃu.eɪt/',
    pos: 'v.',
    meaning: '波动；起伏不定',
    root: 'fluct- (波浪、流动)',
    mnemonic: '发音和拼写都像 “flow（流动）” 起波浪，上下起伏就是波动。',
    examples: [
      { scene: '日常', en: 'My energy levels fluctuate throughout the day.', zh: '我的精力水平在一天中会有所波动。' },
      { scene: '学术', en: 'Ocean temperatures fluctuate with seasonal wind patterns.', zh: '海洋温度会随季节性风向模式而波动。' },
      { scene: '职场', en: 'Online ad prices tend to fluctuate during holidays.', zh: '节假日期间线上广告价格往往会波动。' },
    ],
  },
  {
    id: 20,
    deck: 'toefl',
    word: 'prevalent',
    phonetic: '/ˈprev.əl.ənt/',
    pos: 'adj.',
    meaning: '普遍的；盛行的',
    root: 'pre- (在前) + val (力量、强壮)',
    mnemonic: '实力强到跑在最前面（pre-val），自然到处流行、非常普遍。',
    examples: [
      { scene: '日常', en: 'Contactless payment is now prevalent in most cafes.', zh: '非接触式支付如今在大多数咖啡店都很普遍。' },
      { scene: '学术', en: 'This misconception was once prevalent among early astronomers.', zh: '这种误解在早期天文学家中曾非常盛行。' },
      { scene: '职场', en: 'Flexible schedules are increasingly prevalent in tech companies.', zh: '弹性工作制在科技公司越来越普遍。' },
    ],
  },
  {
    id: 21,
    deck: 'toefl',
    word: 'synthesize',
    phonetic: '/ˈsɪn.θə.saɪz/',
    pos: 'v.',
    meaning: '综合；合成',
    root: 'syn- (共同) + thesis (放置)',
    mnemonic: '把不同来源的观点或元素放到一起（syn-thesis），就是综合、合成。',
    examples: [
      { scene: '日常', en: 'She can quickly synthesize notes from a long meeting.', zh: '她能很快把一场长会的笔记综合提炼出来。' },
      { scene: '学术', en: 'Plants synthesize glucose using sunlight, water, and carbon dioxide.', zh: '植物利用阳光、水和二氧化碳合成葡萄糖。' },
      { scene: '职场', en: 'Our team will synthesize customer interviews into key insights.', zh: '我们团队会将客户访谈综合提炼为核心洞察。' },
    ],
  },
];

const DEFAULT_STATE = {
  activeDeck: 'kaoyan',
  dailyGoal: 6,
  streak: 5,
  // wordId -> { status: 'new' | 'known' | 'fuzzy' | 'unknown', reviews: number, lastReviewed: string }
  progress: {
    2: { status: 'known', reviews: 2, lastReviewed: '2026-12-17' },
    4: { status: 'unknown', reviews: 1, lastReviewed: '2026-12-17' },
  },
  weeklyStats: [
    { day: '周一', count: 12 },
    { day: '周二', count: 18 },
    { day: '周三', count: 9 },
    { day: '周四', count: 22 },
    { day: '周五', count: 16 },
    { day: '周六', count: 14 },
    { day: '今日', count: 2 },
  ],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [tab, setTab] = useState('home'); // home | flashcard | quiz | stats
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [aiNote, setAiNote] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });
  const [spellInput, setSpellInput] = useState('');
  const [spellFeedback, setSpellFeedback] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota error
    }
  }, [state]);

  const deckWords = useMemo(() => {
    const list = INITIAL_WORDS.filter((w) => w.deck === state.activeDeck);
    return list.length > 0 ? list : INITIAL_WORDS;
  }, [state.activeDeck]);

  const currentWord = deckWords[cardIndex % deckWords.length];

  const wrongWords = useMemo(
    () =>
      INITIAL_WORDS.filter((w) => {
        const s = state.progress[w.id]?.status;
        return s === 'unknown' || s === 'fuzzy';
      }),
    [state.progress]
  );

  const quizPool = useMemo(
    () => (wrongWords.length > 0 ? [...wrongWords, ...INITIAL_WORDS.filter((w) => !wrongWords.includes(w))] : INITIAL_WORDS),
    [wrongWords]
  );

  const currentQuizWord = quizPool[quizIndex % quizPool.length];

  const quizOptions = useMemo(() => {
    const others = INITIAL_WORDS.filter((w) => w.id !== currentQuizWord.id)
      .slice(0, 3)
      .map((w) => ({ id: w.id, text: w.meaning }));
    const list = [{ id: currentQuizWord.id, text: currentQuizWord.meaning }, ...others];
    return list.sort((a, b) => a.id - b.id);
  }, [currentQuizWord]);

  const totalKnown = Object.values(state.progress).filter((p) => p.status === 'known').length;
  const todayCount = state.weeklyStats[state.weeklyStats.length - 1]?.count || 0;
  const goalPct = Math.min(100, Math.round((todayCount / Math.max(1, state.dailyGoal)) * 100));

  const speakWord = useCallback((text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }, []);

  const markWord = useCallback(
    (wordId, status) => {
      const todayStr = new Date().toISOString().slice(0, 10);
      setState((prev) => {
        const prevEntry = prev.progress[wordId] || { reviews: 0 };
        const nextWeekly = prev.weeklyStats.map((item, idx) =>
          idx === prev.weeklyStats.length - 1 ? { ...item, count: item.count + 1 } : item
        );
        return {
          ...prev,
          progress: {
            ...prev.progress,
            [wordId]: { status, reviews: prevEntry.reviews + 1, lastReviewed: todayStr },
          },
          weeklyStats: nextWeekly,
        };
      });
      setFlipped(false);
      setAiNote('');
      setCardIndex((i) => (i + 1) % deckWords.length);
    },
    [deckWords.length]
  );

  // Keyboard shortcuts on Flashcard page
  useEffect(() => {
    if (tab !== 'flashcard') return;
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === '1') {
        markWord(currentWord.id, 'known');
      } else if (e.key === '2') {
        markWord(currentWord.id, 'fuzzy');
      } else if (e.key === '3') {
        markWord(currentWord.id, 'unknown');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, currentWord, markWord]);

  const generateAiMnemonic = async () => {
    setAiLoading(true);
    setAiNote('');
    const prompt = `请用简洁生动的中文为英文单词 "${currentWord.word}"（释义：${currentWord.meaning}）生成：1) 一句谐音/画面感助记故事；2) 一句适合大学生日常使用的英文例句及中文翻译。`;
    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      if (!res.ok) throw new Error('Offline mode');
      const data = await res.json();
      if (data?.text) {
        setAiNote(data.text);
      } else {
        throw new Error('Empty response');
      }
    } catch {
      // Graceful offline fallback so demo always works
      setAiNote(
        `【离线智能助记示例】\n• 词根拆解：${currentWord.root}\n• 记忆画面：${currentWord.mnemonic}\n• 提示：配置 Vercel 环境变量 GEMINI_API_KEY 后可实时调用云端 AI 生成更多定制内容。`
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleSelectOption = (opt) => {
    if (selectedOption !== null) return;
    setSelectedOption(opt.id);
    const isCorrect = opt.id === currentQuizWord.id;
    setQuizScore((s) => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }));
    if (!isCorrect) {
      setState((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          [currentQuizWord.id]: {
            status: 'unknown',
            reviews: (prev.progress[currentQuizWord.id]?.reviews || 0) + 1,
            lastReviewed: new Date().toISOString().slice(0, 10),
          },
        },
      }));
    }
  };

  const checkSpelling = () => {
    if (!spellInput.trim()) return;
    if (spellInput.trim().toLowerCase() === currentQuizWord.word.toLowerCase()) {
      setSpellFeedback('correct');
    } else {
      setSpellFeedback('wrong');
    }
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lexiflow-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetDemo = () => {
    setState(DEFAULT_STATE);
    localStorage.removeItem(STORAGE_KEY);
    setCardIndex(0);
    setFlipped(false);
    setAiNote('');
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizScore({ correct: 0, total: 0 });
  };

  const navItems = [
    { id: 'home', label: '词库与计划', icon: BookOpen },
    { id: 'flashcard', label: '闪卡学习', icon: Layers },
    { id: 'quiz', label: 'AI 测验', icon: BrainCircuit, badge: wrongWords.length },
    { id: 'stats', label: '学习统计', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Floating Glass Nav */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-[#FAF8F5]/80 border-b border-black/5">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setTab('home')}>
            <div className="w-9 h-9 rounded-xl bg-indigoDeep text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold tracking-tight text-sm leading-tight">LexiFlow · 词流 AI</div>
              <div className="text-[11px] text-slate-500">AI 原生背单词工作台</div>
            </div>
          </div>

          <nav className="hidden sm:flex items-center gap-1 bg-white/80 p-1 rounded-2xl border border-black/5 shadow-sm">
            {navItems.map(({ id, label, icon: Icon, badge }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm transition-all ${
                  tab === id
                    ? 'bg-indigoDeep text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
                {badge > 0 && (
                  <span className="ml-0.5 text-[10px] px-1.5 py-0.2 rounded-full bg-amberWarm text-white">
                    {badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 text-xs font-medium bg-amber-50 text-amberWarm px-3 py-1.5 rounded-full border border-amber-200/60">
            <Flame className="w-3.5 h-3.5" />
            <span>连续 {state.streak} 天</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 pb-24 sm:pb-12">
        {/* PAGE 1: HOME / DECKS */}
        {tab === 'home' && (
          <div className="space-y-8">
            <section className="rounded-3xl bg-white border border-black/5 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-indigoDeep bg-indigo-50 px-2.5 py-1 rounded-full">
                  <Target className="w-3.5 h-3.5" /> 今日学习计划
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  让每个单词都在语境里自然记住
                </h1>
                <p className="text-sm text-slate-600 leading-relaxed">
                  当前词书进度与错题记录全部实时保存在本地浏览器（localStorage），支持 3D 翻转闪卡、语音朗读、AI 助记与错题智能测验。
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => setTab('flashcard')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigoDeep text-white text-sm font-medium hover:opacity-95 transition"
                  >
                    开始今日闪卡 <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setTab('quiz')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 text-ink text-sm font-medium hover:bg-slate-200 transition"
                  >
                    错题测验 ({wrongWords.length})
                  </button>
                </div>
              </div>

              {/* Daily Goal Ring */}
              <div className="flex flex-col items-center gap-3 bg-[#FAF8F5] rounded-2xl p-5 border border-black/5 min-w-[180px]">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" stroke="#E5E7EB" strokeWidth="8" fill="none" />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      stroke="#334195"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={264}
                      strokeDashoffset={264 - (264 * goalPct) / 100}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <div className="text-xl font-bold text-indigoDeep">{goalPct}%</div>
                    <div className="text-[10px] text-slate-500">{todayCount}/{state.dailyGoal} 词</div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                    <span>每日目标</span>
                    <span>{state.dailyGoal} 词</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="20"
                    value={state.dailyGoal}
                    onChange={(e) => setState((s) => ({ ...s, dailyGoal: Number(e.target.value) }))}
                    className="w-full accent-indigoDeep"
                  />
                </div>
              </div>
            </section>

            {/* Deck Selection */}
            <section className="space-y-4">
              <h2 className="text-lg font-semibold">选择词书</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {WORD_DECKS.map((deck) => {
                  const isActive = state.activeDeck === deck.id;
                  const count = INITIAL_WORDS.filter((w) => w.deck === deck.id).length;
                  return (
                    <button
                      key={deck.id}
                      onClick={() => {
                        setState((s) => ({ ...s, activeDeck: deck.id }));
                        setCardIndex(0);
                        setFlipped(false);
                      }}
                      className={`text-left p-5 rounded-2xl border transition-all bg-white ${
                        isActive
                          ? 'border-indigoDeep ring-2 ring-indigoDeep/15 shadow-sm'
                          : 'border-black/5 hover:border-indigoDeep/40'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {deck.tag}
                        </span>
                        <span className="text-xs text-slate-400">{count} 个示例词</span>
                      </div>
                      <div className="font-semibold text-base">{deck.name}</div>
                      <div className="text-xs text-slate-500 mt-1">{deck.desc}</div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* PAGE 2: FLASHCARD */}
        {tab === 'flashcard' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                词书：{WORD_DECKS.find((d) => d.id === state.activeDeck)?.name} · 第{' '}
                {(cardIndex % deckWords.length) + 1} / {deckWords.length} 个
              </span>
              <span>快捷键：Space 翻转 · 1 认识 · 2 模糊 · 3 不认识</span>
            </div>

            {/* 3D Card */}
            <div
              className="perspective-1000 cursor-pointer select-none"
              onClick={() => setFlipped((f) => !f)}
            >
              <div
                className={`relative w-full min-h-[340px] transition-transform duration-500 transform-style-3d ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden rounded-3xl bg-white border border-black/5 shadow-sm p-8 flex flex-col items-center justify-center text-center gap-4">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">
                    {currentWord.pos}
                  </span>
                  <h2 className="font-serif text-5xl font-bold tracking-tight text-ink">
                    {currentWord.word}
                  </h2>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <span>{currentWord.phonetic}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWord(currentWord.word);
                      }}
                      className="p-1.5 rounded-full hover:bg-slate-100 text-indigoDeep"
                      title="朗读发音"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 mt-4">点击卡片或按空格键查看释义与例句</p>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-white border border-indigoDeep/20 shadow-sm p-7 flex flex-col justify-between overflow-y-auto">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-black/5 pb-3">
                      <div>
                        <span className="font-serif text-2xl font-bold mr-2">{currentWord.word}</span>
                        <span className="text-xs text-slate-500">{currentWord.phonetic}</span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWord(currentWord.word);
                        }}
                        className="p-2 rounded-full bg-indigo-50 text-indigoDeep"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-indigoDeep">{currentWord.meaning}</div>
                      <div className="text-xs text-slate-500 mt-1">词根：{currentWord.root}</div>
                    </div>
                    <div className="space-y-2">
                      {currentWord.examples.map((ex, i) => (
                        <div key={i} className="text-xs bg-[#FAF8F5] rounded-xl p-2.5 border border-black/5">
                          <span className="inline-block mr-1.5 px-1.5 py-0.5 rounded bg-white text-slate-600 border border-black/5">
                            {ex.scene}
                          </span>
                          <span className="text-ink font-medium">{ex.en}</span>
                          <div className="text-slate-500 mt-1">{ex.zh}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Rating Buttons */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => markWord(currentWord.id, 'known')}
                className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-emerald-50 text-sage border border-emerald-200/60 font-medium text-sm hover:bg-emerald-100 transition"
              >
                <CheckCircle2 className="w-4 h-4" /> 认识 (1)
              </button>
              <button
                onClick={() => markWord(currentWord.id, 'fuzzy')}
                className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-amber-50 text-amberWarm border border-amber-200/60 font-medium text-sm hover:bg-amber-100 transition"
              >
                <AlertCircle className="w-4 h-4" /> 模糊 (2)
              </button>
              <button
                onClick={() => markWord(currentWord.id, 'unknown')}
                className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-rose-50 text-rose-700 border border-rose-200/60 font-medium text-sm hover:bg-rose-100 transition"
              >
                <XCircle className="w-4 h-4" /> 不认识 (3)
              </button>
            </div>

            {/* AI Mnemonic */}
            <div className="rounded-2xl bg-white border border-black/5 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Sparkles className="w-4 h-4 text-indigoDeep" /> AI 助记与语境拓展
                </div>
                <button
                  onClick={generateAiMnemonic}
                  disabled={aiLoading}
                  className="text-xs px-3 py-1.5 rounded-lg bg-indigoDeep text-white hover:opacity-95 disabled:opacity-50 inline-flex items-center gap-1"
                >
                  {aiLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  {aiLoading ? '生成中…' : '生成 AI 助记'}
                </button>
              </div>
              {aiNote && (
                <div className="text-xs leading-relaxed text-slate-700 whitespace-pre-line bg-[#FAF8F5] p-3.5 rounded-xl border border-black/5">
                  {aiNote}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PAGE 3: QUIZ & WRONG BOOK */}
        {tab === 'quiz' && (
          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-4">
              <div className="rounded-3xl bg-white border border-black/5 p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-50 text-indigoDeep">
                    智能测验（优先抽取错题）
                  </span>
                  <span className="text-xs text-slate-500">
                    正确率：{quizScore.correct} / {quizScore.total}
                  </span>
                </div>
                <div>
                  <div className="font-serif text-4xl font-bold text-ink">{currentQuizWord.word}</div>
                  <div className="text-xs text-slate-500 mt-1">{currentQuizWord.phonetic}</div>
                </div>
                <div className="space-y-2.5">
                  {quizOptions.map((opt) => {
                    const isPicked = selectedOption === opt.id;
                    const isRight = opt.id === currentQuizWord.id;
                    let cls = 'bg-[#FAF8F5] border-black/5 hover:border-indigoDeep/40';
                    if (selectedOption !== null) {
                      if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-sage';
                      else if (isPicked) cls = 'bg-rose-50 border-rose-300 text-rose-700';
                    }
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption(opt)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition ${cls}`}
                      >
                        {opt.text}
                      </button>
                    );
                  })}
                </div>

                {/* Spelling mini challenge */}
                <div className="pt-3 border-t border-black/5 space-y-2">
                  <div className="text-xs text-slate-500">拼写巩固：输入上面单词的正确拼写</div>
                  <div className="flex gap-2">
                    <input
                      value={spellInput}
                      onChange={(e) => {
                        setSpellInput(e.target.value);
                        setSpellFeedback('');
                      }}
                      placeholder="在这里拼写..."
                      className="flex-1 px-3 py-2 text-sm rounded-xl border border-black/10 focus:outline-none focus:border-indigoDeep"
                    />
                    <button
                      onClick={checkSpelling}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-medium"
                    >
                      检查
                    </button>
                  </div>
                  {spellFeedback === 'correct' && (
                    <div className="text-xs text-sage">拼写完全正确！</div>
                  )}
                  {spellFeedback === 'wrong' && (
                    <div className="text-xs text-rose-600">再试试看，提示：{currentQuizWord.word.slice(0, 2)}...</div>
                  )}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      setQuizIndex((i) => i + 1);
                      setSelectedOption(null);
                      setSpellInput('');
                      setSpellFeedback('');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigoDeep text-white text-sm"
                  >
                    下一题 <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Wrong Answer Book */}
            <div className="lg:col-span-2 rounded-3xl bg-white border border-black/5 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">错题本 ({wrongWords.length})</h3>
                <RotateCcw className="w-4 h-4 text-slate-400" />
              </div>
              {wrongWords.length === 0 ? (
                <div className="text-xs text-slate-500 py-8 text-center bg-[#FAF8F5] rounded-2xl">
                  太棒了，当前没有需要重练的错题！
                </div>
              ) : (
                <div className="space-y-2.5">
                  {wrongWords.map((w) => (
                    <div
                      key={w.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5] border border-black/5"
                    >
                      <div>
                        <div className="font-serif font-semibold text-sm">{w.word}</div>
                        <div className="text-xs text-slate-500">{w.meaning}</div>
                      </div>
                      <button
                        onClick={() => markWord(w.id, 'known')}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white border border-black/10 hover:bg-emerald-50 hover:text-sage"
                      >
                        移出
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PAGE 4: STATS */}
        {tab === 'stats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: '已掌握单词', value: totalKnown, sub: `共 ${INITIAL_WORDS.length} 词` },
                { label: '待巩固错题', value: wrongWords.length, sub: '建议优先测验' },
                { label: '连续打卡', value: `${state.streak} 天`, sub: '保持节奏' },
                { label: '今日学习', value: `${todayCount} 次`, sub: `目标 ${state.dailyGoal} 次` },
              ].map((m, i) => (
                <div key={i} className="rounded-2xl bg-white border border-black/5 p-5 shadow-sm">
                  <div className="text-xs text-slate-500">{m.label}</div>
                  <div className="text-2xl font-bold mt-1 text-ink">{m.value}</div>
                  <div className="text-[11px] text-slate-400 mt-1">{m.sub}</div>
                </div>
              ))}
            </div>

            {/* 7-day bar chart */}
            <div className="rounded-3xl bg-white border border-black/5 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">近 7 天学习趋势</h3>
                <div className="flex gap-2">
                  <button
                    onClick={exportJson}
                    className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200"
                  >
                    <Download className="w-3.5 h-3.5" /> 导出 JSON
                  </button>
                  <button
                    onClick={resetDemo}
                    className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> 重置数据
                  </button>
                </div>
              </div>
              <div className="h-44 flex items-end justify-between gap-3 pt-4">
                {state.weeklyStats.map((item) => {
                  const maxVal = Math.max(...state.weeklyStats.map((d) => d.count), 10);
                  const h = Math.max(12, Math.round((item.count / maxVal) * 100));
                  return (
                    <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-[11px] text-slate-500">{item.count}</span>
                      <div className="w-full max-w-[44px] bg-indigo-100 rounded-t-xl overflow-hidden flex items-end h-28">
                        <div
                          className="w-full bg-indigoDeep rounded-t-xl transition-all duration-500"
                          style={{ height: `${h}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-slate-500">{item.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-black/5 px-2 py-2 flex justify-around z-20">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex flex-col items-center gap-0.5 text-[10px] px-3 py-1 rounded-xl ${
              tab === id ? 'text-indigoDeep font-semibold' : 'text-slate-500'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

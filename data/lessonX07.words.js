/* 六下（康軒）閱讀階梯字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者和阿嬤', '作者和老師', '賣棉花糖的老人', '蚵民'], paras: [2, 13], why: '整篇寫作者和阿嬤一起度過的早晨。' },
      { id: 'wh-shi', key: '事', options: ['阿嬤陪作者過生日', '作者去上學', '阿嬤去旅行', '大家去採茶'], paras: [13, 14], why: '最後才知道，今天是作者的生日，阿嬤滷豬腳幫她慶生。' },
      { id: 'wh-time', key: '時', options: ['雨後放晴的早晨', '下大雨的晚上', '過年夜', '中午'], paras: [1, 14], why: '下了好幾天雨，終於在一個晴朗的早晨放晴。' },
      { id: 'wh-di', key: '地', options: ['阿嬤的家和院子', '學校教室', '海邊', '夜市'], paras: [2, 12], why: '阿嬤在家裡揀菜、綁辮子，還在院子晒棉被。' },
      { id: 'wh-wu', key: '物', options: ['青菜、金戒指、辮子、棉被', '棉花糖、腳踏車', '蚵刀、排筏', '太陽能板'], paras: [2, 12], why: '文章寫到揀菜、阿嬤的戒指、綁辮子和晒棉被。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['姑姑送的戒指很漂亮，阿嬤為什麼不戴？', '金戒指已經失去光澤，阿嬤還一直戴著，表示什麼？'], why: '阿嬤寧願戴著舊舊的金戒指，因為那是阿公送的，她很珍惜和阿公的感情。' },
      qj: { think: ['讀到最後才知道是生日，你有什麼感覺？', '如果一開始就說，還會有這種感覺嗎？'], why: '作者把生日藏到最後，讀者和作者一起感到驚喜，也更能感受阿嬤默默準備的愛。' }
    },
    talkChoices: {
      k1: { good: ['我會取「阿嬤的手」，因為文章寫了好多阿嬤的手。', '我覺得題目很好，晴朗的天氣就像作者開心的心情。'], bad: ['這篇文章的題目是「一個晴朗的早晨」，一共七個字。', '我最喜歡晴朗的早晨，因為可以到外面玩球。'], why: '題目問這個題目好不好、為什麼。「一共七個字」沒有說好不好；「到外面玩球」沒有談文章。' },
      k2: { good: ['我想問：「那隻菜蟲後來怎麼了？」因為我很好奇。', '我想問：「你最喜歡阿嬤哪一道菜？」因為寫到滷豬腳。'], bad: ['我想跟這位作家說，你的文章寫得很好看。', '這位作家寫了阿嬤和菜園，還寫了很多好吃的東西。'], why: '題目要想一個問題問作家。「寫得很好看」和「寫了阿嬤和菜園」都不是問句。' }
    },
    hanzi: [
      { id: 'h-滲', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['參', 's', '']] }, char: '滲', zhuyin: 'ㄕㄣˋ', radical: '水', strokes: 14, words: ['滲出', '滲透'], say: '滲，滲透的滲', cloze: '＿透', img: 'seep.png', options: ['滲', '參', '慘', '摻'], clue: '這個字的左邊是三點水，右邊是「參」。', explain: '答案是「滲」；「參」的左邊沒有東西，「慘」的左邊是豎心旁，「摻」的左邊是提手旁。', parts: ['氵', '參'], story: '左邊是水，右邊的「參」念起來有點像這個字。水慢慢穿過縫隙流出來，就是「滲」。', sentence: '雨水滲透了屋頂，滴到地上。', build: { layout: 'lr', show: ['？', '參'], answer: '氵', options: ['氵', '忄', '扌', '口'], clue: '想一想：慢慢穿過縫隙的是什麼？左邊放這個部首。' } },
      { id: 'h-剝', combo: { layout: 'lr', parts: [['彔', 's', ''], ['刂', 'm', '刀']] }, char: '剝', zhuyin: 'ㄅㄛ', radical: '刀', strokes: 10, words: ['剝落', '剝皮'], say: '剝，剝皮的剝', cloze: '＿皮', img: 'peel-off.png', options: ['剝', '錄', '綠', '祿'], clue: '這個字的左邊是「彔」，右邊是立刀旁。', explain: '答案是「剝」；「錄」的左邊是金字旁，「綠」的左邊是糸字旁，「祿」的左邊是示字旁。', parts: ['彔', '刂'], story: '右邊是刀，左邊的「彔」念起來有點像這個字。用刀把外皮去掉，就是「剝皮」。', sentence: '媽媽幫我剝皮，切了一盤柳丁。', build: { layout: 'lr', show: ['彔', '？'], answer: '刂', options: ['刂', '金', '糸', '示'], clue: '想一想：去掉外皮要用什麼工具？右邊放這個部首。' } },
      { id: 'h-揀', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['柬', 's', '']] }, char: '揀', zhuyin: 'ㄐㄧㄢˇ', radical: '手', strokes: 12, words: ['揀菜', '挑揀'], say: '揀，挑揀的揀', cloze: '挑＿', img: 'pick-greens.png', options: ['揀', '練', '煉', '棟'], clue: '這個字的左邊是提手旁，右邊是「柬」。', explain: '答案是「揀」；「練」的左邊是糸字旁，「煉」的左邊是火字旁，「棟」的右邊是「東」。', parts: ['扌', '柬'], story: '左邊是手，右邊的「柬」念起來像這個字。用手把好的挑出來，就是「挑揀」。', sentence: '奶奶仔細挑揀新鮮的水果。', build: { layout: 'lr', show: ['？', '柬'], answer: '扌', options: ['扌', '糸', '火', '木'], clue: '想一想：挑東西要用什麼？左邊放這個部首。' } },
      { id: 'h-汰', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['太', 's', '']] }, char: '汰', zhuyin: 'ㄊㄞˋ', radical: '水', strokes: 7, words: ['淘汰', '汰舊換新'], say: '汰，淘汰的汰', cloze: '＿舊換新', img: 'discard.png', options: ['汰', '太', '泰', '態'], clue: '這個字的左邊是三點水，右邊是「太」。', explain: '答案是「汰」；「太」的左邊沒有東西，「泰」的下面是「氺」，「態」的下面是心。', parts: ['氵', '太'], story: '左邊是水，右邊的「太」念起來像這個字。用水沖洗，把壞的沖走，就是「淘汰」。', sentence: '舊冰箱壞了，家裡決定汰舊換新。', build: { layout: 'lr', show: ['？', '太'], answer: '氵', options: ['氵', '心', '亻', '扌'], clue: '想一想：用什麼把壞的沖走？左邊放這個部首。' } },
      { id: 'h-孕', combo: { layout: 'tb', parts: [['乃', 's', ''], ['子', 'm', '孩子']] }, char: '孕', zhuyin: 'ㄩㄣˋ', radical: '子', strokes: 5, words: ['孕育', '懷孕'], say: '孕，懷孕的孕', cloze: '懷＿', img: 'nurture.png', options: ['孕', '乃', '孔', '存'], clue: '這個字的上面是「乃」，下面是「子」。', explain: '答案是「孕」；「乃」的下面沒有子，「孔」的右邊是「乚」，「存」的外面是「才」的變形。', parts: ['乃', '子'], story: '上面像肚子，下面是孩子。肚子裡有小寶寶，就是「懷孕」。', sentence: '媽媽懷孕了，我快要當姊姊了。', build: { layout: 'tb', show: ['乃', '？'], answer: '子', options: ['子', '心', '口', '女'], clue: '想一想：媽媽肚裡懷著的是誰？下面放這個部首。' } },
      { id: 'h-嫩', combo: { type: '形聲字', pict: '左邊是女字旁，右邊是「敕」。像小女孩的皮膚一樣柔軟，就是這個字。' }, char: '嫩', zhuyin: 'ㄋㄣˋ', radical: '女', strokes: 14, words: ['鮮嫩', '嫩芽'], say: '嫩，嫩芽的嫩', cloze: '＿芽', img: 'tender.png', options: ['嫩', '嗽', '漱', '瀨'], clue: '這個字的左邊是女字旁，右邊是「敕」。', explain: '答案是「嫩」；「嗽」的左邊是口字旁，「漱」的左邊是三點水，「瀨」的右邊是「賴」。', parts: ['女', '敕'], story: '左邊是女，右邊念起來有點像這個字。剛長出來、軟軟的，就是「嫩」。', sentence: '春天，樹枝冒出了嫩芽。' },
      { id: 'h-妨', combo: { layout: 'lr', parts: [['女', 'm', '人'], ['方', 's', '']] }, char: '妨', zhuyin: 'ㄈㄤˊ', radical: '女', strokes: 7, words: ['妨礙', '不妨'], say: '妨，不妨的妨', cloze: '不＿', img: 'hinder.png', options: ['妨', '防', '訪', '坊'], clue: '這個字的左邊是女字旁，右邊是「方」。', explain: '答案是「妨」；「防」的左邊是耳朵旁，「訪」的左邊是言字旁，「坊」的左邊是土字旁。', parts: ['女', '方'], story: '左邊是女，右邊的「方」念起來像這個字。擋在前面，讓事情不順利，就是「妨礙」。', sentence: '這題很難，你不妨換個方法試試看。', build: { layout: 'lr', show: ['？', '方'], answer: '女', options: ['女', '阝', '言', '土'], clue: '想一想：這個字和「好」、「媽」一樣，左邊放什麼部首？' } },
      { id: 'h-羨', combo: { layout: 'tb', parts: [['𦍌', 'm', '羊、美好'], ['次', 's', '']] }, char: '羨', zhuyin: 'ㄒㄧㄢˋ', radical: '羊', strokes: 13, words: ['羨慕', '欣羨'], say: '羨，羨慕的羨', cloze: '＿慕', img: 'envy.png', options: ['羨', '美', '差', '義'], clue: '這個字的上面像「羊」，下面是「次」。', explain: '答案是「羨」；「美」的下面是大，「差」的下面是「工」，「義」的下面是「我」。', parts: ['𦍌', '次'], story: '上面像羊，代表美好的東西；下面的「次」像流口水的人。看到好東西很想要，就是「羨慕」。', sentence: '同學們都很羨慕他會畫畫。', build: { layout: 'tb', show: ['？', '次'], answer: '𦍌', options: ['𦍌', '艹', '竹', '雨'], clue: '想一想：上面像一種溫和的動物，放什麼部件？' } },
      { id: 'h-櫥', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['廚', 's', '']] }, char: '櫥', zhuyin: 'ㄔㄨˊ', radical: '木', strokes: 19, words: ['櫥櫃', '衣櫥'], say: '櫥，衣櫥的櫥', cloze: '衣＿', img: 'cabinet.png', options: ['櫥', '廚', '樹', '幟'], clue: '這個字的左邊是木字旁，右邊是「廚」。', explain: '答案是「櫥」；「廚」的左邊沒有木，「樹」的右邊是「尌」，「幟」的左邊是巾字旁。', parts: ['木', '廚'], story: '左邊是木，右邊的「廚」念起來像這個字。木頭做的、有門的櫃子，就是「櫥」。', sentence: '我把冬天的外套掛進衣櫥。', build: { layout: 'lr', show: ['？', '廚'], answer: '木', options: ['木', '巾', '金', '石'], clue: '想一想：櫃子常用什麼材料做？左邊放這個部首。' } },
      { id: 'h-嵌', combo: { layout: 'tb', parts: [['山', 'm', '山'], ['甘欠', 's', '']] }, char: '嵌', zhuyin: 'ㄑㄧㄢ', radical: '山', strokes: 12, words: ['嵌', '鑲嵌'], say: '嵌，鑲嵌的嵌', cloze: '鑲＿', img: 'stuck-ring.png', options: ['嵌', '崁', '坎', '砍'], clue: '這個字的上面是山，下面是「甘」和「欠」。', explain: '答案是「嵌」；「崁」的下面是「欠」少了甘，「坎」的左邊是土字旁，「砍」的左邊是石字旁。', parts: ['山', '甘', '欠'], story: '上面是山，下面念起來有點像這個字。像山洞一樣把東西卡進去，就是「鑲嵌」。', sentence: '這頂皇冠鑲嵌了好多寶石。', build: { layout: 'tb', show: ['？', '甘欠'], answer: '山', options: ['山', '土', '石', '艹'], clue: '想一想：像岩洞一樣把東西卡進去，上面放什麼部首？' } },
      { id: 'h-翠', combo: { layout: 'tb', parts: [['羽', 'm', '羽毛'], ['卒', 's', '']] }, char: '翠', zhuyin: 'ㄘㄨㄟˋ', radical: '羽', strokes: 14, words: ['翡翠', '青翠'], say: '翠，青翠的翠', cloze: '青＿', img: 'jade.png', options: ['翠', '碎', '醉', '萃'], clue: '這個字的上面是「羽」，下面是「卒」。', explain: '答案是「翠」；「碎」的左邊是石字旁，「醉」的左邊是酉字旁，「萃」的上面是草字頭。', parts: ['羽', '卒'], story: '上面是羽毛，下面的「卒」念起來有點像這個字。本來是一種綠色羽毛的鳥，後來指鮮綠色。', sentence: '雨後的山坡一片青翠。', build: { layout: 'tb', show: ['？', '卒'], answer: '羽', options: ['羽', '艹', '石', '雨'], clue: '想一想：本來是一種綠色鳥兒身上的東西，上面放什麼部首？' } },
      { id: 'h-跺', combo: { layout: 'lr', parts: [['𧾷', 'm', '腳'], ['朵', 's', '']] }, char: '跺', zhuyin: 'ㄉㄨㄛˋ', radical: '足', strokes: 13, words: ['跺腳', '直跺腳'], say: '跺，跺腳的跺', cloze: '＿腳', img: 'stamp.png', options: ['跺', '朵', '躲', '剁'], clue: '這個字的左邊是足字旁，右邊是「朵」。', explain: '答案是「跺」；「朵」的左邊沒有東西，「躲」的左邊是身字旁，「剁」的右邊是立刀旁。', parts: ['𧾷', '朵'], story: '左邊是腳，右邊的「朵」念起來像這個字。用腳用力踩地，就是「跺腳」。', sentence: '找不到玩具，弟弟急得直跺腳。', build: { layout: 'lr', show: ['？', '朵'], answer: '𧾷', options: ['𧾷', '身', '刂', '木'], clue: '想一想：用哪個部位踩地？左邊放這個部首。' } },
      { id: 'h-嗅', combo: { layout: 'lr', parts: [['口', 'm', '口鼻'], ['臭', 's', '']] }, char: '嗅', zhuyin: 'ㄒㄧㄡˋ', radical: '口', strokes: 13, words: ['嗅到', '嗅覺'], say: '嗅，嗅覺的嗅', cloze: '＿覺', img: 'sniff.png', options: ['嗅', '臭', '溴', '噢'], clue: '這個字的左邊是口字旁，右邊是「臭」。', explain: '答案是「嗅」；「臭」的左邊沒有東西，「溴」的左邊是三點水，「噢」的右邊是「奧」。', parts: ['口', '臭'], story: '左邊是口，右邊的「臭」念起來有點像這個字。用鼻子聞味道，就是「嗅」。', sentence: '小狗的嗅覺很靈敏。', build: { layout: 'lr', show: ['？', '臭'], answer: '口', options: ['口', '氵', '目', '木'], clue: '想一想：聞味道和臉上哪個部位有關？左邊放這個部首。' } },
      { id: 'h-舔', combo: { layout: 'lr', parts: [['舌', 'm', '舌頭'], ['忝', 's', '']] }, char: '舔', zhuyin: 'ㄊㄧㄢˇ', radical: '舌', strokes: 14, words: ['舔乾', '舔食'], say: '舔，舔食的舔', cloze: '＿食', img: 'lick-dry.png', options: ['舔', '添', '恬', '甜'], clue: '這個字的左邊是「舌」，右邊是「忝」。', explain: '答案是「舔」；「添」的左邊是三點水，「恬」的左邊是豎心旁，「甜」的右邊是「甘」。', parts: ['舌', '忝'], story: '左邊是舌頭，右邊的「忝」念起來像這個字。用舌頭碰東西，就是「舔」。', sentence: '小貓低頭舔食碗裡的牛奶。', build: { layout: 'lr', show: ['？', '忝'], answer: '舌', options: ['舌', '氵', '忄', '口'], clue: '想一想：用嘴巴裡的哪個部位？左邊放這個部首。' } },
      { id: 'h-辮', combo: { type: '形聲字', pict: '兩邊是「辛」，中間是糸。像用絲線一樣把頭髮交叉編起來，就是這個字。' }, char: '辮', zhuyin: 'ㄅㄧㄢˋ', radical: '糸', strokes: 20, words: ['辮子', '麻花辮'], say: '辮，辮子的辮', cloze: '麻花＿', img: 'braid.png', options: ['辮', '辯', '辨', '瓣'], clue: '這個字的中間是糸，兩邊是「辛」。', explain: '答案是「辮」；「辯」的中間是言，「辨」的中間是一點一撇，「瓣」的中間是瓜。', parts: ['辛', '糸', '辛'], story: '中間是絲線，兩邊的「辛」念起來有點像這個字。把頭髮像線一樣編起來，就是「辮子」。', sentence: '姊姊綁了兩條麻花辮。' }
    ],
    vocab: [
      { id: 'v-溼黏黏', cloze: true, clozeOptions: ['溼黏黏', '乾爽爽', '亮晶晶', '暖洋洋'], word: '溼黏黏', meaning: '潮潮的、會沾在手上的樣子。', example: '梅雨季，衣服總是＿＿＿的。', img: 'damp-sticky.png', options: ['溼黏黏', '櫥櫃', '嗅到', '辮子'] },
      { id: 'v-滲出', cloze: true, clozeOptions: ['滲出', '吸進', '收起', '藏好'], word: '滲出', meaning: '水從裡面一點一點冒到外面。', example: '天氣好熱，額頭＿＿了汗珠。', img: 'seep.png', options: ['滲出', '促狹', '翡翠', '妨礙'] },
      { id: 'v-剝落', cloze: true, clozeOptions: ['剝落', '黏好', '補上', '長出'], word: '剝落', meaning: '一片片脫離掉下來。', example: '老房子的油漆都＿＿了。', img: 'peel-off.png', options: ['剝落', '晒日頭', '羨慕', '跺腳'] },
      { id: 'v-揀菜', cloze: true, clozeOptions: ['揀菜', '種樹', '掃地', '寫字'], word: '揀菜', meaning: '把壞掉的葉子挑掉，留下好的。', example: '煮飯前，奶奶先坐著＿＿。', img: 'pick-greens.png', options: ['揀菜', '鮮嫩', '舔乾', '嵌'] },
      { id: 'v-淘汰', cloze: true, clozeOptions: ['淘汰', '留下', '選上', '收藏'], word: '淘汰', meaning: '把不好的去掉。', example: '比賽輸了，他們被＿＿了。', img: 'discard.png', options: ['淘汰', '孕育', '溼黏黏', '櫥櫃'] },
      { id: 'v-孕育', cloze: true, clozeOptions: ['孕育', '破壞', '毀掉', '丟棄'], word: '孕育', meaning: '慢慢培養、生長出來。', example: '大地＿＿了各種生命。', img: 'nurture.png', options: ['孕育', '剝落', '開疆闢壤', '嗅到'] },
      { id: 'v-鮮嫩', cloze: true, clozeOptions: ['鮮嫩', '乾枯', '老硬', '發黃'], word: '鮮嫩', meaning: '剛長出來、軟軟的、很新。', example: '剛摘下的青菜好＿＿。', img: 'tender.png', options: ['鮮嫩', '跺腳', '阡陌交縱', '淘汰'] },
      { id: 'v-妨礙', cloze: true, clozeOptions: ['妨礙', '幫助', '協助', '支持'], word: '妨礙', meaning: '擋住，讓事情做不好。', example: '在走廊奔跑會＿＿別人走路。', img: 'hinder.png', options: ['妨礙', '辮子', '滲出', '晒日頭'] },
      { id: 'v-羨慕', cloze: true, clozeOptions: ['羨慕', '討厭', '害怕', '生氣'], word: '羨慕', meaning: '看到別人好，希望自己也能那樣。', example: '我好＿＿哥哥會游泳。', img: 'envy.png', options: ['羨慕', '揀菜', '翡翠', '促狹'] },
      { id: 'v-櫥櫃', cloze: true, clozeOptions: ['櫥櫃', '屋頂', '馬路', '花園'], word: '櫥櫃', meaning: '有門、可以收東西的家具。', example: '碗盤都收在廚房的＿＿裡。', img: 'cabinet.png', options: ['櫥櫃', '孕育', '舔乾', '剝落'] },
      { id: 'v-嵌', cloze: true, clozeOptions: ['嵌', '飛', '跑', '笑'], word: '嵌', meaning: '深深卡在裡面。', example: '一顆小石子＿在鞋底的紋路裡。', img: 'stuck-ring.png', options: ['嵌', '鮮嫩', '溼黏黏', '羨慕'] },
      { id: 'v-翡翠', cloze: true, clozeOptions: ['翡翠', '石頭', '木頭', '塑膠'], word: '翡翠', meaning: '一種綠色的美麗玉石。', example: '奶奶戴著一只綠色的＿＿手鐲。', img: 'jade.png', options: ['翡翠', '妨礙', '開疆闢壤', '揀菜'] },
      { id: 'v-跺腳', cloze: true, clozeOptions: ['跺腳', '微笑', '鼓掌', '點頭'], word: '跺腳', meaning: '用力踩地，常常因為著急或生氣。', example: '公車開走了，他急得＿＿。', img: 'stamp.png', options: ['跺腳', '淘汰', '櫥櫃', '阡陌交縱'] },
      { id: 'v-促狹', cloze: true, clozeOptions: ['促狹', '嚴肅', '生氣', '難過'], word: '促狹', meaning: '愛捉弄人、開玩笑。', example: '哥哥＿＿的把我的拖鞋藏起來。', img: 'tease.png', options: ['促狹', '嗅到', '剝落', '孕育'] },
      { id: 'v-嗅到', cloze: true, clozeOptions: ['嗅到', '看到', '摸到', '聽到'], word: '嗅到', meaning: '用鼻子聞出味道。', example: '小狗＿＿了骨頭的香味。', img: 'sniff.png', options: ['嗅到', '辮子', '妨礙', '溼黏黏'] },
      { id: 'v-舔乾', cloze: true, clozeOptions: ['舔乾', '弄溼', '倒滿', '灑出'], word: '舔乾', meaning: '用舌頭把溼的地方弄到不溼。', example: '小貓把碗裡的牛奶＿＿了。', img: 'lick-dry.png', options: ['舔乾', '羨慕', '晒日頭', '翡翠'] },
      { id: 'v-辮子', cloze: true, clozeOptions: ['辮子', '帽子', '鞋子', '扣子'], word: '辮子', meaning: '頭髮編成的長條。', example: '妹妹綁了兩條長長的＿＿。', img: 'braid.png', options: ['辮子', '跺腳', '淘汰', '鮮嫩'] },
      { id: 'v-開疆闢壤', cloze: true, clozeOptions: ['開疆闢壤', '原地不動', '毀壞田地', '荒廢土地'], word: '開疆闢壤', meaning: '把荒地整理成新的田地。', example: '早期的移民辛苦的＿＿＿＿。', img: 'new-land.png', options: ['開疆闢壤', '揀菜', '滲出', '嗅到'] },
      { id: 'v-阡陌交縱', cloze: true, clozeOptions: ['阡陌交縱', '一條直路', '寸步難行', '空無一物'], word: '阡陌交縱', meaning: '田間小路橫直錯落、四通八達。', example: '從山上看下去，田野＿＿＿＿。', img: 'field-paths.png', options: ['阡陌交縱', '櫥櫃', '促狹', '舔乾'] },
      { id: 'v-晒日頭', cloze: true, clozeOptions: ['晒日頭', '淋雨', '泡水', '吹冷風'], word: '晒日頭', meaning: '讓太陽光照一照。', example: '天晴了，阿公把稻穀拿出來＿＿＿。', img: 'sun-quilt.png', options: ['晒日頭', '孕育', '翡翠', '跺腳'] }
    ],
    charwords: [
      { id: 'cw-滲', char: '滲', img: 'cw-leaky-roof.png', charMeaning: '慢慢透過去。', word: '滲透', meaning: '水慢慢穿過東西。', example: '雨水＿＿了屋頂，滴到地上。', options: ['滲透', '剝皮', '挑揀', '懷孕'] },
      { id: 'cw-剝', char: '剝', img: 'cw-orange-peel.png', charMeaning: '去掉外皮。', word: '剝皮', meaning: '把外面的皮去掉。', example: '媽媽幫我＿＿，切了一盤柳丁。', options: ['剝皮', '不妨', '嫩芽', '衣櫥'] },
      { id: 'cw-揀', char: '揀', img: 'cw-fruit-pick.png', charMeaning: '挑選。', word: '挑揀', meaning: '仔細挑選。', example: '奶奶仔細＿＿新鮮的水果。', options: ['挑揀', '鑲嵌', '嗅覺', '青翠'] },
      { id: 'cw-汰', char: '汰', img: 'cw-new-fridge.png', charMeaning: '去掉。', word: '汰舊換新', meaning: '把舊的換成新的。', example: '舊冰箱壞了，家裡決定＿＿＿＿。', options: ['汰舊換新', '麻花辮', '直跺腳', '欣羨'] },
      { id: 'cw-孕', char: '孕', img: 'cw-big-sister.png', charMeaning: '肚子裡有寶寶。', word: '懷孕', meaning: '肚子裡有小寶寶。', example: '媽媽＿＿了，我快要當姊姊了。', options: ['懷孕', '舔食', '滲透', '挑揀'] },
      { id: 'cw-嫩', char: '嫩', img: 'cw-new-bud.png', charMeaning: '剛長出來、柔軟。', word: '嫩芽', meaning: '剛長出來的小芽。', example: '春天，樹枝冒出了＿＿。', options: ['嫩芽', '剝皮', '衣櫥', '鑲嵌'] },
      { id: 'cw-妨', char: '妨', img: 'cw-try-again.png', charMeaning: '阻礙。', word: '不妨', meaning: '可以試試看，沒有關係。', example: '這題很難，你＿＿換個方法試試看。', options: ['不妨', '嗅覺', '懷孕', '汰舊換新'] },
      { id: 'cw-羨', char: '羨', img: 'cw-admire-art.png', charMeaning: '很想要、很喜歡。', word: '欣羨', meaning: '喜歡又羨慕。', example: '她的作品讓大家十分＿＿。', options: ['欣羨', '青翠', '滲透', '舔食'] },
      { id: 'cw-櫥', char: '櫥', img: 'cw-wardrobe.png', charMeaning: '放東西的櫃子。', word: '衣櫥', meaning: '放衣服的櫃子。', example: '我把冬天的外套掛進＿＿。', options: ['衣櫥', '嫩芽', '挑揀', '直跺腳'] },
      { id: 'cw-嵌', char: '嵌', img: 'cw-crown.png', charMeaning: '卡進去。', word: '鑲嵌', meaning: '把東西卡進另一樣東西裡。', example: '這頂皇冠＿＿了好多寶石。', options: ['鑲嵌', '不妨', '剝皮', '麻花辮'] },
      { id: 'cw-翠', char: '翠', img: 'cw-green-hill.png', charMeaning: '鮮綠色。', word: '青翠', meaning: '又綠又鮮亮。', example: '雨後的山坡一片＿＿。', options: ['青翠', '懷孕', '衣櫥', '嗅覺'] },
      { id: 'cw-跺', char: '跺', img: 'cw-lost-toy.png', charMeaning: '用腳踩地。', word: '直跺腳', meaning: '著急得一直踩地。', example: '找不到玩具，弟弟急得＿＿＿。', options: ['直跺腳', '欣羨', '滲透', '嫩芽'] },
      { id: 'cw-嗅', char: '嗅', img: 'cw-dog-nose.png', charMeaning: '用鼻子聞。', word: '嗅覺', meaning: '聞味道的能力。', example: '小狗的＿＿很靈敏。', options: ['嗅覺', '鑲嵌', '汰舊換新', '剝皮'] },
      { id: 'cw-舔', char: '舔', img: 'cw-cat-milk.png', charMeaning: '用舌頭碰。', word: '舔食', meaning: '用舌頭舔著吃。', example: '小貓低頭＿＿碗裡的牛奶。', options: ['舔食', '青翠', '不妨', '挑揀'] },
      { id: 'cw-辮', char: '辮', img: 'cw-twin-braids.png', charMeaning: '編起來的頭髮。', word: '麻花辮', meaning: '像麻花一樣交叉編起來的辮子。', example: '姊姊綁了兩條＿＿＿。', options: ['麻花辮', '嗅覺', '懷孕', '衣櫥'] }
    ],
    idioms: [
      { id: 'i-優勝劣汰', situationImg: 'id-race-final.png',
        anim: { bg: 'park', a: { a: ['🏃', 20, 62, 12], b: ['🏃‍♀️', 20, 75, 12], flag: ['🏁', 85, 55, 12] },
          s: [['賽跑比賽開始了。', [['in', 'a'], ['in', 'b'], ['pop', 'flag']]],
            ['跑得快的選手衝在前面。', [['mv', 'a', 80, 62], ['mv', 'b', 50, 75]]],
            ['只有前幾名能進入決賽。', [['jump', 'a'], ['shake', 'b']]]] },
        idiom: '優勝劣汰', char: '汰', meaning: '好的留下來，差的被去掉。', example: '比賽是優勝劣汰，只有最努力的人能留到最後。', situation: '賽跑時，跑得快的選手衝在前面，只有前幾名能進入決賽。',
        fill: { options: ['市場上＿＿＿＿，品質差的商品很快就賣不出去。', '這場遊戲人人都有獎，不分好壞，不是＿＿＿＿。'], clue: '提示：哪一句是說好的留下、差的被去掉？', explain: '第一句用得對：差的商品賣不出去。第二句人人有獎，正好相反。' } },
      { id: 'i-抽絲剝繭', situationImg: 'id-detective.png',
        anim: {
          fix: { a: { cake: ['🍰', 70, 70, 11], dog: ['🐶', 72, 68, 13] }, s: { 1: [['out', 'cake'], ['wig', 'kid']], 3: [['in', 'dog'], ['jump', 'kid']] } },
          bg: 'room', a: { kid: ['🕵️', 35, 60, 14], glass: ['🔍', 55, 45, 11], idea: ['💡', 35, 35, 11] },
          s: [['家裡的蛋糕不見了。', [['in', 'kid']]],
            ['小偵探拿著放大鏡，一個一個找線索。', [['pop', 'glass'], ['mv', 'glass', 75, 60]]],
            ['他慢慢想通了：原來是小狗偷吃的！', [['pop', 'idea'], ['jump', 'kid']]]] },
        idiom: '抽絲剝繭', char: '剝', meaning: '像從蠶繭抽出絲一樣，一層一層仔細分析，找出真相。', example: '警察抽絲剝繭，終於找到了小偷。', situation: '蛋糕不見了，小偵探一個一個找線索，終於想通是小狗偷吃的。',
        fill: { options: ['老師＿＿＿＿，幫我們找出題目錯在哪裡。', '他看都沒看就亂猜答案，一點也沒有＿＿＿＿。'], clue: '提示：哪一句是說一步一步仔細找出答案？', explain: '第一句用得對：老師仔細分析。第二句亂猜，正好相反。' } },
      { id: 'i-細皮嫩肉', situationImg: 'id-baby-skin.png',
        anim: { bg: 'home', a: { baby: ['👶', 45, 60, 15], mom: ['👩', 70, 58, 14], heart: ['💗', 55, 38, 10] },
          s: [['家裡來了一個小寶寶。', [['in', 'baby']]],
            ['媽媽輕輕摸著寶寶的臉。', [['in', 'mom'], ['pop', 'heart']]],
            ['寶寶的皮膚又白又軟。', [['wig', 'baby']]]] },
        idiom: '細皮嫩肉', char: '嫩', meaning: '皮膚又細又嫩，常用來形容小孩或沒做過粗活的人。', example: '弟弟細皮嫩肉的，被蚊子一咬就紅了一大塊。', situation: '家裡來了小寶寶，媽媽輕輕摸著，寶寶的皮膚又白又軟。',
        fill: { options: ['小嬰兒＿＿＿＿，摸起來好柔軟。', '爺爺的手做了一輩子農事，又粗又硬，一點也不＿＿＿＿。'], clue: '提示：哪一句是說皮膚又細又嫩？', explain: '第一句用得對：嬰兒的皮膚很柔軟。第二句爺爺的手又粗又硬，正好相反。' } },
      { id: 'i-臨淵羨魚', situationImg: 'id-want-fish.png',
        anim: {
          fix: { bg: 'sea', at: { kid: [26, 60], fish: [70, 74], net: [40, 60] }, s: { 1: [['in', 'kid'], ['in', 'fish'], ['mv', 'fish', [82, 74, 1200]]], 2: [['bob', 'kid'], ['wig', 'fish']], 3: [['in', 'net'], ['mv', 'net', [60, 70, 1200]], ['jump', 'kid']] }, a: { kid: ['🧒', 26, 60, 14], fish: ['🐟', 70, 74, 12], net: ['🥅', 42, 62, 11] } },
          bg: 'park', a: { kid: ['🧒', 30, 60, 14], fish: ['🐟', 65, 72, 11], net: ['🥅', 30, 40, 10] },
          s: [['男孩站在池塘邊，看著游來游去的魚。', [['in', 'kid'], ['pop', 'fish'], ['mv', 'fish', 80, 72]]],
            ['他好想要魚，可是只是一直看。', [['wig', 'kid']]],
            ['後來他回家拿網子，自己動手去撈。', [['pop', 'net'], ['jump', 'kid']]]] },
        idiom: '臨淵羨魚', char: '羨', meaning: '站在水邊羨慕別人有魚，比喻只想要，卻不動手去做。', example: '與其臨淵羨魚，不如回家結網，自己努力。', situation: '男孩在池塘邊一直看著魚，很想要卻只會看，後來才回家拿網子自己撈。',
        fill: { options: ['你一直說羨慕他會彈琴，卻從不練習，只是＿＿＿＿。', '她想學游泳，就馬上報名天天練習，不是＿＿＿＿。'], clue: '提示：哪一句是說只會羨慕、不去做？', explain: '第一句用得對：只羨慕不練習。第二句她馬上去練，正好相反。' } },
      { id: 'i-青翠欲滴', situationImg: 'id-green-leaves.png',
        anim: {
          fix: { at: { leaf: [45, 72], drop: [57, 80] } },
          bg: 'farm', a: { leaf: ['🌿', 45, 55, 16], drop: ['💧', 55, 70, 10], sun: ['☀️', 80, 22, 12] },
          s: [['下過雨的菜園裡，太陽出來了。', [['pop', 'sun']]],
            ['青菜的葉子又綠又亮。', [['in', 'leaf'], ['wig', 'leaf']]],
            ['好像綠色要滴下來一樣。', [['pop', 'drop']]]] },
        idiom: '青翠欲滴', char: '翠', meaning: '綠得好像要滴下來，形容植物非常鮮綠。', example: '雨後的竹林青翠欲滴，好美。', situation: '雨後太陽出來，菜園裡的青菜又綠又亮，好像要滴下來。',
        fill: { options: ['春天的稻田＿＿＿＿，一片好風光。', '冬天的樹葉都枯黃掉光了，一點也不＿＿＿＿。'], clue: '提示：哪一句是說植物非常鮮綠？', explain: '第一句用得對：春天的稻田很綠。第二句樹葉枯黃，正好相反。' } },
      { id: 'i-抓小辮子', situationImg: 'id-catch-mistake.png',
        anim: {
          fix: { at: { paper: [44, 62] } },
          bg: 'school', a: { a: ['🧒', 30, 62, 12], b: ['👧', 70, 62, 12], paper: ['📝', 30, 45, 10], eye: ['👀', 70, 42, 10] },
          s: [['小明寫作業時寫錯了一個字。', [['in', 'a'], ['pop', 'paper']]],
            ['旁邊的同學一直盯著，就等他出錯。', [['in', 'b'], ['pop', 'eye']]],
            ['一發現錯字，她馬上大聲說出來。', [['jump', 'b'], ['shake', 'a']]]] },
        idiom: '抓小辮子', char: '辮', meaning: '抓住別人的小錯誤或缺點不放。', example: '大家要互相幫忙，不要老是抓小辮子。', situation: '小明寫錯一個字，旁邊的同學一直盯著，一發現就馬上大聲說出來。',
        fill: { options: ['他最喜歡＿＿＿＿，別人說錯一個字就笑半天。', '她看到同學寫錯，會溫柔的提醒，從不＿＿＿＿。'], clue: '提示：哪一句是說抓住別人的小錯不放？', explain: '第一句用得對：別人一說錯就笑。第二句溫柔提醒，正好相反。' } }
    ],
    fix: [
      { id: 'fx-滲', char: '滲', wrong: '摻', sentence: '牆角有水滲進來了。', options: ['滲', '摻', '參'], clue: '這裡是說水慢慢透過來，想一想，哪一個字的左邊是三點水？', explain: '要改成「滲」。水慢慢透過來是「滲」；「摻」是摻雜的摻。' },
      { id: 'fx-剝', char: '剝', wrong: '錄', sentence: '我們一起剝花生。', options: ['剝', '錄', '綠'], clue: '這裡是說去掉外殼，想一想，哪一個字的右邊是立刀旁？', explain: '要改成「剝」。去掉外殼是「剝」；「錄」是錄音的錄。' },
      { id: 'fx-揀', char: '揀', wrong: '練', sentence: '請把壞掉的豆子揀出來。', options: ['揀', '練', '煉'], clue: '這裡是說用手挑出來，想一想，哪一個字的左邊是提手旁？', explain: '要改成「揀」。用手挑出來是「揀」；「練」是練習的練。' },
      { id: 'fx-汰', char: '汰', wrong: '太', sentence: '這種老舊的手機已經被市場淘汰。', options: ['汰', '太', '泰'], clue: '這裡是說被去掉，想一想，哪一個字的左邊是三點水？', explain: '要改成「汰」。被去掉是「淘汰」；「太」是太陽的太。' },
      { id: 'fx-孕', char: '孕', wrong: '乃', sentence: '這片土地孕養了許多生命。', options: ['孕', '乃', '孔'], clue: '這裡是說培養生命，想一想，哪一個字的下面是「子」？', explain: '要改成「孕」。培養生命是「孕」；「乃」是古文的「是」。' },
      { id: 'fx-嫩', char: '嫩', wrong: '漱', sentence: '這塊牛排煎得好軟嫩。', options: ['嫩', '漱', '嗽'], clue: '這裡是說柔軟，想一想，哪一個字的左邊是女字旁？', explain: '要改成「嫩」。又軟又好咬是「軟嫩」；「漱」是漱口的漱。' },
      { id: 'fx-妨', char: '妨', wrong: '防', sentence: '說出來也無妨，大家不會笑你。', options: ['妨', '防', '坊'], clue: '這裡是說沒有關係，想一想，哪一個字的左邊是女字旁？', explain: '要改成「妨」。沒有關係是「無妨」；「防」是預防的防。' },
      { id: 'fx-羨', char: '羨', wrong: '美', sentence: '他的好成績令人稱羨。', options: ['羨', '美', '差'], clue: '這裡是說讓人很想要，想一想，哪一個字的下面是「次」？', explain: '要改成「羨」。讓人羨慕是「稱羨」；「美」是美麗的美。' },
      { id: 'fx-櫥', char: '櫥', wrong: '廚', sentence: '百貨公司的櫥窗好漂亮。', options: ['櫥', '廚', '樹'], clue: '這裡是說展示商品的玻璃窗，想一想，哪一個字的左邊是木字旁？', explain: '要改成「櫥」。展示商品的窗是「櫥窗」；「廚」是廚房的廚。' },
      { id: 'fx-嵌', char: '嵌', wrong: '砍', sentence: '牆上嵌著一面小鏡子。', options: ['嵌', '砍', '坎'], clue: '這裡是說卡在裡面，想一想，哪一個字的上面是山？', explain: '要改成「嵌」。卡在裡面是「嵌」；「砍」是砍樹的砍。' },
      { id: 'fx-翠', char: '翠', wrong: '碎', sentence: '翠鳥一下子就叼起一條小魚。', options: ['翠', '碎', '醉'], clue: '這裡是說一種綠色的鳥，想一想，哪一個字的上面是「羽」？', explain: '要改成「翠」。綠色羽毛的鳥是「翠鳥」；「碎」是破碎的碎。' },
      { id: 'fx-跺', char: '跺', wrong: '躲', sentence: '他生氣的在地上跺了一下。', options: ['跺', '躲', '朵'], clue: '這裡是說用腳踩地，想一想，哪一個字的左邊是足字旁？', explain: '要改成「跺」。用腳踩地是「跺」；「躲」是躲藏的躲。' },
      { id: 'fx-嗅', char: '嗅', wrong: '臭', sentence: '小熊抬起鼻子嗅了一下。', options: ['嗅', '臭', '噢'], clue: '這裡是說用鼻子聞，想一想，哪一個字的左邊是口字旁？', explain: '要改成「嗅」。用鼻子聞是「嗅」；「臭」是臭味的臭。' },
      { id: 'fx-舔', char: '舔', wrong: '添', sentence: '冰淇淋快融化了，趕快舔一口。', options: ['舔', '添', '甜'], clue: '這裡是說用舌頭碰，想一想，哪一個字的左邊是「舌」？', explain: '要改成「舔」。用舌頭碰是「舔」；「添」是增添的添。' },
      { id: 'fx-辮', char: '辮', wrong: '辯', sentence: '媽媽幫我綁了一條長髮辮。', options: ['辮', '辯', '辨'], clue: '這裡是說編起來的頭髮，想一想，哪一個字的中間是糸？', explain: '要改成「辮」。編起來的頭髮是「髮辮」；「辯」是辯論的辯。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿落」是一片片脫離掉下來。', sentence: '牆上的磁磚＿落了。', frame: '＿落', options: ['剝', '錄'], answer: '剝', clue: '提示：這個字的右邊是立刀旁。', explain: '答案是「剝」；「錄」是錄音的錄，左邊是金字旁。' },
      { id: 's2', meaning: '「＿音」是把聲音記下來。', sentence: '老師幫我們＿音，放給大家聽。', frame: '＿音', options: ['錄', '剝'], answer: '錄', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「錄」；「剝」是剝皮的剝，右邊是立刀旁。' },
      { id: 's3', meaning: '「＿礙」是擋住，讓事情做不好。', sentence: '大聲說話會＿礙別人讀書。', frame: '＿礙', options: ['妨', '防'], answer: '妨', clue: '提示：這個字的左邊是女字旁。', explain: '答案是「妨」；「防」是預防的防，左邊是耳朵旁。' },
      { id: 's4', meaning: '「預＿」是事先做準備，不讓壞事發生。', sentence: '勤洗手可以預＿感冒。', frame: '預＿', options: ['防', '妨'], answer: '防', clue: '提示：這個字的左邊是耳朵旁。', explain: '答案是「防」；「妨」是妨礙的妨，左邊是女字旁。' },
      { id: 's5', meaning: '「＿窗」是商店展示商品的玻璃窗。', sentence: '玩具店的＿窗裡擺滿了機器人。', frame: '＿窗', options: ['櫥', '廚'], answer: '櫥', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「櫥」；「廚」是廚房的廚，左邊沒有木。' },
      { id: 's6', meaning: '「＿房」是煮飯做菜的地方。', sentence: '媽媽在＿房煮晚餐。', frame: '＿房', options: ['廚', '櫥'], answer: '廚', clue: '提示：這個字的左邊沒有木字旁。', explain: '答案是「廚」；「櫥」是櫥櫃的櫥，左邊是木字旁。' },
      { id: 's7', meaning: '「＿腳」是用力踩地。', sentence: '他急得直＿腳。', frame: '＿腳', options: ['跺', '躲'], answer: '跺', clue: '提示：這個字的左邊是足字旁。', explain: '答案是「跺」；「躲」是躲藏的躲，左邊是身字旁。' },
      { id: 's8', meaning: '「＿藏」是藏起來不讓人找到。', sentence: '小貓＿藏在沙發底下。', frame: '＿藏', options: ['躲', '跺'], answer: '躲', clue: '提示：這個字的左邊是身字旁。', explain: '答案是「躲」；「跺」是跺腳的跺，左邊是足字旁。' },
      { id: 's9', meaning: '「＿覺」是聞味道的能力。', sentence: '狗的＿覺比人還要好。', frame: '＿覺', options: ['嗅', '臭'], answer: '嗅', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「嗅」；「臭」是臭味的臭，左邊沒有口。' },
      { id: 's10', meaning: '「＿味」是難聞的味道。', sentence: '垃圾桶發出＿味。', frame: '＿味', options: ['臭', '嗅'], answer: '臭', clue: '提示：這個字的左邊沒有口字旁。', explain: '答案是「臭」；「嗅」是嗅覺的嗅，左邊是口字旁。' },
      { id: 's11', meaning: '「麻花＿」是交叉編起來的長髮。', sentence: '她頭上綁著麻花＿。', frame: '麻花＿', options: ['辮', '辯'], answer: '辮', clue: '提示：這個字的中間是糸。', explain: '答案是「辮」；「辯」是辯論的辯，中間是言。' },
      { id: 's12', meaning: '「＿論」是各自說出理由，比誰有道理。', sentence: '兩隊在臺上＿論。', frame: '＿論', options: ['辯', '辮'], answer: '辯', clue: '提示：這個字的中間是言。', explain: '答案是「辯」；「辮」是辮子的辮，中間是糸。' }
    ],
    listen: [
      { id: 'l1', text: '水從裡面一點一點冒到外面。', answer: 0, options: [{ text: '滲出', img: 'seep.png' }, { text: '剝落', img: 'peel-off.png' }, { text: '舔乾', img: 'lick-dry.png' }, { text: '嗅到', img: 'sniff.png' }] },
      { id: 'l2', text: '把不好的去掉。', answer: 0, options: [{ text: '淘汰', img: 'discard.png' }, { text: '孕育', img: 'nurture.png' }, { text: '揀菜', img: 'pick-greens.png' }, { text: '羨慕', img: 'envy.png' }] },
      { id: 'l3', text: '擋住，讓事情做不好。', answer: 0, options: [{ text: '妨礙', img: 'hinder.png' }, { text: '促狹', img: 'tease.png' }, { text: '跺腳', img: 'stamp.png' }, { text: '鮮嫩', img: 'tender.png' }] },
      { id: 'l4', text: '看到別人好，希望自己也能那樣。', answer: 0, options: [{ text: '羨慕', img: 'envy.png' }, { text: '妨礙', img: 'hinder.png' }, { text: '淘汰', img: 'discard.png' }, { text: '嵌', img: 'stuck-ring.png' }] },
      { id: 'l5', text: '一種綠色的美麗玉石。', answer: 0, options: [{ text: '翡翠', img: 'jade.png' }, { text: '櫥櫃', img: 'cabinet.png' }, { text: '辮子', img: 'braid.png' }, { text: '溼黏黏', img: 'damp-sticky.png' }] },
      { id: 'l6', text: '愛捉弄人、開玩笑。', answer: 0, options: [{ text: '促狹', img: 'tease.png' }, { text: '羨慕', img: 'envy.png' }, { text: '晒日頭', img: 'sun-quilt.png' }, { text: '孕育', img: 'nurture.png' }] },
      { id: 'l7', text: '用鼻子聞出味道。', answer: 0, options: [{ text: '嗅到', img: 'sniff.png' }, { text: '舔乾', img: 'lick-dry.png' }, { text: '滲出', img: 'seep.png' }, { text: '跺腳', img: 'stamp.png' }] },
      { id: 'l8', text: '頭髮編成的長條。', answer: 0, options: [{ text: '辮子', img: 'braid.png' }, { text: '翡翠', img: 'jade.png' }, { text: '阡陌交縱', img: 'field-paths.png' }, { text: '櫥櫃', img: 'cabinet.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＢＢ的東西（課文的「溼黏黏的雨」） */
      intro: { example: '溼黏黏的雨', img: 'ph-sticky-rain.png',
        parts: [{ text: '溼黏黏', role: '樣子' }, { text: '的雨', role: '東西' }],
        explain: '用「ＡＢＢ」的詞說出東西的樣子，讓人好像摸到、看到了。' },
      pick: [
        { id: 'ph1', img: 'ph-sticky-rain.png', before: '窗外下著', join: '', noun: '的雨', ask: '雨是什麼樣子', look: '再看看圖片，下了好幾天雨，牆壁都在冒水珠。', options: ['溼黏黏', '亮晶晶', '胖嘟嘟', '香噴噴'], clue: '提示：好幾天的雨讓到處都潮潮的。', explain: '答案是「溼黏黏」，是「溼黏黏的雨」。' },
        { id: 'ph2', img: 'ph-green-worm.png', before: '菜葉上有一尾', join: '', noun: '的菜蟲', ask: '菜蟲是什麼樣子', look: '再看看圖片，一隻又胖又綠的蟲在菜葉上。', options: ['肥綠綠', '冷冰冰', '亮晶晶', '香噴噴'], clue: '提示：蟲又胖又綠。', explain: '答案是「肥綠綠」，是「肥綠綠的菜蟲」。' },
        { id: 'ph3', img: 'ph-braised-pork.png', before: '鍋裡是', join: '', noun: '的滷豬腳', ask: '滷豬腳是什麼樣子', look: '再看看圖片，鍋子冒著熱氣，香味飄出來。', options: ['香噴噴', '溼黏黏', '冷冰冰', '毛茸茸'], clue: '提示：香味飄出來了。', explain: '答案是「香噴噴」，是「香噴噴的滷豬腳」。' },
        { id: 'ph4', img: 'ph-cold-juice.png', before: '冰箱裡是', join: '', noun: '的果汁', ask: '果汁是什麼樣子', look: '再看看圖片，杯子外面結了水珠，還放著冰塊。', options: ['冷冰冰', '熱騰騰', '胖嘟嘟', '香噴噴'], clue: '提示：裡面放著冰塊。', explain: '答案是「冷冰冰」，是「冷冰冰的果汁」。' },
        { id: 'ph5', img: 'ph-chubby-baby.png', before: '小嬰兒有', join: '', noun: '的臉頰', ask: '臉頰是什麼樣子', look: '再看看圖片，寶寶的臉圓圓鼓鼓的。', options: ['胖嘟嘟', '冷冰冰', '溼黏黏', '亮晶晶'], clue: '提示：臉圓圓鼓鼓的。', explain: '答案是「胖嘟嘟」，是「胖嘟嘟的臉頰」。' },
        { id: 'ph6', img: 'ph-starry-sky.png', before: '天上有', join: '', noun: '的星星', ask: '星星是什麼樣子', look: '再看看圖片，夜空中的星星閃閃發光。', options: ['亮晶晶', '胖嘟嘟', '溼黏黏', '冷冰冰'], clue: '提示：星星閃閃發光。', explain: '答案是「亮晶晶」，是「亮晶晶的星星」。' }
      ],
      say: [],
      /* 第二個短語：Ａ著Ａ著（課文的「採著採著」） */
      phrase2: {
        intro: { example: '採著採著', img: 'pq-pick-tea.png',
          parts: [{ text: '採著', role: '一直做' }, { text: '採著', role: '再做' }],
          explain: '用「Ａ著Ａ著」表示一直做一件事，做著做著，就發生了別的事。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-pick-tea.png', before: '阿嬤', join: '', noun: '，手就撐大了', ask: '阿嬤一直做什麼', look: '再看看圖片，阿嬤在茶園裡一直摘茶葉。', options: ['採著採著', '跑著跑著', '唱著唱著', '看著看著'], clue: '提示：她一直在摘茶葉。', explain: '答案是「採著採著」，完整的句子是「阿嬤採著採著，手就撐大了」。' },
          { id: 'p2-pq2', img: 'pq-walk-park.png', before: '我們', join: '', noun: '，就到了公園', ask: '我們一直做什麼', look: '再看看圖片，一家人沿著小路一直走。', options: ['走著走著', '哭著哭著', '吃著吃著', '寫著寫著'], clue: '提示：一家人一直在走路。', explain: '答案是「走著走著」，完整的句子是「我們走著走著，就到了公園」。' },
          { id: 'p2-pq3', img: 'pq-read-sleep.png', before: '弟弟', join: '', noun: '，就睡著了', ask: '弟弟一直做什麼', look: '再看看圖片，弟弟抱著故事書，眼睛快閉上了。', options: ['看著看著', '走著走著', '跳著跳著', '採著採著'], clue: '提示：弟弟手上拿著書。', explain: '答案是「看著看著」，完整的句子是「弟弟看著看著，就睡著了」。' },
          { id: 'p2-pq4', img: 'pq-sing-laugh.png', before: '大家', join: '', noun: '，就笑了起來', ask: '大家一直做什麼', look: '再看看圖片，大家圍成一圈，張大嘴巴，旁邊有音符。', options: ['唱著唱著', '走著走著', '寫著寫著', '採著採著'], clue: '提示：旁邊飄著音符。', explain: '答案是「唱著唱著」，完整的句子是「大家唱著唱著，就笑了起來」。' },
          { id: 'p2-pq5', img: 'pq-cry-smile.png', before: '妹妹', join: '', noun: '，又笑了', ask: '妹妹一直做什麼', look: '再看看圖片，妹妹臉上還掛著眼淚，嘴角卻笑了。', options: ['哭著哭著', '唱著唱著', '走著走著', '看著看著'], clue: '提示：臉上還有眼淚。', explain: '答案是「哭著哭著」，完整的句子是「妹妹哭著哭著，又笑了」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-pick-tea.png', parts: ['採著', '採著'] },
          { id: 'pq2', img: 'pq-walk-park.png', parts: ['走著', '走著'] },
          { id: 'pq3', img: 'pq-read-sleep.png', parts: ['看著', '看著'] },
          { id: 'pq4', img: 'pq-sing-laugh.png', parts: ['唱著', '唱著'] },
          { id: 'pq5', img: 'pq-cry-smile.png', parts: ['哭著', '哭著'] }
        ]
      },
      words: [
        { word: '促狹', meaning: '愛捉弄人、開玩笑。', img: 'tease.png' },
        { word: '開疆闢壤', meaning: '把荒地整理成新的田地。', img: 'new-land.png' }
      ],
      choose: [
        { id: 'pw1', word: '促狹', options: ['哥哥促狹的在我背後貼了一張小紙條。', '他促狹的認真寫功課。'], clue: '提示：想一想，「促狹」是不是愛捉弄人？', explain: '第一句用得對：哥哥在捉弄我。認真寫功課不是捉弄人。' },
        { id: 'pw2', word: '開疆闢壤', options: ['祖先們開疆闢壤，把荒地變成良田。', '我開疆闢壤的吃完一碗飯。'], clue: '提示：想一想，「開疆闢壤」是不是開墾新的土地？', explain: '第一句用得對：把荒地開成田。吃飯說不通。' }
      ],
      make: [
        { id: 'pm1', word: '促狹', clue: '提示：想想看，誰喜歡捉弄人？', model: '爸爸促狹的把我的布偶藏在冰箱裡。' },
        { id: 'pm2', word: '開疆闢壤', clue: '提示：想想看，以前的人怎麼開墾土地？', model: '早期的農夫開疆闢壤，才有今天的稻田。' }
      ]
    },
    pattern: [
      { key: 'zhisuoyi', id: 'zs', title: '……之所以……，是因為……', img: 'zhisuoyi.png',
        meaning: '先說出一個結果，再用「是因為」說出原因。',
        examples: ['阿嬤的手之所以這麼大，是因為從小就幫忙採茶。'],
        match: [
          { id: 'pt-zs-m1', img: 'pt-wet-floor.png', front: '地板之所以溼溼的，', options: ['是因為剛剛拖過地。', '是因為它是地板。', '是因為地板很溼。'], clue: '提示：地板為什麼溼？', explain: '答案是「是因為剛剛拖過地」：說出原因。' },
          { id: 'pt-zs-m2', img: 'pt-sleepy-class.png', front: '弟弟之所以一直打哈欠，', options: ['是因為昨晚太晚睡。', '是因為打了哈欠。', '是因為他是弟弟。'], clue: '提示：弟弟為什麼一直打哈欠？', explain: '答案是「是因為昨晚太晚睡」：說出原因。' },
          { id: 'pt-zs-m3', img: 'pt-strong-arm.png', front: '哥哥之所以力氣很大，', options: ['是因為每天做運動。', '是因為他有力氣。', '是因為力氣很大。'], clue: '提示：哥哥力氣大的原因是什麼？', explain: '答案是「是因為每天做運動」：說出原因。' }
        ],
        conj: [
          { id: 'pt-zs-c1', full: '花之所以長得好，是因為奶奶天天澆水。', img: 'pt-water-flower.png', sentence: '花＿＿＿長得好，＿＿＿奶奶天天澆水。', options: ['之所以……是因為……', '當……', '……卻……'], clue: '提示：先說結果，再說原因。數數看有幾個空格。', explain: '答案是「之所以……是因為……」：花長得好的原因是天天澆水。' },
          { id: 'pt-zs-c2', full: '他之所以遲到，是因為公車壞了。', img: 'pt-bus-broken.png', sentence: '他＿＿＿遲到，＿＿＿公車壞了。', options: ['之所以……是因為……', '當……', '……卻……'], clue: '提示：先說結果，再說原因。數數看有幾個空格。', explain: '答案是「之所以……是因為……」：遲到的原因是公車壞了。' },
          { id: 'pt-zs-c3', full: '棉被之所以又鬆又暖，是因為晒過太陽。', img: 'pt-sunny-quilt.png', sentence: '棉被＿＿＿又鬆又暖，＿＿＿晒過太陽。', options: ['之所以……是因為……', '當……', '……卻……'], clue: '提示：先說結果，再說原因。數數看有幾個空格。', explain: '答案是「之所以……是因為……」：棉被暖的原因是晒過太陽。' }
        ],
        half: [
          { id: 'pt-zs-h1', front: '我之所以喜歡上學，', clue: '提示：原因是什麼？記得要說「是因為」。', model: '是因為可以和好朋友一起玩。' },
          { id: 'pt-zs-h2', front: '小狗之所以搖尾巴，', clue: '提示：小狗為什麼搖尾巴？記得要說「是因為」。', model: '是因為看到主人回家了。' }
        ],
        whole: [
          { id: 'pt-zs-w1', clue: '提示：先用「之所以」說一個結果，再用「是因為」說原因。', model: '妹妹之所以哭了，是因為她的氣球飛走了。' }
        ] },
      { key: 'que', id: 'qu', title: '……，卻……', img: 'que.png',
        meaning: '前面說出一種情形，「卻」後面說出和前面不一樣、讓人意外的事。',
        examples: ['姑姑送了很多漂亮的戒指，阿嬤卻一個也不戴。'],
        match: [
          { id: 'pt-qu-m1', img: 'pt-sunny-umbrella.png', front: '今天出大太陽，', options: ['他卻帶了一把雨傘。', '他卻就是大太陽。', '他卻覺得很晴天。'], clue: '提示：出太陽，他卻做了什麼意外的事？', explain: '答案是「他卻帶了一把雨傘」：和天氣不一樣的事。' },
          { id: 'pt-qu-m2', img: 'pt-small-strong.png', front: '小螞蟻個子很小，', options: ['卻能搬起很大的餅乾。', '卻長得很小很小的。', '卻是一隻小小螞蟻。'], clue: '提示：小螞蟻卻能做什麼？', explain: '答案是「卻能搬起很大的餅乾」：和個子小不一樣。' },
          { id: 'pt-qu-m3', img: 'pt-full-dessert.png', front: '弟弟說吃飽了，', options: ['卻還吃了一大碗冰。', '卻覺得肚子飽飽。', '卻是我的好弟弟。'], clue: '提示：說吃飽了，他卻做了什麼？', explain: '答案是「卻還吃了一大碗冰」：和說的不一樣。' }
        ],
        conj: [
          { id: 'pt-qu-c1', full: '我搬來板凳讓阿嬤坐，她卻不肯坐。', img: 'pt-stool.png', sentence: '我搬來板凳讓阿嬤坐，她＿不肯坐。', options: ['卻', '當', '就'], clue: '提示：後面的事和前面想的不一樣。', explain: '答案是「卻」：阿嬤不肯坐，讓人意外。' },
          { id: 'pt-qu-c2', full: '天氣很冷，小狗卻跳進水池玩。', img: 'pt-dog-pool.png', sentence: '天氣很冷，小狗＿跳進水池玩。', options: ['卻', '當', '就'], clue: '提示：後面的事和前面的情形不一樣。', explain: '答案是「卻」：天冷小狗還玩水，讓人意外。' },
          { id: 'pt-qu-c3', full: '大家都睡著了，弟弟卻還在偷看漫畫。', img: 'pt-night-comic.png', sentence: '大家都睡著了，弟弟＿還在偷看漫畫。', options: ['卻', '當', '才'], clue: '提示：後面的事和前面的情形不一樣。', explain: '答案是「卻」：大家睡了，弟弟還醒著。' }
        ],
        half: [
          { id: 'pt-qu-h1', front: '媽媽買了新玩具給妹妹，', clue: '提示：妹妹卻做了什麼意外的事？記得要說「卻」。', model: '妹妹卻比較喜歡玩紙箱。' },
          { id: 'pt-qu-h2', front: '這顆蘋果看起來很漂亮，', clue: '提示：吃起來卻怎麼樣？記得要說「卻」。', model: '吃起來卻酸酸的。' }
        ],
        whole: [
          { id: 'pt-qu-w1', clue: '提示：先說一種情形，再用「卻」說出不一樣、讓人意外的事。', model: '這條路看起來很近，走起來卻要半個小時。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把動物、東西或看不見的事物寫得像人一樣，會說話、會做人才會做的事。', example: '課文說陽光「嗅到了香味」，還伸長金色舌頭去舔乾露珠，好像陽光是一個貪吃的人。',
          show: { sentence: '太陽伸了個懶腰，從山後探出頭來。', mark: ['伸了個懶腰', '探出頭來'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '小白菜在菜園裡排隊等阿嬤來摘。', answer: true, mark: ['排隊等'], clue: '提示：小白菜會不會像人一樣排隊？', explain: '是擬人：青菜不會排隊，這句把青菜寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '菜園裡種了小白菜。', answer: false, clue: '提示：這句話裡的小白菜，有沒有做人才會做的事？', explain: '不是擬人：這句只說種了什麼菜。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['棉被躺在椅子上晒太陽。', '棉被放在椅子上。'], mark: ['躺在椅子上晒太陽'], clue: '提示：哪一句的棉被像人一樣在晒太陽？', explain: '「棉被躺在椅子上晒太陽」是擬人。' },
            { id: 'rh-pe-p2', options: ['鍋子咕嚕咕嚕的唱著歌。', '鍋子在爐子上。'], mark: ['唱著歌'], clue: '提示：哪一句的鍋子像人一樣會唱歌？', explain: '「鍋子咕嚕咕嚕的唱著歌」是擬人。' },
            { id: 'rh-pe-p3', options: ['雨滴在屋頂上開派對。', '外面在下雨。', '雨下了很久。'], mark: ['開派對'], clue: '提示：哪一句的雨滴像人一樣會開派對？', explain: '「雨滴在屋頂上開派對」是擬人。' },
            { id: 'rh-pe-p4', options: ['小草害羞的低下頭。', '地上長了小草。', '小草是綠色的。'], mark: ['害羞的低下頭'], clue: '提示：哪一句的小草像人一樣會害羞？', explain: '「小草害羞的低下頭」是擬人。' },
            { id: 'rh-pe-p5', options: ['風偷偷翻開我的書。', '風吹過窗戶。', '書在桌上。', '今天有風。'], mark: ['偷偷翻開'], clue: '提示：哪一句的風像人一樣會翻書？', explain: '「風偷偷翻開我的書」是擬人。' },
            { id: 'rh-pe-p6', options: ['月亮躲在雲後面偷看我。', '月亮被雲遮住了。', '今天有月亮。', '月亮很圓。'], mark: ['躲在雲後面偷看'], clue: '提示：哪一句的月亮像人一樣會偷看？', explain: '「月亮躲在雲後面偷看我」是擬人。' }
          ] },
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說阿嬤的手「像」一隻老烏龜，載著作者的小手，讓人看見祖孫間的溫暖。',
          show: { sentence: '阿嬤的白髮像一層薄薄的雪。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '晾著的床單好像一片彩色的雲。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把床單比成別的東西？', explain: '是譬喻：把床單比成雲。' },
            { id: 'rh-si-y2', sentence: '床單晾在竹竿上。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把床單比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['綠色的菜蟲像一枚玉戒指。', '菜葉上有一隻蟲。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「菜蟲像一枚玉戒指」是譬喻。' },
            { id: 'rh-si-p2', options: ['梳子好像一把小釘耙。', '阿嬤拿著梳子。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「梳子好像一把小釘耙」是譬喻。' },
            { id: 'rh-si-p3', options: ['厚棉被如同一張大熊皮。', '棉被很厚。', '棉被晒過太陽。'], clue: '提示：哪一句有「如同」？', explain: '「厚棉被如同一張大熊皮」是譬喻。' },
            { id: 'rh-si-p4', options: ['蝴蝶結彷彿兩隻花蝴蝶。', '頭上綁著蝴蝶結。', '蝴蝶結是碎花布做的。'], clue: '提示：哪一句有「彷彿」？', explain: '「蝴蝶結彷彿兩隻花蝴蝶」是譬喻。' },
            { id: 'rh-si-p5', options: ['兩條辮子像細細的小溪。', '她綁了兩條辮子。', '辮子很長。', '阿嬤在綁頭髮。'], clue: '提示：哪一句有「像」？它把辮子比成什麼？', explain: '「兩條辮子像細細的小溪」是譬喻。' },
            { id: 'rh-si-p6', options: ['剝落的白漆好像飄落的雪花。', '牆壁的漆掉了。', '天花板很高。', '屋子很舊。'], clue: '提示：哪一句有「好像」？', explain: '「白漆好像飄落的雪花」是譬喻。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '花兒張開笑臉歡迎春天。', answer: '擬人', mark: ['張開笑臉歡迎'], clue: '提示：花會不會像人一樣歡迎別人？', explain: '答案是「擬人」：把花寫得像人一樣。' },
        { id: 'rh2', sentence: '鬧鐘一大早就在床邊大叫。', answer: '擬人', mark: ['大叫'], clue: '提示：鬧鐘會不會像人一樣大叫？', explain: '答案是「擬人」：把鬧鐘寫得像人一樣。' },
        { id: 'rh3', sentence: '弟弟的臉紅得像蘋果。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把臉比成蘋果。' },
        { id: 'rh4', sentence: '小雨點彷彿一根根細細的銀針。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「彷彿」？', explain: '答案是「譬喻」：把雨點比成銀針。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X07 = d; }
})(this);

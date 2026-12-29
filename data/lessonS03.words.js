/* 四下（康軒）第 3 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['動物大王、小猴子、小鳥和參加選拔的動物', '一群小學生', '一位老師', '國王和公主'], paras: [1, 3], why: '大王下命令，小猴子和小鳥負責宣傳，蝸牛、駱駝、鵝來參加。' },
      { id: 'wh-shi', key: '事', options: ['動物世界選拔動物之星，選手們自信的介紹自己', '動物們比賽游泳', '小猴子搬家', '駱駝找水喝'], paras: [1, 6], why: '大王要選動物之星，選手們都說出自己的優點。' },
      { id: 'wh-time', key: '時', options: ['三月一日貼出啟事，三月十五日截止報名', '過年的時候', '下雪的冬天', '晚上睡覺前'], paras: [2, 2], why: '啟事寫著三月一日貼出，三月十五日截止報名。' },
      { id: 'wh-di', key: '地', options: ['動物世界', '學校', '城市的公園', '海底'], paras: [1, 1], why: '故事發生在動物世界，選手們住在沙漠、池塘等地方。' },
      { id: 'wh-wu', key: '物', options: ['一張選拔動物之星的啟事', '一艘大船', '一束鮮花', '一本書'], paras: [1, 2], why: '小猴子張貼的啟事，把選拔的消息告訴大家。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['鵝說自己走路是什麼樣子？', '牠覺得自己走路好不好看？'], why: '鵝走路是八字腳，牠覺得不好看，所以最怕上岸走路，最喜歡在水裡游。' },
      qj: { think: ['蝸牛、駱駝、鵝都說了自己的什麼？', '牠們說話的語氣是害怕，還是很有信心？'], why: '三位選手都很有自信，大方說出自己的長處：蝸牛覺得自己不慢，駱駝不怕辛苦，鵝游水很漂亮。' }
    },
    talkChoices: {
      k1: { good: ['我很勤奮，每天都會自己把功課寫完。', '我很勇敢，打針的時候都不哭。'], bad: ['大家好，我叫小明，今年讀四年級。', '我覺得駱駝很厲害，能在沙漠走好久。'], why: '題目要介紹自己的優點。「讀四年級」沒有說優點；「駱駝很厲害」說的是別人。' },
      k2: { good: ['我覺得駱駝最適合，因為牠再辛苦也不放棄。', '我覺得蝸牛最適合，因為牠很有自信。'], bad: ['我覺得駱駝最適合當動物之星，我要投給牠。', '我喜歡去動物園，因為那裡有好多動物。'], why: '題目要選一位、說原因。「投給牠」沒有說為什麼；「喜歡去動物園」沒有選任何一位。' }
    },
    hanzi: [
      { id: 'h-啟', combo: { type: '會意字', pict: '左上是「戶」，就是門；右上是「攵」，像手拿著東西；下面是「口」。用手把門打開，就是「啟」。' }, char: '啟', zhuyin: 'ㄑㄧˇ', radical: '口', strokes: 11, words: ['啟事', '開啟'], say: '啟，開啟的啟', cloze: '開＿', img: 'notice.png', options: ['啟', '扇', '敢', '救'], clue: '這個字左上是「戶」，右上是「攵」，下面是「口」。', explain: '答案是「啟」；「扇」的下面是「羽」，「敢」的左邊是「耳」字的變形，「救」的左邊是「求」。', parts: ['戶', '攵', '口'], story: '左上的「戶」是門，右上的「攵」像手，下面是「口」。用手打開門，就是「啟」；打開來告訴大家的消息，叫「啟事」。', sentence: '按下按鈕，就能開啟電腦。' },
      { id: 'h-宣', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['亘', 's', '']] }, char: '宣', zhuyin: 'ㄒㄩㄢ', radical: '宀', strokes: 9, words: ['宣傳', '宣布'], say: '宣，宣布的宣', cloze: '＿布', img: 'announce.png', options: ['宣', '宜', '宮', '宿'], clue: '這個字的上面是寶蓋頭，下面是「亘」。', explain: '答案是「宣」；「宜」的下面是「且」，「宮」的下面是兩個「口」，「宿」的下面是「佰」。', parts: ['宀', '亘'], story: '上面是寶蓋頭，很久以前是皇帝的大房子，下面的「亘」念起來像「宣」。在大房子裡把消息說給大家聽，就是「宣布」。', sentence: '校長宣布明天放颱風假。', build: { layout: 'tb', show: ['？', '亘'], answer: '宀', options: ['宀', '艹', '穴', '雨'], clue: '想一想：很久以前在大房子裡說給大家聽，上面放什麼部首？' } },
      { id: 'h-選', combo: { type: '形聲字', pict: '外面是「辶」，和走動有關；裡面的「巽」念起來像「選」。走過去一個一個挑，就是「選」。' }, char: '選', zhuyin: 'ㄒㄩㄢˇ', radical: '辵', strokes: 16, words: ['選拔', '選舉'], say: '選，選舉的選', cloze: '＿舉', img: 'select.png', options: ['選', '遷', '遲', '巽'], clue: '這個字的外面是「辶」，裡面上面是兩個「巳」，下面是「共」。', explain: '答案是「選」；「遷」的裡面是「䙴」，「遲」的裡面是「犀」，「巽」的外面沒有「辶」。', parts: ['辶', '巳', '巳', '共'], story: '外面是「辶」，和走動有關，裡面的「巽」念起來像「選」。走過去一個一個看、挑出最好的，就是「選」。', sentence: '班上要選出一位新班長。' },
      { id: 'h-勤', combo: { layout: 'lr', parts: [['堇', 's', ''], ['力', 'm', '力氣']] }, char: '勤', zhuyin: 'ㄑㄧㄣˊ', radical: '力', strokes: 13, words: ['勤奮', '勤勞'], say: '勤，勤勞的勤', cloze: '＿勞', img: 'hardworking.png', options: ['勤', '動', '勸', '僅'], clue: '這個字的右邊是「力」，左邊是「堇」。', explain: '答案是「勤」；「動」的左邊是「重」，「勸」的左邊是「雚」，「僅」的左邊是人字旁。', parts: ['堇', '力'], story: '右邊是「力」，和用力有關，左邊的「堇」念起來有點像「勤」。一直用力做事、不偷懶，就是「勤」。', sentence: '小蜜蜂每天勤勞的採花蜜。', build: { layout: 'lr', show: ['堇', '？'], answer: '力', options: ['力', '刂', '攵', '欠'], clue: '想一想：做事不偷懶，要使出身體的什麼？右邊放這個部首。' } },
      { id: 'h-健', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['建', 's', '']] }, char: '健', zhuyin: 'ㄐㄧㄢˋ', radical: '人', strokes: 11, words: ['剛健', '健康'], say: '健，健康的健', cloze: '＿康', img: 'strong.png', options: ['健', '建', '鍵', '腱'], clue: '這個字的左邊是人字旁，右邊是「建」。', explain: '答案是「健」；「建」的左邊沒有人字旁，「鍵」的左邊是金字旁，「腱」的左邊是肉字旁的「月」。', parts: ['亻', '建'], story: '左邊是人字旁，右邊的「建」念起來像「健」。人的身體強壯有力，就是「健」。', sentence: '多運動，身體才會健康。', build: { layout: 'lr', show: ['？', '建'], answer: '亻', options: ['亻', '金', '月', '木'], clue: '想一想：身體強壯的是誰？左邊放這個部首。' } },
      { id: 'h-厲', combo: { type: '形聲字', pict: '外面是「厂」，像山崖；裡面的「萬」念起來有點像「厲」。在山崖上磨刀的石頭又硬又粗，後來指很兇、很強。' }, char: '厲', zhuyin: 'ㄌㄧˋ', radical: '厂', strokes: 15, words: ['厲害', '嚴厲'], say: '厲，嚴厲的厲', cloze: '嚴＿', img: 'awesome.png', options: ['厲', '勵', '萬', '屬'], clue: '這個字的外面是「厂」，裡面是「萬」。', explain: '答案是「厲」；「勵」的右邊多了「力」，「萬」的外面沒有「厂」，「屬」的上面是「尸」。', parts: ['厂', '萬'], story: '外面的「厂」像山崖，裡面念起來有點像「厲」。很久以前指磨刀的粗石頭，後來說很兇、很強，叫「厲害」。', sentence: '教練很嚴厲，大家都不敢偷懶。' },
      { id: 'h-蝸', combo: { layout: 'lr', parts: [['虫', 'm', '小蟲'], ['咼', 's', '']] }, char: '蝸', zhuyin: 'ㄍㄨㄚ', radical: '虫', strokes: 15, words: ['蝸牛', '蝸牛殼'], say: '蝸，蝸牛的蝸', cloze: '＿牛', img: 'snail.png', options: ['蝸', '渦', '鍋', '禍'], clue: '這個字的左邊是虫字旁，右邊是「咼」。', explain: '答案是「蝸」；「渦」的左邊是三點水，「鍋」的左邊是金字旁，「禍」的左邊是示字旁。', parts: ['虫', '咼'], story: '左邊是虫字旁，和小動物有關，右邊的「咼」念起來有點像「蝸」。背著殼慢慢爬的小動物，就是「蝸牛」。', sentence: '下雨後，蝸牛爬到葉子上。', build: { layout: 'lr', show: ['？', '咼'], answer: '虫', options: ['虫', '氵', '金', '示'], clue: '想一想：背著殼的小動物，左邊放什麼部首？' } },
      { id: 'h-寸', combo: { type: '指事字', pict: '很久以前，這個字是一隻手，下面加一點，指的是手腕下面一點點的地方，那裡大約一寸長。' }, char: '寸', zhuyin: 'ㄘㄨㄣˋ', radical: '寸', strokes: 3, words: ['五寸半', '尺寸'], say: '寸，尺寸的寸', cloze: '尺＿', img: 'inch.png', options: ['寸', '才', '寺', '付'], clue: '這個字只有三畫：一橫、一豎鉤，旁邊一點。', explain: '答案是「寸」；「才」的豎鉤穿過去還有一撇，「寺」的上面多了「土」，「付」的左邊多了人字旁。', parts: ['一', '亅', '丶'], story: '很久以前，這個字是手加上一點，指手腕下面的地方，大約一寸長。後來「寸」是很短的長度單位。', sentence: '這件衣服的尺寸太小了。' },
      { id: 'h-駱', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['各', 's', '']] }, char: '駱', zhuyin: 'ㄌㄨㄛˋ', radical: '馬', strokes: 16, words: ['駱駝', '駱駝隊'], say: '駱，駱駝的駱', cloze: '＿駝', img: 'camel.png', options: ['駱', '絡', '洛', '落'], clue: '這個字的左邊是馬字旁，右邊是「各」。', explain: '答案是「駱」；「絡」的左邊是糸字旁，「洛」的左邊是三點水，「落」的上面是草字頭。', parts: ['馬', '各'], story: '左邊是馬字旁，和像馬一樣能載東西的動物有關，右邊的「各」念起來有點像「駱」。', sentence: '駱駝背著貨物走過沙漠。', build: { layout: 'lr', show: ['？', '各'], answer: '馬', options: ['馬', '糸', '氵', '木'], clue: '想一想：這種動物和哪一種會跑、會載人的動物有關？左邊放這個部首。' } },
      { id: 'h-駝', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['它', 's', '']] }, char: '駝', zhuyin: 'ㄊㄨㄛˊ', radical: '馬', strokes: 15, words: ['駱駝', '駝背'], say: '駝，駝背的駝', cloze: '＿背', img: 'camel.png', options: ['駝', '陀', '拖', '蛇'], clue: '這個字的左邊是馬字旁，右邊是「它」。', explain: '答案是「駝」；「陀」的左邊是阜字旁，「拖」的左邊是提手旁，「蛇」的左邊是虫字旁。', parts: ['馬', '它'], story: '左邊是馬字旁，右邊的「它」念起來有點像「駝」。背上隆起來、彎彎的樣子，叫「駝背」。', sentence: '爺爺年紀大了，有一點駝背。', build: { layout: 'lr', show: ['？', '它'], answer: '馬', options: ['馬', '阝', '扌', '虫'], clue: '想一想：背上有肉峰、能載東西的動物，左邊放什麼部首？' } },
      { id: 'h-皺', combo: { layout: 'lr', parts: [['芻', 's', ''], ['皮', 'm', '皮膚']] }, char: '皺', zhuyin: 'ㄓㄡˋ', radical: '皮', strokes: 15, words: ['皺眉頭', '皺紋'], say: '皺，皺紋的皺', cloze: '＿紋', img: 'frown.png', options: ['皺', '鄒', '趨', '雛'], clue: '這個字的右邊是「皮」，左邊是「芻」。', explain: '答案是「皺」；「鄒」的右邊是「阝」，「趨」的外面是「走」，「雛」的右邊是「隹」。', parts: ['芻', '皮'], story: '右邊是「皮」，和皮膚有關，左邊的「芻」念起來有點像「皺」。皮膚擠在一起，出現一條一條的紋路，就是「皺」。', sentence: '奶奶笑起來，臉上有好多皺紋。', build: { layout: 'lr', show: ['芻', '？'], answer: '皮', options: ['皮', '阝', '隹', '頁'], clue: '想一想：一條一條的紋路長在哪裡？右邊放這個部首。' } },
      { id: 'h-眉', combo: { type: '象形字', pict: '很久以前，這個字下面畫的是眼睛，上面畫的是眼睛上方一根根的毛。' }, char: '眉', zhuyin: 'ㄇㄟˊ', radical: '目', strokes: 9, words: ['眉頭', '眉毛'], say: '眉，眉毛的眉', cloze: '＿毛', img: 'frown.png', options: ['眉', '盾', '看', '冒'], clue: '這個字的下面是「目」，上面像一橫加上彎彎的毛。', explain: '答案是「眉」；「盾」的外面是一撇和「厂」，「看」的上面是「手」，「冒」的上面是「冃」。', parts: ['尸', '目'], story: '下面的「目」是眼睛，上面像眼睛上方的毛。長在眼睛上面的毛，就是「眉毛」。', sentence: '弟弟的眉毛又黑又濃。' },
      { id: 'h-艘', combo: { layout: 'lr', parts: [['舟', 'm', '船'], ['叟', 's', '']] }, char: '艘', zhuyin: 'ㄙㄡ', radical: '舟', strokes: 16, words: ['一艘', '一艘船'], say: '艘，一艘船的艘', cloze: '一＿船', img: 'ship-count.png', options: ['艘', '搜', '嫂', '瘦'], clue: '這個字的左邊是舟字旁，右邊是「叟」。', explain: '答案是「艘」；「搜」的左邊是提手旁，「嫂」的左邊是女字旁，「瘦」的外面是病字旁。', parts: ['舟', '叟'], story: '左邊是舟字旁，「舟」就是船，右邊的「叟」念起來像「艘」。數船的時候說「一艘、兩艘」。', sentence: '港口停著好幾艘漁船。', build: { layout: 'lr', show: ['？', '叟'], answer: '舟', options: ['舟', '扌', '女', '車'], clue: '想一想：數的是船，左邊放什麼部首？' } },
      { id: 'h-艇', combo: { layout: 'lr', parts: [['舟', 'm', '船'], ['廷', 's', '']] }, char: '艇', zhuyin: 'ㄊㄧㄥˇ', radical: '舟', strokes: 13, words: ['遊艇', '救生艇'], say: '艇，救生艇的艇', cloze: '救生＿', img: 'yacht.png', options: ['艇', '挺', '庭', '蜓'], clue: '這個字的左邊是舟字旁，右邊是「廷」。', explain: '答案是「艇」；「挺」的左邊是提手旁，「庭」的外面是「广」，「蜓」的左邊是虫字旁。', parts: ['舟', '廷'], story: '左邊是舟字旁，和船有關，右邊的「廷」念起來像「艇」。又小又輕、跑得快的船，就是「艇」。', sentence: '大船上放著好幾艘救生艇。', build: { layout: 'lr', show: ['？', '廷'], answer: '舟', options: ['舟', '扌', '广', '虫'], clue: '想一想：小小的船，左邊放什麼部首？' } },
      { id: 'h-拭', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['式', 's', '']] }, char: '拭', zhuyin: 'ㄕˋ', radical: '手', strokes: 9, words: ['拭目以待', '擦拭'], say: '拭，擦拭的拭', cloze: '擦＿', img: 'wait-and-see.png', options: ['拭', '試', '式', '軾'], clue: '這個字的左邊是提手旁，右邊是「式」。', explain: '答案是「拭」；「試」的左邊是言字旁，「式」的左邊沒有部首旁，「軾」的左邊是車字旁。', parts: ['扌', '式'], story: '左邊是提手旁，和手的動作有關，右邊的「式」念起來像「拭」。用手拿布擦乾淨，就是「擦拭」。', sentence: '媽媽用布擦拭窗戶。', build: { layout: 'lr', show: ['？', '式'], answer: '扌', options: ['扌', '言', '車', '木'], clue: '想一想：用手拿布擦，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-張貼', cloze: true, clozeOptions: ['張貼', '撕掉', '吃掉', '丟掉'], word: '張貼', meaning: '把紙或海報黏在牆上、板子上，讓大家看。', example: '老師把運動會的海報＿＿在公布欄上。', img: 'post-notice.png', options: ['張貼', '駱駝', '截止', '寸'] },
      { id: 'v-啟事', cloze: true, clozeOptions: ['啟事', '蛋糕', '鞋子', '雨傘'], word: '啟事', meaning: '寫出來公開告訴大家的消息。', example: '小狗走丟了，哥哥在網路上刊登尋狗＿＿。', img: 'notice.png', options: ['啟事', '池塘', '剛健', '艘'] },
      { id: 'v-宣傳', cloze: true, clozeOptions: ['宣傳', '隱藏', '睡覺', '忘記'], word: '宣傳', meaning: '把消息說給很多人聽，讓大家都知道。', example: '為了讓大家來參加園遊會，同學們到各班＿＿。', img: 'announce.png', options: ['宣傳', '蝸牛', '踴躍', '遊艇'] },
      { id: 'v-選拔', cloze: true, clozeOptions: ['選拔', '丟棄', '躲藏', '吃光'], word: '選拔', meaning: '從很多人裡面挑出最好、最適合的。', example: '學校要＿＿跑得最快的同學參加比賽。', img: 'select.png', options: ['選拔', '盡頭', '特質', '寸'] },
      { id: 'v-特質', cloze: true, clozeOptions: ['特質', '書包', '雨傘', '池塘'], word: '特質', meaning: '一個人或動物獨有的、和別人不一樣的地方。', example: '誠實、勇敢都是很好的＿＿。', img: 'trait.png', options: ['特質', '張貼', '艘', '駱駝'] },
      { id: 'v-勤奮', cloze: true, clozeOptions: ['勤奮', '懶散', '生氣', '害怕'], word: '勤奮', meaning: '很努力，不偷懶。', example: '姊姊每天＿＿的練琴，進步得好快。', img: 'hardworking.png', options: ['勤奮', '截止', '遊艇', '啟事'] },
      { id: 'v-剛健', cloze: true, clozeOptions: ['剛健', '軟弱', '懶散', '雜亂'], word: '剛健', meaning: '身體和個性都很堅強有力。', example: '舞龍的大哥哥們身體＿＿，舞得好有力。', img: 'strong.png', options: ['剛健', '池塘', '宣傳', '寸'] },
      { id: 'v-踴躍', cloze: true, clozeOptions: ['踴躍', '冷清', '害怕', '安靜'], word: '踴躍', meaning: '很多人搶著參加，很熱烈。', example: '老師一問，大家都＿＿舉手回答。', img: 'eager.png', options: ['踴躍', '蝸牛', '拭目以待', '艘'] },
      { id: 'v-截止', cloze: true, clozeOptions: ['截止', '開始', '出發', '起床'], word: '截止', meaning: '到了某個時間就停下來，不再接受。', example: '畫畫比賽星期五＿＿收件，要快點交。', img: 'deadline.png', options: ['截止', '剛健', '皺眉頭', '駱駝'] },
      { id: 'v-自信滿滿', cloze: true, clozeOptions: ['自信滿滿', '垂頭喪氣', '拭目以待', '雜草叢生'], word: '自信滿滿', meaning: '覺得一定做得到，一點也不擔心。', example: '他練習了好久，上臺時＿＿＿＿。', img: 'confident.png', options: ['自信滿滿', '拭目以待', '張貼', '寸'] },
      { id: 'v-厲害', cloze: true, clozeOptions: ['厲害', '普通', '懶散', '膽小'], word: '厲害', meaning: '本領很大，很了不起。', example: '表哥好＿＿，一次就把魔術方塊轉好了。', img: 'awesome.png', options: ['厲害', '池塘', '截止', '艘'] },
      { id: 'v-蝸牛', cloze: true, clozeOptions: ['蝸牛', '兔子', '老鷹', '獵豹'], word: '蝸牛', meaning: '背著殼、爬得很慢，會留下黏黏痕跡的小動物。', example: '下過雨後，葉子上爬著一隻＿＿。', img: 'snail.png', options: ['蝸牛', '駱駝', '特質', '宣傳'] },
      { id: 'v-寸', cloze: true, clozeOptions: ['寸', '噸', '斤', '杯'], word: '寸', meaning: '長度單位，大約三公分。', example: '小草才長出一＿高，好可愛。', img: 'inch.png', options: ['寸', '艘', '張貼', '盡頭'] },
      { id: 'v-駱駝', cloze: true, clozeOptions: ['駱駝', '企鵝', '海豚', '蝸牛'], word: '駱駝', meaning: '背上有一兩個肉峰，能在沙漠裡走很久的動物。', example: '＿＿背著重重的貨物，慢慢走過沙漠。', img: 'camel.png', options: ['駱駝', '蝸牛', '踴躍', '截止'] },
      { id: 'v-盡頭', cloze: true, clozeOptions: ['盡頭', '開頭', '中間', '旁邊'], word: '盡頭', meaning: '路走到最後、再也沒有的地方。', example: '走到這條小路的＿＿，就能看到大海。', img: 'road-end.png', options: ['盡頭', '特質', '厲害', '寸'] },
      { id: 'v-皺眉頭', cloze: true, clozeOptions: ['皺眉頭', '拍拍手', '笑哈哈', '跳起來'], word: '皺眉頭', meaning: '兩眼上方的毛擠在一起，表示煩惱或不高興。', example: '這題好難，弟弟想得直＿＿＿。', img: 'frown.png', options: ['皺眉頭', '自信滿滿', '遊艇', '啟事'] },
      { id: 'v-艘', cloze: true, clozeOptions: ['艘', '隻', '朵', '本'], word: '艘', meaning: '計算船的單位。', example: '港口停了好幾＿漁船。', img: 'ship-count.png', options: ['艘', '寸', '選拔', '勤奮'] },
      { id: 'v-遊艇', cloze: true, clozeOptions: ['遊艇', '火車', '飛機', '機車'], word: '遊艇', meaning: '讓人坐著玩、看風景的小船。', example: '我們坐著＿＿，在海上看夕陽。', img: 'yacht.png', options: ['遊艇', '池塘', '剛健', '截止'] },
      { id: 'v-池塘', cloze: true, clozeOptions: ['池塘', '沙漠', '高山', '天空'], word: '池塘', meaning: '地上一塊不大、積了水的地方，可以養魚種荷花。', example: '公園的＿＿裡開滿了荷花。', img: 'pond.png', options: ['池塘', '遊艇', '特質', '宣傳'] },
      { id: 'v-拭目以待', cloze: true, clozeOptions: ['拭目以待', '自信滿滿', '垂頭喪氣', '雜草叢生'], word: '拭目以待', meaning: '擦亮眼睛等著看，表示很期盼結果。', example: '誰會贏得冠軍呢？讓我們＿＿＿＿。', img: 'wait-and-see.png', options: ['拭目以待', '皺眉頭', '踴躍', '寸'] }
    ],
    charwords: [
      { id: 'cw-啟', char: '啟', img: 'cw-turn-on.png', charMeaning: '打開。', word: '開啟', meaning: '打開。', example: '按下按鈕，就能＿＿電腦。', options: ['開啟', '宣布', '選舉', '勤勞'] },
      { id: 'cw-宣', char: '宣', img: 'cw-announce.png', charMeaning: '公開說出來。', word: '宣布', meaning: '公開告訴大家。', example: '老師＿＿明天要去校外教學。', options: ['宣布', '開啟', '健康', '尺寸'] },
      { id: 'cw-選', char: '選', img: 'cw-vote.png', charMeaning: '挑出來。', word: '選舉', meaning: '大家投票，選出代表的人。', example: '班上舉行＿＿，選出新的班長。', options: ['選舉', '嚴厲', '眉毛', '擦拭'] },
      { id: 'cw-勤', char: '勤', img: 'cw-busy-bee.png', charMeaning: '努力、不偷懶。', word: '勤勞', meaning: '努力做事，不怕辛苦。', example: '小蜜蜂很＿＿，每天忙著採蜜。', options: ['勤勞', '駝背', '皺紋', '開啟'] },
      { id: 'cw-健', char: '健', img: 'cw-healthy.png', charMeaning: '身體強壯。', word: '健康', meaning: '身體好，沒有生病。', example: '多運動，身體才會＿＿。', options: ['健康', '宣布', '一艘', '救生艇'] },
      { id: 'cw-厲', char: '厲', img: 'cw-strict-coach.png', charMeaning: '很嚴、很兇。', word: '嚴厲', meaning: '要求很嚴格，一點也不放鬆。', example: '教練很＿＿，大家都不敢偷懶。', options: ['嚴厲', '健康', '選舉', '眉毛'] },
      { id: 'cw-蝸', char: '蝸', img: 'cw-snail-shell.png', charMeaning: '背著殼的小動物。', word: '蝸牛殼', meaning: '蝸牛背上硬硬的家。', example: '下雨後，地上有一個空空的＿＿＿。', options: ['蝸牛殼', '駱駝隊', '救生艇', '健康'] },
      { id: 'cw-寸', char: '寸', img: 'cw-size.png', charMeaning: '很短的長度。', word: '尺寸', meaning: '東西的大小、長短。', example: '這件衣服的＿＿太小了，我穿不下。', options: ['尺寸', '擦拭', '勤勞', '宣布'] },
      { id: 'cw-駱', char: '駱', img: 'cw-caravan.png', charMeaning: '駱駝的駱。', word: '駱駝隊', meaning: '一群駱駝排成一列，載著貨物走。', example: '沙漠裡有一支長長的＿＿＿。', options: ['駱駝隊', '蝸牛殼', '救生艇', '尺寸'] },
      { id: 'cw-駝', char: '駝', img: 'cw-hunchback.png', charMeaning: '背彎彎的、隆起來。', word: '駝背', meaning: '背彎彎的，挺不直。', example: '爺爺年紀大了，有一點＿＿。', options: ['駝背', '開啟', '嚴厲', '一艘'] },
      { id: 'cw-皺', char: '皺', img: 'cw-wrinkles.png', charMeaning: '擠在一起的紋路。', word: '皺紋', meaning: '皮膚上一條一條的細紋。', example: '奶奶笑起來，臉上有好多＿＿。', options: ['皺紋', '選舉', '健康', '擦拭'] },
      { id: 'cw-眉', char: '眉', img: 'cw-eyebrows.png', charMeaning: '眼睛上方的毛。', word: '眉毛', meaning: '長在眼睛上方的毛。', example: '他的＿＿又黑又濃。', options: ['眉毛', '駝背', '宣布', '尺寸'] },
      { id: 'cw-艘', char: '艘', img: 'cw-one-ship.png', charMeaning: '數船的單位。', word: '一艘', meaning: '一條（船）。', example: '海上有＿＿大船慢慢開過來。', options: ['一艘', '皺紋', '勤勞', '開啟'] },
      { id: 'cw-艇', char: '艇', img: 'cw-lifeboat.png', charMeaning: '又小又輕的船。', word: '救生艇', meaning: '大船遇到危險時，用來逃生的小船。', example: '大船上準備了好幾艘＿＿＿。', options: ['救生艇', '駱駝隊', '蝸牛殼', '眉毛'] },
      { id: 'cw-拭', char: '拭', img: 'cw-wipe.png', charMeaning: '擦。', word: '擦拭', meaning: '用布把東西擦乾淨。', example: '媽媽用布＿＿桌子。', options: ['擦拭', '一艘', '嚴厲', '選舉'] }
    ],
    idioms: [
      { id: 'i-心照不宣', situationImg: 'id-secret-wink.png',
        anim: { bg: 'school', a: { boy: ['👦', 30, 60, 15], girl: ['👧', 70, 60, 15], wink: ['😉', 50, 30, 13], cake: ['🎂', 50, 70, 12] },
          s: [['兩個好朋友要給老師一個驚喜。', [['in', 'boy'], ['in', 'girl']]],
            ['他們互相眨眨眼，什麼也沒說。', [['pop', 'wink'], ['bob', 'boy'], ['bob', 'girl']]],
            ['兩個人心裡都明白要怎麼做。', [['pop', 'cake'], ['jump', 'boy'], ['jump', 'girl']]]] },
        idiom: '心照不宣', char: '宣', meaning: '心裡都明白，不用說出來。', example: '我和妹妹心照不宣，偷偷幫媽媽準備生日禮物。', situation: '兩個好朋友互相眨眨眼，不用說話，就知道要怎麼給老師驚喜。',
        fill: { options: ['我們＿＿＿＿的對看一眼，就知道要一起幫忙。', '他把每件事都大聲說給全班聽，真是＿＿＿＿。'], clue: '提示：哪一句是說心裡明白、不用說出來？', explain: '第一句用得對：看一眼就明白。第二句全都說出來，正好相反。' } },
      { id: 'i-雀屏中選', situationImg: 'id-chosen.png',
        anim: { bg: 'school', a: { k1: ['🧒', 20, 62, 14], k2: ['👧', 50, 62, 14], k3: ['👦', 80, 62, 14], star: ['⭐', 50, 30, 13] },
          s: [['好多同學來參加選拔。', [['in', 'k1'], ['in', 'k2'], ['in', 'k3']]],
            ['大家都很緊張的等結果。', [['shake', 'k1'], ['shake', 'k3']]],
            ['她被選上了，開心的跳起來。', [['pop', 'star'], ['jump', 'k2']]]] },
        idiom: '雀屏中選', char: '選', meaning: '在很多人裡面被選上。', example: '姊姊在合唱團選拔中雀屏中選，當上領唱。', situation: '好多同學參加選拔，她被選上了，開心的跳起來。',
        fill: { options: ['他練習很久，終於在選拔賽中＿＿＿＿。', '他這次沒有被選上，真是＿＿＿＿。'], clue: '提示：哪一句是說被選上了？', explain: '第一句用得對：在選拔賽中被選上。第二句沒有被選上，正好相反。' } },
      { id: 'i-克勤克儉', situationImg: 'id-save-money.png',
        anim: { bg: 'home', a: { mom: ['👩', 30, 60, 16], pig: ['🐷', 68, 64, 14], coin: ['🪙', 68, 35, 11] },
          s: [['媽媽每天努力工作。', [['in', 'mom'], ['bob', 'mom']]],
            ['她不亂買東西，把錢存起來。', [['pop', 'coin'], ['fall', 'coin']]],
            ['存錢筒越來越重了。', [['grow', 'pig'], ['jump', 'mom']]]] },
        idiom: '克勤克儉', char: '勤', meaning: '做事很勤勞，用錢很節省。', example: '爺爺奶奶一生克勤克儉，才買下這間房子。', situation: '媽媽每天努力工作，又不亂花錢，把錢一點一點存起來。',
        fill: { options: ['阿公＿＿＿＿，存錢供孩子讀書。', '他每天亂花錢，又不肯工作，真是＿＿＿＿。'], clue: '提示：哪一句是說勤勞又節省？', explain: '第一句用得對：勤勞存錢。第二句亂花錢又不工作，正好相反。' } },
      { id: 'i-變本加厲', situationImg: 'id-worse.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 14, 60, 14] }, s: { 1: [['wig', 'ball'], ['bob', 't']] } },
          bg: 'school', a: { boy: ['😠', 40, 60, 15], mad: ['💢', 55, 35, 12], ball: ['⚽', 70, 65, 11] },
          s: [['他上課偷偷踢球，老師提醒他。', [['in', 'boy'], ['wig', 'ball']]],
            ['他不但沒改，還踢得更用力。', [['shake', 'boy'], ['spin', 'ball']]],
            ['壞習慣變得越來越嚴重。', [['pop', 'mad'], ['grow', 'mad']]]] },
        idiom: '變本加厲', char: '厲', meaning: '壞事不但沒有改，反而變得更嚴重。', example: '他被提醒以後，不但沒改，反而變本加厲。', situation: '他上課踢球被提醒，不但沒改，還踢得更用力，越來越嚴重。',
        fill: { options: ['弟弟被罵了還是不聽，打電動的時間＿＿＿＿。', '他被提醒後馬上改正，真是＿＿＿＿。'], clue: '提示：哪一句是說壞事變得更嚴重？', explain: '第一句用得對：被罵還打得更久。第二句馬上改正，正好相反。' } },
      { id: 'i-寸步不離', situationImg: 'id-dog-follow.png',
        anim: {
          fix: { at: { dog: [26, 68] }, s: { 3: [['mv', 'kid', [66, 60, 1200]], ['mv', 'dog', [52, 68, 1200]]] } },
          bg: 'park', a: { kid: ['🧒', 40, 60, 15], dog: ['🐶', 55, 68, 12], tree: ['🌳', 80, 55, 18] },
          s: [['小朋友到公園散步。', [['in', 'kid'], ['bob', 'kid']]],
            ['小狗緊緊跟在他身邊。', [['in', 'dog'], ['bob', 'dog']]],
            ['他走到哪裡，小狗就跟到哪裡。', [['jump', 'kid'], ['jump', 'dog']]]] },
        idiom: '寸步不離', char: '寸', meaning: '一小步也不離開，形容緊緊跟在身邊。', example: '小貓寸步不離的跟著奶奶。', situation: '小朋友走到哪裡，小狗就跟到哪裡，一步也不離開。',
        fill: { options: ['妹妹＿＿＿＿的黏著媽媽，一直不肯放手。', '他自己一個人跑去很遠的地方玩，真是＿＿＿＿。'], clue: '提示：哪一句是說緊緊跟在身邊？', explain: '第一句用得對：緊緊黏著媽媽。第二句跑去很遠的地方，正好相反。' } },
      { id: 'i-揚眉吐氣', situationImg: 'id-proud-win.png',
        anim: {
          fix: { a: { medal: ['🥇', 31, 28, 9] }, s: { 3: [['in', 'medal'], ['jump', 'p'], ['jump', 'b']] } },
          bg: 'school', a: { kid: ['🧒', 40, 60, 16], cup: ['🏆', 62, 45, 14], clap: ['👏', 75, 30, 12] },
          s: [['他以前比賽常常輸。', [['in', 'kid'], ['bow', 'kid']]],
            ['這一次，他拿到第一名。', [['pop', 'cup']]],
            ['他抬起頭，開心又驕傲。', [['jump', 'kid'], ['pop', 'clap']]]] },
        idiom: '揚眉吐氣', char: '眉', meaning: '以前受委屈，現在終於成功，覺得很開心、很光榮。', example: '球隊輸了好幾年，今年終於拿到冠軍，大家揚眉吐氣。', situation: '他以前比賽常常輸，這次拿到第一名，終於抬頭挺胸。',
        fill: { options: ['努力了好久，這次終於考第一名，他覺得＿＿＿＿。', '他又輸了比賽，難過得低下頭，真是＿＿＿＿。'], clue: '提示：哪一句是說終於成功、很光榮？', explain: '第一句用得對：終於考第一名。第二句輸了低下頭，正好相反。' } }
    ],
    fix: [
      { id: 'fx-啟', char: '啟', wrong: '敢', sentence: '請開啟教室的電燈。', options: ['啟', '敢', '救'], clue: '這裡是說打開，想一想，哪一個字的下面是「口」？', explain: '要改成「啟」。打開是「開啟」；「敢」是勇敢的敢。' },
      { id: 'fx-宣', char: '宣', wrong: '宜', sentence: '班長宣布下課了。', options: ['宣', '宜', '宮'], clue: '這裡是說公開告訴大家，想一想，哪一個字的下面是「亘」？', explain: '要改成「宣」。公開告訴大家是「宣布」；「宜」是便宜的宜。' },
      { id: 'fx-選', char: '選', wrong: '遷', sentence: '我們要選一個好隊長。', options: ['選', '遷', '遲'], clue: '這裡是說挑出來，想一想，哪一個字的裡面下面是「共」？', explain: '要改成「選」。挑出來是「選」；「遷」是搬遷的遷。' },
      { id: 'fx-勤', char: '勤', wrong: '動', sentence: '螞蟻很勤勞的搬食物。', options: ['勤', '動', '勸'], clue: '這裡是說努力不偷懶，想一想，哪一個字的左邊是「堇」？', explain: '要改成「勤」。努力不偷懶是「勤勞」；「動」是運動的動。' },
      { id: 'fx-健', char: '健', wrong: '建', sentence: '多吃蔬菜身體健康。', options: ['健', '建', '鍵'], clue: '這裡是說身體好，想一想，哪一個字的左邊是人字旁？', explain: '要改成「健」。身體好是「健康」；「建」是建築的建。' },
      { id: 'fx-厲', char: '厲', wrong: '勵', sentence: '這位魔術師好厲害。', options: ['厲', '勵', '萬'], clue: '這裡是說本領很大，想一想，哪一個字的右邊沒有「力」？', explain: '要改成「厲」。本領很大是「厲害」；「勵」是鼓勵的勵。' },
      { id: 'fx-蝸', char: '蝸', wrong: '鍋', sentence: '蝸牛慢慢的爬上牆。', options: ['蝸', '鍋', '渦'], clue: '這裡是說背著殼的小動物，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蝸」。背著殼的小動物是「蝸牛」；「鍋」是鍋子的鍋。' },
      { id: 'fx-寸', char: '寸', wrong: '才', sentence: '請量一量鞋子的尺寸。', options: ['寸', '才', '寺'], clue: '這裡是說大小長短，想一想，哪一個字是一橫、一豎鉤加一點？', explain: '要改成「寸」。大小長短是「尺寸」；「才」是剛才的才。' },
      { id: 'fx-駱', char: '駱', wrong: '絡', sentence: '駱駝可以好幾天不喝水。', options: ['駱', '絡', '洛'], clue: '這裡是說沙漠裡的動物，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「駱」。沙漠裡的動物是「駱駝」；「絡」是聯絡的絡。' },
      { id: 'fx-駝', char: '駝', wrong: '陀', sentence: '坐姿不正確容易駝背。', options: ['駝', '陀', '蛇'], clue: '這裡是說背彎彎的，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「駝」。背彎彎的是「駝背」；「陀」是陀螺的陀。' },
      { id: 'fx-皺', char: '皺', wrong: '鄒', sentence: '衣服揉成一團，變得好皺。', options: ['皺', '鄒', '雛'], clue: '這裡是說擠成一條一條的紋路，想一想，哪一個字的右邊是「皮」？', explain: '要改成「皺」。擠成紋路是「皺」；「鄒」是一個姓。' },
      { id: 'fx-眉', char: '眉', wrong: '冒', sentence: '他的眉毛彎彎的。', options: ['眉', '冒', '盾'], clue: '這裡是說眼睛上方的毛，想一想，哪一個字的上面像彎彎的毛？', explain: '要改成「眉」。眼睛上方的毛是「眉毛」；「冒」是感冒的冒。' },
      { id: 'fx-艘', char: '艘', wrong: '搜', sentence: '湖上有一艘小船。', options: ['艘', '搜', '瘦'], clue: '這裡是說數船的單位，想一想，哪一個字的左邊是舟字旁？', explain: '要改成「艘」。數船說「一艘」；「搜」是搜尋的搜。' },
      { id: 'fx-艇', char: '艇', wrong: '挺', sentence: '我們坐遊艇出海看海豚。', options: ['艇', '挺', '庭'], clue: '這裡是說小船，想一想，哪一個字的左邊是舟字旁？', explain: '要改成「艇」。玩的小船是「遊艇」；「挺」是挺直的挺。' },
      { id: 'fx-拭', char: '拭', wrong: '試', sentence: '我用毛巾擦拭桌面。', options: ['拭', '試', '式'], clue: '這裡是說用手擦，想一想，哪一個字的左邊是提手旁？', explain: '要改成「拭」。用布擦乾淨是「擦拭」；「試」是考試的試。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿布」是公開告訴大家。', sentence: '老師＿布比賽的結果。', frame: '＿布', options: ['宣', '宜'], answer: '宣', clue: '提示：這個字的下面是「亘」。', explain: '答案是「宣」；「宜」是便宜的宜，下面是「且」。' },
      { id: 's2', meaning: '「便＿」是價錢很低。', sentence: '這枝筆很便＿，只要十元。', frame: '便＿', options: ['宜', '宣'], answer: '宜', clue: '提示：這個字的下面是「且」。', explain: '答案是「宜」；「宣」是宣布的宣，下面是「亘」。' },
      { id: 's3', meaning: '「＿康」是身體好，沒有生病。', sentence: '早睡早起身體＿康。', frame: '＿康', options: ['健', '建'], answer: '健', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「健」；「建」是建築的建，左邊沒有人字旁。' },
      { id: 's4', meaning: '「＿築」是蓋好的房子、大樓。', sentence: '這棟＿築物好高。', frame: '＿築', options: ['建', '健'], answer: '建', clue: '提示：這個字的左邊沒有人字旁。', explain: '答案是「建」；「健」是健康的健，左邊是人字旁。' },
      { id: 's5', meaning: '「＿牛」是背著殼慢慢爬的小動物。', sentence: '＿牛在葉子上慢慢爬。', frame: '＿牛', options: ['蝸', '鍋'], answer: '蝸', clue: '提示：這個字的左邊是虫字旁。', explain: '答案是「蝸」；「鍋」是鍋子的鍋，左邊是金字旁。' },
      { id: 's6', meaning: '「＿子」是用來煮菜的器具。', sentence: '媽媽用＿子煮湯。', frame: '＿子', options: ['鍋', '蝸'], answer: '鍋', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「鍋」；「蝸」是蝸牛的蝸，左邊是虫字旁。' },
      { id: 's7', meaning: '「遊＿」是坐著玩、看風景的小船。', sentence: '我們坐遊＿出海。', frame: '遊＿', options: ['艇', '挺'], answer: '艇', clue: '提示：這個字的左邊是舟字旁。', explain: '答案是「艇」；「挺」是挺直的挺，左邊是提手旁。' },
      { id: 's8', meaning: '「＿直」是站得直直的。', sentence: '站好，把背＿直。', frame: '＿直', options: ['挺', '艇'], answer: '挺', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「挺」；「艇」是遊艇的艇，左邊是舟字旁。' },
      { id: 's9', meaning: '「擦＿」是用布把東西擦乾淨。', sentence: '我用抹布擦＿窗戶。', frame: '擦＿', options: ['拭', '試'], answer: '拭', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「拭」；「試」是考試的試，左邊是言字旁。' },
      { id: 's10', meaning: '「考＿」是用題目檢查學會了沒有。', sentence: '明天要考＿，我要好好複習。', frame: '考＿', options: ['試', '拭'], answer: '試', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「試」；「拭」是擦拭的拭，左邊是提手旁。' },
      { id: 's11', meaning: '「＿勞」是努力做事、不怕辛苦。', sentence: '農夫很＿勞的種田。', frame: '＿勞', options: ['勤', '動'], answer: '勤', clue: '提示：這個字的左邊是「堇」。', explain: '答案是「勤」；「動」是運動的動，左邊是「重」。' },
      { id: 's12', meaning: '「運＿」是跑跑跳跳，讓身體強壯。', sentence: '每天運＿身體好。', frame: '運＿', options: ['動', '勤'], answer: '動', clue: '提示：這個字的左邊是「重」。', explain: '答案是「動」；「勤」是勤勞的勤，左邊是「堇」。' }
    ],
    listen: [
      { id: 'l1', text: '寫出來公開告訴大家的消息。', answer: 0, options: [{ text: '啟事', img: 'notice.png' }, { text: '池塘', img: 'pond.png' }, { text: '遊艇', img: 'yacht.png' }, { text: '寸', img: 'inch.png' }] },
      { id: 'l2', text: '從很多人裡面挑出最好、最適合的。', answer: 0, options: [{ text: '選拔', img: 'select.png' }, { text: '截止', img: 'deadline.png' }, { text: '張貼', img: 'post-notice.png' }, { text: '盡頭', img: 'road-end.png' }] },
      { id: 'l3', text: '很努力，不偷懶。', answer: 0, options: [{ text: '勤奮', img: 'hardworking.png' }, { text: '厲害', img: 'awesome.png' }, { text: '蝸牛', img: 'snail.png' }, { text: '艘', img: 'ship-count.png' }] },
      { id: 'l4', text: '很多人搶著參加，很熱烈。', answer: 0, options: [{ text: '踴躍', img: 'eager.png' }, { text: '皺眉頭', img: 'frown.png' }, { text: '特質', img: 'trait.png' }, { text: '駱駝', img: 'camel.png' }] },
      { id: 'l5', text: '到了某個時間就停下來，不再接受。', answer: 0, options: [{ text: '截止', img: 'deadline.png' }, { text: '宣傳', img: 'announce.png' }, { text: '剛健', img: 'strong.png' }, { text: '池塘', img: 'pond.png' }] },
      { id: 'l6', text: '覺得一定做得到，一點也不擔心。', answer: 0, options: [{ text: '自信滿滿', img: 'confident.png' }, { text: '拭目以待', img: 'wait-and-see.png' }, { text: '張貼', img: 'post-notice.png' }, { text: '寸', img: 'inch.png' }] },
      { id: 'l7', text: '路走到最後、再也沒有的地方。', answer: 0, options: [{ text: '盡頭', img: 'road-end.png' }, { text: '遊艇', img: 'yacht.png' }, { text: '選拔', img: 'select.png' }, { text: '勤奮', img: 'hardworking.png' }] },
      { id: 'l8', text: '擦亮眼睛等著看，表示很期盼結果。', answer: 0, options: [{ text: '拭目以待', img: 'wait-and-see.png' }, { text: '自信滿滿', img: 'confident.png' }, { text: '啟事', img: 'notice.png' }, { text: '駱駝', img: 'camel.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '做什麼（說兩次）', noun: '試一試' },
      pickName: '看圖選一選', pickSay: '看圖，選出要做什麼，說說看。',
      /* 短語一：做什麼（說兩次）＋看（課文的「量量看」，這裡換成自己寫的例子） */
      intro: { example: '聞聞看', img: 'pl-smell.png',
        parts: [{ text: '聞聞', role: '做什麼（說兩次）' }, { text: '看', role: '試一試' }],
        explain: '把一個動作說兩次，後面加上「看」，意思是試著做做看。' },
      pick: [
        { id: 'ph1', img: 'pl-ruler.png', before: '', join: '', noun: '看', ask: '做什麼看', look: '再看看圖片，小朋友拿著尺放在鉛筆旁邊。', options: ['量量', '吃吃', '睡睡', '唱唱'], clue: '提示：用尺可以知道東西有多長。', explain: '答案是「量量」，是「量量看」。' },
        { id: 'ph2', img: 'pl-smell.png', before: '', join: '', noun: '看', ask: '做什麼看', look: '再看看圖片，小朋友把鼻子靠近花朵。', options: ['聞聞', '踢踢', '寫寫', '跳跳'], clue: '提示：用鼻子可以知道香不香。', explain: '答案是「聞聞」，是「聞聞看」。' },
        { id: 'ph3', img: 'pl-taste.png', before: '', join: '', noun: '看', ask: '做什麼看', look: '再看看圖片，小朋友拿著湯匙，準備吃一小口蛋糕。', options: ['嘗嘗', '踢踢', '剪剪', '洗洗'], clue: '提示：吃一小口，就知道好不好吃。', explain: '答案是「嘗嘗」，是「嘗嘗看」。' },
        { id: 'ph4', img: 'pl-touch.png', before: '', join: '', noun: '看', ask: '做什麼看', look: '再看看圖片，小朋友伸手輕輕放在小貓的背上。', options: ['摸摸', '喝喝', '讀讀', '踢踢'], clue: '提示：用手可以知道軟不軟。', explain: '答案是「摸摸」，是「摸摸看」。' },
        { id: 'ph5', img: 'pl-listen.png', before: '', join: '', noun: '看', ask: '做什麼看', look: '再看看圖片，小朋友把貝殼放在耳朵旁邊。', options: ['聽聽', '吃吃', '畫畫', '跑跑'], clue: '提示：用耳朵可以知道有沒有聲音。', explain: '答案是「聽聽」，是「聽聽看」。' },
        { id: 'ph6', img: 'pl-try-shoes.png', before: '', join: '', noun: '看', ask: '做什麼看', look: '再看看圖片，小朋友在鞋店把新鞋子套到腳上。', options: ['穿穿', '喝喝', '聞聞', '唱唱'], clue: '提示：把鞋子套到腳上，才知道合不合腳。', explain: '答案是「穿穿」，是「穿穿看」。' },
        { id: 'ph7', img: 'pl-puzzle.png', before: '', join: '', noun: '看', ask: '做什麼看', look: '再看看圖片，小朋友托著下巴，看著一道難題。', options: ['想想', '吃吃', '跑跑', '洗洗'], clue: '提示：動動腦，就能找到答案。', explain: '答案是「想想」，是「想想看」。' },
        { id: 'ph8', img: 'pl-find.png', before: '', join: '', noun: '看', ask: '做什麼看', look: '再看看圖片，小朋友彎下腰，在沙發下面看來看去。', options: ['找找', '喝喝', '剪剪', '唱唱'], clue: '提示：東西不見了，要仔細的……', explain: '答案是「找找」，是「找找看」。' }
      ],
      say: [],
      /* 第二個短語：怎麼樣＋的＋什麼（課文的「沒有水的沙漠」） */
      phrase2: {
        intro: { example: '沒有水的沙漠', img: 'pq-desert.png',
          parts: [{ text: '沒有水', role: '怎麼樣' }, { text: '的' }, { text: '沙漠', role: '什麼' }],
          explain: '先說怎麼樣，加上「的」，最後說是什麼東西。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-desert.png', before: '', join: '的', noun: '沙漠', ask: '怎麼樣的沙漠', look: '再看看圖片，沙漠乾乾的，一滴水也看不到。', options: ['沒有水', '下大雪', '長滿花', '很多魚'], clue: '提示：沙漠裡乾乾的，少了什麼？', explain: '答案是「沒有水」，完整的短語是「沒有水的沙漠」。' },
          { id: 'p2-pq2', img: 'pq-yacht.png', before: '', join: '的', noun: '遊艇', ask: '怎麼樣的遊艇', look: '再看看圖片，海上有一艘雪白雪白的遊艇。', options: ['白色', '黑色', '紅色', '綠色'], clue: '提示：看看遊艇是什麼顏色。', explain: '答案是「白色」，完整的短語是「白色的遊艇」。' },
          { id: 'p2-pq3', img: 'pq-long-road.png', before: '', join: '的', noun: '路', ask: '怎麼樣的路', look: '再看看圖片，一條路一直延伸到很遠很遠。', options: ['長長', '短短', '圓圓', '甜甜'], clue: '提示：路一直通到很遠的地方。', explain: '答案是「長長」，完整的短語是「長長的路」。' },
          { id: 'p2-pq4', img: 'pq-lotus-pond.png', before: '', join: '的', noun: '池塘', ask: '怎麼樣的池塘', look: '再看看圖片，池塘裡到處都是粉紅色的荷花。', options: ['開滿荷花', '下大雪', '沒有水', '長滿仙人掌'], clue: '提示：池塘裡開了好多花。', explain: '答案是「開滿荷花」，完整的短語是「開滿荷花的池塘」。' },
          { id: 'p2-pq5', img: 'pq-slow-snail.png', before: '', join: '的', noun: '蝸牛', ask: '怎麼樣的蝸牛', look: '再看看圖片，蝸牛一點一點的慢慢往前爬。', options: ['慢吞吞', '跑很快', '會飛', '很高大'], clue: '提示：蝸牛爬得很慢。', explain: '答案是「慢吞吞」，完整的短語是「慢吞吞的蝸牛」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-desert.png', parts: ['沒有水', '的', '沙漠'] },
          { id: 'pq2', img: 'pq-yacht.png', parts: ['白色', '的', '遊艇'] },
          { id: 'pq3', img: 'pq-long-road.png', parts: ['長長', '的', '路'] },
          { id: 'pq4', img: 'pq-lotus-pond.png', parts: ['開滿荷花', '的', '池塘'] },
          { id: 'pq5', img: 'pq-slow-snail.png', parts: ['慢吞吞', '的', '蝸牛'] }
        ]
      },
      words: [
        { word: '堅持', meaning: '遇到困難也不放棄，一直做下去。', img: 'persist.png' },
        { word: '展現', meaning: '把本領或優點表現出來，讓大家看到。', img: 'show-talent.png' }
      ],
      choose: [
        { id: 'pw1', word: '堅持', options: ['他每天堅持跑步，身體越來越好。', '我堅持了一顆蘋果。'], clue: '提示：想一想，「堅持」是不是一直做下去、不放棄？', explain: '第一句用得對：每天跑步不放棄。「堅持了一顆蘋果」說不通。' },
        { id: 'pw2', word: '展現', options: ['才藝表演時，她展現了漂亮的舞姿。', '我展現了一杯水喝。'], clue: '提示：想一想，「展現」是不是把本領表現出來？', explain: '第一句用得對：把跳舞的本領表現出來。喝水不能說「展現」。' }
      ],
      make: [
        { id: 'pm1', word: '堅持', clue: '提示：想想看，你有什麼事一直做、沒有放棄？', model: '我堅持每天練習寫字，字越寫越漂亮。' },
        { id: 'pm2', word: '展現', clue: '提示：想想看，你在什麼時候把本領表現出來？', model: '運動會上，我展現了跳繩的本領。' }
      ]
    },
    pattern: [
      { key: 'bulun', id: 'bl', title: '不論……，總……', img: 'bulun.png',
        meaning: '用「不論」說出不管是什麼情況，再用「總」說出一定會發生的事。',
        examples: ['不論颳風或下雨，郵差叔叔總會把信送到。'],
        match: [
          { id: 'pt-bl-m1', img: 'pt-mail.png', front: '不論颳風或下雨，', options: ['郵差叔叔總會把信送到。', '郵差叔叔都喜歡吃糖果。', '天空總是藍藍的很漂亮。'], clue: '提示：不管天氣怎麼樣，郵差叔叔一定會做什麼？', explain: '答案是「郵差叔叔總會把信送到」：不管什麼天氣，都一定送信。' },
          { id: 'pt-bl-m2', img: 'pt-read-story.png', front: '不論工作多累，', options: ['媽媽總會陪我讀故事。', '媽媽總是先去市場買菜。', '小狗總是趴著呼呼大睡。'], clue: '提示：不管多累，媽媽一定會做什麼？', explain: '答案是「媽媽總會陪我讀故事」：不管多累，都一定陪我。' },
          { id: 'pt-bl-m3', img: 'pt-early-bird.png', front: '不論前一天多晚睡，', options: ['爺爺總是早上五點起床。', '爺爺總是戴著一頂舊帽子。', '月亮總是又大又圓又明亮。'], clue: '提示：不管多晚睡，爺爺一定會怎麼樣？', explain: '答案是「爺爺總是早上五點起床」：不管多晚睡，都一定早起。' }
        ],
        conj: [
          { id: 'pt-bl-c1', full: '不論功課多難，哥哥總會自己想辦法。', img: 'pt-hard-homework.png', sentence: '＿＿功課多難，哥哥＿會自己想辦法。', options: ['不論……，總……', '……因此……', '……反而……'], clue: '提示：不管什麼情況，都一定會發生的事。數數看有幾個空格。', explain: '答案是「不論……，總……」：不管功課多難，哥哥一定自己想辦法。' },
          { id: 'pt-bl-c2', full: '不論走到哪裡，小狗總是跟著我。', img: 'pt-dog-follow.png', sentence: '＿＿走到哪裡，小狗＿是跟著我。', options: ['不論……，總……', '……因此……', '……反而……'], clue: '提示：不管什麼情況，都一定會發生的事。數數看有幾個空格。', explain: '答案是「不論……，總……」：不管走到哪裡，小狗一定跟著。' },
          { id: 'pt-bl-c3', full: '不論輸或贏，他總是笑著和對手握手。', img: 'pt-handshake.png', sentence: '＿＿輸或贏，他＿是笑著和對手握手。', options: ['不論……，總……', '……因此……', '……反而……'], clue: '提示：不管什麼情況，都一定會發生的事。數數看有幾個空格。', explain: '答案是「不論……，總……」：不管輸贏，他一定笑著握手。' }
        ],
        half: [
          { id: 'pt-bl-h1', front: '不論天氣多熱，', clue: '提示：誰一定會做什麼事？記得要說「總」。', model: '爺爺總會去公園散步。' },
          { id: 'pt-bl-h2', front: '不論遇到什麼困難，', clue: '提示：誰一定會怎麼做？記得要說「總」。', model: '我們總要勇敢面對。' }
        ],
        whole: [
          { id: 'pt-bl-w1', clue: '提示：先用「不論」說一種情況，再用「總」說一定會做的事。', model: '不論多忙，爸爸總會陪我吃晚餐。' }
        ] },
      { key: 'zuipa', id: 'zp', title: '最喜歡……，最怕……', img: 'zuipa.png',
        meaning: '用「最喜歡」說出最愛的東西，再用「最怕」說出最害怕的東西。',
        examples: ['小貓最喜歡曬太陽，最怕洗澡。'],
        match: [
          { id: 'pt-zp-m1', img: 'pt-dog-bath.png', front: '小狗最喜歡啃骨頭，', options: ['最怕被帶去洗澡。', '最怕吃肉骨頭。', '最怕天是藍的。'], clue: '提示：小狗喜歡骨頭，那牠最怕什麼？要和喜歡的不一樣喔！', explain: '答案是「最怕被帶去洗澡」：喜歡和怕的是兩件不同的事。' },
          { id: 'pt-zp-m2', img: 'pt-veggie.png', front: '弟弟最喜歡吃西瓜，', options: ['最怕吃苦瓜。', '最怕吃西瓜。', '最怕穿外套。'], clue: '提示：弟弟喜歡西瓜，那他最怕吃什麼？', explain: '答案是「最怕吃苦瓜」：喜歡西瓜，怕苦瓜。' },
          { id: 'pt-zp-m3', img: 'pt-summer.png', front: '我最喜歡夏天去游泳，', options: ['最怕被蚊子咬。', '最怕去游泳。', '最怕吃冰。'], clue: '提示：夏天有什麼讓人害怕的東西？', explain: '答案是「最怕被蚊子咬」：喜歡游泳，怕蚊子咬。' }
        ],
        conj: [
          { id: 'pt-zp-c1', full: '妹妹最喜歡玩積木，最怕打針。', img: 'pt-sister.png', sentence: '妹妹＿＿＿玩積木，＿＿打針。', options: ['最喜歡……，最怕……', '……因此……', '……反而……'], clue: '提示：一個說喜歡，一個說害怕。數數看有幾個空格。', explain: '答案是「最喜歡……，最怕……」：喜歡積木，怕打針。' },
          { id: 'pt-zp-c2', full: '小魚最喜歡清清的水，最怕髒髒的垃圾。', img: 'pt-fish.png', sentence: '小魚＿＿＿清清的水，＿＿髒髒的垃圾。', options: ['最喜歡……，最怕……', '……因此……', '……反而……'], clue: '提示：一個說喜歡，一個說害怕。數數看有幾個空格。', explain: '答案是「最喜歡……，最怕……」：喜歡清水，怕垃圾。' },
          { id: 'pt-zp-c3', full: '哥哥最喜歡踢足球，最怕寫作文。', img: 'pt-soccer.png', sentence: '哥哥＿＿＿踢足球，＿＿寫作文。', options: ['最喜歡……，最怕……', '……因此……', '……反而……'], clue: '提示：一個說喜歡，一個說害怕。數數看有幾個空格。', explain: '答案是「最喜歡……，最怕……」：喜歡足球，怕作文。' }
        ],
        half: [
          { id: 'pt-zp-h1', front: '小貓最喜歡曬太陽，', clue: '提示：小貓最怕什麼？記得要說「最怕」。', model: '最怕洗澡。' },
          { id: 'pt-zp-h2', front: '我最喜歡過年，', clue: '提示：過年的時候，你最怕什麼？記得要說「最怕」。', model: '最怕鞭炮的聲音。' }
        ],
        whole: [
          { id: 'pt-zp-w1', clue: '提示：選一個人或動物，用「最喜歡」和「最怕」說說看。', model: '爸爸最喜歡喝咖啡，最怕看到蟑螂。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把動物或東西寫得像人一樣，會說話、會想事情。', example: '課文裡的蝸牛、駱駝和鵝，都像人一樣說「我……」，介紹自己。',
          show: { sentence: '小蝸牛抬起頭說：「我才不慢呢！」', mark: ['抬起頭說'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '駱駝笑著說：「沙漠是我的家。」', answer: true, mark: ['笑著說'], clue: '提示：駱駝會不會像人一樣笑著說話？', explain: '是擬人：駱駝不會說話，這句把駱駝寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '駱駝在沙漠裡走路。', answer: false, clue: '提示：這句話裡的駱駝，有沒有做人才會做的事？', explain: '不是擬人：駱駝本來就會在沙漠走路。' }
          ],
          pick: [
            { id: 'rh-pe-p1', mark: ['驕傲的說'], options: ['小鵝驕傲的說：「我游得最美！」', '小鵝在池塘游水。'], clue: '提示：哪一句的小鵝像人一樣說話？', explain: '「小鵝驕傲的說」是擬人：鵝不會說話。' },
            { id: 'rh-pe-p2', mark: ['舉手報名'], options: ['小烏龜舉手報名參加比賽。', '小烏龜爬得很慢。'], clue: '提示：烏龜會不會舉手報名？', explain: '「小烏龜舉手報名」是擬人：烏龜不會舉手報名。' },
            { id: 'rh-pe-p3', mark: ['害羞的低下頭'], options: ['向日葵害羞的低下頭。', '向日葵開了黃色的花。', '向日葵像一個小太陽。'], clue: '提示：哪一句的花像人一樣會害羞？', explain: '「向日葵害羞的低下頭」是擬人：花不會害羞。' },
            { id: 'rh-pe-p4', mark: ['大聲宣布'], options: ['公雞大聲宣布：「天亮了！」', '公雞在早上啼叫。', '公雞的冠子紅紅的。'], clue: '提示：哪一句的公雞像人一樣說話？', explain: '「公雞大聲宣布」是擬人：公雞不會說人話。' },
            { id: 'rh-pe-p5', mark: ['皺著眉頭想'], options: ['小松鼠皺著眉頭想：「松果藏在哪裡呢？」', '小松鼠在樹上。', '小松鼠的尾巴像刷子。', '小松鼠吃松果。'], clue: '提示：哪一句的松鼠像人一樣會想事情？', explain: '「小松鼠皺著眉頭想」是擬人：松鼠像人一樣想事情。' },
            { id: 'rh-pe-p6', mark: ['自信的說'], options: ['小兔子自信的說：「我一定會跑第一！」', '小兔子跑得很快。', '小兔子的耳朵長長的。', '小兔子像一團棉花。'], clue: '提示：哪一句的兔子像人一樣說話？', explain: '「小兔子自信的說」是擬人：兔子不會說話。' }
          ] },
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文裡的鵝說，自己游水「像」一艘白色遊艇。',
          show: { sentence: '小鴨子游過池塘，好像一艘黃色的小船。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '駱駝的背像兩座小山。', answer: true, clue: '提示：找找看，句子裡有沒有「像」？有沒有把駱駝的背比成別的東西？', explain: '是譬喻：把駱駝的背比成兩座小山。' },
            { id: 'rh-si-y2', sentence: '駱駝的背上有兩個肉峰。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：只說背上有肉峰，沒有比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['蝸牛的殼像一個小房子。', '蝸牛的殼硬硬的。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「蝸牛的殼像一個小房子」是譬喻：把殼比成小房子。' },
            { id: 'rh-si-p2', options: ['沙漠好像一片金黃色的大海。', '沙漠裡沒有水。'], clue: '提示：找找看，哪一句有「好像」？它把沙漠比成什麼？', explain: '「沙漠好像一片金黃色的大海」是譬喻：把沙漠比成大海。' },
            { id: 'rh-si-p3', options: ['天鵝的脖子像一個問號。', '天鵝的脖子長長的。', '天鵝在湖上睡覺了。'], clue: '提示：哪一句有「像」？它把脖子比成什麼？', explain: '「天鵝的脖子像一個問號」是譬喻：把脖子比成問號。' },
            { id: 'rh-si-p4', options: ['小猴子跳來跳去，好像在盪鞦韆。', '小猴子在樹上。', '小猴子對我說早安。'], clue: '提示：哪一句有「好像」？', explain: '「好像在盪鞦韆」是譬喻：把猴子跳來跳去比成盪鞦韆。' },
            { id: 'rh-si-p5', options: ['獵豹跑得像一陣風。', '獵豹跑得很快。', '獵豹笑著揮揮手。', '獵豹有很多斑點。'], clue: '提示：哪一句有「像」？它把獵豹跑步比成什麼？', explain: '「獵豹跑得像一陣風」是譬喻：把跑步比成一陣風。' },
            { id: 'rh-si-p6', options: ['孔雀的尾巴如同一把美麗的扇子。', '孔雀有長長的尾巴。', '孔雀害羞的躲起來。', '孔雀在動物園。'], clue: '提示：哪一句有「如同」？它把尾巴比成什麼？', explain: '「孔雀的尾巴如同一把美麗的扇子」是譬喻：把尾巴比成扇子。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '小蝸牛挺起胸膛說：「我一點也不慢！」', answer: '擬人', mark: ['挺起胸膛說'], clue: '提示：蝸牛會不會挺起胸膛說話？', explain: '答案是「擬人」：蝸牛像人一樣會說話。' },
        { id: 'rh2', sentence: '池塘裡的青蛙開心的唱著歌。', answer: '擬人', mark: ['開心的唱著歌'], clue: '提示：青蛙有沒有做人才會做的事？', explain: '答案是「擬人」：青蛙像人一樣開心唱歌。' },
        { id: 'rh3', sentence: '白鵝游在水上，像一朵飄動的白雲。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把白鵝比成什麼？', explain: '答案是「譬喻」：把白鵝比成白雲。' },
        { id: 'rh4', sentence: '長長的沙漠好像沒有盡頭的金色地毯。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「好像」？', explain: '答案是「譬喻」：把沙漠比成金色地毯。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S03 = d; }
})(this);

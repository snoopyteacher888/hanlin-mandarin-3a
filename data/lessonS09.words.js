/* 四下（康軒）第 9 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['古今的人們、法國作家、太空人阿姆斯壯', '一位廚師', '一群海盜', '一位農夫'], paras: [2, 3], why: '課文說到愛看星空的人們、寫故事的法國作家，還有登上月球的太空人。' },
      { id: 'wh-shi', key: '事', options: ['人類從夢想到登月，再到計畫太空旅行', '比賽誰跑得快', '學怎麼種菜', '去海邊游泳'], paras: [2, 5], why: '課文一步一步說人類怎麼飛向太空。' },
      { id: 'wh-time', key: '時', options: ['從古時候、一九六九年，一直到未來', '只有昨天', '只有暑假', '只有晚上'], paras: [2, 6], why: '課文從古人的想像說起，說到登月那年，最後說到未來。' },
      { id: 'wh-di', key: '地', options: ['地球、月球和太空', '學校', '動物園', '海底'], paras: [3, 4], why: '人們從地球出發，登上月球，還想去更遠的星球。' },
      { id: 'wh-wu', key: '物', options: ['炮彈、太空船、探測器、飛行器', '鉛筆和橡皮擦', '蛋糕和餅乾', '玩具和衣服'], paras: [2, 5], why: '課文提到想像中的炮彈，還有真的太空船、探測器和飛行器。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['在阿姆斯壯之前，有沒有人踏上別的星球？', '一個人走一步很小，但對全人類代表什麼？'], why: '對他自己只是走了一步，但這是人類第一次踏上別的星球，代表人類有了很大的進步。' },
      qj: { think: ['最後一段說，什麼讓更多人願意投入研究？', '人們為什麼一直努力想去太空？'], why: '人們對太空好奇、很想去，所以願意投入研究，太空旅行才可能成真。' }
    },
    talkChoices: {
      k1: { good: ['我最想去土星，因為我想近看它美麗的光環。', '我最想去月球，因為我想在上面跳得很高。'], bad: ['我想去太空旅行，要穿厚厚的太空衣出發。', '我最喜歡看星星，因為爸爸常帶我去山上看。'], why: '題目問最想去哪裡、為什麼。「穿厚厚的太空衣」沒有說去哪裡；「喜歡看星星」沒有說想去哪一個地方。' },
      k2: { good: ['我會帶相機，因為我想拍下地球的樣子。', '我會帶日記本，因為我想寫下太空的感覺。'], bad: ['我會帶一個大背包，裝得滿滿的再出發。', '我想看太空人，因為他們會在太空中飄。'], why: '題目問帶哪一樣、為什麼。「大背包」沒有說裝哪一樣東西和原因；「看太空人」不是你要帶的東西。' }
    },
    hanzi: [
      { id: 'h-僅', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['堇', 's', '']] }, char: '僅', zhuyin: 'ㄐㄧㄣˇ', radical: '人', strokes: 13, words: ['不僅', '僅有'], say: '僅，僅有的僅', cloze: '＿有', img: 'not-only.png', options: ['僅', '謹', '勤', '饉'], clue: '這個字的左邊是人字旁，右邊是「堇」。', explain: '答案是「僅」；「謹」的左邊是言字旁，「勤」的右邊是「力」，「饉」的左邊是食字旁。', parts: ['亻', '堇'], story: '左邊是人字旁，右邊念起來像這個字。只有一點點、只剩下這些，就是「僅」。', sentence: '這是我僅有的一張郵票。', build: { layout: 'lr', show: ['？', '堇'], answer: '亻', options: ['亻', '言', '食', '木'], clue: '想一想：左邊是和人有關的部首，是哪一個？' } },
      { id: 'h-號', combo: { layout: 'lr', parts: [['号', 'm', '大聲喊'], ['虎', 's', '']] }, char: '號', zhuyin: 'ㄏㄠˋ', radical: '虍', strokes: 13, words: ['阿波羅十一號', '號碼'], say: '號，號碼的號', cloze: '＿碼', img: 'apollo.png', options: ['號', '虎', '呼', '豪'], clue: '這個字的左邊是「号」，右邊是「虎」。', explain: '答案是「號」；「虎」的左邊沒有「号」，「呼」的左邊是口字旁，「豪」的上面是「高」的頭。', parts: ['号', '虎'], story: '左邊的「号」是大聲喊，右邊像老虎大聲吼。大聲叫出名字，後來也用來排順序，像「一號、二號」。', sentence: '請記下我的電話號碼。' },
      { id: 'h-姆', combo: { layout: 'lr', parts: [['女', 'm', '女人'], ['母', 's', '']] }, char: '姆', zhuyin: 'ㄇㄨˇ', radical: '女', strokes: 8, words: ['阿姆斯壯', '保姆'], say: '姆，保姆的姆', cloze: '保＿', img: 'armstrong.png', options: ['姆', '母', '拇', '姥'], clue: '這個字的左邊是女字旁，右邊是「母」。', explain: '答案是「姆」；「母」的左邊沒有東西，「拇」的左邊是提手旁，「姥」的右邊是「老」。', parts: ['女', '母'], story: '左邊是女字旁，右邊的「母」念起來像這個字。幫忙照顧小孩的婦人，叫「保姆」。', sentence: '保姆每天照顧小嬰兒。', build: { layout: 'lr', show: ['？', '母'], answer: '女', options: ['女', '扌', '木', '亻'], clue: '想一想：照顧孩子的婦人，左邊放什麼部首？' } },
      { id: 'h-斯', combo: { layout: 'lr', parts: [['其', 's', ''], ['斤', 'm', '斧頭']] }, char: '斯', zhuyin: 'ㄙ', radical: '斤', strokes: 12, words: ['阿姆斯壯', '斯文'], say: '斯，斯文的斯', cloze: '＿文', img: 'cw-polite.png', options: ['斯', '期', '欺', '旗'], clue: '這個字的左邊是「其」，右邊是「斤」。', explain: '答案是「斯」；「期」的右邊是「月」，「欺」的右邊是「欠」，「旗」的左邊是「方」。', parts: ['其', '斤'], story: '右邊的「斤」像一把斧頭，左邊的「其」念起來有點像這個字。現在常用在外國人名字裡，也有「斯文」這個詞。', sentence: '他說話很斯文。', build: { layout: 'lr', show: ['其', '？'], answer: '斤', options: ['斤', '月', '欠', '方'], clue: '想一想：古時候砍木頭的斧頭，右邊放哪一個？' } },
      { id: 'h-仍', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['乃', 's', '']] }, char: '仍', zhuyin: 'ㄖㄥˊ', radical: '人', strokes: 4, words: ['仍', '仍然'], say: '仍，仍然的仍', cloze: '＿然', img: 'still.png', options: ['仍', '扔', '奶', '乃'], clue: '這個字的左邊是人字旁，右邊是「乃」。', explain: '答案是「仍」；「扔」的左邊是提手旁，「奶」的左邊是女字旁，「乃」的左邊沒有東西。', parts: ['亻', '乃'], story: '左邊是人字旁，右邊的「乃」念起來有點像這個字。和以前一樣、還是這樣，就是「仍然」。', sentence: '下雨了，他仍然出門跑步。', build: { layout: 'lr', show: ['？', '乃'], answer: '亻', options: ['亻', '扌', '女', '木'], clue: '想一想：左邊是和人有關的部首，是哪一個？' } },
      { id: 'h-津', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['聿', 's', '']] }, char: '津', zhuyin: 'ㄐㄧㄣ', radical: '水', strokes: 9, words: ['津津樂道', '津貼'], say: '津，津貼的津', cloze: '＿貼', img: 'talk-happily.png', options: ['津', '律', '健', '建'], clue: '這個字的左邊是三點水，右邊是「聿」。', explain: '答案是「津」；「律」的左邊是雙人旁，「健」的左邊是人字旁，「建」的外面是「廴」。', parts: ['氵', '聿'], story: '左邊是三點水，和水有關。很久以前指渡河的地方，也指嘴裡的口水；吃得很香叫「津津有味」。', sentence: '爸爸公司每個月有交通津貼。', build: { layout: 'lr', show: ['？', '聿'], answer: '氵', options: ['氵', '彳', '亻', '木'], clue: '想一想：渡河的地方和什麼有關？左邊放這個部首。' } },
      { id: 'h-嘗', combo: { layout: 'tb', parts: [['尚', 's', ''], ['旨', 'm', '美味']] }, char: '嘗', zhuyin: 'ㄔㄤˊ', radical: '口', strokes: 14, words: ['嘗試', '品嘗'], say: '嘗，品嘗的嘗', cloze: '品＿', img: 'try.png', options: ['嘗', '賞', '常', '堂'], clue: '這個字的上面是「尚」，下面是「旨」。', explain: '答案是「嘗」；「賞」的下面是「貝」，「常」的下面是「巾」，「堂」的下面是「土」。', parts: ['尚', '旨'], story: '下面的「旨」是好吃的味道，上面念起來像這個字。用嘴巴試試味道，就是「嘗」；試試看也叫「嘗試」。', sentence: '請你品嘗我做的蛋糕。', build: { layout: 'tb', show: ['尚', '？'], answer: '旨', options: ['旨', '貝', '巾', '土'], clue: '想一想：和美味有關的部件，下面放哪一個？' } },
      { id: 'h-試', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['式', 's', '']] }, char: '試', zhuyin: 'ㄕˋ', radical: '言', strokes: 13, words: ['嘗試', '考試'], say: '試，考試的試', cloze: '考＿', img: 'cw-exam.png', options: ['試', '式', '拭', '軾'], clue: '這個字的左邊是言字旁，右邊是「式」。', explain: '答案是「試」；「式」的左邊沒有東西，「拭」的左邊是提手旁，「軾」的左邊是車字旁。', parts: ['言', '式'], story: '左邊是言字旁，右邊的「式」念起來像這個字。用說的、寫的來看會不會，就是「考試」。', sentence: '明天要考試了。', build: { layout: 'lr', show: ['？', '式'], answer: '言', options: ['言', '扌', '車', '木'], clue: '想一想：考的時候要回答問題，左邊放什麼部首？' } },
      { id: 'h-測', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['則', 's', '']] }, char: '測', zhuyin: 'ㄘㄜˋ', radical: '水', strokes: 12, words: ['探測器', '測量'], say: '測，測量的測', cloze: '＿量', img: 'probe.png', options: ['測', '側', '廁', '則'], clue: '這個字的左邊是三點水，右邊是「則」。', explain: '答案是「測」；「側」的左邊是人字旁，「廁」的外面是「广」，「則」的左邊沒有東西。', parts: ['氵', '則'], story: '左邊是三點水，右邊的「則」念起來有點像這個字。很久以前是量水有多深，現在量東西有多長多大，都叫「測量」。', sentence: '我們用尺測量桌子的長度。', build: { layout: 'lr', show: ['？', '則'], answer: '氵', options: ['氵', '亻', '广', '木'], clue: '想一想：古時候量河有多深，左邊放什麼部首？' } },
      { id: 'h-署', combo: { layout: 'tb', parts: [['罒', 'm', '網'], ['者', 's', '']] }, char: '署', zhuyin: 'ㄕㄨˇ', radical: '网', strokes: 14, words: ['太空總署', '簽署'], say: '署，簽署的署', cloze: '簽＿', img: 'space-agency.png', options: ['署', '暑', '薯', '曙'], clue: '這個字的上面是「罒」，下面是「者」。', explain: '答案是「署」；「暑」的上面是「日」，「薯」的上面是草字頭，「曙」的左邊是日字旁。', parts: ['罒', '者'], story: '上面的「罒」像一張網，下面的「者」念起來有點像這個字。辦公的單位叫「署」，寫上名字也叫「簽署」。', sentence: '兩國的代表簽署了合約。', build: { layout: 'tb', show: ['？', '者'], answer: '罒', options: ['罒', '日', '艹', '雨'], clue: '想一想：上面像一張網的部件，放哪一個？' } },
      { id: 'h-億', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['意', 's', '']] }, char: '億', zhuyin: 'ㄧˋ', radical: '人', strokes: 15, words: ['十八億', '億萬'], say: '億，億萬的億', cloze: '＿萬', img: 'huge-number.png', options: ['億', '意', '憶', '臆'], clue: '這個字的左邊是人字旁，右邊是「意」。', explain: '答案是「億」；「意」的左邊沒有東西，「憶」的左邊是豎心旁，「臆」的左邊是肉字旁。', parts: ['亻', '意'], story: '左邊是人字旁，右邊的「意」念起來像這個字。一萬個一萬，非常大的數目，就是「億」。', sentence: '天上的星星有億萬顆。', build: { layout: 'lr', show: ['？', '意'], answer: '亻', options: ['亻', '忄', '月', '言'], clue: '想一想：多得數不清的人，左邊放什麼部首？' } },
      { id: 'h-翁', combo: { layout: 'tb', parts: [['公', 's', ''], ['羽', 'm', '羽毛']] }, char: '翁', zhuyin: 'ㄨㄥ', radical: '羽', strokes: 10, words: ['大富翁', '老翁'], say: '翁，老翁的翁', cloze: '老＿', img: 'rich-man.png', options: ['翁', '翅', '習', '扇'], clue: '這個字的上面是「公」，下面是「羽」。', explain: '答案是「翁」；「翅」的左邊是「支」，「習」的下面是「白」，「扇」的上面是「戶」。', parts: ['公', '羽'], story: '下面是「羽」，很久以前指鳥脖子上的毛，上面的「公」念起來有點像這個字。後來用來叫年紀大的老先生。', sentence: '一位白髮老翁坐在河邊釣魚。', build: { layout: 'tb', show: ['公', '？'], answer: '羽', options: ['羽', '心', '木', '皿'], clue: '想一想：很久以前指鳥脖子上的毛，下面放什麼部首？' } },
      { id: 'h-嚮', combo: { layout: 'tb', parts: [['鄉', 's', ''], ['向', 'm', '方向']] }, char: '嚮', zhuyin: 'ㄒㄧㄤˋ', radical: '口', strokes: 19, words: ['嚮往', '嚮導'], say: '嚮，嚮導的嚮', cloze: '＿導', img: 'yearn.png', options: ['嚮', '響', '饗', '鄉'], clue: '這個字的上面是「鄉」，下面是「向」。', explain: '答案是「嚮」；「響」的下面是「音」，「饗」的下面是「食」，「鄉」的下面沒有東西。', parts: ['鄉', '向'], story: '下面的「向」是朝著某個方向，上面的「鄉」念起來像這個字。心朝著某個地方很想去，就是「嚮往」。', sentence: '嚮導帶我們爬上山頂。', build: { layout: 'tb', show: ['鄉', '？'], answer: '向', options: ['向', '音', '食', '口'], clue: '想一想：表示朝著某一邊的部件，下面放哪一個？' } },
      { id: 'h-引', combo: { type: '會意字', pict: '左邊是一把弓，右邊一豎像被拉開的弓弦，表示把弓拉開。' }, char: '引', zhuyin: 'ㄧㄣˇ', radical: '弓', strokes: 4, words: ['吸引', '引起'], say: '引，引起的引', cloze: '＿起', img: 'attract.png', options: ['引', '弘', '弔', '弓'], clue: '這個字的左邊是「弓」，右邊是一豎。', explain: '答案是「引」；「弘」的右邊是「厶」，「弔」的中間是一豎穿過去，「弓」的右邊沒有東西。', parts: ['弓', '丨'], story: '左邊是弓，右邊一豎像拉開的弦。把弓拉開，就是「引」；把人拉過來、帶過來，也叫「引」。', sentence: '這個問題引起大家的興趣。' },
      { id: 'h-催', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['崔', 's', '']] }, char: '催', zhuyin: 'ㄘㄨㄟ', radical: '人', strokes: 13, words: ['催生', '催促'], say: '催，催促的催', cloze: '＿促', img: 'bring-about.png', options: ['催', '摧', '崔', '璀'], clue: '這個字的左邊是人字旁，右邊是「崔」。', explain: '答案是「催」；「摧」的左邊是提手旁，「崔」的左邊沒有東西，「璀」的左邊是玉字旁。', parts: ['亻', '崔'], story: '左邊是人字旁，右邊的「崔」念起來像這個字。叫別人快一點，就是「催」。', sentence: '媽媽催促我快點起床。', build: { layout: 'lr', show: ['？', '崔'], answer: '亻', options: ['亻', '扌', '山', '王'], clue: '想一想：叫別人快一點的是誰？左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-不僅', cloze: true, clozeOptions: ['不僅', '因為', '如果', '所以'], word: '不僅', meaning: '除了這個以外，還有別的。', example: '他＿＿會唱歌，也會跳舞。', img: 'not-only.png', options: ['不僅', '嚮往', '炮彈', '探索'] },
      { id: 'v-天馬行空', cloze: true, clozeOptions: ['天馬行空', '一成不變', '死氣沉沉', '規規矩矩'], word: '天馬行空', meaning: '想法自由奔放，沒有限制。', example: '弟弟畫的城堡會飛，真是＿＿＿＿。', img: 'wild-imagination.png', options: ['天馬行空', '仍', '催生', '登陸'] },
      { id: 'v-炮彈', cloze: true, clozeOptions: ['炮彈', '棉花', '枕頭', '羽毛'], word: '炮彈', meaning: '從大砲裡射出去的圓形重物。', example: '古代城牆上擺著大砲和＿＿。', img: 'cannonball.png', options: ['炮彈', '吸引', '大富翁', '嘗試'] },
      { id: 'v-登陸', cloze: true, clozeOptions: ['登陸', '睡覺', '迷路', '跌倒'], word: '登陸', meaning: '從船或太空船走到地面上。', example: '颱風明天會在東部＿＿。', img: 'landing.png', options: ['登陸', '不可思議', '探測器', '不僅'] },
      { id: 'v-阿波羅十一號', cloze: true, clozeOptions: ['阿波羅十一號', '臺灣高鐵', '小黃公車', '紅色跑車'], word: '阿波羅十一號', meaning: '美國的太空船，最早載人登上月球。', example: '＿＿＿＿＿＿載著太空人飛向月球。', img: 'apollo.png', options: ['阿波羅十一號', '太空總署', '成千上萬', '嚮往'] },
      { id: 'v-阿姆斯壯', cloze: true, clozeOptions: ['阿姆斯壯', '一位廚師', '一位農夫', '一位老師'], word: '阿姆斯壯', meaning: '最早踏上月球的美國太空人。', example: '＿＿＿＿在月球上留下了腳印。', img: 'armstrong.png', options: ['阿姆斯壯', '天馬行空', '十八億', '催生'] },
      { id: 'v-仍', cloze: true, clozeOptions: ['仍', '才', '剛', '已'], word: '仍', meaning: '還是、依然。', example: '過了好多年，這座橋＿很堅固。', img: 'still.png', options: ['仍', '炮彈', '拭目以待', '探索'] },
      { id: 'v-津津樂道', cloze: true, clozeOptions: ['津津樂道', '不聞不問', '閉口不談', '早就忘記'], word: '津津樂道', meaning: '很有興趣的一直談論。', example: '那場精采的比賽，大家到現在還＿＿＿＿。', img: 'talk-happily.png', options: ['津津樂道', '登陸', '吸引', '不僅'] },
      { id: 'v-嘗試', cloze: true, clozeOptions: ['嘗試', '放棄', '拒絕', '逃避'], word: '嘗試', meaning: '動手做做看，看行不行。', example: '我＿＿用新方法做蛋糕。', img: 'try.png', options: ['嘗試', '阿姆斯壯', '大富翁', '仍'] },
      { id: 'v-探測器', cloze: true, clozeOptions: ['探測器', '電冰箱', '洗衣機', '吹風機'], word: '探測器', meaning: '送到宇宙去收集資料的機械。', example: '＿＿＿傳回了火星表面的照片。', img: 'probe.png', options: ['探測器', '津津樂道', '炮彈', '嚮往'] },
      { id: 'v-太空總署', cloze: true, clozeOptions: ['太空總署', '動物園', '圖書館', '游泳池'], word: '太空總署', meaning: '負責研究和發射火箭的政府單位。', example: '美國＿＿＿＿宣布要再送人上月球。', img: 'space-agency.png', options: ['太空總署', '嘗試', '天馬行空', '催生'] },
      { id: 'v-十八億', cloze: true, clozeOptions: ['十八億', '十八元', '十八顆', '十八公分'], word: '十八億', meaning: '非常大的數目，是一萬萬的將近二倍。', example: '太空旅行的旅費大約要＿＿＿元。', img: 'huge-number.png', options: ['十八億', '探測器', '不僅', '登陸'] },
      { id: 'v-不可思議', cloze: true, clozeOptions: ['不可思議', '平淡無奇', '理所當然', '普普通通'], word: '不可思議', meaning: '奇妙得讓人難以想像、無法理解。', example: '魔術師讓兔子消失了，真是＿＿＿＿。', img: 'unbelievable.png', options: ['不可思議', '仍', '阿波羅十一號', '吸引'] },
      { id: 'v-大富翁', cloze: true, clozeOptions: ['大富翁', '小嬰兒', '窮光蛋', '老乞丐'], word: '大富翁', meaning: '非常有錢的人。', example: '那位＿＿＿捐了很多錢蓋學校。', img: 'rich-man.png', options: ['大富翁', '太空總署', '探索', '嘗試'] },
      { id: 'v-拭目以待', cloze: true, clozeOptions: ['拭目以待', '不聞不問', '毫不在意', '馬上離開'], word: '拭目以待', meaning: '擦亮眼睛等著看結果。', example: '新的太空船能不能成功，大家都＿＿＿＿。', img: 'wait-and-see.png', options: ['拭目以待', '十八億', '炮彈', '津津樂道'] },
      { id: 'v-嚮往', cloze: true, clozeOptions: ['嚮往', '討厭', '害怕', '忘記'], word: '嚮往', meaning: '心裡很想去、很想要。', example: '她很＿＿到海邊的小鎮生活。', img: 'yearn.png', options: ['嚮往', '不可思議', '登陸', '阿姆斯壯'] },
      { id: 'v-吸引', cloze: true, clozeOptions: ['吸引', '趕走', '嚇跑', '推開'], word: '吸引', meaning: '讓人很想靠近、很感興趣。', example: '花的香味＿＿了很多蝴蝶。', img: 'attract.png', options: ['吸引', '大富翁', '天馬行空', '仍'] },
      { id: 'v-催生', cloze: true, clozeOptions: ['催生', '阻止', '破壞', '忘記'], word: '催生', meaning: '幫助新的事物早一點出現。', example: '大家的努力＿＿了這座新的圖書館。', img: 'bring-about.png', options: ['催生', '拭目以待', '探測器', '不僅'] },
      { id: 'v-成千上萬', cloze: true, clozeOptions: ['成千上萬', '寥寥無幾', '一個也沒有', '只有兩三'], word: '成千上萬', meaning: '數量非常多。', example: '廣場上聚集了＿＿＿＿的人。', img: 'thousands.png', options: ['成千上萬', '嚮往', '嘗試', '炮彈'] },
      { id: 'v-探索', cloze: true, clozeOptions: ['探索', '睡覺', '發呆', '偷懶'], word: '探索', meaning: '到不知道的地方尋找、研究。', example: '科學家到深海＿＿神祕的生物。', img: 'explore-space.png', options: ['探索', '吸引', '十八億', '登陸'] }
    ],
    charwords: [
      { id: 'cw-僅', char: '僅', img: 'cw-last-stamp.png', charMeaning: '只有。', word: '僅有', meaning: '只有這麼多。', example: '這是我＿＿的一顆糖。', options: ['僅有', '號碼', '保姆', '測量'] },
      { id: 'cw-號', char: '號', img: 'cw-phone-number.png', charMeaning: '排順序的數字。', word: '號碼', meaning: '用來分辨的一串數字。', example: '請寫下你的電話＿＿。', options: ['號碼', '僅有', '斯文', '老翁'] },
      { id: 'cw-姆', char: '姆', img: 'cw-nanny.png', charMeaning: '照顧孩子的婦人。', word: '保姆', meaning: '幫忙照顧小孩的人。', example: '＿＿推著嬰兒車去公園。', options: ['保姆', '仍然', '品嘗', '引起'] },
      { id: 'cw-斯', char: '斯', img: 'cw-polite.png', charMeaning: '常用在外國名字裡。', word: '斯文', meaning: '說話做事有禮貌、很溫和。', example: '哥哥說話很＿＿，大家都喜歡他。', options: ['斯文', '津貼', '考試', '嚮導'] },
      { id: 'cw-仍', char: '仍', img: 'cw-run-in-rain.png', charMeaning: '還是。', word: '仍然', meaning: '跟以前一樣，沒有改變。', example: '雖然下雨，運動會＿＿照常舉行。', options: ['仍然', '保姆', '簽署', '催促'] },
      { id: 'cw-津', char: '津', img: 'cw-allowance.png', charMeaning: '補助。', word: '津貼', meaning: '工作薪水以外，另外發的補助錢。', example: '公司發給員工交通＿＿。', options: ['津貼', '斯文', '億萬', '測量'] },
      { id: 'cw-嘗', char: '嘗', img: 'cw-taste-cake.png', charMeaning: '試味道。', word: '品嘗', meaning: '慢慢吃，仔細感覺味道。', example: '請大家＿＿這道新菜。', options: ['品嘗', '考試', '號碼', '老翁'] },
      { id: 'cw-試', char: '試', img: 'cw-exam.png', charMeaning: '試試看。', word: '考試', meaning: '用題目檢查學會了沒有。', example: '明天數學＿＿，我要好好準備。', options: ['考試', '品嘗', '嚮導', '僅有'] },
      { id: 'cw-測', char: '測', img: 'cw-ruler.png', charMeaning: '量。', word: '測量', meaning: '用工具量出長短、大小或多少。', example: '護士幫我＿＿身高。', options: ['測量', '簽署', '引起', '保姆'] },
      { id: 'cw-署', char: '署', img: 'cw-sign.png', charMeaning: '寫上名字。', word: '簽署', meaning: '在文件上寫自己的名字，表示同意。', example: '爸爸在聯絡簿上＿＿名字。', options: ['簽署', '測量', '仍然', '催促'] },
      { id: 'cw-億', char: '億', img: 'cw-starry-sky.png', charMeaning: '一萬個一萬。', word: '億萬', meaning: '數不清的多。', example: '宇宙裡有＿＿顆星星。', options: ['億萬', '老翁', '津貼', '號碼'] },
      { id: 'cw-翁', char: '翁', img: 'cw-old-fisherman.png', charMeaning: '老先生。', word: '老翁', meaning: '年紀很大的老先生。', example: '一位＿＿坐在河邊釣魚。', options: ['老翁', '億萬', '品嘗', '斯文'] },
      { id: 'cw-嚮', char: '嚮', img: 'cw-guide.png', charMeaning: '朝向。', word: '嚮導', meaning: '帶路的人。', example: '＿＿帶我們走進森林。', options: ['嚮導', '引起', '考試', '僅有'] },
      { id: 'cw-引', char: '引', img: 'cw-curious-kids.png', charMeaning: '帶過來。', word: '引起', meaning: '讓某件事發生。', example: '奇怪的聲音＿＿了大家的注意。', options: ['引起', '嚮導', '保姆', '津貼'] },
      { id: 'cw-催', char: '催', img: 'cw-wake-up.png', charMeaning: '叫人快一點。', word: '催促', meaning: '一直叫別人趕快。', example: '媽媽＿＿我快點出門。', options: ['催促', '仍然', '號碼', '億萬'] }
    ],
    idioms: [
      { id: 'i-絕無僅有', situationImg: 'id-rare-stone.png',
        anim: {
          fix: { a: { k2: ['👧', 13, 62, 12], k3: ['👦', 84, 60, 13] }, s: { 3: [['in', 'kid'], ['in', 'k2'], ['in', 'k3'], ['wig', 'kid'], ['wig', 'k2'], ['wig', 'k3']] } },
          bg: 'room', a: { kid: ['🧒', 30, 60, 15], gem: ['💎', 62, 55, 13], star: ['✨', 62, 30, 10] },
          s: [['博物館裡展出一顆寶石。', [['pop', 'gem']]],
            ['它會發出七種顏色的光。', [['pop', 'star'], ['spin', 'gem']]],
            ['全世界只有這一顆，大家都看呆了。', [['in', 'kid'], ['jump', 'kid']]]] },
        idiom: '絕無僅有', char: '僅', meaning: '只有這一個，非常少見。', example: '這種會發光的花，在世界上絕無僅有。', situation: '博物館展出一顆會發七色光的寶石，全世界只有這一顆。',
        fill: { options: ['這張郵票全世界只有一張，真是＿＿＿＿。', '這種鉛筆每家文具店都有，一點也不＿＿＿＿。'], clue: '提示：哪一句是說非常少見、只有一個？', explain: '第一句用得對：全世界只有一張。第二句到處都有，正好相反。' } },
      { id: 'i-津津有味', situationImg: 'id-yummy.png',
        anim: {
          fix: { a: { m: ['👩', 86, 58, 14] }, s: { 1: [['bob', 'm'], ['pop', 'bowl']] } },
          bg: 'home', a: { kid: ['😋', 40, 60, 15], bowl: ['🍜', 62, 64, 12] },
          s: [['媽媽煮了一碗牛肉麵。', [['pop', 'bowl']]],
            ['弟弟一口接一口的吃。', [['in', 'kid'], ['bob', 'kid']]],
            ['吃得好香，連湯都喝光了。', [['jump', 'kid'], ['fall', 'bowl']]]] },
        idiom: '津津有味', char: '津', meaning: '吃得很香，也形容做事很有興趣。', example: '他把故事書看得津津有味。', situation: '弟弟一口接一口的吃牛肉麵，吃得好香，連湯都喝光了。',
        fill: { options: ['妹妹看卡通看得＿＿＿＿，捨不得關電視。', '這道菜太難吃了，沒有人吃得＿＿＿＿。'], clue: '提示：哪一句是說很有興趣、很享受？', explain: '第一句用得對：妹妹看得很開心。第二句菜很難吃，不會吃得很香。' } },
      { id: 'i-臥薪嘗膽', situationImg: 'id-hard-work.png',
        anim: {
          fix: { a: { cup: ['🏆', 40, 26, 11] }, s: { 3: [['in', 'cup'], ['jump', 'kid']] } },
          bg: 'night', a: { kid: ['🧑', 40, 60, 15], book: ['📖', 62, 64, 12], moon: ['🌙', 80, 20, 11] },
          s: [['他第一次比賽輸了。', [['in', 'kid'], ['bow', 'kid']]],
            ['從那天起，他每天練到很晚。', [['pop', 'moon'], ['pop', 'book'], ['bob', 'kid']]],
            ['一年後，他終於贏得冠軍。', [['jump', 'kid']]]] },
        idiom: '臥薪嘗膽', char: '嘗', meaning: '睡在柴草上、嘗苦膽，比喻吃苦努力，不忘記失敗，等待成功。', example: '他輸了比賽後臥薪嘗膽，隔年拿到冠軍。', situation: '他第一次比賽輸了，從此每天苦練到很晚，一年後終於贏得冠軍。',
        fill: { options: ['輸了比賽後，他＿＿＿＿，每天苦練。', '他輸了以後就不再練習，整天玩樂，一點也不＿＿＿＿。'], clue: '提示：哪一句是說吃苦努力、不忘失敗？', explain: '第一句用得對：輸了以後每天苦練。第二句整天玩樂，正好相反。' } },
      { id: 'i-牛刀小試', situationImg: 'id-show-skill.png',
        anim: {
          fix: { a: { k2: ['👧', 13, 62, 12], k3: ['👦', 56, 62, 12] }, s: { 3: [['in', 'k2'], ['in', 'k3'], ['jump', 'kid'], ['jump', 'k2'], ['jump', 'k3']] } },
          bg: 'school', a: { kid: ['🧒', 35, 60, 15], ball: ['🏀', 60, 45, 11], hoop: ['🥅', 80, 35, 13] },
          s: [['新同學說他很會打籃球。', [['in', 'kid'], ['pop', 'hoop']]],
            ['他拿起球，隨手一投。', [['pop', 'ball'], ['mv', 'ball', 78, 35]]],
            ['球進了！大家都說他真厲害。', [['jump', 'kid']]]] },
        idiom: '牛刀小試', char: '試', meaning: '有很大的本領，先在小事上試一試。', example: '他牛刀小試，就做出一桌好菜。', situation: '很會打籃球的新同學隨手一投，球就進了，大家都說厲害。',
        fill: { options: ['廚師只是＿＿＿＿，就煮出一道好菜。', '他第一次拿畫筆，什麼都不會，說不上＿＿＿＿。'], clue: '提示：哪一句是說有本領的人先小小露一手？', explain: '第一句用得對：廚師隨手就做出好菜。第二句什麼都不會，沒有本領可試。' } },
      { id: 'i-變幻莫測', situationImg: 'id-weather-change.png',
        anim: {
          fix: { a: { k2: ['👧', 34, 68, 12], k3: ['👦', 66, 68, 12] }, s: { 3: [['out', 'rain'], ['out', 'cloud'], ['in', 'sun'], ['wig', 'kid'], ['wig', 'k2'], ['wig', 'k3']] } },
          bg: 'sky', a: { sun: ['☀️', 30, 25, 13], cloud: ['☁️', 60, 25, 13], rain: ['🌧️', 60, 40, 12], kid: ['😮', 50, 68, 13] },
          s: [['早上還是大太陽。', [['pop', 'sun'], ['in', 'kid']]],
            ['一下子烏雲飄過來，下起大雨。', [['in', 'cloud'], ['pop', 'rain'], ['out', 'sun']]],
            ['沒多久又放晴了，大家都猜不透。', [['out', 'rain'], ['in', 'sun'], ['shake', 'kid']]]] },
        idiom: '變幻莫測', char: '測', meaning: '變化很多又很快，讓人猜不到。', example: '山上的天氣變幻莫測，要記得帶雨衣。', situation: '早上大太陽，一下子下大雨，沒多久又放晴，大家都猜不透。',
        fill: { options: ['太空裡的星雲＿＿＿＿，每天看都不一樣。', '這條路每天都一樣，一點也不＿＿＿＿。'], clue: '提示：哪一句是說變化很多、猜不到？', explain: '第一句用得對：星雲每天都不一樣。第二句每天都一樣，正好相反。' } },
      { id: 'i-塞翁失馬', situationImg: 'id-blessing.png',
        anim: {
          fix: { a: { n1: ['👩', 50, 60, 13], n2: ['👦', 11, 62, 12] }, s: { 2: [['in', 'n1'], ['in', 'n2'], ['bow', 'n1'], ['bow', 'n2'], ['mood', 'man', 'happy']] } },
          bg: 'farm', a: { man: ['👴', 30, 60, 15], horse: ['🐎', 65, 62, 14], horse2: ['🐴', 85, 62, 13] },
          s: [['老爺爺的馬跑走了。', [['in', 'man'], ['in', 'horse'], ['out', 'horse']]],
            ['大家都替他難過，他卻一點也不擔心。', [['bob', 'man']]],
            ['沒多久，馬回來了，還帶回另一匹好馬。', [['in', 'horse'], ['in', 'horse2'], ['jump', 'man']]]] },
        idiom: '塞翁失馬', char: '翁', meaning: '老翁丟了馬，後來反而得到更多，比喻壞事也可能變成好事。', example: '沒趕上公車，卻遇到老朋友，真是塞翁失馬。', situation: '老爺爺的馬跑走了，沒多久馬回來，還帶回另一匹好馬。',
        fill: { options: ['他沒選上隊長，反而有時間學畫畫，真是＿＿＿＿。', '他考試考了一百分，一直都很順利，不是＿＿＿＿。'], clue: '提示：哪一句是說壞事後來變成好事？', explain: '第一句用得對：沒選上反而有時間學畫。第二句一直都很順利，沒有壞事變好事。' } }
    ],
    fix: [
      { id: 'fx-僅', char: '僅', wrong: '謹', sentence: '冰箱裡僅剩一顆蛋。', options: ['僅', '謹', '勤'], clue: '這裡是說只有，想一想，哪一個字的左邊是人字旁？', explain: '要改成「僅」。只有是「僅」；「謹」是謹慎的謹。' },
      { id: 'fx-號', char: '號', wrong: '虎', sentence: '請按照號碼排隊。', options: ['號', '虎', '呼'], clue: '這裡是說排順序的數字，想一想，哪一個字的左邊是「号」？', explain: '要改成「號」。排順序的數字是「號」；「虎」是老虎的虎。' },
      { id: 'fx-姆', char: '姆', wrong: '拇', sentence: '保姆抱著小嬰兒。', options: ['姆', '拇', '母'], clue: '這裡是說照顧小孩的人，想一想，哪一個字的左邊是女字旁？', explain: '要改成「姆」。照顧小孩的人是「保姆」；「拇」是拇指的拇。' },
      { id: 'fx-斯', char: '斯', wrong: '期', sentence: '他是一個斯文的人。', options: ['斯', '期', '欺'], clue: '這裡是說溫和有禮，想一想，哪一個字的右邊是「斤」？', explain: '要改成「斯」。溫和有禮是「斯文」；「期」是星期的期。' },
      { id: 'fx-仍', char: '仍', wrong: '扔', sentence: '天黑了，他仍在練球。', options: ['仍', '扔', '奶'], clue: '這裡是說還是，想一想，哪一個字的左邊是人字旁？', explain: '要改成「仍」。還是是「仍」；「扔」是扔球的扔。' },
      { id: 'fx-津', char: '津', wrong: '律', sentence: '公司每個月發交通津貼。', options: ['津', '律', '健'], clue: '這裡是說補助的錢，想一想，哪一個字的左邊是三點水？', explain: '要改成「津」。補助的錢是「津貼」；「律」是規律的律。' },
      { id: 'fx-嘗', char: '嘗', wrong: '賞', sentence: '我想嘗一口這個冰淇淋。', options: ['嘗', '賞', '常'], clue: '這裡是說試試味道，想一想，哪一個字的下面是「旨」？', explain: '要改成「嘗」。試試味道是「嘗」；「賞」是欣賞的賞。' },
      { id: 'fx-試', char: '試', wrong: '式', sentence: '這件衣服可以試穿嗎？', options: ['試', '式', '拭'], clue: '這裡是說穿穿看，想一想，哪一個字的左邊是言字旁？', explain: '要改成「試」。穿穿看是「試穿」；「式」是方式的式。' },
      { id: 'fx-測', char: '測', wrong: '側', sentence: '老師幫我們測量體重。', options: ['測', '側', '則'], clue: '這裡是說量出多少，想一想，哪一個字的左邊是三點水？', explain: '要改成「測」。量出多少是「測量」；「側」是側面的側。' },
      { id: 'fx-署', char: '署', wrong: '暑', sentence: '請在這裡簽署你的名字。', options: ['署', '暑', '薯'], clue: '這裡是說寫上名字，想一想，哪一個字的上面是「罒」？', explain: '要改成「署」。寫上名字是「簽署」；「暑」是暑假的暑。' },
      { id: 'fx-億', char: '億', wrong: '憶', sentence: '地球上住著好幾十億人。', options: ['億', '憶', '意'], clue: '這裡是說很大的數目，想一想，哪一個字的左邊是人字旁？', explain: '要改成「億」。很大的數目是「億」；「憶」是回憶的憶。' },
      { id: 'fx-翁', char: '翁', wrong: '翅', sentence: '那位老翁每天早上去散步。', options: ['翁', '翅', '習'], clue: '這裡是說老先生，想一想，哪一個字的上面是「公」？', explain: '要改成「翁」。老先生是「老翁」；「翅」是翅膀的翅。' },
      { id: 'fx-嚮', char: '嚮', wrong: '響', sentence: '我很嚮往去北極看極光。', options: ['嚮', '響', '鄉'], clue: '這裡是說很想去，想一想，哪一個字的下面是「向」？', explain: '要改成「嚮」。很想去是「嚮往」；「響」是響亮的響。' },
      { id: 'fx-引', char: '引', wrong: '弘', sentence: '老師引導我們想出答案。', options: ['引', '弘', '弓'], clue: '這裡是說帶著別人，想一想，哪一個字的右邊是一豎？', explain: '要改成「引」。帶著別人是「引導」；「弘」的右邊是「厶」。' },
      { id: 'fx-催', char: '催', wrong: '摧', sentence: '鬧鐘一直響，催我起床。', options: ['催', '摧', '崔'], clue: '這裡是說叫人快一點，想一想，哪一個字的左邊是人字旁？', explain: '要改成「催」。叫人快一點是「催」；「摧」是摧毀的摧。' }
    ],
    similar: [
      { id: 's1', meaning: '「品＿」是慢慢吃，仔細感覺味道。', sentence: '請品＿這道菜。', frame: '品＿', options: ['嘗', '賞'], answer: '嘗', clue: '提示：這個字的下面是「旨」。', explain: '答案是「嘗」；「賞」是欣賞的賞，下面是「貝」。' },
      { id: 's2', meaning: '「欣＿」是喜歡的看或聽，覺得很美。', sentence: '我們一起欣＿夕陽。', frame: '欣＿', options: ['賞', '嘗'], answer: '賞', clue: '提示：這個字的下面是「貝」。', explain: '答案是「賞」；「嘗」是品嘗的嘗，下面是「旨」。' },
      { id: 's3', meaning: '「＿量」是用工具量出長短大小。', sentence: '請＿量這條繩子的長度。', frame: '＿量', options: ['測', '側'], answer: '測', clue: '提示：這個字的左邊是三點水。', explain: '答案是「測」；「側」是側面的側，左邊是人字旁。' },
      { id: 's4', meaning: '「＿面」是旁邊的那一面。', sentence: '從＿面看，這座山像一頭牛。', frame: '＿面', options: ['側', '測'], answer: '側', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「側」；「測」是測量的測，左邊是三點水。' },
      { id: 's5', meaning: '「簽＿」是在文件上寫名字表示同意。', sentence: '請在合約上簽＿。', frame: '簽＿', options: ['署', '暑'], answer: '署', clue: '提示：這個字的上面是「罒」。', explain: '答案是「署」；「暑」是暑假的暑，上面是「日」。' },
      { id: 's6', meaning: '「＿假」是夏天學校放的長假。', sentence: '＿假我要去外婆家。', frame: '＿假', options: ['暑', '署'], answer: '暑', clue: '提示：這個字的上面是「日」。', explain: '答案是「暑」；「署」是簽署的署，上面是「罒」。' },
      { id: 's7', meaning: '「＿萬」是數不清的多。', sentence: '天上有＿萬顆星星。', frame: '＿萬', options: ['億', '憶'], answer: '億', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「億」；「憶」是回憶的憶，左邊是豎心旁。' },
      { id: 's8', meaning: '「回＿」是想起以前的事。', sentence: '這張照片讓我回＿起小時候。', frame: '回＿', options: ['憶', '億'], answer: '憶', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「憶」；「億」是億萬的億，左邊是人字旁。' },
      { id: 's9', meaning: '「＿導」是帶路的人。', sentence: '＿導帶我們參觀古城。', frame: '＿導', options: ['嚮', '響'], answer: '嚮', clue: '提示：這個字的下面是「向」。', explain: '答案是「嚮」；「響」是響亮的響，下面是「音」。' },
      { id: 's10', meaning: '「＿亮」是聲音很大、很清楚。', sentence: '他的歌聲很＿亮。', frame: '＿亮', options: ['響', '嚮'], answer: '響', clue: '提示：這個字的下面是「音」。', explain: '答案是「響」；「嚮」是嚮往的嚮，下面是「向」。' },
      { id: 's11', meaning: '「＿然」是跟以前一樣，沒有改變。', sentence: '天黑了，他＿然在讀書。', frame: '＿然', options: ['仍', '扔'], answer: '仍', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「仍」；「扔」是扔掉的扔，左邊是提手旁。' },
      { id: 's12', meaning: '「＿掉」是把不要的東西丟出去。', sentence: '請把垃圾＿掉。', frame: '＿掉', options: ['扔', '仍'], answer: '扔', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「扔」；「仍」是仍然的仍，左邊是人字旁。' }
    ],
    listen: [
      { id: 'l1', text: '想法自由奔放，沒有限制。', answer: 0, options: [{ text: '天馬行空', img: 'wild-imagination.png' }, { text: '成千上萬', img: 'thousands.png' }, { text: '拭目以待', img: 'wait-and-see.png' }, { text: '炮彈', img: 'cannonball.png' }] },
      { id: 'l2', text: '從船或太空船走到地面上。', answer: 0, options: [{ text: '登陸', img: 'landing.png' }, { text: '探索', img: 'explore-space.png' }, { text: '嘗試', img: 'try.png' }, { text: '吸引', img: 'attract.png' }] },
      { id: 'l3', text: '很有興趣的一直談論。', answer: 0, options: [{ text: '津津樂道', img: 'talk-happily.png' }, { text: '不可思議', img: 'unbelievable.png' }, { text: '天馬行空', img: 'wild-imagination.png' }, { text: '仍', img: 'still.png' }] },
      { id: 'l4', text: '送到宇宙去收集資料的機械。', answer: 0, options: [{ text: '探測器', img: 'probe.png' }, { text: '炮彈', img: 'cannonball.png' }, { text: '太空總署', img: 'space-agency.png' }, { text: '大富翁', img: 'rich-man.png' }] },
      { id: 'l5', text: '非常有錢的人。', answer: 0, options: [{ text: '大富翁', img: 'rich-man.png' }, { text: '阿姆斯壯', img: 'armstrong.png' }, { text: '十八億', img: 'huge-number.png' }, { text: '嚮往', img: 'yearn.png' }] },
      { id: 'l6', text: '擦亮眼睛等著看結果。', answer: 0, options: [{ text: '拭目以待', img: 'wait-and-see.png' }, { text: '津津樂道', img: 'talk-happily.png' }, { text: '催生', img: 'bring-about.png' }, { text: '登陸', img: 'landing.png' }] },
      { id: 'l7', text: '心裡很想去、很想要。', answer: 0, options: [{ text: '嚮往', img: 'yearn.png' }, { text: '嘗試', img: 'try.png' }, { text: '不僅', img: 'not-only.png' }, { text: '探測器', img: 'probe.png' }] },
      { id: 'l8', text: '數量非常多。', answer: 0, options: [{ text: '成千上萬', img: 'thousands.png' }, { text: '不可思議', img: 'unbelievable.png' }, { text: '吸引', img: 'attract.png' }, { text: '仍', img: 'still.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子（又……又……）', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出它的樣子，說說看。',
      /* 短語一：又A又B＋的＋什麼（課文說月球「又大又圓」，這裡換成自己寫的例子） */
      intro: { example: '又大又圓的月亮', img: 'pl-full-moon.png',
        parts: [{ text: '又大又圓', role: '樣子（又……又……）' }, { text: '的' }, { text: '月亮', role: '什麼' }],
        explain: '用「又……又……」說出兩種樣子，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pl-full-moon.png', before: '', join: '的', noun: '月亮', ask: '怎麼樣的月亮', look: '再看看圖片，月亮好大，圓圓的。', options: ['又大又圓', '又小又扁', '又尖又長', '又黑又暗'], clue: '提示：月亮很大，而且圓圓的。', explain: '答案是「又大又圓」，是「又大又圓的月亮」。' },
        { id: 'ph2', img: 'pl-rocket.png', before: '', join: '的', noun: '火箭', ask: '怎麼樣的火箭', look: '再看看圖片，火箭好高，飛得好快。', options: ['又高又快', '又矮又慢', '又圓又胖', '又軟又小'], clue: '提示：火箭很高，飛得很快。', explain: '答案是「又高又快」，是「又高又快的火箭」。' },
        { id: 'ph3', img: 'pl-cold-planet.png', before: '', join: '的', noun: '星球', ask: '怎麼樣的星球', look: '再看看圖片，星球上都是冰，看起來很暗。', options: ['又冷又暗', '又熱又亮', '又香又甜', '又吵又鬧'], clue: '提示：星球上都是冰，光線很少。', explain: '答案是「又冷又暗」，是「又冷又暗的星球」。' },
        { id: 'ph4', img: 'pl-bright-star.png', before: '', join: '的', noun: '星星', ask: '怎麼樣的星星', look: '再看看圖片，星星閃閃發光，看起來很美。', options: ['又亮又美', '又暗又醜', '又方又硬', '又長又細'], clue: '提示：星星很亮，也很美。', explain: '答案是「又亮又美」，是「又亮又美的星星」。' },
        { id: 'ph5', img: 'pl-spacesuit.png', before: '', join: '的', noun: '太空衣', ask: '怎麼樣的太空衣', look: '再看看圖片，太空衣看起來好厚，穿起來很重。', options: ['又厚又重', '又薄又輕', '又小又短', '又破又舊'], clue: '提示：太空衣很厚，也很重。', explain: '答案是「又厚又重」，是「又厚又重的太空衣」。' },
        { id: 'ph6', img: 'pl-long-trip.png', before: '', join: '的', noun: '旅程', ask: '怎麼樣的旅程', look: '再看看圖片，太空船要飛好久好遠。', options: ['又長又遠', '又短又近', '又香又甜', '又冷又硬'], clue: '提示：要飛很久，也很遠。', explain: '答案是「又長又遠」，是「又長又遠的旅程」。' }
      ],
      say: [],
      /* 第二個短語：滿＋地方＋的＋什麼（課文的「滿天的星星」） */
      phrase2: {
        intro: { example: '滿天的星星', img: 'pq-stars.png',
          parts: [{ text: '滿天', role: '滿在哪裡' }, { text: '的' }, { text: '星星', role: '什麼' }],
          explain: '用「滿」加上一個地方，表示到處都是，加上「的」，最後說是什麼東西。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-stars.png', before: '', join: '的', noun: '星星', ask: '哪裡滿是星星', look: '再看看圖片，整片天空都是星星。', options: ['滿天', '滿地', '滿桌', '滿池'], clue: '提示：星星在哪裡？', explain: '答案是「滿天」，完整的短語是「滿天的星星」。' },
          { id: 'p2-pq2', img: 'pq-leaves.png', before: '', join: '的', noun: '落葉', ask: '哪裡滿是落葉', look: '再看看圖片，地上鋪滿了黃色的葉子。', options: ['滿地', '滿天', '滿桌', '滿池'], clue: '提示：落葉掉在哪裡？', explain: '答案是「滿地」，完整的短語是「滿地的落葉」。' },
          { id: 'p2-pq3', img: 'pq-feast.png', before: '', join: '的', noun: '菜', ask: '哪裡滿是菜', look: '再看看圖片，桌上擺滿了好吃的菜。', options: ['滿桌', '滿天', '滿池', '滿山'], clue: '提示：菜擺在哪裡？', explain: '答案是「滿桌」，完整的短語是「滿桌的菜」。' },
          { id: 'p2-pq4', img: 'pq-lotus.png', before: '', join: '的', noun: '荷花', ask: '哪裡滿是荷花', look: '再看看圖片，池塘裡開滿了荷花。', options: ['滿池', '滿桌', '滿天', '滿地'], clue: '提示：荷花開在哪裡？', explain: '答案是「滿池」，完整的短語是「滿池的荷花」。' },
          { id: 'p2-pq5', img: 'pq-flower-hill.png', before: '', join: '的', noun: '花', ask: '哪裡滿是花', look: '再看看圖片，整座山都開滿了花。', options: ['滿山', '滿桌', '滿池', '滿天'], clue: '提示：花開在哪裡？', explain: '答案是「滿山」，完整的短語是「滿山的花」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-stars.png', parts: ['滿天', '的', '星星'] },
          { id: 'pq2', img: 'pq-leaves.png', parts: ['滿地', '的', '落葉'] },
          { id: 'pq3', img: 'pq-feast.png', parts: ['滿桌', '的', '菜'] },
          { id: 'pq4', img: 'pq-lotus.png', parts: ['滿池', '的', '荷花'] },
          { id: 'pq5', img: 'pq-flower-hill.png', parts: ['滿山', '的', '花'] }
        ]
      },
      words: [
        { word: '夢想', meaning: '心裡很希望將來能做到的事。', img: 'dream.png' },
        { word: '好奇', meaning: '對不知道的事很有興趣，想弄清楚。', img: 'curious.png' }
      ],
      choose: [
        { id: 'pw1', word: '夢想', options: ['我的夢想是當一位太空人。', '我把夢想放進冰箱。'], clue: '提示：想一想，「夢想」是不是很希望將來做到的事？', explain: '第一句用得對：希望將來當太空人。夢想不能放進冰箱。' },
        { id: 'pw2', word: '好奇', options: ['弟弟對恐龍很好奇，常常問問題。', '我好奇了一杯水。'], clue: '提示：想一想，「好奇」是不是對不知道的事很有興趣？', explain: '第一句用得對：弟弟想知道恐龍的事。「好奇了一杯水」說不通。' }
      ],
      make: [
        { id: 'pm1', word: '夢想', clue: '提示：想想看，你長大想做什麼？', model: '我的夢想是當一位醫生，幫助生病的人。' },
        { id: 'pm2', word: '好奇', clue: '提示：想想看，你對什麼事很好奇？', model: '我對海底的生物很好奇，想知道深海裡住著誰。' }
      ]
    },
    pattern: [
      { key: 'bujinye', id: 'bj', title: '不僅……，也……', img: 'bujinye.png',
        meaning: '用「不僅」先說一件事，再用「也」說另一件同樣成立的事。',
        examples: ['太空人不僅要很勇敢，也要有健康的身體。'],
        match: [
          { id: 'pt-bj-m1', img: 'pt-astronaut-train.png', front: '太空人不僅要學開太空船，', options: ['也要學在太空中生活。', '也要學怎麼種稻米。', '也會變成一顆星星。'], clue: '提示：太空人還要學什麼？', explain: '答案是「也要學在太空中生活」：兩件都是太空人要學的。' },
          { id: 'pt-bj-m2', img: 'pt-telescope.png', front: '這座天文臺不僅可以看星星，', options: ['也可以看到月球上的坑洞。', '也可以坐下來吃美味午餐。', '也可以換上泳衣下去游泳。'], clue: '提示：天文臺還可以看到什麼？', explain: '答案是「也可以看到月球上的坑洞」：天文臺的兩個用處。' },
          { id: 'pt-bj-m3', img: 'pt-science-book.png', front: '這本書不僅有漂亮的圖，', options: ['也有很多太空知識。', '也有一隻小花貓。', '也非常香甜好吃。'], clue: '提示：這本書還有什麼好的地方？', explain: '答案是「也有很多太空知識」：這本書的兩個優點。' }
        ],
        conj: [
          { id: 'pt-bj-c1', full: '月球不僅很大，也離地球最近。', img: 'pt-moon.png', sentence: '月球＿＿很大，＿離地球最近。', options: ['不僅……也……', '雖然……但是……', '會不會……就……'], clue: '提示：先說一件事，再說另一件同樣成立的事。數數看有幾個空格。', explain: '答案是「不僅……也……」：月球很大，也很近。' },
          { id: 'pt-bj-c2', full: '哥哥不僅會修電腦，也會做機器人。', img: 'pt-robot-build.png', sentence: '哥哥＿＿會修電腦，＿會做機器人。', options: ['不僅……也……', '雖然……但是……', '會不會……就……'], clue: '提示：先說一件事，再說另一件同樣成立的事。數數看有幾個空格。', explain: '答案是「不僅……也……」：哥哥兩件事都會。' },
          { id: 'pt-bj-c3', full: '這個博物館不僅好玩，也能學到知識。', img: 'pt-museum.png', sentence: '這個博物館＿＿好玩，＿能學到知識。', options: ['不僅……也……', '雖然……但是……', '會不會……就……'], clue: '提示：先說一件事，再說另一件同樣成立的事。數數看有幾個空格。', explain: '答案是「不僅……也……」：博物館的兩個好處。' }
        ],
        half: [
          { id: 'pt-bj-h1', front: '多看書不僅能學到知識，', clue: '提示：多看書還有什麼好處？記得要說「也」。', model: '也能讓作文寫得更好。' },
          { id: 'pt-bj-h2', front: '我的好朋友不僅很會畫畫，', clue: '提示：好朋友還很會什麼？記得要說「也」。', model: '也很會唱歌。' }
        ],
        whole: [
          { id: 'pt-bj-w1', clue: '提示：先用「不僅」說一件事，再用「也」說另一件事。', model: '運動不僅讓身體健康，也讓心情變好。' }
        ] },
      { key: 'suiran', id: 'sr', title: '雖然……，但是……', img: 'suiran.png',
        meaning: '「雖然」先說一個事實，「但是」說出和前面想的不一樣的結果。',
        examples: ['太空旅行雖然很貴，但是還是有很多人想去。'],
        match: [
          { id: 'pt-sr-m1', img: 'pt-tired-run.png', front: '雖然跑得很累，', options: ['但是他還是跑到終點。', '但是他很累。', '但是今天是星期一。'], clue: '提示：很累了，他卻怎麼做？', explain: '答案是「但是他還是跑到終點」：雖然累，結果卻沒有放棄。' },
          { id: 'pt-sr-m2', img: 'pt-rain-picnic.png', front: '雖然下著小雨，', options: ['但是我們還是去野餐。', '但是天上一直下雨。', '但是我們有穿鞋子。'], clue: '提示：下雨了，大家卻怎麼做？', explain: '答案是「但是我們還是去野餐」：雖然下雨，結果卻還是出門。' },
          { id: 'pt-sr-m3', img: 'pt-small-ant.png', front: '螞蟻雖然很小，', options: ['但是力氣很大。', '但是很小。', '但是是黑色的。'], clue: '提示：螞蟻很小，卻有什麼想不到的地方？', explain: '答案是「但是力氣很大」：小小的螞蟻，力氣卻很大。' }
        ],
        conj: [
          { id: 'pt-sr-c1', full: '雖然題目很難，但是他還是答對了。', img: 'pt-hard-question.png', sentence: '＿＿題目很難，＿＿他還是答對了。', options: ['雖然……但是……', '不僅……也……', '會不會……就……'], clue: '提示：前面說一個事實，後面說相反的結果。數數看有幾個空格。', explain: '答案是「雖然……但是……」：題目難，他卻答對了。' },
          { id: 'pt-sr-c2', full: '雖然月球很遠，但是人類還是登上去了。', img: 'pt-moon-landing.png', sentence: '＿＿月球很遠，＿＿人類還是登上去了。', options: ['雖然……但是……', '不僅……也……', '會不會……就……'], clue: '提示：前面說一個事實，後面說相反的結果。數數看有幾個空格。', explain: '答案是「雖然……但是……」：月球很遠，人類卻做到了。' },
          { id: 'pt-sr-c3', full: '雖然外面很冷，但是屋子裡很溫暖。', img: 'pt-cozy-home.png', sentence: '＿＿外面很冷，＿＿屋子裡很溫暖。', options: ['雖然……但是……', '不僅……也……', '會不會……就……'], clue: '提示：前面說一個事實，後面說相反的情況。數數看有幾個空格。', explain: '答案是「雖然……但是……」：外面冷，屋裡卻很暖。' }
        ],
        half: [
          { id: 'pt-sr-h1', front: '雖然今天作業很多，', clue: '提示：作業很多，你卻怎麼做？記得要說「但是」。', model: '但是我還是很快就寫完了。' },
          { id: 'pt-sr-h2', front: '雖然弟弟年紀很小，', clue: '提示：弟弟很小，卻有什麼想不到的地方？記得要說「但是」。', model: '但是他很會照顧小狗。' }
        ],
        whole: [
          { id: 'pt-sr-w1', clue: '提示：先用「雖然」說一個事實，再用「但是」說出相反的結果。', model: '雖然這座山很高，但是我們還是爬到了山頂。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇，想知道答案。', example: '課文先問人們最早想登上哪個星球，再說出答案是月球。',
          show: { sentence: '火星上會不會有外星人呢？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道太空人在太空中怎麼睡覺嗎？', answer: true, clue: '提示：這句話有沒有用問句，引起別人的好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '太空人在太空中睡覺。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['為什麼月亮會變形狀呢？', '月亮會變形狀。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「為什麼月亮會變形狀呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p2', options: ['你想不想去太空旅行？', '太空旅行很貴。'], clue: '提示：哪一句有問號，讓人想知道答案？', explain: '「你想不想去太空旅行？」是設問。' },
            { id: 'rh-qu-p3', options: ['太陽有多大呢？', '太陽很亮。', '太陽很熱。'], clue: '提示：哪一句是在問問題？', explain: '「太陽有多大呢？」是設問：讓人想知道答案。' },
            { id: 'rh-qu-p4', options: ['宇宙的盡頭在哪裡？', '宇宙很大。', '宇宙裡有星星。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「宇宙的盡頭在哪裡？」是設問。' },
            { id: 'rh-qu-p5', options: ['在月球上跳一下，會跳多高？', '月球上沒有空氣。', '月球是灰色的。', '月球繞著地球轉。'], clue: '提示：哪一句有問號，讓人想知道答案？', explain: '「在月球上跳一下，會跳多高？」是設問。' },
            { id: 'rh-qu-p6', options: ['流星是從哪裡來的呢？', '天上有流星。', '流星很漂亮。', '我看到流星。'], clue: '提示：哪一句是在問問題？', explain: '「流星是從哪裡來的呢？」是設問。' }
          ] },
        { key: 'quote', name: '引用', meaning: '在文章裡借用別人說過的話、名言或俗語，讓內容更有力量。', example: '課文寫出阿姆斯壯登月時說的話，讓人更能感受到那一刻的重要。',
          show: { sentence: '老師常說：「失敗為成功之母。」', mark: ['「失敗為成功之母。」'] },
          yesno: [
            { id: 'rh-qt-y1', sentence: '俗話說：「一分耕耘，一分收穫。」', answer: true, mark: ['「一分耕耘，一分收穫。」'], clue: '提示：這句話有沒有借用別人常說的話？', explain: '是引用：借用了大家常說的俗語。' },
            { id: 'rh-qt-y2', sentence: '我每天認真練習。', answer: false, clue: '提示：這句話有沒有借用別人說過的話？', explain: '不是引用：這句話只說自己做了什麼。' }
          ],
          pick: [
            { id: 'rh-qt-p1', options: ['爺爺說：「早起的鳥兒有蟲吃。」', '爺爺每天很早起床。'], mark: ['「早起的鳥兒有蟲吃。」'], clue: '提示：哪一句借用了別人說過的話？', explain: '「早起的鳥兒有蟲吃」是借用的俗語，是引用。' },
            { id: 'rh-qt-p2', options: ['俗話說：「三個臭皮匠，勝過一個諸葛亮。」', '我們三個人一起想辦法。'], mark: ['「三個臭皮匠，勝過一個諸葛亮。」'], clue: '提示：哪一句有借用的話？', explain: '「三個臭皮匠，勝過一個諸葛亮」是俗語，是引用。' },
            { id: 'rh-qt-p3', options: ['媽媽說：「有志者事竟成。」', '媽媽要我加油。', '媽媽在煮飯。'], mark: ['「有志者事竟成。」'], clue: '提示：哪一句借用了名言？', explain: '「有志者事竟成」是名言，是引用。' },
            { id: 'rh-qt-p4', options: ['古人說：「學而不思則罔。」', '讀書要用心想。', '我在讀書。'], mark: ['「學而不思則罔。」'], clue: '提示：哪一句有借用古人的話？', explain: '「學而不思則罔」是古人的話，是引用。' },
            { id: 'rh-qt-p5', options: ['俗話說：「天下無難事，只怕有心人。」', '這件事很難。', '我會努力。', '我們一起做。'], mark: ['「天下無難事，只怕有心人。」'], clue: '提示：哪一句借用了別人說過的話？', explain: '「天下無難事，只怕有心人」是俗語，是引用。' },
            { id: 'rh-qt-p6', options: ['老師說：「熟能生巧。」', '我天天練琴。', '鋼琴很好聽。', '我會彈琴。'], mark: ['「熟能生巧。」'], clue: '提示：哪一句有借用的話？', explain: '「熟能生巧」是大家常說的話，是引用。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '為什麼星星會一閃一閃的呢？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh2', sentence: '你相信人類有一天能住在火星上嗎？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh3', sentence: '爸爸說：「千里之行，始於足下。」', answer: '引用', mark: ['「千里之行，始於足下。」'], clue: '提示：這句話有沒有借用別人說過的名言？', explain: '答案是「引用」：借用了古人的名言。' },
        { id: 'rh4', sentence: '俗話說：「不經一事，不長一智。」', answer: '引用', mark: ['「不經一事，不長一智。」'], clue: '提示：這句話有沒有借用大家常說的話？', explain: '答案是「引用」：借用了俗語。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S09 = d; }
})(this);

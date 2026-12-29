/* 五下（康軒）第 4 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['小記者、急診室醫師、古生物修復師', '晏子、齊景公', '「聰明」小車、愛因斯坦', '小青蛙、海龜'], paras: [2, 9], why: '班上的小記者分別去訪問一位醫師和一位修化石的人。' },
      { id: 'wh-shi', key: '事', options: ['小記者採訪不同職業的人', '全班去郊遊', '醫師去挖化石', '大家比賽寫作文'], paras: [1, 15], why: '大家看了報導，對職業很好奇，就學會技巧去訪問別人。' },
      { id: 'wh-time', key: '時', options: ['三月二十二日、三月二十三日', '中秋節晚上', '春秋時代', '下雪的冬天'], paras: [2, 9], why: '兩次採訪是在三月的兩天，一天訪問一個人。' },
      { id: 'wh-di', key: '地', options: ['醫院、古生物修復室', '海邊沙灘', '古代朝廷', '十字路口'], paras: [2, 9], why: '第一次在醫院訪問醫師，第二次在修化石的工作室。' },
      { id: 'wh-wu', key: '物', options: ['化石、防護衣、清修工具', '月餅、燈籠', '紙條、黑板', '小車、跑車'], paras: [7, 11], why: '醫師說到疫情時穿的衣服，修復師說到化石和修化石的工具。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['衣服為什麼會溼？是流汗還是淋雨？', '溼了又乾、乾了又溼，表示穿了多久？'], why: '醫護人員穿著防護衣一直忙，流汗溼透又乾掉，一次又一次，說明工作很久、非常辛苦。' },
      qj: { think: ['國倫一開口先說了什麼？', '他問問題的時候清不清楚？'], why: '小記者先向對方問好，再清楚的提出問題，這是有禮貌又有條理的採訪方法。' }
    },
    talkChoices: {
      k1: { good: ['我想當獸醫，因為我喜歡動物，想幫助生病的小狗小貓。', '我想當老師，因為我喜歡把新的知識教給別人。'], bad: ['我長大想當老闆，開一間很大的店，裡面有很多員工。', '我爸爸是消防員，因為工作很忙，常常很晚才回家。'], why: '題目要說想做的工作、原因。「開一間很大的店」沒有說為什麼；「爸爸是消防員」說的是爸爸的工作。' },
      k2: { good: ['我想採訪消防員，問他救火的時候會不會害怕。', '我想採訪麵包師傅，問他每天幾點起床做麵包。'], bad: ['我想採訪一位很有名的人，然後寫在本子上。', '我昨天在路上看到記者，他拿著麥克風講話。'], why: '題目要說採訪誰、問什麼。「很有名的人」沒有說是誰、問什麼；「看到記者」不是你去採訪。' }
    },
    hanzi: [
      { id: 'h-診', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['㐱', 's', '']] }, char: '診', zhuyin: 'ㄓㄣˇ', radical: '言', strokes: 12, words: ['急診室', '診所'], say: '診，診所的診', cloze: '＿所', img: 'emergency-room.png', options: ['診', '珍', '疹', '趁'], clue: '這個字的左邊是言字旁，右邊是「㐱」。', explain: '答案是「診」；「珍」的左邊是玉字旁，「疹」的外面是病字旁，「趁」的外面是走字旁。', parts: ['言', '㐱'], story: '左邊是言字旁，右邊念起來有點像這個字。醫生問病人哪裡不舒服、仔細檢查，就是「看診」。', sentence: '我感冒了，媽媽帶我去診所。', build: { layout: 'lr', show: ['？', '㐱'], answer: '言', options: ['言', '王', '扌', '木'], clue: '想一想：醫生要開口問病人哪裡不舒服，左邊放什麼部首？' } },
      { id: 'h-繃', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['崩', 's', '']] }, char: '繃', zhuyin: 'ㄅㄥ', radical: '糸', strokes: 17, words: ['緊繃', '繃帶'], say: '繃，繃帶的繃', cloze: '＿帶', img: 'tense.png', options: ['繃', '崩', '蹦', '棚'], clue: '這個字的左邊是糸字旁，右邊是「崩」。', explain: '答案是「繃」；「崩」的左邊沒有東西，「蹦」的左邊是足字旁，「棚」的左邊是木字旁。', parts: ['糸', '崩'], story: '左邊是糸字旁，表示線；右邊的「崩」念起來像這個字。把線和布拉得很緊，就是「繃」。', sentence: '護士幫我在傷口上綁了繃帶。', build: { layout: 'lr', show: ['？', '崩'], answer: '糸', options: ['糸', '足', '木', '山'], clue: '想一想：把線和布拉緊，左邊放什麼部首？' } },
      { id: 'h-緒', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['者', 's', '']] }, char: '緒', zhuyin: 'ㄒㄩˋ', radical: '糸', strokes: 14, words: ['情緒', '頭緒'], say: '緒，頭緒的緒', cloze: '頭＿', img: 'emotion.png', options: ['緒', '諸', '豬', '著'], clue: '這個字的左邊是糸字旁，右邊是「者」。', explain: '答案是「緒」；「諸」的左邊是言字旁，「豬」的左邊是「豕」，「著」的上面是草字頭。', parts: ['糸', '者'], story: '左邊是糸字旁，右邊是「者」。絲線的開頭叫「緒」，找到線頭才能理清楚，所以有「頭緒」。', sentence: '這道題目好難，我一點頭緒也沒有。', build: { layout: 'lr', show: ['？', '者'], answer: '糸', options: ['糸', '言', '豕', '木'], clue: '想一想：本來是說絲線的開頭，左邊放什麼部首？' } },
      { id: 'h-疫', combo: { type: '形聲字', pict: '外面是疒（病字旁），表示生病；裡面是「殳」，念起來有點像這個字。會傳染給很多人的病，就是這個字。' }, char: '疫', zhuyin: 'ㄧˋ', radical: '疒', strokes: 9, words: ['疫情', '防疫'], say: '疫，防疫的疫', cloze: '防＿', img: 'epidemic.png', options: ['疫', '役', '疲', '痰'], clue: '這個字的外面是病字旁，裡面是「殳」。', explain: '答案是「疫」；「役」的左邊是雙人旁，「疲」的裡面是「皮」，「痰」的裡面是「炎」。', parts: ['疒', '殳'], story: '外面是病字旁，裡面是「殳」。很多人一起生的傳染病，就是「疫」。', sentence: '大家勤洗手，一起做好防疫。' },
      { id: 'h-篩', combo: { layout: 'tb', parts: [['竹', 'm', '竹子'], ['師', 's', '']] }, char: '篩', zhuyin: 'ㄕㄞ', radical: '竹', strokes: 16, words: ['快篩', '篩子'], say: '篩，篩子的篩', cloze: '＿子', img: 'rapid-test.png', options: ['篩', '師', '獅', '節'], clue: '這個字的上面是竹字頭，下面是「師」。', explain: '答案是「篩」；「師」的上面沒有竹字頭，「獅」的左邊是犬字旁，「節」的下面是「即」。', parts: ['竹', '師'], story: '上面是竹字頭，下面的「師」念起來有點像這個字。用竹子編成、可以把粗細分開的器具，就是「篩子」。', sentence: '奶奶用篩子把細沙和小石頭分開。', build: { layout: 'tb', show: ['？', '師'], answer: '竹', options: ['竹', '艹', '雨', '山'], clue: '想一想：古時候這種器具用細細的竿子編成，上面放什麼部首？' } },
      { id: 'h-偉', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['韋', 's', '']] }, char: '偉', zhuyin: 'ㄨㄟˇ', radical: '人', strokes: 11, words: ['偉大', '偉人'], say: '偉，偉人的偉', cloze: '＿人', img: 'great.png', options: ['偉', '緯', '違', '圍'], clue: '這個字的左邊是人字旁，右邊是「韋」。', explain: '答案是「偉」；「緯」的左邊是糸字旁，「違」的外面是辶，「圍」的外面是大口框。', parts: ['亻', '韋'], story: '左邊是人，右邊的「韋」念起來像這個字。高大、了不起的人，就是「偉人」。', sentence: '他是一位受人尊敬的偉人。', build: { layout: 'lr', show: ['？', '韋'], answer: '亻', options: ['亻', '糸', '彳', '扌'], clue: '想一想：說的是了不起的人物，左邊放什麼部首？' } },
      { id: 'h-雄', combo: { layout: 'lr', parts: [['厷', 's', ''], ['隹', 'm', '短尾巴的鳥']] }, char: '雄', zhuyin: 'ㄒㄩㄥˊ', radical: '隹', strokes: 12, words: ['英雄', '雄壯'], say: '雄，雄壯的雄', cloze: '＿壯', img: 'hero.png', options: ['雄', '雌', '維', '碓'], clue: '這個字的左邊是「厷」，右邊是「隹」。', explain: '答案是「雄」；「雌」的左邊是「此」，「維」的左邊是糸字旁，「碓」的左邊是石字旁。', parts: ['厷', '隹'], story: '右邊的「隹」是短尾巴的鳥，左邊念起來有點像這個字。公鳥叫「雄」，後來也指強壯、了不起。', sentence: '樂隊奏出雄壯的音樂。', build: { layout: 'lr', show: ['厷', '？'], answer: '隹', options: ['隹', '鳥', '止', '木'], clue: '想一想：本來是說公的鳥，右邊放什麼部首？' } },
      { id: 'h-補', combo: { layout: 'lr', parts: [['衤', 'm', '衣服'], ['甫', 's', '']] }, char: '補', zhuyin: 'ㄅㄨˇ', radical: '衣', strokes: 12, words: ['修補', '補充'], say: '補，補充的補', cloze: '＿充', img: 'repair.png', options: ['補', '捕', '哺', '浦'], clue: '這個字的左邊是衣字旁，右邊是「甫」。', explain: '答案是「補」；「捕」的左邊是提手旁，「哺」的左邊是口字旁，「浦」的左邊是三點水。', parts: ['衤', '甫'], story: '左邊是衣字旁，右邊的「甫」念起來像這個字。衣服破了洞把它縫好，就是「補」。', sentence: '媽媽幫我把破掉的褲子補好。', build: { layout: 'lr', show: ['？', '甫'], answer: '衤', options: ['衤', '扌', '口', '氵'], clue: '想一想：把破掉的衣服縫好，左邊放什麼部首？' } },
      { id: 'h-菊', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['匊', 's', '']] }, char: '菊', zhuyin: 'ㄐㄩˊ', radical: '艸', strokes: 12, words: ['菊石', '菊花'], say: '菊，菊花的菊', cloze: '＿花', img: 'ammonite.png', options: ['菊', '鞠', '掬', '匊'], clue: '這個字的上面是草字頭，下面是「匊」。', explain: '答案是「菊」；「鞠」的左邊是「革」，「掬」的左邊是提手旁，「匊」的上面沒有草字頭。', parts: ['艹', '匊'], story: '上面是草字頭，下面的「匊」念起來像這個字。秋天開的一種花，花瓣一層一層，就是「菊花」。', sentence: '秋天到了，公園裡的菊花開了。', build: { layout: 'tb', show: ['？', '匊'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：這是一種植物的花，上面放什麼部首？' } },
      { id: 'h-罩', combo: { layout: 'tb', parts: [['罒', 'm', '網子'], ['卓', 's', '']] }, char: '罩', zhuyin: 'ㄓㄠˋ', radical: '网', strokes: 13, words: ['耳罩', '口罩'], say: '罩，口罩的罩', cloze: '口＿', img: 'earmuffs.png', options: ['罩', '卓', '桌', '早'], clue: '這個字的上面是「罒」，下面是「卓」。', explain: '答案是「罩」；「卓」的上面沒有「罒」，「桌」的下面是「木」，「早」的上面是「日」。', parts: ['罒', '卓'], story: '上面的「罒」是網子，下面的「卓」念起來有點像這個字。像網子一樣蓋住東西，就是「罩」。', sentence: '感冒的時候要戴口罩。', build: { layout: 'tb', show: ['？', '卓'], answer: '罒', options: ['罒', '日', '木', '宀'], clue: '想一想：像網子一樣蓋住東西，上面放什麼部首？' } },
      { id: 'h-塵', combo: { layout: 'tb', parts: [['鹿', 's', ''], ['土', 'm', '泥土']] }, char: '塵', zhuyin: 'ㄔㄣˊ', radical: '土', strokes: 14, words: ['泥塵', '灰塵'], say: '塵，灰塵的塵', cloze: '灰＿', img: 'dust.png', options: ['塵', '鹿', '麗', '塗'], clue: '這個字的上面是「鹿」，下面是「土」。', explain: '答案是「塵」；「鹿」的下面沒有土，「麗」的上面是「丽」，「塗」的左邊是三點水。', parts: ['鹿', '土'], story: '上面是鹿，下面是土。一群鹿跑過去，揚起地上的土，就是「塵」。', sentence: '書桌上積了一層灰塵。', build: { layout: 'tb', show: ['鹿', '？'], answer: '土', options: ['土', '王', '士', '工'], clue: '想一想：鹿跑過揚起的是地上的什麼？下面放什麼部首？' } },
      { id: 'h-餘', combo: { layout: 'lr', parts: [['飠', 'm', '吃的東西'], ['余', 's', '']] }, char: '餘', zhuyin: 'ㄩˊ', radical: '食', strokes: 16, words: ['多餘', '剩餘'], say: '餘，剩餘的餘', cloze: '剩＿', img: 'extra.png', options: ['餘', '余', '徐', '途'], clue: '這個字的左邊是食字旁，右邊是「余」。', explain: '答案是「餘」；「余」的左邊沒有東西，「徐」的左邊是雙人旁，「途」的外面是辶。', parts: ['飠', '余'], story: '左邊是食字旁，右邊的「余」念起來像這個字。食物吃不完，留下來的就是「剩餘」。', sentence: '把剩餘的飯菜放進冰箱。', build: { layout: 'lr', show: ['？', '余'], answer: '飠', options: ['飠', '彳', '亻', '扌'], clue: '想一想：吃不完留下的飯菜，左邊放什麼部首？' } },
      { id: 'h-撥', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['發', 's', '']] }, char: '撥', zhuyin: 'ㄅㄛ', radical: '手', strokes: 15, words: ['撥開', '撥打'], say: '撥，撥打的撥', cloze: '＿打', img: 'brush-away.png', options: ['撥', '潑', '發', '廢'], clue: '這個字的左邊是提手旁，右邊是「發」。', explain: '答案是「撥」；「潑」的左邊是三點水，「發」的左邊沒有東西，「廢」的外面是广字頭。', parts: ['扌', '發'], story: '左邊是提手旁，右邊的「發」念起來有點像這個字。用手指把東西往旁邊推開，就是「撥」。', sentence: '有事情可以撥打電話給我。', build: { layout: 'lr', show: ['？', '發'], answer: '扌', options: ['扌', '氵', '广', '亻'], clue: '想一想：用手指推開東西，左邊放什麼部首？' } },
      { id: 'h-湊', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['奏', 's', '']] }, char: '湊', zhuyin: 'ㄘㄡˋ', radical: '水', strokes: 12, words: ['拼湊', '湊巧'], say: '湊，湊巧的湊', cloze: '＿巧', img: 'piece-together.png', options: ['湊', '奏', '揍', '輳'], clue: '這個字的左邊是三點水，右邊是「奏」。', explain: '答案是「湊」；「奏」的左邊沒有東西，「揍」的左邊是提手旁，「輳」的左邊是車字旁。', parts: ['氵', '奏'], story: '左邊是三點水，右邊的「奏」念起來像這個字。很多水流聚在一起叫「湊」，所以有聚集、剛好碰在一起的意思。', sentence: '真湊巧，我們買了一樣的書包。', build: { layout: 'lr', show: ['？', '奏'], answer: '氵', options: ['氵', '扌', '車', '亻'], clue: '想一想：本來是說很多水流聚在一起，左邊放什麼部首？' } },
      { id: 'h-骨', combo: { type: '象形字', pict: '上面像一塊塊相連的關節，下面是「月」（肉）。藏在肉裡面、硬硬的部分，就是這個字。' }, char: '骨', zhuyin: 'ㄍㄨˇ', radical: '骨', strokes: 10, words: ['骨架', '骨頭'], say: '骨，骨頭的骨', cloze: '＿頭', img: 'skeleton.png', options: ['骨', '滑', '猾', '肯'], clue: '這個字的上面像相連的關節，下面是「月」。', explain: '答案是「骨」；「滑」的左邊是三點水，「猾」的左邊是犬字旁，「肯」的上面是「止」。', parts: ['冎', '月'], story: '上面像相連的關節，下面是肉。藏在肉裡面、硬硬的部分，就是「骨頭」。', sentence: '小狗開心的啃著骨頭。' }
    ],
    vocab: [
      { id: 'v-採訪', cloze: true, clozeOptions: ['採訪', '睡覺', '躲藏', '吵架'], word: '採訪', meaning: '到現場找人問問題，記錄下來。', example: '記者到球場＿＿得到冠軍的選手。', img: 'interview.png', options: ['採訪', '骨架', '多餘', '偉大'] },
      { id: 'v-一日千里', cloze: true, clozeOptions: ['一日千里', '原地踏步', '慢慢吞吞', '每況愈下'], word: '一日千里', meaning: '進步、發展得非常快。', example: '他每天練琴，琴藝進步得＿＿＿＿。', img: 'rapid-progress.png', options: ['一日千里', '泥塵', '耳罩', '情緒'] },
      { id: 'v-急診室', cloze: true, clozeOptions: ['急診室', '圖書室', '音樂教室', '游泳池'], word: '急診室', meaning: '醫院裡馬上搶救危險病人的地方。', example: '他半夜肚子痛，被送進醫院的＿＿＿。', img: 'emergency-room.png', options: ['急診室', '拼湊', '撥開', '英雄'] },
      { id: 'v-緊繃', cloze: true, clozeOptions: ['緊繃', '輕鬆', '悠閒', '放鬆'], word: '緊繃', meaning: '拉得很僵，一點也放鬆不下來。', example: '上臺前，他的臉＿＿著，好緊張。', img: 'tense.png', options: ['緊繃', '菊石', '可遇而不可求', '修補'] },
      { id: 'v-情緒', cloze: true, clozeOptions: ['情緒', '桌子', '書包', '鉛筆'], word: '情緒', meaning: '心裡的感覺，像高興、生氣、難過。', example: '生氣的時候，要學會控制自己的＿＿。', img: 'emotion.png', options: ['情緒', '快篩', '一日千里', '骨架'] },
      { id: 'v-疫情', cloze: true, clozeOptions: ['疫情', '天氣', '風景', '心情'], word: '疫情', meaning: '傳染病流行的狀況。', example: '＿＿嚴重的時候，大家出門都戴口罩。', img: 'epidemic.png', options: ['疫情', '聚精會神', '多餘', '採訪'] },
      { id: 'v-快篩', cloze: true, clozeOptions: ['快篩', '跳繩', '散步', '畫畫'], word: '快篩', meaning: '短時間內就能看出有沒有被傳染的檢驗。', example: '他喉嚨痛，先在家做了＿＿。', img: 'rapid-test.png', options: ['快篩', '偉大', '泥塵', '緊繃'] },
      { id: 'v-不可開交', cloze: true, clozeOptions: ['不可開交', '無所事事', '悠哉悠哉', '輕輕鬆鬆'], word: '不可開交', meaning: '忙得沒辦法停下來。', example: '過年前，媽媽忙得＿＿＿＿。', img: 'super-busy.png', options: ['不可開交', '耳罩', '拼湊', '疫情'] },
      { id: 'v-偉大', cloze: true, clozeOptions: ['偉大', '渺小', '膽小', '自私'], word: '偉大', meaning: '非常了不起，讓人尊敬。', example: '媽媽的愛真＿＿。', img: 'great.png', options: ['偉大', '撥開', '急診室', '情緒'] },
      { id: 'v-英雄', cloze: true, clozeOptions: ['英雄', '小偷', '懶蟲', '膽小鬼'], word: '英雄', meaning: '勇敢、做出了不起事情的人。', example: '消防員救出小女孩，大家都說他是＿＿。', img: 'hero.png', options: ['英雄', '一日千里', '修補', '快篩'] },
      { id: 'v-修補', cloze: true, clozeOptions: ['修補', '弄破', '丟掉', '踩壞'], word: '修補', meaning: '把壞掉的地方弄好。', example: '爸爸爬上屋頂＿＿漏水的地方。', img: 'repair.png', options: ['修補', '不可開交', '菊石', '採訪'] },
      { id: 'v-菊石', cloze: true, clozeOptions: ['菊石', '鉛筆', '雨傘', '書包'], word: '菊石', meaning: '遠古時代海裡的動物，殼捲成一圈一圈，現在只找得到牠的遺骸。', example: '博物館裡展示著一塊螺旋形的＿＿化石。', img: 'ammonite.png', options: ['菊石', '緊繃', '英雄', '多餘'] },
      { id: 'v-耳罩', cloze: true, clozeOptions: ['耳罩', '手套', '鞋子', '圍裙'], word: '耳罩', meaning: '戴在頭兩側，擋住噪音或保暖的東西。', example: '工地很吵，工人都戴著＿＿。', img: 'earmuffs.png', options: ['耳罩', '急診室', '聚精會神', '偉大'] },
      { id: 'v-聚精會神', cloze: true, clozeOptions: ['聚精會神', '東張西望', '心不在焉', '三心二意'], word: '聚精會神', meaning: '注意力非常集中。', example: '弟弟＿＿＿＿的拼著積木。', img: 'focus.png', options: ['聚精會神', '疫情', '撥開', '骨架'] },
      { id: 'v-泥塵', cloze: true, clozeOptions: ['泥塵', '花香', '音樂', '陽光'], word: '泥塵', meaning: '細細的沙土和灰。', example: '大卡車開過，路邊揚起一片＿＿。', img: 'dust.png', options: ['泥塵', '情緒', '可遇而不可求', '修補'] },
      { id: 'v-多餘', cloze: true, clozeOptions: ['多餘', '不夠', '缺少', '剛好'], word: '多餘', meaning: '超過需要、用不到的。', example: '作文裡＿＿的句子可以刪掉。', img: 'extra.png', options: ['多餘', '英雄', '快篩', '拼湊'] },
      { id: 'v-撥開', cloze: true, clozeOptions: ['撥開', '黏住', '綁緊', '蓋上'], word: '撥開', meaning: '用手指或工具把東西往兩邊推。', example: '他＿＿草叢，找到了躲起來的小貓。', img: 'brush-away.png', options: ['撥開', '一日千里', '耳罩', '不可開交'] },
      { id: 'v-可遇而不可求', cloze: true, clozeOptions: ['可遇而不可求', '隨手可得', '到處都有', '天天看到'], word: '可遇而不可求', meaning: '只能碰巧碰上，沒辦法刻意找到。', example: '在山上看到雲海，是＿＿＿＿＿＿的美景。', img: 'lucky-find.png', options: ['可遇而不可求', '採訪', '泥塵', '偉大'] },
      { id: 'v-拼湊', cloze: true, clozeOptions: ['拼湊', '拆散', '弄丟', '打破'], word: '拼湊', meaning: '把零散的東西組合在一起。', example: '我們把碎紙片＿＿起來，找到了地圖。', img: 'piece-together.png', options: ['拼湊', '菊石', '緊繃', '急診室'] },
      { id: 'v-骨架', cloze: true, clozeOptions: ['骨架', '頭髮', '衣服', '帽子'], word: '骨架', meaning: '身體裡支撐全身的硬硬結構。', example: '博物館裡有一具巨大的恐龍＿＿。', img: 'skeleton.png', options: ['骨架', '聚精會神', '情緒', '多餘'] }
    ],
    charwords: [
      { id: 'cw-診', char: '診', img: 'cw-clinic.png', charMeaning: '醫生檢查病人。', word: '診所', meaning: '醫生看病的地方。', example: '我發燒了，媽媽帶我去＿＿。', options: ['診所', '繃帶', '偉人', '湊巧'] },
      { id: 'cw-繃', char: '繃', img: 'cw-bandage.png', charMeaning: '拉緊。', word: '繃帶', meaning: '包紮傷口用的長條布。', example: '護士在他的手臂纏上＿＿。', options: ['繃帶', '頭緒', '口罩', '骨頭'] },
      { id: 'cw-緒', char: '緒', img: 'cw-messy-thread.png', charMeaning: '事情的開端。', word: '頭緒', meaning: '事情的線索，知道從哪裡開始。', example: '這件事太亂了，我理不出＿＿。', options: ['頭緒', '防疫', '菊花', '剩餘'] },
      { id: 'cw-疫', char: '疫', img: 'cw-wash-hands.png', charMeaning: '會傳染的病。', word: '防疫', meaning: '預防傳染病。', example: '戴口罩、勤洗手可以幫助＿＿。', options: ['防疫', '篩子', '雄壯', '撥打'] },
      { id: 'cw-篩', char: '篩', img: 'cw-sieve.png', charMeaning: '把粗細分開。', word: '篩子', meaning: '底部有很多小洞，用來分開粗細東西的器具。', example: '奶奶用＿＿把沙子裡的石頭分出來。', options: ['篩子', '補充', '灰塵', '診所'] },
      { id: 'cw-偉', char: '偉', img: 'cw-great-person.png', charMeaning: '了不起。', word: '偉人', meaning: '做出了不起大事的人。', example: '他很喜歡讀＿＿的故事。', options: ['偉人', '繃帶', '湊巧', '防疫'] },
      { id: 'cw-雄', char: '雄', img: 'cw-band.png', charMeaning: '強壯。', word: '雄壯', meaning: '強大、有氣勢。', example: '軍樂隊奏出＿＿的進行曲。', options: ['雄壯', '頭緒', '口罩', '剩餘'] },
      { id: 'cw-補', char: '補', img: 'cw-drink-water.png', charMeaning: '把不夠的加上。', word: '補充', meaning: '把缺少的加上去。', example: '運動後要＿＿水分。', options: ['補充', '篩子', '骨頭', '偉人'] },
      { id: 'cw-菊', char: '菊', img: 'cw-chrysanthemum.png', charMeaning: '一種植物。', word: '菊花', meaning: '秋天盛開的植物，瓣子細長，一層一層。', example: '秋天到了，公園的＿＿開得好美。', options: ['菊花', '診所', '撥打', '雄壯'] },
      { id: 'cw-罩', char: '罩', img: 'cw-mask.png', charMeaning: '蓋住。', word: '口罩', meaning: '戴在嘴巴和鼻子上，擋住細菌的東西。', example: '感冒時要戴＿＿。', options: ['口罩', '灰塵', '頭緒', '補充'] },
      { id: 'cw-塵', char: '塵', img: 'cw-dusty-desk.png', charMeaning: '細小的土粒。', word: '灰塵', meaning: '飄在空中或落在東西上的細小土粒。', example: '桌子上積了一層＿＿。', options: ['灰塵', '菊花', '防疫', '繃帶'] },
      { id: 'cw-餘', char: '餘', img: 'cw-leftovers.png', charMeaning: '留下來的。', word: '剩餘', meaning: '用了以後還留下來的。', example: '把＿＿的飯菜放進冰箱。', options: ['剩餘', '口罩', '偉人', '篩子'] },
      { id: 'cw-撥', char: '撥', img: 'cw-phone-call.png', charMeaning: '用手指推動。', word: '撥打', meaning: '按號碼和別人通話。', example: '有急事請＿＿一一九。', options: ['撥打', '雄壯', '灰塵', '頭緒'] },
      { id: 'cw-湊', char: '湊', img: 'cw-same-bag.png', charMeaning: '剛好碰在一起。', word: '湊巧', meaning: '剛好碰上。', example: '真＿＿，我們穿了一樣的衣服。', options: ['湊巧', '補充', '剩餘', '診所'] },
      { id: 'cw-骨', char: '骨', img: 'cw-dog-bone.png', charMeaning: '身體裡硬硬的部分。', word: '骨頭', meaning: '身體裡支撐身體、硬硬的部分。', example: '小狗最喜歡啃＿＿。', options: ['骨頭', '撥打', '菊花', '防疫'] }
    ],
    idioms: [
      { id: 'i-千頭萬緒', situationImg: 'id-messy-desk.png',
        anim: { bg: 'desk', a: { kid: ['🧒', 35, 62, 14], paper: ['📄', 60, 50, 11], book: ['📚', 78, 60, 12] },
          s: [['桌上堆滿了作業和通知單。', [['in', 'kid'], ['pop', 'paper'], ['pop', 'book']]],
            ['他抓抓頭，不知道先做哪一件。', [['shake', 'kid']]],
            ['事情好多又好亂。', [['spin', 'paper'], ['wig', 'book']]]] },
        idiom: '千頭萬緒', char: '緒', meaning: '事情又多又亂，不知道該從哪裡開始。', example: '搬家的事千頭萬緒，爸爸忙得團團轉。', situation: '桌上堆滿了作業和通知單，他不知道要先做哪一件。',
        fill: { options: ['期末考快到了，要做的事＿＿＿＿，不知道從哪裡開始。', '今天只有一件小事要做，真是＿＿＿＿。'], clue: '提示：哪一句是說事情又多又亂？', explain: '第一句用得對：要做的事很多很亂。第二句只有一件小事，正好相反。' } },
      { id: 'i-雄心壯志', situationImg: 'id-astronaut-dream.png',
        anim: { bg: 'night', a: { kid: ['🧒', 30, 65, 14], star: ['⭐', 65, 25, 11], rocket: ['🚀', 50, 60, 13] },
          s: [['小男孩看著天上的星星。', [['in', 'kid'], ['pop', 'star']]],
            ['他說：「我長大要當太空人！」', [['jump', 'kid']]],
            ['他想飛到很遠很遠的地方。', [['pop', 'rocket'], ['mv', 'rocket', 75, 20]]]] },
        idiom: '雄心壯志', char: '雄', meaning: '遠大的理想和堅強的志氣。', example: '他從小就有雄心壯志，想當一位科學家。', situation: '小男孩看著星空，說長大要當太空人，飛到很遠的地方。',
        fill: { options: ['哥哥充滿＿＿＿＿，立志要發明新的機器人。', '他整天只想睡覺，一點＿＿＿＿也沒有，什麼都不想做。'], clue: '提示：哪一句是說有遠大的理想？', explain: '第一句用得對：哥哥有遠大的目標。第二句他什麼都不想做，正好相反，只能說「沒有」。' } },
      { id: 'i-一塵不染', situationImg: 'id-clean-room.png',
        anim: { bg: 'room', a: { mom: ['👩', 30, 60, 14], broom: ['🧹', 50, 65, 12], spark: ['✨', 75, 40, 12] },
          s: [['媽媽拿著掃把打掃房間。', [['in', 'mom'], ['pop', 'broom']]],
            ['掃了又擦，擦了又拖。', [['shake', 'broom']]],
            ['房間亮晶晶，一點灰也沒有。', [['pop', 'spark'], ['spin', 'spark']]]] },
        idiom: '一塵不染', char: '塵', meaning: '一點灰也沒有，形容非常乾淨。', example: '大掃除後，教室變得一塵不染。', situation: '媽媽把房間掃了又擦，房間亮晶晶的，一點灰都沒有。',
        fill: { options: ['奶奶的廚房總是＿＿＿＿，亮得像新的一樣。', '他的書桌堆滿垃圾和灰，實在是＿＿＿＿。'], clue: '提示：哪一句是說非常乾淨？', explain: '第一句用得對：廚房非常乾淨。第二句書桌又髒又亂，正好相反。' } },
      { id: 'i-綽綽有餘', situationImg: 'id-plenty-cake.png',
        anim: { bg: 'home', a: { cake: ['🎂', 50, 45, 15], kid: ['🧒', 30, 65, 13], kid2: ['👧', 70, 65, 13] },
          s: [['桌上有一個好大的蛋糕。', [['pop', 'cake']]],
            ['只有兩個小朋友要吃。', [['in', 'kid'], ['in', 'kid2']]],
            ['吃飽了，蛋糕還剩一大半。', [['bob', 'kid'], ['bob', 'kid2']]]] },
        idiom: '綽綽有餘', char: '餘', meaning: '非常足夠，還有剩下。', example: '這些錢買一本書綽綽有餘。', situation: '一個好大的蛋糕，兩個小朋友吃飽了，還剩一大半。',
        fill: { options: ['教室很大，坐三十個人＿＿＿＿。', '飯只有一小碗，五個人吃實在＿＿＿＿，根本不夠。'], clue: '提示：哪一句是說很足夠，還有剩？', explain: '第一句用得對：教室很大，空位還很多。第二句飯根本不夠，正好相反。' } },
      { id: 'i-撥雲見日', situationImg: 'id-sun-out.png',
        anim: {
          fix: { a: { k2: ['👧', 33, 68, 12], k3: ['👦', 67, 68, 12] }, s: { 3: [['grow', 'sun'], ['in', 'kid'], ['in', 'k2'], ['in', 'k3'], ['jump', 'kid'], ['jump', 'k2'], ['jump', 'k3']] } },
          bg: 'sky', a: { sun: ['☀️', 50, 30, 14], cloud: ['☁️', 50, 30, 16], kid: ['🧒', 50, 68, 13] },
          s: [['烏雲把太陽遮住了。', [['pop', 'cloud']]],
            ['一陣風把雲吹開了。', [['mv', 'cloud', 90, 25]]],
            ['太陽露出臉來，大家好開心。', [['grow', 'sun'], ['in', 'kid'], ['jump', 'kid']]]] },
        idiom: '撥雲見日', char: '撥', meaning: '推開雲看見太陽，比喻困難過去，事情變得清楚明白。', example: '經過老師的說明，我心中的疑問撥雲見日。', situation: '烏雲遮住太陽，一陣風把雲吹開，太陽又出來了。',
        fill: { options: ['誤會解開後，兩人的心情＿＿＿＿，又和好了。', '問題越來越多，大家越想越糊塗，真是＿＿＿＿。'], clue: '提示：哪一句是說事情變清楚、困難過去了？', explain: '第一句用得對：誤會解開，事情變清楚了。第二句越想越糊塗，正好相反。' } },
      { id: 'i-骨瘦如柴', situationImg: 'id-thin-dog.png',
        anim: { bg: 'park', a: { dog: ['🐕', 35, 62, 14], kid: ['👧', 70, 62, 14], bowl: ['🥣', 52, 70, 11] },
          s: [['路邊有一隻流浪狗。', [['in', 'dog']]],
            ['牠瘦得只剩一把骨頭。', [['shake', 'dog']]],
            ['小女孩拿食物給牠吃。', [['in', 'kid'], ['pop', 'bowl'], ['jump', 'dog']]]] },
        idiom: '骨瘦如柴', char: '骨', meaning: '瘦得像木柴一樣，形容非常瘦。', example: '他生了一場大病，變得骨瘦如柴。', situation: '路邊有一隻流浪狗，瘦得只剩一把骨頭。',
        fill: { options: ['那隻小貓好幾天沒吃東西，餓得＿＿＿＿。', '小豬吃得圓滾滾、胖嘟嘟的，真是＿＿＿＿。'], clue: '提示：哪一句是說非常瘦？', explain: '第一句用得對：小貓餓得很瘦。第二句小豬胖嘟嘟，正好相反。' } }
    ],
    fix: [
      { id: 'fx-診', char: '診', wrong: '珍', sentence: '醫生仔細的幫病人看診。', options: ['診', '珍', '疹'], clue: '這裡是說醫生檢查病人，想一想，哪一個字的左邊是言字旁？', explain: '要改成「診」。醫生檢查病人是「看診」；「珍」是珍珠的珍。' },
      { id: 'fx-繃', char: '繃', wrong: '崩', sentence: '他的手受傷了，纏著繃帶。', options: ['繃', '崩', '蹦'], clue: '這裡是說包傷口的布，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「繃」。包傷口的布是「繃帶」；「崩」是山崩的崩。' },
      { id: 'fx-緒', char: '緒', wrong: '諸', sentence: '比賽前，他的情緒很緊張。', options: ['緒', '諸', '豬'], clue: '這裡是說心裡的感覺，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「緒」。心裡的感覺是「情緒」；「諸」是諸位的諸。' },
      { id: 'fx-疫', char: '疫', wrong: '役', sentence: '打疫苗可以預防生病。', options: ['疫', '役', '疲'], clue: '這裡是說預防傳染病的藥，想一想，哪一個字的外面是病字旁？', explain: '要改成「疫」。預防傳染病的是「疫苗」；「役」是服役的役。' },
      { id: 'fx-篩', char: '篩', wrong: '師', sentence: '農夫用工具把豆子篩乾淨。', options: ['篩', '師', '獅'], clue: '這裡是說把粗細分開，想一想，哪一個字的上面是竹字頭？', explain: '要改成「篩」。把粗細分開是「篩」；「師」是老師的師。' },
      { id: 'fx-偉', char: '偉', wrong: '緯', sentence: '萬里長城是很偉大的建築。', options: ['偉', '緯', '違'], clue: '這裡是說了不起，想一想，哪一個字的左邊是人字旁？', explain: '要改成「偉」。了不起是「偉大」；「緯」是經緯的緯。' },
      { id: 'fx-雄', char: '雄', wrong: '維', sentence: '他立志當一個保護大家的英雄。', options: ['雄', '維', '雌'], clue: '這裡是說勇敢的人，想一想，哪一個字的左邊是「厷」？', explain: '要改成「雄」。勇敢的人是「英雄」；「維」是維持的維。' },
      { id: 'fx-補', char: '補', wrong: '捕', sentence: '他利用暑假補習英文。', options: ['補', '捕', '哺'], clue: '這裡是說把不夠的加強，想一想，哪一個字的左邊是衣字旁？', explain: '要改成「補」。加強不夠的功課是「補習」；「捕」是捕捉的捕。' },
      { id: 'fx-菊', char: '菊', wrong: '鞠', sentence: '花瓶裡插著幾朵黃色的菊花。', options: ['菊', '鞠', '掬'], clue: '這裡是說一種花，想一想，哪一個字的上面是草字頭？', explain: '要改成「菊」。秋天開的花是「菊花」；「鞠」是鞠躬的鞠。' },
      { id: 'fx-罩', char: '罩', wrong: '卓', sentence: '外面空氣不好，出門記得戴口罩。', options: ['罩', '卓', '桌'], clue: '這裡是說蓋住口鼻的東西，想一想，哪一個字的上面是「罒」？', explain: '要改成「罩」。蓋住口鼻的是「口罩」；「卓」是卓越的卓。' },
      { id: 'fx-塵', char: '塵', wrong: '晨', sentence: '風一吹，路上揚起一陣灰塵。', options: ['塵', '晨', '陳'], clue: '這裡是說細小的土粒，想一想，哪一個字的下面是「土」？', explain: '要改成「塵」。細小的土粒是「灰塵」；「晨」是早晨的晨。' },
      { id: 'fx-餘', char: '餘', wrong: '余', sentence: '這次旅行的錢還有剩餘。', options: ['餘', '余', '徐'], clue: '這裡是說留下來的，想一想，哪一個字的左邊是食字旁？', explain: '要改成「餘」。留下來的是「剩餘」；「余」的左邊沒有食字旁。' },
      { id: 'fx-撥', char: '撥', wrong: '潑', sentence: '他輕輕撥動吉他的琴弦。', options: ['撥', '潑', '發'], clue: '這裡是說用手指輕輕推動，想一想，哪一個字的左邊是提手旁？', explain: '要改成「撥」。用手指推動是「撥動」；「潑」是潑水的潑。' },
      { id: 'fx-湊', char: '湊', wrong: '奏', sentence: '我們把零用錢湊起來買禮物。', options: ['湊', '奏', '揍'], clue: '這裡是說聚集在一起，想一想，哪一個字的左邊是三點水？', explain: '要改成「湊」。把錢聚集起來是「湊」；「奏」是演奏的奏。' },
      { id: 'fx-骨', char: '骨', wrong: '滑', sentence: '他跌倒了，幸好沒有傷到骨頭。', options: ['骨', '滑', '猾'], clue: '這裡是說身體裡硬硬的部分，想一想，哪一個字的左邊沒有偏旁？', explain: '要改成「骨」。身體裡硬硬的部分是「骨頭」；「滑」是滑倒的滑。' }
    ],
    similar: [
      { id: 's1', meaning: '「看＿」是醫生幫人檢查身體。', sentence: '醫生今天下午要看＿。', frame: '看＿', options: ['診', '珍'], answer: '診', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「診」；「珍」是珍珠的珍，左邊是玉字旁。' },
      { id: 's2', meaning: '「＿珠」是貝殼裡長出來、圓圓亮亮的寶物。', sentence: '媽媽戴著一條＿珠項鍊。', frame: '＿珠', options: ['珍', '診'], answer: '珍', clue: '提示：這個字的左邊是玉字旁。', explain: '答案是「珍」；「診」是看診的診，左邊是言字旁。' },
      { id: 's3', meaning: '「頭＿」是事情的線索。', sentence: '這件事我還沒有頭＿。', frame: '頭＿', options: ['緒', '諸'], answer: '緒', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「緒」；「諸」是諸位的諸，左邊是言字旁。' },
      { id: 's4', meaning: '「＿位」是對大家的尊稱，意思是「各位」。', sentence: '＿位同學，請安靜。', frame: '＿位', options: ['諸', '緒'], answer: '諸', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「諸」；「緒」是情緒的緒，左邊是糸字旁。' },
      { id: 's5', meaning: '「＿大」是非常了不起。', sentence: '媽媽的愛很＿大。', frame: '＿大', options: ['偉', '違'], answer: '偉', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「偉」；「違」是違規的違，外面是辶。' },
      { id: 's6', meaning: '「＿規」是不遵守規定。', sentence: '闖紅燈是＿規的行為。', frame: '＿規', options: ['違', '偉'], answer: '違', clue: '提示：這個字的外面是辶。', explain: '答案是「違」；「偉」是偉大的偉，左邊是人字旁。' },
      { id: 's7', meaning: '「＿充」是把不夠的加上去。', sentence: '天氣熱要多＿充水分。', frame: '＿充', options: ['補', '捕'], answer: '補', clue: '提示：這個字的左邊是衣字旁。', explain: '答案是「補」；「捕」是捕捉的捕，左邊是提手旁。' },
      { id: 's8', meaning: '「＿捉」是把動物抓起來。', sentence: '貓咪在＿捉老鼠。', frame: '＿捉', options: ['捕', '補'], answer: '捕', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「捕」；「補」是補充的補，左邊是衣字旁。' },
      { id: 's9', meaning: '「＿打」是按號碼打電話。', sentence: '請＿打這支電話。', frame: '＿打', options: ['撥', '潑'], answer: '撥', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「撥」；「潑」是活潑的潑，左邊是三點水。' },
      { id: 's10', meaning: '「活＿」是活力十足、很有精神。', sentence: '妹妹是個活＿的女孩。', frame: '活＿', options: ['潑', '撥'], answer: '潑', clue: '提示：這個字的左邊是三點水。', explain: '答案是「潑」；「撥」是撥打的撥，左邊是提手旁。' },
      { id: 's11', meaning: '「＿巧」是剛好碰上。', sentence: '真＿巧，我們同一天生日。', frame: '＿巧', options: ['湊', '奏'], answer: '湊', clue: '提示：這個字的左邊是三點水。', explain: '答案是「湊」；「奏」是演奏的奏，左邊沒有偏旁。' },
      { id: 's12', meaning: '「演＿」是用樂器表演。', sentence: '他在臺上演＿鋼琴。', frame: '演＿', options: ['奏', '湊'], answer: '奏', clue: '提示：這個字的左邊沒有偏旁。', explain: '答案是「奏」；「湊」是湊巧的湊，左邊是三點水。' }
    ],
    listen: [
      { id: 'l1', text: '到現場找人問問題，記錄下來。', answer: 0, options: [{ text: '採訪', img: 'interview.png' }, { text: '修補', img: 'repair.png' }, { text: '拼湊', img: 'piece-together.png' }, { text: '快篩', img: 'rapid-test.png' }] },
      { id: 'l2', text: '進步、發展得非常快。', answer: 0, options: [{ text: '一日千里', img: 'rapid-progress.png' }, { text: '不可開交', img: 'super-busy.png' }, { text: '聚精會神', img: 'focus.png' }, { text: '可遇而不可求', img: 'lucky-find.png' }] },
      { id: 'l3', text: '忙得沒辦法停下來。', answer: 0, options: [{ text: '不可開交', img: 'super-busy.png' }, { text: '一日千里', img: 'rapid-progress.png' }, { text: '偉大', img: 'great.png' }, { text: '緊繃', img: 'tense.png' }] },
      { id: 'l4', text: '勇敢、做出了不起事情的人。', answer: 0, options: [{ text: '英雄', img: 'hero.png' }, { text: '菊石', img: 'ammonite.png' }, { text: '骨架', img: 'skeleton.png' }, { text: '耳罩', img: 'earmuffs.png' }] },
      { id: 'l5', text: '注意力非常集中。', answer: 0, options: [{ text: '聚精會神', img: 'focus.png' }, { text: '不可開交', img: 'super-busy.png' }, { text: '情緒', img: 'emotion.png' }, { text: '疫情', img: 'epidemic.png' }] },
      { id: 'l6', text: '超過需要、用不到的。', answer: 0, options: [{ text: '多餘', img: 'extra.png' }, { text: '泥塵', img: 'dust.png' }, { text: '撥開', img: 'brush-away.png' }, { text: '修補', img: 'repair.png' }] },
      { id: 'l7', text: '只能碰巧碰上，沒辦法刻意找到。', answer: 0, options: [{ text: '可遇而不可求', img: 'lucky-find.png' }, { text: '一日千里', img: 'rapid-progress.png' }, { text: '採訪', img: 'interview.png' }, { text: '急診室', img: 'emergency-room.png' }] },
      { id: 'l8', text: '把零散的東西組合在一起。', answer: 0, options: [{ text: '拼湊', img: 'piece-together.png' }, { text: '撥開', img: 'brush-away.png' }, { text: '緊繃', img: 'tense.png' }, { text: '多餘', img: 'extra.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '前半', noun: '後半' },
      pickName: '看圖選一選', pickSay: '看圖，選出前半個詞，說說看。',
      /* 短語一：Ａ了又Ｂ（課文的「溼了又乾，乾了又溼」） */
      intro: { example: '溼了又乾', img: 'ph-wet-dry.png',
        parts: [{ text: '溼了', role: '一種樣子＋了' }, { text: '又乾', role: '又＋相反的樣子' }],
        explain: '先說變成一種樣子，再用「又」接相反的樣子，表示變來變去、重複了很多次。' },
      pick: [
        { id: 'ph1', img: 'ph-wet-dry.png', before: '', join: '', noun: '又乾', ask: '什麼了又乾', look: '再看看圖片，衣服被汗水弄溼，過一會兒又乾了。', options: ['溼了', '開了', '亮了', '胖了'], clue: '提示：和「乾」相反的是什麼？', explain: '答案是「溼了」，是「溼了又乾」。' },
        { id: 'ph2', img: 'ph-door.png', before: '', join: '', noun: '又關', ask: '什麼了又關', look: '再看看圖片，門一下打開，一下又關上。', options: ['開了', '溼了', '哭了', '寫了'], clue: '提示：和「關」相反的是什麼？', explain: '答案是「開了」，是「開了又關」。' },
        { id: 'ph3', img: 'ph-light.png', before: '', join: '', noun: '又暗', ask: '什麼了又暗', look: '再看看圖片，燈一閃一閃的，一下亮一下暗。', options: ['亮了', '胖了', '開了', '溼了'], clue: '提示：和「暗」相反的是什麼？', explain: '答案是「亮了」，是「亮了又暗」。' },
        { id: 'ph4', img: 'ph-weight.png', before: '', join: '', noun: '又瘦', ask: '什麼了又瘦', look: '再看看圖片，叔叔的身材一下變胖，一下又變瘦。', options: ['胖了', '亮了', '寫了', '哭了'], clue: '提示：和「瘦」相反的是什麼？', explain: '答案是「胖了」，是「胖了又瘦」。' },
        { id: 'ph5', img: 'ph-erase.png', before: '', join: '', noun: '又擦', ask: '什麼了又擦', look: '再看看圖片，他在紙上寫字，寫錯了就擦掉，再寫。', options: ['寫了', '開了', '胖了', '亮了'], clue: '提示：先在紙上做什麼，才需要擦掉？', explain: '答案是「寫了」，是「寫了又擦」。' },
        { id: 'ph6', img: 'ph-cry-laugh.png', before: '', join: '', noun: '又笑', ask: '什麼了又笑', look: '再看看圖片，妹妹剛剛還在掉眼淚，現在又笑出來了。', options: ['哭了', '寫了', '溼了', '開了'], clue: '提示：和「笑」相反的是什麼？', explain: '答案是「哭了」，是「哭了又笑」。' }
      ],
      say: [],
      /* 第二個短語：怎麼樣＋的＋什麼（課文的「寶貴的生命」、「偉大的英雄」） */
      phrase2: {
        intro: { example: '寶貴的生命', img: 'pq-life.png',
          parts: [{ text: '寶貴', role: '怎麼樣' }, { text: '的', role: '的' }, { text: '生命', role: '什麼' }],
          explain: '在東西的前面加上「怎麼樣的」，讓人知道它是什麼樣子。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-life.png', before: '', join: '的', noun: '生命', ask: '怎麼樣的生命', look: '再看看圖片，醫生小心的保護剛出生的小寶寶。', options: ['寶貴', '酸酸', '方形', '毛茸茸'], clue: '提示：生命非常重要，是怎麼樣的？', explain: '答案是「寶貴」，完整的短語是「寶貴的生命」。' },
          { id: 'p2-pq2', img: 'pq-scenery.png', before: '', join: '的', noun: '風景', ask: '怎麼樣的風景', look: '再看看圖片，山上的景色好美，讓人看得捨不得走。', options: ['迷人', '好吃', '吵鬧', '冰冷'], clue: '提示：很美、很吸引人，是怎麼樣的？', explain: '答案是「迷人」，完整的短語是「迷人的風景」。' },
          { id: 'p2-pq3', img: 'pq-hero.png', before: '', join: '的', noun: '英雄', ask: '怎麼樣的英雄', look: '再看看圖片，消防員冒險救出了小朋友。', options: ['偉大', '香甜', '透明', '方形'], clue: '提示：非常了不起，是怎麼樣的？', explain: '答案是「偉大」，完整的短語是「偉大的英雄」。' },
          { id: 'p2-pq4', img: 'pq-fossil.png', before: '', join: '的', noun: '化石', ask: '怎麼樣的化石', look: '再看看圖片，博物館裡放著很少見、很特別的化石。', options: ['珍奇', '甜美', '柔軟', '溼滑'], clue: '提示：又少見又寶貴，是怎麼樣的？', explain: '答案是「珍奇」，完整的短語是「珍奇的化石」。' },
          { id: 'p2-pq5', img: 'pq-expert.png', before: '', join: '的', noun: '經驗', ask: '怎麼樣的經驗', look: '再看看圖片，老師傅做了很多年，什麼都會。', options: ['豐富', '香甜', '圓圓', '冰涼'], clue: '提示：做了很多年，經驗很多，是怎麼樣的？', explain: '答案是「豐富」，完整的短語是「豐富的經驗」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-life.png', parts: ['寶貴', '的', '生命'] },
          { id: 'pq2', img: 'pq-scenery.png', parts: ['迷人', '的', '風景'] },
          { id: 'pq3', img: 'pq-hero.png', parts: ['偉大', '的', '英雄'] },
          { id: 'pq4', img: 'pq-fossil.png', parts: ['珍奇', '的', '化石'] },
          { id: 'pq5', img: 'pq-expert.png', parts: ['豐富', '的', '經驗'] }
        ]
      },
      words: [
        { word: '職業', meaning: '一個人用來賺錢生活的工作。', img: 'job.png' },
        { word: '奉獻', meaning: '把自己的力量全心付出給別人。', img: 'devote.png' }
      ],
      choose: [
        { id: 'pw1', word: '職業', options: ['爸爸的職業是公車司機。', '我把職業放進鉛筆盒。'], clue: '提示：想一想，「職業」是不是一個人做的工作？', explain: '第一句用得對：公車司機是一種工作。職業不能放進鉛筆盒。' },
        { id: 'pw2', word: '奉獻', options: ['志工阿姨奉獻自己的時間照顧老人。', '我奉獻了一碗麵給自己吃。'], clue: '提示：想一想，「奉獻」是不是為別人付出？', explain: '第一句用得對：阿姨為別人付出時間。自己吃麵不是奉獻。' }
      ],
      make: [
        { id: 'pm1', word: '職業', clue: '提示：想想看，你家人的職業是什麼？', model: '我媽媽的職業是護理師，每天在醫院照顧病人。' },
        { id: 'pm2', word: '奉獻', clue: '提示：想想看，誰為大家奉獻了什麼？', model: '老師奉獻了很多時間，幫我們準備比賽。' }
      ]
    },
    pattern: [
      { key: 'youde', id: 'yd', title: '有的……，有的……', img: 'youde.png',
        meaning: '把一群人或東西分成幾部分，用「有的」一個一個說出他們的樣子。',
        examples: ['操場上的同學，有的在跳繩，有的在打球。'],
        match: [
          { id: 'pt-yd-m1', img: 'pt-garden-flowers.png', front: '花園裡的花，有的是紅色，', options: ['有的是黃色。', '有的是星期一。', '有的是鉛筆。'], clue: '提示：花還有什麼顏色？', explain: '答案是「有的是黃色」：繼續說另一部分的花。' },
          { id: 'pt-yd-m2', img: 'pt-library-kids.png', front: '圖書館裡的小朋友，有的在看書，', options: ['有的在寫功課。', '有的在游泳。', '有的在放鞭炮。'], clue: '提示：在圖書館裡還可能做什麼？', explain: '答案是「有的在寫功課」：繼續說另一部分的小朋友。' },
          { id: 'pt-yd-m3', img: 'pt-zoo-animals.png', front: '動物園裡的動物，有的在睡覺，', options: ['有的在吃東西。', '有的在開車。', '有的在上數學課。'], clue: '提示：動物還可能做什麼？', explain: '答案是「有的在吃東西」：繼續說另一部分的動物。' }
        ],
        conj: [
          { id: 'pt-yd-c1', full: '下課時，同學們有的去盪鞦韆，有的去溜滑梯。', img: 'pt-playground.png', sentence: '下課時，同學們＿＿去盪鞦韆，＿＿去溜滑梯。', options: ['有的……有的……', '只要……就……', '雖然……但是……'], clue: '提示：把同學分成兩部分說。數數看有幾個空格。', explain: '答案是「有的……有的……」：分開說同學們做的事。' },
          { id: 'pt-yd-c2', full: '市場裡的水果，有的很甜，有的很酸。', img: 'pt-fruit-market.png', sentence: '市場裡的水果，＿＿很甜，＿＿很酸。', options: ['有的……有的……', '只要……就……', '雖然……但是……'], clue: '提示：把水果分成兩部分說。數數看有幾個空格。', explain: '答案是「有的……有的……」：分開說水果的味道。' },
          { id: 'pt-yd-c3', full: '天上的雲，有的像綿羊，有的像小船。', img: 'pt-cloud-shapes.png', sentence: '天上的雲，＿＿像綿羊，＿＿像小船。', options: ['有的……有的……', '只要……就……', '雖然……但是……'], clue: '提示：把雲分成兩部分說。數數看有幾個空格。', explain: '答案是「有的……有的……」：分開說雲的樣子。' }
        ],
        half: [
          { id: 'pt-yd-h1', front: '公園裡的人，有的在散步，', clue: '提示：公園裡的人還可能做什麼？記得要說「有的」。', model: '有的在打太極拳。' },
          { id: 'pt-yd-h2', front: '我們班的同學，有的喜歡畫畫，', clue: '提示：同學還喜歡做什麼？記得要說「有的」。', model: '有的喜歡唱歌。' }
        ],
        whole: [
          { id: 'pt-yd-w1', clue: '提示：先說一群人或東西，再用兩個「有的」分開說他們的樣子。', model: '海邊的人，有的在堆沙堡，有的在撿貝殼。' }
        ] },
      { key: 'zhiyao', id: 'zy', title: '只要……，就……', img: 'zhiyao.png',
        meaning: '「只要」說出一個條件，做到了，「就」會有後面的結果。',
        examples: ['只要每天運動，身體就會越來越好。'],
        match: [
          { id: 'pt-zy-m1', img: 'pt-water-plant.png', front: '只要每天幫小樹澆水，', options: ['它就會慢慢長高。', '它就會變成汽車。', '它就會唱歌。'], clue: '提示：每天澆水，小樹會怎麼樣？', explain: '答案是「它就會慢慢長高」：說出做到條件後的結果。' },
          { id: 'pt-zy-m2', img: 'pt-tidy-room.png', front: '只要把玩具放回原位，', options: ['房間就會很整齊。', '房間就會飛起來。', '玩具就會哭。'], clue: '提示：玩具收好，房間會怎麼樣？', explain: '答案是「房間就會很整齊」：說出做到條件後的結果。' },
          { id: 'pt-zy-m3', img: 'pt-ask-teacher.png', front: '只要你有不懂的地方，', options: ['就可以舉手問老師。', '就可以坐船去月球。', '就可以整天不吃飯。'], clue: '提示：有不懂的地方，可以怎麼做？', explain: '答案是「就可以舉手問老師」：說出遇到這種情形可以怎麼做。' }
        ],
        conj: [
          { id: 'pt-zy-c1', full: '只要按下這個按鈕，燈就會亮。', img: 'pt-light-button.png', sentence: '＿＿按下這個按鈕，燈＿會亮。', options: ['只要……就……', '有的……有的……', '雖然……但是……'], clue: '提示：前面是條件，後面是結果。數數看有幾個空格。', explain: '答案是「只要……就……」：按下按鈕，燈就亮。' },
          { id: 'pt-zy-c2', full: '只要大家一起努力，事情就能做好。', img: 'pt-teamwork.png', sentence: '＿＿大家一起努力，事情＿能做好。', options: ['只要……就……', '有的……有的……', '雖然……但是……'], clue: '提示：前面是條件，後面是結果。數數看有幾個空格。', explain: '答案是「只要……就……」：一起努力，事情就做得好。' },
          { id: 'pt-zy-c3', full: '只要一下雨，小狗就躲進屋子裡。', img: 'pt-rain-dog.png', sentence: '＿＿一下雨，小狗＿躲進屋子裡。', options: ['只要……就……', '有的……有的……', '雖然……但是……'], clue: '提示：前面是條件，後面是結果。數數看有幾個空格。', explain: '答案是「只要……就……」：一下雨，小狗就躲起來。' }
        ],
        half: [
          { id: 'pt-zy-h1', front: '只要早一點睡覺，', clue: '提示：早睡會有什麼好處？記得要說「就」。', model: '明天就不會遲到。' },
          { id: 'pt-zy-h2', front: '只要認真聽老師說話，', clue: '提示：認真聽會有什麼結果？記得要說「就」。', model: '就能學會新的東西。' }
        ],
        whole: [
          { id: 'pt-zy-w1', clue: '提示：先用「只要」說一個條件，再用「就」說出會有的結果。', model: '只要多喝水，嘴唇就不會乾乾的。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '修復師說，第一次修化石時，心情就好像剛入學的新生，緊張又興奮。',
          show: { sentence: '修好的化石像一件美麗的藝術品。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '拼恐龍骨架好像在玩一大盒拼圖。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把拼骨架比成別的事？', explain: '是譬喻：把拼骨架比成玩拼圖。' },
            { id: 'rh-si-y2', sentence: '他在修補化石。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把修化石比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['醫生的白袍像天使的翅膀。', '醫生穿著白袍。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「醫生的白袍像天使的翅膀」是譬喻。' },
            { id: 'rh-si-p2', options: ['急診室忙得好像菜市場。', '急診室裡有很多人。'], clue: '提示：找找看，哪一句有「好像」？它把急診室比成什麼？', explain: '「急診室忙得好像菜市場」是譬喻。' },
            { id: 'rh-si-p3', options: ['菊石的殼像一個捲起來的蚊香。', '菊石是一種化石。', '我看過菊石。'], clue: '提示：哪一句有「像」？它把菊石的殼比成什麼？', explain: '「菊石的殼像一個捲起來的蚊香」是譬喻。' },
            { id: 'rh-si-p4', options: ['記者的麥克風好像一支魔法棒。', '記者拿著麥克風。', '麥克風是黑色的。'], clue: '提示：哪一句有「好像」？', explain: '「記者的麥克風好像一支魔法棒」是譬喻。' },
            { id: 'rh-si-p5', options: ['醫護人員如同守護大家的城牆。', '醫護人員很辛苦。', '醫院很大。', '我去看醫生。'], clue: '提示：哪一句有「如同」？', explain: '「醫護人員如同守護大家的城牆」是譬喻。' },
            { id: 'rh-si-p6', options: ['化石像一本記錄地球歷史的書。', '化石很古老。', '博物館有化石。', '我在看化石。'], clue: '提示：哪一句有「像」？它把化石比成什麼？', explain: '「化石像一本記錄地球歷史的書」是譬喻。' }
          ] },
        { key: 'personify', name: '擬人', meaning: '把動物、東西或看不見的事物寫得像人一樣，會說話、會做人才會做的事。', example: '課文說急診室醫師要「和死神拔河」，好像死亡是一個會拉繩子的人。',
          show: { sentence: '時鐘催著我：「快一點，要遲到了！」', mark: ['催著我'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '小草在風中向我點頭微笑。', answer: true, mark: ['點頭微笑'], clue: '提示：小草會不會像人一樣點頭微笑？', explain: '是擬人：小草不會微笑，這句把小草寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '小草在風中搖動。', answer: false, clue: '提示：這句話裡的小草，有沒有做人才會做的事？', explain: '不是擬人：小草本來就會被風吹動。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['太陽公公笑瞇瞇的看著大家。', '太陽出來了。'], mark: ['笑瞇瞇的看著'], clue: '提示：哪一句的太陽會像人一樣笑？', explain: '「太陽公公笑瞇瞇的看著大家」是擬人。' },
            { id: 'rh-pe-p2', options: ['鬧鐘大聲的叫我起床。', '鬧鐘響了。'], mark: ['叫我起床'], clue: '提示：哪一句的鬧鐘像人一樣會叫人？', explain: '「鬧鐘大聲的叫我起床」是擬人。' },
            { id: 'rh-pe-p3', options: ['月亮躲在雲後面偷看我們。', '月亮被雲遮住了。', '今晚有月亮。'], mark: ['偷看我們'], clue: '提示：哪一句的月亮像人一樣會偷看？', explain: '「月亮躲在雲後面偷看我們」是擬人。' },
            { id: 'rh-pe-p4', options: ['風姐姐輕輕的摸著我的臉。', '風吹過來了。', '今天風很大。'], mark: ['輕輕的摸著'], clue: '提示：哪一句的風像人一樣會摸人？', explain: '「風姐姐輕輕的摸著我的臉」是擬人。' },
            { id: 'rh-pe-p5', options: ['書包張大嘴巴，等著吃我的課本。', '書包裡有課本。', '書包是藍色的。', '我背著書包。'], mark: ['張大嘴巴', '等著吃'], clue: '提示：哪一句的書包像人一樣會張嘴吃東西？', explain: '「書包張大嘴巴，等著吃我的課本」是擬人。' },
            { id: 'rh-pe-p6', options: ['雨滴在窗戶上跳舞。', '外面在下雨。', '窗戶溼溼的。', '我在看窗外。'], mark: ['跳舞'], clue: '提示：哪一句的雨滴像人一樣會跳舞？', explain: '「雨滴在窗戶上跳舞」是擬人。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '弟弟的手冷得像冰塊一樣。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把手比成冰塊。' },
        { id: 'rh2', sentence: '夜空中的星星好像一顆顆鑽石。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「好像」？', explain: '答案是「譬喻」：把星星比成鑽石。' },
        { id: 'rh3', sentence: '花兒張開笑臉歡迎春天。', answer: '擬人', mark: ['張開笑臉歡迎'], clue: '提示：花會不會像人一樣笑著歡迎？', explain: '答案是「擬人」：把花寫得像人一樣。' },
        { id: 'rh4', sentence: '小河一路唱著歌往前跑。', answer: '擬人', mark: ['唱著歌'], clue: '提示：小河會不會像人一樣唱歌？', explain: '答案是「擬人」：把小河寫得像人一樣。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W04 = d; }
})(this);

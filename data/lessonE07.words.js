/* 二下（翰林）第 7 課〈色彩變變變〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['妹妹和姐姐', '明光和同學', '語安和小晴', '農夫'], paras: [1, 3], why: '課文裡，姐姐教妹妹調顏色。' },
      { id: 'wh-shi', key: '事', options: ['妹妹學會用三種顏料調出很多顏色', '妹妹去買新的顏料', '姐姐參加畫畫比賽', '妹妹去看彩虹展覽'], paras: [2, 3], why: '顏料不夠，姐姐教妹妹用紅、黃、藍調出新顏色。' },
      { id: 'wh-time', key: '時', options: ['放學後，下過雨的時候', '一大早', '過年時', '半夜'], paras: [2], why: '下過雨後出現彩虹，那時是放學後。' },
      { id: 'wh-di', key: '地', options: ['家裡', '學校操場', '公園', '海邊'], paras: [2, 4], why: '妹妹在家打開顏料盒畫畫，等媽媽回家。' },
      { id: 'wh-wu', key: '物', options: ['調色盤、顏料和水彩筆', '足球和球門', '回收桶', '雨傘'], paras: [1, 3], why: '妹妹用調色盤、顏料和水彩筆畫畫。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['妹妹想畫什麼？', '打開顏料盒後，發現少了什麼？'], why: '妹妹想畫彩虹，可是有些顏料用完、有些不見了，所以覺得難過。' },
      qj: { think: ['顏料不夠時，姐妹有沒有放棄？', '她們用了什麼方法？'], why: '姐妹沒有放棄，動手把顏料加在一起，變出了需要的顏色，所以遇到問題要想辦法、動手試。' }
    },
    talkChoices: {
      k1: { good: ['我會用藍色和白色，因為海水是藍的，浪花是白的。', '我會用深藍和淺藍，因為海有深的地方，也有淺的地方。'], bad: ['我會在海邊畫畫，因為那裡風很涼，坐起來好舒服。', '我會用一張很大的圖畫紙，還會準備水彩筆和小水桶。'], why: '題目問用哪些顏色、為什麼。「風很涼」沒有說顏色；「水彩筆和小水桶」是用具，不是顏色。' },
      k2: { good: ['我自己試著摺紙飛機，結果飛得好遠。', '我試著自己綁鞋帶，綁了好幾次終於成功了。'], bad: ['我看過哥哥做紙飛機，他的手好靈巧。', '我很想試試看做蛋糕，可是媽媽說要等長大。'], why: '題目要說自己動手試過的事和結果。「看過哥哥做紙飛機」不是自己動手；「很想試試看」還沒有做，也沒有結果。' }
    },
    hanzi: [
      { id: 'h-盤', combo: { layout: 'tb', parts: [['般', 's', ''], ['皿', 'm', '器具']] }, char: '盤', zhuyin: 'ㄆㄢˊ', radical: '皿', strokes: 15, words: ['調色盤', '盤子'], say: '盤，盤子的盤', cloze: '＿子', img: 'palette.png', options: ['盤', '般', '搬', '盆'], clue: '這個字的上面是「般」，下面是「皿」。', explain: '答案是「盤」；「般」的下面沒有「皿」，「搬」的左邊是手的樣子，「盆」的上面是「分」。', parts: ['般', '皿'], story: '下面的「皿」是裝東西的器具，上面的「般」念起來像。扁扁的器具，就是「盤」。', sentence: '我把餅乾放在盤子上。', build: { layout: 'tb', show: ['般', '？'], answer: '皿', options: ['皿', '血', '四', '山'], clue: '想一想：裝東西的器具，下面放這個部首。' } },
      { id: 'h-藍', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['監', 's', '']] }, char: '藍', zhuyin: 'ㄌㄢˊ', radical: '艸', strokes: 18, words: ['藍', '藍天'], say: '藍，藍天的藍', cloze: '＿天', img: 'blue.png', options: ['藍', '籃', '監', '濫'], clue: '這個字的上面是草字頭，下面是「監」。', explain: '答案是「藍」；「籃」的上面是竹字頭，「監」的上面沒有草字頭，「濫」的左邊是三點水。', parts: ['艹', '監'], story: '古時候用一種草做成染料，染出青青的顏色，就是「藍」。', sentence: '今天的天空好藍。', build: { layout: 'tb', show: ['？', '監'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：古時候用植物做染料，上面放草字頭。' } },
      { id: 'h-魔', combo: { type: '形聲字', pict: '外面的「麻」念起來像這個字，裡面是「鬼」，表示神奇、會變化。' }, char: '魔', zhuyin: 'ㄇㄛˊ', radical: '鬼', strokes: 21, words: ['魔法', '魔術'], say: '魔，魔術的魔', cloze: '＿術', img: 'magic.png', options: ['魔', '麻', '磨', '摩'], clue: '這個字的上面是「麻」，下面是「鬼」。', explain: '答案是「魔」；「麻」的下面沒有「鬼」，「磨」的下面是「石」，「摩」的下面是「手」。', parts: ['麻', '鬼'], story: '「麻」念起來像，「鬼」表示神奇古怪，會變來變去，就是「魔」。', sentence: '叔叔表演了一場魔術。' },
      { id: 'h-幾', combo: { type: '會意字', pict: '上面是兩個小小的「幺」，像細細的絲，表示很細微、不多。' }, char: '幾', zhuyin: 'ㄐㄧˇ', radical: '幺', strokes: 12, words: ['幾', '幾個'], say: '幾，幾個的幾', cloze: '＿個', img: 'some.png', options: ['幾', '機', '饑', '級'], clue: '這個字的上面有兩個「幺」。', explain: '答案是「幾」；「機」的左邊是木字旁，「饑」的左邊是食字旁，「級」的左邊是糸字旁。', parts: ['幺', '幺', '戍'], story: '上面兩個小小的幺，表示不多，就是「幾」。', sentence: '你家有幾個人？' },
      { id: 'h-調', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['周', 's', '']] }, char: '調', zhuyin: 'ㄊㄧㄠˊ', radical: '言', strokes: 15, words: ['調色盤', '調皮'], say: '調，調皮的調', cloze: '＿皮', img: 'palette.png', options: ['調', '週', '雕', '綢'], clue: '這個字的左邊是言字旁，右邊是「周」。', explain: '答案是「調」；「週」的外面是辵字旁，「雕」的右邊是「隹」，「綢」的左邊是糸字旁。', parts: ['言', '周'], story: '用話把大家的意見協和好，就是「調」。', sentence: '姊姊幫我調出綠色。', build: { layout: 'lr', show: ['？', '周'], answer: '言', options: ['言', '口', '金', '木'], clue: '想一想：把大家的話協和好，左邊放說話的部首。' } },
      { id: 'h-配', combo: { layout: 'lr', parts: [['酉', 'm', '酒罈'], ['己', 's', '']] }, char: '配', zhuyin: 'ㄆㄟˋ', radical: '酉', strokes: 10, words: ['配', '配合'], say: '配，配合的配', cloze: '＿合', img: 'match-color.png', options: ['配', '記', '紀', '酒'], clue: '這個字的左邊是「酉」，右邊是「己」。', explain: '答案是「配」；「記」的左邊是言字旁，「紀」的左邊是糸字旁，「酒」的左邊是三點水。', parts: ['酉', '己'], story: '古時候把酒調好搭在一起，就是「配」。', sentence: '藍色和白色配在一起真好看。', build: { layout: 'lr', show: ['酉', '？'], answer: '己', options: ['己', '巳', '乙', '弓'], clue: '想一想：右邊放一個像彎彎繩子、念「ㄐㄧˇ」的部件。' } },
      { id: 'h-顏', combo: { layout: 'lr', parts: [['彥', 's', ''], ['頁', 'm', '頭']] }, char: '顏', zhuyin: 'ㄧㄢˊ', radical: '頁', strokes: 18, words: ['顏色', '顏料'], say: '顏，顏料的顏', cloze: '＿料', img: 'colors.png', options: ['顏', '頁', '彥', '額'], clue: '這個字的左邊是「彥」，右邊是「頁」。', explain: '答案是「顏」；「頁」的左邊沒有「彥」，「彥」的右邊沒有「頁」，「額」的左邊是「客」。', parts: ['彥', '頁'], story: '右邊的「頁」跟頭和臉有關，臉上的氣色，後來也指各種色彩，就是「顏」。', sentence: '這朵花的顏色好漂亮。', build: { layout: 'lr', show: ['彥', '？'], answer: '頁', options: ['頁', '貝', '見', '欠'], clue: '想一想：跟頭和臉有關，右邊放這個部首。' } },
      { id: 'h-料', combo: { type: '會意字', pict: '左邊是「米」，右邊是「斗」。用斗來量米，就是這個字。' }, char: '料', zhuyin: 'ㄌㄧㄠˋ', radical: '斗', strokes: 10, words: ['顏料', '飲料'], say: '料，飲料的料', cloze: '飲＿', img: 'paint.png', options: ['料', '科', '斜', '粉'], clue: '這個字的左邊是「米」，右邊是「斗」。', explain: '答案是「料」；「科」的左邊是禾字旁，「斜」的左邊是「余」，「粉」的右邊是「分」。', parts: ['米', '斗'], story: '用斗量米，準備做事的東西，就是材「料」。', sentence: '我把顏料擠在盤子裡。' },
      { id: 'h-經', combo: { layout: 'lr', parts: [['糹', 'm', '絲線'], ['巠', 's', '']] }, char: '經', zhuyin: 'ㄐㄧㄥ', radical: '糸', strokes: 13, words: ['已經', '經過'], say: '經，經過的經', cloze: '＿過', img: 'already.png', options: ['經', '輕', '徑', '莖'], clue: '這個字的左邊是糸字旁，右邊是「巠」。', explain: '答案是「經」；「輕」的左邊是車字旁，「徑」的左邊是雙人旁，「莖」的上面是草字頭。', parts: ['糹', '巠'], story: '織布時直直穿過去的絲線，就是「經」。', sentence: '天已經黑了。', build: { layout: 'lr', show: ['？', '巠'], answer: '糹', options: ['糹', '木', '扌', '氵'], clue: '想一想：織布時直直的絲線，左邊放這個部首。' } },
      { id: 'h-呵', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['可', 's', '']] }, char: '呵', zhuyin: 'ㄏㄜ', radical: '口', strokes: 8, words: ['呵', '笑呵呵'], say: '呵，笑呵呵的呵', cloze: '笑＿呵', img: 'wow.png', options: ['呵', '河', '何', '可'], clue: '這個字的左邊是口字旁，右邊是「可」。', explain: '答案是「呵」；「河」的左邊是三點水，「何」的左邊是人字旁，「可」的左邊什麼都沒有。', parts: ['口', '可'], story: '開口說「可」以，開心的笑出聲，就是「呵」。', sentence: '爺爺笑呵呵的看著我們。', build: { layout: 'lr', show: ['？', '可'], answer: '口', options: ['口', '木', '扌', '氵'], clue: '想一想：張嘴笑出聲，左邊放嘴巴的部首。' } },
      { id: 'h-將', combo: { type: '形聲字', pict: '左邊的「爿」念起來有點像這個字，右邊上面是「夕」，下面是「寸」。' }, char: '將', zhuyin: 'ㄐㄧㄤ', radical: '寸', strokes: 11, words: ['將', '將來'], say: '將，將來的將', cloze: '＿來', img: 'put.png', options: ['將', '獎', '漿', '醬'], clue: '這個字的左邊是「爿」，右邊上面是「夕」、下面是「寸」。', explain: '答案是「將」；「獎」的下面是「大」，「漿」的下面是「水」，「醬」的下面是「酉」。', parts: ['爿', '夕', '寸'], story: '用手拿著東西放好，也表示以後，就是「將」。', sentence: '我將書本放回書架。' },
      { id: 'h-混', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['昆', 's', '']] }, char: '混', zhuyin: 'ㄏㄨㄣˋ', radical: '水', strokes: 11, words: ['混合', '混亂'], say: '混，混亂的混', cloze: '＿亂', img: 'mix.png', options: ['混', '棍', '昆', '渴'], clue: '這個字的左邊是三點水，右邊是「昆」。', explain: '答案是「混」；「棍」的左邊是木字旁，「昆」的左邊沒有三點水，「渴」的右邊是「曷」。', parts: ['氵', '昆'], story: '水流在一起分不開，就是「混」。', sentence: '把紅色和白色混在一起，就變成粉紅色。', build: { layout: 'lr', show: ['？', '昆'], answer: '氵', options: ['氵', '扌', '木', '亻'], clue: '想一想：水攪在一起，左邊放這個部首。' } },
      { id: 'h-橙', combo: { layout: 'lr', parts: [['木', 'm', '樹木'], ['登', 's', '']] }, char: '橙', zhuyin: 'ㄔㄥˊ', radical: '木', strokes: 16, words: ['橙色', '柳橙'], say: '橙，柳橙的橙', cloze: '柳＿', img: 'orange.png', options: ['橙', '燈', '登', '澄'], clue: '這個字的左邊是木字旁，右邊是「登」。', explain: '答案是「橙」；「燈」的左邊是火字旁，「登」的左邊沒有木字旁，「澄」的左邊是三點水。', parts: ['木', '登'], story: '長在樹上，右邊的「登」念起來像，就是柳「橙」。', sentence: '我喜歡吃柳橙。', build: { layout: 'lr', show: ['？', '登'], answer: '木', options: ['木', '火', '扌', '禾'], clue: '想一想：長在樹上的水果，左邊放這個部首。' } },
      { id: 'h-棒', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['奉', 's', '']] }, char: '棒', zhuyin: 'ㄅㄤˋ', radical: '木', strokes: 12, words: ['魔法棒', '棒球'], say: '棒，棒球的棒', cloze: '＿球', img: 'wand.png', options: ['棒', '捧', '奉', '蜂'], clue: '這個字的左邊是木字旁，右邊是「奉」。', explain: '答案是「棒」；「捧」的左邊是手的樣子，「奉」的左邊沒有木字旁，「蜂」的左邊是虫字旁。', parts: ['木', '奉'], story: '用樹幹做成細長的棍子，就是「棒」。', sentence: '你畫得真棒！', build: { layout: 'lr', show: ['？', '奉'], answer: '木', options: ['木', '扌', '火', '禾'], clue: '想一想：細長的棍子用樹幹做成，左邊放這個部首。' } },
      { id: 'h-神', combo: { layout: 'lr', parts: [['礻', 'm', '祭拜'], ['申', 's', '']] }, char: '神', zhuyin: 'ㄕㄣˊ', radical: '示', strokes: 10, words: ['神奇', '精神'], say: '神，精神的神', cloze: '精＿', img: 'amazing.png', options: ['神', '伸', '紳', '申'], clue: '這個字的左邊是示字旁，右邊是「申」。', explain: '答案是「神」；「伸」的左邊是人字旁，「紳」的左邊是糸字旁，「申」的左邊什麼都沒有。', parts: ['礻', '申'], story: '左邊的示字旁跟祭拜有關，天上管萬物的，就是「神」。', sentence: '這個魔術好神奇。', build: { layout: 'lr', show: ['？', '申'], answer: '礻', options: ['礻', '衤', '扌', '木'], clue: '想一想：向天上祈求，左邊放示字旁。' } }
    ],
    vocab: [
      { id: 'v-調色盤', cloze: true, clozeOptions: ['調色盤', '鉛筆盒', '垃圾桶', '電冰箱'], word: '調色盤', meaning: '畫畫時，用來把顏料攪在一起的扁平用具。', example: '姐姐在＿＿＿上擠了好多顏料。', img: 'palette.png', options: ['調色盤', '配', '已經', '魔法棒'] },
      { id: 'v-配', cloze: true, clozeOptions: ['配', '吃', '跑', '哭'], word: '配', meaning: '把兩樣東西放在一起，互相搭著用。', example: '白襯衫＿藍裙子，真好看。', img: 'match-color.png', options: ['配', '藍', '有趣', '神奇'] },
      { id: 'v-藍', cloze: true, clozeOptions: ['藍', '黑', '苦', '甜'], word: '藍', meaning: '像晴朗天空那樣的顏色。', example: '大海是＿色的。', img: 'blue.png', options: ['藍', '顏色', '呵', '調色盤'] },
      { id: 'v-顏色', cloze: true, clozeOptions: ['顏色', '聲音', '味道', '房間'], word: '顏色', meaning: '東西看起來紅、黃、綠等不同的樣子。', example: '彩虹有七種＿＿。', img: 'colors.png', options: ['顏色', '魔法', '將', '配'] },
      { id: 'v-魔法', cloze: true, clozeOptions: ['魔法', '掃把', '鉛筆', '雨傘'], word: '魔法', meaning: '故事裡能讓東西突然改變的神奇本領。', example: '故事裡的仙女會用＿＿把南瓜變成馬車。', img: 'magic.png', options: ['魔法', '顏料', '混合', '藍'] },
      { id: 'v-顏料', cloze: true, clozeOptions: ['顏料', '牙膏', '果汁', '沙子'], word: '顏料', meaning: '畫畫時用來塗上色彩的東西。', example: '我把紅色的＿＿擠在紙上。', img: 'paint.png', options: ['顏料', '幾', '橙色', '顏色'] },
      { id: 'v-幾', cloze: true, clozeOptions: ['幾', '很', '都', '也'], word: '幾', meaning: '問數量多少；也指不多的數目。', example: '你今年＿歲了？', img: 'some.png', options: ['幾', '已經', '魔法棒', '魔法'] },
      { id: 'v-已經', cloze: true, clozeOptions: ['已經', '還沒', '從來', '不會'], word: '已經', meaning: '事情做完了、過去了。', example: '天＿＿黑了，快回家吧。', img: 'already.png', options: ['已經', '有趣', '神奇', '顏料'] },
      { id: 'v-有趣', cloze: true, clozeOptions: ['有趣', '無聊', '可怕', '難過'], word: '有趣', meaning: '好玩、讓人想一直做下去。', example: '這個遊戲好＿＿，大家都愛玩。', img: 'fun.png', options: ['有趣', '呵', '調色盤', '幾'] },
      { id: 'v-呵', cloze: true, clozeOptions: ['呵', '嗎', '呢', '吧'], word: '呵', meaning: '表示開心、驚喜的語氣。', example: '好好吃＿！我還要一碗。', img: 'wow.png', options: ['呵', '將', '配', '已經'] },
      { id: 'v-將', cloze: true, clozeOptions: ['將', '被', '從', '跟'], word: '將', meaning: '和「把」一樣的意思。', example: '請＿垃圾丟進垃圾桶。', img: 'put.png', options: ['將', '混合', '藍', '有趣'] },
      { id: 'v-混合', cloze: true, clozeOptions: ['混合', '分開', '丟掉', '藏好'], word: '混合', meaning: '把不同的東西攪在一起。', example: '把麵粉和水＿＿，就能做麵團。', img: 'mix.png', options: ['混合', '橙色', '顏色', '呵'] },
      { id: 'v-橙色', cloze: true, clozeOptions: ['橙色', '黑色', '白色', '灰色'], word: '橙色', meaning: '像柳丁、橘子外皮那樣，介於紅和黃中間。', example: '夕陽把天空染成了＿＿。', img: 'orange.png', options: ['橙色', '魔法棒', '魔法', '將'] },
      { id: 'v-魔法棒', cloze: true, clozeOptions: ['魔法棒', '鍋鏟', '牙刷', '湯匙'], word: '魔法棒', meaning: '變把戲時拿在手上揮動的細長小棍子。', example: '小仙女揮一揮＿＿＿，變出一朵花。', img: 'wand.png', options: ['魔法棒', '神奇', '顏料', '混合'] },
      { id: 'v-神奇', cloze: true, clozeOptions: ['神奇', '無聊', '普通', '難吃'], word: '神奇', meaning: '非常特別、讓人想不到。', example: '種子長成大樹，真是＿＿。', img: 'amazing.png', options: ['神奇', '調色盤', '幾', '橙色'] }
    ],
    charwords: [
      { id: 'cw-盤', char: '盤', img: 'cw-plate.png', charMeaning: '扁平、可以裝東西的器具。', word: '盤子', meaning: '裝菜或水果的扁平器具。', example: '媽媽把水果放在＿＿裡。', options: ['盤子', '藍天', '配合', '將來'] },
      { id: 'cw-藍', char: '藍', img: 'cw-blue-sky.png', charMeaning: '像晴天天空的顏色。', word: '藍天', meaning: '晴朗時頭上青青的一片。', example: '白雲在＿＿上飄。', options: ['藍天', '魔術', '顏色', '混亂'] },
      { id: 'cw-魔', char: '魔', img: 'cw-magic-show.png', charMeaning: '神奇的、會變化的。', word: '魔術', meaning: '用快手和道具變出讓人驚奇的表演。', example: '叔叔會變＿＿。', options: ['魔術', '幾個', '飲料', '柳橙'] },
      { id: 'cw-幾', char: '幾', img: 'cw-how-many.png', charMeaning: '問數量。', word: '幾個', meaning: '問有多少；也指不多的數量。', example: '桌上有＿＿蘋果？', options: ['幾個', '調皮', '經過', '棒球'] },
      { id: 'cw-調', char: '調', img: 'cw-naughty.png', charMeaning: '混合；不聽話、愛搗蛋。', word: '調皮', meaning: '不聽話、愛搗蛋。', example: '弟弟很＿＿，常常躲起來嚇我。', options: ['調皮', '配合', '呵呵', '精神'] },
      { id: 'cw-配', char: '配', img: 'cw-cooperate.png', charMeaning: '搭在一起。', word: '配合', meaning: '大家互相幫忙、一起完成。', example: '大家要互相＿＿，才能把事情做好。', options: ['配合', '顏色', '將來', '盤子'] },
      { id: 'cw-顏', char: '顏', img: 'cw-rainbow.png', charMeaning: '色彩。', word: '顏色', meaning: '東西看起來紅、黃、綠等不同的樣子。', example: '彩虹有七種＿＿。', options: ['顏色', '飲料', '混亂', '藍天'] },
      { id: 'cw-料', char: '料', img: 'cw-drink.png', charMeaning: '材料、東西。', word: '飲料', meaning: '可以喝的果汁、汽水等。', example: '天氣熱，我想喝冰涼的＿＿。', options: ['飲料', '經過', '柳橙', '魔術'] },
      { id: 'cw-經', char: '經', img: 'cw-pass-by.png', charMeaning: '經歷、通過。', word: '經過', meaning: '從某個地方走到另一邊去。', example: '上學時會＿＿一座小橋。', options: ['經過', '呵呵', '棒球', '幾個'] },
      { id: 'cw-呵', char: '呵', img: 'cw-chuckle.png', charMeaning: '開心的語氣、笑聲。', word: '呵呵', meaning: '笑的聲音。', example: '爺爺＿＿的笑了。', options: ['呵呵', '將來', '精神', '調皮'] },
      { id: 'cw-將', char: '將', img: 'cw-future.png', charMeaning: '把；以後。', word: '將來', meaning: '以後的日子。', example: '我＿＿想當老師。', options: ['將來', '混亂', '盤子', '配合'] },
      { id: 'cw-混', char: '混', img: 'cw-messy.png', charMeaning: '攪在一起。', word: '混亂', meaning: '雜七雜八、沒有次序。', example: '下課時教室有點＿＿。', options: ['混亂', '柳橙', '藍天', '顏色'] },
      { id: 'cw-橙', char: '橙', img: 'cw-orange-fruit.png', charMeaning: '一種水果；紅黃之間的顏色。', word: '柳橙', meaning: '一種黃色、酸甜多汁的水果。', example: '我喜歡喝＿＿汁。', options: ['柳橙', '棒球', '魔術', '飲料'] },
      { id: 'cw-棒', char: '棒', img: 'cw-baseball.png', charMeaning: '細長的棍子；很好。', word: '棒球', meaning: '用長棍子把小小的白色圓東西打遠的運動。', example: '哥哥參加＿＿隊。', options: ['棒球', '精神', '幾個', '經過'] },
      { id: 'cw-神', char: '神', img: 'cw-energetic.png', charMeaning: '天上的神明；奇妙。', word: '精神', meaning: '活力、有力氣的樣子。', example: '睡飽了，我覺得很有＿＿。', options: ['精神', '盤子', '調皮', '呵呵'] }
    ],
    idioms: [
      { id: 'i-和顏悅色', situationImg: 'id-kind-teacher.png',
        anim: {
          fix: { a: { pt: ['🎨', 50, 82, 10] }, s: { 1: [['shake', 'b'], ['shake', 'pt']] } },
          bg: 'school', a: { a: ['👩‍🏫', 35, 58, 13], b: ['🧒', 65, 64, 12], c: ['😊', 35, 30, 10] },
          s: [['小明打翻了顏料，好緊張。', [['in', 'b'], ['shake', 'b']]],
            ['老師走過來，臉上帶著微笑。', [['in', 'a'], ['pop', 'c']]],
            ['老師溫柔的說：「沒關係，我們一起擦乾淨。」', [['bob', 'a'], ['bob', 'b']]]] },
        idiom: '和顏悅色', char: '顏', meaning: '臉色溫和、表情高興，讓人覺得很親切。', example: '奶奶總是和顏悅色的跟鄰居打招呼。', situation: '小明打翻東西，老師卻溫柔的笑著安慰他。',
        fill: { options: ['護士阿姨＿＿＿＿的對我說：「不要怕，一下就好。」', '他氣得滿臉通紅，＿＿＿＿的大罵。'], clue: '提示：哪一句的人臉色溫和、很親切？', explain: '第一句用得對：護士阿姨很溫柔。第二句的人在生氣，句子說不通。' } },
      { id: 'i-出乎意料', situationImg: 'id-surprise-win.png',
        anim: {
          fix: { a: { k1: ['👧', 22, 42, 9], k2: ['👦', 38, 42, 9] }, s: { 2: [['jump', 'b'], ['bob', 'k1'], ['bob', 'k2']], 3: [['mv', 'a', [76, 66, 1200]], ['shine', 'c']] } },
          bg: 'park', a: { a: ['🐢', 30, 66, 12], b: ['🐇', 60, 66, 12], c: ['🏁', 80, 58, 11] },
          s: [['烏龜和兔子比賽跑步。', [['in', 'a'], ['in', 'b']]],
            ['大家都覺得兔子一定會贏。', [['jump', 'b']]],
            ['沒想到，最後是烏龜先到終點！', [['mv', 'a'], ['pop', 'c']]]] },
        idiom: '出乎意料', char: '料', meaning: '事情的結果和原本想的不一樣。', example: '這次比賽的結果出乎意料，最矮的隊伍贏了。', situation: '大家以為兔子會贏，結果烏龜先到終點。',
        fill: { options: ['本來以為會下雨，＿＿＿＿的是，今天出大太陽。', '我照著食譜做，蛋糕跟想的一模一樣，真是＿＿＿＿。'], clue: '提示：哪一句的結果和原本想的不一樣？', explain: '第一句用得對：以為下雨卻出太陽。第二句跟想的一樣，句子說不通。' } },
      { id: 'i-一氣呵成', situationImg: 'id-draw-fast.png',
        anim: {
          fix: { a: { a: ['👧', 35, 60, 13] } },
          bg: 'desk', a: { a: ['🧒', 35, 60, 13], b: ['🖌️', 60, 55, 11], c: ['🖼️', 75, 40, 11] },
          s: [['妹妹拿起水彩筆。', [['in', 'a'], ['in', 'b']]],
            ['她一筆接一筆，一次也沒停下來。', [['wig', 'b'], ['mv', 'b']]],
            ['一下子，漂亮的圖畫完成了！', [['pop', 'c'], ['jump', 'a']]]] },
        idiom: '一氣呵成', char: '呵', meaning: '一口氣做完，中間沒有停下來。', example: '哥哥寫作文一氣呵成，很快就寫好了。', situation: '妹妹拿起筆，一次也沒停，就把畫畫好了。',
        fill: { options: ['姐姐彈鋼琴＿＿＿＿，從頭彈到尾都沒有停。', '他寫一個字就跑去玩，寫字＿＿＿＿。'], clue: '提示：哪一句是一口氣做完、沒有停？', explain: '第一句用得對：從頭彈到尾沒有停。第二句寫一個字就跑去玩，句子說不通。' } },
      { id: 'i-將心比心', situationImg: 'id-share-umbrella.png',
        anim: {
          fix: { a: { rain: ['🌧️', 14, 18, 13] }, at: { c: [52, 40] }, s: { 3: [['pop', 'c'], ['mv', 'a', [45, 62, 1200]], ['mv', 'b', [58, 62, 1200]]] } },
          bg: 'school', a: { a: ['👦', 35, 62, 13], b: ['👧', 65, 62, 13], c: ['☂️', 50, 35, 12] },
          s: [['下雨了，小美沒有帶傘。', [['in', 'b'], ['shake', 'b']]],
            ['小華想：「如果是我淋雨，一定很難受。」', [['in', 'a'], ['bob', 'a']]],
            ['他把傘分給小美一起撐。', [['pop', 'c'], ['mv', 'a']]]] },
        idiom: '將心比心', char: '將', meaning: '想一想如果自己是對方，會有什麼感受。', example: '將心比心，你不喜歡被笑，就不要笑別人。', situation: '小華想到淋雨的難受，就把傘分給小美。',
        fill: { options: ['＿＿＿＿，我不想被推，所以排隊也不推別人。', '他＿＿＿＿，故意把同學的書弄掉。'], clue: '提示：哪一句是想著別人的感受？', explain: '第一句用得對：自己不想被推，也不推別人。故意弄掉同學的書，句子說不通。' } },
      { id: 'i-聚精會神', situationImg: 'id-focus-read.png',
        anim: {
          fix: { a: { m: ['👩', 86, 58, 14] }, s: { 3: [['in', 'm'], ['bob', 'm']] } },
          bg: 'room', a: { a: ['🧒', 45, 60, 13], b: ['📖', 60, 66, 11], c: ['💡', 45, 30, 10] },
          s: [['弟弟打開一本故事書。', [['in', 'a'], ['in', 'b']]],
            ['他眼睛一直看著書，動也不動。', [['bob', 'b']]],
            ['連媽媽叫他都沒聽見。', [['pop', 'c']]]] },
        idiom: '聚精會神', char: '神', meaning: '把心思全部放在一件事上，非常專心。', example: '上課時，大家都聚精會神的聽老師說故事。', situation: '弟弟看書看得好專心，連媽媽叫他都沒聽見。',
        fill: { options: ['哥哥＿＿＿＿的拼著模型，一點聲音也沒有。', '他一邊看電視一邊玩，寫功課很不＿＿＿＿，常常分心。'], clue: '提示：哪一句的人非常專心？', explain: '第一句用得對：哥哥專心拼模型。第二句說他常常分心，句子說不通。' } },
      { id: 'i-魚目混珠', situationImg: 'id-fake-pearl.png',
        anim: { bg: 'home', a: { a: ['🦪', 35, 62, 12], b: ['🐟', 65, 62, 12], c: ['🔍', 50, 35, 11] },
          s: [['盒子裡放著亮亮的珍珠。', [['in', 'a']]],
            ['有人偷偷放進一顆魚眼睛，假裝是珍珠。', [['in', 'b'], ['wig', 'b']]],
            ['仔細一看，就發現是假的！', [['pop', 'c'], ['shake', 'b']]]] },
        idiom: '魚目混珠', char: '混', meaning: '拿假的東西冒充真的。', example: '他拿塑膠花魚目混珠，假裝是真的玫瑰。', situation: '有人把魚眼睛混在珍珠裡，假裝是珍珠。',
        fill: { options: ['老闆用假的名牌包＿＿＿＿，被客人發現了。', '這顆真的鑽石亮晶晶，一點也不＿＿＿＿。'], clue: '提示：哪一句是拿假的冒充真的？', explain: '第一句用得對：假包冒充名牌。第二句說的是真鑽石，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-盤', char: '盤', wrong: '般', sentence: '桌上有一個大盤子。', options: ['盤', '般', '盆'], clue: '這裡是說裝菜的扁平器具，想一想，哪一個字的下面是「皿」？', explain: '要改成「盤」。裝菜的器具是「盤子」；「般」是一般的般。' },
      { id: 'fx-藍', char: '藍', wrong: '籃', sentence: '大海是一片深藍色。', options: ['藍', '籃', '監'], clue: '這裡是說顏色，想一想，哪一個字的上面是草字頭？', explain: '要改成「藍」。顏色是「藍色」；「籃」是籃子的籃。' },
      { id: 'fx-魔', char: '魔', wrong: '磨', sentence: '哥哥會變魔術。', options: ['魔', '磨', '摩'], clue: '這裡是說神奇的表演，想一想，哪一個字的下面是「鬼」？', explain: '要改成「魔」。神奇的表演是「魔術」；「磨」是磨刀的磨。' },
      { id: 'fx-幾', char: '幾', wrong: '機', sentence: '你有幾枝鉛筆？', options: ['幾', '機', '級'], clue: '這裡是說問數量，想一想，哪一個字的左邊沒有木字旁？', explain: '要改成「幾」。問數量用「幾」；「機」是飛機的機。' },
      { id: 'fx-調', char: '調', wrong: '週', sentence: '弟弟很調皮，常常躲起來。', options: ['調', '週', '雕'], clue: '這裡是說愛搗蛋，想一想，哪一個字的左邊是言字旁？', explain: '要改成「調」。愛搗蛋是「調皮」；「週」是週末的週。' },
      { id: 'fx-配', char: '配', wrong: '記', sentence: '這頂帽子配這件衣服剛好。', options: ['配', '記', '紀'], clue: '這裡是說搭在一起，想一想，哪一個字的左邊是「酉」？', explain: '要改成「配」。搭在一起是「配」；「記」是記得的記。' },
      { id: 'fx-顏', char: '顏', wrong: '額', sentence: '這幅畫的顏色好亮。', options: ['顏', '額', '頁'], clue: '這裡是說色彩，想一想，哪一個字的左邊是「彥」？', explain: '要改成「顏」。色彩是「顏色」；「額」是額頭的額。' },
      { id: 'fx-料', char: '料', wrong: '科', sentence: '我買了一瓶飲料。', options: ['料', '科', '斜'], clue: '這裡是說可以喝的東西，想一想，哪一個字的左邊是「米」？', explain: '要改成「料」。可以喝的東西是「飲料」；「科」是科學的科。' },
      { id: 'fx-經', char: '經', wrong: '輕', sentence: '我們經過一座公園。', options: ['經', '輕', '徑'], clue: '這裡是說從旁邊走過去，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「經」。從旁邊走過去是「經過」；「輕」是輕重的輕。' },
      { id: 'fx-呵', char: '呵', wrong: '河', sentence: '外婆一直笑，笑得好開心：呵！', options: ['呵', '河', '何'], clue: '這裡是說開心的語氣，想一想，哪一個字的左邊是口字旁？', explain: '要改成「呵」。開心的語氣用「呵」；「河」是小河的河。' },
      { id: 'fx-將', char: '將', wrong: '獎', sentence: '請將門關好。', options: ['將', '獎', '漿'], clue: '這裡是說「把」的意思，想一想，哪一個字的右下是「寸」？', explain: '要改成「將」。「把」的意思用「將」；「獎」是得獎的獎。' },
      { id: 'fx-混', char: '混', wrong: '棍', sentence: '把沙子和水混在一起。', options: ['混', '棍', '昆'], clue: '這裡是說攪在一起，想一想，哪一個字的左邊是三點水？', explain: '要改成「混」。攪在一起是「混」；「棍」是木棍的棍。' },
      { id: 'fx-橙', char: '橙', wrong: '燈', sentence: '這杯柳橙汁好甜。', options: ['橙', '燈', '登'], clue: '這裡是說一種水果，想一想，哪一個字的左邊是木字旁？', explain: '要改成「橙」。一種水果是「柳橙」；「燈」是電燈的燈。' },
      { id: 'fx-棒', char: '棒', wrong: '捧', sentence: '你跑得真棒。', options: ['棒', '捧', '奉'], clue: '這裡是說很好，想一想，哪一個字的左邊是木字旁？', explain: '要改成「棒」。很好是「真棒」；「捧」是捧著的捧。' },
      { id: 'fx-神', char: '神', wrong: '伸', sentence: '他上課很有精神。', options: ['神', '伸', '紳'], clue: '這裡是說有活力，想一想，哪一個字的左邊是示字旁？', explain: '要改成「神」。有活力是「精神」；「伸」是伸手的伸。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿色」是像晴朗天空的顏色。', sentence: '我最喜歡＿色。', frame: '＿色', options: ['藍', '籃'], answer: '藍', clue: '提示：這個字的上面是草字頭。', explain: '答案是「藍」；「籃」是籃子的籃，上面是竹字頭。' },
      { id: 's2', meaning: '「＿球」是把球投進高高網框的運動。', sentence: '哥哥在打＿球。', frame: '＿球', options: ['籃', '藍'], answer: '籃', clue: '提示：這個字的上面是竹字頭。', explain: '答案是「籃」；「藍」是藍色的藍，上面是草字頭。' },
      { id: 's3', meaning: '「柳＿」是一種酸甜多汁的水果。', sentence: '我喝了一杯柳＿汁。', frame: '柳＿', options: ['橙', '燈'], answer: '橙', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「橙」；「燈」是電燈的燈，左邊是火字旁。' },
      { id: 's4', meaning: '「電＿」是天黑時用來照明的東西。', sentence: '天黑了，快打開電＿。', frame: '電＿', options: ['燈', '橙'], answer: '燈', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燈」；「橙」是柳橙的橙，左邊是木字旁。' },
      { id: 's5', meaning: '「餐＿」是吃飯時裝食物的扁平器具。', sentence: '請把餐＿拿到桌上。', frame: '餐＿', options: ['盤', '盆'], answer: '盤', clue: '提示：這個字的上面是「般」。', explain: '答案是「盤」；「盆」是花盆的盆，上面是「分」。' },
      { id: 's6', meaning: '「花＿」是種花用的容器。', sentence: '陽臺上有一個花＿。', frame: '花＿', options: ['盆', '盤'], answer: '盆', clue: '提示：這個字的上面是「分」。', explain: '答案是「盆」；「盤」是盤子的盤，上面是「般」。' },
      { id: 's7', meaning: '「如＿」是怎麼樣、用什麼方法。', sentence: '這題該如＿解答呢？', frame: '如＿', options: ['何', '河'], answer: '何', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「何」；「河」是小河的河，左邊是三點水。' },
      { id: 's8', meaning: '「小＿」是細細長長、會流動的水道。', sentence: '小魚在小＿裡游。', frame: '小＿', options: ['河', '何'], answer: '河', clue: '提示：這個字的左邊是三點水。', explain: '答案是「河」；「何」是如何的何，左邊是人字旁。' },
      { id: 's9', meaning: '「已＿」是事情做完了。', sentence: '功課已＿寫完了。', frame: '已＿', options: ['經', '輕'], answer: '經', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「經」；「輕」是輕重的輕，左邊是車字旁。' },
      { id: 's10', meaning: '「＿鬆」是不費力、很容易。', sentence: '這題很簡單，我＿鬆就答對了。', frame: '＿鬆', options: ['輕', '經'], answer: '輕', clue: '提示：這個字的左邊是車字旁。', explain: '答案是「輕」；「經」是已經的經，左邊是糸字旁。' },
      { id: 's11', meaning: '「真＿」是稱讚別人做得很好。', sentence: '你畫得真＿！', frame: '真＿', options: ['棒', '捧'], answer: '棒', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「棒」；「捧」是用雙手托著，左邊是手的樣子。' },
      { id: 's12', meaning: '「＿著」是用雙手托著。', sentence: '妹妹＿著一碗湯。', frame: '＿著', options: ['捧', '棒'], answer: '捧', clue: '提示：這個字的左邊是手的樣子。', explain: '答案是「捧」；「棒」是很棒的棒，左邊是木字旁。' }
    ],
    listen: [
      { id: 'l1', text: '畫畫時，用來把顏料攪在一起的用具。', answer: 0, options: [{ text: '調色盤', img: 'palette.png' }, { text: '魔法棒', img: 'wand.png' }, { text: '顏料', img: 'paint.png' }, { text: '藍', img: 'blue.png' }] },
      { id: 'l2', text: '把不同的東西攪在一起。', answer: 0, options: [{ text: '混合', img: 'mix.png' }, { text: '配', img: 'match-color.png' }, { text: '已經', img: 'already.png' }, { text: '幾', img: 'some.png' }] },
      { id: 'l3', text: '畫畫時用來塗上色彩的東西。', answer: 0, options: [{ text: '顏料', img: 'paint.png' }, { text: '調色盤', img: 'palette.png' }, { text: '橙色', img: 'orange.png' }, { text: '神奇', img: 'amazing.png' }] },
      { id: 'l4', text: '非常特別、讓人想不到。', answer: 0, options: [{ text: '神奇', img: 'amazing.png' }, { text: '有趣', img: 'fun.png' }, { text: '將', img: 'put.png' }, { text: '呵', img: 'wow.png' }] },
      { id: 'l5', text: '好玩、讓人想一直做下去。', answer: 0, options: [{ text: '有趣', img: 'fun.png' }, { text: '魔法', img: 'magic.png' }, { text: '混合', img: 'mix.png' }, { text: '顏色', img: 'colors.png' }] },
      { id: 'l6', text: '像晴朗天空那樣的顏色。', answer: 0, options: [{ text: '藍', img: 'blue.png' }, { text: '橙色', img: 'orange.png' }, { text: '幾', img: 'some.png' }, { text: '配', img: 'match-color.png' }] },
      { id: 'l7', text: '變把戲時拿在手上揮動的細長小棍子。', answer: 0, options: [{ text: '魔法棒', img: 'wand.png' }, { text: '調色盤', img: 'palette.png' }, { text: '顏料', img: 'paint.png' }, { text: '已經', img: 'already.png' }] },
      { id: 'l8', text: '事情做完了、過去了。', answer: 0, options: [{ text: '已經', img: 'already.png' }, { text: '有趣', img: 'fun.png' }, { text: '神奇', img: 'amazing.png' }, { text: '魔法', img: 'magic.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '顏色', noun: '加上' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：顏色＋顏色（課文的「紅配黃」「藍配白」） */
      intro: { example: '紅配黃', img: 'ph-red-yellow.png',
        parts: [{ text: '紅', role: '顏色' }, { text: '配黃', role: '加上' }],
        explain: '把兩種顏色放在一起，用「配」連起來，就能說出顏色怎麼搭。' },
      pick: [
        { id: 'ph1', img: 'ph-green-mix.png', before: '藍色加黃色，會變成', join: '', noun: '色', ask: '藍加黃變成什麼顏色', look: '再看看圖片，藍和黃攪在一起，變成了草地的顏色。', options: ['綠', '紫', '橙', '黑'], clue: '提示：像草地的顏色。', explain: '答案是「綠」，是「藍色加黃色，會變成綠色」。' },
        { id: 'ph2', img: 'ph-orange-mix.png', before: '紅色加黃色，會變成', join: '', noun: '色', ask: '紅加黃變成什麼顏色', look: '再看看圖片，紅和黃攪在一起，變成了柳丁的顏色。', options: ['橙', '綠', '紫', '藍'], clue: '提示：像柳丁的顏色。', explain: '答案是「橙」，是「紅色加黃色，會變成橙色」。' },
        { id: 'ph3', img: 'ph-purple-mix.png', before: '紅色加藍色，會變成', join: '', noun: '色', ask: '紅加藍變成什麼顏色', look: '再看看圖片，紅和藍攪在一起，變成了葡萄的顏色。', options: ['紫', '綠', '橙', '白'], clue: '提示：像葡萄的顏色。', explain: '答案是「紫」，是「紅色加藍色，會變成紫色」。' },
        { id: 'ph4', img: 'ph-pink-mix.png', before: '紅色加白色，會變成', join: '', noun: '色', ask: '紅加白變成什麼顏色', look: '再看看圖片，紅和白攪在一起，變成了櫻花的顏色。', options: ['粉紅', '深藍', '咖啡', '墨綠'], clue: '提示：像櫻花的顏色。', explain: '答案是「粉紅」，是「紅色加白色，會變成粉紅色」。' },
        { id: 'ph5', img: 'ph-sky-mix.png', before: '藍色加白色，會變成', join: '', noun: '色', ask: '藍加白變成什麼顏色', look: '再看看圖片，藍和白攪在一起，變成了淡淡的天空色。', options: ['淺藍', '深紅', '咖啡', '金黃'], clue: '提示：像淡淡的天空。', explain: '答案是「淺藍」，是「藍色加白色，會變成淺藍色」。' },
        { id: 'ph6', img: 'ph-gray-mix.png', before: '黑色加白色，會變成', join: '', noun: '色', ask: '黑加白變成什麼顏色', look: '再看看圖片，黑和白攪在一起，變成了烏雲的顏色。', options: ['灰', '紅', '黃', '綠'], clue: '提示：像烏雲的顏色。', explain: '答案是「灰」，是「黑色加白色，會變成灰色」。' }
      ],
      say: [],
      /* 第二個短語：將……＋動作（課文的「將紅色和黃色混合」） */
      phrase2: {
        intro: { example: '將顏料混合', img: 'pq-mix-paint.png',
          parts: [{ text: '將顏料', role: '把什麼' }, { text: '混合', role: '怎麼做' }],
          explain: '「將」和「把」的意思一樣，後面先說東西，再說對它做了什麼。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-mix-paint.png', before: '妹妹', join: '', noun: '在一起', ask: '妹妹對顏料做了什麼', look: '再看看圖片，妹妹用筆把兩種顏料攪在一起。', options: ['將顏料混合', '將書本收好', '將垃圾丟掉', '將門窗關上'], clue: '提示：兩種顏料攪在一起。', explain: '答案是「將顏料混合」，完整的句子是「妹妹將顏料混合在一起」。' },
          { id: 'p2-pq2', img: 'pq-books-away.png', before: '下課前，請大家', join: '', noun: '放進抽屜', ask: '下課前要對書本做什麼', look: '再看看圖片，小朋友把書整理好放進抽屜。', options: ['將書本收好', '將顏料混合', '將門窗關上', '將垃圾丟掉'], clue: '提示：把書整理好。', explain: '答案是「將書本收好」，完整的句子是「下課前，請大家將書本收好放進抽屜」。' },
          { id: 'p2-pq3', img: 'pq-trash.png', before: '吃完點心，我', join: '', noun: '，桌面變乾淨了', ask: '吃完點心要對垃圾做什麼', look: '再看看圖片，小孩把包裝紙丟進垃圾桶。', options: ['將垃圾丟掉', '將書本收好', '將顏料混合', '將門窗關上'], clue: '提示：垃圾要去哪裡？', explain: '答案是「將垃圾丟掉」，完整的句子是「吃完點心，我將垃圾丟掉，桌面變乾淨了」。' },
          { id: 'p2-pq4', img: 'pq-close-window.png', before: '颱風來了，爸爸', join: '', noun: '，以免雨水打進來', ask: '颱風來了，爸爸做了什麼', look: '再看看圖片，爸爸把窗戶關得緊緊的。', options: ['將門窗關上', '將垃圾丟掉', '將書本收好', '將顏料混合'], clue: '提示：不讓雨打進來。', explain: '答案是「將門窗關上」，完整的句子是「颱風來了，爸爸將門窗關上，以免雨水打進來」。' },
          { id: 'p2-pq5', img: 'pq-hang-picture.png', before: '老師', join: '', noun: '，教室變得好漂亮', ask: '老師對圖畫做了什麼', look: '再看看圖片，老師把大家的畫一張張貼到牆上。', options: ['將圖畫貼好', '將垃圾丟掉', '將門窗關上', '將顏料混合'], clue: '提示：牆上貼的是什麼？', explain: '答案是「將圖畫貼好」，完整的句子是「老師將圖畫貼好，教室變得好漂亮」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-mix-paint.png', parts: ['將顏料', '混合'] },
          { id: 'pq2', img: 'pq-books-away.png', parts: ['將書本', '收好'] },
          { id: 'pq3', img: 'pq-trash.png', parts: ['將垃圾', '丟掉'] },
          { id: 'pq4', img: 'pq-close-window.png', parts: ['將門窗', '關上'] },
          { id: 'pq5', img: 'pq-hang-picture.png', parts: ['將圖畫', '貼好'] }
        ]
      },
      words: [
        { word: '混合', meaning: '把不同的東西攪在一起。', img: 'mix.png' },
        { word: '神奇', meaning: '非常特別、讓人想不到。', img: 'amazing.png' }
      ],
      choose: [
        { id: 'pw1', word: '混合', options: ['把牛奶和咖啡混合，就變成咖啡牛奶。', '我把紅色和藍色分開，混合了。'], clue: '提示：想一想，「混合」是不是把東西攪在一起？', explain: '第一句用得對：牛奶和咖啡攪在一起。第二句說分開，就不是混合。' },
        { id: 'pw2', word: '神奇', options: ['毛毛蟲變成蝴蝶，真神奇。', '我每天都吃早餐，真神奇。'], clue: '提示：想一想，「神奇」是不是特別、讓人想不到？', explain: '第一句用得對：毛毛蟲變蝴蝶讓人驚奇。每天吃早餐很平常，不神奇。' }
      ],
      make: [
        { id: 'pm1', word: '混合', clue: '提示：想想看，把什麼東西攪在一起，會變成新的東西？', model: '把麵粉、雞蛋和牛奶混合，就能做鬆餅。' },
        { id: 'pm2', word: '神奇', clue: '提示：想想看，你看過什麼讓人想不到的事？', model: '小小的種子長成大樹，真是神奇。' }
      ]
    },
    pattern: [
      { key: 'weile', id: 'wl', title: '為了……', img: 'weile.png',
        meaning: '先用「為了」說想做到的事，再說為了這件事，做了什麼。',
        examples: ['為了把房間打掃乾淨，我們全家一起動手。'],
        match: [
          { id: 'pt-wl-m1', img: 'pt-early-sleep.png', front: '為了明天能早起，', options: ['弟弟今天很早就上床睡覺。', '弟弟今天很晚還在看電視玩。', '弟弟今天把書包丟在客廳裡。'], clue: '提示：想早起，要做什麼？', explain: '答案是「弟弟今天很早就上床睡覺」：說出為了早起做的事。' },
          { id: 'pt-wl-m2', img: 'pt-practice-ball.png', front: '為了贏得比賽，', options: ['哥哥每天放學都練球。', '哥哥每天放學都在家睡覺。', '哥哥把球收進櫃子裡。'], clue: '提示：想贏比賽，要做什麼？', explain: '答案是「哥哥每天放學都練球」：說出為了贏比賽做的事。' },
          { id: 'pt-wl-m3', img: 'pt-water-plant.png', front: '為了讓花長得漂亮，', options: ['奶奶每天幫花澆水。', '奶奶把花盆搬進櫃子。', '奶奶好多天都不澆水。'], clue: '提示：想讓花長得好，要做什麼？', explain: '答案是「奶奶每天幫花澆水」：說出為了讓花長得好做的事。' }
        ],
        conj: [
          { id: 'pt-wl-c1', full: '為了買新書，我把零用錢存起來。', img: 'pt-save-money.png', sentence: '＿＿買新書，我把零用錢存起來。', options: ['為了……', '如果……，就……', '先……再……'], clue: '提示：先說想做到的事。數數看有幾個空格。', explain: '答案是「為了……」：想買新書，所以存錢。' },
          { id: 'pt-wl-c2', full: '為了保護眼睛，看書時要開燈。', img: 'pt-reading-lamp.png', sentence: '＿＿保護眼睛，看書時要開燈。', options: ['為了……', '如果……，就……', '先……再……'], clue: '提示：先說想做到的事。數數看有幾個空格。', explain: '答案是「為了……」：想保護眼睛，所以開燈。' },
          { id: 'pt-wl-c3', full: '為了畫出大海，妹妹調了好幾種藍色。', img: 'pt-paint-sea.png', sentence: '＿＿畫出大海，妹妹調了好幾種藍色。', options: ['為了……', '如果……，就……', '先……再……'], clue: '提示：先說想做到的事。數數看有幾個空格。', explain: '答案是「為了……」：想畫大海，所以調藍色。' }
        ],
        half: [
          { id: 'pt-wl-h1', front: '為了身體健康，', clue: '提示：想要健康，你會做什麼？', model: '我每天都去跑步。' },
          { id: 'pt-wl-h2', front: '為了不讓媽媽擔心，', clue: '提示：不想讓媽媽擔心，你會怎麼做？', model: '我放學後馬上回家。' }
        ],
        whole: [
          { id: 'pt-wl-w1', clue: '提示：用「為了」說想做到的事，再說你做了什麼。', model: '為了做出好吃的蛋糕，媽媽看了好多食譜。' }
        ] },
      { key: 'ruguojiu', id: 'rj', title: '如果……，就……', img: 'ruguojiu.png',
        meaning: '「如果」後面說一件還沒發生的事，「就」後面說那件事發生以後會怎麼樣。',
        examples: ['如果明天天氣好，我們就去爬山。'],
        match: [
          { id: 'pt-rj-m1', img: 'pt-rainy-day.png', front: '如果下雨了，', options: ['我們就在教室玩遊戲。', '我們就到操場曬太陽。', '我們就不用帶雨傘了。'], clue: '提示：下雨了，會怎麼樣？', explain: '答案是「我們就在教室玩遊戲」：說出下雨以後會怎麼做。' },
          { id: 'pt-rj-m2', img: 'pt-finish-homework.png', front: '如果功課寫完了，', options: ['我就可以去看卡通。', '我就要再重寫一次。', '書包就會自己收好。'], clue: '提示：功課寫完了，可以做什麼？', explain: '答案是「我就可以去看卡通」：說出寫完功課以後會怎樣。' },
          { id: 'pt-rj-m3', img: 'pt-blue-yellow.png', front: '如果把藍色加進黃色，', options: ['就會變成綠色。', '藍色很漂亮。', '如果很顏色。'], clue: '提示：藍加黃，會變成什麼？', explain: '答案是「就會變成綠色」：說出加在一起的結果。' }
        ],
        conj: [
          { id: 'pt-rj-c1', full: '如果你不舒服，就去保健室休息。', img: 'pt-nurse-room.png', sentence: '＿＿你不舒服，＿去保健室休息。', options: ['如果……，就……', '為了……', '先……再……'], clue: '提示：說一件還沒發生的事，和它的結果。數數看有幾個空格。', explain: '答案是「如果……，就……」：不舒服的時候，就去休息。' },
          { id: 'pt-rj-c2', full: '如果天氣很熱，我們就去游泳。', img: 'pt-hot-pool.png', sentence: '＿＿天氣很熱，我們＿去游泳。', options: ['如果……，就……', '為了……', '先……再……'], clue: '提示：說一件還沒發生的事，和它的結果。數數看有幾個空格。', explain: '答案是「如果……，就……」：天氣熱的話，就去游泳。' },
          { id: 'pt-rj-c3', full: '如果大家一起幫忙，很快就能完成。', img: 'pt-help-together.png', sentence: '＿＿大家一起幫忙，很快＿能完成。', options: ['如果……，就……', '為了……', '先……再……'], clue: '提示：說一件還沒發生的事，和它的結果。數數看有幾個空格。', explain: '答案是「如果……，就……」：大家幫忙的話，很快就能完成。' }
        ],
        half: [
          { id: 'pt-rj-h1', front: '如果我有一枝魔法棒，', clue: '提示：有魔法棒的話，你想做什麼？記得要說「就」。', model: '我就要變出一座糖果屋。' },
          { id: 'pt-rj-h2', front: '如果明天放假，', clue: '提示：放假的話，你會做什麼？記得要說「就」。', model: '我就要去外婆家玩。' }
        ],
        whole: [
          { id: 'pt-rj-w1', clue: '提示：用「如果」說一件還沒發生的事，再用「就」說會怎麼樣。', model: '如果我每天練習畫畫，就會畫得越來越好。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '用「像」、「好像」把一樣東西比成另一樣東西，讓人更容易想像。', example: '課文把調出來的顏色比成在變魔法，把水彩筆比成魔法棒。',
          show: { sentence: '彩虹像一座七彩的橋。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '畫筆在紙上跳，好像在跳舞。', answer: true, clue: '提示：這句話有沒有用「好像」把畫筆比成在做別的事？', explain: '是譬喻：把畫筆動來動去比成跳舞。' },
            { id: 'rh-si-y2', sentence: '畫筆是木頭做的。', answer: false, clue: '提示：這句話有沒有用「像」把東西比成別的東西？', explain: '不是譬喻：這句話只是說畫筆的材料。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['調色盤像一個小小的花園。', '調色盤是白色的。'], clue: '提示：哪一句把調色盤比成別的東西？', explain: '「調色盤像一個小小的花園」是譬喻。' },
            { id: 'rh-si-p2', options: ['夕陽紅得像一顆大柳橙。', '夕陽是紅色的。'], clue: '提示：哪一句用了「像」？', explain: '「夕陽紅得像一顆大柳橙」是譬喻。' },
            { id: 'rh-si-p3', options: ['天空藍得像一片大海。', '天空是藍的。', '今天沒下雨。'], clue: '提示：哪一句把天空比成別的東西？', explain: '「天空藍得像一片大海」是譬喻。' },
            { id: 'rh-si-p4', options: ['草地綠得像一張大地毯。', '草地是綠色的。', '我在草地上玩。'], clue: '提示：哪一句把草地比成別的東西？', explain: '「草地綠得像一張大地毯」是譬喻。' },
            { id: 'rh-si-p5', options: ['蠟筆排成一排，好像一群小士兵。', '盒子裡有十二枝蠟筆。', '我用蠟筆畫畫。', '蠟筆斷了。'], clue: '提示：哪一句把蠟筆比成別的東西？', explain: '「蠟筆排成一排，好像一群小士兵」是譬喻。' },
            { id: 'rh-si-p6', options: ['妹妹的臉頰紅得像蘋果。', '妹妹的臉紅紅的。', '妹妹在畫畫。', '妹妹喜歡紅色。'], clue: '提示：哪一句把臉頰比成別的東西？', explain: '「妹妹的臉頰紅得像蘋果」是譬喻。' }
          ] },
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文題目「色彩變變變」，把「變」連著說了三次。',
          show: { sentence: '天上的彩虹亮晶晶的。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '畫紙上塗得紅通通的。', answer: true, clue: '提示：有沒有同一個字連在一起？', explain: '是疊字：「通通」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '畫紙上塗滿了紅色。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['妹妹把顏料擠得滿滿的。', '妹妹擠了顏料。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「滿滿」是疊字。' },
            { id: 'rh-re-p2', options: ['水彩筆輕輕的畫過紙。', '水彩筆畫過紙。'], clue: '提示：仔細聽，哪一句多了重複的字？', explain: '「輕輕」是疊字。' },
            { id: 'rh-re-p3', options: ['草地綠油油的。', '草地是綠的。', '草地像地毯。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「油油」是疊字。' },
            { id: 'rh-re-p4', options: ['天空藍藍的。', '天空是藍色的。', '天空像大海。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「藍藍」是疊字。' },
            { id: 'rh-re-p5', options: ['月亮黃澄澄的。', '月亮是黃色的。', '月亮像一個盤子。', '月亮在對我笑。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「澄澄」是疊字。' },
            { id: 'rh-re-p6', options: ['烏雲黑漆漆的。', '烏雲是黑色的。', '烏雲像一團棉被。', '烏雲在哭。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「漆漆」是疊字。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '雲朵像一團白白的棉花糖。', answer: '譬喻', clue: '提示：這句話有沒有用「像」把雲朵比成別的東西？', explain: '答案是「譬喻」：把雲朵比成棉花糖。' },
        { id: 'rh2', sentence: '畫筆好像魔法棒，一揮就變出顏色。', answer: '譬喻', clue: '提示：「好像」把畫筆比成什麼？', explain: '答案是「譬喻」：把畫筆比成魔法棒。' },
        { id: 'rh3', sentence: '妹妹笑嘻嘻的拿著畫。', answer: '疊字', clue: '提示：有沒有同一個字連在一起？', explain: '答案是「疊字」：「嘻嘻」是疊字。' },
        { id: 'rh4', sentence: '小鳥的羽毛黃澄澄的。', answer: '疊字', clue: '提示：有沒有同一個字連在一起？', explain: '答案是「疊字」：「澄澄」是疊字。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E07 = d; }
})(this);

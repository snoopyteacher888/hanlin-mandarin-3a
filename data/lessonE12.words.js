/* 二下（翰林）第 12 課〈玉兔搗藥〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['姑娘、玉兔和吳剛', '小蜘蛛和鴿子', '醜小鴨', '愛迪生'], paras: [1, 2], why: '月亮上有姑娘和玉兔，胖胖的吳剛也跑來了。' },
      { id: 'wh-shi', key: '事', options: ['吳剛想找仙藥來變瘦', '玉兔要搬家', '姑娘要去旅行', '大家在月亮上野餐'], paras: [2, 3, 4], why: '吳剛想變瘦，跑去月亮上找能讓人變瘦的藥。' },
      { id: 'wh-time', key: '時', options: ['吳剛上月亮以後', '過年的時候', '下雪的冬天', '早上上學時'], paras: [2], why: '故事從吳剛到了月亮上開始。' },
      { id: 'wh-di', key: '地', options: ['月亮上', '學校', '海邊', '鴿子的窩'], paras: [1, 2], why: '姑娘和玉兔住在月亮上，吳剛也到那裡去。' },
      { id: 'wh-wu', key: '物', options: ['桂樹和仙藥', '電燈和油燈', '蛋和蜘蛛絲', '雪花和蘆葦'], paras: [2, 3, 4], why: '吳剛想要仙藥，姑娘卻要他去砍桂樹。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['吳剛有沒有吃到仙藥？', '他的肚子後來怎麼了？'], why: '他沒有吃藥，肚子卻變小了，所以覺得很奇怪，嚇了一大跳。' },
      qj: { think: ['吳剛一直砍樹，是在做什麼？', '玉兔抱著棍子，是在做什麼？'], why: '吳剛砍樹、玉兔做體操，都是在活動身體；天天運動，才是變瘦的好方法。' }
    },
    talkChoices: {
      k1: { good: ['我最喜歡游泳，因為水裡很涼快，又能讓身體變強壯。', '我最喜歡打籃球，因為可以和朋友一起玩。'], bad: ['我每天早上都跟爺爺到公園，看大家做運動。', '學校的操場很大，因為要讓全部的學生一起集合。'], why: '題目問最喜歡的運動和原因。「看大家做運動」沒有說喜歡哪一種；「操場很大」和喜歡的運動沒有關係。' },
      k2: { good: ['他應該有禮貌的問姑娘，有沒有好方法。', '他應該自己想辦法，每天出去走一走。'], bad: ['他應該坐在地上大哭，哭到有人拿給他。', '他應該趁姑娘不注意，偷偷把仙藥拿走。'], why: '要想好的辦法。「大哭」解決不了問題；「偷偷把仙藥拿走」是不對的事。' }
    },
    hanzi: [
      { id: 'h-玉', combo: { type: '象形字', pict: '像用繩子串起來的三塊美麗石片。' }, char: '玉', zhuyin: 'ㄩˋ', radical: '玉', strokes: 5, words: ['玉兔', '玉米'], say: '玉，玉米的玉', cloze: '＿米', img: 'jade-rabbit.png', options: ['玉', '王', '主', '五'], clue: '這個字像「王」，右下多一點。', explain: '答案是「玉」；「王」沒有點，「主」的點在上面，「五」是數字。', parts: ['王', '丶'], story: '一串漂亮的石片，旁邊再加一點，就是「玉」。', sentence: '奶奶戴著一個綠色的玉鐲子。' },
      { id: 'h-兔', combo: { type: '象形字', pict: '像一隻蹲著、有長耳朵和短尾巴的小動物。' }, char: '兔', zhuyin: 'ㄊㄨˋ', radical: '儿', strokes: 8, words: ['玉兔', '兔子'], say: '兔，兔子的兔', cloze: '＿子', img: 'jade-rabbit.png', options: ['兔', '免', '象', '魚'], clue: '這個字像「免」，右下多一點，像短短的尾巴。', explain: '答案是「兔」；「免」沒有點，「象」和「魚」的樣子不一樣。', parts: ['免', '丶'], story: '長耳朵的小動物，後面加上短尾巴，就是「兔」。', sentence: '白兔蹦蹦跳跳的跑進草叢。' },
      { id: 'h-藥', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['樂', 's', '']] }, char: '藥', zhuyin: 'ㄧㄠˋ', radical: '艸', strokes: 19, words: ['搗藥', '藥局'], say: '藥，藥局的藥', cloze: '＿局', img: 'pound-medicine.png', options: ['藥', '樂', '葉', '菜'], clue: '這個字的上面是草字頭，下面是「樂」。', explain: '答案是「藥」；「樂」上面沒有草字頭，「葉」和「菜」的下面不一樣。', parts: ['艹', '樂'], story: '古時候用花草來治病，讓人快樂，就是「藥」。', sentence: '生病了要按時吃藥。', build: { layout: 'tb', show: ['？', '樂'], answer: '艹', options: ['艹', '竹', '宀', '雨'], clue: '想一想：古時候用花花草草來治病，上面放這個部首。' } },
      { id: 'h-養', combo: { layout: 'tb', parts: [['⺷', 's', ''], ['食', 'm', '吃東西']] }, char: '養', zhuyin: 'ㄧㄤˇ', radical: '食', strokes: 15, words: ['養', '營養'], say: '養，營養的養', cloze: '營＿', img: 'raise.png', options: ['養', '美', '羨', '食'], clue: '這個字的上面像「羊」，下面是「食」。', explain: '答案是「養」；「美」的下面是「大」，「羨」的下面是「次」，「食」上面沒有羊。', parts: ['⺷', '食'], story: '給羊吃東西，讓牠長大，就是「養」。', sentence: '我們家養了兩條金魚。', build: { layout: 'tb', show: ['⺷', '？'], answer: '食', options: ['食', '大', '口', '心'], clue: '想一想：和吃飯有關，下面放這個部首。' } },
      { id: 'h-重', combo: { type: '會意字', pict: '像一個人背著很大的袋子，覺得很吃力。' }, char: '重', zhuyin: 'ㄓㄨㄥˋ', radical: '里', strokes: 9, words: ['減重', '重要'], say: '重，重要的重', cloze: '＿要', img: 'lose-weight.png', options: ['重', '童', '里', '動'], clue: '這個字上面是一撇，中間像「里」，上下都有長橫。', explain: '答案是「重」；「童」的上面是「立」，「里」少了一撇，「動」的右邊多了「力」。', parts: ['丿', '里'], story: '背著很多東西，好累好吃力，就是「重」。', sentence: '這箱書好重，我搬不動。' },
      { id: 'h-鬧', combo: { type: '會意字', pict: '外面是兩個人在打架，裡面是「市」，市場裡人多又吵。' }, char: '鬧', zhuyin: 'ㄋㄠˋ', radical: '鬥', strokes: 15, words: ['鬧', '熱鬧'], say: '鬧，熱鬧的鬧', cloze: '熱＿', img: 'tantrum.png', options: ['鬧', '開', '間', '鬥'], clue: '這個字的外面是「鬥」，裡面是「市」。', explain: '答案是「鬧」；「開」和「間」的外面是「門」，「鬥」裡面沒有「市」。', parts: ['鬥', '市'], story: '市場裡人很多，吵吵嚷嚷像在打架，就是「鬧」。', sentence: '過年時街上好熱鬧。' },
      { id: 'h-夜', combo: { type: '形聲字', pict: '右邊像月亮的「夕」，表示晚上；人在月亮下，就是晚上。' }, char: '夜', zhuyin: 'ㄧㄝˋ', radical: '夕', strokes: 8, words: ['夜夜', '夜晚'], say: '夜，夜晚的夜', cloze: '＿晚', img: 'every-night.png', options: ['夜', '液', '衣', '夕'], clue: '這個字上面是一點一橫，下面有「亻」和「夕」。', explain: '答案是「夜」；「液」左邊多了三點水，「衣」和「夕」的樣子不一樣。', parts: ['亠', '亻', '夕'], story: '月亮出來了，人要回家睡覺，就是「夜」。', sentence: '夜裡的星星一閃一閃。' },
      { id: 'h-運', combo: { type: '形聲字', pict: '外面是走路的「辶」，表示移動；裡面的「軍」表示聲音。' }, char: '運', zhuyin: 'ㄩㄣˋ', radical: '辵', strokes: 13, words: ['運動', '幸運'], say: '運，幸運的運', cloze: '幸＿', img: 'sport.png', options: ['運', '連', '軍', '這'], clue: '這個字外面是「辶」，裡面是「軍」。', explain: '答案是「運」；「連」裡面是「車」，「軍」外面沒有「辶」，「這」裡面是「言」。', parts: ['辶', '軍'], story: '軍人帶著東西走來走去，搬動東西，就是「運」。', sentence: '卡車把西瓜運到市場。' },
      { id: 'h-搗', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['島', 's', '']] }, char: '搗', zhuyin: 'ㄉㄠˇ', radical: '手', strokes: 13, words: ['搗藥', '搗蛋'], say: '搗，搗蛋的搗', cloze: '＿蛋', img: 'pound-medicine.png', options: ['搗', '島', '掏', '倒'], clue: '這個字的左邊是提手旁，右邊是「島」。', explain: '答案是「搗」；「島」左邊沒有提手旁，「掏」和「倒」的右邊不一樣。', parts: ['扌', '島'], story: '用手拿著棍子，一下一下打碎東西，就是「搗」。', sentence: '弟弟上課不專心，一直在搗亂。', build: { layout: 'lr', show: ['？', '島'], answer: '扌', options: ['扌', '氵', '木', '口'], clue: '想一想：用手拿棍子打，左邊放這個部首。' } },
      { id: 'h-姑', combo: { layout: 'lr', parts: [['女', 'm', '女生'], ['古', 's', '']] }, char: '姑', zhuyin: 'ㄍㄨ', radical: '女', strokes: 8, words: ['姑娘', '姑姑'], say: '姑，姑姑的姑', cloze: '＿姑', img: 'maiden.png', options: ['姑', '估', '故', '古'], clue: '這個字的左邊是女字旁，右邊是「古」。', explain: '答案是「姑」；「估」左邊是人字旁，「故」右邊是反文，「古」左邊沒有東西。', parts: ['女', '古'], story: '爸爸的姊妹，是家裡的長輩，就是「姑」。', sentence: '姑姑帶我去動物園。', build: { layout: 'lr', show: ['？', '古'], answer: '女', options: ['女', '亻', '口', '木'], clue: '想一想：和媽媽、阿姨這一類的人有關，左邊放這個部首。' } },
      { id: 'h-娘', combo: { layout: 'lr', parts: [['女', 'm', '女生'], ['良', 's', '']] }, char: '娘', zhuyin: 'ㄋㄧㄤˊ', radical: '女', strokes: 10, words: ['姑娘', '新娘'], say: '娘，新娘的娘', cloze: '新＿', img: 'maiden.png', options: ['娘', '狼', '浪', '良'], clue: '這個字的左邊是女字旁，右邊是「良」。', explain: '答案是「娘」；「狼」左邊是犬字旁，「浪」左邊是三點水，「良」左邊沒有東西。', parts: ['女', '良'], story: '善良的年輕女子，就是「娘」。', sentence: '新娘穿著白色的禮服。', build: { layout: 'lr', show: ['？', '良'], answer: '女', options: ['女', '犭', '氵', '木'], clue: '想一想：和媽媽、姐姐這一類的人有關，左邊放這個部首。' } },
      { id: 'h-仙', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['山', 's', '山']] }, char: '仙', zhuyin: 'ㄒㄧㄢ', radical: '人', strokes: 5, words: ['仙藥', '神仙'], say: '仙，神仙的仙', cloze: '神＿', img: 'magic-pill.png', options: ['仙', '山', '出', '他'], clue: '這個字的左邊是人字旁，右邊是「山」。', explain: '答案是「仙」；「山」左邊沒有東西，「出」是兩個山疊起來，「他」右邊是「也」。', parts: ['亻', '山'], story: '一個人住在高高的山上修煉，就是「仙」。', sentence: '故事裡的仙女會變魔法。', build: { layout: 'lr', show: ['？', '山'], answer: '亻', options: ['亻', '氵', '木', '口'], clue: '想一想：住在山上的是人，左邊放這個部首。' } },
      { id: 'h-桂', combo: { layout: 'lr', parts: [['木', 'm', '樹木'], ['圭', 's', '']] }, char: '桂', zhuyin: 'ㄍㄨㄟˋ', radical: '木', strokes: 10, words: ['桂樹', '桂花'], say: '桂，桂花的桂', cloze: '＿花', img: 'osmanthus.png', options: ['桂', '掛', '佳', '蛙'], clue: '這個字的左邊是木字旁，右邊是兩個「土」。', explain: '答案是「桂」；「掛」左邊是提手旁，「佳」左邊是人字旁，「蛙」左邊是虫字旁。', parts: ['木', '圭'], story: '一種很香的樹，就是「桂」。', sentence: '秋天的桂花香香的。', build: { layout: 'lr', show: ['？', '圭'], answer: '木', options: ['木', '虫', '扌', '亻'], clue: '想一想：這是一種樹，左邊放這個部首。' } },
      { id: 'h-砍', combo: { layout: 'lr', parts: [['石', 'm', '石頭'], ['欠', 's', '']] }, char: '砍', zhuyin: 'ㄎㄢˇ', radical: '石', strokes: 9, words: ['砍倒', '砍柴'], say: '砍，砍柴的砍', cloze: '＿柴', img: 'chop-down.png', options: ['砍', '坎', '吹', '欣'], clue: '這個字的左邊是石字旁，右邊是「欠」。', explain: '答案是「砍」；「坎」左邊是土字旁，「吹」左邊是口字旁，「欣」左邊是「斤」。', parts: ['石', '欠'], story: '古時候用磨尖的石頭劈木頭，就是「砍」。', sentence: '爺爺用斧頭砍木頭。', build: { layout: 'lr', show: ['？', '欠'], answer: '石', options: ['石', '口', '土', '木'], clue: '想一想：古時候用硬硬的岩塊做工具，左邊放這個部首。' } },
      { id: 'h-嚇', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['赫', 's', '']] }, char: '嚇', zhuyin: 'ㄒㄧㄚˋ', radical: '口', strokes: 17, words: ['嚇一跳', '驚嚇'], say: '嚇，驚嚇的嚇', cloze: '驚＿', img: 'startled.png', options: ['嚇', '赫', '喊', '叫'], clue: '這個字的左邊是口字旁，右邊是兩個「赤」。', explain: '答案是「嚇」；「赫」左邊沒有口字旁，「喊」和「叫」的右邊不一樣。', parts: ['口', '赫'], story: '張大嘴巴大叫，讓人害怕，就是「嚇」。', sentence: '打雷的聲音把小狗嚇壞了。', build: { layout: 'lr', show: ['？', '赫'], answer: '口', options: ['口', '扌', '木', '氵'], clue: '想一想：張開嘴巴大叫，左邊放這個部首。' } },
      { id: 'h-棍', combo: { layout: 'lr', parts: [['木', 'm', '樹木'], ['昆', 's', '']] }, char: '棍', zhuyin: 'ㄍㄨㄣˋ', radical: '木', strokes: 12, words: ['棍', '木棍'], say: '棍，木棍的棍', cloze: '木＿', img: 'stick.png', options: ['棍', '混', '根', '昆'], clue: '這個字的左邊是木字旁，右邊是「昆」。', explain: '答案是「棍」；「混」左邊是三點水，「根」右邊是「艮」，「昆」左邊沒有東西。', parts: ['木', '昆'], story: '用樹木做成的長棒子，就是「棍」。', sentence: '舞獅的人拿著長棍表演。', build: { layout: 'lr', show: ['？', '昆'], answer: '木', options: ['木', '氵', '日', '口'], clue: '想一想：用樹做成的，左邊放這個部首。' } },
      { id: 'h-操', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['喿', 's', '']] }, char: '操', zhuyin: 'ㄘㄠ', radical: '手', strokes: 16, words: ['體操', '操場'], say: '操，操場的操', cloze: '＿場', img: 'exercise.png', options: ['操', '燥', '澡', '躁'], clue: '這個字的左邊是提手旁，右邊上面三個口，下面是「木」。', explain: '答案是「操」；「燥」左邊是火字旁，「澡」左邊是三點水，「躁」左邊是足字旁。', parts: ['扌', '喿'], story: '用手做動作、活動身體，就是「操」。', sentence: '我們每天早上做早操。', build: { layout: 'lr', show: ['？', '喿'], answer: '扌', options: ['扌', '火', '氵', '足'], clue: '想一想：用手做動作，左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-玉兔', cloze: true, clozeOptions: ['玉兔', '老虎', '鯨魚', '烏龜'], word: '玉兔', meaning: '傳說住在月亮上、白白的小動物。', example: '中秋節時，奶奶說月亮上有一隻＿＿。', img: 'jade-rabbit.png', options: ['玉兔', '搗藥', '減重', '嚇一跳'] },
      { id: 'v-搗藥', cloze: true, clozeOptions: ['搗藥', '唱歌', '游泳', '睡覺'], word: '搗藥', meaning: '用棍子在碗裡把草葉打碎。', example: '老中醫拿著木棒在＿＿。', img: 'pound-medicine.png', options: ['搗藥', '姑娘', '鬧', '棍'] },
      { id: 'v-姑娘', cloze: true, clozeOptions: ['姑娘', '爺爺', '小狗', '汽車'], word: '姑娘', meaning: '年輕的女孩子。', example: '那位＿＿穿著漂亮的裙子。', img: 'maiden.png', options: ['姑娘', '養', '桂樹', '體操'] },
      { id: 'v-養', cloze: true, clozeOptions: ['養', '丟', '踢', '搬'], word: '養', meaning: '照顧、餵食，讓牠長大。', example: '我在家裡＿了一隻小貓。', img: 'raise.png', options: ['養', '仙藥', '砍倒', '夜夜'] },
      { id: 'v-仙藥', cloze: true, clozeOptions: ['仙藥', '糖果', '麵包', '青菜'], word: '仙藥', meaning: '神話裡吃了會有神奇功效的丹丸。', example: '故事裡的人吃了＿＿，就飛上天。', img: 'magic-pill.png', options: ['仙藥', '減重', '嚇一跳', '運動'] },
      { id: 'v-減重', cloze: true, clozeOptions: ['減重', '變胖', '長高', '睡覺'], word: '減重', meaning: '讓身體變得比較輕、比較瘦。', example: '叔叔每天慢跑來＿＿。', img: 'lose-weight.png', options: ['減重', '鬧', '棍', '玉兔'] },
      { id: 'v-鬧', cloze: true, clozeOptions: ['鬧', '笑', '睡', '讀'], word: '鬧', meaning: '吵吵嚷嚷、不聽話。', example: '弟弟想要玩具，又哭又＿。', img: 'tantrum.png', options: ['鬧', '桂樹', '體操', '搗藥'] },
      { id: 'v-桂樹', cloze: true, clozeOptions: ['桂樹', '汽車', '石頭', '雲朵'], word: '桂樹', meaning: '開黃色小花、很香的一種植物。', example: '秋天到了，＿＿開花好香。', img: 'osmanthus.png', options: ['桂樹', '砍倒', '夜夜', '姑娘'] },
      { id: 'v-砍倒', cloze: true, clozeOptions: ['砍倒', '種好', '澆水', '畫好'], word: '砍倒', meaning: '用斧頭把樹木劈斷，讓它躺在地上。', example: '工人把枯死的大樹＿＿了。', img: 'chop-down.png', options: ['砍倒', '嚇一跳', '運動', '養'] },
      { id: 'v-嚇一跳', cloze: true, clozeOptions: ['嚇一跳', '吃一口', '睡一覺', '笑一笑'], word: '嚇一跳', meaning: '突然被驚到，心裡很吃驚。', example: '門突然打開，我＿＿＿。', img: 'startled.png', options: ['嚇一跳', '棍', '玉兔', '仙藥'] },
      { id: 'v-棍', cloze: true, clozeOptions: ['棍', '碗', '盒', '杯'], word: '棍', meaning: '長長的木頭或竹子棒子。', example: '爺爺拿著一根木＿走路。', img: 'stick.png', options: ['棍', '體操', '搗藥', '減重'] },
      { id: 'v-體操', cloze: true, clozeOptions: ['體操', '功課', '午餐', '美勞'], word: '體操', meaning: '活動手腳、讓身子健康的運動。', example: '早上，大家在操場做＿＿。', img: 'exercise.png', options: ['體操', '夜夜', '姑娘', '鬧'] },
      { id: 'v-夜夜', cloze: true, clozeOptions: ['夜夜', '剛才', '從前', '忽然'], word: '夜夜', meaning: '每天晚上。', example: '媽媽＿＿都講故事給我聽。', img: 'every-night.png', options: ['夜夜', '運動', '養', '桂樹'] },
      { id: 'v-運動', cloze: true, clozeOptions: ['運動', '生氣', '哭鬧', '偷懶'], word: '運動', meaning: '讓身體跑跑跳跳，變得更健康。', example: '多＿＿，身體才會好。', img: 'sport.png', options: ['運動', '玉兔', '仙藥', '砍倒'] }
    ],
    charwords: [
      { id: 'cw-玉', char: '玉', img: 'cw-corn.png', charMeaning: '美麗的石頭。', word: '玉米', meaning: '黃黃一顆顆、可以吃的穀物。', example: '我最愛吃烤＿＿。', options: ['玉米', '兔子', '熱鬧', '新娘'] },
      { id: 'cw-兔', char: '兔', img: 'cw-bunny.png', charMeaning: '長耳朵的小動物。', word: '兔子', meaning: '長耳朵、短尾巴、愛跳的小動物。', example: '＿＿最愛吃紅蘿蔔。', options: ['兔子', '藥局', '夜晚', '神仙'] },
      { id: 'cw-藥', char: '藥', img: 'cw-pharmacy.png', charMeaning: '治病的東西。', word: '藥局', meaning: '賣治病用品的店。', example: '媽媽到＿＿買感冒藥。', options: ['藥局', '營養', '幸運', '桂花'] },
      { id: 'cw-養', char: '養', img: 'cw-nutrition.png', charMeaning: '照顧、使長大。', word: '營養', meaning: '食物裡讓身體長大的好東西。', example: '青菜很有＿＿。', options: ['營養', '重要', '搗蛋', '砍柴'] },
      { id: 'cw-重', char: '重', img: 'cw-important.png', charMeaning: '分量大；不輕。', word: '重要', meaning: '非常關鍵、不能少。', example: '喝水對身體很＿＿。', options: ['重要', '熱鬧', '姑姑', '驚嚇'] },
      { id: 'cw-鬧', char: '鬧', img: 'cw-lively.png', charMeaning: '人多、聲音大。', word: '熱鬧', meaning: '人很多、很有活力。', example: '夜市好＿＿。', options: ['熱鬧', '夜晚', '新娘', '木棍'] },
      { id: 'cw-夜', char: '夜', img: 'cw-night.png', charMeaning: '晚上。', word: '夜晚', meaning: '太陽下山以後的時間。', example: '＿＿的天空有星星。', options: ['夜晚', '幸運', '神仙', '操場'] },
      { id: 'cw-運', char: '運', img: 'cw-lucky.png', charMeaning: '移動；機會。', word: '幸運', meaning: '遇到好事、碰巧很好。', example: '我好＿＿，抽到大獎。', options: ['幸運', '搗蛋', '桂花', '玉米'] },
      { id: 'cw-搗', char: '搗', img: 'cw-mischief.png', charMeaning: '用棍子打碎；擾亂。', word: '搗蛋', meaning: '故意惹事、調皮。', example: '弟弟喜歡調皮＿＿。', options: ['搗蛋', '姑姑', '砍柴', '兔子'] },
      { id: 'cw-姑', char: '姑', img: 'cw-aunt.png', charMeaning: '爸爸的姊妹；年輕女子。', word: '姑姑', meaning: '爸爸的姊妹。', example: '＿＿送我一本書。', options: ['姑姑', '新娘', '驚嚇', '藥局'] },
      { id: 'cw-娘', char: '娘', img: 'cw-bride.png', charMeaning: '年輕女子；媽媽。', word: '新娘', meaning: '結婚那天的女主角。', example: '＿＿穿著白紗禮服。', options: ['新娘', '神仙', '木棍', '營養'] },
      { id: 'cw-仙', char: '仙', img: 'cw-immortal.png', charMeaning: '有法力的人。', word: '神仙', meaning: '故事裡有法力、能長生不老的人物。', example: '故事裡的＿＿會飛。', options: ['神仙', '桂花', '操場', '重要'] },
      { id: 'cw-桂', char: '桂', img: 'cw-osmanthus-flower.png', charMeaning: '一種很香的樹。', word: '桂花', meaning: '秋天開放、香味濃的黃色小朵。', example: '＿＿的香味好濃。', options: ['桂花', '砍柴', '玉米', '熱鬧'] },
      { id: 'cw-砍', char: '砍', img: 'cw-firewood.png', charMeaning: '用刀斧劈。', word: '砍柴', meaning: '用斧頭劈木頭當燃料。', example: '樵夫上山＿＿。', options: ['砍柴', '驚嚇', '兔子', '夜晚'] },
      { id: 'cw-嚇', char: '嚇', img: 'cw-scared.png', charMeaning: '使人害怕。', word: '驚嚇', meaning: '突然害怕、心跳很快。', example: '小貓受到＿＿，躲了起來。', options: ['驚嚇', '木棍', '藥局', '幸運'] },
      { id: 'cw-棍', char: '棍', img: 'cw-wood-stick.png', charMeaning: '長長的棒子。', word: '木棍', meaning: '用樹幹削成的長條棒狀物品。', example: '他拿＿＿把球撥出來。', options: ['木棍', '操場', '營養', '搗蛋'] },
      { id: 'cw-操', char: '操', img: 'cw-playground.png', charMeaning: '鍛鍊；運動。', word: '操場', meaning: '學校裡跑步、上體育課的大空地。', example: '下課時我們去＿＿玩。', options: ['操場', '玉米', '重要', '姑姑'] }
    ],
    idioms: [
      { id: 'i-亭亭玉立', situationImg: 'id-tall-girl.png',
        anim: {
          fix: { a: { k1: ['👦', 76, 64, 12], k2: ['👧', 90, 64, 12], lily: null, a: ['👧', 36, 62, 11], b: ['🪷', 60, 74, 13] }, s: { 1: [['in', 'a'], ['grow', 'a']], 2: [['in', 'b'], ['wig', 'b'], ['jump', 'a']], 3: [['in', 'k1'], ['in', 'k2'], ['bob', 'k1'], ['bob', 'k2']] }, bg: 'park' },
          bg: 'school', a: { a: ['👧', 50, 60, 13], b: ['🌸', 30, 40, 10], c: ['✨', 50, 30, 10] },
          s: [['表姐長大了。', [['in', 'a']]],
            ['她站得挺挺的，又高又漂亮。', [['pop', 'b'], ['bob', 'a']]],
            ['大家都說她好有氣質。', [['pop', 'c']]]] },
        idiom: '亭亭玉立', char: '玉', meaning: '形容女孩子身材修長、美麗，或花木挺直好看。', example: '池塘裡的荷花亭亭玉立。', situation: '表姐長得又高又漂亮，站得挺挺的。',
        fill: { options: ['幾年不見，小表妹已經長得＿＿＿＿了。', '小嬰兒躺在床上，看起來＿＿＿＿。'], clue: '提示：哪一句是說女孩子長得高又漂亮？', explain: '第一句用得對：表妹長大變漂亮了。小嬰兒躺著，用在這裡不合適。' } },
      { id: 'i-守株待兔', situationImg: 'id-wait-rabbit.png',
        anim: { bg: 'farm', a: { a: ['👨‍🌾', 30, 60, 13], b: ['🪵', 56, 66, 11], c: ['🐇', 94, 64, 10, 'h'] },
          s: [['農夫看到一隻兔子撞到樹樁。', [['in', 'c'], ['mv', 'c', [64, 64, 1400]], ['fall', 'c']]],
            ['他從此不種田，天天坐在樹樁旁邊。', [['out', 'c'], ['mv', 'a', [42, 60, 1000]]]],
            ['等了好久，再也沒有兔子來。', []]] },
        idiom: '守株待兔', char: '兔', meaning: '不想努力，只想等好運自己掉下來。', example: '考試前不讀書，只想守株待兔，是不會考好的。', situation: '農夫不工作，只等兔子再撞上樹。',
        fill: { options: ['想要成功，不能＿＿＿＿，要自己努力。', '他每天認真練習，真是＿＿＿＿。'], clue: '提示：哪一句是說不努力、只想等好運？', explain: '第一句用得對：說不能只等好運。認真練習是努力，用在這裡不合適。' } },
      { id: 'i-對症下藥', situationImg: 'id-doctor-check.png',
        anim: { bg: 'room', a: { a: ['👩‍⚕️', 35, 60, 13], b: ['🤒', 65, 62, 12], c: ['💊', 50, 35, 10] },
          s: [['弟弟感冒了，去看醫生。', [['in', 'b']]],
            ['醫生仔細檢查，找出生病的原因。', [['in', 'a'], ['bob', 'a']]],
            ['醫生開了合適的藥，弟弟很快就好了。', [['pop', 'c'], ['jump', 'b']]]] },
        idiom: '對症下藥', char: '藥', meaning: '先找出問題在哪裡，再用合適的方法解決。', example: '老師找出我常寫錯的地方，對症下藥，我的國語進步了。', situation: '醫生找出原因，開了合適的藥。',
        fill: { options: ['找出問題，＿＿＿＿，事情才會解決。', '他什麼都沒查，隨便亂做，這叫＿＿＿＿。'], clue: '提示：哪一句是說先找出問題，再用對的方法？', explain: '第一句用得對：找出問題再解決。隨便亂做，句子說不通。' } },
      { id: 'i-夜以繼日', situationImg: 'id-work-night.png',
        anim: {
          fix: { bg: 'park', a: { a: ['👷', 40, 60, 14], c: ['☀️', 54, 14, 10], b: ['🌙', 54, 14, 10], w2: ['👷', 64, 60, 14], br: ['🌉', 84, 60, 20] }, s: { 1: [['bow', 'a'], ['bow', 'w2']], 2: [['out', 'c'], ['in', 'b'], ['bow', 'a'], ['bow', 'w2']], 3: [['in', 'br'], ['jump', 'a'], ['jump', 'w2']] } },
          bg: 'night', a: { a: ['👷', 45, 60, 13], b: ['🌙', 75, 25, 11], c: ['☀️', 25, 25, 11] },
          s: [['工人白天在蓋橋。', [['in', 'a'], ['in', 'c']]],
            ['天黑了，他們還在工作。', [['out', 'c'], ['in', 'b']]],
            ['大家不停的趕工，橋終於蓋好了。', [['bob', 'a']]]] },
        idiom: '夜以繼日', char: '夜', meaning: '晚上接著白天，不停的做。', example: '醫生們夜以繼日的照顧病人。', situation: '工人們白天、晚上都在趕工。',
        fill: { options: ['為了準備比賽，選手們＿＿＿＿的練習。', '他每天睡到中午，真是＿＿＿＿。'], clue: '提示：哪一句是說白天晚上都不停的做？', explain: '第一句用得對：選手不停的練習。睡到中午不是不停的做，句子說不通。' } },
      { id: 'i-如釋重負', situationImg: 'id-put-down-bag.png',
        anim: {
          fix: { at: { b: [50, 54] }, s: { 2: [['mv', 'b', [64, 80, 1200]]] } },
          bg: 'school', a: { a: ['🧒', 45, 60, 13], b: ['🎒', 45, 45, 11], c: ['😮‍💨', 70, 35, 10] },
          s: [['哥哥背著好重的書包走回家。', [['in', 'a'], ['in', 'b']]],
            ['一進門，他把書包放下來。', [['out', 'b']]],
            ['他鬆了一口氣，覺得好輕鬆。', [['pop', 'c']]]] },
        idiom: '如釋重負', char: '重', meaning: '好像放下很重的東西，心裡一下子輕鬆了。', example: '考完試，大家都如釋重負的笑了。', situation: '放下重重的書包，哥哥覺得好輕鬆。',
        fill: { options: ['找到弄丟的小狗，我＿＿＿＿的鬆了一口氣。', '他擔心得睡不著，感到＿＿＿＿。'], clue: '提示：哪一句是說心裡一下子輕鬆了？', explain: '第一句用得對：找到小狗，放下心來。擔心得睡不著，句子說不通。' } },
      { id: 'i-操之過急', situationImg: 'id-pull-sprout.png',
        anim: {
          fix: { a: { c: ['🥀', 65, 76, 13] }, s: { 3: [['out', 'b'], ['in', 'c'], ['shake', 'a']] } },
          bg: 'farm', a: { a: ['🧑‍🌾', 35, 60, 13], b: ['🌱', 65, 62, 11], c: ['🥀', 65, 62, 11] },
          s: [['農夫嫌秧苗長得太慢。', [['in', 'a'], ['in', 'b']]],
            ['他把秧苗一棵一棵往上拉。', [['shake', 'b']]],
            ['第二天，秧苗全都枯了。', [['out', 'b'], ['pop', 'c']]]] },
        idiom: '操之過急', char: '操', meaning: '做事太心急，想一下子就成功。', example: '學騎腳踏車不能操之過急，要慢慢練。', situation: '農夫太心急，把秧苗拉高，秧苗都枯了。',
        fill: { options: ['種花要有耐心，不能＿＿＿＿。', '他慢慢的、一步一步的做，真是＿＿＿＿。'], clue: '提示：哪一句是說做事太心急？', explain: '第一句用得對：種花不能太心急。慢慢做不是心急，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-玉', char: '玉', wrong: '王', sentence: '這塊玉石亮晶晶的。', options: ['玉', '王', '主'], clue: '這裡是說美麗的石頭，想一想，哪一個字的右下有一點？', explain: '要改成「玉」。美麗的石頭是「玉石」；「王」是國王的王。' },
      { id: 'fx-兔', char: '兔', wrong: '免', sentence: '小白兔有長長的耳朵。', options: ['兔', '免', '象'], clue: '這裡是說長耳朵的小動物，想一想，哪一個字的右下有一點？', explain: '要改成「兔」。長耳朵的小動物是「白兔」；「免」是免費的免。' },
      { id: 'fx-藥', char: '藥', wrong: '樂', sentence: '醫生開了感冒藥給我。', options: ['藥', '樂', '葉'], clue: '這裡是說治病的東西，想一想，哪一個字的上面有草字頭？', explain: '要改成「藥」。治病的東西是「感冒藥」；「樂」是快樂的樂。' },
      { id: 'fx-養', char: '養', wrong: '美', sentence: '牛奶的營養很豐富。', options: ['養', '美', '羨'], clue: '這裡是說食物裡對身體好的東西，想一想，哪一個字的下面是「食」？', explain: '要改成「養」。對身體好的東西是「營養」；「美」是美麗的美。' },
      { id: 'fx-重', char: '重', wrong: '童', sentence: '守時是很重要的事。', options: ['重', '童', '里'], clue: '這裡是說非常要緊，想一想，哪一個字的上面是一撇？', explain: '要改成「重」。非常要緊是「重要」；「童」是兒童的童。' },
      { id: 'fx-鬧', char: '鬧', wrong: '開', sentence: '廟會好熱鬧。', options: ['鬧', '開', '間'], clue: '這裡是說人多聲音大，想一想，哪一個字的外面是「鬥」？', explain: '要改成「鬧」。人多聲音大是「熱鬧」；「開」是打開的開。' },
      { id: 'fx-夜', char: '夜', wrong: '液', sentence: '夜晚的月亮又圓又亮。', options: ['夜', '液', '衣'], clue: '這裡是說太陽下山以後，想一想，哪一個字的左邊沒有三點水？', explain: '要改成「夜」。太陽下山以後是「夜晚」；「液」是液體的液。' },
      { id: 'fx-運', char: '運', wrong: '連', sentence: '我好幸運，抽到第一名。', options: ['運', '連', '軍'], clue: '這裡是說碰到好事，想一想，哪一個字裡面是「軍」？', explain: '要改成「運」。碰到好事是「幸運」；「連」是連接的連。' },
      { id: 'fx-搗', char: '搗', wrong: '島', sentence: '小猴子最愛搗蛋。', options: ['搗', '島', '倒'], clue: '這裡是說調皮惹事，想一想，哪一個字的左邊是提手旁？', explain: '要改成「搗」。調皮惹事是「搗蛋」；「島」是小島的島。' },
      { id: 'fx-姑', char: '姑', wrong: '估', sentence: '那位姑娘在河邊唱歌。', options: ['姑', '估', '故'], clue: '這裡是說年輕的女孩子，想一想，哪一個字的左邊是女字旁？', explain: '要改成「姑」。年輕的女孩子是「姑娘」；「估」是估計的估。' },
      { id: 'fx-娘', char: '娘', wrong: '狼', sentence: '那位新娘笑得好甜。', options: ['娘', '狼', '浪'], clue: '這裡是說結婚的女主角，想一想，哪一個字的左邊是女字旁？', explain: '要改成「娘」。結婚的女主角是「新娘」；「狼」是野狼的狼。' },
      { id: 'fx-仙', char: '仙', wrong: '山', sentence: '故事裡的神仙會騰雲駕霧。', options: ['仙', '山', '他'], clue: '這裡是說有法力的人，想一想，哪一個字的左邊是人字旁？', explain: '要改成「仙」。有法力的人是「神仙」；「山」是高山的山。' },
      { id: 'fx-桂', char: '桂', wrong: '掛', sentence: '院子裡的桂花開了。', options: ['桂', '掛', '佳'], clue: '這裡是說一種很香的小花，想一想，哪一個字的左邊是木字旁？', explain: '要改成「桂」。很香的小花是「桂花」；「掛」是掛衣服的掛。' },
      { id: 'fx-砍', char: '砍', wrong: '坎', sentence: '樵夫每天上山砍柴。', options: ['砍', '坎', '吹'], clue: '這裡是說用斧頭劈，想一想，哪一個字的左邊是石字旁？', explain: '要改成「砍」。用斧頭劈是「砍柴」；「坎」是土坑的意思。' },
      { id: 'fx-嚇', char: '嚇', wrong: '赫', sentence: '鞭炮聲讓小貓受到驚嚇。', options: ['嚇', '赫', '喊'], clue: '這裡是說使人害怕，想一想，哪一個字的左邊是口字旁？', explain: '要改成「嚇」。使人害怕是「驚嚇」；「赫」左邊沒有口字旁。' },
      { id: 'fx-棍', char: '棍', wrong: '根', sentence: '老爺爺拄著木棍走路。', options: ['棍', '根', '混'], clue: '這裡是說長長的棒子，想一想，哪一個字的右邊是「昆」？', explain: '要改成「棍」。長長的棒子是「木棍」；「根」是樹根的根。' },
      { id: 'fx-操', char: '操', wrong: '燥', sentence: '下課鐘響，大家跑到操場。', options: ['操', '燥', '澡'], clue: '這裡是說學校的大空地，想一想，哪一個字的左邊是提手旁？', explain: '要改成「操」。學校的大空地是「操場」；「燥」是乾燥的燥。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿花」是秋天開的黃色小花，很香。', sentence: '奶奶用＿花做糕點。', frame: '＿花', options: ['桂', '掛'], answer: '桂', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「桂」；「掛」是掛衣服的掛，左邊是提手旁。' },
      { id: 's2', meaning: '「＿起來」是把東西吊在高處。', sentence: '把外套＿起來。', frame: '＿起來', options: ['掛', '桂'], answer: '掛', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「掛」；「桂」是桂花的桂，左邊是木字旁。' },
      { id: 's3', meaning: '「新＿」是結婚那天的女主角。', sentence: '新＿戴著美麗的頭紗。', frame: '新＿', options: ['娘', '狼'], answer: '娘', clue: '提示：這個字的左邊是女字旁。', explain: '答案是「娘」；「狼」是野狼的狼，左邊是犬字旁。' },
      { id: 's4', meaning: '「野＿」是住在森林、會嚎叫的動物。', sentence: '大野＿在山上嚎叫。', frame: '野＿', options: ['狼', '娘'], answer: '狼', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「狼」；「娘」是新娘的娘，左邊是女字旁。' },
      { id: 's5', meaning: '「＿蛋」是調皮、故意惹事。', sentence: '上課時不可以＿蛋。', frame: '＿蛋', options: ['搗', '島'], answer: '搗', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「搗」；「島」是小島的島，左邊沒有提手旁。' },
      { id: 's6', meaning: '「小＿」是四面都是海的小塊陸地。', sentence: '海中間有一座小＿。', frame: '小＿', options: ['島', '搗'], answer: '島', clue: '提示：這個字的左邊沒有提手旁。', explain: '答案是「島」；「搗」是搗蛋的搗，左邊是提手旁。' },
      { id: 's7', meaning: '「＿動」是活動身體，讓自己更健康。', sentence: '多＿動，身體好。', frame: '＿動', options: ['運', '連'], answer: '運', clue: '提示：這個字裡面是「軍」。', explain: '答案是「運」；「連」是連接的連，裡面是「車」。' },
      { id: 's8', meaning: '「＿接」是把兩樣東西接在一起。', sentence: '用線把兩點＿接起來。', frame: '＿接', options: ['連', '運'], answer: '連', clue: '提示：這個字裡面是「車」。', explain: '答案是「連」；「運」是運動的運，裡面是「軍」。' },
      { id: 's9', meaning: '「木＿」是長長的木頭棒子。', sentence: '他拿著一根木＿。', frame: '木＿', options: ['棍', '根'], answer: '棍', clue: '提示：這個字的右邊是「昆」。', explain: '答案是「棍」；「根」是樹根的根，右邊是「艮」。' },
      { id: 's10', meaning: '「樹＿」是長在土裡、吸水的部分。', sentence: '大樹的樹＿很深。', frame: '樹＿', options: ['根', '棍'], answer: '根', clue: '提示：這個字的右邊是「艮」。', explain: '答案是「根」；「棍」是木棍的棍，右邊是「昆」。' },
      { id: 's11', meaning: '「＿場」是學校裡跑步、上體育課的大空地。', sentence: '我們在＿場跑步。', frame: '＿場', options: ['操', '燥'], answer: '操', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「操」；「燥」是乾燥的燥，左邊是火字旁。' },
      { id: 's12', meaning: '「乾＿」是一點水分也沒有。', sentence: '冬天的空氣好乾＿。', frame: '乾＿', options: ['燥', '操'], answer: '燥', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燥」；「操」是操場的操，左邊是提手旁。' }
    ],
    listen: [
      { id: 'l1', text: '傳說住在月亮上的白色小動物。', answer: 0, options: [{ text: '玉兔', img: 'jade-rabbit.png' }, { text: '姑娘', img: 'maiden.png' }, { text: '桂樹', img: 'osmanthus.png' }, { text: '棍', img: 'stick.png' }] },
      { id: 'l2', text: '用棍子在碗裡把草葉打碎。', answer: 0, options: [{ text: '搗藥', img: 'pound-medicine.png' }, { text: '砍倒', img: 'chop-down.png' }, { text: '體操', img: 'exercise.png' }, { text: '養', img: 'raise.png' }] },
      { id: 'l3', text: '讓身體變得比較輕、比較瘦。', answer: 0, options: [{ text: '減重', img: 'lose-weight.png' }, { text: '鬧', img: 'tantrum.png' }, { text: '夜夜', img: 'every-night.png' }, { text: '仙藥', img: 'magic-pill.png' }] },
      { id: 'l4', text: '吵吵嚷嚷、不聽話。', answer: 0, options: [{ text: '鬧', img: 'tantrum.png' }, { text: '嚇一跳', img: 'startled.png' }, { text: '運動', img: 'sport.png' }, { text: '玉兔', img: 'jade-rabbit.png' }] },
      { id: 'l5', text: '開黃色小花、很香的一種植物。', answer: 0, options: [{ text: '桂樹', img: 'osmanthus.png' }, { text: '棍', img: 'stick.png' }, { text: '仙藥', img: 'magic-pill.png' }, { text: '姑娘', img: 'maiden.png' }] },
      { id: 'l6', text: '突然被驚到，心裡很吃驚。', answer: 0, options: [{ text: '嚇一跳', img: 'startled.png' }, { text: '減重', img: 'lose-weight.png' }, { text: '養', img: 'raise.png' }, { text: '搗藥', img: 'pound-medicine.png' }] },
      { id: 'l7', text: '每天晚上。', answer: 0, options: [{ text: '夜夜', img: 'every-night.png' }, { text: '運動', img: 'sport.png' }, { text: '砍倒', img: 'chop-down.png' }, { text: '體操', img: 'exercise.png' }] },
      { id: 'l8', text: '活動手腳、讓身子健康的運動。', answer: 0, options: [{ text: '體操', img: 'exercise.png' }, { text: '鬧', img: 'tantrum.png' }, { text: '玉兔', img: 'jade-rabbit.png' }, { text: '嚇一跳', img: 'startled.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '疊字', noun: '做的事' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：疊字（課文的「天天」、「夜夜」） */
      intro: { example: '夜夜搗', img: 'ph-night-pound.png',
        parts: [{ text: '夜夜', role: '疊字' }, { text: '搗', role: '做的事' }],
        explain: '把同一個字說兩次，像「天天」、「夜夜」，意思是「每一天」、「每一夜」。' },
      pick: [
        { id: 'ph1', img: 'ph-brush-teeth.png', before: '我', join: '', noun: '早上都刷牙', ask: '我什麼時候刷牙', look: '再看看圖片，小孩每一天早上都在刷牙。', options: ['天天', '夜夜', '家家', '人人'], clue: '提示：每一天。', explain: '答案是「天天」，是「我天天早上都刷牙」。' },
        { id: 'ph2', img: 'ph-star-watch.png', before: '外婆', join: '', noun: '都在窗邊看星星', ask: '外婆什麼時候看星星', look: '再看看圖片，天黑了，外婆在窗邊。', options: ['夜夜', '天天', '處處', '年年'], clue: '提示：每一個晚上。', explain: '答案是「夜夜」，是「外婆夜夜都在窗邊看星星」。' },
        { id: 'ph3', img: 'ph-spring-couplet.png', before: '過年時，', join: '', noun: '戶戶貼春聯', ask: '誰在貼春聯', look: '再看看圖片，每一戶人家的門口都有紅紅的春聯。', options: ['家家', '人人', '天天', '夜夜'], clue: '提示：每一家。', explain: '答案是「家家」，是「過年時，家家戶戶貼春聯」。' },
        { id: 'ph4', img: 'ph-follow-rules.png', before: '', join: '', noun: '都要遵守交通規則', ask: '誰要遵守規則', look: '再看看圖片，大人小孩都在斑馬線上等紅燈。', options: ['人人', '家家', '處處', '年年'], clue: '提示：每一個人。', explain: '答案是「人人」，是「人人都要遵守交通規則」。' },
        { id: 'ph5', img: 'ph-park-flowers.png', before: '春天，公園裡', join: '', noun: '開滿了花', ask: '公園哪裡開滿了花', look: '再看看圖片，公園每個地方都有花。', options: ['處處', '天天', '人人', '夜夜'], clue: '提示：每一個地方。', explain: '答案是「處處」，是「春天，公園裡處處開滿了花」。' },
        { id: 'ph6', img: 'ph-fruit-tree.png', before: '這棵芒果樹', join: '', noun: '都結很多果子', ask: '芒果樹什麼時候結果子', look: '再看看圖片，一年又一年，樹上都掛滿芒果。', options: ['年年', '夜夜', '家家', '人人'], clue: '提示：每一年。', explain: '答案是「年年」，是「這棵芒果樹年年都結很多果子」。' }
      ],
      say: [],
      /* 第二個短語：把＋東西＋動作（課文的「把桂樹砍倒」） */
      phrase2: {
        intro: { example: '把桂樹砍倒', img: 'pq-chop-tree.png',
          parts: [{ text: '把桂樹', role: '把＋東西' }, { text: '砍倒', role: '怎麼處理' }],
          explain: '用「把」先說出東西，後面再說要怎麼處理它，讓人一聽就知道做了什麼。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-close-door.png', before: '風好大，請你把門', join: '', noun: '', ask: '要把門怎麼樣', look: '再看看圖片，門開著，風一直吹進來。', options: ['關上', '吃掉', '畫好', '跑走'], clue: '提示：不讓風吹進來。', explain: '答案是「關上」，完整的句子是「風好大，請你把門關上」。' },
          { id: 'p2-pq2', img: 'pq-tidy-toys.png', before: '玩完了，弟弟把玩具', join: '', noun: '', ask: '弟弟把玩具怎麼樣', look: '再看看圖片，弟弟把玩具放進箱子裡。', options: ['收好', '喝光', '關上', '飛走'], clue: '提示：放回原來的地方。', explain: '答案是「收好」，完整的句子是「玩完了，弟弟把玩具收好」。' },
          { id: 'p2-pq3', img: 'pq-throw-trash.png', before: '吃完點心，我把垃圾', join: '', noun: '', ask: '我把垃圾怎麼樣', look: '再看看圖片，小孩把紙屑放進垃圾桶。', options: ['丟掉', '穿上', '種下', '唱完'], clue: '提示：放進垃圾桶。', explain: '答案是「丟掉」，完整的句子是「吃完點心，我把垃圾丟掉」。' },
          { id: 'p2-pq4', img: 'pq-wash-bowl.png', before: '吃完飯，姐姐把碗', join: '', noun: '', ask: '姐姐把碗怎麼樣', look: '再看看圖片，姐姐在水槽前用海綿刷碗。', options: ['洗乾淨', '踢出去', '吹起來', '寫完'], clue: '提示：讓碗變乾淨。', explain: '答案是「洗乾淨」，完整的句子是「吃完飯，姐姐把碗洗乾淨」。' },
          { id: 'p2-pq5', img: 'pq-return-book.png', before: '看完了，請把書', join: '', noun: '', ask: '要把書怎麼樣', look: '再看看圖片，小孩把書放回書架上。', options: ['放回去', '吃下去', '跳起來', '睡著了'], clue: '提示：放回書架。', explain: '答案是「放回去」，完整的句子是「看完了，請把書放回去」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-close-door.png', parts: ['把門', '關上'] },
          { id: 'pq2', img: 'pq-tidy-toys.png', parts: ['把玩具', '收好'] },
          { id: 'pq3', img: 'pq-throw-trash.png', parts: ['把垃圾', '丟掉'] },
          { id: 'pq4', img: 'pq-wash-bowl.png', parts: ['把碗', '洗乾淨'] },
          { id: 'pq5', img: 'pq-return-book.png', parts: ['把書', '放回去'] }
        ]
      },
      words: [
        { word: '運動', meaning: '讓身體跑跑跳跳，變得更健康。', img: 'sport.png' },
        { word: '嚇一跳', meaning: '突然被驚到，心裡很吃驚。', img: 'startled.png' }
      ],
      choose: [
        { id: 'pw1', word: '運動', options: ['爸爸每天傍晚去公園運動。', '我坐著不動，一直在運動。'], clue: '提示：想一想，「運動」是不是要活動身體？', explain: '第一句用得對：爸爸去公園活動身體。坐著不動不是運動。' },
        { id: 'pw2', word: '嚇一跳', options: ['氣球突然破了，我嚇一跳。', '我慢慢的吃飯，嚇一跳。'], clue: '提示：想一想，「嚇一跳」是不是突然被驚到？', explain: '第一句用得對：氣球突然破掉讓人吃驚。慢慢吃飯不會讓人吃驚。' }
      ],
      make: [
        { id: 'pm1', word: '運動', clue: '提示：想想看，你喜歡做什麼運動？', model: '放學後，我和哥哥去操場運動。' },
        { id: 'pm2', word: '嚇一跳', clue: '提示：想想看，什麼事讓你嚇一跳？', model: '妹妹躲在門後面大叫，我嚇一跳。' }
      ]
    },
    pattern: [
      { key: 'cai', id: 'ca', title: '……要……，才……', img: 'yaocai.png',
        meaning: '「要」後面說規定一定得做的事，「才」後面說做到以後可以怎麼樣。',
        examples: ['媽媽要我先洗手，才可以吃點心。'],
        match: [
          { id: 'pt-ca-m1', img: 'pt-finish-homework.png', front: '爸爸要我寫完功課，', options: ['才可以看電視。', '不准看電視。', '就不用寫了。'], clue: '提示：寫完功課以後，可以做什麼？', explain: '答案是「才可以看電視」：說出做到以後可以怎麼樣。' },
          { id: 'pt-ca-m2', img: 'pt-line-up.png', front: '老師要大家排好隊，', options: ['才能走出教室。', '教室有窗戶。', '才很排隊。'], clue: '提示：排好隊以後，可以做什麼？', explain: '答案是「才能走出教室」：說出做到以後可以怎麼樣。' },
          { id: 'pt-ca-m3', img: 'pt-wear-helmet.png', front: '叔叔要我戴好安全帽，', options: ['才可以騎腳踏車。', '安全帽是藍色的。', '才很帽子。'], clue: '提示：戴好安全帽以後，可以做什麼？', explain: '答案是「才可以騎腳踏車」：說出做到以後可以怎麼樣。' }
        ],
        conj: [
          { id: 'pt-ca-c1', full: '媽媽要我先刷牙，才可以上床睡覺。', img: 'pt-brush-bed.png', sentence: '媽媽＿我先刷牙，＿可以上床睡覺。', options: ['要……才……', '不只……還……', '一……就……'], clue: '提示：先做到規定的事，後面才可以。數數看有幾個空格。', explain: '答案是「要……才……」：先刷牙，才能睡覺。' },
          { id: 'pt-ca-c2', full: '教練要我們先暖身，才能下水游泳。', img: 'pt-warm-up.png', sentence: '教練＿我們先暖身，＿能下水游泳。', options: ['要……才……', '不只……還……', '一……就……'], clue: '提示：先做到規定的事，後面才可以。數數看有幾個空格。', explain: '答案是「要……才……」：先暖身，才能游泳。' },
          { id: 'pt-ca-c3', full: '奶奶要弟弟吃完青菜，才給他吃布丁。', img: 'pt-eat-veggie.png', sentence: '奶奶＿弟弟吃完青菜，＿給他吃布丁。', options: ['要……才……', '不只……還……', '一……就……'], clue: '提示：先做到規定的事，後面才可以。數數看有幾個空格。', explain: '答案是「要……才……」：先吃青菜，才有布丁。' }
        ],
        half: [
          { id: 'pt-ca-h1', front: '老師要我們把桌子擦乾淨，', clue: '提示：擦乾淨以後可以做什麼？記得要說「才」。', model: '才可以出去玩遊戲。' },
          { id: 'pt-ca-h2', front: '爸爸要我把房間整理好，', clue: '提示：整理好以後可以做什麼？記得要說「才」。', model: '才能去公園打球。' }
        ],
        whole: [
          { id: 'pt-ca-w1', clue: '提示：用「要」說規定一定得做的事，再用「才」說做到以後可以怎麼樣。', model: '姐姐要我先排隊，才可以買冰淇淋。' }
        ] },
      { key: 'buzhi', id: 'bz', title: '不只……還……', img: 'buzhi.png',
        meaning: '先說一件事，再用「還」說另一件更多的事。',
        examples: ['小狗不只會握手，還會坐下等主人。'],
        match: [
          { id: 'pt-bz-m1', img: 'pt-sister-skills.png', front: '姐姐不只會彈鋼琴，', options: ['還會拉小提琴。', '鋼琴是黑色的。', '還很鋼琴。'], clue: '提示：姐姐還會什麼？', explain: '答案是「還會拉小提琴」：再說另一件更多的事。' },
          { id: 'pt-bz-m2', img: 'pt-park-fun.png', front: '公園裡不只有溜滑梯，', options: ['還有好玩的盪鞦韆。', '沒有盪鞦韆可以玩。', '溜滑梯早就拆掉了。'], clue: '提示：公園裡還有什麼？', explain: '答案是「還有好玩的盪鞦韆」：再說另一件更多的事。' },
          { id: 'pt-bz-m3', img: 'pt-help-mom.png', front: '哥哥不只幫忙掃地，', options: ['還把桌子擦乾淨。', '把垃圾丟滿地。', '躺著看電視看書。'], clue: '提示：哥哥還做了什麼？', explain: '答案是「還把桌子擦乾淨」：再說另一件更多的事。' }
        ],
        conj: [
          { id: 'pt-bz-c1', full: '這家店不只賣麵包，還賣好喝的果汁。', img: 'pt-bakery.png', sentence: '這家店＿＿賣麵包，＿賣好喝的果汁。', options: ['不只……還……', '要……才……', '一……就……'], clue: '提示：先說一件事，再說另一件更多的事。數數看有幾個空格。', explain: '答案是「不只……還……」：賣麵包，也賣果汁。' },
          { id: 'pt-bz-c2', full: '小鳥不只會唱歌，還會學人說話。', img: 'pt-parrot.png', sentence: '小鳥＿＿會唱歌，＿會學人說話。', options: ['不只……還……', '要……才……', '一……就……'], clue: '提示：先說一件事，再說另一件更多的事。數數看有幾個空格。', explain: '答案是「不只……還……」：會唱歌，也會說話。' },
          { id: 'pt-bz-c3', full: '運動不只讓身體健康，還讓心情變好。', img: 'pt-sport-happy.png', sentence: '運動＿＿讓身體健康，＿讓心情變好。', options: ['不只……還……', '要……才……', '一……就……'], clue: '提示：先說一件事，再說另一件更多的事。數數看有幾個空格。', explain: '答案是「不只……還……」：身體健康，心情也變好。' }
        ],
        half: [
          { id: 'pt-bz-h1', front: '我不只喜歡畫畫，', clue: '提示：你還喜歡什麼？記得要說「還」。', model: '還喜歡唱歌跳舞。' },
          { id: 'pt-bz-h2', front: '這本書不只有故事，', clue: '提示：書裡還有什麼？記得要說「還」。', model: '還有很多漂亮的圖。' }
        ],
        whole: [
          { id: 'pt-bz-w1', clue: '提示：用「不只」先說一件事，再用「還」說另一件更多的事。', model: '我的小狗不只會撿球，還會幫忙叼報紙。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'repeat', name: '類疊', meaning: '同一個詞或同一句話，隔開來重複說兩次以上，讀起來有節奏。', example: '課文把「砍」和「長」隔開來說了好幾次，好像吳剛一直砍個不停。',
          show: { sentence: '跳呀跳，跳過了小水溝。', mark: ['跳'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '有人拍手，有人歡呼。', answer: true, mark: ['有人'], clue: '提示：找找看，有沒有同一個詞說了好幾次？', explain: '是類疊：「有人」說了兩次。' },
            { id: 'rh-rp-y2', sentence: '大家都很高興。', answer: false, clue: '提示：這句話裡，有沒有同一個詞說了好幾次？', explain: '不是類疊：這句話沒有重複說同一個詞。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['走哇走，走到了河邊。', '我們走到河邊。'], mark: ['走'], clue: '提示：哪一句把同一個字隔開說了好幾次？', explain: '「走」說了好幾次，是類疊。' },
            { id: 'rh-rp-p2', options: ['你也跑，我也跑，大家都在跑。', '大家都在跑步。'], mark: ['跑'], clue: '提示：哪一句把同一個字說了好幾次？', explain: '「跑」說了好幾次，是類疊。' },
            { id: 'rh-rp-p3', options: ['挖呀挖，挖到了一條蚯蚓。', '小狗挖到蚯蚓。', '蚯蚓在土裡。'], mark: ['挖'], clue: '提示：哪一句把同一個字說了好幾次？', explain: '「挖」說了好幾次，是類疊。' },
            { id: 'rh-rp-p4', options: ['一天吃一顆，一天喝一杯。', '每天要吃水果。', '水果很好吃。'], mark: ['一天'], clue: '提示：哪一句把同一個詞說了兩次？', explain: '「一天」說了兩次，是類疊。' },
            { id: 'rh-rp-p5', options: ['數啊數，數到了一百。', '我數到一百。', '一百很大。', '我會數數。'], mark: ['數'], clue: '提示：哪一句把同一個字說了好幾次？', explain: '「數」說了好幾次，是類疊。' },
            { id: 'rh-rp-p6', options: ['風一吹，花就搖；花一搖，蝴蝶就飛。', '風吹得花在搖。', '蝴蝶飛走了。', '花很漂亮。'], mark: ['搖'], clue: '提示：哪一句把同一個字隔開說了好幾次？', explain: '「搖」說了好幾次，是類疊。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意先問一個問題，引起大家的好奇，常常後面再說出答案。', example: '吳剛先問沒有仙藥體重怎麼會掉，後面姑娘才說出答案。',
          show: { sentence: '為什麼葉子會變黃呢？原來是秋天到了。' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '什麼東西最好吃？當然是媽媽煮的菜。', answer: true, clue: '提示：這句話是不是先問一個問題，後面再說出答案？', explain: '是設問：先問「什麼東西最好吃」，再說出答案。' },
            { id: 'rh-qu-y2', sentence: '媽媽煮的菜最好吃。', answer: false, clue: '提示：這句話裡有沒有問題？', explain: '不是設問：這句話沒有先問問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['誰在敲門呢？原來是郵差。', '郵差在敲門。'], clue: '提示：哪一句先問問題，再說答案？', explain: '先問「誰在敲門」，再說出答案，是設問。' },
            { id: 'rh-qu-p2', options: ['天空為什麼是藍的？因為陽光照在空氣裡。', '天空是藍色的。'], clue: '提示：哪一句先問問題，再說答案？', explain: '先問「天空為什麼是藍的」，再說出答案，是設問。' },
            { id: 'rh-qu-p3', options: ['小貓去哪裡了？原來躲在床底下。', '小貓躲在床底下。', '床底下很暗。'], clue: '提示：哪一句先問問題，再說答案？', explain: '先問「小貓去哪裡了」，再說出答案，是設問。' },
            { id: 'rh-qu-p4', options: ['怎樣才會長高？要多喝牛奶、多睡覺。', '我想長高。', '牛奶很好喝。'], clue: '提示：哪一句先問問題，再說答案？', explain: '先問「怎樣才會長高」，再說出答案，是設問。' },
            { id: 'rh-qu-p5', options: ['哪一個季節最熱？當然是夏天。', '夏天很熱。', '我喜歡夏天。', '夏天可以游泳。'], clue: '提示：哪一句先問問題，再說答案？', explain: '先問「哪一個季節最熱」，再說出答案，是設問。' },
            { id: 'rh-qu-p6', options: ['月亮為什麼會發亮？因為太陽照著它。', '月亮好亮。', '晚上有月亮。', '月亮圓圓的。'], clue: '提示：哪一句先問問題，再說答案？', explain: '先問「月亮為什麼會發亮」，再說出答案，是設問。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '想呀想，終於想出好辦法。', answer: '類疊', mark: ['想'], clue: '提示：有沒有同一個字說了好幾次？', explain: '答案是「類疊」：「想」說了好幾次。' },
        { id: 'rh2', sentence: '一天跳一百下，一天跑一圈。', answer: '類疊', mark: ['一天'], clue: '提示：有沒有同一個詞說了兩次？', explain: '答案是「類疊」：「一天」說了兩次。' },
        { id: 'rh3', sentence: '什麼方法最能變瘦？就是天天運動。', answer: '設問', clue: '提示：是不是先問問題，再說答案？', explain: '答案是「設問」：先問問題，後面說出答案。' },
        { id: 'rh4', sentence: '為什麼公雞早上會叫？因為牠要叫大家起床。', answer: '設問', clue: '提示：是不是先問問題，再說答案？', explain: '答案是「設問」：先問問題，後面說出答案。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E12 = d; }
})(this);

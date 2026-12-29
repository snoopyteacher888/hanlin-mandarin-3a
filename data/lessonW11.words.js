/* 五下（康軒）第 11 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['普羅米修斯、雅典娜、宙斯', '阿里巴巴', '玉米人', '配音員'], paras: [3, 4], why: '故事裡有造出人類的普羅米修斯、幫忙的雅典娜和立下規定的宙斯。' },
      { id: 'wh-shi', key: '事', options: ['普羅米修斯偷天火送給人類', '雅典娜教人類唱歌', '宙斯送人類毛皮', '人類自己發明了火'], paras: [6, 7], why: '普羅米修斯從太陽馬車引來天火，帶到人間。' },
      { id: 'wh-time', key: '時', options: ['寒冷的冬夜', '炎熱的夏天中午', '春天的早晨', '中秋節'], paras: [1, 1], why: '故事一開始就是寒冷的冬夜，狼群靠近洞口。' },
      { id: 'wh-di', key: '地', options: ['人間的山洞、奧林帕斯山', '海底', '沙漠', '學校'], paras: [1, 6], why: '人類躲在山洞裡，眾神住在奧林帕斯山。' },
      { id: 'wh-wu', key: '物', options: ['天火、太陽馬車', '玉米麵團', '寶特瓶', '月餅'], paras: [6, 7], why: '普羅米修斯從阿波羅的太陽馬車取得天火。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['爸媽對心愛的孩子會怎麼樣？', '普羅米修斯為人類做了哪些事？'], why: '普羅米修斯花了很多心血教人類，把他們當成心愛的孩子一樣愛護。' },
      qj: { think: ['看到人類又冷又怕，他的心情怎麼樣？', '他說願意承擔什麼？'], why: '他心疼人類受苦，願意承擔所有後果，只希望人類過得溫暖幸福。' }
    },
    talkChoices: {
      k1: { good: ['我會，因為看到別人受苦，我也會很難過。', '我會想別的辦法，因為被老鷹啄太痛了。'], bad: ['普羅米修斯偷了火，後來被老鷹啄得很痛。', '我喜歡看神話故事，因為裡面的神很厲害。'], why: '題目問你會不會偷火、為什麼。「被老鷹啄」只說故事；「喜歡看神話故事」沒有說自己會不會。' },
      k2: { good: ['火可以取暖，還可以把食物煮熟。', '火能照亮黑夜，也能趕走野獸。'], bad: ['火是紅色的，摸起來非常燙。', '看到火一定要小心，千萬不可以亂玩。'], why: '題目問火帶來哪些好處。「摸起來非常燙」是火的樣子；「不可以亂玩」是注意事項，不是好處。' }
    },
    hanzi: [
      { id: 'h-嚎', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['豪', 's', '']] }, char: '嚎', zhuyin: 'ㄏㄠˊ', radical: '口', strokes: 17, words: ['嚎叫', '哀嚎'], say: '嚎，哀嚎的嚎', cloze: '哀＿', img: 'howl.png', options: ['嚎', '豪', '壕', '毫'], clue: '這個字的左邊是口字旁，右邊是「豪」。', explain: '答案是「嚎」；「豪」的左邊沒有東西，「壕」的左邊是土字旁，「毫」的下面是「毛」。', parts: ['口', '豪'], story: '左邊是口，右邊的「豪」念起來像這個字。張大嘴巴大聲的叫，就是「嚎」。', sentence: '受傷的小狗痛得哀嚎。', build: { layout: 'lr', show: ['？', '豪'], answer: '口', options: ['口', '土', '毛', '扌'], clue: '想一想：張大嘴巴大聲叫，左邊放什麼部首？' } },
      { id: 'h-群', combo: { layout: 'lr', parts: [['君', 's', ''], ['羊', 'm', '羊']] }, char: '群', zhuyin: 'ㄑㄩㄣˊ', radical: '羊', strokes: 13, words: ['狼群', '合群'], say: '群，合群的群', cloze: '合＿', img: 'wolf-pack.png', options: ['群', '君', '郡', '裙'], clue: '這個字的左邊是「君」，右邊是「羊」。', explain: '答案是「群」；「君」的右邊沒有東西，「郡」的右邊是耳朵旁，「裙」的左邊是衣字旁。', parts: ['君', '羊'], story: '左邊的「君」念起來有點像這個字，右邊是羊。羊喜歡聚在一起，一大堆聚在一起就是「群」。', sentence: '他很合群，和每個同學都處得很好。', build: { layout: 'lr', show: ['君', '？'], answer: '羊', options: ['羊', '阝', '衤', '口'], clue: '想一想：哪種動物最喜歡聚在一起？右邊放這個字。' } },
      { id: 'h-抖', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['斗', 's', '']] }, char: '抖', zhuyin: 'ㄉㄡˇ', radical: '手', strokes: 7, words: ['發抖', '抖動'], say: '抖，抖動的抖', cloze: '＿動', img: 'shiver.png', options: ['抖', '斗', '科', '料'], clue: '這個字的左邊是提手旁，右邊是「斗」。', explain: '答案是「抖」；「斗」的左邊沒有東西，「科」的左邊是禾字旁，「料」的左邊是米字旁。', parts: ['扌', '斗'], story: '左邊是手，右邊的「斗」念起來像這個字。用手甩一甩、晃一晃，就是「抖」。', sentence: '小狗上岸後抖動身體，把水甩乾。', build: { layout: 'lr', show: ['？', '斗'], answer: '扌', options: ['扌', '禾', '米', '木'], clue: '想一想：用手甩一甩，左邊放什麼部首？' } },
      { id: 'h-疼', combo: { type: '形聲字', pict: '外面是疒，表示生病；裡面的「冬」念起來有點像這個字。身上痛痛的，就是這個字。' }, char: '疼', zhuyin: 'ㄊㄥˊ', radical: '疒', strokes: 10, words: ['心疼', '疼痛'], say: '疼，疼痛的疼', cloze: '＿痛', img: 'heartache.png', options: ['疼', '冬', '痛', '終'], clue: '這個字的外面是病字旁，裡面是「冬」。', explain: '答案是「疼」；「冬」的外面沒有病字旁，「痛」的裡面是「甬」，「終」的左邊是糸字旁。', parts: ['疒', '冬'], story: '外面是生病的疒，裡面是「冬」。身體不舒服、痛痛的，就是「疼」。', sentence: '跌倒的傷口還有點疼痛。' },
      { id: 'h-魂', combo: { layout: 'lr', parts: [['云', 's', ''], ['鬼', 'm', '鬼']] }, char: '魂', zhuyin: 'ㄏㄨㄣˊ', radical: '鬼', strokes: 14, words: ['靈魂', '魂魄'], say: '魂，魂魄的魂', cloze: '＿魄', img: 'soul.png', options: ['魂', '鬼', '塊', '魄'], clue: '這個字的左邊是「云」，右邊是「鬼」。', explain: '答案是「魂」；「鬼」的左邊沒有東西，「塊」的左邊是土字旁，「魄」的左邊是「白」。', parts: ['云', '鬼'], story: '左邊的「云」念起來有點像這個字，右邊是鬼。古人認為人身上有看不見的精神，叫「魂」。', sentence: '故事裡說，人的魂魄是看不見的。', build: { layout: 'lr', show: ['云', '？'], answer: '鬼', options: ['鬼', '土', '白', '口'], clue: '想一想：看不見的精神，右邊放什麼部首？' } },
      { id: 'h-規', combo: { layout: 'lr', parts: [['夫', 's', ''], ['見', 'm', '看見']] }, char: '規', zhuyin: 'ㄍㄨㄟ', radical: '見', strokes: 11, words: ['規定', '規則'], say: '規，規則的規', cloze: '＿則', img: 'rule.png', options: ['規', '現', '視', '親'], clue: '這個字的左邊是「夫」，右邊是「見」。', explain: '答案是「規」；「現」的左邊是玉字旁，「視」的左邊是示字旁，「親」的左邊是「亲」。', parts: ['夫', '見'], story: '左邊是「夫」，右邊是看見。古時候畫圓的工具叫「規」，後來指大家要遵守的事，像「規則」。', sentence: '玩遊戲要遵守規則。', build: { layout: 'lr', show: ['夫', '？'], answer: '見', options: ['見', '王', '示', '口'], clue: '想一想：要看清楚才能畫好圓，右邊放什麼部首？' } },
      { id: 'h-違', combo: { type: '形聲字', pict: '外面是辵字旁（辶），表示走路；裡面的「韋」念起來像這個字。走的方向和規定相反，就是這個字。' }, char: '違', zhuyin: 'ㄨㄟˊ', radical: '辵', strokes: 13, words: ['違反', '違規'], say: '違，違規的違', cloze: '＿規', img: 'break-rule.png', options: ['違', '圍', '偉', '衛'], clue: '這個字的外面是辵字旁（辶），裡面是「韋」。', explain: '答案是「違」；「圍」的外面是大方框，「偉」的左邊是人字旁，「衛」的外面是行字旁。', parts: ['辶', '韋'], story: '外面是走路的辶，裡面是「韋」。走的路和規定相反，就是「違反」。', sentence: '騎車闖紅燈是違規的行為。' },
      { id: 'h-駕', combo: { layout: 'tb', parts: [['加', 's', ''], ['馬', 'm', '馬']] }, char: '駕', zhuyin: 'ㄐㄧㄚˋ', radical: '馬', strokes: 15, words: ['駕著', '駕駛'], say: '駕，駕駛的駕', cloze: '＿駛', img: 'driving.png', options: ['駕', '架', '加', '嘉'], clue: '這個字的上面是「加」，下面是「馬」。', explain: '答案是「駕」；「架」的下面是「木」，「加」的下面沒有東西，「嘉」的上面是「壴」。', parts: ['加', '馬'], story: '上面的「加」念起來有點像這個字，下面是馬。把馬套上車子、控制它前進，就是「駕」。', sentence: '爸爸駕駛汽車帶我們去旅行。', build: { layout: 'tb', show: ['加', '？'], answer: '馬', options: ['馬', '木', '口', '土'], clue: '想一想：古時候拉車的是什麼動物？下面放這個字。' } },
      { id: 'h-屑', combo: { type: '形聲字', pict: '上面是「尸」，下面的「肖」念起來有點像這個字。碎碎小小的東西，就是這個字。' }, char: '屑', zhuyin: 'ㄒㄧㄝˋ', radical: '尸', strokes: 10, words: ['火屑', '紙屑'], say: '屑，紙屑的屑', cloze: '紙＿', img: 'sparks.png', options: ['屑', '消', '削', '宵'], clue: '這個字的上面是「尸」，下面是「肖」。', explain: '答案是「屑」；「消」的左邊是三點水，「削」的右邊是立刀旁，「宵」的上面是寶蓋頭。', parts: ['尸', '肖'], story: '上面是「尸」，下面的「肖」有細小的意思。碎碎小小的東西，就是「屑」。', sentence: '請把地上的紙屑撿起來。' },
      { id: 'h-瀑', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['暴', 's', '']] }, char: '瀑', zhuyin: 'ㄆㄨˋ', radical: '水', strokes: 18, words: ['瀑布', '飛瀑'], say: '瀑，飛瀑的瀑', cloze: '飛＿', img: 'waterfall.png', options: ['瀑', '暴', '爆', '曝'], clue: '這個字的左邊是三點水，右邊是「暴」。', explain: '答案是「瀑」；「暴」的左邊沒有東西，「爆」的左邊是火字旁，「曝」的左邊是日字旁。', parts: ['氵', '暴'], story: '左邊是水，右邊的「暴」念起來有點像這個字。很猛的水從高處落下，就是「瀑布」。', sentence: '山谷裡的飛瀑嘩啦嘩啦的流下來。', build: { layout: 'lr', show: ['？', '暴'], answer: '氵', options: ['氵', '火', '日', '扌'], clue: '想一想：從高處落下的水，左邊放什麼部首？' } },
      { id: 'h-瀉', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['寫', 's', '']] }, char: '瀉', zhuyin: 'ㄒㄧㄝˋ', radical: '水', strokes: 18, words: ['流瀉', '腹瀉'], say: '瀉，腹瀉的瀉', cloze: '腹＿', img: 'pour-down.png', options: ['瀉', '寫', '洩', '卸'], clue: '這個字的左邊是三點水，右邊是「寫」。', explain: '答案是「瀉」；「寫」的左邊沒有三點水，「洩」的右邊是「曳」，「卸」的右邊是「卩」。', parts: ['氵', '寫'], story: '左邊是水，右邊的「寫」念起來像這個字。水很快的往下流，就是「瀉」；肚子不舒服一直拉肚子叫「腹瀉」。', sentence: '吃了不新鮮的食物，弟弟腹瀉了。', build: { layout: 'lr', show: ['？', '寫'], answer: '氵', options: ['氵', '亻', '扌', '口'], clue: '想一想：水很快往下流，左邊放什麼部首？' } },
      { id: 'h-燃', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['然', 's', '']] }, char: '燃', zhuyin: 'ㄖㄢˊ', radical: '火', strokes: 16, words: ['點燃', '燃燒'], say: '燃，燃燒的燃', cloze: '＿燒', img: 'light-fire.png', options: ['燃', '然', '撚', '燈'], clue: '這個字的左邊是火字旁，右邊是「然」。', explain: '答案是「燃」；「然」的左邊沒有火字旁，「撚」的左邊是提手旁，「燈」的右邊是「登」。', parts: ['火', '然'], story: '左邊是火，右邊的「然」念起來像這個字，本來就是燒的意思。再加一個火字旁，更清楚是「燃燒」。', sentence: '木柴在火爐裡燃燒。', build: { layout: 'lr', show: ['？', '然'], answer: '火', options: ['火', '扌', '氵', '木'], clue: '想一想：燒起來，左邊放什麼部首？' } },
      { id: 'h-焰', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['臽', 's', '']] }, char: '焰', zhuyin: 'ㄧㄢˋ', radical: '火', strokes: 12, words: ['火焰', '焰火'], say: '焰，焰火的焰', cloze: '＿火', img: 'flame.png', options: ['焰', '陷', '餡', '炎'], clue: '這個字的左邊是火字旁，右邊是「臽」。', explain: '答案是「焰」；「陷」的左邊是耳朵旁，「餡」的左邊是食字旁，「炎」是兩個火上下疊。', parts: ['火', '臽'], story: '左邊是火，右邊的「臽」念起來有點像這個字。燒起來往上竄的光，就是「火焰」；煙火也叫「焰火」。', sentence: '新年晚上，天空放起美麗的焰火。', build: { layout: 'lr', show: ['？', '臽'], answer: '火', options: ['火', '阝', '食', '氵'], clue: '想一想：燒起來往上竄的光，左邊放什麼部首？' } },
      { id: 'h-俯', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['府', 's', '']] }, char: '俯', zhuyin: 'ㄈㄨˇ', radical: '人', strokes: 10, words: ['俯衝', '俯視'], say: '俯，俯視的俯', cloze: '＿視', img: 'dive.png', options: ['俯', '府', '腐', '附'], clue: '這個字的左邊是人字旁，右邊是「府」。', explain: '答案是「俯」；「府」的左邊沒有東西，「腐」的下面是「肉」，「附」的左邊是耳朵旁。', parts: ['亻', '府'], story: '左邊是人，右邊的「府」念起來像這個字。人把頭低下來往下看，就是「俯視」。', sentence: '站在高樓上俯視，汽車變得好小。', build: { layout: 'lr', show: ['？', '府'], answer: '亻', options: ['亻', '阝', '肉', '扌'], clue: '想一想：人低頭往下看，左邊放什麼部首？' } },
      { id: 'h-啄', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['豖', 's', '']] }, char: '啄', zhuyin: 'ㄓㄨㄛˊ', radical: '口', strokes: 11, words: ['啄食', '啄木鳥'], say: '啄，啄木鳥的啄', cloze: '＿木鳥', img: 'peck.png', options: ['啄', '琢', '逐', '豚'], clue: '這個字的左邊是口字旁，右邊是「豖」。', explain: '答案是「啄」；「琢」的左邊是玉字旁，「逐」的外面是辵字旁，「豚」的左邊是月字旁。', parts: ['口', '豖'], story: '左邊是口，右邊的「豖」念起來有點像這個字。鳥用尖尖的嘴敲東西、吃東西，就是「啄」。', sentence: '啄木鳥叩叩叩的敲著樹幹。', build: { layout: 'lr', show: ['？', '豖'], answer: '口', options: ['口', '王', '辶', '月'], clue: '想一想：鳥用嘴巴敲東西，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-貪婪', cloze: true, clozeOptions: ['貪婪', '知足', '慷慨', '大方'], word: '貪婪', meaning: '想要的很多，永遠不滿足。', example: '那個＿＿的國王，想把全世界的金子都變成自己的。', img: 'greedy.png', options: ['貪婪', '瀑布', '俯衝', '規定'] },
      { id: 'v-嚎叫', cloze: true, clozeOptions: ['嚎叫', '微笑', '眨眼', '睡覺'], word: '嚎叫', meaning: '野獸拉長聲音大聲的吼。', example: '半夜，山裡傳來野狼的＿＿聲。', img: 'howl.png', options: ['嚎叫', '點燃', '心疼', '火屑'] },
      { id: 'v-狼群', cloze: true, clozeOptions: ['狼群', '羊毛', '花朵', '蝴蝶'], word: '狼群', meaning: '許多隻像狗的野獸聚在一起。', example: '雪地上，＿＿正在追趕一隻鹿。', img: 'wolf-pack.png', options: ['狼群', '駕著', '靈魂', '吞噬'] },
      { id: 'v-發抖', cloze: true, clozeOptions: ['發抖', '流汗', '大笑', '唱歌'], word: '發抖', meaning: '身體不停的顫動。', example: '天氣好冷，弟弟冷得全身＿＿。', img: 'shiver.png', options: ['發抖', '流瀉', '大發雷霆', '違反'] },
      { id: 'v-心疼', cloze: true, clozeOptions: ['心疼', '高興', '得意', '無聊'], word: '心疼', meaning: '看到別人受苦，覺得很捨不得、很難過。', example: '看到小貓受傷，我好＿＿。', img: 'heartache.png', options: ['心疼', '火焰', '貪婪', '度日如年'] },
      { id: 'v-靈魂', cloze: true, clozeOptions: ['靈魂', '鞋子', '帽子', '雨傘'], word: '靈魂', meaning: '讓人有思想、有感情的看不見的力量。', example: '音樂是這部電影的＿＿。', img: 'soul.png', options: ['靈魂', '啄食', '嚎叫', '心神不寧'] },
      { id: 'v-規定', cloze: true, clozeOptions: ['規定', '玩具', '點心', '故事'], word: '規定', meaning: '大家都要遵守的要求。', example: '學校＿＿上課不能吃東西。', img: 'rule.png', options: ['規定', '火屑', '狼群', '點燃'] },
      { id: 'v-違反', cloze: true, clozeOptions: ['違反', '遵守', '聽從', '照做'], word: '違反', meaning: '不遵守，做了不該做的事。', example: '闖紅燈是＿＿交通規則的行為。', img: 'break-rule.png', options: ['違反', '瀑布', '發抖', '吞噬'] },
      { id: 'v-度日如年', cloze: true, clozeOptions: ['度日如年', '一眨眼', '時光飛逝', '快快樂樂'], word: '度日如年', meaning: '等待的時間好難熬，覺得非常漫長。', example: '住院的那幾天，他覺得＿＿＿＿。', img: 'long-wait.png', options: ['度日如年', '俯衝', '心疼', '駕著'] },
      { id: 'v-心神不寧', cloze: true, clozeOptions: ['心神不寧', '心平氣和', '輕鬆自在', '開開心心'], word: '心神不寧', meaning: '七上八下，非常緊張擔憂。', example: '考試成績還沒公布，她一整天＿＿＿＿。', img: 'uneasy.png', options: ['心神不寧', '規定', '火焰', '貪婪'] },
      { id: 'v-駕著', cloze: true, clozeOptions: ['駕著', '吃著', '睡著', '哭著'], word: '駕著', meaning: '操控車子或馬車前進。', example: '王子＿＿馬車，來到城堡前。', img: 'driving.png', options: ['駕著', '嚎叫', '大發雷霆', '靈魂'] },
      { id: 'v-火屑', cloze: true, clozeOptions: ['火屑', '雪花', '雨滴', '露珠'], word: '火屑', meaning: '燃燒時飛散的小碎片。', example: '營火燒得劈啪響，＿＿飛上了天空。', img: 'sparks.png', options: ['火屑', '違反', '啄食', '心神不寧'] },
      { id: 'v-瀑布', cloze: true, clozeOptions: ['瀑布', '沙漠', '草原', '馬路'], word: '瀑布', meaning: '從山上直直落下的水流。', example: '山谷裡的＿＿發出轟隆隆的聲音。', img: 'waterfall.png', options: ['瀑布', '狼群', '度日如年', '流瀉'] },
      { id: 'v-流瀉', cloze: true, clozeOptions: ['流瀉', '停止', '凝固', '結冰'], word: '流瀉', meaning: '水或光很快的往下傾倒。', example: '月光從窗口＿＿進來，照亮了房間。', img: 'pour-down.png', options: ['流瀉', '心疼', '駕著', '俯衝'] },
      { id: 'v-點燃', cloze: true, clozeOptions: ['點燃', '熄滅', '吹熄', '澆熄'], word: '點燃', meaning: '把東西燒起來。', example: '爸爸＿＿了生日蛋糕上的蠟燭。', img: 'light-fire.png', options: ['點燃', '貪婪', '靈魂', '發抖'] },
      { id: 'v-吞噬', cloze: true, clozeOptions: ['吞噬', '吐出', '放走', '保護'], word: '吞噬', meaning: '一口一口吃掉、整個消滅。', example: '森林大火＿＿了好幾棟房子。', img: 'devour.png', options: ['吞噬', '規定', '瀑布', '嚎叫'] },
      { id: 'v-火焰', cloze: true, clozeOptions: ['火焰', '冰塊', '泥巴', '石頭'], word: '火焰', meaning: '燃燒時發出的光和熱。', example: '營火的＿＿跳來跳去，照亮大家的臉。', img: 'flame.png', options: ['火焰', '心神不寧', '違反', '狼群'] },
      { id: 'v-大發雷霆', cloze: true, clozeOptions: ['大發雷霆', '笑容滿面', '心平氣和', '輕聲細語'], word: '大發雷霆', meaning: '非常生氣，氣得暴跳起來。', example: '看到房間被弄得亂七八糟，媽媽＿＿＿＿。', img: 'furious.png', options: ['大發雷霆', '火屑', '點燃', '心疼'] },
      { id: 'v-俯衝', cloze: true, clozeOptions: ['俯衝', '爬行', '後退', '轉圈'], word: '俯衝', meaning: '從高處快速往下飛。', example: '老鷹從天空＿＿下來，抓起一條魚。', img: 'dive.png', options: ['俯衝', '吞噬', '度日如年', '駕著'] },
      { id: 'v-啄食', cloze: true, clozeOptions: ['啄食', '游泳', '奔跑', '吼叫'], word: '啄食', meaning: '鳥用嘴巴一口一口的吃。', example: '一群麻雀在地上＿＿米粒。', img: 'peck.png', options: ['啄食', '火焰', '流瀉', '貪婪'] }
    ],
    charwords: [
      { id: 'cw-嚎', char: '嚎', img: 'cw-hurt-dog.png', charMeaning: '大聲叫。', word: '哀嚎', meaning: '因為痛苦而大聲叫。', example: '受傷的小狗痛得＿＿。', options: ['哀嚎', '合群', '抖動', '疼痛'] },
      { id: 'cw-群', char: '群', img: 'cw-friends.png', charMeaning: '很多聚在一起。', word: '合群', meaning: '能和大家相處得很好。', example: '他很＿＿，和每個同學都是好朋友。', options: ['合群', '魂魄', '規則', '違規'] },
      { id: 'cw-抖', char: '抖', img: 'cw-wet-dog.png', charMeaning: '甩動、搖動。', word: '抖動', meaning: '一直快速的搖動。', example: '小狗＿＿身體，把水甩乾。', options: ['抖動', '駕駛', '紙屑', '飛瀑'] },
      { id: 'cw-疼', char: '疼', img: 'cw-knee-hurt.png', charMeaning: '痛。', word: '疼痛', meaning: '身體受傷或生病時痛痛的感覺。', example: '膝蓋擦傷了，覺得好＿＿。', options: ['疼痛', '腹瀉', '燃燒', '焰火'] },
      { id: 'cw-魂', char: '魂', img: 'cw-ghost-story.png', charMeaning: '看不見的精神。', word: '魂魄', meaning: '古人認為人身上看不見的精神。', example: '故事裡說，人的＿＿是看不見的。', options: ['魂魄', '俯視', '啄木鳥', '哀嚎'] },
      { id: 'cw-規', char: '規', img: 'cw-game-rules.png', charMeaning: '要遵守的事。', word: '規則', meaning: '大家一起要遵守的辦法。', example: '玩遊戲要遵守＿＿。', options: ['規則', '合群', '抖動', '紙屑'] },
      { id: 'cw-違', char: '違', img: 'cw-red-light.png', charMeaning: '不遵守。', word: '違規', meaning: '不遵守規定。', example: '騎車闖紅燈是＿＿的行為。', options: ['違規', '疼痛', '飛瀑', '燃燒'] },
      { id: 'cw-駕', char: '駕', img: 'cw-dad-drive.png', charMeaning: '控制車子。', word: '駕駛', meaning: '開車或開船、開飛機。', example: '爸爸＿＿汽車帶我們去旅行。', options: ['駕駛', '魂魄', '腹瀉', '焰火'] },
      { id: 'cw-屑', char: '屑', img: 'cw-paper-bits.png', charMeaning: '碎小的東西。', word: '紙屑', meaning: '碎碎小小的紙片。', example: '請把地上的＿＿撿起來。', options: ['紙屑', '規則', '俯視', '哀嚎'] },
      { id: 'cw-瀑', char: '瀑', img: 'cw-valley-falls.png', charMeaning: '從高處落下的水。', word: '飛瀑', meaning: '從高處飛快落下的瀑布。', example: '山谷裡的＿＿嘩啦嘩啦流下來。', options: ['飛瀑', '違規', '合群', '啄木鳥'] },
      { id: 'cw-瀉', char: '瀉', img: 'cw-tummy-ache.png', charMeaning: '很快往下流。', word: '腹瀉', meaning: '肚子不舒服，一直拉肚子。', example: '吃了壞掉的食物，弟弟＿＿了。', options: ['腹瀉', '駕駛', '抖動', '魂魄'] },
      { id: 'cw-燃', char: '燃', img: 'cw-fireplace.png', charMeaning: '燒。', word: '燃燒', meaning: '東西著火燒起來。', example: '木柴在火爐裡＿＿。', options: ['燃燒', '紙屑', '疼痛', '規則'] },
      { id: 'cw-焰', char: '焰', img: 'cw-fireworks.png', charMeaning: '火光。', word: '焰火', meaning: '在天空放出各種顏色的煙火。', example: '新年晚上，天空放起美麗的＿＿。', options: ['焰火', '飛瀑', '違規', '哀嚎'] },
      { id: 'cw-俯', char: '俯', img: 'cw-tall-building.png', charMeaning: '低頭向下。', word: '俯視', meaning: '從高處往下看。', example: '站在高樓上＿＿，汽車變得好小。', options: ['俯視', '腹瀉', '合群', '燃燒'] },
      { id: 'cw-啄', char: '啄', img: 'cw-woodpecker.png', charMeaning: '鳥用嘴敲。', word: '啄木鳥', meaning: '用尖嘴敲樹幹找蟲吃的鳥。', example: '＿＿＿叩叩叩的敲著樹幹。', options: ['啄木鳥', '焰火', '駕駛', '抖動'] }
    ],
    idioms: [
      { id: 'i-鶴立雞群', situationImg: 'id-tall-boy.png',
        anim: {
          fix: { at: { a: [26, 64], b: [74, 64], c: [50, 58] } },
          bg: 'school', a: { a: ['🧒', 25, 64, 11], b: ['👧', 45, 64, 11], c: ['🧑', 65, 58, 17] },
          s: [['小朋友排隊拍團體照。', [['in', 'a'], ['in', 'b']]],
            ['新來的哥哥站在中間。', [['in', 'c']]],
            ['他又高又挺，一眼就看到他。', [['grow', 'c'], ['bob', 'c']]]] },
        idiom: '鶴立雞群', char: '群', meaning: '像鶴站在雞的中間，比喻一個人特別出色，和別人很不一樣。', example: '她的歌聲在合唱團裡鶴立雞群，一聽就認得出來。', situation: '小朋友拍團體照，新來的哥哥又高又挺，一眼就看到他。',
        fill: { options: ['他的畫在全班作品裡＿＿＿＿，大家都說畫得最好。', '大家的成績都差不多，沒有誰特別突出，看不出＿＿＿＿。'], clue: '提示：哪一句是說特別出色？', explain: '第一句用得對：他的畫最好。第二句大家都差不多，正好相反。' } },
      { id: 'i-不屑一顧', situationImg: 'id-proud-cat.png',
        anim: { bg: 'home', a: { cat: ['🐱', 35, 62, 15], toy: ['🧸', 65, 66, 12], kid: ['🧒', 80, 58, 13] },
          s: [['弟弟拿新玩具給小貓玩。', [['in', 'kid'], ['pop', 'toy']]],
            ['小貓看了一眼。', [['in', 'cat']]],
            ['就把頭轉開，理都不理。', [['spin', 'cat'], ['shake', 'kid']]]] },
        idiom: '不屑一顧', char: '屑', meaning: '覺得不值得看一眼，形容非常看不起。', example: '他對別人的建議不屑一顧，結果犯了大錯。', situation: '弟弟拿新玩具給小貓，小貓看了一眼就把頭轉開，理都不理。',
        fill: { options: ['那個驕傲的人對小朋友的問題＿＿＿＿。', '她很認真聽每個人說話，對誰都不會＿＿＿＿。'], clue: '提示：哪一句是說看不起、不理睬？', explain: '第一句用得對：驕傲的人看不起小朋友的問題。第二句她認真聽，正好相反。' } },
      { id: 'i-駕輕就熟', situationImg: 'id-easy-cook.png',
        anim: { bg: 'home', a: { mom: ['👩‍🍳', 35, 60, 15], pan: ['🍳', 60, 62, 12], star: ['✨', 60, 40, 10] },
          s: [['媽媽每天都在廚房做飯。', [['in', 'mom']]],
            ['煎蛋、炒菜，一下子就好了。', [['pop', 'pan'], ['shake', 'pan']]],
            ['因為做了好多年，非常熟練。', [['pop', 'star'], ['bob', 'mom']]]] },
        idiom: '駕輕就熟', char: '駕', meaning: '駕著輕便的車走熟悉的路，比喻做熟悉的事非常順手。', example: '爺爺修腳踏車已經四十年，做起來駕輕就熟。', situation: '媽媽做了好多年的飯，煎蛋炒菜一下子就好了，非常熟練。',
        fill: { options: ['老師教了二十年書，上起課來＿＿＿＿。', '他第一次學煮飯，手忙腳亂，一點也不＿＿＿＿。'], clue: '提示：哪一句是說做起來很順手？', explain: '第一句用得對：老師很有經驗。第二句他第一次學，正好相反。' } },
      { id: 'i-一瀉千里', situationImg: 'id-rushing-river.png',
        anim: { bg: 'park', a: { mt: ['⛰️', 20, 40, 16], water: ['💧', 30, 45, 11], boat: ['🛶', 80, 66, 12] },
          s: [['大雨過後，山上的河水暴漲。', [['in', 'mt'], ['pop', 'water']]],
            ['河水從高處衝下來。', [['mv', 'water', 60, 66], ['mv', 'water', 90, 70]]],
            ['一下子就流到好遠的地方。', [['in', 'boat'], ['shake', 'boat']]]] },
        idiom: '一瀉千里', char: '瀉', meaning: '江河的水奔流直下，一下子就流到很遠的地方，形容速度很快、氣勢很大。', example: '大雨過後，河水一瀉千里，非常壯觀。', situation: '大雨過後，河水從山上衝下來，一下子就流到好遠的地方。',
        fill: { options: ['颱風過後，溪水＿＿＿＿，好有氣勢。', '小水溝裡的水慢慢的流，一點也不像＿＿＿＿。'], clue: '提示：哪一句是說水流又快又有氣勢？', explain: '第一句用得對：溪水又快又猛。第二句水慢慢流，正好相反。' } },
      { id: 'i-燃眉之急', situationImg: 'id-urgent-help.png',
        anim: {
          fix: { a: { k: ['👧', 84, 60, 14] }, s: { 2: [['in', 'k'], ['pop', 'pen'], ['mv', 'pen', [45, 55, 1200]]] } },
          bg: 'school', a: { kid: ['🧒', 35, 60, 14], pen: ['✏️', 65, 55, 11], q: ['❗', 35, 38, 11] },
          s: [['考試快開始了，弟弟的鉛筆斷了。', [['in', 'kid'], ['pop', 'q'], ['shake', 'kid']]],
            ['同學馬上借他一支筆。', [['pop', 'pen'], ['mv', 'pen', 45, 55]]],
            ['弟弟鬆了一口氣。', [['bob', 'kid']]]] },
        idiom: '燃眉之急', char: '燃', meaning: '火燒到眉毛那麼急，比喻非常緊急的事。', example: '同學借我雨傘，解決了我的燃眉之急。', situation: '考試快開始了，弟弟的鉛筆斷了，同學馬上借他一支筆。',
        fill: { options: ['鄰居送來一桶水，解了我們家停水的＿＿＿＿。', '這件事一點也不急，下個月再做也可以，不算＿＿＿＿。'], clue: '提示：哪一句是說非常緊急？', explain: '第一句用得對：停水很急，鄰居幫了大忙。第二句一點也不急，用錯了。' } },
      { id: 'i-魂飛魄散', situationImg: 'id-scared-kid.png',
        anim: {
          fix: { s: { 3: [['jump', 'kid'], ['mv', 'kid', [-14, 60, 1200]]] } },
          bg: 'night', a: { kid: ['🧒', 35, 60, 14], ghost: ['👻', 70, 45, 14], q: ['❗', 35, 38, 11] },
          s: [['晚上，弟弟一個人走在走廊。', [['in', 'kid'], ['mv', 'kid', 45, 60]]],
            ['突然有個白影飄出來。', [['pop', 'ghost'], ['wig', 'ghost']]],
            ['弟弟嚇得大叫，拔腿就跑。', [['pop', 'q'], ['jump', 'kid'], ['out', 'kid']]]] },
        idiom: '魂飛魄散', char: '魂', meaning: '形容受到驚嚇，害怕到了極點。', example: '突然一聲巨響，把大家嚇得魂飛魄散。', situation: '晚上弟弟走在走廊，突然有個白影飄出來，他嚇得大叫拔腿就跑。',
        fill: { options: ['看到一條大蛇，他嚇得＿＿＿＿。', '她膽子很大，看恐怖片也笑嘻嘻，一點也不會＿＿＿＿。'], clue: '提示：哪一句是說嚇得非常害怕？', explain: '第一句用得對：看到大蛇非常害怕。第二句她膽子大，正好相反。' } }
    ],
    fix: [
      { id: 'fx-嚎', char: '嚎', wrong: '豪', sentence: '弟弟摔了一跤，嚎啕大哭。', options: ['嚎', '豪', '毫'], clue: '這裡是說大聲哭，想一想，哪一個字的左邊是口字旁？', explain: '要改成「嚎」。大聲哭是「嚎啕大哭」；「豪」是豪華的豪。' },
      { id: 'fx-群', char: '群', wrong: '裙', sentence: '一群小鴨跟在媽媽後面。', options: ['群', '裙', '郡'], clue: '這裡是說很多聚在一起，想一想，哪一個字的右邊是「羊」？', explain: '要改成「群」。很多聚在一起是「群」；「裙」是裙子的裙。' },
      { id: 'fx-抖', char: '抖', wrong: '斗', sentence: '她把外套上的灰塵抖掉。', options: ['抖', '斗', '料'], clue: '這裡是說用手甩動，想一想，哪一個字的左邊是提手旁？', explain: '要改成「抖」。用手甩動是「抖」；「斗」是北斗七星的斗。' },
      { id: 'fx-疼', char: '疼', wrong: '冬', sentence: '奶奶最疼愛小孫子了。', options: ['疼', '冬', '終'], clue: '這裡是說非常喜愛，想一想，哪一個字的外面是病字旁？', explain: '要改成「疼」。非常喜愛是「疼愛」；「冬」是冬天的冬。' },
      { id: 'fx-魂', char: '魂', wrong: '鬼', sentence: '他看電影看得失魂落魄。', options: ['魂', '鬼', '塊'], clue: '這裡是說精神不見了，想一想，哪一個字的左邊是「云」？', explain: '要改成「魂」。精神恍惚是「失魂落魄」；「鬼」是魔鬼的鬼。' },
      { id: 'fx-規', char: '規', wrong: '現', sentence: '畫圓要用圓規。', options: ['規', '現', '視'], clue: '這裡是說畫圓的工具，想一想，哪一個字的左邊是「夫」？', explain: '要改成「規」。畫圓的工具是「圓規」；「現」是現在的現。' },
      { id: 'fx-違', char: '違', wrong: '圍', sentence: '我們不可以違背承諾。', options: ['違', '圍', '偉'], clue: '這裡是說不遵守，想一想，哪一個字的外面是辵字旁？', explain: '要改成「違」。不遵守是「違背」；「圍」是包圍的圍。' },
      { id: 'fx-駕', char: '駕', wrong: '架', sentence: '他考到了汽車駕照。', options: ['駕', '架', '加'], clue: '這裡是說開車的執照，想一想，哪一個字的下面是「馬」？', explain: '要改成「駕」。開車的執照是「駕照」；「架」是書架的架。' },
      { id: 'fx-屑', char: '屑', wrong: '消', sentence: '吃餅乾時，碎屑掉了一地。', options: ['屑', '消', '削'], clue: '這裡是說碎小的東西，想一想，哪一個字的上面是「尸」？', explain: '要改成「屑」。碎小的東西是「碎屑」；「消」是消失的消。' },
      { id: 'fx-瀑', char: '瀑', wrong: '暴', sentence: '我們去山上看瀑布。', options: ['瀑', '暴', '爆'], clue: '這裡是說從高處落下的水，想一想，哪一個字的左邊是三點水？', explain: '要改成「瀑」。從高處落下的水是「瀑布」；「暴」是暴風雨的暴。' },
      { id: 'fx-瀉', char: '瀉', wrong: '寫', sentence: '河水一路傾瀉到山下。', options: ['瀉', '寫', '洩'], clue: '這裡是說水很快往下流，想一想，哪一個字的左邊是三點水？', explain: '要改成「瀉」。水很快往下流是「傾瀉」；「寫」是寫字的寫。' },
      { id: 'fx-燃', char: '燃', wrong: '然', sentence: '加油站裡不可以有燃燒的火。', options: ['燃', '然', '燈'], clue: '這裡是說著火燒起來，想一想，哪一個字的左邊是火字旁？', explain: '要改成「燃」。著火燒起來是「燃燒」；「然」是當然的然。' },
      { id: 'fx-焰', char: '焰', wrong: '陷', sentence: '蠟燭的火焰輕輕搖晃。', options: ['焰', '陷', '餡'], clue: '這裡是說燒起來的火光，想一想，哪一個字的左邊是火字旁？', explain: '要改成「焰」。燒起來的火光是「火焰」；「陷」是陷阱的陷。' },
      { id: 'fx-俯', char: '俯', wrong: '府', sentence: '他俯下身子撿起鉛筆。', options: ['俯', '府', '附'], clue: '這裡是說身體往下彎，想一想，哪一個字的左邊是人字旁？', explain: '要改成「俯」。身體往下彎是「俯」；「府」是政府的府。' },
      { id: 'fx-啄', char: '啄', wrong: '琢', sentence: '小雞在地上啄米。', options: ['啄', '琢', '逐'], clue: '這裡是說鳥用嘴吃東西，想一想，哪一個字的左邊是口字旁？', explain: '要改成「啄」。鳥用嘴吃東西是「啄」；「琢」是雕琢的琢。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿動」是一直快速的搖動。', sentence: '樹葉在風中＿動。', frame: '＿動', options: ['抖', '斗'], answer: '抖', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「抖」；「斗」是北斗的斗，左邊沒有提手旁。' },
      { id: 's2', meaning: '「北＿七星」是天上排成杓子形狀的七顆星。', sentence: '晚上可以看到北＿七星。', frame: '北＿七星', options: ['斗', '抖'], answer: '斗', clue: '提示：這個字的左邊沒有提手旁。', explain: '答案是「斗」；「抖」是發抖的抖，左邊是提手旁。' },
      { id: 's3', meaning: '「＿布」是從山上直直落下的水流。', sentence: '這座＿布好壯觀。', frame: '＿布', options: ['瀑', '暴'], answer: '瀑', clue: '提示：這個字的左邊是三點水。', explain: '答案是「瀑」；「暴」是暴雨的暴，左邊沒有三點水。' },
      { id: 's4', meaning: '「＿雨」是又大又急的雨。', sentence: '午後下了一場＿雨。', frame: '＿雨', options: ['暴', '瀑'], answer: '暴', clue: '提示：這個字的左邊沒有三點水。', explain: '答案是「暴」；「瀑」是瀑布的瀑，左邊是三點水。' },
      { id: 's5', meaning: '「＿燒」是東西著火燒起來。', sentence: '木柴在火爐裡＿燒。', frame: '＿燒', options: ['燃', '然'], answer: '燃', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燃」；「然」是當然的然，左邊沒有火字旁。' },
      { id: 's6', meaning: '「當＿」是一定這樣、不用懷疑。', sentence: '你幫我，我當＿要謝謝你。', frame: '當＿', options: ['然', '燃'], answer: '然', clue: '提示：這個字的左邊沒有火字旁。', explain: '答案是「然」；「燃」是燃燒的燃，左邊是火字旁。' },
      { id: 's7', meaning: '「＿駛」是開車或開船。', sentence: '司機小心的＿駛公車。', frame: '＿駛', options: ['駕', '架'], answer: '駕', clue: '提示：這個字的下面是「馬」。', explain: '答案是「駕」；「架」是書架的架，下面是木。' },
      { id: 's8', meaning: '「書＿」是用來放書的櫃子。', sentence: '我把故事書放回書＿。', frame: '書＿', options: ['架', '駕'], answer: '架', clue: '提示：這個字的下面是「木」。', explain: '答案是「架」；「駕」是駕駛的駕，下面是馬。' },
      { id: 's9', meaning: '「＿視」是從高處往下看。', sentence: '從山頂＿視，房子好小。', frame: '＿視', options: ['俯', '府'], answer: '俯', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「俯」；「府」是政府的府，左邊沒有人字旁。' },
      { id: 's10', meaning: '「政＿」是管理國家大小事的機關。', sentence: '政＿修好了村裡的馬路。', frame: '政＿', options: ['府', '俯'], answer: '府', clue: '提示：這個字的左邊沒有人字旁。', explain: '答案是「府」；「俯」是俯視的俯，左邊是人字旁。' },
      { id: 's11', meaning: '「羊＿」是很多隻羊聚在一起。', sentence: '山坡上有一大片羊＿。', frame: '羊＿', options: ['群', '裙'], answer: '群', clue: '提示：這個字的右邊是「羊」。', explain: '答案是「群」；「裙」是裙子的裙，左邊是衣字旁。' },
      { id: 's12', meaning: '「＿子」是女生下半身穿的、像筒子的衣服。', sentence: '姐姐穿了一件花＿子。', frame: '＿子', options: ['裙', '群'], answer: '裙', clue: '提示：這個字的左邊是衣字旁。', explain: '答案是「裙」；「群」是羊群的群，右邊是羊。' }
    ],
    listen: [
      { id: 'l1', text: '想要的很多，永遠不滿足。', answer: 0, options: [{ text: '貪婪', img: 'greedy.png' }, { text: '心疼', img: 'heartache.png' }, { text: '違反', img: 'break-rule.png' }, { text: '規定', img: 'rule.png' }] },
      { id: 'l2', text: '身體不停的顫動。', answer: 0, options: [{ text: '發抖', img: 'shiver.png' }, { text: '俯衝', img: 'dive.png' }, { text: '啄食', img: 'peck.png' }, { text: '嚎叫', img: 'howl.png' }] },
      { id: 'l3', text: '大家都要遵守的要求。', answer: 0, options: [{ text: '規定', img: 'rule.png' }, { text: '靈魂', img: 'soul.png' }, { text: '火屑', img: 'sparks.png' }, { text: '狼群', img: 'wolf-pack.png' }] },
      { id: 'l4', text: '等待的時間好難熬，覺得非常漫長。', answer: 0, options: [{ text: '度日如年', img: 'long-wait.png' }, { text: '心神不寧', img: 'uneasy.png' }, { text: '大發雷霆', img: 'furious.png' }, { text: '流瀉', img: 'pour-down.png' }] },
      { id: 'l5', text: '從山上直直落下的水流。', answer: 0, options: [{ text: '瀑布', img: 'waterfall.png' }, { text: '火焰', img: 'flame.png' }, { text: '點燃', img: 'light-fire.png' }, { text: '駕著', img: 'driving.png' }] },
      { id: 'l6', text: '一口一口吃掉、整個消滅。', answer: 0, options: [{ text: '吞噬', img: 'devour.png' }, { text: '啄食', img: 'peck.png' }, { text: '貪婪', img: 'greedy.png' }, { text: '發抖', img: 'shiver.png' }] },
      { id: 'l7', text: '非常生氣，氣得暴跳起來。', answer: 0, options: [{ text: '大發雷霆', img: 'furious.png' }, { text: '心神不寧', img: 'uneasy.png' }, { text: '心疼', img: 'heartache.png' }, { text: '嚎叫', img: 'howl.png' }] },
      { id: 'l8', text: '從高處快速往下飛。', answer: 0, options: [{ text: '俯衝', img: 'dive.png' }, { text: '流瀉', img: 'pour-down.png' }, { text: '駕著', img: 'driving.png' }, { text: '瀑布', img: 'waterfall.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '感覺', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的感覺，說說看。',
      /* 短語一：ＡＢＢ感覺詞＋的＋東西（課文寫火帶來溫暖、果實脆脆香香） */
      intro: { example: '暖呼呼的火堆', img: 'ph-warm-fire.png',
        parts: [{ text: '暖呼呼', role: '感覺' }, { text: '的' }, { text: '火堆', role: '東西' }],
        explain: '用「ＡＢＢ」寫出摸到、聞到、看到的感覺，加上「的」放在東西前面，讀起來更生動。' },
      pick: [
        { id: 'ph1', img: 'ph-warm-fire.png', before: '', join: '的', noun: '火堆', ask: '怎麼樣的火堆', look: '再看看圖片，大家圍著火堆，覺得好溫暖。', options: ['暖呼呼', '冷冰冰', '亮晶晶', '甜滋滋'], clue: '提示：靠近火會覺得怎麼樣？', explain: '答案是「暖呼呼」，是「暖呼呼的火堆」。' },
        { id: 'ph2', img: 'ph-roast-corn.png', before: '', join: '的', noun: '烤玉米', ask: '怎麼樣的烤玉米', look: '再看看圖片，烤玉米冒著煙，聞起來好香。', options: ['香噴噴', '冷冰冰', '軟綿綿', '亮晶晶'], clue: '提示：聞起來的味道。', explain: '答案是「香噴噴」，是「香噴噴的烤玉米」。' },
        { id: 'ph3', img: 'ph-shiny-stars.png', before: '', join: '的', noun: '星星', ask: '怎麼樣的星星', look: '再看看圖片，夜空中的星星閃閃發光。', options: ['亮晶晶', '香噴噴', '暖呼呼', '軟綿綿'], clue: '提示：看起來閃閃的。', explain: '答案是「亮晶晶」，是「亮晶晶的星星」。' },
        { id: 'ph4', img: 'ph-ice-cube.png', before: '', join: '的', noun: '冰塊', ask: '怎麼樣的冰塊', look: '再看看圖片，摸到冰塊，手都凍僵了。', options: ['冷冰冰', '暖呼呼', '香噴噴', '甜滋滋'], clue: '提示：摸起來的感覺。', explain: '答案是「冷冰冰」，是「冷冰冰的冰塊」。' },
        { id: 'ph5', img: 'ph-soft-quilt.png', before: '', join: '的', noun: '棉被', ask: '怎麼樣的棉被', look: '再看看圖片，棉被又厚又鬆，摸起來好舒服。', options: ['軟綿綿', '冷冰冰', '亮晶晶', '香噴噴'], clue: '提示：摸起來軟軟的。', explain: '答案是「軟綿綿」，是「軟綿綿的棉被」。' },
        { id: 'ph6', img: 'ph-candy.png', before: '', join: '的', noun: '糖果', ask: '怎麼樣的糖果', look: '再看看圖片，妹妹吃著糖果，笑得好開心。', options: ['甜滋滋', '冷冰冰', '暖呼呼', '軟綿綿'], clue: '提示：吃起來的味道。', explain: '答案是「甜滋滋」，是「甜滋滋的糖果」。' }
      ],
      say: [],
      /* 第二個短語：Ａ得＋結果（課文的「閃得我睜不開眼」、「痛得暈過去」） */
      phrase2: {
        intro: { example: '痛得暈過去', img: 'pq-faint.png',
          parts: [{ text: '痛', role: '怎麼了' }, { text: '得' }, { text: '暈過去', role: '結果' }],
          explain: '先說怎麼了，再用「得」接著說出結果，就能說清楚程度有多嚴重。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-bright.png', before: '', join: '得', noun: '睜不開眼', ask: '怎麼樣得睜不開眼', look: '再看看圖片，陽光照得他用手擋著眼睛。', options: ['亮', '冷', '餓', '笑'], clue: '提示：光太強了。', explain: '答案是「亮」，完整的短語是「亮得睜不開眼」。' },
          { id: 'p2-pq2', img: 'pq-cold.png', before: '', join: '得', noun: '直發抖', ask: '怎麼樣得直發抖', look: '再看看圖片，下雪天他縮著身體。', options: ['冷', '亮', '笑', '餓'], clue: '提示：天氣太低溫了。', explain: '答案是「冷」，完整的短語是「冷得直發抖」。' },
          { id: 'p2-pq3', img: 'pq-hungry.png', before: '', join: '得', noun: '肚子咕咕叫', ask: '怎麼樣得肚子咕咕叫', look: '再看看圖片，他摸著肚子，看著麵包流口水。', options: ['餓', '冷', '亮', '痛'], clue: '提示：很久沒吃東西。', explain: '答案是「餓」，完整的短語是「餓得肚子咕咕叫」。' },
          { id: 'p2-pq4', img: 'pq-laugh.png', before: '', join: '得', noun: '合不攏嘴', ask: '怎麼樣得合不攏嘴', look: '再看看圖片，爺爺收到禮物，嘴巴張得大大的。', options: ['笑', '餓', '冷', '痛'], clue: '提示：非常開心。', explain: '答案是「笑」，完整的短語是「笑得合不攏嘴」。' },
          { id: 'p2-pq5', img: 'pq-faint.png', before: '', join: '得', noun: '暈過去', ask: '怎麼樣得暈過去', look: '再看看圖片，他抱著受傷的腳，表情好難受。', options: ['痛', '笑', '亮', '餓'], clue: '提示：受傷了很難受。', explain: '答案是「痛」，完整的短語是「痛得暈過去」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-bright.png', parts: ['亮', '得', '睜不開眼'] },
          { id: 'pq2', img: 'pq-cold.png', parts: ['冷', '得', '直發抖'] },
          { id: 'pq3', img: 'pq-hungry.png', parts: ['餓', '得', '肚子咕咕叫'] },
          { id: 'pq4', img: 'pq-laugh.png', parts: ['笑', '得', '合不攏嘴'] },
          { id: 'pq5', img: 'pq-faint.png', parts: ['痛', '得', '暈過去'] }
        ]
      },
      words: [
        { word: '犧牲', meaning: '為了別人或重要的事，放棄自己的利益。', img: 'sacrifice.png' },
        { word: '幸福', meaning: '生活過得很好，心裡很快樂。', img: 'happiness.png' }
      ],
      choose: [
        { id: 'pw1', word: '犧牲', options: ['媽媽犧牲睡覺的時間照顧生病的我。', '我犧牲了一支冰淇淋的顏色。'], clue: '提示：想一想，「犧牲」是不是為了別人放棄自己的東西？', explain: '第一句用得對：媽媽為了照顧我，放棄睡覺時間。第二句說不通。' },
        { id: 'pw2', word: '幸福', options: ['一家人一起吃晚餐，好幸福。', '我把幸福丟進垃圾桶。'], clue: '提示：想一想，「幸福」是不是心裡很快樂？', explain: '第一句用得對：一家人在一起很快樂。幸福不能丟進垃圾桶。' }
      ],
      make: [
        { id: 'pm1', word: '犧牲', clue: '提示：想想看，誰曾經為你犧牲過什麼？', model: '爸爸犧牲假日，帶我去學游泳。' },
        { id: 'pm2', word: '幸福', clue: '提示：想想看，什麼時候你覺得很幸福？', model: '冬天和家人一起吃火鍋，我覺得很幸福。' }
      ]
    },
    pattern: [
      { key: 'wulun', id: 'wl', title: '無論……，都……', img: 'wulun.png',
        meaning: '「無論」說出各種情況，「都」說出結果都一樣、不會改變。',
        examples: ['無論颳風還是下雨，爸爸都準時去上班。'],
        match: [
          { id: 'pt-wl-m1', img: 'pt-rule-everyone.png', front: '無論是大人還是小孩，', options: ['都要遵守交通規則。', '都會變成一隻小鳥。', '都住在很深的海裡。'], clue: '提示：不管是誰，都要做什麼？', explain: '答案是「都要遵守交通規則」：說出不變的結果。' },
          { id: 'pt-wl-m2', img: 'pt-kind-grandma.png', front: '無論遇到誰，', options: ['奶奶都會笑著打招呼。', '奶奶都會飛起來。', '奶奶都變成一棵樹。'], clue: '提示：不管遇到誰，奶奶都怎麼做？', explain: '答案是「奶奶都會笑著打招呼」：說出不變的做法。' },
          { id: 'pt-wl-m3', img: 'pt-daily-read.png', front: '無論功課多忙，', options: ['姐姐都會讀一點課外書。', '姐姐都坐在月亮上看星星。', '姐姐都會變成小花貓。'], clue: '提示：不管多忙，姐姐都做什麼？', explain: '答案是「姐姐都會讀一點課外書」：說出不變的習慣。' }
        ],
        conj: [
          { id: 'pt-wl-c1', full: '無論是誰違反規定，都要接受處罰。', img: 'pt-referee.png', sentence: '＿＿是誰違反規定，＿要接受處罰。', options: ['無論……都……', '不知道是……還是……', '因為……所以……'], clue: '提示：不管是誰，結果都一樣。數數看有幾個空格。', explain: '答案是「無論……都……」：不管是誰都一樣。' },
          { id: 'pt-wl-c2', full: '無論天氣多冷，爺爺都會早起運動。', img: 'pt-cold-exercise.png', sentence: '＿＿天氣多冷，爺爺＿會早起運動。', options: ['無論……都……', '不知道是……還是……', '因為……所以……'], clue: '提示：不管天氣怎樣，結果都一樣。數數看有幾個空格。', explain: '答案是「無論……都……」：不管多冷都早起。' },
          { id: 'pt-wl-c3', full: '無論輸還是贏，我們都要盡全力。', img: 'pt-team-try.png', sentence: '＿＿輸還是贏，我們＿要盡全力。', options: ['無論……都……', '不知道是……還是……', '因為……所以……'], clue: '提示：不管輸贏，都要這樣做。數數看有幾個空格。', explain: '答案是「無論……都……」：不管輸贏都盡力。' }
        ],
        half: [
          { id: 'pt-wl-h1', front: '無論遇到什麼困難，', clue: '提示：你都會怎麼做？記得要說「都」。', model: '我都不會輕易放棄。' },
          { id: 'pt-wl-h2', front: '無論我走到哪裡，', clue: '提示：誰都會怎麼樣？記得要說「都」。', model: '小狗都會跟在我後面。' }
        ],
        whole: [
          { id: 'pt-wl-w1', clue: '提示：先用「無論」說出各種情況，再用「都」說出不變的結果。', model: '無論多晚回家，媽媽都會留一盞燈給我。' }
        ] },
      { key: 'buzhidao', id: 'bz', title: '不知道是……，還是……', img: 'buzhidao.png',
        meaning: '「不知道是」和「還是」說出兩種可能的原因或情形，自己也不確定是哪一種。',
        examples: ['弟弟一直哭，不知道是肚子餓了，還是想睡覺了。'],
        match: [
          { id: 'pt-bz-m1', img: 'pt-red-face.png', front: '他的臉紅紅的，不知道是太熱了，', options: ['還是太害羞了。', '還是變成了蘋果。', '還是住在月亮上。'], clue: '提示：臉紅的另一種可能原因是什麼？', explain: '答案是「還是太害羞了」：說出另一種可能。' },
          { id: 'pt-bz-m2', img: 'pt-dog-bark.png', front: '小狗一直叫，不知道是看到陌生人，', options: ['還是肚子餓了。', '還是想去開飛機。', '還是在寫功課。'], clue: '提示：小狗叫的另一種可能原因是什麼？', explain: '答案是「還是肚子餓了」：說出另一種可能。' },
          { id: 'pt-bz-m3', img: 'pt-door-sound.png', front: '門外有聲音，不知道是風吹的，', options: ['還是有人在敲門。', '還是大象在跳舞。', '還是星星掉下來。'], clue: '提示：門外聲音的另一種可能是什麼？', explain: '答案是「還是有人在敲門」：說出另一種可能。' }
        ],
        conj: [
          { id: 'pt-bz-c1', full: '妹妹一直揉眼睛，不知道是想睡覺，還是眼睛進了沙子。', img: 'pt-rub-eyes.png', sentence: '妹妹一直揉眼睛，＿＿＿＿想睡覺，＿＿眼睛進了沙子。', options: ['不知道是……還是……', '無論……都……', '因為……所以……'], clue: '提示：有兩種可能，自己也不確定。數數看有幾個空格。', explain: '答案是「不知道是……還是……」：說出兩種可能。' },
          { id: 'pt-bz-c2', full: '花枯掉了，不知道是水澆太少，還是太陽曬太多。', img: 'pt-dry-flower.png', sentence: '花枯掉了，＿＿＿＿水澆太少，＿＿太陽曬太多。', options: ['不知道是……還是……', '無論……都……', '因為……所以……'], clue: '提示：有兩種可能，自己也不確定。數數看有幾個空格。', explain: '答案是「不知道是……還是……」：說出兩種可能。' },
          { id: 'pt-bz-c3', full: '他今天沒來上學，不知道是生病了，還是家裡有事。', img: 'pt-empty-seat.png', sentence: '他今天沒來上學，＿＿＿＿生病了，＿＿家裡有事。', options: ['不知道是……還是……', '無論……都……', '因為……所以……'], clue: '提示：有兩種可能，自己也不確定。數數看有幾個空格。', explain: '答案是「不知道是……還是……」：說出兩種可能。' }
        ],
        half: [
          { id: 'pt-bz-h1', front: '小貓躲在床底下，不知道是害怕打雷，', clue: '提示：說出另一種可能。記得要說「還是」。', model: '還是在找玩具。' },
          { id: 'pt-bz-h2', front: '哥哥今天很安靜，不知道是太累了，', clue: '提示：說出另一種可能。記得要說「還是」。', model: '還是心情不好。' }
        ],
        whole: [
          { id: 'pt-bz-w1', clue: '提示：用「不知道是……還是……」說出兩種可能。', model: '爸爸今天特別晚回家，不知道是工作太忙，還是路上塞車。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說人類「就像我心愛的孩子」，又說火屑「如瀑布般往下流瀉」。',
          show: { sentence: '天上的火屑像下雨一樣落下來。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '火堆的光好像一顆小太陽。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把火光比成別的東西？', explain: '是譬喻：把火光比成小太陽。' },
            { id: 'rh-si-y2', sentence: '火堆的光很亮。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把火光比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['狼的眼睛像兩盞小燈。', '狼的眼睛會發光。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「狼的眼睛像兩盞小燈」是譬喻。' },
            { id: 'rh-si-p2', options: ['太陽馬車好像一團會跑的火球。', '太陽馬車跑過天空。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「太陽馬車好像一團會跑的火球」是譬喻。' },
            { id: 'rh-si-p3', options: ['老鷹的爪子如同鋒利的刀子。', '老鷹有爪子。', '老鷹飛得很高。'], clue: '提示：哪一句有「如同」？', explain: '「老鷹的爪子如同鋒利的刀子」是譬喻。' },
            { id: 'rh-si-p4', options: ['山洞裡黑得彷彿一個大墨缸。', '山洞裡很黑。', '人們住在山洞裡。'], clue: '提示：哪一句有「彷彿」？', explain: '「山洞裡黑得彷彿一個大墨缸」是譬喻。' },
            { id: 'rh-si-p5', options: ['火苗像一隻跳舞的小精靈。', '火苗在燃燒。', '我看到火苗。', '火苗是紅色的。'], clue: '提示：哪一句有「像」？它把火苗比成什麼？', explain: '「火苗像一隻跳舞的小精靈」是譬喻。' },
            { id: 'rh-si-p6', options: ['冬夜的風好像冰冷的刀子。', '冬天很冷。', '外面在颳風。', '晚上到了。'], clue: '提示：哪一句有「好像」？', explain: '「冬夜的風好像冰冷的刀子」是譬喻。' }
          ] },
        { key: 'senses', name: '摹寫', meaning: '把看到、聽到、聞到、嘗到或摸到的感覺仔細寫出來。', example: '課文寫微弱的月光、狼的嚎叫聲、陣陣的暖意，還有脆脆香香的果實。',
          show: { sentence: '火堆劈哩啪啦的響，烤出來的果實香噴噴的。', mark: ['劈哩啪啦', '香噴噴'] },
          yesno: [
            { id: 'rh-se-y1', sentence: '烤好的地瓜甜滋滋的，好好吃。', answer: true, mark: ['甜滋滋'], clue: '提示：這句話有沒有寫出嘗到的味道？', explain: '是摹寫：寫出嘗到的甜味。' },
            { id: 'rh-se-y2', sentence: '我吃了一個地瓜。', answer: false, clue: '提示：這句話有沒有寫出看到、聽到、聞到或嘗到的感覺？', explain: '不是摹寫：只說吃了什麼，沒有寫出感覺。' }
          ],
          pick: [
            { id: 'rh-se-p1', options: ['靠近火堆，臉頰暖呼呼的。', '我坐在火堆旁。'], mark: ['暖呼呼的'], clue: '提示：哪一句寫出摸到、感覺到的溫度？', explain: '「臉頰暖呼呼的」是摹寫：寫出感覺到的溫暖。' },
            { id: 'rh-se-p2', options: ['遠處傳來嗚嗚的狼嚎聲。', '遠處有狼。'], mark: ['嗚嗚'], clue: '提示：哪一句寫出聽到的聲音？', explain: '「嗚嗚的狼嚎聲」是摹寫：寫出聽到的聲音。' },
            { id: 'rh-se-p3', options: ['空氣中飄著烤肉的香味。', '我們在烤肉。', '今天是週末。'], mark: ['烤肉的香味'], clue: '提示：哪一句寫出聞到的味道？', explain: '「空氣中飄著烤肉的香味」是摹寫：寫出聞到的味道。' },
            { id: 'rh-se-p4', options: ['火光把山洞照得金黃金黃的。', '山洞裡有火。', '大家在山洞裡。'], mark: ['金黃金黃的'], clue: '提示：哪一句寫出看到的顏色？', explain: '「照得金黃金黃的」是摹寫：寫出看到的顏色。' },
            { id: 'rh-se-p5', options: ['冰冷的石頭摸起來硬邦邦的。', '洞裡有石頭。', '石頭是灰色的。', '我撿起一顆石頭。'], mark: ['冰冷的', '硬邦邦的'], clue: '提示：哪一句寫出摸到的感覺？', explain: '「冰冷的石頭摸起來硬邦邦的」是摹寫：寫出摸到的感覺。' },
            { id: 'rh-se-p6', options: ['烤過的果實咬起來脆脆的。', '果實烤好了。', '我拿了一顆果實。', '果實長在樹上。'], mark: ['脆脆的'], clue: '提示：哪一句寫出吃起來的感覺？', explain: '「咬起來脆脆的」是摹寫：寫出嘗到的口感。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '月亮像一艘彎彎的小船。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把月亮比成小船。' },
        { id: 'rh2', sentence: '他的笑容好像溫暖的陽光。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「好像」？', explain: '答案是「譬喻」：把笑容比成陽光。' },
        { id: 'rh3', sentence: '剛出爐的麵包軟綿綿、香噴噴的。', answer: '摹寫', mark: ['軟綿綿', '香噴噴'], clue: '提示：這句話有沒有寫出摸到、聞到的感覺？', explain: '答案是「摹寫」：寫出摸到和聞到的感覺。' },
        { id: 'rh4', sentence: '窗外傳來淅瀝淅瀝的雨聲。', answer: '摹寫', mark: ['淅瀝淅瀝'], clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '答案是「摹寫」：寫出聽到的雨聲。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W11 = d; }
})(this);

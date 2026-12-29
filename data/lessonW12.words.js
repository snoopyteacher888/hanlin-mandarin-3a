/* 五下（康軒）第 12 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['炎帝（神農氏）、天神', '普羅米修斯', '玉米人', '孫悟空'], paras: [1, 6], why: '故事的主角是炎帝，人們尊稱他為神農氏，後來天神送他赭鞭。' },
      { id: 'wh-shi', key: '事', options: ['炎帝親自嘗百草，找出能吃和能治病的植物', '炎帝去海邊抓魚', '炎帝和天神比賽跑步', '炎帝蓋了一座城堡'], paras: [2, 5], why: '炎帝不忍心人們誤吃毒草，決定親自嘗試各種植物。' },
      { id: 'wh-time', key: '時', options: ['傳說中很久很久以前', '去年暑假', '下個星期', '中秋節晚上'], paras: [1, 1], why: '課文一開始就說「傳說中」，是很久以前的故事。' },
      { id: 'wh-di', key: '地', options: ['深山、部落、山谷', '海底', '沙漠', '學校'], paras: [4, 8], why: '炎帝到過許多部落，也到深山和山谷採集植物。' },
      { id: 'wh-wu', key: '物', options: ['琉璃肚、赭鞭', '寶特瓶', '太陽馬車', '月餅'], paras: [3, 7], why: '琉璃肚能看見內臟，赭鞭能分辨植物有沒有毒。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['「至寶」是什麼樣的東西？', '赭鞭對炎帝有什麼幫助？'], why: '赭鞭能分辨植物有沒有毒，炎帝像得到最珍貴的寶物一樣高興。' },
      qj: { think: ['嘗百草會遇到什麼危險？', '炎帝為什麼還是要去嘗？'], why: '炎帝不忍心人們受苦，冒著中毒的危險親自嘗試，願意為大家犧牲自己。' }
    },
    talkChoices: {
      k1: { good: ['我覺得炎帝很勇敢，因為他願意冒險幫大家試吃植物。', '我覺得炎帝很有愛心，因為他不忍心看大家受苦。'], bad: ['我覺得炎帝長得很特別，頭上有角，肚子是透明的。', '我覺得毒草很可怕，因為吃下去肚子會痛，還會頭暈。'], why: '題目問炎帝是怎樣的人、為什麼。「頭上有角」只說長相；「毒草很可怕」說的不是炎帝。' },
      k2: { good: ['不要隨便摘來吃，要先問大人或查資料。', '可以拍照查查看，但是不要用手亂摸、亂吃。'], bad: ['我會先摘一小片嘗嘗看，覺得苦再吐掉。', '我會拔一些帶回家，種在陽臺上每天澆水。'], why: '不認識的植物可能有毒。「嘗嘗看」很危險；「拔一些帶回家」要用手摸，也可能中毒。' }
    },
    hanzi: [
      { id: 'h-穀', combo: { type: '形聲字', pict: '左下是禾，表示穀物；其他部分念起來有點像這個字。稻子、麥子這些糧食，就是這個字。' }, char: '穀', zhuyin: 'ㄍㄨˇ', radical: '禾', strokes: 15, words: ['穀物', '五穀'], say: '穀，五穀的穀', cloze: '五＿', img: 'grains.png', options: ['穀', '殼', '谷', '般'], clue: '這個字的左下是禾字旁，右邊是「殳」。', explain: '答案是「穀」；「殼」的左下是「几」，「谷」是山谷的谷，「般」的左邊是「舟」。', parts: ['禾', '殳'], story: '左下是禾，代表稻子、麥子。收成的糧食，就是「穀」。', sentence: '米、麥、豆子都是五穀。' },
      { id: 'h-亡', combo: { type: '會意字', pict: '像一個人躲進角落、不見了。後來用來說逃走或失去生命。' }, char: '亡', zhuyin: 'ㄨㄤˊ', radical: '亠', strokes: 3, words: ['死亡', '逃亡'], say: '亡，逃亡的亡', cloze: '逃＿', img: 'death.png', options: ['亡', '忘', '忙', '芒'], clue: '這個字只有三筆，上面一點一橫。', explain: '答案是「亡」；「忘」的下面是心，「忙」的左邊是豎心旁，「芒」的上面是草字頭。', parts: ['亠', '𠃊'], story: '像一個人躲進角落不見了。逃走或失去生命，就是「亡」。', sentence: '犯人趁黑夜逃亡。' },
      { id: 'h-授', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['受', 's', '']] }, char: '授', zhuyin: 'ㄕㄡˋ', radical: '手', strokes: 11, words: ['傳授', '教授'], say: '授，教授的授', cloze: '教＿', img: 'teach.png', options: ['授', '受', '綬', '援'], clue: '這個字的左邊是提手旁，右邊是「受」。', explain: '答案是「授」；「受」的左邊沒有東西，「綬」的左邊是糸字旁，「援」的右邊是「爰」。', parts: ['扌', '受'], story: '左邊是手，右邊的「受」念起來像這個字。用手把東西交給別人，別人接「受」，自己就是「授」。', sentence: '大學裡的教授學問很好。', build: { layout: 'lr', show: ['？', '受'], answer: '扌', options: ['扌', '糸', '氵', '口'], clue: '想一想：用手交給別人，左邊放什麼部首？' } },
      { id: 'h-臟', combo: { layout: 'lr', parts: [['月', 'm', '肉'], ['藏', 's', '']] }, char: '臟', zhuyin: 'ㄗㄤˋ', radical: '肉', strokes: 22, words: ['內臟', '心臟'], say: '臟，心臟的臟', cloze: '心＿', img: 'organs.png', options: ['臟', '藏', '髒', '贓'], clue: '這個字的左邊是月字旁（肉），右邊是「藏」。', explain: '答案是「臟」；「藏」的左邊沒有東西，「髒」的左邊是骨字旁，「贓」的左邊是貝字旁。', parts: ['月', '藏'], story: '左邊是肉做的月，右邊的「藏」念起來像這個字。藏在身體裡面的器官，就是「內臟」。', sentence: '跑步時，心臟跳得好快。', build: { layout: 'lr', show: ['？', '藏'], answer: '月', options: ['月', '骨', '貝', '土'], clue: '想一想：藏在身體裡的器官，左邊放什麼部首？' } },
      { id: 'h-誤', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['吳', 's', '']] }, char: '誤', zhuyin: 'ㄨˋ', radical: '言', strokes: 14, words: ['誤食', '錯誤'], say: '誤，錯誤的誤', cloze: '錯＿', img: 'eat-wrong.png', options: ['誤', '娛', '悟', '吳'], clue: '這個字的左邊是言字旁，右邊是「吳」。', explain: '答案是「誤」；「娛」的左邊是女字旁，「悟」的左邊是豎心旁，「吳」的左邊沒有東西。', parts: ['言', '吳'], story: '左邊是說話的言，右邊的「吳」念起來像這個字。話說錯了、事做錯了，就是「錯誤」。', sentence: '考卷上有一個錯誤要改正。', build: { layout: 'lr', show: ['？', '吳'], answer: '言', options: ['言', '女', '忄', '口'], clue: '想一想：話說錯了，左邊放什麼部首？' } },
      { id: 'h-眩', combo: { layout: 'lr', parts: [['目', 'm', '眼睛'], ['玄', 's', '']] }, char: '眩', zhuyin: 'ㄒㄩㄢˋ', radical: '目', strokes: 10, words: ['目眩', '眩暈'], say: '眩，眩暈的眩', cloze: '＿暈', img: 'dizzy.png', options: ['眩', '炫', '弦', '玄'], clue: '這個字的左邊是目字旁，右邊是「玄」。', explain: '答案是「眩」；「炫」的左邊是火字旁，「弦」的左邊是弓字旁，「玄」的左邊沒有東西。', parts: ['目', '玄'], story: '左邊是眼睛，右邊的「玄」念起來像這個字。眼睛看東西轉來轉去、花花的，就是「眩」。', sentence: '坐完雲霄飛車，他覺得一陣眩暈。', build: { layout: 'lr', show: ['？', '玄'], answer: '目', options: ['目', '火', '弓', '日'], clue: '想一想：看東西轉來轉去，和眼睛有關，左邊放什麼部首？' } },
      { id: 'h-燥', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['喿', 's', '']] }, char: '燥', zhuyin: 'ㄗㄠˋ', radical: '火', strokes: 17, words: ['口乾舌燥', '乾燥'], say: '燥，乾燥的燥', cloze: '乾＿', img: 'thirsty.png', options: ['燥', '躁', '操', '澡'], clue: '這個字的左邊是火字旁，右邊是「喿」。', explain: '答案是「燥」；「躁」的左邊是足字旁，「操」的左邊是提手旁，「澡」的左邊是三點水。', parts: ['火', '喿'], story: '左邊是火，右邊的「喿」念起來像這個字。被火烤過，水分都不見了，就是「乾燥」。', sentence: '冬天空氣很乾燥，要多喝水。', build: { layout: 'lr', show: ['？', '喿'], answer: '火', options: ['火', '足', '扌', '氵'], clue: '想一想：被烤得沒有水分，左邊放什麼部首？' } },
      { id: 'h-嗚', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['烏', 's', '']] }, char: '嗚', zhuyin: 'ㄨ', radical: '口', strokes: 13, words: ['一命嗚呼', '嗚咽'], say: '嗚，嗚咽的嗚', cloze: '＿咽', img: 'die-away.png', options: ['嗚', '烏', '鳴', '塢'], clue: '這個字的左邊是口字旁，右邊是「烏」。', explain: '答案是「嗚」；「烏」的左邊沒有東西，「鳴」的右邊是「鳥」，「塢」的左邊是土字旁。', parts: ['口', '烏'], story: '左邊是口，右邊的「烏」念起來像這個字。嘴巴發出低低的哭聲，就是「嗚嗚」。', sentence: '她難過得嗚咽起來。', build: { layout: 'lr', show: ['？', '烏'], answer: '口', options: ['口', '土', '亻', '氵'], clue: '想一想：嘴巴發出的哭聲，左邊放什麼部首？' } },
      { id: 'h-牲', combo: { layout: 'lr', parts: [['牛', 'm', '牛'], ['生', 's', '']] }, char: '牲', zhuyin: 'ㄕㄥ', radical: '牛', strokes: 9, words: ['犧牲', '牲畜'], say: '牲，牲畜的牲', cloze: '＿畜', img: 'sacrifice.png', options: ['牲', '生', '性', '姓'], clue: '這個字的左邊是牛字旁，右邊是「生」。', explain: '答案是「牲」；「生」的左邊沒有東西，「性」的左邊是豎心旁，「姓」的左邊是女字旁。', parts: ['牛', '生'], story: '左邊是牛，右邊的「生」念起來像這個字。古時候祭拜用的牛羊，後來指家裡養的動物，叫「牲畜」。', sentence: '農場裡養了很多牲畜。', build: { layout: 'lr', show: ['？', '生'], answer: '牛', options: ['牛', '女', '忄', '禾'], clue: '想一想：古時候祭拜用的動物，左邊放什麼部首？' } },
      { id: 'h-赭', combo: { layout: 'lr', parts: [['赤', 'm', '紅色'], ['者', 's', '']] }, char: '赭', zhuyin: 'ㄓㄜˇ', radical: '赤', strokes: 16, words: ['赭鞭', '赭石'], say: '赭，赭石的赭', cloze: '＿石', img: 'red-whip.png', options: ['赭', '豬', '堵', '賭'], clue: '這個字的左邊是「赤」，右邊是「者」。', explain: '答案是「赭」；「豬」的左邊是豕字旁，「堵」的左邊是土字旁，「賭」的左邊是貝字旁。', parts: ['赤', '者'], story: '左邊是紅色的赤，右邊的「者」念起來有點像這個字。紅褐色，就是「赭」。', sentence: '畫家用赭石調出紅褐色。', build: { layout: 'lr', show: ['？', '者'], answer: '赤', options: ['赤', '豕', '土', '貝'], clue: '想一想：紅褐色的顏色，左邊放什麼部首？' } },
      { id: 'h-鞭', combo: { layout: 'lr', parts: [['革', 'm', '皮革'], ['便', 's', '']] }, char: '鞭', zhuyin: 'ㄅㄧㄢ', radical: '革', strokes: 18, words: ['赭鞭', '鞭炮'], say: '鞭，鞭炮的鞭', cloze: '＿炮', img: 'red-whip.png', options: ['鞭', '便', '編', '遍'], clue: '這個字的左邊是革字旁，右邊是「便」。', explain: '答案是「鞭」；「便」的左邊是人字旁，「編」的左邊是糸字旁，「遍」的外面是辵字旁。', parts: ['革', '便'], story: '左邊是皮做的革，右邊的「便」念起來像這個字。用皮做成、可以揮打的長條，就是「鞭子」。', sentence: '過年時，街上放起了鞭炮。', build: { layout: 'lr', show: ['？', '便'], answer: '革', options: ['革', '亻', '糸', '辶'], clue: '想一想：古時候鞭子是用皮做的，左邊放什麼部首？' } },
      { id: 'h-檢', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['僉', 's', '']] }, char: '檢', zhuyin: 'ㄐㄧㄢˇ', radical: '木', strokes: 17, words: ['檢驗', '檢查'], say: '檢，檢查的檢', cloze: '＿查', img: 'inspect.png', options: ['檢', '撿', '險', '臉'], clue: '這個字的左邊是木字旁，右邊是「僉」。', explain: '答案是「檢」；「撿」的左邊是提手旁，「險」的左邊是耳朵旁，「臉」的左邊是月字旁。', parts: ['木', '僉'], story: '左邊是木，右邊的「僉」念起來有點像這個字。古時候封住書信的木片叫「檢」，後來指仔細查看，像「檢查」。', sentence: '出門前要檢查門有沒有鎖好。', build: { layout: 'lr', show: ['？', '僉'], answer: '木', options: ['木', '扌', '阝', '月'], clue: '想一想：古時候封書信的小片是樹做的，左邊放什麼部首？' } },
      { id: 'h-藤', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['滕', 's', '']] }, char: '藤', zhuyin: 'ㄊㄥˊ', radical: '艸', strokes: 19, words: ['藤蔓', '藤椅'], say: '藤，藤椅的藤', cloze: '＿椅', img: 'vines.png', options: ['藤', '騰', '勝', '謄'], clue: '這個字的上面是草字頭，下面是「滕」。', explain: '答案是「藤」；「騰」的右下是「馬」，「勝」的右下是「力」，「謄」的下面是「言」。', parts: ['艹', '滕'], story: '上面是草，下面的「滕」念起來像這個字。會攀爬、纏繞的植物莖，就是「藤」。', sentence: '奶奶坐在藤椅上乘涼。', build: { layout: 'tb', show: ['？', '滕'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：會攀爬的植物，上面放什麼部首？' } },
      { id: 'h-摘', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['啇', 's', '']] }, char: '摘', zhuyin: 'ㄓㄞ', radical: '手', strokes: 14, words: ['摘下', '摘要'], say: '摘，摘要的摘', cloze: '＿要', img: 'pick-leaf.png', options: ['摘', '滴', '敵', '適'], clue: '這個字的左邊是提手旁，右邊是「啇」。', explain: '答案是「摘」；「滴」的左邊是三點水，「敵」的右邊是「攵」，「適」的外面是辵字旁。', parts: ['扌', '啇'], story: '左邊是手，右邊的「啇」念起來有點像這個字。用手把花、果實拿下來，就是「摘」；挑出重點也叫「摘要」。', sentence: '老師請我們寫出課文的摘要。', build: { layout: 'lr', show: ['？', '啇'], answer: '扌', options: ['扌', '氵', '攵', '辶'], clue: '想一想：用手拿下果實，左邊放什麼部首？' } },
      { id: 'h-佑', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['右', 's', '']] }, char: '佑', zhuyin: 'ㄧㄡˋ', radical: '人', strokes: 7, words: ['保佑', '庇佑'], say: '佑，庇佑的佑', cloze: '庇＿', img: 'bless.png', options: ['佑', '右', '有', '祐'], clue: '這個字的左邊是人字旁，右邊是「右」。', explain: '答案是「佑」；「右」的左邊沒有東西，「有」的下面是「月」，「祐」的左邊是示字旁。', parts: ['亻', '右'], story: '左邊是人，右邊的「右」念起來像這個字，古時候有幫助的意思。有人在旁邊幫你，就是「保佑」。', sentence: '大家祈求神明保佑平安。', build: { layout: 'lr', show: ['？', '右'], answer: '亻', options: ['亻', '示', '口', '月'], clue: '想一想：有人在旁邊幫忙，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-奇特', cloze: true, clozeOptions: ['奇特', '普通', '平凡', '常見'], word: '奇特', meaning: '和一般的很不一樣，很少見。', example: '這種魚長得很＿＿，頭上有一盞小燈。', img: 'unusual.png', options: ['奇特', '藤蔓', '咀嚼', '保佑'] },
      { id: 'v-穀物', cloze: true, clozeOptions: ['穀物', '石頭', '玩具', '衣服'], word: '穀物', meaning: '稻米、小麥、玉米這類糧食。', example: '秋天到了，農夫收成了好多＿＿。', img: 'grains.png', options: ['穀物', '赭鞭', '內臟', '摘下'] },
      { id: 'v-死亡', cloze: true, clozeOptions: ['死亡', '出生', '長大', '跳舞'], word: '死亡', meaning: '失去生命。', example: '缺水太久，花園裡的植物都＿＿了。', img: 'death.png', options: ['死亡', '檢驗', '奇特', '傳授'] },
      { id: 'v-不忍心', cloze: true, clozeOptions: ['不忍心', '很開心', '不在乎', '很得意'], word: '不忍心', meaning: '看到別人受苦，覺得很難過。', example: '看到小狗淋雨發抖，我＿＿＿丟下牠。', img: 'pity.png', options: ['不忍心', '口乾舌燥', '藤蔓', '誤食'] },
      { id: 'v-傳授', cloze: true, clozeOptions: ['傳授', '偷走', '忘記', '藏起'], word: '傳授', meaning: '把知識、本領教給別人。', example: '奶奶把包粽子的祕訣＿＿給媽媽。', img: 'teach.png', options: ['傳授', '一掃而空', '穀物', '犧牲'] },
      { id: 'v-內臟', cloze: true, clozeOptions: ['內臟', '頭髮', '指甲', '鞋子'], word: '內臟', meaning: '身體裡面的心、肝、胃等器官。', example: '醫生用機器檢查病人的＿＿。', img: 'organs.png', options: ['內臟', '如獲至寶', '保佑', '死亡'] },
      { id: 'v-誤食', cloze: true, clozeOptions: ['誤食', '跑步', '唱歌', '畫圖'], word: '誤食', meaning: '不小心吃了不該吃的東西。', example: '小狗＿＿了巧克力，被送去看醫生。', img: 'eat-wrong.png', options: ['誤食', '不遺餘力', '奇特', '檢驗'] },
      { id: 'v-頭暈目眩', cloze: true, clozeOptions: ['頭暈目眩', '神清氣爽', '精神飽滿', '活蹦亂跳'], word: '頭暈目眩', meaning: '腦袋昏昏的，看東西轉來轉去。', example: '他轉了好多圈，轉得＿＿＿＿。', img: 'dizzy.png', options: ['頭暈目眩', '摘下', '傳授', '一命嗚呼'] },
      { id: 'v-口乾舌燥', cloze: true, clozeOptions: ['口乾舌燥', '吃飽喝足', '心滿意足', '輕鬆愉快'], word: '口乾舌燥', meaning: '嘴巴非常渴，很想喝水。', example: '在大太陽下走了好久，大家都＿＿＿＿。', img: 'thirsty.png', options: ['口乾舌燥', '內臟', '赭鞭', '不忍心'] },
      { id: 'v-咀嚼', cloze: true, clozeOptions: ['咀嚼', '丟掉', '吐出', '聞聞'], word: '咀嚼', meaning: '用牙齒把食物磨碎。', example: '吃飯要慢慢＿＿，才不會肚子痛。', img: 'chew.png', options: ['咀嚼', '犧牲', '穀物', '頭暈目眩'] },
      { id: 'v-一掃而空', cloze: true, clozeOptions: ['一掃而空', '堆積如山', '越來越多', '原封不動'], word: '一掃而空', meaning: '很快全部清除乾淨。', example: '聽到好消息，他心裡的煩惱＿＿＿＿。', img: 'cleared.png', options: ['一掃而空', '保佑', '誤食', '檢驗'] },
      { id: 'v-一命嗚呼', cloze: true, clozeOptions: ['一命嗚呼', '長命百歲', '活蹦亂跳', '生龍活虎'], word: '一命嗚呼', meaning: '死掉了。', example: '故事裡的壞巫婆掉進大海，＿＿＿＿。', img: 'die-away.png', options: ['一命嗚呼', '咀嚼', '奇特', '如獲至寶'] },
      { id: 'v-不遺餘力', cloze: true, clozeOptions: ['不遺餘力', '偷懶敷衍', '馬馬虎虎', '半途而廢'], word: '不遺餘力', meaning: '用盡全部的心思和精神去做。', example: '志工們＿＿＿＿的幫忙清理海灘。', img: 'all-out.png', options: ['不遺餘力', '藤蔓', '死亡', '傳授'] },
      { id: 'v-犧牲', cloze: true, clozeOptions: ['犧牲', '獲得', '贏得', '收集'], word: '犧牲', meaning: '為了別人或重要的事，放棄自己的生命或利益。', example: '消防員＿＿休假時間去救火。', img: 'sacrifice.png', options: ['犧牲', '口乾舌燥', '摘下', '內臟'] },
      { id: 'v-赭鞭', cloze: true, clozeOptions: ['赭鞭', '鉛筆', '雨傘', '書包'], word: '赭鞭', meaning: '傳說中天神送的紅褐色神奇棍子，一揮就能分辨植物有沒有毒。', example: '炎帝拿起＿＿輕輕一揮，草葉就變了顏色。', img: 'red-whip.png', options: ['赭鞭', '不遺餘力', '咀嚼', '奇特'] },
      { id: 'v-如獲至寶', cloze: true, clozeOptions: ['如獲至寶', '棄之不顧', '垂頭喪氣', '毫不在乎'], word: '如獲至寶', meaning: '像得到最珍貴的東西一樣高興。', example: '收到爺爺送的舊相機，哥哥＿＿＿＿。', img: 'treasure-joy.png', options: ['如獲至寶', '誤食', '一掃而空', '穀物'] },
      { id: 'v-檢驗', cloze: true, clozeOptions: ['檢驗', '丟棄', '隱藏', '弄壞'], word: '檢驗', meaning: '仔細查看、測試。', example: '工廠會＿＿每一瓶果汁是否安全。', img: 'inspect.png', options: ['檢驗', '一命嗚呼', '犧牲', '保佑'] },
      { id: 'v-藤蔓', cloze: true, clozeOptions: ['藤蔓', '石塊', '沙子', '雲朵'], word: '藤蔓', meaning: '會攀爬纏繞的植物莖。', example: '老牆上爬滿了綠色的＿＿。', img: 'vines.png', options: ['藤蔓', '頭暈目眩', '傳授', '赭鞭'] },
      { id: 'v-摘下', cloze: true, clozeOptions: ['摘下', '種下', '埋下', '畫下'], word: '摘下', meaning: '用手把花、果、葉子拿掉。', example: '姐姐從樹上＿＿一顆紅蘋果。', img: 'pick-leaf.png', options: ['摘下', '不忍心', '內臟', '一掃而空'] },
      { id: 'v-保佑', cloze: true, clozeOptions: ['保佑', '責罵', '欺負', '嚇唬'], word: '保佑', meaning: '神明照顧、幫助。', example: '奶奶到廟裡祈求神明＿＿全家平安。', img: 'bless.png', options: ['保佑', '如獲至寶', '死亡', '咀嚼'] }
    ],
    charwords: [
      { id: 'cw-穀', char: '穀', img: 'cw-five-grains.png', charMeaning: '糧食。', word: '五穀', meaning: '稻、麥、豆等各種糧食。', example: '米飯和麵條都是用＿＿做的。', options: ['五穀', '逃亡', '教授', '心臟'] },
      { id: 'cw-亡', char: '亡', img: 'cw-run-away.png', charMeaning: '逃走。', word: '逃亡', meaning: '為了躲避危險而逃到別的地方。', example: '犯人趁黑夜＿＿。', options: ['逃亡', '錯誤', '眩暈', '乾燥'] },
      { id: 'cw-授', char: '授', img: 'cw-professor.png', charMeaning: '教給別人。', word: '教授', meaning: '在大學教書的老師。', example: '大學裡的＿＿學問很好。', options: ['教授', '嗚咽', '牲畜', '赭石'] },
      { id: 'cw-臟', char: '臟', img: 'cw-heartbeat.png', charMeaning: '身體裡的器官。', word: '心臟', meaning: '讓血液流到全身的器官。', example: '跑步時，＿＿跳得好快。', options: ['心臟', '鞭炮', '檢查', '藤椅'] },
      { id: 'cw-誤', char: '誤', img: 'cw-test-mistake.png', charMeaning: '弄錯。', word: '錯誤', meaning: '不對的地方。', example: '考卷上有一個＿＿要改正。', options: ['錯誤', '摘要', '庇佑', '五穀'] },
      { id: 'cw-眩', char: '眩', img: 'cw-roller-coaster.png', charMeaning: '眼睛花花的。', word: '眩暈', meaning: '頭昏眼花，覺得天旋地轉。', example: '坐完雲霄飛車，他覺得一陣＿＿。', options: ['眩暈', '逃亡', '教授', '心臟'] },
      { id: 'cw-燥', char: '燥', img: 'cw-dry-air.png', charMeaning: '沒有水分。', word: '乾燥', meaning: '很乾、沒有水分。', example: '冬天空氣很＿＿，要多喝水。', options: ['乾燥', '錯誤', '眩暈', '嗚咽'] },
      { id: 'cw-嗚', char: '嗚', img: 'cw-sobbing.png', charMeaning: '低低的哭聲。', word: '嗚咽', meaning: '低聲的哭泣。', example: '她難過得＿＿起來。', options: ['嗚咽', '牲畜', '赭石', '鞭炮'] },
      { id: 'cw-牲', char: '牲', img: 'cw-farm-animals.png', charMeaning: '養的動物。', word: '牲畜', meaning: '家裡或農場養的牛、羊、豬等動物。', example: '農場裡養了很多＿＿。', options: ['牲畜', '檢查', '藤椅', '摘要'] },
      { id: 'cw-赭', char: '赭', img: 'cw-red-stone.png', charMeaning: '紅褐色。', word: '赭石', meaning: '一種紅褐色的礦石，可以磨成顏料。', example: '畫家用＿＿調出紅褐色。', options: ['赭石', '庇佑', '五穀', '逃亡'] },
      { id: 'cw-鞭', char: '鞭', img: 'cw-firecrackers.png', charMeaning: '一長串可以揮動的東西。', word: '鞭炮', meaning: '一長串點燃後會劈啪響的炮。', example: '過年時，街上放起了＿＿。', options: ['鞭炮', '教授', '心臟', '錯誤'] },
      { id: 'cw-檢', char: '檢', img: 'cw-lock-door.png', charMeaning: '仔細查看。', word: '檢查', meaning: '仔細看看有沒有問題。', example: '出門前要＿＿門有沒有鎖好。', options: ['檢查', '眩暈', '乾燥', '嗚咽'] },
      { id: 'cw-藤', char: '藤', img: 'cw-rattan-chair.png', charMeaning: '會攀爬的植物莖。', word: '藤椅', meaning: '用藤條編成的椅子。', example: '奶奶坐在＿＿上乘涼。', options: ['藤椅', '牲畜', '赭石', '鞭炮'] },
      { id: 'cw-摘', char: '摘', img: 'cw-summary.png', charMeaning: '挑出來。', word: '摘要', meaning: '挑出文章重點寫成的短文。', example: '老師請我們寫出課文的＿＿。', options: ['摘要', '檢查', '藤椅', '五穀'] },
      { id: 'cw-佑', char: '佑', img: 'cw-temple-pray.png', charMeaning: '幫助、照顧。', word: '庇佑', meaning: '保護、照顧。', example: '大樹像在＿＿這個小村莊。', options: ['庇佑', '摘要', '逃亡', '教授'] }
    ],
    idioms: [
      { id: 'i-快馬加鞭', situationImg: 'id-hurry-horse.png',
        anim: {
          fix: { a: { horse: ['🐎', 20, 74, 21] }, at: { kid: [20, 48], sun: [88, 18] }, s: { 2: [['mv', 'horse', [46, 74, 1200]], ['mv', 'kid', [46, 48, 1200]]], 3: [['mv', 'horse', [66, 74, 1200]], ['mv', 'kid', [66, 48, 1200]], ['bob', 'kid']] } },
          bg: 'farm', a: { horse: ['🐎', 20, 62, 16], kid: ['🧑', 20, 50, 11], sun: ['🌇', 80, 30, 13] },
          s: [['太陽快下山了，信差還在路上。', [['in', 'sun'], ['in', 'horse'], ['in', 'kid']]],
            ['他催馬跑得更快。', [['mv', 'horse', 60, 62], ['mv', 'kid', 60, 50]]],
            ['終於在天黑前送到信。', [['mv', 'horse', 85, 62], ['mv', 'kid', 85, 50], ['bob', 'kid']]]] },
        idiom: '快馬加鞭', char: '鞭', meaning: '跑得很快的馬再打一鞭，比喻加快速度、更加努力。', example: '離比賽只剩三天，大家快馬加鞭的練習。', situation: '太陽快下山了，信差催馬跑得更快，終於在天黑前送到信。',
        fill: { options: ['作業明天就要交，我得＿＿＿＿趕快寫完。', '時間還很多，我們慢慢來，不用＿＿＿＿。'], clue: '提示：哪一句是說要加快速度？', explain: '第一句用得對：作業快要交了，要加快速度。第二句時間還很多，不需要加快。' } },
      { id: 'i-五穀豐登', situationImg: 'id-harvest.png',
        anim: { bg: 'farm', a: { rice: ['🌾', 30, 62, 14], corn: ['🌽', 55, 62, 13], man: ['👨‍🌾', 78, 58, 15] },
          s: [['今年風調雨順。', [['in', 'man']]],
            ['田裡的稻子和玉米長得又多又好。', [['grow', 'rice'], ['grow', 'corn']]],
            ['農夫笑得好開心。', [['jump', 'man'], ['bob', 'man']]]] },
        idiom: '五穀豐登', char: '穀', meaning: '各種糧食都豐收，形容年景很好。', example: '大家在廟口慶祝今年五穀豐登。', situation: '今年風調雨順，田裡的稻子和玉米又多又好，農夫笑得好開心。',
        fill: { options: ['雨水充足，今年＿＿＿＿，農夫都很高興。', '今年乾旱，稻子都枯死了，一點也不＿＿＿＿。'], clue: '提示：哪一句是說糧食大豐收？', explain: '第一句用得對：雨水好，糧食豐收。第二句稻子枯死，正好相反。' } },
      { id: 'i-枯燥乏味', situationImg: 'id-boring-class.png',
        anim: { bg: 'school', a: { kid: ['🧒', 35, 62, 14], book: ['📖', 60, 62, 11], z: ['💤', 35, 40, 10] },
          s: [['弟弟在讀一本很長的說明書。', [['in', 'kid'], ['pop', 'book']]],
            ['看了好久都沒有趣的地方。', [['shake', 'kid']]],
            ['他忍不住打起瞌睡。', [['pop', 'z'], ['bob', 'kid']]]] },
        idiom: '枯燥乏味', char: '燥', meaning: '單調沒有變化，一點也不有趣。', example: '只會背答案的學習方式枯燥乏味。', situation: '弟弟讀一本很長的說明書，一點也沒趣，忍不住打起瞌睡。',
        fill: { options: ['這部電影一直重複同樣的畫面，看起來＿＿＿＿。', '這本漫畫好好笑，一點也不＿＿＿＿。'], clue: '提示：哪一句是說很無聊、沒有趣味？', explain: '第一句用得對：一直重複很無聊。第二句漫畫好好笑，正好相反。' } },
      { id: 'i-名存實亡', situationImg: 'id-empty-club.png',
        anim: {
          fix: { a: { web: ['🕸️', 80, 26, 13] }, s: { 2: [['in', 'web']] } },
          bg: 'school', a: { sign: ['🪧', 50, 40, 14], kid: ['🧒', 50, 64, 12], web: ['🕸️', 75, 35, 11] },
          s: [['學校有一個「園藝社」的牌子。', [['pop', 'sign']]],
            ['可是社團教室裡都是蜘蛛網。', [['pop', 'web'], ['wig', 'web']]],
            ['原來好久沒有人來上課了。', [['in', 'kid'], ['shake', 'kid']]]] },
        idiom: '名存實亡', char: '亡', meaning: '名字還留著，其實早就不存在了。', example: '這個公園的游泳池早就沒水，名存實亡。', situation: '學校有園藝社的牌子，可是教室裡都是蜘蛛網，好久沒人來上課了。',
        fill: { options: ['那家書店的招牌還在，裡面卻空空的，早就＿＿＿＿。', '這個社團每週都有活動，大家都很熱心，不是＿＿＿＿。'], clue: '提示：哪一句是說只剩下名字，其實已經沒有了？', explain: '第一句用得對：招牌還在，店卻沒了。第二句社團還很活躍，正好相反。' } },
      { id: 'i-唇亡齒寒', situationImg: 'id-neighbors-help.png',
        anim: { bg: 'park', a: { h1: ['🏠', 35, 58, 15], h2: ['🏡', 65, 58, 15], wind: ['🌬️', 10, 40, 12] },
          s: [['兩戶人家住在一起。', [['in', 'h1'], ['in', 'h2']]],
            ['大風吹倒了一間房子。', [['in', 'wind'], ['mv', 'wind', 30, 45], ['fall', 'h1']]],
            ['另一間也被吹得搖搖晃晃。', [['shake', 'h2']]]] },
        idiom: '唇亡齒寒', char: '亡', meaning: '沒有嘴唇，牙齒就會覺得冷，比喻彼此關係密切，一方出事另一方也會受害。', example: '兩個村子互相幫忙，因為大家都知道唇亡齒寒。', situation: '兩戶人家住在一起，大風吹倒一間，另一間也被吹得搖搖晃晃。',
        fill: { options: ['上游的工廠汙染河水，下游的村子也受害，真是＿＿＿＿。', '他和隔壁班的同學互不認識，誰出事都沒關係，談不上＿＿＿＿。'], clue: '提示：哪一句是說彼此關係密切，一方出事另一方也受害？', explain: '第一句用得對：上游出事，下游也受害。第二句彼此沒關係，用錯了。' } },
      { id: 'i-誤打誤撞', situationImg: 'id-lucky-find.png',
        anim: { bg: 'park', a: { kid: ['🧒', 25, 62, 14], ball: ['⚽', 45, 64, 10], cat: ['🐱', 75, 64, 12] },
          s: [['弟弟到公園找不見的小貓。', [['in', 'kid']]],
            ['他不小心把球踢進草叢。', [['pop', 'ball'], ['mv', 'ball', 72, 66]]],
            ['小貓竟然從草叢裡跳出來了。', [['pop', 'cat'], ['jump', 'cat'], ['jump', 'kid']]]] },
        idiom: '誤打誤撞', char: '誤', meaning: '本來沒有打算，卻碰巧做成了事情。', example: '他走錯路，誤打誤撞找到一家好吃的麵店。', situation: '弟弟找不到小貓，不小心把球踢進草叢，小貓竟然跳了出來。',
        fill: { options: ['我隨便按了幾個按鈕，＿＿＿＿把電視修好了。', '她照著說明書一步一步組裝，不是＿＿＿＿完成的。'], clue: '提示：哪一句是說碰巧做成的？', explain: '第一句用得對：隨便按卻碰巧修好。第二句照著說明書做，是計畫好的。' } }
    ],
    fix: [
      { id: 'fx-穀', char: '穀', wrong: '殼', sentence: '農夫把收成的稻穀晒乾。', options: ['穀', '殼', '谷'], clue: '這裡是說稻子結的糧食，想一想，哪一個字的左下是禾字旁？', explain: '要改成「穀」。稻子結的糧食是「稻穀」；「殼」是貝殼的殼。' },
      { id: 'fx-亡', char: '亡', wrong: '忘', sentence: '小偷逃亡到別的城市。', options: ['亡', '忘', '忙'], clue: '這裡是說逃走，想一想，哪一個字下面沒有心？', explain: '要改成「亡」。逃走是「逃亡」；「忘」是忘記的忘。' },
      { id: 'fx-授', char: '授', wrong: '受', sentence: '爺爺把種菜的方法傳授給我。', options: ['授', '受', '援'], clue: '這裡是說教給別人，想一想，哪一個字的左邊是提手旁？', explain: '要改成「授」。教給別人是「傳授」；「受」是接受的受。' },
      { id: 'fx-臟', char: '臟', wrong: '髒', sentence: '多運動可以讓心臟更強壯。', options: ['臟', '髒', '藏'], clue: '這裡是說身體裡的器官，想一想，哪一個字的左邊是月字旁？', explain: '要改成「臟」。身體裡的器官是「心臟」；「髒」是骯髒的髒。' },
      { id: 'fx-誤', char: '誤', wrong: '悟', sentence: '考卷上有一個錯誤要改正。', options: ['誤', '悟', '娛'], clue: '這裡是說不對的地方，想一想，哪一個字的左邊是言字旁？', explain: '要改成「誤」。不對的地方是「錯誤」；「悟」是覺悟的悟。' },
      { id: 'fx-眩', char: '眩', wrong: '炫', sentence: '坐完雲霄飛車，他覺得一陣眩暈。', options: ['眩', '炫', '玄'], clue: '這裡是說頭昏眼花，想一想，哪一個字的左邊和眼睛有關？', explain: '要改成「眩」。頭昏眼花是「眩暈」；「炫」是炫耀的炫。' },
      { id: 'fx-燥', char: '燥', wrong: '躁', sentence: '冬天空氣乾燥，要多喝水。', options: ['燥', '躁', '澡'], clue: '這裡是說沒有水分，想一想，哪一個字的左邊是火字旁？', explain: '要改成「燥」。沒有水分是「乾燥」；「躁」是急躁的躁。' },
      { id: 'fx-嗚', char: '嗚', wrong: '鳴', sentence: '她難過得嗚咽起來。', options: ['嗚', '鳴', '烏'], clue: '這裡是說低低的哭聲，想一想，哪一個字的右邊是烏鴉的「烏」？', explain: '要改成「嗚」。低聲哭泣是「嗚咽」；「鳴」是鳥鳴的鳴。' },
      { id: 'fx-牲', char: '牲', wrong: '性', sentence: '農場裡養了很多牲畜。', options: ['牲', '性', '生'], clue: '這裡是說養的動物，想一想，哪一個字的左邊是牛字旁？', explain: '要改成「牲」。養的牛羊豬是「牲畜」；「性」是個性的性。' },
      { id: 'fx-赭', char: '赭', wrong: '豬', sentence: '畫家用赭石調出紅褐色。', options: ['赭', '豬', '堵'], clue: '這裡是說紅褐色，想一想，哪一個字的左邊是「赤」？', explain: '要改成「赭」。紅褐色的礦石是「赭石」；「豬」是小豬的豬。' },
      { id: 'fx-鞭', char: '鞭', wrong: '便', sentence: '過年時，街上放起了鞭炮。', options: ['鞭', '便', '編'], clue: '這裡是說一長串會響的炮，想一想，哪一個字的左邊是革字旁？', explain: '要改成「鞭」。一長串會響的炮是「鞭炮」；「便」是方便的便。' },
      { id: 'fx-檢', char: '檢', wrong: '撿', sentence: '出門前要檢查門有沒有鎖好。', options: ['檢', '撿', '險'], clue: '這裡是說仔細查看，想一想，哪一個字的左邊是木字旁？', explain: '要改成「檢」。仔細查看是「檢查」；「撿」是撿東西的撿。' },
      { id: 'fx-藤', char: '藤', wrong: '騰', sentence: '奶奶坐在藤椅上乘涼。', options: ['藤', '騰', '勝'], clue: '這裡是說用植物莖編的椅子，想一想，哪一個字的上面是草字頭？', explain: '要改成「藤」。用藤條編的椅子是「藤椅」；「騰」是奔騰的騰。' },
      { id: 'fx-摘', char: '摘', wrong: '滴', sentence: '老師請我們寫出課文的摘要。', options: ['摘', '滴', '適'], clue: '這裡是說挑出重點，想一想，哪一個字的左邊是提手旁？', explain: '要改成「摘」。挑出重點是「摘要」；「滴」是水滴的滴。' },
      { id: 'fx-佑', char: '佑', wrong: '右', sentence: '大家祈求神明保佑平安。', options: ['佑', '右', '有'], clue: '這裡是說神明照顧，想一想，哪一個字的左邊是人字旁？', explain: '要改成「佑」。神明照顧是「保佑」；「右」是右邊的右。' }
    ],
    similar: [
      { id: 's1', meaning: '「傳＿」是把知識、本領教給別人。', sentence: '師傅把手藝傳＿給徒弟。', frame: '傳＿', options: ['授', '受'], answer: '授', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「授」；「受」是接受的受，左邊沒有提手旁。' },
      { id: 's2', meaning: '「接＿」是收下別人給的東西。', sentence: '他高興的接＿了禮物。', frame: '接＿', options: ['受', '授'], answer: '受', clue: '提示：這個字的左邊沒有提手旁。', explain: '答案是「受」；「授」是傳授的授，左邊是提手旁。' },
      { id: 's3', meaning: '「＿查」是仔細看看有沒有問題。', sentence: '醫生幫我＿查身體。', frame: '＿查', options: ['檢', '撿'], answer: '檢', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「檢」；「撿」是撿起的撿，左邊是提手旁。' },
      { id: 's4', meaning: '「＿起來」是用手把地上的東西拿起。', sentence: '請把地上的垃圾＿起來。', frame: '＿起來', options: ['撿', '檢'], answer: '撿', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「撿」；「檢」是檢查的檢，左邊是木字旁。' },
      { id: 's5', meaning: '「＿下」是用手把花、果拿掉。', sentence: '姐姐＿下一朵小花。', frame: '＿下', options: ['摘', '滴'], answer: '摘', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「摘」；「滴」是水滴的滴，左邊是三點水。' },
      { id: 's6', meaning: '「水＿」是一小點一小點的水。', sentence: '葉子上有一顆顆水＿。', frame: '水＿', options: ['滴', '摘'], answer: '滴', clue: '提示：這個字的左邊是三點水。', explain: '答案是「滴」；「摘」是摘下的摘，左邊是提手旁。' },
      { id: 's7', meaning: '「保＿」是神明照顧、幫助。', sentence: '祈求神明保＿全家平安。', frame: '保＿', options: ['佑', '右'], answer: '佑', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「佑」；「右」是右邊的右，左邊沒有人字旁。' },
      { id: 's8', meaning: '「＿邊」是和左邊相對的那一邊。', sentence: '學校在郵局的＿邊。', frame: '＿邊', options: ['右', '佑'], answer: '右', clue: '提示：這個字的左邊沒有人字旁。', explain: '答案是「右」；「佑」是保佑的佑，左邊是人字旁。' },
      { id: 's9', meaning: '「心＿」是讓血液流到全身的器官。', sentence: '跑步時，心＿跳得好快。', frame: '心＿', options: ['臟', '髒'], answer: '臟', clue: '提示：這個字的左邊是月字旁。', explain: '答案是「臟」；「髒」是骯髒的髒，左邊是骨字旁。' },
      { id: 's10', meaning: '「＿衣服」是穿過、不乾淨的衣服。', sentence: '把＿衣服放進洗衣機。', frame: '＿衣服', options: ['髒', '臟'], answer: '髒', clue: '提示：這個字的左邊是骨字旁。', explain: '答案是「髒」；「臟」是心臟的臟，左邊是月字旁。' },
      { id: 's11', meaning: '「乾＿」是很乾、沒有水分。', sentence: '冬天的空氣很乾＿。', frame: '乾＿', options: ['燥', '澡'], answer: '燥', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燥」；「澡」是洗澡的澡，左邊是三點水。' },
      { id: 's12', meaning: '「洗＿」是用水清洗身體。', sentence: '運動完要洗個＿。', frame: '洗＿', options: ['澡', '燥'], answer: '澡', clue: '提示：這個字的左邊是三點水。', explain: '答案是「澡」；「燥」是乾燥的燥，左邊是火字旁。' }
    ],
    listen: [
      { id: 'l1', text: '稻米、小麥、玉米這類糧食。', answer: 0, options: [{ text: '穀物', img: 'grains.png' }, { text: '藤蔓', img: 'vines.png' }, { text: '內臟', img: 'organs.png' }, { text: '赭鞭', img: 'red-whip.png' }] },
      { id: 'l2', text: '把知識、本領教給別人。', answer: 0, options: [{ text: '傳授', img: 'teach.png' }, { text: '檢驗', img: 'inspect.png' }, { text: '保佑', img: 'bless.png' }, { text: '咀嚼', img: 'chew.png' }] },
      { id: 'l3', text: '腦袋昏昏的，看東西轉來轉去。', answer: 0, options: [{ text: '頭暈目眩', img: 'dizzy.png' }, { text: '口乾舌燥', img: 'thirsty.png' }, { text: '一掃而空', img: 'cleared.png' }, { text: '如獲至寶', img: 'treasure-joy.png' }] },
      { id: 'l4', text: '用牙齒把食物磨碎。', answer: 0, options: [{ text: '咀嚼', img: 'chew.png' }, { text: '誤食', img: 'eat-wrong.png' }, { text: '摘下', img: 'pick-leaf.png' }, { text: '傳授', img: 'teach.png' }] },
      { id: 'l5', text: '用盡全部的心思和精神去做。', answer: 0, options: [{ text: '不遺餘力', img: 'all-out.png' }, { text: '不忍心', img: 'pity.png' }, { text: '一命嗚呼', img: 'die-away.png' }, { text: '奇特', img: 'unusual.png' }] },
      { id: 'l6', text: '像得到最珍貴的東西一樣高興。', answer: 0, options: [{ text: '如獲至寶', img: 'treasure-joy.png' }, { text: '一掃而空', img: 'cleared.png' }, { text: '犧牲', img: 'sacrifice.png' }, { text: '保佑', img: 'bless.png' }] },
      { id: 'l7', text: '會攀爬纏繞的植物莖。', answer: 0, options: [{ text: '藤蔓', img: 'vines.png' }, { text: '穀物', img: 'grains.png' }, { text: '赭鞭', img: 'red-whip.png' }, { text: '內臟', img: 'organs.png' }] },
      { id: 'l8', text: '神明照顧、幫助。', answer: 0, options: [{ text: '保佑', img: 'bless.png' }, { text: '傳授', img: 'teach.png' }, { text: '檢驗', img: 'inspect.png' }, { text: '犧牲', img: 'sacrifice.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '感覺', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的感覺，說說看。',
      /* 短語一：四字感覺詞＋的＋東西（課文的「鮮脆可口」、「鮮美多汁」） */
      intro: { example: '鮮美多汁的果實', img: 'ph-juicy-fruit.png',
        parts: [{ text: '鮮美多汁', role: '感覺' }, { text: '的' }, { text: '果實', role: '東西' }],
        explain: '用四個字寫出吃到、聞到、看到的感覺，加上「的」放在東西前面，讀起來更生動。' },
      pick: [
        { id: 'ph1', img: 'ph-watermelon.png', before: '', join: '的', noun: '西瓜', ask: '怎麼樣的西瓜', look: '再看看圖片，西瓜切開，紅紅的果肉流出好多汁。', options: ['鮮美多汁', '熱氣騰騰', '五顏六色', '香氣撲鼻'], clue: '提示：咬一口，汁流出來了。', explain: '答案是「鮮美多汁」，是「鮮美多汁的西瓜」。' },
        { id: 'ph2', img: 'ph-lettuce.png', before: '', join: '的', noun: '生菜', ask: '怎麼樣的生菜', look: '再看看圖片，生菜綠綠的，咬起來喀滋喀滋響。', options: ['鮮脆可口', '熱氣騰騰', '冰涼爽口', '五顏六色'], clue: '提示：咬起來脆脆的、很好吃。', explain: '答案是「鮮脆可口」，是「鮮脆可口的生菜」。' },
        { id: 'ph3', img: 'ph-jasmine.png', before: '', join: '的', noun: '茉莉花', ask: '怎麼樣的茉莉花', look: '再看看圖片，妹妹靠近花朵，閉著眼睛聞。', options: ['香氣撲鼻', '鮮脆可口', '熱氣騰騰', '冰涼爽口'], clue: '提示：聞起來的味道。', explain: '答案是「香氣撲鼻」，是「香氣撲鼻的茉莉花」。' },
        { id: 'ph4', img: 'ph-buns.png', before: '', join: '的', noun: '包子', ask: '怎麼樣的包子', look: '再看看圖片，蒸籠打開，包子冒著白白的煙。', options: ['熱氣騰騰', '冰涼爽口', '鮮美多汁', '五顏六色'], clue: '提示：剛蒸好，還冒著煙。', explain: '答案是「熱氣騰騰」，是「熱氣騰騰的包子」。' },
        { id: 'ph5', img: 'ph-butterflies.png', before: '', join: '的', noun: '蝴蝶', ask: '怎麼樣的蝴蝶', look: '再看看圖片，花園裡飛著紅的、黃的、藍的蝴蝶。', options: ['五顏六色', '香氣撲鼻', '鮮脆可口', '熱氣騰騰'], clue: '提示：看起來有好多顏色。', explain: '答案是「五顏六色」，是「五顏六色的蝴蝶」。' },
        { id: 'ph6', img: 'ph-mung-soup.png', before: '', join: '的', noun: '綠豆湯', ask: '怎麼樣的綠豆湯', look: '再看看圖片，夏天喝一碗加了冰塊的綠豆湯。', options: ['冰涼爽口', '熱氣騰騰', '香氣撲鼻', '五顏六色'], clue: '提示：加了冰塊，喝起來涼涼的。', explain: '答案是「冰涼爽口」，是「冰涼爽口的綠豆湯」。' }
      ],
      say: [],
      /* 第二個短語：一ＡＡ＋東西（課文的「一聲聲的哭喊」、「一道道金光」） */
      phrase2: {
        intro: { example: '一道道金光', img: 'pq-golden-light.png',
          parts: [{ text: '一道道', role: '多少' }, { text: '金光', role: '東西' }],
          explain: '用「一ＡＡ」說出東西一個接著一個、數量很多，讀起來更生動。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-golden-light.png', before: '', join: '', noun: '金光', ask: '怎麼樣的金光', look: '再看看圖片，天空一條一條的光照下來。', options: ['一道道', '一朵朵', '一顆顆', '一隻隻'], clue: '提示：光是一條一條的。', explain: '答案是「一道道」，完整的短語是「一道道金光」。' },
          { id: 'p2-pq2', img: 'pq-clouds.png', before: '', join: '', noun: '白雲', ask: '怎麼樣的白雲', look: '再看看圖片，藍天上飄著好多白雲。', options: ['一朵朵', '一道道', '一隻隻', '一片片'], clue: '提示：雲用什麼來數？', explain: '答案是「一朵朵」，完整的短語是「一朵朵白雲」。' },
          { id: 'p2-pq3', img: 'pq-stars.png', before: '', join: '', noun: '星星', ask: '怎麼樣的星星', look: '再看看圖片，夜空中有好多亮亮的星星。', options: ['一顆顆', '一朵朵', '一道道', '一隻隻'], clue: '提示：星星用什麼來數？', explain: '答案是「一顆顆」，完整的短語是「一顆顆星星」。' },
          { id: 'p2-pq4', img: 'pq-birds.png', before: '', join: '', noun: '小鳥', ask: '怎麼樣的小鳥', look: '再看看圖片，電線上停著好多小鳥。', options: ['一隻隻', '一顆顆', '一片片', '一道道'], clue: '提示：小鳥用什麼來數？', explain: '答案是「一隻隻」，完整的短語是「一隻隻小鳥」。' },
          { id: 'p2-pq5', img: 'pq-leaves.png', before: '', join: '', noun: '落葉', ask: '怎麼樣的落葉', look: '再看看圖片，秋天的地上鋪滿了葉子。', options: ['一片片', '一隻隻', '一朵朵', '一顆顆'], clue: '提示：葉子用什麼來數？', explain: '答案是「一片片」，完整的短語是「一片片落葉」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-golden-light.png', parts: ['一道道', '金光'] },
          { id: 'pq2', img: 'pq-clouds.png', parts: ['一朵朵', '白雲'] },
          { id: 'pq3', img: 'pq-stars.png', parts: ['一顆顆', '星星'] },
          { id: 'pq4', img: 'pq-birds.png', parts: ['一隻隻', '小鳥'] },
          { id: 'pq5', img: 'pq-leaves.png', parts: ['一片片', '落葉'] }
        ]
      },
      words: [
        { word: '不忍心', meaning: '看到別人受苦，覺得很難過。', img: 'pity.png' },
        { word: '如獲至寶', meaning: '像得到最珍貴的東西一樣高興。', img: 'treasure-joy.png' }
      ],
      choose: [
        { id: 'pw1', word: '不忍心', options: ['看到小貓餓得喵喵叫，我不忍心不管牠。', '我不忍心吃了一大碗冰淇淋。'], clue: '提示：想一想，「不忍心」是不是看到別人受苦覺得難過？', explain: '第一句用得對：看到小貓受苦覺得難過。第二句說不通。' },
        { id: 'pw2', word: '如獲至寶', options: ['找到失散的小狗，他如獲至寶的抱住牠。', '他如獲至寶的把垃圾丟掉。'], clue: '提示：想一想，「如獲至寶」是不是得到珍貴的東西很高興？', explain: '第一句用得對：找回小狗非常高興。丟垃圾不是得到寶物。' }
      ],
      make: [
        { id: 'pm1', word: '不忍心', clue: '提示：想想看，看到什麼情形你會不忍心？', model: '看到奶奶提著重重的菜，我不忍心，就幫她提。' },
        { id: 'pm2', word: '如獲至寶', clue: '提示：想想看，收到什麼東西會讓你如獲至寶？', model: '收到期待好久的故事書，我如獲至寶。' }
      ]
    },
    pattern: [
      { key: 'youyu', id: 'yy', title: '由於……，……', img: 'youyu.png',
        meaning: '「由於」先說出原因，後面再說出因為這個原因而造成的結果。',
        examples: ['由於下了一整夜的大雨，操場積滿了水。'],
        match: [
          { id: 'pt-yy-m1', img: 'pt-late-bus.png', front: '由於路上塞車，', options: ['爸爸上班遲到了。', '爸爸長出了翅膀。', '爸爸變成一棵樹。'], clue: '提示：塞車會造成什麼結果？', explain: '答案是「爸爸上班遲到了」：塞車造成遲到。' },
          { id: 'pt-yy-m2', img: 'pt-sunburn.png', front: '由於沒有擦防曬乳，', options: ['哥哥的皮膚被晒紅了。', '哥哥考了滿分一百分。', '哥哥就變成一隻小貓。'], clue: '提示：沒擦防曬乳會造成什麼結果？', explain: '答案是「哥哥的皮膚被晒紅了」：說出造成的結果。' },
          { id: 'pt-yy-m3', img: 'pt-practice-win.png', front: '由於每天認真練習，', options: ['她的琴彈得越來越好。', '她的琴飛到天上。', '她的琴變成了蛋糕。'], clue: '提示：認真練習會帶來什麼結果？', explain: '答案是「她的琴彈得越來越好」：練習帶來進步。' }
        ],
        conj: [
          { id: 'pt-yy-c1', full: '由於天氣太熱，大家都躲到樹下乘涼。', img: 'pt-tree-shade.png', sentence: '＿＿天氣太熱，大家都躲到樹下乘涼。', options: ['由於……', '……竟然……', '……永遠……'], clue: '提示：句子開頭先說出原因。數數看有幾個空格。', explain: '答案是「由於……」：天氣熱是原因，躲到樹下是結果。' },
          { id: 'pt-yy-c2', full: '由於他誤食毒菇，被送去醫院。', img: 'pt-mushroom.png', sentence: '＿＿他誤食毒菇，被送去醫院。', options: ['由於……', '……竟然……', '……永遠……'], clue: '提示：句子開頭先說出原因。數數看有幾個空格。', explain: '答案是「由於……」：誤食毒菇是原因，送醫院是結果。' },
          { id: 'pt-yy-c3', full: '由於大家合作，教室很快就打掃乾淨了。', img: 'pt-clean-class.png', sentence: '＿＿大家合作，教室很快就打掃乾淨了。', options: ['由於……', '……竟然……', '……永遠……'], clue: '提示：句子開頭先說出原因。數數看有幾個空格。', explain: '答案是「由於……」：大家合作是原因，很快打掃好是結果。' }
        ],
        half: [
          { id: 'pt-yy-h1', front: '由於昨晚太晚睡，', clue: '提示：太晚睡會造成什麼結果？', model: '我今天上課一直打瞌睡。' },
          { id: 'pt-yy-h2', front: '由於颱風要來了，', clue: '提示：颱風要來，會有什麼結果？', model: '學校宣布明天放假。' }
        ],
        whole: [
          { id: 'pt-yy-w1', clue: '提示：先用「由於」說出原因，再說出造成的結果。', model: '由於忘了帶雨傘，我全身都淋溼了。' }
        ] },
      { key: 'yushi', id: 'ys', title: '……於是……', img: 'yushi.png',
        meaning: '先說發生了什麼事，再用「於是」說接著做的事。',
        examples: ['炎帝不忍心看人們受苦，於是決定親自嘗百草。'],
        match: [
          { id: 'pt-ys-m1', img: 'pt-dark.png', front: '天色暗了，', options: ['於是我打開電燈。', '於是我戴上太陽眼鏡。', '於是我去游泳。'], clue: '提示：天暗了，接著會做什麼？', explain: '答案是「於是我打開電燈」：天暗了，接著開燈。' },
          { id: 'pt-ys-m2', img: 'pt-thirsty.png', front: '跑完步好渴，', options: ['於是我喝了一大杯水。', '於是我穿上厚厚的外套。', '於是我倒頭就睡覺。'], clue: '提示：口渴了，接著會做什麼？', explain: '答案是「於是我喝了一大杯水」：口渴了，接著喝水。' },
          { id: 'pt-ys-m3', img: 'pt-rain-umbrella.png', front: '突然下起雨來，', options: ['於是我撐開雨傘。', '於是我去晒衣服。', '於是我脫掉鞋子跑步。'], clue: '提示：下雨了，接著會做什麼？', explain: '答案是「於是我撐開雨傘」：下雨了，接著撐傘。' }
        ],
        conj: [
          { id: 'pt-ys-c1', full: '小狗一直叫，於是爸爸出去看看。', img: 'pt-dog-bark.png', sentence: '小狗一直叫，＿＿爸爸出去看看。', options: ['……於是……', '……永遠……', '……竟然……'], clue: '提示：先發生一件事，接著有人去做另一件事。數數看有幾個空格。', explain: '答案是「……於是……」：小狗叫了，接著爸爸出去看。' },
          { id: 'pt-ys-c2', full: '鉛筆斷了，於是我拿出削鉛筆機。', img: 'pt-sharpen.png', sentence: '鉛筆斷了，＿＿我拿出削鉛筆機。', options: ['……於是……', '……永遠……', '……竟然……'], clue: '提示：先發生一件事，接著有人去做另一件事。數數看有幾個空格。', explain: '答案是「……於是……」：鉛筆斷了，接著拿出削鉛筆機。' },
          { id: 'pt-ys-c3', full: '妹妹跌倒哭了，於是姊姊抱抱她。', img: 'pt-hug.png', sentence: '妹妹跌倒哭了，＿＿姊姊抱抱她。', options: ['……於是……', '……永遠……', '……竟然……'], clue: '提示：先發生一件事，接著有人去做另一件事。數數看有幾個空格。', explain: '答案是「……於是……」：妹妹哭了，接著姊姊抱抱她。' }
        ],
        half: [
          { id: 'pt-ys-h1', front: '玩具丟得滿地都是，', clue: '提示：玩具丟滿地，接著要做什麼？記得要說「於是」。', model: '於是我把它們收進箱子。' },
          { id: 'pt-ys-h2', front: '花盆裡的土乾乾的，', clue: '提示：土乾了，接著要做什麼？記得要說「於是」。', model: '於是我幫花澆水。' }
        ],
        whole: [
          { id: 'pt-ys-w1', clue: '提示：先說發生了什麼事，再用「於是」說接著做的事。', model: '房間太熱了，於是我打開電風扇。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'exaggerate', name: '誇飾', meaning: '故意把事情說得比實際更大、更多或更誇張，讓人印象深刻。', example: '課文說炎帝「踏遍各地山嶺」，讓人感覺他走過的地方多得不得了。',
          show: { sentence: '他渴得可以喝光一整條河。', mark: ['可以喝光一整條河'] },
          yesno: [
            { id: 'rh-ex-y1', sentence: '我累得骨頭都要散掉了。', answer: true, mark: ['骨頭都要散掉了'], clue: '提示：骨頭真的會散掉嗎？', explain: '是誇飾：把很累說得很誇張。' },
            { id: 'rh-ex-y2', sentence: '我走了很久的路，有點累。', answer: false, clue: '提示：這句話有沒有故意說得很誇張？', explain: '不是誇飾：只是照實說出有點累。' }
          ],
          pick: [
            { id: 'rh-ex-p1', options: ['這碗湯辣得我噴出火來。', '這碗湯有一點辣。'], mark: ['噴出火來'], clue: '提示：哪一句故意說得很誇張？人真的會噴火嗎？', explain: '「辣得我噴出火來」是誇飾。' },
            { id: 'rh-ex-p2', options: ['他的書包重得像裝了一座山。', '他的書包裡有很多書。'], mark: ['裝了一座山'], clue: '提示：哪一句故意說得很誇張？', explain: '「重得像裝了一座山」是誇飾。' },
            { id: 'rh-ex-p3', options: ['妹妹的哭聲大得整條街都聽到了。', '妹妹在哭。', '妹妹跌倒了。'], mark: ['整條街都聽到了'], clue: '提示：哪一句故意把聲音說得很誇張？', explain: '「整條街都聽到了」是誇飾。' },
            { id: 'rh-ex-p4', options: ['我餓得可以吞下一頭大象。', '我餓了。', '午餐時間到了。'], mark: ['可以吞下一頭大象'], clue: '提示：人真的能吞下大象嗎？', explain: '「可以吞下一頭大象」是誇飾。' },
            { id: 'rh-ex-p5', options: ['今天熱得連柏油路都要融化了。', '今天很熱。', '今天出太陽。', '我穿短袖。'], mark: ['連柏油路都要融化了'], clue: '提示：哪一句故意說得很誇張？', explain: '「連柏油路都要融化了」是誇飾。' },
            { id: 'rh-ex-p6', options: ['他跑得比火箭還快。', '他跑得很快。', '他在操場跑步。', '他穿了球鞋。'], mark: ['比火箭還快'], clue: '提示：人真的能跑得比火箭快嗎？', explain: '「比火箭還快」是誇飾。' }
          ] },
        { key: 'senses', name: '摹寫', meaning: '把看到、聽到、聞到、嘗到或摸到的感覺仔細寫出來。', example: '課文寫葉子嚼起來有一股清香，還寫葉子鮮脆可口、果實鮮美多汁。',
          show: { sentence: '咬一口蘋果，脆脆的、甜甜的，還有一股清香。', mark: ['脆脆的', '甜甜的', '一股清香'] },
          yesno: [
            { id: 'rh-se-y1', sentence: '剛摘下的草莓酸酸甜甜的。', answer: true, mark: ['酸酸甜甜'], clue: '提示：這句話有沒有寫出嘗到的味道？', explain: '是摹寫：寫出嘗到的酸甜味。' },
            { id: 'rh-se-y2', sentence: '我摘了一顆草莓。', answer: false, clue: '提示：這句話有沒有寫出看到、聽到、聞到或嘗到的感覺？', explain: '不是摹寫：只說做了什麼，沒有寫出感覺。' }
          ],
          pick: [
            { id: 'rh-se-p1', options: ['薄荷葉聞起來涼涼的、香香的。', '這是薄荷葉。'], mark: ['涼涼的', '香香的'], clue: '提示：哪一句寫出聞到的味道？', explain: '「聞起來涼涼的、香香的」是摹寫。' },
            { id: 'rh-se-p2', options: ['生菜咬起來喀滋喀滋響。', '我吃了生菜。'], mark: ['喀滋喀滋'], clue: '提示：哪一句寫出聽到的聲音？', explain: '「喀滋喀滋響」是摹寫：寫出聽到的聲音。' },
            { id: 'rh-se-p3', options: ['山谷裡開滿黃澄澄的小花。', '山谷裡有花。', '我去了山谷。'], mark: ['黃澄澄'], clue: '提示：哪一句寫出看到的顏色？', explain: '「黃澄澄的小花」是摹寫：寫出看到的顏色。' },
            { id: 'rh-se-p4', options: ['苦瓜吃起來苦苦的。', '桌上有苦瓜。', '媽媽買了菜。'], mark: ['苦苦的'], clue: '提示：哪一句寫出嘗到的味道？', explain: '「吃起來苦苦的」是摹寫。' },
            { id: 'rh-se-p5', options: ['樹皮摸起來粗粗的、刺刺的。', '這裡有一棵樹。', '樹長得很高。', '我站在樹下。'], mark: ['粗粗的', '刺刺的'], clue: '提示：哪一句寫出摸到的感覺？', explain: '「摸起來粗粗的、刺刺的」是摹寫。' },
            { id: 'rh-se-p6', options: ['鍋裡的草藥湯咕嘟咕嘟的冒泡。', '媽媽在煮湯。', '鍋子在爐子上。', '湯快好了。'], mark: ['咕嘟咕嘟'], clue: '提示：哪一句寫出聽到的聲音？', explain: '「咕嘟咕嘟的冒泡」是摹寫。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '他笑得嘴巴都快裂到耳朵了。', answer: '誇飾', mark: ['嘴巴都快裂到耳朵了'], clue: '提示：嘴巴真的會裂到耳朵嗎？', explain: '答案是「誇飾」：把笑得很開心說得很誇張。' },
        { id: 'rh2', sentence: '教室裡安靜得連一根針掉下來都聽得到。', answer: '誇飾', mark: ['連一根針掉下來都聽得到'], clue: '提示：這句話有沒有故意說得很誇張？', explain: '答案是「誇飾」：把安靜說得很誇張。' },
        { id: 'rh3', sentence: '烤好的地瓜香噴噴、甜滋滋的。', answer: '摹寫', mark: ['香噴噴', '甜滋滋'], clue: '提示：這句話有沒有寫出聞到、嘗到的感覺？', explain: '答案是「摹寫」：寫出聞到和嘗到的感覺。' },
        { id: 'rh4', sentence: '溪水嘩啦嘩啦的流過石頭。', answer: '摹寫', mark: ['嘩啦嘩啦'], clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '答案是「摹寫」：寫出聽到的水聲。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W12 = d; }
})(this);

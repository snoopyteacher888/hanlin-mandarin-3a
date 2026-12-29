/* 四下（康軒）第 4 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['臺灣的老祖先和現代人', '一位廚師', '一群小學生', '一位農夫'], paras: [2, 7], why: '老祖先用米做出各種糕點，現代人又想出新的米食。' },
      { id: 'wh-shi', key: '事', options: ['介紹不同節日的米食和米食的新變化', '教大家怎麼種稻子', '比賽誰吃得多', '介紹麵包怎麼做'], paras: [3, 6], why: '課文一段一段介紹年節、清明、冬至、端午的米食，還有新的米點心。' },
      { id: 'wh-time', key: '時', options: ['年節、清明、冬至、端午等節日', '只有生日', '只有暑假', '每天早上'], paras: [3, 6], why: '不同的節日，有不同的米食。' },
      { id: 'wh-di', key: '地', options: ['臺灣', '日本', '美國', '月球'], paras: [7, 7], why: '最後一段說，這些米食是臺灣才有的文化。' },
      { id: 'wh-wu', key: '物', options: ['蘿蔔糕、發糕、草仔粿、湯圓、粽子等米食', '麵包和蛋糕', '漢堡和薯條', '水果'], paras: [3, 6], why: '課文介紹了好多用米做的點心。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['草仔粿的綠色外皮加了什麼？它有什麼功用？', '清明節前後，天氣是什麼樣子？'], why: '艾草可以保健身體，清明前後天氣忽冷忽熱，容易生病，所以吃草仔粿，希望身體健康。' },
      qj: { think: ['課文介紹了哪些節日的米食？', '現代人又把米做成了什麼？'], why: '每個節日都有米食，米食和生活分不開；現代人還一直想出新的米點心，讓米食文化傳下去。' }
    },
    talkChoices: {
      k1: { good: ['我最喜歡吃湯圓，因為熱熱的、甜甜的，吃了好溫暖。', '我最喜歡吃肉粽，因為裡面有香香的肉和香菇。'], bad: ['我最喜歡吃蘿蔔糕，我昨天早餐就吃了兩塊喔。', '米是農夫種出來的，因為要晒很多太陽才會長大。'], why: '題目問最喜歡哪種米食、為什麼。「吃了兩塊」沒有說為什麼喜歡；「米是農夫種出來的」沒有說喜歡哪一種。' },
      k2: { good: ['我想做米做的冰淇淋，夏天吃又涼又香。', '我想做米做的餅乾，可以帶去郊遊。'], bad: ['我想發明很好吃的新點心，讓大家都來買。', '我昨天晚餐吃了白飯和荷包蛋。'], why: '題目問想做什麼新點心。「很好吃的新點心」沒有說是什麼；「白飯和荷包蛋」是吃過的，不是新發明。' }
    },
    hanzi: [
      { id: 'h-稻', combo: { layout: 'lr', parts: [['禾', 'm', '稻子'], ['舀', 's', '']] }, char: '稻', zhuyin: 'ㄉㄠˋ', radical: '禾', strokes: 15, words: ['稻米', '稻田'], say: '稻，稻田的稻', cloze: '＿田', img: 'rice-grain.png', options: ['稻', '蹈', '滔', '韜'], clue: '這個字的左邊是禾字旁，右邊是「舀」。', explain: '答案是「稻」；「蹈」的左邊是足字旁，「滔」的左邊是三點水，「韜」的左邊是「韋」。', parts: ['禾', '舀'], story: '左邊是禾字旁，和農作物有關，右邊的「舀」念起來有點像「稻」。種在水田裡、會結出米粒的植物，就是「稻」。', sentence: '秋天的稻田一片金黃。', build: { layout: 'lr', show: ['？', '舀'], answer: '禾', options: ['禾', '足', '氵', '木'], clue: '想一想：會結出米粒的農作物，左邊放什麼部首？' } },
      { id: 'h-米', combo: { type: '象形字', pict: '很久以前，這個字畫的是一顆顆米粒散在穀穗旁邊的樣子，中間一橫像穀穗的梗。' }, char: '米', zhuyin: 'ㄇㄧˇ', radical: '米', strokes: 6, words: ['稻米', '米飯'], say: '米，米飯的米', cloze: '＿飯', img: 'rice-grain.png', options: ['米', '采', '未', '木'], clue: '這個字上面左右各一點，中間一個十字，下面左右各一撇一點。', explain: '答案是「米」；「采」的上面是爪字頭，「未」是兩橫一豎加撇點，「木」上面沒有兩點。', parts: ['丶', '丿', '十', '丿', '丶'], story: '這個字畫的是一顆顆米粒散開的樣子。稻子去殼以後，就是白白的「米」。', sentence: '媽媽煮了一鍋香香的米飯。' },
      { id: 'h-粒', combo: { layout: 'lr', parts: [['米', 'm', '米'], ['立', 's', '']] }, char: '粒', zhuyin: 'ㄌㄧˋ', radical: '米', strokes: 11, words: ['一粒粒', '飯粒'], say: '粒，飯粒的粒', cloze: '飯＿', img: 'grains.png', options: ['粒', '拉', '啦', '垃'], clue: '這個字的左邊是米字旁，右邊是「立」。', explain: '答案是「粒」；「拉」的左邊是提手旁，「啦」的左邊是口字旁，「垃」的左邊是土字旁。', parts: ['米', '立'], story: '左邊是米字旁，右邊的「立」念起來像「粒」。像米一樣一顆一顆小小的東西，就叫「粒」。', sentence: '弟弟的臉上黏著一顆飯粒。', build: { layout: 'lr', show: ['？', '立'], answer: '米', options: ['米', '扌', '口', '土'], clue: '想一想：一顆一顆小小的，像什麼？左邊放這個部首。' } },
      { id: 'h-蘿', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['羅', 's', '']] }, char: '蘿', zhuyin: 'ㄌㄨㄛˊ', radical: '艸', strokes: 23, words: ['蘿蔔', '紅蘿蔔'], say: '蘿，紅蘿蔔的蘿', cloze: '紅＿蔔', img: 'radish-cake.png', options: ['蘿', '羅', '邏', '籮'], clue: '這個字的上面是草字頭，下面是「羅」。', explain: '答案是「蘿」；「羅」的上面沒有草字頭，「邏」的外面是「辶」，「籮」的上面是竹字頭。', parts: ['艹', '羅'], story: '上面是草字頭，和植物有關，下面的「羅」念起來像「蘿」。長在土裡、根可以吃的蔬菜，叫「蘿蔔」。', sentence: '兔子最喜歡吃紅蘿蔔。', build: { layout: 'tb', show: ['？', '羅'], answer: '艹', options: ['艹', '竹', '辶', '雨'], clue: '想一想：蘿蔔是一種植物，上面放什麼部首？' } },
      { id: 'h-蔔', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['匐', 's', '']] }, char: '蔔', zhuyin: 'ㄅㄛ˙', radical: '艸', strokes: 15, words: ['蘿蔔', '蘿蔔糕'], say: '蔔，蘿蔔糕的蔔', cloze: '蘿＿糕', img: 'radish-cake.png', options: ['蔔', '富', '福', '匐'], clue: '這個字的上面是草字頭，下面是「匐」。', explain: '答案是「蔔」；「富」的上面是寶蓋頭，「福」的左邊是示字旁，「匐」的上面沒有草字頭。', parts: ['艹', '勹', '畐'], story: '上面是草字頭，和植物有關，下面念起來有點像「蔔」。和「蘿」連在一起，就是可以吃的「蘿蔔」。', sentence: '奶奶用白蘿蔔煮湯。', build: { layout: 'tb', show: ['？', '匐'], answer: '艹', options: ['艹', '宀', '竹', '雨'], clue: '想一想：蘿蔔是一種植物，上面放什麼部首？' } },
      { id: 'h-漿', combo: { layout: 'tb', parts: [['將', 's', ''], ['水', 'm', '水']] }, char: '漿', zhuyin: 'ㄐㄧㄤ', radical: '水', strokes: 15, words: ['米漿', '豆漿'], say: '漿，豆漿的漿', cloze: '豆＿', img: 'rice-milk.png', options: ['漿', '獎', '醬', '將'], clue: '這個字的上面是「將」，下面是「水」。', explain: '答案是「漿」；「獎」的下面是「大」，「醬」的下面是「酉」，「將」的下面沒有東西。', parts: ['將', '水'], story: '上面的「將」念起來像「漿」，下面是「水」。把豆子或米加水磨成濃濃的汁，就是「漿」。', sentence: '早餐我喝了一杯熱豆漿。', build: { layout: 'tb', show: ['將', '？'], answer: '水', options: ['水', '大', '酉', '木'], clue: '想一想：濃濃的汁和什麼有關？下面放這個部首。' } },
      { id: 'h-蒸', combo: { layout: 'tb', parts: [['艹', 's', ''], ['烝', 'm', '火氣往上']] }, char: '蒸', zhuyin: 'ㄓㄥ', radical: '艸', strokes: 14, words: ['蒸熟', '蒸籠'], say: '蒸，蒸籠的蒸', cloze: '＿籠', img: 'steam.png', options: ['蒸', '烝', '丞', '燕'], clue: '這個字的上面是草字頭，下面是「烝」。', explain: '答案是「蒸」；「烝」的上面沒有草字頭，「丞」的下面沒有四點，「燕」的上面是「廿」。', parts: ['艹', '丞', '灬'], story: '下面的「烝」有火氣往上冒的意思，最下面四點就是火。用熱熱的水氣把食物弄熟，就是「蒸」。', sentence: '蒸籠裡的包子冒著白煙。' },
      { id: 'h-鹹', combo: { layout: 'lr', parts: [['鹵', 'm', '鹽'], ['咸', 's', '']] }, char: '鹹', zhuyin: 'ㄒㄧㄢˊ', radical: '鹵', strokes: 20, words: ['鹹湯', '鹹味'], say: '鹹，鹹味的鹹', cloze: '＿味', img: 'salty-soup.png', options: ['鹹', '喊', '減', '感'], clue: '這個字的左邊是「鹵」，右邊是「咸」。', explain: '答案是「鹹」；「喊」的左邊是口字旁，「減」的左邊是兩點水，「感」的下面是「心」。', parts: ['鹵', '咸'], story: '左邊的「鹵」是鹽，右邊的「咸」念起來像「鹹」。像鹽的味道，就是「鹹」。', sentence: '海水喝起來有鹹味。', build: { layout: 'lr', show: ['？', '咸'], answer: '鹵', options: ['鹵', '口', '冫', '心'], clue: '想一想：鹹鹹的味道和鹽有關，左邊放什麼？' } },
      { id: 'h-財', combo: { layout: 'lr', parts: [['貝', 'm', '錢'], ['才', 's', '']] }, char: '財', zhuyin: 'ㄘㄞˊ', radical: '貝', strokes: 10, words: ['發財', '財富'], say: '財，財富的財', cloze: '＿富', img: 'get-rich.png', options: ['財', '材', '閉', '才'], clue: '這個字的左邊是貝字旁，右邊是「才」。', explain: '答案是「財」；「材」的左邊是木字旁，「閉」的外面是「門」，「才」的左邊沒有東西。', parts: ['貝', '才'], story: '左邊是貝字旁，很久以前人們用貝殼當錢，右邊的「才」念起來像「財」。很多錢和寶物，就是「財」。', sentence: '知識是一生最大的財富。', build: { layout: 'lr', show: ['？', '才'], answer: '貝', options: ['貝', '木', '門', '亻'], clue: '想一想：很久以前用什麼當錢？左邊放這個部首。' } },
      { id: 'h-粿', combo: { layout: 'lr', parts: [['米', 'm', '米'], ['果', 's', '']] }, char: '粿', zhuyin: 'ㄍㄨㄛˇ', radical: '米', strokes: 14, words: ['草仔粿', '紅龜粿'], say: '粿，紅龜粿的粿', cloze: '紅龜＿', img: 'caozai-guo.png', options: ['粿', '棵', '顆', '課'], clue: '這個字的左邊是米字旁，右邊是「果」。', explain: '答案是「粿」；「棵」的左邊是木字旁，「顆」的右邊是「頁」，「課」的左邊是言字旁。', parts: ['米', '果'], story: '左邊是米字旁，和米有關，右邊的「果」念起來像「粿」。用米磨成漿做成的點心，就叫「粿」。', sentence: '阿嬤拜拜時準備了紅龜粿。', build: { layout: 'lr', show: ['？', '果'], answer: '米', options: ['米', '木', '言', '頁'], clue: '想一想：粿是用什麼做的？左邊放這個部首。' } },
      { id: 'h-艾', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['乂', 's', '']] }, char: '艾', zhuyin: 'ㄞˋ', radical: '艸', strokes: 6, words: ['艾草', '方興未艾'], say: '艾，艾草的艾', cloze: '＿草', img: 'mugwort.png', options: ['艾', '文', '芋', '花'], clue: '這個字的上面是草字頭，下面像一個叉叉。', explain: '答案是「艾」；「文」的上面是一點一橫，「芋」的下面是「于」，「花」的下面是「化」。', parts: ['艹', '乂'], story: '上面是草字頭，和植物有關，下面像一個叉叉。有特別香味、可以做草仔粿的植物，叫「艾草」。', sentence: '端午節時，家家戶戶在門口掛艾草。', build: { layout: 'tb', show: ['？', '乂'], answer: '艹', options: ['艹', '亠', '宀', '竹'], clue: '想一想：艾是一種植物，上面放什麼部首？' } },
      { id: 'h-康', combo: { type: '形聲字', pict: '外面是「广」，像有屋頂的房子；裡面念起來像「康」。住在房子裡平平安安、身體好，就是「康」。' }, char: '康', zhuyin: 'ㄎㄤ', radical: '广', strokes: 11, words: ['健康', '康復'], say: '康，康復的康', cloze: '＿復', img: 'healthy.png', options: ['康', '庚', '廉', '唐'], clue: '這個字的外面是「广」，裡面下面像「水」。', explain: '答案是「康」；「庚」的下面沒有像「水」的部分，「廉」的裡面是「兼」，「唐」的下面是「口」。', parts: ['广', '隶'], story: '外面是「广」，像屋頂，裡面念起來像「康」。身體好、平平安安，就是「健康」；病好了叫「康復」。', sentence: '爺爺開完刀，已經康復出院了。' },
      { id: 'h-粽', combo: { layout: 'lr', parts: [['米', 'm', '米'], ['宗', 's', '']] }, char: '粽', zhuyin: 'ㄗㄨㄥˋ', radical: '米', strokes: 14, words: ['粽子', '肉粽'], say: '粽，肉粽的粽', cloze: '肉＿', img: 'zongzi.png', options: ['粽', '綜', '棕', '踪'], clue: '這個字的左邊是米字旁，右邊是「宗」。', explain: '答案是「粽」；「綜」的左邊是糸字旁，「棕」的左邊是木字旁，「踪」的左邊是足字旁。', parts: ['米', '宗'], story: '左邊是米字旁，和米有關，右邊的「宗」念起來像「粽」。用葉子包著糯米煮的食物，就是「粽子」。', sentence: '端午節我們一起包肉粽。', build: { layout: 'lr', show: ['？', '宗'], answer: '米', options: ['米', '糸', '木', '足'], clue: '想一想：粽子是用什麼包的？左邊放這個部首。' } },
      { id: 'h-推', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['隹', 's', '']] }, char: '推', zhuyin: 'ㄊㄨㄟ', radical: '手', strokes: 11, words: ['推陳出新', '推動'], say: '推，推動的推', cloze: '＿動', img: 'innovate.png', options: ['推', '堆', '誰', '錐'], clue: '這個字的左邊是提手旁，右邊是「隹」。', explain: '答案是「推」；「堆」的左邊是土字旁，「誰」的左邊是言字旁，「錐」的左邊是金字旁。', parts: ['扌', '隹'], story: '左邊是提手旁，和手的動作有關，右邊的「隹」念起來有點像「推」。用手把東西往前送，就是「推」。', sentence: '我們一起推動校園環保活動。', build: { layout: 'lr', show: ['？', '隹'], answer: '扌', options: ['扌', '土', '言', '金'], clue: '想一想：用手往前送，左邊放什麼部首？' } },
      { id: 'h-陳', combo: { layout: 'lr', parts: [['阝', 'm', '土堆'], ['東', 's', '']] }, char: '陳', zhuyin: 'ㄔㄣˊ', radical: '阜', strokes: 11, words: ['推陳出新', '陳列'], say: '陳，陳列的陳', cloze: '＿列', img: 'innovate.png', options: ['陳', '凍', '棟', '練'], clue: '這個字的左邊是阜字旁，右邊是「東」。', explain: '答案是「陳」；「凍」的左邊是兩點水，「棟」的左邊是木字旁，「練」的右邊是「柬」。', parts: ['阝', '東'], story: '左邊是阜字旁，像一層層的土堆，右邊是「東」。把東西一排一排擺出來，叫「陳列」；放很久的、舊的東西，也叫「陳」。', sentence: '博物館裡陳列著古代的碗。', build: { layout: 'lr', show: ['？', '東'], answer: '阝', options: ['阝', '冫', '木', '糸'], clue: '想一想：像一層層土堆的部首，放在左邊是什麼？' } }
    ],
    vocab: [
      { id: 'v-稻米', cloze: true, clozeOptions: ['稻米', '麵粉', '石頭', '沙子'], word: '稻米', meaning: '去掉殼以後的白色顆粒，煮熟就是飯。', example: '池上種的＿＿又香又好吃。', img: 'rice-grain.png', options: ['稻米', '艾草', '巧思', '發財'] },
      { id: 'v-收成', cloze: true, clozeOptions: ['收成', '播種', '澆水', '睡覺'], word: '收成', meaning: '農作物熟了以後，把它們割下來、採回家。', example: '今年的西瓜大＿＿，每顆都又大又甜。', img: 'harvest.png', options: ['收成', '應景', '米漿', '好彩頭'] },
      { id: 'v-一粒粒', cloze: true, clozeOptions: ['一粒粒', '一條條', '一張張', '一片片'], word: '一粒粒', meaning: '很多顆，小小的、圓圓的，數也數不完。', example: '碗裡＿＿＿白米飯，看起來好香。', img: 'grains.png', options: ['一粒粒', '五花八門', '健康', '粽子'] },
      { id: 'v-溫飽', cloze: true, clozeOptions: ['溫飽', '寒冷', '飢餓', '生病'], word: '溫飽', meaning: '穿得暖、吃得夠。', example: '爸爸努力工作，讓全家人都能＿＿。', img: 'warm-fed.png', options: ['溫飽', '推陳出新', '鹹湯', '艾草'] },
      { id: 'v-息息相關', cloze: true, clozeOptions: ['息息相關', '毫不相干', '五花八門', '應有盡有'], word: '息息相關', meaning: '彼此連在一起，會影響對方，分不開。', example: '天氣好不好，和農夫的收成＿＿＿＿。', img: 'connected.png', options: ['息息相關', '應有盡有', '蒸熟', '巧思'] },
      { id: 'v-蘿蔔糕', cloze: true, clozeOptions: ['蘿蔔糕', '冰淇淋', '巧克力', '漢堡'], word: '蘿蔔糕', meaning: '用米磨成的汁加上切細的白色根菜，蒸出來的點心。', example: '早餐店的煎＿＿＿，外面脆脆、裡面軟軟。', img: 'radish-cake.png', options: ['蘿蔔糕', '粽子', '溫飽', '收成'] },
      { id: 'v-米漿', cloze: true, clozeOptions: ['米漿', '汽水', '咖啡', '果汁'], word: '米漿', meaning: '把白白的穀粒加水磨成的汁。', example: '早上喝一杯溫溫的＿＿，好舒服。', img: 'rice-milk.png', options: ['米漿', '巧思', '發財', '一粒粒'] },
      { id: 'v-蒸熟', cloze: true, clozeOptions: ['蒸熟', '冰凍', '曬乾', '弄丟'], word: '蒸熟', meaning: '用滾水冒出的熱氣把食物弄到可以吃。', example: '把包子放進蒸籠，十分鐘就能＿＿。', img: 'steam.png', options: ['蒸熟', '好彩頭', '應景', '息息相關'] },
      { id: 'v-鹹湯', cloze: true, clozeOptions: ['鹹湯', '冰水', '果汁', '甜湯'], word: '鹹湯', meaning: '加了鹽、味道不甜，可以喝的料理。', example: '冬天喝一碗熱熱的＿＿，身體都暖起來了。', img: 'salty-soup.png', options: ['鹹湯', '稻米', '健康', '五花八門'] },
      { id: 'v-發財', cloze: true, clozeOptions: ['發財', '生病', '迷路', '跌倒'], word: '發財', meaning: '賺到很多錢。', example: '過年時，大家互相說「恭喜＿＿」。', img: 'get-rich.png', options: ['發財', '溫飽', '米漿', '草仔粿'] },
      { id: 'v-好彩頭', cloze: true, clozeOptions: ['好彩頭', '壞消息', '大麻煩', '臭味道'], word: '好彩頭', meaning: '吉利的開始，代表運氣會很棒。', example: '新年第一天就撿到紅包，真是＿＿＿！', img: 'good-luck.png', options: ['好彩頭', '應有盡有', '蒸熟', '稻米'] },
      { id: 'v-草仔粿', cloze: true, clozeOptions: ['草仔粿', '巧克力', '洋芋片', '漢堡'], word: '草仔粿', meaning: '用綠色的植物和米做成，包著餡料的點心，常在清明節吃。', example: '清明節，阿嬤做了綠色的＿＿＿給我們吃。', img: 'caozai-guo.png', options: ['草仔粿', '蘿蔔糕', '巧思', '收成'] },
      { id: 'v-艾草', cloze: true, clozeOptions: ['艾草', '玫瑰', '仙人掌', '竹子'], word: '艾草', meaning: '葉子有特別香味的植物，可以做點心，也能驅蚊。', example: '端午節，門口掛著一把香香的＿＿。', img: 'mugwort.png', options: ['艾草', '溫飽', '一粒粒', '發財'] },
      { id: 'v-健康', cloze: true, clozeOptions: ['健康', '生病', '懶散', '受傷'], word: '健康', meaning: '身體好，沒有生病。', example: '多吃蔬菜、多運動，身體才會＿＿。', img: 'healthy.png', options: ['健康', '應景', '好彩頭', '米漿'] },
      { id: 'v-應景', cloze: true, clozeOptions: ['應景', '生氣', '迷路', '睡覺'], word: '應景', meaning: '配合節日或季節，做那時候大家常做的事。', example: '中秋節到了，我們買了月餅來＿＿。', img: 'festive.png', options: ['應景', '鹹湯', '五花八門', '稻米'] },
      { id: 'v-粽子', cloze: true, clozeOptions: ['粽子', '月餅', '湯圓', '年糕'], word: '粽子', meaning: '用竹葉包著糯米綁起來煮的食物，端午節吃。', example: '端午節，奶奶包了好多＿＿。', img: 'zongzi.png', options: ['粽子', '草仔粿', '收成', '巧思'] },
      { id: 'v-五花八門', cloze: true, clozeOptions: ['五花八門', '一模一樣', '息息相關', '溫飽'], word: '五花八門', meaning: '種類很多，變化很大。', example: '夜市的小吃＿＿＿＿，讓人看得眼花撩亂。', img: 'variety.png', options: ['五花八門', '息息相關', '艾草', '蒸熟'] },
      { id: 'v-應有盡有', cloze: true, clozeOptions: ['應有盡有', '空空蕩蕩', '一無所有', '寥寥無幾'], word: '應有盡有', meaning: '想要的全部都找得到。', example: '這家文具店＿＿＿＿，什麼筆都買得到。', img: 'everything.png', options: ['應有盡有', '好彩頭', '健康', '粽子'] },
      { id: 'v-推陳出新', cloze: true, clozeOptions: ['推陳出新', '一成不變', '應有盡有', '息息相關'], word: '推陳出新', meaning: '去掉老舊的，創造不一樣的東西。', example: '這家麵包店常常＿＿＿＿，每個月都有新口味。', img: 'innovate.png', options: ['推陳出新', '五花八門', '收成', '米漿'] },
      { id: 'v-巧思', cloze: true, clozeOptions: ['巧思', '灰塵', '垃圾', '噪音'], word: '巧思', meaning: '聰明、特別的想法。', example: '她用紙盒做了一個小城堡，充滿＿＿。', img: 'clever-idea.png', options: ['巧思', '發財', '蘿蔔糕', '溫飽'] }
    ],
    charwords: [
      { id: 'cw-稻', char: '稻', img: 'cw-paddy.png', charMeaning: '會結出米的植物。', word: '稻田', meaning: '種稻子的田。', example: '火車窗外是一大片綠色的＿＿。', options: ['稻田', '米飯', '豆漿', '財富'] },
      { id: 'cw-米', char: '米', img: 'cw-rice-bowl.png', charMeaning: '稻子去殼後的顆粒。', word: '米飯', meaning: '用米煮熟的飯。', example: '我吃了兩碗香香的＿＿。', options: ['米飯', '稻田', '蒸籠', '康復'] },
      { id: 'cw-粒', char: '粒', img: 'cw-rice-on-face.png', charMeaning: '小小一顆。', word: '飯粒', meaning: '一顆一顆的飯。', example: '吃飯要把碗裡的＿＿吃乾淨。', options: ['飯粒', '鹹味', '推動', '陳列'] },
      { id: 'cw-蘿', char: '蘿', img: 'cw-carrot.png', charMeaning: '蘿蔔的蘿。', word: '紅蘿蔔', meaning: '紅橘色、長長的蘿蔔。', example: '小兔子抱著一根＿＿＿。', options: ['紅蘿蔔', '白蘿蔔', '紅龜粿', '艾草茶'] },
      { id: 'cw-蔔', char: '蔔', img: 'cw-white-radish.png', charMeaning: '蘿蔔的蔔。', word: '白蘿蔔', meaning: '白色、粗粗的蘿蔔，可以煮湯。', example: '媽媽用＿＿＿煮了一鍋排骨湯。', options: ['白蘿蔔', '紅蘿蔔', '艾草茶', '紅龜粿'] },
      { id: 'cw-漿', char: '漿', img: 'cw-soy-milk.png', charMeaning: '濃濃的汁。', word: '豆漿', meaning: '黃豆加水磨成的飲料。', example: '早餐我喝了一杯熱＿＿。', options: ['豆漿', '飯粒', '稻田', '肉粽'] },
      { id: 'cw-蒸', char: '蒸', img: 'cw-steamer.png', charMeaning: '用熱氣弄熟。', word: '蒸籠', meaning: '用竹子做的、用來蒸食物的器具。', example: '打開＿＿，熱騰騰的包子冒出白煙。', options: ['蒸籠', '財富', '陳列', '米飯'] },
      { id: 'cw-鹹', char: '鹹', img: 'cw-sea-salt.png', charMeaning: '像鹽的味道。', word: '鹹味', meaning: '像鹽一樣的味道。', example: '海水有＿＿，不能直接喝。', options: ['鹹味', '豆漿', '康復', '推動'] },
      { id: 'cw-財', char: '財', img: 'cw-treasure.png', charMeaning: '錢和寶物。', word: '財富', meaning: '很多錢和值錢的東西。', example: '知識是一輩子用不完的＿＿。', options: ['財富', '蒸籠', '飯粒', '肉粽'] },
      { id: 'cw-粿', char: '粿', img: 'cw-red-turtle.png', charMeaning: '米做的點心。', word: '紅龜粿', meaning: '紅色、做成烏龜形狀的米點心。', example: '阿嬤拜拜時準備了＿＿＿。', options: ['紅龜粿', '紅蘿蔔', '白蘿蔔', '艾草茶'] },
      { id: 'cw-艾', char: '艾', img: 'cw-mugwort-tea.png', charMeaning: '一種有香味的植物。', word: '艾草茶', meaning: '用艾草煮成的茶。', example: '奶奶煮了一壺香香的＿＿＿。', options: ['艾草茶', '紅龜粿', '紅蘿蔔', '白蘿蔔'] },
      { id: 'cw-康', char: '康', img: 'cw-recover.png', charMeaning: '身體好、平安。', word: '康復', meaning: '生病或受傷以後，身體好起來了。', example: '祝你早日＿＿，回學校跟我們一起玩。', options: ['康復', '陳列', '鹹味', '稻田'] },
      { id: 'cw-粽', char: '粽', img: 'cw-meat-zongzi.png', charMeaning: '葉子包米的食物。', word: '肉粽', meaning: '裡面包著肉的粽子。', example: '端午節，我吃了一顆好大的＿＿。', options: ['肉粽', '米飯', '豆漿', '財富'] },
      { id: 'cw-推', char: '推', img: 'cw-push-campaign.png', charMeaning: '往前送。', word: '推動', meaning: '用力讓事情往前進行。', example: '班長＿＿垃圾分類，大家都一起做。', options: ['推動', '康復', '飯粒', '蒸籠'] },
      { id: 'cw-陳', char: '陳', img: 'cw-display.png', charMeaning: '擺出來；舊的。', word: '陳列', meaning: '把東西一排一排擺出來給人看。', example: '櫥窗裡＿＿著漂亮的蛋糕。', options: ['陳列', '推動', '鹹味', '米飯'] }
    ],
    idioms: [
      { id: 'i-蒸蒸日上', situationImg: 'id-shop-grows.png',
        anim: {
          fix: { bg: 'park', a: { c1: ['👧', 84, 66, 12], c2: ['👦', 94, 66, 12], boss: ['👨', 28, 62, 15], shop: ['🏪', 60, 64, 18], coin: ['💰', 60, 26, 12] }, s: { 1: [['in', 'boss'], ['in', 'shop'], ['shine', 'shop']], 2: [['bow', 'boss'], ['mood', 'boss', 'happy']], 3: [['in', 'coin'], ['grow', 'shop'], ['in', 'c1'], ['in', 'c2'], ['jump', 'boss']] }, at: { shop: [60, 64] } },
          bg: 'home', a: { boss: ['👨', 30, 60, 15], shop: ['🏪', 65, 58, 18], coin: ['💰', 65, 28, 12] },
          s: [['叔叔開了一家小店。', [['in', 'boss'], ['pop', 'shop']]],
            ['他每天認真做生意。', [['bob', 'boss']]],
            ['客人越來越多，生意一天比一天好。', [['grow', 'shop'], ['pop', 'coin'], ['jump', 'boss']]]] },
        idiom: '蒸蒸日上', char: '蒸', meaning: '像熱氣往上冒一樣，一天比一天更好。', example: '這家麵店東西好吃，生意蒸蒸日上。', situation: '叔叔每天認真做生意，客人越來越多，生意一天比一天好。',
        fill: { options: ['老闆用心經營，餐廳的生意＿＿＿＿。', '這家店東西不好吃，客人越來越少，真是＿＿＿＿。'], clue: '提示：哪一句是說一天比一天更好？', explain: '第一句用得對：生意越來越好。第二句越來越差，正好相反。' } },
      { id: 'i-勞民傷財', situationImg: 'id-waste.png',
        anim: {
          fix: { a: { w2: ['👷', 13, 60, 13], w3: ['👷', 86, 60, 13] }, s: { 1: [['pop', 'wall'], ['bob', 'worker'], ['bob', 'w2'], ['bob', 'w3']], 3: [['bow', 'worker'], ['bow', 'w2'], ['bow', 'w3'], ['pop', 'money']] } },
          bg: 'park', a: { worker: ['👷', 30, 60, 15], wall: ['🧱', 60, 62, 15], money: ['💸', 60, 28, 12] },
          s: [['工人辛苦的蓋了一面牆。', [['in', 'worker'], ['pop', 'wall']]],
            ['沒多久，又要把它拆掉重蓋。', [['shake', 'wall'], ['fall', 'wall']]],
            ['大家累得要命，錢也花光了。', [['bow', 'worker'], ['pop', 'money']]]] },
        idiom: '勞民傷財', char: '財', meaning: '讓大家很辛苦，又浪費很多錢。', example: '馬路挖了又補、補了又挖，真是勞民傷財。', situation: '工人辛苦蓋好牆，又要拆掉重蓋，大家好累，錢也浪費了。',
        fill: { options: ['花很多錢辦一場沒人來的活動，真是＿＿＿＿。', '大家一起動手，很快就做好了，又省錢，真是＿＿＿＿。'], clue: '提示：哪一句是說讓人辛苦又浪費錢？', explain: '第一句用得對：花了錢又沒人來。第二句又快又省錢，正好相反。' } },
      { id: 'i-方興未艾', situationImg: 'id-popular-trend.png',
        anim: {
          fix: { a: { bike: ['🚲', 25, 80, 19], b2: ['🚲', 50, 80, 19], b3: ['🚲', 75, 80, 19] }, at: { k1: [25, 52], k2: [50, 52], k3: [75, 52] }, s: { 1: [['in', 'k1'], ['in', 'bike']], 2: [['in', 'k2'], ['in', 'b2'], ['in', 'k3'], ['in', 'b3']] } },
          bg: 'park', a: { k1: ['🧒', 25, 62, 14], k2: ['👧', 50, 62, 14], k3: ['👦', 75, 62, 14], bike: ['🚲', 50, 35, 13] },
          s: [['一開始，只有一個人騎腳踏車。', [['in', 'k1'], ['pop', 'bike']]],
            ['後來，越來越多人一起騎。', [['in', 'k2'], ['in', 'k3']]],
            ['大家騎得正開心，還沒有要停下來。', [['jump', 'k1'], ['jump', 'k2'], ['jump', 'k3']]]] },
        idiom: '方興未艾', char: '艾', meaning: '事情正在熱烈的發展，還沒有停下來。', example: '騎腳踏車運動方興未艾，假日河堤上都是車友。', situation: '騎腳踏車的人越來越多，大家正騎得開心，一點也沒有要停。',
        fill: { options: ['學寫程式的熱潮＿＿＿＿，好多小朋友都在學。', '這個遊戲早就沒人玩了，真是＿＿＿＿。'], clue: '提示：哪一句是說正在熱烈發展？', explain: '第一句用得對：好多人正在學。第二句已經沒人玩了，正好相反。' } },
      { id: 'i-期期艾艾', situationImg: 'id-stammer.png',
        anim: { bg: 'school', a: { kid: ['😳', 45, 60, 15], bubble: ['💬', 62, 32, 12], sweat: ['💦', 58, 45, 10] },
          s: [['輪到他上臺說話。', [['in', 'kid']]],
            ['他很緊張，話說得斷斷續續。', [['pop', 'bubble'], ['shake', 'kid']]],
            ['「我……我……」半天說不清楚。', [['pop', 'sweat'], ['wig', 'kid']]]] },
        idiom: '期期艾艾', char: '艾', meaning: '說話結結巴巴、不流利的樣子。', example: '他太緊張了，上臺時期期艾艾的說不出話。', situation: '輪到他上臺，他很緊張，「我……我……」半天說不清楚。',
        fill: { options: ['被老師點到名，他＿＿＿＿的答不出來。', '她說話又快又清楚，一點也不＿＿＿＿。'], clue: '提示：哪一句是說話結結巴巴？', explain: '第一句用得對：緊張得說不出話。第二句說話又快又清楚，正好相反。' } },
      { id: 'i-康莊大道', situationImg: 'id-wide-road.png',
        anim: {
          fix: { a: { k2: ['👧', 40, 55, 12], k3: ['👦', 24, 55, 12] }, s: { 2: [['mv', 'car', [62, 84, 1200]]], 3: [['mv', 'kid', [78, 55, 1200]], ['mv', 'k2', [62, 55, 1200]], ['mv', 'k3', [46, 55, 1200]]] } },
          bg: 'park', a: { car: ['🚗', 20, 70, 13], sun: ['☀️', 78, 18, 13], kid: ['🧒', 55, 55, 14] },
          s: [['前面是一條又寬又平的大路。', [['in', 'car'], ['pop', 'sun']]],
            ['車子順順的往前開。', [['bob', 'car']]],
            ['大家開開心心的往前走。', [['jump', 'kid']]]] },
        idiom: '康莊大道', char: '康', meaning: '又寬又平的大路，也比喻順利、光明的前途。', example: '只要努力學習，就能走上成功的康莊大道。', situation: '前面是一條又寬又平的大路，車子順順的往前開。',
        fill: { options: ['只要肯努力，未來就是一條＿＿＿＿。', '這條小路又窄又滿是石頭，真是＿＿＿＿。'], clue: '提示：哪一句是說又寬又平、很光明的路？', explain: '第一句用得對：努力就有光明的前途。第二句又窄又亂，正好相反。' } },
      { id: 'i-順水推舟', situationImg: 'id-go-with-flow.png',
        anim: {
          fix: { s: { 2: [['bow', 'kid'], ['mv', 'boat', [54, 70, 1200]], ['mv', 'kid', [54, 52, 1200]]], 3: [['mv', 'boat', [78, 70, 1200]], ['mv', 'kid', [78, 52, 1200]]] }, a: { boat: ['⛵', 30, 70, 17] }, at: { kid: [30, 52], wave: [80, 78] } },
          bg: 'sea', a: { boat: ['🛶', 30, 62, 14], kid: ['🧒', 30, 50, 12], wave: ['🌊', 70, 70, 13] },
          s: [['小船在河上，水往前流。', [['in', 'boat'], ['in', 'wave']]],
            ['他輕輕一推，船就跟著水往前走。', [['bob', 'kid'], ['wig', 'boat']]],
            ['一點也不費力，船跑得好快。', [['spin', 'wave'], ['jump', 'kid']]]] },
        idiom: '順水推舟', char: '推', meaning: '順著水流推船，比喻順著情勢做事，很省力。', example: '大家都想去動物園，老師就順水推舟，把校外教學辦在那裡。', situation: '水往前流，他輕輕一推，船就跟著往前走，一點也不費力。',
        fill: { options: ['弟弟正好想學游泳，媽媽就＿＿＿＿幫他報名。', '大家都不想去，他偏偏要硬拉大家去，真是＿＿＿＿。'], clue: '提示：哪一句是說順著情況做事？', explain: '第一句用得對：順著弟弟的想法報名。第二句硬拉大家，正好相反。' } }
    ],
    fix: [
      { id: 'fx-稻', char: '稻', wrong: '蹈', sentence: '秋天的稻田金黃一片。', options: ['稻', '蹈', '滔'], clue: '這裡是說種米的田，想一想，哪一個字的左邊是禾字旁？', explain: '要改成「稻」。種米的田是「稻田」；「蹈」是舞蹈的蹈。' },
      { id: 'fx-米', char: '米', wrong: '木', sentence: '我最喜歡吃米飯。', options: ['米', '木', '未'], clue: '這裡是說煮熟的飯，想一想，哪一個字的上面有兩點？', explain: '要改成「米」。煮熟的飯是「米飯」；「木」是樹木的木。' },
      { id: 'fx-粒', char: '粒', wrong: '拉', sentence: '地上掉了一顆飯粒。', options: ['粒', '拉', '垃'], clue: '這裡是說一顆一顆的飯，想一想，哪一個字的左邊是米字旁？', explain: '要改成「粒」。一顆飯是「飯粒」；「拉」是拉門的拉。' },
      { id: 'fx-蘿', char: '蘿', wrong: '羅', sentence: '小兔子愛吃紅蘿蔔。', options: ['蘿', '羅', '籮'], clue: '這裡是說一種蔬菜，想一想，哪一個字的上面是草字頭？', explain: '要改成「蘿」。蔬菜是「紅蘿蔔」；「羅」是一個姓。' },
      { id: 'fx-蔔', char: '蔔', wrong: '富', sentence: '媽媽煎了蘿蔔糕當早餐。', options: ['蔔', '富', '福'], clue: '這裡是說白色根菜做的點心，想一想，哪一個字的上面是草字頭？', explain: '要改成「蔔」。蘿蔔做的點心是「蘿蔔糕」；「富」是富有的富。' },
      { id: 'fx-漿', char: '漿', wrong: '獎', sentence: '我喝了一杯熱豆漿。', options: ['漿', '獎', '醬'], clue: '這裡是說黃豆磨成的飲料，想一想，哪一個字的下面是「水」？', explain: '要改成「漿」。黃豆磨成的飲料是「豆漿」；「獎」是得獎的獎。' },
      { id: 'fx-蒸', char: '蒸', wrong: '燕', sentence: '包子放進蒸籠裡。', options: ['蒸', '燕', '丞'], clue: '這裡是說用熱氣煮食物的器具，想一想，哪一個字的上面是草字頭？', explain: '要改成「蒸」。蒸食物的器具是「蒸籠」；「燕」是燕子的燕。' },
      { id: 'fx-鹹', char: '鹹', wrong: '喊', sentence: '這碗湯太鹹了。', options: ['鹹', '喊', '減'], clue: '這裡是說像鹽的味道，想一想，哪一個字的左邊是「鹵」？', explain: '要改成「鹹」。像鹽的味道是「鹹」；「喊」是大喊的喊。' },
      { id: 'fx-財', char: '財', wrong: '材', sentence: '書是最好的財富。', options: ['財', '材', '才'], clue: '這裡是說很多錢和寶物，想一想，哪一個字的左邊是貝字旁？', explain: '要改成「財」。錢和寶物是「財富」；「材」是木材的材。' },
      { id: 'fx-粿', char: '粿', wrong: '棵', sentence: '清明節要吃草仔粿。', options: ['粿', '棵', '顆'], clue: '這裡是說米做的點心，想一想，哪一個字的左邊是米字旁？', explain: '要改成「粿」。米做的點心是「粿」；「棵」是一棵樹的棵。' },
      { id: 'fx-艾', char: '艾', wrong: '文', sentence: '門口掛著香香的艾草。', options: ['艾', '文', '芋'], clue: '這裡是說一種有香味的植物，想一想，哪一個字的上面是草字頭、下面像叉叉？', explain: '要改成「艾」。有香味的植物是「艾草」；「文」是作文的文。' },
      { id: 'fx-康', char: '康', wrong: '唐', sentence: '祝你早日康復。', options: ['康', '唐', '庚'], clue: '這裡是說身體好起來，想一想，哪一個字的裡面下面像「水」？', explain: '要改成「康」。身體好起來是「康復」；「唐」是唐朝的唐。' },
      { id: 'fx-粽', char: '粽', wrong: '棕', sentence: '端午節吃肉粽。', options: ['粽', '棕', '綜'], clue: '這裡是說葉子包米的食物，想一想，哪一個字的左邊是米字旁？', explain: '要改成「粽」。葉子包米的食物是「粽子」；「棕」是棕色的棕。' },
      { id: 'fx-推', char: '推', wrong: '堆', sentence: '請幫我推開這扇門。', options: ['推', '堆', '誰'], clue: '這裡是說用手往前送，想一想，哪一個字的左邊是提手旁？', explain: '要改成「推」。用手往前送是「推」；「堆」是一堆沙的堆。' },
      { id: 'fx-陳', char: '陳', wrong: '凍', sentence: '店裡陳列著好多玩具。', options: ['陳', '凍', '棟'], clue: '這裡是說擺出來給人看，想一想，哪一個字的左邊是阜字旁？', explain: '要改成「陳」。擺出來給人看是「陳列」；「凍」是冷凍的凍。' }
    ],
    similar: [
      { id: 's1', meaning: '「飯＿」是一顆一顆的飯。', sentence: '碗裡還有幾顆飯＿。', frame: '飯＿', options: ['粒', '拉'], answer: '粒', clue: '提示：這個字的左邊是米字旁。', explain: '答案是「粒」；「拉」是拉門的拉，左邊是提手旁。' },
      { id: 's2', meaning: '「＿門」是用手把門往自己這邊動。', sentence: '請你把門＿開。', frame: '＿開', options: ['拉', '粒'], answer: '拉', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「拉」；「粒」是飯粒的粒，左邊是米字旁。' },
      { id: 's3', meaning: '「豆＿」是黃豆磨成的飲料。', sentence: '我喝了一杯豆＿。', frame: '豆＿', options: ['漿', '獎'], answer: '漿', clue: '提示：這個字的下面是「水」。', explain: '答案是「漿」；「獎」是得獎的獎，下面是「大」。' },
      { id: 's4', meaning: '「得＿」是比賽表現好，被選為優勝。', sentence: '我的畫得＿了。', frame: '得＿', options: ['獎', '漿'], answer: '獎', clue: '提示：這個字的下面是「大」。', explain: '答案是「獎」；「漿」是豆漿的漿，下面是「水」。' },
      { id: 's5', meaning: '「＿富」是很多錢和寶物。', sentence: '健康是最大的＿富。', frame: '＿富', options: ['財', '材'], answer: '財', clue: '提示：這個字的左邊是貝字旁。', explain: '答案是「財」；「材」是木材的材，左邊是木字旁。' },
      { id: 's6', meaning: '「木＿」是用來蓋房子、做家具的木頭。', sentence: '工人搬來很多木＿。', frame: '木＿', options: ['材', '財'], answer: '材', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「材」；「財」是財富的財，左邊是貝字旁。' },
      { id: 's7', meaning: '「肉＿」是包著肉、用葉子綁起來的米食。', sentence: '端午節吃肉＿。', frame: '肉＿', options: ['粽', '棕'], answer: '粽', clue: '提示：這個字的左邊是米字旁。', explain: '答案是「粽」；「棕」是棕色的棕，左邊是木字旁。' },
      { id: 's8', meaning: '「＿色」是像咖啡一樣的顏色。', sentence: '小熊的毛是＿色的。', frame: '＿色', options: ['棕', '粽'], answer: '棕', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「棕」；「粽」是粽子的粽，左邊是米字旁。' },
      { id: 's9', meaning: '「＿動」是用力讓事情往前進行。', sentence: '我們一起＿動閱讀活動。', frame: '＿動', options: ['推', '堆'], answer: '推', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「推」；「堆」是一堆的堆，左邊是土字旁。' },
      { id: 's10', meaning: '「一＿」是很多東西疊在一起。', sentence: '地上有一＿落葉。', frame: '一＿', options: ['堆', '推'], answer: '堆', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「堆」；「推」是推動的推，左邊是提手旁。' },
      { id: 's11', meaning: '「＿列」是把東西擺出來給人看。', sentence: '櫃子裡＿列著獎盃。', frame: '＿列', options: ['陳', '凍'], answer: '陳', clue: '提示：這個字的左邊是阜字旁。', explain: '答案是「陳」；「凍」是冷凍的凍，左邊是兩點水。' },
      { id: 's12', meaning: '「冷＿」是放進冰箱讓它結冰。', sentence: '把魚放進冷＿庫。', frame: '冷＿', options: ['凍', '陳'], answer: '凍', clue: '提示：這個字的左邊是兩點水。', explain: '答案是「凍」；「陳」是陳列的陳，左邊是阜字旁。' }
    ],
    listen: [
      { id: 'l1', text: '穿得暖、吃得夠。', answer: 0, options: [{ text: '溫飽', img: 'warm-fed.png' }, { text: '發財', img: 'get-rich.png' }, { text: '巧思', img: 'clever-idea.png' }, { text: '艾草', img: 'mugwort.png' }] },
      { id: 'l2', text: '彼此連在一起，會影響對方，分不開。', answer: 0, options: [{ text: '息息相關', img: 'connected.png' }, { text: '五花八門', img: 'variety.png' }, { text: '應有盡有', img: 'everything.png' }, { text: '收成', img: 'harvest.png' }] },
      { id: 'l3', text: '用滾水冒出的熱氣把食物弄到可以吃。', answer: 0, options: [{ text: '蒸熟', img: 'steam.png' }, { text: '米漿', img: 'rice-milk.png' }, { text: '應景', img: 'festive.png' }, { text: '健康', img: 'healthy.png' }] },
      { id: 'l4', text: '吉利的開始，代表運氣會很棒。', answer: 0, options: [{ text: '好彩頭', img: 'good-luck.png' }, { text: '鹹湯', img: 'salty-soup.png' }, { text: '粽子', img: 'zongzi.png' }, { text: '稻米', img: 'rice-grain.png' }] },
      { id: 'l5', text: '配合節日或季節，做那時候大家常做的事。', answer: 0, options: [{ text: '應景', img: 'festive.png' }, { text: '收成', img: 'harvest.png' }, { text: '巧思', img: 'clever-idea.png' }, { text: '蘿蔔糕', img: 'radish-cake.png' }] },
      { id: 'l6', text: '種類很多，變化很大。', answer: 0, options: [{ text: '五花八門', img: 'variety.png' }, { text: '息息相關', img: 'connected.png' }, { text: '溫飽', img: 'warm-fed.png' }, { text: '艾草', img: 'mugwort.png' }] },
      { id: 'l7', text: '去掉老舊的，創造不一樣的東西。', answer: 0, options: [{ text: '推陳出新', img: 'innovate.png' }, { text: '應有盡有', img: 'everything.png' }, { text: '一粒粒', img: 'grains.png' }, { text: '發財', img: 'get-rich.png' }] },
      { id: 'l8', text: '聰明、特別的想法。', answer: 0, options: [{ text: '巧思', img: 'clever-idea.png' }, { text: '好彩頭', img: 'good-luck.png' }, { text: '草仔粿', img: 'caozai-guo.png' }, { text: '米漿', img: 'rice-milk.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子（疊字）', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出它的樣子，說說看。',
      /* 短語一：樣子（AABB 疊字）＋的＋什麼（課文的「圓圓扁扁」，這裡換成自己寫的例子） */
      intro: { example: '圓圓扁扁的草仔粿', img: 'pl-guo.png',
        parts: [{ text: '圓圓扁扁', role: '樣子（疊字）' }, { text: '的' }, { text: '草仔粿', role: '什麼' }],
        explain: '用兩組疊字說出樣子，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pl-guo.png', before: '', join: '的', noun: '草仔粿', ask: '怎麼樣的草仔粿', look: '再看看圖片，綠色的粿又圓又扁。', options: ['圓圓扁扁', '尖尖長長', '方方高高', '細細彎彎'], clue: '提示：粿是圓的，而且扁扁的。', explain: '答案是「圓圓扁扁」，是「圓圓扁扁的草仔粿」。' },
        { id: 'ph2', img: 'pl-tall-dad.png', before: '', join: '的', noun: '爸爸', ask: '怎麼樣的爸爸', look: '再看看圖片，爸爸個子很高，身體細細的。', options: ['高高瘦瘦', '矮矮胖胖', '小小圓圓', '彎彎曲曲'], clue: '提示：爸爸又高又瘦。', explain: '答案是「高高瘦瘦」，是「高高瘦瘦的爸爸」。' },
        { id: 'ph3', img: 'pl-curvy-road.png', before: '', join: '的', noun: '山路', ask: '怎麼樣的山路', look: '再看看圖片，山路轉來轉去，不是直的。', options: ['彎彎曲曲', '直直平平', '方方正正', '圓圓滾滾'], clue: '提示：路一直轉彎。', explain: '答案是「彎彎曲曲」，是「彎彎曲曲的山路」。' },
        { id: 'ph4', img: 'pl-clean-room.png', before: '', join: '的', noun: '房間', ask: '怎麼樣的房間', look: '再看看圖片，房間整整齊齊，地上沒有垃圾。', options: ['乾乾淨淨', '髒髒亂亂', '黑黑暗暗', '吵吵鬧鬧'], clue: '提示：房間一點灰塵也沒有。', explain: '答案是「乾乾淨淨」，是「乾乾淨淨的房間」。' },
        { id: 'ph5', img: 'pl-market.png', before: '', join: '的', noun: '市場', ask: '怎麼樣的市場', look: '再看看圖片，市場裡人好多，大家都在叫賣。', options: ['熱熱鬧鬧', '安安靜靜', '冷冷清清', '空空蕩蕩'], clue: '提示：人很多、聲音很多。', explain: '答案是「熱熱鬧鬧」，是「熱熱鬧鬧的市場」。' },
        { id: 'ph6', img: 'pl-tangyuan.png', before: '', join: '的', noun: '湯圓', ask: '怎麼樣的湯圓', look: '再看看圖片，碗裡的湯圓有紅色也有白色。', options: ['紅紅白白', '黑黑黃黃', '藍藍綠綠', '方方扁扁'], clue: '提示：看看湯圓有哪兩種顏色。', explain: '答案是「紅紅白白」，是「紅紅白白的湯圓」。' },
        { id: 'ph7', img: 'pl-chubby-cat.png', before: '', join: '的', noun: '小貓', ask: '怎麼樣的小貓', look: '再看看圖片，小貓全身白色，身體圓滾滾的。', options: ['白白胖胖', '瘦瘦黑黑', '高高大大', '長長尖尖'], clue: '提示：小貓是白色的，而且很胖。', explain: '答案是「白白胖胖」，是「白白胖胖的小貓」。' },
        { id: 'ph8', img: 'pl-long-hair-girl.png', before: '', join: '的', noun: '頭髮', ask: '怎麼樣的頭髮', look: '再看看圖片，姊姊的頭髮很長，一點也不捲。', options: ['長長直直', '短短捲捲', '亂亂翹翹', '圓圓扁扁'], clue: '提示：頭髮很長，而且直直的。', explain: '答案是「長長直直」，是「長長直直的頭髮」。' }
      ],
      say: [],
      /* 第二個短語：怎麼樣（ABB）＋的＋什麼（課文的「熱呼呼的湯圓」） */
      phrase2: {
        intro: { example: '熱呼呼的湯圓', img: 'pq-hot-tangyuan.png',
          parts: [{ text: '熱呼呼', role: '怎麼樣' }, { text: '的' }, { text: '湯圓', role: '什麼' }],
          explain: '先說怎麼樣（三個字的疊字），加上「的」，最後說是什麼東西。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-hot-tangyuan.png', before: '', join: '的', noun: '湯圓', ask: '怎麼樣的湯圓', look: '再看看圖片，湯圓冒著白白的熱氣。', options: ['熱呼呼', '冷冰冰', '硬梆梆', '黑漆漆'], clue: '提示：冒著熱氣，很燙。', explain: '答案是「熱呼呼」，完整的短語是「熱呼呼的湯圓」。' },
          { id: 'p2-pq2', img: 'pq-rice.png', before: '', join: '的', noun: '米飯', ask: '怎麼樣的米飯', look: '再看看圖片，小朋友聞著剛煮好的飯，好開心。', options: ['香噴噴', '臭烘烘', '冷冰冰', '亂糟糟'], clue: '提示：剛煮好的飯，聞起來怎麼樣？', explain: '答案是「香噴噴」，完整的短語是「香噴噴的米飯」。' },
          { id: 'p2-pq3', img: 'pq-ice-pop.png', before: '', join: '的', noun: '米冰棒', ask: '怎麼樣的米冰棒', look: '再看看圖片，冰棒上結著白白的霜。', options: ['冷冰冰', '熱呼呼', '軟綿綿', '亮晶晶'], clue: '提示：冰棒從冰箱拿出來，摸起來怎麼樣？', explain: '答案是「冷冰冰」，完整的短語是「冷冰冰的米冰棒」。' },
          { id: 'p2-pq4', img: 'pq-fagao.png', before: '', join: '的', noun: '發糕', ask: '怎麼樣的發糕', look: '再看看圖片，手指輕輕一按，發糕就凹下去。', options: ['軟綿綿', '硬梆梆', '冷冰冰', '亂糟糟'], clue: '提示：發糕摸起來很軟。', explain: '答案是「軟綿綿」，完整的短語是「軟綿綿的發糕」。' },
          { id: 'p2-pq5', img: 'pq-paddy.png', before: '', join: '的', noun: '稻田', ask: '怎麼樣的稻田', look: '再看看圖片，稻田綠得發亮。', options: ['綠油油', '紅通通', '白茫茫', '黑漆漆'], clue: '提示：稻田是很亮的綠色。', explain: '答案是「綠油油」，完整的短語是「綠油油的稻田」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-hot-tangyuan.png', parts: ['熱呼呼', '的', '湯圓'] },
          { id: 'pq2', img: 'pq-rice.png', parts: ['香噴噴', '的', '米飯'] },
          { id: 'pq3', img: 'pq-ice-pop.png', parts: ['冷冰冰', '的', '米冰棒'] },
          { id: 'pq4', img: 'pq-fagao.png', parts: ['軟綿綿', '的', '發糕'] },
          { id: 'pq5', img: 'pq-paddy.png', parts: ['綠油油', '的', '稻田'] }
        ]
      },
      words: [
        { word: '傳統', meaning: '從很久以前一代一代留下來的習慣或東西。', img: 'tradition.png' },
        { word: '創意', meaning: '新奇、和別人不一樣的好點子。', img: 'creativity.png' }
      ],
      choose: [
        { id: 'pw1', word: '傳統', options: ['過年貼春聯是我們的傳統習俗。', '我傳統了一杯水。'], clue: '提示：想一想，「傳統」是不是很久以前留下來的習慣？', explain: '第一句用得對：貼春聯是留下來的習俗。「我傳統了一杯水」說不通。' },
        { id: 'pw2', word: '創意', options: ['他用寶特瓶做成花盆，真有創意。', '我創意了一碗飯。'], clue: '提示：想一想，「創意」是不是新奇的好點子？', explain: '第一句用得對：用寶特瓶做花盆是好點子。吃飯不能說「創意」。' }
      ],
      make: [
        { id: 'pm1', word: '傳統', clue: '提示：想想看，過節時有什麼傳統的習慣或食物？', model: '中秋節吃月餅是傳統的習俗。' },
        { id: 'pm2', word: '創意', clue: '提示：想想看，你做過什麼有新點子的東西？', model: '我用紙箱做了一臺機器人，大家都說很有創意。' }
      ]
    },
    pattern: [
      { key: 'wulun', id: 'wl', title: '無論……，都……', img: 'wulun.png',
        meaning: '用「無論」說出不管是哪一種情況，再用「都」說出結果一樣。',
        examples: ['無論是甜湯圓還是鹹湯圓，我都很喜歡吃。'],
        match: [
          { id: 'pt-wl-m1', img: 'pt-radish-cake.png', front: '無論是煎的還是蒸的，', options: ['蘿蔔糕都很好吃。', '蘿蔔糕在冰箱裡。', '我昨天去公園。'], clue: '提示：不管怎麼做，蘿蔔糕都怎麼樣？', explain: '答案是「蘿蔔糕都很好吃」：不管哪一種做法，結果都一樣好吃。' },
          { id: 'pt-wl-m2', img: 'pt-walk-school.png', front: '無論晴天還是雨天，', options: ['哥哥都走路上學。', '哥哥穿藍色衣服。', '天上有白雲。'], clue: '提示：不管天氣怎麼樣，哥哥都怎麼做？', explain: '答案是「哥哥都走路上學」：不管晴天雨天，都一樣走路。' },
          { id: 'pt-wl-m3', img: 'pt-share.png', front: '無論有什麼好吃的，', options: ['妹妹都會分給我。', '妹妹喜歡畫畫。', '妹妹去睡覺了。'], clue: '提示：不管有什麼好吃的，妹妹都會怎麼做？', explain: '答案是「妹妹都會分給我」：不管是什麼，她都一樣分給我。' }
        ],
        conj: [
          { id: 'pt-wl-c1', full: '無論多晚回家，爸爸都會先洗手。', img: 'pt-wash-hands.png', sentence: '＿＿多晚回家，爸爸＿會先洗手。', options: ['無論……，都……', '……因此……', '……反而……'], clue: '提示：不管哪一種情況，結果都一樣。數數看有幾個空格。', explain: '答案是「無論……，都……」：不管多晚，爸爸都會先洗手。' },
          { id: 'pt-wl-c2', full: '無論考得好不好，媽媽都會鼓勵我。', img: 'pt-encourage.png', sentence: '＿＿考得好不好，媽媽＿會鼓勵我。', options: ['無論……，都……', '……因此……', '……反而……'], clue: '提示：不管哪一種情況，結果都一樣。數數看有幾個空格。', explain: '答案是「無論……，都……」：不管考得怎麼樣，媽媽都會鼓勵我。' },
          { id: 'pt-wl-c3', full: '無論颳風或下雨，郵差都準時送信。', img: 'pt-mail.png', sentence: '＿＿颳風或下雨，郵差＿準時送信。', options: ['無論……，都……', '……因此……', '……反而……'], clue: '提示：不管哪一種情況，結果都一樣。數數看有幾個空格。', explain: '答案是「無論……，都……」：不管什麼天氣，郵差都準時送信。' }
        ],
        half: [
          { id: 'pt-wl-h1', front: '無論是肉粽還是豆沙粽，', clue: '提示：不管哪一種粽子，你都覺得怎麼樣？記得要說「都」。', model: '我都很喜歡吃。' },
          { id: 'pt-wl-h2', front: '無論遇到什麼困難，', clue: '提示：不管遇到什麼，你都會怎麼做？記得要說「都」。', model: '我都不會放棄。' }
        ],
        whole: [
          { id: 'pt-wl-w1', clue: '提示：先用「無論」說出不同的情況，再用「都」說出一樣的結果。', model: '無論天氣多冷，爺爺都會去公園散步。' }
        ] },
      { key: 'buzhi', id: 'bz', title: '不只……還……', img: 'buzhi.png',
        meaning: '先說一件事，再用「還」說另一件更多的事。',
        examples: ['米不只可以煮成飯，還可以做成好多點心。'],
        match: [
          { id: 'pt-bz-m1', img: 'pt-rice-snacks.png', front: '米不只可以煮成飯，', options: ['還可以做成米餅和米蛋糕。', '還可以用來寫字和畫圖。', '還可以拿來當鞋子穿上。'], clue: '提示：米除了煮飯，還可以做成什麼？', explain: '答案是「還可以做成米餅和米蛋糕」：米不只能煮飯，還能做點心。' },
          { id: 'pt-bz-m2', img: 'pt-zongzi-kinds.png', front: '這家店不只賣肉粽，', options: ['還賣豆沙粽。', '還賣汽車。', '還會飛上天。'], clue: '提示：賣粽子的店，還會賣什麼？', explain: '答案是「還賣豆沙粽」：不只賣肉粽，還賣別的粽子。' },
          { id: 'pt-bz-m3', img: 'pt-help-cook.png', front: '過年時，我不只幫忙打掃，', options: ['還幫忙做蘿蔔糕。', '還在睡大覺。', '還把房子弄亂。'], clue: '提示：過年除了打掃，還能幫忙做什麼？', explain: '答案是「還幫忙做蘿蔔糕」：不只打掃，還做年菜。' }
        ],
        conj: [
          { id: 'pt-bz-c1', full: '湯圓不只有紅色的，還有白色的。', img: 'pt-tangyuan-color.png', sentence: '湯圓＿＿有紅色的，＿有白色的。', options: ['不只……還……', '……因此……', '……反而……'], clue: '提示：先說一種，再說另一種。數數看有幾個空格。', explain: '答案是「不只……還……」：湯圓不只有紅色，還有白色。' },
          { id: 'pt-bz-c2', full: '艾草不只很香，還可以保健身體。', img: 'pt-mugwort.png', sentence: '艾草＿＿很香，＿可以保健身體。', options: ['不只……還……', '……因此……', '……反而……'], clue: '提示：先說一個好處，再說另一個好處。數數看有幾個空格。', explain: '答案是「不只……還……」：艾草不只香，還能保健。' },
          { id: 'pt-bz-c3', full: '奶奶不只會包粽子，還會做草仔粿。', img: 'pt-grandma-cook.png', sentence: '奶奶＿＿會包粽子，＿會做草仔粿。', options: ['不只……還……', '……因此……', '……反而……'], clue: '提示：先說一件會做的事，再說另一件。數數看有幾個空格。', explain: '答案是「不只……還……」：奶奶不只會包粽子，還會做草仔粿。' }
        ],
        half: [
          { id: 'pt-bz-h1', front: '端午節不只要吃粽子，', clue: '提示：端午節還會做什麼？記得要說「還」。', model: '還要看龍舟比賽。' },
          { id: 'pt-bz-h2', front: '多運動不只讓身體健康，', clue: '提示：運動還有什麼好處？記得要說「還」。', model: '還會讓心情變好。' }
        ],
        whole: [
          { id: 'pt-bz-w1', clue: '提示：先說一件事，再用「還」說另一件更多的事。', model: '我的書包不只很輕，還有很多口袋。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞重複說，讀起來有節奏。', example: '課文說「一粒粒」米飯、「一顆顆」湯圓，還有「圓圓扁扁」的草仔粿。',
          show: { sentence: '一顆顆湯圓圓圓的，吃起來甜甜的。', mark: ['一顆顆', '圓圓', '甜甜'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '一片片稻田綠油油的，好漂亮。', answer: true, mark: ['一片片'], clue: '提示：找找看，有沒有同樣的字重複說？', explain: '是類疊：「一片片」重複了「片」。' },
            { id: 'rh-rp-y2', sentence: '稻田很漂亮。', answer: false, clue: '提示：仔細聽，有沒有同樣的字一直重複？', explain: '不是類疊：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['一粒粒米飯白白亮亮。', '米飯很好吃。'], mark: ['一粒粒', '白白亮亮'], clue: '提示：哪一句有同樣的字重複說？', explain: '「一粒粒」、「白白亮亮」都重複了字，是類疊。' },
            { id: 'rh-rp-p2', options: ['奶奶包的粽子大大的、香香的。', '奶奶會包粽子。'], mark: ['大大的', '香香的'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「大大的」、「香香的」重複了字，是類疊。' },
            { id: 'rh-rp-p3', options: ['熱熱鬧鬧的市場，人來人往。', '市場裡有很多人。', '市場像一個大舞臺。'], mark: ['熱熱鬧鬧'], clue: '提示：哪一句有同樣的字重複說？', explain: '「熱熱鬧鬧」重複了字，是類疊。' },
            { id: 'rh-rp-p4', options: ['一塊塊發糕軟軟的。', '發糕很軟。', '發糕笑開了嘴。'], mark: ['一塊塊', '軟軟的'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「一塊塊」、「軟軟的」重複了字，是類疊。' },
            { id: 'rh-rp-p5', options: ['大家開開心心的吃年夜飯。', '大家在吃年夜飯。', '年夜飯很豐盛。', '桌上有很多菜。'], mark: ['開開心心'], clue: '提示：哪一句有同樣的字重複說？', explain: '「開開心心」重複了字，是類疊。' },
            { id: 'rh-rp-p6', options: ['紅紅綠綠的年貨擺滿桌。', '桌上有年貨。', '年貨很多。', '媽媽去買年貨。'], mark: ['紅紅綠綠'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「紅紅綠綠」重複了字，是類疊。' }
          ] },
        { key: 'senses', name: '摹寫', meaning: '把看到、聽到、聞到、嘗到或摸到的感覺仔細寫出來。', example: '課文寫米飯「白亮香甜」、湯圓「熱呼呼」，寫出看到、嘗到和摸到的感覺。',
          show: { sentence: '剛蒸好的蘿蔔糕冒著熱氣，聞起來香噴噴。', mark: ['冒著熱氣', '香噴噴'] },
          yesno: [
            { id: 'rh-se-y1', sentence: '發糕咬一口，軟綿綿又甜滋滋。', answer: true, mark: ['軟綿綿', '甜滋滋'], clue: '提示：這句話有沒有寫出摸到和嘗到的感覺？', explain: '是摹寫：寫出發糕軟軟甜甜的感覺。' },
            { id: 'rh-se-y2', sentence: '我吃了一塊發糕。', answer: false, clue: '提示：這句話有沒有寫出看到、聽到、聞到或嘗到的感覺？', explain: '不是摹寫：只說吃了什麼，沒有寫出感覺。' }
          ],
          pick: [
            { id: 'rh-se-p1', options: ['粽子的竹葉散發淡淡的清香。', '粽子用竹葉包著。'], mark: ['淡淡的清香'], clue: '提示：哪一句寫出聞到的味道？', explain: '「淡淡的清香」是摹寫：寫出聞到的味道。' },
            { id: 'rh-se-p2', options: ['油鍋裡的蘿蔔糕滋滋作響。', '媽媽在煎蘿蔔糕。'], mark: ['滋滋作響'], clue: '提示：哪一句寫出聽到的聲音？', explain: '「滋滋作響」是摹寫：寫出聽到的聲音。' },
            { id: 'rh-se-p3', options: ['草仔粿綠綠的，像小石頭一樣圓。', '我買了草仔粿。', '草仔粿在盤子裡。'], mark: ['綠綠的'], clue: '提示：哪一句寫出看到的顏色？', explain: '「綠綠的」是摹寫：寫出看到的顏色。' },
            { id: 'rh-se-p4', options: ['熱呼呼的湯圓，捧在手裡好溫暖。', '我吃了湯圓。', '湯圓在碗裡。'], mark: ['熱呼呼', '好溫暖'], clue: '提示：哪一句寫出摸到的感覺？', explain: '「熱呼呼」、「好溫暖」是摹寫：寫出摸到的感覺。' },
            { id: 'rh-se-p5', options: ['米冰棒冰冰涼涼，吃起來甜甜的。', '我買了米冰棒。', '冰棒在冰箱裡。', '我喜歡冰棒。'], mark: ['冰冰涼涼', '甜甜的'], clue: '提示：哪一句寫出摸到和嘗到的感覺？', explain: '「冰冰涼涼」、「甜甜的」是摹寫：寫出摸到和嘗到的感覺。' },
            { id: 'rh-se-p6', options: ['蒸籠打開，白白的熱氣冒了出來。', '蒸籠在桌上。', '媽媽在廚房。', '包子蒸好了。'], mark: ['白白的熱氣'], clue: '提示：哪一句寫出看到的樣子？', explain: '「白白的熱氣冒了出來」是摹寫：寫出看到的樣子。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '一串串稻穗彎彎的，垂在田裡。', answer: '類疊', mark: ['一串串', '彎彎的'], clue: '提示：找找看，有沒有同樣的字重複說？', explain: '答案是「類疊」：「一串串」、「彎彎的」重複了字。' },
        { id: 'rh2', sentence: '大家高高興興的吃湯圓。', answer: '類疊', mark: ['高高興興'], clue: '提示：仔細聽，有沒有重複的字，讀起來很有節奏？', explain: '答案是「類疊」：「高高興興」重複了字。' },
        { id: 'rh3', sentence: '剛出爐的米蛋糕，聞起來香香甜甜。', answer: '摹寫', clue: '提示：這句話有沒有寫出聞到的味道？', explain: '答案是「摹寫」：寫出聞到的香甜味道。' },
        { id: 'rh4', sentence: '熱騰騰的鹹湯圓冒著白煙，喝一口好鮮。', answer: '摹寫', clue: '提示：這句話有沒有寫出看到和嘗到的感覺？', explain: '答案是「摹寫」：寫出看到的白煙和嘗到的鮮味。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S04 = d; }
})(this);

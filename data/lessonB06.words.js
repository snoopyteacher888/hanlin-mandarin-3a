/* 三下第 6 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者、全班同學和老師', '作者一家人和嬸嬸', '王羲之和王獻之', '飛行員和小王子'], paras: [2, 3], why: '全班跟著老師一起去戶外教育。' },
      { id: 'wh-shi', key: '事', options: ['戶外教育，去看月世界和泥火山', '到海邊撿貝殼、玩沙', '到茶園參觀製茶', '在家裡打掃房間'], paras: [2, 4], why: '他們去拜訪月世界，又去看了附近的泥火山。' },
      { id: 'wh-time', key: '時', options: ['今天', '去年冬天', '上星期', '很久很久以前'], paras: [2], why: '課文說，今天的戶外教育要去月世界。' },
      { id: 'wh-di', key: '地', options: ['月世界和附近的泥火山', '月球上', '學校的操場', '南投的茶園'], paras: [3, 4], why: '他們先到月世界，後來又去看附近的泥火山。' },
      { id: 'wh-wu', key: '物', options: ['灰色的山丘和噴發的泥漿', '綠色的湖水和圓月亮', '滿山的茶樹', '彩色的熱氣球'], paras: [3, 4], why: '他們看到灰色的山丘，還有從地底噴出來的泥漿。湖水和月亮只是出發前的想像。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qi: 'extract', qh: 'interpret', qj: 'interpret',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qh: { think: ['泥漿一陣一陣的跳出來，像不像魚兒從水裡跳起來？', '作者用什麼東西來比喻泥漿？'], why: '泥漿從地底噴出來，一陣一陣的跳，作者把它比成活蹦亂跳的泥巴魚，讓我們好像親眼看到。' },
      qj: { think: ['最後一段，作者說月世界是個什麼樣的地方？', '作者看得入迷，差點兒錯過集合，代表他喜不喜歡？'], why: '作者看到從來沒看過的景色，看得好入迷，所以說月世界是讓人難忘的地方。' }
    },
    talkChoices: {
      k1: { good: ['我以為海邊很熱，到了才發現風好涼。', '我以為動物園的獅子很兇，結果牠一直在睡覺。'], bad: ['我去過海邊，海邊有很多海水，還有很多沙子。', '我每天早上都背著書包去學校上課。'], why: '題目問「和想像的不一樣」，要先說你本來怎麼想，再說看到的樣子。只說去過哪裡，沒有說到不一樣。' },
      k2: { good: ['我看到好大的煙火，忍不住驚呼起來。', '我第一次看到大鯨魚跳出海面，嚇了一大跳。'], bad: ['我看到我的桌上有一枝鉛筆和一塊橡皮擦。', '我每天都看到我的書包掛在那裡。'], why: '讓人驚呼的，是特別、少見、讓你嚇一跳的景象。鉛筆和書包天天都看得到，不會讓人驚呼。' }
    },
    hanzi: [
      { id: 'h-之', combo: { type: '象形字', pict: '很久以前，「之」像一隻腳從地上往前走，意思是到某個地方去。後來也當作「的」來用。' }, char: '之', zhuyin: 'ㄓ', radical: '丿', strokes: 4, words: ['之', '之後'], say: '之，之後的之', cloze: '＿後', img: 'moon-trip.png', options: ['之', '乏', '芝', '支'], clue: '這個字只有四畫，上面是一點，下面像彎彎的腳步。', explain: '答案是「之」；「乏」多了一撇，「芝」有草字頭，「支」的上面是「十」。', parts: ['之'], story: '很久以前，「之」像一隻腳從地上往前走，意思是到某個地方去。後來也當作「的」，像「月世界之旅」。', sentence: '這是我最喜歡的書之一。' },
      { id: 'h-境', combo: { layout: 'lr', parts: [['土', 'm', '土地'], ['竟', 's', '']] }, char: '境', zhuyin: 'ㄐㄧㄥˋ', radical: '土', strokes: 14, words: ['仙境', '環境'], say: '境，環境的境', cloze: '環＿', img: 'fairyland.png', options: ['境', '鏡', '竟', '靖'], clue: '這個字的左邊是土字旁，右邊是「竟」。', explain: '答案是「境」；「鏡」的左邊是金字旁，「竟」沒有土字旁，「靖」的左邊是「立」。', parts: ['土', '竟'], story: '左邊是土字旁，和土地有關，右邊的「竟」念起來像「境」。一塊地方、一個區域，就是「境」。', sentence: '我們要愛護環境，不亂丟垃圾。', build: { layout: 'lr', show: ['？', '竟'], answer: '土', options: ['土', '金', '立', '木'], clue: '想一想：「境」說的是一塊地方，左邊要放什麼部首？' } },
      { id: 'h-懷', combo: { layout: 'lr', parts: [['忄', 'm', '心'], ['褱', 's', '']] }, char: '懷', zhuyin: 'ㄏㄨㄞˊ', radical: '心', strokes: 19, words: ['懷抱', '懷念'], say: '懷，懷念的懷', cloze: '＿念', img: 'embrace.png', options: ['懷', '壞', '壤', '攘'], clue: '這個字的左邊是豎心旁。', explain: '答案是「懷」，左邊是豎心旁；「壞」和「壤」的左邊是土字旁，「攘」的左邊是提手旁。', parts: ['忄', '褱'], story: '左邊是豎心旁，和心裡的感覺有關。把人抱在胸前，放在心上，就是「懷」。', sentence: '我很懷念幼兒園的老師。', build: { layout: 'lr', show: ['？', '褱'], answer: '忄', options: ['忄', '土', '扌', '亻'], clue: '想一想：想念別人是心裡的感覺，左邊要放什麼部首？' } },
      { id: 'h-訪', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['方', 's', '']] }, char: '訪', zhuyin: 'ㄈㄤˇ', radical: '言', strokes: 11, words: ['拜訪', '訪問'], say: '訪，訪問的訪', cloze: '＿問', img: 'visit-moon.png', options: ['訪', '防', '房', '紡'], clue: '這個字的左邊是言字旁，右邊是「方」。', explain: '答案是「訪」；「防」的左邊是「阝」，「房」的上面是「戶」，「紡」的左邊是糸字旁。', parts: ['言', '方'], story: '左邊是言字旁，和說話有關，右邊的「方」念起來像「訪」。到別人那裡去問候、問問題，就是「訪」。', sentence: '記者來學校訪問校長。', build: { layout: 'lr', show: ['？', '方'], answer: '言', options: ['言', '阝', '糸', '木'], clue: '想一想：去拜訪別人要開口問候，左邊要放什麼部首？' } },
      { id: 'h-目', combo: { type: '象形字', pict: '很久以前，「目」像一隻眼睛，後來把它立起來寫。' }, char: '目', zhuyin: 'ㄇㄨˋ', radical: '目', strokes: 5, words: ['目的地', '題目'], say: '目，題目的目', cloze: '題＿', img: 'destination.png', options: ['目', '日', '白', '且'], clue: '這個字像一隻立起來的眼睛，裡面有兩橫。', explain: '答案是「目」；「日」裡面只有一橫，「白」的上面多一撇，「且」的下面多一橫。', parts: ['目'], story: '很久以前，「目」像一隻眼睛，後來把它立起來寫，裡面的兩橫像眼珠。', sentence: '這一題的題目好難。' },
      { id: 'h-丘', combo: { type: '象形字', pict: '很久以前，「丘」像地上兩個小小的土堆，就是不高的小山。' }, char: '丘', zhuyin: 'ㄑㄧㄡ', radical: '一', strokes: 5, words: ['山丘', '沙丘'], say: '丘，沙丘的丘', cloze: '沙＿', img: 'hills.png', options: ['丘', '兵', '乒', '斤'], clue: '這個字像地上兩個小土堆，只有五畫。', explain: '答案是「丘」；「兵」的下面多了兩點，「乒」的下面多了一撇，「斤」少了一橫。', parts: ['丘'], story: '很久以前，「丘」像地上兩個小小的土堆，就是不高的小山。', sentence: '沙漠裡有一座一座的沙丘。' },
      { id: 'h-象', combo: { type: '象形字', pict: '很久以前，「象」像一隻有長鼻子、大耳朵的大動物。' }, char: '象', zhuyin: 'ㄒㄧㄤˋ', radical: '豕', strokes: 12, words: ['大象', '象鼻'], say: '象，象鼻的象', cloze: '＿鼻', img: 'elephant.png', options: ['象', '像', '豫', '橡'], clue: '這個字像一隻有長鼻子的動物，左邊沒有單人旁。', explain: '答案是「象」；「像」的左邊多了單人旁，「豫」的左邊是「予」，「橡」的左邊是木字旁。', parts: ['象'], story: '很久以前，「象」像一隻有長鼻子、大耳朵的大動物，就是大象。', sentence: '大象用長鼻子喝水。' },
      { id: 'h-灰', combo: { type: '會意字', pict: '上面像一隻手，下面是「火」。火燒完以後，用手拿得起來的粉末，就是「灰」。' }, char: '灰', zhuyin: 'ㄏㄨㄟ', radical: '火', strokes: 6, words: ['灰色', '灰塵'], say: '灰，灰塵的灰', cloze: '＿塵', img: 'gray.png', options: ['灰', '火', '恢', '炭'], clue: '這個字的下面是「火」，上面像一隻手。', explain: '答案是「灰」；「火」上面沒有東西，「恢」的左邊多了豎心旁，「炭」的上面是「山」。', parts: ['𠂇', '火'], story: '上面像一隻手，下面是「火」。火燒完以後，用手拿得起來的粉末，就是「灰」。', sentence: '書櫃上積了一層厚厚的灰塵。' },
      { id: 'h-許', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['午', 's', '']] }, char: '許', zhuyin: 'ㄒㄩˇ', radical: '言', strokes: 11, words: ['許多', '也許'], say: '許，也許的許', cloze: '也＿', img: 'many-lines.png', options: ['許', '午', '評', '訴'], clue: '這個字的左邊是言字旁，右邊是「午」。', explain: '答案是「許」；「午」沒有言字旁，「評」的右邊是「平」，「訴」的右邊是「斥」。', parts: ['言', '午'], story: '左邊是言字旁，右邊的「午」念起來有點像「許」。開口答應別人，就是「許」；後來也用在「許多」、「也許」。', sentence: '天空黑黑的，也許等一下會下雨。', build: { layout: 'lr', show: ['？', '午'], answer: '言', options: ['言', '木', '口', '亻'], clue: '想一想：答應別人要開口說話，左邊要放什麼部首？' } },
      { id: 'h-紋', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['文', 's', '']] }, char: '紋', zhuyin: 'ㄨㄣˊ', radical: '糸', strokes: 10, words: ['紋路', '花紋'], say: '紋，花紋的紋', cloze: '花＿', img: 'lines.png', options: ['紋', '蚊', '汶', '玟'], clue: '這個字的左邊是糸字旁，右邊是「文」。', explain: '答案是「紋」；「蚊」的左邊是虫字旁，「汶」的左邊是三點水，「玟」的左邊是玉字旁。', parts: ['糸', '文'], story: '左邊是糸字旁，和絲線有關，右邊的「文」念起來像「紋」。布上織出來一條一條的花樣，就是「紋」。', sentence: '這件衣服有漂亮的花紋。', build: { layout: 'lr', show: ['？', '文'], answer: '糸', options: ['糸', '虫', '氵', '王'], clue: '想一想：布上的花樣是用絲線織出來的，左邊要放什麼部首？' } },
      { id: 'h-濃', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['農', 's', '']] }, char: '濃', zhuyin: 'ㄋㄨㄥˊ', radical: '水', strokes: 16, words: ['濃密', '濃湯'], say: '濃，濃湯的濃', cloze: '＿湯', img: 'thick-forest.png', options: ['濃', '農', '膿', '儂'], clue: '這個字的左邊是三點水，右邊是「農」。', explain: '答案是「濃」；「農」沒有三點水，「膿」的左邊是「月」，「儂」的左邊是單人旁。', parts: ['氵', '農'], story: '左邊是三點水，和水有關，右邊的「農」念起來像「濃」。湯裡的東西很多、稠稠的，就是「濃」。', sentence: '媽媽煮了一鍋香香的玉米濃湯。', build: { layout: 'lr', show: ['？', '農'], answer: '氵', options: ['氵', '月', '亻', '木'], clue: '想一想：湯稠稠的，和什麼有關？左邊要放這個部首。' } },
      { id: 'h-密', combo: { type: '形聲字', pict: '上面是寶蓋頭，中間是「必」，下面是「山」。山裡的樹木長得又多又擠，就是「密」。' }, char: '密', zhuyin: 'ㄇㄧˋ', radical: '宀', strokes: 11, words: ['濃密', '祕密'], say: '密，祕密的密', cloze: '祕＿', img: 'thick-forest.png', options: ['密', '蜜', '宓', '秘'], clue: '這個字的下面是「山」。', explain: '答案是「密」，下面是「山」；「蜜」的下面是「虫」，「宓」的下面沒有山，「秘」的左邊是禾字旁。', parts: ['宀', '必', '山'], story: '上面是寶蓋頭，中間是「必」，下面是「山」。山裡的樹木長得又多又擠，就是「密」；不讓別人知道的事，也叫「祕密」。', sentence: '這是我和好朋友的小祕密。' },
      { id: 'h-嗝', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['鬲', 's', '']] }, char: '嗝', zhuyin: 'ㄍㄜˊ', radical: '口', strokes: 13, words: ['打嗝', '飽嗝'], say: '嗝，飽嗝的嗝', cloze: '飽＿', img: 'hiccup.png', options: ['嗝', '隔', '膈', '鬲'], clue: '這個字的左邊是口字旁，右邊是「鬲」。', explain: '答案是「嗝」；「隔」的左邊是「阝」，「膈」的左邊是「月」，「鬲」沒有口字旁。', parts: ['口', '鬲'], story: '左邊是口字旁，和嘴巴有關，右邊的「鬲」念起來像「嗝」。吃太飽，嘴巴發出「嗝」的一聲，就是「嗝」。', sentence: '弟弟喝完汽水，一直打嗝。', build: { layout: 'lr', show: ['？', '鬲'], answer: '口', options: ['口', '阝', '月', '扌'], clue: '想一想：打嗝的聲音從身體的哪裡出來？' } },
      { id: 'h-漿', combo: { layout: 'tb', parts: [['將', 's', ''], ['水', 'm', '水']] }, char: '漿', zhuyin: 'ㄐㄧㄤ', radical: '水', strokes: 15, words: ['泥漿', '豆漿'], say: '漿，豆漿的漿', cloze: '豆＿', img: 'mud.png', options: ['漿', '槳', '獎', '醬'], clue: '這個字的上面是「將」，下面是「水」。', explain: '答案是「漿」，下面是「水」；「槳」的下面是「木」，「獎」的下面是「大」，「醬」的下面是「酉」。', parts: ['將', '水'], story: '上面的「將」念起來像「漿」，下面是「水」。濃濃稠稠的水，就是「漿」。', sentence: '早餐我喝了一杯熱豆漿。', build: { layout: 'tb', show: ['將', '？'], answer: '水', options: ['水', '木', '大', '酉'], clue: '想一想：泥漿、豆漿都是濃濃的液體，下面要放什麼？' } },
      { id: 'h-驚', combo: { layout: 'tb', parts: [['敬', 's', ''], ['馬', 'm', '馬']] }, char: '驚', zhuyin: 'ㄐㄧㄥ', radical: '馬', strokes: 23, words: ['驚呼', '吃驚'], say: '驚，吃驚的驚', cloze: '吃＿', img: 'gasp.png', options: ['驚', '警', '敬', '擎'], clue: '這個字的上面是「敬」，下面是「馬」。', explain: '答案是「驚」，下面是「馬」；「警」的下面是「言」，「敬」的下面沒有東西，「擎」的下面是「手」。', parts: ['敬', '馬'], story: '上面的「敬」念起來像「驚」，下面是「馬」。馬兒被嚇到，跳了起來，就是「驚」。', sentence: '突然打了一聲大雷，大家都吃了一驚。', build: { layout: 'tb', show: ['敬', '？'], answer: '馬', options: ['馬', '言', '手', '心'], clue: '想一想：很久以前，哪一種動物被嚇到會跳起來？' } },
      { id: 'h-噴', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['賁', 's', '']] }, char: '噴', zhuyin: 'ㄆㄣ', radical: '口', strokes: 15, words: ['噴發', '噴水'], say: '噴，噴水的噴', cloze: '＿水', img: 'erupt.png', options: ['噴', '憤', '墳', '債'], clue: '這個字的左邊是口字旁，右邊是「賁」。', explain: '答案是「噴」；「憤」的左邊是豎心旁，「墳」的左邊是土字旁，「債」的左邊是單人旁。', parts: ['口', '賁'], story: '左邊是口字旁，右邊的「賁」念起來像「噴」。從嘴巴用力吐出來、往外衝出來，就是「噴」。', sentence: '公園的噴水池好漂亮。', build: { layout: 'lr', show: ['？', '賁'], answer: '口', options: ['口', '忄', '土', '亻'], clue: '想一想：用力把水吐出來，要用身體的哪裡？' } },
      { id: 'h-蹦', combo: { layout: 'lr', parts: [['⻊', 'm', '腳'], ['崩', 's', '']] }, char: '蹦', zhuyin: 'ㄅㄥˋ', radical: '足', strokes: 18, words: ['活蹦亂跳', '蹦跳'], say: '蹦，蹦跳的蹦', cloze: '＿跳', img: 'lively-fish.png', options: ['蹦', '崩', '繃', '嘣'], clue: '這個字的左邊是足字旁，右邊是「崩」。', explain: '答案是「蹦」；「崩」沒有足字旁，「繃」的左邊是糸字旁，「嘣」的左邊是口字旁。', parts: ['⻊', '崩'], story: '左邊是足字旁，和腳有關，右邊的「崩」念起來像「蹦」。用腳一跳一跳的，就是「蹦」。', sentence: '小兔子在草地上蹦來蹦去。', build: { layout: 'lr', show: ['？', '崩'], answer: '⻊', options: ['⻊', '糸', '口', '山'], clue: '想一想：跳起來要用身體的哪裡？' } },
      { id: 'h-集', combo: { type: '會意字', pict: '上面是「隹」，就是小鳥，下面是「木」。很多小鳥停在樹上，聚在一起，就是「集」。' }, char: '集', zhuyin: 'ㄐㄧˊ', radical: '隹', strokes: 12, words: ['集合', '市集'], say: '集，市集的集', cloze: '市＿', img: 'gather.png', options: ['集', '焦', '售', '雜'], clue: '這個字的上面是小鳥「隹」，下面是「木」。', explain: '答案是「集」；「焦」的下面是四點，「售」的下面是「口」，「雜」的左邊是「九」和「木」。', parts: ['隹', '木'], story: '上面是「隹」，就是小鳥，下面是「木」。很多小鳥停在樹上，聚在一起，就是「集」。', sentence: '週末我們去市集買水果。' }
    ],
    vocab: [
      { id: 'v-之', word: '之', meaning: '和「的」意思一樣，常用在書上的說法。', example: '這是一趟月世界＿旅。', img: 'moon-trip.png', options: ['之', '山丘', '入迷', '泥漿'] },
      { id: 'v-神祕', word: '神祕', meaning: '讓人猜不透、很想知道的樣子。', example: '這座古老的城堡好＿＿，大家都想進去看看。', img: 'mysterious.png', options: ['神祕', '打嗝', '集合', '大象'] },
      { id: 'v-仙境', word: '仙境', meaning: '像故事裡仙人住的、很美的地方。', example: '雲霧中的山谷好美，像＿＿一樣。', img: 'fairyland.png', options: ['仙境', '泥漿', '許多', '噴發'] },
      { id: 'v-懷抱', word: '懷抱', meaning: '兩隻手臂圍起來抱著的地方。', example: '小寶寶躺在媽媽的＿＿裡睡著了。', img: 'embrace.png', options: ['懷抱', '紋路', '驚呼', '之'] },
      { id: 'v-拜訪', cloze: true, clozeOptions: ['拜訪', '打破', '吃掉', '丟掉'], word: '拜訪', meaning: '到別人那裡去看一看、問候。', example: '週末我們去＿＿住在鄉下的外公。', img: 'visit-moon.png', options: ['拜訪', '灰色', '濃密', '打嗝'] },
      { id: 'v-目的地', word: '目的地', meaning: '要去的那個地方。', example: '坐了好久的車，終於到了＿＿＿。', img: 'destination.png', options: ['目的地', '泥火山', '神祕', '集合'] },
      { id: 'v-山丘', word: '山丘', meaning: '小小的、不高的山。', example: '我們爬上小＿＿，看到整個村子。', img: 'hills.png', options: ['山丘', '懷抱', '噴發', '入迷'] },
      { id: 'v-大象', word: '大象', meaning: '鼻子長長、耳朵大大的大型動物。', example: '動物園的＿＿用長鼻子幫自己洗澡。', img: 'elephant.png', options: ['大象', '仙境', '驚呼', '紋路'] },
      { id: 'v-灰色', word: '灰色', meaning: '像灰塵一樣，介在黑和白中間的顏色。', example: '下雨前，天空變成了＿＿。', img: 'gray.png', options: ['灰色', '拜訪', '泥漿', '神祕'] },
      { id: 'v-許多', word: '許多', meaning: '很多。', example: '花園裡飛來了＿＿蝴蝶。', img: 'many-lines.png', options: ['許多', '目的地', '打嗝', '懷抱'] },
      { id: 'v-紋路', word: '紋路', meaning: '東西表面上一條一條的線。', example: '樹幹切開後，可以看到一圈一圈的＿＿。', img: 'lines.png', options: ['紋路', '山丘', '活蹦亂跳', '之'] },
      { id: 'v-濃密', cloze: true, clozeOptions: ['濃密', '稀少', '矮小', '乾淨'], word: '濃密', meaning: '長得又多又擠，看不到空隙。', example: '森林裡的大樹長得好＿＿，陽光都照不進來。', img: 'thick-forest.png', options: ['濃密', '大象', '集合', '仙境'] },
      { id: 'v-泥火山', word: '泥火山', meaning: '從地底冒出泥巴和氣體的小山。', example: '這座＿＿＿一直冒出咕嚕咕嚕的泥巴。', img: 'mud-volcano.png', options: ['泥火山', '灰色', '入迷', '拜訪'] },
      { id: 'v-打嗝', word: '打嗝', meaning: '吃太飽時，喉嚨發出「嗝」的聲音。', example: '弟弟吃得太快，一直＿＿。', img: 'hiccup.png', options: ['打嗝', '許多', '神祕', '山丘'] },
      { id: 'v-泥漿', word: '泥漿', meaning: '泥土和水混在一起，稠稠的泥水。', example: '下過大雨，路上都是黏黏的＿＿。', img: 'mud.png', options: ['泥漿', '目的地', '紋路', '驚呼'] },
      { id: 'v-驚呼', word: '驚呼', meaning: '因為吃驚或害怕而大叫出來。', example: '魔術師變出一隻鴿子，大家都＿＿起來。', img: 'gasp.png', options: ['驚呼', '濃密', '懷抱', '大象'] },
      { id: 'v-噴發', cloze: true, clozeOptions: ['噴發', '睡著', '停住', '結冰'], word: '噴發', meaning: '很用力的從裡面衝出來。', example: '火山＿＿時，冒出好多煙和火。', img: 'erupt.png', options: ['噴發', '泥火山', '許多', '仙境'] },
      { id: 'v-活蹦亂跳', word: '活蹦亂跳', meaning: '又跑又跳，很有精神的樣子。', example: '剛釣上來的魚還＿＿＿＿的。', img: 'lively-fish.png', options: ['活蹦亂跳', '泥漿', '灰色', '拜訪'] },
      { id: 'v-入迷', cloze: true, clozeOptions: ['入迷', '無聊', '生氣', '害怕'], word: '入迷', meaning: '喜歡得忘了旁邊的事。', example: '這本故事書太好看了，我看得好＿＿。', img: 'absorbed.png', options: ['入迷', '打嗝', '之', '濃密'] },
      { id: 'v-集合', cloze: true, clozeOptions: ['集合', '分開', '逃走', '躲起來'], word: '集合', meaning: '大家聚在一起。', example: '下課鐘響，大家到操場＿＿排隊。', img: 'gather.png', options: ['集合', '噴發', '目的地', '山丘'] }
    ],
    charwords: [
      { id: 'cw-之', char: '之', img: 'cw-after-dinner.png', charMeaning: '的；也可以說「以後」。', word: '之後', meaning: '在一件事情以後。', example: '吃完晚飯＿＿，我們去公園散步。', options: ['之後', '環境', '題目', '豆漿'] },
      { id: 'cw-境', char: '境', img: 'cw-clean-park.png', charMeaning: '一塊地方、四周的樣子。', word: '環境', meaning: '我們四周的地方，像空氣、水、土地。', example: '大家一起撿垃圾，讓＿＿變乾淨。', options: ['環境', '懷念', '沙丘', '吃驚'] },
      { id: 'cw-懷', char: '懷', img: 'cw-miss-grandpa.png', charMeaning: '放在心上、想念。', word: '懷念', meaning: '一直想著以前的人或事。', example: '我好＿＿和爺爺一起釣魚的日子。', options: ['懷念', '訪問', '灰塵', '市集'] },
      { id: 'cw-訪', char: '訪', img: 'cw-interview.png', charMeaning: '去問、去看。', word: '訪問', meaning: '去找人問問題、聊一聊。', example: '小記者拿著麥克風＿＿校長。', options: ['訪問', '題目', '花紋', '噴水'] },
      { id: 'cw-目', char: '目', img: 'cw-hard-question.png', charMeaning: '眼睛；也指要回答的題。', word: '題目', meaning: '考試或作業裡要回答的問題。', example: '這次考試的＿＿有一點難。', options: ['題目', '沙丘', '濃湯', '蹦跳'] },
      { id: 'cw-丘', char: '丘', img: 'cw-sand-dune.png', charMeaning: '小山。', word: '沙丘', meaning: '風把沙子吹成的小山。', example: '沙漠裡有一座又一座的＿＿。', options: ['沙丘', '象鼻', '祕密', '之後'] },
      { id: 'cw-象', char: '象', img: 'cw-elephant-trunk.png', charMeaning: '大象。', word: '象鼻', meaning: '大象長長的鼻子。', example: '大象用長長的＿＿把水噴到背上。', options: ['象鼻', '灰塵', '飽嗝', '環境'] },
      { id: 'cw-灰', char: '灰', img: 'cw-dusty-shelf.png', charMeaning: '細細的粉末。', word: '灰塵', meaning: '飄在空氣裡、落在東西上的小小髒東西。', example: '好久沒打掃，書櫃上都是＿＿。', options: ['灰塵', '也許', '豆漿', '懷念'] },
      { id: 'cw-許', char: '許', img: 'cw-maybe-rain.png', charMeaning: '可能。', word: '也許', meaning: '可能會這樣，但是還不確定。', example: '天空黑黑的，＿＿等一下會下雨。', options: ['也許', '花紋', '吃驚', '訪問'] },
      { id: 'cw-紋', char: '紋', img: 'cw-pattern-shirt.png', charMeaning: '一條一條的線或花樣。', word: '花紋', meaning: '東西上面好看的圖案或線條。', example: '姐姐的裙子上有藍色的＿＿。', options: ['花紋', '濃湯', '噴水', '題目'] },
      { id: 'cw-濃', char: '濃', img: 'cw-corn-soup.png', charMeaning: '稠稠的、很多的。', word: '濃湯', meaning: '煮得稠稠的、料很多的湯。', example: '冬天喝一碗熱熱的玉米＿＿，好溫暖。', options: ['濃湯', '祕密', '蹦跳', '沙丘'] },
      { id: 'cw-密', char: '密', img: 'cw-secret.png', charMeaning: '不讓別人知道的。', word: '祕密', meaning: '不想讓別人知道的事。', example: '妹妹在我耳邊小聲說了一個＿＿。', options: ['祕密', '飽嗝', '市集', '象鼻'] },
      { id: 'cw-嗝', char: '嗝', img: 'cw-full-burp.png', charMeaning: '從喉嚨發出的「嗝」聲。', word: '飽嗝', meaning: '吃得太飽，打出來的嗝。', example: '爸爸吃完大餐，打了一個好大的＿＿。', options: ['飽嗝', '豆漿', '之後', '灰塵'] },
      { id: 'cw-漿', char: '漿', img: 'cw-soy-milk.png', charMeaning: '濃濃稠稠的液體。', word: '豆漿', meaning: '用黃豆磨出來的白色飲料。', example: '早餐我喝了一杯熱＿＿。', options: ['豆漿', '吃驚', '環境', '也許'] },
      { id: 'cw-驚', char: '驚', img: 'cw-surprise-gift.png', charMeaning: '嚇了一跳。', word: '吃驚', meaning: '遇到想不到的事，嚇了一跳。', example: '打開禮物看到小狗，妹妹好＿＿。', options: ['吃驚', '噴水', '懷念', '花紋'] },
      { id: 'cw-噴', char: '噴', img: 'cw-fountain.png', charMeaning: '用力往外衝出來。', word: '噴水', meaning: '把水用力的往外射出來。', example: '公園的水池會＿＿，好漂亮。', options: ['噴水', '蹦跳', '訪問', '濃湯'] },
      { id: 'cw-蹦', char: '蹦', img: 'cw-hopping-kids.png', charMeaning: '一跳一跳的。', word: '蹦跳', meaning: '高高興興的跳來跳去。', example: '放學了，小朋友開心的在操場上＿＿。', options: ['蹦跳', '市集', '題目', '祕密'] },
      { id: 'cw-集', char: '集', img: 'cw-market.png', charMeaning: '聚在一起。', word: '市集', meaning: '很多人擺攤賣東西、買東西的地方。', example: '週末的＿＿有好多新鮮的水果。', options: ['市集', '之後', '象鼻', '飽嗝'] }
    ],
    idioms: [
      { id: 'i-不速之客', situationImg: 'id-surprise-guest.png',
        anim: {
          fix: { a: { mom: ['👩', 12, 62, 13], kid: ['🧒', 46, 66, 11], food: ['🍲', 30, 86, 11] }, s: { 3: [['in', 'guest'], ['mv', 'guest', [64, 64, 1200]]] } },
          bg: 'home', a: { fam: ['👨‍👩‍👧', 30, 64, 14], food: ['🍲', 30, 44, 10], door: ['🚪', 80, 60, 16], guest: ['🧔', 80, 64, 12, 'h'], bell: ['🔔', 80, 30, 10, 'h'] },
          s: [['一家人正在吃晚餐。', [['bob', 'fam']]],
            ['叮咚！門鈴突然響了。', [['in', 'bell'], ['shake', 'bell']]],
            ['沒有約好的客人，自己跑來了。', [['in', 'guest'], ['mv', 'guest', [58, 64, 900]]]]] },
        idiom: '不速之客', char: '之', meaning: '沒有被邀請，自己跑來的客人。', example: '野餐的時候，一隻螞蟻成了不速之客。', situation: '一家人正在吃晚餐，沒有約好的鄰居突然跑來按門鈴。',
        fill: { options: ['我們在吃蛋糕時，一隻小貓跑進來，真是＿＿＿＿。', '我們邀請好朋友來家裡玩，他真是＿＿＿＿。'], clue: '提示：哪一句的客人是沒有被邀請、自己跑來的？', explain: '第一句用得對：小貓沒有被邀請，自己跑進來。好朋友是被邀請來的。' } },
      { id: 'i-眉清目秀', situationImg: 'id-handsome-boy.png',
        anim: { bg: 'school', a: { boy: ['👦', 16, 64, 14], kids: ['👧', 74, 66, 12], spark: ['✨', 50, 34, 10, 'h'] },
          s: [['新同學走進教室。', [['mv', 'boy', [46, 64, 1000]]]],
            ['他的眉毛整齊，眼睛亮亮的。', [['in', 'spark'], ['pop', 'spark']]],
            ['大家都說他長得好清秀。', [['jump', 'kids']]]] },
        idiom: '眉清目秀', char: '目', meaning: '眉毛和眼睛長得很好看，樣子很清秀。', example: '小表弟長得眉清目秀，大家都喜歡他。', situation: '新同學的眉毛整整齊齊，眼睛亮亮的，長得好清秀。',
        fill: { options: ['這個小男孩長得＿＿＿＿，好討人喜歡。', '他跑步跑得好快，真是＿＿＿＿。'], clue: '提示：哪一句是在說長相好看？', explain: '第一句用得對：說的是小男孩長得好看。跑得快和長相沒有關係。' } },
      { id: 'i-包羅萬象', situationImg: 'id-big-store.png',
        anim: { bg: 'room', a: { kid: ['🧒', 14, 66, 12], toy: ['🧸', 40, 50, 10, 'h'], book: ['📚', 56, 50, 10, 'h'], fruit: ['🍎', 72, 50, 10, 'h'], shoe: ['👟', 88, 50, 10, 'h'] },
          s: [['小明走進百貨公司。', [['mv', 'kid', [26, 66, 800]]]],
            ['有玩具、有書。', [['in', 'toy'], ['in', 'book']]],
            ['還有水果、有鞋子。', [['in', 'fruit'], ['in', 'shoe']]],
            ['什麼都有，真是應有盡有！', [['jump', 'kid'], ['bob', 'toy']]]] },
        idiom: '包羅萬象', char: '象', meaning: '內容很多很豐富，什麼都有。', example: '這本百科全書包羅萬象，什麼都查得到。', situation: '百貨公司裡有玩具、書、水果、衣服和鞋子，什麼都買得到。',
        fill: { options: ['夜市的攤位＿＿＿＿，吃的、玩的都有。', '冰箱裡只剩一顆蛋，真是＿＿＿＿。'], clue: '提示：哪一句是說東西很多、什麼都有？', explain: '第一句用得對：夜市吃的玩的都有。冰箱只剩一顆蛋，剛好相反。' } },
      { id: 'i-灰頭土臉', situationImg: 'id-dusty-face.png',
        anim: {
          fix: { a: { sand: ['🏖️', 76, 76, 15], dust: ['💨', 34, 74, 11] }, s: { 2: [['in', 'dust'], ['spin', 'kid']] } },
          bg: 'park', a: { kid: ['🧒', 50, 64, 14], sand: ['🟫', 50, 78, 16], dust: ['💨', 50, 46, 12, 'h'] },
          s: [['弟弟在沙坑裡玩。', [['bob', 'kid']]],
            ['他滾來滾去，沙子飛起來。', [['spin', 'kid'], ['in', 'dust'], ['wig', 'dust']]],
            ['弟弟的臉和頭髮都髒兮兮的。', [['shake', 'kid']]]] },
        idiom: '灰頭土臉', char: '灰', meaning: '頭上、臉上都是灰塵，髒髒的樣子。', example: '打掃完倉庫，爸爸弄得灰頭土臉。', situation: '弟弟在沙坑裡滾來滾去，頭上臉上都是沙子和灰塵。',
        fill: { options: ['大掃除以後，哥哥弄得＿＿＿＿。', '剛洗完澡，他看起來＿＿＿＿。'], clue: '提示：哪一句是說弄得髒兮兮的？', explain: '第一句用得對：大掃除會弄得一身灰。剛洗完澡是乾乾淨淨的。' } },
      { id: 'i-大驚小怪', situationImg: 'id-ant-scream.png',
        anim: { bg: 'home', a: { girl: ['👧', 40, 64, 14], ant: ['🐜', 64, 74, 7], chair: ['🪑', 22, 70, 14], mom: ['👩', 82, 62, 14, 'h'] },
          s: [['妹妹看到一隻小螞蟻。', [['wig', 'ant']]],
            ['她嚇得大叫，跳到椅子上。', [['shake', 'girl'], ['mv', 'girl', [22, 54, 600]]]],
            ['媽媽說：小螞蟻不用怕啦！', [['in', 'mom'], ['bob', 'mom']]]] },
        idiom: '大驚小怪', char: '驚', meaning: '為了一點小事，就很吃驚、大聲嚷嚷。', example: '只是下一點小雨，不用大驚小怪。', situation: '妹妹看到一隻小螞蟻，就嚇得大叫、跳到椅子上。',
        fill: { options: ['只是掉了一枝鉛筆，不用＿＿＿＿。', '房子失火了，大家趕快逃，真是＿＿＿＿。'], clue: '提示：哪一句是為了一點小事就很吃驚？', explain: '第一句用得對：掉一枝鉛筆是小事。房子失火是大事，趕快逃是應該的。' } },
      { id: 'i-密不可分', situationImg: 'id-best-friends.png',
        anim: { bg: 'school', a: { a: ['👦', 30, 64, 14], b: ['🧒', 46, 64, 14], heart: ['💞', 38, 38, 12, 'h'] },
          s: [['小明和小華是好朋友。', [['bob', 'a'], ['bob', 'b']]],
            ['上學一起走，下課一起玩。', [['mv', 'a', [56, 64, 900]], ['mv', 'b', [72, 64, 900]]]],
            ['兩個人總是黏在一起。', [['in', 'heart'], ['mv', 'heart', [64, 38, 600]], ['pop', 'heart']]]] },
        idiom: '密不可分', char: '密', meaning: '關係很親近，分也分不開。', example: '魚和水的關係密不可分。', situation: '小明和小華上學一起走，下課一起玩，兩個人總是黏在一起。',
        fill: { options: ['植物和陽光的關係＿＿＿＿。', '他們吵架以後不說話了，真是＿＿＿＿。'], clue: '提示：哪一句是說關係很親近、分不開？', explain: '第一句用得對：植物少不了陽光。吵架不說話，是分開了。' } }
    ],
    fix: [
      { id: 'fx-之', char: '之', wrong: '支', sentence: '吃完飯之後，我們去散步。', options: ['之', '支', '芝'], clue: '這裡是說「以後」，想一想，哪一個字的上面是一點？', explain: '要改成「之」。「以後」可以說「之後」；「支」是一支筆的支。' },
      { id: 'fx-境', char: '境', wrong: '鏡', sentence: '我們要愛護環境。', options: ['境', '鏡', '竟'], clue: '這裡是說四周的地方，想一想，哪一個字的左邊是土字旁？', explain: '要改成「境」。四周的地方是「環境」；「鏡」是鏡子的鏡。' },
      { id: 'fx-懷', char: '懷', wrong: '壞', sentence: '我好懷念外婆煮的菜。', options: ['懷', '壞', '壤'], clue: '這裡是說心裡想著，想一想，哪一個字的左邊是豎心旁？', explain: '要改成「懷」。心裡想著以前的事是「懷念」；「壞」是壞掉的壞。' },
      { id: 'fx-訪', char: '訪', wrong: '防', sentence: '記者來學校訪問校長。', options: ['訪', '防', '房'], clue: '這裡是說去問問題，想一想，哪一個字的左邊是言字旁？', explain: '要改成「訪」。去問問題是「訪問」；「防」是預防的防。' },
      { id: 'fx-目', char: '目', wrong: '日', sentence: '這一題的題目好難。', options: ['目', '日', '白'], clue: '這裡是說要回答的問題，想一想，哪一個字裡面有兩橫？', explain: '要改成「目」。要回答的問題是「題目」；「日」是太陽的日。' },
      { id: 'fx-丘', char: '丘', wrong: '兵', sentence: '我們爬上一座小山丘。', options: ['丘', '兵', '斤'], clue: '這裡是說小山，想一想，哪一個字的下面沒有兩點？', explain: '要改成「丘」。小山是「山丘」；「兵」是士兵的兵。' },
      { id: 'fx-象', char: '象', wrong: '像', sentence: '動物園的大象好高大。', options: ['象', '像', '橡'], clue: '這裡是說一種動物，想一想，哪一個字的左邊沒有單人旁？', explain: '要改成「象」。長鼻子的動物是「大象」；「像」是好像的像。' },
      { id: 'fx-灰', char: '灰', wrong: '火', sentence: '書櫃上積了一層灰塵。', options: ['灰', '火', '恢'], clue: '這裡是說髒髒的粉末，想一想，哪一個字的上面像一隻手？', explain: '要改成「灰」。髒髒的粉末是「灰塵」；「火」是火車的火。' },
      { id: 'fx-許', char: '許', wrong: '午', sentence: '天黑了，也許快下雨了。', options: ['許', '午', '評'], clue: '這裡是說可能，想一想，哪一個字的左邊是言字旁？', explain: '要改成「許」。可能是「也許」；「午」是中午的午。' },
      { id: 'fx-紋', char: '紋', wrong: '蚊', sentence: '這件衣服有漂亮的花紋。', options: ['紋', '蚊', '汶'], clue: '這裡是說好看的圖案，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「紋」。好看的圖案是「花紋」；「蚊」是蚊子的蚊。' },
      { id: 'fx-濃', char: '濃', wrong: '農', sentence: '媽媽煮了一鍋玉米濃湯。', options: ['濃', '農', '膿'], clue: '這裡是說稠稠的湯，想一想，哪一個字的左邊是三點水？', explain: '要改成「濃」。稠稠的湯是「濃湯」；「農」是農夫的農。' },
      { id: 'fx-密', char: '密', wrong: '蜜', sentence: '這是我們兩個的祕密。', options: ['密', '蜜', '宓'], clue: '這裡是說不讓別人知道的事，想一想，哪一個字的下面是「山」？', explain: '要改成「密」。不讓別人知道的事是「祕密」；「蜜」是蜂蜜的蜜。' },
      { id: 'fx-嗝', char: '嗝', wrong: '隔', sentence: '弟弟喝完汽水一直打嗝。', options: ['嗝', '隔', '膈'], clue: '這裡是說喉嚨發出的聲音，想一想，哪一個字的左邊是口字旁？', explain: '要改成「嗝」。喉嚨發出的聲音是「打嗝」；「隔」是隔壁的隔。' },
      { id: 'fx-漿', char: '漿', wrong: '獎', sentence: '早餐我喝了一杯豆漿。', options: ['漿', '獎', '槳'], clue: '這裡是說一種飲料，想一想，哪一個字的下面是「水」？', explain: '要改成「漿」。黃豆磨出來的飲料是「豆漿」；「獎」是得獎的獎。' },
      { id: 'fx-驚', char: '驚', wrong: '警', sentence: '看到禮物，妹妹好吃驚。', options: ['驚', '警', '敬'], clue: '這裡是說嚇一跳，想一想，哪一個字的下面是「馬」？', explain: '要改成「驚」。嚇一跳是「吃驚」；「警」是警察的警。' },
      { id: 'fx-噴', char: '噴', wrong: '憤', sentence: '公園的水池會噴水。', options: ['噴', '憤', '墳'], clue: '這裡是說水往外衝，想一想，哪一個字的左邊是口字旁？', explain: '要改成「噴」。水往外衝是「噴水」；「憤」是生氣的意思。' },
      { id: 'fx-蹦', char: '蹦', wrong: '崩', sentence: '小兔子在草地上蹦跳。', options: ['蹦', '崩', '繃'], clue: '這裡是說用腳跳，想一想，哪一個字的左邊是足字旁？', explain: '要改成「蹦」。用腳一跳一跳是「蹦跳」；「崩」是山崩的崩。' },
      { id: 'fx-集', char: '集', wrong: '焦', sentence: '週末我們去逛市集。', options: ['集', '焦', '售'], clue: '這裡是說很多人買賣東西的地方，想一想，哪一個字的下面是「木」？', explain: '要改成「集」。很多人買賣東西的地方是「市集」；「焦」是燒焦的焦。' }
    ],
    similar: [
      { id: 's1', meaning: '「大＿」是鼻子長長的大動物。', sentence: '動物園的大＿在噴水。', frame: '大＿', options: ['象', '像'], answer: '象', clue: '提示：這個字的左邊沒有單人旁。', explain: '答案是「象」；「像」是好像的像，左邊有單人旁。' },
      { id: 's2', meaning: '「好＿」是看起來差不多、很相似。', sentence: '山丘好＿一頭大象。', frame: '好＿', options: ['像', '象'], answer: '像', clue: '提示：這句話在比較兩樣東西，左邊有單人旁。', explain: '答案是「像」；「象」是大象的象，沒有單人旁。' },
      { id: 's3', meaning: '「花＿」是東西上好看的圖案。', sentence: '這條手帕有可愛的花＿。', frame: '花＿', options: ['紋', '蚊'], answer: '紋', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「紋」；「蚊」是蚊子的蚊，左邊是虫字旁。' },
      { id: 's4', meaning: '「＿子」是會叮人、讓人很癢的小蟲。', sentence: '晚上有一隻＿子在耳邊飛。', frame: '＿子', options: ['蚊', '紋'], answer: '蚊', clue: '提示：這句話在說小蟲，左邊是虫字旁。', explain: '答案是「蚊」；「紋」是花紋的紋，左邊是糸字旁。' },
      { id: 's5', meaning: '「＿湯」是煮得稠稠的湯。', sentence: '晚餐有一碗玉米＿湯。', frame: '＿湯', options: ['濃', '農'], answer: '濃', clue: '提示：這個字的左邊是三點水。', explain: '答案是「濃」；「農」是農夫的農，沒有三點水。' },
      { id: 's6', meaning: '「＿夫」是在田裡種菜、種稻的人。', sentence: '＿夫在田裡插秧。', frame: '＿夫', options: ['農', '濃'], answer: '農', clue: '提示：這句話在說種田的人，沒有三點水。', explain: '答案是「農」；「濃」是濃湯的濃，左邊是三點水。' },
      { id: 's7', meaning: '「祕＿」是不想讓別人知道的事。', sentence: '我跟你說一個小祕＿。', frame: '祕＿', options: ['密', '蜜'], answer: '密', clue: '提示：這個字的下面是「山」。', explain: '答案是「密」；「蜜」是蜂蜜的蜜，下面是「虫」。' },
      { id: 's8', meaning: '「蜂＿」是蜂巢裡金黃色、甜甜的東西。', sentence: '麵包上塗了甜甜的蜂＿。', frame: '蜂＿', options: ['蜜', '密'], answer: '蜜', clue: '提示：這句話在說甜甜的食物，下面是「虫」。', explain: '答案是「蜜」；「密」是祕密的密，下面是「山」。' },
      { id: 's9', meaning: '「吃＿」是嚇了一跳。', sentence: '聽到這個消息，大家都很吃＿。', frame: '吃＿', options: ['驚', '警'], answer: '驚', clue: '提示：這個字的下面是「馬」。', explain: '答案是「驚」；「警」是警察的警，下面是「言」。' },
      { id: 's10', meaning: '「＿察」是保護大家安全、抓壞人的人。', sentence: '＿察叔叔在路口指揮交通。', frame: '＿察', options: ['警', '驚'], answer: '警', clue: '提示：這句話在說一種工作，下面是「言」。', explain: '答案是「警」；「驚」是吃驚的驚，下面是「馬」。' },
      { id: 's11', meaning: '「豆＿」是黃豆磨成的飲料。', sentence: '早餐店的豆＿熱熱的。', frame: '豆＿', options: ['漿', '獎'], answer: '漿', clue: '提示：這個字的下面是「水」。', explain: '答案是「漿」；「獎」是得獎的獎，下面是「大」。' },
      { id: 's12', meaning: '「得＿」是比賽表現很好，被選為前幾名。', sentence: '哥哥畫畫比賽得＿了。', frame: '得＿', options: ['獎', '漿'], answer: '獎', clue: '提示：這句話在說比賽，下面是「大」。', explain: '答案是「獎」；「漿」是豆漿的漿，下面是「水」。' }
    ],
    listen: [
      { id: 'l1', text: '小小的、不高的山。', answer: 0, options: [{ text: '山丘', img: 'hills.png' }, { text: '泥漿', img: 'mud.png' }, { text: '大象', img: 'elephant.png' }, { text: '集合', img: 'gather.png' }] },
      { id: 'l2', text: '吃太飽時，喉嚨發出「嗝」的聲音。', answer: 0, options: [{ text: '打嗝', img: 'hiccup.png' }, { text: '驚呼', img: 'gasp.png' }, { text: '入迷', img: 'absorbed.png' }, { text: '仙境', img: 'fairyland.png' }] },
      { id: 'l3', text: '泥土和水混在一起，稠稠的泥水。', answer: 0, options: [{ text: '泥漿', img: 'mud.png' }, { text: '灰色', img: 'gray.png' }, { text: '紋路', img: 'lines.png' }, { text: '懷抱', img: 'embrace.png' }] },
      { id: 'l4', text: '因為吃驚或害怕而大叫出來。', answer: 0, options: [{ text: '驚呼', img: 'gasp.png' }, { text: '打嗝', img: 'hiccup.png' }, { text: '拜訪', img: 'visit-moon.png' }, { text: '濃密', img: 'thick-forest.png' }] },
      { id: 'l5', text: '又跑又跳，很有精神的樣子。', answer: 0, options: [{ text: '活蹦亂跳', img: 'lively-fish.png' }, { text: '神祕', img: 'mysterious.png' }, { text: '山丘', img: 'hills.png' }, { text: '噴發', img: 'erupt.png' }] },
      { id: 'l6', text: '東西表面上一條一條的線。', answer: 0, options: [{ text: '紋路', img: 'lines.png' }, { text: '泥火山', img: 'mud-volcano.png' }, { text: '目的地', img: 'destination.png' }, { text: '大象', img: 'elephant.png' }] },
      { id: 'l7', text: '喜歡得忘了旁邊的事。', answer: 0, options: [{ text: '入迷', img: 'absorbed.png' }, { text: '集合', img: 'gather.png' }, { text: '灰色', img: 'gray.png' }, { text: '泥漿', img: 'mud.png' }] },
      { id: 'l8', text: '大家聚在一起。', answer: 0, options: [{ text: '集合', img: 'gather.png' }, { text: '拜訪', img: 'visit-moon.png' }, { text: '懷抱', img: 'embrace.png' }, { text: '噴發', img: 'erupt.png' }] }
    ],
    phrase: {
      fillLabels: { before: '', answer: '量詞疊字', noun: '怎麼樣的東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的量詞疊字，說說看。',
      /* 短語一：一＋量詞疊字＋怎麼樣的東西（課本的例子是課文原句，這裡換成自己寫的） */
      intro: { example: '一朵朵盛開的花', img: 'pr-flowers.png',
        parts: [{ text: '一' }, { text: '朵朵', role: '量詞疊字' }, { text: '盛開的花', role: '怎麼樣的東西' }],
        explain: '先說「一」，再把量詞說兩次（朵朵），表示有很多，最後說是怎麼樣的東西。' },
      pick: [
        { id: 'ph1', img: 'pr-stars.png', before: '一', join: '', noun: '亮晶晶的星星', ask: '一什麼亮晶晶的星星', look: '再看看圖片，星星一顆一顆的。', options: ['顆顆', '條條', '本本', '輛輛'], clue: '提示：星星要用哪一個量詞來數？', explain: '答案是「顆顆」，是「一顆顆亮晶晶的星星」。' },
        { id: 'ph2', img: 'pr-fish.png', before: '一', join: '', noun: '游來游去的小魚', ask: '一什麼游來游去的小魚', look: '再看看圖片，小魚長長的。', options: ['條條', '朵朵', '座座', '顆顆'], clue: '提示：魚要用哪一個量詞來數？', explain: '答案是「條條」，是「一條條游來游去的小魚」。' },
        { id: 'ph3', img: 'pr-mountains.png', before: '一', join: '', noun: '高高的山', ask: '一什麼高高的山', look: '再看看圖片，遠方有好多山。', options: ['座座', '隻隻', '朵朵', '片片'], clue: '提示：山要用哪一個量詞來數？', explain: '答案是「座座」，是「一座座高高的山」。' },
        { id: 'ph4', img: 'pr-leaves.png', before: '一', join: '', noun: '飄落的葉子', ask: '一什麼飄落的葉子', look: '再看看圖片，葉子薄薄的。', options: ['片片', '座座', '輛輛', '條條'], clue: '提示：葉子要用哪一個量詞來數？', explain: '答案是「片片」，是「一片片飄落的葉子」。' },
        { id: 'ph5', img: 'pr-ducks.png', before: '一', join: '', noun: '排隊的小鴨', ask: '一什麼排隊的小鴨', look: '再看看圖片，有好幾隻小鴨。', options: ['隻隻', '本本', '片片', '座座'], clue: '提示：小動物要用哪一個量詞來數？', explain: '答案是「隻隻」，是「一隻隻排隊的小鴨」。' },
        { id: 'ph6', img: 'pr-books.png', before: '一', join: '', noun: '排好的書', ask: '一什麼排好的書', look: '再看看圖片，書架上有好多書。', options: ['本本', '朵朵', '隻隻', '條條'], clue: '提示：書要用哪一個量詞來數？', explain: '答案是「本本」，是「一本本排好的書」。' },
        { id: 'ph7', img: 'pr-cars.png', before: '一', join: '', noun: '停好的汽車', ask: '一什麼停好的汽車', look: '再看看圖片，停車場裡有好多車。', options: ['輛輛', '片片', '顆顆', '朵朵'], clue: '提示：車子要用哪一個量詞來數？', explain: '答案是「輛輛」，是「一輛輛停好的汽車」。' },
        { id: 'ph8', img: 'pr-clouds.png', before: '一', join: '', noun: '白白的雲', ask: '一什麼白白的雲', look: '再看看圖片，天上的雲軟軟的。', options: ['朵朵', '本本', '輛輛', '隻隻'], clue: '提示：雲要用哪一個量詞來數？', explain: '答案是「朵朵」，是「一朵朵白白的雲」。' }
      ],
      say: [],
      /* 第二個短語：疊字＋的＋做什麼＋在＋誰＋的＋哪裡（課本的例子換成自己寫的） */
      phrase2: {
        intro: { example: '乖乖的睡在媽媽的懷裡', img: 'pz-baby-sleep.png',
          parts: [{ text: '乖乖', role: '怎麼樣' }, { text: '的' }, { text: '睡', role: '做什麼' }, { text: '在' }, { text: '媽媽', role: '誰或什麼' }, { text: '的' }, { text: '懷裡', role: '哪裡' }],
          explain: '先用疊字說「怎麼樣」，再說做什麼，最後用「在……的……」說在誰的哪裡。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-bird-branch.png', before: '', join: '的', noun: '停在大樹的手臂上', ask: '小鳥怎麼樣的停在大樹的手臂上', look: '再看看圖片，小鳥輕手輕腳，不想吵醒誰？', options: ['悄悄', '大聲', '生氣', '用力'], clue: '提示：小鳥不出聲音，安安靜靜的。', explain: '答案是「悄悄」，完整的短語是「悄悄的停在大樹的手臂上」。' },
          { id: 'p2-pz2', img: 'pz-leaf-fall.png', before: '', join: '的', noun: '落在小草的頭頂上', ask: '葉子怎麼樣的落在小草的頭頂上', look: '再看看圖片，葉子落下來重不重？', options: ['輕輕', '重重', '兇兇', '吵吵'], clue: '提示：葉子很薄，落下來一點聲音也沒有。', explain: '答案是「輕輕」，完整的短語是「輕輕的落在小草的頭頂上」。' },
          { id: 'p2-pz3', img: 'pz-follow-teacher.png', before: '', join: '的', noun: '走在老師的身後', ask: '小朋友怎麼樣的走在老師的身後', look: '再看看圖片，小朋友走得快不快？', options: ['慢慢', '大聲', '生氣', '用力'], clue: '提示：小朋友一步一步，不急不忙。', explain: '答案是「慢慢」，完整的短語是「慢慢的走在老師的身後」。' },
          { id: 'p2-pz4', img: 'pz-cat-lap.png', before: '', join: '的', noun: '躺在奶奶的腿上', ask: '小貓怎麼樣的躺在奶奶的腿上', look: '再看看圖片，小貓的表情怎麼樣？', options: ['舒舒服服', '慌慌張張', '急急忙忙', '吵吵鬧鬧'], clue: '提示：小貓閉著眼睛，好放鬆。', explain: '答案是「舒舒服服」，完整的短語是「舒舒服服的躺在奶奶的腿上」。' },
          { id: 'p2-pz5', img: 'pz-sit-dad.png', before: '', join: '的', noun: '坐在爸爸的身邊', ask: '弟弟怎麼樣的坐在爸爸的身邊', look: '再看看圖片，弟弟在看書，有沒有吵鬧？', options: ['靜靜', '大聲', '吵鬧', '用力'], clue: '提示：弟弟一點聲音也沒有。', explain: '答案是「靜靜」，完整的短語是「靜靜的坐在爸爸的身邊」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-bird-branch.png', parts: ['悄悄', '的', '停', '在', '大樹', '的', '手臂上'] },
          { id: 'pz2', img: 'pz-leaf-fall.png', parts: ['輕輕', '的', '落', '在', '小草', '的', '頭頂上'] },
          { id: 'pz3', img: 'pz-follow-teacher.png', parts: ['慢慢', '的', '走', '在', '老師', '的', '身後'] },
          { id: 'pz4', img: 'pz-cat-lap.png', parts: ['舒舒服服', '的', '躺', '在', '奶奶', '的', '腿上'] },
          { id: 'pz5', img: 'pz-sit-dad.png', parts: ['靜靜', '的', '坐', '在', '爸爸', '的', '身邊'] }
        ]
      },
      words: [
        { word: '驚呼', meaning: '因為吃驚或害怕而大叫出來。', img: 'gasp.png' },
        { word: '活蹦亂跳', meaning: '又跑又跳，很有精神的樣子。', img: 'lively-fish.png' }
      ],
      choose: [
        { id: 'pw1', word: '驚呼', options: ['看到流星劃過天空，大家忍不住驚呼。', '他安安靜靜的看書，一直驚呼。'], clue: '提示：想一想，「驚呼」是嚇一跳大叫，還是安安靜靜？', explain: '第一句用得對：看到流星，大家吃驚的叫出來。安安靜靜看書，不會驚呼。' },
        { id: 'pw2', word: '活蹦亂跳', options: ['小狗的病好了，又活蹦亂跳的。', '小狗生病了，活蹦亂跳的躺在床上。'], clue: '提示：想一想，「活蹦亂跳」是很有精神，還是沒有力氣？', explain: '第一句用得對：病好了，小狗又很有精神。生病躺在床上，沒有力氣跳。' }
      ],
      make: [
        { id: 'pm1', word: '驚呼', clue: '提示：想想看，你看過什麼讓你嚇一跳、大叫出來的事？', model: '看到魔術師變出一隻兔子，我們都驚呼起來。' },
        { id: 'pm2', word: '活蹦亂跳', clue: '提示：想想看，什麼動物或人很有精神，一直跑跑跳跳？', model: '下課時，同學們在操場上活蹦亂跳。' }
      ]
    },
    pattern: [
      { key: 'liandou', id: 'ld', title: '……，連……都……', img: 'liandou.png',
        meaning: '先說一個情形，再用「連……都……」舉一個更特別的例子，讓人知道有多厲害。',
        examples: ['這碗湯好燙，連大人都不敢喝。'],
        match: [
          { id: 'pt-ld-m1', img: 'pt-big-rain.png', front: '這場雨好大，', options: ['連雨傘都被吹壞了。', '連太陽都出來晒衣服。', '連地面都乾乾的。'], clue: '提示：雨很大的時候，什麼東西也擋不住？', explain: '答案是「連雨傘都被吹壞了」：用雨傘被吹壞，說出雨有多大。' },
          { id: 'pt-ld-m2', img: 'pt-quiet-library.png', front: '圖書館裡好安靜，', options: ['連翻書的聲音都聽得到。', '連大家的歌聲都好大。', '連小狗的叫聲都吵翻天。'], clue: '提示：很安靜的時候，連很小的聲音也怎麼樣？', explain: '答案是「連翻書的聲音都聽得到」：很小的聲音也聽得到，表示真的好安靜。' },
          { id: 'pt-ld-m3', img: 'pt-cold-winter.png', front: '今天冷得不得了，', options: ['連小貓都躲進被子裡。', '連冰淇淋都融化了。', '連大家都穿著短褲。'], clue: '提示：天氣冷的時候，小動物會怎麼做？', explain: '答案是「連小貓都躲進被子裡」：小貓也怕冷，表示天氣真的好冷。' }
        ],
        conj: [
          { id: 'pt-ld-c1', full: '這個房間好暗，連窗外的光都照不進來。', img: 'pt-dark-room.png', sentence: '這個房間好暗，＿窗外的光＿照不進來。', options: ['連……都……', '當……時，……', '先……接著……最後……'], clue: '提示：先說房間很暗，再舉一個更特別的例子。數數看有幾個空格。', explain: '答案是「連……都……」：這個房間好暗，連窗外的光都照不進來。' },
          { id: 'pt-ld-c2', full: '貓頭鷹的眼睛很亮，連草叢裡的老鼠都看得見。', img: 'pt-owl-eyes.png', sentence: '貓頭鷹的眼睛很亮，＿草叢裡的老鼠＿看得見。', options: ['連……都……', '當……時，……', '先……接著……最後……'], clue: '提示：先說眼睛很亮，再舉一個更特別的例子。數數看有幾個空格。', explain: '答案是「連……都……」：貓頭鷹的眼睛很亮，連草叢裡的老鼠都看得見。' },
          { id: 'pt-ld-c3', full: '這個西瓜好重，連大力士爸爸都搬不動。', img: 'pt-heavy-melon.png', sentence: '這個西瓜好重，＿大力士爸爸＿搬不動。', options: ['連……都……', '當……時，……', '先……接著……最後……'], clue: '提示：先說西瓜很重，再舉一個更特別的例子。數數看有幾個空格。', explain: '答案是「連……都……」：這個西瓜好重，連大力士爸爸都搬不動。' }
        ],
        half: [
          { id: 'pt-ld-h1', front: '這個故事好好笑，', clue: '提示：誰聽了也忍不住笑？記得要說「連……都……」。', model: '連嚴肅的校長都笑出來了。' },
          { id: 'pt-ld-h2', front: '弟弟好喜歡吃青菜，', clue: '提示：什麼青菜很少人喜歡，弟弟也愛吃？記得要說「連……都……」。', model: '連苦瓜都吃得光光的。' }
        ],
        whole: [
          { id: 'pt-ld-w1', clue: '提示：先說一個情形，再用「連……都……」舉一個更特別的例子。想想看：風很大的時候，會怎麼樣？', model: '外面的風好大，連大樹都被吹彎了腰。' }
        ] },
      { key: 'dang', id: 'dg', title: '當……時，……', img: 'dang.png',
        meaning: '「當」後面先說一件事，接著說那個時候發生的事。',
        examples: ['當我看到彩虹時，忍不住大叫起來。'],
        match: [
          { id: 'pt-dg-m1', img: 'pt-fireworks-wow.png', front: '當煙火在天上綻放時，', options: ['大家都抬頭拍手。', '大家都低頭睡覺。', '煙火掉進了海裡。'], clue: '提示：看到漂亮的煙火，大家會怎麼做？', explain: '答案是「大家都抬頭拍手」：煙火綻放的時候，大家抬頭欣賞。' },
          { id: 'pt-dg-m2', img: 'pt-bell-ring.png', front: '當下課鐘響起時，', options: ['同學們跑到操場玩。', '同學們開始考試。', '鐘變成了小鳥。'], clue: '提示：下課了，同學們會去做什麼？', explain: '答案是「同學們跑到操場玩」：下課鐘響的時候，大家去玩。' },
          { id: 'pt-dg-m3', img: 'pt-open-fridge.png', front: '當我打開冰箱時，', options: ['一陣涼涼的冷氣吹出來。', '一陣熱熱的火冒出來。', '冰箱開始唱歌。'], clue: '提示：冰箱裡面是冷的還是熱的？', explain: '答案是「一陣涼涼的冷氣吹出來」：打開冰箱的時候，冷氣跑出來。' }
        ],
        conj: [
          { id: 'pt-dg-c1', full: '當太陽升起時，公雞喔喔的叫。', img: 'pt-rooster.png', sentence: '＿太陽升起時，公雞喔喔的叫。', options: ['當……時，……', '連……都……', '先……接著……最後……'], clue: '提示：太陽升起的那個時候，發生了什麼事？數數看有幾個空格。', explain: '答案是「當……時，……」：當太陽升起時，公雞喔喔的叫。' },
          { id: 'pt-dg-c2', full: '當公車停好時，乘客一個一個下車。', img: 'pt-bus-stop.png', sentence: '＿公車停好時，乘客一個一個下車。', options: ['當……時，……', '連……都……', '先……接著……最後……'], clue: '提示：公車停好的那個時候，乘客做什麼？數數看有幾個空格。', explain: '答案是「當……時，……」：當公車停好時，乘客一個一個下車。' },
          { id: 'pt-dg-c3', full: '當春天來到時，花園開滿了花。', img: 'pt-spring-garden.png', sentence: '＿春天來到時，花園開滿了花。', options: ['當……時，……', '連……都……', '先……接著……最後……'], clue: '提示：春天來的那個時候，花園變得怎麼樣？數數看有幾個空格。', explain: '答案是「當……時，……」：當春天來到時，花園開滿了花。' }
        ],
        half: [
          { id: 'pt-dg-h1', front: '當我走進動物園時，', clue: '提示：走進動物園的那個時候，你看到什麼？', model: '看到一隻大象在噴水。' },
          { id: 'pt-dg-h2', front: '當天空打雷時，', clue: '提示：打雷的那個時候，小狗會怎麼樣？', model: '小狗嚇得躲到床底下。' }
        ],
        whole: [
          { id: 'pt-dg-w1', clue: '提示：先用「當……時」說一件事，再說那個時候發生的事。想想看：生日吹蠟燭的時候，大家做什麼？', model: '當我吹蠟燭時，大家一起唱生日快樂歌。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說，灰色的山丘「就像」一頭頭大象。',
          show: { sentence: '噴出來的泥漿，好像一條條小魚。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '天上的白雲好像一群綿羊。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把白雲比成別的東西？', explain: '是譬喻：把白雲比成一群綿羊。' },
            { id: 'rh-si-y2', sentence: '天上有很多白雲。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：只說有很多白雲，沒有比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['灰色的山丘像大象的背。', '灰色的山丘不太高。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「灰色的山丘像大象的背」是譬喻：把山丘比成大象的背。' },
            { id: 'rh-si-p2', options: ['冒泡的聲音好像有人在打嗝。', '泥漿一直冒泡泡。'], clue: '提示：找找看，哪一句有「好像」？它把聲音比成什麼？', explain: '「冒泡的聲音好像有人在打嗝」是譬喻：把冒泡聲比成打嗝聲。' },
            { id: 'rh-si-p3', options: ['湖水像一面亮亮的鏡子。', '湖水是綠色的。', '湖水靜靜的睡著了。'], clue: '提示：哪一句有「像」？它把湖水比成什麼？', explain: '「湖水像一面亮亮的鏡子」是譬喻：把湖水比成鏡子。' },
            { id: 'rh-si-p4', options: ['月亮好像一個大圓盤。', '月亮又圓又亮。', '月亮對我眨眼睛。'], clue: '提示：哪一句有「好像」？它把月亮比成什麼？', explain: '「月亮好像一個大圓盤」是譬喻：把月亮比成圓盤。' },
            { id: 'rh-si-p5', options: ['弟弟跑得像一陣風。', '弟弟跑得很快。', '風兒追著弟弟跑。', '弟弟快快的跑。'], clue: '提示：哪一句有「像」？它把弟弟跑步比成什麼？', explain: '「弟弟跑得像一陣風」是譬喻：把跑步比成一陣風。' },
            { id: 'rh-si-p6', options: ['星星如同撒在天上的鑽石。', '天上有好多星星。', '星星在天上跳舞。', '星星亮晶晶。'], clue: '提示：哪一句有「如同」？它把星星比成什麼？', explain: '「星星如同撒在天上的鑽石」是譬喻：把星星比成鑽石。' }
          ] },
        { key: 'personify', name: '擬人', meaning: '把東西寫得像人一樣，會做人才會做的事。', example: '課文說，湖水靜靜的「躺」在群山的「懷抱」裡。',
          show: { sentence: '小河一邊唱歌，一邊往前跑。', mark: ['唱歌', '往前跑'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '月亮躲在雲後面，偷偷看著我。', answer: true, mark: ['偷偷看著我'], clue: '提示：月亮會不會偷偷看人？', explain: '是擬人：月亮不會偷看人，這句把月亮寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '今天的月亮又圓又亮。', answer: false, clue: '提示：這句話裡的月亮，有沒有做人才會做的事？', explain: '不是擬人：只說月亮又圓又亮，沒有把月亮寫得像人。' }
          ],
          pick: [
            { id: 'rh-pe-p1', mark: ['伸了一個懶腰'], options: ['山丘伸了一個懶腰。', '山丘是灰色的。'], clue: '提示：哪一句的東西，做了人才會做的事？', explain: '「山丘伸了一個懶腰」是擬人：山丘不會伸懶腰。' },
            { id: 'rh-pe-p2', mark: ['打瞌睡'], options: ['路燈累得打瞌睡。', '路燈壞掉了。'], clue: '提示：路燈會不會打瞌睡？', explain: '「路燈累得打瞌睡」是擬人：路燈不會想睡覺。' },
            { id: 'rh-pe-p3', mark: ['張開手臂', '抱著小樹'], options: ['大山張開手臂，抱著小樹。', '山上長了很多小樹。', '山像一座綠色的屏風。'], clue: '提示：哪一句的山，做了人才會做的事？', explain: '「大山張開手臂，抱著小樹」是擬人：山沒有手臂。' },
            { id: 'rh-pe-p4', mark: ['笑彎了腰'], options: ['小草被風逗得笑彎了腰。', '小草被風吹彎了。', '小草像綠色的地毯。'], clue: '提示：小草會不會笑？', explain: '「小草被風逗得笑彎了腰」是擬人：小草不會笑。' },
            { id: 'rh-pe-p5', mark: ['開心的跳舞'], options: ['雨滴在屋頂上開心的跳舞。', '雨滴落在屋頂上。', '雨滴像一顆顆珍珠。', '雨下了一整天。'], clue: '提示：哪一句的雨滴，做了人才會做的事？', explain: '「雨滴在屋頂上開心的跳舞」是擬人：雨滴不會跳舞。' },
            { id: 'rh-pe-p6', mark: ['生氣的大吼'], options: ['大海生氣的大吼。', '海浪很大。', '海浪像一座座小山。', '海邊有很多人。'], clue: '提示：大海會不會生氣、會不會吼？', explain: '「大海生氣的大吼」是擬人：大海不會生氣。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說出心裡的疑問，引起讀者的好奇。', example: '課文問：月世界真的像我想的嗎？',
          show: { sentence: '這座山為什麼叫做「月世界」呢？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '為什麼泥巴會從地底冒出來呢？', answer: true, clue: '提示：這句話有沒有用問句，說出心裡的疑問？', explain: '是設問：用問句說出心裡的疑問，讓人好奇。' },
            { id: 'rh-qu-y2', sentence: '泥巴從地底冒出來了。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['天上的星星到底有多少顆呢？', '天上有很多星星。'], clue: '提示：哪一句是在問問題？', explain: '「天上的星星到底有多少顆呢？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p2', options: ['小狗為什麼一直叫呢？', '小狗一直在叫。'], clue: '提示：找找看，哪一句有問號？', explain: '「小狗為什麼一直叫呢？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p3', options: ['明天會不會下雨呢？', '明天會下雨。', '雨滴在窗戶上跳舞。'], clue: '提示：哪一句是在問問題？', explain: '「明天會不會下雨呢？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p4', options: ['那座山的後面有什麼呢？', '那座山的後面有一條河。', '山像一頭大象。'], clue: '提示：找找看，哪一句有問號？', explain: '「那座山的後面有什麼呢？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p5', options: ['月亮上真的住著兔子嗎？', '月亮又圓又亮。', '月亮像一個大圓盤。', '月亮對我笑。'], clue: '提示：哪一句是在問問題？', explain: '「月亮上真的住著兔子嗎？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p6', options: ['這朵花怎麼會這麼香呢？', '這朵花好香。', '花兒向我點頭。', '花像一隻蝴蝶。'], clue: '提示：找找看，哪一句有問號？', explain: '「這朵花怎麼會這麼香呢？」是設問：說出心裡的疑問。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '泥漿冒出來的聲音，好像有人在打嗝。', answer: '譬喻', clue: '提示：句子裡有沒有「好像」？這句話把泥漿的聲音跟什麼比？', explain: '答案是「譬喻」：把泥漿冒泡的聲音比成打嗝聲。' },
        { id: 'rh2', sentence: '一座座山丘，像一頭頭大象。', answer: '譬喻', clue: '提示：句子裡有沒有「像」？這句話把山丘跟什麼比？', explain: '答案是「譬喻」：把山丘比成大象。' },
        { id: 'rh3', sentence: '小星星對著我眨眼睛。', answer: '擬人', mark: ['眨眼睛'], clue: '提示：星星會不會眨眼睛？', explain: '答案是「擬人」：星星不會眨眼睛，這句把星星寫得像人一樣。' },
        { id: 'rh4', sentence: '湖水躺在群山的懷抱裡睡覺。', answer: '擬人', mark: ['躺', '懷抱', '睡覺'], clue: '提示：湖水會不會躺下睡覺？山有沒有懷抱？', explain: '答案是「擬人」：湖水不會睡覺，山也沒有手臂，這句把它們寫得像人一樣。' },
        { id: 'rh5', sentence: '月世界真的像仙境一樣嗎？', answer: '設問', clue: '提示：這句話是不是在問問題，說出心裡的疑問？', explain: '答案是「設問」：用問句說出心裡的疑問，讓人想讀下去。' },
        { id: 'rh6', sentence: '為什麼這裡的草長不出來呢？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句說出心裡的疑問。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B06 = d; }
})(this);

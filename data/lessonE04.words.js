/* 二下（翰林）第 4 課〈一場雨〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['農夫和老天爺', '小王子', '紫斑蝶', '小水滴'], paras: [1, 4], why: '課文裡有農夫，也有不明白的老天爺。' },
      { id: 'wh-shi', key: '事', options: ['大家對一場雨有不同的感覺', '大家去郊遊', '農夫去賣菜', '蝌蚪變成青蛙'], paras: [1, 2, 3, 4], why: '農夫說剛好，小草說太多，小河說太少。' },
      { id: 'wh-time', key: '時', options: ['下了一場雨以後', '下雪的冬天', '過年的時候', '半夜'], paras: [1], why: '課文一開始說天空下了一場雨。' },
      { id: 'wh-di', key: '地', options: ['稻田、草地和小河', '教室裡', '海底', '廚房'], paras: [1, 2, 3], why: '稻子在田裡，蚯蚓在草地下，蝌蚪在小河的泥巴裡。' },
      { id: 'wh-wu', key: '物', options: ['稻子、小草、蚯蚓、小河和蝌蚪', '鉛筆和橡皮擦', '汽車和飛機', '蘋果和香蕉'], paras: [1, 2, 3], why: '課文寫了稻子、小草、蚯蚓、小河和蝌蚪。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['稻子需要很多水嗎？蚯蚓呢？蝌蚪呢？', '每個角色需要的水一樣多嗎？'], why: '稻子要喝水、蚯蚓怕淹水、蝌蚪要水才能游，大家需要的水不一樣，所以感覺也不一樣。' },
      qj: { think: ['農夫、小草、小河說的一樣嗎？', '他們有沒有說出理由？'], why: '同一場雨，大家的感覺不一樣，而且都有自己的理由，所以要聽聽別人的想法。' }
    },
    talkChoices: {
      k1: { good: ['我喜歡下雨天，因為可以穿雨鞋去踩水。', '我不喜歡下雨天，因為不能去操場玩。'], bad: ['昨天下了好大的雨，操場都積水了。', '我喜歡吃冰淇淋，因為涼涼甜甜很好吃。'], why: '題目問喜不喜歡下雨天、為什麼。「昨天下了好大的雨」只說發生的事，沒有說喜不喜歡；「冰淇淋」和下雨天沒有關係。' },
      k2: { good: ['我會在田裡多下一點雨，在蚯蚓的家少下一點。', '我會先問大家需要多少水，再慢慢的下雨。'], bad: ['下雨的時候，我會撐著黃色小傘走路回家。', '我覺得老天爺很厲害，因為他住在很高的天上。'], why: '題目問你是老天爺會怎麼下雨。「走路回家」是自己躲雨；「老天爺很厲害」沒有說怎麼下雨。' }
    },
    hanzi: [
      { id: 'h-場', combo: { layout: 'lr', parts: [['土', 'm', '土地'], ['昜', 's', '']] }, char: '場', zhuyin: 'ㄔㄤˇ', radical: '土', strokes: 12, words: ['場', '操場'], say: '場，操場的場', cloze: '操＿', img: 'rain-shower.png', options: ['場', '湯', '陽', '楊'], clue: '這個字的左邊是土字旁，右邊是「昜」。', explain: '答案是「場」；「湯」的左邊是三點水，「陽」的左邊是耳朵旁，「楊」的左邊是木字旁。', parts: ['土', '昜'], story: '左邊是土地，右邊的「昜」念起來有點像這個字。一大片平平的空地，就是「場」。', sentence: '下課了，大家到操場玩。', build: { layout: 'lr', show: ['？', '昜'], answer: '土', options: ['土', '氵', '阝', '木'], clue: '想一想：操場是一大片地，左邊放這個部首。' } },
      { id: 'h-農', combo: { type: '會意字', pict: '上面的「曲」像田裡的農具，下面的「辰」是古時候除草的工具。拿著工具下田工作，就是這個字。' }, char: '農', zhuyin: 'ㄋㄨㄥˊ', radical: '辰', strokes: 13, words: ['農夫', '農場'], say: '農，農場的農', cloze: '＿場', img: 'farmer.png', options: ['農', '濃', '晨', '辰'], clue: '這個字的上面是「曲」，下面是「辰」。', explain: '答案是「農」；「濃」的左邊是三點水，「晨」的上面是「日」，「辰」的上面沒有「曲」。', parts: ['曲', '辰'], story: '拿著農具下田除草、種稻，就是「農」。', sentence: '農場裡有好多牛和羊。' },
      { id: 'h-夫', combo: { type: '象形字', pict: '像一個長大的人，頭上插著一根髮簪。長大的男人，就是這個字。' }, char: '夫', zhuyin: 'ㄈㄨ', radical: '大', strokes: 4, words: ['農夫', '漁夫'], say: '夫，漁夫的夫', cloze: '漁＿', img: 'farmer.png', options: ['夫', '天', '失', '大'], clue: '這個字像「大」，上面多一橫，而且中間那一豎出頭。', explain: '答案是「夫」；「天」的中間沒有出頭，「失」的上面多一撇，「大」只有一橫。', parts: ['二', '人'], story: '一個大人，頭上插著髮簪，表示已經長大，就是「夫」。', sentence: '漁夫划著船去捕魚。' },
      { id: 'h-渴', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['曷', 's', '']] }, char: '渴', zhuyin: 'ㄎㄜˇ', radical: '水', strokes: 12, words: ['口渴', '渴望'], say: '渴，渴望的渴', cloze: '＿望', img: 'thirsty.png', options: ['渴', '喝', '竭', '褐'], clue: '這個字的左邊是三點水，右邊是「曷」。', explain: '答案是「渴」；「喝」的左邊是口字旁，「竭」的左邊是「立」，「褐」的左邊是衣字旁。', parts: ['氵', '曷'], story: '左邊是水，右邊的「曷」念起來有點像這個字。很想要水，就是「渴」。', sentence: '跑完步，我好口渴。', build: { layout: 'lr', show: ['？', '曷'], answer: '氵', options: ['氵', '口', '扌', '衤'], clue: '想一想：口乾時最想要什麼？左邊放這個部首。' } },
      { id: 'h-稻', combo: { layout: 'lr', parts: [['禾', 'm', '穀物'], ['舀', 's', '']] }, char: '稻', zhuyin: 'ㄉㄠˋ', radical: '禾', strokes: 15, words: ['稻子', '稻草人'], say: '稻，稻草人的稻', cloze: '＿草人', img: 'rice-plant.png', options: ['稻', '滔', '蹈', '舀'], clue: '這個字的左邊是禾字旁，右邊是「舀」。', explain: '答案是「稻」；「滔」的左邊是三點水，「蹈」的左邊是足字旁，「舀」的左邊沒有東西。', parts: ['禾', '舀'], story: '左邊是禾苗，右邊的「舀」念起來有點像這個字。會結出米的禾苗，就是「稻」。', sentence: '秋天的稻田一片金黃。', build: { layout: 'lr', show: ['？', '舀'], answer: '禾', options: ['禾', '木', '氵', '米'], clue: '想一想：稻子是穀物，左邊放這個部首。' } },
      { id: 'h-喝', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['曷', 's', '']] }, char: '喝', zhuyin: 'ㄏㄜ', radical: '口', strokes: 12, words: ['喝', '喝水'], say: '喝，喝水的喝', cloze: '＿水', img: 'drink.png', options: ['喝', '渴', '褐', '揭'], clue: '這個字的左邊是口字旁，右邊是「曷」。', explain: '答案是「喝」；「渴」的左邊是三點水，「褐」的左邊是衣字旁，「揭」的左邊是提手旁。', parts: ['口', '曷'], story: '左邊是嘴巴，右邊的「曷」念起來像這個字。用嘴巴把水吞下去，就是「喝」。', sentence: '運動完要多喝水。', build: { layout: 'lr', show: ['？', '曷'], answer: '口', options: ['口', '氵', '扌', '木'], clue: '想一想：用什麼喝水？左邊放這個部首。' } },
      { id: 'h-飽', combo: { layout: 'lr', parts: [['飠', 'm', '吃東西'], ['包', 's', '']] }, char: '飽', zhuyin: 'ㄅㄠˇ', radical: '食', strokes: 13, words: ['飽', '吃飽'], say: '飽，吃飽的飽', cloze: '吃＿', img: 'full.png', options: ['飽', '抱', '跑', '泡'], clue: '這個字的左邊是食字旁，右邊是「包」。', explain: '答案是「飽」；「抱」的左邊是提手旁，「跑」的左邊是足字旁，「泡」的左邊是三點水。', parts: ['飠', '包'], story: '「吃包子」：左邊是吃，右邊是包。吃了包子，肚子就「飽」了。', sentence: '我吃飽了，肚子圓滾滾。', build: { layout: 'lr', show: ['？', '包'], answer: '飠', options: ['飠', '扌', '足', '氵'], clue: '想一想：吃東西才會不餓，左邊放這個部首。' } },
      { id: 'h-蚯', combo: { layout: 'lr', parts: [['虫', 'm', '小動物'], ['丘', 's', '']] }, char: '蚯', zhuyin: 'ㄑㄧㄡ', radical: '虫', strokes: 11, words: ['蚯蚓', '小蚯蚓'], say: '蚯，小蚯蚓的蚯', cloze: '小＿蚓', img: 'earthworm.png', options: ['蚯', '丘', '邱', '蛇'], clue: '這個字的左邊是虫字旁，右邊是「丘」。', explain: '答案是「蚯」；「丘」的左邊沒有東西，「邱」的右邊是耳朵旁，「蛇」的右邊是「它」。', parts: ['虫', '丘'], story: '左邊是小動物，右邊的「丘」念起來像這個字。在小土丘裡鑽來鑽去的小動物，就是「蚯」。', sentence: '花盆裡鑽出一條蚯蚓。', build: { layout: 'lr', show: ['？', '丘'], answer: '虫', options: ['虫', '阝', '木', '口'], clue: '想一想：蚯蚓是小動物，左邊放這個部首。' } },
      { id: 'h-蚓', combo: { type: '形聲字', pict: '左邊是「虫」，表示小動物；右邊的「引」念起來像這個字。' }, char: '蚓', zhuyin: 'ㄧㄣˇ', radical: '虫', strokes: 10, words: ['蚯蚓', '蚯蚓洞'], say: '蚓，蚯蚓洞的蚓', cloze: '蚯＿洞', img: 'earthworm.png', options: ['蚓', '引', '蚊', '蚪'], clue: '這個字的左邊是虫字旁，右邊是「引」。', explain: '答案是「蚓」；「引」的左邊沒有東西，「蚊」的右邊是「文」，「蚪」的右邊是「斗」。', parts: ['虫', '引'], story: '「引」像拉長的弓，蚯蚓的身體也長長的會伸縮，就是「蚓」。', sentence: '蚯蚓在土裡鑽來鑽去。' },
      { id: 'h-扭', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['丑', 's', '']] }, char: '扭', zhuyin: 'ㄋㄧㄡˇ', radical: '手', strokes: 7, words: ['扭', '扭乾'], say: '扭，扭乾的扭', cloze: '＿乾', img: 'twist.png', options: ['扭', '紐', '鈕', '丑'], clue: '這個字的左邊是手的樣子，右邊是「丑」。', explain: '答案是「扭」；「紐」的左邊是糸字旁，「鈕」的左邊是金字旁，「丑」的左邊沒有東西。', parts: ['扌', '丑'], story: '左邊是手，右邊的「丑」念起來像這個字。用手轉一轉，就是「扭」。', sentence: '媽媽把溼毛巾扭乾。', build: { layout: 'lr', show: ['？', '丑'], answer: '扌', options: ['扌', '糸', '金', '口'], clue: '想一想：轉一轉要用什麼？左邊放這個部首。' } },
      { id: 'h-尾', combo: { type: '會意字', pict: '上面的「尸」像動物的身體，下面的「毛」是長長的毛。身體後面長毛的地方，就是這個字。' }, char: '尾', zhuyin: 'ㄨㄟˇ', radical: '尸', strokes: 7, words: ['尾巴', '結尾'], say: '尾，結尾的尾', cloze: '結＿', img: 'tail.png', options: ['尾', '屋', '居', '毛'], clue: '這個字的上面是「尸」，下面是「毛」。', explain: '答案是「尾」；「屋」的下面是「至」，「居」的下面是「古」，「毛」的上面沒有「尸」。', parts: ['尸', '毛'], story: '身體後面長出一撮毛，搖來搖去，就是「尾」。', sentence: '小狗搖著尾巴歡迎我。' },
      { id: 'h-淹', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['奄', 's', '']] }, char: '淹', zhuyin: 'ㄧㄢ', radical: '水', strokes: 11, words: ['淹水', '淹沒'], say: '淹，淹沒的淹', cloze: '＿沒', img: 'flood.png', options: ['淹', '掩', '俺', '奄'], clue: '這個字的左邊是三點水，右邊是「奄」。', explain: '答案是「淹」；「掩」的左邊是提手旁，「俺」的左邊是人字旁，「奄」的左邊沒有東西。', parts: ['氵', '奄'], story: '左邊是水，右邊的「奄」念起來像這個字。水太多，把東西蓋住，就是「淹」。', sentence: '大雨過後，馬路淹水了。', build: { layout: 'lr', show: ['？', '奄'], answer: '氵', options: ['氵', '扌', '亻', '木'], clue: '想一想：什麼太多會把東西蓋住？左邊放這個部首。' } },
      { id: 'h-泥', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['尼', 's', '']] }, char: '泥', zhuyin: 'ㄋㄧˊ', radical: '水', strokes: 8, words: ['泥巴', '泥土'], say: '泥，泥土的泥', cloze: '＿土', img: 'mud.png', options: ['泥', '呢', '妮', '尼'], clue: '這個字的左邊是三點水，右邊是「尼」。', explain: '答案是「泥」；「呢」的左邊是口字旁，「妮」的左邊是女字旁，「尼」的左邊沒有東西。', parts: ['氵', '尼'], story: '左邊是水，右邊的「尼」念起來像這個字。土加了水，溼溼黏黏的，就是「泥」。', sentence: '弟弟的鞋子沾滿了泥巴。', build: { layout: 'lr', show: ['？', '尼'], answer: '氵', options: ['氵', '口', '女', '土'], clue: '想一想：土加了什麼會變得黏黏的？左邊放這個部首。' } },
      { id: 'h-蝌', combo: { type: '形聲字', pict: '左邊是「虫」，表示小動物；右邊的「科」念起來像這個字。' }, char: '蝌', zhuyin: 'ㄎㄜ', radical: '虫', strokes: 15, words: ['蝌蚪', '小蝌蚪'], say: '蝌，小蝌蚪的蝌', cloze: '小＿蚪', img: 'tadpole.png', options: ['蝌', '科', '蚪', '蚓'], clue: '這個字的左邊是虫字旁，右邊是「科」。', explain: '答案是「蝌」；「科」的左邊是禾字旁，「蚪」的右邊是「斗」，「蚓」的右邊是「引」。', parts: ['虫', '科'], story: '左邊是小動物，右邊的「科」念起來像這個字。青蛙的寶寶，就是「蝌」蚪。', sentence: '池塘裡有好多蝌蚪。' },
      { id: 'h-蚪', combo: { layout: 'lr', parts: [['虫', 'm', '小動物'], ['斗', 's', '']] }, char: '蚪', zhuyin: 'ㄉㄡˇ', radical: '虫', strokes: 10, words: ['蝌蚪', '蝌蚪池'], say: '蚪，蝌蚪池的蚪', cloze: '蝌＿池', img: 'tadpole.png', options: ['蚪', '斗', '科', '蚓'], clue: '這個字的左邊是虫字旁，右邊是「斗」。', explain: '答案是「蚪」；「斗」的左邊沒有東西，「科」的左邊是禾字旁，「蚓」的右邊是「引」。', parts: ['虫', '斗'], story: '左邊是小動物，右邊的「斗」念起來像這個字。圓圓的頭、長長的尾巴，像一把小勺子，就是蝌「蚪」。', sentence: '小蝌蚪在水裡游來游去。', build: { layout: 'lr', show: ['？', '斗'], answer: '虫', options: ['虫', '禾', '木', '氵'], clue: '想一想：蝌蚪是小動物，左邊放這個部首。' } },
      { id: 'h-努', combo: { layout: 'tb', parts: [['奴', 's', ''], ['力', 'm', '力氣']] }, char: '努', zhuyin: 'ㄋㄨˇ', radical: '力', strokes: 7, words: ['努力', '努力'], say: '努，努力的努', cloze: '＿力', img: 'try-hard.png', options: ['努', '怒', '奴', '勞'], clue: '這個字的上面是「奴」，下面是「力」。', explain: '答案是「努」；「怒」的下面是「心」，「奴」的下面沒有「力」，「勞」的上面是兩個火。', parts: ['奴', '力'], story: '上面的「奴」念起來像這個字，下面是力氣。用盡力氣去做，就是「努」。', sentence: '哥哥每天努力練琴。', build: { layout: 'tb', show: ['奴', '？'], answer: '力', options: ['力', '心', '又', '女'], clue: '想一想：認真做事要用什麼？下面放這個部件。' } },
      { id: 'h-爺', combo: { layout: 'tb', parts: [['父', 'm', '父親'], ['耶', 's', '']] }, char: '爺', zhuyin: 'ㄧㄝˊ', radical: '父', strokes: 13, words: ['老天爺', '爺爺'], say: '爺，爺爺的爺', cloze: '＿爺', img: 'sky-god.png', options: ['爺', '耶', '爸', '斧'], clue: '這個字的上面是「父」，下面是「耶」。', explain: '答案是「爺」；「耶」的上面沒有「父」，「爸」的下面是「巴」，「斧」的下面是「斤」。', parts: ['父', '耶'], story: '上面是父，下面的「耶」念起來像這個字。爸爸的爸爸，就是「爺」爺。', sentence: '爺爺帶我去釣魚。', build: { layout: 'tb', show: ['父', '？'], answer: '耶', options: ['耶', '巴', '斤', '交'], clue: '想一想：下面放一個念起來像這個字的部件。' } },
      { id: 'h-剛', combo: { layout: 'lr', parts: [['岡', 's', ''], ['刂', 'm', '刀']] }, char: '剛', zhuyin: 'ㄍㄤ', radical: '刀', strokes: 10, words: ['剛好', '剛才'], say: '剛，剛才的剛', cloze: '＿才', img: 'just-right.png', options: ['剛', '鋼', '綱', '岡'], clue: '這個字的左邊是「岡」，右邊是立刀旁。', explain: '答案是「剛」；「鋼」的左邊是金字旁，「綱」的左邊是糸字旁，「岡」的右邊沒有立刀旁。', parts: ['岡', '刂'], story: '左邊的「岡」念起來像這個字，右邊是刀。刀很硬、很堅強，就是「剛」。', sentence: '我剛才看到一隻小鳥。', build: { layout: 'lr', show: ['岡', '？'], answer: '刂', options: ['刂', '力', '攵', '又'], clue: '想一想：右邊放一把刀，就是這個字。' } }
    ],
    vocab: [
      { id: 'v-場', cloze: true, clozeOptions: ['場', '本', '隻', '朵'], word: '場', meaning: '計算一次活動、比賽或下雨的單位。', example: '下午突然下了一＿大雨。', img: 'rain-shower.png', options: ['場', '農夫', '蚯蚓', '努力'] },
      { id: 'v-農夫', cloze: true, clozeOptions: ['農夫', '醫生', '老師', '司機'], word: '農夫', meaning: '在田裡種稻、種菜的人。', example: '＿＿伯伯每天一早就下田工作。', img: 'farmer.png', options: ['農夫', '口渴', '扭', '老天爺'] },
      { id: 'v-口渴', cloze: true, clozeOptions: ['口渴', '好笑', '寒冷', '漂亮'], word: '口渴', meaning: '很想喝水的感覺。', example: '打完球，我覺得好＿＿。', img: 'thirsty.png', options: ['口渴', '稻子', '尾巴', '剛好'] },
      { id: 'v-稻子', cloze: true, clozeOptions: ['稻子', '汽車', '石頭', '冰塊'], word: '稻子', meaning: '結出米的植物，長在水田裡。', example: '秋天，田裡的＿＿變得金黃金黃。', img: 'rice-plant.png', options: ['稻子', '喝', '淹水', '場'] },
      { id: 'v-喝', cloze: true, clozeOptions: ['喝', '咬', '寫', '看'], word: '喝', meaning: '把水或湯吞下去。', example: '早餐時，我＿了一杯牛奶。', img: 'drink.png', options: ['喝', '飽', '泥巴', '農夫'] },
      { id: 'v-飽', cloze: true, clozeOptions: ['飽', '餓', '冷', '慢'], word: '飽', meaning: '吃夠了，肚子不餓了。', example: '吃完一大碗麵，我好＿。', img: 'full.png', options: ['飽', '洗澡', '蝌蚪', '口渴'] },
      { id: 'v-洗澡', cloze: true, clozeOptions: ['洗澡', '跑步', '畫畫', '唱歌'], word: '洗澡', meaning: '用水把身體弄乾淨。', example: '晚上睡覺前，要先＿＿。', img: 'bath.png', options: ['洗澡', '蚯蚓', '努力', '稻子'] },
      { id: 'v-蚯蚓', cloze: true, clozeOptions: ['蚯蚓', '老虎', '長頸鹿', '大象'], word: '蚯蚓', meaning: '細細長長、沒有腳、住在泥土裡的動物。', example: '下過雨後，地上爬出好多＿＿。', img: 'earthworm.png', options: ['蚯蚓', '扭', '老天爺', '喝'] },
      { id: 'v-扭', cloze: true, clozeOptions: ['扭', '吃', '睡', '寫'], word: '扭', meaning: '轉動、搖擺。', example: '跳舞時，大家一起＿屁股。', img: 'twist.png', options: ['扭', '尾巴', '剛好', '飽'] },
      { id: 'v-尾巴', cloze: true, clozeOptions: ['尾巴', '鼻子', '耳朵', '眼睛'], word: '尾巴', meaning: '動物身體後面長出來、可以擺動的部分。', example: '小狗看到我，開心的搖＿＿。', img: 'tail.png', options: ['尾巴', '淹水', '場', '洗澡'] },
      { id: 'v-淹水', cloze: true, clozeOptions: ['淹水', '起火', '下雪', '颳風'], word: '淹水', meaning: '雨太多，地面整片積滿，把東西都泡住了。', example: '颱風來了，低窪的地方＿＿了。', img: 'flood.png', options: ['淹水', '泥巴', '農夫', '蚯蚓'] },
      { id: 'v-泥巴', cloze: true, clozeOptions: ['泥巴', '糖果', '花朵', '紙張'], word: '泥巴', meaning: '溼溼黏黏的土。', example: '弟弟在雨中玩，滿身都是＿＿。', img: 'mud.png', options: ['泥巴', '蝌蚪', '口渴', '扭'] },
      { id: 'v-蝌蚪', cloze: true, clozeOptions: ['蝌蚪', '老鼠', '蝴蝶', '麻雀'], word: '蝌蚪', meaning: '青蛙的寶寶，有長長的尾巴，住在水裡。', example: '池塘裡有好多黑黑的小＿＿。', img: 'tadpole.png', options: ['蝌蚪', '努力', '稻子', '尾巴'] },
      { id: 'v-努力', cloze: true, clozeOptions: ['努力', '偷懶', '隨便', '放棄'], word: '努力', meaning: '很用心、很認真的去做。', example: '只要＿＿練習，一定會進步。', img: 'try-hard.png', options: ['努力', '老天爺', '喝', '淹水'] },
      { id: 'v-老天爺', cloze: true, clozeOptions: ['老天爺', '老師', '老鼠', '老公公'], word: '老天爺', meaning: '大家想像中掌管颳風下雨的神。', example: '好久沒下雨，農夫說：「＿＿＿，快下雨吧！」', img: 'sky-god.png', options: ['老天爺', '剛好', '飽', '泥巴'] },
      { id: 'v-剛好', cloze: true, clozeOptions: ['剛好', '太遠', '很慢', '好吵'], word: '剛好', meaning: '不多也不少，正合適。', example: '這雙鞋子我穿起來＿＿。', img: 'just-right.png', options: ['剛好', '場', '洗澡', '蝌蚪'] }
    ],
    charwords: [
      { id: 'cw-場', char: '場', img: 'cw-playground.png', charMeaning: '一大片的空地。', word: '操場', meaning: '學校裡讓大家運動的大空地。', example: '下課了，大家到＿＿玩。', options: ['操場', '農場', '喝水', '結尾'] },
      { id: 'cw-農', char: '農', img: 'cw-farm.png', charMeaning: '種田、養家畜的工作。', word: '農場', meaning: '種菜、養牛養羊的地方。', example: '我們去＿＿擠牛奶。', options: ['農場', '漁夫', '吃飽', '淹沒'] },
      { id: 'cw-夫', char: '夫', img: 'cw-fisherman.png', charMeaning: '成年的男人；做某種工作的人。', word: '漁夫', meaning: '開船去海上捕魚的人。', example: '＿＿划著小船出海。', options: ['漁夫', '渴望', '小蚯蚓', '泥土'] },
      { id: 'cw-渴', char: '渴', img: 'cw-long-for.png', charMeaning: '口乾想喝水；很想要。', word: '渴望', meaning: '心裡非常非常想要。', example: '小狗＿＿主人早點回家。', options: ['渴望', '稻草人', '蚯蚓洞', '小蝌蚪'] },
      { id: 'cw-稻', char: '稻', img: 'cw-scarecrow.png', charMeaning: '長出米的植物。', word: '稻草人', meaning: '站在田裡、穿舊衣服趕麻雀的假偶。', example: '田裡站著一個＿＿＿。', options: ['稻草人', '喝水', '扭乾', '蝌蚪池'] },
      { id: 'cw-喝', char: '喝', img: 'cw-drink-water.png', charMeaning: '把水吞下去。', word: '喝水', meaning: '口乾的時候，吞下清清的飲料來解渴。', example: '運動完要多＿＿。', options: ['喝水', '吃飽', '結尾', '努力'] },
      { id: 'cw-飽', char: '飽', img: 'cw-ate-enough.png', charMeaning: '吃夠了。', word: '吃飽', meaning: '把東西吞下肚，直到不餓為止。', example: '＿＿飯，我們去散步。', options: ['吃飽', '小蚯蚓', '淹沒', '爺爺'] },
      { id: 'cw-蚯', char: '蚯', img: 'cw-little-worm.png', charMeaning: '一種住在土裡的長條動物。', word: '小蚯蚓', meaning: '細細長長、沒有腳、住在泥土裡的動物。', example: '花盆裡鑽出一條＿＿＿。', options: ['小蚯蚓', '蚯蚓洞', '泥土', '剛才'] },
      { id: 'cw-蚓', char: '蚓', img: 'cw-worm-hole.png', charMeaning: '一種住在土裡的長條動物。', word: '蚯蚓洞', meaning: '牠在泥土裡鑽出來的家。', example: '雨水灌進了＿＿＿。', options: ['蚯蚓洞', '扭乾', '小蝌蚪', '操場'] },
      { id: 'cw-扭', char: '扭', img: 'cw-wring.png', charMeaning: '用手轉動。', word: '扭乾', meaning: '用手把溼東西轉一轉，把水擠出來。', example: '媽媽把溼毛巾＿＿。', options: ['扭乾', '結尾', '蝌蚪池', '農場'] },
      { id: 'cw-尾', char: '尾', img: 'cw-ending.png', charMeaning: '最後面。', word: '結尾', meaning: '故事最後的部分。', example: '這個故事的＿＿好感人。', options: ['結尾', '淹沒', '努力', '漁夫'] },
      { id: 'cw-淹', char: '淹', img: 'cw-flooded.png', charMeaning: '水太多蓋過東西。', word: '淹沒', meaning: '整個被水蓋住，看不見了。', example: '大水＿＿了小橋。', options: ['淹沒', '泥土', '爺爺', '渴望'] },
      { id: 'cw-泥', char: '泥', img: 'cw-soil.png', charMeaning: '溼的土。', word: '泥土', meaning: '地面上鬆鬆軟軟、可以種花的東西。', example: '花要種在＿＿裡。', options: ['泥土', '小蝌蚪', '剛才', '稻草人'] },
      { id: 'cw-蝌', char: '蝌', img: 'cw-baby-frog.png', charMeaning: '青蛙的寶寶。', word: '小蝌蚪', meaning: '青蛙的寶寶，有長長的尾巴，住在水裡。', example: '＿＿＿慢慢長出了腳。', options: ['小蝌蚪', '蝌蚪池', '操場', '喝水'] },
      { id: 'cw-蚪', char: '蚪', img: 'cw-tadpole-pond.png', charMeaning: '青蛙的寶寶。', word: '蝌蚪池', meaning: '養著青蛙寶寶的小水塘。', example: '學校有一個＿＿＿。', options: ['蝌蚪池', '努力', '農場', '吃飽'] },
      { id: 'cw-努', char: '努', img: 'cw-work-hard.png', charMeaning: '用力、用心。', word: '努力', meaning: '很用心、很認真的去做。', example: '哥哥每天＿＿練琴。', options: ['努力', '爺爺', '漁夫', '小蚯蚓'] },
      { id: 'cw-爺', char: '爺', img: 'cw-grandpa.png', charMeaning: '對老先生的稱呼。', word: '爺爺', meaning: '爸爸的爸爸。', example: '＿＿帶我去釣魚。', options: ['爺爺', '剛才', '渴望', '蚯蚓洞'] },
      { id: 'cw-剛', char: '剛', img: 'cw-just-now.png', charMeaning: '才、不久以前。', word: '剛才', meaning: '一下子以前。', example: '我＿＿看到一隻小鳥。', options: ['剛才', '操場', '稻草人', '扭乾'] }
    ],
    idioms: [
      { id: 'i-望梅止渴', situationImg: 'id-plum-thirst.png',
        anim: {
          fix: { a: { k2: ['👧', 14, 62, 13], k3: ['👦', 46, 62, 13] }, s: { 1: [['shake', 'a'], ['shake', 'k2'], ['shake', 'k3']], 3: [['in', 'c'], ['pop', 'c'], ['bob', 'a'], ['bob', 'k2'], ['bob', 'k3'], ['mood', 'a', 'happy'], ['mood', 'k2', 'happy'], ['mood', 'k3', 'happy']] } },
          bg: 'park', a: { a: ['🧑', 30, 62, 13], b: ['🍑', 70, 35, 11], c: ['💧', 40, 40, 10] },
          s: [['大家走了好久，口好渴。', [['in', 'a'], ['shake', 'a']]],
            ['有人說：「前面有一片酸梅林！」', [['pop', 'b']]],
            ['一想到酸酸的梅子，嘴裡就流出口水，不那麼渴了。', [['pop', 'c'], ['bob', 'a']]]] },
        idiom: '望梅止渴', char: '渴', meaning: '想著酸梅流口水來解渴，比喻用想像來安慰自己。', example: '肚子好餓又沒東西吃，只好看著食物圖片望梅止渴。', situation: '大家口很乾，一想到酸梅，嘴裡就流出口水。',
        fill: { options: ['買不到玩具，弟弟只好看著廣告單＿＿＿＿。', '我剛喝完一大杯果汁，真是＿＿＿＿。'], clue: '提示：哪一句是得不到，只好用想像安慰自己？', explain: '第一句用得對：得不到玩具，只能看圖片過過癮。第二句已經喝到果汁了，句子說不通。' } },
      { id: 'i-拖泥帶水', situationImg: 'id-slow-clean.png',
        anim: {
          fix: { a: { m: ['👩', 14, 60, 14] }, s: { 1: [['bob', 'm']] } },
          bg: 'room', a: { a: ['🧒', 40, 62, 13], b: ['🧸', 65, 70, 10], c: ['⏰', 75, 30, 11] },
          s: [['媽媽叫弟弟收玩具。', [['in', 'a'], ['in', 'b']]],
            ['弟弟收一下、玩一下，慢吞吞的。', [['wig', 'b'], ['bob', 'a']]],
            ['過了好久，房間還是亂七八糟。', [['pop', 'c'], ['shake', 'c']]]] },
        idiom: '拖泥帶水', char: '泥', meaning: '做事不乾脆，拖拖拉拉。', example: '做事不要拖泥帶水，要一次做好。', situation: '弟弟收玩具收一下、玩一下，一直收不完。',
        fill: { options: ['他寫功課＿＿＿＿，寫到半夜還沒寫完。', '姊姊做事乾脆俐落，一下子就做完，真是＿＿＿＿。'], clue: '提示：哪一句的人做事拖拖拉拉？', explain: '第一句用得對：功課拖到半夜。第二句的姊姊做事很乾脆，句子說不通。' } },
      { id: 'i-搖頭擺尾', situationImg: 'id-happy-dog.png',
        anim: { bg: 'home', a: { a: ['🐶', 50, 65, 13], b: ['🦴', 75, 70, 10], c: ['💕', 50, 35, 10] },
          s: [['主人拿出一根骨頭。', [['in', 'b']]],
            ['小狗開心的跑過來。', [['in', 'a'], ['mv', 'a']]],
            ['牠又搖頭又擺尾巴，好得意！', [['wig', 'a'], ['pop', 'c']]]] },
        idiom: '搖頭擺尾', char: '尾', meaning: '頭和尾巴搖來搖去，形容很得意、很開心的樣子。', example: '小狗看到主人回家，高興得搖頭擺尾。', situation: '小狗看到骨頭，開心得頭和尾巴都動個不停。',
        fill: { options: ['小魚在水裡＿＿＿＿，游得好開心。', '小狗生病了，＿＿＿＿的躺在角落。'], clue: '提示：哪一句是開心得頭和尾巴都在動？', explain: '第一句用得對：小魚開心的游來游去。生病的小狗沒力氣，句子說不通。' } },
      { id: 'i-扭扭捏捏', situationImg: 'id-shy-girl.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 14, 60, 14], k: ['👦', 86, 62, 12] }, s: { 1: [['bob', 't']], 3: [['bob', 'a'], ['jump', 'k'], ['jump', 't']] } },
          bg: 'school', a: { a: ['👧', 45, 62, 13], b: ['🎤', 65, 55, 10], c: ['😳', 45, 35, 10] },
          s: [['老師請小美上台唱歌。', [['in', 'a'], ['in', 'b']]],
            ['小美臉紅紅的，扭來扭去不敢唱。', [['pop', 'c'], ['wig', 'a']]],
            ['大家拍手鼓勵她，她才開口。', [['bob', 'a']]]] },
        idiom: '扭扭捏捏', char: '扭', meaning: '害羞、不大方，動來動去不好意思。', example: '輪到你說話了，不要扭扭捏捏的。', situation: '小美上台，臉紅紅的，扭來扭去不敢唱。',
        fill: { options: ['弟弟想要糖果又不好意思說，＿＿＿＿的站在旁邊。', '他大大方方、＿＿＿＿的上台演講。'], clue: '提示：哪一句的人害羞、不大方？', explain: '第一句用得對：弟弟不好意思開口。第二句說他大大方方，句子說不通。' } },
      { id: 'i-粉墨登場', situationImg: 'id-stage-show.png',
        anim: {
          fix: { a: { k1: ['👧', 76, 70, 11], k2: ['👦', 91, 70, 11] }, s: { 3: [['in', 'k1'], ['in', 'k2'], ['jump', 'k1'], ['jump', 'k2'], ['bow', 'b']] } },
          bg: 'school', a: { a: ['🎭', 50, 35, 13], b: ['🧒', 40, 65, 13], c: ['👏', 75, 65, 11] },
          s: [['學校要表演話劇。', [['pop', 'a']]],
            ['小朋友化好妝、穿好衣服，走上舞台。', [['in', 'b'], ['bob', 'b']]],
            ['台下的觀眾拍手叫好。', [['in', 'c'], ['shake', 'c']]]] },
        idiom: '粉墨登場', char: '場', meaning: '化好妝、穿好戲服，上台表演。', example: '同學們穿上戲服，粉墨登場演出話劇。', situation: '小朋友化好妝、穿好戲服，走上舞台。',
        fill: { options: ['演員們化好妝，準備＿＿＿＿。', '我穿著睡衣在床上＿＿＿＿，準備睡覺。'], clue: '提示：哪一句是化好妝、要上台表演？', explain: '第一句用得對：演員準備上台。第二句是要睡覺，句子說不通。' } },
      { id: 'i-飽食終日', situationImg: 'id-lazy-cat.png',
        anim: { bg: 'home', a: { a: ['🐱', 45, 65, 13], b: ['🍚', 70, 70, 10], c: ['💤', 45, 40, 10] },
          s: [['肥肥的大貓吃完一大碗飯。', [['in', 'a'], ['in', 'b']]],
            ['吃飽了就躺下來睡覺。', [['pop', 'c']]],
            ['一整天什麼事也不做。', [['bob', 'a'], ['out', 'b']]]] },
        idiom: '飽食終日', char: '飽', meaning: '整天吃得很多，卻什麼事都不做。', example: '我們不能飽食終日，要找點有意義的事做。', situation: '大貓吃飽了就睡，一整天什麼事也不做。',
        fill: { options: ['他放假時＿＿＿＿，每天只會吃了睡、睡了吃。', '她每天認真練琴、讀書，真是＿＿＿＿。'], clue: '提示：哪一句是整天吃飽了不做事？', explain: '第一句用得對：只會吃和睡。第二句的人很認真，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-場', char: '場', wrong: '湯', sentence: '運動會在操場舉行。', options: ['場', '湯', '陽'], clue: '這裡是說運動的大空地，想一想，哪一個字的左邊是土字旁？', explain: '要改成「場」。運動的空地是「操場」；「湯」是喝湯的湯。' },
      { id: 'fx-農', char: '農', wrong: '濃', sentence: '農夫在田裡插秧。', options: ['農', '濃', '晨'], clue: '這裡是說種田的人，想一想，哪一個字的左邊沒有三點水？', explain: '要改成「農」。種田的人是「農夫」；「濃」是很濃的濃。' },
      { id: 'fx-夫', char: '夫', wrong: '天', sentence: '漁夫抓到一條大魚。', options: ['夫', '天', '失'], clue: '這裡是說捕魚的人，想一想，哪一個字中間那一豎有出頭？', explain: '要改成「夫」。捕魚的人是「漁夫」；「天」是天空的天。' },
      { id: 'fx-渴', char: '渴', wrong: '喝', sentence: '大熱天裡，我覺得好口渴。', options: ['渴', '喝', '褐'], clue: '這裡是說很想喝水的感覺，想一想，哪一個字的左邊是三點水？', explain: '要改成「渴」。想喝水是「口渴」；「喝」是喝水的喝。' },
      { id: 'fx-稻', char: '稻', wrong: '滔', sentence: '稻田裡有一隻白鷺鷥。', options: ['稻', '滔', '蹈'], clue: '這裡是說種米的田，想一想，哪一個字的左邊是禾字旁？', explain: '要改成「稻」。種米的田是「稻田」；「滔」是滔滔不絕的滔。' },
      { id: 'fx-喝', char: '喝', wrong: '渴', sentence: '小鳥在河邊喝水。', options: ['喝', '渴', '揭'], clue: '這裡是說用嘴巴吞水，想一想，哪一個字的左邊是口字旁？', explain: '要改成「喝」。用嘴巴吞水是「喝水」；「渴」是口渴的渴。' },
      { id: 'fx-飽', char: '飽', wrong: '抱', sentence: '吃了三碗飯，我好飽。', options: ['飽', '抱', '泡'], clue: '這裡是說肚子不餓了，想一想，哪一個字的左邊是食字旁？', explain: '要改成「飽」。肚子不餓是「飽」；「抱」是擁抱的抱。' },
      { id: 'fx-蚯', char: '蚯', wrong: '丘', sentence: '雨後，蚯蚓爬出來了。', options: ['蚯', '丘', '邱'], clue: '這裡是說住在土裡的小動物，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蚯」。住在土裡的小動物是「蚯蚓」；「丘」是山丘的丘。' },
      { id: 'fx-蚓', char: '蚓', wrong: '引', sentence: '小雞在草地上找蚯蚓吃。', options: ['蚓', '引', '蚊'], clue: '這裡是說細長的小動物，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蚓」。細長的小動物是「蚯蚓」；「引」是吸引的引。' },
      { id: 'fx-扭', char: '扭', wrong: '紐', sentence: '我把瓶蓋扭開了。', options: ['扭', '紐', '鈕'], clue: '這裡是說用手轉一轉，想一想，哪一個字的左邊是手的樣子？', explain: '要改成「扭」。用手轉是「扭」；「紐」是紐帶的紐。' },
      { id: 'fx-尾', char: '尾', wrong: '屋', sentence: '松鼠有一條蓬鬆的大尾巴。', options: ['尾', '屋', '居'], clue: '這裡是說動物身體後面的部分，想一想，哪一個字的下面是「毛」？', explain: '要改成「尾」。動物身體後面是「尾巴」；「屋」是房屋的屋。' },
      { id: 'fx-淹', char: '淹', wrong: '掩', sentence: '颱風來了，村子都淹水了。', options: ['淹', '掩', '俺'], clue: '這裡是說水太多，想一想，哪一個字的左邊是三點水？', explain: '要改成「淹」。水太多是「淹水」；「掩」是掩住耳朵的掩。' },
      { id: 'fx-泥', char: '泥', wrong: '呢', sentence: '小豬在泥巴裡打滾。', options: ['泥', '呢', '妮'], clue: '這裡是說溼溼的土，想一想，哪一個字的左邊是三點水？', explain: '要改成「泥」。溼溼的土是「泥巴」；「呢」是問話時用的呢。' },
      { id: 'fx-蝌', char: '蝌', wrong: '科', sentence: '池塘裡的蝌蚪長出了腳。', options: ['蝌', '科', '蚓'], clue: '這裡是說青蛙的寶寶，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蝌」。青蛙的寶寶是「蝌蚪」；「科」是科學的科。' },
      { id: 'fx-蚪', char: '蚪', wrong: '斗', sentence: '我們在水溝裡看到了蝌蚪。', options: ['蚪', '斗', '科'], clue: '這裡是說青蛙的寶寶，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蚪」。青蛙的寶寶是「蝌蚪」；「斗」是北斗七星的斗。' },
      { id: 'fx-努', char: '努', wrong: '怒', sentence: '他很努力，終於學會游泳了。', options: ['努', '怒', '奴'], clue: '這裡是說很認真，想一想，哪一個字的下面是「力」？', explain: '要改成「努」。很認真是「努力」；「怒」是生氣的意思。' },
      { id: 'fx-爺', char: '爺', wrong: '耶', sentence: '老天爺，請快點下雨吧！', options: ['爺', '耶', '爸'], clue: '這裡是說管天氣的神，想一想，哪一個字的上面是「父」？', explain: '要改成「爺」。管天氣的神是「老天爺」；「耶」是開心時說的耶。' },
      { id: 'fx-剛', char: '剛', wrong: '鋼', sentence: '這件衣服我穿起來剛好。', options: ['剛', '鋼', '綱'], clue: '這裡是說正合適，想一想，哪一個字的右邊是立刀旁？', explain: '要改成「剛」。正合適是「剛好」；「鋼」是鋼琴的鋼。' }
    ],
    similar: [
      { id: 's1', meaning: '「口＿」是很想喝水的感覺。', sentence: '跑完步，我好口＿。', frame: '口＿', options: ['渴', '喝'], answer: '渴', clue: '提示：這個字的左邊是三點水。', explain: '答案是「渴」；「喝」是喝水的喝，左邊是口字旁。' },
      { id: 's2', meaning: '「＿水」是把開水吞下去。', sentence: '天氣熱，要多＿水。', frame: '＿水', options: ['喝', '渴'], answer: '喝', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「喝」；「渴」是口渴的渴，左邊是三點水。' },
      { id: 's3', meaning: '「＿巴」是溼溼黏黏的土。', sentence: '小豬在＿巴裡打滾。', frame: '＿巴', options: ['泥', '呢'], answer: '泥', clue: '提示：這個字的左邊是三點水。', explain: '答案是「泥」；「呢」是問話時用的字，左邊是口字旁。' },
      { id: 's4', meaning: '「你＿」是問對方怎麼樣。', sentence: '我喜歡吃蘋果，你＿？', frame: '你＿', options: ['呢', '泥'], answer: '呢', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「呢」；「泥」是泥巴的泥，左邊是三點水。' },
      { id: 's5', meaning: '「吃＿」是吃到肚子不餓。', sentence: '我吃＿了，謝謝媽媽。', frame: '吃＿', options: ['飽', '抱'], answer: '飽', clue: '提示：這個字的左邊是食字旁。', explain: '答案是「飽」；「抱」是擁抱的抱，左邊是提手旁。' },
      { id: 's6', meaning: '「擁＿」是用手臂把人圍住、靠緊。', sentence: '我和媽媽互相擁＿。', frame: '擁＿', options: ['抱', '飽'], answer: '抱', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「抱」；「飽」是吃飽的飽，左邊是食字旁。' },
      { id: 's7', meaning: '「操＿」是學校裡運動的大空地。', sentence: '下課了，大家到操＿玩。', frame: '操＿', options: ['場', '湯'], answer: '場', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「場」；「湯」是喝湯的湯，左邊是三點水。' },
      { id: 's8', meaning: '「喝＿」是把熱熱的菜汁吞下去。', sentence: '冬天喝＿好溫暖。', frame: '喝＿', options: ['湯', '場'], answer: '湯', clue: '提示：這個字的左邊是三點水。', explain: '答案是「湯」；「場」是操場的場，左邊是土字旁。' },
      { id: 's9', meaning: '「＿才」是一下子以前。', sentence: '我＿才看到一隻貓。', frame: '＿才', options: ['剛', '鋼'], answer: '剛', clue: '提示：這個字的右邊是立刀旁。', explain: '答案是「剛」；「鋼」是鋼琴的鋼，左邊是金字旁。' },
      { id: 's10', meaning: '「＿琴」是有黑白鍵、用手指彈的樂器。', sentence: '姊姊每天練＿琴。', frame: '＿琴', options: ['鋼', '剛'], answer: '鋼', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「鋼」；「剛」是剛才的剛，右邊是立刀旁。' },
      { id: 's11', meaning: '「蚯＿」是住在泥土裡、細細長長的動物。', sentence: '下雨後地上有好多蚯＿。', frame: '蚯＿', options: ['蚓', '引'], answer: '蚓', clue: '提示：這個字的左邊是虫字旁。', explain: '答案是「蚓」；「引」是吸引的引，左邊沒有虫字旁。' },
      { id: 's12', meaning: '「吸＿」是讓人很想靠過去看。', sentence: '漂亮的花吸＿了蝴蝶。', frame: '吸＿', options: ['引', '蚓'], answer: '引', clue: '提示：這個字的左邊沒有虫字旁。', explain: '答案是「引」；「蚓」是蚯蚓的蚓，左邊是虫字旁。' }
    ],
    listen: [
      { id: 'l1', text: '在田裡種稻、種菜的人。', answer: 0, options: [{ text: '農夫', img: 'farmer.png' }, { text: '老天爺', img: 'sky-god.png' }, { text: '稻子', img: 'rice-plant.png' }, { text: '蚯蚓', img: 'earthworm.png' }] },
      { id: 'l2', text: '很想喝水的感覺。', answer: 0, options: [{ text: '口渴', img: 'thirsty.png' }, { text: '飽', img: 'full.png' }, { text: '剛好', img: 'just-right.png' }, { text: '洗澡', img: 'bath.png' }] },
      { id: 'l3', text: '吃夠了，肚子不餓了。', answer: 0, options: [{ text: '飽', img: 'full.png' }, { text: '喝', img: 'drink.png' }, { text: '口渴', img: 'thirsty.png' }, { text: '扭', img: 'twist.png' }] },
      { id: 'l4', text: '細細長長、沒有腳、住在泥土裡的動物。', answer: 0, options: [{ text: '蚯蚓', img: 'earthworm.png' }, { text: '蝌蚪', img: 'tadpole.png' }, { text: '尾巴', img: 'tail.png' }, { text: '泥巴', img: 'mud.png' }] },
      { id: 'l5', text: '動物身體後面長出來、可以擺動的部分。', answer: 0, options: [{ text: '尾巴', img: 'tail.png' }, { text: '扭', img: 'twist.png' }, { text: '泥巴', img: 'mud.png' }, { text: '稻子', img: 'rice-plant.png' }] },
      { id: 'l6', text: '溼溼黏黏的土。', answer: 0, options: [{ text: '泥巴', img: 'mud.png' }, { text: '淹水', img: 'flood.png' }, { text: '場', img: 'rain-shower.png' }, { text: '蚯蚓', img: 'earthworm.png' }] },
      { id: 'l7', text: '青蛙的寶寶，有長長的尾巴，住在水裡。', answer: 0, options: [{ text: '蝌蚪', img: 'tadpole.png' }, { text: '蚯蚓', img: 'earthworm.png' }, { text: '農夫', img: 'farmer.png' }, { text: '努力', img: 'try-hard.png' }] },
      { id: 'l8', text: '不多也不少，正合適。', answer: 0, options: [{ text: '剛好', img: 'just-right.png' }, { text: '努力', img: 'try-hard.png' }, { text: '老天爺', img: 'sky-god.png' }, { text: '喝', img: 'drink.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '動作', noun: '哪裡' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＡ＋身體部位（課文的「扭扭尾巴」「動動頭」） */
      intro: { example: '扭扭尾巴', img: 'ph-wag-tail.png',
        parts: [{ text: '扭扭', role: '動作' }, { text: '尾巴', role: '哪裡' }],
        explain: '把動作說兩次，再說是身體哪裡在動，讓動作更生動、更可愛。' },
      pick: [
        { id: 'ph1', img: 'ph-wag-tail.png', before: '小狗開心的', join: '', noun: '尾巴', ask: '小狗怎麼動尾巴', look: '再看看圖片，小狗的尾巴左右擺個不停。', options: ['搖搖', '拍拍', '眨眨', '踢踢'], clue: '提示：尾巴左右擺。', explain: '答案是「搖搖」，是「小狗開心的搖搖尾巴」。' },
        { id: 'ph2', img: 'ph-clap.png', before: '表演結束，大家', join: '', noun: '手', ask: '大家怎麼動手', look: '再看看圖片，觀眾的兩隻手合在一起。', options: ['拍拍', '搖搖', '點點', '眨眨'], clue: '提示：兩隻手碰在一起。', explain: '答案是「拍拍」，是「表演結束，大家拍拍手」。' },
        { id: 'ph3', img: 'ph-nod.png', before: '老師聽了，', join: '', noun: '頭', ask: '老師怎麼動頭', look: '再看看圖片，老師的頭上下動，表示同意。', options: ['點點', '拍拍', '踢踢', '揮揮'], clue: '提示：頭上下動，表示「好」。', explain: '答案是「點點」，是「老師聽了，點點頭」。' },
        { id: 'ph4', img: 'ph-wave-bye.png', before: '放學了，我向同學', join: '', noun: '手說再見', ask: '我怎麼向同學說再見', look: '再看看圖片，小孩舉起手左右擺動。', options: ['揮揮', '點點', '眨眨', '踢踢'], clue: '提示：舉起手左右擺。', explain: '答案是「揮揮」，是「放學了，我向同學揮揮手說再見」。' },
        { id: 'ph5', img: 'ph-blink.png', before: '小貓對我', join: '', noun: '眼睛', ask: '小貓怎麼動眼睛', look: '再看看圖片，小貓的眼睛一閉一張。', options: ['眨眨', '揮揮', '拍拍', '搖搖'], clue: '提示：眼睛一閉一張。', explain: '答案是「眨眨」，是「小貓對我眨眨眼睛」。' },
        { id: 'ph6', img: 'ph-kick-leg.png', before: '跑步前，先', join: '', noun: '腿', ask: '跑步前要怎麼動腿', look: '再看看圖片，小孩把腿往前伸出去。', options: ['踢踢', '眨眨', '點點', '拍拍'], clue: '提示：腿往前伸。', explain: '答案是「踢踢」，是「跑步前，先踢踢腿」。' }
      ],
      say: [],
      /* 第二個短語：不Ａ也不Ｂ（課文的「不多也不少」） */
      phrase2: {
        intro: { example: '不多也不少', img: 'pq-just-rain.png',
          parts: [{ text: '不多', role: '一邊' }, { text: '也不少', role: '相反的一邊' }],
          explain: '用兩個意思相反的字，說「不這樣也不那樣」，就是剛剛好的意思。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-just-rain.png', before: '這場雨', join: '', noun: '，剛剛好', ask: '這場雨下得怎麼樣', look: '再看看圖片，雨下得剛好，花草都很開心。', options: ['不多也不少', '不冷也不熱', '不高也不矮', '不長也不短'], clue: '提示：說的是雨量。', explain: '答案是「不多也不少」，完整的句子是「這場雨不多也不少，剛剛好」。' },
          { id: 'p2-pq2', img: 'pq-spring-weather.png', before: '春天的天氣', join: '', noun: '，好舒服', ask: '春天的天氣怎麼樣', look: '再看看圖片，小孩穿著薄外套，在花園裡散步。', options: ['不冷也不熱', '不多也不少', '不大也不小', '不高也不矮'], clue: '提示：說的是天氣。', explain: '答案是「不冷也不熱」，完整的句子是「春天的天氣不冷也不熱，好舒服」。' },
          { id: 'p2-pq3', img: 'pq-fit-shoes.png', before: '這雙鞋子', join: '', noun: '，穿起來剛好', ask: '這雙鞋子怎麼樣', look: '再看看圖片，小孩穿上新鞋，腳剛好放進去。', options: ['不大也不小', '不冷也不熱', '不長也不短', '不多也不少'], clue: '提示：說的是鞋子的尺寸。', explain: '答案是「不大也不小」，完整的句子是「這雙鞋子不大也不小，穿起來剛好」。' },
          { id: 'p2-pq4', img: 'pq-tall-kid.png', before: '他的身高', join: '', noun: '，排在中間', ask: '他的身高怎麼樣', look: '再看看圖片，小朋友排隊，他站在中間。', options: ['不高也不矮', '不大也不小', '不冷也不熱', '不多也不少'], clue: '提示：說的是身高。', explain: '答案是「不高也不矮」，完整的句子是「他的身高不高也不矮，排在中間」。' },
          { id: 'p2-pq5', img: 'pq-rope.png', before: '這條繩子', join: '', noun: '，剛好綁住箱子', ask: '這條繩子怎麼樣', look: '再看看圖片，繩子剛好繞箱子一圈。', options: ['不長也不短', '不高也不矮', '不多也不少', '不大也不小'], clue: '提示：說的是繩子的長度。', explain: '答案是「不長也不短」，完整的句子是「這條繩子不長也不短，剛好綁住箱子」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-just-rain.png', parts: ['不多', '也不少'] },
          { id: 'pq2', img: 'pq-spring-weather.png', parts: ['不冷', '也不熱'] },
          { id: 'pq3', img: 'pq-fit-shoes.png', parts: ['不大', '也不小'] },
          { id: 'pq4', img: 'pq-tall-kid.png', parts: ['不高', '也不矮'] },
          { id: 'pq5', img: 'pq-rope.png', parts: ['不長', '也不短'] }
        ]
      },
      words: [
        { word: '努力', meaning: '很用心、很認真的去做。', img: 'try-hard.png' },
        { word: '剛好', meaning: '不多也不少，正合適。', img: 'just-right.png' }
      ],
      choose: [
        { id: 'pw1', word: '努力', options: ['為了比賽，他每天都努力練習跑步。', '他一直在睡覺，真努力。'], clue: '提示：想一想，「努力」是不是很認真的去做？', explain: '第一句用得對：每天練習是很認真。一直睡覺不是努力。' },
        { id: 'pw2', word: '剛好', options: ['我帶的錢剛好夠買一枝鉛筆。', '這件衣服太大了，穿起來剛好。'], clue: '提示：想一想，「剛好」是不是不多也不少？', explain: '第一句用得對：錢不多也不少。衣服太大就不是剛好。' }
      ],
      make: [
        { id: 'pm1', word: '努力', clue: '提示：想想看，你很認真做過什麼事？', model: '我每天努力練習寫字，字越寫越漂亮。' },
        { id: 'pm2', word: '剛好', clue: '提示：想想看，有什麼東西不多也不少？', model: '媽媽買的蛋糕剛好一人一塊。' }
      ]
    },
    pattern: [
      { key: 'yinsuo', id: 'ys', title: '因為……，所以……', img: 'yinsuo.png',
        meaning: '「因為」後面說原因，「所以」後面說這個原因造成的結果。',
        examples: ['因為下了一場大雨，所以小河的水變多了。'],
        match: [
          { id: 'pt-ys-m1', img: 'pt-rain-home.png', front: '因為今天下大雨，', options: ['所以我們不能去郊遊。', '所以我們早早去郊遊。', '所以泥土全乾掉了。'], clue: '提示：下大雨，會有什麼結果？', explain: '答案是「所以我們不能去郊遊」：說出下雨造成的結果。' },
          { id: 'pt-ys-m2', img: 'pt-too-full.png', front: '因為我吃了好多點心，', options: ['所以晚餐吃不下了。', '所以肚子還是非常餓。', '所以媽媽再多煮一點。'], clue: '提示：吃太多點心，會有什麼結果？', explain: '答案是「所以晚餐吃不下了」：說出吃點心造成的結果。' },
          { id: 'pt-ys-m3', img: 'pt-ball-practice.png', front: '因為弟弟每天練習，', options: ['所以球越打越好。', '弟弟有一顆球。', '因為很練習。'], clue: '提示：每天練習，會有什麼結果？', explain: '答案是「所以球越打越好」：說出練習造成的結果。' }
        ],
        conj: [
          { id: 'pt-ys-c1', full: '因為天氣很熱，所以大家都去游泳。', img: 'pt-hot-swim.png', sentence: '＿＿天氣很熱，＿＿大家都去游泳。', options: ['因為……，所以……', '到底……還是……', '當……的時候，……'], clue: '提示：先說原因，再說結果。數數看有幾個空格。', explain: '答案是「因為……，所以……」：天氣熱是原因，去游泳是結果。' },
          { id: 'pt-ys-c2', full: '因為小狗生病了，所以我們帶牠去看醫生。', img: 'pt-sick-dog.png', sentence: '＿＿小狗生病了，＿＿我們帶牠去看醫生。', options: ['因為……，所以……', '到底……還是……', '當……的時候，……'], clue: '提示：先說原因，再說結果。數數看有幾個空格。', explain: '答案是「因為……，所以……」：小狗生病是原因，看醫生是結果。' },
          { id: 'pt-ys-c3', full: '因為我忘了帶傘，所以全身都淋溼了。', img: 'pt-no-umbrella.png', sentence: '＿＿我忘了帶傘，＿＿全身都淋溼了。', options: ['因為……，所以……', '到底……還是……', '當……的時候，……'], clue: '提示：先說原因，再說結果。數數看有幾個空格。', explain: '答案是「因為……，所以……」：忘了帶傘是原因，淋溼是結果。' }
        ],
        half: [
          { id: 'pt-ys-h1', front: '因為我很口渴，', clue: '提示：口渴了，你會怎麼做？記得要說「所以」。', model: '所以喝了一大杯水。' },
          { id: 'pt-ys-h2', front: '因為明天要早起，', clue: '提示：要早起，今天要怎麼做？記得要說「所以」。', model: '所以我今天早點睡。' }
        ],
        whole: [
          { id: 'pt-ys-w1', clue: '提示：用「因為」說原因，再用「所以」說結果。', model: '因為我努力練習，所以跳繩比賽得了第一名。' }
        ] },
      { key: 'daodi', id: 'dd', title: '到底……還是……', img: 'daodi.png',
        meaning: '心裡不明白、想不透的時候，用「到底」問，再用「還是」說出另一種可能。',
        examples: ['到底要先寫功課，還是先吃點心？'],
        match: [
          { id: 'pt-dd-m1', img: 'pt-coat-choice.png', front: '到底要穿外套，', options: ['還是穿短袖？', '外套很暖和。', '到底很外套。'], clue: '提示：用「還是」說出另一種選擇。', explain: '答案是「還是穿短袖」：說出另一種可能。' },
          { id: 'pt-dd-m2', img: 'pt-kitten.png', front: '這隻小貓到底是男生，', options: ['還是女生？', '小貓很可愛。', '到底很小貓。'], clue: '提示：用「還是」說出另一種可能。', explain: '答案是「還是女生」：說出另一種可能。' },
          { id: 'pt-dd-m3', img: 'pt-sky-weather.png', front: '明天到底會出太陽，', options: ['還是會下雨？', '明天星期六。', '到底很明天。'], clue: '提示：用「還是」說出另一種天氣。', explain: '答案是「還是會下雨」：說出另一種可能。' }
        ],
        conj: [
          { id: 'pt-dd-c1', full: '到底要坐公車，還是坐捷運？', img: 'pt-bus-or-mrt.png', sentence: '＿＿要坐公車，＿＿坐捷運？', options: ['到底……還是……', '因為……，所以……', '當……的時候，……'], clue: '提示：想不出要選哪一個。數數看有幾個空格。', explain: '答案是「到底……還是……」：在公車和捷運之間選一個。' },
          { id: 'pt-dd-c2', full: '這一題到底是對的，還是錯的？', img: 'pt-test-question.png', sentence: '這一題＿＿是對的，＿＿錯的？', options: ['到底……還是……', '因為……，所以……', '當……的時候，……'], clue: '提示：想不出是對還是錯。數數看有幾個空格。', explain: '答案是「到底……還是……」：不知道對還是錯。' },
          { id: 'pt-dd-c3', full: '晚餐到底要吃麵，還是吃飯？', img: 'pt-noodle-rice.png', sentence: '晚餐＿＿要吃麵，＿＿吃飯？', options: ['到底……還是……', '因為……，所以……', '當……的時候，……'], clue: '提示：想不出要吃哪一個。數數看有幾個空格。', explain: '答案是「到底……還是……」：在麵和飯之間選一個。' }
        ],
        half: [
          { id: 'pt-dd-h1', front: '到底要去公園，', clue: '提示：還有哪裡可以去？記得要說「還是」。', model: '還是去圖書館？' },
          { id: 'pt-dd-h2', front: '這場雨到底下得太多，', clue: '提示：還有哪一種可能？記得要說「還是」。', model: '還是剛剛好？' }
        ],
        whole: [
          { id: 'pt-dd-w1', clue: '提示：用「到底」問一個想不透的問題，再用「還是」說出另一種可能。', model: '到底要養小狗，還是養小貓呢？' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'sound', name: '狀聲詞', meaning: '把聽到的聲音寫出來，例如嘩啦嘩啦、滴答滴答，讓人好像聽到了聲音。', example: '課文用注音寫出大雨嘩啦嘩啦的聲音，也寫出小雨滴答滴答的聲音。',
          show: { sentence: '雨點嘩啦嘩啦的打在屋頂上。', mark: ['嘩啦嘩啦'] },
          yesno: [
            { id: 'rh-so-y1', sentence: '雷聲轟隆隆的響。', answer: true, mark: ['轟隆隆'], clue: '提示：這句話有沒有把聽到的聲音寫出來？', explain: '是狀聲詞：「轟隆隆」是打雷的聲音。' },
            { id: 'rh-so-y2', sentence: '天上在打雷。', answer: false, clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '不是狀聲詞：這句話沒有寫出聲音。' }
          ],
          pick: [
            { id: 'rh-so-p1', options: ['小鴨呱呱呱的叫。', '小鴨在叫。'], mark: ['呱呱呱'], clue: '提示：哪一句寫出了小鴨的叫聲？', explain: '「呱呱呱」是狀聲詞。' },
            { id: 'rh-so-p2', options: ['時鐘滴答滴答的走。', '時鐘在走。'], mark: ['滴答滴答'], clue: '提示：哪一句寫出了時鐘的聲音？', explain: '「滴答滴答」是狀聲詞。' },
            { id: 'rh-so-p3', options: ['門砰的一聲關上了。', '門關上了。', '門是木頭做的。'], mark: ['砰'], clue: '提示：哪一句寫出了關門的聲音？', explain: '「砰」是狀聲詞。' },
            { id: 'rh-so-p4', options: ['小狗汪汪汪的叫。', '小狗在叫。', '小狗很可愛。'], mark: ['汪汪汪'], clue: '提示：哪一句寫出了小狗的叫聲？', explain: '「汪汪汪」是狀聲詞。' },
            { id: 'rh-so-p5', options: ['溪水嘩啦啦的流。', '溪水在流。', '溪水很清。', '我去溪邊玩。'], mark: ['嘩啦啦'], clue: '提示：哪一句寫出了溪水的聲音？', explain: '「嘩啦啦」是狀聲詞。' },
            { id: 'rh-so-p6', options: ['青蛙呱呱叫個不停。', '池塘裡有青蛙。', '青蛙是綠色的。', '青蛙會跳。'], mark: ['呱呱'], clue: '提示：哪一句寫出了青蛙的叫聲？', explain: '「呱呱」是狀聲詞。' }
          ] },
        { key: 'personify', name: '擬人', meaning: '把動物、植物或東西寫得像人一樣，會說話、會做人才會做的事。', example: '課文裡的稻子會口渴，稻草人會洗澡，小草和小河都會說話，把它們寫得像人一樣。',
          show: { sentence: '小樹口渴了，想喝水。', mark: ['口渴了，想喝水'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '向日葵抬頭對太陽說早安。', answer: true, mark: ['說早安'], clue: '提示：向日葵會不會像人一樣說話？', explain: '是擬人：向日葵不會說話，這句把它寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '向日葵開花了。', answer: false, clue: '提示：這句話裡的向日葵，有沒有做人才會做的事？', explain: '不是擬人：只是說花開了。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['小草喊著：「我好渴！」', '地上有小草。'], mark: ['喊著'], clue: '提示：哪一句的小草像人一樣會說話？', explain: '「小草喊著：『我好渴！』」是擬人。' },
            { id: 'rh-pe-p2', options: ['雨滴在屋頂上跳舞。', '屋頂上有雨滴。'], mark: ['跳舞'], clue: '提示：哪一句的雨滴像人一樣會跳舞？', explain: '「雨滴在屋頂上跳舞」是擬人。' },
            { id: 'rh-pe-p3', options: ['白雲哭了，流下好多眼淚。', '天上有白雲。', '今天下雨了。'], mark: ['哭了'], clue: '提示：哪一句的白雲像人一樣會哭？', explain: '「白雲哭了，流下好多眼淚」是擬人。' },
            { id: 'rh-pe-p4', options: ['稻草人開心的站在田裡唱歌。', '田裡有稻草人。', '稻草人穿著舊衣服。'], mark: ['開心的站在田裡唱歌'], clue: '提示：哪一句的稻草人像人一樣會唱歌？', explain: '「稻草人開心的站在田裡唱歌」是擬人。' },
            { id: 'rh-pe-p5', options: ['小河生氣的說：「水太少了！」', '小河的水很少。', '小河在山下。', '我在小河邊玩。'], mark: ['生氣的說'], clue: '提示：哪一句的小河像人一樣會生氣說話？', explain: '「小河生氣的說」是擬人。' },
            { id: 'rh-pe-p6', options: ['彩虹在天上對我們微笑。', '天上出現彩虹。', '彩虹有七種顏色。', '雨停了。'], mark: ['對我們微笑'], clue: '提示：哪一句的彩虹像人一樣會笑？', explain: '「彩虹在天上對我們微笑」是擬人。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '雨點滴答滴答的落下來。', answer: '狀聲詞', mark: ['滴答滴答'], clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '答案是「狀聲詞」：「滴答滴答」是雨的聲音。' },
        { id: 'rh2', sentence: '小雞嘰嘰嘰的找媽媽。', answer: '狀聲詞', mark: ['嘰嘰嘰'], clue: '提示：「嘰嘰嘰」是什麼？', explain: '答案是「狀聲詞」：「嘰嘰嘰」是小雞的叫聲。' },
        { id: 'rh3', sentence: '稻子大口大口的喝水。', answer: '擬人', mark: ['大口大口的喝水'], clue: '提示：稻子會不會像人一樣大口喝水？', explain: '答案是「擬人」：把稻子寫得像人一樣。' },
        { id: 'rh4', sentence: '小蚯蚓搬家了，好辛苦。', answer: '擬人', mark: ['搬家了'], clue: '提示：蚯蚓會不會像人一樣搬家？', explain: '答案是「擬人」：把蚯蚓寫得像人一樣。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E04 = d; }
})(this);

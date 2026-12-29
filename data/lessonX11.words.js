/* 六下（康軒）我會自己讀一〈愛上太魯閣的四個理由〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者和來太魯閣的旅人', '作者和阿嬤', '網球選手', '哥倫布'], paras: [13, 15], why: '作者帶著讀者，一起用感官認識太魯閣。' },
      { id: 'wh-shi', key: '事', options: ['介紹愛上太魯閣的四個理由', '介紹怎麼做饅頭', '說明怎麼打網球', '介紹海邊的沙灘'], paras: [4, 15], why: '文章用色彩、味道、音樂、觸感四個理由介紹太魯閣。' },
      { id: 'wh-time', key: '時', options: ['春夏秋冬、白天和夜晚', '只有過年', '只有中午', '只有下雨天'], paras: [5, 11], why: '文章寫到四季的顏色，也寫到夜晚的樹蛙演奏。' },
      { id: 'wh-di', key: '地', options: ['太魯閣國家公園', '墾丁海邊', '臺北車站', '學校操場'], paras: [1, 3], why: '整篇都在介紹花蓮的太魯閣國家公園。' },
      { id: 'wh-wu', key: '物', options: ['峽谷、溪水、樹蛙、樹幹', '戒指、辮子', '網球、球拍', '帳篷、睡袋'], paras: [2, 13], why: '文章寫到峽谷、溪水的聲音、樹蛙和各種樹幹。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['塵封已久的神燈，是很久沒有用的東西。', '稍微擦一擦，神燈會怎麼樣？'], why: '我們的感官平常很少認真用，只要用心去看、去聞、去聽、去摸，就會發現很多驚奇。' },
      qj: { think: ['四個小標題分別和哪一種感官有關？', '這樣寫，讀者會不會更容易感受到太魯閣？'], why: '作者用眼睛看的顏色、鼻子聞的味道、耳朵聽的聲音、手摸的觸感，從不同感官帶讀者認識太魯閣。' }
    },
    talkChoices: {
      k1: { good: ['我想摸摸九芎的樹幹，因為想知道有多滑，連猴子都爬不上去。', '我最想看秋天的楓葉，因為紅紅黃黃的山頭一定很漂亮。'], bad: ['太魯閣的四個理由是四季、味道、音樂和觸感，每一個都很特別。', '我想跟全家去花蓮玩，因為放假時大家都有空，很熱鬧。'], why: '題目要選一個理由、說原因。「每一個都很特別」沒有選；「放假時大家都有空」沒有說哪一個理由。' },
      k2: { good: ['我喜歡夜市，看得到五顏六色的招牌，還聞得到雞排香味。', '我喜歡海邊，聽得到浪花的聲音，腳踩在沙上軟軟的。'], bad: ['我最喜歡的地方是阿嬤家，我每年放暑假都會去那裡住。', '眼睛可以看、鼻子可以聞、耳朵可以聽，手可以摸東西。'], why: '題目要用感官介紹一個地方。「放暑假都會去那裡住」沒有寫看到、聽到什麼；「眼睛可以看」沒有介紹地方。' }
    },
    hanzi: [
      { id: 'h-岳', combo: { type: '會意字', pict: '上面是「丘」，小山；下面是「山」。小山上面還有山，一層比一層高，就是這個字。' }, char: '岳', zhuyin: 'ㄩㄝˋ', radical: '山', strokes: 8, words: ['山岳', '岳父'], say: '岳，岳父的岳', cloze: '＿父', img: 'mountain-range.png', options: ['岳', '丘', '岸', '缶'], clue: '這個字的上面是「丘」，下面是山。', explain: '答案是「岳」；「丘」的下面沒有山，「岸」的上面是山，「缶」的上面不是丘。', parts: ['丘', '山'], story: '小山上面還有山，一層疊一層，又高又大，就是「山岳」。', sentence: '叔叔的岳父是一位老師。' },
      { id: 'h-雄', combo: { layout: 'lr', parts: [['厷', 's', ''], ['隹', 'm', '鳥']] }, char: '雄', zhuyin: 'ㄒㄩㄥˊ', radical: '隹', strokes: 12, words: ['雄偉壯麗', '英雄'], say: '雄，英雄的雄', cloze: '英＿', img: 'majestic.png', options: ['雄', '雌', '推', '難'], clue: '這個字的左邊是「厷」，右邊是「隹」。', explain: '答案是「雄」；「雌」的左邊是「此」，「推」的左邊是提手旁，「難」的左邊是「堇」的變形。', parts: ['厷', '隹'], story: '右邊是鳥，左邊的「厷」念起來有點像這個字。本來是公鳥，後來指強壯、勇敢、很有氣勢。', sentence: '消防員是大家心中的英雄。', build: { layout: 'lr', show: ['厷', '？'], answer: '隹', options: ['隹', '扌', '此', '鳥'], clue: '想一想：本來是說公的什麼？右邊放這個部首。' } },
      { id: 'h-峽', combo: { layout: 'lr', parts: [['山', 'm', '山'], ['夾', 's', '']] }, char: '峽', zhuyin: 'ㄒㄧㄚˊ', radical: '山', strokes: 10, words: ['峽谷', '海峽'], say: '峽，海峽的峽', cloze: '海＿', img: 'gorge.png', options: ['峽', '狹', '俠', '夾'], clue: '這個字的左邊是山字旁，右邊是「夾」。', explain: '答案是「峽」；「狹」的左邊是犬字旁，「俠」的左邊是人字旁，「夾」的左邊沒有東西。', parts: ['山', '夾'], story: '左邊是山，右邊的「夾」念起來有點像這個字。兩座山夾著中間窄窄的地方，就是「峽」。', sentence: '臺灣海峽隔開了臺灣和大陸。', build: { layout: 'lr', show: ['？', '夾'], answer: '山', options: ['山', '犭', '亻', '氵'], clue: '想一想：兩邊夾著的是什麼？左邊放這個部首。' } },
      { id: 'h-峭', combo: { layout: 'lr', parts: [['山', 'm', '山'], ['肖', 's', '']] }, char: '峭', zhuyin: 'ㄑㄧㄠˋ', radical: '山', strokes: 10, words: ['峭壁', '陡峭'], say: '峭，陡峭的峭', cloze: '陡＿', img: 'cliff.png', options: ['峭', '俏', '悄', '哨'], clue: '這個字的左邊是山字旁，右邊是「肖」。', explain: '答案是「峭」；「俏」的左邊是人字旁，「悄」的左邊是豎心旁，「哨」的左邊是口字旁。', parts: ['山', '肖'], story: '左邊是山，右邊的「肖」念起來有點像這個字。山又高又直，好難爬，就是「陡峭」。', sentence: '這條山路很陡峭，要慢慢走。', build: { layout: 'lr', show: ['？', '肖'], answer: '山', options: ['山', '亻', '忄', '口'], clue: '想一想：又高又直的是什麼？左邊放這個部首。' } },
      { id: 'h-獼', combo: { layout: 'lr', parts: [['犭', 'm', '動物'], ['彌', 's', '']] }, char: '獼', zhuyin: 'ㄇㄧˊ', radical: '犬', strokes: 20, words: ['獼猴', '臺灣獼猴'], say: '獼，獼猴的獼', cloze: '臺灣＿猴', img: 'macaque.png', options: ['獼', '彌', '瀰', '爾'], clue: '這個字的左邊是犬字旁，右邊是「彌」。', explain: '答案是「獼」；「彌」的左邊是「弓」，「瀰」的左邊是三點水，「爾」的左邊沒有東西。', parts: ['犭', '彌'], story: '左邊是動物，右邊的「彌」念起來像這個字。一種住在山上的猴子，就是「獼猴」。', sentence: '山上的臺灣獼猴在樹上跳來跳去。', build: { layout: 'lr', show: ['？', '彌'], answer: '犭', options: ['犭', '弓', '氵', '木'], clue: '想一想：這是一種動物，左邊放什麼部首？' } },
      { id: 'h-蒸', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['烝', 's', '']] }, char: '蒸', zhuyin: 'ㄓㄥ', radical: '艸', strokes: 14, words: ['蒸籠', '蒸發'], say: '蒸，蒸發的蒸', cloze: '＿發', img: 'steamer.png', options: ['蒸', '烝', '承', '丞'], clue: '這個字的上面是草字頭，下面是「烝」。', explain: '答案是「蒸」；「烝」的上面沒有草，「承」的下面沒有四點，「丞」的下面是一橫。', parts: ['艹', '烝'], story: '下面有火，熱氣往上冒，上面的草也被蒸熱了。用熱氣把東西弄熟，就是「蒸」。', sentence: '太陽一晒，地上的水慢慢蒸發了。', build: { layout: 'tb', show: ['？', '烝'], answer: '艹', options: ['艹', '⺮', '雨', '山'], clue: '想一想：古時候用火蒸的是乾草，上面放這個部首。' } },
      { id: 'h-饅', combo: { layout: 'lr', parts: [['飠', 'm', '食物'], ['曼', 's', '']] }, char: '饅', zhuyin: 'ㄇㄢˊ', radical: '食', strokes: 20, words: ['饅頭', '小饅頭'], say: '饅，饅頭的饅', cloze: '小＿頭', img: 'bun.png', options: ['饅', '慢', '漫', '曼'], clue: '這個字的左邊是食字旁，右邊是「曼」。', explain: '答案是「饅」；「慢」的左邊是豎心旁，「漫」的左邊是三點水，「曼」的左邊沒有東西。', parts: ['飠', '曼'], story: '左邊是吃的，右邊的「曼」念起來像這個字。白白軟軟、蒸熟的麵食，就是「饅頭」。', sentence: '妹妹最愛吃圓圓的小饅頭。', build: { layout: 'lr', show: ['？', '曼'], answer: '飠', options: ['飠', '忄', '氵', '口'], clue: '想一想：饅頭是用來做什麼的？左邊放這個部首。' } },
      { id: 'h-蜿', combo: { layout: 'lr', parts: [['虫', 'm', '蟲'], ['宛', 's', '']] }, char: '蜿', zhuyin: 'ㄨㄢ', radical: '虫', strokes: 14, words: ['蜿蜒', '蜿蜒曲折'], say: '蜿，蜿蜒的蜿', cloze: '＿蜒曲折', img: 'winding.png', options: ['蜿', '宛', '婉', '碗'], clue: '這個字的左邊是虫字旁，右邊是「宛」。', explain: '答案是「蜿」；「宛」的左邊沒有東西，「婉」的左邊是女字旁，「碗」的左邊是石字旁。', parts: ['虫', '宛'], story: '左邊是蟲，右邊的「宛」念起來像這個字。像蛇爬行一樣彎彎曲曲，就是「蜿蜒」。', sentence: '這條山路蜿蜒曲折，轉了好多彎。', build: { layout: 'lr', show: ['？', '宛'], answer: '虫', options: ['虫', '女', '石', '氵'], clue: '想一想：彎彎曲曲爬行的是什麼？左邊放這個部首。' } },
      { id: 'h-饗', combo: { layout: 'tb', parts: [['鄉', 's', ''], ['食', 'm', '食物']] }, char: '饗', zhuyin: 'ㄒㄧㄤˇ', radical: '食', strokes: 22, words: ['饗宴', '視覺饗宴'], say: '饗，饗宴的饗', cloze: '視覺＿宴', img: 'feast.png', options: ['饗', '響', '鄉', '嚮'], clue: '這個字的上面是「鄉」，下面是「食」。', explain: '答案是「饗」；「響」的下面是「音」，「鄉」的下面沒有東西，「嚮」的下面是「向」。', parts: ['鄉', '食'], story: '下面是食物，上面的「鄉」念起來像這個字。請大家來吃豐盛的大餐，就是「饗宴」。', sentence: '這場煙火秀真是一場視覺饗宴。', build: { layout: 'tb', show: ['鄉', '？'], answer: '食', options: ['食', '音', '向', '口'], clue: '想一想：大餐和什麼有關？下面放這個部首。' } },
      { id: 'h-黝', combo: { layout: 'lr', parts: [['黑', 'm', '黑色'], ['幼', 's', '']] }, char: '黝', zhuyin: 'ㄧㄡˇ', radical: '黑', strokes: 17, words: ['黝黑', '黑黝黝'], say: '黝，黑黝黝的黝', cloze: '黑＿黝', img: 'dark-bark.png', options: ['黝', '幼', '黑', '默'], clue: '這個字的左邊是「黑」，右邊是「幼」。', explain: '答案是「黝」；「幼」的左邊沒有黑，「黑」的右邊沒有東西，「默」的右邊是「犬」。', parts: ['黑', '幼'], story: '左邊是黑色，右邊的「幼」念起來像這個字。又黑又暗的顏色，就是「黝黑」。', sentence: '山洞裡黑黝黝的，什麼也看不見。', build: { layout: 'lr', show: ['？', '幼'], answer: '黑', options: ['黑', '糸', '日', '木'], clue: '想一想：說的是哪一種顏色？左邊放這個部首。' } },
      { id: 'h-伐', combo: { type: '會意字', pict: '左邊是人，右邊是「戈」，一種武器。人拿著戈砍東西，就是這個字。' }, char: '伐', zhuyin: 'ㄈㄚˊ', radical: '人', strokes: 6, words: ['砍伐', '步伐'], say: '伐，步伐的伐', cloze: '步＿', img: 'chop-tree.png', options: ['伐', '代', '找', '戎'], clue: '這個字的左邊是人字旁，右邊是「戈」。', explain: '答案是「伐」；「代」的右邊是「弋」，「找」的左邊是提手旁，「戎」的左邊沒有人字旁。', parts: ['亻', '戈'], story: '一個人拿著戈用力砍，就是「伐」。走路時一腳一腳的跨步，也叫「步伐」。', sentence: '樂隊踏著整齊的步伐前進。' },
      { id: 'h-翼', combo: { layout: 'tb', parts: [['羽', 'm', '羽毛'], ['異', 's', '']] }, char: '翼', zhuyin: 'ㄧˋ', radical: '羽', strokes: 17, words: ['小心翼翼', '機翼'], say: '翼，機翼的翼', cloze: '機＿', img: 'careful.png', options: ['翼', '異', '翅', '冀'], clue: '這個字的上面是「羽」，下面是「異」。', explain: '答案是「翼」；「異」的上面沒有羽，「翅」的左邊是「支」，「冀」的上面是「北」。', parts: ['羽', '異'], story: '上面是羽毛，下面的「異」念起來像這個字。鳥的翅膀，就是「翼」。', sentence: '飛機的機翼又長又寬。', build: { layout: 'tb', show: ['？', '異'], answer: '羽', options: ['羽', '北', '艹', '雨'], clue: '想一想：翅膀上長著什麼？上面放這個部首。' } },
      { id: 'h-稠', combo: { layout: 'lr', parts: [['禾', 'm', '稻子'], ['周', 's', '']] }, char: '稠', zhuyin: 'ㄔㄡˊ', radical: '禾', strokes: 13, words: ['黏稠', '稠密'], say: '稠，稠密的稠', cloze: '＿密', img: 'sticky.png', options: ['稠', '綢', '調', '週'], clue: '這個字的左邊是禾字旁，右邊是「周」。', explain: '答案是「稠」；「綢」的左邊是糸字旁，「調」的左邊是言字旁，「週」的外面是辵字旁。', parts: ['禾', '周'], story: '左邊是稻子，右邊的「周」念起來有點像這個字。稻子種得密密麻麻，就是「稠密」。', sentence: '城市裡人口稠密，房子一棟挨著一棟。', build: { layout: 'lr', show: ['？', '周'], answer: '禾', options: ['禾', '糸', '言', '辶'], clue: '想一想：田裡種得密密的是什麼？左邊放這個部首。' } },
      { id: 'h-擦', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['察', 's', '']] }, char: '擦', zhuyin: 'ㄘㄚ', radical: '手', strokes: 17, words: ['擦拭', '擦傷'], say: '擦，擦傷的擦', cloze: '＿傷', img: 'wipe.png', options: ['擦', '察', '蔡', '際'], clue: '這個字的左邊是提手旁，右邊是「察」。', explain: '答案是「擦」；「察」的左邊沒有東西，「蔡」的上面是草字頭，「際」的左邊是耳朵旁。', parts: ['扌', '察'], story: '左邊是手，右邊的「察」念起來有點像這個字。用手來回抹，就是「擦」。', sentence: '弟弟跌倒，膝蓋擦傷了。', build: { layout: 'lr', show: ['？', '察'], answer: '扌', options: ['扌', '艹', '阝', '木'], clue: '想一想：來回抹要用什麼？左邊放這個部首。' } },
      { id: 'h-拭', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['式', 's', '']] }, char: '拭', zhuyin: 'ㄕˋ', radical: '手', strokes: 9, words: ['擦拭', '拭淚'], say: '拭，拭淚的拭', cloze: '＿淚', img: 'wipe.png', options: ['拭', '式', '試', '軾'], clue: '這個字的左邊是提手旁，右邊是「式」。', explain: '答案是「拭」；「式」的左邊沒有東西，「試」的左邊是言字旁，「軾」的左邊是車字旁。', parts: ['扌', '式'], story: '左邊是手，右邊的「式」念起來像這個字。用手輕輕抹掉，就是「拭」。', sentence: '看完感人的電影，媽媽輕輕拭淚。', build: { layout: 'lr', show: ['？', '式'], answer: '扌', options: ['扌', '言', '車', '口'], clue: '想一想：抹掉眼淚要用什麼？左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-山岳', cloze: true, clozeOptions: ['山岳', '沙灘', '草原', '湖泊'], word: '山岳', meaning: '很高、很大的群峰。', example: '臺灣有許多高高的＿＿。', img: 'mountain-range.png', options: ['山岳', '雄偉壯麗', '蒸籠', '莞爾'] },
      { id: 'v-雄偉壯麗', cloze: true, clozeOptions: ['雄偉壯麗', '又髒又亂', '小巧可愛', '平凡無奇'], word: '雄偉壯麗', meaning: '又高大又好看，很有氣勢。', example: '站在山頂往下看，景色＿＿＿＿。', img: 'majestic.png', options: ['雄偉壯麗', '峽谷', '饅頭', '黝黑'] },
      { id: 'v-峽谷', cloze: true, clozeOptions: ['峽谷', '平原', '沙灘', '操場'], word: '峽谷', meaning: '兩邊是高山、中間又深又窄的地方。', example: '河水在兩座高山中間沖出一條深深的＿＿。', img: 'gorge.png', options: ['峽谷', '峭壁', '蜿蜒', '砍伐'] },
      { id: 'v-峭壁', cloze: true, clozeOptions: ['峭壁', '草地', '沙灘', '操場'], word: '峭壁', meaning: '又高又直、像牆一樣的山崖。', example: '老鷹的巢築在高高的＿＿上。', img: 'cliff.png', options: ['峭壁', '獼猴', '協奏曲', '小心翼翼'] },
      { id: 'v-獼猴', cloze: true, clozeOptions: ['獼猴', '金魚', '烏龜', '白兔'], word: '獼猴', meaning: '臺灣山上常見、尾巴短短的野生動物。', example: '山上的＿＿搶走了遊客的香蕉。', img: 'macaque.png', options: ['獼猴', '渲染', '嘈雜', '黏稠'] },
      { id: 'v-渲染', cloze: true, clozeOptions: ['渲染', '剪開', '折起', '撕破'], word: '渲染', meaning: '把顏色慢慢塗開、暈開。', example: '老師教我們用水彩把天空的藍色＿＿開來。', img: 'color-spread.png', options: ['渲染', '調色盤', '饗宴', '漩渦'] },
      { id: 'v-調色盤', cloze: true, clozeOptions: ['調色盤', '鉛筆盒', '球拍子', '望遠鏡'], word: '調色盤', meaning: '畫畫時用來混合顏料的板子。', example: '畫畫時，我把顏料擠在＿＿＿上。', img: 'palette.png', options: ['調色盤', '蒸籠', '莞爾', '擦拭'] },
      { id: 'v-蒸籠', cloze: true, clozeOptions: ['蒸籠', '冰箱', '書櫃', '雨傘'], word: '蒸籠', meaning: '用竹子做的、放在鍋上加熱食物的器具。', example: '掀開＿＿，熱氣一下子冒了出來。', img: 'steamer.png', options: ['蒸籠', '饅頭', '黝黑', '山岳'] },
      { id: 'v-饅頭', cloze: true, clozeOptions: ['饅頭', '石頭', '枕頭', '鐘頭'], word: '饅頭', meaning: '用麵粉發酵後做成、白白軟軟的食物。', example: '早餐我吃了一個熱呼呼的＿＿。', img: 'bun.png', options: ['饅頭', '蜿蜒', '砍伐', '雄偉壯麗'] },
      { id: 'v-蜿蜒', cloze: true, clozeOptions: ['蜿蜒', '筆直', '靜止', '停下'], word: '蜿蜒', meaning: '彎彎曲曲的延伸。', example: '小河＿＿的流過村莊。', img: 'winding.png', options: ['蜿蜒', '協奏曲', '小心翼翼', '峽谷'] },
      { id: 'v-協奏曲', cloze: true, clozeOptions: ['協奏曲', '繞口令', '童話書', '電視劇'], word: '協奏曲', meaning: '好幾種樂器配合演出的音樂。', example: '音樂會上，鋼琴和樂團一起演奏了一首＿＿＿。', img: 'concerto.png', options: ['協奏曲', '嘈雜', '黏稠', '峭壁'] },
      { id: 'v-嘈雜', cloze: true, clozeOptions: ['嘈雜', '安靜', '寂靜', '無聲'], word: '嘈雜', meaning: '聲音又多又亂。', example: '菜市場裡人聲＿＿。', img: 'noisy.png', options: ['嘈雜', '饗宴', '漩渦', '獼猴'] },
      { id: 'v-饗宴', cloze: true, clozeOptions: ['饗宴', '噪音', '麻煩', '考試'], word: '饗宴', meaning: '豐盛的大餐，也比喻很棒的享受。', example: '這場音樂會是一場耳朵的＿＿。', img: 'feast.png', options: ['饗宴', '莞爾', '擦拭', '渲染'] },
      { id: 'v-莞爾', cloze: true, clozeOptions: ['莞爾', '嚎啕', '生氣', '發抖'], word: '莞爾', meaning: '微微的笑。', example: '看到小貓追自己的尾巴，大家不禁＿＿一笑。', img: 'smile.png', options: ['莞爾', '黝黑', '山岳', '調色盤'] },
      { id: 'v-黝黑', cloze: true, clozeOptions: ['黝黑', '雪白', '粉紅', '透明'], word: '黝黑', meaning: '顏色深深暗暗的。', example: '爺爺在田裡工作，皮膚晒得＿＿。', img: 'dark-bark.png', options: ['黝黑', '砍伐', '雄偉壯麗', '蒸籠'] },
      { id: 'v-砍伐', cloze: true, clozeOptions: ['砍伐', '種植', '澆灌', '照顧'], word: '砍伐', meaning: '用斧頭把樹木弄倒。', example: '為了保護森林，不可以隨便＿＿樹木。', img: 'chop-tree.png', options: ['砍伐', '小心翼翼', '峽谷', '饅頭'] },
      { id: 'v-小心翼翼', cloze: true, clozeOptions: ['小心翼翼', '粗心大意', '隨隨便便', '急急忙忙'], word: '小心翼翼', meaning: '非常謹慎、不敢大意。', example: '她＿＿＿＿的捧著一碗熱湯。', img: 'careful.png', options: ['小心翼翼', '黏稠', '峭壁', '蜿蜒'] },
      { id: 'v-黏稠', cloze: true, clozeOptions: ['黏稠', '稀薄', '清澈', '乾燥'], word: '黏稠', meaning: '濃濃的、會牽絲的樣子。', example: '蜂蜜很＿＿，倒得好慢。', img: 'sticky.png', options: ['黏稠', '漩渦', '獼猴', '協奏曲'] },
      { id: 'v-漩渦', cloze: true, clozeOptions: ['漩渦', '小島', '木橋', '沙灘'], word: '漩渦', meaning: '水流轉成圓圈的地方。', example: '河中間有一個＿＿，千萬不要靠近。', img: 'whirlpool.png', options: ['漩渦', '擦拭', '渲染', '嘈雜'] },
      { id: 'v-擦拭', cloze: true, clozeOptions: ['擦拭', '弄髒', '打翻', '踩踏'], word: '擦拭', meaning: '用布抹乾淨。', example: '媽媽用抹布＿＿桌子。', img: 'wipe.png', options: ['擦拭', '山岳', '調色盤', '饗宴'] }
    ],
    charwords: [
      { id: 'cw-岳', char: '岳', img: 'cw-visit-family.png', charMeaning: '高大的山。', word: '岳父', meaning: '太太的爸爸。', example: '爸爸過年時帶著禮物去拜訪＿＿。', options: ['岳父', '英雄', '蒸發', '步伐'] },
      { id: 'cw-雄', char: '雄', img: 'cw-hero.png', charMeaning: '強壯、勇敢。', word: '英雄', meaning: '很勇敢、做了了不起的事的人。', example: '他救了落水的小孩，大家都說他是＿＿。', options: ['英雄', '海峽', '小饅頭', '機翼'] },
      { id: 'cw-峽', char: '峽', img: 'cw-strait.png', charMeaning: '兩山中間窄窄的地方。', word: '海峽', meaning: '兩塊陸地中間、窄窄的一片水域。', example: '坐船可以橫渡臺灣＿＿。', options: ['海峽', '陡峭', '蜿蜒曲折', '稠密'] },
      { id: 'cw-峭', char: '峭', img: 'cw-steep-hill.png', charMeaning: '山又高又直。', word: '陡峭', meaning: '山坡又高又直，很難爬。', example: '這座山很＿＿，要小心爬。', options: ['陡峭', '臺灣獼猴', '視覺饗宴', '擦傷'] },
      { id: 'cw-獼', char: '獼', img: 'cw-monkey-family.png', charMeaning: '一種猴子。', word: '臺灣獼猴', meaning: '只生活在我們這座島上山林的一種野生動物，尾巴短短的。', example: '我們在山上看到一群＿＿＿＿。', options: ['臺灣獼猴', '蒸發', '黑黝黝', '拭淚'] },
      { id: 'cw-蒸', char: '蒸', img: 'cw-evaporate.png', charMeaning: '用熱氣讓東西變熟或變成氣。', word: '蒸發', meaning: '水被晒熱後，變成看不見的氣體飛走。', example: '太陽一出來，地上的水就＿＿了。', options: ['蒸發', '小饅頭', '步伐', '岳父'] },
      { id: 'cw-饅', char: '饅', img: 'cw-mini-buns.png', charMeaning: '一種麵食。', word: '小饅頭', meaning: '一顆一顆、放進嘴裡就化開的寶寶點心。', example: '弟弟一口氣吃了好多＿＿＿。', options: ['小饅頭', '蜿蜒曲折', '機翼', '英雄'] },
      { id: 'cw-蜿', char: '蜿', img: 'cw-winding-road.png', charMeaning: '彎彎曲曲。', word: '蜿蜒曲折', meaning: '彎來彎去、轉了很多次彎。', example: '這條山路＿＿＿＿，坐車會頭暈。', options: ['蜿蜒曲折', '視覺饗宴', '稠密', '海峽'] },
      { id: 'cw-饗', char: '饗', img: 'cw-museum.png', charMeaning: '請人吃喝，也指享受。', word: '視覺饗宴', meaning: '讓眼睛看得很過癮的精彩畫面。', example: '博物館的展覽真是一場＿＿＿＿。', options: ['視覺饗宴', '黑黝黝', '擦傷', '陡峭'] },
      { id: 'cw-黝', char: '黝', img: 'cw-dark-room.png', charMeaning: '黑色。', word: '黑黝黝', meaning: '暗得什麼都看不清楚。', example: '停電了，屋子裡＿＿＿的。', options: ['黑黝黝', '步伐', '拭淚', '臺灣獼猴'] },
      { id: 'cw-伐', char: '伐', img: 'cw-march.png', charMeaning: '砍；也指走路的腳步。', word: '步伐', meaning: '走路時腳跨出去的樣子。', example: '隊伍踏著整齊的＿＿走進操場。', options: ['步伐', '機翼', '岳父', '蒸發'] },
      { id: 'cw-翼', char: '翼', img: 'cw-plane-wing.png', charMeaning: '翅膀。', word: '機翼', meaning: '空中交通工具兩旁、像鳥翅膀的部分。', example: '從窗戶可以看到飛機的＿＿。', options: ['機翼', '稠密', '英雄', '小饅頭'] },
      { id: 'cw-稠', char: '稠', img: 'cw-crowded-city.png', charMeaning: '很多、很密。', word: '稠密', meaning: '又多又擠在一起。', example: '這一區房子很＿＿，一棟挨著一棟。', options: ['稠密', '擦傷', '海峽', '蜿蜒曲折'] },
      { id: 'cw-擦', char: '擦', img: 'cw-scraped-knee.png', charMeaning: '用東西來回抹。', word: '擦傷', meaning: '皮膚被磨破了一點。', example: '他跌倒時，手肘＿＿了。', options: ['擦傷', '拭淚', '陡峭', '視覺饗宴'] },
      { id: 'cw-拭', char: '拭', img: 'cw-wipe-tears.png', charMeaning: '抹掉、擦乾淨。', word: '拭淚', meaning: '哭的時候，把臉上的水滴輕輕抹掉。', example: '聽完感人的故事，奶奶默默＿＿。', options: ['拭淚', '岳父', '臺灣獼猴', '黑黝黝'] }
    ],
    idioms: [
      { id: 'i-一決雌雄', situationImg: 'id-final-match.png',
        anim: {
          fix: { a: { cup: ['🏆', 25, 26, 11] }, s: { 3: [['in', 'cup'], ['jump', 'a'], ['mood', 'b', 'sad']] } },
          bg: 'school', a: { a: ['🧒', 25, 62, 13], b: ['👦', 75, 62, 13], ball: ['🏀', 50, 50, 10], cup: ['🏆', 50, 25, 12] },
          s: [['兩支籃球隊都很強，一路打進決賽。', [['in', 'a'], ['in', 'b']]],
            ['今天他們要在球場上分出高下。', [['pop', 'ball'], ['shake', 'ball']]],
            ['最後一球投進，冠軍出爐了！', [['pop', 'cup'], ['jump', 'a']]]] },
        idiom: '一決雌雄', char: '雄', meaning: '比賽時一定要分出誰輸誰贏。', example: '兩隊在決賽場上一決雌雄，觀眾看得好緊張。', situation: '兩支籃球隊都很強，今天要在決賽分出高下。',
        fill: { options: ['兩位棋手明天要＿＿＿＿，看誰是冠軍。', '我和弟弟一起＿＿＿＿，合力把房間整理好。'], clue: '提示：哪一句是要分出輸贏？', explain: '第一句用得對：兩位棋手要比出輸贏。第二句是合作整理房間，不是比賽。' } },
      { id: 'i-比翼雙飛', situationImg: 'id-two-birds.png',
        anim: {
          fix: { s: { 2: [['mv', 'a', [62, 28, 1200]], ['mv', 'b', [82, 28, 1200]]] } },
          bg: 'sky', a: { a: ['🕊️', 30, 45, 12], b: ['🕊️', 50, 45, 12], heart: ['💗', 40, 25, 10] },
          s: [['兩隻小鳥並排張開翅膀。', [['in', 'a'], ['in', 'b']]],
            ['牠們一起往遠方飛去。', [['mv', 'a'], ['mv', 'b']]],
            ['不管風多大，都不分開。', [['pop', 'heart'], ['wig', 'heart']]]] },
        idiom: '比翼雙飛', char: '翼', meaning: '兩隻鳥並排一起飛，比喻夫妻感情好、一起努力。', example: '爺爺奶奶結婚五十年，一直比翼雙飛。', situation: '一對新人結婚了，大家祝他們永遠相親相愛、一起往前。',
        fill: { options: ['祝福新郎新娘＿＿＿＿，永遠幸福。', '小明一個人＿＿＿＿，去公園玩。'], clue: '提示：哪一句是在說兩個人感情很好？', explain: '第一句用得對：祝福新人感情好。第二句只有一個人，說不通。' } },
      { id: 'i-摩拳擦掌', situationImg: 'id-ready-race.png',
        anim: { bg: 'park', a: { a: ['🧒', 30, 62, 13], b: ['👧', 60, 62, 13], flag: ['🚩', 80, 40, 10] },
          s: [['運動會快開始了。', [['in', 'a'], ['in', 'b'], ['pop', 'flag']]],
            ['選手們搓搓手、動動腳。', [['wig', 'a'], ['wig', 'b']]],
            ['大家都等不及要上場了！', [['jump', 'a'], ['jump', 'b']]]] },
        idiom: '摩拳擦掌', char: '擦', meaning: '準備好要大顯身手、很想動手的樣子。', example: '運動會快開始了，選手們個個摩拳擦掌。', situation: '比賽快開始了，選手們動動手腳，等不及要上場。',
        fill: { options: ['聽到要比賽拔河，大家都＿＿＿＿。', '他累得＿＿＿＿，躺在床上睡著了。'], clue: '提示：哪一句是很想動手做？', explain: '第一句用得對：大家很想比賽。第二句是累得睡著，不是很想動手。' } },
      { id: 'i-擦肩而過', situationImg: 'id-miss-friend.png',
        anim: { bg: 'park', a: { a: ['👧', 15, 62, 13], b: ['👩', 85, 62, 13], q: ['❓', 50, 30, 10] },
          s: [['小美走在熱鬧的路上。', [['in', 'a'], ['in', 'b']]],
            ['老同學從她身邊走過。', [['mv', 'a'], ['mv', 'b']]],
            ['兩個人都沒有認出對方。', [['pop', 'q'], ['shake', 'q']]]] },
        idiom: '擦肩而過', char: '擦', meaning: '靠得很近，卻錯過了。', example: '我和好朋友在人群中擦肩而過，都沒看到對方。', situation: '小美和多年不見的同學在路上走過彼此身邊，卻都沒認出來。',
        fill: { options: ['他差一點就拿到冠軍，卻和獎盃＿＿＿＿。', '我們每天手牽手＿＿＿＿一起上學。'], clue: '提示：哪一句是說差一點、錯過了？', explain: '第一句用得對：差一點拿到，卻錯過了。第二句是一起上學，沒有錯過。' } },
      { id: 'i-地狹人稠', situationImg: 'id-crowded-island.png',
        anim: {
          fix: { a: { d: ['👨', 36, 80, 10], p2: ['👩', 46, 82, 10], p3: ['🧒', 56, 82, 9], p4: ['👵', 66, 80, 10] }, s: { 3: [['in', 'd'], ['in', 'p2'], ['in', 'p3'], ['in', 'p4'], ['shake', 'd'], ['shake', 'p4']] } },
          bg: 'sea', a: { a: ['🏝️', 50, 60, 16], b: ['🏢', 40, 45, 10], c: ['🏢', 60, 45, 10], d: ['👨‍👩‍👧', 50, 30, 10] },
          s: [['海上有一座小小的島。', [['in', 'a']]],
            ['島上蓋滿了高高的大樓。', [['pop', 'b'], ['pop', 'c']]],
            ['好多人擠在一起生活。', [['pop', 'd'], ['shake', 'd']]]] },
        idiom: '地狹人稠', char: '稠', meaning: '土地小，住的人卻很多。', example: '這座城市地狹人稠，房子蓋得又高又密。', situation: '小島上的土地不大，卻住了好多人，房子擠在一起。',
        fill: { options: ['那座城市＿＿＿＿，大家都住在高樓裡。', '這片大草原＿＿＿＿，一眼望去看不到人。'], clue: '提示：哪一句是說地方小、人很多？', explain: '第一句用得對：地方小、人很多，只好住高樓。第二句看不到人，正好相反。' } },
      { id: 'i-口誅筆伐', situationImg: 'id-criticize.png',
        anim: {
          fix: { a: { p1: ['👨', 26, 60, 14], p2: ['👧', 78, 62, 13], a: ['🗑️', 50, 80, 12], b: ['✍️', 64, 50, 11] }, at: { b: [64, 48], a: [50, 80] }, s: { 1: [['in', 'a'], ['mood', 'p1', 'think']], 2: [['in', 'p2'], ['pop', 'b'], ['wig', 'b']], 3: [['bob', 'p1'], ['mood', 'p1', 'angry']] }, bg: 'park' },
          bg: 'desk', a: { a: ['🗑️', 50, 60, 12], b: ['✍️', 25, 40, 11], c: ['🗣️', 75, 40, 11] },
          s: [['有人把垃圾亂丟在河邊。', [['in', 'a']]],
            ['有人寫文章批評這件事。', [['pop', 'b'], ['wig', 'b']]],
            ['也有人大聲說出自己的不滿。', [['pop', 'c'], ['shake', 'c']]]] },
        idiom: '口誅筆伐', char: '伐', meaning: '用說話和寫文章來批評別人的錯。', example: '那家工廠偷偷排放汙水，受到大家口誅筆伐。', situation: '有人亂丟垃圾的影片傳出去，大家紛紛上網留言批評。',
        fill: { options: ['他做了壞事，被報紙＿＿＿＿。', '大家＿＿＿＿的稱讚他是好學生。'], clue: '提示：哪一句是在批評做錯事的人？', explain: '第一句用得對：做壞事被批評。第二句是稱讚，正好相反。' } }
    ],
    fix: [
      { id: 'fx-岳', char: '岳', wrong: '丘', sentence: '爸爸帶著禮物去看岳父。', options: ['岳', '丘', '兵'], clue: '這裡是說太太的爸爸，想一想，哪一個字的下面是山？', explain: '要改成「岳」。太太的爸爸是「岳父」；「丘」是山丘的丘。' },
      { id: 'fx-雄', char: '雄', wrong: '熊', sentence: '他勇敢救人，是大家的英雄。', options: ['雄', '熊', '難'], clue: '這裡是說了不起的人，想一想，哪一個字的左邊是「厷」？', explain: '要改成「雄」。了不起的人是「英雄」；「熊」是黑熊的熊。' },
      { id: 'fx-峽', char: '峽', wrong: '狹', sentence: '我們坐船經過美麗的峽谷。', options: ['峽', '狹', '俠'], clue: '這裡是說兩山中間的地方，想一想，哪一個字的左邊是山字旁？', explain: '要改成「峽」。兩山中間的深谷是「峽谷」；「狹」是狹窄的狹。' },
      { id: 'fx-峭', char: '峭', wrong: '俏', sentence: '懸崖很陡峭，不要靠近。', options: ['峭', '俏', '悄'], clue: '這裡是說山又高又直，想一想，哪一個字的左邊是山字旁？', explain: '要改成「峭」。山又高又直是「陡峭」；「俏」是俏皮的俏。' },
      { id: 'fx-獼', char: '獼', wrong: '彌', sentence: '樹上有一群獼猴在吃果子。', options: ['獼', '彌', '瀰'], clue: '這裡是說一種猴子，想一想，哪一個字的左邊是犬字旁？', explain: '要改成「獼」。一種猴子是「獼猴」；「彌」是彌補的彌。' },
      { id: 'fx-蒸', char: '蒸', wrong: '爭', sentence: '媽媽用電鍋蒸包子。', options: ['蒸', '爭', '睜'], clue: '這裡是說用熱氣把食物弄熟，想一想，哪一個字的上面是草字頭？', explain: '要改成「蒸」。用熱氣弄熟食物是「蒸」；「爭」是爭吵的爭。' },
      { id: 'fx-饅', char: '饅', wrong: '慢', sentence: '早餐我吃了一顆饅頭。', options: ['饅', '慢', '漫'], clue: '這裡是說一種麵食，想一想，哪一個字的左邊是食字旁？', explain: '要改成「饅」。白白軟軟的麵食是「饅頭」；「慢」是快慢的慢。' },
      { id: 'fx-蜿', char: '蜿', wrong: '婉', sentence: '小溪蜿蜒的流過山谷。', options: ['蜿', '婉', '碗'], clue: '這裡是說彎彎曲曲，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蜿」。彎彎曲曲是「蜿蜒」；「婉」是委婉的婉。' },
      { id: 'fx-饗', char: '饗', wrong: '響', sentence: '這場表演是一場音樂饗宴。', options: ['饗', '響', '鄉'], clue: '這裡是說很棒的享受，想一想，哪一個字的下面是「食」？', explain: '要改成「饗」。很棒的享受是「饗宴」；「響」是響亮的響。' },
      { id: 'fx-黝', char: '黝', wrong: '幼', sentence: '哥哥的皮膚晒得很黝黑。', options: ['黝', '幼', '默'], clue: '這裡是說很黑的顏色，想一想，哪一個字的左邊是「黑」，右邊是「幼」？', explain: '要改成「黝」。很黑是「黝黑」；「幼」是幼兒園的幼。' },
      { id: 'fx-伐', char: '伐', wrong: '代', sentence: '工人正在砍伐枯死的老樹。', options: ['伐', '代', '戒'], clue: '這裡是說把樹砍倒，想一想，哪一個字的右邊是「戈」？', explain: '要改成「伐」。把樹砍倒是「砍伐」；「代」是代替的代。' },
      { id: 'fx-翼', char: '翼', wrong: '異', sentence: '鳥兒張開雙翼飛上天空。', options: ['翼', '異', '冀'], clue: '這裡是說翅膀，想一想，哪一個字的上面是「羽」？', explain: '要改成「翼」。翅膀是「翼」；「異」是奇異的異。' },
      { id: 'fx-稠', char: '稠', wrong: '綢', sentence: '這碗粥煮得好濃稠。', options: ['稠', '綢', '調'], clue: '這裡是說很濃，想一想，哪一個字的左邊是禾字旁？', explain: '要改成「稠」。很濃是「濃稠」；「綢」是絲綢的綢。' },
      { id: 'fx-擦', char: '擦', wrong: '察', sentence: '放學前，我們把黑板擦乾淨。', options: ['擦', '察', '蔡'], clue: '這裡是說用手來回抹，想一想，哪一個字的左邊是提手旁？', explain: '要改成「擦」。把黑板抹乾淨是「擦」；「察」是警察的察。' },
      { id: 'fx-拭', char: '拭', wrong: '試', sentence: '她拿手帕擦拭眼鏡。', options: ['拭', '試', '式'], clue: '這裡是說抹乾淨，想一想，哪一個字的左邊是提手旁？', explain: '要改成「拭」。抹乾淨是「擦拭」；「試」是考試的試。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿谷」是兩山中間又深又窄的地方。', sentence: '河水在＿谷裡流著。', frame: '＿谷', options: ['峽', '狹'], answer: '峽', clue: '提示：這個字的左邊是山字旁。', explain: '答案是「峽」；「狹」是狹窄的狹，左邊是犬字旁。' },
      { id: 's2', meaning: '「＿窄」是空間很小、不寬。', sentence: '這條巷子很＿窄。', frame: '＿窄', options: ['狹', '峽'], answer: '狹', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「狹」；「峽」是峽谷的峽，左邊是山字旁。' },
      { id: 's3', meaning: '「＿頭」是白白軟軟的麵食。', sentence: '奶奶蒸了一籠＿頭。', frame: '＿頭', options: ['饅', '慢'], answer: '饅', clue: '提示：這個字的左邊是食字旁。', explain: '答案是「饅」；「慢」是快慢的慢，左邊是豎心旁。' },
      { id: 's4', meaning: '「＿跑」是用不快的速度跑。', sentence: '運動前先＿跑兩圈。', frame: '＿跑', options: ['慢', '饅'], answer: '慢', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「慢」；「饅」是饅頭的饅，左邊是食字旁。' },
      { id: 's5', meaning: '「＿宴」是豐盛的大餐。', sentence: '這頓晚餐真是一場＿宴。', frame: '＿宴', options: ['饗', '響'], answer: '饗', clue: '提示：這個字的下面是「食」。', explain: '答案是「饗」；「響」是響亮的響，下面是「音」。' },
      { id: 's6', meaning: '「＿亮」是聲音很大、很清楚。', sentence: '他的歌聲很＿亮。', frame: '＿亮', options: ['響', '饗'], answer: '響', clue: '提示：這個字的下面是「音」。', explain: '答案是「響」；「饗」是饗宴的饗，下面是「食」。' },
      { id: 's7', meaning: '「黏＿」是濃濃的、會牽絲。', sentence: '蜂蜜又黏又＿。', frame: '黏＿', options: ['稠', '綢'], answer: '稠', clue: '提示：這個字的左邊是禾字旁。', explain: '答案是「稠」；「綢」是絲綢的綢，左邊是糸字旁。' },
      { id: 's8', meaning: '「絲＿」是用蠶絲織成的布。', sentence: '這條絲＿圍巾摸起來好滑。', frame: '絲＿', options: ['綢', '稠'], answer: '綢', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「綢」；「稠」是黏稠的稠，左邊是禾字旁。' },
      { id: 's9', meaning: '「＿汗」是把汗水抹掉。', sentence: '跑完步，我拿毛巾＿汗。', frame: '＿汗', options: ['擦', '察'], answer: '擦', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「擦」；「察」是警察的察，左邊沒有提手旁。' },
      { id: 's10', meaning: '「警＿」是維持社會安全的人。', sentence: '警＿叔叔在路口指揮交通。', frame: '警＿', options: ['察', '擦'], answer: '察', clue: '提示：這個字的左邊沒有提手旁。', explain: '答案是「察」；「擦」是擦汗的擦，左邊是提手旁。' },
      { id: 's11', meaning: '「擦＿」是用布抹乾淨。', sentence: '我用軟布擦＿鋼琴。', frame: '擦＿', options: ['拭', '試'], answer: '拭', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「拭」；「試」是考試的試，左邊是言字旁。' },
      { id: 's12', meaning: '「考＿」是用題目檢查學會了沒有。', sentence: '明天要考＿，我要好好複習。', frame: '考＿', options: ['試', '拭'], answer: '試', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「試」；「拭」是擦拭的拭，左邊是提手旁。' }
    ],
    listen: [
      { id: 'l1', text: '兩邊是高山、中間又深又窄的地方。', answer: 0, options: [{ text: '峽谷', img: 'gorge.png' }, { text: '饅頭', img: 'bun.png' }, { text: '漩渦', img: 'whirlpool.png' }, { text: '饗宴', img: 'feast.png' }] },
      { id: 'l2', text: '臺灣山上常見、尾巴短短的野生動物。', answer: 0, options: [{ text: '獼猴', img: 'macaque.png' }, { text: '蒸籠', img: 'steamer.png' }, { text: '峭壁', img: 'cliff.png' }, { text: '擦拭', img: 'wipe.png' }] },
      { id: 'l3', text: '用竹子做的、放在鍋上加熱食物的器具。', answer: 0, options: [{ text: '蒸籠', img: 'steamer.png' }, { text: '調色盤', img: 'palette.png' }, { text: '協奏曲', img: 'concerto.png' }, { text: '獼猴', img: 'macaque.png' }] },
      { id: 'l4', text: '彎彎曲曲的延伸。', answer: 0, options: [{ text: '蜿蜒', img: 'winding.png' }, { text: '黝黑', img: 'dark-bark.png' }, { text: '嘈雜', img: 'noisy.png' }, { text: '莞爾', img: 'smile.png' }] },
      { id: 'l5', text: '聲音又多又亂。', answer: 0, options: [{ text: '嘈雜', img: 'noisy.png' }, { text: '黏稠', img: 'sticky.png' }, { text: '渲染', img: 'color-spread.png' }, { text: '山岳', img: 'mountain-range.png' }] },
      { id: 'l6', text: '顏色深深暗暗的。', answer: 0, options: [{ text: '黝黑', img: 'dark-bark.png' }, { text: '砍伐', img: 'chop-tree.png' }, { text: '峽谷', img: 'gorge.png' }, { text: '蜿蜒', img: 'winding.png' }] },
      { id: 'l7', text: '濃濃的、會牽絲的樣子。', answer: 0, options: [{ text: '黏稠', img: 'sticky.png' }, { text: '莞爾', img: 'smile.png' }, { text: '饅頭', img: 'bun.png' }, { text: '峭壁', img: 'cliff.png' }] },
      { id: 'l8', text: '水流轉成圓圈的地方。', answer: 0, options: [{ text: '漩渦', img: 'whirlpool.png' }, { text: '嘈雜', img: 'noisy.png' }, { text: '小心翼翼', img: 'careful.png' }, { text: '蒸籠', img: 'steamer.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＢＢ（課文的「熱騰騰」） */
      intro: { example: '熱騰騰的饅頭', img: 'ph-hot-buns.png',
        parts: [{ text: '熱騰騰', role: '樣子' }, { text: '的饅頭', role: '東西' }],
        explain: '用「ＡＢＢ」的詞說出東西的樣子，後兩個字重複，念起來有節奏，畫面也更清楚。' },
      pick: [
        { id: 'ph1', img: 'ph-hot-buns.png', before: '蒸籠一打開，裡面是', join: '', noun: '的包子', ask: '包子是什麼樣子', look: '再看看圖片，包子剛蒸好，還在冒白煙。', options: ['熱騰騰', '冷冰冰', '亮晶晶', '軟綿綿'], clue: '提示：剛蒸好，還在冒煙。', explain: '答案是「熱騰騰」，是「熱騰騰的包子」。' },
        { id: 'ph2', img: 'ph-cold-hands.png', before: '冬天忘了戴手套，我的手', join: '', noun: '的', ask: '手是什麼樣子', look: '再看看圖片，小孩對著手哈氣，手凍得紅紅的。', options: ['冷冰冰', '熱騰騰', '香噴噴', '黑黝黝'], clue: '提示：手凍得好冷。', explain: '答案是「冷冰冰」，是「我的手冷冰冰的」。' },
        { id: 'ph3', img: 'ph-shiny-stars.png', before: '夜空中有許多', join: '', noun: '的星星', ask: '星星是什麼樣子', look: '再看看圖片，滿天的星星一閃一閃。', options: ['亮晶晶', '黑黝黝', '冷冰冰', '香噴噴'], clue: '提示：星星在發光。', explain: '答案是「亮晶晶」，是「亮晶晶的星星」。' },
        { id: 'ph4', img: 'ph-soft-pillow.png', before: '我抱著', join: '', noun: '的枕頭', ask: '枕頭是什麼樣子', look: '再看看圖片，枕頭一壓就陷下去。', options: ['軟綿綿', '亮晶晶', '熱騰騰', '黑黝黝'], clue: '提示：摸起來很軟。', explain: '答案是「軟綿綿」，是「軟綿綿的枕頭」。' },
        { id: 'ph5', img: 'ph-fried-chicken.png', before: '夜市飄來', join: '', noun: '的雞排味', ask: '雞排味是什麼樣子', look: '再看看圖片，大家聞到味道，口水都快流下來了。', options: ['香噴噴', '冷冰冰', '軟綿綿', '亮晶晶'], clue: '提示：聞起來很香。', explain: '答案是「香噴噴」，是「香噴噴的雞排味」。' },
        { id: 'ph6', img: 'ph-dark-cave.png', before: '晚上的山洞', join: '', noun: '的，好可怕', ask: '山洞是什麼樣子', look: '再看看圖片，山洞裡一點光也沒有。', options: ['黑黝黝', '香噴噴', '軟綿綿', '熱騰騰'], clue: '提示：裡面很黑。', explain: '答案是「黑黝黝」，是「山洞黑黝黝的」。' }
      ],
      say: [],
      /* 第二個短語：疊字＋動作（課文的「潺潺流過」） */
      phrase2: {
        intro: { example: '潺潺流過', img: 'pq-stream.png',
          parts: [{ text: '潺潺', role: '聲音或樣子' }, { text: '流過', role: '動作' }],
          explain: '先用疊字說出聲音或樣子，再接上動作，讓畫面更生動。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-stream.png', before: '清涼的溪水', join: '', noun: '山谷', ask: '溪水怎麼流', look: '再看看圖片，溪水小小聲的流過石頭。', options: ['潺潺流過', '嘩嘩落下', '輕輕吹過', '慢慢爬過'], clue: '提示：溪水流動的聲音。', explain: '答案是「潺潺流過」，完整的句子是「清涼的溪水潺潺流過山谷」。' },
          { id: 'p2-pq2', img: 'pq-big-rain.png', before: '大雨', join: '', noun: '，打在屋頂上', ask: '大雨怎麼下', look: '再看看圖片，雨下得好大，屋頂都是水。', options: ['嘩嘩落下', '潺潺流過', '慢慢爬過', '噹噹響起'], clue: '提示：大雨的聲音。', explain: '答案是「嘩嘩落下」，完整的句子是「大雨嘩嘩落下，打在屋頂上」。' },
          { id: 'p2-pq3', img: 'pq-breeze.png', before: '微風', join: '', noun: '我的臉頰', ask: '微風怎麼吹', look: '再看看圖片，小女孩的頭髮被風吹起一點點。', options: ['輕輕吹過', '嘩嘩落下', '噹噹響起', '潺潺流過'], clue: '提示：風很小、很溫柔。', explain: '答案是「輕輕吹過」，完整的句子是「微風輕輕吹過我的臉頰」。' },
          { id: 'p2-pq4', img: 'pq-snail.png', before: '蝸牛', join: '', noun: '葉子', ask: '蝸牛怎麼爬', look: '再看看圖片，蝸牛在葉子上一點一點的前進。', options: ['慢慢爬過', '輕輕吹過', '潺潺流過', '嘩嘩落下'], clue: '提示：蝸牛走得很慢。', explain: '答案是「慢慢爬過」，完整的句子是「蝸牛慢慢爬過葉子」。' },
          { id: 'p2-pq5', img: 'pq-bell.png', before: '下課鐘', join: '', noun: '了', ask: '鐘聲怎麼樣', look: '再看看圖片，學校的鐘在響，同學跑出教室。', options: ['噹噹響起', '慢慢爬過', '輕輕吹過', '嘩嘩落下'], clue: '提示：鐘的聲音。', explain: '答案是「噹噹響起」，完整的句子是「下課鐘噹噹響起了」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-stream.png', parts: ['潺潺', '流過'] },
          { id: 'pq2', img: 'pq-big-rain.png', parts: ['嘩嘩', '落下'] },
          { id: 'pq3', img: 'pq-breeze.png', parts: ['輕輕', '吹過'] },
          { id: 'pq4', img: 'pq-snail.png', parts: ['慢慢', '爬過'] },
          { id: 'pq5', img: 'pq-bell.png', parts: ['噹噹', '響起'] }
        ]
      },
      words: [
        { word: '小心翼翼', meaning: '非常謹慎、不敢大意。', img: 'careful.png' },
        { word: '嘈雜', meaning: '聲音又多又亂。', img: 'noisy.png' }
      ],
      choose: [
        { id: 'pw1', word: '小心翼翼', options: ['我小心翼翼的端著裝滿水的杯子。', '他小心翼翼的把書包丟到地上。'], clue: '提示：想一想，「小心翼翼」是不是很謹慎、怕出錯？', explain: '第一句用得對：怕水灑出來，所以很小心。把書包丟到地上一點也不小心。' },
        { id: 'pw2', word: '嘈雜', options: ['下課時，走廊上人聲嘈雜。', '半夜的圖書館很嘈雜，一點聲音也沒有。'], clue: '提示：想一想，「嘈雜」是不是聲音又多又亂？', explain: '第一句用得對：下課時很吵。沒有聲音就不是嘈雜。' }
      ],
      make: [
        { id: 'pm1', word: '小心翼翼', clue: '提示：想想看，什麼時候你會非常小心？', model: '我小心翼翼的抱著剛出生的小貓。' },
        { id: 'pm2', word: '嘈雜', clue: '提示：想想看，哪裡的聲音又多又亂？', model: '夜市裡人聲嘈雜，好熱鬧。' }
      ]
    },
    pattern: [
      { key: 'suizhe', id: 'sz', title: '隨著……，……', img: 'suizhe.png',
        meaning: '「隨著」後面先說一件正在改變的事，後面再說跟著改變的另一件事。',
        examples: ['隨著山越爬越高，路邊的植物也跟著不一樣了。'],
        match: [
          { id: 'pt-sz-m1', img: 'pt-grow-up.png', front: '隨著年紀越來越大，', options: ['弟弟越來越懂事了。', '弟弟就是一種年紀。', '弟弟隨著變很大。'], clue: '提示：年紀變大，什麼也跟著改變？', explain: '答案是「弟弟越來越懂事了」：說出跟著改變的事。' },
          { id: 'pt-sz-m2', img: 'pt-sunset.png', front: '隨著太陽慢慢下山，', options: ['天色越來越暗。', '太陽是圓的。', '隨著很下山。'], clue: '提示：太陽下山，什麼跟著改變？', explain: '答案是「天色越來越暗」：說出跟著改變的事。' },
          { id: 'pt-sz-m3', img: 'pt-winter-coat.png', front: '隨著冬天的到來，', options: ['大家都穿上了厚外套。', '冬天就是一個冷的季節。', '大家隨著就很像冬天了。'], clue: '提示：冬天來了，大家有什麼改變？', explain: '答案是「大家都穿上了厚外套」：說出跟著改變的事。' }
        ],
        conj: [
          { id: 'pt-sz-c1', full: '隨著天氣變熱，冰店的生意越來越好。', img: 'pt-ice-shop.png', sentence: '＿＿天氣變熱，冰店的生意越來越好。', options: ['隨著……，……', '一面……一面……', '雖然……但是……'], clue: '提示：天氣改變，生意也跟著改變。數數看有幾個空格。', explain: '答案是「隨著……，……」：天氣變熱，生意跟著變好。' },
          { id: 'pt-sz-c2', full: '隨著練習次數增加，他的琴越彈越好。', img: 'pt-piano-practice.png', sentence: '＿＿練習次數增加，他的琴越彈越好。', options: ['隨著……，……', '一面……一面……', '雖然……但是……'], clue: '提示：練習變多，琴藝也跟著改變。數數看有幾個空格。', explain: '答案是「隨著……，……」：練習增加，琴越彈越好。' },
          { id: 'pt-sz-c3', full: '隨著音樂響起，同學們開始跳起舞來。', img: 'pt-music-dance.png', sentence: '＿＿音樂響起，同學們開始跳起舞來。', options: ['隨著……，……', '一面……一面……', '雖然……但是……'], clue: '提示：音樂一響，大家跟著動起來。數數看有幾個空格。', explain: '答案是「隨著……，……」：音樂響起，大家跟著跳舞。' }
        ],
        half: [
          { id: 'pt-sz-h1', front: '隨著夜晚來臨，', clue: '提示：夜晚來了，什麼跟著改變？', model: '街上的路燈一盞盞亮了起來。' },
          { id: 'pt-sz-h2', front: '隨著春天到來，', clue: '提示：春天來了，什麼跟著改變？', model: '花園裡的花都開了。' }
        ],
        whole: [
          { id: 'pt-sz-w1', clue: '提示：先用「隨著」說一件改變的事，再說跟著改變的事。', model: '隨著年級升高，功課也越來越多。' }
        ] },
      { key: 'yimian', id: 'ym', title: '一面……一面……', img: 'yimian.png',
        meaning: '用兩個「一面」，說出同一個時間裡一起做的兩個動作。',
        examples: ['小雨燕一面唧唧叫，一面跟著水聲飛舞。'],
        match: [
          { id: 'pt-ym-m1', img: 'pt-sing-dance.png', front: '妹妹一面唱歌，', options: ['一面跳舞。', '一面是妹妹。', '一面很唱歌。'], clue: '提示：妹妹唱歌時，同時還在做什麼？', explain: '答案是「一面跳舞」：說出同時做的另一個動作。' },
          { id: 'pt-ym-m2', img: 'pt-breakfast-paper.png', front: '爸爸一面吃早餐，', options: ['一面看報紙。', '一面是早餐。', '一面很爸爸。'], clue: '提示：爸爸吃早餐時，同時還在做什麼？', explain: '答案是「一面看報紙」：說出同時做的另一個動作。' },
          { id: 'pt-ym-m3', img: 'pt-walk-chat.png', front: '我們一面走路，', options: ['一面聊天。', '一面是路。', '一面很走路。'], clue: '提示：走路時，同時還在做什麼？', explain: '答案是「一面聊天」：說出同時做的另一個動作。' }
        ],
        conj: [
          { id: 'pt-ym-c1', full: '奶奶一面織毛衣，一面聽廣播。', img: 'pt-knit-radio.png', sentence: '奶奶＿＿織毛衣，＿＿聽廣播。', options: ['一面……一面……', '隨著……，……', '雖然……但是……'], clue: '提示：奶奶同時做兩件事。數數看有幾個空格。', explain: '答案是「一面……一面……」：織毛衣和聽廣播同時做。' },
          { id: 'pt-ym-c2', full: '哥哥一面騎腳踏車，一面吹口哨。', img: 'pt-bike-whistle.png', sentence: '哥哥＿＿騎腳踏車，＿＿吹口哨。', options: ['一面……一面……', '隨著……，……', '雖然……但是……'], clue: '提示：哥哥同時做兩件事。數數看有幾個空格。', explain: '答案是「一面……一面……」：騎車和吹口哨同時做。' },
          { id: 'pt-ym-c3', full: '老師一面寫黑板，一面解說題目。', img: 'pt-teacher-board.png', sentence: '老師＿＿寫黑板，＿＿解說題目。', options: ['一面……一面……', '隨著……，……', '雖然……但是……'], clue: '提示：老師同時做兩件事。數數看有幾個空格。', explain: '答案是「一面……一面……」：寫黑板和解說同時做。' }
        ],
        half: [
          { id: 'pt-ym-h1', front: '小狗一面搖尾巴，', clue: '提示：小狗同時還在做什麼？記得要說「一面」。', model: '一面跑向主人。' },
          { id: 'pt-ym-h2', front: '媽媽一面炒菜，', clue: '提示：媽媽同時還在做什麼？記得要說「一面」。', model: '一面哼著歌。' }
        ],
        whole: [
          { id: 'pt-ym-w1', clue: '提示：用兩個「一面」，說出同時做的兩個動作。', model: '弟弟一面洗澡，一面唱兒歌。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把動物、東西或看不見的事物寫得像人一樣，會說話、會做人才會做的事。', example: '課文說楓樹會換上紅色的名片，樹蛙穿著禮服演奏，把植物和動物寫得像人一樣。',
          show: { sentence: '太陽公公笑咪咪的向我們揮手。', mark: ['笑咪咪的向我們揮手'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '樹葉在風中跳起舞來。', answer: true, mark: ['跳起舞來'], clue: '提示：樹葉會不會像人一樣跳舞？', explain: '是擬人：樹葉不會跳舞，這句把樹葉寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '樹葉被風吹落了。', answer: false, clue: '提示：這句話裡的樹葉，有沒有做人才會做的事？', explain: '不是擬人：樹葉本來就會被風吹落。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['青蛙在池塘邊開音樂會。', '池塘邊有青蛙。'], mark: ['開音樂會'], clue: '提示：哪一句的青蛙像人一樣開音樂會？', explain: '「青蛙在池塘邊開音樂會」是擬人。' },
            { id: 'rh-pe-p2', options: ['山頭戴上了白色的帽子。', '山上下雪了。'], mark: ['戴上了白色的帽子'], clue: '提示：哪一句的山像人一樣戴帽子？', explain: '「山頭戴上了白色的帽子」是擬人。' },
            { id: 'rh-pe-p3', options: ['花朵張開笑臉歡迎春天。', '花開了。', '春天到了。'], mark: ['張開笑臉歡迎'], clue: '提示：哪一句的花像人一樣會笑、會歡迎？', explain: '「花朵張開笑臉歡迎春天」是擬人。' },
            { id: 'rh-pe-p4', options: ['小雨滴在窗戶上溜滑梯。', '外面在下雨。', '窗戶是玻璃做的。'], mark: ['溜滑梯'], clue: '提示：哪一句的雨滴像人一樣會溜滑梯？', explain: '「小雨滴在窗戶上溜滑梯」是擬人。' },
            { id: 'rh-pe-p5', options: ['月亮悄悄的躲進雲裡睡覺。', '今晚有月亮。', '雲很多。', '月亮是圓的。'], mark: ['躲進雲裡睡覺'], clue: '提示：哪一句的月亮像人一樣會睡覺？', explain: '「月亮悄悄的躲進雲裡睡覺」是擬人。' },
            { id: 'rh-pe-p6', options: ['老樹伸出手臂，替我們遮太陽。', '公園有一棵老樹。', '老樹很高。', '今天很熱。'], mark: ['伸出手臂', '替我們遮太陽'], clue: '提示：哪一句的老樹像人一樣會伸手幫忙？', explain: '「老樹伸出手臂，替我們遮太陽」是擬人。' }
          ] },
        { key: 'senses', name: '摹寫', meaning: '把看到、聽到、聞到、嘗到或摸到的感覺仔細寫出來。', example: '課文用眼睛看山頭的紅、黃、綠，用耳朵聽溪水和樹蛙，用手摸光滑的樹幹，寫出各種感覺。',
          show: { sentence: '溪水嘩啦嘩啦的流，摸起來冰冰涼涼的。', mark: ['嘩啦嘩啦', '冰冰涼涼'] },
          yesno: [
            { id: 'rh-se-y1', sentence: '烤地瓜香噴噴的，讓人口水直流。', answer: true, mark: ['香噴噴的'], clue: '提示：這句話有沒有寫出聞到的味道？', explain: '是摹寫：寫出聞到的香味。' },
            { id: 'rh-se-y2', sentence: '我買了一個烤地瓜。', answer: false, clue: '提示：這句話有沒有寫出看到、聽到、聞到或嘗到的感覺？', explain: '不是摹寫：只說買了什麼，沒有寫出感覺。' }
          ],
          pick: [
            { id: 'rh-se-p1', options: ['樹蛙在夜裡呱呱的叫。', '晚上有樹蛙。'], mark: ['呱呱'], clue: '提示：哪一句寫出聽到的聲音？', explain: '「樹蛙在夜裡呱呱的叫」是摹寫：寫出聽到的聲音。' },
            { id: 'rh-se-p2', options: ['山上的楓葉紅通通的。', '山上有楓樹。'], mark: ['紅通通的'], clue: '提示：哪一句寫出看到的顏色？', explain: '「楓葉紅通通的」是摹寫：寫出看到的顏色。' },
            { id: 'rh-se-p3', options: ['薄荷葉聞起來涼涼的，好清爽。', '我種了薄荷。', '薄荷是一種植物。'], mark: ['涼涼的'], clue: '提示：哪一句寫出聞到的感覺？', explain: '「薄荷葉聞起來涼涼的」是摹寫：寫出聞到的感覺。' },
            { id: 'rh-se-p4', options: ['樹幹摸起來粗粗的，有一條條溝紋。', '這是一棵大樹。', '樹在公園裡。'], mark: ['粗粗的'], clue: '提示：哪一句寫出摸到的感覺？', explain: '「樹幹摸起來粗粗的」是摹寫：寫出摸到的感覺。' },
            { id: 'rh-se-p5', options: ['剛出爐的饅頭軟綿綿、熱呼呼。', '我買了饅頭。', '饅頭放在桌上。', '早餐吃饅頭。'], mark: ['軟綿綿', '熱呼呼'], clue: '提示：哪一句寫出摸到的感覺？', explain: '「軟綿綿、熱呼呼」是摹寫：寫出摸到的感覺。' },
            { id: 'rh-se-p6', options: ['糖葫蘆酸酸甜甜，咬起來脆脆的。', '我買了糖葫蘆。', '夜市有賣糖葫蘆。', '糖葫蘆一串五顆。'], mark: ['酸酸甜甜', '脆脆的'], clue: '提示：哪一句寫出嘗到的味道？', explain: '「酸酸甜甜，咬起來脆脆的」是摹寫：寫出嘗到的味道。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '小鳥在枝頭唱著早安歌。', answer: '擬人', mark: ['唱著早安歌'], clue: '提示：小鳥會不會像人一樣說早安？', explain: '答案是「擬人」：把小鳥寫得像人一樣。' },
        { id: 'rh2', sentence: '風兒輕輕推開了窗戶。', answer: '擬人', mark: ['推開了窗戶'], clue: '提示：風會不會像人一樣用手推窗戶？', explain: '答案是「擬人」：把風寫得像人一樣。' },
        { id: 'rh3', sentence: '炸雞排金黃酥脆，香味飄滿整條街。', answer: '摹寫', mark: ['金黃酥脆', '香味'], clue: '提示：這句話有沒有寫出看到和聞到的感覺？', explain: '答案是「摹寫」：寫出看到的顏色和聞到的香味。' },
        { id: 'rh4', sentence: '冰塊摸起來冷冰冰的。', answer: '摹寫', mark: ['冷冰冰的'], clue: '提示：這句話有沒有寫出摸到的感覺？', explain: '答案是「摹寫」：寫出摸到的感覺。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X11 = d; }
})(this);

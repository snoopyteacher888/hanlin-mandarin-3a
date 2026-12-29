/* 六下（康軒）第 5 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者和爸爸、媽媽等蚵民', '李白和友人', '炎帝', '佛萊堡居民'], paras: [1, 4], why: '課文寫作者的母親剖蚵、父親寄蚵苗，還有其他蚵民。' },
      { id: 'wh-shi', key: '事', options: ['剖蚵、寄蚵苗、照顧蚵田', '種稻米', '開工廠', '蓋房子'], paras: [3, 5], why: '母親在蚵寮剖蚵，父親到海上寄蚵苗、巡視蚵田。' },
      { id: 'wh-time', key: '時', options: ['深夜到清晨，一年四季', '只有過年', '中午吃飯時', '下課時間'], paras: [1, 3], why: '母親深夜出門剖蚵，一直忙到清晨。' },
      { id: 'wh-di', key: '地', options: ['彰化王功的海邊', '德國佛萊堡', '高山上的古城', '城市百貨公司'], paras: [2, 7], why: '課文寫的是王功海邊的蚵鄉。' },
      { id: 'wh-wu', key: '物', options: ['蚵刀、蚵串、排筏、蚵棚', '太陽能板、自行車', '毛筆、紙', '冰箱、乒乓球'], paras: [3, 4], why: '剖蚵用蚵刀，寄蚵苗要搭排筏、綁蚵串。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['母親剖了一整夜蚵，換來了什麼？', '作者自己剖過以後，知道這工作難不難？'], why: '作者親身試過剖蚵很難，看到母親累了一整夜才換來溼軟的鈔票，明白母親是這麼辛苦養大自己的。' },
      qj: { think: ['講解到聲音沙啞，累不累？', '累了臉上卻很光榮，表示心裡怎麼想？'], why: '雖然很累，大家還是很光榮，因為他們以自己的家鄉蚵鄉為榮。' }
    },
    talkChoices: {
      k1: { good: ['媽媽每天下班還幫我做便當，我想說：「媽媽，謝謝你！」', '奶奶生病時還幫我縫衣服，我想抱抱她說謝謝。'], bad: ['我媽媽每天都很辛苦，要上班，回家還要做飯。', '我幫爸爸洗過車子，他笑著摸摸我的頭說好棒。'], why: '題目要說家人做的事、你想說的話。「回家還要做飯」沒有說想說什麼；「幫爸爸洗過車子」是你幫家人。' },
      k2: { good: ['我家附近有一座老車站，很多人來拍照，我覺得很驕傲。', '我們鎮上的西瓜又大又甜，大家吃了都很喜歡。'], bad: ['我住的地方有很多房子，街上每天都有車子開來開去。', '我很想搬到海邊去住，因為可以天天玩水撿貝殼。'], why: '題目要說住的地方哪裡特別。「很多房子」很平常；「想搬到海邊」不是現在住的地方。' }
    },
    hanzi: [
      { id: 'h-蚵', combo: { layout: 'lr', parts: [['虫', 'm', '小動物'], ['可', 's', '']] }, char: '蚵', zhuyin: 'ㄜˊ', radical: '虫', strokes: 11, words: ['蚵寮', '蚵仔煎'], say: '蚵，蚵仔煎的蚵', cloze: '＿仔煎', img: 'oyster-shed.png', options: ['蚵', '河', '柯', '哥'], clue: '這個字的左邊是虫字旁，右邊是「可」。', explain: '答案是「蚵」；「河」的左邊是三點水，「柯」的左邊是木字旁，「哥」是兩個「可」疊起來。', parts: ['虫', '可'], story: '左邊是虫，右邊的「可」念起來有點像這個字。住在殼裡的小海鮮牡蠣，臺灣話叫「蚵」。', sentence: '夜市的蚵仔煎好香。', build: { layout: 'lr', show: ['？', '可'], answer: '虫', options: ['虫', '氵', '木', '口'], clue: '想一想：住在殼裡的小動物，左邊放什麼部首？' } },
      { id: 'h-嬸', combo: { layout: 'lr', parts: [['女', 'm', '女生'], ['審', 's', '']] }, char: '嬸', zhuyin: 'ㄕㄣˇ', radical: '女', strokes: 18, words: ['七嬸', '嬸嬸'], say: '嬸，嬸嬸的嬸', cloze: '＿嬸', img: 'auntie.png', options: ['嬸', '審', '瀋', '婦'], clue: '這個字的左邊是女字旁，右邊是「審」。', explain: '答案是「嬸」；「審」的左邊沒有女字旁，「瀋」的左邊是三點水，「婦」的右邊是「帚」。', parts: ['女', '審'], story: '左邊是女，右邊的「審」念起來像這個字。叔叔的太太，就是「嬸嬸」。', sentence: '隔壁的大嬸送我們一籃青菜。', build: { layout: 'lr', show: ['？', '審'], answer: '女', options: ['女', '氵', '亻', '口'], clue: '想一想：叔叔的太太是一位怎樣的長輩？左邊放什麼部首？' } },
      { id: 'h-攏', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['龍', 's', '']] }, char: '攏', zhuyin: 'ㄌㄨㄥˇ', radical: '手', strokes: 22, words: ['靠攏', '合攏'], say: '攏，合攏的攏', cloze: '合＿', img: 'gather.png', options: ['攏', '龍', '籠', '壟'], clue: '這個字的左邊是提手旁，右邊是「龍」。', explain: '答案是「攏」；「龍」的左邊沒有東西，「籠」的上面是竹字頭，「壟」的下面是土。', parts: ['扌', '龍'], story: '左邊是手，右邊的「龍」念起來像這個字。用手把東西聚在一起，就是「合攏」。', sentence: '她把雙手合攏，捧起一把水。', build: { layout: 'lr', show: ['？', '龍'], answer: '扌', options: ['扌', '竹', '土', '木'], clue: '想一想：把東西聚起來要用什麼？左邊放這個部首。' } },
      { id: 'h-柄', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['丙', 's', '']] }, char: '柄', zhuyin: 'ㄅㄧㄥˇ', radical: '木', strokes: 9, words: ['木頭柄', '把柄'], say: '柄，把柄的柄', cloze: '把＿', img: 'handle.png', options: ['柄', '丙', '炳', '病'], clue: '這個字的左邊是木字旁，右邊是「丙」。', explain: '答案是「柄」；「丙」的左邊沒有東西，「炳」的左邊是火字旁，「病」的外面是病字旁。', parts: ['木', '丙'], story: '左邊是木，右邊的「丙」念起來像這個字。工具上用木頭做的握把，就是「柄」。', sentence: '這把傘的柄是彎的。', build: { layout: 'lr', show: ['？', '丙'], answer: '木', options: ['木', '火', '疒', '亻'], clue: '想一想：古時候握把常用什麼做？左邊放這個部首。' } },
      { id: 'h-笨', combo: { layout: 'tb', parts: [['⺮', 'm', '竹子'], ['本', 's', '']] }, char: '笨', zhuyin: 'ㄅㄣˋ', radical: '竹', strokes: 11, words: ['笨拙', '笨重'], say: '笨，笨重的笨', cloze: '＿重', img: 'clumsy.png', options: ['笨', '本', '奔', '苯'], clue: '這個字的上面是竹字頭，下面是「本」。', explain: '答案是「笨」；「本」的上面沒有竹字頭，「奔」的上面是「大」，「苯」的上面是草字頭。', parts: ['⺮', '本'], story: '上面是竹，下面的「本」念起來像這個字。動作不靈活、又大又重，就是「笨重」。', sentence: '這個大衣櫃好笨重，要四個人才搬得動。', build: { layout: 'tb', show: ['？', '本'], answer: '⺮', options: ['⺮', '艹', '大', '雨'], clue: '想一想：上面放的是哪一種植物的部首？' } },
      { id: 'h-拙', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['出', 's', '']] }, char: '拙', zhuyin: 'ㄓㄨㄛˊ', radical: '手', strokes: 8, words: ['笨拙', '拙劣'], say: '拙，笨拙的拙', cloze: '＿劣', img: 'clumsy.png', options: ['拙', '出', '屈', '茁'], clue: '這個字的左邊是提手旁，右邊是「出」。', explain: '答案是「拙」；「出」的左邊沒有東西，「屈」的外面是「尸」，「茁」的上面是草字頭。', parts: ['扌', '出'], story: '左邊是手，右邊的「出」念起來有點像這個字。手不靈巧、做得不好，就是「拙」。', sentence: '他用拙劣的藉口騙人，大家都不相信。', build: { layout: 'lr', show: ['？', '出'], answer: '扌', options: ['扌', '尸', '艹', '口'], clue: '想一想：做事不靈巧的是哪個身體部位？左邊放這個部首。' } },
      { id: 'h-疲', combo: { type: '形聲字', pict: '外面是病字旁，和身體不舒服有關；裡面的「皮」念起來像這個字。身體累得沒力氣，就是這個字。' }, char: '疲', zhuyin: 'ㄆㄧˊ', radical: '疒', strokes: 10, words: ['疲憊', '疲倦'], say: '疲，疲倦的疲', cloze: '＿倦', img: 'tired.png', options: ['疲', '皮', '披', '被'], clue: '這個字的外面是病字旁，裡面是「皮」。', explain: '答案是「疲」；「皮」的外面沒有病字旁，「披」的左邊是提手旁，「被」的左邊是衣字旁。', parts: ['疒', '皮'], story: '病字旁和身體不舒服有關，「皮」念起來像這個字。身體很累、沒有力氣，就是「疲倦」。', sentence: '爬完山，大家都覺得很疲倦。' },
      { id: 'h-憊', combo: { layout: 'tb', parts: [['備', 's', ''], ['心', 'm', '心']] }, char: '憊', zhuyin: 'ㄅㄟˋ', radical: '心', strokes: 16, words: ['疲憊', '困憊'], say: '憊，困憊的憊', cloze: '困＿', img: 'tired.png', options: ['憊', '備', '背', '倍'], clue: '這個字的上面是「備」，下面是心。', explain: '答案是「憊」；「備」的下面沒有心，「背」的下面是肉，「倍」的右邊是「咅」。', parts: ['備', '心'], story: '上面的「備」念起來像這個字，下面是心。心和身體都累壞了，就是「疲憊」。', sentence: '連續工作好幾天，他累得十分困憊。', build: { layout: 'tb', show: ['備', '？'], answer: '心', options: ['心', '月', '力', '灬'], clue: '想一想：累的感覺在哪裡？下面放這個部首。' } },
      { id: 'h-鈔', combo: { layout: 'lr', parts: [['金', 'm', '金屬、錢'], ['少', 's', '']] }, char: '鈔', zhuyin: 'ㄔㄠ', radical: '金', strokes: 12, words: ['鈔票', '紙鈔'], say: '鈔，紙鈔的鈔', cloze: '紙＿', img: 'banknote.png', options: ['鈔', '抄', '炒', '吵'], clue: '這個字的左邊是金字旁，右邊是「少」。', explain: '答案是「鈔」；「抄」的左邊是提手旁，「炒」的左邊是火字旁，「吵」的左邊是口字旁。', parts: ['金', '少'], story: '左邊是金，和錢有關；右邊的「少」念起來有點像這個字。紙做的錢，就是「鈔票」。', sentence: '爸爸從皮夾拿出一張紙鈔。', build: { layout: 'lr', show: ['？', '少'], answer: '金', options: ['金', '扌', '火', '口'], clue: '想一想：和錢有關，左邊放什麼部首？' } },
      { id: 'h-剖', combo: { layout: 'lr', parts: [['咅', 's', ''], ['刂', 'm', '刀']] }, char: '剖', zhuyin: 'ㄆㄡˇ', radical: '刀', strokes: 10, words: ['剖蚵', '解剖'], say: '剖，解剖的剖', cloze: '解＿', img: 'shuck.png', options: ['剖', '部', '陪', '培'], clue: '這個字的左邊是「咅」，右邊是立刀旁。', explain: '答案是「剖」；「部」的右邊是耳朵旁，「陪」的左邊是耳朵旁，「培」的左邊是土字旁。', parts: ['咅', '刂'], story: '右邊是刀，左邊的「咅」念起來有點像這個字。用刀把東西從中間切開，就是「剖」。', sentence: '科學家解剖青蛙，研究牠的身體。', build: { layout: 'lr', show: ['咅', '？'], answer: '刂', options: ['刂', '阝', '土', '口'], clue: '想一想：切開東西要用什麼？右邊放這個部首。' } },
      { id: 'h-棚', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['朋', 's', '']] }, char: '棚', zhuyin: 'ㄆㄥˊ', radical: '木', strokes: 12, words: ['蚵棚', '瓜棚'], say: '棚，瓜棚的棚', cloze: '瓜＿', img: 'oyster-rack.png', options: ['棚', '朋', '崩', '鵬'], clue: '這個字的左邊是木字旁，右邊是「朋」。', explain: '答案是「棚」；「朋」的左邊沒有東西，「崩」的上面是山，「鵬」的右邊是鳥。', parts: ['木', '朋'], story: '左邊是木，右邊的「朋」念起來像這個字。用木頭、竹子搭起來的架子，就是「棚」。', sentence: '絲瓜爬滿了院子裡的瓜棚。', build: { layout: 'lr', show: ['？', '朋'], answer: '木', options: ['木', '山', '鳥', '亻'], clue: '想一想：搭架子常用什麼材料？左邊放這個部首。' } },
      { id: 'h-裹', combo: { type: '形聲字', pict: '「衣」字被拆開，中間夾著「果」。用衣服把東西包在裡面，就是這個字。' }, char: '裹', zhuyin: 'ㄍㄨㄛˇ', radical: '衣', strokes: 14, words: ['包裹', '裹粽子'], say: '裹，裹粽子的裹', cloze: '＿粽子', img: 'wrap.png', options: ['裹', '果', '課', '棵'], clue: '這個字是「衣」拆開，中間夾著「果」。', explain: '答案是「裹」；「果」外面沒有衣，「課」的左邊是言字旁，「棵」的左邊是木字旁。', parts: ['衣', '果'], story: '衣服把「果」包在中間，「果」念起來像這個字。把東西包起來，就是「裹」。', sentence: '端午節，奶奶教我裹粽子。' },
      { id: 'h-樁', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['舂', 's', '']] }, char: '樁', zhuyin: 'ㄓㄨㄤ', radical: '木', strokes: 15, words: ['樁柱', '木樁'], say: '樁，木樁的樁', cloze: '木＿', img: 'stake.png', options: ['樁', '椿', '春', '莊'], clue: '這個字的左邊是木字旁，右邊是「舂」。', explain: '答案是「樁」；「椿」的右邊是「春」，「春」的左邊沒有木，「莊」的上面是草字頭。', parts: ['木', '舂'], story: '左邊是木，右邊的「舂」念起來有點像這個字。打進土裡的木頭柱子，就是「木樁」。', sentence: '爺爺把小船綁在岸邊的木樁上。', build: { layout: 'lr', show: ['？', '舂'], answer: '木', options: ['木', '艹', '日', '土'], clue: '想一想：打進土裡的柱子是什麼做的？左邊放這個部首。' } },
      { id: 'h-巡', combo: { type: '形聲字', pict: '外面是走路的辵字旁，裡面的「巛」念起來像這個字。來來回回走著檢查，就是這個字。' }, char: '巡', zhuyin: 'ㄒㄩㄣˊ', radical: '巛', strokes: 7, words: ['巡視', '巡邏'], say: '巡，巡邏的巡', cloze: '＿邏', img: 'patrol.png', options: ['巡', '川', '訓', '迅'], clue: '這個字的外面是辵字旁，裡面是「巛」。', explain: '答案是「巡」；「川」的外面沒有辵字旁，「訓」的左邊是言字旁，「迅」的裡面是「卂」。', parts: ['辶', '巛'], story: '辵字旁和走路有關，「巛」念起來像這個字。到處走走看看、檢查，就是「巡」。', sentence: '晚上警察會在社區巡邏。' },
      { id: 'h-豎', combo: { layout: 'tb', parts: [['臤', 's', ''], ['豆', 'm', '高腳的器物']] }, char: '豎', zhuyin: 'ㄕㄨˋ', radical: '豆', strokes: 15, words: ['豎立', '豎起'], say: '豎，豎起的豎', cloze: '＿起', img: 'stand-flag.png', options: ['豎', '堅', '豐', '監'], clue: '這個字的上面是「臤」，下面是「豆」。', explain: '答案是「豎」；「堅」的下面是土，「豐」的上面是「丰」，「監」的下面是「皿」。', parts: ['臤', '豆'], story: '下面的「豆」像一個高腳的器物，直直的站著。東西直直的立起來，就是「豎立」。', sentence: '小兔子聽到聲音，馬上豎起耳朵。', build: { layout: 'tb', show: ['臤', '？'], answer: '豆', options: ['豆', '土', '皿', '心'], clue: '想一想：像高腳器物直直站著，下面放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-自幼', cloze: true, clozeOptions: ['自幼', '老年', '最近', '明天'], word: '自幼', meaning: '從小時候開始。', example: '他＿＿就喜歡畫畫。', img: 'since-young.png', options: ['自幼', '巡視', '包裹', '沸騰'] },
      { id: 'v-七嬸', cloze: true, clozeOptions: ['七嬸', '老師', '醫生', '店員'], word: '七嬸', meaning: '叔叔的太太，是鄰近的長輩阿姨。', example: '母親先去巷口等＿＿一起出門。', img: 'auntie.png', options: ['七嬸', '蚵棚', '宛如', '鈔票'] },
      { id: 'v-靠攏', cloze: true, clozeOptions: ['靠攏', '散開', '逃走', '離開'], word: '靠攏', meaning: '慢慢往同一個地方集合。', example: '老師一吹哨，同學們就往中間＿＿。', img: 'gather.png', options: ['靠攏', '甦醒', '笨拙', '傳承'] },
      { id: 'v-蚵寮', cloze: true, clozeOptions: ['蚵寮', '書房', '教室', '廚房'], word: '蚵寮', meaning: '海邊剖牡蠣的小屋。', example: '海邊的＿＿裡，大家忙著剖蚵。', img: 'oyster-shed.png', options: ['蚵寮', '樁柱', '疲憊', '自幼'] },
      { id: 'v-漫漫', cloze: true, clozeOptions: ['漫漫', '短短', '小小', '快快'], word: '漫漫', meaning: '長長的、看不到盡頭。', example: '在＿＿長夜裡，只有月亮陪著他。', img: 'long-years.png', options: ['漫漫', '剖蚵', '豎立', '七嬸'] },
      { id: 'v-木頭柄', cloze: true, clozeOptions: ['木頭柄', '鐵釘', '玻璃', '塑膠袋'], word: '木頭柄', meaning: '用樹做成、讓手握的地方。', example: '這把鏟子有一個＿＿＿。', img: 'handle.png', options: ['木頭柄', '沸騰', '靠攏', '不聽使喚'] },
      { id: 'v-笨拙', cloze: true, clozeOptions: ['笨拙', '靈巧', '熟練', '敏捷'], word: '笨拙', meaning: '動作不靈活。', example: '小企鵝＿＿的在冰上走路。', img: 'clumsy.png', options: ['笨拙', '宛如', '蚵寮', '巡視'] },
      { id: 'v-不聽使喚', cloze: true, clozeOptions: ['不聽使喚', '乖乖聽話', '十分聽話', '一聲令下'], word: '不聽使喚', meaning: '怎麼控制都沒用。', example: '天氣太冷，手指凍得＿＿＿＿。', img: 'disobey.png', options: ['不聽使喚', '傳承', '鈔票', '漫漫'] },
      { id: 'v-疲憊', cloze: true, clozeOptions: ['疲憊', '有精神', '輕鬆', '開心'], word: '疲憊', meaning: '非常累。', example: '工作了一整天，爸爸看起來很＿＿。', img: 'tired.png', options: ['疲憊', '蚵棚', '自幼', '甦醒'] },
      { id: 'v-鈔票', cloze: true, clozeOptions: ['鈔票', '樹葉', '石頭', '貝殼'], word: '鈔票', meaning: '紙做的錢。', example: '媽媽把＿＿放進錢包。', img: 'banknote.png', options: ['鈔票', '包裹', '笨拙', '豎立'] },
      { id: 'v-剖蚵', cloze: true, clozeOptions: ['剖蚵', '種田', '寫字', '唱歌'], word: '剖蚵', meaning: '用刀打開殼，取出牡蠣肉。', example: '阿嬤一手拿殼，一手熟練的＿＿。', img: 'shuck.png', options: ['剖蚵', '漫漫', '樁柱', '宛如'] },
      { id: 'v-蚵棚', cloze: true, clozeOptions: ['蚵棚', '瓜田', '果園', '菜園'], word: '蚵棚', meaning: '海上養牡蠣的架子。', example: '退潮時，海上露出一排排＿＿。', img: 'oyster-rack.png', options: ['蚵棚', '疲憊', '七嬸', '傳承'] },
      { id: 'v-包裹', cloze: true, clozeOptions: ['包裹', '打開', '脫下', '解開'], word: '包裹', meaning: '用布或衣服把全身緊緊圍住。', example: '冬天，媽媽把小嬰兒＿＿在毯子裡。', img: 'wrap.png', options: ['包裹', '靠攏', '不聽使喚', '鈔票'] },
      { id: 'v-樁柱', cloze: true, clozeOptions: ['樁柱', '窗戶', '屋頂', '地毯'], word: '樁柱', meaning: '插在泥灘上、用來綁東西的長木頭。', example: '蚵串一條條綁在＿＿上。', img: 'stake.png', options: ['樁柱', '剖蚵', '自幼', '沸騰'] },
      { id: 'v-巡視', cloze: true, clozeOptions: ['巡視', '睡覺', '躲藏', '休息'], word: '巡視', meaning: '到處走走看看、檢查。', example: '校長每天早上都會＿＿校園。', img: 'patrol.png', options: ['巡視', '蚵寮', '笨拙', '甦醒'] },
      { id: 'v-傳承', cloze: true, clozeOptions: ['傳承', '丟掉', '忘記', '毀壞'], word: '傳承', meaning: '一代教給下一代。', example: '做糕點的手藝在這家人中＿＿了三代。', img: 'pass-down.png', options: ['傳承', '漫漫', '包裹', '木頭柄'] },
      { id: 'v-甦醒', cloze: true, clozeOptions: ['甦醒', '睡著', '昏倒', '躺下'], word: '甦醒', meaning: '睡著後再張開眼睛，恢復精神。', example: '春天來了，大地慢慢＿＿。', img: 'wake.png', options: ['甦醒', '鈔票', '靠攏', '蚵棚'] },
      { id: 'v-豎立', cloze: true, clozeOptions: ['豎立', '倒下', '躺平', '翻倒'], word: '豎立', meaning: '直直的站著。', example: '廣場中間＿＿著一座銅像。', img: 'stand-flag.png', options: ['豎立', '疲憊', '剖蚵', '七嬸'] },
      { id: 'v-沸騰', cloze: true, clozeOptions: ['沸騰', '冷清', '安靜', '寂寞'], word: '沸騰', meaning: '像水煮開一樣，非常熱鬧。', example: '球隊得分了，全場＿＿起來。', img: 'boiling.png', options: ['沸騰', '樁柱', '巡視', '自幼'] },
      { id: 'v-宛如', cloze: true, clozeOptions: ['宛如', '不像', '並非', '不是'], word: '宛如', meaning: '好像。', example: '湖面＿＿一面大鏡子。', img: 'as-if.png', options: ['宛如', '傳承', '笨拙', '包裹'] }
    ],
    charwords: [
      { id: 'cw-蚵', char: '蚵', img: 'cw-oyster-omelet.png', charMeaning: '牡蠣。', word: '蚵仔煎', meaning: '用牡蠣、蛋和粉漿煎成的小吃。', example: '夜市的＿＿＿好香。', options: ['蚵仔煎', '合攏', '笨重', '疲倦'] },
      { id: 'cw-嬸', char: '嬸', img: 'cw-auntie-veg.png', charMeaning: '叔叔的太太。', word: '嬸嬸', meaning: '叔叔的太太。', example: '過年時，＿＿包了紅包給我。', options: ['嬸嬸', '把柄', '紙鈔', '瓜棚'] },
      { id: 'cw-攏', char: '攏', img: 'cw-scoop-water.png', charMeaning: '聚在一起。', word: '合攏', meaning: '把分開的東西合在一起。', example: '她把雙手＿＿，捧起一把水。', options: ['合攏', '解剖', '木樁', '巡邏'] },
      { id: 'cw-柄', char: '柄', img: 'cw-umbrella.png', charMeaning: '器物的握把。', word: '把柄', meaning: '器物上讓手握的地方。', example: '鍋子的＿＿很燙，要小心。', options: ['把柄', '嬸嬸', '豎起', '疲倦'] },
      { id: 'cw-笨', char: '笨', img: 'cw-heavy-closet.png', charMeaning: '不靈巧。', word: '笨重', meaning: '又大又重，不好搬動。', example: '這個大衣櫃好＿＿，要四個人才搬得動。', options: ['笨重', '拙劣', '困憊', '合攏'] },
      { id: 'cw-拙', char: '拙', img: 'cw-bad-excuse.png', charMeaning: '不好、不靈巧。', word: '拙劣', meaning: '很差、很不高明。', example: '他用＿＿的藉口騙人，大家都不相信。', options: ['拙劣', '笨重', '瓜棚', '蚵仔煎'] },
      { id: 'cw-疲', char: '疲', img: 'cw-hike-rest.png', charMeaning: '累。', word: '疲倦', meaning: '身體很累，沒有精神。', example: '爬完山，大家都覺得很＿＿。', options: ['疲倦', '紙鈔', '巡邏', '嬸嬸'] },
      { id: 'cw-憊', char: '憊', img: 'cw-office-tired.png', charMeaning: '非常累。', word: '困憊', meaning: '累得一點力氣也沒有。', example: '連續工作好幾天，他累得十分＿＿。', options: ['困憊', '把柄', '解剖', '豎起'] },
      { id: 'cw-鈔', char: '鈔', img: 'cw-wallet.png', charMeaning: '紙做的錢。', word: '紙鈔', meaning: '用紙做的錢。', example: '爸爸從皮夾拿出一張＿＿。', options: ['紙鈔', '裹粽子', '笨重', '合攏'] },
      { id: 'cw-剖', char: '剖', img: 'cw-frog-study.png', charMeaning: '切開。', word: '解剖', meaning: '切開身體，研究裡面的構造。', example: '科學家＿＿青蛙，研究牠的身體。', options: ['解剖', '疲倦', '木樁', '拙劣'] },
      { id: 'cw-棚', char: '棚', img: 'cw-gourd-trellis.png', charMeaning: '搭起來的架子。', word: '瓜棚', meaning: '讓瓜藤爬的架子。', example: '絲瓜爬滿了院子裡的＿＿。', options: ['瓜棚', '困憊', '嬸嬸', '巡邏'] },
      { id: 'cw-裹', char: '裹', img: 'cw-rice-dumpling.png', charMeaning: '包起來。', word: '裹粽子', meaning: '用葉子把糯米包成粽子。', example: '端午節，奶奶教我＿＿＿。', options: ['裹粽子', '蚵仔煎', '豎起', '紙鈔'] },
      { id: 'cw-樁', char: '樁', img: 'cw-boat-post.png', charMeaning: '打進地裡的柱子。', word: '木樁', meaning: '打進土裡的木頭柱子。', example: '爺爺把小船綁在岸邊的＿＿上。', options: ['木樁', '合攏', '把柄', '解剖'] },
      { id: 'cw-巡', char: '巡', img: 'cw-police-night.png', charMeaning: '來回檢查。', word: '巡邏', meaning: '來回走動，檢查安全。', example: '晚上警察會在社區＿＿。', options: ['巡邏', '瓜棚', '拙劣', '困憊'] },
      { id: 'cw-豎', char: '豎', img: 'cw-bunny-ears.png', charMeaning: '直立。', word: '豎起', meaning: '直直的立起來。', example: '小兔子聽到聲音，馬上＿＿耳朵。', options: ['豎起', '木樁', '疲倦', '裹粽子'] }
    ],
    idioms: [
      { id: 'i-勤能補拙', situationImg: 'id-practice-hard.png',
        anim: {
          fix: { a: { medal: ['🏅', 35, 26, 10] }, s: { 3: [['in', 'medal'], ['jump', 'kid']] } },
          bg: 'school', a: { kid: ['🧒', 35, 60, 14], book: ['📖', 60, 62, 10], medal: ['🏅', 55, 35, 11] },
          s: [['弟弟寫字寫得很慢、很醜。', [['in', 'kid'], ['shake', 'kid']]],
            ['他每天都拿出本子認真練習。', [['pop', 'book'], ['wig', 'kid']]],
            ['一學期後，他得到寫字比賽的獎牌。', [['pop', 'medal'], ['jump', 'kid']]]] },
        idiom: '勤能補拙', char: '拙', meaning: '只要努力認真，就能彌補不夠聰明、不夠靈巧的地方。', example: '我數學不好，但我相信勤能補拙，每天多練習。', situation: '弟弟字寫得不好，每天認真練習，一學期後得到寫字比賽的獎牌。',
        fill: { options: ['他跑得不快，但每天練跑，相信＿＿＿＿。', '他一遇到困難就放棄，從來不相信＿＿＿＿。'], clue: '提示：哪一句是說努力可以彌補不足？', explain: '第一句用得對：每天練跑來彌補不足。第二句一遇到困難就放棄，正好相反。' } },
      { id: 'i-精疲力盡', situationImg: 'id-exhausted.png',
        anim: {
          fix: { s: { 2: [['wig', 'kid'], ['mood', 'kid', 'tired']], 3: [['mv', 'kid', [75, 58, 1200]], ['mood', 'kid', 'tired']] } },
          bg: 'park', a: { kid: ['🧒', 30, 60, 14], sweat: ['💦', 42, 45, 9], bench: ['🪑', 75, 64, 12] },
          s: [['哥哥跑了一整個下午。', [['in', 'kid'], ['mv', 'kid', 60, 60]]],
            ['他滿身大汗，一點力氣也沒有了。', [['pop', 'sweat'], ['wig', 'kid']]],
            ['他一屁股坐在椅子上，不想動了。', [['mv', 'kid', 75, 58]]]] },
        idiom: '精疲力盡', char: '疲', meaning: '精神很疲倦，力氣也用完了。', example: '搬了一整天家，大家都精疲力盡。', situation: '哥哥跑了一整個下午，滿身大汗，一點力氣也沒有了。',
        fill: { options: ['爬完三座山，我們都＿＿＿＿了。', '他睡了一整晚，起床精神好得很，一點也不＿＿＿＿。'], clue: '提示：哪一句是說累到沒力氣？', explain: '第一句用得對：爬完山累壞了。第二句精神很好，正好相反。' } },
      { id: 'i-樂此不疲', situationImg: 'id-love-puzzle.png',
        anim: { bg: 'room', a: { girl: ['👧', 35, 60, 14], puz: ['🧩', 60, 62, 11], heart: ['💖', 45, 38, 10] },
          s: [['妹妹最喜歡拼拼圖。', [['in', 'girl'], ['pop', 'puz']]],
            ['她拼了一片又一片，拼了一整天。', [['spin', 'puz']]],
            ['一點也不覺得累，還笑得好開心。', [['pop', 'heart'], ['jump', 'girl']]]] },
        idiom: '樂此不疲', char: '疲', meaning: '很喜歡做一件事，做再久也不覺得累。', example: '爺爺每天種花種菜，樂此不疲。', situation: '妹妹拼拼圖拼了一整天，一點也不覺得累，還笑得好開心。',
        fill: { options: ['哥哥每天練吉他，＿＿＿＿。', '他寫功課寫一下就喊累，一點也不＿＿＿＿。'], clue: '提示：哪一句是說很喜歡、做再久也不累？', explain: '第一句用得對：哥哥天天練也不累。第二句一下就喊累，正好相反。' } },
      { id: 'i-笨鳥先飛', situationImg: 'id-early-start.png',
        anim: { bg: 'sky', a: { bird: ['🐦', 20, 60, 12], b2: ['🕊️', 20, 75, 12], sun: ['🌅', 80, 25, 12] },
          s: [['一隻小鳥知道自己飛得慢。', [['in', 'bird']]],
            ['天還沒亮，牠就先出發了。', [['pop', 'sun'], ['mv', 'bird', 60, 40]]],
            ['等別的鳥出發時，牠已經飛得好遠。', [['in', 'b2'], ['mv', 'bird', 85, 30]]]] },
        idiom: '笨鳥先飛', char: '笨', meaning: '能力比較差的人，要比別人更早開始努力。', example: '我知道自己背書比較慢，所以笨鳥先飛，提早準備考試。', situation: '一隻小鳥知道自己飛得慢，天還沒亮就先出發，最後飛得好遠。',
        fill: { options: ['我游泳游得慢，所以＿＿＿＿，每天提早到泳池練習。', '他總是最後一刻才開始準備，從來不懂＿＿＿＿。'], clue: '提示：哪一句是說提早開始努力？', explain: '第一句用得對：提早去練習。第二句最後一刻才準備，正好相反。' } },
      { id: 'i-橫七豎八', situationImg: 'id-messy-room.png',
        anim: {
          fix: { a: { m: ['👩', 91, 56, 14] }, s: { 3: [['in', 'm'], ['shake', 'm']] } },
          bg: 'room', a: { kid: ['🧒', 30, 60, 13], toy: ['🧸', 55, 70, 10], shoe: ['👟', 75, 65, 10], book: ['📚', 65, 50, 10] },
          s: [['弟弟玩完玩具都沒有收。', [['in', 'kid']]],
            ['玩具、鞋子、書丟得到處都是。', [['pop', 'toy'], ['pop', 'shoe'], ['pop', 'book'], ['spin', 'book']]],
            ['媽媽一進門，嚇了一大跳。', [['shake', 'kid']]]] },
        idiom: '橫七豎八', char: '豎', meaning: '東西亂七八糟、橫的豎的到處都是。', example: '颱風過後，路上的樹枝倒得橫七豎八。', situation: '弟弟玩完玩具沒收，玩具、鞋子、書丟得到處都是。',
        fill: { options: ['下課後，教室裡的椅子擺得＿＿＿＿。', '圖書館的書排得整整齊齊，一點也不＿＿＿＿。'], clue: '提示：哪一句是說東西擺得很亂？', explain: '第一句用得對：椅子擺得很亂。第二句排得整齊，正好相反。' } },
      { id: 'i-裹足不前', situationImg: 'id-afraid-step.png',
        anim: {
          fix: { s: { 2: [['mv', 'kid', [48, 62, 1200]], ['shake', 'kid']], 3: [['wig', 'kid'], ['mood', 'kid', 'sad']] } },
          bg: 'park', a: { kid: ['🧒', 30, 62, 13], q: ['😰', 30, 40, 10], slide: ['🛝', 70, 58, 15] },
          s: [['公園有一座好高的溜滑梯。', [['pop', 'slide'], ['in', 'kid']]],
            ['弟弟走到樓梯前，心裡好害怕。', [['pop', 'q'], ['shake', 'kid']]],
            ['他站在原地，一步也不敢往前。', [['wig', 'kid']]]] },
        idiom: '裹足不前', char: '裹', meaning: '好像腳被包住一樣，因為害怕或猶豫而不敢往前。', example: '遇到困難不要裹足不前，要勇敢試試看。', situation: '弟弟走到高高的溜滑梯前，心裡害怕，站在原地一步也不敢往前。',
        fill: { options: ['第一次上臺表演，她緊張得＿＿＿＿。', '他一聽到比賽開始，就勇敢的衝出去，一點也不＿＿＿＿。'], clue: '提示：哪一句是說害怕得不敢往前？', explain: '第一句用得對：她緊張得不敢上前。第二句勇敢衝出去，正好相反。' } }
    ],
    fix: [
      { id: 'fx-蚵', char: '蚵', wrong: '河', sentence: '王功是有名的養蚵地方。', options: ['蚵', '河', '柯'], clue: '這裡是說牡蠣，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蚵」。牡蠣是「蚵」；「河」是河流的河。' },
      { id: 'fx-嬸', char: '嬸', wrong: '審', sentence: '隔壁的阿嬸送我一籃菜。', options: ['嬸', '審', '瀋'], clue: '這裡是說長輩女性，想一想，哪一個字的左邊是女字旁？', explain: '要改成「嬸」。叔叔的太太是「嬸」；「審」是審判的審。' },
      { id: 'fx-攏', char: '攏', wrong: '籠', sentence: '請大家往舞臺前面攏過來。', options: ['攏', '籠', '龍'], clue: '這裡是說聚集，想一想，哪一個字的左邊是提手旁？', explain: '要改成「攏」。聚集過來是「攏」；「籠」是籠子的籠。' },
      { id: 'fx-柄', char: '柄', wrong: '炳', sentence: '鏟子的柄斷掉了。', options: ['柄', '炳', '病'], clue: '這裡是說握把，想一想，哪一個字的左邊是木字旁？', explain: '要改成「柄」。工具的握把是「柄」；「炳」的左邊是火字旁。' },
      { id: 'fx-笨', char: '笨', wrong: '本', sentence: '小熊動作很笨，打翻了蜂蜜。', options: ['笨', '本', '奔'], clue: '這裡是說動作不靈活，想一想，哪一個字的上面是竹字頭？', explain: '要改成「笨」。動作不靈活是「笨」；「本」是書本的本。' },
      { id: 'fx-拙', char: '拙', wrong: '出', sentence: '他的口才很拙，常說不清楚。', options: ['拙', '出', '屈'], clue: '這裡是說不靈巧，想一想，哪一個字的左邊是提手旁？', explain: '要改成「拙」。不靈巧是「拙」；「出」是出門的出。' },
      { id: 'fx-疲', char: '疲', wrong: '皮', sentence: '一整天的比賽讓選手很疲累。', options: ['疲', '皮', '披'], clue: '這裡是說累，想一想，哪一個字的外面是病字旁？', explain: '要改成「疲」。很累是「疲累」；「皮」是皮膚的皮。' },
      { id: 'fx-憊', char: '憊', wrong: '備', sentence: '看他一臉倦憊，一定很晚才睡。', options: ['憊', '備', '背'], clue: '這裡是說累，想一想，哪一個字的下面是心？', explain: '要改成「憊」。很累的樣子是「倦憊」；「備」是準備的備。' },
      { id: 'fx-鈔', char: '鈔', wrong: '抄', sentence: '收銀機裡放滿了鈔票。', options: ['鈔', '抄', '炒'], clue: '這裡是說紙做的錢，想一想，哪一個字的左邊是金字旁？', explain: '要改成「鈔」。紙做的錢是「鈔票」；「抄」是抄寫的抄。' },
      { id: 'fx-剖', char: '剖', wrong: '部', sentence: '媽媽把西瓜剖成兩半。', options: ['剖', '部', '陪'], clue: '這裡是說切開，想一想，哪一個字的右邊是立刀旁？', explain: '要改成「剖」。用刀切開是「剖」；「部」是部分的部。' },
      { id: 'fx-棚', char: '棚', wrong: '朋', sentence: '下雨了，大家躲進帳棚。', options: ['棚', '朋', '崩'], clue: '這裡是說搭起來遮雨的地方，想一想，哪一個字的左邊是木字旁？', explain: '要改成「棚」。遮雨的布屋是「帳棚」；「朋」是朋友的朋。' },
      { id: 'fx-裹', char: '裹', wrong: '果', sentence: '受傷的手指用紗布裹好。', options: ['裹', '果', '課'], clue: '這裡是說包起來，想一想，哪一個字是「衣」中間夾著「果」？', explain: '要改成「裹」。包起來是「裹」；「果」是水果的果。' },
      { id: 'fx-樁', char: '樁', wrong: '椿', sentence: '工人把橋樁打進河底。', options: ['樁', '椿', '春'], clue: '這裡是說打進土裡的柱子，想一想，哪一個字的右邊是「舂」？', explain: '要改成「樁」。撐住橋的柱子是「橋樁」；「椿」是一種樹。' },
      { id: 'fx-巡', char: '巡', wrong: '訓', sentence: '船長在甲板上來回巡察。', options: ['巡', '訓', '川'], clue: '這裡是說來回檢查，想一想，哪一個字的外面是辵字旁？', explain: '要改成「巡」。來回檢查是「巡察」；「訓」是訓練的訓。' },
      { id: 'fx-豎', char: '豎', wrong: '堅', sentence: '寫字時要把豎畫寫直。', options: ['豎', '堅', '豐'], clue: '這裡是說直的筆畫，想一想，哪一個字的下面是「豆」？', explain: '要改成「豎」。直的筆畫是「豎」；「堅」是堅強的堅。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿倦」是身體很累，沒有精神。', sentence: '跑完步，我覺得好＿倦。', frame: '＿倦', options: ['疲', '披'], answer: '疲', clue: '提示：這個字的外面是病字旁。', explain: '答案是「疲」；「披」是披上衣服的披，左邊是提手旁。' },
      { id: 's2', meaning: '「＿風」是一種沒有袖子、蓋在肩上的外衣。', sentence: '魔術師穿著黑色的＿風。', frame: '＿風', options: ['披', '疲'], answer: '披', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「披」；「疲」是疲倦的疲，外面是病字旁。' },
      { id: 's3', meaning: '「紙＿」是用紙做的錢。', sentence: '撲滿裡有一張紙＿。', frame: '紙＿', options: ['鈔', '抄'], answer: '鈔', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「鈔」；「抄」是抄寫的抄，左邊是提手旁。' },
      { id: 's4', meaning: '「＿寫」是照著原本的字寫一遍。', sentence: '老師要我們＿寫課文。', frame: '＿寫', options: ['抄', '鈔'], answer: '抄', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「抄」；「鈔」是鈔票的鈔，左邊是金字旁。' },
      { id: 's5', meaning: '「瓜＿」是讓瓜藤爬的架子。', sentence: '院子裡的瓜＿結滿了絲瓜。', frame: '瓜＿', options: ['棚', '朋'], answer: '棚', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「棚」；「朋」是朋友的朋，左邊沒有木字旁。' },
      { id: 's6', meaning: '「＿友」是彼此要好的人。', sentence: '他是我最好的＿友。', frame: '＿友', options: ['朋', '棚'], answer: '朋', clue: '提示：這個字的左邊沒有木字旁。', explain: '答案是「朋」；「棚」是瓜棚的棚，左邊是木字旁。' },
      { id: 's7', meaning: '「解＿」是切開身體研究裡面的構造。', sentence: '醫學院的學生學習解＿。', frame: '解＿', options: ['剖', '部'], answer: '剖', clue: '提示：這個字的右邊是立刀旁。', explain: '答案是「剖」；「部」是部分的部，右邊是耳朵旁。' },
      { id: 's8', meaning: '「全＿」是所有的、整個。', sentence: '我把功課全＿寫完了。', frame: '全＿', options: ['部', '剖'], answer: '部', clue: '提示：這個字的右邊是耳朵旁。', explain: '答案是「部」；「剖」是解剖的剖，右邊是立刀旁。' },
      { id: 's9', meaning: '「＿重」是又大又重，不好搬動。', sentence: '這張石桌非常＿重。', frame: '＿重', options: ['笨', '本'], answer: '笨', clue: '提示：這個字的上面是竹字頭。', explain: '答案是「笨」；「本」是書本的本，上面沒有竹字頭。' },
      { id: 's10', meaning: '「課＿」是上課用的書。', sentence: '請大家把課＿翻到第十頁。', frame: '課＿', options: ['本', '笨'], answer: '本', clue: '提示：這個字的上面沒有竹字頭。', explain: '答案是「本」；「笨」是笨重的笨，上面是竹字頭。' },
      { id: 's11', meaning: '「準＿」是事先安排好。', sentence: '出門前要準＿好雨傘。', frame: '準＿', options: ['備', '憊'], answer: '備', clue: '提示：這個字的下面沒有心。', explain: '答案是「備」；「憊」是疲憊的憊，下面是心。' },
      { id: 's12', meaning: '「疲＿」是非常累。', sentence: '跑完馬拉松，他一臉疲＿。', frame: '疲＿', options: ['憊', '備'], answer: '憊', clue: '提示：這個字的下面是心。', explain: '答案是「憊」；「備」是準備的備，下面沒有心。' }
    ],
    listen: [
      { id: 'l1', text: '從小時候開始。', answer: 0, options: [{ text: '自幼', img: 'since-young.png' }, { text: '漫漫', img: 'long-years.png' }, { text: '傳承', img: 'pass-down.png' }, { text: '甦醒', img: 'wake.png' }] },
      { id: 'l2', text: '慢慢往同一個地方集合。', answer: 0, options: [{ text: '靠攏', img: 'gather.png' }, { text: '巡視', img: 'patrol.png' }, { text: '包裹', img: 'wrap.png' }, { text: '豎立', img: 'stand-flag.png' }] },
      { id: 'l3', text: '動作不靈活。', answer: 0, options: [{ text: '笨拙', img: 'clumsy.png' }, { text: '疲憊', img: 'tired.png' }, { text: '沸騰', img: 'boiling.png' }, { text: '宛如', img: 'as-if.png' }] },
      { id: 'l4', text: '非常累。', answer: 0, options: [{ text: '疲憊', img: 'tired.png' }, { text: '笨拙', img: 'clumsy.png' }, { text: '靠攏', img: 'gather.png' }, { text: '自幼', img: 'since-young.png' }] },
      { id: 'l5', text: '用刀打開殼，取出牡蠣肉。', answer: 0, options: [{ text: '剖蚵', img: 'shuck.png' }, { text: '蚵棚', img: 'oyster-rack.png' }, { text: '蚵寮', img: 'oyster-shed.png' }, { text: '鈔票', img: 'banknote.png' }] },
      { id: 'l6', text: '到處走走看看、檢查。', answer: 0, options: [{ text: '巡視', img: 'patrol.png' }, { text: '豎立', img: 'stand-flag.png' }, { text: '傳承', img: 'pass-down.png' }, { text: '包裹', img: 'wrap.png' }] },
      { id: 'l7', text: '一代教給下一代。', answer: 0, options: [{ text: '傳承', img: 'pass-down.png' }, { text: '甦醒', img: 'wake.png' }, { text: '漫漫', img: 'long-years.png' }, { text: '七嬸', img: 'auntie.png' }] },
      { id: 'l8', text: '像水煮開一樣，非常熱鬧。', answer: 0, options: [{ text: '沸騰', img: 'boiling.png' }, { text: '宛如', img: 'as-if.png' }, { text: '樁柱', img: 'stake.png' }, { text: '不聽使喚', img: 'disobey.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '第一個樣子', noun: '第二個樣子' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：又Ａ又Ｂ（課文的「海風又鹹又黏」） */
      intro: { example: '又鹹又黏', img: 'ph-sea-wind.png',
        parts: [{ text: '又' }, { text: '鹹', role: '第一個樣子' }, { text: '又黏', role: '第二個樣子' }],
        explain: '用「又……又……」一次說出兩種樣子，讓描寫更清楚。' },
      pick: [
        { id: 'ph1', img: 'ph-sea-wind.png', before: '海風又', join: '', noun: '又黏', ask: '海風怎麼樣', look: '再看看圖片，海邊的人舔舔嘴唇，皺起眉頭。', options: ['鹹', '甜', '香', '乾'], clue: '提示：海水是什麼味道？', explain: '答案是「鹹」，是「海風又鹹又黏」。' },
        { id: 'ph2', img: 'ph-fresh-oyster.png', before: '蚵仔又', join: '', noun: '又鮮', ask: '蚵仔怎麼樣', look: '再看看圖片，打開的殼裡是胖胖的蚵肉。', options: ['肥', '瘦', '臭', '苦'], clue: '提示：蚵肉胖胖的。', explain: '答案是「肥」，是「蚵仔又肥又鮮」。' },
        { id: 'ph3', img: 'ph-winter-night.png', before: '冬夜又', join: '', noun: '又黑', ask: '冬夜怎麼樣', look: '再看看圖片，人們穿著厚外套，呼出白氣。', options: ['冷', '熱', '亮', '吵'], clue: '提示：大家都穿著厚外套。', explain: '答案是「冷」，是「冬夜又冷又黑」。' },
        { id: 'ph4', img: 'ph-mud-boots.png', before: '雨鞋又', join: '', noun: '又髒', ask: '雨鞋怎麼樣', look: '再看看圖片，雨鞋沾滿泥巴，還在滴水。', options: ['溼', '乾', '新', '香'], clue: '提示：雨鞋還在滴水。', explain: '答案是「溼」，是「雨鞋又溼又髒」。' },
        { id: 'ph5', img: 'ph-watermelon.png', before: '西瓜又', join: '', noun: '又甜', ask: '西瓜怎麼樣', look: '再看看圖片，西瓜比小孩的頭還要大。', options: ['大', '小', '苦', '酸'], clue: '提示：比小孩的頭還要誇張。', explain: '答案是「大」，是「西瓜又大又甜」。' },
        { id: 'ph6', img: 'ph-sleepy-mom.png', before: '媽媽又', join: '', noun: '又睏', ask: '媽媽怎麼樣', look: '再看看圖片，媽媽工作一整夜，揉著眼睛。', options: ['累', '胖', '高', '吵'], clue: '提示：工作了一整夜。', explain: '答案是「累」，是「媽媽又累又睏」。' }
      ],
      say: [],
      /* 第二個短語：一ＡＡ（課文的「一波波」、「一串串」） */
      phrase2: {
        intro: { example: '一串串', img: 'pq-grapes.png',
          parts: [{ text: '一串', role: '數量' }, { text: '串', role: '重複' }],
          explain: '把量詞重複一次，變成「一串串」、「一波波」，表示數量很多。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-grapes.png', before: '架上掛著', join: '', noun: '的葡萄', ask: '葡萄是怎麼掛著的', look: '再看看圖片，葡萄一顆顆連成一大把。', options: ['一串串', '一片片', '一朵朵', '一隻隻'], clue: '提示：葡萄連成一把一把的。', explain: '答案是「一串串」，完整的短語是「一串串的葡萄」。' },
          { id: 'p2-pq2', img: 'pq-waves.png', before: '海面湧來', join: '', noun: '的浪花', ask: '浪花是怎麼湧來的', look: '再看看圖片，海浪一個接一個打上岸。', options: ['一波波', '一本本', '一顆顆', '一雙雙'], clue: '提示：海浪一個接一個。', explain: '答案是「一波波」，完整的短語是「一波波的浪花」。' },
          { id: 'p2-pq3', img: 'pq-fallen-leaves.png', before: '地上落滿', join: '', noun: '的樹葉', ask: '樹葉是怎麼落滿地的', look: '再看看圖片，薄薄的葉子鋪滿地上。', options: ['一片片', '一隻隻', '一串串', '一輛輛'], clue: '提示：葉子薄薄的，怎麼數？', explain: '答案是「一片片」，完整的短語是「一片片的樹葉」。' },
          { id: 'p2-pq4', img: 'pq-roses.png', before: '花園開滿', join: '', noun: '的玫瑰', ask: '玫瑰是怎麼開的', look: '再看看圖片，紅色的玫瑰開了好多。', options: ['一朵朵', '一條條', '一本本', '一波波'], clue: '提示：花要怎麼數？', explain: '答案是「一朵朵」，完整的短語是「一朵朵的玫瑰」。' },
          { id: 'p2-pq5', img: 'pq-ducklings.png', before: '池塘游著', join: '', noun: '的小鴨', ask: '小鴨是怎麼游的', look: '再看看圖片，好多小鴨排隊游泳。', options: ['一隻隻', '一片片', '一朵朵', '一串串'], clue: '提示：小動物要怎麼數？', explain: '答案是「一隻隻」，完整的短語是「一隻隻的小鴨」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-grapes.png', parts: ['一串', '串'] },
          { id: 'pq2', img: 'pq-waves.png', parts: ['一波', '波'] },
          { id: 'pq3', img: 'pq-fallen-leaves.png', parts: ['一片', '片'] },
          { id: 'pq4', img: 'pq-roses.png', parts: ['一朵', '朵'] },
          { id: 'pq5', img: 'pq-ducklings.png', parts: ['一隻', '隻'] }
        ]
      },
      words: [
        { word: '不聽使喚', meaning: '怎麼控制都沒用。', img: 'disobey.png' },
        { word: '宛如', meaning: '好像。', img: 'as-if.png' }
      ],
      choose: [
        { id: 'pw1', word: '不聽使喚', options: ['跑完步，我的腿痠得不聽使喚。', '小狗不聽使喚的乖乖坐下。'], clue: '提示：想一想，「不聽使喚」是不是怎麼控制都沒用？', explain: '第一句用得對：腿痠得控制不了。乖乖坐下就是聽話。' },
        { id: 'pw2', word: '宛如', options: ['滿天的星星宛如撒在天上的寶石。', '我宛如吃了一碗飯。'], clue: '提示：想一想，「宛如」是不是「好像」的意思？', explain: '第一句用得對：把星星比成寶石。第二句說不通。' }
      ],
      make: [
        { id: 'pm1', word: '不聽使喚', clue: '提示：想想看，什麼時候身體會不聽使喚？', model: '冬天太冷了，我的手指凍得不聽使喚。' },
        { id: 'pm2', word: '宛如', clue: '提示：想想看，什麼東西好像另一樣東西？', model: '夕陽下的海面宛如鋪了一層金子。' }
      ]
    },
    pattern: [
      { key: 'xiangjiao', id: 'xg', title: '相較於……，比較……', img: 'xiangjiao.png',
        meaning: '把兩件事放在一起比一比，用「相較於」說第一件，再用「比較」說出更喜歡或更適合的那一件。',
        examples: ['相較於在家看電視，我比較喜歡到公園跑步。'],
        match: [
          { id: 'pt-xg-m1', img: 'pt-book-tv.png', front: '相較於看電視，', options: ['我比較喜歡看書。', '我比較電視。', '我比較是星期天。'], clue: '提示：和看電視比，你更喜歡什麼？', explain: '答案是「我比較喜歡看書」：說出更喜歡的事。' },
          { id: 'pt-xg-m2', img: 'pt-summer-winter.png', front: '相較於炎熱的夏天，', options: ['妹妹比較喜歡涼爽的秋天。', '妹妹比較像是夏天。', '妹妹的身體比較熱熱的。'], clue: '提示：和夏天比，妹妹更喜歡哪個季節？', explain: '答案是「妹妹比較喜歡涼爽的秋天」：說出更喜歡的季節。' },
          { id: 'pt-xg-m3', img: 'pt-bike-car.png', front: '相較於開車，', options: ['騎腳踏車比較環保。', '騎腳踏車比較開車。', '騎腳踏車比較是汽車。'], clue: '提示：和開車比，騎腳踏車有什麼好處？', explain: '答案是「騎腳踏車比較環保」：說出比較好的地方。' }
        ],
        conj: [
          { id: 'pt-xg-c1', full: '相較於畫畫，弟弟比較喜歡踢球。', img: 'pt-ball-draw.png', sentence: '＿＿＿畫畫，弟弟＿＿喜歡踢球。', options: ['相較於……比較……', '……，沒想到……', '除了……還……'], clue: '提示：把畫畫和踢球比一比。數數看有幾個空格。', explain: '答案是「相較於……比較……」：比一比後，弟弟更喜歡踢球。' },
          { id: 'pt-xg-c2', full: '相較於城市，奶奶比較喜歡住在鄉下。', img: 'pt-countryside.png', sentence: '＿＿＿城市，奶奶＿＿喜歡住在鄉下。', options: ['相較於……比較……', '……，沒想到……', '除了……還……'], clue: '提示：把城市和鄉下比一比。數數看有幾個空格。', explain: '答案是「相較於……比較……」：奶奶更喜歡鄉下。' },
          { id: 'pt-xg-c3', full: '相較於坐電梯，走樓梯比較健康。', img: 'pt-stairs.png', sentence: '＿＿＿坐電梯，走樓梯＿＿健康。', options: ['相較於……比較……', '……，沒想到……', '除了……還……'], clue: '提示：把電梯和樓梯比一比。數數看有幾個空格。', explain: '答案是「相較於……比較……」：走樓梯比較健康。' }
        ],
        half: [
          { id: 'pt-xg-h1', front: '相較於吃炸雞，', clue: '提示：你比較喜歡吃什麼？記得要說「比較」。', model: '我比較喜歡吃水果。' },
          { id: 'pt-xg-h2', front: '相較於一個人玩，', clue: '提示：你比較喜歡怎麼玩？記得要說「比較」。', model: '我比較喜歡和朋友一起玩。' }
        ],
        whole: [
          { id: 'pt-xg-w1', clue: '提示：先用「相較於」說一件事，再用「比較」說出你更喜歡的事。', model: '相較於在室內游泳，我比較喜歡到海邊玩水。' }
        ] },
      { key: 'meixiangdao', id: 'mx', title: '……，沒想到……', img: 'meixiangdao.png',
        meaning: '本來以為會怎麼樣，結果卻發生了想不到的事。',
        examples: ['我以為剖蚵很簡單，沒想到蚵殼一直掉下來。'],
        match: [
          { id: 'pt-mx-m1', img: 'pt-small-box.png', front: '這個箱子看起來很小，', options: ['沒想到裡面裝了好多東西。', '沒想到它就是一個箱子。', '沒想到它看起來真的很小。'], clue: '提示：箱子小，結果卻怎麼樣？', explain: '答案是「沒想到裡面裝了好多東西」：說出想不到的結果。' },
          { id: 'pt-mx-m2', img: 'pt-sour-candy.png', front: '我以為這顆糖是甜的，', options: ['沒想到酸得我皺起眉頭。', '沒想到它是一顆糖果。', '沒想到吃起來真的很甜。'], clue: '提示：以為是甜的，結果呢？', explain: '答案是「沒想到酸得我皺起眉頭」：結果和想的不一樣。' },
          { id: 'pt-mx-m3', img: 'pt-quiet-boy.png', front: '他平常很安靜，', options: ['沒想到唱起歌來這麼大聲。', '沒想到他平常真的很安靜。', '沒想到他原來是一個男生。'], clue: '提示：平常很安靜，結果呢？', explain: '答案是「沒想到唱起歌來這麼大聲」：說出想不到的事。' }
        ],
        conj: [
          { id: 'pt-mx-c1', full: '天空本來很晴朗，沒想到突然下起大雨。', img: 'pt-sudden-rain.png', sentence: '天空本來很晴朗，＿＿＿突然下起大雨。', options: ['……，沒想到……', '相較於……比較……', '即使……也……'], clue: '提示：本來晴朗，卻突然下雨。', explain: '答案是「……，沒想到……」：發生了想不到的事。' },
          { id: 'pt-mx-c2', full: '我以為考試很難，沒想到全部都會寫。', img: 'pt-easy-test.png', sentence: '我以為考試很難，＿＿＿全部都會寫。', options: ['……，沒想到……', '相較於……比較……', '即使……也……'], clue: '提示：以為很難，結果卻都會寫。', explain: '答案是「……，沒想到……」：結果和想的不一樣。' },
          { id: 'pt-mx-c3', full: '這隻小狗看起來很兇，沒想到一直對我搖尾巴。', img: 'pt-friendly-dog.png', sentence: '這隻小狗看起來很兇，＿＿＿一直對我搖尾巴。', options: ['……，沒想到……', '相較於……比較……', '即使……也……'], clue: '提示：看起來兇，卻很友善。', explain: '答案是「……，沒想到……」：小狗其實很友善。' }
        ],
        half: [
          { id: 'pt-mx-h1', front: '我以為爸爸忘了我的生日，', clue: '提示：結果發生了什麼想不到的事？記得要說「沒想到」。', model: '沒想到他準備了一個大蛋糕。' },
          { id: 'pt-mx-h2', front: '這條小路看起來很近，', clue: '提示：結果走起來怎麼樣？記得要說「沒想到」。', model: '沒想到走了一個小時還沒到。' }
        ],
        whole: [
          { id: 'pt-mx-w1', clue: '提示：先說你本來以為的事，再用「沒想到」說出想不到的結果。', model: '我以為阿嬤不會用手機，沒想到她會傳貼圖給我。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「宛如」這些關鍵詞。', keywords: ['像', '好像', '如同', '宛如'], example: '課文說父親把作者包得「如同」小雪球，還說蚵鄉熱鬧得「像」燒起來一樣。',
          show: { sentence: '退潮後的海灘像一大片閃亮的鏡子。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '蚵殼堆得好像一座小山。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把蚵殼比成別的東西？', explain: '是譬喻：把蚵殼堆比成小山。' },
            { id: 'rh-si-y2', sentence: '蚵殼堆得很高。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把蚵殼比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['海浪像一群白色的小羊。', '海浪打上岸。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「海浪像一群白色的小羊」是譬喻。' },
            { id: 'rh-si-p2', options: ['夕陽好像一顆紅紅的蛋黃。', '夕陽要下山了。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「夕陽好像一顆紅紅的蛋黃」是譬喻。' },
            { id: 'rh-si-p3', options: ['排筏如同一片葉子浮在海上。', '排筏在海上。', '爸爸搭排筏。'], clue: '提示：哪一句有「如同」？', explain: '「排筏如同一片葉子浮在海上」是譬喻。' },
            { id: 'rh-si-p4', options: ['漁村的燈火宛如天上的星星。', '漁村晚上有燈。', '漁村在海邊。'], clue: '提示：哪一句有「宛如」？', explain: '「燈火宛如天上的星星」是譬喻。' },
            { id: 'rh-si-p5', options: ['蚵串像一條條長長的項鍊。', '蚵串綁在繩子上。', '蚵串有很多個。', '爸爸拿著蚵串。'], clue: '提示：哪一句有「像」？它把蚵串比成什麼？', explain: '「蚵串像一條條長長的項鍊」是譬喻。' },
            { id: 'rh-si-p6', options: ['媽媽的手好像粗粗的砂紙。', '媽媽的手很粗。', '媽媽在剖蚵。', '媽媽戴手套。'], clue: '提示：哪一句有「好像」？', explain: '「媽媽的手好像粗粗的砂紙」是譬喻。' }
          ] },
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文裡的「三三兩兩」、「一波波」、「日日」、「緩緩」、「暖暖」。',
          show: { sentence: '海風輕輕的吹，浪花慢慢的拍。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '漁船緩緩的開進港口。', answer: true, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '有疊字：「緩緩」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '漁船開進港口。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '沒有疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['海邊的人三三兩兩的散步。', '海邊有人在散步。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「三三兩兩」是疊字。' },
            { id: 'rh-re-p2', options: ['陽光暖暖的照在身上。', '陽光照在身上。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「暖暖」是疊字。' },
            { id: 'rh-re-p3', options: ['爸爸天天到海邊巡田。', '爸爸到海邊工作。', '海邊有蚵田。'], clue: '提示：哪一句有重複的字？', explain: '「天天」是疊字。' },
            { id: 'rh-re-p4', options: ['小螃蟹靜靜的躲在洞裡。', '小螃蟹躲在洞裡。', '洞裡有螃蟹。'], clue: '提示：哪一句有重複的字？', explain: '「靜靜」是疊字。' },
            { id: 'rh-re-p5', options: ['蚵殼堆得高高的，亮晶晶的。', '蚵殼堆在一起。', '蚵殼很多。', '這裡有蚵殼。'], clue: '提示：哪一句有重複的字？', explain: '「高高」、「晶晶」是疊字。' },
            { id: 'rh-re-p6', options: ['遊客開開心心的摸貝殼。', '遊客在摸貝殼。', '海灘上有貝殼。', '遊客很多。'], clue: '提示：哪一句有重複的字？', explain: '「開開心心」是疊字。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '雲朵像一團團軟軟的棉花。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把雲朵比成棉花。' },
        { id: 'rh2', sentence: '海面宛如一大塊藍色的布。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「宛如」？', explain: '答案是「譬喻」：把海面比成藍色的布。' },
        { id: 'rh3', sentence: '小鴨搖搖擺擺的走過來。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '答案是「疊字」：「搖搖擺擺」是疊字。' },
        { id: 'rh4', sentence: '奶奶慢慢的走上山坡。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '答案是「疊字」：「慢慢」是疊字。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X05 = d; }
})(this);

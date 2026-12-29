/* 六下（康軒）第 4 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['李白和要遠行的友人', '蘇軾和弟弟', '炎帝', '佛萊堡居民'], paras: [1, 4], why: '這首詩是李白送朋友遠行時寫的。' },
      { id: 'wh-shi', key: '事', options: ['在城外送別好朋友', '一起去爬山', '比賽騎馬', '蓋新城牆'], paras: [1, 3], why: '李白在城外和友人道別，友人要獨自遠行。' },
      { id: 'wh-time', key: '時', options: ['太陽快下山的時候', '一大早', '半夜', '下大雪的冬天'], paras: [1, 3], why: '詩裡寫到「落日」，語譯說夕陽緩緩西下。' },
      { id: 'wh-di', key: '地', options: ['青山白水環繞的城外', '熱鬧的市場', '海邊沙灘', '學校教室'], paras: [1, 3], why: '青山橫在北城外，白水環繞著東城。' },
      { id: 'wh-wu', key: '物', options: ['青山、白水、浮雲、落日、馬', '石油、汽車', '冰箱、乒乓球', '赭鞭、藥草'], paras: [1, 1], why: '詩裡用這些景物寫出送別的心情。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['夕陽慢慢下山，好像在做什麼？', '李白看著夕陽，心裡在想誰？'], why: '夕陽慢慢不肯落下，就像李白捨不得朋友離開。' },
      qj: { think: ['李白用了哪些景物來寫心情？', '如果不在乎朋友，會寫得這麼感人嗎？'], why: '李白用山水、浮雲、落日和馬鳴，寫出滿滿的不捨，可見兩人的友情很深。' }
    },
    talkChoices: {
      k1: { good: ['我和搬家的表姊說再見，心裡好難過，一直揮手。', '畢業時和老師道別，我心裡覺得很捨不得。'], bad: ['我曾經跟好朋友一起去公園，玩到天快黑。', '道別就是兩個人要分開的時候，互相揮手說再見。'], why: '題目要說和誰道別、心裡的感覺。「去公園玩」不是道別；「道別就是」只解釋詞語，沒有自己的事。' },
      k2: { good: ['我會送他一本日記本，請他記下新學校的生活告訴我。', '我會送他我自己做的卡片，讓他知道我會想他。'], bad: ['我會送他一個很大的禮物，用漂亮的紙包起來。', '我的好朋友很會畫畫，因為他每天都在本子上練習很久。'], why: '題目要說送什麼、為什麼。「很大的禮物」沒有說是什麼、為什麼；「好朋友很會畫畫」沒有說要送什麼。' }
    },
    hanzi: [
      { id: 'h-郭', combo: { layout: 'lr', parts: [['享', 's', ''], ['阝', 'm', '城鎮']] }, char: '郭', zhuyin: 'ㄍㄨㄛ', radical: '邑', strokes: 11, words: ['郭', '城郭'], say: '郭，城郭的郭', cloze: '城＿', img: 'outer-wall.png', options: ['郭', '鍋', '廓', '部'], clue: '這個字的左邊是「享」，右邊是耳朵旁。', explain: '答案是「郭」；「鍋」的左邊是金字旁，「廓」的外面是广，「部」的左邊是「咅」。', parts: ['享', '阝'], story: '右邊的耳朵旁本來是城鎮的意思。古時候在城外再圍一圈城牆，就是「郭」。', sentence: '古代的城郭保護著城裡的人。', build: { layout: 'lr', show: ['享', '？'], answer: '阝', options: ['阝', '金', '口', '木'], clue: '想一想：和城鎮有關，右邊放什麼部首？' } },
      { id: 'h-征', combo: { layout: 'lr', parts: [['彳', 'm', '走路'], ['正', 's', '']] }, char: '征', zhuyin: 'ㄓㄥ', radical: '彳', strokes: 8, words: ['萬里征', '遠征'], say: '征，遠征的征', cloze: '遠＿', img: 'far-journey.png', options: ['征', '正', '症', '證'], clue: '這個字的左邊是雙人旁，右邊是「正」。', explain: '答案是「征」；「正」的左邊沒有東西，「症」的外面是病字旁，「證」的左邊是言字旁。', parts: ['彳', '正'], story: '左邊的雙人旁和走路有關，右邊的「正」念起來像這個字。走很遠的路出門，就是「遠征」。', sentence: '探險隊出發遠征北極。', build: { layout: 'lr', show: ['？', '正'], answer: '彳', options: ['彳', '言', '扌', '氵'], clue: '想一想：和走路有關，左邊放什麼部首？' } },
      { id: 'h-茲', combo: { type: '形聲字', pict: '上面是草字頭，下面像兩束細絲。本來是草木長得很多，後來借用來說「這、此」。' }, char: '茲', zhuyin: 'ㄗ', radical: '艸', strokes: 10, words: ['自茲', '茲事體大'], say: '茲，自茲的茲', cloze: '＿事體大', img: 'from-now.png', options: ['茲', '滋', '慈', '磁'], clue: '這個字的上面是草字頭，下面像兩個「幺」。', explain: '答案是「茲」；「滋」的左邊是三點水，「慈」的下面是心，「磁」的左邊是石字旁。', parts: ['艹', '幺幺'], story: '上面是草，下面像兩束細絲。古文裡常用它表示「這、此」，像「自茲」就是從這時候起。', sentence: '這件事茲事體大，要好好商量。' },
      { id: 'h-蕭', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['肅', 's', '']] }, char: '蕭', zhuyin: 'ㄒㄧㄠ', radical: '艸', strokes: 17, words: ['蕭蕭', '蕭條'], say: '蕭，蕭條的蕭', cloze: '＿條', img: 'neigh.png', options: ['蕭', '簫', '肅', '嘯'], clue: '這個字的上面是草字頭，下面是「肅」。', explain: '答案是「蕭」；「簫」的上面是竹字頭，「肅」的上面沒有草字頭，「嘯」的左邊是口字旁。', parts: ['艹', '肅'], story: '上面是草，下面的「肅」念起來有點像這個字。也拿來寫馬叫、風吹的聲音，像「蕭蕭」。', sentence: '颱風過後，街上一片蕭條。', build: { layout: 'tb', show: ['？', '肅'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：本來是一種植物，上面放什麼部首？' } },
      { id: 'h-澈', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['徹右', 's', '']] }, char: '澈', zhuyin: 'ㄔㄜˋ', radical: '水', strokes: 15, words: ['清澈', '澄澈'], say: '澈，清澈的澈', cloze: '澄＿', img: 'clear-water.png', options: ['澈', '徹', '撤', '轍'], clue: '這個字的左邊是三點水。', explain: '答案是「澈」；「徹」的左邊是雙人旁，「撤」的左邊是提手旁，「轍」的左邊是車字旁。', parts: ['氵', '育', '攵'], story: '左邊是水，右邊和「徹」的右邊一樣。水乾淨到可以看到底，就是「清澈」。', sentence: '湖水澄澈得像一面鏡子。', build: { layout: 'lr', show: ['？', '徹右'], answer: '氵', options: ['氵', '彳', '扌', '車'], clue: '想一想：乾淨透明的是什麼？左邊放這個部首。' } },
      { id: 'h-辭', combo: { type: '形聲字', pict: '左邊是「𤔔」，右邊是「辛」。本來和說話、打官司有關，後來指告別或文字。' }, char: '辭', zhuyin: 'ㄘˊ', radical: '辛', strokes: 19, words: ['辭別', '辭典'], say: '辭，辭典的辭', cloze: '＿典', img: 'farewell.png', options: ['辭', '詞', '亂', '辨'], clue: '這個字的右邊是「辛」。', explain: '答案是「辭」；「詞」的左邊是言字旁，「亂」的右邊是「乚」，「辨」的中間是一點一撇。', parts: ['𤔔', '辛'], story: '右邊是「辛」，左邊和「亂」的左邊一樣。告別時說的話是「辭別」，收集字詞的書是「辭典」。', sentence: '遇到不會的詞，可以查辭典。' },
      { id: 'h-臥', combo: { type: '會意字', pict: '左邊的「臣」像低頭時的眼睛，右邊是「人」。人低頭閉眼休息，就是躺下來。' }, char: '臥', zhuyin: 'ㄨㄛˋ', radical: '臣', strokes: 8, words: ['橫臥', '臥室'], say: '臥，臥室的臥', cloze: '＿室', img: 'lying-hills.png', options: ['臥', '臣', '堅', '覽'], clue: '這個字的左邊是「臣」，右邊是「人」。', explain: '答案是「臥」；「臣」的右邊沒有人，「堅」的下面是土，「覽」的下面是「見」。', parts: ['臣', '人'], story: '「臣」像低下頭的眼睛，旁邊有一個人。人低頭閉眼躺著，就是「臥」。', sentence: '我的臥室有一扇大窗戶。' },
      { id: 'h-蹤', combo: { layout: 'lr', parts: [['𧾷', 'm', '腳'], ['從', 's', '']] }, char: '蹤', zhuyin: 'ㄗㄨㄥ', radical: '足', strokes: 18, words: ['行蹤', '失蹤'], say: '蹤，失蹤的蹤', cloze: '失＿', img: 'whereabouts.png', options: ['蹤', '縱', '從', '聳'], clue: '這個字的左邊是足字旁，右邊是「從」。', explain: '答案是「蹤」；「縱」的左邊是糸字旁，「從」的左邊沒有足字旁，「聳」的下面是耳。', parts: ['𧾷', '從'], story: '左邊是腳，右邊的「從」念起來像這個字。腳走過留下的痕跡，就是「蹤跡」。', sentence: '小貓失蹤了三天，終於回家了。', build: { layout: 'lr', show: ['？', '從'], answer: '𧾷', options: ['𧾷', '糸', '彳', '扌'], clue: '想一想：走過的痕跡是用什麼留下的？左邊放這個部首。' } },
      { id: 'h-逢', combo: { type: '形聲字', pict: '外面是走路的辵字旁，裡面的「夆」念起來像這個字。走在路上遇見人，就是這個字。' }, char: '逢', zhuyin: 'ㄈㄥˊ', radical: '辵', strokes: 11, words: ['重逢', '相逢'], say: '逢，相逢的逢', cloze: '相＿', img: 'reunion.png', options: ['逢', '縫', '峰', '蜂'], clue: '這個字的外面是辵字旁，裡面是「夆」。', explain: '答案是「逢」；「縫」的左邊是糸字旁，「峰」的左邊是山字旁，「蜂」的左邊是虫字旁。', parts: ['辶', '夆'], story: '辵字旁和走路有關，「夆」念起來像這個字。走著走著遇見了，就是「相逢」。', sentence: '兩個老朋友在車站相逢。' },
      { id: 'h-抒', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['予', 's', '']] }, char: '抒', zhuyin: 'ㄕㄨ', radical: '手', strokes: 7, words: ['抒發', '抒情'], say: '抒，抒情的抒', cloze: '＿情', img: 'express.png', options: ['抒', '舒', '序', '野'], clue: '這個字的左邊是提手旁，右邊是「予」。', explain: '答案是「抒」；「舒」的左邊是「舍」，「序」的外面是广，「野」的左邊是「里」。', parts: ['扌', '予'], story: '左邊是手，右邊的「予」念起來有點像這個字。把心裡的東西拿出來，就是「抒發」。', sentence: '這首歌很抒情，聽了讓人好感動。', build: { layout: 'lr', show: ['？', '予'], answer: '扌', options: ['扌', '舍', '广', '里'], clue: '想一想：把東西拿出來要用什麼？左邊放這個部首。' } },
      { id: 'h-泊', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['白', 's', '']] }, char: '泊', zhuyin: 'ㄅㄛˊ', radical: '水', strokes: 8, words: ['漂泊', '停泊'], say: '泊，停泊的泊', cloze: '停＿', img: 'drifting.png', options: ['泊', '怕', '拍', '伯'], clue: '這個字的左邊是三點水，右邊是「白」。', explain: '答案是「泊」；「怕」的左邊是豎心旁，「拍」的左邊是提手旁，「伯」的左邊是人字旁。', parts: ['氵', '白'], story: '左邊是水，右邊的「白」念起來像這個字。船靠在水邊停下來，就是「停泊」。', sentence: '港口停泊著許多漁船。', build: { layout: 'lr', show: ['？', '白'], answer: '氵', options: ['氵', '忄', '扌', '亻'], clue: '想一想：船停在哪裡？左邊放這個部首。' } },
      { id: 'h-暉', combo: { layout: 'lr', parts: [['日', 'm', '太陽'], ['軍', 's', '']] }, char: '暉', zhuyin: 'ㄏㄨㄟ', radical: '日', strokes: 13, words: ['餘暉', '春暉'], say: '暉，春暉的暉', cloze: '春＿', img: 'sunset-glow.png', options: ['暉', '輝', '揮', '運'], clue: '這個字的左邊是日字旁，右邊是「軍」。', explain: '答案是「暉」；「輝」的左邊是「光」，「揮」的左邊是提手旁，「運」的外面是辵字旁。', parts: ['日', '軍'], story: '左邊是太陽，右邊的「軍」念起來有點像這個字。太陽照出來的光，就是「暉」。', sentence: '人們常用春暉比喻母親的愛。', build: { layout: 'lr', show: ['？', '軍'], answer: '日', options: ['日', '光', '扌', '辶'], clue: '想一想：光是從哪裡來的？左邊放這個部首。' } },
      { id: 'h-摯', combo: { layout: 'tb', parts: [['執', 's', ''], ['手', 'm', '手']] }, char: '摯', zhuyin: 'ㄓˋ', radical: '手', strokes: 15, words: ['真摯', '摯友'], say: '摯，摯友的摯', cloze: '＿友', img: 'sincere.png', options: ['摯', '執', '勢', '熱'], clue: '這個字的上面是「執」，下面是「手」。', explain: '答案是「摯」；「執」的下面沒有手，「勢」的下面是「力」，「熱」的下面是四點火。', parts: ['執', '手'], story: '上面的「執」念起來像這個字，下面是手。緊緊握住手，表示誠懇、真心，就是「真摯」。', sentence: '他是我從小一起長大的摯友。', build: { layout: 'tb', show: ['執', '？'], answer: '手', options: ['手', '力', '灬', '心'], clue: '想一想：緊緊握住要用什麼？下面放這個部首。' } },
      { id: 'h-誼', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['宜', 's', '']] }, char: '誼', zhuyin: 'ㄧˋ', radical: '言', strokes: 15, words: ['情誼', '友誼'], say: '誼，友誼的誼', cloze: '友＿', img: 'friendship.png', options: ['誼', '宜', '宣', '誰'], clue: '這個字的左邊是言字旁，右邊是「宜」。', explain: '答案是「誼」；「宜」的左邊沒有言字旁，「宣」的下面是「亘」，「誰」的右邊是「隹」。', parts: ['言', '宜'], story: '左邊是說話，右邊的「宜」念起來像這個字。朋友之間說話合宜、互相照顧，就是「友誼」。', sentence: '我們的友誼像大樹一樣長長久久。', build: { layout: 'lr', show: ['？', '宜'], answer: '言', options: ['言', '宀', '口', '亻'], clue: '想一想：朋友常常聊天說話，左邊放什麼部首？' } },
      { id: 'h-繞', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['堯', 's', '']] }, char: '繞', zhuyin: 'ㄖㄠˋ', radical: '糸', strokes: 18, words: ['環繞', '圍繞'], say: '繞，圍繞的繞', cloze: '圍＿', img: 'surround.png', options: ['繞', '饒', '燒', '曉'], clue: '這個字的左邊是糸字旁，右邊是「堯」。', explain: '答案是「繞」；「饒」的左邊是食字旁，「燒」的左邊是火字旁，「曉」的左邊是日字旁。', parts: ['糸', '堯'], story: '左邊是絲線，右邊的「堯」念起來有點像這個字。用線一圈一圈的纏，就是「繞」。', sentence: '小朋友圍繞著老師聽故事。', build: { layout: 'lr', show: ['？', '堯'], answer: '糸', options: ['糸', '食', '火', '日'], clue: '想一想：一圈一圈纏起來的是什麼？左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-郭', cloze: true, clozeOptions: ['郭', '橋', '井', '窗'], word: '郭', meaning: '城外再圍一圈的城牆。', example: '古時候的城，外面還有一道＿。', img: 'outer-wall.png', options: ['郭', '重逢', '餘暉', '情誼'] },
      { id: 'v-環繞', cloze: true, clozeOptions: ['環繞', '離開', '穿過', '跳過'], word: '環繞', meaning: '圍在四周。', example: '小村莊被青山＿＿。', img: 'surround.png', options: ['環繞', '故人', '抒發', '漂泊'] },
      { id: 'v-辭別', cloze: true, clozeOptions: ['辭別', '迎接', '邀請', '拜訪'], word: '辭別', meaning: '分手前說再會。', example: '出國前，他一一向親友＿＿。', img: 'farewell.png', options: ['辭別', '浮雲', '清澈', '真摯'] },
      { id: 'v-孤蓬', cloze: true, clozeOptions: ['孤蓬', '大樹', '高山', '石頭'], word: '孤蓬', meaning: '獨自隨風飛的草，比喻一個人出遠門。', example: '他像一株＿＿，獨自到遠方打拚。', img: 'lone-weed.png', options: ['孤蓬', '環繞', '行蹤', '別出心裁'] },
      { id: 'v-萬里征', cloze: true, clozeOptions: ['萬里征', '回家', '睡覺', '散步'], word: '萬里征', meaning: '到非常遙遠的地方去。', example: '詩人說朋友要孤身＿＿＿。', img: 'far-journey.png', options: ['萬里征', '餘暉', '自茲', '橫臥'] },
      { id: 'v-浮雲', cloze: true, clozeOptions: ['浮雲', '石頭', '大樓', '樹根'], word: '浮雲', meaning: '天上隨風移動的白色水氣。', example: '天上的＿＿一下子就飄走了。', img: 'floating-cloud.png', options: ['浮雲', '郭', '蕭蕭', '情景交融'] },
      { id: 'v-故人', cloze: true, clozeOptions: ['故人', '陌生人', '敵人', '路人'], word: '故人', meaning: '老朋友。', example: '多年不見的＿＿突然來拜訪。', img: 'old-friend.png', options: ['故人', '辭別', '重逢', '清澈'] },
      { id: 'v-自茲', cloze: true, clozeOptions: ['自茲', '以前', '昨天', '過去'], word: '自茲', meaning: '從這時候起。', example: '揮手＿＿去，兩人就此分開。', img: 'from-now.png', options: ['自茲', '環繞', '抒發', '孤蓬'] },
      { id: 'v-蕭蕭', cloze: true, clozeOptions: ['蕭蕭', '汪汪', '喵喵', '咩咩'], word: '蕭蕭', meaning: '馬叫的聲音。', example: '遠方傳來＿＿的馬鳴。', img: 'neigh.png', options: ['蕭蕭', '漂泊', '真摯', '萬里征'] },
      { id: 'v-清澈', cloze: true, clozeOptions: ['清澈', '混濁', '骯髒', '烏黑'], word: '清澈', meaning: '水乾淨透明，看得到底。', example: '小溪的水好＿＿，看得到小魚。', img: 'clear-water.png', options: ['清澈', '故人', '行蹤', '餘暉'] },
      { id: 'v-橫臥', cloze: true, clozeOptions: ['橫臥', '飛起', '跳躍', '奔跑'], word: '橫臥', meaning: '像躺著一樣，平平的擺在那裡。', example: '一座長長的山＿＿在城外。', img: 'lying-hills.png', options: ['橫臥', '浮雲', '情誼', '辭別'] },
      { id: 'v-行蹤', cloze: true, clozeOptions: ['行蹤', '名字', '身高', '生日'], word: '行蹤', meaning: '去了哪裡、在哪裡的動向。', example: '這隻野貓＿＿不定，很難找到。', img: 'whereabouts.png', options: ['行蹤', '郭', '自茲', '別出心裁'] },
      { id: 'v-重逢', cloze: true, clozeOptions: ['重逢', '分開', '吵架', '離別'], word: '重逢', meaning: '分開後再見面。', example: '分開十年的姊妹終於＿＿了。', img: 'reunion.png', options: ['重逢', '蕭蕭', '環繞', '真摯'] },
      { id: 'v-抒發', cloze: true, clozeOptions: ['抒發', '藏起', '忘記', '丟掉'], word: '抒發', meaning: '把心裡的感覺說出來。', example: '他寫日記＿＿心裡的煩惱。', img: 'express.png', options: ['抒發', '清澈', '孤蓬', '情景交融'] },
      { id: 'v-漂泊', cloze: true, clozeOptions: ['漂泊', '定居', '回家', '住下'], word: '漂泊', meaning: '到處流浪，沒有固定住處。', example: '他年輕時在外地＿＿了很多年。', img: 'drifting.png', options: ['漂泊', '橫臥', '故人', '餘暉'] },
      { id: 'v-餘暉', cloze: true, clozeOptions: ['餘暉', '月光', '燈光', '星光'], word: '餘暉', meaning: '太陽下山前留下的光。', example: '夕陽的＿＿把海面染成金色。', img: 'sunset-glow.png', options: ['餘暉', '辭別', '行蹤', '萬里征'] },
      { id: 'v-真摯', cloze: true, clozeOptions: ['真摯', '虛假', '冷淡', '敷衍'], word: '真摯', meaning: '誠懇，一點也不假。', example: '他＿＿的道歉讓大家都原諒他。', img: 'sincere.png', options: ['真摯', '重逢', '浮雲', '郭'] },
      { id: 'v-情誼', cloze: true, clozeOptions: ['情誼', '仇恨', '爭吵', '誤會'], word: '情誼', meaning: '朋友之間的交好和關心。', example: '我們從小一起長大，＿＿很深厚。', img: 'friendship.png', options: ['情誼', '漂泊', '自茲', '抒發'] },
      { id: 'v-別出心裁', cloze: true, clozeOptions: ['別出心裁', '一模一樣', '照抄別人', '老套無趣'], word: '別出心裁', meaning: '想法獨特，很有新意。', example: '她的作品＿＿＿＿，得到第一名。', img: 'creative.png', options: ['別出心裁', '蕭蕭', '清澈', '環繞'] },
      { id: 'v-情景交融', cloze: true, clozeOptions: ['情景交融', '毫無感情', '空洞無物', '雜亂無章'], word: '情景交融', meaning: '心裡的感受和眼前的山水合在一起。', example: '這首詩寫得＿＿＿＿，讓人好感動。', img: 'blend.png', options: ['情景交融', '橫臥', '真摯', '行蹤'] }
    ],
    charwords: [
      { id: 'cw-郭', char: '郭', img: 'cw-old-wall.png', charMeaning: '外城。', word: '城郭', meaning: '古代城外的城牆，也指城市。', example: '古代的＿＿保護著城裡的人。', options: ['城郭', '遠征', '蕭條', '澄澈'] },
      { id: 'cw-征', char: '征', img: 'cw-expedition.png', charMeaning: '走遠路。', word: '遠征', meaning: '到很遠的地方去。', example: '探險隊出發＿＿北極。', options: ['遠征', '辭典', '臥室', '失蹤'] },
      { id: 'cw-茲', char: '茲', img: 'cw-big-meeting.png', charMeaning: '這、此。', word: '茲事體大', meaning: '這件事關係重大。', example: '這件事＿＿＿＿，要好好商量。', options: ['茲事體大', '城郭', '相逢', '抒情'] },
      { id: 'cw-蕭', char: '蕭', img: 'cw-empty-street.png', charMeaning: '冷清。', word: '蕭條', meaning: '冷冷清清，沒有生氣。', example: '颱風過後，街上一片＿＿。', options: ['蕭條', '停泊', '春暉', '摯友'] },
      { id: 'cw-澈', char: '澈', img: 'cw-mirror-lake.png', charMeaning: '水清。', word: '澄澈', meaning: '水很清，可以看到底。', example: '湖水＿＿得像一面鏡子。', options: ['澄澈', '友誼', '圍繞', '遠征'] },
      { id: 'cw-辭', char: '辭', img: 'cw-dictionary.png', charMeaning: '字詞。', word: '辭典', meaning: '收集字詞、說明意思的書。', example: '遇到不會的詞，可以查＿＿。', options: ['辭典', '蕭條', '臥室', '相逢'] },
      { id: 'cw-臥', char: '臥', img: 'cw-bedroom.png', charMeaning: '躺下。', word: '臥室', meaning: '睡覺的房間。', example: '我的＿＿有一扇大窗戶。', options: ['臥室', '失蹤', '抒情', '城郭'] },
      { id: 'cw-蹤', char: '蹤', img: 'cw-cat-home.png', charMeaning: '腳印、去向。', word: '失蹤', meaning: '找不到人或動物在哪裡。', example: '小貓＿＿了三天，終於回家了。', options: ['失蹤', '停泊', '澄澈', '遠征'] },
      { id: 'cw-逢', char: '逢', img: 'cw-station-meet.png', charMeaning: '遇見。', word: '相逢', meaning: '彼此遇見。', example: '兩個老朋友在車站＿＿。', options: ['相逢', '春暉', '辭典', '摯友'] },
      { id: 'cw-抒', char: '抒', img: 'cw-soft-song.png', charMeaning: '說出心裡的話。', word: '抒情', meaning: '表達心中的感情。', example: '這首歌很＿＿，聽了讓人好感動。', options: ['抒情', '友誼', '蕭條', '圍繞'] },
      { id: 'cw-泊', char: '泊', img: 'cw-harbor.png', charMeaning: '船停靠。', word: '停泊', meaning: '船靠在岸邊停下來。', example: '港口＿＿著許多漁船。', options: ['停泊', '臥室', '茲事體大', '相逢'] },
      { id: 'cw-暉', char: '暉', img: 'cw-mother-sun.png', charMeaning: '陽光。', word: '春暉', meaning: '春天的陽光，常比喻母親的愛。', example: '人們常用＿＿比喻母親的愛。', options: ['春暉', '失蹤', '城郭', '抒情'] },
      { id: 'cw-摯', char: '摯', img: 'cw-best-friend.png', charMeaning: '真心誠懇。', word: '摯友', meaning: '感情很好、真心相待的朋友。', example: '他是我從小一起長大的＿＿。', options: ['摯友', '停泊', '遠征', '辭典'] },
      { id: 'cw-誼', char: '誼', img: 'cw-big-tree.png', charMeaning: '朋友的交情。', word: '友誼', meaning: '朋友之間的感情。', example: '我們的＿＿像大樹一樣長長久久。', options: ['友誼', '春暉', '澄澈', '臥室'] },
      { id: 'cw-繞', char: '繞', img: 'cw-story-circle.png', charMeaning: '圍著轉。', word: '圍繞', meaning: '圍在四周。', example: '小朋友＿＿著老師聽故事。', options: ['圍繞', '摯友', '蕭條', '相逢'] }
    ],
    idioms: [
      { id: 'i-萍水相逢', situationImg: 'id-train-friend.png',
        anim: { bg: 'park', a: { a: ['🧒', 25, 62, 12], b: ['👧', 75, 62, 12], hand: ['🤝', 50, 45, 11] },
          s: [['兩個不認識的小孩在公園相遇。', [['in', 'a'], ['in', 'b']]],
            ['他們一起玩了一下午。', [['mv', 'a', 42, 62], ['mv', 'b', 58, 62]]],
            ['分開時握握手，以後不知道還會不會見面。', [['pop', 'hand'], ['out', 'b']]]] },
        idiom: '萍水相逢', char: '逢', meaning: '像水上的浮萍偶然碰在一起，比喻本來不認識的人偶然遇見。', example: '我們雖然萍水相逢，卻聊得很開心。', situation: '兩個不認識的小孩在公園相遇，一起玩了一下午，分開後不知道還會不會見面。',
        fill: { options: ['旅行時遇到的老奶奶和我們＿＿＿＿，卻熱心的幫我們帶路。', '我們是從小一起長大的鄰居，可不是＿＿＿＿。'], clue: '提示：哪一句是說本來不認識、偶然遇見？', explain: '第一句用得對：老奶奶本來不認識我們。第二句從小一起長大，正好相反。' } },
      { id: 'i-不辭辛勞', situationImg: 'id-hard-worker.png',
        anim: {
          fix: { a: { s1: ['🌱', 60, 78, 10], s2: ['🌱', 72, 78, 10], s3: ['🌱', 84, 78, 10] }, s: { 1: [['in', 'man'], ['in', 's1'], ['bow', 'man']], 2: [['bow', 'man'], ['in', 's2'], ['mood', 'man', 'tired']], 3: [['in', 's3'], ['bow', 'man'], ['mood', 'man', 'happy']] } },
          bg: 'farm', a: { man: ['👨‍🌾', 40, 60, 15], sun: ['☀️', 80, 22, 12], sweat: ['💦', 52, 45, 9] },
          s: [['太陽好大，農夫還在田裡工作。', [['pop', 'sun'], ['in', 'man']]],
            ['他滿身大汗也不休息。', [['pop', 'sweat'], ['wig', 'man']]],
            ['一直做到把田都種完。', [['jump', 'man']]]] },
        idiom: '不辭辛勞', char: '辭', meaning: '不怕辛苦和勞累。', example: '志工們不辭辛勞的幫忙清掃海灘。', situation: '太陽好大，農夫滿身大汗也不休息，一直做到把田都種完。',
        fill: { options: ['媽媽每天＿＿＿＿的照顧全家人。', '他一遇到累的事就喊著要休息，一點也不＿＿＿＿。'], clue: '提示：哪一句是說不怕辛苦？', explain: '第一句用得對：媽媽每天辛苦照顧家人。第二句一累就休息，正好相反。' } },
      { id: 'i-各抒己見', situationImg: 'id-class-talk.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 11, 58, 14] }, at: { a: [34, 62], b: [57, 62] }, s: { 1: [['bob', 't']] } },
          bg: 'school', a: { a: ['🧒', 20, 62, 11], b: ['👧', 50, 62, 11], c: ['👦', 80, 62, 11], talk: ['💬', 50, 40, 11] },
          s: [['老師問：「班遊要去哪裡？」', [['in', 'a'], ['in', 'b'], ['in', 'c']]],
            ['每個人都舉手說出自己的想法。', [['jump', 'a'], ['jump', 'b'], ['jump', 'c']]],
            ['大家輪流發言，討論得好熱烈。', [['pop', 'talk']]]] },
        idiom: '各抒己見', char: '抒', meaning: '每個人都說出自己的看法。', example: '開班會時，大家各抒己見，討論得很熱烈。', situation: '老師問班遊要去哪裡，每個人都舉手說出自己的想法。',
        fill: { options: ['討論時，同學們＿＿＿＿，想出好多點子。', '開會時大家都低著頭不說話，沒有人＿＿＿＿。'], clue: '提示：哪一句是說每個人都說出看法？', explain: '第一句用得對：同學們都說出想法。第二句沒人說話，正好相反。' } },
      { id: 'i-淡泊名利', situationImg: 'id-simple-life.png',
        anim: { bg: 'farm', a: { man: ['👴', 40, 60, 15], cup: ['🍵', 60, 62, 10], gold: ['💰', 80, 50, 11] },
          s: [['爺爺住在鄉下，每天種菜喝茶。', [['in', 'man'], ['pop', 'cup']]],
            ['有人送來一大袋錢，請他去當大官。', [['pop', 'gold']]],
            ['爺爺搖搖頭，還是過他簡單的日子。', [['shake', 'man'], ['out', 'gold']]]] },
        idiom: '淡泊名利', char: '泊', meaning: '不在乎名聲和錢財。', example: '這位老畫家淡泊名利，只想專心畫畫。', situation: '有人送錢請爺爺去當大官，爺爺搖搖頭，還是過簡單的日子。',
        fill: { options: ['他＿＿＿＿，把獎金都捐出去了。', '他整天只想出名、賺大錢，一點也不＿＿＿＿。'], clue: '提示：哪一句是說不在乎名聲和錢？', explain: '第一句用得對：他把獎金捐出去。第二句只想出名賺錢，正好相反。' } },
      { id: 'i-臥虎藏龍', situationImg: 'id-hidden-talent.png',
        anim: { bg: 'school', a: { a: ['🧒', 25, 62, 11], b: ['👧', 50, 62, 11], c: ['👦', 75, 62, 11], star: ['⭐', 50, 35, 11] },
          s: [['才藝表演開始了。', [['in', 'a'], ['in', 'b'], ['in', 'c']]],
            ['平常安靜的同學，一上臺就表演得好厲害。', [['jump', 'b'], ['pop', 'star']]],
            ['大家都嚇一跳：原來班上有這麼多高手！', [['wig', 'a'], ['wig', 'c']]]] },
        idiom: '臥虎藏龍', char: '臥', meaning: '躺著的老虎、藏著的龍，比喻有很多沒被發現的人才。', example: '我們班真是臥虎藏龍，每個人都有特別的才藝。', situation: '才藝表演時，平常安靜的同學一上臺就表演得好厲害，原來班上有這麼多高手。',
        fill: { options: ['這個小村莊＿＿＿＿，出了好多厲害的運動員。', '這支球隊沒有一個人會打球，根本不是＿＿＿＿。'], clue: '提示：哪一句是說藏著很多人才？', explain: '第一句用得對：小村莊出了很多人才。第二句沒有人會打球，正好相反。' } },
      { id: 'i-繞梁三日', situationImg: 'id-sweet-song.png',
        anim: { bg: 'room', a: { girl: ['👧', 35, 60, 14], note: ['🎵', 55, 40, 11], boy: ['🧒', 75, 62, 11] },
          s: [['姊姊在家裡唱了一首歌。', [['in', 'girl'], ['pop', 'note']]],
            ['歌聲好聽得不得了。', [['spin', 'note'], ['in', 'boy']]],
            ['過了好幾天，弟弟腦中還一直響著那首歌。', [['mv', 'note', 75, 40], ['wig', 'boy']]]] },
        idiom: '繞梁三日', char: '繞', meaning: '歌聲在屋梁間環繞好幾天，形容歌聲或音樂非常好聽，讓人難忘。', example: '她的歌聲繞梁三日，大家都忘不了。', situation: '姊姊唱了一首好聽的歌，過了好幾天，弟弟腦中還一直響著那首歌。',
        fill: { options: ['音樂會的琴聲＿＿＿＿，我回家後還一直想著。', '那首歌好難聽，聽完馬上就忘了，一點也不＿＿＿＿。'], clue: '提示：哪一句是說音樂好聽到忘不了？', explain: '第一句用得對：琴聲讓人一直想著。第二句馬上就忘了，正好相反。' } }
    ],
    fix: [
      { id: 'fx-郭', char: '郭', wrong: '鍋', sentence: '古城郭外有一條護城河。', options: ['郭', '鍋', '廓'], clue: '這裡是說城外的城牆，想一想，哪一個字的右邊是耳朵旁？', explain: '要改成「郭」。城外的城牆是「城郭」；「鍋」是鍋子的鍋。' },
      { id: 'fx-征', char: '征', wrong: '症', sentence: '軍隊踏上長長的征途。', options: ['征', '症', '正'], clue: '這裡是說走遠路，想一想，哪一個字的左邊是雙人旁？', explain: '要改成「征」。遠行的路是「征途」；「症」是病症的症。' },
      { id: 'fx-茲', char: '茲', wrong: '滋', sentence: '茲將活動辦法說明如下。', options: ['茲', '滋', '慈'], clue: '這裡是說「現在、這時」，想一想，哪一個字的上面是草字頭？', explain: '要改成「茲」。公告開頭的「茲」是「現在」的意思；「滋」是滋味的滋。' },
      { id: 'fx-蕭', char: '蕭', wrong: '簫', sentence: '秋風蕭瑟，樹葉紛紛落下。', options: ['蕭', '簫', '肅'], clue: '這裡是說風聲冷清，想一想，哪一個字的上面是草字頭？', explain: '要改成「蕭」。風聲冷清是「蕭瑟」；「簫」是吹的樂器。' },
      { id: 'fx-澈', char: '澈', wrong: '徹', sentence: '她有一雙清澈的大眼睛。', options: ['澈', '徹', '撤'], clue: '這裡是說乾淨透明，想一想，哪一個字的左邊是三點水？', explain: '要改成「澈」。乾淨透明是「清澈」；「徹」是徹底的徹。' },
      { id: 'fx-辭', char: '辭', wrong: '詞', sentence: '校長在畢業典禮上致辭。', options: ['辭', '詞', '亂'], clue: '這裡是說在典禮上講話，想一想，哪一個字的右邊是「辛」？', explain: '要改成「辭」。在典禮上講話是「致辭」；「詞」是語詞的詞。' },
      { id: 'fx-臥', char: '臥', wrong: '臣', sentence: '小狗臥在門口曬太陽。', options: ['臥', '臣', '堅'], clue: '這裡是說趴下、躺著，想一想，哪一個字的右邊有「人」？', explain: '要改成「臥」。趴著、躺著是「臥」；「臣」是大臣的臣。' },
      { id: 'fx-蹤', char: '蹤', wrong: '縱', sentence: '警察跟蹤可疑的人。', options: ['蹤', '縱', '從'], clue: '這裡是說跟著腳步走，想一想，哪一個字的左邊是足字旁？', explain: '要改成「蹤」。跟著別人走是「跟蹤」；「縱」是縱橫的縱。' },
      { id: 'fx-逢', char: '逢', wrong: '縫', sentence: '每逢過年，我們都回外婆家。', options: ['逢', '縫', '峰'], clue: '這裡是說遇到，想一想，哪一個字的外面是辵字旁？', explain: '要改成「逢」。遇到是「逢」；「縫」是縫衣服的縫。' },
      { id: 'fx-抒', char: '抒', wrong: '舒', sentence: '他用畫畫來抒解壓力。', options: ['抒', '舒', '序'], clue: '這裡是說把壓力放出來，想一想，哪一個字的左邊是提手旁？', explain: '要改成「抒」。把心裡的壓力放出來是「抒解」；「舒」是舒服的舒。' },
      { id: 'fx-泊', char: '泊', wrong: '怕', sentence: '湖泊上有幾隻天鵝。', options: ['泊', '怕', '拍'], clue: '這裡是說一大片水，想一想，哪一個字的左邊是三點水？', explain: '要改成「泊」。一大片水是「湖泊」；「怕」是害怕的怕。' },
      { id: 'fx-暉', char: '暉', wrong: '揮', sentence: '晨暉照亮了整座山谷。', options: ['暉', '揮', '輝'], clue: '這裡是說早上的陽光，想一想，哪一個字的左邊是日字旁？', explain: '要改成「暉」。早上的陽光是「晨暉」；「揮」是揮手的揮。' },
      { id: 'fx-摯', char: '摯', wrong: '執', sentence: '謝謝你摯誠的幫忙。', options: ['摯', '執', '勢'], clue: '這裡是說真心誠懇，想一想，哪一個字的下面是「手」？', explain: '要改成「摯」。真心誠懇是「摯誠」；「執」是執行的執。' },
      { id: 'fx-誼', char: '誼', wrong: '宜', sentence: '兩校舉辦聯誼活動。', options: ['誼', '宜', '宣'], clue: '這裡是說交朋友，想一想，哪一個字的左邊是言字旁？', explain: '要改成「誼」。一起交朋友是「聯誼」；「宜」是便宜的宜。' },
      { id: 'fx-繞', char: '繞', wrong: '燒', sentence: '這條路太擠，我們繞路走。', options: ['繞', '燒', '饒'], clue: '這裡是說走別條路，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「繞」。換別條路走是「繞路」；「燒」是燃燒的燒。' }
    ],
    similar: [
      { id: 's1', meaning: '「遠＿」是到很遠的地方去。', sentence: '登山隊出發遠＿高山。', frame: '遠＿', options: ['征', '症'], answer: '征', clue: '提示：這個字的左邊是雙人旁。', explain: '答案是「征」；「症」是病症的症，外面是病字旁。' },
      { id: 's2', meaning: '「病＿」是生病時身體出現的情形。', sentence: '感冒的病＿是發燒和咳嗽。', frame: '病＿', options: ['症', '征'], answer: '症', clue: '提示：這個字的外面是病字旁。', explain: '答案是「症」；「征」是遠征的征，左邊是雙人旁。' },
      { id: 's3', meaning: '「清＿」是水乾淨透明。', sentence: '山谷裡的泉水很清＿。', frame: '清＿', options: ['澈', '徹'], answer: '澈', clue: '提示：這個字的左邊是三點水。', explain: '答案是「澈」；「徹」是徹底的徹，左邊是雙人旁。' },
      { id: 's4', meaning: '「＿底」是做得完完全全。', sentence: '大掃除要把教室＿底打掃乾淨。', frame: '＿底', options: ['徹', '澈'], answer: '徹', clue: '提示：這個字的左邊是雙人旁。', explain: '答案是「徹」；「澈」是清澈的澈，左邊是三點水。' },
      { id: 's5', meaning: '「＿跡」是走過留下的痕跡。', sentence: '雪地上留下了小鹿的＿跡。', frame: '＿跡', options: ['蹤', '縱'], answer: '蹤', clue: '提示：這個字的左邊是足字旁。', explain: '答案是「蹤」；「縱」是縱橫的縱，左邊是糸字旁。' },
      { id: 's6', meaning: '「放＿」是太隨便，不加管教。', sentence: '不能放＿孩子亂丟垃圾。', frame: '放＿', options: ['縱', '蹤'], answer: '縱', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「縱」；「蹤」是蹤跡的蹤，左邊是足字旁。' },
      { id: 's7', meaning: '「相＿」是彼此遇見。', sentence: '有緣千里來相＿。', frame: '相＿', options: ['逢', '縫'], answer: '逢', clue: '提示：這個字的外面是辵字旁。', explain: '答案是「逢」；「縫」是縫衣服的縫，左邊是糸字旁。' },
      { id: 's8', meaning: '「＿補」是用針線把破洞補好。', sentence: '奶奶幫我＿補破掉的褲子。', frame: '＿補', options: ['縫', '逢'], answer: '縫', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「縫」；「逢」是相逢的逢，外面是辵字旁。' },
      { id: 's9', meaning: '「＿發」是把心裡的感覺說出來。', sentence: '寫詩可以＿發心情。', frame: '＿發', options: ['抒', '舒'], answer: '抒', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「抒」；「舒」是舒服的舒，左邊是「舍」。' },
      { id: 's10', meaning: '「＿服」是身體或心裡感覺很好。', sentence: '泡完熱水澡好＿服。', frame: '＿服', options: ['舒', '抒'], answer: '舒', clue: '提示：這個字的左邊是「舍」。', explain: '答案是「舒」；「抒」是抒發的抒，左邊是提手旁。' },
      { id: 's11', meaning: '「餘＿」是太陽下山前留下的光。', sentence: '夕陽的餘＿灑在湖面上。', frame: '餘＿', options: ['暉', '輝'], answer: '暉', clue: '提示：這個字的左邊是日字旁。', explain: '答案是「暉」；「輝」是光輝的輝，左邊是「光」。' },
      { id: 's12', meaning: '「光＿」是明亮耀眼的光。', sentence: '燈塔發出耀眼的光＿。', frame: '光＿', options: ['輝', '暉'], answer: '輝', clue: '提示：這個字的左邊是「光」。', explain: '答案是「輝」；「暉」是餘暉的暉，左邊是日字旁。' }
    ],
    listen: [
      { id: 'l1', text: '圍在四周。', answer: 0, options: [{ text: '環繞', img: 'surround.png' }, { text: '橫臥', img: 'lying-hills.png' }, { text: '漂泊', img: 'drifting.png' }, { text: '辭別', img: 'farewell.png' }] },
      { id: 'l2', text: '老朋友。', answer: 0, options: [{ text: '故人', img: 'old-friend.png' }, { text: '孤蓬', img: 'lone-weed.png' }, { text: '浮雲', img: 'floating-cloud.png' }, { text: '郭', img: 'outer-wall.png' }] },
      { id: 'l3', text: '馬叫的聲音。', answer: 0, options: [{ text: '蕭蕭', img: 'neigh.png' }, { text: '自茲', img: 'from-now.png' }, { text: '重逢', img: 'reunion.png' }, { text: '餘暉', img: 'sunset-glow.png' }] },
      { id: 'l4', text: '水乾淨透明，看得到底。', answer: 0, options: [{ text: '清澈', img: 'clear-water.png' }, { text: '真摯', img: 'sincere.png' }, { text: '情誼', img: 'friendship.png' }, { text: '行蹤', img: 'whereabouts.png' }] },
      { id: 'l5', text: '分開後再見面。', answer: 0, options: [{ text: '重逢', img: 'reunion.png' }, { text: '辭別', img: 'farewell.png' }, { text: '萬里征', img: 'far-journey.png' }, { text: '抒發', img: 'express.png' }] },
      { id: 'l6', text: '到處流浪，沒有固定住處。', answer: 0, options: [{ text: '漂泊', img: 'drifting.png' }, { text: '環繞', img: 'surround.png' }, { text: '故人', img: 'old-friend.png' }, { text: '清澈', img: 'clear-water.png' }] },
      { id: 'l7', text: '太陽下山前留下的光。', answer: 0, options: [{ text: '餘暉', img: 'sunset-glow.png' }, { text: '浮雲', img: 'floating-cloud.png' }, { text: '蕭蕭', img: 'neigh.png' }, { text: '橫臥', img: 'lying-hills.png' }] },
      { id: 'l8', text: '想法獨特，很有新意。', answer: 0, options: [{ text: '別出心裁', img: 'creative.png' }, { text: '情景交融', img: 'blend.png' }, { text: '真摯', img: 'sincere.png' }, { text: '自茲', img: 'from-now.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '聲音', noun: '誰發出的' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＡ的聲音（詩裡的「蕭蕭班馬鳴」） */
      intro: { example: '蕭蕭的馬鳴', img: 'ph-horse-neigh.png',
        parts: [{ text: '蕭蕭', role: '聲音' }, { text: '的馬鳴', role: '誰發出的' }],
        explain: '用疊字寫出聽到的聲音，再說是誰發出的，讓人好像真的聽到了。' },
      pick: [
        { id: 'ph1', img: 'ph-horse-neigh.png', before: '耳邊傳來', join: '', noun: '的馬鳴', ask: '馬發出什麼聲音', look: '再看看圖片，一匹馬抬起頭長長的叫。', options: ['蕭蕭', '汪汪', '喵喵', '呱呱'], clue: '提示：詩裡寫馬叫用的就是這個詞。', explain: '答案是「蕭蕭」，是「蕭蕭的馬鳴」。' },
        { id: 'ph2', img: 'ph-stream.png', before: '耳邊傳來', join: '', noun: '的流水', ask: '流水發出什麼聲音', look: '再看看圖片，溪水很急的往下沖。', options: ['嘩嘩', '汪汪', '咩咩', '喔喔'], clue: '提示：大量的水流動的聲音。', explain: '答案是「嘩嘩」，是「嘩嘩的流水」。' },
        { id: 'ph3', img: 'ph-leaves.png', before: '耳邊傳來', join: '', noun: '的落葉', ask: '落葉發出什麼聲音', look: '再看看圖片，風吹著滿地的乾樹葉。', options: ['沙沙', '汪汪', '咕咕', '哞哞'], clue: '提示：乾葉子被風吹動的聲音。', explain: '答案是「沙沙」，是「沙沙的落葉」。' },
        { id: 'ph4', img: 'ph-rain-drop.png', before: '耳邊傳來', join: '', noun: '的雨聲', ask: '雨發出什麼聲音', look: '再看看圖片，雨滴一顆顆打在屋簷上。', options: ['滴答', '喵喵', '哞哞', '嘎嘎'], clue: '提示：雨滴一顆顆落下的聲音。', explain: '答案是「滴答」，是「滴答的雨聲」。' },
        { id: 'ph5', img: 'ph-frog.png', before: '耳邊傳來', join: '', noun: '的蛙鳴', ask: '青蛙發出什麼聲音', look: '再看看圖片，池塘邊的青蛙鼓起肚子。', options: ['呱呱', '嘩嘩', '沙沙', '汪汪'], clue: '提示：青蛙的叫聲。', explain: '答案是「呱呱」，是「呱呱的蛙鳴」。' },
        { id: 'ph6', img: 'ph-bell.png', before: '耳邊傳來', join: '', noun: '的鐘聲', ask: '鐘發出什麼聲音', look: '再看看圖片，廟裡的大鐘被敲響。', options: ['噹噹', '呱呱', '汪汪', '咩咩'], clue: '提示：敲鐘的聲音。', explain: '答案是「噹噹」，是「噹噹的鐘聲」。' }
      ],
      say: [],
      /* 第二個短語：顏色＋景物（詩裡的「青山」、「白水」） */
      phrase2: {
        intro: { example: '青山', img: 'pq-green-hill.png',
          parts: [{ text: '青', role: '顏色' }, { text: '山', role: '景物' }],
          explain: '在景物前面加上顏色，讓畫面一下子就鮮明起來。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-green-hill.png', before: '遠方的', join: '', noun: '山', ask: '什麼顏色的山', look: '再看看圖片，山上長滿綠綠的樹。', options: ['青', '白', '紅', '黑'], clue: '提示：長滿樹的山是綠綠的。', explain: '答案是「青」，完整的短語是「青山」。' },
          { id: 'p2-pq2', img: 'pq-white-water.png', before: '城邊的', join: '', noun: '水', ask: '什麼顏色的水', look: '再看看圖片，河水在陽光下閃著白光。', options: ['白', '黑', '紅', '黃'], clue: '提示：清澈的河水閃著亮光。', explain: '答案是「白」，完整的短語是「白水」。' },
          { id: 'p2-pq3', img: 'pq-red-sun.png', before: '傍晚的', join: '', noun: '日', ask: '什麼顏色的太陽', look: '再看看圖片，傍晚的太陽圓圓的。', options: ['紅', '青', '白', '黑'], clue: '提示：夕陽是什麼顏色？', explain: '答案是「紅」，完整的短語是「紅日」。' },
          { id: 'p2-pq4', img: 'pq-blue-sky.png', before: '晴朗的', join: '', noun: '天', ask: '什麼顏色的天空', look: '再看看圖片，天空一朵雲也沒有。', options: ['藍', '黑', '紅', '黃'], clue: '提示：晴天的天空是什麼顏色？', explain: '答案是「藍」，完整的短語是「藍天」。' },
          { id: 'p2-pq5', img: 'pq-yellow-sand.png', before: '沙漠的', join: '', noun: '沙', ask: '什麼顏色的沙', look: '再看看圖片，沙漠一望無際。', options: ['黃', '青', '藍', '黑'], clue: '提示：沙漠的沙是什麼顏色？', explain: '答案是「黃」，完整的短語是「黃沙」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-green-hill.png', parts: ['青', '山'] },
          { id: 'pq2', img: 'pq-white-water.png', parts: ['白', '水'] },
          { id: 'pq3', img: 'pq-red-sun.png', parts: ['紅', '日'] },
          { id: 'pq4', img: 'pq-blue-sky.png', parts: ['藍', '天'] },
          { id: 'pq5', img: 'pq-yellow-sand.png', parts: ['黃', '沙'] }
        ]
      },
      words: [
        { word: '別出心裁', meaning: '想法獨特，很有新意。', img: 'creative.png' },
        { word: '情景交融', meaning: '心裡的感受和眼前的山水合在一起。', img: 'blend.png' }
      ],
      choose: [
        { id: 'pw1', word: '別出心裁', options: ['他用瓶蓋做成一幅畫，真是別出心裁。', '他別出心裁的照著課本抄了一遍。'], clue: '提示：想一想，「別出心裁」是不是有新的點子？', explain: '第一句用得對：用瓶蓋做畫是新點子。照抄就不是別出心裁。' },
        { id: 'pw2', word: '情景交融', options: ['這篇作文把雨天和難過的心情寫在一起，情景交融。', '我情景交融的吃了一碗麵。'], clue: '提示：想一想，「情景交融」是不是把心情和風景寫在一起？', explain: '第一句用得對：雨天配上難過的心情。吃麵說不通。' }
      ],
      make: [
        { id: 'pm1', word: '別出心裁', clue: '提示：想想看，誰想出了很特別的點子？', model: '妹妹別出心裁，用舊報紙做了一件漂亮的衣服。' },
        { id: 'pm2', word: '情景交融', clue: '提示：想想看，哪首詩或哪篇文章把心情和風景寫在一起？', model: '這首詩寫秋天的落葉和思念家人的心情，情景交融。' }
      ]
    },
    pattern: [
      { key: 'jishi', id: 'js', title: '即使……也……', img: 'jishi.png',
        meaning: '就算前面的事情發生了，後面的結果也不會改變。',
        examples: ['即使風景再美，朋友也還是要走。'],
        match: [
          { id: 'pt-js-m1', img: 'pt-rain-school.png', front: '即使下大雨，', options: ['我也會準時到學校。', '我也跟著下起大雨來。', '我也是一場雨。'], clue: '提示：下雨了，結果有沒有改變？', explain: '答案是「我也會準時到學校」：下雨也不會遲到。' },
          { id: 'pt-js-m2', img: 'pt-far-friend.png', front: '即使搬到很遠的地方，', options: ['我們也會常常寫信。', '我們也跟那裡離得很遠。', '我們也是個地方。'], clue: '提示：搬遠了，友情有沒有改變？', explain: '答案是「我們也會常常寫信」：距離遠也不會忘記朋友。' },
          { id: 'pt-js-m3', img: 'pt-fall-up.png', front: '即使跌倒了，', options: ['他也馬上爬起來繼續跑。', '他也就這樣跌倒在地。', '他也變成一塊地板了。'], clue: '提示：跌倒了，他有沒有放棄？', explain: '答案是「他也馬上爬起來繼續跑」：跌倒也不放棄。' }
        ],
        conj: [
          { id: 'pt-js-c1', full: '即使題目很難，他也不放棄。', img: 'pt-hard-math.png', sentence: '＿＿題目很難，他＿不放棄。', options: ['即使……也……', '先……接著……最後……', '除了……還……'], clue: '提示：就算很難，結果還是不放棄。數數看有幾個空格。', explain: '答案是「即使……也……」：題目難，他還是不放棄。' },
          { id: 'pt-js-c2', full: '即使天氣很冷，爺爺也每天去散步。', img: 'pt-cold-walk.png', sentence: '＿＿天氣很冷，爺爺＿每天去散步。', options: ['即使……也……', '先……接著……最後……', '除了……還……'], clue: '提示：就算很冷，爺爺還是去散步。數數看有幾個空格。', explain: '答案是「即使……也……」：天冷也照樣散步。' },
          { id: 'pt-js-c3', full: '即使只是小事，媽媽也會認真聽我說。', img: 'pt-mom-listen.png', sentence: '＿＿只是小事，媽媽＿會認真聽我說。', options: ['即使……也……', '先……接著……最後……', '除了……還……'], clue: '提示：就算是小事，媽媽還是認真聽。數數看有幾個空格。', explain: '答案是「即使……也……」：小事媽媽也認真聽。' }
        ],
        half: [
          { id: 'pt-js-h1', front: '即使比賽輸了，', clue: '提示：輸了，你還會怎麼做？記得要說「也」。', model: '我們也要為對手拍手。' },
          { id: 'pt-js-h2', front: '即使好朋友住得很遠，', clue: '提示：住得遠，你們的友情會怎樣？記得要說「也」。', model: '我們也會在節日互相問候。' }
        ],
        whole: [
          { id: 'pt-js-w1', clue: '提示：先用「即使」說一件不好的事，再用「也」說結果不會改變。', model: '即使功課很多，我也會留時間看書。' }
        ] },
      { key: 'xianjie', id: 'xj', title: '先……接著……最後……', img: 'xianjie.png',
        meaning: '做幾件事有先後順序：用「先」說第一件，「接著」說第二件，「最後」說第三件。',
        examples: ['這首詩先寫山水，接著寫友人遠行，最後寫揮手道別。'],
        match: [
          { id: 'pt-xj-m1', img: 'pt-write-letter.png', front: '寫信時，先寫上稱呼，接著寫想說的話，', options: ['最後寫上自己的名字。', '最後把信紙吃掉。', '最後把筆丟到地上。'], clue: '提示：信寫完了，結尾要寫什麼？', explain: '答案是「最後寫上自己的名字」：照順序把信寫完。' },
          { id: 'pt-xj-m2', img: 'pt-make-tea.png', front: '泡茶時，先燒開水，接著放進茶葉，', options: ['最後倒進熱水。', '最後把茶葉丟掉。', '最後去睡覺。'], clue: '提示：放好茶葉，還要加什麼？', explain: '答案是「最後倒進熱水」：茶就泡好了。' },
          { id: 'pt-xj-m3', img: 'pt-pack-bag.png', front: '出門旅行前，先列清單，接著準備衣服，', options: ['最後把行李箱關好。', '最後把清單吃掉。', '最後把衣服丟掉。'], clue: '提示：東西準備好，最後要怎麼辦？', explain: '答案是「最後把行李箱關好」：就可以出發了。' }
        ],
        conj: [
          { id: 'pt-xj-c1', full: '我們先爬上山頂，接著拍照，最後坐下來吃便當。', img: 'pt-hike-lunch.png', sentence: '我們＿爬上山頂，＿＿拍照，＿＿坐下來吃便當。', options: ['先……接著……最後……', '即使……也……', '除了……還……'], clue: '提示：照順序做了三件事。數數看有幾個空格。', explain: '答案是「先……接著……最後……」：爬山、拍照、吃便當。' },
          { id: 'pt-xj-c2', full: '畫畫時，先打草稿，接著描線，最後塗上顏色。', img: 'pt-draw-steps.png', sentence: '畫畫時，＿打草稿，＿＿描線，＿＿塗上顏色。', options: ['先……接著……最後……', '即使……也……', '除了……還……'], clue: '提示：畫畫有三個步驟。數數看有幾個空格。', explain: '答案是「先……接著……最後……」：打稿、描線、上色。' },
          { id: 'pt-xj-c3', full: '送朋友到車站，我先幫他提行李，接著陪他等車，最後揮手說再見。', img: 'pt-station-bye.png', sentence: '送朋友到車站，我＿幫他提行李，＿＿陪他等車，＿＿揮手說再見。', options: ['先……接著……最後……', '即使……也……', '除了……還……'], clue: '提示：送朋友做了三件事。數數看有幾個空格。', explain: '答案是「先……接著……最後……」：提行李、等車、說再見。' }
        ],
        half: [
          { id: 'pt-xj-h1', front: '做卡片送朋友，我先摺好紙，接著畫圖，', clue: '提示：畫完圖，最後做什麼？記得要說「最後」。', model: '最後寫上祝福的話。' },
          { id: 'pt-xj-h2', front: '洗碗時，先沖掉剩菜，接著抹上洗碗精，', clue: '提示：抹完洗碗精，最後要怎麼做？記得要說「最後」。', model: '最後用清水沖乾淨。' }
        ],
        whole: [
          { id: 'pt-xj-w1', clue: '提示：用「先」、「接著」、「最後」說三件照順序做的事。想想看：你放學後做了哪些事？', model: '我放學後先洗澡，接著寫功課，最後看一本故事書。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把動物、東西或看不見的事物寫得像人一樣，會說話、會做人才會做的事。', example: '語譯把慢慢下山的夕陽寫得像人一樣，也捨不得朋友離開。',
          show: { sentence: '夕陽慢慢走下山，捨不得和我們說再見。', mark: ['捨不得和我們說再見'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '小河一路唱著歌往前跑。', answer: true, mark: ['唱著歌'], clue: '提示：小河會不會像人一樣唱歌？', explain: '是擬人：小河不會唱歌，這句把小河寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '小河往東邊流。', answer: false, clue: '提示：這句話裡的小河，有沒有做人才會做的事？', explain: '不是擬人：河水本來就會流動。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['青山張開手臂擁抱小城。', '小城旁邊有青山。'], mark: ['張開手臂擁抱'], clue: '提示：哪一句的青山會像人一樣擁抱？', explain: '「青山張開手臂擁抱小城」是擬人。' },
            { id: 'rh-pe-p2', options: ['白雲在天上散步。', '天上有白雲。'], mark: ['散步'], clue: '提示：哪一句的白雲像人一樣會散步？', explain: '「白雲在天上散步」是擬人。' },
            { id: 'rh-pe-p3', options: ['馬兒難過的低下頭，不想離開。', '馬兒低著頭吃草。', '馬是棕色的。'], mark: ['難過的', '不想離開'], clue: '提示：哪一句的馬像人一樣會難過、捨不得？', explain: '「馬兒難過的低下頭，不想離開」是擬人。' },
            { id: 'rh-pe-p4', options: ['星星眨著眼睛對我說晚安。', '天上有很多星星。', '星星一閃一閃。'], mark: ['眨著眼睛對我說晚安'], clue: '提示：哪一句的星星像人一樣會說話？', explain: '「星星眨著眼睛對我說晚安」是擬人。' },
            { id: 'rh-pe-p5', options: ['柳樹彎下腰，在河邊梳頭髮。', '河邊有柳樹。', '柳樹長得很高。', '柳葉是綠色的。'], mark: ['彎下腰', '梳頭髮'], clue: '提示：哪一句的柳樹像人一樣會梳頭？', explain: '「柳樹彎下腰，在河邊梳頭髮」是擬人。' },
            { id: 'rh-pe-p6', options: ['風在窗外輕輕的敲門。', '外面在颳風。', '窗戶關著。', '今天風很大。'], mark: ['輕輕的敲門'], clue: '提示：哪一句的風像人一樣會敲門？', explain: '「風在窗外輕輕的敲門」是擬人。' }
          ] },
        { key: 'sound', name: '狀聲詞', meaning: '把聽到的聲音寫出來，讓人好像聽到了聲音。', example: '詩的最後寫「蕭蕭班馬鳴」，用「蕭蕭」寫出馬兒長長的叫聲，讓離別更讓人難過。',
          show: { sentence: '遠方傳來蕭蕭的馬叫聲。', mark: ['蕭蕭'] },
          yesno: [
            { id: 'rh-so-y1', sentence: '小溪嘩啦嘩啦的流過石頭。', answer: true, mark: ['嘩啦嘩啦'], clue: '提示：這句話有沒有把聽到的聲音寫出來？', explain: '是狀聲詞：「嘩啦嘩啦」是溪水的聲音。' },
            { id: 'rh-so-y2', sentence: '小溪流過石頭。', answer: false, clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '不是狀聲詞：這句話沒有寫出聲音。' }
          ],
          pick: [
            { id: 'rh-so-p1', options: ['馬蹄噠噠噠的跑過石板路。', '馬跑過石板路。'], mark: ['噠噠噠'], clue: '提示：哪一句寫出了馬蹄的聲音？', explain: '「噠噠噠」是馬蹄聲，是狀聲詞。' },
            { id: 'rh-so-p2', options: ['樹葉沙沙沙的響。', '樹上有葉子。'], mark: ['沙沙沙'], clue: '提示：哪一句寫出了樹葉的聲音？', explain: '「沙沙沙」是樹葉的聲音，是狀聲詞。' },
            { id: 'rh-so-p3', options: ['寺廟的鐘噹噹噹的響。', '山上有一座寺廟。', '鐘很大。'], mark: ['噹噹噹'], clue: '提示：哪一句寫出了鐘的聲音？', explain: '「噹噹噹」是鐘聲，是狀聲詞。' },
            { id: 'rh-so-p4', options: ['火車轟隆轟隆的開走了。', '火車開走了。', '我在月臺上。'], mark: ['轟隆轟隆'], clue: '提示：哪一句寫出了火車的聲音？', explain: '「轟隆轟隆」是火車聲，是狀聲詞。' },
            { id: 'rh-so-p5', options: ['小雞嘰嘰嘰的跟著媽媽。', '小雞跟著媽媽。', '小雞是黃色的。', '雞媽媽很大。'], mark: ['嘰嘰嘰'], clue: '提示：哪一句寫出了小雞的叫聲？', explain: '「嘰嘰嘰」是小雞的叫聲，是狀聲詞。' },
            { id: 'rh-so-p6', options: ['他咚咚咚的跑上樓梯。', '他跑上樓梯。', '樓梯很長。', '他住在三樓。'], mark: ['咚咚咚'], clue: '提示：哪一句寫出了腳步聲？', explain: '「咚咚咚」是腳步聲，是狀聲詞。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '月亮躲在雲裡，不好意思出來。', answer: '擬人', mark: ['不好意思出來'], clue: '提示：月亮會不會像人一樣害羞？', explain: '答案是「擬人」：把月亮寫得像害羞的人。' },
        { id: 'rh2', sentence: '路燈低著頭，守護晚歸的人。', answer: '擬人', mark: ['低著頭', '守護'], clue: '提示：路燈會不會像人一樣守護別人？', explain: '答案是「擬人」：把路燈寫得像人一樣。' },
        { id: 'rh3', sentence: '雨滴答滴答的打在窗上。', answer: '狀聲詞', mark: ['滴答滴答'], clue: '提示：這句話有沒有把聽到的聲音寫出來？', explain: '答案是「狀聲詞」：「滴答滴答」是雨聲。' },
        { id: 'rh4', sentence: '小狗汪汪的叫個不停。', answer: '狀聲詞', mark: ['汪汪'], clue: '提示：這句話有沒有寫出狗叫的聲音？', explain: '答案是「狀聲詞」：「汪汪」是狗叫聲。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X04 = d; }
})(this);

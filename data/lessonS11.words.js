/* 四下（康軒）第 11 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['離開家鄉很久的「我」', '一位太空人', '一群小學生', '賣月餅的老闆'], paras: [2, 7], why: '文章裡的「我」離開家鄉好多年，在夜裡看著月亮。' },
      { id: 'wh-shi', key: '事', options: ['看著月光，思念家鄉', '去月球旅行', '做月餅', '參加比賽'], paras: [5, 6], why: '「我」睡不著，看見月光，想起了家鄉和家人。' },
      { id: 'wh-time', key: '時', options: ['秋天的夜晚', '夏天的中午', '春天的早上', '冬天的下午'], paras: [4, 8], why: '課文寫的是一個很冷的秋夜，一直寫到深夜。' },
      { id: 'wh-di', key: '地', options: ['房間的床前、窗邊', '海邊', '學校操場', '高山上'], paras: [5, 5], why: '月光穿過窗，灑在床前，「我」起身推開窗看月亮。' },
      { id: 'wh-wu', key: '物', options: ['月亮、月光', '太陽、雨傘', '書包、鉛筆', '汽車、飛機'], paras: [2, 5], why: '整篇文章都圍繞著月亮和月光。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['月亮真的會探頭、會關心人嗎？', '誰才會關心我們？'], why: '作者把月亮寫得像朋友一樣，會探出頭來關心他。' },
      qj: { think: ['最後一段，誰陪著作者？', '有人陪伴，心情會怎麼樣？'], why: '有月亮陪伴，作者的心情平靜下來，就不覺得那麼孤單了。' }
    },
    talkChoices: {
      k1: { good: ['我會想到外婆，因為以前外婆常陪我看月亮。', '我會想到月餅，因為中秋節大家一起吃月餅。'], bad: ['月亮有圓也有彎，彎彎的樣子很像一艘小船。', '我晚上九點睡覺，因為明天要很早起床上學。'], why: '題目問看月亮想到什麼、為什麼。「很像一艘小船」只說樣子，沒有說原因；「九點睡覺」和月亮沒有關係。' },
      k2: { good: ['我最想念媽媽煮的湯，因為喝了身體暖暖的。', '我最想念我的小狗，因為牠每天都陪我玩。'], bad: ['我離開家很久的時候，是去阿姨家過暑假。', '我家住在三樓，因為爸爸覺得爬樓梯很健康。'], why: '題目問最想念家裡的什麼。「去阿姨家」只說離開的事；「住在三樓」沒有說想念什麼。' }
    },
    hanzi: [
      { id: 'h-皎', combo: { layout: 'lr', parts: [['白', 'm', '白色'], ['交', 's', '']] }, char: '皎', zhuyin: 'ㄐㄧㄠˇ', radical: '白', strokes: 11, words: ['皎潔', '皎月'], say: '皎，皎月的皎', cloze: '＿月', img: 'bright-moon.png', options: ['皎', '校', '較', '咬'], clue: '這個字的左邊是「白」，右邊是「交」。', explain: '答案是「皎」；「校」的左邊是木字旁，「較」的左邊是車字旁，「咬」的左邊是口字旁。', parts: ['白', '交'], story: '左邊是白，右邊的「交」念起來有點像這個字。月光又白又亮，就是「皎」。', sentence: '一輪皎月掛在天空。', build: { layout: 'lr', show: ['？', '交'], answer: '白', options: ['白', '木', '車', '口'], clue: '想一想：月光很亮，左邊放什麼部首？' } },
      { id: 'h-瘦', combo: { type: '形聲字', pict: '外面是病字旁，跟生病有關；裡面的「叟」念起來有點像這個字。生病的人常常變得不胖，就是「瘦」。' }, char: '瘦', zhuyin: 'ㄕㄡˋ', radical: '疒', strokes: 15, words: ['時胖時瘦', '瘦小'], say: '瘦，瘦小的瘦', cloze: '＿小', img: 'moon-phases.png', options: ['瘦', '搜', '嫂', '艘'], clue: '這個字的外面是病字旁，裡面是「叟」。', explain: '答案是「瘦」；「搜」的左邊是提手旁，「嫂」的左邊是女字旁，「艘」的左邊是舟字旁。', parts: ['疒', '叟'], story: '外面是病字旁，裡面念起來有點像這個字。身上的肉很少，就是「瘦」。', sentence: '那隻小貓又瘦又小。' },
      { id: 'h-嫦', combo: { layout: 'lr', parts: [['女', 'm', '女子'], ['常', 's', '']] }, char: '嫦', zhuyin: 'ㄔㄤˊ', radical: '女', strokes: 14, words: ['嫦娥', '嫦娥奔月'], say: '嫦，嫦娥奔月的嫦', cloze: '＿娥奔月', img: 'moon-lady.png', options: ['嫦', '常', '裳', '嘗'], clue: '這個字的左邊是女字旁，右邊是「常」。', explain: '答案是「嫦」；「常」的左邊沒有東西，「裳」的下面是「衣」，「嘗」的下面是「旨」。', parts: ['女', '常'], story: '左邊是女字旁，右邊的「常」念起來像這個字。只用在月亮仙子的名字裡。', sentence: '奶奶說了嫦娥奔月的故事。', build: { layout: 'lr', show: ['？', '常'], answer: '女', options: ['女', '亻', '口', '扌'], clue: '想一想：月亮上的仙子，左邊放什麼部首？' } },
      { id: 'h-娥', combo: { layout: 'lr', parts: [['女', 'm', '女子'], ['我', 's', '']] }, char: '娥', zhuyin: 'ㄜˊ', radical: '女', strokes: 10, words: ['嫦娥', '娥眉'], say: '娥，嫦娥的娥', cloze: '嫦＿', img: 'cw-eyebrows.png', options: ['娥', '俄', '餓', '鵝'], clue: '這個字的左邊是女字旁，右邊是「我」。', explain: '答案是「娥」；「俄」的左邊是人字旁，「餓」的左邊是食字旁，「鵝」的右邊是「鳥」。', parts: ['女', '我'], story: '左邊是女字旁，右邊的「我」念起來有點像這個字。古時候用來說美麗的女子。', sentence: '傳說嫦娥住在月亮上。', build: { layout: 'lr', show: ['？', '我'], answer: '女', options: ['女', '亻', '食', '鳥'], clue: '想一想：這是美麗的仙子，左邊放什麼部首？' } },
      { id: 'h-搗', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['島', 's', '']] }, char: '搗', zhuyin: 'ㄉㄠˇ', radical: '手', strokes: 13, words: ['搗藥', '搗蛋'], say: '搗，搗蛋的搗', cloze: '＿蛋', img: 'pound-herbs.png', options: ['搗', '島', '鳥', '倒'], clue: '這個字的左邊是提手旁，右邊是「島」。', explain: '答案是「搗」；「島」的左邊沒有東西，「鳥」的下面是四點，「倒」的左邊是人字旁。', parts: ['扌', '島'], story: '左邊是提手旁，右邊的「島」念起來有點像這個字。用手拿著棍子一下一下的敲，就是「搗」；調皮亂來叫「搗蛋」。', sentence: '弟弟很愛搗蛋。', build: { layout: 'lr', show: ['？', '島'], answer: '扌', options: ['扌', '氵', '木', '口'], clue: '想一想：用手拿棍子一直敲，左邊放什麼部首？' } },
      { id: 'h-吳', combo: { layout: 'tb', parts: [['口', 'm', '嘴巴'], ['夨', 's', '']] }, char: '吳', zhuyin: 'ㄨˊ', radical: '口', strokes: 7, words: ['吳剛', '姓吳'], say: '吳，姓吳的吳', cloze: '姓＿', img: 'wu-gang.png', options: ['吳', '誤', '娛', '蜈'], clue: '這個字的上面是「口」，下面像一個歪著頭的人。', explain: '答案是「吳」；「誤」的左邊是言字旁，「娛」的左邊是女字旁，「蜈」的左邊是虫字旁。', parts: ['口', '夨'], story: '上面是口，下面像一個歪著頭的人，大聲說話的樣子。現在常常當作姓。', sentence: '我們班的老師姓吳。' },
      { id: 'h-霜', combo: { layout: 'tb', parts: [['雨', 'm', '天氣'], ['相', 's', '']] }, char: '霜', zhuyin: 'ㄕㄨㄤ', radical: '雨', strokes: 17, words: ['冰霜', '霜淇淋'], say: '霜，霜淇淋的霜', cloze: '＿淇淋', img: 'frost.png', options: ['霜', '箱', '想', '廂'], clue: '這個字的上面是雨字頭，下面是「相」。', explain: '答案是「霜」；「箱」的上面是竹字頭，「想」的下面是「心」，「廂」的外面是「厂」。', parts: ['雨', '相'], story: '上面是雨字頭，和天氣有關，下面的「相」念起來有點像這個字。很冷的早上，地上結的白色小冰粒，就是「霜」。', sentence: '我最喜歡吃巧克力霜淇淋。', build: { layout: 'tb', show: ['？', '相'], answer: '雨', options: ['雨', '竹', '艹', '宀'], clue: '想一想：天氣冷結成的白色冰粒，上面放什麼部首？' } },
      { id: 'h-映', combo: { layout: 'lr', parts: [['日', 'm', '太陽'], ['央', 's', '']] }, char: '映', zhuyin: 'ㄧㄥˋ', radical: '日', strokes: 9, words: ['映照', '反映'], say: '映，反映的映', cloze: '反＿', img: 'moon-shine.png', options: ['映', '央', '英', '秧'], clue: '這個字的左邊是日字旁，右邊是「央」。', explain: '答案是「映」；「央」的左邊沒有東西，「英」的上面是草字頭，「秧」的左邊是禾字旁。', parts: ['日', '央'], story: '左邊是日字旁，右邊的「央」念起來有點像這個字。陽光照過來，影子或亮光出現在東西上，就是「映」。', sentence: '同學向老師反映教室太熱。', build: { layout: 'lr', show: ['？', '央'], answer: '日', options: ['日', '目', '木', '艹'], clue: '想一想：光線照過來，左邊放什麼部首？' } },
      { id: 'h-勾', combo: { type: '會意字', pict: '外面的「勹」像彎彎的手臂，裡面一個小小的「厶」，像彎起來的鉤子。' }, char: '勾', zhuyin: 'ㄍㄡ', radical: '勹', strokes: 4, words: ['勾起', '打勾'], say: '勾，打勾的勾', cloze: '打＿', img: 'recall.png', options: ['勾', '勺', '句', '匀'], clue: '這個字的外面是「勹」，裡面是「厶」。', explain: '答案是「勾」；「勺」的裡面是一點，「句」的裡面是「口」，「匀」的裡面是兩橫。', parts: ['勹', '厶'], story: '像一個彎彎的鉤子。把東西鉤過來叫「勾」，把記憶鉤出來叫「勾起」；答對了在旁邊畫一個✓，叫「打勾」。', sentence: '老師在我的考卷上打勾。' },
      { id: 'h-浮', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['孚', 's', '']] }, char: '浮', zhuyin: 'ㄈㄨˊ', radical: '水', strokes: 10, words: ['浮現', '漂浮'], say: '浮，漂浮的浮', cloze: '漂＿', img: 'memory.png', options: ['浮', '俘', '孵', '淨'], clue: '這個字的左邊是三點水，右邊是「孚」。', explain: '答案是「浮」；「俘」的左邊是人字旁，「孵」的右邊是「卵」，「淨」的右邊是「爭」。', parts: ['氵', '孚'], story: '左邊是三點水，右邊的「孚」念起來有點像這個字。東西在水面上不會沉下去，就是「浮」。', sentence: '樹葉漂浮在水面上。', build: { layout: 'lr', show: ['？', '孚'], answer: '氵', options: ['氵', '亻', '扌', '木'], clue: '想一想：東西漂在水面上，左邊放什麼部首？' } },
      { id: 'h-盞', combo: { layout: 'tb', parts: [['戔', 's', ''], ['皿', 'm', '器皿']] }, char: '盞', zhuyin: 'ㄓㄢˇ', radical: '皿', strokes: 13, words: ['一盞盞', '一盞燈'], say: '盞，一盞燈的盞', cloze: '一＿燈', img: 'lanterns.png', options: ['盞', '殘', '錢', '淺'], clue: '這個字的上面是「戔」，下面是「皿」。', explain: '答案是「盞」；「殘」的左邊是「歹」，「錢」的左邊是金字旁，「淺」的左邊是三點水。', parts: ['戔', '皿'], story: '下面的「皿」是碗盤，上面的「戔」念起來有點像這個字。古時候點燈用的小碗叫「盞」，現在數燈也用「盞」。', sentence: '書桌上有一盞檯燈。', build: { layout: 'tb', show: ['戔', '？'], answer: '皿', options: ['皿', '貝', '金', '心'], clue: '想一想：古時候盛油點燈的小碗，下面放什麼部首？' } },
      { id: 'h-否', combo: { layout: 'tb', parts: [['不', 'm', '不要'], ['口', 'm', '嘴巴']] }, char: '否', zhuyin: 'ㄈㄡˇ', radical: '口', strokes: 7, words: ['是否', '否認'], say: '否，否認的否', cloze: '＿認', img: 'whether.png', options: ['否', '杏', '吞', '呆'], clue: '這個字的上面是「不」，下面是「口」。', explain: '答案是「否」；「杏」的上面是「木」，「吞」的上面是「天」，「呆」的上面是「口」。', parts: ['不', '口'], story: '上面是「不」，下面是「口」。嘴巴說「不是」，就是「否」。', sentence: '他否認自己打破了花瓶。' },
      { id: 'h-舊', combo: { layout: 'tb', parts: [['萑', 's', ''], ['臼', 'm', '']] }, char: '舊', zhuyin: 'ㄐㄧㄡˋ', radical: '臼', strokes: 18, words: ['依舊', '舊書'], say: '舊，舊書的舊', cloze: '＿書', img: 'same-as-before.png', options: ['舊', '舅', '售', '確'], clue: '這個字的上面是「萑」，下面是「臼」。', explain: '答案是「舊」；「舅」的下面是「男」，「售」的下面是「口」，「確」的左邊是石字旁。', parts: ['萑', '臼'], story: '很久以前是一種鳥的名字，後來借來說時間久、不新的東西，就是「舊」。', sentence: '我把舊書送給學弟。' },
      { id: 'h-淚', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['戾', 's', '']] }, char: '淚', zhuyin: 'ㄌㄟˋ', radical: '水', strokes: 11, words: ['淚水', '眼淚'], say: '淚，眼淚的淚', cloze: '眼＿', img: 'tears.png', options: ['淚', '戾', '浪', '唳'], clue: '這個字的左邊是三點水，右邊是「戾」。', explain: '答案是「淚」；「戾」的左邊沒有東西，「浪」的右邊是「良」，「唳」的左邊是口字旁。', parts: ['氵', '戾'], story: '左邊是三點水，右邊的「戾」念起來有點像這個字。哭的時候從眼睛流出來的，就是「淚」。', sentence: '她感動得流下眼淚。', build: { layout: 'lr', show: ['？', '戾'], answer: '氵', options: ['氵', '扌', '亻', '口'], clue: '想一想：哭的時候流出來的，左邊放什麼部首？' } },
      { id: 'h-孤', combo: { layout: 'lr', parts: [['子', 'm', '孩子'], ['瓜', 's', '']] }, char: '孤', zhuyin: 'ㄍㄨ', radical: '子', strokes: 8, words: ['孤單', '孤兒'], say: '孤，孤兒的孤', cloze: '＿兒', img: 'lonely.png', options: ['孤', '狐', '弧', '瓜'], clue: '這個字的左邊是子字旁，右邊是「瓜」。', explain: '答案是「孤」；「狐」的左邊是犬字旁，「弧」的左邊是弓字旁，「瓜」的左邊沒有東西。', parts: ['子', '瓜'], story: '左邊是子字旁，右邊的「瓜」念起來有點像這個字。沒有爸媽照顧的小孩叫「孤兒」，只有自己一個人叫「孤單」。', sentence: '這位阿姨收養了一個孤兒。', build: { layout: 'lr', show: ['？', '瓜'], answer: '子', options: ['子', '犭', '弓', '木'], clue: '想一想：沒有爸媽照顧的小孩，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-皎潔', cloze: true, clozeOptions: ['皎潔', '漆黑', '骯髒', '昏暗'], word: '皎潔', meaning: '月亮又白又亮。', example: '中秋節的月亮又圓又＿＿。', img: 'bright-moon.png', options: ['皎潔', '流浪', '冰霜', '漫步'] },
      { id: 'v-時胖時瘦', cloze: true, clozeOptions: ['時胖時瘦', '一直很圓', '從不改變', '永遠一樣'], word: '時胖時瘦', meaning: '一下子大，一下子小，變來變去。', example: '天上的月亮＿＿＿＿，每天都不太一樣。', img: 'moon-phases.png', options: ['時胖時瘦', '孤單', '勾起', '淚水'] },
      { id: 'v-嫦娥', cloze: true, clozeOptions: ['嫦娥', '老虎', '小丑', '超人'], word: '嫦娥', meaning: '傳說中吃了仙藥、飛到月亮上住的仙女。', example: '傳說＿＿和玉兔住在月亮上。', img: 'moon-lady.png', options: ['嫦娥', '映照', '是否', '著迷'] },
      { id: 'v-搗藥', cloze: true, clozeOptions: ['搗藥', '踢球', '游泳', '唱歌'], word: '搗藥', meaning: '用棍子在石碗裡把草本植物壓碎。', example: '傳說玉兔在月亮上不停的＿＿。', img: 'pound-herbs.png', options: ['搗藥', '依舊', '心事', '皎潔'] },
      { id: 'v-吳剛', cloze: true, clozeOptions: ['吳剛', '玉兔', '嫦娥', '神仙'], word: '吳剛', meaning: '傳說在月亮上一直砍桂樹的人。', example: '故事裡的＿＿，每天都在砍那棵桂樹。', img: 'wu-gang.png', options: ['吳剛', '一盞盞', '思念', '翻來覆去'] },
      { id: 'v-著迷', cloze: true, clozeOptions: ['著迷', '討厭', '無聊', '害怕'], word: '著迷', meaning: '非常喜歡，被吸引住了。', example: '弟弟看恐龍書看得好＿＿。', img: 'fascinated.png', options: ['著迷', '浮現', '冰霜', '孤單'] },
      { id: 'v-翻來覆去', cloze: true, clozeOptions: ['翻來覆去', '一動不動', '馬上睡著', '安安穩穩'], word: '翻來覆去', meaning: '躺在床上一直轉身，睡不著。', example: '明天要去旅行，我興奮得＿＿＿＿。', img: 'toss-turn.png', options: ['翻來覆去', '嫦娥', '漫步', '映照'] },
      { id: 'v-心事', cloze: true, clozeOptions: ['心事', '笑話', '午餐', '玩具'], word: '心事', meaning: '讓人掛念、放不下的想法。', example: '姐姐好像有＿＿，一直不說話。', img: 'worries.png', options: ['心事', '時胖時瘦', '流浪', '勾起'] },
      { id: 'v-冰霜', cloze: true, clozeOptions: ['冰霜', '熱湯', '沙子', '火花'], word: '冰霜', meaning: '天冷時在地面結成的白色小晶粒。', example: '寒冷的早上，草地上結了一層＿＿。', img: 'frost.png', options: ['冰霜', '搗藥', '是否', '著迷'] },
      { id: 'v-映照', cloze: true, clozeOptions: ['映照', '遮住', '藏起', '關掉'], word: '映照', meaning: '光線落在東西上，亮了起來。', example: '夕陽＿＿著湖面，閃閃發亮。', img: 'moon-shine.png', options: ['映照', '心事', '吳剛', '淚水'] },
      { id: 'v-勾起', cloze: true, clozeOptions: ['勾起', '忘掉', '擦掉', '丟掉'], word: '勾起', meaning: '讓人回想過去的事情。', example: '這首老歌＿＿了爺爺小時候的回憶。', img: 'recall.png', options: ['勾起', '翻來覆去', '一盞盞', '依舊'] },
      { id: 'v-思念', cloze: true, clozeOptions: ['思念', '討厭', '忘記', '害怕'], word: '思念', meaning: '心裡一直掛著遠方的人或地方。', example: '住在國外的舅舅很＿＿家人。', img: 'miss-home.png', options: ['思念', '皎潔', '冰霜', '漫步'] },
      { id: 'v-浮現', cloze: true, clozeOptions: ['浮現', '消失', '沉沒', '躲藏'], word: '浮現', meaning: '過去的畫面又一次在腦海裡出來。', example: '看到照片，去年的旅行又＿＿在眼前。', img: 'memory.png', options: ['浮現', '孤單', '搗藥', '時胖時瘦'] },
      { id: 'v-一盞盞', cloze: true, clozeOptions: ['一盞盞', '一本本', '一隻隻', '一條條'], word: '一盞盞', meaning: '很多燈排得滿滿的樣子。', example: '元宵節的街上掛滿了＿＿＿燈籠。', img: 'lanterns.png', options: ['一盞盞', '著迷', '思念', '流浪'] },
      { id: 'v-漫步', cloze: true, clozeOptions: ['漫步', '狂奔', '跳躍', '爬行'], word: '漫步', meaning: '隨意慢慢的走。', example: '晚餐後，我們在公園裡＿＿。', img: 'stroll.png', options: ['漫步', '嫦娥', '浮現', '心事'] },
      { id: 'v-是否', cloze: true, clozeOptions: ['是否', '因為', '所以', '而且'], word: '是否', meaning: '有沒有、對不對。', example: '請問你＿＿帶了雨傘？', img: 'whether.png', options: ['是否', '映照', '吳剛', '皎潔'] },
      { id: 'v-依舊', cloze: true, clozeOptions: ['依舊', '完全改變', '不見了', '變新了'], word: '依舊', meaning: '跟以前一樣。', example: '過了十年，老街的樣子＿＿沒變。', img: 'same-as-before.png', options: ['依舊', '勾起', '翻來覆去', '冰霜'] },
      { id: 'v-流浪', cloze: true, clozeOptions: ['流浪', '回家', '住下', '休息'], word: '流浪', meaning: '沒有固定的家，到處漂泊。', example: '路邊有一隻＿＿的小貓。', img: 'wander.png', options: ['流浪', '一盞盞', '著迷', '時胖時瘦'] },
      { id: 'v-淚水', cloze: true, clozeOptions: ['淚水', '汗水', '雨水', '口水'], word: '淚水', meaning: '哭的時候從眼睛流出的液體。', example: '聽到好消息，媽媽流下開心的＿＿。', img: 'tears.png', options: ['淚水', '漫步', '思念', '搗藥'] },
      { id: 'v-孤單', cloze: true, clozeOptions: ['孤單', '熱鬧', '開心', '擁擠'], word: '孤單', meaning: '只有自己一個人，覺得寂寞。', example: '好朋友搬家後，我覺得好＿＿。', img: 'lonely.png', options: ['孤單', '是否', '浮現', '吳剛'] }
    ],
    charwords: [
      { id: 'cw-皎', char: '皎', img: 'cw-full-moon.png', charMeaning: '又白又亮。', word: '皎月', meaning: '又白又亮的月亮。', example: '一輪＿＿掛在夜空中。', options: ['皎月', '瘦小', '搗蛋', '打勾'] },
      { id: 'cw-瘦', char: '瘦', img: 'cw-thin-cat.png', charMeaning: '肉很少。', word: '瘦小', meaning: '身體又瘦又小。', example: '那隻小狗長得很＿＿。', options: ['瘦小', '皎月', '眼淚', '孤兒'] },
      { id: 'cw-嫦', char: '嫦', img: 'cw-fly-moon.png', charMeaning: '月亮仙子的名字。', word: '嫦娥奔月', meaning: '嫦娥吃了仙藥，飛到月亮上的傳說。', example: '中秋節時，老師說了＿＿＿＿的故事。', options: ['嫦娥奔月', '霜淇淋', '吳郭魚', '一盞燈'] },
      { id: 'cw-娥', char: '娥', img: 'cw-eyebrows.png', charMeaning: '美麗的女子。', word: '娥眉', meaning: '女子細長漂亮的眉毛。', example: '畫裡的仙女有一雙彎彎的＿＿。', options: ['娥眉', '漂浮', '反映', '否認'] },
      { id: 'cw-搗', char: '搗', img: 'cw-naughty.png', charMeaning: '調皮亂來。', word: '搗蛋', meaning: '調皮，故意惹麻煩。', example: '上課時不要＿＿。', options: ['搗蛋', '舊書', '打勾', '瘦小'] },
      { id: 'cw-吳', char: '吳', img: 'cw-fish.png', charMeaning: '常常當作姓。', word: '吳郭魚', meaning: '臺灣常見、在淡水裡養的魚。', example: '爸爸釣到一條＿＿＿。', options: ['吳郭魚', '霜淇淋', '一盞燈', '嫦娥奔月'] },
      { id: 'cw-霜', char: '霜', img: 'cw-ice-cream.png', charMeaning: '白色的小冰粒。', word: '霜淇淋', meaning: '軟軟、冰冰涼涼的甜點。', example: '夏天吃一支＿＿＿真涼快。', options: ['霜淇淋', '吳郭魚', '嫦娥奔月', '一盞燈'] },
      { id: 'cw-映', char: '映', img: 'cw-tell-teacher.png', charMeaning: '把情形說出來。', word: '反映', meaning: '把看到的情形告訴別人。', example: '同學向老師＿＿冷氣壞了。', options: ['反映', '眼淚', '孤兒', '搗蛋'] },
      { id: 'cw-勾', char: '勾', img: 'cw-checkmark.png', charMeaning: '畫一個彎彎的記號。', word: '打勾', meaning: '畫一個✓的記號，表示對了或選了。', example: '請在答對的題目旁邊＿＿。', options: ['打勾', '漂浮', '瘦小', '否認'] },
      { id: 'cw-浮', char: '浮', img: 'cw-floating-leaf.png', charMeaning: '在水面上不沉下去。', word: '漂浮', meaning: '在水面或空中飄著。', example: '一片葉子＿＿在池塘上。', options: ['漂浮', '打勾', '舊書', '娥眉'] },
      { id: 'cw-盞', char: '盞', img: 'cw-desk-lamp.png', charMeaning: '數燈的單位。', word: '一盞燈', meaning: '一個燈。', example: '房間裡只開了＿＿＿。', options: ['一盞燈', '霜淇淋', '吳郭魚', '嫦娥奔月'] },
      { id: 'cw-否', char: '否', img: 'cw-deny.png', charMeaning: '不是。', word: '否認', meaning: '說自己沒有做，不承認。', example: '他＿＿吃了蛋糕，可是嘴角還有奶油。', options: ['否認', '反映', '眼淚', '皎月'] },
      { id: 'cw-舊', char: '舊', img: 'cw-old-books.png', charMeaning: '不新的。', word: '舊書', meaning: '用過很久、不新的書。', example: '我把看完的＿＿捐給圖書館。', options: ['舊書', '否認', '漂浮', '搗蛋'] },
      { id: 'cw-淚', char: '淚', img: 'cw-crying.png', charMeaning: '哭時流出來的水。', word: '眼淚', meaning: '哭的時候從眼睛流出來的東西。', example: '妹妹跌倒了，流下＿＿。', options: ['眼淚', '孤兒', '反映', '瘦小'] },
      { id: 'cw-孤', char: '孤', img: 'cw-orphan.png', charMeaning: '只有一個。', word: '孤兒', meaning: '沒有爸爸媽媽照顧的小孩。', example: '這家育幼院照顧很多＿＿。', options: ['孤兒', '眼淚', '皎月', '舊書'] }
    ],
    idioms: [
      { id: 'i-骨瘦如柴', situationImg: 'id-skinny-dog.png',
        anim: { bg: 'park', a: { dog: ['🐕', 40, 62, 14], kid: ['👧', 70, 60, 14], bowl: ['🍖', 55, 70, 11] },
          s: [['路邊有一隻好久沒吃東西的小狗。', [['in', 'dog'], ['shake', 'dog']]],
            ['牠瘦得看得到一根根骨頭。', [['bob', 'dog']]],
            ['小女孩趕快拿食物給牠吃。', [['in', 'kid'], ['pop', 'bowl'], ['jump', 'dog']]]] },
        idiom: '骨瘦如柴', char: '瘦', meaning: '瘦得像一根根木柴一樣，形容非常瘦。', example: '那位老人生病很久，變得骨瘦如柴。', situation: '路邊有一隻好久沒吃東西的小狗，瘦得看得到骨頭。',
        fill: { options: ['這隻流浪貓好幾天沒吃東西，已經＿＿＿＿了。', '小豬每天吃很多，長得圓滾滾，一點也不＿＿＿＿。'], clue: '提示：哪一句是說非常瘦？', explain: '第一句用得對：好幾天沒吃東西，變得很瘦。第二句圓滾滾，正好相反。' } },
      { id: 'i-雪上加霜', situationImg: 'id-worse.png',
        anim: { bg: 'snow', a: { kid: ['😣', 40, 62, 15], rain: ['🌧️', 40, 25, 13], umb: ['☂️', 70, 60, 12] },
          s: [['他忘了帶傘，被雨淋溼了。', [['in', 'kid'], ['pop', 'rain']]],
            ['跑回家時又跌了一跤。', [['fall', 'kid']]],
            ['真是倒楣的事一件接一件。', [['shake', 'kid']]]] },
        idiom: '雪上加霜', char: '霜', meaning: '下雪了又結霜，比喻不好的事接連發生，越來越糟。', example: '他已經感冒了，又摔傷了腳，真是雪上加霜。', situation: '他沒帶傘被雨淋溼，跑回家又跌了一跤，倒楣事一件接一件。',
        fill: { options: ['車子已經沒油了，又爆胎，真是＿＿＿＿。', '他考了一百分，又被老師稱讚，不能說是＿＿＿＿。'], clue: '提示：哪一句是說倒楣的事一件接一件？', explain: '第一句用得對：沒油又爆胎，越來越糟。第二句都是好事，不能用。' } },
      { id: 'i-不置可否', situationImg: 'id-no-answer.png',
        anim: {
          fix: { a: { dog: ['🐶', 30, 26, 9], news: ['📰', 57, 64, 9] }, s: { 1: [['in', 'dog'], ['bob', 'kid']], 2: [['out', 'dog'], ['in', 'news'], ['wig', 'dad']] } },
          bg: 'home', a: { kid: ['🧒', 30, 60, 15], dad: ['👨', 65, 58, 15], q: ['❓', 65, 30, 12] },
          s: [['小明問爸爸：「我可以養小狗嗎？」', [['in', 'kid'], ['in', 'dad']]],
            ['爸爸只是看著報紙。', [['pop', 'q']]],
            ['他沒說好，也沒說不好。', [['wig', 'dad'], ['shake', 'kid']]]] },
        idiom: '不置可否', char: '否', meaning: '不說好，也不說不好，沒有表示意見。', example: '我問他要不要一起去，他不置可否。', situation: '小明問爸爸能不能養小狗，爸爸沒說好，也沒說不好。',
        fill: { options: ['大家問他喜不喜歡這個計畫，他只是笑笑，＿＿＿＿。', '他馬上大聲說：「我非常同意！」一點也不＿＿＿＿。'], clue: '提示：哪一句是沒有表示意見？', explain: '第一句用得對：只是笑笑，沒說好或不好。第二句馬上同意，正好相反。' } },
      { id: 'i-聲淚俱下', situationImg: 'id-crying-story.png',
        anim: {
          fix: { a: { man: ['👴', 40, 60, 15], drop: ['💧', 52, 56, 7] }, s: { 1: [['in', 'man'], ['in', 'kid'], ['mood', 'man', 'sad']], 2: [['in', 'drop'], ['fall', 'drop'], ['shake', 'man'], ['mood', 'man', 'cry']] } },
          bg: 'room', a: { man: ['😭', 40, 60, 15], kid: ['🧒', 70, 62, 13], drop: ['💧', 40, 40, 10] },
          s: [['爺爺說起小時候的戰爭。', [['in', 'man'], ['in', 'kid']]],
            ['他一邊說，一邊流下眼淚。', [['pop', 'drop'], ['fall', 'drop'], ['shake', 'man']]],
            ['大家聽了也很難過。', [['bow', 'kid']]]] },
        idiom: '聲淚俱下', char: '淚', meaning: '一邊說話一邊哭，形容非常傷心激動。', example: '她聲淚俱下的說出自己的遭遇。', situation: '爺爺說起小時候的戰爭，一邊說一邊流下眼淚。',
        fill: { options: ['她＿＿＿＿的說出小狗走失的經過。', '他笑嘻嘻的說了一個笑話，一點也不＿＿＿＿。'], clue: '提示：哪一句是一邊說一邊哭？', explain: '第一句用得對：說到小狗走失，一邊說一邊哭。第二句是笑著說，正好相反。' } },
      { id: 'i-孤陋寡聞', situationImg: 'id-know-little.png',
        anim: { bg: 'room', a: { kid: ['🤔', 40, 60, 15], book: ['📚', 70, 62, 12], globe: ['🌍', 70, 30, 12] },
          s: [['同學們都在聊世界各地的事。', [['pop', 'globe']]],
            ['他從來不看書，什麼都不知道。', [['in', 'kid'], ['shake', 'kid']]],
            ['他決定以後要多看書，多聽多學。', [['pop', 'book'], ['jump', 'kid']]]] },
        idiom: '孤陋寡聞', char: '孤', meaning: '知道的東西很少，見識不廣。', example: '多看書、多旅行，才不會孤陋寡聞。', situation: '同學都在聊世界各地的事，他從不看書，什麼都不知道。',
        fill: { options: ['我從沒聽過這種水果，真是＿＿＿＿。', '他讀了好多書，知道很多事，一點也不＿＿＿＿。'], clue: '提示：哪一句是說知道的東西很少？', explain: '第一句用得對：沒聽過這種水果，見識不夠。第二句知道很多，正好相反。' } },
      { id: 'i-喜新厭舊', situationImg: 'id-new-toy.png',
        anim: { bg: 'room', a: { kid: ['🧒', 40, 60, 15], old: ['🧸', 20, 68, 12], newt: ['🤖', 65, 55, 12] },
          s: [['弟弟有一隻陪他很久的小熊。', [['in', 'kid'], ['pop', 'old']]],
            ['買了新機器人後，他天天玩新的。', [['pop', 'newt'], ['spin', 'newt']]],
            ['舊的小熊被丟在角落。', [['fall', 'old']]]] },
        idiom: '喜新厭舊', char: '舊', meaning: '喜歡新的，討厭舊的，常說人對感情或東西不專一。', example: '不要喜新厭舊，舊玩具也要好好愛惜。', situation: '弟弟有了新機器人，就把陪他很久的小熊丟在角落。',
        fill: { options: ['他一買新衣服，就把舊的丟掉，真是＿＿＿＿。', '奶奶的皮包用了二十年還捨不得換，一點也不＿＿＿＿。'], clue: '提示：哪一句是說喜歡新的、討厭舊的？', explain: '第一句用得對：買了新的就丟舊的。第二句捨不得換，正好相反。' } }
    ],
    fix: [
      { id: 'fx-皎', char: '皎', wrong: '校', sentence: '湖面映著皎潔的月光。', options: ['皎', '校', '較'], clue: '這裡是說又白又亮，想一想，哪一個字的左邊是「白」？', explain: '要改成「皎」。又白又亮是「皎潔」；「校」是學校的校。' },
      { id: 'fx-瘦', char: '瘦', wrong: '搜', sentence: '他生病後變瘦了。', options: ['瘦', '搜', '嫂'], clue: '這裡是說身上的肉變少，想一想，哪一個字的外面是病字旁？', explain: '要改成「瘦」。肉變少是「瘦」；「搜」是搜尋的搜。' },
      { id: 'fx-嫦', char: '嫦', wrong: '常', sentence: '我在書上讀到嫦娥的故事。', options: ['嫦', '常', '裳'], clue: '這裡是說月亮仙子，想一想，哪一個字的左邊是女字旁？', explain: '要改成「嫦」。月亮仙子是「嫦娥」；「常」是常常的常。' },
      { id: 'fx-娥', char: '娥', wrong: '鵝', sentence: '畫裡的嫦娥穿著長長的裙子。', options: ['娥', '鵝', '俄'], clue: '這裡是說月亮仙子，想一想，哪一個字的左邊是女字旁？', explain: '要改成「娥」。月亮仙子是「嫦娥」；「鵝」是天鵝的鵝。' },
      { id: 'fx-搗', char: '搗', wrong: '島', sentence: '小猴子在樹上搗蛋。', options: ['搗', '島', '倒'], clue: '這裡是說調皮亂來，想一想，哪一個字的左邊是提手旁？', explain: '要改成「搗」。調皮亂來是「搗蛋」；「島」是小島的島。' },
      { id: 'fx-吳', char: '吳', wrong: '誤', sentence: '吳伯伯每天早上去爬山。', options: ['吳', '誤', '娛'], clue: '這裡是一個姓，想一想，哪一個字的上面是「口」？', explain: '要改成「吳」。這是姓氏「吳」；「誤」是錯誤的誤。' },
      { id: 'fx-霜', char: '霜', wrong: '箱', sentence: '清晨的窗戶上結了一層霜。', options: ['霜', '箱', '想'], clue: '這裡是說白色的小冰粒，想一想，哪一個字的上面是雨字頭？', explain: '要改成「霜」。白色的小冰粒是「霜」；「箱」是箱子的箱。' },
      { id: 'fx-映', char: '映', wrong: '英', sentence: '山的倒影映在湖裡。', options: ['映', '英', '央'], clue: '這裡是說影子出現在水面，想一想，哪一個字的左邊是日字旁？', explain: '要改成「映」。影子出現在水面是「映」；「英」是英文的英。' },
      { id: 'fx-勾', char: '勾', wrong: '句', sentence: '這首歌勾起我的回憶。', options: ['勾', '句', '勺'], clue: '這裡是說讓人想起來，想一想，哪一個字的裡面是「厶」？', explain: '要改成「勾」。讓人想起來是「勾起」；「句」是句子的句。' },
      { id: 'fx-浮', char: '浮', wrong: '俘', sentence: '天上浮著幾朵白雲。', options: ['浮', '俘', '淨'], clue: '這裡是說飄在上面，想一想，哪一個字的左邊是三點水？', explain: '要改成「浮」。飄在上面是「浮」；「俘」是俘虜的俘。' },
      { id: 'fx-盞', char: '盞', wrong: '錢', sentence: '門口掛著一盞紅燈籠。', options: ['盞', '錢', '淺'], clue: '這裡是數燈的單位，想一想，哪一個字的下面是「皿」？', explain: '要改成「盞」。數燈的單位是「盞」；「錢」是金錢的錢。' },
      { id: 'fx-否', char: '否', wrong: '杏', sentence: '請問明天是否要帶午餐？', options: ['否', '杏', '吞'], clue: '這裡是說是不是，想一想，哪一個字的上面是「不」？', explain: '要改成「否」。是不是是「是否」；「杏」是杏仁的杏。' },
      { id: 'fx-舊', char: '舊', wrong: '舅', sentence: '這件外套雖然舊了，但是很溫暖。', options: ['舊', '舅', '售'], clue: '這裡是說不新的，想一想，哪一個字的下面是「臼」？', explain: '要改成「舊」。不新的是「舊」；「舅」是舅舅的舅。' },
      { id: 'fx-淚', char: '淚', wrong: '浪', sentence: '電影太感人了，我流下了淚。', options: ['淚', '浪', '戾'], clue: '這裡是說哭時流出來的，想一想，哪一個字的右邊是「戾」？', explain: '要改成「淚」。哭時流出來的是「淚」；「浪」是海浪的浪。' },
      { id: 'fx-孤', char: '孤', wrong: '狐', sentence: '他一個人在家，覺得很孤單。', options: ['孤', '狐', '弧'], clue: '這裡是說只有自己一個人，想一想，哪一個字的左邊是子字旁？', explain: '要改成「孤」。只有自己一個人是「孤單」；「狐」是狐狸的狐。' }
    ],
    similar: [
      { id: 's1', meaning: '「白＿」是天冷時地上結的白色冰粒。', sentence: '早上草地上有一層白＿。', frame: '白＿', options: ['霜', '箱'], answer: '霜', clue: '提示：這個字的上面是雨字頭。', explain: '答案是「霜」；「箱」是箱子的箱，上面是竹字頭。' },
      { id: 's2', meaning: '「＿子」是裝東西的方盒。', sentence: '把玩具收進＿子裡。', frame: '＿子', options: ['箱', '霜'], answer: '箱', clue: '提示：這個字的上面是竹字頭。', explain: '答案是「箱」；「霜」是冰霜的霜，上面是雨字頭。' },
      { id: 's3', meaning: '「眼＿」是哭的時候從眼睛流出來的。', sentence: '她擦乾了眼＿。', frame: '眼＿', options: ['淚', '浪'], answer: '淚', clue: '提示：這個字的右邊是「戾」。', explain: '答案是「淚」；「浪」是海浪的浪，右邊是「良」。' },
      { id: 's4', meaning: '「海＿」是大海上一波波的水。', sentence: '海＿拍打著沙灘。', frame: '海＿', options: ['浪', '淚'], answer: '浪', clue: '提示：這個字的右邊是「良」。', explain: '答案是「浪」；「淚」是眼淚的淚，右邊是「戾」。' },
      { id: 's5', meaning: '「＿單」是只有自己一個人。', sentence: '一個人吃飯好＿單。', frame: '＿單', options: ['孤', '狐'], answer: '孤', clue: '提示：這個字的左邊是子字旁。', explain: '答案是「孤」；「狐」是狐狸的狐，左邊是犬字旁。' },
      { id: 's6', meaning: '「＿狸」是一種尾巴蓬鬆的動物。', sentence: '森林裡有一隻＿狸。', frame: '＿狸', options: ['狐', '孤'], answer: '狐', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「狐」；「孤」是孤單的孤，左邊是子字旁。' },
      { id: 's7', meaning: '「＿小」是身體很細很小。', sentence: '這隻小鳥很＿小。', frame: '＿小', options: ['瘦', '搜'], answer: '瘦', clue: '提示：這個字的外面是病字旁。', explain: '答案是「瘦」；「搜」是搜尋的搜，左邊是提手旁。' },
      { id: 's8', meaning: '「＿尋」是到處找。', sentence: '警察在山裡＿尋走失的人。', frame: '＿尋', options: ['搜', '瘦'], answer: '搜', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「搜」；「瘦」是瘦小的瘦，外面是病字旁。' },
      { id: 's9', meaning: '「反＿」是把情形告訴別人。', sentence: '我們向校長反＿意見。', frame: '反＿', options: ['映', '英'], answer: '映', clue: '提示：這個字的左邊是日字旁。', explain: '答案是「映」；「英」是英雄的英，上面是草字頭。' },
      { id: 's10', meaning: '「＿雄」是很勇敢、做了大事的人。', sentence: '消防員是大家的＿雄。', frame: '＿雄', options: ['英', '映'], answer: '英', clue: '提示：這個字的上面是草字頭。', explain: '答案是「英」；「映」是反映的映，左邊是日字旁。' },
      { id: 's11', meaning: '「打＿」是畫一個✓的記號。', sentence: '做完的事就打＿。', frame: '打＿', options: ['勾', '句'], answer: '勾', clue: '提示：這個字的裡面是「厶」。', explain: '答案是「勾」；「句」是句子的句，裡面是「口」。' },
      { id: 's12', meaning: '「＿子」是一段完整的話。', sentence: '請用這個詞造一個＿子。', frame: '＿子', options: ['句', '勾'], answer: '句', clue: '提示：這個字的裡面是「口」。', explain: '答案是「句」；「勾」是打勾的勾，裡面是「厶」。' }
    ],
    listen: [
      { id: 'l1', text: '月亮又白又亮。', answer: 0, options: [{ text: '皎潔', img: 'bright-moon.png' }, { text: '冰霜', img: 'frost.png' }, { text: '映照', img: 'moon-shine.png' }, { text: '孤單', img: 'lonely.png' }] },
      { id: 'l2', text: '非常喜歡，被吸引住了。', answer: 0, options: [{ text: '著迷', img: 'fascinated.png' }, { text: '思念', img: 'miss-home.png' }, { text: '流浪', img: 'wander.png' }, { text: '漫步', img: 'stroll.png' }] },
      { id: 'l3', text: '躺在床上一直轉身，睡不著。', answer: 0, options: [{ text: '翻來覆去', img: 'toss-turn.png' }, { text: '時胖時瘦', img: 'moon-phases.png' }, { text: '搗藥', img: 'pound-herbs.png' }, { text: '依舊', img: 'same-as-before.png' }] },
      { id: 'l4', text: '讓人回想過去的事情。', answer: 0, options: [{ text: '勾起', img: 'recall.png' }, { text: '是否', img: 'whether.png' }, { text: '心事', img: 'worries.png' }, { text: '淚水', img: 'tears.png' }] },
      { id: 'l5', text: '隨意慢慢的走。', answer: 0, options: [{ text: '漫步', img: 'stroll.png' }, { text: '流浪', img: 'wander.png' }, { text: '浮現', img: 'memory.png' }, { text: '嫦娥', img: 'moon-lady.png' }] },
      { id: 'l6', text: '跟以前一樣。', answer: 0, options: [{ text: '依舊', img: 'same-as-before.png' }, { text: '著迷', img: 'fascinated.png' }, { text: '一盞盞', img: 'lanterns.png' }, { text: '吳剛', img: 'wu-gang.png' }] },
      { id: 'l7', text: '沒有固定的家，到處漂泊。', answer: 0, options: [{ text: '流浪', img: 'wander.png' }, { text: '思念', img: 'miss-home.png' }, { text: '皎潔', img: 'bright-moon.png' }, { text: '冰霜', img: 'frost.png' }] },
      { id: 'l8', text: '只有自己一個人，覺得寂寞。', answer: 0, options: [{ text: '孤單', img: 'lonely.png' }, { text: '淚水', img: 'tears.png' }, { text: '勾起', img: 'recall.png' }, { text: '漫步', img: 'stroll.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '（A也A不完）', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的說法，說說看。',
      /* 短語一：A也A不完＋的＋什麼（課文的「數也數不完的心事」，這裡換成自己寫的例子） */
      intro: { example: '數也數不完的星星', img: 'ph-many-stars.png',
        parts: [{ text: '數也數不完', role: '（A也A不完）' }, { text: '的' }, { text: '星星', role: '什麼' }],
        explain: '用「A也A不完」表示多得不得了，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'ph-many-stars.png', before: '', join: '的', noun: '星星', ask: '怎麼樣的星星', look: '再看看圖片，天上的星星多得算不清。', options: ['數也數不完', '吃也吃不完', '寫也寫不完', '說也說不完'], clue: '提示：星星多得怎麼樣？', explain: '答案是「數也數不完」，是「數也數不完的星星」。' },
        { id: 'ph2', img: 'ph-candy.png', before: '', join: '的', noun: '糖果', ask: '怎麼樣的糖果', look: '再看看圖片，桌上的糖果堆得像小山。', options: ['吃也吃不完', '數也數不完', '寫也寫不完', '看也看不完'], clue: '提示：糖果是用來做什麼的？', explain: '答案是「吃也吃不完」，是「吃也吃不完的糖果」。' },
        { id: 'ph3', img: 'ph-homework.png', before: '', join: '的', noun: '作業', ask: '怎麼樣的作業', look: '再看看圖片，桌上的作業疊得好高。', options: ['寫也寫不完', '吃也吃不完', '說也說不完', '玩也玩不完'], clue: '提示：作業要用筆做什麼？', explain: '答案是「寫也寫不完」，是「寫也寫不完的作業」。' },
        { id: 'ph4', img: 'ph-chat.png', before: '', join: '的', noun: '話', ask: '怎麼樣的話', look: '再看看圖片，兩個好朋友一直聊天，停不下來。', options: ['說也說不完', '寫也寫不完', '數也數不完', '吃也吃不完'], clue: '提示：話是用嘴巴做什麼的？', explain: '答案是「說也說不完」，是「說也說不完的話」。' },
        { id: 'ph5', img: 'ph-library.png', before: '', join: '的', noun: '書', ask: '怎麼樣的書', look: '再看看圖片，圖書館裡的書排滿了書架。', options: ['看也看不完', '說也說不完', '玩也玩不完', '吃也吃不完'], clue: '提示：書是用眼睛做什麼的？', explain: '答案是「看也看不完」，是「看也看不完的書」。' },
        { id: 'ph6', img: 'ph-toys.png', before: '', join: '的', noun: '玩具', ask: '怎麼樣的玩具', look: '再看看圖片，房間裡到處都是玩具。', options: ['玩也玩不完', '看也看不完', '寫也寫不完', '數也數不完'], clue: '提示：玩具是用來做什麼的？', explain: '答案是「玩也玩不完」，是「玩也玩不完的玩具」。' }
      ],
      say: [],
      /* 第二個短語：一X又一X＋的＋什麼（課文的「一層又一層的冰霜」） */
      phrase2: {
        intro: { example: '一層又一層的白雪', img: 'pq-snow.png',
          parts: [{ text: '一層又一層', role: '一X又一X' }, { text: '的' }, { text: '白雪', role: '什麼' }],
          explain: '用「一X又一X」表示很多、接連不斷，加上「的」，最後說是什麼東西。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-snow.png', before: '', join: '的', noun: '白雪', ask: '怎麼樣的白雪', look: '再看看圖片，白雪蓋得很厚，疊了好幾層。', options: ['一層又一層', '一棵又一棵', '一座又一座', '一朵又一朵'], clue: '提示：雪疊起來，用什麼量詞？', explain: '答案是「一層又一層」，完整的短語是「一層又一層的白雪」。' },
          { id: 'p2-pq2', img: 'pq-forest.png', before: '', join: '的', noun: '大樹', ask: '怎麼樣的大樹', look: '再看看圖片，森林裡的大樹排得滿滿的。', options: ['一棵又一棵', '一層又一層', '一朵又一朵', '一座又一座'], clue: '提示：樹用什麼量詞？', explain: '答案是「一棵又一棵」，完整的短語是「一棵又一棵的大樹」。' },
          { id: 'p2-pq3', img: 'pq-mountains.png', before: '', join: '的', noun: '高山', ask: '怎麼樣的高山', look: '再看看圖片，遠方的山連在一起，好多座。', options: ['一座又一座', '一棵又一棵', '一層又一層', '一朵又一朵'], clue: '提示：山用什麼量詞？', explain: '答案是「一座又一座」，完整的短語是「一座又一座的高山」。' },
          { id: 'p2-pq4', img: 'pq-clouds.png', before: '', join: '的', noun: '白雲', ask: '怎麼樣的白雲', look: '再看看圖片，天上飄著好多白雲。', options: ['一朵又一朵', '一座又一座', '一棵又一棵', '一層又一層'], clue: '提示：雲用什麼量詞？', explain: '答案是「一朵又一朵」，完整的短語是「一朵又一朵的白雲」。' },
          { id: 'p2-pq5', img: 'pq-questions.png', before: '', join: '的', noun: '問題', ask: '怎麼樣的問題', look: '再看看圖片，小朋友一直舉手發問。', options: ['一個又一個', '一朵又一朵', '一層又一層', '一座又一座'], clue: '提示：問題用什麼量詞？', explain: '答案是「一個又一個」，完整的短語是「一個又一個的問題」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-snow.png', parts: ['一層又一層', '的', '白雪'] },
          { id: 'pq2', img: 'pq-forest.png', parts: ['一棵又一棵', '的', '大樹'] },
          { id: 'pq3', img: 'pq-mountains.png', parts: ['一座又一座', '的', '高山'] },
          { id: 'pq4', img: 'pq-clouds.png', parts: ['一朵又一朵', '的', '白雲'] },
          { id: 'pq5', img: 'pq-questions.png', parts: ['一個又一個', '的', '問題'] }
        ]
      },
      words: [
        { word: '欣賞', meaning: '用心看或聽，覺得很美好。', img: 'admire.png' },
        { word: '陪伴', meaning: '跟在身邊，一起做事。', img: 'company.png' }
      ],
      choose: [
        { id: 'pw1', word: '欣賞', options: ['我們坐在海邊欣賞夕陽。', '我把欣賞放進冰箱。'], clue: '提示：想一想，「欣賞」是不是用心看，覺得很美？', explain: '第一句用得對：用心看夕陽。欣賞不能放進冰箱。' },
        { id: 'pw2', word: '陪伴', options: ['小狗每天陪伴我寫作業。', '我陪伴了一塊石頭吃午餐。'], clue: '提示：想一想，「陪伴」是不是跟在身邊？', explain: '第一句用得對：小狗在身邊陪我。石頭不會吃午餐。' }
      ],
      make: [
        { id: 'pm1', word: '欣賞', clue: '提示：想想看，你喜歡欣賞什麼？', model: '我喜歡在公園欣賞盛開的花朵。' },
        { id: 'pm2', word: '陪伴', clue: '提示：想想看，誰常常陪伴你？', model: '爺爺常常陪伴我去公園散步。' }
      ]
    },
    pattern: [
      { key: 'meidang', id: 'md', title: '每當……，就……', img: 'meidang.png',
        meaning: '用「每當」說出某個時候，「就」說出那時一定會發生的事。',
        examples: ['每當下雨的時候，青蛙就會呱呱叫。'],
        match: [
          { id: 'pt-md-m1', img: 'pt-bell.png', front: '每當下課鐘響，', options: ['同學們就衝到操場玩。', '同學們全部都是鐘。', '天上就會下起大雨。'], clue: '提示：下課鐘響時，同學們會做什麼？', explain: '答案是「同學們就衝到操場玩」：每次下課都會這樣。' },
          { id: 'pt-md-m2', img: 'pt-mid-autumn.png', front: '每當中秋節到了，', options: ['我們家就會一起賞月。', '我們家就變成月亮。', '我們家就會去游泳。'], clue: '提示：中秋節時，家人常常一起做什麼？', explain: '答案是「我們家就會一起賞月」：每年中秋都會這樣。' },
          { id: 'pt-md-m3', img: 'pt-dog-wag.png', front: '每當我回到家，', options: ['小狗就會搖著尾巴跑過來。', '小狗就會變成一隻貓咪。', '小狗就會背起書包上學。'], clue: '提示：你回家時，小狗會怎麼樣？', explain: '答案是「小狗就會搖著尾巴跑過來」：每次回家都會這樣。' }
        ],
        conj: [
          { id: 'pt-md-c1', full: '每當春天來臨，花園裡就開滿了花。', img: 'pt-spring.png', sentence: '＿＿春天來臨，花園裡＿開滿了花。', options: ['每當……就……', '既……也……', '就算……也……'], clue: '提示：前面說某個時候，後面說那時會發生的事。數數看有幾個空格。', explain: '答案是「每當……就……」：每年春天都會開滿花。' },
          { id: 'pt-md-c2', full: '每當我難過的時候，媽媽就會抱抱我。', img: 'pt-hug.png', sentence: '＿＿我難過的時候，媽媽＿會抱抱我。', options: ['每當……就……', '既……也……', '就算……也……'], clue: '提示：前面說某個時候，後面說那時會發生的事。數數看有幾個空格。', explain: '答案是「每當……就……」：每次難過媽媽都會抱我。' },
          { id: 'pt-md-c3', full: '每當看到這張照片，我就想起外婆。', img: 'pt-photo.png', sentence: '＿＿看到這張照片，我＿想起外婆。', options: ['每當……就……', '既……也……', '就算……也……'], clue: '提示：前面說某個時候，後面說那時會發生的事。數數看有幾個空格。', explain: '答案是「每當……就……」：每次看照片都會想起外婆。' }
        ],
        half: [
          { id: 'pt-md-h1', front: '每當放暑假的時候，', clue: '提示：放暑假時，你常常做什麼？記得要說「就」。', model: '我們全家就會去海邊玩。' },
          { id: 'pt-md-h2', front: '每當聽到這首歌，', clue: '提示：聽到這首歌時，你會怎麼樣？記得要說「就」。', model: '我就會跟著一起唱。' }
        ],
        whole: [
          { id: 'pt-md-w1', clue: '提示：先用「每當」說某個時候，再用「就」說那時會發生的事。', model: '每當天氣變冷，奶奶就會幫我織圍巾。' }
        ] },
      { key: 'rang', id: 'rg', title: '……，讓……', img: 'rang.png',
        meaning: '前面的事發生了，就讓後面的情形跟著出現。',
        examples: ['好朋友的一句話，讓我的心情變好了。'],
        match: [
          { id: 'pt-rg-m1', img: 'pt-warm-soup.png', front: '一碗熱熱的湯，', options: ['讓我全身都暖和起來。', '讓熱湯全變成冰塊。', '讓飯桌和椅子飛起來。'], clue: '提示：喝了熱湯，身體覺得怎麼樣？', explain: '答案是「讓我全身都暖和起來」：喝熱湯讓身體變暖。' },
          { id: 'pt-rg-m2', img: 'pt-gift.png', front: '同學送的小禮物，', options: ['讓我開心了一整天。', '讓禮物開口說話。', '讓天空下起大雪。'], clue: '提示：收到禮物，心情會怎麼樣？', explain: '答案是「讓我開心了一整天」：收到禮物讓人開心。' },
          { id: 'pt-rg-m3', img: 'pt-thunder.png', front: '突然的雷聲，', options: ['讓妹妹嚇了一跳。', '讓雷變成彩虹。', '讓書包變重。'], clue: '提示：聽到雷聲，妹妹會怎麼樣？', explain: '答案是「讓妹妹嚇了一跳」：雷聲讓人嚇一跳。' }
        ],
        conj: [
          { id: 'pt-rg-c1', full: '這場大雨，讓操場積滿了水。', img: 'pt-wet-field.png', sentence: '這場大雨，＿操場積滿了水。', options: ['讓', '每當', '就算'], clue: '提示：前面的事發生，帶來後面的情形。數數看有幾個空格。', explain: '答案是「讓」：大雨帶來積水。' },
          { id: 'pt-rg-c2', full: '老師的稱讚，讓他更有信心了。', img: 'pt-praise.png', sentence: '老師的稱讚，＿他更有信心了。', options: ['讓', '每當', '就算'], clue: '提示：前面的事發生，帶來後面的情形。數數看有幾個空格。', explain: '答案是「讓」：稱讚帶來信心。' },
          { id: 'pt-rg-c3', full: '溫柔的月光，讓我想起了家人。', img: 'pt-moon-window.png', sentence: '溫柔的月光，＿我想起了家人。', options: ['讓', '每當', '就算'], clue: '提示：前面的事發生，帶來後面的情形。數數看有幾個空格。', explain: '答案是「讓」：月光帶來對家人的思念。' }
        ],
        half: [
          { id: 'pt-rg-h1', front: '一個溫暖的擁抱，', clue: '提示：被抱抱後，心情會怎麼樣？記得要說「讓」。', model: '讓我覺得好安心。' },
          { id: 'pt-rg-h2', front: '每天早起跑步，', clue: '提示：每天跑步，身體會怎麼樣？記得要說「讓」。', model: '讓我的身體越來越健康。' }
        ],
        whole: [
          { id: 'pt-rg-w1', clue: '提示：先說一件事，再用「讓」說出接著出現的情形。', model: '外婆講的故事，讓我們聽得好入迷。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說月亮「像」白玉做的盤子，小黃花「像」一盞盞小燈。',
          show: { sentence: '彎彎的月亮像一艘小船。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '星星好像天上的鑽石。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把星星比成別的東西？', explain: '是譬喻：把星星比成鑽石。' },
            { id: 'rh-si-y2', sentence: '天上有很多星星。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把星星比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['雲朵像一團棉花糖。', '雲朵是白色的。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「雲朵像一團棉花糖」是譬喻。' },
            { id: 'rh-si-p2', options: ['小河好像一條銀色的絲帶。', '小河的水很清。'], clue: '提示：找找看，哪一句有「好像」？它把小河比成什麼？', explain: '「小河好像一條銀色的絲帶」是譬喻。' },
            { id: 'rh-si-p3', options: ['滿月像一個大圓盤。', '今天是滿月。', '月亮在天上。'], clue: '提示：哪一句有「像」？它把月亮比成什麼？', explain: '「滿月像一個大圓盤」是譬喻。' },
            { id: 'rh-si-p4', options: ['螢火蟲好像會飛的小燈泡。', '螢火蟲會發光。', '夜裡有螢火蟲。'], clue: '提示：哪一句有「好像」？', explain: '「螢火蟲好像會飛的小燈泡」是譬喻。' },
            { id: 'rh-si-p5', options: ['銀河如同一條發光的河流。', '銀河很長。', '我看到銀河。', '銀河在天上。'], clue: '提示：哪一句有「如同」？', explain: '「銀河如同一條發光的河流」是譬喻。' },
            { id: 'rh-si-p6', options: ['落葉像一隻隻蝴蝶飛下來。', '秋天葉子會掉。', '地上有落葉。', '葉子變黃了。'], clue: '提示：哪一句有「像」？它把落葉比成什麼？', explain: '「落葉像一隻隻蝴蝶飛下來」是譬喻。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇，想知道答案。', example: '課文一開始就問讀者喜不喜歡月亮、看著月亮會想到什麼。',
          show: { sentence: '月亮為什麼會跟著我走呢？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道月亮上有什麼嗎？', answer: true, clue: '提示：這句話有沒有用問句，引起別人的好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '月亮上有很多坑洞。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['中秋節為什麼要吃月餅呢？', '中秋節要吃月餅。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「中秋節為什麼要吃月餅呢？」是設問。' },
            { id: 'rh-qu-p2', options: ['你想念過遠方的家人嗎？', '我很想念家人。'], clue: '提示：哪一句有問號，讓人想知道答案？', explain: '「你想念過遠方的家人嗎？」是設問。' },
            { id: 'rh-qu-p3', options: ['星星為什麼會一閃一閃的呢？', '星星很亮。', '星星很多。'], clue: '提示：哪一句是在問問題？', explain: '「星星為什麼會一閃一閃的呢？」是設問。' },
            { id: 'rh-qu-p4', options: ['夜晚的風會帶來什麼消息呢？', '夜晚有風。', '風很涼。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「夜晚的風會帶來什麼消息呢？」是設問。' },
            { id: 'rh-qu-p5', options: ['故鄉的小河還在流嗎？', '故鄉有小河。', '小河很清。', '我在河邊玩。'], clue: '提示：哪一句有問號，讓人想知道答案？', explain: '「故鄉的小河還在流嗎？」是設問。' },
            { id: 'rh-qu-p6', options: ['月亮上真的住著玉兔嗎？', '月亮很圓。', '玉兔很可愛。', '我喜歡月亮。'], clue: '提示：哪一句是在問問題？', explain: '「月亮上真的住著玉兔嗎？」是設問。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '湖面像一面大鏡子。', answer: '譬喻', clue: '提示：找找看，有沒有「像」？把湖面比成什麼？', explain: '答案是「譬喻」：把湖面比成鏡子。' },
        { id: 'rh2', sentence: '路燈好像一排站崗的衛兵。', answer: '譬喻', clue: '提示：找找看，有沒有「好像」？', explain: '答案是「譬喻」：把路燈比成衛兵。' },
        { id: 'rh3', sentence: '你知道月亮為什麼會變形狀嗎？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh4', sentence: '遠方的家人現在在做什麼呢？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句引起好奇。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S11 = d; }
})(this);

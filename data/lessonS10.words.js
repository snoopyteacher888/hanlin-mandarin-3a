/* 四下（康軒）第 10 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['小青蛙、海龜', '小白兔、烏龜', '獅子、老虎', '小鳥、松鼠'], paras: [1, 2], why: '故事裡的主角是住在井底的小青蛙，和從東海來的海龜。' },
      { id: 'wh-shi', key: '事', options: ['小青蛙聽海龜說大海，決定去看海', '小青蛙搬去海龜家', '海龜學會在井裡游泳', '小青蛙參加唱歌比賽'], paras: [4, 5], why: '小青蛙聽了海龜描述的東海，最後踏上去看海的旅程。' },
      { id: 'wh-time', key: '時', options: ['從前，有一天，一直到冬天過後', '昨天晚上', '只有夏天', '只有早上'], paras: [1, 6], why: '故事從「從前」開始，小青蛙一路趕路，經過冬天，又繼續走。' },
      { id: 'wh-di', key: '地', options: ['井邊、去大海的路上', '動物園', '學校', '高山上的雪地'], paras: [2, 5], why: '故事發生在小青蛙的井邊，後來在前往大海的路上。' },
      { id: 'wh-wu', key: '物', options: ['大井、泥水、大海', '書包、鉛筆', '汽車、火車', '蛋糕、餅乾'], paras: [3, 4], why: '課文說到小青蛙的大井、井底的泥水，還有海龜住的大海。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['海龜往井裡看到了什麼？', '看到不喜歡的東西時，人會有什麼表情？'], why: '井底是長滿綠苔的泥水，還有怪味道，海龜覺得不怎麼好，才會皺眉頭。' },
      qj: { think: ['小青蛙年紀大了，還在做什麼？', '就算可能到不了，他為什麼還要去？'], why: '小青蛙不怕辛苦，就算可能到不了，也要試試看，表示他勇敢追求夢想。' }
    },
    talkChoices: {
      k1: { good: ['我會去看海，因為我想親眼看看大海有多大。', '我不會去，因為路太遠，我會先找更多資料。'], bad: ['我覺得大海很大，裡面住著鯨魚和很多魚。', '我喜歡小青蛙，因為牠綠綠的，叫聲很好聽。'], why: '題目問你會不會去看海、為什麼。「住著鯨魚」和「喜歡小青蛙」都沒有說自己去不去。' },
      k2: { good: ['我想學會游泳，我會每個星期去游泳池練習。', '我想當畫家，我會每天練習畫一張圖。'], bad: ['我想當很棒的歌手，站在臺上唱歌給大家聽。', '我昨晚夢到在天上飛，醒來好開心。'], why: '題目要說夢想和怎麼做。「想當很棒的歌手」沒有說怎麼做；「夢到在天上飛」是睡覺的夢，不是想完成的事。' }
    },
    hanzi: [
      { id: 'h-豪', combo: { layout: 'tb', parts: [['高', 's', ''], ['豕', 'm', '豬']] }, char: '豪', zhuyin: 'ㄏㄠˊ', radical: '豕', strokes: 14, words: ['自豪', '豪華'], say: '豪，豪華的豪', cloze: '＿華', img: 'proud.png', options: ['豪', '毫', '壕', '嚎'], clue: '這個字的上面像「高」，下面是「豕」。', explain: '答案是「豪」；「毫」的下面是「毛」，「壕」的左邊是土字旁，「嚎」的左邊是口字旁。', parts: ['高', '豕'], story: '下面的「豕」是豬，上面像「高」，念起來有點像這個字。很久以前指一種毛很長的豬，後來用來說很有氣勢、很得意，像「自豪」。', sentence: '這間飯店布置得很豪華。', build: { layout: 'tb', show: ['高', '？'], answer: '豕', options: ['豕', '毛', '土', '口'], clue: '想一想：和豬有關的部件，下面放哪一個？' } },
      { id: 'h-忽', combo: { layout: 'tb', parts: [['勿', 's', ''], ['心', 'm', '心']] }, char: '忽', zhuyin: 'ㄏㄨ', radical: '心', strokes: 8, words: ['忽然', '忽略'], say: '忽，忽略的忽', cloze: '＿略', img: 'suddenly.png', options: ['忽', '勿', '匆', '惚'], clue: '這個字的上面是「勿」，下面是心。', explain: '答案是「忽」；「勿」的下面沒有東西，「匆」的裡面多了一點，「惚」的左邊是豎心旁。', parts: ['勿', '心'], story: '下面是心，上面的「勿」念起來有點像這個字。心沒放在上面，就會沒注意到，就是「忽略」；也用來說事情來得很快，像「忽然」。', sentence: '寫作業時不要忽略小細節。', build: { layout: 'tb', show: ['勿', '？'], answer: '心', options: ['心', '土', '日', '木'], clue: '想一想：不注意是想法上的事，下面放什麼部首？' } },
      { id: 'h-瞧', combo: { layout: 'lr', parts: [['目', 'm', '眼睛'], ['焦', 's', '']] }, char: '瞧', zhuyin: 'ㄑㄧㄠˊ', radical: '目', strokes: 17, words: ['瞧', '瞧見'], say: '瞧，瞧見的瞧', cloze: '＿見', img: 'peek.png', options: ['瞧', '憔', '樵', '焦'], clue: '這個字的左邊是目字旁，右邊是「焦」。', explain: '答案是「瞧」；「憔」的左邊是豎心旁，「樵」的左邊是木字旁，「焦」的左邊沒有東西。', parts: ['目', '焦'], story: '左邊是目，就是眼睛，右邊的「焦」念起來有點像這個字。用眼睛看，就是「瞧」。', sentence: '我瞧見一隻松鼠跑上樹。', build: { layout: 'lr', show: ['？', '焦'], answer: '目', options: ['目', '忄', '木', '日'], clue: '想一想：看東西要用眼睛，左邊放什麼部首？' } },
      { id: 'h-灘', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['難', 's', '']] }, char: '灘', zhuyin: 'ㄊㄢ', radical: '水', strokes: 22, words: ['一灘灘', '沙灘'], say: '灘，沙灘的灘', cloze: '沙＿', img: 'puddles.png', options: ['灘', '難', '攤', '癱'], clue: '這個字的左邊是三點水，右邊是「難」。', explain: '答案是「灘」；「難」的左邊沒有三點水，「攤」的左邊是提手旁，「癱」的外面是病字旁。', parts: ['氵', '難'], story: '左邊是三點水，右邊的「難」念起來有點像這個字。水邊的沙地叫「沙灘」，地上積的一片水也叫一灘水。', sentence: '我們在沙灘上堆城堡。', build: { layout: 'lr', show: ['？', '難'], answer: '氵', options: ['氵', '扌', '疒', '木'], clue: '想一想：海邊的沙地，左邊放什麼部首？' } },
      { id: 'h-苔', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['台', 's', '']] }, char: '苔', zhuyin: 'ㄊㄞˊ', radical: '艸', strokes: 9, words: ['綠苔', '青苔'], say: '苔，青苔的苔', cloze: '青＿', img: 'moss.png', options: ['苔', '台', '胎', '抬'], clue: '這個字的上面是草字頭，下面是「台」。', explain: '答案是「苔」；「台」的上面沒有草字頭，「胎」的左邊是肉字旁，「抬」的左邊是提手旁。', parts: ['艹', '台'], story: '上面是草字頭，下面的「台」念起來像這個字。長在潮溼石頭上、小小綠綠的植物，就是「苔」。', sentence: '石頭上長滿了青苔，走路要小心。', build: { layout: 'tb', show: ['？', '台'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：它是小小的植物，上面放什麼部首？' } },
      { id: 'h-滾', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['袞', 's', '']] }, char: '滾', zhuyin: 'ㄍㄨㄣˇ', radical: '水', strokes: 14, words: ['打滾', '滾動'], say: '滾，滾動的滾', cloze: '＿動', img: 'roll.png', options: ['滾', '袞', '混', '棍'], clue: '這個字的左邊是三點水，右邊是「袞」。', explain: '答案是「滾」；「袞」的左邊沒有東西，「混」的右邊是「昆」，「棍」的左邊是木字旁。', parts: ['氵', '袞'], story: '左邊是三點水，右邊的「袞」念起來像這個字。大水翻來翻去的樣子是「滾」，球轉著往前跑也叫「滾動」。', sentence: '皮球滾動到桌子底下。', build: { layout: 'lr', show: ['？', '袞'], answer: '氵', options: ['氵', '扌', '木', '亻'], clue: '想一想：大浪翻來翻去，左邊放什麼部首？' } },
      { id: 'h-禁', combo: { layout: 'tb', parts: [['林', 's', ''], ['示', 'm', '神明']] }, char: '禁', zhuyin: 'ㄐㄧㄣˋ', radical: '示', strokes: 13, words: ['禁不住', '禁止'], say: '禁，禁止的禁', cloze: '＿止', img: 'cannot-help.png', options: ['禁', '襟', '林', '楚'], clue: '這個字的上面是「林」，下面是「示」。', explain: '答案是「禁」；「襟」的左邊是衣字旁，「林」的下面沒有東西，「楚」的下面是「疋」。', parts: ['林', '示'], story: '下面的「示」和祭拜神明有關，上面的「林」念起來有點像這個字。神明不准做的事，就是「禁止」。', sentence: '圖書館裡禁止大聲說話。', build: { layout: 'tb', show: ['林', '？'], answer: '示', options: ['示', '木', '心', '土'], clue: '想一想：和祭拜神明有關的部件，下面放哪一個？' } },
      { id: 'h-際', combo: { layout: 'lr', parts: [['阝', 'm', '土山'], ['祭', 's', '']] }, char: '際', zhuyin: 'ㄐㄧˋ', radical: '阜', strokes: 14, words: ['一望無際', '國際'], say: '際，國際的際', cloze: '國＿', img: 'endless-sea.png', options: ['際', '祭', '察', '蔡'], clue: '這個字的左邊是耳朵旁，右邊是「祭」。', explain: '答案是「際」；「祭」的左邊沒有東西，「察」的上面是寶蓋頭，「蔡」的上面是草字頭。', parts: ['阝', '祭'], story: '左邊的「阝」是土山，右邊的「祭」念起來有點像這個字。兩座山碰在一起的地方是邊界，就是「際」；國家和國家之間叫「國際」。', sentence: '機場裡有很多國際航班。', build: { layout: 'lr', show: ['？', '祭'], answer: '阝', options: ['阝', '扌', '木', '宀'], clue: '想一想：兩座土山中間的邊界，左邊放什麼部首？' } },
      { id: 'h-廣', combo: { type: '形聲字', pict: '外面的「广」像一間有屋頂的大房子，裡面的「黃」念起來有點像這個字。很大很大的屋子，後來就是又大又寬的意思。' }, char: '廣', zhuyin: 'ㄍㄨㄤˇ', radical: '广', strokes: 15, words: ['寬廣', '廣場'], say: '廣，廣場的廣', cloze: '＿場', img: 'vast.png', options: ['廣', '黃', '擴', '礦'], clue: '這個字的外面是「广」，裡面是「黃」。', explain: '答案是「廣」；「黃」的外面沒有東西，「擴」的左邊是提手旁，「礦」的左邊是石字旁。', parts: ['广', '黃'], story: '外面的「广」是大房子，裡面的「黃」念起來有點像這個字。又大又寬，就是「廣」。', sentence: '廣場上有很多人在放風箏。' },
      { id: 'h-丈', combo: { type: '會意字', pict: '像一隻手拿著一根長長的尺，表示量長度。古時候十尺是一丈。' }, char: '丈', zhuyin: 'ㄓㄤˋ', radical: '一', strokes: 3, words: ['萬丈', '丈夫'], say: '丈，丈夫的丈', cloze: '＿夫', img: 'very-deep.png', options: ['丈', '文', '支', '大'], clue: '這個字只有三畫，上面一橫，下面像一個斜斜的叉。', explain: '答案是「丈」；「文」的上面有一點，「支」的上面是「十」，「大」沒有斜斜的一點。', parts: ['一', '乂'], story: '像手拿著長尺在量東西。古時候十尺是一丈，「萬丈」就是非常高、非常深；結了婚的男人也叫「丈夫」。', sentence: '阿姨的丈夫是一位醫生。' },
      { id: 'h-災', combo: { layout: 'tb', parts: [['巛', 'm', '大水'], ['火', 'm', '火']] }, char: '災', zhuyin: 'ㄗㄞ', radical: '火', strokes: 7, words: ['水災', '火災'], say: '災，火災的災', cloze: '火＿', img: 'flood.png', options: ['災', '炎', '灰', '巡'], clue: '這個字的上面像三條彎彎的水，下面是「火」。', explain: '答案是「災」；「炎」是兩個火疊在一起，「灰」的上面是「𠂇」，「巡」的外面是「辶」。', parts: ['巛', '火'], story: '上面的「巛」是大水，下面是火。大水和大火都會帶來很大的損害，就是「災」。', sentence: '大家要注意用電，小心火災。' },
      { id: 'h-旱', combo: { layout: 'tb', parts: [['日', 'm', '太陽'], ['干', 's', '']] }, char: '旱', zhuyin: 'ㄏㄢˋ', radical: '日', strokes: 7, words: ['旱災', '乾旱'], say: '旱，乾旱的旱', cloze: '乾＿', img: 'drought.png', options: ['旱', '早', '汗', '桿'], clue: '這個字的上面是「日」，下面是「干」。', explain: '答案是「旱」；「早」的下面是「十」，「汗」的左邊是三點水，「桿」的左邊是木字旁。', parts: ['日', '干'], story: '上面是太陽，下面的「干」念起來有點像這個字。太陽一直曬，很久不下雨，就是「旱」。', sentence: '今年很乾旱，水庫的水快沒了。', build: { layout: 'tb', show: ['？', '干'], answer: '日', options: ['日', '雨', '艹', '口'], clue: '想一想：太陽一直曬，上面放什麼部首？' } },
      { id: 'h-耗', combo: { layout: 'lr', parts: [['耒', 'm', '農具'], ['毛', 's', '']] }, char: '耗', zhuyin: 'ㄏㄠˋ', radical: '耒', strokes: 10, words: ['耗盡', '消耗'], say: '耗，消耗的耗', cloze: '消＿', img: 'used-up.png', options: ['耗', '毛', '耕', '托'], clue: '這個字的左邊是「耒」，右邊是「毛」。', explain: '答案是「耗」；「毛」的左邊沒有東西，「耕」的右邊是「井」，「托」的左邊是提手旁。', parts: ['耒', '毛'], story: '左邊的「耒」是古時候翻土的農具，右邊的「毛」念起來有點像這個字。東西用掉、越來越少，就是「消耗」。', sentence: '跑步會消耗很多體力。', build: { layout: 'lr', show: ['？', '毛'], answer: '耒', options: ['耒', '木', '扌', '禾'], clue: '想一想：古時候翻土的農具，左邊放哪一個？' } },
      { id: 'h-遺', combo: { type: '形聲字', pict: '左下是辵字旁，跟走路有關；裡面是「貴」，念起來有點像這個字。走路時東西掉了，就是「遺失」。' }, char: '遺', zhuyin: 'ㄧˊ', radical: '辵', strokes: 16, words: ['遺憾', '遺失'], say: '遺，遺失的遺', cloze: '＿失', img: 'regret.png', options: ['遺', '貴', '遣', '潰'], clue: '這個字的外面是辵字旁，裡面是「貴」。', explain: '答案是「遺」；「貴」的外面沒有東西，「遣」的裡面不是「貴」，「潰」的左邊是三點水。', parts: ['辶', '貴'], story: '辵字旁跟走路有關，裡面的「貴」念起來有點像這個字。走著走著東西掉了，就是「遺失」；心裡留下可惜的感覺，叫「遺憾」。', sentence: '我遺失了一把雨傘。' },
      { id: 'h-憾', combo: { layout: 'lr', parts: [['忄', 'm', '心'], ['感', 's', '']] }, char: '憾', zhuyin: 'ㄏㄢˋ', radical: '心', strokes: 16, words: ['遺憾', '缺憾'], say: '憾，缺憾的憾', cloze: '缺＿', img: 'cw-broken-vase.png', options: ['憾', '感', '撼', '喊'], clue: '這個字的左邊是豎心旁，右邊是「感」。', explain: '答案是「憾」；「感」的左邊沒有東西，「撼」的左邊是提手旁，「喊」的左邊是口字旁。', parts: ['忄', '感'], story: '左邊是豎心旁，右邊的「感」念起來有點像這個字。心裡覺得可惜、不完美，就是「憾」。', sentence: '花瓶缺了一角，真是一個缺憾。', build: { layout: 'lr', show: ['？', '感'], answer: '忄', options: ['忄', '扌', '口', '亻'], clue: '想一想：可惜是內在的感覺，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-自豪', cloze: true, clozeOptions: ['自豪', '害怕', '難過', '生氣'], word: '自豪', meaning: '覺得很光榮、很得意。', example: '我為自己畫的作品感到＿＿。', img: 'proud.png', options: ['自豪', '旱災', '打滾', '綠苔'] },
      { id: 'v-忽然', cloze: true, clozeOptions: ['忽然', '一直', '慢慢', '永遠'], word: '忽然', meaning: '事情來得很快，沒想到。', example: '天空＿＿下起大雨。', img: 'suddenly.png', options: ['忽然', '寬廣', '萬丈', '遺憾'] },
      { id: 'v-驚呼', cloze: true, clozeOptions: ['驚呼', '睡覺', '吃飯', '散步'], word: '驚呼', meaning: '嚇了一跳而大聲叫出來。', example: '看到流星劃過，大家都＿＿起來。', img: 'exclaim.png', options: ['驚呼', '耗盡', '一灘灘', '自豪'] },
      { id: 'v-訪客', cloze: true, clozeOptions: ['訪客', '小偷', '鬧鐘', '書包'], word: '訪客', meaning: '來家裡看你的人。', example: '門鈴響了，原來是一位＿＿。', img: 'visitor.png', options: ['訪客', '渴望', '水災', '瞧'] },
      { id: 'v-開開眼界', cloze: true, clozeOptions: ['開開眼界', '閉上眼睛', '早點睡覺', '關上大門'], word: '開開眼界', meaning: '看到以前沒看過的東西，增加見識。', example: '去博物館參觀，讓我＿＿＿＿。', img: 'eye-opening.png', options: ['開開眼界', '禁不住', '留意', '旱災'] },
      { id: 'v-瞧', cloze: true, clozeOptions: ['瞧', '吃', '聽', '聞'], word: '瞧', meaning: '看。', example: '你＿，彩虹出來了！', img: 'peek.png', options: ['瞧', '萬丈', '自言自語', '訪客'] },
      { id: 'v-一灘灘', cloze: true, clozeOptions: ['一灘灘', '一朵朵', '一本本', '一隻隻'], word: '一灘灘', meaning: '好幾片積在地上的水。', example: '下過雨後，路上留下＿＿＿的積水。', img: 'puddles.png', options: ['一灘灘', '寬廣', '忽然', '渴望'] },
      { id: 'v-綠苔', cloze: true, clozeOptions: ['綠苔', '白雲', '紅花', '黃沙'], word: '綠苔', meaning: '長在潮溼地方、青青的小植物。', example: '陰暗的牆角長滿了＿＿。', img: 'moss.png', options: ['綠苔', '驚呼', '耗盡', '一望無際'] },
      { id: 'v-留意', cloze: true, clozeOptions: ['留意', '忘記', '丟掉', '不管'], word: '留意', meaning: '把心思放在上面，仔細看。', example: '過馬路時要＿＿來往的車子。', img: 'notice.png', options: ['留意', '水災', '瞧', '自豪'] },
      { id: 'v-打滾', cloze: true, clozeOptions: ['打滾', '站好', '坐直', '排隊'], word: '打滾', meaning: '躺在地上翻來翻去。', example: '小狗在草地上開心的＿＿。', img: 'roll.png', options: ['打滾', '遺憾', '開開眼界', '綠苔'] },
      { id: 'v-禁不住', cloze: true, clozeOptions: ['禁不住', '不想', '不敢', '不必'], word: '禁不住', meaning: '沒辦法控制自己。', example: '聽到好笑的故事，我＿＿＿笑出聲來。', img: 'cannot-help.png', options: ['禁不住', '一灘灘', '訪客', '寬廣'] },
      { id: 'v-一望無際', cloze: true, clozeOptions: ['一望無際', '小小一塊', '窄窄一條', '看得到頭'], word: '一望無際', meaning: '大得看不到邊。', example: '站在海邊，眼前是＿＿＿＿的大海。', img: 'endless-sea.png', options: ['一望無際', '打滾', '驚呼', '耗盡'] },
      { id: 'v-寬廣', cloze: true, clozeOptions: ['寬廣', '狹窄', '擁擠', '矮小'], word: '寬廣', meaning: '又大又遼闊。', example: '牛群在＿＿的草原上吃草。', img: 'vast.png', options: ['寬廣', '自言自語', '留意', '忽然'] },
      { id: 'v-萬丈', cloze: true, clozeOptions: ['萬丈', '一寸', '一點', '幾步'], word: '萬丈', meaning: '形容非常高或非常深。', example: '山谷有＿＿深，往下看讓人害怕。', img: 'very-deep.png', options: ['萬丈', '旱災', '禁不住', '自豪'] },
      { id: 'v-水災', cloze: true, clozeOptions: ['水災', '豐收', '晴天', '彩虹'], word: '水災', meaning: '雨下太多，洪流淹沒房子和田地。', example: '連續下了好幾天大雨，村子發生＿＿。', img: 'flood.png', options: ['水災', '綠苔', '一望無際', '瞧'] },
      { id: 'v-旱災', cloze: true, clozeOptions: ['旱災', '大雨', '颱風', '下雪'], word: '旱災', meaning: '很久沒下雨，土地乾裂，作物枯死。', example: '那裡鬧＿＿，農夫種的菜都枯死了。', img: 'drought.png', options: ['旱災', '渴望', '打滾', '訪客'] },
      { id: 'v-渴望', cloze: true, clozeOptions: ['渴望', '討厭', '拒絕', '害怕'], word: '渴望', meaning: '心裡非常想要。', example: '弟弟＿＿有一隻自己的小狗。', img: 'long-for.png', options: ['渴望', '萬丈', '一灘灘', '驚呼'] },
      { id: 'v-自言自語', cloze: true, clozeOptions: ['自言自語', '大聲合唱', '一起討論', '安靜無聲'], word: '自言自語', meaning: '沒有對象，一個人小聲說話。', example: '他一邊找鑰匙，一邊＿＿＿＿。', img: 'talk-to-self.png', options: ['自言自語', '寬廣', '水災', '留意'] },
      { id: 'v-耗盡', cloze: true, clozeOptions: ['耗盡', '充滿', '加滿', '存好'], word: '耗盡', meaning: '用光了，一點也不剩。', example: '手機的電已經＿＿，螢幕黑掉了。', img: 'used-up.png', options: ['耗盡', '開開眼界', '忽然', '綠苔'] },
      { id: 'v-遺憾', cloze: true, clozeOptions: ['遺憾', '開心', '得意', '興奮'], word: '遺憾', meaning: '心裡覺得可惜、不滿足。', example: '沒能看到煙火，真是＿＿。', img: 'regret.png', options: ['遺憾', '禁不住', '自豪', '一望無際'] }
    ],
    charwords: [
      { id: 'cw-豪', char: '豪', img: 'cw-fancy-hotel.png', charMeaning: '很有氣派。', word: '豪華', meaning: '很漂亮、很有氣派，花了很多錢。', example: '這艘郵輪很＿＿。', options: ['豪華', '忽略', '沙灘', '禁止'] },
      { id: 'cw-忽', char: '忽', img: 'cw-miss-detail.png', charMeaning: '沒注意。', word: '忽略', meaning: '沒有注意到、沒放在心上。', example: '不要＿＿老師說的提醒。', options: ['忽略', '豪華', '青苔', '國際'] },
      { id: 'cw-瞧', char: '瞧', img: 'cw-see-squirrel.png', charMeaning: '看。', word: '瞧見', meaning: '看到了。', example: '我＿＿一隻蝴蝶停在花上。', options: ['瞧見', '滾動', '廣場', '丈夫'] },
      { id: 'cw-灘', char: '灘', img: 'cw-beach.png', charMeaning: '水邊的沙地。', word: '沙灘', meaning: '海邊或河邊鋪滿細沙的地方。', example: '我們光著腳在＿＿上散步。', options: ['沙灘', '瞧見', '火災', '消耗'] },
      { id: 'cw-苔', char: '苔', img: 'cw-mossy-rock.png', charMeaning: '長在潮溼地方的小植物。', word: '青苔', meaning: '長在石頭或牆上，小小綠綠的植物。', example: '溪邊的石頭長滿了＿＿。', options: ['青苔', '乾旱', '遺失', '豪華'] },
      { id: 'cw-滾', char: '滾', img: 'cw-rolling-ball.png', charMeaning: '轉著往前移動。', word: '滾動', meaning: '一邊轉一邊往前移動。', example: '球從山坡上＿＿下來。', options: ['滾動', '沙灘', '缺憾', '忽略'] },
      { id: 'cw-禁', char: '禁', img: 'cw-no-noise.png', charMeaning: '不准。', word: '禁止', meaning: '不准做某件事。', example: '這裡＿＿吸菸。', options: ['禁止', '青苔', '瞧見', '消耗'] },
      { id: 'cw-際', char: '際', img: 'cw-airport.png', charMeaning: '國家和國家之間。', word: '國際', meaning: '國家和國家之間的事。', example: '這是一場＿＿比賽，有很多國家參加。', options: ['國際', '滾動', '丈夫', '遺失'] },
      { id: 'cw-廣', char: '廣', img: 'cw-plaza.png', charMeaning: '又大又寬。', word: '廣場', meaning: '城市裡又大又寬的空地。', example: '晚上很多人在＿＿上跳舞。', options: ['廣場', '禁止', '火災', '忽略'] },
      { id: 'cw-丈', char: '丈', img: 'cw-husband.png', charMeaning: '結了婚的男人。', word: '丈夫', meaning: '結了婚的女人對另一半的稱呼。', example: '阿姨和她的＿＿一起去旅行。', options: ['丈夫', '國際', '沙灘', '缺憾'] },
      { id: 'cw-災', char: '災', img: 'cw-fire-drill.png', charMeaning: '帶來損害的事。', word: '火災', meaning: '房子或東西被大火燒起來。', example: '學校舉辦＿＿演習，教大家怎麼逃生。', options: ['火災', '廣場', '青苔', '豪華'] },
      { id: 'cw-旱', char: '旱', img: 'cw-dry-land.png', charMeaning: '很久沒下雨。', word: '乾旱', meaning: '很久沒下雨，土地很乾。', example: '因為＿＿，田裡的土都裂開了。', options: ['乾旱', '丈夫', '滾動', '瞧見'] },
      { id: 'cw-耗', char: '耗', img: 'cw-tired-runner.png', charMeaning: '用掉。', word: '消耗', meaning: '東西或力氣慢慢用掉。', example: '爬山會＿＿很多體力。', options: ['消耗', '火災', '禁止', '沙灘'] },
      { id: 'cw-遺', char: '遺', img: 'cw-lost-umbrella.png', charMeaning: '丟掉。', word: '遺失', meaning: '東西不小心掉了，找不到。', example: '我在公車上＿＿了水壺。', options: ['遺失', '乾旱', '國際', '忽略'] },
      { id: 'cw-憾', char: '憾', img: 'cw-broken-vase.png', charMeaning: '可惜。', word: '缺憾', meaning: '不完美、讓人覺得可惜的地方。', example: '少了你參加，是這次旅行的＿＿。', options: ['缺憾', '消耗', '廣場', '青苔'] }
    ],
    idioms: [
      { id: 'i-不著邊際', situationImg: 'id-off-topic.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 13, 58, 14] }, s: { 1: [['bob', 't']] } },
          bg: 'school', a: { kid: ['🧒', 35, 60, 15], cloud: ['💭', 55, 30, 13], ufo: ['🛸', 70, 25, 11] },
          s: [['老師問：「你今天早餐吃什麼？」', [['in', 'kid']]],
            ['他卻說起外星人和飛碟。', [['pop', 'cloud'], ['pop', 'ufo'], ['spin', 'ufo']]],
            ['說了半天，都沒有回答問題。', [['shake', 'kid']]]] },
        idiom: '不著邊際', char: '際', meaning: '說話空洞，離題太遠，抓不到重點。', example: '他的回答不著邊際，大家都聽不懂。', situation: '老師問早餐吃什麼，他卻說起外星人，說了半天都沒回答。',
        fill: { options: ['他說話＿＿＿＿，講了很久都沒說到重點。', '她回答得清楚又簡單，一點也沒有＿＿＿＿。'], clue: '提示：哪一句是說話離題、沒有重點？', explain: '第一句用得對：講很久都沒說到重點。第二句回答清楚，正好相反。' } },
      { id: 'i-集思廣益', situationImg: 'id-team-ideas.png',
        anim: { bg: 'school', a: { a1: ['🧒', 25, 60, 14], a2: ['👧', 50, 60, 14], a3: ['🧑', 75, 60, 14], bulb: ['💡', 50, 28, 14] },
          s: [['班上要辦園遊會，大家一起討論。', [['in', 'a1'], ['in', 'a2'], ['in', 'a3']]],
            ['每個人都說出自己的好點子。', [['bob', 'a1'], ['bob', 'a2'], ['bob', 'a3']]],
            ['最後想出了最棒的辦法。', [['pop', 'bulb'], ['jump', 'a2']]]] },
        idiom: '集思廣益', char: '廣', meaning: '集合大家的想法，得到更好的效果。', example: '我們集思廣益，想出了新的遊戲。', situation: '班上要辦園遊會，每個人都說出好點子，最後想出最棒的辦法。',
        fill: { options: ['大家＿＿＿＿，很快就想出解決的方法。', '他不聽別人的意見，只照自己的想法做，不懂得＿＿＿＿。'], clue: '提示：哪一句是說集合大家的想法？', explain: '第一句用得對：大家一起想辦法。第二句只聽自己的，正好相反。' } },
      { id: 'i-一落千丈', situationImg: 'id-grade-drop.png',
        anim: {
          fix: { a: { kid: ['🧒', 35, 60, 15] }, s: { 1: [['in', 'kid'], ['shine', 'paper'], ['mood', 'kid', 'happy']], 2: [['wig', 'kid']], 3: [['fall', 'paper'], ['shake', 'kid'], ['mood', 'kid', 'sad']] } },
          bg: 'desk', a: { kid: ['😟', 35, 60, 15], paper: ['📄', 62, 55, 13], down: ['📉', 62, 30, 13] },
          s: [['他以前每次考試都很好。', [['in', 'kid'], ['pop', 'paper']]],
            ['後來每天打電動，不再念書。', [['wig', 'kid']]],
            ['這次成績一下子掉得好低。', [['pop', 'down'], ['fall', 'paper'], ['shake', 'kid']]]] },
        idiom: '一落千丈', char: '丈', meaning: '形容地位、成績或情況下降得很快很多。', example: '他沉迷電動，成績一落千丈。', situation: '他以前成績很好，後來不念書，這次成績一下子掉得好低。',
        fill: { options: ['生病很久沒練習，他的球技＿＿＿＿。', '他每天認真練習，球技越來越好，不是＿＿＿＿。'], clue: '提示：哪一句是說下降得很快很多？', explain: '第一句用得對：很久沒練，球技變差很多。第二句越來越好，正好相反。' } },
      { id: 'i-無妄之災', situationImg: 'id-bad-luck.png',
        anim: {
          fix: { a: { book: ['📖', 50, 66, 9] }, s: { 2: [['in', 'ball'], ['mv', 'ball', [50, 46, 1200]], ['shake', 'kid'], ['mood', 'kid', 'wow']], 3: [['mv', 'ball', [66, 82, 1200]], ['bow', 'kid'], ['mood', 'kid', 'cry']] } },
          bg: 'park', a: { kid: ['🧒', 40, 62, 15], ball: ['⚽', 80, 30, 11], bird: ['🐦', 20, 25, 11] },
          s: [['他安安靜靜坐在公園看書。', [['in', 'kid']]],
            ['忽然，一顆球飛過來打到他。', [['pop', 'ball'], ['mv', 'ball', 42, 55], ['shake', 'kid']]],
            ['他什麼也沒做，卻倒楣受傷。', [['bow', 'kid']]]] },
        idiom: '無妄之災', char: '災', meaning: '沒有做錯事，卻突然遇到的災禍。', example: '他好好走在路上，卻被花盆砸到，真是無妄之災。', situation: '他坐在公園看書，一顆球飛過來打到他，什麼也沒做卻受傷了。',
        fill: { options: ['車子停得好好的，卻被樹枝壓壞，真是＿＿＿＿。', '他自己不小心打破杯子，這不是＿＿＿＿。'], clue: '提示：哪一句是說沒做錯事，卻突然倒楣？', explain: '第一句用得對：車子沒做錯什麼卻被壓壞。第二句是自己不小心，不算。' } },
      { id: 'i-不遺餘力', situationImg: 'id-full-effort.png',
        anim: { bg: 'school', a: { kid: ['🏃', 25, 62, 15], flag: ['🏁', 80, 55, 13] },
          s: [['接力賽開始了。', [['in', 'kid'], ['pop', 'flag']]],
            ['他用盡全身的力氣往前衝。', [['mv', 'kid', 70, 62]]],
            ['衝過終點時，他已經累得喘不過氣。', [['jump', 'kid']]]] },
        idiom: '不遺餘力', char: '遺', meaning: '把全部的力氣都用出來，一點也不保留。', example: '志工們不遺餘力的幫助災民。', situation: '接力賽時，他用盡全身力氣往前衝，衝過終點已經累壞了。',
        fill: { options: ['爸爸＿＿＿＿的照顧生病的奶奶。', '他做事隨隨便便，常常偷懶，一點也不＿＿＿＿。'], clue: '提示：哪一句是說用盡全部力氣？', explain: '第一句用得對：爸爸盡全力照顧奶奶。第二句常常偷懶，正好相反。' } },
      { id: 'i-忽冷忽熱', situationImg: 'id-hot-cold.png',
        anim: {
          fix: { a: { k2: ['👧', 30, 66, 12], k3: ['👦', 70, 66, 12] }, s: { 1: [['pop', 'sun'], ['bob', 'kid'], ['bob', 'k2'], ['bob', 'k3']], 2: [['out', 'sun'], ['pop', 'snow'], ['shake', 'kid'], ['shake', 'k2'], ['shake', 'k3']] } },
          bg: 'sky', a: { sun: ['☀️', 30, 25, 13], snow: ['❄️', 70, 25, 13], kid: ['🧒', 50, 65, 14] },
          s: [['早上好熱，大家都穿短袖。', [['pop', 'sun'], ['in', 'kid']]],
            ['中午一下子變得好冷。', [['out', 'sun'], ['pop', 'snow'], ['shake', 'kid']]],
            ['傍晚又熱起來，真讓人受不了。', [['out', 'snow'], ['in', 'sun'], ['wig', 'kid']]]] },
        idiom: '忽冷忽熱', char: '忽', meaning: '一下子冷、一下子熱，變來變去；也形容對人的態度不穩定。', example: '最近天氣忽冷忽熱，很容易感冒。', situation: '早上很熱，中午變冷，傍晚又熱起來，真讓人受不了。',
        fill: { options: ['春天的天氣＿＿＿＿，要記得帶外套。', '這裡一年四季都很溫暖，天氣不會＿＿＿＿。'], clue: '提示：哪一句是說一下子冷、一下子熱？', explain: '第一句用得對：春天天氣變來變去。第二句一直很溫暖，正好相反。' } }
    ],
    fix: [
      { id: 'fx-豪', char: '豪', wrong: '毫', sentence: '他為自己的家鄉感到自豪。', options: ['豪', '毫', '壕'], clue: '這裡是說覺得光榮，想一想，哪一個字的下面是「豕」？', explain: '要改成「豪」。覺得光榮是「自豪」；「毫」是毫米的毫。' },
      { id: 'fx-忽', char: '忽', wrong: '匆', sentence: '燈忽然熄滅了。', options: ['忽', '匆', '勿'], clue: '這裡是說事情來得很快，想一想，哪一個字的下面是心？', explain: '要改成「忽」。來得很快是「忽然」；「匆」是匆忙的匆。' },
      { id: 'fx-瞧', char: '瞧', wrong: '憔', sentence: '你快來瞧一下這朵花。', options: ['瞧', '憔', '焦'], clue: '這裡是說用眼睛看，想一想，哪一個字的左邊是目字旁？', explain: '要改成「瞧」。用眼睛看是「瞧」；「憔」是憔悴的憔。' },
      { id: 'fx-灘', char: '灘', wrong: '攤', sentence: '退潮後，沙灘上有很多貝殼。', options: ['灘', '攤', '難'], clue: '這裡是說水邊的沙地，想一想，哪一個字的左邊是三點水？', explain: '要改成「灘」。水邊的沙地是「沙灘」；「攤」是攤位的攤。' },
      { id: 'fx-苔', char: '苔', wrong: '台', sentence: '牆角長了一片青苔。', options: ['苔', '台', '抬'], clue: '這裡是說小小的植物，想一想，哪一個字的上面是草字頭？', explain: '要改成「苔」。小小的植物是「青苔」；「台」是舞台的台。' },
      { id: 'fx-滾', char: '滾', wrong: '混', sentence: '雪球越滾越大。', options: ['滾', '混', '棍'], clue: '這裡是說轉著往前跑，想一想，哪一個字的右邊是「袞」？', explain: '要改成「滾」。轉著往前跑是「滾」；「混」是混合的混。' },
      { id: 'fx-禁', char: '禁', wrong: '林', sentence: '泳池旁邊禁止奔跑。', options: ['禁', '林', '襟'], clue: '這裡是說不准，想一想，哪一個字的下面是「示」？', explain: '要改成「禁」。不准是「禁止」；「林」是樹林的林。' },
      { id: 'fx-際', char: '際', wrong: '察', sentence: '他參加了國際數學比賽。', options: ['際', '察', '祭'], clue: '這裡是說國家和國家之間，想一想，哪一個字的左邊是耳朵旁？', explain: '要改成「際」。國家和國家之間是「國際」；「察」是觀察的察。' },
      { id: 'fx-廣', char: '廣', wrong: '黃', sentence: '這片草原好寬廣。', options: ['廣', '黃', '擴'], clue: '這裡是說又大又寬，想一想，哪一個字的外面是「广」？', explain: '要改成「廣」。又大又寬是「寬廣」；「黃」是黃色的黃。' },
      { id: 'fx-丈', char: '丈', wrong: '文', sentence: '瀑布從萬丈高的懸崖落下。', options: ['丈', '文', '支'], clue: '這裡是說非常高，想一想，哪一個字的上面沒有一點？', explain: '要改成「丈」。非常高是「萬丈」；「文」是國文的文。' },
      { id: 'fx-災', char: '災', wrong: '炎', sentence: '颱風帶來了嚴重的水災。', options: ['災', '炎', '灰'], clue: '這裡是說大水帶來的損害，想一想，哪一個字的上面像彎彎的水？', explain: '要改成「災」。大水帶來的損害是「水災」；「炎」是炎熱的炎。' },
      { id: 'fx-旱', char: '旱', wrong: '早', sentence: '好幾個月沒下雨，土地很乾旱。', options: ['旱', '早', '汗'], clue: '這裡是說很久沒下雨，想一想，哪一個字的下面是「干」？', explain: '要改成「旱」。很久沒下雨是「乾旱」；「早」是早上的早。' },
      { id: 'fx-耗', char: '耗', wrong: '毛', sentence: '玩遊戲很耗電。', options: ['耗', '毛', '耕'], clue: '這裡是說用掉，想一想，哪一個字的左邊是「耒」？', explain: '要改成「耗」。用掉是「耗」；「毛」是羽毛的毛。' },
      { id: 'fx-遺', char: '遺', wrong: '貴', sentence: '這張照片是爺爺的遺物。', options: ['遺', '貴', '遣'], clue: '這裡是說人走後留下來的東西，想一想，哪一個字的外面是辵字旁？', explain: '要改成「遺」。人走後留下來的東西是「遺物」；「貴」是昂貴的貴。' },
      { id: 'fx-憾', char: '憾', wrong: '感', sentence: '錯過這場表演，我覺得很遺憾。', options: ['憾', '感', '撼'], clue: '這裡是說覺得可惜，想一想，哪一個字的左邊是豎心旁？', explain: '要改成「憾」。覺得可惜是「遺憾」；「感」是感謝的感。' }
    ],
    similar: [
      { id: 's1', meaning: '「自＿」是覺得很光榮、很得意。', sentence: '他為家人感到自＿。', frame: '自＿', options: ['豪', '毫'], answer: '豪', clue: '提示：這個字的下面是「豕」。', explain: '答案是「豪」；「毫」是絲毫的毫，下面是「毛」。' },
      { id: 's2', meaning: '「絲＿」是一點點。', sentence: '他絲＿不怕困難。', frame: '絲＿', options: ['毫', '豪'], answer: '毫', clue: '提示：這個字的下面是「毛」。', explain: '答案是「毫」；「豪」是自豪的豪，下面是「豕」。' },
      { id: 's3', meaning: '「沙＿」是水邊的沙地。', sentence: '我們到沙＿撿貝殼。', frame: '沙＿', options: ['灘', '攤'], answer: '灘', clue: '提示：這個字的左邊是三點水。', explain: '答案是「灘」；「攤」是攤販的攤，左邊是提手旁。' },
      { id: 's4', meaning: '「＿販」是在路邊做小生意的人。', sentence: '夜市裡有很多＿販。', frame: '＿販', options: ['攤', '灘'], answer: '攤', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「攤」；「灘」是沙灘的灘，左邊是三點水。' },
      { id: 's5', meaning: '「乾＿」是很久沒下雨。', sentence: '今年夏天很乾＿。', frame: '乾＿', options: ['旱', '早'], answer: '旱', clue: '提示：這個字的下面是「干」。', explain: '答案是「旱」；「早」是早上的早，下面是「十」。' },
      { id: 's6', meaning: '「＿餐」是一天裡最先吃的那一頓飯。', sentence: '我每天都吃＿餐。', frame: '＿餐', options: ['早', '旱'], answer: '早', clue: '提示：這個字的下面是「十」。', explain: '答案是「早」；「旱」是乾旱的旱，下面是「干」。' },
      { id: 's7', meaning: '「遺＿」是心裡覺得可惜。', sentence: '沒有贏得比賽，真遺＿。', frame: '遺＿', options: ['憾', '感'], answer: '憾', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「憾」；「感」是感動的感，左邊沒有豎心旁。' },
      { id: 's8', meaning: '「＿動」是心裡被打動。', sentence: '這個故事讓我很＿動。', frame: '＿動', options: ['感', '憾'], answer: '感', clue: '提示：這個字的左邊沒有部首。', explain: '答案是「感」；「憾」是遺憾的憾，左邊是豎心旁。' },
      { id: 's9', meaning: '「國＿」是國家和國家之間。', sentence: '這是一座國＿機場。', frame: '國＿', options: ['際', '祭'], answer: '際', clue: '提示：這個字的左邊是耳朵旁。', explain: '答案是「際」；「祭」是祭拜的祭，左邊沒有耳朵旁。' },
      { id: 's10', meaning: '「＿拜」是拿東西敬神明或祖先。', sentence: '清明節要＿拜祖先。', frame: '＿拜', options: ['祭', '際'], answer: '祭', clue: '提示：這個字的左邊沒有耳朵旁。', explain: '答案是「祭」；「際」是國際的際，左邊是耳朵旁。' },
      { id: 's11', meaning: '「＿略」是沒有注意到。', sentence: '不要＿略他的感受。', frame: '＿略', options: ['忽', '匆'], answer: '忽', clue: '提示：這個字的下面是心。', explain: '答案是「忽」；「匆」是匆忙的匆，下面沒有心。' },
      { id: 's12', meaning: '「＿忙」是急急忙忙的。', sentence: '他＿忙跑出門。', frame: '＿忙', options: ['匆', '忽'], answer: '匆', clue: '提示：這個字的下面沒有心。', explain: '答案是「匆」；「忽」是忽然的忽，下面是心。' }
    ],
    listen: [
      { id: 'l1', text: '覺得很光榮、很得意。', answer: 0, options: [{ text: '自豪', img: 'proud.png' }, { text: '遺憾', img: 'regret.png' }, { text: '渴望', img: 'long-for.png' }, { text: '驚呼', img: 'exclaim.png' }] },
      { id: 'l2', text: '看到以前沒看過的東西，增加見識。', answer: 0, options: [{ text: '開開眼界', img: 'eye-opening.png' }, { text: '自言自語', img: 'talk-to-self.png' }, { text: '一望無際', img: 'endless-sea.png' }, { text: '禁不住', img: 'cannot-help.png' }] },
      { id: 'l3', text: '長在潮溼地方、青青的小植物。', answer: 0, options: [{ text: '綠苔', img: 'moss.png' }, { text: '一灘灘', img: 'puddles.png' }, { text: '旱災', img: 'drought.png' }, { text: '打滾', img: 'roll.png' }] },
      { id: 'l4', text: '躺在地上翻來翻去。', answer: 0, options: [{ text: '打滾', img: 'roll.png' }, { text: '瞧', img: 'peek.png' }, { text: '留意', img: 'notice.png' }, { text: '訪客', img: 'visitor.png' }] },
      { id: 'l5', text: '大得看不到邊。', answer: 0, options: [{ text: '一望無際', img: 'endless-sea.png' }, { text: '萬丈', img: 'very-deep.png' }, { text: '忽然', img: 'suddenly.png' }, { text: '耗盡', img: 'used-up.png' }] },
      { id: 'l6', text: '很久沒下雨，土地乾裂，作物枯死。', answer: 0, options: [{ text: '旱災', img: 'drought.png' }, { text: '水災', img: 'flood.png' }, { text: '寬廣', img: 'vast.png' }, { text: '綠苔', img: 'moss.png' }] },
      { id: 'l7', text: '沒有對象，一個人小聲說話。', answer: 0, options: [{ text: '自言自語', img: 'talk-to-self.png' }, { text: '驚呼', img: 'exclaim.png' }, { text: '開開眼界', img: 'eye-opening.png' }, { text: '自豪', img: 'proud.png' }] },
      { id: 'l8', text: '用光了，一點也不剩。', answer: 0, options: [{ text: '耗盡', img: 'used-up.png' }, { text: '渴望', img: 'long-for.png' }, { text: '遺憾', img: 'regret.png' }, { text: '一灘灘', img: 'puddles.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '一AA（數量）', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的數量詞，說說看。',
      /* 短語一：一AA＋的＋什麼（課文的「一灘灘」，這裡換成自己寫的例子） */
      intro: { example: '一灘灘的泥水', img: 'ph-mud.png',
        parts: [{ text: '一灘灘', role: '一AA（數量）' }, { text: '的' }, { text: '泥水', role: '什麼' }],
        explain: '用「一」加上兩個一樣的量詞，表示有很多，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'ph-mud.png', before: '', join: '的', noun: '泥水', ask: '怎麼樣的泥水', look: '再看看圖片，地上積了好幾片泥水。', options: ['一灘灘', '一朵朵', '一本本', '一棵棵'], clue: '提示：積在地上的水，用什麼量詞？', explain: '答案是「一灘灘」，是「一灘灘的泥水」。' },
        { id: 'ph2', img: 'ph-flowers.png', before: '', join: '的', noun: '花', ask: '怎麼樣的花', look: '再看看圖片，花園裡開了好多花。', options: ['一朵朵', '一灘灘', '一本本', '一隻隻'], clue: '提示：花用什麼量詞？', explain: '答案是「一朵朵」，是「一朵朵的花」。' },
        { id: 'ph3', img: 'ph-trees.png', before: '', join: '的', noun: '大樹', ask: '怎麼樣的大樹', look: '再看看圖片，路邊種了好多大樹。', options: ['一棵棵', '一朵朵', '一灘灘', '一張張'], clue: '提示：樹用什麼量詞？', explain: '答案是「一棵棵」，是「一棵棵的大樹」。' },
        { id: 'ph4', img: 'ph-books.png', before: '', join: '的', noun: '故事書', ask: '怎麼樣的故事書', look: '再看看圖片，書架上排著好多故事書。', options: ['一本本', '一棵棵', '一朵朵', '一灘灘'], clue: '提示：書用什麼量詞？', explain: '答案是「一本本」，是「一本本的故事書」。' },
        { id: 'ph5', img: 'ph-ducks.png', before: '', join: '的', noun: '小鴨', ask: '怎麼樣的小鴨', look: '再看看圖片，池塘裡游著好多小鴨。', options: ['一隻隻', '一本本', '一棵棵', '一張張'], clue: '提示：小鴨用什麼量詞？', explain: '答案是「一隻隻」，是「一隻隻的小鴨」。' },
        { id: 'ph6', img: 'ph-cards.png', before: '', join: '的', noun: '卡片', ask: '怎麼樣的卡片', look: '再看看圖片，桌上放著好多卡片。', options: ['一張張', '一隻隻', '一朵朵', '一灘灘'], clue: '提示：卡片用什麼量詞？', explain: '答案是「一張張」，是「一張張的卡片」。' }
      ],
      say: [],
      /* 第二個短語：A了A＋哪裡（課文的「瞧了瞧」「皺了皺眉頭」） */
      phrase2: {
        intro: { example: '皺了皺眉頭', img: 'pq-frown.png',
          parts: [{ text: '皺了皺', role: '動作（A了A）' }, { text: '眉頭', role: '哪裡' }],
          explain: '把動作說兩次，中間加上「了」，表示做了一下下，最後說是身體的哪裡。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-frown.png', before: '', join: '', noun: '眉頭', ask: '眉頭怎麼了', look: '再看看圖片，他的眉頭擠在一起。', options: ['皺了皺', '揮了揮', '拍了拍', '眨了眨'], clue: '提示：眉頭擠在一起，是什麼動作？', explain: '答案是「皺了皺」，完整的短語是「皺了皺眉頭」。' },
          { id: 'p2-pq2', img: 'pq-wave.png', before: '', join: '', noun: '手', ask: '手怎麼了', look: '再看看圖片，她舉起手左右搖動說再見。', options: ['揮了揮', '皺了皺', '眨了眨', '點了點'], clue: '提示：說再見時，手在做什麼？', explain: '答案是「揮了揮」，完整的短語是「揮了揮手」。' },
          { id: 'p2-pq3', img: 'pq-pat.png', before: '', join: '', noun: '肩膀', ask: '肩膀怎麼了', look: '再看看圖片，爸爸輕輕的碰一下他的肩膀。', options: ['拍了拍', '揮了揮', '皺了皺', '眨了眨'], clue: '提示：輕輕的碰一下肩膀，是什麼動作？', explain: '答案是「拍了拍」，完整的短語是「拍了拍肩膀」。' },
          { id: 'p2-pq4', img: 'pq-wink.png', before: '', join: '', noun: '眼睛', ask: '眼睛怎麼了', look: '再看看圖片，她的眼睛很快的閉一下又打開。', options: ['眨了眨', '拍了拍', '點了點', '揮了揮'], clue: '提示：眼睛很快閉一下又打開，是什麼動作？', explain: '答案是「眨了眨」，完整的短語是「眨了眨眼睛」。' },
          { id: 'p2-pq5', img: 'pq-nod.png', before: '', join: '', noun: '頭', ask: '頭怎麼了', look: '再看看圖片，他的頭上下動，表示同意。', options: ['點了點', '眨了眨', '皺了皺', '拍了拍'], clue: '提示：表示同意時，頭在做什麼？', explain: '答案是「點了點」，完整的短語是「點了點頭」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-frown.png', parts: ['皺了皺', '眉頭'] },
          { id: 'pq2', img: 'pq-wave.png', parts: ['揮了揮', '手'] },
          { id: 'pq3', img: 'pq-pat.png', parts: ['拍了拍', '肩膀'] },
          { id: 'pq4', img: 'pq-wink.png', parts: ['眨了眨', '眼睛'] },
          { id: 'pq5', img: 'pq-nod.png', parts: ['點了點', '頭'] }
        ]
      },
      words: [
        { word: '得意', meaning: '覺得自己很厲害，很滿意。', img: 'smug.png' },
        { word: '旅程', meaning: '從出發到到達的這一段路。', img: 'journey.png' }
      ],
      choose: [
        { id: 'pw1', word: '得意', options: ['他考了一百分，得意的笑了。', '我把得意放進書包。'], clue: '提示：想一想，「得意」是不是覺得自己很厲害、很滿意？', explain: '第一句用得對：考一百分覺得很滿意。得意不能放進書包。' },
        { id: 'pw2', word: '旅程', options: ['這趟旅程我們走了三天。', '我把旅程吃掉了。'], clue: '提示：想一想，「旅程」是不是從出發到到達的一段路？', explain: '第一句用得對：走了三天的一段路。旅程不能吃。' }
      ],
      make: [
        { id: 'pm1', word: '得意', clue: '提示：想想看，你什麼時候覺得很得意？', model: '我自己學會騎腳踏車，覺得很得意。' },
        { id: 'pm2', word: '旅程', clue: '提示：想想看，你去過哪裡旅行？', model: '去花蓮的旅程中，我看到了美麗的大海。' }
      ]
    },
    pattern: [
      { key: 'jiye', id: 'jy', title: '既……，也……', img: 'jiye.png',
        meaning: '用「既」和「也」，說出同一個人或東西同時有兩件事。',
        examples: ['公園裡既可以溜滑梯，也可以盪鞦韆。'],
        match: [
          { id: 'pt-jy-m1', img: 'pt-pond.png', front: '池塘裡既有游來游去的魚，', options: ['也有慢慢爬的烏龜。', '也有一臺大電視。', '也飄起了雪花。'], clue: '提示：池塘裡還有什麼動物？', explain: '答案是「也有慢慢爬的烏龜」：池塘裡同時有魚和烏龜。' },
          { id: 'pt-jy-m2', img: 'pt-library.png', front: '在圖書館既可以借書，', options: ['也可以安靜的寫作業。', '也可以放聲大唱歌。', '也可以開心打籃球。'], clue: '提示：在圖書館還可以做什麼？', explain: '答案是「也可以安靜的寫作業」：圖書館的兩種用處。' },
          { id: 'pt-jy-m3', img: 'pt-sister.png', front: '姐姐既會彈鋼琴，', options: ['也會拉小提琴。', '也會變成小鳥。', '也很像月亮。'], clue: '提示：姐姐還會什麼？', explain: '答案是「也會拉小提琴」：姐姐兩種都會。' }
        ],
        conj: [
          { id: 'pt-jy-c1', full: '這把傘既能擋雨，也能遮太陽。', img: 'pt-umbrella.png', sentence: '這把傘＿能擋雨，＿能遮太陽。', options: ['既……也……', '就算……也……', '雖然……但是……'], clue: '提示：同一個東西有兩種用處。數數看有幾個空格。', explain: '答案是「既……也……」：傘可以擋雨，也可以遮太陽。' },
          { id: 'pt-jy-c2', full: '小狗既可愛，也很聰明。', img: 'pt-smart-dog.png', sentence: '小狗＿可愛，＿很聰明。', options: ['既……也……', '就算……也……', '雖然……但是……'], clue: '提示：同一隻小狗有兩個優點。數數看有幾個空格。', explain: '答案是「既……也……」：小狗可愛又聰明。' },
          { id: 'pt-jy-c3', full: '多吃蔬菜既健康，也能讓皮膚變好。', img: 'pt-vegetables.png', sentence: '多吃蔬菜＿健康，＿能讓皮膚變好。', options: ['既……也……', '就算……也……', '雖然……但是……'], clue: '提示：同一件事有兩個好處。數數看有幾個空格。', explain: '答案是「既……也……」：吃蔬菜有兩個好處。' }
        ],
        half: [
          { id: 'pt-jy-h1', front: '我的房間既乾淨，', clue: '提示：房間還有什麼好的地方？記得要說「也」。', model: '也很明亮。' },
          { id: 'pt-jy-h2', front: '騎腳踏車既可以運動，', clue: '提示：騎腳踏車還有什麼好處？記得要說「也」。', model: '也可以欣賞風景。' }
        ],
        whole: [
          { id: 'pt-jy-w1', clue: '提示：先用「既」說一件事，再用「也」說另一件事。', model: '奶奶做的菜既好看，也很好吃。' }
        ] },
      { key: 'jiusuan', id: 'js', title: '就算……，也……', img: 'jiusuan.png',
        meaning: '「就算」先說一種情況，「也」說出結果還是不會改變。',
        examples: ['就算外面下大雨，我也會準時到學校。'],
        match: [
          { id: 'pt-js-m1', img: 'pt-keep-going.png', front: '就算路很遠，', options: ['我也要去看奶奶。', '我也離得很遠。', '我也正在淋雨。'], clue: '提示：路很遠，結果還是會怎麼做？', explain: '答案是「我也要去看奶奶」：路再遠，還是要去。' },
          { id: 'pt-js-m2', img: 'pt-practice.png', front: '就算失敗很多次，', options: ['他也不會放棄。', '他也失敗了。', '他也是一個人。'], clue: '提示：失敗很多次，他還是怎麼樣？', explain: '答案是「他也不會放棄」：失敗再多次，也不放棄。' },
          { id: 'pt-js-m3', img: 'pt-snow-mountain.png', front: '就算天氣很冷，', options: ['爺爺也會出門散步。', '爺爺也是冰冰的。', '爺爺也有厚外套。'], clue: '提示：天氣很冷，爺爺還是會做什麼？', explain: '答案是「爺爺也會出門散步」：天氣再冷，還是會散步。' }
        ],
        conj: [
          { id: 'pt-js-c1', full: '就算很累，媽媽也會陪我讀故事書。', img: 'pt-bedtime-story.png', sentence: '＿＿很累，媽媽＿會陪我讀故事書。', options: ['就算……也……', '既……也……', '雖然……但是……'], clue: '提示：前面說一種情況，後面說結果不會改變。數數看有幾個空格。', explain: '答案是「就算……也……」：再累也會陪我讀書。' },
          { id: 'pt-js-c2', full: '就算考試很難，我也會認真作答。', img: 'pt-test-paper.png', sentence: '＿＿考試很難，我＿會認真作答。', options: ['就算……也……', '既……也……', '雖然……但是……'], clue: '提示：前面說一種情況，後面說結果不會改變。數數看有幾個空格。', explain: '答案是「就算……也……」：考試再難也會認真寫。' },
          { id: 'pt-js-c3', full: '就算只剩一個人，他也會把比賽跑完。', img: 'pt-last-runner.png', sentence: '＿＿只剩一個人，他＿會把比賽跑完。', options: ['就算……也……', '既……也……', '雖然……但是……'], clue: '提示：前面說一種情況，後面說結果不會改變。數數看有幾個空格。', explain: '答案是「就算……也……」：只剩自己也會跑完。' }
        ],
        half: [
          { id: 'pt-js-h1', front: '就算作業很多，', clue: '提示：作業很多，你還是會怎麼做？記得要說「也」。', model: '我也會把它寫完。' },
          { id: 'pt-js-h2', front: '就算大家都笑我，', clue: '提示：大家都笑你，你還是會怎麼做？記得要說「也」。', model: '我也要繼續練習唱歌。' }
        ],
        whole: [
          { id: 'pt-js-w1', clue: '提示：先用「就算」說一種情況，再用「也」說結果不會改變。', model: '就算颱風來了，我們也要互相幫忙。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'exaggerate', name: '誇飾', meaning: '故意把事情說得比實際更大、更多或更誇張，讓人印象深刻。', example: '課文說大海用千里、萬丈都不能形容，讓人感覺大海大得不得了。',
          show: { sentence: '他的聲音大得連屋頂都要掀開了。', mark: ['連屋頂都要掀開了'] },
          yesno: [
            { id: 'rh-ex-y1', sentence: '我餓得可以吃下一頭牛。', answer: true, mark: ['可以吃下一頭牛'], clue: '提示：一個人真的能吃下一頭牛嗎？', explain: '是誇飾：把很餓說得很誇張。' },
            { id: 'rh-ex-y2', sentence: '我中午吃了一碗飯。', answer: false, clue: '提示：這句話有沒有說得特別誇張？', explain: '不是誇飾：這是真實的情形。' }
          ],
          pick: [
            { id: 'rh-ex-p1', options: ['他跑得比火箭還快。', '他跑步跑得很快。'], mark: ['比火箭還快'], clue: '提示：哪一句說得特別誇張？', explain: '「比火箭還快」是誇飾：人不可能跑得比火箭快。' },
            { id: 'rh-ex-p2', options: ['作業多得堆到天花板。', '今天的作業有三樣。'], mark: ['堆到天花板'], clue: '提示：哪一句把事情說得特別大？', explain: '「堆到天花板」是誇飾：把作業多說得很誇張。' },
            { id: 'rh-ex-p3', options: ['天氣熱得能把雞蛋煎熟。', '今天天氣很熱。', '今天出太陽。'], mark: ['能把雞蛋煎熟'], clue: '提示：哪一句說得特別誇張？', explain: '「能把雞蛋煎熟」是誇飾。' },
            { id: 'rh-ex-p4', options: ['她的眼淚流成一條河。', '她哭了。', '她在擦眼淚。'], mark: ['流成一條河'], clue: '提示：哪一句把事情說得特別多？', explain: '「流成一條河」是誇飾：眼淚不可能變成河。' },
            { id: 'rh-ex-p5', options: ['這個箱子重得像一座山。', '這個箱子很重。', '箱子裡有書。', '我搬不動箱子。'], mark: ['重得像一座山'], clue: '提示：哪一句說得特別誇張？', explain: '「重得像一座山」是誇飾。' },
            { id: 'rh-ex-p6', options: ['我等你等了一百年。', '我等了你十分鐘。', '你來晚了。', '我在門口等你。'], mark: ['等了一百年'], clue: '提示：哪一句把時間說得特別長？', explain: '「等了一百年」是誇飾：把等很久說得很誇張。' }
          ] },
        { key: 'personify', name: '擬人', meaning: '把動物或東西當成人來寫，讓它們會說話、有感覺。', example: '課文裡的小青蛙和海龜會說話、會得意、會生氣，就像人一樣。',
          show: { sentence: '小草在風中跳舞。', mark: ['跳舞'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '月亮笑咪咪的看著大地。', answer: true, mark: ['笑咪咪的看著'], clue: '提示：月亮真的會笑嗎？', explain: '是擬人：把月亮寫得像人一樣會笑。' },
            { id: 'rh-pe-y2', sentence: '月亮掛在天上。', answer: false, clue: '提示：這句話有沒有把月亮寫得像人？', explain: '不是擬人：這只是說月亮在哪裡。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['花兒點點頭向我問好。', '花開得很漂亮。'], mark: ['點點頭向我問好'], clue: '提示：哪一句把花寫得像人？', explain: '「點點頭向我問好」是擬人：花像人一樣打招呼。' },
            { id: 'rh-pe-p2', options: ['小河唱著快樂的歌。', '小河的水很清。'], mark: ['唱著快樂的歌'], clue: '提示：哪一句的小河像人一樣？', explain: '「唱著快樂的歌」是擬人。' },
            { id: 'rh-pe-p3', options: ['鬧鐘大聲叫我起床。', '鬧鐘是藍色的。', '鬧鐘放在床邊。'], mark: ['大聲叫我起床'], clue: '提示：哪一句把鬧鐘寫得像人？', explain: '「大聲叫我起床」是擬人。' },
            { id: 'rh-pe-p4', options: ['太陽公公伸了個懶腰。', '太陽出來了。', '太陽很亮。'], mark: ['伸了個懶腰'], clue: '提示：哪一句的太陽像人一樣有動作？', explain: '「伸了個懶腰」是擬人。' },
            { id: 'rh-pe-p5', options: ['大樹張開手臂歡迎我們。', '大樹長得很高。', '樹上有鳥巢。', '樹葉是綠色的。'], mark: ['張開手臂歡迎我們'], clue: '提示：哪一句把大樹寫得像人？', explain: '「張開手臂歡迎我們」是擬人。' },
            { id: 'rh-pe-p6', options: ['雨滴在窗戶上敲門。', '外面下雨了。', '雨很大。', '窗戶溼了。'], mark: ['敲門'], clue: '提示：哪一句的雨滴像人一樣有動作？', explain: '「敲門」是擬人：雨滴像人一樣敲門。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '他的書包重得像裝了一頭大象。', answer: '誇飾', mark: ['裝了一頭大象'], clue: '提示：書包真的裝得下一頭大象嗎？', explain: '答案是「誇飾」：把書包很重說得很誇張。' },
        { id: 'rh2', sentence: '她的笑聲傳遍了整個地球。', answer: '誇飾', mark: ['傳遍了整個地球'], clue: '提示：笑聲真的能傳遍地球嗎？', explain: '答案是「誇飾」：把笑聲說得很誇張。' },
        { id: 'rh3', sentence: '風兒輕輕的摸著我的臉。', answer: '擬人', mark: ['輕輕的摸著'], clue: '提示：風真的有手嗎？', explain: '答案是「擬人」：把風寫得像人一樣會摸。' },
        { id: 'rh4', sentence: '星星眨著眼睛和我說晚安。', answer: '擬人', mark: ['眨著眼睛和我說晚安'], clue: '提示：星星真的會說話嗎？', explain: '答案是「擬人」：把星星寫得像人。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S10 = d; }
})(this);

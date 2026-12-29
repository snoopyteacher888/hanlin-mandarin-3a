/* 六下（康軒）第 7 課〈我的少年夢〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者和他的朋友', '作者和阿嬤', '蚵民', '賣棉花糖的老人'], paras: [2, 6], why: '文章寫作者自己，還有和他一起參加童軍團、去露營的朋友。' },
      { id: 'wh-shi', key: '事', options: ['作者的少年夢一步步長大', '作者去國外旅行', '作者開書店', '作者參加考試'], paras: [1, 9], why: '從小學讀課外書，到走進大自然，作者的少年夢慢慢長大。' },
      { id: 'wh-time', key: '時', options: ['從小學到長大以後', '只有一個晚上', '過年的時候', '只有暑假'], paras: [2, 4], why: '從小學、國中，一直寫到三十多歲以後。' },
      { id: 'wh-di', key: '地', options: ['小閣樓和山林野外', '學校操場', '海邊沙灘', '百貨公司'], paras: [2, 6], why: '小時候在閣樓看書，長大後到山林野外露營。' },
      { id: 'wh-wu', key: '物', options: ['課外書、帳篷、睡袋', '戒指、辮子', '蚵仔、排筏', '腳踏車、棉花糖'], paras: [3, 5], why: '文章寫到課外書，還有露營時背的帳篷和睡袋。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['愛因斯坦說，最美、最深的感情是什麼？', '作者希望我們對世界保持什麼樣的心？'], why: '作者借用愛因斯坦的話，說明對世界感到神祕、驚嘆，是很珍貴的感覺，也是科學的起點。' },
      qj: { think: ['作者小時候最喜歡讀什麼書？', '長大後他做了哪些和這些書有關的事？'], why: '小時候讀的求生冒險、探索自然的書，像一顆種子，讓他長大後參加童軍團、組織荒野保護協會。' }
    },
    talkChoices: {
      k1: { good: ['我想當科學家，因為我看了很多太空的書，很想知道宇宙有多大。', '我想當廚師，因為我喜歡和媽媽一起做菜，看大家吃得很開心。'], bad: ['我的夢想是當一位很厲害的人，讓爸爸媽媽和老師都為我高興。', '我看過很多太空的書，裡面有很大的星球，還有很多漂亮的圖片。'], why: '題目要說夢想、為什麼有這個夢想。「很厲害的人」沒有說清楚是什麼；「看過很多太空的書」沒有說夢想。' },
      k2: { good: ['我在溪邊看到一隻翠綠色的青蛙，好奇牠怎麼那麼綠。', '我晚上在山上看到好多好多星星，心裡覺得好驚喜。'], bad: ['大自然裡有山、有水，還有很多植物和小動物。', '我星期天在家裡看電視，看到卡通裡的恐龍會說話。'], why: '題目要說在大自然看到什麼、你的感覺。「有山有水」沒有說自己看到的事；「看電視」不是在大自然。' }
    },
    hanzi: [
      { id: 'h-斜', combo: { layout: 'lr', parts: [['余', 's', ''], ['斗', 'm', '量米的斗']] }, char: '斜', zhuyin: 'ㄒㄧㄝˊ', radical: '斗', strokes: 11, words: ['斜斜', '斜坡'], say: '斜，斜坡的斜', cloze: '＿坡', img: 'slanted.png', options: ['斜', '徐', '途', '料'], clue: '這個字的左邊是「余」，右邊是「斗」。', explain: '答案是「斜」；「徐」的左邊是雙人旁，「途」的外面是辵字旁，「料」的左邊是「米」。', parts: ['余', '斗'], story: '右邊是舀東西的斗，左邊的「余」念起來有點像這個字。把斗傾倒下來，就歪歪的，不正了。', sentence: '腳踏車從斜坡上滑下來。', build: { layout: 'lr', show: ['余', '？'], answer: '斗', options: ['斗', '彳', '辶', '米'], clue: '想一想：古時候量米的器具，右邊放這個部首。' } },
      { id: 'h-閣', combo: { type: '形聲字', pict: '外面是「門」，裡面是「各」。有門、蓋得高高的房子，就是這個字。' }, char: '閣', zhuyin: 'ㄍㄜˊ', radical: '門', strokes: 14, words: ['閣樓', '樓閣'], say: '閣，樓閣的閣', cloze: '樓＿', img: 'attic.png', options: ['閣', '格', '客', '各'], clue: '這個字的外面是「門」，裡面是「各」。', explain: '答案是「閣」；「格」的左邊是木字旁，「客」的上面是寶蓋頭，「各」的外面沒有門。', parts: ['門', '各'], story: '外面是門，裡面的「各」念起來有點像這個字。蓋在高處、有門的小房子，就是「閣樓」。', sentence: '公園裡有一座紅色的樓閣。' },
      { id: 'h-匱', combo: { type: '形聲字', pict: '外面是「匚」，像一個箱子，裡面是「貴」。箱子空空的，缺少東西，就是這個字。' }, char: '匱', zhuyin: 'ㄎㄨㄟˋ', radical: '匚', strokes: 14, words: ['匱乏', '不虞匱乏'], say: '匱，匱乏的匱', cloze: '不虞＿乏', img: 'lacking.png', options: ['匱', '櫃', '潰', '貴'], clue: '這個字的外面像一個方方的箱子，裡面是「貴」。', explain: '答案是「匱」；「櫃」的左邊是木字旁，「潰」的左邊是三點水，「貴」的外面沒有框。', parts: ['匚', '貴'], story: '外面像箱子，裡面的「貴」念起來有點像這個字。箱子裡的寶貝都用完了，就是「匱乏」。', sentence: '有了水庫，大家用水不虞匱乏。' },
      { id: 'h-攤', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['難', 's', '']] }, char: '攤', zhuyin: 'ㄊㄢ', radical: '手', strokes: 22, words: ['舊書攤', '攤位'], say: '攤，攤位的攤', cloze: '＿位', img: 'book-stall.png', options: ['攤', '灘', '難', '癱'], clue: '這個字的左邊是提手旁，右邊是「難」。', explain: '答案是「攤」；「灘」的左邊是三點水，「難」的左邊沒有東西，「癱」的外面是病字旁。', parts: ['扌', '難'], story: '左邊是手，右邊的「難」念起來有點像這個字。用手把東西攤開來賣，就是「攤位」。', sentence: '夜市裡有好多賣吃的攤位。', build: { layout: 'lr', show: ['？', '難'], answer: '扌', options: ['扌', '氵', '疒', '木'], clue: '想一想：把貨物一樣樣擺開要用什麼？左邊放這個部首。' } },
      { id: 'h-冥', combo: { type: '會意字', pict: '上面是一個蓋子，中間是太陽，太陽被蓋住了，四周就變得昏暗看不清楚。' }, char: '冥', zhuyin: 'ㄇㄧㄥˊ', radical: '冖', strokes: 10, words: ['冥冥之中', '冥想'], say: '冥，冥想的冥', cloze: '＿想', img: 'fate.png', options: ['冥', '寞', '莫', '宴'], clue: '這個字的上面是禿寶蓋，中間是「日」，下面是「六」。', explain: '答案是「冥」；「寞」的上面是寶蓋頭，「莫」的上面是草字頭，「宴」的下面是「女」。', parts: ['冖', '日', '六'], story: '太陽被蓋子蓋住，四周昏昏暗暗的，看不清楚，就是「冥」。', sentence: '睡前，姊姊會閉上眼睛冥想一下。' },
      { id: 'h-篷', combo: { layout: 'tb', parts: [['⺮', 'm', '竹子'], ['逢', 's', '']] }, char: '篷', zhuyin: 'ㄆㄥˊ', radical: '竹', strokes: 17, words: ['帳篷', '篷車'], say: '篷，帳篷的篷', cloze: '＿車', img: 'tent.png', options: ['篷', '蓬', '逢', '峰'], clue: '這個字的上面是竹字頭，下面是「逢」。', explain: '答案是「篷」；「蓬」的上面是草字頭，「逢」的上面沒有東西，「峰」的左邊是山字旁。', parts: ['⺮', '逢'], story: '上面是竹子，下面的「逢」念起來有點像這個字。古時候用竹子撐起來遮雨的布，就是「篷」。', sentence: '馬拉著篷車慢慢前進。', build: { layout: 'tb', show: ['？', '逢'], answer: '⺮', options: ['⺮', '艹', '山', '雨'], clue: '想一想：古時候用什麼撐起遮雨的布？上面放這個部首。' } },
      { id: 'h-徒', combo: { layout: 'lr', parts: [['彳', 'm', '走路'], ['走', 's', '']] }, char: '徒', zhuyin: 'ㄊㄨˊ', radical: '彳', strokes: 10, words: ['徒步', '徒手'], say: '徒，徒手的徒', cloze: '＿手', img: 'hike.png', options: ['徒', '陡', '徙', '途'], clue: '這個字的左邊是雙人旁，右邊是「走」。', explain: '答案是「徒」；「陡」的左邊是耳朵旁，「徙」的右邊上面是「止」，「途」的外面是辵字旁。', parts: ['彳', '走'], story: '左邊是走在路上，右邊是「走」。不坐車，用腳走路，就是「徒步」。', sentence: '叔叔徒手抓起一條大魚。', build: { layout: 'lr', show: ['？', '走'], answer: '彳', options: ['彳', '阝', '亻', '辶'], clue: '想一想：和走路有關、像兩個人的部首，左邊放這個。' } },
      { id: 'h-籌', combo: { layout: 'tb', parts: [['⺮', 'm', '竹籤'], ['壽', 's', '']] }, char: '籌', zhuyin: 'ㄔㄡˊ', radical: '竹', strokes: 20, words: ['籌備', '籌錢'], say: '籌，籌錢的籌', cloze: '＿錢', img: 'prepare.png', options: ['籌', '壽', '疇', '躊'], clue: '這個字的上面是竹字頭，下面是「壽」。', explain: '答案是「籌」；「壽」的上面沒有竹，「疇」的左邊是田字旁，「躊」的左邊是足字旁。', parts: ['⺮', '壽'], story: '上面是竹子，古人用竹籤來計算；下面的「壽」念起來有點像這個字。事前算好、計畫好，就是「籌備」。', sentence: '班上同學一起籌錢買禮物送老師。', build: { layout: 'tb', show: ['？', '壽'], answer: '⺮', options: ['⺮', '艹', '田', '雨'], clue: '想一想：古人用什麼做的籤來計算？上面放這個部首。' } },
      { id: 'h-脈', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['𠂢', 's', '']] }, char: '脈', zhuyin: 'ㄇㄞˋ', radical: '肉', strokes: 10, words: ['山脈', '脈搏'], say: '脈，脈搏的脈', cloze: '＿搏', img: 'mountains.png', options: ['脈', '派', '旅', '振'], clue: '這個字的左邊是月字旁，右邊像分岔的水流。', explain: '答案是「脈」；「派」的左邊是三點水，「旅」的左邊是「方」，「振」的左邊是提手旁。', parts: ['月', '𠂢'], story: '左邊是身體，右邊像水流分出很多支。身體裡一條條相連的血管，就是「脈」；連成一串的山，就是「山脈」。', sentence: '護士阿姨幫我量脈搏。', build: { layout: 'lr', show: ['？', '𠂢'], answer: '月', options: ['月', '氵', '口', '目'], clue: '想一想：血管在身體裡，左邊放和身體有關的哪個部首？' } },
      { id: 'h-紮', combo: { layout: 'tb', parts: [['札', 's', ''], ['糸', 'm', '線']] }, char: '紮', zhuyin: 'ㄓㄚ', radical: '糸', strokes: 11, words: ['紮營', '包紮'], say: '紮，包紮的紮', cloze: '包＿', img: 'camp.png', options: ['紮', '札', '繫', '禮'], clue: '這個字的上面是「札」，下面是糸。', explain: '答案是「紮」；「札」的下面沒有糸，「繫」的上面比較複雜，「禮」的左邊是示字旁。', parts: ['札', '糸'], story: '下面是線，上面的「札」念起來像這個字。用繩子把東西綁緊，就是「紮」。', sentence: '媽媽幫我包紮膝蓋上的傷口。', build: { layout: 'tb', show: ['札', '？'], answer: '糸', options: ['糸', '木', '手', '心'], clue: '想一想：綁東西要用什麼？下面放這個部首。' } },
      { id: 'h-誦', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['甬', 's', '']] }, char: '誦', zhuyin: 'ㄙㄨㄥˋ', radical: '言', strokes: 14, words: ['背誦', '朗誦'], say: '誦，朗誦的誦', cloze: '朗＿', img: 'recite.png', options: ['誦', '通', '桶', '踊'], clue: '這個字的左邊是言字旁，右邊是「甬」。', explain: '答案是「誦」；「通」的外面是辵字旁，「桶」的左邊是木字旁，「踊」的左邊是足字旁。', parts: ['言', '甬'], story: '左邊是說話，右邊的「甬」念起來有點像這個字。把文章大聲念出來，就是「朗誦」。', sentence: '她站在臺上朗誦一首詩。', build: { layout: 'lr', show: ['？', '甬'], answer: '言', options: ['言', '木', '辶', '足'], clue: '想一想：念出來要用嘴巴說話，左邊放這個部首。' } },
      { id: 'h-宇', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['于', 's', '']] }, char: '宇', zhuyin: 'ㄩˇ', radical: '宀', strokes: 6, words: ['宇宙', '廟宇'], say: '宇，廟宇的宇', cloze: '廟＿', img: 'universe.png', options: ['宇', '字', '于', '守'], clue: '這個字的上面是寶蓋頭，下面是「于」。', explain: '答案是「宇」；「字」的下面是「子」，「于」的上面沒有寶蓋頭，「守」的下面是「寸」。', parts: ['宀', '于'], story: '上面是屋頂，下面的「于」念起來像這個字。本來是屋簷，後來指上下四方的大空間。', sentence: '老街上有一座古老的廟宇。', build: { layout: 'tb', show: ['？', '于'], answer: '宀', options: ['宀', '艹', '雨', '穴'], clue: '想一想：本來是房子的屋簷，上面放這個部首。' } },
      { id: 'h-宙', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['由', 's', '']] }, char: '宙', zhuyin: 'ㄓㄡˋ', radical: '宀', strokes: 8, words: ['宇宙', '小宇宙'], say: '宙，宇宙的宙', cloze: '小宇＿', img: 'vast.png', options: ['宙', '由', '笛', '宮'], clue: '這個字的上面是寶蓋頭，下面是「由」。', explain: '答案是「宙」；「由」的上面沒有東西，「笛」的上面是竹字頭，「宮」的下面是兩個口。', parts: ['宀', '由'], story: '上面是屋頂，下面的「由」念起來有點像這個字。從古到今所有的時間，就是「宙」。', sentence: '每個人心裡都有一個小宇宙。', build: { layout: 'tb', show: ['？', '由'], answer: '宀', options: ['宀', '⺮', '艹', '冖'], clue: '想一想：和「宇」一樣，上面放這個部首。' } },
      { id: 'h-浩', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['告', 's', '']] }, char: '浩', zhuyin: 'ㄏㄠˋ', radical: '水', strokes: 10, words: ['浩瀚', '浩大'], say: '浩，浩大的浩', cloze: '＿大', img: 'vast.png', options: ['浩', '告', '造', '酷'], clue: '這個字的左邊是三點水，右邊是「告」。', explain: '答案是「浩」；「告」的左邊沒有東西，「造」的外面是辵字旁，「酷」的左邊是酉字旁。', parts: ['氵', '告'], story: '左邊是水，右邊的「告」念起來有點像這個字。水又多又大，看不到邊，就是「浩大」。', sentence: '這座大橋的工程十分浩大。', build: { layout: 'lr', show: ['？', '告'], answer: '氵', options: ['氵', '辶', '酉', '口'], clue: '想一想：又多又大、看不到邊的是什麼？左邊放這個部首。' } },
      { id: 'h-瀚', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['翰', 's', '']] }, char: '瀚', zhuyin: 'ㄏㄢˋ', radical: '水', strokes: 19, words: ['浩瀚', '瀚海'], say: '瀚，瀚海的瀚', cloze: '＿海', img: 'universe.png', options: ['瀚', '翰', '漢', '韓'], clue: '這個字的左邊是三點水，右邊是「翰」。', explain: '答案是「瀚」；「翰」的左邊沒有水，「漢」的右邊是「堇」的變形，「韓」的右邊是「韋」。', parts: ['氵', '翰'], story: '左邊是水，右邊的「翰」念起來像這個字。水面廣大無邊，就是「瀚」。', sentence: '駱駝隊走在無邊的瀚海裡。', build: { layout: 'lr', show: ['？', '翰'], answer: '氵', options: ['氵', '韋', '木', '口'], clue: '想一想：廣大無邊的大海和什麼有關？左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-斜斜', cloze: true, clozeOptions: ['斜斜', '直直', '圓圓', '方方'], word: '斜斜', meaning: '歪歪的，不是正正的。', example: '風一吹，小樹長得＿＿的。', img: 'slanted.png', options: ['斜斜', '閣樓', '呼應', '埡口'] },
      { id: 'v-閣樓', cloze: true, clozeOptions: ['閣樓', '操場', '馬路', '廚房'], word: '閣樓', meaning: '房子最上面、屋頂下的小房間。', example: '舊玩具都收在屋頂下的＿＿裡。', img: 'attic.png', options: ['閣樓', '憧憬', '童軍團', '山脈'] },
      { id: 'v-憧憬', cloze: true, clozeOptions: ['憧憬', '害怕', '討厭', '忘記'], word: '憧憬', meaning: '對未來美好的事充滿想像和期待。', example: '他＿＿著長大後環遊世界。', img: 'dream.png', options: ['憧憬', '匱乏', '荒野', '紮營'] },
      { id: 'v-匱乏', cloze: true, clozeOptions: ['匱乏', '充足', '豐富', '多餘'], word: '匱乏', meaning: '缺少、不夠用。', example: '沙漠裡的水資源很＿＿。', img: 'lacking.png', options: ['匱乏', '稀有', '帳篷', '窸窸窣窣'] },
      { id: 'v-稀有', cloze: true, clozeOptions: ['稀有', '普通', '常見', '便宜'], word: '稀有', meaning: '很少見。', example: '這種藍色的花非常＿＿。', img: 'rare.png', options: ['稀有', '舊書攤', '徒步', '背誦'] },
      { id: 'v-舊書攤', cloze: true, clozeOptions: ['舊書攤', '游泳池', '停車場', '動物園'], word: '舊書攤', meaning: '賣別人看過、二手讀物的小店。', example: '我在＿＿＿買到一本便宜的漫畫。', img: 'book-stall.png', options: ['舊書攤', '冥冥之中', '籌備', '宇宙'] },
      { id: 'v-冥冥之中', cloze: true, clozeOptions: ['冥冥之中', '清清楚楚', '一模一樣', '亂七八糟'], word: '冥冥之中', meaning: '好像有一股看不見的力量在安排。', example: '＿＿＿＿，我們竟然又在國外遇見了。', img: 'fate.png', options: ['冥冥之中', '呼應', '埡口', '浩瀚'] },
      { id: 'v-呼應', cloze: true, clozeOptions: ['呼應', '吵架', '分開', '打架'], word: '呼應', meaning: '前後互相配合、對得上。', example: '文章的結尾和開頭互相＿＿。', img: 'echo.png', options: ['呼應', '童軍團', '山脈', '斜斜'] },
      { id: 'v-童軍團', cloze: true, clozeOptions: ['童軍團', '合唱團', '籃球隊', '補習班'], word: '童軍團', meaning: '學習野外生活本領、幫助別人的組織。', example: '哥哥參加了＿＿＿，學會綁繩結。', img: 'scouts.png', options: ['童軍團', '荒野', '紮營', '閣樓'] },
      { id: 'v-荒野', cloze: true, clozeOptions: ['荒野', '教室', '客廳', '電梯'], word: '荒野', meaning: '沒有人住、還沒開發的大自然土地。', example: '這片＿＿上長滿了野草。', img: 'wild.png', options: ['荒野', '帳篷', '窸窸窣窣', '憧憬'] },
      { id: 'v-帳篷', cloze: true, clozeOptions: ['帳篷', '教室', '電梯', '冰箱'], word: '帳篷', meaning: '露營時搭起來睡覺的布屋。', example: '我們在營地搭起了＿＿。', img: 'tent.png', options: ['帳篷', '徒步', '背誦', '匱乏'] },
      { id: 'v-徒步', cloze: true, clozeOptions: ['徒步', '開車', '坐船', '搭機'], word: '徒步', meaning: '用腳走路，不坐車。', example: '他們＿＿走到山頂。', img: 'hike.png', options: ['徒步', '籌備', '宇宙', '稀有'] },
      { id: 'v-籌備', cloze: true, clozeOptions: ['籌備', '取消', '忘記', '破壞'], word: '籌備', meaning: '事前計畫、安排好需要的東西。', example: '老師正在＿＿運動會。', img: 'prepare.png', options: ['籌備', '埡口', '浩瀚', '舊書攤'] },
      { id: 'v-埡口', cloze: true, clozeOptions: ['埡口', '海底', '地下室', '屋頂'], word: '埡口', meaning: '兩座高峰之間較低、可以通過的地方。', example: '登山客走到＿＿，停下來休息。', img: 'pass.png', options: ['埡口', '山脈', '斜斜', '冥冥之中'] },
      { id: 'v-山脈', cloze: true, clozeOptions: ['山脈', '河流', '馬路', '鐵軌'], word: '山脈', meaning: '很多高峰連成一長串。', example: '從飛機上往下看，＿＿好像一條長龍。', img: 'mountains.png', options: ['山脈', '紮營', '閣樓', '呼應'] },
      { id: 'v-紮營', cloze: true, clozeOptions: ['紮營', '逛街', '上課', '游泳'], word: '紮營', meaning: '搭好帳篷住下來。', example: '天黑前，我們在河邊＿＿。', img: 'camp.png', options: ['紮營', '窸窸窣窣', '憧憬', '童軍團'] },
      { id: 'v-窸窸窣窣', cloze: true, clozeOptions: ['窸窸窣窣', '轟隆轟隆', '叮叮噹噹', '嘩啦嘩啦'], word: '窸窸窣窣', meaning: '細小、斷斷續續的摩擦聲。', example: '草叢裡傳來＿＿＿＿的聲音。', img: 'rustle.png', options: ['窸窸窣窣', '背誦', '匱乏', '荒野'] },
      { id: 'v-背誦', cloze: true, clozeOptions: ['背誦', '撕破', '丟掉', '畫畫'], word: '背誦', meaning: '把書上的內容記熟，唸出來。', example: '弟弟每天＿＿一首唐詩。', img: 'recite.png', options: ['背誦', '宇宙', '稀有', '帳篷'] },
      { id: 'v-宇宙', cloze: true, clozeOptions: ['宇宙', '海底', '森林', '沙漠'], word: '宇宙', meaning: '包含所有星星、太陽、地球的無邊空間。', example: '太空人飛向神祕的＿＿。', img: 'universe.png', options: ['宇宙', '浩瀚', '舊書攤', '徒步'] },
      { id: 'v-浩瀚', cloze: true, clozeOptions: ['浩瀚', '窄小', '乾淨', '安靜'], word: '浩瀚', meaning: '非常廣大，看不到邊。', example: '站在海邊，看著＿＿的大海。', img: 'vast.png', options: ['浩瀚', '斜斜', '冥冥之中', '籌備'] }
    ],
    charwords: [
      { id: 'cw-斜', char: '斜', img: 'cw-slope.png', charMeaning: '歪、不正。', word: '斜坡', meaning: '一邊高、一邊低的路面。', example: '腳踏車從＿＿上滑下來。', options: ['斜坡', '樓閣', '篷車', '朗誦'] },
      { id: 'cw-閣', char: '閣', img: 'cw-pavilion.png', charMeaning: '高高的房子。', word: '樓閣', meaning: '有好幾層、很漂亮的古代房子。', example: '公園裡有一座紅色的＿＿。', options: ['樓閣', '不虞匱乏', '徒手', '廟宇'] },
      { id: 'cw-匱', char: '匱', img: 'cw-water-tank.png', charMeaning: '缺少。', word: '不虞匱乏', meaning: '不用擔心不夠。', example: '有了大水庫，大家用水＿＿＿＿。', options: ['不虞匱乏', '攤位', '籌錢', '小宇宙'] },
      { id: 'cw-攤', char: '攤', img: 'cw-night-market.png', charMeaning: '擺開來賣東西的地方。', word: '攤位', meaning: '路邊或市場裡賣東西的小地方。', example: '夜市裡有好多賣吃的＿＿。', options: ['攤位', '冥想', '脈搏', '浩大'] },
      { id: 'cw-冥', char: '冥', img: 'cw-meditate.png', charMeaning: '昏暗、深深的。', word: '冥想', meaning: '閉上眼睛，安靜的想事情。', example: '睡前，姊姊會坐下來＿＿一下。', options: ['冥想', '篷車', '包紮', '瀚海'] },
      { id: 'cw-篷', char: '篷', img: 'cw-wagon.png', charMeaning: '遮雨遮太陽的布。', word: '篷車', meaning: '上面有布蓋著的車子。', example: '馬拉著＿＿慢慢前進。', options: ['篷車', '徒手', '朗誦', '斜坡'] },
      { id: 'cw-徒', char: '徒', img: 'cw-bare-hands.png', charMeaning: '空空的、只用自己。', word: '徒手', meaning: '空著手，不用工具。', example: '叔叔＿＿抓起一條大魚。', options: ['徒手', '籌錢', '廟宇', '樓閣'] },
      { id: 'cw-籌', char: '籌', img: 'cw-raise-money.png', charMeaning: '計畫、想辦法。', word: '籌錢', meaning: '想辦法湊到需要的錢。', example: '班上同學一起＿＿買禮物送老師。', options: ['籌錢', '脈搏', '小宇宙', '不虞匱乏'] },
      { id: 'cw-脈', char: '脈', img: 'cw-pulse.png', charMeaning: '連在一起的血管或山。', word: '脈搏', meaning: '手腕上一跳一跳的跳動。', example: '護士阿姨幫我量＿＿。', options: ['脈搏', '包紮', '浩大', '攤位'] },
      { id: 'cw-紮', char: '紮', img: 'cw-bandage.png', charMeaning: '綁起來。', word: '包紮', meaning: '用布把傷口包好。', example: '媽媽幫我＿＿膝蓋上的傷口。', options: ['包紮', '朗誦', '瀚海', '冥想'] },
      { id: 'cw-誦', char: '誦', img: 'cw-recite-poem.png', charMeaning: '念出來。', word: '朗誦', meaning: '大聲、有感情的念出來。', example: '她站在臺上＿＿一首詩。', options: ['朗誦', '廟宇', '斜坡', '篷車'] },
      { id: 'cw-宇', char: '宇', img: 'cw-temple.png', charMeaning: '房子、空間。', word: '廟宇', meaning: '拜神明的房子。', example: '老街上有一座古老的＿＿。', options: ['廟宇', '小宇宙', '樓閣', '徒手'] },
      { id: 'cw-宙', char: '宙', img: 'cw-inner-world.png', charMeaning: '從古到今的時間。', word: '小宇宙', meaning: '比喻一個人心裡大大的世界。', example: '每個人心裡都有一個＿＿＿。', options: ['小宇宙', '浩大', '不虞匱乏', '籌錢'] },
      { id: 'cw-浩', char: '浩', img: 'cw-big-bridge.png', charMeaning: '很大、很多。', word: '浩大', meaning: '規模非常大。', example: '這座大橋的工程十分＿＿。', options: ['浩大', '瀚海', '攤位', '脈搏'] },
      { id: 'cw-瀚', char: '瀚', img: 'cw-desert.png', charMeaning: '廣大無邊。', word: '瀚海', meaning: '廣大的沙漠或大海。', example: '駱駝隊走在無邊的＿＿裡。', options: ['瀚海', '斜坡', '冥想', '包紮'] }
    ],
    idioms: [
      { id: 'i-目不斜視', situationImg: 'id-focus-class.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 13, 58, 14] }, s: { 3: [['bob', 't'], ['bow', 'kid']] }, at: { book: [48, 64] } },
          bg: 'school', a: { kid: ['🧒', 35, 62, 14], ball: ['⚽', 70, 40, 10], book: ['📖', 35, 42, 10] },
          s: [['上課時，窗外有人在踢球。', [['in', 'kid'], ['pop', 'ball'], ['mv', 'ball', 85, 45]]],
            ['小明的眼睛只看著課本。', [['pop', 'book']]],
            ['他專心的聽老師說話。', [['bow', 'kid']]]] },
        idiom: '目不斜視', char: '斜', meaning: '眼睛不往旁邊看，形容很專心或很規矩。', example: '他上課時目不斜視，非常專心。', situation: '窗外有人在踢球，小明的眼睛卻只看著課本，專心聽老師說話。',
        fill: { options: ['考試時，大家＿＿＿＿，認真寫考卷。', '他上課一直東張西望，一點也不＿＿＿＿。'], clue: '提示：哪一句是說眼睛不亂看、很專心？', explain: '第一句用得對：大家專心寫考卷。第二句東張西望，正好相反。' } },
      { id: 'i-束之高閣', situationImg: 'id-dusty-books.png',
        anim: { bg: 'room', a: { kid: ['🧒', 30, 62, 14], book: ['📚', 50, 62, 11], box: ['📦', 75, 25, 11] },
          s: [['哥哥買了一套新書。', [['in', 'kid'], ['pop', 'book']]],
            ['他只看了一頁，就把書放到櫃子最上面。', [['mv', 'book', 75, 35], ['pop', 'box']]],
            ['書從此再也沒有被打開。', [['shake', 'box']]]] },
        idiom: '束之高閣', char: '閣', meaning: '把東西綁起來放在高處，比喻放著不用。', example: '這台鋼琴買回來就被束之高閣，沒有人彈。', situation: '哥哥買了一套新書，只看了一頁就放到櫃子最上面，再也沒打開。',
        fill: { options: ['他買了很多運動器材，卻都＿＿＿＿。', '這本字典她天天在用，從不＿＿＿＿。'], clue: '提示：哪一句是說東西放著不用？', explain: '第一句用得對：器材買了卻不用。第二句天天在用，正好相反。' } },
      { id: 'i-略勝一籌', situationImg: 'id-close-race.png',
        anim: {
          fix: { at: { flag: [92, 60] } },
          bg: 'park', a: { a: ['🏃', 20, 60, 12], b: ['🏃‍♀️', 20, 75, 12], flag: ['🏁', 85, 55, 12] },
          s: [['兩個人一起比賽跑步。', [['in', 'a'], ['in', 'b'], ['pop', 'flag']]],
            ['他們跑得差不多快。', [['mv', 'a', 70, 60], ['mv', 'b', 72, 75]]],
            ['最後姊姊快了一點點，贏了比賽。', [['mv', 'b', 85, 75], ['jump', 'b']]]] },
        idiom: '略勝一籌', char: '籌', meaning: '比別人稍微好一點。', example: '兩隊實力差不多，紅隊還是略勝一籌。', situation: '兩個人跑得差不多快，最後姊姊只快了一點點，贏了比賽。',
        fill: { options: ['兩幅畫都很美，但這一幅＿＿＿＿。', '他輸了十分，差得很遠，根本不是＿＿＿＿。'], clue: '提示：哪一句是說只好一點點？', explain: '第一句用得對：這幅畫好一點點。第二句差得很遠，不是只差一點。' } },
      { id: 'i-來龍去脈', situationImg: 'id-tell-story.png',
        anim: {
          fix: { s: { 3: [['jump', 't']] } },
          bg: 'school', a: { t: ['👩‍🏫', 25, 58, 14], a: ['🧒', 60, 62, 12], b: ['👧', 80, 62, 12], idea: ['💡', 25, 35, 11] },
          s: [['兩個同學吵架了。', [['in', 'a'], ['in', 'b'], ['shake', 'a']]],
            ['老師請他們從頭到尾說一遍。', [['in', 't'], ['wig', 'b']]],
            ['老師終於弄清楚整件事。', [['pop', 'idea']]]] },
        idiom: '來龍去脈', char: '脈', meaning: '事情從開始到結束的經過。', example: '老師問清楚事情的來龍去脈，才處理吵架的事。', situation: '兩個同學吵架，老師請他們從頭到尾說一遍，終於弄清楚整件事。',
        fill: { options: ['我把這件事的＿＿＿＿說給媽媽聽。', '這碗湯的＿＿＿＿又香又好喝。'], clue: '提示：哪一句是說事情的經過？', explain: '第一句用得對：說出事情的經過。第二句說湯好喝，用錯了。' } },
      { id: 'i-氣宇軒昂', situationImg: 'id-flag-bearer.png',
        anim: {
          fix: { a: { k1: ['👧', 13, 66, 12], k2: ['👦', 82, 66, 12] }, s: { 3: [['jump', 'k1'], ['jump', 'k2']] } },
          bg: 'school', a: { kid: ['🧑', 45, 62, 15], flag: ['🚩', 60, 40, 12], star: ['⭐', 30, 35, 10] },
          s: [['升旗典禮上，旗手走上臺。', [['in', 'kid'], ['pop', 'flag']]],
            ['他抬頭挺胸，精神飽滿。', [['jump', 'kid']]],
            ['大家都覺得他好帥氣。', [['pop', 'star']]]] },
        idiom: '氣宇軒昂', char: '宇', meaning: '精神飽滿、很有氣勢的樣子。', example: '哥哥穿上制服，看起來氣宇軒昂。', situation: '升旗典禮上，旗手抬頭挺胸走上臺，精神飽滿，大家都覺得他好帥氣。',
        fill: { options: ['新來的隊長＿＿＿＿，大家都很佩服。', '他垂頭喪氣、彎腰駝背，一點也不＿＿＿＿。'], clue: '提示：哪一句是說很有精神、很有氣勢？', explain: '第一句用得對：隊長很有精神。第二句垂頭喪氣，正好相反。' } },
      { id: 'i-徒勞無功', situationImg: 'id-sand-castle.png',
        anim: {
          fix: { at: { castle: [55, 80], wave: [90, 80] }, s: { 2: [['mv', 'wave', [55, 80, 1200]], ['out', 'castle']], 3: [['shake', 'kid'], ['mood', 'kid', 'sad']] } },
          bg: 'sea', a: { kid: ['🧒', 30, 65, 14], castle: ['🏰', 55, 68, 12], wave: ['🌊', 90, 68, 14] },
          s: [['小明在海邊堆沙堡。', [['in', 'kid'], ['pop', 'castle']]],
            ['海浪一來，就把沙堡沖垮了。', [['mv', 'wave', 55, 68], ['out', 'castle']]],
            ['他堆了好幾次，都白費力氣。', [['shake', 'kid']]]] },
        idiom: '徒勞無功', char: '徒', meaning: '白白花了力氣，卻沒有成果。', example: '用竹籃打水，只會徒勞無功。', situation: '小明在海邊堆沙堡，海浪一來就沖垮，堆了好幾次都白費力氣。',
        fill: { options: ['他找了一整天鑰匙，結果＿＿＿＿。', '她每天練習，終於學會游泳，並不是＿＿＿＿。'], clue: '提示：哪一句是說白費力氣、沒有成果？', explain: '第一句用得對：找了一整天都沒找到。第二句終於學會了，正好相反。' } }
    ],
    fix: [
      { id: 'fx-斜', char: '斜', wrong: '徐', sentence: '這張照片拍得有點歪斜。', options: ['斜', '徐', '料'], clue: '這裡是說不正，想一想，哪一個字的右邊是「斗」？', explain: '要改成「斜」。不正是「歪斜」；「徐」是徐徐的徐。' },
      { id: 'fx-閣', char: '閣', wrong: '格', sentence: '奶奶家的頂樓有一間小閣樓。', options: ['閣', '格', '各'], clue: '這裡是說屋頂下的小房間，想一想，哪一個字的外面是門？', explain: '要改成「閣」。屋頂下的小房間是「閣樓」；「格」是格子的格。' },
      { id: 'fx-匱', char: '匱', wrong: '櫃', sentence: '那時候糧食非常匱乏。', options: ['匱', '櫃', '潰'], clue: '這裡是說缺少，想一想，哪一個字的外面像一個方框？', explain: '要改成「匱」。缺少是「匱乏」；「櫃」是櫃子的櫃。' },
      { id: 'fx-攤', char: '攤', wrong: '灘', sentence: '路口有一個賣水果的小攤子。', options: ['攤', '灘', '難'], clue: '這裡是說賣東西的地方，想一想，哪一個字的左邊是提手旁？', explain: '要改成「攤」。賣東西的地方是「攤子」；「灘」是沙灘的灘。' },
      { id: 'fx-冥', char: '冥', wrong: '寞', sentence: '他閉上眼睛，安靜的冥想。', options: ['冥', '寞', '莫'], clue: '這裡是說安靜的想事情，想一想，哪一個字的上面是禿寶蓋？', explain: '要改成「冥」。安靜的想事情是「冥想」；「寞」是寂寞的寞。' },
      { id: 'fx-篷', char: '篷', wrong: '蓬', sentence: '下雨了，大家趕快躲進帳篷。', options: ['篷', '蓬', '逢'], clue: '這裡是說露營的布屋，想一想，哪一個字的上面是竹字頭？', explain: '要改成「篷」。露營的布屋是「帳篷」；「蓬」是蓬鬆的蓬。' },
      { id: 'fx-徒', char: '徒', wrong: '途', sentence: '登山隊徒步走了一整天。', options: ['徒', '途', '陡'], clue: '這裡是說用腳走路，想一想，哪一個字的左邊是雙人旁？', explain: '要改成「徒」。用腳走路是「徒步」；「途」是路途的途。' },
      { id: 'fx-籌', char: '籌', wrong: '壽', sentence: '學校正在籌辦園遊會。', options: ['籌', '壽', '疇'], clue: '這裡是說事前計畫，想一想，哪一個字的上面是竹字頭？', explain: '要改成「籌」。事前計畫是「籌辦」；「壽」是壽星的壽。' },
      { id: 'fx-脈', char: '脈', wrong: '派', sentence: '中醫師幫奶奶把脈。', options: ['脈', '派', '旅'], clue: '這裡是說手腕上跳動的血管，想一想，哪一個字的左邊是月字旁？', explain: '要改成「脈」。摸手腕看身體好不好是「把脈」；「派」是派對的派。' },
      { id: 'fx-紮', char: '紮', wrong: '札', sentence: '護士幫他包紮傷口。', options: ['紮', '札', '繫'], clue: '這裡是說用布綁好，想一想，哪一個字的下面是糸？', explain: '要改成「紮」。用布把傷口綁好是「包紮」；「札」是書信的意思。' },
      { id: 'fx-誦', char: '誦', wrong: '通', sentence: '我們一起朗誦課文。', options: ['誦', '通', '桶'], clue: '這裡是說大聲念出來，想一想，哪一個字的左邊是言字旁？', explain: '要改成「誦」。大聲念出來是「朗誦」；「通」是交通的通。' },
      { id: 'fx-宇', char: '宇', wrong: '字', sentence: '山上有一座古老的廟宇。', options: ['宇', '字', '于'], clue: '這裡是說拜神明的房子，想一想，哪一個字的下面是「于」？', explain: '要改成「宇」。拜神明的房子是「廟宇」；「字」是寫字的字。' },
      { id: 'fx-宙', char: '宙', wrong: '由', sentence: '太空人飛出去探索宇宙。', options: ['宙', '由', '笛'], clue: '這裡是說無邊的太空，想一想，哪一個字的上面是寶蓋頭？', explain: '要改成「宙」。無邊的太空是「宇宙」；「由」是自由的由。' },
      { id: 'fx-浩', char: '浩', wrong: '告', sentence: '一支浩大的隊伍走過街道。', options: ['浩', '告', '造'], clue: '這裡是說很大，想一想，哪一個字的左邊是三點水？', explain: '要改成「浩」。很大是「浩大」；「告」是告訴的告。' },
      { id: 'fx-瀚', char: '瀚', wrong: '翰', sentence: '夜空中有一條浩瀚的銀河。', options: ['瀚', '翰', '漢'], clue: '這裡是說廣大無邊，想一想，哪一個字的左邊是三點水？', explain: '要改成「瀚」。廣大無邊是「浩瀚」；「翰」是羽毛、毛筆的意思。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿位」是賣東西的小地方。', sentence: '他在夜市擺了一個＿位。', frame: '＿位', options: ['攤', '灘'], answer: '攤', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「攤」；「灘」是沙灘的灘，左邊是三點水。' },
      { id: 's2', meaning: '「沙＿」是海邊的沙地。', sentence: '我們在沙＿上堆城堡。', frame: '沙＿', options: ['灘', '攤'], answer: '灘', clue: '提示：這個字的左邊是三點水。', explain: '答案是「灘」；「攤」是攤位的攤，左邊是提手旁。' },
      { id: 's3', meaning: '「帳＿」是露營時睡覺的布屋。', sentence: '我們在山上搭起帳＿。', frame: '帳＿', options: ['篷', '蓬'], answer: '篷', clue: '提示：這個字的上面是竹字頭。', explain: '答案是「篷」；「蓬」是蓬鬆的蓬，上面是草字頭。' },
      { id: 's4', meaning: '「＿鬆」是軟軟、鼓鼓的。', sentence: '剛吹乾的頭髮很＿鬆。', frame: '＿鬆', options: ['蓬', '篷'], answer: '蓬', clue: '提示：這個字的上面是草字頭。', explain: '答案是「蓬」；「篷」是帳篷的篷，上面是竹字頭。' },
      { id: 's5', meaning: '「＿錢」是想辦法湊到需要的錢。', sentence: '大家一起＿錢買禮物。', frame: '＿錢', options: ['籌', '壽'], answer: '籌', clue: '提示：這個字的上面是竹字頭。', explain: '答案是「籌」；「壽」是壽星的壽，上面沒有竹字頭。' },
      { id: 's6', meaning: '「＿星」是過生日的人。', sentence: '今天的＿星是奶奶。', frame: '＿星', options: ['壽', '籌'], answer: '壽', clue: '提示：這個字的上面沒有竹字頭。', explain: '答案是「壽」；「籌」是籌錢的籌，上面是竹字頭。' },
      { id: 's7', meaning: '「山＿」是很多高峰連成一長串。', sentence: '中央山＿又高又長。', frame: '山＿', options: ['脈', '派'], answer: '脈', clue: '提示：這個字的左邊是月字旁。', explain: '答案是「脈」；「派」是派對的派，左邊是三點水。' },
      { id: 's8', meaning: '「＿對」是大家一起慶祝的聚會。', sentence: '週末有一場生日＿對。', frame: '＿對', options: ['派', '脈'], answer: '派', clue: '提示：這個字的左邊是三點水。', explain: '答案是「派」；「脈」是山脈的脈，左邊是月字旁。' },
      { id: 's9', meaning: '「朗＿」是大聲、有感情的念出來。', sentence: '她在臺上朗＿詩歌。', frame: '朗＿', options: ['誦', '通'], answer: '誦', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「誦」；「通」是交通的通，外面是辵字旁。' },
      { id: 's10', meaning: '「交＿」是車子和行人來來往往。', sentence: '上學時間，路口的交＿很擁擠。', frame: '交＿', options: ['通', '誦'], answer: '通', clue: '提示：這個字的外面是辵字旁。', explain: '答案是「通」；「誦」是朗誦的誦，左邊是言字旁。' },
      { id: 's11', meaning: '「＿樓」是屋頂下的小房間。', sentence: '我在＿樓找到舊玩具。', frame: '＿樓', options: ['閣', '格'], answer: '閣', clue: '提示：這個字的外面是門。', explain: '答案是「閣」；「格」是格子的格，左邊是木字旁。' },
      { id: 's12', meaning: '「＿子」是一個個方框。', sentence: '作業簿上畫滿了＿子。', frame: '＿子', options: ['格', '閣'], answer: '格', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「格」；「閣」是閣樓的閣，外面是門。' }
    ],
    listen: [
      { id: 'l1', text: '缺少、不夠用。', answer: 0, options: [{ text: '匱乏', img: 'lacking.png' }, { text: '稀有', img: 'rare.png' }, { text: '浩瀚', img: 'vast.png' }, { text: '呼應', img: 'echo.png' }] },
      { id: 'l2', text: '很少見。', answer: 0, options: [{ text: '稀有', img: 'rare.png' }, { text: '匱乏', img: 'lacking.png' }, { text: '斜斜', img: 'slanted.png' }, { text: '荒野', img: 'wild.png' }] },
      { id: 'l3', text: '用腳走路，不坐車。', answer: 0, options: [{ text: '徒步', img: 'hike.png' }, { text: '紮營', img: 'camp.png' }, { text: '背誦', img: 'recite.png' }, { text: '籌備', img: 'prepare.png' }] },
      { id: 'l4', text: '事前計畫、安排好需要的東西。', answer: 0, options: [{ text: '籌備', img: 'prepare.png' }, { text: '憧憬', img: 'dream.png' }, { text: '徒步', img: 'hike.png' }, { text: '帳篷', img: 'tent.png' }] },
      { id: 'l5', text: '搭好帳篷住下來。', answer: 0, options: [{ text: '紮營', img: 'camp.png' }, { text: '閣樓', img: 'attic.png' }, { text: '埡口', img: 'pass.png' }, { text: '童軍團', img: 'scouts.png' }] },
      { id: 'l6', text: '把書上的內容記熟，唸出來。', answer: 0, options: [{ text: '背誦', img: 'recite.png' }, { text: '舊書攤', img: 'book-stall.png' }, { text: '呼應', img: 'echo.png' }, { text: '冥冥之中', img: 'fate.png' }] },
      { id: 'l7', text: '非常廣大，看不到邊。', answer: 0, options: [{ text: '浩瀚', img: 'vast.png' }, { text: '斜斜', img: 'slanted.png' }, { text: '匱乏', img: 'lacking.png' }, { text: '窸窸窣窣', img: 'rustle.png' }] },
      { id: 'l8', text: '露營時搭起來睡覺的布屋。', answer: 0, options: [{ text: '帳篷', img: 'tent.png' }, { text: '山脈', img: 'mountains.png' }, { text: '宇宙', img: 'universe.png' }, { text: '荒野', img: 'wild.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＡ的東西（課文的「斜斜的閣樓」） */
      intro: { example: '斜斜的閣樓', img: 'ph-slanted-attic.png',
        parts: [{ text: '斜斜', role: '樣子' }, { text: '的閣樓', role: '東西' }],
        explain: '用兩個一樣的字說出東西的樣子，念起來好聽，也讓人好像看到了。' },
      pick: [
        { id: 'ph1', img: 'ph-slanted-attic.png', before: '屋頂上有一間', join: '', noun: '的閣樓', ask: '閣樓是什麼樣子', look: '再看看圖片，閣樓的屋頂歪歪的，一邊高一邊低。', options: ['斜斜', '圓圓', '軟軟', '長長'], clue: '提示：屋頂歪歪的，不是平平的。', explain: '答案是「斜斜」，是「斜斜的閣樓」。' },
        { id: 'ph2', img: 'ph-round-moon.png', before: '天上掛著', join: '', noun: '的月亮', ask: '月亮是什麼樣子', look: '再看看圖片，中秋節的月亮像一個大盤子。', options: ['圓圓', '斜斜', '長長', '軟軟'], clue: '提示：月亮像盤子。', explain: '答案是「圓圓」，是「圓圓的月亮」。' },
        { id: 'ph3', img: 'ph-tall-tree.png', before: '校門口有一棵', join: '', noun: '的大樹', ask: '大樹是什麼樣子', look: '再看看圖片，大樹比教室還要高。', options: ['高高', '小小', '軟軟', '圓圓'], clue: '提示：比教室還要高。', explain: '答案是「高高」，是「高高的大樹」。' },
        { id: 'ph4', img: 'ph-soft-quilt.png', before: '床上鋪著', join: '', noun: '的棉被', ask: '棉被是什麼樣子', look: '再看看圖片，小貓在棉被上陷了下去。', options: ['軟軟', '斜斜', '高高', '長長'], clue: '提示：一坐上去就陷下去。', explain: '答案是「軟軟」，是「軟軟的棉被」。' },
        { id: 'ph5', img: 'ph-long-hair.png', before: '姊姊有一頭', join: '', noun: '的頭髮', ask: '頭髮是什麼樣子', look: '再看看圖片，姊姊的頭髮一直垂到腰。', options: ['長長', '圓圓', '小小', '高高'], clue: '提示：頭髮垂到腰。', explain: '答案是「長長」，是「長長的頭髮」。' },
        { id: 'ph6', img: 'ph-tiny-ant.png', before: '地上有一隻', join: '', noun: '的螞蟻', ask: '螞蟻是什麼樣子', look: '再看看圖片，螞蟻比一粒米還要小。', options: ['小小', '高高', '斜斜', '長長'], clue: '提示：比一粒米還要小。', explain: '答案是「小小」，是「小小的螞蟻」。' }
      ],
      say: [],
      /* 第二個短語：Ａ來Ａ去（課文的「翻來翻去」） */
      phrase2: {
        intro: { example: '翻來翻去', img: 'pq-flip-book.png',
          parts: [{ text: '翻來', role: '做一次' }, { text: '翻去', role: '再做一次' }],
          explain: '用「Ａ來Ａ去」表示同一個動作一直重複，做了好多次。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-flip-book.png', before: '我把新買的書', join: '', noun: '，看個不停', ask: '我怎麼看書', look: '再看看圖片，小孩抱著書，一頁一頁翻個不停。', options: ['翻來翻去', '飛來飛去', '游來游去', '走來走去'], clue: '提示：手一直在翻書頁。', explain: '答案是「翻來翻去」，完整的句子是「我把新買的書翻來翻去，看個不停」。' },
          { id: 'p2-pq2', img: 'pq-dog-run.png', before: '小狗在草地上', join: '', noun: '，好開心', ask: '小狗在做什麼', look: '再看看圖片，小狗在草地上到處跑。', options: ['跑來跑去', '翻來翻去', '游來游去', '飛來飛去'], clue: '提示：小狗用四條腿到處跑。', explain: '答案是「跑來跑去」，完整的句子是「小狗在草地上跑來跑去，好開心」。' },
          { id: 'p2-pq3', img: 'pq-butterfly.png', before: '蝴蝶在花叢裡', join: '', noun: '，真漂亮', ask: '蝴蝶在做什麼', look: '再看看圖片，蝴蝶拍著翅膀，在花朵之間轉來轉去。', options: ['飛來飛去', '跑來跑去', '游來游去', '翻來翻去'], clue: '提示：蝴蝶用翅膀。', explain: '答案是「飛來飛去」，完整的句子是「蝴蝶在花叢裡飛來飛去，真漂亮」。' },
          { id: 'p2-pq4', img: 'pq-fish-swim.png', before: '小魚在池塘裡', join: '', noun: '，真自在', ask: '小魚在做什麼', look: '再看看圖片，小魚在水裡到處游。', options: ['游來游去', '飛來飛去', '走來走去', '翻來翻去'], clue: '提示：小魚在水裡。', explain: '答案是「游來游去」，完整的句子是「小魚在池塘裡游來游去，真自在」。' },
          { id: 'p2-pq5', img: 'pq-dad-pace.png', before: '爸爸著急的在門口', join: '', noun: '，等妹妹回家', ask: '爸爸在做什麼', look: '再看看圖片，爸爸在門口一直來回踱步。', options: ['走來走去', '游來游去', '飛來飛去', '跑來跑去'], clue: '提示：爸爸用腳慢慢的來回。', explain: '答案是「走來走去」，完整的句子是「爸爸著急的在門口走來走去，等妹妹回家」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-flip-book.png', parts: ['翻來', '翻去'] },
          { id: 'pq2', img: 'pq-dog-run.png', parts: ['跑來', '跑去'] },
          { id: 'pq3', img: 'pq-butterfly.png', parts: ['飛來', '飛去'] },
          { id: 'pq4', img: 'pq-fish-swim.png', parts: ['游來', '游去'] },
          { id: 'pq5', img: 'pq-dad-pace.png', parts: ['走來', '走去'] }
        ]
      },
      words: [
        { word: '冥冥之中', meaning: '好像有一股看不見的力量在安排。', img: 'fate.png' },
        { word: '憧憬', meaning: '對未來美好的事充滿想像和期待。', img: 'dream.png' }
      ],
      choose: [
        { id: 'pw1', word: '冥冥之中', options: ['冥冥之中，我和搬走的好朋友在車站重逢了。', '我冥冥之中大聲的唱歌。'], clue: '提示：想一想，「冥冥之中」是不是好像有看不見的力量在安排？', explain: '第一句用得對：好像有人安排兩人重逢。大聲唱歌說不通。' },
        { id: 'pw2', word: '憧憬', options: ['她憧憬著長大後當一位太空人。', '他憧憬的把垃圾丟進垃圾桶。'], clue: '提示：想一想，「憧憬」是不是對未來有美好的期待？', explain: '第一句用得對：對未來有期待。丟垃圾說不通。' }
      ],
      make: [
        { id: 'pm1', word: '冥冥之中', clue: '提示：想想看，有沒有很巧合、好像被安排好的事？', model: '冥冥之中，我撿到的小狗正好是鄰居走失的。' },
        { id: 'pm2', word: '憧憬', clue: '提示：想想看，你對未來有什麼美好的想像？', model: '我憧憬著有一天能到南極看企鵝。' }
      ]
    },
    pattern: [
      { key: 'yidan', id: 'yd', title: '一旦……，就……', img: 'yidan.png',
        meaning: '「一旦」說假設發生的事，「就」說一定會有的結果。',
        examples: ['一旦買到新書，作者就會興奮得睡不著。'],
        match: [
          { id: 'pt-yd-m1', img: 'pt-rain-field.png', front: '一旦下大雨，', options: ['操場就會變得溼答答。', '下大雨就是下雨啊。', '就很像是一旦下雨。'], clue: '提示：下大雨後，操場會怎麼樣？', explain: '答案是「操場就會變得溼答答」：說出一定會有的結果。' },
          { id: 'pt-yd-m2', img: 'pt-dog-tail.png', front: '小狗一旦看到主人，', options: ['就開心的搖尾巴。', '就是一隻小狗。', '就看到了主人。'], clue: '提示：小狗看到主人會怎麼樣？', explain: '答案是「就開心的搖尾巴」：說出一定會有的結果。' },
          { id: 'pt-yd-m3', img: 'pt-ice-melt.png', front: '冰淇淋一旦放在太陽下，', options: ['就會很快融化。', '就是冰淇淋。', '就很太陽。'], clue: '提示：冰淇淋晒太陽會怎麼樣？', explain: '答案是「就會很快融化」：說出一定會有的結果。' }
        ],
        conj: [
          { id: 'pt-yd-c1', full: '一旦答應了別人，就要做到。', img: 'pt-promise.png', sentence: '＿＿答應了別人，＿要做到。', options: ['一旦……，就……', '既……又……', '……卻……'], clue: '提示：要是答應了，該怎麼做？數數看有幾個空格。', explain: '答案是「一旦……，就……」：一旦答應，就要做到。' },
          { id: 'pt-yd-c2', full: '一旦開始下雪，路就會變滑。', img: 'pt-snow-road.png', sentence: '＿＿開始下雪，路＿會變滑。', options: ['一旦……，就……', '既……又……', '……卻……'], clue: '提示：要是下雪了，路會怎麼樣？數數看有幾個空格。', explain: '答案是「一旦……，就……」：一旦下雪，路就會變滑。' },
          { id: 'pt-yd-c3', full: '弟弟一旦打開電視，就不想寫功課。', img: 'pt-tv-homework.png', sentence: '弟弟＿＿打開電視，＿不想寫功課。', options: ['一旦……，就……', '既……又……', '……卻……'], clue: '提示：要是打開電視，弟弟會怎麼樣？數數看有幾個空格。', explain: '答案是「一旦……，就……」：一旦打開電視，就不想寫功課。' }
        ],
        half: [
          { id: 'pt-yd-h1', front: '一旦養了寵物，', clue: '提示：養了寵物以後要做什麼？記得要說「就」。', model: '就要好好照顧牠。' },
          { id: 'pt-yd-h2', front: '一旦上課遲到，', clue: '提示：遲到了會怎麼樣？記得要說「就」。', model: '就會錯過老師說的重點。' }
        ],
        whole: [
          { id: 'pt-yd-w1', clue: '提示：先用「一旦」說一件可能發生的事，再用「就」說會有的結果。', model: '一旦天黑了，路燈就會亮起來。' }
        ] },
      { key: 'jiyou', id: 'jy', title: '既……又……', img: 'jiyou.png',
        meaning: '用「既」和「又」，說出同一個人或東西同時有兩種樣子或感覺。',
        examples: ['半夜聽到黑熊的吼聲，作者和朋友既害怕又開心。'],
        match: [
          { id: 'pt-jy-m1', img: 'pt-stage.png', front: '第一次上臺表演，我', options: ['既緊張又期待。', '既走上臺上。', '又上臺表演。'], clue: '提示：第一次上臺，心裡有哪兩種感覺？', explain: '答案是「既緊張又期待」：同時有兩種感覺。' },
          { id: 'pt-jy-m2', img: 'pt-bright-class.png', front: '我們的教室', options: ['既明亮又乾淨。', '既是間教室。', '又是我們的。'], clue: '提示：教室有哪兩種樣子？', explain: '答案是「既明亮又乾淨」：同時有兩種樣子。' },
          { id: 'pt-jy-m3', img: 'pt-cake.png', front: '奶奶做的蛋糕', options: ['既香又甜。', '既蛋糕。', '又奶奶。'], clue: '提示：蛋糕吃起來怎麼樣？', explain: '答案是「既香又甜」：同時有兩種好。' }
        ],
        conj: [
          { id: 'pt-jy-c1', full: '小貓既可愛又調皮。', img: 'pt-naughty-cat.png', sentence: '小貓＿可愛＿調皮。', options: ['既……又……', '一旦……，就……', '……卻……'], clue: '提示：小貓同時有兩種樣子。數數看有幾個空格。', explain: '答案是「既……又……」：小貓既可愛又調皮。' },
          { id: 'pt-jy-c2', full: '這雙運動鞋既輕巧又好走。', img: 'pt-light-shoes.png', sentence: '這雙運動鞋＿輕巧＿好走。', options: ['既……又……', '一旦……，就……', '……卻……'], clue: '提示：鞋子同時有兩種好。數數看有幾個空格。', explain: '答案是「既……又……」：鞋子既輕巧又好走。' },
          { id: 'pt-jy-c3', full: '這本書既有趣又好懂。', img: 'pt-fun-book.png', sentence: '這本書＿有趣＿好懂。', options: ['既……又……', '一旦……，就……', '……卻……'], clue: '提示：書同時有兩種好。數數看有幾個空格。', explain: '答案是「既……又……」：書既有趣又好懂。' }
        ],
        half: [
          { id: 'pt-jy-h1', front: '我的好朋友', clue: '提示：好朋友有哪兩種樣子？記得要說「既」和「又」。', model: '既聰明又熱心。' },
          { id: 'pt-jy-h2', front: '海邊的風', clue: '提示：海風吹起來怎麼樣？記得要說「既」和「又」。', model: '既涼爽又舒服。' }
        ],
        whole: [
          { id: 'pt-jy-w1', clue: '提示：說一個人或東西，再用「既」和「又」說出它的兩種樣子。', model: '露營的夜晚既安靜又美麗。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'quote', name: '引用', meaning: '在文章裡借用別人說過的話、名言或俗語，讓內容更有力量。', example: '課文借用愛因斯坦說的話，告訴我們：對世界感到神祕、驚嘆，是最美、最深的感情。',
          show: { sentence: '俗話說：「讀萬卷書，行萬里路。」', mark: ['「讀萬卷書，行萬里路。」'] },
          yesno: [
            { id: 'rh-qt-y1', sentence: '奶奶常說：「吃飯要細嚼慢嚥。」', answer: true, mark: ['「吃飯要細嚼慢嚥。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '是引用：借用了奶奶常說的話。' },
            { id: 'rh-qt-y2', sentence: '我今天吃了一碗飯。', answer: false, clue: '提示：這句話有沒有借用別人說過的話？', explain: '不是引用：這句話只說自己做的事。' }
          ],
          pick: [
            { id: 'rh-qt-p1', options: ['俗話說：「好奇心是學習的開始。」', '我很好奇。'], mark: ['「好奇心是學習的開始。」'], clue: '提示：哪一句借用了別人說的話？', explain: '借用常聽到的話，是引用。' },
            { id: 'rh-qt-p2', options: ['爸爸常說：「天下無難事，只怕有心人。」', '爸爸在工作。'], mark: ['「天下無難事，只怕有心人。」'], clue: '提示：哪一句借用了爸爸常說的話？', explain: '借用爸爸常說的名言，是引用。' },
            { id: 'rh-qt-p3', options: ['古人說：「三人行，必有我師。」', '我們三個人一起走。', '老師在教室。'], mark: ['「三人行，必有我師。」'], clue: '提示：哪一句借用了古人說的話？', explain: '「三人行，必有我師」是借用古人的話。' },
            { id: 'rh-qt-p4', options: ['俗語說：「一分耕耘，一分收穫。」', '農夫在田裡工作。', '稻子長大了。'], mark: ['「一分耕耘，一分收穫。」'], clue: '提示：哪一句借用了俗語？', explain: '「一分耕耘，一分收穫」是借用俗語。' },
            { id: 'rh-qt-p5', options: ['老師說：「書是最好的朋友。」', '我喜歡看書。', '書架上有很多書。', '我借了一本書。'], mark: ['「書是最好的朋友。」'], clue: '提示：哪一句借用了老師說的話？', explain: '借用老師說的話，是引用。' },
            { id: 'rh-qt-p6', options: ['有句話說：「千里之行，始於足下。」', '我們走了很遠。', '他穿上鞋子。', '路很長。'], mark: ['「千里之行，始於足下。」'], clue: '提示：哪一句借用了大家常說的話？', explain: '「千里之行，始於足下」是借用常說的話。' }
          ] },
        { key: 'sound', name: '狀聲詞', meaning: '把聽到的聲音寫出來，讓人好像聽到了聲音。', example: '課文寫林子裡傳出「窸窸窣窣」的聲響，讓人好像也聽到夜裡有東西在草叢中走動。',
          show: { sentence: '帳篷外傳來沙沙的腳步聲。', mark: ['沙沙'] },
          yesno: [
            { id: 'rh-so-y1', sentence: '營火劈哩啪啦的燒著。', answer: true, mark: ['劈哩啪啦'], clue: '提示：這句話有沒有把聽到的聲音寫出來？', explain: '是狀聲詞：「劈哩啪啦」是木頭燒起來的聲音。' },
            { id: 'rh-so-y2', sentence: '營火燒得很旺。', answer: false, clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '不是狀聲詞：這句話沒有寫出聲音。' }
          ],
          pick: [
            { id: 'rh-so-p1', options: ['貓頭鷹咕咕咕的叫。', '樹上有一隻貓頭鷹。'], mark: ['咕咕咕'], clue: '提示：哪一句寫出了貓頭鷹的叫聲？', explain: '「咕咕咕」是貓頭鷹的叫聲，是狀聲詞。' },
            { id: 'rh-so-p2', options: ['雨點滴滴答答的打在帳篷上。', '外面在下雨。'], mark: ['滴滴答答'], clue: '提示：哪一句寫出了雨的聲音？', explain: '「滴滴答答」是雨聲，是狀聲詞。' },
            { id: 'rh-so-p3', options: ['溪水嘩啦嘩啦的流著。', '山谷裡有一條溪。', '溪水很清。'], mark: ['嘩啦嘩啦'], clue: '提示：哪一句寫出了溪水的聲音？', explain: '「嘩啦嘩啦」是溪水聲，是狀聲詞。' },
            { id: 'rh-so-p4', options: ['肚子咕嚕咕嚕的叫。', '我肚子餓了。', '晚餐還沒好。'], mark: ['咕嚕咕嚕'], clue: '提示：哪一句寫出了肚子的聲音？', explain: '「咕嚕咕嚕」是肚子餓的聲音，是狀聲詞。' },
            { id: 'rh-so-p5', options: ['青蛙呱呱呱的唱個不停。', '池塘邊有青蛙。', '青蛙是綠色的。', '晚上很涼。'], mark: ['呱呱呱'], clue: '提示：哪一句寫出了青蛙的叫聲？', explain: '「呱呱呱」是青蛙的叫聲，是狀聲詞。' },
            { id: 'rh-so-p6', options: ['拉鍊嘶的一聲被拉開了。', '他拉開拉鍊。', '帳篷有拉鍊。', '天快亮了。'], mark: ['嘶'], clue: '提示：哪一句寫出了拉鍊的聲音？', explain: '「嘶」是拉鍊的聲音，是狀聲詞。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '老師說：「失敗為成功之母。」', answer: '引用', mark: ['「失敗為成功之母。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '答案是「引用」：借用了老師說的名言。' },
        { id: 'rh2', sentence: '俗話說：「熟能生巧。」多練習就會進步。', answer: '引用', mark: ['「熟能生巧。」'], clue: '提示：這句話有沒有借用俗話？', explain: '答案是「引用」：借用了俗話。' },
        { id: 'rh3', sentence: '風把樹葉吹得沙沙響。', answer: '狀聲詞', mark: ['沙沙'], clue: '提示：這句話有沒有把聽到的聲音寫出來？', explain: '答案是「狀聲詞」：「沙沙」是樹葉的聲音。' },
        { id: 'rh4', sentence: '鬧鐘鈴鈴鈴的響個不停。', answer: '狀聲詞', mark: ['鈴鈴鈴'], clue: '提示：這句話有沒有寫出鬧鐘的聲音？', explain: '答案是「狀聲詞」：「鈴鈴鈴」是鬧鐘聲。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X08 = d; }
})(this);

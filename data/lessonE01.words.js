/* 二下（翰林）第 1 課〈種子旅行真奇妙〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['我們和種子', '老師和學生', '農夫和小豬', '小王子'], paras: [1, 4], why: '我們出門散步，種子也出發去旅行。' },
      { id: 'wh-shi', key: '事', options: ['種子用不同的方法去旅行', '小狗去上學', '大家去游泳', '貓咪抓老鼠'], paras: [2, 3], why: '鬼針草靠狗和貓，昭和草靠風，用不同方法去旅行。' },
      { id: 'wh-time', key: '時', options: ['天氣好、陽光暖的時候', '下大雨的晚上', '下雪的冬天', '半夜'], paras: [1], why: '課文一開始說天氣好，陽光暖。' },
      { id: 'wh-di', key: '地', options: ['公園裡、小路旁', '教室裡', '海底', '廚房'], paras: [1], why: '種子在公園裡、小路旁出發。' },
      { id: 'wh-wu', key: '物', options: ['鬼針草和昭和草的種子', '蘋果和香蕉', '鉛筆和橡皮擦', '汽車和飛機'], paras: [2, 3], why: '課文介紹鬼針草和昭和草的種子。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['鬼針草的種子有尖刺，會黏在哪裡？', '小狗跑來跑去，種子會被帶到哪裡？'], why: '種子黏在狗毛上，跟著小狗到處跑，就像坐巴士去旅行一樣。' },
      qj: { think: ['課文最後說「走一走，看一看」。', '種子去旅行發現了什麼？我們可以學它嗎？'], why: '作者希望我們像種子一樣，出門走走看看，發現世界新奇又美好。' }
    },
    talkChoices: {
      k1: { good: ['我看過蒲公英的種子，風一吹，它就飛到天上去了。', '我看過鬼針草，它的種子黏在我的褲子上，被我帶回家。'], bad: ['我看過蒲公英的種子，白白的、毛毛的，長在草地上。', '我喜歡去公園旅行，因為那裡有很多花，還有大大的溜滑梯。'], why: '題目要說是哪種種子、怎麼旅行。「白白的、毛毛的」只說樣子，沒有說怎麼旅行；「去公園旅行」說的是自己玩，不是種子。' },
      k2: { good: ['我想坐小鳥飛機，飛到很高的山上去看風景。', '我想坐小河的船，漂到大海去看魚。'], bad: ['我想當一顆圓圓的大種子，長出很多葉子。', '我想坐下來休息，因為今天走路好累。'], why: '題目問想坐什麼去旅行。「圓圓的大種子」沒有說坐什麼；「坐下來休息」是坐著不動，不是去旅行。' }
    },
    hanzi: [
      { id: 'h-公', combo: { type: '會意字', pict: '上面是「八」，表示分開；下面是「厶」，表示自己的。把自己的東西分給大家，就是這個字。' }, char: '公', zhuyin: 'ㄍㄨㄥ', radical: '八', strokes: 4, words: ['公園', '公雞'], say: '公，公雞的公', cloze: '＿雞', img: 'park.png', options: ['公', '分', '松', '翁'], clue: '這個字的上面是「八」，下面是「厶」。', explain: '答案是「公」；「分」的下面是「刀」，「松」的左邊是木字旁，「翁」的下面是「羽」。', parts: ['八', '厶'], story: '把自己的東西分給大家，讓大家一起用，就是「公」。大家一起玩的地方叫「公園」。', sentence: '公雞每天早上喔喔叫。' },
      { id: 'h-園', combo: { type: '形聲字', pict: '外面是「囗」，像圍起來的牆；裡面的「袁」念起來像這個字。圍起來種花草的地方，就是「園」。' }, char: '園', zhuyin: 'ㄩㄢˊ', radical: '囗', strokes: 13, words: ['公園', '花園'], say: '園，花園的園', cloze: '花＿', img: 'park.png', options: ['園', '圓', '團', '遠'], clue: '這個字的外面是大口框，裡面是「袁」。', explain: '答案是「園」；「圓」的裡面是「員」，「團」的裡面是「專」，「遠」的外面是辶。', parts: ['囗', '袁'], story: '用牆圍起來，裡面種滿花草樹木，就是「花園」。', sentence: '奶奶的花園開滿了花。' },
      { id: 'h-旅', combo: { type: '會意字', pict: '左邊像一面旗子，右邊像好幾個人跟在旗子後面走。一群人跟著旗子出門，就是這個字。' }, char: '旅', zhuyin: 'ㄌㄩˇ', radical: '方', strokes: 10, words: ['旅行', '旅客'], say: '旅，旅客的旅', cloze: '＿客', img: 'travel.png', options: ['旅', '族', '旋', '施'], clue: '這個字的左邊是「方」，右下角像兩個人跟著走。', explain: '答案是「旅」；「族」的右下是「矢」，「旋」的右下是「疋」，「施」的右邊是「也」。', parts: ['方', '𠂉', '㐅'], story: '一群人跟著前面的旗子，走到很遠的地方去，就是「旅行」。', sentence: '火車上坐滿了旅客。' },
      { id: 'h-行', combo: { type: '會意字', pict: '這個字像一個十字路口，左右兩邊都是路。人在路上走，就是這個字。' }, char: '行', zhuyin: 'ㄒㄧㄥˊ', radical: '行', strokes: 6, words: ['旅行', '行走'], say: '行，行走的行', cloze: '＿走', img: 'travel.png', options: ['行', '街', '往', '術'], clue: '這個字的左邊是雙人旁，右邊是「亍」。', explain: '答案是「行」；「街」的中間有兩個土，「往」的右邊是「主」，「術」的中間是「朮」。', parts: ['彳', '亍'], story: '左邊、右邊合起來像十字路口，在路上一步一步走，就是「行走」。', sentence: '我們沿著小河慢慢行走。' },
      { id: 'h-針', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['十', 's', '']] }, char: '針', zhuyin: 'ㄓㄣ', radical: '金', strokes: 10, words: ['鬼針草', '打針'], say: '針，打針的針', cloze: '打＿', img: 'beggar-ticks.png', options: ['針', '計', '什', '鈴'], clue: '這個字的左邊是金字旁，右邊是「十」。', explain: '答案是「針」；「計」的左邊是言字旁，「什」的左邊是人字旁，「鈴」的右邊是「令」。', parts: ['金', '十'], story: '左邊是金屬，右邊的「十」像一根細細長長的線。用金屬做的細長東西，就是「針」。', sentence: '我生病了，去醫院打針。', build: { layout: 'lr', show: ['？', '十'], answer: '金', options: ['金', '言', '亻', '木'], clue: '想一想：針是用什麼做的？左邊放這個部首。' } },
      { id: 'h-尖', combo: { type: '會意字', pict: '上面是「小」，下面是「大」。上面小、下面大，頭細細的，就是這個字。' }, char: '尖', zhuyin: 'ㄐㄧㄢ', radical: '小', strokes: 6, words: ['尖', '尖叫'], say: '尖，尖叫的尖', cloze: '＿叫', img: 'sharp.png', options: ['尖', '光', '少', '尚'], clue: '這個字的上面是「小」，下面是「大」。', explain: '答案是「尖」；「光」的下面是「儿」，「少」的下面是一撇，「尚」的下面是「冋」。', parts: ['小', '大'], story: '上面小小的，下面大大的，頭細細的，就是「尖」。', sentence: '看到蟑螂，妹妹嚇得尖叫。' },
      { id: 'h-狗', combo: { layout: 'lr', parts: [['犭', 'm', '動物'], ['句', 's', '']] }, char: '狗', zhuyin: 'ㄍㄡˇ', radical: '犬', strokes: 8, words: ['狗', '小狗'], say: '狗，小狗的狗', cloze: '小＿', img: 'dog.png', options: ['狗', '句', '夠', '拘'], clue: '這個字的左邊是犬字旁，右邊是「句」。', explain: '答案是「狗」；「句」的左邊沒有東西，「夠」的右邊是「多」，「拘」的左邊是提手旁。', parts: ['犭', '句'], story: '左邊是動物，右邊的「句」念起來像這個字。會汪汪叫的動物，就是「狗」。', sentence: '小狗搖著尾巴跑過來。', build: { layout: 'lr', show: ['？', '句'], answer: '犭', options: ['犭', '扌', '口', '木'], clue: '想一想：狗是一種什麼？左邊放這個部首。' } },
      { id: 'h-士', combo: { type: '會意字', pict: '上面一橫長，下面一橫短，中間一豎。像一個站得直直的人，就是這個字。' }, char: '士', zhuyin: 'ㄕˋ', radical: '士', strokes: 3, words: ['巴士', '護士'], say: '士，護士的士', cloze: '護＿', img: 'bus.png', options: ['士', '土', '干', '王'], clue: '這個字上面的橫比較長，下面的橫比較短。', explain: '答案是「士」；「土」是上面短、下面長，「干」的下面沒有橫，「王」有三橫。', parts: ['十', '一'], story: '上長下短是「士」，上短下長是「土」，要看清楚喔！', sentence: '護士阿姨幫我量體溫。' },
      { id: 'h-貓', combo: { layout: 'lr', parts: [['豸', 'm', '動物'], ['苗', 's', '']] }, char: '貓', zhuyin: 'ㄇㄠ', radical: '豸', strokes: 16, words: ['貓', '貓頭鷹'], say: '貓，貓頭鷹的貓', cloze: '＿頭鷹', img: 'cat.png', options: ['貓', '描', '錨', '苗'], clue: '這個字的左邊是「豸」，右邊是「苗」。', explain: '答案是「貓」；「描」的左邊是提手旁，「錨」的左邊是金字旁，「苗」的左邊沒有東西。', parts: ['豸', '苗'], story: '左邊的「豸」是會爬會跳的動物，右邊的「苗」念起來像喵喵叫，就是「貓」。', sentence: '夜裡，貓頭鷹在樹上咕咕叫。', build: { layout: 'lr', show: ['？', '苗'], answer: '豸', options: ['豸', '扌', '金', '木'], clue: '想一想：貓是一種動物，左邊放這個部首。' } },
      { id: 'h-探', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['罙', 's', '']] }, char: '探', zhuyin: 'ㄊㄢˋ', radical: '手', strokes: 11, words: ['探險', '探頭'], say: '探，探頭的探', cloze: '＿頭', img: 'explore.png', options: ['探', '深', '採', '控'], clue: '這個字的左邊是提手旁，右邊是「罙」。', explain: '答案是「探」；「深」的左邊是三點水，「採」的右邊是「采」，「控」的右邊是「空」。', parts: ['扌', '罙'], story: '左邊是手，右邊的「罙」像一個深深的洞。把手伸進洞裡摸一摸，就是「探」。', sentence: '小烏龜從殼裡探頭出來。', build: { layout: 'lr', show: ['？', '罙'], answer: '扌', options: ['扌', '氵', '木', '口'], clue: '想一想：伸進洞裡摸一摸要用什麼？左邊放這個部首。' } },
      { id: 'h-險', combo: { layout: 'lr', parts: [['阝', 'm', '山坡'], ['僉', 's', '']] }, char: '險', zhuyin: 'ㄒㄧㄢˇ', radical: '阜', strokes: 16, words: ['探險', '危險'], say: '險，危險的險', cloze: '危＿', img: 'explore.png', options: ['險', '臉', '檢', '驗'], clue: '這個字的左邊是耳朵旁，右邊是「僉」。', explain: '答案是「險」；「臉」的左邊是肉字旁，「檢」的左邊是木字旁，「驗」的左邊是馬字旁。', parts: ['阝', '僉'], story: '左邊的「阝」是高高的山坡，右邊的「僉」念起來有點像這個字。又高又陡的山坡很不安全，就是「危險」。', sentence: '在馬路上奔跑很危險。', build: { layout: 'lr', show: ['？', '僉'], answer: '阝', options: ['阝', '月', '木', '馬'], clue: '想一想：又高又陡、很不安全的是什麼？左邊放這個部首。' } },
      { id: 'h-黑', combo: { type: '會意字', pict: '下面四點是火，上面是被煙燻黑的窗口。火燒得煙冒出來，把東西燻黑了，就是這個字。' }, char: '黑', zhuyin: 'ㄏㄟ', radical: '黑', strokes: 12, words: ['黑', '黑板'], say: '黑，黑板的黑', cloze: '＿板', img: 'black.png', options: ['黑', '墨', '點', '里'], clue: '這個字的下面有四點，上面是「里」的樣子。', explain: '答案是「黑」；「墨」的下面還有「土」，「點」的右邊有「占」，「里」的下面沒有四點。', parts: ['里', '灬'], story: '下面的四點是火，火燒出黑黑的煙，把東西都燻黑了，就是「黑」。', sentence: '老師在黑板上寫字。' },
      { id: 'h-傘', combo: { type: '會意字', pict: '上面像撐開的傘面，裡面四個「人」像傘骨，下面一豎是傘柄。整個字就像一把撐開的傘。' }, char: '傘', zhuyin: 'ㄙㄢˇ', radical: '人', strokes: 12, words: ['傘', '雨傘'], say: '傘，雨傘的傘', cloze: '雨＿', img: 'umbrella.png', options: ['傘', '金', '全', '命'], clue: '這個字的裡面有四個「人」，下面是「十」。', explain: '答案是「傘」；「金」的裡面沒有四個人，「全」的下面是「王」，「命」的下面是「叩」。', parts: ['人', '从', '从', '十'], story: '上面是傘面，四個人是傘骨，下面是傘柄，整個字就像一把傘。', sentence: '外面下雨了，記得帶雨傘。' },
      { id: 'h-由', combo: { type: '會意字', pict: '「田」的中間那一豎往上長出來，像種子從田裡冒出芽。事情從這裡開始，就是這個字。' }, char: '由', zhuyin: 'ㄧㄡˊ', radical: '田', strokes: 5, words: ['自由自在', '理由'], say: '由，理由的由', cloze: '理＿', img: 'free.png', options: ['由', '田', '甲', '申'], clue: '這個字像「田」，中間那一豎往上長出頭。', explain: '答案是「由」；「田」沒有出頭，「甲」是往下出頭，「申」是上下都出頭。', parts: ['田', '丨'], story: '「田」的中間往上出頭是「由」，往下出頭是「甲」，上下都出頭是「申」。', sentence: '你遲到的理由是什麼？' },
      { id: 'h-妙', combo: { layout: 'lr', parts: [['女', 'm', '女生'], ['少', 's', '']] }, char: '妙', zhuyin: 'ㄇㄧㄠˋ', radical: '女', strokes: 7, words: ['奇妙', '妙招'], say: '妙，妙招的妙', cloze: '＿招', img: 'wonderful.png', options: ['妙', '炒', '秒', '吵'], clue: '這個字的左邊是女字旁，右邊是「少」。', explain: '答案是「妙」；「炒」的左邊是火字旁，「秒」的左邊是禾字旁，「吵」的左邊是口字旁。', parts: ['女', '少'], story: '左邊是女，右邊是少。年紀少的小姑娘，又美又好，就是「妙」。', sentence: '媽媽有讓青菜變好吃的妙招。', build: { layout: 'lr', show: ['？', '少'], answer: '女', options: ['女', '火', '禾', '口'], clue: '想一想：「小姑娘」這個謎語，左邊放什麼部首？' } },
      { id: 'h-哇', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['圭', 's', '']] }, char: '哇', zhuyin: 'ㄨㄚ', radical: '口', strokes: 9, words: ['哇', '哇哇叫'], say: '哇，哇哇叫的哇', cloze: '＿哇叫', img: 'wow.png', options: ['哇', '娃', '蛙', '佳'], clue: '這個字的左邊是口字旁，右邊是「圭」。', explain: '答案是「哇」；「娃」的左邊是女字旁，「蛙」的左邊是虫字旁，「佳」的左邊是人字旁。', parts: ['口', '圭'], story: '左邊是嘴巴，右邊的「圭」念起來有點像這個字。張開嘴巴發出的聲音，就是「哇」。', sentence: '小寶寶肚子餓得哇哇叫。', build: { layout: 'lr', show: ['？', '圭'], answer: '口', options: ['口', '女', '虫', '亻'], clue: '想一想：發出聲音要用什麼？左邊放這個部首。' } },
      { id: 'h-世', combo: { type: '會意字', pict: '像三個「十」連在一起，三十年就是一代人，代代相傳，就是這個字。' }, char: '世', zhuyin: 'ㄕˋ', radical: '一', strokes: 5, words: ['世界', '世上'], say: '世，世上的世', cloze: '＿上', img: 'world.png', options: ['世', '也', '七', '山'], clue: '這個字像三個「十」連在一起，下面一橫托住。', explain: '答案是「世」；「也」、「七」、「山」都沒有三個「十」的樣子。', parts: ['廿', '十', '一'], story: '三個十連起來是三十，三十年是一代，一代一代傳下去，就是「世」。', sentence: '世上只有媽媽好。' },
      { id: 'h-界', combo: { layout: 'tb', parts: [['田', 'm', '田地'], ['介', 's', '']] }, char: '界', zhuyin: 'ㄐㄧㄝˋ', radical: '田', strokes: 9, words: ['世界', '邊界'], say: '界，邊界的界', cloze: '邊＿', img: 'world.png', options: ['界', '介', '果', '畏'], clue: '這個字的上面是「田」，下面是「介」。', explain: '答案是「界」；「介」的上面沒有田，「果」的下面是「木」，「畏」的下面是「𧘇」。', parts: ['田', '介'], story: '上面是田，下面的「介」念起來像這個字。兩塊田中間分開的線，就是「邊界」。', sentence: '這條河是兩個村子的邊界。', build: { layout: 'tb', show: ['？', '介'], answer: '田', options: ['田', '日', '口', '目'], clue: '想一想：分開的是什麼地？上面放這個部首。' } }
    ],
    vocab: [
      { id: 'v-散步', cloze: true, clozeOptions: ['散步', '睡覺', '洗澡', '寫字'], word: '散步', meaning: '慢慢走路、到處逛逛。', example: '晚飯後，我們去公園＿＿。', img: 'walk.png', options: ['散步', '公園', '狗', '傘'] },
      { id: 'v-公園', cloze: true, clozeOptions: ['公園', '冰箱', '書包', '鉛筆'], word: '公園', meaning: '有花草樹木、讓大家休息遊玩的地方。', example: '＿＿裡有好多花和大樹。', img: 'park.png', options: ['公園', '種子', '公車', '自由自在'] },
      { id: 'v-種子', cloze: true, clozeOptions: ['種子', '石頭', '玩具', '鞋子'], word: '種子', meaning: '植物結出來、可以長出新植物的小顆粒。', example: '我把＿＿埋在土裡，等它發芽。', img: 'seeds.png', options: ['種子', '旅行', '貓', '奇妙'] },
      { id: 'v-旅行', cloze: true, clozeOptions: ['旅行', '睡覺', '吵架', '生病'], word: '旅行', meaning: '到別的地方去遊玩。', example: '暑假時，我們全家去花蓮＿＿。', img: 'travel.png', options: ['旅行', '鬼針草', '探險', '哇'] },
      { id: 'v-鬼針草', cloze: true, clozeOptions: ['鬼針草', '向日葵', '玫瑰花', '仙人掌'], word: '鬼針草', meaning: '一種野生植物，結出的果實有尖刺，會黏在衣服上。', example: '我的褲子上黏了好多＿＿＿的種子。', img: 'beggar-ticks.png', options: ['鬼針草', '尖', '昭和草', '世界'] },
      { id: 'v-尖', cloze: true, clozeOptions: ['尖', '圓', '軟', '胖'], word: '尖', meaning: '東西的頭很細、很利。', example: '鉛筆削得好＿，要小心喔！', img: 'sharp.png', options: ['尖', '巴士', '黑', '散步'] },
      { id: 'v-巴士', cloze: true, clozeOptions: ['巴士', '雨傘', '枕頭', '碗盤'], word: '巴士', meaning: '可以載很多人的大車子。', example: '我們坐＿＿去動物園。', img: 'bus.png', options: ['巴士', '狗', '傘', '公園'] },
      { id: 'v-狗', cloze: true, clozeOptions: ['狗', '花', '書', '碗'], word: '狗', meaning: '會汪汪叫、愛搖尾巴的動物。', example: '我家養了一隻小＿。', img: 'dog.png', options: ['狗', '公車', '自由自在', '種子'] },
      { id: 'v-公車', cloze: true, clozeOptions: ['公車', '書桌', '月亮', '鍋子'], word: '公車', meaning: '照固定路線行駛、讓大家搭乘的交通工具。', example: '每天早上，我搭＿＿去上學。', img: 'city-bus.png', options: ['公車', '貓', '奇妙', '旅行'] },
      { id: 'v-貓', cloze: true, clozeOptions: ['貓', '牛', '車', '樹'], word: '貓', meaning: '會喵喵叫、愛抓老鼠的動物。', example: '小＿喵喵叫，想吃魚。', img: 'cat.png', options: ['貓', '探險', '哇', '鬼針草'] },
      { id: 'v-探險', cloze: true, clozeOptions: ['探險', '睡覺', '吃飯', '洗澡'], word: '探險', meaning: '到沒去過的地方，看看新奇的事。', example: '我們拿著手電筒去山洞＿＿。', img: 'explore.png', options: ['探險', '昭和草', '世界', '尖'] },
      { id: 'v-昭和草', cloze: true, clozeOptions: ['昭和草', '西瓜', '番茄', '香蕉'], word: '昭和草', meaning: '一種野生植物，果實上有白色的毛，會隨風飄。', example: '＿＿＿的種子頂著白毛，隨風飛走了。', img: 'fireweed.png', options: ['昭和草', '黑', '散步', '巴士'] },
      { id: 'v-黑', cloze: true, clozeOptions: ['黑', '甜', '香', '熱'], word: '黑', meaning: '像夜晚一樣的顏色。', example: '晚上停電了，屋子裡好＿。', img: 'black.png', options: ['黑', '傘', '公園', '狗'] },
      { id: 'v-傘', cloze: true, clozeOptions: ['傘', '碗', '鞋', '球'], word: '傘', meaning: '下雨時撐在頭上擋雨的東西。', example: '下雨了，我撐開了＿。', img: 'umbrella.png', options: ['傘', '自由自在', '種子', '公車'] },
      { id: 'v-自由自在', cloze: true, clozeOptions: ['自由自在', '哭哭啼啼', '慢慢吞吞', '吵吵鬧鬧'], word: '自由自在', meaning: '想去哪裡就去哪裡，沒有人管。', example: '小鳥在天空中＿＿＿＿的飛。', img: 'free.png', options: ['自由自在', '奇妙', '旅行', '貓'] },
      { id: 'v-奇妙', cloze: true, clozeOptions: ['奇妙', '無聊', '難過', '生氣'], word: '奇妙', meaning: '很特別、讓人覺得驚喜。', example: '毛毛蟲變成蝴蝶，真是＿＿。', img: 'wonderful.png', options: ['奇妙', '哇', '鬼針草', '探險'] },
      { id: 'v-哇', cloze: true, clozeOptions: ['哇', '嗎', '吧', '呢'], word: '哇', meaning: '放在句子裡的聲音，讓話聽起來更有感覺。', example: '跑＿跑，我們跑到了終點。', img: 'wow.png', options: ['哇', '世界', '尖', '昭和草'] },
      { id: 'v-世界', cloze: true, clozeOptions: ['世界', '教室', '房間', '抽屜'], word: '世界', meaning: '地球上所有的地方。', example: '地球上有很多國家，＿＿真大。', img: 'world.png', options: ['世界', '散步', '巴士', '黑'] }
    ],
    charwords: [
      { id: 'cw-公', char: '公', img: 'cw-rooster.png', charMeaning: '大家的；也指雄的動物。', word: '公雞', meaning: '雄的、早上會喔喔叫的家禽。', example: '＿＿一大早就喔喔叫。', options: ['公雞', '花園', '尖叫', '危險'] },
      { id: 'cw-園', char: '園', img: 'cw-garden.png', charMeaning: '種植物的地方。', word: '花園', meaning: '種滿各種漂亮植物的地方。', example: '奶奶家的＿＿開滿了玫瑰。', options: ['花園', '旅客', '小狗', '黑板'] },
      { id: 'cw-旅', char: '旅', img: 'cw-traveler.png', charMeaning: '出門到外地。', word: '旅客', meaning: '出門到外地遊玩的人。', example: '火車站裡有好多＿＿。', options: ['旅客', '行走', '護士', '雨傘'] },
      { id: 'cw-行', char: '行', img: 'cw-walking.png', charMeaning: '走路。', word: '行走', meaning: '用兩隻腳一步一步往前移動。', example: '老爺爺拄著拐杖慢慢＿＿。', options: ['行走', '打針', '貓頭鷹', '理由'] },
      { id: 'cw-針', char: '針', img: 'cw-shot.png', charMeaning: '細細長長、頭很尖的東西。', word: '打針', meaning: '醫生或護士幫人注射藥水。', example: '我生病了，去醫院＿＿。', options: ['打針', '尖叫', '探頭', '妙招'] },
      { id: 'cw-尖', char: '尖', img: 'cw-scream.png', charMeaning: '頭很細、很利；也指聲音很高。', word: '尖叫', meaning: '發出又高又刺耳的聲音。', example: '看到蟑螂，妹妹嚇得＿＿。', options: ['尖叫', '小狗', '危險', '哇哇叫'] },
      { id: 'cw-狗', char: '狗', img: 'cw-puppy.png', charMeaning: '會汪汪叫的動物。', word: '小狗', meaning: '剛出生不久、會汪汪叫的寵物。', example: '＿＿搖著尾巴跑過來。', options: ['小狗', '護士', '黑板', '世上'] },
      { id: 'cw-士', char: '士', img: 'cw-nurse.png', charMeaning: '有本領、做某種工作的人。', word: '護士', meaning: '在醫院照顧病人的人。', example: '＿＿阿姨幫我量體溫。', options: ['護士', '貓頭鷹', '雨傘', '邊界'] },
      { id: 'cw-貓', char: '貓', img: 'cw-owl.png', charMeaning: '會喵喵叫的動物。', word: '貓頭鷹', meaning: '晚上出來活動、眼睛大大的鳥。', example: '夜裡，＿＿＿在樹上咕咕叫。', options: ['貓頭鷹', '探頭', '理由', '公雞'] },
      { id: 'cw-探', char: '探', img: 'cw-peek.png', charMeaning: '伸出去找一找、看一看。', word: '探頭', meaning: '把腦袋伸出去看一看。', example: '小烏龜從殼裡＿＿出來。', options: ['探頭', '危險', '妙招', '花園'] },
      { id: 'cw-險', char: '險', img: 'cw-danger.png', charMeaning: '不安全。', word: '危險', meaning: '可能會受傷、不安全。', example: '在馬路上奔跑很＿＿。', options: ['危險', '黑板', '哇哇叫', '旅客'] },
      { id: 'cw-黑', char: '黑', img: 'cw-blackboard.png', charMeaning: '像夜晚一樣的顏色。', word: '黑板', meaning: '教室前面讓老師用粉筆寫字的地方。', example: '老師在＿＿上寫字。', options: ['黑板', '雨傘', '世上', '行走'] },
      { id: 'cw-傘', char: '傘', img: 'cw-rain-umbrella.png', charMeaning: '可以撐開來遮擋的東西。', word: '雨傘', meaning: '天氣不好時，撐開來遮頭的用具。', example: '外面下雨了，記得帶＿＿。', options: ['雨傘', '理由', '邊界', '打針'] },
      { id: 'cw-由', char: '由', img: 'cw-reason.png', charMeaning: '原因；從哪裡開始。', word: '理由', meaning: '為什麼會這樣的原因。', example: '你遲到的＿＿是什麼？', options: ['理由', '妙招', '公雞', '尖叫'] },
      { id: 'cw-妙', char: '妙', img: 'cw-good-idea.png', charMeaning: '好、特別。', word: '妙招', meaning: '很好用的好方法。', example: '媽媽有一個讓青菜變好吃的＿＿。', options: ['妙招', '哇哇叫', '花園', '小狗'] },
      { id: 'cw-哇', char: '哇', img: 'cw-crying-baby.png', charMeaning: '張嘴發出的聲音。', word: '哇哇叫', meaning: '大聲吵鬧、哭個不停。', example: '小寶寶肚子餓得＿＿＿。', options: ['哇哇叫', '世上', '旅客', '護士'] },
      { id: 'cw-世', char: '世', img: 'cw-earth.png', charMeaning: '人生活的地方；一代人。', word: '世上', meaning: '整個地球的範圍裡。', example: '＿＿只有媽媽好。', options: ['世上', '邊界', '行走', '貓頭鷹'] },
      { id: 'cw-界', char: '界', img: 'cw-border.png', charMeaning: '分開兩個地方的線。', word: '邊界', meaning: '兩個地方中間分開的線。', example: '這條河是兩個村子的＿＿。', options: ['邊界', '公雞', '打針', '探頭'] }
    ],
    idioms: [
      { id: 'i-公而忘私', situationImg: 'id-clean-up.png',
        anim: { bg: 'park', a: { a: ['🧹', 30, 60, 12], b: ['🧑', 50, 62, 13], c: ['🗑️', 75, 60, 11] },
          s: [['公園裡有好多垃圾。', [['in', 'c']]],
            ['叔叔放下自己的事，拿起掃把。', [['in', 'b'], ['pop', 'a']]],
            ['他把公園打掃得乾乾淨淨。', [['wig', 'a'], ['out', 'c']]]] },
        idiom: '公而忘私', char: '公', meaning: '為了大家，把自己的事放一邊。', example: '里長伯公而忘私，每天幫忙打掃社區。', situation: '叔叔放下自己的事，先幫大家把公園掃乾淨。',
        fill: { options: ['消防員＿＿＿＿，半夜也趕去救火。', '他只想到自己，一點也不＿＿＿＿，所以不肯幫忙。'], clue: '提示：哪一句是為了大家，放下自己的事？', explain: '第一句用得對：消防員為了大家去救火。第二句的人只想到自己，句子說不通。' } },
      { id: 'i-行雲流水', situationImg: 'id-smooth-writing.png',
        anim: {
          fix: { a: { g: ['👧', 82, 62, 14] }, at: { c: [66, 48] }, s: { 3: [['in', 'g'], ['pop', 'c'], ['wig', 'c']] } },
          bg: 'sky', a: { a: ['☁️', 20, 30, 13], b: ['💧', 60, 60, 11], c: ['✍️', 80, 40, 11] },
          s: [['天上的白雲慢慢飄。', [['in', 'a'], ['mv', 'a']]],
            ['河裡的水輕輕流。', [['pop', 'b'], ['mv', 'b']]],
            ['姐姐寫字，就像雲和水一樣順。', [['pop', 'c'], ['wig', 'c']]]] },
        idiom: '行雲流水', char: '行', meaning: '像飄動的雲、流動的水，形容很自然、很順暢。', example: '姐姐的書法寫得像行雲流水，好漂亮。', situation: '姐姐寫毛筆字一筆接一筆，寫得又順又好看。',
        fill: { options: ['哥哥的琴彈得像＿＿＿＿，一點也不卡。', '弟弟念課文念得結結巴巴，一點也不像＿＿＿＿。'], clue: '提示：哪一句是說很順、很自然？', explain: '第一句用得對：琴彈得很順。第二句念得結結巴巴，正好相反。' } },
      { id: 'i-見針插縫', situationImg: 'id-busy-mom.png',
        anim: { bg: 'home', a: { a: ['👩', 40, 62, 13], b: ['📖', 70, 50, 11], c: ['⏰', 20, 30, 10] },
          s: [['媽媽工作好忙。', [['in', 'a'], ['pop', 'c']]],
            ['一有空檔，她就拿起書來看。', [['pop', 'b'], ['wig', 'b']]],
            ['一點點時間也不浪費。', [['shake', 'c']]]] },
        idiom: '見針插縫', char: '針', meaning: '看到一點點空隙就利用，形容不浪費時間。', example: '哥哥見針插縫，連等公車時也在背英文單字。', situation: '媽媽工作很忙，一有空檔就拿起書來看。',
        fill: { options: ['姐姐＿＿＿＿，下課十分鐘也在練習寫字。', '他整天躺著看電視，一點也不會＿＿＿＿。'], clue: '提示：哪一句是說很會利用一點點時間？', explain: '第一句用得對：下課十分鐘也拿來練習。第二句整天看電視，浪費時間。' } },
      { id: 'i-黑白分明', situationImg: 'id-panda.png',
        anim: { bg: 'park', a: { a: ['🐼', 50, 60, 16], b: ['👧', 20, 62, 12] },
          s: [['動物園裡有一隻貓熊。', [['in', 'a']]],
            ['牠的身上有黑色，也有白色。', [['wig', 'a']]],
            ['黑的黑、白的白，看得清清楚楚。', [['in', 'b'], ['jump', 'b']]]] },
        idiom: '黑白分明', char: '黑', meaning: '黑的和白的分得很清楚；也比喻對錯分得很清楚。', example: '貓熊的毛黑白分明，好可愛。', situation: '動物園的貓熊身上，黑色和白色分得清清楚楚。',
        fill: { options: ['斑馬身上的條紋＿＿＿＿。', '這張圖全部是紅色，真是＿＿＿＿。'], clue: '提示：哪一句是說黑色和白色分得很清楚？', explain: '第一句用得對：斑馬有黑白條紋。第二句全部是紅色，沒有黑也沒有白。' } },
      { id: 'i-妙手回春', situationImg: 'id-doctor.png',
        anim: { bg: 'room', a: { a: ['🧑‍⚕️', 30, 62, 13], b: ['🤒', 70, 62, 13], c: ['💊', 50, 45, 10] },
          s: [['小明生病了，躺在床上。', [['in', 'b'], ['shake', 'b']]],
            ['醫生仔細檢查，給他吃藥。', [['in', 'a'], ['pop', 'c']]],
            ['沒多久，小明就好起來了！', [['jump', 'b']]]] },
        idiom: '妙手回春', char: '妙', meaning: '醫生醫術很好，能把病人治好。', example: '王醫生妙手回春，奶奶的病很快就好了。', situation: '小明生病了，醫生仔細治療，他很快就好起來了。',
        fill: { options: ['這位醫生＿＿＿＿，救了好多病人。', '小狗把玩具咬壞了，真是＿＿＿＿。'], clue: '提示：哪一句是在稱讚醫生把病治好？', explain: '第一句用得對：醫生治好很多病人。第二句是小狗咬壞玩具，和治病無關。' } },
      { id: 'i-舉世聞名', situationImg: 'id-famous-tower.png',
        anim: { bg: 'sky', a: { a: ['🗼', 50, 55, 18], b: ['🧑', 20, 70, 11], c: ['👩', 80, 70, 11], d: ['📸', 35, 45, 10] },
          s: [['有一座好高好高的塔。', [['in', 'a']]],
            ['世界各地的人都跑來看它。', [['in', 'b'], ['in', 'c']]],
            ['大家都拿起相機拍照。', [['pop', 'd'], ['wig', 'd']]]] },
        idiom: '舉世聞名', char: '世', meaning: '全世界的人都知道，非常有名。', example: '萬里長城舉世聞名，每年都有很多人去參觀。', situation: '有一座高塔非常有名，各國的人都跑來看它、拍照。',
        fill: { options: ['這位科學家的發明＿＿＿＿。', '我家巷口的小狗＿＿＿＿，沒有人認識牠。'], clue: '提示：哪一句是說全世界都知道？', explain: '第一句用得對：發明讓全世界都知道。第二句沒有人認識，正好相反。' } }
    ],
    fix: [
      { id: 'fx-公', char: '公', wrong: '分', sentence: '公雞每天早上喔喔叫。', options: ['公', '分', '松'], clue: '這裡是說雄的雞，想一想，哪一個字的下面是「厶」？', explain: '要改成「公」。雄的雞是「公雞」；「分」是分開的分。' },
      { id: 'fx-園', char: '園', wrong: '圓', sentence: '奶奶的花園開滿了花。', options: ['園', '圓', '團'], clue: '這裡是說種花的地方，想一想，哪一個字的裡面是「袁」？', explain: '要改成「園」。種花的地方是「花園」；「圓」是圓形的圓。' },
      { id: 'fx-旅', char: '旅', wrong: '族', sentence: '暑假我們全家去旅行。', options: ['旅', '族', '施'], clue: '這裡是說到別的地方遊玩，想一想，哪一個字的右下角像兩個人？', explain: '要改成「旅」。到別的地方遊玩是「旅行」；「族」是家族的族。' },
      { id: 'fx-行', char: '行', wrong: '往', sentence: '過馬路時要走在行人穿越道上。', options: ['行', '往', '街'], clue: '這裡是說走路的人，想一想，哪一個字的右邊是「亍」？', explain: '要改成「行」。走路的人是「行人」；「往」是往前的往。' },
      { id: 'fx-針', char: '針', wrong: '計', sentence: '奶奶拿著針線縫衣服。', options: ['針', '計', '什'], clue: '這裡是說縫衣服的東西，想一想，哪一個字的左邊是金字旁？', explain: '要改成「針」。縫衣服用「針」；「計」是計算的計。' },
      { id: 'fx-尖', char: '尖', wrong: '光', sentence: '刺蝟身上的刺好尖。', options: ['尖', '光', '少'], clue: '這裡是說頭很細、很利，想一想，哪一個字是上面小、下面大？', explain: '要改成「尖」。頭很細很利是「尖」；「光」是陽光的光。' },
      { id: 'fx-狗', char: '狗', wrong: '句', sentence: '我家的小狗會握手。', options: ['狗', '句', '夠'], clue: '這裡是說一種動物，想一想，哪一個字的左邊是犬字旁？', explain: '要改成「狗」。會汪汪叫的動物是「狗」；「句」是句子的句。' },
      { id: 'fx-士', char: '士', wrong: '土', sentence: '我們坐巴士去動物園。', options: ['士', '土', '干'], clue: '這裡是說大車子，想一想，哪一個字上面的橫比較長？', explain: '要改成「士」。大車子是「巴士」；「土」是泥土的土。' },
      { id: 'fx-貓', char: '貓', wrong: '描', sentence: '小貓在沙發上睡覺。', options: ['貓', '描', '苗'], clue: '這裡是說一種動物，想一想，哪一個字的左邊是「豸」？', explain: '要改成「貓」。會喵喵叫的動物是「貓」；「描」是描寫的描。' },
      { id: 'fx-探', char: '探', wrong: '深', sentence: '我們一起去森林探險。', options: ['探', '深', '採'], clue: '這裡是說去看看新奇的地方，想一想，哪一個字的左邊是提手旁？', explain: '要改成「探」。去看看新奇的地方是「探險」；「深」是深淺的深。' },
      { id: 'fx-險', char: '險', wrong: '臉', sentence: '在河邊玩水很危險。', options: ['險', '臉', '檢'], clue: '這裡是說不安全，想一想，哪一個字的左邊是耳朵旁？', explain: '要改成「險」。不安全是「危險」；「臉」是洗臉的臉。' },
      { id: 'fx-黑', char: '黑', wrong: '墨', sentence: '天黑了，我們快回家吧。', options: ['黑', '墨', '里'], clue: '這裡是說天色暗了，想一想，哪一個字的下面只有四點？', explain: '要改成「黑」。天色暗了是「天黑」；「墨」是墨水的墨。' },
      { id: 'fx-傘', char: '傘', wrong: '全', sentence: '我撐著傘走在雨中。', options: ['傘', '全', '金'], clue: '這裡是說擋雨的東西，想一想，哪一個字的裡面有四個「人」？', explain: '要改成「傘」。擋雨的東西是「傘」；「全」是全部的全。' },
      { id: 'fx-由', char: '由', wrong: '田', sentence: '小鳥在天空自由的飛。', options: ['由', '田', '甲'], clue: '這裡是說沒有人管，想一想，哪一個字的中間往上出頭？', explain: '要改成「由」。沒有人管是「自由」；「田」是田地的田。' },
      { id: 'fx-妙', char: '妙', wrong: '炒', sentence: '魔術師的表演好奇妙。', options: ['妙', '炒', '吵'], clue: '這裡是說很特別，想一想，哪一個字的左邊是女字旁？', explain: '要改成「妙」。很特別是「奇妙」；「炒」是炒菜的炒。' },
      { id: 'fx-哇', char: '哇', wrong: '娃', sentence: '哇！好大的彩虹。', options: ['哇', '娃', '蛙'], clue: '這裡是說驚訝的聲音，想一想，哪一個字的左邊是口字旁？', explain: '要改成「哇」。驚訝的聲音是「哇」；「娃」是娃娃的娃。' },
      { id: 'fx-世', char: '世', wrong: '也', sentence: '我想去看看全世界。', options: ['世', '也', '七'], clue: '這裡是說地球上所有的地方，想一想，哪一個字像三個「十」連在一起？', explain: '要改成「世」。地球上所有的地方是「世界」；「也」是我也要的也。' },
      { id: 'fx-界', char: '界', wrong: '介', sentence: '這座山是兩個鄉鎮的分界。', options: ['界', '介', '果'], clue: '這裡是說分開的地方，想一想，哪一個字的上面是「田」？', explain: '要改成「界」。分開的地方是「分界」；「介」是介紹的介。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿子」是種花種菜的地方。', sentence: '爺爺在＿子裡種了青菜。', frame: '＿子', options: ['園', '圓'], answer: '園', clue: '提示：這個字的裡面是「袁」。', explain: '答案是「園」；「圓」是圓形的圓，裡面是「員」。' },
      { id: 's2', meaning: '「＿形」是像球、像月亮那樣沒有角的形狀。', sentence: '月亮是＿形的。', frame: '＿形', options: ['圓', '園'], answer: '圓', clue: '提示：這個字的裡面是「員」。', explain: '答案是「圓」；「園」是花園的園，裡面是「袁」。' },
      { id: 's3', meaning: '「騎＿」是騎著馬、保護大家的勇敢的人。', sentence: '騎＿騎著白馬出發了。', frame: '騎＿', options: ['士', '土'], answer: '士', clue: '提示：這個字上面的橫比較長。', explain: '答案是「士」；「土」是泥土的土，下面的橫比較長。' },
      { id: 's4', meaning: '「泥＿」是下雨後溼溼黏黏的地面。', sentence: '下雨後，地上都是泥＿。', frame: '泥＿', options: ['土', '士'], answer: '土', clue: '提示：這個字下面的橫比較長。', explain: '答案是「土」；「士」是騎士的士，上面的橫比較長。' },
      { id: 's5', meaning: '「＿屋」是給汪汪叫的寵物住的小房子。', sentence: '小黑躺在＿屋裡睡覺。', frame: '＿屋', options: ['狗', '句'], answer: '狗', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「狗」；「句」是句子的句，左邊沒有犬字旁。' },
      { id: 's6', meaning: '「＿子」是一段完整的話。', sentence: '請用這個語詞造一個＿子。', frame: '＿子', options: ['句', '狗'], answer: '句', clue: '提示：這個字的左邊沒有犬字旁。', explain: '答案是「句」；「狗」是小狗的狗，左邊是犬字旁。' },
      { id: 's7', meaning: '「＿病」是去看看生病的人。', sentence: '我們去醫院＿病。', frame: '＿病', options: ['探', '深'], answer: '探', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「探」；「深」是深淺的深，左邊是三點水。' },
      { id: 's8', meaning: '「＿夜」是夜晚很晚的時候。', sentence: '＿夜了，大家都睡著了。', frame: '＿夜', options: ['深', '探'], answer: '深', clue: '提示：這個字的左邊是三點水。', explain: '答案是「深」；「探」是探險的探，左邊是提手旁。' },
      { id: 's9', meaning: '「冒＿」是不怕會受傷，勇敢去做。', sentence: '消防員冒＿衝進火場。', frame: '冒＿', options: ['險', '臉'], answer: '險', clue: '提示：這個字的左邊是耳朵旁。', explain: '答案是「險」；「臉」是洗臉的臉，左邊是肉字旁。' },
      { id: 's10', meaning: '「洗＿」是把眼睛、鼻子、嘴巴那一面洗乾淨。', sentence: '起床後，我先刷牙洗＿。', frame: '洗＿', options: ['臉', '險'], answer: '臉', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「臉」；「險」是危險的險，左邊是耳朵旁。' },
      { id: 's11', meaning: '「美＿」是美好、特別。', sentence: '這首歌真美＿。', frame: '美＿', options: ['妙', '吵'], answer: '妙', clue: '提示：這個字的左邊是女字旁。', explain: '答案是「妙」；「吵」是吵架的吵，左邊是口字旁。' },
      { id: 's12', meaning: '「＿架」是大聲的爭執。', sentence: '兄弟兩個為了玩具＿架。', frame: '＿架', options: ['吵', '妙'], answer: '吵', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「吵」；「妙」是奇妙的妙，左邊是女字旁。' }
    ],
    listen: [
      { id: 'l1', text: '慢慢走路、到處逛逛。', answer: 0, options: [{ text: '散步', img: 'walk.png' }, { text: '探險', img: 'explore.png' }, { text: '旅行', img: 'travel.png' }, { text: '傘', img: 'umbrella.png' }] },
      { id: 'l2', text: '植物結出來、可以長出新植物的小顆粒。', answer: 0, options: [{ text: '種子', img: 'seeds.png' }, { text: '公園', img: 'park.png' }, { text: '黑', img: 'black.png' }, { text: '巴士', img: 'bus.png' }] },
      { id: 'l3', text: '到別的地方去遊玩。', answer: 0, options: [{ text: '旅行', img: 'travel.png' }, { text: '散步', img: 'walk.png' }, { text: '世界', img: 'world.png' }, { text: '尖', img: 'sharp.png' }] },
      { id: 'l4', text: '東西的頭很細、很利。', answer: 0, options: [{ text: '尖', img: 'sharp.png' }, { text: '黑', img: 'black.png' }, { text: '貓', img: 'cat.png' }, { text: '奇妙', img: 'wonderful.png' }] },
      { id: 'l5', text: '到沒去過的地方，看看新奇的事。', answer: 0, options: [{ text: '探險', img: 'explore.png' }, { text: '散步', img: 'walk.png' }, { text: '公車', img: 'city-bus.png' }, { text: '狗', img: 'dog.png' }] },
      { id: 'l6', text: '下雨時撐在頭上擋雨的東西。', answer: 0, options: [{ text: '傘', img: 'umbrella.png' }, { text: '巴士', img: 'bus.png' }, { text: '種子', img: 'seeds.png' }, { text: '世界', img: 'world.png' }] },
      { id: 'l7', text: '想去哪裡就去哪裡，沒有人管。', answer: 0, options: [{ text: '自由自在', img: 'free.png' }, { text: '奇妙', img: 'wonderful.png' }, { text: '鬼針草', img: 'beggar-ticks.png' }, { text: '公園', img: 'park.png' }] },
      { id: 'l8', text: '地球上所有的地方。', answer: 0, options: [{ text: '世界', img: 'world.png' }, { text: '公園', img: 'park.png' }, { text: '探險', img: 'explore.png' }, { text: '昭和草', img: 'fireweed.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '動作' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＡ＋動作（課文的「快快跑」「輕輕吹」） */
      intro: { example: '輕輕吹', img: 'ph-wind-blow.png',
        parts: [{ text: '輕輕', role: '樣子' }, { text: '吹', role: '動作' }],
        explain: '把同一個字說兩次，放在動作前面，讓人知道是怎麼做的。' },
      pick: [
        { id: 'ph1', img: 'ph-wind-blow.png', before: '風兒', join: '', noun: '吹', ask: '風兒怎麼吹', look: '再看看圖片，風很小，花只是微微的動。', options: ['輕輕', '快快', '慢慢', '高高'], clue: '提示：風很小、很溫柔。', explain: '答案是「輕輕」，是「風兒輕輕吹」。' },
        { id: 'ph2', img: 'ph-run-fast.png', before: '小狗', join: '', noun: '跑', ask: '小狗怎麼跑', look: '再看看圖片，小狗跑得好快，耳朵都飛起來了。', options: ['快快', '輕輕', '慢慢', '靜靜'], clue: '提示：跑得很快。', explain: '答案是「快快」，是「小狗快快跑」。' },
        { id: 'ph3', img: 'ph-turtle-walk.png', before: '烏龜', join: '', noun: '爬', ask: '烏龜怎麼爬', look: '再看看圖片，烏龜一步一步往前爬。', options: ['慢慢', '快快', '高高', '輕輕'], clue: '提示：爬得不快。', explain: '答案是「慢慢」，是「烏龜慢慢爬」。' },
        { id: 'ph4', img: 'ph-kite-fly.png', before: '風箏', join: '', noun: '飛', ask: '風箏怎麼飛', look: '再看看圖片，風箏飛到天空好高的地方。', options: ['高高', '慢慢', '靜靜', '快快'], clue: '提示：飛到很高的地方。', explain: '答案是「高高」，是「風箏高高飛」。' },
        { id: 'ph5', img: 'ph-quiet-read.png', before: '我', join: '', noun: '的看書', ask: '我怎麼看書', look: '再看看圖片，小孩坐在角落看書，一點聲音也沒有。', options: ['靜靜', '高高', '快快', '大大'], clue: '提示：沒有發出聲音。', explain: '答案是「靜靜」，是「我靜靜的看書」。' },
        { id: 'ph6', img: 'ph-big-mouth.png', before: '河馬', join: '', noun: '的張開嘴巴', ask: '河馬怎麼張開嘴巴', look: '再看看圖片，河馬的嘴巴張得好大。', options: ['大大', '靜靜', '輕輕', '慢慢'], clue: '提示：嘴巴張得很開。', explain: '答案是「大大」，是「河馬大大的張開嘴巴」。' }
      ],
      say: [],
      /* 第二個短語：Ａ一Ａ（課文的「走一走」「看一看」） */
      phrase2: {
        intro: { example: '走一走', img: 'pq-walk-around.png',
          parts: [{ text: '走一', role: '動作' }, { text: '走', role: '再說一次' }],
          explain: '把動作說兩次，中間加「一」，表示做一下、試一試。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-walk-around.png', before: '天氣好，我們去公園', join: '', noun: '', ask: '我們去公園做什麼', look: '再看看圖片，一家人在公園的小路上散步。', options: ['走一走', '聞一聞', '洗一洗', '想一想'], clue: '提示：用腳走路。', explain: '答案是「走一走」，完整的句子是「天氣好，我們去公園走一走」。' },
          { id: 'p2-pq2', img: 'pq-look-flower.png', before: '蹲下來', join: '', noun: '小花', ask: '蹲下來做什麼', look: '再看看圖片，小孩蹲下來，盯著地上的小花。', options: ['看一看', '走一走', '洗一洗', '跳一跳'], clue: '提示：用眼睛。', explain: '答案是「看一看」，完整的句子是「蹲下來看一看小花」。' },
          { id: 'p2-pq3', img: 'pq-smell-flower.png', before: '靠近花朵', join: '', noun: '，好香喔', ask: '靠近花朵做什麼', look: '再看看圖片，小女孩把鼻子湊近花朵。', options: ['聞一聞', '看一看', '跳一跳', '走一走'], clue: '提示：用鼻子。', explain: '答案是「聞一聞」，完整的句子是「靠近花朵聞一聞，好香喔」。' },
          { id: 'p2-pq4', img: 'pq-wash-hands.png', before: '吃飯前，要把手', join: '', noun: '', ask: '吃飯前手要怎麼樣', look: '再看看圖片，小孩在水龍頭下搓手。', options: ['洗一洗', '聞一聞', '想一想', '看一看'], clue: '提示：用水把手弄乾淨。', explain: '答案是「洗一洗」，完整的句子是「吃飯前，要把手洗一洗」。' },
          { id: 'p2-pq5', img: 'pq-think.png', before: '這題好難，我要', join: '', noun: '', ask: '遇到難題要怎麼做', look: '再看看圖片，小孩托著下巴，頭上冒出問號。', options: ['想一想', '洗一洗', '走一走', '聞一聞'], clue: '提示：用腦袋。', explain: '答案是「想一想」，完整的句子是「這題好難，我要想一想」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-walk-around.png', parts: ['走一', '走'] },
          { id: 'pq2', img: 'pq-look-flower.png', parts: ['看一', '看'] },
          { id: 'pq3', img: 'pq-smell-flower.png', parts: ['聞一', '聞'] },
          { id: 'pq4', img: 'pq-wash-hands.png', parts: ['洗一', '洗'] },
          { id: 'pq5', img: 'pq-think.png', parts: ['想一', '想'] }
        ]
      },
      words: [
        { word: '自由自在', meaning: '想去哪裡就去哪裡，沒有人管。', img: 'free.png' },
        { word: '奇妙', meaning: '很特別、讓人覺得驚喜。', img: 'wonderful.png' }
      ],
      choose: [
        { id: 'pw1', word: '自由自在', options: ['魚兒在大海裡自由自在的游來游去。', '小鳥被關在籠子裡，自由自在的。'], clue: '提示：想一想，被關起來還能自由自在嗎？', explain: '第一句用得對：魚兒在大海裡想去哪就去哪。被關在籠子裡就不自由了。' },
        { id: 'pw2', word: '奇妙', options: ['小小的種子長成大樹，真奇妙。', '我每天都吃飯，真奇妙。'], clue: '提示：想一想，「奇妙」是不是很特別、讓人驚喜？', explain: '第一句用得對：種子變大樹很特別。每天吃飯是很平常的事。' }
      ],
      make: [
        { id: 'pm1', word: '自由自在', clue: '提示：想想看，誰可以想去哪裡就去哪裡？', model: '白雲在天空自由自在的飄。' },
        { id: 'pm2', word: '奇妙', clue: '提示：想想看，有什麼事讓你覺得很特別？', model: '蝌蚪長大變成青蛙，真奇妙。' }
      ]
    },
    pattern: [
      { key: 'ruguojiu', id: 'rj', title: '如果……，就……', img: 'ruguojiu.png',
        meaning: '「如果」後面說一件還沒發生的事，「就」後面說那件事發生以後會怎麼樣。',
        examples: ['如果風兒輕輕吹，種子就能飛到遠方。'],
        match: [
          { id: 'pt-rj-m1', img: 'pt-rain-umbrella.png', front: '如果下雨了，', options: ['我就撐雨傘。', '雨是水。', '如果很下雨。'], clue: '提示：下雨的話，你會怎麼做？', explain: '答案是「我就撐雨傘」：說出會怎麼做。' },
          { id: 'pt-rj-m2', img: 'pt-tired-sleep.png', front: '如果你累了，', options: ['就早點去睡覺。', '就繼續跑五圈。', '就把燈全打開。'], clue: '提示：累的話，應該怎麼做？', explain: '答案是「就早點去睡覺」：說出會怎麼做。' },
          { id: 'pt-rj-m3', img: 'pt-sunny-picnic.png', front: '如果明天天氣好，', options: ['我們就去野餐。', '明天是星期天。', '如果很天氣。'], clue: '提示：天氣好的話，要做什麼？', explain: '答案是「我們就去野餐」：說出會做什麼。' }
        ],
        conj: [
          { id: 'pt-rj-c1', full: '如果肚子餓了，就先吃點心。', img: 'pt-snack.png', sentence: '＿＿肚子餓了，＿先吃點心。', options: ['如果……，就……', '……又……', '因為……，所以……'], clue: '提示：肚子餓還沒發生，發生了會怎麼做。數數看有幾個空格。', explain: '答案是「如果……，就……」：餓了就吃點心。' },
          { id: 'pt-rj-c2', full: '如果你需要幫忙，就來找我。', img: 'pt-help-friend.png', sentence: '＿＿你需要幫忙，＿來找我。', options: ['如果……，就……', '……又……', '因為……，所以……'], clue: '提示：需要幫忙的話，可以怎麼做。數數看有幾個空格。', explain: '答案是「如果……，就……」：需要幫忙就來找我。' },
          { id: 'pt-rj-c3', full: '如果每天練習，你就會越來越棒。', img: 'pt-practice.png', sentence: '＿＿每天練習，你＿會越來越棒。', options: ['如果……，就……', '……又……', '因為……，所以……'], clue: '提示：每天練習的話，會怎麼樣。數數看有幾個空格。', explain: '答案是「如果……，就……」：每天練習就會越來越棒。' }
        ],
        half: [
          { id: 'pt-rj-h1', front: '如果我有一對翅膀，', clue: '提示：有翅膀的話，你想做什麼？記得要說「就」。', model: '我就要飛到天上找白雲。' },
          { id: 'pt-rj-h2', front: '如果天氣很熱，', clue: '提示：天氣熱的話，你會做什麼？記得要說「就」。', model: '我們就去游泳。' }
        ],
        whole: [
          { id: 'pt-rj-w1', clue: '提示：用「如果」說一件還沒發生的事，再用「就」說會怎麼樣。', model: '如果下雪了，我就要堆雪人。' }
        ] },
      { key: 'youyou', id: 'yy', title: '……又……', img: 'youyou.png',
        meaning: '用「又」把兩個樣子連在一起，說出一樣東西同時有兩種樣子。',
        examples: ['鬼針草的種子小小的，又尖又刺。'],
        match: [
          { id: 'pt-yy-m1', img: 'pt-red-apple.png', front: '這顆蘋果紅紅的，', options: ['又大又甜。', '蘋果是水果。', '又很蘋果。'], clue: '提示：蘋果還有什麼樣子？', explain: '答案是「又大又甜」：說出蘋果的兩種樣子。' },
          { id: 'pt-yy-m2', img: 'pt-soft-bunny.png', front: '小兔子的毛白白的，', options: ['又軟又暖。', '兔子是動物。', '又很兔子。'], clue: '提示：兔子的毛摸起來怎麼樣？', explain: '答案是「又軟又暖」：說出毛的兩種樣子。' },
          { id: 'pt-yy-m3', img: 'pt-long-train.png', front: '火車開過來了，', options: ['又長又快。', '火車在車站。', '又很火車。'], clue: '提示：火車是什麼樣子？', explain: '答案是「又長又快」：說出火車的兩種樣子。' }
        ],
        conj: [
          { id: 'pt-yy-c1', full: '這條魚又小又滑。', img: 'pt-small-fish.png', sentence: '這條魚＿小＿滑。', options: ['……又……', '如果……，就……', '因為……，所以……'], clue: '提示：說出魚的兩種樣子。數數看有幾個空格。', explain: '答案是「……又……」：魚又小又滑。' },
          { id: 'pt-yy-c2', full: '冰淇淋吃起來又冰又甜。', img: 'pt-ice-cream.png', sentence: '冰淇淋吃起來＿冰＿甜。', options: ['……又……', '如果……，就……', '因為……，所以……'], clue: '提示：說出冰淇淋的兩種味道。數數看有幾個空格。', explain: '答案是「……又……」：冰淇淋又冰又甜。' },
          { id: 'pt-yy-c3', full: '我的新書包又輕又漂亮。', img: 'pt-new-bag.png', sentence: '我的新書包＿輕＿漂亮。', options: ['……又……', '如果……，就……', '因為……，所以……'], clue: '提示：說出書包的兩種樣子。數數看有幾個空格。', explain: '答案是「……又……」：書包又輕又漂亮。' }
        ],
        half: [
          { id: 'pt-yy-h1', front: '夏天的太陽', clue: '提示：太陽是什麼樣子？記得要說「又」。', model: '又大又熱。' },
          { id: 'pt-yy-h2', front: '奶奶做的饅頭', clue: '提示：饅頭是什麼樣子？記得要說「又」。', model: '又白又軟。' }
        ],
        whole: [
          { id: 'pt-yy-w1', clue: '提示：選一樣東西，用兩個「又」說出它的兩種樣子。', model: '公園裡的大樹又高又壯。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把動物、植物或東西寫得像人一樣，會說話、會做人才會做的事。', example: '課文說種子會「出發去旅行」，還會「坐上狗巴士」、「頂著小白傘」，把種子寫得像人一樣。',
          show: { sentence: '小花對著太陽笑。', mark: ['對著太陽笑'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '白雲在天上玩捉迷藏。', answer: true, mark: ['玩捉迷藏'], clue: '提示：白雲會不會像人一樣玩遊戲？', explain: '是擬人：白雲不會玩捉迷藏，這句把白雲寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '天上有很多白雲。', answer: false, clue: '提示：這句話裡的白雲，有沒有做人才會做的事？', explain: '不是擬人：只是說天上有白雲。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['小草向我點點頭。', '地上有小草。'], mark: ['點點頭'], clue: '提示：哪一句的小草像人一樣會點頭？', explain: '「小草向我點點頭」是擬人。' },
            { id: 'rh-pe-p2', options: ['月亮躲在雲後面睡覺。', '今天晚上有月亮。'], mark: ['睡覺'], clue: '提示：哪一句的月亮像人一樣會睡覺？', explain: '「月亮躲在雲後面睡覺」是擬人。' },
            { id: 'rh-pe-p3', options: ['樹葉跳著舞落下來。', '樹葉掉下來了。', '樹葉是綠色的。'], mark: ['跳著舞'], clue: '提示：哪一句的樹葉像人一樣會跳舞？', explain: '「樹葉跳著舞落下來」是擬人。' },
            { id: 'rh-pe-p4', options: ['小雨滴唱著歌。', '外面下雨了。', '雨很小。'], mark: ['唱著歌'], clue: '提示：哪一句的雨滴像人一樣會唱歌？', explain: '「小雨滴唱著歌」是擬人。' },
            { id: 'rh-pe-p5', options: ['太陽公公對我眨眼睛。', '太陽出來了。', '天氣很熱。', '太陽是圓的。'], mark: ['對我眨眼睛'], clue: '提示：哪一句的太陽像人一樣會眨眼睛？', explain: '「太陽公公對我眨眼睛」是擬人。' },
            { id: 'rh-pe-p6', options: ['種子背著背包去旅行。', '我買了種子。', '種子很小。', '種子在土裡。'], mark: ['背著背包去旅行'], clue: '提示：哪一句的種子像人一樣去旅行？', explain: '「種子背著背包去旅行」是擬人。' }
          ] },
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文裡的「快快跑」、「輕輕吹」、「飛呀飛」，讀起來很有節奏。',
          show: { sentence: '小貓慢慢的走過來。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '風兒輕輕的吹。', answer: true, clue: '提示：有沒有同一個字連在一起？', explain: '是疊字：「輕輕」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '風在吹。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['小狗快快的跑。', '小狗在跑。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「快快」是疊字。' },
            { id: 'rh-re-p2', options: ['天空藍藍的。', '天空很藍。'], clue: '提示：仔細聽，哪一句多了重複的字？', explain: '「藍藍」是疊字。' },
            { id: 'rh-re-p3', options: ['蘋果紅紅的。', '蘋果很紅。', '我吃蘋果。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「紅紅」是疊字。' },
            { id: 'rh-re-p4', options: ['妹妹笑嘻嘻的。', '妹妹在笑。', '妹妹很開心。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「嘻嘻」是疊字。' },
            { id: 'rh-re-p5', options: ['我們高高興興去郊遊。', '我們去郊遊。', '郊遊很好玩。', '我很高興。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「高高興興」是疊字。' },
            { id: 'rh-re-p6', options: ['小鳥在樹上吱吱叫。', '樹上有小鳥。', '小鳥會叫。', '小鳥飛走了。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「吱吱」是疊字。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '花兒對著蝴蝶招手。', answer: '擬人', mark: ['招手'], clue: '提示：花兒會不會像人一樣招手？', explain: '答案是「擬人」：把花兒寫得像人一樣。' },
        { id: 'rh2', sentence: '小河一路唱著歌。', answer: '擬人', mark: ['唱著歌'], clue: '提示：小河會不會像人一樣唱歌？', explain: '答案是「擬人」：把小河寫得像人一樣。' },
        { id: 'rh3', sentence: '弟弟的臉圓圓的。', answer: '疊字', clue: '提示：找找看，有沒有同一個字連在一起？', explain: '答案是「疊字」：「圓圓」是同一個字重複用。' },
        { id: 'rh4', sentence: '雨滴答滴答的下。', answer: '疊字', clue: '提示：仔細聽，有沒有重複的字？', explain: '答案是「疊字」：「滴答滴答」重複了「滴答」。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E01 = d; }
})(this);

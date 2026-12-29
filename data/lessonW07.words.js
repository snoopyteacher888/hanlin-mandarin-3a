/* 五下（康軒）第 7 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['蘇軾', '李白', '晏子', '配音員'], paras: [1, 6], why: '這首詩是北宋的蘇軾遊山時寫下的。' },
      { id: 'wh-shi', key: '事', options: ['從不同角度看廬山，想到一個道理', '蘇軾在山上迷路', '蘇軾畫了一幅畫', '大家一起蓋寺廟'], paras: [2, 8], why: '詩人發現山的樣子會隨著角度改變，也想到看事情的道理。' },
      { id: 'wh-time', key: '時', options: ['北宋時，暢遊廬山的時候', '中秋節晚上', '春秋時代', '現代的暑假'], paras: [1, 6], why: '蘇軾是北宋人，他是在遊覽廬山時寫下這首詩。' },
      { id: 'wh-di', key: '地', options: ['江西廬山、西林寺', '臺灣玉山', '海邊沙灘', '錄音室'], paras: [3, 3], why: '注釋說明這首詩題在廬山西林寺的牆上。' },
      { id: 'wh-wu', key: '物', options: ['山嶺、山峰、雲霧', '月餅、燈籠', '化石、防護衣', '劇本、耳機'], paras: [2, 4], why: '詩裡寫到山嶺和山峰，注釋也說廬山常有雲霧。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['「當局者」是在事情裡面的人，還是旁邊的人？', '詩人在山裡面，看得清楚廬山嗎？'], why: '就像人在山裡看不見整座山，在事情裡的人也容易看不清楚，旁邊的人反而看得明白。' },
      qj: { think: ['詩人說要怎麼看事情，才能看清真相？', '對方為什麼會有不一樣的想法？'], why: '詩告訴我們要從不同角度去了解。站在對方的位置想一想，就比較能看清楚整件事。' }
    },
    talkChoices: {
      k1: { good: ['我本來以為媽媽很囉唆，後來想到她是關心我，就不生氣了。', '我本來覺得下雨很討厭，後來想到植物需要雨水，就覺得還好。'], bad: ['媽媽常常叫我收玩具，我覺得她好囉唆，到現在還是這樣想。', '下雨天不能去操場打球，我只好坐在教室裡看著窗外發呆。'], why: '題目要說換角度後想法怎麼變。「還是這樣想」想法沒有變；「看著窗外發呆」只說發生的事。' },
      k2: { good: ['我會聽聽不同人的說法，再自己好好想一想。', '我會從前面、後面和旁邊都仔細看一看。'], bad: ['我會把眼睛睜得很大，盯著它一直看。', '我覺得廬山很漂亮，很想找一天去爬爬看。'], why: '看清楚要從不同角度。「盯著它一直看」只有一個角度；「去爬爬看」沒有說怎麼看清楚。' }
    },
    hanzi: [
      { id: 'h-淵', combo: { type: '形聲字', pict: '左邊是三點水，右邊像深深的水潭，裡面有水在打轉。很深的水，就是這個字。' }, char: '淵', zhuyin: 'ㄩㄢ', radical: '水', strokes: 12, words: ['淵博', '深淵'], say: '淵，深淵的淵', cloze: '深＿', img: 'learned.png', options: ['淵', '肅', '滿', '湍'], clue: '這個字的左邊是三點水，右邊像一個深潭，中間有一條直線。', explain: '答案是「淵」；「肅」的左邊沒有三點水，「滿」的右邊是「㒼」，「湍」的右邊是「耑」。', parts: ['氵', '爿', '米', '片'], story: '左邊是三點水，右邊像深深的水潭。很深很深的水，就是「深淵」；學問很深也叫「淵博」。', sentence: '登山客站在懸崖邊，看著下面的深淵。' },
      { id: 'h-凡', combo: { type: '象形字', pict: '像一個盛東西的器具，筆畫很少，後來有「平常、所有」的意思。' }, char: '凡', zhuyin: 'ㄈㄢˊ', radical: '几', strokes: 3, words: ['不凡', '平凡'], say: '凡，平凡的凡', cloze: '平＿', img: 'extraordinary.png', options: ['凡', '几', '丸', '帆'], clue: '這個字外面像「几」，裡面有一點。', explain: '答案是「凡」；「几」的裡面沒有點，「丸」的裡面是一撇加一點，「帆」的左邊是巾字旁。', parts: ['几', '丶'], story: '外面是几，裡面一點。很平常、一般的，就是「平凡」。', sentence: '他過著平凡又快樂的生活。' },
      { id: 'h-擅', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['亶', 's', '']] }, char: '擅', zhuyin: 'ㄕㄢˋ', radical: '手', strokes: 16, words: ['擅長', '擅自'], say: '擅，擅自的擅', cloze: '＿自', img: 'good-at.png', options: ['擅', '壇', '檀', '顫'], clue: '這個字的左邊是提手旁，右邊是「亶」。', explain: '答案是「擅」；「壇」的左邊是土字旁，「檀」的左邊是木字旁，「顫」的右邊是「頁」。', parts: ['扌', '亶'], story: '左邊是手，右邊的「亶」念起來有點像這個字。手上功夫很好、很拿手，就是「擅長」；不問別人就自己動手，叫「擅自」。', sentence: '不可以擅自拿別人的東西。', build: { layout: 'lr', show: ['？', '亶'], answer: '扌', options: ['扌', '土', '木', '頁'], clue: '想一想：很拿手、很會動手做，左邊放什麼部首？' } },
      { id: 'h-亦', combo: { type: '象形字', pict: '像一個人張開雙臂，兩邊的點指出腋下的位置；後來借來當作「也」的意思。' }, char: '亦', zhuyin: 'ㄧˋ', radical: '亠', strokes: 6, words: ['亦', '人云亦云'], say: '亦，人云亦云的亦', cloze: '人云＿云', img: 'also.png', options: ['亦', '赤', '變', '奕'], clue: '這個字的上面是一點一橫，下面像人張開手臂，兩邊各有一點。', explain: '答案是「亦」；「赤」的上面是「土」，「變」的上面是「䜌」，「奕」的下面是「大」。', parts: ['亠', '丨', '八'], story: '像人張開雙臂，兩邊各有一點。後來用來表示「也」的意思。', sentence: '他沒有自己的想法，總是人云亦云。' },
      { id: 'h-橫', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['黃', 's', '']] }, char: '橫', zhuyin: 'ㄏㄥˊ', radical: '木', strokes: 16, words: ['橫看', '橫線'], say: '橫，橫線的橫', cloze: '＿線', img: 'front-view.png', options: ['橫', '璜', '簧', '磺'], clue: '這個字的左邊是木字旁，右邊是「黃」。', explain: '答案是「橫」；「璜」的左邊是玉字旁，「簧」的上面是竹字頭，「磺」的左邊是石字旁。', parts: ['木', '黃'], story: '左邊是木，右邊的「黃」念起來有點像這個字。門上橫放的木頭，就是「橫」，左右方向的線叫「橫線」。', sentence: '老師在黑板上畫了一條橫線。', build: { layout: 'lr', show: ['？', '黃'], answer: '木', options: ['木', '王', '石', '竹'], clue: '想一想：本來是說門上擺放的長門閂，是樹做的，左邊放什麼部首？' } },
      { id: 'h-側', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['則', 's', '']] }, char: '側', zhuyin: 'ㄘㄜˋ', radical: '人', strokes: 11, words: ['側', '側面'], say: '側，側面的側', cloze: '＿面', img: 'side-view.png', options: ['側', '測', '廁', '惻'], clue: '這個字的左邊是人字旁，右邊是「則」。', explain: '答案是「側」；「測」的左邊是三點水，「廁」的外面是广字頭，「惻」的左邊是豎心旁。', parts: ['亻', '則'], story: '左邊是人，右邊的「則」念起來有點像這個字。站在人的旁邊，就是「側」。', sentence: '從側面看，這座山像一個人的臉。', build: { layout: 'lr', show: ['？', '則'], answer: '亻', options: ['亻', '氵', '广', '忄'], clue: '想一想：站在別人的旁邊，左邊放什麼部首？' } },
      { id: 'h-廬', combo: { type: '形聲字', pict: '外面是广，像一間房子；裡面的「盧」念起來像這個字。簡單的小房子，就是這個字。' }, char: '廬', zhuyin: 'ㄌㄨˊ', radical: '广', strokes: 19, words: ['廬山', '茅廬'], say: '廬，茅廬的廬', cloze: '茅＿', img: 'mount-lu.png', options: ['廬', '爐', '蘆', '驢'], clue: '這個字的外面是广字頭，裡面是「盧」。', explain: '答案是「廬」；「爐」的左邊是火字旁，「蘆」的上面是草字頭，「驢」的左邊是「馬」。', parts: ['广', '盧'], story: '外面是广，像房子，裡面是「盧」。簡單的小草屋叫「茅廬」。', sentence: '傳說諸葛亮住在山中的茅廬裡。' },
      { id: 'h-江', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['工', 's', '']] }, char: '江', zhuyin: 'ㄐㄧㄤ', radical: '水', strokes: 6, words: ['江西', '江水'], say: '江，江水的江', cloze: '＿水', img: 'jiangxi.png', options: ['江', '紅', '缸', '扛'], clue: '這個字的左邊是三點水，右邊是「工」。', explain: '答案是「江」；「紅」的左邊是糸字旁，「缸」的左邊是「缶」，「扛」的左邊是提手旁。', parts: ['氵', '工'], story: '左邊是三點水，右邊的「工」念起來有點像這個字。很大很長的河，就是「江」。', sentence: '江水滾滾的往東流去。', build: { layout: 'lr', show: ['？', '工'], answer: '氵', options: ['氵', '糸', '扌', '缶'], clue: '想一想：很大很長的河流，左邊放什麼部首？' } },
      { id: 'h-寺', combo: { layout: 'tb', parts: [['土', 's', ''], ['寸', 'm', '手']] }, char: '寺', zhuyin: 'ㄙˋ', radical: '寸', strokes: 6, words: ['西林寺', '寺廟'], say: '寺，寺廟的寺', cloze: '＿廟', img: 'temple.png', options: ['寺', '時', '詩', '持'], clue: '這個字的上面是「土」，下面是「寸」。', explain: '答案是「寺」；「時」的左邊是日字旁，「詩」的左邊是言字旁，「持」的左邊是提手旁。', parts: ['土', '寸'], story: '上面是土，下面是寸。古時候是官員辦事的地方，後來指出家人修行的地方，就是「寺廟」。', sentence: '山上有一座古老的寺廟。', build: { layout: 'tb', show: ['土', '？'], answer: '寸', options: ['寸', '口', '木', '日'], clue: '想一想：下面是代表手的那個部件，是什麼？' } },
      { id: 'h-霧', combo: { layout: 'tb', parts: [['雨', 'm', '雨'], ['務', 's', '']] }, char: '霧', zhuyin: 'ㄨˋ', radical: '雨', strokes: 19, words: ['煙霧瀰漫', '霧氣'], say: '霧，霧氣的霧', cloze: '＿氣', img: 'misty.png', options: ['霧', '務', '露', '雪'], clue: '這個字的上面是雨字頭，下面是「務」。', explain: '答案是「霧」；「務」的上面沒有雨字頭，「露」的下面是「路」，「雪」的下面是「彐」。', parts: ['雨', '務'], story: '上面是雨，下面的「務」念起來像這個字。飄在空中、白茫茫的小水滴，就是「霧」。', sentence: '清晨的山上，霧氣好濃。', build: { layout: 'tb', show: ['？', '務'], answer: '雨', options: ['雨', '艹', '竹', '宀'], clue: '想一想：白茫茫的小水滴和天氣有關，上面放什麼部首？' } },
      { id: 'h-瀰', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['彌', 's', '']] }, char: '瀰', zhuyin: 'ㄇㄧˊ', radical: '水', strokes: 20, words: ['煙霧瀰漫', '瀰漫'], say: '瀰，瀰漫的瀰', cloze: '＿漫', img: 'misty.png', options: ['瀰', '彌', '爾', '獮'], clue: '這個字的左邊是三點水，右邊是「彌」。', explain: '答案是「瀰」；「彌」的左邊是弓字旁，「爾」的左邊沒有東西，「獮」的左邊是犬字旁。', parts: ['氵', '彌'], story: '左邊是三點水，右邊的「彌」念起來像這個字，也有「滿」的意思。水氣布滿四周，就是「瀰漫」。', sentence: '廚房裡瀰漫著烤麵包的香味。', build: { layout: 'lr', show: ['？', '彌'], answer: '氵', options: ['氵', '弓', '犭', '扌'], clue: '想一想：水氣布滿四周，左邊放什麼部首？' } },
      { id: 'h-延', combo: { type: '會意字', pict: '左下是「廴」，表示長長的走；右上像腳步往前。一直往前走，拉得很長，就是這個字。' }, char: '延', zhuyin: 'ㄧㄢˊ', radical: '廴', strokes: 7, words: ['綿延', '延長'], say: '延，延長的延', cloze: '＿長', img: 'stretching.png', options: ['延', '廷', '建', '誕'], clue: '這個字的左下是「廴」，右上是「止」加一撇。', explain: '答案是「延」；「廷」的右上是「壬」，「建」的右上是「聿」，「誕」的左邊是言字旁。', parts: ['廴', '丿', '止'], story: '左下是長長的走，右上是腳步。一直往前走、拉得很長，就是「延長」。', sentence: '比賽打成平手，只好延長時間。' },
      { id: 'h-含', combo: { layout: 'tb', parts: [['今', 's', ''], ['口', 'm', '嘴巴']] }, char: '含', zhuyin: 'ㄏㄢˊ', radical: '口', strokes: 7, words: ['隱含', '含著'], say: '含，含著的含', cloze: '＿著', img: 'hidden-meaning.png', options: ['含', '吟', '念', '貪'], clue: '這個字的上面是「今」，下面是「口」。', explain: '答案是「含」；「吟」的左邊是口字旁，「念」的下面是「心」，「貪」的下面是「貝」。', parts: ['今', '口'], story: '上面的「今」念起來有點像這個字，下面是口。東西放在嘴裡不吞下去，就是「含」。', sentence: '弟弟嘴裡含著一顆糖果。', build: { layout: 'tb', show: ['今', '？'], answer: '口', options: ['口', '心', '貝', '日'], clue: '想一想：東西放在嘴裡不吞，下面放什麼部首？' } },
      { id: 'h-哲', combo: { layout: 'tb', parts: [['折', 's', ''], ['口', 'm', '嘴巴']] }, char: '哲', zhuyin: 'ㄓㄜˊ', radical: '口', strokes: 10, words: ['哲理', '哲學家'], say: '哲，哲學家的哲', cloze: '＿學家', img: 'wisdom.png', options: ['哲', '折', '誓', '浙'], clue: '這個字的上面是「折」，下面是「口」。', explain: '答案是「哲」；「折」的下面沒有口，「誓」的下面是「言」，「浙」的左邊是三點水。', parts: ['折', '口'], story: '上面的「折」念起來像這個字，下面是口。說出來的話很有智慧，就是「哲」。', sentence: '這位哲學家常常思考人生的道理。', build: { layout: 'tb', show: ['折', '？'], answer: '口', options: ['口', '言', '心', '日'], clue: '想一想：把智慧說出來，下面放什麼部首？' } },
      { id: 'h-謂', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['胃', 's', '']] }, char: '謂', zhuyin: 'ㄨㄟˋ', radical: '言', strokes: 16, words: ['所謂', '稱謂'], say: '謂，稱謂的謂', cloze: '稱＿', img: 'so-called.png', options: ['謂', '胃', '渭', '喟'], clue: '這個字的左邊是言字旁，右邊是「胃」。', explain: '答案是「謂」；「胃」的左邊沒有東西，「渭」的左邊是三點水，「喟」的左邊是口字旁。', parts: ['言', '胃'], story: '左邊是言，右邊的「胃」念起來像這個字。用話來說、稱呼，就是「謂」。', sentence: '「叔叔」、「阿姨」都是家人的稱謂。', build: { layout: 'lr', show: ['？', '胃'], answer: '言', options: ['言', '氵', '口', '月'], clue: '想一想：用話來稱呼，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-淵博', cloze: true, clozeOptions: ['淵博', '淺薄', '貧乏', '空洞'], word: '淵博', meaning: '學問又深又廣。', example: '爺爺讀過很多書，知識非常＿＿。', img: 'learned.png', options: ['淵博', '陡峭', '亦', '所謂'] },
      { id: 'v-不凡', cloze: true, clozeOptions: ['不凡', '普通', '平庸', '一般'], word: '不凡', meaning: '超出一般，非常出色。', example: '這位小畫家的作品氣勢＿＿。', img: 'extraordinary.png', options: ['不凡', '綿延', '側', '哲理'] },
      { id: 'v-擅長', cloze: true, clozeOptions: ['擅長', '討厭', '害怕', '不會'], word: '擅長', meaning: '很會做某件事。', example: '姐姐＿＿彈鋼琴，常常上臺表演。', img: 'good-at.png', options: ['擅長', '真面目', '江西', '揮毫'] },
      { id: 'v-亦', cloze: true, clozeOptions: ['亦', '不', '沒', '別'], word: '亦', meaning: '也。', example: '這本書有趣，＿很有用。', img: 'also.png', options: ['亦', '雄偉', '煙霧瀰漫', '淵博'] },
      { id: 'v-橫看', cloze: true, clozeOptions: ['橫看', '閉眼', '轉身', '睡覺'], word: '橫看', meaning: '從正前方、左右延伸的方向觀察。', example: '這幅畫＿＿像一隻鳥，倒過來看像一條魚。', img: 'front-view.png', options: ['橫看', '隱含', '不凡', '西林寺'] },
      { id: 'v-側', cloze: true, clozeOptions: ['側', '前', '上', '下'], word: '側', meaning: '旁邊，從旁邊的方向。', example: '他＿著身子，從門縫擠了過去。', img: 'side-view.png', options: ['側', '千變萬化', '擅長', '所謂'] },
      { id: 'v-廬山', cloze: true, clozeOptions: ['廬山', '大海', '沙漠', '草原'], word: '廬山', meaning: '中國江西省的一座名峰，常常雲霧繚繞。', example: '很多詩人都寫詩讚美＿＿的美景。', img: 'mount-lu.png', options: ['廬山', '身歷其境', '亦', '陡峭'] },
      { id: 'v-江西', cloze: true, clozeOptions: ['江西', '臺北', '花蓮', '日本'], word: '江西', meaning: '中國的一個省分，廬山就在這裡。', example: '廬山位在中國的＿＿省。', img: 'jiangxi.png', options: ['江西', '哲理', '橫看', '雄偉'] },
      { id: 'v-西林寺', cloze: true, clozeOptions: ['西林寺', '游泳池', '百貨公司', '動物園'], word: '西林寺', meaning: '廬山上一座古老的廟。', example: '蘇軾把詩題在＿＿＿的牆壁上。', img: 'temple.png', options: ['西林寺', '淵博', '綿延', '真面目'] },
      { id: 'v-煙霧瀰漫', cloze: true, clozeOptions: ['煙霧瀰漫', '晴空萬里', '陽光普照', '萬里無雲'], word: '煙霧瀰漫', meaning: '白茫茫的水氣布滿四周，看不清楚。', example: '清晨的山谷＿＿＿＿，什麼都看不見。', img: 'misty.png', options: ['煙霧瀰漫', '擅長', '側', '揮毫'] },
      { id: 'v-綿延', cloze: true, clozeOptions: ['綿延', '中斷', '停止', '縮短'], word: '綿延', meaning: '連續不斷，長長的接下去。', example: '中央山脈＿＿好幾百公里。', img: 'stretching.png', options: ['綿延', '所謂', '廬山', '不凡'] },
      { id: 'v-陡峭', cloze: true, clozeOptions: ['陡峭', '平坦', '寬廣', '低矮'], word: '陡峭', meaning: '山又高又斜，很難爬上去。', example: '這段山路很＿＿，要小心慢慢爬。', img: 'steep.png', options: ['陡峭', '江西', '隱含', '亦'] },
      { id: 'v-真面目', cloze: true, clozeOptions: ['真面目', '新衣服', '小帽子', '玩具車'], word: '真面目', meaning: '原本實在的樣子。', example: '霧散了，大家終於看清楚這座山的＿＿＿。', img: 'true-face.png', options: ['真面目', '橫看', '千變萬化', '淵博'] },
      { id: 'v-雄偉', cloze: true, clozeOptions: ['雄偉', '矮小', '破舊', '狹窄'], word: '雄偉', meaning: '高大、很有氣勢。', example: '萬里長城看起來好＿＿。', img: 'majestic.png', options: ['雄偉', '西林寺', '擅長', '哲理'] },
      { id: 'v-揮毫', cloze: true, clozeOptions: ['揮毫', '睡覺', '跑步', '洗碗'], word: '揮毫', meaning: '拿起毛筆寫字或畫畫。', example: '過年時，書法老師當場＿＿寫春聯。', img: 'brush-writing.png', options: ['揮毫', '煙霧瀰漫', '側', '綿延'] },
      { id: 'v-身歷其境', cloze: true, clozeOptions: ['身歷其境', '置身事外', '漠不關心', '毫無感覺'], word: '身歷其境', meaning: '好像自己真的到了那個地方。', example: '這部電影拍得好逼真，讓人有＿＿＿＿的感覺。', img: 'being-there.png', options: ['身歷其境', '亦', '陡峭', '江西'] },
      { id: 'v-千變萬化', cloze: true, clozeOptions: ['千變萬化', '一成不變', '始終如一', '一模一樣'], word: '千變萬化', meaning: '樣子非常多，一直不一樣。', example: '天上的雲＿＿＿＿，一下像羊一下像船。', img: 'ever-changing.png', options: ['千變萬化', '真面目', '不凡', '廬山'] },
      { id: 'v-隱含', cloze: true, clozeOptions: ['隱含', '丟掉', '忘記', '吐出'], word: '隱含', meaning: '藏在裡面，沒有直接說出來。', example: '這個小故事＿＿著做人的道理。', img: 'hidden-meaning.png', options: ['隱含', '雄偉', '橫看', '淵博'] },
      { id: 'v-哲理', cloze: true, clozeOptions: ['哲理', '玩笑', '廢話', '謊話'], word: '哲理', meaning: '很有智慧、讓人深思的見解。', example: '爺爺說的話充滿了＿＿。', img: 'wisdom.png', options: ['哲理', '揮毫', '綿延', '側'] },
      { id: 'v-所謂', cloze: true, clozeOptions: ['所謂', '不要', '已經', '馬上'], word: '所謂', meaning: '大家常說的。', example: '＿＿「好朋友」，就是在你難過時陪著你的人。', img: 'so-called.png', options: ['所謂', '身歷其境', '西林寺', '擅長'] }
    ],
    charwords: [
      { id: 'cw-淵', char: '淵', img: 'cw-abyss.png', charMeaning: '很深的水。', word: '深淵', meaning: '很深很深的水潭或山谷。', example: '懸崖下面是一片＿＿。', options: ['深淵', '平凡', '擅自', '橫線'] },
      { id: 'cw-凡', char: '凡', img: 'cw-ordinary-life.png', charMeaning: '平常。', word: '平凡', meaning: '平常、普通，不特別。', example: '他過著＿＿又快樂的日子。', options: ['平凡', '人云亦云', '側面', '茅廬'] },
      { id: 'cw-擅', char: '擅', img: 'cw-no-touching.png', charMeaning: '自己作主。', word: '擅自', meaning: '沒有問過別人，就自己作主去做。', example: '不可以＿＿拿別人的東西。', options: ['擅自', '江水', '寺廟', '霧氣'] },
      { id: 'cw-亦', char: '亦', img: 'cw-copycat.png', charMeaning: '也。', word: '人云亦云', meaning: '別人怎麼說，自己也跟著說，沒有主見。', example: '做事要有自己的想法，不要＿＿＿＿。', options: ['人云亦云', '瀰漫', '延長', '含著'] },
      { id: 'cw-橫', char: '橫', img: 'cw-line.png', charMeaning: '左右方向。', word: '橫線', meaning: '從左到右畫的線。', example: '老師在黑板上畫了一條＿＿。', options: ['橫線', '哲學家', '稱謂', '深淵'] },
      { id: 'cw-側', char: '側', img: 'cw-side-face.png', charMeaning: '旁邊。', word: '側面', meaning: '旁邊的那一面。', example: '從＿＿看，他的鼻子好挺。', options: ['側面', '平凡', '擅自', '江水'] },
      { id: 'cw-廬', char: '廬', img: 'cw-thatched-hut.png', charMeaning: '簡單的房子。', word: '茅廬', meaning: '用茅草蓋的小房子。', example: '傳說諸葛亮住在山中的＿＿裡。', options: ['茅廬', '人云亦云', '橫線', '寺廟'] },
      { id: 'cw-江', char: '江', img: 'cw-big-river.png', charMeaning: '大河。', word: '江水', meaning: '大河裡的水。', example: '＿＿滾滾的流向大海。', options: ['江水', '霧氣', '瀰漫', '側面'] },
      { id: 'cw-寺', char: '寺', img: 'cw-mountain-temple.png', charMeaning: '修行的地方。', word: '寺廟', meaning: '出家人修行、大家拜拜的地方。', example: '山上有一座古老的＿＿。', options: ['寺廟', '延長', '茅廬', '深淵'] },
      { id: 'cw-霧', char: '霧', img: 'cw-foggy-lake.png', charMeaning: '白茫茫的小水滴。', word: '霧氣', meaning: '飄在空中的白色小水滴。', example: '清晨的湖面上有一層＿＿。', options: ['霧氣', '含著', '稱謂', '平凡'] },
      { id: 'cw-瀰', char: '瀰', img: 'cw-bread-smell.png', charMeaning: '布滿。', word: '瀰漫', meaning: '充滿、布滿四周。', example: '廚房裡＿＿著麵包的香味。', options: ['瀰漫', '哲學家', '擅自', '江水'] },
      { id: 'cw-延', char: '延', img: 'cw-overtime.png', charMeaning: '拉長。', word: '延長', meaning: '把時間或長度拉長。', example: '比賽平手，只好＿＿時間。', options: ['延長', '橫線', '寺廟', '人云亦云'] },
      { id: 'cw-含', char: '含', img: 'cw-candy.png', charMeaning: '放在嘴裡。', word: '含著', meaning: '放在嘴裡，不吞下去。', example: '弟弟嘴裡＿＿一顆糖。', options: ['含著', '側面', '霧氣', '茅廬'] },
      { id: 'cw-哲', char: '哲', img: 'cw-thinker.png', charMeaning: '有智慧。', word: '哲學家', meaning: '專門思考人生和世界道理的人。', example: '這位＿＿＿常常思考什麼是快樂。', options: ['哲學家', '瀰漫', '深淵', '延長'] },
      { id: 'cw-謂', char: '謂', img: 'cw-family-tree.png', charMeaning: '稱呼。', word: '稱謂', meaning: '對人的稱呼，像叔叔、阿姨。', example: '「外婆」是媽媽的媽媽的＿＿。', options: ['稱謂', '含著', '平凡', '江水'] }
    ],
    idioms: [
      { id: 'i-如臨深淵', situationImg: 'id-careful-step.png',
        anim: { bg: 'park', a: { kid: ['🧒', 30, 60, 14], log: ['🪵', 55, 66, 13], water: ['🌊', 55, 78, 14] },
          s: [['小溪上只有一根細細的木頭。', [['pop', 'log'], ['pop', 'water']]],
            ['他小心翼翼的踩上去。', [['in', 'kid'], ['mv', 'kid', 50, 60]]],
            ['一步一步，好怕掉下去。', [['shake', 'kid'], ['mv', 'kid', 75, 60]]]] },
        idiom: '如臨深淵', char: '淵', meaning: '好像站在很深的水潭旁邊，形容非常小心謹慎。', example: '第一次端熱湯給客人，他如臨深淵，走得好慢。', situation: '小溪上只有一根細木頭，他小心翼翼的一步一步走過去。',
        fill: { options: ['捧著奶奶最愛的花瓶，他＿＿＿＿，一點也不敢大意。', '他一邊跑一邊跳，隨隨便便的樣子，真是＿＿＿＿。'], clue: '提示：哪一句是說非常小心？', explain: '第一句用得對：捧著花瓶很小心。第二句他隨隨便便，正好相反。' } },
      { id: 'i-非同凡響', situationImg: 'id-amazing-show.png',
        anim: {
          fix: { a: { v: ['🎻', 59, 54, 9], k1: ['🧒', 13, 68, 12], k2: ['👦', 78, 68, 12], k3: ['👩', 92, 66, 13] }, s: { 2: [['wig', 'kid'], ['wig', 'v']], 3: [['jump', 'k1'], ['jump', 'k2'], ['jump', 'k3'], ['bow', 'kid']] } },
          bg: 'school', a: { kid: ['🧒', 50, 58, 15], note: ['🎵', 70, 35, 12], clap: ['👏', 25, 45, 12] },
          s: [['小女孩走上臺拉小提琴。', [['in', 'kid']]],
            ['琴聲好美，好特別。', [['pop', 'note'], ['bob', 'note']]],
            ['大家都站起來拍手。', [['pop', 'clap'], ['bob', 'clap']]]] },
        idiom: '非同凡響', char: '凡', meaning: '和一般的不一樣，非常出色。', example: '這位新歌手一開口就非同凡響。', situation: '小女孩上臺拉小提琴，琴聲又美又特別，大家都站起來拍手。',
        fill: { options: ['他第一次畫畫就得到全國第一名，真是＿＿＿＿。', '這部電影很普通，看完就忘了，實在＿＿＿＿。'], clue: '提示：哪一句是說非常出色？', explain: '第一句用得對：第一次就得第一名，很出色。第二句電影很普通，用錯了。' } },
      { id: 'i-亦步亦趨', situationImg: 'id-copy-steps.png',
        anim: {
          fix: { at: { mom: [40, 62], d1: [22, 68], d2: [8, 68] }, s: { 1: [['mv', 'mom', [54, 62, 1200]]], 2: [['mv', 'd1', [38, 68, 1200]], ['mv', 'd2', [24, 68, 1200]]], 3: [['mv', 'mom', [74, 62, 1200]], ['mv', 'd1', [58, 68, 1200]], ['mv', 'd2', [44, 68, 1200]]] } },
          bg: 'park', a: { mom: ['🦆', 30, 62, 14], d1: ['🐤', 50, 66, 10], d2: ['🐤', 65, 66, 10] },
          s: [['鴨媽媽在前面走。', [['in', 'mom'], ['mv', 'mom', 45, 62]]],
            ['小鴨子跟在後面走。', [['in', 'd1'], ['in', 'd2']]],
            ['媽媽走一步，小鴨也走一步。', [['mv', 'mom', 60, 62], ['mv', 'd1', 75, 66], ['mv', 'd2', 88, 66]]]] },
        idiom: '亦步亦趨', char: '亦', meaning: '別人走一步，自己也跟著走一步，比喻什麼都跟著別人學。', example: '學畫畫不能只是亦步亦趨，要有自己的想法。', situation: '鴨媽媽走一步，小鴨子就跟著走一步。',
        fill: { options: ['弟弟什麼都學哥哥，對他＿＿＿＿。', '她很有主見，做事都有自己的方法，從不＿＿＿＿。'], clue: '提示：哪一句是說什麼都跟著別人學？', explain: '第一句用得對：弟弟什麼都跟著哥哥做。第二句她有自己的想法，正好相反。' } },
      { id: 'i-江郎才盡', situationImg: 'id-no-ideas.png',
        anim: { bg: 'desk', a: { man: ['🧑', 35, 60, 14], paper: ['📄', 60, 62, 11], q: ['❓', 40, 38, 12] },
          s: [['作家坐在桌前想寫故事。', [['in', 'man'], ['pop', 'paper']]],
            ['想了好久，一個字也寫不出來。', [['pop', 'q'], ['shake', 'man']]],
            ['以前的好點子都用完了。', [['wig', 'paper']]]] },
        idiom: '江郎才盡', char: '江', meaning: '傳說江淹年老後寫不出好文章，比喻才華用完，再也想不出好點子。', example: '他寫了一百本書，現在說自己江郎才盡了。', situation: '作家坐在桌前想了好久，以前的好點子都用完了，一個字也寫不出來。',
        fill: { options: ['畫了好多年，畫家覺得自己＿＿＿＿，想不出新的題材。', '她的點子一個接一個，好像永遠用不完，一點也不＿＿＿＿。'], clue: '提示：哪一句是說才華用完了？', explain: '第一句用得對：畫家想不出新題材。第二句她點子很多，正好相反。' } },
      { id: 'i-延年益壽', situationImg: 'id-healthy-grandpa.png',
        anim: { bg: 'park', a: { old: ['👴', 35, 62, 14], apple: ['🍎', 60, 50, 11], sun: ['☀️', 80, 22, 12] },
          s: [['爺爺每天早上去公園運動。', [['pop', 'sun'], ['in', 'old'], ['bob', 'old']]],
            ['他還吃很多蔬菜和水果。', [['pop', 'apple']]],
            ['九十歲了還是很健康。', [['jump', 'old']]]] },
        idiom: '延年益壽', char: '延', meaning: '增加壽命，活得更長久。', example: '常常運動、心情愉快，可以延年益壽。', situation: '爺爺每天運動、多吃蔬果，九十歲了還是很健康。',
        fill: { options: ['多運動、早點睡，可以＿＿＿＿。', '他每天熬夜又不吃早餐，這樣才能＿＿＿＿。'], clue: '提示：哪一句是說讓人活得更久？', explain: '第一句用得對：好習慣能讓人活得更久。第二句熬夜對身體不好，用錯了。' } },
      { id: 'i-含苞待放', situationImg: 'id-flower-bud.png',
        anim: { bg: 'farm', a: { bud: ['🌷', 45, 60, 13], bee: ['🐝', 70, 40, 10], sun: ['☀️', 80, 20, 12] },
          s: [['花園裡長出一個小花苞。', [['pop', 'bud']]],
            ['花苞緊緊的包著，還沒打開。', [['bob', 'bud']]],
            ['太陽出來了，它就快要開了。', [['pop', 'sun'], ['in', 'bee'], ['grow', 'bud']]]] },
        idiom: '含苞待放', char: '含', meaning: '花苞包著還沒打開，就快要開花了。', example: '春天到了，櫻花樹上的花苞含苞待放。', situation: '花園裡的小花苞緊緊包著，太陽一出來，就快要開了。',
        fill: { options: ['玫瑰的花苞＿＿＿＿，過幾天就會開了。', '秋天到了，花瓣都掉光了，花朵已經＿＿＿＿。'], clue: '提示：哪一句是說花快要開了？', explain: '第一句用得對：花苞快要開了。第二句花已經謝了，用錯了。' } }
    ],
    fix: [
      { id: 'fx-淵', char: '淵', wrong: '肅', sentence: '他的學問很淵博。', options: ['淵', '肅', '湍'], clue: '這裡是說學問很深，想一想，哪一個字的左邊是三點水，右邊像深潭？', explain: '要改成「淵」。學問又深又廣是「淵博」；「肅」是嚴肅的肅。' },
      { id: 'fx-凡', char: '凡', wrong: '几', sentence: '這幅畫的功力非凡。', options: ['凡', '几', '丸'], clue: '這裡是說很不一般，想一想，哪一個字的裡面有一點？', explain: '要改成「凡」。很不一般是「非凡」；「几」是茶几的几。' },
      { id: 'fx-擅', char: '擅', wrong: '壇', sentence: '他擅長打籃球。', options: ['擅', '壇', '檀'], clue: '這裡是說很會做，想一想，哪一個字的左邊是提手旁？', explain: '要改成「擅」。很會做是「擅長」；「壇」是花壇的壇。' },
      { id: 'fx-亦', char: '亦', wrong: '赤', sentence: '這本書很有趣，亦很有用。', options: ['亦', '赤', '奕'], clue: '這裡是「也」的意思，想一想，哪一個字的上面是一點一橫？', explain: '要改成「亦」。「也」的意思是「亦」；「赤」是紅色的意思。' },
      { id: 'fx-橫', char: '橫', wrong: '黃', sentence: '馬路上畫著一條條白色的橫線。', options: ['橫', '黃', '磺'], clue: '這裡是說左右方向，想一想，哪一個字的左邊是木字旁？', explain: '要改成「橫」。左右方向的線是「橫線」；「黃」是黃色的黃。' },
      { id: 'fx-側', char: '側', wrong: '測', sentence: '他側著身子睡覺。', options: ['側', '測', '廁'], clue: '這裡是說身體偏向旁邊，想一想，哪一個字的左邊是人字旁？', explain: '要改成「側」。身體偏向旁邊是「側」；「測」是測量的測。' },
      { id: 'fx-廬', char: '廬', wrong: '爐', sentence: '他第一次到廬山旅行。', options: ['廬', '爐', '蘆'], clue: '這裡是說山的名字，想一想，哪一個字的外面是广字頭？', explain: '要改成「廬」。山名是「廬山」；「爐」是火爐的爐。' },
      { id: 'fx-江', char: '江', wrong: '扛', sentence: '長江是中國最長的河。', options: ['江', '扛', '缸'], clue: '這裡是說大河，想一想，哪一個字的左邊是三點水？', explain: '要改成「江」。大河是「江」；「扛」是扛東西的扛。' },
      { id: 'fx-寺', char: '寺', wrong: '持', sentence: '山上的寺廟傳來鐘聲。', options: ['寺', '持', '詩'], clue: '這裡是說修行的地方，想一想，哪一個字的左邊沒有偏旁？', explain: '要改成「寺」。修行的地方是「寺廟」；「持」是堅持的持。' },
      { id: 'fx-霧', char: '霧', wrong: '務', sentence: '早上起了大霧，看不清楚路。', options: ['霧', '務', '露'], clue: '這裡是說白茫茫的水氣，想一想，哪一個字的上面是雨字頭，下面是「務」？', explain: '要改成「霧」。白茫茫的水氣是「霧」；「務」是服務的務。' },
      { id: 'fx-瀰', char: '瀰', wrong: '彌', sentence: '空氣中瀰漫著花香。', options: ['瀰', '彌', '爾'], clue: '這裡是說布滿四周，想一想，哪一個字的左邊是三點水？', explain: '要改成「瀰」。布滿四周是「瀰漫」；「彌」的左邊是弓字旁。' },
      { id: 'fx-延', char: '延', wrong: '廷', sentence: '下雨了，運動會延期舉行。', options: ['延', '廷', '建'], clue: '這裡是說時間往後拉，想一想，哪一個字的右上是「止」加一撇？', explain: '要改成「延」。時間往後拉是「延期」；「廷」是朝廷的廷。' },
      { id: 'fx-含', char: '含', wrong: '吟', sentence: '小狗嘴裡含著一根骨頭。', options: ['含', '吟', '貪'], clue: '這裡是說放在嘴裡，想一想，哪一個字的上面是「今」，下面是「口」？', explain: '要改成「含」。放在嘴裡是「含」；「吟」是吟詩的吟。' },
      { id: 'fx-哲', char: '哲', wrong: '折', sentence: '這個故事很有哲理。', options: ['哲', '折', '誓'], clue: '這裡是說有智慧的道理，想一想，哪一個字的下面是「口」？', explain: '要改成「哲」。有智慧的道理是「哲理」；「折」是折斷的折。' },
      { id: 'fx-謂', char: '謂', wrong: '胃', sentence: '什麼是所謂的好朋友呢？', options: ['謂', '胃', '渭'], clue: '這裡是說大家常說的，想一想，哪一個字的左邊是言字旁？', explain: '要改成「謂」。大家常說的是「所謂」；「胃」是腸胃的胃。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿面」是旁邊的那一面。', sentence: '從＿面看，這座山很陡。', frame: '＿面', options: ['側', '測'], answer: '側', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「側」；「測」是測量的測，左邊是三點水。' },
      { id: 's2', meaning: '「＿量」是用工具量出長短大小。', sentence: '老師用尺＿量桌子的長度。', frame: '＿量', options: ['測', '側'], answer: '測', clue: '提示：這個字的左邊是三點水。', explain: '答案是「測」；「側」是側面的側，左邊是人字旁。' },
      { id: 's3', meaning: '「長＿」是中國最長的大河。', sentence: '長＿的水滾滾流向大海。', frame: '長＿', options: ['江', '扛'], answer: '江', clue: '提示：這個字的左邊是三點水。', explain: '答案是「江」；「扛」是扛東西的扛，左邊是提手旁。' },
      { id: 's4', meaning: '「＿起」是用肩膀把東西頂起來。', sentence: '爸爸＿起一大袋米。', frame: '＿起', options: ['扛', '江'], answer: '扛', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「扛」；「江」是長江的江，左邊是三點水。' },
      { id: 's5', meaning: '「＿氣」是飄在空中白茫茫的小水滴。', sentence: '清晨的湖面上有一層＿氣。', frame: '＿氣', options: ['霧', '務'], answer: '霧', clue: '提示：這個字的上面是雨字頭。', explain: '答案是「霧」；「務」是家務的務，上面沒有雨字頭。' },
      { id: 's6', meaning: '「家＿」是家裡的工作，像掃地、洗碗。', sentence: '我每天都會幫忙做家＿。', frame: '家＿', options: ['務', '霧'], answer: '務', clue: '提示：這個字的上面沒有雨字頭。', explain: '答案是「務」；「霧」是霧氣的霧，上面有雨字頭。' },
      { id: 's7', meaning: '「＿理」是有智慧、讓人深思的道理。', sentence: '這句話很有＿理。', frame: '＿理', options: ['哲', '折'], answer: '哲', clue: '提示：這個字的下面是「口」。', explain: '答案是「哲」；「折」是折斷的折，下面沒有口。' },
      { id: 's8', meaning: '「＿斷」是把東西弄斷。', sentence: '樹枝被大風吹＿斷了。', frame: '＿斷', options: ['折', '哲'], answer: '折', clue: '提示：這個字的下面沒有口。', explain: '答案是「折」；「哲」是哲理的哲，下面有口。' },
      { id: 's9', meaning: '「所＿」是大家常說的。', sentence: '什麼是所＿的勇敢？', frame: '所＿', options: ['謂', '胃'], answer: '謂', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「謂」；「胃」是腸胃的胃，左邊沒有言字旁。' },
      { id: 's10', meaning: '「腸＿」是消化食物的器官。', sentence: '吃太多冰會讓腸＿不舒服。', frame: '腸＿', options: ['胃', '謂'], answer: '胃', clue: '提示：這個字的左邊沒有言字旁。', explain: '答案是「胃」；「謂」是所謂的謂，左邊是言字旁。' },
      { id: 's11', meaning: '「＿長」是很會做某件事。', sentence: '她＿長畫畫。', frame: '＿長', options: ['擅', '壇'], answer: '擅', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「擅」；「壇」是花壇的壇，左邊是土字旁。' },
      { id: 's12', meaning: '「花＿」是種花的土臺。', sentence: '學校門口有一個漂亮的花＿。', frame: '花＿', options: ['壇', '擅'], answer: '壇', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「壇」；「擅」是擅長的擅，左邊是提手旁。' }
    ],
    listen: [
      { id: 'l1', text: '學問又深又廣。', answer: 0, options: [{ text: '淵博', img: 'learned.png' }, { text: '雄偉', img: 'majestic.png' }, { text: '陡峭', img: 'steep.png' }, { text: '綿延', img: 'stretching.png' }] },
      { id: 'l2', text: '很會做某件事。', answer: 0, options: [{ text: '擅長', img: 'good-at.png' }, { text: '不凡', img: 'extraordinary.png' }, { text: '揮毫', img: 'brush-writing.png' }, { text: '隱含', img: 'hidden-meaning.png' }] },
      { id: 'l3', text: '白茫茫的水氣布滿四周，看不清楚。', answer: 0, options: [{ text: '煙霧瀰漫', img: 'misty.png' }, { text: '千變萬化', img: 'ever-changing.png' }, { text: '身歷其境', img: 'being-there.png' }, { text: '廬山', img: 'mount-lu.png' }] },
      { id: 'l4', text: '山又高又斜，很難爬上去。', answer: 0, options: [{ text: '陡峭', img: 'steep.png' }, { text: '淵博', img: 'learned.png' }, { text: '側', img: 'side-view.png' }, { text: '亦', img: 'also.png' }] },
      { id: 'l5', text: '原本實在的樣子。', answer: 0, options: [{ text: '真面目', img: 'true-face.png' }, { text: '哲理', img: 'wisdom.png' }, { text: '所謂', img: 'so-called.png' }, { text: '橫看', img: 'front-view.png' }] },
      { id: 'l6', text: '好像自己真的到了那個地方。', answer: 0, options: [{ text: '身歷其境', img: 'being-there.png' }, { text: '煙霧瀰漫', img: 'misty.png' }, { text: '擅長', img: 'good-at.png' }, { text: '西林寺', img: 'temple.png' }] },
      { id: 'l7', text: '樣子非常多，一直不一樣。', answer: 0, options: [{ text: '千變萬化', img: 'ever-changing.png' }, { text: '綿延', img: 'stretching.png' }, { text: '江西', img: 'jiangxi.png' }, { text: '不凡', img: 'extraordinary.png' }] },
      { id: 'l8', text: '很有智慧、讓人深思的見解。', answer: 0, options: [{ text: '哲理', img: 'wisdom.png' }, { text: '真面目', img: 'true-face.png' }, { text: '雄偉', img: 'majestic.png' }, { text: '揮毫', img: 'brush-writing.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '第一個字', noun: '相反的字' },
      pickName: '看圖選一選', pickSay: '看圖，選出第一個字，說說看。',
      /* 短語一：相反的兩個字組成詞（詩裡的「遠近高低」） */
      intro: { example: '遠近', img: 'ph-far-near-trees.png',
        parts: [{ text: '遠', role: '一個字' }, { text: '近', role: '相反的字' }],
        explain: '把意思相反的兩個字放在一起，就變成一個新的詞，像詩裡的「遠近」、「高低」。' },
      pick: [
        { id: 'ph1', img: 'ph-far-near-trees.png', before: '', join: '', noun: '近', ask: '什麼近', look: '再看看圖片，有的樹離我們很遠，有的樹離我們很近。', options: ['遠', '高', '大', '長'], clue: '提示：和「近」相反的字是什麼？', explain: '答案是「遠」，是「遠近」。' },
        { id: 'ph2', img: 'ph-tall-short.png', before: '', join: '', noun: '低', ask: '什麼低', look: '再看看圖片，兩個小朋友一個很高，一個比較矮。', options: ['高', '遠', '冷', '黑'], clue: '提示：和「低」相反的字是什麼？', explain: '答案是「高」，是「高低」。' },
        { id: 'ph3', img: 'ph-big-small-balls.png', before: '', join: '', noun: '小', ask: '什麼小', look: '再看看圖片，一顆大球和一顆小球放在一起。', options: ['大', '長', '高', '遠'], clue: '提示：和「小」相反的字是什麼？', explain: '答案是「大」，是「大小」。' },
        { id: 'ph4', img: 'ph-pencils.png', before: '', join: '', noun: '短', ask: '什麼短', look: '再看看圖片，一支長鉛筆和一支短鉛筆。', options: ['長', '大', '黑', '冷'], clue: '提示：和「短」相反的字是什麼？', explain: '答案是「長」，是「長短」。' },
        { id: 'ph5', img: 'ph-ice-fire.png', before: '', join: '', noun: '熱', ask: '什麼熱', look: '再看看圖片，一邊是冰塊，一邊是火。', options: ['冷', '高', '長', '遠'], clue: '提示：和「熱」相反的字是什麼？', explain: '答案是「冷」，是「冷熱」。' },
        { id: 'ph6', img: 'ph-piano-keys.png', before: '', join: '', noun: '白', ask: '什麼白', look: '再看看圖片，鋼琴的琴鍵有兩種顏色。', options: ['黑', '冷', '大', '高'], clue: '提示：和「白」相反的字是什麼？', explain: '答案是「黑」，是「黑白」。' }
      ],
      say: [],
      /* 第二個短語：怎麼樣＋看（課文的「橫看」、「遠看、近看」） */
      phrase2: {
        intro: { example: '遠看', img: 'pq-binoculars.png',
          parts: [{ text: '遠', role: '怎麼看' }, { text: '看', role: '看' }],
          explain: '在「看」的前面加上一個字或詞，說出是用什麼方式、從什麼位置看。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-binoculars.png', before: '', join: '', noun: '看', ask: '怎麼樣看', look: '再看看圖片，他拿著望遠鏡看很遠的山。', options: ['遠', '近', '偷', '低頭'], clue: '提示：看很遠的地方。', explain: '答案是「遠」，完整的短語是「遠看」。' },
          { id: 'p2-pq2', img: 'pq-magnifier.png', before: '', join: '', noun: '看', ask: '怎麼樣看', look: '再看看圖片，她把臉貼近花朵，仔細觀察。', options: ['近', '遠', '抬頭', '偷'], clue: '提示：靠得很近的看。', explain: '答案是「近」，完整的短語是「近看」。' },
          { id: 'p2-pq3', img: 'pq-peek.png', before: '', join: '', noun: '看', ask: '怎麼樣看', look: '再看看圖片，弟弟躲在門後面，悄悄的往裡面看。', options: ['偷', '遠', '近', '抬頭'], clue: '提示：不讓別人發現的看。', explain: '答案是「偷」，完整的短語是「偷看」。' },
          { id: 'p2-pq4', img: 'pq-look-up.png', before: '', join: '', noun: '看', ask: '怎麼樣看', look: '再看看圖片，小朋友把頭往上仰，看滿天的星星。', options: ['抬頭', '低頭', '偷', '近'], clue: '提示：頭往上的看。', explain: '答案是「抬頭」，完整的短語是「抬頭看」。' },
          { id: 'p2-pq5', img: 'pq-look-down.png', before: '', join: '', noun: '看', ask: '怎麼樣看', look: '再看看圖片，小女孩蹲下來，往下看地上的螞蟻。', options: ['低頭', '抬頭', '遠', '偷'], clue: '提示：頭往下的看。', explain: '答案是「低頭」，完整的短語是「低頭看」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-binoculars.png', parts: ['遠', '看'] },
          { id: 'pq2', img: 'pq-magnifier.png', parts: ['近', '看'] },
          { id: 'pq3', img: 'pq-peek.png', parts: ['偷', '看'] },
          { id: 'pq4', img: 'pq-look-up.png', parts: ['抬頭', '看'] },
          { id: 'pq5', img: 'pq-look-down.png', parts: ['低頭', '看'] }
        ]
      },
      words: [
        { word: '角度', meaning: '看事情時站的方向或位置。', img: 'angle.png' },
        { word: '真相', meaning: '事情真正的樣子。', img: 'truth.png' }
      ],
      choose: [
        { id: 'pw1', word: '角度', options: ['換個角度想，你就不會那麼生氣了。', '我把角度放進書包。'], clue: '提示：想一想，「角度」是不是看事情的方向？', explain: '第一句用得對：換個方向想事情。角度不能放進書包。' },
        { id: 'pw2', word: '真相', options: ['警察找出了事情的真相。', '我吃了一碗真相。'], clue: '提示：想一想，「真相」是不是事情真正的樣子？', explain: '第一句用得對：找出事情真正的樣子。真相不能吃。' }
      ],
      make: [
        { id: 'pm1', word: '角度', clue: '提示：想想看，從不同角度看，會發現什麼？', model: '從飛機上的角度往下看，房子像小積木。' },
        { id: 'pm2', word: '真相', clue: '提示：想想看，什麼時候你想知道真相？', model: '我想知道花瓶被打破的真相。' }
      ]
    },
    pattern: [
      { key: 'bulun', id: 'bl', title: '不論……，總……', img: 'bulun.png',
        meaning: '「不論」說出各種情況，後面用「總」說出結果都一樣。',
        examples: ['不論天氣多冷，爺爺總是早起散步。'],
        match: [
          { id: 'pt-bl-m1', img: 'pt-mountain-views.png', front: '不論從哪個方向看，', options: ['這座山總是一樣美。', '這座山總會飛走。', '這座山總是在睡覺。'], clue: '提示：從不同方向看，山都怎麼樣？', explain: '答案是「這座山總是一樣美」：說出不變的結果。' },
          { id: 'pt-bl-m2', img: 'pt-cheerful-kid.png', front: '不論遇到什麼困難，', options: ['他總是笑著面對。', '他總是變成小鳥。', '他總會住在海裡。'], clue: '提示：遇到困難，他都怎麼做？', explain: '答案是「他總是笑著面對」：說出不變的做法。' },
          { id: 'pt-bl-m3', img: 'pt-dog-welcome.png', front: '不論我多晚回家，', options: ['小狗總會在門口等我。', '小狗總會自己開車。', '小狗總會坐下來寫功課。'], clue: '提示：回家晚了，小狗都會怎麼樣？', explain: '答案是「小狗總會在門口等我」：說出不變的結果。' }
        ],
        conj: [
          { id: 'pt-bl-c1', full: '不論晴天或雨天，媽媽總是準時送我上學。', img: 'pt-mom-school.png', sentence: '＿＿晴天或雨天，媽媽＿是準時送我上學。', options: ['不論……總……', '只有……才……', '只要……就……'], clue: '提示：不管什麼天氣，結果都一樣。數數看有幾個空格。', explain: '答案是「不論……總……」：不管天氣怎樣，媽媽都準時送我。' },
          { id: 'pt-bl-c2', full: '不論輸贏，大家總要互相鼓勵。', img: 'pt-team-cheer.png', sentence: '＿＿輸贏，大家＿要互相鼓勵。', options: ['不論……總……', '只有……才……', '只要……就……'], clue: '提示：不管輸或贏，都要這樣做。數數看有幾個空格。', explain: '答案是「不論……總……」：不管輸贏都要鼓勵。' },
          { id: 'pt-bl-c3', full: '不論考試多難，他總能冷靜作答。', img: 'pt-calm-test.png', sentence: '＿＿考試多難，他＿能冷靜作答。', options: ['不論……總……', '只有……才……', '只要……就……'], clue: '提示：不管考試難不難，他都怎麼樣？數數看有幾個空格。', explain: '答案是「不論……總……」：不管多難，他都很冷靜。' }
        ],
        half: [
          { id: 'pt-bl-h1', front: '不論颳風下雨，', clue: '提示：誰總是會做什麼事？記得要說「總」。', model: '郵差叔叔總是準時送信。' },
          { id: 'pt-bl-h2', front: '不論我心情好不好，', clue: '提示：誰總是會怎麼對你？記得要說「總」。', model: '好朋友總會陪在我身邊。' }
        ],
        whole: [
          { id: 'pt-bl-w1', clue: '提示：先用「不論」說出各種情況，再用「總」說出不變的結果。', model: '不論多忙，爸爸總會陪我說睡前故事。' }
        ] },
      { key: 'zhiyoucai', id: 'yc', title: '只有……，才……', img: 'zhiyoucai.png',
        meaning: '「只有」說出唯一的條件，一定要做到，「才」會有後面的結果。',
        examples: ['只有多練習，才能把字寫漂亮。'],
        match: [
          { id: 'pt-yc-m1', img: 'pt-mountain-top.png', front: '只有爬到山頂，', options: ['才能看到整片雲海。', '才能吃到冰淇淋。', '才能在家睡覺。'], clue: '提示：爬到山頂才看得到什麼？', explain: '答案是「才能看到整片雲海」：說出做到條件後的結果。' },
          { id: 'pt-yc-m2', img: 'pt-seed-grow.png', front: '只有每天澆水，', options: ['種子才會發芽長大。', '種子才會變成石頭。', '種子才會飛走。'], clue: '提示：每天澆水，種子會怎麼樣？', explain: '答案是「種子才會發芽長大」：說出做到條件後的結果。' },
          { id: 'pt-yc-m3', img: 'pt-honest-friend.png', front: '只有誠實待人，', options: ['才能交到真心的朋友。', '才能變成一頭大象。', '才能整天都不用吃飯睡覺。'], clue: '提示：誠實的人會得到什麼？', explain: '答案是「才能交到真心的朋友」：說出做到條件後的結果。' }
        ],
        conj: [
          { id: 'pt-yc-c1', full: '只有走出森林，才能看清整片樹林的樣子。', img: 'pt-forest-view.png', sentence: '＿＿走出森林，＿能看清整片樹林的樣子。', options: ['只有……才……', '不論……總……', '只要……就……'], clue: '提示：一定要先做到這件事，才有後面的結果。數數看有幾個空格。', explain: '答案是「只有……才……」：走出森林是唯一的辦法。' },
          { id: 'pt-yc-c2', full: '只有寫完功課，才可以去看電視。', img: 'pt-homework-tv.png', sentence: '＿＿寫完功課，＿可以去看電視。', options: ['只有……才……', '不論……總……', '只要……就……'], clue: '提示：一定要先做到這件事，才有後面的結果。數數看有幾個空格。', explain: '答案是「只有……才……」：寫完功課是唯一的條件。' },
          { id: 'pt-yc-c3', full: '只有大家一起合作，才能把大石頭搬走。', img: 'pt-move-rock.png', sentence: '＿＿大家一起合作，＿能把大石頭搬走。', options: ['只有……才……', '不論……總……', '只要……就……'], clue: '提示：一定要先做到這件事，才有後面的結果。數數看有幾個空格。', explain: '答案是「只有……才……」：大家合作是唯一的辦法。' }
        ],
        half: [
          { id: 'pt-yc-h1', front: '只有認真聽課，', clue: '提示：認真聽課才會有什麼結果？記得要說「才」。', model: '才能學會新的知識。' },
          { id: 'pt-yc-h2', front: '只有早點睡覺，', clue: '提示：早點睡才會有什麼結果？記得要說「才」。', model: '明天才有精神上學。' }
        ],
        whole: [
          { id: 'pt-yc-w1', clue: '提示：先用「只有」說出唯一的條件，再用「才」說出結果。', model: '只有保護環境，地球才會越來越美麗。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'quote', name: '引用', meaning: '在文章裡借用別人說過的話、名言或俗語，讓內容更有力量。', example: '賞析借用一句大家常說的俗語，說明在事情裡面的人容易看不清楚。',
          show: { sentence: '俗話說：「百聞不如一見。」', mark: ['「百聞不如一見。」'] },
          yesno: [
            { id: 'rh-qt-y1', sentence: '老師說：「讀萬卷書，行萬里路。」', answer: true, mark: ['「讀萬卷書，行萬里路。」'], clue: '提示：這句話有沒有借用別人常說的話？', explain: '是引用：借用了大家常說的名言。' },
            { id: 'rh-qt-y2', sentence: '我喜歡去爬山。', answer: false, clue: '提示：這句話有沒有借用別人說過的話？', explain: '不是引用：這句話只說自己的喜好。' }
          ],
          pick: [
            { id: 'rh-qt-p1', options: ['俗話說：「有志者事竟成。」', '他很有志氣。'], mark: ['「有志者事竟成。」'], clue: '提示：哪一句借用了別人說過的話？', explain: '「有志者事竟成」是名言，是引用。' },
            { id: 'rh-qt-p2', options: ['爺爺說：「見賢思齊。」', '爺爺很賢明。'], mark: ['「見賢思齊。」'], clue: '提示：哪一句有借用的話？', explain: '「見賢思齊」是古人的話，是引用。' },
            { id: 'rh-qt-p3', options: ['古人說：「學而時習之。」', '我每天都學習。', '學習很重要。'], mark: ['「學而時習之。」'], clue: '提示：哪一句借用了古人的話？', explain: '「學而時習之」是古人的話，是引用。' },
            { id: 'rh-qt-p4', options: ['媽媽說：「好的開始是成功的一半。」', '我們開始了。', '成功很難。'], mark: ['「好的開始是成功的一半。」'], clue: '提示：哪一句有借用大家常說的話？', explain: '「好的開始是成功的一半」是俗語，是引用。' },
            { id: 'rh-qt-p5', options: ['俗話說：「三個臭皮匠，勝過一個諸葛亮。」', '我們有三個人。', '諸葛亮很聰明。', '大家一起做事。'], mark: ['「三個臭皮匠，勝過一個諸葛亮。」'], clue: '提示：哪一句借用了大家常說的話？', explain: '這句是大家常說的俗語，是引用。' },
            { id: 'rh-qt-p6', options: ['書上說：「一寸光陰一寸金。」', '時間過得好快。', '我有一塊金子。', '現在幾點了？'], mark: ['「一寸光陰一寸金。」'], clue: '提示：哪一句有借用的話？', explain: '「一寸光陰一寸金」是俗語，是引用。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇或思考，有時候自己再說出答案。', example: '賞析先問為什麼看不清廬山，接著自己說出原因。',
          show: { sentence: '山為什麼看起來不一樣？因為站的位置不同。' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '雲為什麼會動呢？因為有風在吹。', answer: true, clue: '提示：這句話有沒有先問問題，再說出答案？', explain: '是設問：先問再自己回答。' },
            { id: 'rh-qu-y2', sentence: '天上的雲在動。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['怎樣才能看清整座山？走遠一點就好。', '這座山很大。'], clue: '提示：哪一句先問問題，再回答？', explain: '「怎樣才能看清整座山？走遠一點就好。」是設問。' },
            { id: 'rh-qu-p2', options: ['你知道廬山在哪裡嗎？', '廬山在中國。'], clue: '提示：哪一句有問號，讓人好奇？', explain: '「你知道廬山在哪裡嗎？」是設問。' },
            { id: 'rh-qu-p3', options: ['詩人為什麼要寫詩？因為想說出心裡的感動。', '詩人在寫詩。', '這首詩很短。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p4', options: ['我們真的看清楚事情了嗎？', '我們看到了。', '事情結束了。'], clue: '提示：哪一句是在問問題，讓人思考？', explain: '「我們真的看清楚事情了嗎？」是設問。' },
            { id: 'rh-qu-p5', options: ['霧從哪裡來？從溼溼的空氣裡來。', '今天有霧。', '霧是白色的。', '我看不清楚。'], clue: '提示：哪一句先問問題，再回答？', explain: '「霧從哪裡來？從溼溼的空氣裡來。」是設問。' },
            { id: 'rh-qu-p6', options: ['你有沒有從山頂往下看過？', '山頂很高。', '我在爬山。', '山下有房子。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「你有沒有從山頂往下看過？」是設問。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '爸爸說：「吃得苦中苦，方為人上人。」', answer: '引用', mark: ['「吃得苦中苦，方為人上人。」'], clue: '提示：這句話有沒有借用大家常說的話？', explain: '答案是「引用」：借用了大家常說的俗語。' },
        { id: 'rh2', sentence: '俗話說：「失敗為成功之母。」', answer: '引用', mark: ['「失敗為成功之母。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '答案是「引用」：借用了大家常說的話。' },
        { id: 'rh3', sentence: '星星為什麼會一閃一閃？因為空氣在流動。', answer: '設問', clue: '提示：這句話是不是先問問題，再說答案？', explain: '答案是「設問」：先問再自己回答。' },
        { id: 'rh4', sentence: '你猜，山的另一邊有什麼？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人好奇？', explain: '答案是「設問」：用問句引起好奇。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W07 = d; }
})(this);

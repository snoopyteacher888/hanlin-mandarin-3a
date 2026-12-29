/* 二下（翰林）第 8 課〈孵蛋的男孩〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['小男孩和女主人（媽媽）', '妹妹和姐姐', '明光', '農夫'], paras: [1, 2], why: '課文裡有坐在雞窩上的小男孩，還有跑出來的女主人。' },
      { id: 'wh-shi', key: '事', options: ['小男孩學母雞孵蛋', '小男孩去賣雞蛋', '媽媽在煮早餐', '母雞跑走了'], paras: [1, 2, 3], why: '小男孩坐在雞窩上，說自己在孵蛋。' },
      { id: 'wh-time', key: '時', options: ['一個平靜的早晨', '半夜', '下雨的黃昏', '過年時'], paras: [1], why: '課文一開始說是平靜的早晨。' },
      { id: 'wh-di', key: '地', options: ['屋外的雞窩', '學校教室', '公園', '海邊'], paras: [1, 3], why: '小男孩坐在屋外的雞窩上。' },
      { id: 'wh-wu', key: '物', options: ['母雞和雞蛋', '足球', '顏料', '彩虹'], paras: [1, 3], why: '小男孩想像母雞一樣孵雞蛋。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['小男孩爬下雞窩時說了什麼？', '他覺得哪裡奇怪？'], why: '他想不通母雞可以孵蛋，自己為什麼不行，所以想親自試試看。' },
      qj: { think: ['小男孩孵蛋、問老師問題，有什麼一樣的地方？', '他是不是對很多事都想知道答案？'], why: '他對什麼事都好奇，還會動手試、開口問，所以是凡事好奇的人。' }
    },
    talkChoices: {
      k1: { good: ['我好奇冰塊為什麼會融化，所以問了自然老師。', '我好奇螞蟻住在哪裡，就蹲在地上跟著牠們走。'], bad: ['我對天上的月亮很好奇，它常常變圓又變彎。', '我喜歡去圖書館，因為那裡很安靜，椅子也很舒服。'], why: '題目要說好奇什麼、怎麼找答案。「變圓又變彎」沒有說怎麼找答案；「喜歡去圖書館」沒有說好奇什麼。' },
      k2: { good: ['我會說：「人不能孵蛋，我們一起去看書，找找小雞怎麼長大的。」', '我會說：「你好奇很好，可是母雞會啄你，我們換個方法試試。」'], bad: ['我會說：「髒死了！再爬進雞窩，今天晚上就不准你看電視。」', '我會說：「你今天乖不乖？快去洗手，等一下就要吃晚飯了喔。」'], why: '他想孵蛋是因為好奇。「不准你看電視」只有處罰，沒有幫他弄懂；「快去洗手」沒有回應孵蛋這件事。' }
    },
    hanzi: [
      { id: 'h-孩', combo: { layout: 'lr', parts: [['子', 'm', '小孩'], ['亥', 's', '']] }, char: '孩', zhuyin: 'ㄏㄞˊ', radical: '子', strokes: 9, words: ['男孩', '孩子'], say: '孩，孩子的孩', cloze: '＿子', img: 'boy.png', options: ['孩', '該', '刻', '核'], clue: '這個字的左邊是子字旁，右邊是「亥」。', explain: '答案是「孩」；「該」的左邊是言字旁，「刻」的右邊是立刀旁，「核」的左邊是木字旁。', parts: ['子', '亥'], story: '左邊的「子」是小寶寶，右邊的「亥」念起來像，就是小「孩」。', sentence: '這群孩子在公園玩。', build: { layout: 'lr', show: ['？', '亥'], answer: '子', options: ['子', '女', '扌', '口'], clue: '想一想：跟小寶寶有關，左邊放這個部首。' } },
      { id: 'h-靜', combo: { layout: 'lr', parts: [['青', 'm', '青色'], ['爭', 's', '']] }, char: '靜', zhuyin: 'ㄐㄧㄥˋ', radical: '青', strokes: 16, words: ['平靜', '安靜'], say: '靜，安靜的靜', cloze: '安＿', img: 'calm.png', options: ['靜', '淨', '爭', '睛'], clue: '這個字的左邊是「青」，右邊是「爭」。', explain: '答案是「靜」；「淨」的左邊是三點水，「爭」的左邊沒有「青」，「睛」的左邊是目字旁。', parts: ['青', '爭'], story: '不再爭吵，安安穩穩，就是「靜」。', sentence: '圖書館裡很安靜。', build: { layout: 'lr', show: ['青', '？'], answer: '爭', options: ['爭', '青', '見', '貝'], clue: '想一想：右邊放念「ㄓㄥ」的部件。' } },
      { id: 'h-傳', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['專', 's', '']] }, char: '傳', zhuyin: 'ㄔㄨㄢˊ', radical: '人', strokes: 13, words: ['傳來', '傳球'], say: '傳，傳球的傳', cloze: '＿球', img: 'come-sound.png', options: ['傳', '轉', '專', '博'], clue: '這個字的左邊是人字旁，右邊是「專」。', explain: '答案是「傳」；「轉」的左邊是車字旁，「專」的左邊沒有人字旁，「博」的左邊是「十」。', parts: ['亻', '專'], story: '一個人交給另一個人，就是「傳」。', sentence: '我把球丟給同學，再請他傳回來。', build: { layout: 'lr', show: ['？', '專'], answer: '亻', options: ['亻', '彳', '扌', '氵'], clue: '想一想：一個人交給另一個人，左邊放這個部首。' } },
      { id: 'h-雞', combo: { layout: 'lr', parts: [['奚', 's', ''], ['隹', 'm', '鳥']] }, char: '雞', zhuyin: 'ㄐㄧ', radical: '隹', strokes: 18, words: ['雞', '小雞'], say: '雞，小雞的雞', cloze: '小＿', img: 'chicken.png', options: ['雞', '溪', '難', '雖'], clue: '這個字的左邊是「奚」，右邊是「隹」。', explain: '答案是「雞」；「溪」的左邊是三點水，「難」的左邊不一樣，「雖」的左邊有「口」和「虫」。', parts: ['奚', '隹'], story: '右邊的「隹」是短尾巴的鳥，左邊的「奚」念起來像，就是「雞」。', sentence: '院子裡的雞在找蟲吃。', build: { layout: 'lr', show: ['奚', '？'], answer: '隹', options: ['隹', '鳥', '佳', '住'], clue: '想一想：跟鳥類有關，右邊放短尾巴鳥的部首。' } },
      { id: 'h-吵', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['少', 's', '']] }, char: '吵', zhuyin: 'ㄔㄠˇ', radical: '口', strokes: 7, words: ['吵雜', '吵架'], say: '吵，吵架的吵', cloze: '＿架', img: 'noisy.png', options: ['吵', '沙', '炒', '抄'], clue: '這個字的左邊是口字旁，右邊是「少」。', explain: '答案是「吵」；「沙」的左邊是三點水，「炒」的左邊是火字旁，「抄」的左邊是手的樣子。', parts: ['口', '少'], story: '嘴巴發出好多聲音，就是「吵」。', sentence: '弟弟和妹妹又在吵架了。', build: { layout: 'lr', show: ['？', '少'], answer: '口', options: ['口', '氵', '扌', '木'], clue: '想一想：嘴巴發出很多聲音，左邊放這個部首。' } },
      { id: 'h-雜', combo: { type: '形聲字', pict: '左邊像衣服和木頭放在一起，右邊是「隹」。很多東西混在一起，就是這個字。' }, char: '雜', zhuyin: 'ㄗㄚˊ', radical: '隹', strokes: 18, words: ['吵雜', '複雜'], say: '雜，複雜的雜', cloze: '複＿', img: 'noisy.png', options: ['雜', '維', '難', '雞'], clue: '這個字的左下是「木」，右邊是「隹」。', explain: '答案是「雜」；「維」的左邊是糸字旁，「難」的左邊不一樣，「雞」的左邊是「奚」。', parts: ['衣', '木', '隹'], story: '很多東西混在一起，又多又亂，就是「雜」。', sentence: '抽屜裡的東西好雜亂。' },
      { id: 'h-根', combo: { layout: 'lr', parts: [['木', 'm', '樹木'], ['艮', 's', '']] }, char: '根', zhuyin: 'ㄍㄣ', radical: '木', strokes: 10, words: ['根', '樹根'], say: '根，樹根的根', cloze: '樹＿', img: 'strand.png', options: ['根', '跟', '很', '銀'], clue: '這個字的左邊是木字旁，右邊是「艮」。', explain: '答案是「根」；「跟」的左邊是足字旁，「很」的左邊是雙人旁，「銀」的左邊是金字旁。', parts: ['木', '艮'], story: '樹長在土裡、吸水的部分，就是「根」。', sentence: '大樹的根抓住泥土。', build: { layout: 'lr', show: ['？', '艮'], answer: '木', options: ['木', '扌', '禾', '火'], clue: '想一想：樹長在土裡的部分，左邊放這個部首。' } },
      { id: 'h-羽', combo: { type: '象形字', pict: '像鳥的兩片羽毛並排在一起。' }, char: '羽', zhuyin: 'ㄩˇ', radical: '羽', strokes: 6, words: ['羽毛', '羽毛球'], say: '羽，羽毛球的羽', cloze: '＿毛球', img: 'feather.png', options: ['羽', '習', '翅', '扇'], clue: '這個字像兩片並排的翅膀，裡面各有兩點。', explain: '答案是「羽」；「習」的下面是「白」，「翅」的左邊是「支」，「扇」的上面是「戶」。', parts: ['习', '习'], story: '像兩片並排的鳥毛，就是「羽」。', sentence: '孔雀的羽毛好漂亮。' },
      { id: 'h-啄', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['豖', 's', '']] }, char: '啄', zhuyin: 'ㄓㄨㄛˊ', radical: '口', strokes: 11, words: ['啄', '啄木鳥'], say: '啄，啄木鳥的啄', cloze: '＿木鳥', img: 'peck.png', options: ['啄', '琢', '豖', '逐'], clue: '這個字的左邊是口字旁，右邊是「豖」。', explain: '答案是「啄」；「琢」的左邊是玉字旁，「豖」的左邊沒有口字旁，「逐」的外面是辵字旁。', parts: ['口', '豖'], story: '鳥用尖尖的嘴巴敲東西，就是「啄」。', sentence: '小雞低頭啄米。', build: { layout: 'lr', show: ['？', '豖'], answer: '口', options: ['口', '扌', '木', '足'], clue: '想一想：鳥用尖嘴敲東西，左邊放這個部首。' } },
      { id: 'h-助', combo: { layout: 'lr', parts: [['且', 's', ''], ['力', 'm', '力氣']] }, char: '助', zhuyin: 'ㄓㄨˋ', radical: '力', strokes: 7, words: ['求助', '幫助'], say: '助，幫助的助', cloze: '幫＿', img: 'ask-help.png', options: ['助', '姐', '組', '祖'], clue: '這個字的左邊是「且」，右邊是「力」。', explain: '答案是「助」；「姐」的左邊是女字旁，「組」的左邊是糸字旁，「祖」的左邊是示字旁。', parts: ['且', '力'], story: '出一份力氣幫忙別人，就是「助」。', sentence: '同學跌倒了，我趕快去幫助他。', build: { layout: 'lr', show: ['且', '？'], answer: '力', options: ['力', '刀', '又', '寸'], clue: '想一想：出一份勁幫忙，右邊放這個部首。' } },
      { id: 'h-男', combo: { type: '會意字', pict: '上面是「田」，下面是「力」。在田裡出力工作的人，就是這個字。' }, char: '男', zhuyin: 'ㄋㄢˊ', radical: '田', strokes: 7, words: ['男孩', '男生'], say: '男，男生的男', cloze: '＿生', img: 'boy.png', options: ['男', '界', '思', '勇'], clue: '這個字的上面是「田」，下面是「力」。', explain: '答案是「男」；「界」的下面是「介」，「思」的下面是「心」，「勇」的上面是「甬」。', parts: ['田', '力'], story: '在田裡出力種田的人，就是「男」。', sentence: '我們班有十個男生。' },
      { id: 'h-晨', combo: { layout: 'tb', parts: [['日', 'm', '太陽'], ['辰', 's', '']] }, char: '晨', zhuyin: 'ㄔㄣˊ', radical: '日', strokes: 11, words: ['早晨', '清晨'], say: '晨，清晨的晨', cloze: '清＿', img: 'morning.png', options: ['晨', '辰', '農', '唇'], clue: '這個字的上面是「日」，下面是「辰」。', explain: '答案是「晨」；「辰」的上面沒有「日」，「農」的上面是「曲」，「唇」的下面是「口」。', parts: ['日', '辰'], story: '太陽剛出來的時候，就是早「晨」。', sentence: '清晨的空氣好新鮮。', build: { layout: 'tb', show: ['？', '辰'], answer: '日', options: ['日', '目', '田', '白'], clue: '想一想：太陽剛出來的時候，上面放這個部首。' } },
      { id: 'h-女', combo: { type: '象形字', pict: '像一個人跪坐著，雙手交叉放在胸前。' }, char: '女', zhuyin: 'ㄋㄩˇ', radical: '女', strokes: 3, words: ['女主人', '女兒'], say: '女，女兒的女', cloze: '＿兒', img: 'hostess.png', options: ['女', '文', '又', '久'], clue: '這個字只有三畫，像一個人交叉雙手坐著。', explain: '答案是「女」；「文」的上面有一點，「又」只有兩畫，「久」的樣子不一樣。', parts: ['𡿨', '丿', '一'], story: '像一個人雙手交叉、安靜坐著，就是「女」。', sentence: '阿姨有一個女兒。' },
      { id: 'h-窩', combo: { layout: 'tb', parts: [['穴', 'm', '洞穴'], ['咼', 's', '']] }, char: '窩', zhuyin: 'ㄨㄛ', radical: '穴', strokes: 14, words: ['雞窩', '鳥窩'], say: '窩，鳥窩的窩', cloze: '鳥＿', img: 'nest.png', options: ['窩', '鍋', '過', '渦'], clue: '這個字的上面是穴字頭，下面是「咼」。', explain: '答案是「窩」；「鍋」的左邊是金字旁，「過」的外面是辵字旁，「渦」的左邊是三點水。', parts: ['穴', '咼'], story: '上面是洞穴，動物住的小地方，就是「窩」。', sentence: '樹上有一個鳥窩。', build: { layout: 'tb', show: ['？', '咼'], answer: '穴', options: ['穴', '宀', '艹', '雨'], clue: '想一想：動物住的小洞，上面放這個部首。' } },
      { id: 'h-母', combo: { type: '象形字', pict: '像一個女人，胸前有兩點，表示餵寶寶喝奶的媽媽。' }, char: '母', zhuyin: 'ㄇㄨˇ', radical: '毋', strokes: 5, words: ['母雞', '母親'], say: '母，母親的母', cloze: '＿親', img: 'hen.png', options: ['母', '毋', '每', '海'], clue: '這個字像「女」，中間多了兩點。', explain: '答案是「母」；「毋」的中間是一撇，「每」的上面多了一撇一橫，「海」的左邊是三點水。', parts: ['女', '丶', '丶'], story: '像媽媽餵寶寶喝奶，就是「母」。', sentence: '母親節快到了。' },
      { id: 'h-求', combo: { type: '象形字', pict: '像一件毛皮衣服，後來表示想要、拜託別人。' }, char: '求', zhuyin: 'ㄑㄧㄡˊ', radical: '水', strokes: 7, words: ['求助', '請求'], say: '求，請求的求', cloze: '請＿', img: 'ask-help.png', options: ['求', '球', '救', '水'], clue: '這個字中間像「水」，上面多一橫，右上多一點。', explain: '答案是「求」；「球」的左邊是玉字旁，「救」的右邊是反文旁，「水」的上面沒有一橫。', parts: ['一', '水', '丶'], story: '想要什麼，開口拜託別人，就是「求」。', sentence: '我求媽媽讓我養一隻小狗。' },
      { id: 'h-凡', combo: { type: '象形字', pict: '像一個框，裡面有一點，表示一般、所有。' }, char: '凡', zhuyin: 'ㄈㄢˊ', radical: '几', strokes: 3, words: ['凡事', '平凡'], say: '凡，平凡的凡', cloze: '平＿', img: 'everything.png', options: ['凡', '几', '丸', '風'], clue: '這個字像「几」，裡面多一點。', explain: '答案是「凡」；「几」的裡面沒有點，「丸」的點在外面，「風」的裡面是「虫」。', parts: ['几', '丶'], story: '一般的、所有的，就是「凡」。', sentence: '他是一個平凡的人。' }
    ],
    vocab: [
      { id: 'v-孵蛋', cloze: true, clozeOptions: ['孵蛋', '唱歌', '游泳', '看書'], word: '孵蛋', meaning: '鳥類趴在卵上，用體溫讓小寶寶長出來。', example: '母雞趴在窩裡＿＿。', img: 'hatch.png', options: ['孵蛋', '男孩', '女主人', '求助'] },
      { id: 'v-男孩', cloze: true, clozeOptions: ['男孩', '汽車', '桌子', '雲朵'], word: '男孩', meaning: '年紀小的小哥哥、小弟弟。', example: '那個＿＿跑得好快。', img: 'boy.png', options: ['男孩', '平靜', '雞窩', '離開'] },
      { id: 'v-平靜', cloze: true, clozeOptions: ['平靜', '吵鬧', '生氣', '熱鬧'], word: '平靜', meaning: '安安穩穩、沒有吵鬧。', example: '風停了，湖面很＿＿。', img: 'calm.png', options: ['平靜', '早晨', '根', '凡事'] },
      { id: 'v-早晨', cloze: true, clozeOptions: ['早晨', '半夜', '黃昏', '午後'], word: '早晨', meaning: '太陽剛出來的時候。', example: '＿＿起床後，我先刷牙。', img: 'morning.png', options: ['早晨', '傳來', '羽毛', '孵蛋'] },
      { id: 'v-傳來', cloze: true, clozeOptions: ['傳來', '丟掉', '吃掉', '藏起'], word: '傳來', meaning: '聲音或消息從別的地方送到這裡。', example: '隔壁＿＿好聽的歌聲。', img: 'come-sound.png', options: ['傳來', '雞', '啄', '男孩'] },
      { id: 'v-雞', cloze: true, clozeOptions: ['雞', '車', '書', '杯'], word: '雞', meaning: '頭上有紅冠、會咕咕叫、會下蛋的家禽。', example: '農場裡有一隻＿在找蟲吃。', img: 'chicken.png', options: ['雞', '吵雜', '母雞', '平靜'] },
      { id: 'v-吵雜', cloze: true, clozeOptions: ['吵雜', '安靜', '乾淨', '平靜'], word: '吵雜', meaning: '聲音很多、很亂。', example: '菜市場裡人很多，好＿＿。', img: 'noisy.png', options: ['吵雜', '女主人', '求助', '早晨'] },
      { id: 'v-女主人', cloze: true, clozeOptions: ['女主人', '小狗狗', '電視機', '洗衣機'], word: '女主人', meaning: '一家之中管家的媽媽或太太。', example: '這家的＿＿＿請我們吃點心。', img: 'hostess.png', options: ['女主人', '雞窩', '離開', '傳來'] },
      { id: 'v-雞窩', cloze: true, clozeOptions: ['雞窩', '書包', '冰箱', '教室'], word: '雞窩', meaning: '家禽睡覺、生蛋的地方，常鋪著稻草。', example: '母雞在＿＿裡下了一顆蛋。', img: 'nest.png', options: ['雞窩', '根', '凡事', '雞'] },
      { id: 'v-根', cloze: true, clozeOptions: ['根', '張', '頭', '本'], word: '根', meaning: '計算細長東西的單位。', example: '桌上有一＿長長的竹筷。', img: 'strand.png', options: ['根', '羽毛', '孵蛋', '吵雜'] },
      { id: 'v-羽毛', cloze: true, clozeOptions: ['羽毛', '牙齒', '鞋子', '輪子'], word: '羽毛', meaning: '鳥身上輕輕軟軟、讓牠能飛的東西。', example: '小鳥的＿＿五顏六色。', img: 'feather.png', options: ['羽毛', '啄', '男孩', '女主人'] },
      { id: 'v-啄', cloze: true, clozeOptions: ['啄', '踢', '跳', '坐'], word: '啄', meaning: '鳥用嘴巴尖尖的部分敲或吃東西。', example: '小鳥用嘴巴＿樹上的果子。', img: 'peck.png', options: ['啄', '母雞', '平靜', '雞窩'] },
      { id: 'v-母雞', cloze: true, clozeOptions: ['母雞', '老虎', '汽車', '鯨魚'], word: '母雞', meaning: '會生蛋、女生的那一種家禽。', example: '＿＿帶著小雞找東西吃。', img: 'hen.png', options: ['母雞', '求助', '早晨', '根'] },
      { id: 'v-求助', cloze: true, clozeOptions: ['求助', '吵架', '唱歌', '跑走'], word: '求助', meaning: '請別人幫忙。', example: '迷路時，可以向警察＿＿。', img: 'ask-help.png', options: ['求助', '離開', '傳來', '羽毛'] },
      { id: 'v-離開', cloze: true, clozeOptions: ['離開', '打掃', '擦乾', '關上'], word: '離開', meaning: '從某個地方走掉。', example: '下課了，大家＿＿座位去玩。', img: 'leave.png', options: ['離開', '凡事', '雞', '啄'] },
      { id: 'v-凡事', cloze: true, clozeOptions: ['凡事', '從來', '已經', '一點'], word: '凡事', meaning: '不論什麼大小情況。', example: '他＿＿都很小心。', img: 'everything.png', options: ['凡事', '孵蛋', '吵雜', '母雞'] }
    ],
    charwords: [
      { id: 'cw-孩', char: '孩', img: 'cw-child.png', charMeaning: '小孩。', word: '孩子', meaning: '年紀小的兒女。', example: '這個＿＿很有禮貌。', options: ['孩子', '安靜', '複雜', '男生'] },
      { id: 'cw-靜', char: '靜', img: 'cw-quiet-class.png', charMeaning: '不動、沒有聲音。', word: '安靜', meaning: '沒有聲音、不吵。', example: '考試時教室很＿＿。', options: ['安靜', '傳球', '樹根', '清晨'] },
      { id: 'cw-傳', char: '傳', img: 'cw-pass-ball.png', charMeaning: '從這個交給那個。', word: '傳球', meaning: '把手上的皮製圓東西丟給隊友。', example: '他快速的＿＿給我。', options: ['傳球', '小雞', '羽毛球', '女兒'] },
      { id: 'cw-雞', char: '雞', img: 'cw-chick.png', charMeaning: '一種會下蛋的家禽。', word: '小雞', meaning: '剛孵出來、毛黃黃的家禽寶寶。', example: '＿＿跟著母雞走。', options: ['小雞', '吵架', '啄木鳥', '鳥窩'] },
      { id: 'cw-吵', char: '吵', img: 'cw-quarrel.png', charMeaning: '聲音大、亂。', word: '吵架', meaning: '大聲爭執，彼此不讓。', example: '兄弟倆為了玩具＿＿。', options: ['吵架', '複雜', '幫助', '母親'] },
      { id: 'cw-雜', char: '雜', img: 'cw-maze.png', charMeaning: '多又亂。', word: '複雜', meaning: '很多東西交錯，不簡單。', example: '這個迷宮好＿＿。', options: ['複雜', '樹根', '男生', '請求'] },
      { id: 'cw-根', char: '根', img: 'cw-roots.png', charMeaning: '植物長在土裡的部分；細長東西的單位。', word: '樹根', meaning: '大木長在土下面、吸水的部分。', example: '＿＿抓住泥土，大樹才不會倒。', options: ['樹根', '羽毛球', '清晨', '平凡'] },
      { id: 'cw-羽', char: '羽', img: 'cw-badminton.png', charMeaning: '鳥的毛。', word: '羽毛球', meaning: '用拍子把一個輕輕的小東西打過網子的運動。', example: '姐姐喜歡打＿＿＿。', options: ['羽毛球', '啄木鳥', '女兒', '孩子'] },
      { id: 'cw-啄', char: '啄', img: 'cw-woodpecker.png', charMeaning: '鳥用嘴敲。', word: '啄木鳥', meaning: '用尖嘴在樹幹上敲洞，找蟲吃的動物。', example: '＿＿＿在樹上咚咚咚的敲。', options: ['啄木鳥', '幫助', '鳥窩', '安靜'] },
      { id: 'cw-助', char: '助', img: 'cw-help.png', charMeaning: '出力幫忙。', word: '幫助', meaning: '出力協力，讓人更容易做好事情。', example: '謝謝你的＿＿。', options: ['幫助', '男生', '母親', '傳球'] },
      { id: 'cw-男', char: '男', img: 'cw-boys.png', charMeaning: '男性。', word: '男生', meaning: '跟爸爸、哥哥一樣性別的人。', example: '班上的＿＿去踢球。', options: ['男生', '清晨', '請求', '小雞'] },
      { id: 'cw-晨', char: '晨', img: 'cw-dawn.png', charMeaning: '早上。', word: '清晨', meaning: '天剛亮的時候。', example: '＿＿時，公雞喔喔叫。', options: ['清晨', '女兒', '平凡', '吵架'] },
      { id: 'cw-女', char: '女', img: 'cw-daughter.png', charMeaning: '女性。', word: '女兒', meaning: '父母的孩子之中，跟媽媽同性別的。', example: '阿姨的＿＿今年三歲。', options: ['女兒', '鳥窩', '孩子', '複雜'] },
      { id: 'cw-窩', char: '窩', img: 'cw-bird-nest.png', charMeaning: '動物住的地方。', word: '鳥窩', meaning: '小樹枝搭成、讓飛禽住的家。', example: '樹上有一個＿＿。', options: ['鳥窩', '母親', '安靜', '樹根'] },
      { id: 'cw-母', char: '母', img: 'cw-mother.png', charMeaning: '媽媽；雌的。', word: '母親', meaning: '媽媽。', example: '我的＿＿很溫柔。', options: ['母親', '請求', '傳球', '羽毛球'] },
      { id: 'cw-求', char: '求', img: 'cw-request.png', charMeaning: '想要、拜託。', word: '請求', meaning: '拜託別人。', example: '我＿＿老師讓我再試一次。', options: ['請求', '平凡', '小雞', '啄木鳥'] },
      { id: 'cw-凡', char: '凡', img: 'cw-ordinary.png', charMeaning: '一般、所有。', word: '平凡', meaning: '普通、不特別。', example: '他的生活很＿＿。', options: ['平凡', '孩子', '吵架', '幫助'] }
    ],
    idioms: [
      { id: 'i-雞飛狗跳', situationImg: 'id-chaos-yard.png',
        anim: { bg: 'farm', a: { a: ['🐔', 30, 60, 12], b: ['🐕', 65, 64, 12], c: ['💥', 50, 35, 10] },
          s: [['院子裡本來很安靜。', [['in', 'a']]],
            ['小狗突然衝進來追雞。', [['in', 'b'], ['mv', 'b']]],
            ['雞拍著翅膀亂飛，狗汪汪的跳，好亂哪！', [['jump', 'a'], ['jump', 'b'], ['pop', 'c']]]] },
        idiom: '雞飛狗跳', char: '雞', meaning: '形容非常混亂、不安寧的樣子。', example: '一隻老鼠跑進廚房，大家嚇得雞飛狗跳。', situation: '小狗衝進院子追雞，雞到處亂飛，好亂。',
        fill: { options: ['停電了，全家人找不到手電筒，弄得＿＿＿＿。', '午睡時間，教室裡＿＿＿＿，大家都睡得好香。'], clue: '提示：哪一句是又亂又吵的樣子？', explain: '第一句用得對：停電找東西，亂成一團。第二句大家睡得好香，句子說不通。' } },
      { id: 'i-夜深人靜', situationImg: 'id-quiet-night.png',
        anim: {
          fix: { a: { z: ['💤', 40, 38, 10] }, s: { 3: [['in', 'z'], ['shine', 'a']] } },
          bg: 'night', a: { a: ['🌙', 70, 25, 12], b: ['🏠', 40, 62, 13], c: ['💤', 45, 40, 10] },
          s: [['天黑了好久好久。', [['pop', 'a']]],
            ['家家戶戶都關了燈。', [['in', 'b']]],
            ['大家都睡著了，四周一點聲音也沒有。', [['pop', 'c'], ['bob', 'c']]]] },
        idiom: '夜深人靜', char: '靜', meaning: '夜很深，大家都睡了，四周非常安靜。', example: '夜深人靜的時候，只聽得到時鐘滴答滴答響。', situation: '天很晚了，大家都睡著，一點聲音也沒有。',
        fill: { options: ['＿＿＿＿時，我聽到窗外有小貓在叫。', '中午的菜市場＿＿＿＿，到處都是叫賣聲。'], clue: '提示：哪一句是夜很深、很安靜？', explain: '第一句用得對：深夜安靜，才聽得到貓叫。中午的市場很吵，句子說不通。' } },
      { id: 'i-有求必應', situationImg: 'id-kind-grandpa.png',
        anim: {
          fix: { s: { 1: [['in', 'a'], ['in', 'b'], ['bob', 'b']], 2: [['bob', 'a'], ['pop', 'c']] } },
          bg: 'home', a: { a: ['👴', 35, 60, 13], b: ['🧒', 65, 64, 12], c: ['🎈', 65, 35, 10] },
          s: [['孫子說：「爺爺，我想要氣球。」', [['in', 'b'], ['bob', 'b']]],
            ['爺爺馬上買了一個給他。', [['in', 'a'], ['pop', 'c']]],
            ['孫子想要什麼，爺爺都答應。', [['bob', 'a']]]] },
        idiom: '有求必應', char: '求', meaning: '別人有請求，一定答應幫忙。', example: '班長對同學有求必應，大家都很喜歡他。', situation: '孫子想要什麼，爺爺都會答應。',
        fill: { options: ['鄰居阿姨＿＿＿＿，誰需要幫忙，她都會來。', '他從來不幫別人，真是＿＿＿＿。'], clue: '提示：哪一句的人別人一拜託就答應？', explain: '第一句用得對：阿姨總是來幫忙。第二句說他從來不幫忙，句子說不通。' } },
      { id: 'i-助人為樂', situationImg: 'id-help-grandma.png',
        anim: { bg: 'park', a: { a: ['👦', 35, 62, 13], b: ['👵', 65, 62, 13], c: ['💕', 50, 35, 10] },
          s: [['老奶奶提著很重的菜。', [['in', 'b'], ['shake', 'b']]],
            ['小男孩跑過去幫她提。', [['in', 'a'], ['mv', 'a']]],
            ['幫了忙，小男孩覺得好快樂。', [['pop', 'c'], ['jump', 'a']]]] },
        idiom: '助人為樂', char: '助', meaning: '把幫忙別人當成快樂的事。', example: '姐姐助人為樂，常常去當志工。', situation: '小男孩幫老奶奶提菜，自己也覺得很開心。',
        fill: { options: ['他＿＿＿＿，看到同學有困難就馬上幫忙。', '他看到別人跌倒還大笑，真是＿＿＿＿。'], clue: '提示：哪一句的人喜歡幫助別人？', explain: '第一句用得對：主動幫同學。看到別人跌倒還笑，句子說不通。' } },
      { id: 'i-男女老少', situationImg: 'id-festival.png',
        anim: {
          fix: { a: { gm: ['👵', 11, 62, 13], dad: ['👨', 66, 62, 14], bal: ['🎈', 88, 24, 11] }, at: { c: [84, 68] }, s: { 1: [['bob', 'bal']], 2: [['in', 'a'], ['in', 'gm'], ['in', 'b'], ['in', 'dad']] } },
          bg: 'park', a: { a: ['👴', 25, 62, 12], b: ['👩', 50, 62, 12], c: ['👶', 75, 66, 11] },
          s: [['公園裡在辦熱鬧的活動。', [['in', 'b']]],
            ['爺爺奶奶來了，爸爸媽媽也來了。', [['in', 'a']]],
            ['連小寶寶都來了，每一個人都好開心。', [['in', 'c'], ['jump', 'c']]]] },
        idiom: '男女老少', char: '男', meaning: '男的、女的、老的、小的，指所有的人。', example: '園遊會那天，男女老少都來參加。', situation: '活動吸引了爺爺奶奶、爸爸媽媽和小寶寶。',
        fill: { options: ['過年時，全村＿＿＿＿都一起放鞭炮。', '教室裡只剩下我一個人，真是＿＿＿＿。'], clue: '提示：哪一句是說各種年紀的人都在？', explain: '第一句用得對：全村大大小小都在。只剩一個人，句子說不通。' } },
      { id: 'i-追根究柢', situationImg: 'id-curious-kid.png',
        anim: {
          fix: { a: { ice: ['🧊', 50, 32, 9], t: ['👩‍🏫', 14, 60, 14] }, s: { 1: [['in', 'ice'], ['wig', 'a']], 2: [['in', 't'], ['bob', 't'], ['in', 'b'], ['out', 'ice']] } },
          bg: 'desk', a: { a: ['🧒', 35, 60, 13], b: ['📚', 65, 64, 11], c: ['❓', 35, 30, 10] },
          s: [['弟弟想知道冰為什麼會融化。', [['in', 'a'], ['pop', 'c']]],
            ['他問老師，又去圖書館找書。', [['in', 'b'], ['mv', 'a']]],
            ['一直找到答案，他才停下來。', [['jump', 'a'], ['out', 'c']]]] },
        idiom: '追根究柢', char: '根', meaning: '對事情一直問、一直找，非要弄清楚原因。', example: '他做事喜歡追根究柢，一定要找到答案。', situation: '弟弟一直問、一直查，直到知道冰為什麼會融化。',
        fill: { options: ['妹妹對每件事都想＿＿＿＿，常常問「為什麼」。', '他什麼都不想知道，做事很＿＿＿＿。'], clue: '提示：哪一句的人非要弄清楚原因？', explain: '第一句用得對：妹妹一直問為什麼。第二句的人什麼都不想知道，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-孩', char: '孩', wrong: '該', sentence: '這群孩子很可愛。', options: ['孩', '該', '核'], clue: '這裡是說小朋友，想一想，哪一個字的左邊是子字旁？', explain: '要改成「孩」。小朋友是「孩子」；「該」是應該的該。' },
      { id: 'fx-靜', char: '靜', wrong: '淨', sentence: '在圖書館裡要保持安靜。', options: ['靜', '淨', '睛'], clue: '這裡是說沒有聲音，想一想，哪一個字的左邊是「青」？', explain: '要改成「靜」。沒有聲音是「安靜」；「淨」是乾淨的淨。' },
      { id: 'fx-傳', char: '傳', wrong: '轉', sentence: '遠方傳來鐘聲。', options: ['傳', '轉', '專'], clue: '這裡是說聲音從遠處過來，想一想，哪一個字的左邊是人字旁？', explain: '要改成「傳」。聲音從遠處過來是「傳來」；「轉」是轉彎的轉。' },
      { id: 'fx-雞', char: '雞', wrong: '溪', sentence: '小雞跟在後面走。', options: ['雞', '溪', '雖'], clue: '這裡是說家禽的寶寶，想一想，哪一個字的右邊是「隹」？', explain: '要改成「雞」。家禽的寶寶是「小雞」；「溪」是小溪的溪。' },
      { id: 'fx-吵', char: '吵', wrong: '炒', sentence: '你們不要再吵了。', options: ['吵', '炒', '沙'], clue: '這裡是說大聲爭執，想一想，哪一個字的左邊是口字旁？', explain: '要改成「吵」。大聲爭執是「吵」；「炒」是炒菜的炒。' },
      { id: 'fx-雜', char: '雜', wrong: '維', sentence: '這道題目很複雜。', options: ['雜', '維', '難'], clue: '這裡是說不簡單，想一想，哪一個字的左下是「木」？', explain: '要改成「雜」。不簡單是「複雜」；「維」是維持的維。' },
      { id: 'fx-根', char: '根', wrong: '跟', sentence: '樹根長得又粗又長。', options: ['根', '跟', '很'], clue: '這裡是說樹在土裡的部分，想一想，哪一個字的左邊是木字旁？', explain: '要改成「根」。樹在土裡的部分是「樹根」；「跟」是跟著的跟。' },
      { id: 'fx-羽', char: '羽', wrong: '習', sentence: '我撿到一片白色的羽毛。', options: ['羽', '習', '扇'], clue: '這裡是說鳥身上的毛，想一想，哪一個字的下面沒有「白」？', explain: '要改成「羽」。鳥身上的毛是「羽毛」；「習」是練習的習。' },
      { id: 'fx-啄', char: '啄', wrong: '琢', sentence: '啄木鳥在樹上敲洞。', options: ['啄', '琢', '逐'], clue: '這裡是說用嘴敲樹的鳥，想一想，哪一個字的左邊是口字旁？', explain: '要改成「啄」。用嘴敲樹的鳥是「啄木鳥」；「琢」是雕琢的琢。' },
      { id: 'fx-助', char: '助', wrong: '組', sentence: '謝謝你的幫助。', options: ['助', '組', '祖'], clue: '這裡是說出力幫忙，想一想，哪一個字的右邊是「力」？', explain: '要改成「助」。出力幫忙是「幫助」；「組」是組長的組。' },
      { id: 'fx-男', char: '男', wrong: '勇', sentence: '那位男老師很高。', options: ['男', '勇', '界'], clue: '這裡是說爸爸、哥哥那一類的人，想一想，哪一個字的上面是「田」？', explain: '要改成「男」。男性是「男」；「勇」是勇敢的勇。' },
      { id: 'fx-晨', char: '晨', wrong: '辰', sentence: '清晨的公園有很多人運動。', options: ['晨', '辰', '農'], clue: '這裡是說天剛亮的時候，想一想，哪一個字的上面有「日」？', explain: '要改成「晨」。天剛亮的時候是「清晨」；「辰」是生辰的辰。' },
      { id: 'fx-女', char: '女', wrong: '文', sentence: '她是一位女醫生。', options: ['女', '文', '又'], clue: '這裡是說媽媽、姐姐那一類的人，想一想，哪一個字像人交叉雙手坐著？', explain: '要改成「女」。女性是「女」；「文」是國文的文。' },
      { id: 'fx-窩', char: '窩', wrong: '鍋', sentence: '小鳥回到窩裡睡覺。', options: ['窩', '鍋', '過'], clue: '這裡是說鳥住的地方，想一想，哪一個字的上面是穴字頭？', explain: '要改成「窩」。鳥住的地方是「窩」；「鍋」是火鍋的鍋。' },
      { id: 'fx-母', char: '母', wrong: '每', sentence: '院子裡的母雞在孵蛋。', options: ['母', '每', '毋'], clue: '這裡是說會生蛋的家禽，想一想，哪一個字的上面沒有多一撇？', explain: '要改成「母」。會生蛋的雞是「母雞」；「每」是每天的每。' },
      { id: 'fx-求', char: '求', wrong: '球', sentence: '他迷路了，向路人求救。', options: ['求', '球', '水'], clue: '這裡是說拜託別人，想一想，哪一個字的左邊沒有玉字旁？', explain: '要改成「求」。拜託別人救他是「求救」；「球」是皮球的球。' },
      { id: 'fx-凡', char: '凡', wrong: '几', sentence: '他覺得自己很平凡。', options: ['凡', '几', '丸'], clue: '這裡是說普通、不特別，想一想，哪一個字的裡面有一點？', explain: '要改成「凡」。普通是「平凡」；「几」是茶几的几。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿架」是大聲爭執。', sentence: '兄弟倆在＿架。', frame: '＿架', options: ['吵', '炒'], answer: '吵', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「吵」；「炒」是炒菜的炒，左邊是火字旁。' },
      { id: 's2', meaning: '「＿菜」是用鍋子把青菜翻熟。', sentence: '媽媽在廚房＿菜。', frame: '＿菜', options: ['炒', '吵'], answer: '炒', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「炒」；「吵」是吵架的吵，左邊是口字旁。' },
      { id: 's3', meaning: '「樹＿」是大樹長在土裡的部分。', sentence: '大樹的樹＿很深。', frame: '樹＿', options: ['根', '跟'], answer: '根', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「根」；「跟」是跟著的跟，左邊是足字旁。' },
      { id: 's4', meaning: '「＿著」是走在後面一起走。', sentence: '小狗＿著我回家。', frame: '＿著', options: ['跟', '根'], answer: '跟', clue: '提示：這個字的左邊是足字旁。', explain: '答案是「跟」；「根」是樹根的根，左邊是木字旁。' },
      { id: 's5', meaning: '「安＿」是沒有聲音、不吵。', sentence: '上課時要安＿。', frame: '安＿', options: ['靜', '淨'], answer: '靜', clue: '提示：這個字的左邊是「青」。', explain: '答案是「靜」；「淨」是乾淨的淨，左邊是三點水。' },
      { id: 's6', meaning: '「乾＿」是一點也不髒。', sentence: '我把手洗得好乾＿。', frame: '乾＿', options: ['淨', '靜'], answer: '淨', clue: '提示：這個字的左邊是三點水。', explain: '答案是「淨」；「靜」是安靜的靜，左邊是「青」。' },
      { id: 's7', meaning: '「鳥＿」是鳥用樹枝做的家。', sentence: '樹上有一個鳥＿。', frame: '鳥＿', options: ['窩', '鍋'], answer: '窩', clue: '提示：這個字的上面是穴字頭。', explain: '答案是「窩」；「鍋」是火鍋的鍋，左邊是金字旁。' },
      { id: 's8', meaning: '「火＿」是一邊煮一邊吃的熱湯料理。', sentence: '冬天全家一起吃火＿。', frame: '火＿', options: ['鍋', '窩'], answer: '鍋', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「鍋」；「窩」是鳥窩的窩，上面是穴字頭。' },
      { id: 's9', meaning: '「請＿」是拜託別人。', sentence: '我請＿老師再說一次。', frame: '請＿', options: ['求', '球'], answer: '求', clue: '提示：這個字的左邊沒有玉字旁。', explain: '答案是「求」；「球」是皮球的球，左邊是玉字旁。' },
      { id: 's10', meaning: '「足＿」是用腳踢的運動。', sentence: '哥哥去踢足＿。', frame: '足＿', options: ['球', '求'], answer: '球', clue: '提示：這個字的左邊是玉字旁。', explain: '答案是「球」；「求」是請求的求，左邊沒有玉字旁。' },
      { id: 's11', meaning: '「早＿」是太陽剛出來的時候。', sentence: '早＿的陽光暖暖的。', frame: '早＿', options: ['晨', '農'], answer: '晨', clue: '提示：這個字的上面是「日」。', explain: '答案是「晨」；「農」是農夫的農，上面是「曲」。' },
      { id: 's12', meaning: '「＿夫」是在田裡種稻、種菜的人。', sentence: '＿夫在田裡工作。', frame: '＿夫', options: ['農', '晨'], answer: '農', clue: '提示：這個字的上面是「曲」。', explain: '答案是「農」；「晨」是早晨的晨，上面是「日」。' }
    ],
    listen: [
      { id: 'l1', text: '鳥類趴在卵上，用體溫讓小寶寶長出來。', answer: 0, options: [{ text: '孵蛋', img: 'hatch.png' }, { text: '啄', img: 'peck.png' }, { text: '求助', img: 'ask-help.png' }, { text: '離開', img: 'leave.png' }] },
      { id: 'l2', text: '太陽剛出來的時候。', answer: 0, options: [{ text: '早晨', img: 'morning.png' }, { text: '平靜', img: 'calm.png' }, { text: '凡事', img: 'everything.png' }, { text: '根', img: 'strand.png' }] },
      { id: 'l3', text: '聲音很多、很亂。', answer: 0, options: [{ text: '吵雜', img: 'noisy.png' }, { text: '平靜', img: 'calm.png' }, { text: '羽毛', img: 'feather.png' }, { text: '男孩', img: 'boy.png' }] },
      { id: 'l4', text: '請別人幫忙。', answer: 0, options: [{ text: '求助', img: 'ask-help.png' }, { text: '傳來', img: 'come-sound.png' }, { text: '孵蛋', img: 'hatch.png' }, { text: '雞窩', img: 'nest.png' }] },
      { id: 'l5', text: '鳥身上輕輕軟軟、讓牠能飛的東西。', answer: 0, options: [{ text: '羽毛', img: 'feather.png' }, { text: '雞窩', img: 'nest.png' }, { text: '母雞', img: 'hen.png' }, { text: '根', img: 'strand.png' }] },
      { id: 'l6', text: '安安穩穩、沒有吵鬧。', answer: 0, options: [{ text: '平靜', img: 'calm.png' }, { text: '吵雜', img: 'noisy.png' }, { text: '離開', img: 'leave.png' }, { text: '啄', img: 'peck.png' }] },
      { id: 'l7', text: '家禽睡覺、生蛋的地方。', answer: 0, options: [{ text: '雞窩', img: 'nest.png' }, { text: '早晨', img: 'morning.png' }, { text: '女主人', img: 'hostess.png' }, { text: '傳來', img: 'come-sound.png' }] },
      { id: 'l8', text: '從某個地方走掉。', answer: 0, options: [{ text: '離開', img: 'leave.png' }, { text: '孵蛋', img: 'hatch.png' }, { text: '求助', img: 'ask-help.png' }, { text: '凡事', img: 'everything.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '兩種樣子', noun: '後面' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：又Ａ又Ｂ（課文的「又好氣又好笑」） */
      intro: { example: '又好氣又好笑', img: 'ph-mom-mixed.png',
        parts: [{ text: '又好氣', role: '一種感覺' }, { text: '又好笑', role: '另一種感覺' }],
        explain: '用兩個「又」，把同時有的兩種樣子或感覺一起說出來。' },
      pick: [
        { id: 'ph1', img: 'ph-big-apple.png', before: '這顆蘋果', join: '', noun: '，看起來好好吃', ask: '這顆蘋果怎麼樣', look: '再看看圖片，蘋果大大的、紅紅的。', options: ['又大又紅', '又冷又餓', '又高又直', '又哭又鬧'], clue: '提示：大小和顏色。', explain: '答案是「又大又紅」，是「這顆蘋果又大又紅，看起來好好吃」。' },
        { id: 'ph2', img: 'ph-cold-puppy.png', before: '雨中的小狗', join: '', noun: '，躲在屋簷下', ask: '雨中的小狗怎麼了', look: '再看看圖片，小狗淋溼發抖，肚子扁扁的。', options: ['又冷又餓', '又大又紅', '又香又甜', '又高又直'], clue: '提示：身體發抖，肚子扁扁。', explain: '答案是「又冷又餓」，是「雨中的小狗又冷又餓，躲在屋簷下」。' },
        { id: 'ph3', img: 'ph-tall-bamboo.png', before: '這棵竹子長得', join: '', noun: '，像一根長竿子', ask: '竹子長得怎麼樣', look: '再看看圖片，竹子高高的，一點也不彎。', options: ['又高又直', '又冷又餓', '又香又甜', '又哭又鬧'], clue: '提示：高高的、不彎。', explain: '答案是「又高又直」，是「這棵竹子長得又高又直，像一根長竿子」。' },
        { id: 'ph4', img: 'ph-sweet-cake.png', before: '媽媽做的蛋糕', join: '', noun: '，大家都愛吃', ask: '蛋糕怎麼樣', look: '再看看圖片，蛋糕冒著香氣，上面有草莓和糖。', options: ['又香又甜', '又冷又餓', '又哭又鬧', '又高又直'], clue: '提示：聞起來和吃起來。', explain: '答案是「又香又甜」，是「媽媽做的蛋糕又香又甜，大家都愛吃」。' },
        { id: 'ph5', img: 'ph-crying-baby.png', before: '弟弟拿不到玩具，就', join: '', noun: '，吵得大家不能睡', ask: '弟弟怎麼了', look: '再看看圖片，弟弟一邊流眼淚一邊踢腳。', options: ['又哭又鬧', '又香又甜', '又大又紅', '又高又直'], clue: '提示：流眼淚又吵個不停。', explain: '答案是「又哭又鬧」，是「弟弟拿不到玩具，就又哭又鬧，吵得大家不能睡」。' },
        { id: 'ph6', img: 'ph-surprise-gift.png', before: '收到禮物，我', join: '', noun: '，跳了起來', ask: '收到禮物時我怎麼樣', look: '再看看圖片，小孩張大嘴巴，笑得好開心。', options: ['又驚又喜', '又冷又餓', '又香又甜', '又高又直'], clue: '提示：嚇一跳，又很開心。', explain: '答案是「又驚又喜」，是「收到禮物，我又驚又喜，跳了起來」。' }
      ],
      say: [],
      /* 第二個短語：一直＋動作（課文的「一直啄」） */
      phrase2: {
        intro: { example: '一直啄', img: 'pq-keep-peck.png',
          parts: [{ text: '一直', role: '不停的' }, { text: '啄', role: '動作' }],
          explain: '「一直」放在動作前面，表示這個動作不停的做下去。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-keep-peck.png', before: '母雞生氣的', join: '', noun: '小男孩的手', ask: '母雞怎麼對小男孩', look: '再看看圖片，母雞用嘴巴不停的敲。', options: ['一直啄', '一直哭', '一直跑', '一直笑'], clue: '提示：用嘴巴不停的敲。', explain: '答案是「一直啄」，完整的句子是「母雞生氣的一直啄小男孩的手」。' },
          { id: 'p2-pq2', img: 'pq-keep-cry.png', before: '小嬰兒餓了，', join: '', noun: '個不停', ask: '小嬰兒怎麼了', look: '再看看圖片，小嬰兒張大嘴巴流眼淚。', options: ['一直哭', '一直啄', '一直笑', '一直跑'], clue: '提示：流著眼淚。', explain: '答案是「一直哭」，完整的句子是「小嬰兒餓了，一直哭個不停」。' },
          { id: 'p2-pq3', img: 'pq-keep-run.png', before: '小狗在草地上', join: '', noun: '，好開心', ask: '小狗在草地上做什麼', look: '再看看圖片，小狗在草地上繞圈圈。', options: ['一直跑', '一直哭', '一直啄', '一直問'], clue: '提示：腳不停的動。', explain: '答案是「一直跑」，完整的句子是「小狗在草地上一直跑，好開心」。' },
          { id: 'p2-pq4', img: 'pq-keep-laugh.png', before: '聽到笑話，大家', join: '', noun: '，停不下來', ask: '大家聽到笑話怎麼了', look: '再看看圖片，大家張大嘴巴，抱著肚子。', options: ['一直笑', '一直哭', '一直啄', '一直跑'], clue: '提示：很好笑。', explain: '答案是「一直笑」，完整的句子是「聽到笑話，大家一直笑，停不下來」。' },
          { id: 'p2-pq5', img: 'pq-keep-ask.png', before: '弟弟很好奇，', join: '', noun: '為什麼', ask: '弟弟好奇時怎麼做', look: '再看看圖片，弟弟拉著媽媽，頭上有很多問號。', options: ['一直問', '一直跑', '一直啄', '一直哭'], clue: '提示：想知道答案。', explain: '答案是「一直問」，完整的句子是「弟弟很好奇，一直問為什麼」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-keep-peck.png', parts: ['一直', '啄'] },
          { id: 'pq2', img: 'pq-keep-cry.png', parts: ['一直', '哭'] },
          { id: 'pq3', img: 'pq-keep-run.png', parts: ['一直', '跑'] },
          { id: 'pq4', img: 'pq-keep-laugh.png', parts: ['一直', '笑'] },
          { id: 'pq5', img: 'pq-keep-ask.png', parts: ['一直', '問'] }
        ]
      },
      words: [
        { word: '平靜', meaning: '安安穩穩、沒有吵鬧。', img: 'calm.png' },
        { word: '求助', meaning: '請別人幫忙。', img: 'ask-help.png' }
      ],
      choose: [
        { id: 'pw1', word: '平靜', options: ['風停了，湖面變得很平靜。', '大家在操場大吼大叫，好平靜。'], clue: '提示：想一想，「平靜」是不是安安穩穩、不吵？', explain: '第一句用得對：湖面沒有波浪。大吼大叫一點也不平靜。' },
        { id: 'pw2', word: '求助', options: ['迷路時，我向警察求助。', '我自己會做，所以大聲求助。'], clue: '提示：想一想，「求助」是不是請別人幫忙？', explain: '第一句用得對：迷路需要幫忙。自己會做就不用求助。' }
      ],
      make: [
        { id: 'pm1', word: '平靜', clue: '提示：想想看，什麼時候心情或環境很安穩？', model: '睡前聽音樂，讓我的心情很平靜。' },
        { id: 'pm2', word: '求助', clue: '提示：想想看，遇到困難時你會向誰求助？', model: '作業不會寫時，我會向老師求助。' }
      ]
    },
    pattern: [
      { key: 'budan', id: 'bd', title: '不但……，還……', img: 'budan.png',
        meaning: '「不但」先說一件事，「還」再說更進一步的另一件事。',
        examples: ['哥哥不但會游泳，還會潛水。'],
        match: [
          { id: 'pt-bd-m1', img: 'pt-draw-piano.png', front: '妹妹不但會畫畫，', options: ['還會彈鋼琴。', '畫畫很好玩。', '不但很畫畫。'], clue: '提示：除了畫畫，她還會什麼？', explain: '答案是「還會彈鋼琴」：說出更進一步的另一件事。' },
          { id: 'pt-bd-m2', img: 'pt-bright-class.png', front: '這間教室不但乾淨，', options: ['還很明亮。', '教室有門。', '不但很教室。'], clue: '提示：除了乾淨，教室還怎麼樣？', explain: '答案是「還很明亮」：說出更進一步的另一件事。' },
          { id: 'pt-bd-m3', img: 'pt-smart-dog.png', front: '小狗不但會握手，', options: ['還會撿球。', '小狗有尾巴。', '不但很小狗。'], clue: '提示：除了握手，小狗還會什麼？', explain: '答案是「還會撿球」：說出更進一步的另一件事。' }
        ],
        conj: [
          { id: 'pt-bd-c1', full: '弟弟不但吃光了飯，還喝完了湯。', img: 'pt-clean-bowl.png', sentence: '弟弟＿＿吃光了飯，＿喝完了湯。', options: ['不但……，還……', '……竟然……', '先……再……'], clue: '提示：先說一件事，再說更多的事。數數看有幾個空格。', explain: '答案是「不但……，還……」：吃光飯，又喝完湯。' },
          { id: 'pt-bd-c2', full: '奶奶不但種花，還種了很多青菜。', img: 'pt-grandma-garden.png', sentence: '奶奶＿＿種花，＿種了很多青菜。', options: ['不但……，還……', '……竟然……', '先……再……'], clue: '提示：先說一件事，再說更多的事。數數看有幾個空格。', explain: '答案是「不但……，還……」：種花，又種青菜。' },
          { id: 'pt-bd-c3', full: '這本書不但好看，還很有趣。', img: 'pt-fun-book.png', sentence: '這本書＿＿好看，＿很有趣。', options: ['不但……，還……', '……竟然……', '先……再……'], clue: '提示：先說一件事，再說更多的事。數數看有幾個空格。', explain: '答案是「不但……，還……」：好看，又有趣。' }
        ],
        half: [
          { id: 'pt-bd-h1', front: '我的好朋友不但很聰明，', clue: '提示：他還有什麼優點？記得要說「還」。', model: '還很愛幫助別人。' },
          { id: 'pt-bd-h2', front: '運動不但讓身體健康，', clue: '提示：運動還有什麼好處？記得要說「還」。', model: '還讓心情變好。' }
        ],
        whole: [
          { id: 'pt-bd-w1', clue: '提示：用「不但」說一件事，再用「還」說更多的事。', model: '姐姐不但會做蛋糕，還會做餅乾。' }
        ] },
      { key: 'jingran', id: 'jr', title: '……竟然……', img: 'jingran.png',
        meaning: '事情的結果跟原本想的不一樣，讓人覺得很意外。',
        examples: ['那顆小小的種子，竟然長成了大樹。'],
        match: [
          { id: 'pt-jr-m1', img: 'pt-early-brother.png', front: '我以為弟弟還在睡覺，', options: ['沒想到他竟然已經起床了。', '沒想到他竟然還在床上睡覺。', '所以我就小聲的走過去了。'], clue: '提示：結果和你想的一樣嗎？', explain: '答案是「沒想到他竟然已經起床了」：說出意外的結果。' },
          { id: 'pt-jr-m2', img: 'pt-easy-answer.png', front: '這題看起來很難，', options: ['我竟然一下就答對了。', '我果然想了很久還是不會。', '所以我決定先跳過不寫。'], clue: '提示：結果和你想的一樣嗎？', explain: '答案是「我竟然一下就答對了」：說出意外的結果。' },
          { id: 'pt-jr-m3', img: 'pt-cloudy-dry.png', front: '天上烏雲好多，', options: ['竟然沒有下雨。', '烏雲是灰色的。', '竟然很烏雲。'], clue: '提示：結果和你想的一樣嗎？', explain: '答案是「竟然沒有下雨」：說出意外的結果。' }
        ],
        conj: [
          { id: 'pt-jr-c1', full: '小小的螞蟻竟然搬得動大餅乾。', img: 'pt-ant-cookie.png', sentence: '小小的螞蟻＿＿搬得動大餅乾。', options: ['……竟然……', '不但……，還……', '先……再……'], clue: '提示：說一件意外的事。數數看有幾個空格。', explain: '答案是「……竟然……」：螞蟻那麼小卻搬得動，很意外。' },
          { id: 'pt-jr-c2', full: '那隻小貓竟然會自己開門。', img: 'pt-cat-door.png', sentence: '那隻小貓＿＿會自己開門。', options: ['……竟然……', '不但……，還……', '先……再……'], clue: '提示：說一件意外的事。數數看有幾個空格。', explain: '答案是「……竟然……」：小貓會開門，很意外。' },
          { id: 'pt-jr-c3', full: '弟弟竟然自己把房間掃乾淨了。', img: 'pt-boy-sweep.png', sentence: '弟弟＿＿自己把房間掃乾淨了。', options: ['……竟然……', '不但……，還……', '先……再……'], clue: '提示：說一件意外的事。數數看有幾個空格。', explain: '答案是「……竟然……」：弟弟自己打掃，很意外。' }
        ],
        half: [
          { id: 'pt-jr-h1', front: '我以為今天會很冷，', clue: '提示：結果怎麼樣，讓你很意外？記得要說「竟然」。', model: '竟然出了大太陽。' },
          { id: 'pt-jr-h2', front: '妹妹平常很怕狗，', clue: '提示：今天她做了什麼讓人意外的事？記得要說「竟然」。', model: '今天竟然敢摸小狗了。' }
        ],
        whole: [
          { id: 'pt-jr-w1', clue: '提示：先說你原本怎麼想，再用「竟然」說出意外的結果。', model: '我以為考試很難，沒想到竟然考了一百分。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'sound', name: '狀聲詞', meaning: '把聽到的聲音寫出來，讓人好像聽到了聲音。', example: '課文用注音寫出母雞咕咕叫的聲音。',
          show: { sentence: '公雞喔喔喔的叫，天亮了。', mark: ['喔喔喔'] },
          yesno: [
            { id: 'rh-so-y1', sentence: '小雞嘰嘰嘰的找媽媽。', answer: true, mark: ['嘰嘰嘰'], clue: '提示：這句話有沒有把聽到的聲音寫出來？', explain: '是狀聲詞：「嘰嘰嘰」是小雞的叫聲。' },
            { id: 'rh-so-y2', sentence: '小雞在找媽媽。', answer: false, clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '不是狀聲詞：這句話沒有寫出聲音。' }
          ],
          pick: [
            { id: 'rh-so-p1', options: ['小羊咩咩咩的叫。', '小羊在叫。'], mark: ['咩咩咩'], clue: '提示：哪一句寫出了小羊的叫聲？', explain: '「咩咩咩」是狀聲詞。' },
            { id: 'rh-so-p2', options: ['敲門聲叩叩叩的響。', '有人在敲門。'], mark: ['叩叩叩'], clue: '提示：哪一句寫出了敲門的聲音？', explain: '「叩叩叩」是狀聲詞。' },
            { id: 'rh-so-p3', options: ['小豬呼嚕呼嚕的睡著了。', '小豬睡著了。', '小豬胖胖的。'], mark: ['呼嚕呼嚕'], clue: '提示：哪一句寫出了打呼的聲音？', explain: '「呼嚕呼嚕」是狀聲詞。' },
            { id: 'rh-so-p4', options: ['啄木鳥咚咚咚的敲樹。', '啄木鳥在敲樹。', '啄木鳥會飛。'], mark: ['咚咚咚'], clue: '提示：哪一句寫出了敲樹的聲音？', explain: '「咚咚咚」是狀聲詞。' },
            { id: 'rh-so-p5', options: ['鴨子呱呱呱的游過來。', '鴨子游過來。', '鴨子是白色的。', '我去池塘玩。'], mark: ['呱呱呱'], clue: '提示：哪一句寫出了鴨子的叫聲？', explain: '「呱呱呱」是狀聲詞。' },
            { id: 'rh-so-p6', options: ['玻璃杯砰的一聲摔破了。', '玻璃杯破了。', '玻璃杯很透明。', '我買了一個杯子。'], mark: ['砰'], clue: '提示：哪一句寫出了杯子摔破的聲音？', explain: '「砰」是狀聲詞。' }
          ] },
        { key: 'simile', name: '譬喻', meaning: '用「像」、「好像」把一樣東西比成另一樣東西，讓人更容易想像。', example: '課文說小男孩看見媽媽，就像見到救星一樣。',
          show: { sentence: '小雞毛茸茸的，像一團小棉球。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '雞蛋圓圓的，像一顆小石頭。', answer: true, clue: '提示：這句話有沒有用「像」把雞蛋比成別的東西？', explain: '是譬喻：把雞蛋比成小石頭。' },
            { id: 'rh-si-y2', sentence: '雞蛋是母雞生的。', answer: false, clue: '提示：這句話有沒有用「像」把東西比成別的東西？', explain: '不是譬喻：這句話只是說雞蛋從哪裡來。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['雞窩像一張軟軟的小床。', '雞窩裡有稻草。'], clue: '提示：哪一句把雞窩比成別的東西？', explain: '「雞窩像一張軟軟的小床」是譬喻。' },
            { id: 'rh-si-p2', options: ['他的問題多得像天上的星星。', '他有很多問題。'], clue: '提示：哪一句用了「像」？', explain: '「他的問題多得像天上的星星」是譬喻。' },
            { id: 'rh-si-p3', options: ['羽毛輕得像一片雲。', '羽毛很輕。', '羽毛是白色的。'], clue: '提示：哪一句把羽毛比成別的東西？', explain: '「羽毛輕得像一片雲」是譬喻。' },
            { id: 'rh-si-p4', options: ['弟弟的眼睛亮得像星星。', '弟弟有大眼睛。', '弟弟在看書。'], clue: '提示：哪一句把眼睛比成別的東西？', explain: '「弟弟的眼睛亮得像星星」是譬喻。' },
            { id: 'rh-si-p5', options: ['母雞張開翅膀，好像一把大傘。', '母雞有兩隻翅膀。', '母雞在吃米。', '我去餵雞。'], clue: '提示：哪一句把翅膀比成別的東西？', explain: '「母雞張開翅膀，好像一把大傘」是譬喻。' },
            { id: 'rh-si-p6', options: ['他跑得好快，像一陣風。', '他在跑步。', '他跑第一名。', '跑步很累。'], clue: '提示：哪一句把跑步比成別的東西？', explain: '「他跑得好快，像一陣風」是譬喻。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '小狗汪汪汪的叫個不停。', answer: '狀聲詞', mark: ['汪汪汪'], clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '答案是「狀聲詞」：「汪汪汪」是小狗的叫聲。' },
        { id: 'rh2', sentence: '時鐘滴答滴答的走。', answer: '狀聲詞', mark: ['滴答滴答'], clue: '提示：「滴答滴答」是什麼？', explain: '答案是「狀聲詞」：「滴答滴答」是時鐘的聲音。' },
        { id: 'rh3', sentence: '剛孵出的小雞像一顆黃色的毛球。', answer: '譬喻', clue: '提示：這句話有沒有用「像」把小雞比成別的東西？', explain: '答案是「譬喻」：把小雞比成毛球。' },
        { id: 'rh4', sentence: '雞蛋好像一個白白的小枕頭。', answer: '譬喻', clue: '提示：「好像」把雞蛋比成什麼？', explain: '答案是「譬喻」：把雞蛋比成小枕頭。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E08 = d; }
})(this);

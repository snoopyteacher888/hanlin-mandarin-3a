/* 二下（翰林）第 11 課〈蜘蛛救蛋〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['鴿子媽媽和小蜘蛛', '醜小鴨和天鵝', '愛迪生', '三隻小豬'], paras: [1, 3], why: '鴿子媽媽的蛋裂了，小蜘蛛來幫忙。' },
      { id: 'wh-shi', key: '事', options: ['小蜘蛛用絲補好裂開的蛋', '小蜘蛛搬家', '鴿子媽媽去旅行', '大家在比賽跑步'], paras: [1, 3, 4], why: '蛋上有裂痕，小蜘蛛吐絲把它補好。' },
      { id: 'wh-time', key: '時', options: ['蛋出現裂痕以後', '過年的時候', '下雪的冬天', '半夜十二點'], paras: [1], why: '故事從鴿子媽媽發現蛋裂了開始。' },
      { id: 'wh-di', key: '地', options: ['鴿子媽媽的窩', '學校', '海邊', '月亮上'], paras: [1, 4], why: '寶貝蛋在鴿子媽媽身邊，由她細心照顧。' },
      { id: 'wh-wu', key: '物', options: ['裂開的蛋和蜘蛛絲', '電燈和油燈', '顏料和畫筆', '雪花和蘆葦'], paras: [1, 3], why: '小蜘蛛用自己吐的絲，補好有裂痕的蛋。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['天上的洞大，還是蛋上的裂痕大？', '大的都補得好，小的呢？'], why: '女媧連天上的大洞都補好了，小小的裂痕一定也補得好，所以他很有信心。' },
      qj: { think: ['小蜘蛛看過什麼故事？', '故事裡的人怎麼補洞？'], why: '他想起女媧補天的故事，學女媧把破的地方補起來，就用自己的絲來補。' }
    },
    talkChoices: {
      k1: { good: ['我從「龜兔賽跑」學到，做事不能驕傲，要一直努力。', '我從「三隻小豬」學到，房子要蓋得堅固才安全。'], bad: ['我聽過「小紅帽」的故事，裡面有一隻大野狼。', '我學會了騎腳踏車，是爸爸在公園慢慢教我的。'], why: '題目要說哪個故事、學到什麼。「有一隻大野狼」沒有說學到什麼；「騎腳踏車」不是從故事學到的。' },
      k2: { good: ['我會找軟軟的樹葉，把蛋圍起來保護它。', '我會幫鴿子媽媽守著蛋，不讓別的動物靠近。'], bad: ['我會在樹上織一張大網，抓蟲子來當晚餐。', '我覺得鴿子很漂亮，因為牠的羽毛又白又亮。'], why: '題目問怎麼幫鴿子媽媽。「抓蟲子來當晚餐」是在幫自己；「鴿子很漂亮」沒有說要怎麼幫。' }
    },
    hanzi: [
      { id: 'h-裂', combo: { layout: 'tb', parts: [['列', 's', ''], ['衣', 'm', '衣服']] }, char: '裂', zhuyin: 'ㄌㄧㄝˋ', radical: '衣', strokes: 12, words: ['裂痕', '分裂'], say: '裂，分裂的裂', cloze: '分＿', img: 'crack.png', options: ['裂', '烈', '列', '製'], clue: '這個字的上面是「列」，下面是「衣」。', explain: '答案是「裂」；「烈」的下面是四點火，「列」的下面沒有「衣」，「製」的上面是「制」。', parts: ['列', '衣'], story: '衣服被撕開，破成兩半，就是「裂」。', sentence: '杯子裂開了一條縫。', build: { layout: 'tb', show: ['列', '？'], answer: '衣', options: ['衣', '灬', '木', '心'], clue: '想一想：和穿在身上的布有關，下面放這個部首。' } },
      { id: 'h-痕', combo: { type: '形聲字', pict: '外面是病字旁，表示和傷病有關；裡面的「艮」表示聲音。受傷後留下的印子，就是這個字。' }, char: '痕', zhuyin: 'ㄏㄣˊ', radical: '疒', strokes: 11, words: ['裂痕', '傷痕'], say: '痕，傷痕的痕', cloze: '傷＿', img: 'crack.png', options: ['痕', '根', '狠', '很'], clue: '這個字的外面是病字旁，裡面是「艮」。', explain: '答案是「痕」；「根」的左邊是木字旁，「狠」的左邊是犬字旁，「很」的左邊是雙人旁。', parts: ['疒', '艮'], story: '受傷好了以後，皮膚上還留著印子，就是「痕」。', sentence: '桌上有一道刮過的痕跡。' },
      { id: 'h-寶', combo: { type: '會意字', pict: '屋子裡放著玉、缶和貝殼，都是很珍貴的東西。' }, char: '寶', zhuyin: 'ㄅㄠˇ', radical: '宀', strokes: 20, words: ['寶貝', '寶石'], say: '寶，寶石的寶', cloze: '＿石', img: 'treasure.png', options: ['寶', '賓', '實', '富'], clue: '這個字的上面像屋頂，下面有「王」、「缶」和「貝」。', explain: '答案是「寶」；「賓」的下面不一樣，「實」的下面是「貫」，「富」的下面是「畐」。', parts: ['宀', '王', '缶', '貝'], story: '家裡收著玉和貝殼，都是珍貴的東西，就是「寶」。', sentence: '這本相簿是媽媽的寶物。' },
      { id: 'h-貝', combo: { type: '象形字', pict: '像一個打開的貝殼，古時候人們用貝殼當錢。' }, char: '貝', zhuyin: 'ㄅㄟˋ', radical: '貝', strokes: 7, words: ['寶貝', '貝殼'], say: '貝，貝殼的貝', cloze: '＿殼', img: 'treasure.png', options: ['貝', '見', '目', '具'], clue: '這個字像一個打開的海邊硬殼，下面有兩點。', explain: '答案是「貝」；「見」的下面是「儿」，「目」的下面沒有兩點，「具」的下面是一橫兩點。', parts: ['目', '八'], story: '像一個打開的貝殼，就是「貝」。', sentence: '海邊有很多美麗的貝殼。' },
      { id: 'h-處', combo: { type: '形聲字', pict: '外面是「虍」，裡面像一個人坐著休息。人待著的地方，就是這個字。' }, char: '處', zhuyin: 'ㄔㄨˋ', radical: '虍', strokes: 11, words: ['到處', '好處'], say: '處，好處的處', cloze: '好＿', img: 'everywhere.png', options: ['處', '虎', '慮', '號'], clue: '這個字的上面是「虍」，左下有「夂」和「几」。', explain: '答案是「處」；「虎」的下面是「几」，「慮」的下面是「思」，「號」的左邊是「号」。', parts: ['虍', '夂', '几'], story: '人坐下來待著的地方，就是「處」。', sentence: '公園裡到處都是花。' },
      { id: 'h-內', combo: { type: '會意字', pict: '外面像一個門框，裡面有「入」，表示走進門裡面。' }, char: '內', zhuyin: 'ㄋㄟˋ', radical: '入', strokes: 4, words: ['內容', '室內'], say: '內，室內的內', cloze: '室＿', img: 'content.png', options: ['內', '肉', '丙', '納'], clue: '這個字外面像門框，裡面是「入」。', explain: '答案是「內」；「肉」的裡面有兩個人，「丙」的上面多一橫，「納」的左邊是糸字旁。', parts: ['冂', '入'], story: '走進門框裡面，就是「內」。', sentence: '教室內好安靜。' },
      { id: 'h-石', combo: { type: '象形字', pict: '像山崖下面有一塊硬硬的岩塊。' }, char: '石', zhuyin: 'ㄕˊ', radical: '石', strokes: 5, words: ['石頭', '岩石'], say: '石，岩石的石', cloze: '岩＿', img: 'stone.png', options: ['石', '右', '古', '后'], clue: '這個字像「右」，可是撇畫不出頭。', explain: '答案是「石」；「右」的撇出頭，「古」的上面是「十」，「后」的上面不一樣。', parts: ['丆', '口'], story: '山崖下有一塊硬硬的岩塊，就是「石」。', sentence: '我在河邊撿到一顆圓石頭。' },
      { id: 'h-算', combo: { layout: 'tb', parts: [['竹', 'm', '竹子'], ['具', 's', '']] }, char: '算', zhuyin: 'ㄙㄨㄢˋ', radical: '竹', strokes: 14, words: ['算', '算數'], say: '算，算數的算', cloze: '＿數', img: 'count-as.png', options: ['算', '筆', '答', '等'], clue: '這個字的上面是竹字頭，下面像「具」。', explain: '答案是「算」；「筆」的下面是「聿」，「答」的下面是「合」，「等」的下面是「寺」。', parts: ['竹', '目', '廾'], story: '古時候用竹子做的小棒子來數數，就是「算」。', sentence: '我會算一加一等於二。', build: { layout: 'tb', show: ['？', '具'], answer: '竹', options: ['竹', '艹', '宀', '雨'], clue: '想一想：古時候用細長的小棒子來數，上面放這個部首。' } },
      { id: 'h-蜘', combo: { layout: 'lr', parts: [['虫', 'm', '小蟲'], ['知', 's', '']] }, char: '蜘', zhuyin: 'ㄓ', radical: '虫', strokes: 14, words: ['蜘蛛', '蜘蛛網'], say: '蜘，蜘蛛網的蜘', cloze: '＿蛛網', img: 'spider.png', options: ['蜘', '知', '智', '蛛'], clue: '這個字的左邊是虫字旁，右邊是「知」。', explain: '答案是「蜘」；「知」的左邊沒有虫字旁，「智」的下面是「日」，「蛛」的右邊是「朱」。', parts: ['虫', '知'], story: '左邊是小蟲，右邊的「知」念起來一樣，就是「蜘」。', sentence: '蜘蛛在屋角結網。', build: { layout: 'lr', show: ['？', '知'], answer: '虫', options: ['虫', '口', '木', '氵'], clue: '想一想：是一種小小的爬行動物，左邊放這個部首。' } },
      { id: 'h-蛛', combo: { layout: 'lr', parts: [['虫', 'm', '小蟲'], ['朱', 's', '']] }, char: '蛛', zhuyin: 'ㄓㄨ', radical: '虫', strokes: 12, words: ['蜘蛛', '蛛絲'], say: '蛛，蛛絲的蛛', cloze: '＿絲', img: 'spider.png', options: ['蛛', '珠', '株', '蜘'], clue: '這個字的左邊是虫字旁，右邊是「朱」。', explain: '答案是「蛛」；「珠」的左邊是玉字旁，「株」的左邊是木字旁，「蜘」的右邊是「知」。', parts: ['虫', '朱'], story: '左邊是小蟲，右邊的「朱」念起來一樣，就是「蛛」。', sentence: '樹上掛著亮晶晶的蛛絲。', build: { layout: 'lr', show: ['？', '朱'], answer: '虫', options: ['虫', '王', '木', '口'], clue: '想一想：是一種會吐絲的小動物，左邊放這個部首。' } },
      { id: 'h-鴿', combo: { layout: 'lr', parts: [['合', 's', ''], ['鳥', 'm', '鳥']] }, char: '鴿', zhuyin: 'ㄍㄜ', radical: '鳥', strokes: 17, words: ['鴿子', '白鴿'], say: '鴿，白鴿的鴿', cloze: '白＿', img: 'pigeon.png', options: ['鴿', '鴨', '鵝', '給'], clue: '這個字的左邊是「合」，右邊是「鳥」。', explain: '答案是「鴿」；「鴨」的左邊是「甲」，「鵝」的左邊是「我」，「給」的左邊是糸字旁。', parts: ['合', '鳥'], story: '右邊是鳥，左邊的「合」念起來有點像，就是「鴿」。', sentence: '一群鴿子飛過廣場。', build: { layout: 'lr', show: ['合', '？'], answer: '鳥', options: ['鳥', '馬', '隹', '頁'], clue: '想一想：是一種有翅膀的動物，右邊放這個部首。' } },
      { id: 'h-拜', combo: { type: '會意字', pict: '像兩隻手合在一起，彎下身子行禮。' }, char: '拜', zhuyin: 'ㄅㄞˋ', radical: '手', strokes: 9, words: ['拜託', '拜年'], say: '拜，拜年的拜', cloze: '＿年', img: 'please.png', options: ['拜', '拌', '拉', '拍'], clue: '這個字的左邊像手，右邊有四橫一豎。', explain: '答案是「拜」；「拌」的右邊是「半」，「拉」的右邊是「立」，「拍」的右邊是「白」。', parts: ['手', '手'], story: '兩手合起來，彎腰行禮，就是「拜」。', sentence: '過年時大家互相拜年。' },
      { id: 'h-託', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['乇', 's', '']] }, char: '託', zhuyin: 'ㄊㄨㄛ', radical: '言', strokes: 10, words: ['拜託', '託人'], say: '託，託人的託', cloze: '＿人', img: 'please.png', options: ['託', '說', '話', '托'], clue: '這個字的左邊是言字旁，右邊是「乇」。', explain: '答案是「託」；「說」的右邊是「兌」，「話」的右邊是「舌」，「托」的左邊是提手旁。', parts: ['言', '乇'], story: '開口說話請別人幫忙，就是「託」。', sentence: '我託哥哥幫我買書。', build: { layout: 'lr', show: ['？', '乇'], answer: '言', options: ['言', '扌', '口', '木'], clue: '想一想：開口請人幫忙，左邊放這個部首。' } },
      { id: 'h-補', combo: { layout: 'lr', parts: [['衤', 'm', '衣服'], ['甫', 's', '']] }, char: '補', zhuyin: 'ㄅㄨˇ', radical: '衣', strokes: 12, words: ['女媧補天', '補衣服'], say: '補，補衣服的補', cloze: '＿衣服', img: 'nuwa.png', options: ['補', '捕', '浦', '鋪'], clue: '這個字的左邊是衣字旁，右邊是「甫」。', explain: '答案是「補」；「捕」的左邊是提手旁，「浦」的左邊是三點水，「鋪」的左邊是金字旁。', parts: ['衤', '甫'], story: '衣服破了，把它縫好，就是「補」。', sentence: '奶奶幫我補好褲子的破洞。', build: { layout: 'lr', show: ['？', '甫'], answer: '衤', options: ['衤', '礻', '扌', '氵'], clue: '想一想：和穿的布料有關，左邊放這個部首（不是示字旁）。' } },
      { id: 'h-吐', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['土', 's', '']] }, char: '吐', zhuyin: 'ㄊㄨˇ', radical: '口', strokes: 6, words: ['吐', '吐舌頭'], say: '吐，吐舌頭的吐', cloze: '＿舌頭', img: 'spit-silk.png', options: ['吐', '肚', '杜', '吞'], clue: '這個字的左邊是口字旁，右邊是「土」。', explain: '答案是「吐」；「肚」的左邊是肉字旁，「杜」的左邊是木字旁，「吞」的上面是「天」。', parts: ['口', '土'], story: '從嘴巴裡把東西送出來，就是「吐」。', sentence: '小金魚在水裡吐泡泡。', build: { layout: 'lr', show: ['？', '土'], answer: '口', options: ['口', '月', '木', '扌'], clue: '想一想：從嘴裡送出來，左邊放這個部首。' } },
      { id: 'h-顧', combo: { layout: 'lr', parts: [['雇', 's', ''], ['頁', 'm', '頭']] }, char: '顧', zhuyin: 'ㄍㄨˋ', radical: '頁', strokes: 21, words: ['照顧', '看顧'], say: '顧，看顧的顧', cloze: '看＿', img: 'take-care.png', options: ['顧', '雇', '頭', '願'], clue: '這個字的左邊是「雇」，右邊是「頁」。', explain: '答案是「顧」；「雇」的右邊沒有「頁」，「頭」的左邊是「豆」，「願」的左邊是「原」。', parts: ['雇', '頁'], story: '右邊的「頁」是頭，回過頭來看著、保護，就是「顧」。', sentence: '媽媽照顧生病的妹妹。', build: { layout: 'lr', show: ['雇', '？'], answer: '頁', options: ['頁', '見', '隹', '鳥'], clue: '想一想：和頭有關，回頭看著，右邊放這個部首。' } },
      { id: 'h-離', combo: { layout: 'lr', parts: [['离', 's', ''], ['隹', 'm', '鳥']] }, char: '離', zhuyin: 'ㄌㄧˊ', radical: '隹', strokes: 19, words: ['離開', '距離'], say: '離，距離的離', cloze: '距＿', img: 'leave.png', options: ['離', '難', '雖', '雜'], clue: '這個字的左邊是「离」，右邊是「隹」。', explain: '答案是「離」；「難」的左邊不一樣，「雖」的左邊有「口」和「虫」，「雜」的左下是「木」。', parts: ['离', '隹'], story: '鳥從網子裡飛走，就是「離」開。', sentence: '小鳥離開了鳥窩。', build: { layout: 'lr', show: ['离', '？'], answer: '隹', options: ['隹', '鳥', '頁', '見'], clue: '想一想：短尾巴的鳥飛走了，右邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-蜘蛛', cloze: true, clozeOptions: ['蜘蛛', '小狗', '汽車', '花朵'], word: '蜘蛛', meaning: '有八隻腳、會吐絲結網的小動物。', example: '牆角有一隻＿＿在結網。', img: 'spider.png', options: ['蜘蛛', '鴿子', '到處', '算'] },
      { id: 'v-鴿子', cloze: true, clozeOptions: ['鴿子', '老虎', '鯨魚', '烏龜'], word: '鴿子', meaning: '常在廣場吃飼料、會送信的鳥。', example: '廣場上有很多＿＿在吃東西。', img: 'pigeon.png', options: ['鴿子', '裂痕', '女媧補天', '吐'] },
      { id: 'v-裂痕', cloze: true, clozeOptions: ['裂痕', '花紋', '笑臉', '圖畫'], word: '裂痕', meaning: '東西上破開的細縫。', example: '花瓶上出現一道＿＿。', img: 'crack.png', options: ['裂痕', '拜託', '內容', '照顧'] },
      { id: 'v-拜託', cloze: true, clozeOptions: ['拜託', '可是', '因為', '然後'], word: '拜託', meaning: '請別人幫忙。', example: '＿＿你幫我拿一下書包。', img: 'please.png', options: ['拜託', '寶貝', '石頭', '離開'] },
      { id: 'v-寶貝', cloze: true, clozeOptions: ['寶貝', '垃圾', '麻煩', '功課'], word: '寶貝', meaning: '非常珍愛的人或東西。', example: '這隻小熊是我的＿＿。', img: 'treasure.png', options: ['寶貝', '到處', '算', '蜘蛛'] },
      { id: 'v-到處', cloze: true, clozeOptions: ['到處', '一下', '剛才', '忽然'], word: '到處', meaning: '每一個地方。', example: '我＿＿都找不到鉛筆。', img: 'everywhere.png', options: ['到處', '女媧補天', '吐', '鴿子'] },
      { id: 'v-女媧補天', cloze: true, clozeOptions: ['女媧補天', '龜兔賽跑', '三隻小豬', '醜小鴨子'], word: '女媧補天', meaning: '古時候的神仙用五彩石，把空中的大洞修好的故事。', example: '奶奶講＿＿＿＿的故事給我聽。', img: 'nuwa.png', options: ['女媧補天', '內容', '照顧', '裂痕'] },
      { id: 'v-內容', cloze: true, clozeOptions: ['內容', '封面', '價錢', '重量'], word: '內容', meaning: '裡面所說的事情。', example: '這本書的＿＿很有趣。', img: 'content.png', options: ['內容', '石頭', '離開', '拜託'] },
      { id: 'v-石頭', cloze: true, clozeOptions: ['石頭', '雲朵', '泡泡', '羽毛'], word: '石頭', meaning: '硬硬的、從山上或地上撿到的塊狀東西。', example: '河邊有很多圓圓的＿＿。', img: 'stone.png', options: ['石頭', '算', '蜘蛛', '寶貝'] },
      { id: 'v-算', cloze: true, clozeOptions: ['算', '吃', '跑', '洗'], word: '算', meaning: '當作、說得上。', example: '這點小傷不＿什麼。', img: 'count-as.png', options: ['算', '吐', '鴿子', '到處'] },
      { id: 'v-吐', cloze: true, clozeOptions: ['吐', '吞', '咬', '聞'], word: '吐', meaning: '從嘴巴裡把東西送出來。', example: '蠶寶寶會＿絲。', img: 'spit-silk.png', options: ['吐', '照顧', '裂痕', '女媧補天'] },
      { id: 'v-照顧', cloze: true, clozeOptions: ['照顧', '欺負', '忘記', '打擾'], word: '照顧', meaning: '關心、幫忙看著。', example: '姐姐在家＿＿生病的弟弟。', img: 'take-care.png', options: ['照顧', '離開', '拜託', '內容'] },
      { id: 'v-離開', cloze: true, clozeOptions: ['離開', '打掃', '擦乾', '關上'], word: '離開', meaning: '從某個地方走掉。', example: '下課了，大家＿＿教室去玩。', img: 'leave.png', options: ['離開', '蜘蛛', '寶貝', '石頭'] }
    ],
    charwords: [
      { id: 'cw-裂', char: '裂', img: 'cw-split.png', charMeaning: '破開、分開。', word: '分裂', meaning: '從一個變成好幾塊。', example: '細胞會＿＿成兩個。', options: ['分裂', '傷痕', '室內', '白鴿'] },
      { id: 'cw-痕', char: '痕', img: 'cw-scar.png', charMeaning: '留下來的印子。', word: '傷痕', meaning: '跌倒或割到後，皮膚上留下的印子。', example: '他的膝蓋有一道＿＿。', options: ['傷痕', '寶石', '岩石', '拜年'] },
      { id: 'cw-寶', char: '寶', img: 'cw-gem.png', charMeaning: '珍貴的東西。', word: '寶石', meaning: '閃閃發亮、很珍貴的礦物。', example: '皇冠上有紅色的＿＿。', options: ['寶石', '貝殼', '算數', '託人'] },
      { id: 'cw-貝', char: '貝', img: 'cw-shell.png', charMeaning: '有硬殼的海裡小動物。', word: '貝殼', meaning: '海邊撿到、硬硬的小動物外衣。', example: '我在沙灘撿＿＿。', options: ['貝殼', '好處', '蜘蛛網', '補衣服'] },
      { id: 'cw-處', char: '處', img: 'cw-good-point.png', charMeaning: '地方；部分。', word: '好處', meaning: '有幫助、有利的地方。', example: '運動的＿＿很多。', options: ['好處', '室內', '蛛絲', '吐舌頭'] },
      { id: 'cw-內', char: '內', img: 'cw-indoor.png', charMeaning: '裡面。', word: '室內', meaning: '房子的裡面。', example: '下雨天在＿＿玩遊戲。', options: ['室內', '岩石', '白鴿', '看顧'] },
      { id: 'cw-石', char: '石', img: 'cw-rock.png', charMeaning: '硬硬的塊狀東西。', word: '岩石', meaning: '山上又大又硬的塊。', example: '海邊有一塊大＿＿。', options: ['岩石', '算數', '拜年', '距離'] },
      { id: 'cw-算', char: '算', img: 'cw-math.png', charMeaning: '計算；當作。', word: '算數', meaning: '加加減減的功課。', example: '我最喜歡上＿＿課。', options: ['算數', '蜘蛛網', '託人', '分裂'] },
      { id: 'cw-蜘', char: '蜘', img: 'cw-web.png', charMeaning: '用在「蜘蛛」這個詞。', word: '蜘蛛網', meaning: '八隻腳的小動物吐絲做成的家。', example: '屋角有一張＿＿＿。', options: ['蜘蛛網', '蛛絲', '補衣服', '傷痕'] },
      { id: 'cw-蛛', char: '蛛', img: 'cw-silk-thread.png', charMeaning: '用在「蜘蛛」這個詞。', word: '蛛絲', meaning: '八隻腳的小動物吐出的細線。', example: '樹枝上掛著＿＿。', options: ['蛛絲', '白鴿', '吐舌頭', '寶石'] },
      { id: 'cw-鴿', char: '鴿', img: 'cw-dove-fly.png', charMeaning: '一種鳥。', word: '白鴿', meaning: '羽毛雪亮、象徵和平的鳥。', example: '＿＿飛上藍天。', options: ['白鴿', '拜年', '看顧', '貝殼'] },
      { id: 'cw-拜', char: '拜', img: 'cw-new-year-greet.png', charMeaning: '表示尊敬的禮節。', word: '拜年', meaning: '春節時向長輩問好祝福。', example: '過年時，我們去奶奶家＿＿。', options: ['拜年', '託人', '距離', '好處'] },
      { id: 'cw-託', char: '託', img: 'cw-entrust.png', charMeaning: '請人幫忙。', word: '託人', meaning: '請別的朋友代替自己做事。', example: '媽媽＿＿帶東西給我。', options: ['託人', '補衣服', '分裂', '室內'] },
      { id: 'cw-補', char: '補', img: 'cw-mend.png', charMeaning: '把破的地方修好。', word: '補衣服', meaning: '把破洞縫好。', example: '奶奶在＿＿＿。', options: ['補衣服', '吐舌頭', '傷痕', '岩石'] },
      { id: 'cw-吐', char: '吐', img: 'cw-tongue.png', charMeaning: '從嘴裡出來。', word: '吐舌頭', meaning: '把嘴裡的那條軟軟的東西伸出來。', example: '小狗熱得＿＿＿。', options: ['吐舌頭', '看顧', '寶石', '算數'] },
      { id: 'cw-顧', char: '顧', img: 'cw-watch-shop.png', charMeaning: '看、照看。', word: '看顧', meaning: '在旁邊注意、保護。', example: '爸爸在店裡＿＿生意。', options: ['看顧', '距離', '貝殼', '蜘蛛網'] },
      { id: 'cw-離', char: '離', img: 'cw-far.png', charMeaning: '分開；距離。', word: '距離', meaning: '兩個地方中間隔多遠。', example: '學校和我家的＿＿很近。', options: ['距離', '分裂', '好處', '蛛絲'] }
    ],
    idioms: [
      { id: 'i-四分五裂', situationImg: 'id-broken-vase.png',
        anim: {
          fix: { a: { boom: ['💥', 50, 80, 13] }, s: { 2: [['in', 'b'], ['mv', 'b', [40, 62, 1200]], ['shake', 'a']], 3: [['mv', 'a', [50, 80, 1200]], ['fall', 'a'], ['deliver', 'boom', 1200]] } },
          bg: 'home', a: { a: ['🏺', 50, 40, 13], b: ['🐱', 30, 62, 12], c: ['💥', 50, 62, 11] },
          s: [['桌上放著一個花瓶。', [['in', 'a']]],
            ['小貓跳上桌，把花瓶碰倒了。', [['in', 'b'], ['shake', 'a']]],
            ['花瓶摔在地上，碎成好多塊。', [['pop', 'c'], ['out', 'a']]]] },
        idiom: '四分五裂', char: '裂', meaning: '破成很多塊，不完整。', example: '餅乾掉在地上，摔得四分五裂。', situation: '花瓶摔到地上，碎成好多塊。',
        fill: { options: ['盤子摔破了，碎得＿＿＿＿。', '這顆蘋果好好的，一點也沒有＿＿＿＿。'], clue: '提示：哪一句是破成很多塊？', explain: '第一句用得對：盤子碎成好多塊。蘋果好好的是在說沒有破，用在這裡不合適。' } },
      { id: 'i-如獲至寶', situationImg: 'id-found-card.png',
        anim: {
          fix: { a: { c: ['👦', 86, 60, 14] }, s: { 2: [['in', 'c'], ['in', 'b'], ['mv', 'b', [48, 64, 1200]]] } },
          bg: 'room', a: { a: ['🧒', 35, 60, 13], b: ['🃏', 65, 62, 11], c: ['✨', 65, 35, 10] },
          s: [['弟弟一直想要一張恐龍卡。', [['in', 'a']]],
            ['表哥送他一張最稀有的卡。', [['in', 'b'], ['pop', 'c']]],
            ['弟弟緊緊抱著卡片，開心得不得了。', [['jump', 'a']]]] },
        idiom: '如獲至寶', char: '寶', meaning: '好像得到最珍貴的寶物，非常高興。', example: '妹妹拿到新繪本，如獲至寶的抱在懷裡。', situation: '弟弟拿到最想要的卡片，緊緊抱著不放。',
        fill: { options: ['收到外婆寄來的信，我＿＿＿＿，讀了好多遍。', '他把不要的舊紙丟掉，真是＿＿＿＿。'], clue: '提示：哪一句是得到喜歡的東西，非常高興？', explain: '第一句用得對：收到信很珍惜。把東西丟掉，句子說不通。' } },
      { id: 'i-恰到好處', situationImg: 'id-warm-soup.png',
        anim: {
          fix: { a: { m: ['👩', 78, 58, 14] }, s: { 1: [['bob', 'm'], ['shine', 'a']] } },
          bg: 'home', a: { a: ['🍲', 50, 55, 13], b: ['👧', 25, 62, 12], c: ['😋', 25, 35, 10] },
          s: [['媽媽煮了一鍋湯。', [['in', 'a']]],
            ['妹妹喝一口，不冷也不燙。', [['in', 'b']]],
            ['鹹淡也剛剛好，真好喝！', [['pop', 'c'], ['jump', 'b']]]] },
        idiom: '恰到好處', char: '處', meaning: '說話或做事剛剛好，不多也不少。', example: '這道菜的鹽放得恰到好處。', situation: '媽媽煮的湯溫度和味道都剛剛好。',
        fill: { options: ['她把房間布置得＿＿＿＿，看起來很舒服。', '他把湯煮得太鹹了，真是＿＿＿＿。'], clue: '提示：哪一句是剛剛好？', explain: '第一句用得對：房間布置得剛好。太鹹就不是剛好，句子說不通。' } },
      { id: 'i-水滴石穿', situationImg: 'id-water-stone.png',
        anim: {
          fix: { s: { 2: [['mv', 'a', [50, 54, 1200]]] } },
          bg: 'park', a: { a: ['💧', 50, 25, 11], b: ['🪨', 50, 62, 13], c: ['🕳️', 50, 62, 9] },
          s: [['屋簷下有一塊大石頭。', [['in', 'b']]],
            ['雨水一滴一滴落在石頭上。', [['pop', 'a'], ['bob', 'a']]],
            ['很多年後，石頭被滴出一個小洞。', [['pop', 'c']]]] },
        idiom: '水滴石穿', char: '石', meaning: '水一直滴，也能把石頭滴穿；比喻只要一直努力，就能成功。', example: '每天練一點琴，水滴石穿，我終於會彈整首曲子了。', situation: '雨水一直滴在石頭上，最後滴出一個洞。',
        fill: { options: ['每天背幾個英文單字，＿＿＿＿，就會越來越厲害。', '他練習一天就放棄，這就是＿＿＿＿。'], clue: '提示：哪一句是說一直努力就會成功？', explain: '第一句用得對：每天練習慢慢進步。一天就放棄，句子說不通。' } },
      { id: 'i-亡羊補牢', situationImg: 'id-fix-fence.png',
        anim: {
          fix: { a: { hole: ['🕳️', 14, 80, 10], s1: ['🐑', 46, 66, 12] }, s: { 1: [['shake', 'hole'], ['mv', 'a', [-14, 66, 1200]]], 3: [['out', 'hole'], ['shine', 'c'], ['bob', 's1']] } },
          bg: 'farm', a: { a: ['🐑', 30, 62, 12], b: ['👨‍🌾', 65, 60, 13], c: ['🔨', 65, 35, 10] },
          s: [['羊圈破了一個洞，一隻羊跑掉了。', [['in', 'a'], ['out', 'a']]],
            ['農夫趕快拿工具來。', [['in', 'b'], ['pop', 'c']]],
            ['他把破洞補好，其他的羊就不會跑掉了。', [['bob', 'b']]]] },
        idiom: '亡羊補牢', char: '補', meaning: '出了錯以後趕快改正，還來得及。', example: '這次考試粗心寫錯，我亡羊補牢，以後一定會檢查。', situation: '羊跑掉了，農夫趕快把羊圈補好。',
        fill: { options: ['弄丟了鑰匙，媽媽＿＿＿＿，多打了一把備用的。', '他每次都做錯，從來不改，真是＿＿＿＿。'], clue: '提示：哪一句是出錯後趕快改正？', explain: '第一句用得對：弄丟後想辦法補救。從來不改，句子說不通。' } },
      { id: 'i-形影不離', situationImg: 'id-best-friends.png',
        anim: { bg: 'school', a: { a: ['👧', 35, 62, 12], b: ['👧', 60, 62, 12], c: ['💕', 48, 35, 10] },
          s: [['小美和小玉是好朋友。', [['in', 'a'], ['in', 'b']]],
            ['上學一起走，下課一起玩。', [['mv', 'a'], ['mv', 'b']]],
            ['不管去哪裡，她們都在一起。', [['pop', 'c']]]] },
        idiom: '形影不離', char: '離', meaning: '像身體和影子一樣，總是在一起。', example: '小狗和主人形影不離，到哪裡都跟著。', situation: '兩個好朋友不管去哪裡，都在一起。',
        fill: { options: ['雙胞胎兄弟＿＿＿＿，做什麼都一起。', '他們一年才見一次面，真是＿＿＿＿。'], clue: '提示：哪一句是總是在一起？', explain: '第一句用得對：兄弟做什麼都一起。一年見一次，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-裂', char: '裂', wrong: '烈', sentence: '地震時，牆壁裂開了。', options: ['裂', '烈', '列'], clue: '這裡是說破開，想一想，哪一個字的下面是「衣」？', explain: '要改成「裂」。破開是「裂」；「烈」是熱烈的烈。' },
      { id: 'fx-痕', char: '痕', wrong: '狠', sentence: '玻璃上有一道刮痕。', options: ['痕', '狠', '很'], clue: '這裡是說留下的印子，想一想，哪一個字的外面是病字旁？', explain: '要改成「痕」。留下的印子是「刮痕」；「狠」是凶狠的狠。' },
      { id: 'fx-寶', char: '寶', wrong: '實', sentence: '時間是最珍貴的寶物。', options: ['寶', '實', '富'], clue: '這裡是說珍貴的東西，想一想，哪一個字的下面有「貝」和「缶」？', explain: '要改成「寶」。珍貴的東西是「寶物」；「實」是實在的實。' },
      { id: 'fx-貝', char: '貝', wrong: '見', sentence: '我在沙灘上撿貝殼。', options: ['貝', '見', '具'], clue: '這裡是說海邊的硬殼，想一想，哪一個字的下面是兩點？', explain: '要改成「貝」。海邊的硬殼是「貝殼」；「見」是看見的見。' },
      { id: 'fx-處', char: '處', wrong: '虎', sentence: '多喝水對身體有好處。', options: ['處', '虎', '慮'], clue: '這裡是說有幫助的地方，想一想，哪一個字的下面有「夂」？', explain: '要改成「處」。有幫助是「好處」；「虎」是老虎的虎。' },
      { id: 'fx-內', char: '內', wrong: '肉', sentence: '下雨了，我們在室內玩。', options: ['內', '肉', '丙'], clue: '這裡是說房子裡面，想一想，哪一個字裡面只有一個「入」？', explain: '要改成「內」。房子裡面是「室內」；「肉」是豬肉的肉。' },
      { id: 'fx-石', char: '石', wrong: '右', sentence: '河邊的石頭圓圓的。', options: ['石', '右', '古'], clue: '這裡是說硬硬的塊狀東西，想一想，哪一個字的撇不出頭？', explain: '要改成「石」。硬硬的塊狀東西是「石頭」；「右」是右邊的右。' },
      { id: 'fx-算', char: '算', wrong: '笑', sentence: '我會算一共有幾顆糖。', options: ['算', '笑', '等'], clue: '這裡是說數數看，想一想，哪一個字的下面像「具」？', explain: '要改成「算」。數數看是「算」；「笑」是微笑的笑。' },
      { id: 'fx-蜘', char: '蜘', wrong: '知', sentence: '屋角有一隻蜘蛛。', options: ['蜘', '知', '智'], clue: '這裡是說八隻腳的小動物，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蜘」。八隻腳的小動物是「蜘蛛」；「知」是知道的知。' },
      { id: 'fx-蛛', char: '蛛', wrong: '珠', sentence: '早上的蛛網上有露水。', options: ['蛛', '珠', '株'], clue: '這裡是說八隻腳小動物結的網，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蛛」。小動物結的網是「蛛網」；「珠」是珍珠的珠。' },
      { id: 'fx-鴿', char: '鴿', wrong: '給', sentence: '白鴿在天空中飛翔。', options: ['鴿', '給', '鴨'], clue: '這裡是說一種鳥，想一想，哪一個字的右邊是「鳥」？', explain: '要改成「鴿」。一種白色的鳥是「白鴿」；「給」是送給的給。' },
      { id: 'fx-拜', char: '拜', wrong: '拌', sentence: '過年時我們去拜年。', options: ['拜', '拌', '拉'], clue: '這裡是說向長輩問好，想一想，哪一個字的右邊有四橫？', explain: '要改成「拜」。向長輩問好是「拜年」；「拌」是攪拌的拌。' },
      { id: 'fx-託', char: '託', wrong: '托', sentence: '我託姐姐幫我還書。', options: ['託', '托', '說'], clue: '這裡是說請人幫忙，想一想，哪一個字的左邊是言字旁？', explain: '要改成「託」。請人幫忙是「託」；「托」是托盤的托。' },
      { id: 'fx-補', char: '補', wrong: '捕', sentence: '奶奶幫我補襪子。', options: ['補', '捕', '浦'], clue: '這裡是說把破洞縫好，想一想，哪一個字的左邊是衣字旁？', explain: '要改成「補」。把破洞縫好是「補」；「捕」是捕魚的捕。' },
      { id: 'fx-吐', char: '吐', wrong: '肚', sentence: '小金魚在吐泡泡。', options: ['吐', '肚', '杜'], clue: '這裡是說從嘴巴送出來，想一想，哪一個字的左邊是口字旁？', explain: '要改成「吐」。從嘴巴送出來是「吐」；「肚」是肚子的肚。' },
      { id: 'fx-顧', char: '顧', wrong: '願', sentence: '姐姐細心的照顧小貓。', options: ['顧', '願', '頭'], clue: '這裡是說關心看著，想一想，哪一個字的左邊是「雇」？', explain: '要改成「顧」。關心看著是「照顧」；「願」是願望的願。' },
      { id: 'fx-離', char: '離', wrong: '難', sentence: '小鳥長大後離開了家。', options: ['離', '難', '雜'], clue: '這裡是說走掉，想一想，哪一個字的左邊是「离」？', explain: '要改成「離」。走掉是「離開」；「難」是困難的難。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿魚」是用網子或釣竿抓魚。', sentence: '漁夫出海去＿魚。', frame: '＿魚', options: ['捕', '補'], answer: '捕', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「捕」；「補」是補衣服的補，左邊是衣字旁。' },
      { id: 's2', meaning: '「＿洞」是把破的地方縫好、修好。', sentence: '褲子破了，要＿洞。', frame: '＿洞', options: ['補', '捕'], answer: '補', clue: '提示：這個字的左邊是衣字旁。', explain: '答案是「補」；「捕」是捕魚的捕，左邊是提手旁。' },
      { id: 's3', meaning: '「＿子」是身體中間、吃飯後會飽飽的地方。', sentence: '吃太多，我的＿子好撐。', frame: '＿子', options: ['肚', '吐'], answer: '肚', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「肚」；「吐」是吐舌頭的吐，左邊是口字旁。' },
      { id: 's4', meaning: '「＿泡泡」是從嘴裡送出圓圓的氣球。', sentence: '金魚在水裡＿泡泡。', frame: '＿泡泡', options: ['吐', '肚'], answer: '吐', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「吐」；「肚」是肚子的肚，左邊是肉字旁。' },
      { id: 's5', meaning: '「珍＿」是貝殼裡長出的圓圓亮亮的寶物。', sentence: '媽媽戴著珍＿項鍊。', frame: '珍＿', options: ['珠', '蛛'], answer: '珠', clue: '提示：這個字的左邊是玉字旁。', explain: '答案是「珠」；「蛛」是蛛絲的蛛，左邊是虫字旁。' },
      { id: 's6', meaning: '「＿網」是八隻腳的小動物吐絲做的家。', sentence: '牆角有一張＿網。', frame: '＿網', options: ['蛛', '珠'], answer: '蛛', clue: '提示：這個字的左邊是虫字旁。', explain: '答案是「蛛」；「珠」是珍珠的珠，左邊是玉字旁。' },
      { id: 's7', meaning: '「排＿」是一個接一個排好。', sentence: '請大家排＿整齊。', frame: '排＿', options: ['列', '裂'], answer: '列', clue: '提示：這個字的下面沒有「衣」。', explain: '答案是「列」；「裂」是裂開的裂，下面有「衣」。' },
      { id: 's8', meaning: '「＿開」是破成兩半、有縫。', sentence: '乾乾的土地＿開了。', frame: '＿開', options: ['裂', '列'], answer: '裂', clue: '提示：這個字的下面有「衣」。', explain: '答案是「裂」；「列」是排列的列，下面沒有「衣」。' },
      { id: 's9', meaning: '「看＿」是用眼睛看到。', sentence: '我看＿一隻小鳥。', frame: '看＿', options: ['見', '貝'], answer: '見', clue: '提示：這個字的下面是「儿」。', explain: '答案是「見」；「貝」是貝殼的貝，下面是兩點。' },
      { id: 's10', meaning: '「＿殼」是海邊撿到的硬殼。', sentence: '這個＿殼好漂亮。', frame: '＿殼', options: ['貝', '見'], answer: '貝', clue: '提示：這個字的下面是兩點。', explain: '答案是「貝」；「見」是看見的見，下面是「儿」。' },
      { id: 's11', meaning: '「送＿」是把東西交到別人手上。', sentence: '我把卡片送＿老師。', frame: '送＿', options: ['給', '鴿'], answer: '給', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「給」；「鴿」是白鴿的鴿，右邊是「鳥」。' },
      { id: 's12', meaning: '「＿子」是常在廣場吃飼料的鳥。', sentence: '廣場上的＿子咕咕叫。', frame: '＿子', options: ['鴿', '給'], answer: '鴿', clue: '提示：這個字的右邊是「鳥」。', explain: '答案是「鴿」；「給」是送給的給，左邊是糸字旁。' }
    ],
    listen: [
      { id: 'l1', text: '有八隻腳、會吐絲結網的小動物。', answer: 0, options: [{ text: '蜘蛛', img: 'spider.png' }, { text: '鴿子', img: 'pigeon.png' }, { text: '石頭', img: 'stone.png' }, { text: '寶貝', img: 'treasure.png' }] },
      { id: 'l2', text: '東西上破開的細縫。', answer: 0, options: [{ text: '裂痕', img: 'crack.png' }, { text: '內容', img: 'content.png' }, { text: '到處', img: 'everywhere.png' }, { text: '算', img: 'count-as.png' }] },
      { id: 'l3', text: '請別人幫忙。', answer: 0, options: [{ text: '拜託', img: 'please.png' }, { text: '離開', img: 'leave.png' }, { text: '吐', img: 'spit-silk.png' }, { text: '照顧', img: 'take-care.png' }] },
      { id: 'l4', text: '非常珍愛的人或東西。', answer: 0, options: [{ text: '寶貝', img: 'treasure.png' }, { text: '石頭', img: 'stone.png' }, { text: '裂痕', img: 'crack.png' }, { text: '蜘蛛', img: 'spider.png' }] },
      { id: 'l5', text: '每一個地方。', answer: 0, options: [{ text: '到處', img: 'everywhere.png' }, { text: '內容', img: 'content.png' }, { text: '拜託', img: 'please.png' }, { text: '鴿子', img: 'pigeon.png' }] },
      { id: 'l6', text: '關心、幫忙看著。', answer: 0, options: [{ text: '照顧', img: 'take-care.png' }, { text: '離開', img: 'leave.png' }, { text: '算', img: 'count-as.png' }, { text: '吐', img: 'spit-silk.png' }] },
      { id: 'l7', text: '從嘴巴裡把東西送出來。', answer: 0, options: [{ text: '吐', img: 'spit-silk.png' }, { text: '算', img: 'count-as.png' }, { text: '拜託', img: 'please.png' }, { text: '寶貝', img: 'treasure.png' }] },
      { id: 'l8', text: '常在廣場吃飼料、會送信的鳥。', answer: 0, options: [{ text: '鴿子', img: 'pigeon.png' }, { text: '蜘蛛', img: 'spider.png' }, { text: '石頭', img: 'stone.png' }, { text: '女媧補天', img: 'nuwa.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '一＋量詞', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：一＋量詞＋東西（課文的「一道裂痕」） */
      intro: { example: '一道裂痕', img: 'ph-crack-line.png',
        parts: [{ text: '一道', role: '數字和量詞' }, { text: '裂痕', role: '東西' }],
        explain: '說東西有多少時，數字後面要加合適的量詞，像「一道」、「一顆」、「一張」。' },
      pick: [
        { id: 'ph1', img: 'ph-rainbow.png', before: '雨停了，天上出現', join: '', noun: '彩虹', ask: '天上出現什麼', look: '再看看圖片，天上有一條彎彎的彩色光。', options: ['一道', '一顆', '一張', '一把'], clue: '提示：彩虹用什麼量詞？', explain: '答案是「一道」，是「雨停了，天上出現一道彩虹」。' },
        { id: 'ph2', img: 'ph-one-star.png', before: '天上有', join: '', noun: '星星在閃', ask: '天上有什麼', look: '再看看圖片，天上有一個亮亮的光點。', options: ['一顆', '一道', '一張', '一把'], clue: '提示：星星用什麼量詞？', explain: '答案是「一顆」，是「天上有一顆星星在閃」。' },
        { id: 'ph3', img: 'ph-one-paper.png', before: '老師發給我', join: '', noun: '圖畫紙', ask: '老師發給我什麼', look: '再看看圖片，桌上有一片薄薄的白紙。', options: ['一張', '一顆', '一道', '一條'], clue: '提示：紙用什麼量詞？', explain: '答案是「一張」，是「老師發給我一張圖畫紙」。' },
        { id: 'ph4', img: 'ph-one-umbrella.png', before: '下雨了，我撐著', join: '', noun: '雨傘', ask: '我撐著什麼', look: '再看看圖片，小孩手上拿著一支傘。', options: ['一把', '一張', '一顆', '一道'], clue: '提示：傘用什麼量詞？', explain: '答案是「一把」，是「下雨了，我撐著一把雨傘」。' },
        { id: 'ph5', img: 'ph-one-fish.png', before: '貓咪叼著', join: '', noun: '小魚', ask: '貓咪叼著什麼', look: '再看看圖片，貓咪嘴裡有一隻細長的魚。', options: ['一條', '一張', '一把', '一顆'], clue: '提示：魚用什麼量詞？', explain: '答案是「一條」，是「貓咪叼著一條小魚」。' },
        { id: 'ph6', img: 'ph-one-flower.png', before: '妹妹頭上戴著', join: '', noun: '小紅花', ask: '妹妹頭上戴著什麼', look: '再看看圖片，妹妹頭上有一個紅色的花。', options: ['一朵', '一把', '一條', '一張'], clue: '提示：花用什麼量詞？', explain: '答案是「一朵」，是「妹妹頭上戴著一朵小紅花」。' }
      ],
      say: [],
      /* 第二個短語：怎麼樣的＋動作（課文的「心急的到處求救」） */
      phrase2: {
        intro: { example: '心急的求救', img: 'pq-hurry-help.png',
          parts: [{ text: '心急的', role: '心情或樣子' }, { text: '求救', role: '動作' }],
          explain: '在動作前面加上「○○的」，說出做動作時的心情或樣子，句子更生動。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-hurry-help.png', before: '找不到小狗，弟弟', join: '', noun: '請大家幫忙', ask: '弟弟怎麼請大家幫忙', look: '再看看圖片，弟弟皺著眉頭、跑來跑去。', options: ['心急的', '開心的', '小心的', '安靜的'], clue: '提示：很著急的樣子。', explain: '答案是「心急的」，完整的句子是「找不到小狗，弟弟心急的請大家幫忙」。' },
          { id: 'p2-pq2', img: 'pq-happy-laugh.png', before: '收到生日禮物，妹妹', join: '', noun: '笑了', ask: '妹妹怎麼笑', look: '再看看圖片，妹妹張大嘴巴，眼睛彎彎的。', options: ['開心的', '心急的', '小心的', '安靜的'], clue: '提示：很高興。', explain: '答案是「開心的」，完整的句子是「收到生日禮物，妹妹開心的笑了」。' },
          { id: 'p2-pq3', img: 'pq-careful-walk.png', before: '地板很滑，奶奶', join: '', noun: '走路', ask: '奶奶怎麼走路', look: '再看看圖片，奶奶扶著牆，慢慢的走。', options: ['小心的', '開心的', '心急的', '用力的'], clue: '提示：怕跌倒。', explain: '答案是「小心的」，完整的句子是「地板很滑，奶奶小心的走路」。' },
          { id: 'p2-pq4', img: 'pq-quiet-read.png', before: '在圖書館裡，大家', join: '', noun: '看書', ask: '大家怎麼看書', look: '再看看圖片，大家都不說話，專心看書。', options: ['安靜的', '用力的', '心急的', '開心的'], clue: '提示：沒有聲音。', explain: '答案是「安靜的」，完整的句子是「在圖書館裡，大家安靜的看書」。' },
          { id: 'p2-pq5', img: 'pq-pull-rope.png', before: '拔河比賽時，同學們', join: '', noun: '拉繩子', ask: '同學們怎麼拉繩子', look: '再看看圖片，同學們咬緊牙，身體往後倒。', options: ['用力的', '安靜的', '小心的', '開心的'], clue: '提示：使出全身的力氣。', explain: '答案是「用力的」，完整的句子是「拔河比賽時，同學們用力的拉繩子」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-hurry-help.png', parts: ['心急的', '求救'] },
          { id: 'pq2', img: 'pq-happy-laugh.png', parts: ['開心的', '笑'] },
          { id: 'pq3', img: 'pq-careful-walk.png', parts: ['小心的', '走路'] },
          { id: 'pq4', img: 'pq-quiet-read.png', parts: ['安靜的', '看書'] },
          { id: 'pq5', img: 'pq-pull-rope.png', parts: ['用力的', '拉繩子'] }
        ]
      },
      words: [
        { word: '拜託', meaning: '請別人幫忙。', img: 'please.png' },
        { word: '照顧', meaning: '關心、幫忙看著。', img: 'take-care.png' }
      ],
      choose: [
        { id: 'pw1', word: '拜託', options: ['拜託你幫我把門打開，好嗎？', '我拜託你，你一定要把我的書弄丟。'], clue: '提示：想一想，「拜託」是不是有禮貌的請人幫忙？', explain: '第一句用得對：有禮貌的請人幫忙。沒有人會拜託別人弄丟東西。' },
        { id: 'pw2', word: '照顧', options: ['哥哥在家照顧生病的妹妹。', '他把小貓丟在外面，好好的照顧牠。'], clue: '提示：想一想，「照顧」是不是關心、看著？', explain: '第一句用得對：哥哥關心妹妹。把小貓丟在外面，不是照顧。' }
      ],
      make: [
        { id: 'pm1', word: '拜託', clue: '提示：想想看，你會拜託誰幫什麼忙？', model: '我拜託同學借我一枝鉛筆。' },
        { id: 'pm2', word: '照顧', clue: '提示：想想看，你照顧過誰或什麼？', model: '我每天幫忙照顧陽台上的小盆栽。' }
      ]
    },
    pattern: [
      { key: 'yijiu', id: 'yj', title: '一……，就……', img: 'yijiu.png',
        meaning: '「一」後面說先做的動作，「就」後面說馬上接著做的動作。',
        examples: ['妹妹一聽到開門聲，就跑到門口看看。'],
        match: [
          { id: 'pt-yj-m1', img: 'pt-bell-run.png', front: '上課鐘聲一響，', options: ['同學們就回到座位。', '同學們就衝出教室。', '老師就回家睡覺了。'], clue: '提示：鐘聲響了，大家馬上做什麼？', explain: '答案是「同學們就回到座位」：說出馬上接著做的動作。' },
          { id: 'pt-yj-m2', img: 'pt-smell-food.png', front: '弟弟聞到香味，', options: ['就跑進廚房找東西吃。', '就回房間關上門睡覺。', '就把鼻子用力捏起來。'], clue: '提示：聞到香味，弟弟馬上做什麼？', explain: '答案是「就跑進廚房找東西吃」：說出馬上接著做的動作。' },
          { id: 'pt-yj-m3', img: 'pt-get-book.png', front: '哥哥拿到新的故事書，', options: ['就忍不住翻來看。', '故事書有封面。', '就很故事。'], clue: '提示：拿到書，哥哥馬上做什麼？', explain: '答案是「就忍不住翻來看」：說出馬上接著做的動作。' }
        ],
        conj: [
          { id: 'pt-yj-c1', full: '小狗一看到主人回家，就搖著尾巴跑過去。', img: 'pt-dog-owner.png', sentence: '小狗＿看到主人回家，＿搖著尾巴跑過去。', options: ['一……就……', '……於是……', '又……又……'], clue: '提示：先做一個動作，馬上接著另一個。數數看有幾個空格。', explain: '答案是「一……就……」：看到主人，馬上跑過去。' },
          { id: 'pt-yj-c2', full: '妹妹一躺到床上，就呼呼大睡。', img: 'pt-sleep-fast.png', sentence: '妹妹＿躺到床上，＿呼呼大睡。', options: ['一……就……', '……於是……', '又……又……'], clue: '提示：先做一個動作，馬上接著另一個。數數看有幾個空格。', explain: '答案是「一……就……」：躺到床上，馬上睡著。' },
          { id: 'pt-yj-c3', full: '同學一看到有人跌倒，就趕緊去告訴老師。', img: 'pt-help-fall.png', sentence: '同學＿看到有人跌倒，＿趕緊去告訴老師。', options: ['一……就……', '……於是……', '又……又……'], clue: '提示：先做一個動作，馬上接著另一個。數數看有幾個空格。', explain: '答案是「一……就……」：看到有人跌倒，馬上去告訴老師。' }
        ],
        half: [
          { id: 'pt-yj-h1', front: '我一回到家，', clue: '提示：回家後你馬上做什麼？記得要說「就」。', model: '就先去洗手。' },
          { id: 'pt-yj-h2', front: '小貓一聽到罐頭打開的聲音，', clue: '提示：小貓馬上做什麼？記得要說「就」。', model: '就飛快的跑過來。' }
        ],
        whole: [
          { id: 'pt-yj-w1', clue: '提示：用「一」說先做的動作，再用「就」說馬上接著的動作。', model: '爸爸一下班，就陪我去公園打球。' }
        ] },
      { key: 'yushi', id: 'ys', title: '……於是……', img: 'yushi.png',
        meaning: '先說發生了什麼事，再用「於是」說接著做的事。',
        examples: ['天黑了，於是我們打開電燈。'],
        match: [
          { id: 'pt-ys-m1', img: 'pt-cold-coat.png', front: '外面好冷，', options: ['於是我穿上外套。', '於是我脫下外套。', '於是太陽出來了。'], clue: '提示：覺得冷，接著做什麼？', explain: '答案是「於是我穿上外套」：說出接著做的事。' },
          { id: 'pt-ys-m2', img: 'pt-thirsty-water.png', front: '跑完步口好渴，', options: ['於是我喝了一大杯水。', '於是我再去跑了三大圈。', '於是我把水壺收起來。'], clue: '提示：口渴了，接著做什麼？', explain: '答案是「於是我喝了一大杯水」：說出接著做的事。' },
          { id: 'pt-ys-m3', img: 'pt-dirty-floor.png', front: '地板髒髒的，', options: ['於是我們拿拖把來拖地。', '於是我們在地板上畫圖。', '於是我們穿鞋子跳來跳去。'], clue: '提示：地板髒了，接著做什麼？', explain: '答案是「於是我們拿拖把來拖地」：說出接著做的事。' }
        ],
        conj: [
          { id: 'pt-ys-c1', full: '下雨了，於是我們在教室裡玩遊戲。', img: 'pt-rain-indoor.png', sentence: '下雨了，＿＿我們在教室裡玩遊戲。', options: ['……於是……', '一……就……', '又……又……'], clue: '提示：先說發生的事，再說接著做的事。數數看有幾個空格。', explain: '答案是「……於是……」：下雨了，接著在教室玩。' },
          { id: 'pt-ys-c2', full: '鉛筆斷了，於是我拿出削鉛筆機。', img: 'pt-broken-pencil.png', sentence: '鉛筆斷了，＿＿我拿出削鉛筆機。', options: ['……於是……', '一……就……', '又……又……'], clue: '提示：先說發生的事，再說接著做的事。數數看有幾個空格。', explain: '答案是「……於是……」：鉛筆斷了，接著去削。' },
          { id: 'pt-ys-c3', full: '小花枯了，於是妹妹趕快幫它澆水。', img: 'pt-dry-flower.png', sentence: '小花枯了，＿＿妹妹趕快幫它澆水。', options: ['……於是……', '一……就……', '又……又……'], clue: '提示：先說發生的事，再說接著做的事。數數看有幾個空格。', explain: '答案是「……於是……」：花枯了，接著去澆水。' }
        ],
        half: [
          { id: 'pt-ys-h1', front: '肚子好餓，', clue: '提示：接著你做什麼？記得要說「於是」。', model: '於是媽媽煮了麵給我吃。' },
          { id: 'pt-ys-h2', front: '我的鞋帶鬆了，', clue: '提示：接著你做什麼？記得要說「於是」。', model: '於是我蹲下來把它綁好。' }
        ],
        whole: [
          { id: 'pt-ys-w1', clue: '提示：先說發生了什麼事，再用「於是」說接著做的事。', model: '天氣好熱，於是我們去游泳。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'sound', name: '狀聲詞', meaning: '把聽到的聲音寫出來，讓人好像聽到了聲音。', example: '課文用注音寫出蛋殼破開時的聲音。',
          show: { sentence: '蛋殼喀啦一聲裂開了。', mark: ['喀啦'] },
          yesno: [
            { id: 'rh-so-y1', sentence: '小鳥啾啾啾的叫。', answer: true, mark: ['啾啾啾'], clue: '提示：這句話有沒有把聽到的聲音寫出來？', explain: '是狀聲詞：「啾啾啾」是小鳥的叫聲。' },
            { id: 'rh-so-y2', sentence: '小鳥在樹上叫。', answer: false, clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '不是狀聲詞：這句話沒有寫出聲音。' }
          ],
          pick: [
            { id: 'rh-so-p1', options: ['鴿子咕咕咕的叫。', '鴿子在叫。'], mark: ['咕咕咕'], clue: '提示：哪一句寫出了鴿子的叫聲？', explain: '「咕咕咕」是狀聲詞。' },
            { id: 'rh-so-p2', options: ['雨嘩啦嘩啦的下。', '雨下得很大。'], mark: ['嘩啦嘩啦'], clue: '提示：哪一句寫出了下雨的聲音？', explain: '「嘩啦嘩啦」是狀聲詞。' },
            { id: 'rh-so-p3', options: ['氣球啪的一聲破了。', '氣球破了。', '氣球是紅色的。'], mark: ['啪'], clue: '提示：哪一句寫出了氣球破掉的聲音？', explain: '「啪」是狀聲詞。' },
            { id: 'rh-so-p4', options: ['風呼呼的吹。', '風很大。', '今天有風。'], mark: ['呼呼'], clue: '提示：哪一句寫出了風的聲音？', explain: '「呼呼」是狀聲詞。' },
            { id: 'rh-so-p5', options: ['青蛙呱呱呱的唱歌。', '青蛙在池塘裡。', '青蛙是綠色的。', '我看到青蛙。'], mark: ['呱呱呱'], clue: '提示：哪一句寫出了青蛙的叫聲？', explain: '「呱呱呱」是狀聲詞。' },
            { id: 'rh-so-p6', options: ['肚子咕嚕咕嚕的叫。', '我肚子餓了。', '我想吃飯。', '晚餐很好吃。'], mark: ['咕嚕咕嚕'], clue: '提示：哪一句寫出了肚子的聲音？', explain: '「咕嚕咕嚕」是狀聲詞。' }
          ] },
        { key: 'personify', name: '擬人', meaning: '把動物、植物或東西寫得像人一樣，會說話、會做人才會做的事。', example: '課文裡的鴿子媽媽會拜託大家，小蜘蛛會看故事書，都像人一樣。',
          show: { sentence: '小蜘蛛開心的說：「我來幫忙！」', mark: ['開心的說'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '小鴿子對媽媽說謝謝。', answer: true, mark: ['說謝謝'], clue: '提示：鴿子會不會像人一樣說謝謝？', explain: '是擬人：鴿子不會說話，這句把牠寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '小鴿子在窩裡睡覺。', answer: false, clue: '提示：鴿子本來就會睡覺嗎？', explain: '不是擬人：鴿子本來就會睡覺。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['花兒笑著跟我打招呼。', '花兒開了。'], mark: ['笑著跟我打招呼'], clue: '提示：哪一句把花寫得像人一樣？', explain: '花不會笑、不會打招呼，這是擬人。' },
            { id: 'rh-pe-p2', options: ['小螞蟻背著書包去上學。', '小螞蟻在搬食物。'], mark: ['背著書包去上學'], clue: '提示：哪一句的螞蟻做了人才會做的事？', explain: '螞蟻不會背書包上學，這是擬人。' },
            { id: 'rh-pe-p3', options: ['月亮姐姐在天上看著我。', '月亮出來了。', '月亮很圓。'], mark: ['姐姐在天上看著我'], clue: '提示：哪一句把月亮寫得像人一樣？', explain: '把月亮當成姐姐，會看著人，這是擬人。' },
            { id: 'rh-pe-p4', options: ['大樹伸出手臂替我遮太陽。', '大樹長得很高。', '樹下很涼。'], mark: ['伸出手臂'], clue: '提示：哪一句把大樹寫得像人一樣？', explain: '大樹沒有手臂，這是擬人。' },
            { id: 'rh-pe-p5', options: ['風婆婆輕輕的唱著歌。', '今天有風。', '風吹得樹葉搖。', '我喜歡吹風。'], mark: ['婆婆輕輕的唱著歌'], clue: '提示：哪一句把風寫得像人一樣？', explain: '把風當成婆婆，會唱歌，這是擬人。' },
            { id: 'rh-pe-p6', options: ['小河一邊跑一邊哼著歌。', '小河在流。', '河水很清。', '河邊有石頭。'], mark: ['哼著歌'], clue: '提示：哪一句把小河寫得像人一樣？', explain: '小河不會哼歌，這是擬人。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '門鈴叮咚叮咚的響。', answer: '狀聲詞', mark: ['叮咚叮咚'], clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '答案是「狀聲詞」：「叮咚叮咚」是門鈴的聲音。' },
        { id: 'rh2', sentence: '蛋殼啵的一聲破開了。', answer: '狀聲詞', mark: ['啵'], clue: '提示：「啵」是什麼？', explain: '答案是「狀聲詞」：「啵」是蛋殼破開的聲音。' },
        { id: 'rh3', sentence: '小石頭害羞的躲在草叢裡。', answer: '擬人', clue: '提示：石頭會不會害羞？', explain: '答案是「擬人」：把石頭寫得像人一樣會害羞。' },
        { id: 'rh4', sentence: '太陽公公笑咪咪的起床了。', answer: '擬人', clue: '提示：太陽會不會像人一樣起床？', explain: '答案是「擬人」：把太陽寫得像人一樣。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E11 = d; }
})(this);

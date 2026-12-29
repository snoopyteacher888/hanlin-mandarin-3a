/* 四下（康軒）第 5 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['小玉、奶奶和精靈男孩', '一位老師', '一群小學生', '一位農夫'], paras: [2, 4], why: '書裡的主角是小玉，幫助她的是精靈男孩和奶奶。' },
      { id: 'wh-shi', key: '事', options: ['介紹《藍色小洋裝》這本書，寫出讀後的想法', '教大家怎麼畫畫', '比賽誰跑得快', '介紹怎麼種花'], paras: [1, 8], why: '這是一篇讀書報告，先介紹書，再說內容，最後寫心得。' },
      { id: 'wh-time', key: '時', options: ['老街踩街活動快要開始的時候', '過年的晚上', '暑假的海邊', '下雪的冬天'], paras: [2, 2], why: '故事從老街的遊行快要開始時說起。' },
      { id: 'wh-di', key: '地', options: ['三峽老街和附近的樹林', '動物園', '學校的操場', '月球'], paras: [2, 3], why: '小玉從老街跑到樹林裡，在那裡遇見精靈男孩。' },
      { id: 'wh-wu', key: '物', options: ['馬藍做的天然藍色染料和小洋裝', '一臺電腦', '一盒蛋糕', '一雙球鞋'], paras: [3, 4], why: '奶奶用馬藍做出染料，把白洋裝染成藍色。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['藍染古法用的是什麼做的染料？', '有沒有化學的東西？對身體好不好？'], why: '古法用馬藍這種植物，不加化學的東西，不會傷害環境，也不會讓人過敏，所以說是前人的智慧。' },
      qj: { think: ['報告的第一部分寫了書名、作者，這叫什麼？', '中間說故事，最後寫自己的想法，各叫什麼？'], why: '讀書報告先寫書的基本資料，再簡單說故事，最後寫自己讀完的感想。' }
    },
    talkChoices: {
      k1: { good: ['我讀了《小王子》，最喜歡狐狸，因為牠教小王子什麼是朋友。', '我讀了《三隻小豬》，最喜歡第三隻小豬，因為牠很聰明又勤勞。'], bad: ['我讀過《小王子》，那本書的封面是藍色的，放在書架上。', '我喜歡去圖書館，因為裡面很安靜，冷氣又涼，坐著很舒服。'], why: '題目要說書名、喜歡的角色和原因。「封面是藍色」沒有說角色；「冷氣又涼」沒有說讀了哪本書。' },
      k2: { good: ['我想染成淺藍色，因為看起來像天空，很舒服。', '我想染成粉紅色，因為那是我最喜歡的顏色。'], bad: ['我想染一件衣服，染好以後穿去學校給同學看。', '我今天穿紅色外套，是媽媽早上幫我拿出來的。'], why: '題目問想染什麼顏色、為什麼。「穿去學校給同學看」沒有說顏色；「今天穿紅色外套」不是想染的顏色。' }
    },
    hanzi: [
      { id: 'h-籍', combo: { layout: 'tb', parts: [['竹', 'm', '竹片'], ['耤', 's', '']] }, char: '籍', zhuyin: 'ㄐㄧˊ', radical: '竹', strokes: 20, words: ['書籍', '國籍'], say: '籍，國籍的籍', cloze: '國＿', img: 'books.png', options: ['籍', '藉', '借', '惜'], clue: '這個字的上面是竹字頭，下面是「耤」。', explain: '答案是「籍」；「藉」的上面是草字頭，「借」的左邊是人字旁，「惜」的左邊是豎心旁。', parts: ['竹', '耒', '昔'], story: '上面是竹字頭，很久以前的書是寫在竹片上的，下面念起來像「籍」。一本一本的書，就叫「書籍」。', sentence: '圖書館裡有好多書籍。', build: { layout: 'tb', show: ['？', '耤'], answer: '竹', options: ['竹', '艹', '雨', '宀'], clue: '想一想：古時候的書寫在什麼上面？上面放這個部首。' } },
      { id: 'h-繪', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['會', 's', '']] }, char: '繪', zhuyin: 'ㄏㄨㄟˋ', radical: '糸', strokes: 19, words: ['繪者', '繪畫'], say: '繪，繪畫的繪', cloze: '＿畫', img: 'illustrator.png', options: ['繪', '會', '燴', '檜'], clue: '這個字的左邊是糸字旁，右邊是「會」。', explain: '答案是「繪」；「會」的左邊沒有東西，「燴」的左邊是火字旁，「檜」的左邊是木字旁。', parts: ['糸', '會'], story: '左邊是糸字旁，和絲線、布有關，右邊的「會」念起來像「繪」。古時候人們在布上用顏色畫圖，所以畫畫也叫「繪畫」。', sentence: '妹妹很喜歡繪畫。', build: { layout: 'lr', show: ['？', '會'], answer: '糸', options: ['糸', '火', '木', '亻'], clue: '想一想：古時候在布上畫圖，布和什麼有關？左邊放這個部首。' } },
      { id: 'h-版', combo: { layout: 'lr', parts: [['片', 'm', '木片'], ['反', 's', '']] }, char: '版', zhuyin: 'ㄅㄢˇ', radical: '片', strokes: 8, words: ['出版', '版本'], say: '版，版本的版', cloze: '＿本', img: 'publish.png', options: ['版', '板', '坂', '飯'], clue: '這個字的左邊是「片」，右邊是「反」。', explain: '答案是「版」；「板」的左邊是木字旁，「坂」的左邊是土字旁，「飯」的左邊是食字旁。', parts: ['片', '反'], story: '左邊的「片」是薄薄的木頭，右邊的「反」念起來像「版」。古時候把字刻在木頭上來印書，所以印書叫「出版」。', sentence: '這本書出了新的版本。', build: { layout: 'lr', show: ['？', '反'], answer: '片', options: ['片', '木', '土', '食'], clue: '想一想：古時候刻字印書的薄木頭，左邊放哪一個部件？' } },
      { id: 'h-介', combo: { type: '會意字', pict: '上面是「人」，下面兩筆分開站著，像一個人站在兩邊的中間，所以有「在中間」的意思。' }, char: '介', zhuyin: 'ㄐㄧㄝˋ', radical: '人', strokes: 4, words: ['簡介', '介紹'], say: '介，介紹的介', cloze: '＿紹', img: 'summary.png', options: ['介', '今', '令', '分'], clue: '這個字的上面是人字頭，下面是一撇和一豎。', explain: '答案是「介」；「今」的下面是一點加橫折，「令」的下面像「卩」，「分」的上面是「八」。', parts: ['人', '丿', '丨'], story: '上面是人字頭，下面兩筆分開站著。站在兩邊的人中間，把大家連起來認識，就是「介紹」。', sentence: '老師請我向大家介紹自己。' },
      { id: 'h-峽', combo: { layout: 'lr', parts: [['山', 'm', '山'], ['夾', 's', '']] }, char: '峽', zhuyin: 'ㄒㄧㄚˊ', radical: '山', strokes: 10, words: ['三峽', '海峽'], say: '峽，海峽的峽', cloze: '海＿', img: 'sanxia.png', options: ['峽', '俠', '狹', '挾'], clue: '這個字的左邊是山字旁，右邊是「夾」。', explain: '答案是「峽」；「俠」的左邊是人字旁，「狹」的左邊是犬字旁，「挾」的左邊是提手旁。', parts: ['山', '夾'], story: '左邊是山字旁，右邊的「夾」是兩邊夾住。兩邊高高的山，夾著中間一條窄窄的水道，就是「峽」。', sentence: '臺灣和大陸中間隔著臺灣海峽。', build: { layout: 'lr', show: ['？', '夾'], answer: '山', options: ['山', '亻', '犭', '扌'], clue: '想一想：兩邊高高的，夾著中間的水，左邊放什麼部首？' } },
      { id: 'h-玉', combo: { type: '象形字', pict: '很久以前，這個字畫的是用繩子串起來的三塊美麗的石頭，後來加上一點，和「王」分開。' }, char: '玉', zhuyin: 'ㄩˋ', radical: '玉', strokes: 5, words: ['小玉', '玉石'], say: '玉，玉石的玉', cloze: '＿石', img: 'xiaoyu.png', options: ['玉', '王', '主', '五'], clue: '這個字長得像「王」，右下角多了一點。', explain: '答案是「玉」；「王」沒有點，「主」的點在上面，「五」是另一個字形。', parts: ['王', '丶'], story: '這個字像三塊美麗的石頭串在一起，加一點和「王」分開。光滑又漂亮的石頭，就是「玉」。', sentence: '奶奶戴著一個綠色的玉鐲子。' },
      { id: 'h-泣', combo: { layout: 'lr', parts: [['氵', 'm', '眼淚'], ['立', 's', '']] }, char: '泣', zhuyin: 'ㄑㄧˋ', radical: '水', strokes: 8, words: ['哭泣', '泣不成聲'], say: '泣，哭泣的泣', cloze: '哭＿', img: 'cry.png', options: ['泣', '拉', '粒', '位'], clue: '這個字的左邊是三點水，右邊是「立」。', explain: '答案是「泣」；「拉」的左邊是提手旁，「粒」的左邊是米字旁，「位」的左邊是人字旁。', parts: ['氵', '立'], story: '左邊是三點水，像眼淚，右邊是「立」。站著默默流眼淚、小聲的哭，就是「泣」。', sentence: '她一個人躲在角落哭泣。', build: { layout: 'lr', show: ['？', '立'], answer: '氵', options: ['氵', '扌', '米', '亻'], clue: '想一想：哭的時候會流眼淚，眼淚和什麼有關？左邊放這個部首。' } },
      { id: 'h-敏', combo: { layout: 'lr', parts: [['每', 's', ''], ['攵', 'm', '動作']] }, char: '敏', zhuyin: 'ㄇㄧㄣˇ', radical: '攴', strokes: 11, words: ['過敏', '靈敏'], say: '敏，靈敏的敏', cloze: '靈＿', img: 'allergy.png', options: ['敏', '每', '海', '梅'], clue: '這個字的左邊是「每」，右邊是反文旁。', explain: '答案是「敏」；「每」的右邊沒有東西，「海」的左邊是三點水，「梅」的左邊是木字旁。', parts: ['每', '攵'], story: '右邊的反文旁和動作有關。動作很快、感覺很靈，就是「敏」。身體對某些東西反應太強，就叫「過敏」。', sentence: '小狗的鼻子很靈敏。', build: { layout: 'lr', show: ['每', '？'], answer: '攵', options: ['攵', '力', '又', '頁'], clue: '想一想：和動作有關的部首，放在右邊是哪一個？' } },
      { id: 'h-癢', combo: { type: '形聲字', pict: '外面是病字旁「疒」，和身體不舒服有關；裡面的「養」念起來像這個字。' }, char: '癢', zhuyin: 'ㄧㄤˇ', radical: '疒', strokes: 20, words: ['發癢', '搔癢'], say: '癢，搔癢的癢', cloze: '搔＿', img: 'itchy.png', options: ['癢', '養', '氧', '洋'], clue: '這個字的外面是病字旁，裡面是「養」。', explain: '答案是「癢」；「養」的外面沒有病字旁，「氧」的外面是「气」，「洋」的左邊是三點水。', parts: ['疒', '養'], story: '外面是病字旁，和身體不舒服有關，裡面的「養」念起來像這個字。皮膚很想抓一抓的感覺，就是「癢」。', sentence: '被蚊子咬了，手臂好癢。' },
      { id: 'h-麥', combo: { type: '象形字', pict: '很久以前，這個字畫的是一株麥子，上面是長長的麥穗，下面像根和腳。' }, char: '麥', zhuyin: 'ㄇㄞˋ', radical: '麥', strokes: 11, words: ['麥芽糖', '小麥'], say: '麥，小麥的麥', cloze: '小＿', img: 'maltose.png', options: ['麥', '來', '賣', '夌'], clue: '這個字的上面是「來」，下面是「夂」。', explain: '答案是「麥」；「來」的下面沒有「夂」，「賣」的上面是「士」，「夌」的上面是「土」。', parts: ['來', '夂'], story: '上面的「來」本來就是畫一株穀物的樣子，下面像腳。可以磨成麵粉、做麵包的穀物，就是「麥」。', sentence: '麵包是用小麥做的。' },
      { id: 'h-封', combo: { layout: 'lr', parts: [['圭', 's', ''], ['寸', 'm', '手']] }, char: '封', zhuyin: 'ㄈㄥ', radical: '寸', strokes: 9, words: ['封面', '信封'], say: '封，信封的封', cloze: '信＿', img: 'book-cover.png', options: ['封', '對', '射', '討'], clue: '這個字的左邊是兩個「土」疊在一起，右邊是「寸」。', explain: '答案是「封」；「對」的左邊不一樣，「射」的左邊是「身」，「討」的左邊是言字旁。', parts: ['土', '土', '寸'], story: '左邊是兩個土，右邊的「寸」和手有關。用手把東西蓋起來、包起來，就是「封」。', sentence: '我把卡片放進信封裡。', build: { layout: 'lr', show: ['圭', '？'], answer: '寸', options: ['寸', '又', '攵', '力'], clue: '想一想：和手有關、小小的部首，右邊放哪一個？' } },
      { id: 'h-淺', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['戔', 's', '']] }, char: '淺', zhuyin: 'ㄑㄧㄢˇ', radical: '水', strokes: 11, words: ['深深淺淺', '淺色'], say: '淺，淺色的淺', cloze: '＿色', img: 'shades.png', options: ['淺', '錢', '踐', '賤'], clue: '這個字的左邊是三點水，右邊是「戔」。', explain: '答案是「淺」；「錢」的左邊是金字旁，「踐」的左邊是足字旁，「賤」的左邊是貝字旁。', parts: ['氵', '戔'], story: '左邊是三點水，右邊的「戔」有小小、少少的意思。水少少的、不深，就是「淺」；顏色淡淡的，也叫「淺」。', sentence: '我喜歡淺藍色的衣服。', build: { layout: 'lr', show: ['？', '戔'], answer: '氵', options: ['氵', '金', '足', '貝'], clue: '想一想：水不深叫什麼？左邊放這個部首。' } },
      { id: 'h-查', combo: { layout: 'tb', parts: [['木', 'm', '木'], ['旦', 's', '']] }, char: '查', zhuyin: 'ㄔㄚˊ', radical: '木', strokes: 9, words: ['查資料', '檢查'], say: '查，檢查的查', cloze: '檢＿', img: 'research.png', options: ['查', '杳', '香', '沓'], clue: '這個字的上面是「木」，下面是「旦」。', explain: '答案是「查」；「杳」的下面是「日」，「香」的上面是「禾」，「沓」的上面是「水」。', parts: ['木', '旦'], story: '上面是「木」，下面是「旦」。一樣一樣仔細的看，把答案找出來，就是「查」。', sentence: '醫生幫我檢查牙齒。', build: { layout: 'tb', show: ['？', '旦'], answer: '木', options: ['木', '禾', '水', '日'], clue: '想一想：這個字的上面是一棵樹的樣子，放哪一個？' } },
      { id: 'h-酵', combo: { layout: 'lr', parts: [['酉', 'm', '酒罈'], ['孝', 's', '']] }, char: '酵', zhuyin: 'ㄒㄧㄠˋ', radical: '酉', strokes: 14, words: ['發酵', '酵母'], say: '酵，酵母的酵', cloze: '＿母', img: 'ferment.png', options: ['酵', '孝', '教', '哮'], clue: '這個字的左邊是「酉」，右邊是「孝」。', explain: '答案是「酵」；「孝」的左邊沒有東西，「教」的右邊是反文旁，「哮」的左邊是口字旁。', parts: ['酉', '孝'], story: '左邊的「酉」像裝酒的罈子，和釀東西有關，右邊的「孝」念起來像這個字。食物慢慢起變化，就叫「發酵」。', sentence: '做麵包要加一點酵母。', build: { layout: 'lr', show: ['？', '孝'], answer: '酉', options: ['酉', '口', '攵', '木'], clue: '想一想：像裝酒的罈子、和釀東西有關的部首，左邊放哪一個？' } },
      { id: 'h-讚', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['贊', 's', '']] }, char: '讚', zhuyin: 'ㄗㄢˋ', radical: '言', strokes: 26, words: ['讚嘆', '稱讚'], say: '讚，稱讚的讚', cloze: '稱＿', img: 'amazed.png', options: ['讚', '贊', '攢', '鑽'], clue: '這個字的左邊是言字旁，右邊是「贊」。', explain: '答案是「讚」；「贊」的左邊沒有東西，「攢」的左邊是提手旁，「鑽」的左邊是金字旁。', parts: ['言', '贊'], story: '左邊是言字旁，和說話有關，右邊的「贊」念起來像這個字。說出好聽的話誇獎別人，就是「稱讚」。', sentence: '老師稱讚我的字寫得很漂亮。', build: { layout: 'lr', show: ['？', '贊'], answer: '言', options: ['言', '扌', '金', '口'], clue: '想一想：誇獎別人要開口說話，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-書籍', cloze: true, clozeOptions: ['書籍', '石頭', '玩具', '雨傘'], word: '書籍', meaning: '一本一本印好、可以閱讀的冊子的總稱。', example: '書店裡擺滿了各式各樣的＿＿。', img: 'books.png', options: ['書籍', '踩街', '發酵', '困境'] },
      { id: 'v-繪者', cloze: true, clozeOptions: ['繪者', '廚師', '司機', '醫生'], word: '繪者', meaning: '畫出書中圖畫的人。', example: '這本繪本的＿＿把小狗畫得好可愛。', img: 'illustrator.png', options: ['繪者', '小玉', '染料', '讚嘆'] },
      { id: 'v-出版', cloze: true, clozeOptions: ['出版', '洗澡', '吃飯', '睡覺'], word: '出版', meaning: '把寫好的文章印成書或雜誌，讓大家買來看。', example: '作家的新書下個月就要＿＿了。', img: 'publish.png', options: ['出版', '過敏', '封面', '體驗'] },
      { id: 'v-簡介', cloze: true, clozeOptions: ['簡介', '垃圾', '噪音', '灰塵'], word: '簡介', meaning: '用幾句話很快的說明大概內容。', example: '看了書背的＿＿，我就想把這本書借回家。', img: 'summary.png', options: ['簡介', '發癢', '渴望', '麥芽糖'] },
      { id: 'v-三峽', cloze: true, clozeOptions: ['三峽', '月球', '沙漠', '北極'], word: '三峽', meaning: '新北市的一個地方，有老街，以藍染出名。', example: '假日我們去＿＿老街，體驗藍染。', img: 'sanxia.png', options: ['三峽', '哭泣', '出版', '查資料'] },
      { id: 'v-小玉', cloze: true, clozeOptions: ['小玉', '小狗', '小鳥', '小魚'], word: '小玉', meaning: '故事的主角，穿上化學染的衣服會過敏的女孩。', example: '＿＿穿上藍色小洋裝，開心的去遊行。', img: 'xiaoyu.png', options: ['小玉', '繪者', '簡介', '深深淺淺'] },
      { id: 'v-踩街', cloze: true, clozeOptions: ['踩街', '睡覺', '洗碗', '寫字'], word: '踩街', meaning: '很多人打扮好，在馬路上一邊走一邊表演的活動。', example: '學校運動會前，全校師生一起去＿＿。', img: 'parade.png', options: ['踩街', '書籍', '封面', '發酵'] },
      { id: 'v-哭泣', cloze: true, clozeOptions: ['哭泣', '大笑', '唱歌', '跳舞'], word: '哭泣', meaning: '流著眼淚，傷心的掉淚。', example: '小貓不見了，妹妹難過得一直＿＿。', img: 'cry.png', options: ['哭泣', '讚嘆', '三峽', '染料'] },
      { id: 'v-過敏', cloze: true, clozeOptions: ['過敏', '長高', '開心', '跑步'], word: '過敏', meaning: '身體碰到某些東西，會發癢、起紅疹、不舒服。', example: '弟弟對花生＿＿，吃了身上會起紅疹。', img: 'allergy.png', options: ['過敏', '出版', '小玉', '困境'] },
      { id: 'v-發癢', cloze: true, clozeOptions: ['發癢', '發光', '發芽', '發財'], word: '發癢', meaning: '皮膚很想抓一抓的感覺。', example: '被蚊子叮了一口，腿上一直＿＿。', img: 'itchy.png', options: ['發癢', '簡介', '踩街', '體驗'] },
      { id: 'v-染料', cloze: true, clozeOptions: ['染料', '石頭', '鹽巴', '牛奶'], word: '染料', meaning: '可以讓布變成別的顏色的東西。', example: '把白布泡進藍色的＿＿，就變成藍布了。', img: 'dye.png', options: ['染料', '哭泣', '書籍', '渴望'] },
      { id: 'v-麥芽糖', cloze: true, clozeOptions: ['麥芽糖', '橡皮擦', '鉛筆盒', '洗髮精'], word: '麥芽糖', meaning: '用穀物做成，黏黏的、很甜的金黃色食物。', example: '老街的小販用竹筷捲起金黃色的＿＿＿。', img: 'maltose.png', options: ['麥芽糖', '深深淺淺', '查資料', '繪者'] },
      { id: 'v-封面', cloze: true, clozeOptions: ['封面', '地板', '屋頂', '窗戶'], word: '封面', meaning: '書最外層、一拿起來就先看到的那一頁。', example: '這本書的＿＿畫著一隻大鯨魚。', img: 'book-cover.png', options: ['封面', '過敏', '三峽', '讚嘆'] },
      { id: 'v-深深淺淺', cloze: true, clozeOptions: ['深深淺淺', '乾乾淨淨', '安安靜靜', '高高瘦瘦'], word: '深深淺淺', meaning: '顏色有濃有淡。', example: '春天的山上，有＿＿＿＿的綠。', img: 'shades.png', options: ['深深淺淺', '麥芽糖', '小玉', '發癢'] },
      { id: 'v-渴望', cloze: true, clozeOptions: ['渴望', '討厭', '忘記', '害怕'], word: '渴望', meaning: '心裡非常想要。', example: '他＿＿有一天能到國外看看。', img: 'longing.png', options: ['渴望', '染料', '出版', '踩街'] },
      { id: 'v-困境', cloze: true, clozeOptions: ['困境', '玩具', '點心', '花園'], word: '困境', meaning: '很難解決的情況。', example: '大家一起想辦法，終於走出了＿＿。', img: 'trouble.png', options: ['困境', '封面', '哭泣', '簡介'] },
      { id: 'v-查資料', cloze: true, clozeOptions: ['查資料', '睡午覺', '打電動', '吃點心'], word: '查資料', meaning: '翻書或上網，找出想知道的知識。', example: '寫報告以前，我先去圖書館＿＿＿。', img: 'research.png', options: ['查資料', '繪者', '過敏', '書籍'] },
      { id: 'v-發酵', cloze: true, clozeOptions: ['發酵', '結冰', '燒焦', '變乾'], word: '發酵', meaning: '食物因為小小的細菌作用，起了變化，像麵包會膨起來。', example: '麵團放了一個晚上，＿＿以後變得好大。', img: 'ferment.png', options: ['發酵', '小玉', '渴望', '三峽'] },
      { id: 'v-讚嘆', cloze: true, clozeOptions: ['讚嘆', '生氣', '抱怨', '嘆氣'], word: '讚嘆', meaning: '覺得太棒了，忍不住大聲說好。', example: '看到滿天的煙火，大家都忍不住＿＿。', img: 'amazed.png', options: ['讚嘆', '發癢', '染料', '困境'] },
      { id: 'v-體驗', cloze: true, clozeOptions: ['體驗', '放棄', '忘記', '遲到'], word: '體驗', meaning: '自己親身去做做看。', example: '暑假我去農場＿＿擠牛奶。', img: 'experience.png', options: ['體驗', '查資料', '封面', '哭泣'] }
    ],
    charwords: [
      { id: 'cw-籍', char: '籍', img: 'cw-passport.png', charMeaning: '書；登記的身分。', word: '國籍', meaning: '屬於哪一個國家的人。', example: '班上的新同學是日本＿＿。', options: ['國籍', '繪畫', '版本', '信封'] },
      { id: 'cw-繪', char: '繪', img: 'cw-painting.png', charMeaning: '畫畫。', word: '繪畫', meaning: '用筆和顏色畫出圖畫。', example: '姊姊參加＿＿比賽，得了第一名。', options: ['繪畫', '國籍', '檢查', '酵母'] },
      { id: 'cw-版', char: '版', img: 'cw-new-edition.png', charMeaning: '印書用的板子。', word: '版本', meaning: '同一本書不同時候印出來的樣子。', example: '這本字典有好幾個＿＿。', options: ['版本', '海峽', '靈敏', '淺色'] },
      { id: 'cw-介', char: '介', img: 'cw-introduce.png', charMeaning: '在中間，把兩邊連起來。', word: '介紹', meaning: '讓大家認識不知道的人或事。', example: '開學第一天，每個人都要自我＿＿。', options: ['介紹', '稱讚', '小麥', '玉石'] },
      { id: 'cw-峽', char: '峽', img: 'cw-strait.png', charMeaning: '兩山夾著的水道。', word: '海峽', meaning: '兩塊陸地中間窄窄的一片海。', example: '大船慢慢開過＿＿。', options: ['海峽', '版本', '搔癢', '介紹'] },
      { id: 'cw-玉', char: '玉', img: 'cw-jade.png', charMeaning: '光滑美麗的石頭。', word: '玉石', meaning: '光滑、有光澤、很珍貴的石頭。', example: '博物館裡展出一塊綠色的＿＿。', options: ['玉石', '信封', '酵母', '繪畫'] },
      { id: 'cw-泣', char: '泣', img: 'cw-sobbing.png', charMeaning: '小聲的哭。', word: '泣不成聲', meaning: '哭得很傷心，連話都說不出來。', example: '聽到小狗走了，她難過得＿＿＿＿。', options: ['泣不成聲', '深深淺淺', '麥芽糖', '查資料'] },
      { id: 'cw-敏', char: '敏', img: 'cw-dog-nose.png', charMeaning: '感覺很快、很靈。', word: '靈敏', meaning: '反應很快，一下子就能發現。', example: '小狗的鼻子很＿＿，聞得到很遠的味道。', options: ['靈敏', '淺色', '國籍', '稱讚'] },
      { id: 'cw-癢', char: '癢', img: 'cw-back-scratch.png', charMeaning: '皮膚想抓的感覺。', word: '搔癢', meaning: '用手輕輕抓，讓皮膚不再那麼難受。', example: '爺爺拿著不求人在背上＿＿。', options: ['搔癢', '檢查', '海峽', '小麥'] },
      { id: 'cw-麥', char: '麥', img: 'cw-wheat.png', charMeaning: '可以磨成粉的穀物。', word: '小麥', meaning: '可以磨成麵粉、做麵包的穀物。', example: '金黃色的＿＿田在風中搖來搖去。', options: ['小麥', '玉石', '版本', '靈敏'] },
      { id: 'cw-封', char: '封', img: 'cw-envelope.png', charMeaning: '包起來、蓋起來。', word: '信封', meaning: '裝信用的紙袋。', example: '我在＿＿上寫好地址，再貼上郵票。', options: ['信封', '介紹', '酵母', '海峽'] },
      { id: 'cw-淺', char: '淺', img: 'cw-light-blue.png', charMeaning: '不深；顏色淡。', word: '淺色', meaning: '顏色淡淡的。', example: '夏天穿＿＿的衣服比較涼快。', options: ['淺色', '繪畫', '搔癢', '國籍'] },
      { id: 'cw-查', char: '查', img: 'cw-dentist.png', charMeaning: '仔細看、找出來。', word: '檢查', meaning: '仔細的看看有沒有問題。', example: '交考卷前，要再＿＿一遍。', options: ['檢查', '小麥', '信封', '靈敏'] },
      { id: 'cw-酵', char: '酵', img: 'cw-yeast.png', charMeaning: '讓食物起變化的東西。', word: '酵母', meaning: '加在麵團裡，讓它膨起來的東西。', example: '做饅頭要加一點＿＿。', options: ['酵母', '淺色', '介紹', '玉石'] },
      { id: 'cw-讚', char: '讚', img: 'cw-praise.png', charMeaning: '誇獎。', word: '稱讚', meaning: '說好話誇獎別人。', example: '我幫忙打掃，媽媽＿＿我很能幹。', options: ['稱讚', '檢查', '版本', '搔癢'] }
    ],
    idioms: [
      { id: 'i-一介不取', situationImg: 'id-honest.png',
        anim: {
          fix: { s: { 3: [['in', 'police'], ['mv', 'wallet', [68, 66, 1200]], ['bow', 'kid']] } },
          bg: 'park', a: { kid: ['🧒', 30, 60, 15], wallet: ['👛', 60, 68, 12], police: ['👮', 75, 58, 15] },
          s: [['他在公園撿到一個錢包。', [['in', 'kid'], ['pop', 'wallet']]],
            ['錢包裡有很多錢，他一點也不拿。', [['shake', 'kid']]],
            ['他把錢包完整的交給警察。', [['in', 'police'], ['bow', 'kid']]]] },
        idiom: '一介不取', char: '介', meaning: '不是自己的東西，一點點也不拿，形容人很清白。', example: '這位村長一介不取，大家都很信任他。', situation: '他撿到裝了很多錢的錢包，一點也不拿，完整的交給警察。',
        fill: { options: ['撿到東西，他＿＿＿＿，馬上交給老師。', '他偷偷把別人的錢放進口袋，真是＿＿＿＿。'], clue: '提示：哪一句是說不是自己的東西一點也不拿？', explain: '第一句用得對：撿到東西馬上交出去。第二句偷拿別人的錢，正好相反。' } },
      { id: 'i-錦衣玉食', situationImg: 'id-rich-life.png',
        anim: { bg: 'home', a: { king: ['🤴', 35, 58, 16], cake: ['🎂', 65, 62, 12], gem: ['💎', 65, 32, 11] },
          s: [['王子住在大房子裡。', [['in', 'king']]],
            ['他穿著漂亮的衣服，戴著寶石。', [['pop', 'gem'], ['bob', 'king']]],
            ['每天都有吃不完的好東西。', [['pop', 'cake'], ['jump', 'king']]]] },
        idiom: '錦衣玉食', char: '玉', meaning: '穿漂亮的衣服、吃好吃的食物，形容生活很富裕。', example: '他從小錦衣玉食，從來沒有做過家事。', situation: '王子穿著漂亮的衣服，戴著寶石，每天都有吃不完的好東西。',
        fill: { options: ['故事裡的公主過著＿＿＿＿的生活，什麼都不缺。', '他家很窮，常常吃不飽，過著＿＿＿＿的日子。'], clue: '提示：哪一句是說生活很富裕？', explain: '第一句用得對：公主什麼都不缺。第二句吃不飽，正好相反。' } },
      { id: 'i-隔靴搔癢', situationImg: 'id-scratch-boot.png',
        anim: { bg: 'room', a: { kid: ['😣', 40, 58, 15], boot: ['🥾', 60, 72, 12] },
          s: [['他的腳好癢。', [['in', 'kid'], ['pop', 'boot']]],
            ['他沒有脫鞋，隔著靴子抓。', [['shake', 'boot']]],
            ['抓了半天，還是一樣癢。', [['wig', 'kid']]]] },
        idiom: '隔靴搔癢', char: '癢', meaning: '隔著靴子抓癢，比喻做事沒有抓到重點，沒有用。', example: '他只說「要加油」，卻不說怎麼做，真是隔靴搔癢。', situation: '他的腳好癢，卻隔著靴子抓，抓了半天還是一樣癢。',
        fill: { options: ['問題出在電線，你一直擦螢幕，簡直是＿＿＿＿。', '老師一下子就說中了重點，真是＿＿＿＿。'], clue: '提示：哪一句是說沒有抓到重點？', explain: '第一句用得對：問題在電線，擦螢幕沒有用。第二句說中重點，正好相反。' } },
      { id: 'i-故步自封', situationImg: 'id-stuck.png',
        anim: {
          fix: { s: { 1: [['in', 'k2'], ['pop', 'book'], ['in', 'kid']], 2: [['shake', 'kid']], 3: [['mv', 'k2', [112, 60, 1200]], ['bob', 'kid']] } },
          bg: 'school', a: { kid: ['🧒', 30, 60, 15], k2: ['👧', 60, 60, 15], book: ['📘', 75, 35, 11] },
          s: [['同學們都在學新的東西。', [['in', 'k2'], ['pop', 'book']]],
            ['他卻覺得自己已經很厲害了。', [['in', 'kid'], ['shake', 'kid']]],
            ['大家越走越前面，他還停在原地。', [['out', 'k2'], ['bob', 'kid']]]] },
        idiom: '故步自封', char: '封', meaning: '只走老路、不想進步，把自己關在原地。', example: '學習要一直進步，不能故步自封。', situation: '同學們都在學新東西，他卻覺得自己很厲害，一直停在原地。',
        fill: { options: ['他總說老方法最好，不肯學新東西，真是＿＿＿＿。', '她每天都學新的知識，一點也不＿＿＿＿。'], clue: '提示：哪一句是說只走老路、不想進步？', explain: '第一句用得對：他不肯學新東西。第二句每天學新知識，正好相反。' } },
      { id: 'i-深入淺出', situationImg: 'id-easy-explain.png',
        anim: { bg: 'school', a: { teacher: ['👩‍🏫', 30, 58, 16], board: ['🔭', 62, 38, 12], kid: ['🧒', 70, 65, 13] },
          s: [['老師要講很難的星星知識。', [['in', 'teacher'], ['pop', 'board']]],
            ['她用簡單的話和例子來說明。', [['bob', 'teacher']]],
            ['小朋友一聽就懂了。', [['in', 'kid'], ['jump', 'kid']]]] },
        idiom: '深入淺出', char: '淺', meaning: '把很難的道理，用簡單的話說清楚，讓人容易懂。', example: '這本科學書寫得深入淺出，小朋友也看得懂。', situation: '老師要講很難的星星知識，她用簡單的話和例子說明，小朋友一聽就懂。',
        fill: { options: ['老師上課＿＿＿＿，再難的題目大家都聽得懂。', '他說得又長又難，大家都聽不懂，一點也不＿＿＿＿。'], clue: '提示：哪一句是說把難的道理說得很好懂？', explain: '第一句用得對：大家都聽得懂。第二句大家聽不懂，正好相反。' } },
      { id: 'i-讚不絕口', situationImg: 'id-praise.png',
        anim: { bg: 'home', a: { mom: ['👩', 30, 58, 15], dish: ['🍲', 55, 62, 12], dad: ['👨', 75, 58, 15] },
          s: [['媽媽煮了一鍋湯。', [['in', 'mom'], ['pop', 'dish']]],
            ['爸爸喝了一口。', [['in', 'dad']]],
            ['他一直說：「好喝！太好喝了！」', [['jump', 'dad'], ['bob', 'mom']]]] },
        idiom: '讚不絕口', char: '讚', meaning: '一直不停的說好，稱讚個不停。', example: '吃了奶奶做的粽子，大家都讚不絕口。', situation: '媽媽煮了一鍋湯，爸爸喝了一口，一直說好喝，停不下來。',
        fill: { options: ['看了他的畫，大家都＿＿＿＿。', '這道菜太難吃了，大家都＿＿＿＿。'], clue: '提示：哪一句是說一直稱讚？', explain: '第一句用得對：大家都說畫得好。第二句菜很難吃，不會一直稱讚。' } }
    ],
    fix: [
      { id: 'fx-籍', char: '籍', wrong: '藉', sentence: '書架上排滿了書籍。', options: ['籍', '藉', '借'], clue: '這裡是說一本一本的書，想一想，哪一個字的上面是竹字頭？', explain: '要改成「籍」。一本一本的書是「書籍」；「藉」的上面是草字頭。' },
      { id: 'fx-繪', char: '繪', wrong: '會', sentence: '我參加了繪畫比賽。', options: ['繪', '會', '燴'], clue: '這裡是說畫畫，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「繪」。畫畫是「繪畫」；「會」是開會的會。' },
      { id: 'fx-版', char: '版', wrong: '板', sentence: '這本書是新的版本。', options: ['版', '板', '飯'], clue: '這裡是說印書，想一想，哪一個字的左邊是「片」？', explain: '要改成「版」。印出來的書是「版本」；「板」是木板的板。' },
      { id: 'fx-介', char: '介', wrong: '今', sentence: '請你介紹你的好朋友。', options: ['介', '今', '令'], clue: '這裡是說讓大家認識，想一想，哪一個字的下面是一撇和一豎？', explain: '要改成「介」。讓大家認識是「介紹」；「今」是今天的今。' },
      { id: 'fx-峽', char: '峽', wrong: '俠', sentence: '船慢慢開過海峽。', options: ['峽', '俠', '狹'], clue: '這裡是說兩塊陸地中間的海，想一想，哪一個字的左邊是山字旁？', explain: '要改成「峽」。兩塊陸地中間的海是「海峽」；「俠」是武俠的俠。' },
      { id: 'fx-玉', char: '玉', wrong: '王', sentence: '這塊綠色的玉好漂亮。', options: ['玉', '王', '主'], clue: '這裡是說美麗的石頭，想一想，哪一個字的右下角有一點？', explain: '要改成「玉」。美麗的石頭是「玉」；「王」是國王的王。' },
      { id: 'fx-泣', char: '泣', wrong: '拉', sentence: '小女孩在樹下哭泣。', options: ['泣', '拉', '粒'], clue: '這裡是說流眼淚，想一想，哪一個字的左邊是三點水？', explain: '要改成「泣」。流眼淚是「哭泣」；「拉」是拉門的拉。' },
      { id: 'fx-敏', char: '敏', wrong: '每', sentence: '他對灰塵過敏。', options: ['敏', '每', '梅'], clue: '這裡是說身體反應太強，想一想，哪一個字的右邊是反文旁？', explain: '要改成「敏」。身體反應太強是「過敏」；「每」是每天的每。' },
      { id: 'fx-癢', char: '癢', wrong: '養', sentence: '蚊子叮的地方好癢。', options: ['癢', '養', '洋'], clue: '這裡是說皮膚想抓，想一想，哪一個字的外面是病字旁？', explain: '要改成「癢」。皮膚想抓是「癢」；「養」是養小狗的養。' },
      { id: 'fx-麥', char: '麥', wrong: '來', sentence: '這塊麵包是用小麥做的。', options: ['麥', '來', '賣'], clue: '這裡是說一種穀物，想一想，哪一個字的下面有「夂」？', explain: '要改成「麥」。可以做麵包的穀物是「小麥」；「來」是過來的來。' },
      { id: 'fx-封', char: '封', wrong: '對', sentence: '請把信放進信封裡。', options: ['封', '對', '討'], clue: '這裡是說裝信的紙袋，想一想，哪一個字的左邊是兩個「土」？', explain: '要改成「封」。裝信的紙袋是「信封」；「對」是對不起的對。' },
      { id: 'fx-淺', char: '淺', wrong: '錢', sentence: '這條小溪的水很淺。', options: ['淺', '錢', '踐'], clue: '這裡是說水不深，想一想，哪一個字的左邊是三點水？', explain: '要改成「淺」。水不深是「淺」；「錢」是金錢的錢。' },
      { id: 'fx-查', char: '查', wrong: '香', sentence: '我上網查了一下。', options: ['查', '香', '杳'], clue: '這裡是說找資料，想一想，哪一個字的上面是「木」？', explain: '要改成「查」。找資料是「查」；「香」是香味的香。' },
      { id: 'fx-酵', char: '酵', wrong: '教', sentence: '麵團正在慢慢發酵。', options: ['酵', '教', '孝'], clue: '這裡是說麵團起變化，想一想，哪一個字的左邊是「酉」？', explain: '要改成「酵」。麵團起變化是「發酵」；「教」是教書的教。' },
      { id: 'fx-讚', char: '讚', wrong: '贊', sentence: '大家都稱讚他很勇敢。', options: ['讚', '贊', '鑽'], clue: '這裡是說誇獎別人，想一想，哪一個字的左邊是言字旁？', explain: '要改成「讚」。誇獎別人是「稱讚」；「贊」的左邊沒有言字旁。' }
    ],
    similar: [
      { id: 's1', meaning: '「出＿」是把書印出來，讓大家買來看。', sentence: '這本書明年要出＿。', frame: '出＿', options: ['版', '板'], answer: '版', clue: '提示：這個字的左邊是「片」。', explain: '答案是「版」；「板」是黑板的板，左邊是木字旁。' },
      { id: 's2', meaning: '「黑＿」是教室前面給老師用粉筆寫字的地方。', sentence: '老師在黑＿上寫字。', frame: '黑＿', options: ['板', '版'], answer: '板', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「板」；「版」是出版的版，左邊是「片」。' },
      { id: 's3', meaning: '「＿色」是顏色淡淡的、不深。', sentence: '她穿了一件＿色的裙子。', frame: '＿色', options: ['淺', '錢'], answer: '淺', clue: '提示：這個字的左邊是三點水。', explain: '答案是「淺」；「錢」是金錢的錢，左邊是金字旁。' },
      { id: 's4', meaning: '「零用＿」是爸媽給你、可以自己買小東西的費用。', sentence: '我把零用＿存起來。', frame: '零用＿', options: ['錢', '淺'], answer: '錢', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「錢」；「淺」是深淺的淺，左邊是三點水。' },
      { id: 's5', meaning: '「海＿」是兩塊陸地中間窄窄的一片海。', sentence: '大船慢慢開過海＿。', frame: '海＿', options: ['峽', '俠'], answer: '峽', clue: '提示：這個字的左邊是山字旁。', explain: '答案是「峽」；「俠」是武俠的俠，左邊是人字旁。' },
      { id: 's6', meaning: '「武＿」是武功高強、會幫助別人的人。', sentence: '故事裡的武＿打敗了壞人。', frame: '武＿', options: ['俠', '峽'], answer: '俠', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「俠」；「峽」是海峽的峽，左邊是山字旁。' },
      { id: 's7', meaning: '「稱＿」是說好話誇獎別人。', sentence: '老師稱＿我很用心。', frame: '稱＿', options: ['讚', '鑽'], answer: '讚', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「讚」；「鑽」是鑽石的鑽，左邊是金字旁。' },
      { id: 's8', meaning: '「＿石」是最硬、會閃閃發亮的寶物。', sentence: '皇冠上有一顆大＿石。', frame: '＿石', options: ['鑽', '讚'], answer: '鑽', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「鑽」；「讚」是稱讚的讚，左邊是言字旁。' },
      { id: 's9', meaning: '「發＿」是皮膚很想抓一抓。', sentence: '蚊子咬的地方一直發＿。', frame: '發＿', options: ['癢', '養'], answer: '癢', clue: '提示：這個字的外面是病字旁。', explain: '答案是「癢」；「養」是養小狗的養，外面沒有病字旁。' },
      { id: 's10', meaning: '「＿狗」是把小狗帶回家照顧。', sentence: '我很想＿狗。', frame: '＿狗', options: ['養', '癢'], answer: '養', clue: '提示：這個字的外面沒有病字旁。', explain: '答案是「養」；「癢」是發癢的癢，外面是病字旁。' },
      { id: 's11', meaning: '「信＿」是裝信用的紙袋。', sentence: '把卡片放進信＿裡。', frame: '信＿', options: ['封', '對'], answer: '封', clue: '提示：這個字的左邊是兩個「土」。', explain: '答案是「封」；「對」是對不起的對，左邊不一樣。' },
      { id: 's12', meaning: '「＿不起」是做錯事時說的道歉話。', sentence: '我撞到你了，＿不起！', frame: '＿不起', options: ['對', '封'], answer: '對', clue: '提示：這個字的左邊不是兩個「土」。', explain: '答案是「對」；「封」是信封的封，左邊是兩個「土」。' }
    ],
    listen: [
      { id: 'l1', text: '畫出書中圖畫的人。', answer: 0, options: [{ text: '繪者', img: 'illustrator.png' }, { text: '小玉', img: 'xiaoyu.png' }, { text: '簡介', img: 'summary.png' }, { text: '染料', img: 'dye.png' }] },
      { id: 'l2', text: '用幾句話很快的說明大概內容。', answer: 0, options: [{ text: '簡介', img: 'summary.png' }, { text: '封面', img: 'book-cover.png' }, { text: '出版', img: 'publish.png' }, { text: '困境', img: 'trouble.png' }] },
      { id: 'l3', text: '身體碰到某些東西，會發癢、起紅疹、不舒服。', answer: 0, options: [{ text: '過敏', img: 'allergy.png' }, { text: '哭泣', img: 'cry.png' }, { text: '踩街', img: 'parade.png' }, { text: '體驗', img: 'experience.png' }] },
      { id: 'l4', text: '可以讓布變成別的顏色的東西。', answer: 0, options: [{ text: '染料', img: 'dye.png' }, { text: '麥芽糖', img: 'maltose.png' }, { text: '書籍', img: 'books.png' }, { text: '讚嘆', img: 'amazed.png' }] },
      { id: 'l5', text: '顏色有濃有淡。', answer: 0, options: [{ text: '深深淺淺', img: 'shades.png' }, { text: '發癢', img: 'itchy.png' }, { text: '渴望', img: 'longing.png' }, { text: '三峽', img: 'sanxia.png' }] },
      { id: 'l6', text: '心裡非常想要。', answer: 0, options: [{ text: '渴望', img: 'longing.png' }, { text: '困境', img: 'trouble.png' }, { text: '查資料', img: 'research.png' }, { text: '繪者', img: 'illustrator.png' }] },
      { id: 'l7', text: '覺得太棒了，忍不住大聲說好。', answer: 0, options: [{ text: '讚嘆', img: 'amazed.png' }, { text: '哭泣', img: 'cry.png' }, { text: '發酵', img: 'ferment.png' }, { text: '封面', img: 'book-cover.png' }] },
      { id: 'l8', text: '自己親身去做做看。', answer: 0, options: [{ text: '體驗', img: 'experience.png' }, { text: '出版', img: 'publish.png' }, { text: '過敏', img: 'allergy.png' }, { text: '小玉', img: 'xiaoyu.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼樣（疊字）', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出它的樣子，說說看。',
      /* 短語一：AA 的＋什麼（課文的「濃濃的興趣」，這裡換成自己寫的例子） */
      intro: { example: '香香的麥芽糖', img: 'pl-maltose.png',
        parts: [{ text: '香香', role: '怎麼樣（疊字）' }, { text: '的' }, { text: '麥芽糖', role: '什麼' }],
        explain: '用兩個一樣的字說出怎麼樣，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pl-maltose.png', before: '', join: '的', noun: '麥芽糖', ask: '怎麼樣的麥芽糖', look: '再看看圖片，小朋友聞著麥芽糖，笑得好開心。', options: ['香香', '臭臭', '酸酸', '苦苦'], clue: '提示：麥芽糖聞起來怎麼樣？', explain: '答案是「香香」，是「香香的麥芽糖」。' },
        { id: 'ph2', img: 'pl-blue-sky.png', before: '', join: '的', noun: '天空', ask: '怎麼樣的天空', look: '再看看圖片，天空是一片藍色，沒有雲。', options: ['藍藍', '紅紅', '黑黑', '黃黃'], clue: '提示：看看天空是什麼顏色。', explain: '答案是「藍藍」，是「藍藍的天空」。' },
        { id: 'ph3', img: 'pl-big-flower.png', before: '', join: '的', noun: '花朵', ask: '怎麼樣的花朵', look: '再看看圖片，花朵開得好大一朵。', options: ['大大', '小小', '細細', '短短'], clue: '提示：這朵花很大。', explain: '答案是「大大」，是「大大的花朵」。' },
        { id: 'ph4', img: 'pl-soft-cloth.png', before: '', join: '的', noun: '布', ask: '怎麼樣的布', look: '再看看圖片，小貓躺在布上，好舒服。', options: ['軟軟', '硬硬', '刺刺', '尖尖'], clue: '提示：布摸起來很舒服、不硬。', explain: '答案是「軟軟」，是「軟軟的布」。' },
        { id: 'ph5', img: 'pl-hot-tea.png', before: '', join: '的', noun: '茶', ask: '怎麼樣的茶', look: '再看看圖片，茶杯冒著白白的熱氣。', options: ['熱熱', '冰冰', '涼涼', '冷冷'], clue: '提示：茶在冒熱氣。', explain: '答案是「熱熱」，是「熱熱的茶」。' },
        { id: 'ph6', img: 'pl-long-river.png', before: '', join: '的', noun: '小河', ask: '怎麼樣的小河', look: '再看看圖片，小河彎來彎去，流得好遠。', options: ['長長', '短短', '方方', '圓圓'], clue: '提示：小河流得好遠。', explain: '答案是「長長」，是「長長的小河」。' }
      ],
      say: [],
      /* 第二個短語：AABB＋的＋什麼（課文的「深深淺淺的藍」「大大小小的花」） */
      phrase2: {
        intro: { example: '大大小小的花', img: 'pq-flowers.png',
          parts: [{ text: '大大小小', role: '怎麼樣' }, { text: '的' }, { text: '花', role: '什麼' }],
          explain: '用兩組疊字說出怎麼樣，加上「的」，最後說是什麼東西。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-flowers.png', before: '', join: '的', noun: '花', ask: '怎麼樣的花', look: '再看看圖片，花有的很大，有的很小。', options: ['大大小小', '高高低低', '黑黑白白', '冷冷熱熱'], clue: '提示：花有大的也有小的。', explain: '答案是「大大小小」，完整的短語是「大大小小的花」。' },
          { id: 'p2-pq2', img: 'pq-blue-cloth.png', before: '', join: '的', noun: '藍', ask: '怎麼樣的藍', look: '再看看圖片，布上的藍色有的濃、有的淡。', options: ['深深淺淺', '乾乾淨淨', '熱熱鬧鬧', '安安靜靜'], clue: '提示：藍色有濃有淡。', explain: '答案是「深深淺淺」，完整的短語是「深深淺淺的藍」。' },
          { id: 'p2-pq3', img: 'pq-mountains.png', before: '', join: '的', noun: '山', ask: '怎麼樣的山', look: '再看看圖片，遠處的山有的高、有的矮。', options: ['高高低低', '大大小小', '圓圓扁扁', '紅紅綠綠'], clue: '提示：山有高的也有矮的。', explain: '答案是「高高低低」，完整的短語是「高高低低的山」。' },
          { id: 'p2-pq4', img: 'pq-old-street.png', before: '', join: '的', noun: '老街', ask: '怎麼樣的老街', look: '再看看圖片，老街上人好多，大家說說笑笑。', options: ['熱熱鬧鬧', '冷冷清清', '安安靜靜', '空空蕩蕩'], clue: '提示：老街上人很多、聲音很多。', explain: '答案是「熱熱鬧鬧」，完整的短語是「熱熱鬧鬧的老街」。' },
          { id: 'p2-pq5', img: 'pq-colorful-dress.png', before: '', join: '的', noun: '衣裳', ask: '怎麼樣的衣裳', look: '再看看圖片，衣服上有紅色也有綠色。', options: ['紅紅綠綠', '黑黑白白', '深深淺淺', '方方正正'], clue: '提示：看看衣服上有哪兩種顏色。', explain: '答案是「紅紅綠綠」，完整的短語是「紅紅綠綠的衣裳」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-flowers.png', parts: ['大大小小', '的', '花'] },
          { id: 'pq2', img: 'pq-blue-cloth.png', parts: ['深深淺淺', '的', '藍'] },
          { id: 'pq3', img: 'pq-mountains.png', parts: ['高高低低', '的', '山'] },
          { id: 'pq4', img: 'pq-old-street.png', parts: ['熱熱鬧鬧', '的', '老街'] },
          { id: 'pq5', img: 'pq-colorful-dress.png', parts: ['紅紅綠綠', '的', '衣裳'] }
        ]
      },
      words: [
        { word: '欣賞', meaning: '覺得很好、很喜歡，用心的看或聽。', img: 'admire.png' },
        { word: '智慧', meaning: '聰明、懂得很多，會想辦法解決問題。', img: 'wisdom.png' }
      ],
      choose: [
        { id: 'pw1', word: '欣賞', options: ['我很欣賞她勇敢的個性。', '我欣賞了一碗飯。'], clue: '提示：想一想，「欣賞」是不是覺得很好、很喜歡？', explain: '第一句用得對：喜歡她勇敢的個性。「欣賞了一碗飯」說不通。' },
        { id: 'pw2', word: '智慧', options: ['爺爺很有智慧，總能想出好辦法。', '我把智慧放進書包裡。'], clue: '提示：想一想，「智慧」是不是會想辦法的聰明？', explain: '第一句用得對：爺爺會想好辦法。智慧不能放進書包裡。' }
      ],
      make: [
        { id: 'pm1', word: '欣賞', clue: '提示：想想看，你欣賞誰？為什麼？', model: '我很欣賞哥哥，因為他每天都認真練球。' },
        { id: 'pm2', word: '智慧', clue: '提示：想想看，誰用聰明的辦法解決了問題？', model: '烏鴉用智慧把小石頭丟進瓶子裡，喝到了水。' }
      ]
    },
    pattern: [
      { key: 'bian', id: 'bn', title: '……，便……', img: 'bian.png',
        meaning: '先說發生了什麼事，再用「便」說出馬上接著做的事。',
        examples: ['弟弟寫完功課，便去公園玩。'],
        match: [
          { id: 'pt-bn-m1', img: 'pt-rain-umbrella.png', front: '看到天空下起雨，', options: ['媽媽便趕快收衣服。', '媽媽喜歡吃蘋果。', '桌上有一本書。'], clue: '提示：下雨了，媽媽馬上會做什麼？', explain: '答案是「媽媽便趕快收衣服」：先下雨，接著馬上收衣服。' },
          { id: 'pt-bn-m2', img: 'pt-bell.png', front: '下課鐘聲一響，', options: ['同學們便跑到操場玩。', '同學們穿藍色制服。', '老師今年三十歲。'], clue: '提示：鐘聲響了，同學們馬上做什麼？', explain: '答案是「同學們便跑到操場玩」：先打鐘，接著馬上去玩。' },
          { id: 'pt-bn-m3', img: 'pt-cry-hug.png', front: '奶奶聽到小孫子在哭，', options: ['便馬上過去抱抱他。', '便坐下看起電視。', '便出門去旅行了。'], clue: '提示：聽到孩子哭，奶奶接著會做什麼？', explain: '答案是「便馬上過去抱抱他」：聽到哭聲，接著就去安慰。' }
        ],
        conj: [
          { id: 'pt-bn-c1', full: '哥哥吃完早餐，便出門上學。', img: 'pt-go-school.png', sentence: '哥哥吃完早餐，＿出門上學。', options: ['……便……', '既……又……', '……反而……'], clue: '提示：先做一件事，馬上接著做下一件事。數數看有幾個空格。', explain: '答案是「……便……」：吃完早餐，接著就出門。' },
          { id: 'pt-bn-c2', full: '小狗看到主人回家，便搖著尾巴跑過去。', img: 'pt-dog-owner.png', sentence: '小狗看到主人回家，＿搖著尾巴跑過去。', options: ['……便……', '既……又……', '……反而……'], clue: '提示：先看到主人，馬上接著跑過去。數數看有幾個空格。', explain: '答案是「……便……」：看到主人，接著就跑過去。' },
          { id: 'pt-bn-c3', full: '我洗完澡，便上床睡覺。', img: 'pt-bedtime.png', sentence: '我洗完澡，＿上床睡覺。', options: ['……便……', '既……又……', '……反而……'], clue: '提示：先做一件事，馬上接著做下一件事。數數看有幾個空格。', explain: '答案是「……便……」：洗完澡，接著就去睡覺。' }
        ],
        half: [
          { id: 'pt-bn-h1', front: '爸爸一回到家，', clue: '提示：爸爸回家後，馬上會做什麼？記得要說「便」。', model: '便換上衣服去煮晚餐。' },
          { id: 'pt-bn-h2', front: '我看完這本故事書，', clue: '提示：看完書以後，你接著做什麼？記得要說「便」。', model: '便把它借給好朋友看。' }
        ],
        whole: [
          { id: 'pt-bn-w1', clue: '提示：先說發生了什麼事，再用「便」說出接著馬上做的事。', model: '妹妹聽到門鈴響，便跑去開門看看。' }
        ] },
      { key: 'jiyou', id: 'jy', title: '既……又……', img: 'jiyou.png',
        meaning: '用「既」和「又」，說出同一個人或東西同時有兩種樣子或感覺。',
        examples: ['這件藍色洋裝既漂亮又舒服。'],
        match: [
          { id: 'pt-jy-m1', img: 'pt-blue-dress.png', front: '這件藍色洋裝', options: ['既漂亮又舒服。', '放在櫃子裡。', '昨天買的。'], clue: '提示：這件洋裝同時有哪兩種好？', explain: '答案是「既漂亮又舒服」：洋裝同時有兩種好。' },
          { id: 'pt-jy-m2', img: 'pt-maltose-snack.png', front: '老街的麥芽糖', options: ['既香又甜。', '在三峽。', '一支二十元。'], clue: '提示：麥芽糖同時有哪兩種味道？', explain: '答案是「既香又甜」：同時有兩種好味道。' },
          { id: 'pt-jy-m3', img: 'pt-kind-grandma.png', front: '我的奶奶', options: ['既溫柔又能幹。', '住在鄉下。', '今年七十歲。'], clue: '提示：奶奶同時有哪兩種樣子？', explain: '答案是「既溫柔又能幹」：奶奶同時有兩種好。' }
        ],
        conj: [
          { id: 'pt-jy-c1', full: '藍染的衣服既環保又美麗。', img: 'pt-indigo-shirt.png', sentence: '藍染的衣服＿環保＿美麗。', options: ['既……又……', '……便……', '……反而……'], clue: '提示：衣服同時有兩種好。數數看有幾個空格。', explain: '答案是「既……又……」：藍染衣服既環保又美麗。' },
          { id: 'pt-jy-c2', full: '這座公園既乾淨又安靜。', img: 'pt-quiet-park.png', sentence: '這座公園＿乾淨＿安靜。', options: ['既……又……', '……便……', '……反而……'], clue: '提示：公園同時有兩種樣子。數數看有幾個空格。', explain: '答案是「既……又……」：公園既乾淨又安靜。' },
          { id: 'pt-jy-c3', full: '弟弟聽到這個消息，既驚訝又開心。', img: 'pt-surprise.png', sentence: '弟弟聽到這個消息，＿驚訝＿開心。', options: ['既……又……', '……便……', '……反而……'], clue: '提示：弟弟同時有兩種感覺。數數看有幾個空格。', explain: '答案是「既……又……」：弟弟既驚訝又開心。' }
        ],
        half: [
          { id: 'pt-jy-h1', front: '這本故事書', clue: '提示：這本書同時有哪兩種好？記得要說「既」和「又」。', model: '既有趣又好看。' },
          { id: 'pt-jy-h2', front: '剛出爐的麵包', clue: '提示：麵包同時有哪兩種感覺？記得要說「既」和「又」。', model: '既鬆軟又香甜。' }
        ],
        whole: [
          { id: 'pt-jy-w1', clue: '提示：先說是誰或什麼，再用「既」和「又」說出兩種樣子。', model: '我的好朋友既聰明又熱心。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把動物或東西寫得像人一樣，會吃東西、會說話、會想事情。', example: '課文說要讓染料「吃」麥芽糖，把染料寫得像人一樣會吃東西。',
          show: { sentence: '小草喝飽了雨水，開心的伸懶腰。', mark: ['喝飽了', '伸懶腰'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '花朵張開嘴巴，對著太陽微笑。', answer: true, mark: ['張開嘴巴', '微笑'], clue: '提示：花朵會不會像人一樣微笑？', explain: '是擬人：花不會笑，這句把花寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '花園裡開了很多花。', answer: false, clue: '提示：這句話有沒有把花寫得像人一樣？', explain: '不是擬人：這句只說花開了，沒有把花寫得像人。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['風姊姊輕輕的摸著我的臉。', '今天的風很大。'], mark: ['風姊姊', '輕輕的摸著'], clue: '提示：哪一句把風寫得像人一樣？', explain: '「風姊姊輕輕的摸著我的臉」是擬人：風像人一樣會摸臉。' },
            { id: 'rh-pe-p2', options: ['書包張大嘴巴，等著吃課本。', '書包裡有課本。'], mark: ['張大嘴巴', '等著吃'], clue: '提示：哪一句把書包寫得像人一樣？', explain: '「書包張大嘴巴，等著吃課本」是擬人：書包像人一樣會吃。' },
            { id: 'rh-pe-p3', options: ['月亮躲在雲後面偷看我。', '晚上的月亮很亮。', '月亮圓圓的。'], mark: ['躲在', '偷看'], clue: '提示：哪一句的月亮會做人才會做的事？', explain: '「月亮躲在雲後面偷看我」是擬人：月亮像人一樣會躲、會偷看。' },
            { id: 'rh-pe-p4', options: ['小樹在風中跳舞。', '小樹長高了。', '路邊有一棵小樹。'], mark: ['跳舞'], clue: '提示：哪一句把樹寫得像人一樣？', explain: '「小樹在風中跳舞」是擬人：樹像人一樣會跳舞。' },
            { id: 'rh-pe-p5', options: ['鬧鐘每天早上大聲叫我起床。', '鬧鐘放在桌上。', '鬧鐘是藍色的。', '我買了新鬧鐘。'], mark: ['大聲叫我'], clue: '提示：哪一句的鬧鐘像人一樣會叫人？', explain: '「鬧鐘每天早上大聲叫我起床」是擬人：鬧鐘像人一樣會叫人。' },
            { id: 'rh-pe-p6', options: ['白雲在天空中慢慢散步。', '天上有白雲。', '白雲白白的。', '今天沒有雲。'], mark: ['散步'], clue: '提示：哪一句把白雲寫得像人一樣？', explain: '「白雲在天空中慢慢散步」是擬人：白雲像人一樣會散步。' }
          ] },
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞重複說，讀起來有節奏。', example: '課文說「大大小小」的花、「深深淺淺」的藍，還有「濃濃」的興趣。',
          show: { sentence: '藍藍的天空下，有一朵朵白白的雲。', mark: ['藍藍', '一朵朵', '白白'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '布上染著一條條淡淡的藍。', answer: true, mark: ['一條條', '淡淡'], clue: '提示：找找看，有沒有同樣的字重複說？', explain: '是類疊：「一條條」、「淡淡」重複了字。' },
            { id: 'rh-rp-y2', sentence: '布上染了藍色。', answer: false, clue: '提示：仔細聽，有沒有同樣的字一直重複？', explain: '不是類疊：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['老街上熱熱鬧鬧的，好多人。', '老街上有很多人。'], mark: ['熱熱鬧鬧'], clue: '提示：哪一句有同樣的字重複說？', explain: '「熱熱鬧鬧」重複了字，是類疊。' },
            { id: 'rh-rp-p2', options: ['奶奶慢慢的攪著染料。', '奶奶在做染料。'], mark: ['慢慢'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「慢慢」重複了字，是類疊。' },
            { id: 'rh-rp-p3', options: ['一件件花衣裳掛在竹竿上。', '竹竿上掛著衣服。', '衣服像彩色的旗子。'], mark: ['一件件'], clue: '提示：哪一句有同樣的字重複說？', explain: '「一件件」重複了字，是類疊。' },
            { id: 'rh-rp-p4', options: ['小玉開開心心的去遊行。', '小玉去遊行。', '小玉笑得像花一樣。'], mark: ['開開心心'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「開開心心」重複了字，是類疊。' },
            { id: 'rh-rp-p5', options: ['麥芽糖黏黏的、甜甜的。', '我買了麥芽糖。', '麥芽糖很好吃。', '麥芽糖是金黃色。'], mark: ['黏黏的', '甜甜的'], clue: '提示：哪一句有同樣的字重複說？', explain: '「黏黏的」、「甜甜的」重複了字，是類疊。' },
            { id: 'rh-rp-p6', options: ['書架上的書高高低低排成一排。', '書架上有書。', '我在看書。', '這本書很好看。'], mark: ['高高低低'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「高高低低」重複了字，是類疊。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '布料泡在染缸裡，開心的喝著藍色的水。', answer: '擬人', mark: ['開心的喝著'], clue: '提示：布會不會像人一樣喝水？', explain: '答案是「擬人」：布像人一樣會喝水。' },
        { id: 'rh2', sentence: '小洋裝在風中開心的轉圈圈。', answer: '擬人', mark: ['開心的轉圈圈'], clue: '提示：洋裝有沒有做人才會做的事？', explain: '答案是「擬人」：洋裝像人一樣開心轉圈。' },
        { id: 'rh3', sentence: '一朵朵小花開滿了山坡。', answer: '類疊', mark: ['一朵朵'], clue: '提示：找找看，有沒有同樣的字重複說？', explain: '答案是「類疊」：「一朵朵」重複了字。' },
        { id: 'rh4', sentence: '大家高高興興的穿上新衣服。', answer: '類疊', mark: ['高高興興'], clue: '提示：仔細聽，有沒有重複的字，讀起來很有節奏？', explain: '答案是「類疊」：「高高興興」重複了字。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S05 = d; }
})(this);

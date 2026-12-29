/* 三下第 9 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['中國、日本、韓國吃飯的人', '小綠人和小紅人', '小新和媽媽', '飛行員和小王子'], paras: [3, 5], why: '課文說到中國人、日本人、韓國人吃飯的習慣不同，用的筷子也不同。' },
      { id: 'wh-shi', key: '事', options: ['比較各式筷子，和免洗筷、環保筷', '比賽誰吃得最快', '學做一道韓國菜', '到日本去旅行'], paras: [2, 8], why: '課文先比較中式、日式、韓式筷子，再比較免洗筷和環保筷。' },
      { id: 'wh-time', key: '時', options: ['每天吃飯的時候', '過年的晚上', '下課的時候', '很久很久以前'], paras: [1, 1], why: '謎語說，筷子是每天吃飯都會用到的東西。' },
      { id: 'wh-di', key: '地', options: ['餐桌上', '操場上', '馬路口', '山頂上'], paras: [3, 4], why: '大家圍著餐桌吃飯，飯菜和筷子都在餐桌上。' },
      { id: 'wh-wu', key: '物', options: ['筷子', '湯匙', '叉子', '碗'], paras: [1, 9], why: '整篇都在介紹筷子。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qi: 'extract', qh: 'interpret', qj: 'interpret',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qh: { think: ['自備環保筷，吃的時候會不會擔心不乾淨？', '環保筷可以一直用，對地球有什麼好處？'], why: '一件事得到兩種好處叫「一舉兩得」：自備環保筷，吃得安心，又能保護環境。' },
      qj: { think: ['筷子是不是每天都看得到、很普通的東西？', '讀完課文，你知道了筷子的哪些學問？'], why: '筷子看起來很平凡，可是長短、形狀都有道理，所以作者說平凡的東西，背後也大有學問。' }
    },
    talkChoices: {
      k1: { good: ['我家用木頭筷子，我喜歡它拿起來不會滑。', '我家用不鏽鋼筷子，我喜歡它很好洗。'], bad: ['我家吃飯用筷子，每個人都有自己一雙。', '我喜歡媽媽煮的湯，因為喝起來很香很暖。'], why: '題目問什麼筷子、喜歡哪裡。「每個人都有自己一雙」沒有說是哪一種筷子；「媽媽煮的湯」和筷子沒有關係。' },
      k2: { good: ['我會用環保筷，因為不會製造垃圾。', '我會用環保筷，因為比較乾淨安心。'], bad: ['我會用免洗筷，用完就丟進垃圾桶。', '我喜歡外帶便當，因為可以回家吃。'], why: '題目問用哪種筷子、為什麼。「用完就丟」沒有說為什麼選它；「喜歡外帶便當」沒有說用哪種筷子。' }
    },
    hanzi: [
      { id: 'h-湯', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['昜', 's', '']] }, char: '湯', zhuyin: 'ㄊㄤ', radical: '水', strokes: 12, words: ['喝湯', '湯圓'], say: '湯，湯圓的湯', cloze: '＿圓', img: 'drink-soup.png', options: ['湯', '腸', '場', '陽'], clue: '這個字的左邊是三點水，右邊是「昜」。', explain: '答案是「湯」；「腸」的左邊是肉字旁，「場」的左邊是土字旁，「陽」的左邊是「阝」。', parts: ['氵', '昜'], story: '左邊是三點水，和水有關，右邊的「昜」念起來像「湯」。把菜和肉放進熱水裡煮，煮出來的水就是「湯」。', sentence: '冬至要吃湯圓。', build: { layout: 'lr', show: ['？', '昜'], answer: '氵', options: ['氵', '月', '土', '阝'], clue: '想一想：熱熱的湯是喝的，和什麼有關？左邊放這個部首。' } },
      { id: 'h-筷', combo: { layout: 'tb', parts: [['⺮', 'm', '竹子'], ['快', 's', '']] }, char: '筷', zhuyin: 'ㄎㄨㄞˋ', radical: '竹', strokes: 13, words: ['筷子', '公筷'], say: '筷，筷子的筷', cloze: '公＿', img: 'chopsticks.png', options: ['筷', '快', '塊', '管'], clue: '這個字的上面是竹字頭，下面是「快」。', explain: '答案是「筷」；「快」的上面沒有竹字頭，「塊」的左邊是土字旁，「管」的下面是「官」。', parts: ['⺮', '快'], story: '上面是竹字頭，很久以前用竹子做，下面的「快」念起來像「筷」。用竹子做成、夾菜很快的兩根棒子，就是「筷」。', sentence: '吃火鍋要用公筷夾菜。', build: { layout: 'tb', show: ['？', '快'], answer: '⺮', options: ['⺮', '艹', '雨', '宀'], clue: '想一想：很久以前，筷子是用什麼做的？上面放這個部首。' } },
      { id: 'h-慣', combo: { layout: 'lr', parts: [['忄', 'm', '心'], ['貫', 's', '']] }, char: '慣', zhuyin: 'ㄍㄨㄢˋ', radical: '心', strokes: 14, words: ['習慣', '吃慣'], say: '慣，習慣的慣', cloze: '吃＿', img: 'habit.png', options: ['慣', '貫', '實', '賞'], clue: '這個字的左邊是豎心旁，右邊是「貫」。', explain: '答案是「慣」；「貫」沒有豎心旁，「實」的上面是寶蓋頭，「賞」的上面是「尚」。', parts: ['忄', '貫'], story: '左邊是豎心旁，和心有關，右邊的「貫」念起來像「慣」。同一件事做了很多次，心裡覺得很自然，就是「慣」。', sentence: '奶奶吃慣了家鄉菜。', build: { layout: 'lr', show: ['？', '貫'], answer: '忄', options: ['忄', '扌', '亻', '氵'], clue: '想一想：習慣是心裡自然會做的事，左邊放什麼部首？' } },
      { id: 'h-較', combo: { layout: 'lr', parts: [['車', 'm', '車子'], ['交', 's', '']] }, char: '較', zhuyin: 'ㄐㄧㄠˋ', radical: '車', strokes: 13, words: ['比較', '計較'], say: '較，計較的較', cloze: '計＿', img: 'compare.png', options: ['較', '校', '咬', '效'], clue: '這個字的左邊是車字旁，右邊是「交」。', explain: '答案是「較」；「校」的左邊是木字旁，「咬」的左邊是口字旁，「效」的右邊是「攵」。', parts: ['車', '交'], story: '左邊是車字旁，右邊的「交」念起來有點像「較」。兩輛車放在一起比一比，看看哪一輛比較好，就是「較」。', sentence: '他很大方，從不跟人計較。', build: { layout: 'lr', show: ['？', '交'], answer: '車', options: ['車', '木', '口', '攵'], clue: '想一想：很久以前，這個字和有輪子的交通工具有關，左邊放什麼部首？' } },
      { id: 'h-圍', combo: { type: '形聲字', pict: '外面是大大的方框，把東西圍起來，裡面的「韋」念起來像「圍」。' }, char: '圍', zhuyin: 'ㄨㄟˊ', radical: '囗', strokes: 12, words: ['圍', '圍巾'], say: '圍，圍巾的圍', cloze: '＿巾', img: 'round-table.png', options: ['圍', '偉', '衛', '違'], clue: '這個字的外面是一個大方框，裡面是「韋」。', explain: '答案是「圍」；「偉」的左邊是單人旁，「衛」的兩邊是「行」，「違」的左下方是辵字旁。', parts: ['囗', '韋'], story: '外面的大方框像一道牆，裡面的「韋」念起來像「圍」。用牆把四周繞起來，或是大家繞成一圈，就是「圍」。', sentence: '天氣冷，記得戴上圍巾。' },
      { id: 'h-餐', combo: { type: '形聲字', pict: '下面是「食」，和吃東西有關，上面的「歺」和「又」合起來念起來有點像「餐」。坐下來吃一頓飯，就是「餐」。' }, char: '餐', zhuyin: 'ㄘㄢ', radical: '食', strokes: 16, words: ['用餐', '早餐'], say: '餐，早餐的餐', cloze: '早＿', img: 'eat-meal.png', options: ['餐', '餅', '飯', '粲'], clue: '這個字的下面是「食」，上面是「歺」和「又」。', explain: '答案是「餐」；「餅」和「飯」的「食」在左邊，「粲」的下面是「米」。', parts: ['歺', '又', '食'], story: '下面是「食」，和吃東西有關。早上吃一頓、中午吃一頓、晚上吃一頓，每一頓飯就是一「餐」。', sentence: '早餐要吃得營養。' },
      { id: 'h-套', combo: { type: '會意字', pict: '上面是「大」，下面像「長」。又大又長的東西包在外面，就是「套」，像外套、手套。' }, char: '套', zhuyin: 'ㄊㄠˋ', radical: '大', strokes: 10, words: ['套餐', '手套'], say: '套，手套的套', cloze: '手＿', img: 'set-meal.png', options: ['套', '奪', '奮', '長'], clue: '這個字的上面是「大」，下面像「長」。', explain: '答案是「套」；「奪」的下面是「寸」，「奮」的下面是「田」，「長」的上面沒有「大」。', parts: ['大', '镸'], story: '上面是「大」，下面像「長」。又大又長的東西包在外面，就是「套」；好幾樣東西配成一組，也叫一「套」。', sentence: '冬天騎車要戴手套。' },
      { id: 'h-扁', combo: { type: '會意字', pict: '上面是「戶」，像一扇門，下面是「冊」，像一片片竹片。掛在門上又薄又平的木板，就是「扁」。' }, char: '扁', zhuyin: 'ㄅㄧㄢˇ', radical: '戶', strokes: 9, words: ['扁平', '壓扁'], say: '扁，壓扁的扁', cloze: '壓＿', img: 'flat-sticks.png', options: ['扁', '篇', '偏', '編'], clue: '這個字的上面是「戶」，下面是「冊」，旁邊沒有別的部首。', explain: '答案是「扁」；「篇」的上面多了竹字頭，「偏」的左邊多了單人旁，「編」的左邊多了糸字旁。', parts: ['戶', '冊'], story: '上面是「戶」，像一扇門，下面是「冊」，像一片片薄薄的竹片。又薄又平的樣子，就是「扁」。', sentence: '紙盒被壓扁了。' },
      { id: 'h-廚', combo: { type: '形聲字', pict: '外面是「广」，像一間房子，裡面的「尌」念起來有點像「廚」。在房子裡煮飯做菜的地方，就是「廚」。' }, char: '廚', zhuyin: 'ㄔㄨˊ', radical: '广', strokes: 15, words: ['廚房', '大廚'], say: '廚，大廚的廚', cloze: '大＿', img: 'kitchen.png', options: ['廚', '樹', '櫥', '座'], clue: '這個字的外面是「广」，裡面是「尌」。', explain: '答案是「廚」；「樹」的外面沒有「广」，「櫥」的左邊多了木字旁，「座」的裡面是「坐」。', parts: ['广', '尌'], story: '外面是「广」，像一間房子，裡面的「尌」念起來有點像「廚」。家裡煮飯做菜的那個房間，就是「廚房」。', sentence: '飯店的大廚煮了一桌好菜。' },
      { id: 'h-煮', combo: { layout: 'tb', parts: [['者', 's', ''], ['灬', 'm', '火']] }, char: '煮', zhuyin: 'ㄓㄨˇ', radical: '火', strokes: 12, words: ['煮飯', '煮麵'], say: '煮，煮麵的煮', cloze: '＿麵', img: 'cook-rice.png', options: ['煮', '者', '著', '熱'], clue: '這個字的上面是「者」，下面是四點火。', explain: '答案是「煮」；「者」的下面沒有四點火，「著」的上面是草字頭，「熱」的上面是「埶」。', parts: ['者', '灬'], story: '上面的「者」念起來像「煮」，下面的四點是火。把食物放在火上燒熟，就是「煮」。', sentence: '爸爸在廚房煮麵。', build: { layout: 'tb', show: ['者', '？'], answer: '灬', options: ['灬', '日', '心', '木'], clue: '想一想：把食物燒熟要用火，下面放什麼部首？' } },
      { id: 'h-端', combo: { layout: 'lr', parts: [['立', 'm', '站立'], ['耑', 's', '']] }, char: '端', zhuyin: 'ㄉㄨㄢ', radical: '立', strokes: 14, words: ['端', '端正'], say: '端，端正的端', cloze: '＿正', img: 'carry-tray.png', options: ['端', '喘', '瑞', '湍'], clue: '這個字的左邊是「立」，右邊是「耑」。', explain: '答案是「端」；「喘」的左邊是口字旁，「瑞」的左邊是「王」，「湍」的左邊是三點水。', parts: ['立', '耑'], story: '左邊是「立」，站得直直的，右邊的「耑」念起來像「端」。站得正、坐得直，就是「端正」；用手平平的拿著，也叫「端」。', sentence: '寫字時要坐得端正。', build: { layout: 'lr', show: ['？', '耑'], answer: '立', options: ['立', '口', '王', '氵'], clue: '想一想：站得直直的樣子，左邊放什麼部首？' } },
      { id: 'h-免', combo: { type: '象形字', pict: '很久以前，「免」像一個人戴著帽子的樣子。後來借來說「不用、去掉」，像免費、免洗。' }, char: '免', zhuyin: 'ㄇㄧㄢˇ', radical: '儿', strokes: 7, words: ['免洗筷', '免費'], say: '免，免費的免', cloze: '＿費', img: 'disposable.png', options: ['免', '兔', '勉', '晚'], clue: '這個字的右下方沒有一點，旁邊也沒有別的部首。', explain: '答案是「免」；「兔」的右下方多了一點，「勉」的右邊多了「力」，「晚」的左邊多了「日」。', parts: ['免'], story: '很久以前，「免」像一個人戴著帽子。後來借來說「不用、去掉」：不用付錢是免費，不用洗是免洗。', sentence: '這場表演可以免費參觀。' },
      { id: 'h-取', combo: { layout: 'lr', parts: [['耳', 's', ''], ['又', 'm', '手']] }, char: '取', zhuyin: 'ㄑㄩˇ', radical: '又', strokes: 8, words: ['取得', '領取'], say: '取，領取的取', cloze: '領＿', img: 'get-it.png', options: ['取', '娶', '趣', '最'], clue: '這個字的左邊是「耳」，右邊是「又」。', explain: '答案是「取」；「娶」的下面多了「女」，「趣」的左邊是「走」，「最」的上面多了「日」。', parts: ['耳', '又'], story: '左邊是「耳」，右邊的「又」像一隻手。用手去拿，就是「取」。', sentence: '請到櫃臺領取包裹。', build: { layout: 'lr', show: ['耳', '？'], answer: '又', options: ['又', '女', '走', '日'], clue: '想一想：用手去拿東西，右邊放像一隻手的字。' } },
      { id: 'h-垃', combo: { layout: 'lr', parts: [['土', 'm', '泥土'], ['立', 's', '']] }, char: '垃', zhuyin: 'ㄌㄜˋ', radical: '土', strokes: 8, words: ['垃圾', '垃圾桶'], say: '垃，垃圾的垃', cloze: '＿圾桶', img: 'trash.png', options: ['垃', '位', '拉', '粒'], clue: '這個字的左邊是土字旁，右邊是「立」。', explain: '答案是「垃」；「位」的左邊是單人旁，「拉」的左邊是提手旁，「粒」的左邊是米字旁。', parts: ['土', '立'], story: '左邊是土字旁，右邊是「立」。掃起來的沙子、髒東西，要丟掉的，就是「垃圾」。', sentence: '吃完的紙盒要丟進垃圾桶。', build: { layout: 'lr', show: ['？', '立'], answer: '土', options: ['土', '亻', '扌', '米'], clue: '想一想：掃起來的髒東西裡有沙子和泥巴，左邊放什麼部首？' } },
      { id: 'h-圾', combo: { layout: 'lr', parts: [['土', 'm', '泥土'], ['及', 's', '']] }, char: '圾', zhuyin: 'ㄙㄜˋ', radical: '土', strokes: 7, words: ['垃圾', '垃圾車'], say: '圾，垃圾的圾', cloze: '垃＿車', img: 'trash.png', options: ['圾', '及', '級', '極'], clue: '這個字的左邊是土字旁，右邊是「及」。', explain: '答案是「圾」；「及」沒有土字旁，「級」的左邊是糸字旁，「極」的左邊是木字旁。', parts: ['土', '及'], story: '左邊是土字旁，右邊的「及」念起來有點像「圾」。「垃」和「圾」要一起用，就是要丟掉的「垃圾」。', sentence: '垃圾車的音樂響了。', build: { layout: 'lr', show: ['？', '及'], answer: '土', options: ['土', '糸', '木', '扌'], clue: '想一想：和「垃」一樣，左邊放什麼部首？' } },
      { id: 'h-化', combo: { type: '會意字', pict: '左邊是一個站著的人，右邊是一個倒過來的人。人從站著變成倒下，就是改變的「化」。' }, char: '化', zhuyin: 'ㄏㄨㄚˋ', radical: '匕', strokes: 4, words: ['化學', '變化'], say: '化，變化的化', cloze: '變＿', img: 'chemical.png', options: ['化', '花', '代', '比'], clue: '這個字的左邊是單人旁，右邊是「匕」，上面沒有草字頭。', explain: '答案是「化」；「花」的上面多了草字頭，「代」的右邊是「弋」，「比」是兩個「匕」。', parts: ['亻', '匕'], story: '左邊是一個站著的人，右邊是一個倒過來的人。從這個樣子變成那個樣子，就是「化」。', sentence: '這幾天天氣的變化好大。' },
      { id: 'h-舉', combo: { type: '形聲字', pict: '下面是「手」，上面像好幾隻手一起把東西抬起來。把東西往上抬高，就是「舉」。' }, char: '舉', zhuyin: 'ㄐㄩˇ', radical: '臼', strokes: 17, words: ['一舉兩得', '舉手'], say: '舉，舉手的舉', cloze: '＿手', img: 'two-gains.png', options: ['舉', '與', '譽', '興'], clue: '這個字的下面是「手」。', explain: '答案是「舉」，下面是「手」；「與」的下面沒有手，「譽」的下面是「言」，「興」的下面是「八」。', parts: ['與', '手'], story: '下面是「手」，上面像好幾隻手一起用力。把東西往上抬高，就是「舉」；做一件事、一個動作，也叫「一舉」。', sentence: '知道答案的人請舉手。' }
    ],
    vocab: [
      { id: 'v-謎底', word: '謎底', meaning: '謎語的答案。', example: '大家猜了好久，終於猜出＿＿了。', img: 'riddle-answer.png', options: ['謎底', '套餐', '垃圾', '平凡'] },
      { id: 'v-喝湯', word: '喝湯', meaning: '用碗或湯匙把湯喝下去。', example: '吃完飯，媽媽叫我們再＿＿。', img: 'drink-soup.png', options: ['喝湯', '取得', '扁平', '自備'] },
      { id: 'v-筷子', word: '筷子', meaning: '兩根細長的棒子，吃飯時用來夾菜。', example: '弟弟還不太會用＿＿夾豆子。', img: 'chopsticks.png', options: ['筷子', '廚房', '化學', '圍'] },
      { id: 'v-習慣', cloze: true, clozeOptions: ['習慣', '討厭', '忘記', '害怕'], word: '習慣', meaning: '常常這樣做，久了就變成自然會做的事。', example: '我每天早上都會喝一杯牛奶，已經是我的＿＿了。', img: 'habit.png', options: ['習慣', '謎底', '端', '滾動'] },
      { id: 'v-比較', cloze: true, clozeOptions: ['比較', '吃掉', '丟掉', '弄丟'], word: '比較', meaning: '把兩樣東西放在一起，看看哪裡不一樣。', example: '把兩顆蘋果放在一起＿＿，就知道哪一顆大。', img: 'compare.png', options: ['比較', '免洗筷', '喝湯', '一舉兩得'] },
      { id: 'v-圍', word: '圍', meaning: '四周繞著。', example: '小朋友＿成一圈，玩丟手帕。', img: 'round-table.png', options: ['圍', '端', '套餐', '垃圾'] },
      { id: 'v-用餐', cloze: true, clozeOptions: ['用餐', '睡覺', '跑步', '洗澡'], word: '用餐', meaning: '吃飯。', example: '中午了，大家到餐廳＿＿。', img: 'eat-meal.png', options: ['用餐', '平凡', '筷子', '取得'] },
      { id: 'v-套餐', word: '套餐', meaning: '好幾樣菜配在一起的一份餐點。', example: '這份＿＿有飯、有湯，還有一杯飲料。', img: 'set-meal.png', options: ['套餐', '自備', '習慣', '滾動'] },
      { id: 'v-扁平', word: '扁平', meaning: '又薄又平，不是圓圓的。', example: '河邊有一顆＿＿的石頭，可以拿來打水漂。', img: 'flat-sticks.png', options: ['扁平', '喝湯', '圍', '化學'] },
      { id: 'v-廚房', word: '廚房', meaning: '煮飯做菜的房間。', example: '媽媽在＿＿裡炒菜，好香啊！', img: 'kitchen.png', options: ['廚房', '比較', '謎底', '免洗筷'] },
      { id: 'v-煮飯', cloze: true, clozeOptions: ['煮飯', '寫字', '畫畫', '掃地'], word: '煮飯', meaning: '把米放進鍋子，加水燒熟。', example: '電鍋正在＿＿，等一下就可以吃了。', img: 'cook-rice.png', options: ['煮飯', '一舉兩得', '套餐', '端'] },
      { id: 'v-端', word: '端', meaning: '用手平平的拿著。', example: '服務生小心的把熱湯＿上桌。', img: 'carry-tray.png', options: ['端', '圍', '垃圾', '筷子'] },
      { id: 'v-滾動', word: '滾動', meaning: '圓的東西一直轉著移動。', example: '球在草地上一直＿＿，停不下來。', img: 'rolling.png', options: ['滾動', '用餐', '平凡', '自備'] },
      { id: 'v-免洗筷', word: '免洗筷', meaning: '用一次就丟掉的筷子。', example: '少用＿＿＿，可以減少垃圾。', img: 'disposable.png', options: ['免洗筷', '一舉兩得', '廚房', '扁平'] },
      { id: 'v-取得', cloze: true, clozeOptions: ['取得', '弄丟', '丟掉', '忘了'], word: '取得', meaning: '拿到。', example: '他努力練習，終於＿＿比賽的資格。', img: 'get-it.png', options: ['取得', '化學', '喝湯', '習慣'] },
      { id: 'v-垃圾', word: '垃圾', meaning: '沒有用、要丟掉的東西。', example: '吃完的果皮要丟進＿＿桶。', img: 'trash.png', options: ['垃圾', '謎底', '比較', '滾動'] },
      { id: 'v-化學', word: '化學', meaning: '用藥劑做出來、不是天然的東西。', example: '這種清潔劑裡有很多＿＿成分，要小心使用。', img: 'chemical.png', options: ['化學', '套餐', '筷子', '端'] },
      { id: 'v-自備', word: '自備', meaning: '自己準備好，帶在身上。', example: '去郊遊時，請大家＿＿水壺。', img: 'bring-own.png', options: ['自備', '圍', '取得', '廚房'] },
      { id: 'v-一舉兩得', word: '一舉兩得', meaning: '做一件事，得到兩種好處。', example: '走路上學能運動又能省錢，真是＿＿＿＿。', img: 'two-gains.png', options: ['一舉兩得', '免洗筷', '扁平', '用餐'] },
      { id: 'v-平凡', cloze: true, clozeOptions: ['平凡', '神奇', '巨大', '昂貴'], word: '平凡', meaning: '很普通，沒什麼特別。', example: '這顆石頭看起來很＿＿，其實是一塊化石。', img: 'ordinary.png', options: ['平凡', '垃圾', '煮飯', '謎底'] }
    ],
    charwords: [
      { id: 'cw-湯', char: '湯', img: 'cw-tangyuan.png', charMeaning: '煮過食物的熱水。', word: '湯圓', meaning: '用糯米做成、圓圓的點心，泡在甜湯裡吃。', example: '冬至的時候，我們全家一起吃＿＿。', options: ['湯圓', '公筷', '圍巾', '壓扁'] },
      { id: 'cw-筷', char: '筷', img: 'cw-serving-sticks.png', charMeaning: '吃飯夾菜的棒子。', word: '公筷', meaning: '大家一起夾菜用的筷子。', example: '吃火鍋時，要用＿＿夾菜才衛生。', options: ['公筷', '早餐', '手套', '大廚'] },
      { id: 'cw-慣', char: '慣', img: 'cw-hometown-food.png', charMeaning: '常常做，覺得很自然。', word: '吃慣', meaning: '常常吃，已經很習慣那個味道。', example: '奶奶＿＿了家鄉菜，覺得最好吃。', options: ['吃慣', '計較', '煮麵', '免費'] },
      { id: 'cw-較', char: '較', img: 'cw-share-toy.png', charMeaning: '比來比去。', word: '計較', meaning: '對小事很在意，一點也不肯吃虧。', example: '哥哥很大方，從不跟弟弟＿＿。', options: ['計較', '圍巾', '端正', '變化'] },
      { id: 'cw-圍', char: '圍', img: 'cw-scarf.png', charMeaning: '繞在四周。', word: '圍巾', meaning: '圍在脖子上保暖的長布。', example: '天氣好冷，媽媽幫我圍上＿＿。', options: ['圍巾', '舉手', '湯圓', '領取'] },
      { id: 'cw-餐', char: '餐', img: 'cw-breakfast.png', charMeaning: '一頓飯。', word: '早餐', meaning: '早上吃的那一頓飯。', example: '我的＿＿是一個饅頭和一杯豆漿。', options: ['早餐', '壓扁', '垃圾桶', '計較'] },
      { id: 'cw-套', char: '套', img: 'cw-gloves.png', charMeaning: '包在外面的東西。', word: '手套', meaning: '戴在手上保暖或保護的東西。', example: '冬天騎車要戴＿＿。', options: ['手套', '吃慣', '變化', '大廚'] },
      { id: 'cw-扁', char: '扁', img: 'cw-squashed-box.png', charMeaning: '又薄又平。', word: '壓扁', meaning: '用力壓，讓東西變得又薄又平。', example: '紙盒被書＿＿了。', options: ['壓扁', '公筷', '舉手', '早餐'] },
      { id: 'cw-廚', char: '廚', img: 'cw-head-chef.png', charMeaning: '做菜的人或地方。', word: '大廚', meaning: '很會做菜、帶頭煮菜的師傅。', example: '飯店的＿＿煮了一桌好菜。', options: ['大廚', '端正', '湯圓', '垃圾車'] },
      { id: 'cw-煮', char: '煮', img: 'cw-boil-noodles.png', charMeaning: '放在水裡燒熟。', word: '煮麵', meaning: '把麵放進滾水裡燒熟。', example: '爸爸在廚房＿＿給我們吃。', options: ['煮麵', '免費', '手套', '圍巾'] },
      { id: 'cw-端', char: '端', img: 'cw-sit-straight.png', charMeaning: '正、直。', word: '端正', meaning: '坐得或站得直直的，不歪。', example: '寫字時，身體要坐＿＿。', options: ['端正', '領取', '吃慣', '壓扁'] },
      { id: 'cw-免', char: '免', img: 'cw-free-show.png', charMeaning: '不用。', word: '免費', meaning: '不用付錢。', example: '這場表演可以＿＿參觀。', options: ['免費', '大廚', '垃圾桶', '公筷'] },
      { id: 'cw-取', char: '取', img: 'cw-pick-parcel.png', charMeaning: '拿。', word: '領取', meaning: '到某個地方把東西拿回來。', example: '請到櫃臺＿＿你的包裹。', options: ['領取', '變化', '早餐', '計較'] },
      { id: 'cw-垃', char: '垃', img: 'cw-trash-bin.png', charMeaning: '要丟掉的東西。', word: '垃圾桶', meaning: '用來裝垃圾的桶子。', example: '吃完的果皮要丟進＿＿＿。', options: ['垃圾桶', '煮麵', '手套', '端正'] },
      { id: 'cw-圾', char: '圾', img: 'cw-garbage-truck.png', charMeaning: '要丟掉的東西。', word: '垃圾車', meaning: '收走大家垃圾的車子。', example: '聽到音樂聲，就知道＿＿＿來了。', options: ['垃圾車', '湯圓', '免費', '舉手'] },
      { id: 'cw-化', char: '化', img: 'cw-weather-change.png', charMeaning: '改變。', word: '變化', meaning: '和原來不一樣了。', example: '這幾天天氣的＿＿好大。', options: ['變化', '壓扁', '領取', '公筷'] },
      { id: 'cw-舉', char: '舉', img: 'cw-hands-up.png', charMeaning: '往上抬起來。', word: '舉手', meaning: '把手往上抬高。', example: '知道答案的人請＿＿。', options: ['舉手', '大廚', '吃慣', '垃圾車'] }
    ],
    idioms: [
      { id: 'i-赴湯蹈火', situationImg: 'id-brave-friend.png',
        anim: {
          fix: { a: { kid: ['🧒', 72, 70, 10] }, s: { 1: [['shake', 'kid'], ['wig', 'fire']], 3: [['in', 'helper'], ['mv', 'helper', [58, 66, 1200]]] } },
          bg: 'park', a: { kid: ['🧒', 28, 64, 14], friend: ['👦', 70, 64, 14], fire: ['🔥', 50, 66, 12, 'h'], heart: ['💪', 28, 36, 10, 'h'] },
          s: [['好朋友說：我好需要你幫忙！', [['bob', 'friend']]],
            ['就算路上有火、有熱水，', [['in', 'fire'], ['wig', 'fire']]],
            ['小明也願意衝過去幫他！', [['in', 'heart'], ['mv', 'kid', [56, 64, 900]]]]] },
        idiom: '赴湯蹈火', char: '湯', meaning: '連熱水和大火都願意衝進去，形容不怕危險、願意幫忙。', example: '為了好朋友，他願意赴湯蹈火。', situation: '好朋友需要幫忙，就算路上很危險，小明也願意衝過去幫他。',
        fill: { options: ['只要你需要，我願意為你＿＿＿＿。', '遇到一點小困難，他就＿＿＿＿的跑走了。'], clue: '提示：哪一句是不怕危險，也要幫忙？', explain: '第一句用得對：願意不怕危險去幫忙。遇到困難就跑走，剛好相反。' } },
      { id: 'i-司空見慣', situationImg: 'id-used-to-it.png',
        anim: { bg: 'sky', a: { kid: ['🧒', 30, 64, 14], plane: ['✈️', 10, 30, 12], ok: ['😌', 30, 38, 10, 'h'] },
          s: [['小明家住在機場旁邊。', [['bob', 'kid']]],
            ['飛機每天都從頭上飛過。', [['mv', 'plane', [86, 26, 1200]]]],
            ['他早就看習慣了，一點也不覺得奇怪。', [['in', 'ok']]]] },
        idiom: '司空見慣', char: '慣', meaning: '常常看到，一點也不覺得奇怪。', example: '住在海邊的人，看到大浪早就司空見慣。', situation: '小明家住在機場旁邊，飛機每天飛過，他早就看習慣了。',
        fill: { options: ['住在山上的人，看到雲霧早就＿＿＿＿。', '他第一次看到雪，覺得好＿＿＿＿。'], clue: '提示：哪一句是常常看到，不覺得奇怪？', explain: '第一句用得對：天天看到雲霧，不覺得奇怪。第一次看到雪很新奇，不是常常看到。' } },
      { id: 'i-錙銖必較', situationImg: 'id-count-coins.png',
        anim: {
          fix: { a: { bro: ['👦', 84, 64, 13] }, s: { 2: [['in', 'coin2'], ['bob', 'bro']] } },
          bg: 'desk', a: { kid: ['🧒', 30, 64, 14], coin: ['🪙', 58, 66, 10], coin2: ['🪙', 70, 66, 10, 'h'], angry: ['😤', 30, 36, 10, 'h'] },
          s: [['小華和弟弟分零錢。', [['pop', 'coin']]],
            ['弟弟多拿了一塊錢。', [['in', 'coin2'], ['wig', 'coin2']]],
            ['小華說：連一塊錢都要分清楚！', [['in', 'angry'], ['shake', 'kid']]]] },
        idiom: '錙銖必較', char: '較', meaning: '連很小、很少的東西都要算得清清楚楚，不肯吃一點虧。', example: '他對小錢錙銖必較，大家都不太想跟他交換東西。', situation: '小華和弟弟分零錢，弟弟多拿了一塊錢，小華一定要分清楚。',
        fill: { options: ['少一張貼紙也要吵半天，他真是＿＿＿＿。', '她把自己的點心分給大家，真是＿＿＿＿。'], clue: '提示：哪一句的人連一點小東西都要算清楚？', explain: '第一句用得對：少一張貼紙就吵，連小東西都要計較。把點心分給大家，是大方的人。' } },
      { id: 'i-無理取鬧', situationImg: 'id-tantrum.png',
        anim: { bg: 'home', a: { kid: ['😫', 30, 66, 14], mom: ['👩', 70, 62, 14], toy: ['🧸', 50, 70, 9, 'h'] },
          s: [['弟弟已經有很多玩具了。', [['in', 'toy']]],
            ['他還是躺在地上又哭又鬧，一定要買新的。', [['shake', 'kid'], ['wig', 'kid']]],
            ['媽媽說：你這樣是在亂鬧脾氣喔。', [['bob', 'mom']]]] },
        idiom: '無理取鬧', char: '取', meaning: '沒有道理的吵鬧，故意找麻煩。', example: '你明明知道規定，還一直吵，真是無理取鬧。', situation: '弟弟已經有很多玩具，還躺在地上又哭又鬧，一定要買新的。',
        fill: { options: ['明明輪到別人玩，他還大吵大鬧，真是＿＿＿＿。', '他好好的說出自己的想法，大家都很贊成，真是＿＿＿＿。'], clue: '提示：哪一句是沒有道理的吵鬧？', explain: '第一句用得對：輪到別人還吵，沒有道理。好好說出想法，不是吵鬧。' } },
      { id: 'i-化險為夷', situationImg: 'id-safe-landing.png',
        anim: { bg: 'park', a: { kid: ['🧒', 40, 40, 14], tree: ['🌳', 40, 56, 24], dad: ['👨', 72, 64, 14, 'h'], ok: ['😮‍💨', 40, 24, 10, 'h'] },
          s: [['小明爬到樹上，下不來了。', [['shake', 'kid']]],
            ['爸爸趕快跑來，伸手接住他。', [['in', 'dad'], ['mv', 'dad', [52, 64, 800]], ['mv', 'kid', [46, 62, 800]]]],
            ['好險！小明平平安安的回到地上。', [['in', 'ok'], ['jump', 'kid']]]] },
        idiom: '化險為夷', char: '化', meaning: '把危險變成平安。', example: '幸好消防員及時趕到，大家才能化險為夷。', situation: '小明爬到樹上下不來，爸爸趕來接住他，最後平平安安。',
        fill: { options: ['船差點翻了，幸好船長很冷靜，大家才能＿＿＿＿。', '他不小心跌倒，膝蓋流血了，真是＿＿＿＿。'], clue: '提示：哪一句是從危險變成平安？', explain: '第一句用得對：差點翻船，最後平安。跌倒流血，沒有變平安。' } },
      { id: 'i-輕而易舉', situationImg: 'id-easy-lift.png',
        anim: { bg: 'school', a: { kid: ['💪', 30, 64, 14], box: ['📦', 56, 70, 10], star: ['✨', 56, 40, 10, 'h'] },
          s: [['大家都搬不動這個箱子。', [['shake', 'box']]],
            ['大力士哥哥走過來，', [['mv', 'kid', [48, 64, 700]]]],
            ['一下子就把箱子舉了起來，好輕鬆！', [['mv', 'box', [56, 40, 600]], ['in', 'star']]]] },
        idiom: '輕而易舉', char: '舉', meaning: '非常輕鬆，一點也不費力。', example: '這題對數學很好的他來說，輕而易舉。', situation: '大家都搬不動箱子，大力士哥哥一下子就舉了起來，好輕鬆。',
        fill: { options: ['練習了很久，現在跳繩對她來說＿＿＿＿。', '這座山好陡，爬了三個小時還沒到，真是＿＿＿＿。'], clue: '提示：哪一句是做起來很輕鬆？', explain: '第一句用得對：練習久了，跳繩變得很輕鬆。爬三個小時還沒到，一點也不輕鬆。' } }
    ],
    fix: [
      { id: 'fx-湯', char: '湯', wrong: '場', sentence: '冬至要吃湯圓。', options: ['湯', '場', '陽'], clue: '這裡是說冬至吃的圓圓點心，想一想，哪一個字的左邊是三點水？', explain: '要改成「湯」。冬至吃的圓圓點心是「湯圓」；「場」是操場的場。' },
      { id: 'fx-筷', char: '筷', wrong: '快', sentence: '吃火鍋要用公筷。', options: ['筷', '快', '塊'], clue: '這裡是說夾菜的餐具，想一想，哪一個字的上面是竹字頭？', explain: '要改成「筷」。夾菜的餐具是「公筷」；「快」是快樂的快。' },
      { id: 'fx-慣', char: '慣', wrong: '貫', sentence: '他已經養成早睡的習慣。', options: ['慣', '貫', '實'], clue: '這裡是說常常這樣做，想一想，哪一個字的左邊是豎心旁？', explain: '要改成「慣」。常常這樣做是「習慣」；「貫」的左邊沒有豎心旁。' },
      { id: 'fx-較', char: '較', wrong: '校', sentence: '哥哥從不跟我計較。', options: ['較', '校', '效'], clue: '這裡是說對小事很在意，想一想，哪一個字的左邊是車字旁？', explain: '要改成「較」。對小事很在意是「計較」；「校」是學校的校。' },
      { id: 'fx-圍', char: '圍', wrong: '偉', sentence: '天冷了，記得戴上圍巾。', options: ['圍', '偉', '衛'], clue: '這裡是說脖子上保暖的長布，想一想，哪一個字的外面是大方框？', explain: '要改成「圍」。脖子上保暖的長布是「圍巾」；「偉」是偉大的偉。' },
      { id: 'fx-餐', char: '餐', wrong: '粲', sentence: '早餐要吃得營養。', options: ['餐', '粲', '餅'], clue: '這裡是說早上吃的那一頓飯，想一想，哪一個字的下面是「食」？', explain: '要改成「餐」。早上吃的飯是「早餐」；「粲」的下面是「米」。' },
      { id: 'fx-套', char: '套', wrong: '奪', sentence: '冬天騎車要戴手套。', options: ['套', '奪', '奮'], clue: '這裡是說戴在手上的東西，想一想，哪一個字的下面像「長」？', explain: '要改成「套」。戴在手上保暖的是「手套」；「奪」是搶奪的奪。' },
      { id: 'fx-扁', char: '扁', wrong: '偏', sentence: '紙盒被書壓扁了。', options: ['扁', '偏', '篇'], clue: '這裡是說被壓得又薄又平，想一想，哪一個字的旁邊沒有別的部首？', explain: '要改成「扁」。被壓得又薄又平是「壓扁」；「偏」的左邊多了單人旁。' },
      { id: 'fx-廚', char: '廚', wrong: '櫥', sentence: '飯店的大廚做了好多菜。', options: ['廚', '櫥', '樹'], clue: '這裡是說做菜的師傅，想一想，哪一個字的外面是「广」，左邊沒有木字旁？', explain: '要改成「廚」。做菜的師傅是「大廚」；「櫥」是櫥櫃的櫥。' },
      { id: 'fx-煮', char: '煮', wrong: '著', sentence: '爸爸在廚房煮麵。', options: ['煮', '著', '者'], clue: '這裡是說把麵燒熟，想一想，哪一個字的下面是四點火？', explain: '要改成「煮」。把麵燒熟是「煮麵」；「著」是看著的著。' },
      { id: 'fx-端', char: '端', wrong: '喘', sentence: '寫字時要坐得端正。', options: ['端', '喘', '瑞'], clue: '這裡是說坐得直直的，想一想，哪一個字的左邊是「立」？', explain: '要改成「端」。坐得直直的是「端正」；「喘」是喘氣的喘。' },
      { id: 'fx-免', char: '免', wrong: '兔', sentence: '這場表演可以免費參觀。', options: ['免', '兔', '勉'], clue: '這裡是說不用付錢，想一想，哪一個字的右下方沒有一點？', explain: '要改成「免」。不用付錢是「免費」；「兔」是兔子的兔。' },
      { id: 'fx-取', char: '取', wrong: '娶', sentence: '請到櫃臺領取包裹。', options: ['取', '娶', '最'], clue: '這裡是說把東西拿回來，想一想，哪一個字的下面沒有「女」？', explain: '要改成「取」。把東西拿回來是「領取」；「娶」的下面多了「女」。' },
      { id: 'fx-垃', char: '垃', wrong: '拉', sentence: '果皮要丟進垃圾桶。', options: ['垃', '拉', '位'], clue: '這裡是說要丟掉的東西，想一想，哪一個字的左邊是土字旁？', explain: '要改成「垃」。要丟掉的東西是「垃圾」；「拉」是拉門的拉。' },
      { id: 'fx-圾', char: '圾', wrong: '級', sentence: '聽到音樂，就知道垃圾車來了。', options: ['圾', '級', '及'], clue: '這裡是說收走髒東西的車，想一想，哪一個字的左邊是土字旁？', explain: '要改成「圾」。收走髒東西的車是「垃圾車」；「級」是年級的級。' },
      { id: 'fx-化', char: '化', wrong: '花', sentence: '這幾天天氣的變化好大。', options: ['化', '花', '代'], clue: '這裡是說和原來不一樣，想一想，哪一個字的上面沒有草字頭？', explain: '要改成「化」。和原來不一樣是「變化」；「花」是花朵的花。' },
      { id: 'fx-舉', char: '舉', wrong: '與', sentence: '知道答案的人請舉手。', options: ['舉', '與', '興'], clue: '這裡是說把手往上抬，想一想，哪一個字的下面是「手」？', explain: '要改成「舉」。把手往上抬是「舉手」；「與」的下面沒有手。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿圓」是冬至常吃、圓圓的糯米點心。', sentence: '冬至要吃＿圓。', frame: '＿圓', options: ['湯', '場'], answer: '湯', clue: '提示：這個字的左邊是三點水。', explain: '答案是「湯」；「場」是操場的場，左邊是土字旁。' },
      { id: 's2', meaning: '「操＿」是學校裡大家跑步的地方。', sentence: '下課了，大家去操＿玩。', frame: '操＿', options: ['場', '湯'], answer: '場', clue: '提示：這句話在說一塊地方，左邊是土字旁。', explain: '答案是「場」；「湯」是喝湯的湯，左邊是三點水。' },
      { id: 's3', meaning: '「公＿」是大家夾菜一起用的餐具。', sentence: '吃火鍋要用公＿夾菜。', frame: '公＿', options: ['筷', '快'], answer: '筷', clue: '提示：這個字的上面是竹字頭。', explain: '答案是「筷」；「快」是快樂的快，上面沒有竹字頭。' },
      { id: 's4', meaning: '「＿樂」是心裡很高興。', sentence: '祝你生日＿樂！', frame: '＿樂', options: ['快', '筷'], answer: '快', clue: '提示：這句話在說心情，左邊是豎心旁。', explain: '答案是「快」；「筷」是筷子的筷，上面有竹字頭。' },
      { id: 's5', meaning: '「比＿」是放在一起，看看哪裡不一樣。', sentence: '兩顆蘋果比＿一下，哪一顆大？', frame: '比＿', options: ['較', '校'], answer: '較', clue: '提示：這個字的左邊是車字旁。', explain: '答案是「較」；「校」是學校的校，左邊是木字旁。' },
      { id: 's6', meaning: '「學＿」是小朋友上課的地方。', sentence: '我每天走路去學＿。', frame: '學＿', options: ['校', '較'], answer: '校', clue: '提示：這句話在說上課的地方，左邊是木字旁。', explain: '答案是「校」；「較」是比較的較，左邊是車字旁。' },
      { id: 's7', meaning: '「壓＿」是被壓得又薄又平。', sentence: '帽子被弟弟坐得壓＿了。', frame: '壓＿', options: ['扁', '篇'], answer: '扁', clue: '提示：這個字的上面沒有竹字頭。', explain: '答案是「扁」；「篇」是一篇文章的篇，上面有竹字頭。' },
      { id: 's8', meaning: '「一＿文章」是一整份寫好的文章。', sentence: '姐姐寫了一＿文章。', frame: '一＿', options: ['篇', '扁'], answer: '篇', clue: '提示：這句話在說文章，上面是竹字頭。', explain: '答案是「篇」；「扁」是扁平的扁，上面沒有竹字頭。' },
      { id: 's9', meaning: '「＿麵」是把麵放進滾水裡燒熟。', sentence: '爸爸在廚房＿麵。', frame: '＿麵', options: ['煮', '著'], answer: '煮', clue: '提示：這個字的下面是四點火。', explain: '答案是「煮」；「著」是看著的著，上面是草字頭。' },
      { id: 's10', meaning: '「看＿」是眼睛正在看。', sentence: '他看＿窗外發呆。', frame: '看＿', options: ['著', '煮'], answer: '著', clue: '提示：這句話在說正在看，上面是草字頭。', explain: '答案是「著」；「煮」是煮飯的煮，下面是四點火。' },
      { id: 's11', meaning: '「＿正」是坐得直直的、不歪。', sentence: '上課要坐得＿正。', frame: '＿正', options: ['端', '喘'], answer: '端', clue: '提示：這個字的左邊是「立」。', explain: '答案是「端」；「喘」是喘氣的喘，左邊是口字旁。' },
      { id: 's12', meaning: '「＿氣」是用力的呼吸。', sentence: '跑完步，大家都在＿氣。', frame: '＿氣', options: ['喘', '端'], answer: '喘', clue: '提示：這句話在說呼吸，左邊是口字旁。', explain: '答案是「喘」；「端」是端正的端，左邊是「立」。' }
    ],
    listen: [
      { id: 'l1', text: '常常這樣做，久了就變成自然會做的事。', answer: 0, options: [{ text: '習慣', img: 'habit.png' }, { text: '取得', img: 'get-it.png' }, { text: '圍', img: 'round-table.png' }, { text: '垃圾', img: 'trash.png' }] },
      { id: 'l2', text: '又薄又平，不是圓圓的。', answer: 0, options: [{ text: '扁平', img: 'flat-sticks.png' }, { text: '滾動', img: 'rolling.png' }, { text: '平凡', img: 'ordinary.png' }, { text: '套餐', img: 'set-meal.png' }] },
      { id: 'l3', text: '用一次就丟掉的筷子。', answer: 0, options: [{ text: '免洗筷', img: 'disposable.png' }, { text: '筷子', img: 'chopsticks.png' }, { text: '自備', img: 'bring-own.png' }, { text: '廚房', img: 'kitchen.png' }] },
      { id: 'l4', text: '做一件事，得到兩種好處。', answer: 0, options: [{ text: '一舉兩得', img: 'two-gains.png' }, { text: '比較', img: 'compare.png' }, { text: '謎底', img: 'riddle-answer.png' }, { text: '用餐', img: 'eat-meal.png' }] },
      { id: 'l5', text: '用手平平的拿著。', answer: 0, options: [{ text: '端', img: 'carry-tray.png' }, { text: '圍', img: 'round-table.png' }, { text: '喝湯', img: 'drink-soup.png' }, { text: '化學', img: 'chemical.png' }] },
      { id: 'l6', text: '謎語的答案。', answer: 0, options: [{ text: '謎底', img: 'riddle-answer.png' }, { text: '習慣', img: 'habit.png' }, { text: '煮飯', img: 'cook-rice.png' }, { text: '扁平', img: 'flat-sticks.png' }] },
      { id: 'l7', text: '圓的東西一直轉著移動。', answer: 0, options: [{ text: '滾動', img: 'rolling.png' }, { text: '取得', img: 'get-it.png' }, { text: '套餐', img: 'set-meal.png' }, { text: '自備', img: 'bring-own.png' }] },
      { id: 'l8', text: '很普通，沒什麼特別。', answer: 0, options: [{ text: '平凡', img: 'ordinary.png' }, { text: '一舉兩得', img: 'two-gains.png' }, { text: '垃圾', img: 'trash.png' }, { text: '端', img: 'carry-tray.png' }] }
    ],
    phrase: {
      fillLabels: { before: '', answer: '什麼樣子', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出最適合的樣子，說說看。',
      /* 短語一：疊字的樣子＋的＋東西（課文有「圓圓的筷子」，這裡換成自己寫的） */
      intro: { example: '軟軟的棉花', img: 'pr-cotton.png',
        parts: [{ text: '軟軟', role: '什麼樣子' }, { text: '的' }, { text: '棉花', role: '東西' }],
        explain: '先用兩個一樣的字說東西的樣子，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pr-moon.png', before: '', join: '的', noun: '月亮', ask: '什麼的月亮', look: '再看看圖片，十五的月亮是什麼形狀？', options: ['圓圓', '長長', '扁扁', '尖尖'], clue: '提示：十五的月亮像一個大盤子。', explain: '答案是「圓圓」，是「圓圓的月亮」。' },
        { id: 'ph2', img: 'pr-long-hair.png', before: '', join: '的', noun: '頭髮', ask: '什麼的頭髮', look: '再看看圖片，她的頭髮垂到哪裡？', options: ['長長', '圓圓', '方方', '矮矮'], clue: '提示：她的頭髮一直垂到腰。', explain: '答案是「長長」，是「長長的頭髮」。' },
        { id: 'ph3', img: 'pr-pencil-tip.png', before: '', join: '的', noun: '鉛筆', ask: '什麼的鉛筆', look: '再看看圖片，削好的鉛筆頭是什麼樣子？', options: ['尖尖', '圓圓', '軟軟', '扁扁'], clue: '提示：削好的鉛筆頭碰到手會刺刺的。', explain: '答案是「尖尖」，是「尖尖的鉛筆」。' },
        { id: 'ph4', img: 'pr-tall-tree.png', before: '', join: '的', noun: '大樹', ask: '什麼的大樹', look: '再看看圖片，要怎麼樣才看得到樹頂？', options: ['高高', '扁扁', '軟軟', '短短'], clue: '提示：要把頭抬起來，才看得到樹頂。', explain: '答案是「高高」，是「高高的大樹」。' },
        { id: 'ph5', img: 'pr-sweet-cake.png', before: '', join: '的', noun: '蛋糕', ask: '什麼的蛋糕', look: '再看看圖片，蛋糕上面有什麼？', options: ['甜甜', '苦苦', '酸酸', '辣辣'], clue: '提示：上面有好多糖和奶油。', explain: '答案是「甜甜」，是「甜甜的蛋糕」。' },
        { id: 'ph6', img: 'pr-thin-thread.png', before: '', join: '的', noun: '線', ask: '什麼的線', look: '再看看圖片，奶奶穿針的線看得清楚嗎？', options: ['細細', '粗粗', '扁扁', '方方'], clue: '提示：要瞇著眼睛才看得到。', explain: '答案是「細細」，是「細細的線」。' },
        { id: 'ph7', img: 'pr-flat-stone.png', before: '', join: '的', noun: '石頭', ask: '什麼的石頭', look: '再看看圖片，這顆石頭可以拿來打水漂。', options: ['扁扁', '圓圓', '高高', '長長'], clue: '提示：這顆石頭又薄又平。', explain: '答案是「扁扁」，是「扁扁的石頭」。' },
        { id: 'ph8', img: 'pr-square-box.png', before: '', join: '的', noun: '盒子', ask: '什麼的盒子', look: '再看看圖片，盒子有幾個角？', options: ['方方', '圓圓', '尖尖', '細細'], clue: '提示：這個盒子有四個角。', explain: '答案是「方方」，是「方方的盒子」。' }
      ],
      say: [],
      /* 第二個短語：做什麼＋得＋怎麼樣 */
      phrase2: {
        intro: { example: '睡得很香', img: 'pz-sleep-sound.png',
          parts: [{ text: '睡', role: '做什麼' }, { text: '得', role: '得' }, { text: '很香', role: '怎麼樣' }],
          explain: '先說做什麼，加上「得」，再說做得怎麼樣。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-run-fast.png', before: '', join: '得', noun: '好快', ask: '什麼得好快', look: '再看看圖片，他正衝向終點。', options: ['跑', '睡', '坐', '哭'], clue: '提示：他在操場上衝向終點線。', explain: '答案是「跑」，完整的短語是「跑得好快」。' },
          { id: 'p2-pz2', img: 'pz-eat-safe.png', before: '', join: '得', noun: '很安心', ask: '什麼得很安心', look: '再看看圖片，他用自己帶的環保筷。', options: ['吃', '跑', '跌', '哭'], clue: '提示：用自己的環保筷，不怕不乾淨。', explain: '答案是「吃」，完整的短語是「吃得很安心」。' },
          { id: 'p2-pz3', img: 'pz-laugh-happy.png', before: '', join: '得', noun: '好開心', ask: '什麼得好開心', look: '再看看圖片，她的嘴角往上翹。', options: ['笑', '哭', '睡', '跌'], clue: '提示：她聽到好玩的事，嘴角往上翹。', explain: '答案是「笑」，完整的短語是「笑得好開心」。' },
          { id: 'p2-pz4', img: 'pz-sing-nice.png', before: '', join: '得', noun: '真好聽', ask: '什麼得真好聽', look: '再看看圖片，她拿著麥克風站在臺上。', options: ['唱', '吃', '睡', '掃'], clue: '提示：她拿著麥克風在臺上表演。', explain: '答案是「唱」，完整的短語是「唱得真好聽」。' },
          { id: 'p2-pz5', img: 'pz-write-neat.png', before: '', join: '得', noun: '好整齊', ask: '什麼得好整齊', look: '再看看圖片，作業簿上的字一個一個排好。', options: ['寫', '哭', '跳', '吃'], clue: '提示：他拿著鉛筆在作業簿上。', explain: '答案是「寫」，完整的短語是「寫得好整齊」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-run-fast.png', parts: ['跑', '得', '好快'] },
          { id: 'pz2', img: 'pz-eat-safe.png', parts: ['吃', '得', '很安心'] },
          { id: 'pz3', img: 'pz-laugh-happy.png', parts: ['笑', '得', '好開心'] },
          { id: 'pz4', img: 'pz-sing-nice.png', parts: ['唱', '得', '真好聽'] },
          { id: 'pz5', img: 'pz-write-neat.png', parts: ['寫', '得', '好整齊'] }
        ]
      },
      words: [
        { word: '比較', meaning: '把兩樣東西放在一起，看看哪裡不一樣。', img: 'compare.png' },
        { word: '一舉兩得', meaning: '做一件事，得到兩種好處。', img: 'two-gains.png' }
      ],
      choose: [
        { id: 'pw1', word: '比較', options: ['把兩件衣服比較一下，我選了藍色的。', '我比較一下就把衣服丟掉了。'], clue: '提示：想一想，「比較」是放在一起看哪裡不一樣，還是丟掉？', explain: '第一句用得對：兩件衣服放在一起看，再選一件。丟掉衣服不用比較。' },
        { id: 'pw2', word: '一舉兩得', options: ['騎腳踏車上學能運動又能省錢，真是一舉兩得。', '他跌倒了，鞋子也弄丟了，真是一舉兩得。'], clue: '提示：想一想，「一舉兩得」是得到兩個好處，還是遇到兩件倒楣事？', explain: '第一句用得對：一件事有兩個好處。跌倒又弄丟鞋子，是兩件倒楣事。' }
      ],
      make: [
        { id: 'pm1', word: '比較', clue: '提示：想想看，你把哪兩樣東西放在一起看過？', model: '我把兩顆橘子比較一下，選了比較大的。' },
        { id: 'pm2', word: '一舉兩得', clue: '提示：想想看，做什麼事可以有兩個好處？', model: '幫忙澆花能讓花長大，又能運動，真是一舉兩得。' }
      ]
    },
    pattern: [
      { key: 'weile', id: 'wl', title: '……，為了……，……', img: 'weile.png',
        meaning: '先說一件事，再用「為了」說想做到的目的，最後說為了這個目的做了什麼。',
        examples: ['天氣好熱，為了不讓小狗中暑，我們幫牠準備了冰水。'],
        match: [
          { id: 'pt-wl-m1', img: 'pt-mask.png', front: '感冒的人會打噴嚏，為了不傳染給別人，', options: ['他們會戴上口罩。', '他們會去游泳。', '他們會大聲唱歌。'], clue: '提示：怎麼做，才不會把病傳給別人？', explain: '答案是「他們會戴上口罩」：戴口罩是為了不傳染給別人。' },
          { id: 'pt-wl-m2', img: 'pt-catch-train.png', front: '火車八點就要開了，為了趕上火車，', options: ['我們七點就出門。', '我們慢慢吃早餐。', '我們回去睡覺。'], clue: '提示：要趕上火車，該早一點還是晚一點出門？', explain: '答案是「我們七點就出門」：早點出門，是為了趕上火車。' },
          { id: 'pt-wl-m3', img: 'pt-practice-run.png', front: '下個月有賽跑比賽，為了拿到好成績，', options: ['哥哥每天練習跑步。', '哥哥每天睡到中午。', '哥哥把鞋子丟掉。'], clue: '提示：想拿到好成績，要怎麼準備？', explain: '答案是「哥哥每天練習跑步」：天天練習，是為了拿好成績。' }
        ],
        conj: [
          { id: 'pt-wl-c1', full: '妹妹的牙齒不好，為了保護牙齒，她每天認真刷牙。', img: 'pt-brush-teeth.png', sentence: '妹妹的牙齒不好，＿＿保護牙齒，她每天認真刷牙。', options: ['……，為了……，……', '不但……，還……', '……，因此……'], clue: '提示：中間說的是想做到的目的。數數看有幾個空格。', explain: '答案是「……，為了……，……」：為了保護牙齒，妹妹每天認真刷牙。' },
          { id: 'pt-wl-c2', full: '弟弟很想看到流星，為了等流星，他很晚才睡。', img: 'pt-wait-meteor.png', sentence: '弟弟很想看到流星，＿＿等流星，他很晚才睡。', options: ['……，為了……，……', '不但……，還……', '……，因此……'], clue: '提示：弟弟很晚睡，是想做到什麼事？數數看有幾個空格。', explain: '答案是「……，為了……，……」：為了等流星，弟弟很晚才睡。' },
          { id: 'pt-wl-c3', full: '圖書館要保持安靜，為了不吵到別人，大家說話都很小聲。', img: 'pt-quiet-library.png', sentence: '圖書館要保持安靜，＿＿不吵到別人，大家說話都很小聲。', options: ['……，為了……，……', '不但……，還……', '……，因此……'], clue: '提示：大家小聲說話的目的是什麼？數數看有幾個空格。', explain: '答案是「……，為了……，……」：為了不吵到別人，大家小聲說話。' }
        ],
        half: [
          { id: 'pt-wl-h1', front: '明天要去遠足，', clue: '提示：想要玩得開心，今天要先做什麼？記得要說「為了」。', model: '為了不遲到，我今天早早上床睡覺。' },
          { id: 'pt-wl-h2', front: '小鳥的家被風吹壞了，', clue: '提示：想幫小鳥，可以怎麼做？記得要說「為了」。', model: '為了幫牠們，爸爸做了一個新鳥屋。' }
        ],
        whole: [
          { id: 'pt-wl-w1', clue: '提示：先說一件事，再用「為了」說目的，最後說做了什麼。想想看：天氣冷的時候，你會怎麼做？', model: '天氣越來越冷，為了不感冒，我每天都穿上外套。' }
        ] },
      { key: 'budan', id: 'bd', title: '不但……，還……', img: 'budan.png',
        meaning: '「不但」先說一個好處，「還」說另一個更進一步的好處。',
        examples: ['騎腳踏車不但能運動，還能欣賞路上的風景。'],
        match: [
          { id: 'pt-bd-m1', img: 'pt-eat-greens.png', front: '多吃青菜不但讓身體健康，', options: ['還能讓排便順暢。', '還能讓人飛起來。', '還會讓牙齒掉光。'], clue: '提示：青菜對肚子有什麼好處？', explain: '答案是「還能讓排便順暢」：青菜有兩個好處。' },
          { id: 'pt-bd-m2', img: 'pt-read-book.png', front: '看書不但能學到新知識，', options: ['還能讓作文寫得更好。', '還能讓書變得更重。', '還會讓眼睛變紫色。'], clue: '提示：書看得多，寫作文會怎麼樣？', explain: '答案是「還能讓作文寫得更好」：看書有兩個好處。' },
          { id: 'pt-bd-m3', img: 'pt-help-chores.png', front: '幫媽媽做家事不但能讓她輕鬆一點，', options: ['還能學會照顧自己。', '還能讓房子變大。', '還會讓碗不見。'], clue: '提示：自己動手做家事，會學到什麼？', explain: '答案是「還能學會照顧自己」：做家事有兩個好處。' }
        ],
        conj: [
          { id: 'pt-bd-c1', full: '這家麵店的麵不但好吃，還很便宜。', img: 'pt-noodle-shop.png', sentence: '這家麵店的麵＿＿好吃，＿很便宜。', options: ['不但……，還……', '……，為了……，……', '……，因此……'], clue: '提示：麵店有兩個好處。數數看有幾個空格。', explain: '答案是「不但……，還……」：麵不但好吃，還很便宜。' },
          { id: 'pt-bd-c2', full: '小美不但會彈琴，還會畫畫。', img: 'pt-piano-paint.png', sentence: '小美＿＿會彈琴，＿會畫畫。', options: ['不但……，還……', '……，為了……，……', '……，因此……'], clue: '提示：小美會兩樣本領。數數看有幾個空格。', explain: '答案是「不但……，還……」：小美不但會彈琴，還會畫畫。' },
          { id: 'pt-bd-c3', full: '走路上學不但能運動，還能省下車錢。', img: 'pt-walk-school.png', sentence: '走路上學＿＿能運動，＿能省下車錢。', options: ['不但……，還……', '……，為了……，……', '……，因此……'], clue: '提示：走路上學有兩個好處。數數看有幾個空格。', explain: '答案是「不但……，還……」：走路上學不但能運動，還能省錢。' }
        ],
        half: [
          { id: 'pt-bd-h1', front: '自己帶水壺不但能少用塑膠瓶，', clue: '提示：帶水壺還有什麼好處？記得要說「還」。', model: '還能隨時喝水。' },
          { id: 'pt-bd-h2', front: '早睡早起不但讓身體健康，', clue: '提示：早睡早起，上課會怎麼樣？記得要說「還」。', model: '還能讓上課更有精神。' }
        ],
        whole: [
          { id: 'pt-bd-w1', clue: '提示：用「不但」說第一個好處，「還」說第二個好處。想想看：游泳有什麼好處？', model: '游泳不但能讓身體強壯，還能讓夏天變得好涼快。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把東西寫得像人一樣，會做人才會做的事。', example: '課文的謎語說筷子「只會吃菜，不會喝湯」，把筷子寫得像人一樣。',
          show: { sentence: '湯匙躺在碗裡，舒服的泡著熱水澡。', mark: ['躺在碗裡', '泡著熱水澡'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '叉子挺起胸膛，等著上餐桌。', answer: true, mark: ['挺起胸膛'], clue: '提示：叉子會不會挺起胸膛？', explain: '是擬人：叉子不會挺胸，這句把叉子寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '叉子放在盤子旁邊。', answer: false, clue: '提示：這句話裡的叉子，有沒有做人才會做的事？', explain: '不是擬人：只說叉子放在哪裡，沒有把叉子寫得像人。' }
          ],
          pick: [
            { id: 'rh-pe-p1', mark: ['張大嘴巴'], options: ['碗公張大嘴巴，等著裝飯。', '碗公裡裝著飯。'], clue: '提示：哪一句的東西，做了人才會做的事？', explain: '「碗公張大嘴巴」是擬人：碗公沒有嘴巴。' },
            { id: 'rh-pe-p2', mark: ['口渴了'], options: ['杯子口渴了，想喝一口水。', '杯子裡沒有水。'], clue: '提示：杯子會不會口渴？', explain: '「杯子口渴了」是擬人：杯子不會口渴。' },
            { id: 'rh-pe-p3', mark: ['手牽手'], options: ['筷子兄弟手牽手去吃飯。', '筷子放在桌上。', '筷子像兩根細細的竹竿。'], clue: '提示：哪一句的筷子，做了人才會做的事？', explain: '「筷子兄弟手牽手」是擬人：筷子不會牽手。' },
            { id: 'rh-pe-p4', mark: ['笑著說'], options: ['盤子笑著說：快來吃飯吧！', '盤子是白色的。', '盤子像一個圓圓的月亮。'], clue: '提示：盤子會不會笑、會不會說話？', explain: '「盤子笑著說」是擬人：盤子不會說話。' },
            { id: 'rh-pe-p5', mark: ['生氣得冒出白煙'], options: ['鍋子生氣得冒出白煙。', '鍋子裡的水滾了。', '鍋子像一頂大帽子。', '鍋子很重。'], clue: '提示：哪一句的鍋子，做了人才會做的事？', explain: '「鍋子生氣得冒出白煙」是擬人：鍋子不會生氣。' },
            { id: 'rh-pe-p6', mark: ['累得躺下來休息'], options: ['菜刀累得躺下來休息。', '菜刀放在砧板上。', '菜刀像一片大樹葉。', '菜刀很利。'], clue: '提示：菜刀會不會累？', explain: '「菜刀累得躺下來休息」是擬人：菜刀不會累。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說出心裡的疑問，引起讀者的好奇。', example: '課文開頭先出一個謎語，再問讀者猜一猜是什麼東西。',
          show: { sentence: '為什麼筷子要兩根一起用呢？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道筷子有幾種嗎？', answer: true, clue: '提示：這句話有沒有用問句，引起讀者的好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '筷子有很多種。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['湯匙可以用來做什麼呢？', '湯匙可以用來喝湯。'], clue: '提示：哪一句是在問問題？', explain: '「湯匙可以用來做什麼呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p2', options: ['為什麼要自備環保筷呢？', '我們要自備環保筷。'], clue: '提示：找找看，哪一句有問號？', explain: '「為什麼要自備環保筷呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p3', options: ['你猜猜看，這是什麼東西？', '這是一雙筷子。', '筷子們排排站。'], clue: '提示：哪一句是在問問題？', explain: '「你猜猜看，這是什麼東西？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p4', options: ['為什麼韓國的筷子是扁的呢？', '韓國的筷子是扁的。', '筷子們手牽手。'], clue: '提示：找找看，哪一句有問號？', explain: '「為什麼韓國的筷子是扁的呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p5', options: ['你吃飯都用什麼餐具呢？', '我吃飯用筷子。', '餐具像一家人。', '我吃了兩碗飯。'], clue: '提示：哪一句是在問問題？', explain: '「你吃飯都用什麼餐具呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p6', options: ['用過的免洗筷會跑到哪裡去呢？', '用過的免洗筷就丟掉了。', '免洗筷哭著說再見。', '免洗筷很便宜。'], clue: '提示：找找看，哪一句有問號？', explain: '「用過的免洗筷會跑到哪裡去呢？」是設問：用問句引起好奇。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '小湯匙躲在碗裡睡午覺。', answer: '擬人', clue: '提示：湯匙會不會睡午覺？這句話把它寫得像什麼？', explain: '答案是「擬人」：湯匙不會睡覺，這句把它寫得像人一樣。' },
        { id: 'rh2', sentence: '鍋鏟在鍋子裡快樂的跳舞。', answer: '擬人', clue: '提示：鍋鏟會不會快樂的跳舞？', explain: '答案是「擬人」：鍋鏟不會跳舞，這句把它寫得像人一樣。' },
        { id: 'rh3', sentence: '你知道日本的筷子為什麼比較短嗎？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起讀者的好奇。' },
        { id: 'rh4', sentence: '猜猜看，什麼東西每天都兩個一起出門？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句引起讀者的好奇。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B09 = d; }
})(this);

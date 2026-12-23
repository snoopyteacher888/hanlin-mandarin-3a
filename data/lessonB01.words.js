/* 三下第 1 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼，不放課文 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['王羲之、王獻之和家人', '老師、同學和校長', '醫生、護理師和病人', '警察、司機和路人'], paras: [1, 2], why: '王羲之是大書法家，王獻之是他的小兒子，家人也一起出場。' },
      { id: 'wh-shi', key: '事', options: ['王獻之用心的學寫毛筆字', '王獻之和朋友去海邊玩沙', '王獻之一家人搬家到城市', '王獻之參加學校的運動會'], paras: [3, 4], why: '王獻之想學寫字，學會以後非常用心的練習。' },
      { id: 'wh-time', key: '時', options: ['王獻之六歲的時候', '王獻之當上爸爸以後', '王獻之上大學的時候', '王獻之一百歲的時候'], paras: [2], why: '課文說，王獻之在牆上寫「大」字的時候，才六歲。' },
      { id: 'wh-di', key: '地', options: ['王羲之的家和書房', '熱鬧的夜市裡面', '海邊的沙灘上面', '學校的操場上面'], paras: [1, 4], why: '字寫在王羲之家的牆上，王獻之也在家裡的書房練字。' },
      { id: 'wh-wu', key: '物', options: ['毛筆和牆上的「大」字', '風箏、皮球和跳繩', '書包、課本和便當', '紅包和平板電腦'], paras: [1, 4], why: '王獻之在牆上寫了「大」字，練字時手裡牢牢抓著毛筆。' }
    ],
    /* 理解提問的分類（照課本「閱讀理解提問」學習單）：extract 提取訊息、infer 推論訊息、interpret 詮釋整合、evaluate 比較評估。
       只放題號，不放課文 */
    quizLevels: { qa: 'extract', qd: 'extract', qe: 'extract', qg: 'extract', qb: 'infer', qc: 'infer', qf: 'infer',
      qh: 'interpret', qi: 'interpret', qj: 'evaluate', k1: 'evaluate', k2: 'interpret' },
    /* 詮釋整合、比較評估的鷹架（老師要求：不能只給課文，要教孩子怎麼想、解釋為什麼選這個答案）：
       think 是提示裡「想一想」的兩個步驟（不說答案），why 是「老師教你」的說明。不放課文原句 */
    quizHelp: {
      qh: { think: ['別的孩子約王獻之出去玩，他怎麼做？', '父親突然拔他的筆，筆有沒有被拔走？這表示他寫字的時候怎麼樣？'], why: '王獻之為了練字，連朋友約他玩都不去；寫字時專心到筆都拔不走。他一直求父親教他，也沒有放棄。所以他是一個認真、專心、不輕易放棄的孩子。' },
      qi: { think: ['這一課從頭到尾，都在說誰、在做什麼事？', '新的名字要能說出這一課最重要的事。'], why: '整個故事都在說王獻之怎麼想學寫字、怎麼用心練字，所以可以叫「用心學字的王獻之」。其他名字都沒有說到這一課的重點。' },
      qj: { think: ['王獻之有誰可以教他寫字？', '他自己練字的時候，是隨便寫，還是很用心？'], why: '王獻之的父親是大書法家，可以好好教他；他自己也很用心、很專注。有人教、自己又努力，就很有機會把字寫好。年紀小、毛筆特別，都不是能把字寫好的原因。' }
    },
    /* 「說說看」改成選選看（老師要求：直接說太難）：good 兩個合理的想法（選哪一個都對）、bad 兩個不合理的，why 是老師教你的說明。不放課文原句 */
    talkChoices: {
      k1: { good: ['我會教他寫字，因為他是真的很想學。', '我會先問他為什麼寫，再好好教他練字。'], bad: ['我會把他關在房間裡，不讓他出來吃飯。', '我會叫他以後都不准再碰毛筆了。'], why: '王獻之在牆上寫字，是想證明自己長大、可以學字了。知道他的想法以後，好好教他，比處罰他更好。' },
      k2: { good: ['我想學會跳繩，每天練習一百下。', '我想把字寫漂亮，每天認真寫一頁。'], bad: ['我想學會游泳，可是我從來不下水。', '我想學會騎車，可是跌倒一次就不騎了。'], why: '想學會一件事，就要像王獻之一樣天天練習、不放棄。從來不練、跌倒一次就放棄，是學不會的。' }
    },
    /* 理解提問錯的選項（老師要求：正確答案不要特別長，不然一看就猜到）。長度和正確答案差不多。不放課文原句 */
    quizDistractors: {
      qb: ['想在牆上畫一幅畫，給路人欣賞', '想讓父親生氣，好好的罵自己', '想跟村裡的孩子比賽誰寫得大'],
      qc: ['父親那天很忙，沒有看到牆上的字', '牆壁本來就髒了，要重新油漆', '家人早就幫他把牆上的字擦掉了'],
      qf: ['想把筆拿走，換自己來寫字', '因為王獻之剛才寫錯了字', '想跟兒子玩一個拔河的遊戲'],
      qh: ['調皮、很愛在牆上亂畫', '膽小、很怕被父親罵', '愛玩、一點都不想寫字'],
      qj: ['不能，因為他的年紀太小了', '不能，因為他在牆上亂寫字', '能，因為他的毛筆特別好用']
    },
    hanzi: [
      { id: 'h-拔', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['犮', 's', '']] }, char: '拔', zhuyin: 'ㄅㄚˊ', radical: '手', strokes: 8, words: ['拔起', '拔河'], say: '拔，拔河的拔', cloze: '＿河', img: 'pull-out.png', options: ['拔', '跋', '髮', '披'], clue: '這個字的左邊，是提手旁。', explain: '答案是「拔」，左邊是提手旁；「跋」的左邊是足字旁，「髮」是頭髮的髮。', parts: ['扌', '犮'], story: '左邊是提手旁，右邊的「犮」念起來像「拔」。用手把東西用力拉出來，就是「拔」。', sentence: '我們用力拔河，大家都滿頭大汗。', build: { layout: 'lr', show: ['？', '犮'], answer: '扌', options: ['扌', '足', '口', '木'], clue: '想一想：把東西拉出來，要用身體的哪個部分？' } },
      { id: 'h-潔', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['絜', 's', '']] }, char: '潔', zhuyin: 'ㄐㄧㄝˊ', radical: '水', strokes: 15, words: ['潔白', '清潔'], say: '潔，清潔的潔', cloze: '清＿', img: 'clean-white.png', options: ['潔', '結', '節', '傑'], clue: '這個字的左邊，是三點水。', explain: '答案是「潔」，用水洗乾淨，左邊是三點水；「結」的左邊是糸字旁，「節」的上面是竹字頭。', parts: ['氵', '絜'], story: '左邊是三點水，右邊的「絜」念起來像「潔」。用水洗得乾乾淨淨，就是「潔」。', sentence: '我們把教室打掃得很清潔。', build: { layout: 'lr', show: ['？', '絜'], answer: '氵', options: ['氵', '糸', '木', '扌'], clue: '想一想：要把東西洗乾淨，要用什麼？' } },
      { id: 'h-牆', combo: { layout: 'lr', parts: [['爿', 'm', '木板'], ['嗇', 's', '']] }, char: '牆', zhuyin: 'ㄑㄧㄤˊ', radical: '爿', strokes: 17, words: ['牆壁', '圍牆'], say: '牆，牆壁的牆', cloze: '圍＿', img: 'wall.png', options: ['牆', '將', '醬', '強'], clue: '這個字的左邊是「爿」，右邊是「嗇」。', explain: '答案是「牆」；「將」是將來的將，「醬」是果醬的醬，「強」是強壯的強。', parts: ['爿', '嗇'], story: '左邊的「爿」很久以前像一塊直直的木板，右邊的「嗇」念起來像「牆」。用板子、磚頭圍起來擋住的，就是「牆」。', sentence: '學校的圍牆上畫了好多花。' },
      { id: 'h-壁', combo: { layout: 'tb', parts: [['辟', 's', ''], ['土', 'm', '泥土']] }, char: '壁', zhuyin: 'ㄅㄧˋ', radical: '土', strokes: 16, words: ['牆壁', '隔壁'], say: '壁，牆壁的壁', cloze: '隔＿', img: 'wall.png', options: ['壁', '避', '璧', '劈'], clue: '這個字的下面，是泥土的「土」。', explain: '答案是「壁」，下面是「土」；「避」是躲避的避，有辵字旁；「璧」的下面是「玉」。', parts: ['辟', '土'], story: '上面的「辟」念起來像「壁」，下面是「土」。很久以前的牆，是用泥土堆起來的，所以有「土」。', sentence: '隔壁的小狗每天早上都會叫。', build: { layout: 'tb', show: ['辟', '？'], answer: '土', options: ['土', '玉', '辶', '石'], clue: '想一想：很久以前的牆，是用什麼堆起來的？' } },
      { id: 'h-往', combo: { type: '形聲字', pict: '左邊的雙人旁和走路有關，右邊的部分很久以前念起來像「往」。朝著一個地方走過去，就是「往」。' }, char: '往', zhuyin: 'ㄨㄤˇ', radical: '彳', strokes: 8, words: ['來來往往', '往前'], say: '往，來來往往的往', cloze: '＿前', img: 'busy-street.png', options: ['往', '住', '注', '柱'], clue: '這個字的左邊，是雙人旁。', explain: '答案是「往」，左邊是雙人旁；「住」的左邊是單人旁，「注」的左邊是三點水。', parts: ['彳', '主'], story: '左邊是雙人旁，和走路有關。朝著前面一直走過去，就是「往」。', sentence: '請大家往前走，不要停下來。', build: { layout: 'lr', show: ['？', '主'], answer: '彳', options: ['彳', '亻', '氵', '木'], clue: '想一想：「住」的左邊是單人旁；和走路有關的，要再多一撇。' } },
      { id: 'h-究', combo: { layout: 'tb', parts: [['穴', 'm', '洞'], ['九', 's', '']] }, char: '究', zhuyin: 'ㄐㄧㄡˋ', radical: '穴', strokes: 7, words: ['究竟', '研究'], say: '究，究竟的究', cloze: '＿竟', img: 'wonder.png', options: ['究', '空', '突', '穿'], clue: '這個字的上面是穴字頭，下面是「九」。', explain: '答案是「究」；「空」的下面是「工」，「突」的下面是「犬」，「穿」的下面是「牙」。', parts: ['穴', '九'], story: '上面的穴字頭像一個洞，下面的「九」念起來像「究」。鑽進洞裡，一直找到最裡面，想知道到底是什麼，就是「究」。', sentence: '弟弟想知道，小雞究竟是怎麼孵出來的。', build: { layout: 'tb', show: ['？', '九'], answer: '穴', options: ['穴', '宀', '艹', '雨'], clue: '想一想：要找到洞的最裡面，上面要放像一個洞的部首。' } },
      { id: 'h-膽', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['詹', 's', '']] }, char: '膽', zhuyin: 'ㄉㄢˇ', radical: '肉', strokes: 17, words: ['大膽', '膽小'], say: '膽，大膽的膽', cloze: '＿小', img: 'brave.png', options: ['膽', '擔', '瞻', '誕'], clue: '這個字的左邊是肉字旁，和身體有關。', explain: '答案是「膽」；「擔」是擔心的擔，左邊是提手旁；「瞻」的左邊是「目」。', parts: ['月', '詹'], story: '左邊的「月」是肉字旁，和身體有關，右邊的「詹」念起來像「膽」。很久以前的人以為，勇氣藏在身體裡的膽，所以不害怕叫「大膽」。', sentence: '妹妹很膽小，不敢一個人睡覺。', build: { layout: 'lr', show: ['？', '詹'], answer: '月', options: ['月', '扌', '目', '言'], clue: '想一想：膽是身體裡的器官，左邊要放和身體有關的部首。' } },
      { id: 'h-罰', combo: { type: '會意字', pict: '上面的「罒」像一張網子，下面有「言」和立刀旁。做錯事的人被網子抓住，要聽大人說道理、接受懲罰，就是「罰」。' }, char: '罰', zhuyin: 'ㄈㄚˊ', radical: '网', strokes: 14, words: ['處罰', '罰站'], say: '罰，處罰的罰', cloze: '＿站', img: 'punish.png', options: ['罰', '罪', '罵', '置'], clue: '這個字的上面像一張網子，下面有「言」。', explain: '答案是「罰」；「罪」的下面是「非」，「罵」的下面是「馬」，「置」的下面是「直」。', parts: ['罒', '言', '刂'], story: '上面的「罒」像網子，下面是「言」和立刀旁。做錯事被抓住，要聽大人說道理、接受懲罰，就是「罰」。', sentence: '上課吵鬧的同學，被老師罰站。' },
      { id: 'h-父', combo: { type: '象形字', pict: '很久以前，「父」像一隻手拿著工具的樣子。拿著工具辛苦工作、照顧全家的人，就是父親。' }, char: '父', zhuyin: 'ㄈㄨˋ', radical: '父', strokes: 4, words: ['父親', '父母'], say: '父，父親的父', cloze: '＿母', img: 'father.png', options: ['父', '交', '文', '支'], clue: '這個字的上面是兩點，下面像打一個叉。', explain: '答案是「父」；「交」和「文」的上面是一點一橫，「支」的上面是「十」。', parts: ['父'], story: '「父」很久以前像一隻手拿著工具。拿著工具工作、照顧全家的人，就是父親。', sentence: '父親節那天，我畫了一張卡片送給爸爸。' },
      { id: 'h-練', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['柬', 's', '']] }, char: '練', zhuyin: 'ㄌㄧㄢˋ', radical: '糸', strokes: 15, words: ['練字', '練習'], say: '練，練習的練', cloze: '＿習', img: 'practice-writing.png', options: ['練', '煉', '鍊', '揀'], clue: '這個字的左邊，是糸字旁。', explain: '答案是「練」，左邊是糸字旁；「煉」的左邊是「火」，「鍊」的左邊是「金」，「揀」的左邊是提手旁。', parts: ['糸', '柬'], story: '左邊的糸字旁是絲線，右邊的「柬」念起來像「練」。很久以前，要把絲線一次又一次的煮、洗，才會又白又軟。一次又一次的做，就是「練」。', sentence: '我每天都練習寫字。', build: { layout: 'lr', show: ['？', '柬'], answer: '糸', options: ['糸', '火', '金', '扌'], clue: '想一想：很久以前，要把絲線一次又一次的煮、洗。左邊要放和絲線有關的部首。' } },
      { id: 'h-肯', combo: { type: '會意字', pict: '上面是「止」，下面的「月」是肉。很久以前說的是骨頭上連著的肉，後來變成「願意、答應」的意思。' }, char: '肯', zhuyin: 'ㄎㄣˇ', radical: '肉', strokes: 8, words: ['不肯', '肯定'], say: '肯，肯定的肯', cloze: '＿定', img: 'refuse.png', options: ['肯', '背', '胃', '青'], clue: '這個字的上面是「止」，下面是「月」。', explain: '答案是「肯」；「背」的上面是「北」，「胃」的上面是「田」，「青」的上面是「龶」。', parts: ['止', '月'], story: '上面是「止」，下面的「月」是肉字旁。後來「肯」變成願意、答應的意思，不願意就是「不肯」。', sentence: '弟弟不肯吃青菜，媽媽好頭痛。', build: { layout: 'tb', show: ['？', '月'], answer: '止', options: ['止', '北', '田', '土'], clue: '想一想：「步」的上半部，就是這個字的上面。' } },
      { id: 'h-願', combo: { layout: 'lr', parts: [['原', 's', ''], ['頁', 'm', '頭']] }, char: '願', zhuyin: 'ㄩㄢˋ', radical: '頁', strokes: 19, words: ['不願', '心願'], say: '願，心願的願', cloze: '心＿', img: 'unwilling.png', options: ['願', '源', '原', '顧'], clue: '這個字的左邊是「原」，右邊是「頁」。', explain: '答案是「願」；「源」的左邊是三點水，「原」的右邊沒有「頁」，「顧」的左邊是「雇」。', parts: ['原', '頁'], story: '左邊的「原」念起來像「願」，右邊的「頁」很久以前是畫一個人的頭。頭腦、心裡想要的事，就是「願」。', sentence: '我的心願是當一位老師。', build: { layout: 'lr', show: ['原', '？'], answer: '頁', options: ['頁', '見', '力', '欠'], clue: '想一想：心願是頭腦裡想的事，右邊的部首很久以前是畫一個人的頭。' } },
      { id: 'h-棄', combo: { type: '會意字', pict: '很久以前，「棄」像兩隻手拿著畚箕，把不要的東西倒掉。把東西丟掉、不要了，就是「棄」。' }, char: '棄', zhuyin: 'ㄑㄧˋ', radical: '木', strokes: 11, words: ['放棄', '丟棄'], say: '棄，放棄的棄', cloze: '放＿', img: 'give-up.png', options: ['棄', '葉', '素', '奔'], clue: '這個字的上面是一點一橫和「厶」，下面有「木」。', explain: '答案是「棄」；「葉」的上面是草字頭，「素」的下面是「糸」，「奔」的下面是「卉」。', parts: ['亠', '厶', '丗', '木'], story: '很久以前，「棄」像兩隻手拿著畚箕，把不要的東西倒掉。丟掉、不要了，就是「棄」。', sentence: '不管題目多難，哥哥都不會輕易放棄。' },
      { id: 'h-即', combo: { type: '會意字', pict: '左邊像一碗香香的飯，右邊像一個人跪坐著，靠近碗、馬上要吃飯了。靠近、馬上，就是「即」。' }, char: '即', zhuyin: 'ㄐㄧˊ', radical: '卩', strokes: 7, words: ['即使', '立即'], say: '即，立即的即', cloze: '立＿', img: 'even-rain.png', options: ['即', '既', '節', '卻'], clue: '這個字的右邊，像一個人跪坐著的「卩」。', explain: '答案是「即」；「既」的右邊是「旡」，「節」的上面有竹字頭，「卻」的左邊是「去」。', parts: ['皀', '卩'], story: '左邊像一碗飯，右邊像一個人跪坐著，靠近碗、馬上要吃了。所以「即」有馬上的意思。', sentence: '聽到鐘聲，大家立即排好隊。' },
      { id: 'h-村', combo: { layout: 'lr', parts: [['木', 'm', '樹木'], ['寸', 's', '']] }, char: '村', zhuyin: 'ㄘㄨㄣ', radical: '木', strokes: 7, words: ['村子', '鄉村'], say: '村，鄉村的村', cloze: '鄉＿', img: 'village.png', options: ['村', '材', '杖', '林'], clue: '這個字的左邊是木字旁，右邊是「寸」。', explain: '答案是「村」；「材」的右邊是「才」，「杖」的右邊是「丈」，「林」是兩個「木」。', parts: ['木', '寸'], story: '左邊是「木」，右邊的「寸」念起來像「村」。很多人家住在樹林旁邊，就是「村」。', sentence: '奶奶住在山邊的小村子裡。', build: { layout: 'lr', show: ['木', '？'], answer: '寸', options: ['寸', '才', '丈', '木'], clue: '想一想：右邊的部分念起來很像這個字，「時」的右下角也有它。' } },
      { id: 'h-專', combo: { type: '會意字', pict: '上面像紡線用的紡錘，下面的「寸」是手。用手一心一意的轉著紡錘，就是「專」，專心的意思。' }, char: '專', zhuyin: 'ㄓㄨㄢ', radical: '寸', strokes: 11, words: ['專注', '專心'], say: '專，專心的專', cloze: '＿心', img: 'focus.png', options: ['專', '傳', '轉', '團'], clue: '這個字的下面是「寸」，旁邊沒有別的部首。', explain: '答案是「專」；「傳」多了單人旁，「轉」多了車字旁，「團」的外面多了大方框。', parts: ['叀', '寸'], story: '上面像紡線用的紡錘，下面的「寸」是手。用手一心一意的轉紡錘，就是「專」。', sentence: '上課時，我專心聽老師說話。' },
      { id: 'h-仍', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['乃', 's', '']] }, char: '仍', zhuyin: 'ㄖㄥˊ', radical: '人', strokes: 4, words: ['仍然', '仍舊'], say: '仍，仍然的仍', cloze: '＿舊', img: 'still-reading.png', options: ['仍', '扔', '奶', '乃'], clue: '這個字的左邊，是單人旁。', explain: '答案是「仍」，左邊是單人旁；「扔」的左邊是提手旁，「奶」的左邊是女字旁。', parts: ['亻', '乃'], story: '左邊是單人旁，右邊的「乃」念起來有點像「仍」。人還是跟以前一樣、沒有改變，就是「仍」。', sentence: '雨停了，弟弟仍然坐在窗邊看書。', build: { layout: 'lr', show: ['？', '乃'], answer: '亻', options: ['亻', '扌', '女', '口'], clue: '想一想：「扔」是用手丟；這個字說的是人，左邊放什麼？' } },
      { id: 'h-牢', combo: { layout: 'tb', parts: [['宀', 'm', '屋子'], ['牛', 'm', '牛']] }, char: '牢', zhuyin: 'ㄌㄠˊ', radical: '牛', strokes: 7, words: ['牢牢', '牢固'], say: '牢，牢固的牢', cloze: '＿固', img: 'hold-tight.png', options: ['牢', '宇', '守', '窄'], clue: '這個字的上面是寶蓋頭，下面是一頭牛。', explain: '答案是「牢」；「宇」的下面是「于」，「守」的下面是「寸」，「窄」的上面是穴字頭。', parts: ['宀', '牛'], story: '上面的寶蓋頭像屋頂，下面是「牛」。把牛關在很結實的欄圈裡，跑不出來，就是「牢」。', sentence: '這座橋蓋得很牢固，颱風來了也不怕。', build: { layout: 'tb', show: ['宀', '？'], answer: '牛', options: ['牛', '子', '于', '寸'], clue: '想一想：很久以前，人們把什麼會耕田的動物關在欄圈裡？' } },
      { id: 'h-嚇', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['赫', 's', '']] }, char: '嚇', zhuyin: 'ㄒㄧㄚˋ', radical: '口', strokes: 17, words: ['嚇一跳', '驚嚇'], say: '嚇，嚇一跳的嚇', cloze: '驚＿', img: 'startled.png', options: ['嚇', '赫', '喊', '啦'], clue: '這個字的左邊，是口字旁。', explain: '答案是「嚇」，左邊是口字旁；「赫」沒有口字旁，「喊」的右邊是「咸」。', parts: ['口', '赫'], story: '左邊是口字旁，右邊的「赫」念起來像「嚇」。用嘴巴突然大叫，讓別人害怕，就是「嚇」。', sentence: '打雷的聲音好大，把我嚇了一跳。', build: { layout: 'lr', show: ['？', '赫'], answer: '口', options: ['口', '扌', '日', '目'], clue: '想一想：突然大叫讓人害怕，要用到嘴巴。' } },
      { id: 'h-勁', combo: { layout: 'lr', parts: [['巠', 's', ''], ['力', 'm', '力氣']] }, char: '勁', zhuyin: 'ㄐㄧㄣˋ', radical: '力', strokes: 9, words: ['有勁', '使勁'], say: '勁，使勁的勁', cloze: '使＿', img: 'strong-grip.png', options: ['勁', '經', '輕', '頸'], clue: '這個字的右邊，是力氣的「力」。', explain: '答案是「勁」，右邊是「力」；「經」的左邊是糸字旁，「輕」的左邊是「車」，「頸」的右邊是「頁」。', parts: ['巠', '力'], story: '左邊的「巠」念起來像「勁」，右邊是「力」。很有力氣，就是「有勁」。', sentence: '大家一起使勁，把大箱子推上樓。', build: { layout: 'lr', show: ['巠', '？'], answer: '力', options: ['力', '刀', '又', '寸'], clue: '想一想：「男」的下面和「加」的左邊，都有這個部首。' } }
    ],
    vocab: [
      { id: 'v-拔', cloze: true, clozeOptions: ['拔', '種', '摘', '洗'], word: '拔', meaning: '用力拉，把東西拉出來。', example: '爺爺蹲在菜園裡＿草。', img: 'pull-out.png', options: ['拔', '村', '父親', '有勁'] },
      { id: 'v-潔白', cloze: true, clozeOptions: ['潔白', '漆黑', '髒亂', '破舊'], word: '潔白', meaning: '乾淨，顏色像雪一樣。', example: '新買的球鞋＿＿得像雪一樣。', img: 'clean-white.png', options: ['潔白', '牆壁', '村', '練字'] },
      { id: 'v-牆壁', word: '牆壁', meaning: '房子四周或房間中間，用磚頭、水泥做的一面一面的牆。', example: '弟弟用蠟筆在＿＿上亂畫，被媽媽發現了。', img: 'wall.png', options: ['牆壁', '父親', '村', '專注'] },
      { id: 'v-來來往往', cloze: true, clozeOptions: ['來來往往', '安安靜靜', '空空蕩蕩', '冷冷清清'], word: '來來往往', meaning: '人或車子一直走過去、又走回去，不停的經過。', example: '夜市裡人潮＿＿＿＿，好熱鬧。', img: 'busy-street.png', options: ['來來往往', '牢牢', '究竟', '仍然'] },
      { id: 'v-究竟', cloze: true, clozeOptions: ['究竟', '一定', '已經', '忽然'], word: '究竟', meaning: '到底。', example: '桌上的蛋糕，＿＿是誰吃掉的？', img: 'wonder.png', options: ['究竟', '即使', '仍然', '不肯'] },
      { id: 'v-大膽', word: '大膽', meaning: '不害怕，有勇氣。', example: '他很＿＿，一個人走進黑漆漆的山洞。', img: 'brave.png', options: ['大膽', '有勁', '潔白', '專注'] },
      { id: 'v-處罰', word: '處罰', meaning: '做錯了事，要受到懲罰。', example: '偷拿別人的東西，會被＿＿。', img: 'punish.png', options: ['處罰', '放棄', '練字', '父親'] },
      { id: 'v-父親', word: '父親', meaning: '爸爸。', example: '＿＿節那天，我送爸爸一張卡片。', img: 'father.png', options: ['父親', '村', '牆壁', '大膽'] },
      { id: 'v-練字', cloze: true, clozeOptions: ['練字', '玩球', '睡覺', '唱歌'], word: '練字', meaning: '一次又一次的寫，把筆畫寫得更漂亮。', example: '姐姐每天晚上拿著毛筆＿＿。', img: 'practice-writing.png', options: ['練字', '處罰', '嚇一跳', '拔'] },
      { id: 'v-不肯', cloze: true, clozeOptions: ['不肯', '很想', '喜歡', '答應'], word: '不肯', meaning: '說什麼都沒有要答應。', example: '妹妹＿＿把玩具借給弟弟。', img: 'refuse.png', options: ['不肯', '仍然', '即使', '牢牢'] },
      { id: 'v-不願', word: '不願', meaning: '心裡不想、不喜歡這樣做。', example: '天氣好熱，他＿＿出門，只想待在家。', img: 'unwilling.png', options: ['不願', '大膽', '潔白', '有勁'] },
      { id: 'v-放棄', cloze: true, clozeOptions: ['放棄', '加油', '努力', '堅持'], word: '放棄', meaning: '不想再做下去，不要了。', example: '這題好難，可是我不想＿＿，還要再想一想。', img: 'give-up.png', options: ['放棄', '專注', '處罰', '究竟'] },
      { id: 'v-即使', cloze: true, clozeOptions: ['即使', '因為', '所以', '而且'], word: '即使', meaning: '就算是。', example: '＿＿下大雨，爸爸也會來接我。', img: 'even-rain.png', options: ['即使', '究竟', '仍然', '不肯'] },
      { id: 'v-村', cloze: true, clozeOptions: ['村', '海', '山', '河'], word: '村', meaning: '鄉下很多人家住在一起的地方。', example: '爺爺住的小＿子，四周都是稻田。', img: 'village.png', options: ['村', '牆壁', '父親', '拔'] },
      { id: 'v-專注', cloze: true, clozeOptions: ['專注', '分心', '吵鬧', '偷懶'], word: '專注', meaning: '把心思都放在一件事情上。', example: '他＿＿的拼著拼圖，連媽媽叫他都沒聽見。', img: 'focus.png', options: ['專注', '大膽', '潔白', '嚇一跳'] },
      { id: 'v-仍然', cloze: true, clozeOptions: ['仍然', '已經', '不再', '剛剛'], word: '仍然', meaning: '還是一樣，沒有改變。', example: '天已經黑了，哥哥＿＿在操場上練跑。', img: 'still-reading.png', options: ['仍然', '即使', '究竟', '有勁'] },
      { id: 'v-牢牢', cloze: true, clozeOptions: ['牢牢', '輕輕', '鬆鬆', '慢慢'], word: '牢牢', meaning: '抓得很緊，不會鬆開。', example: '過吊橋時，我＿＿的抓住繩子。', img: 'hold-tight.png', options: ['牢牢', '來來往往', '仍然', '不願'] },
      { id: 'v-嚇一跳', word: '嚇一跳', meaning: '突然被驚到，心裡一震。', example: '弟弟從門後跑出來大叫，我＿＿＿。', img: 'startled.png', options: ['嚇一跳', '有勁', '處罰', '練字'] },
      { id: 'v-有勁', word: '有勁', meaning: '很有力氣。', example: '哥哥的手很＿＿，一下子就打開了瓶蓋。', img: 'strong-grip.png', options: ['有勁', '大膽', '牢牢', '潔白'] }
    ],
    /* 生字語詞：每個生字再學一個課本以外、孩子聽得懂的語詞 */
    charwords: [
      { id: 'cw-拔', char: '拔', img: 'cw-tug-of-war.png', charMeaning: '用力拉出來。', word: '拔河', meaning: '兩隊拉著一條長繩子，比比看哪一隊的力氣大。', example: '運動會上，我們班和隔壁班比＿＿。', options: ['拔河', '清潔', '膽小', '立即'] },
      { id: 'cw-潔', char: '潔', img: 'cw-clean-room.png', charMeaning: '乾淨。', word: '清潔', meaning: '乾乾淨淨，沒有髒東西。', example: '大家一起打掃，讓教室保持＿＿。', options: ['清潔', '罰站', '專心', '往前'] },
      { id: 'cw-牆', char: '牆', img: 'cw-fence-wall.png', charMeaning: '用磚頭圍起來、擋住的東西。', word: '圍牆', meaning: '圍在房子或學校四周的牆。', example: '小貓跳上學校的＿＿，在上面散步。', options: ['圍牆', '心願', '使勁', '研究'] },
      { id: 'cw-壁', char: '壁', img: 'cw-neighbor.png', charMeaning: '牆。', word: '隔壁', meaning: '旁邊的那一間房子或教室。', example: '住在＿＿的阿姨，送我們一盒水果。', options: ['隔壁', '父母', '驚嚇', '牢固'] },
      { id: 'cw-往', char: '往', img: 'cw-walk-forward.png', charMeaning: '朝著某個方向去。', word: '往前', meaning: '朝著前面的方向。', example: '排隊時，大家一個跟著一個＿＿走。', options: ['往前', '鄉村', '丟棄', '肯定'] },
      { id: 'cw-究', char: '究', img: 'cw-scientist.png', charMeaning: '仔細找出原因。', word: '研究', meaning: '仔細的觀察，想辦法找出答案。', example: '科學家在＿＿海裡的魚為什麼會發光。', options: ['研究', '拔河', '仍舊', '圍牆'] },
      { id: 'cw-膽', char: '膽', img: 'cw-scared-cat.png', charMeaning: '勇氣。', word: '膽小', meaning: '很容易害怕，沒有勇氣。', example: '小貓很＿＿，聽到聲音就躲到床底下。', options: ['膽小', '練習', '立即', '清潔'] },
      { id: 'cw-罰', char: '罰', img: 'cw-stand-corner.png', charMeaning: '做錯事要受到的懲罰。', word: '罰站', meaning: '做錯事，被要求站著想一想。', example: '他上課一直講話，被老師叫去＿＿。', options: ['罰站', '心願', '往前', '使勁'] },
      { id: 'cw-父', char: '父', img: 'cw-parents.png', charMeaning: '爸爸。', word: '父母', meaning: '爸爸和媽媽。', example: '放學後，＿＿一起來學校接我。', options: ['父母', '研究', '隔壁', '牢固'] },
      { id: 'cw-練', char: '練', img: 'cw-jump-rope.png', charMeaning: '一次又一次的學。', word: '練習', meaning: '一次又一次的做，讓自己做得更好。', example: '每天＿＿跳繩，我現在可以跳一百下。', options: ['練習', '罰站', '鄉村', '驚嚇'] },
      { id: 'cw-肯', char: '肯', img: 'cw-dark-clouds.png', charMeaning: '願意；確定。', word: '肯定', meaning: '確定，一定是這樣。', example: '天這麼黑，等一下＿＿會下雨。', options: ['肯定', '膽小', '圍牆', '專心'] },
      { id: 'cw-願', char: '願', img: 'cw-birthday-wish.png', charMeaning: '心裡希望的事。', word: '心願', meaning: '心裡最想要實現的希望。', example: '我的生日＿＿，是全家一起去露營。', options: ['心願', '拔河', '丟棄', '仍舊'] },
      { id: 'cw-棄', char: '棄', img: 'cw-litter.png', charMeaning: '丟掉，不要了。', word: '丟棄', meaning: '把東西丟掉，不要了。', example: '不要隨便＿＿垃圾，要丟進垃圾桶。', options: ['丟棄', '清潔', '肯定', '往前'] },
      { id: 'cw-即', char: '即', img: 'cw-fire-drill.png', charMeaning: '馬上。', word: '立即', meaning: '馬上，一點也不等。', example: '聽到警報聲，大家＿＿往外跑。', options: ['立即', '父母', '研究', '使勁'] },
      { id: 'cw-村', char: '村', img: 'cw-countryside.png', charMeaning: '鄉下人家住在一起的地方。', word: '鄉村', meaning: '在鄉下，有田、有山的地方。', example: '＿＿的空氣好新鮮，晚上還看得到星星。', options: ['鄉村', '隔壁', '練習', '罰站'] },
      { id: 'cw-專', char: '專', img: 'cw-homework.png', charMeaning: '一心一意。', word: '專心', meaning: '把心思都放在一件事上，不去想別的。', example: '寫功課要＿＿，不要一邊看電視。', options: ['專心', '心願', '牢固', '膽小'] },
      { id: 'cw-仍', char: '仍', img: 'cw-old-friends.png', charMeaning: '還是、照樣。', word: '仍舊', meaning: '還是跟以前一樣。', example: '雖然搬家了，我們＿＿是好朋友。', options: ['仍舊', '驚嚇', '拔河', '肯定'] },
      { id: 'cw-牢', char: '牢', img: 'cw-sturdy-table.png', charMeaning: '很緊、很穩，不會壞。', word: '牢固', meaning: '很結實，不容易壞掉或倒下來。', example: '這張桌子很＿＿，站上去也不會搖。', options: ['牢固', '立即', '圍牆', '丟棄'] },
      { id: 'cw-嚇', char: '嚇', img: 'cw-birds-fly.png', charMeaning: '害怕、讓人害怕。', word: '驚嚇', meaning: '突然被嚇到，心裡很害怕。', example: '小鳥受到＿＿，一下子全部飛走了。', options: ['驚嚇', '鄉村', '往前', '專心'] },
      { id: 'cw-勁', char: '勁', img: 'cw-open-jar.png', charMeaning: '力氣。', word: '使勁', meaning: '用很大的力氣。', example: '瓶蓋好緊，我＿＿一轉才打開。', options: ['使勁', '仍舊', '研究', '清潔'] }
    ],
    /* 生字變成語：課本延伸成語，解釋和例句改成孩子聽得懂的話 */
    idioms: [
      { id: 'i-一毛不拔', situationImg: 'id-stingy.png',
        anim: { bg: 'room', a: { boy: ['🧒', 22, 62, 14], cookie: ['🍪', 44, 62, 10], girl: ['👧', 74, 62, 14], ask: ['💬', 74, 30, 10, 'h'], no: ['🚫', 40, 30, 11, 'h'] },
          s: [['小明有一大包餅乾。', [['pop', 'cookie']]],
            ['同學問：「可以分我一片嗎？」', [['in', 'ask'], ['wig', 'ask']]],
            ['小明把餅乾抱得緊緊的。', [['out', 'ask'], ['mv', 'cookie', [26, 64, 800]], ['shake', 'boy']]],
            ['一片也不給，好小氣！', [['in', 'no'], ['pop', 'no']]]] },
        idiom: '一毛不拔', char: '拔', meaning: '非常小氣，一點點東西都捨不得給別人。', example: '他一毛不拔，連一顆糖都不肯分給弟弟。', situation: '小明有一大包餅乾，同學想吃一片，他緊緊抱著不給，一片也不肯分。',
        fill: { options: ['他有好多糖果，卻＿＿＿＿，一顆也不分給別人。', '她把零用錢都捐出來幫助別人，真是＿＿＿＿。'], clue: '提示：哪一句是很小氣、什麼都不肯給？', explain: '第一句用得對：有很多糖果卻一顆也不分，很小氣。把錢捐出來幫助別人，剛好相反。' } },
      { id: 'i-家徒四壁', situationImg: 'id-empty-home.png',
        anim: {
          fix: { bg: 'farm', a: { house: ['🏚️', 58, 54, 24], boy: ['🧒', 26, 66, 13], book: ['📖', 38, 70, 9] }, s: { 1: [['shine', 'house']], 2: [['wig', 'boy']], 3: [['shake', 'house']], 4: [['in', 'book'], ['bob', 'boy']] } },
          bg: 'home', a: { house: ['🏚️', 50, 48, 22], boy: ['🧒', 28, 68, 12], web: ['🕸️', 72, 30, 10, 'h'], wind: ['💨', 80, 60, 10, 'h'], book: ['📖', 28, 44, 9, 'h'] },
          s: [['阿福的家，好舊好舊。', [['pop', 'house']]],
            ['屋子裡沒有桌子，也沒有床。', [['in', 'web'], ['in', 'wind'], ['mv', 'wind', [20, 60, 1200]]]],
            ['只看得到四面空空的牆。', [['shake', 'house']]],
            ['可是阿福還是認真讀書。', [['in', 'book'], ['bob', 'book'], ['jump', 'boy']]]] },
        idiom: '家徒四壁', char: '壁', meaning: '家裡很窮，除了四面牆，什麼東西都沒有。', example: '他小時候家徒四壁，可是他很努力讀書。', situation: '阿福的家裡沒有桌子、沒有床，只看得到四面空空的牆，生活很辛苦。',
        fill: { options: ['以前爺爺家很窮，＿＿＿＿，連一張床都沒有。', '他家有好大的電視和好多玩具，真是＿＿＿＿。'], clue: '提示：哪一句是家裡很窮、什麼都沒有？', explain: '第一句用得對：家裡窮得連床都沒有。家裡有好多東西，剛好相反。' } },
      { id: 'i-如願以償', situationImg: 'id-ride-bike.png',
        anim: {
          fix: { a: { bike: ['🚲', 22, 76, 17], girl: ['👧', 20, 58, 13] }, s: { 2: [['shake', 'girl'], ['shake', 'bike']], 3: [['mv', 'bike', [76, 76, 1200]], ['mv', 'girl', [74, 58, 1200]]] } },
          bg: 'park', a: { girl: ['👧', 20, 60, 12], bike: ['🚲', 20, 74, 14], heart: ['💖', 50, 26, 11, 'h'], flag: ['🏁', 86, 70, 12], star: ['✨', 72, 30, 10, 'h'] },
          s: [['小美好想學會騎腳踏車。', [['in', 'heart'], ['bob', 'heart']]],
            ['她每天都在公園練習。', [['out', 'heart'], ['wig', 'bike'], ['shake', 'girl']]],
            ['練了好久，她終於騎到終點！', [['mv', 'bike', [78, 74, 1500]], ['mv', 'girl', [78, 60, 1500]]]],
            ['心裡想要的事，做到了！', [['in', 'star'], ['pop', 'star'], ['jump', 'girl']]]] },
        idiom: '如願以償', char: '願', meaning: '心裡想要的事情，終於做到了。', example: '練了一整年，他終於如願以償，當上了跑步選手。', situation: '小美一直想學會騎腳踏車，每天練習，終於可以自己騎著繞操場一圈。',
        fill: { options: ['他天天存零用錢，終於＿＿＿＿，買到了想要的書。', '他不小心把杯子打破了，真是＿＿＿＿。'], clue: '提示：哪一句是心裡想要的事，終於做到了？', explain: '第一句用得對：存了好久的錢，終於買到想要的書。打破杯子，跟完成心願沒有關係。' } },
      { id: 'i-一觸即發', situationImg: 'id-about-to-fight.png',
        anim: {
          fix: { a: { kid: null }, s: { 3: [['in', 'bolt'], ['wig', 'bolt'], ['shake', 'a'], ['shake', 'b']] } },
          bg: 'school', a: { a: ['🧒', 30, 62, 12], b: ['👦', 70, 62, 12], ball: ['⚽', 50, 76, 9], angry: ['💢', 50, 30, 11, 'h'], bolt: ['⚡', 50, 44, 12, 'h'], teacher: ['🧑‍🏫', 88, 46, 12, 'h'] },
          s: [['兩個人都想要這顆球。', [['pop', 'ball']]],
            ['你一句，我一句，越吵越大聲。', [['in', 'angry'], ['shake', 'a'], ['shake', 'b']]],
            ['好像再說一句，就要打起來了！', [['in', 'bolt'], ['wig', 'bolt']]],
            ['老師趕快過來勸他們。', [['out', 'bolt'], ['in', 'teacher'], ['mv', 'teacher', [62, 40, 1000]]]]] },
        idiom: '一觸即發', char: '即', meaning: '情況很緊張，好像一碰就會吵起來、出事情。', example: '兩隊吵得好大聲，一場大吵架一觸即發。', situation: '兩個人為了搶球，越吵越大聲，臉都氣紅了，好像再說一句就要打起來。',
        fill: { options: ['他們兩個越吵越兇，一場打架＿＿＿＿，老師趕快過來了。', '大家安安靜靜的看書，教室裡＿＿＿＿。'], clue: '提示：哪一句的情況很緊張，好像一碰就要出事？', explain: '第一句用得對：兩個人越吵越兇，快要打起來了。大家安靜看書，一點也不緊張。' } },
      { id: 'i-專心致志', situationImg: 'id-drawing-focus.png',
        anim: { bg: 'desk', a: { kid: ['🧒', 50, 62, 14], pen: ['✏️', 64, 72, 9], tv: ['📺', 14, 40, 12], toy: ['🧸', 86, 72, 10], noise: ['🔊', 14, 18, 9, 'h'], star: ['⭐', 50, 24, 10, 'h'] },
          s: [['小華坐在桌前畫畫。', [['wig', 'pen']]],
            ['電視開著，好吵好吵。', [['in', 'noise'], ['shake', 'tv']]],
            ['小華一點也不分心。', [['bob', 'kid']]],
            ['一筆一筆，畫完了一幅畫！', [['in', 'star'], ['pop', 'star']]]] },
        idiom: '專心致志', char: '專', meaning: '把全部的心思都放在一件事情上。', example: '哥哥專心致志的做模型，連飯都忘了吃。', situation: '小華在畫畫，弟弟在旁邊玩、電視也開著，他都沒有分心，一筆一筆畫得好認真。',
        fill: { options: ['姐姐＿＿＿＿的彈鋼琴，連我叫她都沒聽到。', '他一邊寫功課一邊看電視，真是＿＿＿＿。'], clue: '提示：哪一句是一心一意、沒有分心？', explain: '第一句用得對：姐姐彈琴很專心，連別人叫她都沒聽到。一邊寫功課一邊看電視，是分心。' } },
      { id: 'i-亡羊補牢', situationImg: 'id-fix-fence.png',
        anim: { bg: 'farm', a: { farmer: ['👨‍🌾', 18, 62, 13], s1: ['🐑', 46, 66, 10], s2: ['🐑', 58, 72, 10], run: ['🐑', 70, 66, 10], hole: ['🕳️', 82, 74, 10], tool: ['🔨', 82, 52, 10, 'h'], ok: ['✅', 82, 30, 10, 'h'] },
          s: [['羊圈破了一個洞。', [['pop', 'hole']]],
            ['一隻羊從洞裡跑走了！', [['mv', 'run', [110, 66, 1400]]]],
            ['農夫趕快把洞補好。', [['in', 'tool'], ['wig', 'tool'], ['out', 'hole']]],
            ['剩下的羊，再也不會跑掉了。', [['in', 'ok'], ['bob', 's1'], ['bob', 's2']]]] },
        idiom: '亡羊補牢', char: '牢', meaning: '做錯事以後，趕快想辦法改過來，還來得及。', example: '上次忘了帶作業，這次我亡羊補牢，前一天就把書包整理好。', situation: '農夫的羊從破洞跑走了一隻，他馬上把羊圈的破洞補好，剩下的羊就不會再跑掉了。',
        fill: { options: ['考試沒考好，我現在＿＿＿＿，每天認真複習。', '他天天認真練習，第一次比賽就得了冠軍，真是＿＿＿＿。'], clue: '提示：哪一句是做錯事以後，趕快想辦法改過來？', explain: '第一句用得對：沒考好以後，趕快認真複習補救。第二句沒有做錯事，不用補救。' } }
    ],
    /* 改錯字：sentence 是正確的句子，畫面上會把 char 換成 wrong；options 的第一個是正確的字。
       clue 只說語詞的意思，不能出現正確的字。 */
    fix: [
      { id: 'fx-拔', char: '拔', wrong: '跋', sentence: '弟弟用力把蘿蔔拔出來。', options: ['拔', '跋', '披'], clue: '這裡是說用手把東西拉出來，想一想，哪一個字的左邊是提手旁？', explain: '要改成「拔」。用手拉出來是「拔」，左邊是提手旁；「跋」的左邊是足字旁。' },
      { id: 'fx-潔', char: '潔', wrong: '結', sentence: '醫生的衣服很潔白。', options: ['潔', '結', '節'], clue: '這裡是說很乾淨，想一想，哪一個字的左邊是三點水？', explain: '要改成「潔」。乾淨是「潔白」，左邊是三點水；「結」的左邊是糸字旁。' },
      { id: 'fx-牆', char: '牆', wrong: '將', sentence: '小貓跳上了圍牆。', options: ['牆', '將', '醬'], clue: '這裡是說圍在房子四周的東西，想一想，哪一個字的右邊是「嗇」？', explain: '要改成「牆」。圍在四周的是「圍牆」；「將」是將來的將。' },
      { id: 'fx-壁', char: '壁', wrong: '避', sentence: '住在隔壁的阿姨很親切。', options: ['壁', '避', '璧'], clue: '這裡是說旁邊的那一間，想一想，哪一個字的下面是「土」？', explain: '要改成「壁」。旁邊那一間是「隔壁」，下面是「土」；「避」是躲避的避。' },
      { id: 'fx-往', char: '往', wrong: '住', sentence: '請大家往前走。', options: ['往', '住', '注'], clue: '這裡是說朝著前面走，想一想，哪一個字的左邊是雙人旁？', explain: '要改成「往」。朝前面走是「往前」，左邊是雙人旁；「住」的左邊是單人旁。' },
      { id: 'fx-究', char: '究', wrong: '空', sentence: '科學家在研究星星。', options: ['究', '空', '突'], clue: '這裡是說仔細的找答案，想一想，哪一個字的下面是「九」？', explain: '要改成「究」。仔細找答案是「研究」，下面是「九」；「空」的下面是「工」。' },
      { id: 'fx-膽', char: '膽', wrong: '擔', sentence: '小狗很膽小，一直躲在沙發後面。', options: ['膽', '擔', '瞻'], clue: '這裡是說很容易害怕，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「膽」。容易害怕是「膽小」，左邊是肉字旁；「擔」是擔心的擔。' },
      { id: 'fx-罰', char: '罰', wrong: '罪', sentence: '亂丟垃圾會被罰錢。', options: ['罰', '罪', '罵'], clue: '這裡是說做錯事要付錢，想一想，哪一個字的下面有「言」？', explain: '要改成「罰」。做錯事要付錢是「罰錢」，下面有「言」和立刀旁；「罪」的下面是「非」。' },
      { id: 'fx-父', char: '父', wrong: '交', sentence: '我的父母都很愛我。', options: ['父', '交', '文'], clue: '這裡是說爸爸和媽媽，想一想，哪一個字的上面只有兩點？', explain: '要改成「父」。爸爸和媽媽是「父母」；「交」是交朋友的交。' },
      { id: 'fx-練', char: '練', wrong: '煉', sentence: '我每天都在家跳繩，越跳越熟練。', options: ['練', '煉', '鍊'], clue: '這裡是說做得很習慣、很厲害，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「練」。做得很習慣是「熟練」，左邊是糸字旁；「煉」的左邊是「火」。' },
      { id: 'fx-肯', char: '肯', wrong: '背', sentence: '小狗不肯洗澡，一直跑來跑去。', options: ['肯', '背', '胃'], clue: '這裡是說不願意，想一想，哪一個字的上面是「止」？', explain: '要改成「肯」。不願意是「不肯」；「背」的上面是「北」。' },
      { id: 'fx-願', char: '願', wrong: '源', sentence: '我的心願是去看大海。', options: ['願', '源', '原'], clue: '這裡是說心裡的希望，想一想，哪一個字的右邊是「頁」？', explain: '要改成「願」。心裡的希望是「心願」，右邊是「頁」；「源」的左邊是三點水。' },
      { id: 'fx-棄', char: '棄', wrong: '葉', sentence: '不要隨便丟棄垃圾。', options: ['棄', '葉', '素'], clue: '這裡是說丟掉不要，想一想，哪一個字的上面沒有草字頭？', explain: '要改成「棄」。丟掉是「丟棄」；「葉」是樹葉的葉，上面有草字頭。' },
      { id: 'fx-即', char: '即', wrong: '既', sentence: '鐘聲一響，大家立即排隊。', options: ['即', '既', '節'], clue: '這裡是說馬上，想一想，哪一個字的右邊是「卩」？', explain: '要改成「即」。馬上是「立即」；「既」是既然的既，右邊不一樣。' },
      { id: 'fx-村', char: '村', wrong: '材', sentence: '奶奶住在小村子裡。', options: ['村', '材', '杖'], clue: '這裡是說很多人家住在一起的地方，想一想，哪一個字的右邊是「寸」？', explain: '要改成「村」。人家住在一起的地方是「村子」，右邊是「寸」；「材」是材料的材。' },
      { id: 'fx-專', char: '專', wrong: '傳', sentence: '上課要專心聽講。', options: ['專', '傳', '轉'], clue: '這裡是說一心一意，想一想，哪一個字的旁邊沒有單人旁？', explain: '要改成「專」。一心一意是「專心」；「傳」多了單人旁，是傳球的傳。' },
      { id: 'fx-仍', char: '仍', wrong: '扔', sentence: '雨停了，他仍然在看書。', options: ['仍', '扔', '奶'], clue: '這裡是說還是一樣，想一想，哪一個字的左邊是單人旁？', explain: '要改成「仍」。還是一樣是「仍然」，左邊是單人旁；「扔」是用手丟，左邊是提手旁。' },
      { id: 'fx-牢', char: '牢', wrong: '宇', sentence: '這座橋蓋得很牢固。', options: ['牢', '宇', '守'], clue: '這裡是說很結實、不會壞，想一想，哪一個字的寶蓋頭下面是「牛」？', explain: '要改成「牢」。很結實是「牢固」，下面是「牛」；「宇」是宇宙的宇。' },
      { id: 'fx-嚇', char: '嚇', wrong: '赫', sentence: '打雷的聲音把我嚇了一跳。', options: ['嚇', '赫', '喊'], clue: '這裡是說突然害怕，想一想，哪一個字的左邊是口字旁？', explain: '要改成「嚇」。突然害怕是「嚇一跳」，左邊是口字旁；「赫」沒有口字旁。' },
      { id: 'fx-勁', char: '勁', wrong: '經', sentence: '我使勁一拉，門就開了。', options: ['勁', '經', '輕'], clue: '這裡是說用很大的力氣，想一想，哪一個字的右邊是「力」？', explain: '要改成「勁」。用很大的力氣是「使勁」，右邊是「力」；「經」的左邊是糸字旁。' }
    ],
    /* 形近字（照課本「字形辨別」） */
    similar: [
      { id: 's1', meaning: '「隔＿」是旁邊的那一間。', sentence: '我家隔＿住著一位老爺爺。', frame: '隔＿', options: ['壁', '避'], answer: '壁', clue: '提示：這個字的下面是「土」。', explain: '答案是「壁」；「避」是躲避的避，有辵字旁。' },
      { id: 's2', meaning: '「＿開」是趕快讓開，不要被碰到。', sentence: '球飛過來了，快＿開！', frame: '＿開', options: ['避', '壁'], answer: '避', clue: '提示：這句話在說趕快讓開，這個字有辵字旁。', explain: '答案是「避」；「壁」是牆壁的壁，下面是「土」。' },
      { id: 's3', meaning: '「＿小」是很容易害怕。', sentence: '小狗很＿小，聽到雷聲就發抖。', frame: '＿小', options: ['膽', '擔'], answer: '膽', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「膽」；「擔」是擔心的擔，左邊是提手旁。' },
      { id: 's4', meaning: '「＿心」是心裡放不下，怕會出事。', sentence: '天黑了，弟弟還沒回家，媽媽好＿心。', frame: '＿心', options: ['擔', '膽'], answer: '擔', clue: '提示：這句話在說心裡放不下，這個字的左邊是提手旁。', explain: '答案是「擔」；「膽」是膽小的膽，左邊是肉字旁。' },
      { id: 's5', meaning: '「＿習」是一次又一次的做。', sentence: '我每天＿習吹直笛。', frame: '＿習', options: ['練', '鍊'], answer: '練', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「練」；「鍊」是項鍊的鍊，左邊是金字旁。' },
      { id: 's6', meaning: '「項＿」是戴在脖子上的飾品。', sentence: '媽媽戴著一條漂亮的項＿。', frame: '項＿', options: ['鍊', '練'], answer: '鍊', clue: '提示：這句話在說金屬做的飾品，左邊是金字旁。', explain: '答案是「鍊」；「練」是練習的練，左邊是糸字旁。' },
      { id: 's7', meaning: '「立＿」是馬上。', sentence: '聽到哨聲，大家立＿集合。', frame: '立＿', options: ['即', '既'], answer: '即', clue: '提示：這個字的右邊像一個人跪坐著。', explain: '答案是「即」；「既」是既然的既。' },
      { id: 's8', meaning: '「鄉＿」是在鄉下，有田、有山的地方。', sentence: '暑假我們去鄉＿看爺爺。', frame: '鄉＿', options: ['村', '材'], answer: '村', clue: '提示：這個字的右邊是「寸」。', explain: '答案是「村」；「材」是材料的材，右邊是「才」。' },
      { id: 's9', meaning: '「＿料」是做東西要用到的東西。', sentence: '做蛋糕的＿料有麵粉和雞蛋。', frame: '＿料', options: ['材', '村'], answer: '材', clue: '提示：這句話在說做東西要用的，右邊是「才」。', explain: '答案是「材」；「村」是鄉村的村，右邊是「寸」。' },
      { id: 's10', meaning: '「＿然」是還是一樣。', sentence: '下課了，他＿然坐在位子上看書。', frame: '＿然', options: ['仍', '扔'], answer: '仍', clue: '提示：這個字的左邊是單人旁。', explain: '答案是「仍」；「扔」是扔掉的扔，左邊是提手旁。' },
      { id: 's11', meaning: '「＿掉」是丟掉。', sentence: '不要把紙屑隨便＿掉。', frame: '＿掉', options: ['扔', '仍'], answer: '扔', clue: '提示：這句話在說用手丟東西，左邊是提手旁。', explain: '答案是「扔」；「仍」是仍然的仍，左邊是單人旁。' }
    ],
    listen: [
      { id: 'l1', text: '一次又一次的寫，想把字寫得更漂亮。', answer: 0, options: [{ text: '練字', img: 'practice-writing.png' }, { text: '處罰', img: 'punish.png' }, { text: '放棄', img: 'give-up.png' }, { text: '拔', img: 'pull-out.png' }] },
      { id: 'l2', text: '人和車子走過去又走回來，好熱鬧。', answer: 0, options: [{ text: '來來往往', img: 'busy-street.png' }, { text: '牢牢', img: 'hold-tight.png' }, { text: '專注', img: 'focus.png' }, { text: '仍然', img: 'still-reading.png' }] },
      { id: 'l3', text: '什麼都不怕，很有勇氣。', answer: 0, options: [{ text: '大膽', img: 'brave.png' }, { text: '嚇一跳', img: 'startled.png' }, { text: '不肯', img: 'refuse.png' }, { text: '村', img: 'village.png' }] },
      { id: 'l4', text: '用力一拉，把蘿蔔從土裡拉出來。', answer: 0, options: [{ text: '拔', img: 'pull-out.png' }, { text: '有勁', img: 'strong-grip.png' }, { text: '牆壁', img: 'wall.png' }, { text: '潔白', img: 'clean-white.png' }] },
      { id: 'l5', text: '突然有人大叫一聲，心裡好害怕。', answer: 0, options: [{ text: '嚇一跳', img: 'startled.png' }, { text: '大膽', img: 'brave.png' }, { text: '練字', img: 'practice-writing.png' }, { text: '專注', img: 'focus.png' }] },
      { id: 'l6', text: '把心思都放在一件事上，別人叫他都沒聽見。', answer: 0, options: [{ text: '專注', img: 'focus.png' }, { text: '放棄', img: 'give-up.png' }, { text: '處罰', img: 'punish.png' }, { text: '來來往往', img: 'busy-street.png' }] },
      { id: 'l7', text: '手抓得緊緊的，怎麼拉都拉不走。', answer: 0, options: [{ text: '牢牢', img: 'hold-tight.png' }, { text: '仍然', img: 'still-reading.png' }, { text: '拔', img: 'pull-out.png' }, { text: '不願', img: 'unwilling.png' }] },
      { id: 'l8', text: '鄉下很多人家住在一起的地方。', answer: 0, options: [{ text: '村', img: 'village.png' }, { text: '牆壁', img: 'wall.png' }, { text: '父親', img: 'father.png' }, { text: '究竟', img: 'wonder.png' }] }
    ],
    /* ---------- B 批：短語短句、句型、修辭（句子都是 Claude 自己寫的） ---------- */
    phrase: {
      /* 拼短語（短語一）每一格下面寫要放什麼樣的詞（老師要求） */
      fillLabels: { before: '做什麼＋不', answer: '做不到的結果', noun: '什麼東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出做不到的結果，說說看是什麼東西。',
      /* 短語一：做什麼＋不＋怎麼樣＋的＋什麼東西（課本的例子是課文原句，這裡換成自己寫的） */
      intro: { example: '吹不滅的蠟燭', img: 'pr-candle.png',
        parts: [{ text: '吹不', role: '做什麼＋不' }, { text: '滅', role: '做不到的結果' }, { text: '的' }, { text: '蠟燭', role: '什麼東西' }],
        explain: '先說做什麼，加上「不」，再說做不到的結果，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pr-letter.png', before: '寄不', noun: '信', ask: '下大雨，郵差不能來，這是一封寄不怎麼樣的信', look: '再看看圖片，信有沒有被送走？', options: ['出去', '起來', '下來', '乾淨'], clue: '提示：信要從家裡送到很遠的地方。', explain: '答案是「出去」，信沒辦法送走，就是「寄不出去的信」。' },
        { id: 'ph2', img: 'pr-big-cake.png', before: '吃不', noun: '大蛋糕', ask: '這是一個吃不怎麼樣的大蛋糕', look: '再看看圖片，蛋糕有多大？', options: ['完', '出去', '開', '起來'], clue: '提示：蛋糕好大好大，吃了好久都還有剩。', explain: '答案是「完」，蛋糕太大了，是「吃不完的大蛋糕」。' },
        { id: 'ph3', img: 'pr-tiny-text.png', before: '看不', noun: '小字', ask: '這是看不怎麼樣的小字', look: '再看看圖片，他的眼睛是不是瞇起來了？', options: ['清楚', '乾淨', '出去', '起來'], clue: '提示：字太小了，眼睛要瞇起來看。', explain: '答案是「清楚」，字太小，是「看不清楚的小字」。' },
        { id: 'ph4', img: 'pr-tight-lid.png', before: '打不', noun: '瓶蓋', ask: '這是打不怎麼樣的瓶蓋', look: '再看看圖片，瓶蓋有沒有轉動？', options: ['開', '完', '清楚', '乾淨'], clue: '提示：瓶蓋轉得好緊，怎麼轉都轉不動。', explain: '答案是「開」，是「打不開的瓶蓋」。' },
        { id: 'ph5', img: 'pr-dirty-shirt.png', before: '洗不', noun: '髒衣服', ask: '這是洗不怎麼樣的髒衣服', look: '再看看圖片，衣服上的黑點還在不在？', options: ['乾淨', '開', '出去', '起來'], clue: '提示：衣服上的墨汁，洗了好幾次還在。', explain: '答案是「乾淨」，是「洗不乾淨的髒衣服」。' },
        { id: 'ph6', img: 'pr-heavy-rock.png', before: '搬不', noun: '大石頭', ask: '這是搬不怎麼樣的大石頭', look: '再看看圖片，石頭有沒有離開地面？', options: ['動', '開', '清楚', '乾淨'], clue: '提示：石頭太重了，用力推也推不走。', explain: '答案是「動」，是「搬不動的大石頭」。' },
        { id: 'ph7', img: 'pr-cant-sleep.png', before: '睡不', noun: '晚上', ask: '這是睡不怎麼樣的晚上', look: '再看看圖片，他的眼睛有沒有閉起來？', options: ['著', '開', '乾淨', '出去'], clue: '提示：他躺在床上，眼睛一直張得大大的。', explain: '答案是「著」，是「睡不著的晚上」。' },
        { id: 'ph8', img: 'pr-foreign-talk.png', before: '聽不', noun: '外國話', ask: '這是聽不怎麼樣的外國話', look: '再看看圖片，他的頭上是不是有問號？', options: ['懂', '乾淨', '開', '動'], clue: '提示：他說的話，我一句也不知道是什麼意思。', explain: '答案是「懂」，是「聽不懂的外國話」。' }
      ],
      say: [],
      /* 第二個短語：一＋量詞＋一＋量詞＋做什麼＋怎麼樣（課本的例子是課文原句，這裡換成自己寫的） */
      phrase2: {
        intro: { example: '一顆一顆洗乾淨', img: 'pz-wash-apples.png',
          parts: [{ text: '一顆一顆', role: '一個接一個' }, { text: '洗', role: '做什麼' }, { text: '乾淨', role: '怎麼樣' }],
          explain: '先用「一＋量詞＋一＋量詞」說一個接著一個，再說做什麼，最後說做得怎麼樣。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-books.png', before: '', join: '', noun: '排整齊', ask: '書是怎麼排整齊的', look: '再看看圖片，書是一個接一個排好的嗎？', options: ['一本一本', '一隻一隻', '一朵一朵', '一條一條'], clue: '提示：書要用什麼量詞來數？', explain: '答案是「一本一本」，完整的短語是「一本一本排整齊」。' },
          { id: 'p2-pz2', img: 'pz-bowls.png', before: '', join: '', noun: '洗乾淨', ask: '碗是怎麼洗乾淨的', look: '再看看圖片，碗是一個接一個洗的嗎？', options: ['一個一個', '一張一張', '一枝一枝', '一棵一棵'], clue: '提示：碗要用什麼量詞來數？', explain: '答案是「一個一個」，完整的短語是「一個一個洗乾淨」。' },
          { id: 'p2-pz3', img: 'pz-test.png', before: '', join: '', noun: '看清楚', ask: '考卷上的問題要怎麼看清楚', look: '再看看圖片，他是不是一題接著一題看？', options: ['一題一題', '一塊一塊', '一隻一隻', '一朵一朵'], clue: '提示：考卷上的問題，用什麼量詞來數？', explain: '答案是「一題一題」，完整的短語是「一題一題看清楚」。' },
          { id: 'p2-pz4', img: 'pz-pages.png', before: '', join: '', noun: '翻過去', ask: '故事書是怎麼翻過去的', look: '再看看圖片，書裡的紙是一張接一張翻的嗎？', options: ['一頁一頁', '一顆一顆', '一雙一雙', '一棵一棵'], clue: '提示：書裡面一張一張的紙，叫做什麼？', explain: '答案是「一頁一頁」，完整的短語是「一頁一頁翻過去」。' },
          { id: 'p2-pz5', img: 'pz-strokes.png', before: '', join: '', noun: '寫端正', ask: '字是怎麼寫端正的', look: '再看看圖片，他是不是慢慢的、一下接一下的寫？', options: ['一筆一筆', '一件一件', '一雙一雙', '一片一片'], clue: '提示：寫字時，橫、豎、點，每一下叫做什麼？', explain: '答案是「一筆一筆」，完整的短語是「一筆一筆寫端正」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-books.png', parts: ['一本一本', '排', '整齊'] },
          { id: 'pz2', img: 'pz-bowls.png', parts: ['一個一個', '洗', '乾淨'] },
          { id: 'pz3', img: 'pz-test.png', parts: ['一題一題', '看', '清楚'] },
          { id: 'pz4', img: 'pz-pages.png', parts: ['一頁一頁', '翻', '過去'] },
          { id: 'pz5', img: 'pz-strokes.png', parts: ['一筆一筆', '寫', '端正'] }
        ]
      },
      words: [
        { word: '來來往往', meaning: '人或車子一直走過去、又走回去，不停的經過。', img: 'busy-street.png' },
        { word: '交頭接耳', meaning: '靠在別人耳朵旁邊，小小聲的說話。', img: 'whisper.png' }
      ],
      choose: [
        { id: 'pw1', word: '來來往往', options: ['放學時，校門口的家長來來往往，好熱鬧。', '深夜的公園裡，一個人也沒有，來來往往。'], clue: '提示：想一想，「來來往往」的地方，人多還是人少？', explain: '第一句用得對：放學時人很多，走過來又走過去。公園裡一個人也沒有，就不是來來往往。' },
        { id: 'pw2', word: '交頭接耳', options: ['考試的時候，不可以和同學交頭接耳。', '他站在臺上交頭接耳，大聲的唱歌。'], clue: '提示：想一想，「交頭接耳」是小聲說話，還是大聲唱歌？', explain: '第一句用得對：考試時不能和同學小聲講話。大聲唱歌不是交頭接耳。' }
      ],
      make: [
        { id: 'pm1', word: '來來往往', clue: '提示：想想看，什麼地方的人和車子很多，一直走過來又走過去？', model: '車站裡的旅客來來往往，好忙碌。' },
        { id: 'pm2', word: '交頭接耳', clue: '提示：想想看，什麼時候大家會靠在一起小聲說話？', model: '上課時，我們不可以交頭接耳。' }
      ]
    },
    pattern: [
      { key: 'jishi', id: 'js', title: '即使……也……', img: 'jishi.png',
        meaning: '就算前面的事情發生了，後面的結果也不會改變。',
        examples: ['即使下大雨，爸爸也會準時來接我。'],
        match: [
          { id: 'pt-js-m1', img: 'pt-cold-jog.png', front: '即使外面好冷，', options: ['哥哥也照樣去晨跑。', '哥哥也變成了一隻企鵝。', '冬天也馬上變成夏天。'], clue: '提示：看看圖片，天氣很冷，哥哥還是去做什麼？', explain: '答案是「哥哥也照樣去晨跑」：就算很冷，哥哥還是去跑步。' },
          { id: 'pt-js-m2', img: 'pt-neat-homework.png', front: '即使功課很多，', options: ['我也會把字寫整齊。', '我也會長出翅膀飛走。', '書包也會自己寫功課。'], clue: '提示：看看圖片，功課很多，他寫字的樣子怎麼樣？', explain: '答案是「我也會把字寫整齊」：就算功課多，還是認真寫。' },
          { id: 'pt-js-m3', img: 'pt-fall-try.png', front: '即使跌倒了好幾次，', options: ['妹妹也不哭，站起來再試。', '妹妹也變成了一顆皮球。', '腳踏車也會自己唱歌。'], clue: '提示：看看圖片，妹妹跌倒以後，有沒有放棄？', explain: '答案是「妹妹也不哭，站起來再試」：就算跌倒，還是不放棄。' }
        ],
        conj: [
          { id: 'pt-js-c1', full: '即使沒有人看到，我也會把垃圾撿起來。', img: 'pt-pick-trash.png', sentence: '＿＿沒有人看到，我＿會把垃圾撿起來。', options: ['即使……也……', '只要……一定……', '因為……所以……'], clue: '提示：就算沒有人看到，還是會去做。數數看有幾個空格。', explain: '答案是「即使……也……」：即使沒有人看到，我也會把垃圾撿起來。' },
          { id: 'pt-js-c2', full: '即使只有一個人，小明也會認真練球。', img: 'pt-practice-alone.png', sentence: '＿＿只有一個人，小明＿會認真練球。', options: ['即使……也……', '只要……一定……', '因為……所以……'], clue: '提示：就算只有自己一個人，還是一樣練習。數數看有幾個空格。', explain: '答案是「即使……也……」：即使只有一個人，小明也會認真練球。' },
          { id: 'pt-js-c3', full: '即使很想睡覺，姐姐也會把功課寫完。', img: 'pt-sleepy-homework.png', sentence: '＿＿很想睡覺，姐姐＿會把功課寫完。', options: ['即使……也……', '只要……一定……', '因為……所以……'], clue: '提示：就算很想睡，還是把功課做完。數數看有幾個空格。', explain: '答案是「即使……也……」：即使很想睡覺，姐姐也會把功課寫完。' }
        ],
        half: [
          { id: 'pt-js-h1', front: '即使今天下大雨，', clue: '提示：就算下雨，你還是會做什麼？記得要說「也」。', model: '我也會穿雨衣去上學。' },
          { id: 'pt-js-h2', front: '即使遇到很難的題目，', clue: '提示：題目很難，你會放棄嗎？記得要說「也」。', model: '我也不會放棄。' }
        ],
        whole: [
          { id: 'pt-js-w1', clue: '提示：先用「即使」說一件不容易的事，再用「也」說你還是會怎麼做。想想看：很累的時候、天氣很冷的時候呢？', model: '即使很累，我也會把房間整理好。' }
        ] },
      { key: 'yiding', id: 'yd', title: '只要……一定……', img: 'zhiyao-yiding.png',
        meaning: '只要做到前面的事，後面的結果一定會出現。',
        examples: ['只要每天練習，你的字一定會越寫越漂亮。'],
        match: [
          { id: 'pt-yd-m1', img: 'pt-water-flower.png', front: '只要每天澆水，', options: ['花一定會長得很好。', '花一定會變成蝴蝶。', '花一定會自己走路。'], clue: '提示：看看圖片，每天澆水，花會怎麼樣？', explain: '答案是「花一定會長得很好」：天天澆水，花就長得好。' },
          { id: 'pt-yd-m2', img: 'pt-listen-teacher.png', front: '只要認真聽老師說話，', options: ['你一定學得會。', '你一定會變成老師。', '黑板一定會唱歌。'], clue: '提示：看看圖片，認真聽講，會有什麼好結果？', explain: '答案是「你一定學得會」：認真聽講，就能學會。' },
          { id: 'pt-yd-m3', img: 'pt-clean-together.png', front: '只要大家一起打掃，', options: ['教室一定會變乾淨。', '教室一定會飛上天。', '掃把一定會變成馬。'], clue: '提示：看看圖片，大家一起打掃，教室會變得怎麼樣？', explain: '答案是「教室一定會變乾淨」：大家一起打掃，教室就乾淨了。' }
        ],
        conj: [
          { id: 'pt-yd-c1', full: '只要每天刷牙，牙齒一定會很健康。', img: 'pt-brush-teeth.png', sentence: '＿＿每天刷牙，牙齒＿＿會很健康。', options: ['只要……一定……', '即使……也……', '因為……所以……'], clue: '提示：每天刷牙是要做到的事，牙齒健康是結果。數數看有幾個空格。', explain: '答案是「只要……一定……」：只要每天刷牙，牙齒一定會很健康。' },
          { id: 'pt-yd-c2', full: '只要多吃青菜，身體一定會更強壯。', img: 'pt-eat-veggies.png', sentence: '＿＿多吃青菜，身體＿＿會更強壯。', options: ['只要……一定……', '即使……也……', '因為……所以……'], clue: '提示：多吃青菜是要做到的事，身體強壯是結果。數數看有幾個空格。', explain: '答案是「只要……一定……」：只要多吃青菜，身體一定會更強壯。' },
          { id: 'pt-yd-c3', full: '只要早一點睡覺，明天一定起得來。', img: 'pt-wake-up.png', sentence: '＿＿早一點睡覺，明天＿＿起得來。', options: ['只要……一定……', '即使……也……', '因為……所以……'], clue: '提示：早點睡是要做到的事，起得來是結果。數數看有幾個空格。', explain: '答案是「只要……一定……」：只要早一點睡覺，明天一定起得來。' }
        ],
        half: [
          { id: 'pt-yd-h1', front: '只要每天看一本書，', clue: '提示：天天看書，會有什麼好結果？記得要說「一定」。', model: '你一定會知道很多事。' },
          { id: 'pt-yd-h2', front: '只要過馬路時看紅綠燈，', clue: '提示：看紅綠燈過馬路，會怎麼樣？記得要說「一定」。', model: '我們一定會很安全。' }
        ],
        whole: [
          { id: 'pt-yd-w1', clue: '提示：先用「只要」說要做到的事，再用「一定」說會有什麼結果。想想看：你想學會什麼？要怎麼做？', model: '只要努力練習，我一定能學會游泳。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文裡的「大大的」、「笑笑的」、「拍拍」、「牢牢的」。',
          show: { sentence: '小狗的尾巴搖搖擺擺的，好可愛。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '毛筆被他抓得緊緊的。', answer: true, clue: '提示：形容抓筆的字裡，有沒有同一個字連在一起？', explain: '是疊字：「緊緊」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '毛筆被他抓得很緊。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['他把字寫得方方正正。', '他把字寫得很正。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「方方正正」是疊字。' },
            { id: 'rh-re-p2', options: ['他輕輕的拿起毛筆。', '他拿起毛筆。'], clue: '提示：仔細聽，哪一句多了重複的字？', explain: '「輕輕」是疊字。' },
            { id: 'rh-re-p3', options: ['牆上的字黑黑的。', '牆上有一個字。', '牆上的字像一座山。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「黑黑」是疊字。' },
            { id: 'rh-re-p4', options: ['老師開開心心的走進教室。', '老師走進教室。', '老師的笑容像太陽。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「開開心心」是疊字。' },
            { id: 'rh-re-p5', options: ['他每天認認真真的練字。', '他每天練字。', '他練字練得像大人一樣。', '毛筆在紙上跳舞。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「認認真真」是疊字。' },
            { id: 'rh-re-p6', options: ['墨汁香香的。', '墨汁很香。', '墨汁像黑色的河。', '墨汁在硯臺裡睡覺。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「香香」是疊字。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意先問一個問題，引起大家的好奇，常常後面再說出答案。', example: '課文一開始，大家心裡都在問：在牆上寫字的人到底是誰？',
          show: { sentence: '是誰在牆上寫字呢？原來是王獻之。' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '為什麼要多喝水呢？因為水可以幫助身體健康。', answer: true, clue: '提示：這句話是不是先問一個問題，後面再說出答案？', explain: '是設問：先問「為什麼要多喝水呢？」，再告訴你答案。' },
            { id: 'rh-qu-y2', sentence: '我每天都會喝很多水。', answer: false, clue: '提示：這句話裡有沒有問題？', explain: '不是設問：這句話沒有先問問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['什麼東西有很多牙齒，卻不會咬人？答案是梳子。', '我用梳子梳頭髮。'], clue: '提示：哪一句先問問題，再說答案？', explain: '「什麼東西有很多牙齒，卻不會咬人？答案是梳子」是設問：先問問題，再說答案。' },
            { id: 'rh-qu-p2', options: ['你知道毛筆的筆毛是什麼做的嗎？是動物的毛。', '我有一枝新的毛筆。'], clue: '提示：哪一句有問題，也有答案？', explain: '「你知道毛筆的筆毛是什麼做的嗎？是動物的毛」是設問。' },
            { id: 'rh-qu-p3', options: ['誰每天最早到教室？是值日生。', '值日生很早到教室。', '值日生像一隻早起的鳥。'], clue: '提示：哪一句先問問題，再說答案？', explain: '「誰每天最早到教室？是值日生」是設問：先問再答。' },
            { id: 'rh-qu-p4', options: ['寫毛筆字要準備什麼？要準備墨汁和紙。', '寫毛筆字要準備墨汁和紙。', '白紙在桌上等著毛筆。'], clue: '提示：找找看，哪一句有問號，後面還有回答？', explain: '「寫毛筆字要準備什麼？要準備墨汁和紙」是設問：先問再答。' },
            { id: 'rh-qu-p5', options: ['為什麼樹葉會變黃？因為秋天到了。', '秋天到了，樹葉變黃了。', '樹葉像一隻黃色的蝴蝶。', '樹葉一片一片的落下來。'], clue: '提示：哪一句先問問題，再說答案？', explain: '「為什麼樹葉會變黃？因為秋天到了」是設問：先問再答。' },
            { id: 'rh-qu-p6', options: ['抽屜裡藏了什麼呢？是我的新彩色筆。', '我的抽屜裡有彩色筆。', '彩色筆在抽屜裡唱歌。', '彩色筆排得像一道彩虹。'], clue: '提示：找找看，哪一句有問號，後面還有回答？', explain: '「抽屜裡藏了什麼呢？是我的新彩色筆」是設問：先問再答。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '他的字寫得工工整整。', answer: '疊字', clue: '提示：找找看，有沒有同一個字連在一起？', explain: '答案是「疊字」：「工工整整」是同一個字連在一起重複用。' },
        { id: 'rh2', sentence: '爸爸摸摸我的頭，說我很棒。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連著說？', explain: '答案是「疊字」：「摸摸」是同一個字連在一起重複用。' },
        { id: 'rh3', sentence: '練字的祕訣是什麼？就是每天都要練習。', answer: '設問', clue: '提示：這句話是不是先問問題，再說出答案？', explain: '答案是「設問」：先問「練字的祕訣是什麼？」，再說出答案。' },
        { id: 'rh4', sentence: '誰把杯子打破了？原來是小貓。', answer: '設問', clue: '提示：找找看，有沒有問號，後面還有回答？', explain: '答案是「設問」：先問「誰把杯子打破了？」，再說出答案。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B01 = d; }
})(this);

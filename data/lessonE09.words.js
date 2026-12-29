/* 二下（翰林）第 9 課〈點亮世界的人〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['愛迪生', '小明和媽媽', '農夫', '王老師'], paras: [1, 2, 3], why: '這一課寫的是長大後的愛迪生。' },
      { id: 'wh-shi', key: '事', options: ['愛迪生改良電燈', '愛迪生去賣油燈', '愛迪生學孵蛋', '愛迪生搬家'], paras: [2, 3, 4], why: '他試了很多材料，最後做出又亮又便宜的電燈。' },
      { id: 'wh-time', key: '時', options: ['愛迪生三十歲左右', '愛迪生剛出生', '愛迪生上小學', '愛迪生八十歲'], paras: [1], why: '課文一開始就說是他三十歲左右的時候。' },
      { id: 'wh-di', key: '地', options: ['愛迪生的實驗室', '雞窩', '海邊', '動物園'], paras: [3], why: '成功的歡呼聲從他的實驗室裡傳出來。' },
      { id: 'wh-wu', key: '物', options: ['油燈和電燈', '雞蛋和母雞', '顏料和畫筆', '足球和球鞋'], paras: [1, 4], why: '油燈不安全，他想做出人人買得起的電燈。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['每一次失敗，他知道了什麼？', '知道哪些材料不能用，對下一次有沒有幫助？'], why: '每失敗一次，就少一種不能用的材料，離成功更近，所以他覺得不是白費。' },
      qj: { think: ['失敗了那麼多次，他有沒有停下來？', '別人勸他時，他怎麼想？'], why: '他失敗很多次還是不停的做，所以是不怕失敗、很有毅力的人。' }
    },
    talkChoices: {
      k1: { good: ['我跳繩一直跳不過去，後來每天練習，終於跳過了。', '我做蛋糕失敗了，後來問媽媽，再做一次就成功了。'], bad: ['我上次考試考得不好，看到考卷的時候，心裡好難過。', '我很喜歡做蛋糕，上面放草莓和奶油，大家都說好吃。'], why: '題目要說失敗的事和後來怎麼做。「好難過」只說心情，沒有說後來怎麼做；「大家都說好吃」沒有說失敗的事。' },
      k2: { good: ['沒有電燈，晚上黑黑的，不能看書寫字。', '沒有電燈，晚上走路看不清楚，容易跌倒。'], bad: ['晚上沒有太陽，天上會出現月亮和星星。', '電燈有很多種，有圓的、長的，還有黃色的。'], why: '題目問沒有電燈有什麼不方便。「月亮和星星」沒有說哪裡不方便；「很多種」說的是電燈的樣子。' }
    },
    hanzi: [
      { id: 'h-歲', combo: { type: '形聲字', pict: '上面是「止」，下面像一把有刀口的武器。古時候用來說一年一年過去的時間。' }, char: '歲', zhuyin: 'ㄙㄨㄟˋ', radical: '止', strokes: 13, words: ['歲', '幾歲'], say: '歲，幾歲的歲', cloze: '幾＿', img: 'age.png', options: ['歲', '威', '成', '咸'], clue: '這個字的上面是「止」，下面有一點一撇。', explain: '答案是「歲」；「威」的上面沒有「止」，「成」的上面也沒有「止」，「咸」的裡面是「口」。', parts: ['止', '戌', '小'], story: '一年一年過去，年紀慢慢變大，就是「歲」。', sentence: '我的妹妹五歲了。' },
      { id: 'h-賣', combo: { layout: 'tb', parts: [['士', 's', ''], ['買', 'm', '買東西']] }, char: '賣', zhuyin: 'ㄇㄞˋ', radical: '貝', strokes: 15, words: ['賣', '買賣'], say: '賣，買賣的賣', cloze: '買＿', img: 'sell.png', options: ['賣', '買', '讀', '續'], clue: '這個字像「買」，上面多了一個「士」。', explain: '答案是「賣」；「買」的上面沒有「士」，「讀」的左邊是言字旁，「續」的左邊是糸字旁。', parts: ['士', '罒', '貝'], story: '把東西拿出去換錢，就是「賣」。', sentence: '叔叔在路邊賣烤地瓜。', build: { layout: 'tb', show: ['？', '買'], answer: '士', options: ['士', '土', '十', '干'], clue: '想一想：把東西換成錢，上面放一個橫比較長的部件。' } },
      { id: 'h-貴', combo: { type: '會意字', pict: '下面是「貝」，古時候的錢；上面像把東西捧在手上。要花很多錢的東西，就是這個字。' }, char: '貴', zhuyin: 'ㄍㄨㄟˋ', radical: '貝', strokes: 12, words: ['貴', '寶貴'], say: '貴，寶貴的貴', cloze: '寶＿', img: 'expensive.png', options: ['貴', '責', '費', '員'], clue: '這個字的上面像「中」加一橫，下面是「貝」。', explain: '答案是「貴」；「責」的上面是「龶」，「費」的上面是「弗」，「員」的上面是「口」。', parts: ['中', '一', '貝'], story: '下面的「貝」是古時候的錢，要很多錢才買得到，就是「貴」。', sentence: '這顆鑽石好貴。' },
      { id: 'h-買', combo: { layout: 'tb', parts: [['罒', 's', ''], ['貝', 'm', '錢']] }, char: '買', zhuyin: 'ㄇㄞˇ', radical: '貝', strokes: 12, words: ['買', '購買'], say: '買，購買的買', cloze: '購＿', img: 'buy.png', options: ['買', '賣', '貫', '罵'], clue: '這個字的上面是「罒」，下面是「貝」。', explain: '答案是「買」；「賣」的上面多了「士」，「貫」的上面是「毌」，「罵」的下面是「馬」。', parts: ['罒', '貝'], story: '上面像一張網，下面是錢，用錢把東西換回來，就是「買」。', sentence: '我用零用錢買了一本書。', build: { layout: 'tb', show: ['罒', '？'], answer: '貝', options: ['貝', '見', '目', '具'], clue: '想一想：古時候拿來當錢的東西，放在下面。' } },
      { id: 'h-宜', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['且', 's', '']] }, char: '宜', zhuyin: 'ㄧˊ', radical: '宀', strokes: 8, words: ['便宜', '宜蘭'], say: '宜，宜蘭的宜', cloze: '＿蘭', img: 'cheap.png', options: ['宜', '宣', '官', '直'], clue: '這個字的上面是寶蓋頭，下面是「且」。', explain: '答案是「宜」；「宣」的下面是「亘」，「官」的下面不一樣，「直」的上面沒有寶蓋頭。', parts: ['宀', '且'], story: '房子裡安排得剛剛好、很合適，就是「宜」。', sentence: '這件衣服很便宜。', build: { layout: 'tb', show: ['？', '且'], answer: '宀', options: ['宀', '穴', '艹', '冖'], clue: '想一想：跟房子有關，上面放這個部首。' } },
      { id: 'h-燈', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['登', 's', '']] }, char: '燈', zhuyin: 'ㄉㄥ', radical: '火', strokes: 16, words: ['油燈', '路燈'], say: '燈，路燈的燈', cloze: '路＿', img: 'oil-lamp.png', options: ['燈', '登', '凳', '證'], clue: '這個字的左邊是火字旁，右邊是「登」。', explain: '答案是「燈」；「登」的左邊沒有火字旁，「凳」的下面是「几」，「證」的左邊是言字旁。', parts: ['火', '登'], story: '左邊有火，可以照亮黑暗，就是「燈」。', sentence: '晚上要開燈才看得見。', build: { layout: 'lr', show: ['？', '登'], answer: '火', options: ['火', '木', '氵', '日'], clue: '想一想：會發光照亮，左邊放這個部首。' } },
      { id: 'h-非', combo: { type: '象形字', pict: '像鳥的兩片翅膀，一左一右反方向張開，表示相反、不是。' }, char: '非', zhuyin: 'ㄈㄟ', radical: '非', strokes: 8, words: ['非常', '非洲'], say: '非，非洲的非', cloze: '＿洲', img: 'very.png', options: ['非', '韭', '北', '排'], clue: '這個字像兩片反方向的翅膀，左右各有三橫。', explain: '答案是「非」；「韭」的下面有一橫，「北」的兩邊不一樣，「排」的左邊是手的樣子。', parts: ['丨', '三', '丨', '三'], story: '兩片翅膀往相反方向張開，表示不是、相反，就是「非」。', sentence: '這部卡通非常好看。' },
      { id: 'h-燒', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['堯', 's', '']] }, char: '燒', zhuyin: 'ㄕㄠ', radical: '火', strokes: 16, words: ['燒壞', '發燒'], say: '燒，發燒的燒', cloze: '發＿', img: 'burn-out.png', options: ['燒', '繞', '曉', '澆'], clue: '這個字的左邊是火字旁，右邊是「堯」。', explain: '答案是「燒」；「繞」的左邊是糸字旁，「曉」的左邊是日字旁，「澆」的左邊是三點水。', parts: ['火', '堯'], story: '用火點著東西，熱熱燙燙的，就是「燒」。', sentence: '哥哥昨天發燒了。', build: { layout: 'lr', show: ['？', '堯'], answer: '火', options: ['火', '氵', '糸', '日'], clue: '想一想：熱熱燙燙的，左邊放這個部首。' } },
      { id: 'h-功', combo: { layout: 'lr', parts: [['工', 's', ''], ['力', 'm', '力氣']] }, char: '功', zhuyin: 'ㄍㄨㄥ', radical: '力', strokes: 5, words: ['成功', '功課'], say: '功，功課的功', cloze: '＿課', img: 'success.png', options: ['功', '攻', '巧', '切'], clue: '這個字的左邊是「工」，右邊是「力」。', explain: '答案是「功」；「攻」的右邊是反文旁，「巧」的右邊不一樣，「切」的右邊是「刀」。', parts: ['工', '力'], story: '用力工作，做出好成績，就是「功」。', sentence: '我寫完功課才去玩。', build: { layout: 'lr', show: ['工', '？'], answer: '力', options: ['力', '刀', '又', '寸'], clue: '想一想：做事要用勁，右邊放這個部首。' } },
      { id: 'h-絲', combo: { layout: 'lr', parts: [['糸', 'm', '細線'], ['糸', 'm', '細線']] }, char: '絲', zhuyin: 'ㄙ', radical: '糸', strokes: 12, words: ['燈絲', '絲巾'], say: '絲，絲巾的絲', cloze: '＿巾', img: 'filament.png', options: ['絲', '線', '紙', '終'], clue: '這個字左右兩邊都是糸。', explain: '答案是「絲」；「線」的右邊是「泉」，「紙」的右邊是「氏」，「終」的右邊是「冬」。', parts: ['糸', '糸'], story: '兩條細細長長的線並在一起，就是「絲」。', sentence: '蠶寶寶會吐絲。' },
      { id: 'h-敗', combo: { layout: 'lr', parts: [['貝', 's', ''], ['攵', 'm', '打']] }, char: '敗', zhuyin: 'ㄅㄞˋ', radical: '攴', strokes: 11, words: ['失敗', '打敗'], say: '敗，打敗的敗', cloze: '打＿', img: 'fail.png', options: ['敗', '販', '散', '救'], clue: '這個字的左邊是「貝」，右邊是反文旁。', explain: '答案是「敗」；「販」的右邊是「反」，「散」的左邊不一樣，「救」的左邊是「求」。', parts: ['貝', '攵'], story: '右邊像手拿棍子把左邊的東西打壞，就是「敗」。', sentence: '這次失敗了，下次再試。', build: { layout: 'lr', show: ['貝', '？'], answer: '攵', options: ['攵', '欠', '力', '頁'], clue: '想一想：像手拿棍子打，右邊放這個部首。' } },
      { id: 'h-驗', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['僉', 's', '']] }, char: '驗', zhuyin: 'ㄧㄢˋ', radical: '馬', strokes: 23, words: ['實驗', '經驗'], say: '驗，經驗的驗', cloze: '經＿', img: 'experiment.png', options: ['驗', '險', '檢', '臉'], clue: '這個字的左邊是馬字旁，右邊是「僉」。', explain: '答案是「驗」；「險」的左邊是阜字旁，「檢」的左邊是木字旁，「臉」的左邊是肉字旁。', parts: ['馬', '僉'], story: '古時候挑馬要先試騎看看，就是「驗」。', sentence: '我們用放大鏡做實驗。', build: { layout: 'lr', show: ['？', '僉'], answer: '馬', options: ['馬', '木', '阝', '月'], clue: '想一想：古時候挑選坐騎要試試看，左邊放這個部首。' } },
      { id: 'h-呼', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['乎', 's', '']] }, char: '呼', zhuyin: 'ㄏㄨ', radical: '口', strokes: 8, words: ['歡呼', '招呼'], say: '呼，招呼的呼', cloze: '招＿', img: 'cheer.png', options: ['呼', '乎', '評', '吁'], clue: '這個字的左邊是口字旁，右邊是「乎」。', explain: '答案是「呼」；「乎」的左邊沒有口字旁，「評」的左邊是言字旁，「吁」的右邊是「于」。', parts: ['口', '乎'], story: '張開嘴巴大聲叫，就是「呼」。', sentence: '大家為選手大聲歡呼。', build: { layout: 'lr', show: ['？', '乎'], answer: '口', options: ['口', '言', '日', '目'], clue: '想一想：張開嘴巴叫，左邊放這個部首。' } },
      { id: 'h-持', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['寺', 's', '']] }, char: '持', zhuyin: 'ㄔˊ', radical: '手', strokes: 9, words: ['持久', '支持'], say: '持，支持的持', cloze: '支＿', img: 'lasting.png', options: ['持', '特', '待', '詩'], clue: '這個字的左邊是提手旁，右邊是「寺」。', explain: '答案是「持」；「特」的左邊是牛字旁，「待」的左邊是雙人旁，「詩」的左邊是言字旁。', parts: ['扌', '寺'], story: '用手緊緊拿著不放，就是「持」。', sentence: '我會一直支持你。', build: { layout: 'lr', show: ['？', '寺'], answer: '扌', options: ['扌', '彳', '牛', '言'], clue: '想一想：用手拿著，左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-歲', cloze: true, clozeOptions: ['歲', '本', '張', '隻'], word: '歲', meaning: '計算年紀的單位。', example: '弟弟今年七＿了。', img: 'age.png', options: ['歲', '油燈', '成功', '改良'] },
      { id: 'v-油燈', cloze: true, clozeOptions: ['油燈', '冰箱', '電視', '風扇'], word: '油燈', meaning: '點火燒燃料來照亮的老式器具。', example: '以前沒有電，晚上要點＿＿。', img: 'oil-lamp.png', options: ['油燈', '賣', '白費', '持久'] },
      { id: 'v-賣', cloze: true, clozeOptions: ['賣', '吃', '丟', '洗'], word: '賣', meaning: '把東西給別人，換回錢。', example: '阿姨在市場＿水果。', img: 'sell.png', options: ['賣', '非常', '燈絲', '便宜'] },
      { id: 'v-非常', cloze: true, clozeOptions: ['非常', '一起', '以後', '有時'], word: '非常', meaning: '十分、很。', example: '今天的天氣＿＿熱。', img: 'very.png', options: ['非常', '貴', '失敗', '歲'] },
      { id: 'v-貴', cloze: true, clozeOptions: ['貴', '短', '矮', '慢'], word: '貴', meaning: '價錢很高。', example: '這台電腦好＿，要很多錢。', img: 'expensive.png', options: ['貴', '買', '實驗', '油燈'] },
      { id: 'v-買', cloze: true, clozeOptions: ['買', '賣', '丟', '藏'], word: '買', meaning: '拿錢換東西。', example: '媽媽帶我去超市＿牛奶。', img: 'buy.png', options: ['買', '燒壞', '歡呼', '賣'] },
      { id: 'v-燒壞', cloze: true, clozeOptions: ['燒壞', '洗好', '擦亮', '修好'], word: '燒壞', meaning: '因為太熱而損毀、不能用。', example: '吹風機太熱，被＿＿了。', img: 'burn-out.png', options: ['燒壞', '成功', '改良', '非常'] },
      { id: 'v-成功', cloze: true, clozeOptions: ['成功', '失敗', '放棄', '忘記'], word: '成功', meaning: '把想做的事做到了。', example: '我練習很久，終於＿＿了。', img: 'success.png', options: ['成功', '白費', '持久', '貴'] },
      { id: 'v-白費', cloze: true, clozeOptions: ['白費', '成功', '完成', '變好'], word: '白費', meaning: '花了力氣卻沒有用。', example: '下雨了，剛洗好的車＿＿了。', img: 'waste.png', options: ['白費', '燈絲', '便宜', '買'] },
      { id: 'v-燈絲', cloze: true, clozeOptions: ['燈絲', '毛線', '麵條', '繩子'], word: '燈絲', meaning: '玻璃泡裡面通電會發亮的細線。', example: '燈泡裡的＿＿斷了，就不會亮。', img: 'filament.png', options: ['燈絲', '失敗', '歲', '燒壞'] },
      { id: 'v-失敗', cloze: true, clozeOptions: ['失敗', '成功', '贏了', '開心'], word: '失敗', meaning: '沒有做到想做的事。', example: '這次比賽＿＿了，下次再加油。', img: 'fail.png', options: ['失敗', '實驗', '油燈', '成功'] },
      { id: 'v-實驗', cloze: true, clozeOptions: ['實驗', '午餐', '遊戲', '打掃'], word: '實驗', meaning: '為了找答案，動手試一試、做做看。', example: '老師帶我們做種豆子的＿＿。', img: 'experiment.png', options: ['實驗', '歡呼', '賣', '白費'] },
      { id: 'v-歡呼', cloze: true, clozeOptions: ['歡呼', '哭泣', '睡覺', '發呆'], word: '歡呼', meaning: '高興的大聲叫。', example: '球隊贏了，大家開心的＿＿。', img: 'cheer.png', options: ['歡呼', '改良', '非常', '燈絲'] },
      { id: 'v-改良', cloze: true, clozeOptions: ['改良', '弄壞', '丟掉', '忘記'], word: '改良', meaning: '把東西變得更好。', example: '農夫＿＿了種子，結出更甜的瓜。', img: 'improve.png', options: ['改良', '持久', '貴', '失敗'] },
      { id: 'v-持久', cloze: true, clozeOptions: ['持久', '短暫', '便宜', '明亮'], word: '持久', meaning: '可以用很長很長的時間。', example: '這個新電池很＿＿，用了一年還有電。', img: 'lasting.png', options: ['持久', '便宜', '買', '實驗'] },
      { id: 'v-便宜', cloze: true, clozeOptions: ['便宜', '昂貴', '沉重', '巨大'], word: '便宜', meaning: '價錢低。', example: '這枝鉛筆很＿＿，只要五塊錢。', img: 'cheap.png', options: ['便宜', '歲', '燒壞', '歡呼'] }
    ],
    charwords: [
      { id: 'cw-歲', char: '歲', img: 'cw-how-old.png', charMeaning: '計算年紀的單位。', word: '幾歲', meaning: '問年紀多大。', example: '小妹妹，你今年＿＿？', options: ['幾歲', '買賣', '路燈', '打敗'] },
      { id: 'cw-賣', char: '賣', img: 'cw-trade.png', charMeaning: '把東西換成錢。', word: '買賣', meaning: '做生意，拿東西和錢交換。', example: '叔叔在市場做＿＿。', options: ['買賣', '寶貴', '非洲', '經驗'] },
      { id: 'cw-貴', char: '貴', img: 'cw-treasure.png', charMeaning: '價錢高；很重要。', word: '寶貴', meaning: '非常重要、難得。', example: '時間很＿＿，不要浪費。', options: ['寶貴', '購買', '發燒', '招呼'] },
      { id: 'cw-買', char: '買', img: 'cw-shopping.png', charMeaning: '拿錢換東西。', word: '購買', meaning: '拿錢換取想要的物品。', example: '爸爸到店裡＿＿新鞋。', options: ['購買', '宜蘭', '功課', '支持'] },
      { id: 'cw-宜', char: '宜', img: 'cw-yilan.png', charMeaning: '合適；地名。', word: '宜蘭', meaning: '臺灣東北部的縣，有龜山島。', example: '我們去＿＿看海。', options: ['宜蘭', '路燈', '絲巾', '幾歲'] },
      { id: 'cw-燈', char: '燈', img: 'cw-street-lamp.png', charMeaning: '照明的器具。', word: '路燈', meaning: '街邊晚上會亮的高柱子照明。', example: '天黑了，＿＿亮了。', options: ['路燈', '非洲', '打敗', '買賣'] },
      { id: 'cw-非', char: '非', img: 'cw-africa.png', charMeaning: '不、不是；地名用字。', word: '非洲', meaning: '大象、長頸鹿很多的一大塊陸地。', example: '長頸鹿的老家在＿＿。', options: ['非洲', '發燒', '經驗', '寶貴'] },
      { id: 'cw-燒', char: '燒', img: 'cw-fever.png', charMeaning: '用火點著；身體很燙。', word: '發燒', meaning: '身體變得很燙，生病了。', example: '弟弟＿＿了，要去看醫生。', options: ['發燒', '功課', '招呼', '購買'] },
      { id: 'cw-功', char: '功', img: 'cw-homework.png', charMeaning: '做出來的成績。', word: '功課', meaning: '老師要學生回家寫的作業。', example: '我回家先寫＿＿。', options: ['功課', '絲巾', '支持', '宜蘭'] },
      { id: 'cw-絲', char: '絲', img: 'cw-scarf.png', charMeaning: '細細長長的線。', word: '絲巾', meaning: '圍在脖子上薄薄軟軟的布。', example: '奶奶圍著一條＿＿。', options: ['絲巾', '打敗', '幾歲', '路燈'] },
      { id: 'cw-敗', char: '敗', img: 'cw-beat.png', charMeaning: '輸了；沒有做成。', word: '打敗', meaning: '贏過對方。', example: '我們隊＿＿了對手。', options: ['打敗', '經驗', '買賣', '非洲'] },
      { id: 'cw-驗', char: '驗', img: 'cw-experience.png', charMeaning: '檢查、試試看。', word: '經驗', meaning: '做過、看過而學會的本事。', example: '爸爸做菜很有＿＿。', options: ['經驗', '招呼', '寶貴', '發燒'] },
      { id: 'cw-呼', char: '呼', img: 'cw-greet.png', charMeaning: '大聲叫；吐氣。', word: '招呼', meaning: '見面時點頭、問好。', example: '看到老師要打＿＿。', options: ['招呼', '支持', '購買', '功課'] },
      { id: 'cw-持', char: '持', img: 'cw-support.png', charMeaning: '拿著；一直保有。', word: '支持', meaning: '站在同一邊幫忙、加油。', example: '謝謝大家＿＿我。', options: ['支持', '幾歲', '宜蘭', '絲巾'] }
    ],
    idioms: [
      { id: 'i-歲歲平安', situationImg: 'id-new-year.png',
        anim: { bg: 'home', a: { a: ['👵', 30, 60, 13], b: ['🧒', 65, 64, 12], c: ['🧧', 50, 35, 10] },
          s: [['過年了，全家人圍在一起。', [['in', 'a'], ['in', 'b']]],
            ['孫子給奶奶拜年，奶奶給他紅包。', [['pop', 'c'], ['bob', 'b']]],
            ['奶奶說：「祝你每一年都平平安安！」', [['bob', 'a']]]] },
        idiom: '歲歲平安', char: '歲', meaning: '每一年都平平安安，是過年時的祝福話。', example: '過年時，我祝爺爺奶奶歲歲平安。', situation: '過年時，奶奶祝孫子每一年都平平安安。',
        fill: { options: ['過年時，大家互相說「＿＿＿＿」。', '他跌倒受傷了，真是＿＿＿＿。'], clue: '提示：哪一句是在說祝福的話？', explain: '第一句用得對：過年說祝福的話。跌倒受傷不平安，句子說不通。' } },
      { id: 'i-張燈結綵', situationImg: 'id-lantern-street.png',
        anim: {
          fix: { a: { l1: ['🏮', 28, 24, 11], l2: ['🏮', 50, 20, 11], c: ['👧', 50, 62, 13], k2: ['👦', 30, 62, 13], k3: ['🧒', 70, 62, 13] }, at: { b: [74, 26] }, s: { 2: [['in', 'l1'], ['in', 'l2'], ['wig', 'c']], 3: [['pop', 'b'], ['jump', 'c'], ['jump', 'k2'], ['jump', 'k3']] } },
          bg: 'park', a: { a: ['🏮', 30, 30, 12], b: ['🎀', 70, 30, 12], c: ['😀', 50, 62, 12] },
          s: [['節日快到了。', [['in', 'c']]],
            ['大家掛上一盞盞紅燈籠。', [['pop', 'a']]],
            ['還綁上漂亮的彩帶，好熱鬧！', [['pop', 'b'], ['jump', 'c']]]] },
        idiom: '張燈結綵', char: '燈', meaning: '掛上燈籠、綁上彩帶，形容熱鬧歡樂的節日景象。', example: '元宵節到了，街上張燈結綵。', situation: '節日快到了，大家掛燈籠、綁彩帶，好熱鬧。',
        fill: { options: ['為了慶祝校慶，學校＿＿＿＿，好熱鬧。', '颱風來了，大家＿＿＿＿，躲在家裡。'], clue: '提示：哪一句是熱鬧歡樂的樣子？', explain: '第一句用得對：慶祝時掛燈籠綵帶。颱風天躲在家，句子說不通。' } },
      { id: 'i-大功告成', situationImg: 'id-finish-puzzle.png',
        anim: { bg: 'desk', a: { a: ['🧩', 50, 55, 13], b: ['🧒', 25, 62, 12], c: ['🎉', 70, 30, 10] },
          s: [['弟弟拼一大盒拼圖。', [['in', 'b'], ['in', 'a']]],
            ['他拼了好幾天，只剩最後一片。', [['shake', 'a']]],
            ['放上最後一片，完成了！', [['pop', 'c'], ['jump', 'b']]]] },
        idiom: '大功告成', char: '功', meaning: '一件大事情終於完成了。', example: '我們花了一個月做的模型，今天終於大功告成。', situation: '弟弟拼了好幾天，放上最後一片，拼圖完成了。',
        fill: { options: ['最後一塊積木放上去，城堡＿＿＿＿。', '我才剛開始畫第一筆，就＿＿＿＿了。'], clue: '提示：哪一句是終於做完了？', explain: '第一句用得對：最後一塊放上去就完成了。才剛開始，句子說不通。' } },
      { id: 'i-一絲不苟', situationImg: 'id-careful-writing.png',
        anim: { bg: 'school', a: { a: ['👧', 35, 60, 13], b: ['📝', 65, 62, 11], c: ['✨', 65, 35, 10] },
          s: [['姐姐在寫作業。', [['in', 'a'], ['in', 'b']]],
            ['每一筆、每一畫都寫得好仔細。', [['bob', 'a']]],
            ['寫完再檢查一次，一點也不馬虎。', [['pop', 'c']]]] },
        idiom: '一絲不苟', char: '絲', meaning: '做事非常仔細，一點也不馬虎。', example: '爸爸做木工一絲不苟，每一塊都量得很準。', situation: '姐姐寫作業每一筆都很仔細，一點也不馬虎。',
        fill: { options: ['醫生做手術＿＿＿＿，非常小心。', '他寫字＿＿＿＿，歪歪扭扭的看不清楚。'], clue: '提示：哪一句是做事很仔細？', explain: '第一句用得對：醫生非常小心。字歪歪扭扭，一點也不仔細，句子說不通。' } },
      { id: 'i-反敗為勝', situationImg: 'id-comeback-race.png',
        anim: {
          fix: { a: { flag: ['🏁', 90, 70, 11] }, s: { 2: [['mv', 'a', [66, 62, 1200]], ['mv', 'b', [58, 62, 1200]]], 3: [['mv', 'a', [86, 62, 1200]], ['jump', 'a'], ['mood', 'b', 'sad']] } },
          bg: 'school', a: { a: ['🏃', 30, 62, 12], b: ['🏃‍♀️', 55, 62, 12], c: ['🏆', 80, 35, 10] },
          s: [['接力賽開始，我們這隊落後了。', [['in', 'a'], ['in', 'b']]],
            ['最後一棒用力衝刺，追上去了。', [['mv', 'a']]],
            ['衝過終點，我們贏了！', [['pop', 'c'], ['jump', 'a']]]] },
        idiom: '反敗為勝', char: '敗', meaning: '本來快輸了，後來卻贏了。', example: '球賽最後一分鐘，我們隊反敗為勝。', situation: '接力賽本來落後，最後一棒追上去，贏了。',
        fill: { options: ['下半場大家努力追分，終於＿＿＿＿。', '我們一路領先到最後，真是＿＿＿＿。'], clue: '提示：哪一句是本來快輸，後來贏了？', explain: '第一句用得對：先落後，再追上來贏。一路領先沒有快輸過，句子說不通。' } },
      { id: 'i-堅持到底', situationImg: 'id-marathon.png',
        anim: {
          fix: { s: { 2: [['mv', 'a', [50, 62, 1200]], ['shake', 'a']], 3: [['mv', 'a', [76, 62, 1200]], ['shine', 'c']] } },
          bg: 'park', a: { a: ['🏃', 25, 62, 12], b: ['💦', 25, 40, 10], c: ['🏁', 80, 50, 12] },
          s: [['哥哥參加長跑比賽。', [['in', 'a']]],
            ['跑到一半好累，滿身大汗。', [['pop', 'b'], ['shake', 'a']]],
            ['他不停下來，一直跑到終點。', [['mv', 'a'], ['pop', 'c']]]] },
        idiom: '堅持到底', char: '持', meaning: '不放棄，一直做到最後。', example: '學游泳雖然很難，我還是堅持到底。', situation: '哥哥跑步跑得很累，還是一直跑到終點。',
        fill: { options: ['登山很累，但我們＿＿＿＿，爬到了山頂。', '他做一下就不做了，真是＿＿＿＿。'], clue: '提示：哪一句是一直做到最後？', explain: '第一句用得對：很累還是爬到山頂。做一下就不做，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-歲', char: '歲', wrong: '威', sentence: '我的小狗三歲了。', options: ['歲', '威', '咸'], clue: '這裡是說年紀，想一想，哪一個字的上面是「止」？', explain: '要改成「歲」。說年紀用「三歲」；「威」是威風的威。' },
      { id: 'fx-賣', char: '賣', wrong: '買', sentence: '那家店在賣冰淇淋。', options: ['賣', '買', '讀'], clue: '這裡是說店家把東西換成錢，想一想，哪一個字的上面有「士」？', explain: '要改成「賣」。店家拿東西換錢是「賣」；「買」是拿錢換東西。' },
      { id: 'fx-貴', char: '貴', wrong: '費', sentence: '這雙球鞋太貴了。', options: ['貴', '費', '責'], clue: '這裡是說價錢很高，想一想，哪一個字的上面像「中」？', explain: '要改成「貴」。價錢很高是「貴」；「費」是費用的費。' },
      { id: 'fx-買', char: '買', wrong: '賣', sentence: '媽媽去超市買菜。', options: ['買', '賣', '貫'], clue: '這裡是說拿錢換東西，想一想，哪一個字的上面沒有「士」？', explain: '要改成「買」。拿錢換東西是「買」；「賣」是把東西換成錢。' },
      { id: 'fx-宜', char: '宜', wrong: '直', sentence: '暑假我們去宜蘭玩。', options: ['宜', '直', '宣'], clue: '這裡是說臺灣東北部的縣，想一想，哪一個字的上面是寶蓋頭？', explain: '要改成「宜」。縣的名字是「宜蘭」；「直」是直線的直。' },
      { id: 'fx-燈', char: '燈', wrong: '登', sentence: '天黑了，路燈亮起來。', options: ['燈', '登', '證'], clue: '這裡是說會發光的東西，想一想，哪一個字的左邊是火字旁？', explain: '要改成「燈」。晚上會亮的是「路燈」；「登」是登山的登。' },
      { id: 'fx-非', char: '非', wrong: '飛', sentence: '這道菜非常好吃。', options: ['非', '飛', '北'], clue: '這裡是說十分、很，想一想，哪一個字像兩片反方向的翅膀？', explain: '要改成「非」。十分、很是「非常」；「飛」是飛機的飛。' },
      { id: 'fx-燒', char: '燒', wrong: '繞', sentence: '奶奶用木柴燒熱水。', options: ['燒', '繞', '曉'], clue: '這裡是說用火加熱，想一想，哪一個字的左邊是火字旁？', explain: '要改成「燒」。用火加熱是「燒」；「繞」是繞圈圈的繞。' },
      { id: 'fx-功', char: '功', wrong: '攻', sentence: '他努力練習，終於成功了。', options: ['功', '攻', '巧'], clue: '這裡是說把事情做到了，想一想，哪一個字的右邊是「力」？', explain: '要改成「功」。做到了是「成功」；「攻」是進攻的攻。' },
      { id: 'fx-絲', char: '絲', wrong: '終', sentence: '蜘蛛吐絲結網。', options: ['絲', '終', '紙'], clue: '這裡是說細細長長的線，想一想，哪一個字左右兩邊一樣？', explain: '要改成「絲」。蜘蛛吐出細線是「吐絲」；「終」是終點的終。' },
      { id: 'fx-敗', char: '敗', wrong: '販', sentence: '這次比賽我們輸了，但不怕失敗。', options: ['敗', '販', '散'], clue: '這裡是說沒有做成，想一想，哪一個字的右邊是反文旁？', explain: '要改成「敗」。沒有做成是「失敗」；「販」是小販的販。' },
      { id: 'fx-驗', char: '驗', wrong: '險', sentence: '自然課要做實驗。', options: ['驗', '險', '檢'], clue: '這裡是說動手試試看，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「驗」。動手試試看是「實驗」；「險」是危險的險。' },
      { id: 'fx-呼', char: '呼', wrong: '乎', sentence: '見到鄰居要打招呼。', options: ['呼', '乎', '評'], clue: '這裡是說見面問好，想一想，哪一個字的左邊是口字旁？', explain: '要改成「呼」。見面問好是「打招呼」；「乎」是在乎的乎。' },
      { id: 'fx-持', char: '持', wrong: '特', sentence: '爸爸媽媽都支持我學畫畫。', options: ['持', '特', '待'], clue: '這裡是說站在同一邊加油，想一想，哪一個字的左邊是提手旁？', explain: '要改成「持」。幫忙加油是「支持」；「特」是特別的特。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿東西」是拿錢換東西回家。', sentence: '我去文具店＿東西。', frame: '＿東西', options: ['買', '賣'], answer: '買', clue: '提示：這個字的上面沒有「士」。', explain: '答案是「買」；「賣」是把東西換成錢，上面多了「士」。' },
      { id: 's2', meaning: '「＿掉」是把東西換成錢給別人。', sentence: '叔叔把舊車＿掉了。', frame: '＿掉', options: ['賣', '買'], answer: '賣', clue: '提示：這個字的上面有「士」。', explain: '答案是「賣」；「買」是拿錢換東西，上面沒有「士」。' },
      { id: 's3', meaning: '「路＿」是街邊晚上會亮的照明。', sentence: '路＿把街道照得好亮。', frame: '路＿', options: ['燈', '登'], answer: '燈', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燈」；「登」是登山的登，左邊沒有火字旁。' },
      { id: 's4', meaning: '「＿山」是往高高的山上爬。', sentence: '週末我們去＿山。', frame: '＿山', options: ['登', '燈'], answer: '登', clue: '提示：這個字的左邊沒有火字旁。', explain: '答案是「登」；「燈」是路燈的燈，左邊是火字旁。' },
      { id: 's5', meaning: '「發＿」是身體很燙，生病了。', sentence: '妹妹發＿了，要多喝水。', frame: '發＿', options: ['燒', '繞'], answer: '燒', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燒」；「繞」是繞圈圈的繞，左邊是糸字旁。' },
      { id: 's6', meaning: '「＿圈圈」是一圈一圈的轉。', sentence: '小狗在院子裡＿圈圈。', frame: '＿圈圈', options: ['繞', '燒'], answer: '繞', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「繞」；「燒」是發燒的燒，左邊是火字旁。' },
      { id: 's7', meaning: '「支＿」是站在同一邊幫忙、加油。', sentence: '謝謝你一直支＿我。', frame: '支＿', options: ['持', '特'], answer: '持', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「持」；「特」是特別的特，左邊是牛字旁。' },
      { id: 's8', meaning: '「＿別」是跟別的不一樣。', sentence: '這朵花的顏色很＿別。', frame: '＿別', options: ['特', '持'], answer: '特', clue: '提示：這個字的左邊是牛字旁。', explain: '答案是「特」；「持」是支持的持，左邊是提手旁。' },
      { id: 's9', meaning: '「＿課」是老師要學生回家寫的作業。', sentence: '我每天先寫＿課。', frame: '＿課', options: ['功', '工'], answer: '功', clue: '提示：這個字的右邊有「力」。', explain: '答案是「功」；「工」是工作的工，右邊沒有「力」。' },
      { id: 's10', meaning: '「＿作」是做事情、上班。', sentence: '爸爸每天去公司＿作。', frame: '＿作', options: ['工', '功'], answer: '工', clue: '提示：這個字只有三畫。', explain: '答案是「工」；「功」是功課的功，右邊多了「力」。' },
      { id: 's11', meaning: '「經＿」是做過、看過而學會的本事。', sentence: '老師教書很有經＿。', frame: '經＿', options: ['驗', '險'], answer: '驗', clue: '提示：這個字的左邊是馬字旁。', explain: '答案是「驗」；「險」是危險的險，左邊是阜字旁。' },
      { id: 's12', meaning: '「危＿」是可能會受傷、不安全。', sentence: '在馬路上玩很危＿。', frame: '危＿', options: ['險', '驗'], answer: '險', clue: '提示：這個字的左邊是阜字旁。', explain: '答案是「險」；「驗」是實驗的驗，左邊是馬字旁。' }
    ],
    listen: [
      { id: 'l1', text: '點火燒燃料來照亮的老式器具。', answer: 0, options: [{ text: '油燈', img: 'oil-lamp.png' }, { text: '燈絲', img: 'filament.png' }, { text: '實驗', img: 'experiment.png' }, { text: '歡呼', img: 'cheer.png' }] },
      { id: 'l2', text: '價錢很高。', answer: 0, options: [{ text: '貴', img: 'expensive.png' }, { text: '便宜', img: 'cheap.png' }, { text: '買', img: 'buy.png' }, { text: '歲', img: 'age.png' }] },
      { id: 'l3', text: '把想做的事做到了。', answer: 0, options: [{ text: '成功', img: 'success.png' }, { text: '失敗', img: 'fail.png' }, { text: '白費', img: 'waste.png' }, { text: '燒壞', img: 'burn-out.png' }] },
      { id: 'l4', text: '為了找答案，動手試一試、做做看。', answer: 0, options: [{ text: '實驗', img: 'experiment.png' }, { text: '改良', img: 'improve.png' }, { text: '賣', img: 'sell.png' }, { text: '油燈', img: 'oil-lamp.png' }] },
      { id: 'l5', text: '高興的大聲叫。', answer: 0, options: [{ text: '歡呼', img: 'cheer.png' }, { text: '持久', img: 'lasting.png' }, { text: '非常', img: 'very.png' }, { text: '燈絲', img: 'filament.png' }] },
      { id: 'l6', text: '價錢低。', answer: 0, options: [{ text: '便宜', img: 'cheap.png' }, { text: '貴', img: 'expensive.png' }, { text: '成功', img: 'success.png' }, { text: '歲', img: 'age.png' }] },
      { id: 'l7', text: '把東西變得更好。', answer: 0, options: [{ text: '改良', img: 'improve.png' }, { text: '燒壞', img: 'burn-out.png' }, { text: '失敗', img: 'fail.png' }, { text: '白費', img: 'waste.png' }] },
      { id: 'l8', text: '花了力氣卻沒有用。', answer: 0, options: [{ text: '白費', img: 'waste.png' }, { text: '成功', img: 'success.png' }, { text: '持久', img: 'lasting.png' }, { text: '買', img: 'buy.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '一＋量詞', noun: '後面' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：一Ａ又一Ａ（課文的「一種又一種」） */
      intro: { example: '一種又一種', img: 'ph-many-kinds.png',
        parts: [{ text: '一種', role: '一個量詞' }, { text: '又一種', role: '再說一次' }],
        explain: '把「一＋量詞」說兩次，中間加「又」，表示很多、一個接著一個。' },
      pick: [
        { id: 'ph1', img: 'ph-many-cars.png', before: '馬路上的汽車', join: '', noun: '開過去', ask: '馬路上的汽車怎麼樣', look: '再看看圖片，汽車一台接著一台。', options: ['一台又一台', '一朵又一朵', '一本又一本', '一隻又一隻'], clue: '提示：汽車用什麼量詞？', explain: '答案是「一台又一台」，是「馬路上的汽車一台又一台開過去」。' },
        { id: 'ph2', img: 'ph-many-flowers.png', before: '春天到了，花', join: '', noun: '的開了', ask: '春天的花怎麼樣', look: '再看看圖片，花一朵接著一朵開。', options: ['一朵又一朵', '一台又一台', '一本又一本', '一隻又一隻'], clue: '提示：花用什麼量詞？', explain: '答案是「一朵又一朵」，是「春天到了，花一朵又一朵的開了」。' },
        { id: 'ph3', img: 'ph-many-books.png', before: '姐姐把故事書', join: '', noun: '的讀完', ask: '姐姐怎麼讀故事書', look: '再看看圖片，姐姐旁邊疊著很多讀完的書。', options: ['一本又一本', '一朵又一朵', '一台又一台', '一隻又一隻'], clue: '提示：書用什麼量詞？', explain: '答案是「一本又一本」，是「姐姐把故事書一本又一本的讀完」。' },
        { id: 'ph4', img: 'ph-many-birds.png', before: '小鳥', join: '', noun: '的飛回樹上', ask: '小鳥怎麼飛回來', look: '再看看圖片，小鳥一隻接著一隻飛回來。', options: ['一隻又一隻', '一本又一本', '一台又一台', '一朵又一朵'], clue: '提示：小鳥用什麼量詞？', explain: '答案是「一隻又一隻」，是「小鳥一隻又一隻的飛回樹上」。' },
        { id: 'ph5', img: 'ph-many-stairs.png', before: '我們爬了', join: '', noun: '的樓梯', ask: '我們爬了什麼', look: '再看看圖片，樓梯一階接著一階往上。', options: ['一階又一階', '一朵又一朵', '一隻又一隻', '一本又一本'], clue: '提示：樓梯用什麼量詞？', explain: '答案是「一階又一階」，是「我們爬了一階又一階的樓梯」。' },
        { id: 'ph6', img: 'ph-many-waves.png', before: '海浪', join: '', noun: '的打上沙灘', ask: '海浪怎麼樣', look: '再看看圖片，海浪一波接著一波。', options: ['一波又一波', '一本又一本', '一台又一台', '一隻又一隻'], clue: '提示：海浪用什麼量詞？', explain: '答案是「一波又一波」，是「海浪一波又一波的打上沙灘」。' }
      ],
      say: [],
      /* 第二個短語：不停的＋動作（課文的「不停的做實驗」） */
      phrase2: {
        intro: { example: '不停的做', img: 'pq-keep-test.png',
          parts: [{ text: '不停的', role: '一直不休息' }, { text: '做', role: '動作' }],
          explain: '「不停的」放在動作前面，表示這個動作一直做，沒有停下來。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-keep-test.png', before: '科學家', join: '', noun: '研究，想找出答案', ask: '科學家怎麼研究', look: '再看看圖片，科學家一直在桌前工作。', options: ['不停的做', '不停的哭', '不停的跳', '不停的吃'], clue: '提示：一直在動手。', explain: '答案是「不停的做」，完整的句子是「科學家不停的做研究，想找出答案」。' },
          { id: 'p2-pq2', img: 'pq-keep-rain.png', before: '雨', join: '', noun: '，地上都是水', ask: '雨怎麼了', look: '再看看圖片，天上的雨一直落下來。', options: ['不停的下', '不停的做', '不停的吃', '不停的跳'], clue: '提示：雨從天上落下來。', explain: '答案是「不停的下」，完整的句子是「雨不停的下，地上都是水」。' },
          { id: 'p2-pq3', img: 'pq-keep-jump.png', before: '小青蛙在荷葉上', join: '', noun: '，好開心', ask: '小青蛙在做什麼', look: '再看看圖片，青蛙在荷葉間跳來跳去。', options: ['不停的跳', '不停的下', '不停的哭', '不停的做'], clue: '提示：腳一蹬就往上。', explain: '答案是「不停的跳」，完整的句子是「小青蛙在荷葉上不停的跳，好開心」。' },
          { id: 'p2-pq4', img: 'pq-keep-eat.png', before: '肚子好餓，弟弟', join: '', noun: '飯', ask: '弟弟肚子餓時怎麼了', look: '再看看圖片，弟弟大口大口扒飯。', options: ['不停的吃', '不停的跳', '不停的下', '不停的哭'], clue: '提示：用嘴巴把飯送進肚子。', explain: '答案是「不停的吃」，完整的句子是「肚子好餓，弟弟不停的吃飯」。' },
          { id: 'p2-pq5', img: 'pq-keep-cry.png', before: '找不到媽媽，小妹妹', join: '', noun: '，眼睛都紅了', ask: '小妹妹怎麼了', look: '再看看圖片，小妹妹一直流眼淚。', options: ['不停的哭', '不停的吃', '不停的跳', '不停的做'], clue: '提示：一直流眼淚。', explain: '答案是「不停的哭」，完整的句子是「找不到媽媽，小妹妹不停的哭，眼睛都紅了」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-keep-test.png', parts: ['不停的', '做'] },
          { id: 'pq2', img: 'pq-keep-rain.png', parts: ['不停的', '下'] },
          { id: 'pq3', img: 'pq-keep-jump.png', parts: ['不停的', '跳'] },
          { id: 'pq4', img: 'pq-keep-eat.png', parts: ['不停的', '吃'] },
          { id: 'pq5', img: 'pq-keep-cry.png', parts: ['不停的', '哭'] }
        ]
      },
      words: [
        { word: '改良', meaning: '把東西變得更好。', img: 'improve.png' },
        { word: '白費', meaning: '花了力氣卻沒有用。', img: 'waste.png' }
      ],
      choose: [
        { id: 'pw1', word: '改良', options: ['工程師改良了機器，做得又快又好。', '他把玩具摔壞，改良了玩具。'], clue: '提示：想一想，「改良」是不是讓東西變得更好？', explain: '第一句用得對：機器變得更好用。摔壞玩具是變差，不是改良。' },
        { id: 'pw2', word: '白費', options: ['作業忘了帶，昨天寫的都白費了。', '我認真練習，所以白費了，得到第一名。'], clue: '提示：想一想，「白費」是不是花了力氣卻沒有用？', explain: '第一句用得對：寫了卻交不出去。得到第一名，練習很有用，不是白費。' }
      ],
      make: [
        { id: 'pm1', word: '改良', clue: '提示：想想看，有什麼東西被改得更好用？', model: '爸爸改良了腳踏車的座椅，坐起來更舒服。' },
        { id: 'pm2', word: '白費', clue: '提示：想想看，什麼時候努力了卻沒有用？', model: '風一吹，我堆好的積木倒了，力氣都白費了。' }
      ]
    },
    pattern: [
      { key: 'youde', id: 'yd', title: '有的……，有的……', img: 'youde.png',
        meaning: '把一群人或東西分成幾部分，用「有的」一個一個說出他們的樣子。',
        examples: ['操場上的同學，有的在跑步，有的在跳繩。'],
        match: [
          { id: 'pt-yd-m1', img: 'pt-lamps.png', front: '店裡的燈，有的是圓的，', options: ['有的是方的。', '有的在睡覺。', '有的很好吃。'], clue: '提示：另一些燈是什麼形狀？', explain: '答案是「有的是方的」：說出另一部分的樣子。' },
          { id: 'pt-yd-m2', img: 'pt-pets.png', front: '鄰居養的寵物，有的是小狗，', options: ['有的是小貓。', '有的是星期天。', '有的在下雨。'], clue: '提示：另一些寵物是什麼動物？', explain: '答案是「有的是小貓」：說出另一部分的樣子。' },
          { id: 'pt-yd-m3', img: 'pt-balloons.png', front: '天上的氣球，有的飛得很高，', options: ['有的飛得很低。', '有的會寫字。', '有的在洗澡。'], clue: '提示：另一些氣球飛得怎麼樣？', explain: '答案是「有的飛得很低」：說出另一部分的樣子。' }
        ],
        conj: [
          { id: 'pt-yd-c1', full: '盒子裡的蠟筆，有的是紅色，有的是藍色。', img: 'pt-crayons.png', sentence: '盒子裡的蠟筆，＿＿是紅色，＿＿是藍色。', options: ['有的……有的……', '經過……終於……', '不但……還……'], clue: '提示：把蠟筆分成兩部分說。數數看有幾個空格。', explain: '答案是「有的……有的……」：一部分紅色，一部分藍色。' },
          { id: 'pt-yd-c2', full: '公園裡的人，有的在散步，有的在下棋。', img: 'pt-park-people.png', sentence: '公園裡的人，＿＿在散步，＿＿在下棋。', options: ['有的……有的……', '經過……終於……', '不但……還……'], clue: '提示：把人分成兩部分說。數數看有幾個空格。', explain: '答案是「有的……有的……」：一部分散步，一部分下棋。' },
          { id: 'pt-yd-c3', full: '樹上的果子，有的已經熟了，有的還是綠綠的。', img: 'pt-fruit-tree.png', sentence: '樹上的果子，＿＿已經熟了，＿＿還是綠綠的。', options: ['有的……有的……', '經過……終於……', '不但……還……'], clue: '提示：把果子分成兩部分說。數數看有幾個空格。', explain: '答案是「有的……有的……」：一部分熟了，一部分還沒熟。' }
        ],
        half: [
          { id: 'pt-yd-h1', front: '下課時，同學們有的在聊天，', clue: '提示：另一些同學在做什麼？記得要說「有的」。', model: '有的在盪鞦韆。' },
          { id: 'pt-yd-h2', front: '冰箱裡的水果，有的是蘋果，', clue: '提示：另一些水果是什麼？記得要說「有的」。', model: '有的是香蕉。' }
        ],
        whole: [
          { id: 'pt-yd-w1', clue: '提示：先說一群人或東西，再用兩個「有的」說出他們不同的樣子。', model: '水族箱裡的魚，有的是黃色，有的是橘色。' }
        ] },
      { key: 'jingguo', id: 'jg', title: '經過……，終於……', img: 'jingguo.png',
        meaning: '「經過」後面說事情的過程，「終於」後面說最後的結果。',
        examples: ['經過一個月的練習，我終於學會騎腳踏車。'],
        match: [
          { id: 'pt-jg-m1', img: 'pt-seed-grow.png', front: '經過好幾天的澆水，', options: ['種子終於發芽了。', '種子還躺在袋子裡。', '種子突然變成石頭。'], clue: '提示：澆了很多天水，最後怎麼了？', explain: '答案是「種子終於發芽了」：說出最後的結果。' },
          { id: 'pt-jg-m2', img: 'pt-long-trip.png', front: '經過三個小時的車程，', options: ['我們終於到外婆家。', '車子有四個輪子。', '終於很車子。'], clue: '提示：坐了很久的車，最後到了哪裡？', explain: '答案是「我們終於到外婆家」：說出最後的結果。' },
          { id: 'pt-jg-m3', img: 'pt-find-puppy.png', front: '經過大家一起尋找，', options: ['小狗終於找到了。', '大家都有眼睛。', '終於很尋找。'], clue: '提示：大家一起找，最後怎麼了？', explain: '答案是「小狗終於找到了」：說出最後的結果。' }
        ],
        conj: [
          { id: 'pt-jg-c1', full: '經過一整天的打掃，教室終於變乾淨了。', img: 'pt-clean-room.png', sentence: '＿＿一整天的打掃，教室＿＿變乾淨了。', options: ['經過……終於……', '有的……有的……', '不但……還……'], clue: '提示：先說過程，再說結果。數數看有幾個空格。', explain: '答案是「經過……終於……」：打掃了一整天，最後變乾淨。' },
          { id: 'pt-jg-c2', full: '經過很久的練習，妹妹終於會游泳了。', img: 'pt-girl-swim.png', sentence: '＿＿很久的練習，妹妹＿＿會游泳了。', options: ['經過……終於……', '有的……有的……', '不但……還……'], clue: '提示：先說過程，再說結果。數數看有幾個空格。', explain: '答案是「經過……終於……」：練習很久，最後學會。' },
          { id: 'pt-jg-c3', full: '經過一個冬天，櫻花終於開滿樹枝。', img: 'pt-cherry-tree.png', sentence: '＿＿一個冬天，櫻花＿＿開滿樹枝。', options: ['經過……終於……', '有的……有的……', '不但……還……'], clue: '提示：先說過程，再說結果。數數看有幾個空格。', explain: '答案是「經過……終於……」：過了冬天，最後開花。' }
        ],
        half: [
          { id: 'pt-jg-h1', front: '經過好幾次的失敗，', clue: '提示：最後成功了什麼事？記得要說「終於」。', model: '我終於把風箏放上天了。' },
          { id: 'pt-jg-h2', front: '經過一個星期的努力，', clue: '提示：最後完成了什麼？記得要說「終於」。', model: '哥哥終於做好了模型飛機。' }
        ],
        whole: [
          { id: 'pt-jg-w1', clue: '提示：用「經過」說過程，再用「終於」說結果。', model: '經過一下午的等待，爸爸終於回家了。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'repeat', name: '類疊', meaning: '同一個詞或同一句話，隔開來重複說兩次以上，讀起來有節奏。', example: '課文用「一種」「一次」說了兩遍，讓人感覺試了好多好多次。',
          show: { sentence: '他走了一步又一步，終於走到山頂。', mark: ['一步'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '她畫了一張又一張，畫了一整天。', answer: true, mark: ['一張'], clue: '提示：找找看，有沒有同一個詞說了好幾次？', explain: '是類疊：「一張」說了兩次。' },
            { id: 'rh-rp-y2', sentence: '她畫了很多張圖。', answer: false, clue: '提示：這句話裡，有沒有同一個詞說了好幾次？', explain: '不是類疊：這句話沒有重複說同一個詞。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['他跑了一圈又一圈。', '他跑了很多圈。'], mark: ['一圈'], clue: '提示：哪一句把同一個詞說了兩次？', explain: '「一圈」說了兩次，是類疊。' },
            { id: 'rh-rp-p2', options: ['我等啊等，等了好久。', '我等了好久。'], mark: ['等'], clue: '提示：哪一句把同一個字說了好幾次？', explain: '「等」說了好幾次，是類疊。' },
            { id: 'rh-rp-p3', options: ['船兒搖啊搖，搖到外婆橋。', '船開到外婆家。', '外婆家有一座橋。'], mark: ['搖'], clue: '提示：哪一句把同一個字說了好幾次？', explain: '「搖」說了好幾次，是類疊。' },
            { id: 'rh-rp-p4', options: ['我想了一遍又一遍。', '我想了很久。', '我在想事情。'], mark: ['一遍'], clue: '提示：哪一句把同一個詞說了兩次？', explain: '「一遍」說了兩次，是類疊。' },
            { id: 'rh-rp-p5', options: ['他試了一次又一次，還是不放棄。', '他試了很多次。', '他不放棄。', '他很認真。'], mark: ['一次'], clue: '提示：哪一句把同一個詞說了兩次？', explain: '「一次」說了兩次，是類疊。' },
            { id: 'rh-rp-p6', options: ['我們走啊走，走到了河邊。', '我們走到河邊。', '河邊有很多石頭。', '我喜歡河邊。'], mark: ['走'], clue: '提示：哪一句把同一個字說了好幾次？', explain: '「走」說了好幾次，是類疊。' }
          ] },
        { key: 'simile', name: '譬喻', meaning: '用「像」、「好像」把一樣東西比成另一樣東西，讓人更容易想像。', example: '電燈泡亮起來，好像一顆小太陽。',
          show: { sentence: '晚上的路燈像一排站崗的士兵。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '亮亮的燈泡像一顆小太陽。', answer: true, clue: '提示：這句話有沒有用「像」把燈泡比成別的東西？', explain: '是譬喻：把燈泡比成小太陽。' },
            { id: 'rh-si-y2', sentence: '燈泡壞了要換新的。', answer: false, clue: '提示：這句話有沒有用「像」把東西比成別的東西？', explain: '不是譬喻：這句話只是說燈泡壞了。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['燈絲細得像一根頭髮。', '燈絲很細。'], clue: '提示：哪一句把燈絲比成別的東西？', explain: '「燈絲細得像一根頭髮」是譬喻。' },
            { id: 'rh-si-p2', options: ['滿天星星像撒了一地的鑽石。', '天上有很多星星。'], clue: '提示：哪一句用了「像」？', explain: '「滿天星星像撒了一地的鑽石」是譬喻。' },
            { id: 'rh-si-p3', options: ['城市的夜晚亮得像白天。', '城市晚上有很多燈。', '我住在城市。'], clue: '提示：哪一句把夜晚比成別的東西？', explain: '「城市的夜晚亮得像白天」是譬喻。' },
            { id: 'rh-si-p4', options: ['他的笑聲像鈴鐺一樣清脆。', '他笑得很大聲。', '他很愛笑。'], clue: '提示：哪一句把笑聲比成別的東西？', explain: '「他的笑聲像鈴鐺一樣清脆」是譬喻。' },
            { id: 'rh-si-p5', options: ['螢火蟲好像一盞盞小燈籠。', '螢火蟲會發光。', '螢火蟲住在山上。', '我看過螢火蟲。'], clue: '提示：哪一句把螢火蟲比成別的東西？', explain: '「螢火蟲好像一盞盞小燈籠」是譬喻。' },
            { id: 'rh-si-p6', options: ['月亮彎彎的，像一艘小船。', '月亮出來了。', '月亮很遠。', '我在看月亮。'], clue: '提示：哪一句把月亮比成別的東西？', explain: '「月亮彎彎的，像一艘小船」是譬喻。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '她讀了一本又一本的書。', answer: '類疊', mark: ['一本'], clue: '提示：有沒有同一個詞說了兩次？', explain: '答案是「類疊」：「一本」說了兩次。' },
        { id: 'rh2', sentence: '小鳥飛呀飛，飛回了家。', answer: '類疊', mark: ['飛'], clue: '提示：「飛」說了幾次？', explain: '答案是「類疊」：「飛」說了好幾次。' },
        { id: 'rh3', sentence: '油燈的火光像一顆跳動的豆子。', answer: '譬喻', clue: '提示：這句話有沒有用「像」把火光比成別的東西？', explain: '答案是「譬喻」：把火光比成豆子。' },
        { id: 'rh4', sentence: '雪花好像白色的羽毛飄下來。', answer: '譬喻', clue: '提示：「好像」把雪花比成什麼？', explain: '答案是「譬喻」：把雪花比成羽毛。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E09 = d; }
})(this);

/* 六下（康軒）第 3 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['佛萊堡的居民', '印加人', '炎帝', '變色龍'], paras: [3, 9], why: '佛萊堡居民願意捨棄石化能源，還一起共乘、共用家電。' },
      { id: 'wh-shi', key: '事', options: ['發展太陽能，過環保生活', '開採石油', '蓋高速公路', '舉辦汽車展'], paras: [4, 6], why: '居民裝太陽能板、打造生態社區，讓城市更環保。' },
      { id: 'wh-time', key: '時', options: ['從石油危機到現在', '一百年前', '昨天晚上', '過年那天'], paras: [4, 4], why: '一九七○年代石油危機後，居民開始尋找替代能源。' },
      { id: 'wh-di', key: '地', options: ['德國的佛萊堡', '秘魯的馬丘比丘', '臺灣南部', '非洲'], paras: [1, 1], why: '佛萊堡位在德國、法國、瑞士三國交界。' },
      { id: 'wh-wu', key: '物', options: ['太陽能光電板、自行車', '石油桶', '赭鞭', '變色龍'], paras: [6, 8], why: '屋頂上的光電板和滿街的自行車，是佛萊堡的特色。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['房子產生的電和用掉的電，哪個多？', '多出來的電可以怎麼辦？'], why: '房子產生的電比用掉的多，多的電賣給政府，就像房子在幫忙賺錢。' },
      qj: { think: ['佛萊堡日照比臺灣多嗎？', '那他們為什麼能成功？'], why: '佛萊堡日照不算多，靠的是居民願意改變的決心，所以只要大家願意，城市就能更環保。' }
    },
    talkChoices: {
      k1: { good: ['我想帶回共用家電，因為可以省錢又省能源。', '我想讓社區不讓車進來，因為孩子可以安全的玩。'], bad: ['我想帶回太陽能板，把它裝在我家的屋頂上面。', '我想去德國看看，因為那裡有很多漂亮的房子。'], why: '題目要說做法、原因。「裝在我家的屋頂上面」沒有說為什麼；「漂亮的房子」不是環保做法。' },
      k2: { good: ['離開房間要關燈，上學可以走路或搭公車。', '冷氣不要開太冷，用完電器要拔插頭。'], bad: ['節能減碳很重要，我們每個人都應該做到。', '我會幫忙做家事，像是擦桌子和摺衣服。'], why: '題目問做哪些節能減碳的事。「很重要」沒有說怎麼做；「擦桌子和摺衣服」是家事，沒有省能源。' }
    },
    hanzi: [
      { id: 'h-茅', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['矛', 's', '']] }, char: '茅', zhuyin: 'ㄇㄠˊ', radical: '艸', strokes: 9, words: ['名列前茅', '茅草'], say: '茅，茅草的茅', cloze: '＿草', img: 'top-rank.png', options: ['茅', '矛', '茂', '芽'], clue: '這個字的上面是草字頭，下面是「矛」。', explain: '答案是「茅」；「矛」的上面沒有草字頭，「茂」的下面是「戊」，「芽」的下面是「牙」。', parts: ['艹', '矛'], story: '上面是草，下面的「矛」念起來像這個字。一種長長的野草，可以用來蓋屋頂，就是「茅草」。', sentence: '古時候的人用茅草蓋屋頂。', build: { layout: 'tb', show: ['？', '矛'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：長長的野草，上面放什麼部首？' } },
      { id: 'h-唯', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['隹', 's', '']] }, char: '唯', zhuyin: 'ㄨㄟˊ', radical: '口', strokes: 11, words: ['唯一', '唯獨'], say: '唯，唯獨的唯', cloze: '＿獨', img: 'only-one.png', options: ['唯', '維', '誰', '准'], clue: '這個字的左邊是口字旁，右邊是「隹」。', explain: '答案是「唯」；「維」的左邊是糸字旁，「誰」的左邊是言字旁，「准」的左邊是兩點水。', parts: ['口', '隹'], story: '左邊是口，右邊的「隹」念起來有點像這個字。本來是答應的聲音，後來指「只有」，像「唯一」。', sentence: '大家都到了，唯獨小明還沒來。', build: { layout: 'lr', show: ['？', '隹'], answer: '口', options: ['口', '糸', '言', '冫'], clue: '想一想：本來是答應的聲音，左邊放什麼部首？' } },
      { id: 'h-爆', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['暴', 's', '']] }, char: '爆', zhuyin: 'ㄅㄠˋ', radical: '火', strokes: 19, words: ['爆發', '爆炸'], say: '爆，爆炸的爆', cloze: '＿炸', img: 'outbreak.png', options: ['爆', '暴', '瀑', '曝'], clue: '這個字的左邊是火字旁，右邊是「暴」。', explain: '答案是「爆」；「暴」的左邊沒有東西，「瀑」的左邊是三點水，「曝」的左邊是日字旁。', parts: ['火', '暴'], story: '左邊是火，右邊的「暴」念起來像這個字。火猛烈的炸開來，就是「爆炸」。', sentence: '氣球被針一刺就爆開了。', build: { layout: 'lr', show: ['？', '暴'], answer: '火', options: ['火', '氵', '日', '扌'], clue: '想一想：猛烈的炸開，左邊放什麼部首？' } },
      { id: 'h-供', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['共', 's', '']] }, char: '供', zhuyin: 'ㄍㄨㄥ', radical: '人', strokes: 8, words: ['供應', '提供'], say: '供，提供的供', cloze: '提＿', img: 'supply.png', options: ['供', '共', '洪', '拱'], clue: '這個字的左邊是人字旁，右邊是「共」。', explain: '答案是「供」；「共」的左邊沒有東西，「洪」的左邊是三點水，「拱」的左邊是提手旁。', parts: ['亻', '共'], story: '左邊是人，右邊的「共」念起來像這個字。人把東西拿出來給大家，就是「提供」。', sentence: '圖書館提供免費的網路。', build: { layout: 'lr', show: ['？', '共'], answer: '亻', options: ['亻', '氵', '扌', '口'], clue: '想一想：有人把東西拿出來給大家，左邊放什麼部首？' } },
      { id: 'h-府', combo: { type: '形聲字', pict: '外面是广，像房子；裡面的「付」念起來像這個字。放東西、辦公事的大房子，就是這個字。' }, char: '府', zhuyin: 'ㄈㄨˇ', radical: '广', strokes: 8, words: ['政府', '府城'], say: '府，府城的府', cloze: '＿城', img: 'government.png', options: ['府', '付', '附', '腐'], clue: '這個字的外面是广字頭，裡面是「付」。', explain: '答案是「府」；「付」的外面沒有广，「附」的左邊是耳朵旁，「腐」的下面是「肉」。', parts: ['广', '付'], story: '外面是房子的广，裡面是「付」。古時候收藏文書、辦公事的地方，就是「府」。', sentence: '臺南古時候被稱為府城。' },
      { id: 'h-購', combo: { layout: 'lr', parts: [['貝', 'm', '錢'], ['冓', 's', '']] }, char: '購', zhuyin: 'ㄍㄡˋ', radical: '貝', strokes: 17, words: ['收購', '購物'], say: '購，購物的購', cloze: '＿物', img: 'buy-up.png', options: ['購', '構', '溝', '講'], clue: '這個字的左邊是貝字旁，右邊是「冓」。', explain: '答案是「購」；「構」的左邊是木字旁，「溝」的左邊是三點水，「講」的左邊是言字旁。', parts: ['貝', '冓'], story: '左邊是古時候當錢用的貝殼，右邊的「冓」念起來像這個字。拿錢買東西，就是「購買」。', sentence: '媽媽到超市購物。', build: { layout: 'lr', show: ['？', '冓'], answer: '貝', options: ['貝', '木', '氵', '言'], clue: '想一想：和花錢買東西有關，左邊放什麼部首？' } },
      { id: 'h-碳', combo: { layout: 'lr', parts: [['石', 'm', '石頭'], ['炭', 's', '']] }, char: '碳', zhuyin: 'ㄊㄢˋ', radical: '石', strokes: 14, words: ['減碳', '二氧化碳'], say: '碳，二氧化碳的碳', cloze: '二氧化＿', img: 'low-carbon.png', options: ['碳', '炭', '灘', '攤'], clue: '這個字的左邊是石字旁，右邊是「炭」。', explain: '答案是「碳」；「炭」的左邊沒有石字旁，「灘」的左邊是三點水，「攤」的左邊是提手旁。', parts: ['石', '炭'], story: '左邊是石，右邊的「炭」念起來像這個字。煤炭、石頭裡都有的一種化學元素，就是「碳」。', sentence: '樹木可以吸收二氧化碳。', build: { layout: 'lr', show: ['？', '炭'], answer: '石', options: ['石', '氵', '扌', '火'], clue: '想一想：和礦物、岩塊有關的元素，左邊放什麼部首？' } },
      { id: 'h-騎', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['奇', 's', '']] }, char: '騎', zhuyin: 'ㄑㄧˊ', radical: '馬', strokes: 18, words: ['騎士', '騎車'], say: '騎，騎車的騎', cloze: '＿車', img: 'rider.png', options: ['騎', '奇', '崎', '椅'], clue: '這個字的左邊是馬字旁，右邊是「奇」。', explain: '答案是「騎」；「奇」的左邊沒有東西，「崎」的左邊是山字旁，「椅」的左邊是木字旁。', parts: ['馬', '奇'], story: '左邊是馬，右邊的「奇」念起來像這個字。兩腿跨坐在馬背上，就是「騎」。', sentence: '哥哥每天騎車上學。', build: { layout: 'lr', show: ['？', '奇'], answer: '馬', options: ['馬', '山', '木', '亻'], clue: '想一想：古時候跨坐在什麼動物背上？左邊放這個部首。' } },
      { id: 'h-駛', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['史', 's', '']] }, char: '駛', zhuyin: 'ㄕˇ', radical: '馬', strokes: 15, words: ['駕駛', '行駛'], say: '駛，行駛的駛', cloze: '行＿', img: 'driver.png', options: ['駛', '史', '使', '吏'], clue: '這個字的左邊是馬字旁，右邊是「史」。', explain: '答案是「駛」；「史」的左邊沒有東西，「使」的左邊是人字旁，「吏」上面多一橫。', parts: ['馬', '史'], story: '左邊是馬，右邊的「史」念起來像這個字。馬跑得很快，後來指車船快速前進，就是「行駛」。', sentence: '火車在鐵軌上行駛。', build: { layout: 'lr', show: ['？', '史'], answer: '馬', options: ['馬', '亻', '口', '木'], clue: '想一想：古時候拉車快跑的動物，左邊放什麼部首？' } },
      { id: 'h-箱', combo: { layout: 'tb', parts: [['⺮', 'm', '竹子'], ['相', 's', '']] }, char: '箱', zhuyin: 'ㄒㄧㄤ', radical: '竹', strokes: 15, words: ['冰箱', '箱子'], say: '箱，箱子的箱', cloze: '＿子', img: 'fridge.png', options: ['箱', '相', '想', '廂'], clue: '這個字的上面是竹字頭，下面是「相」。', explain: '答案是「箱」；「相」的上面沒有竹字頭，「想」的下面是心，「廂」的外面是广。', parts: ['⺮', '相'], story: '上面是竹子，下面的「相」念起來像這個字。古時候用竹子編的盒子，就是「箱子」。', sentence: '搬家時，我們把書裝進箱子。', build: { layout: 'tb', show: ['？', '相'], answer: '⺮', options: ['⺮', '艹', '心', '雨'], clue: '想一想：古時候盒子是竹編的，上面放什麼部首？' } },
      { id: 'h-嬉', combo: { layout: 'lr', parts: [['女', 'm', '女生'], ['喜', 's', '']] }, char: '嬉', zhuyin: 'ㄒㄧ', radical: '女', strokes: 15, words: ['嬉戲', '嬉笑'], say: '嬉，嬉笑的嬉', cloze: '＿笑', img: 'play.png', options: ['嬉', '喜', '嘻', '禧'], clue: '這個字的左邊是女字旁，右邊是「喜」。', explain: '答案是「嬉」；「喜」的左邊沒有東西，「嘻」的左邊是口字旁，「禧」的左邊是示字旁。', parts: ['女', '喜'], story: '左邊是女，右邊的「喜」念起來像這個字。開開心心的玩耍，就是「嬉戲」。', sentence: '操場上傳來孩子們的嬉笑聲。', build: { layout: 'lr', show: ['？', '喜'], answer: '女', options: ['女', '口', '示', '亻'], clue: '想一想：開心玩耍的人，左邊放什麼部首？' } },
      { id: 'h-乒', combo: { type: '象形字', pict: '像「兵」字少了右下一筆，模仿打球時「乒」的聲音。' }, char: '乒', zhuyin: 'ㄆㄧㄥ', radical: '丿', strokes: 6, words: ['乒乓球', '乒乓聲'], say: '乒，乒乓球的乒', cloze: '＿乓聲', img: 'ping-pong.png', options: ['乒', '乓', '兵', '丘'], clue: '這個字像「兵」，但是少了右下一筆。', explain: '答案是「乒」；「乓」少的是左下一筆，「兵」兩筆都有，「丘」下面沒有腳。', parts: ['丘', '丿'], story: '和「兵」長得很像，留下左下一撇。打球時發出的聲音，就是「乒」。', sentence: '球桌上傳來乒乓聲。' },
      { id: 'h-乓', combo: { type: '象形字', pict: '像「兵」字少了左下一筆，模仿打球時「乓」的聲音。' }, char: '乓', zhuyin: 'ㄆㄤ', radical: '丿', strokes: 6, words: ['乒乓球', '乒乓作響'], say: '乓，乒乓球的乓', cloze: '乒＿作響', img: 'ping-pong.png', options: ['乓', '乒', '兵', '岳'], clue: '這個字像「兵」，但是少了左下一筆。', explain: '答案是「乓」；「乒」少的是右下一筆，「兵」兩筆都有，「岳」下面是山。', parts: ['丘', '丶'], story: '和「兵」長得很像，留下右下一點。打球時發出的聲音，就是「乓」。', sentence: '風把窗戶吹得乒乓作響。' },
      { id: 'h-鬆', combo: { layout: 'tb', parts: [['髟', 'm', '頭髮'], ['松', 's', '']] }, char: '鬆', zhuyin: 'ㄙㄨㄥ', radical: '髟', strokes: 18, words: ['輕鬆自在', '放鬆'], say: '鬆，放鬆的鬆', cloze: '放＿', img: 'carefree.png', options: ['鬆', '松', '髮', '鬚'], clue: '這個字的上面是「髟」，下面是「松」。', explain: '答案是「鬆」；「松」的上面沒有東西，「髮」的下面是「犮」，「鬚」的下面是「須」。', parts: ['髟', '松'], story: '上面是頭髮的髟，下面的「松」念起來像這個字。頭髮散開、不緊，就是「鬆」。', sentence: '考完試，大家終於可以放鬆了。', build: { layout: 'tb', show: ['？', '松'], answer: '髟', options: ['髟', '艹', '竹', '雨'], clue: '想一想：頭髮散開不緊，上面放什麼部首？' } },
      { id: 'h-欄', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['闌', 's', '']] }, char: '欄', zhuyin: 'ㄌㄢˊ', radical: '木', strokes: 21, words: ['護欄', '欄杆'], say: '欄，欄杆的欄', cloze: '＿杆', img: 'guardrail.png', options: ['欄', '蘭', '攔', '爛'], clue: '這個字的左邊是木字旁，右邊是「闌」。', explain: '答案是「欄」；「蘭」的上面是草字頭，「攔」的左邊是提手旁，「爛」的左邊是火字旁。', parts: ['木', '闌'], story: '左邊是木，右邊的「闌」念起來像這個字。用木頭圍起來擋住的東西，就是「欄杆」。', sentence: '不要把身體探出陽臺的欄杆。', build: { layout: 'lr', show: ['？', '闌'], answer: '木', options: ['木', '艹', '扌', '火'], clue: '想一想：古時候用樹做成的圍杆，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-名列前茅', cloze: true, clozeOptions: ['名列前茅', '敬陪末座', '吊車尾', '倒數第一'], word: '名列前茅', meaning: '成績排在最頂端的幾個。', example: '她每次考試都＿＿＿＿。', img: 'top-rank.png', options: ['名列前茅', '嬉戲', '護欄', '供應'] },
      { id: 'v-得天獨厚', cloze: true, clozeOptions: ['得天獨厚', '條件很差', '一無所有', '寸草不生'], word: '得天獨厚', meaning: '擁有別人比不上的好環境。', example: '這裡陽光充足、土壤肥沃，種水果＿＿＿＿。', img: 'blessed-land.png', options: ['得天獨厚', '冰箱', '駕駛', '減碳'] },
      { id: 'v-唯一', cloze: true, clozeOptions: ['唯一', '許多', '大量', '全部'], word: '唯一', meaning: '只有這個，沒有別的。', example: '他是班上＿＿會說法語的人。', img: 'only-one.png', options: ['唯一', '騎士', '收購', '輕鬆自在'] },
      { id: 'v-石化能源', cloze: true, clozeOptions: ['石化能源', '太陽能', '風力', '水力'], word: '石化能源', meaning: '從地底挖出的油、煤、天然氣等燃料。', example: '燒＿＿＿＿會讓空氣變髒。', img: 'fossil-fuel.png', options: ['石化能源', '乒乓球', '政府', '雨後春筍'] },
      { id: 'v-爆發', cloze: true, clozeOptions: ['爆發', '結束', '平息', '停止'], word: '爆發', meaning: '突然出現，來得又急又猛。', example: '那座火山昨天突然＿＿了。', img: 'outbreak.png', options: ['爆發', '學生宿舍', '禮讓三分', '唯一'] },
      { id: 'v-替代能源', cloze: true, clozeOptions: ['替代能源', '石油', '煤炭', '汽油'], word: '替代能源', meaning: '可以換掉油和煤的新動力，像陽光、風力。', example: '風力發電是一種＿＿＿＿。', img: 'green-power.png', options: ['替代能源', '嬉戲', '駕駛', '名列前茅'] },
      { id: 'v-供應', cloze: true, clozeOptions: ['供應', '浪費', '丟掉', '藏起'], word: '供應', meaning: '把需要的東西送給大家使用。', example: '水庫＿＿全市的用水。', img: 'supply.png', options: ['供應', '護欄', '冰箱', '得天獨厚'] },
      { id: 'v-政府', cloze: true, clozeOptions: ['政府', '超市', '公園', '餐廳'], word: '政府', meaning: '管理國家大小事的機關。', example: '＿＿蓋了一座新的圖書館。', img: 'government.png', options: ['政府', '減碳', '騎士', '石化能源'] },
      { id: 'v-收購', cloze: true, clozeOptions: ['收購', '丟棄', '偷走', '借出'], word: '收購', meaning: '出錢把東西買下來。', example: '工廠＿＿農民種的鳳梨。', img: 'buy-up.png', options: ['收購', '輕鬆自在', '爆發', '乒乓球'] },
      { id: 'v-雨後春筍', cloze: true, clozeOptions: ['雨後春筍', '寥寥無幾', '少之又少', '一個不剩'], word: '雨後春筍', meaning: '比喻新的事物大量出現。', example: '新的飲料店像＿＿＿＿般開了好多家。', img: 'spring-shoots.png', options: ['雨後春筍', '供應', '唯一', '學生宿舍'] },
      { id: 'v-學生宿舍', cloze: true, clozeOptions: ['學生宿舍', '百貨公司', '動物園', '火車站'], word: '學生宿舍', meaning: '給在校讀書的人居住的房子。', example: '哥哥上大學後住在＿＿＿＿。', img: 'dorm.png', options: ['學生宿舍', '政府', '嬉戲', '替代能源'] },
      { id: 'v-減碳', cloze: true, clozeOptions: ['減碳', '浪費', '燒煤', '開冷氣'], word: '減碳', meaning: '少排出讓地球變熱的氣體。', example: '多搭公車可以幫地球＿＿。', img: 'low-carbon.png', options: ['減碳', '收購', '冰箱', '名列前茅'] },
      { id: 'v-騎士', cloze: true, clozeOptions: ['騎士', '廚師', '醫生', '老師'], word: '騎士', meaning: '踩腳踏車或開機車的人。', example: '下雨天，路上的＿＿都穿上雨衣。', img: 'rider.png', options: ['騎士', '護欄', '雨後春筍', '爆發'] },
      { id: 'v-駕駛', cloze: true, clozeOptions: ['駕駛', '乘客', '行人', '路人'], word: '駕駛', meaning: '操控汽車的人。', example: '公車＿＿提醒大家坐穩。', img: 'driver.png', options: ['駕駛', '石化能源', '輕鬆自在', '供應'] },
      { id: 'v-禮讓三分', cloze: true, clozeOptions: ['禮讓三分', '寸步不讓', '橫衝直撞', '爭先恐後'], word: '禮讓三分', meaning: '對別人客氣，處處退一步。', example: '大家對老人家都會＿＿＿＿。', img: 'give-way.png', options: ['禮讓三分', '政府', '唯一', '減碳'] },
      { id: 'v-冰箱', cloze: true, clozeOptions: ['冰箱', '烤箱', '書包', '鞋櫃'], word: '冰箱', meaning: '冷藏食物的電器。', example: '吃不完的水果要放進＿＿。', img: 'fridge.png', options: ['冰箱', '得天獨厚', '騎士', '收購'] },
      { id: 'v-嬉戲', cloze: true, clozeOptions: ['嬉戲', '哭泣', '睡覺', '考試'], word: '嬉戲', meaning: '遊玩、玩耍。', example: '一群小鴨在池塘裡＿＿。', img: 'play.png', options: ['嬉戲', '替代能源', '駕駛', '學生宿舍'] },
      { id: 'v-乒乓球', cloze: true, clozeOptions: ['乒乓球', '游泳', '跑步', '跳繩'], word: '乒乓球', meaning: '在桌上用小拍子來回打的運動。', example: '爸爸和我在球桌上打＿＿＿。', img: 'ping-pong.png', options: ['乒乓球', '禮讓三分', '政府', '爆發'] },
      { id: 'v-輕鬆自在', cloze: true, clozeOptions: ['輕鬆自在', '緊張兮兮', '提心吊膽', '坐立不安'], word: '輕鬆自在', meaning: '沒有壓力，很舒服。', example: '放暑假了，大家都覺得＿＿＿＿。', img: 'carefree.png', options: ['輕鬆自在', '冰箱', '減碳', '唯一'] },
      { id: 'v-護欄', cloze: true, clozeOptions: ['護欄', '窗簾', '桌布', '枕頭'], word: '護欄', meaning: '擋住危險、守住安全的圍杆。', example: '山路旁邊裝了＿＿，防止車子掉下去。', img: 'guardrail.png', options: ['護欄', '騎士', '雨後春筍', '嬉戲'] }
    ],
    charwords: [
      { id: 'cw-茅', char: '茅', img: 'cw-thatch-hut.png', charMeaning: '一種野草。', word: '茅草', meaning: '長長的野草，可以用來蓋屋頂。', example: '古時候的人用＿＿蓋屋頂。', options: ['茅草', '唯獨', '爆炸', '提供'] },
      { id: 'cw-唯', char: '唯', img: 'cw-one-missing.png', charMeaning: '只有。', word: '唯獨', meaning: '只有、單單。', example: '大家都到了，＿＿小明還沒來。', options: ['唯獨', '府城', '購物', '騎車'] },
      { id: 'cw-爆', char: '爆', img: 'cw-balloon-pop.png', charMeaning: '突然炸開。', word: '爆炸', meaning: '東西突然猛烈的炸開。', example: '鞭炮＿＿的聲音好大。', options: ['爆炸', '行駛', '箱子', '嬉笑'] },
      { id: 'cw-供', char: '供', img: 'cw-library-wifi.png', charMeaning: '給。', word: '提供', meaning: '拿出東西給別人用。', example: '圖書館＿＿免費的網路。', options: ['提供', '放鬆', '欄杆', '茅草'] },
      { id: 'cw-府', char: '府', img: 'cw-tainan.png', charMeaning: '辦公事的地方。', word: '府城', meaning: '臺南古時候的稱呼。', example: '臺南古時候被稱為＿＿。', options: ['府城', '唯獨', '爆炸', '購物'] },
      { id: 'cw-購', char: '購', img: 'cw-supermarket.png', charMeaning: '買。', word: '購物', meaning: '買東西。', example: '媽媽到超市＿＿。', options: ['購物', '提供', '騎車', '行駛'] },
      { id: 'cw-碳', char: '碳', img: 'cw-tree-breathe.png', charMeaning: '一種元素。', word: '二氧化碳', meaning: '人和動物呼出的一種氣體。', example: '樹木可以吸收＿＿＿＿。', options: ['二氧化碳', '乒乓聲', '乒乓作響', '府城'] },
      { id: 'cw-騎', char: '騎', img: 'cw-bike-school.png', charMeaning: '跨坐著前進。', word: '騎車', meaning: '騎腳踏車或機車。', example: '哥哥每天＿＿上學。', options: ['騎車', '箱子', '嬉笑', '放鬆'] },
      { id: 'cw-駛', char: '駛', img: 'cw-train-track.png', charMeaning: '車船前進。', word: '行駛', meaning: '車或船往前開。', example: '火車在鐵軌上＿＿。', options: ['行駛', '欄杆', '茅草', '唯獨'] },
      { id: 'cw-箱', char: '箱', img: 'cw-moving-box.png', charMeaning: '裝東西的盒子。', word: '箱子', meaning: '用來裝東西的大盒子。', example: '搬家時，我們把書裝進＿＿。', options: ['箱子', '爆炸', '提供', '購物'] },
      { id: 'cw-嬉', char: '嬉', img: 'cw-playground.png', charMeaning: '玩耍。', word: '嬉笑', meaning: '一邊玩一邊笑。', example: '操場上傳來孩子們的＿＿聲。', options: ['嬉笑', '府城', '騎車', '行駛'] },
      { id: 'cw-乒', char: '乒', img: 'cw-ping-sound.png', charMeaning: '打球的聲音。', word: '乒乓聲', meaning: '球打在桌上和球拍上的聲音。', example: '球桌上傳來＿＿＿。', options: ['乒乓聲', '二氧化碳', '箱子', '放鬆'] },
      { id: 'cw-乓', char: '乓', img: 'cw-window-bang.png', charMeaning: '碰撞的聲音。', word: '乒乓作響', meaning: '東西碰撞，發出一聲聲響。', example: '風把窗戶吹得＿＿＿＿。', options: ['乒乓作響', '乒乓聲', '欄杆', '嬉笑'] },
      { id: 'cw-鬆', char: '鬆', img: 'cw-after-exam.png', charMeaning: '不緊。', word: '放鬆', meaning: '讓身體和心情不緊張。', example: '考完試，大家終於可以＿＿了。', options: ['放鬆', '茅草', '唯獨', '爆炸'] },
      { id: 'cw-欄', char: '欄', img: 'cw-balcony.png', charMeaning: '圍起來的杆子。', word: '欄杆', meaning: '圍在旁邊、擋住人的杆子。', example: '不要把身體探出陽臺的＿＿。', options: ['欄杆', '提供', '購物', '府城'] }
    ],
    idioms: [
      { id: 'i-茅塞頓開', situationImg: 'id-got-it.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 82, 58, 14], pic: ['📊', 60, 48, 11] }, s: { 2: [['in', 't'], ['in', 'pic'], ['bob', 't']] } },
          bg: 'school', a: { kid: ['🧒', 35, 60, 14], q: ['❓', 35, 38, 11], bulb: ['💡', 35, 36, 12] },
          s: [['這題數學，弟弟想了好久都不懂。', [['in', 'kid'], ['pop', 'q']]],
            ['老師畫了一張圖解釋。', [['shake', 'q'], ['out', 'q']]],
            ['弟弟一下子就明白了。', [['pop', 'bulb'], ['jump', 'kid']]]] },
        idiom: '茅塞頓開', char: '茅', meaning: '心裡本來像被野草堵住，突然通了，比喻一下子明白了。', example: '聽完老師的解說，我茅塞頓開。', situation: '弟弟想了好久都不懂，老師畫圖解釋後，他一下子就明白了。',
        fill: { options: ['聽了爸爸的提示，我＿＿＿＿，馬上解出謎題。', '老師講了三遍，他還是一頭霧水，一點也沒有＿＿＿＿。'], clue: '提示：哪一句是說一下子明白了？', explain: '第一句用得對：聽了提示馬上明白。第二句他還是不懂，正好相反。' } },
      { id: 'i-唯命是從', situationImg: 'id-obey.png',
        anim: { bg: 'room', a: { boss: ['🤴', 30, 58, 15], kid: ['🧒', 65, 62, 12] },
          s: [['國王說什麼，小兵就做什麼。', [['in', 'boss'], ['in', 'kid']]],
            ['國王叫他跑，他就跑。', [['mv', 'kid', 80, 62]]],
            ['國王叫他停，他就停下來鞠躬。', [['bow', 'kid']]]] },
        idiom: '唯命是從', char: '唯', meaning: '別人怎麼命令就怎麼做，自己完全沒有意見。', example: '做事要有自己的想法，不能對別人唯命是從。', situation: '國王說什麼，小兵就做什麼，叫他跑就跑，叫他停就停。',
        fill: { options: ['他對隊長＿＿＿＿，從來不敢說不。', '她遇到不對的事，會勇敢說出自己的想法，不會＿＿＿＿。'], clue: '提示：哪一句是說別人說什麼就做什麼？', explain: '第一句用得對：他完全聽隊長的。第二句她有自己的想法，正好相反。' } },
      { id: 'i-供不應求', situationImg: 'id-sold-out.png',
        anim: { bg: 'park', a: { shop: ['🍦', 50, 50, 14], a: ['🧒', 25, 64, 11], b: ['👧', 75, 64, 11] },
          s: [['夏天好熱，冰淇淋店開門了。', [['pop', 'shop']]],
            ['好多人排隊來買。', [['in', 'a'], ['in', 'b']]],
            ['一下子就賣光了。', [['out', 'shop'], ['shake', 'a'], ['shake', 'b']]]] },
        idiom: '供不應求', char: '供', meaning: '準備的東西不夠，滿足不了想要的人。', example: '這本新書太受歡迎，書店都供不應求。', situation: '夏天冰淇淋店開門，好多人排隊來買，一下子就賣光了。',
        fill: { options: ['口罩一推出就被搶光，＿＿＿＿。', '店裡的東西堆得滿滿的都賣不出去，一點也不＿＿＿＿。'], clue: '提示：哪一句是說東西不夠賣？', explain: '第一句用得對：口罩被搶光。第二句東西賣不出去，正好相反。' } },
      { id: 'i-騎虎難下', situationImg: 'id-stuck-tree.png',
        anim: {
          fix: { a: { kid: ['👦', 20, 62, 12] }, s: { 1: [['mv', 'kid', [50, 34, 1200]]], 2: [['shake', 'kid'], ['mood', 'kid', 'sad']], 3: [['shake', 'kid'], ['mood', 'kid', 'sad']] } },
          bg: 'park', a: { tree: ['🌳', 50, 50, 18], kid: ['🧒', 50, 32, 11], q: ['❗', 62, 25, 10] },
          s: [['弟弟爬上一棵大樹。', [['in', 'tree'], ['in', 'kid']]],
            ['往下一看，好高好可怕。', [['pop', 'q'], ['shake', 'kid']]],
            ['爬上去容易，現在卻下不來了。', [['wig', 'kid']]]] },
        idiom: '騎虎難下', char: '騎', meaning: '騎在老虎背上很難下來，比喻事情做到一半，停不下來又進退兩難。', example: '他答應要表演，現在緊張得要命，卻騎虎難下。', situation: '弟弟爬上大樹，往下一看好高，爬上去容易，現在卻下不來了。',
        fill: { options: ['比賽已經開始了，他雖然後悔報名，也只能＿＿＿＿的跑完。', '他隨時可以放下工作回家休息，根本沒有＿＿＿＿。'], clue: '提示：哪一句是說做到一半，停不下來？', explain: '第一句用得對：比賽開始了只能跑完。第二句隨時能停，正好相反。' } },
      { id: 'i-嬉皮笑臉', situationImg: 'id-silly-face.png',
        anim: { bg: 'school', a: { tch: ['👩‍🏫', 30, 58, 15], kid: ['🧒', 65, 62, 12], face: ['😜', 65, 40, 11] },
          s: [['老師正在說很重要的事。', [['in', 'tch'], ['in', 'kid']]],
            ['弟弟卻一直做鬼臉、嘻嘻哈哈。', [['pop', 'face'], ['wig', 'kid']]],
            ['老師搖搖頭，請他認真一點。', [['shake', 'tch']]]] },
        idiom: '嬉皮笑臉', char: '嬉', meaning: '嘻嘻哈哈，一副不正經、不認真的樣子。', example: '做錯事被提醒時，不可以嬉皮笑臉。', situation: '老師說很重要的事，弟弟卻一直做鬼臉、嘻嘻哈哈。',
        fill: { options: ['他打破花瓶還＿＿＿＿，媽媽氣壞了。', '她認真的向大家道歉，一點也沒有＿＿＿＿。'], clue: '提示：哪一句是說不正經、不認真？', explain: '第一句用得對：做錯事還嘻嘻哈哈。第二句她很認真，正好相反。' } },
      { id: 'i-翻箱倒櫃', situationImg: 'id-search-room.png',
        anim: {
          fix: { a: { kid: ['👧', 35, 60, 14] } },
          bg: 'home', a: { kid: ['🧒', 35, 60, 14], box: ['📦', 65, 62, 12], book: ['📚', 75, 45, 10] },
          s: [['妹妹找不到她的畫筆。', [['in', 'kid']]],
            ['她把箱子、櫃子全部打開。', [['shake', 'box'], ['pop', 'book']]],
            ['東西丟得滿地都是。', [['mv', 'book', 50, 70], ['spin', 'box']]]] },
        idiom: '翻箱倒櫃', char: '箱', meaning: '把箱子、櫃子都翻過來，形容到處仔細搜尋。', example: '為了找護照，媽媽翻箱倒櫃找了一整晚。', situation: '妹妹找不到畫筆，把箱子、櫃子全部打開，東西丟得滿地都是。',
        fill: { options: ['哥哥＿＿＿＿，終於找到小時候的照片。', '鑰匙就在桌上，他一伸手就拿到，不用＿＿＿＿。'], clue: '提示：哪一句是說到處仔細搜尋？', explain: '第一句用得對：哥哥到處翻找。第二句一伸手就拿到，正好相反。' } }
    ],
    fix: [
      { id: 'fx-茅', char: '茅', wrong: '矛', sentence: '山上有一間茅草屋。', options: ['茅', '矛', '茂'], clue: '這裡是說一種野草，想一想，哪一個字的上面是草字頭？', explain: '要改成「茅」。長長的野草是「茅草」；「矛」是長矛的矛。' },
      { id: 'fx-唯', char: '唯', wrong: '維', sentence: '這是我唯一的願望。', options: ['唯', '維', '誰'], clue: '這裡是說只有一個，想一想，哪一個字的左邊是口字旁？', explain: '要改成「唯」。只有一個是「唯一」；「維」是維持的維。' },
      { id: 'fx-爆', char: '爆', wrong: '暴', sentence: '電影院的人潮爆滿。', options: ['爆', '暴', '瀑'], clue: '這裡是說滿到快撐破，想一想，哪一個字的左邊是火字旁？', explain: '要改成「爆」。滿到撐破是「爆滿」；「暴」是暴雨的暴。' },
      { id: 'fx-供', char: '供', wrong: '共', sentence: '颱風過後，水電恢復供應。', options: ['供', '共', '洪'], clue: '這裡是說送給大家使用，想一想，哪一個字的左邊是人字旁？', explain: '要改成「供」。送給大家使用是「供應」；「共」是共同的共。' },
      { id: 'fx-府', char: '府', wrong: '付', sentence: '總統府是一棟紅磚建築。', options: ['府', '付', '附'], clue: '這裡是說辦公的大房子，想一想，哪一個字的外面是广字頭？', explain: '要改成「府」。總統辦公的地方是「總統府」；「付」是付錢的付。' },
      { id: 'fx-購', char: '購', wrong: '構', sentence: '我們在網路上購買車票。', options: ['購', '構', '溝'], clue: '這裡是說花錢買，想一想，哪一個字的左邊是貝字旁？', explain: '要改成「購」。花錢買是「購買」；「構」是結構的構。' },
      { id: 'fx-碳', char: '碳', wrong: '炭', sentence: '騎腳踏車可以少排放碳。', options: ['碳', '炭', '灘'], clue: '這裡是說會讓地球變熱的元素，想一想，哪一個字的左邊是石字旁？', explain: '要改成「碳」。排放出的元素是「碳」；「炭」是木炭的炭。' },
      { id: 'fx-騎', char: '騎', wrong: '奇', sentence: '我第一次騎馬，好緊張。', options: ['騎', '奇', '椅'], clue: '這裡是說跨坐在馬上，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「騎」。跨坐在馬上是「騎馬」；「奇」是奇怪的奇。' },
      { id: 'fx-駛', char: '駛', wrong: '使', sentence: '船慢慢駛進港口。', options: ['駛', '使', '史'], clue: '這裡是說船往前開，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「駛」。船往前開是「駛」；「使」是使用的使。' },
      { id: 'fx-箱', char: '箱', wrong: '廂', sentence: '請把垃圾丟進回收箱。', options: ['箱', '廂', '相'], clue: '這裡是說裝東西的盒子，想一想，哪一個字的上面是竹字頭？', explain: '要改成「箱」。裝回收物的盒子是「回收箱」；「廂」是車廂的廂。' },
      { id: 'fx-嬉', char: '嬉', wrong: '嘻', sentence: '海邊有很多人在嬉水。', options: ['嬉', '嘻', '喜'], clue: '這裡是說玩水，想一想，哪一個字的左邊是女字旁？', explain: '要改成「嬉」。玩水是「嬉水」；「嘻」是笑嘻嘻的嘻。' },
      { id: 'fx-乒', char: '乒', wrong: '兵', sentence: '哥哥是學校乒乓球隊的隊長。', options: ['乒', '兵', '丘'], clue: '這裡是說一種球類運動，想一想，哪一個字比「兵」少右下一筆？', explain: '要改成「乒」。桌上打的小球是「乒乓球」；「兵」是士兵的兵。' },
      { id: 'fx-乓', char: '乓', wrong: '兵', sentence: '鍋子掉在地上乒乓響。', options: ['乓', '兵', '岳'], clue: '這裡是說碰撞的聲音，想一想，哪一個字比「兵」少左下一筆？', explain: '要改成「乓」。碰撞的聲音是「乒乓」；「兵」是士兵的兵。' },
      { id: 'fx-鬆', char: '鬆', wrong: '松', sentence: '鞋帶鬆了，要綁緊。', options: ['鬆', '松', '髮'], clue: '這裡是說不緊，想一想，哪一個字的上面是「髟」？', explain: '要改成「鬆」。不緊是「鬆」；「松」是松樹的松。' },
      { id: 'fx-欄', char: '欄', wrong: '攔', sentence: '報紙的這一欄是天氣預報。', options: ['欄', '攔', '蘭'], clue: '這裡是說版面的一個區塊，想一想，哪一個字的左邊是木字旁？', explain: '要改成「欄」。版面的區塊是「欄」；「攔」是攔住的攔。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿炸」是東西突然猛烈的炸開。', sentence: '工廠發生＿炸，冒出濃煙。', frame: '＿炸', options: ['爆', '暴'], answer: '爆', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「爆」；「暴」是暴雨的暴，左邊沒有火字旁。' },
      { id: 's2', meaning: '「＿風雨」是又大又猛的風和雨。', sentence: '一場＿風雨把樹吹倒了。', frame: '＿風雨', options: ['暴', '爆'], answer: '暴', clue: '提示：這個字的左邊沒有火字旁。', explain: '答案是「暴」；「爆」是爆炸的爆，左邊是火字旁。' },
      { id: 's3', meaning: '「提＿」是拿出東西給別人用。', sentence: '餐廳提＿免費的茶水。', frame: '提＿', options: ['供', '共'], answer: '供', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「供」；「共」是一起的意思，左邊沒有人字旁。' },
      { id: 's4', meaning: '「＿同」是大家一起。', sentence: '我們＿同完成這幅畫。', frame: '＿同', options: ['共', '供'], answer: '共', clue: '提示：這個字的左邊沒有人字旁。', explain: '答案是「共」；「供」是提供的供，左邊是人字旁。' },
      { id: 's5', meaning: '「＿車」是跨坐著讓車子前進。', sentence: '週末我們去河堤＿車。', frame: '＿車', options: ['騎', '奇'], answer: '騎', clue: '提示：這個字的左邊是馬字旁。', explain: '答案是「騎」；「奇」是奇怪的奇，左邊沒有馬字旁。' },
      { id: 's6', meaning: '「＿怪」是很特別、不常見。', sentence: '這隻魚長得好＿怪。', frame: '＿怪', options: ['奇', '騎'], answer: '奇', clue: '提示：這個字的左邊沒有馬字旁。', explain: '答案是「奇」；「騎」是騎車的騎，左邊是馬字旁。' },
      { id: 's7', meaning: '「放＿」是讓身體和心情不緊張。', sentence: '深呼吸可以讓自己放＿。', frame: '放＿', options: ['鬆', '松'], answer: '鬆', clue: '提示：這個字的上面是「髟」。', explain: '答案是「鬆」；「松」是松樹的松，上面沒有髟。' },
      { id: 's8', meaning: '「＿樹」是葉子像針、四季常綠的樹。', sentence: '山上長滿了＿樹。', frame: '＿樹', options: ['松', '鬆'], answer: '松', clue: '提示：這個字的上面沒有「髟」。', explain: '答案是「松」；「鬆」是放鬆的鬆，上面是髟。' },
      { id: 's9', meaning: '「＿杆」是圍在旁邊擋住人的杆子。', sentence: '小心扶著橋上的＿杆。', frame: '＿杆', options: ['欄', '攔'], answer: '欄', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「欄」；「攔」是攔住的攔，左邊是提手旁。' },
      { id: 's10', meaning: '「＿住」是擋住不讓過去。', sentence: '守門員把球＿住了。', frame: '＿住', options: ['攔', '欄'], answer: '攔', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「攔」；「欄」是欄杆的欄，左邊是木字旁。' },
      { id: 's11', meaning: '「＿物」是買東西。', sentence: '週末百貨公司有很多人在＿物。', frame: '＿物', options: ['購', '構'], answer: '購', clue: '提示：這個字的左邊是貝字旁。', explain: '答案是「購」；「構」是結構的構，左邊是木字旁。' },
      { id: 's12', meaning: '「結＿」是東西組合起來的樣子。', sentence: '這座橋的結＿很堅固。', frame: '結＿', options: ['構', '購'], answer: '構', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「構」；「購」是購物的購，左邊是貝字旁。' }
    ],
    listen: [
      { id: 'l1', text: '擁有別人比不上的好環境。', answer: 0, options: [{ text: '得天獨厚', img: 'blessed-land.png' }, { text: '名列前茅', img: 'top-rank.png' }, { text: '雨後春筍', img: 'spring-shoots.png' }, { text: '輕鬆自在', img: 'carefree.png' }] },
      { id: 'l2', text: '從地底挖出的油、煤、天然氣等燃料。', answer: 0, options: [{ text: '石化能源', img: 'fossil-fuel.png' }, { text: '替代能源', img: 'green-power.png' }, { text: '減碳', img: 'low-carbon.png' }, { text: '供應', img: 'supply.png' }] },
      { id: 'l3', text: '出錢把東西買下來。', answer: 0, options: [{ text: '收購', img: 'buy-up.png' }, { text: '供應', img: 'supply.png' }, { text: '爆發', img: 'outbreak.png' }, { text: '政府', img: 'government.png' }] },
      { id: 'l4', text: '比喻新的事物大量出現。', answer: 0, options: [{ text: '雨後春筍', img: 'spring-shoots.png' }, { text: '禮讓三分', img: 'give-way.png' }, { text: '唯一', img: 'only-one.png' }, { text: '嬉戲', img: 'play.png' }] },
      { id: 'l5', text: '少排出讓地球變熱的氣體。', answer: 0, options: [{ text: '減碳', img: 'low-carbon.png' }, { text: '爆發', img: 'outbreak.png' }, { text: '冰箱', img: 'fridge.png' }, { text: '護欄', img: 'guardrail.png' }] },
      { id: 'l6', text: '對別人客氣，處處退一步。', answer: 0, options: [{ text: '禮讓三分', img: 'give-way.png' }, { text: '輕鬆自在', img: 'carefree.png' }, { text: '得天獨厚', img: 'blessed-land.png' }, { text: '名列前茅', img: 'top-rank.png' }] },
      { id: 'l7', text: '遊玩、玩耍。', answer: 0, options: [{ text: '嬉戲', img: 'play.png' }, { text: '乒乓球', img: 'ping-pong.png' }, { text: '騎士', img: 'rider.png' }, { text: '駕駛', img: 'driver.png' }] },
      { id: 'l8', text: '擋住危險、守住安全的圍杆。', answer: 0, options: [{ text: '護欄', img: 'guardrail.png' }, { text: '冰箱', img: 'fridge.png' }, { text: '學生宿舍', img: 'dorm.png' }, { text: '政府', img: 'government.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼樣', noun: '結尾' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：愈來愈Ａ（課文的「愈來愈多住家裝上太陽能板」） */
      intro: { example: '愈來愈多了', img: 'ph-more-panels.png',
        parts: [{ text: '愈來愈' }, { text: '多', role: '怎麼樣' }, { text: '了', role: '結尾' }],
        explain: '用「愈來愈」說出事情慢慢一直變化，程度越來越高。' },
      pick: [
        { id: 'ph1', img: 'ph-more-panels.png', before: '太陽能板愈來愈', join: '', noun: '了', ask: '太陽能板怎麼樣了', look: '再看看圖片，屋頂上的太陽能板一年比一年多。', options: ['多', '少', '矮', '冷'], clue: '提示：太陽能板一直增加。', explain: '答案是「多」，是「太陽能板愈來愈多了」。' },
        { id: 'ph2', img: 'ph-taller.png', before: '弟弟愈來愈', join: '', noun: '了', ask: '弟弟怎麼樣了', look: '再看看圖片，門邊的身高線一條比一條高。', options: ['高', '矮', '少', '暗'], clue: '提示：弟弟長大了。', explain: '答案是「高」，是「弟弟愈來愈高了」。' },
        { id: 'ph3', img: 'ph-dark-sky.png', before: '天色愈來愈', join: '', noun: '了', ask: '天色怎麼樣了', look: '再看看圖片，太陽下山，路燈亮起來。', options: ['暗', '亮', '高', '多'], clue: '提示：太陽下山了。', explain: '答案是「暗」，是「天色愈來愈暗了」。' },
        { id: 'ph4', img: 'ph-hot-summer.png', before: '天氣愈來愈', join: '', noun: '了', ask: '天氣怎麼樣了', look: '再看看圖片，大家拿著扇子，滿頭大汗。', options: ['熱', '冷', '暗', '矮'], clue: '提示：大家都在流汗。', explain: '答案是「熱」，是「天氣愈來愈熱了」。' },
        { id: 'ph5', img: 'ph-big-balloon.png', before: '氣球愈來愈', join: '', noun: '了', ask: '氣球怎麼樣了', look: '再看看圖片，哥哥一直吹氣，氣球鼓起來。', options: ['大', '小', '暗', '冷'], clue: '提示：一直吹氣，氣球會變怎樣？', explain: '答案是「大」，是「氣球愈來愈大了」。' },
        { id: 'ph6', img: 'ph-few-leaves.png', before: '樹葉愈來愈', join: '', noun: '了', ask: '樹葉怎麼樣了', look: '再看看圖片，秋風一吹，樹上的葉子掉滿地。', options: ['少', '多', '熱', '高'], clue: '提示：葉子一直掉下來。', explain: '答案是「少」，是「樹葉愈來愈少了」。' }
      ],
      say: [],
      /* 第二個短語：Ａ化（課文的「環保意識生活化」） */
      phrase2: {
        intro: { example: '綠化', img: 'pq-green-city.png',
          parts: [{ text: '綠', role: '變成什麼' }, { text: '化', role: '改變' }],
          explain: '在字詞後面加上「化」，表示讓事情變成那個樣子。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-green-city.png', before: '城市', join: '', noun: '化', ask: '城市怎麼樣化', look: '再看看圖片，大家在路邊種樹、種花。', options: ['綠', '美', '電腦', '生活'], clue: '提示：種了樹，城市變得綠綠的。', explain: '答案是「綠」，完整的短語是「城市綠化」。' },
          { id: 'p2-pq2', img: 'pq-paint-wall.png', before: '校園', join: '', noun: '化', ask: '校園怎麼樣化', look: '再看看圖片，同學在牆上畫漂亮的圖案。', options: ['美', '綠', '電腦', '現代'], clue: '提示：牆壁變漂亮了。', explain: '答案是「美」，完整的短語是「校園美化」。' },
          { id: 'p2-pq3', img: 'pq-library-pc.png', before: '借書', join: '', noun: '化', ask: '借書怎麼樣化', look: '再看看圖片，借書都用電腦掃描。', options: ['電腦', '綠', '美', '生活'], clue: '提示：用什麼機器來借書？', explain: '答案是「電腦」，完整的短語是「借書電腦化」。' },
          { id: 'p2-pq4', img: 'pq-new-city.png', before: '城市', join: '', noun: '化', ask: '城市怎麼樣化', look: '再看看圖片，老街旁蓋起新大樓，還有捷運。', options: ['現代', '美', '綠', '電腦'], clue: '提示：變得很新、很先進。', explain: '答案是「現代」，完整的短語是「城市現代化」。' },
          { id: 'p2-pq5', img: 'pq-daily-eco.png', before: '環保', join: '', noun: '化', ask: '環保怎麼樣化', look: '再看看圖片，一家人每天自備購物袋、關燈。', options: ['生活', '電腦', '美', '現代'], clue: '提示：環保變成每天都會做的事。', explain: '答案是「生活」，完整的短語是「環保生活化」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-green-city.png', parts: ['綠', '化'] },
          { id: 'pq2', img: 'pq-paint-wall.png', parts: ['美', '化'] },
          { id: 'pq3', img: 'pq-library-pc.png', parts: ['電腦', '化'] },
          { id: 'pq4', img: 'pq-new-city.png', parts: ['現代', '化'] },
          { id: 'pq5', img: 'pq-daily-eco.png', parts: ['生活', '化'] }
        ]
      },
      words: [
        { word: '得天獨厚', meaning: '擁有別人比不上的好環境。', img: 'blessed-land.png' },
        { word: '禮讓三分', meaning: '對別人客氣，處處退一步。', img: 'give-way.png' }
      ],
      choose: [
        { id: 'pw1', word: '得天獨厚', options: ['這座島四周都是美麗的珊瑚礁，得天獨厚。', '我得天獨厚的把鉛筆弄斷了。'], clue: '提示：想一想，「得天獨厚」是不是擁有特別好的條件？', explain: '第一句用得對：小島有很好的自然環境。第二句說不通。' },
        { id: 'pw2', word: '禮讓三分', options: ['開車遇到行人，要禮讓三分。', '他禮讓三分的搶走別人的玩具。'], clue: '提示：想一想，「禮讓三分」是不是對人客氣、讓一讓？', explain: '第一句用得對：開車要讓行人。搶玩具就不是禮讓。' }
      ],
      make: [
        { id: 'pm1', word: '得天獨厚', clue: '提示：想想看，哪個地方有特別好的環境？', model: '臺灣四面環海，得天獨厚，有很多新鮮的海產。' },
        { id: 'pm2', word: '禮讓三分', clue: '提示：想想看，什麼時候要對別人禮讓三分？', model: '排隊上車時，我們要對老人家禮讓三分。' }
      ]
    },
    pattern: [
      { key: 'suiran', id: 'sr', title: '雖然……，但是……', img: 'suiran.png',
        meaning: '「雖然」先說一個事實，「但是」說出和前面想的不一樣的結果。',
        examples: ['佛萊堡雖然日照不多，但是太陽能用得最好。'],
        match: [
          { id: 'pt-sr-m1', img: 'pt-tired-run.png', front: '雖然跑得很累，', options: ['但是他還是跑到終點。', '但是他很累。', '但是今天是星期一。'], clue: '提示：很累了，他卻怎麼做？', explain: '答案是「但是他還是跑到終點」：雖然累，卻沒有放棄。' },
          { id: 'pt-sr-m2', img: 'pt-solar-house.png', front: '太陽能房子雖然比較貴，', options: ['但是可以省下很多電費。', '但是房子真的非常貴。', '但是房子會飛到天上。'], clue: '提示：房子貴，卻有什麼好處？', explain: '答案是「但是可以省下很多電費」：說出想不到的好處。' },
          { id: 'pt-sr-m3', img: 'pt-small-ant.png', front: '螞蟻雖然很小，', options: ['但是力氣很大。', '但是很小。', '但是是黑色的。'], clue: '提示：螞蟻很小，卻有什麼想不到的地方？', explain: '答案是「但是力氣很大」：小小的螞蟻，力氣卻很大。' }
        ],
        conj: [
          { id: 'pt-sr-c1', full: '雖然題目很難，但是他還是答對了。', img: 'pt-hard-question.png', sentence: '＿＿題目很難，＿＿他還是答對了。', options: ['雖然……但是……', '除了……還……', '時而……時而……'], clue: '提示：前面說一個事實，後面說想不到的結果。數數看有幾個空格。', explain: '答案是「雖然……但是……」：題目難，卻答對了。' },
          { id: 'pt-sr-c2', full: '雖然騎車比較慢，但是可以減少汙染。', img: 'pt-bike-green.png', sentence: '＿＿騎車比較慢，＿＿可以減少汙染。', options: ['雖然……但是……', '除了……還……', '時而……時而……'], clue: '提示：前面說一個缺點，後面說好處。數數看有幾個空格。', explain: '答案是「雖然……但是……」：騎車慢，卻能減少汙染。' },
          { id: 'pt-sr-c3', full: '雖然下著小雨，但是大家還是去郊遊。', img: 'pt-rain-picnic.png', sentence: '＿＿下著小雨，＿＿大家還是去郊遊。', options: ['雖然……但是……', '除了……還……', '時而……時而……'], clue: '提示：下雨了，大家卻還是出門。數數看有幾個空格。', explain: '答案是「雖然……但是……」：下雨了，大家卻還是去郊遊。' }
        ],
        half: [
          { id: 'pt-sr-h1', front: '雖然我很想看電視，', clue: '提示：你卻決定先做什麼？記得要說「但是」。', model: '但是我先把功課寫完。' },
          { id: 'pt-sr-h2', front: '這座城市雖然很古老，', clue: '提示：卻有什麼新的地方？記得要說「但是」。', model: '但是到處都很乾淨、很現代。' }
        ],
        whole: [
          { id: 'pt-sr-w1', clue: '提示：先用「雖然」說一個事實，再用「但是」說出不一樣的結果。', model: '雖然弟弟年紀最小，但是他最會幫忙做家事。' }
        ] },
      { key: 'chule', id: 'cl', title: '除了……還……', img: 'chule.png',
        meaning: '做一件事，可以有兩個好處；先用「除了」說第一個，再用「還」說第二個。',
        examples: ['裝太陽能板除了可以省電，還可以把多的電賣掉。'],
        match: [
          { id: 'pt-cl-m1', img: 'pt-read-happy.png', front: '看書除了可以學到新知識，', options: ['還可以讓心情變好。', '還會讓書變成小鳥。', '還可以吃下一整本書。'], clue: '提示：看書還有什麼好處？', explain: '答案是「還可以讓心情變好」：說出第二個好處。' },
          { id: 'pt-cl-m2', img: 'pt-plant-tree.png', front: '多種樹除了可以遮陽，', options: ['還可以讓空氣變乾淨。', '還可以變成一臺汽車。', '還可以開口大聲唱歌。'], clue: '提示：種樹還有什麼好處？', explain: '答案是「還可以讓空氣變乾淨」：說出第二個好處。' },
          { id: 'pt-cl-m3', img: 'pt-walk-school.png', front: '走路上學除了可以運動，', options: ['還可以減少汽車排放的廢氣。', '還可以像小鳥一樣飛上天空。', '還會一下子就長成高大的大人。'], clue: '提示：走路上學還有什麼好處？', explain: '答案是「還可以減少汽車排放的廢氣」：說出第二個好處。' }
        ],
        conj: [
          { id: 'pt-cl-c1', full: '共用洗衣機除了可以省錢，還可以節省能源。', img: 'pt-share-washer.png', sentence: '共用洗衣機＿＿可以省錢，＿可以節省能源。', options: ['除了……還……', '雖然……但是……', '時而……時而……'], clue: '提示：說出兩個好處。數數看有幾個空格。', explain: '答案是「除了……還……」：省錢又省能源。' },
          { id: 'pt-cl-c2', full: '打乒乓球除了可以運動，還可以交朋友。', img: 'pt-pingpong-friends.png', sentence: '打乒乓球＿＿可以運動，＿可以交朋友。', options: ['除了……還……', '雖然……但是……', '時而……時而……'], clue: '提示：說出兩個好處。數數看有幾個空格。', explain: '答案是「除了……還……」：運動又交朋友。' },
          { id: 'pt-cl-c3', full: '這座公園除了有大草地，還有一座兒童遊戲場。', img: 'pt-park-play.png', sentence: '這座公園＿＿有大草地，＿有一座兒童遊戲場。', options: ['除了……還……', '雖然……但是……', '時而……時而……'], clue: '提示：說出公園的兩樣東西。數數看有幾個空格。', explain: '答案是「除了……還……」：草地和遊戲場都有。' }
        ],
        half: [
          { id: 'pt-cl-h1', front: '騎自行車除了可以運動，', clue: '提示：騎自行車還有什麼好處？記得要說「還」。', model: '還可以減少碳排放。' },
          { id: 'pt-cl-h2', front: '做家事除了可以幫忙爸媽，', clue: '提示：做家事還有什麼好處？記得要說「還」。', model: '還可以學會照顧自己。' }
        ],
        whole: [
          { id: 'pt-cl-w1', clue: '提示：先用「除了」說第一個好處，再用「還」說第二個好處。', model: '多喝水除了對身體好，還可以讓皮膚變漂亮。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說太陽能社區「如雨後春筍般」一個個冒出來，讓人想像到數量多得很快。',
          show: { sentence: '屋頂上的太陽能板像一面面藍色的鏡子。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '自行車隊好像一條長長的彩帶。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把車隊比成別的東西？', explain: '是譬喻：把車隊比成彩帶。' },
            { id: 'rh-si-y2', sentence: '路上有很多自行車。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把自行車比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['風車像巨人在揮手。', '山上有風車。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「風車像巨人在揮手」是譬喻。' },
            { id: 'rh-si-p2', options: ['孩子們的笑聲好像一串清脆的風鈴。', '孩子們在笑。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「笑聲好像一串清脆的風鈴」是譬喻。' },
            { id: 'rh-si-p3', options: ['太陽如同一座大發電廠。', '太陽很熱。', '今天出太陽。'], clue: '提示：哪一句有「如同」？', explain: '「太陽如同一座大發電廠」是譬喻。' },
            { id: 'rh-si-p4', options: ['綠色的社區彷彿一座大花園。', '社區有很多樹。', '我住在社區裡。'], clue: '提示：哪一句有「彷彿」？', explain: '「社區彷彿一座大花園」是譬喻。' },
            { id: 'rh-si-p5', options: ['馬路像一座天然的足球場。', '馬路很寬。', '馬路上沒有車。', '我們在馬路邊。'], clue: '提示：哪一句有「像」？它把馬路比成什麼？', explain: '「馬路像一座天然的足球場」是譬喻。' },
            { id: 'rh-si-p6', options: ['電動車好像一隻安靜的貓。', '電動車很安靜。', '爸爸買了電動車。', '電動車要充電。'], clue: '提示：哪一句有「好像」？', explain: '「電動車好像一隻安靜的貓」是譬喻。' }
          ] },
        { key: 'quote', name: '引用', meaning: '在文章裡借用別人說過的話、名言或俗語，讓內容更有力量。', example: '課文借用環保局局長說的話：「在太陽能應用上，我們卻是巨人。」讓人相信佛萊堡真的很厲害。',
          show: { sentence: '俗話說：「積少成多。」', mark: ['「積少成多。」'] },
          yesno: [
            { id: 'rh-qt-y1', sentence: '爸爸說：「省一度電，就是幫地球一個忙。」', answer: true, mark: ['「省一度電，就是幫地球一個忙。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '是引用：借用了爸爸說的話。' },
            { id: 'rh-qt-y2', sentence: '我每天都關燈。', answer: false, clue: '提示：這句話有沒有借用別人說過的話？', explain: '不是引用：這句話只說自己做的事。' }
          ],
          pick: [
            { id: 'rh-qt-p1', options: ['古人說：「一寸光陰一寸金。」', '時間很寶貴。'], mark: ['「一寸光陰一寸金。」'], clue: '提示：哪一句借用了古人說的話？', explain: '「一寸光陰一寸金」是借用古人的話。' },
            { id: 'rh-qt-p2', options: ['老師常說：「失敗為成功之母。」', '我考試失敗了。'], mark: ['「失敗為成功之母。」'], clue: '提示：哪一句借用了老師常說的話？', explain: '借用老師說的名言，是引用。' },
            { id: 'rh-qt-p3', options: ['俗話說：「早起的鳥兒有蟲吃。」', '我今天很早起床。', '鳥在吃蟲。'], mark: ['「早起的鳥兒有蟲吃。」'], clue: '提示：哪一句借用了俗話？', explain: '「早起的鳥兒有蟲吃」是借用俗話。' },
            { id: 'rh-qt-p4', options: ['孔子說：「學而時習之，不亦說乎？」', '我喜歡讀書。', '孔子是老師。'], mark: ['「學而時習之，不亦說乎？」'], clue: '提示：哪一句借用了孔子說的話？', explain: '借用孔子說的話，是引用。' },
            { id: 'rh-qt-p5', options: ['有句話說：「團結力量大。」', '我們一起打掃。', '大家都很努力。', '教室變乾淨了。'], mark: ['「團結力量大。」'], clue: '提示：哪一句借用了大家常說的話？', explain: '「團結力量大」是借用常說的話。' },
            { id: 'rh-qt-p6', options: ['俗語說：「前人種樹，後人乘涼。」', '公園裡有大樹。', '樹下很涼。', '爺爺種了一棵樹。'], mark: ['「前人種樹，後人乘涼。」'], clue: '提示：哪一句借用了俗語？', explain: '「前人種樹，後人乘涼」是借用俗語。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '雲朵像一團團棉花糖。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把雲朵比成棉花糖。' },
        { id: 'rh2', sentence: '城市的夜晚彷彿一片星海。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「彷彿」？', explain: '答案是「譬喻」：把城市夜晚比成星海。' },
        { id: 'rh3', sentence: '俗話說：「滴水穿石。」只要有恆心就能成功。', answer: '引用', mark: ['「滴水穿石。」'], clue: '提示：這句話有沒有借用俗話？', explain: '答案是「引用」：借用了俗話。' },
        { id: 'rh4', sentence: '媽媽常說：「吃得苦中苦，方為人上人。」', answer: '引用', mark: ['「吃得苦中苦，方為人上人。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '答案是「引用」：借用了媽媽常說的名言。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X03 = d; }
})(this);

/* 二下（翰林）第 5 課〈笑容回來了〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['明光、同學和愛心媽媽', '小王子', '農夫', '紫斑蝶'], paras: [1, 2], why: '課文裡有明光、班上的同學，還有做回收的愛心媽媽。' },
      { id: 'wh-shi', key: '事', options: ['明光改變說話的方式，笑容回來了', '明光去旅行', '明光參加比賽', '明光搬家了'], paras: [1, 2, 3, 4], why: '明光從大叫改成好好說話，大家又開心了。' },
      { id: 'wh-time', key: '時', options: ['在學校上課的日子', '過年的時候', '暑假', '半夜'], paras: [1], why: '明光在班上做回收，是在學校的日子。' },
      { id: 'wh-di', key: '地', options: ['學校的班上', '海邊', '森林裡', '火車上'], paras: [1, 3], why: '回收的工作是在教室裡做的。' },
      { id: 'wh-wu', key: '物', options: ['回收的瓶罐和紙張', '風箏', '蛋糕', '腳踏車'], paras: [1, 3], why: '資源回收要整理瓶罐、紙張這些東西。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['明光一開始怎麼跟同學說話？', '如果有人一直對你大叫，你會想靠近他嗎？'], why: '明光常常指著同學大叫，同學覺得害怕，所以不敢跟他說話。' },
      qj: { think: ['明光改變了什麼？', '改變以後，大家的心情怎麼樣？'], why: '明光改成有禮貌的說話，還一起動手，大家都開心了，所以好好說話很重要。' }
    },
    talkChoices: {
      k1: { good: ['我會說：「請把紙屑丟進回收桶，謝謝你。」', '我會微笑的說：「我們一起把垃圾分類好嗎？」'], bad: ['我會大聲說：「喂！垃圾撿起來，很髒耶！」', '我會假裝沒看到，自己趕快去找朋友玩。'], why: '題目要有禮貌的提醒同學。大喊「喂」很沒有禮貌；「假裝沒看到」就沒有提醒。' },
      k2: { good: ['我負責澆花，每天早上都把花澆得溼溼的。', '我負責擦黑板，每節下課都把黑板擦乾淨。'], bad: ['我們班的黑板很大，每天都寫滿很多的字。', '我想當班長，因為班長可以站在台上講話。'], why: '題目要說做什麼工作、怎麼做好。「黑板很大」沒有說自己的工作；「想當班長」沒有說現在負責什麼。' }
    },
    hanzi: [
      { id: 'h-丟', combo: { type: '會意字', pict: '上面的一撇像一樣東西，下面是「去」。東西離開了、不見了，就是這個字。' }, char: '丟', zhuyin: 'ㄉㄧㄡ', radical: '一', strokes: 6, words: ['亂丟', '丟掉'], say: '丟，丟掉的丟', cloze: '＿掉', img: 'litter.png', options: ['丟', '去', '丘', '弄'], clue: '這個字的上面是一撇，下面是「去」。', explain: '答案是「丟」；「去」的上面沒有一撇，「丘」是山丘的丘，「弄」的下面是「廾」。', parts: ['丿', '去'], story: '一樣東西「去」了，不見了，就是「丟」。', sentence: '不要把紙屑丟在地上。' },
      { id: 'h-負', combo: { type: '會意字', pict: '上面像一個人，下面的「貝」是古時候的錢。人背著錢，要擔起責任，就是這個字。' }, char: '負', zhuyin: 'ㄈㄨˋ', radical: '貝', strokes: 9, words: ['負責', '欺負'], say: '負，欺負的負', cloze: '欺＿', img: 'in-charge.png', options: ['負', '員', '貞', '責'], clue: '這個字的上面像一個人，下面是「貝」。', explain: '答案是「負」；「員」的上面是「口」，「貞」的上面是「卜」，「責」的上面不一樣。', parts: ['⺈', '貝'], story: '人背著錢，擔起該做的事，就是「負」。', sentence: '大哥哥不會欺負小朋友。' },
      { id: 'h-責', combo: { layout: 'tb', parts: [['龶', 's', ''], ['貝', 'm', '錢']] }, char: '責', zhuyin: 'ㄗㄜˊ', radical: '貝', strokes: 11, words: ['負責', '責任'], say: '責，責任的責', cloze: '＿任', img: 'in-charge.png', options: ['責', '債', '積', '績'], clue: '這個字的上面像「主」少一點，下面是「貝」。', explain: '答案是「責」；「債」的左邊有人字旁，「積」的左邊是禾字旁，「績」的左邊是糸字旁。', parts: ['龶', '貝'], story: '古時候做錯事要拿錢賠，下面是貝。該做好的事，就是「責」任。', sentence: '照顧小狗是我的責任。', build: { layout: 'tb', show: ['龶', '？'], answer: '貝', options: ['貝', '見', '目', '頁'], clue: '想一想：以前犯錯要拿錢賠，下面放古時候的錢。' } },
      { id: 'h-收', combo: { layout: 'lr', parts: [['丩', 's', ''], ['攵', 'm', '手拿東西']] }, char: '收', zhuyin: 'ㄕㄡ', radical: '攴', strokes: 6, words: ['回收', '收到'], say: '收，收到的收', cloze: '＿到', img: 'recycle.png', options: ['收', '牧', '叫', '改'], clue: '這個字的左邊是「丩」，右邊是反文旁。', explain: '答案是「收」；「牧」的左邊是牛字旁，「叫」的左邊是口字旁，「改」的左邊是「己」。', parts: ['丩', '攵'], story: '右邊像手拿著東西，把東西拿回來，就是「收」。', sentence: '下雨了，快把衣服收進來。', build: { layout: 'lr', show: ['丩', '？'], answer: '攵', options: ['攵', '欠', '又', '力'], clue: '想一想：右邊放「手拿著棍子」的部件。' } },
      { id: 'h-漸', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['斬', 's', '']] }, char: '漸', zhuyin: 'ㄐㄧㄢˋ', radical: '水', strokes: 14, words: ['漸漸', '逐漸'], say: '漸，逐漸的漸', cloze: '逐＿', img: 'gradually.png', options: ['漸', '慚', '暫', '斬'], clue: '這個字的左邊是三點水，右邊是「斬」。', explain: '答案是「漸」；「慚」的左邊是豎心旁，「暫」的下面是「日」，「斬」的左邊沒有三點水。', parts: ['氵', '斬'], story: '水一點一點的流進來，慢慢變多，就是「漸」。', sentence: '春天到了，天氣漸漸暖和。', build: { layout: 'lr', show: ['？', '斬'], answer: '氵', options: ['氵', '車', '木', '亻'], clue: '想一想：像水一點一點流，左邊放這個部首。' } },
      { id: 'h-臉', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['僉', 's', '']] }, char: '臉', zhuyin: 'ㄌㄧㄢˇ', radical: '肉', strokes: 17, words: ['臉', '笑臉'], say: '臉，笑臉的臉', cloze: '笑＿', img: 'face.png', options: ['臉', '險', '撿', '檢'], clue: '這個字的左邊是肉字旁，右邊是「僉」。', explain: '答案是「臉」；「險」的左邊是耳朵旁，「撿」的左邊是手的樣子，「檢」的左邊是木字旁。', parts: ['月', '僉'], story: '左邊的肉字旁表示身體，頭的前面有眼睛鼻子的地方，就是「臉」。', sentence: '妹妹畫了一個大大的笑臉。', build: { layout: 'lr', show: ['？', '僉'], answer: '月', options: ['月', '目', '日', '木'], clue: '想一想：這是身體的一部分，左邊放肉字旁。' } },
      { id: 'h-容', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['谷', 's', '']] }, char: '容', zhuyin: 'ㄖㄨㄥˊ', radical: '宀', strokes: 10, words: ['笑容', '容易'], say: '容，容易的容', cloze: '＿易', img: 'smile.png', options: ['容', '客', '谷', '密'], clue: '這個字的上面是寶蓋頭，下面是「谷」。', explain: '答案是「容」；「客」的下面是「各」，「谷」的上面沒有寶蓋頭，「密」的下面是「必」和「山」。', parts: ['宀', '谷'], story: '房子和山谷都可以裝下很多東西，就是「容」。', sentence: '這題很容易，我一下就做好了。', build: { layout: 'tb', show: ['？', '谷'], answer: '宀', options: ['宀', '穴', '冖', '艹'], clue: '想一想：房子可以裝東西，上面放房子的部首。' } },
      { id: 'h-雖', combo: { type: '形聲字', pict: '左邊有「口」和「虫」，右邊是「隹」。這個字常常和「然」放在一起用。' }, char: '雖', zhuyin: 'ㄙㄨㄟ', radical: '隹', strokes: 17, words: ['雖然', '雖然'], say: '雖，雖然的雖', cloze: '＿然', img: 'although.png', options: ['雖', '誰', '難', '維'], clue: '這個字的左邊有「口」和「虫」，右邊是「隹」。', explain: '答案是「雖」；「誰」的左邊是言字旁，「難」的左邊不一樣，「維」的左邊是糸字旁。', parts: ['口', '虫', '隹'], story: '先承認一件事，後面再說相反的話，就用「雖」然。', sentence: '雖然下雨，我們還是去爬山。' },
      { id: 'h-換', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['奐', 's', '']] }, char: '換', zhuyin: 'ㄏㄨㄢˋ', radical: '手', strokes: 12, words: ['換', '交換'], say: '換，交換的換', cloze: '交＿', img: 'change.png', options: ['換', '喚', '煥', '渙'], clue: '這個字的左邊是手的樣子，右邊是「奐」。', explain: '答案是「換」；「喚」的左邊是口字旁，「煥」的左邊是火字旁，「渙」的左邊是三點水。', parts: ['扌', '奐'], story: '用手把東西拿給別人，再拿回別的東西，就是「換」。', sentence: '我和弟弟換位子坐。', build: { layout: 'lr', show: ['？', '奐'], answer: '扌', options: ['扌', '火', '口', '木'], clue: '想一想：用手把東西交給別人，左邊放這個部首。' } },
      { id: 'h-工', combo: { type: '象形字', pict: '像古時候工人用來量東西的尺。拿著工具做事，就是這個字。' }, char: '工', zhuyin: 'ㄍㄨㄥ', radical: '工', strokes: 3, words: ['工作', '工廠'], say: '工，工廠的工', cloze: '＿廠', img: 'job.png', options: ['工', '土', '士', '王'], clue: '這個字上下各一橫，中間一豎。', explain: '答案是「工」；「土」上短下長，「士」上長下短，「王」有三橫。', parts: ['一', '丨', '一'], story: '像一把工人的尺，拿著它做事，就是「工」。', sentence: '工人叔叔在蓋房子。' },
      { id: 'h-總', combo: { layout: 'lr', parts: [['糹', 'm', '絲線'], ['悤', 's', '']] }, char: '總', zhuyin: 'ㄗㄨㄥˇ', radical: '糸', strokes: 17, words: ['總是', '總共'], say: '總，總是的總', cloze: '＿是', img: 'always.png', options: ['總', '聰', '窗', '蔥'], clue: '這個字的左邊是糸字旁，右邊是「悤」。', explain: '答案是「總」；「聰」的左邊是耳字旁，「窗」的上面是穴字頭，「蔥」的上面是草字頭。', parts: ['糹', '悤'], story: '把很多絲線綁成一束，全部在一起，就是「總」。', sentence: '媽媽總是很早起床。', build: { layout: 'lr', show: ['？', '悤'], answer: '糹', options: ['糹', '木', '扌', '氵'], clue: '想一想：把很多絲線綁成一束，左邊放這個部首。' } },
      { id: 'h-親', combo: { layout: 'lr', parts: [['亲', 's', ''], ['見', 'm', '看見']] }, char: '親', zhuyin: 'ㄑㄧㄣ', radical: '見', strokes: 16, words: ['親切', '親人'], say: '親，親人的親', cloze: '＿人', img: 'friendly.png', options: ['親', '新', '視', '規'], clue: '這個字的左邊是「亲」，右邊是「見」。', explain: '答案是「親」；「新」的右邊是「斤」，「視」的左邊是示字旁，「規」的左邊是「夫」。', parts: ['亲', '見'], story: '常常見面、關係很近的人，就是「親」人。', sentence: '阿姨對人很親切。', build: { layout: 'lr', show: ['亲', '？'], answer: '見', options: ['見', '貝', '頁', '欠'], clue: '想一想：家人常常互相看著，右邊放這個部件。' } },
      { id: 'h-切', combo: { layout: 'lr', parts: [['七', 's', ''], ['刀', 'm', '刀']] }, char: '切', zhuyin: 'ㄑㄧㄝ', radical: '刀', strokes: 4, words: ['親切', '切菜'], say: '切，切菜的切', cloze: '＿菜', img: 'cw-cut-veg.png', options: ['切', '功', '初', '叨'], clue: '這個字的左邊是「七」，右邊是「刀」。', explain: '答案是「切」；「功」的左邊是「工」，「初」的左邊是衣字旁，「叨」的左邊是口字旁。', parts: ['七', '刀'], story: '左邊的「七」念起來有點像，右邊用刀把東西分開，就是「切」。', sentence: '媽媽把西瓜切成小塊。', build: { layout: 'lr', show: ['七', '？'], answer: '刀', options: ['刀', '力', '又', '刂'], clue: '想一想：要用銳利的工具才能分開，右邊放這個部件。' } },
      { id: 'h-慢', combo: { layout: 'lr', parts: [['忄', 'm', '心'], ['曼', 's', '']] }, char: '慢', zhuyin: 'ㄇㄢˋ', radical: '心', strokes: 14, words: ['慢慢', '慢跑'], say: '慢，慢跑的慢', cloze: '＿跑', img: 'slowly.png', options: ['慢', '漫', '饅', '曼'], clue: '這個字的左邊是豎心旁，右邊是「曼」。', explain: '答案是「慢」；「漫」的左邊是三點水，「饅」的左邊是食字旁，「曼」的左邊什麼都沒有。', parts: ['忄', '曼'], story: '心裡不著急，做事不快，就是「慢」。', sentence: '下雨路滑，走路要慢一點。', build: { layout: 'lr', show: ['？', '曼'], answer: '忄', options: ['忄', '氵', '扌', '亻'], clue: '想一想：心裡不著急，左邊放這個部首。' } },
      { id: 'h-利', combo: { type: '會意字', pict: '左邊是「禾」，右邊是刀。用刀割稻子，割得又快又順，就是這個字。' }, char: '利', zhuyin: 'ㄌㄧˋ', radical: '刀', strokes: 7, words: ['利用', '順利'], say: '利，順利的利', cloze: '順＿', img: 'make-use.png', options: ['利', '和', '科', '列'], clue: '這個字的左邊是禾字旁，右邊是立刀旁。', explain: '答案是「利」；「和」的右邊是「口」，「科」的右邊是「斗」，「列」的左邊是「歹」。', parts: ['禾', '刂'], story: '用刀割稻子，又快又順，就是「利」。', sentence: '我們利用紙盒做玩具。' },
      { id: 'h-合', combo: { type: '會意字', pict: '上面像一個蓋子，下面的「口」像盒子。蓋子蓋上盒子，兩個合在一起，就是這個字。' }, char: '合', zhuyin: 'ㄏㄜˊ', radical: '口', strokes: 6, words: ['合作', '合照'], say: '合，合照的合', cloze: '＿照', img: 'teamwork.png', options: ['合', '含', '舍', '拿'], clue: '這個字的上面像一個蓋子，下面是「口」。', explain: '答案是「合」；「含」的中間是「今」，「舍」的下面是「舌」，「拿」的下面是「手」。', parts: ['亼', '口'], story: '蓋子蓋上盒子，兩個在一起，就是「合」。', sentence: '大家合力把桌子搬走。' },
      { id: 'h-式', combo: { type: '形聲字', pict: '外面的「弋」念起來像這個字，裡面的「工」表示做事情。做事的方法，就是這個字。' }, char: '式', zhuyin: 'ㄕˋ', radical: '弋', strokes: 6, words: ['方式', '算式'], say: '式，算式的式', cloze: '算＿', img: 'way.png', options: ['式', '試', '武', '代'], clue: '這個字的外面是「弋」，裡面是「工」。', explain: '答案是「式」；「試」的左邊是言字旁，「武」的裡面是「止」，「代」的左邊是人字旁。', parts: ['弋', '工'], story: '做事有一定的方法和樣子，就是「式」。', sentence: '老師教我們新的算式。' },
      { id: 'h-露', combo: { layout: 'tb', parts: [['雨', 'm', '雨水'], ['路', 's', '']] }, char: '露', zhuyin: 'ㄌㄨˋ', radical: '雨', strokes: 21, words: ['露出', '露水'], say: '露，露水的露', cloze: '＿水', img: 'show.png', options: ['露', '路', '霧', '雷'], clue: '這個字的上面是雨字頭，下面是「路」。', explain: '答案是「露」；「路」的上面沒有雨字頭，「霧」的下面是「務」，「雷」的下面是「田」。', parts: ['雨', '路'], story: '上面是雨，下面的「路」念起來像這個字。早上草葉上的小水珠，就是「露」水。', sentence: '早上的草地上有露水。', build: { layout: 'tb', show: ['？', '路'], answer: '雨', options: ['雨', '艹', '宀', '竹'], clue: '想一想：早上草上的小水珠，上面放這個部首。' } }
    ],
    vocab: [
      { id: 'v-亂丟', cloze: true, clozeOptions: ['亂丟', '撿起', '收好', '分類'], word: '亂丟', meaning: '隨隨便便把東西扔掉。', example: '公園裡不可以＿＿垃圾。', img: 'litter.png', options: ['亂丟', '負責', '換', '合作'] },
      { id: 'v-負責', cloze: true, clozeOptions: ['負責', '忘記', '討厭', '害怕'], word: '負責', meaning: '把該做的事做好，擔起這份工作。', example: '這星期由我＿＿澆花。', img: 'in-charge.png', options: ['負責', '資源回收', '工作', '謝謝'] },
      { id: 'v-資源回收', cloze: true, clozeOptions: ['資源回收', '冰箱', '書包', '鉛筆盒'], word: '資源回收', meaning: '把用過的紙張、瓶罐分類放好，送去再做成新東西。', example: '喝完的鋁罐要放進＿＿＿＿桶。', img: 'recycle.png', options: ['資源回收', '漸漸', '總是', '微笑'] },
      { id: 'v-漸漸', cloze: true, clozeOptions: ['漸漸', '大大', '高高', '胖胖'], word: '漸漸', meaning: '一點一點的、慢慢的。', example: '天＿＿黑了，路燈亮了起來。', img: 'gradually.png', options: ['漸漸', '臉', '親切', '方式'] },
      { id: 'v-臉', cloze: true, clozeOptions: ['臉', '書', '車', '雲'], word: '臉', meaning: '頭的前面，有眼睛、鼻子、嘴巴的地方。', example: '洗完＿，我覺得好清爽。', img: 'face.png', options: ['臉', '笑容', '慢慢', '露出'] },
      { id: 'v-笑容', cloze: true, clozeOptions: ['笑容', '眼淚', '傷口', '泥巴'], word: '笑容', meaning: '開心時臉上的樣子。', example: '妹妹收到禮物，臉上露出＿＿。', img: 'smile.png', options: ['笑容', '雖然', '利用', '亂丟'] },
      { id: 'v-雖然', cloze: true, clozeOptions: ['雖然', '因為', '所以', '如果'], word: '雖然', meaning: '先承認前面的事，後面再說相反的話。', example: '＿＿外面下雨，我們還是去上學。', img: 'although.png', options: ['雖然', '換', '合作', '負責'] },
      { id: 'v-換', cloze: true, clozeOptions: ['換', '吃', '聽', '唱'], word: '換', meaning: '拿這個代替那個；改成別的。', example: '衣服溼了，快去＿一件。', img: 'change.png', options: ['換', '工作', '謝謝', '資源回收'] },
      { id: 'v-工作', cloze: true, clozeOptions: ['工作', '睡覺', '玩耍', '游泳'], word: '工作', meaning: '每天要做的事情或職業。', example: '爸爸每天都要去公司＿＿。', img: 'job.png', options: ['工作', '總是', '微笑', '漸漸'] },
      { id: 'v-總是', cloze: true, clozeOptions: ['總是', '從來', '不再', '很少'], word: '總是', meaning: '一直都、每次都。', example: '奶奶＿＿笑咪咪的。', img: 'always.png', options: ['總是', '親切', '方式', '臉'] },
      { id: 'v-親切', cloze: true, clozeOptions: ['親切', '可怕', '吵鬧', '難吃'], word: '親切', meaning: '讓人覺得溫和、容易接近。', example: '新來的老師說話好＿＿。', img: 'friendly.png', options: ['親切', '慢慢', '露出', '笑容'] },
      { id: 'v-慢慢', cloze: true, clozeOptions: ['慢慢', '快快', '高高', '大大'], word: '慢慢', meaning: '不急、速度很低。', example: '烏龜＿＿的往前爬。', img: 'slowly.png', options: ['慢慢', '利用', '亂丟', '雖然'] },
      { id: 'v-利用', cloze: true, clozeOptions: ['利用', '丟掉', '弄丟', '打破'], word: '利用', meaning: '讓東西派上場、發揮功能。', example: '我們＿＿舊紙盒做成筆筒。', img: 'make-use.png', options: ['利用', '合作', '負責', '換'] },
      { id: 'v-合作', cloze: true, clozeOptions: ['合作', '吵架', '偷懶', '睡覺'], word: '合作', meaning: '大家一起做一件事。', example: '大家一起＿＿，很快就把教室打掃好了。', img: 'teamwork.png', options: ['合作', '謝謝', '資源回收', '工作'] },
      { id: 'v-謝謝', cloze: true, clozeOptions: ['謝謝', '再見', '走開', '不要'], word: '謝謝', meaning: '向別人表示感激的話。', example: '同學借我橡皮擦，我說：「＿＿你！」', img: 'thanks.png', options: ['謝謝', '微笑', '漸漸', '總是'] },
      { id: 'v-微笑', cloze: true, clozeOptions: ['微笑', '大哭', '生氣', '皺眉'], word: '微笑', meaning: '嘴角輕輕往上彎，不出聲的開心表情。', example: '她對我＿＿，好像在說加油。', img: 'gentle-smile.png', options: ['微笑', '方式', '臉', '親切'] },
      { id: 'v-方式', cloze: true, clozeOptions: ['方式', '鉛筆', '花朵', '石頭'], word: '方式', meaning: '做事情或說話的辦法。', example: '用溫和的＿＿說話，別人比較願意聽。', img: 'way.png', options: ['方式', '露出', '笑容', '慢慢'] },
      { id: 'v-露出', cloze: true, clozeOptions: ['露出', '藏起', '關上', '吃掉'], word: '露出', meaning: '讓本來看不到的東西顯現。', example: '太陽從雲後面＿＿了臉。', img: 'show.png', options: ['露出', '亂丟', '雖然', '利用'] }
    ],
    charwords: [
      { id: 'cw-丟', char: '丟', img: 'cw-throw-away.png', charMeaning: '扔掉；遺失。', word: '丟掉', meaning: '把東西扔了，不要了。', example: '壞掉的玩具被弟弟＿＿了。', options: ['丟掉', '欺負', '臉頰', '總共'] },
      { id: 'cw-負', char: '負', img: 'cw-bully.png', charMeaning: '承擔；也指被人欺壓。', word: '欺負', meaning: '仗著力氣大，故意對別人不好。', example: '大孩子不可以＿＿小孩子。', options: ['欺負', '責任', '容易', '親人'] },
      { id: 'cw-責', char: '責', img: 'cw-duty.png', charMeaning: '應該做的事。', word: '責任', meaning: '應該做好的事。', example: '照顧小狗是我的＿＿。', options: ['責任', '收到', '雖然', '切菜'] },
      { id: 'cw-收', char: '收', img: 'cw-get-letter.png', charMeaning: '拿回來；接到。', word: '收到', meaning: '拿著別人寄來或送來的東西。', example: '我＿＿了奶奶寄來的信。', options: ['收到', '逐漸', '交換', '慢跑'] },
      { id: 'cw-漸', char: '漸', img: 'cw-getting-cold.png', charMeaning: '慢慢的。', word: '逐漸', meaning: '一步一步的。', example: '天氣＿＿變冷了。', options: ['逐漸', '臉頰', '工廠', '順利'] },
      { id: 'cw-臉', char: '臉', img: 'cw-cheek.png', charMeaning: '頭的前面。', word: '臉頰', meaning: '鼻子兩旁、軟軟的地方。', example: '妹妹的＿＿紅通通的。', options: ['臉頰', '容易', '總共', '合照'] },
      { id: 'cw-容', char: '容', img: 'cw-easy.png', charMeaning: '樣子；不難。', word: '容易', meaning: '不難，一下子就能做好。', example: '這一題很＿＿。', options: ['容易', '雖然', '親人', '算式'] },
      { id: 'cw-雖', char: '雖', img: 'cw-tired-homework.png', charMeaning: '表示退一步說。', word: '雖然', meaning: '先承認前面的事，後面再說相反的話。', example: '＿＿很累，他還是把功課寫完了。', options: ['雖然', '交換', '切菜', '露營'] },
      { id: 'cw-換', char: '換', img: 'cw-swap.png', charMeaning: '拿東西給人，再拿回別的東西。', word: '交換', meaning: '你給我、我給你。', example: '我和同學＿＿貼紙。', options: ['交換', '工廠', '慢跑', '丟掉'] },
      { id: 'cw-工', char: '工', img: 'cw-factory.png', charMeaning: '做事；做事的人。', word: '工廠', meaning: '用機器做東西的地方。', example: '這家＿＿專門做玩具。', options: ['工廠', '總共', '順利', '欺負'] },
      { id: 'cw-總', char: '總', img: 'cw-total.png', charMeaning: '全部。', word: '總共', meaning: '全部加起來。', example: '我們班＿＿有二十五個同學。', options: ['總共', '親人', '合照', '責任'] },
      { id: 'cw-親', char: '親', img: 'cw-family.png', charMeaning: '關係很近的；自己。', word: '親人', meaning: '有血緣關係的家族成員。', example: '過年時，＿＿都回來團圓了。', options: ['親人', '切菜', '算式', '收到'] },
      { id: 'cw-切', char: '切', img: 'cw-cut-veg.png', charMeaning: '用刀分開。', word: '切菜', meaning: '用刀把青蔥、蘿蔔分成小塊。', example: '媽媽在廚房＿＿。', options: ['切菜', '慢跑', '露營', '逐漸'] },
      { id: 'cw-慢', char: '慢', img: 'cw-jog.png', charMeaning: '不快。', word: '慢跑', meaning: '用不快的速度一直前進，鍛鍊身體。', example: '爺爺每天早上去公園＿＿。', options: ['慢跑', '順利', '丟掉', '臉頰'] },
      { id: 'cw-利', char: '利', img: 'cw-smooth.png', charMeaning: '好處；順暢。', word: '順利', meaning: '事情進行得很好，沒有遇到困難。', example: '比賽＿＿結束了。', options: ['順利', '合照', '欺負', '容易'] },
      { id: 'cw-合', char: '合', img: 'cw-group-photo.png', charMeaning: '在一起。', word: '合照', meaning: '大家一起拍的相片。', example: '畢業那天，全班一起＿＿。', options: ['合照', '算式', '責任', '雖然'] },
      { id: 'cw-式', char: '式', img: 'cw-math.png', charMeaning: '樣子；方法。', word: '算式', meaning: '用數字和加減符號寫出的題目。', example: '老師在黑板上寫了一個＿＿。', options: ['算式', '露營', '收到', '交換'] },
      { id: 'cw-露', char: '露', img: 'cw-camping.png', charMeaning: '在外面；顯現。', word: '露營', meaning: '在野外搭帳篷過夜。', example: '暑假我們全家去＿＿。', options: ['露營', '丟掉', '逐漸', '工廠'] }
    ],
    idioms: [
      { id: 'i-丟三落四', situationImg: 'id-forgetful.png',
        anim: { bg: 'school', a: { a: ['🧒', 40, 62, 13], b: ['🎒', 70, 65, 10], c: ['❓', 40, 35, 10] },
          s: [['上課鐘響了，小華打開書包。', [['in', 'a'], ['in', 'b']]],
            ['課本沒帶，鉛筆盒也不見了。', [['shake', 'b'], ['pop', 'c']]],
            ['他抓抓頭，又忘了帶東西。', [['wig', 'a']]]] },
        idiom: '丟三落四', char: '丟', meaning: '做事馬虎，常常忘東忘西。', example: '他做事丟三落四，常常忘了帶作業。', situation: '小華上學時，課本、鉛筆盒都忘了帶。',
        fill: { options: ['姊姊出門總是＿＿＿＿，不是忘了帶傘，就是忘了帶錢包。', '他每天都把東西準備好，真是＿＿＿＿。'], clue: '提示：哪一句的人常常忘記帶東西？', explain: '第一句用得對：一直忘了帶東西。第二句的人準備得很好，句子說不通。' } },
      { id: 'i-不負眾望', situationImg: 'id-win-race.png',
        anim: {
          fix: { a: { k1: ['👧', 12, 64, 11], k2: ['👦', 91, 62, 11], cup: ['🏆', 72, 30, 10] }, s: { 1: [['bob', 'k1'], ['bob', 'k2']], 2: [['mv', 'a', [70, 62, 1200]], ['shine', 'b']], 3: [['in', 'cup'], ['jump', 'a'], ['jump', 'k1'], ['jump', 'k2']] } },
          bg: 'park', a: { a: ['🏃', 30, 62, 13], b: ['🏁', 75, 60, 11], c: ['🏆', 50, 30, 11] },
          s: [['大家都相信小明會跑第一。', [['in', 'a']]],
            ['小明用力往前跑，第一個衝過終點。', [['mv', 'a'], ['pop', 'b']]],
            ['他拿到獎盃，沒有讓大家失望。', [['pop', 'c'], ['jump', 'a']]]] },
        idiom: '不負眾望', char: '負', meaning: '沒有讓大家的期待落空。', example: '班長不負眾望，把班上的活動辦得很成功。', situation: '大家都相信小明會贏，他真的跑了第一名。',
        fill: { options: ['大家選他當隊長，他＿＿＿＿，帶著球隊贏了比賽。', '他上課一直睡覺，真是＿＿＿＿。'], clue: '提示：哪一句是做到了大家的期待？', explain: '第一句用得對：大家選他，他也帶隊贏了。上課睡覺沒有做到期待，句子說不通。' } },
      { id: 'i-改頭換面', situationImg: 'id-new-room.png',
        anim: {
          fix: { a: { bin: ['🗑️', 16, 80, 11], k1: ['👧', 56, 64, 13], k2: ['👦', 82, 64, 13] }, s: { 1: [['shake', 'bin']], 2: [['in', 'a'], ['in', 'k1'], ['in', 'k2'], ['wig', 'a'], ['in', 'b']], 3: [['out', 'bin'], ['shine', 'b'], ['jump', 'k1'], ['jump', 'k2']] } },
          bg: 'room', a: { a: ['🧹', 35, 62, 12], b: ['🖼️', 65, 35, 11], c: ['✨', 55, 55, 10] },
          s: [['舊教室又髒又亂。', [['in', 'b']]],
            ['大家一起掃地、貼新的海報。', [['in', 'a'], ['wig', 'a']]],
            ['教室變得好新、好漂亮！', [['pop', 'c'], ['spin', 'c']]]] },
        idiom: '改頭換面', char: '換', meaning: '從外表完全改變，變成新的樣子。', example: '舊公園整修以後，改頭換面了。', situation: '又髒又亂的教室，經過整理，變得像新的一樣。',
        fill: { options: ['老房子重新油漆後，＿＿＿＿，好像新蓋的。', '這張桌子一直放在那裡，＿＿＿＿，什麼都沒變。'], clue: '提示：哪一句是外表完全改變了？', explain: '第一句用得對：老房子變得像新的。第二句說什麼都沒變，句子說不通。' } },
      { id: 'i-合情合理', situationImg: 'id-fair-share.png',
        anim: {
          fix: { a: { m: ['👩', 88, 58, 14] }, s: { 3: [['in', 'm'], ['shine', 'a'], ['bob', 'b'], ['bob', 'c']] } },
          bg: 'home', a: { a: ['🍰', 50, 40, 12], b: ['👦', 30, 65, 12], c: ['👧', 70, 65, 12] },
          s: [['桌上有一個蛋糕。', [['pop', 'a']]],
            ['哥哥和妹妹都想吃。', [['in', 'b'], ['in', 'c']]],
            ['媽媽把蛋糕切成一樣大，兩個人都點點頭。', [['bob', 'b'], ['bob', 'c']]]] },
        idiom: '合情合理', char: '合', meaning: '說的話、做的事很有道理，大家都能接受。', example: '老師的安排合情合理，大家都同意。', situation: '蛋糕分成一樣大，哥哥和妹妹都覺得很公平。',
        fill: { options: ['輪流當值日生，這個辦法＿＿＿＿。', '他搶走別人的玩具，真是＿＿＿＿。'], clue: '提示：哪一句的做法有道理，大家都能接受？', explain: '第一句用得對：輪流很公平。搶玩具沒有道理，句子說不通。' } },
      { id: 'i-親力親為', situationImg: 'id-grandma-garden.png',
        anim: { bg: 'farm', a: { a: ['👵', 40, 62, 13], b: ['🌱', 65, 70, 10], c: ['💦', 65, 45, 10] },
          s: [['奶奶有一塊小菜園。', [['in', 'a'], ['in', 'b']]],
            ['她不請別人幫忙，自己澆水、拔草。', [['pop', 'c'], ['bob', 'a']]],
            ['小菜長得又大又綠。', [['grow', 'b']]]] },
        idiom: '親力親為', char: '親', meaning: '事情都自己動手去做。', example: '爸爸做事親力親為，從不叫別人幫他。', situation: '奶奶自己澆水、自己拔草，照顧小菜園。',
        fill: { options: ['老師＿＿＿＿，自己動手把教室布置好。', '他什麼事都叫別人做，真是＿＿＿＿。'], clue: '提示：哪一句的人自己動手做事？', explain: '第一句用得對：老師自己布置。第二句都叫別人做，句子說不通。' } },
      { id: 'i-露出馬腳', situationImg: 'id-cookie-thief.png',
        anim: {
          fix: { a: { m: ['👩', 14, 60, 14] }, s: { 2: [['in', 'm'], ['bob', 'm'], ['shake', 'a']] } },
          bg: 'home', a: { a: ['🧒', 40, 62, 13], b: ['🍪', 70, 65, 10], c: ['😮', 40, 35, 10] },
          s: [['弟弟偷吃了餅乾。', [['in', 'a'], ['out', 'b']]],
            ['媽媽問他，他說：「我沒有吃！」', [['bob', 'a']]],
            ['可是他的嘴邊還有餅乾屑。', [['pop', 'c'], ['shake', 'a']]]] },
        idiom: '露出馬腳', char: '露', meaning: '藏起來的事不小心被發現了。', example: '小偷想假裝客人，結果還是露出馬腳。', situation: '弟弟說沒吃餅乾，嘴邊卻還有餅乾屑。',
        fill: { options: ['他假裝生病，一聽到要去玩就跳起來，結果＿＿＿＿了。', '他誠實的說出真話，＿＿＿＿了。'], clue: '提示：哪一句是想藏起來的事被發現了？', explain: '第一句用得對：假裝生病被發現了。第二句他本來就說真話，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-丟', char: '丟', wrong: '去', sentence: '這張紙壞了，可以丟掉。', options: ['丟', '去', '丘'], clue: '這裡是說把東西扔了，想一想，哪一個字的上面多一撇？', explain: '要改成「丟」。把東西扔了是「丟掉」；「去」是出去的去。' },
      { id: 'fx-負', char: '負', wrong: '員', sentence: '這次活動由班長負責。', options: ['負', '員', '貞'], clue: '這裡是說擔起工作，想一想，哪一個字的上面像一個人？', explain: '要改成「負」。擔起工作是「負責」；「員」是店員的員。' },
      { id: 'fx-責', char: '責', wrong: '債', sentence: '把作業寫完是學生的責任。', options: ['責', '債', '績'], clue: '這裡是說應該做好的事，想一想，哪一個字的左邊沒有人字旁？', explain: '要改成「責」。應該做好的事是「責任」；「債」是欠別人錢的債。' },
      { id: 'fx-收', char: '收', wrong: '牧', sentence: '我收到一張生日卡片。', options: ['收', '牧', '改'], clue: '這裡是說拿到東西，想一想，哪一個字的左邊是「丩」？', explain: '要改成「收」。拿到東西是「收到」；「牧」是放牧的牧。' },
      { id: 'fx-漸', char: '漸', wrong: '斬', sentence: '太陽下山，天色逐漸變暗。', options: ['漸', '斬', '暫'], clue: '這裡是說一點一點的，想一想，哪一個字的左邊是三點水？', explain: '要改成「漸」。一點一點的是「逐漸」；「斬」是砍斷的意思。' },
      { id: 'fx-臉', char: '臉', wrong: '險', sentence: '起床後，我先去洗臉。', options: ['臉', '險', '撿'], clue: '這裡是說頭的前面，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「臉」。頭的前面是「臉」；「險」是危險的險。' },
      { id: 'fx-容', char: '容', wrong: '客', sentence: '這個問題很容易回答。', options: ['容', '客', '密'], clue: '這裡是說不難，想一想，哪一個字的下面是「谷」？', explain: '要改成「容」。不難是「容易」；「客」是客人的客。' },
      { id: 'fx-雖', char: '雖', wrong: '誰', sentence: '雖然很累，弟弟還是把房間掃好了。', options: ['雖', '誰', '難'], clue: '這裡是說先承認一件事，想一想，哪一個字的左邊有「虫」？', explain: '要改成「雖」。「雖然……還是……」是先承認一件事；「誰」是問人的誰。' },
      { id: 'fx-換', char: '換', wrong: '喚', sentence: '鞋子溼了，我換了一雙新的。', options: ['換', '喚', '煥'], clue: '這裡是說用另一個代替，想一想，哪一個字的左邊是手的樣子？', explain: '要改成「換」。用另一個代替是「換」；「喚」是呼喚的喚。' },
      { id: 'fx-工', char: '工', wrong: '土', sentence: '工人正在修馬路。', options: ['工', '土', '士'], clue: '這裡是說做事的人，想一想，哪一個字上下兩橫一樣長？', explain: '要改成「工」。做事的人是「工人」；「土」是泥土的土。' },
      { id: 'fx-總', char: '總', wrong: '聰', sentence: '我們家總共有五個人。', options: ['總', '聰', '蔥'], clue: '這裡是說全部加起來，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「總」。全部加起來是「總共」；「聰」是聰明的聰。' },
      { id: 'fx-親', char: '親', wrong: '新', sentence: '過年時，親人都回家團圓。', options: ['親', '新', '視'], clue: '這裡是說家族裡的人，想一想，哪一個字的右邊是「見」？', explain: '要改成「親」。家族裡的人是「親人」；「新」是新舊的新。' },
      { id: 'fx-切', char: '切', wrong: '功', sentence: '爸爸在廚房切菜。', options: ['切', '功', '初'], clue: '這裡是說用刀分開，想一想，哪一個字的右邊是刀？', explain: '要改成「切」。用刀分開是「切」；「功」是功課的功。' },
      { id: 'fx-慢', char: '慢', wrong: '漫', sentence: '烏龜爬得好慢。', options: ['慢', '漫', '饅'], clue: '這裡是說不快，想一想，哪一個字的左邊是豎心旁？', explain: '要改成「慢」。不快是「慢」；「漫」是漫畫的漫。' },
      { id: 'fx-利', char: '利', wrong: '和', sentence: '比賽很順利的結束了。', options: ['利', '和', '科'], clue: '這裡是說沒有遇到困難，想一想，哪一個字的右邊是立刀旁？', explain: '要改成「利」。沒有遇到困難是「順利」；「和」是和平的和。' },
      { id: 'fx-合', char: '合', wrong: '含', sentence: '我們全班一起合照。', options: ['合', '含', '舍'], clue: '這裡是說大家一起拍照，想一想，哪一個字的中間沒有「今」？', explain: '要改成「合」。大家一起拍照是「合照」；「含」是嘴裡含著東西的含。' },
      { id: 'fx-式', char: '式', wrong: '試', sentence: '黑板上有一題加法算式。', options: ['式', '試', '武'], clue: '這裡是說數學題目的寫法，想一想，哪一個字的左邊沒有言字旁？', explain: '要改成「式」。數學題目的寫法是「算式」；「試」是考試的試。' },
      { id: 'fx-露', char: '露', wrong: '路', sentence: '小狗從門後露出頭來。', options: ['露', '路', '霧'], clue: '這裡是說讓人看見，想一想，哪一個字的上面是雨字頭？', explain: '要改成「露」。讓人看見是「露出」；「路」是馬路的路。' }
    ],
    similar: [
      { id: 's1', meaning: '「洗＿」是用水把頭前面洗乾淨。', sentence: '早上起床先洗＿。', frame: '洗＿', options: ['臉', '險'], answer: '臉', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「臉」；「險」是危險的險，左邊是耳朵旁。' },
      { id: 's2', meaning: '「危＿」是可能會受傷、不安全。', sentence: '在馬路上玩很危＿。', frame: '危＿', options: ['險', '臉'], answer: '險', clue: '提示：這個字的左邊是耳朵旁。', explain: '答案是「險」；「臉」是洗臉的臉，左邊是肉字旁。' },
      { id: 's3', meaning: '「交＿」是你給我、我給你。', sentence: '我和同學交＿禮物。', frame: '交＿', options: ['換', '喚'], answer: '換', clue: '提示：這個字的左邊是手的樣子。', explain: '答案是「換」；「喚」是呼喚的喚，左邊是口字旁。' },
      { id: 's4', meaning: '「呼＿」是大聲叫人過來。', sentence: '媽媽在門口呼＿我回家。', frame: '呼＿', options: ['喚', '換'], answer: '喚', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「喚」；「換」是交換的換，左邊是手的樣子。' },
      { id: 's5', meaning: '「＿跑」是用不快的速度跑步。', sentence: '爺爺每天去公園＿跑。', frame: '＿跑', options: ['慢', '漫'], answer: '慢', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「慢」；「漫」是漫畫的漫，左邊是三點水。' },
      { id: 's6', meaning: '「＿畫」是用很多格圖畫說故事的書。', sentence: '哥哥很喜歡看＿畫。', frame: '＿畫', options: ['漫', '慢'], answer: '漫', clue: '提示：這個字的左邊是三點水。', explain: '答案是「漫」；「慢」是慢跑的慢，左邊是豎心旁。' },
      { id: 's7', meaning: '「＿易」是不難。', sentence: '這個遊戲很＿易學。', frame: '＿易', options: ['容', '客'], answer: '容', clue: '提示：這個字的下面是「谷」。', explain: '答案是「容」；「客」是客人的客，下面是「各」。' },
      { id: 's8', meaning: '「＿人」是來家裡拜訪的人。', sentence: '家裡來了好多＿人。', frame: '＿人', options: ['客', '容'], answer: '客', clue: '提示：這個字的下面是「各」。', explain: '答案是「客」；「容」是容易的容，下面是「谷」。' },
      { id: 's9', meaning: '「＿是」是每次都、一直都。', sentence: '小美＿是第一個到學校。', frame: '＿是', options: ['總', '聰'], answer: '總', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「總」；「聰」是聰明的聰，左邊是耳字旁。' },
      { id: 's10', meaning: '「＿明」是腦筋很好，學東西很快。', sentence: '小狗很＿明，會自己開門。', frame: '＿明', options: ['聰', '總'], answer: '聰', clue: '提示：這個字的左邊是耳字旁。', explain: '答案是「聰」；「總」是總是的總，左邊是糸字旁。' },
      { id: 's11', meaning: '「＿水」是早上草葉上的小水珠。', sentence: '清晨的葉子上有＿水。', frame: '＿水', options: ['露', '路'], answer: '露', clue: '提示：這個字的上面是雨字頭。', explain: '答案是「露」；「路」是馬路的路，上面沒有雨字頭。' },
      { id: 's12', meaning: '「馬＿」是汽車、機車開的地方。', sentence: '過馬＿要看紅綠燈。', frame: '馬＿', options: ['路', '露'], answer: '路', clue: '提示：這個字的上面沒有雨字頭。', explain: '答案是「路」；「露」是露水的露，上面是雨字頭。' }
    ],
    listen: [
      { id: 'l1', text: '把用過的紙張、瓶罐分類，送去再做成新東西。', answer: 0, options: [{ text: '資源回收', img: 'recycle.png' }, { text: '亂丟', img: 'litter.png' }, { text: '工作', img: 'job.png' }, { text: '微笑', img: 'gentle-smile.png' }] },
      { id: 'l2', text: '隨隨便便把東西扔掉。', answer: 0, options: [{ text: '亂丟', img: 'litter.png' }, { text: '合作', img: 'teamwork.png' }, { text: '負責', img: 'in-charge.png' }, { text: '謝謝', img: 'thanks.png' }] },
      { id: 'l3', text: '把該做的事做好，擔起這份工作。', answer: 0, options: [{ text: '負責', img: 'in-charge.png' }, { text: '亂丟', img: 'litter.png' }, { text: '換', img: 'change.png' }, { text: '慢慢', img: 'slowly.png' }] },
      { id: 'l4', text: '開心時臉上的樣子。', answer: 0, options: [{ text: '笑容', img: 'smile.png' }, { text: '方式', img: 'way.png' }, { text: '總是', img: 'always.png' }, { text: '工作', img: 'job.png' }] },
      { id: 'l5', text: '大家一起做一件事。', answer: 0, options: [{ text: '合作', img: 'teamwork.png' }, { text: '亂丟', img: 'litter.png' }, { text: '露出', img: 'show.png' }, { text: '漸漸', img: 'gradually.png' }] },
      { id: 'l6', text: '讓人覺得溫和、容易接近。', answer: 0, options: [{ text: '親切', img: 'friendly.png' }, { text: '負責', img: 'in-charge.png' }, { text: '利用', img: 'make-use.png' }, { text: '換', img: 'change.png' }] },
      { id: 'l7', text: '做事情或說話的辦法。', answer: 0, options: [{ text: '方式', img: 'way.png' }, { text: '笑容', img: 'smile.png' }, { text: '臉', img: 'face.png' }, { text: '謝謝', img: 'thanks.png' }] },
      { id: 'l8', text: '一點一點的、慢慢的。', answer: 0, options: [{ text: '漸漸', img: 'gradually.png' }, { text: '合作', img: 'teamwork.png' }, { text: '工作', img: 'job.png' }, { text: '露出', img: 'show.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '做什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＡＢＢ疊字（課文的「說說笑笑」） */
      intro: { example: '說說笑笑的聊天', img: 'ph-chat-laugh.png',
        parts: [{ text: '說說笑笑', role: '樣子' }, { text: '的聊天', role: '做什麼' }],
        explain: '把兩個字都說兩次，變成ＡＡＢＢ，再說在做什麼，讓樣子更生動。' },
      pick: [
        { id: 'ph1', img: 'ph-chat-laugh.png', before: '下課時，大家', join: '', noun: '的聊天', ask: '大家怎麼聊天', look: '再看看圖片，同學們一邊說話一邊笑。', options: ['說說笑笑', '安安靜靜', '整整齊齊', '乾乾淨淨'], clue: '提示：一邊說話一邊笑。', explain: '答案是「說說笑笑」，是「下課時，大家說說笑笑的聊天」。' },
        { id: 'ph2', img: 'ph-hop.png', before: '小兔子在草地上', join: '', noun: '的玩', ask: '小兔子怎麼玩', look: '再看看圖片，小兔子一直往上跳。', options: ['蹦蹦跳跳', '安安靜靜', '整整齊齊', '說說笑笑'], clue: '提示：一直跳來跳去。', explain: '答案是「蹦蹦跳跳」，是「小兔子在草地上蹦蹦跳跳的玩」。' },
        { id: 'ph3', img: 'ph-clean-room.png', before: '我把房間打掃得', join: '', noun: '的，好舒服', ask: '房間打掃得怎麼樣', look: '再看看圖片，地上一點垃圾也沒有。', options: ['乾乾淨淨', '蹦蹦跳跳', '說說笑笑', '高高興興'], clue: '提示：一點也不髒。', explain: '答案是「乾乾淨淨」，是「我把房間打掃得乾乾淨淨的，好舒服」。' },
        { id: 'ph4', img: 'ph-neat-books.png', before: '書架上的書排得', join: '', noun: '的', ask: '書排得怎麼樣', look: '再看看圖片，書一本一本排得很直。', options: ['整整齊齊', '蹦蹦跳跳', '說說笑笑', '安安靜靜'], clue: '提示：排得一點也不亂。', explain: '答案是「整整齊齊」，是「書架上的書排得整整齊齊的」。' },
        { id: 'ph5', img: 'ph-happy-school.png', before: '我每天都', join: '', noun: '的上學', ask: '我怎麼上學', look: '再看看圖片，小孩笑著揮手走進學校。', options: ['高高興興', '安安靜靜', '乾乾淨淨', '整整齊齊'], clue: '提示：心情很開心。', explain: '答案是「高高興興」，是「我每天都高高興興的上學」。' },
        { id: 'ph6', img: 'ph-quiet-library.png', before: '在圖書館裡要', join: '', noun: '的看書', ask: '在圖書館裡怎麼看書', look: '再看看圖片，大家都不說話，低頭看書。', options: ['安安靜靜', '蹦蹦跳跳', '說說笑笑', '高高興興'], clue: '提示：不吵也不鬧。', explain: '答案是「安安靜靜」，是「在圖書館裡要安安靜靜的看書」。' }
      ],
      say: [],
      /* 第二個短語：親自＋動作（課文的「親自動手」） */
      phrase2: {
        intro: { example: '親自動手', img: 'pq-self-help.png',
          parts: [{ text: '親自', role: '自己' }, { text: '動手', role: '做什麼' }],
          explain: '「親自」是自己去做，不叫別人代替，後面接上做的事情。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-self-help.png', before: '老師', join: '', noun: '，幫我們搬桌子', ask: '老師怎麼幫忙', look: '再看看圖片，老師自己捲起袖子搬桌子。', options: ['親自動手', '親自下廚', '親自寫信', '親自種下'], clue: '提示：自己用手做。', explain: '答案是「親自動手」，完整的句子是「老師親自動手，幫我們搬桌子」。' },
          { id: 'p2-pq2', img: 'pq-cook.png', before: '爸爸', join: '', noun: '，煮了一桌好菜', ask: '爸爸做了什麼', look: '再看看圖片，爸爸在廚房炒菜。', options: ['親自下廚', '親自寫信', '親自送去', '親自動手'], clue: '提示：在廚房煮飯。', explain: '答案是「親自下廚」，完整的句子是「爸爸親自下廚，煮了一桌好菜」。' },
          { id: 'p2-pq3', img: 'pq-letter.png', before: '我', join: '', noun: '給遠方的外婆', ask: '我怎麼問候外婆', look: '再看看圖片，小孩拿著筆在信紙上寫字。', options: ['親自寫信', '親自下廚', '親自種下', '親自送去'], clue: '提示：拿筆寫在信紙上。', explain: '答案是「親自寫信」，完整的句子是「我親自寫信給遠方的外婆」。' },
          { id: 'p2-pq4', img: 'pq-deliver.png', before: '奶奶把粽子', join: '', noun: '鄰居家', ask: '奶奶怎麼把粽子給鄰居', look: '再看看圖片，奶奶提著粽子走到鄰居門口。', options: ['親自送去', '親自寫信', '親自下廚', '親自種下'], clue: '提示：自己拿過去。', explain: '答案是「親自送去」，完整的句子是「奶奶把粽子親自送去鄰居家」。' },
          { id: 'p2-pq5', img: 'pq-plant.png', before: '這棵小樹是我', join: '', noun: '的', ask: '小樹是誰種的', look: '再看看圖片，小孩拿著鏟子把樹苗放進土裡。', options: ['親自種下', '親自送去', '親自寫信', '親自動手'], clue: '提示：自己把樹苗放進土裡。', explain: '答案是「親自種下」，完整的句子是「這棵小樹是我親自種下的」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-self-help.png', parts: ['親自', '動手'] },
          { id: 'pq2', img: 'pq-cook.png', parts: ['親自', '下廚'] },
          { id: 'pq3', img: 'pq-letter.png', parts: ['親自', '寫信'] },
          { id: 'pq4', img: 'pq-deliver.png', parts: ['親自', '送去'] },
          { id: 'pq5', img: 'pq-plant.png', parts: ['親自', '種下'] }
        ]
      },
      words: [
        { word: '負責', meaning: '把該做的事做好，擔起這份工作。', img: 'in-charge.png' },
        { word: '親切', meaning: '讓人覺得溫和、容易接近。', img: 'friendly.png' }
      ],
      choose: [
        { id: 'pw1', word: '負責', options: ['他很負責，每天都把垃圾倒乾淨。', '他很負責，輪到他打掃就偷偷溜走。'], clue: '提示：想一想，「負責」是不是把該做的事做好？', explain: '第一句用得對：每天都把工作做好。偷偷溜走不是負責。' },
        { id: 'pw2', word: '親切', options: ['護士阿姨笑著跟我說話，好親切。', '他兇巴巴的罵人，好親切。'], clue: '提示：想一想，「親切」是不是讓人覺得溫和？', explain: '第一句用得對：笑著說話讓人覺得溫和。兇巴巴罵人不親切。' }
      ],
      make: [
        { id: 'pm1', word: '負責', clue: '提示：想想看，你在家裡或班上負責什麼事？', model: '我在家負責餵小貓，每天都準時給牠吃飯。' },
        { id: 'pm2', word: '親切', clue: '提示：想想看，誰讓你覺得很溫和、很好說話？', model: '圖書館的阿姨很親切，總是幫我找書。' }
      ]
    },
    pattern: [
      { key: 'yushi', id: 'ys', title: '……於是……', img: 'yushi.png',
        meaning: '先說發生了什麼事，再用「於是」說接著做的事。',
        examples: ['天黑了，於是我們打開電燈。'],
        match: [
          { id: 'pt-ys-m1', img: 'pt-cold-coat.png', front: '外面好冷，', options: ['於是我穿上厚外套。', '於是我打開冷氣吹涼。', '於是大家跑去玩水了。'], clue: '提示：好冷，接著會做什麼？', explain: '答案是「於是我穿上厚外套」：說出接著做的事。' },
          { id: 'pt-ys-m2', img: 'pt-lost-puppy.png', front: '小狗迷路了，', options: ['於是我們帶牠找主人。', '於是我們把門關起來。', '於是他自己會看地圖了。'], clue: '提示：小狗迷路，接著會做什麼？', explain: '答案是「於是我們帶牠找主人」：說出接著做的事。' },
          { id: 'pt-ys-m3', img: 'pt-dirty-hands.png', front: '玩完沙子，手髒髒的，', options: ['於是我去洗手。', '沙子很細。', '於是很沙子。'], clue: '提示：手髒了，接著會做什麼？', explain: '答案是「於是我去洗手」：說出接著做的事。' }
        ],
        conj: [
          { id: 'pt-ys-c1', full: '鉛筆斷了，於是我借了一枝新的。', img: 'pt-broken-pencil.png', sentence: '鉛筆斷了，＿＿我借了一枝新的。', options: ['……於是……', '……越來越……', '因為……，所以……'], clue: '提示：先發生一件事，接著做另一件事。數數看有幾個空格。', explain: '答案是「……於是……」：鉛筆斷了，接著借新的。' },
          { id: 'pt-ys-c2', full: '妹妹肚子餓了，於是媽媽煮了麵。', img: 'pt-cook-noodle.png', sentence: '妹妹肚子餓了，＿＿媽媽煮了麵。', options: ['……於是……', '……越來越……', '因為……，所以……'], clue: '提示：先發生一件事，接著做另一件事。數數看有幾個空格。', explain: '答案是「……於是……」：妹妹餓了，接著媽媽煮麵。' },
          { id: 'pt-ys-c3', full: '雨停了，於是大家到操場玩。', img: 'pt-rain-stop.png', sentence: '雨停了，＿＿大家到操場玩。', options: ['……於是……', '……越來越……', '因為……，所以……'], clue: '提示：先發生一件事，接著做另一件事。數數看有幾個空格。', explain: '答案是「……於是……」：雨停了，接著去操場玩。' }
        ],
        half: [
          { id: 'pt-ys-h1', front: '外面下起大雨，', clue: '提示：下大雨了，接著要做什麼？記得要說「於是」。', model: '於是我們回到教室裡。' },
          { id: 'pt-ys-h2', front: '同學跌倒了，', clue: '提示：同學跌倒，接著你會做什麼？記得要說「於是」。', model: '於是我扶他去保健室。' }
        ],
        whole: [
          { id: 'pt-ys-w1', clue: '提示：先說發生了什麼事，再用「於是」說接著做的事。', model: '鬧鐘響了，於是我馬上起床刷牙。' }
        ] },
      { key: 'yuelaiyue', id: 'yl', title: '越來越……', img: 'yuelaiyue.png',
        meaning: '「越來越」表示事情慢慢的改變，而且變得越多、越明顯。',
        examples: ['天氣越來越熱，大家都換上短袖。'],
        match: [
          { id: 'pt-yl-m1', img: 'pt-grow-tall.png', front: '弟弟每天喝牛奶，', options: ['長得越來越高了。', '牛奶是白色的。', '越來越很牛奶。'], clue: '提示：每天喝牛奶，身體慢慢怎麼了？', explain: '答案是「長得越來越高了」：說出慢慢的改變。' },
          { id: 'pt-yl-m2', img: 'pt-balloon.png', front: '我一直吹氣球，', options: ['氣球越來越大了。', '氣球是圓的。', '越來越很氣球。'], clue: '提示：一直吹，氣球慢慢怎麼了？', explain: '答案是「氣球越來越大了」：說出慢慢的改變。' },
          { id: 'pt-yl-m3', img: 'pt-dark-sky.png', front: '太陽下山了，', options: ['天色越來越暗。', '太陽是圓的。', '越來越很太陽。'], clue: '提示：太陽下山，天空慢慢怎麼了？', explain: '答案是「天色越來越暗」：說出慢慢的改變。' }
        ],
        conj: [
          { id: 'pt-yl-c1', full: '小樹越來越高大了。', img: 'pt-tree-grow.png', sentence: '小樹＿＿＿高大了。', options: ['……越來越……', '……於是……', '因為……，所以……'], clue: '提示：說慢慢改變的樣子。數數看有幾個空格。', explain: '答案是「……越來越……」：小樹慢慢變高。' },
          { id: 'pt-yl-c2', full: '雨下得越來越大聲了。', img: 'pt-heavy-rain.png', sentence: '雨下得＿＿＿大聲了。', options: ['……越來越……', '……於是……', '因為……，所以……'], clue: '提示：說慢慢改變的樣子。數數看有幾個空格。', explain: '答案是「……越來越……」：雨聲慢慢變大。' },
          { id: 'pt-yl-c3', full: '妹妹的字寫得越來越漂亮。', img: 'pt-neat-writing.png', sentence: '妹妹的字寫得＿＿＿漂亮。', options: ['……越來越……', '……於是……', '因為……，所以……'], clue: '提示：說慢慢改變的樣子。數數看有幾個空格。', explain: '答案是「……越來越……」：字慢慢變漂亮。' }
        ],
        half: [
          { id: 'pt-yl-h1', front: '我每天練習彈琴，', clue: '提示：每天練習，彈得怎麼樣了？記得要說「越來越」。', model: '彈得越來越好聽了。' },
          { id: 'pt-yl-h2', front: '冬天快到了，', clue: '提示：天氣慢慢怎麼了？記得要說「越來越」。', model: '天氣越來越冷了。' }
        ],
        whole: [
          { id: 'pt-yl-w1', clue: '提示：用「越來越」說一件慢慢改變的事。', model: '小狗吃得越來越多，身體也越來越胖。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '用「像」、「好像」把一樣東西比成另一樣東西，讓人更容易想像。', example: '課文把大家開心的笑容，比成溫暖的陽光。',
          show: { sentence: '妹妹的笑臉像一朵盛開的花。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '老師的聲音像春風一樣溫柔。', answer: true, clue: '提示：這句話有沒有把老師的聲音比成另一樣東西？', explain: '是譬喻：把老師的聲音比成春風。' },
            { id: 'rh-si-y2', sentence: '老師的聲音很溫柔。', answer: false, clue: '提示：這句話有沒有用「像」把東西比成別的東西？', explain: '不是譬喻：這句話只是說聲音很溫柔。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['回收桶像一個大胃王。', '回收桶是藍色的。'], clue: '提示：哪一句把回收桶比成別的東西？', explain: '「回收桶像一個大胃王」是譬喻。' },
            { id: 'rh-si-p2', options: ['弟弟的臉紅得像蘋果。', '弟弟的臉紅紅的。'], clue: '提示：哪一句用了「像」？', explain: '「弟弟的臉紅得像蘋果」是譬喻。' },
            { id: 'rh-si-p3', options: ['月亮好像一艘小船。', '天上有月亮。', '月亮很亮。'], clue: '提示：哪一句把月亮比成別的東西？', explain: '「月亮好像一艘小船」是譬喻。' },
            { id: 'rh-si-p4', options: ['雲朵像一團棉花糖。', '天上有雲朵。', '雲朵是白的。'], clue: '提示：哪一句把雲朵比成別的東西？', explain: '「雲朵像一團棉花糖」是譬喻。' },
            { id: 'rh-si-p5', options: ['小貓的眼睛像兩顆彈珠。', '小貓有兩隻眼睛。', '小貓在睡覺。', '我喜歡小貓。'], clue: '提示：哪一句把小貓的眼睛比成別的東西？', explain: '「小貓的眼睛像兩顆彈珠」是譬喻。' },
            { id: 'rh-si-p6', options: ['媽媽的懷抱像溫暖的棉被。', '媽媽抱著我。', '媽媽很高。', '我和媽媽去買菜。'], clue: '提示：哪一句把媽媽的懷抱比成別的東西？', explain: '「媽媽的懷抱像溫暖的棉被」是譬喻。' }
          ] },
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文裡的「漸漸」、「慢慢」、「說說笑笑」。',
          show: { sentence: '小朋友高高興興的去郊遊。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '奶奶每天都笑咪咪的。', answer: true, clue: '提示：形容奶奶的字裡，有沒有同一個字連在一起？', explain: '是疊字：「咪咪」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '奶奶每天都很開心。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['我把桌子擦得乾乾淨淨。', '我把桌子擦好了。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「乾乾淨淨」是疊字。' },
            { id: 'rh-re-p2', options: ['小貓輕輕的走過來。', '小貓走過來。'], clue: '提示：仔細聽，哪一句多了重複的字？', explain: '「輕輕」是疊字。' },
            { id: 'rh-re-p3', options: ['鞋子排得整整齊齊。', '鞋子排好了。', '鞋子像一列小火車。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「整整齊齊」是疊字。' },
            { id: 'rh-re-p4', options: ['弟弟天天都去公園。', '弟弟每一天都去公園。', '公園像一個大花園。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「天天」是疊字：「天」重複了。' },
            { id: 'rh-re-p5', options: ['小鳥在樹上嘰嘰喳喳。', '樹上有小鳥。', '小鳥像一顆小球。', '樹在對我們揮手。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「嘰嘰喳喳」是疊字。' },
            { id: 'rh-re-p6', options: ['水果切得小小的。', '水果切好了。', '西瓜像一顆大球。', '蘋果在跟我說話。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「小小」是疊字。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '同學的笑聲像清脆的鈴聲。', answer: '譬喻', clue: '提示：這句話有沒有把笑聲比成別的東西？', explain: '答案是「譬喻」：把笑聲比成鈴聲。' },
        { id: 'rh2', sentence: '路燈好像一個個守衛。', answer: '譬喻', clue: '提示：「好像」把路燈比成什麼？', explain: '答案是「譬喻」：把路燈比成守衛。' },
        { id: 'rh3', sentence: '大家開開心心的唱歌。', answer: '疊字', clue: '提示：有沒有同一個字連在一起？', explain: '答案是「疊字」：「開開心心」是疊字。' },
        { id: 'rh4', sentence: '他慢慢的走回座位。', answer: '疊字', clue: '提示：有沒有同一個字連在一起？', explain: '答案是「疊字」：「慢慢」是疊字。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E05 = d; }
})(this);

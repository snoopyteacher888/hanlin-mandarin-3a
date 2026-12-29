/* 六下（康軒）第 2 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者和友人', '嚮導和狐猴', '炎帝', '小王子'], paras: [3, 3], why: '作者和友人一起去馬丘比丘，友人還安慰作者別擔心下雨。' },
      { id: 'wh-shi', key: '事', options: ['參觀馬丘比丘古城', '爬玉山看日出', '在海邊衝浪', '參加音樂會'], paras: [4, 6], why: '作者走進古城，看到梯田、拴日石和完美的石牆。' },
      { id: 'wh-time', key: '時', options: ['一個下著細雨的日子到午後', '寒冷的冬夜', '過年那天', '一百年前'], paras: [1, 3], why: '到入口時飄起細雨，最後坐看午後人潮散去。' },
      { id: 'wh-di', key: '地', options: ['秘魯的馬丘比丘', '非洲的馬達加斯加', '埃及金字塔', '臺北動物園'], paras: [2, 2], why: '馬丘比丘位在秘魯南方的高山上。' },
      { id: 'wh-wu', key: '物', options: ['石門、拴日石、石牆、大羊駝', '變色龍、守宮', '赭鞭', '寶特瓶'], paras: [5, 8], why: '這些都是作者在古城裡看到的。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['「無解」是什麼意思？', '還不知道答案時，會想做什麼？'], why: '還沒有答案的謎，會讓人想去找答案，這就是探索的樂趣。' },
      qj: { think: ['羊駝的眼睛好像在告訴作者什麼？', '作者為什麼最後笑了？'], why: '作者明白事情不必十全十美，留些空白和想像，反而更美。' }
    },
    talkChoices: {
      k1: { good: ['我最好奇古人怎麼把大石頭搬上山，因為那些石頭有幾十噸重。', '我好奇城裡的人為什麼消失了，因為到現在都還是謎。'], bad: ['我最好奇馬丘比丘這座古城，它就蓋在非常高的山頂上。', '我想去秘魯旅行，因為可以坐很久的飛機，還能吃不同的東西。'], why: '題目要說好奇什麼、原因。「蓋在非常高的山頂上」只說地方，沒有原因；「想去秘魯」沒有說對古城的什麼好奇。' },
      k2: { good: ['留些想像，就可以自己編故事，讓事情更有趣。', '留些想像，會讓人想去查資料、學更多東西。'], bad: ['留些想像，就是有些事情先不要說出來。', '我很喜歡想像，上課常常看著窗外想事情。'], why: '題目問「留些想像」有什麼好處。「先不要說出來」只是解釋意思；「看著窗外想事情」沒有說好處。' }
    },
    hanzi: [
      { id: 'h-址', combo: { layout: 'lr', parts: [['土', 'm', '土地'], ['止', 's', '']] }, char: '址', zhuyin: 'ㄓˇ', radical: '土', strokes: 7, words: ['遺址', '地址'], say: '址，地址的址', cloze: '地＿', img: 'ruins.png', options: ['址', '止', '扯', '趾'], clue: '這個字的左邊是土字旁，右邊是「止」。', explain: '答案是「址」；「止」的左邊沒有東西，「扯」的左邊是提手旁，「趾」的左邊是足字旁。', parts: ['土', '止'], story: '左邊是土地，右邊的「止」念起來像這個字。房子停在土地上的位置，就是「地址」。', sentence: '信封上要寫清楚地址。', build: { layout: 'lr', show: ['？', '止'], answer: '土', options: ['土', '扌', '足', '木'], clue: '想一想：房子蓋在地面上的位置，左邊放什麼部首？' } },
      { id: 'h-屏', combo: { layout: 'tb', parts: [['尸', 'm', '屋子'], ['并', 's', '']] }, char: '屏', zhuyin: 'ㄅㄧㄥˇ', radical: '尸', strokes: 9, words: ['屏息', '屏住'], say: '屏，屏住的屏', cloze: '＿住', img: 'hold-breath.png', options: ['屏', '瓶', '拼', '餅'], clue: '這個字的上面是「尸」，下面是「并」。', explain: '答案是「屏」；「瓶」的右邊是「瓦」，「拼」的左邊是提手旁，「餅」的左邊是食字旁。', parts: ['尸', '并'], story: '上面是「尸」，下面的「并」念起來有點像這個字。把氣憋住、擋住，就是「屏住呼吸」。', sentence: '潛水前要先屏住呼吸。', build: { layout: 'tb', show: ['？', '并'], answer: '尸', options: ['尸', '瓦', '扌', '食'], clue: '想一想：上面放一個像屋頂的部首，是哪一個？' } },
      { id: 'h-璀', combo: { layout: 'lr', parts: [['王', 'm', '玉'], ['崔', 's', '']] }, char: '璀', zhuyin: 'ㄘㄨㄟˇ', radical: '玉', strokes: 15, words: ['璀璨', '璀璨奪目'], say: '璀，璀璨的璀', cloze: '＿璨奪目', img: 'dazzling.png', options: ['璀', '摧', '催', '崔'], clue: '這個字的左邊是玉字旁，右邊是「崔」。', explain: '答案是「璀」；「摧」的左邊是提手旁，「催」的左邊是人字旁，「崔」的左邊沒有東西。', parts: ['王', '崔'], story: '左邊是玉，右邊的「崔」念起來像這個字。美玉閃閃發光，就是「璀璨」。', sentence: '皇冠上的寶石璀璨奪目。', build: { layout: 'lr', show: ['？', '崔'], answer: '王', options: ['王', '扌', '亻', '山'], clue: '想一想：閃閃發光的美玉，左邊放什麼部首？' } },
      { id: 'h-璨', combo: { layout: 'lr', parts: [['王', 'm', '玉'], ['粲', 's', '']] }, char: '璨', zhuyin: 'ㄘㄢˋ', radical: '玉', strokes: 17, words: ['璀璨', '星光璀璨'], say: '璨，璀璨的璨', cloze: '星光璀＿', img: 'dazzling.png', options: ['璨', '燦', '粲', '餐'], clue: '這個字的左邊是玉字旁，右邊是「粲」。', explain: '答案是「璨」；「燦」的左邊是火字旁，「粲」的左邊沒有東西，「餐」的下面是「食」。', parts: ['王', '粲'], story: '左邊是玉，右邊的「粲」念起來像這個字。玉石發出明亮的光彩，就是「璨」。', sentence: '夏夜的天空星光璀璨。', build: { layout: 'lr', show: ['？', '粲'], answer: '王', options: ['王', '火', '食', '米'], clue: '想一想：玉石發出光彩，左邊放什麼部首？' } },
      { id: 'h-愜', combo: { layout: 'lr', parts: [['忄', 'm', '心'], ['匧', 's', '']] }, char: '愜', zhuyin: 'ㄑㄧㄝˋ', radical: '心', strokes: 12, words: ['愜意', '舒適愜意'], say: '愜，愜意的愜', cloze: '舒適＿意', img: 'cozy.png', options: ['愜', '篋', '俠', '峽'], clue: '這個字的左邊是豎心旁，右邊是「匧」。', explain: '答案是「愜」；「篋」的上面是竹字頭，「俠」的左邊是人字旁，「峽」的左邊是山字旁。', parts: ['忄', '匧'], story: '左邊是心，右邊的「匧」念起來有點像這個字。心裡舒服、滿足，就是「愜意」。', sentence: '躺在吊床上吹風，真是舒適愜意。', build: { layout: 'lr', show: ['？', '匧'], answer: '忄', options: ['忄', '竹', '亻', '山'], clue: '想一想：心裡覺得舒服，左邊放什麼部首？' } },
      { id: 'h-振', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['辰', 's', '']] }, char: '振', zhuyin: 'ㄓㄣˋ', radical: '手', strokes: 10, words: ['振奮', '振作'], say: '振，振作的振', cloze: '＿作', img: 'excited.png', options: ['振', '震', '賑', '晨'], clue: '這個字的左邊是提手旁，右邊是「辰」。', explain: '答案是「振」；「震」的上面是雨字頭，「賑」的左邊是貝字旁，「晨」的上面是日。', parts: ['扌', '辰'], story: '左邊是手，右邊的「辰」念起來像這個字。用手揮動、把精神提起來，就是「振作」。', sentence: '輸了比賽不要難過，要趕快振作起來。', build: { layout: 'lr', show: ['？', '辰'], answer: '扌', options: ['扌', '雨', '貝', '日'], clue: '想一想：用手揮動起來，左邊放什麼部首？' } },
      { id: 'h-氛', combo: { type: '形聲字', pict: '外面是气，表示空氣；裡面的「分」念起來像這個字。空氣中給人的感覺，就是這個字。' }, char: '氛', zhuyin: 'ㄈㄣ', radical: '气', strokes: 8, words: ['氛圍', '氣氛'], say: '氛，氣氛的氛', cloze: '氣＿', img: 'mood-mist.png', options: ['氛', '紛', '芬', '吩'], clue: '這個字的外面是气字旁，裡面是「分」。', explain: '答案是「氛」；「紛」的左邊是糸字旁，「芬」的上面是草字頭，「吩」的左邊是口字旁。', parts: ['气', '分'], story: '外面是空氣的气，裡面是「分」。空氣中瀰漫的感覺，就是「氣氛」。', sentence: '生日派對的氣氛好熱鬧。' },
      { id: 'h-序', combo: { type: '形聲字', pict: '外面是广，像房子；裡面的「予」念起來像這個字。房子旁邊排得整整齊齊的牆，後來指先後次序。' }, char: '序', zhuyin: 'ㄒㄩˋ', radical: '广', strokes: 7, words: ['井然有序', '順序'], say: '序，順序的序', cloze: '順＿', img: 'orderly.png', options: ['序', '予', '預', '抒'], clue: '這個字的外面是广字頭，裡面是「予」。', explain: '答案是「序」；「予」的外面沒有广，「預」的右邊是「頁」，「抒」的左邊是提手旁。', parts: ['广', '予'], story: '外面是房子的广，裡面是「予」。房子要一間一間排好，就是「順序」。', sentence: '請大家按照順序排隊。' },
      { id: 'h-澎', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['彭', 's', '']] }, char: '澎', zhuyin: 'ㄆㄥˊ', radical: '水', strokes: 15, words: ['澎湃', '澎湖'], say: '澎，澎湖的澎', cloze: '＿湖', img: 'surging.png', options: ['澎', '彭', '膨', '砰'], clue: '這個字的左邊是三點水，右邊是「彭」。', explain: '答案是「澎」；「彭」的左邊沒有東西，「膨」的左邊是月字旁，「砰」的左邊是石字旁。', parts: ['氵', '彭'], story: '左邊是水，右邊的「彭」念起來像這個字，像大浪拍打的聲音。浪花翻滾就是「澎湃」。', sentence: '暑假我們去澎湖看海。', build: { layout: 'lr', show: ['？', '彭'], answer: '氵', options: ['氵', '月', '石', '扌'], clue: '想一想：浪花翻滾的聲音，左邊放什麼部首？' } },
      { id: 'h-湃', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['拜', 's', '']] }, char: '湃', zhuyin: 'ㄆㄞˋ', radical: '水', strokes: 12, words: ['澎湃', '心潮澎湃'], say: '湃，澎湃的湃', cloze: '心潮澎＿', img: 'surging.png', options: ['湃', '拜', '排', '派'], clue: '這個字的左邊是三點水，右邊是「拜」。', explain: '答案是「湃」；「拜」的左邊沒有三點水，「排」的左邊是提手旁，「派」的右邊是「𠂢」。', parts: ['氵', '拜'], story: '左邊是水，右邊的「拜」念起來有點像這個字。大水翻騰的樣子，就是「澎湃」。', sentence: '看到國旗升起，大家心潮澎湃。', build: { layout: 'lr', show: ['？', '拜'], answer: '氵', options: ['氵', '扌', '木', '口'], clue: '想一想：大水翻騰的樣子，左邊放什麼部首？' } },
      { id: 'h-砌', combo: { layout: 'lr', parts: [['石', 'm', '石頭'], ['切', 's', '']] }, char: '砌', zhuyin: 'ㄑㄧˋ', radical: '石', strokes: 9, words: ['堆砌', '砌牆'], say: '砌，砌牆的砌', cloze: '＿牆', img: 'stack-stones.png', options: ['砌', '切', '沏', '礎'], clue: '這個字的左邊是石字旁，右邊是「切」。', explain: '答案是「砌」；「切」的左邊沒有東西，「沏」的左邊是三點水，「礎」的右邊是「楚」。', parts: ['石', '切'], story: '左邊是石頭，右邊的「切」念起來像這個字。把石頭一塊塊疊起來，就是「砌」。', sentence: '工人正在用磚塊砌牆。', build: { layout: 'lr', show: ['？', '切'], answer: '石', options: ['石', '氵', '木', '土'], clue: '想一想：一塊一塊疊起來的硬東西，左邊放什麼部首？' } },
      { id: 'h-梯', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['弟', 's', '']] }, char: '梯', zhuyin: 'ㄊㄧ', radical: '木', strokes: 11, words: ['梯田', '樓梯'], say: '梯，樓梯的梯', cloze: '樓＿', img: 'terraces.png', options: ['梯', '弟', '剃', '涕'], clue: '這個字的左邊是木字旁，右邊是「弟」。', explain: '答案是「梯」；「弟」的左邊沒有東西，「剃」的右邊是立刀旁，「涕」的左邊是三點水。', parts: ['木', '弟'], story: '左邊是木，右邊的「弟」念起來有點像這個字。用木頭做成、一階一階往上爬的東西，就是「梯子」。', sentence: '我們爬樓梯到五樓。', build: { layout: 'lr', show: ['？', '弟'], answer: '木', options: ['木', '刂', '氵', '扌'], clue: '想一想：古時候梯子是樹做的，左邊放什麼部首？' } },
      { id: 'h-玄', combo: { type: '象形字', pict: '像一束細細的絲線，又黑又深，看不清楚。後來指深奧、神祕。' }, char: '玄', zhuyin: 'ㄒㄩㄢˊ', radical: '玄', strokes: 5, words: ['玄妙', '玄機'], say: '玄，玄機的玄', cloze: '＿機', img: 'mysterious.png', options: ['玄', '弦', '炫', '眩'], clue: '這個字只有五筆，上面一點一橫，下面像一束絲。', explain: '答案是「玄」；「弦」的左邊是弓字旁，「炫」的左邊是火字旁，「眩」的左邊是目字旁。', parts: ['亠', '幺'], story: '像一束又黑又細的絲線，看不清楚。深奧神祕的道理，就是「玄妙」。', sentence: '這道題目暗藏玄機，要仔細想。' },
      { id: 'h-拴', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['全', 's', '']] }, char: '拴', zhuyin: 'ㄕㄨㄢ', radical: '手', strokes: 9, words: ['拴日石', '拴緊'], say: '拴，拴緊的拴', cloze: '＿緊', img: 'sun-stone.png', options: ['拴', '全', '栓', '詮'], clue: '這個字的左邊是提手旁，右邊是「全」。', explain: '答案是「拴」；「全」的左邊沒有東西，「栓」的左邊是木字旁，「詮」的左邊是言字旁。', parts: ['扌', '全'], story: '左邊是手，右邊的「全」念起來有點像這個字。用手拿繩子把東西綁住，就是「拴」。', sentence: '爺爺把小船拴緊在岸邊的木樁上。', build: { layout: 'lr', show: ['？', '全'], answer: '扌', options: ['扌', '木', '言', '亻'], clue: '想一想：用手拿繩子綁起來，左邊放什麼部首？' } },
      { id: 'h-眸', combo: { layout: 'lr', parts: [['目', 'm', '眼睛'], ['牟', 's', '']] }, char: '眸', zhuyin: 'ㄇㄡˊ', radical: '目', strokes: 11, words: ['回眸', '明眸'], say: '眸，明眸的眸', cloze: '明＿', img: 'look-back.png', options: ['眸', '牟', '謀', '哞'], clue: '這個字的左邊是目字旁，右邊是「牟」。', explain: '答案是「眸」；「牟」的左邊沒有東西，「謀」的左邊是言字旁，「哞」的左邊是口字旁。', parts: ['目', '牟'], story: '左邊是眼睛，右邊的「牟」念起來像這個字。眼睛裡黑黑亮亮的瞳仁，就是「眸」。', sentence: '小女孩有一雙明眸，閃閃發亮。', build: { layout: 'lr', show: ['？', '牟'], answer: '目', options: ['目', '言', '口', '日'], clue: '想一想：和眼睛有關，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-遺址', cloze: true, clozeOptions: ['遺址', '商店', '學校', '公園'], word: '遺址', meaning: '古代留下來的建築或地方的殘跡。', example: '考古學家在山上發現了古城的＿＿。', img: 'ruins.png', options: ['遺址', '梯田', '回眸', '玄妙'] },
      { id: 'v-屏息', cloze: true, clozeOptions: ['屏息', '大笑', '打呵欠', '吵鬧'], word: '屏息', meaning: '緊張或專心時，暫時停住呼吸。', example: '魔術師表演最後一招時，大家都＿＿觀看。', img: 'hold-breath.png', options: ['屏息', '堆砌', '璀璨', '澎湃'] },
      { id: 'v-翻山越嶺', cloze: true, clozeOptions: ['翻山越嶺', '原地踏步', '坐享其成', '足不出戶'], word: '翻山越嶺', meaning: '爬過一座又一座高峰，路途很辛苦。', example: '郵差＿＿＿＿，把信送到山上的部落。', img: 'cross-mountains.png', options: ['翻山越嶺', '愜意', '遺址', '異曲同工'] },
      { id: 'v-璀璨', cloze: true, clozeOptions: ['璀璨', '黯淡', '灰暗', '模糊'], word: '璀璨', meaning: '光彩明亮耀眼。', example: '跨年夜的煙火＿＿美麗。', img: 'dazzling.png', options: ['璀璨', '振奮', '拾級而上', '回眸'] },
      { id: 'v-愜意', cloze: true, clozeOptions: ['愜意', '難受', '緊張', '痛苦'], word: '愜意', meaning: '舒服又暢快。', example: '泡在溫泉裡，真是＿＿。', img: 'cozy.png', options: ['愜意', '氛圍', '殘敗不全', '屏息'] },
      { id: 'v-振奮', cloze: true, clozeOptions: ['振奮', '沮喪', '疲倦', '失望'], word: '振奮', meaning: '精神大好，興致高昂。', example: '聽到球隊贏了，全班都很＿＿。', img: 'excited.png', options: ['振奮', '梯田', '玄妙', '翻山越嶺'] },
      { id: 'v-氛圍', cloze: true, clozeOptions: ['氛圍', '桌子', '價錢', '重量'], word: '氛圍', meaning: '某個地方給人的整體感覺。', example: '聖誕節的街上充滿歡樂的＿＿。', img: 'mood-mist.png', options: ['氛圍', '堆砌', '興味盎然', '愜意'] },
      { id: 'v-拾級而上', cloze: true, clozeOptions: ['拾級而上', '一路下滑', '原地不動', '跳進水裡'], word: '拾級而上', meaning: '踏著臺階一層層往高處走。', example: '我們沿著石階＿＿＿＿，來到山頂的小廟。', img: 'climb-steps.png', options: ['拾級而上', '遺址', '澎湃', '百思不得其解'] },
      { id: 'v-井然有序', cloze: true, clozeOptions: ['井然有序', '亂七八糟', '雜亂無章', '東倒西歪'], word: '井然有序', meaning: '排列整齊，條理分明，一點都不亂。', example: '圖書館的書排得＿＿＿＿。', img: 'orderly.png', options: ['井然有序', '回眸', '振奮', '璀璨'] },
      { id: 'v-澎湃', cloze: true, clozeOptions: ['澎湃', '平靜', '冷淡', '無聊'], word: '澎湃', meaning: '心情激動，像大浪翻滾。', example: '站上頒獎臺時，他心中＿＿不已。', img: 'surging.png', options: ['澎湃', '拴日石', '氛圍', '嘆為觀止'] },
      { id: 'v-堆砌', cloze: true, clozeOptions: ['堆砌', '拆掉', '推倒', '挖空'], word: '堆砌', meaning: '把石頭或磚塊一層層疊起來。', example: '農夫用石頭＿＿出一道矮牆。', img: 'stack-stones.png', options: ['堆砌', '屏息', '玄妙', '異曲同工'] },
      { id: 'v-梯田', cloze: true, clozeOptions: ['梯田', '沙灘', '操場', '馬路'], word: '梯田', meaning: '在山坡上開出一層層像臺階的耕地。', example: '山坡上的＿＿種滿了綠油油的稻子。', img: 'terraces.png', options: ['梯田', '愜意', '井然有序', '殘敗不全'] },
      { id: 'v-嘆為觀止', cloze: true, clozeOptions: ['嘆為觀止', '平淡無奇', '索然無味', '不值一提'], word: '嘆為觀止', meaning: '讚美看到的景物好到了極點。', example: '太魯閣的峽谷風景，讓遊客＿＿＿＿。', img: 'amazing-view.png', options: ['嘆為觀止', '堆砌', '翻山越嶺', '振奮'] },
      { id: 'v-殘敗不全', cloze: true, clozeOptions: ['殘敗不全', '完好如新', '堅固耐用', '整整齊齊'], word: '殘敗不全', meaning: '破舊損壞，缺了很多部分。', example: '地震過後，老廟的屋頂＿＿＿＿。', img: 'broken-wall.png', options: ['殘敗不全', '璀璨', '回眸', '氛圍'] },
      { id: 'v-玄妙', cloze: true, clozeOptions: ['玄妙', '簡單', '普通', '明白'], word: '玄妙', meaning: '深奧神奇，讓人想不通。', example: '星星為什麼會閃爍？這道理真＿＿。', img: 'mysterious.png', options: ['玄妙', '梯田', '拾級而上', '澎湃'] },
      { id: 'v-拴日石', cloze: true, clozeOptions: ['拴日石', '溜滑梯', '鉛筆盒', '電風扇'], word: '拴日石', meaning: '馬丘比丘一塊凸起的巨岩，能用影子看出時間。', example: '古人看＿＿＿的影子，就知道現在幾點。', img: 'sun-stone.png', options: ['拴日石', '遺址', '興味盎然', '屏息'] },
      { id: 'v-興味盎然', cloze: true, clozeOptions: ['興味盎然', '無精打采', '意興闌珊', '昏昏欲睡'], word: '興味盎然', meaning: '覺得非常有趣，很想知道更多。', example: '弟弟＿＿＿＿的看著螞蟻搬家。', img: 'curious.png', options: ['興味盎然', '堆砌', '愜意', '嘆為觀止'] },
      { id: 'v-異曲同工', cloze: true, clozeOptions: ['異曲同工', '一無是處', '天差地遠', '毫不相干'], word: '異曲同工', meaning: '方法不一樣，卻一樣巧妙。', example: '兩位畫家的作品風格不同，卻有＿＿＿＿之妙。', img: 'same-skill.png', options: ['異曲同工', '振奮', '玄妙', '梯田'] },
      { id: 'v-百思不得其解', cloze: true, clozeOptions: ['百思不得其解', '一看就明白', '恍然大悟', '豁然開朗'], word: '百思不得其解', meaning: '想了又想，還是一頭霧水。', example: '魔術師怎麼把兔子變不見的？我＿＿＿＿＿＿。', img: 'puzzled.png', options: ['百思不得其解', '拴日石', '氛圍', '璀璨'] },
      { id: 'v-回眸', cloze: true, clozeOptions: ['回眸', '閉眼', '低頭', '睡覺'], word: '回眸', meaning: '轉過頭來看。', example: '小鹿跑遠前，又＿＿看了我們一眼。', img: 'look-back.png', options: ['回眸', '殘敗不全', '井然有序', '遺址'] }
    ],
    charwords: [
      { id: 'cw-址', char: '址', img: 'cw-envelope.png', charMeaning: '所在的位置。', word: '地址', meaning: '住的地方或建築物所在的位置。', example: '信封上要寫清楚＿＿。', options: ['地址', '屏住', '振作', '氣氛'] },
      { id: 'cw-屏', char: '屏', img: 'cw-dive.png', charMeaning: '憋住。', word: '屏住', meaning: '憋住，不讓氣出來。', example: '潛水前要先＿＿呼吸。', options: ['屏住', '順序', '澎湖', '砌牆'] },
      { id: 'cw-璀', char: '璀', img: 'cw-crown.png', charMeaning: '光彩明亮。', word: '璀璨奪目', meaning: '光彩耀眼，讓人看得目不轉睛。', example: '皇冠上的寶石＿＿＿＿。', options: ['璀璨奪目', '心潮澎湃', '舒適愜意', '樓梯'] },
      { id: 'cw-璨', char: '璨', img: 'cw-starry-night.png', charMeaning: '明亮的光彩。', word: '星光璀璨', meaning: '滿天的星星閃閃發亮。', example: '夏夜的天空＿＿＿＿。', options: ['星光璀璨', '璀璨奪目', '玄機', '拴緊'] },
      { id: 'cw-愜', char: '愜', img: 'cw-hammock.png', charMeaning: '舒服滿足。', word: '舒適愜意', meaning: '舒服又自在。', example: '躺在吊床上吹風，真是＿＿＿＿。', options: ['舒適愜意', '明眸', '地址', '氣氛'] },
      { id: 'cw-振', char: '振', img: 'cw-cheer-up.png', charMeaning: '提起精神。', word: '振作', meaning: '把精神提起來，不再難過。', example: '輸了比賽不要難過，要趕快＿＿起來。', options: ['振作', '屏住', '順序', '砌牆'] },
      { id: 'cw-氛', char: '氛', img: 'cw-party.png', charMeaning: '周圍的感覺。', word: '氣氛', meaning: '一個地方給人的感覺。', example: '生日派對的＿＿好熱鬧。', options: ['氣氛', '澎湖', '樓梯', '玄機'] },
      { id: 'cw-序', char: '序', img: 'cw-line-up.png', charMeaning: '先後的次第。', word: '順序', meaning: '事情先後的排列。', example: '請大家按照＿＿排隊。', options: ['順序', '拴緊', '明眸', '地址'] },
      { id: 'cw-澎', char: '澎', img: 'cw-penghu-sea.png', charMeaning: '浪花翻騰。', word: '澎湖', meaning: '臺灣西邊海上的群島。', example: '暑假我們去＿＿看海。', options: ['澎湖', '振作', '氣氛', '屏住'] },
      { id: 'cw-湃', char: '湃', img: 'cw-flag-raise.png', charMeaning: '大水翻騰。', word: '心潮澎湃', meaning: '心情激動得像浪潮翻滾。', example: '看到國旗升起，大家＿＿＿＿。', options: ['心潮澎湃', '星光璀璨', '舒適愜意', '順序'] },
      { id: 'cw-砌', char: '砌', img: 'cw-brick-wall.png', charMeaning: '一塊塊疊起來。', word: '砌牆', meaning: '用磚頭或石頭疊成牆。', example: '工人正在用磚塊＿＿。', options: ['砌牆', '樓梯', '玄機', '澎湖'] },
      { id: 'cw-梯', char: '梯', img: 'cw-stairs.png', charMeaning: '一階一階往上的東西。', word: '樓梯', meaning: '房子裡一階一階上下樓的通道。', example: '我們爬＿＿到五樓。', options: ['樓梯', '拴緊', '地址', '振作'] },
      { id: 'cw-玄', char: '玄', img: 'cw-tricky-puzzle.png', charMeaning: '深奧神祕。', word: '玄機', meaning: '藏在裡面、不容易看出來的巧妙道理。', example: '這道題目暗藏＿＿，要仔細想。', options: ['玄機', '明眸', '氣氛', '砌牆'] },
      { id: 'cw-拴', char: '拴', img: 'cw-tie-boat.png', charMeaning: '用繩子綁。', word: '拴緊', meaning: '用繩子牢牢綁好，不讓它跑掉。', example: '爺爺把小船＿＿在岸邊的木樁上。', options: ['拴緊', '順序', '澎湖', '樓梯'] },
      { id: 'cw-眸', char: '眸', img: 'cw-bright-eyes.png', charMeaning: '眼睛。', word: '明眸', meaning: '明亮的眼睛。', example: '小女孩有一雙＿＿，閃閃發亮。', options: ['明眸', '玄機', '地址', '屏住'] }
    ],
    idioms: [
      { id: 'i-一蹶不振', situationImg: 'id-give-up.png',
        anim: { bg: 'school', a: { kid: ['🧒', 35, 60, 14], ball: ['⚽', 60, 64, 10], cloud: ['🌧️', 35, 30, 12] },
          s: [['哥哥踢球輸了一場比賽。', [['in', 'kid'], ['pop', 'ball']]],
            ['從此再也不想練習。', [['pop', 'cloud'], ['shake', 'kid']]],
            ['整天垂頭喪氣，什麼都不做。', [['bow', 'kid']]]] },
        idiom: '一蹶不振', char: '振', meaning: '跌了一次就再也站不起來，比喻遇到失敗就從此沒有精神。', example: '雖然考試失利，他並沒有一蹶不振，反而更加努力。', situation: '哥哥踢球輸了一場比賽，從此再也不想練習，整天垂頭喪氣。',
        fill: { options: ['那家店被大火燒毀後就＿＿＿＿，再也沒有開門。', '她跌倒後馬上爬起來繼續跑，沒有＿＿＿＿。'], clue: '提示：哪一句是說失敗後再也振作不起來？', explain: '第一句用得對：店燒毀後就沒再開。第二句她馬上爬起來，正好相反。' } },
      { id: 'i-振奮人心', situationImg: 'id-goal-cheer.png',
        anim: {
          fix: { a: { goal: ['net', 84, 58, 26], ball: ['⚽', 56, 74, 8], cup: ['🏆', 35, 24, 11] }, s: { 1: [['mv', 'ball', [84, 64, 1200]]], 2: [['in', 'cup'], ['bob', 'a'], ['bob', 'b']] } },
          bg: 'park', a: { a: ['🧒', 25, 62, 12], b: ['👧', 45, 62, 12], trophy: ['🏆', 70, 50, 14] },
          s: [['比賽最後一秒，球進了！', [['in', 'a'], ['in', 'b']]],
            ['我們拿到冠軍。', [['pop', 'trophy'], ['grow', 'trophy']]],
            ['大家又叫又跳，好高興。', [['jump', 'a'], ['jump', 'b']]]] },
        idiom: '振奮人心', char: '振', meaning: '讓大家的精神都提起來，覺得很興奮。', example: '醫生研發出新藥，這真是振奮人心的好消息。', situation: '比賽最後一秒球進了，我們拿到冠軍，大家又叫又跳。',
        fill: { options: ['救難隊救出了受困的小朋友，真是＿＿＿＿的消息。', '下雨天比賽取消，大家都很失望，這消息一點也不＿＿＿＿。'], clue: '提示：哪一句是說讓大家很興奮？', explain: '第一句用得對：救出小朋友讓人高興。第二句大家很失望，正好相反。' } },
      { id: 'i-故弄玄虛', situationImg: 'id-fake-magic.png',
        anim: { bg: 'room', a: { kid: ['🧑', 40, 60, 14], hat: ['🎩', 65, 58, 12], q: ['❓', 40, 38, 10] },
          s: [['哥哥說要表演厲害的魔術。', [['in', 'kid'], ['pop', 'hat']]],
            ['他揮來揮去、念了好久咒語。', [['wig', 'kid'], ['shake', 'hat']]],
            ['結果帽子裡什麼也沒有。', [['pop', 'q'], ['spin', 'hat']]]] },
        idiom: '故弄玄虛', char: '玄', meaning: '故意把簡單的事弄得很神祕，讓人摸不著頭腦。', example: '他說話故弄玄虛，其實只是想吸引大家注意。', situation: '哥哥揮來揮去、念了好久咒語，結果帽子裡什麼也沒有。',
        fill: { options: ['他講話老是＿＿＿＿，說了半天大家還是聽不懂。', '老師把題目解釋得清清楚楚，一點也不＿＿＿＿。'], clue: '提示：哪一句是說故意弄得很神祕？', explain: '第一句用得對：故意講得讓人聽不懂。第二句老師講得很清楚，正好相反。' } },
      { id: 'i-長幼有序', situationImg: 'id-family-dinner.png',
        anim: { bg: 'home', a: { gp: ['👴', 30, 60, 14], dad: ['👨', 50, 60, 14], kid: ['🧒', 70, 62, 12] },
          s: [['過年吃團圓飯。', [['in', 'gp'], ['in', 'dad'], ['in', 'kid']]],
            ['大家請爺爺先夾菜。', [['bow', 'dad'], ['bow', 'kid']]],
            ['爺爺笑呵呵的說謝謝。', [['bob', 'gp']]]] },
        idiom: '長幼有序', char: '序', meaning: '年紀大的和年紀小的，有先後的禮貌和規矩。', example: '我們家吃飯長幼有序，一定先請長輩動筷子。', situation: '過年吃團圓飯，大家請爺爺先夾菜，爺爺笑呵呵的說謝謝。',
        fill: { options: ['奶奶家很重視＿＿＿＿，晚輩都會先向長輩問好。', '弟弟搶在爺爺前面拿最大的蛋糕，真不懂＿＿＿＿。'], clue: '提示：哪一句是說有禮貌、照輩分先後？', explain: '第一句用得對：晚輩先向長輩問好。第二句弟弟搶在爺爺前面，沒有做到。' } },
      { id: 'i-回眸一笑', situationImg: 'id-turn-smile.png',
        anim: { bg: 'park', a: { girl: ['👧', 60, 60, 14], kid: ['🧒', 25, 62, 12], heart: ['💖', 60, 38, 10] },
          s: [['妹妹走在前面。', [['in', 'girl'], ['in', 'kid']]],
            ['聽到我叫她，轉過頭來。', [['spin', 'girl']]],
            ['給了我一個甜甜的微笑。', [['pop', 'heart'], ['bob', 'girl']]]] },
        idiom: '回眸一笑', char: '眸', meaning: '轉過頭來，露出一個微笑。', example: '照片裡的小女孩回眸一笑，可愛極了。', situation: '妹妹走在前面，聽到我叫她，轉過頭來給我一個甜甜的微笑。',
        fill: { options: ['小貓走到門口，＿＿＿＿，好像在跟我說再見。', '他氣呼呼的走掉，頭也不回，根本沒有＿＿＿＿。'], clue: '提示：哪一句是說轉頭微笑？', explain: '第一句用得對：小貓轉頭像在微笑。第二句他頭也不回，正好相反。' } },
      { id: 'i-屏氣凝神', situationImg: 'id-focus-shot.png',
        anim: {
          fix: { a: { k1: ['👧', 12, 64, 11], k2: ['👦', 62, 66, 11] }, s: { 1: [['wig', 'k1'], ['wig', 'k2']], 3: [['mv', 'ball', [80, 42, 1200]], ['jump', 'kid'], ['jump', 'k1'], ['jump', 'k2']] } },
          bg: 'school', a: { kid: ['🧒', 30, 60, 14], ball: ['🏀', 50, 50, 10], hoop: ['🥅', 80, 40, 14] },
          s: [['最後一球，大家都看著他。', [['in', 'kid'], ['in', 'hoop']]],
            ['他憋住氣，專心瞄準。', [['pop', 'ball']]],
            ['一投，球進了！', [['mv', 'ball', 80, 42], ['jump', 'kid']]]] },
        idiom: '屏氣凝神', char: '屏', meaning: '憋住氣，把精神全部集中起來，形容非常專心。', example: '比賽到了最緊張的時候，觀眾都屏氣凝神。', situation: '最後一球大家都看著他，他憋住氣專心瞄準，一投就進了。',
        fill: { options: ['醫生＿＿＿＿的幫病人縫合傷口。', '他一邊看電視一邊寫功課，一點也不＿＿＿＿。'], clue: '提示：哪一句是說非常專心？', explain: '第一句用得對：醫生非常專心。第二句他一心二用，正好相反。' } }
    ],
    fix: [
      { id: 'fx-址', char: '址', wrong: '止', sentence: '這裡是古代王宮的舊址。', options: ['址', '止', '趾'], clue: '這裡是說原來的位置，想一想，哪一個字的左邊是土字旁？', explain: '要改成「址」。原來的位置是「舊址」；「止」是停止的止。' },
      { id: 'fx-屏', char: '屏', wrong: '瓶', sentence: '大家屏氣看著小貓走過屋頂。', options: ['屏', '瓶', '拼'], clue: '這裡是說憋住氣，想一想，哪一個字的上面是「尸」？', explain: '要改成「屏」。憋住氣是「屏氣」；「瓶」是瓶子的瓶。' },
      { id: 'fx-璀', char: '璀', wrong: '摧', sentence: '城市的夜景燈光璀璨。', options: ['璀', '摧', '催'], clue: '這裡是說光彩明亮，想一想，哪一個字的左邊是玉字旁？', explain: '要改成「璀」。光彩明亮是「璀璨」；「摧」是摧毀的摧。' },
      { id: 'fx-璨', char: '璨', wrong: '燦', sentence: '她的鑽石項鍊璀璨耀眼。', options: ['璨', '燦', '餐'], clue: '這裡是說玉石般的光彩，想一想，哪一個字的左邊是玉字旁？', explain: '要改成「璨」。玉石般的光彩是「璀璨」；「燦」是燦爛的燦。' },
      { id: 'fx-愜', char: '愜', wrong: '俠', sentence: '週末在家看書，十分愜意。', options: ['愜', '俠', '峽'], clue: '這裡是說心裡舒服，想一想，哪一個字的左邊是豎心旁？', explain: '要改成「愜」。心裡舒服是「愜意」；「俠」是俠客的俠。' },
      { id: 'fx-振', char: '振', wrong: '震', sentence: '老鷹振翅飛向天空。', options: ['振', '震', '晨'], clue: '這裡是說揮動翅膀，想一想，哪一個字的左邊是提手旁？', explain: '要改成「振」。揮動翅膀是「振翅」；「震」是地震的震。' },
      { id: 'fx-氛', char: '氛', wrong: '紛', sentence: '教室裡的氣氛很輕鬆。', options: ['氛', '紛', '芬'], clue: '這裡是說周圍的感覺，想一想，哪一個字的外面是气字旁？', explain: '要改成「氛」。周圍的感覺是「氣氛」；「紛」是紛亂的紛。' },
      { id: 'fx-序', char: '序', wrong: '予', sentence: '這本書的序言寫得很好。', options: ['序', '予', '預'], clue: '這裡是說書前面的介紹文字，想一想，哪一個字的外面是广字頭？', explain: '要改成「序」。書前面的介紹是「序言」；「予」是給予的予。' },
      { id: 'fx-澎', char: '澎', wrong: '彭', sentence: '海浪聲澎湃有力。', options: ['澎', '彭', '膨'], clue: '這裡是說大浪翻騰，想一想，哪一個字的左邊是三點水？', explain: '要改成「澎」。大浪翻騰是「澎湃」；「彭」是姓氏的彭。' },
      { id: 'fx-湃', char: '湃', wrong: '拜', sentence: '比賽的最後一分鐘，觀眾的心情澎湃。', options: ['湃', '拜', '排'], clue: '這裡是說心情激動，想一想，哪一個字的左邊是三點水？', explain: '要改成「湃」。心情激動是「澎湃」；「拜」是拜訪的拜。' },
      { id: 'fx-砌', char: '砌', wrong: '切', sentence: '奶奶家的老房子是用紅磚砌成的。', options: ['砌', '切', '沏'], clue: '這裡是說一塊塊疊起來，想一想，哪一個字的左邊是石字旁？', explain: '要改成「砌」。用磚塊疊起來是「砌」；「切」是切菜的切。' },
      { id: 'fx-梯', char: '梯', wrong: '弟', sentence: '消防員架起長長的雲梯。', options: ['梯', '弟', '涕'], clue: '這裡是說往上爬的工具，想一想，哪一個字的左邊是木字旁？', explain: '要改成「梯」。消防車上的長梯是「雲梯」；「弟」是弟弟的弟。' },
      { id: 'fx-玄', char: '玄', wrong: '弦', sentence: '推開大門就是寬敞的玄關。', options: ['玄', '弦', '炫'], clue: '這裡是說進門的地方，想一想，哪一個字只有五筆、沒有部首在旁邊？', explain: '要改成「玄」。進門的地方是「玄關」；「弦」是琴弦的弦。' },
      { id: 'fx-拴', char: '拴', wrong: '栓', sentence: '請把小狗用繩子拴好。', options: ['拴', '栓', '全'], clue: '這裡是說用繩子綁住，想一想，哪一個字的左邊是提手旁？', explain: '要改成「拴」。用繩子綁住是「拴」；「栓」是消防栓的栓。' },
      { id: 'fx-眸', char: '眸', wrong: '謀', sentence: '她的雙眸像星星一樣明亮。', options: ['眸', '謀', '牟'], clue: '這裡是說眼睛，想一想，哪一個字的左邊是目字旁？', explain: '要改成「眸」。眼睛是「雙眸」；「謀」是計謀的謀。' }
    ],
    similar: [
      { id: 's1', meaning: '「地＿」是住的地方所在的位置。', sentence: '請在包裹上寫好地＿。', frame: '地＿', options: ['址', '止'], answer: '址', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「址」；「止」是停止的止，左邊沒有土字旁。' },
      { id: 's2', meaning: '「停＿」是不再繼續。', sentence: '比賽因為下雨而停＿。', frame: '停＿', options: ['止', '址'], answer: '止', clue: '提示：這個字的左邊沒有土字旁。', explain: '答案是「止」；「址」是地址的址，左邊是土字旁。' },
      { id: 's3', meaning: '「＿作」是把精神提起來。', sentence: '跌倒了要趕快＿作起來。', frame: '＿作', options: ['振', '震'], answer: '振', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「振」；「震」是地震的震，上面是雨字頭。' },
      { id: 's4', meaning: '「地＿」是大地搖晃起來。', sentence: '半夜發生地＿，大家都醒了。', frame: '地＿', options: ['震', '振'], answer: '震', clue: '提示：這個字的上面是雨字頭。', explain: '答案是「震」；「振」是振作的振，左邊是提手旁。' },
      { id: 's5', meaning: '「＿牆」是用磚頭疊成牆。', sentence: '工人正在＿牆。', frame: '＿牆', options: ['砌', '切'], answer: '砌', clue: '提示：這個字的左邊是石字旁。', explain: '答案是「砌」；「切」是切菜的切，左邊沒有石字旁。' },
      { id: 's6', meaning: '「＿菜」是用刀把菜分開。', sentence: '媽媽在廚房＿菜。', frame: '＿菜', options: ['切', '砌'], answer: '切', clue: '提示：這個字的左邊沒有石字旁。', explain: '答案是「切」；「砌」是砌牆的砌，左邊是石字旁。' },
      { id: 's7', meaning: '「樓＿」是一階一階上下樓的通道。', sentence: '我們走樓＿下去。', frame: '樓＿', options: ['梯', '弟'], answer: '梯', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「梯」；「弟」是弟弟的弟，左邊沒有木字旁。' },
      { id: 's8', meaning: '「兄＿」是哥哥和比自己小的男孩。', sentence: '他們兄＿兩人感情很好。', frame: '兄＿', options: ['弟', '梯'], answer: '弟', clue: '提示：這個字的左邊沒有木字旁。', explain: '答案是「弟」；「梯」是樓梯的梯，左邊是木字旁。' },
      { id: 's9', meaning: '「＿住」是用繩子綁住。', sentence: '把氣球＿住，才不會飛走。', frame: '＿住', options: ['拴', '栓'], answer: '拴', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「拴」；「栓」是消防栓的栓，左邊是木字旁。' },
      { id: 's10', meaning: '「消防＿」是路邊接水救火的裝置。', sentence: '消防＿旁邊不能停車。', frame: '消防＿', options: ['栓', '拴'], answer: '栓', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「栓」；「拴」是拴住的拴，左邊是提手旁。' },
      { id: 's11', meaning: '「＿機」是藏在裡面不容易看出的巧妙道理。', sentence: '這幅畫裡藏著＿機。', frame: '＿機', options: ['玄', '弦'], answer: '玄', clue: '提示：這個字的左邊沒有弓字旁。', explain: '答案是「玄」；「弦」是琴弦的弦，左邊是弓字旁。' },
      { id: 's12', meaning: '「琴＿」是樂器上用來彈的細線。', sentence: '吉他的琴＿斷了一根。', frame: '琴＿', options: ['弦', '玄'], answer: '弦', clue: '提示：這個字的左邊是弓字旁。', explain: '答案是「弦」；「玄」是玄機的玄，左邊沒有弓字旁。' }
    ],
    listen: [
      { id: 'l1', text: '古代留下來的建築或地方的殘跡。', answer: 0, options: [{ text: '遺址', img: 'ruins.png' }, { text: '梯田', img: 'terraces.png' }, { text: '拴日石', img: 'sun-stone.png' }, { text: '氛圍', img: 'mood-mist.png' }] },
      { id: 'l2', text: '緊張或專心時，暫時停住呼吸。', answer: 0, options: [{ text: '屏息', img: 'hold-breath.png' }, { text: '回眸', img: 'look-back.png' }, { text: '振奮', img: 'excited.png' }, { text: '愜意', img: 'cozy.png' }] },
      { id: 'l3', text: '光彩明亮耀眼。', answer: 0, options: [{ text: '璀璨', img: 'dazzling.png' }, { text: '玄妙', img: 'mysterious.png' }, { text: '澎湃', img: 'surging.png' }, { text: '堆砌', img: 'stack-stones.png' }] },
      { id: 'l4', text: '踏著臺階一層層往高處走。', answer: 0, options: [{ text: '拾級而上', img: 'climb-steps.png' }, { text: '翻山越嶺', img: 'cross-mountains.png' }, { text: '井然有序', img: 'orderly.png' }, { text: '嘆為觀止', img: 'amazing-view.png' }] },
      { id: 'l5', text: '心情激動，像大浪翻滾。', answer: 0, options: [{ text: '澎湃', img: 'surging.png' }, { text: '愜意', img: 'cozy.png' }, { text: '屏息', img: 'hold-breath.png' }, { text: '璀璨', img: 'dazzling.png' }] },
      { id: 'l6', text: '在山坡上開出一層層像臺階的耕地。', answer: 0, options: [{ text: '梯田', img: 'terraces.png' }, { text: '遺址', img: 'ruins.png' }, { text: '堆砌', img: 'stack-stones.png' }, { text: '殘敗不全', img: 'broken-wall.png' }] },
      { id: 'l7', text: '覺得非常有趣，很想知道更多。', answer: 0, options: [{ text: '興味盎然', img: 'curious.png' }, { text: '百思不得其解', img: 'puzzled.png' }, { text: '異曲同工', img: 'same-skill.png' }, { text: '振奮', img: 'excited.png' }] },
      { id: 'l8', text: '轉過頭來看。', answer: 0, options: [{ text: '回眸', img: 'look-back.png' }, { text: '屏息', img: 'hold-breath.png' }, { text: '玄妙', img: 'mysterious.png' }, { text: '氛圍', img: 'mood-mist.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的樣子，說說看。',
      /* 短語一：ＡＡＢＢ＋的＋東西（課文的「彎彎曲曲的石頭路」） */
      intro: { example: '彎彎曲曲的小路', img: 'ph-winding-path.png',
        parts: [{ text: '彎彎曲曲', role: '樣子' }, { text: '的' }, { text: '小路', role: '東西' }],
        explain: '把兩個字各重複一次，變成「ＡＡＢＢ」，放在「的」前面，東西的樣子就更清楚。' },
      pick: [
        { id: 'ph1', img: 'ph-winding-path.png', before: '', join: '的', noun: '小路', ask: '怎麼樣的小路', look: '再看看圖片，小路在山坡上繞來繞去。', options: ['彎彎曲曲', '整整齊齊', '熱熱鬧鬧', '安安靜靜'], clue: '提示：路是直的還是繞來繞去？', explain: '答案是「彎彎曲曲」，是「彎彎曲曲的小路」。' },
        { id: 'ph2', img: 'ph-roofs.png', before: '', join: '的', noun: '屋頂', ask: '怎麼樣的屋頂', look: '再看看圖片，山坡上的屋頂有的高、有的低。', options: ['高高低低', '彎彎曲曲', '乾乾淨淨', '安安靜靜'], clue: '提示：屋頂有高有低。', explain: '答案是「高高低低」，是「高高低低的屋頂」。' },
        { id: 'ph3', img: 'ph-clean-room.png', before: '', join: '的', noun: '教室', ask: '怎麼樣的教室', look: '再看看圖片，打掃完的教室地板亮晶晶。', options: ['乾乾淨淨', '熱熱鬧鬧', '高高低低', '彎彎曲曲'], clue: '提示：打掃完了，一點灰塵也沒有。', explain: '答案是「乾乾淨淨」，是「乾乾淨淨的教室」。' },
        { id: 'ph4', img: 'ph-market.png', before: '', join: '的', noun: '市場', ask: '怎麼樣的市場', look: '再看看圖片，市場裡人來人往，大家在叫賣。', options: ['熱熱鬧鬧', '安安靜靜', '乾乾淨淨', '整整齊齊'], clue: '提示：人很多、聲音很多。', explain: '答案是「熱熱鬧鬧」，是「熱熱鬧鬧的市場」。' },
        { id: 'ph5', img: 'ph-library.png', before: '', join: '的', noun: '圖書館', ask: '怎麼樣的圖書館', look: '再看看圖片，大家都在專心看書，沒有人說話。', options: ['安安靜靜', '熱熱鬧鬧', '高高低低', '彎彎曲曲'], clue: '提示：沒有人說話。', explain: '答案是「安安靜靜」，是「安安靜靜的圖書館」。' },
        { id: 'ph6', img: 'ph-bookshelf.png', before: '', join: '的', noun: '書櫃', ask: '怎麼樣的書櫃', look: '再看看圖片，書一本一本排得好好的。', options: ['整整齊齊', '彎彎曲曲', '熱熱鬧鬧', '高高低低'], clue: '提示：書排得一點也不亂。', explain: '答案是「整整齊齊」，是「整整齊齊的書櫃」。' }
      ],
      say: [],
      /* 第二個短語：Ａ＋極了（課文的「像極了一個巨人」） */
      phrase2: {
        intro: { example: '美極了', img: 'pq-beautiful.png',
          parts: [{ text: '美', role: '怎麼樣' }, { text: '極了', role: '非常' }],
          explain: '在形容的字後面加上「極了」，表示程度非常高。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-beautiful.png', before: '', join: '', noun: '極了', ask: '怎麼樣極了', look: '再看看圖片，夕陽把山染成金黃色。', options: ['美', '累', '冷', '香'], clue: '提示：風景看起來怎麼樣？', explain: '答案是「美」，完整的短語是「美極了」。' },
          { id: 'p2-pq2', img: 'pq-tired.png', before: '', join: '', noun: '極了', ask: '怎麼樣極了', look: '再看看圖片，爬完山的他坐在地上喘氣。', options: ['累', '美', '香', '冷'], clue: '提示：爬完山身體怎麼樣？', explain: '答案是「累」，完整的短語是「累極了」。' },
          { id: 'p2-pq3', img: 'pq-freezing.png', before: '', join: '', noun: '極了', ask: '怎麼樣極了', look: '再看看圖片，下雪天她裹著厚厚的外套。', options: ['冷', '累', '美', '香'], clue: '提示：下雪天的天氣。', explain: '答案是「冷」，完整的短語是「冷極了」。' },
          { id: 'p2-pq4', img: 'pq-bread.png', before: '', join: '', noun: '極了', ask: '怎麼樣極了', look: '再看看圖片，剛出爐的麵包冒著熱氣。', options: ['香', '冷', '累', '美'], clue: '提示：聞起來怎麼樣？', explain: '答案是「香」，完整的短語是「香極了」。' },
          { id: 'p2-pq5', img: 'pq-happy.png', before: '', join: '', noun: '極了', ask: '怎麼樣極了', look: '再看看圖片，弟弟收到禮物，笑得跳起來。', options: ['高興', '累', '冷', '香'], clue: '提示：收到禮物的心情。', explain: '答案是「高興」，完整的短語是「高興極了」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-beautiful.png', parts: ['美', '極了'] },
          { id: 'pq2', img: 'pq-tired.png', parts: ['累', '極了'] },
          { id: 'pq3', img: 'pq-freezing.png', parts: ['冷', '極了'] },
          { id: 'pq4', img: 'pq-bread.png', parts: ['香', '極了'] },
          { id: 'pq5', img: 'pq-happy.png', parts: ['高興', '極了'] }
        ]
      },
      words: [
        { word: '嘆為觀止', meaning: '讚美看到的景物好到了極點。', img: 'amazing-view.png' },
        { word: '興味盎然', meaning: '覺得非常有趣，很想知道更多。', img: 'curious.png' }
      ],
      choose: [
        { id: 'pw1', word: '嘆為觀止', options: ['雜技團的表演精采得讓人嘆為觀止。', '這碗白飯嘆為觀止的冷掉了。'], clue: '提示：想一想，「嘆為觀止」是不是讚美看到的東西非常好？', explain: '第一句用得對：表演非常精采。第二句說不通。' },
        { id: 'pw2', word: '興味盎然', options: ['妹妹興味盎然的聽爺爺講故事。', '他興味盎然的睡著了。'], clue: '提示：想一想，「興味盎然」是不是覺得很有趣？', explain: '第一句用得對：妹妹聽得很有興趣。睡著了就不是很有興趣。' }
      ],
      make: [
        { id: 'pm1', word: '嘆為觀止', clue: '提示：想想看，你看過什麼讓人嘆為觀止的景色或表演？', model: '阿里山的日出美得讓人嘆為觀止。' },
        { id: 'pm2', word: '興味盎然', clue: '提示：想想看，做什麼事會讓你興味盎然？', model: '我興味盎然的看著科學實驗變出彩色泡泡。' }
      ]
    },
    pattern: [
      { key: 'caineng', id: 'cn', title: '……才能……', img: 'caineng.png',
        meaning: '要先做到前面的事，才能有後面的結果。',
        examples: ['要先坐巴士再換火車，才能到達馬丘比丘。'],
        match: [
          { id: 'pt-cn-m1', img: 'pt-hw-first.png', front: '要先寫完作業，', options: ['才能出去玩。', '才能變成小鳥。', '才能讓太陽下山。'], clue: '提示：寫完作業以後，可以做什麼？', explain: '答案是「才能出去玩」：先寫完作業，才可以出去玩。' },
          { id: 'pt-cn-m2', img: 'pt-ticket.png', front: '買好門票，', options: ['才能進入博物館。', '才能長高。', '才能變成大人。'], clue: '提示：有了門票可以做什麼？', explain: '答案是「才能進入博物館」：有門票才能進去。' },
          { id: 'pt-cn-m3', img: 'pt-seed-water.png', front: '每天幫種子澆水，', options: ['才能長出小花。', '才能變成石頭。', '才能飛上天。'], clue: '提示：種子每天喝水，會長出什麼？', explain: '答案是「才能長出小花」：每天澆水，種子才會長出花。' }
        ],
        conj: [
          { id: 'pt-cn-c1', full: '爬過好多階梯，才能看到整座古城。', img: 'pt-climb-view.png', sentence: '爬過好多階梯，＿＿看到整座古城。', options: ['……才能……', '……竟然……', '時而……時而……'], clue: '提示：要先爬上去，才會看到。數數看有幾個空格。', explain: '答案是「……才能……」：先爬階梯，才能看到古城。' },
          { id: 'pt-cn-c2', full: '過馬路要看紅綠燈，才能平平安安。', img: 'pt-cross-safe.png', sentence: '過馬路要看紅綠燈，＿＿平平安安。', options: ['……才能……', '……竟然……', '時而……時而……'], clue: '提示：要先看紅綠燈，才會平安。數數看有幾個空格。', explain: '答案是「……才能……」：過馬路要看紅綠燈，才能平平安安。' },
          { id: 'pt-cn-c3', full: '把石頭一塊塊疊好，牆才能又穩又直。', img: 'pt-stone-wall.png', sentence: '把石頭一塊塊疊好，牆＿＿又穩又直。', options: ['……才能……', '……竟然……', '時而……時而……'], clue: '提示：要先疊好石頭，牆才會穩。數數看有幾個空格。', explain: '答案是「……才能……」：疊好石頭，牆才能穩。' }
        ],
        half: [
          { id: 'pt-cn-h1', front: '上課要認真聽，', clue: '提示：認真聽課，會有什麼好結果？記得要說「才能」。', model: '才能學到新東西。' },
          { id: 'pt-cn-h2', front: '多存一點零用錢，', clue: '提示：存錢可以做到什麼？記得要說「才能」。', model: '才能買想要的故事書。' }
        ],
        whole: [
          { id: 'pt-cn-w1', clue: '提示：先說要做到什麼事，再用「才能」說會有什麼好結果。', model: '要每天練琴，才能在比賽中表現好。' }
        ] },
      { key: 'jingran', id: 'jr', title: '……竟然……', img: 'jingran.png',
        meaning: '事情的結果跟原本想的不一樣，讓人覺得很意外。',
        examples: ['這塊大石頭竟然能準確的指出南北方。'],
        match: [
          { id: 'pt-jr-m1', img: 'pt-cat-dog.png', front: '我以為小貓會怕小狗，', options: ['牠們竟然變成了好朋友。', '牠們竟然一起背書包去上學。', '牠們竟然會開汽車。'], clue: '提示：看看圖片，小貓和小狗在做什麼？', explain: '答案是「牠們竟然變成了好朋友」：本來以為小貓會怕，沒想到牠們感情很好。' },
          { id: 'pt-jr-m2', img: 'pt-ant-cookie.png', front: '螞蟻的身體那麼小，', options: ['竟然搬得動大餅乾。', '竟然會打電話。', '竟然長得比大樹還高。'], clue: '提示：看看圖片，螞蟻正在搬什麼？', explain: '答案是「竟然搬得動大餅乾」：螞蟻很小，沒想到搬得動那麼大的餅乾。' },
          { id: 'pt-jr-m3', img: 'pt-big-city.png', front: '原以為古城很小，', options: ['走進去竟然分成好多區。', '竟然變成了一隻可愛的羊駝。', '竟然自己唱起歌來了。'], clue: '提示：走進古城後，發現什麼？', explain: '答案是「走進去竟然分成好多區」：古城比想像的大。' }
        ],
        conj: [
          { id: 'pt-jr-c1', full: '石頭和石頭之間，竟然連一張紙都塞不進去。', img: 'pt-tight-stones.png', sentence: '石頭和石頭之間，＿＿連一張紙都塞不進去。', options: ['……竟然……', '……才能……', '時而……時而……'], clue: '提示：石頭接得這麼密，讓人很意外。數數看有幾個空格。', explain: '答案是「……竟然……」：接縫密得讓人意外。' },
          { id: 'pt-jr-c2', full: '這麼小的種子，竟然長成了一棵大樹。', img: 'pt-seed-tree.png', sentence: '這麼小的種子，＿＿長成了一棵大樹。', options: ['……竟然……', '……才能……', '時而……時而……'], clue: '提示：小小的種子變成大樹，讓人很意外。數數看有幾個空格。', explain: '答案是「……竟然……」：這麼小的種子，竟然長成了一棵大樹。' },
          { id: 'pt-jr-c3', full: '平常最怕水的弟弟，竟然學會游泳了。', img: 'pt-swim-learn.png', sentence: '平常最怕水的弟弟，＿＿學會游泳了。', options: ['……竟然……', '……才能……', '時而……時而……'], clue: '提示：怕水的人學會游泳，讓人很意外。數數看有幾個空格。', explain: '答案是「……竟然……」：平常最怕水的弟弟，竟然學會游泳了。' }
        ],
        half: [
          { id: 'pt-jr-h1', front: '本來以為今天會下雨，', clue: '提示：結果發生了什麼意外的事？記得要說「竟然」。', model: '竟然出了大太陽。' },
          { id: 'pt-jr-h2', front: '那隻羊駝看起來很害羞，', clue: '提示：牠做了什麼讓人意外的事？記得要說「竟然」。', model: '竟然走過來聞我的手。' }
        ],
        whole: [
          { id: 'pt-jr-w1', clue: '提示：先說原本以為怎樣，再用「竟然」說出意外的結果。', model: '我以為這題很難，竟然一下子就算出來了。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說細雨「彷彿清透的輕紗」，古城後面的山「像極了」仰望天空的巨人。',
          show: { sentence: '雲霧像一條白色的圍巾，圍著山頭。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '梯田好像一層層綠色的樓梯。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把梯田比成別的東西？', explain: '是譬喻：把梯田比成樓梯。' },
            { id: 'rh-si-y2', sentence: '山坡上有梯田。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把梯田比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['羊駝的毛像一團軟軟的棉花。', '羊駝的毛很多。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「羊駝的毛像一團軟軟的棉花」是譬喻。' },
            { id: 'rh-si-p2', options: ['古城好像一座藏在雲裡的寶盒。', '古城在山上。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「古城好像一座藏在雲裡的寶盒」是譬喻。' },
            { id: 'rh-si-p3', options: ['巨石如同一位守門的衛兵。', '門口有巨石。', '巨石很重。'], clue: '提示：哪一句有「如同」？', explain: '「巨石如同一位守門的衛兵」是譬喻。' },
            { id: 'rh-si-p4', options: ['陽光穿過雲層，彷彿一道道金色的瀑布。', '陽光照下來。', '今天天氣好。'], clue: '提示：哪一句有「彷彿」？', explain: '「彷彿一道道金色的瀑布」是譬喻。' },
            { id: 'rh-si-p5', options: ['石牆的接縫像拉鍊一樣緊密。', '石牆很高。', '石牆是灰色的。', '我摸了摸石牆。'], clue: '提示：哪一句有「像」？它把接縫比成什麼？', explain: '「接縫像拉鍊一樣緊密」是譬喻。' },
            { id: 'rh-si-p6', options: ['彎彎的山路好像一條長長的緞帶。', '山路很長。', '巴士開上山。', '我們出發了。'], clue: '提示：哪一句有「好像」？', explain: '「山路好像一條長長的緞帶」是譬喻。' }
          ] },
        { key: 'parallel', name: '排比', meaning: '用三個以上樣子很像的句子連著說，讀起來很有力量。', example: '課文最後用「留些白……；留些無解……；留些想像……」連著說，讓道理更有力量。',
          show: { sentence: '多一點耐心，多一點微笑，多一點關心。', mark: ['多一點耐心', '多一點微笑', '多一點關心'] },
          yesno: [
            { id: 'rh-pa-y1', sentence: '我們看山、看河、看古城。', answer: true, mark: ['看山', '看河', '看古城'], clue: '提示：這句話有沒有三個樣子很像的句子連在一起？', explain: '是排比：三個「看什麼」連著說。' },
            { id: 'rh-pa-y2', sentence: '我們去看古城。', answer: false, clue: '提示：這句話有沒有三個樣子很像的句子？', explain: '不是排比：只有一件事。' }
          ],
          pick: [
            { id: 'rh-pa-p1', options: ['春天賞花，夏天戲水，秋天賞楓。', '春天的花很美。'], mark: ['春天賞花', '夏天戲水', '秋天賞楓'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「春天賞花，夏天戲水，秋天賞楓」是排比。' },
            { id: 'rh-pa-p2', options: ['他會唱歌、會跳舞、會畫畫。', '他會唱歌。'], mark: ['會唱歌', '會跳舞', '會畫畫'], clue: '提示：哪一句有三個「會……」？', explain: '「會唱歌、會跳舞、會畫畫」是排比。' },
            { id: 'rh-pa-p3', options: ['山是綠的，水是藍的，天是白的。', '山很高。', '天上有雲。'], mark: ['山是綠的', '水是藍的', '天是白的'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「山是綠的，水是藍的，天是白的」是排比。' },
            { id: 'rh-pa-p4', options: ['讀書讓我快樂，讓我勇敢，讓我聰明。', '我喜歡讀書。', '書很多。'], mark: ['讓我快樂', '讓我勇敢', '讓我聰明'], clue: '提示：哪一句有三個「讓我……」？', explain: '「讓我快樂，讓我勇敢，讓我聰明」是排比。' },
            { id: 'rh-pa-p5', options: ['走一步，看一眼，想一下。', '我走路。', '我看書。', '我在想事情。'], mark: ['走一步', '看一眼', '想一下'], clue: '提示：哪一句有三個「動作＋一＋什麼」？', explain: '「走一步，看一眼，想一下」是排比。' },
            { id: 'rh-pa-p6', options: ['風在吹，雨在下，雷在響。', '外面下雨了。', '天黑了。', '我在家。'], mark: ['風在吹', '雨在下', '雷在響'], clue: '提示：哪一句有三個「什麼在怎樣」？', explain: '「風在吹，雨在下，雷在響」是排比。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '月亮像一面圓圓的鏡子。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把月亮比成鏡子。' },
        { id: 'rh2', sentence: '雪地彷彿一張白色的大地毯。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「彷彿」？', explain: '答案是「譬喻」：把雪地比成地毯。' },
        { id: 'rh3', sentence: '他跑得快，跳得高，丟得遠。', answer: '排比', mark: ['跑得快', '跳得高', '丟得遠'], clue: '提示：這句話有沒有三個樣子很像的句子？', explain: '答案是「排比」：三個「怎樣得怎樣」連著說。' },
        { id: 'rh4', sentence: '有愛的地方，就有笑聲，就有溫暖，就有希望。', answer: '排比', mark: ['就有笑聲', '就有溫暖', '就有希望'], clue: '提示：這句話有沒有三個「就有……」？', explain: '答案是「排比」：三個「就有」連著說。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X02 = d; }
})(this);

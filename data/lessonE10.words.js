/* 二下（翰林）第 10 課〈醜小鴨〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['醜小鴨', '小紅帽', '愛迪生', '明光'], paras: [1, 2, 3, 4], why: '整首詩都在寫那隻特別大的小鴨。' },
      { id: 'wh-shi', key: '事', options: ['醜小鴨找朋友，最後變成天鵝', '醜小鴨去上學', '醜小鴨學孵蛋', '醜小鴨開商店'], paras: [1, 3, 4], why: '沒人陪他，他去找朋友，春天時抖出雪白的羽毛。' },
      { id: 'wh-time', key: '時', options: ['從冬天到春天', '只有夏天', '只有晚上', '過年時'], paras: [3, 4], why: '雪花落下是冬天，後來春天悄悄的到來。' },
      { id: 'wh-di', key: '地', options: ['池塘邊、農夫家和蘆葦叢', '學校', '百貨公司', '月亮上'], paras: [1, 2, 3], why: '他跟著鴨媽媽，又到過農夫家，冬天躲進蘆葦裡。' },
      { id: 'wh-wu', key: '物', options: ['雪白的羽毛', '彩色的顏料', '電燈泡', '足球'], paras: [4], why: '春天來了，他身上長出了白色的漂亮羽毛。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['「好想」說了幾次？', '說兩次，是想一點點，還是想很多？'], why: '重複說「好想」，表示他非常、非常想和天鵝一起飛。' },
      qj: { think: ['他抖出什麼顏色的羽毛？', '誰來迎接他？牠們長什麼樣子？'], why: '他有雪白的羽毛，雪白的同伴來迎接他，所以他其實是天鵝。' }
    },
    talkChoices: {
      k1: { good: ['我會走過去問他要不要一起玩跳繩。', '我會坐到他旁邊，跟他分享我的點心。'], bad: ['我會在旁邊偷笑，笑他沒有朋友陪。', '我會跟好朋友去玩球，玩到上課鐘響。'], why: '題目問看到同學孤單會怎麼做。「偷笑」會讓他更難過；「跟好朋友去玩球」沒有關心他。' },
      k2: { good: ['他在想：「我好想跟他們一樣，飛得又高又遠。」', '他在想：「如果我也有美麗的翅膀就好了。」'], bad: ['他在想：「今天天氣好熱，我想跳進水裡游泳。」', '他在想：「天鵝有幾隻呢？一隻、兩隻、三隻。」'], why: '醜小鴨很羨慕天鵝。「天氣好熱」和數天鵝，都沒有說出牠看到天鵝飛的心情。' }
    },
    hanzi: [
      { id: 'h-醜', combo: { layout: 'lr', parts: [['酉', 's', ''], ['鬼', 'm', '鬼']] }, char: '醜', zhuyin: 'ㄔㄡˇ', radical: '酉', strokes: 17, words: ['醜小鴨', '出醜'], say: '醜，出醜的醜', cloze: '出＿', img: 'ugly-duckling.png', options: ['醜', '魂', '酸', '醒'], clue: '這個字的左邊是「酉」，右邊是「鬼」。', explain: '答案是「醜」；「魂」的左邊是「云」，「酸」的右邊不一樣，「醒」的右邊是「星」。', parts: ['酉', '鬼'], story: '右邊的「鬼」樣子嚇人，看起來不好看，就是「醜」。', sentence: '這件衣服一點也不醜。', build: { layout: 'lr', show: ['酉', '？'], answer: '鬼', options: ['鬼', '星', '夋', '己'], clue: '想一想：樣子嚇人、不好看，右邊放這個部件。' } },
      { id: 'h-鴨', combo: { layout: 'lr', parts: [['甲', 's', ''], ['鳥', 'm', '鳥']] }, char: '鴨', zhuyin: 'ㄧㄚ', radical: '鳥', strokes: 16, words: ['醜小鴨', '鴨子'], say: '鴨，鴨子的鴨', cloze: '＿子', img: 'ugly-duckling.png', options: ['鴨', '鵝', '鴿', '鳴'], clue: '這個字的左邊是「甲」，右邊是「鳥」。', explain: '答案是「鴨」；「鵝」的左邊是「我」，「鴿」的左邊是「合」，「鳴」的左邊是「口」。', parts: ['甲', '鳥'], story: '右邊是「鳥」，左邊的「甲」念起來有點像，就是「鴨」。', sentence: '池塘裡的鴨子在游泳。', build: { layout: 'lr', show: ['甲', '？'], answer: '鳥', options: ['鳥', '馬', '隹', '魚'], clue: '想一想：是一種有羽毛的動物，右邊放這個部首。' } },
      { id: 'h-特', combo: { layout: 'lr', parts: [['牛', 'm', '牛'], ['寺', 's', '']] }, char: '特', zhuyin: 'ㄊㄜˋ', radical: '牛', strokes: 10, words: ['特別', '特地'], say: '特，特地的特', cloze: '＿地', img: 'special.png', options: ['特', '持', '待', '時'], clue: '這個字的左邊是牛字旁，右邊是「寺」。', explain: '答案是「特」；「持」的左邊是提手旁，「待」的左邊是雙人旁，「時」的左邊是日字旁。', parts: ['牛', '寺'], story: '一群牛裡面，最與眾不同的那一隻，就是「特」。', sentence: '今天的午餐很特別。', build: { layout: 'lr', show: ['？', '寺'], answer: '牛', options: ['牛', '扌', '彳', '日'], clue: '想一想：和農家的大動物有關，左邊放這個部首。' } },
      { id: 'h-抱', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['包', 's', '']] }, char: '抱', zhuyin: 'ㄅㄠˋ', radical: '手', strokes: 8, words: ['抱', '擁抱'], say: '抱，擁抱的抱', cloze: '擁＿', img: 'hug.png', options: ['抱', '泡', '跑', '飽'], clue: '這個字的左邊是提手旁，右邊是「包」。', explain: '答案是「抱」；「泡」的左邊是三點水，「跑」的左邊是足字旁，「飽」的左邊是食字旁。', parts: ['扌', '包'], story: '用手把東西包起來圍住，就是「抱」。', sentence: '我抱著小狗回家。', build: { layout: 'lr', show: ['？', '包'], answer: '扌', options: ['扌', '氵', '足', '食'], clue: '想一想：用手圍住，左邊放這個部首。' } },
      { id: 'h-破', combo: { layout: 'lr', parts: [['石', 'm', '石頭'], ['皮', 's', '']] }, char: '破', zhuyin: 'ㄆㄛˋ', radical: '石', strokes: 10, words: ['打破', '破洞'], say: '破，破洞的破', cloze: '＿洞', img: 'break.png', options: ['破', '波', '坡', '玻'], clue: '這個字的左邊是石字旁，右邊是「皮」。', explain: '答案是「破」；「波」的左邊是三點水，「坡」的左邊是土字旁，「玻」的左邊是玉字旁。', parts: ['石', '皮'], story: '皮膚擦到石頭，就弄「破」了。', sentence: '我的褲子破了一個洞。', build: { layout: 'lr', show: ['？', '皮'], answer: '石', options: ['石', '土', '氵', '王'], clue: '想一想：硬硬的岩塊會把東西弄裂，左邊放這個部首。' } },
      { id: 'h-碗', combo: { layout: 'lr', parts: [['石', 'm', '石頭'], ['宛', 's', '']] }, char: '碗', zhuyin: 'ㄨㄢˇ', radical: '石', strokes: 13, words: ['碗盤', '飯碗'], say: '碗，飯碗的碗', cloze: '飯＿', img: 'dishes.png', options: ['碗', '腕', '婉', '豌'], clue: '這個字的左邊是石字旁，右邊是「宛」。', explain: '答案是「碗」；「腕」的左邊是肉字旁，「婉」的左邊是女字旁，「豌」的左邊是「豆」。', parts: ['石', '宛'], story: '古時候用石頭做成裝飯的器具，就是「碗」。', sentence: '我吃了一大碗麵。', build: { layout: 'lr', show: ['？', '宛'], answer: '石', options: ['石', '月', '女', '豆'], clue: '想一想：古時候的餐具用硬硬的岩塊做，左邊放這個部首。' } },
      { id: 'h-煩', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['頁', 's', '頭']] }, char: '煩', zhuyin: 'ㄈㄢˊ', radical: '火', strokes: 13, words: ['麻煩', '煩惱'], say: '煩，煩惱的煩', cloze: '＿惱', img: 'trouble.png', options: ['煩', '頭', '順', '燒'], clue: '這個字的左邊是火字旁，右邊是「頁」。', explain: '答案是「煩」；「頭」的左邊是「豆」，「順」的左邊是「川」，「燒」的右邊是「堯」。', parts: ['火', '頁'], story: '右邊的「頁」是頭，頭像火燒一樣熱，心裡不舒服，就是「煩」。', sentence: '找不到鉛筆，真煩人。', build: { layout: 'lr', show: ['？', '頁'], answer: '火', options: ['火', '豆', '川', '米'], clue: '想一想：頭熱熱的像在燒，左邊放這個部首。' } },
      { id: 'h-餓', combo: { layout: 'lr', parts: [['食', 'm', '吃'], ['我', 's', '']] }, char: '餓', zhuyin: 'ㄜˋ', radical: '食', strokes: 15, words: ['餓', '飢餓'], say: '餓，飢餓的餓', cloze: '飢＿', img: 'hungry.png', options: ['餓', '鵝', '俄', '飯'], clue: '這個字的左邊是食字旁，右邊是「我」。', explain: '答案是「餓」；「鵝」的右邊是「鳥」，「俄」的左邊是人字旁，「飯」的右邊是「反」。', parts: ['食', '我'], story: '我想吃東西，肚子空空的，就是「餓」。', sentence: '放學時我的肚子好餓。', build: { layout: 'lr', show: ['？', '我'], answer: '食', options: ['食', '亻', '扌', '口'], clue: '想一想：和吃東西有關，左邊放這個部首。' } },
      { id: 'h-縮', combo: { layout: 'lr', parts: [['糸', 'm', '細線'], ['宿', 's', '']] }, char: '縮', zhuyin: 'ㄙㄨㄛ', radical: '糸', strokes: 17, words: ['縮', '縮小'], say: '縮，縮小的縮', cloze: '＿小', img: 'curl-up.png', options: ['縮', '宿', '綠', '編'], clue: '這個字的左邊是糸字旁，右邊是「宿」。', explain: '答案是「縮」；「宿」的左邊沒有糸字旁，「綠」的右邊不一樣，「編」的右邊是「扁」。', parts: ['糸', '宿'], story: '線拉緊了，就變短變小，就是「縮」。', sentence: '天氣好冷，我縮在被子裡。', build: { layout: 'lr', show: ['？', '宿'], answer: '糸', options: ['糸', '木', '扌', '氵'], clue: '想一想：細線拉緊會變短，左邊放這個部首。' } },
      { id: 'h-孤', combo: { layout: 'lr', parts: [['子', 'm', '小孩'], ['瓜', 's', '']] }, char: '孤', zhuyin: 'ㄍㄨ', radical: '子', strokes: 8, words: ['孤單', '孤島'], say: '孤，孤島的孤', cloze: '＿島', img: 'lonely.png', options: ['孤', '狐', '弧', '瓜'], clue: '這個字的左邊是子字旁，右邊是「瓜」。', explain: '答案是「孤」；「狐」的左邊是犬字旁，「弧」的左邊是弓字旁，「瓜」的左邊沒有子字旁。', parts: ['子', '瓜'], story: '一個小孩子自己待著，沒有人陪，就是「孤」。', sentence: '一個人在家，覺得好孤單。', build: { layout: 'lr', show: ['？', '瓜'], answer: '子', options: ['子', '犭', '弓', '女'], clue: '想一想：一個小孩沒人陪，左邊放這個部首。' } },
      { id: 'h-掉', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['卓', 's', '']] }, char: '掉', zhuyin: 'ㄉㄧㄠˋ', radical: '手', strokes: 11, words: ['掉', '忘掉'], say: '掉，忘掉的掉', cloze: '忘＿', img: 'drop.png', options: ['掉', '桌', '草', '悼'], clue: '這個字的左邊是提手旁，右邊是「卓」。', explain: '答案是「掉」；「桌」的下面是「木」，「草」的上面是草字頭，「悼」的左邊是豎心旁。', parts: ['扌', '卓'], story: '手沒拿好，東西往下落，就是「掉」。', sentence: '我的橡皮擦掉到地上了。', build: { layout: 'lr', show: ['？', '卓'], answer: '扌', options: ['扌', '忄', '木', '口'], clue: '想一想：手沒拿穩，左邊放這個部首。' } },
      { id: 'h-淚', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['戾', 's', '']] }, char: '淚', zhuyin: 'ㄌㄟˋ', radical: '水', strokes: 11, words: ['眼淚', '淚水'], say: '淚，淚水的淚', cloze: '＿水', img: 'tears.png', options: ['淚', '漏', '派', '戾'], clue: '這個字的左邊是三點水，右邊是「戾」。', explain: '答案是「淚」；「漏」的右邊是「屚」，「派」的右邊不一樣，「戾」的左邊沒有三點水。', parts: ['氵', '戾'], story: '從眼睛流出來的水，就是「淚」。', sentence: '她感動得流下眼淚。', build: { layout: 'lr', show: ['？', '戾'], answer: '氵', options: ['氵', '扌', '火', '目'], clue: '想一想：是一種液體，左邊放這個部首。' } },
      { id: 'h-其', combo: { type: '象形字', pict: '像一個用竹子編成的畚箕，後來借來表示「那個、那些」。' }, char: '其', zhuyin: 'ㄑㄧˊ', radical: '八', strokes: 8, words: ['其中', '其他'], say: '其，其他的其', cloze: '＿他', img: 'among.png', options: ['其', '甚', '基', '具'], clue: '這個字上面有兩豎，中間有兩橫，下面是「八」。', explain: '答案是「其」；「甚」的下面不一樣，「基」的下面是「土」，「具」的上面是「目」。', parts: ['甘', '二', '八'], story: '像竹子編的畚箕，後來用來說「那些」，就是「其」。', sentence: '其他同學都到了。' },
      { id: 'h-迎', combo: { type: '形聲字', pict: '外面是走字底，表示走路；裡面的「卬」表示聲音。走出去接人，就是這個字。' }, char: '迎', zhuyin: 'ㄧㄥˊ', radical: '辵', strokes: 8, words: ['迎接', '歡迎'], say: '迎，歡迎的迎', cloze: '歡＿', img: 'welcome.png', options: ['迎', '仰', '印', '近'], clue: '這個字的外面是走字底，裡面是「卬」。', explain: '答案是「迎」；「仰」的左邊是人字旁，「印」沒有走字底，「近」的裡面是「斤」。', parts: ['辶', '卬'], story: '走出去接遠方來的人，就是「迎」。', sentence: '大家拍手歡迎新同學。' },
      { id: 'h-雪', combo: { layout: 'tb', parts: [['雨', 'm', '下雨'], ['彐', 's', '']] }, char: '雪', zhuyin: 'ㄒㄩㄝˇ', radical: '雨', strokes: 11, words: ['雪花', '雪人'], say: '雪，雪人的雪', cloze: '＿人', img: 'snowflake.png', options: ['雪', '雷', '電', '雲'], clue: '這個字的上面是雨字頭，下面是「彐」。', explain: '答案是「雪」；「雷」的下面是「田」，「電」的下面不一樣，「雲」的下面是「云」。', parts: ['雨', '彐'], story: '天氣很冷時，從天上落下白白的冰，就是「雪」。', sentence: '山上下雪了。', build: { layout: 'tb', show: ['？', '彐'], answer: '雨', options: ['雨', '穴', '宀', '艹'], clue: '想一想：從天上落下來的，上面放這個部首。' } },
      { id: 'h-單', combo: { type: '象形字', pict: '像一種上面有兩個圓頭的打獵工具，後來表示「一個、只有一個」。' }, char: '單', zhuyin: 'ㄉㄢ', radical: '口', strokes: 12, words: ['孤單', '簡單'], say: '單，簡單的單', cloze: '簡＿', img: 'lonely.png', options: ['單', '戰', '彈', '禪'], clue: '這個字的上面有兩個口，下面是「甲」加一橫。', explain: '答案是「單」；「戰」的右邊是「戈」，「彈」的左邊是弓字旁，「禪」的左邊是示字旁。', parts: ['口', '口', '甲', '一'], story: '只有一個，沒有成雙，就是「單」。', sentence: '這個遊戲很簡單。' }
    ],
    vocab: [
      { id: 'v-醜小鴨', cloze: true, clozeOptions: ['醜小鴨', '大狼狗', '老農夫', '小黑貓'], word: '醜小鴨', meaning: '長得和兄弟姐妹不一樣、被叫做不好看的那隻鳥寶寶。', example: '大家都不跟那隻＿＿＿玩。', img: 'ugly-duckling.png', options: ['醜小鴨', '其中', '雪花', '眼淚'] },
      { id: 'v-其中', cloze: true, clozeOptions: ['其中', '以後', '剛才', '忽然'], word: '其中', meaning: '在那些裡面。', example: '我有三枝筆，＿＿一枝是紅色的。', img: 'among.png', options: ['其中', '特別', '餓', '天鵝'] },
      { id: 'v-特別', cloze: true, clozeOptions: ['特別', '普通', '一樣', '平常'], word: '特別', meaning: '跟其他的不一樣。', example: '這朵花的顏色很＿＿。', img: 'special.png', options: ['特別', '抱', '縮', '飛'] },
      { id: 'v-抱', cloze: true, clozeOptions: ['抱', '踢', '丟', '踩'], word: '抱', meaning: '用手臂圍住。', example: '媽媽把小寶寶＿在懷裡。', img: 'hug.png', options: ['抱', '打破', '蘆葦', '迎接'] },
      { id: 'v-打破', cloze: true, clozeOptions: ['打破', '洗好', '買到', '擦亮'], word: '打破', meaning: '弄碎、弄裂。', example: '弟弟不小心＿＿了杯子。', img: 'break.png', options: ['打破', '碗盤', '孤單', '醜小鴨'] },
      { id: 'v-碗盤', cloze: true, clozeOptions: ['碗盤', '衣服', '書包', '鞋子'], word: '碗盤', meaning: '吃飯時裝飯菜的器具。', example: '吃完飯，我幫媽媽洗＿＿。', img: 'dishes.png', options: ['碗盤', '麻煩', '掉', '其中'] },
      { id: 'v-麻煩', cloze: true, clozeOptions: ['麻煩', '好玩', '簡單', '開心'], word: '麻煩', meaning: '讓人費事、不方便的事。', example: '忘了帶鑰匙，真＿＿。', img: 'trouble.png', options: ['麻煩', '雪花', '眼淚', '特別'] },
      { id: 'v-雪花', cloze: true, clozeOptions: ['雪花', '樹葉', '沙子', '汗水'], word: '雪花', meaning: '天氣很冷時從天上飄下的白色冰片。', example: '冬天的山上飄著＿＿。', img: 'snowflake.png', options: ['雪花', '餓', '天鵝', '抱'] },
      { id: 'v-餓', cloze: true, clozeOptions: ['餓', '飽', '高', '胖'], word: '餓', meaning: '肚子空空，想吃東西。', example: '跑了一整天，我好＿。', img: 'hungry.png', options: ['餓', '縮', '飛', '打破'] },
      { id: 'v-縮', cloze: true, clozeOptions: ['縮', '跳', '伸', '飛'], word: '縮', meaning: '把身體變小、收起來。', example: '小烏龜把頭＿進殼裡。', img: 'curl-up.png', options: ['縮', '蘆葦', '迎接', '碗盤'] },
      { id: 'v-蘆葦', cloze: true, clozeOptions: ['蘆葦', '沙發', '高樓', '電線'], word: '蘆葦', meaning: '長在水邊、像高高的草的植物。', example: '河邊長滿了＿＿。', img: 'reeds.png', options: ['蘆葦', '孤單', '醜小鴨', '麻煩'] },
      { id: 'v-孤單', cloze: true, clozeOptions: ['孤單', '熱鬧', '高興', '忙碌'], word: '孤單', meaning: '只有自己一個，沒有人陪。', example: '搬到新家，沒有朋友，我覺得好＿＿。', img: 'lonely.png', options: ['孤單', '掉', '其中', '雪花'] },
      { id: 'v-掉', cloze: true, clozeOptions: ['掉', '長', '爬', '飛'], word: '掉', meaning: '落下來。', example: '樹上的蘋果＿到地上。', img: 'drop.png', options: ['掉', '眼淚', '特別', '餓'] },
      { id: 'v-眼淚', cloze: true, clozeOptions: ['眼淚', '汗水', '口水', '雨水'], word: '眼淚', meaning: '哭的時候流出來的水。', example: '妹妹難過得流下＿＿。', img: 'tears.png', options: ['眼淚', '天鵝', '抱', '縮'] },
      { id: 'v-天鵝', cloze: true, clozeOptions: ['天鵝', '小狗', '螞蟻', '老虎'], word: '天鵝', meaning: '脖子長長、全身白白、會飛的大型水鳥。', example: '湖上有一隻白色的＿＿。', img: 'swan.png', options: ['天鵝', '飛', '打破', '蘆葦'] },
      { id: 'v-飛', cloze: true, clozeOptions: ['飛', '游', '爬', '滾'], word: '飛', meaning: '在空中移動。', example: '小鳥在天上＿著找食物。', img: 'fly.png', options: ['飛', '迎接', '碗盤', '孤單'] },
      { id: 'v-迎接', cloze: true, clozeOptions: ['迎接', '趕走', '忘記', '躲開'], word: '迎接', meaning: '到門口或路上，高興的等著到來的人。', example: '我們到車站＿＿遠方來的阿姨。', img: 'welcome.png', options: ['迎接', '醜小鴨', '麻煩', '掉'] }
    ],
    charwords: [
      { id: 'cw-醜', char: '醜', img: 'cw-embarrass.png', charMeaning: '不好看；丟臉。', word: '出醜', meaning: '在別人面前丟臉。', example: '我在臺上跌倒，好＿＿。', options: ['出醜', '鴨子', '飯碗', '忘掉'] },
      { id: 'cw-鴨', char: '鴨', img: 'cw-duck.png', charMeaning: '嘴巴扁扁的家禽。', word: '鴨子', meaning: '嘴巴扁扁、會游水的家禽。', example: '池塘裡有兩隻＿＿。', options: ['鴨子', '特地', '煩惱', '淚水'] },
      { id: 'cw-特', char: '特', img: 'cw-visit-grandma.png', charMeaning: '不一樣的；專為某件事。', word: '特地', meaning: '專程為了這件事。', example: '奶奶＿＿來看我。', options: ['特地', '擁抱', '飢餓', '其他'] },
      { id: 'cw-抱', char: '抱', img: 'cw-embrace.png', charMeaning: '用手臂圍住。', word: '擁抱', meaning: '張開手臂把人圍住。', example: '好朋友見面，開心的＿＿。', options: ['擁抱', '破洞', '縮小', '歡迎'] },
      { id: 'cw-破', char: '破', img: 'cw-hole-sock.png', charMeaning: '不完整、壞了。', word: '破洞', meaning: '東西上壞掉的小孔。', example: '襪子有一個＿＿。', options: ['破洞', '飯碗', '孤島', '雪人'] },
      { id: 'cw-碗', char: '碗', img: 'cw-rice-bowl.png', charMeaning: '吃東西用的器具。', word: '飯碗', meaning: '盛米食的小器具。', example: '我的＿＿是藍色的。', options: ['飯碗', '煩惱', '忘掉', '簡單'] },
      { id: 'cw-煩', char: '煩', img: 'cw-worry.png', charMeaning: '心裡不舒服。', word: '煩惱', meaning: '心裡不開心、一直想著不好的事。', example: '作業太多，讓我很＿＿。', options: ['煩惱', '飢餓', '淚水', '出醜'] },
      { id: 'cw-餓', char: '餓', img: 'cw-starving.png', charMeaning: '肚子空空的。', word: '飢餓', meaning: '肚子空空沒得吃。', example: '小狗又冷又＿＿。', options: ['飢餓', '縮小', '其他', '鴨子'] },
      { id: 'cw-縮', char: '縮', img: 'cw-shrink.png', charMeaning: '變小、收起來。', word: '縮小', meaning: '變得比原來的樣子更窄、更短。', example: '毛衣洗過後＿＿了。', options: ['縮小', '孤島', '歡迎', '特地'] },
      { id: 'cw-孤', char: '孤', img: 'cw-island.png', charMeaning: '只有一個。', word: '孤島', meaning: '四周都是海、只有一塊陸地。', example: '海上有一座＿＿。', options: ['孤島', '忘掉', '雪人', '擁抱'] },
      { id: 'cw-掉', char: '掉', img: 'cw-forget.png', charMeaning: '落下；失去。', word: '忘掉', meaning: '不記得了。', example: '我差點＿＿帶水壺。', options: ['忘掉', '淚水', '簡單', '破洞'] },
      { id: 'cw-淚', char: '淚', img: 'cw-teardrop.png', charMeaning: '眼睛流出的水。', word: '淚水', meaning: '哭的時候從眼睛流出的液體。', example: '她的＿＿流了下來。', options: ['淚水', '其他', '出醜', '飯碗'] },
      { id: 'cw-其', char: '其', img: 'cw-others.png', charMeaning: '那個、那些。', word: '其他', meaning: '別的。', example: '除了我，＿＿人都去玩了。', options: ['其他', '歡迎', '鴨子', '煩惱'] },
      { id: 'cw-迎', char: '迎', img: 'cw-welcome-sign.png', charMeaning: '接、對著。', word: '歡迎', meaning: '高興的接待來的人。', example: '＿＿你來我家玩。', options: ['歡迎', '雪人', '特地', '飢餓'] },
      { id: 'cw-雪', char: '雪', img: 'cw-snowman.png', charMeaning: '天上落下的白色冰。', word: '雪人', meaning: '用白白的冰堆成的娃娃。', example: '我們在院子裡堆＿＿。', options: ['雪人', '簡單', '擁抱', '縮小'] },
      { id: 'cw-單', char: '單', img: 'cw-easy.png', charMeaning: '一個；不複雜。', word: '簡單', meaning: '很容易、不難。', example: '這一題很＿＿。', options: ['簡單', '出醜', '破洞', '孤島'] }
    ],
    idioms: [
      { id: 'i-雪中送炭', situationImg: 'id-share-coat.png',
        anim: {
          fix: { a: { f1: ['❄️', 16, 16, 7], f2: ['❄️', 50, 12, 7], f3: ['❄️', 80, 20, 7], a: ['🥶', 30, 62, 13], b: ['🧒', 80, 62, 13], c: ['🧥', 52, 38, 10] }, s: { 1: [['bob', 'f1'], ['bob', 'f2'], ['bob', 'f3'], ['shake', 'a'], ['mood', 'a', 'sad']], 2: [['in', 'b'], ['mv', 'b', [54, 62, 1200]]], 3: [['in', 'c'], ['pop', 'c'], ['mv', 'c', [38, 62, 1200]], ['bob', 'a'], ['mood', 'a', 'happy']] }, bg: 'snow' },
          bg: 'park', a: { a: ['🥶', 30, 62, 12], b: ['🧒', 65, 62, 12], c: ['🧥', 50, 35, 10] },
          s: [['下雪了，小明忘了帶外套，冷得發抖。', [['in', 'a'], ['shake', 'a']]],
            ['好朋友看到了，馬上跑過來。', [['in', 'b'], ['mv', 'b']]],
            ['他把自己的外套借給小明穿。', [['pop', 'c'], ['bob', 'a']]]] },
        idiom: '雪中送炭', char: '雪', meaning: '在別人最需要的時候給他幫助。', example: '我生病時，同學幫我抄筆記，真是雪中送炭。', situation: '同學冷得發抖時，好朋友把外套借給他。',
        fill: { options: ['停電時，鄰居送來手電筒，真是＿＿＿＿。', '大家都吃飽了，他還送來一大鍋飯，真是＿＿＿＿。'], clue: '提示：哪一句是在最需要的時候幫忙？', explain: '第一句用得對：停電正需要手電筒。大家都吃飽了不需要飯，句子說不通。' } },
      { id: 'i-破涕為笑', situationImg: 'id-found-toy.png',
        anim: { bg: 'home', a: { a: ['👧', 28, 60, 14], d: ['👦', 88, 60, 15, 'h'], b: ['🧸', 80, 66, 9, 'h'] },
          s: [['妹妹找不到小熊，哭得好傷心。', [['shake', 'a']]],
            ['哥哥在沙發下找到了小熊。', [['in', 'd'], ['in', 'b'], ['mv', 'd', [56, 60, 1300]], ['mv', 'b', [44, 66, 1300]]]],
            ['妹妹一看，馬上笑了出來。', [['jump', 'a']]]] },
        idiom: '破涕為笑', char: '破', meaning: '本來在哭，一下子轉成笑。', example: '弟弟拿到新玩具，馬上破涕為笑。', situation: '妹妹哭著找小熊，一找到就笑了。',
        fill: { options: ['小狗跑回家了，妹妹＿＿＿＿。', '他一整天都很開心，沒有哭過，真是＿＿＿＿。'], clue: '提示：哪一句是先哭後笑？', explain: '第一句用得對：小狗回來，從哭變成笑。一整天沒哭過，句子說不通。' } },
      { id: 'i-迎刃而解', situationImg: 'id-easy-math.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 86, 58, 14] }, s: { 2: [['in', 't'], ['bob', 't']] } },
          bg: 'school', a: { a: ['🧒', 35, 60, 13], b: ['📐', 65, 62, 11], c: ['💡', 35, 30, 10] },
          s: [['這一題數學好難，弟弟想不出來。', [['in', 'a'], ['in', 'b']]],
            ['老師教他一個好方法。', [['pop', 'c']]],
            ['弟弟一下子就把題目做完了！', [['jump', 'a']]]] },
        idiom: '迎刃而解', char: '迎', meaning: '找到好方法，問題很快就解決了。', example: '找到關鍵的線索後，謎題就迎刃而解了。', situation: '老師教弟弟好方法，難題一下就做完了。',
        fill: { options: ['只要找到原因，問題就能＿＿＿＿。', '問題越來越多，越來越難，真是＿＿＿＿。'], clue: '提示：哪一句是問題很快就解決？', explain: '第一句用得對：找到原因就解決了。越來越難，句子說不通。' } },
      { id: 'i-孤掌難鳴', situationImg: 'id-team-move.png',
        anim: { bg: 'school', a: { a: ['🧒', 30, 62, 12], b: ['📦', 50, 64, 13], c: ['👫', 75, 62, 12] },
          s: [['小華想自己搬一個大箱子。', [['in', 'a'], ['in', 'b']]],
            ['箱子太重了，他怎麼搬也搬不動。', [['shake', 'a']]],
            ['同學們一起來幫忙，箱子就搬走了。', [['in', 'c'], ['mv', 'b']]]] },
        idiom: '孤掌難鳴', char: '孤', meaning: '一隻手拍不響，一個人的力量很難做成事情。', example: '打掃大教室時，一個人孤掌難鳴，要大家一起來。', situation: '小華一個人搬不動箱子，大家一起才搬得動。',
        fill: { options: ['拔河比賽只靠一個人，真是＿＿＿＿。', '大家一起合作，很快就完成了，真是＿＿＿＿。'], clue: '提示：哪一句是只有一個人很難成功？', explain: '第一句用得對：拔河一個人拉不動。大家一起合作，句子說不通。' } },
      { id: 'i-不厭其煩', situationImg: 'id-patient-teacher.png',
        anim: { bg: 'school', a: { a: ['👩‍🏫', 35, 60, 13], b: ['🧒', 65, 62, 12], c: ['❓', 65, 35, 10] },
          s: [['小明還是聽不懂這個字怎麼寫。', [['in', 'b'], ['pop', 'c']]],
            ['老師笑著再教一次。', [['in', 'a'], ['bob', 'a']]],
            ['教了一次又一次，老師一點也不生氣。', [['bob', 'a'], ['out', 'c']]]] },
        idiom: '不厭其煩', char: '其', meaning: '不怕麻煩，很有耐心。', example: '媽媽不厭其煩的教我綁鞋帶。', situation: '老師很有耐心，一次又一次的教小明。',
        fill: { options: ['爺爺＿＿＿＿的回答我的每一個問題。', '他問一次就大聲說「好煩」，真是＿＿＿＿。'], clue: '提示：哪一句的人很有耐心？', explain: '第一句用得對：爺爺耐心回答。大聲說好煩，句子說不通。' } },
      { id: 'i-掉以輕心', situationImg: 'id-careless-race.png',
        anim: {
          fix: { at: { b: [12, 66], a: [24, 62] }, s: { 1: [['mv', 'a', [60, 62, 1200]], ['mv', 'b', [22, 66, 1200]]], 2: [['shine', 'a']], 3: [['mv', 'b', [84, 66, 1200]], ['shine', 'c']] } },
          bg: 'park', a: { a: ['🐰', 30, 62, 12], b: ['🐢', 55, 64, 12], c: ['🏁', 85, 50, 11] },
          s: [['兔子跑得很快，遠遠領先。', [['in', 'a'], ['mv', 'a']]],
            ['他覺得一定會贏，就躺下來睡覺。', [['bob', 'a']]],
            ['烏龜慢慢爬，先到了終點。', [['in', 'b'], ['mv', 'b'], ['pop', 'c']]]] },
        idiom: '掉以輕心', char: '掉', meaning: '不小心、不在意，把事情看得太簡單。', example: '過馬路不能掉以輕心，要看清楚左右的車子。', situation: '兔子覺得一定會贏，就睡覺，結果輸了。',
        fill: { options: ['就算題目很簡單，也不可以＿＿＿＿。', '他每一題都仔細檢查，真是＿＿＿＿。'], clue: '提示：哪一句是提醒不要太大意？', explain: '第一句用得對：題目簡單也要小心。仔細檢查是很小心，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-醜', char: '醜', wrong: '魂', sentence: '這幅畫一點也不醜。', options: ['醜', '魂', '醒'], clue: '這裡是說不好看，想一想，哪一個字的左邊是「酉」？', explain: '要改成「醜」。不好看是「醜」；「魂」是靈魂的魂。' },
      { id: 'fx-鴨', char: '鴨', wrong: '鴿', sentence: '鴨子在河裡游來游去。', options: ['鴨', '鴿', '鵝'], clue: '這裡是說嘴巴扁扁的家禽，想一想，哪一個字的左邊是「甲」？', explain: '要改成「鴨」。嘴巴扁扁的是「鴨子」；「鴿」是鴿子的鴿。' },
      { id: 'fx-特', char: '特', wrong: '持', sentence: '這家店的蛋糕很特別。', options: ['特', '持', '待'], clue: '這裡是說跟別的不一樣，想一想，哪一個字的左邊是牛字旁？', explain: '要改成「特」。跟別的不一樣是「特別」；「持」是支持的持。' },
      { id: 'fx-抱', char: '抱', wrong: '泡', sentence: '爸爸把我抱起來。', options: ['抱', '泡', '跑'], clue: '這裡是說用手臂圍住，想一想，哪一個字的左邊是提手旁？', explain: '要改成「抱」。用手臂圍住是「抱」；「泡」是泡泡的泡。' },
      { id: 'fx-破', char: '破', wrong: '坡', sentence: '氣球被針刺破了。', options: ['破', '坡', '波'], clue: '這裡是說弄裂了，想一想，哪一個字的左邊是石字旁？', explain: '要改成「破」。弄裂了是「破」；「坡」是山坡的坡。' },
      { id: 'fx-碗', char: '碗', wrong: '腕', sentence: '桌上有一碗熱湯。', options: ['碗', '腕', '婉'], clue: '這裡是說裝食物的器具，想一想，哪一個字的左邊是石字旁？', explain: '要改成「碗」。裝食物的器具是「碗」；「腕」是手腕的腕。' },
      { id: 'fx-煩', char: '煩', wrong: '順', sentence: '下雨天出門好麻煩。', options: ['煩', '順', '頭'], clue: '這裡是說不方便、費事，想一想，哪一個字的左邊是火字旁？', explain: '要改成「煩」。不方便是「麻煩」；「順」是順利的順。' },
      { id: 'fx-餓', char: '餓', wrong: '鵝', sentence: '小貓餓了，一直叫。', options: ['餓', '鵝', '俄'], clue: '這裡是說肚子空空的，想一想，哪一個字的左邊是食字旁？', explain: '要改成「餓」。肚子空空是「餓」；「鵝」是天鵝的鵝。' },
      { id: 'fx-縮', char: '縮', wrong: '宿', sentence: '小刺蝟害怕得縮成一團。', options: ['縮', '宿', '綠'], clue: '這裡是說把身體收起來，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「縮」。把身體收起來是「縮」；「宿」是宿舍的宿。' },
      { id: 'fx-孤', char: '孤', wrong: '狐', sentence: '小熊一個人在山洞裡，好孤單。', options: ['孤', '狐', '弧'], clue: '這裡是說沒人陪，想一想，哪一個字的左邊是子字旁？', explain: '要改成「孤」。沒人陪是「孤單」；「狐」是狐狸的狐。' },
      { id: 'fx-掉', char: '掉', wrong: '桌', sentence: '樹葉一片片掉下來。', options: ['掉', '桌', '草'], clue: '這裡是說往下落，想一想，哪一個字的左邊是提手旁？', explain: '要改成「掉」。往下落是「掉」；「桌」是桌子的桌。' },
      { id: 'fx-淚', char: '淚', wrong: '漏', sentence: '聽到好消息，媽媽流下開心的眼淚。', options: ['淚', '漏', '派'], clue: '這裡是說哭時流出的水，想一想，哪一個字的右邊是「戾」？', explain: '要改成「淚」。哭時流出的水是「眼淚」；「漏」是漏水的漏。' },
      { id: 'fx-其', char: '其', wrong: '基', sentence: '我喜歡畫畫，其他的事都不想做。', options: ['其', '基', '甚'], clue: '這裡是說別的，想一想，哪一個字的下面是「八」？', explain: '要改成「其」。別的是「其他」；「基」是基地的基。' },
      { id: 'fx-迎', char: '迎', wrong: '印', sentence: '小狗搖著尾巴迎接主人。', options: ['迎', '印', '仰'], clue: '這裡是說出去接人，想一想，哪一個字的外面是走字底？', explain: '要改成「迎」。出去接人是「迎接」；「印」是印章的印。' },
      { id: 'fx-雪', char: '雪', wrong: '雷', sentence: '冬天的合歡山會下雪。', options: ['雪', '雷', '電'], clue: '這裡是說天上落下的白色冰，想一想，哪一個字的下面是「彐」？', explain: '要改成「雪」。白色的冰是「雪」；「雷」是打雷的雷。' },
      { id: 'fx-單', char: '單', wrong: '彈', sentence: '這個問題很簡單。', options: ['單', '彈', '戰'], clue: '這裡是說很容易，想一想，哪一個字的上面有兩個口？', explain: '要改成「單」。很容易是「簡單」；「彈」是彈琴的彈。' }
    ],
    similar: [
      { id: 's1', meaning: '「擁＿」是張開手臂把人圍住。', sentence: '我和奶奶開心的擁＿。', frame: '擁＿', options: ['抱', '泡'], answer: '抱', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「抱」；「泡」是泡泡的泡，左邊是三點水。' },
      { id: 's2', meaning: '「＿麵」是用熱水沖一沖就能吃的麵。', sentence: '今天的晚餐是＿麵。', frame: '＿麵', options: ['泡', '抱'], answer: '泡', clue: '提示：這個字的左邊是三點水。', explain: '答案是「泡」；「抱」是擁抱的抱，左邊是提手旁。' },
      { id: 's3', meaning: '「＿洞」是東西上壞掉的小孔。', sentence: '衣服上有一個＿洞。', frame: '＿洞', options: ['破', '坡'], answer: '破', clue: '提示：這個字的左邊是石字旁。', explain: '答案是「破」；「坡」是山坡的坡，左邊是土字旁。' },
      { id: 's4', meaning: '「山＿」是山上斜斜的地方。', sentence: '我們騎車下山＿。', frame: '山＿', options: ['坡', '破'], answer: '坡', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「坡」；「破」是破洞的破，左邊是石字旁。' },
      { id: 's5', meaning: '「肚子＿」是肚子空空想吃東西。', sentence: '我肚子＿了，想吃飯。', frame: '肚子＿', options: ['餓', '鵝'], answer: '餓', clue: '提示：這個字的左邊是食字旁。', explain: '答案是「餓」；「鵝」是天鵝的鵝，右邊是「鳥」。' },
      { id: 's6', meaning: '「天＿」是脖子長長的白色大鳥。', sentence: '湖上有兩隻天＿。', frame: '天＿', options: ['鵝', '餓'], answer: '鵝', clue: '提示：這個字的右邊是「鳥」。', explain: '答案是「鵝」；「餓」是肚子餓的餓，左邊是食字旁。' },
      { id: 's7', meaning: '「＿單」是只有自己，沒有人陪。', sentence: '他一個人吃飯，好＿單。', frame: '＿單', options: ['孤', '狐'], answer: '孤', clue: '提示：這個字的左邊是子字旁。', explain: '答案是「孤」；「狐」是狐狸的狐，左邊是犬字旁。' },
      { id: 's8', meaning: '「＿狸」是尾巴大大、很聰明的動物。', sentence: '森林裡住著一隻＿狸。', frame: '＿狸', options: ['狐', '孤'], answer: '狐', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「狐」；「孤」是孤單的孤，左邊是子字旁。' },
      { id: 's9', meaning: '「＿惱」是心裡不開心、一直想著不好的事。', sentence: '你在＿惱什麼呢？', frame: '＿惱', options: ['煩', '順'], answer: '煩', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「煩」；「順」是順利的順，左邊是「川」。' },
      { id: 's10', meaning: '「＿利」是事情進行得很好、沒有阻礙。', sentence: '祝你考試＿利。', frame: '＿利', options: ['順', '煩'], answer: '順', clue: '提示：這個字的左邊是「川」。', explain: '答案是「順」；「煩」是煩惱的煩，左邊是火字旁。' },
      { id: 's11', meaning: '「＿水」是哭的時候從眼睛流出的液體。', sentence: '她擦乾了＿水。', frame: '＿水', options: ['淚', '漏'], answer: '淚', clue: '提示：這個字的右邊是「戾」。', explain: '答案是「淚」；「漏」是漏水的漏，右邊是「屚」。' },
      { id: 's12', meaning: '「＿水」是水從破洞流出來。', sentence: '屋頂在＿水，要趕快修。', frame: '＿水', options: ['漏', '淚'], answer: '漏', clue: '提示：這個字的右邊是「屚」。', explain: '答案是「漏」；「淚」是眼淚的淚，右邊是「戾」。' }
    ],
    listen: [
      { id: 'l1', text: '只有自己一個，沒有人陪。', answer: 0, options: [{ text: '孤單', img: 'lonely.png' }, { text: '迎接', img: 'welcome.png' }, { text: '特別', img: 'special.png' }, { text: '抱', img: 'hug.png' }] },
      { id: 'l2', text: '天氣很冷時從天上飄下的白色冰片。', answer: 0, options: [{ text: '雪花', img: 'snowflake.png' }, { text: '眼淚', img: 'tears.png' }, { text: '蘆葦', img: 'reeds.png' }, { text: '碗盤', img: 'dishes.png' }] },
      { id: 'l3', text: '長在水邊、像高高的草的植物。', answer: 0, options: [{ text: '蘆葦', img: 'reeds.png' }, { text: '天鵝', img: 'swan.png' }, { text: '雪花', img: 'snowflake.png' }, { text: '醜小鴨', img: 'ugly-duckling.png' }] },
      { id: 'l4', text: '弄碎、弄裂。', answer: 0, options: [{ text: '打破', img: 'break.png' }, { text: '抱', img: 'hug.png' }, { text: '縮', img: 'curl-up.png' }, { text: '飛', img: 'fly.png' }] },
      { id: 'l5', text: '肚子空空，想吃東西。', answer: 0, options: [{ text: '餓', img: 'hungry.png' }, { text: '掉', img: 'drop.png' }, { text: '麻煩', img: 'trouble.png' }, { text: '其中', img: 'among.png' }] },
      { id: 'l6', text: '脖子長長、全身白白、會飛的大型水鳥。', answer: 0, options: [{ text: '天鵝', img: 'swan.png' }, { text: '醜小鴨', img: 'ugly-duckling.png' }, { text: '蘆葦', img: 'reeds.png' }, { text: '碗盤', img: 'dishes.png' }] },
      { id: 'l7', text: '把身體變小、收起來。', answer: 0, options: [{ text: '縮', img: 'curl-up.png' }, { text: '飛', img: 'fly.png' }, { text: '抱', img: 'hug.png' }, { text: '打破', img: 'break.png' }] },
      { id: 'l8', text: '讓人費事、不方便的事。', answer: 0, options: [{ text: '麻煩', img: 'trouble.png' }, { text: '特別', img: 'special.png' }, { text: '孤單', img: 'lonely.png' }, { text: '迎接', img: 'welcome.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '一＋量詞＋量詞', noun: '後面' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：一＋量詞＋量詞（課文的「一片片」） */
      intro: { example: '一片片', img: 'ph-snow-falling.png',
        parts: [{ text: '一', role: '數字' }, { text: '片片', role: '量詞說兩次' }],
        explain: '量詞連著說兩次，表示很多、一個接一個。' },
      pick: [
        { id: 'ph1', img: 'ph-many-flowers2.png', before: '花園裡開滿了', join: '', noun: '的花', ask: '花園裡開了什麼', look: '再看看圖片，花園裡有好多花。', options: ['一朵朵', '一顆顆', '一本本', '一條條'], clue: '提示：花用什麼量詞？', explain: '答案是「一朵朵」，是「花園裡開滿了一朵朵的花」。' },
        { id: 'ph2', img: 'ph-many-stars.png', before: '天上亮著', join: '', noun: '的星星', ask: '天上有什麼', look: '再看看圖片，天上有好多星星。', options: ['一顆顆', '一朵朵', '一本本', '一條條'], clue: '提示：星星用什麼量詞？', explain: '答案是「一顆顆」，是「天上亮著一顆顆的星星」。' },
        { id: 'ph3', img: 'ph-many-fish.png', before: '河裡游著', join: '', noun: '的小魚', ask: '河裡有什麼', look: '再看看圖片，河裡有好多小魚。', options: ['一條條', '一朵朵', '一顆顆', '一本本'], clue: '提示：魚用什麼量詞？', explain: '答案是「一條條」，是「河裡游著一條條的小魚」。' },
        { id: 'ph4', img: 'ph-many-books2.png', before: '書架上排著', join: '', noun: '的故事書', ask: '書架上有什麼', look: '再看看圖片，書架上有好多書。', options: ['一本本', '一條條', '一朵朵', '一顆顆'], clue: '提示：書用什麼量詞？', explain: '答案是「一本本」，是「書架上排著一本本的故事書」。' },
        { id: 'ph5', img: 'ph-many-photos.png', before: '牆上貼著', join: '', noun: '的照片', ask: '牆上有什麼', look: '再看看圖片，牆上有好多照片。', options: ['一張張', '一條條', '一顆顆', '一朵朵'], clue: '提示：照片用什麼量詞？', explain: '答案是「一張張」，是「牆上貼著一張張的照片」。' },
        { id: 'ph6', img: 'ph-many-sheep.png', before: '草原上有', join: '', noun: '的綿羊', ask: '草原上有什麼', look: '再看看圖片，草原上有好多綿羊。', options: ['一隻隻', '一本本', '一張張', '一條條'], clue: '提示：綿羊用什麼量詞？', explain: '答案是「一隻隻」，是「草原上有一隻隻的綿羊」。' }
      ],
      say: [],
      /* 第二個短語：動作疊字＋名詞（課文的「抖抖羽毛」） */
      phrase2: {
        intro: { example: '抖抖羽毛', img: 'pq-shake-feather.png',
          parts: [{ text: '抖抖', role: '動作說兩次' }, { text: '羽毛', role: '東西' }],
          explain: '動作的字連著說兩次，讀起來更生動，好像動作一直在做。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-shake-feather.png', before: '小鳥洗完澡，', join: '', noun: '，把水甩乾', ask: '小鳥洗完澡做什麼', look: '再看看圖片，小鳥抖動身上的毛。', options: ['抖抖羽毛', '拍拍手', '搖搖頭', '揉揉眼睛'], clue: '提示：把身上的毛甩一甩。', explain: '答案是「抖抖羽毛」，完整的句子是「小鳥洗完澡，抖抖羽毛，把水甩乾」。' },
          { id: 'p2-pq2', img: 'pq-clap.png', before: '表演結束，大家', join: '', noun: '，說好棒', ask: '表演結束大家做什麼', look: '再看看圖片，大家兩手一直碰在一起。', options: ['拍拍手', '抖抖羽毛', '搖搖頭', '伸伸腰'], clue: '提示：兩隻手碰在一起。', explain: '答案是「拍拍手」，完整的句子是「表演結束，大家拍拍手，說好棒」。' },
          { id: 'p2-pq3', img: 'pq-shake-head.png', before: '問弟弟要不要吃苦瓜，他', join: '', noun: '，說不要', ask: '弟弟怎麼表示不要', look: '再看看圖片，弟弟的頭左右轉來轉去。', options: ['搖搖頭', '拍拍手', '伸伸腰', '抖抖羽毛'], clue: '提示：頭左右擺。', explain: '答案是「搖搖頭」，完整的句子是「問弟弟要不要吃苦瓜，他搖搖頭，說不要」。' },
          { id: 'p2-pq4', img: 'pq-rub-eyes.png', before: '妹妹剛睡醒，', join: '', noun: '，還想睡', ask: '妹妹剛睡醒做什麼', look: '再看看圖片，妹妹用手背擦眼睛。', options: ['揉揉眼睛', '搖搖頭', '拍拍手', '抖抖羽毛'], clue: '提示：用手輕輕擦眼睛。', explain: '答案是「揉揉眼睛」，完整的句子是「妹妹剛睡醒，揉揉眼睛，還想睡」。' },
          { id: 'p2-pq5', img: 'pq-stretch.png', before: '坐了好久，爸爸站起來', join: '', noun: '，好舒服', ask: '爸爸站起來做什麼', look: '再看看圖片，爸爸雙手舉高，身體拉長。', options: ['伸伸腰', '揉揉眼睛', '拍拍手', '搖搖頭'], clue: '提示：把身體拉直拉長。', explain: '答案是「伸伸腰」，完整的句子是「坐了好久，爸爸站起來伸伸腰，好舒服」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-shake-feather.png', parts: ['抖抖', '羽毛'] },
          { id: 'pq2', img: 'pq-clap.png', parts: ['拍拍', '手'] },
          { id: 'pq3', img: 'pq-shake-head.png', parts: ['搖搖', '頭'] },
          { id: 'pq4', img: 'pq-rub-eyes.png', parts: ['揉揉', '眼睛'] },
          { id: 'pq5', img: 'pq-stretch.png', parts: ['伸伸', '腰'] }
        ]
      },
      words: [
        { word: '孤單', meaning: '只有自己一個，沒有人陪。', img: 'lonely.png' },
        { word: '迎接', meaning: '到門口或路上，高興的等著到來的人。', img: 'welcome.png' }
      ],
      choose: [
        { id: 'pw1', word: '孤單', options: ['朋友都搬走了，他覺得很孤單。', '全班一起去郊遊，大家都很孤單。'], clue: '提示：想一想，「孤單」是不是沒有人陪？', explain: '第一句用得對：朋友搬走，沒人陪。全班一起去，不孤單。' },
        { id: 'pw2', word: '迎接', options: ['全家到機場迎接回國的叔叔。', '小偷跑來了，我們開心的迎接他。'], clue: '提示：想一想，「迎接」是不是高興的等人來？', explain: '第一句用得對：高興的等叔叔回來。不會高興的等小偷，句子說不通。' }
      ],
      make: [
        { id: 'pm1', word: '孤單', clue: '提示：想想看，什麼時候會覺得孤單？', model: '爸爸媽媽都去上班，我一個人在家覺得好孤單。' },
        { id: 'pm2', word: '迎接', clue: '提示：想想看，你迎接過誰？', model: '過年時，我在門口迎接爺爺奶奶。' }
      ]
    },
    pattern: [
      { key: 'youer', id: 'ye', title: '又……又……', img: 'youer.png',
        meaning: '用兩個「又」，把同時有的兩種樣子或感覺一起說出來。',
        examples: ['這顆西瓜又大顆又香甜。'],
        match: [
          { id: 'pt-ye-m1', img: 'pt-tired-runner.png', front: '跑完步，哥哥又累', options: ['又渴。', '是星期一。', '很書本。'], clue: '提示：跑完步還會覺得怎麼樣？', explain: '答案是「又渴」：說出同時有的另一種感覺。' },
          { id: 'pt-ye-m2', img: 'pt-new-shoes.png', front: '我的新鞋子又好看', options: ['又好穿。', '在冰箱裡。', '會唱歌。'], clue: '提示：新鞋子還有什麼好？', explain: '答案是「又好穿」：說出同時有的另一個樣子。' },
          { id: 'pt-ye-m3', img: 'pt-rainy-road.png', front: '下雨後的路又溼', options: ['又滑。', '是紅色的。', '在睡覺。'], clue: '提示：溼溼的路還會怎麼樣？', explain: '答案是「又滑」：說出同時有的另一個樣子。' }
        ],
        conj: [
          { id: 'pt-ye-c1', full: '小狗跑回來，身上又髒兮兮又溼答答。', img: 'pt-muddy-dog.png', sentence: '小狗跑回來，身上＿髒兮兮＿溼答答。', options: ['又……又……', '……只好……', '有的……有的……'], clue: '提示：兩種樣子一起說。數數看有幾個空格。', explain: '答案是「又……又……」：又髒兮兮，又溼答答。' },
          { id: 'pt-ye-c2', full: '這條河的水又清澈又冰涼。', img: 'pt-clear-river.png', sentence: '這條河的水＿清澈＿冰涼。', options: ['又……又……', '……只好……', '有的……有的……'], clue: '提示：兩種樣子一起說。數數看有幾個空格。', explain: '答案是「又……又……」：又清澈，又冰涼。' },
          { id: 'pt-ye-c3', full: '奶奶做的饅頭又香噴噴又軟綿綿。', img: 'pt-soft-buns.png', sentence: '奶奶做的饅頭＿香噴噴＿軟綿綿。', options: ['又……又……', '……只好……', '有的……有的……'], clue: '提示：兩種樣子一起說。數數看有幾個空格。', explain: '答案是「又……又……」：又香噴噴，又軟綿綿。' }
        ],
        half: [
          { id: 'pt-ye-h1', front: '夏天的中午又熱', clue: '提示：夏天中午還會怎麼樣？記得要說「又」。', model: '又悶。' },
          { id: 'pt-ye-h2', front: '我的好朋友又聰明', clue: '提示：好朋友還有什麼優點？記得要說「又」。', model: '又善良。' }
        ],
        whole: [
          { id: 'pt-ye-w1', clue: '提示：用兩個「又」，說出一樣東西的兩種樣子。', model: '媽媽買的草莓又大顆又香甜。' }
        ] },
      { key: 'zhihaozuo', id: 'zh', title: '……只好……', img: 'zhihaozuo.png',
        meaning: '「只好」前面說遇到的情況，後面說沒有別的辦法，不得不做的事。',
        examples: ['下大雨了，我們只好待在家裡。'],
        match: [
          { id: 'pt-zh-m1', img: 'pt-bus-gone.png', front: '公車開走了，', options: ['我只好等下一班。', '公車是綠色的。', '只好很公車。'], clue: '提示：沒搭到車，不得不怎麼做？', explain: '答案是「我只好等下一班」：說出不得不做的事。' },
          { id: 'pt-zh-m2', img: 'pt-no-eraser.png', front: '我忘了帶橡皮擦，', options: ['只好跟同學借。', '橡皮擦白白的。', '只好很文具。'], clue: '提示：沒有橡皮擦，不得不怎麼做？', explain: '答案是「只好跟同學借」：說出不得不做的事。' },
          { id: 'pt-zh-m3', img: 'pt-store-closed.png', front: '商店關門了，', options: ['媽媽只好明天再來買。', '媽媽就馬上走進去買。', '媽媽只好把錢全丟掉。'], clue: '提示：買不到東西，不得不怎麼做？', explain: '答案是「媽媽只好明天再來買」：說出不得不做的事。' }
        ],
        conj: [
          { id: 'pt-zh-c1', full: '鞋帶斷了，弟弟只好光著腳走回家。', img: 'pt-broken-lace.png', sentence: '鞋帶斷了，弟弟＿＿光著腳走回家。', options: ['……只好……', '又……又……', '有的……有的……'], clue: '提示：沒有辦法，不得不這樣做。數數看有幾個空格。', explain: '答案是「……只好……」：鞋帶斷了，不得不光腳走。' },
          { id: 'pt-zh-c2', full: '電梯壞了，大家只好走樓梯上樓。', img: 'pt-broken-lift.png', sentence: '電梯壞了，大家＿＿走樓梯上樓。', options: ['……只好……', '又……又……', '有的……有的……'], clue: '提示：沒有辦法，不得不這樣做。數數看有幾個空格。', explain: '答案是「……只好……」：電梯壞了，不得不走樓梯。' },
          { id: 'pt-zh-c3', full: '雨傘被風吹走，我只好淋著雨跑回家。', img: 'pt-lost-umbrella.png', sentence: '雨傘被風吹走，我＿＿淋著雨跑回家。', options: ['……只好……', '又……又……', '有的……有的……'], clue: '提示：沒有辦法，不得不這樣做。數數看有幾個空格。', explain: '答案是「……只好……」：沒有傘，不得不淋雨。' }
        ],
        half: [
          { id: 'pt-zh-h1', front: '鉛筆斷了，', clue: '提示：你不得不怎麼做？記得要說「只好」。', model: '我只好拿出削鉛筆機。' },
          { id: 'pt-zh-h2', front: '冰箱裡沒有牛奶了，', clue: '提示：你不得不怎麼做？記得要說「只好」。', model: '我只好改喝豆漿。' }
        ],
        whole: [
          { id: 'pt-zh-w1', clue: '提示：先說遇到的情況，再用「只好」說不得不做的事。', model: '球掉進水溝裡，我們只好請警衛叔叔幫忙。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文寫天鵝「高高」的飛、陽光「暖暖」的，讀起來更好聽。',
          show: { sentence: '小貓的毛軟軟的、白白的。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '湖水藍藍的，好漂亮。', answer: true, clue: '提示：有沒有同一個字連在一起？', explain: '是疊字：「藍藍」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '湖水是藍色的。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['天鵝的脖子長長的。', '天鵝的脖子很長。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「長長」是疊字。' },
            { id: 'rh-re-p2', options: ['小鴨子毛茸茸的。', '小鴨子有黃色的毛。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「茸茸」是疊字。' },
            { id: 'rh-re-p3', options: ['月亮圓圓的，像大盤子。', '今天是滿月。', '月亮在天上。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「圓圓」是疊字。' },
            { id: 'rh-re-p4', options: ['雪地上白茫茫一片。', '雪地上都是雪。', '地上有雪。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「茫茫」是疊字。' },
            { id: 'rh-re-p5', options: ['蘋果紅通通的，好好吃。', '蘋果是紅色的。', '我買了蘋果。', '蘋果長在樹上。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「通通」是疊字。' },
            { id: 'rh-re-p6', options: ['小河靜靜的流著。', '小河在流。', '河裡有魚。', '我去河邊玩。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「靜靜」是疊字。' }
          ] },
        { key: 'repeat', name: '類疊', meaning: '同一個詞或同一句話，隔開來重複說兩次以上，讀起來有節奏。', example: '課文說「走哇走」兩次，把「走」隔開來說，好像一直走不停。',
          show: { sentence: '找哇找，找到了一顆紅蘋果。', mark: ['找'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '沒人陪他玩，沒人陪他笑。', answer: true, mark: ['沒人陪他'], clue: '提示：找找看，有沒有同一個詞說了好幾次？', explain: '是類疊：「沒人陪他」說了兩次。' },
            { id: 'rh-rp-y2', sentence: '他一個人玩。', answer: false, clue: '提示：這句話裡，有沒有同一個詞說了好幾次？', explain: '不是類疊：這句話沒有重複說同一個詞。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['爬呀爬，爬到了山頂。', '我們爬到山頂。'], mark: ['爬'], clue: '提示：哪一句把同一個字隔開說了好幾次？', explain: '「爬」說了好幾次，是類疊。' },
            { id: 'rh-rp-p2', options: ['我好想好想吃冰淇淋。', '我很想吃冰淇淋。'], mark: ['好想'], clue: '提示：哪一句把同一個詞說了兩次？', explain: '「好想」說了兩次，是類疊。' },
            { id: 'rh-rp-p3', options: ['游哇游，游到了對岸。', '小魚游到對岸。', '對岸有很多石頭。'], mark: ['游'], clue: '提示：哪一句把同一個字說了好幾次？', explain: '「游」說了好幾次，是類疊。' },
            { id: 'rh-rp-p4', options: ['有人唱歌，有人跳舞。', '大家在表演。', '表演很好看。'], mark: ['有人'], clue: '提示：哪一句把同一個詞說了兩次？', explain: '「有人」說了兩次，是類疊。' },
            { id: 'rh-rp-p5', options: ['等啊等，春天終於來了。', '春天來了。', '春天有很多花。', '我喜歡春天。'], mark: ['等'], clue: '提示：哪一句把同一個字說了好幾次？', explain: '「等」說了好幾次，是類疊。' },
            { id: 'rh-rp-p6', options: ['你也笑，我也笑，大家都笑了。', '大家都笑了。', '笑聲很大。', '我們很開心。'], mark: ['笑'], clue: '提示：哪一句把同一個字說了好幾次？', explain: '「笑」說了好幾次，是類疊。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '雪花白白的，輕輕的飄下來。', answer: '疊字', clue: '提示：有沒有同一個字連在一起？', explain: '答案是「疊字」：「白白」、「輕輕」是同一個字重複用。' },
        { id: 'rh2', sentence: '小鴨子胖嘟嘟的，好可愛。', answer: '疊字', clue: '提示：「嘟嘟」是什麼？', explain: '答案是「疊字」：「嘟嘟」是同一個字重複用。' },
        { id: 'rh3', sentence: '跑哇跑，跑到了終點。', answer: '類疊', mark: ['跑'], clue: '提示：「跑」有沒有隔開來說了好幾次？', explain: '答案是「類疊」：「跑」隔開來說了好幾次。' },
        { id: 'rh4', sentence: '沒人跟他說話，沒人跟他玩。', answer: '類疊', mark: ['沒人跟他'], clue: '提示：「沒人跟他」說了幾次？', explain: '答案是「類疊」：「沒人跟他」說了兩次。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E10 = d; }
})(this);

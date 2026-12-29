/* 五下（康軒）第 5 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者、女兒', '晏子、齊景公', '小記者、醫師', '孫悟空、如來佛'], paras: [2, 3], why: '作者說自己和女兒一起讀小說，後來自己動手寫書。' },
      { id: 'wh-shi', key: '事', options: ['作者不放棄，實現當作家的夢想', '作者去故宮工作', '女兒寫了一本書', '大家一起去露營'], paras: [5, 8], why: '作者從小想當作家，一直沒有放棄，最後真的成為作家。' },
      { id: 'wh-time', key: '時', options: ['四十歲那年、寂靜的夜裡', '中秋節晚上', '春秋時代', '下雪的冬天'], paras: [2, 3], why: '作者四十歲開始和女兒讀小說，常在安靜的晚上寫作。' },
      { id: 'wh-di', key: '地', options: ['家裡、故宮、美國西部', '海邊沙灘', '古代朝廷', '十字路口'], paras: [6, 7], why: '作者在家寫作，也到故宮看展覽、到美國西部露營找靈感。' },
      { id: 'wh-wu', key: '物', options: ['奇幻小說、電腦、玉飾', '月餅、燈籠', '紙條、黑板', '小車、跑車'], paras: [3, 6], why: '作者讀奇幻小說，用電腦寫故事，看到古代玉飾得到靈感。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['掉進黑洞的東西還出得來嗎？', '作者說所有的想法突然怎麼了？'], why: '黑洞會把東西吸住出不來。作者用它比喻腦袋卡住、想不出點子的時候。' },
      qj: { think: ['作者遇到寫不出來的時候，做了哪些事？', '作者對自己最基本的要求是什麼？'], why: '作者會先休息、閱讀、旅行，再回來寫，而且從不放棄，所以遇到困難也可以這樣做。' }
    },
    talkChoices: {
      k1: { good: ['我想當畫家，所以我每天都畫一張圖來練習。', '我想當科學家，所以我會多讀科學的書。'], bad: ['我想當很有錢的人，買一間大房子給全家住。', '我昨晚做了一個夢，夢到自己在天上飛。'], why: '題目要說夢想、打算怎麼做。「買一間大房子」沒有說怎麼做；「做了一個夢」是睡覺的夢。' },
      k2: { good: ['我想寫一隻會說話的貓，牠能帶人穿越到古代。', '我想寫一把魔法傘，打開就能飛上天。'], bad: ['我想寫一個很好看的奇幻故事，讓大家喜歡。', '我喜歡看奇幻故事，因為情節很刺激。'], why: '題目問想寫什麼神奇的東西。「很好看的奇幻故事」沒有說神奇的東西；「喜歡看」沒有說自己要寫什麼。' }
    },
    hanzi: [
      { id: 'h-盈', combo: { layout: 'tb', parts: [['夃', 's', ''], ['皿', 'm', '器皿']] }, char: '盈', zhuyin: 'ㄧㄥˊ', radical: '皿', strokes: 9, words: ['輕盈', '充盈'], say: '盈，充盈的盈', cloze: '充＿', img: 'light-float.png', options: ['盈', '孟', '盆', '益'], clue: '這個字的上面是「夃」，下面是「皿」。', explain: '答案是「盈」；「孟」的上面是「子」，「盆」的上面是「分」，「益」的上面是「䒑」和「八」。', parts: ['夃', '皿'], story: '下面是盛東西的器皿，上面念起來有點像這個字。器皿裡裝得滿滿的，就是「盈」。', sentence: '水庫的水很充盈，夏天不怕缺水。', build: { layout: 'tb', show: ['夃', '？'], answer: '皿', options: ['皿', '血', '四', '田'], clue: '想一想：裝東西的容器裝得滿滿的，下面放什麼部首？' } },
      { id: 'h-浸', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['㑴', 's', '']] }, char: '浸', zhuyin: 'ㄐㄧㄣˋ', radical: '水', strokes: 10, words: ['沉浸', '浸泡'], say: '浸，浸泡的浸', cloze: '＿泡', img: 'immerse.png', options: ['浸', '侵', '寢', '漫'], clue: '這個字的左邊是三點水，右邊和「侵」的右邊一樣。', explain: '答案是「浸」；「侵」的左邊是人字旁，「寢」的上面是寶蓋頭，「漫」的右邊是「曼」。', parts: ['氵', '㑴'], story: '左邊是三點水，右邊念起來有點像這個字。把東西泡在水裡，就是「浸」。', sentence: '媽媽把髒衣服浸泡在肥皂水裡。', build: { layout: 'lr', show: ['？', '㑴'], answer: '氵', options: ['氵', '亻', '宀', '扌'], clue: '想一想：把東西泡在水裡，左邊放什麼部首？' } },
      { id: 'h-稀', combo: { layout: 'lr', parts: [['禾', 'm', '禾苗'], ['希', 's', '']] }, char: '稀', zhuyin: 'ㄒㄧ', radical: '禾', strokes: 12, words: ['稀奇古怪', '稀少'], say: '稀，稀少的稀', cloze: '＿少', img: 'strange.png', options: ['稀', '希', '晞', '烯'], clue: '這個字的左邊是禾字旁，右邊是「希」。', explain: '答案是「稀」；「希」的左邊沒有東西，「晞」的左邊是日字旁，「烯」的左邊是火字旁。', parts: ['禾', '希'], story: '左邊是禾苗，右邊的「希」念起來像這個字。禾苗種得疏疏的、不密，就是「稀」，後來也指很少。', sentence: '沙漠裡的植物很稀少。', build: { layout: 'lr', show: ['？', '希'], answer: '禾', options: ['禾', '日', '火', '木'], clue: '想一想：本來是說田裡的稻苗種得不密，左邊放什麼部首？' } },
      { id: 'h-儲', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['諸', 's', '']] }, char: '儲', zhuyin: 'ㄔㄨˊ', radical: '人', strokes: 18, words: ['儲藏室', '儲存'], say: '儲，儲存的儲', cloze: '＿存', img: 'storeroom.png', options: ['儲', '諸', '緒', '著'], clue: '這個字的左邊是人字旁，右邊是「諸」。', explain: '答案是「儲」；「諸」的左邊沒有人字旁，「緒」的左邊是糸字旁，「著」的上面是草字頭。', parts: ['亻', '諸'], story: '左邊是人，右邊的「諸」念起來像這個字。人把東西收起來、存放好，就是「儲」。', sentence: '松鼠在樹洞裡儲存過冬的食物。', build: { layout: 'lr', show: ['？', '諸'], answer: '亻', options: ['亻', '糸', '扌', '彳'], clue: '想一想：人把東西收好存起來，左邊放什麼部首？' } },
      { id: 'h-寵', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['龍', 's', '']] }, char: '寵', zhuyin: 'ㄔㄨㄥˇ', radical: '宀', strokes: 19, words: ['寵物', '寵愛'], say: '寵，寵愛的寵', cloze: '＿愛', img: 'pet.png', options: ['寵', '龍', '襲', '籠'], clue: '這個字的上面是寶蓋頭，下面是「龍」。', explain: '答案是「寵」；「龍」的上面沒有寶蓋頭，「襲」的下面是「衣」，「籠」的上面是竹字頭。', parts: ['宀', '龍'], story: '上面是房子，下面的「龍」念起來有點像這個字。在家裡被疼愛、被呵護，就是「寵」。', sentence: '奶奶很寵愛最小的孫子。', build: { layout: 'tb', show: ['？', '龍'], answer: '宀', options: ['宀', '竹', '艹', '雨'], clue: '想一想：在家裡被疼愛，上面放什麼部首？' } },
      { id: 'h-寂', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['叔', 's', '']] }, char: '寂', zhuyin: 'ㄐㄧˋ', radical: '宀', strokes: 11, words: ['寂靜', '寂寞'], say: '寂，寂寞的寂', cloze: '＿寞', img: 'silent-night.png', options: ['寂', '叔', '淑', '督'], clue: '這個字的上面是寶蓋頭，下面是「叔」。', explain: '答案是「寂」；「叔」的上面沒有寶蓋頭，「淑」的左邊是三點水，「督」的下面是「目」。', parts: ['宀', '叔'], story: '上面是房子，下面的「叔」念起來有點像這個字。屋子裡沒有人、靜悄悄的，就是「寂」。', sentence: '好朋友搬走了，他覺得好寂寞。', build: { layout: 'tb', show: ['？', '叔'], answer: '宀', options: ['宀', '艹', '目', '氵'], clue: '想一想：屋子裡靜悄悄的，上面放什麼部首？' } },
      { id: 'h-螢', combo: { type: '形聲字', pict: '上面是兩個火和冖，像一閃一閃發光的樣子；下面是虫。會發光的小蟲，就是這個字。' }, char: '螢', zhuyin: 'ㄧㄥˊ', radical: '虫', strokes: 16, words: ['螢幕', '螢火蟲'], say: '螢，螢火蟲的螢', cloze: '＿火蟲', img: 'screen.png', options: ['螢', '瑩', '營', '鶯'], clue: '這個字的上面像兩個火加一個冖，下面是「虫」。', explain: '答案是「螢」；「瑩」的下面是「玉」，「營」的下面是兩個「口」，「鶯」的下面是「鳥」。', parts: ['火', '火', '冖', '虫'], story: '上面像兩把火，下面是虫。尾巴會發光的小蟲，就是「螢火蟲」。', sentence: '夏天晚上，草叢裡飛著螢火蟲。' },
      { id: 'h-悉', combo: { layout: 'tb', parts: [['釆', 's', ''], ['心', 'm', '心']] }, char: '悉', zhuyin: 'ㄒㄧ', radical: '心', strokes: 11, words: ['熟悉', '悉心'], say: '悉，悉心的悉', cloze: '＿心', img: 'familiar.png', options: ['悉', '番', '息', '您'], clue: '這個字的上面是「釆」，下面是「心」。', explain: '答案是「悉」；「番」的下面是「田」，「息」的上面是「自」，「您」的上面是「你」。', parts: ['釆', '心'], story: '上面的「釆」像野獸的腳印，下面是心。用心分辨腳印，就能知道得很清楚，就是「熟悉」。', sentence: '護理師悉心照顧每一位病人。', build: { layout: 'tb', show: ['釆', '？'], answer: '心', options: ['心', '田', '自', '木'], clue: '想一想：要專注的去分辨清楚，下面放什麼部首？' } },
      { id: 'h-賦', combo: { layout: 'lr', parts: [['貝', 'm', '錢財'], ['武', 's', '']] }, char: '賦', zhuyin: 'ㄈㄨˋ', radical: '貝', strokes: 15, words: ['賦予', '天賦'], say: '賦，天賦的賦', cloze: '天＿', img: 'give-life.png', options: ['賦', '武', '斌', '賊'], clue: '這個字的左邊是「貝」，右邊是「武」。', explain: '答案是「賦」；「武」的左邊沒有東西，「斌」的左邊是「文」，「賊」的右邊是「戎」。', parts: ['貝', '武'], story: '左邊是貝，表示錢財；右邊的「武」念起來有點像這個字。古時候是收錢財，後來有「給」的意思，天生給的才能叫「天賦」。', sentence: '她很有音樂的天賦。', build: { layout: 'lr', show: ['？', '武'], answer: '貝', options: ['貝', '文', '目', '見'], clue: '想一想：古時候是收取錢財，左邊放什麼部首？' } },
      { id: 'h-龍', combo: { type: '象形字', pict: '像一隻頭上有角、張大嘴巴、身體彎彎長長的神獸。' }, char: '龍', zhuyin: 'ㄌㄨㄥˊ', radical: '龍', strokes: 16, words: ['龍冠鳳紋玉飾', '龍舟'], say: '龍，龍舟的龍', cloze: '＿舟', img: 'jade-ornament.png', options: ['龍', '寵', '籠', '聾'], clue: '這個字左邊上面是「立」，下面是「月」，右邊像彎彎曲曲的身體。', explain: '答案是「龍」；「寵」的上面有寶蓋頭，「籠」的上面是竹字頭，「聾」的下面是「耳」。', parts: ['立', '月', '巳'], story: '像一隻長長的神獸，頭上有角，身體彎彎曲曲。端午節划的船，就是「龍舟」。', sentence: '端午節，河上有龍舟比賽。' },
      { id: 'h-冠', combo: { type: '會意字', pict: '上面是冖，像一頂帽子；裡面是「元」（頭）和「寸」（手）。用手把帽子戴到頭上，就是這個字。' }, char: '冠', zhuyin: 'ㄍㄨㄢ', radical: '冖', strokes: 9, words: ['龍冠鳳紋玉飾', '皇冠'], say: '冠，皇冠的冠', cloze: '皇＿', img: 'crown.png', options: ['冠', '寇', '冗', '完'], clue: '這個字的上面是禿寶蓋，裡面是「元」和「寸」。', explain: '答案是「冠」；「寇」的上面是寶蓋頭，「冗」的裡面是「几」，「完」的上面是寶蓋頭，也沒有「寸」。', parts: ['冖', '元', '寸'], story: '上面像帽子，裡面是頭和手。用手把帽子戴到頭上，就是「冠」，國王戴的叫「皇冠」。', sentence: '公主頭上戴著閃亮的皇冠。' },
      { id: 'h-鳳', combo: { type: '象形字', pict: '像一隻頭上有冠毛、尾巴長長的美麗大鳥，外面是「几」，裡面有「鳥」。' }, char: '鳳', zhuyin: 'ㄈㄥˋ', radical: '鳥', strokes: 14, words: ['龍冠鳳紋玉飾', '鳳凰'], say: '鳳，鳳凰的鳳', cloze: '＿凰', img: 'phoenix.png', options: ['鳳', '鳥', '凰', '風'], clue: '這個字的外面是「几」，裡面是「鳥」。', explain: '答案是「鳳」；「鳥」的外面沒有「几」，「凰」的裡面是「皇」，「風」的裡面是「虫」。', parts: ['几', '鳥'], story: '外面是几，裡面是鳥。傳說中最美麗的神鳥，就是「鳳凰」。', sentence: '傳說中的鳳凰有五彩的羽毛。' },
      { id: 'h-紋', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['文', 's', '']] }, char: '紋', zhuyin: 'ㄨㄣˊ', radical: '糸', strokes: 10, words: ['龍冠鳳紋玉飾', '花紋'], say: '紋，花紋的紋', cloze: '花＿', img: 'pattern-lines.png', options: ['紋', '蚊', '汶', '玟'], clue: '這個字的左邊是糸字旁，右邊是「文」。', explain: '答案是「紋」；「蚊」的左邊是虫字旁，「汶」的左邊是三點水，「玟」的左邊是玉字旁。', parts: ['糸', '文'], story: '左邊是糸字旁，右邊的「文」念起來像這個字。布上織出來的線條圖案，就是「花紋」。', sentence: '這件衣服上有漂亮的花紋。', build: { layout: 'lr', show: ['？', '文'], answer: '糸', options: ['糸', '虫', '氵', '王'], clue: '想一想：布上織出來的線條，左邊放什麼部首？' } },
      { id: 'h-閱', combo: { type: '形聲字', pict: '外面是門，裡面的「兌」念起來有點像這個字。古時候站在門口一個一個查看，後來有「看」的意思。' }, char: '閱', zhuyin: 'ㄩㄝˋ', radical: '門', strokes: 15, words: ['閱讀', '查閱'], say: '閱，查閱的閱', cloze: '查＿', img: 'reading.png', options: ['閱', '悅', '說', '閒'], clue: '這個字的外面是門，裡面是「兌」。', explain: '答案是「閱」；「悅」的左邊是豎心旁，「說」的左邊是言字旁，「閒」的裡面是「月」。', parts: ['門', '兌'], story: '外面是門，裡面是「兌」。站在門口一個一個仔細看，就是「閱」。', sentence: '我在圖書館查閱恐龍的資料。' },
      { id: 'h-湧', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['勇', 's', '']] }, char: '湧', zhuyin: 'ㄩㄥˇ', radical: '水', strokes: 12, words: ['湧現', '湧出'], say: '湧，湧出的湧', cloze: '＿出', img: 'surge.png', options: ['湧', '勇', '踊', '俑'], clue: '這個字的左邊是三點水，右邊是「勇」。', explain: '答案是「湧」；「勇」的左邊沒有東西，「踊」的左邊是足字旁，「俑」的左邊是人字旁。', parts: ['氵', '勇'], story: '左邊是三點水，右邊的「勇」念起來像這個字。水從地下用力冒出來，就是「湧」。', sentence: '泉水從石縫裡湧出來。', build: { layout: 'lr', show: ['？', '勇'], answer: '氵', options: ['氵', '足', '亻', '扌'], clue: '想一想：泉水從地下冒出來，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-輕盈', cloze: true, clozeOptions: ['輕盈', '笨重', '遲鈍', '肥胖'], word: '輕盈', meaning: '身體沒什麼重量，動作靈巧。', example: '芭蕾舞者踮著腳尖，舞步好＿＿。', img: 'light-float.png', options: ['輕盈', '素材', '湧現', '寂靜'] },
      { id: 'v-沉浸', cloze: true, clozeOptions: ['沉浸', '離開', '討厭', '忘記'], word: '沉浸', meaning: '整個人投入，好像泡在裡面一樣。', example: '他＿＿在音樂裡，連媽媽叫他都沒聽見。', img: 'immerse.png', options: ['沉浸', '螢幕', '逐一', '鮮少'] },
      { id: 'v-稀奇古怪', cloze: true, clozeOptions: ['稀奇古怪', '平淡無奇', '普普通通', '司空見慣'], word: '稀奇古怪', meaning: '很少見、和平常很不一樣。', example: '這家店賣的都是＿＿＿＿的玩具。', img: 'strange.png', options: ['稀奇古怪', '賦予', '閱讀', '寵物'] },
      { id: 'v-再三回味', cloze: true, clozeOptions: ['再三回味', '馬上忘記', '不想再提', '隨便看看'], word: '再三回味', meaning: '一次又一次的想起來，覺得意猶未盡。', example: '那次旅行太開心了，讓我＿＿＿＿。', img: 'savor.png', options: ['再三回味', '儲藏室', '靈感', '熟悉'] },
      { id: 'v-儲藏室', cloze: true, clozeOptions: ['儲藏室', '游泳池', '操場', '電影院'], word: '儲藏室', meaning: '專門用來放東西的小房間。', example: '舊的電風扇收在＿＿＿裡。', img: 'storeroom.png', options: ['儲藏室', '法力無窮', '輕盈', '暢銷書'] },
      { id: 'v-寵物', cloze: true, clozeOptions: ['寵物', '桌子', '雨傘', '鉛筆'], word: '寵物', meaning: '養在家裡、被人疼愛的貓狗等小生命。', example: '我家的＿＿是一隻白色的小兔子。', img: 'pet.png', options: ['寵物', '靈光一閃', '沉浸', '素材'] },
      { id: 'v-寂靜', cloze: true, clozeOptions: ['寂靜', '吵鬧', '喧嘩', '熱鬧'], word: '寂靜', meaning: '一點聲音也沒有。', example: '深夜的山林一片＿＿。', img: 'silent-night.png', options: ['寂靜', '逐一', '稀奇古怪', '湧現'] },
      { id: 'v-螢幕', cloze: true, clozeOptions: ['螢幕', '枕頭', '水桶', '鞋子'], word: '螢幕', meaning: '電腦、電視上顯示畫面的地方。', example: '不要離電視＿＿太近。', img: 'screen.png', options: ['螢幕', '再三回味', '鮮少', '閱讀'] },
      { id: 'v-熟悉', cloze: true, clozeOptions: ['熟悉', '陌生', '奇怪', '新鮮'], word: '熟悉', meaning: '知道得很清楚。', example: '回到老家，看到＿＿的街道，好親切。', img: 'familiar.png', options: ['熟悉', '寵物', '賦予', '儲藏室'] },
      { id: 'v-法力無窮', cloze: true, clozeOptions: ['法力無窮', '手無寸鐵', '弱不禁風', '有氣無力'], word: '法力無窮', meaning: '神奇的本領大得沒有盡頭。', example: '故事裡的老神仙＿＿＿＿，能呼風喚雨。', img: 'magic-power.png', options: ['法力無窮', '螢幕', '靈感', '輕盈'] },
      { id: 'v-鮮少', cloze: true, clozeOptions: ['鮮少', '常常', '天天', '總是'], word: '鮮少', meaning: '不多見、不常有。', example: '這座小島＿＿有遊客來。', img: 'rare.png', options: ['鮮少', '暢銷書', '寂靜', '沉浸'] },
      { id: 'v-賦予', cloze: true, clozeOptions: ['賦予', '拿走', '搶走', '丟掉'], word: '賦予', meaning: '給，交給。', example: '老師＿＿我們一個重要的任務。', img: 'give-life.png', options: ['賦予', '熟悉', '龍冠鳳紋玉飾', '逐一'] },
      { id: 'v-靈感', cloze: true, clozeOptions: ['靈感', '灰塵', '垃圾', '噪音'], word: '靈感', meaning: '突然想到的好點子。', example: '看到窗外的雨，她有了寫詩的＿＿。', img: 'inspiration.png', options: ['靈感', '寵物', '鮮少', '稀奇古怪'] },
      { id: 'v-暢銷書', cloze: true, clozeOptions: ['暢銷書', '舊報紙', '空盒子', '破雨傘'], word: '暢銷書', meaning: '賣得很好、很多人買的讀物。', example: '這本小說是今年的＿＿＿，大家都在看。', img: 'bestseller.png', options: ['暢銷書', '湧現', '再三回味', '螢幕'] },
      { id: 'v-逐一', cloze: true, clozeOptions: ['逐一', '一起', '隨便', '全部'], word: '逐一', meaning: '按照順序，每個都不漏掉。', example: '老師＿＿檢查我們的作業。', img: 'one-by-one.png', options: ['逐一', '法力無窮', '素材', '寵物'] },
      { id: 'v-素材', cloze: true, clozeOptions: ['素材', '零食', '玩具', '雨衣'], word: '素材', meaning: '創作時可以拿來用的資料。', example: '他到處拍照，收集畫畫的＿＿。', img: 'materials.png', options: ['素材', '寂靜', '賦予', '靈光一閃'] },
      { id: 'v-龍冠鳳紋玉飾', cloze: true, clozeOptions: ['龍冠鳳紋玉飾', '塑膠玩具車', '鉛筆盒', '舊報紙'], word: '龍冠鳳紋玉飾', meaning: '故宮收藏的古代寶物，用溫潤的石頭雕成，上面有神獸和吉祥大鳥的圖案。', example: '博物館裡展出了一件＿＿＿＿＿＿，雕工很精細。', img: 'jade-ornament.png', options: ['龍冠鳳紋玉飾', '輕盈', '熟悉', '暢銷書'] },
      { id: 'v-靈光一閃', cloze: true, clozeOptions: ['靈光一閃', '想破頭', '一頭霧水', '毫無頭緒'], word: '靈光一閃', meaning: '突然想到好主意。', example: '他＿＿＿＿，想到了解題的方法。', img: 'lightbulb.png', options: ['靈光一閃', '儲藏室', '沉浸', '鮮少'] },
      { id: 'v-閱讀', cloze: true, clozeOptions: ['閱讀', '吃飯', '跑步', '洗澡'], word: '閱讀', meaning: '看書，了解內容。', example: '每天＿＿二十分鐘，可以學到很多知識。', img: 'reading.png', options: ['閱讀', '稀奇古怪', '法力無窮', '逐一'] },
      { id: 'v-湧現', cloze: true, clozeOptions: ['湧現', '消失', '減少', '躲起來'], word: '湧現', meaning: '大量的冒出來。', example: '看完展覽，他的心中＿＿許多新點子。', img: 'surge.png', options: ['湧現', '靈感', '寂靜', '龍冠鳳紋玉飾'] }
    ],
    charwords: [
      { id: 'cw-盈', char: '盈', img: 'cw-full-reservoir.png', charMeaning: '滿滿的。', word: '充盈', meaning: '充足、滿滿的。', example: '下了幾天雨，水庫的水很＿＿。', options: ['充盈', '浸泡', '寵愛', '花紋'] },
      { id: 'cw-浸', char: '浸', img: 'cw-soak.png', charMeaning: '泡在水裡。', word: '浸泡', meaning: '把東西放進液體裡，讓它吸飽水分。', example: '煮紅豆前，要先把紅豆＿＿一晚。', options: ['浸泡', '稀少', '天賦', '查閱'] },
      { id: 'cw-稀', char: '稀', img: 'cw-few-plants.png', charMeaning: '不多。', word: '稀少', meaning: '數量不多。', example: '沙漠裡的雨水很＿＿。', options: ['稀少', '儲存', '龍舟', '湧出'] },
      { id: 'cw-儲', char: '儲', img: 'cw-squirrel-store.png', charMeaning: '收起來存放。', word: '儲存', meaning: '把東西收起來，留著以後用。', example: '松鼠在樹洞裡＿＿食物。', options: ['儲存', '寂寞', '皇冠', '充盈'] },
      { id: 'cw-寵', char: '寵', img: 'cw-grandma-love.png', charMeaning: '疼愛。', word: '寵愛', meaning: '特別疼、特別呵護。', example: '奶奶最＿＿小孫女了。', options: ['寵愛', '螢火蟲', '鳳凰', '浸泡'] },
      { id: 'cw-寂', char: '寂', img: 'cw-lonely.png', charMeaning: '安靜、冷清。', word: '寂寞', meaning: '一個人孤單、冷清。', example: '好朋友搬走後，他覺得很＿＿。', options: ['寂寞', '悉心', '花紋', '稀少'] },
      { id: 'cw-螢', char: '螢', img: 'cw-firefly.png', charMeaning: '會發光的小蟲。', word: '螢火蟲', meaning: '尾巴會一閃一閃發光的小甲殼生物。', example: '夏夜的草叢裡飛著＿＿＿。', options: ['螢火蟲', '天賦', '查閱', '儲存'] },
      { id: 'cw-悉', char: '悉', img: 'cw-careful-nurse.png', charMeaning: '全部、仔細。', word: '悉心', meaning: '用盡全部的注意力，很仔細。', example: '護理師＿＿照顧每一位病人。', options: ['悉心', '龍舟', '湧出', '寵愛'] },
      { id: 'cw-賦', char: '賦', img: 'cw-music-talent.png', charMeaning: '天生給的。', word: '天賦', meaning: '生下來就有的才能。', example: '她很有音樂＿＿，三歲就會彈琴。', options: ['天賦', '皇冠', '充盈', '寂寞'] },
      { id: 'cw-龍', char: '龍', img: 'cw-dragon-boat.png', charMeaning: '傳說中的神獸。', word: '龍舟', meaning: '船頭雕成神獸樣子的長船，端午節用來比賽。', example: '端午節，大家到河邊看划＿＿。', options: ['龍舟', '鳳凰', '浸泡', '螢火蟲'] },
      { id: 'cw-冠', char: '冠', img: 'cw-princess.png', charMeaning: '帽子。', word: '皇冠', meaning: '國王、王后戴的華麗帽子。', example: '公主頭上戴著閃亮的＿＿。', options: ['皇冠', '花紋', '稀少', '悉心'] },
      { id: 'cw-鳳', char: '鳳', img: 'cw-phoenix-tale.png', charMeaning: '傳說中的神鳥。', word: '鳳凰', meaning: '傳說中最美麗的神鳥。', example: '奶奶說了一個＿＿浴火重生的故事。', options: ['鳳凰', '查閱', '儲存', '天賦'] },
      { id: 'cw-紋', char: '紋', img: 'cw-pattern-shirt.png', charMeaning: '線條、圖案。', word: '花紋', meaning: '東西上面的線條和圖案。', example: '這件衣服上的＿＿好特別。', options: ['花紋', '湧出', '寵愛', '龍舟'] },
      { id: 'cw-閱', char: '閱', img: 'cw-look-up.png', charMeaning: '看。', word: '查閱', meaning: '找出資料來看。', example: '我到圖書館＿＿恐龍的資料。', options: ['查閱', '充盈', '寂寞', '皇冠'] },
      { id: 'cw-湧', char: '湧', img: 'cw-spring.png', charMeaning: '水往上冒。', word: '湧出', meaning: '大量的往外冒。', example: '泉水從石縫裡＿＿。', options: ['湧出', '螢火蟲', '鳳凰', '浸泡'] }
    ],
    idioms: [
      { id: 'i-熱淚盈眶', situationImg: 'id-happy-tears.png',
        anim: {
          fix: { a: { cup: ['🏆', 40, 26, 11] }, s: { 2: [['in', 'cup'], ['jump', 'kid']] } },
          bg: 'school', a: { kid: ['🧒', 40, 62, 14], trophy: ['🏆', 62, 50, 12], tear: ['💧', 46, 45, 9] },
          s: [['他努力練習了一整年。', [['in', 'kid'], ['bob', 'kid']]],
            ['終於拿到了冠軍獎盃。', [['pop', 'trophy'], ['jump', 'kid']]],
            ['他感動得眼淚都要掉下來了。', [['pop', 'tear'], ['fall', 'tear']]]] },
        idiom: '熱淚盈眶', char: '盈', meaning: '眼淚充滿了眼眶，形容非常感動或激動。', example: '看到失散的小狗回家，她熱淚盈眶。', situation: '他努力練習了一整年，終於拿到冠軍，感動得眼淚都要流下來。',
        fill: { options: ['聽到大家為他唱生日歌，爺爺感動得＿＿＿＿。', '他覺得這部電影很無聊，看得＿＿＿＿，一直打瞌睡。'], clue: '提示：哪一句是說非常感動？', explain: '第一句用得對：爺爺很感動。第二句是覺得無聊、想睡覺，用錯了。' } },
      { id: 'i-受寵若驚', situationImg: 'id-surprise-gift.png',
        anim: { bg: 'school', a: { teacher: ['👩‍🏫', 30, 60, 14], kid: ['🧒', 70, 60, 14], gift: ['🎁', 50, 50, 11] },
          s: [['老師叫他到講臺前。', [['in', 'teacher'], ['in', 'kid']]],
            ['老師竟然送他一份禮物。', [['pop', 'gift'], ['mv', 'gift', 62, 50]]],
            ['他又驚又喜，不知道該說什麼。', [['shake', 'kid'], ['jump', 'kid']]]] },
        idiom: '受寵若驚', char: '寵', meaning: '得到意外的疼愛或重視，又高興又不安。', example: '校長親自誇獎他，讓他受寵若驚。', situation: '老師突然送他一份禮物，他又驚又喜，不知道該說什麼。',
        fill: { options: ['名作家竟然記得我的名字，讓我＿＿＿＿。', '大家都不理他，他覺得很＿＿＿＿。'], clue: '提示：哪一句是說得到意外的重視，又驚又喜？', explain: '第一句用得對：被名作家記住，又驚又喜。第二句大家都不理他，正好相反。' } },
      { id: 'i-萬籟俱寂', situationImg: 'id-quiet-night.png',
        anim: {
          fix: { a: { z: ['💤', 40, 38, 10] }, s: { 2: [['in', 'z'], ['shine', 'house']] } },
          bg: 'night', a: { moon: ['🌙', 75, 22, 13], house: ['🏠', 40, 62, 15], owl: ['🦉', 70, 55, 11] },
          s: [['夜深了，月亮高高掛在天上。', [['pop', 'moon']]],
            ['大家都睡了，燈也關了。', [['pop', 'house']]],
            ['四周一點聲音都沒有。', [['in', 'owl'], ['bob', 'owl']]]] },
        idiom: '萬籟俱寂', char: '寂', meaning: '四周所有的聲音都停了，非常安靜。', example: '半夜時萬籟俱寂，只聽得見時鐘滴答響。', situation: '夜深了，大家都睡了，四周一點聲音也沒有。',
        fill: { options: ['深夜的山上＿＿＿＿，只看得見滿天的星星。', '夜市裡人擠人，叫賣聲不停，真是＿＿＿＿。'], clue: '提示：哪一句是說非常安靜？', explain: '第一句用得對：深夜的山上很安靜。第二句夜市很吵，正好相反。' } },
      { id: 'i-生龍活虎', situationImg: 'id-energetic-kid.png',
        anim: { bg: 'park', a: { kid: ['🧒', 30, 62, 14], ball: ['⚽', 55, 66, 11], dog: ['🐕', 78, 62, 12] },
          s: [['感冒好了，弟弟又跑到公園。', [['in', 'kid']]],
            ['他又跑又跳，踢著球。', [['jump', 'kid'], ['mv', 'ball', 75, 60]]],
            ['小狗也跟著他跑來跑去。', [['in', 'dog'], ['jump', 'dog']]]] },
        idiom: '生龍活虎', char: '龍', meaning: '像活潑的龍和虎一樣，形容很有活力、精神十足。', example: '爺爺每天運動，七十歲了還是生龍活虎。', situation: '弟弟感冒好了，又在公園裡跑跑跳跳，精神好得不得了。',
        fill: { options: ['休息一晚後，球員們又＿＿＿＿的回到球場。', '他生病發燒，整天躺在床上，一點也不＿＿＿＿。'], clue: '提示：哪一句是說很有活力？', explain: '第一句用得對：球員們很有精神。第二句他生病沒力氣，正好相反。' } },
      { id: 'i-張冠李戴', situationImg: 'id-wrong-hat.png',
        anim: { bg: 'school', a: { kid: ['👦', 30, 62, 14], kid2: ['🧒', 70, 62, 14], hat: ['🎩', 30, 42, 12] },
          s: [['小張和小李一起上學。', [['in', 'kid'], ['in', 'kid2'], ['pop', 'hat']]],
            ['放學時，帽子被拿錯了。', [['mv', 'hat', 70, 42]]],
            ['小李戴上了小張的帽子。', [['wig', 'kid2'], ['shake', 'kid']]]] },
        idiom: '張冠李戴', char: '冠', meaning: '把姓張的帽子戴到姓李的頭上，比喻弄錯了對象。', example: '這首詩是李白寫的，你說是杜甫，真是張冠李戴。', situation: '小張的帽子被小李拿去戴了，帽子戴錯了人。',
        fill: { options: ['他把哥哥的成績說成是弟弟的，真是＿＿＿＿。', '她仔細核對每個名字，一點也沒有＿＿＿＿。'], clue: '提示：哪一句是說弄錯了對象？', explain: '第一句用得對：把哥哥的成績說成弟弟的。第二句她很仔細，沒有弄錯。' } },
      { id: 'i-鳳毛麟角', situationImg: 'id-rare-bird.png',
        anim: {
          fix: { at: { bird: [8, 20] }, s: { 1: [['mv', 'bird', [50, 42, 1200]]] } },
          bg: 'sky', a: { bird: ['🦚', 50, 45, 15], star: ['✨', 72, 30, 11], kid: ['🧒', 25, 68, 12] },
          s: [['天空飛來一隻美麗的神鳥。', [['pop', 'bird'], ['bob', 'bird']]],
            ['牠的羽毛閃閃發亮。', [['pop', 'star'], ['spin', 'star']]],
            ['小朋友說：「這種鳥好難得看到！」', [['in', 'kid'], ['jump', 'kid']]]] },
        idiom: '鳳毛麟角', char: '鳳', meaning: '像鳳凰的羽毛、麒麟的角，比喻非常稀少珍貴的人或東西。', example: '能同時寫詩又會畫畫的人，真是鳳毛麟角。', situation: '天上飛來一隻羽毛閃亮的神鳥，大家都說這種鳥非常難得一見。',
        fill: { options: ['能把十種樂器都學好的人，可說是＿＿＿＿。', '公園裡的麻雀到處都是，真是＿＿＿＿。'], clue: '提示：哪一句是說非常稀少珍貴？', explain: '第一句用得對：這樣的人很少見。第二句麻雀到處都是，正好相反。' } }
    ],
    fix: [
      { id: 'fx-盈', char: '盈', wrong: '孟', sentence: '湖水滿盈，倒映著藍天。', options: ['盈', '孟', '盆'], clue: '這裡是說裝得滿滿的，想一想，哪一個字的下面是「皿」，上面是「夃」？', explain: '要改成「盈」。滿滿的是「滿盈」；「孟」是孟子的孟。' },
      { id: 'fx-浸', char: '浸', wrong: '侵', sentence: '他把雙腳浸在溫水裡。', options: ['浸', '侵', '寢'], clue: '這裡是說泡在水裡，想一想，哪一個字的左邊是三點水？', explain: '要改成「浸」。泡在水裡是「浸」；「侵」是侵略的侵。' },
      { id: 'fx-稀', char: '稀', wrong: '希', sentence: '這種花很稀有，很難看到。', options: ['稀', '希', '晞'], clue: '這裡是說很少見，想一想，哪一個字的左邊是禾字旁？', explain: '要改成「稀」。很少見是「稀有」；「希」是希望的希。' },
      { id: 'fx-儲', char: '儲', wrong: '諸', sentence: '我把零用錢儲蓄起來。', options: ['儲', '諸', '緒'], clue: '這裡是說把錢存起來，想一想，哪一個字的左邊是人字旁？', explain: '要改成「儲」。把錢存起來是「儲蓄」；「諸」是諸位的諸。' },
      { id: 'fx-寵', char: '寵', wrong: '龍', sentence: '這隻小狗是我們家的寵物。', options: ['寵', '龍', '籠'], clue: '這裡是說被疼愛的動物，想一想，哪一個字的上面是寶蓋頭？', explain: '要改成「寵」。家裡疼愛的動物是「寵物」；「龍」是神獸的龍。' },
      { id: 'fx-寂', char: '寂', wrong: '叔', sentence: '夜深了，街上一片寂靜。', options: ['寂', '叔', '淑'], clue: '這裡是說沒有聲音，想一想，哪一個字的上面是寶蓋頭？', explain: '要改成「寂」。沒有聲音是「寂靜」；「叔」是叔叔的叔。' },
      { id: 'fx-螢', char: '螢', wrong: '營', sentence: '電腦螢幕太亮，眼睛會累。', options: ['螢', '營', '瑩'], clue: '這裡是說顯示畫面的地方，想一想，哪一個字的下面是「虫」？', explain: '要改成「螢」。顯示畫面的地方是「螢幕」；「營」是露營的營。' },
      { id: 'fx-悉', char: '悉', wrong: '息', sentence: '我對這條路很熟悉。', options: ['悉', '息', '番'], clue: '這裡是說知道得很清楚，想一想，哪一個字的上面是「釆」？', explain: '要改成「悉」。知道得很清楚是「熟悉」；「息」是休息的息。' },
      { id: 'fx-賦', char: '賦', wrong: '武', sentence: '她有畫畫的天賦。', options: ['賦', '武', '賊'], clue: '這裡是說天生的才能，想一想，哪一個字的左邊是「貝」？', explain: '要改成「賦」。天生的才能是「天賦」；「武」是武術的武。' },
      { id: 'fx-龍', char: '龍', wrong: '籠', sentence: '端午節，我們去河邊看划龍舟。', options: ['龍', '籠', '寵'], clue: '這裡是說傳說中的神獸，想一想，哪一個字的上面沒有其他部首蓋著？', explain: '要改成「龍」。端午節划的是「龍舟」；「籠」是鳥籠的籠。' },
      { id: 'fx-冠', char: '冠', wrong: '寇', sentence: '他在比賽中得到冠軍。', options: ['冠', '寇', '完'], clue: '這裡是說第一名，想一想，哪一個字的上面是禿寶蓋？', explain: '要改成「冠」。第一名是「冠軍」；「寇」是敵寇的寇。' },
      { id: 'fx-鳳', char: '鳳', wrong: '風', sentence: '傳說中的鳳凰非常美麗。', options: ['鳳', '風', '鳥'], clue: '這裡是說傳說中的神鳥，想一想，哪一個字的裡面是「鳥」？', explain: '要改成「鳳」。神鳥是「鳳凰」；「風」是颳風的風。' },
      { id: 'fx-紋', char: '紋', wrong: '蚊', sentence: '老爺爺的臉上有很多皺紋。', options: ['紋', '蚊', '汶'], clue: '這裡是說皮膚上的線條，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「紋」。皮膚上的線條是「皺紋」；「蚊」是蚊子的蚊。' },
      { id: 'fx-閱', char: '閱', wrong: '悅', sentence: '我每天睡前都會閱讀。', options: ['閱', '悅', '說'], clue: '這裡是說看書，想一想，哪一個字的外面是門？', explain: '要改成「閱」。看書是「閱讀」；「悅」是喜悅的悅。' },
      { id: 'fx-湧', char: '湧', wrong: '勇', sentence: '泉水不停的湧出來。', options: ['湧', '勇', '踊'], clue: '這裡是說水大量的冒出來，想一想，哪一個字的左邊是三點水？', explain: '要改成「湧」。水大量冒出來是「湧」；「勇」是勇敢的勇。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿泡」是把東西放進液體裡泡著。', sentence: '把豆子＿泡一個晚上。', frame: '＿泡', options: ['浸', '侵'], answer: '浸', clue: '提示：這個字的左邊是三點水。', explain: '答案是「浸」；「侵」是侵略的侵，左邊是人字旁。' },
      { id: 's2', meaning: '「＿略」是用武力搶奪別國的土地。', sentence: '敵人＿略了這個國家。', frame: '＿略', options: ['侵', '浸'], answer: '侵', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「侵」；「浸」是浸泡的浸，左邊是三點水。' },
      { id: 's3', meaning: '「＿少」是數量不多。', sentence: '沙漠裡的雨水很＿少。', frame: '＿少', options: ['稀', '希'], answer: '稀', clue: '提示：這個字的左邊是禾字旁。', explain: '答案是「稀」；「希」是希望的希，左邊沒有偏旁。' },
      { id: 's4', meaning: '「＿望」是心裡盼望。', sentence: '我＿望明天是晴天。', frame: '＿望', options: ['希', '稀'], answer: '希', clue: '提示：這個字的左邊沒有偏旁。', explain: '答案是「希」；「稀」是稀少的稀，左邊是禾字旁。' },
      { id: 's5', meaning: '「＿寞」是一個人孤單、冷清。', sentence: '搬到新家，他覺得很＿寞。', frame: '＿寞', options: ['寂', '叔'], answer: '寂', clue: '提示：這個字的上面是寶蓋頭。', explain: '答案是「寂」；「叔」是叔叔的叔，上面沒有寶蓋頭。' },
      { id: 's6', meaning: '「＿父」是爸爸的弟弟。', sentence: '＿父帶我去釣魚。', frame: '＿父', options: ['叔', '寂'], answer: '叔', clue: '提示：這個字的上面沒有寶蓋頭。', explain: '答案是「叔」，是「叔父」；「寂」是寂寞的寂，上面有寶蓋頭。' },
      { id: 's7', meaning: '「花＿」是東西上的線條和圖案。', sentence: '這塊布的花＿好漂亮。', frame: '花＿', options: ['紋', '蚊'], answer: '紋', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「紋」；「蚊」是蚊子的蚊，左邊是虫字旁。' },
      { id: 's8', meaning: '「＿子」是會叮人吸血的小飛蟲。', sentence: '晚上有＿子在耳邊嗡嗡叫。', frame: '＿子', options: ['蚊', '紋'], answer: '蚊', clue: '提示：這個字的左邊是虫字旁。', explain: '答案是「蚊」；「紋」是花紋的紋，左邊是糸字旁。' },
      { id: 's9', meaning: '「＿讀」是看書，了解內容。', sentence: '我喜歡＿讀故事書。', frame: '＿讀', options: ['閱', '悅'], answer: '閱', clue: '提示：這個字的外面是門。', explain: '答案是「閱」；「悅」是喜悅的悅，左邊是豎心旁。' },
      { id: 's10', meaning: '「喜＿」是高興快樂。', sentence: '收到禮物，他的心裡充滿喜＿。', frame: '喜＿', options: ['悅', '閱'], answer: '悅', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「悅」；「閱」是閱讀的閱，外面是門。' },
      { id: 's11', meaning: '「＿出」是水大量的冒出來。', sentence: '泉水從地底＿出。', frame: '＿出', options: ['湧', '勇'], answer: '湧', clue: '提示：這個字的左邊是三點水。', explain: '答案是「湧」；「勇」是勇敢的勇，左邊沒有偏旁。' },
      { id: 's12', meaning: '「＿敢」是不害怕。', sentence: '消防員救火很＿敢。', frame: '＿敢', options: ['勇', '湧'], answer: '勇', clue: '提示：這個字的左邊沒有偏旁。', explain: '答案是「勇」；「湧」是湧出的湧，左邊是三點水。' }
    ],
    listen: [
      { id: 'l1', text: '身體沒什麼重量，動作靈巧。', answer: 0, options: [{ text: '輕盈', img: 'light-float.png' }, { text: '寂靜', img: 'silent-night.png' }, { text: '熟悉', img: 'familiar.png' }, { text: '湧現', img: 'surge.png' }] },
      { id: 'l2', text: '很少見、和平常很不一樣。', answer: 0, options: [{ text: '稀奇古怪', img: 'strange.png' }, { text: '再三回味', img: 'savor.png' }, { text: '法力無窮', img: 'magic-power.png' }, { text: '靈光一閃', img: 'lightbulb.png' }] },
      { id: 'l3', text: '一點聲音也沒有。', answer: 0, options: [{ text: '寂靜', img: 'silent-night.png' }, { text: '輕盈', img: 'light-float.png' }, { text: '鮮少', img: 'rare.png' }, { text: '沉浸', img: 'immerse.png' }] },
      { id: 'l4', text: '突然想到的好點子。', answer: 0, options: [{ text: '靈感', img: 'inspiration.png' }, { text: '素材', img: 'materials.png' }, { text: '螢幕', img: 'screen.png' }, { text: '寵物', img: 'pet.png' }] },
      { id: 'l5', text: '賣得很好、很多人買的讀物。', answer: 0, options: [{ text: '暢銷書', img: 'bestseller.png' }, { text: '儲藏室', img: 'storeroom.png' }, { text: '龍冠鳳紋玉飾', img: 'jade-ornament.png' }, { text: '閱讀', img: 'reading.png' }] },
      { id: 'l6', text: '按照順序，每個都不漏掉。', answer: 0, options: [{ text: '逐一', img: 'one-by-one.png' }, { text: '賦予', img: 'give-life.png' }, { text: '鮮少', img: 'rare.png' }, { text: '熟悉', img: 'familiar.png' }] },
      { id: 'l7', text: '突然想到好主意。', answer: 0, options: [{ text: '靈光一閃', img: 'lightbulb.png' }, { text: '稀奇古怪', img: 'strange.png' }, { text: '再三回味', img: 'savor.png' }, { text: '沉浸', img: 'immerse.png' }] },
      { id: 'l8', text: '大量的冒出來。', answer: 0, options: [{ text: '湧現', img: 'surge.png' }, { text: '寂靜', img: 'silent-night.png' }, { text: '逐一', img: 'one-by-one.png' }, { text: '素材', img: 'materials.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '無什麼', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出「無」開頭的詞，說說看。',
      /* 短語一：無＿的＿（課文的「無邊的時空」、「無數寂靜的夜」） */
      intro: { example: '無邊的時空', img: 'ph-endless-space.png',
        parts: [{ text: '無邊', role: '無＋一個字' }, { text: '的', role: '的' }, { text: '時空', role: '什麼' }],
        explain: '「無」是沒有的意思。「無邊」就是沒有邊際，用來形容後面的東西有多大、多多。' },
      pick: [
        { id: 'ph1', img: 'ph-many-stars.png', before: '', join: '的', noun: '星星', ask: '無什麼的星星', look: '再看看圖片，夜空裡的星星多得數不清。', options: ['無數', '無聲', '無力', '無名'], clue: '提示：多得數不完。', explain: '答案是「無數」，是「無數的星星」。' },
        { id: 'ph2', img: 'ph-wide-sea.png', before: '', join: '的', noun: '大海', ask: '無什麼的大海', look: '再看看圖片，大海寬得看不到盡頭。', options: ['無邊', '無數', '無聲', '無力'], clue: '提示：寬得看不到邊。', explain: '答案是「無邊」，是「無邊的大海」。' },
        { id: 'ph3', img: 'ph-nameless-hill.png', before: '', join: '的', noun: '小山', ask: '無什麼的小山', look: '再看看圖片，這座小山沒有人替它取名字。', options: ['無名', '無邊', '無數', '無比'], clue: '提示：沒有名字。', explain: '答案是「無名」，是「無名的小山」。' },
        { id: 'ph4', img: 'ph-silent-film.png', before: '', join: '的', noun: '電影', ask: '無什麼的電影', look: '再看看圖片，這部老電影只有畫面，沒有聲音。', options: ['無聲', '無名', '無數', '無邊'], clue: '提示：沒有聲音。', explain: '答案是「無聲」，是「無聲的電影」。' },
        { id: 'ph5', img: 'ph-brave-kid.png', before: '', join: '的', noun: '勇氣', ask: '無什麼的勇氣', look: '再看看圖片，小女孩勇敢的跳進水裡救小狗，勇氣大得沒得比。', options: ['無比', '無名', '無聲', '無力'], clue: '提示：大得沒有東西可以比。', explain: '答案是「無比」，是「無比的勇氣」。' },
        { id: 'ph6', img: 'ph-tired-legs.png', before: '', join: '的', noun: '雙腳', ask: '無什麼的雙腳', look: '再看看圖片，他跑完馬拉松，腳軟得沒有一點力氣。', options: ['無力', '無比', '無邊', '無數'], clue: '提示：沒有力氣。', explain: '答案是「無力」，是「無力的雙腳」。' }
      ],
      say: [],
      /* 第二個短語：動作＋對象（課文的「敲打著鍵盤」、「觀察萬物」） */
      phrase2: {
        intro: { example: '敲打鍵盤', img: 'pq-keyboard.png',
          parts: [{ text: '敲打', role: '動作' }, { text: '鍵盤', role: '對象' }],
          explain: '先說做什麼動作，再說動作的對象，讓人知道在做什麼。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-keyboard.png', before: '', join: '', noun: '鍵盤', ask: '什麼鍵盤', look: '再看看圖片，手指在電腦的按鍵上打字。', options: ['敲打', '喝下', '種植', '唱出'], clue: '提示：手指對鍵盤做什麼動作？', explain: '答案是「敲打」，完整的短語是「敲打鍵盤」。' },
          { id: 'p2-pq2', img: 'pq-stargaze.png', before: '', join: '', noun: '星空', ask: '什麼星空', look: '再看看圖片，小孩用望遠鏡仔細看著夜空。', options: ['觀察', '敲打', '吃掉', '穿上'], clue: '提示：仔細的看是什麼動作？', explain: '答案是「觀察」，完整的短語是「觀察星空」。' },
          { id: 'p2-pq3', img: 'pq-read-books.png', before: '', join: '', noun: '書籍', ask: '什麼書籍', look: '再看看圖片，她坐在書架前專心看書。', options: ['閱讀', '觀察', '喝掉', '種下'], clue: '提示：看書是什麼動作？', explain: '答案是「閱讀」，完整的短語是「閱讀書籍」。' },
          { id: 'p2-pq4', img: 'pq-treasure.png', before: '', join: '', noun: '寶藏', ask: '什麼寶藏', look: '再看看圖片，探險家拿著地圖到處找寶箱。', options: ['找尋', '閱讀', '煮熟', '唱出'], clue: '提示：到處找是什麼動作？', explain: '答案是「找尋」，完整的短語是「找尋寶藏」。' },
          { id: 'p2-pq5', img: 'pq-creativity.png', before: '', join: '', noun: '創意', ask: '什麼創意', look: '再看看圖片，小孩頭上冒出很多閃亮的點子。', options: ['激發', '敲打', '洗淨', '吃掉'], clue: '提示：讓點子冒出來是什麼動作？', explain: '答案是「激發」，完整的短語是「激發創意」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-keyboard.png', parts: ['敲打', '鍵盤'] },
          { id: 'pq2', img: 'pq-stargaze.png', parts: ['觀察', '星空'] },
          { id: 'pq3', img: 'pq-read-books.png', parts: ['閱讀', '書籍'] },
          { id: 'pq4', img: 'pq-treasure.png', parts: ['找尋', '寶藏'] },
          { id: 'pq5', img: 'pq-creativity.png', parts: ['激發', '創意'] }
        ]
      },
      words: [
        { word: '作家', meaning: '寫文章、寫書的人。', img: 'writer.png' },
        { word: '創意', meaning: '新奇、別人沒想過的點子。', img: 'creative-idea.png' }
      ],
      choose: [
        { id: 'pw1', word: '作家', options: ['這位作家寫了很多童話故事。', '我把作家種在花盆裡。'], clue: '提示：想一想，「作家」是不是寫書的人？', explain: '第一句用得對：作家寫故事。作家不能種在花盆裡。' },
        { id: 'pw2', word: '創意', options: ['她用回收紙做出很有創意的燈籠。', '我的創意掉進湯裡了。'], clue: '提示：想一想，「創意」是不是新奇的點子？', explain: '第一句用得對：用回收紙做燈籠很新奇。創意不會掉進湯裡。' }
      ],
      make: [
        { id: 'pm1', word: '作家', clue: '提示：想想看，你喜歡哪一位作家？為什麼？', model: '我喜歡的作家很會寫冒險故事，每本我都看好幾次。' },
        { id: 'pm2', word: '創意', clue: '提示：想想看，你做過什麼有創意的事？', model: '我用紙箱做了一臺有創意的機器人。' }
      ]
    },
    pattern: [
      { key: 'bujinye', id: 'bj', title: '不僅……，也……', img: 'bujinye.png',
        meaning: '「不僅」先說一件事，「也」再說另一件事，表示兩件事都有。',
        examples: ['她不僅會彈琴，也會唱歌。'],
        match: [
          { id: 'pt-bj-m1', img: 'pt-healthy-fruit.png', front: '多吃水果不僅對身體好，', options: ['也能讓皮膚變漂亮。', '也會讓鞋子變大。', '也會讓天空下雨。'], clue: '提示：多吃水果還有什麼好處？', explain: '答案是「也能讓皮膚變漂亮」：再說一個好處。' },
          { id: 'pt-bj-m2', img: 'pt-kind-sister.png', front: '姐姐不僅功課好，', options: ['也很會照顧弟弟。', '也是一隻小花貓。', '也住在大海底下。'], clue: '提示：姐姐還有什麼優點？', explain: '答案是「也很會照顧弟弟」：再說一個優點。' },
          { id: 'pt-bj-m3', img: 'pt-dog-friend.png', front: '小狗不僅會看家，', options: ['也會陪我散步。', '也會開飛機。', '也會寫作業。'], clue: '提示：小狗還會做什麼？', explain: '答案是「也會陪我散步」：再說一件小狗會做的事。' }
        ],
        conj: [
          { id: 'pt-bj-c1', full: '爸爸不僅會煮飯，也會洗衣服。', img: 'pt-dad-chores.png', sentence: '爸爸＿＿會煮飯，＿會洗衣服。', options: ['不僅……也……', '為了……', '只要……就……'], clue: '提示：說出兩件都會做的事。數數看有幾個空格。', explain: '答案是「不僅……也……」：煮飯、洗衣服兩件事都會。' },
          { id: 'pt-bj-c2', full: '這座公園不僅很大，也很乾淨。', img: 'pt-big-park.png', sentence: '這座公園＿＿很大，＿很乾淨。', options: ['不僅……也……', '為了……', '只要……就……'], clue: '提示：說出公園兩個好的地方。數數看有幾個空格。', explain: '答案是「不僅……也……」：公園又大又乾淨。' },
          { id: 'pt-bj-c3', full: '運動不僅讓人健康，也讓人心情好。', img: 'pt-happy-jog.png', sentence: '運動＿＿讓人健康，＿讓人心情好。', options: ['不僅……也……', '為了……', '只要……就……'], clue: '提示：說出運動的兩個好處。數數看有幾個空格。', explain: '答案是「不僅……也……」：運動有兩個好處。' }
        ],
        half: [
          { id: 'pt-bj-h1', front: '閱讀不僅能學到知識，', clue: '提示：閱讀還有什麼好處？記得要說「也」。', model: '也能讓我們更會寫作文。' },
          { id: 'pt-bj-h2', front: '我的好朋友不僅很幽默，', clue: '提示：好朋友還有什麼優點？記得要說「也」。', model: '也很願意幫助別人。' }
        ],
        whole: [
          { id: 'pt-bj-w1', clue: '提示：用「不僅」說一件事，再用「也」說另一件事。', model: '奶奶不僅會做麵包，也會做蛋糕。' }
        ] },
      { key: 'weile', id: 'wl', title: '為了……，……', img: 'weile.png',
        meaning: '「為了」說出想做到的事，後面說為了這件事做了什麼。',
        examples: ['為了參加比賽，他每天練習跑步。'],
        match: [
          { id: 'pt-wl-m1', img: 'pt-save-money.png', front: '為了買生日禮物給媽媽，', options: ['我把零用錢存起來。', '我把禮物隨便丟掉。', '我整天躺著睡覺。'], clue: '提示：想買禮物，要先做什麼？', explain: '答案是「我把零用錢存起來」：說出為了這件事做了什麼。' },
          { id: 'pt-wl-m2', img: 'pt-early-bird.png', front: '為了看日出，', options: ['我們一大早就起床。', '我們晚上去游泳。', '我們把窗簾拉上。'], clue: '提示：想看日出，要怎麼做？', explain: '答案是「我們一大早就起床」：說出為了這件事做了什麼。' },
          { id: 'pt-wl-m3', img: 'pt-practice-piano.png', front: '為了在音樂會上表演，', options: ['她每天練琴一小時。', '她把鋼琴賣掉了。', '她去買冰淇淋。'], clue: '提示：想上臺表演，要怎麼準備？', explain: '答案是「她每天練琴一小時」：說出為了這件事做了什麼。' }
        ],
        conj: [
          { id: 'pt-wl-c1', full: '為了保護眼睛，我看書時會開燈。', img: 'pt-desk-lamp.png', sentence: '＿＿保護眼睛，我看書時會開燈。', options: ['為了……', '不僅……也……', '只要……就……'], clue: '提示：前面說想做到的事。數數看有幾個空格。', explain: '答案是「為了……」：想保護眼睛，所以開燈。' },
          { id: 'pt-wl-c2', full: '為了不讓小狗淋雨，哥哥替牠蓋了一間小屋。', img: 'pt-dog-house.png', sentence: '＿＿不讓小狗淋雨，哥哥替牠蓋了一間小屋。', options: ['為了……', '不僅……也……', '只要……就……'], clue: '提示：前面說想做到的事。數數看有幾個空格。', explain: '答案是「為了……」：想讓小狗不淋雨，所以蓋小屋。' },
          { id: 'pt-wl-c3', full: '為了趕上火車，我們跑得很快。', img: 'pt-catch-train.png', sentence: '＿＿趕上火車，我們跑得很快。', options: ['為了……', '不僅……也……', '只要……就……'], clue: '提示：前面說想做到的事。數數看有幾個空格。', explain: '答案是「為了……」：想趕上火車，所以跑得很快。' }
        ],
        half: [
          { id: 'pt-wl-h1', front: '為了考出好成績，', clue: '提示：想考好，要做什麼？', model: '我每天都認真複習。' },
          { id: 'pt-wl-h2', front: '為了讓地球更乾淨，', clue: '提示：想讓地球乾淨，可以做什麼？', model: '我們要做好垃圾分類。' }
        ],
        whole: [
          { id: 'pt-wl-w1', clue: '提示：先用「為了」說想做到的事，再說你做了什麼。', model: '為了寫出好故事，我每天都讀一本書。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'parallel', name: '排比', meaning: '用三個以上樣子很像的句子連著說，讀起來很有力量。', example: '作者連著用了三個「用……」，說出自己想怎麼寫東方的奇幻故事。',
          show: { sentence: '用眼睛看世界，用耳朵聽聲音，用雙手做東西。', mark: ['用眼睛看世界', '用耳朵聽聲音', '用雙手做東西'] },
          yesno: [
            { id: 'rh-pa-y1', sentence: '我愛讀童話，我愛讀詩，我愛讀小說。', answer: true, mark: ['我愛讀童話', '我愛讀詩', '我愛讀小說'], clue: '提示：這句話有沒有三個樣子很像的句子連在一起？', explain: '是排比：三個「我愛讀……」連著說。' },
            { id: 'rh-pa-y2', sentence: '我愛讀小說。', answer: false, clue: '提示：這句話有幾個樣子很像的句子？', explain: '不是排比：只有一句話。' }
          ],
          pick: [
            { id: 'rh-pa-p1', options: ['山是青的，水是綠的，天是藍的。', '山上很漂亮。'], mark: ['山是青的', '水是綠的', '天是藍的'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「山是青的，水是綠的，天是藍的」是排比。' },
            { id: 'rh-pa-p2', options: ['他寫故事，他寫童詩，他寫日記。', '他很會寫字。'], mark: ['他寫故事', '他寫童詩', '他寫日記'], clue: '提示：哪一句有三個「他寫……」？', explain: '「他寫故事，他寫童詩，他寫日記」是排比。' },
            { id: 'rh-pa-p3', options: ['書是老師，書是朋友，書是寶藏。', '我有很多書。', '書放在桌上。'], mark: ['書是老師', '書是朋友', '書是寶藏'], clue: '提示：哪一句有三個「書是……」？', explain: '「書是老師，書是朋友，書是寶藏」是排比。' },
            { id: 'rh-pa-p4', options: ['想得遠，看得廣，做得好。', '他很努力。', '他想了很久。'], mark: ['想得遠', '看得廣', '做得好'], clue: '提示：哪一句有三個「……得……」？', explain: '「想得遠，看得廣，做得好」是排比。' },
            { id: 'rh-pa-p5', options: ['春天去賞花，夏天去玩水，秋天去爬山。', '我喜歡出去玩。', '春天花開了。', '夏天很熱。'], mark: ['春天去賞花', '夏天去玩水', '秋天去爬山'], clue: '提示：哪一句有三個「季節＋去做什麼」？', explain: '「春天去賞花，夏天去玩水，秋天去爬山」是排比。' },
            { id: 'rh-pa-p6', options: ['不怕難，不怕累，不怕失敗。', '他很勇敢。', '這件事很難。', '我好累。'], mark: ['不怕難', '不怕累', '不怕失敗'], clue: '提示：哪一句有三個「不怕……」？', explain: '「不怕難，不怕累，不怕失敗」是排比。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇或思考，有時候自己再說出答案。', example: '作者先問自己遇到困境要怎麼辦，再一一說出自己的方法。',
          show: { sentence: '夢想要怎麼實現呢？就是一步一步去做。' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '寫作難不難呢？只要多練習就不難。', answer: true, clue: '提示：這句話有沒有先問問題，再說出答案？', explain: '是設問：先問再自己回答。' },
            { id: 'rh-qu-y2', sentence: '寫作需要多練習。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['靈感從哪裡來？從生活中來。', '我有一個靈感。'], clue: '提示：哪一句先問問題，再回答？', explain: '「靈感從哪裡來？從生活中來。」是設問。' },
            { id: 'rh-qu-p2', options: ['你知道龍長什麼樣子嗎？', '龍是神獸。'], clue: '提示：哪一句有問號，讓人好奇？', explain: '「你知道龍長什麼樣子嗎？」是設問。' },
            { id: 'rh-qu-p3', options: ['失敗了怎麼辦？再試一次就好。', '他失敗了。', '比賽結束了。'], clue: '提示：哪一句先問問題，再回答？', explain: '「失敗了怎麼辦？再試一次就好。」是設問。' },
            { id: 'rh-qu-p4', options: ['為什麼要多讀書呢？', '我在讀書。', '書很好看。'], clue: '提示：哪一句是在問問題，讓人思考？', explain: '「為什麼要多讀書呢？」是設問。' },
            { id: 'rh-qu-p5', options: ['什麼是真正的勇敢？就是害怕也不逃走。', '他很勇敢。', '我不害怕。', '小狗跑走了。'], clue: '提示：哪一句先問問題，再回答？', explain: '「什麼是真正的勇敢？就是害怕也不逃走。」是設問。' },
            { id: 'rh-qu-p6', options: ['你有沒有想過，星星為什麼會發光？', '星星會發光。', '天黑了。', '我在看星星。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「你有沒有想過，星星為什麼會發光？」是設問。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '我喜歡唱歌，我喜歡跳舞，我喜歡畫畫。', answer: '排比', mark: ['我喜歡唱歌', '我喜歡跳舞', '我喜歡畫畫'], clue: '提示：這句話有沒有三個樣子很像的句子？', explain: '答案是「排比」：三個「我喜歡……」連著說。' },
        { id: 'rh2', sentence: '風在唱，鳥在叫，花在笑。', answer: '排比', mark: ['風在唱', '鳥在叫', '花在笑'], clue: '提示：這句話有沒有三個「……在……」？', explain: '答案是「排比」：三個樣子很像的句子連著說。' },
        { id: 'rh3', sentence: '人為什麼要睡覺呢？因為身體需要休息。', answer: '設問', clue: '提示：這句話是不是先問問題，再說答案？', explain: '答案是「設問」：先問再自己回答。' },
        { id: 'rh4', sentence: '你猜，盒子裡裝的是什麼？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人好奇？', explain: '答案是「設問」：用問句引起好奇。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W05 = d; }
})(this);

/* 四下（康軒）第 6 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者和爸爸、媽媽、奶奶', '一位導遊', '一群海盜', '一位老師'], paras: [1, 5], why: '作者和家人回到鹿港，爸爸、媽媽和奶奶都說了鹿港的事。' },
      { id: 'wh-shi', key: '事', options: ['介紹鹿港的老街、意樓、九曲巷和半邊井', '比賽誰跑得快', '學怎麼蓋房子', '去海邊抓魚'], paras: [2, 5], why: '課文一段一段介紹鹿港有名的地方。' },
      { id: 'wh-time', key: '時', options: ['每次回到鹿港的時候', '過年的晚上', '下雪的冬天', '考試那天'], paras: [1, 1], why: '作者每次回到鹿港，都像穿越時空一樣。' },
      { id: 'wh-di', key: '地', options: ['臺灣中部的鹿港', '臺北車站', '外國的城堡', '月球'], paras: [1, 1], why: '第一段就說，鹿港在臺灣中部，是古老的商港。' },
      { id: 'wh-wu', key: '物', options: ['紅磚屋、花窗、九曲巷、半邊井', '電腦和手機', '飛機和火車', '玩具和零食'], paras: [2, 5], why: '這些都是鹿港有特色的古老建築。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['以前的紅磚便宜還是貴？', '能用很多貴的東西蓋房子，表示那裡的人怎麼樣？'], why: '紅磚以前很貴，能用紅磚蓋這麼多房子和地板，代表這裡的人很有錢、生意很好。' },
      qj: { think: ['好心人家為什麼把井口露在牆外？', '這樣做，讓沒錢的人得到什麼？'], why: '有錢人家願意和別人分享井水，讓作者感受到鹿港人互相幫忙、溫暖的人情。' }
    },
    talkChoices: {
      k1: { good: ['我去過淡水，那裡有老街和美麗的夕陽。', '我的家鄉在花蓮，那裡有很藍的海和高高的山。'], bad: ['我去過淡水，是坐捷運去的，坐了很久。', '我想去日本玩，因為還沒有坐過很大的飛機。'], why: '題目要說地方特別在哪裡。「坐捷運去」沒有說景點；「想去日本」不是家鄉，也不是去過的地方。' },
      k2: { good: ['我覺得他們很善良，因為願意和別人分享。', '我覺得他們很體貼，因為替沒錢的人著想。'], bad: ['他們家的井很特別，井口有一半露在牆的外面。', '我覺得井水很清涼，因為它是從地底下來的。'], why: '題目問他們是怎樣的人、為什麼。「露在牆的外面」只說井的樣子；「井水很清涼」說的是水，不是人。' }
    },
    hanzi: [
      { id: 'h-插', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['臿', 's', '']] }, char: '插', zhuyin: 'ㄔㄚ', radical: '手', strokes: 12, words: ['穿插', '插花'], say: '插，插花的插', cloze: '＿花', img: 'interspersed.png', options: ['插', '播', '捕', '描'], clue: '這個字的左邊是提手旁，右邊是「臿」。', explain: '答案是「插」；「播」的右邊是「番」，「捕」的右邊是「甫」，「描」的右邊是「苗」。', parts: ['扌', '臿'], story: '左邊是提手旁，和手的動作有關，右邊的「臿」像一根尖尖的東西往下放。用手把東西放進去，就是「插」。', sentence: '媽媽在花瓶裡插花。', build: { layout: 'lr', show: ['？', '臿'], answer: '扌', options: ['扌', '木', '氵', '口'], clue: '想一想：把花放進花瓶要用手，左邊放什麼部首？' } },
      { id: 'h-拌', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['半', 's', '']] }, char: '拌', zhuyin: 'ㄅㄢˋ', radical: '手', strokes: 8, words: ['拌', '攪拌'], say: '拌，攪拌的拌', cloze: '攪＿', img: 'mix-mud.png', options: ['拌', '伴', '絆', '胖'], clue: '這個字的左邊是提手旁，右邊是「半」。', explain: '答案是「拌」；「伴」的左邊是人字旁，「絆」的左邊是糸字旁，「胖」的左邊是肉字旁。', parts: ['扌', '半'], story: '左邊是提手旁，右邊的「半」念起來像這個字。用手把兩種東西攪在一起，就是「拌」。', sentence: '媽媽用湯匙攪拌麵糊。', build: { layout: 'lr', show: ['？', '半'], answer: '扌', options: ['扌', '亻', '糸', '月'], clue: '想一想：攪一攪要用手，左邊放什麼部首？' } },
      { id: 'h-磚', combo: { layout: 'lr', parts: [['石', 'm', '石頭'], ['專', 's', '']] }, char: '磚', zhuyin: 'ㄓㄨㄢ', radical: '石', strokes: 16, words: ['紅磚', '磚塊'], say: '磚，磚塊的磚', cloze: '＿塊', img: 'red-brick.png', options: ['磚', '傳', '轉', '專'], clue: '這個字的左邊是石字旁，右邊是「專」。', explain: '答案是「磚」；「傳」的左邊是人字旁，「轉」的左邊是車字旁，「專」的左邊沒有東西。', parts: ['石', '專'], story: '左邊是石字旁，和石頭有關，右邊的「專」念起來像這個字。用泥土燒得像石頭一樣硬、可以蓋房子的方塊，就是「磚」。', sentence: '工人一塊一塊的疊磚塊。', build: { layout: 'lr', show: ['？', '專'], answer: '石', options: ['石', '亻', '車', '木'], clue: '想一想：燒得硬梆梆、可以蓋房子，左邊放什麼部首？' } },
      { id: 'h-昂', combo: { layout: 'tb', parts: [['日', 'm', '太陽'], ['卬', 's', '']] }, char: '昂', zhuyin: 'ㄤˊ', radical: '日', strokes: 8, words: ['昂貴', '高昂'], say: '昂，高昂的昂', cloze: '高＿', img: 'expensive.png', options: ['昂', '仰', '迎', '抑'], clue: '這個字的上面是「日」，下面是「卬」。', explain: '答案是「昂」；「仰」的左邊是人字旁，「迎」的外面是「辶」，「抑」的左邊是提手旁。', parts: ['日', '卬'], story: '上面是太陽，下面像一個人抬頭往上看。抬起頭、往高處，就是「昂」；價錢很高，叫「昂貴」。', sentence: '這雙球鞋的價錢很昂貴。', build: { layout: 'tb', show: ['？', '卬'], answer: '日', options: ['日', '亻', '辶', '扌'], clue: '想一想：抬頭往上看到天上的太陽，上面放什麼？' } },
      { id: 'h-繁', combo: { layout: 'tb', parts: [['敏', 's', ''], ['糸', 'm', '絲線']] }, char: '繁', zhuyin: 'ㄈㄢˊ', radical: '糸', strokes: 17, words: ['繁榮', '繁華'], say: '繁，繁華的繁', cloze: '＿華', img: 'prosperous.png', options: ['繁', '敏', '緊', '繫'], clue: '這個字的上面是「敏」，下面是糸字底。', explain: '答案是「繁」；「敏」的下面沒有糸，「緊」的上面是「臤」，「繫」的上面是「毄」。', parts: ['敏', '糸'], story: '下面是糸，像很多很多絲線，上面的部分念起來像這個字。東西又多又雜、很熱鬧，就是「繁」。', sentence: '夜晚的城市燈火繁華。', build: { layout: 'tb', show: ['敏', '？'], answer: '糸', options: ['糸', '心', '木', '貝'], clue: '想一想：像很多絲線一樣多，下面放什麼部首？' } },
      { id: 'h-葫', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['胡', 's', '']] }, char: '葫', zhuyin: 'ㄏㄨˊ', radical: '艸', strokes: 13, words: ['葫蘆', '糖葫蘆'], say: '葫，糖葫蘆的葫', cloze: '糖＿蘆', img: 'gourd.png', options: ['葫', '湖', '糊', '蝴'], clue: '這個字的上面是草字頭，下面是「胡」。', explain: '答案是「葫」；「湖」的左邊是三點水，「糊」的左邊是米字旁，「蝴」的左邊是虫字旁。', parts: ['艹', '胡'], story: '上面是草字頭，和植物有關，下面的「胡」念起來像這個字。長在藤上、中間細兩頭圓的果實，叫「葫蘆」。', sentence: '我在夜市買了一串糖葫蘆。', build: { layout: 'tb', show: ['？', '胡'], answer: '艹', options: ['艹', '氵', '米', '虫'], clue: '想一想：葫蘆是一種植物，上面放什麼部首？' } },
      { id: 'h-蘆', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['盧', 's', '']] }, char: '蘆', zhuyin: 'ㄌㄨˊ', radical: '艸', strokes: 20, words: ['葫蘆', '蘆葦'], say: '蘆，蘆葦的蘆', cloze: '＿葦', img: 'cw-reeds.png', options: ['蘆', '爐', '廬', '驢'], clue: '這個字的上面是草字頭，下面是「盧」。', explain: '答案是「蘆」；「爐」的左邊是火字旁，「廬」的外面是「广」，「驢」的左邊是馬字旁。', parts: ['艹', '盧'], story: '上面是草字頭，和植物有關，下面的「盧」念起來像這個字。長在水邊、高高的草叫「蘆葦」。', sentence: '河邊長滿了蘆葦。', build: { layout: 'tb', show: ['？', '盧'], answer: '艹', options: ['艹', '火', '广', '馬'], clue: '想一想：水邊高高的草，上面放什麼部首？' } },
      { id: 'h-彎', combo: { layout: 'tb', parts: [['䜌', 's', ''], ['弓', 'm', '弓']] }, char: '彎', zhuyin: 'ㄨㄢ', radical: '弓', strokes: 22, words: ['彎曲', '轉彎'], say: '彎，轉彎的彎', cloze: '轉＿', img: 'winding.png', options: ['彎', '灣', '變', '戀'], clue: '這個字的上面是「䜌」，下面是「弓」。', explain: '答案是「彎」；「灣」的左邊是三點水，「變」的下面是「夂」，「戀」的下面是「心」。', parts: ['言', '糸', '糸', '弓'], story: '下面是「弓」，拉弓的時候弓會變得不直。不直、轉來轉去，就是「彎」。', sentence: '前面路口要轉彎。', build: { layout: 'tb', show: ['䜌', '？'], answer: '弓', options: ['弓', '夂', '心', '女'], clue: '想一想：射箭用、拉開會不直的東西，下面放什麼？' } },
      { id: 'h-狹', combo: { layout: 'lr', parts: [['犭', 'm', '狗'], ['夾', 's', '']] }, char: '狹', zhuyin: 'ㄒㄧㄚˊ', radical: '犬', strokes: 10, words: ['狹窄', '狹小'], say: '狹，狹小的狹', cloze: '＿小', img: 'narrow.png', options: ['狹', '峽', '俠', '挾'], clue: '這個字的左邊是犬字旁，右邊是「夾」。', explain: '答案是「狹」；「峽」的左邊是山字旁，「俠」的左邊是人字旁，「挾」的左邊是提手旁。', parts: ['犭', '夾'], story: '左邊是犬字旁，右邊的「夾」是兩邊夾住。被兩邊夾得緊緊的，空間很小，就是「狹」。', sentence: '這個房間很狹小。', build: { layout: 'lr', show: ['？', '夾'], answer: '犭', options: ['犭', '山', '亻', '扌'], clue: '想一想：這個字的左邊是和狗有關的部首，是哪一個？' } },
      { id: 'h-窄', combo: { layout: 'tb', parts: [['穴', 'm', '洞'], ['乍', 's', '']] }, char: '窄', zhuyin: 'ㄓㄞˇ', radical: '穴', strokes: 10, words: ['狹窄', '寬窄'], say: '窄，寬窄的窄', cloze: '寬＿', img: 'cw-narrow-door.png', options: ['窄', '乍', '炸', '詐'], clue: '這個字的上面是穴字頭，下面是「乍」。', explain: '答案是「窄」；「乍」的上面沒有穴字頭，「炸」的左邊是火字旁，「詐」的左邊是言字旁。', parts: ['穴', '乍'], story: '上面是穴字頭，像一個洞，下面是「乍」。洞口小小的、不寬，就是「窄」。', sentence: '這條小路好窄。', build: { layout: 'tb', show: ['？', '乍'], answer: '穴', options: ['穴', '宀', '火', '言'], clue: '想一想：像一個小洞口的部首，上面放哪一個？' } },
      { id: 'h-喻', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['俞', 's', '']] }, char: '喻', zhuyin: 'ㄩˋ', radical: '口', strokes: 12, words: ['家喻戶曉', '比喻'], say: '喻，比喻的喻', cloze: '比＿', img: 'well-known.png', options: ['喻', '愉', '偷', '輸'], clue: '這個字的左邊是口字旁，右邊是「俞」。', explain: '答案是「喻」；「愉」的左邊是豎心旁，「偷」的左邊是人字旁，「輸」的左邊是車字旁。', parts: ['口', '俞'], story: '左邊是口字旁，和說話有關，右邊的「俞」念起來像這個字。用嘴巴說明、讓人明白，就是「喻」。', sentence: '老師用比喻說明這個道理。', build: { layout: 'lr', show: ['？', '俞'], answer: '口', options: ['口', '忄', '亻', '車'], clue: '想一想：說明道理要用嘴巴，左邊放什麼部首？' } },
      { id: 'h-曉', combo: { layout: 'lr', parts: [['日', 'm', '太陽'], ['堯', 's', '']] }, char: '曉', zhuyin: 'ㄒㄧㄠˇ', radical: '日', strokes: 16, words: ['家喻戶曉', '曉得'], say: '曉，曉得的曉', cloze: '＿得', img: 'cw-know.png', options: ['曉', '燒', '繞', '澆'], clue: '這個字的左邊是日字旁，右邊是「堯」。', explain: '答案是「曉」；「燒」的左邊是火字旁，「繞」的左邊是糸字旁，「澆」的左邊是三點水。', parts: ['日', '堯'], story: '左邊是太陽，右邊的「堯」念起來像這個字。太陽出來，天亮了，什麼都看得清楚，所以有「知道」的意思。', sentence: '你曉得明天要考試嗎？', build: { layout: 'lr', show: ['？', '堯'], answer: '日', options: ['日', '火', '糸', '氵'], clue: '想一想：天亮時天上出來的是什麼？左邊放這個部首。' } },
      { id: 'h-井', combo: { type: '象形字', pict: '很久以前，這個字畫的是水源四周用木頭圍起來的框框，從上面看像一個「#」。' }, char: '井', zhuyin: 'ㄐㄧㄥˇ', radical: '二', strokes: 4, words: ['半邊井', '水井'], say: '井，水井的井', cloze: '水＿', img: 'half-well.png', options: ['井', '并', '用', '升'], clue: '這個字是兩橫兩豎交叉，像一個「#」。', explain: '答案是「井」；「并」的上面有兩點，「用」的外面像一個框，「升」的上面是一撇。', parts: ['二', '丿', '丨'], story: '這個字像從上面看下去，水源四周圍著的木框。挖到地下、可以打水的深洞，就是「井」。', sentence: '以前的人從水井打水。' },
      { id: 'h-芬', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['分', 's', '']] }, char: '芬', zhuyin: 'ㄈㄣ', radical: '艸', strokes: 8, words: ['芬芳', '芬多精'], say: '芬，芬多精的芬', cloze: '＿多精', img: 'fragrance.png', options: ['芬', '紛', '粉', '份'], clue: '這個字的上面是草字頭，下面是「分」。', explain: '答案是「芬」；「紛」的左邊是糸字旁，「粉」的左邊是米字旁，「份」的左邊是人字旁。', parts: ['艹', '分'], story: '上面是草字頭，和花草有關，下面的「分」念起來像這個字。花草散發出來的香味，就是「芬」。', sentence: '森林裡有很多芬多精。', build: { layout: 'tb', show: ['？', '分'], answer: '艹', options: ['艹', '糸', '米', '亻'], clue: '想一想：香味從花草來，上面放什麼部首？' } },
      { id: 'h-芳', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['方', 's', '']] }, char: '芳', zhuyin: 'ㄈㄤ', radical: '艸', strokes: 8, words: ['芬芳', '芳香'], say: '芳，芳香的芳', cloze: '＿香', img: 'cw-flower-scent.png', options: ['芳', '房', '放', '訪'], clue: '這個字的上面是草字頭，下面是「方」。', explain: '答案是「芳」；「房」的外面是「戶」，「放」的右邊是反文旁，「訪」的左邊是言字旁。', parts: ['艹', '方'], story: '上面是草字頭，和花草有關，下面的「方」念起來像這個字。花草香香的味道，就是「芳」。', sentence: '花園裡飄著淡淡的芳香。', build: { layout: 'tb', show: ['？', '方'], answer: '艹', options: ['艹', '戶', '攵', '言'], clue: '想一想：香味從花草來，上面放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-古老', cloze: true, clozeOptions: ['古老', '嶄新', '現代', '年輕'], word: '古老', meaning: '經過很長很長的年代，從很早以前就有了。', example: '這座＿＿的廟已經有三百年了。', img: 'ancient.png', options: ['古老', '狹窄', '芬芳', '建材'] },
      { id: 'v-商港', cloze: true, clozeOptions: ['商港', '沙漠', '森林', '山頂'], word: '商港', meaning: '很多船停靠、做買賣的碼頭城市。', example: '以前的＿＿，每天都有好多船來來去去。', img: 'trade-port.png', options: ['商港', '花窗', '葫蘆', '遙想'] },
      { id: 'v-穿越時空', cloze: true, clozeOptions: ['穿越時空', '一動不動', '呼呼大睡', '狼吞虎嚥'], word: '穿越時空', meaning: '好像回到過去或跑到未來。', example: '走進博物館，好像＿＿＿＿回到古代。', img: 'time-travel.png', options: ['穿越時空', '家喻戶曉', '紅磚', '防盜'] },
      { id: 'v-穿插', cloze: true, clozeOptions: ['穿插', '消失', '睡著', '跌倒'], word: '穿插', meaning: '夾在中間，東一個西一個的出現。', example: '表演中＿＿了幾段有趣的笑話。', img: 'interspersed.png', options: ['穿插', '昂貴', '海盜', '古色古香'] },
      { id: 'v-拌', cloze: true, clozeOptions: ['拌', '睡', '哭', '跑'], word: '拌', meaning: '把東西放在一起，攪一攪讓它們混合。', example: '爸爸把沙和水＿在一起。', img: 'mix-mud.png', options: ['拌', '商港', '繁榮', '彎曲'] },
      { id: 'v-紅磚', cloze: true, clozeOptions: ['紅磚', '玻璃', '布料', '紙張'], word: '紅磚', meaning: '用泥土燒成、長方塊的建築材料，顏色像火。', example: '這面牆是用＿＿砌成的。', img: 'red-brick.png', options: ['紅磚', '穿插', '芬芳', '半邊井'] },
      { id: 'v-昂貴', cloze: true, clozeOptions: ['昂貴', '便宜', '免費', '低廉'], word: '昂貴', meaning: '價錢很高，要花很多錢才買得到。', example: '這支手錶很＿＿，要好幾萬元。', img: 'expensive.png', options: ['昂貴', '古老', '防盜', '花窗'] },
      { id: 'v-建材', cloze: true, clozeOptions: ['建材', '零食', '玩具', '衣服'], word: '建材', meaning: '蓋房子要用的東西，像木頭、石頭。', example: '工地上堆滿了鋼筋和水泥等＿＿。', img: 'building-material.png', options: ['建材', '葫蘆', '遙想', '狹窄'] },
      { id: 'v-繁榮', cloze: true, clozeOptions: ['繁榮', '冷清', '荒涼', '安靜'], word: '繁榮', meaning: '人很多、生意很好，非常熱鬧興旺。', example: '這個小鎮以前很＿＿，街上都是商店。', img: 'prosperous.png', options: ['繁榮', '拌', '穿越時空', '海盜'] },
      { id: 'v-花窗', cloze: true, clozeOptions: ['花窗', '鐵門', '馬桶', '電梯'], word: '花窗', meaning: '牆上有漂亮圖案、可以透光透風的洞口。', example: '陽光從＿＿照進來，地上出現漂亮的影子。', img: 'lattice-window.png', options: ['花窗', '昂貴', '家喻戶曉', '紅磚'] },
      { id: 'v-葫蘆', cloze: true, clozeOptions: ['葫蘆', '西瓜', '香蕉', '蘋果'], word: '葫蘆', meaning: '中間細、上下兩頭圓圓的果實，晒乾可以裝水。', example: '老爺爺腰上掛著一個裝水的＿＿。', img: 'gourd.png', options: ['葫蘆', '建材', '古老', '防盜'] },
      { id: 'v-彎曲', cloze: true, clozeOptions: ['彎曲', '筆直', '平坦', '寬大'], word: '彎曲', meaning: '不直，轉來轉去的樣子。', example: '這條山路很＿＿，車子要慢慢開。', img: 'winding.png', options: ['彎曲', '繁榮', '芬芳', '商港'] },
      { id: 'v-狹窄', cloze: true, clozeOptions: ['狹窄', '寬廣', '巨大', '遼闊'], word: '狹窄', meaning: '寬度很小，只容得下一點點空間。', example: '巷子很＿＿，只能讓一個人通過。', img: 'narrow.png', options: ['狹窄', '花窗', '穿插', '遙想'] },
      { id: 'v-海盜', cloze: true, clozeOptions: ['海盜', '漁夫', '水手', '警察'], word: '海盜', meaning: '坐船搶別人東西的壞人。', example: '故事裡的＿＿搶走了一箱寶藏。', img: 'pirate.png', options: ['海盜', '葫蘆', '昂貴', '古色古香'] },
      { id: 'v-防盜', cloze: true, clozeOptions: ['防盜', '防曬', '防蚊', '防水'], word: '防盜', meaning: '不讓小偷和搶東西的壞人進來。', example: '家家戶戶都裝了＿＿的鐵窗。', img: 'anti-theft.png', options: ['防盜', '彎曲', '建材', '半邊井'] },
      { id: 'v-家喻戶曉', cloze: true, clozeOptions: ['家喻戶曉', '默默無聞', '無人知道', '鴉雀無聲'], word: '家喻戶曉', meaning: '每一個人都知道。', example: '〈龜兔賽跑〉是＿＿＿＿的故事。', img: 'well-known.png', options: ['家喻戶曉', '穿越時空', '狹窄', '拌'] },
      { id: 'v-半邊井', cloze: true, clozeOptions: ['半邊井', '游泳池', '大水溝', '小水桶'], word: '半邊井', meaning: '一部分在牆裡、另一部分在牆外，讓大家都能打水的水源。', example: '鹿港的＿＿＿，讓牆外的人也能打水。', img: 'half-well.png', options: ['半邊井', '海盜', '紅磚', '繁榮'] },
      { id: 'v-古色古香', cloze: true, clozeOptions: ['古色古香', '五顏六色', '亂七八糟', '破破爛爛'], word: '古色古香', meaning: '很有以前的味道，看起來樸素又典雅。', example: '外婆家的木頭桌椅＿＿＿＿。', img: 'old-style.png', options: ['古色古香', '家喻戶曉', '商港', '彎曲'] },
      { id: 'v-遙想', cloze: true, clozeOptions: ['遙想', '忘記', '睡覺', '吵架'], word: '遙想', meaning: '心裡回憶很久以前或很遠地方的事。', example: '站在城牆上，我＿＿古人守城的樣子。', img: 'reminisce.png', options: ['遙想', '古老', '花窗', '防盜'] },
      { id: 'v-芬芳', cloze: true, clozeOptions: ['芬芳', '臭味', '噪音', '灰塵'], word: '芬芳', meaning: '香香的、好聞的氣味，也比喻美好的感覺。', example: '春天的花園裡，到處都是＿＿的花香。', img: 'fragrance.png', options: ['芬芳', '昂貴', '穿插', '葫蘆'] }
    ],
    charwords: [
      { id: 'cw-插', char: '插', img: 'cw-flower-vase.png', charMeaning: '把東西放進去。', word: '插花', meaning: '把花放進花瓶裡，排得很漂亮。', example: '奶奶很會＿＿，客廳好漂亮。', options: ['插花', '攪拌', '磚塊', '轉彎'] },
      { id: 'cw-拌', char: '拌', img: 'cw-stir.png', charMeaning: '攪一攪、混在一起。', word: '攪拌', meaning: '用工具把東西轉一轉，讓它們混合。', example: '做蛋糕要先把蛋和糖＿＿均勻。', options: ['攪拌', '插花', '比喻', '水井'] },
      { id: 'cw-磚', char: '磚', img: 'cw-bricks.png', charMeaning: '泥土燒成的方塊。', word: '磚塊', meaning: '一塊一塊的磚。', example: '工人用＿＿蓋了一面牆。', options: ['磚塊', '蘆葦', '芳香', '高昂'] },
      { id: 'cw-昂', char: '昂', img: 'cw-cheer.png', charMeaning: '抬高；很高。', word: '高昂', meaning: '心情、聲音很高、很有精神。', example: '比賽前，大家的士氣很＿＿。', options: ['高昂', '曉得', '寬窄', '繁華'] },
      { id: 'cw-繁', char: '繁', img: 'cw-city-night.png', charMeaning: '又多又熱鬧。', word: '繁華', meaning: '熱鬧、漂亮，有很多商店和人。', example: '晚上的臺北街頭非常＿＿。', options: ['繁華', '狹小', '插花', '芬多精'] },
      { id: 'cw-葫', char: '葫', img: 'cw-candied-fruit.png', charMeaning: '葫蘆的葫。', word: '糖葫蘆', meaning: '把水果串起來，外面裹上一層糖的點心。', example: '夜市的＿＿＿紅通通、亮晶晶。', options: ['糖葫蘆', '芬多精', '比喻', '寬窄'] },
      { id: 'cw-蘆', char: '蘆', img: 'cw-reeds.png', charMeaning: '一種長在水邊的草。', word: '蘆葦', meaning: '長在水邊，高高細細的草。', example: '河邊的＿＿在風中搖來搖去。', options: ['蘆葦', '磚塊', '水井', '攪拌'] },
      { id: 'cw-彎', char: '彎', img: 'cw-turn.png', charMeaning: '不直。', word: '轉彎', meaning: '改變方向，往左或往右走。', example: '過了紅綠燈要向右＿＿。', options: ['轉彎', '高昂', '芳香', '繁華'] },
      { id: 'cw-狹', char: '狹', img: 'cw-small-room.png', charMeaning: '空間不寬。', word: '狹小', meaning: '地方又窄又小。', example: '這間＿＿的房間只放得下一張床。', options: ['狹小', '轉彎', '曉得', '蘆葦'] },
      { id: 'cw-窄', char: '窄', img: 'cw-narrow-door.png', charMeaning: '不寬。', word: '寬窄', meaning: '寬和窄的程度。', example: '這兩條路的＿＿差不多。', options: ['寬窄', '水井', '插花', '高昂'] },
      { id: 'cw-喻', char: '喻', img: 'cw-metaphor.png', charMeaning: '說明、讓人明白。', word: '比喻', meaning: '用一樣東西說明另一樣東西。', example: '把月亮說成小船，是一種＿＿。', options: ['比喻', '繁華', '磚塊', '糖葫蘆'] },
      { id: 'cw-曉', char: '曉', img: 'cw-know.png', charMeaning: '知道。', word: '曉得', meaning: '知道、明白。', example: '你＿＿這個字怎麼念嗎？', options: ['曉得', '狹小', '攪拌', '芳香'] },
      { id: 'cw-井', char: '井', img: 'cw-water-well.png', charMeaning: '可以打水的深洞。', word: '水井', meaning: '挖到地下、可以打出水來的洞。', example: '以前的人用木桶從＿＿裡打水。', options: ['水井', '蘆葦', '轉彎', '比喻'] },
      { id: 'cw-芬', char: '芬', img: 'cw-forest.png', charMeaning: '花草的香氣。', word: '芬多精', meaning: '樹木散發出來、讓人覺得舒服的氣味。', example: '在森林裡散步，可以吸到很多＿＿＿。', options: ['芬多精', '糖葫蘆', '寬窄', '高昂'] },
      { id: 'cw-芳', char: '芳', img: 'cw-flower-scent.png', charMeaning: '香香的。', word: '芳香', meaning: '好聞的香味。', example: '玫瑰花散發出淡淡的＿＿。', options: ['芳香', '曉得', '磚塊', '狹小'] }
    ],
    idioms: [
      { id: 'i-繁文縟節', situationImg: 'id-red-tape.png',
        anim: { bg: 'desk', a: { kid: ['🧒', 25, 60, 15], paper: ['📄', 55, 55, 12], stack: ['📚', 75, 55, 14] },
          s: [['他只想借一本書。', [['in', 'kid']]],
            ['卻要先填一張又一張的表格。', [['pop', 'paper'], ['pop', 'stack']]],
            ['填了好久還沒填完，他累壞了。', [['grow', 'stack'], ['bow', 'kid']]]] },
        idiom: '繁文縟節', char: '繁', meaning: '太多麻煩又沒必要的規矩和手續。', example: '辦這件小事要填十張表，真是繁文縟節。', situation: '他只想借一本書，卻要填一張又一張的表格，好麻煩。',
        fill: { options: ['只是請個假，卻要蓋五個章，真是＿＿＿＿。', '只要說一聲就可以，又快又簡單，一點也不＿＿＿＿。'], clue: '提示：哪一句是說規矩和手續太多、太麻煩？', explain: '第一句用得對：請假要蓋好多章。第二句又快又簡單，正好相反。' } },
      { id: 'i-依樣畫葫蘆', situationImg: 'id-copy.png',
        anim: { bg: 'desk', a: { kid: ['🧒', 30, 60, 15], pic: ['🖼️', 60, 40, 13], pencil: ['✏️', 60, 66, 11] },
          s: [['桌上有一張別人畫好的圖。', [['pop', 'pic']]],
            ['他照著圖，一筆一筆的畫。', [['in', 'kid'], ['wig', 'pencil']]],
            ['畫出來和原來的一模一樣。', [['jump', 'kid']]]] },
        idiom: '依樣畫葫蘆', char: '葫', meaning: '照著現成的樣子模仿，沒有自己的想法。', example: '寫作文不能依樣畫葫蘆，要寫出自己的想法。', situation: '他照著別人畫好的圖，一筆一筆描，畫出來一模一樣。',
        fill: { options: ['他沒有自己的點子，只會照著範本＿＿＿＿＿。', '她想出全新的設計，大家都說不是＿＿＿＿＿。'], clue: '提示：哪一句是說照著別人的樣子模仿？', explain: '第一句用得對：只會照著範本做。第二句是自己的新設計，正好相反。' } },
      { id: 'i-狹路相逢', situationImg: 'id-meet-narrow.png',
        anim: { bg: 'park', a: { k1: ['🧒', 15, 62, 14], k2: ['👦', 85, 62, 14] },
          s: [['小路很窄，只能走一個人。', [['in', 'k1'], ['in', 'k2']]],
            ['兩個人從兩邊走過來。', [['mv', 'k1', 40, 62], ['mv', 'k2', 60, 62]]],
            ['在中間碰面了，誰也過不去。', [['shake', 'k1'], ['shake', 'k2']]]] },
        idiom: '狹路相逢', char: '狹', meaning: '在很窄的路上碰面，比喻對手相遇，誰也不讓誰。', example: '兩支強隊在決賽狹路相逢，比賽非常精采。', situation: '小路很窄，兩個人從兩邊走來，在中間碰面，誰也過不去。',
        fill: { options: ['兩個高手在決賽中＿＿＿＿，比得難分難解。', '兩隊實力差很多，一下子就分出勝負，不像＿＿＿＿。'], clue: '提示：哪一句是說兩個對手碰上了，誰也不讓誰？', explain: '第一句用得對：兩個高手比得很激烈。第二句一下就分出勝負，不像對手相爭。' } },
      { id: 'i-冤家路窄', situationImg: 'id-bump-rival.png',
        anim: { bg: 'school', a: { k1: ['😠', 25, 60, 15], k2: ['😤', 75, 60, 15] },
          s: [['他和同學昨天吵了一架。', [['in', 'k1'], ['in', 'k2']]],
            ['今天走進福利社，又遇到對方。', [['mv', 'k1', 42, 60], ['mv', 'k2', 58, 60]]],
            ['兩個人互相瞪了一眼。', [['shake', 'k1'], ['shake', 'k2']]]] },
        idiom: '冤家路窄', char: '窄', meaning: '不想見面的人，偏偏常常碰到。', example: '真是冤家路窄，我在電影院又遇到和我吵架的鄰居。', situation: '他昨天和同學吵架，今天在福利社偏偏又遇到對方。',
        fill: { options: ['剛和他吵完架，就在電梯裡遇到，真是＿＿＿＿。', '我很想見好朋友，今天剛好遇到她，真開心，不是＿＿＿＿。'], clue: '提示：哪一句是說不想見的人偏偏碰到？', explain: '第一句用得對：剛吵完架又碰到。第二句是想見的好朋友，不能用這個成語。' } },
      { id: 'i-不言而喻', situationImg: 'id-obvious.png',
        anim: {
          fix: { a: { m: ['👩', 86, 58, 14], d: ['👨', 13, 58, 14] }, s: { 3: [['in', 'm'], ['in', 'd'], ['wig', 'm'], ['wig', 'd']] } },
          bg: 'room', a: { kid: ['🧒', 35, 60, 15], cake: ['🎂', 62, 64, 12], crumb: ['🍰', 50, 45, 10] },
          s: [['桌上的蛋糕不見了一半。', [['pop', 'cake']]],
            ['弟弟的嘴邊還沾著奶油。', [['in', 'kid'], ['pop', 'crumb']]],
            ['不用問，大家都知道是誰吃的。', [['wig', 'kid']]]] },
        idiom: '不言而喻', char: '喻', meaning: '不用說出來，大家就明白。', example: '他每天練琴到很晚，有多認真是不言而喻的。', situation: '蛋糕少了一半，弟弟嘴邊還沾著奶油，不用問也知道是誰吃的。',
        fill: { options: ['他拿到冠軍笑得合不攏嘴，有多高興是＿＿＿＿的。', '這件事很複雜，要說很久大家才聽得懂，不是＿＿＿＿的。'], clue: '提示：哪一句是說不用說，大家就明白？', explain: '第一句用得對：看他笑就知道很高興。第二句要說很久才懂，正好相反。' } },
      { id: 'i-坐井觀天', situationImg: 'id-frog-well.png',
        anim: { bg: 'farm', a: { frog: ['🐸', 50, 70, 14], sky: ['☁️', 50, 20, 14], bird: ['🐦', 80, 25, 12] },
          s: [['一隻青蛙住在井底。', [['in', 'frog']]],
            ['牠抬頭看，天空只有井口那麼大。', [['pop', 'sky'], ['bob', 'frog']]],
            ['小鳥說天空很大，牠卻不相信。', [['in', 'bird'], ['shake', 'frog']]]] },
        idiom: '坐井觀天', char: '井', meaning: '坐在井裡看天，比喻看到的很少，見識很小。', example: '多讀書、多出去看看，才不會坐井觀天。', situation: '青蛙住在井底，以為天空只有井口那麼大，小鳥說天很大，牠也不信。',
        fill: { options: ['他從來沒離開過家鄉，卻說外面沒什麼好看，真是＿＿＿＿。', '她去過很多國家，見過很多世面，一點也不＿＿＿＿。'], clue: '提示：哪一句是說見識很小？', explain: '第一句用得對：沒出去過卻說外面不好。第二句見過很多世面，正好相反。' } }
    ],
    fix: [
      { id: 'fx-插', char: '插', wrong: '播', sentence: '請把花放好，插進瓶子裡。', options: ['插', '播', '描'], clue: '這裡是說把花放進瓶子，想一想，哪一個字的右邊是「臿」？', explain: '要改成「插」。把花放進瓶子是「插」；「播」是播種的播。' },
      { id: 'fx-拌', char: '拌', wrong: '伴', sentence: '把青菜和醬汁拌勻。', options: ['拌', '伴', '胖'], clue: '這裡是說用手攪一攪，想一想，哪一個字的左邊是提手旁？', explain: '要改成「拌」。攪一攪是「拌」；「伴」是陪伴的伴。' },
      { id: 'fx-磚', char: '磚', wrong: '轉', sentence: '這面牆是用紅磚砌成的。', options: ['磚', '轉', '傳'], clue: '這裡是說蓋房子的方塊，想一想，哪一個字的左邊是石字旁？', explain: '要改成「磚」。蓋房子的方塊是「磚」；「轉」是轉彎的轉。' },
      { id: 'fx-昂', char: '昂', wrong: '仰', sentence: '這件外套很昂貴。', options: ['昂', '仰', '迎'], clue: '這裡是說價錢很高，想一想，哪一個字的上面是「日」？', explain: '要改成「昂」。價錢很高是「昂貴」；「仰」是仰頭的仰。' },
      { id: 'fx-繁', char: '繁', wrong: '敏', sentence: '這條街以前很繁榮。', options: ['繁', '敏', '緊'], clue: '這裡是說熱鬧興旺，想一想，哪一個字的下面是糸？', explain: '要改成「繁」。熱鬧興旺是「繁榮」；「敏」是過敏的敏。' },
      { id: 'fx-葫', char: '葫', wrong: '湖', sentence: '藤上結了一個大葫蘆。', options: ['葫', '湖', '蝴'], clue: '這裡是說一種植物的果實，想一想，哪一個字的上面是草字頭？', explain: '要改成「葫」。植物的果實是「葫蘆」；「湖」是湖水的湖。' },
      { id: 'fx-蘆', char: '蘆', wrong: '爐', sentence: '池塘邊長了很多蘆葦。', options: ['蘆', '爐', '驢'], clue: '這裡是說水邊的草，想一想，哪一個字的上面是草字頭？', explain: '要改成「蘆」。水邊的草是「蘆葦」；「爐」是火爐的爐。' },
      { id: 'fx-彎', char: '彎', wrong: '灣', sentence: '小河彎曲的流過村子。', options: ['彎', '灣', '變'], clue: '這裡是說不直，想一想，哪一個字的下面是「弓」？', explain: '要改成「彎」。不直是「彎」；「灣」是海灣的灣，左邊有三點水。' },
      { id: 'fx-狹', char: '狹', wrong: '峽', sentence: '這條巷子又長又狹窄。', options: ['狹', '峽', '俠'], clue: '這裡是說不寬，想一想，哪一個字的左邊是犬字旁？', explain: '要改成「狹」。不寬是「狹窄」；「峽」是海峽的峽。' },
      { id: 'fx-窄', char: '窄', wrong: '炸', sentence: '這扇門太窄了，沙發搬不進去。', options: ['窄', '炸', '詐'], clue: '這裡是說不寬，想一想，哪一個字的上面是穴字頭？', explain: '要改成「窄」。不寬是「窄」；「炸」是炸雞的炸。' },
      { id: 'fx-喻', char: '喻', wrong: '愉', sentence: '詩人用月亮比喻思念。', options: ['喻', '愉', '輸'], clue: '這裡是說用一樣東西說明另一樣，想一想，哪一個字的左邊是口字旁？', explain: '要改成「喻」。用一樣東西說明另一樣是「比喻」；「愉」是愉快的愉。' },
      { id: 'fx-曉', char: '曉', wrong: '燒', sentence: '我不曉得他住在哪裡。', options: ['曉', '燒', '繞'], clue: '這裡是說知道，想一想，哪一個字的左邊是日字旁？', explain: '要改成「曉」。知道是「曉得」；「燒」是發燒的燒。' },
      { id: 'fx-井', char: '井', wrong: '并', sentence: '院子裡有一口老井。', options: ['井', '并', '升'], clue: '這裡是說可以打水的深洞，想一想，哪一個字像「#」？', explain: '要改成「井」。可以打水的深洞是「井」；「并」的上面有兩點。' },
      { id: 'fx-芬', char: '芬', wrong: '紛', sentence: '森林裡充滿芬多精。', options: ['芬', '紛', '粉'], clue: '這裡是說樹木的好聞氣味，想一想，哪一個字的上面是草字頭？', explain: '要改成「芬」。樹木的氣味是「芬多精」；「紛」是紛紛的紛。' },
      { id: 'fx-芳', char: '芳', wrong: '房', sentence: '花園飄來陣陣芳香。', options: ['芳', '房', '訪'], clue: '這裡是說好聞的香味，想一想，哪一個字的上面是草字頭？', explain: '要改成「芳」。好聞的香味是「芳香」；「房」是房間的房。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿塊」是一塊一塊用泥土燒成、可以蓋房子的東西。', sentence: '工人搬來好多＿塊。', frame: '＿塊', options: ['磚', '轉'], answer: '磚', clue: '提示：這個字的左邊是石字旁。', explain: '答案是「磚」；「轉」是轉彎的轉，左邊是車字旁。' },
      { id: 's2', meaning: '「＿身」是把身體換成面向後面。', sentence: '他一＿身就跑走了。', frame: '＿身', options: ['轉', '磚'], answer: '轉', clue: '提示：這個字的左邊是車字旁。', explain: '答案是「轉」；「磚」是紅磚的磚，左邊是石字旁。' },
      { id: 's3', meaning: '「轉＿」是改變方向，往左或往右走。', sentence: '前面路口要轉＿。', frame: '轉＿', options: ['彎', '灣'], answer: '彎', clue: '提示：這個字的下面是「弓」。', explain: '答案是「彎」；「灣」是海灣的灣，左邊有三點水。' },
      { id: 's4', meaning: '「海＿」是海水往陸地凹進去的地方。', sentence: '漁船停在海＿裡。', frame: '海＿', options: ['灣', '彎'], answer: '灣', clue: '提示：這個字的左邊有三點水。', explain: '答案是「灣」；「彎」是轉彎的彎，左邊沒有三點水。' },
      { id: 's5', meaning: '「＿小」是地方又窄又小。', sentence: '這間房間很＿小。', frame: '＿小', options: ['狹', '峽'], answer: '狹', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「狹」；「峽」是海峽的峽，左邊是山字旁。' },
      { id: 's6', meaning: '「海＿」是兩塊陸地中間窄窄的一片海。', sentence: '輪船開過海＿。', frame: '海＿', options: ['峽', '狹'], answer: '峽', clue: '提示：這個字的左邊是山字旁。', explain: '答案是「峽」；「狹」是狹窄的狹，左邊是犬字旁。' },
      { id: 's7', meaning: '「比＿」是用一樣東西說明另一樣東西。', sentence: '老師用比＿讓我們聽懂。', frame: '比＿', options: ['喻', '愉'], answer: '喻', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「喻」；「愉」是愉快的愉，左邊是豎心旁。' },
      { id: 's8', meaning: '「＿快」是心情很開心。', sentence: '祝你有個＿快的假期。', frame: '＿快', options: ['愉', '喻'], answer: '愉', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「愉」；「喻」是比喻的喻，左邊是口字旁。' },
      { id: 's9', meaning: '「＿得」是知道、明白。', sentence: '你＿得答案嗎？', frame: '＿得', options: ['曉', '燒'], answer: '曉', clue: '提示：這個字的左邊是日字旁。', explain: '答案是「曉」；「燒」是發燒的燒，左邊是火字旁。' },
      { id: 's10', meaning: '「發＿」是身體溫度太高，生病了。', sentence: '弟弟感冒發＿了。', frame: '發＿', options: ['燒', '曉'], answer: '燒', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燒」；「曉」是曉得的曉，左邊是日字旁。' },
      { id: 's11', meaning: '「＿香」是好聞的香味。', sentence: '花園飄著＿香。', frame: '＿香', options: ['芳', '房'], answer: '芳', clue: '提示：這個字的上面是草字頭。', explain: '答案是「芳」；「房」是房間的房，外面是「戶」。' },
      { id: 's12', meaning: '「＿間」是家裡睡覺、讀書的地方。', sentence: '我在＿間裡看書。', frame: '＿間', options: ['房', '芳'], answer: '房', clue: '提示：這個字的外面是「戶」。', explain: '答案是「房」；「芳」是芳香的芳，上面是草字頭。' }
    ],
    listen: [
      { id: 'l1', text: '很多船停靠、做買賣的碼頭城市。', answer: 0, options: [{ text: '商港', img: 'trade-port.png' }, { text: '花窗', img: 'lattice-window.png' }, { text: '建材', img: 'building-material.png' }, { text: '海盜', img: 'pirate.png' }] },
      { id: 'l2', text: '價錢很高，要花很多錢才買得到。', answer: 0, options: [{ text: '昂貴', img: 'expensive.png' }, { text: '古老', img: 'ancient.png' }, { text: '繁榮', img: 'prosperous.png' }, { text: '芬芳', img: 'fragrance.png' }] },
      { id: 'l3', text: '人很多、生意很好，非常熱鬧興旺。', answer: 0, options: [{ text: '繁榮', img: 'prosperous.png' }, { text: '狹窄', img: 'narrow.png' }, { text: '穿插', img: 'interspersed.png' }, { text: '防盜', img: 'anti-theft.png' }] },
      { id: 'l4', text: '寬度很小，只容得下一點點空間。', answer: 0, options: [{ text: '狹窄', img: 'narrow.png' }, { text: '彎曲', img: 'winding.png' }, { text: '昂貴', img: 'expensive.png' }, { text: '遙想', img: 'reminisce.png' }] },
      { id: 'l5', text: '不讓小偷和搶東西的壞人進來。', answer: 0, options: [{ text: '防盜', img: 'anti-theft.png' }, { text: '海盜', img: 'pirate.png' }, { text: '紅磚', img: 'red-brick.png' }, { text: '葫蘆', img: 'gourd.png' }] },
      { id: 'l6', text: '每一個人都知道。', answer: 0, options: [{ text: '家喻戶曉', img: 'well-known.png' }, { text: '古色古香', img: 'old-style.png' }, { text: '穿越時空', img: 'time-travel.png' }, { text: '半邊井', img: 'half-well.png' }] },
      { id: 'l7', text: '很有以前的味道，看起來樸素又典雅。', answer: 0, options: [{ text: '古色古香', img: 'old-style.png' }, { text: '家喻戶曉', img: 'well-known.png' }, { text: '繁榮', img: 'prosperous.png' }, { text: '商港', img: 'trade-port.png' }] },
      { id: 'l8', text: '香香的、好聞的氣味，也比喻美好的感覺。', answer: 0, options: [{ text: '芬芳', img: 'fragrance.png' }, { text: '拌', img: 'mix-mud.png' }, { text: '建材', img: 'building-material.png' }, { text: '古老', img: 'ancient.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼樣（ABAC）', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出它的樣子，說說看。',
      /* 短語一：ABAC＋的＋什麼（課文的「古色古香的老街」，這裡換成自己寫的例子） */
      intro: { example: '古色古香的老屋', img: 'pl-old-house.png',
        parts: [{ text: '古色古香', role: '怎麼樣（ABAC）' }, { text: '的' }, { text: '老屋', role: '什麼' }],
        explain: '用第一、三個字一樣的四字語詞說出怎麼樣，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pl-old-house.png', before: '', join: '的', noun: '老屋', ask: '怎麼樣的老屋', look: '再看看圖片，紅磚老屋有木門和花窗，很有以前的味道。', options: ['古色古香', '五顏六色', '人山人海', '自言自語'], clue: '提示：老屋很有以前的味道。', explain: '答案是「古色古香」，是「古色古香的老屋」。' },
        { id: 'ph2', img: 'pl-bird-fly.png', before: '', join: '的', noun: '小鳥', ask: '怎麼樣的小鳥', look: '再看看圖片，小鳥在天空中想飛到哪裡就飛到哪裡。', options: ['自由自在', '古色古香', '人山人海', '大街小巷'], clue: '提示：小鳥想去哪裡就去哪裡。', explain: '答案是「自由自在」，是「自由自在的小鳥」。' },
        { id: 'ph3', img: 'pl-night-market.png', before: '', join: '的', noun: '夜市', ask: '怎麼樣的夜市', look: '再看看圖片，夜市裡擠滿了人。', options: ['人山人海', '自由自在', '無憂無慮', '古色古香'], clue: '提示：夜市的人多得像山、像海。', explain: '答案是「人山人海」，是「人山人海的夜市」。' },
        { id: 'ph4', img: 'pl-kids-play.png', before: '', join: '的', noun: '童年', ask: '怎麼樣的童年', look: '再看看圖片，小朋友在草地上玩，什麼煩惱都沒有。', options: ['無憂無慮', '人山人海', '古色古香', '多采多姿'], clue: '提示：一點煩惱都沒有。', explain: '答案是「無憂無慮」，是「無憂無慮的童年」。' },
        { id: 'ph5', img: 'pl-summer-fun.png', before: '', join: '的', noun: '暑假', ask: '怎麼樣的暑假', look: '再看看圖片，暑假有游泳、露營、畫畫，好多活動。', options: ['多采多姿', '無憂無慮', '自由自在', '人山人海'], clue: '提示：暑假的活動又多又精采。', explain: '答案是「多采多姿」，是「多采多姿的暑假」。' },
        { id: 'ph6', img: 'pl-friends-chat.png', before: '', join: '的', noun: '同學', ask: '怎麼樣的同學', look: '再看看圖片，同學們一邊走一邊聊天大笑。', options: ['有說有笑', '古色古香', '無憂無慮', '人山人海'], clue: '提示：同學們一邊說話一邊笑。', explain: '答案是「有說有笑」，是「有說有笑的同學」。' }
      ],
      say: [],
      /* 第二個短語：AABB＋的＋什麼（課文的「彎彎曲曲」的小巷） */
      phrase2: {
        intro: { example: '彎彎曲曲的小巷', img: 'pq-alley.png',
          parts: [{ text: '彎彎曲曲', role: '怎麼樣' }, { text: '的' }, { text: '小巷', role: '什麼' }],
          explain: '用兩組疊字說出怎麼樣，加上「的」，最後說是什麼地方或東西。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-alley.png', before: '', join: '的', noun: '小巷', ask: '怎麼樣的小巷', look: '再看看圖片，小巷轉來轉去，不是直的。', options: ['彎彎曲曲', '直直平平', '方方正正', '圓圓滾滾'], clue: '提示：小巷一直轉彎。', explain: '答案是「彎彎曲曲」，完整的短語是「彎彎曲曲的小巷」。' },
          { id: 'p2-pq2', img: 'pq-temple-fair.png', before: '', join: '的', noun: '廟會', ask: '怎麼樣的廟會', look: '再看看圖片，廟會有鑼鼓和舞龍，好多人。', options: ['熱熱鬧鬧', '冷冷清清', '安安靜靜', '空空蕩蕩'], clue: '提示：人很多、聲音很多。', explain: '答案是「熱熱鬧鬧」，完整的短語是「熱熱鬧鬧的廟會」。' },
          { id: 'p2-pq3', img: 'pq-brick-road.png', before: '', join: '的', noun: '紅磚路', ask: '怎麼樣的紅磚路', look: '再看看圖片，紅磚排得很整齊，一塊一塊方方的。', options: ['整整齊齊', '亂亂糟糟', '破破爛爛', '彎彎曲曲'], clue: '提示：紅磚排得很整齊。', explain: '答案是「整整齊齊」，完整的短語是「整整齊齊的紅磚路」。' },
          { id: 'p2-pq4', img: 'pq-quiet-alley.png', before: '', join: '的', noun: '午後', ask: '怎麼樣的午後', look: '再看看圖片，下午的老街沒有聲音，貓咪在睡覺。', options: ['安安靜靜', '吵吵鬧鬧', '熱熱鬧鬧', '急急忙忙'], clue: '提示：一點聲音也沒有。', explain: '答案是「安安靜靜」，完整的短語是「安安靜靜的午後」。' },
          { id: 'p2-pq5', img: 'pq-lanterns.png', before: '', join: '的', noun: '燈籠', ask: '怎麼樣的燈籠', look: '再看看圖片，燈籠有紅色也有黃色。', options: ['紅紅黃黃', '黑黑白白', '藍藍綠綠', '灰灰暗暗'], clue: '提示：看看燈籠有哪兩種顏色。', explain: '答案是「紅紅黃黃」，完整的短語是「紅紅黃黃的燈籠」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-alley.png', parts: ['彎彎曲曲', '的', '小巷'] },
          { id: 'pq2', img: 'pq-temple-fair.png', parts: ['熱熱鬧鬧', '的', '廟會'] },
          { id: 'pq3', img: 'pq-brick-road.png', parts: ['整整齊齊', '的', '紅磚路'] },
          { id: 'pq4', img: 'pq-quiet-alley.png', parts: ['安安靜靜', '的', '午後'] },
          { id: 'pq5', img: 'pq-lanterns.png', parts: ['紅紅黃黃', '的', '燈籠'] }
        ]
      },
      words: [
        { word: '印象深刻', meaning: '在心裡留下很清楚的記憶，忘不了。', img: 'impressive.png' },
        { word: '人情味', meaning: '人和人之間互相關心、幫忙的溫暖感覺。', img: 'warm-hearted.png' }
      ],
      choose: [
        { id: 'pw1', word: '印象深刻', options: ['第一次看到大海，讓我印象深刻。', '我印象深刻了一碗麵。'], clue: '提示：想一想，「印象深刻」是不是忘不了的記憶？', explain: '第一句用得對：第一次看到大海忘不了。「印象深刻了一碗麵」說不通。' },
        { id: 'pw2', word: '人情味', options: ['鄰居常常送菜給我們，這裡很有人情味。', '我把人情味放進冰箱。'], clue: '提示：想一想，「人情味」是不是人和人之間溫暖的感覺？', explain: '第一句用得對：鄰居互相關心。人情味不能放進冰箱。' }
      ],
      make: [
        { id: 'pm1', word: '印象深刻', clue: '提示：想想看，有什麼事讓你忘不了？', model: '去年在海邊看日出，讓我印象深刻。' },
        { id: 'pm2', word: '人情味', clue: '提示：想想看，有誰曾經熱心幫助你？', model: '我迷路時，路邊的阿姨帶我回家，讓我感受到滿滿的人情味。' }
      ]
    },
    pattern: [
      { key: 'budanye', id: 'by', title: '不但……，也……', img: 'budanye.png',
        meaning: '用「不但」先說一件事，再用「也」說另一件同樣成立的事。',
        examples: ['來到老街，我不但吃到好吃的小吃，也看到了古老的房子。'],
        match: [
          { id: 'pt-by-m1', img: 'pt-old-street.png', front: '逛老街時，我不但買了紀念品，', options: ['也嘗了好吃的牛舌餅。', '也躺在家裡睡大覺。', '也忘了怎麼走路。'], clue: '提示：逛老街除了買紀念品，還做了什麼？', explain: '答案是「也嘗了好吃的牛舌餅」：兩件事都是逛老街做的。' },
          { id: 'pt-by-m2', img: 'pt-sister-help.png', front: '姊姊不但會煮飯，', options: ['也會洗衣服。', '也是一隻貓。', '也不會說話。'], clue: '提示：姊姊還會做什麼家事？', explain: '答案是「也會洗衣服」：姊姊兩件事都會。' },
          { id: 'pt-by-m3', img: 'pt-exercise.png', front: '多運動不但讓身體強壯，', options: ['也讓心情變好。', '也讓天空下雨。', '也讓書包變重。'], clue: '提示：運動還有什麼好處？', explain: '答案是「也讓心情變好」：運動的兩個好處。' }
        ],
        conj: [
          { id: 'pt-by-c1', full: '這座廟不但很古老，也很漂亮。', img: 'pt-temple.png', sentence: '這座廟＿＿很古老，＿很漂亮。', options: ['不但……也……', '除了……還……', '……便……'], clue: '提示：先用兩個字說一件事，再用一個字說另一件事。數數看有幾個空格。', explain: '答案是「不但……也……」：廟很古老，也很漂亮。' },
          { id: 'pt-by-c2', full: '哥哥不但會游泳，也會騎腳踏車。', img: 'pt-brother-swim.png', sentence: '哥哥＿＿會游泳，＿會騎腳踏車。', options: ['不但……也……', '除了……還……', '……便……'], clue: '提示：先用兩個字說一件事，再用一個字說另一件事。數數看有幾個空格。', explain: '答案是「不但……也……」：哥哥兩件事都會。' },
          { id: 'pt-by-c3', full: '這本書不但有趣，也讓我學到很多。', img: 'pt-good-book.png', sentence: '這本書＿＿有趣，＿讓我學到很多。', options: ['不但……也……', '除了……還……', '……便……'], clue: '提示：先用兩個字說一件事，再用一個字說另一件事。數數看有幾個空格。', explain: '答案是「不但……也……」：書有趣，也讓我學到東西。' }
        ],
        half: [
          { id: 'pt-by-h1', front: '我的好朋友不但很聰明，', clue: '提示：好朋友還有什麼優點？記得要說「也」。', model: '也很樂意幫助別人。' },
          { id: 'pt-by-h2', front: '去海邊玩，我們不但撿了貝殼，', clue: '提示：在海邊還做了什麼？記得要說「也」。', model: '也堆了一座沙堡。' }
        ],
        whole: [
          { id: 'pt-by-w1', clue: '提示：先用「不但」說一件事，再用「也」說另一件事。', model: '奶奶不但會講故事，也很會做點心。' }
        ] },
      { key: 'chule', id: 'cl', title: '除了……還……', img: 'chule.png',
        meaning: '做一件事，可以有兩個好處；先用「除了」說第一個，再用「還」說第二個。',
        examples: ['老屋的花窗除了可以通風，還可以讓陽光照進來。'],
        match: [
          { id: 'pt-cl-m1', img: 'pt-tree-shade.png', front: '種樹除了可以美化環境，', options: ['還可以讓空氣變乾淨。', '還可以帶人飛上天。', '還可以當作鞋子穿。'], clue: '提示：種樹還有什麼好處？', explain: '答案是「還可以讓空氣變乾淨」：種樹的第二個好處。' },
          { id: 'pt-cl-m2', img: 'pt-reading.png', front: '多讀書除了可以學到知識，', options: ['還可以讓人更會寫作文。', '還可以讓人長出翅膀。', '還可以變成恐龍。'], clue: '提示：讀書還有什麼好處？', explain: '答案是「還可以讓人更會寫作文」：讀書的第二個好處。' },
          { id: 'pt-cl-m3', img: 'pt-bike-ride.png', front: '騎腳踏車上學除了可以運動，', options: ['還可以減少汽車的廢氣。', '還可以讓學校離家更遠。', '還可以讓功課自動寫完。'], clue: '提示：騎腳踏車還有什麼好處？', explain: '答案是「還可以減少汽車的廢氣」：騎腳踏車的第二個好處。' }
        ],
        conj: [
          { id: 'pt-cl-c1', full: '圍牆除了可以擋風，還可以保護家人。', img: 'pt-wall.png', sentence: '圍牆＿＿可以擋風，＿可以保護家人。', options: ['除了……還……', '不但……也……', '……便……'], clue: '提示：先說第一個好處，再說第二個好處。這一句的第二個空格是「還」。', explain: '答案是「除了……還……」：圍牆有兩個好處。' },
          { id: 'pt-cl-c2', full: '喝水除了可以解渴，還可以幫助身體健康。', img: 'pt-drink-water.png', sentence: '喝水＿＿可以解渴，＿可以幫助身體健康。', options: ['除了……還……', '不但……也……', '……便……'], clue: '提示：先說第一個好處，再說第二個好處。這一句的第二個空格是「還」。', explain: '答案是「除了……還……」：喝水有兩個好處。' },
          { id: 'pt-cl-c3', full: '寫日記除了可以練習寫字，還可以記下有趣的事。', img: 'pt-diary.png', sentence: '寫日記＿＿可以練習寫字，＿可以記下有趣的事。', options: ['除了……還……', '不但……也……', '……便……'], clue: '提示：先說第一個好處，再說第二個好處。這一句的第二個空格是「還」。', explain: '答案是「除了……還……」：寫日記有兩個好處。' }
        ],
        half: [
          { id: 'pt-cl-h1', front: '去鹿港玩除了可以看古蹟，', clue: '提示：去鹿港還可以做什麼？記得要說「還」。', model: '還可以吃到好吃的小吃。' },
          { id: 'pt-cl-h2', front: '早睡早起除了身體好，', clue: '提示：早睡早起還有什麼好處？記得要說「還」。', model: '還可以讓上課更有精神。' }
        ],
        whole: [
          { id: 'pt-cl-w1', clue: '提示：先用「除了」說第一個好處，再用「還」說第二個好處。', model: '幫忙做家事除了可以讓媽媽輕鬆，還可以學到很多本領。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'senses', name: '摹寫', meaning: '把看到、聽到、聞到、嘗到或摸到的感覺仔細寫出來。', example: '課文寫老街「紅色的屋子和地板」和「青綠透亮」的樹葉，寫出看到的顏色。',
          show: { sentence: '紅色的磚牆旁，綠葉在陽光下閃閃發亮。', mark: ['紅色的磚牆', '閃閃發亮'] },
          yesno: [
            { id: 'rh-se-y1', sentence: '巷子裡飄來陣陣烤餅的香味。', answer: true, mark: ['陣陣烤餅的香味'], clue: '提示：這句話有沒有寫出聞到的味道？', explain: '是摹寫：寫出聞到的香味。' },
            { id: 'rh-se-y2', sentence: '我們走進了巷子。', answer: false, clue: '提示：這句話有沒有寫出看到、聽到、聞到或嘗到的感覺？', explain: '不是摹寫：只說做了什麼，沒有寫出感覺。' }
          ],
          pick: [
            { id: 'rh-se-p1', options: ['廟裡的鐘聲噹噹噹的響起。', '廟裡有一口鐘。'], mark: ['噹噹噹的響起'], clue: '提示：哪一句寫出聽到的聲音？', explain: '「噹噹噹的響起」是摹寫：寫出聽到的聲音。' },
            { id: 'rh-se-p2', options: ['老牆摸起來粗粗的、涼涼的。', '那裡有一面老牆。'], mark: ['粗粗的、涼涼的'], clue: '提示：哪一句寫出摸到的感覺？', explain: '「粗粗的、涼涼的」是摹寫：寫出摸到的感覺。' },
            { id: 'rh-se-p3', options: ['剛出爐的牛舌餅又香又酥。', '我買了牛舌餅。', '牛舌餅放在盒子裡。'], mark: ['又香又酥'], clue: '提示：哪一句寫出聞到和嘗到的感覺？', explain: '「又香又酥」是摹寫：寫出聞到和嘗到的感覺。' },
            { id: 'rh-se-p4', options: ['海風呼呼的吹過街道。', '鹿港在海邊。', '今天有風。'], mark: ['呼呼的吹過'], clue: '提示：哪一句寫出聽到的聲音？', explain: '「呼呼的吹過」是摹寫：寫出聽到的風聲。' },
            { id: 'rh-se-p5', options: ['金黃的夕陽把紅磚照得亮亮的。', '太陽下山了。', '我在看紅磚。', '天快黑了。'], mark: ['金黃的夕陽', '亮亮的'], clue: '提示：哪一句寫出看到的顏色和樣子？', explain: '「金黃的夕陽」、「亮亮的」是摹寫：寫出看到的樣子。' },
            { id: 'rh-se-p6', options: ['井水喝起來冰冰涼涼，帶著一點甜。', '我喝了井水。', '井在牆邊。', '奶奶喝井水長大。'], mark: ['冰冰涼涼', '一點甜'], clue: '提示：哪一句寫出摸到和嘗到的感覺？', explain: '「冰冰涼涼」、「一點甜」是摹寫：寫出摸到和嘗到的感覺。' }
          ] },
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞重複說，讀起來有節奏。', example: '課文說九曲巷「彎彎曲曲」，作者「遠遠的」跑在前面，還有「濃濃的」人情芬芳。',
          show: { sentence: '彎彎曲曲的小巷裡，有一間間古老的房子。', mark: ['彎彎曲曲', '一間間'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '一塊塊紅磚鋪成長長的路。', answer: true, mark: ['一塊塊', '長長'], clue: '提示：找找看，有沒有同樣的字重複說？', explain: '是類疊：「一塊塊」、「長長」重複了字。' },
            { id: 'rh-rp-y2', sentence: '這條路是紅磚鋪的。', answer: false, clue: '提示：仔細聽，有沒有同樣的字一直重複？', explain: '不是類疊：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['老街上熱熱鬧鬧的，好多遊客。', '老街上有很多遊客。'], mark: ['熱熱鬧鬧'], clue: '提示：哪一句有同樣的字重複說？', explain: '「熱熱鬧鬧」重複了字，是類疊。' },
            { id: 'rh-rp-p2', options: ['弟弟慢慢的走進小巷。', '弟弟走進小巷。'], mark: ['慢慢'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「慢慢」重複了字，是類疊。' },
            { id: 'rh-rp-p3', options: ['一盞盞燈籠掛在屋簷下。', '屋簷下有燈籠。', '燈籠像紅色的果子。'], mark: ['一盞盞'], clue: '提示：哪一句有同樣的字重複說？', explain: '「一盞盞」重複了字，是類疊。' },
            { id: 'rh-rp-p4', options: ['我們開開心心的逛廟會。', '我們去逛廟會。', '廟會好熱鬧。'], mark: ['開開心心'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「開開心心」重複了字，是類疊。' },
            { id: 'rh-rp-p5', options: ['奶奶的手暖暖的、軟軟的。', '奶奶牽著我。', '奶奶住在鹿港。', '奶奶喝井水。'], mark: ['暖暖的', '軟軟的'], clue: '提示：哪一句有同樣的字重複說？', explain: '「暖暖的」、「軟軟的」重複了字，是類疊。' },
            { id: 'rh-rp-p6', options: ['屋頂高高低低，排成一排。', '那裡有很多屋子。', '屋子是紅色的。', '我住在屋子裡。'], mark: ['高高低低'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「高高低低」重複了字，是類疊。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '剛炸好的蚵仔煎，聞起來好香。', answer: '摹寫', clue: '提示：這句話有沒有寫出聞到的味道？', explain: '答案是「摹寫」：寫出聞到的香味。' },
        { id: 'rh2', sentence: '廟前傳來響亮的鑼鼓聲。', answer: '摹寫', clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '答案是「摹寫」：寫出聽到的鑼鼓聲。' },
        { id: 'rh3', sentence: '一條條小巷像迷宮一樣。', answer: '類疊', mark: ['一條條'], clue: '提示：找找看，有沒有同樣的字重複說？', explain: '答案是「類疊」：「一條條」重複了字。' },
        { id: 'rh4', sentence: '大家高高興興的回到老家。', answer: '類疊', mark: ['高高興興'], clue: '提示：仔細聽，有沒有重複的字，讀起來很有節奏？', explain: '答案是「類疊」：「高高興興」重複了字。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S06 = d; }
})(this);

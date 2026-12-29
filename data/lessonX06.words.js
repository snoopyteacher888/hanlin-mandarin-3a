/* 六下（康軒）第 6 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['賣棉花糖的老人和巷子裡的孩子', '李白和友人', '蚵民', '炎帝'], paras: [1, 6], why: '課文寫賣棉花糖的老人，還有圍著他的孩子，包括小時候的作者。' },
      { id: 'wh-shi', key: '事', options: ['老人在樹下做棉花糖、賣棉花糖', '老人在種向日葵', '孩子們在考試', '大家在搬家'], paras: [1, 3], why: '老人用機器把砂糖變成棉花糖，賣給孩子。' },
      { id: 'wh-time', key: '時', options: ['童年的初夏', '寒冷的冬天', '過年', '半夜'], paras: [1, 6], why: '每逢初夏，賣棉花糖的老人就會出現。' },
      { id: 'wh-di', key: '地', options: ['深巷底的鳳凰木下', '海邊的蚵寮', '高山上', '大賣場'], paras: [1, 6], why: '老人在深巷底那棵鳳凰木下賣棉花糖。' },
      { id: 'wh-wu', key: '物', options: ['棉花糖、製糖機器、腳踏車', '蚵刀、排筏', '太陽能板', '毛筆、紙'], paras: [3, 5], why: '做棉花糖的機器裝在腳踏車後座。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['棉花糖看起來像什麼？', '織布的人做出布，老人做出了什麼？'], why: '棉花糖白白軟軟像雲，老人把糖絲一圈圈捲成「雲」，就像在織雲。' },
      qj: { think: ['最後一段說童年變成了什麼？', '作者說那種感覺還在舌間，表示她怎麼想？'], why: '作者說童年已成為甜蜜的回憶，那種味道還留在心裡，表示她很懷念童年。' }
    },
    talkChoices: {
      k1: { good: ['我小時候最愛阿嬤做的紅豆湯，喝的時候會想到阿嬤溫暖的手。', '我喜歡學校旁的烤玉米，讓我想到和同學放學一起買的時光。'], bad: ['我小時候很喜歡吃布丁，冰箱裡常常放著好幾個，打開就能吃到。', '便利商店有很多零食，像是餅乾、糖果和洋芋片，價錢都不一樣。'], why: '題目要說零食和它帶給你的回憶。「打開就能吃到」沒有回憶；「便利商店」沒有說自己喜歡哪一種。' },
      k2: { good: ['我會比成小綿羊，因為它白白軟軟的，毛茸茸的。', '我會比成雪花，因為它一放進嘴裡就融化了。'], bad: ['棉花糖很好吃，甜甜的，一下子就吃光了。', '我會去夜市買棉花糖，因為那裡的老闆很親切。'], why: '題目問比成什麼、為什麼。「一下子就吃光了」沒有比成別的東西；「老闆很親切」沒有打比方。' }
    },
    hanzi: [
      { id: 'h-碧', combo: { layout: 'tb', parts: [['珀', 's', ''], ['石', 'm', '石頭']] }, char: '碧', zhuyin: 'ㄅㄧˋ', radical: '石', strokes: 14, words: ['碧葉扶疏', '碧綠'], say: '碧，碧綠的碧', cloze: '＿綠', img: 'lush-leaves.png', options: ['碧', '珀', '壁', '璧'], clue: '這個字的上面是「珀」，下面是石。', explain: '答案是「碧」；「珀」的下面沒有石，「壁」的下面是土，「璧」的下面是玉。', parts: ['珀', '石'], story: '下面是石，上面的「珀」念起來有點像這個字。本來是青綠色的美石，後來指青綠色，像「碧綠」。', sentence: '雨後的稻田一片碧綠。', build: { layout: 'tb', show: ['珀', '？'], answer: '石', options: ['石', '土', '玉', '心'], clue: '想一想：本來是一種青綠色的美麗礦物，下面放什麼部首？' } },
      { id: 'h-疏', combo: { type: '形聲字', pict: '左邊是「𤴓」，右邊是「㐬」。本來是把堵住的水道打通，後來也指不密、不緊。' }, char: '疏', zhuyin: 'ㄕㄨ', radical: '疋', strokes: 12, words: ['碧葉扶疏', '疏忽'], say: '疏，疏忽的疏', cloze: '＿忽', img: 'lush-leaves.png', options: ['疏', '蔬', '流', '梳'], clue: '這個字的左邊像「足」的變形，右邊是「㐬」。', explain: '答案是「疏」；「蔬」的上面是草字頭，「流」的左邊是三點水，「梳」的左邊是木字旁。', parts: ['𤴓', '㐬'], story: '本來是把水道打通，讓水流過去。後來也指不密、不仔細，像「疏忽」。', sentence: '一時疏忽，他忘了帶作業。' },
      { id: 'h-凰', combo: { type: '形聲字', pict: '外面是「几」，裡面的「皇」念起來像這個字。傳說中的神鳥「鳳凰」，雌鳥叫做凰。' }, char: '凰', zhuyin: 'ㄏㄨㄤˊ', radical: '几', strokes: 11, words: ['鳳凰木', '鳳凰'], say: '凰，鳳凰的凰', cloze: '鳳＿', img: 'flame-tree.png', options: ['凰', '皇', '煌', '惶'], clue: '這個字的外面是「几」，裡面是「皇」。', explain: '答案是「凰」；「皇」的外面沒有几，「煌」的左邊是火字旁，「惶」的左邊是豎心旁。', parts: ['几', '皇'], story: '「皇」念起來像這個字。傳說中美麗的神鳥，雄的叫鳳，雌的叫凰。', sentence: '畫裡的鳳凰有五彩的羽毛。' },
      { id: 'h-株', combo: { layout: 'lr', parts: [['木', 'm', '樹木'], ['朱', 's', '']] }, char: '株', zhuyin: 'ㄓㄨ', radical: '木', strokes: 10, words: ['幾株', '植株'], say: '株，植株的株', cloze: '植＿', img: 'a-few-plants.png', options: ['株', '珠', '朱', '蛛'], clue: '這個字的左邊是木字旁，右邊是「朱」。', explain: '答案是「株」；「珠」的左邊是玉字旁，「朱」的左邊沒有東西，「蛛」的左邊是虫字旁。', parts: ['木', '朱'], story: '左邊是木，右邊的「朱」念起來像這個字。本來是露出地面的樹根，後來用來數植物，像「一株」。', sentence: '這株植株長出了三朵花。', build: { layout: 'lr', show: ['？', '朱'], answer: '木', options: ['木', '王', '虫', '口'], clue: '想一想：用來數花草樹苗，左邊放什麼部首？' } },
      { id: 'h-巔', combo: { layout: 'tb', parts: [['山', 'm', '山'], ['顛', 's', '']] }, char: '巔', zhuyin: 'ㄉㄧㄢ', radical: '山', strokes: 22, words: ['山巔', '巔峰'], say: '巔，巔峰的巔', cloze: '＿峰', img: 'mountain-top.png', options: ['巔', '顛', '癲', '鎮'], clue: '這個字的上面是山，下面是「顛」。', explain: '答案是「巔」；「顛」的上面沒有山，「癲」的外面是病字旁，「鎮」的左邊是金字旁。', parts: ['山', '顛'], story: '上面是山，下面的「顛」念起來像這個字。山最高的地方，就是「山巔」。', sentence: '這位選手正處在人生的巔峰。', build: { layout: 'tb', show: ['？', '顛'], answer: '山', options: ['山', '疒', '金', '艹'], clue: '想一想：最高的頂端在哪裡？上面放這個部首。' } },
      { id: 'h-戀', combo: { layout: 'tb', parts: [['䜌', 's', ''], ['心', 'm', '心']] }, char: '戀', zhuyin: 'ㄌㄧㄢˋ', radical: '心', strokes: 23, words: ['戀戀不捨', '留戀'], say: '戀，留戀的戀', cloze: '留＿', img: 'reluctant.png', options: ['戀', '變', '蠻', '彎'], clue: '這個字的上面是「䜌」，下面是心。', explain: '答案是「戀」；「變」的下面是「攵」，「蠻」的下面是虫，「彎」的下面是弓。', parts: ['䜌', '心'], story: '下面是心，上面念起來像這個字。心裡一直想著、捨不得離開，就是「留戀」。', sentence: '要畢業了，大家都很留戀這個校園。', build: { layout: 'tb', show: ['䜌', '？'], answer: '心', options: ['心', '攵', '虫', '弓'], clue: '想一想：想念的感覺在哪裡？下面放這個部首。' } },
      { id: 'h-蔭', combo: { layout: 'tb', parts: [['艹', 'm', '草木'], ['陰', 's', '']] }, char: '蔭', zhuyin: 'ㄧㄣˋ', radical: '艸', strokes: 15, words: ['綠蔭', '樹蔭'], say: '蔭，樹蔭的蔭', cloze: '樹＿', img: 'shade.png', options: ['蔭', '陰', '音', '隱'], clue: '這個字的上面是草字頭，下面是「陰」。', explain: '答案是「蔭」；「陰」的上面沒有草字頭，「音」是聲音的音，「隱」的右邊下面是心。', parts: ['艹', '陰'], story: '上面是草木，下面的「陰」念起來像這個字。樹葉遮住陽光留下的影子，就是「樹蔭」。', sentence: '我們坐在樹蔭下乘涼。', build: { layout: 'tb', show: ['？', '陰'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：遮住陽光的是枝葉，上面放什麼部首？' } },
      { id: 'h-紡', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['方', 's', '']] }, char: '紡', zhuyin: 'ㄈㄤˇ', radical: '糸', strokes: 10, words: ['紡車', '紡織'], say: '紡，紡織的紡', cloze: '＿織', img: 'spinning-wheel.png', options: ['紡', '訪', '坊', '房'], clue: '這個字的左邊是糸字旁，右邊是「方」。', explain: '答案是「紡」；「訪」的左邊是言字旁，「坊」的左邊是土字旁，「房」的上面是戶。', parts: ['糸', '方'], story: '左邊是絲線，右邊的「方」念起來像這個字。把棉花或麻搓成線，就是「紡」。', sentence: '這個小鎮以前有很多紡織工廠。', build: { layout: 'lr', show: ['？', '方'], answer: '糸', options: ['糸', '言', '土', '戶'], clue: '想一想：搓成的是線，左邊放什麼部首？' } },
      { id: 'h-緯', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['韋', 's', '']] }, char: '緯', zhuyin: 'ㄨㄟˇ', radical: '糸', strokes: 15, words: ['經緯', '緯度'], say: '緯，緯度的緯', cloze: '＿度', img: 'warp-weft.png', options: ['緯', '偉', '圍', '違'], clue: '這個字的左邊是糸字旁，右邊是「韋」。', explain: '答案是「緯」；「偉」的左邊是人字旁，「圍」的外面是大口框，「違」的外面是辵字旁。', parts: ['糸', '韋'], story: '左邊是線，右邊的「韋」念起來像這個字。織布時橫的線叫「緯」，地圖上橫的線叫「緯線」。', sentence: '臺灣大約在北緯二十三度左右。', build: { layout: 'lr', show: ['？', '韋'], answer: '糸', options: ['糸', '亻', '囗', '辶'], clue: '想一想：織布時橫的是什麼？左邊放這個部首。' } },
      { id: 'h-纖', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['韱', 's', '']] }, char: '纖', zhuyin: 'ㄒㄧㄢ', radical: '糸', strokes: 23, words: ['纖纖裊裊', '纖細'], say: '纖，纖細的纖', cloze: '＿細', img: 'thin-wisps.png', options: ['纖', '殲', '籤', '懺'], clue: '這個字的左邊是糸字旁，右邊是「韱」。', explain: '答案是「纖」；「殲」的左邊是「歹」，「籤」的上面是竹字頭，「懺」的左邊是豎心旁。', parts: ['糸', '韱'], story: '左邊是線，右邊的「韱」念起來像這個字。像絲線一樣細細的，就是「纖細」。', sentence: '蝴蝶的腳又纖細又長。', build: { layout: 'lr', show: ['？', '韱'], answer: '糸', options: ['糸', '歹', '竹', '忄'], clue: '想一想：像什麼一樣細？左邊放這個部首。' } },
      { id: 'h-袖', combo: { layout: 'lr', parts: [['衤', 'm', '衣服'], ['由', 's', '']] }, char: '袖', zhuyin: 'ㄒㄧㄡˋ', radical: '衣', strokes: 10, words: ['袖珍', '衣袖'], say: '袖，衣袖的袖', cloze: '衣＿', img: 'tiny.png', options: ['袖', '抽', '油', '笛'], clue: '這個字的左邊是衣字旁，右邊是「由」。', explain: '答案是「袖」；「抽」的左邊是提手旁，「油」的左邊是三點水，「笛」的上面是竹字頭。', parts: ['衤', '由'], story: '左邊是衣服，右邊的「由」念起來有點像這個字。衣服套住手臂的地方，就是「袖子」。', sentence: '天冷了，他把衣袖往下拉。', build: { layout: 'lr', show: ['？', '由'], answer: '衤', options: ['衤', '扌', '氵', '竹'], clue: '想一想：套住手臂的是衣服的一部分，左邊放什麼部首？' } },
      { id: 'h-鋁', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['呂', 's', '']] }, char: '鋁', zhuyin: 'ㄌㄩˇ', radical: '金', strokes: 15, words: ['鋁製', '鋁罐'], say: '鋁，鋁罐的鋁', cloze: '＿罐', img: 'aluminum.png', options: ['鋁', '侶', '呂', '鉛'], clue: '這個字的左邊是金字旁，右邊是「呂」。', explain: '答案是「鋁」；「侶」的左邊是人字旁，「呂」的左邊沒有東西，「鉛」的右邊是「㕣」。', parts: ['金', '呂'], story: '左邊是金屬，右邊的「呂」念起來像這個字。一種又輕又亮的金屬，就是「鋁」。', sentence: '喝完的鋁罐要拿去回收。', build: { layout: 'lr', show: ['？', '呂'], answer: '金', options: ['金', '亻', '口', '木'], clue: '想一想：又輕又亮的是一種什麼材料？左邊放這個部首。' } },
      { id: 'h-廠', combo: { type: '形聲字', pict: '外面是「厂」，像山崖下的屋子；裡面的「敞」念起來像這個字。製造東西的大房子，就是這個字。' }, char: '廠', zhuyin: 'ㄔㄤˇ', radical: '广', strokes: 15, words: ['工廠', '廠商'], say: '廠，廠商的廠', cloze: '＿商', img: 'factory.png', options: ['廠', '敞', '場', '倘'], clue: '這個字的外面是广字頭，裡面是「敞」。', explain: '答案是「廠」；「敞」的外面沒有广，「場」的左邊是土字旁，「倘」的左邊是人字旁。', parts: ['广', '敞'], story: '外面像房子，裡面的「敞」念起來像這個字。很大、可以製造東西的房子，就是「工廠」。', sentence: '這家廠商做的玩具很安全。' },
      { id: 'h-孜', combo: { layout: 'lr', parts: [['子', 's', ''], ['攵', 'm', '手拿工具']] }, char: '孜', zhuyin: 'ㄗ', radical: '子', strokes: 7, words: ['喜孜孜', '孜孜不倦'], say: '孜，孜孜不倦的孜', cloze: '＿孜不倦', img: 'delighted.png', options: ['孜', '汝', '孩', '牧'], clue: '這個字的左邊是「子」，右邊是「攵」。', explain: '答案是「孜」；「汝」的左邊是三點水，「孩」的右邊是「亥」，「牧」的左邊是牛字旁。', parts: ['子', '攵'], story: '左邊的「子」念起來像這個字，右邊像手拿工具。很勤勞、不停的做，就是「孜孜不倦」。', sentence: '爺爺孜孜不倦的學電腦。', build: { layout: 'lr', show: ['？', '攵'], answer: '子', options: ['子', '氵', '牛', '女'], clue: '想一想：左邊放的是哪個部件，念起來和這個字一樣？' } },
      { id: 'h-逝', combo: { type: '形聲字', pict: '外面是走路的辵字旁，裡面的「折」念起來有點像這個字。走了就不回來，就是這個字。' }, char: '逝', zhuyin: 'ㄕˋ', radical: '辵', strokes: 11, words: ['飛逝', '消逝'], say: '逝，消逝的逝', cloze: '消＿', img: 'time-flies.png', options: ['逝', '誓', '折', '哲'], clue: '這個字的外面是辵字旁，裡面是「折」。', explain: '答案是「逝」；「誓」的下面是言，「折」的外面沒有辵字旁，「哲」的下面是口。', parts: ['辶', '折'], story: '辵字旁和走路有關，「折」念起來有點像這個字。走了就不再回來，就是「消逝」。', sentence: '天邊的彩虹慢慢消逝了。' }
    ],
    vocab: [
      { id: 'v-碧葉扶疏', cloze: true, clozeOptions: ['碧葉扶疏', '光禿禿', '寸草不生', '黃沙滾滾'], word: '碧葉扶疏', meaning: '綠色的枝條長得茂密、高低錯落。', example: '公園裡的大樹＿＿＿＿，好涼快。', img: 'lush-leaves.png', options: ['碧葉扶疏', '工廠', '飛逝', '袖珍'] },
      { id: 'v-鳳凰木', cloze: true, clozeOptions: ['鳳凰木', '仙人掌', '小草', '竹子'], word: '鳳凰木', meaning: '夏天開滿紅花的大樹。', example: '畢業季，校園裡的＿＿＿開滿紅花。', img: 'flame-tree.png', options: ['鳳凰木', '綠蔭', '喜孜孜', '經緯'] },
      { id: 'v-幾株', cloze: true, clozeOptions: ['幾株', '幾隻', '幾本', '幾輛'], word: '幾株', meaning: '一些棵植物。', example: '花盆裡種了＿＿小番茄。', img: 'a-few-plants.png', options: ['幾株', '山巔', '簇擁', '鋁製'] },
      { id: 'v-燦燦然', cloze: true, clozeOptions: ['燦燦然', '灰暗的', '黑漆漆', '霧濛濛'], word: '燦燦然', meaning: '閃閃發亮、很耀眼的樣子。', example: '陽光下，金色的稻穗＿＿＿發亮。', img: 'shining.png', options: ['燦燦然', '紡車', '悠閒', '入口即化'] },
      { id: 'v-蓬鬆若雲', cloze: true, clozeOptions: ['蓬鬆若雲', '硬如石頭', '又扁又平', '冷冰冰'], word: '蓬鬆若雲', meaning: '膨膨軟軟，好像天上的棉絮。', example: '剛曬好的棉被＿＿＿＿。', img: 'fluffy.png', options: ['蓬鬆若雲', '幾株', '戀戀不捨', '工廠'] },
      { id: 'v-山巔', cloze: true, clozeOptions: ['山巔', '山腳', '河底', '地下室'], word: '山巔', meaning: '最高的頂端。', example: '登山隊終於爬上了＿＿。', img: 'mountain-top.png', options: ['山巔', '袖珍', '燦燦然', '綠蔭'] },
      { id: 'v-戀戀不捨', cloze: true, clozeOptions: ['戀戀不捨', '頭也不回', '急著離開', '毫不在乎'], word: '戀戀不捨', meaning: '很喜歡，一直想留在那裡，離開時好難過。', example: '要離開奶奶家時，我＿＿＿＿的揮手。', img: 'reluctant.png', options: ['戀戀不捨', '鋁製', '鳳凰木', '經緯'] },
      { id: 'v-綠蔭', cloze: true, clozeOptions: ['綠蔭', '烈日', '沙漠', '水泥地'], word: '綠蔭', meaning: '樹葉遮住陽光形成的涼快影子。', example: '我們在＿＿下野餐。', img: 'shade.png', options: ['綠蔭', '飛逝', '蓬鬆若雲', '簇擁'] },
      { id: 'v-紡車', cloze: true, clozeOptions: ['紡車', '腳踏車', '電視', '冰箱'], word: '紡車', meaning: '把棉花變成線的機器。', example: '古時候的婦女用＿＿把棉花變成線。', img: 'spinning-wheel.png', options: ['紡車', '喜孜孜', '山巔', '入口即化'] },
      { id: 'v-經緯', cloze: true, clozeOptions: ['經緯', '顏色', '香味', '聲音'], word: '經緯', meaning: '織布時直的線和橫的線。', example: '布是由一條條＿＿交錯織成的。', img: 'warp-weft.png', options: ['經緯', '悠閒', '幾株', '碧葉扶疏'] },
      { id: 'v-纖纖裊裊', cloze: true, clozeOptions: ['纖纖裊裊', '粗粗厚厚', '硬梆梆', '沉甸甸'], word: '纖纖裊裊', meaning: '又細又輕、慢慢飄動的樣子。', example: '香爐冒出＿＿＿＿的白煙。', img: 'thin-wisps.png', options: ['纖纖裊裊', '工廠', '戀戀不捨', '燦燦然'] },
      { id: 'v-詩意盎然', cloze: true, clozeOptions: ['詩意盎然', '枯燥乏味', '亂七八糟', '平淡無奇'], word: '詩意盎然', meaning: '充滿美好、令人陶醉的感覺。', example: '月光灑在湖上，畫面＿＿＿＿。', img: 'poetic.png', options: ['詩意盎然', '鋁製', '綠蔭', '飛逝'] },
      { id: 'v-袖珍', cloze: true, clozeOptions: ['袖珍', '巨大', '龐大', '超大'], word: '袖珍', meaning: '小小的、可以放進口袋的。', example: '他買了一本＿＿字典帶在身上。', img: 'tiny.png', options: ['袖珍', '簇擁', '鳳凰木', '經緯'] },
      { id: 'v-鋁製', cloze: true, clozeOptions: ['鋁製', '紙做', '木頭做', '布做'], word: '鋁製', meaning: '用一種輕輕亮亮的金屬做成的。', example: '這個＿＿的便當盒很輕。', img: 'aluminum.png', options: ['鋁製', '悠閒', '纖纖裊裊', '山巔'] },
      { id: 'v-工廠', cloze: true, clozeOptions: ['工廠', '公園', '海灘', '森林'], word: '工廠', meaning: '製造東西的地方。', example: '爸爸在做腳踏車的＿＿上班。', img: 'factory.png', options: ['工廠', '幾株', '詩意盎然', '紡車'] },
      { id: 'v-悠閒', cloze: true, clozeOptions: ['悠閒', '忙碌', '慌張', '緊張'], word: '悠閒', meaning: '輕鬆自在，不忙。', example: '週末，爺爺＿＿的在公園下棋。', img: 'leisurely.png', options: ['悠閒', '袖珍', '碧葉扶疏', '蓬鬆若雲'] },
      { id: 'v-喜孜孜', cloze: true, clozeOptions: ['喜孜孜', '哭啼啼', '氣呼呼', '慘兮兮'], word: '喜孜孜', meaning: '心裡很高興的樣子。', example: '拿到獎狀，弟弟＿＿＿的跑回家。', img: 'delighted.png', options: ['喜孜孜', '經緯', '燦燦然', '工廠'] },
      { id: 'v-簇擁', cloze: true, clozeOptions: ['簇擁', '躲開', '遠離', '趕走'], word: '簇擁', meaning: '很多人緊緊圍著。', example: '歌星一出現，粉絲就＿＿上去。', img: 'crowd-around.png', options: ['簇擁', '紡車', '鳳凰木', '入口即化'] },
      { id: 'v-入口即化', cloze: true, clozeOptions: ['入口即化', '硬得咬不動', '很難吞下', '又乾又硬'], word: '入口即化', meaning: '一放進嘴裡就融掉。', example: '這塊蛋糕好軟，＿＿＿＿。', img: 'melt.png', options: ['入口即化', '詩意盎然', '幾株', '綠蔭'] },
      { id: 'v-飛逝', cloze: true, clozeOptions: ['飛逝', '停止', '暫停', '倒轉'], word: '飛逝', meaning: '時間很快的過去。', example: '時光＿＿，轉眼我就要畢業了。', img: 'time-flies.png', options: ['飛逝', '纖纖裊裊', '山巔', '悠閒'] }
    ],
    charwords: [
      { id: 'cw-碧', char: '碧', img: 'cw-green-field.png', charMeaning: '青綠色。', word: '碧綠', meaning: '青綠色，像翠玉一樣。', example: '雨後的稻田一片＿＿。', options: ['碧綠', '疏忽', '巔峰', '紡織'] },
      { id: 'cw-疏', char: '疏', img: 'cw-forgot-homework.png', charMeaning: '不仔細。', word: '疏忽', meaning: '不小心、沒注意到。', example: '一時＿＿，他忘了帶作業。', options: ['疏忽', '鳳凰', '留戀', '緯度'] },
      { id: 'cw-凰', char: '凰', img: 'cw-phoenix.png', charMeaning: '傳說中的神鳥。', word: '鳳凰', meaning: '傳說中羽毛五彩的神鳥。', example: '畫裡的＿＿有五彩的羽毛。', options: ['鳳凰', '植株', '樹蔭', '纖細'] },
      { id: 'cw-株', char: '株', img: 'cw-flower-pot.png', charMeaning: '一棵植物。', word: '植株', meaning: '一棵一棵的植物。', example: '這株＿＿長出了三朵花。', options: ['植株', '衣袖', '鋁罐', '碧綠'] },
      { id: 'cw-巔', char: '巔', img: 'cw-champion.png', charMeaning: '最高處。', word: '巔峰', meaning: '最高、最好的時候。', example: '這位選手正處在人生的＿＿。', options: ['巔峰', '廠商', '消逝', '疏忽'] },
      { id: 'cw-戀', char: '戀', img: 'cw-graduation.png', charMeaning: '捨不得。', word: '留戀', meaning: '捨不得離開。', example: '要畢業了，大家都很＿＿這個校園。', options: ['留戀', '紡織', '鳳凰', '植株'] },
      { id: 'cw-蔭', char: '蔭', img: 'cw-tree-shade.png', charMeaning: '樹的影子。', word: '樹蔭', meaning: '樹葉遮住陽光的影子。', example: '我們坐在＿＿下乘涼。', options: ['樹蔭', '緯度', '巔峰', '衣袖'] },
      { id: 'cw-紡', char: '紡', img: 'cw-textile.png', charMeaning: '把纖維搓成線。', word: '紡織', meaning: '把線做成布。', example: '這個小鎮以前有很多＿＿工廠。', options: ['紡織', '鋁罐', '留戀', '碧綠'] },
      { id: 'cw-緯', char: '緯', img: 'cw-globe.png', charMeaning: '橫的線。', word: '緯度', meaning: '地球上表示南北位置的度數。', example: '臺灣大約在北＿＿二十三度左右。', options: ['緯度', '樹蔭', '廠商', '疏忽'] },
      { id: 'cw-纖', char: '纖', img: 'cw-butterfly-legs.png', charMeaning: '細小。', word: '纖細', meaning: '又細又小。', example: '蝴蝶的腳又＿＿又長。', options: ['纖細', '消逝', '植株', '鳳凰'] },
      { id: 'cw-袖', char: '袖', img: 'cw-sleeve.png', charMeaning: '衣服套手臂的部分。', word: '衣袖', meaning: '衣服的袖子。', example: '天冷了，他把＿＿往下拉。', options: ['衣袖', '巔峰', '紡織', '孜孜不倦'] },
      { id: 'cw-鋁', char: '鋁', img: 'cw-recycle-can.png', charMeaning: '一種輕金屬。', word: '鋁罐', meaning: '用鋁做的飲料罐。', example: '喝完的＿＿要拿去回收。', options: ['鋁罐', '留戀', '緯度', '碧綠'] },
      { id: 'cw-廠', char: '廠', img: 'cw-toy-maker.png', charMeaning: '製造東西的地方。', word: '廠商', meaning: '開工廠或做生意的公司。', example: '這家＿＿做的玩具很安全。', options: ['廠商', '纖細', '樹蔭', '疏忽'] },
      { id: 'cw-孜', char: '孜', img: 'cw-grandpa-pc.png', charMeaning: '勤勞不停。', word: '孜孜不倦', meaning: '很勤勞，一點也不覺得累。', example: '爺爺＿＿＿＿的學電腦。', options: ['孜孜不倦', '衣袖', '鳳凰', '巔峰'] },
      { id: 'cw-逝', char: '逝', img: 'cw-rainbow-fade.png', charMeaning: '過去、消失。', word: '消逝', meaning: '慢慢不見了。', example: '天邊的彩虹慢慢＿＿了。', options: ['消逝', '鋁罐', '植株', '紡織'] }
    ],
    idioms: [
      { id: 'i-守株待兔', situationImg: 'id-wait-rabbit.png',
        anim: {
          fix: { s: { 3: [['mv', 'man', [50, 76, 1200]]] } },
          bg: 'farm', a: { man: ['👨‍🌾', 30, 60, 14], tree: ['🌳', 65, 52, 16], rab: ['🐇', 85, 66, 10] },
          s: [['一隻兔子跑來，撞到樹昏倒了。', [['in', 'tree'], ['mv', 'rab', 68, 66], ['shake', 'rab']]],
            ['農夫撿到兔子，好開心。', [['in', 'man'], ['jump', 'man'], ['out', 'rab']]],
            ['從此他天天守在樹下等兔子，不再種田。', [['bow', 'man']]]] },
        idiom: '守株待兔', char: '株', meaning: '守在樹樁旁邊等兔子撞上來，比喻不努力，只想靠運氣。', example: '想考好成績就要用功，不能守株待兔。', situation: '農夫撿到一隻撞樹昏倒的兔子，從此天天守在樹下等，不再種田。',
        fill: { options: ['他不練習，只等著好運氣，真是＿＿＿＿。', '她每天認真練琴，靠自己的努力，不是＿＿＿＿。'], clue: '提示：哪一句是說不努力、只想靠運氣？', explain: '第一句用得對：不練習只等好運。第二句靠自己努力，正好相反。' } },
      { id: 'i-碧海藍天', situationImg: 'id-blue-beach.png',
        anim: {
          fix: { a: { k2: ['👧', 18, 65, 13], k3: ['👦', 52, 65, 13] }, s: { 3: [['jump', 'kid'], ['jump', 'k2'], ['jump', 'k3']] } },
          bg: 'sea', a: { sun: ['☀️', 80, 20, 12], kid: ['🧒', 35, 65, 12], wave: ['🌊', 60, 70, 13] },
          s: [['暑假，我們來到海邊。', [['in', 'kid'], ['pop', 'sun']]],
            ['藍藍的天，綠綠的海，一望無際。', [['pop', 'wave'], ['wig', 'wave']]],
            ['大家看得好開心。', [['jump', 'kid']]]] },
        idiom: '碧海藍天', char: '碧', meaning: '青綠的大海和蔚藍的天空，形容海邊的美景。', example: '墾丁的碧海藍天，吸引很多遊客。', situation: '暑假我們到海邊，看到藍藍的天和綠綠的海，大家好開心。',
        fill: { options: ['澎湖的＿＿＿＿，美得像一幅畫。', '那天烏雲密布、海浪又黑又大，完全看不到＿＿＿＿。'], clue: '提示：哪一句是說海邊天氣好、景色美？', explain: '第一句用得對：澎湖海天很美。第二句烏雲密布，正好相反。' } },
      { id: 'i-綠樹成蔭', situationImg: 'id-shady-road.png',
        anim: { bg: 'park', a: { t1: ['🌳', 25, 50, 15], t2: ['🌳', 50, 50, 15], t3: ['🌳', 75, 50, 15], kid: ['🚶', 15, 68, 11] },
          s: [['路的兩旁種滿了大樹。', [['in', 't1'], ['in', 't2'], ['in', 't3']]],
            ['樹葉長得又密又綠，遮住太陽。', [['wig', 't2']]],
            ['走在樹下好涼快。', [['mv', 'kid', 85, 68]]]] },
        idiom: '綠樹成蔭', char: '蔭', meaning: '綠色的樹長得茂密，遮出一大片樹蔭。', example: '這條街綠樹成蔭，夏天走起來很涼快。', situation: '路的兩旁種滿了大樹，樹葉又密又綠，走在樹下好涼快。',
        fill: { options: ['校園裡＿＿＿＿，下課大家都在樹下玩。', '這片空地一棵樹也沒有，完全不是＿＿＿＿。'], clue: '提示：哪一句是說樹多又茂密？', explain: '第一句用得對：校園樹多可以乘涼。第二句一棵樹也沒有，正好相反。' } },
      { id: 'i-袖手旁觀', situationImg: 'id-just-watch.png',
        anim: { bg: 'school', a: { a: ['🧒', 25, 62, 12], b: ['👦', 70, 62, 12], box: ['📦', 40, 66, 11] },
          s: [['同學搬了好重的箱子，搬不動。', [['in', 'a'], ['pop', 'box'], ['shake', 'a']]],
            ['旁邊的男孩把手藏在袖子裡，只在一旁看。', [['in', 'b']]],
            ['一點也不肯幫忙。', [['wig', 'b']]]] },
        idiom: '袖手旁觀', char: '袖', meaning: '把手放在袖子裡，在旁邊看，比喻不肯幫忙。', example: '看到別人需要幫忙，不能袖手旁觀。', situation: '同學搬不動重箱子，旁邊的男孩只在一旁看，一點也不肯幫忙。',
        fill: { options: ['大家都在打掃，他卻＿＿＿＿。', '看到奶奶跌倒，他馬上去扶，沒有＿＿＿＿。'], clue: '提示：哪一句是說只在一旁看、不幫忙？', explain: '第一句用得對：他不幫忙打掃。第二句馬上去扶，正好相反。' } },
      { id: 'i-百密一疏', situationImg: 'id-forgot-one.png',
        anim: {
          fix: { a: { tk: ['🎫', 76, 34, 9] }, s: { 3: [['in', 'tk'], ['shake', 'tk'], ['shake', 'kid']] } },
          bg: 'home', a: { kid: ['🧒', 35, 60, 14], bag: ['🎒', 60, 64, 11], q: ['❗', 50, 38, 10] },
          s: [['哥哥把旅行的東西準備得好齊全。', [['in', 'kid'], ['pop', 'bag']]],
            ['衣服、水壺、帽子都帶了。', [['spin', 'bag']]],
            ['到了車站才發現，忘了帶車票！', [['pop', 'q'], ['shake', 'kid']]]] },
        idiom: '百密一疏', char: '疏', meaning: '考慮得很周到，還是會有一點沒想到的地方。', example: '他的報告寫得很好，可惜百密一疏，忘了寫名字。', situation: '哥哥把旅行的東西準備得好齊全，到了車站才發現忘了帶車票。',
        fill: { options: ['她每題都檢查了，可惜＿＿＿＿，漏看了最後一題。', '他什麼都沒準備就出門，不能說是＿＿＿＿。'], clue: '提示：哪一句是說準備得很周到，卻漏了一點？', explain: '第一句用得對：檢查很仔細，只漏了一題。第二句什麼都沒準備，不是周到。' } },
      { id: 'i-稍縱即逝', situationImg: 'id-shooting-star.png',
        anim: { bg: 'night', a: { star: ['🌠', 20, 20, 12], kid: ['🧒', 50, 66, 12], q: ['😮', 50, 45, 10] },
          s: [['晚上，我們在院子看星星。', [['in', 'kid']]],
            ['一顆流星劃過天空。', [['pop', 'star'], ['mv', 'star', 85, 35]]],
            ['才一眨眼，它就不見了。', [['out', 'star'], ['pop', 'q']]]] },
        idiom: '稍縱即逝', char: '逝', meaning: '稍微一放鬆，就消失不見，形容時間或機會很快就過去。', example: '好機會稍縱即逝，要好好把握。', situation: '晚上看星星時，一顆流星劃過天空，才一眨眼就不見了。',
        fill: { options: ['彩虹的美麗＿＿＿＿，要趕快拍下來。', '這座山已經在這裡好幾萬年了，一點也不＿＿＿＿。'], clue: '提示：哪一句是說很快就消失？', explain: '第一句用得對：彩虹很快就不見了。第二句山一直都在，正好相反。' } }
    ],
    fix: [
      { id: 'fx-碧', char: '碧', wrong: '壁', sentence: '湖水碧藍，像一塊寶石。', options: ['碧', '壁', '璧'], clue: '這裡是說青綠的顏色，想一想，哪一個字的下面是石？', explain: '要改成「碧」。青綠色是「碧」；「壁」是牆壁的壁。' },
      { id: 'fx-疏', char: '疏', wrong: '蔬', sentence: '這次考試我太粗心大意，疏漏了好幾題。', options: ['疏', '蔬', '梳'], clue: '這裡是說沒注意到，想一想，哪一個字的左邊沒有草字頭？', explain: '要改成「疏」。沒注意到而漏掉是「疏漏」；「蔬」是蔬菜的蔬。' },
      { id: 'fx-凰', char: '凰', wrong: '皇', sentence: '傳說中的鳳凰會浴火重生。', options: ['凰', '皇', '煌'], clue: '這裡是說神鳥，想一想，哪一個字的外面是「几」？', explain: '要改成「凰」。神鳥是「鳳凰」；「皇」是皇帝的皇。' },
      { id: 'fx-株', char: '株', wrong: '珠', sentence: '院子裡種了一株桂花。', options: ['株', '珠', '朱'], clue: '這裡是說數植物，想一想，哪一個字的左邊是木字旁？', explain: '要改成「株」。數植物用「株」；「珠」是珍珠的珠。' },
      { id: 'fx-巔', char: '巔', wrong: '顛', sentence: '白雪覆蓋了山巔。', options: ['巔', '顛', '鎮'], clue: '這裡是說山頂，想一想，哪一個字的上面是山？', explain: '要改成「巔」。山的頂端是「山巔」；「顛」是顛倒的顛。' },
      { id: 'fx-戀', char: '戀', wrong: '變', sentence: '他很戀家，不想出遠門。', options: ['戀', '變', '彎'], clue: '這裡是說捨不得離開家，想一想，哪一個字的下面是心？', explain: '要改成「戀」。捨不得離開家是「戀家」；「變」是改變的變。' },
      { id: 'fx-蔭', char: '蔭', wrong: '陰', sentence: '大榕樹為我們遮蔭。', options: ['蔭', '陰', '隱'], clue: '這裡是說樹遮住陽光，想一想，哪一個字的上面是草字頭？', explain: '要改成「蔭」。樹遮住陽光是「遮蔭」；「陰」是陰天的陰。' },
      { id: 'fx-紡', char: '紡', wrong: '訪', sentence: '奶奶年輕時在紡紗廠工作。', options: ['紡', '訪', '坊'], clue: '這裡是說把棉花搓成線，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「紡」。把棉花搓成紗是「紡紗」；「訪」是拜訪的訪。' },
      { id: 'fx-緯', char: '緯', wrong: '偉', sentence: '地球儀上畫著一條條緯線。', options: ['緯', '偉', '圍'], clue: '這裡是說地圖上橫的線，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「緯」。地圖上橫的線是「緯線」；「偉」是偉大的偉。' },
      { id: 'fx-纖', char: '纖', wrong: '籤', sentence: '多吃蔬菜可以補充纖維。', options: ['纖', '籤', '殲'], clue: '這裡是說食物裡細細的成分，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「纖」。食物裡細細的成分是「纖維」；「籤」是抽籤的籤。' },
      { id: 'fx-袖', char: '袖', wrong: '抽', sentence: '夏天穿短袖比較涼快。', options: ['袖', '抽', '油'], clue: '這裡是說衣服的一部分，想一想，哪一個字的左邊是衣字旁？', explain: '要改成「袖」。袖子短的衣服是「短袖」；「抽」是抽屜的抽。' },
      { id: 'fx-鋁', char: '鋁', wrong: '侶', sentence: '媽媽用鋁箔紙包住烤地瓜。', options: ['鋁', '侶', '呂'], clue: '這裡是說一種金屬做的紙，想一想，哪一個字的左邊是金字旁？', explain: '要改成「鋁」。薄薄的金屬紙是「鋁箔紙」；「侶」是伴侶的侶。' },
      { id: 'fx-廠', char: '廠', wrong: '場', sentence: '這座汽車廠每天生產很多車。', options: ['廠', '場', '敞'], clue: '這裡是說製造東西的地方，想一想，哪一個字的外面是广？', explain: '要改成「廠」。製造汽車的地方是「汽車廠」；「場」是操場的場。' },
      { id: 'fx-孜', char: '孜', wrong: '汝', sentence: '烤肉撒上孜然粉好香。', options: ['孜', '汝', '孩'], clue: '這裡是說一種香料，想一想，哪一個字的右邊是「攵」？', explain: '要改成「孜」。烤肉用的香料是「孜然」；「汝」是古文的「你」。' },
      { id: 'fx-逝', char: '逝', wrong: '誓', sentence: '時間一去不回，要把握光陰，莫讓它白白流逝。', options: ['逝', '誓', '折'], clue: '這裡是說過去、不再回來，想一想，哪一個字的外面是辵字旁？', explain: '要改成「逝」。過去了不回來是「流逝」；「誓」是發誓的誓。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿綠」是像翠玉一樣的青綠色。', sentence: '山谷裡的溪水一片＿綠。', frame: '＿綠', options: ['碧', '壁'], answer: '碧', clue: '提示：這個字的下面是石。', explain: '答案是「碧」；「壁」是牆壁的壁，下面是土。' },
      { id: 's2', meaning: '「牆＿」是房子四周的牆。', sentence: '教室的牆＿掛著地圖。', frame: '牆＿', options: ['壁', '碧'], answer: '壁', clue: '提示：這個字的下面是土。', explain: '答案是「壁」；「碧」是碧綠的碧，下面是石。' },
      { id: 's3', meaning: '「＿忽」是不小心、沒注意到。', sentence: '一時＿忽，我坐過了站。', frame: '＿忽', options: ['疏', '蔬'], answer: '疏', clue: '提示：這個字的上面沒有草字頭。', explain: '答案是「疏」；「蔬」是蔬菜的蔬，上面是草字頭。' },
      { id: 's4', meaning: '「＿菜」是可以吃的青菜。', sentence: '多吃＿菜對身體好。', frame: '＿菜', options: ['蔬', '疏'], answer: '蔬', clue: '提示：這個字的上面是草字頭。', explain: '答案是「蔬」；「疏」是疏忽的疏，上面沒有草字頭。' },
      { id: 's5', meaning: '「樹＿」是樹葉遮出的影子。', sentence: '小狗躺在樹＿下睡覺。', frame: '樹＿', options: ['蔭', '陰'], answer: '蔭', clue: '提示：這個字的上面是草字頭。', explain: '答案是「蔭」；「陰」是陰天的陰，上面沒有草字頭。' },
      { id: 's6', meaning: '「＿天」是雲很多、看不到太陽的天氣。', sentence: '今天是＿天，沒有太陽。', frame: '＿天', options: ['陰', '蔭'], answer: '陰', clue: '提示：這個字的上面沒有草字頭。', explain: '答案是「陰」；「蔭」是樹蔭的蔭，上面是草字頭。' },
      { id: 's7', meaning: '「＿織」是把線做成布。', sentence: '這座城市以＿織業出名。', frame: '＿織', options: ['紡', '訪'], answer: '紡', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「紡」；「訪」是拜訪的訪，左邊是言字旁。' },
      { id: 's8', meaning: '「拜＿」是去看望別人。', sentence: '週末我們去拜＿外婆。', frame: '拜＿', options: ['訪', '紡'], answer: '訪', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「訪」；「紡」是紡織的紡，左邊是糸字旁。' },
      { id: 's9', meaning: '「＿度」是地球上表示南北位置的度數。', sentence: '越往北走，＿度越高。', frame: '＿度', options: ['緯', '偉'], answer: '緯', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「緯」；「偉」是偉大的偉，左邊是人字旁。' },
      { id: 's10', meaning: '「＿大」是很了不起。', sentence: '媽媽的愛很＿大。', frame: '＿大', options: ['偉', '緯'], answer: '偉', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「偉」；「緯」是緯度的緯，左邊是糸字旁。' },
      { id: 's11', meaning: '「衣＿」是衣服套住手臂的部分。', sentence: '他用衣＿擦擦汗。', frame: '衣＿', options: ['袖', '抽'], answer: '袖', clue: '提示：這個字的左邊是衣字旁。', explain: '答案是「袖」；「抽」是抽屜的抽，左邊是提手旁。' },
      { id: 's12', meaning: '「＿屜」是桌子裡可以拉出來的格子。', sentence: '鉛筆放在書桌的＿屜裡。', frame: '＿屜', options: ['抽', '袖'], answer: '抽', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「抽」；「袖」是衣袖的袖，左邊是衣字旁。' }
    ],
    listen: [
      { id: 'l1', text: '夏天開滿紅花的大樹。', answer: 0, options: [{ text: '鳳凰木', img: 'flame-tree.png' }, { text: '綠蔭', img: 'shade.png' }, { text: '幾株', img: 'a-few-plants.png' }, { text: '碧葉扶疏', img: 'lush-leaves.png' }] },
      { id: 'l2', text: '最高的頂端。', answer: 0, options: [{ text: '山巔', img: 'mountain-top.png' }, { text: '工廠', img: 'factory.png' }, { text: '經緯', img: 'warp-weft.png' }, { text: '袖珍', img: 'tiny.png' }] },
      { id: 'l3', text: '把棉花變成線的機器。', answer: 0, options: [{ text: '紡車', img: 'spinning-wheel.png' }, { text: '工廠', img: 'factory.png' }, { text: '鋁製', img: 'aluminum.png' }, { text: '經緯', img: 'warp-weft.png' }] },
      { id: 'l4', text: '小小的、可以放進口袋的。', answer: 0, options: [{ text: '袖珍', img: 'tiny.png' }, { text: '幾株', img: 'a-few-plants.png' }, { text: '飛逝', img: 'time-flies.png' }, { text: '悠閒', img: 'leisurely.png' }] },
      { id: 'l5', text: '輕鬆自在，不忙。', answer: 0, options: [{ text: '悠閒', img: 'leisurely.png' }, { text: '簇擁', img: 'crowd-around.png' }, { text: '喜孜孜', img: 'delighted.png' }, { text: '燦燦然', img: 'shining.png' }] },
      { id: 'l6', text: '很多人緊緊圍著。', answer: 0, options: [{ text: '簇擁', img: 'crowd-around.png' }, { text: '戀戀不捨', img: 'reluctant.png' }, { text: '入口即化', img: 'melt.png' }, { text: '山巔', img: 'mountain-top.png' }] },
      { id: 'l7', text: '一放進嘴裡就融掉。', answer: 0, options: [{ text: '入口即化', img: 'melt.png' }, { text: '蓬鬆若雲', img: 'fluffy.png' }, { text: '纖纖裊裊', img: 'thin-wisps.png' }, { text: '詩意盎然', img: 'poetic.png' }] },
      { id: 'l8', text: '時間很快的過去。', answer: 0, options: [{ text: '飛逝', img: 'time-flies.png' }, { text: '悠閒', img: 'leisurely.png' }, { text: '綠蔭', img: 'shade.png' }, { text: '鋁製', img: 'aluminum.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '後面接的話' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＡＢＢ（課文的「涼涼翠翠」） */
      intro: { example: '涼涼翠翠的鳳凰樹', img: 'ph-cool-tree.png',
        parts: [{ text: '涼涼翠翠', role: '樣子' }, { text: '的鳳凰樹', role: '後面接的話' }],
        explain: '把兩個字都重複一次，變成「ＡＡＢＢ」，讀起來更生動好聽。' },
      pick: [
        { id: 'ph1', img: 'ph-kids-run.png', before: '孩子們', join: '', noun: '的衝出家門', ask: '孩子們怎麼樣衝出家門', look: '再看看圖片，孩子們笑著跑出來。', options: ['高高興興', '哭哭啼啼', '冷冷清清', '慢慢吞吞'], clue: '提示：孩子們都在笑。', explain: '答案是「高高興興」，是「孩子們高高興興的衝出家門」。' },
        { id: 'ph2', img: 'ph-cool-tree.png', before: '鳳凰樹下', join: '', noun: '的很舒服', ask: '鳳凰樹下怎麼樣', look: '再看看圖片，大樹遮住太陽，有人在樹下乘涼。', options: ['涼涼爽爽', '熱熱鬧鬧', '吵吵鬧鬧', '髒髒亂亂'], clue: '提示：樹下沒有太陽曬。', explain: '答案是「涼涼爽爽」，是「鳳凰樹下涼涼爽爽的很舒服」。' },
        { id: 'ph3', img: 'ph-library.png', before: '圖書館裡', join: '', noun: '的沒有聲音', ask: '圖書館裡怎麼樣', look: '再看看圖片，大家都低頭看書。', options: ['安安靜靜', '吵吵鬧鬧', '熱熱鬧鬧', '匆匆忙忙'], clue: '提示：大家都不說話。', explain: '答案是「安安靜靜」，是「圖書館裡安安靜靜的沒有聲音」。' },
        { id: 'ph4', img: 'ph-tidy-room.png', before: '房間整理得', join: '', noun: '的好舒服', ask: '房間整理得怎麼樣', look: '再看看圖片，床鋪整齊，地上一點垃圾也沒有。', options: ['乾乾淨淨', '髒髒亂亂', '吵吵鬧鬧', '哭哭啼啼'], clue: '提示：地上一點垃圾也沒有。', explain: '答案是「乾乾淨淨」，是「房間整理得乾乾淨淨的好舒服」。' },
        { id: 'ph5', img: 'ph-rush-school.png', before: '上學前大家', join: '', noun: '的出門', ask: '上學前大家怎麼樣出門', look: '再看看圖片，大家一邊穿鞋一邊看時鐘。', options: ['匆匆忙忙', '安安靜靜', '涼涼爽爽', '乾乾淨淨'], clue: '提示：快遲到了。', explain: '答案是「匆匆忙忙」，是「上學前大家匆匆忙忙的出門」。' },
        { id: 'ph6', img: 'ph-night-market.png', before: '夜市裡', join: '', noun: '的擠滿人', ask: '夜市裡怎麼樣', look: '再看看圖片，攤位燈火通明，人來人往。', options: ['熱熱鬧鬧', '冷冷清清', '安安靜靜', '乾乾淨淨'], clue: '提示：到處都是人。', explain: '答案是「熱熱鬧鬧」，是「夜市裡熱熱鬧鬧的擠滿人」。' }
      ],
      say: [],
      /* 第二個短語：一Ａ一Ａ（課文的「一朵一朵」、「一根一根」） */
      phrase2: {
        intro: { example: '一朵一朵', img: 'pq-cotton-candy.png',
          parts: [{ text: '一朵', role: '數量' }, { text: '一朵', role: '再一次' }],
          explain: '把「一＋量詞」說兩次，表示一個接一個、數量很多。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-cotton-candy.png', before: '老人賣起', join: '', noun: '的棉花糖', ask: '棉花糖怎麼數', look: '再看看圖片，白白的棉花糖像雲朵。', options: ['一朵一朵', '一隻一隻', '一條一條', '一輛一輛'], clue: '提示：棉花糖像雲，雲要怎麼數？', explain: '答案是「一朵一朵」，完整的短語是「一朵一朵的棉花糖」。' },
          { id: 'p2-pq2', img: 'pq-ants.png', before: '地上爬著', join: '', noun: '的螞蟻', ask: '螞蟻怎麼數', look: '再看看圖片，螞蟻排成一排。', options: ['一隻一隻', '一朵一朵', '一本一本', '一片一片'], clue: '提示：小動物要怎麼數？', explain: '答案是「一隻一隻」，完整的短語是「一隻一隻的螞蟻」。' },
          { id: 'p2-pq3', img: 'pq-bookshelf.png', before: '書架上排著', join: '', noun: '的故事書', ask: '書怎麼數', look: '再看看圖片，書排得整整齊齊。', options: ['一本一本', '一隻一隻', '一朵一朵', '一條一條'], clue: '提示：書要怎麼數？', explain: '答案是「一本一本」，完整的短語是「一本一本的故事書」。' },
          { id: 'p2-pq4', img: 'pq-fish.png', before: '河裡游著', join: '', noun: '的小魚', ask: '魚怎麼數', look: '再看看圖片，長長的小魚在水裡游。', options: ['一條一條', '一本一本', '一朵一朵', '一輛一輛'], clue: '提示：魚要怎麼數？', explain: '答案是「一條一條」，完整的短語是「一條一條的小魚」。' },
          { id: 'p2-pq5', img: 'pq-buses.png', before: '路上開過', join: '', noun: '的公車', ask: '車子怎麼數', look: '再看看圖片，公車一臺接一臺開過。', options: ['一輛一輛', '一條一條', '一隻一隻', '一片一片'], clue: '提示：車子要怎麼數？', explain: '答案是「一輛一輛」，完整的短語是「一輛一輛的公車」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-cotton-candy.png', parts: ['一朵', '一朵'] },
          { id: 'pq2', img: 'pq-ants.png', parts: ['一隻', '一隻'] },
          { id: 'pq3', img: 'pq-bookshelf.png', parts: ['一本', '一本'] },
          { id: 'pq4', img: 'pq-fish.png', parts: ['一條', '一條'] },
          { id: 'pq5', img: 'pq-buses.png', parts: ['一輛', '一輛'] }
        ]
      },
      words: [
        { word: '戀戀不捨', meaning: '很喜歡，一直想留在那裡，離開時好難過。', img: 'reluctant.png' },
        { word: '入口即化', meaning: '一放進嘴裡就融掉。', img: 'melt.png' }
      ],
      choose: [
        { id: 'pw1', word: '戀戀不捨', options: ['畢業典禮後，大家戀戀不捨的和老師道別。', '他戀戀不捨的趕快跑回家。'], clue: '提示：想一想，「戀戀不捨」是不是捨不得離開？', explain: '第一句用得對：捨不得和老師分開。趕快跑回家就不是捨不得。' },
        { id: 'pw2', word: '入口即化', options: ['這塊冰淇淋入口即化，好好吃。', '這塊石頭入口即化。'], clue: '提示：想一想，什麼東西放進嘴裡會馬上融掉？', explain: '第一句用得對：冰淇淋會融化。石頭不能吃。' }
      ],
      make: [
        { id: 'pm1', word: '戀戀不捨', clue: '提示：想想看，什麼時候你捨不得離開？', model: '遊樂園要關門了，我還戀戀不捨的不想回家。' },
        { id: 'pm2', word: '入口即化', clue: '提示：想想看，哪一種食物一放進嘴裡就融掉？', model: '媽媽做的布丁軟綿綿的，入口即化。' }
      ]
    },
    pattern: [
      { key: 'dang', id: 'dg', title: '當……，……', img: 'dang.png',
        meaning: '「當」說出某個時候或某種情形，後面說出那時發生的事。',
        examples: ['當向日葵開花時，賣棉花糖的老人就出現了。'],
        match: [
          { id: 'pt-dg-m1', img: 'pt-bell-ring.png', front: '當下課鐘聲響起，', options: ['同學們衝到操場玩耍。', '同學們就是鐘聲。', '同學們就很像下課。'], clue: '提示：下課鐘響時，同學們做了什麼？', explain: '答案是「同學們衝到操場玩耍」：說出那時發生的事。' },
          { id: 'pt-dg-m2', img: 'pt-sunrise.png', front: '當太陽升起，', options: ['公雞開始喔喔啼。', '公雞就是太陽。', '公雞就很早上。'], clue: '提示：太陽升起時，公雞做了什麼？', explain: '答案是「公雞開始喔喔啼」：說出那時發生的事。' },
          { id: 'pt-dg-m3', img: 'pt-mom-home.png', front: '當媽媽回到家，', options: ['小狗高興得搖尾巴。', '小狗就是媽媽啊。', '小狗就很像回家。'], clue: '提示：媽媽回家時，小狗怎麼樣？', explain: '答案是「小狗高興得搖尾巴」：說出那時發生的事。' }
        ],
        conj: [
          { id: 'pt-dg-c1', full: '當冰淇淋車的音樂傳來，孩子們都跑出來了。', img: 'pt-ice-truck.png', sentence: '＿冰淇淋車的音樂傳來，孩子們都跑出來了。', options: ['當', '卻', '才'], clue: '提示：說出某個時候，後面說那時發生的事。', explain: '答案是「當」：音樂傳來的時候，孩子們跑出來。' },
          { id: 'pt-dg-c2', full: '當夜幕低垂，天上的星星一顆顆亮起來。', img: 'pt-stars-out.png', sentence: '＿夜幕低垂，天上的星星一顆顆亮起來。', options: ['當', '卻', '才'], clue: '提示：說出某個時候，後面說那時發生的事。', explain: '答案是「當」：天黑的時候，星星亮起來。' },
          { id: 'pt-dg-c3', full: '當春天來臨，花園裡開滿了花。', img: 'pt-spring-garden.png', sentence: '＿春天來臨，花園裡開滿了花。', options: ['當', '卻', '就'], clue: '提示：說出某個時候，後面說那時發生的事。', explain: '答案是「當」：春天來的時候，花都開了。' }
        ],
        half: [
          { id: 'pt-dg-h1', front: '當我聽到喜歡的歌，', clue: '提示：那時你會做什麼？', model: '我會跟著一起唱。' },
          { id: 'pt-dg-h2', front: '當夏天來臨，', clue: '提示：夏天來時會發生什麼事？', model: '大家都想去海邊玩水。' }
        ],
        whole: [
          { id: 'pt-dg-w1', clue: '提示：先用「當」說出某個時候，再說那時發生的事。', model: '當我考到一百分，媽媽給我一個大大的擁抱。' }
        ] },
      { key: 'yushi', id: 'ys', title: '……於是……', img: 'yushi.png',
        meaning: '先說發生了什麼事，再用「於是」說接著做的事。',
        examples: ['老人把糖絲捲成白雲，於是大家叫他織雲的人。'],
        match: [
          { id: 'pt-ys-m1', img: 'pt-hungry.png', front: '弟弟肚子餓了，', options: ['於是打開冰箱找東西吃。', '於是肚子就是他的肚子。', '於是他就變得很餓很餓。'], clue: '提示：肚子餓了，接著做什麼？', explain: '答案是「於是打開冰箱找東西吃」：說出接著做的事。' },
          { id: 'pt-ys-m2', img: 'pt-dark-room.png', front: '房間太暗了，', options: ['於是我打開電燈。', '於是房間是房間。', '於是到處暗暗的。'], clue: '提示：房間太暗，接著做什麼？', explain: '答案是「於是我打開電燈」：說出接著做的事。' },
          { id: 'pt-ys-m3', img: 'pt-rain-coat.png', front: '外面開始下雨，', options: ['於是爸爸穿上雨衣。', '於是天上正下雨。', '於是爸爸在外面。'], clue: '提示：下雨了，爸爸接著做什麼？', explain: '答案是「於是爸爸穿上雨衣」：說出接著做的事。' }
        ],
        conj: [
          { id: 'pt-ys-c1', full: '小貓一直叫，於是我倒了一碗牛奶給牠。', img: 'pt-cat-milk.png', sentence: '小貓一直叫，＿＿我倒了一碗牛奶給牠。', options: ['……於是……', '……永遠……', '……竟然……'], clue: '提示：先發生一件事，接著有人去做另一件事。', explain: '答案是「……於是……」：小貓叫，接著我倒牛奶。' },
          { id: 'pt-ys-c2', full: '聽到賣棉花糖的鈴聲，於是孩子們都跑出來。', img: 'pt-candy-bell.png', sentence: '聽到賣棉花糖的鈴聲，＿＿孩子們都跑出來。', options: ['……於是……', '……永遠……', '……竟然……'], clue: '提示：先發生一件事，接著有人去做另一件事。', explain: '答案是「……於是……」：聽到鈴聲，接著跑出來。' },
          { id: 'pt-ys-c3', full: '天氣太熱了，於是我們去游泳。', img: 'pt-hot-swim.png', sentence: '天氣太熱了，＿＿我們去游泳。', options: ['……於是……', '……永遠……', '……竟然……'], clue: '提示：先發生一件事，接著有人去做另一件事。', explain: '答案是「……於是……」：天熱，接著去游泳。' }
        ],
        half: [
          { id: 'pt-ys-h1', front: '我的鉛筆斷了，', clue: '提示：接著你會做什麼？記得要說「於是」。', model: '於是我拿出削鉛筆機。' },
          { id: 'pt-ys-h2', front: '妹妹找不到媽媽，', clue: '提示：接著妹妹做了什麼？記得要說「於是」。', model: '於是她大聲叫媽媽。' }
        ],
        whole: [
          { id: 'pt-ys-w1', clue: '提示：先說發生了什麼事，再用「於是」說接著做的事。', model: '我的腳踏車輪胎破了，於是爸爸帶我去修車行。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把動物、東西或看不見的事物寫得像人一樣，會說話、會做人才會做的事。', example: '課文說棉花糖做的「祥雲」不去山上，卻「戀戀不捨」的停在人間，好像雲也有捨不得的心情。',
          show: { sentence: '向日葵抬起頭，對著太陽微笑。', mark: ['抬起頭', '微笑'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '鳳凰木張開雙臂，替孩子們擋住太陽。', answer: true, mark: ['張開雙臂', '擋住太陽'], clue: '提示：鳳凰木會不會像人一樣張開雙臂？', explain: '是擬人：樹不會張開雙臂，這句把樹寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '鳳凰木長得很高大。', answer: false, clue: '提示：這句話裡的鳳凰木，有沒有做人才會做的事？', explain: '不是擬人：樹本來就會長高。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['棉花糖在我嘴裡跳舞。', '棉花糖很甜。'], mark: ['跳舞'], clue: '提示：哪一句的棉花糖像人一樣會跳舞？', explain: '「棉花糖在我嘴裡跳舞」是擬人。' },
            { id: 'rh-pe-p2', options: ['腳踏車累得喘著氣。', '腳踏車停在巷口。'], mark: ['累得喘著氣'], clue: '提示：哪一句的腳踏車像人一樣會累？', explain: '「腳踏車累得喘著氣」是擬人。' },
            { id: 'rh-pe-p3', options: ['響鈴大聲呼喊孩子們出來。', '老人搖著響鈴。', '響鈴是銅做的。'], mark: ['大聲呼喊'], clue: '提示：哪一句的響鈴像人一樣會喊人？', explain: '「響鈴大聲呼喊孩子們出來」是擬人。' },
            { id: 'rh-pe-p4', options: ['白雲在山頂上睡午覺。', '山頂上有白雲。', '白雲飄過來了。'], mark: ['睡午覺'], clue: '提示：哪一句的白雲像人一樣會睡覺？', explain: '「白雲在山頂上睡午覺」是擬人。' },
            { id: 'rh-pe-p5', options: ['夏天的風輕輕唱著歌。', '夏天的風很涼。', '今天有風。', '風吹過巷子。'], mark: ['唱著歌'], clue: '提示：哪一句的風像人一樣會唱歌？', explain: '「夏天的風輕輕唱著歌」是擬人。' },
            { id: 'rh-pe-p6', options: ['陽光溫柔的親著我的臉。', '陽光照在臉上。', '今天出太陽。', '天氣很熱。'], mark: ['溫柔的親著'], clue: '提示：哪一句的陽光像人一樣會親人？', explain: '「陽光溫柔的親著我的臉」是擬人。' }
          ] },
        { key: 'parallel', name: '排比', meaning: '用三個以上樣子很像的句子連著說，讀起來很有力量。', example: '課文最後連用三個「屬於……」，說出棉花糖、蝴蝶結和雀斑都屬於童年，讓回憶更鮮明。',
          show: { sentence: '夏天有蟬聲，有冰棒，有涼涼的風。', mark: ['有蟬聲', '有冰棒', '有涼涼的風'] },
          yesno: [
            { id: 'rh-pa-y1', sentence: '老人捕雲、網雲、織雲。', answer: true, mark: ['捕雲', '網雲', '織雲'], clue: '提示：這句話有沒有三個樣子很像的句子？', explain: '是排比：三個「什麼雲」連著說。' },
            { id: 'rh-pa-y2', sentence: '老人在賣棉花糖。', answer: false, clue: '提示：這句話有沒有三個樣子很像的句子？', explain: '不是排比：只有一句話。' }
          ],
          pick: [
            { id: 'rh-pa-p1', options: ['我愛春天的花，夏天的海，秋天的月。', '我喜歡春天。'], mark: ['春天的花', '夏天的海', '秋天的月'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「春天的花，夏天的海，秋天的月」是排比。' },
            { id: 'rh-pa-p2', options: ['她會唱歌，會跳舞，會畫畫。', '她會唱歌。'], mark: ['會唱歌', '會跳舞', '會畫畫'], clue: '提示：哪一句有三個「會什麼」？', explain: '「會唱歌，會跳舞，會畫畫」是排比。' },
            { id: 'rh-pa-p3', options: ['謝謝你的關心，謝謝你的陪伴，謝謝你的鼓勵。', '謝謝你。', '你人很好。'], mark: ['謝謝你的關心', '謝謝你的陪伴', '謝謝你的鼓勵'], clue: '提示：哪一句有三個「謝謝你的……」？', explain: '三個「謝謝你的……」連著說，是排比。' },
            { id: 'rh-pa-p4', options: ['不怕風，不怕雨，不怕冷。', '他很勇敢。', '外面在下雨。'], mark: ['不怕風', '不怕雨', '不怕冷'], clue: '提示：哪一句有三個「不怕……」？', explain: '「不怕風，不怕雨，不怕冷」是排比。' },
            { id: 'rh-pa-p5', options: ['看見藍天，看見白雲，看見飛鳥。', '天空很藍。', '我抬頭看天。', '天上有鳥。'], mark: ['看見藍天', '看見白雲', '看見飛鳥'], clue: '提示：哪一句有三個「看見……」？', explain: '「看見藍天，看見白雲，看見飛鳥」是排比。' },
            { id: 'rh-pa-p6', options: ['笑聲在教室裡，在操場上，在每個人的心中。', '大家都在笑。', '教室很熱鬧。', '下課了。'], mark: ['在教室裡', '在操場上', '在每個人的心中'], clue: '提示：哪一句有三個「在……」？', explain: '三個「在……」連著說，是排比。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '小草從土裡探出頭來看看春天。', answer: '擬人', mark: ['探出頭來看看'], clue: '提示：小草會不會像人一樣探頭看？', explain: '答案是「擬人」：把小草寫得像人一樣。' },
        { id: 'rh2', sentence: '月亮姐姐笑瞇瞇的看著大地。', answer: '擬人', mark: ['笑瞇瞇的看著'], clue: '提示：月亮會不會像人一樣笑？', explain: '答案是「擬人」：把月亮寫得像人一樣。' },
        { id: 'rh3', sentence: '我們一起讀書，一起遊戲，一起長大。', answer: '排比', mark: ['一起讀書', '一起遊戲', '一起長大'], clue: '提示：這句話有沒有三個樣子很像的句子？', explain: '答案是「排比」：三個「一起……」連著說。' },
        { id: 'rh4', sentence: '山是綠的，水是清的，天是藍的。', answer: '排比', mark: ['山是綠的', '水是清的', '天是藍的'], clue: '提示：這句話有沒有三個樣子很像的句子？', explain: '答案是「排比」：三個「什麼是什麼的」連著說。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X06 = d; }
})(this);

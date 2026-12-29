/* 三下第 4 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。這一課是詩，沒有句型練習。 */
(function (root) {
  var d = {
    /* 理解提問的分類（照課本「閱讀理解提問」學習單）：只放題號，不放課文 */
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qf: 'extract', qg: 'extract', qe: 'infer', qh: 'infer',
      qi: 'interpret', qj: 'interpret', k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['題目叫「靜靜的淡水河」，作者覺得她吵還是安靜？', '四段裡，淡水河變成了幾種顏色？'], why: '作者每一段都說淡水河「靜靜的」，又寫出綠、藍、金、銀四種顏色，所以她像一個很安靜、卻有很多不同樣子的人。' },
      qj: { think: ['把四段的第一句念一念，是不是一樣？', '同樣的話一直出現，念起來像什麼？'], why: '每段都用同一句開頭，念起來有節奏、像唱歌，也一直提醒我們題目：靜靜的淡水河。' }
    },
    talkChoices: {
      k1: { good: ['我想流過學校，帶來小朋友的笑聲。', '我想流過果園，帶來水果的香味。'], bad: ['我想流過我的房間，把床弄濕濕的。', '我不想流，我想停下來睡覺。'], why: '河流過一個地方，可以帶來那裡的聲音、味道或心情，就像課文寫的一樣。把房間弄濕、不想流，都沒有說到河帶來什麼。' },
      k2: { good: ['我看過的湖是綠色的，因為旁邊有好多樹。', '傍晚的海是金色的，因為太陽照在上面。'], bad: ['我看過的河是黑色和白色格子花紋的。', '海是紫色的，因為我很喜歡紫色。'], why: '水的顏色，會跟著天空、樹和太陽、月亮改變，要說出看到的顏色和原因。格子花紋、因為自己喜歡，都不是水真的顏色。' }
    },
    hanzi: [
      { id: 'h-廣', combo: { type: '形聲字', pict: '外面的「广」像一間大屋子，裡面的「黃」念起來像「廣」。很大很大的屋子，就是「廣」，有很大、很寬的意思。' }, char: '廣', zhuyin: 'ㄍㄨㄤˇ', radical: '广', strokes: 15, words: ['廣大', '廣場'], say: '廣，廣場的廣', cloze: '＿場', img: 'wide-field.png', options: ['廣', '礦', '曠', '擴'], clue: '這個字外面是「广」，裡面是「黃」。', explain: '答案是「廣」；「礦」的左邊是「石」，「曠」的左邊是「日」，「擴」的左邊是提手旁。', parts: ['广', '黃'], story: '外面的「广」像一間大屋子，裡面的「黃」念起來像「廣」。很大很大的屋子，就是「廣」，所以有很大、很寬的意思。', sentence: '草原好廣大，一眼看不完。' },
      { id: 'h-松', combo: { layout: 'lr', parts: [['木', 'm', '樹木'], ['公', 's', '']] }, char: '松', zhuyin: 'ㄙㄨㄥ', radical: '木', strokes: 8, words: ['松針', '松鼠'], say: '松，松鼠的松', cloze: '＿鼠', img: 'pine-needles.png', options: ['松', '鬆', '公', '訟'], clue: '這個字的左邊是木字旁，右邊是「公」。', explain: '答案是「松」；「鬆」的上面是「髟」，「公」沒有木字旁，「訟」的左邊是言字旁。', parts: ['木', '公'], story: '左邊是木字旁，右邊的「公」念起來有點像「松」。一種葉子細細尖尖、冬天也綠綠的樹，就是「松」。', sentence: '山上的松樹，冬天也是綠的。', build: { layout: 'lr', show: ['？', '公'], answer: '木', options: ['木', '言', '扌', '氵'], clue: '想一想：松是一種樹，左邊要放什麼部首？' } },
      { id: 'h-蘚', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['鮮', 's', '']] }, char: '蘚', zhuyin: 'ㄒㄧㄢˇ', radical: '艸', strokes: 21, words: ['苔蘚'], say: '蘚，苔蘚的蘚', cloze: '苔＿', img: 'moss.png', options: ['蘚', '鮮', '癬', '蘇'], clue: '這個字的上面是草字頭，下面是「鮮」。', explain: '答案是「蘚」；「鮮」沒有草字頭，「癬」外面是病字旁，「蘇」的下面是「穌」。', parts: ['艹', '鮮'], story: '上面是草字頭，和植物有關，下面的「鮮」念起來像「蘚」。長在潮濕地方、小小綠綠的植物，就是「蘚」。', sentence: '大石頭上長滿綠綠的苔蘚。', build: { layout: 'tb', show: ['？', '鮮'], answer: '艹', options: ['艹', '疒', '雨', '竹'], clue: '想一想：苔蘚是一種植物，上面要放什麼部首？' } },
      { id: 'h-妳', combo: { layout: 'lr', parts: [['女', 'm', '女生'], ['尔', 's', '']] }, char: '妳', zhuyin: 'ㄋㄧˇ', radical: '女', strokes: 8, words: ['妳', '妳們'], say: '妳，妳們的妳', cloze: '＿們', img: 'you-girl.png', options: ['妳', '奶', '妙', '如'], clue: '這個字的左邊是女字旁，右邊是「尔」。', explain: '答案是「妳」；「奶」的右邊是「乃」，「妙」的右邊是「少」，「如」的右邊是「口」。', parts: ['女', '尔'], story: '左邊是女字旁，右邊的「尔」念起來像「妳」。跟女生說話時叫她，就可以寫「妳」。', sentence: '姐姐，妳要不要一起去公園？', build: { layout: 'lr', show: ['？', '尔'], answer: '女', options: ['女', '亻', '扌', '口'], clue: '想一想：這個字是用來叫姐姐、妹妹的，左邊要放什麼部首？' } },
      { id: 'h-染', combo: { type: '會意字', pict: '左上的三點水是顏料水，右上的「九」表示很多次，下面的「木」是可以做顏料的植物。把東西放進顏料水裡泡很多次，就是「染」。' }, char: '染', zhuyin: 'ㄖㄢˇ', radical: '木', strokes: 9, words: ['染', '染色'], say: '染，染色的染', cloze: '＿色', img: 'dye.png', options: ['染', '梁', '柒', '朵'], clue: '這個字的上面是三點水和「九」，下面是「木」。', explain: '答案是「染」；「梁」的上面是「刅」，「柒」的上面是「七」，「朵」的上面是「几」。', parts: ['氵', '九', '木'], story: '三點水是顏料水，「九」表示很多次，「木」是可以做顏料的植物。把布放進顏料水裡泡很多次，就是「染」。', sentence: '奶奶用洋蔥皮，把白布染成黃色。' },
      { id: 'h-媚', combo: { layout: 'lr', parts: [['女', 'm', '女生'], ['眉', 's', '']] }, char: '媚', zhuyin: 'ㄇㄟˋ', radical: '女', strokes: 12, words: ['柔媚', '明媚'], say: '媚，明媚的媚', cloze: '明＿', img: 'gentle-river.png', options: ['媚', '眉', '楣', '帽'], clue: '這個字的左邊是女字旁，右邊是「眉」。', explain: '答案是「媚」；「眉」沒有女字旁，「楣」的左邊是木字旁，「帽」的左邊是「巾」。', parts: ['女', '眉'], story: '左邊是女字旁，右邊的「眉」是眉毛，念起來像「媚」。女生眉眼好看、讓人喜歡，就是「媚」，也可以說風景很美。', sentence: '春天的陽光好明媚。', build: { layout: 'lr', show: ['？', '眉'], answer: '女', options: ['女', '木', '巾', '目'], clue: '想一想：說人好看、讓人喜歡，左邊要放什麼部首？' } },
      { id: 'h-市', combo: { type: '象形字', pict: '很久以前，「市」像一個掛著布條招牌、大家來買東西的地方。買賣東西、很熱鬧的地方，就是「市」。' }, char: '市', zhuyin: 'ㄕˋ', radical: '巾', strokes: 5, words: ['都市', '夜市'], say: '市，夜市的市', cloze: '夜＿', img: 'city.png', options: ['市', '布', '巾', '帝'], clue: '這個字的上面是一點一橫，下面是「巾」。', explain: '答案是「市」；「布」的上面是「𠂇」，「巾」上面沒有一點一橫，「帝」是皇帝的帝。', parts: ['亠', '巾'], story: '很久以前，「市」像一個掛著布條招牌的地方，大家都來這裡買東西。人很多、很熱鬧的地方，就是「市」。', sentence: '媽媽到市場買新鮮的蔬菜。' },
      { id: 'h-緣', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['彖', 's', '']] }, char: '緣', zhuyin: 'ㄩㄢˊ', radical: '糸', strokes: 15, words: ['邊緣', '緣分'], say: '緣，緣分的緣', cloze: '＿分', img: 'edge.png', options: ['緣', '綠', '錄', '椽'], clue: '這個字的左邊是糸字旁，右邊是「彖」。', explain: '答案是「緣」；「綠」的右邊是「彔」，「錄」的左邊是金字旁，「椽」的左邊是木字旁。', parts: ['糸', '彖'], story: '左邊是糸字旁，和絲線有關，右邊的「彖」念起來像「緣」。很久以前說衣服邊上縫的線，所以「緣」有旁邊的意思。', sentence: '杯子放在桌子的邊緣，很容易掉下去。', build: { layout: 'lr', show: ['？', '彖'], answer: '糸', options: ['糸', '金', '木', '氵'], clue: '想一想：「綠」和「紅」的左邊，都是這個部首。' } },
      { id: 'h-勉', combo: { layout: 'lr', parts: [['免', 's', ''], ['力', 'm', '力氣']] }, char: '勉', zhuyin: 'ㄇㄧㄢˇ', radical: '力', strokes: 9, words: ['奮勉', '勉勵'], say: '勉，勉勵的勉', cloze: '＿勵', img: 'hard-work.png', options: ['勉', '免', '晚', '挽'], clue: '這個字的左邊是「免」，右邊是「力」。', explain: '答案是「勉」；「免」沒有「力」，「晚」的左邊是日字旁，「挽」的左邊是提手旁。', parts: ['免', '力'], story: '左邊的「免」念起來像「勉」，右邊的「力」是力氣。用盡力氣、努力去做，就是「勉」。', sentence: '老師勉勵我們要天天閱讀。', build: { layout: 'lr', show: ['免', '？'], answer: '力', options: ['力', '日', '扌', '刂'], clue: '想一想：拔河的時候，要用盡全身的什麼？右邊要放這個部首。' } },
      { id: 'h-映', combo: { layout: 'lr', parts: [['日', 'm', '太陽'], ['央', 's', '']] }, char: '映', zhuyin: 'ㄧㄥˋ', radical: '日', strokes: 9, words: ['映照', '倒映'], say: '映，倒映的映', cloze: '倒＿', img: 'reflect.png', options: ['映', '英', '央', '快'], clue: '這個字的左邊是日字旁，右邊是「央」。', explain: '答案是「映」；「英」的上面是草字頭，「央」沒有日字旁，「快」的左邊是豎心旁。', parts: ['日', '央'], story: '左邊是日字旁，和陽光有關，右邊的「央」念起來像「映」。陽光照在東西上，把影子和顏色顯出來，就是「映」。', sentence: '湖面映出了白白的雲。', build: { layout: 'lr', show: ['？', '央'], answer: '日', options: ['日', '艹', '忄', '木'], clue: '想一想：要有光才看得到影子，左邊要放什麼部首？' } },
      { id: 'h-躍', combo: { layout: 'lr', parts: [['⻊', 'm', '腳'], ['翟', 's', '']] }, char: '躍', zhuyin: 'ㄩㄝˋ', radical: '足', strokes: 21, words: ['歡躍', '跳躍'], say: '躍，跳躍的躍', cloze: '跳＿', img: 'leap-joy.png', options: ['躍', '曜', '耀', '擢'], clue: '這個字的左邊是足字旁，右邊是「翟」。', explain: '答案是「躍」；「曜」的左邊是日字旁，「耀」的左邊是「光」，「擢」的左邊是提手旁。', parts: ['⻊', '翟'], story: '左邊是足字旁，和腳有關，右邊的「翟」是一種長尾巴的鳥。用腳用力往上跳，就是「躍」。', sentence: '小魚從水裡躍出來。', build: { layout: 'lr', show: ['？', '翟'], answer: '⻊', options: ['⻊', '日', '光', '扌'], clue: '想一想：跳起來要用什麼？左邊要放這個部首。' } },
      { id: 'h-茫', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['汒', 's', '']] }, char: '茫', zhuyin: 'ㄇㄤˊ', radical: '艸', strokes: 10, words: ['茫茫', '茫然'], say: '茫，茫然的茫', cloze: '＿然', img: 'vast-sea.png', options: ['茫', '忙', '芒', '盲'], clue: '這個字的上面是草字頭，下面是三點水和「亡」。', explain: '答案是「茫」；「忙」的左邊是豎心旁，「芒」的下面沒有三點水，「盲」的下面是「目」。', parts: ['艹', '氵', '亡'], story: '上面是草字頭，下面是三點水和「亡」。草原和大水又廣又遠，看不到盡頭，就是「茫」。', sentence: '起霧了，外面白茫茫一片。' },
      { id: 'h-暮', combo: { layout: 'tb', parts: [['莫', 's', ''], ['日', 'm', '太陽']] }, char: '暮', zhuyin: 'ㄇㄨˋ', radical: '日', strokes: 15, words: ['暮色', '日暮'], say: '暮，日暮的暮', cloze: '日＿', img: 'dusk.png', options: ['暮', '幕', '慕', '墓'], clue: '這個字的上面是「莫」，下面是「日」。', explain: '答案是「暮」；「幕」的下面是「巾」，「慕」的下面是「⺗」，「墓」的下面是「土」。', parts: ['莫', '日'], story: '上面的「莫」很久以前就是太陽掉進草叢裡，下面又加了一個「日」。太陽快下山的時候，就是「暮」。', sentence: '傍晚的暮色，把天空染成橘紅色。', build: { layout: 'tb', show: ['莫', '？'], answer: '日', options: ['日', '巾', '土', '心'], clue: '想一想：太陽快下山的時候，下面要放什麼？' } },
      { id: 'h-祥', combo: { layout: 'lr', parts: [['示', 'm', '祝福'], ['羊', 's', '']] }, char: '祥', zhuyin: 'ㄒㄧㄤˊ', radical: '示', strokes: 10, words: ['祥和', '吉祥'], say: '祥，吉祥的祥', cloze: '吉＿', img: 'peaceful.png', options: ['祥', '洋', '詳', '樣'], clue: '這個字的左邊是示字旁，右邊是「羊」。', explain: '答案是「祥」；「洋」的左邊是三點水，「詳」的左邊是言字旁，「樣」的左邊是木字旁。', parts: ['礻', '羊'], story: '左邊是示字旁，和祝福有關，右邊的「羊」念起來像「祥」，以前的人也覺得羊代表好運。好運、平安，就是「祥」。', sentence: '過年時，大家互相說吉祥話。', build: { layout: 'lr', show: ['？', '羊'], answer: '礻', options: ['礻', '氵', '言', '木'], clue: '想一想：和祝福、好運有關，左邊要放什麼部首？' } },
      { id: 'h-霞', combo: { layout: 'tb', parts: [['雨', 'm', '天氣'], ['叚', 's', '']] }, char: '霞', zhuyin: 'ㄒㄧㄚˊ', radical: '雨', strokes: 17, words: ['晚霞', '彩霞'], say: '霞，彩霞的霞', cloze: '彩＿', img: 'sunset-clouds.png', options: ['霞', '蝦', '暇', '瑕'], clue: '這個字的上面是雨字頭，下面是「叚」。', explain: '答案是「霞」；「蝦」的左邊是虫字旁，「暇」的左邊是日字旁，「瑕」的左邊是玉字旁。', parts: ['雨', '叚'], story: '上面是雨字頭，和天上的雲、雨有關，下面的「叚」念起來像「霞」。太陽照在雲上，變成紅紅黃黃的雲，就是「霞」。', sentence: '傍晚的晚霞紅通通的。', build: { layout: 'tb', show: ['？', '叚'], answer: '雨', options: ['雨', '虫', '日', '王'], clue: '想一想：霞是天上的雲，上面要放什麼部首？' } },
      { id: 'h-耀', combo: { layout: 'lr', parts: [['光', 'm', '光亮'], ['翟', 's', '']] }, char: '耀', zhuyin: 'ㄧㄠˋ', radical: '羽', strokes: 20, words: ['閃耀', '照耀'], say: '耀，照耀的耀', cloze: '照＿', img: 'sparkle.png', options: ['耀', '躍', '曜', '濯'], clue: '這個字的左邊是「光」，右邊是「翟」。', explain: '答案是「耀」；「躍」的左邊是足字旁，「曜」的左邊是日字旁，「濯」的左邊是三點水。', parts: ['光', '翟'], story: '左邊是「光」，右邊的「翟」是一種羽毛很漂亮的鳥。像鳥的羽毛閃閃發光，就是「耀」。', sentence: '陽光照耀著大地。', build: { layout: 'lr', show: ['？', '翟'], answer: '光', options: ['光', '⻊', '日', '氵'], clue: '想一想：閃閃發亮要有什麼？左邊要放這個字。' } },
      { id: 'h-金', combo: { type: '象形字', pict: '很久以前，「金」像地底下埋著一塊一塊亮亮的礦石。會發光的寶貴金屬，就是「金」。' }, char: '金', zhuyin: 'ㄐㄧㄣ', radical: '金', strokes: 8, words: ['金色', '金魚'], say: '金，金魚的金', cloze: '＿魚', img: 'gold.png', options: ['金', '令', '今', '合'], clue: '這個字的上面像一個屋頂，下面是「王」加兩點。', explain: '答案是「金」；「令」的下面是「卩」，「今」的下面是「㇇」，「合」的下面是「口」。', parts: ['人', '王', '丶', '丶'], story: '很久以前，「金」像地底下埋著一塊一塊亮亮的礦石。會發光的寶貴金屬，就是「金」。', sentence: '奶奶戴著一條金項鍊。' },
      { id: 'h-泰', combo: { type: '會意字', pict: '上面像兩隻手，下面是「水」。很久以前是用雙手捧水，水很平穩不會灑出來。平平安安、很安穩，就是「泰」。' }, char: '泰', zhuyin: 'ㄊㄞˋ', radical: '水', strokes: 10, words: ['安泰', '泰然'], say: '泰，安泰的泰', cloze: '安＿', img: 'safe-sleep.png', options: ['泰', '秦', '奏', '春'], clue: '這個字的下面，是「水」的變形。', explain: '答案是「泰」；「秦」的下面是「禾」，「奏」的下面是「天」，「奉」的下面是「扌」的變形。', parts: ['𡗗', '氺'], story: '上面像兩隻手，下面是「水」。用雙手捧著水，平平穩穩不會灑出來，所以「泰」有平安、安穩的意思。', sentence: '他遇到困難，還是很泰然。' },
      { id: 'h-凝', combo: { layout: 'lr', parts: [['冫', 'm', '冰'], ['疑', 's', '']] }, char: '凝', zhuyin: 'ㄋㄧㄥˊ', radical: '冫', strokes: 16, words: ['凝視', '凝固'], say: '凝，凝固的凝', cloze: '＿固', img: 'gaze.png', options: ['凝', '疑', '擬', '礙'], clue: '這個字的左邊是兩點水，右邊是「疑」。', explain: '答案是「凝」；「疑」沒有兩點水，「擬」的左邊是提手旁，「礙」的左邊是「石」。', parts: ['冫', '疑'], story: '左邊的兩點水是冰，右邊的「疑」念起來像「凝」。水結成冰、不再流動，就是「凝」；眼睛不動、一直看，叫「凝視」。', sentence: '蠟燭的油滴下來，慢慢凝成一小塊。', build: { layout: 'lr', show: ['？', '疑'], answer: '冫', options: ['冫', '扌', '石', '氵'], clue: '想一想：水變成冰，左邊要放幾點水？' } },
      { id: 'h-銀', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['艮', 's', '']] }, char: '銀', zhuyin: 'ㄧㄣˊ', radical: '金', strokes: 14, words: ['銀色', '銀行'], say: '銀，銀行的銀', cloze: '＿行', img: 'silver.png', options: ['銀', '根', '跟', '痕'], clue: '這個字的左邊是金字旁，右邊是「艮」。', explain: '答案是「銀」；「根」的左邊是木字旁，「跟」的左邊是足字旁，「痕」外面是病字旁。', parts: ['金', '艮'], story: '左邊是金字旁，是一種金屬，右邊的「艮」念起來有點像「銀」。白白亮亮的金屬，就是「銀」。', sentence: '月光把湖面照得銀亮亮的。', build: { layout: 'lr', show: ['？', '艮'], answer: '金', options: ['金', '木', '⻊', '疒'], clue: '想一想：銀和銅、鐵是同一類東西，左邊要放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-廣大', cloze: true, clozeOptions: ['廣大', '窄小', '擁擠', '狹長'], word: '廣大', meaning: '又寬又闊，一眼看不完。', example: '＿＿的草原上，牛羊在吃草。', img: 'wide-field.png', options: ['廣大', '苔蘚', '凝視', '暮色'] },
      { id: 'v-氣息', word: '氣息', meaning: '聞到的味道，也指一種感覺。', example: '春天來了，到處都是花草的＿＿。', img: 'forest-smell.png', options: ['氣息', '邊緣', '金色', '歡躍'] },
      { id: 'v-松針', word: '松針', meaning: '一種四季常綠的樹，細細尖尖的葉子。', example: '地上鋪滿了＿＿，踩起來軟軟的。', img: 'pine-needles.png', options: ['松針', '晚霞', '都市', '安泰'] },
      { id: 'v-苔蘚', word: '苔蘚', meaning: '長在潮濕的石頭或樹幹上，小小綠綠、像毯子的植物。', example: '溪邊的石頭長滿＿＿，要小心滑倒。', img: 'moss.png', options: ['苔蘚', '映照', '銀色', '柔媚'] },
      { id: 'v-妳', word: '妳', meaning: '「你」的另一種寫法，用來叫女生。', example: '小美，＿的畫好漂亮！', img: 'you-girl.png', options: ['妳', '染', '茫茫', '閃耀'] },
      { id: 'v-染', cloze: true, clozeOptions: ['染', '洗', '剪', '縫'], word: '染', meaning: '讓東西沾上顏色。', example: '阿姨把頭髮＿成咖啡色。', img: 'dye.png', options: ['染', '妳', '祥和', '氣息'] },
      { id: 'v-柔媚', word: '柔媚', meaning: '溫和美好、讓人喜愛的樣子。', example: '春天的湖水好＿＿，大家都想去看。', img: 'gentle-river.png', options: ['柔媚', '廣大', '奮勉', '凝視'] },
      { id: 'v-都市', cloze: true, clozeOptions: ['都市', '山洞', '沙漠', '森林'], word: '都市', meaning: '人很多、高樓很多、很熱鬧的地方。', example: '＿＿裡車子很多，過馬路要小心。', img: 'city.png', options: ['都市', '松針', '晚霞', '茫茫'] },
      { id: 'v-邊緣', word: '邊緣', meaning: '靠近外面、最旁側的地方。', example: '我坐在游泳池的＿＿，把腳放進水裡。', img: 'edge.png', options: ['邊緣', '金色', '苔蘚', '暮色'] },
      { id: 'v-奮勉', word: '奮勉', meaning: '努力用心，不偷懶。', example: '農夫每天＿＿工作，才有好收成。', img: 'hard-work.png', options: ['奮勉', '銀色', '映照', '妳'] },
      { id: 'v-映照', word: '映照', meaning: '光線打在東西上，把顏色、影子顯出來。', example: '夕陽＿＿在湖面上，湖水變紅了。', img: 'reflect.png', options: ['映照', '安泰', '廣大', '染'] },
      { id: 'v-歡躍', cloze: true, clozeOptions: ['歡躍', '哭泣', '發抖', '嘆氣'], word: '歡躍', meaning: '開心得跳起來。', example: '聽到要去遠足，大家都＿＿起來。', img: 'leap-joy.png', options: ['歡躍', '氣息', '閃耀', '邊緣'] },
      { id: 'v-茫茫', word: '茫茫', meaning: '又廣又遠，看不清楚、看不到盡頭的樣子。', example: '船在＿＿大海上航行。', img: 'vast-sea.png', options: ['茫茫', '柔媚', '都市', '奮勉'] },
      { id: 'v-暮色', word: '暮色', meaning: '太陽快下山時，天空的樣子。', example: '＿＿慢慢暗下來，我們該回家了。', img: 'dusk.png', options: ['暮色', '凝視', '松針', '歡躍'] },
      { id: 'v-祥和', word: '祥和', meaning: '安安靜靜、平平安安，讓人舒服。', example: '晚上的小鎮好＿＿，只聽得到蟲叫聲。', img: 'peaceful.png', options: ['祥和', '苔蘚', '映照', '銀色'] },
      { id: 'v-晚霞', word: '晚霞', meaning: '太陽下山時，天邊紅紅黃黃的雲。', example: '傍晚的＿＿把天空染紅了。', img: 'sunset-clouds.png', options: ['晚霞', '廣大', '妳', '安泰'] },
      { id: 'v-閃耀', cloze: true, clozeOptions: ['閃耀', '熄滅', '關掉', '躲藏'], word: '閃耀', meaning: '發出一亮一亮的光。', example: '星星在天上＿＿著。', img: 'sparkle.png', options: ['閃耀', '暮色', '染', '茫茫'] },
      { id: 'v-金色', word: '金色', meaning: '像皇冠一樣，黃黃亮亮的。', example: '秋天的稻田一片＿＿，好美。', img: 'gold.png', options: ['金色', '祥和', '氣息', '邊緣'] },
      { id: 'v-安泰', word: '安泰', meaning: '平平穩穩、舒舒服服，沒有煩惱。', example: '大家都希望家人平安、生活＿＿。', img: 'safe-sleep.png', options: ['安泰', '晚霞', '奮勉', '柔媚'] },
      { id: 'v-凝視', cloze: true, clozeOptions: ['凝視', '閉眼', '轉頭', '打盹'], word: '凝視', meaning: '眼睛一直專心的看著。', example: '小貓＿＿著窗外的小鳥，一動也不動。', img: 'gaze.png', options: ['凝視', '金色', '都市', '松針'] },
      { id: 'v-銀色', word: '銀色', meaning: '白白亮亮，像湯匙發出的光。', example: '月光把海面照成一片＿＿。', img: 'silver.png', options: ['銀色', '閃耀', '歡躍', '廣大'] }
    ],
    charwords: [
      { id: 'cw-廣', char: '廣', img: 'cw-plaza.png', charMeaning: '很大、很寬。', word: '廣場', meaning: '很大、很空曠，可以讓很多人活動的地方。', example: '晚上，很多人在＿＿上跳舞。', options: ['廣場', '松鼠', '夜市', '彩霞'] },
      { id: 'cw-松', char: '松', img: 'cw-squirrel.png', charMeaning: '一種常綠的樹。', word: '松鼠', meaning: '一種尾巴毛茸茸、愛吃堅果的小動物。', example: '一隻＿＿抱著果子，跑上樹去了。', options: ['松鼠', '金魚', '緣分', '倒映'] },
      { id: 'cw-蘚', char: '蘚', img: 'cw-moss-rock.png', charMeaning: '長在潮濕地方的小植物。', word: '苔蘚', meaning: '長在潮濕地方，小小綠綠、軟軟的植物。', example: '老牆角落長了一片綠色的＿＿。', options: ['苔蘚', '廣場', '銀行', '吉祥'] },
      { id: 'cw-妳', char: '妳', img: 'cw-girls-team.png', charMeaning: '用來叫女生。', word: '妳們', meaning: '跟好幾個女生說話時，叫她們的話。', example: '老師對女生說：「＿＿的舞跳得真好。」', options: ['妳們', '染色', '泰然', '照耀'] },
      { id: 'cw-染', char: '染', img: 'cw-dye-cloth.png', charMeaning: '讓東西沾上顏色。', word: '染色', meaning: '把顏色弄到布或頭髮上。', example: '我們用葉子幫白手帕＿＿。', options: ['染色', '明媚', '凝固', '夜市'] },
      { id: 'cw-媚', char: '媚', img: 'cw-sunny-spring.png', charMeaning: '美好、讓人喜歡。', word: '明媚', meaning: '風景很美，陽光很亮。', example: '春天陽光＿＿，我們去郊外野餐。', options: ['明媚', '勉勵', '跳躍', '日暮'] },
      { id: 'cw-市', char: '市', img: 'cw-night-market.png', charMeaning: '買賣東西的地方。', word: '夜市', meaning: '晚上才開，有很多小吃和攤位的地方。', example: '週末晚上，我們去＿＿吃小吃。', options: ['夜市', '彩霞', '茫然', '苔蘚'] },
      { id: 'cw-緣', char: '緣', img: 'cw-new-friend.png', charMeaning: '旁邊；人和人相遇的機會。', word: '緣分', meaning: '人和人能遇到、變成朋友的機會。', example: '我們能同班，真是有＿＿。', options: ['緣分', '廣場', '金魚', '凝固'] },
      { id: 'cw-勉', char: '勉', img: 'cw-cheer-on.png', charMeaning: '努力；鼓勵。', word: '勉勵', meaning: '鼓勵別人要努力。', example: '爸爸＿＿我，跌倒了要再站起來。', options: ['勉勵', '倒映', '泰然', '妳們'] },
      { id: 'cw-映', char: '映', img: 'cw-reflection.png', charMeaning: '光線照出影子。', word: '倒映', meaning: '東西的影子，反過來出現在水面上。', example: '山的影子＿＿在湖裡。', options: ['倒映', '照耀', '銀行', '松鼠'] },
      { id: 'cw-躍', char: '躍', img: 'cw-jump-rope.png', charMeaning: '跳。', word: '跳躍', meaning: '用腳用力往上或往前跳。', example: '袋鼠一下子就＿＿到好遠。', options: ['跳躍', '日暮', '明媚', '染色'] },
      { id: 'cw-茫', char: '茫', img: 'cw-lost-map.png', charMeaning: '又廣又遠，看不清楚。', word: '茫然', meaning: '不知道該怎麼辦、心裡空空的樣子。', example: '他找不到路，＿＿的站在路口。', options: ['茫然', '吉祥', '夜市', '緣分'] },
      { id: 'cw-暮', char: '暮', img: 'cw-sunset-walk.png', charMeaning: '太陽快下山的時候。', word: '日暮', meaning: '太陽快要下山的時候。', example: '＿＿時分，鳥兒都飛回巢了。', options: ['日暮', '彩霞', '勉勵', '苔蘚'] },
      { id: 'cw-祥', char: '祥', img: 'cw-lion-dance.png', charMeaning: '好運、平安。', word: '吉祥', meaning: '代表好運、讓人開心的。', example: '過年時，大家都說＿＿話。', options: ['吉祥', '跳躍', '凝固', '廣場'] },
      { id: 'cw-霞', char: '霞', img: 'cw-colorful-clouds.png', charMeaning: '被陽光照得紅紅黃黃的雲。', word: '彩霞', meaning: '天邊一片五顏六色的雲。', example: '天邊的＿＿，像一條美麗的圍巾。', options: ['彩霞', '銀行', '倒映', '妳們'] },
      { id: 'cw-耀', char: '耀', img: 'cw-sun-shine.png', charMeaning: '發出亮光。', word: '照耀', meaning: '光很亮的照在東西上。', example: '太陽＿＿著大地，花兒都開了。', options: ['照耀', '茫然', '松鼠', '染色'] },
      { id: 'cw-金', char: '金', img: 'cw-goldfish.png', charMeaning: '黃黃亮亮的寶貴金屬。', word: '金魚', meaning: '一種身體紅紅黃黃、養在魚缸裡的魚。', example: '魚缸裡的＿＿，搖著大尾巴游來游去。', options: ['金魚', '日暮', '夜市', '明媚'] },
      { id: 'cw-泰', char: '泰', img: 'cw-calm-kid.png', charMeaning: '平安、安穩。', word: '泰然', meaning: '心裡很平靜，一點也不慌張。', example: '上臺比賽時，她＿＿的唱完一首歌。', options: ['泰然', '吉祥', '跳躍', '緣分'] },
      { id: 'cw-凝', char: '凝', img: 'cw-jelly.png', charMeaning: '從水變硬；專心不動。', word: '凝固', meaning: '水水的東西，慢慢變成硬硬的。', example: '果汁放進冰箱，＿＿成果凍了。', options: ['凝固', '勉勵', '照耀', '苔蘚'] },
      { id: 'cw-銀', char: '銀', img: 'cw-bank.png', charMeaning: '白白亮亮的金屬。', word: '銀行', meaning: '幫大家存錢、領錢的地方。', example: '媽媽把我的紅包存進＿＿。', options: ['銀行', '金魚', '泰然', '彩霞'] }
    ],
    idioms: [
      { id: 'i-集思廣益', situationImg: 'id-class-meeting.png',
        anim: { bg: 'school', a: { a: ['🧒', 20, 64, 12], b: ['👧', 40, 64, 12], c: ['👦', 60, 64, 12], bulb: ['💡', 40, 30, 12, 'h'], star: ['🌟', 80, 40, 12, 'h'] },
          s: [['班上要辦同樂會，大家來想點子。', [['bob', 'a'], ['bob', 'c']]],
            ['你說一個，我說一個。', [['jump', 'a'], ['jump', 'b'], ['jump', 'c']]],
            ['大家的點子合在一起，變成好主意！', [['in', 'bulb'], ['pop', 'bulb'], ['in', 'star'], ['spin', 'star']]]] },
        idiom: '集思廣益', char: '廣', meaning: '大家一起出主意，想出更好的辦法。', example: '要畫班級壁報，我們集思廣益，想出好多點子。', situation: '班上要辦同樂會，大家你說一個、我說一個，合起來想出最好的辦法。',
        fill: { options: ['要辦同樂會，班長請大家＿＿＿＿，一起想點子。', '他一個人關在房間，不想聽別人的話，真是＿＿＿＿。'], clue: '提示：哪一句是大家一起出主意？', explain: '第一句用得對：大家一起想點子。一個人不聽別人的話，剛好相反。' } },
      { id: 'i-一塵不染', situationImg: 'id-clean-room.png',
        anim: { bg: 'room', a: { kid: ['🧒', 24, 64, 12], broom: ['🧹', 40, 66, 12], dust: ['💨', 60, 70, 10], spark: ['✨', 64, 40, 12, 'h'] },
          s: [['房間裡有好多灰塵。', [['wig', 'dust']]],
            ['小明拿掃把，把每個角落都掃乾淨。', [['shake', 'broom'], ['out', 'dust']]],
            ['房間乾淨得亮晶晶！', [['in', 'spark'], ['pop', 'spark'], ['jump', 'kid']]]] },
        idiom: '一塵不染', char: '染', meaning: '非常乾淨，一點灰塵都沒有。', example: '大掃除以後，教室一塵不染。', situation: '小明把房間每個角落都掃乾淨、擦乾淨，一點灰塵都看不到。',
        fill: { options: ['奶奶把廚房擦得＿＿＿＿，亮晶晶的。', '弟弟的房間到處是玩具和灰塵，真是＿＿＿＿。'], clue: '提示：哪一句是說非常乾淨？', explain: '第一句用得對：廚房擦得亮晶晶。到處是灰塵，剛好相反。' } },
      { id: 'i-門庭若市', situationImg: 'id-busy-shop.png',
        anim: { bg: 'park', a: { shop: ['🏪', 50, 50, 18], a: ['🧑', 10, 70, 10], b: ['👩', 90, 70, 10], c: ['👴', 20, 70, 10, 'h'], d: ['👧', 80, 70, 10, 'h'] },
          s: [['這家小吃店的東西又好吃又便宜。', [['pop', 'shop']]],
            ['大家一個接一個走進來。', [['mv', 'a', [40, 70, 800]], ['mv', 'b', [60, 70, 800]]]],
            ['店門口擠滿了人，好熱鬧！', [['in', 'c'], ['in', 'd'], ['bob', 'a'], ['bob', 'b']]]] },
        idiom: '門庭若市', char: '市', meaning: '來的人很多，像市場一樣熱鬧。', example: '這家冰店一到夏天就門庭若市。', situation: '小吃店的東西又好吃又便宜，客人一個接一個來，門口擠滿了人。',
        fill: { options: ['新開的書店＿＿＿＿，大家都排隊進去看書。', '下大雨的夜晚，商店裡一個人也沒有，真是＿＿＿＿。'], clue: '提示：哪一句是說來的人很多、很熱鬧？', explain: '第一句用得對：大家都排隊進書店。一個人也沒有，剛好相反。' } },
      { id: 'i-躍然紙上', situationImg: 'id-lively-drawing.png',
        anim: {
          fix: { a: { cat: ['🐱', 50, 34, 13], kid: ['👧', 22, 62, 14] } },
          bg: 'desk', a: { paper: ['📄', 50, 60, 18], pen: ['🖍️', 72, 52, 10], cat: ['🐱', 50, 58, 12, 'h'], wow: ['❗', 70, 28, 10, 'h'] },
          s: [['小華拿著蠟筆，在紙上畫貓。', [['wig', 'pen']]],
            ['她畫得好像真的一樣。', [['in', 'cat'], ['bob', 'cat']]],
            ['貓咪好像要從紙上跳出來了！', [['jump', 'cat'], ['in', 'wow'], ['pop', 'wow']]]] },
        idiom: '躍然紙上', char: '躍', meaning: '畫的、寫的東西非常生動，好像要從紙上跳出來。', example: '他畫的小狗躍然紙上，好像會叫。', situation: '小華畫的貓咪好像真的一樣，看起來就要從紙上跳出來了。',
        fill: { options: ['哥哥畫的老虎＿＿＿＿，好像會吼叫。', '他畫的房子歪歪扭扭，看不出是什麼，真是＿＿＿＿。'], clue: '提示：哪一句是說畫得非常生動？', explain: '第一句用得對：老虎畫得好像會吼叫。看不出是什麼，剛好相反。' } },
      { id: 'i-耀武揚威', situationImg: 'id-show-off-cat.png',
        anim: {
          fix: { a: { k1: ['👧', 12, 62, 12], k2: ['👦', 92, 62, 12] }, s: { 2: [['mv', 'cat', [60, 64, 1200]], ['mv', 'cat', [32, 64, 1200]]], 3: [['wig', 'cat'], ['shake', 'mouse']] } },
          bg: 'home', a: { cat: ['🐈', 40, 64, 16], mouse: ['🐭', 76, 70, 10], crown: ['👑', 40, 40, 10, 'h'] },
          s: [['大貓抓到一隻老鼠玩具。', [['jump', 'cat']]],
            ['牠抬頭挺胸，走來走去給大家看。', [['in', 'crown'], ['mv', 'cat', [56, 64, 900]], ['mv', 'crown', [56, 40, 900]]]],
            ['好像在說：「我最厲害！」', [['wig', 'cat'], ['shake', 'mouse']]]] },
        idiom: '耀武揚威', char: '耀', meaning: '很得意、很神氣，故意表現自己很厲害。', example: '他贏了一場比賽，就在大家面前耀武揚威。', situation: '大貓抓到老鼠玩具，抬頭挺胸走來走去，好像在說自己最厲害。',
        fill: { options: ['他贏了比賽，就在同學面前＿＿＿＿。', '他輸了比賽，垂頭喪氣的走回家，真是＿＿＿＿。'], clue: '提示：哪一句是很得意、很神氣？', explain: '第一句用得對：贏了比賽很神氣。垂頭喪氣，剛好相反。' } },
      { id: 'i-否極泰來', situationImg: 'id-rain-rainbow.png',
        anim: {
          fix: { a: { k2: ['👧', 48, 66, 13], k3: ['👦', 66, 66, 13] }, at: { rainbow: [50, 26] }, s: { 1: [['shake', 'cloud'], ['shake', 'kid'], ['shake', 'k2'], ['shake', 'k3']], 3: [['in', 'rainbow'], ['jump', 'kid'], ['jump', 'k2'], ['jump', 'k3']] } },
          bg: 'park', a: { kid: ['🧒', 30, 66, 12], cloud: ['🌧️', 50, 24, 14], sun: ['☀️', 74, 22, 12, 'h'], rainbow: ['🌈', 50, 40, 16, 'h'] },
          s: [['下了好幾天的大雨，大家都不能出門。', [['shake', 'cloud'], ['shake', 'kid']]],
            ['終於，雨停了，太陽出來了。', [['out', 'cloud'], ['in', 'sun'], ['spin', 'sun']]],
            ['天上掛著彩虹，大家都好開心！', [['in', 'rainbow'], ['jump', 'kid']]]] },
        idiom: '否極泰來', char: '泰', meaning: '壞的事情過去了，好事就要來了。', example: '叔叔失敗了好幾次，終於否極泰來，開了自己的店。', situation: '下了好多天的雨，大家都好悶，終於雨停了，天上出現了彩虹。',
        fill: { options: ['他生病了好久，現在＿＿＿＿，身體終於好了。', '他一直都很順利，從來沒有遇到壞事，真是＿＿＿＿。'], clue: '提示：哪一句是壞事過去、好事來了？', explain: '第一句用得對：生病好久，終於好起來了。一直很順利，沒有先遇到壞事。' } }
    ],
    fix: [
      { id: 'fx-廣', char: '廣', wrong: '黃', sentence: '公園的廣場上有很多人。', options: ['廣', '黃', '礦'], clue: '這裡是說很大的空地，想一想，哪一個字外面有「广」？', explain: '要改成「廣」。很大的空地是「廣場」；「黃」是黃色的黃，外面沒有「广」。' },
      { id: 'fx-松', char: '松', wrong: '公', sentence: '樹上有一隻松鼠。', options: ['松', '公', '鬆'], clue: '這裡是說一種小動物，想一想，哪一個字的左邊是木字旁？', explain: '要改成「松」。毛茸茸的小動物是「松鼠」；「公」沒有木字旁。' },
      { id: 'fx-蘚', char: '蘚', wrong: '鮮', sentence: '石頭上長了苔蘚。', options: ['蘚', '鮮', '癬'], clue: '這裡是說一種小植物，想一想，哪一個字的上面有草字頭？', explain: '要改成「蘚」。小小綠綠的植物是「苔蘚」；「鮮」是新鮮的鮮。' },
      { id: 'fx-妳', char: '妳', wrong: '奶', sentence: '小美，妳要喝水嗎？', options: ['妳', '奶', '妙'], clue: '這裡是叫一個女生，想一想，哪一個字的右邊是「尔」？', explain: '要改成「妳」。叫女生用「妳」；「奶」是奶奶的奶。' },
      { id: 'fx-染', char: '染', wrong: '梁', sentence: '我們用花瓣幫布染色。', options: ['染', '梁', '柒'], clue: '這裡是說沾上顏色，想一想，哪一個字的上面有「九」？', explain: '要改成「染」。沾上顏色是「染色」；「梁」是屋梁的梁。' },
      { id: 'fx-媚', char: '媚', wrong: '眉', sentence: '春天的陽光好明媚。', options: ['媚', '眉', '楣'], clue: '這裡是說風景很美，想一想，哪一個字的左邊是女字旁？', explain: '要改成「媚」。風景很美、陽光很亮是「明媚」；「眉」是眉毛的眉。' },
      { id: 'fx-市', char: '市', wrong: '布', sentence: '晚上我們去逛夜市。', options: ['市', '布', '巾'], clue: '這裡是說買東西的地方，想一想，哪一個字的上面是一點一橫？', explain: '要改成「市」。晚上逛的地方是「夜市」；「布」是布料的布。' },
      { id: 'fx-緣', char: '緣', wrong: '綠', sentence: '杯子放在桌子邊緣。', options: ['緣', '綠', '錄'], clue: '這裡是說最旁邊的地方，想一想，哪一個字的右邊是「彖」？', explain: '要改成「緣」。最旁邊的地方是「邊緣」；「綠」是綠色的綠。' },
      { id: 'fx-勉', char: '勉', wrong: '免', sentence: '老師勉勵我們要努力。', options: ['勉', '免', '晚'], clue: '這裡是說鼓勵，想一想，哪一個字的右邊有「力」？', explain: '要改成「勉」。鼓勵別人是「勉勵」，右邊有「力」；「免」是免費的免。' },
      { id: 'fx-映', char: '映', wrong: '英', sentence: '山的影子倒映在湖裡。', options: ['映', '英', '央'], clue: '這裡是說影子出現在水面，想一想，哪一個字的左邊是日字旁？', explain: '要改成「映」。影子出現在水面是「倒映」；「英」是英雄的英。' },
      { id: 'fx-躍', char: '躍', wrong: '耀', sentence: '袋鼠用力跳躍。', options: ['躍', '耀', '曜'], clue: '這裡是說用腳跳，想一想，哪一個字的左邊是足字旁？', explain: '要改成「躍」。用腳跳是「跳躍」，左邊是足字旁；「耀」是閃耀的耀。' },
      { id: 'fx-茫', char: '茫', wrong: '忙', sentence: '他迷路了，一臉茫然。', options: ['茫', '忙', '芒'], clue: '這裡是說不知道怎麼辦，想一想，哪一個字的上面有草字頭？', explain: '要改成「茫」。不知道怎麼辦是「茫然」；「忙」是忙碌的忙。' },
      { id: 'fx-暮', char: '暮', wrong: '幕', sentence: '天邊的暮色好美。', options: ['暮', '幕', '墓'], clue: '這裡是說太陽快下山，想一想，哪一個字的下面是「日」？', explain: '要改成「暮」。太陽快下山的樣子是「暮色」；「幕」是布幕的幕。' },
      { id: 'fx-祥', char: '祥', wrong: '洋', sentence: '過年要說吉祥話。', options: ['祥', '洋', '詳'], clue: '這裡是說好運，想一想，哪一個字的左邊是示字旁？', explain: '要改成「祥」。代表好運是「吉祥」；「洋」是海洋的洋。' },
      { id: 'fx-霞', char: '霞', wrong: '蝦', sentence: '傍晚的晚霞紅通通。', options: ['霞', '蝦', '暇'], clue: '這裡是說天上的雲，想一想，哪一個字的上面是雨字頭？', explain: '要改成「霞」。天上紅紅的雲是「晚霞」；「蝦」是一種海裡的動物。' },
      { id: 'fx-耀', char: '耀', wrong: '躍', sentence: '太陽照耀著大地。', options: ['耀', '躍', '濯'], clue: '這裡是說光照在東西上，想一想，哪一個字的左邊是「光」？', explain: '要改成「耀」。光照在東西上是「照耀」；「躍」是跳躍的躍。' },
      { id: 'fx-金', char: '金', wrong: '全', sentence: '魚缸裡有兩條金魚。', options: ['金', '全', '今'], clue: '這裡是說一種紅紅黃黃的魚，想一想，哪一個字的「王」下面有兩點？', explain: '要改成「金」。養在魚缸裡的魚是「金魚」；「全」是全部的全。' },
      { id: 'fx-泰', char: '泰', wrong: '秦', sentence: '他上臺時一點也不慌，很泰然。', options: ['泰', '秦', '奏'], clue: '這裡是說心裡很平靜，想一想，哪一個字的下面像「水」？', explain: '要改成「泰」。心裡很平靜是「泰然」；「秦」的下面是「禾」。' },
      { id: 'fx-凝', char: '凝', wrong: '疑', sentence: '果汁冰久了會凝固。', options: ['凝', '疑', '擬'], clue: '這裡是說變硬，想一想，哪一個字的左邊是兩點水？', explain: '要改成「凝」。水水的東西變硬是「凝固」；「疑」是懷疑的疑。' },
      { id: 'fx-銀', char: '銀', wrong: '根', sentence: '媽媽把錢存進銀行。', options: ['銀', '根', '跟'], clue: '這裡是說存錢的地方，想一想，哪一個字的左邊是金字旁？', explain: '要改成「銀」。存錢的地方是「銀行」；「根」是樹根的根。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿樹」是一種葉子細細尖尖、冬天也綠綠的樹。', sentence: '山上種了好多＿樹。', frame: '＿樹', options: ['松', '鬆'], answer: '松', clue: '提示：這句話在說樹，左邊是木字旁。', explain: '答案是「松」；「鬆」是輕鬆的鬆，上面是「髟」。' },
      { id: 's2', meaning: '「輕＿」是沒有壓力、很自在。', sentence: '放假了，大家都好輕＿。', frame: '輕＿', options: ['鬆', '松'], answer: '鬆', clue: '提示：這個字的上面是「髟」。', explain: '答案是「鬆」；「松」是松樹的松，左邊是木字旁。' },
      { id: 's3', meaning: '「邊＿」是最旁側的地方。', sentence: '不要站在懸崖的邊＿。', frame: '邊＿', options: ['緣', '綠'], answer: '緣', clue: '提示：這個字的右邊是「彖」。', explain: '答案是「緣」；「綠」是綠色的綠，右邊是「彔」。' },
      { id: 's4', meaning: '「＿燈」是路口亮起來、告訴大家可以走的燈。', sentence: '＿燈亮了，我們過馬路。', frame: '＿燈', options: ['綠', '緣'], answer: '綠', clue: '提示：這句話在說顏色，右邊是「彔」。', explain: '答案是「綠」；「緣」是邊緣的緣，右邊是「彖」。' },
      { id: 's5', meaning: '「明＿」是風景很美、陽光很亮。', sentence: '今天天氣明＿，適合去爬山。', frame: '明＿', options: ['媚', '眉'], answer: '媚', clue: '提示：這個字的左邊是女字旁。', explain: '答案是「媚」；「眉」是眉毛的眉，沒有女字旁。' },
      { id: 's6', meaning: '「＿毛」是長在眼睛上面的毛。', sentence: '爺爺的＿毛又白又長。', frame: '＿毛', options: ['眉', '媚'], answer: '眉', clue: '提示：這句話在說臉上的東西，沒有女字旁。', explain: '答案是「眉」；「媚」是明媚的媚，左邊是女字旁。' },
      { id: 's7', meaning: '「晚＿」是傍晚天邊紅紅黃黃的雲。', sentence: '傍晚的晚＿好漂亮。', frame: '晚＿', options: ['霞', '蝦'], answer: '霞', clue: '提示：這個字的上面是雨字頭。', explain: '答案是「霞」；「蝦」是一種海裡的動物，左邊是虫字旁。' },
      { id: 's8', meaning: '「龍＿」是一種很大、有長鬚的海鮮。', sentence: '餐桌上有一隻大龍＿。', frame: '龍＿', options: ['蝦', '霞'], answer: '蝦', clue: '提示：這句話在說海裡的動物，左邊是虫字旁。', explain: '答案是「蝦」；「霞」是晚霞的霞，上面是雨字頭。' },
      { id: 's9', meaning: '「＿行」是幫大家存錢的地方。', sentence: '爸爸去＿行領錢。', frame: '＿行', options: ['銀', '根'], answer: '銀', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「銀」；「根」是樹根的根，左邊是木字旁。' },
      { id: 's10', meaning: '「樹＿」是樹長在土裡的部分。', sentence: '大樹的樹＿抓著泥土。', frame: '樹＿', options: ['根', '銀'], answer: '根', clue: '提示：這句話在說樹，左邊是木字旁。', explain: '答案是「根」；「銀」是銀色的銀，左邊是金字旁。' },
      { id: 's11', meaning: '「吉＿」是代表好運。', sentence: '舞獅代表吉＿。', frame: '吉＿', options: ['祥', '洋'], answer: '祥', clue: '提示：這個字的左邊是示字旁。', explain: '答案是「祥」；「洋」是海洋的洋，左邊是三點水。' },
      { id: 's12', meaning: '「海＿」是很大很大的海。', sentence: '鯨魚生活在海＿裡。', frame: '海＿', options: ['洋', '祥'], answer: '洋', clue: '提示：這句話在說水，左邊是三點水。', explain: '答案是「洋」；「祥」是吉祥的祥，左邊是示字旁。' }
    ],
    listen: [
      { id: 'l1', text: '長在潮濕的石頭上，小小綠綠的植物。', answer: 0, options: [{ text: '苔蘚', img: 'moss.png' }, { text: '松針', img: 'pine-needles.png' }, { text: '晚霞', img: 'sunset-clouds.png' }, { text: '都市', img: 'city.png' }] },
      { id: 'l2', text: '人很多、高樓很多、很熱鬧的地方。', answer: 0, options: [{ text: '都市', img: 'city.png' }, { text: '邊緣', img: 'edge.png' }, { text: '廣大', img: 'wide-field.png' }, { text: '暮色', img: 'dusk.png' }] },
      { id: 'l3', text: '太陽下山時，天邊紅紅黃黃的雲。', answer: 0, options: [{ text: '晚霞', img: 'sunset-clouds.png' }, { text: '銀色', img: 'silver.png' }, { text: '苔蘚', img: 'moss.png' }, { text: '歡躍', img: 'leap-joy.png' }] },
      { id: 'l4', text: '開心得跳起來。', answer: 0, options: [{ text: '歡躍', img: 'leap-joy.png' }, { text: '凝視', img: 'gaze.png' }, { text: '染', img: 'dye.png' }, { text: '安泰', img: 'safe-sleep.png' }] },
      { id: 'l5', text: '眼睛一直專心的看著。', answer: 0, options: [{ text: '凝視', img: 'gaze.png' }, { text: '閃耀', img: 'sparkle.png' }, { text: '奮勉', img: 'hard-work.png' }, { text: '松針', img: 'pine-needles.png' }] },
      { id: 'l6', text: '讓東西沾上顏色。', answer: 0, options: [{ text: '染', img: 'dye.png' }, { text: '映照', img: 'reflect.png' }, { text: '金色', img: 'gold.png' }, { text: '妳', img: 'you-girl.png' }] },
      { id: 'l7', text: '發出一亮一亮的光。', answer: 0, options: [{ text: '閃耀', img: 'sparkle.png' }, { text: '茫茫', img: 'vast-sea.png' }, { text: '祥和', img: 'peaceful.png' }, { text: '邊緣', img: 'edge.png' }] },
      { id: 'l8', text: '又廣又遠，看不到盡頭的樣子。', answer: 0, options: [{ text: '茫茫', img: 'vast-sea.png' }, { text: '都市', img: 'city.png' }, { text: '氣息', img: 'forest-smell.png' }, { text: '晚霞', img: 'sunset-clouds.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '疊字形容詞', noun: '什麼東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出它是怎麼樣的，用疊字說說看。',
      /* 短語一：疊字形容詞＋的＋什麼東西（課本的例子是課文原句，這裡換成自己寫的） */
      intro: { example: '紅紅的蘋果', img: 'pr-red-apple.png',
        parts: [{ text: '紅紅', role: '疊字形容詞' }, { text: '的' }, { text: '蘋果', role: '什麼東西' }],
        explain: '先用疊字說東西是怎麼樣的，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pr-snowman.png', before: '', noun: '雪人', ask: '這是怎麼樣的雪人', look: '再看看圖片，雪人是什麼顏色？', options: ['白白', '黑黑', '綠綠', '紅紅'], clue: '提示：雪是什麼顏色的？', explain: '答案是「白白」，是「白白的雪人」。' },
        { id: 'ph2', img: 'pr-giraffe.png', before: '', noun: '長頸鹿', ask: '這是怎麼樣的長頸鹿', look: '再看看圖片，長頸鹿的脖子長不長？', options: ['高高', '矮矮', '扁扁', '圓圓'], clue: '提示：長頸鹿可以吃到樹頂的葉子。', explain: '答案是「高高」，是「高高的長頸鹿」。' },
        { id: 'ph3', img: 'pr-ball.png', before: '', noun: '皮球', ask: '這是怎麼樣的皮球', look: '再看看圖片，皮球是什麼形狀？', options: ['圓圓', '方方', '尖尖', '扁扁'], clue: '提示：皮球可以滾來滾去。', explain: '答案是「圓圓」，是「圓圓的皮球」。' },
        { id: 'ph4', img: 'pr-candy.png', before: '', noun: '糖果', ask: '這是什麼味道的糖果', look: '再看看圖片，小朋友吃了笑得好開心。', options: ['甜甜', '苦苦', '辣辣', '鹹鹹'], clue: '提示：糖果吃起來是什麼味道？', explain: '答案是「甜甜」，是「甜甜的糖果」。' },
        { id: 'ph5', img: 'pr-soft-cat.png', before: '', noun: '小貓', ask: '摸起來是怎麼樣的小貓', look: '再看看圖片，小貓的毛是不是毛茸茸的？', options: ['軟軟', '硬硬', '尖尖', '刺刺'], clue: '提示：摸摸小貓的毛，是什麼感覺？', explain: '答案是「軟軟」，是「軟軟的小貓」。' },
        { id: 'ph6', img: 'pr-lemon.png', before: '', noun: '檸檬', ask: '吃起來是怎麼樣的檸檬', look: '再看看圖片，小朋友吃了檸檬，臉皺成一團。', options: ['酸酸', '甜甜', '鹹鹹', '辣辣'], clue: '提示：吃檸檬的時候，嘴巴會怎麼樣？', explain: '答案是「酸酸」，是「酸酸的檸檬」。' },
        { id: 'ph7', img: 'pr-ice-drink.png', before: '', noun: '冰紅茶', ask: '喝起來是怎麼樣的冰紅茶', look: '再看看圖片，杯子裡是不是有冰塊？', options: ['涼涼', '熱熱', '燙燙', '暖暖'], clue: '提示：加了冰塊的飲料，喝起來是什麼感覺？', explain: '答案是「涼涼」，是「涼涼的冰紅茶」。' },
        { id: 'ph8', img: 'pr-blue-sea.png', before: '', noun: '大海', ask: '這是怎麼樣的大海', look: '再看看圖片，大海是什麼顏色？', options: ['藍藍', '紅紅', '黃黃', '黑黑'], clue: '提示：晴天的大海，是什麼顏色？', explain: '答案是「藍藍」，是「藍藍的大海」。' }
      ],
      say: [],
      /* 第二個短語：怎麼樣的＋怎麼樣的＋什麼東西（課本的例子換成自己寫的） */
      phrase2: {
        intro: { example: '可愛的調皮的小貓', img: 'pz-naughty-cat.png',
          parts: [{ text: '可愛的', role: '怎麼樣的（一）' }, { text: '調皮的', role: '怎麼樣的（二）' }, { text: '小貓', role: '什麼東西' }],
          explain: '用兩個「怎麼樣的」來形容，最後說是什麼東西，讓人更清楚它的樣子。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-watermelon.png', before: '', join: '', noun: '冰涼的西瓜', ask: '這是怎麼樣的、冰涼的西瓜', look: '再看看圖片，西瓜紅紅的，看起來好吃嗎？', options: ['香甜的', '吵鬧的', '生氣的', '害羞的'], clue: '提示：西瓜吃起來是什麼味道？', explain: '答案是「香甜的」，完整的短語是「香甜的冰涼的西瓜」。' },
          { id: 'p2-pz2', img: 'pz-train.png', before: '', join: '', noun: '方便的火車', ask: '這是怎麼樣的、方便的火車', look: '再看看圖片，火車是不是開得好快？', options: ['快速的', '傷心的', '香甜的', '柔軟的'], clue: '提示：火車咻的一聲就開過去了。', explain: '答案是「快速的」，完整的短語是「快速的方便的火車」。' },
          { id: 'p2-pz3', img: 'pz-pillow.png', before: '', join: '', noun: '舒服的枕頭', ask: '這是怎麼樣的、舒服的枕頭', look: '再看看圖片，枕頭是不是一壓就凹下去？', options: ['柔軟的', '快速的', '吵鬧的', '尖尖的'], clue: '提示：摸摸枕頭，是軟的還是硬的？', explain: '答案是「柔軟的」，完整的短語是「柔軟的舒服的枕頭」。' },
          { id: 'p2-pz4', img: 'pz-teacher.png', before: '', join: '', noun: '溫柔的老師', ask: '這是怎麼樣的、溫柔的老師', look: '再看看圖片，老師是不是笑著跟小朋友說話？', options: ['親切的', '冰涼的', '堅硬的', '快速的'], clue: '提示：老師笑咪咪的，讓人很想靠近。', explain: '答案是「親切的」，完整的短語是「親切的溫柔的老師」。' },
          { id: 'p2-pz5', img: 'pz-fireworks.png', before: '', join: '', noun: '美麗的煙火', ask: '這是怎麼樣的、美麗的煙火', look: '再看看圖片，煙火是不是又亮又多彩？', options: ['燦爛的', '柔軟的', '冰涼的', '安靜的'], clue: '提示：煙火在夜空中閃閃發亮。', explain: '答案是「燦爛的」，完整的短語是「燦爛的美麗的煙火」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-watermelon.png', parts: ['香甜的', '冰涼的', '西瓜'] },
          { id: 'pz2', img: 'pz-train.png', parts: ['快速的', '方便的', '火車'] },
          { id: 'pz3', img: 'pz-pillow.png', parts: ['柔軟的', '舒服的', '枕頭'] },
          { id: 'pz4', img: 'pz-teacher.png', parts: ['親切的', '溫柔的', '老師'] },
          { id: 'pz5', img: 'pz-fireworks.png', parts: ['燦爛的', '美麗的', '煙火'] }
        ]
      },
      words: [
        { word: '氣息', meaning: '聞到的味道，也指一種感覺。', img: 'forest-smell.png' },
        { word: '茫茫', meaning: '又廣又遠，看不清楚、看不到盡頭的樣子。', img: 'vast-sea.png' }
      ],
      choose: [
        { id: 'pw1', word: '氣息', options: ['走進麵包店，到處都是麵包的香甜氣息。', '我把氣息放進書包裡，帶去學校。'], clue: '提示：想一想，「氣息」是聞到、感覺到的，還是拿在手上的？', explain: '第一句用得對：麵包店裡聞到香甜的味道。氣息拿不起來，不能放進書包。' },
        { id: 'pw2', word: '茫茫', options: ['站在海邊，只看到茫茫的大海。', '我的鉛筆盒小小的、茫茫的。'], clue: '提示：想一想，「茫茫」是說很大很遠，還是很小？', explain: '第一句用得對：大海又廣又遠，看不到盡頭。鉛筆盒很小，不能說茫茫。' }
      ],
      make: [
        { id: 'pm1', word: '氣息', clue: '提示：想想看，你去過哪裡，聞到了什麼味道或感覺？', model: '一打開窗戶，就聞到雨後青草的氣息。' },
        { id: 'pm2', word: '茫茫', clue: '提示：想想看，什麼東西又廣又遠，看不到盡頭？', model: '下大霧了，外面一片白茫茫。' }
      ]
    },
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把東西寫得像人一樣，會帶東西、會看、會說話。', example: '課文裡，淡水河會「帶來」快樂，明月會「凝視」淡水河，就像人一樣。',
          show: { sentence: '小河一邊唱歌，一邊往前走。', mark: ['唱歌', '往前走'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '月亮溫柔的看著睡著的小鎮。', answer: true, mark: ['溫柔的看著'], clue: '提示：月亮有沒有眼睛？會不會溫柔？', explain: '是擬人：月亮沒有眼睛，把它寫得像人一樣在看。' },
            { id: 'rh-pe-y2', sentence: '月亮照在小鎮上。', answer: false, clue: '提示：這句話裡的月亮，有沒有做人才會做的事？', explain: '不是擬人：這句話只是說月光照下來。' }
          ],
          pick: [
            { id: 'rh-pe-p1', mark: ['伸懶腰'], options: ['太陽從山後面伸懶腰。', '太陽從山後面出來了。'], clue: '提示：哪一句的太陽，做了人才會做的事？', explain: '「太陽伸懶腰」是擬人：太陽不會伸懶腰。' },
            { id: 'rh-pe-p2', mark: ['笑著跟我打招呼'], options: ['路邊的小花笑著跟我打招呼。', '路邊開了一朵小花。'], clue: '提示：小花會不會笑、會不會打招呼？', explain: '「小花笑著跟我打招呼」是擬人：小花不會笑。' },
            { id: 'rh-pe-p3', mark: ['害羞的躲到雲後面'], options: ['月亮害羞的躲到雲後面。', '月亮被雲遮住了。', '月亮圓得像一面鏡子。'], clue: '提示：月亮會不會害羞？', explain: '「月亮害羞的躲起來」是擬人：月亮不會害羞。' },
            { id: 'rh-pe-p4', mark: ['輕輕的哼著歌'], options: ['海浪輕輕的哼著歌。', '海浪打上沙灘。', '海浪白得像棉花。'], clue: '提示：哪一句的海浪，像人一樣在做事？', explain: '「海浪哼著歌」是擬人：海浪不會唱歌。' },
            { id: 'rh-pe-p5', mark: ['點點頭'], options: ['大樹在風中點點頭。', '大樹被風吹得搖來搖去。', '大樹像一把大雨傘。', '大樹有好多葉子。'], clue: '提示：大樹有沒有頭？', explain: '「大樹點點頭」是擬人：大樹沒有頭。' },
            { id: 'rh-pe-p6', mark: ['眨著眼睛'], options: ['星星在天上眨著眼睛。', '天上有好多星星。', '星星亮得像鑽石。', '星星一閃一閃的。'], clue: '提示：星星有沒有眼睛？', explain: '「星星眨著眼睛」是擬人：星星沒有眼睛。' }
          ] },
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文裡有「靜靜的」淡水河、「茫茫」暮色、「點點」星光。',
          show: { sentence: '小河彎彎的，水清清的。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '湖水綠綠的，好漂亮。', answer: true, clue: '提示：這句話裡，有沒有同一個字連在一起？', explain: '是疊字：「綠綠」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '湖水是綠色的，好漂亮。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['夜空中有點點星光。', '夜空中有很多星光。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「點點」是疊字。' },
            { id: 'rh-re-p2', options: ['河水靜靜的流著。', '河水很安靜的流著。'], clue: '提示：仔細聽，哪一句多了重複的字？', explain: '「靜靜」是疊字。' },
            { id: 'rh-re-p3', options: ['天空藍藍的。', '天空是藍色的。', '天空像一塊藍布。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「藍藍」是疊字。' },
            { id: 'rh-re-p4', options: ['夕陽紅紅的，好像在發燒。', '夕陽很紅。', '夕陽像一顆大橘子。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「紅紅」是疊字。' },
            { id: 'rh-re-p5', options: ['小船慢慢的划過河面。', '小船划過河面。', '小船像一片葉子。', '小船在河上散步。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「慢慢」是疊字。' },
            { id: 'rh-re-p6', options: ['月光亮亮的，照著大地。', '月光照著大地。', '月光像一條白紗。', '月光輕撫著大地。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「亮亮」是疊字。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '晚風輕輕摸著我的臉。', answer: '擬人', clue: '提示：晚風有沒有手？會不會摸東西？', explain: '答案是「擬人」：晚風沒有手，把它寫得像人一樣在摸。' },
        { id: 'rh2', sentence: '小溪開心的跑下山去。', answer: '擬人', clue: '提示：小溪會不會開心？會不會跑？', explain: '答案是「擬人」：小溪不會跑，把它寫得像人一樣。' },
        { id: 'rh3', sentence: '草地綠綠的，花兒香香的。', answer: '疊字', clue: '提示：找找看，有沒有同一個字連在一起？', explain: '答案是「疊字」：「綠綠」、「香香」是同一個字連在一起。' },
        { id: 'rh4', sentence: '遠遠的山上，有一座小房子。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連著說？', explain: '答案是「疊字」：「遠遠」是同一個字連在一起。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B04 = d; }
})(this);

/* 三下第 5 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者一家人、嬸嬸和製茶師傅', '王羲之和王獻之', '老師和全班同學', '警察和小偷'], paras: [1, 3], why: '嬸嬸帶作者一家人去鹿谷，製茶師傅介紹烏龍茶。' },
      { id: 'wh-shi', key: '事', options: ['到鹿谷看茶園、參觀製茶、喝茶', '去海邊撿貝殼、玩沙', '去動物園看大象', '在家裡打掃房間'], paras: [2, 4], why: '他們看了滿山的茶園，參觀烏龍茶的製作，還喝了茶。' },
      { id: 'wh-time', key: '時', options: ['上星期', '去年冬天', '昨天晚上', '很久很久以前'], paras: [1], why: '課文一開始就說，是上星期去的。' },
      { id: 'wh-di', key: '地', options: ['南投縣鹿谷鄉', '臺北的夜市', '花蓮的海邊', '學校的操場'], paras: [1, 2], why: '嬸嬸的家在南投縣的鹿谷鄉，那裡有凍頂山的茶園。' },
      { id: 'wh-wu', key: '物', options: ['凍頂烏龍茶', '牛舌餅', '珍珠奶茶', '鳳梨酥'], paras: [3], why: '他們參觀的是凍頂烏龍茶的製作過程。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qe: 'infer',
      qi: 'interpret', qj: 'interpret', k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['把「香」和「鄉」念念看，聲音像不像？', '課文前面把鹿谷叫做什麼？'], why: '「香」和「鄉」念起來一樣。作者說「遇見茶香」，同時也在說鹿谷是「茶鄉」，所以特別加上引號。' },
      qj: { think: ['嬸嬸說種茶樹要什麼條件？鹿谷有沒有？', '師傅做茶的時候，一步一步做得仔不仔細？'], why: '鹿谷的天氣很適合種茶，師傅製茶又照著步驟、很用心，所以凍頂烏龍茶特別有名。' }
    },
    talkChoices: {
      k1: { good: ['我去過宜蘭，那裡有好吃的牛舌餅。', '我去過屏東，那裡的蓮霧好甜。'], bad: ['我去過我的房間，那裡有一張床。', '我去過學校，那裡的特產是作業。'], why: '特產是一個地方特別有名、別的地方比較少的東西。房間的床、學校的作業，都不是特產。' },
      k2: { good: ['奶奶煮的雞湯好香，我想慢慢的喝。', '媽媽做的蛋糕好好吃，我一小口一小口的吃。'], bad: ['我一口氣把飯吞下去，不知道是什麼味道。', '我大口喝完白開水，一點感覺也沒有。'], why: '細細品味，是慢慢吃、慢慢喝，好好感受它的味道。一口吞下去、沒有感覺，就不是品味。' }
    },
    hanzi: [
      { id: 'h-茶', combo: { type: '形聲字', pict: '上面是草字頭，下面像一個人站在樹下。用植物的葉子泡出來的飲料，就是「茶」。' }, char: '茶', zhuyin: 'ㄔㄚˊ', radical: '艸', strokes: 10, words: ['茶鄉', '茶杯'], say: '茶，茶杯的茶', cloze: '＿杯', img: 'oolong.png', options: ['茶', '荼', '答', '搽'], clue: '這個字的上面是草字頭，下面是「人」和「木」。', explain: '答案是「茶」；「荼」的下面是「余」，「答」的上面是竹字頭，「搽」的左邊是提手旁。', parts: ['艹', '人', '木'], story: '上面是草字頭，和植物有關，下面像一個人在樹下。把植物的葉子拿來泡水喝，就是「茶」。', sentence: '爺爺每天早上都要喝一杯茶。' },
      { id: 'h-鄉', combo: { type: '會意字', pict: '很久以前，「鄉」像兩個人面對面，中間放著一碗飯。大家住在一起、一起吃飯的地方，就是「鄉」。' }, char: '鄉', zhuyin: 'ㄒㄧㄤ', radical: '邑', strokes: 12, words: ['茶鄉', '鄉下'], say: '鄉，鄉下的鄉', cloze: '＿下', img: 'tea-hometown.png', options: ['鄉', '卿', '響', '嚮'], clue: '這個字的中間像一碗飯，右邊是「阝」。', explain: '答案是「鄉」；「卿」的右邊是「卩」，「響」的下面是「音」，「嚮」的下面是「向」。', parts: ['乡', '皀', '阝'], story: '很久以前，「鄉」像兩個人面對面，中間放著一碗飯。大家住在一起、一起吃飯的地方，就是「鄉」。', sentence: '過年時，我們回鄉下看外婆。' },
      { id: 'h-城', combo: { layout: 'lr', parts: [['土', 'm', '泥土'], ['成', 's', '']] }, char: '城', zhuyin: 'ㄔㄥˊ', radical: '土', strokes: 9, words: ['山城', '城堡'], say: '城，城堡的城', cloze: '＿堡', img: 'hill-town.png', options: ['城', '成', '誠', '域'], clue: '這個字的左邊是土字旁，右邊是「成」。', explain: '答案是「城」；「成」沒有土字旁，「誠」的左邊是言字旁，「域」的右邊是「或」。', parts: ['土', '成'], story: '左邊是土字旁，右邊的「成」念起來像「城」。很久以前用土堆成高高的牆，圍起來保護大家，就是「城」。', sentence: '沙灘上有一座沙子堆成的城。', build: { layout: 'lr', show: ['？', '成'], answer: '土', options: ['土', '言', '木', '扌'], clue: '想一想：很久以前的城牆，是用什麼堆起來的？' } },
      { id: 'h-霧', combo: { layout: 'tb', parts: [['雨', 'm', '天氣'], ['務', 's', '']] }, char: '霧', zhuyin: 'ㄨˋ', radical: '雨', strokes: 19, words: ['雲霧', '起霧'], say: '霧，起霧的霧', cloze: '起＿', img: 'misty-hill.png', options: ['霧', '務', '露', '霸'], clue: '這個字的上面是雨字頭，下面是「務」。', explain: '答案是「霧」；「務」沒有雨字頭，「露」的下面是「路」，「霸」的下面是「革」和「月」。', parts: ['雨', '務'], story: '上面是雨字頭，和天氣有關，下面的「務」念起來像「霧」。飄在空中、白白濛濛的小水滴，就是「霧」。', sentence: '清晨的山上起了大霧。', build: { layout: 'tb', show: ['？', '務'], answer: '雨', options: ['雨', '艹', '竹', '穴'], clue: '想一想：霧和下雪一樣，都是天氣，上面要放什麼部首？' } },
      { id: 'h-參', combo: { type: '象形字', pict: '很久以前，「參」像一個人頭上有三顆亮亮的星星。後來借來說加入、一起去看。' }, char: '參', zhuyin: 'ㄘㄢ', radical: '厶', strokes: 11, words: ['參觀', '參加'], say: '參，參加的參', cloze: '＿加', img: 'visit.png', options: ['參', '慘', '摻', '珍'], clue: '這個字的上面有三個「厶」，下面是「人」和三撇。', explain: '答案是「參」；「慘」的左邊是豎心旁，「摻」的左邊是提手旁，「珍」的左邊是玉字旁。', parts: ['厶', '厶', '厶', '人', '彡'], story: '很久以前，「參」像一個人頭上有三顆亮亮的星星。後來借來說加入、一起去看，像「參加」、「參觀」。', sentence: '我參加了學校的合唱團。' },
      { id: 'h-烏', combo: { type: '象形字', pict: '「烏」很像「鳥」，只是眼睛那一點不見了。烏鴉全身黑黑的，看不到眼睛，所以「烏」就是黑色。' }, char: '烏', zhuyin: 'ㄨ', radical: '火', strokes: 10, words: ['烏龍茶', '烏雲'], say: '烏，烏雲的烏', cloze: '＿雲', img: 'oolong.png', options: ['烏', '鳥', '島', '馬'], clue: '這個字和小鳥的「鳥」很像，只是少了一點。', explain: '答案是「烏」；「鳥」多了眼睛那一點，「島」的下面是「山」，「馬」是馬兒的馬。', parts: ['烏'], story: '「烏」很像「鳥」，只是少了眼睛那一點。烏鴉全身黑黑的，看不到眼睛，所以「烏」就是黑色。', sentence: '天上飄來一大片烏雲，快下雨了。' },
      { id: 'h-龍', combo: { type: '象形字', pict: '很久以前，「龍」像一隻頭上有角、張著大嘴、身體長長彎彎的動物。' }, char: '龍', zhuyin: 'ㄌㄨㄥˊ', radical: '龍', strokes: 16, words: ['烏龍茶', '恐龍'], say: '龍，恐龍的龍', cloze: '恐＿', img: 'oolong.png', options: ['龍', '籠', '聾', '龐'], clue: '這個字自己就是一個部首，上面沒有竹字頭，下面沒有「耳」。', explain: '答案是「龍」；「籠」的上面是竹字頭，「聾」的下面是「耳」，「龐」的外面是「广」。', parts: ['立', '月', '𢀖'], story: '很久以前，「龍」像一隻頭上有角、張著大嘴、身體長長彎彎的動物，是故事裡最厲害的神獸。', sentence: '端午節可以看划龍舟比賽。' },
      { id: 'h-程', combo: { layout: 'lr', parts: [['禾', 'm', '稻子'], ['呈', 's', '']] }, char: '程', zhuyin: 'ㄔㄥˊ', radical: '禾', strokes: 12, words: ['過程', '課程'], say: '程，課程的程', cloze: '課＿', img: 'process.png', options: ['程', '呈', '稈', '理'], clue: '這個字的左邊是禾字旁，右邊是「呈」。', explain: '答案是「程」；「呈」沒有禾字旁，「稈」的右邊是「旱」，「理」的左邊是玉字旁。', parts: ['禾', '呈'], story: '左邊是禾字旁，右邊的「呈」念起來像「程」。很久以前用稻子來量長短，後來「程」就是一段一段的路、一步一步的順序。', sentence: '回家的路程要走十分鐘。', build: { layout: 'lr', show: ['？', '呈'], answer: '禾', options: ['禾', '木', '王', '口'], clue: '想一想：「稻」和「種」的左邊，都是這個部首。' } },
      { id: 'h-傅', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['尃', 's', '']] }, char: '傅', zhuyin: 'ㄈㄨˋ', radical: '人', strokes: 12, words: ['師傅'], say: '傅，師傅的傅', cloze: '師＿', img: 'master.png', options: ['傅', '博', '傳', '縛'], clue: '這個字的左邊是單人旁，右邊是「尃」。', explain: '答案是「傅」；「博」的左邊是「十」，「傳」的右邊是「專」，「縛」的左邊是糸字旁。', parts: ['亻', '尃'], story: '左邊是單人旁，右邊的「尃」念起來像「傅」。教別人本事、帶著大家做事的人，就是「傅」。', sentence: '麵包店的師傅很早就起床揉麵團。', build: { layout: 'lr', show: ['？', '尃'], answer: '亻', options: ['亻', '十', '糸', '扌'], clue: '想一想：師傅是一個人，左邊要放什麼部首？' } },
      { id: 'h-摘', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['啇', 's', '']] }, char: '摘', zhuyin: 'ㄓㄞ', radical: '手', strokes: 14, words: ['摘', '採摘'], say: '摘，採摘的摘', cloze: '採＿', img: 'pick-leaf.png', options: ['摘', '滴', '適', '敵'], clue: '這個字的左邊是提手旁，右邊是「啇」。', explain: '答案是「摘」；「滴」的左邊是三點水，「適」有辵字旁，「敵」的右邊是「攵」。', parts: ['扌', '啇'], story: '左邊是提手旁，和手有關，右邊的「啇」念起來像「摘」。用手把花、果子拿下來，就是「摘」。', sentence: '我們去果園摘草莓。', build: { layout: 'lr', show: ['？', '啇'], answer: '扌', options: ['扌', '氵', '亻', '木'], clue: '想一想：把果子拿下來要用什麼？左邊要放這個部首。' } },
      { id: 'h-晒', combo: { layout: 'lr', parts: [['日', 'm', '太陽'], ['西', 's', '']] }, char: '晒', zhuyin: 'ㄕㄞˋ', radical: '日', strokes: 10, words: ['晒', '日晒'], say: '晒，日晒的晒', cloze: '日＿', img: 'sun-dry.png', options: ['晒', '西', '洒', '酒'], clue: '這個字的左邊是日字旁，右邊是「西」。', explain: '答案是「晒」；「西」沒有日字旁，「洒」和「酒」的左邊是三點水。', parts: ['日', '西'], story: '左邊是日字旁，就是太陽，右邊的「西」念起來有點像「晒」。放在太陽下面照，就是「晒」。', sentence: '媽媽把棉被拿到陽臺晒太陽。', build: { layout: 'lr', show: ['？', '西'], answer: '日', options: ['日', '氵', '目', '木'], clue: '想一想：晒東西要靠什麼？左邊要放這個部首。' } },
      { id: 'h-酵', combo: { layout: 'lr', parts: [['酉', 'm', '酒罈'], ['孝', 's', '']] }, char: '酵', zhuyin: 'ㄐㄧㄠˋ', radical: '酉', strokes: 14, words: ['發酵', '酵母'], say: '酵，酵母的酵', cloze: '＿母', img: 'ferment.png', options: ['酵', '孝', '哮', '酷'], clue: '這個字的左邊是「酉」，右邊是「孝」。', explain: '答案是「酵」；「孝」沒有「酉」，「哮」的左邊是口字旁，「酷」的右邊是「告」。', parts: ['酉', '孝'], story: '左邊的「酉」很久以前像一個酒罈子，右邊的「孝」念起來有點像「酵」。食物放在罈子裡，慢慢變味道，就是「酵」。', sentence: '麵團發酵以後，變得又大又軟。', build: { layout: 'lr', show: ['？', '孝'], answer: '酉', options: ['酉', '口', '日', '木'], clue: '想一想：很久以前，食物是放在什麼裡面慢慢變味道的？' } },
      { id: 'h-揉', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['柔', 's', '']] }, char: '揉', zhuyin: 'ㄖㄡˊ', radical: '手', strokes: 12, words: ['揉', '揉麵'], say: '揉，揉麵的揉', cloze: '＿麵', img: 'knead.png', options: ['揉', '柔', '採', '揍'], clue: '這個字的左邊是提手旁，右邊是「柔」。', explain: '答案是「揉」；「柔」沒有提手旁，「採」的右邊是「采」，「揍」的右邊是「奏」。', parts: ['扌', '柔'], story: '左邊是提手旁，右邊的「柔」是軟軟的。用手把東西搓得軟軟的，就是「揉」。', sentence: '眼睛癢的時候，不要用手揉。', build: { layout: 'lr', show: ['？', '柔'], answer: '扌', options: ['扌', '木', '氵', '亻'], clue: '想一想：搓麵團要用什麼？左邊要放這個部首。' } },
      { id: 'h-乾', combo: { type: '形聲字', pict: '左邊像太陽從草叢中升起，右邊的「乞」念起來有點像「乾」。太陽出來，把水晒乾，就是「乾」。' }, char: '乾', zhuyin: 'ㄍㄢ', radical: '乙', strokes: 11, words: ['乾燥', '餅乾'], say: '乾，餅乾的乾', cloze: '餅＿', img: 'dry.png', options: ['乾', '幹', '軋', '朝'], clue: '這個字的右邊是「乞」。', explain: '答案是「乾」，右邊是「乞」；「幹」的右邊是「干」，「軋」的左邊是「車」，「朝」的右邊是「月」。', parts: ['𠦝', '乞'], story: '左邊像太陽從草叢中升起，右邊的「乞」念起來有點像「乾」。太陽出來把水晒掉，東西就「乾」了。', sentence: '衣服晒了一整天，終於乾了。' },
      { id: 'h-燥', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['喿', 's', '']] }, char: '燥', zhuyin: 'ㄗㄠˋ', radical: '火', strokes: 17, words: ['乾燥', '燥熱'], say: '燥，燥熱的燥', cloze: '＿熱', img: 'dry.png', options: ['燥', '澡', '躁', '操'], clue: '這個字的左邊是火字旁，右邊是「喿」。', explain: '答案是「燥」；「澡」的左邊是三點水，「躁」的左邊是足字旁，「操」的左邊是提手旁。', parts: ['火', '喿'], story: '左邊是火字旁，右邊的「喿」念起來像「燥」。用火烤，水分都不見了，就是「燥」。', sentence: '冬天天氣乾燥，嘴唇容易裂開。', build: { layout: 'lr', show: ['？', '喿'], answer: '火', options: ['火', '氵', '⻊', '扌'], clue: '想一想：要讓水分不見，要用什麼來烤？' } },
      { id: 'h-烘', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['共', 's', '']] }, char: '烘', zhuyin: 'ㄏㄨㄥ', radical: '火', strokes: 10, words: ['烘焙', '烘乾'], say: '烘，烘乾的烘', cloze: '＿乾', img: 'roast.png', options: ['烘', '哄', '洪', '拱'], clue: '這個字的左邊是火字旁，右邊是「共」。', explain: '答案是「烘」；「哄」的左邊是口字旁，「洪」的左邊是三點水，「拱」的左邊是提手旁。', parts: ['火', '共'], story: '左邊是火字旁，右邊的「共」念起來像「烘」。靠近火，讓東西變熱、變乾，就是「烘」。', sentence: '奶奶在暖爐旁邊烘手。', build: { layout: 'lr', show: ['？', '共'], answer: '火', options: ['火', '口', '氵', '扌'], clue: '想一想：讓東西變熱變乾，左邊要放什麼部首？' } },
      { id: 'h-焙', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['咅', 's', '']] }, char: '焙', zhuyin: 'ㄅㄟˋ', radical: '火', strokes: 12, words: ['烘焙'], say: '焙，烘焙的焙', cloze: '烘＿', img: 'roast.png', options: ['焙', '培', '陪', '倍'], clue: '這個字的左邊是火字旁，右邊是「咅」。', explain: '答案是「焙」；「培」的左邊是土字旁，「陪」的左邊是「阝」，「倍」的左邊是單人旁。', parts: ['火', '咅'], story: '左邊是火字旁，右邊的「咅」念起來像「焙」。用小火慢慢的烤，就是「焙」。', sentence: '姐姐在烘焙教室學做蛋糕。', build: { layout: 'lr', show: ['？', '咅'], answer: '火', options: ['火', '土', '阝', '亻'], clue: '想一想：慢慢的烤要用什麼？左邊要放這個部首。' } },
      { id: 'h-講', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['冓', 's', '']] }, char: '講', zhuyin: 'ㄐㄧㄤˇ', radical: '言', strokes: 17, words: ['講究', '講故事'], say: '講，講故事的講', cloze: '＿故事', img: 'particular.png', options: ['講', '構', '購', '溝'], clue: '這個字的左邊是言字旁，右邊是「冓」。', explain: '答案是「講」；「構」的左邊是木字旁，「購」的左邊是「貝」，「溝」的左邊是三點水。', parts: ['言', '冓'], story: '左邊是言字旁，和說話有關，右邊的「冓」念起來有點像「講」。把話說清楚給別人聽，就是「講」。', sentence: '老師講的笑話好好笑。', build: { layout: 'lr', show: ['？', '冓'], answer: '言', options: ['言', '木', '貝', '氵'], clue: '想一想：說故事要用嘴巴說話，左邊要放什麼部首？' } },
      { id: 'h-嘆', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['堇', 's', '']] }, char: '嘆', zhuyin: 'ㄊㄢˋ', radical: '口', strokes: 14, words: ['讚嘆', '嘆氣'], say: '嘆，嘆氣的嘆', cloze: '＿氣', img: 'admire.png', options: ['嘆', '漢', '灘', '艱'], clue: '這個字的左邊是口字旁。', explain: '答案是「嘆」，左邊是口字旁；「漢」和「灘」的左邊是三點水，「艱」的左邊是「堇」。', parts: ['口', '堇'], story: '左邊是口字旁，和嘴巴有關。從嘴巴呼出一口長長的氣，就是「嘆」；看到很棒的東西「哇」一聲，也是「嘆」。', sentence: '考試沒考好，他嘆了一口氣。', build: { layout: 'lr', show: ['？', '堇'], answer: '口', options: ['口', '氵', '扌', '木'], clue: '想一想：呼出長長的氣，要用身體的哪裡？' } },
      { id: 'h-驗', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['僉', 's', '']] }, char: '驗', zhuyin: 'ㄧㄢˋ', radical: '馬', strokes: 23, words: ['體驗', '測驗'], say: '驗，測驗的驗', cloze: '測＿', img: 'experience.png', options: ['驗', '險', '臉', '檢'], clue: '這個字的左邊是馬字旁，右邊是「僉」。', explain: '答案是「驗」；「險」的左邊是「阝」，「臉」的左邊是「月」，「檢」的左邊是木字旁。', parts: ['馬', '僉'], story: '左邊是馬字旁，右邊的「僉」念起來有點像「驗」。很久以前要仔細看馬好不好，後來「驗」就是檢查、試試看。', sentence: '明天要考國語測驗。', build: { layout: 'lr', show: ['？', '僉'], answer: '馬', options: ['馬', '阝', '月', '木'], clue: '想一想：很久以前，人們要仔細檢查哪一種動物？' } }
    ],
    vocab: [
      { id: 'v-茶鄉', word: '茶鄉', meaning: '種了很多茶樹、出產好茶的地方。', example: '這裡滿山都是茶園，是有名的＿＿。', img: 'tea-hometown.png', options: ['茶鄉', '師傅', '揉', '體驗'] },
      { id: 'v-山城', word: '山城', meaning: '建在山上或山邊的小鎮。', example: '這座＿＿的房子，一間一間蓋在山坡上。', img: 'hill-town.png', options: ['山城', '發酵', '晒', '讚嘆'] },
      { id: 'v-雲霧', word: '雲霧', meaning: '飄在山上、白白濛濛的雲和霧氣。', example: '清晨，山頂被＿＿包圍著。', img: 'misty-hill.png', options: ['雲霧', '烘焙', '過程', '摘'] },
      { id: 'v-參觀', cloze: true, clozeOptions: ['參觀', '睡覺', '打掃', '逃走'], word: '參觀', meaning: '到一個地方去看一看、了解一下。', example: '我們去＿＿博物館，看到好多恐龍化石。', img: 'visit.png', options: ['參觀', '乾燥', '山城', '講究'] },
      { id: 'v-烏龍茶', word: '烏龍茶', meaning: '一種臺灣有名的茶，喝起來很香。', example: '爺爺泡了一壺＿＿＿，香味飄滿客廳。', img: 'oolong.png', options: ['烏龍茶', '雲霧', '揉', '體驗'] },
      { id: 'v-過程', word: '過程', meaning: '一件事情從開始到結束的經過。', example: '老師讓我們觀察種子長大的＿＿。', img: 'process.png', options: ['過程', '茶鄉', '晒', '師傅'] },
      { id: 'v-師傅', cloze: true, clozeOptions: ['師傅', '嬰兒', '小狗', '學生'], word: '師傅', meaning: '有好手藝、可以教別人的人。', example: '修車的＿＿一下子就把車修好了。', img: 'master.png', options: ['師傅', '發酵', '讚嘆', '參觀'] },
      { id: 'v-摘', cloze: true, clozeOptions: ['摘', '丟', '踢', '踩'], word: '摘', meaning: '用手把花、果子或葉子拿下來。', example: '果園裡，我們＿了一籃橘子。', img: 'pick-leaf.png', options: ['摘', '烘焙', '山城', '過程'] },
      { id: 'v-晒', cloze: true, clozeOptions: ['晒', '洗', '煮', '冰'], word: '晒', meaning: '放在太陽下面照。', example: '奶奶把蘿蔔切片，拿去＿成菜乾。', img: 'sun-dry.png', options: ['晒', '講究', '雲霧', '揉'] },
      { id: 'v-發酵', word: '發酵', meaning: '食物放一段時間，裡面的小生物讓它變味道、變香。', example: '麵團＿＿以後，變得又大又軟。', img: 'ferment.png', options: ['發酵', '摘', '茶鄉', '乾燥'] },
      { id: 'v-揉', cloze: true, clozeOptions: ['揉', '吹', '看', '聞'], word: '揉', meaning: '用手來回的搓、壓。', example: '媽媽用力＿麵團，準備做饅頭。', img: 'knead.png', options: ['揉', '過程', '參觀', '烏龍茶'] },
      { id: 'v-乾燥', word: '乾燥', meaning: '沒有水分，乾乾的。', example: '沙漠很＿＿，很少下雨。', img: 'dry.png', options: ['乾燥', '晒', '師傅', '雲霧'] },
      { id: 'v-烘焙', cloze: true, clozeOptions: ['烘焙', '冷凍', '清洗', '切開'], word: '烘焙', meaning: '用小火慢慢的烤。', example: '麵包店的師傅正在＿＿香香的麵包。', img: 'roast.png', options: ['烘焙', '山城', '體驗', '摘'] },
      { id: 'v-講究', cloze: true, clozeOptions: ['講究', '隨便', '馬虎', '忘記'], word: '講究', meaning: '很注重，要求做得很好。', example: '阿姨做菜很＿＿，每一樣材料都要新鮮。', img: 'particular.png', options: ['講究', '發酵', '茶鄉', '揉'] },
      { id: 'v-讚嘆', word: '讚嘆', meaning: '覺得很棒，忍不住稱讚。', example: '看到滿天的煙火，大家都＿＿不已。', img: 'admire.png', options: ['讚嘆', '烏龍茶', '乾燥', '參觀'] },
      { id: 'v-體驗', word: '體驗', meaning: '自己親身去做做看、感受看看。', example: '我們到農場＿＿擠牛奶。', img: 'experience.png', options: ['體驗', '過程', '烘焙', '晒'] }
    ],
    charwords: [
      { id: 'cw-茶', char: '茶', img: 'cw-teacup.png', charMeaning: '用葉子泡的飲料。', word: '茶杯', meaning: '用來裝茶喝的杯子。', example: '爺爺把熱茶倒進小小的＿＿裡。', options: ['茶杯', '鄉下', '恐龍', '測驗'] },
      { id: 'cw-鄉', char: '鄉', img: 'cw-countryside.png', charMeaning: '城市以外的地方。', word: '鄉下', meaning: '城市以外，有田、有樹、比較安靜的地方。', example: '外婆住在＿＿，家門口就是稻田。', options: ['鄉下', '城堡', '餅乾', '嘆氣'] },
      { id: 'cw-城', char: '城', img: 'cw-castle.png', charMeaning: '有高牆圍起來的地方。', word: '城堡', meaning: '有高高圍牆和尖塔的大房子。', example: '故事裡的公主住在＿＿裡。', options: ['城堡', '烏雲', '課程', '揉麵'] },
      { id: 'cw-霧', char: '霧', img: 'cw-foggy-road.png', charMeaning: '白白濛濛的小水滴。', word: '起霧', meaning: '空氣裡出現白白濛濛的水氣，看不清楚遠方。', example: '早上＿＿了，開車要小心。', options: ['起霧', '參加', '茶杯', '烘乾'] },
      { id: 'cw-參', char: '參', img: 'cw-join-choir.png', charMeaning: '加入。', word: '參加', meaning: '加入一個活動或比賽。', example: '我想＿＿學校的跑步比賽。', options: ['參加', '採摘', '城堡', '燥熱'] },
      { id: 'cw-烏', char: '烏', img: 'cw-dark-cloud.png', charMeaning: '黑色。', word: '烏雲', meaning: '黑黑的雲，常常代表快要下雨了。', example: '天上飄來一大片＿＿，我們趕快收衣服。', options: ['烏雲', '日晒', '講故事', '師傅'] },
      { id: 'cw-龍', char: '龍', img: 'cw-dinosaur.png', charMeaning: '一種傳說裡的神獸。', word: '恐龍', meaning: '很久很久以前生活在地球上的大型動物。', example: '博物館裡有一隻好大的＿＿化石。', options: ['恐龍', '酵母', '鄉下', '起霧'] },
      { id: 'cw-程', char: '程', img: 'cw-class-schedule.png', charMeaning: '一步一步的順序。', word: '課程', meaning: '學校安排要上的課。', example: '這學期的＿＿有游泳課。', options: ['課程', '餅乾', '參加', '嘆氣'] },
      { id: 'cw-傅', char: '傅', img: 'cw-baker.png', charMeaning: '有手藝的人。', word: '師傅', meaning: '有好手藝、可以教別人的人。', example: '麵包店的＿＿每天很早就起床工作。', options: ['師傅', '烏雲', '燥熱', '測驗'] },
      { id: 'cw-摘', char: '摘', img: 'cw-strawberry.png', charMeaning: '用手拿下來。', word: '採摘', meaning: '用手把花、果子或葉子拿下來。', example: '我們到果園＿＿新鮮的草莓。', options: ['採摘', '恐龍', '課程', '茶杯'] },
      { id: 'cw-晒', char: '晒', img: 'cw-sun-bathe.png', charMeaning: '在太陽下照。', word: '日晒', meaning: '被太陽照著。', example: '夏天＿＿太強，出門要戴帽子。', options: ['日晒', '城堡', '揉麵', '參加'] },
      { id: 'cw-酵', char: '酵', img: 'cw-yeast-bread.png', charMeaning: '讓食物變味道、變鬆軟。', word: '酵母', meaning: '一種很小的生物，可以讓麵包變得鬆鬆軟軟。', example: '做麵包要放一點＿＿，麵團才會變大。', options: ['酵母', '鄉下', '烘乾', '講故事'] },
      { id: 'cw-揉', char: '揉', img: 'cw-knead-dough.png', charMeaning: '用手來回搓壓。', word: '揉麵', meaning: '用手把麵團來回壓、搓。', example: '奶奶＿＿＿做饅頭，我在旁邊幫忙。', options: ['揉麵', '日晒', '茶杯', '恐龍'] },
      { id: 'cw-乾', char: '乾', img: 'cw-cookies.png', charMeaning: '沒有水分。', word: '餅乾', meaning: '一種脆脆的、烤出來的點心。', example: '媽媽烤了一盤香香的＿＿。', options: ['餅乾', '起霧', '酵母', '課程'] },
      { id: 'cw-燥', char: '燥', img: 'cw-hot-day.png', charMeaning: '缺少水分。', word: '燥熱', meaning: '天氣又熱又乾，讓人不舒服。', example: '夏天的午後好＿＿，大家都想吃冰。', options: ['燥熱', '採摘', '城堡', '師傅'] },
      { id: 'cw-烘', char: '烘', img: 'cw-dryer.png', charMeaning: '用火或熱風讓東西變乾。', word: '烘乾', meaning: '用熱熱的風或火，讓濕的東西變乾。', example: '下雨天，媽媽用機器把衣服＿＿。', options: ['烘乾', '烏雲', '參加', '揉麵'] },
      { id: 'cw-焙', char: '焙', img: 'cw-baking-class.png', charMeaning: '用小火慢慢烤。', word: '烘焙', meaning: '用小火慢慢的烤，做出麵包、蛋糕。', example: '姐姐在學＿＿，烤出了第一個蛋糕。', options: ['烘焙', '測驗', '鄉下', '日晒'] },
      { id: 'cw-講', char: '講', img: 'cw-bedtime-story.png', charMeaning: '說話給別人聽。', word: '講故事', meaning: '把一個故事說給別人聽。', example: '睡覺前，爸爸都會＿＿＿給我聽。', options: ['講故事', '酵母', '燥熱', '城堡'] },
      { id: 'cw-嘆', char: '嘆', img: 'cw-sigh.png', charMeaning: '呼出長長的氣。', word: '嘆氣', meaning: '心裡不開心，呼出一口長長的氣。', example: '下雨不能出去玩，弟弟一直＿＿。', options: ['嘆氣', '課程', '採摘', '茶杯'] },
      { id: 'cw-驗', char: '驗', img: 'cw-test-paper.png', charMeaning: '檢查、試試看。', word: '測驗', meaning: '用題目來看看學會了沒有。', example: '明天有數學＿＿，我要好好複習。', options: ['測驗', '烘乾', '恐龍', '餅乾'] }
    ],
    idioms: [
      { id: 'i-衣錦還鄉', situationImg: 'id-come-home.png',
        anim: {
          fix: { bg: 'park', a: { house: ['🏠', 76, 54, 22], man: ['👦', 13, 64, 14], mom: ['👩', 66, 64, 13], dad: ['👨', 88, 64, 13] }, s: { 1: [['bob', 'man']], 2: [['mv', 'man', [46, 64, 1200]]], 3: [['in', 'mom'], ['in', 'dad'], ['jump', 'mom'], ['jump', 'dad']] } },
          bg: 'home', a: { man: ['🧑‍🎓', 14, 64, 12], house: ['🏠', 72, 56, 16], family: ['👨‍👩‍👧', 72, 74, 12, 'h'], star: ['🎉', 50, 28, 12, 'h'] },
          s: [['哥哥到很遠的地方讀書好幾年。', [['bob', 'man']]],
            ['他學成了，開開心心的回家。', [['mv', 'man', [50, 64, 1000]]]],
            ['家人在門口歡迎他，好光榮！', [['in', 'family'], ['in', 'star'], ['pop', 'star']]]] },
        idiom: '衣錦還鄉', char: '鄉', meaning: '在外面努力有了好成就，光榮的回到家鄉。', example: '表姐在國外讀書得了獎，衣錦還鄉。', situation: '哥哥到很遠的地方讀書好幾年，學成以後光榮的回家，家人都好開心。',
        fill: { options: ['叔叔在外地開店成功了，今年＿＿＿＿。', '他一直住在家裡，從來沒有出過門，真是＿＿＿＿。'], clue: '提示：哪一句是在外面努力成功，光榮回家？', explain: '第一句用得對：叔叔在外地成功，光榮回家鄉。一直住在家裡，沒有離開過。' } },
      { id: 'i-愛屋及烏', situationImg: 'id-love-dog-too.png',
        anim: { bg: 'home', a: { kid: ['🧒', 24, 64, 12], friend: ['👧', 50, 64, 12], dog: ['🐶', 72, 70, 10], heart: ['💕', 38, 36, 12, 'h'], heart2: ['💗', 72, 46, 10, 'h'] },
          s: [['小明好喜歡他的好朋友小美。', [['in', 'heart'], ['bob', 'kid']]],
            ['小美養了一隻小狗。', [['wig', 'dog']]],
            ['小明連小美的小狗也一起疼愛。', [['in', 'heart2'], ['pop', 'heart2'], ['jump', 'dog']]]] },
        idiom: '愛屋及烏', char: '烏', meaning: '喜歡一個人，連和他有關的人或東西也一起喜歡。', example: '奶奶很疼我，愛屋及烏，連我的同學也很照顧。', situation: '小明喜歡好朋友小美，連小美養的小狗，也一起疼愛。',
        fill: { options: ['姐姐喜歡偶像，＿＿＿＿，連偶像愛吃的東西也喜歡。', '他討厭下雨，也討厭雨傘，真是＿＿＿＿。'], clue: '提示：哪一句是喜歡一個人，連帶喜歡和他有關的東西？', explain: '第一句用得對：喜歡偶像，連偶像愛吃的也喜歡。第二句說的是討厭。' } },
      { id: 'i-生龍活虎', situationImg: 'id-energetic-kids.png',
        anim: {
          fix: { at: { ball: [62, 74] } },
          bg: 'park', a: { a: ['🏃', 20, 66, 12], b: ['⛹️', 50, 66, 12], c: ['🤸', 78, 66, 12], ball: ['🏀', 50, 40, 9], spark: ['💥', 50, 24, 10, 'h'] },
          s: [['下課鐘響了，大家衝到操場。', [['mv', 'a', [34, 66, 700]]]],
            ['有人跑步，有人打球，有人翻跟斗。', [['jump', 'b'], ['bob', 'ball'], ['spin', 'c']]],
            ['大家都活力滿滿！', [['in', 'spark'], ['pop', 'spark'], ['jump', 'a']]]] },
        idiom: '生龍活虎', char: '龍', meaning: '很有精神、很有活力的樣子。', example: '生病好了以後，弟弟又生龍活虎的到處跑。', situation: '下課鐘一響，大家衝到操場，跑步、打球、翻跟斗，個個活力滿滿。',
        fill: { options: ['球場上的球員個個＿＿＿＿，跑得好快。', '他累得趴在桌上，一點力氣也沒有，真是＿＿＿＿。'], clue: '提示：哪一句是很有精神、很有活力？', explain: '第一句用得對：球員跑得好快，很有活力。累得沒力氣，剛好相反。' } },
      { id: 'i-鵬程萬里', situationImg: 'id-graduation.png',
        anim: {
          fix: { a: { grad: null, p: ['🧑‍💼', 76, 62, 14], g1: ['👦', 28, 64, 13], g2: ['👧', 46, 64, 13], cap: ['🎓', 37, 34, 10] }, at: { bird: [10, 34] }, s: { 1: [['bob', 'p']] } },
          bg: 'sky', a: { bird: ['🦅', 16, 64, 14], cloud: ['☁️', 70, 30, 12], grad: ['🎓', 30, 76, 10], star: ['✨', 84, 20, 10, 'h'] },
          s: [['畢業典禮上，校長祝福大家。', [['bob', 'grad']]],
            ['希望大家像大鳥一樣，飛得又高又遠。', [['mv', 'bird', [60, 30, 1200]]]],
            ['以後的路，又長又美好！', [['in', 'star'], ['spin', 'star'], ['mv', 'bird', [86, 18, 900]]]]] },
        idiom: '鵬程萬里', char: '程', meaning: '祝福別人未來很遠大、很美好。', example: '畢業時，老師祝我們鵬程萬里。', situation: '畢業典禮上，校長祝福畢業生，希望大家像大鳥一樣，飛得又高又遠。',
        fill: { options: ['哥哥要去外國讀書了，我們祝他＿＿＿＿。', '他把作業弄丟了，老師說他＿＿＿＿。'], clue: '提示：哪一句是在祝福別人未來很美好？', explain: '第一句用得對：祝福哥哥未來很美好。弄丟作業，不是祝福的時候。' } },
      { id: 'i-矯揉造作', situationImg: 'id-fake-smile.png',
        anim: { bg: 'room', a: { kid: ['🧒', 50, 62, 16], cam: ['📷', 20, 60, 10], face: ['😬', 50, 34, 12, 'h'] },
          s: [['要拍照了，小明站好。', [['wig', 'cam']]],
            ['他故意擺出好奇怪的姿勢。', [['shake', 'kid'], ['spin', 'kid']]],
            ['笑得一點都不自然。', [['in', 'face'], ['wig', 'face']]]] },
        idiom: '矯揉造作', char: '揉', meaning: '故意裝出來，一點都不自然。', example: '他說話矯揉造作，聽起來好奇怪。', situation: '要拍照的時候，小明故意擺出奇怪的姿勢，笑得一點也不自然。',
        fill: { options: ['她演戲的時候太＿＿＿＿，看起來不像真的。', '他笑得很自然，一點也不做作，真是＿＿＿＿。'], clue: '提示：哪一句是故意裝出來、不自然？', explain: '第一句用得對：演戲太做作，不像真的。笑得很自然，剛好相反。' } },
      { id: 'i-嘆為觀止', situationImg: 'id-amazing-show.png',
        anim: {
          fix: { a: { wow: null, k2: ['👧', 46, 70, 13], k3: ['👦', 68, 70, 13] }, s: { 1: [['bob', 'kid'], ['bob', 'k2'], ['bob', 'k3']], 3: [['wig', 'kid'], ['wig', 'k2'], ['wig', 'k3']] } },
          bg: 'night', a: { kid: ['🧒', 24, 70, 12], fw1: ['🎆', 50, 24, 14, 'h'], fw2: ['🎇', 76, 32, 12, 'h'], wow: ['😮', 24, 50, 10, 'h'] },
          s: [['晚上，大家在等煙火。', [['bob', 'kid']]],
            ['煙火一朵接一朵，好美好美！', [['in', 'fw1'], ['pop', 'fw1'], ['in', 'fw2'], ['pop', 'fw2']]],
            ['大家看得張大嘴巴，覺得太棒了！', [['in', 'wow'], ['jump', 'kid']]]] },
        idiom: '嘆為觀止', char: '嘆', meaning: '看到的東西好到極點，讓人忍不住稱讚。', example: '特技表演太精采了，讓人嘆為觀止。', situation: '晚上的煙火一朵接一朵，又大又美，大家看得張大嘴巴。',
        fill: { options: ['這場魔術表演太神奇了，讓人＿＿＿＿。', '這部卡通好無聊，大家都睡著了，真是＿＿＿＿。'], clue: '提示：哪一句是說看到的東西好到極點？', explain: '第一句用得對：魔術太神奇了。看到睡著，剛好相反。' } }
    ],
    fix: [
      { id: 'fx-茶', char: '茶', wrong: '荼', sentence: '爺爺最愛喝熱茶。', options: ['茶', '荼', '答'], clue: '這裡是說一種飲料，想一想，哪一個字的下面是「人」和「木」？', explain: '要改成「茶」。用葉子泡的飲料是「茶」；「荼」的下面是「余」。' },
      { id: 'fx-鄉', char: '鄉', wrong: '卿', sentence: '外婆住在鄉下。', options: ['鄉', '卿', '響'], clue: '這裡是說城市以外的地方，想一想，哪一個字的右邊是「阝」？', explain: '要改成「鄉」。城市以外的地方是「鄉下」；「卿」的右邊是「卩」。' },
      { id: 'fx-城', char: '城', wrong: '成', sentence: '公主住在城堡裡。', options: ['城', '成', '誠'], clue: '這裡是說有高牆的大房子，想一想，哪一個字的左邊是土字旁？', explain: '要改成「城」。有高牆的大房子是「城堡」；「成」是成功的成。' },
      { id: 'fx-霧', char: '霧', wrong: '務', sentence: '早上山上起了大霧。', options: ['霧', '務', '露'], clue: '這裡是說白白濛濛的水氣，想一想，哪一個字的上面是雨字頭？', explain: '要改成「霧」。白白濛濛的水氣是「霧」；「務」是服務的務。' },
      { id: 'fx-參', char: '參', wrong: '慘', sentence: '我參加了跑步比賽。', options: ['參', '慘', '摻'], clue: '這裡是說加入活動，想一想，哪一個字的左邊沒有豎心旁？', explain: '要改成「參」。加入活動是「參加」；「慘」多了豎心旁。' },
      { id: 'fx-烏', char: '烏', wrong: '鳥', sentence: '天上飄來一大片烏雲。', options: ['烏', '鳥', '島'], clue: '這裡是說黑色的雲，想一想，哪一個字少了一點？', explain: '要改成「烏」。黑色的雲是「烏雲」；「鳥」多了眼睛那一點。' },
      { id: 'fx-龍', char: '龍', wrong: '籠', sentence: '博物館裡有恐龍化石。', options: ['龍', '籠', '聾'], clue: '這裡是說很久以前的大動物，想一想，哪一個字的上面沒有竹字頭？', explain: '要改成「龍」。很久以前的大動物是「恐龍」；「籠」是鳥籠的籠。' },
      { id: 'fx-程', char: '程', wrong: '呈', sentence: '這學期的課程有游泳。', options: ['程', '呈', '理'], clue: '這裡是說學校安排的課，想一想，哪一個字的左邊是禾字旁？', explain: '要改成「程」。學校安排的課是「課程」；「呈」沒有禾字旁。' },
      { id: 'fx-傅', char: '傅', wrong: '博', sentence: '修車的師傅好厲害。', options: ['傅', '博', '傳'], clue: '這裡是說有手藝的人，想一想，哪一個字的左邊是單人旁？', explain: '要改成「傅」。有手藝的人是「師傅」；「博」的左邊是「十」。' },
      { id: 'fx-摘', char: '摘', wrong: '滴', sentence: '我們去果園摘橘子。', options: ['摘', '滴', '適'], clue: '這裡是說用手拿下來，想一想，哪一個字的左邊是提手旁？', explain: '要改成「摘」。用手拿下來是「摘」；「滴」是水滴的滴。' },
      { id: 'fx-晒', char: '晒', wrong: '西', sentence: '把棉被拿去晒太陽。', options: ['晒', '西', '洒'], clue: '這裡是說放在太陽下照，想一想，哪一個字的左邊是日字旁？', explain: '要改成「晒」。放在太陽下照是「晒」；「西」是東西的西。' },
      { id: 'fx-酵', char: '酵', wrong: '孝', sentence: '麵團發酵後變大了。', options: ['酵', '孝', '酷'], clue: '這裡是說食物慢慢變味道，想一想，哪一個字的左邊是「酉」？', explain: '要改成「酵」。食物慢慢變味道是「發酵」；「孝」是孝順的孝。' },
      { id: 'fx-揉', char: '揉', wrong: '柔', sentence: '奶奶用力揉麵團。', options: ['揉', '柔', '採'], clue: '這裡是說用手搓壓，想一想，哪一個字的左邊是提手旁？', explain: '要改成「揉」。用手搓壓是「揉」；「柔」是溫柔的柔。' },
      { id: 'fx-乾', char: '乾', wrong: '幹', sentence: '媽媽烤了一盤餅乾。', options: ['乾', '幹', '朝'], clue: '這裡是說一種點心，想一想，哪一個字的右邊是「乞」？', explain: '要改成「乾」。脆脆的點心是「餅乾」；「幹」是樹幹的幹。' },
      { id: 'fx-燥', char: '燥', wrong: '澡', sentence: '冬天的空氣很乾燥。', options: ['燥', '澡', '躁'], clue: '這裡是說沒有水分，想一想，哪一個字的左邊是火字旁？', explain: '要改成「燥」。沒有水分是「乾燥」；「澡」是洗澡的澡。' },
      { id: 'fx-烘', char: '烘', wrong: '洪', sentence: '下雨天，衣服要用機器烘乾。', options: ['烘', '洪', '哄'], clue: '這裡是說用熱風弄乾，想一想，哪一個字的左邊是火字旁？', explain: '要改成「烘」。用熱風弄乾是「烘乾」；「洪」是洪水的洪。' },
      { id: 'fx-焙', char: '焙', wrong: '培', sentence: '姐姐在學烘焙蛋糕。', options: ['焙', '培', '陪'], clue: '這裡是說用小火慢慢烤，想一想，哪一個字的左邊是火字旁？', explain: '要改成「焙」。用小火慢慢烤是「烘焙」；「培」的左邊是土字旁。' },
      { id: 'fx-講', char: '講', wrong: '購', sentence: '爸爸睡前講故事給我聽。', options: ['講', '購', '構'], clue: '這裡是說說話給別人聽，想一想，哪一個字的左邊是言字旁？', explain: '要改成「講」。說話給別人聽是「講」；「購」是購物的購。' },
      { id: 'fx-嘆', char: '嘆', wrong: '漢', sentence: '他難過的嘆了一口氣。', options: ['嘆', '漢', '灘'], clue: '這裡是說呼出長長的氣，想一想，哪一個字的左邊是口字旁？', explain: '要改成「嘆」。呼出長長的氣是「嘆氣」；「漢」是漢堡的漢。' },
      { id: 'fx-驗', char: '驗', wrong: '險', sentence: '明天有數學測驗。', options: ['驗', '險', '檢'], clue: '這裡是說用題目看看學會沒有，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「驗」。用題目看看學會沒有是「測驗」；「險」是危險的險。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿雲」是黑黑的、快要下雨的雲。', sentence: '天上都是＿雲，要下雨了。', frame: '＿雲', options: ['烏', '鳥'], answer: '烏', clue: '提示：這個字比小鳥的鳥少了一點。', explain: '答案是「烏」；「鳥」是小鳥的鳥，多了一點。' },
      { id: 's2', meaning: '「小＿」是會飛、有翅膀的小動物。', sentence: '樹上有一隻小＿在唱歌。', frame: '小＿', options: ['鳥', '烏'], answer: '鳥', clue: '提示：這句話在說會飛的動物，有眼睛那一點。', explain: '答案是「鳥」；「烏」是烏雲的烏，少了一點。' },
      { id: 's3', meaning: '「＿花」是用手把花拿下來。', sentence: '公園的花不可以隨便＿。', frame: '＿花', options: ['摘', '滴'], answer: '摘', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「摘」；「滴」是水滴的滴，左邊是三點水。' },
      { id: 's4', meaning: '「水＿」是一小顆一小顆的水。', sentence: '葉子上有亮亮的水＿。', frame: '水＿', options: ['滴', '摘'], answer: '滴', clue: '提示：這句話在說水，左邊是三點水。', explain: '答案是「滴」；「摘」是摘花的摘，左邊是提手旁。' },
      { id: 's5', meaning: '「＿眼睛」是用手輕輕搓眼睛。', sentence: '他剛睡醒，一直＿眼睛。', frame: '＿眼睛', options: ['揉', '柔'], answer: '揉', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「揉」；「柔」是溫柔的柔，沒有提手旁。' },
      { id: 's6', meaning: '「溫＿」是說話做事很輕、很和氣。', sentence: '媽媽說話好溫＿。', frame: '溫＿', options: ['柔', '揉'], answer: '柔', clue: '提示：這句話在說人的個性，沒有提手旁。', explain: '答案是「柔」；「揉」是揉麵的揉，左邊是提手旁。' },
      { id: 's7', meaning: '「乾＿」是沒有水分、乾乾的。', sentence: '冬天的空氣好乾＿。', frame: '乾＿', options: ['燥', '澡'], answer: '燥', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燥」；「澡」是洗澡的澡，左邊是三點水。' },
      { id: 's8', meaning: '「洗＿」是用水把全身洗乾淨。', sentence: '玩得滿身汗，要趕快洗＿。', frame: '洗＿', options: ['澡', '燥'], answer: '澡', clue: '提示：這句話在說用水洗身體，左邊是三點水。', explain: '答案是「澡」；「燥」是乾燥的燥，左邊是火字旁。' },
      { id: 's9', meaning: '「測＿」是用題目看看學會了沒有。', sentence: '今天的國語測＿，我考得很好。', frame: '測＿', options: ['驗', '險'], answer: '驗', clue: '提示：這個字的左邊是馬字旁。', explain: '答案是「驗」；「險」是危險的險，左邊是「阝」。' },
      { id: 's10', meaning: '「危＿」是可能會受傷、不安全。', sentence: '在馬路上玩球很危＿。', frame: '危＿', options: ['險', '驗'], answer: '險', clue: '提示：這句話在說不安全，左邊是「阝」。', explain: '答案是「險」；「驗」是測驗的驗，左邊是馬字旁。' },
      { id: 's11', meaning: '「＿堡」是有高牆和尖塔的大房子。', sentence: '我用積木蓋了一座＿堡。', frame: '＿堡', options: ['城', '誠'], answer: '城', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「城」；「誠」是誠實的誠，左邊是言字旁。' },
      { id: 's12', meaning: '「＿實」是不說謊、說真話。', sentence: '做人要＿實，不可以說謊。', frame: '＿實', options: ['誠', '城'], answer: '誠', clue: '提示：這句話在說說話老實，左邊是言字旁。', explain: '答案是「誠」；「城」是城堡的城，左邊是土字旁。' }
    ],
    listen: [
      { id: 'l1', text: '到一個地方去看一看、了解一下。', answer: 0, options: [{ text: '參觀', img: 'visit.png' }, { text: '揉', img: 'knead.png' }, { text: '晒', img: 'sun-dry.png' }, { text: '烘焙', img: 'roast.png' }] },
      { id: 'l2', text: '用手把花、果子或葉子拿下來。', answer: 0, options: [{ text: '摘', img: 'pick-leaf.png' }, { text: '揉', img: 'knead.png' }, { text: '讚嘆', img: 'admire.png' }, { text: '雲霧', img: 'misty-hill.png' }] },
      { id: 'l3', text: '放在太陽下面照。', answer: 0, options: [{ text: '晒', img: 'sun-dry.png' }, { text: '發酵', img: 'ferment.png' }, { text: '師傅', img: 'master.png' }, { text: '山城', img: 'hill-town.png' }] },
      { id: 'l4', text: '用手來回的搓、壓。', answer: 0, options: [{ text: '揉', img: 'knead.png' }, { text: '摘', img: 'pick-leaf.png' }, { text: '乾燥', img: 'dry.png' }, { text: '參觀', img: 'visit.png' }] },
      { id: 'l5', text: '有好手藝、可以教別人的人。', answer: 0, options: [{ text: '師傅', img: 'master.png' }, { text: '茶鄉', img: 'tea-hometown.png' }, { text: '體驗', img: 'experience.png' }, { text: '過程', img: 'process.png' }] },
      { id: 'l6', text: '用小火慢慢的烤。', answer: 0, options: [{ text: '烘焙', img: 'roast.png' }, { text: '晒', img: 'sun-dry.png' }, { text: '雲霧', img: 'misty-hill.png' }, { text: '講究', img: 'particular.png' }] },
      { id: 'l7', text: '飄在山上、白白濛濛的雲和霧氣。', answer: 0, options: [{ text: '雲霧', img: 'misty-hill.png' }, { text: '烏龍茶', img: 'oolong.png' }, { text: '乾燥', img: 'dry.png' }, { text: '摘', img: 'pick-leaf.png' }] },
      { id: 'l8', text: '覺得很棒，忍不住稱讚。', answer: 0, options: [{ text: '讚嘆', img: 'admire.png' }, { text: '發酵', img: 'ferment.png' }, { text: '山城', img: 'hill-town.png' }, { text: '揉', img: 'knead.png' }] }
    ],
    phrase: {
      fillLabels: { before: '', answer: '做什麼＋著＋什麼', noun: '什麼地方' },
      pickName: '看圖選一選', pickSay: '看圖，選出這個地方有什麼，說說看。',
      /* 短語一：是個＋做什麼著什麼＋的＋什麼地方（課本的例子是課文原句，這裡換成自己寫的） */
      intro: { example: '是個開著花朵的花園', img: 'pr-flower-garden.png',
        parts: [{ text: '是個' }, { text: '開著花朵', role: '做什麼＋著＋什麼' }, { text: '的' }, { text: '花園', role: '什麼地方' }],
        explain: '先說「是個」，再說這個地方正在發生什麼（做什麼＋著＋什麼），加上「的」，最後說是什麼地方。' },
      pick: [
        { id: 'ph1', img: 'pr-pond.png', before: '是個', noun: '池塘', ask: '這是個怎麼樣的池塘', look: '再看看圖片，池塘裡有什麼在動？', options: ['游著小魚', '停著汽車', '掛著衣服', '擺著書本'], clue: '提示：池塘的水裡，有什麼小動物？', explain: '答案是「游著小魚」，是「是個游著小魚的池塘」。' },
        { id: 'ph2', img: 'pr-parking-lot.png', before: '是個', noun: '停車場', ask: '這是個怎麼樣的停車場', look: '再看看圖片，停車場裡有什麼？', options: ['停著汽車', '游著小魚', '飄著白雲', '長著青草'], clue: '提示：停車場是放什麼的地方？', explain: '答案是「停著汽車」，是「是個停著汽車的停車場」。' },
        { id: 'ph3', img: 'pr-desk-books.png', before: '是個', noun: '書桌', ask: '這是個怎麼樣的書桌', look: '再看看圖片，書桌上有什麼？', options: ['擺著書本', '飄著雪花', '游著小魚', '停著飛機'], clue: '提示：書桌上整整齊齊放著什麼？', explain: '答案是「擺著書本」，是「是個擺著書本的書桌」。' },
        { id: 'ph4', img: 'pr-balcony.png', before: '是個', noun: '陽臺', ask: '這是個怎麼樣的陽臺', look: '再看看圖片，竹竿上有什麼？', options: ['掛著衣服', '游著鯨魚', '停著火車', '開著櫃子'], clue: '提示：陽臺的竹竿上，晒著什麼？', explain: '答案是「掛著衣服」，是「是個掛著衣服的陽臺」。' },
        { id: 'ph5', img: 'pr-bakery.png', before: '是個', noun: '麵包店', ask: '這是個怎麼樣的麵包店', look: '再看看圖片，麵包店裡有沒有香香的線條？', options: ['飄著香味', '停著汽車', '游著小魚', '掛著月亮'], clue: '提示：走進麵包店，鼻子聞到什麼？', explain: '答案是「飄著香味」，是「是個飄著香味的麵包店」。' },
        { id: 'ph6', img: 'pr-blue-sky.png', before: '是個', noun: '天空', ask: '這是個怎麼樣的天空', look: '再看看圖片，天上有什麼白白的東西？', options: ['飄著白雲', '擺著書本', '停著汽車', '游著小魚'], clue: '提示：晴天的天上，有什麼白白軟軟的？', explain: '答案是「飄著白雲」，是「是個飄著白雲的天空」。' },
        { id: 'ph7', img: 'pr-bus-riders.png', before: '是個', noun: '公車', ask: '這是一輛怎麼樣的公車', look: '再看看圖片，公車的位子上有誰？', options: ['坐著乘客', '長著青草', '游著小魚', '飄著雪花'], clue: '提示：公車上的位子，有人坐嗎？', explain: '答案是「坐著乘客」，是「是個坐著乘客的公車」。' },
        { id: 'ph8', img: 'pr-lawn.png', before: '是個', noun: '草地', ask: '這是個怎麼樣的草地', look: '再看看圖片，地上長了什麼？', options: ['長著青草', '停著汽車', '掛著衣服', '坐著乘客'], clue: '提示：草地上，地面是什麼顏色？長了什麼？', explain: '答案是「長著青草」，是「是個長著青草的草地」。' }
      ],
      say: [],
      /* 第二個短語：對＋什麼＋十分＋怎麼樣（課本的例子換成自己寫的） */
      phrase2: {
        intro: { example: '對小狗十分愛護', img: 'pz-love-dog.png',
          parts: [{ text: '對', role: '對' }, { text: '小狗', role: '什麼人或東西' }, { text: '十分', role: '十分' }, { text: '愛護', role: '怎麼樣' }],
          explain: '先說「對」誰或什麼東西，再用「十分」說心裡的感覺或做法有多深。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-water-plants.png', before: '對', join: '', noun: '十分愛惜', ask: '她對什麼十分愛惜', look: '再看看圖片，她在幫什麼澆水？', options: ['花草', '鉛筆', '鞋子', '石頭'], clue: '提示：她每天幫它們澆水。', explain: '答案是「花草」，完整的短語是「對花草十分愛惜」。' },
          { id: 'p2-pz2', img: 'pz-nurse.png', before: '對', join: '', noun: '十分溫柔', ask: '護理師對誰十分溫柔', look: '再看看圖片，護理師在照顧誰？', options: ['病人', '汽車', '桌子', '書包'], clue: '提示：躺在病床上的是誰？', explain: '答案是「病人」，完整的短語是「對病人十分溫柔」。' },
          { id: 'p2-pz3', img: 'pz-dino-book.png', before: '對', join: '', noun: '十分著迷', ask: '弟弟對什麼十分著迷', look: '再看看圖片，弟弟在看什麼書？', options: ['恐龍', '牙刷', '雨傘', '掃把'], clue: '提示：書上畫著好大的動物。', explain: '答案是「恐龍」，完整的短語是「對恐龍十分著迷」。' },
          { id: 'p2-pz4', img: 'pz-grandma-cook.png', before: '對', join: '', noun: '十分拿手', ask: '奶奶對什麼十分拿手', look: '再看看圖片，奶奶在廚房做什麼？', options: ['做菜', '開飛機', '爬樹', '溜冰'], clue: '提示：奶奶拿著鍋鏟。', explain: '答案是「做菜」，完整的短語是「對做菜十分拿手」。' },
          { id: 'p2-pz5', img: 'pz-homework.png', before: '對', join: '', noun: '十分認真', ask: '哥哥對什麼十分認真', look: '再看看圖片，哥哥坐在書桌前做什麼？', options: ['功課', '玩具', '零食', '枕頭'], clue: '提示：哥哥拿著鉛筆在寫字。', explain: '答案是「功課」，完整的短語是「對功課十分認真」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-water-plants.png', parts: ['對', '花草', '十分', '愛惜'] },
          { id: 'pz2', img: 'pz-nurse.png', parts: ['對', '病人', '十分', '溫柔'] },
          { id: 'pz3', img: 'pz-dino-book.png', parts: ['對', '恐龍', '十分', '著迷'] },
          { id: 'pz4', img: 'pz-grandma-cook.png', parts: ['對', '做菜', '十分', '拿手'] },
          { id: 'pz5', img: 'pz-homework.png', parts: ['對', '功課', '十分', '認真'] }
        ]
      },
      words: [
        { word: '讚嘆', meaning: '覺得很棒，忍不住稱讚。', img: 'admire.png' },
        { word: '品味', meaning: '慢慢的吃、慢慢的感受，好好體會它的好。', img: 'savor.png' }
      ],
      choose: [
        { id: 'pw1', word: '讚嘆', options: ['看到好大的瀑布，大家都讚嘆不已。', '他打翻了牛奶，大家都讚嘆不已。'], clue: '提示：想一想，「讚嘆」是看到很棒的東西，還是不好的事？', explain: '第一句用得對：瀑布好壯觀，大家都稱讚。打翻牛奶不是很棒的事。' },
        { id: 'pw2', word: '品味', options: ['這塊蛋糕好好吃，我要慢慢品味。', '我一口氣把飯吞下去，好好品味。'], clue: '提示：想一想，「品味」是慢慢吃，還是很快吞下去？', explain: '第一句用得對：慢慢吃蛋糕，好好感受味道。一口氣吞下去，就沒有品味。' }
      ],
      make: [
        { id: 'pm1', word: '讚嘆', clue: '提示：想想看，你看過什麼很棒、讓你「哇」一聲的東西？', model: '看到滿天的星星，我忍不住讚嘆。' },
        { id: 'pm2', word: '品味', clue: '提示：想想看，有什麼好吃的東西，值得你慢慢吃？', model: '外婆做的粽子好香，我慢慢的品味。' }
      ]
    },
    pattern: [
      { key: 'xianjie', id: 'xj', title: '先……接著……最後……', img: 'xianjie.png',
        meaning: '做幾件事有先後順序：用「先」說第一件，「接著」說第二件，「最後」說第三件。',
        examples: ['我早上先刷牙，接著吃早餐，最後背書包去上學。'],
        match: [
          { id: 'pt-xj-m1', img: 'pt-plant-seed.png', front: '種花的時候，我先挖一個洞，接著放進種子，', options: ['最後蓋上土、澆水。', '最後把種子吃掉。', '最後把洞挖得更大。'], clue: '提示：放進種子以後，還要做什麼，種子才會長大？', explain: '答案是「最後蓋上土、澆水」：照著順序，種子才會發芽。' },
          { id: 'pt-xj-m2', img: 'pt-wash-hands.png', front: '洗手的時候，先把手弄濕，接著抹肥皂，', options: ['最後用清水沖乾淨。', '最後把肥皂吃下去。', '最後去玩泥巴。'], clue: '提示：抹完肥皂，手上滑滑的，要怎麼辦？', explain: '答案是「最後用清水沖乾淨」：這樣手才會乾淨。' },
          { id: 'pt-xj-m3', img: 'pt-make-toast.png', front: '做三明治時，先拿一片吐司，接著放上火腿和蛋，', options: ['最後再蓋上一片吐司。', '最後把它放進洗衣機裡。', '最後把吐司丟在地上。'], clue: '提示：三明治有上下兩片吐司。', explain: '答案是「最後再蓋上一片吐司」：三明治就做好了。' }
        ],
        conj: [
          { id: 'pt-xj-c1', full: '弟弟先洗澡，接著刷牙，最後上床睡覺。', img: 'pt-bedtime.png', sentence: '弟弟＿洗澡，＿＿刷牙，＿＿上床睡覺。', options: ['先……接著……最後……', '除了……還……', '一邊……一邊……'], clue: '提示：弟弟照順序做了三件事。數數看有幾個空格。', explain: '答案是「先……接著……最後……」：弟弟先洗澡，接著刷牙，最後上床睡覺。' },
          { id: 'pt-xj-c2', full: '媽媽先洗米，接著放進電鍋，最後按下開關。', img: 'pt-cook-rice.png', sentence: '媽媽＿洗米，＿＿放進電鍋，＿＿按下開關。', options: ['先……接著……最後……', '除了……還……', '一邊……一邊……'], clue: '提示：煮飯有三個步驟。數數看有幾個空格。', explain: '答案是「先……接著……最後……」：媽媽先洗米，接著放進電鍋，最後按下開關。' },
          { id: 'pt-xj-c3', full: '我們先排好隊，接著走進教室，最後坐好準備上課。', img: 'pt-line-up.png', sentence: '我們＿排好隊，＿＿走進教室，＿＿坐好準備上課。', options: ['先……接著……最後……', '除了……還……', '一邊……一邊……'], clue: '提示：上課前照順序做了三件事。數數看有幾個空格。', explain: '答案是「先……接著……最後……」：我們先排好隊，接著走進教室，最後坐好準備上課。' }
        ],
        half: [
          { id: 'pt-xj-h1', front: '放學回家，我先洗手，接著寫功課，', clue: '提示：寫完功課，你最後做什麼？記得要說「最後」。', model: '最後和家人一起吃晚餐。' },
          { id: 'pt-xj-h2', front: '包水餃時，先把皮攤開，接著放進肉餡，', clue: '提示：放好肉餡，最後要怎麼做？記得要說「最後」。', model: '最後把皮捏起來。' }
        ],
        whole: [
          { id: 'pt-xj-w1', clue: '提示：用「先」、「接著」、「最後」說三件照順序做的事。想想看：你早上起床後做了哪些事？', model: '我起床後先摺棉被，接著換衣服，最後去吃早餐。' }
        ] },
      { key: 'chule', id: 'cl', title: '除了……還……', img: 'chule.png',
        meaning: '做一件事，可以有兩個收穫；先用「除了」說第一個，再用「還」說第二個。',
        examples: ['去農場玩，除了可以餵小羊，還可以擠牛奶。'],
        match: [
          { id: 'pt-cl-m1', img: 'pt-tea-farm.png', front: '到茶園玩，除了可以看到滿山的茶樹，', options: ['還可以喝到香香的茶。', '還可以看到企鵝游泳。', '還可以坐雲霄飛車。'], clue: '提示：茶園裡，還能嘗到什麼？', explain: '答案是「還可以喝到香香的茶」：茶園有茶樹，也有好茶。' },
          { id: 'pt-cl-m2', img: 'pt-library.png', front: '去圖書館，除了可以借書，', options: ['還可以安靜的寫功課。', '還可以大聲唱歌。', '還可以在裡面跑步。'], clue: '提示：圖書館很安靜，還能做什麼？', explain: '答案是「還可以安靜的寫功課」：圖書館能借書，也能讀書寫字。' },
          { id: 'pt-cl-m3', img: 'pt-garden-veg.png', front: '在陽臺種菜，除了可以吃到新鮮的菜，', options: ['還可以看著菜慢慢長大。', '還可以讓菜變成小狗。', '還可以讓陽臺下雪。'], clue: '提示：每天看著菜，會發現什麼？', explain: '答案是「還可以看著菜慢慢長大」：種菜能吃，也很好玩。' }
        ],
        conj: [
          { id: 'pt-cl-c1', full: '爬山除了可以運動，還可以看到美麗的風景。', img: 'pt-hiking.png', sentence: '爬山＿＿可以運動，＿可以看到美麗的風景。', options: ['除了……還……', '先……接著……最後……', '一邊……一邊……'], clue: '提示：爬山有兩個好處。數數看有幾個空格。', explain: '答案是「除了……還……」：爬山除了可以運動，還可以看到美麗的風景。' },
          { id: 'pt-cl-c2', full: '夜市除了有好吃的小吃，還有好玩的遊戲。', img: 'pt-night-games.png', sentence: '夜市＿＿有好吃的小吃，＿有好玩的遊戲。', options: ['除了……還……', '先……接著……最後……', '一邊……一邊……'], clue: '提示：夜市有兩種好東西。數數看有幾個空格。', explain: '答案是「除了……還……」：夜市除了有好吃的小吃，還有好玩的遊戲。' },
          { id: 'pt-cl-c3', full: '喝水除了可以解渴，還可以讓身體健康。', img: 'pt-drink-water.png', sentence: '喝水＿＿可以解渴，＿可以讓身體健康。', options: ['除了……還……', '先……接著……最後……', '一邊……一邊……'], clue: '提示：喝水有兩個好處。數數看有幾個空格。', explain: '答案是「除了……還……」：喝水除了可以解渴，還可以讓身體健康。' }
        ],
        half: [
          { id: 'pt-cl-h1', front: '去海邊玩，除了可以玩沙，', clue: '提示：海邊還可以做什麼？記得要說「還」。', model: '還可以撿漂亮的貝殼。' },
          { id: 'pt-cl-h2', front: '幫媽媽做家事，除了讓家裡變乾淨，', clue: '提示：媽媽會覺得怎麼樣？記得要說「還」。', model: '還可以讓媽媽輕鬆一點。' }
        ],
        whole: [
          { id: 'pt-cl-w1', clue: '提示：先說做什麼事，再用「除了」和「還」說兩個收穫。想想看：去動物園可以看到什麼？', model: '去動物園除了可以看大象，還可以看到可愛的貓熊。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞，隔開來重複說好幾次，讀起來有節奏。', example: '課文裡，爸爸和叔叔「一邊」喝茶，「一邊」讚嘆。',
          show: { sentence: '奶奶一邊揉麵團，一邊唱著歌。', mark: ['一邊'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '摘一片葉子，聞一聞；泡一杯茶，喝一喝。', answer: true, mark: ['一片', '一聞', '一杯', '一喝'], clue: '提示：找找看，有沒有同樣的說法隔開來說了兩次？', explain: '是類疊：「……一……，……一……」同樣的說法說了兩次。' },
            { id: 'rh-rp-y2', sentence: '我摘了葉子，泡了茶。', answer: false, clue: '提示：仔細聽，有沒有同樣的字一直重複？', explain: '不是類疊：這句話沒有重複的說法。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['他一邊走路，一邊看風景。', '他走路看風景。'], mark: ['一邊'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「一邊」說了兩次，是類疊。' },
            { id: 'rh-rp-p2', options: ['好香的茶，好美的山，好開心的一天。', '茶很香，山很美。'], mark: ['好'], clue: '提示：仔細聽，哪一句有同一個字隔開來說了好幾次？', explain: '「好」說了三次，是類疊。' },
            { id: 'rh-rp-p3', options: ['有人摘茶，有人晒茶，有人揉茶。', '師傅們在做茶。', '茶園像一片綠色的海。'], mark: ['有人'], clue: '提示：哪一句有同樣的詞重複說？', explain: '「有人」說了三次，是類疊。' },
            { id: 'rh-rp-p4', options: ['看山，看水，看滿山的茶樹。', '我看到山和水。', '山上的茶樹在跟我招手。'], mark: ['看'], clue: '提示：仔細聽，哪一句有同一個字說了好幾次？', explain: '「看」說了三次，是類疊。' },
            { id: 'rh-rp-p5', options: ['一杯又一杯，大家喝得好開心。', '大家喝了很多杯。', '茶香像一陣風。', '茶杯很小。'], mark: ['一杯又一杯'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「一杯又一杯」重複說「一杯」，是類疊。' },
            { id: 'rh-rp-p6', options: ['這裡的茶香，這裡的人好，這裡的風景美。', '這裡很好玩。', '雲霧像一條白圍巾。', '茶樹排得整整齊齊。'], mark: ['這裡的'], clue: '提示：仔細聽，哪一句有同樣的詞說了好幾次？', explain: '「這裡的」說了三次，是類疊。' }
          ] },
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文說這茶值得「細細」品味。',
          show: { sentence: '小朋友慢慢的喝著熱熱的茶。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '茶園綠油油的，好漂亮。', answer: true, clue: '提示：這句話裡，有沒有同一個字連在一起？', explain: '是疊字：「油油」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '茶園是綠色的，好漂亮。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['茶杯小小的，好可愛。', '茶杯很小，好可愛。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「小小」是疊字。' },
            { id: 'rh-re-p2', options: ['山上的霧白白的。', '山上有霧。'], clue: '提示：仔細聽，哪一句多了重複的字？', explain: '「白白」是疊字。' },
            { id: 'rh-re-p3', options: ['茶葉被揉得圓圓的。', '茶葉被揉成球形。', '茶葉像小珍珠。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「圓圓」是疊字。' },
            { id: 'rh-re-p4', options: ['剛泡好的茶香香的。', '剛泡好的茶很香。', '茶香跑進了我的鼻子。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「香香」是疊字。' },
            { id: 'rh-re-p5', options: ['師傅輕輕的翻動茶葉。', '師傅翻動茶葉。', '茶葉像小船。', '茶葉在鍋裡跳舞。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「輕輕」是疊字。' },
            { id: 'rh-re-p6', options: ['滿山的茶樹綠綠的。', '滿山都是茶樹。', '茶樹像士兵一樣站好。', '茶樹對我們點頭。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「綠綠」是疊字。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '他一邊吃餅乾，一邊看卡通。', answer: '類疊', mark: ['一邊'], clue: '提示：找找看，有沒有同一個詞隔開來說了兩次？', explain: '答案是「類疊」：「一邊」隔開來說了兩次。' },
        { id: 'rh2', sentence: '摘茶、晒茶、揉茶、烤茶，樣樣都要用心。', answer: '類疊', mark: ['茶'], clue: '提示：仔細聽，有沒有同一個字隔開來說了好幾次？', explain: '答案是「類疊」：「茶」隔開來說了好幾次。' },
        { id: 'rh3', sentence: '這杯茶甜甜的，好好喝。', answer: '疊字', clue: '提示：找找看，有沒有同一個字連在一起？', explain: '答案是「疊字」：「甜甜」是同一個字連在一起。' },
        { id: 'rh4', sentence: '山上的雲霧慢慢的散開了。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連著說？', explain: '答案是「疊字」：「慢慢」是同一個字連在一起。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B05 = d; }
})(this);

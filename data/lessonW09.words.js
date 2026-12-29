/* 五下（康軒）第 9 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['詩人余光中和讀者', '人魚公主', '漁夫', '潛水教練'], paras: [5, 6], why: '這首詩是余光中寫的，他邀請讀者一起去認識大海。' },
      { id: 'wh-shi', key: '事', options: ['讚美大海，邀請大家去海底看看', '教大家游泳', '說恐龍怎麼滅絕', '介紹怎麼捕魚'], paras: [5, 7], why: '詩人寫出大海的神奇，最後邀請讀者化身人魚去海底。' },
      { id: 'wh-time', key: '時', options: ['從恐龍時代到現在', '只有今天早上', '中秋節晚上', '寒假'], paras: [3, 7], why: '詩裡說恐龍都成了化石，鯨魚還在噴水，寫出大海很古老。' },
      { id: 'wh-di', key: '地', options: ['大海和海底', '高山上', '沙漠裡', '教室裡'], paras: [4, 5], why: '詩人寫的都是大海和波浪下面的海底世界。' },
      { id: 'wh-wu', key: '物', options: ['珊瑚、海葵、鯨魚、海豚', '月餅、燈籠', '化石、防護衣', '塑膠袋、寶特瓶'], paras: [2, 3], why: '詩裡寫到很多海洋生物，像珊瑚、海葵、鯨魚和海豚。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['琉璃是什麼樣子的？推一下門會怎麼樣？', '詩是為了海洋博物館寫的，那裡有什麼門？'], why: '琉璃門透明又漂亮，一推就開，表示海底世界很容易走進去欣賞，就像走進海生館的玻璃門。' },
      qj: { think: ['恐龍是很久很久以前的動物，現在呢？', '鯨魚現在還在海裡嗎？'], why: '恐龍早就變成化石，大海和鯨魚卻還在。這樣一比，就襯托出海洋非常古老。' }
    },
    talkChoices: {
      k1: { good: ['我想去看珊瑚，因為它們五顏六色像花園。', '我想去看鯨魚，因為牠們又大又會噴水。'], bad: ['我想變成一條人魚，有長長的尾巴可以游泳。', '我喜歡去水族館，因為裡面涼涼的很舒服。'], why: '題目問想去海底看什麼、為什麼。「長長的尾巴」沒有說看什麼；「裡面涼涼的」不是去海底看。' },
      k2: { good: ['大海很深，裡面還有很多人類沒看過的生物。', '大海每天都會漲潮和退潮，好像在呼吸。'], bad: ['大海真的很神奇，我每次想到都好喜歡。', '我去年暑假到海邊玩沙，還堆了一座城堡。'], why: '題目要說大海哪裡神奇。「想到都好喜歡」沒有說哪裡神奇；「堆了一座城堡」是自己玩的事。' }
    },
    hanzi: [
      { id: 'h-涵', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['函', 's', '']] }, char: '涵', zhuyin: 'ㄏㄢˊ', radical: '水', strokes: 11, words: ['海涵', '涵養'], say: '涵，涵養的涵', cloze: '＿養', img: 'forgiving.png', options: ['涵', '函', '寒', '含'], clue: '這個字的左邊是三點水，右邊是「函」。', explain: '答案是「涵」；「函」的左邊沒有三點水，「寒」的上面是寶蓋頭，「含」的下面是口。', parts: ['氵', '函'], story: '左邊是水，右邊的「函」念起來像這個字，有包住的意思。能包住很多水，就是「涵」；心胸能容下很多事，叫「涵養」。', sentence: '爺爺很有涵養，從來不亂發脾氣。', build: { layout: 'lr', show: ['？', '函'], answer: '氵', options: ['氵', '宀', '口', '木'], clue: '想一想：能容下很多水，左邊放什麼部首？' } },
      { id: 'h-葵', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['癸', 's', '']] }, char: '葵', zhuyin: 'ㄎㄨㄟˊ', radical: '艸', strokes: 13, words: ['海葵', '向日葵'], say: '葵，向日葵的葵', cloze: '向日＿', img: 'sea-anemone.png', options: ['葵', '癸', '揆', '睽'], clue: '這個字的上面是草字頭，下面是「癸」。', explain: '答案是「葵」；「癸」的上面沒有草字頭，「揆」的左邊是提手旁，「睽」的左邊是目字旁。', parts: ['艹', '癸'], story: '上面是草字頭，下面的「癸」念起來有點像這個字。一種會跟著太陽轉的花，就是「向日葵」。', sentence: '田裡的向日葵都朝著太陽。', build: { layout: 'tb', show: ['？', '癸'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：這是一種花，上面放什麼部首？' } },
      { id: 'h-鯊', combo: { layout: 'tb', parts: [['沙', 's', ''], ['魚', 'm', '魚']] }, char: '鯊', zhuyin: 'ㄕㄚ', radical: '魚', strokes: 18, words: ['鯊魚', '大白鯊'], say: '鯊，大白鯊的鯊', cloze: '大白＿', img: 'shark.png', options: ['鯊', '沙', '紗', '砂'], clue: '這個字的上面是「沙」，下面是「魚」。', explain: '答案是「鯊」；「沙」的下面沒有魚，「紗」的左邊是糸字旁，「砂」的左邊是石字旁。', parts: ['沙', '魚'], story: '上面的「沙」念起來像這個字，下面是魚。牙齒尖尖、游得很快的大魚，就是「鯊魚」。', sentence: '大白鯊有一排尖尖的牙齒。', build: { layout: 'tb', show: ['沙', '？'], answer: '魚', options: ['魚', '石', '糸', '水'], clue: '想一想：這是海裡游得很快的動物，下面放什麼部首？' } },
      { id: 'h-豚', combo: { layout: 'lr', parts: [['月', 'm', '肉'], ['豕', 's', '豬']] }, char: '豚', zhuyin: 'ㄊㄨㄣˊ', radical: '豕', strokes: 11, words: ['海豚', '河豚'], say: '豚，河豚的豚', cloze: '河＿', img: 'dolphin.png', options: ['豚', '逐', '家', '啄'], clue: '這個字的左邊是月字旁，右邊是「豕」。', explain: '答案是「豚」；「逐」的外面是辵字旁，「家」的上面是寶蓋頭，「啄」的左邊是口字旁。', parts: ['月', '豕'], story: '左邊是肉，右邊是豬。本來是說小豬，海裡長得圓圓胖胖的動物，就叫「海豚」。', sentence: '河豚生氣時會把身體脹得圓圓的。', build: { layout: 'lr', show: ['？', '豕'], answer: '月', options: ['月', '口', '宀', '辶'], clue: '想一想：本來是說肉肉的小豬，左邊放什麼部首？' } },
      { id: 'h-抹', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['末', 's', '']] }, char: '抹', zhuyin: 'ㄇㄛˇ', radical: '手', strokes: 8, words: ['抹香鯨', '抹布'], say: '抹，抹布的抹', cloze: '＿布', img: 'sperm-whale.png', options: ['抹', '沫', '末', '茉'], clue: '這個字的左邊是提手旁，右邊是「末」。', explain: '答案是「抹」；「沫」的左邊是三點水，「末」的左邊沒有東西，「茉」的上面是草字頭。', parts: ['扌', '末'], story: '左邊是手，右邊的「末」念起來像這個字。用手擦、塗，就是「抹」；擦桌子的布叫「抹布」。', sentence: '媽媽拿抹布把桌子擦乾淨。', build: { layout: 'lr', show: ['？', '末'], answer: '扌', options: ['扌', '氵', '艹', '木'], clue: '想一想：用手去擦，左邊放什麼部首？' } },
      { id: 'h-汐', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['夕', 's', '傍晚']] }, char: '汐', zhuyin: 'ㄒㄧ', radical: '水', strokes: 6, words: ['潮汐', '汐止'], say: '汐，潮汐的汐', cloze: '＿止', img: 'tide.png', options: ['汐', '夕', '多', '沙'], clue: '這個字的左邊是三點水，右邊是「夕」。', explain: '答案是「汐」；「夕」的左邊沒有三點水，「多」是兩個夕疊起來，「沙」的右邊是「少」。', parts: ['氵', '夕'], story: '左邊是水，右邊的「夕」是傍晚，念起來也像這個字。傍晚漲起來的海水，就是「汐」。', sentence: '汐止是新北市的一個地方。', build: { layout: 'lr', show: ['？', '夕'], answer: '氵', options: ['氵', '口', '亻', '木'], clue: '想一想：傍晚漲起來的海水，左邊放什麼部首？' } },
      { id: 'h-鏽', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['肅', 's', '']] }, char: '鏽', zhuyin: 'ㄒㄧㄡˋ', radical: '金', strokes: 19, words: ['鏽錨', '生鏽'], say: '鏽，生鏽的鏽', cloze: '生＿', img: 'rusty-anchor.png', options: ['鏽', '繡', '肅', '嘯'], clue: '這個字的左邊是金字旁，右邊是「肅」。', explain: '答案是「鏽」；「繡」的左邊是糸字旁，「肅」的左邊沒有東西，「嘯」的左邊是口字旁。', parts: ['金', '肅'], story: '左邊是金，右邊的「肅」念起來有點像這個字。鐵放久了表面長出紅褐色的東西，就是「生鏽」。', sentence: '淋了雨的腳踏車生鏽了。', build: { layout: 'lr', show: ['？', '肅'], answer: '金', options: ['金', '糸', '口', '木'], clue: '想一想：鐵器長出紅褐色的斑，左邊放什麼部首？' } },
      { id: 'h-錨', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['苗', 's', '']] }, char: '錨', zhuyin: 'ㄇㄠˊ', radical: '金', strokes: 16, words: ['鏽錨', '拋錨'], say: '錨，拋錨的錨', cloze: '拋＿', img: 'rusty-anchor.png', options: ['錨', '苗', '描', '貓'], clue: '這個字的左邊是金字旁，右邊是「苗」。', explain: '答案是「錨」；「苗」的左邊沒有東西，「描」的左邊是提手旁，「貓」的左邊是豸字旁。', parts: ['金', '苗'], story: '左邊是金，右邊的「苗」念起來有點像這個字。丟進水裡讓船停住的鐵器，就是「錨」；車子壞在路上也叫「拋錨」。', sentence: '爸爸的車子在半路拋錨了。', build: { layout: 'lr', show: ['？', '苗'], answer: '金', options: ['金', '扌', '豸', '氵'], clue: '想一想：讓船停住的重重鐵器，左邊放什麼部首？' } },
      { id: 'h-牧', combo: { layout: 'lr', parts: [['牛', 'm', '牛'], ['攵', 'm', '拿著鞭子']] }, char: '牧', zhuyin: 'ㄇㄨˋ', radical: '牛', strokes: 8, words: ['牧場', '牧羊'], say: '牧，牧羊的牧', cloze: '＿羊', img: 'pasture.png', options: ['牧', '枚', '收', '物'], clue: '這個字的左邊是牛字旁，右邊是「攵」。', explain: '答案是「牧」；「枚」的左邊是木字旁，「收」的左邊是「丩」，「物」的右邊是「勿」。', parts: ['牛', '攵'], story: '左邊是牛，右邊像手拿著鞭子。拿著鞭子照顧牛，就是「牧」。', sentence: '小男孩在山坡上牧羊。', build: { layout: 'lr', show: ['？', '攵'], answer: '牛', options: ['牛', '木', '扌', '亻'], clue: '想一想：拿著鞭子照顧什麼動物？左邊放這個部首。' } },
      { id: 'h-窺', combo: { layout: 'tb', parts: [['穴', 'm', '洞'], ['規', 's', '']] }, char: '窺', zhuyin: 'ㄎㄨㄟ', radical: '穴', strokes: 16, words: ['一窺', '偷窺'], say: '窺，偷窺的窺', cloze: '偷＿', img: 'peek.png', options: ['窺', '規', '窮', '竊'], clue: '這個字的上面是穴字頭，下面是「規」。', explain: '答案是「窺」；「規」的上面沒有穴字頭，「窮」的下面是「躬」，「竊」的下面比較複雜。', parts: ['穴', '規'], story: '上面是洞，下面的「規」念起來有點像這個字。從小洞偷偷往裡面看，就是「窺」。', sentence: '偷窺別人的日記是不禮貌的行為。', build: { layout: 'tb', show: ['？', '規'], answer: '穴', options: ['穴', '宀', '艹', '雨'], clue: '想一想：從小洞偷看，上面放什麼部首？' } },
      { id: 'h-筒', combo: { layout: 'tb', parts: [['⺮', 'm', '竹子'], ['同', 's', '']] }, char: '筒', zhuyin: 'ㄊㄨㄥˇ', radical: '竹', strokes: 12, words: ['氧氣筒', '竹筒'], say: '筒，竹筒的筒', cloze: '竹＿', img: 'oxygen-tank.png', options: ['筒', '同', '桐', '洞'], clue: '這個字的上面是竹字頭，下面是「同」。', explain: '答案是「筒」；「同」的上面沒有竹字頭，「桐」的左邊是木字旁，「洞」的左邊是三點水。', parts: ['⺮', '同'], story: '上面是竹，下面的「同」念起來有點像這個字。竹子中間空空的一段，就是「筒」。', sentence: '阿嬤用竹筒做了好吃的米糕。', build: { layout: 'tb', show: ['？', '同'], answer: '⺮', options: ['⺮', '艹', '木', '氵'], clue: '想一想：竹子中間空空的一段，上面放什麼部首？' } },
      { id: 'h-凸', combo: { type: '象形字', pict: '樣子就像中間高高突出來的一塊，和中間陷下去的「凹」正好相反。' }, char: '凸', zhuyin: 'ㄊㄨˊ', radical: '凵', strokes: 5, words: ['凸顯', '凹凸'], say: '凸，凹凸的凸', cloze: '凹＿', img: 'stand-out.png', options: ['凸', '凹', '出', '山'], clue: '這個字的樣子中間高高的，往上突出來。', explain: '答案是「凸」；「凹」中間陷下去，「出」是兩個山疊起來，「山」有三個尖。', parts: ['凸'], story: '樣子就像中間突出來的一塊。突出來的是「凸」，陷下去的是「凹」。', sentence: '這條石頭路凹凸不平，要小心走。' },
      { id: 'h-襯', combo: { layout: 'lr', parts: [['衤', 'm', '衣服'], ['親', 's', '']] }, char: '襯', zhuyin: 'ㄔㄣˋ', radical: '衣', strokes: 21, words: ['襯托', '襯衫'], say: '襯，襯衫的襯', cloze: '＿衫', img: 'contrast.png', options: ['襯', '親', '新', '薪'], clue: '這個字的左邊是衣字旁，右邊是「親」。', explain: '答案是「襯」；「親」的左邊沒有衣字旁，「新」的右邊是「斤」，「薪」的上面是草字頭。', parts: ['衤', '親'], story: '左邊是衣服，右邊的「親」念起來有點像這個字。貼身穿在裡面的衣服，就是「襯衫」。', sentence: '爸爸穿著白襯衫去上班。', build: { layout: 'lr', show: ['？', '親'], answer: '衤', options: ['衤', '木', '艹', '亻'], clue: '想一想：貼身穿的衣服，左邊放什麼部首？' } },
      { id: 'h-托', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['乇', 's', '']] }, char: '托', zhuyin: 'ㄊㄨㄛ', radical: '手', strokes: 6, words: ['襯托', '托盤'], say: '托，托盤的托', cloze: '＿盤', img: 'contrast.png', options: ['托', '宅', '託', '毛'], clue: '這個字的左邊是提手旁，右邊是「乇」。', explain: '答案是「托」；「宅」的上面是寶蓋頭，「託」的左邊是言字旁，「毛」的左邊沒有東西。', parts: ['扌', '乇'], story: '左邊是手，右邊的「乇」念起來像這個字。用手掌從下面撐住，就是「托」。', sentence: '服務生用托盤端來一杯果汁。', build: { layout: 'lr', show: ['？', '乇'], answer: '扌', options: ['扌', '宀', '言', '亻'], clue: '想一想：用手掌撐住東西，左邊放什麼部首？' } },
      { id: 'h-證', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['登', 's', '']] }, char: '證', zhuyin: 'ㄓㄥˋ', radical: '言', strokes: 19, words: ['見證', '證明'], say: '證，證明的證', cloze: '＿明', img: 'witness.png', options: ['證', '登', '澄', '燈'], clue: '這個字的左邊是言字旁，右邊是「登」。', explain: '答案是「證」；「登」的左邊沒有東西，「澄」的左邊是三點水，「燈」的左邊是火字旁。', parts: ['言', '登'], story: '左邊是言，右邊的「登」念起來有點像這個字。說出話來讓人相信是真的，就是「證明」。', sentence: '這張照片可以證明我那天在家。', build: { layout: 'lr', show: ['？', '登'], answer: '言', options: ['言', '氵', '火', '扌'], clue: '想一想：說出話讓人相信，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-肚量', cloze: true, clozeOptions: ['肚量', '脾氣', '力氣', '胃口'], word: '肚量', meaning: '能包容別人的心胸。', example: '哥哥很有＿＿，弟弟弄壞他的玩具也不生氣。', img: 'big-heart.png', options: ['肚量', '牧場', '琉璃', '見證'] },
      { id: 'v-海涵', cloze: true, clozeOptions: ['海涵', '生氣', '責罵', '計較'], word: '海涵', meaning: '心胸寬大，能原諒、包容別人。', example: '我們表演得不好，請大家多多＿＿。', img: 'forgiving.png', options: ['海涵', '鯊魚', '激發', '一窺'] },
      { id: 'v-祕藏', cloze: true, clozeOptions: ['祕藏', '垃圾', '雜草', '灰塵'], word: '祕藏', meaning: '隱密收著，不讓人看見的寶物。', example: '奶奶的木箱裡有許多＿＿的老照片。', img: 'treasure.png', options: ['祕藏', '潮汐', '凸顯', '海豚'] },
      { id: 'v-海葵', cloze: true, clozeOptions: ['海葵', '松樹', '老虎', '麻雀'], word: '海葵', meaning: '長在水底岩石上，觸手像花瓣一樣的動物。', example: '小丑魚喜歡躲在＿＿的觸手裡。', img: 'sea-anemone.png', options: ['海葵', '肚量', '襯托', '鼓譟'] },
      { id: 'v-鯊魚', cloze: true, clozeOptions: ['鯊魚', '小雞', '兔子', '蝴蝶'], word: '鯊魚', meaning: '牙齒尖利、游得很快的大型海洋動物。', example: '水族館裡的＿＿露出尖尖的牙齒。', img: 'shark.png', options: ['鯊魚', '無窮無盡', '祕藏', '氧氣筒'] },
      { id: 'v-海豚', cloze: true, clozeOptions: ['海豚', '螞蟻', '烏龜', '公雞'], word: '海豚', meaning: '聰明友善、常常躍出水面的哺乳動物。', example: '一群＿＿在船邊跳出水面。', img: 'dolphin.png', options: ['海豚', '壯麗', '見證', '海涵'] },
      { id: 'v-抹香鯨', cloze: true, clozeOptions: ['抹香鯨', '長頸鹿', '小白兔', '金絲雀'], word: '抹香鯨', meaning: '頭部又大又方，能潛到很深海底的巨大動物。', example: '＿＿＿的頭又大又方，能潛到很深的地方。', img: 'sperm-whale.png', options: ['抹香鯨', '牧場', '激發', '潮汐'] },
      { id: 'v-壯麗', cloze: true, clozeOptions: ['壯麗', '矮小', '破舊', '骯髒'], word: '壯麗', meaning: '雄偉又好看。', example: '站在山頂，可以看到＿＿的日出。', img: 'magnificent.png', options: ['壯麗', '一窺', '鯊魚', '琉璃'] },
      { id: 'v-潮汐', cloze: true, clozeOptions: ['潮汐', '彩虹', '閃電', '地震'], word: '潮汐', meaning: '海水每天定時漲起和退下。', example: '海邊的＿＿每天都有漲有退。', img: 'tide.png', options: ['潮汐', '凸顯', '肚量', '鏽錨'] },
      { id: 'v-鼓譟', cloze: true, clozeOptions: ['鼓譟', '安靜', '沉默', '睡著'], word: '鼓譟', meaning: '很多聲音吵吵鬧鬧。', example: '比賽快結束時，觀眾大聲＿＿起來。', img: 'noisy.png', options: ['鼓譟', '海葵', '襯托', '無窮無盡'] },
      { id: 'v-鏽錨', cloze: true, clozeOptions: ['鏽錨', '新衣', '花瓶', '玩偶'], word: '鏽錨', meaning: '表面變得紅褐斑駁、用來把船固定住的鐵器。', example: '潛水員在沉船旁邊發現一個＿＿。', img: 'rusty-anchor.png', options: ['鏽錨', '祕藏', '海豚', '激發'] },
      { id: 'v-牧場', cloze: true, clozeOptions: ['牧場', '教室', '廚房', '電梯'], word: '牧場', meaning: '放養牛羊的地方。', example: '＿＿裡的乳牛悠閒的吃著草。', img: 'pasture.png', options: ['牧場', '壯麗', '氧氣筒', '海涵'] },
      { id: 'v-無窮無盡', cloze: true, clozeOptions: ['無窮無盡', '一下就完', '少得可憐', '所剩無幾'], word: '無窮無盡', meaning: '沒有終點，永遠不會完。', example: '宇宙的星星好像＿＿＿＿，怎麼數也數不完。', img: 'endless.png', options: ['無窮無盡', '見證', '潮汐', '鯊魚'] },
      { id: 'v-一窺', cloze: true, clozeOptions: ['一窺', '關上', '遮住', '丟掉'], word: '一窺', meaning: '從小地方偷偷看看。', example: '大家擠到窗邊，想＿＿屋裡的祕密。', img: 'peek.png', options: ['一窺', '琉璃', '抹香鯨', '肚量'] },
      { id: 'v-氧氣筒', cloze: true, clozeOptions: ['氧氣筒', '書包', '鉛筆盒', '雨傘'], word: '氧氣筒', meaning: '潛水時背在身上，讓人在水裡也能呼吸的長罐子。', example: '潛水員背上＿＿＿，跳進海裡。', img: 'oxygen-tank.png', options: ['氧氣筒', '鼓譟', '海葵', '凸顯'] },
      { id: 'v-琉璃', cloze: true, clozeOptions: ['琉璃', '泥巴', '石頭', '木板'], word: '琉璃', meaning: '一種透明、亮晶晶的美麗材料。', example: '陽光照在＿＿上，閃閃發亮。', img: 'glass-door.png', options: ['琉璃', '鏽錨', '海涵', '牧場'] },
      { id: 'v-激發', cloze: true, clozeOptions: ['激發', '澆熄', '停止', '消滅'], word: '激發', meaning: '引起、使產生。', example: '這本書＿＿了我對太空的好奇心。', img: 'inspire.png', options: ['激發', '抹香鯨', '壯麗', '祕藏'] },
      { id: 'v-凸顯', cloze: true, clozeOptions: ['凸顯', '藏起', '遮住', '忘記'], word: '凸顯', meaning: '讓某樣東西特別清楚、特別明白的露出來。', example: '白色的背景，＿＿出紅色花朵的美。', img: 'stand-out.png', options: ['凸顯', '海豚', '一窺', '鼓譟'] },
      { id: 'v-襯托', cloze: true, clozeOptions: ['襯托', '破壞', '弄髒', '擋住'], word: '襯托', meaning: '用旁邊的東西對比，讓主要的東西更明顯。', example: '綠葉＿＿著紅花，看起來更漂亮了。', img: 'contrast.png', options: ['襯托', '無窮無盡', '鯊魚', '潮汐'] },
      { id: 'v-見證', cloze: true, clozeOptions: ['見證', '錯過', '忘記', '離開'], word: '見證', meaning: '親眼看到，能作為依據。', example: '這棵老樹＿＿了村子一百年的變化。', img: 'witness.png', options: ['見證', '氧氣筒', '肚量', '海葵'] }
    ],
    charwords: [
      { id: 'cw-涵', char: '涵', img: 'cw-calm-grandpa.png', charMeaning: '包容。', word: '涵養', meaning: '能控制情緒、待人寬厚的修養。', example: '爺爺很有＿＿，從不亂發脾氣。', options: ['涵養', '向日葵', '大白鯊', '河豚'] },
      { id: 'cw-葵', char: '葵', img: 'cw-sunflower.png', charMeaning: '一種植物。', word: '向日葵', meaning: '花朵很大、會跟著太陽轉的黃色花。', example: '田裡的＿＿＿都朝著太陽。', options: ['向日葵', '抹布', '汐止', '生鏽'] },
      { id: 'cw-鯊', char: '鯊', img: 'cw-great-white.png', charMeaning: '一種大魚。', word: '大白鯊', meaning: '肚子白白、牙齒尖尖的大型鯊魚。', example: '＿＿＿張開大嘴，露出尖牙。', options: ['大白鯊', '拋錨', '牧羊', '偷窺'] },
      { id: 'cw-豚', char: '豚', img: 'cw-puffer.png', charMeaning: '圓圓的水中動物。', word: '河豚', meaning: '生氣時身體會脹成圓球的魚。', example: '＿＿生氣時把身體脹得圓圓的。', options: ['河豚', '竹筒', '凹凸', '襯衫'] },
      { id: 'cw-抹', char: '抹', img: 'cw-wipe-table.png', charMeaning: '擦。', word: '抹布', meaning: '用來擦桌子、擦東西的布。', example: '媽媽用＿＿把桌子擦乾淨。', options: ['抹布', '托盤', '證明', '涵養'] },
      { id: 'cw-汐', char: '汐', img: 'cw-town.png', charMeaning: '傍晚的潮水。', word: '汐止', meaning: '新北市的一個地名。', example: '我的表哥住在＿＿。', options: ['汐止', '向日葵', '大白鯊', '牧羊'] },
      { id: 'cw-鏽', char: '鏽', img: 'cw-rusty-bike.png', charMeaning: '鐵器表面長出的紅褐色斑。', word: '生鏽', meaning: '鐵器表面長出紅褐色的東西。', example: '淋了雨的腳踏車＿＿了。', options: ['生鏽', '河豚', '偷窺', '竹筒'] },
      { id: 'cw-錨', char: '錨', img: 'cw-broken-car.png', charMeaning: '讓船停住的鐵器。', word: '拋錨', meaning: '船停下來；也指車子在路上壞掉。', example: '爸爸的車子在半路＿＿了。', options: ['拋錨', '凹凸', '襯衫', '抹布'] },
      { id: 'cw-牧', char: '牧', img: 'cw-shepherd.png', charMeaning: '放養牛羊。', word: '牧羊', meaning: '在草地上照顧、放養羊群。', example: '小男孩在山坡上＿＿。', options: ['牧羊', '托盤', '汐止', '證明'] },
      { id: 'cw-窺', char: '窺', img: 'cw-diary.png', charMeaning: '偷偷看。', word: '偷窺', meaning: '躲起來偷偷看別人。', example: '＿＿別人的日記很不禮貌。', options: ['偷窺', '涵養', '生鏽', '大白鯊'] },
      { id: 'cw-筒', char: '筒', img: 'cw-bamboo-rice.png', charMeaning: '中間空空的圓管。', word: '竹筒', meaning: '把竹子截下來，中間空空的一段。', example: '阿嬤用＿＿做了好吃的米糕。', options: ['竹筒', '拋錨', '向日葵', '河豚'] },
      { id: 'cw-凸', char: '凸', img: 'cw-bumpy-road.png', charMeaning: '突出來。', word: '凹凸', meaning: '有的地方陷下去，有的地方突出來。', example: '這條小路＿＿不平，要小心。', options: ['凹凸', '牧羊', '抹布', '生鏽'] },
      { id: 'cw-襯', char: '襯', img: 'cw-white-shirt.png', charMeaning: '貼身穿的。', word: '襯衫', meaning: '有領子、前面有一排扣子的上衣。', example: '爸爸穿著白＿＿去上班。', options: ['襯衫', '偷窺', '汐止', '竹筒'] },
      { id: 'cw-托', char: '托', img: 'cw-waiter.png', charMeaning: '用手掌撐住。', word: '托盤', meaning: '用來端東西的盤子。', example: '服務生用＿＿端來一杯果汁。', options: ['托盤', '凹凸', '涵養', '拋錨'] },
      { id: 'cw-證', char: '證', img: 'cw-photo-proof.png', charMeaning: '讓人相信是真的。', word: '證明', meaning: '用事實讓別人相信是真的。', example: '這張照片可以＿＿我那天在家。', options: ['證明', '襯衫', '牧羊', '向日葵'] }
    ],
    idioms: [
      { id: 'i-拐彎抹角', situationImg: 'id-roundabout-talk.png',
        anim: { bg: 'home', a: { kid: ['🧒', 30, 60, 14], mom: ['👩', 70, 60, 15], q: ['❓', 70, 35, 11] },
          s: [['弟弟想要買新玩具。', [['in', 'kid'], ['in', 'mom']]],
            ['他先說天氣，又說同學，就是不說重點。', [['wig', 'kid'], ['pop', 'q']]],
            ['媽媽聽得一頭霧水。', [['shake', 'mom']]]] },
        idiom: '拐彎抹角', char: '抹', meaning: '說話或做事不直接，繞來繞去說不到重點。', example: '有什麼話就直說吧，不要拐彎抹角。', situation: '弟弟想買玩具，卻先說天氣又說同學，繞了一大圈都不說重點。',
        fill: { options: ['他說話總是＿＿＿＿，大家聽了半天還不知道他要什麼。', '她說話簡單明白，一下就說到重點，從不＿＿＿＿。'], clue: '提示：哪一句是說話繞來繞去？', explain: '第一句用得對：他說話繞來繞去。第二句她說得直接明白，正好相反。' } },
      { id: 'i-管中窺豹', situationImg: 'id-tube-leopard.png',
        anim: { bg: 'park', a: { kid: ['🧒', 25, 60, 14], tube: ['🔭', 42, 55, 11], leo: ['🐆', 75, 60, 15] },
          s: [['小明從細細的管子裡看花豹。', [['in', 'kid'], ['pop', 'tube']]],
            ['他只看到一塊斑點。', [['pop', 'leo'], ['wig', 'leo']]],
            ['就說花豹只是一個點點。', [['shake', 'kid']]]] },
        idiom: '管中窺豹', char: '窺', meaning: '從管子裡看豹，只看到一塊斑紋，比喻看到的很少，不夠全面。', example: '只讀一頁就批評整本書，簡直是管中窺豹。', situation: '小明從細管子裡看花豹，只看到一塊斑點，就以為花豹只是一個點點。',
        fill: { options: ['只看一張照片就說這個地方不好玩，真是＿＿＿＿。', '他把整座山都走了一遍，看得非常完整，一點也不是＿＿＿＿。'], clue: '提示：哪一句是說只看到一小部分？', explain: '第一句用得對：只看一張照片，看到的太少。第二句他看得很完整，正好相反。' } },
      { id: 'i-一窺究竟', situationImg: 'id-peek-box.png',
        anim: { bg: 'room', a: { kid: ['🧒', 30, 60, 14], box: ['🎁', 62, 64, 14], eye: ['👀', 45, 40, 11] },
          s: [['客廳裡多了一個神祕的大箱子。', [['pop', 'box']]],
            ['弟弟好想知道裡面裝了什麼。', [['in', 'kid'], ['pop', 'eye']]],
            ['他悄悄走過去，打開來看個明白。', [['mv', 'kid', 50, 60], ['shake', 'box']]]] },
        idiom: '一窺究竟', char: '窺', meaning: '想要看個清楚，弄明白到底是怎麼一回事。', example: '聽說公園來了一隻孔雀，大家都跑去一窺究竟。', situation: '客廳多了一個神祕的大箱子，弟弟好想打開看清楚裡面是什麼。',
        fill: { options: ['巷口傳來奇怪的聲音，大家都想去＿＿＿＿。', '他對什麼都沒興趣，什麼事都不想＿＿＿＿。'], clue: '提示：哪一句是說想去看個清楚？', explain: '第一句用得對：大家好奇，想去看明白。第二句他沒興趣，用錯了。' } },
      { id: 'i-和盤托出', situationImg: 'id-tell-all.png',
        anim: {
          fix: { s: { 1: [['in', 'kid'], ['pop', 'vase'], ['shake', 'vase']] } },
          bg: 'home', a: { kid: ['🧒', 30, 60, 14], mom: ['👩', 70, 60, 15], vase: ['🏺', 50, 70, 11] },
          s: [['弟弟不小心打破了花瓶。', [['pop', 'vase'], ['shake', 'vase']]],
            ['媽媽回來了，看著他。', [['in', 'mom'], ['in', 'kid']]],
            ['他把事情從頭到尾全部說出來。', [['bow', 'kid']]]] },
        idiom: '和盤托出', char: '托', meaning: '把東西連盤子一起端出來，比喻把事情全部說出來，一點也不隱瞞。', example: '他終於把心裡的祕密和盤托出。', situation: '弟弟打破花瓶，媽媽回來後，他把事情從頭到尾全部說了出來。',
        fill: { options: ['被老師問起時，他就把整件事＿＿＿＿。', '他把祕密藏得好好的，什麼也不肯說，絕不＿＿＿＿。'], clue: '提示：哪一句是說把事情全部說出來？', explain: '第一句用得對：他把整件事都說了。第二句他什麼都不說，正好相反。' } },
      { id: 'i-凹凸不平', situationImg: 'id-bumpy-road.png',
        anim: { bg: 'farm', a: { bike: ['🚲', 20, 66, 14], rock: ['🪨', 50, 70, 10], hole: ['🕳️', 70, 74, 10] },
          s: [['鄉下有一條石頭小路。', [['pop', 'rock'], ['pop', 'hole']]],
            ['腳踏車騎在上面。', [['in', 'bike'], ['mv', 'bike', 50, 62]]],
            ['一路上下彈跳，好難騎。', [['jump', 'bike'], ['mv', 'bike', 85, 66]]]] },
        idiom: '凹凸不平', char: '凸', meaning: '表面高高低低，不平整。', example: '這條山路凹凸不平，車子開得很慢。', situation: '鄉下的石頭小路有坑有石頭，腳踏車騎上去一路彈跳。',
        fill: { options: ['颱風過後，馬路變得＿＿＿＿。', '剛鋪好的柏油路又平又滑，一點也不＿＿＿＿。'], clue: '提示：哪一句是說表面高高低低？', explain: '第一句用得對：颱風後馬路坑坑洞洞。第二句路又平又滑，正好相反。' } },
      { id: 'i-鐵證如山', situationImg: 'id-proof-pile.png',
        anim: {
          fix: { a: { drop: ['💧', 56, 80, 6], drop2: ['💧', 84, 82, 6] }, s: { 2: [['in', 'cat'], ['in', 'drop'], ['in', 'drop2'], ['wig', 'cat']] } },
          bg: 'room', a: { cop: ['👮', 30, 60, 15], cat: ['🐱', 70, 62, 13], fish: ['🐟', 70, 40, 10] },
          s: [['魚缸裡的魚不見了。', [['pop', 'fish'], ['out', 'fish']]],
            ['小貓嘴邊還有魚鱗，地上還有水滴。', [['in', 'cat'], ['wig', 'cat']]],
            ['證據清清楚楚，小貓沒辦法賴了。', [['in', 'cop'], ['bow', 'cat']]]] },
        idiom: '鐵證如山', char: '證', meaning: '證據像鐵一樣確實、像山一樣多，沒辦法推翻。', example: '監視器拍得清清楚楚，真是鐵證如山。', situation: '魚缸的魚不見了，小貓嘴邊還有魚鱗，證據清清楚楚，沒辦法賴。',
        fill: { options: ['照片、腳印都找到了，＿＿＿＿，小偷只好承認。', '大家只是隨便猜猜，一點證據也沒有，根本不是＿＿＿＿。'], clue: '提示：哪一句是說證據非常確實？', explain: '第一句用得對：證據都找到了。第二句只是亂猜，正好相反。' } }
    ],
    fix: [
      { id: 'fx-涵', char: '涵', wrong: '函', sentence: '水庫的涵洞正在排水。', options: ['涵', '函', '含'], clue: '這裡是讓水流過的通道，想一想，哪一個字的左邊是三點水？', explain: '要改成「涵」。讓水流過的通道是「涵洞」；「函」是信函的函。' },
      { id: 'fx-葵', char: '葵', wrong: '癸', sentence: '我在花園種了一棵向日葵。', options: ['葵', '癸', '揆'], clue: '這裡是一種花，想一想，哪一個字的上面是草字頭？', explain: '要改成「葵」。一種花是「向日葵」；「癸」的上面沒有草字頭。' },
      { id: 'fx-鯊', char: '鯊', wrong: '沙', sentence: '潛水員看到一條鯊魚游過。', options: ['鯊', '沙', '紗'], clue: '這裡是說海裡的大魚，想一想，哪一個字的下面是「魚」？', explain: '要改成「鯊」。海裡的大魚是「鯊魚」；「沙」是沙灘的沙。' },
      { id: 'fx-豚', char: '豚', wrong: '逐', sentence: '海豚跳出水面，好可愛。', options: ['豚', '逐', '家'], clue: '這裡是說聰明的海洋動物，想一想，哪一個字的左邊是月字旁？', explain: '要改成「豚」。聰明的海洋動物是「海豚」；「逐」是追逐的逐。' },
      { id: 'fx-抹', char: '抹', wrong: '末', sentence: '姐姐在臉上抹了一層乳液。', options: ['抹', '末', '沫'], clue: '這裡是說用手塗，想一想，哪一個字的左邊是提手旁？', explain: '要改成「抹」。用手塗是「抹」；「末」是週末的末。' },
      { id: 'fx-汐', char: '汐', wrong: '夕', sentence: '月亮會影響海水的潮汐。', options: ['汐', '夕', '沙'], clue: '這裡是說海水漲退，想一想，哪一個字的左邊是三點水？', explain: '要改成「汐」。海水漲退是「潮汐」；「夕」是夕陽的夕。' },
      { id: 'fx-鏽', char: '鏽', wrong: '繡', sentence: '這把鐵鎚已經生鏽了。', options: ['鏽', '繡', '肅'], clue: '這裡是鐵器長出紅褐色的斑，想一想，哪一個字的左邊是金字旁？', explain: '要改成「鏽」。鐵器長斑是「生鏽」；「繡」是刺繡的繡。' },
      { id: 'fx-錨', char: '錨', wrong: '貓', sentence: '船長下令把錨拋進海裡。', options: ['錨', '貓', '苗'], clue: '這裡是讓船停住的鐵器，想一想，哪一個字的左邊是金字旁？', explain: '要改成「錨」。讓船停住的是「錨」；「貓」是小貓的貓。' },
      { id: 'fx-牧', char: '牧', wrong: '枚', sentence: '草原上的牧人趕著羊群。', options: ['牧', '枚', '收'], clue: '這裡是說照顧牛羊的人，想一想，哪一個字的左邊是牛字旁？', explain: '要改成「牧」。照顧牛羊的人是「牧人」；「枚」是一枚硬幣的枚。' },
      { id: 'fx-窺', char: '窺', wrong: '規', sentence: '他從門縫往裡面窺看。', options: ['窺', '規', '窮'], clue: '這裡是說偷偷看，想一想，哪一個字的上面是穴字頭？', explain: '要改成「窺」。偷偷看是「窺看」；「規」是規定的規。' },
      { id: 'fx-筒', char: '筒', wrong: '同', sentence: '請把廢紙丟進筒子裡。', options: ['筒', '同', '桐'], clue: '這裡是說圓圓空空的容器，想一想，哪一個字的上面是竹字頭？', explain: '要改成「筒」。圓圓空空的容器是「筒」；「同」是相同的同。' },
      { id: 'fx-凸', char: '凸', wrong: '凹', sentence: '他的額頭撞出一個凸起的包。', options: ['凸', '凹', '出'], clue: '這裡是說腫起來、突出來，想一想，哪一個字的中間是往上突出？', explain: '要改成「凸」。突出來是「凸」；「凹」是陷下去。' },
      { id: 'fx-襯', char: '襯', wrong: '親', sentence: '這件襯衫是哥哥的。', options: ['襯', '親', '新'], clue: '這裡是說有領子的上衣，想一想，哪一個字的左邊是衣字旁？', explain: '要改成「襯」。有領子的上衣是「襯衫」；「親」是親人的親。' },
      { id: 'fx-托', char: '托', wrong: '宅', sentence: '她用手托著下巴想事情。', options: ['托', '宅', '毛'], clue: '這裡是說用手掌撐住，想一想，哪一個字的左邊是提手旁？', explain: '要改成「托」。用手撐住是「托」；「宅」是住宅的宅。' },
      { id: 'fx-證', char: '證', wrong: '登', sentence: '出國要帶好護照和身分證。', options: ['證', '登', '燈'], clue: '這裡是表明自己是誰的卡片，想一想，哪一個字的左邊是言字旁？', explain: '要改成「證」。證明身分的卡片是「身分證」；「登」是登山的登。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿養」是待人寬厚、不亂發脾氣的修養。', sentence: '老師很有＿養，總是笑著說話。', frame: '＿養', options: ['涵', '函'], answer: '涵', clue: '提示：這個字的左邊是三點水。', explain: '答案是「涵」；「函」是信函的函，左邊沒有三點水。' },
      { id: 's2', meaning: '「信＿」是寫給別人的書信。', sentence: '學校寄來一封信＿。', frame: '信＿', options: ['函', '涵'], answer: '函', clue: '提示：這個字的左邊沒有三點水。', explain: '答案是「函」；「涵」是涵養的涵，左邊有三點水。' },
      { id: 's3', meaning: '「＿布」是擦桌子用的布。', sentence: '我用＿布把窗戶擦亮。', frame: '＿布', options: ['抹', '末'], answer: '抹', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「抹」；「末」是週末的末，左邊沒有提手旁。' },
      { id: 's4', meaning: '「週＿」是星期六和星期日。', sentence: '這個週＿我們要去露營。', frame: '週＿', options: ['末', '抹'], answer: '末', clue: '提示：這個字的左邊沒有提手旁。', explain: '答案是「末」；「抹」是抹布的抹，左邊是提手旁。' },
      { id: 's5', meaning: '「潮＿」是海水每天定時漲起和退下。', sentence: '海邊的潮＿每天都在變化。', frame: '潮＿', options: ['汐', '夕'], answer: '汐', clue: '提示：這個字的左邊是三點水。', explain: '答案是「汐」；「夕」是夕陽的夕，左邊沒有三點水。' },
      { id: 's6', meaning: '「＿陽」是傍晚快下山的太陽。', sentence: '海邊的＿陽把天空染紅了。', frame: '＿陽', options: ['夕', '汐'], answer: '夕', clue: '提示：這個字的左邊沒有三點水。', explain: '答案是「夕」；「汐」是潮汐的汐，左邊是三點水。' },
      { id: 's7', meaning: '「拋＿」是車子在路上壞掉，開不動了。', sentence: '車子在高速公路上拋＿了。', frame: '拋＿', options: ['錨', '貓'], answer: '錨', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「錨」；「貓」是小貓的貓，左邊是豸字旁。' },
      { id: 's8', meaning: '「小＿」是喵喵叫的寵物。', sentence: '家裡的小＿在沙發上睡覺。', frame: '小＿', options: ['貓', '錨'], answer: '貓', clue: '提示：這個字的左邊是豸字旁。', explain: '答案是「貓」；「錨」是拋錨的錨，左邊是金字旁。' },
      { id: 's9', meaning: '「＿場」是放養牛羊的地方。', sentence: '我們去＿場餵小羊。', frame: '＿場', options: ['牧', '枚'], answer: '牧', clue: '提示：這個字的左邊是牛字旁。', explain: '答案是「牧」；「枚」是一枚硬幣的枚，左邊是木字旁。' },
      { id: 's10', meaning: '「一＿」是計算硬幣、郵票的單位。', sentence: '我在地上撿到一＿硬幣。', frame: '一＿', options: ['枚', '牧'], answer: '枚', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「枚」；「牧」是牧場的牧，左邊是牛字旁。' },
      { id: 's11', meaning: '「＿衫」是有領子、有扣子的上衣。', sentence: '哥哥穿上白＿衫去面試。', frame: '＿衫', options: ['襯', '親'], answer: '襯', clue: '提示：這個字的左邊是衣字旁。', explain: '答案是「襯」；「親」是親人的親，左邊沒有衣字旁。' },
      { id: 's12', meaning: '「＿人」是有血緣關係的家人。', sentence: '過年時，＿人都回來團聚。', frame: '＿人', options: ['親', '襯'], answer: '親', clue: '提示：這個字的左邊沒有衣字旁。', explain: '答案是「親」；「襯」是襯衫的襯，左邊是衣字旁。' }
    ],
    listen: [
      { id: 'l1', text: '能包容別人的心胸。', answer: 0, options: [{ text: '肚量', img: 'big-heart.png' }, { text: '祕藏', img: 'treasure.png' }, { text: '牧場', img: 'pasture.png' }, { text: '琉璃', img: 'glass-door.png' }] },
      { id: 'l2', text: '牙齒尖利、游得很快的大型海洋動物。', answer: 0, options: [{ text: '鯊魚', img: 'shark.png' }, { text: '海葵', img: 'sea-anemone.png' }, { text: '海豚', img: 'dolphin.png' }, { text: '鏽錨', img: 'rusty-anchor.png' }] },
      { id: 'l3', text: '海水每天定時漲起和退下。', answer: 0, options: [{ text: '潮汐', img: 'tide.png' }, { text: '鼓譟', img: 'noisy.png' }, { text: '壯麗', img: 'magnificent.png' }, { text: '見證', img: 'witness.png' }] },
      { id: 'l4', text: '放養牛羊的地方。', answer: 0, options: [{ text: '牧場', img: 'pasture.png' }, { text: '琉璃', img: 'glass-door.png' }, { text: '氧氣筒', img: 'oxygen-tank.png' }, { text: '肚量', img: 'big-heart.png' }] },
      { id: 'l5', text: '沒有終點，永遠不會完。', answer: 0, options: [{ text: '無窮無盡', img: 'endless.png' }, { text: '一窺', img: 'peek.png' }, { text: '激發', img: 'inspire.png' }, { text: '海涵', img: 'forgiving.png' }] },
      { id: 'l6', text: '潛水時背在身上，讓人在水裡也能呼吸的長罐子。', answer: 0, options: [{ text: '氧氣筒', img: 'oxygen-tank.png' }, { text: '鏽錨', img: 'rusty-anchor.png' }, { text: '抹香鯨', img: 'sperm-whale.png' }, { text: '祕藏', img: 'treasure.png' }] },
      { id: 'l7', text: '用旁邊的東西對比，讓主要的東西更明顯。', answer: 0, options: [{ text: '襯托', img: 'contrast.png' }, { text: '凸顯', img: 'stand-out.png' }, { text: '見證', img: 'witness.png' }, { text: '鼓譟', img: 'noisy.png' }] },
      { id: 'l8', text: '親眼看到，能作為依據。', answer: 0, options: [{ text: '見證', img: 'witness.png' }, { text: '一窺', img: 'peek.png' }, { text: '激發', img: 'inspire.png' }, { text: '潮汐', img: 'tide.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '顏色', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出是什麼顏色，說說看。',
      /* 短語一：顏色＋的＋東西（詩裡的「亮藍的高速公路」） */
      intro: { example: '亮藍的大海', img: 'ph-blue-sea.png',
        parts: [{ text: '亮藍', role: '顏色' }, { text: '的' }, { text: '大海', role: '東西' }],
        explain: '在東西前面加上「顏色＋的」，畫面就更清楚，像詩裡的「亮藍的高速公路」。' },
      pick: [
        { id: 'ph1', img: 'ph-blue-sea.png', before: '', join: '的', noun: '大海', ask: '什麼顏色的大海', look: '再看看圖片，陽光下的大海藍得發亮。', options: ['亮藍', '雪白', '火紅', '金黃'], clue: '提示：大海是什麼顏色？', explain: '答案是「亮藍」，是「亮藍的大海」。' },
        { id: 'ph2', img: 'ph-white-sand.png', before: '', join: '的', noun: '沙灘', ask: '什麼顏色的沙灘', look: '再看看圖片，沙灘白得像雪一樣。', options: ['雪白', '翠綠', '亮藍', '火紅'], clue: '提示：像雪一樣的顏色。', explain: '答案是「雪白」，是「雪白的沙灘」。' },
        { id: 'ph3', img: 'ph-red-sun.png', before: '', join: '的', noun: '夕陽', ask: '什麼顏色的夕陽', look: '再看看圖片，傍晚的太陽紅得像火。', options: ['火紅', '雪白', '翠綠', '粉紅'], clue: '提示：像火一樣的顏色。', explain: '答案是「火紅」，是「火紅的夕陽」。' },
        { id: 'ph4', img: 'ph-green-grass.png', before: '', join: '的', noun: '草原', ask: '什麼顏色的草原', look: '再看看圖片，草原綠油油的。', options: ['翠綠', '金黃', '雪白', '亮藍'], clue: '提示：草是什麼顏色？', explain: '答案是「翠綠」，是「翠綠的草原」。' },
        { id: 'ph5', img: 'ph-gold-field.png', before: '', join: '的', noun: '稻田', ask: '什麼顏色的稻田', look: '再看看圖片，稻子成熟了，一片黃澄澄。', options: ['金黃', '翠綠', '粉紅', '火紅'], clue: '提示：成熟的稻子是什麼顏色？', explain: '答案是「金黃」，是「金黃的稻田」。' },
        { id: 'ph6', img: 'ph-pink-coral.png', before: '', join: '的', noun: '珊瑚', ask: '什麼顏色的珊瑚', look: '再看看圖片，海底的珊瑚是淡淡的紅色。', options: ['粉紅', '金黃', '雪白', '翠綠'], clue: '提示：淡淡的紅色。', explain: '答案是「粉紅」，是「粉紅的珊瑚」。' }
      ],
      say: [],
      /* 第二個短語：Ａ的Ｂ（詩裡的「海藻的草原」、「浪花的琉璃門」） */
      phrase2: {
        intro: { example: '海藻的草原', img: 'pq-seaweed.png',
          parts: [{ text: '海藻', role: '真的東西' }, { text: '的' }, { text: '草原', role: '像什麼' }],
          explain: '把真的東西說成像另一樣東西，中間加「的」，就變成很美的說法，像詩裡的「海藻的草原」。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-seaweed.png', before: '', join: '的', noun: '草原', ask: '什麼的草原', look: '再看看圖片，海底的海藻長得密密麻麻，隨水搖擺。', options: ['海藻', '浪花', '星星', '珊瑚'], clue: '提示：海底什麼東西長得像一片草原？', explain: '答案是「海藻」，完整的短語是「海藻的草原」。' },
          { id: 'p2-pq2', img: 'pq-fish-farm.png', before: '', join: '的', noun: '牧場', ask: '什麼的牧場', look: '再看看圖片，一大群魚在海裡游來游去，像放養的羊群。', options: ['水族', '海藻', '月光', '浪花'], clue: '提示：海裡的動物們聚在一起，像牛羊在牧場。', explain: '答案是「水族」，完整的短語是「水族的牧場」。' },
          { id: 'p2-pq3', img: 'pq-wave-door.png', before: '', join: '的', noun: '琉璃門', ask: '什麼的琉璃門', look: '再看看圖片，透明的浪花亮晶晶的，好像一扇門。', options: ['浪花', '星星', '水族', '月光'], clue: '提示：海面上透明亮亮的是什麼？', explain: '答案是「浪花」，完整的短語是「浪花的琉璃門」。' },
          { id: 'p2-pq4', img: 'pq-coral-castle.png', before: '', join: '的', noun: '城堡', ask: '什麼的城堡', look: '再看看圖片，海底的珊瑚一層層疊起來，好像一座城堡。', options: ['珊瑚', '浪花', '水族', '月光'], clue: '提示：海底什麼東西疊得像城堡？', explain: '答案是「珊瑚」，完整的短語是「珊瑚的城堡」。' },
          { id: 'p2-pq5', img: 'pq-star-lamp.png', before: '', join: '的', noun: '小燈', ask: '什麼的小燈', look: '再看看圖片，夜空中一閃一閃的光點，好像一盞盞小燈。', options: ['星星', '海藻', '珊瑚', '浪花'], clue: '提示：夜空中一閃一閃的是什麼？', explain: '答案是「星星」，完整的短語是「星星的小燈」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-seaweed.png', parts: ['海藻', '的', '草原'] },
          { id: 'pq2', img: 'pq-fish-farm.png', parts: ['水族', '的', '牧場'] },
          { id: 'pq3', img: 'pq-wave-door.png', parts: ['浪花', '的', '琉璃門'] },
          { id: 'pq4', img: 'pq-coral-castle.png', parts: ['珊瑚', '的', '城堡'] },
          { id: 'pq5', img: 'pq-star-lamp.png', parts: ['星星', '的', '小燈'] }
        ]
      },
      words: [
        { word: '好奇', meaning: '對不知道的事很想去了解。', img: 'curious.png' },
        { word: '邀請', meaning: '請別人來參加或一起做某件事。', img: 'invite.png' }
      ],
      choose: [
        { id: 'pw1', word: '好奇', options: ['弟弟對天上的星星很好奇。', '我把好奇放進冰箱。'], clue: '提示：想一想，「好奇」是不是很想知道？', explain: '第一句用得對：很想知道星星的事。好奇不能放進冰箱。' },
        { id: 'pw2', word: '邀請', options: ['我邀請好朋友來參加生日會。', '我邀請了一碗麵。'], clue: '提示：想一想，「邀請」是不是請別人來？', explain: '第一句用得對：請朋友來參加。邀請的對象是人，不是麵。' }
      ],
      make: [
        { id: 'pm1', word: '好奇', clue: '提示：想想看，你對什麼東西最好奇？', model: '我對海底的生物很好奇。' },
        { id: 'pm2', word: '邀請', clue: '提示：想想看，你想邀請誰做什麼？', model: '我想邀請全班同學一起去海洋館。' }
      ]
    },
    pattern: [
      { key: 'dang', id: 'dg', title: '當……，……', img: 'dang.png',
        meaning: '「當」說出某個時候或某種情形，後面說出那時發生的事。',
        examples: ['當太陽升起，海面閃著金色的光。'],
        match: [
          { id: 'pt-dg-m1', img: 'pt-low-tide.png', front: '當海水退潮，', options: ['沙灘上露出好多小螃蟹。', '海水全部變成甜甜果汁。', '月亮就掉進深深海裡。'], clue: '提示：海水退了，沙灘上會出現什麼？', explain: '答案是「沙灘上露出好多小螃蟹」：說出那時發生的事。' },
          { id: 'pt-dg-m2', img: 'pt-whale-show.png', front: '當鯨魚游出水面，', options: ['遊客都興奮的拍照。', '遊客都變成了魚。', '船飛上了天空。'], clue: '提示：看到鯨魚，遊客會怎麼做？', explain: '答案是「遊客都興奮的拍照」：說出那時發生的事。' },
          { id: 'pt-dg-m3', img: 'pt-night-stars.png', front: '當夜晚來臨，', options: ['天上亮起一顆顆星星。', '太陽才從西邊升起。', '小鳥開始跳進水裡游泳。'], clue: '提示：晚上到了，天上會出現什麼？', explain: '答案是「天上亮起一顆顆星星」：說出那時發生的事。' }
        ],
        conj: [
          { id: 'pt-dg-c1', full: '當鐘聲響起，同學們排好隊走進教室。', img: 'pt-school-bell.png', sentence: '＿鐘聲響起，同學們排好隊走進教室。', options: ['當', '卻', '才'], clue: '提示：說出某個時候會發生的事。', explain: '答案是「當」：說出鐘聲響起的時候。' },
          { id: 'pt-dg-c2', full: '當我潛進水裡，看見五顏六色的小魚。', img: 'pt-snorkel.png', sentence: '＿我潛進水裡，看見五顏六色的小魚。', options: ['當', '卻', '才'], clue: '提示：說出某個時候會發生的事。', explain: '答案是「當」：說出潛進水裡的時候。' },
          { id: 'pt-dg-c3', full: '當春天來到，花園裡開滿了花。', img: 'pt-spring-garden.png', sentence: '＿春天來到，花園裡開滿了花。', options: ['當', '卻', '才'], clue: '提示：說出某個時候會發生的事。', explain: '答案是「當」：說出春天來的時候。' }
        ],
        half: [
          { id: 'pt-dg-h1', front: '當大浪打上岸，', clue: '提示：那時候發生了什麼事？', model: '小朋友們尖叫著往後跑。' },
          { id: 'pt-dg-h2', front: '當我走進海洋館，', clue: '提示：那時候你看到了什麼？', model: '一隻大鯊魚從我頭上游過去。' }
        ],
        whole: [
          { id: 'pt-dg-w1', clue: '提示：先用「當」說出某個時候，再說那時發生的事。', model: '當媽媽打開門，小狗立刻衝過去撒嬌。' }
        ] },
      { key: 'que', id: 'qu', title: '……，卻……', img: 'que.png',
        meaning: '前面說出一種情形，「卻」後面說出和前面不一樣、讓人意外的事。',
        examples: ['恐龍早就消失了，鯨魚卻還在大海裡噴水。'],
        match: [
          { id: 'pt-qu-m1', img: 'pt-small-ant.png', front: '小螞蟻的身體很小，', options: ['卻能搬動比牠大的餅乾。', '卻是一隻非常巨大的大象。', '卻每天都在海裡游泳。'], clue: '提示：身體小，卻能做到什麼厲害的事？', explain: '答案是「卻能搬動比牠大的餅乾」：說出讓人意外的事。' },
          { id: 'pt-qu-m2', img: 'pt-rain-sun.png', front: '天上還下著雨，', options: ['太陽卻出來了。', '雨卻變成了糖果。', '小狗卻開始讀書。'], clue: '提示：下雨時，竟然出現什麼？', explain: '答案是「太陽卻出來了」：說出和前面不一樣的事。' },
          { id: 'pt-qu-m3', img: 'pt-ugly-tasty.png', front: '這顆水果看起來醜醜的，', options: ['吃起來卻很香甜。', '卻會說話唱歌。', '卻長出了翅膀。'], clue: '提示：外表醜，吃起來怎麼樣？', explain: '答案是「吃起來卻很香甜」：說出讓人意外的事。' }
        ],
        conj: [
          { id: 'pt-qu-c1', full: '弟弟練習了很久，卻還是不會吹口哨。', img: 'pt-whistle.png', sentence: '弟弟練習了很久，＿還是不會吹口哨。', options: ['卻', '當', '就'], clue: '提示：練了很久，結果和想的不一樣。', explain: '答案是「卻」：說出讓人意外的結果。' },
          { id: 'pt-qu-c2', full: '外面很冷，屋子裡卻暖呼呼的。', img: 'pt-warm-room.png', sentence: '外面很冷，屋子裡＿暖呼呼的。', options: ['卻', '當', '就'], clue: '提示：裡外的感覺不一樣。', explain: '答案是「卻」：說出和前面相反的情形。' },
          { id: 'pt-qu-c3', full: '大海看起來很平靜，海底卻熱鬧得很。', img: 'pt-busy-seabed.png', sentence: '大海看起來很平靜，海底＿熱鬧得很。', options: ['卻', '當', '就'], clue: '提示：海面和海底不一樣。', explain: '答案是「卻」：說出和前面不一樣的事。' }
        ],
        half: [
          { id: 'pt-qu-h1', front: '這隻小狗的個子很小，', clue: '提示：牠有什麼讓人意外的地方？記得要說「卻」。', model: '叫聲卻非常響亮。' },
          { id: 'pt-qu-h2', front: '哥哥明明很想睡覺，', clue: '提示：他做了什麼意外的事？記得要說「卻」。', model: '卻還是把功課寫完才上床。' }
        ],
        whole: [
          { id: 'pt-qu-w1', clue: '提示：先說一種情形，再用「卻」說出讓人意外的事。', model: '妹妹年紀最小，膽子卻最大。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇或思考，有時候自己再說出答案。', example: '詩的開頭連續問了四個問題，讓讀者對大海好奇起來。',
          show: { sentence: '你知道海底住著哪些動物嗎？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道鯨魚為什麼會噴水嗎？', answer: true, clue: '提示：這句話有沒有用問句引起好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '鯨魚在噴水。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['你想不想變成一條魚？', '我會游泳。'], clue: '提示：哪一句是在問問題，讓人想一想？', explain: '「你想不想變成一條魚？」是設問。' },
            { id: 'rh-qu-p2', options: ['海為什麼是鹹的？因為海水裡有鹽。', '海水很鹹。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p3', options: ['你見過會發光的魚嗎？', '有些魚會發光。', '我喜歡魚。'], clue: '提示：哪一句有問號，讓人好奇？', explain: '「你見過會發光的魚嗎？」是設問。' },
            { id: 'rh-qu-p4', options: ['大海有多深？深到連陽光都照不到底。', '大海很深。', '海是藍色的。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p5', options: ['誰是海裡最大的動物？是藍鯨。', '藍鯨很大。', '海裡有藍鯨。', '我看過藍鯨的照片。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p6', options: ['你能猜到章魚有幾隻腳嗎？', '章魚有八隻腳。', '章魚會噴墨。', '我在海邊。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「你能猜到章魚有幾隻腳嗎？」是設問。' }
          ] },
        { key: 'personify', name: '擬人', meaning: '把動物、東西或看不見的事物寫得像人一樣，會說話、會做人才會做的事。', example: '詩人說大海「吞吐著潮汐」，還有「滿肚子」的故事，把大海寫得像人一樣。',
          show: { sentence: '大海張開雙手，歡迎我們回家。', mark: ['張開雙手', '歡迎'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '浪花在沙灘上嘻嘻哈哈的追逐。', answer: true, mark: ['嘻嘻哈哈的追逐'], clue: '提示：浪花會不會像人一樣嘻嘻哈哈？', explain: '是擬人：浪花不會笑，這句把浪花寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '浪花打在沙灘上。', answer: false, clue: '提示：這句話裡的浪花，有沒有做人才會做的事？', explain: '不是擬人：浪花本來就會打上沙灘。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['海星躺在沙灘上曬太陽。', '沙灘上有海星。'], mark: ['躺在沙灘上曬太陽'], clue: '提示：哪一句的海星像人一樣在曬太陽？', explain: '「海星躺在沙灘上曬太陽」是擬人。' },
            { id: 'rh-pe-p2', options: ['老船錨靜靜的回憶過去。', '船錨在海底。'], mark: ['回憶過去'], clue: '提示：哪一句的船錨像人一樣會回憶？', explain: '「老船錨靜靜的回憶過去」是擬人。' },
            { id: 'rh-pe-p3', options: ['海草跟著音樂扭腰跳舞。', '海草在水裡搖動。', '海草是綠色的。'], mark: ['扭腰跳舞'], clue: '提示：哪一句的海草像人一樣跳舞？', explain: '「海草跟著音樂扭腰跳舞」是擬人。' },
            { id: 'rh-pe-p4', options: ['月亮在海面上照鏡子。', '月光照在海上。', '今晚有月亮。'], mark: ['照鏡子'], clue: '提示：哪一句的月亮像人一樣照鏡子？', explain: '「月亮在海面上照鏡子」是擬人。' },
            { id: 'rh-pe-p5', options: ['小螃蟹害羞的躲進洞裡。', '螃蟹有兩隻大鉗子。', '沙灘上有洞。', '我抓到螃蟹。'], mark: ['害羞的'], clue: '提示：哪一句的螃蟹像人一樣會害羞？', explain: '「小螃蟹害羞的躲進洞裡」是擬人。' },
            { id: 'rh-pe-p6', options: ['海風在我耳邊說悄悄話。', '海邊的風很大。', '我在吹風。', '風從海上吹來。'], mark: ['說悄悄話'], clue: '提示：哪一句的海風像人一樣會說話？', explain: '「海風在我耳邊說悄悄話」是擬人。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '你知道海裡有多少種魚嗎？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人好奇？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh2', sentence: '珊瑚為什麼會變白？因為海水變熱了。', answer: '設問', clue: '提示：這句話是不是先問問題，再說答案？', explain: '答案是「設問」：先問再自己回答。' },
        { id: 'rh3', sentence: '太陽公公慢慢的走進海裡睡覺。', answer: '擬人', mark: ['走進海裡睡覺'], clue: '提示：太陽會不會像人一樣去睡覺？', explain: '答案是「擬人」：把太陽寫得像人一樣。' },
        { id: 'rh4', sentence: '小魚們排著隊去上學。', answer: '擬人', mark: ['排著隊去上學'], clue: '提示：小魚會不會像人一樣去上學？', explain: '答案是「擬人」：把小魚寫得像人一樣。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W09 = d; }
})(this);

/* 三下第 7 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['小新和媽媽', '小新和老師', '作者和全班同學', '王羲之和王獻之'], paras: [1, 5], why: '課文裡說話的是小新和媽媽，爸爸只是被提到。' },
      { id: 'wh-shi', key: '事', options: ['媽媽做泡菜，小新忍不住偷吃', '小新幫媽媽做蛋糕', '全家去夜市吃小吃', '小新養了一隻小貓'], paras: [1, 4], why: '媽媽做了泡菜，隔天發現小新偷吃了幾口。' },
      { id: 'wh-time', key: '時', options: ['做泡菜那天和隔天', '去年冬天', '很久很久以前', '下課的時候'], paras: [1, 4], why: '先是做泡菜那天，接著是隔天媽媽發現泡菜被偷吃。' },
      { id: 'wh-di', key: '地', options: ['小新的家', '學校的教室', '菜市場', '茶園'], paras: [2, 4], why: '媽媽在家裡切白菜、做泡菜。' },
      { id: 'wh-wu', key: '物', options: ['泡菜', '蛋糕', '烏龍茶', '餅乾'], paras: [1, 3], why: '整篇都在說媽媽做的泡菜。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qg: 'extract', qi: 'extract', qj: 'extract', qf: 'interpret', qh: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qf: { think: ['以前的人，白菜種太多又賣不掉，會怎麼樣？', '做成泡菜以後，白菜還會不會浪費掉？'], why: '白菜太多又賣不掉，放久了會壞掉。做成泡菜可以放比較久，就不會浪費，所以是愛惜食物。' },
      qh: { think: ['家裡的小貓會不會自己打開罐子？', '媽媽心裡有數，她知道是誰偷吃的？'], why: '小貓打不開罐子。媽媽心裡知道是小新偷吃，故意開玩笑說「小貓真厲害」，其實是在說小新。' }
    },
    talkChoices: {
      k1: { good: ['我以前覺得青椒很苦，吃了才知道是甜的。', '我以前覺得游泳好可怕，學了以後才發現好好玩。'], bad: ['我以前很喜歡吃西瓜，現在還是一樣喜歡。', '我覺得游泳很好玩，因為夏天泡在水裡很涼快。'], why: '題目要說想法哪裡不一樣。「還是一樣喜歡」想法沒有變；「游泳很好玩」沒有說以前怎麼想。' },
      k2: { good: ['我忍不住偷吃一塊餅乾，後來跟媽媽說了。', '我忍不住偷看了禮物，後來跟爸爸道歉。'], bad: ['我看到桌上有餅乾，聞起來好香好想吃。', '我每天放學後會先寫功課，寫完才看卡通。'], why: '題目要說忍不住做的事和後來怎麼了。「好想吃」還沒有做；「先寫功課」不是忍不住做的事。' }
    },
    hanzi: [
      { id: 'h-罐', combo: { layout: 'lr', parts: [['缶', 'm', '瓦罐'], ['雚', 's', '']] }, char: '罐', zhuyin: 'ㄍㄨㄢˋ', radical: '缶', strokes: 24, words: ['瓶罐', '罐頭'], say: '罐，罐頭的罐', cloze: '＿頭', img: 'jars.png', options: ['罐', '灌', '觀', '權'], clue: '這個字的左邊是「缶」，右邊是「雚」。', explain: '答案是「罐」；「灌」的左邊是三點水，「觀」的右邊是「見」，「權」的左邊是木字旁。', parts: ['缶', '雚'], story: '左邊的「缶」很久以前是裝東西的瓦罐，右邊的「雚」念起來像「罐」。用來裝東西的瓶瓶罐罐，就是「罐」。', sentence: '媽媽打開一罐鳳梨罐頭。', build: { layout: 'lr', show: ['？', '雚'], answer: '缶', options: ['缶', '氵', '木', '見'], clue: '想一想：很久以前裝東西的瓦罐，是哪一個部首？' } },
      { id: 'h-醃', combo: { layout: 'lr', parts: [['酉', 'm', '酒罈'], ['奄', 's', '']] }, char: '醃', zhuyin: 'ㄧㄢ', radical: '酉', strokes: 15, words: ['醃漬', '醃肉'], say: '醃，醃肉的醃', cloze: '＿肉', img: 'pickle.png', options: ['醃', '淹', '掩', '庵'], clue: '這個字的左邊是「酉」，右邊是「奄」。', explain: '答案是「醃」；「淹」的左邊是三點水，「掩」的左邊是提手旁，「庵」的外面是「广」。', parts: ['酉', '奄'], story: '左邊的「酉」很久以前像一個罈子，右邊的「奄」念起來像「醃」。把食物和鹽放進罈子裡泡著，就是「醃」。', sentence: '奶奶把豬肉醃起來，過年再吃。', build: { layout: 'lr', show: ['？', '奄'], answer: '酉', options: ['酉', '氵', '扌', '口'], clue: '想一想：很久以前，食物要泡在什麼裡面？左邊放這個部首。' } },
      { id: 'h-漬', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['責', 's', '']] }, char: '漬', zhuyin: 'ㄗˋ', radical: '水', strokes: 14, words: ['醃漬', '油漬'], say: '漬，油漬的漬', cloze: '油＿', img: 'pickle.png', options: ['漬', '積', '績', '責'], clue: '這個字的左邊是三點水，右邊是「責」。', explain: '答案是「漬」；「積」的左邊是禾字旁，「績」的左邊是糸字旁，「責」沒有三點水。', parts: ['氵', '責'], story: '左邊是三點水，和水有關，右邊的「責」念起來有點像「漬」。泡在水裡，或是沾在衣服上的髒印子，就是「漬」。', sentence: '我的衣服沾到一塊油漬。', build: { layout: 'lr', show: ['？', '責'], answer: '氵', options: ['氵', '禾', '糸', '木'], clue: '想一想：食物要泡著，和什麼有關？左邊放這個部首。' } },
      { id: 'h-疑', combo: { type: '形聲字', pict: '很久以前，「疑」像一個人拄著拐杖站在路口，東看西看，不知道該往哪裡走。' }, char: '疑', zhuyin: 'ㄧˊ', radical: '疋', strokes: 14, words: ['疑惑', '懷疑'], say: '疑，懷疑的疑', cloze: '懷＿', img: 'puzzled.png', options: ['疑', '凝', '礙', '擬'], clue: '這個字的左邊沒有兩點水，也沒有石字旁和提手旁。', explain: '答案是「疑」；「凝」的左邊是兩點水，「礙」的左邊是石字旁，「擬」的左邊是提手旁。', parts: ['匕', '矢', '龴', '疋'], story: '很久以前，「疑」像一個人站在路口，東看西看，不知道該往哪裡走。心裡不確定、想不通，就是「疑」。', sentence: '他說的話好奇怪，讓人懷疑。' },
      { id: 'h-惑', combo: { layout: 'tb', parts: [['或', 's', ''], ['心', 'm', '心']] }, char: '惑', zhuyin: 'ㄏㄨㄛˋ', radical: '心', strokes: 12, words: ['疑惑', '困惑'], say: '惑，困惑的惑', cloze: '困＿', img: 'puzzled.png', options: ['惑', '或', '感', '域'], clue: '這個字的上面是「或」，下面是「心」。', explain: '答案是「惑」；「或」的下面沒有心，「感」的上面是「咸」，「域」的左邊是土字旁。', parts: ['或', '心'], story: '上面的「或」念起來像「惑」，下面是「心」。心裡想來想去，搞不清楚，就是「惑」。', sentence: '這題好難，大家都很困惑。', build: { layout: 'tb', show: ['或', '？'], answer: '心', options: ['心', '土', '口', '木'], clue: '想一想：「想」和「念」的下面都有這個部首。' } },
      { id: 'h-產', combo: { type: '形聲字', pict: '上面是「文」和「厂」，下面是「生」。東西從土裡長出來、從工廠做出來，就是「產」。' }, char: '產', zhuyin: 'ㄔㄢˇ', radical: '生', strokes: 11, words: ['生產', '特產'], say: '產，特產的產', cloze: '特＿', img: 'harvest.png', options: ['產', '彥', '顏', '岸'], clue: '這個字的下面是「生」。', explain: '答案是「產」，下面是「生」；「彥」的下面是「彡」，「顏」的右邊是「頁」，「岸」的上面是「山」。', parts: ['文', '厂', '生'], story: '下面是「生」，生出來、長出來的意思。東西從土裡長出來、從工廠做出來，就是「產」。', sentence: '宜蘭的特產是牛舌餅。' },
      { id: 'h-菌', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['囷', 's', '']] }, char: '菌', zhuyin: 'ㄐㄩㄣˋ', radical: '艸', strokes: 12, words: ['好菌', '細菌'], say: '菌，細菌的菌', cloze: '細＿', img: 'good-bacteria.png', options: ['菌', '囷', '茵', '苗'], clue: '這個字的上面是草字頭，下面是「囷」。', explain: '答案是「菌」；「囷」沒有草字頭，「茵」的下面是「因」，「苗」的下面是「田」。', parts: ['艹', '囷'], story: '上面是草字頭，下面的「囷」念起來像「菌」。像香菇那樣，或是小到眼睛看不見的生物，就是「菌」。', sentence: '飯前要洗手，把細菌洗掉。', build: { layout: 'tb', show: ['？', '囷'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：香菇長在樹下，很久以前把它當成植物，上面要放什麼？' } },
      { id: 'h-適', combo: { type: '形聲字', pict: '左下方是辵字旁，和走路有關，「啇」念起來有點像「適」。走到剛剛好的地方，就是「適」。' }, char: '適', zhuyin: 'ㄕˋ', radical: '辵', strokes: 15, words: ['適量', '舒適'], say: '適，舒適的適', cloze: '舒＿', img: 'right-amount.png', options: ['適', '滴', '摘', '敵'], clue: '這個字的左下方有辵字旁。', explain: '答案是「適」，有辵字旁；「滴」的左邊是三點水，「摘」的左邊是提手旁，「敵」的右邊是「攵」。', parts: ['啇', '辶'], story: '辵字旁和走路有關，「啇」念起來有點像「適」。走到剛剛好的地方，不多也不少，就是「適」。', sentence: '這張沙發坐起來好舒適。' },
      { id: 'h-益', combo: { type: '會意字', pict: '下面是一個「皿」，就是盤子，上面是水。水倒進盤子，滿到流出來，就是越來越多的「益」。' }, char: '益', zhuyin: 'ㄧˋ', radical: '皿', strokes: 10, words: ['有益', '益蟲'], say: '益，益蟲的益', cloze: '＿蟲', img: 'helpful.png', options: ['益', '盆', '盒', '溢'], clue: '這個字的下面是「皿」，上面像橫著的水。', explain: '答案是「益」；「盆」的上面是「分」，「盒」的上面是「合」，「溢」的左邊多了三點水。', parts: ['䒑', '八', '皿'], story: '下面是「皿」，就是盤子，上面像橫著的水。水倒進盤子，滿出來，就是越來越多、有好處的「益」。', sentence: '蜜蜂是幫花傳粉的益蟲。' },
      { id: 'h-腸', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['昜', 's', '']] }, char: '腸', zhuyin: 'ㄔㄤˊ', radical: '肉', strokes: 13, words: ['腸道', '香腸'], say: '腸，香腸的腸', cloze: '香＿', img: 'gut.png', options: ['腸', '場', '湯', '陽'], clue: '這個字的左邊是肉字旁，右邊是「昜」。', explain: '答案是「腸」；「場」的左邊是土字旁，「湯」的左邊是三點水，「陽」的左邊是「阝」。', parts: ['月', '昜'], story: '左邊的「月」是肉字旁，和身體有關，右邊的「昜」念起來像「腸」。肚子裡長長彎彎、幫忙消化的地方，就是「腸」。', sentence: '烤香腸的味道好香。', build: { layout: 'lr', show: ['？', '昜'], answer: '月', options: ['月', '土', '氵', '阝'], clue: '想一想：腸子在身體裡面，左邊要放什麼部首？' } },
      { id: 'h-健', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['建', 's', '']] }, char: '健', zhuyin: 'ㄐㄧㄢˋ', radical: '人', strokes: 11, words: ['健康', '健身'], say: '健，健身的健', cloze: '＿身', img: 'healthy.png', options: ['健', '建', '鍵', '腱'], clue: '這個字的左邊是單人旁，右邊是「建」。', explain: '答案是「健」；「建」沒有單人旁，「鍵」的左邊是金字旁，「腱」的左邊是「月」。', parts: ['亻', '建'], story: '左邊是單人旁，右邊的「建」念起來像「健」。一個人身體強壯、有力氣，就是「健」。', sentence: '爸爸每天去健身房運動。', build: { layout: 'lr', show: ['？', '建'], answer: '亻', options: ['亻', '金', '月', '木'], clue: '想一想：身體強壯說的是誰？左邊要放什麼部首？' } },
      { id: 'h-康', combo: { type: '形聲字', pict: '外面是「广」，像一間房子，裡面像一個人拿著工具在工作。住得平安、身體好，就是「康」。' }, char: '康', zhuyin: 'ㄎㄤ', radical: '广', strokes: 11, words: ['健康', '康復'], say: '康，康復的康', cloze: '＿復', img: 'healthy.png', options: ['康', '庚', '唐', '糠'], clue: '這個字的外面是「广」，下面像「水」。', explain: '答案是「康」；「庚」的下面沒有像水的筆畫，「唐」的下面是「口」，「糠」的左邊多了米字旁。', parts: ['广', '隶'], story: '外面是「广」，像一間房子。住在房子裡平平安安、身體好好的，就是「康」。', sentence: '奶奶的病好了，已經康復了。' },
      { id: 'h-裝', combo: { layout: 'tb', parts: [['壯', 's', ''], ['衣', 'm', '衣服']] }, char: '裝', zhuyin: 'ㄓㄨㄤ', radical: '衣', strokes: 13, words: ['裝', '服裝'], say: '裝，服裝的裝', cloze: '服＿', img: 'fill-jar.png', options: ['裝', '壯', '莊', '妝'], clue: '這個字的上面是「壯」，下面是「衣」。', explain: '答案是「裝」，下面是「衣」；「壯」沒有衣，「莊」的上面是草字頭，「妝」的右邊是「女」。', parts: ['壯', '衣'], story: '上面的「壯」念起來像「裝」，下面是「衣」。把東西放進袋子裡、穿上衣服，都是「裝」。', sentence: '表演的時候，大家穿上漂亮的服裝。', build: { layout: 'tb', show: ['壯', '？'], answer: '衣', options: ['衣', '女', '心', '木'], clue: '想一想：服裝就是穿的東西，下面要放什麼？' } },
      { id: 'h-封', combo: { layout: 'lr', parts: [['圭', 's', ''], ['寸', 'm', '手']] }, char: '封', zhuyin: 'ㄈㄥ', radical: '寸', strokes: 9, words: ['封', '信封'], say: '封，信封的封', cloze: '信＿', img: 'seal.png', options: ['封', '對', '射', '討'], clue: '這個字的左邊是兩個「土」，右邊是「寸」。', explain: '答案是「封」；「對」的左邊不是兩個土，「射」的左邊是「身」，「討」的左邊是言字旁。', parts: ['土', '土', '寸'], story: '左邊是兩個「土」，右邊的「寸」像一隻手。用手把土堆起來，把口蓋住、關緊，就是「封」。', sentence: '我把卡片放進信封裡。', build: { layout: 'lr', show: ['圭', '？'], answer: '寸', options: ['寸', '身', '言', '口'], clue: '想一想：用手把口蓋緊，右邊要放什麼？' } },
      { id: 'h-厲', combo: { type: '形聲字', pict: '外面是「厂」，像山崖，裡面是「萬」。山崖上的石頭又硬又利，就是很強的「厲」。' }, char: '厲', zhuyin: 'ㄌㄧˋ', radical: '厂', strokes: 15, words: ['厲害', '嚴厲'], say: '厲，嚴厲的厲', cloze: '嚴＿', img: 'clever-cat.png', options: ['厲', '勵', '礪', '萬'], clue: '這個字的外面是「厂」，裡面是「萬」。', explain: '答案是「厲」；「勵」的右邊多了「力」，「礪」的左邊多了石字旁，「萬」的外面沒有「厂」。', parts: ['厂', '萬'], story: '外面是「厂」，像山崖，裡面的「萬」念起來有點像「厲」。又強又兇、很有力量，就是「厲」。', sentence: '教練說話很嚴厲，大家都不敢偷懶。' },
      { id: 'h-騙', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['扁', 's', '']] }, char: '騙', zhuyin: 'ㄆㄧㄢˋ', radical: '馬', strokes: 19, words: ['騙', '騙人'], say: '騙，騙人的騙', cloze: '＿人', img: 'fib.png', options: ['騙', '編', '篇', '偏'], clue: '這個字的左邊是馬字旁，右邊是「扁」。', explain: '答案是「騙」；「編」的左邊是糸字旁，「篇」的上面是竹字頭，「偏」的左邊是單人旁。', parts: ['馬', '扁'], story: '左邊是馬字旁，右邊的「扁」念起來有點像「騙」。很久以前說的是跳上馬背，後來說假話讓人上當，也叫「騙」。', sentence: '說謊騙人是不對的。', build: { layout: 'lr', show: ['？', '扁'], answer: '馬', options: ['馬', '糸', '竹', '亻'], clue: '想一想：很久以前，這個字說的是跳上哪一種動物？' } },
      { id: 'h-承', combo: { type: '會意字', pict: '很久以前，「承」像兩隻手往上捧著一個人。用手接住、扛起來，就是「承」。' }, char: '承', zhuyin: 'ㄔㄥˊ', radical: '手', strokes: 8, words: ['承認', '承諾'], say: '承，承諾的承', cloze: '＿諾', img: 'admit.png', options: ['承', '丞', '永', '函'], clue: '這個字的中間像「了」，兩邊各有三筆。', explain: '答案是「承」；「丞」的下面是一橫，「永」是永遠的永，「函」的外面是「凵」。', parts: ['承'], story: '很久以前，「承」像兩隻手往上捧著一個人。用手接住、扛起來，就是「承」；說出自己做過的事，也是「承認」。', sentence: '他承諾明天一定準時到。' },
      { id: 'h-貪', combo: { layout: 'tb', parts: [['今', 's', ''], ['貝', 'm', '錢']] }, char: '貪', zhuyin: 'ㄊㄢ', radical: '貝', strokes: 11, words: ['貪吃', '貪玩'], say: '貪，貪玩的貪', cloze: '＿玩', img: 'greedy-eat.png', options: ['貪', '貧', '貨', '含'], clue: '這個字的上面是「今」，下面是「貝」。', explain: '答案是「貪」；「貧」的上面是「分」，「貨」的上面是「化」，「含」的下面是「口」。', parts: ['今', '貝'], story: '上面的「今」念起來有點像「貪」，下面的「貝」很久以前是錢。一直想要更多錢、更多東西，就是「貪」。', sentence: '弟弟太貪玩，忘了寫功課。', build: { layout: 'tb', show: ['今', '？'], answer: '貝', options: ['貝', '口', '心', '分'], clue: '想一想：很久以前大家想要更多的錢，錢是什麼？' } }
    ],
    vocab: [
      { id: 'v-回收', word: '回收', meaning: '把用過的東西收回來，再拿來用。', example: '喝完的寶特瓶要拿去＿＿。', img: 'recycle-jars.png', options: ['回收', '貪吃', '封', '好菌'] },
      { id: 'v-瓶罐', word: '瓶罐', meaning: '瓶子和罐子。', example: '廚房的架子上擺滿了＿＿。', img: 'jars.png', options: ['瓶罐', '承認', '適量', '入味'] },
      { id: 'v-醃漬', cloze: true, clozeOptions: ['醃漬', '烤焦', '打翻', '切碎'], word: '醃漬', meaning: '用鹽或糖把食物泡起來，放很久。', example: '奶奶把梅子＿＿成酸酸甜甜的蜜餞。', img: 'pickle.png', options: ['醃漬', '健康', '騙', '回收'] },
      { id: 'v-疑惑', cloze: true, clozeOptions: ['疑惑', '開心', '得意', '放心'], word: '疑惑', meaning: '心裡不明白，覺得奇怪。', example: '他皺著眉頭，一臉＿＿的看著題目。', img: 'puzzled.png', options: ['疑惑', '環保', '裝', '腸道'] },
      { id: 'v-好菌', word: '好菌', meaning: '住在食物或肚子裡，對身體有幫助的小小生物。', example: '優格裡有很多＿＿，可以幫助消化。', img: 'good-bacteria.png', options: ['好菌', '心裡有數', '厲害', '瓶罐'] },
      { id: 'v-適量', word: '適量', meaning: '不多也不少，剛剛好的分量。', example: '糖果要＿＿的吃，吃太多會蛀牙。', img: 'right-amount.png', options: ['適量', '回收', '騙', '愛惜'] },
      { id: 'v-有益', word: '有益', meaning: '對人有好處、有幫助。', example: '多吃青菜水果，對身體＿＿。', img: 'helpful.png', options: ['有益', '封', '疑惑', '貪吃'] },
      { id: 'v-腸道', word: '腸道', meaning: '肚子裡長長彎彎、幫忙消化食物的地方。', example: '多喝水，＿＿才會順暢。', img: 'gut.png', options: ['腸道', '生產', '承認', '瓶罐'] },
      { id: 'v-健康', cloze: true, clozeOptions: ['健康', '生病', '受傷', '肚子痛'], word: '健康', meaning: '身體強壯，沒有生病。', example: '每天運動，身體才會＿＿。', img: 'healthy.png', options: ['健康', '入味', '醃漬', '厲害'] },
      { id: 'v-生產', word: '生產', meaning: '種出來或做出來。', example: '這個農場＿＿好吃的西瓜。', img: 'harvest.png', options: ['生產', '貪吃', '適量', '裝'] },
      { id: 'v-愛惜', cloze: true, clozeOptions: ['愛惜', '浪費', '丟掉', '弄壞'], word: '愛惜', meaning: '很看重，捨不得隨便浪費。', example: '我們要＿＿食物，不要剩飯。', img: 'cherish-food.png', options: ['愛惜', '好菌', '心裡有數', '回收'] },
      { id: 'v-環保', word: '環保', meaning: '保護環境，讓地球更乾淨。', example: '自己帶水壺，是＿＿的好方法。', img: 'eco.png', options: ['環保', '騙', '腸道', '有益'] },
      { id: 'v-裝', cloze: true, clozeOptions: ['裝', '吃', '踢', '畫'], word: '裝', meaning: '把東西放進去。', example: '媽媽把餅乾＿進盒子裡。', img: 'fill-jar.png', options: ['裝', '承認', '健康', '瓶罐'] },
      { id: 'v-封', cloze: true, clozeOptions: ['封', '拆', '咬', '洗'], word: '封', meaning: '把口蓋緊、黏起來。', example: '把罐子的蓋子＿好，空氣才跑不進去。', img: 'seal.png', options: ['封', '生產', '疑惑', '入味'] },
      { id: 'v-入味', word: '入味', meaning: '味道慢慢跑進食物裡面。', example: '滷蛋要泡久一點，才會＿＿。', img: 'soak-flavor.png', options: ['入味', '愛惜', '厲害', '好菌'] },
      { id: 'v-心裡有數', word: '心裡有數', meaning: '心裡清清楚楚、很明白。', example: '是誰打破杯子，媽媽早就＿＿＿＿。', img: 'know-it.png', options: ['心裡有數', '醃漬', '環保', '裝'] },
      { id: 'v-厲害', cloze: true, clozeOptions: ['厲害', '膽小', '懶惰', '糊塗'], word: '厲害', meaning: '很棒、很有本領。', example: '他一下子就解開了難題，真＿＿！', img: 'clever-cat.png', options: ['厲害', '有益', '回收', '封'] },
      { id: 'v-騙', cloze: true, clozeOptions: ['騙', '幫', '教', '誇'], word: '騙', meaning: '說假話讓別人相信。', example: '說謊＿人是不對的。', img: 'fib.png', options: ['騙', '適量', '腸道', '心裡有數'] },
      { id: 'v-承認', cloze: true, clozeOptions: ['承認', '吃掉', '睡覺', '唱歌'], word: '承認', meaning: '說出自己做了什麼事。', example: '弟弟勇敢的＿＿是他打破了杯子。', img: 'admit.png', options: ['承認', '環保', '生產', '健康'] },
      { id: 'v-貪吃', word: '貪吃', meaning: '很愛吃，吃了還想再吃。', example: '這隻＿＿的小狗，又在討零食了。', img: 'greedy-eat.png', options: ['貪吃', '愛惜', '疑惑', '醃漬'] }
    ],
    charwords: [
      { id: 'cw-罐', char: '罐', img: 'cw-canned-fruit.png', charMeaning: '裝東西的瓶罐。', word: '罐頭', meaning: '把食物裝進鐵罐裡封好，可以放很久。', example: '媽媽打開一個鳳梨＿＿。', options: ['罐頭', '醃肉', '細菌', '信封'] },
      { id: 'cw-醃', char: '醃', img: 'cw-salted-meat.png', charMeaning: '用鹽把食物泡起來。', word: '醃肉', meaning: '用鹽和調味料泡過的肉。', example: '過年時，奶奶掛了一排＿＿在陽臺。', options: ['醃肉', '油漬', '舒適', '貪玩'] },
      { id: 'cw-漬', char: '漬', img: 'cw-oil-stain.png', charMeaning: '沾上的髒印子。', word: '油漬', meaning: '油沾在東西上，留下的髒印子。', example: '我的白衣服沾到一塊＿＿。', options: ['油漬', '懷疑', '香腸', '承諾'] },
      { id: 'cw-疑', char: '疑', img: 'cw-doubt.png', charMeaning: '不相信、不確定。', word: '懷疑', meaning: '心裡覺得不對，不太相信。', example: '弟弟說他寫完功課了，媽媽有點＿＿。', options: ['懷疑', '困惑', '益蟲', '服裝'] },
      { id: 'cw-惑', char: '惑', img: 'cw-confused.png', charMeaning: '搞不清楚。', word: '困惑', meaning: '想不通，不知道該怎麼辦。', example: '地圖看了好久還是找不到路，他很＿＿。', options: ['困惑', '特產', '健身', '騙人'] },
      { id: 'cw-產', char: '產', img: 'cw-local-snack.png', charMeaning: '長出來或做出來的東西。', word: '特產', meaning: '一個地方特別有名的東西。', example: '鳳梨酥是這裡有名的＿＿。', options: ['特產', '細菌', '嚴厲', '罐頭'] },
      { id: 'cw-菌', char: '菌', img: 'cw-wash-germs.png', charMeaning: '很小很小的生物。', word: '細菌', meaning: '小到眼睛看不見的生物，有的會讓人生病。', example: '飯前要洗手，把＿＿洗掉。', options: ['細菌', '舒適', '康復', '醃肉'] },
      { id: 'cw-適', char: '適', img: 'cw-comfy-sofa.png', charMeaning: '剛剛好、舒服。', word: '舒適', meaning: '讓人覺得很舒服。', example: '這張沙發坐起來好＿＿。', options: ['舒適', '益蟲', '信封', '油漬'] },
      { id: 'cw-益', char: '益', img: 'cw-bee.png', charMeaning: '好處、有幫助。', word: '益蟲', meaning: '對人有幫助的昆蟲。', example: '蜜蜂會幫花傳粉，是＿＿。', options: ['益蟲', '香腸', '服裝', '懷疑'] },
      { id: 'cw-腸', char: '腸', img: 'cw-sausage.png', charMeaning: '肚子裡長長的器官。', word: '香腸', meaning: '把肉裝進長長的腸衣做成的食物。', example: '夜市的烤＿＿好香。', options: ['香腸', '健身', '嚴厲', '困惑'] },
      { id: 'cw-健', char: '健', img: 'cw-gym.png', charMeaning: '強壯。', word: '健身', meaning: '運動讓身體更強壯。', example: '爸爸每天去＿＿房運動。', options: ['健身', '康復', '騙人', '特產'] },
      { id: 'cw-康', char: '康', img: 'cw-recovered.png', charMeaning: '平安、身體好。', word: '康復', meaning: '生病好了，身體恢復了。', example: '奶奶的病好了，已經＿＿了。', options: ['康復', '服裝', '承諾', '細菌'] },
      { id: 'cw-裝', char: '裝', img: 'cw-costume.png', charMeaning: '穿的衣服。', word: '服裝', meaning: '穿在身上的衣服。', example: '表演的時候，大家穿上漂亮的＿＿。', options: ['服裝', '信封', '貪玩', '舒適'] },
      { id: 'cw-封', char: '封', img: 'cw-envelope.png', charMeaning: '把口黏起來。', word: '信封', meaning: '裝信的紙袋子。', example: '我把卡片放進＿＿，寫上地址。', options: ['信封', '嚴厲', '罐頭', '益蟲'] },
      { id: 'cw-厲', char: '厲', img: 'cw-strict-coach.png', charMeaning: '很兇、很嚴格。', word: '嚴厲', meaning: '很嚴格，說話不客氣。', example: '教練說話很＿＿，大家都不敢偷懶。', options: ['嚴厲', '騙人', '油漬', '香腸'] },
      { id: 'cw-騙', char: '騙', img: 'cw-wolf-boy.png', charMeaning: '說假話讓人上當。', word: '騙人', meaning: '說假話讓別人相信。', example: '放羊的孩子一直＿＿，最後沒人相信他。', options: ['騙人', '承諾', '懷疑', '健身'] },
      { id: 'cw-承', char: '承', img: 'cw-promise.png', charMeaning: '答應、接下來。', word: '承諾', meaning: '答應別人一定會做到的事。', example: '他＿＿明天一定準時到。', options: ['承諾', '貪玩', '困惑', '康復'] },
      { id: 'cw-貪', char: '貪', img: 'cw-play-late.png', charMeaning: '想要更多，停不下來。', word: '貪玩', meaning: '太愛玩，忘了該做的事。', example: '弟弟太＿＿，忘了寫功課。', options: ['貪玩', '罐頭', '特產', '服裝'] }
    ],
    idioms: [
      { id: 'i-將信將疑', situationImg: 'id-half-believe.png',
        anim: {
          fix: { s: { 2: [['wig', 'kid']] } },
          bg: 'school', a: { kid: ['🧒', 26, 64, 14], friend: ['👦', 66, 64, 14], q: ['❓', 26, 38, 10, 'h'], ufo: ['🛸', 66, 30, 10, 'h'] },
          s: [['小華說：我昨天看到外星人！', [['in', 'ufo'], ['bob', 'friend']]],
            ['小明有點相信，又有點懷疑。', [['in', 'q'], ['wig', 'q']]],
            ['他歪著頭，不知道是真是假。', [['shake', 'kid']]]] },
        idiom: '將信將疑', char: '疑', meaning: '有一點相信，又有一點懷疑。', example: '聽到明天要放假，大家都將信將疑。', situation: '小華說他看到外星人，小明有點相信，又有點懷疑。',
        fill: { options: ['弟弟說他考了一百分，媽媽＿＿＿＿的看著考卷。', '我親眼看到彩虹，所以＿＿＿＿。'], clue: '提示：哪一句是有點相信，又有點懷疑？', explain: '第一句用得對：媽媽不太確定是真的，要看考卷。親眼看到就很確定了。' } },
      { id: 'i-適可而止', situationImg: 'id-stop-candy.png',
        anim: { bg: 'home', a: { kid: ['🧒', 30, 64, 14], candy: ['🍬', 60, 60, 10], candy2: ['🍭', 72, 60, 10], hand: ['✋', 50, 34, 12, 'h'] },
          s: [['小明在吃糖果。', [['bob', 'kid'], ['wig', 'candy']]],
            ['吃了一顆，還想再吃一顆。', [['shake', 'candy2']]],
            ['他告訴自己：夠了，該停下來。', [['in', 'hand'], ['pop', 'hand']]]] },
        idiom: '適可而止', char: '適', meaning: '做到剛剛好就停下來，不要過頭。', example: '玩手機要適可而止，眼睛才不會累。', situation: '小明吃了一顆糖，還想再吃，他告訴自己夠了，該停下來。',
        fill: { options: ['開玩笑要＿＿＿＿，不要讓別人難過。', '他一直吃到肚子痛，真是＿＿＿＿。'], clue: '提示：哪一句是說做到剛好就停？', explain: '第一句用得對：玩笑開到剛好就停。吃到肚子痛，就是沒有停下來。' } },
      { id: 'i-健步如飛', situationImg: 'id-fast-grandpa.png',
        anim: { bg: 'park', a: { man: ['👴', 12, 66, 14], wind: ['💨', 4, 66, 10, 'h'], tree: ['🌳', 86, 56, 16] },
          s: [['爺爺早上去公園散步。', [['bob', 'man']]],
            ['他走得好快好快。', [['in', 'wind'], ['mv', 'man', [70, 66, 900]]]],
            ['像要飛起來一樣！', [['jump', 'man']]]] },
        idiom: '健步如飛', char: '健', meaning: '走路走得又快又有力，好像在飛。', example: '爬山的時候，叔叔健步如飛。', situation: '爺爺早上去公園散步，走得又快又有力，好像要飛起來。',
        fill: { options: ['運動會上，哥哥＿＿＿＿，第一個跑到終點。', '他腳受傷了，走路很慢，真是＿＿＿＿。'], clue: '提示：哪一句是說走得又快又有力？', explain: '第一句用得對：哥哥跑得好快。腳受傷走得很慢，剛好相反。' } },
      { id: 'i-再接再厲', situationImg: 'id-keep-going.png',
        anim: { bg: 'school', a: { kid: ['🧒', 30, 64, 14], medal: ['🥈', 30, 40, 10, 'h'], teacher: ['👩‍🏫', 70, 62, 14], star: ['⭐', 50, 24, 10, 'h'] },
          s: [['小明比賽得了第二名。', [['in', 'medal'], ['pop', 'medal']]],
            ['老師說：很棒，繼續加油！', [['bob', 'teacher']]],
            ['小明下定決心，要更努力。', [['jump', 'kid'], ['in', 'star']]]] },
        idiom: '再接再厲', char: '厲', meaning: '已經做得不錯，還要繼續努力。', example: '考了九十分，老師要我再接再厲。', situation: '小明比賽得了第二名，老師要他繼續加油，下次更努力。',
        fill: { options: ['這次表現很好，希望你＿＿＿＿。', '他得了第一名就不練習了，真是＿＿＿＿。'], clue: '提示：哪一句是說做得好，還要繼續努力？', explain: '第一句用得對：表現好，還要繼續加油。得了第一就不練習，是停下來了。' } },
      { id: 'i-鐵石心腸', situationImg: 'id-hard-heart.png',
        anim: {
          fix: { a: { umb: ['☂️', 42, 44, 15], k1: ['👧', 84, 62, 12], k2: ['👦', 95, 62, 12] }, s: { 2: [['wig', 'k1'], ['wig', 'k2']], 3: [['mv', 'kid', [50, 64, 1200]], ['in', 'umb'], ['bob', 'cat']] } },
          bg: 'park', a: { kid: ['🧒', 66, 64, 14], cat: ['🐱', 36, 72, 9], rain: ['🌧️', 36, 30, 12], heart: ['💗', 66, 38, 10, 'h'] },
          s: [['下雨天，一隻小貓在路邊發抖。', [['shake', 'cat'], ['bob', 'rain']]],
            ['大家都說：哥哥最怕麻煩了。', [['wig', 'kid']]],
            ['他卻跑過去替小貓撐傘，他不是鐵石心腸。', [['mv', 'kid', [46, 64, 900]], ['in', 'heart']]]] },
        idiom: '鐵石心腸', char: '腸', meaning: '心像鐵和石頭一樣硬，一點也不會被感動。', example: '看到小狗受傷，就算鐵石心腸的人也會難過。', situation: '下雨天小貓在發抖，大家以為哥哥不會理牠，他卻跑去替小貓撐傘。',
        fill: { options: ['看到大家難過，他卻一點也不在乎，真是＿＿＿＿。', '他看到小狗受傷就哭了，真是＿＿＿＿。'], clue: '提示：哪一句的人一點也不會被感動？', explain: '第一句用得對：別人難過，他卻不在乎。看到小狗受傷就哭，是很會被感動的人。' } },
      { id: 'i-開卷有益', situationImg: 'id-reading-good.png',
        anim: { bg: 'desk', a: { kid: ['🧒', 30, 64, 14], book: ['📖', 54, 66, 12], bulb: ['💡', 30, 36, 12, 'h'], star: ['✨', 54, 40, 10, 'h'] },
          s: [['小明打開一本書。', [['pop', 'book']]],
            ['他一頁一頁的讀下去。', [['wig', 'book'], ['in', 'star']]],
            ['學到好多新東西，好開心！', [['in', 'bulb'], ['pop', 'bulb'], ['jump', 'kid']]]] },
        idiom: '開卷有益', char: '益', meaning: '打開書來讀，就會有收穫。', example: '開卷有益，我每天睡前都看一點書。', situation: '小明打開一本書，一頁一頁讀下去，學到好多新東西。',
        fill: { options: ['＿＿＿＿，多讀書可以知道很多事。', '他把書拿來墊桌腳，真是＿＿＿＿。'], clue: '提示：哪一句是說讀書會有收穫？', explain: '第一句用得對：讀書可以學到東西。拿書墊桌腳，沒有讀它。' } }
    ],
    fix: [
      { id: 'fx-罐', char: '罐', wrong: '灌', sentence: '媽媽打開一個鳳梨罐頭。', options: ['罐', '灌', '觀'], clue: '這裡是說裝食物的鐵盒子，想一想，哪一個字的左邊是「缶」？', explain: '要改成「罐」。裝食物的鐵罐是「罐頭」；「灌」是灌水的灌。' },
      { id: 'fx-醃', char: '醃', wrong: '淹', sentence: '奶奶把豬肉醃起來。', options: ['醃', '淹', '掩'], clue: '這裡是說用鹽泡食物，想一想，哪一個字的左邊是「酉」？', explain: '要改成「醃」。用鹽泡食物是「醃」；「淹」是淹水的淹。' },
      { id: 'fx-漬', char: '漬', wrong: '積', sentence: '衣服上沾了一塊油漬。', options: ['漬', '積', '績'], clue: '這裡是說髒印子，想一想，哪一個字的左邊是三點水？', explain: '要改成「漬」。髒印子是「油漬」；「積」是累積的積。' },
      { id: 'fx-疑', char: '疑', wrong: '凝', sentence: '他的話讓人有點懷疑。', options: ['疑', '凝', '擬'], clue: '這裡是說不太相信，想一想，哪一個字的左邊沒有兩點水？', explain: '要改成「疑」。不太相信是「懷疑」；「凝」的左邊多了兩點水。' },
      { id: 'fx-惑', char: '惑', wrong: '感', sentence: '這題好難，大家都很困惑。', options: ['惑', '感', '或'], clue: '這裡是說想不通，想一想，哪一個字的上面是「或」？', explain: '要改成「惑」。想不通是「困惑」；「感」是感謝的感。' },
      { id: 'fx-產', char: '產', wrong: '彥', sentence: '牛舌餅是宜蘭的特產。', options: ['產', '彥', '顏'], clue: '這裡是說一個地方有名的東西，想一想，哪一個字的下面是「生」？', explain: '要改成「產」。一個地方有名的東西是「特產」；「彥」的下面是「彡」。' },
      { id: 'fx-菌', char: '菌', wrong: '茵', sentence: '飯前洗手，把細菌洗掉。', options: ['菌', '茵', '苗'], clue: '這裡是說很小的生物，想一想，哪一個字的下面是「囷」？', explain: '要改成「菌」。很小的生物是「細菌」；「茵」是綠草如茵的茵。' },
      { id: 'fx-適', char: '適', wrong: '滴', sentence: '這張床睡起來好舒適。', options: ['適', '滴', '摘'], clue: '這裡是說很舒服，想一想，哪一個字有辵字旁？', explain: '要改成「適」。很舒服是「舒適」；「滴」是水滴的滴。' },
      { id: 'fx-益', char: '益', wrong: '盆', sentence: '蜜蜂是一種益蟲。', options: ['益', '盆', '盒'], clue: '這裡是說有幫助的昆蟲，想一想，哪一個字的上面不是「分」？', explain: '要改成「益」。有幫助的昆蟲是「益蟲」；「盆」是臉盆的盆。' },
      { id: 'fx-腸', char: '腸', wrong: '場', sentence: '夜市的烤香腸好香。', options: ['腸', '場', '湯'], clue: '這裡是說一種肉做的食物，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「腸」。肉做的長長食物是「香腸」；「場」是操場的場。' },
      { id: 'fx-健', char: '健', wrong: '建', sentence: '爸爸每天去健身。', options: ['健', '建', '鍵'], clue: '這裡是說讓身體強壯，想一想，哪一個字的左邊是單人旁？', explain: '要改成「健」。讓身體強壯是「健身」；「建」是建造的建。' },
      { id: 'fx-康', char: '康', wrong: '庚', sentence: '奶奶已經康復了。', options: ['康', '庚', '唐'], clue: '這裡是說病好了，想一想，哪一個字的下面像「水」？', explain: '要改成「康」。病好了是「康復」；「庚」的下面不一樣。' },
      { id: 'fx-裝', char: '裝', wrong: '壯', sentence: '大家穿上表演的服裝。', options: ['裝', '壯', '妝'], clue: '這裡是說穿的衣服，想一想，哪一個字的下面是「衣」？', explain: '要改成「裝」。穿的衣服是「服裝」；「壯」是強壯的壯。' },
      { id: 'fx-封', char: '封', wrong: '討', sentence: '我把卡片放進信封。', options: ['封', '討', '對'], clue: '這裡是說裝信的紙袋，想一想，哪一個字的左邊是兩個「土」？', explain: '要改成「封」。裝信的紙袋是「信封」；「討」是討論的討。' },
      { id: 'fx-厲', char: '厲', wrong: '勵', sentence: '教練說話很嚴厲。', options: ['厲', '勵', '萬'], clue: '這裡是說很嚴格，想一想，哪一個字的右邊沒有「力」？', explain: '要改成「厲」。很嚴格是「嚴厲」；「勵」是鼓勵的勵。' },
      { id: 'fx-騙', char: '騙', wrong: '編', sentence: '說謊騙人是不對的。', options: ['騙', '編', '篇'], clue: '這裡是說說假話，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「騙」。說假話讓人上當是「騙人」；「編」是編故事的編。' },
      { id: 'fx-承', char: '承', wrong: '丞', sentence: '他承諾明天會準時到。', options: ['承', '丞', '永'], clue: '這裡是說答應別人，想一想，哪一個字的中間像「了」，兩邊各有三筆？', explain: '要改成「承」。答應別人一定做到是「承諾」；「丞」的下面是一橫。' },
      { id: 'fx-貪', char: '貪', wrong: '貧', sentence: '弟弟太貪玩，忘了寫功課。', options: ['貪', '貧', '含'], clue: '這裡是說太愛玩，想一想，哪一個字的上面是「今」？', explain: '要改成「貪」。太愛玩是「貪玩」；「貧」是貧窮的貧。' }
    ],
    similar: [
      { id: 's1', meaning: '「香＿」是用肉做成、長長的食物。', sentence: '爸爸在烤香＿。', frame: '香＿', options: ['腸', '場'], answer: '腸', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「腸」；「場」是操場的場，左邊是土字旁。' },
      { id: 's2', meaning: '「操＿」是學校裡大家跑步、玩耍的地方。', sentence: '下課了，大家去操＿玩。', frame: '操＿', options: ['場', '腸'], answer: '場', clue: '提示：這句話在說一塊地方，左邊是土字旁。', explain: '答案是「場」；「腸」是香腸的腸，左邊是肉字旁。' },
      { id: 's3', meaning: '「＿身」是運動讓身體強壯。', sentence: '叔叔每天去＿身房運動。', frame: '＿身', options: ['健', '建'], answer: '健', clue: '提示：這個字的左邊是單人旁。', explain: '答案是「健」；「建」是建造的建，沒有單人旁。' },
      { id: 's4', meaning: '「＿造」是把房子或東西蓋起來、做出來。', sentence: '工人正在＿造一座新大樓。', frame: '＿造', options: ['建', '健'], answer: '建', clue: '提示：這句話在說蓋房子，沒有單人旁。', explain: '答案是「建」；「健」是健康的健，左邊有單人旁。' },
      { id: 's5', meaning: '「困＿」是想不通、不知道怎麼辦。', sentence: '這道題好難，他很困＿。', frame: '困＿', options: ['惑', '感'], answer: '惑', clue: '提示：這個字的上面是「或」。', explain: '答案是「惑」；「感」是感謝的感，上面是「咸」。' },
      { id: 's6', meaning: '「＿謝」是謝謝別人的幫忙。', sentence: '我要＿謝老師的教導。', frame: '＿謝', options: ['感', '惑'], answer: '感', clue: '提示：這句話在說謝謝，上面是「咸」。', explain: '答案是「感」；「惑」是疑惑的惑，上面是「或」。' },
      { id: 's7', meaning: '「＿蟲」是對人有幫助的昆蟲。', sentence: '瓢蟲會吃壞蟲，是＿蟲。', frame: '＿蟲', options: ['益', '盆'], answer: '益', clue: '提示：這個字的上面不是「分」。', explain: '答案是「益」；「盆」是臉盆的盆，上面是「分」。' },
      { id: 's8', meaning: '「花＿」是種花的容器。', sentence: '陽臺上有一個花＿。', frame: '花＿', options: ['盆', '益'], answer: '盆', clue: '提示：這句話在說種花的容器，上面是「分」。', explain: '答案是「盆」；「益」是有益的益。' },
      { id: 's9', meaning: '「＿人」是說假話讓人上當。', sentence: '說謊＿人是不對的。', frame: '＿人', options: ['騙', '編'], answer: '騙', clue: '提示：這個字的左邊是馬字旁。', explain: '答案是「騙」；「編」是編織的編，左邊是糸字旁。' },
      { id: 's10', meaning: '「＿織」是用線交叉做出東西。', sentence: '奶奶在＿織一條圍巾。', frame: '＿織', options: ['編', '騙'], answer: '編', clue: '提示：這句話在說用線做東西，左邊是糸字旁。', explain: '答案是「編」；「騙」是騙人的騙，左邊是馬字旁。' },
      { id: 's11', meaning: '「服＿」是穿在身上的衣服。', sentence: '大家穿上表演的服＿。', frame: '服＿', options: ['裝', '壯'], answer: '裝', clue: '提示：這個字的下面是「衣」。', explain: '答案是「裝」；「壯」是強壯的壯，下面沒有衣。' },
      { id: 's12', meaning: '「強＿」是身體很有力氣。', sentence: '哥哥的手臂好強＿。', frame: '強＿', options: ['壯', '裝'], answer: '壯', clue: '提示：這句話在說有力氣，下面沒有「衣」。', explain: '答案是「壯」；「裝」是服裝的裝，下面是衣。' }
    ],
    listen: [
      { id: 'l1', text: '心裡不明白，覺得奇怪。', answer: 0, options: [{ text: '疑惑', img: 'puzzled.png' }, { text: '健康', img: 'healthy.png' }, { text: '回收', img: 'recycle-jars.png' }, { text: '入味', img: 'soak-flavor.png' }] },
      { id: 'l2', text: '用鹽或糖把食物泡起來，放很久。', answer: 0, options: [{ text: '醃漬', img: 'pickle.png' }, { text: '封', img: 'seal.png' }, { text: '承認', img: 'admit.png' }, { text: '環保', img: 'eco.png' }] },
      { id: 'l3', text: '不多也不少，剛剛好的分量。', answer: 0, options: [{ text: '適量', img: 'right-amount.png' }, { text: '貪吃', img: 'greedy-eat.png' }, { text: '瓶罐', img: 'jars.png' }, { text: '厲害', img: 'clever-cat.png' }] },
      { id: 'l4', text: '說出自己做了什麼事。', answer: 0, options: [{ text: '承認', img: 'admit.png' }, { text: '騙', img: 'fib.png' }, { text: '好菌', img: 'good-bacteria.png' }, { text: '生產', img: 'harvest.png' }] },
      { id: 'l5', text: '很珍惜，不隨便浪費。', answer: 0, options: [{ text: '愛惜', img: 'cherish-food.png' }, { text: '貪吃', img: 'greedy-eat.png' }, { text: '腸道', img: 'gut.png' }, { text: '裝', img: 'fill-jar.png' }] },
      { id: 'l6', text: '把口蓋緊、黏起來。', answer: 0, options: [{ text: '封', img: 'seal.png' }, { text: '回收', img: 'recycle-jars.png' }, { text: '疑惑', img: 'puzzled.png' }, { text: '有益', img: 'helpful.png' }] },
      { id: 'l7', text: '味道慢慢跑進食物裡面。', answer: 0, options: [{ text: '入味', img: 'soak-flavor.png' }, { text: '健康', img: 'healthy.png' }, { text: '騙', img: 'fib.png' }, { text: '瓶罐', img: 'jars.png' }] },
      { id: 'l8', text: '很愛吃，吃了還想再吃。', answer: 0, options: [{ text: '貪吃', img: 'greedy-eat.png' }, { text: '適量', img: 'right-amount.png' }, { text: '醃漬', img: 'pickle.png' }, { text: '心裡有數', img: 'know-it.png' }] }
    ],
    phrase: {
      fillLabels: { before: '', answer: '做什麼', noun: '多少（次數、時間）' },
      pickName: '看圖選一選', pickSay: '看圖，選出忍不住做了什麼，說說看。',
      /* 短語一：忍不住＋做什麼＋了＋多少（課本的例子是課文原句，這裡換成自己寫的） */
      intro: { example: '忍不住偷看了一下', img: 'pr-peek-gift.png',
        parts: [{ text: '忍不住' }, { text: '偷看', role: '做什麼' }, { text: '了' }, { text: '一下', role: '多少（次數、時間）' }],
        explain: '先說「忍不住」，再說做了什麼動作，加上「了」，最後說做了多少次或多久。' },
      pick: [
        { id: 'ph1', img: 'pr-cake-taste.png', before: '忍不住', join: '了', noun: '幾口', ask: '弟弟看到蛋糕，忍不住做什麼了幾口', look: '再看看圖片，弟弟拿著叉子在做什麼？', options: ['偷吃', '洗澡', '跑步', '睡覺'], clue: '提示：蛋糕好香，弟弟把它放進嘴巴。', explain: '答案是「偷吃」，是「忍不住偷吃了幾口」。' },
        { id: 'ph2', img: 'pr-peek-gift.png', before: '忍不住', join: '了', noun: '一下', ask: '妹妹看到禮物盒，忍不住做什麼了一下', look: '再看看圖片，妹妹把盒子打開一條縫。', options: ['偷看', '洗碗', '游泳', '刷牙'], clue: '提示：妹妹很想知道盒子裡有什麼。', explain: '答案是「偷看」，是「忍不住偷看了一下」。' },
        { id: 'ph3', img: 'pr-scratch-itch.png', before: '忍不住', join: '了', noun: '好幾下', ask: '被蚊子咬了，忍不住做什麼了好幾下', look: '再看看圖片，他的手放在哪裡？', options: ['抓', '唱', '讀', '寫'], clue: '提示：被蚊子咬好癢，手會怎麼做？', explain: '答案是「抓」，是「忍不住抓了好幾下」。' },
        { id: 'ph4', img: 'pr-toy-window.png', before: '忍不住', join: '了', noun: '好幾眼', ask: '經過玩具店，忍不住做什麼了好幾眼', look: '再看看圖片，他一直盯著櫥窗。', options: ['看', '吃', '洗', '掃'], clue: '提示：眼睛一直盯著新玩具。', explain: '答案是「看」，是「忍不住看了好幾眼」。' },
        { id: 'ph5', img: 'pr-taste-soup.png', before: '忍不住', join: '了', noun: '一口', ask: '湯好香，忍不住做什麼了一口', look: '再看看圖片，他拿著湯匙。', options: ['嘗', '踢', '畫', '剪'], clue: '提示：用湯匙舀一點，試試看味道。', explain: '答案是「嘗」，是「忍不住嘗了一口」。' },
        { id: 'ph6', img: 'pr-cry-movie.png', before: '忍不住', join: '了', noun: '起來', ask: '卡通好感人，忍不住做什麼了起來', look: '再看看圖片，她的眼睛怎麼了？', options: ['哭', '吃', '寫', '跳'], clue: '提示：她的眼淚流下來了。', explain: '答案是「哭」，是「忍不住哭了起來」。' },
        { id: 'ph7', img: 'pr-new-game.png', before: '忍不住', join: '了', noun: '一下', ask: '看到新的桌遊，忍不住做什麼了一下', look: '再看看圖片，他把棋子拿起來。', options: ['玩', '洗', '切', '縫'], clue: '提示：遊戲好有趣，他想試試看。', explain: '答案是「玩」，是「忍不住玩了一下」。' },
        { id: 'ph8', img: 'pr-laugh-joke.png', before: '忍不住', join: '了', noun: '出來', ask: '聽到好好笑的笑話，忍不住做什麼了出來', look: '再看看圖片，大家的表情怎麼樣？', options: ['笑', '睡', '寫', '掃'], clue: '提示：聽到有趣的故事，嘴巴會怎麼樣？', explain: '答案是「笑」，是「忍不住笑了出來」。' }
      ],
      say: [],
      /* 第二個短語：什麼＋都快＋怎麼樣＋了（用誇張的說法） */
      phrase2: {
        intro: { example: '手都快拍紅了', img: 'pz-clap-hands.png',
          parts: [{ text: '手', role: '什麼' }, { text: '都快', role: '都快' }, { text: '拍紅', role: '怎麼樣' }, { text: '了', role: '了' }],
          explain: '先說身體的哪個地方，用「都快……了」誇張的說出它快要變成什麼樣子。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-long-walk.png', before: '', join: '', noun: '都快走斷了', ask: '走了一整天，什麼都快走斷了', look: '再看看圖片，他累得揉哪裡？', options: ['腿', '耳朵', '頭髮', '鼻子'], clue: '提示：走路要用的地方。', explain: '答案是「腿」，完整的短語是「腿都快走斷了」。' },
          { id: 'p2-pz2', img: 'pz-loud-music.png', before: '', join: '', noun: '都快被吵聾了', ask: '音樂好大聲，什麼都快被吵聾了', look: '再看看圖片，他摀著哪裡？', options: ['耳朵', '腳', '肚子', '手指'], clue: '提示：聽聲音用的地方。', explain: '答案是「耳朵」，完整的短語是「耳朵都快被吵聾了」。' },
          { id: 'p2-pz3', img: 'pz-hungry.png', before: '', join: '', noun: '都快餓扁了', ask: '好久沒吃飯，什麼都快餓扁了', look: '再看看圖片，他摸著哪裡？', options: ['肚子', '耳朵', '頭髮', '膝蓋'], clue: '提示：吃下去的東西會到這裡。', explain: '答案是「肚子」，完整的短語是「肚子都快餓扁了」。' },
          { id: 'p2-pz4', img: 'pz-laugh-tears.png', before: '', join: '', noun: '都快笑出來了', ask: '笑話太好笑，什麼都快笑出來了', look: '再看看圖片，他的眼角有什麼？', options: ['眼淚', '頭髮', '鞋子', '書包'], clue: '提示：笑太用力，眼睛會流出什麼？', explain: '答案是「眼淚」，完整的短語是「眼淚都快笑出來了」。' },
          { id: 'p2-pz5', img: 'pz-cold-hands.png', before: '', join: '', noun: '都快凍僵了', ask: '天氣好冷，什麼都快凍僵了', look: '再看看圖片，她一直搓什麼？', options: ['手指', '頭髮', '書包', '眉毛'], clue: '提示：她一直對著它呵氣。', explain: '答案是「手指」，完整的短語是「手指都快凍僵了」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-long-walk.png', parts: ['腿', '都快', '走斷', '了'] },
          { id: 'pz2', img: 'pz-loud-music.png', parts: ['耳朵', '都快', '被吵聾', '了'] },
          { id: 'pz3', img: 'pz-hungry.png', parts: ['肚子', '都快', '餓扁', '了'] },
          { id: 'pz4', img: 'pz-laugh-tears.png', parts: ['眼淚', '都快', '笑出來', '了'] },
          { id: 'pz5', img: 'pz-cold-hands.png', parts: ['手指', '都快', '凍僵', '了'] }
        ]
      },
      words: [
        { word: '疑惑', meaning: '心裡不明白，覺得奇怪。', img: 'puzzled.png' },
        { word: '承認', meaning: '說出自己做了什麼事。', img: 'admit.png' }
      ],
      choose: [
        { id: 'pw1', word: '疑惑', options: ['這題他看不懂，一臉疑惑。', '這題他一下就會了，一臉疑惑。'], clue: '提示：想一想，「疑惑」是不明白，還是很清楚？', explain: '第一句用得對：看不懂，心裡不明白。一下就會，就不疑惑了。' },
        { id: 'pw2', word: '承認', options: ['弟弟承認杯子是他打破的。', '弟弟承認他每天吃飯。'], clue: '提示：想一想，「承認」通常是說出自己做錯的事，還是平常的事？', explain: '第一句用得對：弟弟說出自己打破杯子。每天吃飯是平常的事，不用承認。' }
      ],
      make: [
        { id: 'pm1', word: '疑惑', clue: '提示：想想看，有什麼事讓你想不通、覺得奇怪？', model: '鉛筆怎麼不見了，我心裡好疑惑。' },
        { id: 'pm2', word: '承認', clue: '提示：想想看，你有沒有做錯事，後來說出來？', model: '我向老師承認，是我忘了帶作業。' }
      ]
    },
    pattern: [
      { key: 'zhidao', id: 'zd', title: '過去……直到……才……', img: 'zhidao.png',
        meaning: '「過去」說本來的想法，「直到」說發生了什麼事，「才」說後來知道的事，前後的想法不一樣。',
        examples: ['過去，我以為青椒很苦，直到吃了一口，才發現它甜甜的。'],
        match: [
          { id: 'pt-zd-m1', img: 'pt-swim-class.png', front: '過去，我以為游泳很可怕，直到上了游泳課，', options: ['才發現其實很好玩。', '才發現我會飛。', '才發現水是乾的。'], clue: '提示：上過游泳課以後，想法變得怎麼樣？', explain: '答案是「才發現其實很好玩」：本來覺得可怕，上課以後想法改變了。' },
          { id: 'pt-zd-m2', img: 'pt-grow-plant.png', front: '過去，弟弟以為種菜很簡單，直到自己動手種，', options: ['才知道要天天澆水照顧。', '才知道菜會跟人說話。', '才知道菜都長在天空上。'], clue: '提示：自己種菜以後，發現要做什麼？', explain: '答案是「才知道要天天澆水照顧」：種過以後，才知道不簡單。' },
          { id: 'pt-zd-m3', img: 'pt-big-dog.png', front: '過去，我很怕鄰居的大狗，直到和牠玩了一次，', options: ['才發現牠很溫和。', '才發現牠會開車。', '才發現牠是一隻貓。'], clue: '提示：和大狗玩過以後，覺得牠怎麼樣？', explain: '答案是「才發現牠很溫和」：玩過以後，就不怕了。' }
        ],
        conj: [
          { id: 'pt-zd-c1', full: '過去，我以為洗碗很輕鬆，直到自己洗了一次，才知道好累。', img: 'pt-wash-dishes.png', sentence: '＿＿，我以為洗碗很輕鬆，＿＿自己洗了一次，＿知道好累。', options: ['過去……直到……才……', '這是……，也是……', '連……都……'], clue: '提示：想法前後不一樣。數數看有幾個空格。', explain: '答案是「過去……直到……才……」：過去以為很輕鬆，直到自己洗了，才知道好累。' },
          { id: 'pt-zd-c2', full: '過去，妹妹不敢上臺，直到參加了說故事比賽，才變得很勇敢。', img: 'pt-storytelling.png', sentence: '＿＿，妹妹不敢上臺，＿＿參加了說故事比賽，＿變得很勇敢。', options: ['過去……直到……才……', '這是……，也是……', '連……都……'], clue: '提示：妹妹前後變得不一樣。數數看有幾個空格。', explain: '答案是「過去……直到……才……」：過去不敢上臺，直到參加比賽，才變得勇敢。' },
          { id: 'pt-zd-c3', full: '過去，哥哥覺得書很無聊，直到讀了一本冒險故事，才愛上看書。', img: 'pt-love-reading.png', sentence: '＿＿，哥哥覺得書很無聊，＿＿讀了一本冒險故事，＿愛上看書。', options: ['過去……直到……才……', '這是……，也是……', '連……都……'], clue: '提示：哥哥的想法前後不一樣。數數看有幾個空格。', explain: '答案是「過去……直到……才……」：過去覺得書無聊，直到讀了冒險故事，才愛上看書。' }
        ],
        half: [
          { id: 'pt-zd-h1', front: '過去，我以為烏龜很無聊，直到養了一隻小烏龜，', clue: '提示：養了以後，覺得烏龜怎麼樣？記得要說「才」。', model: '才發現牠好可愛。' },
          { id: 'pt-zd-h2', front: '過去，我以為下雨天很無聊，', clue: '提示：發生了什麼事，讓你改變想法？記得要說「直到」和「才」。', model: '直到在雨中踩水坑，才發現下雨也好好玩。' }
        ],
        whole: [
          { id: 'pt-zd-w1', clue: '提示：用「過去」說本來的想法，「直到」說發生什麼事，「才」說後來知道的事。想想看：有什麼事你以前想錯了？', model: '過去，我以為做菜很簡單，直到幫媽媽煮晚餐，才知道好辛苦。' }
        ] },
      { key: 'yeshi', id: 'ys', title: '這是……，也是……', img: 'yeshi.png',
        meaning: '用「這是……，也是……」說一件事有兩種好處，或兩種意思。',
        examples: ['走路上學，這是運動的好方法，也是省錢的好辦法。'],
        match: [
          { id: 'pt-ys-m1', img: 'pt-bike-school.png', front: '騎腳踏車上學，這是運動的好方法，', options: ['也是愛地球的行為。', '也是浪費的行為。', '也是危險的遊戲。'], clue: '提示：騎腳踏車不用汽油，對地球好不好？', explain: '答案是「也是愛地球的行為」：騎腳踏車又能運動，又能愛地球。' },
          { id: 'pt-ys-m2', img: 'pt-turn-off-light.png', front: '離開房間隨手關燈，這是省電的方法，', options: ['也是愛護地球的表現。', '也是讓房間更亮的辦法。', '也是浪費電的行為。'], clue: '提示：省電對地球有什麼好處？', explain: '答案是「也是愛護地球的表現」：關燈能省電，也能愛地球。' },
          { id: 'pt-ys-m3', img: 'pt-help-grandma.png', front: '幫奶奶提東西，這是幫助別人的事，', options: ['也是讓自己快樂的事。', '也是讓奶奶生氣的事。', '也是偷懶的方法。'], clue: '提示：幫了別人，自己心裡覺得怎麼樣？', explain: '答案是「也是讓自己快樂的事」：幫助別人，自己也開心。' }
        ],
        conj: [
          { id: 'pt-ys-c1', full: '用舊紙箱做玩具，這是廢物利用，也是好玩的遊戲。', img: 'pt-box-toy.png', sentence: '用舊紙箱做玩具，＿＿廢物利用，＿＿好玩的遊戲。', options: ['這是……，也是……', '過去……直到……才……', '連……都……'], clue: '提示：做紙箱玩具有兩種好處。數數看有幾個空格。', explain: '答案是「這是……，也是……」：用舊紙箱做玩具，這是廢物利用，也是好玩的遊戲。' },
          { id: 'pt-ys-c2', full: '多吃青菜，這是讓身體健康的方法，也是媽媽的心願。', img: 'pt-eat-veg.png', sentence: '多吃青菜，＿＿讓身體健康的方法，＿＿媽媽的心願。', options: ['這是……，也是……', '過去……直到……才……', '連……都……'], clue: '提示：多吃青菜有兩種意思。數數看有幾個空格。', explain: '答案是「這是……，也是……」：多吃青菜，這是讓身體健康的方法，也是媽媽的心願。' },
          { id: 'pt-ys-c3', full: '自己帶水壺，這是減少垃圾的方法，也是省錢的辦法。', img: 'pt-water-bottle.png', sentence: '自己帶水壺，＿＿減少垃圾的方法，＿＿省錢的辦法。', options: ['這是……，也是……', '過去……直到……才……', '連……都……'], clue: '提示：帶水壺有兩種好處。數數看有幾個空格。', explain: '答案是「這是……，也是……」：自己帶水壺，這是減少垃圾的方法，也是省錢的辦法。' }
        ],
        half: [
          { id: 'pt-ys-h1', front: '把玩具送給別人，這是分享的好方法，', clue: '提示：別人收到會怎麼樣？記得要說「也是」。', model: '也是讓別人開心的事。' },
          { id: 'pt-ys-h2', front: '早睡早起，這是健康的生活習慣，', clue: '提示：早睡早起還有什麼好處？記得要說「也是」。', model: '也是讓精神變好的方法。' }
        ],
        whole: [
          { id: 'pt-ys-w1', clue: '提示：先說一件事，再用「這是……，也是……」說它的兩種好處。想想看：把飯吃光光有什麼好處？', model: '把飯吃光光，這是愛惜食物的表現，也是對農夫的感謝。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞，隔開來重複說好幾次，讀起來有節奏。', example: '課文說媽媽「一邊」切白菜，「一邊」回答。',
          show: { sentence: '小新一邊吃泡菜，一邊點頭說好吃。', mark: ['一邊'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '妹妹一邊洗菜，一邊唱歌。', answer: true, mark: ['一邊'], clue: '提示：找找看，有沒有同樣的詞隔開來說了兩次？', explain: '是類疊：「一邊」隔開來說了兩次。' },
            { id: 'rh-rp-y2', sentence: '妹妹洗完菜了。', answer: false, clue: '提示：仔細聽，有沒有同樣的字一直重複？', explain: '不是類疊：這句話沒有重複的說法。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['爸爸一邊開車，一邊聽音樂。', '爸爸開車去上班。'], mark: ['一邊'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「一邊」說了兩次，是類疊。' },
            { id: 'rh-rp-p2', options: ['好香的菜，好甜的湯，好飽的一餐。', '菜很香，湯很甜。'], mark: ['好'], clue: '提示：仔細聽，哪一句有同一個字隔開來說了好幾次？', explain: '「好」說了三次，是類疊。' },
            { id: 'rh-rp-p3', options: ['有人切菜，有人洗碗，有人擦桌子。', '大家在廚房幫忙。', '廚房像一個熱鬧的市場。'], mark: ['有人'], clue: '提示：哪一句有同樣的詞重複說？', explain: '「有人」說了三次，是類疊。' },
            { id: 'rh-rp-p4', options: ['一口泡菜，一口飯，吃得好開心。', '我吃了泡菜和飯。', '泡菜在嘴巴裡跳舞。'], mark: ['一口'], clue: '提示：仔細聽，哪一句有同樣的詞說了兩次？', explain: '「一口」說了兩次，是類疊。' },
            { id: 'rh-rp-p5', options: ['一罐又一罐的泡菜排在架子上。', '架子上有很多泡菜。', '泡菜罐像一排小士兵。', '罐子很乾淨。'], mark: ['一罐又一罐'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「一罐又一罐」重複說「一罐」，是類疊。' },
            { id: 'rh-rp-p6', options: ['再吃一口，再吃一口，盤子就空了。', '我把盤子裡的菜吃光了。', '盤子張開嘴巴等著。', '盤子圓圓的。'], mark: ['再吃一口'], clue: '提示：仔細聽，哪一句有同樣的話說了兩次？', explain: '「再吃一口」說了兩次，是類疊。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說出心裡的疑問，引起讀者的好奇。', example: '課文裡，小新用「為什麼……呢？」問出心裡的疑問。',
          show: { sentence: '白菜為什麼會變成泡菜呢？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '為什麼泡菜吃起來酸酸的呢？', answer: true, clue: '提示：這句話有沒有用問句，說出心裡的疑問？', explain: '是設問：用問句說出心裡的疑問，讓人好奇。' },
            { id: 'rh-qu-y2', sentence: '泡菜吃起來酸酸的。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['罐子裡裝的是什麼呢？', '罐子裡裝著泡菜。'], clue: '提示：哪一句是在問問題？', explain: '「罐子裡裝的是什麼呢？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p2', options: ['媽媽為什麼要留下空瓶子呢？', '媽媽留下了空瓶子。'], clue: '提示：找找看，哪一句有問號？', explain: '「媽媽為什麼要留下空瓶子呢？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p3', options: ['泡菜要醃幾天才好吃呢？', '泡菜醃了好幾天。', '泡菜一邊醃，一邊變香。'], clue: '提示：哪一句是在問問題？', explain: '「泡菜要醃幾天才好吃呢？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p4', options: ['是誰打開了泡菜罐呢？', '小新打開了泡菜罐。', '泡菜罐偷偷打開蓋子。'], clue: '提示：找找看，哪一句有問號？', explain: '「是誰打開了泡菜罐呢？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p5', options: ['好菌住在哪裡呢？', '好菌住在泡菜裡。', '好菌像小小的士兵。', '好菌好菌真厲害。'], clue: '提示：哪一句是在問問題？', explain: '「好菌住在哪裡呢？」是設問：說出心裡的疑問。' },
            { id: 'rh-qu-p6', options: ['白菜怎麼會這麼便宜呢？', '白菜很便宜。', '白菜對我招手。', '白菜像一朵大花。'], clue: '提示：找找看，哪一句有問號？', explain: '「白菜怎麼會這麼便宜呢？」是設問：說出心裡的疑問。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '奶奶一邊揉麵，一邊說故事。', answer: '類疊', mark: ['一邊'], clue: '提示：找找看，有沒有同一個詞隔開來說了兩次？', explain: '答案是「類疊」：「一邊」隔開來說了兩次。' },
        { id: 'rh2', sentence: '有人洗菜，有人切菜，有人煮菜。', answer: '類疊', mark: ['有人'], clue: '提示：仔細聽，有沒有同一個詞隔開來說了好幾次？', explain: '答案是「類疊」：「有人」說了三次。' },
        { id: 'rh3', sentence: '泡菜為什麼要封起來呢？', answer: '設問', clue: '提示：這句話是不是在問問題，說出心裡的疑問？', explain: '答案是「設問」：用問句說出心裡的疑問。' },
        { id: 'rh4', sentence: '冰箱裡的蛋糕到哪裡去了呢？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句說出心裡的疑問，讓人想知道答案。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B07 = d; }
})(this);

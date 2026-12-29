/* 二下（翰林）第 3 課〈紫斑蝶向北飛〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['紫斑蝶「我」和姐姐', '小水滴波波', '農夫和小豬', '小王子'], paras: [1, 2], why: '課文是紫斑蝶「我」說的，姐姐也鼓勵大家。' },
      { id: 'wh-shi', key: '事', options: ['紫斑蝶一起向北飛', '紫斑蝶在家睡覺', '紫斑蝶去上學', '紫斑蝶吵架'], paras: [1, 3, 4], why: '紫斑蝶們一起從南方飛到北方。' },
      { id: 'wh-time', key: '時', options: ['春天，天氣暖和的時候', '下雪的冬天', '半夜', '過年'], paras: [1], why: '課文說天氣暖和了，春天是紫斑蝶向北飛的時候。' },
      { id: 'wh-di', key: '地', options: ['從南方一路飛到北方', '教室裡', '海底', '廚房'], paras: [3, 4], why: '紫斑蝶飛過屋子和果園，最後到了北方。' },
      { id: 'wh-wu', key: '物', options: ['風、大雨、鳥和花草樹木', '鉛筆和橡皮擦', '汽車和飛機', '蘋果和香蕉'], paras: [3, 4], why: '一路上有風、大雨和鳥，到了北方有花草樹木。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['遇到大雨和可怕的鳥時，「我」身邊有誰？', '有人陪著的時候，心情會怎麼樣？'], why: '因為大家一起飛、互相陪伴，遇到危險也能一起面對，所以「我」一點也不怕。' },
      qj: { think: ['紫斑蝶是一隻還是一大群？', '一大群一起輕輕飛過去，看起來像什麼？'], why: '一大群紫斑蝶輕輕飛過去，好像一陣紫色的風吹過。' }
    },
    talkChoices: {
      k1: { good: ['我第一次去游泳很怕，因為有哥哥陪著我，我就不害怕了。', '我第一次上台表演，因為同學站在我旁邊，我就不緊張了。'], bad: ['我很怕黑，晚上一個人在房間的時候，我都不敢把燈關掉。', '我有很多同伴，下課的時候，我們常常一起到操場玩鬼抓人。'], why: '題目要說有同伴陪著就不怕的事。「不敢把燈關掉」沒有同伴陪；「玩鬼抓人」有同伴，但沒有說害怕的事。' },
      k2: { good: ['我想和花朵一起玩，在花上吸好喝的花蜜。', '我想和大樹一起玩，在樹枝上休息、看風景。'], bad: ['我想飛到很遠的北方，因為那裡比較涼快。', '我想變成紫色的蝴蝶，翅膀在太陽下亮亮的。'], why: '題目問想和誰一起玩。「那裡比較涼快」和「紫色的蝴蝶」都沒有說要和誰玩。' }
    },
    hanzi: [
      { id: 'h-北', combo: { type: '會意字', pict: '像兩個人背對背坐著。背對著太陽的那一邊，就是這個字。' }, char: '北', zhuyin: 'ㄅㄟˇ', radical: '匕', strokes: 5, words: ['北', '北極'], say: '北，北極的北', cloze: '＿極', img: 'north.png', options: ['北', '比', '此', '化'], clue: '這個字像兩個人背對背坐著。', explain: '答案是「北」；「比」像兩個人面向同一邊，「此」的左邊是「止」，「化」的左邊是人字旁。', parts: ['丬', '匕'], story: '兩個人背靠背，一個面向南，一個面向另一邊，那一邊就是「北」。', sentence: '北極的冬天非常寒冷。' },
      { id: 'h-悄', combo: { layout: 'lr', parts: [['忄', 'm', '心'], ['肖', 's', '']] }, char: '悄', zhuyin: 'ㄑㄧㄠˇ', radical: '心', strokes: 10, words: ['悄悄', '靜悄悄'], say: '悄，靜悄悄的悄', cloze: '靜悄＿', img: 'quietly.png', options: ['悄', '消', '俏', '峭'], clue: '這個字的左邊是豎心旁，右邊是「肖」。', explain: '答案是「悄」；「消」的左邊是三點水，「俏」的左邊是人字旁，「峭」的左邊是山字旁。', parts: ['忄', '肖'], story: '左邊是心，右邊的「肖」念起來有點像這個字。心裡小小聲、不想讓人發現，就是「悄」。', sentence: '小貓悄悄的走到我身後。', build: { layout: 'lr', show: ['？', '肖'], answer: '忄', options: ['忄', '氵', '亻', '山'], clue: '想一想：小小聲是心裡的感覺，左邊放這個部首。' } },
      { id: 'h-擔', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['詹', 's', '']] }, char: '擔', zhuyin: 'ㄉㄢ', radical: '手', strokes: 16, words: ['擔心', '擔任'], say: '擔，擔任的擔', cloze: '＿任', img: 'worry.png', options: ['擔', '膽', '詹', '但'], clue: '這個字的左邊是手的樣子，右邊是「詹」。', explain: '答案是「擔」；「膽」的左邊是肉字旁，「詹」的左邊沒有東西，「但」的左邊是人字旁。', parts: ['扌', '詹'], story: '左邊是手，右邊的「詹」念起來像這個字。用肩膀和手扛起東西，就是「擔」。', sentence: '媽媽很擔心生病的弟弟。', build: { layout: 'lr', show: ['？', '詹'], answer: '扌', options: ['扌', '月', '亻', '言'], clue: '想一想：扛東西要用到什麼？左邊放這個部首。' } },
      { id: 'h-翅', combo: { type: '形聲字', pict: '左邊的「支」念起來像這個字，右邊的「羽」是羽毛。鳥用羽毛拍動來飛的部分，就是這個字。' }, char: '翅', zhuyin: 'ㄔˋ', radical: '羽', strokes: 10, words: ['翅膀', '雞翅'], say: '翅，雞翅的翅', cloze: '雞＿', img: 'wings.png', options: ['翅', '翔', '羽', '技'], clue: '這個字的左邊是「支」，右上是「羽」。', explain: '答案是「翅」；「翔」的左邊是「羊」，「羽」沒有「支」，「技」的左邊是提手旁。', parts: ['支', '羽'], story: '「支」撐著兩片「羽」毛，拍呀拍就能飛，就是「翅」。', sentence: '小鳥拍拍翅膀飛走了。' },
      { id: 'h-膀', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['旁', 's', '']] }, char: '膀', zhuyin: 'ㄅㄤˇ', radical: '肉', strokes: 14, words: ['翅膀', '肩膀'], say: '膀，肩膀的膀', cloze: '肩＿', img: 'wings.png', options: ['膀', '旁', '傍', '榜'], clue: '這個字的左邊是肉字旁，右邊是「旁」。', explain: '答案是「膀」；「旁」的左邊沒有東西，「傍」的左邊是人字旁，「榜」的左邊是木字旁。', parts: ['月', '旁'], story: '左邊是身體，右邊的「旁」念起來像這個字。身體兩旁的部位，就是「膀」。', sentence: '爸爸讓我坐在他的肩膀上。', build: { layout: 'lr', show: ['？', '旁'], answer: '月', options: ['月', '亻', '木', '扌'], clue: '想一想：肩膀是身體的一部分，左邊放這個部首。' } },
      { id: 'h-讓', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['襄', 's', '']] }, char: '讓', zhuyin: 'ㄖㄤˋ', radical: '言', strokes: 24, words: ['讓', '讓座'], say: '讓，讓座的讓', cloze: '＿座', img: 'let.png', options: ['讓', '壤', '嚷', '攘'], clue: '這個字的左邊是言字旁，右邊是「襄」。', explain: '答案是「讓」；「壤」的左邊是土字旁，「嚷」的左邊是口字旁，「攘」的左邊是提手旁。', parts: ['言', '襄'], story: '左邊是說話，右邊的「襄」念起來像這個字。開口說「你先請」，把好處給別人，就是「讓」。', sentence: '公車上，哥哥讓座給老奶奶。', build: { layout: 'lr', show: ['？', '襄'], answer: '言', options: ['言', '土', '口', '扌'], clue: '想一想：要開口說「請坐」，左邊放這個部首。' } },
      { id: 'h-溜', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['留', 's', '']] }, char: '溜', zhuyin: 'ㄌㄧㄡ', radical: '水', strokes: 13, words: ['溜滑梯', '溜冰'], say: '溜，溜冰的溜', cloze: '＿冰', img: 'slide.png', options: ['溜', '留', '榴', '瘤'], clue: '這個字的左邊是三點水，右邊是「留」。', explain: '答案是「溜」；「留」的左邊沒有東西，「榴」的左邊是木字旁，「瘤」的外面是病字旁。', parts: ['氵', '留'], story: '左邊是水，右邊的「留」念起來像這個字。像水一樣滑過去，就是「溜」。', sentence: '哥哥穿著冰鞋去溜冰。', build: { layout: 'lr', show: ['？', '留'], answer: '氵', options: ['氵', '木', '扌', '口'], clue: '想一想：像水一樣滑過去，左邊放這個部首。' } },
      { id: 'h-滑', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['骨', 's', '']] }, char: '滑', zhuyin: 'ㄏㄨㄚˊ', radical: '水', strokes: 13, words: ['溜滑梯', '滑倒'], say: '滑，滑倒的滑', cloze: '＿倒', img: 'slide.png', options: ['滑', '猾', '骨', '渦'], clue: '這個字的左邊是三點水，右邊是「骨」。', explain: '答案是「滑」；「猾」的左邊是犬字旁，「骨」的左邊沒有東西，「渦」的右邊是「咼」。', parts: ['氵', '骨'], story: '左邊是水，右邊的「骨」念起來有點像這個字。地上有水，溜溜的站不穩，就是「滑」。', sentence: '下雨天地很溼，小心滑倒。', build: { layout: 'lr', show: ['？', '骨'], answer: '氵', options: ['氵', '犭', '月', '木'], clue: '想一想：地上有什麼會讓人站不穩？左邊放這個部首。' } },
      { id: 'h-梯', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['弟', 's', '']] }, char: '梯', zhuyin: 'ㄊㄧ', radical: '木', strokes: 11, words: ['溜滑梯', '樓梯'], say: '梯，樓梯的梯', cloze: '樓＿', img: 'slide.png', options: ['梯', '弟', '剃', '涕'], clue: '這個字的左邊是木字旁，右邊是「弟」。', explain: '答案是「梯」；「弟」的左邊沒有東西，「剃」的右邊是立刀旁，「涕」的左邊是三點水。', parts: ['木', '弟'], story: '左邊是木頭，右邊的「弟」念起來像這個字。用木頭做的、一階一階往上爬的東西，就是「梯」。', sentence: '我們一起走樓梯上三樓。', build: { layout: 'lr', show: ['？', '弟'], answer: '木', options: ['木', '氵', '亻', '扌'], clue: '想一想：以前的梯子是用什麼做的？左邊放這個部首。' } },
      { id: 'h-碰', combo: { layout: 'lr', parts: [['石', 'm', '石頭'], ['並', 's', '']] }, char: '碰', zhuyin: 'ㄆㄥˋ', radical: '石', strokes: 13, words: ['碰', '碰面'], say: '碰，碰面的碰', cloze: '＿面', img: 'bump.png', options: ['碰', '並', '砰', '磁'], clue: '這個字的左邊是石字旁，右邊是「並」。', explain: '答案是「碰」；「並」的左邊沒有東西，「砰」的右邊是「平」，「磁」的右邊是「茲」。', parts: ['石', '並'], story: '左邊是石頭，右邊的「並」念起來有點像這個字。撞到硬硬的石頭，就是「碰」。', sentence: '我的頭碰到桌角，好痛！', build: { layout: 'lr', show: ['？', '並'], answer: '石', options: ['石', '口', '木', '扌'], clue: '想一想：撞到什麼硬硬的東西會痛？左邊放這個部首。' } },
      { id: 'h-遇', combo: { type: '形聲字', pict: '「辶」表示走路，裡面的「禺」念起來像這個字。走在路上碰到，就是這個字。' }, char: '遇', zhuyin: 'ㄩˋ', radical: '辵', strokes: 13, words: ['遇', '遇見'], say: '遇，遇見的遇', cloze: '＿見', img: 'meet.png', options: ['遇', '偶', '愚', '寓'], clue: '這個字的外面是辶，裡面是「禺」。', explain: '答案是「遇」；「偶」的左邊是人字旁，「愚」的下面是「心」，「寓」的上面是寶蓋頭。', parts: ['辶', '禺'], story: '走在路上，剛好碰到一個人，就是「遇」。', sentence: '放學時，我遇見了老師。' },
      { id: 'h-鳥', combo: { type: '象形字', pict: '像一隻鳥：上面是頭和眼睛，中間是身體和翅膀，下面四點是腳和尾巴。' }, char: '鳥', zhuyin: 'ㄋㄧㄠˇ', radical: '鳥', strokes: 11, words: ['鳥', '鳥巢'], say: '鳥，鳥巢的鳥', cloze: '＿巢', img: 'bird.png', options: ['鳥', '烏', '島', '馬'], clue: '這個字很像「烏」，頭上多了一橫當眼睛。', explain: '答案是「鳥」；「烏」少了眼睛那一橫，「島」的下面是「山」，「馬」的上面不一樣。', parts: ['白', '灬'], story: '看，頭、眼睛、身體、腳和尾巴都有，這個字就像一隻站著的「鳥」。', sentence: '樹上有一隻小鳥在唱歌。' },
      { id: 'h-終', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['冬', 's', '']] }, char: '終', zhuyin: 'ㄓㄨㄥ', radical: '糸', strokes: 11, words: ['終於', '終點'], say: '終，終點的終', cloze: '＿點', img: 'finally.png', options: ['終', '冬', '疼', '綠'], clue: '這個字的左邊是糸字旁，右邊是「冬」。', explain: '答案是「終」；「冬」的左邊沒有東西，「疼」的外面是病字旁，「綠」的右邊是「彔」。', parts: ['糸', '冬'], story: '左邊是絲線，右邊的「冬」是一年的最後一季。絲線的最後一段，就是「終」。', sentence: '我第一個跑到終點。', build: { layout: 'lr', show: ['？', '冬'], answer: '糸', options: ['糸', '扌', '木', '氵'], clue: '想一想：古時候用絲線打結，表示結束，左邊放這個部首。' } },
      { id: 'h-於', combo: { type: '會意字', pict: '左邊是「方」，右邊像鳥張開翅膀的樣子。現在常用來表示「在」或「因為」，就是這個字。' }, char: '於', zhuyin: 'ㄩˊ', radical: '方', strokes: 8, words: ['終於', '由於'], say: '於，由於的於', cloze: '由＿', img: 'finally.png', options: ['於', '放', '旅', '施'], clue: '這個字的左邊是「方」，右邊下面有兩點。', explain: '答案是「於」；「放」的右邊是「攵」，「旅」的右下像兩個人，「施」的右邊是「也」。', parts: ['方', '仒'], story: '左邊是方，右邊下面兩點像鳥的腳。說「因為」的時候，也可以說「由於」。', sentence: '由於下雨，運動會延期了。' },
      { id: 'h-木', combo: { type: '象形字', pict: '像一棵樹：上面一橫是樹枝，中間一豎是樹幹，下面一撇一捺是樹根。' }, char: '木', zhuyin: 'ㄇㄨˋ', radical: '木', strokes: 4, words: ['樹木', '木頭'], say: '木，木頭的木', cloze: '＿頭', img: 'trees.png', options: ['木', '本', '未', '禾'], clue: '這個字像一棵樹，有枝、有幹、有根。', explain: '答案是「木」；「本」的下面多一橫，「未」的上面多一短橫，「禾」的上面多一撇。', parts: ['一', '丨', '八'], story: '一棵大樹，上有枝、中有幹、下有根，就是「木」。', sentence: '爺爺用木頭做了一張椅子。' },
      { id: 'h-些', combo: { type: '會意字', pict: '上面是「此」，下面是「二」。不只一個，有好幾個，就是這個字。' }, char: '些', zhuyin: 'ㄒㄧㄝ', radical: '二', strokes: 8, words: ['這些', '一些'], say: '些，一些的些', cloze: '一＿', img: 'these.png', options: ['些', '此', '柴', '紫'], clue: '這個字的上面是「此」，下面是「二」。', explain: '答案是「些」；「此」的下面沒有「二」，「柴」的下面是「木」，「紫」的下面是「糸」。', parts: ['此', '二'], story: '「此」的下面加上「二」，表示不只一個，就是「些」。', sentence: '請給我一些水。' },
      { id: 'h-伴', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['半', 's', '']] }, char: '伴', zhuyin: 'ㄅㄢˋ', radical: '人', strokes: 7, words: ['同伴', '陪伴'], say: '伴，陪伴的伴', cloze: '陪＿', img: 'companion.png', options: ['伴', '半', '拌', '胖'], clue: '這個字的左邊是人字旁，右邊是「半」。', explain: '答案是「伴」；「半」的左邊沒有東西，「拌」的左邊是提手旁，「胖」的左邊是肉字旁。', parts: ['亻', '半'], story: '「半」個人是「伴」：兩個人在一起，各是對方的一半，互相陪著。', sentence: '小狗是我最好的玩伴。', build: { layout: 'lr', show: ['？', '半'], answer: '亻', options: ['亻', '扌', '月', '木'], clue: '想一想：陪著你的是什麼？左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-紫斑蝶', cloze: true, clozeOptions: ['紫斑蝶', '金龜子', '小蜜蜂', '螢火蟲'], word: '紫斑蝶', meaning: '一種翅膀上有白點、在陽光下閃著藍光的昆蟲，春天會成群旅行。', example: '春天時，一群＿＿＿從山谷飛出來。', img: 'purple-crow.png', options: ['紫斑蝶', '北', '盪', '這些'] },
      { id: 'v-北', cloze: true, clozeOptions: ['北', '上', '裡', '前'], word: '北', meaning: '和「南」相反的方向。', example: '冬天時，冷冷的風從＿方吹來。', img: 'north.png', options: ['北', '悄悄', '碰', '同伴'] },
      { id: 'v-悄悄', cloze: true, clozeOptions: ['悄悄', '大聲', '用力', '吵鬧'], word: '悄悄', meaning: '小小聲的、不讓別人發覺。', example: '妹妹睡著了，我＿＿的關上門。', img: 'quietly.png', options: ['悄悄', '擔心', '遇', '紫斑蝶'] },
      { id: 'v-擔心', cloze: true, clozeOptions: ['擔心', '開心', '好笑', '高興'], word: '擔心', meaning: '一直怕會發生不好的事，放不下。', example: '弟弟發燒了，媽媽好＿＿。', img: 'worry.png', options: ['擔心', '翅膀', '鳥', '北'] },
      { id: 'v-翅膀', cloze: true, clozeOptions: ['翅膀', '尾巴', '耳朵', '鼻子'], word: '翅膀', meaning: '鳥或昆蟲用來飛的部分。', example: '老鷹張開大大的＿＿，飛上天空。', img: 'wings.png', options: ['翅膀', '讓', '終於', '悄悄'] },
      { id: 'v-讓', cloze: true, clozeOptions: ['讓', '被', '和', '很'], word: '讓', meaning: '使、叫。', example: '這個好消息＿大家都笑了。', img: 'let.png', options: ['讓', '溜滑梯', '樹木', '擔心'] },
      { id: 'v-溜滑梯', cloze: true, clozeOptions: ['溜滑梯', '打電話', '寫功課', '洗碗盤'], word: '溜滑梯', meaning: '小朋友爬上去、再從斜斜的長板子坐著下來的遊樂器材。', example: '下課時，我們去玩＿＿＿。', img: 'slide.png', options: ['溜滑梯', '盪', '這些', '翅膀'] },
      { id: 'v-盪', cloze: true, clozeOptions: ['盪', '吃', '睡', '哭'], word: '盪', meaning: '來回的擺動。', example: '我坐在秋千上，＿得好高。', img: 'swing.png', options: ['盪', '碰', '同伴', '讓'] },
      { id: 'v-碰', cloze: true, clozeOptions: ['碰', '吃', '畫', '唱'], word: '碰', meaning: '遇到、撞上。', example: '走路不看路，很容易＿到柱子。', img: 'bump.png', options: ['碰', '遇', '紫斑蝶', '溜滑梯'] },
      { id: 'v-遇', cloze: true, clozeOptions: ['遇', '吃', '寫', '洗'], word: '遇', meaning: '在路上碰到。', example: '我在公園＿見了好朋友。', img: 'meet.png', options: ['遇', '鳥', '北', '盪'] },
      { id: 'v-鳥', cloze: true, clozeOptions: ['鳥', '魚', '牛', '豬'], word: '鳥', meaning: '身上有羽毛、會飛、會下蛋的動物。', example: '樹上的小＿吱吱叫。', img: 'bird.png', options: ['鳥', '終於', '悄悄', '碰'] },
      { id: 'v-終於', cloze: true, clozeOptions: ['終於', '剛才', '一直', '常常'], word: '終於', meaning: '到最後、經過很久以後。', example: '等了好久，公車＿＿來了。', img: 'finally.png', options: ['終於', '樹木', '擔心', '遇'] },
      { id: 'v-樹木', cloze: true, clozeOptions: ['樹木', '汽車', '房子', '石頭'], word: '樹木', meaning: '長在土裡、有粗粗主幹和很多枝條的植物。', example: '山上長滿了高大的＿＿。', img: 'trees.png', options: ['樹木', '這些', '翅膀', '鳥'] },
      { id: 'v-這些', cloze: true, clozeOptions: ['這些', '那個', '哪裡', '什麼'], word: '這些', meaning: '指靠近的好幾樣東西。', example: '＿＿玩具都是哥哥送我的。', img: 'these.png', options: ['這些', '同伴', '讓', '終於'] },
      { id: 'v-同伴', cloze: true, clozeOptions: ['同伴', '老虎', '路人', '壞人'], word: '同伴', meaning: '一起做事、一起玩的人。', example: '螞蟻找到食物，趕快去告訴＿＿。', img: 'companion.png', options: ['同伴', '紫斑蝶', '溜滑梯', '樹木'] }
    ],
    charwords: [
      { id: 'cw-北', char: '北', img: 'cw-polar-bear.png', charMeaning: '和南相反的方向。', word: '北極', meaning: '地球最上面、冷冰冰的地方。', example: '＿＿熊住在冰天雪地裡。', options: ['北極', '靜悄悄', '讓座', '遇見'] },
      { id: 'cw-悄', char: '悄', img: 'cw-quiet-room.png', charMeaning: '聲音很小。', word: '靜悄悄', meaning: '一點聲音也沒有。', example: '半夜的屋子裡＿＿＿的。', options: ['靜悄悄', '擔任', '溜冰', '鳥巢'] },
      { id: 'cw-擔', char: '擔', img: 'cw-class-leader.png', charMeaning: '負責、承當。', word: '擔任', meaning: '負責做某一個工作。', example: '這學期，姊姊＿＿班長。', options: ['擔任', '雞翅', '滑倒', '終點'] },
      { id: 'cw-翅', char: '翅', img: 'cw-chicken-wing.png', charMeaning: '鳥和昆蟲飛的部分。', word: '雞翅', meaning: '家禽身上拍動的部分，烤起來很香。', example: '烤肉時，我吃了一支＿＿。', options: ['雞翅', '肩膀', '樓梯', '由於'] },
      { id: 'cw-膀', char: '膀', img: 'cw-shoulder.png', charMeaning: '手臂上面、靠近脖子的地方。', word: '肩膀', meaning: '脖子兩旁、手臂上面的部位。', example: '爸爸讓我坐在他的＿＿上。', options: ['肩膀', '讓座', '碰面', '木頭'] },
      { id: 'cw-讓', char: '讓', img: 'cw-give-seat.png', charMeaning: '把好處給別人。', word: '讓座', meaning: '把位子給需要的人坐。', example: '公車上，哥哥＿＿給老奶奶。', options: ['讓座', '溜冰', '遇見', '一些'] },
      { id: 'cw-溜', char: '溜', img: 'cw-ice-skate.png', charMeaning: '滑行。', word: '溜冰', meaning: '穿著有刀片的鞋子，在結凍的地面上滑行。', example: '冬天，我們去＿＿場玩。', options: ['溜冰', '滑倒', '鳥巢', '陪伴'] },
      { id: 'cw-滑', char: '滑', img: 'cw-slip.png', charMeaning: '光溜溜、站不穩。', word: '滑倒', meaning: '腳下溜了一下，跌在地上。', example: '地板溼溼的，小心＿＿。', options: ['滑倒', '樓梯', '終點', '北極'] },
      { id: 'cw-梯', char: '梯', img: 'cw-stairs.png', charMeaning: '可以一階一階往上走的東西。', word: '樓梯', meaning: '房子裡連接上下層、一階一階的通道。', example: '我們走＿＿到三樓。', options: ['樓梯', '碰面', '由於', '靜悄悄'] },
      { id: 'cw-碰', char: '碰', img: 'cw-meet-up.png', charMeaning: '撞上；遇到。', word: '碰面', meaning: '約好在某個地方相見。', example: '放學後，我們在門口＿＿。', options: ['碰面', '遇見', '木頭', '擔任'] },
      { id: 'cw-遇', char: '遇', img: 'cw-run-into.png', charMeaning: '碰到。', word: '遇見', meaning: '剛好碰到某個人。', example: '我在超市＿＿了老師。', options: ['遇見', '鳥巢', '一些', '雞翅'] },
      { id: 'cw-鳥', char: '鳥', img: 'cw-nest.png', charMeaning: '有羽毛會飛的動物。', word: '鳥巢', meaning: '飛禽用樹枝做的家。', example: '樹上有一個＿＿。', options: ['鳥巢', '終點', '陪伴', '肩膀'] },
      { id: 'cw-終', char: '終', img: 'cw-finish-line.png', charMeaning: '最後、結束。', word: '終點', meaning: '比賽最後要到的地方。', example: '我第一個跑到＿＿。', options: ['終點', '由於', '北極', '讓座'] },
      { id: 'cw-於', char: '於', img: 'cw-because-rain.png', charMeaning: '在；表示原因。', word: '由於', meaning: '因為。', example: '＿＿下大雨，比賽延期了。', options: ['由於', '木頭', '靜悄悄', '溜冰'] },
      { id: 'cw-木', char: '木', img: 'cw-wood-chair.png', charMeaning: '樹。', word: '木頭', meaning: '從樹上砍下來的材料。', example: '爺爺用＿＿做了一張椅子。', options: ['木頭', '一些', '擔任', '滑倒'] },
      { id: 'cw-些', char: '些', img: 'cw-some-candy.png', charMeaning: '不只一個。', word: '一些', meaning: '少少的、不多。', example: '請給我＿＿水喝。', options: ['一些', '陪伴', '雞翅', '樓梯'] },
      { id: 'cw-伴', char: '伴', img: 'cw-keep-company.png', charMeaning: '一起的人。', word: '陪伴', meaning: '在身邊一起，不讓人孤單。', example: '奶奶生病時，我們都在旁邊＿＿她。', options: ['陪伴', '北極', '肩膀', '碰面'] }
    ],
    idioms: [
      { id: 'i-擔驚受怕', situationImg: 'id-thunder-scared.png',
        anim: { bg: 'night', a: { a: ['⛈️', 30, 25, 13], b: ['🧒', 55, 65, 13], c: ['👩', 80, 62, 13] },
          s: [['半夜打雷了，轟隆隆！', [['in', 'a'], ['shake', 'a']]],
            ['小男孩躲在被子裡，一直發抖。', [['in', 'b'], ['shake', 'b']]],
            ['媽媽來陪他，他才不再害怕。', [['in', 'c'], ['bob', 'b']]]] },
        idiom: '擔驚受怕', char: '擔', meaning: '心裡一直很緊張、很害怕。', example: '颱風夜，我們全家擔驚受怕，一整晚睡不好。', situation: '打雷的夜晚，小男孩躲在被子裡發抖。',
        fill: { options: ['弟弟走失了，媽媽一整天都＿＿＿＿。', '今天考了一百分，我＿＿＿＿的跳起來。'], clue: '提示：哪一句的人心裡很害怕、很緊張？', explain: '第一句用得對：弟弟走失，媽媽很害怕。考一百分是開心的事，句子說不通。' } },
      { id: 'i-溜之大吉', situationImg: 'id-cat-run.png',
        anim: {
          fix: { s: { 1: [['mv', 'a', [48, 65, 1200]]], 3: [['mv', 'a', [112, 65, 1200]], ['mv', 'b', [116, 60, 1200]]] } },
          bg: 'home', a: { a: ['🐱', 40, 65, 12], b: ['🐟', 55, 60, 10], c: ['👵', 80, 60, 13] },
          s: [['小貓偷偷叼走桌上的魚。', [['in', 'a'], ['in', 'b']]],
            ['奶奶走進廚房，大叫一聲。', [['in', 'c'], ['shake', 'c']]],
            ['小貓叼著魚，一溜煙跑掉了。', [['mv', 'a'], ['out', 'b']]]] },
        idiom: '溜之大吉', char: '溜', meaning: '偷偷跑掉、一走了之。', example: '小偷聽到警車的聲音，馬上溜之大吉。', situation: '小貓偷了魚，看到奶奶就一溜煙跑走。',
        fill: { options: ['打破花瓶的小狗，一看到主人就＿＿＿＿了。', '小狗看到主人回家，開心的＿＿＿＿撲過去。'], clue: '提示：哪一句的小狗是偷偷跑掉？', explain: '第一句用得對：小狗做錯事，趕快跑掉。第二句的小狗撲向主人，不是跑掉，句子說不通。' } },
      { id: 'i-不期而遇', situationImg: 'id-meet-friend.png',
        anim: { bg: 'park', a: { a: ['👧', 25, 62, 13], b: ['👦', 75, 62, 13], c: ['😲', 50, 35, 11] },
          s: [['小美在公園散步。', [['in', 'a'], ['mv', 'a']]],
            ['沒有約好，卻碰到好朋友小明。', [['in', 'b']]],
            ['兩個人都嚇了一跳，好開心！', [['pop', 'c'], ['bob', 'a'], ['bob', 'b']]]] },
        idiom: '不期而遇', char: '遇', meaning: '沒有約好，卻剛好碰在一起。', example: '我和老同學在書店不期而遇。', situation: '小美在公園散步，剛好碰到沒約好的好朋友。',
        fill: { options: ['沒想到在動物園，我和表哥＿＿＿＿。', '我們早就約好下午三點在門口＿＿＿＿。'], clue: '提示：哪一句是沒有約好就碰到？', explain: '第一句用得對：沒約好卻剛好碰到。第二句是早就約好的，句子說不通。' } },
      { id: 'i-鳥語花香', situationImg: 'id-spring-garden.png',
        anim: { bg: 'park', a: { a: ['🐦', 30, 30, 11], b: ['🌸', 60, 65, 12], c: ['🌷', 80, 68, 12] },
          s: [['春天來了，小鳥在樹上唱歌。', [['in', 'a'], ['bob', 'a']]],
            ['花園裡的花開了。', [['grow', 'b'], ['grow', 'c']]],
            ['到處都聽得到鳥叫，聞得到花香。', [['wig', 'a'], ['wig', 'b']]]] },
        idiom: '鳥語花香', char: '鳥', meaning: '到處有好聽的叫聲和香香的花，形容春天的美景。', example: '春天的公園鳥語花香，大家都出來散步。', situation: '春天到了，小鳥唱歌、花兒盛開。',
        fill: { options: ['春天的山上＿＿＿＿，好美啊！', '冬天下大雪，到處白茫茫一片，真是＿＿＿＿。'], clue: '提示：哪一句有好聽的叫聲和香香的花？', explain: '第一句用得對：春天的山上有鳥叫和花香。下大雪的冬天沒有花開，句子說不通。' } },
      { id: 'i-青出於藍', situationImg: 'id-student-better.png',
        anim: {
          fix: { a: { chess: ['♟️', 45, 72, 9] } },
          bg: 'school', a: { a: ['👨‍🏫', 30, 60, 13], b: ['🧒', 60, 62, 13], c: ['🏆', 80, 40, 11] },
          s: [['老師教小明下棋。', [['in', 'a'], ['in', 'b']]],
            ['小明每天認真練習。', [['bob', 'b']]],
            ['後來，小明下得比老師還厲害！', [['pop', 'c'], ['jump', 'b']]]] },
        idiom: '青出於藍', char: '於', meaning: '學生學成以後，比老師還要厲害。', example: '他畫畫青出於藍，比老師畫得還好。', situation: '小明跟老師學下棋，後來比老師還厲害。',
        fill: { options: ['姊姊跟媽媽學做菜，現在＿＿＿＿，做得比媽媽還好吃。', '我剛開始學游泳，還不太會游，真是＿＿＿＿。'], clue: '提示：哪一句的學生比教他的人還厲害？', explain: '第一句用得對：姊姊做菜比媽媽還好。第二句的人才剛開始學，句子說不通。' } },
      { id: 'i-插翅難飛', situationImg: 'id-mouse-trapped.png',
        anim: {
          fix: { a: { b: ['📦', 50, 78, 17] }, at: { a: [14, 72] }, s: { 1: [['mv', 'a', [50, 74, 1200]]], 2: [['out', 'a'], ['shake', 'b']] } },
          bg: 'room', a: { a: ['🐭', 50, 65, 11], b: ['📦', 50, 55, 15], c: ['🐱', 80, 62, 12] },
          s: [['老鼠跑進一個大箱子裡。', [['in', 'a']]],
            ['箱子被蓋起來，四面都關住了。', [['pop', 'b']]],
            ['就算長了翅膀，老鼠也跑不出去。', [['in', 'c'], ['shake', 'b']]]] },
        idiom: '插翅難飛', char: '翅', meaning: '被緊緊圍住，就算長了翅膀也逃不掉。', example: '警察把大樓圍起來，小偷插翅難飛。', situation: '老鼠被關在箱子裡，怎麼樣也跑不出去。',
        fill: { options: ['四面都被圍住了，壞人＿＿＿＿，只好投降。', '鳥籠的門打開了，小鳥＿＿＿＿，飛回森林。'], clue: '提示：哪一句是被圍住、逃不掉？', explain: '第一句用得對：壞人被圍住逃不掉。第二句的小鳥飛走了，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-北', char: '北', wrong: '比', sentence: '冬天的風從北方吹來。', options: ['北', '比', '此'], clue: '這裡是說方向，想一想，哪一個字像兩個人背對背？', explain: '要改成「北」。方向是「北方」；「比」是比賽的比。' },
      { id: 'fx-悄', char: '悄', wrong: '消', sentence: '老師悄聲對我說加油。', options: ['悄', '消', '俏'], clue: '這裡是說小小聲的，想一想，哪一個字的左邊是豎心旁？', explain: '要改成「悄」。小小聲的是「悄悄」；「消」是消失的消。' },
      { id: 'fx-擔', char: '擔', wrong: '膽', sentence: '下大雨了，奶奶很擔心爺爺。', options: ['擔', '膽', '但'], clue: '這裡是說放不下心，想一想，哪一個字的左邊是手的樣子？', explain: '要改成「擔」。放不下心是「擔心」；「膽」是膽子的膽。' },
      { id: 'fx-翅', char: '翅', wrong: '翔', sentence: '蝴蝶的翅膀好漂亮。', options: ['翅', '翔', '技'], clue: '這裡是說用來飛的部分，想一想，哪一個字的左邊是「支」？', explain: '要改成「翅」。用來飛的部分是「翅膀」；「翔」是飛翔的翔。' },
      { id: 'fx-膀', char: '膀', wrong: '旁', sentence: '我的肩膀好痠。', options: ['膀', '旁', '傍'], clue: '這裡是說身體的部位，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「膀」。身體的部位是「肩膀」；「旁」是旁邊的旁。' },
      { id: 'fx-讓', char: '讓', wrong: '嚷', sentence: '弟弟讓我先玩積木。', options: ['讓', '嚷', '壤'], clue: '這裡是說把機會給別人，想一想，哪一個字的左邊是言字旁？', explain: '要改成「讓」。把機會給別人是「讓」；「嚷」是大聲叫嚷的嚷。' },
      { id: 'fx-溜', char: '溜', wrong: '留', sentence: '冬天我想去溜冰。', options: ['溜', '留', '榴'], clue: '這裡是說在冰上滑，想一想，哪一個字的左邊是三點水？', explain: '要改成「溜」。在冰上滑是「溜冰」；「留」是留下的留。' },
      { id: 'fx-滑', char: '滑', wrong: '骨', sentence: '樓梯很溼，弟弟不小心滑了一跤。', options: ['滑', '骨', '猾'], clue: '這裡是說站不穩、溜了一下，想一想，哪一個字的左邊是三點水？', explain: '要改成「滑」。站不穩溜了一下是「滑」；「骨」是骨頭的骨。' },
      { id: 'fx-梯', char: '梯', wrong: '弟', sentence: '小朋友排隊玩溜滑梯。', options: ['梯', '弟', '涕'], clue: '這裡是說遊樂器材，想一想，哪一個字的左邊是木字旁？', explain: '要改成「梯」。遊樂器材是「溜滑梯」；「弟」是弟弟的弟。' },
      { id: 'fx-碰', char: '碰', wrong: '並', sentence: '小心別碰到熱湯。', options: ['碰', '並', '砰'], clue: '這裡是說撞到、摸到，想一想，哪一個字的左邊是石字旁？', explain: '要改成「碰」。撞到是「碰」；「並」是並排的並。' },
      { id: 'fx-遇', char: '遇', wrong: '偶', sentence: '我在路上遇到了表姊。', options: ['遇', '偶', '寓'], clue: '這裡是說碰到，想一想，哪一個字的外面是辶？', explain: '要改成「遇」。碰到是「遇到」；「偶」是木偶的偶。' },
      { id: 'fx-鳥', char: '鳥', wrong: '烏', sentence: '小鳥在樹上唱歌。', options: ['鳥', '烏', '島'], clue: '這裡是說會飛的動物，想一想，哪一個字的頭上有眼睛那一橫？', explain: '要改成「鳥」。會飛的動物是「小鳥」；「烏」是烏鴉的烏。' },
      { id: 'fx-終', char: '終', wrong: '冬', sentence: '爬了好久，我們終於到山頂了。', options: ['終', '冬', '疼'], clue: '這裡是說到最後，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「終」。到最後是「終於」；「冬」是冬天的冬。' },
      { id: 'fx-於', char: '於', wrong: '放', sentence: '由於生病，他今天請假。', options: ['於', '放', '施'], clue: '這裡是說因為，想一想，哪一個字的右下有兩點？', explain: '要改成「於」。因為是「由於」；「放」是放學的放。' },
      { id: 'fx-木', char: '木', wrong: '本', sentence: '這張桌子是木頭做的。', options: ['木', '本', '未'], clue: '這裡是說樹做的材料，想一想，哪一個字下面沒有多一橫？', explain: '要改成「木」。樹做的材料是「木頭」；「本」是書本的本。' },
      { id: 'fx-些', char: '些', wrong: '此', sentence: '老師給了我們一些糖果。', options: ['些', '此', '柴'], clue: '這裡是說不多也不少，想一想，哪一個字的下面是「二」？', explain: '要改成「些」。不多的數量是「一些」；「此」是因此的此。' },
      { id: 'fx-伴', char: '伴', wrong: '半', sentence: '螞蟻和同伴一起搬食物。', options: ['伴', '半', '胖'], clue: '這裡是說一起做事的人，想一想，哪一個字的左邊是人字旁？', explain: '要改成「伴」。一起做事的人是「同伴」；「半」是一半的半。' }
    ],
    similar: [
      { id: 's1', meaning: '「樓＿」是房子裡一階一階連接上下層的通道。', sentence: '我們走樓＿上三樓。', frame: '樓＿', options: ['梯', '弟'], answer: '梯', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「梯」；「弟」是兄弟的弟，左邊沒有木字旁。' },
      { id: 's2', meaning: '「兄＿」是哥哥和比自己小的男生。', sentence: '他們兩個是好兄＿。', frame: '兄＿', options: ['弟', '梯'], answer: '弟', clue: '提示：這個字的左邊沒有木字旁。', explain: '答案是「弟」；「梯」是樓梯的梯，左邊是木字旁。' },
      { id: 's3', meaning: '「＿點」是比賽最後要到的地方。', sentence: '我第一個跑到＿點。', frame: '＿點', options: ['終', '冬'], answer: '終', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「終」；「冬」是冬天的冬，左邊沒有糸字旁。' },
      { id: 's4', meaning: '「＿天」是一年裡最冷的季節。', sentence: '＿天要穿厚外套。', frame: '＿天', options: ['冬', '終'], answer: '冬', clue: '提示：這個字的左邊沒有糸字旁。', explain: '答案是「冬」；「終」是終點的終，左邊是糸字旁。' },
      { id: 's5', meaning: '「同＿」是一起做事、一起玩的人。', sentence: '小狗是我的好同＿。', frame: '同＿', options: ['伴', '半'], answer: '伴', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「伴」；「半」是一半的半，左邊沒有人字旁。' },
      { id: 's6', meaning: '「一＿」是分成兩份中的一份。', sentence: '我把蛋糕分給妹妹一＿。', frame: '一＿', options: ['半', '伴'], answer: '半', clue: '提示：這個字的左邊沒有人字旁。', explain: '答案是「半」；「伴」是同伴的伴，左邊是人字旁。' },
      { id: 's7', meaning: '「小＿」是小小的、會飛會唱歌的動物。', sentence: '樹上有一隻小＿。', frame: '小＿', options: ['鳥', '烏'], answer: '鳥', clue: '提示：這個字的頭上有眼睛那一橫。', explain: '答案是「鳥」；「烏」是烏鴉的烏，少了眼睛那一橫。' },
      { id: 's8', meaning: '「＿鴉」是全身黑黑的、叫聲啊啊的飛禽。', sentence: '電線上停著一隻＿鴉。', frame: '＿鴉', options: ['烏', '鳥'], answer: '烏', clue: '提示：全身黑黑的，連眼睛都看不見，所以少了一橫。', explain: '答案是「烏」；「鳥」是小鳥的鳥，頭上有眼睛那一橫。' },
      { id: 's9', meaning: '「肩＿」是脖子兩旁、手臂上面的部位。', sentence: '爸爸讓我坐在他的肩＿上。', frame: '肩＿', options: ['膀', '旁'], answer: '膀', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「膀」；「旁」是旁邊的旁，左邊沒有肉字旁。' },
      { id: 's10', meaning: '「＿邊」是在左右靠近的地方。', sentence: '我坐在媽媽的＿邊。', frame: '＿邊', options: ['旁', '膀'], answer: '旁', clue: '提示：這個字的左邊沒有東西。', explain: '答案是「旁」；「膀」是肩膀的膀，左邊是肉字旁。' },
      { id: 's11', meaning: '「＿到」是撞上、摸到。', sentence: '小心別＿到熱水壺。', frame: '＿到', options: ['碰', '砰'], answer: '碰', clue: '提示：這個字的右邊是「並」。', explain: '答案是「碰」；「砰」是東西撞擊的聲音，右邊是「平」。' },
      { id: 's12', meaning: '「＿的一聲」是東西撞擊發出的很大聲音。', sentence: '門＿的一聲關上了。', frame: '＿的一聲', options: ['砰', '碰'], answer: '砰', clue: '提示：這個字的右邊是「平」。', explain: '答案是「砰」；「碰」是碰到的碰，右邊是「並」。' }
    ],
    listen: [
      { id: 'l1', text: '和「南」相反的方向。', answer: 0, options: [{ text: '北', img: 'north.png' }, { text: '遇', img: 'meet.png' }, { text: '這些', img: 'these.png' }, { text: '盪', img: 'swing.png' }] },
      { id: 'l2', text: '小小聲的、不讓別人發覺。', answer: 0, options: [{ text: '悄悄', img: 'quietly.png' }, { text: '擔心', img: 'worry.png' }, { text: '終於', img: 'finally.png' }, { text: '碰', img: 'bump.png' }] },
      { id: 'l3', text: '一直怕會發生不好的事，放不下。', answer: 0, options: [{ text: '擔心', img: 'worry.png' }, { text: '悄悄', img: 'quietly.png' }, { text: '同伴', img: 'companion.png' }, { text: '讓', img: 'let.png' }] },
      { id: 'l4', text: '鳥或昆蟲用來飛的部分。', answer: 0, options: [{ text: '翅膀', img: 'wings.png' }, { text: '樹木', img: 'trees.png' }, { text: '鳥', img: 'bird.png' }, { text: '溜滑梯', img: 'slide.png' }] },
      { id: 'l5', text: '來回的擺動。', answer: 0, options: [{ text: '盪', img: 'swing.png' }, { text: '碰', img: 'bump.png' }, { text: '北', img: 'north.png' }, { text: '翅膀', img: 'wings.png' }] },
      { id: 'l6', text: '身上有羽毛、會飛、會下蛋的動物。', answer: 0, options: [{ text: '鳥', img: 'bird.png' }, { text: '紫斑蝶', img: 'purple-crow.png' }, { text: '樹木', img: 'trees.png' }, { text: '同伴', img: 'companion.png' }] },
      { id: 'l7', text: '到最後、經過很久以後。', answer: 0, options: [{ text: '終於', img: 'finally.png' }, { text: '這些', img: 'these.png' }, { text: '悄悄', img: 'quietly.png' }, { text: '遇', img: 'meet.png' }] },
      { id: 'l8', text: '一起做事、一起玩的人。', answer: 0, options: [{ text: '同伴', img: 'companion.png' }, { text: '擔心', img: 'worry.png' }, { text: '北', img: 'north.png' }, { text: '溜滑梯', img: 'slide.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '很多', noun: '什麼東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：一ＡＡ（課文的「一隻隻」） */
      intro: { example: '一隻隻', img: 'ph-ducks.png',
        parts: [{ text: '一隻', role: '一個' }, { text: '隻', role: '再說一次' }],
        explain: '把「一隻」的「隻」多說一次，就是很多隻、一隻接著一隻。' },
      pick: [
        { id: 'ph1', img: 'ph-stars.png', before: '天上', join: '', noun: '星星閃閃發亮', ask: '天上有什麼', look: '再看看圖片，夜空中有好多亮亮的星星。', options: ['一顆顆', '一隻隻', '一朵朵', '一片片'], clue: '提示：星星要怎麼數？', explain: '答案是「一顆顆」，是「天上一顆顆星星閃閃發亮」。' },
        { id: 'ph2', img: 'ph-ducks.png', before: '池塘裡', join: '', noun: '小鴨游來游去', ask: '池塘裡有什麼', look: '再看看圖片，池塘裡有好多小鴨子。', options: ['一隻隻', '一朵朵', '一串串', '一片片'], clue: '提示：小鴨要怎麼數？', explain: '答案是「一隻隻」，是「池塘裡一隻隻小鴨游來游去」。' },
        { id: 'ph3', img: 'ph-flowers.png', before: '花園裡', join: '', noun: '花開得好美', ask: '花園裡有什麼', look: '再看看圖片，花園裡開滿了花。', options: ['一朵朵', '一隻隻', '一顆顆', '一個個'], clue: '提示：花要怎麼數？', explain: '答案是「一朵朵」，是「花園裡一朵朵花開得好美」。' },
        { id: 'ph4', img: 'ph-leaves.png', before: '秋天到了，', join: '', noun: '樹葉落下來', ask: '秋天到了，什麼落下來', look: '再看看圖片，好多葉子從樹上飄下來。', options: ['一片片', '一串串', '一隻隻', '一顆顆'], clue: '提示：樹葉要怎麼數？', explain: '答案是「一片片」，是「秋天到了，一片片樹葉落下來」。' },
        { id: 'ph5', img: 'ph-grapes.png', before: '架子上掛著', join: '', noun: '葡萄', ask: '架子上掛著什麼', look: '再看看圖片，葡萄架上垂著好多葡萄。', options: ['一串串', '一朵朵', '一片片', '一隻隻'], clue: '提示：葡萄要怎麼數？', explain: '答案是「一串串」，是「架子上掛著一串串葡萄」。' },
        { id: 'ph6', img: 'ph-students.png', before: '上課了，小朋友', join: '', noun: '走進教室', ask: '小朋友怎麼走進教室', look: '再看看圖片，小朋友排著隊，一個接一個走進教室。', options: ['一個個', '一顆顆', '一串串', '一朵朵'], clue: '提示：人要怎麼數？', explain: '答案是「一個個」，是「上課了，小朋友一個個走進教室」。' }
      ],
      say: [],
      /* 第二個短語：一點也不……（課文的「一點也不害怕」） */
      phrase2: {
        intro: { example: '一點也不害怕', img: 'pq-not-scared.png',
          parts: [{ text: '一點也不', role: '完全沒有' }, { text: '害怕', role: '感覺' }],
          explain: '「一點也不」放在感覺前面，表示完全沒有這種感覺。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-not-scared.png', before: '有媽媽陪著，我', join: '', noun: '', ask: '有媽媽陪著，我覺得怎麼樣', look: '再看看圖片，小孩牽著媽媽的手，笑得好開心。', options: ['一點也不害怕', '一點也不好吃', '一點也不乾淨', '一點也不重'], clue: '提示：有人陪著，心裡覺得怎麼樣？', explain: '答案是「一點也不害怕」，完整的句子是「有媽媽陪著，我一點也不害怕」。' },
          { id: 'p2-pq2', img: 'pq-not-cold.png', before: '穿上厚外套，我', join: '', noun: '', ask: '穿上厚外套，覺得怎麼樣', look: '再看看圖片，小孩穿著厚外套，在雪地裡玩。', options: ['一點也不冷', '一點也不害怕', '一點也不重', '一點也不累'], clue: '提示：厚外套很保暖。', explain: '答案是「一點也不冷」，完整的句子是「穿上厚外套，我一點也不冷」。' },
          { id: 'p2-pq3', img: 'pq-not-tired.png', before: '爬了一整天的山，爺爺', join: '', noun: '', ask: '爬了一整天的山，爺爺覺得怎麼樣', look: '再看看圖片，爺爺在山頂上精神很好的揮手。', options: ['一點也不累', '一點也不冷', '一點也不痛', '一點也不害怕'], clue: '提示：爺爺精神很好。', explain: '答案是「一點也不累」，完整的句子是「爬了一整天的山，爺爺一點也不累」。' },
          { id: 'p2-pq4', img: 'pq-not-hurt.png', before: '打針的時候，弟弟說', join: '', noun: '', ask: '打針的時候，弟弟說什麼', look: '再看看圖片，弟弟打針時咬著牙，還比了一個讚。', options: ['一點也不痛', '一點也不重', '一點也不冷', '一點也不累'], clue: '提示：打針時弟弟很勇敢。', explain: '答案是「一點也不痛」，完整的句子是「打針的時候，弟弟說一點也不痛」。' },
          { id: 'p2-pq5', img: 'pq-not-heavy.png', before: '新書包好輕，背起來', join: '', noun: '', ask: '新書包背起來怎麼樣', look: '再看看圖片，小孩背著書包，輕鬆的跳起來。', options: ['一點也不重', '一點也不痛', '一點也不害怕', '一點也不冷'], clue: '提示：書包很輕。', explain: '答案是「一點也不重」，完整的句子是「新書包好輕，背起來一點也不重」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-not-scared.png', parts: ['一點也不', '害怕'] },
          { id: 'pq2', img: 'pq-not-cold.png', parts: ['一點也不', '冷'] },
          { id: 'pq3', img: 'pq-not-tired.png', parts: ['一點也不', '累'] },
          { id: 'pq4', img: 'pq-not-hurt.png', parts: ['一點也不', '痛'] },
          { id: 'pq5', img: 'pq-not-heavy.png', parts: ['一點也不', '重'] }
        ]
      },
      words: [
        { word: '擔心', meaning: '一直怕會發生不好的事，放不下。', img: 'worry.png' },
        { word: '終於', meaning: '到最後、經過很久以後。', img: 'finally.png' }
      ],
      choose: [
        { id: 'pw1', word: '擔心', options: ['天黑了，哥哥還沒回家，媽媽好擔心。', '今天是我的生日，我好擔心，笑個不停。'], clue: '提示：想一想，「擔心」是不是怕發生不好的事？', explain: '第一句用得對：哥哥沒回家，媽媽怕發生事情。過生日是開心的事，不是擔心。' },
        { id: 'pw2', word: '終於', options: ['練習了好多天，我終於學會騎腳踏車了。', '我一出門，終於就下雨了。'], clue: '提示：想一想，「終於」是不是經過很久以後？', explain: '第一句用得對：練習很多天以後才學會。第二句是一出門就下雨，不是經過很久。' }
      ],
      make: [
        { id: 'pm1', word: '擔心', clue: '提示：想想看，什麼時候你會怕發生不好的事？', model: '小狗不見了，我好擔心牠。' },
        { id: 'pm2', word: '終於', clue: '提示：想想看，有什麼事是等了很久才做到的？', model: '等了一整個學期，暑假終於來了。' }
      ]
    },
    pattern: [
      { key: 'dang', id: 'dg', title: '當……的時候，……', img: 'dang.png',
        meaning: '「當……的時候」說出一件事正在發生，後面再說同一個時間發生的另一件事。',
        examples: ['當我走進教室的時候，大家都在唱歌。'],
        match: [
          { id: 'pt-dg-m1', img: 'pt-home-dinner.png', front: '當我回到家的時候，', options: ['媽媽正在煮晚餐。', '媽媽早上去上班。', '我家住在三樓上。'], clue: '提示：回到家的那時候，家裡正在發生什麼事？', explain: '答案是「媽媽正在煮晚餐」：說出同一個時間發生的事。' },
          { id: 'pt-dg-m2', img: 'pt-bell-run.png', front: '當下課鐘響的時候，', options: ['同學們衝向操場。', '同學們還坐著考試。', '老師才剛走進學校。'], clue: '提示：下課鐘一響，大家會做什麼？', explain: '答案是「同學們衝向操場」：說出那時候發生的事。' },
          { id: 'pt-dg-m3', img: 'pt-sunset-birds.png', front: '當太陽下山的時候，', options: ['小鳥飛回鳥巢。', '太陽慢慢升起來。', '公雞喔喔叫人起床。'], clue: '提示：太陽下山時，小鳥會怎麼做？', explain: '答案是「小鳥飛回鳥巢」：說出那時候發生的事。' }
        ],
        conj: [
          { id: 'pt-dg-c1', full: '當我睡著的時候，爸爸才下班回家。', img: 'pt-dad-home.png', sentence: '＿我睡著的時候，爸爸才下班回家。', options: ['當……的時候，……', '只要……，……都……', '……被……'], clue: '提示：說出那個時候發生的事。數數看有幾個空格。', explain: '答案是「當……的時候，……」：我睡著時，爸爸才回家。' },
          { id: 'pt-dg-c2', full: '當春天來的時候，花園開滿了花。', img: 'pt-spring-garden.png', sentence: '＿春天來的時候，花園開滿了花。', options: ['當……的時候，……', '只要……，……都……', '……被……'], clue: '提示：說出那個時候發生的事。數數看有幾個空格。', explain: '答案是「當……的時候，……」：春天來時，花都開了。' },
          { id: 'pt-dg-c3', full: '當老師說故事的時候，大家都聽得好專心。', img: 'pt-story-time.png', sentence: '＿老師說故事的時候，大家都聽得好專心。', options: ['當……的時候，……', '只要……，……都……', '……被……'], clue: '提示：說出那個時候發生的事。數數看有幾個空格。', explain: '答案是「當……的時候，……」：老師說故事時，大家很專心。' }
        ],
        half: [
          { id: 'pt-dg-h1', front: '當我生日的時候，', clue: '提示：生日那天發生了什麼事？', model: '爸爸媽媽幫我買了蛋糕。' },
          { id: 'pt-dg-h2', front: '當下雨的時候，', clue: '提示：下雨時你會做什麼？', model: '我會撐著雨傘去上學。' }
        ],
        whole: [
          { id: 'pt-dg-w1', clue: '提示：用「當……的時候」說一個時間，再說那時候發生的事。', model: '當月亮出來的時候，我和奶奶在院子裡賞月。' }
        ] },
      { key: 'zhiyaodou', id: 'zd', title: '只要……，……都……', img: 'zhiyaodou.png',
        meaning: '「只要」後面說一個條件，做到了，後面「都」說出的結果就會出現。',
        examples: ['只要大家一起努力，什麼事都難不倒。'],
        match: [
          { id: 'pt-zd-m1', img: 'pt-piano-practice.png', front: '只要每天練習，', options: ['什麼曲子都彈得好。', '什麼曲子都聽不見。', '鋼琴就會自己變大。'], clue: '提示：每天練習，會有什麼結果？', explain: '答案是「什麼曲子都彈得好」：說出做到條件的結果。' },
          { id: 'pt-zd-m2', img: 'pt-friends-happy.png', front: '只要有好朋友陪著，', options: ['去哪裡都很開心。', '去哪裡都很想回家。', '做什麼都覺得好累。'], clue: '提示：有朋友陪著，心情會怎麼樣？', explain: '答案是「去哪裡都很開心」：說出做到條件的結果。' },
          { id: 'pt-zd-m3', img: 'pt-early-sleep.png', front: '只要早點睡覺，', options: ['每天早上都很有精神。', '每天早上都爬不起來。', '上課的時候一直打瞌睡。'], clue: '提示：早點睡，早上會怎麼樣？', explain: '答案是「每天早上都很有精神」：說出做到條件的結果。' }
        ],
        conj: [
          { id: 'pt-zd-c1', full: '只要你肯幫忙，大家都會很感謝你。', img: 'pt-help-carry.png', sentence: '＿＿你肯幫忙，大家＿會很感謝你。', options: ['只要……，……都……', '當……的時候，……', '……被……'], clue: '提示：先說條件，再說大家的結果。數數看有幾個空格。', explain: '答案是「只要……，……都……」：肯幫忙，大家都感謝。' },
          { id: 'pt-zd-c2', full: '只要天氣好，我們每天都去公園。', img: 'pt-sunny-park.png', sentence: '＿＿天氣好，我們每天＿去公園。', options: ['只要……，……都……', '當……的時候，……', '……被……'], clue: '提示：先說條件，再說每天的結果。數數看有幾個空格。', explain: '答案是「只要……，……都……」：天氣好，每天都去公園。' },
          { id: 'pt-zd-c3', full: '只要認真讀書，每一科都會進步。', img: 'pt-study.png', sentence: '＿＿認真讀書，每一科＿會進步。', options: ['只要……，……都……', '當……的時候，……', '……被……'], clue: '提示：先說條件，再說每一科的結果。數數看有幾個空格。', explain: '答案是「只要……，……都……」：認真讀書，每一科都進步。' }
        ],
        half: [
          { id: 'pt-zd-h1', front: '只要有媽媽在身邊，', clue: '提示：有媽媽在，會怎麼樣？記得要說「都」。', model: '我晚上都睡得很安心。' },
          { id: 'pt-zd-h2', front: '只要放假，', clue: '提示：放假時，你會做什麼？記得要說「都」。', model: '我們全家都會去爬山。' }
        ],
        whole: [
          { id: 'pt-zd-w1', clue: '提示：用「只要」說一個條件，再用「都」說出結果。', model: '只要大家排好隊，每個人都能拿到點心。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '用「像」、「好像」把一樣東西比成另一樣東西，讓人更容易想像。', example: '課文把紫斑蝶飛得又快又順，比成在溜滑梯；把被風搖來晃去，比成在盪秋千。',
          show: { sentence: '一群蝴蝶飛過，好像一陣彩色的風。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '小狗的毛好像一團棉花。', answer: true, clue: '提示：這句話有沒有把小狗的毛比成另一樣東西？', explain: '是譬喻：把小狗的毛比成棉花。' },
            { id: 'rh-si-y2', sentence: '小狗的毛是白色的。', answer: false, clue: '提示：這句話有沒有用「像」把東西比成別的東西？', explain: '不是譬喻：這句話只是說毛的顏色。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['坐雲霄飛車，好像在天上飛。', '我坐了雲霄飛車。'], clue: '提示：哪一句用了「好像」，把坐車比成別的事？', explain: '「好像在天上飛」是譬喻：把坐雲霄飛車比成飛。' },
            { id: 'rh-si-p2', options: ['弟弟的笑聲像銀鈴一樣好聽。', '弟弟在笑。'], clue: '提示：哪一句把笑聲比成另一樣東西？', explain: '「像銀鈴一樣好聽」是譬喻：把笑聲比成銀鈴。' },
            { id: 'rh-si-p3', options: ['草地軟軟的，好像一張大床。', '草地是綠色的。', '我坐在草地上。'], clue: '提示：哪一句用「好像」把草地比成別的東西？', explain: '「好像一張大床」是譬喻：把草地比成床。' },
            { id: 'rh-si-p4', options: ['路燈排成一排，像一串發亮的珍珠。', '路上有很多路燈。', '路燈亮了。'], clue: '提示：哪一句把路燈比成另一樣東西？', explain: '「像一串發亮的珍珠」是譬喻：把路燈比成珍珠。' },
            { id: 'rh-si-p5', options: ['盪鞦韆時，我好像飛到了雲上。', '我在盪鞦韆。', '鞦韆在公園裡。', '我喜歡盪鞦韆。'], clue: '提示：哪一句用「好像」把盪鞦韆比成別的事？', explain: '「好像飛到了雲上」是譬喻：把盪鞦韆比成飛上雲。' },
            { id: 'rh-si-p6', options: ['滿天的星星，像撒了一地的糖果。', '天上有星星。', '星星很多。', '晚上可以看星星。'], clue: '提示：哪一句把星星比成另一樣東西？', explain: '「像撒了一地的糖果」是譬喻：把星星比成糖果。' }
          ] },
        { key: 'personify', name: '擬人', meaning: '把動物、植物或東西寫得像人一樣，會說話、會做人才會做的事。', example: '課文寫「風兒悄悄的說」，風像人一樣會說話；花、草、樹木還成了紫斑蝶的新同伴。',
          show: { sentence: '風兒在我耳邊說悄悄話。', mark: ['說悄悄話'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '小花對我點點頭。', answer: true, mark: ['點點頭'], clue: '提示：小花會不會像人一樣點頭？', explain: '是擬人：小花不會點頭，這句把小花寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '花園裡開了小花。', answer: false, clue: '提示：這句話裡的小花，有沒有做人才會做的事？', explain: '不是擬人：只是說花開了。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['大樹伸出手臂歡迎我。', '路邊有一棵大樹。'], mark: ['伸出手臂歡迎我'], clue: '提示：哪一句的大樹像人一樣會歡迎人？', explain: '「大樹伸出手臂歡迎我」是擬人。' },
            { id: 'rh-pe-p2', options: ['月亮姐姐陪我走回家。', '今天晚上有月亮。'], mark: ['陪我走回家'], clue: '提示：哪一句的月亮像人一樣會陪人？', explain: '「月亮姐姐陪我走回家」是擬人。' },
            { id: 'rh-pe-p3', options: ['小雨點敲敲窗戶說哈囉。', '外面下雨了。', '窗戶溼了。'], mark: ['敲敲窗戶說哈囉'], clue: '提示：哪一句的雨點像人一樣會打招呼？', explain: '「小雨點敲敲窗戶說哈囉」是擬人。' },
            { id: 'rh-pe-p4', options: ['蝴蝶和花朵說再見。', '蝴蝶飛走了。', '花朵很香。'], mark: ['說再見'], clue: '提示：哪一句的蝴蝶像人一樣會說話？', explain: '「蝴蝶和花朵說再見」是擬人。' },
            { id: 'rh-pe-p5', options: ['小草在風中開心的跳舞。', '地上有小草。', '風吹過草地。', '小草是綠色的。'], mark: ['開心的跳舞'], clue: '提示：哪一句的小草像人一樣會跳舞？', explain: '「小草在風中開心的跳舞」是擬人。' },
            { id: 'rh-pe-p6', options: ['太陽公公笑咪咪的看著大地。', '太陽出來了。', '今天很熱。', '天空很藍。'], mark: ['笑咪咪的看著大地'], clue: '提示：哪一句的太陽像人一樣會笑？', explain: '「太陽公公笑咪咪的看著大地」是擬人。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '雲朵好像一團團棉花糖。', answer: '譬喻', clue: '提示：這句話有沒有把雲朵比成別的東西？', explain: '答案是「譬喻」：把雲朵比成棉花糖。' },
        { id: 'rh2', sentence: '滑下溜滑梯，像坐火箭一樣快。', answer: '譬喻', clue: '提示：這句話有沒有用「像」？', explain: '答案是「譬喻」：把滑下來比成坐火箭。' },
        { id: 'rh3', sentence: '春風輕輕叫醒了小花。', answer: '擬人', mark: ['叫醒了小花'], clue: '提示：風會不會像人一樣叫人起床？', explain: '答案是「擬人」：把風寫得像人一樣。' },
        { id: 'rh4', sentence: '小溪一路唱著歌往前跑。', answer: '擬人', mark: ['唱著歌'], clue: '提示：小溪會不會像人一樣唱歌？', explain: '答案是「擬人」：把小溪寫得像人一樣。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E03 = d; }
})(this);

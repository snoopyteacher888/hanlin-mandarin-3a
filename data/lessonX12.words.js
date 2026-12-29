/* 六下（康軒）我會自己讀二〈從一場朗讀比賽開始〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者、作者的老師和王冕', '作者和太魯閣的樹蛙', '網球選手', '小王子'], paras: [1, 2], why: '文章寫作者自己、鼓勵她的老師，還有少年王冕。' },
      { id: 'wh-shi', key: '事', options: ['從朗讀比賽和王冕的故事，談找到志趣', '介紹怎麼放牛', '說明朗讀的技巧', '介紹國家公園'], paras: [1, 5], why: '作者從第一次比賽說起，再用王冕的例子，說明要找到志趣、全力以赴。' },
      { id: 'wh-time', key: '時', options: ['從小學二年級到現在', '只有昨天', '只有暑假', '一百年後'], paras: [1, 4], why: '文章從作者小學二年級寫起，一直寫到現在。' },
      { id: 'wh-di', key: '地', options: ['比賽會場、學堂和柳樹下', '太空', '海底', '夜市'], paras: [1, 3], why: '作者在比賽會場上臺，王冕離開學堂，到柳樹下讀書。' },
      { id: 'wh-wu', key: '物', options: ['老師的信任、舊書、荷花', '網球、球拍', '帳篷、睡袋', '戒指、辮子'], paras: [1, 3], why: '作者帶著老師的信任上場，王冕買舊書、看荷花學畫畫。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['「小疵」是小小的缺點，「不足掛齒」是不值得一提。', '找到喜歡的事以後，辛苦還重要嗎？'], why: '興趣和工作結合在一起，再多的辛苦都變成小事，不值得計較。' },
      qj: { think: ['王冕遇到什麼挫折？', '他有沒有放棄？作者想讓讀者學到什麼？'], why: '王冕被迫輟學，卻沒有灰心，還想辦法讀書、學畫。作者用他當例子，告訴我們遇到挫折也不要放棄。' }
    },
    talkChoices: {
      k1: { good: ['我第一次上臺演講時很緊張，後來我深呼吸，想著盡力就好，就順利講完了。', '游泳比賽前我好緊張，教練說不管輸贏都很棒，我聽了就放鬆下來了。'], bad: ['我第一次上臺演講的時候很緊張，手一直發抖，聲音變得好小，臉也紅紅的。', '比賽的時候每個人都會緊張，聽說深呼吸有用，喝一點溫開水也不錯。'], why: '題目要說緊張的事、後來怎麼面對。「臉也紅紅的」沒有說後來怎麼辦；「聽說深呼吸」不是自己的經驗。' },
      k2: { good: ['我學到遇到困難不要灰心，要像王冕一樣想辦法繼續學習。', '我學到換個想法，壞事也可能變成一個很好的機會。'], bad: ['王冕小時候家裡很窮，只好去幫人家放牛，不能到學堂讀書。', '王冕很會畫荷花，他畫的圖好漂亮，大家都喜歡看。'], why: '題目要說學到什麼。「家裡很窮」和「很會畫荷花」只說王冕的事，沒有說自己學到什麼。' }
    },
    hanzi: [
      { id: 'h-託', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['乇', 's', '']] }, char: '託', zhuyin: 'ㄊㄨㄛ', radical: '言', strokes: 10, words: ['寄託', '拜託'], say: '託，拜託的託', cloze: '拜＿', img: 'devote.png', options: ['託', '托', '宅', '詫'], clue: '這個字的左邊是言字旁，右邊是「乇」。', explain: '答案是「託」；「托」的左邊是提手旁，「宅」的上面是寶蓋頭，「詫」的右邊是「宅」。', parts: ['言', '乇'], story: '左邊是說話，右邊的「乇」念起來像這個字。開口請別人幫忙，就是「拜託」。', sentence: '我拜託哥哥幫我修玩具。', build: { layout: 'lr', show: ['？', '乇'], answer: '言', options: ['言', '扌', '宀', '口'], clue: '想一想：請人幫忙要用什麼？左邊放這個部首。' } },
      { id: 'h-遂', combo: { type: '形聲字', pict: '外面是「辶」，表示走路；裡面的「㒸」念起來像這個字。一路走得很順，就是「遂」。' }, char: '遂', zhuyin: 'ㄙㄨㄟˋ', radical: '辵', strokes: 13, words: ['順遂', '未遂'], say: '遂，順遂的遂', cloze: '未＿', img: 'smooth.png', options: ['遂', '逐', '隧', '燧'], clue: '這個字的外面是辶，裡面是「豕」上面多兩點。', explain: '答案是「遂」；「逐」的裡面是「豕」，沒有兩點；「隧」的左邊是耳朵旁，「燧」的左邊是火字旁。', parts: ['辶', '㒸'], story: '一路往前走，沒有被擋住，事情順順利利，就是「順遂」。', sentence: '祝你新的一年一切順遂。' },
      { id: 'h-派', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['𠂢', 's', '']] }, char: '派', zhuyin: 'ㄆㄞˋ', radical: '水', strokes: 9, words: ['指派', '派對'], say: '派，派對的派', cloze: '＿對', img: 'assign.png', options: ['派', '脈', '旅', '流'], clue: '這個字的左邊是三點水，右邊像河水分岔。', explain: '答案是「派」；「脈」的左邊是肉字旁，「旅」的左邊是「方」，「流」的右邊是「㐬」。', parts: ['氵', '𠂢'], story: '河水分成好幾條支流，各自流向不同的地方。把人分出去做事，就是「指派」。', sentence: '老師派我去辦公室拿作業。', build: { layout: 'lr', show: ['？', '𠂢'], answer: '氵', options: ['氵', '月', '方', '扌'], clue: '想一想：分岔流出去的是什麼？左邊放這個部首。' } },
      { id: 'h-勝', combo: { type: '形聲字', pict: '右下是「力」，表示力氣；其他部分念起來像這個字。有力氣、能承擔，就是「勝」。' }, char: '勝', zhuyin: 'ㄕㄥˋ', radical: '力', strokes: 12, words: ['勝任', '勝利'], say: '勝，勝利的勝', cloze: '＿利', img: 'capable.png', options: ['勝', '騰', '藤', '謄'], clue: '這個字的右下角是「力」。', explain: '答案是「勝」；「騰」的下面是「馬」，「藤」的上面是草字頭，「謄」的下面是「言」。', parts: ['月', '龹', '力'], story: '有足夠的力氣，就能把事做好，也能打贏對手，這就是「勝任」和「勝利」。', sentence: '我們班拔河比賽贏得勝利。' },
      { id: 'h-忐', combo: { type: '會意字', pict: '上面是「上」，下面是「心」。心好像往上跳，七上八下，就是這個字。' }, char: '忐', zhuyin: 'ㄊㄢˇ', radical: '心', strokes: 7, words: ['忐忑', '忐忑不安'], say: '忐，忐忑的忐', cloze: '＿忑不安', img: 'nervous.png', options: ['忐', '忑', '志', '忘'], clue: '這個字的上面是「上」，下面是心。', explain: '答案是「忐」；「忑」的上面是「下」，「志」的上面是「士」，「忘」的上面是「亡」。', parts: ['上', '心'], story: '心一下往上跳，一下往下沉，七上八下，這種緊張的感覺就是「忐忑」。', sentence: '等成績公布時，我忐忑不安。' },
      { id: 'h-忑', combo: { type: '會意字', pict: '上面是「下」，下面是「心」。心好像往下沉，七上八下，就是這個字。' }, char: '忑', zhuyin: 'ㄊㄜˋ', radical: '心', strokes: 7, words: ['忐忑', '心情忐忑'], say: '忑，忐忑的忑', cloze: '心情忐＿', img: 'nervous.png', options: ['忑', '忐', '忒', '忘'], clue: '這個字的上面是「下」，下面是心。', explain: '答案是「忑」；「忐」的上面是「上」，「忒」的上面是「弋」，「忘」的上面是「亡」。', parts: ['下', '心'], story: '「忐」是心往上跳，「忑」是心往下沉，兩個字合起來就是緊張不安。', sentence: '上臺前，大家都心情忐忑。' },
      { id: 'h-坎', combo: { layout: 'lr', parts: [['土', 'm', '土地'], ['欠', 's', '']] }, char: '坎', zhuyin: 'ㄎㄢˇ', radical: '土', strokes: 7, words: ['坎坷', '心坎'], say: '坎，心坎的坎', cloze: '心＿', img: 'rough-road.png', options: ['坎', '砍', '炊', '吹'], clue: '這個字的左邊是土字旁，右邊是「欠」。', explain: '答案是「坎」；「砍」的左邊是石字旁，「炊」的左邊是火字旁，「吹」的左邊是口字旁。', parts: ['土', '欠'], story: '左邊是土，右邊的「欠」念起來有點像這個字。地上凹下去的坑，就是「坎」。', sentence: '老師的話說進了我的心坎裡。', build: { layout: 'lr', show: ['？', '欠'], answer: '土', options: ['土', '石', '火', '口'], clue: '想一想：凹下去的坑在哪裡？左邊放這個部首。' } },
      { id: 'h-坷', combo: { layout: 'lr', parts: [['土', 'm', '土地'], ['可', 's', '']] }, char: '坷', zhuyin: 'ㄎㄜˇ', radical: '土', strokes: 8, words: ['坎坷', '坎坷不平'], say: '坷，坎坷的坷', cloze: '坎＿不平', img: 'rough-road.png', options: ['坷', '柯', '何', '珂'], clue: '這個字的左邊是土字旁，右邊是「可」。', explain: '答案是「坷」；「柯」的左邊是木字旁，「何」的左邊是人字旁，「珂」的左邊是玉字旁。', parts: ['土', '可'], story: '左邊是土，右邊的「可」念起來像這個字。路上的土塊高高低低，就是「坎坷」。', sentence: '這條山路坎坷不平，要小心走。', build: { layout: 'lr', show: ['？', '可'], answer: '土', options: ['土', '木', '亻', '王'], clue: '想一想：高高低低的路面是什麼做的？左邊放這個部首。' } },
      { id: 'h-輟', combo: { layout: 'lr', parts: [['車', 'm', '車子'], ['叕', 's', '']] }, char: '輟', zhuyin: 'ㄔㄨㄛˋ', radical: '車', strokes: 15, words: ['輟學', '中輟'], say: '輟，中輟的輟', cloze: '中＿', img: 'drop-out.png', options: ['輟', '綴', '啜', '掇'], clue: '這個字的左邊是車字旁，右邊是「叕」。', explain: '答案是「輟」；「綴」的左邊是糸字旁，「啜」的左邊是口字旁，「掇」的左邊是提手旁。', parts: ['車', '叕'], story: '左邊是車，右邊的「叕」念起來有點像這個字。車子半路停下來，就是「輟」，也指事情停下不做。', sentence: '他因為家裡窮，曾經輟學。', build: { layout: 'lr', show: ['？', '叕'], answer: '車', options: ['車', '糸', '口', '扌'], clue: '想一想：半路停下來的是什麼？左邊放這個部首。' } },
      { id: 'h-潛', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['朁', 's', '']] }, char: '潛', zhuyin: 'ㄑㄧㄢˊ', radical: '水', strokes: 15, words: ['潛能', '潛水'], say: '潛，潛水的潛', cloze: '＿水', img: 'hidden-talent.png', options: ['潛', '替', '僭', '簪'], clue: '這個字的左邊是三點水，右邊是「朁」。', explain: '答案是「潛」；「替」的左邊沒有三點水，「僭」的左邊是人字旁，「簪」的上面是竹字頭。', parts: ['氵', '朁'], story: '左邊是水，右邊的「朁」念起來像這個字。躲到水面下看不見，就是「潛」。', sentence: '爸爸帶我去海邊潛水。', build: { layout: 'lr', show: ['？', '朁'], answer: '氵', options: ['氵', '亻', '⺮', '日'], clue: '想一想：躲在什麼下面看不見？左邊放這個部首。' } },
      { id: 'h-儕', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['齊', 's', '']] }, char: '儕', zhuyin: 'ㄔㄞˊ', radical: '人', strokes: 16, words: ['同儕', '同儕壓力'], say: '儕，同儕的儕', cloze: '同＿壓力', img: 'peers.png', options: ['儕', '齊', '濟', '劑'], clue: '這個字的左邊是人字旁，右邊是「齊」。', explain: '答案是「儕」；「齊」的左邊沒有東西，「濟」的左邊是三點水，「劑」的右邊是立刀旁。', parts: ['亻', '齊'], story: '左邊是人，右邊是「齊」，整整齊齊、差不多的一群人，就是「同儕」。', sentence: '和同儕好好相處很重要。', build: { layout: 'lr', show: ['？', '齊'], answer: '亻', options: ['亻', '氵', '刂', '木'], clue: '想一想：年紀差不多的是什麼？左邊放這個部首。' } },
      { id: 'h-沮', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['且', 's', '']] }, char: '沮', zhuyin: 'ㄐㄩˇ', radical: '水', strokes: 8, words: ['沮喪', '感到沮喪'], say: '沮，沮喪的沮', cloze: '感到＿喪', img: 'upset.png', options: ['沮', '阻', '祖', '組'], clue: '這個字的左邊是三點水，右邊是「且」。', explain: '答案是「沮」；「阻」的左邊是耳朵旁，「祖」的左邊是示字旁，「組」的左邊是糸字旁。', parts: ['氵', '且'], story: '左邊是水，右邊的「且」念起來有點像這個字。心情像被水浸溼了一樣低落，就是「沮喪」。', sentence: '輸了比賽，他感到很沮喪。', build: { layout: 'lr', show: ['？', '且'], answer: '氵', options: ['氵', '阝', '礻', '糸'], clue: '想一想：心情像被什麼浸溼了？左邊放這個部首。' } },
      { id: 'h-騁', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['甹', 's', '']] }, char: '騁', zhuyin: 'ㄔㄥˇ', radical: '馬', strokes: 17, words: ['馳騁', '馳騁沙場'], say: '騁，馳騁的騁', cloze: '馳＿沙場', img: 'gallop.png', options: ['騁', '聘', '娉', '騎'], clue: '這個字的左邊是馬字旁，右邊是「甹」。', explain: '答案是「騁」；「聘」的左邊是耳字旁，「娉」的左邊是女字旁，「騎」的右邊是「奇」。', parts: ['馬', '甹'], story: '左邊是馬，右邊的「甹」念起來有點像這個字。讓馬放開腳步快快跑，就是「馳騁」。', sentence: '騎士騎著駿馬在草原上馳騁。', build: { layout: 'lr', show: ['？', '甹'], answer: '馬', options: ['馬', '耳', '女', '牛'], clue: '想一想：快快奔跑的是什麼動物？左邊放這個部首。' } },
      { id: 'h-衍', combo: { type: '會意字', pict: '外面是「行」，中間是水。水在路上四處流開，越流越廣，就是這個字。' }, char: '衍', zhuyin: 'ㄧㄢˇ', radical: '行', strokes: 9, words: ['衍生', '繁衍'], say: '衍，繁衍的衍', cloze: '繁＿', img: 'branch-out.png', options: ['衍', '術', '街', '行'], clue: '這個字的外面是「行」，中間是三點水。', explain: '答案是「衍」；「術」的中間是「朮」，「街」的中間是兩個土，「行」的中間沒有東西。', parts: ['行', '氵'], story: '水在路上流開，一變二、二變四，越來越多，就是「衍生」和「繁衍」。', sentence: '池塘裡的魚不斷繁衍，越來越多。' },
      { id: 'h-尤', combo: { type: '會意字', pict: '「尢」的右上角多了一點，表示比別人更突出、特別的地方。' }, char: '尤', zhuyin: 'ㄧㄡˊ', radical: '尢', strokes: 4, words: ['無怨無尤', '尤其'], say: '尤，尤其的尤', cloze: '＿其', img: 'no-complain.png', options: ['尤', '九', '尢', '犬'], clue: '這個字像「尢」，右上角多了一點。', explain: '答案是「尤」；「九」沒有那一點，「尢」也沒有那一點，「犬」的下面是「大」。', parts: ['尢', '丶'], story: '多出來的那一點，就是特別的地方，所以「尤其」是特別、更加的意思。', sentence: '我喜歡水果，尤其是芒果。' }
    ],
    vocab: [
      { id: 'v-寄託', cloze: true, clozeOptions: ['寄託', '麻煩', '負擔', '煩惱'], word: '寄託', meaning: '把心思放在某件事上，讓心有依靠。', example: '畫畫是爺爺退休後的＿＿。', img: 'devote.png', options: ['寄託', '順遂', '坎坷', '千方百計'] },
      { id: 'v-順遂', cloze: true, clozeOptions: ['順遂', '失敗', '倒楣', '落空'], word: '順遂', meaning: '事情進行得很平穩，沒有阻礙。', example: '祝你考試＿＿，金榜題名。', img: 'smooth.png', options: ['順遂', '指派', '輟學', '沮喪'] },
      { id: 'v-指派', cloze: true, clozeOptions: ['指派', '拒絕', '忘記', '責罵'], word: '指派', meaning: '安排某人去做某件事。', example: '老師＿＿我當這次活動的小組長。', img: 'assign.png', options: ['指派', '得失心', '執念', '兢兢業業'] },
      { id: 'v-得失心', cloze: true, clozeOptions: ['得失心', '好奇心', '同情心', '愛心'], word: '得失心', meaning: '太在意輸贏、好壞的想法。', example: '他的＿＿＿太重，一輸就哭。', img: 'worry-win.png', options: ['得失心', '勝任', '潛能', '馳騁'] },
      { id: 'v-勝任', cloze: true, clozeOptions: ['勝任', '放棄', '逃避', '拒絕'], word: '勝任', meaning: '有能力把事情做好。', example: '她很細心，一定能＿＿班長的工作。', img: 'capable.png', options: ['勝任', '陣前換將', '灰心喪志', '衍生'] },
      { id: 'v-陣前換將', cloze: true, clozeOptions: ['陣前換將', '按兵不動', '一成不變', '原地踏步'], word: '陣前換將', meaning: '事情快開始時，臨時改派別人上場。', example: '比賽前一天主將受傷，教練只好＿＿＿＿。', img: 'swap-player.png', options: ['陣前換將', '忐忑', '同儕', '無怨無尤'] },
      { id: 'v-忐忑', cloze: true, clozeOptions: ['忐忑', '輕鬆', '平靜', '安穩'], word: '忐忑', meaning: '心裡不安、七上八下。', example: '第一次上臺表演，我的心裡很＿＿。', img: 'nervous.png', options: ['忐忑', '坎坷', '千方百計', '全力以赴'] },
      { id: 'v-坎坷', cloze: true, clozeOptions: ['坎坷', '順利', '快樂', '平坦'], word: '坎坷', meaning: '道路不平，比喻人生遇到很多困難。', example: '他的童年很＿＿，卻沒有放棄夢想。', img: 'rough-road.png', options: ['坎坷', '輟學', '沮喪', '寄託'] },
      { id: 'v-輟學', cloze: true, clozeOptions: ['輟學', '畢業', '入學', '升學'], word: '輟學', meaning: '書還沒念完，就不再去上課。', example: '以前有些孩子因為家裡窮，只好＿＿去工作。', img: 'drop-out.png', options: ['輟學', '執念', '兢兢業業', '順遂'] },
      { id: 'v-執念', cloze: true, clozeOptions: ['執念', '行李', '書包', '零錢'], word: '執念', meaning: '一直放不下的想法。', example: '放下心中的＿＿，心情就輕鬆多了。', img: 'stubborn-thought.png', options: ['執念', '潛能', '馳騁', '指派'] },
      { id: 'v-潛能', cloze: true, clozeOptions: ['潛能', '缺點', '脾氣', '煩惱'], word: '潛能', meaning: '藏在身體裡、還沒發揮出來的本事。', example: '多嘗試新的事，才能發現自己的＿＿。', img: 'hidden-talent.png', options: ['潛能', '灰心喪志', '衍生', '得失心'] },
      { id: 'v-灰心喪志', cloze: true, clozeOptions: ['灰心喪志', '得意忘形', '興高采烈', '精神百倍'], word: '灰心喪志', meaning: '失去勇氣，不想再努力。', example: '失敗一次沒關係，千萬不要＿＿＿＿。', img: 'lose-heart.png', options: ['灰心喪志', '同儕', '無怨無尤', '勝任'] },
      { id: 'v-同儕', cloze: true, clozeOptions: ['同儕', '長輩', '祖先', '老闆'], word: '同儕', meaning: '年紀、身分差不多的夥伴。', example: '他很會照顧＿＿，大家都喜歡他。', img: 'peers.png', options: ['同儕', '千方百計', '全力以赴', '陣前換將'] },
      { id: 'v-千方百計', cloze: true, clozeOptions: ['千方百計', '袖手旁觀', '無所事事', '漫不經心'], word: '千方百計', meaning: '想盡各種辦法。', example: '小貓被困在樹上，大家＿＿＿＿要救牠下來。', img: 'all-ways.png', options: ['千方百計', '沮喪', '寄託', '忐忑'] },
      { id: 'v-沮喪', cloze: true, clozeOptions: ['沮喪', '興奮', '得意', '快樂'], word: '沮喪', meaning: '情緒低落、提不起勁。', example: '考試沒考好，他一整天都很＿＿。', img: 'upset.png', options: ['沮喪', '兢兢業業', '順遂', '坎坷'] },
      { id: 'v-兢兢業業', cloze: true, clozeOptions: ['兢兢業業', '馬馬虎虎', '隨隨便便', '懶懶散散'], word: '兢兢業業', meaning: '做事小心謹慎、認真負責。', example: '警衛伯伯每天＿＿＿＿的守護校園。', img: 'diligent.png', options: ['兢兢業業', '馳騁', '指派', '輟學'] },
      { id: 'v-馳騁', cloze: true, clozeOptions: ['馳騁', '睡覺', '吃草', '躲藏'], word: '馳騁', meaning: '騎馬快跑，比喻自由自在的發揮。', example: '駿馬在草原上自由的＿＿。', img: 'gallop.png', options: ['馳騁', '衍生', '得失心', '執念'] },
      { id: 'v-衍生', cloze: true, clozeOptions: ['衍生', '消失', '結束', '停止'], word: '衍生', meaning: '從原來的事物發展出新的事物。', example: '一個小誤會，＿＿出好多問題。', img: 'branch-out.png', options: ['衍生', '無怨無尤', '勝任', '潛能'] },
      { id: 'v-無怨無尤', cloze: true, clozeOptions: ['無怨無尤', '怨天尤人', '斤斤計較', '怒氣沖沖'], word: '無怨無尤', meaning: '一點也不發牢騷、不責怪別人。', example: '媽媽＿＿＿＿的照顧生病的外婆。', img: 'no-complain.png', options: ['無怨無尤', '全力以赴', '陣前換將', '灰心喪志'] },
      { id: 'v-全力以赴', cloze: true, clozeOptions: ['全力以赴', '三心二意', '半途而廢', '敷衍了事'], word: '全力以赴', meaning: '拿出所有本事去做。', example: '運動會上，選手們都＿＿＿＿。', img: 'all-out.png', options: ['全力以赴', '寄託', '忐忑', '同儕'] }
    ],
    charwords: [
      { id: 'cw-託', char: '託', img: 'cw-ask-help.png', charMeaning: '請別人幫忙。', word: '拜託', meaning: '請人幫忙做事。', example: '我＿＿同學幫我帶作業回家。', options: ['拜託', '未遂', '心情忐忑', '同儕壓力'] },
      { id: 'cw-遂', char: '遂', img: 'cw-wish-fail.png', charMeaning: '順利、成功。', word: '未遂', meaning: '沒有成功、沒有做到。', example: '他的心願＿＿，只好明年再試一次。', options: ['未遂', '派對', '心坎', '感到沮喪'] },
      { id: 'cw-派', char: '派', img: 'cw-party.png', charMeaning: '分出去、安排。', word: '派對', meaning: '大家聚在一起慶祝的聚會。', example: '我的生日＿＿來了好多朋友。', options: ['派對', '勝利', '坎坷不平', '馳騁沙場'] },
      { id: 'cw-勝', char: '勝', img: 'cw-win.png', charMeaning: '贏、能擔得起。', word: '勝利', meaning: '打敗對手、贏得比賽。', example: '我們班拔河得到＿＿。', options: ['勝利', '忐忑不安', '中輟', '繁衍'] },
      { id: 'cw-忐', char: '忐', img: 'cw-nervous-wait.png', charMeaning: '心裡不安。', word: '忐忑不安', meaning: '心裡七上八下，一直很擔心。', example: '等成績公布時，我＿＿＿＿。', options: ['忐忑不安', '心情忐忑', '潛水', '尤其'] },
      { id: 'cw-忑', char: '忑', img: 'cw-heart-beat.png', charMeaning: '心裡不安。', word: '心情忐忑', meaning: '覺得緊張、很擔憂的樣子。', example: '上臺前，大家都＿＿＿＿。', options: ['心情忐忑', '心坎', '同儕壓力', '拜託'] },
      { id: 'cw-坎', char: '坎', img: 'cw-heart.png', charMeaning: '地上凹下去的坑。', word: '心坎', meaning: '胸口最深的地方，比喻真正的感受。', example: '老師的話說進了我的＿＿裡。', options: ['心坎', '坎坷不平', '感到沮喪', '未遂'] },
      { id: 'cw-坷', char: '坷', img: 'cw-bumpy-road.png', charMeaning: '路面高低不平。', word: '坎坷不平', meaning: '路面高高低低，很難走。', example: '這條山路＿＿＿＿，要小心。', options: ['坎坷不平', '中輟', '馳騁沙場', '派對'] },
      { id: 'cw-輟', char: '輟', img: 'cw-back-school.png', charMeaning: '停下來不做。', word: '中輟', meaning: '學業半路停下來。', example: '老師鼓勵＿＿的學生回學校上課。', options: ['中輟', '潛水', '繁衍', '勝利'] },
      { id: 'cw-潛', char: '潛', img: 'cw-diving.png', charMeaning: '藏在水面下。', word: '潛水', meaning: '鑽進海面下游動、看魚。', example: '爸爸帶我去海邊＿＿看珊瑚。', options: ['潛水', '同儕壓力', '尤其', '忐忑不安'] },
      { id: 'cw-儕', char: '儕', img: 'cw-peer-pressure.png', charMeaning: '差不多的一群人。', word: '同儕壓力', meaning: '因為朋友的想法或做法，讓自己覺得有負擔。', example: '大家都買新球鞋，他感到很大的＿＿＿＿。', options: ['同儕壓力', '感到沮喪', '拜託', '心情忐忑'] },
      { id: 'cw-沮', char: '沮', img: 'cw-sad-loss.png', charMeaning: '心情低落。', word: '感到沮喪', meaning: '覺得心情很低落。', example: '輸了比賽，他＿＿＿＿。', options: ['感到沮喪', '馳騁沙場', '未遂', '心坎'] },
      { id: 'cw-騁', char: '騁', img: 'cw-knight.png', charMeaning: '讓馬快快跑。', word: '馳騁沙場', meaning: '騎著馬在戰地上奔跑作戰。', example: '古代的將軍＿＿＿＿，保護國家。', options: ['馳騁沙場', '繁衍', '派對', '坎坷不平'] },
      { id: 'cw-衍', char: '衍', img: 'cw-many-fish.png', charMeaning: '越來越多、散開。', word: '繁衍', meaning: '生出很多後代，越來越多。', example: '池塘裡的魚不斷＿＿，數量變好多。', options: ['繁衍', '尤其', '勝利', '中輟'] },
      { id: 'cw-尤', char: '尤', img: 'cw-love-mango.png', charMeaning: '特別、更加。', word: '尤其', meaning: '特別、更加。', example: '我喜歡水果，＿＿是芒果。', options: ['尤其', '拜託', '忐忑不安', '潛水'] }
    ],
    idioms: [
      { id: 'i-遂心如意', situationImg: 'id-dream-gift.png',
        anim: {
          fix: { a: { bear: ['🧸', 65, 54, 12] }, s: { 3: [['in', 'bear'], ['jump', 'a']] } },
          bg: 'home', a: { a: ['👧', 35, 62, 13], gift: ['🎁', 65, 62, 11], heart: ['💗', 50, 30, 10] },
          s: [['妹妹一直想要一隻小熊玩偶。', [['in', 'a']]],
            ['生日那天，她打開禮物盒。', [['pop', 'gift'], ['shake', 'gift']]],
            ['裡面正是她想要的小熊！', [['pop', 'heart'], ['jump', 'a']]]] },
        idiom: '遂心如意', char: '遂', meaning: '事情完全合乎自己的心意。', example: '祝你新的一年遂心如意，天天開心。', situation: '妹妹一直想要一隻小熊玩偶，生日時真的收到了。',
        fill: { options: ['新年到了，祝大家萬事＿＿＿＿。', '他考試考砸了，覺得很＿＿＿＿。'], clue: '提示：哪一句是說事情很合心意？', explain: '第一句用得對：新年祝福事事合心意。第二句考砸了，一點也不合心意。' } },
      { id: 'i-反敗為勝', situationImg: 'id-comeback.png',
        anim: {
          fix: { a: { goal: ['net', 88, 58, 22] }, at: { b: [62, 62] }, s: { 3: [['mv', 'ball', [88, 64, 1200]], ['jump', 'a'], ['mood', 'b', 'sad']] } },
          bg: 'school', a: { a: ['🧒', 30, 62, 13], b: ['👦', 70, 62, 13], ball: ['⚽', 50, 50, 10], cup: ['🏆', 50, 25, 12] },
          s: [['上半場，我們落後兩分。', [['in', 'a'], ['in', 'b'], ['shake', 'a']]],
            ['下半場，大家努力追分。', [['pop', 'ball'], ['mv', 'ball']]],
            ['最後一刻踢進一球，我們贏了！', [['pop', 'cup'], ['jump', 'a']]]] },
        idiom: '反敗為勝', char: '勝', meaning: '本來快要輸了，最後卻轉過來贏了。', example: '我們在最後一分鐘反敗為勝，大家開心得跳起來。', situation: '足球比賽上半場落後，下半場追上來，最後贏了。',
        fill: { options: ['本來落後很多，沒想到最後＿＿＿＿。', '他一開始就領先，一路＿＿＿＿到最後。'], clue: '提示：哪一句是先落後、後來才贏？', explain: '第一句用得對：先落後再贏回來。第二句一開始就領先，不是反過來贏。' } },
      { id: 'i-美不勝收', situationImg: 'id-flower-sea.png',
        anim: { bg: 'park', a: { a: ['👧', 50, 70, 13], f1: ['🌷', 20, 45, 11], f2: ['🌸', 50, 40, 11], f3: ['🌻', 80, 45, 11] },
          s: [['春天，我們到花園賞花。', [['in', 'a']]],
            ['這裡的花一朵比一朵漂亮。', [['pop', 'f1'], ['pop', 'f2'], ['pop', 'f3']]],
            ['好看的東西太多，眼睛都看不完了。', [['spin', 'a']]]] },
        idiom: '美不勝收', char: '勝', meaning: '好看的東西太多，看都看不完。', example: '春天的花園百花盛開，美不勝收。', situation: '花園裡開滿各種花，每一朵都好漂亮，怎麼看都看不完。',
        fill: { options: ['山上的楓葉紅成一片，＿＿＿＿。', '垃圾堆又臭又亂，真是＿＿＿＿。'], clue: '提示：哪一句是在說風景很美？', explain: '第一句用得對：楓葉美得看不完。第二句的垃圾堆一點也不美。' } },
      { id: 'i-不勝枚舉', situationImg: 'id-many-books.png',
        anim: { bg: 'room', a: { a: ['🧒', 25, 62, 13], b1: ['📚', 55, 50, 11], b2: ['📚', 70, 50, 11], b3: ['📚', 85, 50, 11] },
          s: [['小明想數數看書架上有幾本書。', [['in', 'a']]],
            ['一本、兩本、三本……', [['pop', 'b1'], ['pop', 'b2'], ['pop', 'b3']]],
            ['書太多了，數也數不完！', [['shake', 'a']]]] },
        idiom: '不勝枚舉', char: '勝', meaning: '數量太多，一個一個說也說不完。', example: '臺灣好吃的小吃不勝枚舉。', situation: '書架上的書太多了，一本一本數也數不完。',
        fill: { options: ['老師幫助學生的例子＿＿＿＿。', '教室裡只有一張桌子，真是＿＿＿＿。'], clue: '提示：哪一句是說多到數不完？', explain: '第一句用得對：例子多到說不完。第二句只有一張桌子，一點也不多。' } },
      { id: 'i-敷衍了事', situationImg: 'id-messy-homework.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 84, 58, 14] }, s: { 3: [['out', 'tv'], ['in', 't'], ['shake', 't']] } },
          bg: 'desk', a: { a: ['🧒', 30, 62, 13], book: ['📓', 60, 55, 11], tv: ['📺', 80, 40, 11] },
          s: [['弟弟急著看卡通。', [['in', 'a'], ['pop', 'tv']]],
            ['作業隨便寫一寫，字歪歪扭扭。', [['pop', 'book'], ['wig', 'book']]],
            ['老師看了直搖頭。', [['shake', 'book']]]] },
        idiom: '敷衍了事', char: '衍', meaning: '做事不認真，隨便應付一下就結束。', example: '打掃時不可以敷衍了事，角落也要掃乾淨。', situation: '弟弟急著看卡通，作業隨便亂寫一通就交出去。',
        fill: { options: ['他打掃時＿＿＿＿，地上還有很多垃圾。', '她＿＿＿＿的把每一題都仔細檢查一遍。'], clue: '提示：哪一句是說做事不認真？', explain: '第一句用得對：掃不乾淨，是隨便應付。第二句仔細檢查，非常認真。' } },
      { id: 'i-所託非人', situationImg: 'id-wrong-helper.png',
        anim: {
          fix: { a: { plant: ['🌷', 48, 80, 13], dead: ['🥀', 48, 80, 13] }, s: { 1: [['in', 'a'], ['in', 'b'], ['in', 'plant'], ['bow', 'a']], 2: [['out', 'a'], ['spin', 'b']], 3: [['out', 'plant'], ['in', 'dead'], ['in', 'a'], ['shake', 'a'], ['mood', 'a', 'sad']] } },
          bg: 'park', a: { a: ['👧', 25, 62, 13], b: ['👦', 70, 62, 13], plant: ['🥀', 50, 45, 11] },
          s: [['小美出門旅行，請朋友幫她澆花。', [['in', 'a'], ['in', 'b'], ['bow', 'a']]],
            ['朋友只顧著玩，完全忘了澆水。', [['spin', 'b']]],
            ['小美回來時，花都枯死了。', [['pop', 'plant'], ['shake', 'a']]]] },
        idiom: '所託非人', char: '託', meaning: '把事情交給了不可靠的人。', example: '他把小狗交給粗心的鄰居照顧，真是所託非人。', situation: '小美請朋友幫忙澆花，朋友卻忘了，花都枯死了。',
        fill: { options: ['請他保管鑰匙，他卻弄丟了，真是＿＿＿＿。', '請姊姊幫忙照顧小貓，小貓被照顧得好好的，真是＿＿＿＿。'], clue: '提示：哪一句是說託付的人不可靠？', explain: '第一句用得對：交給他卻弄丟了。第二句小貓被照顧得很好，姊姊很可靠。' } }
    ],
    fix: [
      { id: 'fx-託', char: '託', wrong: '托', sentence: '這件事就拜託你了。', options: ['託', '托', '宅'], clue: '這裡是說請人幫忙，想一想，哪一個字的左邊是言字旁？', explain: '要改成「託」。請人幫忙是「拜託」；「托」是托盤的托。' },
      { id: 'fx-遂', char: '遂', wrong: '逐', sentence: '祝你一切順遂，天天開心。', options: ['遂', '逐', '隧'], clue: '這裡是說很順利，想一想，哪一個字的「豕」上面多了兩點？', explain: '要改成「遂」。很順利是「順遂」；「逐」是追逐的逐。' },
      { id: 'fx-派', char: '派', wrong: '脈', sentence: '老師派我去拿作業本。', options: ['派', '脈', '旅'], clue: '這裡是說安排人做事，想一想，哪一個字的左邊是三點水？', explain: '要改成「派」。安排人做事是「派」；「脈」是山脈的脈。' },
      { id: 'fx-勝', char: '勝', wrong: '騰', sentence: '我們隊伍終於勝利了。', options: ['勝', '騰', '謄'], clue: '這裡是說贏了，想一想，哪一個字的右下角是「力」？', explain: '要改成「勝」。贏了是「勝利」；「騰」是奔騰的騰。' },
      { id: 'fx-忐', char: '忐', wrong: '志', sentence: '比賽前我的心忐忑不安。', options: ['忐', '志', '忘'], clue: '這裡是說心裡七上八下，想一想，哪一個字的上面是「上」？', explain: '要改成「忐」。心裡不安是「忐忑」；「志」是志氣的志。' },
      { id: 'fx-忑', char: '忑', wrong: '忒', sentence: '等待放榜，他心情忐忑。', options: ['忑', '忒', '忘'], clue: '這裡是說心裡七上八下，想一想，哪一個字的上面是「下」？', explain: '要改成「忑」。心裡不安是「忐忑」；「忒」的上面是「弋」。' },
      { id: 'fx-坎', char: '坎', wrong: '砍', sentence: '老師的話說到我的心坎裡。', options: ['坎', '砍', '吹'], clue: '這裡是說內心深處，想一想，哪一個字的左邊是土字旁？', explain: '要改成「坎」。內心深處是「心坎」；「砍」是砍樹的砍。' },
      { id: 'fx-坷', char: '坷', wrong: '柯', sentence: '這條路坎坷難行。', options: ['坷', '柯', '何'], clue: '這裡是說路不平，想一想，哪一個字的左邊是土字旁？', explain: '要改成「坷」。路不平是「坎坷」；「柯」的左邊是木字旁。' },
      { id: 'fx-輟', char: '輟', wrong: '綴', sentence: '他因為家裡窮，曾經輟學。', options: ['輟', '綴', '啜'], clue: '這裡是說停止上學，想一想，哪一個字的左邊是車字旁？', explain: '要改成「輟」。停止上學是「輟學」；「綴」是點綴的綴。' },
      { id: 'fx-潛', char: '潛', wrong: '替', sentence: '每個人都有無限的潛能。', options: ['潛', '替', '僭'], clue: '這裡是說藏著的本事，想一想，哪一個字的左邊是三點水？', explain: '要改成「潛」。藏著的本事是「潛能」；「替」是代替的替。' },
      { id: 'fx-儕', char: '儕', wrong: '齊', sentence: '和同儕好好相處很重要。', options: ['儕', '齊', '濟'], clue: '這裡是說差不多年紀的夥伴，想一想，哪一個字的左邊是人字旁？', explain: '要改成「儕」。差不多年紀的夥伴是「同儕」；「齊」是整齊的齊。' },
      { id: 'fx-沮', char: '沮', wrong: '阻', sentence: '失敗了不要太沮喪。', options: ['沮', '阻', '祖'], clue: '這裡是說心情低落，想一想，哪一個字的左邊是三點水？', explain: '要改成「沮」。心情低落是「沮喪」；「阻」是阻止的阻。' },
      { id: 'fx-騁', char: '騁', wrong: '聘', sentence: '他在想像的世界裡自由馳騁。', options: ['騁', '聘', '娉'], clue: '這裡是說自由的奔跑，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「騁」。自由的奔跑是「馳騁」；「聘」是聘請的聘。' },
      { id: 'fx-衍', char: '衍', wrong: '術', sentence: '一件小事又衍生出好多問題。', options: ['衍', '術', '街'], clue: '這裡是說發展出新的東西，想一想，哪一個字的「行」中間是三點水？', explain: '要改成「衍」。發展出新的東西是「衍生」；「術」是美術的術。' },
      { id: 'fx-尤', char: '尤', wrong: '九', sentence: '我喜歡運動，尤其是游泳。', options: ['尤', '九', '尢'], clue: '這裡是說特別，想一想，哪一個字的右上角有一點？', explain: '要改成「尤」。特別是「尤其」；「九」是數字九。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿付」是把事情交給別人去做。', sentence: '媽媽把小狗＿付給鄰居照顧。', frame: '＿付', options: ['託', '托'], answer: '託', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「託」；「托」是托盤的托，左邊是提手旁。' },
      { id: 's2', meaning: '「＿盤」是用來端東西的盤子。', sentence: '服務生用＿盤端來兩杯果汁。', frame: '＿盤', options: ['托', '託'], answer: '托', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「托」；「託」是託付的託，左邊是言字旁。' },
      { id: 's3', meaning: '「＿坷」是路不平，也比喻人生困難多。', sentence: '他走過＿坷的路，終於成功了。', frame: '＿坷', options: ['坎', '砍'], answer: '坎', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「坎」；「砍」是砍樹的砍，左邊是石字旁。' },
      { id: 's4', meaning: '「＿樹」是用斧頭把樹弄倒。', sentence: '不可以隨便＿樹。', frame: '＿樹', options: ['砍', '坎'], answer: '砍', clue: '提示：這個字的左邊是石字旁。', explain: '答案是「砍」；「坎」是坎坷的坎，左邊是土字旁。' },
      { id: 's5', meaning: '「＿學」是書還沒念完就不去上課。', sentence: '他曾經＿學，後來又回到學校。', frame: '＿學', options: ['輟', '綴'], answer: '輟', clue: '提示：這個字的左邊是車字旁。', explain: '答案是「輟」；「綴」是點綴的綴，左邊是糸字旁。' },
      { id: 's6', meaning: '「點＿」是加上一點東西讓它更好看。', sentence: '蛋糕上用草莓點＿。', frame: '點＿', options: ['綴', '輟'], answer: '綴', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「綴」；「輟」是輟學的輟，左邊是車字旁。' },
      { id: 's7', meaning: '「＿能」是藏著還沒發揮的本事。', sentence: '每個孩子都有無限的＿能。', frame: '＿能', options: ['潛', '替'], answer: '潛', clue: '提示：這個字的左邊是三點水。', explain: '答案是「潛」；「替」是代替的替，下面是「日」。' },
      { id: 's8', meaning: '「代＿」是換別人來做。', sentence: '今天由我代＿生病的同學值日。', frame: '代＿', options: ['替', '潛'], answer: '替', clue: '提示：這個字的下面是「日」。', explain: '答案是「替」；「潛」是潛能的潛，左邊是三點水。' },
      { id: 's9', meaning: '「＿喪」是心情低落。', sentence: '輸了比賽，大家都很＿喪。', frame: '＿喪', options: ['沮', '阻'], answer: '沮', clue: '提示：這個字的左邊是三點水。', explain: '答案是「沮」；「阻」是阻止的阻，左邊是耳朵旁。' },
      { id: 's10', meaning: '「＿止」是攔住不讓做。', sentence: '警察＿止他闖紅燈。', frame: '＿止', options: ['阻', '沮'], answer: '阻', clue: '提示：這個字的左邊是耳朵旁。', explain: '答案是「阻」；「沮」是沮喪的沮，左邊是三點水。' },
      { id: 's11', meaning: '「馳＿」是騎馬快跑。', sentence: '駿馬在草原上馳＿。', frame: '馳＿', options: ['騁', '聘'], answer: '騁', clue: '提示：這個字的左邊是馬字旁。', explain: '答案是「騁」；「聘」是聘請的聘，左邊是耳字旁。' },
      { id: 's12', meaning: '「＿請」是請人來工作。', sentence: '學校＿請了一位新老師。', frame: '＿請', options: ['聘', '騁'], answer: '聘', clue: '提示：這個字的左邊是耳字旁。', explain: '答案是「聘」；「騁」是馳騁的騁，左邊是馬字旁。' }
    ],
    listen: [
      { id: 'l1', text: '有能力把事情做好。', answer: 0, options: [{ text: '勝任', img: 'capable.png' }, { text: '輟學', img: 'drop-out.png' }, { text: '馳騁', img: 'gallop.png' }, { text: '同儕', img: 'peers.png' }] },
      { id: 'l2', text: '心裡不安、七上八下。', answer: 0, options: [{ text: '忐忑', img: 'nervous.png' }, { text: '順遂', img: 'smooth.png' }, { text: '衍生', img: 'branch-out.png' }, { text: '寄託', img: 'devote.png' }] },
      { id: 'l3', text: '道路不平，比喻人生遇到很多困難。', answer: 0, options: [{ text: '坎坷', img: 'rough-road.png' }, { text: '潛能', img: 'hidden-talent.png' }, { text: '指派', img: 'assign.png' }, { text: '沮喪', img: 'upset.png' }] },
      { id: 'l4', text: '書還沒念完，就不再去上課。', answer: 0, options: [{ text: '輟學', img: 'drop-out.png' }, { text: '執念', img: 'stubborn-thought.png' }, { text: '勝任', img: 'capable.png' }, { text: '忐忑', img: 'nervous.png' }] },
      { id: 'l5', text: '藏在身體裡、還沒發揮出來的本事。', answer: 0, options: [{ text: '潛能', img: 'hidden-talent.png' }, { text: '坎坷', img: 'rough-road.png' }, { text: '同儕', img: 'peers.png' }, { text: '馳騁', img: 'gallop.png' }] },
      { id: 'l6', text: '年紀、身分差不多的夥伴。', answer: 0, options: [{ text: '同儕', img: 'peers.png' }, { text: '寄託', img: 'devote.png' }, { text: '沮喪', img: 'upset.png' }, { text: '順遂', img: 'smooth.png' }] },
      { id: 'l7', text: '情緒低落、提不起勁。', answer: 0, options: [{ text: '沮喪', img: 'upset.png' }, { text: '指派', img: 'assign.png' }, { text: '潛能', img: 'hidden-talent.png' }, { text: '衍生', img: 'branch-out.png' }] },
      { id: 'l8', text: '騎馬快跑，比喻自由自在的發揮。', answer: 0, options: [{ text: '馳騁', img: 'gallop.png' }, { text: '忐忑', img: 'nervous.png' }, { text: '輟學', img: 'drop-out.png' }, { text: '執念', img: 'stubborn-thought.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '動作' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＡＢＢ（課文的「兢兢業業」） */
      intro: { example: '兢兢業業的工作', img: 'ph-hard-work.png',
        parts: [{ text: '兢兢業業', role: '樣子' }, { text: '的工作', role: '動作' }],
        explain: '用「ＡＡＢＢ」的詞說出做事的樣子，念起來有節奏，也讓人感覺更用心。' },
      pick: [
        { id: 'ph1', img: 'ph-hard-work.png', before: '警衛伯伯每天', join: '', noun: '的守護校園', ask: '伯伯怎麼守護校園', look: '再看看圖片，伯伯站在校門口，認真看著每一個人。', options: ['兢兢業業', '馬馬虎虎', '吵吵鬧鬧', '慌慌張張'], clue: '提示：做事小心又認真。', explain: '答案是「兢兢業業」，是「兢兢業業的守護校園」。' },
        { id: 'ph2', img: 'ph-neat-write.png', before: '妹妹', join: '', noun: '的寫功課', ask: '妹妹怎麼寫功課', look: '再看看圖片，妹妹坐得直直的，一筆一畫慢慢寫。', options: ['認認真真', '吵吵鬧鬧', '慌慌張張', '馬馬虎虎'], clue: '提示：很用心。', explain: '答案是「認認真真」，是「認認真真的寫功課」。' },
        { id: 'ph3', img: 'ph-noisy-class.png', before: '下課時，同學們', join: '', noun: '的玩遊戲', ask: '同學們怎麼玩', look: '再看看圖片，大家又笑又叫，好熱鬧。', options: ['吵吵鬧鬧', '認認真真', '安安靜靜', '兢兢業業'], clue: '提示：聲音很大、很熱鬧。', explain: '答案是「吵吵鬧鬧」，是「吵吵鬧鬧的玩遊戲」。' },
        { id: 'ph4', img: 'ph-rush.png', before: '快遲到了，哥哥', join: '', noun: '的跑出門', ask: '哥哥怎麼出門', look: '再看看圖片，哥哥一邊穿鞋一邊往外衝，書包還沒拉好。', options: ['慌慌張張', '安安靜靜', '認認真真', '兢兢業業'], clue: '提示：很急、很慌。', explain: '答案是「慌慌張張」，是「慌慌張張的跑出門」。' },
        { id: 'ph5', img: 'ph-careless.png', before: '弟弟', join: '', noun: '的掃地，角落都是灰塵', ask: '弟弟怎麼掃地', look: '再看看圖片，弟弟隨便揮兩下掃把，角落還有垃圾。', options: ['馬馬虎虎', '兢兢業業', '認認真真', '安安靜靜'], clue: '提示：很隨便、不認真。', explain: '答案是「馬馬虎虎」，是「馬馬虎虎的掃地」。' },
        { id: 'ph6', img: 'ph-quiet-library.png', before: '圖書館裡，大家', join: '', noun: '的看書', ask: '大家怎麼看書', look: '再看看圖片，大家低著頭看書，沒有人說話。', options: ['安安靜靜', '吵吵鬧鬧', '慌慌張張', '馬馬虎虎'], clue: '提示：沒有人發出聲音。', explain: '答案是「安安靜靜」，是「安安靜靜的看書」。' }
      ],
      say: [],
      /* 第二個短語：有Ａ有Ｂ（課文的「有輸有贏」） */
      phrase2: {
        intro: { example: '有輸有贏', img: 'pq-win-lose.png',
          parts: [{ text: '有輸', role: '一種情形' }, { text: '有贏', role: '另一種情形' }],
          explain: '用「有Ａ有Ｂ」把兩種相對或相關的情形放在一起說，表示兩樣都有。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-win-lose.png', before: '比賽本來就', join: '', noun: '，盡力就好', ask: '比賽會怎麼樣', look: '再看看圖片，一隊在歡呼，一隊在互相打氣。', options: ['有輸有贏', '有說有笑', '有山有水', '有吃有喝'], clue: '提示：有人輸，也有人贏。', explain: '答案是「有輸有贏」，完整的句子是「比賽本來就有輸有贏，盡力就好」。' },
          { id: 'p2-pq2', img: 'pq-chat-laugh.png', before: '放學路上，我們', join: '', noun: '的走回家', ask: '我們怎麼走回家', look: '再看看圖片，幾個同學邊走邊聊，笑得好開心。', options: ['有說有笑', '有輸有贏', '有吃有喝', '有山有水'], clue: '提示：一邊說話，一邊笑。', explain: '答案是「有說有笑」，完整的句子是「放學路上，我們有說有笑的走回家」。' },
          { id: 'p2-pq3', img: 'pq-mountain-river.png', before: '這個小鎮', join: '', noun: '，風景很美', ask: '小鎮的風景怎麼樣', look: '再看看圖片，小鎮後面是青山，前面有小河。', options: ['有山有水', '有說有笑', '有輸有贏', '有吃有喝'], clue: '提示：有山，也有河。', explain: '答案是「有山有水」，完整的句子是「這個小鎮有山有水，風景很美」。' },
          { id: 'p2-pq4', img: 'pq-picnic.png', before: '野餐墊上', join: '', noun: '，大家都好滿足', ask: '野餐怎麼樣', look: '再看看圖片，墊子上放滿點心和飲料。', options: ['有吃有喝', '有山有水', '有說有笑', '有輸有贏'], clue: '提示：有食物，也有飲料。', explain: '答案是「有吃有喝」，完整的句子是「野餐墊上有吃有喝，大家都好滿足」。' },
          { id: 'p2-pq5', img: 'pq-bitter-sweet.png', before: '人生的滋味', join: '', noun: '，都值得好好品嘗', ask: '人生的滋味怎麼樣', look: '再看看圖片，一邊是苦苦的咖啡，一邊是甜甜的糖果。', options: ['有苦有甜', '有吃有喝', '有山有水', '有說有笑'], clue: '提示：有苦的，也有甜的。', explain: '答案是「有苦有甜」，完整的句子是「人生的滋味有苦有甜，都值得好好品嘗」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-win-lose.png', parts: ['有輸', '有贏'] },
          { id: 'pq2', img: 'pq-chat-laugh.png', parts: ['有說', '有笑'] },
          { id: 'pq3', img: 'pq-mountain-river.png', parts: ['有山', '有水'] },
          { id: 'pq4', img: 'pq-picnic.png', parts: ['有吃', '有喝'] },
          { id: 'pq5', img: 'pq-bitter-sweet.png', parts: ['有苦', '有甜'] }
        ]
      },
      words: [
        { word: '千方百計', meaning: '想盡各種辦法。', img: 'all-ways.png' },
        { word: '灰心喪志', meaning: '失去勇氣，不想再努力。', img: 'lose-heart.png' }
      ],
      choose: [
        { id: 'pw1', word: '千方百計', options: ['為了救出卡在水溝的小貓，大家千方百計想辦法。', '我千方百計的睡了一個午覺。'], clue: '提示：想一想，「千方百計」是不是想盡各種辦法？', explain: '第一句用得對：大家想盡辦法救小貓。睡午覺不需要想盡辦法。' },
        { id: 'pw2', word: '灰心喪志', options: ['他考了第一名，灰心喪志的回家了。', '練習失敗很多次，他還是沒有灰心喪志。'], clue: '提示：想一想，「灰心喪志」是不是遇到挫折後不想努力？', explain: '第二句用得對：失敗了還是不放棄。考第一名不會灰心喪志。' }
      ],
      make: [
        { id: 'pm1', word: '千方百計', clue: '提示：想想看，有什麼事你想盡辦法也要做到？', model: '為了學會騎腳踏車，我千方百計找人教我。' },
        { id: 'pm2', word: '灰心喪志', clue: '提示：想想看，遇到失敗時該怎麼辦？', model: '這次比賽輸了，我不會灰心喪志，下次再努力。' }
      ]
    },
    pattern: [
      { key: 'suiran', id: 'sr', title: '雖然……，但是……', img: 'suiran.png',
        meaning: '「雖然」先說一個情形，「但是」後面說出和前面想的不一樣的結果。',
        examples: ['雖然比賽前很緊張，但是作者還是勇敢的上臺了。'],
        match: [
          { id: 'pt-sr-m1', img: 'pt-rain-run.png', front: '雖然外面下著大雨，', options: ['但是運動員還是繼續練跑。', '但是天上正在下大雨啊。', '但是很像在外面一樣呢。'], clue: '提示：下大雨，卻發生了什麼不一樣的事？', explain: '答案是「但是運動員還是繼續練跑」：說出和前面想的不一樣的事。' },
          { id: 'pt-sr-m2', img: 'pt-small-strong.png', front: '雖然小螞蟻很小，', options: ['但是力氣很大。', '但是是螞蟻。', '但是很小螞蟻。'], clue: '提示：螞蟻很小，卻有什麼厲害的地方？', explain: '答案是「但是力氣很大」：說出不一樣的地方。' },
          { id: 'pt-sr-m3', img: 'pt-tired-finish.png', front: '雖然爬山很累，', options: ['但是山頂的風景好美。', '但是山就是一座山。', '但是很像在爬山。'], clue: '提示：爬山很累，卻有什麼好處？', explain: '答案是「但是山頂的風景好美」：說出不一樣的地方。' }
        ],
        conj: [
          { id: 'pt-sr-c1', full: '雖然題目很難，但是他還是寫完了。', img: 'pt-hard-test.png', sentence: '＿＿題目很難，＿＿他還是寫完了。', options: ['雖然……，但是……', '無論……，都……', '因為……，所以……'], clue: '提示：題目難，他卻寫完了，前後不一樣。數數看有幾個空格。', explain: '答案是「雖然……，但是……」：題目難，他還是寫完了。' },
          { id: 'pt-sr-c2', full: '雖然天氣很冷，但是大家都準時到校。', img: 'pt-cold-school.png', sentence: '＿＿天氣很冷，＿＿大家都準時到校。', options: ['雖然……，但是……', '無論……，都……', '因為……，所以……'], clue: '提示：天氣冷，大家卻都準時到，前後不一樣。數數看有幾個空格。', explain: '答案是「雖然……，但是……」：天冷，大家還是準時。' },
          { id: 'pt-sr-c3', full: '雖然王冕不能上學，但是他從來沒有放棄讀書。', img: 'pt-cow-reading.png', sentence: '＿＿王冕不能上學，＿＿他從來沒有放棄讀書。', options: ['雖然……，但是……', '無論……，都……', '因為……，所以……'], clue: '提示：不能上學，卻沒有放棄讀書，前後不一樣。數數看有幾個空格。', explain: '答案是「雖然……，但是……」：不能上學，還是繼續讀書。' }
        ],
        half: [
          { id: 'pt-sr-h1', front: '雖然這次沒有得名，', clue: '提示：沒得名，卻有什麼收穫？記得要說「但是」。', model: '但是我學到很多經驗。' },
          { id: 'pt-sr-h2', front: '雖然弟弟年紀小，', clue: '提示：弟弟年紀小，卻有什麼厲害的地方？記得要說「但是」。', model: '但是他很會照顧小狗。' }
        ],
        whole: [
          { id: 'pt-sr-w1', clue: '提示：先用「雖然」說一個情形，再用「但是」說不一樣的結果。', model: '雖然練琴很辛苦，但是我很喜歡彈琴。' }
        ] },
      { key: 'wulun', id: 'wl', title: '無論……，都……', img: 'wulun.png',
        meaning: '「無論」後面說出各種不同的情形，「都」後面說結果不會改變。',
        examples: ['無論比賽輸或贏，作者都覺得只要盡力就好。'],
        match: [
          { id: 'pt-wl-m1', img: 'pt-weather-walk.png', front: '無論晴天或雨天，', options: ['爺爺都會去公園散步。', '晴天是一種好天氣。', '無論就是很像雨天。'], clue: '提示：不管什麼天氣，什麼事不會改變？', explain: '答案是「爺爺都會去公園散步」：說出不會改變的事。' },
          { id: 'pt-wl-m2', img: 'pt-share-toys.png', front: '無論誰來我家玩，', options: ['我都會拿出玩具一起分享。', '誰就是來我家的那位客人。', '無論很像是在我家裡一樣。'], clue: '提示：不管誰來，你都會做什麼？', explain: '答案是「我都會拿出玩具一起分享」：說出不會改變的事。' },
          { id: 'pt-wl-m3', img: 'pt-mom-cook.png', front: '無論工作多忙，', options: ['媽媽都會回家煮晚餐。', '工作是一件很忙的事。', '無論就像很忙的工作。'], clue: '提示：不管多忙，媽媽都會做什麼？', explain: '答案是「媽媽都會回家煮晚餐」：說出不會改變的事。' }
        ],
        conj: [
          { id: 'pt-wl-c1', full: '無論遇到什麼困難，他都不會放棄。', img: 'pt-never-give-up.png', sentence: '＿＿遇到什麼困難，他＿不會放棄。', options: ['無論……，都……', '雖然……，但是……', '因為……，所以……'], clue: '提示：不管什麼困難，結果都一樣。數數看有幾個空格。', explain: '答案是「無論……，都……」：不管什麼困難，都不放棄。' },
          { id: 'pt-wl-c2', full: '無論颳風下雨，郵差叔叔都準時送信。', img: 'pt-mailman.png', sentence: '＿＿颳風下雨，郵差叔叔＿準時送信。', options: ['無論……，都……', '雖然……，但是……', '因為……，所以……'], clue: '提示：不管天氣怎樣，結果都一樣。數數看有幾個空格。', explain: '答案是「無論……，都……」：不管颳風下雨，都準時送信。' },
          { id: 'pt-wl-c3', full: '無論開心或難過，好朋友都會陪在我身邊。', img: 'pt-best-friend.png', sentence: '＿＿開心或難過，好朋友＿會陪在我身邊。', options: ['無論……，都……', '雖然……，但是……', '因為……，所以……'], clue: '提示：不管心情怎樣，結果都一樣。數數看有幾個空格。', explain: '答案是「無論……，都……」：不管開心難過，都會陪我。' }
        ],
        half: [
          { id: 'pt-wl-h1', front: '無論功課多難，', clue: '提示：不管多難，你都會怎麼做？記得要說「都」。', model: '我都會認真寫完。' },
          { id: 'pt-wl-h2', front: '無論走到哪裡，', clue: '提示：不管去哪裡，你都會帶著什麼？記得要說「都」。', model: '我都會帶著水壺。' }
        ],
        whole: [
          { id: 'pt-wl-w1', clue: '提示：先用「無論」說各種情形，再用「都」說不變的結果。', model: '無論多晚回家，爸爸都會說故事給我聽。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'quote', name: '引用', meaning: '在文章裡借用別人說過的話、名言或俗語，讓內容更有力量。', example: '課文借用老師說的「不管輸贏，盡力就行」，還引用王冕說的話，讓道理更讓人相信。',
          show: { sentence: '俗話說：「失敗為成功之母。」', mark: ['「失敗為成功之母。」'] },
          yesno: [
            { id: 'rh-qt-y1', sentence: '教練說：「只要努力，就會進步。」', answer: true, mark: ['「只要努力，就會進步。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '是引用：借用了教練說的話。' },
            { id: 'rh-qt-y2', sentence: '我每天都練習投籃。', answer: false, clue: '提示：這句話有沒有借用別人說過的話？', explain: '不是引用：這句話只說自己做的事。' }
          ],
          pick: [
            { id: 'rh-qt-p1', options: ['古人說：「學如逆水行舟，不進則退。」', '學習很重要。'], mark: ['「學如逆水行舟，不進則退。」'], clue: '提示：哪一句借用了古人說的話？', explain: '「學如逆水行舟，不進則退」是借用古人的話。' },
            { id: 'rh-qt-p2', options: ['俗話說：「三人行，必有我師。」', '我有三個好朋友。'], mark: ['「三人行，必有我師。」'], clue: '提示：哪一句借用了大家常說的話？', explain: '「三人行，必有我師」是引用。' },
            { id: 'rh-qt-p3', options: ['媽媽常說：「早睡早起身體好。」', '我今天很早睡。', '早上起床了。'], mark: ['「早睡早起身體好。」'], clue: '提示：哪一句借用了媽媽說過的話？', explain: '「早睡早起身體好」是借用媽媽的話。' },
            { id: 'rh-qt-p4', options: ['愛迪生說：「天才是一分天分加上九十九分努力。」', '愛迪生發明了電燈。', '他很聰明。'], mark: ['「天才是一分天分加上九十九分努力。」'], clue: '提示：哪一句借用了名人說的話？', explain: '借用愛迪生的名言，是引用。' },
            { id: 'rh-qt-p5', options: ['俗話說：「一分耕耘，一分收穫。」', '農夫在田裡工作。', '稻子長大了。', '秋天要收割。'], mark: ['「一分耕耘，一分收穫。」'], clue: '提示：哪一句借用了俗語？', explain: '「一分耕耘，一分收穫」是引用。' },
            { id: 'rh-qt-p6', options: ['老師說：「書是最好的朋友。」', '我喜歡看書。', '圖書館有很多書。', '書包很重。'], mark: ['「書是最好的朋友。」'], clue: '提示：哪一句借用了老師說過的話？', explain: '「書是最好的朋友」是借用老師的話。' }
          ] },
        { key: 'parallel', name: '排比', meaning: '用三個以上樣子很像的句子連著說，讀起來很有力量。', example: '課文連著用三個「因為……」說出教書、寫作、演講帶給作者的收穫，讀起來很有力量。',
          show: { sentence: '因為有你，我不孤單；因為有你，我不害怕；因為有你，我更勇敢。', mark: ['因為有你，我不孤單', '因為有你，我不害怕', '因為有你，我更勇敢'] },
          yesno: [
            { id: 'rh-pa-y1', sentence: '我們一起讀書、一起運動、一起長大。', answer: true, mark: ['一起讀書', '一起運動', '一起長大'], clue: '提示：這句話有沒有三個樣子很像的句子連在一起？', explain: '是排比：三個「一起……」連著說。' },
            { id: 'rh-pa-y2', sentence: '我們一起去讀書。', answer: false, clue: '提示：這句話有沒有三個樣子很像的句子？', explain: '不是排比：只有一件事。' }
          ],
          pick: [
            { id: 'rh-pa-p1', options: ['多看書，多運動，多微笑。', '我喜歡看書。'], mark: ['多看書', '多運動', '多微笑'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「多看書，多運動，多微笑」是排比。' },
            { id: 'rh-pa-p2', options: ['他會唱歌，會跳舞，會畫畫。', '他會唱歌。'], mark: ['會唱歌', '會跳舞', '會畫畫'], clue: '提示：哪一句有三個「會……」？', explain: '「會唱歌，會跳舞，會畫畫」是排比。' },
            { id: 'rh-pa-p3', options: ['努力是種子，堅持是陽光，夢想是花朵。', '我有一個夢想。', '種子發芽了。'], mark: ['努力是種子', '堅持是陽光', '夢想是花朵'], clue: '提示：哪一句有三個「什麼是什麼」？', explain: '「努力是種子，堅持是陽光，夢想是花朵」是排比。' },
            { id: 'rh-pa-p4', options: ['謝謝爸爸，謝謝媽媽，謝謝老師。', '我要說謝謝。', '老師很好。'], mark: ['謝謝爸爸', '謝謝媽媽', '謝謝老師'], clue: '提示：哪一句有三個「謝謝……」？', explain: '「謝謝爸爸，謝謝媽媽，謝謝老師」是排比。' },
            { id: 'rh-pa-p5', options: ['看一看，聽一聽，想一想。', '我在看書。', '他在聽音樂。', '你在想什麼？'], mark: ['看一看', '聽一聽', '想一想'], clue: '提示：哪一句有三個「Ａ一Ａ」？', explain: '「看一看，聽一聽，想一想」是排比。' },
            { id: 'rh-pa-p6', options: ['春天很美，夏天很熱，冬天很冷。', '今天很冷。', '春天到了。', '夏天要去游泳。'], mark: ['春天很美', '夏天很熱', '冬天很冷'], clue: '提示：哪一句有三個「什麼天很怎樣」？', explain: '「春天很美，夏天很熱，冬天很冷」是排比。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '爺爺說：「做人要誠實。」', answer: '引用', mark: ['「做人要誠實。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '答案是「引用」：借用了爺爺說的話。' },
        { id: 'rh2', sentence: '俗話說：「熟能生巧。」', answer: '引用', mark: ['「熟能生巧。」'], clue: '提示：這句話有沒有借用俗語？', explain: '答案是「引用」：借用了大家常說的俗語。' },
        { id: 'rh3', sentence: '他跑得快，跳得高，游得遠。', answer: '排比', mark: ['跑得快', '跳得高', '游得遠'], clue: '提示：這句話有沒有三個樣子很像的句子？', explain: '答案是「排比」：三個「怎樣得怎樣」連著說。' },
        { id: 'rh4', sentence: '有書的地方，就有知識，就有快樂，就有希望。', answer: '排比', mark: ['就有知識', '就有快樂', '就有希望'], clue: '提示：這句話有沒有三個「就有……」？', explain: '答案是「排比」：三個「就有」連著說。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X12 = d; }
})(this);

/* 五下（康軒）第 3 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['「聰明」小車、愛因斯坦', '晏子、齊景公', '孫悟空、如來佛', '小青蛙、海龜'], paras: [1, 5], why: '課文用一輛叫「聰明」的小車和愛因斯坦的故事來說明道理。' },
      { id: 'wh-shi', key: '事', options: ['從小車廣告說明什麼是真正的聰明', '小車得到世界冠軍', '愛因斯坦開車比賽', '大家一起學爬樹'], paras: [3, 6], why: '小車雖然一直輸，卻在都市裡發揮長處，讓人重新想想聰明的意思。' },
      { id: 'wh-time', key: '時', options: ['看廣告、思考聰明是什麼的時候', '中秋節晚上', '春秋時代', '下雪的冬天'], paras: [1, 6], why: '作者從一則廣告開始，帶大家思考聰明是什麼。' },
      { id: 'wh-di', key: '地', options: ['比賽場地、都市的十字路口', '海邊沙灘', '古代朝廷', '動物園'], paras: [2, 3], why: '小車先在比賽場上輸了，最後在都市路口領先。' },
      { id: 'wh-wu', key: '物', options: ['小車、房車、跑車', '月餅、燈籠', '紙條、黑板', '馬、馬房'], paras: [2, 2], why: '廣告裡的小車和白色房車、流線型跑車比賽。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['魚最擅長的是什麼？爬樹還是游泳？', '如果只看會不會爬樹，魚會覺得自己怎麼樣？'], why: '魚很會游泳，卻被拿來比爬樹，當然會以為自己很差。用錯標準，會看不見真正的長處。' },
      qj: { think: ['課文說要怎麼看待自己的長處？', '小車是在哪裡發揮優勢的？'], why: '課文告訴我們要認識自己、善用長處，所以應該把畫畫的本領好好發揮。' }
    },
    talkChoices: {
      k1: { good: ['我很會說故事，可以在班上說故事給同學聽。', '我很有耐心，可以慢慢教弟弟寫功課。'], bad: ['我很想變得很厲害，讓大家都來稱讚我。', '我弟弟很會跑步，每次比賽都拿第一名回家。'], why: '題目要說自己的長處、怎麼發揮。「想變得很厲害」沒有說長處是什麼；「弟弟很會跑」說的是別人。' },
      k2: { good: ['我覺得聰明就是知道自己擅長什麼，並且好好發揮。', '聰明是遇到困難時，能想出適合自己的辦法。'], bad: ['聰明就是每次考試都考一百分，不能錯任何一題。', '我覺得海豚很聰明，因為我在電視看過牠表演。'], why: '課文說聰明是找到自己的優勢。「考一百分」只看分數；「海豚很聰明」沒有說什麼是聰明。' }
    },
    hanzi: [
      { id: 'h-輛', combo: { layout: 'lr', parts: [['車', 'm', '車子'], ['兩', 's', '']] }, char: '輛', zhuyin: 'ㄌㄧㄤˋ', radical: '車', strokes: 15, words: ['輛', '一輛車'], say: '輛，一輛車的輛', cloze: '一＿車', img: 'car-unit.png', options: ['輛', '兩', '倆', '輔'], clue: '這個字的左邊是車字旁，右邊是「兩」。', explain: '答案是「輛」；「兩」的左邊沒有東西，「倆」的左邊是人字旁，「輔」的右邊是「甫」。', parts: ['車', '兩'], story: '左邊是車，右邊的「兩」念起來有點像這個字。古代的車有兩個輪子，計算車子就說「一輛」。', sentence: '停車場停了一輛紅色的車。', build: { layout: 'lr', show: ['？', '兩'], answer: '車', options: ['車', '亻', '木', '金'], clue: '想一想：計算會跑的交通工具，左邊放什麼部首？' } },
      { id: 'h-抵', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['氐', 's', '']] }, char: '抵', zhuyin: 'ㄉㄧˇ', radical: '手', strokes: 8, words: ['抵達', '抵抗'], say: '抵，抵抗的抵', cloze: '＿抗', img: 'arrive.png', options: ['抵', '低', '底', '砥'], clue: '這個字的左邊是提手旁，右邊是「氐」。', explain: '答案是「抵」；「低」的左邊是人字旁，「底」的外面是广字頭，「砥」的左邊是石字旁。', parts: ['扌', '氐'], story: '左邊是提手旁，右邊的「氐」念起來有點像這個字。用手頂住、擋住叫「抵抗」，走到了叫「抵達」。', sentence: '我們一起抵抗強風，把帳篷拉好。', build: { layout: 'lr', show: ['？', '氐'], answer: '扌', options: ['扌', '亻', '石', '木'], clue: '想一想：用手頂住、擋住，左邊放什麼部首？' } },
      { id: 'h-迅', combo: { type: '形聲字', pict: '外面是辶，表示走路；裡面的「卂」像鳥飛得很快，也念起來像這個字。走得飛快，就是「迅」。' }, char: '迅', zhuyin: 'ㄒㄩㄣˋ', radical: '辵', strokes: 7, words: ['迅速', '迅雷'], say: '迅，迅雷的迅', cloze: '＿雷', img: 'fast.png', options: ['迅', '訊', '汛', '巡'], clue: '這個字的外面是辵字旁（辶），裡面是「卂」。', explain: '答案是「迅」；「訊」的左邊是言字旁，「汛」的左邊是三點水，「巡」的裡面是「巛」。', parts: ['辶', '卂'], story: '外面是辶，裡面的「卂」像鳥飛。走得像鳥飛一樣快，就是「迅」。', sentence: '他的動作快得跟迅雷一樣。' },
      { id: 'h-返', combo: { type: '形聲字', pict: '外面是辶，表示走路；裡面的「反」念起來像這個字，也有反過來的意思。往回走，就是「返」。' }, char: '返', zhuyin: 'ㄈㄢˇ', radical: '辵', strokes: 8, words: ['折返', '返回'], say: '返，返回的返', cloze: '＿回', img: 'turn-back.png', options: ['返', '板', '飯', '販'], clue: '這個字的外面是辵字旁（辶），裡面是「反」。', explain: '答案是「返」；「板」的左邊是木字旁，「飯」的左邊是食字旁，「販」的左邊是「貝」。', parts: ['辶', '反'], story: '外面是辶，裡面是「反」。反過來走、往回走，就是「返」。', sentence: '放學後，我們返回家裡。' },
      { id: 'h-率', combo: { type: '象形字', pict: '像一張捕鳥的網，中間是繩子，兩旁是網眼。拉著網繩帶頭走，後來有「帶領」的意思。' }, char: '率', zhuyin: 'ㄕㄨㄞˋ', radical: '玄', strokes: 11, words: ['率先', '率領'], say: '率，率領的率', cloze: '＿領', img: 'lead.png', options: ['率', '卒', '蟀', '摔'], clue: '這個字的中間像「玄」，兩邊各有兩點，下面是「十」。', explain: '答案是「率」；「卒」的上面是「亠」和兩個「人」，「蟀」的左邊是虫字旁，「摔」的左邊是提手旁。', parts: ['亠', '幺', '十'], story: '像一張網，中間有繩子。拉著繩子走在前面，就是「率領」。', sentence: '隊長率領大家走上舞臺。' },
      { id: 'h-梭', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['夋', 's', '']] }, char: '梭', zhuyin: 'ㄙㄨㄛ', radical: '木', strokes: 11, words: ['穿梭', '梭子'], say: '梭，梭子的梭', cloze: '＿子', img: 'weave.png', options: ['梭', '唆', '峻', '酸'], clue: '這個字的左邊是木字旁，右邊是「夋」。', explain: '答案是「梭」；「唆」的左邊是口字旁，「峻」的左邊是山字旁，「酸」的左邊是「酉」。', parts: ['木', '夋'], story: '左邊是木字旁，右邊念起來有點像這個字。織布時來來回回穿線的木頭工具，就是「梭子」。', sentence: '奶奶用梭子織出漂亮的布。', build: { layout: 'lr', show: ['？', '夋'], answer: '木', options: ['木', '口', '山', '扌'], clue: '想一想：織布用的工具是樹做的，左邊放什麼部首？' } },
      { id: 'h-較', combo: { layout: 'lr', parts: [['車', 'm', '車子'], ['交', 's', '']] }, char: '較', zhuyin: 'ㄐㄧㄠˋ', radical: '車', strokes: 13, words: ['較量', '比較'], say: '較，比較的較', cloze: '比＿', img: 'compete.png', options: ['較', '校', '效', '郊'], clue: '這個字的左邊是車字旁，右邊是「交」。', explain: '答案是「較」；「校」的左邊是木字旁，「效」的右邊是「攵」，「郊」的右邊是耳朵旁。', parts: ['車', '交'], story: '左邊是車，右邊的「交」念起來有點像這個字。把兩樣東西放在一起比一比，就是「比較」。', sentence: '老師請我們比較兩種花的不同。', build: { layout: 'lr', show: ['？', '交'], answer: '車', options: ['車', '木', '攵', '阝'], clue: '想一想：這個字本來是說古代馬拉的交通工具上的橫木，左邊放什麼部首？' } },
      { id: 'h-贏', combo: { type: '形聲字', pict: '下面中間是「貝」，貝殼是古時候的錢，表示做生意賺到錢；後來也指比賽得勝。' }, char: '贏', zhuyin: 'ㄧㄥˊ', radical: '貝', strokes: 20, words: ['贏', '贏得'], say: '贏，贏得的贏', cloze: '＿得', img: 'win.png', options: ['贏', '嬴', '羸', '瀛'], clue: '這個字的下面中間是「貝」，表示錢財。', explain: '答案是「贏」；「嬴」的下面中間是「女」，「羸」的下面中間是「羊」，「瀛」的左邊是三點水。', parts: ['亡', '口', '月', '貝', '凡'], story: '上面是亡和口，下面由月、貝、凡排成一排。有錢（貝）賺、比賽得勝，就是「贏」。', sentence: '我們班贏得了拔河比賽。' },
      { id: 'h-逐', combo: { type: '會意字', pict: '外面是辶（走路），裡面是「豕」（豬）。人在後面追著豬跑，就是「逐」。' }, char: '逐', zhuyin: 'ㄓㄨˊ', radical: '辵', strokes: 11, words: ['競逐', '追逐'], say: '逐，追逐的逐', cloze: '追＿', img: 'race.png', options: ['逐', '遂', '豕', '途'], clue: '這個字的外面是辵字旁（辶），裡面是「豕」。', explain: '答案是「逐」；「遂」的裡面多了兩點，「豕」的外面沒有辶，「途」的裡面是「余」。', parts: ['辶', '豕'], story: '外面是辶，裡面是豬。在後面追著豬跑，就是「追逐」。', sentence: '小狗在草地上追逐蝴蝶。' },
      { id: 'h-遭', combo: { type: '形聲字', pict: '外面是辶（走路），裡面的「曹」念起來有點像這個字。走在路上碰到事情，就是「遭」。' }, char: '遭', zhuyin: 'ㄗㄠ', radical: '辵', strokes: 15, words: ['遭遇', '遭殃'], say: '遭，遭殃的遭', cloze: '＿殃', img: 'encounter.png', options: ['遭', '糟', '槽', '曹'], clue: '這個字的外面是辵字旁（辶），裡面是「曹」。', explain: '答案是「遭」；「糟」的左邊是「米」，「槽」的左邊是木字旁，「曹」的外面沒有辶。', parts: ['辶', '曹'], story: '外面是辶，裡面是「曹」。走在路上碰到了麻煩事，就是「遭遇」。', sentence: '颱風過後，很多果園都遭殃了。' },
      { id: 'h-評', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['平', 's', '']] }, char: '評', zhuyin: 'ㄆㄧㄥˊ', radical: '言', strokes: 12, words: ['評斷', '評分'], say: '評，評分的評', cloze: '＿分', img: 'judge.png', options: ['評', '坪', '萍', '砰'], clue: '這個字的左邊是言字旁，右邊是「平」。', explain: '答案是「評」；「坪」的左邊是土字旁，「萍」的上面是草字頭，「砰」的左邊是石字旁。', parts: ['言', '平'], story: '左邊是言字旁，右邊是「平」。公平的說出好壞，就是「評」。', sentence: '老師正在幫作文評分。', build: { layout: 'lr', show: ['？', '平'], answer: '言', options: ['言', '土', '石', '扌'], clue: '想一想：說出好不好的意見要開口，左邊放什麼部首？' } },
      { id: 'h-普', combo: { layout: 'tb', parts: [['並', 's', ''], ['日', 'm', '太陽']] }, char: '普', zhuyin: 'ㄆㄨˇ', radical: '日', strokes: 12, words: ['普通', '普遍'], say: '普，普遍的普', cloze: '＿遍', img: 'ordinary.png', options: ['普', '譜', '晉', '替'], clue: '這個字的上面是「並」，下面是「日」。', explain: '答案是「普」；「譜」的左邊是言字旁，「晉」的上面是兩個「厶」，「替」的上面是兩個「夫」。', parts: ['並', '日'], story: '上面是「並」，下面是日。太陽的光照遍每個地方，就是「普遍」。', sentence: '現在手機已經很普遍了。', build: { layout: 'tb', show: ['並', '？'], answer: '日', options: ['日', '月', '目', '田'], clue: '想一想：陽光照遍大地，下面放什麼部首？' } },
      { id: 'h-價', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['賈', 's', '']] }, char: '價', zhuyin: 'ㄐㄧㄚˋ', radical: '人', strokes: 15, words: ['價值', '價錢'], say: '價，價錢的價', cloze: '＿錢', img: 'value.png', options: ['價', '賈', '買', '慣'], clue: '這個字的左邊是人字旁，右邊是「賈」。', explain: '答案是「價」；「賈」的左邊沒有東西，「買」的上面是「罒」，「慣」的左邊是豎心旁。', parts: ['亻', '賈'], story: '左邊是人，右邊的「賈」是做買賣。人做買賣時談的「多少錢」，就是「價」。', sentence: '這件衣服的價錢很便宜。', build: { layout: 'lr', show: ['？', '賈'], answer: '亻', options: ['亻', '忄', '扌', '彳'], clue: '想一想：商販在談多少錢，左邊放什麼部首？' } },
      { id: 'h-承', combo: { type: '會意字', pict: '像兩隻手往上捧著一個人，表示接受、擔起來。' }, char: '承', zhuyin: 'ㄔㄥˊ', radical: '手', strokes: 8, words: ['承認', '承擔'], say: '承，承擔的承', cloze: '＿擔', img: 'admit.png', options: ['承', '丞', '函', '永'], clue: '這個字中間有三橫，兩邊像一撇一捺展開。', explain: '答案是「承」；「丞」的下面是一橫，「函」的外面是「凵」，「永」沒有三橫。', parts: ['了', '三', '八'], story: '像兩隻手往上捧。把事情接下來、擔起來，就是「承擔」。', sentence: '做錯事要勇敢承擔。' },
      { id: 'h-搏', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['尃', 's', '']] }, char: '搏', zhuyin: 'ㄅㄛˊ', radical: '手', strokes: 13, words: ['奮力一搏', '搏鬥'], say: '搏，搏鬥的搏', cloze: '＿鬥', img: 'fight-hard.png', options: ['搏', '博', '傅', '縛'], clue: '這個字的左邊是提手旁，右邊是「尃」。', explain: '答案是「搏」；「博」的左邊是「十」，「傅」的左邊是人字旁，「縛」的左邊是糸字旁。', parts: ['扌', '尃'], story: '左邊是提手旁，右邊念起來有點像這個字。用雙手和對方打鬥，就是「搏鬥」。', sentence: '漁夫和大魚搏鬥了一整天。', build: { layout: 'lr', show: ['？', '尃'], answer: '扌', options: ['扌', '十', '亻', '糸'], clue: '想一想：用雙手打鬥，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-屢戰屢敗', cloze: true, clozeOptions: ['屢戰屢敗', '百戰百勝', '所向無敵', '戰無不勝'], word: '屢戰屢敗', meaning: '打了很多次仗，每一次都輸。', example: '這支球隊＿＿＿＿，卻從來不放棄。', img: 'lose-again.png', options: ['屢戰屢敗', '普通', '迅速', '承認'] },
      { id: 'v-輛', cloze: true, clozeOptions: ['輛', '條', '隻', '本'], word: '輛', meaning: '計算車子的單位。', example: '路口停著一＿公車。', img: 'car-unit.png', options: ['輛', '價值', '穿梭', '評斷'] },
      { id: 'v-姍姍來遲', cloze: true, clozeOptions: ['姍姍來遲', '準時到達', '提早出門', '飛快趕到'], word: '姍姍來遲', meaning: '慢吞吞的，很晚才到。', example: '大家都到齊了，他才＿＿＿＿。', img: 'late.png', options: ['姍姍來遲', '贏', '競逐', '率先'] },
      { id: 'v-抵達', cloze: true, clozeOptions: ['抵達', '離開', '出發', '迷路'], word: '抵達', meaning: '到了要去的地方。', example: '經過三個小時，我們終於＿＿山頂。', img: 'arrive.png', options: ['抵達', '自怨自艾', '優勢', '輛'] },
      { id: 'v-迅速', cloze: true, clozeOptions: ['迅速', '緩慢', '拖拉', '懶散'], word: '迅速', meaning: '非常快。', example: '聽到鐘聲，同學們＿＿排好隊。', img: 'fast.png', options: ['迅速', '一馬當先', '價值', '遭遇'] },
      { id: 'v-折返', cloze: true, clozeOptions: ['折返', '前進', '停留', '睡覺'], word: '折返', meaning: '走到一半又往回走。', example: '他忘了帶鑰匙，只好＿＿回家。', img: 'turn-back.png', options: ['折返', '較量', '普通', '姍姍來遲'] },
      { id: 'v-率先', cloze: true, clozeOptions: ['率先', '最後', '落後', '跟著'], word: '率先', meaning: '帶頭，第一個做。', example: '班長＿＿舉手，願意幫忙打掃。', img: 'lead.png', options: ['率先', '承認', '屢戰屢敗', '評斷'] },
      { id: 'v-一馬當先', cloze: true, clozeOptions: ['一馬當先', '落在後面', '慢慢吞吞', '原地不動'], word: '一馬當先', meaning: '跑在最前面，帶頭衝出去。', example: '賽跑一開始，他就＿＿＿＿。', img: 'first-place.png', options: ['一馬當先', '奮力一搏', '抵達', '輛'] },
      { id: 'v-穿梭', cloze: true, clozeOptions: ['穿梭', '睡著', '停下', '躲藏'], word: '穿梭', meaning: '來來回回的經過。', example: '小魚在水草間＿＿。', img: 'weave.png', options: ['穿梭', '優勢', '迅速', '價值'] },
      { id: 'v-較量', cloze: true, clozeOptions: ['較量', '睡覺', '吃飯', '聊天'], word: '較量', meaning: '比一比誰的本領強。', example: '兩隊在球場上一決高下，好好＿＿一番。', img: 'compete.png', options: ['較量', '折返', '遭遇', '自怨自艾'] },
      { id: 'v-贏', cloze: true, clozeOptions: ['贏', '輸', '哭', '睡'], word: '贏', meaning: '比賽得到勝利。', example: '我們努力練習，終於＿了這場比賽。', img: 'win.png', options: ['贏', '率先', '普通', '穿梭'] },
      { id: 'v-優勢', cloze: true, clozeOptions: ['優勢', '缺點', '弱點', '毛病'], word: '優勢', meaning: '比別人強的地方。', example: '他個子高，打籃球很有＿＿。', img: 'advantage.png', options: ['優勢', '姍姍來遲', '奮力一搏', '抵達'] },
      { id: 'v-競逐', cloze: true, clozeOptions: ['競逐', '休息', '放棄', '退出'], word: '競逐', meaning: '互相比賽、爭著搶先。', example: '十位選手一起＿＿冠軍。', img: 'race.png', options: ['競逐', '承認', '一馬當先', '輛'] },
      { id: 'v-遭遇', cloze: true, clozeOptions: ['遭遇', '想念', '喜歡', '畫出'], word: '遭遇', meaning: '碰上了，多半是不好的事。', example: '登山隊在半路上＿＿了大雷雨。', img: 'encounter.png', options: ['遭遇', '迅速', '較量', '價值'] },
      { id: 'v-自怨自艾', cloze: true, clozeOptions: ['自怨自艾', '得意洋洋', '興高采烈', '笑容滿面'], word: '自怨自艾', meaning: '一直責怪本身、後悔，難過不已。', example: '輸了比賽不要＿＿＿＿，下次再努力。', img: 'regret.png', options: ['自怨自艾', '贏', '屢戰屢敗', '穿梭'] },
      { id: 'v-評斷', cloze: true, clozeOptions: ['評斷', '睡覺', '洗澡', '唱歌'], word: '評斷', meaning: '看了以後，決定是好是壞。', example: '不要只看外表就＿＿一個人。', img: 'judge.png', options: ['評斷', '優勢', '折返', '率先'] },
      { id: 'v-普通', cloze: true, clozeOptions: ['普通', '特別', '奇怪', '少見'], word: '普通', meaning: '平常、一般。', example: '這只是一件＿＿的白襯衫。', img: 'ordinary.png', options: ['普通', '競逐', '姍姍來遲', '一馬當先'] },
      { id: 'v-價值', cloze: true, clozeOptions: ['價值', '垃圾', '灰塵', '噪音'], word: '價值', meaning: '一件事物有用、重要的程度。', example: '這本舊相簿對奶奶來說很有＿＿。', img: 'value.png', options: ['價值', '遭遇', '抵達', '贏'] },
      { id: 'v-承認', cloze: true, clozeOptions: ['承認', '否認', '隱瞞', '推給別人'], word: '承認', meaning: '老實說出確實有這件事，不抵賴。', example: '弟弟＿＿是他打破了杯子。', img: 'admit.png', options: ['承認', '自怨自艾', '迅速', '輛'] },
      { id: 'v-奮力一搏', cloze: true, clozeOptions: ['奮力一搏', '輕易放棄', '半途而廢', '舉手投降'], word: '奮力一搏', meaning: '用盡所有的勁，拚拚看。', example: '最後一場比賽，大家決定＿＿＿＿。', img: 'fight-hard.png', options: ['奮力一搏', '評斷', '較量', '普通'] }
    ],
    charwords: [
      { id: 'cw-輛', char: '輛', img: 'cw-red-car.png', charMeaning: '計算車子的單位。', word: '一輛車', meaning: '一部車子。', example: '門口停著＿＿＿。', options: ['一輛車', '抵抗', '率領', '價錢'] },
      { id: 'cw-抵', char: '抵', img: 'cw-resist.png', charMeaning: '擋住。', word: '抵抗', meaning: '用力擋住，不讓對方過來。', example: '小鎮的人一起＿＿洪水。', options: ['抵抗', '追逐', '評分', '承擔'] },
      { id: 'cw-迅', char: '迅', img: 'cw-lightning.png', charMeaning: '很快。', word: '迅雷', meaning: '又快又猛的雷。', example: '他的動作快得跟＿＿一樣。', options: ['迅雷', '返回', '梭子', '普遍'] },
      { id: 'cw-返', char: '返', img: 'cw-go-home.png', charMeaning: '往回走。', word: '返回', meaning: '回到原來的地方。', example: '旅行結束，我們搭車＿＿臺北。', options: ['返回', '迅雷', '比較', '遭殃'] },
      { id: 'cw-率', char: '率', img: 'cw-captain.png', charMeaning: '帶頭。', word: '率領', meaning: '帶領大家。', example: '隊長＿＿隊員走進球場。', options: ['率領', '贏得', '搏鬥', '一輛車'] },
      { id: 'cw-梭', char: '梭', img: 'cw-shuttle.png', charMeaning: '織布的工具。', word: '梭子', meaning: '織布時用來牽線、兩頭尖尖的工具。', example: '奶奶拿著＿＿織布。', options: ['梭子', '抵抗', '價錢', '追逐'] },
      { id: 'cw-較', char: '較', img: 'cw-compare.png', charMeaning: '比一比。', word: '比較', meaning: '把兩樣東西放在一起，看看哪裡不同。', example: '我們來＿＿兩顆蘋果哪顆大。', options: ['比較', '率領', '遭殃', '承擔'] },
      { id: 'cw-贏', char: '贏', img: 'cw-trophy.png', charMeaning: '得到勝利。', word: '贏得', meaning: '得到勝利的成果。', example: '他努力練習，＿＿了冠軍。', options: ['贏得', '梭子', '評分', '返回'] },
      { id: 'cw-逐', char: '逐', img: 'cw-chase.png', charMeaning: '追趕。', word: '追逐', meaning: '在後面追著跑。', example: '孩子們在操場上互相＿＿。', options: ['追逐', '比較', '普遍', '迅雷'] },
      { id: 'cw-遭', char: '遭', img: 'cw-damage.png', charMeaning: '碰上壞事。', word: '遭殃', meaning: '受到災害。', example: '颱風來了，果園＿＿了。', options: ['遭殃', '贏得', '一輛車', '搏鬥'] },
      { id: 'cw-評', char: '評', img: 'cw-score.png', charMeaning: '說出好壞。', word: '評分', meaning: '打分數。', example: '評審正在替選手＿＿。', options: ['評分', '追逐', '抵抗', '梭子'] },
      { id: 'cw-普', char: '普', img: 'cw-phones.png', charMeaning: '到處都有。', word: '普遍', meaning: '到處都有，很常見。', example: '現在手機已經很＿＿了。', options: ['普遍', '遭殃', '率領', '價錢'] },
      { id: 'cw-價', char: '價', img: 'cw-price.png', charMeaning: '值多少錢。', word: '價錢', meaning: '買東西要付多少錢。', example: '這本書的＿＿是一百元。', options: ['價錢', '評分', '返回', '贏得'] },
      { id: 'cw-承', char: '承', img: 'cw-responsibility.png', charMeaning: '擔起來。', word: '承擔', meaning: '負起責任。', example: '自己的事要自己＿＿。', options: ['承擔', '普遍', '迅雷', '比較'] },
      { id: 'cw-搏', char: '搏', img: 'cw-wrestle.png', charMeaning: '用力打鬥。', word: '搏鬥', meaning: '雙方用力打鬥。', example: '老漁夫和大魚＿＿了好久。', options: ['搏鬥', '價錢', '一輛車', '抵抗'] }
    ],
    idioms: [
      { id: 'i-流連忘返', situationImg: 'id-beach-fun.png',
        anim: {
          fix: { a: { dad: ['👨', 10, 58, 14], mom: ['👩', 24, 58, 14] }, s: { 2: [['jump', 'kid'], ['jump', 'dad'], ['jump', 'mom'], ['bob', 'ball']] } },
          bg: 'sea', a: { kid: ['🧒', 40, 62, 14], ball: ['🏐', 60, 55, 11], sun: ['🌅', 80, 28, 14] },
          s: [['一家人到海邊玩。', [['in', 'kid'], ['pop', 'ball']]],
            ['他們玩沙、踢水，好開心。', [['jump', 'kid'], ['bob', 'ball']]],
            ['太陽下山了，還捨不得回家。', [['mv', 'sun', 80, 50]]]] },
        idiom: '流連忘返', char: '返', meaning: '玩得太開心，捨不得離開，忘了回家。', example: '遊樂園太好玩了，大家都流連忘返。', situation: '一家人在海邊玩得很開心，太陽下山了還捨不得回家。',
        fill: { options: ['花園裡的花好漂亮，遊客們＿＿＿＿。', '這裡又髒又臭，大家一下子就走了，沒有人＿＿＿＿。'], clue: '提示：哪一句是說玩得開心，捨不得離開？', explain: '第一句用得對：花太美，遊客捨不得走。第二句大家馬上就走了，正好相反。' } },
      { id: 'i-草率了事', situationImg: 'id-careless.png',
        anim: { bg: 'desk', a: { kid: ['🧒', 35, 60, 14], book: ['📒', 60, 62, 12], ball: ['⚽', 85, 62, 11] },
          s: [['他急著想去踢球。', [['in', 'kid'], ['pop', 'ball']]],
            ['作業隨便寫一寫。', [['pop', 'book'], ['shake', 'book']]],
            ['寫完就丟在一邊跑掉了。', [['mv', 'kid', 85, 60]]]] },
        idiom: '草率了事', char: '率', meaning: '做事馬馬虎虎，隨便做完就算了。', example: '寫作業不能草率了事，要認真檢查。', situation: '他急著去玩，作業隨便亂寫，寫完就丟在一邊。',
        fill: { options: ['他打掃時＿＿＿＿，地上還是很髒。', '她仔細檢查每一題，從來不會＿＿＿＿。'], clue: '提示：哪一句是說做事馬馬虎虎？', explain: '第一句用得對：隨便打掃，地還是髒的。第二句她很仔細，正好相反。' } },
      { id: 'i-日月如梭', situationImg: 'id-time-flies.png',
        anim: { bg: 'sky', a: { sun: ['☀️', 25, 32, 14], moon: ['🌙', 75, 32, 13], kid: ['🧑‍🎓', 50, 65, 14] },
          s: [['太陽升起又落下。', [['pop', 'sun'], ['mv', 'sun', 75, 32]]],
            ['月亮出來又躲起來。', [['pop', 'moon'], ['mv', 'moon', 25, 32]]],
            ['一轉眼，小朋友就長大畢業了。', [['in', 'kid'], ['grow', 'kid']]]] },
        idiom: '日月如梭', char: '梭', meaning: '太陽和月亮像織布的梭子一樣來來去去，形容時間過得很快。', example: '日月如梭，轉眼間我們就要畢業了。', situation: '好像昨天才剛入學，一轉眼就要畢業了。',
        fill: { options: ['＿＿＿＿，一年又過去了。', '這一分鐘好像過了一整年，真是＿＿＿＿。'], clue: '提示：哪一句是說時間過得很快？', explain: '第一句用得對：一年很快就過去了。第二句是說時間過得很慢，正好相反。' } },
      { id: 'i-斤斤計較', situationImg: 'id-fussy.png',
        anim: { bg: 'room', a: { kid: ['🧒', 32, 60, 14], kid2: ['👧', 70, 60, 14], cookie: ['🍪', 52, 48, 11] },
          s: [['兩個人在分餅乾。', [['in', 'kid'], ['in', 'kid2'], ['pop', 'cookie']]],
            ['他一塊一塊的數，誰也不能多。', [['shake', 'kid']]],
            ['連一小塊都不肯讓。', [['wig', 'kid2']]]] },
        idiom: '斤斤計較', char: '較', meaning: '連很小的事情都要算得清清楚楚，不肯吃一點虧。', example: '好朋友之間不要斤斤計較。', situation: '分餅乾時，他一直數誰比較多，連一小塊都不肯讓。',
        fill: { options: ['他連一元都要算清楚，真是＿＿＿＿。', '她大方的把玩具分給大家，一點也不＿＿＿＿。'], clue: '提示：哪一句是說小事也要算得很清楚？', explain: '第一句用得對：一元都要算清楚。第二句她很大方，正好相反。' } },
      { id: 'i-隨波逐流', situationImg: 'id-drifting-leaf.png',
        anim: { bg: 'sea', a: { leaf: ['🍃', 20, 55, 12], wave: ['🌊', 50, 70, 16] },
          s: [['一片葉子掉進水裡。', [['pop', 'leaf']]],
            ['水往哪裡流，它就往哪裡漂。', [['pop', 'wave'], ['mv', 'leaf', 55, 55]]],
            ['它自己一點也不能決定。', [['mv', 'leaf', 85, 55], ['spin', 'leaf']]]] },
        idiom: '隨波逐流', char: '逐', meaning: '跟著水波漂流，比喻沒有自己的想法，別人怎麼做就跟著做。', example: '做事要有自己的想法，不要隨波逐流。', situation: '一片葉子掉進水裡，水往哪裡流，它就往哪裡漂。',
        fill: { options: ['別人買什麼他就買什麼，總是＿＿＿＿。', '她有自己的想法，堅持做對的事，不會＿＿＿＿。'], clue: '提示：哪一句是說沒有自己的想法？', explain: '第一句用得對：別人買什麼就跟著買。第二句她有自己的想法，正好相反。' } },
      { id: 'i-討價還價', situationImg: 'id-bargain.png',
        anim: { bg: 'park', a: { mom: ['👩', 30, 60, 14], man: ['🧔', 70, 60, 14], shirt: ['👕', 50, 45, 12] },
          s: [['媽媽看中一件衣服。', [['in', 'mom'], ['pop', 'shirt']]],
            ['她問老闆：「可以便宜一點嗎？」', [['in', 'man'], ['bob', 'mom']]],
            ['說了好久，老闆終於點頭了。', [['bow', 'man']]]] },
        idiom: '討價還價', char: '價', meaning: '買東西時一直商量價錢，希望便宜一點；也比喻談條件。', example: '奶奶在菜市場和老闆討價還價。', situation: '媽媽在夜市看中一件衣服，和老闆說了好久，希望便宜一點。',
        fill: { options: ['在市場買菜時，阿姨和老闆＿＿＿＿，買到了便宜的青菜。', '他看了價錢就馬上付錢，一句話也沒有＿＿＿＿。'], clue: '提示：哪一句是說商量價錢，希望便宜一點？', explain: '第一句用得對：阿姨和老闆商量價錢。第二句他沒有商量就付錢了。' } }
    ],
    fix: [
      { id: 'fx-輛', char: '輛', wrong: '兩', sentence: '路上有一輛救護車開過去。', options: ['輛', '兩', '倆'], clue: '這裡是計算車子的單位，想一想，哪一個字的左邊有車字旁？', explain: '要改成「輛」。計算車子用「輛」；「兩」是數字兩。' },
      { id: 'fx-抵', char: '抵', wrong: '低', sentence: '火車準時抵達車站。', options: ['抵', '低', '底'], clue: '這裡是說到達，想一想，哪一個字的左邊是提手旁？', explain: '要改成「抵」。到達是「抵達」；「低」是高低的低。' },
      { id: 'fx-迅', char: '迅', wrong: '汛', sentence: '消防車迅速趕到火場。', options: ['迅', '汛', '訊'], clue: '這裡是說很快，想一想，哪一個字的外面是辶？', explain: '要改成「迅」。很快是「迅速」；「汛」是防汛的汛。' },
      { id: 'fx-返', char: '返', wrong: '板', sentence: '旅行結束，我們返回臺北。', options: ['返', '板', '飯'], clue: '這裡是說往回走，想一想，哪一個字的外面是辶？', explain: '要改成「返」。往回走是「返回」；「板」是木板的板。' },
      { id: 'fx-率', char: '率', wrong: '摔', sentence: '他做事很輕率，常常出錯。', options: ['率', '摔', '卒'], clue: '這裡是說不仔細，想一想，哪一個字的中間像「玄」？', explain: '要改成「率」。做事不仔細是「輕率」；「摔」是摔倒的摔。' },
      { id: 'fx-梭', char: '梭', wrong: '唆', sentence: '小魚在水草間穿梭。', options: ['梭', '唆', '酸'], clue: '這裡是說來來回回游，想一想，哪一個字的左邊是木字旁？', explain: '要改成「梭」。來來回回的經過是「穿梭」；「唆」是教唆的唆。' },
      { id: 'fx-較', char: '較', wrong: '校', sentence: '這兩件衣服，紅色的較便宜。', options: ['較', '校', '效'], clue: '這裡是說比起來，想一想，哪一個字的左邊是車字旁？', explain: '要改成「較」。比起來是「較」；「校」是學校的校。' },
      { id: 'fx-贏', char: '贏', wrong: '嬴', sentence: '我們終於打贏了這場比賽。', options: ['贏', '嬴', '羸'], clue: '這裡是說得到勝利，想一想，哪一個字的下面中間是「貝」？', explain: '要改成「贏」。得到勝利是「贏」；「嬴」是一個姓氏，下面中間是「女」。' },
      { id: 'fx-逐', char: '逐', wrong: '遂', sentence: '天黑了，路燈逐一亮起來。', options: ['逐', '遂', '途'], clue: '這裡是說一個接一個，想一想，哪一個字的裡面是「豕」，上面沒有兩點？', explain: '要改成「逐」。一個接一個是「逐一」；「遂」是順遂的遂。' },
      { id: 'fx-遭', char: '遭', wrong: '糟', sentence: '小鳥的巢遭到破壞。', options: ['遭', '糟', '槽'], clue: '這裡是說碰上壞事，想一想，哪一個字的外面是辶？', explain: '要改成「遭」。碰上壞事是「遭到」；「糟」是糟糕的糟。' },
      { id: 'fx-評', char: '評', wrong: '坪', sentence: '這部電影得到很好的評語。', options: ['評', '坪', '萍'], clue: '這裡是說好壞的看法，想一想，哪一個字的左邊是言字旁？', explain: '要改成「評」。對好壞的看法是「評語」；「坪」是草坪的坪。' },
      { id: 'fx-普', char: '普', wrong: '譜', sentence: '他只是一個普通的小學生。', options: ['普', '譜', '晉'], clue: '這裡是說平常，想一想，哪一個字的上面是「並」，左邊沒有言字旁？', explain: '要改成「普」。平常是「普通」；「譜」是樂譜的譜。' },
      { id: 'fx-價', char: '價', wrong: '賈', sentence: '這家店的東西價格很公道。', options: ['價', '賈', '買'], clue: '這裡是說東西值多少錢，想一想，哪一個字的左邊是人字旁？', explain: '要改成「價」。東西值多少錢是「價格」；「賈」是一個姓。' },
      { id: 'fx-承', char: '承', wrong: '丞', sentence: '他勇敢的承認自己的錯。', options: ['承', '丞', '永'], clue: '這裡是說說出自己做的事，想一想，哪一個字的中間有三橫？', explain: '要改成「承」。說出自己做的事是「承認」；「丞」是古代官名的丞。' },
      { id: 'fx-搏', char: '搏', wrong: '博', sentence: '他使出全力，和對手拚搏到最後。', options: ['搏', '博', '傅'], clue: '這裡是說用力拚，想一想，哪一個字的左邊是提手旁？', explain: '要改成「搏」。用力拚是「拚搏」；「博」是博士的博。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿達」是到了要去的地方。', sentence: '火車＿達終點。', frame: '＿達', options: ['抵', '低'], answer: '抵', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「抵」；「低」是高低的低，左邊是人字旁。' },
      { id: 's2', meaning: '「高＿」是高和矮。', sentence: '這兩棵樹高＿不同。', frame: '高＿', options: ['低', '抵'], answer: '低', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「低」；「抵」是抵達的抵，左邊是提手旁。' },
      { id: 's3', meaning: '「＿回」是回到原來的地方。', sentence: '我們準時＿回學校。', frame: '＿回', options: ['返', '板'], answer: '返', clue: '提示：這個字的外面是辶。', explain: '答案是「返」；「板」是木板的板，左邊是木字旁。' },
      { id: 's4', meaning: '「木＿」是木頭做的平平的片。', sentence: '工人搬來一塊木＿。', frame: '木＿', options: ['板', '返'], answer: '板', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「板」；「返」是返回的返，外面是辶。' },
      { id: 's5', meaning: '「比＿」是看看兩樣東西哪裡不同。', sentence: '我們來比＿兩個答案。', frame: '比＿', options: ['較', '校'], answer: '較', clue: '提示：這個字的左邊是車字旁。', explain: '答案是「較」；「校」是學校的校，左邊是木字旁。' },
      { id: 's6', meaning: '「學＿」是上課讀書的地方。', sentence: '我每天走路去學＿。', frame: '學＿', options: ['校', '較'], answer: '校', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「校」；「較」是比較的較，左邊是車字旁。' },
      { id: 's7', meaning: '「＿遇」是碰上了。', sentence: '他在路上＿遇了大雨。', frame: '＿遇', options: ['遭', '糟'], answer: '遭', clue: '提示：這個字的外面是辶。', explain: '答案是「遭」；「糟」是糟糕的糟，左邊是「米」。' },
      { id: 's8', meaning: '「＿糕」是事情變壞了。', sentence: '＿糕！我忘了帶便當。', frame: '＿糕', options: ['糟', '遭'], answer: '糟', clue: '提示：這個字的左邊是「米」。', explain: '答案是「糟」；「遭」是遭遇的遭，外面是辶。' },
      { id: 's9', meaning: '「＿分」是打分數。', sentence: '老師正在＿分。', frame: '＿分', options: ['評', '坪'], answer: '評', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「評」；「坪」是草坪的坪，左邊是土字旁。' },
      { id: 's10', meaning: '「草＿」是長滿草的平地。', sentence: '小狗在草＿上打滾。', frame: '草＿', options: ['坪', '評'], answer: '坪', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「坪」；「評」是評分的評，左邊是言字旁。' },
      { id: 's11', meaning: '「＿鬥」是雙方用力打鬥。', sentence: '兩隻公雞在＿鬥。', frame: '＿鬥', options: ['搏', '博'], answer: '搏', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「搏」；「博」是博士的博，左邊是「十」。' },
      { id: 's12', meaning: '「＿士」是大學裡最高的學位。', sentence: '阿姨是一位＿士。', frame: '＿士', options: ['博', '搏'], answer: '博', clue: '提示：這個字的左邊是「十」。', explain: '答案是「博」；「搏」是搏鬥的搏，左邊是提手旁。' }
    ],
    listen: [
      { id: 'l1', text: '打了很多次仗，每一次都輸。', answer: 0, options: [{ text: '屢戰屢敗', img: 'lose-again.png' }, { text: '一馬當先', img: 'first-place.png' }, { text: '奮力一搏', img: 'fight-hard.png' }, { text: '贏', img: 'win.png' }] },
      { id: 'l2', text: '慢吞吞的，很晚才到。', answer: 0, options: [{ text: '姍姍來遲', img: 'late.png' }, { text: '迅速', img: 'fast.png' }, { text: '率先', img: 'lead.png' }, { text: '抵達', img: 'arrive.png' }] },
      { id: 'l3', text: '走到一半又往回走。', answer: 0, options: [{ text: '折返', img: 'turn-back.png' }, { text: '穿梭', img: 'weave.png' }, { text: '競逐', img: 'race.png' }, { text: '輛', img: 'car-unit.png' }] },
      { id: 'l4', text: '跑在最前面，帶頭衝出去。', answer: 0, options: [{ text: '一馬當先', img: 'first-place.png' }, { text: '姍姍來遲', img: 'late.png' }, { text: '自怨自艾', img: 'regret.png' }, { text: '屢戰屢敗', img: 'lose-again.png' }] },
      { id: 'l5', text: '來來回回的經過。', answer: 0, options: [{ text: '穿梭', img: 'weave.png' }, { text: '承認', img: 'admit.png' }, { text: '評斷', img: 'judge.png' }, { text: '優勢', img: 'advantage.png' }] },
      { id: 'l6', text: '比別人強的地方。', answer: 0, options: [{ text: '優勢', img: 'advantage.png' }, { text: '普通', img: 'ordinary.png' }, { text: '遭遇', img: 'encounter.png' }, { text: '折返', img: 'turn-back.png' }] },
      { id: 'l7', text: '平常、一般。', answer: 0, options: [{ text: '普通', img: 'ordinary.png' }, { text: '價值', img: 'value.png' }, { text: '較量', img: 'compete.png' }, { text: '迅速', img: 'fast.png' }] },
      { id: 'l8', text: '用盡所有的勁，拚拚看。', answer: 0, options: [{ text: '奮力一搏', img: 'fight-hard.png' }, { text: '自怨自艾', img: 'regret.png' }, { text: '姍姍來遲', img: 'late.png' }, { text: '承認', img: 'admit.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '前半', noun: '後半' },
      pickName: '看圖選一選', pickSay: '看圖，選出前半個詞，說說看。',
      /* 短語一：自＿自＿（課文的「自怨自艾」） */
      intro: { example: '自怨自艾', img: 'ph-regret.png',
        parts: [{ text: '自怨', role: '自＋一個字' }, { text: '自艾', role: '自＋一個字' }],
        explain: '用兩個「自」各接一個字，表示自己對自己做的事。' },
      pick: [
        { id: 'ph1', img: 'ph-regret.png', before: '', join: '', noun: '自艾', ask: '自什麼自艾', look: '再看看圖片，他輸了比賽，一直怪自己。', options: ['自怨', '自言', '自由', '自作'], clue: '提示：一直責怪自己。', explain: '答案是「自怨」，是「自怨自艾」。' },
        { id: 'ph2', img: 'ph-talk-self.png', before: '', join: '', noun: '自語', ask: '自什麼自語', look: '再看看圖片，他一個人對著自己說話。', options: ['自言', '自怨', '自由', '自作'], clue: '提示：自己跟自己說話。', explain: '答案是「自言」，是「自言自語」。' },
        { id: 'ph3', img: 'ph-free-bird.png', before: '', join: '', noun: '自在', ask: '自什麼自在', look: '再看看圖片，小鳥在天空飛來飛去，好輕鬆。', options: ['自由', '自言', '自怨', '自給'], clue: '提示：沒有被關起來，想去哪就去哪。', explain: '答案是「自由」，是「自由自在」。' },
        { id: 'ph4', img: 'ph-tummy-ache.png', before: '', join: '', noun: '自受', ask: '自什麼自受', look: '再看看圖片，他偷吃太多糖，結果肚子痛。', options: ['自作', '自由', '自言', '自怨'], clue: '提示：自己做的事，自己承受結果。', explain: '答案是「自作」，是「自作自受」。' },
        { id: 'ph5', img: 'ph-farm-family.png', before: '', join: '', noun: '自足', ask: '自什麼自足', look: '再看看圖片，一家人自己種菜、養雞，不用去買。', options: ['自給', '自作', '自由', '自言'], clue: '提示：需要的東西自己供給。', explain: '答案是「自給」，是「自給自足」。' },
        { id: 'ph6', img: 'ph-brag.png', before: '', join: '', noun: '自擂', ask: '自什麼自擂', look: '再看看圖片，他一直誇自己有多厲害。', options: ['自吹', '自給', '自作', '自怨'], clue: '提示：自己吹捧自己。', explain: '答案是「自吹」，是「自吹自擂」。' }
      ],
      say: [],
      /* 第二個短語：一＋量詞＋什麼（課文的「一輛小車」、「一則廣告」） */
      phrase2: {
        intro: { example: '一輛小車', img: 'pq-small-car.png',
          parts: [{ text: '一輛', role: '一＋量詞' }, { text: '小車', role: '什麼' }],
          explain: '數東西時，「一」的後面要接適合的量詞，再說是什麼。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-small-car.png', before: '', join: '', noun: '小車', ask: '一什麼小車', look: '再看看圖片，路上開來一部小小的車。', options: ['一輛', '一條', '一則', '一行'], clue: '提示：計算車子用哪個量詞？', explain: '答案是「一輛」，完整的短語是「一輛小車」。' },
          { id: 'p2-pq2', img: 'pq-ad.png', before: '', join: '', noun: '廣告', ask: '一什麼廣告', look: '再看看圖片，電視上正在播廣告。', options: ['一則', '一輛', '一條', '一行'], clue: '提示：計算新聞、廣告用哪個量詞？', explain: '答案是「一則」，完整的短語是「一則廣告」。' },
          { id: 'p2-pq3', img: 'pq-fish.png', before: '', join: '', noun: '魚', ask: '一什麼魚', look: '再看看圖片，水裡游著一隻長長的魚。', options: ['一條', '一輛', '一則', '一行'], clue: '提示：計算長長的魚用哪個量詞？', explain: '答案是「一條」，完整的短語是「一條魚」。' },
          { id: 'p2-pq4', img: 'pq-subtitle.png', before: '', join: '', noun: '字', ask: '一什麼字', look: '再看看圖片，螢幕下方出現排成一排的字。', options: ['一行', '一條', '一輛', '一則'], clue: '提示：排成一排的字用哪個量詞？', explain: '答案是「一行」，完整的短語是「一行字」。' },
          { id: 'p2-pq5', img: 'pq-tree.png', before: '', join: '', noun: '大樹', ask: '一什麼大樹', look: '再看看圖片，公園裡長著一株高高的樹。', options: ['一棵', '一輛', '一則', '一行'], clue: '提示：計算樹用哪個量詞？', explain: '答案是「一棵」，完整的短語是「一棵大樹」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-small-car.png', parts: ['一輛', '小車'] },
          { id: 'pq2', img: 'pq-ad.png', parts: ['一則', '廣告'] },
          { id: 'pq3', img: 'pq-fish.png', parts: ['一條', '魚'] },
          { id: 'pq4', img: 'pq-subtitle.png', parts: ['一行', '字'] },
          { id: 'pq5', img: 'pq-tree.png', parts: ['一棵', '大樹'] }
        ]
      },
      words: [
        { word: '天才', meaning: '生下來就特別聰明、很有本領的人。', img: 'genius.png' },
        { word: '長處', meaning: '做得特別好的地方。', img: 'strength.png' }
      ],
      choose: [
        { id: 'pw1', word: '天才', options: ['他是畫畫的天才，五歲就會畫肖像。', '我把天才裝進便當盒。'], clue: '提示：想一想，「天才」是不是很有本領的人？', explain: '第一句用得對：五歲就很會畫畫。天才不能裝進便當盒。' },
        { id: 'pw2', word: '長處', options: ['每個人都有自己的長處。', '我的長處掉進水溝了。'], clue: '提示：想一想，「長處」是不是做得特別好的地方？', explain: '第一句用得對：每個人都有擅長的事。長處不會掉進水溝。' }
      ],
      make: [
        { id: 'pm1', word: '天才', clue: '提示：想想看，你覺得誰是某方面的天才？', model: '我的表哥是數學天才，很難的題目都會算。' },
        { id: 'pm2', word: '長處', clue: '提示：想想看，你的長處是什麼？', model: '我的長處是很有耐心，願意聽別人說話。' }
      ]
    },
    pattern: [
      { key: 'zhisuoyi', id: 'zs', title: '……之所以……，是因為……', img: 'zhisuoyi.png',
        meaning: '先說出一個結果，再用「是因為」說出原因。',
        examples: ['他之所以考得好，是因為每天認真複習。'],
        match: [
          { id: 'pt-zs-m1', img: 'pt-runner.png', front: '哥哥之所以跑得快，', options: ['是因為他每天練習跑步。', '是因為他喜歡吃冰。', '是因為他住在月亮上。'], clue: '提示：跑得快的原因是什麼？', explain: '答案是「是因為他每天練習跑步」：說出原因。' },
          { id: 'pt-zs-m2', img: 'pt-green-plant.png', front: '這盆花之所以長得好，', options: ['是因為奶奶天天澆水。', '是因為它會唱歌。', '是因為花盆是圓的。'], clue: '提示：花長得好的原因是什麼？', explain: '答案是「是因為奶奶天天澆水」：說出原因。' },
          { id: 'pt-zs-m3', img: 'pt-book-lover.png', front: '她之所以懂得很多，', options: ['是因為她很愛看書。', '是因為她很愛睡覺。', '是因為她的頭髮很長。'], clue: '提示：懂得很多的原因是什麼？', explain: '答案是「是因為她很愛看書」：說出原因。' }
        ],
        conj: [
          { id: 'pt-zs-c1', full: '小明之所以遲到，是因為鬧鐘沒響。', img: 'pt-late-boy.png', sentence: '小明＿＿＿遲到，＿＿＿鬧鐘沒響。', options: ['之所以……是因為……', '只要……都……', '……竟然……'], clue: '提示：先說結果，再說原因。數數看有幾個空格。', explain: '答案是「之所以……是因為……」：遲到的原因是鬧鐘沒響。' },
          { id: 'pt-zs-c2', full: '這座公園之所以乾淨，是因為大家不亂丟垃圾。', img: 'pt-clean-park.png', sentence: '這座公園＿＿＿乾淨，＿＿＿大家不亂丟垃圾。', options: ['之所以……是因為……', '只要……都……', '……竟然……'], clue: '提示：先說結果，再說原因。數數看有幾個空格。', explain: '答案是「之所以……是因為……」：公園乾淨的原因是大家不亂丟垃圾。' },
          { id: 'pt-zs-c3', full: '他之所以感冒，是因為淋了雨。', img: 'pt-rain-cold.png', sentence: '他＿＿＿感冒，＿＿＿淋了雨。', options: ['之所以……是因為……', '只要……都……', '……竟然……'], clue: '提示：先說結果，再說原因。數數看有幾個空格。', explain: '答案是「之所以……是因為……」：感冒的原因是淋了雨。' }
        ],
        half: [
          { id: 'pt-zs-h1', front: '我之所以喜歡上學，', clue: '提示：喜歡上學的原因是什麼？記得要說「是因為」。', model: '是因為學校有很多好朋友。' },
          { id: 'pt-zs-h2', front: '小狗之所以搖尾巴，', clue: '提示：小狗搖尾巴的原因是什麼？記得要說「是因為」。', model: '是因為看到主人回來很開心。' }
        ],
        whole: [
          { id: 'pt-zs-w1', clue: '提示：先用「之所以」說一個結果，再用「是因為」說出原因。', model: '弟弟之所以哭了，是因為他的冰淇淋掉到地上。' }
        ] },
      { key: 'zhiyaodou', id: 'zd', title: '只要……，……都……', img: 'zhiyaodou.png',
        meaning: '「只要」說出一個條件，後面用「都」說出不管是誰，都會有的結果。',
        examples: ['只要認真練習，每個人都能進步。'],
        match: [
          { id: 'pt-zd-m1', img: 'pt-recycle.png', front: '只要大家做好資源回收，', options: ['到處都會變得更乾淨。', '地球都會變成方的。', '垃圾都會唱歌。'], clue: '提示：做好回收，環境會怎麼樣？', explain: '答案是「到處都會變得更乾淨」：說出會有的結果。' },
          { id: 'pt-zd-m2', img: 'pt-smile-friends.png', front: '只要你面帶微笑，', options: ['大家都會喜歡和你說話。', '大家都會變成小鳥飛走。', '天空就會下起大雪來。'], clue: '提示：常常微笑，別人會怎麼樣？', explain: '答案是「大家都會喜歡和你說話」：說出會有的結果。' },
          { id: 'pt-zd-m3', img: 'pt-swim-lesson.png', front: '只要每天練習，', options: ['大家都能學會游泳。', '大家都會飛上天。', '游泳池都會變大。'], clue: '提示：每天練習，會有什麼結果？', explain: '答案是「大家都能學會游泳」：說出會有的結果。' }
        ],
        conj: [
          { id: 'pt-zd-c1', full: '只要按時吃飯，大家都會長得健康。', img: 'pt-healthy-meal.png', sentence: '＿＿按時吃飯，大家＿會長得健康。', options: ['只要……都……', '之所以……是因為……', '……竟然……'], clue: '提示：前面是條件，後面說大家都會有的結果。數數看有幾個空格。', explain: '答案是「只要……都……」：按時吃飯，大家都健康。' },
          { id: 'pt-zd-c2', full: '只要放暑假，我們都會去爺爺家。', img: 'pt-grandpa-house.png', sentence: '＿＿放暑假，我們＿會去爺爺家。', options: ['只要……都……', '之所以……是因為……', '……竟然……'], clue: '提示：前面是條件，後面說每次都會有的結果。數數看有幾個空格。', explain: '答案是「只要……都……」：每次放暑假都去爺爺家。' },
          { id: 'pt-zd-c3', full: '只要天氣好，公園裡都是散步的人。', img: 'pt-sunny-park.png', sentence: '＿＿天氣好，公園裡＿是散步的人。', options: ['只要……都……', '之所以……是因為……', '……竟然……'], clue: '提示：前面是條件，後面說會有的結果。數數看有幾個空格。', explain: '答案是「只要……都……」：天氣好，到處都是散步的人。' }
        ],
        half: [
          { id: 'pt-zd-h1', front: '只要願意幫助別人，', clue: '提示：幫助別人，大家會怎麼樣？記得要說「都」。', model: '大家都會喜歡你。' },
          { id: 'pt-zd-h2', front: '只要找到自己的長處，', clue: '提示：找到長處，會有什麼結果？記得要說「都」。', model: '每個人都能發光發亮。' }
        ],
        whole: [
          { id: 'pt-zd-w1', clue: '提示：先用「只要」說條件，再用「都」說大家都會有的結果。', model: '只要下課鐘一響，同學們都會跑去操場玩。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'quote', name: '引用', meaning: '在文章裡借用別人說過的話、名言或俗語，讓內容更有力量。', example: '課文借用一句名言：不能用爬樹的本領來看一條魚，說明每個人都有自己的長處。',
          show: { sentence: '古人說：「天生我材必有用。」', mark: ['「天生我材必有用。」'] },
          yesno: [
            { id: 'rh-qt-y1', sentence: '老師說：「行行出狀元。」', answer: true, mark: ['「行行出狀元。」'], clue: '提示：這句話有沒有借用別人常說的話？', explain: '是引用：借用了大家常說的俗語。' },
            { id: 'rh-qt-y2', sentence: '我很會唱歌。', answer: false, clue: '提示：這句話有沒有借用別人說過的話？', explain: '不是引用：這句話只說自己會做什麼。' }
          ],
          pick: [
            { id: 'rh-qt-p1', options: ['俗話說：「失敗為成功之母。」', '他又失敗了。'], mark: ['「失敗為成功之母。」'], clue: '提示：哪一句借用了別人說過的話？', explain: '「失敗為成功之母」是大家常說的話，是引用。' },
            { id: 'rh-qt-p2', options: ['爸爸說：「天下無難事，只怕有心人。」', '這一題很難。'], mark: ['「天下無難事，只怕有心人。」'], clue: '提示：哪一句有借用的話？', explain: '「天下無難事，只怕有心人」是俗語，是引用。' },
            { id: 'rh-qt-p3', options: ['媽媽說：「尺有所短，寸有所長。」', '尺比寸長。', '我有一把尺。'], mark: ['「尺有所短，寸有所長。」'], clue: '提示：哪一句借用了古人的話？', explain: '「尺有所短，寸有所長」是古人的話，是引用。' },
            { id: 'rh-qt-p4', options: ['古人說：「知己知彼，百戰百勝。」', '我們比賽贏了。', '他很厲害。'], mark: ['「知己知彼，百戰百勝。」'], clue: '提示：哪一句有借用古人的話？', explain: '「知己知彼，百戰百勝」是古人的話，是引用。' },
            { id: 'rh-qt-p5', options: ['俗話說：「三人行，必有我師。」', '我們三個人一起走。', '老師很好。', '我在走路。'], mark: ['「三人行，必有我師。」'], clue: '提示：哪一句借用了別人說過的話？', explain: '「三人行，必有我師」是古人的話，是引用。' },
            { id: 'rh-qt-p6', options: ['老師說：「有志者事竟成。」', '我想當醫生。', '醫生很忙。', '我生病了。'], mark: ['「有志者事竟成。」'], clue: '提示：哪一句有借用的話？', explain: '「有志者事竟成」是名言，是引用。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇或思考。', example: '課文一開頭就問「什麼是聰明？」，讓讀者跟著一起想。',
          show: { sentence: '你知道自己最擅長什麼嗎？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你覺得怎樣才算聰明呢？', answer: true, clue: '提示：這句話有沒有用問句，引起別人的思考？', explain: '是設問：用問句讓人想一想。' },
            { id: 'rh-qu-y2', sentence: '他很聰明。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['魚為什麼不會爬樹呢？', '魚會游泳。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「魚為什麼不會爬樹呢？」是設問。' },
            { id: 'rh-qu-p2', options: ['你有沒有想過自己的長處？', '我會畫畫。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「你有沒有想過自己的長處？」是設問。' },
            { id: 'rh-qu-p3', options: ['跑得慢就一定會輸嗎？', '他跑得很慢。', '比賽開始了。'], clue: '提示：哪一句是在問問題，讓人思考？', explain: '「跑得慢就一定會輸嗎？」是設問。' },
            { id: 'rh-qu-p4', options: ['小車為什麼叫做聰明呢？', '小車很小。', '車子是紅色的。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「小車為什麼叫做聰明呢？」是設問。' },
            { id: 'rh-qu-p5', options: ['每個人都能成為天才嗎？', '他是天才。', '天才很聰明。', '我喜歡數學。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「每個人都能成為天才嗎？」是設問。' },
            { id: 'rh-qu-p6', options: ['什麼才是真正的成功？', '他成功了。', '成功很好。', '我很努力。'], clue: '提示：哪一句是在問問題，讓人思考？', explain: '「什麼才是真正的成功？」是設問。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '俗話說：「一分耕耘，一分收穫。」', answer: '引用', mark: ['「一分耕耘，一分收穫。」'], clue: '提示：這句話有沒有借用大家常說的話？', explain: '答案是「引用」：借用了大家常說的俗語。' },
        { id: 'rh2', sentence: '爺爺說：「活到老，學到老。」', answer: '引用', mark: ['「活到老，學到老。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '答案是「引用」：借用了大家常說的話。' },
        { id: 'rh3', sentence: '你知道貓為什麼愛睡覺嗎？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh4', sentence: '怎樣才能交到好朋友呢？', answer: '設問', clue: '提示：句子最後有沒有問號？是不是要人想一想？', explain: '答案是「設問」：用問句讓人思考。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W03 = d; }
})(this);

/* 四下（康軒）第 7 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['寫詩的「我」', '一位科學家', '一群外星人', '一位老師'], paras: [1, 6], why: '這首詩是「我」在問問題、說出對未來的想像。' },
      { id: 'wh-shi', key: '事', options: ['想像未來的旅行、傳輸、食物和地球', '比賽誰跑得快', '學怎麼種菜', '去動物園玩'], paras: [2, 5], why: '詩的中間幾段，一段一段寫對未來的想像。' },
      { id: 'wh-time', key: '時', options: ['未來', '很久很久以前', '昨天晚上', '去年暑假'], paras: [1, 1], why: '作者一直在問：未來是什麼模樣？' },
      { id: 'wh-di', key: '地', options: ['整個地球，還有外太空', '只有學校', '只有家裡', '只有公園'], paras: [2, 5], why: '詩裡寫到每一個地方、不同的國度、地球，還有外星人的故鄉。' },
      { id: 'wh-wu', key: '物', options: ['太空船、任意門、光速機等想像的科技', '鉛筆和橡皮擦', '玩具和零食', '衣服和鞋子'], paras: [2, 3], why: '作者想像未來有很多神奇的科技。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['有的地方糧食多，有的地方怎麼樣？', '如果糧食可以一下子送到很遠的地方，會怎樣？'], why: '糧食能很快送到遠方，就能分得更平均，缺糧的地方就不用再擔心沒東西吃。' },
      qj: { think: ['最後一段，作者說要「偷偷的告訴你」什麼？', '他是在哪裡看到的？'], why: '作者在睡夢中看到新世界，表示那是他心中期待的美好未來。' }
    },
    talkChoices: {
      k1: { good: ['我希望發明會飛的書包，它可以載我去上學。', '我希望發明翻譯耳機，戴上就聽得懂各國的話。'], bad: ['我希望發明一個很厲害的東西，大家都喜歡。', '我家有一臺電風扇，因為夏天很熱要吹一吹。'], why: '題目要說發明什麼、做什麼用。「很厲害的東西」沒有說是什麼；「電風扇」早就有了，不是你的發明。' },
      k2: { good: ['我可以隨手關燈，節省電力。', '我可以自己帶水壺，少買瓶裝水。'], bad: ['地球是圓的，上面有山有海。', '我希望地球永遠漂亮又乾淨。'], why: '題目問你現在可以做什麼。「有山有海」只說地球的樣子；「希望地球永遠漂亮」沒有說要做什麼。' }
    },
    hanzi: [
      { id: 'h-跡', combo: { layout: 'lr', parts: [['足', 'm', '腳'], ['亦', 's', '']] }, char: '跡', zhuyin: 'ㄐㄧ', radical: '足', strokes: 13, words: ['足跡', '痕跡'], say: '跡，痕跡的跡', cloze: '痕＿', img: 'footprints.png', options: ['跡', '跤', '路', '距'], clue: '這個字的左邊是足字旁，右邊是「亦」。', explain: '答案是「跡」；「跤」的右邊是「交」，「路」的右邊是「各」，「距」的右邊是「巨」。', parts: ['足', '亦'], story: '左邊是足字旁，和腳有關，右邊的「亦」念起來有點像這個字。腳走過留下的印子，就是「跡」。', sentence: '雪地上留下小狗的痕跡。', build: { layout: 'lr', show: ['？', '亦'], answer: '足', options: ['足', '扌', '亻', '口'], clue: '想一想：走路留下的印子和腳有關，左邊放什麼部首？' } },
      { id: 'h-移', combo: { layout: 'lr', parts: [['禾', 'm', '稻子'], ['多', 's', '']] }, char: '移', zhuyin: 'ㄧˊ', radical: '禾', strokes: 11, words: ['移動', '移民'], say: '移，移民的移', cloze: '＿民', img: 'moving.png', options: ['移', '侈', '哆', '秒'], clue: '這個字的左邊是禾字旁，右邊是「多」。', explain: '答案是「移」；「侈」的左邊是人字旁，「哆」的左邊是口字旁，「秒」的右邊是「少」。', parts: ['禾', '多'], story: '左邊是禾字旁，很久以前農夫會把秧苗從這裡搬到那裡種。把東西換一個地方，就是「移」。', sentence: '他們全家移民到國外。', build: { layout: 'lr', show: ['？', '多'], answer: '禾', options: ['禾', '亻', '口', '木'], clue: '想一想：農夫把秧苗換地方種，左邊放什麼部首？' } },
      { id: 'h-搭', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['荅', 's', '']] }, char: '搭', zhuyin: 'ㄉㄚ', radical: '手', strokes: 13, words: ['搭上', '搭車'], say: '搭，搭車的搭', cloze: '＿車', img: 'board.png', options: ['搭', '塔', '答', '嗒'], clue: '這個字的左邊是提手旁，右邊是「荅」。', explain: '答案是「搭」；「塔」的左邊是土字旁，「答」的上面是竹字頭，「嗒」的左邊是口字旁。', parts: ['扌', '荅'], story: '左邊是提手旁，和手有關，右邊念起來像這個字。用手把東西架起來叫「搭」，坐上車子也叫「搭車」。', sentence: '我每天搭車上學。', build: { layout: 'lr', show: ['？', '荅'], answer: '扌', options: ['扌', '土', '口', '木'], clue: '想一想：用手架起來，左邊放什麼部首？' } },
      { id: 'h-輸', combo: { layout: 'lr', parts: [['車', 'm', '車子'], ['俞', 's', '']] }, char: '輸', zhuyin: 'ㄕㄨ', radical: '車', strokes: 16, words: ['傳輸', '輸贏'], say: '輸，輸贏的輸', cloze: '＿贏', img: 'transmit.png', options: ['輸', '喻', '愉', '偷'], clue: '這個字的左邊是車字旁，右邊是「俞」。', explain: '答案是「輸」；「喻」的左邊是口字旁，「愉」的左邊是豎心旁，「偷」的左邊是人字旁。', parts: ['車', '俞'], story: '左邊是車字旁，右邊的「俞」念起來有點像這個字。用車子把東西運到遠方，就是「輸」；比賽沒贏也叫「輸」。', sentence: '比賽不要太在意輸贏。', build: { layout: 'lr', show: ['？', '俞'], answer: '車', options: ['車', '口', '忄', '亻'], clue: '想一想：古時候用什麼把東西運到遠方？左邊放這個部首。' } },
      { id: 'h-鍵', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['建', 's', '']] }, char: '鍵', zhuyin: 'ㄐㄧㄢˋ', radical: '金', strokes: 17, words: ['鍵盤', '按鍵'], say: '鍵，按鍵的鍵', cloze: '按＿', img: 'keyboard.png', options: ['鍵', '健', '建', '腱'], clue: '這個字的左邊是金字旁，右邊是「建」。', explain: '答案是「鍵」；「健」的左邊是人字旁，「建」的左邊沒有東西，「腱」的左邊是肉字旁。', parts: ['金', '建'], story: '左邊是金字旁，和金屬有關，右邊的「建」念起來像這個字。機器上可以按的小零件，就是「鍵」。', sentence: '請按下這個按鍵。', build: { layout: 'lr', show: ['？', '建'], answer: '金', options: ['金', '亻', '月', '木'], clue: '想一想：機器上硬硬的小零件，左邊放什麼部首？' } },
      { id: 'h-盤', combo: { layout: 'tb', parts: [['般', 's', ''], ['皿', 'm', '器具']] }, char: '盤', zhuyin: 'ㄆㄢˊ', radical: '皿', strokes: 15, words: ['鍵盤', '盤子'], say: '盤，盤子的盤', cloze: '＿子', img: 'cw-plate.png', options: ['盤', '般', '搬', '磐'], clue: '這個字的上面是「般」，下面是「皿」。', explain: '答案是「盤」；「般」的下面沒有「皿」，「搬」的左邊是提手旁，「磐」的下面是「石」。', parts: ['般', '皿'], story: '下面的「皿」是裝東西的器具，上面的「般」念起來像這個字。又圓又淺、裝菜裝水果的器具，就是「盤」。', sentence: '桌上有一個裝水果的盤子。', build: { layout: 'tb', show: ['般', '？'], answer: '皿', options: ['皿', '石', '心', '木'], clue: '想一想：裝東西的器具，下面放什麼部首？' } },
      { id: 'h-饑', combo: { layout: 'lr', parts: [['食', 'm', '吃'], ['幾', 's', '']] }, char: '饑', zhuyin: 'ㄐㄧ', radical: '食', strokes: 21, words: ['饑荒', '饑餓'], say: '饑，饑餓的饑', cloze: '＿餓', img: 'famine.png', options: ['饑', '機', '幾', '譏'], clue: '這個字的左邊是食字旁，右邊是「幾」。', explain: '答案是「饑」；「機」的左邊是木字旁，「幾」的左邊沒有東西，「譏」的左邊是言字旁。', parts: ['食', '幾'], story: '左邊是食字旁，和吃有關，右邊的「幾」念起來像這個字。沒有東西吃、肚子很餓，就是「饑」。', sentence: '他饑餓得肚子咕咕叫。', build: { layout: 'lr', show: ['？', '幾'], answer: '食', options: ['食', '木', '言', '口'], clue: '想一想：肚子餓和吃東西有關，左邊放什麼部首？' } },
      { id: 'h-荒', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['巟', 's', '']] }, char: '荒', zhuyin: 'ㄏㄨㄤ', radical: '艸', strokes: 10, words: ['饑荒', '荒涼'], say: '荒，荒涼的荒', cloze: '＿涼', img: 'cw-wasteland.png', options: ['荒', '慌', '謊', '流'], clue: '這個字的上面是草字頭，下面是「巟」。', explain: '答案是「荒」；「慌」的左邊是豎心旁，「謊」的左邊是言字旁，「流」的左邊是三點水。', parts: ['艹', '巟'], story: '上面是草字頭，下面像水沖走了東西。田地沒人種、長滿野草，就是「荒」。', sentence: '這片土地很荒涼，沒有人住。', build: { layout: 'tb', show: ['？', '巟'], answer: '艹', options: ['艹', '忄', '言', '氵'], clue: '想一想：沒人種的地長滿野草，上面放什麼部首？' } },
      { id: 'h-配', combo: { layout: 'lr', parts: [['酉', 'm', '酒罈'], ['己', 's', '']] }, char: '配', zhuyin: 'ㄆㄟˋ', radical: '酉', strokes: 10, words: ['分配', '配合'], say: '配，配合的配', cloze: '＿合', img: 'distribute.png', options: ['配', '酒', '酷', '記'], clue: '這個字的左邊是「酉」，右邊是「己」。', explain: '答案是「配」；「酒」的左邊是三點水，「酷」的右邊是「告」，「記」的左邊是言字旁。', parts: ['酉', '己'], story: '左邊的「酉」像酒罈，右邊是「己」。很久以前調酒要把東西搭在一起，所以有「搭在一起、分給大家」的意思。', sentence: '大家要互相配合。', build: { layout: 'lr', show: ['？', '己'], answer: '酉', options: ['酉', '言', '氵', '木'], clue: '想一想：像酒罈子的部件，左邊放哪一個？' } },
      { id: 'h-均', combo: { layout: 'lr', parts: [['土', 'm', '土地'], ['勻', 's', '']] }, char: '均', zhuyin: 'ㄐㄩㄣ', radical: '土', strokes: 7, words: ['平均', '均勻'], say: '均，均勻的均', cloze: '＿勻', img: 'equal-share.png', options: ['均', '勻', '鈞', '筠'], clue: '這個字的左邊是土字旁，右邊是「勻」。', explain: '答案是「均」；「勻」的左邊沒有東西，「鈞」的左邊是金字旁，「筠」的上面是竹字頭。', parts: ['土', '勻'], story: '左邊是土字旁，右邊的「勻」是一樣多。把土地分得一樣多，就是「均」。', sentence: '把顏料攪拌均勻。', build: { layout: 'lr', show: ['？', '勻'], answer: '土', options: ['土', '金', '竹', '木'], clue: '想一想：把田地分得一樣多，左邊放什麼部首？' } },
      { id: 'h-遷', combo: { type: '形聲字', pict: '外面是「辶」，和走路、移動有關；裡面念起來像這個字。' }, char: '遷', zhuyin: 'ㄑㄧㄢ', radical: '辵', strokes: 16, words: ['變遷', '搬遷'], say: '遷，搬遷的遷', cloze: '搬＿', img: 'climate-change.png', options: ['遷', '選', '遭', '還'], clue: '這個字的外面是「辶」，裡面的上面是「覀」。', explain: '答案是「遷」；「選」的裡面是兩個「巳」，「遭」的裡面是「曹」，「還」的裡面上面是「罒」。', parts: ['辶', '覀', '大', '己'], story: '外面是「辶」，和走路、移動有關。從一個地方搬到另一個地方，就是「遷」；慢慢改變也叫「變遷」。', sentence: '學校明年要搬遷到新地點。' },
      { id: 'h-致', combo: { layout: 'lr', parts: [['至', 's', ''], ['攵', 'm', '動作']] }, char: '致', zhuyin: 'ㄓˋ', radical: '至', strokes: 10, words: ['導致', '一致'], say: '致，一致的致', cloze: '一＿', img: 'cause.png', options: ['致', '到', '緻', '玫'], clue: '這個字的左邊是「至」，右邊是反文旁。', explain: '答案是「致」；「到」的右邊是立刀旁，「緻」的左邊是糸字旁，「玫」的左邊是玉字旁。', parts: ['至', '攵'], story: '左邊的「至」是到達，右邊的反文旁和動作有關。讓事情到達某個結果，就是「致」。', sentence: '大家的意見很一致。', build: { layout: 'lr', show: ['至', '？'], answer: '攵', options: ['攵', '刂', '力', '又'], clue: '想一想：和動作有關的部首，放在右邊是哪一個？' } },
      { id: 'h-惡', combo: { layout: 'tb', parts: [['亞', 's', ''], ['心', 'm', '心']] }, char: '惡', zhuyin: 'ㄜˋ', radical: '心', strokes: 12, words: ['惡化', '惡劣'], say: '惡，惡劣的惡', cloze: '＿劣', img: 'worsen.png', options: ['惡', '亞', '啞', '壺'], clue: '這個字的上面是「亞」，下面是「心」。', explain: '答案是「惡」；「亞」的下面沒有「心」，「啞」的左邊是口字旁，「壺」的上面是「士」。', parts: ['亞', '心'], story: '下面是「心」，上面是「亞」。心思不好、很壞，就是「惡」；情況越來越壞，叫「惡化」。', sentence: '外面的天氣很惡劣。', build: { layout: 'tb', show: ['亞', '？'], answer: '心', options: ['心', '口', '木', '土'], clue: '想一想：好壞和想法、念頭有關，下面放什麼部首？' } },
      { id: 'h-攜', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['巂', 's', '']] }, char: '攜', zhuyin: 'ㄒㄧ', radical: '手', strokes: 21, words: ['攜手', '攜帶'], say: '攜，攜帶的攜', cloze: '＿帶', img: 'hand-in-hand.png', options: ['攜', '擒', '攤', '擁'], clue: '這個字的左邊是提手旁，右邊是「巂」。', explain: '答案是「攜」；「擒」的右邊是「禽」，「攤」的右邊是「難」，「擁」的右邊是「雍」。', parts: ['扌', '巂'], story: '左邊是提手旁，和手有關。用手牽著、帶著，就是「攜」。', sentence: '出門要記得攜帶雨傘。', build: { layout: 'lr', show: ['？', '巂'], answer: '扌', options: ['扌', '木', '亻', '口'], clue: '想一想：牽著、帶著都要用手，左邊放什麼部首？' } },
      { id: 'h-眨', combo: { layout: 'lr', parts: [['目', 'm', '眼睛'], ['乏', 's', '']] }, char: '眨', zhuyin: 'ㄓㄚˇ', radical: '目', strokes: 9, words: ['眨眼', '眨動'], say: '眨，眨動的眨', cloze: '＿動', img: 'wink.png', options: ['眨', '泛', '貶', '眠'], clue: '這個字的左邊是目字旁，右邊是「乏」。', explain: '答案是「眨」；「泛」的左邊是三點水，「貶」的左邊是貝字旁，「眠」的右邊是「民」。', parts: ['目', '乏'], story: '左邊是目字旁，和眼睛有關，右邊的「乏」念起來有點像這個字。眼睛很快的一閉一張，就是「眨」。', sentence: '洋娃娃的眼睛會眨動。', build: { layout: 'lr', show: ['？', '乏'], answer: '目', options: ['目', '氵', '貝', '日'], clue: '想一想：一閉一張和眼睛有關，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-模樣', cloze: true, clozeOptions: ['模樣', '聲音', '味道', '重量'], word: '模樣', meaning: '外表看起來如何。', example: '妹妹打扮成小公主的＿＿。', img: 'appearance.png', options: ['模樣', '饑荒', '攜手', '瞬間'] },
      { id: 'v-足跡', cloze: true, clozeOptions: ['足跡', '眼淚', '聲音', '影子'], word: '足跡', meaning: '腳踩過留下的印子，也指去過的地方。', example: '沙灘上留下我們長長的＿＿。', img: 'footprints.png', options: ['足跡', '鍵盤', '惡化', '願景'] },
      { id: 'v-移動', cloze: true, clozeOptions: ['移動', '睡覺', '哭泣', '唱歌'], word: '移動', meaning: '從這裡換到那裡。', example: '請大家慢慢＿＿到操場集合。', img: 'moving.png', options: ['移動', '平均', '危機', '國度'] },
      { id: 'v-搭上', cloze: true, clozeOptions: ['搭上', '畫好', '吃完', '洗淨'], word: '搭上', meaning: '坐進車、船或飛機裡。', example: '我們＿＿最後一班火車回家。', img: 'board.png', options: ['搭上', '變遷', '保鮮', '模樣'] },
      { id: 'v-目的地', cloze: true, clozeOptions: ['目的地', '出發點', '休息站', '停車場'], word: '目的地', meaning: '最後想要到達之處。', example: '走了兩個小時，終於到達＿＿＿。', img: 'destination.png', options: ['目的地', '傳輸', '導致', '眨眼'] },
      { id: 'v-國度', cloze: true, clozeOptions: ['國度', '房間', '教室', '廚房'], word: '國度', meaning: '有自己土地、人民和政府的地方。', example: '童話裡有一個住滿精靈的＿＿。', img: 'nations.png', options: ['國度', '分配', '足跡', '攜手'] },
      { id: 'v-傳輸', cloze: true, clozeOptions: ['傳輸', '吃掉', '藏起', '丟掉'], word: '傳輸', meaning: '把東西或消息從一個地方送到另一個地方。', example: '網路可以很快的＿＿照片。', img: 'transmit.png', options: ['傳輸', '饑荒', '目的地', '平均'] },
      { id: 'v-鍵盤', cloze: true, clozeOptions: ['鍵盤', '枕頭', '雨傘', '鞋子'], word: '鍵盤', meaning: '電腦上一排排可以按的小方塊，打字用的板子。', example: '哥哥在＿＿上很快的打字。', img: 'keyboard.png', options: ['鍵盤', '願景', '移動', '惡化'] },
      { id: 'v-饑荒', cloze: true, clozeOptions: ['饑荒', '豐收', '節慶', '旅行'], word: '饑荒', meaning: '農作物收成不好，大家沒東西吃。', example: '那一年乾旱，很多地方發生＿＿。', img: 'famine.png', options: ['饑荒', '搭上', '瞬間', '國度'] },
      { id: 'v-保鮮', cloze: true, clozeOptions: ['保鮮', '燒焦', '弄髒', '打翻'], word: '保鮮', meaning: '讓食物放很久也不壞。', example: '把水果放進冰箱可以＿＿。', img: 'keep-fresh.png', options: ['保鮮', '危機', '足跡', '導致'] },
      { id: 'v-瞬間', cloze: true, clozeOptions: ['瞬間', '整年', '一輩子', '好幾天'], word: '瞬間', meaning: '一眨眼那麼短，非常快。', example: '煙火在夜空中＿＿綻放。', img: 'instant.png', options: ['瞬間', '傳輸', '模樣', '變遷'] },
      { id: 'v-分配', cloze: true, clozeOptions: ['分配', '搶走', '藏起', '丟掉'], word: '分配', meaning: '把東西按照數量發給大家。', example: '老師把工作＿＿給每一組。', img: 'distribute.png', options: ['分配', '鍵盤', '眨眼', '目的地'] },
      { id: 'v-平均', cloze: true, clozeOptions: ['平均', '偏心', '亂七八糟', '只給一人'], word: '平均', meaning: '每個人分到的一樣多。', example: '媽媽把蛋糕＿＿切成八塊。', img: 'equal-share.png', options: ['平均', '饑荒', '移動', '願景'] },
      { id: 'v-變遷', cloze: true, clozeOptions: ['變遷', '停止', '睡著', '消失'], word: '變遷', meaning: '慢慢轉換，跟以前不一樣。', example: '從老照片可以看到城市的＿＿。', img: 'climate-change.png', options: ['變遷', '保鮮', '國度', '攜手'] },
      { id: 'v-導致', cloze: true, clozeOptions: ['導致', '阻止', '忘記', '原諒'], word: '導致', meaning: '因為前面的事，造成後面的結果。', example: '他熬夜玩遊戲，＿＿上課打瞌睡。', img: 'cause.png', options: ['導致', '分配', '足跡', '危機'] },
      { id: 'v-惡化', cloze: true, clozeOptions: ['惡化', '好轉', '康復', '進步'], word: '惡化', meaning: '情況越來越壞。', example: '爺爺的病沒有好轉，反而＿＿了。', img: 'worsen.png', options: ['惡化', '搭上', '平均', '模樣'] },
      { id: 'v-危機', cloze: true, clozeOptions: ['危機', '禮物', '點心', '玩具'], word: '危機', meaning: '很可怕、可能出大問題的情況。', example: '大家一起想辦法，度過了這次＿＿。', img: 'crisis.png', options: ['危機', '瞬間', '鍵盤', '變遷'] },
      { id: 'v-攜手', cloze: true, clozeOptions: ['攜手', '吵架', '分開', '比賽'], word: '攜手', meaning: '彼此牽著，一起合作。', example: '全班同學＿＿完成了這幅大壁畫。', img: 'hand-in-hand.png', options: ['攜手', '導致', '傳輸', '饑荒'] },
      { id: 'v-願景', cloze: true, clozeOptions: ['願景', '惡夢', '垃圾', '噪音'], word: '願景', meaning: '心裡希望未來會變成的美好樣子。', example: '我的＿＿是讓每個孩子都有書讀。', img: 'vision.png', options: ['願景', '移動', '保鮮', '國度'] },
      { id: 'v-眨眼', cloze: true, clozeOptions: ['眨眼', '跑步', '寫字', '游泳'], word: '眨眼', meaning: '上下睫毛很快的碰在一起又分開。', example: '他對我＿＿，好像有什麼祕密。', img: 'wink.png', options: ['眨眼', '危機', '分配', '目的地'] }
    ],
    charwords: [
      { id: 'cw-跡', char: '跡', img: 'cw-paw-prints.png', charMeaning: '留下的印子。', word: '痕跡', meaning: '東西經過後留下的印子。', example: '桌上還有茶杯的＿＿。', options: ['痕跡', '移民', '搭車', '按鍵'] },
      { id: 'cw-移', char: '移', img: 'cw-migrate.png', charMeaning: '換地方。', word: '移民', meaning: '搬到別的國家去住。', example: '舅舅一家人＿＿到加拿大。', options: ['移民', '痕跡', '盤子', '一致'] },
      { id: 'cw-搭', char: '搭', img: 'cw-bus.png', charMeaning: '坐上車、船。', word: '搭車', meaning: '坐車子到別的地方。', example: '我們＿＿去外婆家。', options: ['搭車', '輸贏', '饑餓', '均勻'] },
      { id: 'cw-輸', char: '輸', img: 'cw-tug-of-war.png', charMeaning: '比賽沒有贏。', word: '輸贏', meaning: '比賽的結果，誰贏誰沒贏。', example: '比賽重要的是盡力，不是＿＿。', options: ['輸贏', '搭車', '荒涼', '攜帶'] },
      { id: 'cw-鍵', char: '鍵', img: 'cw-button.png', charMeaning: '可以按的小零件。', word: '按鍵', meaning: '機器上可以用手按的地方。', example: '遙控器上有好多＿＿。', options: ['按鍵', '配合', '痕跡', '眨動'] },
      { id: 'cw-盤', char: '盤', img: 'cw-plate.png', charMeaning: '淺淺的器具。', word: '盤子', meaning: '又圓又淺，用來裝菜的器具。', example: '媽媽把炒好的菜放在＿＿裡。', options: ['盤子', '移民', '惡劣', '搬遷'] },
      { id: 'cw-饑', char: '饑', img: 'cw-hungry.png', charMeaning: '肚子很餓。', word: '饑餓', meaning: '肚子餓得很難受。', example: '爬了一整天的山，大家都很＿＿。', options: ['饑餓', '按鍵', '一致', '輸贏'] },
      { id: 'cw-荒', char: '荒', img: 'cw-wasteland.png', charMeaning: '長滿野草、沒人管。', word: '荒涼', meaning: '冷冷清清，沒有人煙。', example: '這座小島很＿＿，只有海鳥。', options: ['荒涼', '盤子', '攜帶', '配合'] },
      { id: 'cw-配', char: '配', img: 'cw-teamwork.png', charMeaning: '搭在一起。', word: '配合', meaning: '大家一起照著做，互相幫忙。', example: '只要大家＿＿，工作很快就做完。', options: ['配合', '饑餓', '痕跡', '搬遷'] },
      { id: 'cw-均', char: '均', img: 'cw-mix-paint.png', charMeaning: '一樣多。', word: '均勻', meaning: '每個地方都一樣，不會有的多有的少。', example: '把奶油塗得很＿＿。', options: ['均勻', '荒涼', '移民', '眨動'] },
      { id: 'cw-遷', char: '遷', img: 'cw-moving-truck.png', charMeaning: '搬走。', word: '搬遷', meaning: '從一個地方搬到另一個地方。', example: '圖書館＿＿到新大樓了。', options: ['搬遷', '均勻', '輸贏', '按鍵'] },
      { id: 'cw-致', char: '致', img: 'cw-all-agree.png', charMeaning: '到達；一樣。', word: '一致', meaning: '大家的想法都一樣。', example: '全班＿＿決定去動物園。', options: ['一致', '搬遷', '搭車', '盤子'] },
      { id: 'cw-惡', char: '惡', img: 'cw-storm.png', charMeaning: '壞、不好。', word: '惡劣', meaning: '非常不好。', example: '颱風天的天氣很＿＿。', options: ['惡劣', '一致', '饑餓', '移民'] },
      { id: 'cw-攜', char: '攜', img: 'cw-umbrella.png', charMeaning: '帶著。', word: '攜帶', meaning: '隨身帶著。', example: '出遊時要＿＿水壺。', options: ['攜帶', '惡劣', '配合', '痕跡'] },
      { id: 'cw-眨', char: '眨', img: 'cw-doll-eyes.png', charMeaning: '眼睛一閉一張。', word: '眨動', meaning: '眼睛很快的閉起又打開。', example: '小貓的眼睛＿＿了兩下。', options: ['眨動', '攜帶', '荒涼', '輸贏'] }
    ],
    idioms: [
      { id: 'i-蛛絲馬跡', situationImg: 'id-detective.png',
        anim: { bg: 'room', a: { kid: ['🕵️', 30, 60, 15], glass: ['🔍', 55, 60, 12], foot: ['👣', 75, 72, 11] },
          s: [['家裡的餅乾不見了。', [['in', 'kid']]],
            ['他拿著放大鏡，仔細看地上。', [['pop', 'glass'], ['bob', 'kid']]],
            ['發現一排小小的腳印，找到了線索。', [['pop', 'foot'], ['jump', 'kid']]]] },
        idiom: '蛛絲馬跡', char: '跡', meaning: '一點點、不太明顯的線索。', example: '警察從蛛絲馬跡中，找到了小偷。', situation: '餅乾不見了，他用放大鏡看地上，從小小的腳印找到線索。',
        fill: { options: ['他從地上的＿＿＿＿，找出是誰打破花瓶。', '答案就寫在黑板上，大家一看就知道，不用找＿＿＿＿。'], clue: '提示：哪一句是說從一點點線索找出答案？', explain: '第一句用得對：從小線索找出答案。第二句答案很明顯，不需要找線索。' } },
      { id: 'i-物換星移', situationImg: 'id-time-passes.png',
        anim: { bg: 'night', a: { tree: ['🌱', 50, 68, 12], moon: ['🌙', 20, 20, 12], star: ['⭐', 80, 20, 11] },
          s: [['以前這裡只有一棵小樹苗。', [['pop', 'tree'], ['pop', 'moon']]],
            ['星星和月亮一年一年轉動著。', [['mv', 'moon', 75, 18], ['spin', 'star']]],
            ['小樹苗慢慢長成了大樹。', [['grow', 'tree']]]] },
        idiom: '物換星移', char: '移', meaning: '景物改變，星星移動，比喻時間過去，世界變了。', example: '物換星移，小時候的稻田已經變成高樓。', situation: '星星月亮一年年轉動，小樹苗慢慢長成大樹，時間過了好久。',
        fill: { options: ['＿＿＿＿，老街的房子都變了樣。', '我昨天才來過這裡，一點都沒變，說不上＿＿＿＿。'], clue: '提示：哪一句是說過了很久，景物都變了？', explain: '第一句用得對：過了很久房子都變了。第二句昨天才來過，時間很短，不能用。' } },
      { id: 'i-盤根錯節', situationImg: 'id-tangled-roots.png',
        anim: { bg: 'park', a: { tree: ['🌳', 50, 50, 22], kid: ['🧒', 20, 65, 13], rope: ['🪢', 50, 75, 12] },
          s: [['老樹的根在地下長了好多年。', [['pop', 'tree'], ['pop', 'rope']]],
            ['樹根纏來纏去，糾結在一起。', [['wig', 'rope']]],
            ['他想把樹根分開，怎麼也分不開。', [['in', 'kid'], ['shake', 'kid']]]] },
        idiom: '盤根錯節', char: '盤', meaning: '樹根糾纏在一起，比喻事情很複雜，很難解決。', example: '這件事盤根錯節，要花很多時間才能弄清楚。', situation: '老樹的根纏來纏去，糾結在一起，怎麼也分不開。',
        fill: { options: ['這個問題＿＿＿＿，大家想了好久都還沒解決。', '這題很簡單，一下子就算出來，一點也不＿＿＿＿。'], clue: '提示：哪一句是說事情很複雜？', explain: '第一句用得對：想了好久還沒解決。第二句一下子就算出來，正好相反。' } },
      { id: 'i-兵荒馬亂', situationImg: 'id-chaos.png',
        anim: { bg: 'home', a: { mom: ['👩', 30, 60, 15], kid: ['🧒', 60, 62, 13], bag: ['🎒', 75, 66, 11], clock: ['⏰', 50, 25, 11] },
          s: [['早上鬧鐘沒有響。', [['pop', 'clock'], ['shake', 'clock']]],
            ['媽媽和弟弟急忙找衣服、找書包。', [['in', 'mom'], ['in', 'kid'], ['pop', 'bag']]],
            ['家裡亂成一團。', [['spin', 'bag'], ['jump', 'kid'], ['wig', 'mom']]]] },
        idiom: '兵荒馬亂', char: '荒', meaning: '本來指打仗時很混亂，現在也形容場面亂成一團。', example: '大家都睡過頭，早上家裡兵荒馬亂。', situation: '鬧鐘沒響，媽媽和弟弟急忙找衣服、找書包，家裡亂成一團。',
        fill: { options: ['搬家那天，大家搬東搬西，家裡＿＿＿＿。', '假日早上，大家慢慢吃早餐，一點也不＿＿＿＿。'], clue: '提示：哪一句是說亂成一團？', explain: '第一句用得對：搬家時很混亂。第二句大家慢慢吃早餐，正好相反。' } },
      { id: 'i-興致勃勃', situationImg: 'id-excited.png',
        anim: {
          fix: { a: { d: ['👨', 86, 58, 14] }, s: { 1: [['pop', 'kit'], ['bob', 'd']] } },
          bg: 'desk', a: { kid: ['😃', 35, 60, 15], kit: ['🧪', 62, 62, 12], star: ['✨', 62, 35, 10] },
          s: [['爸爸買了一套科學實驗組。', [['pop', 'kit']]],
            ['他一拿到，就迫不及待的打開。', [['in', 'kid'], ['jump', 'kid']]],
            ['他做了一個又一個實驗，越玩越起勁。', [['pop', 'star'], ['bob', 'kid']]]] },
        idiom: '興致勃勃', char: '致', meaning: '興趣很高，非常有精神的樣子。', example: '同學們興致勃勃的討論校外教學要去哪裡。', situation: '他拿到科學實驗組，迫不及待的打開，做了一個又一個實驗。',
        fill: { options: ['聽說要去露營，大家都＿＿＿＿的準備行李。', '他對這件事一點興趣也沒有，一點也不＿＿＿＿。'], clue: '提示：哪一句是說興趣很高？', explain: '第一句用得對：大家很期待露營。第二句沒有興趣，正好相反。' } },
      { id: 'i-扶老攜幼', situationImg: 'id-family-walk.png',
        anim: { bg: 'park', a: { grandpa: ['👴', 25, 60, 15], mom: ['👩', 50, 60, 15], baby: ['👶', 75, 66, 12] },
          s: [['一家人要去公園散步。', [['in', 'mom']]],
            ['媽媽一手扶著爺爺。', [['in', 'grandpa'], ['bob', 'grandpa']]],
            ['另一手牽著小弟弟，慢慢的走。', [['in', 'baby'], ['bob', 'baby']]]] },
        idiom: '扶老攜幼', char: '攜', meaning: '扶著老人，牽著小孩，形容全家一起出動。', example: '元宵節晚上，大家扶老攜幼去看花燈。', situation: '媽媽一手扶著爺爺，一手牽著小弟弟，一家人一起去散步。',
        fill: { options: ['過年時，大家＿＿＿＿回老家團圓。', '他一個人背著背包去爬山，不是＿＿＿＿。'], clue: '提示：哪一句是說一家老小一起出動？', explain: '第一句用得對：全家一起回老家。第二句只有一個人，不能用這個成語。' } }
    ],
    fix: [
      { id: 'fx-跡', char: '跡', wrong: '距', sentence: '雪地上有小鳥的足跡。', options: ['跡', '距', '跤'], clue: '這裡是說腳留下的印子，想一想，哪一個字的右邊是「亦」？', explain: '要改成「跡」。腳留下的印子是「足跡」；「距」是距離的距。' },
      { id: 'fx-移', char: '移', wrong: '侈', sentence: '請把桌子移到旁邊。', options: ['移', '侈', '秒'], clue: '這裡是說換地方，想一想，哪一個字的左邊是禾字旁？', explain: '要改成「移」。換地方是「移」；「侈」是奢侈的侈。' },
      { id: 'fx-搭', char: '搭', wrong: '塔', sentence: '我們搭飛機去日本。', options: ['搭', '塔', '答'], clue: '這裡是說坐飛機，想一想，哪一個字的左邊是提手旁？', explain: '要改成「搭」。坐飛機是「搭飛機」；「塔」是寶塔的塔。' },
      { id: 'fx-輸', char: '輸', wrong: '喻', sentence: '這場球賽我們輸了。', options: ['輸', '喻', '愉'], clue: '這裡是說比賽沒贏，想一想，哪一個字的左邊是車字旁？', explain: '要改成「輸」。比賽沒贏是「輸」；「喻」是比喻的喻。' },
      { id: 'fx-鍵', char: '鍵', wrong: '健', sentence: '他輕輕按下電腦的按鍵。', options: ['鍵', '健', '建'], clue: '這裡是說機器上可以按的地方，想一想，哪一個字的左邊是金字旁？', explain: '要改成「鍵」。可以按的地方是「按鍵」；「健」是健康的健。' },
      { id: 'fx-盤', char: '盤', wrong: '般', sentence: '請把水果放進盤子裡。', options: ['盤', '般', '搬'], clue: '這裡是說裝菜的器具，想一想，哪一個字的下面是「皿」？', explain: '要改成「盤」。裝菜的器具是「盤子」；「般」是一般的般。' },
      { id: 'fx-饑', char: '饑', wrong: '機', sentence: '他整天沒吃飯，饑腸轆轆。', options: ['饑', '機', '幾'], clue: '這裡是說肚子很餓，想一想，哪一個字的左邊是食字旁？', explain: '要改成「饑」。肚子很餓是「饑」；「機」是飛機的機。' },
      { id: 'fx-荒', char: '荒', wrong: '慌', sentence: '那片荒地長滿了野草。', options: ['荒', '慌', '謊'], clue: '這裡是說沒人種的地，想一想，哪一個字的上面是草字頭？', explain: '要改成「荒」。沒人種的地是「荒地」；「慌」是慌張的慌。' },
      { id: 'fx-配', char: '配', wrong: '酒', sentence: '這件裙子很配你的鞋子。', options: ['配', '酒', '記'], clue: '這裡是說搭在一起很好看，想一想，哪一個字的右邊是「己」？', explain: '要改成「配」。搭在一起很好看是「配」；「酒」是喝酒的酒。' },
      { id: 'fx-均', char: '均', wrong: '勻', sentence: '大家分到的糖果數量平均。', options: ['均', '勻', '鈞'], clue: '這裡是說每個人一樣多，想一想，哪一個字的左邊是土字旁？', explain: '要改成「均」。一樣多是「平均」；「勻」的左邊沒有土字旁。' },
      { id: 'fx-遷', char: '遷', wrong: '選', sentence: '這家店遷到別的地方了。', options: ['遷', '選', '還'], clue: '這裡是說搬走，想一想，哪一個字裡面的上面是「覀」？', explain: '要改成「遷」。搬走是「遷」；「選」是選擇的選。' },
      { id: 'fx-致', char: '致', wrong: '到', sentence: '我們的答案完全一致。', options: ['致', '到', '玫'], clue: '這裡是說一樣，想一想，哪一個字的右邊是反文旁？', explain: '要改成「致」。一樣是「一致」；「到」是到達的到。' },
      { id: 'fx-惡', char: '惡', wrong: '亞', sentence: '颱風來了，天氣很惡劣。', options: ['惡', '亞', '啞'], clue: '這裡是說很不好，想一想，哪一個字的下面是「心」？', explain: '要改成「惡」。很不好是「惡劣」；「亞」是亞洲的亞。' },
      { id: 'fx-攜', char: '攜', wrong: '擁', sentence: '請大家攜帶便當。', options: ['攜', '擁', '攤'], clue: '這裡是說隨身帶著，想一想，哪一個字的右邊是「巂」？', explain: '要改成「攜」。隨身帶著是「攜帶」；「擁」是擁抱的擁。' },
      { id: 'fx-眨', char: '眨', wrong: '泛', sentence: '小貓對我眨了一下眼。', options: ['眨', '泛', '貶'], clue: '這裡是說眼睛一閉一張，想一想，哪一個字的左邊是目字旁？', explain: '要改成「眨」。眼睛一閉一張是「眨」；「泛」的左邊是三點水。' }
    ],
    similar: [
      { id: 's1', meaning: '「按＿」是機器上可以用手按的地方。', sentence: '請按這個按＿。', frame: '按＿', options: ['鍵', '健'], answer: '鍵', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「鍵」；「健」是健康的健，左邊是人字旁。' },
      { id: 's2', meaning: '「＿康」是身體好、沒有生病。', sentence: '祝你身體＿康。', frame: '＿康', options: ['健', '鍵'], answer: '健', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「健」；「鍵」是按鍵的鍵，左邊是金字旁。' },
      { id: 's3', meaning: '「＿子」是又圓又淺、裝菜的器具。', sentence: '桌上擺著一個大＿子。', frame: '＿子', options: ['盤', '搬'], answer: '盤', clue: '提示：這個字的下面是「皿」。', explain: '答案是「盤」；「搬」是搬家的搬，左邊是提手旁。' },
      { id: 's4', meaning: '「＿家」是把東西運到新的房子住。', sentence: '我們下個月要＿家。', frame: '＿家', options: ['搬', '盤'], answer: '搬', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「搬」；「盤」是盤子的盤，下面是「皿」。' },
      { id: 's5', meaning: '「＿餓」是肚子很想吃東西。', sentence: '跑完步，我覺得好＿餓。', frame: '＿餓', options: ['饑', '機'], answer: '饑', clue: '提示：這個字的左邊是食字旁。', explain: '答案是「饑」；「機」是飛機的機，左邊是木字旁。' },
      { id: 's6', meaning: '「飛＿」是會在天上飛、載人的交通工具。', sentence: '我第一次坐飛＿。', frame: '飛＿', options: ['機', '饑'], answer: '機', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「機」；「饑」是饑餓的饑，左邊是食字旁。' },
      { id: 's7', meaning: '「＿涼」是冷冷清清，沒有人煙。', sentence: '山上一片＿涼。', frame: '＿涼', options: ['荒', '慌'], answer: '荒', clue: '提示：這個字的上面是草字頭。', explain: '答案是「荒」；「慌」是慌張的慌，左邊是豎心旁。' },
      { id: 's8', meaning: '「＿張」是心裡急急忙忙、不知道怎麼辦。', sentence: '他找不到鑰匙，非常＿張。', frame: '＿張', options: ['慌', '荒'], answer: '慌', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「慌」；「荒」是荒涼的荒，上面是草字頭。' },
      { id: 's9', meaning: '「＿贏」是比賽誰贏誰沒贏。', sentence: '比賽不要太在意＿贏。', frame: '＿贏', options: ['輸', '喻'], answer: '輸', clue: '提示：這個字的左邊是車字旁。', explain: '答案是「輸」；「喻」是比喻的喻，左邊是口字旁。' },
      { id: 's10', meaning: '「比＿」是用一樣東西說明另一樣東西。', sentence: '這是一個很好的比＿。', frame: '比＿', options: ['喻', '輸'], answer: '喻', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「喻」；「輸」是輸贏的輸，左邊是車字旁。' },
      { id: 's11', meaning: '「＿車」是坐上車子去別的地方。', sentence: '我們＿車去動物園。', frame: '＿車', options: ['搭', '塔'], answer: '搭', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「搭」；「塔」是燈塔的塔，左邊是土字旁。' },
      { id: 's12', meaning: '「燈＿」是海邊指引船隻、晚上會發光的高樓。', sentence: '海邊有一座白色的燈＿。', frame: '燈＿', options: ['塔', '搭'], answer: '塔', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「塔」；「搭」是搭車的搭，左邊是提手旁。' }
    ],
    listen: [
      { id: 'l1', text: '腳踩過留下的印子，也指去過的地方。', answer: 0, options: [{ text: '足跡', img: 'footprints.png' }, { text: '模樣', img: 'appearance.png' }, { text: '鍵盤', img: 'keyboard.png' }, { text: '危機', img: 'crisis.png' }] },
      { id: 'l2', text: '最後想要到達之處。', answer: 0, options: [{ text: '目的地', img: 'destination.png' }, { text: '國度', img: 'nations.png' }, { text: '饑荒', img: 'famine.png' }, { text: '願景', img: 'vision.png' }] },
      { id: 'l3', text: '農作物收成不好，大家沒東西吃。', answer: 0, options: [{ text: '饑荒', img: 'famine.png' }, { text: '保鮮', img: 'keep-fresh.png' }, { text: '分配', img: 'distribute.png' }, { text: '移動', img: 'moving.png' }] },
      { id: 'l4', text: '讓食物放很久也不壞。', answer: 0, options: [{ text: '保鮮', img: 'keep-fresh.png' }, { text: '瞬間', img: 'instant.png' }, { text: '變遷', img: 'climate-change.png' }, { text: '搭上', img: 'board.png' }] },
      { id: 'l5', text: '一眨眼那麼短，非常快。', answer: 0, options: [{ text: '瞬間', img: 'instant.png' }, { text: '平均', img: 'equal-share.png' }, { text: '傳輸', img: 'transmit.png' }, { text: '攜手', img: 'hand-in-hand.png' }] },
      { id: 'l6', text: '每個人分到的一樣多。', answer: 0, options: [{ text: '平均', img: 'equal-share.png' }, { text: '惡化', img: 'worsen.png' }, { text: '足跡', img: 'footprints.png' }, { text: '眨眼', img: 'wink.png' }] },
      { id: 'l7', text: '情況越來越壞。', answer: 0, options: [{ text: '惡化', img: 'worsen.png' }, { text: '導致', img: 'cause.png' }, { text: '模樣', img: 'appearance.png' }, { text: '國度', img: 'nations.png' }] },
      { id: 'l8', text: '心裡希望未來會變成的美好樣子。', answer: 0, options: [{ text: '願景', img: 'vision.png' }, { text: '危機', img: 'crisis.png' }, { text: '鍵盤', img: 'keyboard.png' }, { text: '目的地', img: 'destination.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼做（疊字）', noun: '做什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出他怎麼做，說說看。',
      /* 短語一：AA 的＋做什麼（課文的「輕輕的唱著歌」「悄悄的眨著眼」，這裡換成自己寫的例子） */
      intro: { example: '靜靜的看著書', img: 'pl-read-quiet.png',
        parts: [{ text: '靜靜', role: '怎麼做（疊字）' }, { text: '的' }, { text: '看著書', role: '做什麼' }],
        explain: '用兩個一樣的字說出怎麼做，加上「的」，最後說做什麼。' },
      pick: [
        { id: 'ph1', img: 'pl-read-quiet.png', before: '', join: '的', noun: '看著書', ask: '怎麼樣的看著書', look: '再看看圖片，小朋友坐在角落看書，一點聲音也沒有。', options: ['靜靜', '大大', '吵吵', '胖胖'], clue: '提示：一點聲音也沒有。', explain: '答案是「靜靜」，是「靜靜的看著書」。' },
        { id: 'ph2', img: 'pl-cat-sneak.png', before: '', join: '的', noun: '走過去', ask: '怎麼樣的走過去', look: '再看看圖片，小貓放輕腳步，不讓老鼠發現。', options: ['悄悄', '重重', '大大', '吵吵'], clue: '提示：小貓不想被發現。', explain: '答案是「悄悄」，是「悄悄的走過去」。' },
        { id: 'ph3', img: 'pl-run-fast.png', before: '', join: '的', noun: '跑回家', ask: '怎麼樣的跑回家', look: '再看看圖片，天快下雨了，弟弟跑得好急。', options: ['快快', '慢慢', '靜靜', '輕輕'], clue: '提示：弟弟跑得很急。', explain: '答案是「快快」，是「快快的跑回家」。' },
        { id: 'ph4', img: 'pl-pat-puppy.png', before: '', join: '的', noun: '摸著小狗', ask: '怎麼樣的摸著小狗', look: '再看看圖片，妹妹小心的摸小狗，不敢太用力。', options: ['輕輕', '重重', '快快', '大大'], clue: '提示：妹妹不敢太用力。', explain: '答案是「輕輕」，是「輕輕的摸著小狗」。' },
        { id: 'ph5', img: 'pl-turtle-walk.png', before: '', join: '的', noun: '爬著', ask: '怎麼樣的爬著', look: '再看看圖片，烏龜一步一步，爬得好慢。', options: ['慢慢', '快快', '高高', '偷偷'], clue: '提示：烏龜爬得很慢。', explain: '答案是「慢慢」，是「慢慢的爬著」。' },
        { id: 'ph6', img: 'pl-secret-candy.png', before: '', join: '的', noun: '吃糖果', ask: '怎麼樣的吃糖果', look: '再看看圖片，弟弟躲在門後面吃糖果，不想被媽媽看到。', options: ['偷偷', '大大', '慢慢', '高高'], clue: '提示：弟弟不想被發現。', explain: '答案是「偷偷」，是「偷偷的吃糖果」。' }
      ],
      say: [],
      /* 第二個短語：A一A＋什麼（課文的「敲一敲鍵盤」） */
      phrase2: {
        intro: { example: '敲一敲鍵盤', img: 'pq-type.png',
          parts: [{ text: '敲一敲', role: '做什麼動作' }, { text: '鍵盤', role: '什麼' }],
          explain: '把動作說兩次，中間加「一」，表示做一下下，後面說是什麼東西。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-type.png', before: '', join: '', noun: '鍵盤', ask: '對鍵盤做什麼', look: '再看看圖片，手指在鍵盤上按來按去。', options: ['敲一敲', '吃一吃', '喝一喝', '聞一聞'], clue: '提示：手指在鍵盤上做什麼？', explain: '答案是「敲一敲」，完整的短語是「敲一敲鍵盤」。' },
          { id: 'p2-pq2', img: 'pq-smell-flower.png', before: '', join: '', noun: '花香', ask: '對花香做什麼', look: '再看看圖片，妹妹把鼻子靠近花朵。', options: ['聞一聞', '敲一敲', '踢一踢', '寫一寫'], clue: '提示：用鼻子做什麼？', explain: '答案是「聞一聞」，完整的短語是「聞一聞花香」。' },
          { id: 'p2-pq3', img: 'pq-taste-soup.png', before: '', join: '', noun: '湯', ask: '對湯做什麼', look: '再看看圖片，媽媽用湯匙舀起一點湯，放進嘴裡。', options: ['嘗一嘗', '踢一踢', '敲一敲', '剪一剪'], clue: '提示：用嘴巴試試味道。', explain: '答案是「嘗一嘗」，完整的短語是「嘗一嘗湯」。' },
          { id: 'p2-pq4', img: 'pq-wave-hand.png', before: '', join: '', noun: '小手', ask: '對小手做什麼', look: '再看看圖片，小朋友對著好朋友，把手左右擺動。', options: ['揮一揮', '吃一吃', '聞一聞', '洗一洗'], clue: '提示：跟朋友說再見時，手怎麼動？', explain: '答案是「揮一揮」，完整的短語是「揮一揮小手」。' },
          { id: 'p2-pq5', img: 'pq-knock-door.png', before: '', join: '', noun: '門', ask: '對門做什麼', look: '再看看圖片，小朋友舉起手，在門上叩叩叩。', options: ['敲一敲', '喝一喝', '吹一吹', '嘗一嘗'], clue: '提示：要進別人房間前，先對門做什麼？', explain: '答案是「敲一敲」，完整的短語是「敲一敲門」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-type.png', parts: ['敲一敲', '鍵盤'] },
          { id: 'pq2', img: 'pq-smell-flower.png', parts: ['聞一聞', '花香'] },
          { id: 'pq3', img: 'pq-taste-soup.png', parts: ['嘗一嘗', '湯'] },
          { id: 'pq4', img: 'pq-wave-hand.png', parts: ['揮一揮', '小手'] },
          { id: 'pq5', img: 'pq-knock-door.png', parts: ['敲一敲', '門'] }
        ]
      },
      words: [
        { word: '科技', meaning: '用科學知識發明出來、讓生活更方便的東西和方法。', img: 'technology.png' },
        { word: '期盼', meaning: '心裡很想要、一直等著某件事發生。', img: 'hope.png' }
      ],
      choose: [
        { id: 'pw1', word: '科技', options: ['現在的科技很進步，手機可以視訊。', '我科技了一顆蘋果。'], clue: '提示：想一想，「科技」是不是讓生活更方便的發明？', explain: '第一句用得對：手機視訊是科技。「科技了一顆蘋果」說不通。' },
        { id: 'pw2', word: '期盼', options: ['我期盼暑假快點到來。', '我把期盼放進鉛筆盒。'], clue: '提示：想一想，「期盼」是不是心裡很想要、等著它發生？', explain: '第一句用得對：很想要暑假快到。期盼不能放進鉛筆盒。' }
      ],
      make: [
        { id: 'pm1', word: '科技', clue: '提示：想想看，生活中有什麼方便的科技？', model: '有了科技，我們可以用電腦和遠方的朋友聊天。' },
        { id: 'pm2', word: '期盼', clue: '提示：想想看，你最期盼什麼事？', model: '我期盼生日那天能收到一本新的故事書。' }
      ]
    },
    pattern: [
      { key: 'youde', id: 'yd', title: '有的……，有的……', img: 'youde.png',
        meaning: '把一群人或東西分成幾部分，用「有的」一個一個說出他們的樣子。',
        examples: ['公園裡的人，有的在散步，有的在跑步。'],
        match: [
          { id: 'pt-yd-m1', img: 'pt-recess.png', front: '下課時，同學們有的在聊天，', options: ['有的在跳繩。', '有的是星期一。', '有的很好吃。'], clue: '提示：同學們另一部分在做什麼？', explain: '答案是「有的在跳繩」：同學們分成兩部分，各做不同的事。' },
          { id: 'pt-yd-m2', img: 'pt-fruit-basket.png', front: '籃子裡的水果，有的是紅色的，', options: ['有的是黃色的。', '有的在上課。', '有的會唱歌。'], clue: '提示：另一部分的水果是什麼顏色？', explain: '答案是「有的是黃色的」：水果有不同的顏色。' },
          { id: 'pt-yd-m3', img: 'pt-weather-map.png', front: '今天的天氣，有的地方出太陽，', options: ['有的地方下大雨。', '有的地方是我的。', '有的地方在吃飯。'], clue: '提示：另一些地方的天氣怎麼樣？', explain: '答案是「有的地方下大雨」：不同地方天氣不一樣。' }
        ],
        conj: [
          { id: 'pt-yd-c1', full: '花園裡的花，有的是紅的，有的是白的。', img: 'pt-garden.png', sentence: '花園裡的花，＿＿是紅的，＿＿是白的。', options: ['有的……有的……', '會不會……就……', '……便……'], clue: '提示：把花分成兩部分，用一樣的詞說。數數看有幾個空格。', explain: '答案是「有的……有的……」：花有紅的也有白的。' },
          { id: 'pt-yd-c2', full: '圖書館裡的人，有的在看書，有的在寫功課。', img: 'pt-library.png', sentence: '圖書館裡的人，＿＿在看書，＿＿在寫功課。', options: ['有的……有的……', '會不會……就……', '……便……'], clue: '提示：把人分成兩部分，用一樣的詞說。數數看有幾個空格。', explain: '答案是「有的……有的……」：大家做不同的事。' },
          { id: 'pt-yd-c3', full: '天上的雲，有的像綿羊，有的像小船。', img: 'pt-clouds.png', sentence: '天上的雲，＿＿像綿羊，＿＿像小船。', options: ['有的……有的……', '會不會……就……', '……便……'], clue: '提示：把雲分成兩部分，用一樣的詞說。數數看有幾個空格。', explain: '答案是「有的……有的……」：雲有不同的形狀。' }
        ],
        half: [
          { id: 'pt-yd-h1', front: '動物園裡的動物，有的在睡覺，', clue: '提示：另一些動物在做什麼？記得要說「有的」。', model: '有的在吃東西。' },
          { id: 'pt-yd-h2', front: '班上的同學，有的喜歡畫畫，', clue: '提示：另一些同學喜歡什麼？記得要說「有的」。', model: '有的喜歡打球。' }
        ],
        whole: [
          { id: 'pt-yd-w1', clue: '提示：先說一群人或東西，再用兩個「有的」說出他們不同的樣子。', model: '操場上的同學，有的在跑步，有的在盪鞦韆。' }
        ] },
      { key: 'huibuhui', id: 'hb', title: '會不會……，就……', img: 'huibuhui.png',
        meaning: '用「會不會」說出一個想像，再用「就」說出想像中的結果。',
        examples: ['未來會不會坐上飛天車，就能很快到學校？'],
        match: [
          { id: 'pt-hb-m1', img: 'pt-robot-chores.png', front: '未來會不會有機器人，', options: ['就能幫我們做家事？', '就是一個星期天？', '就坐著吃起早餐？'], clue: '提示：有了機器人，就能怎麼樣？', explain: '答案是「就能幫我們做家事」：想像有機器人以後的結果。' },
          { id: 'pt-hb-m2', img: 'pt-magic-pill.png', front: '會不會吃一顆神奇藥丸，', options: ['就能聽懂動物說話？', '就是藍色藥丸呢？', '就搬家住到臺北？'], clue: '提示：吃了神奇藥丸，就能怎麼樣？', explain: '答案是「就能聽懂動物說話」：想像吃藥丸以後的結果。' },
          { id: 'pt-hb-m3', img: 'pt-wings.png', front: '會不會裝上一對翅膀，', options: ['就能像小鳥一樣飛？', '就是一本故事書？', '就變得非常好吃？'], clue: '提示：裝上翅膀，就能怎麼樣？', explain: '答案是「就能像小鳥一樣飛」：想像有翅膀以後的結果。' }
        ],
        conj: [
          { id: 'pt-hb-c1', full: '會不會按一個按鈕，就能變出一桌好菜？', img: 'pt-button-food.png', sentence: '＿＿＿按一個按鈕，＿能變出一桌好菜？', options: ['會不會……就……', '有的……有的……', '……便……'], clue: '提示：先說一個想像，再說想像的結果。數數看有幾個空格。', explain: '答案是「會不會……就……」：想像按按鈕的結果。' },
          { id: 'pt-hb-c2', full: '會不會坐上時光機，就能回到恐龍時代？', img: 'pt-time-machine.png', sentence: '＿＿＿坐上時光機，＿能回到恐龍時代？', options: ['會不會……就……', '有的……有的……', '……便……'], clue: '提示：先說一個想像，再說想像的結果。數數看有幾個空格。', explain: '答案是「會不會……就……」：想像坐時光機的結果。' },
          { id: 'pt-hb-c3', full: '會不會戴上神奇眼鏡，就能看見小精靈？', img: 'pt-magic-glasses.png', sentence: '＿＿＿戴上神奇眼鏡，＿能看見小精靈？', options: ['會不會……就……', '有的……有的……', '……便……'], clue: '提示：先說一個想像，再說想像的結果。數數看有幾個空格。', explain: '答案是「會不會……就……」：想像戴眼鏡的結果。' }
        ],
        half: [
          { id: 'pt-hb-h1', front: '未來會不會有飛天腳踏車，', clue: '提示：有了飛天腳踏車，就能怎麼樣？記得要說「就」。', model: '就能飛過高山去旅行？' },
          { id: 'pt-hb-h2', front: '會不會打開一本魔法書，', clue: '提示：打開魔法書，就會發生什麼事？記得要說「就」。', model: '就能走進故事裡面？' }
        ],
        whole: [
          { id: 'pt-hb-w1', clue: '提示：先用「會不會」說一個想像，再用「就」說出想像中的結果。', model: '會不會吹一下魔法笛子，就能讓花朵都開出來？' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇，想知道答案。', example: '課文一開始就問「未來還有多遠？未來是什麼模樣？」，讓人想跟著一起想像。',
          show: { sentence: '未來的學校，會是什麼樣子呢？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道一百年後的人怎麼上學嗎？', answer: true, clue: '提示：這句話有沒有用問句，引起別人的好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '我每天走路上學。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['外星人長什麼樣子呢？', '外星人住在很遠的地方。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「外星人長什麼樣子呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p2', options: ['機器人會不會也想睡覺？', '機器人會幫忙打掃。'], clue: '提示：哪一句有問號，讓人想知道答案？', explain: '「機器人會不會也想睡覺？」是設問。' },
            { id: 'rh-qu-p3', options: ['月亮上能不能種菜？', '月亮很亮。', '月亮圓圓的。'], clue: '提示：哪一句是在問問題？', explain: '「月亮上能不能種菜？」是設問：讓人跟著想答案。' },
            { id: 'rh-qu-p4', options: ['海底城市會有多美？', '海裡有很多魚。', '我喜歡去海邊。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「海底城市會有多美？」是設問。' },
            { id: 'rh-qu-p5', options: ['為什麼地球越來越熱？', '今天很熱。', '我開了電扇。', '夏天到了。'], clue: '提示：哪一句有問號，讓人想知道答案？', explain: '「為什麼地球越來越熱？」是設問：讓人想知道原因。' },
            { id: 'rh-qu-p6', options: ['未來的車子會飛嗎？', '爸爸開車上班。', '車子是紅色的。', '路上有很多車。'], clue: '提示：哪一句是在問問題？', explain: '「未來的車子會飛嗎？」是設問。' }
          ] },
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞重複說，讀起來有節奏。', example: '課文說「我想問問星星，我想問問微風」，還有「輕輕的」、「悄悄的」、「偷偷的」。',
          show: { sentence: '小星星一閃一閃，輕輕的對我眨眼。', mark: ['一閃一閃', '輕輕'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '我想看看月亮，我想看看大海。', answer: true, mark: ['我想看看', '我想看看'], clue: '提示：找找看，有沒有同樣的詞重複說？', explain: '是類疊：「我想看看」說了兩次。' },
            { id: 'rh-rp-y2', sentence: '我想去海邊。', answer: false, clue: '提示：仔細聽，有沒有同樣的字一直重複？', explain: '不是類疊：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['風兒輕輕的吹，花兒慢慢的開。', '風吹過來，花開了。'], mark: ['輕輕', '慢慢'], clue: '提示：哪一句有同樣的字重複說？', explain: '「輕輕」、「慢慢」重複了字，是類疊。' },
            { id: 'rh-rp-p2', options: ['機器人走來走去，忙個不停。', '機器人在工作。'], mark: ['走來走去'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「走來走去」重複了「走」，是類疊。' },
            { id: 'rh-rp-p3', options: ['一顆顆星星掛在天上。', '天上有星星。', '星星像鑽石。'], mark: ['一顆顆'], clue: '提示：哪一句有同樣的字重複說？', explain: '「一顆顆」重複了字，是類疊。' },
            { id: 'rh-rp-p4', options: ['我們手牽手，一步一步向前走。', '我們向前走。', '路很長。'], mark: ['一步一步'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「一步一步」重複了詞，是類疊。' },
            { id: 'rh-rp-p5', options: ['妹妹笑嘻嘻的，跳啊跳啊跳。', '妹妹在跳舞。', '妹妹很開心。', '妹妹穿裙子。'], mark: ['跳啊跳啊跳'], clue: '提示：哪一句有同樣的字重複說？', explain: '「跳啊跳啊跳」重複了字，是類疊。' },
            { id: 'rh-rp-p6', options: ['藍藍的天，白白的雲。', '天空很美。', '今天天氣好。', '我在看天空。'], mark: ['藍藍', '白白'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「藍藍」、「白白」重複了字，是類疊。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '一百年後的地球，會是什麼樣子呢？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh2', sentence: '你相信有一天人可以住在火星上嗎？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh3', sentence: '我想飛飛看，我想跑跑看。', answer: '類疊', mark: ['我想', '我想'], clue: '提示：找找看，有沒有同樣的字重複說？', explain: '答案是「類疊」：「我想」和「飛飛」、「跑跑」都重複了。' },
        { id: 'rh4', sentence: '小鳥高高興興的唱著歌。', answer: '類疊', mark: ['高高興興'], clue: '提示：仔細聽，有沒有重複的字，讀起來很有節奏？', explain: '答案是「類疊」：「高高興興」重複了字。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S07 = d; }
})(this);

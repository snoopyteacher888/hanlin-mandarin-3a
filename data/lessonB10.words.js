/* 三下第 10 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['飛行員和小王子', '小綠人和小紅人', '小新和媽媽', '中國人和日本人'], paras: [1, 1], why: '劇本一開始就寫：人物是飛行員和小王子。' },
      { id: 'wh-shi', key: '事', options: ['飛行員替小王子畫羊', '小王子教飛行員開飛機', '飛行員在沙漠找水', '小王子在星球上種花'], paras: [3, 4], why: '小王子請飛行員畫羊，畫了好幾次，最後畫了一個寵物箱。' },
      { id: 'wh-time', key: '時', options: ['飛行員遇見小王子的時候', '過年的晚上', '放學以後', '很久很久以後'], paras: [1, 1], why: '旁白說，飛行員在沙漠中遇見了小王子，故事就從這時候開始。' },
      { id: 'wh-di', key: '地', options: ['撒哈拉沙漠', '海邊', '學校', '小王子的星球'], paras: [1, 1], why: '劇本寫著：地點是撒哈拉沙漠。' },
      { id: 'wh-wu', key: '物', options: ['飛行員畫的圖畫', '一架飛機', '一朵玫瑰花', '一本故事書'], paras: [2, 4], why: '整齣戲都在說飛行員畫的圖：像帽子的蛇、好幾隻羊和寵物箱。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['小王子住的星球大不大？', '星球上的草多不多？羊吃很多會怎麼樣？'], why: '小王子的星球很小，草不多。如果小羊是大胃王，草就不夠牠吃，所以小王子很擔心。' },
      qj: { think: ['箱子裡真的看得到羊嗎？', '小王子是用眼睛看，還是用想像去看？'], why: '箱子上只有小洞，看不到羊。小王子用想像力和心去看，就看到了他想要的小羊，所以飛行員說他了不起。' }
    },
    talkChoices: {
      k1: { good: ['我希望住著一隻小兔子，因為牠軟軟的很可愛。', '我希望住著一隻小貓，因為牠會陪我玩。'], bad: ['我希望寵物箱很大很漂亮，上面有個蝴蝶結。', '我鄰居家有一隻黑狗，因為牠晚上會看門。'], why: '題目問希望住著什麼動物。「很大很漂亮」說的是箱子；「鄰居家有一隻黑狗」不是你希望住在箱子裡的寵物。' },
      k2: { good: ['用心看畫就是用想像力去看，我用心看雲，看到一隻龍。', '用心看就是很仔細的看，我用心看螞蟻搬家，看了好久。'], bad: ['用心看畫就是走進美術館，看到牆上掛著很多很漂亮的圖。', '我用心看卡通，看到眼睛很痠，媽媽叫我快點去休息睡覺。'], why: '用心看是仔細看、用想像力看。「走進美術館」只說去哪裡看；「眼睛很痠」只是看很久。' }
    },
    hanzi: [
      { id: 'h-員', combo: { type: '會意字', pict: '上面是「口」，像一個圓圓的口，下面是「貝」。後來用來說做某種工作的人，像店員、飛行員。' }, char: '員', zhuyin: 'ㄩㄢˊ', radical: '口', strokes: 10, words: ['飛行員', '店員'], say: '員，店員的員', cloze: '店＿', img: 'pilot.png', options: ['員', '買', '貝', '圓'], clue: '這個字的上面是「口」，下面是「貝」，外面沒有大方框。', explain: '答案是「員」；「買」的上面是「罒」，「貝」的上面沒有口，「圓」的外面多了大方框。', parts: ['口', '貝'], story: '上面是「口」，下面是「貝」。後來用來說做某種工作的人：在店裡工作的是店員，開飛機的是飛行員。', sentence: '店員親切的招呼客人。' },
      { id: 'h-幕', combo: { layout: 'tb', parts: [['莫', 's', ''], ['巾', 'm', '布']] }, char: '幕', zhuyin: 'ㄇㄨˋ', radical: '巾', strokes: 14, words: ['幕起', '布幕'], say: '幕，布幕的幕', cloze: '布＿', img: 'curtain-up.png', options: ['幕', '墓', '慕', '暮'], clue: '這個字的上面是「莫」，下面是「巾」。', explain: '答案是「幕」；「墓」的下面是「土」，「慕」的下面像「小」，「暮」的下面是「日」。', parts: ['莫', '巾'], story: '上面的「莫」念起來像「幕」，下面的「巾」是一塊布。舞臺上掛著的大塊布，就是「幕」。', sentence: '表演開始了，紅色的布幕慢慢拉開。', build: { layout: 'tb', show: ['莫', '？'], answer: '巾', options: ['巾', '土', '日', '心'], clue: '想一想：舞臺上拉開的是一大塊布，下面放什麼部首？' } },
      { id: 'h-無', combo: { type: '象形字', pict: '很久以前，「無」像一個人拿著東西在跳舞。後來借來說「沒有」。' }, char: '無', zhuyin: 'ㄨˊ', radical: '火', strokes: 12, words: ['一望無際', '無聊'], say: '無，無聊的無', cloze: '＿聊', img: 'endless-sand.png', options: ['無', '舞', '撫', '蕪'], clue: '這個字的下面是四點，上面沒有草字頭，旁邊也沒有提手旁。', explain: '答案是「無」；「舞」的下面是「舛」，「撫」的左邊多了提手旁，「蕪」的上面多了草字頭。', parts: ['無'], story: '很久以前，「無」像一個人拿著東西跳舞。後來借來說「沒有」：沒有事做是無聊，看不到邊是一望無際。', sentence: '下雨天不能出去玩，好無聊。' },
      { id: 'h-際', combo: { layout: 'lr', parts: [['阝', 'm', '土山'], ['祭', 's', '']] }, char: '際', zhuyin: 'ㄐㄧˋ', radical: '阜', strokes: 14, words: ['一望無際', '國際'], say: '際，國際的際', cloze: '國＿', img: 'endless-sand.png', options: ['際', '祭', '察', '擦'], clue: '這個字的左邊是「阝」，右邊是「祭」。', explain: '答案是「際」；「祭」的左邊沒有「阝」，「察」的上面是寶蓋頭，「擦」的左邊是提手旁。', parts: ['阝', '祭'], story: '左邊的「阝」像土山，右邊的「祭」念起來有點像「際」。兩座山碰在一起的地方，就是邊界，也就是「際」。', sentence: '爸爸要去參加國際比賽。', build: { layout: 'lr', show: ['？', '祭'], answer: '阝', options: ['阝', '宀', '扌', '木'], clue: '想一想：很久以前，兩座土山相接的地方是邊界，左邊放什麼部首？' } },
      { id: 'h-幅', combo: { layout: 'lr', parts: [['巾', 'm', '布'], ['畐', 's', '']] }, char: '幅', zhuyin: 'ㄈㄨˊ', radical: '巾', strokes: 12, words: ['幅', '一幅'], say: '幅，一幅畫的幅', cloze: '一＿', img: 'one-painting.png', options: ['幅', '福', '富', '副'], clue: '這個字的左邊是「巾」，右邊是「畐」。', explain: '答案是「幅」；「福」的左邊是示字旁，「富」的上面是寶蓋頭，「副」的右邊是立刀旁。', parts: ['巾', '畐'], story: '左邊的「巾」是一塊布，右邊的「畐」念起來像「幅」。很久以前，畫是畫在布上，一塊布、一張畫，就說「一幅」。', sentence: '牆上掛著一幅山水畫。', build: { layout: 'lr', show: ['？', '畐'], answer: '巾', options: ['巾', '示', '宀', '刂'], clue: '想一想：很久以前，畫是畫在布上，左邊放什麼部首？' } },
      { id: 'h-帽', combo: { layout: 'lr', parts: [['巾', 'm', '布'], ['冒', 's', '']] }, char: '帽', zhuyin: 'ㄇㄠˋ', radical: '巾', strokes: 12, words: ['帽子', '草帽'], say: '帽，草帽的帽', cloze: '草＿', img: 'hat.png', options: ['帽', '冒', '帕', '幅'], clue: '這個字的左邊是「巾」，右邊是「冒」。', explain: '答案是「帽」；「冒」的左邊沒有巾，「帕」的右邊是「白」，「幅」的右邊是「畐」。', parts: ['巾', '冒'], story: '左邊的「巾」是布，右邊的「冒」念起來像「帽」。用布做成、戴在頭上的東西，就是「帽」。', sentence: '夏天出門要戴草帽。', build: { layout: 'lr', show: ['？', '冒'], answer: '巾', options: ['巾', '日', '目', '木'], clue: '想一想：很久以前，頭上戴的東西是用布做的，左邊放什麼部首？' } },
      { id: 'h-圖', combo: { type: '形聲字', pict: '外面是大方框，像一張地圖的邊，裡面的「啚」像地圖上的村子。畫在紙上的地圖，就是「圖」。' }, char: '圖', zhuyin: 'ㄊㄨˊ', radical: '囗', strokes: 14, words: ['圖畫', '地圖'], say: '圖，地圖的圖', cloze: '地＿', img: 'drawing.png', options: ['圖', '國', '園', '團'], clue: '這個字的外面是大方框，裡面是「啚」。', explain: '答案是「圖」；「國」的裡面是「或」，「園」的裡面是「袁」，「團」的裡面是「專」。', parts: ['囗', '啚'], story: '外面的大方框像地圖的邊，裡面像地圖上的村子和田地。畫在紙上的畫和地圖，就是「圖」。', sentence: '我們看著地圖找路。' },
      { id: 'h-蛇', combo: { layout: 'lr', parts: [['虫', 'm', '蟲'], ['它', 's', '']] }, char: '蛇', zhuyin: 'ㄕㄜˊ', radical: '虫', strokes: 11, words: ['蛇', '眼鏡蛇'], say: '蛇，眼鏡蛇的蛇', cloze: '眼鏡＿', img: 'snake.png', options: ['蛇', '它', '陀', '舵'], clue: '這個字的左邊是虫字旁，右邊是「它」。', explain: '答案是「蛇」；「它」的左邊沒有虫，「陀」的左邊是「阝」，「舵」的左邊是「舟」。', parts: ['虫', '它'], story: '左邊是虫字旁，右邊的「它」很久以前就是畫一條蛇。身體長長、沒有腳的動物，就是「蛇」。', sentence: '動物園裡有一條長長的大蛇。', build: { layout: 'lr', show: ['？', '它'], answer: '虫', options: ['虫', '阝', '舟', '木'], clue: '想一想：很久以前，牠被當成一種長長的蟲，左邊放什麼部首？' } },
      { id: 'h-鯨', combo: { layout: 'lr', parts: [['魚', 'm', '魚'], ['京', 's', '']] }, char: '鯨', zhuyin: 'ㄐㄧㄥ', radical: '魚', strokes: 19, words: ['鯨魚', '鯨豚'], say: '鯨，鯨豚的鯨', cloze: '＿豚', img: 'whale.png', options: ['鯨', '京', '景', '涼'], clue: '這個字的左邊是魚字旁，右邊是「京」。', explain: '答案是「鯨」；「京」的左邊沒有東西，「景」的上面是「日」，「涼」的左邊是三點水。', parts: ['魚', '京'], story: '左邊是魚字旁，右邊的「京」有「很大」的意思，念起來也像「鯨」。海裡最大、長得像魚的動物，就是「鯨」。', sentence: '我們搭船出海看鯨豚。', build: { layout: 'lr', show: ['？', '京'], answer: '魚', options: ['魚', '日', '氵', '口'], clue: '想一想：牠住在海裡，長得很像會游泳、有鰭的那種動物，左邊放什麼部首？' } },
      { id: 'h-瞪', combo: { layout: 'lr', parts: [['目', 'm', '眼睛'], ['登', 's', '']] }, char: '瞪', zhuyin: 'ㄉㄥˋ', radical: '目', strokes: 17, words: ['目瞪口呆', '瞪眼'], say: '瞪，瞪眼的瞪', cloze: '＿眼', img: 'stunned.png', options: ['瞪', '登', '燈', '凳'], clue: '這個字的左邊是目字旁，右邊是「登」。', explain: '答案是「瞪」；「登」的左邊沒有東西，「燈」的左邊是火字旁，「凳」的下面是「几」。', parts: ['目', '登'], story: '左邊是目字旁，和眼睛有關，右邊的「登」念起來像「瞪」。把眼睛張得大大的看，就是「瞪」。', sentence: '弟弟生氣的瞪了我一眼。', build: { layout: 'lr', show: ['？', '登'], answer: '目', options: ['目', '火', '几', '口'], clue: '想一想：張大眼睛看，左邊放什麼部首？' } },
      { id: 'h-呆', combo: { type: '會意字', pict: '上面是「口」，下面是「木」。像一個人張著嘴巴，像木頭一樣動也不動，就是「呆」。' }, char: '呆', zhuyin: 'ㄉㄞ', radical: '口', strokes: 7, words: ['目瞪口呆', '發呆'], say: '呆，發呆的呆', cloze: '發＿', img: 'stunned.png', options: ['呆', '杏', '困', '果'], clue: '這個字的上面是「口」，下面是「木」。', explain: '答案是「呆」；「杏」剛好相反，上面是「木」、下面是「口」，「困」是木在口裡面，「果」的上面是「田」。', parts: ['口', '木'], story: '上面是「口」，下面是「木」。一個人張著嘴，像木頭一樣站著不動，就是「呆」。', sentence: '他坐在窗邊發呆。' },
      { id: 'h-揮', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['軍', 's', '']] }, char: '揮', zhuyin: 'ㄏㄨㄟ', radical: '手', strokes: 12, words: ['揮動', '揮手'], say: '揮，揮手的揮', cloze: '＿手', img: 'wave-brush.png', options: ['揮', '輝', '渾', '軍'], clue: '這個字的左邊是提手旁，右邊是「軍」。', explain: '答案是「揮」；「輝」的左邊是「光」，「渾」的左邊是三點水，「軍」的左邊沒有東西。', parts: ['扌', '軍'], story: '左邊是提手旁，右邊的「軍」念起來有點像「揮」。用手把東西搖來搖去，就是「揮」。', sentence: '我向同學揮手說再見。', build: { layout: 'lr', show: ['？', '軍'], answer: '扌', options: ['扌', '氵', '光', '木'], clue: '想一想：搖來搖去要用身體的哪裡？左邊放這個部首。' } },
      { id: 'h-寵', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['龍', 's', '']] }, char: '寵', zhuyin: 'ㄔㄨㄥˇ', radical: '宀', strokes: 19, words: ['寵物', '寵愛'], say: '寵，寵愛的寵', cloze: '＿愛', img: 'pet.png', options: ['寵', '龍', '聾', '籠'], clue: '這個字的上面是寶蓋頭，下面是「龍」。', explain: '答案是「寵」；「龍」的上面沒有寶蓋頭，「聾」的下面是「耳」，「籠」的上面是竹字頭。', parts: ['宀', '龍'], story: '上面是寶蓋頭，像屋頂，下面的「龍」念起來有點像「寵」。養在家裡、被大家疼愛，就是「寵」。', sentence: '奶奶很寵愛小孫子。', build: { layout: 'tb', show: ['？', '龍'], answer: '宀', options: ['宀', '竹', '耳', '雨'], clue: '想一想：養在家裡被疼愛，上面放像屋頂的部首。' } },
      { id: 'h-既', combo: { type: '會意字', pict: '左邊像一碗飯，右邊像一個人吃飽了，轉過頭去。已經吃完了，就是「既」。' }, char: '既', zhuyin: 'ㄐㄧˋ', radical: '无', strokes: 9, words: ['既然', '既然如此'], say: '既，既然的既', cloze: '＿然', img: 'since-so.png', options: ['既', '即', '概', '慨'], clue: '這個字的左邊像一碗飯，右邊是「旡」。', explain: '答案是「既」；「即」的右邊是「卩」，「概」的左邊多了木字旁，「慨」的左邊多了豎心旁。', parts: ['皀', '旡'], story: '左邊像一碗飯，右邊像一個人吃飽了轉過頭。已經做完了，就是「既」；「既然」就是「已經是這樣了」。', sentence: '既然下雨了，我們就在家看書吧。' },
      { id: 'h-胃', combo: { layout: 'tb', parts: [['田', 's', ''], ['月', 'm', '身體']] }, char: '胃', zhuyin: 'ㄨㄟˋ', radical: '肉', strokes: 9, words: ['大胃王', '胃口'], say: '胃，胃口的胃', cloze: '＿口', img: 'big-eater.png', options: ['胃', '冒', '胄', '謂'], clue: '這個字的上面是「田」，下面是肉字旁的「月」。', explain: '答案是「胃」；「冒」的下面是「目」，「胄」的上面是「由」，「謂」的左邊多了言字旁。', parts: ['田', '月'], story: '上面的「田」像一個裝滿食物的袋子，下面的「月」是肉，和身體有關。肚子裡裝食物的袋子，就是「胃」。', sentence: '生病的時候，他沒有胃口。', build: { layout: 'tb', show: ['田', '？'], answer: '月', options: ['月', '目', '心', '土'], clue: '想一想：這是身體裡的器官，下面放什麼部首？' } },
      { id: 'h-瞧', combo: { layout: 'lr', parts: [['目', 'm', '眼睛'], ['焦', 's', '']] }, char: '瞧', zhuyin: 'ㄑㄧㄠˊ', radical: '目', strokes: 17, words: ['瞧', '瞧見'], say: '瞧，瞧見的瞧', cloze: '＿見', img: 'peek.png', options: ['瞧', '焦', '礁', '樵'], clue: '這個字的左邊是目字旁，右邊是「焦」。', explain: '答案是「瞧」；「焦」的左邊沒有東西，「礁」的左邊是石字旁，「樵」的左邊是木字旁。', parts: ['目', '焦'], story: '左邊是目字旁，和眼睛有關，右邊的「焦」念起來像「瞧」。用眼睛看，就是「瞧」。', sentence: '我瞧見一隻小鳥停在窗邊。', build: { layout: 'lr', show: ['？', '焦'], answer: '目', options: ['目', '石', '木', '口'], clue: '想一想：瞧就是看，左邊放什麼部首？' } },
      { id: 'h-豎', combo: { layout: 'tb', parts: [['臤', 's', ''], ['豆', 'm', '高腳盤']] }, char: '豎', zhuyin: 'ㄕㄨˋ', radical: '豆', strokes: 15, words: ['豎起', '豎立'], say: '豎，豎立的豎', cloze: '＿立', img: 'stand-up.png', options: ['豎', '堅', '賢', '緊'], clue: '這個字的上面是「臤」，下面是「豆」。', explain: '答案是「豎」；「堅」的下面是「土」，「賢」的下面是「貝」，「緊」的下面是「糸」。', parts: ['臤', '豆'], story: '下面的「豆」很久以前是一個高高的盤子，上面的「臤」有「站得很穩」的意思。直直的立起來，就是「豎」。', sentence: '公園門口豎立著一座雕像。', build: { layout: 'tb', show: ['臤', '？'], answer: '豆', options: ['豆', '土', '貝', '糸'], clue: '想一想：很久以前，下面是一個高腳的盤子，放什麼字？' } },
      { id: 'h-拇', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['母', 's', '']] }, char: '拇', zhuyin: 'ㄇㄨˇ', radical: '手', strokes: 8, words: ['大拇指', '拇指'], say: '拇，拇指的拇', cloze: '＿指', img: 'thumbs-up.png', options: ['拇', '母', '姆', '梅'], clue: '這個字的左邊是提手旁，右邊是「母」。', explain: '答案是「拇」；「母」的左邊沒有東西，「姆」的左邊是女字旁，「梅」的左邊是木字旁。', parts: ['扌', '母'], story: '左邊是提手旁，右邊的「母」念起來像「拇」。手上最粗、最大的那根手指，像媽媽一樣，就是「拇指」。', sentence: '他對我豎起拇指，說我好棒。', build: { layout: 'lr', show: ['？', '母'], answer: '扌', options: ['扌', '女', '木', '氵'], clue: '想一想：拇指長在身體的哪裡？左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-飛行員', word: '飛行員', meaning: '開飛機的人。', example: '＿＿＿穿著制服，走進飛機的駕駛艙。', img: 'pilot.png', options: ['飛行員', '寵物', '大拇指', '幅'] },
      { id: 'v-沙漠', word: '沙漠', meaning: '一大片都是沙子，很少下雨的地方。', example: '駱駝在＿＿裡慢慢的走。', img: 'desert.png', options: ['沙漠', '瞧', '保證', '鯨魚'] },
      { id: 'v-幕起', word: '幕起', meaning: '舞臺上的布拉開，戲開始了。', example: '＿＿了，演員一個一個走上舞臺。', img: 'curtain-up.png', options: ['幕起', '吞', '既然', '了不起'] },
      { id: 'v-一望無際', word: '一望無際', meaning: '看過去好大好大，看不到盡頭。', example: '站在海邊，看到＿＿＿＿的大海。', img: 'endless-sand.png', options: ['一望無際', '目瞪口呆', '大胃王', '飛行員'] },
      { id: 'v-幅', word: '幅', meaning: '算圖畫的單位，像「一張」。', example: '牆上掛著一＿漂亮的畫。', img: 'one-painting.png', options: ['幅', '吞', '瞧', '蛇'] },
      { id: 'v-帽子', cloze: true, clozeOptions: ['帽子', '鞋子', '襪子', '褲子'], word: '帽子', meaning: '戴在頭上的東西。', example: '太陽好大，出門記得戴＿＿。', img: 'hat.png', options: ['帽子', '豎起', '沙漠', '既然'] },
      { id: 'v-圖畫', word: '圖畫', meaning: '用筆畫出來的畫。', example: '妹妹把她畫的＿＿貼在冰箱上。', img: 'drawing.png', options: ['圖畫', '鯨魚', '揮動', '寵物'] },
      { id: 'v-吞', cloze: true, clozeOptions: ['吞', '吐', '咬', '舔'], word: '吞', meaning: '不咬碎，一口嚥下去。', example: '青蛙一口就把蟲子＿下去了。', img: 'swallow.png', options: ['吞', '幅', '瞧', '保證'] },
      { id: 'v-蛇', word: '蛇', meaning: '身體長長的，沒有腳，在地上扭來扭去爬的動物。', example: '草叢裡有一條＿，大家不要靠近。', img: 'snake.png', options: ['蛇', '帽子', '幕起', '大拇指'] },
      { id: 'v-鯨魚', word: '鯨魚', meaning: '住在海裡、身體非常大的動物，用肺呼吸。', example: '＿＿從海裡噴出高高的水柱。', img: 'whale.png', options: ['鯨魚', '沙漠', '圖畫', '了不起'] },
      { id: 'v-目瞪口呆', word: '目瞪口呆', meaning: '嚇了一大跳，眼睛張大、嘴巴說不出話。', example: '魔術師把鴿子變不見了，大家看得＿＿＿＿。', img: 'stunned.png', options: ['目瞪口呆', '一望無際', '大胃王', '飛行員'] },
      { id: 'v-揮動', cloze: true, clozeOptions: ['揮動', '藏起', '丟掉', '收好'], word: '揮動', meaning: '拿著東西搖來搖去。', example: '啦啦隊＿＿彩球，替選手加油。', img: 'wave-brush.png', options: ['揮動', '蛇', '幕起', '豎起'] },
      { id: 'v-保證', cloze: true, clozeOptions: ['保證', '忘記', '害怕', '後悔'], word: '保證', meaning: '說一定會做到，請別人放心。', example: '弟弟向媽媽＿＿，以後不再挑食。', img: 'promise.png', options: ['保證', '鯨魚', '帽子', '吞'] },
      { id: 'v-寵物', word: '寵物', meaning: '養在家裡、很疼愛的小動物。', example: '我家的＿＿是一隻黃色的小貓。', img: 'pet.png', options: ['寵物', '圖畫', '一望無際', '瞧'] },
      { id: 'v-既然', word: '既然', meaning: '已經是這樣了，那就……。', example: '＿＿你已經答應了，就要做到。', img: 'since-so.png', options: ['既然', '揮動', '沙漠', '幅'] },
      { id: 'v-大胃王', word: '大胃王', meaning: '很會吃、吃很多的人或動物。', example: '哥哥一口氣吃了三碗飯，真是＿＿＿。', img: 'big-eater.png', options: ['大胃王', '飛行員', '目瞪口呆', '豎起'] },
      { id: 'v-瞧', word: '瞧', meaning: '用眼睛看。', example: '你＿，天上有一道彩虹！', img: 'peek.png', options: ['瞧', '蛇', '吞', '寵物'] },
      { id: 'v-豎起', word: '豎起', meaning: '讓東西直直的立起來。', example: '小兔子＿＿耳朵，仔細的聽。', img: 'stand-up.png', options: ['豎起', '保證', '圖畫', '幕起'] },
      { id: 'v-大拇指', word: '大拇指', meaning: '手上最粗、最短的那一根手指。', example: '老師對我比了一個＿＿＿，說我好棒。', img: 'thumbs-up.png', options: ['大拇指', '大胃王', '飛行員', '既然'] },
      { id: 'v-了不起', cloze: true, clozeOptions: ['了不起', '不小心', '真糟糕', '好可惜'], word: '了不起', meaning: '非常厲害、非常棒。', example: '他一個人就把整面牆畫好了，真＿＿＿！', img: 'amazing.png', options: ['了不起', '揮動', '鯨魚', '帽子'] }
    ],
    charwords: [
      { id: 'cw-員', char: '員', img: 'cw-clerk.png', charMeaning: '做某種工作的人。', word: '店員', meaning: '在商店裡工作的人。', example: '＿＿親切的幫我把東西裝進袋子。', options: ['店員', '布幕', '地圖', '發呆'] },
      { id: 'cw-幕', char: '幕', img: 'cw-curtain.png', charMeaning: '掛起來的大塊布。', word: '布幕', meaning: '舞臺上掛著的大塊布。', example: '表演開始，紅色的＿＿慢慢拉開。', options: ['布幕', '無聊', '揮手', '拇指'] },
      { id: 'cw-無', char: '無', img: 'cw-bored.png', charMeaning: '沒有。', word: '無聊', meaning: '沒有事情做，覺得很悶。', example: '下雨天不能出去，弟弟覺得好＿＿。', options: ['無聊', '國際', '草帽', '寵愛'] },
      { id: 'cw-際', char: '際', img: 'cw-world-flags.png', charMeaning: '國家和國家之間。', word: '國際', meaning: '很多國家之間的。', example: '這是一場很多國家參加的＿＿比賽。', options: ['國際', '一幅畫', '眼鏡蛇', '胃口'] },
      { id: 'cw-幅', char: '幅', img: 'cw-landscape.png', charMeaning: '算圖畫的單位。', word: '一幅畫', meaning: '一張畫。', example: '客廳的牆上掛著＿＿＿。', options: ['一幅畫', '鯨豚', '瞪眼', '豎立'] },
      { id: 'cw-帽', char: '帽', img: 'cw-straw-hat.png', charMeaning: '戴在頭上的東西。', word: '草帽', meaning: '用草編成的帽子。', example: '農夫戴著＿＿在田裡工作。', options: ['草帽', '發呆', '店員', '既然如此'] },
      { id: 'cw-圖', char: '圖', img: 'cw-map.png', charMeaning: '畫出來的畫或圖。', word: '地圖', meaning: '畫出道路和地方的圖。', example: '我們看著＿＿找到了公園。', options: ['地圖', '揮手', '布幕', '瞧見'] },
      { id: 'cw-蛇', char: '蛇', img: 'cw-cobra.png', charMeaning: '長長沒有腳的動物。', word: '眼鏡蛇', meaning: '脖子張開時，背後有像眼鏡花紋的蛇。', example: '動物園裡的＿＿＿把脖子撐得好大。', options: ['眼鏡蛇', '寵愛', '無聊', '拇指'] },
      { id: 'cw-鯨', char: '鯨', img: 'cw-dolphin-watch.png', charMeaning: '海裡很大的動物。', word: '鯨豚', meaning: '鯨魚和海豚。', example: '我們搭船出海看＿＿。', options: ['鯨豚', '胃口', '國際', '草帽'] },
      { id: 'cw-瞪', char: '瞪', img: 'cw-glare.png', charMeaning: '張大眼睛看。', word: '瞪眼', meaning: '生氣的張大眼睛看人。', example: '兩隻貓互相＿＿，誰也不讓誰。', options: ['瞪眼', '豎立', '一幅畫', '店員'] },
      { id: 'cw-呆', char: '呆', img: 'cw-daydream.png', charMeaning: '傻傻的、不動。', word: '發呆', meaning: '什麼都不想，愣愣的坐著。', example: '他坐在窗邊＿＿，忘了寫功課。', options: ['發呆', '眼鏡蛇', '瞧見', '布幕'] },
      { id: 'cw-揮', char: '揮', img: 'cw-wave-bye.png', charMeaning: '搖來搖去。', word: '揮手', meaning: '把手舉起來搖一搖。', example: '我向奶奶＿＿說再見。', options: ['揮手', '地圖', '鯨豚', '無聊'] },
      { id: 'cw-寵', char: '寵', img: 'cw-grandma-love.png', charMeaning: '很疼愛。', word: '寵愛', meaning: '非常疼愛。', example: '奶奶很＿＿小孫子。', options: ['寵愛', '瞪眼', '既然如此', '國際'] },
      { id: 'cw-既', char: '既', img: 'cw-stay-home.png', charMeaning: '已經。', word: '既然如此', meaning: '已經是這樣了，那就……。', example: '雨下得好大，＿＿＿＿，我們就在家玩吧。', options: ['既然如此', '發呆', '店員', '豎立'] },
      { id: 'cw-胃', char: '胃', img: 'cw-no-appetite.png', charMeaning: '肚子裡裝食物的器官。', word: '胃口', meaning: '想吃東西的感覺。', example: '生病的時候，他一點＿＿也沒有。', options: ['胃口', '揮手', '草帽', '一幅畫'] },
      { id: 'cw-瞧', char: '瞧', img: 'cw-spot-bird.png', charMeaning: '看。', word: '瞧見', meaning: '看到。', example: '我＿＿一隻小鳥停在窗邊。', options: ['瞧見', '寵愛', '布幕', '鯨豚'] },
      { id: 'cw-豎', char: '豎', img: 'cw-statue.png', charMeaning: '直直的立起來。', word: '豎立', meaning: '直直的立在那裡。', example: '公園門口＿＿著一座雕像。', options: ['豎立', '眼鏡蛇', '胃口', '地圖'] },
      { id: 'cw-拇', char: '拇', img: 'cw-thumb.png', charMeaning: '手上最粗的手指。', word: '拇指', meaning: '手上最粗、最短的手指。', example: '小寶寶睡覺時會吸＿＿。', options: ['拇指', '瞪眼', '無聊', '既然如此'] }
    ],
    idioms: [
      { id: 'i-無濟於事', situationImg: 'id-spilled-milk.png',
        anim: { bg: 'home', a: { kid: ['😢', 30, 64, 14], milk: ['🥛', 56, 56, 10], cloth: ['🧽', 56, 72, 10, 'h'] },
          s: [['弟弟打翻了牛奶。', [['fall', 'milk']]],
            ['他坐在地上一直哭。', [['shake', 'kid']]],
            ['哭也沒有用，要趕快拿抹布擦乾淨。', [['in', 'cloth'], ['wig', 'cloth']]]] },
        idiom: '無濟於事', char: '無', meaning: '一點幫助也沒有。', example: '東西已經弄丟了，生氣也無濟於事。', situation: '弟弟打翻了牛奶，坐在地上一直哭，可是哭也沒有用。',
        fill: { options: ['火已經燒得好大，只用一杯水澆，根本＿＿＿＿。', '消防車趕到，一下子就把火撲滅，真是＿＿＿＿。'], clue: '提示：哪一句是一點幫助也沒有？', explain: '第一句用得對：一杯水對大火沒有幫助。消防車把火撲滅，是很有幫助。' } },
      { id: 'i-不修邊幅', situationImg: 'id-messy-uncle.png',
        anim: { bg: 'home', a: { man: ['🧔', 34, 62, 16], shirt: ['👕', 64, 66, 11], zz: ['💤', 34, 34, 9, 'h'] },
          s: [['叔叔的頭髮亂亂的。', [['wig', 'man']]],
            ['衣服皺皺的，扣子也扣錯了。', [['shake', 'shirt']]],
            ['他一點也不在意自己的樣子。', [['in', 'zz'], ['bob', 'man']]]] },
        idiom: '不修邊幅', char: '幅', meaning: '不注意自己的穿著和樣子，看起來亂亂的。', example: '畫家常常不修邊幅，一心只想著畫畫。', situation: '叔叔頭髮亂亂的，衣服皺皺的，一點也不在意自己的樣子。',
        fill: { options: ['他頭髮不梳、衣服也皺皺的，真是＿＿＿＿。', '他每天把衣服燙得整整齊齊，真是＿＿＿＿。'], clue: '提示：哪一句的人不在意自己的樣子？', explain: '第一句用得對：不梳頭、衣服皺皺的。衣服燙得整齊，是很注意自己的樣子。' } },
      { id: 'i-按圖索驥', situationImg: 'id-treasure-map.png',
        anim: {
          fix: { at: { map: [31, 62], gift: [84, 83] }, s: { 2: [['mv', 'kid', [58, 64, 1200]], ['mv', 'map', [69, 62, 1200]]] } },
          bg: 'park', a: { kid: ['🧒', 20, 64, 14], map: ['🗺️', 20, 38, 10], gift: ['🎁', 78, 68, 11, 'h'] },
          s: [['小明拿著一張藏寶圖。', [['pop', 'map']]],
            ['他照著圖上的路線一步一步走。', [['mv', 'kid', [62, 64, 1000]], ['mv', 'map', [62, 38, 1000]]]],
            ['果然找到了寶物！', [['in', 'gift'], ['jump', 'kid']]]] },
        idiom: '按圖索驥', char: '圖', meaning: '照著圖或線索去找東西。', example: '照著說明書按圖索驥，我把積木組好了。', situation: '小明拿著藏寶圖，照著圖上的路線走，果然找到了寶物。',
        fill: { options: ['照著地圖＿＿＿＿，我們很快找到露營區。', '他沒有地圖，在森林裡亂走，真是＿＿＿＿。'], clue: '提示：哪一句是照著圖去找？', explain: '第一句用得對：照著地圖去找。沒有地圖亂走，就不是照著圖找。' } },
      { id: 'i-畫蛇添足', situationImg: 'id-snake-legs.png',
        anim: { bg: 'desk', a: { kid: ['🧒', 28, 64, 14], snake: ['🐍', 62, 62, 14], foot: ['🦶', 62, 76, 8, 'h'], q: ['❓', 28, 36, 10, 'h'] },
          s: [['小華先畫好了一條蛇。', [['pop', 'snake']]],
            ['他覺得不夠，又幫蛇畫上了腳。', [['in', 'foot'], ['wig', 'foot']]],
            ['大家說：蛇哪有腳呢？', [['in', 'q'], ['shake', 'kid']]]] },
        idiom: '畫蛇添足', char: '蛇', meaning: '做了多餘的事，反而把事情弄壞了。', example: '作文已經寫得很好，再加這句就是畫蛇添足了。', situation: '小華畫好了一條蛇，又替蛇畫上腳，反而畫得不像蛇了。',
        fill: { options: ['蛋糕已經很漂亮，他又擠了一大堆奶油，真是＿＿＿＿。', '他忘了寫名字，老師提醒他補上，真是＿＿＿＿。'], clue: '提示：哪一句是做了多餘的事？', explain: '第一句用得對：蛋糕已經很漂亮，再加奶油是多餘的。補上名字是該做的事，不是多餘的。' } },
      { id: 'i-揮金如土', situationImg: 'id-waste-money.png',
        anim: { bg: 'room', a: { kid: ['🤑', 30, 64, 14], money: ['💸', 30, 38, 11], bag: ['🛍️', 64, 66, 12, 'h'] },
          s: [['他一拿到零用錢，', [['pop', 'money']]],
            ['馬上買了一大堆用不到的東西。', [['in', 'bag'], ['wig', 'bag']]],
            ['錢一下子就花光了！', [['out', 'money'], ['shake', 'kid']]]] },
        idiom: '揮金如土', char: '揮', meaning: '花錢像撒泥土一樣，非常浪費。', example: '他揮金如土，很快就把錢花光了。', situation: '他一拿到零用錢就買一大堆用不到的東西，錢一下子就花光了。',
        fill: { options: ['他一下子就把存了一年的錢花光，真是＿＿＿＿。', '她把零用錢存起來，捨不得亂花，真是＿＿＿＿。'], clue: '提示：哪一句是亂花錢、很浪費？', explain: '第一句用得對：一下子花光存了一年的錢。把錢存起來，是很節省。' } },
      { id: 'i-既往不咎', situationImg: 'id-forgive-friend.png',
        anim: { bg: 'school', a: { kid: ['🧒', 30, 64, 14], friend: ['👦', 70, 64, 14], pencil: ['✏️', 50, 70, 9], hands: ['🤝', 50, 36, 11, 'h'] },
          s: [['小明以前弄斷了小華的鉛筆。', [['shake', 'pencil']]],
            ['他向小華說對不起。', [['bow', 'kid']]],
            ['小華說：過去的事就算了，我們還是好朋友！', [['in', 'hands'], ['jump', 'friend']]]] },
        idiom: '既往不咎', char: '既', meaning: '以前做錯的事，不再追究責怪。', example: '他誠心道歉，老師決定既往不咎。', situation: '小明以前弄斷了小華的鉛筆，向他道歉，小華說過去的事就算了。',
        fill: { options: ['他已經改過了，我們就＿＿＿＿吧。', '他一直記著別人以前的錯，從不原諒，真是＿＿＿＿。'], clue: '提示：哪一句是原諒以前的錯？', explain: '第一句用得對：他改過了，就不再怪他。一直記著別人的錯，是不原諒。' } }
    ],
    fix: [
      { id: 'fx-員', char: '員', wrong: '圓', sentence: '店員親切的招呼客人。', options: ['員', '圓', '買'], clue: '這裡是說在店裡工作的人，想一想，哪一個字的外面沒有大方框？', explain: '要改成「員」。在店裡工作的人是「店員」；「圓」是圓形的圓。' },
      { id: 'fx-幕', char: '幕', wrong: '墓', sentence: '紅色的布幕慢慢拉開。', options: ['幕', '墓', '暮'], clue: '這裡是說舞臺上的大塊布，想一想，哪一個字的下面是「巾」？', explain: '要改成「幕」。舞臺上的布是「布幕」；「墓」的下面是「土」。' },
      { id: 'fx-無', char: '無', wrong: '舞', sentence: '下雨天好無聊。', options: ['無', '舞', '撫'], clue: '這裡是說沒有事做，想一想，哪一個字的下面是四點？', explain: '要改成「無」。沒事做覺得悶是「無聊」；「舞」是跳舞的舞。' },
      { id: 'fx-際', char: '際', wrong: '祭', sentence: '爸爸要去參加國際比賽。', options: ['際', '祭', '察'], clue: '這裡是說很多國家之間，想一想，哪一個字的左邊是「阝」？', explain: '要改成「際」。很多國家之間是「國際」；「祭」的左邊沒有「阝」。' },
      { id: 'fx-幅', char: '幅', wrong: '福', sentence: '牆上掛著一幅畫。', options: ['幅', '福', '副'], clue: '這裡是說算畫的單位，想一想，哪一個字的左邊是「巾」？', explain: '要改成「幅」。算畫的單位是「幅」；「福」是幸福的福。' },
      { id: 'fx-帽', char: '帽', wrong: '冒', sentence: '夏天出門要戴草帽。', options: ['帽', '冒', '帕'], clue: '這裡是說戴在頭上的東西，想一想，哪一個字的左邊是「巾」？', explain: '要改成「帽」。戴在頭上的是「草帽」；「冒」是感冒的冒。' },
      { id: 'fx-圖', char: '圖', wrong: '團', sentence: '我們看著地圖找路。', options: ['圖', '團', '園'], clue: '這裡是說畫出道路和地方、拿來找路的東西，想一想，哪一個字的裡面是「啚」？', explain: '要改成「圖」。畫出道路的是「地圖」；「團」是團體的團。' },
      { id: 'fx-蛇', char: '蛇', wrong: '它', sentence: '草叢裡有一條蛇。', options: ['蛇', '它', '陀'], clue: '這裡是說沒有腳的動物，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蛇」。沒有腳、長長的動物是「蛇」；「它」的左邊沒有虫。' },
      { id: 'fx-鯨', char: '鯨', wrong: '京', sentence: '我們搭船出海看鯨豚。', options: ['鯨', '京', '涼'], clue: '這裡是說海裡很大的動物，想一想，哪一個字的左邊是魚字旁？', explain: '要改成「鯨」。海裡很大的動物是「鯨豚」；「京」的左邊沒有東西。' },
      { id: 'fx-瞪', char: '瞪', wrong: '燈', sentence: '弟弟生氣的瞪了我一眼。', options: ['瞪', '燈', '登'], clue: '這裡是說張大眼睛看人，想一想，哪一個字的左邊是目字旁？', explain: '要改成「瞪」。張大眼睛看人是「瞪」；「燈」是電燈的燈。' },
      { id: 'fx-呆', char: '呆', wrong: '杏', sentence: '他坐在窗邊發呆。', options: ['呆', '杏', '果'], clue: '這裡是說愣愣的坐著，想一想，哪一個字的上面是「口」？', explain: '要改成「呆」。愣愣的坐著是「發呆」；「杏」的上面是「木」。' },
      { id: 'fx-揮', char: '揮', wrong: '輝', sentence: '我向同學揮手說再見。', options: ['揮', '輝', '軍'], clue: '這裡是說把手搖一搖，想一想，哪一個字的左邊是提手旁？', explain: '要改成「揮」。把手搖一搖是「揮手」；「輝」是光輝的輝。' },
      { id: 'fx-寵', char: '寵', wrong: '籠', sentence: '我家的寵物是一隻小貓。', options: ['寵', '籠', '龍'], clue: '這裡是說養在家裡的動物，想一想，哪一個字的上面是寶蓋頭？', explain: '要改成「寵」。養在家裡的動物是「寵物」；「籠」是鳥籠的籠。' },
      { id: 'fx-既', char: '既', wrong: '即', sentence: '既然你喜歡，就送給你吧。', options: ['既', '即', '概'], clue: '這裡是說已經是這樣了，想一想，哪一個字的右邊是「旡」？', explain: '要改成「既」。已經是這樣了是「既然」；「即」是立即的即。' },
      { id: 'fx-胃', char: '胃', wrong: '冒', sentence: '生病的時候，他沒有胃口。', options: ['胃', '冒', '謂'], clue: '這裡是說想吃東西的感覺，想一想，哪一個字的上面是「田」？', explain: '要改成「胃」。想吃東西的感覺是「胃口」；「冒」是感冒的冒。' },
      { id: 'fx-瞧', char: '瞧', wrong: '焦', sentence: '我瞧見一隻小鳥。', options: ['瞧', '焦', '樵'], clue: '這裡是說用眼睛看到，想一想，哪一個字的左邊是目字旁？', explain: '要改成「瞧」。看到是「瞧見」；「焦」是燒焦的焦。' },
      { id: 'fx-豎', char: '豎', wrong: '堅', sentence: '公園門口豎立著一座雕像。', options: ['豎', '堅', '賢'], clue: '這裡是說直直的立著，想一想，哪一個字的下面是「豆」？', explain: '要改成「豎」。直直的立著是「豎立」；「堅」是堅強的堅。' },
      { id: 'fx-拇', char: '拇', wrong: '姆', sentence: '他對我豎起拇指。', options: ['拇', '姆', '母'], clue: '這裡是說手上最粗的手指，想一想，哪一個字的左邊是提手旁？', explain: '要改成「拇」。手上最粗的手指是「拇指」；「姆」是保姆的姆。' }
    ],
    similar: [
      { id: 's1', meaning: '「布＿」是舞臺上掛著的大塊布。', sentence: '紅色的布＿慢慢拉開。', frame: '布＿', options: ['幕', '慕'], answer: '幕', clue: '提示：這個字的下面是「巾」。', explain: '答案是「幕」；「慕」是羨慕的慕，下面像「小」。' },
      { id: 's2', meaning: '「羨＿」是很想要別人有的東西。', sentence: '我好羨＿他有一隻小狗。', frame: '羨＿', options: ['慕', '幕'], answer: '慕', clue: '提示：這句話在說心裡想要，下面不是「巾」。', explain: '答案是「慕」；「幕」是布幕的幕，下面是「巾」。' },
      { id: 's3', meaning: '「草＿」是用草編成、戴在頭上遮太陽的東西。', sentence: '農夫戴著草＿工作。', frame: '草＿', options: ['帽', '冒'], answer: '帽', clue: '提示：這個字的左邊是「巾」。', explain: '答案是「帽」；「冒」是感冒的冒，左邊沒有巾。' },
      { id: 's4', meaning: '「感＿」是生病、打噴嚏、流鼻水。', sentence: '天氣變冷，小心感＿。', frame: '感＿', options: ['冒', '帽'], answer: '冒', clue: '提示：這句話在說生病，左邊沒有「巾」。', explain: '答案是「冒」；「帽」是帽子的帽，左邊是「巾」。' },
      { id: 's5', meaning: '「＿眼」是生氣的張大眼睛看人。', sentence: '兩隻貓互相＿眼。', frame: '＿眼', options: ['瞪', '燈'], answer: '瞪', clue: '提示：這個字的左邊是目字旁。', explain: '答案是「瞪」；「燈」是電燈的燈，左邊是火字旁。' },
      { id: 's6', meaning: '「電＿」是晚上照亮房間的東西。', sentence: '天黑了，快打開電＿。', frame: '電＿', options: ['燈', '瞪'], answer: '燈', clue: '提示：這句話在說照亮房間，左邊是火字旁。', explain: '答案是「燈」；「瞪」是瞪眼的瞪，左邊是目字旁。' },
      { id: 's7', meaning: '「＿手」是把手舉起來搖一搖。', sentence: '我向奶奶＿手說再見。', frame: '＿手', options: ['揮', '輝'], answer: '揮', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「揮」；「輝」是光輝的輝，左邊是「光」。' },
      { id: 's8', meaning: '「光＿」是亮亮的光。', sentence: '月亮發出柔和的光＿。', frame: '光＿', options: ['輝', '揮'], answer: '輝', clue: '提示：這句話在說亮光，左邊沒有提手旁。', explain: '答案是「輝」；「揮」是揮手的揮，左邊是提手旁。' },
      { id: 's9', meaning: '「＿見」是看到。', sentence: '我＿見一隻小貓。', frame: '＿見', options: ['瞧', '焦'], answer: '瞧', clue: '提示：這個字的左邊是目字旁。', explain: '答案是「瞧」；「焦」是燒焦的焦，左邊沒有目字旁。' },
      { id: 's10', meaning: '「燒＿」是東西燒得黑黑的。', sentence: '麵包烤太久，燒＿了。', frame: '燒＿', options: ['焦', '瞧'], answer: '焦', clue: '提示：這句話在說燒黑了，下面是四點火。', explain: '答案是「焦」；「瞧」是瞧見的瞧，左邊是目字旁。' },
      { id: 's11', meaning: '「＿指」是手上最粗、最短的手指。', sentence: '他對我豎起＿指。', frame: '＿指', options: ['拇', '姆'], answer: '拇', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「拇」；「姆」是保姆的姆，左邊是女字旁。' },
      { id: 's12', meaning: '「保＿」是幫忙照顧小寶寶的人。', sentence: '保＿阿姨正在餵寶寶。', frame: '保＿', options: ['姆', '拇'], answer: '姆', clue: '提示：這句話在說照顧小孩的人，左邊是女字旁。', explain: '答案是「姆」；「拇」是拇指的拇，左邊是提手旁。' }
    ],
    listen: [
      { id: 'l1', text: '開飛機的人。', answer: 0, options: [{ text: '飛行員', img: 'pilot.png' }, { text: '寵物', img: 'pet.png' }, { text: '大胃王', img: 'big-eater.png' }, { text: '沙漠', img: 'desert.png' }] },
      { id: 'l2', text: '看過去好大好大，看不到盡頭。', answer: 0, options: [{ text: '一望無際', img: 'endless-sand.png' }, { text: '目瞪口呆', img: 'stunned.png' }, { text: '了不起', img: 'amazing.png' }, { text: '幕起', img: 'curtain-up.png' }] },
      { id: 'l3', text: '嚇了一大跳，眼睛張大、嘴巴說不出話。', answer: 0, options: [{ text: '目瞪口呆', img: 'stunned.png' }, { text: '瞧', img: 'peek.png' }, { text: '吞', img: 'swallow.png' }, { text: '保證', img: 'promise.png' }] },
      { id: 'l4', text: '養在家裡、很疼愛的小動物。', answer: 0, options: [{ text: '寵物', img: 'pet.png' }, { text: '蛇', img: 'snake.png' }, { text: '鯨魚', img: 'whale.png' }, { text: '帽子', img: 'hat.png' }] },
      { id: 'l5', text: '說一定會做到，請別人放心。', answer: 0, options: [{ text: '保證', img: 'promise.png' }, { text: '既然', img: 'since-so.png' }, { text: '揮動', img: 'wave-brush.png' }, { text: '圖畫', img: 'drawing.png' }] },
      { id: 'l6', text: '不咬碎，一口嚥下去。', answer: 0, options: [{ text: '吞', img: 'swallow.png' }, { text: '瞧', img: 'peek.png' }, { text: '豎起', img: 'stand-up.png' }, { text: '幅', img: 'one-painting.png' }] },
      { id: 'l7', text: '很會吃、吃很多的人或動物。', answer: 0, options: [{ text: '大胃王', img: 'big-eater.png' }, { text: '大拇指', img: 'thumbs-up.png' }, { text: '飛行員', img: 'pilot.png' }, { text: '鯨魚', img: 'whale.png' }] },
      { id: 'l8', text: '非常厲害、非常棒。', answer: 0, options: [{ text: '了不起', img: 'amazing.png' }, { text: '一望無際', img: 'endless-sand.png' }, { text: '沙漠', img: 'desert.png' }, { text: '揮動', img: 'wave-brush.png' }] }
    ],
    phrase: {
      fillLabels: { before: '一＋量詞', answer: '怎麼樣', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出東西是什麼樣子，說說看。',
      /* 短語一：一＋量詞＋怎麼樣＋的＋東西（課本的例子是課文原句，這裡換成自己寫的） */
      intro: { example: '一隻戴著帽子的小狗', img: 'pr-dog-hat.png',
        parts: [{ text: '一隻', role: '一＋量詞' }, { text: '戴著帽子', role: '怎麼樣' }, { text: '的' }, { text: '小狗', role: '東西' }],
        explain: '先說「一＋量詞」，再說它怎麼樣，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pr-cat-fish.png', before: '一隻', join: '的', noun: '貓咪', ask: '一隻什麼的貓咪', look: '再看看圖片，貓咪的嘴巴裡有什麼？', options: ['叼著魚', '長了翅膀', '穿著鞋', '戴著眼鏡'], clue: '提示：看看貓咪嘴巴咬著什麼。', explain: '答案是「叼著魚」，是「一隻叼著魚的貓咪」。' },
        { id: 'ph2', img: 'pr-broken-table.png', before: '一張', join: '的', noun: '桌子', ask: '一張什麼的桌子', look: '再看看圖片，桌子為什麼歪歪的？', options: ['缺了腳', '長了毛', '會唱歌', '開了花'], clue: '提示：桌子少了一樣東西，站不穩。', explain: '答案是「缺了腳」，是「一張缺了腳的桌子」。' },
        { id: 'ph3', img: 'pr-holey-shirt.png', before: '一件', join: '的', noun: '衣服', ask: '一件什麼的衣服', look: '再看看圖片，衣服上看得到什麼？', options: ['破了洞', '結了冰', '長了腳', '會發光'], clue: '提示：衣服上有一個破掉的地方。', explain: '答案是「破了洞」，是「一件破了洞的衣服」。' },
        { id: 'ph4', img: 'pr-lit-tree.png', before: '一棵', join: '的', noun: '大樹', ask: '一棵什麼的大樹', look: '再看看圖片，晚上的大樹一閃一閃的。', options: ['掛滿燈泡', '長滿鱗片', '穿著外套', '戴著眼鏡'], clue: '提示：晚上樹上一閃一閃的。', explain: '答案是「掛滿燈泡」，是「一棵掛滿燈泡的大樹」。' },
        { id: 'ph5', img: 'pr-happy-dog.png', before: '一隻', join: '的', noun: '小狗', ask: '一隻什麼的小狗', look: '再看看圖片，小狗的屁股後面在動。', options: ['搖著尾巴', '長了翅膀', '掉了輪子', '冒著白煙'], clue: '提示：小狗很開心時，後面會怎麼樣？', explain: '答案是「搖著尾巴」，是「一隻搖著尾巴的小狗」。' },
        { id: 'ph6', img: 'pr-candy-jar.png', before: '一個', join: '的', noun: '罐子', ask: '一個什麼的罐子', look: '再看看圖片，罐子裡有好多彩色的東西。', options: ['裝滿糖果', '長了耳朵', '在跳舞', '掉了葉子'], clue: '提示：罐子裡有好多甜甜的東西。', explain: '答案是「裝滿糖果」，是「一個裝滿糖果的罐子」。' },
        { id: 'ph7', img: 'pr-feather-hat.png', before: '一頂', join: '的', noun: '帽子', ask: '一頂什麼的帽子', look: '再看看圖片，帽子上插著什麼？', options: ['插著羽毛', '流著眼淚', '長著牙齒', '開著車'], clue: '提示：帽子上有一根鳥身上的東西。', explain: '答案是「插著羽毛」，是「一頂插著羽毛的帽子」。' },
        { id: 'ph8', img: 'pr-snoring-lamb.png', before: '一隻', join: '的', noun: '小羊', ask: '一隻什麼的小羊', look: '再看看圖片，小羊閉著眼睛。', options: ['正在打呼', '正在游泳', '正在開車', '正在寫字'], clue: '提示：小羊閉著眼睛，發出呼嚕呼嚕的聲音。', explain: '答案是「正在打呼」，是「一隻正在打呼的小羊」。' }
      ],
      say: [],
      /* 第二個短語：做什麼＋了又＋做什麼（同一個動作做好幾次） */
      phrase2: {
        intro: { example: '想了又想', img: 'pz-think-hard.png',
          parts: [{ text: '想', role: '做什麼' }, { text: '了又', role: '了又' }, { text: '想', role: '再做一次' }],
          explain: '同一個動作說兩次，中間放「了又」，表示做了好幾次。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-smell-flower.png', before: '', join: '了又', noun: '聞', ask: '花好香，什麼了又聞', look: '再看看圖片，她把鼻子靠近花。', options: ['聞', '跑', '睡', '哭'], clue: '提示：用鼻子去感覺花香。', explain: '答案是「聞」，完整的短語是「聞了又聞」。' },
          { id: 'p2-pz2', img: 'pz-wipe-glass.png', before: '', join: '了又', noun: '擦', ask: '窗戶好髒，什麼了又擦', look: '再看看圖片，他拿著抹布。', options: ['擦', '吃', '唱', '跳'], clue: '提示：拿著抹布在窗戶上來回動。', explain: '答案是「擦」，完整的短語是「擦了又擦」。' },
          { id: 'p2-pz3', img: 'pz-wash-hands.png', before: '', join: '了又', noun: '洗', ask: '手好髒，什麼了又洗', look: '再看看圖片，她在水龍頭下搓手。', options: ['洗', '畫', '睡', '踢'], clue: '提示：打開水龍頭，用肥皂搓一搓。', explain: '答案是「洗」，完整的短語是「洗了又洗」。' },
          { id: 'p2-pz4', img: 'pz-look-gift.png', before: '', join: '了又', noun: '看', ask: '新禮物好漂亮，什麼了又看', look: '再看看圖片，他一直盯著禮物。', options: ['看', '咬', '丟', '踩'], clue: '提示：眼睛一直盯著，捨不得移開。', explain: '答案是「看」，完整的短語是「看了又看」。' },
          { id: 'p2-pz5', img: 'pz-count-coins.png', before: '', join: '了又', noun: '數', ask: '撲滿裡的錢，什麼了又數', look: '再看看圖片，他把硬幣一枚一枚排好。', options: ['數', '跳', '唱', '哭'], clue: '提示：一、二、三……想知道有多少。', explain: '答案是「數」，完整的短語是「數了又數」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-smell-flower.png', parts: ['聞', '了又', '聞'] },
          { id: 'pz2', img: 'pz-wipe-glass.png', parts: ['擦', '了又', '擦'] },
          { id: 'pz3', img: 'pz-wash-hands.png', parts: ['洗', '了又', '洗'] },
          { id: 'pz4', img: 'pz-look-gift.png', parts: ['看', '了又', '看'] },
          { id: 'pz5', img: 'pz-count-coins.png', parts: ['數', '了又', '數'] }
        ]
      },
      words: [
        { word: '而且', meaning: '還有、更進一步的。', img: 'and-more.png' },
        { word: '了不起', meaning: '非常厲害、非常棒。', img: 'amazing.png' }
      ],
      choose: [
        { id: 'pw1', word: '而且', options: ['這家店的麵很好吃，而且很便宜。', '這家店的麵很好吃，而且很難吃。'], clue: '提示：想一想，「而且」後面要說更進一步的事，還是相反的事？', explain: '第一句用得對：好吃，又便宜，更進一步。好吃又難吃，前後相反，不能用「而且」。' },
        { id: 'pw2', word: '了不起', options: ['他一個人救起了落水的小狗，真了不起！', '他把杯子打破了，真了不起！'], clue: '提示：想一想，「了不起」是稱讚很棒的事，還是做錯的事？', explain: '第一句用得對：救起小狗是很棒的事。打破杯子不是值得稱讚的事。' }
      ],
      make: [
        { id: 'pm1', word: '而且', clue: '提示：先說一件事，再用「而且」說更進一步的事。想想看：你的好朋友有什麼優點？', model: '妹妹會唱歌，而且唱得很好聽。' },
        { id: 'pm2', word: '了不起', clue: '提示：想想看，你覺得誰做了很厲害的事？', model: '消防員救了好多人，真是了不起。' }
      ]
    },
    pattern: [
      { key: 'jiran', id: 'jr', title: '既然……，就……', img: 'jiran.png',
        meaning: '「既然」說已經知道的事，「就」說那麼應該怎麼做。',
        examples: ['既然你肚子餓了，就先吃一塊麵包吧。'],
        match: [
          { id: 'pt-jr-m1', img: 'pt-sleepy-kid.png', front: '既然你已經睏了，', options: ['就早點上床睡覺吧。', '就去跑操場十圈吧。', '就整晚都不要睡吧。'], clue: '提示：睏了，應該做什麼？', explain: '答案是「就早點上床睡覺吧」：已經睏了，就該去睡覺。' },
          { id: 'pt-jr-m2', img: 'pt-rainy-game.png', front: '既然外面在下大雨，', options: ['我們就在家玩桌遊吧。', '我們就去海邊晒太陽吧。', '我們就不帶傘出門吧。'], clue: '提示：下大雨，待在哪裡比較好？', explain: '答案是「我們就在家玩桌遊吧」：下大雨，就在家裡玩。' },
          { id: 'pt-jr-m3', img: 'pt-dictionary.png', front: '既然你不懂這個字，', options: ['就去查一查字典吧。', '就把課本丟掉好了。', '就假裝自己看懂吧。'], clue: '提示：不懂的字，可以怎麼找答案？', explain: '答案是「就去查一查字典吧」：不懂，就去查。' }
        ],
        conj: [
          { id: 'pt-jr-c1', full: '既然大家都到齊了，我們就出發吧。', img: 'pt-all-here.png', sentence: '＿＿大家都到齊了，我們＿出發吧。', options: ['既然……，就……', '連……都……', '……，因此……'], clue: '提示：大家已經到齊，那麼要做什麼？數數看有幾個空格。', explain: '答案是「既然……，就……」：既然到齊了，就出發。' },
          { id: 'pt-jr-c2', full: '既然你答應了，就要做到。', img: 'pt-pinky-promise.png', sentence: '＿＿你答應了，＿要做到。', options: ['既然……，就……', '連……都……', '……，因此……'], clue: '提示：已經答應了，那麼應該怎麼做？數數看有幾個空格。', explain: '答案是「既然……，就……」：既然答應了，就要做到。' },
          { id: 'pt-jr-c3', full: '既然你想學游泳，就要每天練習。', img: 'pt-swim-practice.png', sentence: '＿＿你想學游泳，＿要每天練習。', options: ['既然……，就……', '連……都……', '……，因此……'], clue: '提示：想學游泳，那麼應該怎麼做？數數看有幾個空格。', explain: '答案是「既然……，就……」：既然想學，就要每天練。' }
        ],
        half: [
          { id: 'pt-jr-h1', front: '既然你感冒了，', clue: '提示：感冒了，應該怎麼做？記得要說「就」。', model: '就多喝水、好好休息吧。' },
          { id: 'pt-jr-h2', front: '既然今天放假，', clue: '提示：放假了，想做什麼？記得要說「就」。', model: '我們就去公園野餐吧。' }
        ],
        whole: [
          { id: 'pt-jr-w1', clue: '提示：先用「既然」說已經知道的事，再用「就」說該怎麼做。想想看：你的朋友喜歡什麼？', model: '既然你喜歡畫畫，就參加美術社吧。' }
        ] },
      { key: 'liandou', id: 'ld', title: '連……都……', img: 'liandou.png',
        meaning: '用「連」說出一個很特別的例子，「都」說結果，表示「更不用說別的了」。',
        examples: ['這題好簡單，連一年級的弟弟都會做。'],
        match: [
          { id: 'pt-ld-m1', img: 'pt-cold-dog.png', front: '天氣冷得要命，連小狗', options: ['都躲進被窩裡了。', '都在游泳池游泳。', '都脫掉毛衣了。'], clue: '提示：天氣好冷，小狗會怎麼做？', explain: '答案是「都躲進被窩裡了」：連小狗都怕冷，可見真的很冷。' },
          { id: 'pt-ld-m2', img: 'pt-loud-radio.png', front: '音樂開得好大聲，連隔壁的鄰居', options: ['都聽得一清二楚。', '都一點也聽不到。', '都睡得又香又甜。'], clue: '提示：音樂很大聲，隔壁聽不聽得到？', explain: '答案是「都聽得一清二楚」：連隔壁都聽到，可見真的很大聲。' },
          { id: 'pt-ld-m3', img: 'pt-tidy-room.png', front: '他的房間好乾淨，連桌子底下', options: ['都一塵不染。', '都堆滿垃圾。', '都長出草來。'], clue: '提示：房間很乾淨，桌子底下會怎麼樣？', explain: '答案是「都一塵不染」：連桌子底下都乾淨，可見真的很乾淨。' }
        ],
        conj: [
          { id: 'pt-ld-c1', full: '弟弟好餓，連盤子都舔乾淨了。', img: 'pt-lick-plate.png', sentence: '弟弟好餓，＿盤子＿舔乾淨了。', options: ['連……都……', '既然……，就……', '……，因此……'], clue: '提示：弟弟餓到盤子也舔了。數數看有幾個空格。', explain: '答案是「連……都……」：連盤子都舔乾淨，可見真的很餓。' },
          { id: 'pt-ld-c2', full: '這個謎語太難了，連老師都猜不出來。', img: 'pt-hard-riddle.png', sentence: '這個謎語太難了，＿老師＿猜不出來。', options: ['連……都……', '既然……，就……', '……，因此……'], clue: '提示：老師也猜不出來。數數看有幾個空格。', explain: '答案是「連……都……」：連老師都猜不出來，可見真的很難。' },
          { id: 'pt-ld-c3', full: '她跑得好快，連哥哥都追不上。', img: 'pt-fast-girl.png', sentence: '她跑得好快，＿哥哥＿追不上。', options: ['連……都……', '既然……，就……', '……，因此……'], clue: '提示：哥哥也追不上她。數數看有幾個空格。', explain: '答案是「連……都……」：連哥哥都追不上，可見她真的很快。' }
        ],
        half: [
          { id: 'pt-ld-h1', front: '這部卡通太好看了，', clue: '提示：誰也看得哈哈大笑？記得要說「連」和「都」。', model: '連爸爸都看得哈哈大笑。' },
          { id: 'pt-ld-h2', front: '今天好熱，', clue: '提示：熱到誰也受不了？記得要說「連」和「都」。', model: '連小狗都躲在樹下乘涼。' }
        ],
        whole: [
          { id: 'pt-ld-w1', clue: '提示：用「連」說一個特別的例子，「都」說結果。想想看：什麼東西好吃到不行？', model: '這碗麵太好吃了，連最後一口湯都喝光了。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇，想知道答案。', example: '飛行員先問小王子猜猜畫的是什麼，讓人也跟著好奇。',
          show: { sentence: '這幅畫到底畫的是什麼呢？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你猜得出箱子裡裝著什麼嗎？', answer: true, clue: '提示：這句話有沒有用問句，引起別人的好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '箱子裡裝著一隻羊。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['小王子是從哪裡來的呢？', '小王子是從外太空來的。'], clue: '提示：哪一句是在問問題？', explain: '「小王子是從哪裡來的呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p2', options: ['這頂帽子是誰的呢？', '這是我的帽子。'], clue: '提示：找找看，哪一句有問號？', explain: '「這頂帽子是誰的呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p3', options: ['沙漠裡為什麼這麼熱呢？', '沙漠裡好熱。', '沙漠像一個大烤箱。'], clue: '提示：哪一句是在問問題？', explain: '「沙漠裡為什麼這麼熱呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p4', options: ['你看過真的鯨魚嗎？', '我看過鯨魚。', '鯨魚游來游去。'], clue: '提示：找找看，哪一句有問號？', explain: '「你看過真的鯨魚嗎？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p5', options: ['小羊會不會餓肚子呢？', '小羊吃了很多草。', '小羊咩咩叫。', '小羊白白的。'], clue: '提示：哪一句是在問問題？', explain: '「小羊會不會餓肚子呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p6', options: ['星星為什麼會一閃一閃的呢？', '星星一閃一閃的。', '星星對我眨眼睛。', '天上有很多星星。'], clue: '提示：找找看，哪一句有問號？', explain: '「星星為什麼會一閃一閃的呢？」是設問：用問句引起好奇。' }
          ] },
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文說小王子想要「活活潑潑」、「健健康康」的小羊。',
          show: { sentence: '小羊白白胖胖的，好可愛。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '沙漠的沙子熱熱的。', answer: true, clue: '提示：形容沙子的字裡，有沒有同一個字連在一起？', explain: '是疊字：「熱熱」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '沙漠的沙子很熱。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['小羊長得胖胖的。', '小羊長得很胖。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「胖胖」是疊字。' },
            { id: 'rh-re-p2', options: ['他輕輕的打開箱子。', '他打開箱子。'], clue: '提示：仔細聽，哪一句多了重複的字？', explain: '「輕輕」是疊字。' },
            { id: 'rh-re-p3', options: ['飛機飛得高高的。', '飛機在天上飛。', '飛機像一隻大鳥。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「高高」是疊字。' },
            { id: 'rh-re-p4', options: ['小王子笑嘻嘻的點頭。', '小王子點頭。', '小王子的笑容像太陽。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「嘻嘻」是疊字。' },
            { id: 'rh-re-p5', options: ['他把羊畫得清清楚楚。', '他畫了一隻羊。', '畫筆在紙上跳舞。', '畫紙很大。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「清清楚楚」是疊字。' },
            { id: 'rh-re-p6', options: ['天上的星星亮亮的。', '天上的星星很亮。', '星星像一顆顆鑽石。', '星星對我眨眼睛。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「亮亮」是疊字。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '這隻小羊為什麼不吃草呢？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh2', sentence: '你知道沙漠裡住著什麼動物嗎？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh3', sentence: '小羊睡得香香甜甜的。', answer: '疊字', clue: '提示：找找看，有沒有同一個字連在一起？', explain: '答案是「疊字」：「香香甜甜」重複了字。' },
        { id: 'rh4', sentence: '飛行員慢慢的畫了一隻羊。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連著說？', explain: '答案是「疊字」：「慢慢」是同一個字重複用。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B10 = d; }
})(this);

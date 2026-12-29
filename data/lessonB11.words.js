/* 三下第 11 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['張僧繇', '小王子', '飛行員', '老和尚'], paras: [1, 1], why: '故事的主角是大畫家張僧繇。' },
      { id: 'wh-shi', key: '事', options: ['畫的龍點上眼珠就飛走了', '老奶奶在寺裡迷路', '和尚請畫家畫老鷹', '小孫子學畫畫'], paras: [7, 8], why: '張僧繇給兩條龍點上眼珠，龍就飛上天，不見了。' },
      { id: 'wh-time', key: '時', options: ['很久以前', '去年夏天', '放學以後', '一百年後'], paras: [1, 1], why: '故事一開頭就說：很久以前。' },
      { id: 'wh-di', key: '地', options: ['安樂寺', '學校', '海邊', '沙漠'], paras: [3, 3], why: '張僧繇受邀到安樂寺的牆上畫龍。' },
      { id: 'wh-wu', key: '物', options: ['牆上的龍', '一頂帽子', '一雙筷子', '一臺飛機'], paras: [3, 8], why: '整個故事都圍繞著牆上畫的四條龍。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['大家聽了張僧繇的話，都相信嗎？', '吵鬧聲越來越大，張僧繇該怎麼辦？'], why: '有人相信、有人不信，大家吵個不停。張僧繇沒有辦法，只好點上兩條龍的眼珠，讓大家看看。' },
      qj: { think: ['張僧繇說，畫上眼珠子會怎麼樣？', '他給幾條龍點了眼珠？'], why: '點了眼珠的兩條龍真的飛走了，沒點眼珠的兩條還留在牆上，所以只剩兩條。' }
    },
    talkChoices: {
      k1: { good: ['我不會點上眼睛，因為龍飛走了，大家就看不到這幅畫了。', '我會點上眼睛，因為我想讓大家知道我說的是真的。'], bad: ['我覺得張僧繇畫的龍很威風，牆上的鱗片好像真的一樣。', '我會多畫幾條龍，因為寺廟的牆很大，空著很可惜。'], why: '題目問要不要點眼睛、為什麼。「龍很威風」和「多畫幾條」都沒有說要不要點眼睛。' },
      k2: { good: ['我想畫一隻小狗，因為牠可以每天陪我玩。', '我想畫一棵蘋果樹，因為我每天都能吃到蘋果。'], bad: ['我想用蠟筆畫畫，塗上紅色、藍色和綠色。', '我上次畫了一座房子，老師說我畫得很仔細。'], why: '題目問想畫什麼、為什麼。「紅色、藍色」沒有說畫什麼；「上次畫了一座房子」是以前的事。' }
    },
    hanzi: [
      { id: 'h-維', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['隹', 's', '']] }, char: '維', zhuyin: 'ㄨㄟˊ', radical: '糸', strokes: 14, words: ['維妙維肖', '維持'], say: '維，維持的維', cloze: '＿持', img: 'lifelike.png', options: ['維', '唯', '堆', '誰'], clue: '這個字的左邊是糸字旁，右邊是「隹」。', explain: '答案是「維」；「唯」的左邊是口字旁，「堆」的左邊是土字旁，「誰」的左邊是言字旁。', parts: ['糸', '隹'], story: '左邊的糸字旁是絲線，右邊的「隹」念起來有點像「維」。用繩子把東西綁好、保持住，就是「維」。', sentence: '下課時要維持秩序。', build: { layout: 'lr', show: ['？', '隹'], answer: '糸', options: ['糸', '口', '土', '言'], clue: '想一想：很久以前，這個字和綁東西的繩子有關，左邊放什麼部首？' } },
      { id: 'h-肖', combo: { layout: 'tb', parts: [['小', 's', ''], ['月', 'm', '身體']] }, char: '肖', zhuyin: 'ㄒㄧㄠˋ', radical: '肉', strokes: 7, words: ['維妙維肖', '肖像'], say: '肖，肖像的肖', cloze: '＿像', img: 'lifelike.png', options: ['肖', '消', '削', '悄'], clue: '這個字的上面是「小」，下面是肉字旁的「月」，旁邊沒有東西。', explain: '答案是「肖」；「消」的左邊多了三點水，「削」的右邊多了立刀旁，「悄」的左邊多了豎心旁。', parts: ['小', '月'], story: '下面的「月」是肉，和身體有關，上面的「小」念起來像「肖」。長得和爸爸媽媽很像，就是「肖」，畫得很像也是。', sentence: '畫家幫爺爺畫了一張肖像。', build: { layout: 'tb', show: ['小', '？'], answer: '月', options: ['月', '日', '目', '心'], clue: '想一想：長得像不像，和身體有關，下面放什麼部首？' } },
      { id: 'h-佛', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['弗', 's', '']] }, char: '佛', zhuyin: 'ㄈㄛˊ', radical: '人', strokes: 7, words: ['佛寺', '佛教'], say: '佛，佛教的佛', cloze: '＿教', img: 'temple.png', options: ['佛', '拂', '沸', '費'], clue: '這個字的左邊是單人旁，右邊是「弗」。', explain: '答案是「佛」；「拂」的左邊是提手旁，「沸」的左邊是三點水，「費」的下面是「貝」。', parts: ['亻', '弗'], story: '左邊是單人旁，右邊的「弗」念起來像「佛」。佛教裡大家敬拜的人，就是「佛」。', sentence: '寺廟裡有一尊金色的佛像。', build: { layout: 'lr', show: ['？', '弗'], answer: '亻', options: ['亻', '扌', '氵', '口'], clue: '想一想：這是大家敬拜的一個人，左邊放什麼部首？' } },
      { id: 'h-寺', combo: { layout: 'tb', parts: [['土', 's', ''], ['寸', 'm', '手']] }, char: '寺', zhuyin: 'ㄙˋ', radical: '寸', strokes: 6, words: ['佛寺', '寺廟'], say: '寺，寺廟的寺', cloze: '＿廟', img: 'temple.png', options: ['寺', '等', '時', '詩'], clue: '這個字的上面是「土」，下面是「寸」，上面沒有竹字頭。', explain: '答案是「寺」；「等」的上面多了竹字頭，「時」的左邊多了「日」，「詩」的左邊多了言字旁。', parts: ['土', '寸'], story: '下面的「寸」很久以前是一隻手，上面的「土」念起來有點像「寺」。後來用來說和尚住、大家去拜拜的地方。', sentence: '山上有一間古老的寺廟。', build: { layout: 'tb', show: ['土', '？'], answer: '寸', options: ['寸', '口', '木', '又'], clue: '想一想：很久以前，下面是一隻手，後來變成哪個字？' } },
      { id: 'h-梁', combo: { type: '形聲字', pict: '下面是「木」，表示是木頭做的；上面有三點水。很久以前是說架在水上的木橋，後來也說撐住屋頂的大木頭。' }, char: '梁', zhuyin: 'ㄌㄧㄤˊ', radical: '木', strokes: 11, words: ['屋梁', '橋梁'], say: '梁，橋梁的梁', cloze: '橋＿', img: 'beam.png', options: ['梁', '粱', '沙', '涼'], clue: '這個字的下面是「木」，上面有三點水。', explain: '答案是「梁」；「粱」的下面是「米」，「沙」的右邊是「少」，「涼」的右邊是「京」。', parts: ['氵', '刅', '木'], story: '下面是「木」，上面有三點水。很久以前，人們把木頭架在河上當橋，就是「梁」；撐住屋頂的大木頭也叫「梁」。', sentence: '河上有一座長長的橋梁。' },
      { id: 'h-糞', combo: { type: '會意字', pict: '上面是「米」，下面像兩隻手拿著畚箕。很久以前是說把髒東西掃掉，後來用來說動物拉出來的大便。' }, char: '糞', zhuyin: 'ㄈㄣˋ', radical: '米', strokes: 17, words: ['鳥糞', '牛糞'], say: '糞，牛糞的糞', cloze: '牛＿', img: 'bird-poop.png', options: ['糞', '異', '冀', '翼'], clue: '這個字的上面是「米」，下面是「異」。', explain: '答案是「糞」；「異」的上面沒有「米」，「冀」的上面是「北」，「翼」的上面是「羽」。', parts: ['米', '異'], story: '上面是「米」，下面像兩隻手拿著畚箕在掃。把髒東西掃掉，後來就用來說動物的大便。', sentence: '農夫用牛糞當肥料。' },
      { id: 'h-尚', combo: { type: '形聲字', pict: '上面像往上冒的兩點，下面是「向」，念起來像「尚」。後來用在和尚、高尚這些語詞。' }, char: '尚', zhuyin: 'ㄕㄤˋ', radical: '小', strokes: 8, words: ['和尚', '高尚'], say: '尚，高尚的尚', cloze: '高＿', img: 'monk.png', options: ['尚', '常', '堂', '當'], clue: '這個字的上面像「小」，下面是「向」，沒有別的部分。', explain: '答案是「尚」；「常」的下面多了「巾」，「堂」的下面多了「土」，「當」的下面多了「田」。', parts: ['⺌', '向'], story: '上面像往上冒的樣子，下面是「向」。有「往上、很高」的意思，品格很好叫「高尚」，在寺廟修行的人叫「和尚」。', sentence: '幫助別人是高尚的行為。' },
      { id: 'h-困', combo: { type: '會意字', pict: '一棵「木」被關在大方框「囗」裡，長不出去，就是被困住了。' }, char: '困', zhuyin: 'ㄎㄨㄣˋ', radical: '囗', strokes: 7, words: ['困擾', '困難'], say: '困，困難的困', cloze: '＿難', img: 'troubled.png', options: ['困', '因', '固', '囚'], clue: '這個字的外面是大方框，裡面是「木」。', explain: '答案是「困」；「因」的裡面是「大」，「固」的裡面是「古」，「囚」的裡面是「人」。', parts: ['囗', '木'], story: '一棵樹被關在大方框裡，長不出去，被卡住了。遇到很難的事走不出來，也叫「困」。', sentence: '遇到困難不要放棄。' },
      { id: 'h-擾', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['憂', 's', '']] }, char: '擾', zhuyin: 'ㄖㄠˇ', radical: '手', strokes: 18, words: ['困擾', '打擾'], say: '擾，打擾的擾', cloze: '打＿', img: 'troubled.png', options: ['擾', '優', '憂', '攪'], clue: '這個字的左邊是提手旁，右邊是「憂」。', explain: '答案是「擾」；「優」的左邊是單人旁，「憂」的左邊沒有東西，「攪」的右邊是「覺」。', parts: ['扌', '憂'], story: '左邊是提手旁，右邊的「憂」是煩惱。用手去弄亂，讓人覺得煩，就是「擾」。', sentence: '爸爸在工作，不要去打擾他。', build: { layout: 'lr', show: ['？', '憂'], answer: '扌', options: ['扌', '亻', '氵', '木'], clue: '想一想：用身體的哪裡去把東西弄亂？左邊放這個部首。' } },
      { id: 'h-鷹', combo: { type: '形聲字', pict: '下面是「鳥」，上面念起來像「鷹」。一種很兇猛、會抓小動物的大鳥。' }, char: '鷹', zhuyin: 'ㄧㄥ', radical: '鳥', strokes: 24, words: ['老鷹', '獵鷹'], say: '鷹，老鷹的鷹', cloze: '老＿', img: 'eagle.png', options: ['鷹', '應', '膺', '鶯'], clue: '這個字的下面是「鳥」，上面是廣字頭。', explain: '答案是「鷹」；「應」的下面是「心」，「膺」的下面是「月」，「鶯」的上面是兩個火。', parts: ['广', '隹', '鳥'], story: '下面是「鳥」，上面的部分念起來像「鷹」。眼睛很銳利、會從天上衝下來抓小動物的大鳥，就是「鷹」。', sentence: '老鷹在天上飛來飛去。' },
      { id: 'h-邀', combo: { type: '形聲字', pict: '左下的「辶」和走路有關，裡面的「敫」念起來像「邀」。走過去請別人來，就是「邀」。' }, char: '邀', zhuyin: 'ㄧㄠ', radical: '辵', strokes: 17, words: ['受邀', '邀請'], say: '邀，邀請的邀', cloze: '＿請', img: 'invited.png', options: ['邀', '激', '繳', '遨'], clue: '這個字的左下是「辶」，裡面是「敫」。', explain: '答案是「邀」；「激」的左邊是三點水，「繳」的左邊是糸字旁，「遨」的裡面是「敖」。', parts: ['辶', '敫'], story: '「辶」和走路有關，裡面的「敫」念起來像「邀」。走到別人那裡，請他來參加，就是「邀」。', sentence: '小明邀請同學來家裡玩。' },
      { id: 'h-逼', combo: { type: '形聲字', pict: '「辶」和走路有關，裡面的「畐」念起來像「逼」。一直走近、靠過來，就是「逼」。' }, char: '逼', zhuyin: 'ㄅㄧ', radical: '辵', strokes: 13, words: ['逼真', '逼近'], say: '逼，逼近的逼', cloze: '＿近', img: 'realistic.png', options: ['逼', '福', '富', '幅'], clue: '這個字的左下是「辶」，裡面是「畐」。', explain: '答案是「逼」；「福」的左邊是示字旁，「富」的上面是寶蓋頭，「幅」的左邊是「巾」。', parts: ['辶', '畐'], story: '「辶」和走路有關，裡面的「畐」念起來像「逼」。一直走過來、靠得很近，就是「逼」；像到快跟真的一樣，就是「逼真」。', sentence: '颱風正在逼近臺灣。' },
      { id: 'h-孫', combo: { layout: 'lr', parts: [['子', 'm', '小孩'], ['系', 's', '']] }, char: '孫', zhuyin: 'ㄙㄨㄣ', radical: '子', strokes: 10, words: ['孫子', '孫女'], say: '孫，孫女的孫', cloze: '＿女', img: 'grandson.png', options: ['孫', '係', '遜', '孩'], clue: '這個字的左邊是子字旁，右邊是「系」。', explain: '答案是「孫」；「係」的左邊是單人旁，「遜」的外面多了「辶」，「孩」的右邊是「亥」。', parts: ['子', '系'], story: '左邊是「子」，右邊的「系」像一條連下去的線。孩子的孩子，一代接一代連下去，就是「孫」。', sentence: '爺爺抱著小孫女，笑得好開心。', build: { layout: 'lr', show: ['？', '系'], answer: '子', options: ['子', '亻', '女', '糸'], clue: '想一想：這是兒女生的小孩，左邊放什麼部首？' } },
      { id: 'h-追', combo: { type: '形聲字', pict: '「辶」和走路有關，裡面的部分念起來有點像「追」。在後面快快的走、跑，想趕上，就是「追」。' }, char: '追', zhuyin: 'ㄓㄨㄟ', radical: '辵', strokes: 10, words: ['追', '追趕'], say: '追，追趕的追', cloze: '＿趕', img: 'chase.png', options: ['追', '堆', '退', '迫'], clue: '這個字的左下是「辶」，裡面像「官」少了寶蓋頭。', explain: '答案是「追」；「堆」的左邊是土字旁，「退」的裡面是「艮」，「迫」的裡面是「白」。', parts: ['辶', '𠂤'], story: '「辶」和走路有關，裡面的部分念起來有點像「追」。跟在別人後面快快的跑，想要趕上，就是「追」。', sentence: '小狗在後面追著球跑。' },
      { id: 'h-旦', combo: { type: '會意字', pict: '上面是太陽「日」，下面一橫是地平線。太陽剛從地平線升起，就是早晨。' }, char: '旦', zhuyin: 'ㄉㄢˋ', radical: '日', strokes: 5, words: ['一旦', '元旦'], say: '旦，元旦的旦', cloze: '元＿', img: 'if-ever.png', options: ['旦', '但', '且', '早'], clue: '這個字的上面是「日」，下面只有一橫。', explain: '答案是「旦」；「但」的左邊多了單人旁，「且」的裡面有兩橫，「早」的下面是「十」。', parts: ['日', '一'], story: '上面是太陽，下面一橫是地平線。太陽剛升起來，是一天的開始；一年的第一天叫「元旦」。', sentence: '元旦那天，我們去看升旗。' },
      { id: 'h-相', combo: { layout: 'lr', parts: [['木', 's', '樹'], ['目', 'm', '眼睛']] }, char: '相', zhuyin: 'ㄒㄧㄤ', radical: '目', strokes: 9, words: ['相信', '互相'], say: '相，互相的相', cloze: '互＿', img: 'believe.png', options: ['相', '想', '箱', '湘'], clue: '這個字的左邊是「木」，右邊是「目」，下面沒有心。', explain: '答案是「相」；「想」的下面多了「心」，「箱」的上面多了竹字頭，「湘」的左邊多了三點水。', parts: ['木', '目'], story: '左邊是「木」，右邊是眼睛「目」。用眼睛仔細看樹，看來看去；後來也有「彼此」的意思，像「互相」。', sentence: '同學要互相幫忙。', build: { layout: 'lr', show: ['木', '？'], answer: '目', options: ['目', '日', '月', '口'], clue: '想一想：很久以前，這個字是用眼睛看樹，右邊放什麼？' } },
      { id: 'h-朗', combo: { layout: 'lr', parts: [['良', 's', ''], ['月', 'm', '月亮']] }, char: '朗', zhuyin: 'ㄌㄤˇ', radical: '月', strokes: 10, words: ['晴朗', '朗讀'], say: '朗，朗讀的朗', cloze: '＿讀', img: 'sunny.png', options: ['朗', '郎', '浪', '狼'], clue: '這個字的左邊是「良」，右邊是「月」。', explain: '答案是「朗」；「郎」的右邊是「阝」，「浪」的左邊是三點水，「狼」的左邊是犬字旁。', parts: ['良', '月'], story: '右邊的「月」是月亮，左邊的「良」念起來像「朗」。月亮又圓又亮，就是「朗」；聲音清楚響亮，也叫「朗」。', sentence: '老師請我上臺朗讀課文。', build: { layout: 'lr', show: ['良', '？'], answer: '月', options: ['月', '阝', '氵', '犭'], clue: '想一想：很久以前，這個字說的是晚上天上的亮光，右邊放什麼？' } },
      { id: 'h-布', combo: { type: '形聲字', pict: '下面是「巾」，是一塊布；上面短短的一筆，念起來像「布」。棉麻織成的東西是「布」，也有「散開、鋪滿」的意思。' }, char: '布', zhuyin: 'ㄅㄨˋ', radical: '巾', strokes: 5, words: ['烏雲密布', '布置'], say: '布，布置的布', cloze: '＿置', img: 'dark-clouds.png', options: ['布', '希', '市', '帝'], clue: '這個字的下面是「巾」，上面是一橫一撇。', explain: '答案是「布」；「希」的上面是「爻」，「市」的上面是一點一橫，「帝」的上面像立。', parts: ['𠂇', '巾'], story: '下面是「巾」，是一塊布。織出來的布可以攤開、鋪滿，所以「布」也有散開的意思，像「烏雲密布」。', sentence: '我們一起布置教室。' },
      { id: 'h-蹤', combo: { layout: 'lr', parts: [['足', 'm', '腳'], ['從', 's', '']] }, char: '蹤', zhuyin: 'ㄗㄨㄥ', radical: '足', strokes: 18, words: ['無影無蹤', '追蹤'], say: '蹤，追蹤的蹤', cloze: '追＿', img: 'vanish.png', options: ['蹤', '縱', '從', '棕'], clue: '這個字的左邊是足字旁，右邊是「從」。', explain: '答案是「蹤」；「縱」的左邊是糸字旁，「從」的左邊沒有東西，「棕」的左邊是木字旁。', parts: ['足', '從'], story: '左邊是足字旁，和腳有關，右邊的「從」念起來像「蹤」。腳走過留下的痕跡，就是「蹤」。', sentence: '警察順著腳印追蹤小偷。', build: { layout: 'lr', show: ['？', '從'], answer: '足', options: ['足', '糸', '木', '彳'], clue: '想一想：走過留下的痕跡，是身體的哪裡踩出來的？左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-維妙維肖', word: '維妙維肖', meaning: '畫得或做得非常像，好像真的一樣。', example: '他捏的小狗＿＿＿＿，好像會叫。', img: 'lifelike.png', options: ['維妙維肖', '雷電交加', '讚嘆不已', '圍觀'] },
      { id: 'v-佛寺', word: '佛寺', meaning: '和尚住、念經拜拜的地方。', example: '山上的＿＿傳來咚咚的鐘聲。', img: 'temple.png', options: ['佛寺', '屋梁', '老鷹', '晴朗'] },
      { id: 'v-屋梁', word: '屋梁', meaning: '房子最上面，橫著撐住屋頂的大木頭。', example: '燕子在＿＿上做了一個窩。', img: 'beam.png', options: ['屋梁', '孫子', '鳥糞', '一旦'] },
      { id: 'v-鳥糞', word: '鳥糞', meaning: '鳥拉出來的大便。', example: '車子停在樹下，被弄得滿是＿＿。', img: 'bird-poop.png', options: ['鳥糞', '和尚', '佛寺', '奮力'] },
      { id: 'v-和尚', word: '和尚', meaning: '在寺廟裡修行、剃光頭的男生。', example: '寺廟裡的＿＿每天早上都要念經。', img: 'monk.png', options: ['和尚', '老鷹', '孫子', '圍觀'] },
      { id: 'v-困擾', cloze: true, clozeOptions: ['困擾', '開心', '得意', '輕鬆'], word: '困擾', meaning: '遇到麻煩，不知道怎麼辦，很煩惱。', example: '樓上每天晚上都很吵，讓我們很＿＿。', img: 'troubled.png', options: ['困擾', '逼真', '受邀', '晴朗'] },
      { id: 'v-老鷹', word: '老鷹', meaning: '眼睛很銳利、嘴巴彎彎、會在天上盤旋抓小動物的大鳥。', example: '＿＿在天上繞圈圈，找地上的小動物。', img: 'eagle.png', options: ['老鷹', '鳥糞', '屋梁', '追'] },
      { id: 'v-受邀', word: '受邀', meaning: '被別人請去。', example: '姊姊＿＿到電視臺表演唱歌。', img: 'invited.png', options: ['受邀', '相信', '奮力', '無影無蹤'] },
      { id: 'v-逼真', word: '逼真', meaning: '非常像，看起來跟實物一模一樣。', example: '這朵假花做得好＿＿，連蝴蝶都飛過來。', img: 'realistic.png', options: ['逼真', '困擾', '一旦', '佛寺'] },
      { id: 'v-讚嘆不已', word: '讚嘆不已', meaning: '一直稱讚，覺得太棒了。', example: '看到美麗的煙火，大家都＿＿＿＿。', img: 'praise.png', options: ['讚嘆不已', '烏雲密布', '維妙維肖', '和尚'] },
      { id: 'v-孫子', word: '孫子', meaning: '兒女生的小孩。', example: '奶奶最喜歡帶＿＿去公園散步。', img: 'grandson.png', options: ['孫子', '和尚', '老鷹', '逼真'] },
      { id: 'v-追', cloze: true, clozeOptions: ['追', '躲', '坐', '睡'], word: '追', meaning: '跟在後面趕過去。', example: '小貓在後面＿著毛線球跑。', img: 'chase.png', options: ['追', '受邀', '屋梁', '相信'] },
      { id: 'v-一旦', word: '一旦', meaning: '要是真的發生的話。', example: '＿＿下起大雨，比賽就要停止。', img: 'if-ever.png', options: ['一旦', '晴朗', '鳥糞', '讚嘆不已'] },
      { id: 'v-相信', cloze: true, clozeOptions: ['相信', '懷疑', '忘記', '討厭'], word: '相信', meaning: '覺得是真的，不懷疑。', example: '我＿＿只要努力練習，一定會進步。', img: 'believe.png', options: ['相信', '追', '孫子', '雷電交加'] },
      { id: 'v-晴朗', cloze: true, clozeOptions: ['晴朗', '陰暗', '潮溼', '寒冷'], word: '晴朗', meaning: '天氣很好，沒有雲，陽光亮亮的。', example: '今天天氣＿＿，適合去爬山。', img: 'sunny.png', options: ['晴朗', '圍觀', '困擾', '佛寺'] },
      { id: 'v-烏雲密布', word: '烏雲密布', meaning: '天空被一大片黑黑的雨雲蓋住。', example: '天空突然＿＿＿＿，看來快要下雨了。', img: 'dark-clouds.png', options: ['烏雲密布', '維妙維肖', '無影無蹤', '受邀'] },
      { id: 'v-雷電交加', word: '雷電交加', meaning: '一下打雷、一下閃電，一起來。', example: '外面＿＿＿＿，弟弟嚇得躲進被子裡。', img: 'thunder.png', options: ['雷電交加', '讚嘆不已', '一旦', '老鷹'] },
      { id: 'v-奮力', cloze: true, clozeOptions: ['奮力', '輕輕', '慢慢', '偷偷'], word: '奮力', meaning: '使出全身所有的勁。', example: '選手＿＿往前衝，第一個跑到終點。', img: 'all-out.png', options: ['奮力', '鳥糞', '逼真', '和尚'] },
      { id: 'v-無影無蹤', word: '無影無蹤', meaning: '完全不見了，一點痕跡也找不到。', example: '小偷一轉眼就跑得＿＿＿＿。', img: 'vanish.png', options: ['無影無蹤', '烏雲密布', '雷電交加', '孫子'] },
      { id: 'v-圍觀', word: '圍觀', meaning: '很多人擠在四周一起看。', example: '街頭藝人在表演，很多人在旁邊＿＿。', img: 'crowd.png', options: ['圍觀', '追', '相信', '屋梁'] }
    ],
    charwords: [
      { id: 'cw-維', char: '維', img: 'cw-keep-order.png', charMeaning: '保持。', word: '維持', meaning: '讓事情一直保持原來的樣子。', example: '下課時要＿＿秩序，不要推擠。', options: ['維持', '肖像', '橋梁', '元旦'] },
      { id: 'cw-肖', char: '肖', img: 'cw-portrait.png', charMeaning: '相像。', word: '肖像', meaning: '畫一個人臉和樣子的畫。', example: '畫家幫爺爺畫了一張＿＿。', options: ['肖像', '佛像', '困難', '追趕'] },
      { id: 'cw-佛', char: '佛', img: 'cw-buddha-statue.png', charMeaning: '佛教裡大家敬拜的人。', word: '佛像', meaning: '照著佛的樣子做出來的雕像。', example: '寺廟裡有一尊金色的＿＿。', options: ['佛像', '肖像', '邀請', '朗讀'] },
      { id: 'cw-寺', char: '寺', img: 'cw-shrine.png', charMeaning: '拜拜的地方。', word: '寺廟', meaning: '大家去拜拜、祈福的地方。', example: '過年時，奶奶帶我去＿＿拜拜。', options: ['寺廟', '牛糞', '打擾', '孫女'] },
      { id: 'cw-梁', char: '梁', img: 'cw-bridge.png', charMeaning: '架在上面的長木頭，也指橋。', word: '橋梁', meaning: '架在河上，讓人走過去的建築。', example: '河上有一座長長的＿＿。', options: ['橋梁', '高尚', '獵鷹', '互相'] },
      { id: 'cw-糞', char: '糞', img: 'cw-cow-dung.png', charMeaning: '動物拉出來的大便。', word: '牛糞', meaning: '牛拉出來的大便。', example: '農夫把＿＿拿來當肥料。', options: ['牛糞', '寺廟', '逼近', '布置'] },
      { id: 'cw-尚', char: '尚', img: 'cw-kind-act.png', charMeaning: '品格很好、很高。', word: '高尚', meaning: '品格很好、很值得尊敬。', example: '幫助別人是很＿＿的行為。', options: ['高尚', '維持', '追蹤', '牛糞'] },
      { id: 'cw-困', char: '困', img: 'cw-hard-task.png', charMeaning: '很難、走不出來。', word: '困難', meaning: '很難做到的事。', example: '遇到＿＿不要放棄，要想辦法。', options: ['困難', '橋梁', '元旦', '邀請'] },
      { id: 'cw-擾', char: '擾', img: 'cw-dont-disturb.png', charMeaning: '吵到、弄亂。', word: '打擾', meaning: '吵到別人、麻煩別人。', example: '爸爸在工作，我們不要去＿＿他。', options: ['打擾', '高尚', '佛像', '朗讀'] },
      { id: 'cw-鷹', char: '鷹', img: 'cw-falcon.png', charMeaning: '會抓小動物的大鳥。', word: '獵鷹', meaning: '被人訓練來幫忙打獵的鷹。', example: '＿＿從天上衝下來，抓住了獵物。', options: ['獵鷹', '孫女', '維持', '寺廟'] },
      { id: 'cw-邀', char: '邀', img: 'cw-invite-party.png', charMeaning: '請別人來。', word: '邀請', meaning: '請別人來參加。', example: '小明＿＿同學來參加他的生日會。', options: ['邀請', '追趕', '肖像', '困難'] },
      { id: 'cw-逼', char: '逼', img: 'cw-typhoon.png', charMeaning: '靠近。', word: '逼近', meaning: '越來越靠近。', example: '颱風正在＿＿，大家要做好準備。', options: ['逼近', '布置', '打擾', '橋梁'] },
      { id: 'cw-孫', char: '孫', img: 'cw-granddaughter.png', charMeaning: '兒女生的孩子。', word: '孫女', meaning: '兒女生的女孩。', example: '爺爺抱著小＿＿，笑得好開心。', options: ['孫女', '獵鷹', '互相', '牛糞'] },
      { id: 'cw-追', char: '追', img: 'cw-chase-ball.png', charMeaning: '在後面趕。', word: '追趕', meaning: '在後面快快的跑，想要趕上。', example: '小狗在後面＿＿滾來滾去的球。', options: ['追趕', '元旦', '高尚', '佛像'] },
      { id: 'cw-旦', char: '旦', img: 'cw-new-year.png', charMeaning: '早晨、某一天。', word: '元旦', meaning: '每年一月一日，新的一年第一天。', example: '＿＿那天，我們一早去看升旗。', options: ['元旦', '逼近', '追蹤', '寺廟'] },
      { id: 'cw-相', char: '相', img: 'cw-help-each.png', charMeaning: '彼此。', word: '互相', meaning: '你對我、我對你，彼此一起。', example: '同學之間要＿＿幫忙。', options: ['互相', '打擾', '孫女', '維持'] },
      { id: 'cw-朗', char: '朗', img: 'cw-read-aloud.png', charMeaning: '聲音清楚響亮。', word: '朗讀', meaning: '大聲、清楚的念出來。', example: '老師請我上臺＿＿課文。', options: ['朗讀', '困難', '獵鷹', '邀請'] },
      { id: 'cw-布', char: '布', img: 'cw-decorate.png', charMeaning: '擺放、安排。', word: '布置', meaning: '把東西擺好，裝飾一下。', example: '我們一起＿＿教室，準備開同樂會。', options: ['布置', '肖像', '元旦', '高尚'] },
      { id: 'cw-蹤', char: '蹤', img: 'cw-footprints.png', charMeaning: '走過留下的痕跡。', word: '追蹤', meaning: '跟著痕跡一路找下去。', example: '警察順著腳印＿＿小偷。', options: ['追蹤', '互相', '橋梁', '朗讀'] }
    ],
    idioms: [
      { id: 'i-進退維谷', situationImg: 'id-stuck-cat.png',
        anim: { bg: 'park', a: { tree: ['🌳', 50, 50, 30], cat: ['🐱', 50, 30, 12], q: ['❓', 70, 22, 10, 'h'] },
          s: [['小貓爬到了樹上。', [['jump', 'cat']]],
            ['往上爬太高，往下跳太陡。', [['shake', 'cat']]],
            ['牠卡在中間，不知道怎麼辦。', [['in', 'q'], ['wig', 'cat']]]] },
        idiom: '進退維谷', char: '維', meaning: '往前走不行，往後退也不行，不知道怎麼辦。', example: '前面是大水溝，後面有大狗，小羊進退維谷。', situation: '小貓爬到樹上，往上太高、往下太陡，卡在中間不知道怎麼辦。',
        fill: { options: ['山路前面坍方、後面塞車，我們真是＿＿＿＿。', '路又寬又平，想往哪裡走都可以，真是＿＿＿＿。'], clue: '提示：哪一句是前進後退都不行？', explain: '第一句用得對：前面坍方、後面塞車，走不了。路又寬又平，想去哪裡都可以。' } },
      { id: 'i-名落孫山', situationImg: 'id-not-chosen.png',
        anim: {
          fix: { s: { 3: [['shake', 'kid'], ['mood', 'kid', 'sad']] } },
          bg: 'school', a: { board: ['📋', 50, 34, 18], kid: ['🧒', 30, 66, 14], sad: ['😢', 30, 44, 10, 'h'] },
          s: [['選拔的名單貼出來了。', [['pop', 'board']]],
            ['哥哥找了又找。', [['mv', 'kid', [66, 66, 900]]]],
            ['名單上沒有他的名字。', [['in', 'sad'], ['shake', 'kid']]]] },
        idiom: '名落孫山', char: '孫', meaning: '考試或比賽沒有被選上。', example: '他這次沒有好好準備，結果名落孫山。', situation: '哥哥參加選拔，在名單上找來找去，都找不到自己的名字。',
        fill: { options: ['他練習得不夠，這次選拔＿＿＿＿了。', '他得了第一名，順利被選上，真是＿＿＿＿。'], clue: '提示：哪一句是沒有被選上？', explain: '第一句用得對：練習不夠，沒有選上。得第一名被選上，是金榜題名。' } },
      { id: 'i-信誓旦旦', situationImg: 'id-promise-mom.png',
        anim: {
          fix: { a: { veg: ['🥦', 50, 68, 11] } },
          bg: 'home', a: { mom: ['👩', 70, 62, 16], kid: ['🧒', 30, 64, 14], hand: ['✋', 30, 40, 10, 'h'] },
          s: [['弟弟不愛吃青菜。', [['shake', 'kid']]],
            ['他舉起手，認真的向媽媽保證。', [['in', 'hand'], ['bob', 'kid']]],
            ['以後一定把青菜吃光光！', [['bow', 'kid'], ['jump', 'mom']]]] },
        idiom: '信誓旦旦', char: '旦', meaning: '說話很誠懇，保證一定做到。', example: '弟弟信誓旦旦的說，以後每天都會自己整理書包。', situation: '弟弟舉起手，很認真的向媽媽保證，以後不再挑食。',
        fill: { options: ['他＿＿＿＿的說，明天一定準時到。', '他隨口亂說，一點也不認真，真是＿＿＿＿。'], clue: '提示：哪一句是很認真的保證？', explain: '第一句用得對：認真保證一定準時。隨口亂說，一點也不認真。' } },
      { id: 'i-另眼相看', situationImg: 'id-piano-star.png',
        anim: { bg: 'school', a: { girl: ['👧', 50, 60, 14], note: ['🎵', 50, 36, 10, 'h'], fans: ['👏', 80, 66, 12, 'h'] },
          s: [['小美平常很安靜。', [['bob', 'girl']]],
            ['才藝表演時，她彈了一首好聽的曲子。', [['in', 'note'], ['wig', 'note']]],
            ['大家都覺得她好厲害！', [['in', 'fans'], ['jump', 'girl']]]] },
        idiom: '另眼相看', char: '相', meaning: '用不一樣的眼光看待，變得很重視。', example: '他在比賽得了冠軍，大家都對他另眼相看。', situation: '平常安靜的小美，在才藝表演彈了一首好聽的曲子，大家都覺得她好厲害。',
        fill: { options: ['她的畫得了大獎，同學都對她＿＿＿＿。', '他和大家一樣，沒有什麼特別的表現，大家對他＿＿＿＿。'], clue: '提示：哪一句是大家開始用不一樣的眼光看他？', explain: '第一句用得對：得了大獎，大家開始重視她。沒有特別表現，大家也就不會特別看待。' } },
      { id: 'i-豁然開朗', situationImg: 'id-got-it.png',
        anim: {
          fix: { bg: 'school', a: { kid: ['🧒', 34, 62, 15], q: ['❓', 34, 26, 10], book: ['📖', 58, 64, 13], bulb: ['💡', 34, 26, 10] }, s: { 1: [['in', 'q'], ['wig', 'kid']], 2: [['in', 'book'], ['wig', 'book']], 3: [['out', 'q'], ['in', 'bulb'], ['jump', 'kid']] } },
          bg: 'desk', a: { kid: ['🤔', 40, 62, 14], book: ['📘', 66, 70, 10], bulb: ['💡', 40, 36, 11, 'h'] },
          s: [['小明想了好久，都解不出這一題。', [['shake', 'kid']]],
            ['他翻開書，看了一個提示。', [['wig', 'book']]],
            ['一下子就懂了！', [['in', 'bulb'], ['jump', 'kid']]]] },
        idiom: '豁然開朗', char: '朗', meaning: '本來想不通，忽然一下子明白了。', example: '聽了老師的說明，我豁然開朗。', situation: '小明想了好久都解不出數學題，看了提示後一下子就懂了。',
        fill: { options: ['看了提示，我＿＿＿＿，馬上就算出答案。', '我想了一整天，還是不懂，真是＿＿＿＿。'], clue: '提示：哪一句是忽然想通了？', explain: '第一句用得對：看了提示一下子就懂了。想了一整天還是不懂，就不是想通了。' } },
      { id: 'i-開誠布公', situationImg: 'id-talk-it-out.png',
        anim: { bg: 'school', a: { a1: ['👦', 30, 64, 14], a2: ['🧒', 70, 64, 14], talk: ['💬', 50, 40, 11, 'h'], heart: ['❤️', 50, 40, 11, 'h'] },
          s: [['小華和小明吵架了。', [['shake', 'a1'], ['shake', 'a2']]],
            ['他們坐下來，把心裡的想法都說出來。', [['in', 'talk'], ['bob', 'a1']]],
            ['誤會解開，又變回好朋友。', [['out', 'talk'], ['in', 'heart'], ['jump', 'a2']]]] },
        idiom: '開誠布公', char: '布', meaning: '誠心誠意，把心裡的話坦白說出來。', example: '兩個好朋友開誠布公的談一談，誤會就解開了。', situation: '小華和小明吵架了，坐下來把心裡的想法都說出來，又和好了。',
        fill: { options: ['我們＿＿＿＿的說出想法，誤會就解開了。', '他什麼都藏在心裡，不肯說真話，真是＿＿＿＿。'], clue: '提示：哪一句是坦白說出心裡話？', explain: '第一句用得對：坦白說出想法，解開誤會。什麼都藏在心裡，是不坦白。' } }
    ],
    fix: [
      { id: 'fx-維', char: '維', wrong: '唯', sentence: '下課時要維持秩序。', options: ['維', '唯', '堆'], clue: '這裡是說一直保持，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「維」。一直保持是「維持」；「唯」是唯一的唯。' },
      { id: 'fx-肖', char: '肖', wrong: '消', sentence: '畫家幫爺爺畫肖像。', options: ['肖', '消', '削'], clue: '這裡是說畫一個人樣子的畫，想一想，哪一個字的旁邊沒有三點水？', explain: '要改成「肖」。畫人的樣子是「肖像」；「消」是消失的消。' },
      { id: 'fx-佛', char: '佛', wrong: '拂', sentence: '寺廟裡有一尊金色的佛像。', options: ['佛', '拂', '沸'], clue: '這裡是說大家敬拜的雕像，想一想，哪一個字的左邊是單人旁？', explain: '要改成「佛」。大家敬拜的雕像是「佛像」；「拂」的左邊是提手旁。' },
      { id: 'fx-寺', char: '寺', wrong: '詩', sentence: '山上有一間古老的寺廟。', options: ['寺', '詩', '時'], clue: '這裡是說拜拜的地方，想一想，哪一個字的上面是「土」、下面是「寸」？', explain: '要改成「寺」。拜拜的地方是「寺廟」；「詩」是寫詩的詩。' },
      { id: 'fx-梁', char: '梁', wrong: '涼', sentence: '河上有一座長長的橋梁。', options: ['梁', '涼', '粱'], clue: '這裡是說架在河上的橋，想一想，哪一個字的下面是「木」？', explain: '要改成「梁」。架在河上的是「橋梁」；「涼」是涼快的涼。' },
      { id: 'fx-糞', char: '糞', wrong: '異', sentence: '農夫用牛糞當肥料。', options: ['糞', '異', '翼'], clue: '這裡是說牛拉出來的大便，想一想，哪一個字的上面是「米」？', explain: '要改成「糞」。牛的大便是「牛糞」；「異」的上面沒有米。' },
      { id: 'fx-尚', char: '尚', wrong: '常', sentence: '幫助別人是高尚的行為。', options: ['尚', '常', '堂'], clue: '這裡是說品格很好，想一想，哪一個字的下面是「向」，沒有「巾」？', explain: '要改成「尚」。品格很好是「高尚」；「常」是常常的常。' },
      { id: 'fx-困', char: '困', wrong: '因', sentence: '遇到困難不要放棄。', options: ['困', '因', '固'], clue: '這裡是說很難的事，想一想，哪一個字的大方框裡面是「木」？', explain: '要改成「困」。很難的事是「困難」；「因」是因為的因。' },
      { id: 'fx-擾', char: '擾', wrong: '優', sentence: '爸爸在工作，不要去打擾他。', options: ['擾', '優', '憂'], clue: '這裡是說吵到別人，想一想，哪一個字的左邊是提手旁？', explain: '要改成「擾」。吵到別人是「打擾」；「優」是優點的優。' },
      { id: 'fx-鷹', char: '鷹', wrong: '應', sentence: '老鷹在天上飛來飛去。', options: ['鷹', '應', '鶯'], clue: '這裡是說會抓小動物的大鳥，想一想，哪一個字的下面是「鳥」？', explain: '要改成「鷹」。會抓小動物的大鳥是「老鷹」；「應」是應該的應。' },
      { id: 'fx-邀', char: '邀', wrong: '激', sentence: '小明邀請同學來家裡玩。', options: ['邀', '激', '繳'], clue: '這裡是說請別人來，想一想，哪一個字的左下是「辶」？', explain: '要改成「邀」。請別人來是「邀請」；「激」是感激的激。' },
      { id: 'fx-逼', char: '逼', wrong: '福', sentence: '颱風正在逼近臺灣。', options: ['逼', '福', '幅'], clue: '這裡是說越來越靠近，想一想，哪一個字的左下是「辶」？', explain: '要改成「逼」。越來越靠近是「逼近」；「福」是幸福的福。' },
      { id: 'fx-孫', char: '孫', wrong: '係', sentence: '爺爺抱著小孫女。', options: ['孫', '係', '孩'], clue: '這裡是說兒女生的女孩，想一想，哪一個字的左邊是子字旁、右邊是「系」？', explain: '要改成「孫」。兒女生的女孩是「孫女」；「係」是關係的係。' },
      { id: 'fx-追', char: '追', wrong: '堆', sentence: '小狗在後面追著球跑。', options: ['追', '堆', '退'], clue: '這裡是說在後面趕，想一想，哪一個字的左下是「辶」，裡面不是「艮」？', explain: '要改成「追」。在後面趕是「追」；「堆」是一堆的堆。' },
      { id: 'fx-旦', char: '旦', wrong: '但', sentence: '元旦那天，我們去看升旗。', options: ['旦', '但', '且'], clue: '這裡是說新年第一天，想一想，哪一個字的左邊沒有單人旁？', explain: '要改成「旦」。新年第一天是「元旦」；「但」是但是的但。' },
      { id: 'fx-相', char: '相', wrong: '想', sentence: '同學要互相幫忙。', options: ['相', '想', '箱'], clue: '這裡是說彼此，想一想，哪一個字的下面沒有「心」？', explain: '要改成「相」。彼此是「互相」；「想」是想念的想。' },
      { id: 'fx-朗', char: '朗', wrong: '郎', sentence: '老師請我上臺朗讀課文。', options: ['朗', '郎', '浪'], clue: '這裡是說大聲念出來，想一想，哪一個字的右邊是「月」？', explain: '要改成「朗」。大聲念出來是「朗讀」；「郎」是新郎的郎。' },
      { id: 'fx-布', char: '布', wrong: '希', sentence: '我們一起布置教室。', options: ['布', '希', '市'], clue: '這裡是說擺放裝飾，想一想，哪一個字的上面是一橫一撇？', explain: '要改成「布」。擺放裝飾是「布置」；「希」是希望的希。' },
      { id: 'fx-蹤', char: '蹤', wrong: '縱', sentence: '警察順著腳印追蹤小偷。', options: ['蹤', '縱', '從'], clue: '這裡是說跟著痕跡找，想一想，哪一個字的左邊是足字旁？', explain: '要改成「蹤」。跟著痕跡找是「追蹤」；「縱」的左邊是糸字旁。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿持」是讓事情一直保持原來的樣子。', sentence: '下課時要＿持秩序。', frame: '＿持', options: ['維', '唯'], answer: '維', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「維」；「唯」是唯一的唯，左邊是口字旁。' },
      { id: 's2', meaning: '「＿一」是只有一個。', sentence: '他是班上＿一會彈琴的人。', frame: '＿一', options: ['唯', '維'], answer: '唯', clue: '提示：這句話在說只有一個，左邊是口字旁。', explain: '答案是「唯」；「維」是維持的維，左邊是糸字旁。' },
      { id: 's3', meaning: '「＿像」是畫一個人樣子的畫。', sentence: '畫家幫爺爺畫＿像。', frame: '＿像', options: ['肖', '消'], answer: '肖', clue: '提示：這個字的旁邊沒有三點水。', explain: '答案是「肖」；「消」是消失的消，左邊有三點水。' },
      { id: 's4', meaning: '「＿失」是不見了。', sentence: '彩虹慢慢＿失了。', frame: '＿失', options: ['消', '肖'], answer: '消', clue: '提示：這句話在說不見了，左邊有三點水。', explain: '答案是「消」；「肖」是肖像的肖，旁邊沒有三點水。' },
      { id: 's5', meaning: '「＿難」是很難做到的事。', sentence: '遇到＿難不要放棄。', frame: '＿難', options: ['困', '因'], answer: '困', clue: '提示：大方框裡面是「木」。', explain: '答案是「困」；「因」是因為的因，大方框裡面是「大」。' },
      { id: 's6', meaning: '「＿為」是用來說明為什麼的詞。', sentence: '＿為下雨，我們沒有出去玩。', frame: '＿為', options: ['因', '困'], answer: '因', clue: '提示：這句話在說為什麼，大方框裡面是「大」。', explain: '答案是「因」；「困」是困難的困，大方框裡面是「木」。' },
      { id: 's7', meaning: '「老＿」是會在天上抓小動物的大鳥。', sentence: '老＿在天上飛。', frame: '老＿', options: ['鷹', '應'], answer: '鷹', clue: '提示：這個字的下面是「鳥」。', explain: '答案是「鷹」；「應」是應該的應，下面是「心」。' },
      { id: 's8', meaning: '「＿該」是理所當然要這樣做。', sentence: '我們＿該準時上學。', frame: '＿該', options: ['應', '鷹'], answer: '應', clue: '提示：這句話在說該做的事，下面是「心」。', explain: '答案是「應」；「鷹」是老鷹的鷹，下面是「鳥」。' },
      { id: 's9', meaning: '「＿請」是請別人來參加。', sentence: '我＿請同學來家裡玩。', frame: '＿請', options: ['邀', '激'], answer: '邀', clue: '提示：這個字的左下是「辶」。', explain: '答案是「邀」；「激」是感激的激，左邊是三點水。' },
      { id: 's10', meaning: '「感＿」是很感謝，心裡很感動。', sentence: '我很感＿你的幫忙。', frame: '感＿', options: ['激', '邀'], answer: '激', clue: '提示：這句話在說心裡感謝，左邊是三點水。', explain: '答案是「激」；「邀」是邀請的邀，左下是「辶」。' },
      { id: 's11', meaning: '「晴＿」是天氣很好，陽光亮亮的。', sentence: '今天天氣晴＿。', frame: '晴＿', options: ['朗', '郎'], answer: '朗', clue: '提示：這個字的右邊是「月」。', explain: '答案是「朗」；「郎」是新郎的郎，右邊是「阝」。' },
      { id: 's12', meaning: '「新＿」是結婚時的男生。', sentence: '新＿和新娘一起切蛋糕。', frame: '新＿', options: ['郎', '朗'], answer: '郎', clue: '提示：這句話在說結婚的男生，右邊是「阝」。', explain: '答案是「郎」；「朗」是晴朗的朗，右邊是「月」。' }
    ],
    listen: [
      { id: 'l1', text: '畫得或做得非常像，好像真的一樣。', answer: 0, options: [{ text: '維妙維肖', img: 'lifelike.png' }, { text: '烏雲密布', img: 'dark-clouds.png' }, { text: '讚嘆不已', img: 'praise.png' }, { text: '無影無蹤', img: 'vanish.png' }] },
      { id: 'l2', text: '在寺廟裡修行、剃光頭的男生。', answer: 0, options: [{ text: '和尚', img: 'monk.png' }, { text: '孫子', img: 'grandson.png' }, { text: '老鷹', img: 'eagle.png' }, { text: '佛寺', img: 'temple.png' }] },
      { id: 'l3', text: '遇到麻煩，不知道怎麼辦，很煩惱。', answer: 0, options: [{ text: '困擾', img: 'troubled.png' }, { text: '相信', img: 'believe.png' }, { text: '晴朗', img: 'sunny.png' }, { text: '受邀', img: 'invited.png' }] },
      { id: 'l4', text: '被別人請去。', answer: 0, options: [{ text: '受邀', img: 'invited.png' }, { text: '追', img: 'chase.png' }, { text: '圍觀', img: 'crowd.png' }, { text: '奮力', img: 'all-out.png' }] },
      { id: 'l5', text: '天空被一大片黑黑的雨雲蓋住。', answer: 0, options: [{ text: '烏雲密布', img: 'dark-clouds.png' }, { text: '雷電交加', img: 'thunder.png' }, { text: '晴朗', img: 'sunny.png' }, { text: '屋梁', img: 'beam.png' }] },
      { id: 'l6', text: '完全不見了，一點痕跡也找不到。', answer: 0, options: [{ text: '無影無蹤', img: 'vanish.png' }, { text: '維妙維肖', img: 'lifelike.png' }, { text: '逼真', img: 'realistic.png' }, { text: '鳥糞', img: 'bird-poop.png' }] },
      { id: 'l7', text: '使出全身所有的勁。', answer: 0, options: [{ text: '奮力', img: 'all-out.png' }, { text: '一旦', img: 'if-ever.png' }, { text: '相信', img: 'believe.png' }, { text: '和尚', img: 'monk.png' }] },
      { id: 'l8', text: '很多人擠在四周一起看。', answer: 0, options: [{ text: '圍觀', img: 'crowd.png' }, { text: '讚嘆不已', img: 'praise.png' }, { text: '佛寺', img: 'temple.png' }, { text: '孫子', img: 'grandson.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '什麼', noun: '怎麼樣' },
      pickName: '看圖選一選', pickSay: '看圖，選出是什麼東西越來越怎麼樣，說說看。',
      /* 短語一：什麼＋越來越＋怎麼樣 */
      intro: { example: '雨聲越來越大', img: 'pr-rain-loud.png',
        parts: [{ text: '雨聲', role: '什麼' }, { text: '越來越' }, { text: '大', role: '怎麼樣' }],
        explain: '先說是什麼，再說「越來越」，最後說它變得怎麼樣，表示慢慢一直在改變。' },
      pick: [
        { id: 'ph1', img: 'pr-balloon.png', before: '', join: '越來越', noun: '大', ask: '什麼越來越大', look: '再看看圖片，小朋友在吹什麼？', options: ['氣球', '螞蟻', '石頭', '鉛筆'], clue: '提示：小朋友一直往裡面吹氣。', explain: '答案是「氣球」，是「氣球越來越大」。' },
        { id: 'ph2', img: 'pr-dark-sky.png', before: '', join: '越來越', noun: '暗', ask: '什麼越來越暗', look: '再看看圖片，太陽下山了。', options: ['天色', '太陽', '燈泡', '白雪'], clue: '提示：太陽下山，抬頭看看上面。', explain: '答案是「天色」，是「天色越來越暗」。' },
        { id: 'ph3', img: 'pr-grow-tree.png', before: '', join: '越來越', noun: '高', ask: '什麼越來越高', look: '再看看圖片，它一年比一年長得高。', options: ['小樹', '石頭', '杯子', '書包'], clue: '提示：它種在土裡，會慢慢長大。', explain: '答案是「小樹」，是「小樹越來越高」。' },
        { id: 'ph4', img: 'pr-melt-ice.png', before: '', join: '越來越', noun: '小', ask: '什麼越來越小', look: '再看看圖片，太陽下有東西在融化。', options: ['冰塊', '西瓜', '大象', '房子'], clue: '提示：它冷冷的，晒到太陽會變成水。', explain: '答案是「冰塊」，是「冰塊越來越小」。' },
        { id: 'ph5', img: 'pr-cold-wind.png', before: '', join: '越來越', noun: '冷', ask: '什麼越來越冷', look: '再看看圖片，大家都穿上厚外套了。', options: ['天氣', '火爐', '熱湯', '太陽'], clue: '提示：冬天快到了，外面吹著冷風。', explain: '答案是「天氣」，是「天氣越來越冷」。' },
        { id: 'ph6', img: 'pr-fat-cat.png', before: '', join: '越來越', noun: '胖', ask: '什麼越來越胖', look: '再看看圖片，牠每天吃很多。', options: ['小貓', '竹竿', '筷子', '鉛筆'], clue: '提示：牠喵喵叫，肚子圓圓的。', explain: '答案是「小貓」，是「小貓越來越胖」。' },
        { id: 'ph7', img: 'pr-long-hair.png', before: '', join: '越來越', noun: '長', ask: '什麼越來越長', look: '再看看圖片，女孩頭上的東西長到腰了。', options: ['頭髮', '梳子', '鏡子', '髮夾'], clue: '提示：長在頭上，一直沒剪。', explain: '答案是「頭髮」，是「頭髮越來越長」。' },
        { id: 'ph8', img: 'pr-loud-class.png', before: '', join: '越來越', noun: '吵', ask: '什麼越來越吵', look: '再看看圖片，下課了，大家都在說話。', options: ['教室', '月亮', '枕頭', '雲朵'], clue: '提示：大家上課的地方。', explain: '答案是「教室」，是「教室越來越吵」。' }
      ],
      say: [],
      /* 第二個短語：做什麼＋得＋無○無○ */
      phrase2: {
        intro: { example: '玩得無憂無慮', img: 'pz-carefree.png',
          parts: [{ text: '玩', role: '做什麼' }, { text: '得', role: '得' }, { text: '無憂無慮', role: '無○無○' }],
          explain: '先說做什麼，加上「得」，再用「無○無○」說做得怎麼樣。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-vanish-cat.png', before: '小貓一溜煙跑得', join: '', noun: '', ask: '小貓跑得怎麼樣', look: '再看看圖片，小貓跑走了，到處都找不到。', options: ['無影無蹤', '清清楚楚', '整整齊齊', '慢慢吞吞'], clue: '提示：跑到看不見，連影子都沒有。', explain: '答案是「無影無蹤」，完整的短語是「跑得無影無蹤」。' },
          { id: 'p2-pz2', img: 'pz-carefree-kids.png', before: '孩子們在草地上玩得', join: '', noun: '', ask: '孩子們玩得怎麼樣', look: '再看看圖片，孩子們笑得好開心。', options: ['無憂無慮', '哭哭啼啼', '亂七八糟', '無影無蹤'], clue: '提示：一點煩惱也沒有。', explain: '答案是「無憂無慮」，完整的短語是「玩得無憂無慮」。' },
          { id: 'p2-pz3', img: 'pz-quiet-snow.png', before: '雪花落得', join: '', noun: '', ask: '雪花落得怎麼樣', look: '再看看圖片，雪花靜靜的飄下來。', options: ['無聲無息', '轟轟烈烈', '吵吵鬧鬧', '叮叮咚咚'], clue: '提示：一點聲音也聽不到。', explain: '答案是「無聲無息」，完整的短語是「落得無聲無息」。' },
          { id: 'p2-pz4', img: 'pz-endless-sea.png', before: '大海延伸得', join: '', noun: '', ask: '大海延伸得怎麼樣', look: '再看看圖片，海看不到盡頭。', options: ['無邊無際', '小小的', '窄窄的', '短短的'], clue: '提示：看過去找不到邊。', explain: '答案是「無邊無際」，完整的短語是「延伸得無邊無際」。' },
          { id: 'p2-pz5', img: 'pz-free-bird.png', before: '小鳥在天空飛得', join: '', noun: '', ask: '小鳥飛得怎麼樣', look: '再看看圖片，小鳥自由自在的飛。', options: ['無拘無束', '慢吞吞', '跌跌撞撞', '歪歪斜斜'], clue: '提示：想去哪裡就去哪裡，沒有人管。', explain: '答案是「無拘無束」，完整的短語是「飛得無拘無束」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-vanish-cat.png', parts: ['跑', '得', '無影無蹤'] },
          { id: 'pz2', img: 'pz-carefree-kids.png', parts: ['玩', '得', '無憂無慮'] },
          { id: 'pz3', img: 'pz-quiet-snow.png', parts: ['落', '得', '無聲無息'] },
          { id: 'pz4', img: 'pz-endless-sea.png', parts: ['延伸', '得', '無邊無際'] },
          { id: 'pz5', img: 'pz-free-bird.png', parts: ['飛', '得', '無拘無束'] }
        ]
      },
      words: [
        { word: '不得不', meaning: '一定要這樣做，沒有別的辦法。', img: 'must-do.png' },
        { word: '見識', meaning: '親眼看看，知道更多。', img: 'see-world.png' }
      ],
      choose: [
        { id: 'pw1', word: '不得不', options: ['雨太大了，我們不得不取消郊遊。', '我最愛吃冰淇淋，不得不開心的吃了一大碗。'], clue: '提示：想一想，「不得不」是自己很想做，還是沒有辦法只好做？', explain: '第一句用得對：雨太大，沒辦法只好取消。吃最愛的冰淇淋是自己想做的，不能用「不得不」。' },
        { id: 'pw2', word: '見識', options: ['我想去博物館見識古代的寶物。', '我閉上眼睛躺在床上，見識了很多東西。'], clue: '提示：想一想，「見識」要不要親眼去看？', explain: '第一句用得對：去博物館親眼看寶物。閉上眼睛躺著，看不到東西。' }
      ],
      make: [
        { id: 'pm1', word: '不得不', clue: '提示：想想看，有什麼事是你不太想做，可是一定要做的？', model: '鬧鐘響了，我不得不起床。' },
        { id: 'pm2', word: '見識', clue: '提示：想想看，你想去哪裡親眼看看什麼？', model: '我想去動物園見識真的老虎。' }
      ]
    },
    pattern: [
      { key: 'jingran', id: 'jr', title: '……竟然……', img: 'jingran.png',
        meaning: '前面說發生的事，「竟然」帶出想不到的結果。',
        examples: ['看起來小小的螞蟻，竟然搬得動大餅乾。'],
        match: [
          { id: 'pt-jr-m1', img: 'pt-swim-brother.png', front: '平常很怕水的弟弟，', options: ['竟然第一個游到對岸。', '果然還是很怕碰到水面。', '還是不敢靠近水邊。'], clue: '提示：哪一個結果最讓人想不到？', explain: '答案是「竟然第一個游到對岸」：怕水的弟弟游第一，真讓人想不到。' },
          { id: 'pt-jr-m2', img: 'pt-magic-hat.png', front: '魔術師把手一揮，', options: ['帽子裡竟然飛出一隻鴿子。', '他就把帽子好好的戴在頭上。', '他就把帽子收進箱子裡面。'], clue: '提示：魔術表演，哪一個結果最神奇？', explain: '答案是「帽子裡竟然飛出一隻鴿子」：空帽子變出鴿子，想不到。' },
          { id: 'pt-jr-m3', img: 'pt-small-horse.png', front: '這匹瘦瘦小小的馬，', options: ['竟然跑了第一名。', '果然跑得非常慢。', '一直低著頭吃草。'], clue: '提示：瘦小的馬，哪一個結果最讓人驚訝？', explain: '答案是「竟然跑了第一名」：瘦小的馬得第一，真想不到。' }
        ],
        conj: [
          { id: 'pt-jr-c1', full: '剛才還晴空萬里，竟然突然下起大雨。', img: 'pt-sudden-rain.png', sentence: '剛才還晴空萬里，＿＿突然下起大雨。', options: ['……竟然……', '一旦……，就……', '不但……，還……'], clue: '提示：好天氣突然下雨，想不到吧？數數看有幾個空格。', explain: '答案是「……竟然……」：晴天竟然下大雨，想不到。' },
          { id: 'pt-jr-c2', full: '看起來普通的蛋炒飯，竟然這麼好吃。', img: 'pt-fried-rice.png', sentence: '看起來普通的蛋炒飯，＿＿這麼好吃。', options: ['……竟然……', '一旦……，就……', '不但……，還……'], clue: '提示：普通的飯卻很好吃，想不到吧？數數看有幾個空格。', explain: '答案是「……竟然……」：普通的蛋炒飯竟然很好吃。' },
          { id: 'pt-jr-c3', full: '平常動作很慢的弟弟，竟然一下子就收好玩具。', img: 'pt-tidy-toys.png', sentence: '平常動作很慢的弟弟，＿＿一下子就收好玩具。', options: ['……竟然……', '一旦……，就……', '不但……，還……'], clue: '提示：動作慢的弟弟一下子就收好，想不到吧？數數看有幾個空格。', explain: '答案是「……竟然……」：慢吞吞的弟弟竟然很快收好。' }
        ],
        half: [
          { id: 'pt-jr-h1', front: '我以為這題很難，', clue: '提示：結果和你想的不一樣嗎？記得要說「竟然」。', model: '竟然一下子就算出來了。' },
          { id: 'pt-jr-h2', front: '小狗看到鏡子裡的自己，', clue: '提示：小狗會做出什麼好笑的事？記得要說「竟然」。', model: '竟然對著鏡子汪汪叫。' }
        ],
        whole: [
          { id: 'pt-jr-w1', clue: '提示：先說發生了什麼事，再用「竟然」說想不到的結果。想想看：有什麼事讓你嚇一跳？', model: '那隻小小的螞蟻，竟然搬得動一大塊餅乾。' }
        ] },
      { key: 'yidan', id: 'yd', title: '一旦……，就……', img: 'yidan.png',
        meaning: '「一旦」說假設發生的事，「就」說一定會有的結果。',
        examples: ['一旦太陽下山，天氣就會變涼。'],
        match: [
          { id: 'pt-yd-m1', img: 'pt-fire-alarm.png', front: '一旦發生火災，', options: ['警報器就會響起來。', '大家就繼續睡覺。', '就把門窗關緊不出去。'], clue: '提示：發生火災，會有什麼聲音提醒大家？', explain: '答案是「警報器就會響起來」：有火災，警報器就會響。' },
          { id: 'pt-yd-m2', img: 'pt-high-tide.png', front: '一旦開始漲潮，', options: ['遊客就要趕快離開沙灘。', '遊客就可以去沙灘中間玩。', '沙灘就會變得越來越大。'], clue: '提示：海水漲上來，人在沙灘上安全嗎？', explain: '答案是「遊客就要趕快離開沙灘」：漲潮了，就要快離開。' },
          { id: 'pt-yd-m3', img: 'pt-spring-buds.png', front: '一旦春天來了，', options: ['樹枝就會長出新芽。', '樹葉就會全部掉光。', '就會開始下大雪。'], clue: '提示：春天到了，樹會怎麼樣？', explain: '答案是「樹枝就會長出新芽」：春天來了，樹就發芽。' }
        ],
        conj: [
          { id: 'pt-yd-c1', full: '一旦生病了，就要好好休息。', img: 'pt-sick-rest.png', sentence: '＿＿生病了，＿要好好休息。', options: ['一旦……，就……', '……竟然……', '不但……，還……'], clue: '提示：要是生病了，該怎麼做？數數看有幾個空格。', explain: '答案是「一旦……，就……」：一旦生病，就要休息。' },
          { id: 'pt-yd-c2', full: '一旦下雨，路面就會變得很滑。', img: 'pt-wet-road.png', sentence: '＿＿下雨，路面＿會變得很滑。', options: ['一旦……，就……', '……竟然……', '不但……，還……'], clue: '提示：要是下雨，路會怎麼樣？數數看有幾個空格。', explain: '答案是「一旦……，就……」：一旦下雨，路就會滑。' },
          { id: 'pt-yd-c3', full: '一旦答應了別人，就要做到。', img: 'pt-keep-word.png', sentence: '＿＿答應了別人，＿要做到。', options: ['一旦……，就……', '……竟然……', '不但……，還……'], clue: '提示：要是答應了，應該怎麼做？數數看有幾個空格。', explain: '答案是「一旦……，就……」：一旦答應，就要做到。' }
        ],
        half: [
          { id: 'pt-yd-h1', front: '一旦開始玩手機，', clue: '提示：會有什麼結果？記得要說「就」。', model: '就很難停下來。' },
          { id: 'pt-yd-h2', front: '一旦冬天來了，', clue: '提示：冬天到了，大家會怎麼做？記得要說「就」。', model: '大家就會穿上厚外套。' }
        ],
        whole: [
          { id: 'pt-yd-w1', clue: '提示：先用「一旦」說假設發生的事，再用「就」說會有的結果。想想看：颱風來了會怎麼樣？', model: '一旦颱風來了，學校就會停課。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞，隔開來重複說好幾次，讀起來有節奏。', example: '課文說「有些人」相信，「有些人」不信。',
          show: { sentence: '有的人唱歌，有的人跳舞，有的人拍手。', mark: ['有的人'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '一下子颳風，一下子下雨，天氣真奇怪。', answer: true, mark: ['一下子'], clue: '提示：找找看，有沒有同樣的詞隔開來說了好幾次？', explain: '是類疊：「一下子」隔開來說了兩次。' },
            { id: 'rh-rp-y2', sentence: '今天的天氣變得很奇怪。', answer: false, clue: '提示：仔細聽，有沒有同樣的詞一直重複？', explain: '不是類疊：這句話沒有重複的說法。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['一步一步往上爬，終於爬到山頂。', '我們爬到山頂了。'], mark: ['一步'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「一步」說了兩次，是類疊。' },
            { id: 'rh-rp-p2', options: ['又唱又跳又笑，大家玩得好開心。', '大家玩得好開心。'], mark: ['又'], clue: '提示：仔細聽，哪一句有同樣的字隔開來說了好幾次？', explain: '「又」說了三次，是類疊。' },
            { id: 'rh-rp-p3', options: ['有人畫畫，有人看書，有人下棋。', '大家都在做自己的事。', '教室像熱鬧的市場。'], mark: ['有人'], clue: '提示：哪一句有同樣的詞說了好幾次？', explain: '「有人」說了三次，是類疊。' },
            { id: 'rh-rp-p4', options: ['一張一張的翻，終於找到那張畫。', '他找到那張畫。', '畫紙像雪花一樣多。'], mark: ['一張'], clue: '提示：仔細聽，哪一句有重複的詞？', explain: '「一張」說了兩次，是類疊。' },
            { id: 'rh-rp-p5', options: ['你看看我，我看看你，大家都笑了。', '大家都笑了。', '笑聲像鈴鐺一樣響。', '教室裡很安靜。'], mark: ['看看'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「看看」說了兩次，是類疊。' },
            { id: 'rh-rp-p6', options: ['越畫越好，越畫越像，大家都說讚。', '他畫得很好。', '畫筆在紙上跳舞。', '他拿出一張紙。'], mark: ['越畫越'], clue: '提示：仔細聽，哪一句有重複的詞？', explain: '「越畫越」說了兩次，是類疊。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇，想知道答案。', example: '課文裡大家問畫家為什麼不畫眼睛，讓人也想知道答案。',
          show: { sentence: '牆上的龍為什麼沒有眼睛呢？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道龍點上眼睛會怎麼樣嗎？', answer: true, clue: '提示：這句話有沒有用問句，引起別人的好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '龍點上眼睛就飛走了。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['老鷹為什麼飛得那麼高呢？', '老鷹飛得很高。'], clue: '提示：哪一句是在問問題？', explain: '「老鷹為什麼飛得那麼高呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p2', options: ['這幅畫是誰畫的呢？', '這幅畫是我畫的。'], clue: '提示：找找看，哪一句有問號？', explain: '「這幅畫是誰畫的呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p3', options: ['天空怎麼突然變黑了呢？', '天空突然變黑了。', '天空像一塊黑布。'], clue: '提示：哪一句是在問問題？', explain: '「天空怎麼突然變黑了呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p4', options: ['你看過會飛的龍嗎？', '我看過龍的畫。', '龍在牆上。'], clue: '提示：找找看，哪一句有問號？', explain: '「你看過會飛的龍嗎？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p5', options: ['野鳥為什麼不敢靠近呢？', '野鳥飛走了。', '野鳥在樹上。', '野鳥吱吱叫。'], clue: '提示：哪一句是在問問題？', explain: '「野鳥為什麼不敢靠近呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p6', options: ['那兩條龍飛到哪裡去了呢？', '龍飛走了。', '龍像一陣風。', '牆上有龍。'], clue: '提示：找找看，哪一句有問號？', explain: '「那兩條龍飛到哪裡去了呢？」是設問：用問句引起好奇。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '有的人拍手，有的人大叫，有的人跳起來。', answer: '類疊', clue: '提示：找找看，有沒有同樣的詞說了好幾次？', explain: '答案是「類疊」：「有的人」說了三次。' },
        { id: 'rh2', sentence: '一筆一筆的畫，畫出了一條大龍。', answer: '類疊', clue: '提示：仔細聽，有沒有重複的詞，讀起來很有節奏？', explain: '答案是「類疊」：「一筆」說了兩次。' },
        { id: 'rh3', sentence: '畫家為什麼不肯畫上眼睛呢？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh4', sentence: '你相信畫出來的龍會飛嗎？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句引起好奇。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B11 = d; }
})(this);

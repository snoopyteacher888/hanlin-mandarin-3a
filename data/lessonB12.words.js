/* 三下第 12 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['愛麗絲', '張僧繇', '小王子', '小綠人'], paras: [1, 1], why: '故事的主角是追著兔子的愛麗絲。' },
      { id: 'wh-shi', key: '事', options: ['掉進兔子洞，在奇幻世界冒險', '在學校參加槌球比賽', '幫兔子找手錶', '去王宮參加生日會'], paras: [2, 7], why: '愛麗絲跳進兔子洞，遇到好多奇怪的事。' },
      { id: 'wh-time', key: '時', options: ['夏天的午後', '冬天的早上', '過年的晚上', '下雪的夜裡'], paras: [1, 1], why: '詩的第一句就說：夏天的午後。' },
      { id: 'wh-di', key: '地', options: ['兔子洞裡的奇幻世界', '海邊', '學校', '沙漠'], paras: [2, 7], why: '愛麗絲追著兔子跳進洞裡，來到奇幻的世界。' },
      { id: 'wh-wu', key: '物', options: ['寫著「請喝我」的小瓶子', '一雙筷子', '一頂帽子', '一臺飛機'], paras: [3, 3], why: '愛麗絲喝了小瓶子裡的東西，身體就變小了。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['紅心王后的脾氣好不好？', '她下令說，誰不聽話會怎麼樣？'], why: '王后脾氣很壞，誰不聽話就要砍他的頭，所以大家都不敢不聽。' },
      qj: { think: ['愛麗絲揮手推開以後，看到了什麼？', '最後一句說，這一切原來是什麼？'], why: '愛麗絲醒來時，看到的是一片片飄下來的落葉。她夢裡的紙牌士兵，其實就是落葉。' }
    },
    talkChoices: {
      k1: { good: ['我想遇見會說話的大象，牠會載著我在天上飛。', '我想遇見一棵會長冰淇淋的樹，我可以一直吃。'], bad: ['我喜歡兔子，兔子白白的很可愛，我很喜歡兔子。', '我想要很多東西，很多很多的東西我都想要。'], why: '題目要說想遇見什麼奇怪的事。只說「喜歡兔子」，沒有說遇見什麼奇怪的事。' },
      k2: { good: ['我想變得很小，因為可以坐在小鳥背上飛。', '我想變得很高，因為可以摘到樹上的果子。'], bad: ['我想喝果汁，我最喜歡喝甜甜的葡萄果汁。', '我想變，我很想要變一變，怎麼變都好。'], why: '題目要說想變成什麼樣子，還要說為什麼。只說「我想變」，沒說變成什麼，也沒有原因。' }
    },
    hanzi: [
      { id: 'h-夏', combo: { type: '象形字', pict: '很久以前，「夏」像一個有頭、有手、有腳的大人。後來借來說一年裡最熱的季節。' }, char: '夏', zhuyin: 'ㄒㄧㄚˋ', radical: '夂', strokes: 10, words: ['夏天', '夏令營'], say: '夏，夏天的夏', cloze: '＿令營', img: 'summer.png', options: ['夏', '憂', '復', '夕'], clue: '這個字的上面是一橫和「自」，下面是「夂」，中間沒有心。', explain: '答案是「夏」；「憂」的中間多了「心」，「復」的左邊多了雙人旁，「夕」是傍晚的夕。', parts: ['一', '自', '夂'], story: '很久以前，這個字像一個有頭、有手、有腳的大人。後來借來說一年裡最熱的季節。', sentence: '夏天到了，我們去海邊玩水。' },
      { id: 'h-聊', combo: { layout: 'lr', parts: [['耳', 'm', '耳朵'], ['卯', 's', '']] }, char: '聊', zhuyin: 'ㄌㄧㄠˊ', radical: '耳', strokes: 11, words: ['無聊', '聊天'], say: '聊，聊天的聊', cloze: '＿天', img: 'bored.png', options: ['聊', '柳', '卿', '耶'], clue: '這個字的左邊是耳字旁，右邊是「卯」。', explain: '答案是「聊」；「柳」的左邊是木字旁，「卿」的左右兩邊不一樣，「耶」的右邊是「阝」。', parts: ['耳', '卯'], story: '左邊是耳朵，右邊的「卯」念起來有點像「聊」。用耳朵聽別人說話，你一句我一句，就是「聊天」。', sentence: '下課時，我和同學一起聊天。', build: { layout: 'lr', show: ['？', '卯'], answer: '耳', options: ['耳', '木', '目', '口'], clue: '想一想：說說話要用身體的哪裡聽？左邊放這個部首。' } },
      { id: 'h-錶', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['表', 's', '']] }, char: '錶', zhuyin: 'ㄅㄧㄠˇ', radical: '金', strokes: 16, words: ['錶', '手錶'], say: '錶，手錶的錶', cloze: '手＿', img: 'watch.png', options: ['錶', '鐘', '錢', '鏢'], clue: '這個字的左邊是金字旁，右邊是「表」。', explain: '答案是「錶」；「鐘」的右邊是「童」，「錢」的右邊是兩個戈，「鏢」的右邊是「票」。', parts: ['金', '表'], story: '左邊是金字旁，表示是金屬做的，右邊的「表」念起來像「錶」。用金屬做的、可以看時間的小東西，就是「錶」。', sentence: '爺爺送我一支新手錶。', build: { layout: 'lr', show: ['？', '表'], answer: '金', options: ['金', '木', '衣', '糸'], clue: '想一想：看時間的小東西常用銅、鐵做成，左邊放什麼部首？' } },
      { id: 'h-幻', combo: { type: '會意字', pict: '很久以前，「幻」像把「予」倒過來寫。給人的東西倒過來，變來變去，看起來不是真的，就是「幻」。' }, char: '幻', zhuyin: 'ㄏㄨㄢˋ', radical: '幺', strokes: 4, words: ['奇幻', '幻想'], say: '幻，幻想的幻', cloze: '＿想', img: 'fantasy.png', options: ['幻', '幼', '幺', '約'], clue: '這個字的左邊是「幺」，右邊像一個彎鉤。', explain: '答案是「幻」；「幼」的右邊是「力」，「幺」的右邊沒有東西，「約」的左邊是糸字旁。', parts: ['幺', '𠃌'], story: '很久以前，這個字像把「予」倒過來。變來變去、看起來不是真的，就是「幻」；想像不是真的事，就是「幻想」。', sentence: '弟弟常常幻想自己會飛。' },
      { id: 'h-糕', combo: { layout: 'lr', parts: [['米', 'm', '米'], ['羔', 's', '']] }, char: '糕', zhuyin: 'ㄍㄠ', radical: '米', strokes: 16, words: ['蛋糕', '年糕'], say: '糕，年糕的糕', cloze: '年＿', img: 'cake.png', options: ['糕', '羔', '膏', '搞'], clue: '這個字的左邊是米字旁，右邊是「羔」。', explain: '答案是「糕」；「羔」的左邊沒有東西，「膏」的下面是「月」，「搞」的左邊是提手旁。', parts: ['米', '羔'], story: '左邊是「米」，右邊的「羔」念起來像「糕」。用米粉或麵粉做成的點心，就是「糕」。', sentence: '過年時，奶奶會蒸一大鍋年糕。', build: { layout: 'lr', show: ['？', '羔'], answer: '米', options: ['米', '木', '火', '糸'], clue: '想一想：這種點心是用什麼磨成粉做的？左邊放這個部首。' } },
      { id: 'h-跌', combo: { layout: 'lr', parts: [['足', 'm', '腳'], ['失', 's', '']] }, char: '跌', zhuyin: 'ㄉㄧㄝˊ', radical: '足', strokes: 12, words: ['跌進', '跌倒'], say: '跌，跌倒的跌', cloze: '＿倒', img: 'fall-in.png', options: ['跌', '迭', '鐵', '秩'], clue: '這個字的左邊是足字旁，右邊是「失」。', explain: '答案是「跌」；「迭」的外面是「辶」，「鐵」的左邊是金字旁，「秩」的左邊是禾字旁。', parts: ['足', '失'], story: '左邊是足字旁，和腳有關，右邊的「失」是沒有了。腳沒站穩，摔下去，就是「跌」。', sentence: '弟弟跑太快，跌倒了。', build: { layout: 'lr', show: ['？', '失'], answer: '足', options: ['足', '扌', '木', '亻'], clue: '想一想：沒站穩摔下去，是身體的哪裡沒踩好？左邊放這個部首。' } },
      { id: 'h-央', combo: { type: '會意字', pict: '很久以前，「央」像一個人站在正中間，肩上扛著東西。站在中間，就是「央」。' }, char: '央', zhuyin: 'ㄧㄤ', radical: '大', strokes: 5, words: ['中央', '央求'], say: '央，央求的央', cloze: '＿求', img: 'center.png', options: ['央', '英', '映', '秧'], clue: '這個字的上面沒有草字頭，旁邊也沒有東西，像「大」穿過一個框。', explain: '答案是「央」；「英」的上面多了草字頭，「映」的左邊多了「日」，「秧」的左邊多了禾字旁。', parts: ['冂', '大'], story: '很久以前，這個字像一個人站在正中間，扛著東西。站在中間就是「中央」；一直拜託別人，也叫「央求」。', sentence: '妹妹央求媽媽買一本故事書。' },
      { id: 'h-鼠', combo: { type: '象形字', pict: '很久以前，「鼠」畫的是一隻老鼠：上面是尖尖的牙齒，下面有腳和長長的尾巴。' }, char: '鼠', zhuyin: 'ㄕㄨˇ', radical: '鼠', strokes: 13, words: ['老鼠', '松鼠'], say: '鼠，松鼠的鼠', cloze: '松＿', img: 'mouse.png', options: ['鼠', '鼬', '齒', '竄'], clue: '這個字的上面像「臼」，下面像爪子和長尾巴，旁邊沒有別的部分。', explain: '答案是「鼠」；「鼬」的右邊多了「由」，「齒」的上面是「止」，「竄」的上面多了穴字頭。', parts: ['臼', '鼠下'], story: '很久以前，這個字畫的是一隻老鼠：上面是牙齒，下面有腳和長尾巴。', sentence: '松鼠抱著松果，在樹上跳來跳去。' },
      { id: 'h-咦', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['夷', 's', '']] }, char: '咦', zhuyin: 'ㄧˊ', radical: '口', strokes: 9, words: ['咦', '咦了一聲'], say: '咦，咦了一聲的咦', cloze: '＿了一聲', img: 'huh.png', options: ['咦', '姨', '夷', '咪'], clue: '這個字的左邊是口字旁，右邊是「夷」。', explain: '答案是「咦」；「姨」的左邊是女字旁，「夷」的左邊沒有東西，「咪」的右邊是「米」。', parts: ['口', '夷'], story: '左邊是「口」，和嘴巴發出的聲音有關，右邊的「夷」念起來像「咦」。覺得奇怪時嘴巴發出的聲音，就是「咦」。', sentence: '咦，我的鉛筆怎麼不見了？', build: { layout: 'lr', show: ['？', '夷'], answer: '口', options: ['口', '女', '亻', '扌'], clue: '想一想：這是嘴巴發出的聲音，左邊放什麼部首？' } },
      { id: 'h-槌', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['追', 's', '']] }, char: '槌', zhuyin: 'ㄔㄨㄟˊ', radical: '木', strokes: 14, words: ['槌球賽', '木槌'], say: '槌，木槌的槌', cloze: '木＿', img: 'croquet.png', options: ['槌', '錘', '追', '椎'], clue: '這個字的左邊是木字旁，右邊是「追」。', explain: '答案是「槌」；「錘」的左邊是金字旁，「追」的左邊沒有木，「椎」的右邊是「隹」。', parts: ['木', '追'], story: '左邊是木字旁，右邊的「追」念起來像「槌」。用木頭做的、拿來敲東西的工具，就是「槌」。', sentence: '爸爸用木槌把木樁敲進土裡。', build: { layout: 'lr', show: ['？', '追'], answer: '木', options: ['木', '金', '扌', '足'], clue: '想一想：這種敲東西的工具是什麼做的？左邊放這個部首。' } },
      { id: 'h-賽', combo: { type: '形聲字', pict: '下面是「貝」，很久以前貝殼是錢；上面念起來像「賽」。拿東西出來比一比、謝謝神明，後來就是「比賽」。' }, char: '賽', zhuyin: 'ㄙㄞˋ', radical: '貝', strokes: 17, words: ['槌球賽', '比賽'], say: '賽，比賽的賽', cloze: '比＿', img: 'croquet.png', options: ['賽', '寒', '塞', '寨'], clue: '這個字的上面是寶蓋頭，最下面是「貝」。', explain: '答案是「賽」；「寒」的下面是兩點，「塞」的下面是「土」，「寨」的下面是「木」。', parts: ['宀', '共', '貝'], story: '最下面是「貝」，很久以前貝殼可以當錢，上面念起來像「賽」。大家拿出本事比一比，就是「比賽」。', sentence: '我們班贏了拔河比賽。' },
      { id: 'h-鶴', combo: { layout: 'lr', parts: [['隺', 's', ''], ['鳥', 'm', '鳥']] }, char: '鶴', zhuyin: 'ㄏㄜˋ', radical: '鳥', strokes: 21, words: ['紅鶴', '白鶴'], say: '鶴，白鶴的鶴', cloze: '白＿', img: 'flamingo.png', options: ['鶴', '鵝', '雀', '鷹'], clue: '這個字的左邊是「隺」，右邊是「鳥」。', explain: '答案是「鶴」；「鵝」的左邊是「我」，「雀」的下面是「隹」，「鷹」的上面是廣字頭。', parts: ['隺', '鳥'], story: '右邊是「鳥」，左邊的「隺」有「高高的」意思，也念起來像「鶴」。腳和脖子都長長、站得高高的鳥，就是「鶴」。', sentence: '白鶴站在水邊，伸長了脖子。', build: { layout: 'lr', show: ['隺', '？'], answer: '鳥', options: ['鳥', '隹', '馬', '魚'], clue: '想一想：牠有翅膀、會飛，右邊放什麼？' } },
      { id: 'h-刺', combo: { layout: 'lr', parts: [['朿', 's', ''], ['刂', 'm', '刀']] }, char: '刺', zhuyin: 'ㄘˋ', radical: '刀', strokes: 8, words: ['刺蝟', '魚刺'], say: '刺，魚刺的刺', cloze: '魚＿', img: 'hedgehog.png', options: ['刺', '剌', '制', '利'], clue: '這個字的左邊是「朿」，右邊是立刀旁，左邊不是「束」。', explain: '答案是「刺」；「剌」的左邊是「束」，「制」的左邊像「牛」，「利」的左邊是禾字旁。', parts: ['朿', '刂'], story: '左邊的「朿」像樹上尖尖的刺，右邊是刀。尖尖的、會扎人的東西，就是「刺」。', sentence: '吃魚的時候要小心魚刺。', build: { layout: 'lr', show: ['朿', '？'], answer: '刂', options: ['刂', '力', '攵', '寸'], clue: '想一想：尖尖的會扎人，和刀子一樣，右邊放什麼？' } },
      { id: 'h-蝟', combo: { layout: 'lr', parts: [['虫', 'm', '蟲'], ['胃', 's', '']] }, char: '蝟', zhuyin: 'ㄨㄟˋ', radical: '虫', strokes: 15, words: ['刺蝟', '小刺蝟'], say: '蝟，刺蝟的蝟', cloze: '刺＿', img: 'hedgehog.png', options: ['蝟', '胃', '謂', '蝸'], clue: '這個字的左邊是虫字旁，右邊是「胃」。', explain: '答案是「蝟」；「胃」的左邊沒有東西，「謂」的左邊是言字旁，「蝸」的右邊是「咼」。', parts: ['虫', '胃'], story: '左邊是虫字旁，很久以前很多小動物都用虫字旁，右邊的「胃」念起來像「蝟」。身上長滿刺的小動物，叫「刺蝟」。', sentence: '小刺蝟縮成一團，像一顆刺球。', build: { layout: 'lr', show: ['？', '胃'], answer: '虫', options: ['虫', '月', '魚', '犭'], clue: '想一想：很久以前，小動物常用哪個部首？放在左邊。' } },
      { id: 'h-牌', combo: { layout: 'lr', parts: [['片', 'm', '木片'], ['卑', 's', '']] }, char: '牌', zhuyin: 'ㄆㄞˊ', radical: '片', strokes: 12, words: ['紙牌', '招牌'], say: '牌，招牌的牌', cloze: '招＿', img: 'cards.png', options: ['牌', '碑', '脾', '啤'], clue: '這個字的左邊是片字旁，右邊是「卑」。', explain: '答案是「牌」；「碑」的左邊是石字旁，「脾」的左邊是肉字旁的「月」，「啤」的左邊是口字旁。', parts: ['片', '卑'], story: '左邊的「片」是一塊薄薄的木板，右邊的「卑」念起來像「牌」。寫上字的板子是「牌子」，一張張的卡片也叫「牌」。', sentence: '麵包店門口掛著一塊大招牌。', build: { layout: 'lr', show: ['？', '卑'], answer: '片', options: ['片', '木', '爿', '亻'], clue: '想一想：招牌是一塊薄薄的木板，左邊放什麼部首？' } },
      { id: 'h-后', combo: { type: '會意字', pict: '很久以前，「后」像一個人張開嘴巴在發號命令。後來用來說國王的太太。' }, char: '后', zhuyin: 'ㄏㄡˋ', radical: '口', strokes: 6, words: ['王后', '皇后'], say: '后，皇后的后', cloze: '皇＿', img: 'queen.png', options: ['后', '後', '合', '名'], clue: '這個字的裡面是「口」，外面像一個斜斜的屋頂，左邊沒有雙人旁。', explain: '答案是「后」；「後」的左邊是雙人旁，是前後的後，「合」的上面是人字頭，「名」的上面是「夕」。', parts: ['𠂆', '口'], story: '很久以前，這個字像一個人張嘴在說話、發命令。後來用來說國王的太太，像「王后」、「皇后」。', sentence: '故事裡的皇后戴著閃亮的皇冠。' },
      { id: 'h-脾', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['卑', 's', '']] }, char: '脾', zhuyin: 'ㄆㄧˊ', radical: '肉', strokes: 12, words: ['脾氣', '發脾氣'], say: '脾，脾氣的脾', cloze: '發＿氣', img: 'temper.png', options: ['脾', '牌', '啤', '碑'], clue: '這個字的左邊是肉字旁的「月」，右邊是「卑」。', explain: '答案是「脾」；「牌」的左邊是片字旁，「啤」的左邊是口字旁，「碑」的左邊是石字旁。', parts: ['月', '卑'], story: '左邊的「月」是肉，和身體有關，右邊的「卑」念起來像「脾」。身體裡的一個器官；一個人的個性，也叫「脾氣」。', sentence: '小明的脾氣很好，很少生氣。', build: { layout: 'lr', show: ['？', '卑'], answer: '月', options: ['月', '片', '目', '日'], clue: '想一想：這是身體裡的器官，左邊放什麼部首？' } },
      { id: 'h-令', combo: { type: '會意字', pict: '上面像一個屋頂，下面像一個人跪著。大家聚在屋子裡，跪著聽上面的人說話，就是聽「命令」。' }, char: '令', zhuyin: 'ㄌㄧㄥˋ', radical: '人', strokes: 5, words: ['下令', '命令'], say: '令，命令的令', cloze: '命＿', img: 'order.png', options: ['令', '今', '冷', '領'], clue: '這個字的上面是人字頭，下面是一點和一個彎鉤，左邊沒有兩點水。', explain: '答案是「令」；「今」的下面是一橫一彎，「冷」的左邊多了兩點水，「領」的右邊多了「頁」。', parts: ['亼', '卩'], story: '上面像屋頂，下面像一個人跪著聽話。上面的人說出來、要大家照著做的話，就是「命令」。', sentence: '將軍一聲令下，士兵馬上出發。' },
      { id: 'h-夢', combo: { type: '形聲字', pict: '下面是「夕」，是晚上；上面念起來像「夢」。晚上睡覺時腦子裡出現的畫面，就是「夢」。' }, char: '夢', zhuyin: 'ㄇㄥˋ', radical: '夕', strokes: 14, words: ['夢', '做夢'], say: '夢，做夢的夢', cloze: '做＿', img: 'dream.png', options: ['夢', '萌', '夕', '蒙'], clue: '這個字的上面是草字頭，最下面是「夕」。', explain: '答案是「夢」；「萌」的下面是「明」，「夕」的上面沒有東西，「蒙」的下面是「家」少了寶蓋頭。', parts: ['艹', '罒', '冖', '夕'], story: '最下面是「夕」，是晚上，上面念起來像「夢」。晚上睡覺時看到的畫面，就是「夢」。', sentence: '我昨晚做了一個好玩的夢。' },
      { id: 'h-兵', combo: { type: '會意字', pict: '上面是「斤」，是一把斧頭；下面像兩隻手。兩隻手拿著武器，就是「兵」。' }, char: '兵', zhuyin: 'ㄅㄧㄥ', radical: '八', strokes: 7, words: ['士兵', '兵器'], say: '兵，兵器的兵', cloze: '＿器', img: 'soldier.png', options: ['兵', '丘', '乒', '斤'], clue: '這個字的上面是「斤」，下面左右各有一撇一點。', explain: '答案是「兵」；「丘」的下面只有一橫，「乒」的下面只有一撇，「斤」的下面沒有東西。', parts: ['斤', '廾'], story: '上面的「斤」是一把斧頭，下面像兩隻手。兩隻手拿著武器的人，就是「兵」。', sentence: '士兵們排好隊伍，站得直直的。' }
    ],
    vocab: [
      { id: 'v-夏天', cloze: true, clozeOptions: ['夏天', '冬天', '春天', '秋天'], word: '夏天', meaning: '一年裡最熱的季節。', example: '＿＿好熱，我們去游泳吧！', img: 'summer.png', options: ['夏天', '池塘', '紙牌', '咦'] },
      { id: 'v-無聊', cloze: true, clozeOptions: ['無聊', '熱鬧', '有趣', '忙碌'], word: '無聊', meaning: '沒有事做，覺得很悶。', example: '下雨天不能出去玩，弟弟覺得好＿＿。', img: 'bored.png', options: ['無聊', '奇幻', '脾氣', '落葉'] },
      { id: 'v-錶', word: '錶', meaning: '戴在手上或放在口袋，可以看時間的小東西。', example: '爸爸看了看手上的＿，說該出門了。', img: 'watch.png', options: ['錶', '夢', '咦', '中央'] },
      { id: 'v-奇幻', word: '奇幻', meaning: '非常神奇，像在夢裡一樣。', example: '這本書寫的是一個＿＿的魔法王國。', img: 'fantasy.png', options: ['奇幻', '無聊', '士兵', '蛋糕'] },
      { id: 'v-蛋糕', word: '蛋糕', meaning: '用麵粉和奶油烤成、鬆鬆軟軟的甜點心。', example: '生日那天，媽媽買了一個草莓＿＿。', img: 'cake.png', options: ['蛋糕', '老鼠', '紅鶴', '下令'] },
      { id: 'v-跌進', cloze: true, clozeOptions: ['跌進', '飛出', '走出', '爬上'], word: '跌進', meaning: '不小心摔下去，掉到裡面。', example: '小狗一不小心，＿＿了泥巴坑裡。', img: 'fall-in.png', options: ['跌進', '錶', '王后', '刺蝟'] },
      { id: 'v-中央', word: '中央', meaning: '離四邊一樣遠的地方。', example: '公園的＿＿有一座噴水池。', img: 'center.png', options: ['中央', '夏天', '夢', '紙牌'] },
      { id: 'v-老鼠', word: '老鼠', meaning: '個子小小、尾巴長長、會偷吃東西的動物。', example: '貓咪一叫，＿＿就嚇得躲回洞裡。', img: 'mouse.png', options: ['老鼠', '刺蝟', '紅鶴', '士兵'] },
      { id: 'v-咦', word: '咦', meaning: '覺得奇怪、驚訝時發出的聲音。', example: '＿，桌上的餅乾怎麼不見了？', img: 'huh.png', options: ['咦', '錶', '夢', '槌球賽'] },
      { id: 'v-槌球賽', word: '槌球賽', meaning: '用長柄木頭棒子，把圓圓的東西打進小鐵門的比賽。', example: '爺爺奶奶在公園參加＿＿＿。', img: 'croquet.png', options: ['槌球賽', '池塘', '蛋糕', '脾氣'] },
      { id: 'v-紅鶴', word: '紅鶴', meaning: '全身粉紅色、腳和脖子都很長的鳥。', example: '動物園裡的＿＿用一隻腳站著睡覺。', img: 'flamingo.png', options: ['紅鶴', '老鼠', '王后', '落葉'] },
      { id: 'v-刺蝟', word: '刺蝟', meaning: '身上長滿尖尖的硬毛，遇到危險會縮成一團的小動物。', example: '＿＿一害怕，就把身體捲成一顆球。', img: 'hedgehog.png', options: ['刺蝟', '紅鶴', '蛋糕', '中央'] },
      { id: 'v-紙牌', word: '紙牌', meaning: '用硬卡做成、印著圖案和數字，可以拿來玩遊戲的一張張卡片。', example: '過年時，全家人圍在一起玩＿＿。', img: 'cards.png', options: ['紙牌', '錶', '士兵', '奇幻'] },
      { id: 'v-王后', word: '王后', meaning: '國王的太太。', example: '國王和＿＿坐在王宮的寶座上。', img: 'queen.png', options: ['王后', '士兵', '老鼠', '夏天'] },
      { id: 'v-脾氣', word: '脾氣', meaning: '一個人容易生氣或溫和的個性。', example: '老師的＿＿很好，從來不大聲罵人。', img: 'temper.png', options: ['脾氣', '奇幻', '池塘', '咦'] },
      { id: 'v-下令', cloze: true, clozeOptions: ['下令', '道歉', '拜託', '謝謝'], word: '下令', meaning: '說出規定，要大家照著做。', example: '國王＿＿，全國放假三天。', img: 'order.png', options: ['下令', '跌進', '紙牌', '落葉'] },
      { id: 'v-夢', word: '夢', meaning: '睡覺時腦子裡看到的事情。', example: '我昨晚做了一個會飛的＿。', img: 'dream.png', options: ['夢', '錶', '中央', '王后'] },
      { id: 'v-士兵', word: '士兵', meaning: '軍隊裡的人。', example: '＿＿們排著整齊的隊伍走過廣場。', img: 'soldier.png', options: ['士兵', '紅鶴', '脾氣', '蛋糕'] },
      { id: 'v-池塘', word: '池塘', meaning: '比湖小、裝著水的地方。', example: '青蛙在＿＿邊呱呱叫。', img: 'pond.png', options: ['池塘', '夏天', '刺蝟', '下令'] },
      { id: 'v-落葉', word: '落葉', meaning: '秋天從樹枝上飄下來的東西，黃黃的、乾乾的。', example: '秋天到了，地上鋪滿了＿＿。', img: 'leaves.png', options: ['落葉', '老鼠', '無聊', '槌球賽'] }
    ],
    charwords: [
      { id: 'cw-夏', char: '夏', img: 'cw-summer-camp.png', charMeaning: '一年裡最熱的季節。', word: '夏令營', meaning: '暑假時大家一起去參加的營隊活動。', example: '暑假時，我去參加＿＿＿，認識好多新朋友。', options: ['夏令營', '聊天', '年糕', '松鼠'] },
      { id: 'cw-聊', char: '聊', img: 'cw-chat.png', charMeaning: '說說話。', word: '聊天', meaning: '大家一起說說話。', example: '下課時，我和好朋友坐在樹下＿＿。', options: ['聊天', '幻想', '跌倒', '木槌'] },
      { id: 'cw-錶', char: '錶', img: 'cw-wristwatch.png', charMeaning: '看時間的小東西。', word: '手錶', meaning: '戴在手腕上看時間的東西。', example: '爺爺送我一支新＿＿。', options: ['手錶', '央求', '比賽', '白鶴'] },
      { id: 'cw-幻', char: '幻', img: 'cw-daydream-fly.png', charMeaning: '不是真的、變來變去。', word: '幻想', meaning: '想像不是真的事。', example: '弟弟常常＿＿自己會飛。', options: ['幻想', '魚刺', '招牌', '皇后'] },
      { id: 'cw-糕', char: '糕', img: 'cw-rice-cake.png', charMeaning: '用米粉或麵粉做的點心。', word: '年糕', meaning: '過年時吃、用糯米做的點心。', example: '過年時，奶奶會蒸一大鍋＿＿。', options: ['年糕', '命令', '做夢', '兵器'] },
      { id: 'cw-跌', char: '跌', img: 'cw-trip.png', charMeaning: '摔下去。', word: '跌倒', meaning: '走路不小心摔下去。', example: '弟弟跑太快，不小心＿＿了。', options: ['跌倒', '夏令營', '小刺蝟', '發脾氣'] },
      { id: 'cw-央', char: '央', img: 'cw-beg-mom.png', charMeaning: '一直拜託。', word: '央求', meaning: '一直拜託、請求。', example: '妹妹＿＿媽媽帶她去遊樂園。', options: ['央求', '聊天', '手錶', '魚刺'] },
      { id: 'cw-鼠', char: '鼠', img: 'cw-squirrel.png', charMeaning: '尾巴長長的小動物。', word: '松鼠', meaning: '尾巴毛茸茸、愛吃松果的小動物。', example: '＿＿抱著松果，在樹上跳來跳去。', options: ['松鼠', '白鶴', '年糕', '命令'] },
      { id: 'cw-咦', char: '咦', img: 'cw-surprised.png', charMeaning: '覺得奇怪時發出的聲音。', word: '咦了一聲', meaning: '覺得奇怪時，嘴巴發出聲音。', example: '妹妹打開盒子，＿＿＿＿：「裡面怎麼是空的？」', options: ['咦了一聲', '跌倒', '招牌', '幻想'] },
      { id: 'cw-槌', char: '槌', img: 'cw-mallet.png', charMeaning: '敲東西的工具。', word: '木槌', meaning: '木頭做的、用來敲東西的工具。', example: '爸爸用＿＿把木樁敲進土裡。', options: ['木槌', '皇后', '松鼠', '央求'] },
      { id: 'cw-賽', char: '賽', img: 'cw-tug-war.png', charMeaning: '比一比。', word: '比賽', meaning: '比一比誰比較厲害。', example: '我們班贏了拔河＿＿。', options: ['比賽', '做夢', '手錶', '小刺蝟'] },
      { id: 'cw-鶴', char: '鶴', img: 'cw-white-crane.png', charMeaning: '腳和脖子很長的鳥。', word: '白鶴', meaning: '全身白色、腳很長的鳥。', example: '＿＿站在水邊，伸長了脖子。', options: ['白鶴', '松鼠', '兵器', '聊天'] },
      { id: 'cw-刺', char: '刺', img: 'cw-fishbone.png', charMeaning: '尖尖的會扎人的東西。', word: '魚刺', meaning: '魚身上細細尖尖的骨頭。', example: '吃魚的時候要小心＿＿。', options: ['魚刺', '年糕', '木槌', '夏令營'] },
      { id: 'cw-蝟', char: '蝟', img: 'cw-baby-hedgehog.png', charMeaning: '刺蝟的蝟。', word: '小刺蝟', meaning: '身上長滿刺的小動物寶寶。', example: '＿＿＿縮成一團，像一顆刺球。', options: ['小刺蝟', '白鶴', '央求', '比賽'] },
      { id: 'cw-牌', char: '牌', img: 'cw-shop-sign.png', charMeaning: '寫上字的板子。', word: '招牌', meaning: '掛在店門口，寫著店名的大板子。', example: '麵包店門口掛著一塊大＿＿。', options: ['招牌', '幻想', '跌倒', '命令'] },
      { id: 'cw-后', char: '后', img: 'cw-empress.png', charMeaning: '國王或皇帝的太太。', word: '皇后', meaning: '皇帝的太太。', example: '故事裡的＿＿戴著閃亮的皇冠。', options: ['皇后', '木槌', '聊天', '魚刺'] },
      { id: 'cw-脾', char: '脾', img: 'cw-tantrum.png', charMeaning: '一個人的個性。', word: '發脾氣', meaning: '生氣大叫、鬧情緒。', example: '弟弟沒拿到玩具，就坐在地上＿＿＿。', options: ['發脾氣', '咦了一聲', '松鼠', '手錶'] },
      { id: 'cw-令', char: '令', img: 'cw-command.png', charMeaning: '要別人照著做的話。', word: '命令', meaning: '要別人一定照著做的話。', example: '隊長一聲＿＿，大家馬上排好隊。', options: ['命令', '招牌', '白鶴', '年糕'] },
      { id: 'cw-夢', char: '夢', img: 'cw-dreaming.png', charMeaning: '睡覺時看到的畫面。', word: '做夢', meaning: '睡覺時腦子裡出現畫面。', example: '妹妹睡覺時笑了，一定是在＿＿。', options: ['做夢', '比賽', '皇后', '跌倒'] },
      { id: 'cw-兵', char: '兵', img: 'cw-weapons.png', charMeaning: '拿武器的人，也指武器。', word: '兵器', meaning: '古時候打仗用的刀、劍、長矛。', example: '博物館裡放著古時候的＿＿。', options: ['兵器', '發脾氣', '央求', '小刺蝟'] }
    ],
    idioms: [
      { id: 'i-民不聊生', situationImg: 'id-drought.png',
        anim: { bg: 'farm', a: { sun: ['☀️', 78, 18, 14], rice: ['🌾', 40, 70, 14], man: ['😢', 64, 64, 14, 'h'] },
          s: [['好久好久都沒有下雨。', [['spin', 'sun']]],
            ['田裡的稻子都乾死了。', [['fall', 'rice']]],
            ['村民沒有東西吃，日子好難過。', [['in', 'man'], ['shake', 'man']]]] },
        idiom: '民不聊生', char: '聊', meaning: '老百姓生活非常辛苦，過不下去。', example: '很久以前，那裡一直鬧旱災，民不聊生。', situation: '好久不下雨，田裡的稻子都乾死了，村民沒有東西吃。',
        fill: { options: ['大旱災讓稻子都枯死，老百姓＿＿＿＿。', '這裡風調雨順，大家吃得飽、穿得暖，真是＿＿＿＿。'], clue: '提示：哪一句是老百姓過得很辛苦？', explain: '第一句用得對：沒有收成，大家過得很苦。吃得飽、穿得暖，是國泰民安。' } },
      { id: 'i-抱頭鼠竄', situationImg: 'id-run-from-bee.png',
        anim: {
          fix: { a: { k1: ['👦', 50, 64, 14], k2: ['👧', 70, 66, 14] }, s: { 3: [['mv', 'k1', [112, 64, 1200]], ['mv', 'k2', [112, 66, 1200]]] } },
          bg: 'park', a: { bee: ['🐝', 20, 30, 11, 'h'], k1: ['😱', 50, 64, 13], k2: ['😨', 70, 66, 13] },
          s: [['大家在公園玩。', [['bob', 'k1'], ['bob', 'k2']]],
            ['一隻大蜜蜂飛了過來。', [['in', 'bee'], ['mv', 'bee', [45, 40, 900]]]],
            ['大家抱著頭，慌慌張張到處逃。', [['out', 'k1'], ['out', 'k2']]]] },
        idiom: '抱頭鼠竄', char: '鼠', meaning: '抱著頭像老鼠一樣慌張的逃跑。', example: '一聲雷響，小偷嚇得抱頭鼠竄。', situation: '大家在公園玩，突然飛來一隻大蜜蜂，大家慌慌張張的逃走。',
        fill: { options: ['蜜蜂飛過來，大家嚇得＿＿＿＿。', '大家排好隊，慢慢走進教室，真是＿＿＿＿。'], clue: '提示：哪一句是慌慌張張的逃跑？', explain: '第一句用得對：被蜜蜂嚇得到處逃。排好隊慢慢走，一點也不慌張。' } },
      { id: 'i-芒刺在背', situationImg: 'id-stage-nervous.png',
        anim: {
          fix: { bg: 'school', a: { kid: ['🧒', 50, 52, 15], mic: ['🎤', 60, 54, 7], k1: ['👦', 16, 80, 12], k2: ['👧', 38, 82, 12], k3: ['🧒', 62, 82, 12], k4: ['👦', 84, 80, 12] }, s: { 1: [['bob', 'kid']], 2: [['wig', 'k1'], ['wig', 'k2'], ['wig', 'k3'], ['wig', 'k4'], ['mood', 'kid', 'sad']], 3: [['shake', 'kid']] } },
          bg: 'school', a: { kid: ['😰', 50, 40, 14], eyes: ['👀', 50, 72, 14, 'h'] },
          s: [['小明第一次上臺說話。', [['pop', 'kid']]],
            ['臺下好多眼睛一直盯著他。', [['in', 'eyes'], ['wig', 'eyes']]],
            ['他緊張得好像背上有刺，好不安。', [['shake', 'kid']]]] },
        idiom: '芒刺在背', char: '刺', meaning: '好像背上扎著刺，非常不安。', example: '第一次上臺說話，大家都盯著我，我覺得芒刺在背。', situation: '小明第一次上臺，看到臺下好多人盯著他，緊張得坐立不安。',
        fill: { options: ['做錯事怕被發現，他整天＿＿＿＿。', '他躺在沙發上看卡通，輕鬆得＿＿＿＿。'], clue: '提示：哪一句是心裡很不安？', explain: '第一句用得對：怕被發現，心裡很不安。躺著看卡通很輕鬆，一點也不會不安。' } },
      { id: 'i-朝令夕改', situationImg: 'id-change-plan.png',
        anim: {
          fix: { a: { kid: ['🧒', 80, 64, 14] } },
          bg: 'school', a: { boss: ['🧑', 20, 64, 14], p1: ['🌳', 50, 34, 12, 'h'], p2: ['🏖️', 50, 34, 12, 'h'], p3: ['⛰️', 50, 34, 12, 'h'], kid: ['😵', 80, 64, 13] },
          s: [['隊長早上說：我們去公園！', [['in', 'p1']]],
            ['中午又說：改去海邊！', [['out', 'p1'], ['in', 'p2']]],
            ['晚上又說：還是去爬山！大家都糊塗了。', [['out', 'p2'], ['in', 'p3'], ['spin', 'kid']]]] },
        idiom: '朝令夕改', char: '令', meaning: '早上說的規定，晚上又改了，一直變來變去。', example: '規定朝令夕改，大家都不知道該怎麼做。', situation: '隊長早上說去公園，中午說去海邊，晚上又說去爬山，大家都糊塗了。',
        fill: { options: ['隊長的決定＿＿＿＿，大家都不知道要聽哪一個。', '老師的規定一直沒變，大家都很清楚，真是＿＿＿＿。'], clue: '提示：哪一句是規定一直變來變去？', explain: '第一句用得對：決定一直改，大家不知道聽哪個。規定一直沒變，就不是變來變去。' } },
      { id: 'i-夢寐以求', situationImg: 'id-dream-bike.png',
        anim: {
          fix: { a: { kid: ['🧒', 40, 64, 14] }, s: { 3: [['mv', 'bike', [62, 78, 1200]], ['jump', 'kid']] } },
          bg: 'room', a: { kid: ['😴', 40, 64, 14], zz: ['💤', 56, 44, 10], bike: ['🚲', 70, 40, 14, 'h'] },
          s: [['小華好想要一臺腳踏車。', [['bob', 'kid']]],
            ['他連睡覺做夢都夢到腳踏車。', [['in', 'bike'], ['wig', 'bike']]],
            ['生日那天，他終於收到了！', [['out', 'zz'], ['jump', 'kid']]]] },
        idiom: '夢寐以求', char: '夢', meaning: '連睡覺做夢都想得到，非常想要。', example: '到太空去看地球，是我夢寐以求的事。', situation: '小華好想要一臺腳踏車，連做夢都夢到，生日時終於收到了。',
        fill: { options: ['當上太空人，是他＿＿＿＿的願望。', '他一點也不想要那個玩具，那是他＿＿＿＿的東西。'], clue: '提示：哪一句是非常非常想要？', explain: '第一句用得對：當太空人是他非常想要的願望。一點也不想要，就不是夢寐以求。' } },
      { id: 'i-兵荒馬亂', situationImg: 'id-chaos.png',
        anim: {
          fix: { a: { p2: ['👩', 74, 66, 13], p3: ['👦', 88, 66, 12] }, s: { 2: [['mv', 'horse', [40, 64, 1200]]], 3: [['mv', 'man', [112, 66, 1200]], ['mv', 'p2', [112, 66, 1200]], ['mv', 'p3', [112, 66, 1200]]] } },
          bg: 'farm', a: { horse: ['🐎', 10, 64, 14], man: ['🏃', 60, 66, 13], dust: ['💨', 30, 66, 12, 'h'] },
          s: [['古時候打仗了。', [['shake', 'horse']]],
            ['馬到處亂跑，揚起好多灰塵。', [['in', 'dust'], ['mv', 'horse', [60, 64, 900]]]],
            ['大家急急忙忙收拾東西逃走。', [['out', 'man']]]] },
        idiom: '兵荒馬亂', char: '兵', meaning: '打仗的時候，到處亂成一團。', example: '故事裡的國家兵荒馬亂，大家只好搬到別的地方。', situation: '古時候打仗，馬到處亂跑，大家急急忙忙收拾東西逃走。',
        fill: { options: ['古時候打仗，到處＿＿＿＿，大家只好逃走。', '這裡很和平，大家安心過日子，真是＿＿＿＿。'], clue: '提示：哪一句是打仗時亂成一團？', explain: '第一句用得對：打仗時亂成一團。很和平、安心過日子，是天下太平。' } }
    ],
    fix: [
      { id: 'fx-夏', char: '夏', wrong: '憂', sentence: '夏天好熱，我們去游泳。', options: ['夏', '憂', '復'], clue: '這裡是說最熱的季節，想一想，哪一個字的中間沒有「心」？', explain: '要改成「夏」。最熱的季節是「夏天」；「憂」是憂愁的憂。' },
      { id: 'fx-聊', char: '聊', wrong: '柳', sentence: '我和同學一起聊天。', options: ['聊', '柳', '耶'], clue: '這裡是說大家說說話，想一想，哪一個字的左邊是耳字旁？', explain: '要改成「聊」。說說話是「聊天」；「柳」是柳樹的柳。' },
      { id: 'fx-錶', char: '錶', wrong: '鏢', sentence: '爺爺送我一支手錶。', options: ['錶', '鏢', '鐘'], clue: '這裡是說看時間的東西，想一想，哪一個字的右邊是「表」？', explain: '要改成「錶」。戴在手上看時間的是「手錶」；「鏢」的右邊是「票」。' },
      { id: 'fx-幻', char: '幻', wrong: '幼', sentence: '弟弟常常幻想自己會飛。', options: ['幻', '幼', '約'], clue: '這裡是說想像不是真的事，想一想，哪一個字的右邊不是「力」？', explain: '要改成「幻」。想像不是真的事是「幻想」；「幼」是幼小的幼。' },
      { id: 'fx-糕', char: '糕', wrong: '羔', sentence: '奶奶蒸了一鍋年糕。', options: ['糕', '羔', '膏'], clue: '這裡是說用米做的點心，想一想，哪一個字的左邊是米字旁？', explain: '要改成「糕」。用米做的點心是「年糕」；「羔」是小羊。' },
      { id: 'fx-跌', char: '跌', wrong: '鐵', sentence: '弟弟跑太快，摔了一跤，跌在地上。', options: ['跌', '鐵', '迭'], clue: '這裡是說摔下去，想一想，哪一個字的左邊是足字旁？', explain: '要改成「跌」。摔下去是「跌」；「鐵」是鐵門的鐵。' },
      { id: 'fx-央', char: '央', wrong: '英', sentence: '公園中央有一座噴水池。', options: ['央', '英', '映'], clue: '這裡是說正中間，想一想，哪一個字的上面沒有草字頭？', explain: '要改成「央」。正中間是「中央」；「英」是英雄的英。' },
      { id: 'fx-鼠', char: '鼠', wrong: '鼬', sentence: '松鼠在樹上跳來跳去。', options: ['鼠', '鼬', '齒'], clue: '這裡是說愛吃松果的小動物，想一想，哪一個字的右邊沒有「由」？', explain: '要改成「鼠」。愛吃松果的小動物是「松鼠」；「鼬」是黃鼠狼一類的動物。' },
      { id: 'fx-咦', char: '咦', wrong: '姨', sentence: '咦，我的鉛筆跑到哪裡去了？', options: ['咦', '姨', '咪'], clue: '這裡是說覺得奇怪時發出的聲音，想一想，哪一個字的左邊是口字旁？', explain: '要改成「咦」。覺得奇怪時發出的聲音是「咦」；「姨」是阿姨的姨。' },
      { id: 'fx-槌', char: '槌', wrong: '追', sentence: '爸爸用木槌敲木樁。', options: ['槌', '追', '錘'], clue: '這裡是說木頭做的敲打工具，想一想，哪一個字的左邊是木字旁？', explain: '要改成「槌」。木頭做的敲打工具是「木槌」；「追」是追趕的追。' },
      { id: 'fx-賽', char: '賽', wrong: '塞', sentence: '我們班贏了拔河比賽。', options: ['賽', '塞', '寒'], clue: '這裡是說比一比，想一想，哪一個字的最下面是「貝」？', explain: '要改成「賽」。比一比是「比賽」；「塞」是塞車的塞。' },
      { id: 'fx-鶴', char: '鶴', wrong: '鵝', sentence: '白鶴站在水邊。', options: ['鶴', '鵝', '雀'], clue: '這裡是說腳很長、全身白色的鳥，想一想，哪一個字的左邊是「隺」？', explain: '要改成「鶴」。腳很長的白鳥是「白鶴」；「鵝」是會呱呱叫、在水裡游的鵝。' },
      { id: 'fx-刺', char: '刺', wrong: '剌', sentence: '吃魚要小心魚刺。', options: ['刺', '剌', '利'], clue: '這裡是說魚身上尖尖的骨頭，想一想，哪一個字的左邊不是「束」？', explain: '要改成「刺」。魚身上尖尖的骨頭是「魚刺」；「剌」的左邊是「束」。' },
      { id: 'fx-蝟', char: '蝟', wrong: '胃', sentence: '小刺蝟縮成一團。', options: ['蝟', '胃', '謂'], clue: '這裡是說身上長刺的小動物，想一想，哪一個字的左邊是虫字旁？', explain: '要改成「蝟」。身上長刺的小動物是「刺蝟」；「胃」是身體裡的胃。' },
      { id: 'fx-牌', char: '牌', wrong: '脾', sentence: '店門口掛著大招牌。', options: ['牌', '脾', '碑'], clue: '這裡是說寫著店名的板子，想一想，哪一個字的左邊是片字旁？', explain: '要改成「牌」。寫著店名的板子是「招牌」；「脾」是脾氣的脾。' },
      { id: 'fx-后', char: '后', wrong: '後', sentence: '故事裡的皇后很美麗。', options: ['后', '後', '合'], clue: '這裡是說皇帝的太太，想一想，哪一個字的左邊沒有雙人旁？', explain: '要改成「后」。皇帝的太太是「皇后」；「後」是前後的後。' },
      { id: 'fx-脾', char: '脾', wrong: '牌', sentence: '小明的脾氣很好。', options: ['脾', '牌', '啤'], clue: '這裡是說一個人的個性，想一想，哪一個字的左邊是肉字旁的「月」？', explain: '要改成「脾」。一個人的個性是「脾氣」；「牌」是招牌的牌。' },
      { id: 'fx-令', char: '令', wrong: '今', sentence: '將軍下了一道命令。', options: ['令', '今', '冷'], clue: '這裡是說要別人照著做的話，想一想，哪一個字的下面是一點和彎鉤？', explain: '要改成「令」。要別人照著做的話是「命令」；「今」是今天的今。' },
      { id: 'fx-夢', char: '夢', wrong: '萌', sentence: '我昨晚做了一個好玩的夢。', options: ['夢', '萌', '蒙'], clue: '這裡是說睡覺時看到的畫面，想一想，哪一個字的最下面是「夕」？', explain: '要改成「夢」。睡覺時看到的畫面是「夢」；「萌」是發芽的意思。' },
      { id: 'fx-兵', char: '兵', wrong: '丘', sentence: '士兵們排好隊伍。', options: ['兵', '丘', '乒'], clue: '這裡是說軍隊裡的人，想一想，哪一個字的下面左右各有一撇一點？', explain: '要改成「兵」。軍隊裡的人是「士兵」；「丘」是小山丘的丘。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿天」是大家一起說說話。', sentence: '我和好朋友坐在樹下＿天。', frame: '＿天', options: ['聊', '柳'], answer: '聊', clue: '提示：這個字的左邊是耳字旁。', explain: '答案是「聊」；「柳」是柳樹的柳，左邊是木字旁。' },
      { id: 's2', meaning: '「＿樹」是枝條長長、垂下來的樹。', sentence: '河邊種著一排＿樹。', frame: '＿樹', options: ['柳', '聊'], answer: '柳', clue: '提示：這句話在說一種樹，左邊是木字旁。', explain: '答案是「柳」；「聊」是聊天的聊，左邊是耳字旁。' },
      { id: 's3', meaning: '「蛋＿」是鬆鬆軟軟的甜點心。', sentence: '生日要吃蛋＿。', frame: '蛋＿', options: ['糕', '羔'], answer: '糕', clue: '提示：這個字的左邊是米字旁。', explain: '答案是「糕」；「羔」是小羊，左邊沒有米。' },
      { id: 's4', meaning: '「＿羊」是小羊。', sentence: '草地上有一隻＿羊在吃草。', frame: '＿羊', options: ['羔', '糕'], answer: '羔', clue: '提示：這句話在說小動物，左邊沒有米字旁。', explain: '答案是「羔」；「糕」是蛋糕的糕，左邊是米字旁。' },
      { id: 's5', meaning: '「＿倒」是走路不小心摔下去。', sentence: '弟弟跑太快，＿倒了。', frame: '＿倒', options: ['跌', '鐵'], answer: '跌', clue: '提示：這個字的左邊是足字旁。', explain: '答案是「跌」；「鐵」是鐵門的鐵，左邊是金字旁。' },
      { id: 's6', meaning: '「＿門」是用金屬做的門。', sentence: '學校的＿門關起來了。', frame: '＿門', options: ['鐵', '跌'], answer: '鐵', clue: '提示：這句話在說金屬做的門，左邊是金字旁。', explain: '答案是「鐵」；「跌」是跌倒的跌，左邊是足字旁。' },
      { id: 's7', meaning: '「招＿」是掛在店門口，寫著店名的板子。', sentence: '麵包店掛著大招＿。', frame: '招＿', options: ['牌', '脾'], answer: '牌', clue: '提示：這個字的左邊是片字旁。', explain: '答案是「牌」；「脾」是脾氣的脾，左邊是肉字旁的「月」。' },
      { id: 's8', meaning: '「＿氣」是一個人容易生氣或溫和的個性。', sentence: '老師的＿氣很好。', frame: '＿氣', options: ['脾', '牌'], answer: '脾', clue: '提示：這句話在說人的個性，左邊是肉字旁的「月」。', explain: '答案是「脾」；「牌」是招牌的牌，左邊是片字旁。' },
      { id: 's9', meaning: '「皇＿」是皇帝的太太。', sentence: '故事裡的皇＿戴著皇冠。', frame: '皇＿', options: ['后', '後'], answer: '后', clue: '提示：這個字的左邊沒有雙人旁。', explain: '答案是「后」；「後」是前後的後，左邊是雙人旁。' },
      { id: 's10', meaning: '「＿面」是背面、不是前面的地方。', sentence: '我的座位在小明的＿面。', frame: '＿面', options: ['後', '后'], answer: '後', clue: '提示：這句話在說位置，左邊是雙人旁。', explain: '答案是「後」；「后」是皇后的后，左邊沒有雙人旁。' },
      { id: 's11', meaning: '「命＿」是要別人一定照著做的話。', sentence: '隊長下了一道命＿。', frame: '命＿', options: ['令', '今'], answer: '令', clue: '提示：這個字的下面是一點和彎鉤。', explain: '答案是「令」；「今」是今天的今，下面是一橫一彎。' },
      { id: 's12', meaning: '「＿天」是現在這一天。', sentence: '＿天是星期三。', frame: '＿天', options: ['今', '令'], answer: '今', clue: '提示：這句話在說現在這一天，下面是一橫一彎。', explain: '答案是「今」；「令」是命令的令，下面是一點和彎鉤。' }
    ],
    listen: [
      { id: 'l1', text: '沒有事做，覺得很悶。', answer: 0, options: [{ text: '無聊', img: 'bored.png' }, { text: '奇幻', img: 'fantasy.png' }, { text: '脾氣', img: 'temper.png' }, { text: '夢', img: 'dream.png' }] },
      { id: 'l2', text: '非常神奇，像在夢裡一樣。', answer: 0, options: [{ text: '奇幻', img: 'fantasy.png' }, { text: '無聊', img: 'bored.png' }, { text: '中央', img: 'center.png' }, { text: '夏天', img: 'summer.png' }] },
      { id: 'l3', text: '不小心摔下去，掉到裡面。', answer: 0, options: [{ text: '跌進', img: 'fall-in.png' }, { text: '下令', img: 'order.png' }, { text: '咦', img: 'huh.png' }, { text: '錶', img: 'watch.png' }] },
      { id: 'l4', text: '全身粉紅色、腳和脖子都很長的鳥。', answer: 0, options: [{ text: '紅鶴', img: 'flamingo.png' }, { text: '刺蝟', img: 'hedgehog.png' }, { text: '老鼠', img: 'mouse.png' }, { text: '士兵', img: 'soldier.png' }] },
      { id: 'l5', text: '身上長滿尖尖的硬毛，遇到危險會縮成一團的小動物。', answer: 0, options: [{ text: '刺蝟', img: 'hedgehog.png' }, { text: '老鼠', img: 'mouse.png' }, { text: '紅鶴', img: 'flamingo.png' }, { text: '王后', img: 'queen.png' }] },
      { id: 'l6', text: '國王的太太。', answer: 0, options: [{ text: '王后', img: 'queen.png' }, { text: '士兵', img: 'soldier.png' }, { text: '紙牌', img: 'cards.png' }, { text: '蛋糕', img: 'cake.png' }] },
      { id: 'l7', text: '睡覺時腦子裡看到的事情。', answer: 0, options: [{ text: '夢', img: 'dream.png' }, { text: '錶', img: 'watch.png' }, { text: '池塘', img: 'pond.png' }, { text: '落葉', img: 'leaves.png' }] },
      { id: 'l8', text: '比湖小、裝著水的地方。', answer: 0, options: [{ text: '池塘', img: 'pond.png' }, { text: '中央', img: 'center.png' }, { text: '槌球賽', img: 'croquet.png' }, { text: '夏天', img: 'summer.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '做什麼', noun: '怎麼樣' },
      pickName: '看圖選一選', pickSay: '看圖，選出要做什麼動作，說說看。',
      /* 短語一：一＋做什麼＋就＋怎麼樣（課本的例子是課文原句，這裡換成自己寫的） */
      intro: { example: '一按就響', img: 'pr-doorbell.png',
        parts: [{ text: '一' }, { text: '按', role: '做什麼' }, { text: '就' }, { text: '響', role: '怎麼樣' }],
        explain: '先說「一」，再說做了什麼動作，加上「就」，最後說馬上發生什麼事。' },
      pick: [
        { id: 'ph1', img: 'pr-doorbell.png', before: '門鈴一', join: '就', noun: '響', ask: '門鈴一做什麼就響', look: '再看看圖片，小朋友的手指放在門鈴上。', options: ['按', '吃', '睡', '唱'], clue: '提示：用手指壓一下。', explain: '答案是「按」，是「一按就響」。' },
        { id: 'ph2', img: 'pr-dandelion.png', before: '蒲公英一', join: '就', noun: '飛走', ask: '蒲公英一做什麼就飛走', look: '再看看圖片，小女孩鼓起臉頰對著蒲公英。', options: ['吹', '咬', '洗', '坐'], clue: '提示：嘴巴用力送出一口氣。', explain: '答案是「吹」，是「一吹就飛走」。' },
        { id: 'ph3', img: 'pr-bubble-pop.png', before: '泡泡一', join: '就', noun: '破', ask: '泡泡一做什麼就破', look: '再看看圖片，小朋友伸出手指去點泡泡。', options: ['碰', '畫', '吃', '看'], clue: '提示：手指輕輕點到它。', explain: '答案是「碰」，是「一碰就破」。' },
        { id: 'ph4', img: 'pr-push-door.png', before: '大門一', join: '就', noun: '開', ask: '大門一做什麼就開', look: '再看看圖片，小朋友雙手放在門上往前用力。', options: ['推', '喝', '睡', '寫'], clue: '提示：雙手往前用力。', explain: '答案是「推」，是「一推就開」。' },
        { id: 'ph5', img: 'pr-melt-cream.png', before: '冰淇淋一', join: '就', noun: '融化', ask: '冰淇淋一做什麼就融化', look: '再看看圖片，大太陽照著冰淇淋。', options: ['晒', '冰', '數', '唱'], clue: '提示：放在大太陽底下。', explain: '答案是「晒」，是「一晒就融化」。' },
        { id: 'ph6', img: 'pr-full-tummy.png', before: '小豬一', join: '就', noun: '飽', ask: '小豬一做什麼就飽', look: '再看看圖片，小豬面前有一大盤食物。', options: ['吃', '跑', '畫', '洗'], clue: '提示：把食物放進嘴巴。', explain: '答案是「吃」，是「一吃就飽」。' },
        { id: 'ph7', img: 'pr-shy-plant.png', before: '含羞草一', join: '就', noun: '縮起來', ask: '含羞草一做什麼就縮起來', look: '再看看圖片，小朋友用手指輕輕碰葉子。', options: ['摸', '吃', '聞', '數'], clue: '提示：用手輕輕的碰一碰葉子。', explain: '答案是「摸」，是「一摸就縮起來」。' },
        { id: 'ph8', img: 'pr-faucet.png', before: '水龍頭一', join: '就', noun: '出水', ask: '水龍頭一做什麼就出水', look: '再看看圖片，小朋友的手握著水龍頭的把手。', options: ['轉', '吃', '踢', '寫'], clue: '提示：把把手扭一扭。', explain: '答案是「轉」，是「一轉就出水」。' }
      ],
      say: [],
      /* 第二個短語：○來○去＋的＋什麼 */
      phrase2: {
        intro: { example: '飛來飛去的蝴蝶', img: 'pz-butterfly.png',
          parts: [{ text: '飛來飛去', role: '○來○去' }, { text: '的', role: '的' }, { text: '蝴蝶', role: '什麼' }],
          explain: '用「○來○去」說動作一直不停，加上「的」，最後說是什麼東西。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-frog-jump.png', before: '', join: '的', noun: '青蛙', ask: '什麼樣的青蛙', look: '再看看圖片，青蛙在荷葉上一直跳。', options: ['跳來跳去', '游來游去', '飛來飛去', '爬來爬去'], clue: '提示：牠用後腳一蹬一蹬的。', explain: '答案是「跳來跳去」，完整的短語是「跳來跳去的青蛙」。' },
          { id: 'p2-pz2', img: 'pz-fish-swim.png', before: '', join: '的', noun: '小魚', ask: '什麼樣的小魚', look: '再看看圖片，小魚在水裡一直動。', options: ['游來游去', '跳來跳去', '飛來飛去', '爬來爬去'], clue: '提示：牠在水裡擺動尾巴。', explain: '答案是「游來游去」，完整的短語是「游來游去的小魚」。' },
          { id: 'p2-pz3', img: 'pz-ant-crawl.png', before: '', join: '的', noun: '螞蟻', ask: '什麼樣的螞蟻', look: '再看看圖片，螞蟻在地上一直走。', options: ['爬來爬去', '飛來飛去', '游來游去', '跳來跳去'], clue: '提示：牠用六隻腳在地上走。', explain: '答案是「爬來爬去」，完整的短語是「爬來爬去的螞蟻」。' },
          { id: 'p2-pz4', img: 'pz-dog-run.png', before: '', join: '的', noun: '小狗', ask: '什麼樣的小狗', look: '再看看圖片，小狗在草地上一直跑。', options: ['跑來跑去', '游來游去', '飛來飛去', '滾來滾去'], clue: '提示：牠用四隻腳快快的移動。', explain: '答案是「跑來跑去」，完整的短語是「跑來跑去的小狗」。' },
          { id: 'p2-pz5', img: 'pz-cloud-float.png', before: '', join: '的', noun: '白雲', ask: '什麼樣的白雲', look: '再看看圖片，白雲在天上慢慢移動。', options: ['飄來飄去', '跳來跳去', '爬來爬去', '游來游去'], clue: '提示：風一吹，它就在天上輕輕的動。', explain: '答案是「飄來飄去」，完整的短語是「飄來飄去的白雲」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-frog-jump.png', parts: ['跳來跳去', '的', '青蛙'] },
          { id: 'pz2', img: 'pz-fish-swim.png', parts: ['游來游去', '的', '小魚'] },
          { id: 'pz3', img: 'pz-ant-crawl.png', parts: ['爬來爬去', '的', '螞蟻'] },
          { id: 'pz4', img: 'pz-dog-run.png', parts: ['跑來跑去', '的', '小狗'] },
          { id: 'pz5', img: 'pz-cloud-float.png', parts: ['飄來飄去', '的', '白雲'] }
        ]
      },
      words: [
        { word: '原來', meaning: '本來不知道，後來才發現真正的情形。', img: 'turns-out.png' },
        { word: '消失', meaning: '慢慢不見了。', img: 'fade-away.png' }
      ],
      choose: [
        { id: 'pw1', word: '原來', options: ['我以為是小偷，原來是小貓在翻東西。', '我把門關上，原來很開心。'], clue: '提示：想一想，「原來」是不是要說後來才發現的真正情形？', explain: '第一句用得對：以為是小偷，後來發現是小貓。第二句沒有後來才發現的事。' },
        { id: 'pw2', word: '消失', options: ['太陽出來，霧慢慢消失了。', '我把書消失在桌上。'], clue: '提示：想一想，「消失」是自己慢慢不見，還是把東西放好？', explain: '第一句用得對：霧慢慢不見了。把書放在桌上，要說「放」，不是「消失」。' }
      ],
      make: [
        { id: 'pm1', word: '原來', clue: '提示：先說你本來以為的事，再用「原來」說真正的情形。', model: '我以為門外是爸爸，原來是送信的叔叔。' },
        { id: 'pm2', word: '消失', clue: '提示：想想看，什麼東西會慢慢不見？', model: '天一亮，星星就消失了。' }
      ]
    },
    pattern: [
      { key: 'bianbian', id: 'bb', title: '……邊……，邊……', img: 'bianbian.png',
        meaning: '同一個人或動物，同時做兩件事。',
        examples: ['妹妹邊唱歌，邊跳舞。'],
        match: [
          { id: 'pt-bb-m1', img: 'pt-walk-eat.png', front: '弟弟邊走路，', options: ['邊吃冰淇淋。', '邊躺著睡覺。', '邊坐著洗澡。'], clue: '提示：看看圖片，弟弟走路時手上拿著什麼？', explain: '答案是「邊吃冰淇淋」：走路和吃冰淇淋可以同時做。' },
          { id: 'pt-bb-m2', img: 'pt-cook-sing.png', front: '媽媽邊煮菜，', options: ['邊哼著歌。', '邊游泳。', '邊騎腳踏車。'], clue: '提示：煮菜的時候，嘴巴可以同時做什麼？', explain: '答案是「邊哼著歌」：煮菜和哼歌可以同時做。' },
          { id: 'pt-bb-m3', img: 'pt-read-snack.png', front: '我邊看書，', options: ['邊吃餅乾。', '邊跑步。', '邊刷牙。'], clue: '提示：坐著看書的時候，手可以同時做什麼？', explain: '答案是「邊吃餅乾」：坐著看書，同時吃餅乾。' }
        ],
        conj: [
          { id: 'pt-bb-c1', full: '爺爺邊喝茶，邊看報紙。', img: 'pt-tea-paper.png', sentence: '爺爺＿喝茶，＿看報紙。', options: ['……邊……，邊……', '……永遠……', '……竟然……'], clue: '提示：爺爺同時做兩件事。數數看有幾個空格。', explain: '答案是「……邊……，邊……」：喝茶和看報紙同時做。' },
          { id: 'pt-bb-c2', full: '小狗邊搖尾巴，邊跑過來。', img: 'pt-dog-wag.png', sentence: '小狗＿搖尾巴，＿跑過來。', options: ['……邊……，邊……', '……永遠……', '……竟然……'], clue: '提示：小狗同時做兩件事。數數看有幾個空格。', explain: '答案是「……邊……，邊……」：搖尾巴和跑過來同時做。' },
          { id: 'pt-bb-c3', full: '姊姊邊彈琴，邊唱歌。', img: 'pt-piano-sing.png', sentence: '姊姊＿彈琴，＿唱歌。', options: ['……邊……，邊……', '……永遠……', '……竟然……'], clue: '提示：姊姊同時做兩件事。數數看有幾個空格。', explain: '答案是「……邊……，邊……」：彈琴和唱歌同時做。' }
        ],
        half: [
          { id: 'pt-bb-h1', front: '哥哥邊寫功課，', clue: '提示：寫功課時，還可以同時做什麼？記得要說「邊」。', model: '邊聽音樂。' },
          { id: 'pt-bb-h2', front: '小鳥邊飛，', clue: '提示：小鳥飛的時候，還會同時做什麼？記得要說「邊」。', model: '邊唱歌。' }
        ],
        whole: [
          { id: 'pt-bb-w1', clue: '提示：說一個人同時做兩件事，用兩次「邊」。想想看：你在家常常同時做什麼？', model: '我邊洗碗，邊和媽媽聊天。' }
        ] },
      { key: 'yongyuan', id: 'yy', title: '……永遠……', img: 'yongyuan.png',
        meaning: '「永遠」說一直都是這樣，不會改變。',
        examples: ['一顆停不下來的陀螺，永遠轉個不停。'],
        match: [
          { id: 'pt-yy-m1', img: 'pt-frozen-clock.png', front: '一個壞掉的時鐘，', options: ['指針永遠停在三點。', '指針一直跑得飛快。', '每天早上準時叫我。'], clue: '提示：時鐘壞掉了，指針還會動嗎？', explain: '答案是「指針永遠停在三點」：壞掉的時鐘一直不會動。' },
          { id: 'pt-yy-m2', img: 'pt-magic-pot.png', front: '一個魔法飯鍋，', options: ['裡面的飯永遠吃不完。', '一次只能煮一小碗飯。', '煮出來的飯又硬又焦。'], clue: '提示：魔法飯鍋有什麼神奇的地方？', explain: '答案是「裡面的飯永遠吃不完」：魔法飯鍋的飯一直都有。' },
          { id: 'pt-yy-m3', img: 'pt-best-friends.png', front: '我和小美是好朋友，', options: ['我們永遠不分開。', '我們從來沒見過面。', '我們每天吵架。'], clue: '提示：好朋友希望一直怎麼樣？', explain: '答案是「我們永遠不分開」：好朋友一直在一起。' }
        ],
        conj: [
          { id: 'pt-yy-c1', full: '我會永遠記得這一天。', img: 'pt-remember-day.png', sentence: '我會＿＿記得這一天。', options: ['……永遠……', '……邊……，邊……', '……竟然……'], clue: '提示：一直都不會忘記。數數看有幾個空格。', explain: '答案是「……永遠……」：一直都會記得。' },
          { id: 'pt-yy-c2', full: '這幅畫裡的花，永遠不會凋謝。', img: 'pt-painted-flower.png', sentence: '這幅畫裡的花，＿＿不會凋謝。', options: ['……永遠……', '……邊……，邊……', '……竟然……'], clue: '提示：畫裡的花一直不會謝。數數看有幾個空格。', explain: '答案是「……永遠……」：畫裡的花一直開著。' },
          { id: 'pt-yy-c3', full: '爸爸媽媽會永遠愛我。', img: 'pt-family-hug.png', sentence: '爸爸媽媽會＿＿愛我。', options: ['……永遠……', '……邊……，邊……', '……竟然……'], clue: '提示：一直都不會改變的愛。數數看有幾個空格。', explain: '答案是「……永遠……」：爸媽的愛一直不會變。' }
        ],
        half: [
          { id: 'pt-yy-h1', front: '一雙會跳舞的紅鞋子，', clue: '提示：穿上它會怎麼樣？記得要說「永遠」。', model: '讓人永遠停不下來。' },
          { id: 'pt-yy-h2', front: '一本讀不完的故事書，', clue: '提示：這本書有什麼神奇的地方？記得要說「永遠」。', model: '故事永遠說不完。' }
        ],
        whole: [
          { id: 'pt-yy-w1', clue: '提示：先說一個神奇的東西，再用「永遠」說它一直不會改變的樣子。', model: '一棵會長糖果的大樹，糖果永遠摘不完。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把東西寫得像人一樣，會做人才會做的事。', example: '課文說風兒也想睡午覺，把風寫得像人一樣。',
          show: { sentence: '風兒輕輕的唱著歌。', mark: ['唱著歌'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '太陽公公對我眨眨眼。', answer: true, mark: ['眨眨眼'], clue: '提示：太陽會不會眨眼睛？', explain: '是擬人：太陽不會眨眼，這句把太陽寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '太陽出來了。', answer: false, clue: '提示：這句話裡的太陽，有沒有做人才會做的事？', explain: '不是擬人：只說太陽出來，沒有把它寫得像人。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['小花在風中跳舞。', '小花在風中搖動。'], mark: ['跳舞'], clue: '提示：哪一句的小花做了人才會做的事？', explain: '「小花在風中跳舞」是擬人：花不會跳舞。' },
            { id: 'rh-pe-p2', options: ['月亮躲進雲裡睡覺。', '月亮被雲遮住了。'], mark: ['睡覺'], clue: '提示：哪一句把月亮寫得像人一樣？', explain: '「月亮躲進雲裡睡覺」是擬人：月亮不會睡覺。' },
            { id: 'rh-pe-p3', options: ['書包張大嘴巴等我放書。', '書包是藍色的。', '書包像一個大口袋。'], mark: ['張大嘴巴'], clue: '提示：哪一句的書包做了人才會做的事？', explain: '「書包張大嘴巴等我放書」是擬人：書包沒有嘴巴。' },
            { id: 'rh-pe-p4', options: ['小草伸伸懶腰醒來了。', '小草長出來了。', '小草綠綠的。'], mark: ['伸伸懶腰'], clue: '提示：哪一句把小草寫得像人一樣？', explain: '「小草伸伸懶腰醒來了」是擬人：小草不會伸懶腰。' },
            { id: 'rh-pe-p5', options: ['時鐘滴答滴答的催我起床。', '時鐘掛在牆上。', '時鐘圓圓的。', '時鐘像一個盤子。'], mark: ['催我起床'], clue: '提示：哪一句的時鐘做了人才會做的事？', explain: '「時鐘催我起床」是擬人：時鐘不會催人。' },
            { id: 'rh-pe-p6', options: ['茶壺生氣得冒煙大叫。', '茶壺裡的水滾了。', '茶壺是白色的。', '茶壺像一顆大南瓜。'], mark: ['生氣'], clue: '提示：哪一句把茶壺寫得像人一樣？', explain: '「茶壺生氣得冒煙大叫」是擬人：茶壺不會生氣。' }
          ] },
        { key: 'simile', name: '譬喻', meaning: '用「像」把一樣東西比成另一樣東西，讓人更容易想像。', example: '課文說老鼠的故事像尾巴一樣長。',
          show: { sentence: '刺蝟像一顆會走路的栗子。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '紅鶴的腳細細長長的，像兩根筷子。', answer: true, clue: '提示：這句話有沒有把紅鶴的腳比成另一樣東西？', explain: '是譬喻：把紅鶴的腳比成兩根筷子。' },
            { id: 'rh-si-y2', sentence: '紅鶴站在水邊。', answer: false, clue: '提示：這句話有沒有用「像」把東西比成別的東西？', explain: '不是譬喻：這句話只說紅鶴站在哪裡。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['蛋糕軟得像棉花。', '蛋糕很好吃。'], clue: '提示：哪一句用了「像」，把蛋糕比成別的東西？', explain: '「蛋糕軟得像棉花」是譬喻：把蛋糕比成棉花。' },
            { id: 'rh-si-p2', options: ['兔子的耳朵像兩片長葉子。', '兔子的耳朵很長。'], clue: '提示：哪一句把兔子的耳朵比成另一樣東西？', explain: '「兔子的耳朵像兩片長葉子」是譬喻：把耳朵比成葉子。' },
            { id: 'rh-si-p3', options: ['池塘像一面大鏡子。', '池塘裡有魚。', '池塘靜靜的。'], clue: '提示：哪一句用「像」把池塘比成別的東西？', explain: '「池塘像一面大鏡子」是譬喻：把池塘比成鏡子。' },
            { id: 'rh-si-p4', options: ['王后的聲音像打雷一樣大。', '王后說話很大聲。', '王后生氣了。'], clue: '提示：哪一句把王后的聲音比成另一樣東西？', explain: '「王后的聲音像打雷一樣大」是譬喻：把聲音比成打雷。' },
            { id: 'rh-si-p5', options: ['落葉像小船在空中飄。', '葉子掉下來了。', '落葉黃黃的。', '我撿起一片葉子。'], clue: '提示：哪一句用「像」把落葉比成別的東西？', explain: '「落葉像小船在空中飄」是譬喻：把落葉比成小船。' },
            { id: 'rh-si-p6', options: ['紙牌像一排小士兵。', '桌上有紙牌。', '紙牌是紅色的。', '我在玩紙牌。'], clue: '提示：哪一句把紙牌比成另一樣東西？', explain: '「紙牌像一排小士兵」是譬喻：把紙牌比成士兵。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '小樹伸出手臂歡迎我們。', answer: '擬人', clue: '提示：小樹會不會伸出手臂歡迎人？這句話把它寫得像什麼？', explain: '答案是「擬人」：小樹不會歡迎人，這句把它寫得像人一樣。' },
        { id: 'rh2', sentence: '茶杯在桌上跳起舞來。', answer: '擬人', clue: '提示：茶杯會不會跳舞？', explain: '答案是「擬人」：茶杯不會跳舞，這句把它寫得像人一樣。' },
        { id: 'rh3', sentence: '貓咪的眼睛像兩顆寶石。', answer: '譬喻', clue: '提示：這句話有沒有用「像」，把眼睛比成別的東西？', explain: '答案是「譬喻」：把貓咪的眼睛比成寶石。' },
        { id: 'rh4', sentence: '彎彎的月亮像一艘小船。', answer: '譬喻', clue: '提示：月亮被比成了什麼？', explain: '答案是「譬喻」：把月亮比成小船。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B12 = d; }
})(this);

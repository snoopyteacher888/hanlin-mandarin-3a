/* 五下（康軒）第 10 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['天空之神胡利肯、海洋之神古祖馬茲', '馬雅國王', '一位農夫', '一群小孩'], paras: [1, 2], why: '故事的主角是兩位大神：天空之神和海洋之神。' },
      { id: 'wh-shi', key: '事', options: ['大神們試了好幾次，終於造出完美的人類', '大神們比賽誰跑得快', '動物們一起去旅行', '人類學會種玉米'], paras: [7, 8], why: '大神們先後造出泥人、木人，最後用玉米麵團造出完美的人類。' },
      { id: 'wh-time', key: '時', options: ['遠古的年代，人類出現以前', '現代', '昨天晚上', '一百年後'], paras: [2, 2], why: '故事一開始就說，這是在遠古的年代。' },
      { id: 'wh-di', key: '地', options: ['天空、海洋和玉米田', '學校', '百貨公司', '月球'], paras: [7, 8], why: '大神們住在天空和海洋，最後在玉米田附近造出玉米人。' },
      { id: 'wh-wu', key: '物', options: ['泥土、樹木、玉米麵團', '金子、銀子', '石頭、鐵塊', '紙張、膠水'], paras: [4, 7], why: '大神們先後用泥土、樹木和玉米麵團來造人。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['石頭破掉、天空震動，聲音會怎麼樣？', '大神一喊，世界發生了什麼事？'], why: '用石頭破裂、天空震驚來比喻，說明大神的喊聲非常巨大，讓人震撼。' },
      qj: { think: ['泥人和木人哪裡讓大神失望？', '玉米人有什麼不一樣？'], why: '泥人不努力、木人不感恩，玉米人卻聰明善良，懂得崇敬與感恩，所以大神十分滿意。' }
    },
    talkChoices: {
      k1: { good: ['懂得感恩的人，收到禮物會說謝謝，也會回報別人。', '懂得感恩的人，會主動幫忙爸媽做家事。'], bad: ['懂得感恩的人很好，大家都想跟他做朋友。', '我喜歡收到禮物，因為拆開大盒子的時候很開心。'], why: '題目問感恩的人會做什麼。「想跟他做朋友」沒有說他做什麼；「喜歡收到禮物」沒有表示感謝。' },
      k2: { good: ['我學游泳喝了好幾次水，最後終於學會了。', '我拼圖拼錯很多次，一直試就拼好了。'], bad: ['大神們做了泥人、木人，才做出玉米人。', '我覺得學鋼琴很難，所以上一次課就不學了。'], why: '題目要說自己努力很多次才成功的事。「做出玉米人」是大神的事；「不學了」沒有繼續努力。' }
    },
    hanzi: [
      { id: 'h-蕩', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['湯', 's', '']] }, char: '蕩', zhuyin: 'ㄉㄤˋ', radical: '艸', strokes: 16, words: ['空空蕩蕩', '掃蕩'], say: '蕩，掃蕩的蕩', cloze: '掃＿', img: 'empty.png', options: ['蕩', '湯', '燙', '盪'], clue: '這個字的上面是草字頭，下面是「湯」。', explain: '答案是「蕩」；「湯」的上面沒有草字頭，「燙」的下面是火，「盪」的下面是皿。', parts: ['艹', '湯'], story: '上面是草字頭，下面的「湯」念起來有點像這個字。大水把草全部沖走，什麼都不剩，就是「空空蕩蕩」。', sentence: '警察出動掃蕩街上的壞人。', build: { layout: 'tb', show: ['？', '湯'], answer: '艹', options: ['艹', '火', '皿', '竹'], clue: '想一想：大水沖走一片草地，上面放什麼部首？' } },
      { id: 'h-洪', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['共', 's', '']] }, char: '洪', zhuyin: 'ㄏㄨㄥˊ', radical: '水', strokes: 9, words: ['洪水', '洪亮'], say: '洪，洪亮的洪', cloze: '＿亮', img: 'flood.png', options: ['洪', '共', '烘', '哄'], clue: '這個字的左邊是三點水，右邊是「共」。', explain: '答案是「洪」；「共」的左邊沒有東西，「烘」的左邊是火字旁，「哄」的左邊是口字旁。', parts: ['氵', '共'], story: '左邊是水，右邊的「共」念起來像這個字。很大很大的水，就是「洪」；聲音很大很響，叫「洪亮」。', sentence: '班長的聲音很洪亮，全班都聽得到。', build: { layout: 'lr', show: ['？', '共'], answer: '氵', options: ['氵', '火', '口', '扌'], clue: '想一想：很大很大的水，左邊放什麼部首？' } },
      { id: 'h-蹟', combo: { layout: 'lr', parts: [['𧾷', 'm', '腳'], ['責', 's', '']] }, char: '蹟', zhuyin: 'ㄐㄧ', radical: '足', strokes: 18, words: ['奇蹟', '古蹟'], say: '蹟，古蹟的蹟', cloze: '古＿', img: 'miracle.png', options: ['蹟', '積', '績', '漬'], clue: '這個字的左邊是足字旁，右邊是「責」。', explain: '答案是「蹟」；「積」的左邊是禾字旁，「績」的左邊是糸字旁，「漬」的左邊是三點水。', parts: ['𧾷', '責'], story: '左邊是腳，右邊的「責」念起來有點像這個字。腳走過留下的痕跡，就是「蹟」；古人留下來的建築叫「古蹟」。', sentence: '我們去參觀臺南的古蹟。', build: { layout: 'lr', show: ['？', '責'], answer: '𧾷', options: ['𧾷', '禾', '糸', '氵'], clue: '想一想：腳走過留下的痕跡，左邊放什麼部首？' } },
      { id: 'h-誕', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['延', 's', '']] }, char: '誕', zhuyin: 'ㄉㄢˋ', radical: '言', strokes: 14, words: ['誕生', '聖誕'], say: '誕，聖誕的誕', cloze: '聖＿', img: 'birth.png', options: ['誕', '延', '蜒', '涎'], clue: '這個字的左邊是言字旁，右邊是「延」。', explain: '答案是「誕」；「延」的左邊沒有東西，「蜒」的左邊是虫字旁，「涎」的左邊是三點水。', parts: ['言', '延'], story: '左邊是言，右邊的「延」念起來有點像這個字。現在用來說出生，像「誕生」、「聖誕節」。', sentence: '聖誕節的晚上，我們一起唱歌。', build: { layout: 'lr', show: ['？', '延'], answer: '言', options: ['言', '虫', '氵', '亻'], clue: '想一想：這個字在說話的地方常常用到，左邊放什麼部首？' } },
      { id: 'h-沼', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['召', 's', '']] }, char: '沼', zhuyin: 'ㄓㄠˇ', radical: '水', strokes: 8, words: ['沼澤鹿', '池沼'], say: '沼，池沼的沼', cloze: '池＿', img: 'swamp-deer.png', options: ['沼', '召', '招', '昭'], clue: '這個字的左邊是三點水，右邊是「召」。', explain: '答案是「沼」；「召」的左邊沒有東西，「招」的左邊是提手旁，「昭」的左邊是日字旁。', parts: ['氵', '召'], story: '左邊是水，右邊的「召」念起來有點像這個字。彎彎曲曲的小水池，就是「沼」。', sentence: '公園的池沼裡有幾隻鴨子。', build: { layout: 'lr', show: ['？', '召'], answer: '氵', options: ['氵', '扌', '日', '口'], clue: '想一想：彎彎的小水池，左邊放什麼部首？' } },
      { id: 'h-澤', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['睪', 's', '']] }, char: '澤', zhuyin: 'ㄗㄜˊ', radical: '水', strokes: 16, words: ['沼澤鹿', '光澤'], say: '澤，光澤的澤', cloze: '光＿', img: 'swamp-deer.png', options: ['澤', '擇', '譯', '釋'], clue: '這個字的左邊是三點水，右邊是「睪」。', explain: '答案是「澤」；「擇」的左邊是提手旁，「譯」的左邊是言字旁，「釋」的左邊是「釆」。', parts: ['氵', '睪'], story: '左邊是水，右邊的「睪」念起來有點像這個字。水聚在一起的地方，就是「澤」；東西亮亮的叫「光澤」。', sentence: '新買的皮鞋有漂亮的光澤。', build: { layout: 'lr', show: ['？', '睪'], answer: '氵', options: ['氵', '扌', '言', '釆'], clue: '想一想：水聚在一起的低地，左邊放什麼部首？' } },
      { id: 'h-豹', combo: { layout: 'lr', parts: [['豸', 'm', '野獸'], ['勺', 's', '']] }, char: '豹', zhuyin: 'ㄅㄠˋ', radical: '豸', strokes: 10, words: ['美洲豹', '花豹'], say: '豹，花豹的豹', cloze: '花＿', img: 'jaguar.png', options: ['豹', '約', '的', '釣'], clue: '這個字的左邊是豸字旁，右邊是「勺」。', explain: '答案是「豹」；「約」的左邊是糸字旁，「的」的左邊是白字旁，「釣」的左邊是金字旁。', parts: ['豸', '勺'], story: '左邊是野獸，右邊的「勺」念起來有點像這個字。身上有花斑、跑得很快的大貓，就是「豹」。', sentence: '花豹爬到樹上休息。', build: { layout: 'lr', show: ['？', '勺'], answer: '豸', options: ['豸', '糸', '白', '金'], clue: '想一想：一種兇猛的野獸，左邊放什麼部首？' } },
      { id: 'h-駭', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['亥', 's', '']] }, char: '駭', zhuyin: 'ㄏㄞˋ', radical: '馬', strokes: 16, words: ['驚濤駭浪', '駭人'], say: '駭，駭人的駭', cloze: '＿人', img: 'huge-waves.png', options: ['駭', '該', '孩', '核'], clue: '這個字的左邊是馬字旁，右邊是「亥」。', explain: '答案是「駭」；「該」的左邊是言字旁，「孩」的左邊是子字旁，「核」的左邊是木字旁。', parts: ['馬', '亥'], story: '左邊是馬，右邊的「亥」念起來有點像這個字。馬受到驚嚇亂跳，就是「駭」；讓人害怕叫「駭人」。', sentence: '山上傳來一陣駭人的吼叫聲。', build: { layout: 'lr', show: ['？', '亥'], answer: '馬', options: ['馬', '言', '子', '木'], clue: '想一想：本來是說動物受驚亂跳，左邊放什麼部首？' } },
      { id: 'h-崇', combo: { layout: 'tb', parts: [['山', 'm', '山'], ['宗', 's', '']] }, char: '崇', zhuyin: 'ㄔㄨㄥˊ', radical: '山', strokes: 11, words: ['崇敬', '崇拜'], say: '崇，崇拜的崇', cloze: '＿拜', img: 'respect.png', options: ['崇', '宗', '祟', '棕'], clue: '這個字的上面是「山」，下面是「宗」。', explain: '答案是「崇」；「宗」的上面沒有山，「祟」的上面是「出」，「棕」的左邊是木字旁。', parts: ['山', '宗'], story: '上面是山，下面的「宗」念起來有點像這個字。山很高很高，讓人抬頭仰望，就是「崇」；很佩服一個人叫「崇拜」。', sentence: '弟弟很崇拜那位棒球選手。', build: { layout: 'tb', show: ['？', '宗'], answer: '山', options: ['山', '出', '木', '艹'], clue: '想一想：本來是說很高很高的地方，上面放什麼部首？' } },
      { id: 'h-堪', combo: { layout: 'lr', parts: [['土', 'm', '土'], ['甚', 's', '']] }, char: '堪', zhuyin: 'ㄎㄢ', radical: '土', strokes: 12, words: ['難堪', '不堪'], say: '堪，不堪的堪', cloze: '不＿', img: 'embarrassed.png', options: ['堪', '甚', '勘', '湛'], clue: '這個字的左邊是土字旁，右邊是「甚」。', explain: '答案是「堪」；「甚」的左邊沒有東西，「勘」的右邊是「力」，「湛」的左邊是三點水。', parts: ['土', '甚'], story: '左邊是土，右邊的「甚」念起來有點像這個字。土地能承受重量，就是「堪」；受不了叫「不堪」。', sentence: '這座老橋已經破舊不堪。', build: { layout: 'lr', show: ['？', '甚'], answer: '土', options: ['土', '力', '氵', '扌'], clue: '想一想：本來是說地面能撐住重量，左邊放什麼部首？' } },
      { id: 'h-洶', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['匈', 's', '']] }, char: '洶', zhuyin: 'ㄒㄩㄥ', radical: '水', strokes: 9, words: ['波濤洶湧', '洶湧'], say: '洶，洶湧的洶', cloze: '＿湧', img: 'rough-sea.png', options: ['洶', '匈', '胸', '兇'], clue: '這個字的左邊是三點水，右邊是「匈」。', explain: '答案是「洶」；「匈」的左邊沒有東西，「胸」的左邊是月字旁，「兇」的上面是「凶」。', parts: ['氵', '匈'], story: '左邊是水，右邊的「匈」念起來像這個字。水勢很大、往上翻騰，就是「洶湧」。', sentence: '颱風來了，海浪十分洶湧。', build: { layout: 'lr', show: ['？', '匈'], answer: '氵', options: ['氵', '月', '口', '扌'], clue: '想一想：水勢很大往上翻，左邊放什麼部首？' } },
      { id: 'h-狼', combo: { layout: 'lr', parts: [['犭', 'm', '狗'], ['良', 's', '']] }, char: '狼', zhuyin: 'ㄌㄤˊ', radical: '犬', strokes: 10, words: ['土狼', '野狼'], say: '狼，野狼的狼', cloze: '野＿', img: 'coyote.png', options: ['狼', '浪', '朗', '娘'], clue: '這個字的左邊是犬字旁，右邊是「良」。', explain: '答案是「狼」；「浪」的左邊是三點水，「朗」的右邊是「月」，「娘」的左邊是女字旁。', parts: ['犭', '良'], story: '左邊是犬，右邊的「良」念起來有點像這個字。長得像狗、住在野外的動物，就是「狼」。', sentence: '夜裡傳來野狼的叫聲。', build: { layout: 'lr', show: ['？', '良'], answer: '犭', options: ['犭', '氵', '女', '月'], clue: '想一想：長得像狗的野獸，左邊放什麼部首？' } },
      { id: 'h-雅', combo: { layout: 'lr', parts: [['牙', 's', ''], ['隹', 'm', '鳥']] }, char: '雅', zhuyin: 'ㄧㄚˇ', radical: '隹', strokes: 12, words: ['優雅', '文雅'], say: '雅，文雅的雅', cloze: '文＿', img: 'graceful.png', options: ['雅', '鴉', '牙', '稚'], clue: '這個字的左邊是「牙」，右邊是「隹」。', explain: '答案是「雅」；「鴉」的右邊是「鳥」，「牙」的右邊沒有東西，「稚」的左邊是禾字旁。', parts: ['牙', '隹'], story: '左邊的「牙」念起來像這個字，右邊是短尾巴的鳥。後來有美好、不粗俗的意思，像「優雅」。', sentence: '她說話很文雅，從來不說粗話。', build: { layout: 'lr', show: ['牙', '？'], answer: '隹', options: ['隹', '鳥', '禾', '月'], clue: '想一想：本來是說一種短尾巴的鳥，右邊放什麼部件？' } },
      { id: 'h-挑', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['兆', 's', '']] }, char: '挑', zhuyin: 'ㄊㄧㄠ', radical: '手', strokes: 9, words: ['挑剔', '挑選'], say: '挑，挑選的挑', cloze: '＿選', img: 'picky.png', options: ['挑', '桃', '跳', '逃'], clue: '這個字的左邊是提手旁，右邊是「兆」。', explain: '答案是「挑」；「桃」的左邊是木字旁，「跳」的左邊是足字旁，「逃」的外面是辵字旁。', parts: ['扌', '兆'], story: '左邊是手，右邊的「兆」念起來有點像這個字。用手選出要的東西，就是「挑選」。', sentence: '媽媽在市場挑選新鮮的水果。', build: { layout: 'lr', show: ['？', '兆'], answer: '扌', options: ['扌', '木', '𧾷', '辶'], clue: '想一想：用手選東西，左邊放什麼部首？' } },
      { id: 'h-剔', combo: { layout: 'lr', parts: [['易', 's', ''], ['刂', 'm', '刀']] }, char: '剔', zhuyin: 'ㄊㄧ', radical: '刀', strokes: 10, words: ['挑剔', '剔除'], say: '剔，剔除的剔', cloze: '＿除', img: 'picky.png', options: ['剔', '易', '踢', '惕'], clue: '這個字的左邊是「易」，右邊是立刀旁。', explain: '答案是「剔」；「易」的右邊沒有東西，「踢」的左邊是足字旁，「惕」的左邊是豎心旁。', parts: ['易', '刂'], story: '左邊的「易」念起來有點像這個字，右邊是刀。用刀把骨頭上的肉刮下來，就是「剔」；把不要的挑掉叫「剔除」。', sentence: '老師把題目裡太難的部分剔除了。', build: { layout: 'lr', show: ['易', '？'], answer: '刂', options: ['刂', '𧾷', '忄', '扌'], clue: '想一想：用刀把不要的刮掉，右邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-遠古', cloze: true, clozeOptions: ['遠古', '未來', '明天', '現在'], word: '遠古', meaning: '非常非常久以前的時代。', example: '博物館展出＿＿時代的石器。', img: 'ancient.png', options: ['遠古', '跺腳', '蘆葦', '優雅'] },
      { id: 'v-空空蕩蕩', cloze: true, clozeOptions: ['空空蕩蕩', '人山人海', '擠得滿滿', '熱鬧非凡'], word: '空空蕩蕩', meaning: '什麼都沒有，非常冷清。', example: '放學後，教室裡＿＿＿＿的。', img: 'empty.png', options: ['空空蕩蕩', '崇敬', '洪水', '挑剔'] },
      { id: 'v-靈感', cloze: true, clozeOptions: ['靈感', '灰塵', '感冒', '鞋子'], word: '靈感', meaning: '突然想到的好點子。', example: '看著窗外的雨，作家忽然有了寫故事的＿＿。', img: 'idea.png', options: ['靈感', '土狼', '難堪', '誕生'] },
      { id: 'v-吶喊', cloze: true, clozeOptions: ['吶喊', '低語', '沉默', '打呵欠'], word: '吶喊', meaning: '大聲的呼叫。', example: '比賽時，大家在場邊大聲＿＿加油。', img: 'shout.png', options: ['吶喊', '美洲豹', '遠古', '驚濤駭浪'] },
      { id: 'v-洪水', cloze: true, clozeOptions: ['洪水', '彩虹', '白雲', '星星'], word: '洪水', meaning: '下大雨後暴漲、淹沒四周的河流。', example: '連下好幾天大雨，＿＿淹沒了農田。', img: 'flood.png', options: ['洪水', '栩栩如生', '靈感', '崇敬'] },
      { id: 'v-石破天驚', cloze: true, clozeOptions: ['石破天驚', '輕聲細語', '鴉雀無聲', '悄無聲息'], word: '石破天驚', meaning: '聲音非常巨大，讓人嚇一大跳。', example: '一聲＿＿＿＿的雷響，把大家嚇了一跳。', img: 'thunderclap.png', options: ['石破天驚', '沼澤鹿', '優雅', '空空蕩蕩'] },
      { id: 'v-奇蹟', cloze: true, clozeOptions: ['奇蹟', '小事', '常事', '錯誤'], word: '奇蹟', meaning: '想不到、非常神妙的事情。', example: '受傷的小鳥又能飛了，真是一個＿＿。', img: 'miracle.png', options: ['奇蹟', '波濤洶湧', '挑剔', '吶喊'] },
      { id: 'v-誕生', cloze: true, clozeOptions: ['誕生', '死亡', '離開', '消失'], word: '誕生', meaning: '剛來到這個世界。', example: '動物園裡有一隻小熊貓＿＿了。', img: 'birth.png', options: ['誕生', '蘆葦', '石破天驚', '跺腳'] },
      { id: 'v-沼澤鹿', cloze: true, clozeOptions: ['沼澤鹿', '小白兔', '金魚', '鴿子'], word: '沼澤鹿', meaning: '住在溼地附近、頭上長角的動物。', example: '溼地裡有一隻＿＿＿正在低頭喝水。', img: 'swamp-deer.png', options: ['沼澤鹿', '難堪', '奇蹟', '土狼'] },
      { id: 'v-美洲豹', cloze: true, clozeOptions: ['美洲豹', '小綿羊', '烏龜', '蝸牛'], word: '美洲豹', meaning: '身上有黑色斑點、住在熱帶森林的大型貓科動物。', example: '＿＿＿躲在樹叢裡，準備捕捉獵物。', img: 'jaguar.png', options: ['美洲豹', '遠古', '驚濤駭浪', '誕生'] },
      { id: 'v-栩栩如生', cloze: true, clozeOptions: ['栩栩如生', '模糊不清', '亂七八糟', '平淡無奇'], word: '栩栩如生', meaning: '非常逼真，好像活的一樣。', example: '他畫的小貓＿＿＿＿，好像會跳出來。', img: 'lifelike.png', options: ['栩栩如生', '吶喊', '崇敬', '洪水'] },
      { id: 'v-驚濤駭浪', cloze: true, clozeOptions: ['驚濤駭浪', '風平浪靜', '水波不興', '平靜無波'], word: '驚濤駭浪', meaning: '海面上又高又猛、讓人害怕的水波。', example: '小船在＿＿＿＿中搖來搖去。', img: 'huge-waves.png', options: ['驚濤駭浪', '靈感', '美洲豹', '挑剔'] },
      { id: 'v-蘆葦', cloze: true, clozeOptions: ['蘆葦', '仙人掌', '玫瑰', '椰子樹'], word: '蘆葦', meaning: '長在水邊、莖又細又長的植物。', example: '河邊的＿＿隨著風輕輕擺動。', img: 'reeds.png', options: ['蘆葦', '空空蕩蕩', '誕生', '優雅'] },
      { id: 'v-崇敬', cloze: true, clozeOptions: ['崇敬', '嘲笑', '討厭', '忽視'], word: '崇敬', meaning: '尊重又佩服。', example: '大家都很＿＿這位救人的消防員。', img: 'respect.png', options: ['崇敬', '石破天驚', '土狼', '奇蹟'] },
      { id: 'v-難堪', cloze: true, clozeOptions: ['難堪', '開心', '得意', '驕傲'], word: '難堪', meaning: '覺得很丟臉、不舒服。', example: '他在臺上忘詞了，覺得非常＿＿。', img: 'embarrassed.png', options: ['難堪', '沼澤鹿', '洪水', '栩栩如生'] },
      { id: 'v-波濤洶湧', cloze: true, clozeOptions: ['波濤洶湧', '風平浪靜', '水平如鏡', '一片寂靜'], word: '波濤洶湧', meaning: '大浪一個接一個翻滾。', example: '颱風天的海面＿＿＿＿，船都不敢出海。', img: 'rough-sea.png', options: ['波濤洶湧', '遠古', '蘆葦', '吶喊'] },
      { id: 'v-跺腳', cloze: true, clozeOptions: ['跺腳', '洗手', '刷牙', '梳頭'], word: '跺腳', meaning: '用力往地上踩。', example: '弟弟生氣得直＿＿。', img: 'stomp.png', options: ['跺腳', '美洲豹', '靈感', '難堪'] },
      { id: 'v-土狼', cloze: true, clozeOptions: ['土狼', '金魚', '蝴蝶', '母雞'], word: '土狼', meaning: '外形像狗、住在野外的動物。', example: '草原上的＿＿在夜裡出來找食物。', img: 'coyote.png', options: ['土狼', '奇蹟', '波濤洶湧', '空空蕩蕩'] },
      { id: 'v-優雅', cloze: true, clozeOptions: ['優雅', '粗魯', '慌張', '笨拙'], word: '優雅', meaning: '姿態美好，高尚不俗。', example: '天鵝在湖面上＿＿的游著。', img: 'graceful.png', options: ['優雅', '跺腳', '石破天驚', '沼澤鹿'] },
      { id: 'v-挑剔', cloze: true, clozeOptions: ['挑剔', '稱讚', '鼓勵', '感謝'], word: '挑剔', meaning: '嚴格找出缺點。', example: '他吃東西很＿＿，這也不吃那也不吃。', img: 'picky.png', options: ['挑剔', '崇敬', '驚濤駭浪', '誕生'] }
    ],
    charwords: [
      { id: 'cw-蕩', char: '蕩', img: 'cw-police.png', charMeaning: '清除乾淨。', word: '掃蕩', meaning: '把壞人或不好的東西全部清除。', example: '警察出動＿＿街上的壞人。', options: ['掃蕩', '洪亮', '古蹟', '聖誕'] },
      { id: 'cw-洪', char: '洪', img: 'cw-loud-leader.png', charMeaning: '大。', word: '洪亮', meaning: '聲音又大又響。', example: '班長的聲音很＿＿，全班都聽得到。', options: ['洪亮', '池沼', '光澤', '花豹'] },
      { id: 'cw-蹟', char: '蹟', img: 'cw-old-temple.png', charMeaning: '留下來的痕跡。', word: '古蹟', meaning: '古代留下來的建築或遺跡。', example: '我們去臺南參觀＿＿。', options: ['古蹟', '駭人', '崇拜', '不堪'] },
      { id: 'cw-誕', char: '誕', img: 'cw-christmas.png', charMeaning: '出生。', word: '聖誕', meaning: '慶祝耶穌出生的節日。', example: '＿＿節的晚上，我們一起交換禮物。', options: ['聖誕', '洶湧', '野狼', '文雅'] },
      { id: 'cw-沼', char: '沼', img: 'cw-pond-ducks.png', charMeaning: '小水池。', word: '池沼', meaning: '彎彎曲曲的小水池。', example: '公園的＿＿裡有幾隻鴨子。', options: ['池沼', '挑選', '剔除', '掃蕩'] },
      { id: 'cw-澤', char: '澤', img: 'cw-shiny-shoes.png', charMeaning: '亮亮的光。', word: '光澤', meaning: '東西表面亮亮的樣子。', example: '新皮鞋有漂亮的＿＿。', options: ['光澤', '洪亮', '古蹟', '野狼'] },
      { id: 'cw-豹', char: '豹', img: 'cw-leopard-tree.png', charMeaning: '有斑點的大貓。', word: '花豹', meaning: '身上有花斑的豹。', example: '＿＿爬到樹上休息。', options: ['花豹', '聖誕', '不堪', '文雅'] },
      { id: 'cw-駭', char: '駭', img: 'cw-scary-roar.png', charMeaning: '害怕、吃驚。', word: '駭人', meaning: '讓人覺得很害怕。', example: '森林裡傳來＿＿的吼叫聲。', options: ['駭人', '池沼', '崇拜', '挑選'] },
      { id: 'cw-崇', char: '崇', img: 'cw-fan.png', charMeaning: '佩服、尊重。', word: '崇拜', meaning: '非常佩服、喜歡某個人。', example: '弟弟很＿＿那位棒球選手。', options: ['崇拜', '光澤', '洶湧', '剔除'] },
      { id: 'cw-堪', char: '堪', img: 'cw-old-bridge.png', charMeaning: '能夠忍受。', word: '不堪', meaning: '受不了；也形容很嚴重。', example: '這座老橋已經破舊＿＿。', options: ['不堪', '花豹', '掃蕩', '洪亮'] },
      { id: 'cw-洶', char: '洶', img: 'cw-big-waves.png', charMeaning: '水勢很大。', word: '洶湧', meaning: '水勢很大，往上翻騰。', example: '颱風來了，海浪十分＿＿。', options: ['洶湧', '古蹟', '駭人', '聖誕'] },
      { id: 'cw-狼', char: '狼', img: 'cw-howling-wolf.png', charMeaning: '像狗的野獸。', word: '野狼', meaning: '住在野外、像狗的兇猛動物。', example: '夜裡傳來＿＿的叫聲。', options: ['野狼', '崇拜', '池沼', '不堪'] },
      { id: 'cw-雅', char: '雅', img: 'cw-polite-girl.png', charMeaning: '美好、不粗俗。', word: '文雅', meaning: '說話、舉止很有禮貌，不粗俗。', example: '她說話很＿＿，從不說粗話。', options: ['文雅', '光澤', '花豹', '洶湧'] },
      { id: 'cw-挑', char: '挑', img: 'cw-fruit-market.png', charMeaning: '選。', word: '挑選', meaning: '從很多東西裡選出想要的。', example: '媽媽在市場＿＿新鮮的水果。', options: ['挑選', '駭人', '野狼', '掃蕩'] },
      { id: 'cw-剔', char: '剔', img: 'cw-remove-bad.png', charMeaning: '去掉。', word: '剔除', meaning: '把不要的挑出來去掉。', example: '把壞掉的豆子＿＿。', options: ['剔除', '文雅', '洪亮', '古蹟'] }
    ],
    idioms: [
      { id: 'i-浩浩蕩蕩', situationImg: 'id-big-parade.png',
        anim: {
          fix: { bg: 'park', a: { flag: ['🚩', 80, 56, 11], drum: ['🥁', 67, 64, 10], p1: ['👦', 54, 64, 12], p2: ['👧', 40, 64, 12], p3: ['🧒', 26, 64, 12], p4: ['👨', 12, 62, 13] }, s: { 1: [['bob', 'flag'], ['wig', 'p1']], 2: [['mv', 'flag', [96, 56, 1200]], ['mv', 'drum', [85, 64, 1200]], ['mv', 'p1', [71, 64, 1200]], ['mv', 'p2', [57, 64, 1200]], ['mv', 'p3', [42, 64, 1200]], ['mv', 'p4', [27, 62, 1200]]], 3: [['shake', 'drum'], ['bob', 'p1'], ['bob', 'p2'], ['bob', 'p3'], ['bob', 'p4']] } },
          bg: 'park', a: { a: ['🥁', 15, 62, 13], b: ['🎺', 30, 62, 13], c: ['🚩', 45, 55, 13] },
          s: [['遊行的隊伍出發了。', [['in', 'c'], ['in', 'b'], ['in', 'a']]],
            ['大家一個接一個，排得好長好長。', [['mv', 'c', 70, 55], ['mv', 'b', 55, 62], ['mv', 'a', 40, 62]]],
            ['鼓聲咚咚，好有氣勢。', [['bob', 'a'], ['bob', 'b']]]] },
        idiom: '浩浩蕩蕩', char: '蕩', meaning: '人數很多，隊伍很長，很有氣勢。', example: '遊行隊伍浩浩蕩蕩的走過大街。', situation: '遊行隊伍一個接一個，排得好長好長，鼓聲咚咚，很有氣勢。',
        fill: { options: ['畢業旅行時，全校師生＿＿＿＿的出發了。', '只有我一個人慢慢走去上學，一點也不＿＿＿＿。'], clue: '提示：哪一句是說人很多、很有氣勢？', explain: '第一句用得對：全校師生一起出發，人很多。第二句只有一個人，用錯了。' } },
      { id: 'i-來勢洶洶', situationImg: 'id-storm-coming.png',
        anim: {
          fix: { s: { 2: [['pop', 'wave'], ['mv', 'wave', [46, 66, 1200]]] } },
          bg: 'sea', a: { cloud: ['⛈️', 70, 25, 15], wave: ['🌊', 60, 66, 15], boat: ['⛵', 30, 62, 12] },
          s: [['遠方的烏雲越來越近。', [['in', 'cloud'], ['mv', 'cloud', 50, 25]]],
            ['大浪一波一波衝過來。', [['pop', 'wave'], ['shake', 'wave']]],
            ['小船趕快回到岸邊。', [['in', 'boat'], ['mv', 'boat', 10, 62]]]] },
        idiom: '來勢洶洶', char: '洶', meaning: '來的時候氣勢很猛烈、很可怕。', example: '這場颱風來勢洶洶，大家要做好防颱準備。', situation: '烏雲越來越近，大浪一波一波衝過來，小船趕快回到岸邊。',
        fill: { options: ['對手＿＿＿＿，一開場就連得好幾分。', '這陣小雨輕輕的落下，一點也不＿＿＿＿。'], clue: '提示：哪一句是說氣勢很猛烈？', explain: '第一句用得對：對手一開場就很猛。第二句小雨輕輕的，正好相反。' } },
      { id: 'i-狼吞虎嚥', situationImg: 'id-gobble.png',
        anim: { bg: 'home', a: { kid: ['🧒', 40, 60, 15], food: ['🍚', 60, 62, 12], drop: ['💦', 30, 40, 10] },
          s: [['哥哥打完球回家，肚子好餓。', [['in', 'kid'], ['pop', 'drop']]],
            ['他捧起一大碗飯。', [['pop', 'food']]],
            ['幾口就把飯吃光了。', [['shake', 'kid'], ['out', 'food']]]] },
        idiom: '狼吞虎嚥', char: '狼', meaning: '像狼和老虎吃東西一樣，形容吃得又快又急。', example: '弟弟餓壞了，拿起麵包就狼吞虎嚥。', situation: '哥哥打完球回家肚子好餓，捧起一大碗飯，幾口就吃光了。',
        fill: { options: ['他餓了一整天，看到飯菜就＿＿＿＿。', '奶奶一口一口慢慢吃，細細品嘗，一點也不＿＿＿＿。'], clue: '提示：哪一句是說吃得又快又急？', explain: '第一句用得對：他餓壞了吃得很快。第二句奶奶慢慢吃，正好相反。' } },
      { id: 'i-不堪一擊', situationImg: 'id-weak-castle.png',
        anim: {
          fix: { bg: 'sea', at: { sand: [48, 80], kid: [80, 66] }, s: { 1: [['in', 'kid'], ['in', 'sand'], ['jump', 'kid']], 2: [['in', 'wave'], ['mv', 'wave', [42, 80, 1200]]], 3: [['fall', 'sand'], ['shake', 'kid'], ['mood', 'kid', 'sad']] }, a: { sand: ['🏰', 48, 80, 15], wave: ['🌊', 12, 80, 14], kid: ['🧒', 80, 66, 13] } },
          bg: 'park', a: { sand: ['🏰', 50, 62, 15], wave: ['🌊', 15, 66, 13], kid: ['🧒', 80, 60, 13] },
          s: [['小朋友在沙灘上堆了一座沙堡。', [['in', 'kid'], ['pop', 'sand']]],
            ['一個小浪打過來。', [['in', 'wave'], ['mv', 'wave', 45, 66]]],
            ['沙堡馬上就垮掉了。', [['fall', 'sand'], ['shake', 'kid']]]] },
        idiom: '不堪一擊', char: '堪', meaning: '連一次攻擊都受不了，形容非常脆弱。', example: '紙做的房子不堪一擊，風一吹就倒了。', situation: '小朋友堆的沙堡，一個小浪打過來就馬上垮掉了。',
        fill: { options: ['這支球隊沒有練習，上場後＿＿＿＿，很快就輸了。', '這座橋非常堅固，大颱風也吹不倒，一點也不＿＿＿＿。'], clue: '提示：哪一句是說非常脆弱？', explain: '第一句用得對：球隊很快就輸了。第二句橋很堅固，正好相反。' } },
      { id: 'i-雅俗共賞', situationImg: 'id-everyone-enjoy.png',
        anim: {
          fix: { bg: 'park', a: { p: ['👩', 50, 46, 12], vio: ['🎻', 62, 46, 10], note: ['🎵', 74, 28, 10], old: ['👴', 22, 68, 13], kid: ['🧒', 48, 80, 11], mom: ['👩', 80, 68, 13] }, at: { old: [22, 66], kid: [50, 74], mom: [78, 66] }, s: { 1: [['in', 'p'], ['in', 'vio'], ['in', 'note'], ['bob', 'vio'], ['wig', 'note']], 2: [['in', 'old'], ['in', 'kid'], ['bob', 'old'], ['jump', 'kid'], ['wig', 'vio']], 3: [['in', 'mom'], ['bob', 'mom'], ['wig', 'note']] } },
          bg: 'school', a: { old: ['👴', 25, 60, 13], kid: ['🧒', 50, 62, 12], mom: ['👩', 75, 60, 13] },
          s: [['廣場上有一場音樂表演。', [['in', 'kid']]],
            ['爺爺聽得很開心，小朋友也跟著拍手。', [['in', 'old'], ['bob', 'old'], ['jump', 'kid']]],
            ['不管是誰，都覺得很好聽。', [['in', 'mom'], ['bob', 'mom']]]] },
        idiom: '雅俗共賞', char: '雅', meaning: '不管懂不懂的人，都能欣賞、喜歡。', example: '這部卡通雅俗共賞，大人小孩都愛看。', situation: '廣場的音樂表演，爺爺聽得開心，小朋友也拍手，大家都覺得好聽。',
        fill: { options: ['這本漫畫＿＿＿＿，爸爸和我都看得津津有味。', '這本書太難了，只有專家看得懂，不算＿＿＿＿。'], clue: '提示：哪一句是說大家都能欣賞？', explain: '第一句用得對：爸爸和我都喜歡看。第二句只有專家看得懂，用錯了。' } },
      { id: 'i-挑三揀四', situationImg: 'id-picky-eater.png',
        anim: { bg: 'home', a: { kid: ['🧒', 35, 60, 14], car: ['🥕', 60, 55, 11], egg: ['🥚', 70, 66, 11] },
          s: [['桌上有好多菜。', [['pop', 'car'], ['pop', 'egg']]],
            ['弟弟說不要紅蘿蔔，也不要蛋。', [['in', 'kid'], ['shake', 'kid']]],
            ['這個不吃，那個也不吃。', [['out', 'car'], ['out', 'egg']]]] },
        idiom: '挑三揀四', char: '挑', meaning: '挑來挑去，這個不要那個也不要。', example: '買衣服不要挑三揀四，合身就好。', situation: '桌上有好多菜，弟弟不要紅蘿蔔也不要蛋，這個不吃那個也不吃。',
        fill: { options: ['她買鞋子＿＿＿＿，試了一下午都沒買。', '弟弟什麼菜都吃，從來不＿＿＿＿。'], clue: '提示：哪一句是說挑來挑去？', explain: '第一句用得對：她試了一下午都不滿意。第二句弟弟什麼都吃，正好相反。' } }
    ],
    fix: [
      { id: 'fx-蕩', char: '蕩', wrong: '湯', sentence: '放假時，校園裡很空蕩，一個人也沒有。', options: ['蕩', '湯', '燙'], clue: '這裡是說空空的，想一想，哪一個字的上面是草字頭？', explain: '要改成「蕩」。空空的是「空蕩」；「湯」是喝湯的湯。' },
      { id: 'fx-洪', char: '洪', wrong: '烘', sentence: '大雨過後，河水變成了洪流。', options: ['洪', '烘', '哄'], clue: '這裡是說很大的水，想一想，哪一個字的左邊是三點水？', explain: '要改成「洪」。很大的水流是「洪流」；「烘」是烘乾的烘。' },
      { id: 'fx-蹟', char: '蹟', wrong: '積', sentence: '這座古城有很多歷史遺蹟。', options: ['蹟', '積', '績'], clue: '這裡是說留下來的痕跡，想一想，哪一個字的左邊是足字旁？', explain: '要改成「蹟」。留下來的痕跡是「遺蹟」；「積」是累積的積。' },
      { id: 'fx-誕', char: '誕', wrong: '延', sentence: '今天是哥哥的誕辰紀念日。', options: ['誕', '延', '蜒'], clue: '這裡是說出生的日子，想一想，哪一個字的左邊是言字旁？', explain: '要改成「誕」。出生的日子是「誕辰」；「延」是延長的延。' },
      { id: 'fx-沼', char: '沼', wrong: '招', sentence: '鱷魚躲在泥沼裡。', options: ['沼', '招', '召'], clue: '這裡是說泥濘的水池，想一想，哪一個字的左邊是三點水？', explain: '要改成「沼」。泥濘的水池是「泥沼」；「招」是招手的招。' },
      { id: 'fx-澤', char: '澤', wrong: '擇', sentence: '溼地上的大澤住著很多水鳥。', options: ['澤', '擇', '譯'], clue: '這裡是說水聚集的低地，想一想，哪一個字的左邊是三點水？', explain: '要改成「澤」。水聚集的低地是「澤」；「擇」是選擇的擇。' },
      { id: 'fx-豹', char: '豹', wrong: '約', sentence: '獵豹是跑得最快的動物。', options: ['豹', '約', '釣'], clue: '這裡是說有斑點的大貓，想一想，哪一個字的左邊是豸字旁？', explain: '要改成「豹」。有斑點的大貓是「獵豹」；「約」是約定的約。' },
      { id: 'fx-駭', char: '駭', wrong: '該', sentence: '這部電影的畫面讓人驚駭。', options: ['駭', '該', '孩'], clue: '這裡是說非常害怕，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「駭」。非常害怕是「驚駭」；「該」是應該的該。' },
      { id: 'fx-崇', char: '崇', wrong: '宗', sentence: '這座山又崇高又雄偉。', options: ['崇', '宗', '祟'], clue: '這裡是說很高，想一想，哪一個字的上面是山？', explain: '要改成「崇」。很高是「崇高」；「宗」是祖宗的宗。' },
      { id: 'fx-堪', char: '堪', wrong: '甚', sentence: '這件事的後果真是不堪設想。', options: ['堪', '甚', '勘'], clue: '這裡是說受不了，想一想，哪一個字的左邊是土字旁？', explain: '要改成「堪」。受不了是「不堪」；「甚」是甚至的甚。' },
      { id: 'fx-洶', char: '洶', wrong: '胸', sentence: '河水洶湧的往下游衝去。', options: ['洶', '胸', '兇'], clue: '這裡是說水勢很大，想一想，哪一個字的左邊是三點水？', explain: '要改成「洶」。水勢很大是「洶湧」；「胸」是胸口的胸。' },
      { id: 'fx-狼', char: '狼', wrong: '浪', sentence: '小羊遇到了一隻大野狼。', options: ['狼', '浪', '朗'], clue: '這裡是說像狗的野獸，想一想，哪一個字的左邊是犬字旁？', explain: '要改成「狼」。像狗的野獸是「狼」；「浪」是海浪的浪。' },
      { id: 'fx-雅', char: '雅', wrong: '鴉', sentence: '這間咖啡店布置得很雅緻。', options: ['雅', '鴉', '牙'], clue: '這裡是說美好不俗氣，想一想，哪一個字的右邊是「隹」？', explain: '要改成「雅」。美好不俗氣是「雅緻」；「鴉」是烏鴉的鴉。' },
      { id: 'fx-挑', char: '挑', wrong: '跳', sentence: '我要挑一本喜歡的書。', options: ['挑', '跳', '桃'], clue: '這裡是說選出來，想一想，哪一個字的左邊是提手旁？', explain: '要改成「挑」。選出來是「挑」；「跳」是跳繩的跳。' },
      { id: 'fx-剔', char: '剔', wrong: '踢', sentence: '爺爺用牙籤剔牙。', options: ['剔', '踢', '惕'], clue: '這裡是說把塞住的東西挑出來，想一想，哪一個字的右邊是立刀旁？', explain: '要改成「剔」。把牙縫裡的東西挑出來是「剔牙」；「踢」是踢球的踢。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿亮」是聲音又大又響。', sentence: '他的歌聲很＿亮。', frame: '＿亮', options: ['洪', '烘'], answer: '洪', clue: '提示：這個字的左邊是三點水。', explain: '答案是「洪」；「烘」是烘乾的烘，左邊是火字旁。' },
      { id: 's2', meaning: '「＿乾」是用火或熱風把東西弄乾。', sentence: '媽媽用機器把衣服＿乾。', frame: '＿乾', options: ['烘', '洪'], answer: '烘', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「烘」；「洪」是洪水的洪，左邊是三點水。' },
      { id: 's3', meaning: '「古＿」是古代留下來的建築。', sentence: '我們去參觀古＿。', frame: '古＿', options: ['蹟', '績'], answer: '蹟', clue: '提示：這個字的左邊是足字旁。', explain: '答案是「蹟」；「績」是成績的績，左邊是糸字旁。' },
      { id: 's4', meaning: '「成＿」是考試得到的分數。', sentence: '他努力讀書，成＿進步了。', frame: '成＿', options: ['績', '蹟'], answer: '績', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「績」；「蹟」是古蹟的蹟，左邊是足字旁。' },
      { id: 's5', meaning: '「野＿」是住在野外、像狗的兇猛動物。', sentence: '森林裡有一隻野＿。', frame: '野＿', options: ['狼', '浪'], answer: '狼', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「狼」；「浪」是海浪的浪，左邊是三點水。' },
      { id: 's6', meaning: '「海＿」是海上起伏的水波。', sentence: '海＿一波波打上岸。', frame: '海＿', options: ['浪', '狼'], answer: '浪', clue: '提示：這個字的左邊是三點水。', explain: '答案是「浪」；「狼」是野狼的狼，左邊是犬字旁。' },
      { id: 's7', meaning: '「＿選」是從很多東西裡選出想要的。', sentence: '我在書店＿選了一本書。', frame: '＿選', options: ['挑', '跳'], answer: '挑', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「挑」；「跳」是跳繩的跳，左邊是足字旁。' },
      { id: 's8', meaning: '「＿繩」是一種甩著長繩、雙腳一直離地的運動。', sentence: '下課時，我們一起＿繩。', frame: '＿繩', options: ['跳', '挑'], answer: '跳', clue: '提示：這個字的左邊是足字旁。', explain: '答案是「跳」；「挑」是挑選的挑，左邊是提手旁。' },
      { id: 's9', meaning: '「文＿」是說話舉止有禮貌，不粗俗。', sentence: '她說話很文＿。', frame: '文＿', options: ['雅', '鴉'], answer: '雅', clue: '提示：這個字的右邊是「隹」。', explain: '答案是「雅」；「鴉」是烏鴉的鴉，右邊是「鳥」。' },
      { id: 's10', meaning: '「烏＿」是全身黑色的鳥。', sentence: '樹上停著一隻烏＿。', frame: '烏＿', options: ['鴉', '雅'], answer: '鴉', clue: '提示：這個字的右邊是「鳥」。', explain: '答案是「鴉」；「雅」是優雅的雅，右邊是「隹」。' },
      { id: 's11', meaning: '「池＿」是彎彎曲曲的小水池。', sentence: '池＿裡有幾隻青蛙。', frame: '池＿', options: ['沼', '招'], answer: '沼', clue: '提示：這個字的左邊是三點水。', explain: '答案是「沼」；「招」是招手的招，左邊是提手旁。' },
      { id: 's12', meaning: '「＿手」是揮手叫人過來。', sentence: '老師向我＿手，叫我過去。', frame: '＿手', options: ['招', '沼'], answer: '招', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「招」；「沼」是池沼的沼，左邊是三點水。' }
    ],
    listen: [
      { id: 'l1', text: '非常非常久以前的時代。', answer: 0, options: [{ text: '遠古', img: 'ancient.png' }, { text: '誕生', img: 'birth.png' }, { text: '奇蹟', img: 'miracle.png' }, { text: '靈感', img: 'idea.png' }] },
      { id: 'l2', text: '突然想到的好點子。', answer: 0, options: [{ text: '靈感', img: 'idea.png' }, { text: '吶喊', img: 'shout.png' }, { text: '崇敬', img: 'respect.png' }, { text: '挑剔', img: 'picky.png' }] },
      { id: 'l3', text: '想不到、非常神妙的事情。', answer: 0, options: [{ text: '奇蹟', img: 'miracle.png' }, { text: '洪水', img: 'flood.png' }, { text: '遠古', img: 'ancient.png' }, { text: '難堪', img: 'embarrassed.png' }] },
      { id: 'l4', text: '非常逼真，好像活的一樣。', answer: 0, options: [{ text: '栩栩如生', img: 'lifelike.png' }, { text: '空空蕩蕩', img: 'empty.png' }, { text: '石破天驚', img: 'thunderclap.png' }, { text: '波濤洶湧', img: 'rough-sea.png' }] },
      { id: 'l5', text: '尊重又佩服。', answer: 0, options: [{ text: '崇敬', img: 'respect.png' }, { text: '優雅', img: 'graceful.png' }, { text: '跺腳', img: 'stomp.png' }, { text: '蘆葦', img: 'reeds.png' }] },
      { id: 'l6', text: '覺得很丟臉、不舒服。', answer: 0, options: [{ text: '難堪', img: 'embarrassed.png' }, { text: '挑剔', img: 'picky.png' }, { text: '吶喊', img: 'shout.png' }, { text: '土狼', img: 'coyote.png' }] },
      { id: 'l7', text: '用力往地上踩。', answer: 0, options: [{ text: '跺腳', img: 'stomp.png' }, { text: '誕生', img: 'birth.png' }, { text: '優雅', img: 'graceful.png' }, { text: '美洲豹', img: 'jaguar.png' }] },
      { id: 'l8', text: '嚴格找出缺點。', answer: 0, options: [{ text: '挑剔', img: 'picky.png' }, { text: '崇敬', img: 'respect.png' }, { text: '靈感', img: 'idea.png' }, { text: '沼澤鹿', img: 'swamp-deer.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '疊字', noun: '地方' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的疊字，說說看。',
      /* 短語一：ＡＡＢＢ疊字＋的＋地方（課文的「空空蕩蕩」、「熱熱鬧鬧」） */
      intro: { example: '空空蕩蕩的世界', img: 'ph-empty-world.png',
        parts: [{ text: '空空蕩蕩', role: '疊字' }, { text: '的' }, { text: '世界', role: '地方' }],
        explain: '把兩個字都重複說一次，變成「ＡＡＢＢ」，再加上「的」放在地方前面，讀起來更生動。' },
      pick: [
        { id: 'ph1', img: 'ph-busy-market.png', before: '', join: '的', noun: '夜市', ask: '怎麼樣的夜市', look: '再看看圖片，夜市裡擠滿了人，到處都是叫賣聲。', options: ['熱熱鬧鬧', '安安靜靜', '空空蕩蕩', '乾乾淨淨'], clue: '提示：人很多、很吵。', explain: '答案是「熱熱鬧鬧」，是「熱熱鬧鬧的夜市」。' },
        { id: 'ph2', img: 'ph-quiet-library.png', before: '', join: '的', noun: '圖書館', ask: '怎麼樣的圖書館', look: '再看看圖片，大家都在看書，沒有人說話。', options: ['安安靜靜', '熱熱鬧鬧', '亂七八糟', '空空蕩蕩'], clue: '提示：沒有聲音。', explain: '答案是「安安靜靜」，是「安安靜靜的圖書館」。' },
        { id: 'ph3', img: 'ph-clean-room.png', before: '', join: '的', noun: '教室', ask: '怎麼樣的教室', look: '再看看圖片，地上沒有一點垃圾，桌子都擦得亮亮的。', options: ['乾乾淨淨', '熱熱鬧鬧', '空空蕩蕩', '安安靜靜'], clue: '提示：一點也不髒。', explain: '答案是「乾乾淨淨」，是「乾乾淨淨的教室」。' },
        { id: 'ph4', img: 'ph-empty-field.png', before: '', join: '的', noun: '操場', ask: '怎麼樣的操場', look: '再看看圖片，放學後操場上一個人都沒有。', options: ['空空蕩蕩', '熱熱鬧鬧', '整整齊齊', '乾乾淨淨'], clue: '提示：什麼人都沒有。', explain: '答案是「空空蕩蕩」，是「空空蕩蕩的操場」。' },
        { id: 'ph5', img: 'ph-neat-shelf.png', before: '', join: '的', noun: '書櫃', ask: '怎麼樣的書櫃', look: '再看看圖片，書一本一本排得好好的。', options: ['整整齊齊', '亂亂糟糟', '熱熱鬧鬧', '空空蕩蕩'], clue: '提示：排得很有次序。', explain: '答案是「整整齊齊」，是「整整齊齊的書櫃」。' },
        { id: 'ph6', img: 'ph-pretty-garden.png', before: '', join: '的', noun: '花園', ask: '怎麼樣的花園', look: '再看看圖片，花園裡開滿了五顏六色的花。', options: ['漂漂亮亮', '空空蕩蕩', '安安靜靜', '乾乾淨淨'], clue: '提示：很美、很好看。', explain: '答案是「漂漂亮亮」，是「漂漂亮亮的花園」。' }
      ],
      say: [],
      /* 第二個短語：一Ａ一Ａ＋的＋動作（課文的「一刀一刀刻」、「一點一點的改變」） */
      phrase2: {
        intro: { example: '一點一點的改變', img: 'pq-little-change.png',
          parts: [{ text: '一點一點', role: '慢慢的' }, { text: '的' }, { text: '改變', role: '動作' }],
          explain: '用「一Ａ一Ａ」放在動作前面，表示一次一次、慢慢的做，像課文的「一點一點的改變」。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-climb.png', before: '', join: '的', noun: '爬', ask: '怎麼樣的爬', look: '再看看圖片，登山客一階一階的往山頂前進。', options: ['一步一步', '一口一口', '一筆一筆', '一針一針'], clue: '提示：用腳慢慢走。', explain: '答案是「一步一步」，完整的短語是「一步一步的爬」。' },
          { id: 'p2-pq2', img: 'pq-eat.png', before: '', join: '的', noun: '吃', ask: '怎麼樣的吃', look: '再看看圖片，小妹妹拿著湯匙慢慢的吃飯。', options: ['一口一口', '一步一步', '一頁一頁', '一針一針'], clue: '提示：用嘴巴慢慢吃。', explain: '答案是「一口一口」，完整的短語是「一口一口的吃」。' },
          { id: 'p2-pq3', img: 'pq-write.png', before: '', join: '的', noun: '寫', ask: '怎麼樣的寫', look: '再看看圖片，哥哥拿著毛筆，慢慢的寫書法。', options: ['一筆一筆', '一口一口', '一步一步', '一頁一頁'], clue: '提示：用筆慢慢寫。', explain: '答案是「一筆一筆」，完整的短語是「一筆一筆的寫」。' },
          { id: 'p2-pq4', img: 'pq-sew.png', before: '', join: '的', noun: '縫', ask: '怎麼樣的縫', look: '再看看圖片，奶奶拿著針線，慢慢的縫衣服。', options: ['一針一針', '一筆一筆', '一口一口', '一步一步'], clue: '提示：用針慢慢縫。', explain: '答案是「一針一針」，完整的短語是「一針一針的縫」。' },
          { id: 'p2-pq5', img: 'pq-read.png', before: '', join: '的', noun: '翻', ask: '怎麼樣的翻', look: '再看看圖片，小男孩捧著故事書，慢慢的往後看。', options: ['一頁一頁', '一針一針', '一步一步', '一筆一筆'], clue: '提示：書要怎麼翻？', explain: '答案是「一頁一頁」，完整的短語是「一頁一頁的翻」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-climb.png', parts: ['一步一步', '的', '爬'] },
          { id: 'pq2', img: 'pq-eat.png', parts: ['一口一口', '的', '吃'] },
          { id: 'pq3', img: 'pq-write.png', parts: ['一筆一筆', '的', '寫'] },
          { id: 'pq4', img: 'pq-sew.png', parts: ['一針一針', '的', '縫'] },
          { id: 'pq5', img: 'pq-read.png', parts: ['一頁一頁', '的', '翻'] }
        ]
      },
      words: [
        { word: '感恩', meaning: '記得別人的幫忙，心裡很感謝。', img: 'grateful.png' },
        { word: '創造', meaning: '做出以前沒有的新東西。', img: 'create.png' }
      ],
      choose: [
        { id: 'pw1', word: '感恩', options: ['我們要感恩爸媽每天的照顧。', '我把感恩放進鉛筆盒。'], clue: '提示：想一想，「感恩」是不是心裡很感謝？', explain: '第一句用得對：感謝爸媽的照顧。感恩不能放進鉛筆盒。' },
        { id: 'pw2', word: '創造', options: ['發明家創造了很多新東西。', '我創造了一個噴嚏。'], clue: '提示：想一想，「創造」是不是做出新東西？', explain: '第一句用得對：發明家做出新東西。噴嚏不是創造出來的。' }
      ],
      make: [
        { id: 'pm1', word: '感恩', clue: '提示：想想看，你想感恩誰？為什麼？', model: '我很感恩老師耐心的教我寫字。' },
        { id: 'pm2', word: '創造', clue: '提示：想想看，你想創造什麼東西？', model: '我想創造一臺會幫忙做家事的機器人。' }
      ]
    },
    pattern: [
      { key: 'keshi', id: 'ks', title: '……，可是……', img: 'keshi.png',
        meaning: '前面說出一件事，「可是」後面說出和想的不一樣的結果。',
        examples: ['泥人說話又輕巧又美妙，可是動不動就跌倒受傷。'],
        match: [
          { id: 'pt-ks-m1', img: 'pt-pretty-cake.png', front: '這個蛋糕看起來很漂亮，', options: ['可是吃起來太甜了。', '可是它會飛。', '可是它是一隻貓。'], clue: '提示：漂亮的蛋糕，吃起來和想的不一樣。', explain: '答案是「可是吃起來太甜了」：說出和想的不一樣的結果。' },
          { id: 'pt-ks-m2', img: 'pt-early-bus.png', front: '我很早就出門了，', options: ['可是還是錯過了公車。', '可是公車變成了船。', '可是太陽掉下來了。'], clue: '提示：早出門，結果卻怎麼了？', explain: '答案是「可是還是錯過了公車」：說出和想的不一樣的結果。' },
          { id: 'pt-ks-m3', img: 'pt-big-dog.png', front: '這隻狗長得又高又壯，', options: ['可是膽子非常小。', '可是牠是一隻魚。', '可是牠會開車。'], clue: '提示：高壯的狗，個性卻怎麼樣？', explain: '答案是「可是膽子非常小」：說出和想的不一樣的事。' }
        ],
        conj: [
          { id: 'pt-ks-c1', full: '我想出去玩，可是外面下起了大雨。', img: 'pt-rain-window.png', sentence: '我想出去玩，＿＿外面下起了大雨。', options: ['可是', '因為', '所以'], clue: '提示：想做的事被打斷了，和想的不一樣。', explain: '答案是「可是」：說出和想的不一樣的事。' },
          { id: 'pt-ks-c2', full: '他練習了很多次，可是還是投不進球。', img: 'pt-miss-shot.png', sentence: '他練習了很多次，＿＿還是投不進球。', options: ['可是', '因為', '所以'], clue: '提示：練習很多次，結果和想的不一樣。', explain: '答案是「可是」：說出和想的不一樣的結果。' },
          { id: 'pt-ks-c3', full: '木人說話很輕巧，可是不懂得感恩。', img: 'pt-wood-man.png', sentence: '木人說話很輕巧，＿＿不懂得感恩。', options: ['可是', '因為', '所以'], clue: '提示：說話好聽，卻有讓人失望的地方。', explain: '答案是「可是」：說出讓人失望的事。' }
        ],
        half: [
          { id: 'pt-ks-h1', front: '我很想吃冰淇淋，', clue: '提示：發生了什麼和想的不一樣的事？記得要說「可是」。', model: '可是媽媽說天氣太冷了。' },
          { id: 'pt-ks-h2', front: '這本書的封面很漂亮，', clue: '提示：裡面怎麼樣？記得要說「可是」。', model: '可是內容一點也不有趣。' }
        ],
        whole: [
          { id: 'pt-ks-w1', clue: '提示：先說一件事，再用「可是」說出和想的不一樣的結果。', model: '我很用心準備，可是比賽時還是太緊張了。' }
        ] },
      { key: 'danshi', id: 'ds', title: '……，但是……', img: 'danshi.png',
        meaning: '前面先說一種情形，「但是」後面說出相反的情形。',
        examples: ['這隻小貓很頑皮，但是非常可愛。'],
        match: [
          { id: 'pt-ds-m1', img: 'pt-bitter-medicine.png', front: '藥雖然很苦，', options: ['但是可以治好病。', '但是會變成糖果。', '但是會唱歌。'], clue: '提示：苦苦的藥，有什麼好處？', explain: '答案是「但是可以治好病」：說出相反的情形。' },
          { id: 'pt-ds-m2', img: 'pt-small-house.png', front: '我家很小，', options: ['但是非常溫暖。', '但是會走路。', '但是在月亮上。'], clue: '提示：家很小，有什麼好的地方？', explain: '答案是「但是非常溫暖」：說出相反的情形。' },
          { id: 'pt-ds-m3', img: 'pt-hard-climb.png', front: '爬山很辛苦，', options: ['但是山頂的風景很美。', '但是整座山會跑走。', '但是路邊的石頭會說話。'], clue: '提示：爬山辛苦，有什麼收穫？', explain: '答案是「但是山頂的風景很美」：說出相反的情形。' }
        ],
        conj: [
          { id: 'pt-ds-c1', full: '弟弟年紀很小，但是很懂事。', img: 'pt-helpful-kid.png', sentence: '弟弟年紀很小，＿＿很懂事。', options: ['但是', '因為', '所以'], clue: '提示：年紀小，卻有相反的表現。', explain: '答案是「但是」：說出相反的情形。' },
          { id: 'pt-ds-c2', full: '今天天氣很冷，但是大家都很有精神。', img: 'pt-cold-run.png', sentence: '今天天氣很冷，＿＿大家都很有精神。', options: ['但是', '因為', '所以'], clue: '提示：天氣冷，大家卻怎麼樣？', explain: '答案是「但是」：說出相反的情形。' },
          { id: 'pt-ds-c3', full: '這條路很遠，但是風景非常漂亮。', img: 'pt-long-road.png', sentence: '這條路很遠，＿＿風景非常漂亮。', options: ['但是', '因為', '所以'], clue: '提示：路遠，卻有好的地方。', explain: '答案是「但是」：說出相反的情形。' }
        ],
        half: [
          { id: 'pt-ds-h1', front: '這次考試很難，', clue: '提示：說出相反的好結果。記得要說「但是」。', model: '但是我還是考了八十分。' },
          { id: 'pt-ds-h2', front: '我的腳踏車很舊了，', clue: '提示：說出相反的好地方。記得要說「但是」。', model: '但是騎起來還是很順。' }
        ],
        whole: [
          { id: 'pt-ds-w1', clue: '提示：先說一種情形，再用「但是」說出相反的情形。', model: '這件衣服有點舊，但是穿起來很舒服。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文裡的「安安靜靜」、「空空蕩蕩」、「孤孤單單」、「熱熱鬧鬧」。',
          show: { sentence: '小鳥在樹上嘰嘰喳喳的唱歌。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '森林裡靜悄悄的。', answer: true, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '有疊字：「悄悄」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '森林裡很安靜。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '沒有疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['大神的世界又黑又暗，孤孤單單。', '大神的世界又黑又暗。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「孤孤單單」是疊字。' },
            { id: 'rh-re-p2', options: ['小狗高高興興的跑過來。', '小狗跑過來。'], clue: '提示：哪一句多了重複的字？', explain: '「高高興興」是疊字。' },
            { id: 'rh-re-p3', options: ['天上飄著白白的雲。', '天上有雲。', '雲飄走了。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「白白」是疊字。' },
            { id: 'rh-re-p4', options: ['小河彎彎曲曲的流過村莊。', '小河流過村莊。', '村莊旁有小河。'], clue: '提示：哪一句有重複的字？', explain: '「彎彎曲曲」是疊字。' },
            { id: 'rh-re-p5', options: ['夜市裡熱熱鬧鬧，擠滿了人。', '夜市裡有很多人。', '我去逛夜市。', '夜市在晚上開。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「熱熱鬧鬧」是疊字。' },
            { id: 'rh-re-p6', options: ['妹妹輕輕的把門關上。', '妹妹把門關上。', '門關起來了。', '妹妹回家了。'], clue: '提示：哪一句多了重複的字？', explain: '「輕輕」是疊字。' }
          ] },
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說大神的喊聲「如石破天驚」，把喊聲比成石頭破裂、天空震驚的聲音。',
          show: { sentence: '大神的聲音像打雷一樣響亮。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '玉米田像一片金黃色的大海。', answer: true, clue: '提示：找找看，句子裡有沒有「像」？有沒有把玉米田比成別的東西？', explain: '是譬喻：把玉米田比成大海。' },
            { id: 'rh-si-y2', sentence: '玉米田很大。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把玉米田比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['泥人軟軟的，像一塊黏土。', '泥人是泥土做的。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「泥人軟軟的，像一塊黏土」是譬喻。' },
            { id: 'rh-si-p2', options: ['美洲豹跑得好像一陣風。', '美洲豹跑得很快。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「美洲豹跑得好像一陣風」是譬喻。' },
            { id: 'rh-si-p3', options: ['鼓聲如同打雷一樣震撼。', '鼓聲很大。', '有人在打鼓。'], clue: '提示：哪一句有「如同」？', explain: '「鼓聲如同打雷一樣震撼」是譬喻。' },
            { id: 'rh-si-p4', options: ['鸚鵡的羽毛彷彿一道彩虹。', '鸚鵡有很多顏色。', '鸚鵡會說話。'], clue: '提示：哪一句有「彷彿」？', explain: '「鸚鵡的羽毛彷彿一道彩虹」是譬喻。' },
            { id: 'rh-si-p5', options: ['大浪像一座會移動的高山。', '大浪很高。', '海上有浪。', '我在看海。'], clue: '提示：哪一句有「像」？它把大浪比成什麼？', explain: '「大浪像一座會移動的高山」是譬喻。' },
            { id: 'rh-si-p6', options: ['蘆葦在風中好像在跳舞的女孩。', '蘆葦長在河邊。', '蘆葦很高。', '風吹過來了。'], clue: '提示：哪一句有「好像」？', explain: '「蘆葦在風中好像在跳舞的女孩」是譬喻。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '小嬰兒的臉胖嘟嘟的。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '答案是「疊字」：「嘟嘟」是重複的字。' },
        { id: 'rh2', sentence: '我們開開心心的去郊遊。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '答案是「疊字」：「開開心心」是重複的字。' },
        { id: 'rh3', sentence: '玉米麵團像金子一樣閃閃發亮。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把玉米麵團比成金子。' },
        { id: 'rh4', sentence: '雷聲好像巨人在天上敲鼓。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「好像」？', explain: '答案是「譬喻」：把雷聲比成巨人敲鼓。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W10 = d; }
})(this);

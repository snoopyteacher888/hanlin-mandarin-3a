/* 六下（康軒）第 9 課〈成為人生的開拓者〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['網球選手盧彥勳和畢業生', '作者和阿嬤', '哥倫布', '童軍團的朋友'], paras: [1, 12], why: '這是網球選手盧彥勳寫給畢業生的一封信。' },
      { id: 'wh-shi', key: '事', options: ['分享奮鬥故事，送上「三識三力」', '教大家打網球', '介紹歐洲美食', '說明怎麼搭飛機'], paras: [2, 12], why: '作者用自己打網球的故事，告訴畢業生「三識三力」。' },
      { id: 'wh-time', key: '時', options: ['從五歲到成為職業選手以後', '只有一個晚上', '只有暑假', '過年的時候'], paras: [4, 11], why: '從五歲接觸網球，寫到十四歲出國、受傷，再到設立學院。' },
      { id: 'wh-di', key: '地', options: ['司令臺、歐洲機場、德國復健中心', '菜園', '海邊沙灘', '夜市'], paras: [4, 10], why: '作者在司令臺練球，在歐洲機場迷路，在德國做復健。' },
      { id: 'wh-wu', key: '物', options: ['網球、球拍、護照', '戒指、辮子', '帳篷、睡袋', '紅豆羊羹'], paras: [4, 7], why: '文章寫到打網球的球拍，還有在機場交出的護照。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['作者受傷後，是一直擔心以後，還是先做好每天的復健？', '專心做好眼前的事，會有什麼結果？'], why: '作者遇到挫折時，專心做好自己能掌握的事，一點一滴進步，離目標就越來越近。' },
      qj: { think: ['帆讓船借著風前進，槳要靠人用力划。', '作者把勇氣比成帆，把奮鬥比成槳，是什麼意思？'], why: '人生像划船，要有勇氣像帆一樣揚起，也要努力奮鬥像划槳一樣，才能往前開拓。' }
    },
    talkChoices: {
      k1: { good: ['我最需要加強辨識，因為我遇到事情常常不知道該怎麼選。', '我最需要加強學識，因為我英文還不太好，想多學一點。'], bad: ['認識、學識、辨識這三個都有一個「識」字，寫起來有點難。', '我覺得作者很厲害，因為他打網球打了很久，還贏過很多比賽。'], why: '題目要選一個、說原因。「都有一個「識」字」沒有選哪一個；「作者很厲害」沒有說自己要加強什麼。' },
      k2: { good: ['我上臺說話會緊張，我就在家對著鏡子練習很多次。', '我數學考不好，我每天多做兩題，慢慢進步了。'], bad: ['每個人都會遇到困難，像是考試和比賽等等。', '我遇過很難的數學題，看了很久，心裡覺得好煩喔。'], why: '題目要說遇到的困難、怎麼面對。「每個人都會」沒有說自己的事；「好煩喔」沒有說怎麼面對。' }
    },
    hanzi: [
      { id: 'h-恭', combo: { layout: 'tb', parts: [['共', 's', ''], ['㣺', 'm', '心']] }, char: '恭', zhuyin: 'ㄍㄨㄥ', radical: '心', strokes: 10, words: ['恭喜', '恭敬'], say: '恭，恭敬的恭', cloze: '＿敬', img: 'congrats.png', options: ['恭', '共', '供', '拱'], clue: '這個字的上面是「共」，下面是心的變形。', explain: '答案是「恭」；「共」的下面沒有心，「供」的左邊是人字旁，「拱」的左邊是提手旁。', parts: ['共', '㣺'], story: '下面是心，上面的「共」念起來有點像這個字。心裡很有禮貌、很尊敬別人，就是「恭敬」。', sentence: '學生恭敬的向老師鞠躬。', build: { layout: 'tb', show: ['共', '？'], answer: '㣺', options: ['㣺', '口', '木', '女'], clue: '想一想：有禮貌、尊敬別人是從哪裡來的？下面放這個部件。' } },
      { id: 'h-份', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['分', 's', '']] }, char: '份', zhuyin: 'ㄈㄣˋ', radical: '人', strokes: 6, words: ['一份', '月份'], say: '份，月份的份', cloze: '月＿', img: 'a-share.png', options: ['份', '分', '紛', '粉'], clue: '這個字的左邊是人字旁，右邊是「分」。', explain: '答案是「份」；「分」的左邊沒有東西，「紛」的左邊是糸字旁，「粉」的左邊是米字旁。', parts: ['亻', '分'], story: '左邊是人，右邊是「分」，也念起來像這個字。把東西分給每個人，每人拿到一「份」。', sentence: '一年裡，七月份是暑假。', build: { layout: 'lr', show: ['？', '分'], answer: '亻', options: ['亻', '糸', '米', '木'], clue: '想一想：東西分給誰？左邊放這個部首。' } },
      { id: 'h-荊', combo: { layout: 'tb', parts: [['艹', 'm', '草木'], ['刑', 's', '']] }, char: '荊', zhuyin: 'ㄐㄧㄥ', radical: '艸', strokes: 10, words: ['荊棘', '紫荊'], say: '荊，紫荊的荊', cloze: '紫＿', img: 'thorns.png', options: ['荊', '刑', '型', '形'], clue: '這個字的上面是草字頭，下面是「刑」。', explain: '答案是「荊」；「刑」的上面沒有草，「型」的下面是土，「形」的右邊是三撇。', parts: ['艹', '刑'], story: '上面是草木，下面的「刑」念起來有點像這個字。一種長得很密的小樹，就是「荊」。', sentence: '香港的區旗上有一朵紫荊花。', build: { layout: 'tb', show: ['？', '刑'], answer: '艹', options: ['艹', '土', '⺮', '雨'], clue: '想一想：這是一種植物，上面放什麼部首？' } },
      { id: 'h-棘', combo: { type: '會意字', pict: '兩個「朿」並排，「朿」就是樹上的尖刺。很多刺長在一起，就是這個字。' }, char: '棘', zhuyin: 'ㄐㄧˊ', radical: '木', strokes: 12, words: ['荊棘', '棘手'], say: '棘，棘手的棘', cloze: '＿手', img: 'thorns.png', options: ['棘', '棗', '刺', '辣'], clue: '這個字是兩個「朿」左右並排。', explain: '答案是「棘」；「棗」是兩個朿上下疊，「刺」的右邊是立刀旁，「辣」的左邊是「辛」。', parts: ['朿', '朿'], story: '兩個長著尖刺的小樹並排在一起，碰到就會被刺到，就是「棘」。事情很難處理，就叫「棘手」。', sentence: '這個問題很棘手，大家想了好久。' },
      { id: 'h-俗', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['谷', 's', '']] }, char: '俗', zhuyin: 'ㄙㄨˊ', radical: '人', strokes: 9, words: ['俗話', '風俗'], say: '俗，風俗的俗', cloze: '風＿', img: 'saying.png', options: ['俗', '浴', '裕', '欲'], clue: '這個字的左邊是人字旁，右邊是「谷」。', explain: '答案是「俗」；「浴」的左邊是三點水，「裕」的左邊是衣字旁，「欲」的右邊是「欠」。', parts: ['亻', '谷'], story: '左邊是人，右邊的「谷」念起來有點像這個字。一個地方的人一直以來的生活習慣，就是「風俗」。', sentence: '過年貼春聯是我們的風俗。', build: { layout: 'lr', show: ['？', '谷'], answer: '亻', options: ['亻', '氵', '衤', '口'], clue: '想一想：生活習慣是誰的？左邊放這個部首。' } },
      { id: 'h-窘', combo: { layout: 'tb', parts: [['穴', 'm', '洞穴'], ['君', 's', '']] }, char: '窘', zhuyin: 'ㄐㄩㄥˇ', radical: '穴', strokes: 12, words: ['窘境', '窘迫'], say: '窘，窘迫的窘', cloze: '＿迫', img: 'awkward.png', options: ['窘', '君', '群', '裙'], clue: '這個字的上面是穴字頭，下面是「君」。', explain: '答案是「窘」；「君」的上面沒有穴，「群」的右邊是「羊」，「裙」的左邊是衣字旁。', parts: ['穴', '君'], story: '上面是窄窄的洞穴，下面的「君」念起來有點像這個字。被困在小洞裡，進退兩難，就是「窘」。', sentence: '他忘了帶錢，在店裡顯得很窘迫。', build: { layout: 'tb', show: ['？', '君'], answer: '穴', options: ['穴', '宀', '羊', '衤'], clue: '想一想：被困住的窄窄地方，上面放什麼部首？' } },
      { id: 'h-溝', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['冓', 's', '']] }, char: '溝', zhuyin: 'ㄍㄡ', radical: '水', strokes: 13, words: ['溝通', '水溝'], say: '溝，水溝的溝', cloze: '水＿', img: 'talk-together.png', options: ['溝', '構', '購', '講'], clue: '這個字的左邊是三點水，右邊是「冓」。', explain: '答案是「溝」；「構」的左邊是木字旁，「購」的左邊是貝字旁，「講」的左邊是言字旁。', parts: ['氵', '冓'], story: '左邊是水，右邊的「冓」念起來像這個字。讓水流過的通道，就是「溝」；讓想法流通，就是「溝通」。', sentence: '大雨過後，水溝裡的水滿出來了。', build: { layout: 'lr', show: ['？', '冓'], answer: '氵', options: ['氵', '木', '貝', '言'], clue: '想一想：溝裡流的是什麼？左邊放這個部首。' } },
      { id: 'h-闖', combo: { type: '形聲字', pict: '外面是「門」，裡面是「馬」。一匹馬從門裡猛衝出來，就是這個字。' }, char: '闖', zhuyin: 'ㄔㄨㄤˇ', radical: '門', strokes: 18, words: ['勇闖', '闖紅燈'], say: '闖，闖紅燈的闖', cloze: '＿紅燈', img: 'charge-in.png', options: ['闖', '閃', '問', '聞'], clue: '這個字的外面是「門」，裡面是「馬」。', explain: '答案是「闖」；「閃」的裡面是人，「問」的裡面是口，「聞」的裡面是耳。', parts: ['門', '馬'], story: '馬從門裡猛衝出來，誰也擋不住，就是「闖」。', sentence: '過馬路千萬不可以闖紅燈。' },
      { id: 'h-涯', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['厓', 's', '']] }, char: '涯', zhuyin: 'ㄧㄚˊ', radical: '水', strokes: 11, words: ['生涯', '天涯'], say: '涯，天涯的涯', cloze: '天＿', img: 'career.png', options: ['涯', '崖', '厓', '佳'], clue: '這個字的左邊是三點水，右邊是「厓」。', explain: '答案是「涯」；「崖」的上面是山字頭，「厓」的左邊沒有水，「佳」的左邊是人字旁。', parts: ['氵', '厓'], story: '左邊是水，右邊的「厓」念起來像這個字。水的盡頭、很遠的邊邊，就是「涯」。', sentence: '好朋友搬到天涯海角，我還是會想念他。', build: { layout: 'lr', show: ['？', '厓'], answer: '氵', options: ['氵', '山', '亻', '土'], clue: '想一想：本來是說哪裡的邊邊？左邊放這個部首。' } },
      { id: 'h-曙', combo: { layout: 'lr', parts: [['日', 'm', '太陽'], ['署', 's', '']] }, char: '曙', zhuyin: 'ㄕㄨˇ', radical: '日', strokes: 18, words: ['曙光', '曙色'], say: '曙，曙色的曙', cloze: '＿色', img: 'dawn.png', options: ['曙', '署', '薯', '暑'], clue: '這個字的左邊是日字旁，右邊是「署」。', explain: '答案是「曙」；「署」的左邊沒有日，「薯」的上面是草字頭，「暑」的上面是日。', parts: ['日', '署'], story: '左邊是太陽，右邊的「署」念起來像這個字。太陽剛要出來、天快亮了，就是「曙」。', sentence: '天邊露出淡淡的曙色。', build: { layout: 'lr', show: ['？', '署'], answer: '日', options: ['日', '艹', '目', '月'], clue: '想一想：天亮時出來的是什麼？左邊放這個部首。' } },
      { id: 'h-帆', combo: { layout: 'lr', parts: [['巾', 'm', '布'], ['凡', 's', '']] }, char: '帆', zhuyin: 'ㄈㄢ', radical: '巾', strokes: 6, words: ['帆', '帆船'], say: '帆，帆船的帆', cloze: '＿船', img: 'sail.png', options: ['帆', '凡', '汎', '帕'], clue: '這個字的左邊是巾字旁，右邊是「凡」。', explain: '答案是「帆」；「凡」的左邊沒有東西，「汎」的左邊是三點水，「帕」的右邊是「白」。', parts: ['巾', '凡'], story: '左邊是布，右邊的「凡」念起來像這個字。掛在船上讓風吹的大布，就是「帆」。', sentence: '海面上有好多白色的帆船。', build: { layout: 'lr', show: ['？', '凡'], answer: '巾', options: ['巾', '氵', '木', '舟'], clue: '想一想：帆是用什麼做的？左邊放這個部首。' } },
      { id: 'h-槳', combo: { layout: 'tb', parts: [['將', 's', ''], ['木', 'm', '木頭']] }, char: '槳', zhuyin: 'ㄐㄧㄤˇ', radical: '木', strokes: 15, words: ['槳', '船槳'], say: '槳，船槳的槳', cloze: '船＿', img: 'oar.png', options: ['槳', '漿', '獎', '蔣'], clue: '這個字的上面是「將」，下面是木。', explain: '答案是「槳」；「漿」的下面是水，「獎」的下面是「大」，「蔣」的上面是草字頭。', parts: ['將', '木'], story: '下面是木頭，上面的「將」念起來像這個字。用木頭做成、划船用的長板子，就是「槳」。', sentence: '爸爸用力划動船槳。', build: { layout: 'tb', show: ['將', '？'], answer: '木', options: ['木', '水', '大', '艹'], clue: '想一想：划船的長板子用什麼做？下面放這個部首。' } },
      { id: 'h-宿', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['佰', 's', '']] }, char: '宿', zhuyin: 'ㄙㄨˋ', radical: '宀', strokes: 11, words: ['寄宿', '宿舍'], say: '宿，宿舍的宿', cloze: '＿舍', img: 'homestay.png', options: ['宿', '縮', '佰', '宮'], clue: '這個字的上面是寶蓋頭，下面是「佰」。', explain: '答案是「宿」；「縮」的左邊是糸字旁，「佰」的上面沒有寶蓋頭，「宮」的下面是兩個口。', parts: ['宀', '亻', '百'], story: '上面是屋頂，下面有一個人。人在屋子裡過夜，就是「宿」。', sentence: '哥哥上大學後住在學校宿舍。', build: { layout: 'tb', show: ['？', '佰'], answer: '宀', options: ['宀', '糸', '穴', '艹'], clue: '想一想：過夜要在什麼下面？上面放這個部首。' } },
      { id: 'h-燥', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['喿', 's', '']] }, char: '燥', zhuyin: 'ㄗㄠˋ', radical: '火', strokes: 17, words: ['枯燥', '乾燥'], say: '燥，乾燥的燥', cloze: '乾＿', img: 'boring.png', options: ['燥', '躁', '澡', '操'], clue: '這個字的左邊是火字旁，右邊是「喿」。', explain: '答案是「燥」；「躁」的左邊是足字旁，「澡」的左邊是三點水，「操」的左邊是提手旁。', parts: ['火', '喿'], story: '左邊是火，右邊的「喿」念起來有點像這個字。被火烤得沒有水分，就是「乾燥」。', sentence: '冬天的空氣很乾燥，要多喝水。', build: { layout: 'lr', show: ['？', '喿'], answer: '火', options: ['火', '𧾷', '氵', '扌'], clue: '想一想：什麼會把水分烤乾？左邊放這個部首。' } },
      { id: 'h-頸', combo: { layout: 'lr', parts: [['巠', 's', ''], ['頁', 'm', '頭']] }, char: '頸', zhuyin: 'ㄐㄧㄥˇ', radical: '頁', strokes: 16, words: ['瓶頸', '頸部'], say: '頸，頸部的頸', cloze: '＿部', img: 'stuck.png', options: ['頸', '勁', '經', '徑'], clue: '這個字的左邊是「巠」，右邊是「頁」。', explain: '答案是「頸」；「勁」的右邊是「力」，「經」的左邊是糸字旁，「徑」的左邊是雙人旁。', parts: ['巠', '頁'], story: '右邊的「頁」是頭，左邊的「巠」念起來像這個字。連著頭的那一段，就是「頸」。', sentence: '長頸鹿的頸部好長。', build: { layout: 'lr', show: ['巠', '？'], answer: '頁', options: ['頁', '力', '糸', '彳'], clue: '想一想：脖子連著什麼？右邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-恭喜', cloze: true, clozeOptions: ['恭喜', '抱歉', '再見', '謝謝'], word: '恭喜', meaning: '祝賀別人有好事。', example: '表哥考上大學，我們都向他說＿＿。', img: 'congrats.png', options: ['恭喜', '大滿貫', '窘境', '家常便飯'] },
      { id: 'v-大滿貫', cloze: true, clozeOptions: ['大滿貫', '游泳池', '菜市場', '停車場'], word: '大滿貫', meaning: '一年中最重要的四場網球公開賽。', example: '她夢想有一天能站上＿＿＿的球場。', img: 'grand-slam.png', options: ['大滿貫', '征戰', '毫無頭緒', '棄權'] },
      { id: 'v-征戰', cloze: true, clozeOptions: ['征戰', '睡覺', '逛街', '躲藏'], word: '征戰', meaning: '到很遠的地方去比賽或打仗。', example: '選手們到世界各地＿＿。', img: 'compete-abroad.png', options: ['征戰', '荊棘', '溝通', '枯燥'] },
      { id: 'v-荊棘', cloze: true, clozeOptions: ['荊棘', '花朵', '沙子', '棉花'], word: '荊棘', meaning: '有刺的小樹，比喻困難和阻礙。', example: '山路上長滿了＿＿，很難走。', img: 'thorns.png', options: ['荊棘', '俗話', '一份', '曙光'] },
      { id: 'v-俗話', cloze: true, clozeOptions: ['俗話', '歌詞', '笑話', '謎語'], word: '俗話', meaning: '大家常說、流傳下來的句子。', example: '＿＿說：「熟能生巧。」', img: 'saying.png', options: ['俗話', '硬著頭皮', '勇闖', '瓶頸'] },
      { id: 'v-硬著頭皮', cloze: true, clozeOptions: ['硬著頭皮', '開開心心', '輕輕鬆鬆', '高高興興'], word: '硬著頭皮', meaning: '明知很難，還是勉強去做。', example: '我很怕上臺，但還是＿＿＿＿上去表演。', img: 'brave-try.png', options: ['硬著頭皮', '寄宿', '生涯', '帆'] },
      { id: 'v-寄宿', cloze: true, clozeOptions: ['寄宿', '搬走', '逃走', '打掃'], word: '寄宿', meaning: '暫時住在別人那裡。', example: '暑假時，表姊＿＿在我們家。', img: 'homestay.png', options: ['寄宿', '窘境', '家常便飯', '槳'] },
      { id: 'v-窘境', cloze: true, clozeOptions: ['窘境', '美夢', '好運', '假期'], word: '窘境', meaning: '很為難、不知道怎麼辦的情況。', example: '他忘了帶錢包，陷入付不出錢的＿＿。', img: 'awkward.png', options: ['窘境', '毫無頭緒', '棄權', '恭喜'] },
      { id: 'v-毫無頭緒', cloze: true, clozeOptions: ['毫無頭緒', '一清二楚', '恍然大悟', '胸有成竹'], word: '毫無頭緒', meaning: '一點也找不到方向。', example: '這道謎題太難了，大家都＿＿＿＿。', img: 'confused.png', options: ['毫無頭緒', '溝通', '枯燥', '大滿貫'] },
      { id: 'v-溝通', cloze: true, clozeOptions: ['溝通', '打架', '生氣', '躲開'], word: '溝通', meaning: '互相交換想法，讓彼此了解。', example: '吵架時，要好好＿＿，才能和好。', img: 'talk-together.png', options: ['溝通', '一份', '曙光', '征戰'] },
      { id: 'v-一份', cloze: true, clozeOptions: ['一份', '一隻', '一條', '一朵'], word: '一份', meaning: '計算東西的單位，也能用來說心意或力量。', example: '我送給媽媽＿＿生日禮物。', img: 'a-share.png', options: ['一份', '勇闖', '瓶頸', '荊棘'] },
      { id: 'v-勇闖', cloze: true, clozeOptions: ['勇闖', '逃離', '害怕', '躲進'], word: '勇闖', meaning: '不怕危險，大膽衝進去。', example: '探險隊＿＿神祕的叢林。', img: 'charge-in.png', options: ['勇闖', '生涯', '帆', '俗話'] },
      { id: 'v-生涯', cloze: true, clozeOptions: ['生涯', '玩具', '點心', '天氣'], word: '生涯', meaning: '一個人做某件事的整段時光。', example: '爺爺的教書＿＿長達四十年。', img: 'career.png', options: ['生涯', '家常便飯', '槳', '硬著頭皮'] },
      { id: 'v-家常便飯', cloze: true, clozeOptions: ['家常便飯', '難得一見', '千載難逢', '前所未有'], word: '家常便飯', meaning: '很普通、天天都會遇到的事。', example: '對消防員來說，半夜出勤是＿＿＿＿。', img: 'everyday.png', options: ['家常便飯', '棄權', '恭喜', '寄宿'] },
      { id: 'v-棄權', cloze: true, clozeOptions: ['棄權', '贏得', '參加', '報名'], word: '棄權', meaning: '自己決定退出、不再比賽。', example: '他發燒了，只好＿＿這場比賽。', img: 'give-up-match.png', options: ['棄權', '枯燥', '大滿貫', '窘境'] },
      { id: 'v-枯燥', cloze: true, clozeOptions: ['枯燥', '有趣', '好玩', '刺激'], word: '枯燥', meaning: '單調、沒有變化、不有趣。', example: '一直抄寫同一個字，真是＿＿。', img: 'boring.png', options: ['枯燥', '曙光', '征戰', '毫無頭緒'] },
      { id: 'v-曙光', cloze: true, clozeOptions: ['曙光', '烏雲', '月亮', '路燈'], word: '曙光', meaning: '天剛亮時的第一道太陽，比喻希望出現。', example: '經過一整夜，東方露出了＿＿。', img: 'dawn.png', options: ['曙光', '瓶頸', '荊棘', '溝通'] },
      { id: 'v-瓶頸', cloze: true, clozeOptions: ['瓶頸', '好運', '假期', '禮物'], word: '瓶頸', meaning: '卡住、很難再進步的時候。', example: '他練琴遇到＿＿，怎麼練都沒進步。', img: 'stuck.png', options: ['瓶頸', '帆', '俗話', '一份'] },
      { id: 'v-帆', cloze: true, clozeOptions: ['帆', '輪', '翅', '門'], word: '帆', meaning: '掛在船上、讓風推動船前進的布。', example: '風一吹，船上的＿就鼓了起來。', img: 'sail.png', options: ['帆', '槳', '硬著頭皮', '勇闖'] },
      { id: 'v-槳', cloze: true, clozeOptions: ['槳', '筆', '傘', '鞋'], word: '槳', meaning: '划船用的長板子。', example: '他用力划＿，小船慢慢前進。', img: 'oar.png', options: ['槳', '恭喜', '寄宿', '生涯'] }
    ],
    charwords: [
      { id: 'cw-恭', char: '恭', img: 'cw-bow-teacher.png', charMeaning: '有禮貌、尊敬。', word: '恭敬', meaning: '很有禮貌、尊敬別人。', example: '學生＿＿的向老師鞠躬。', options: ['恭敬', '月份', '窘迫', '帆船'] },
      { id: 'cw-份', char: '份', img: 'cw-calendar.png', charMeaning: '分出來的一部分。', word: '月份', meaning: '一年裡的某一個月。', example: '一年裡，七＿＿是暑假。', options: ['月份', '紫荊', '水溝', '船槳'] },
      { id: 'cw-荊', char: '荊', img: 'cw-bauhinia.png', charMeaning: '一種有刺的小樹。', word: '紫荊', meaning: '一種開紫紅色花的樹。', example: '路邊的＿＿花開得好漂亮。', options: ['紫荊', '棘手', '闖紅燈', '宿舍'] },
      { id: 'cw-棘', char: '棘', img: 'cw-hard-problem.png', charMeaning: '有刺，很難碰。', word: '棘手', meaning: '事情很難處理。', example: '這個問題很＿＿，大家想了好久。', options: ['棘手', '風俗', '天涯', '乾燥'] },
      { id: 'cw-俗', char: '俗', img: 'cw-spring-couplet.png', charMeaning: '大家的習慣。', word: '風俗', meaning: '一個地方長久以來的習慣。', example: '過年貼春聯是我們的＿＿。', options: ['風俗', '窘迫', '曙色', '頸部'] },
      { id: 'cw-窘', char: '窘', img: 'cw-no-money.png', charMeaning: '為難、尷尬。', word: '窘迫', meaning: '很為難、不知道怎麼辦。', example: '他忘了帶錢，在店裡顯得很＿＿。', options: ['窘迫', '水溝', '帆船', '恭敬'] },
      { id: 'cw-溝', char: '溝', img: 'cw-ditch.png', charMeaning: '讓水流過的通道。', word: '水溝', meaning: '路邊讓水流走的小渠道。', example: '大雨過後，＿＿裡的水滿出來了。', options: ['水溝', '闖紅燈', '船槳', '月份'] },
      { id: 'cw-闖', char: '闖', img: 'cw-red-light.png', charMeaning: '猛衝進去。', word: '闖紅燈', meaning: '紅燈時還硬要過馬路。', example: '過馬路千萬不可以＿＿＿。', options: ['闖紅燈', '天涯', '宿舍', '紫荊'] },
      { id: 'cw-涯', char: '涯', img: 'cw-far-away.png', charMeaning: '邊邊、盡頭。', word: '天涯', meaning: '天的邊邊，很遠的地方。', example: '好朋友搬到＿＿海角，我還是會想念他。', options: ['天涯', '曙色', '乾燥', '棘手'] },
      { id: 'cw-曙', char: '曙', img: 'cw-morning-sky.png', charMeaning: '天剛亮。', word: '曙色', meaning: '天剛亮時的天色。', example: '天邊露出淡淡的＿＿。', options: ['曙色', '帆船', '頸部', '風俗'] },
      { id: 'cw-帆', char: '帆', img: 'cw-sailboats.png', charMeaning: '船上的大布。', word: '帆船', meaning: '掛著帆、靠風前進的船。', example: '海面上有好多白色的＿＿。', options: ['帆船', '船槳', '恭敬', '窘迫'] },
      { id: 'cw-槳', char: '槳', img: 'cw-rowing.png', charMeaning: '划船的板子。', word: '船槳', meaning: '划船用的長板子。', example: '爸爸用力划動＿＿。', options: ['船槳', '宿舍', '月份', '水溝'] },
      { id: 'cw-宿', char: '宿', img: 'cw-dorm.png', charMeaning: '過夜、住。', word: '宿舍', meaning: '學校或公司給人住的房子。', example: '哥哥上大學後住在學校＿＿。', options: ['宿舍', '乾燥', '紫荊', '闖紅燈'] },
      { id: 'cw-燥', char: '燥', img: 'cw-dry-air.png', charMeaning: '沒有水分。', word: '乾燥', meaning: '沒有水分，乾乾的。', example: '冬天的空氣很＿＿，要多喝水。', options: ['乾燥', '頸部', '棘手', '天涯'] },
      { id: 'cw-頸', char: '頸', img: 'cw-giraffe.png', charMeaning: '脖子。', word: '頸部', meaning: '脖子那一段。', example: '長頸鹿的＿＿好長。', options: ['頸部', '恭敬', '風俗', '曙色'] }
    ],
    idioms: [
      { id: 'i-負荊請罪', situationImg: 'id-say-sorry.png',
        anim: { bg: 'home', a: { a: ['🧒', 25, 62, 13], b: ['👦', 75, 62, 13], gift: ['🎁', 40, 50, 10], heart: ['💗', 50, 35, 10] },
          s: [['小明不小心弄壞了朋友的玩具。', [['in', 'a'], ['in', 'b'], ['shake', 'b']]],
            ['他帶著禮物，到朋友家低頭道歉。', [['pop', 'gift'], ['mv', 'a', 50, 62], ['bow', 'a']]],
            ['朋友原諒了他，兩人又和好了。', [['pop', 'heart'], ['jump', 'b']]]] },
        idiom: '負荊請罪', char: '荊', meaning: '主動向別人認錯、道歉，請求原諒。', example: '弟弟打破花瓶後，馬上負荊請罪，向媽媽道歉。', situation: '小明弄壞了朋友的玩具，帶著禮物到朋友家低頭道歉，兩人又和好了。',
        fill: { options: ['他知道自己說錯話，主動＿＿＿＿，向同學道歉。', '他做錯事還怪別人，一點也沒有＿＿＿＿的樣子。'], clue: '提示：哪一句是說主動認錯、道歉？', explain: '第一句用得對：他主動道歉。第二句還怪別人，正好相反。' } },
      { id: 'i-披荊斬棘', situationImg: 'id-jungle-path.png',
        anim: {
          fix: { a: { k2: ['👧', 7, 62, 12] }, s: { 2: [['shake', 'tree'], ['out', 'tree'], ['mv', 'kid', [55, 62, 1200]], ['mv', 'k2', [40, 62, 1200]]], 3: [['pop', 'flag'], ['mv', 'kid', [76, 62, 1200]], ['mv', 'k2', [60, 62, 1200]]] } },
          bg: 'farm', a: { kid: ['🧑', 20, 62, 14], tree: ['🌵', 55, 62, 14], flag: ['🚩', 85, 50, 12] },
          s: [['探險隊要穿過一片長滿刺的樹林。', [['in', 'kid'], ['pop', 'tree']]],
            ['他們一邊砍開刺藤，一邊往前走。', [['shake', 'tree'], ['out', 'tree'], ['mv', 'kid', 55, 62]]],
            ['終於走出一條路，到達目的地。', [['pop', 'flag'], ['mv', 'kid', 80, 62], ['jump', 'kid']]]] },
        idiom: '披荊斬棘', char: '棘', meaning: '砍開路上的刺藤往前走，比喻克服困難、開創新路。', example: '前人披荊斬棘，才開出這條山路。', situation: '探險隊遇到長滿刺的樹林，一邊砍開刺藤一邊前進，終於走出一條路。',
        fill: { options: ['創業的路很辛苦，他＿＿＿＿，終於開了自己的店。', '他遇到一點小困難就回家睡覺，根本沒有＿＿＿＿。'], clue: '提示：哪一句是說克服困難往前走？', explain: '第一句用得對：他克服困難開了店。第二句遇到困難就放棄，正好相反。' } },
      { id: 'i-入境隨俗', situationImg: 'id-local-custom.png',
        anim: { bg: 'room', a: { kid: ['🧒', 30, 62, 14], shoe: ['👟', 50, 75, 10], bowl: ['🍚', 70, 55, 10] },
          s: [['小明到日本朋友家作客。', [['in', 'kid']]],
            ['他學朋友一樣，進門先脫鞋。', [['pop', 'shoe'], ['mv', 'shoe', 20, 80]]],
            ['吃飯前也跟著說「我開動了」。', [['pop', 'bowl'], ['bow', 'kid']]]] },
        idiom: '入境隨俗', char: '俗', meaning: '到了一個新地方，就照著當地的習慣去做。', example: '到泰國旅行時，我們入境隨俗，也學當地人雙手合十打招呼。', situation: '小明到日本朋友家作客，學朋友進門脫鞋，吃飯前也說「我開動了」。',
        fill: { options: ['到國外旅行要＿＿＿＿，尊重當地的習慣。', '他到別人家還是穿著鞋子亂跑，一點也不＿＿＿＿。'], clue: '提示：哪一句是說照著當地的習慣做？', explain: '第一句用得對：尊重當地習慣。第二句不管別人的習慣，正好相反。' } },
      { id: 'i-走南闖北', situationImg: 'id-traveler.png',
        anim: {
          fix: { s: { 1: [['in', 'u'], ['in', 'man'], ['bob', 'u']], 3: [['in', 'map'], ['mv', 'u', [52, 60, 1200]], ['mv', 'man', [64, 78, 1200]]] }, a: { u: ['👨', 20, 60, 14] }, at: { man: [33, 78] } },
          bg: 'sky', a: { man: ['🧳', 20, 62, 13], plane: ['✈️', 30, 30, 12], map: ['🗺️', 75, 55, 12] },
          s: [['叔叔是一位攝影師。', [['in', 'man']]],
            ['他坐飛機到過好多國家。', [['pop', 'plane'], ['mv', 'plane', 80, 25]]],
            ['南方、北方，到處都有他的腳印。', [['pop', 'map'], ['mv', 'man', 75, 62]]]] },
        idiom: '走南闖北', char: '闖', meaning: '到過很多地方，見過很多世面。', example: '爺爺年輕時走南闖北，有好多說不完的故事。', situation: '攝影師叔叔坐飛機到過好多國家，南方、北方到處都有他的腳印。',
        fill: { options: ['他當了二十年貨車司機，＿＿＿＿，認識好多地方。', '她一輩子都住在小村子裡，從沒出過遠門，不曾＿＿＿＿。'], clue: '提示：哪一句是說到過很多地方？', explain: '第一句用得對：司機到過很多地方。第二句從沒出過遠門，正好相反。' } },
      { id: 'i-一帆風順', situationImg: 'id-smooth-sail.png',
        anim: { bg: 'sea', a: { boat: ['⛵', 20, 60, 15], sun: ['☀️', 80, 22, 12], wind: ['💨', 10, 50, 10] },
          s: [['一艘帆船出海了。', [['in', 'boat'], ['pop', 'sun']]],
            ['風從後面吹來，把帆吹得鼓鼓的。', [['pop', 'wind'], ['wig', 'boat']]],
            ['帆船順順利利的開到對岸。', [['mv', 'boat', 80, 60]]]] },
        idiom: '一帆風順', char: '帆', meaning: '比喻事情進行得非常順利。', example: '祝你新學期一帆風順，天天開心。', situation: '帆船出海，風從後面吹，把帆吹得鼓鼓的，順順利利的開到對岸。',
        fill: { options: ['表演前，大家祝我＿＿＿＿。', '他一路上不是迷路就是爆胎，旅行一點也不＿＿＿＿。'], clue: '提示：哪一句是說非常順利？', explain: '第一句用得對：祝表演順利。第二句一路出狀況，正好相反。' } },
      { id: 'i-風餐露宿', situationImg: 'id-camp-out.png',
        anim: {
          fix: { a: { k2: ['👩', 14, 65, 13], k3: ['👦', 80, 66, 13] }, s: { 2: [['pop', 'fire'], ['shake', 'man'], ['shake', 'k2'], ['shake', 'k3']] } },
          bg: 'night', a: { man: ['🧑', 30, 65, 14], moon: ['🌙', 80, 20, 12], fire: ['🔥', 55, 72, 11] },
          s: [['登山隊在山上走了好多天。', [['in', 'man']]],
            ['他們在風中吃乾糧，生火取暖。', [['pop', 'fire'], ['shake', 'man']]],
            ['晚上就躺在星空下睡覺。', [['pop', 'moon'], ['bow', 'man']]]] },
        idiom: '風餐露宿', char: '宿', meaning: '在風裡吃飯、在野外睡覺，形容旅途很辛苦。', example: '為了拍到黑熊，攝影師在山上風餐露宿好幾天。', situation: '登山隊在山上走了好多天，在風中吃乾糧，晚上就躺在星空下睡覺。',
        fill: { options: ['探險家在沙漠裡＿＿＿＿，吃了很多苦。', '他住在五星級飯店，每天吃大餐，一點也不＿＿＿＿。'], clue: '提示：哪一句是說旅途很辛苦？', explain: '第一句用得對：探險家在沙漠很辛苦。第二句住飯店吃大餐，正好相反。' } }
    ],
    fix: [
      { id: 'fx-恭', char: '恭', wrong: '共', sentence: '我們恭敬的向長輩鞠躬。', options: ['恭', '共', '供'], clue: '這裡是說有禮貌、尊敬，想一想，哪一個字的下面有心？', explain: '要改成「恭」。尊敬是「恭敬」；「共」是共同的共。' },
      { id: 'fx-份', char: '份', wrong: '紛', sentence: '這份作業明天要交。', options: ['份', '紛', '粉'], clue: '這裡是說計算作業的單位，想一想，哪一個字的左邊是人字旁？', explain: '要改成「份」。計算作業的單位是「份」；「紛」是紛紛的紛。' },
      { id: 'fx-荊', char: '荊', wrong: '刑', sentence: '路邊開滿了紫荊花。', options: ['荊', '刑', '型'], clue: '這裡是說一種樹，想一想，哪一個字的上面是草字頭？', explain: '要改成「荊」。一種開紫紅色花的樹是「紫荊」；「刑」是刑罰的刑。' },
      { id: 'fx-棘', char: '棘', wrong: '棗', sentence: '這件事很棘手，要慢慢處理。', options: ['棘', '棗', '刺'], clue: '這裡是說很難處理，想一想，哪一個字是兩個「朿」左右並排？', explain: '要改成「棘」。很難處理是「棘手」；「棗」是紅棗的棗。' },
      { id: 'fx-俗', char: '俗', wrong: '浴', sentence: '每個地方都有不同的習俗。', options: ['俗', '浴', '裕'], clue: '這裡是說生活習慣，想一想，哪一個字的左邊是人字旁？', explain: '要改成「俗」。生活習慣是「習俗」；「浴」是浴室的浴。' },
      { id: 'fx-窘', char: '窘', wrong: '群', sentence: '他上臺忘詞，表情好窘。', options: ['窘', '群', '君'], clue: '這裡是說很尷尬，想一想，哪一個字的上面是穴字頭？', explain: '要改成「窘」。很尷尬是「窘」；「群」是一群的群。' },
      { id: 'fx-溝', char: '溝', wrong: '講', sentence: '小狗不小心掉進水溝裡。', options: ['溝', '講', '構'], clue: '這裡是說讓水流的渠道，想一想，哪一個字的左邊是三點水？', explain: '要改成「溝」。讓水流的渠道是「水溝」；「講」是講話的講。' },
      { id: 'fx-闖', char: '闖', wrong: '閃', sentence: '一隻小貓突然闖進教室。', options: ['闖', '閃', '問'], clue: '這裡是說突然衝進來，想一想，哪一個字的門裡面是馬？', explain: '要改成「闖」。突然衝進來是「闖進」；「閃」是閃電的閃。' },
      { id: 'fx-涯', char: '涯', wrong: '崖', sentence: '我的學習生涯才剛開始。', options: ['涯', '崖', '佳'], clue: '這裡是說一段人生，想一想，哪一個字的左邊是三點水？', explain: '要改成「涯」。一段人生是「生涯」；「崖」是山崖的崖。' },
      { id: 'fx-曙', char: '曙', wrong: '暑', sentence: '黑夜過去，曙光出現了。', options: ['曙', '暑', '署'], clue: '這裡是說天剛亮的光，想一想，哪一個字的左邊是日字旁？', explain: '要改成「曙」。天剛亮的光是「曙光」；「暑」是暑假的暑。' },
      { id: 'fx-帆', char: '帆', wrong: '凡', sentence: '小船揚起白帆出海了。', options: ['帆', '凡', '帕'], clue: '這裡是說船上的大布，想一想，哪一個字的左邊是巾字旁？', explain: '要改成「帆」。船上的大布是「帆」；「凡」是平凡的凡。' },
      { id: 'fx-槳', char: '槳', wrong: '獎', sentence: '我們拿起木槳一起划船。', options: ['槳', '獎', '漿'], clue: '這裡是說划船的板子，想一想，哪一個字的下面是木？', explain: '要改成「槳」。划船的板子是「槳」；「獎」是獎狀的獎。' },
      { id: 'fx-宿', char: '宿', wrong: '縮', sentence: '畢業旅行我們住了一晚的民宿。', options: ['宿', '縮', '宮'], clue: '這裡是說住的地方，想一想，哪一個字的上面是寶蓋頭？', explain: '要改成「宿」。給旅客住的房子是「民宿」；「縮」是縮小的縮。' },
      { id: 'fx-燥', char: '燥', wrong: '澡', sentence: '天氣太乾燥，嘴唇都裂開了。', options: ['燥', '澡', '躁'], clue: '這裡是說沒有水分，想一想，哪一個字的左邊是火字旁？', explain: '要改成「燥」。沒有水分是「乾燥」；「澡」是洗澡的澡。' },
      { id: 'fx-頸', char: '頸', wrong: '經', sentence: '天氣冷，記得圍好頸子。', options: ['頸', '經', '勁'], clue: '這裡是說脖子，想一想，哪一個字的右邊是「頁」？', explain: '要改成「頸」。脖子是「頸子」；「經」是經過的經。' }
    ],
    similar: [
      { id: 's1', meaning: '「風＿」是一個地方長久以來的習慣。', sentence: '端午節划龍舟是一種風＿。', frame: '風＿', options: ['俗', '浴'], answer: '俗', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「俗」；「浴」是浴室的浴，左邊是三點水。' },
      { id: 's2', meaning: '「＿室」是洗澡的房間。', sentence: '我在＿室裡洗澡。', frame: '＿室', options: ['浴', '俗'], answer: '浴', clue: '提示：這個字的左邊是三點水。', explain: '答案是「浴」；「俗」是風俗的俗，左邊是人字旁。' },
      { id: 's3', meaning: '「水＿」是路邊讓水流走的渠道。', sentence: '落葉把水＿塞住了。', frame: '水＿', options: ['溝', '講'], answer: '溝', clue: '提示：這個字的左邊是三點水。', explain: '答案是「溝」；「講」是講話的講，左邊是言字旁。' },
      { id: 's4', meaning: '「＿話」是開口說話。', sentence: '上課時不要隨便＿話。', frame: '＿話', options: ['講', '溝'], answer: '講', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「講」；「溝」是水溝的溝，左邊是三點水。' },
      { id: 's5', meaning: '「＿紅燈」是紅燈時硬要過馬路。', sentence: '那輛機車＿紅燈，好危險。', frame: '＿紅燈', options: ['闖', '閃'], answer: '闖', clue: '提示：這個字的門裡面是馬。', explain: '答案是「闖」；「閃」是閃電的閃，門裡面是人。' },
      { id: 's6', meaning: '「＿電」是天空中忽然出現的亮光。', sentence: '天空打了一道＿電。', frame: '＿電', options: ['閃', '闖'], answer: '閃', clue: '提示：這個字的門裡面是人。', explain: '答案是「閃」；「闖」是闖紅燈的闖，門裡面是馬。' },
      { id: 's7', meaning: '「＿光」是天剛亮時的光。', sentence: '早上五點，天邊出現了＿光。', frame: '＿光', options: ['曙', '暑'], answer: '曙', clue: '提示：這個字的左邊是日字旁。', explain: '答案是「曙」；「暑」是暑假的暑，上面是日。' },
      { id: 's8', meaning: '「＿假」是夏天的長假。', sentence: '＿假時，我們去海邊玩。', frame: '＿假', options: ['暑', '曙'], answer: '暑', clue: '提示：這個字的上面是日。', explain: '答案是「暑」；「曙」是曙光的曙，左邊是日字旁。' },
      { id: 's9', meaning: '「乾＿」是沒有水分。', sentence: '沙漠的空氣很乾＿。', frame: '乾＿', options: ['燥', '澡'], answer: '燥', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燥」；「澡」是洗澡的澡，左邊是三點水。' },
      { id: 's10', meaning: '「洗＿」是用水把身體洗乾淨。', sentence: '運動完要趕快洗＿。', frame: '洗＿', options: ['澡', '燥'], answer: '澡', clue: '提示：這個字的左邊是三點水。', explain: '答案是「澡」；「燥」是乾燥的燥，左邊是火字旁。' },
      { id: 's11', meaning: '「船＿」是划船用的長板子。', sentence: '我們拿著船＿用力划。', frame: '船＿', options: ['槳', '獎'], answer: '槳', clue: '提示：這個字的下面是木。', explain: '答案是「槳」；「獎」是獎狀的獎，下面是「大」。' },
      { id: 's12', meaning: '「＿狀」是表揚好表現的紙。', sentence: '她得到一張作文比賽的＿狀。', frame: '＿狀', options: ['獎', '槳'], answer: '獎', clue: '提示：這個字的下面是「大」。', explain: '答案是「獎」；「槳」是船槳的槳，下面是木。' }
    ],
    listen: [
      { id: 'l1', text: '祝賀別人有好事。', answer: 0, options: [{ text: '恭喜', img: 'congrats.png' }, { text: '溝通', img: 'talk-together.png' }, { text: '棄權', img: 'give-up-match.png' }, { text: '曙光', img: 'dawn.png' }] },
      { id: 'l2', text: '有刺的小樹，比喻困難和阻礙。', answer: 0, options: [{ text: '荊棘', img: 'thorns.png' }, { text: '帆', img: 'sail.png' }, { text: '槳', img: 'oar.png' }, { text: '一份', img: 'a-share.png' }] },
      { id: 'l3', text: '很為難、不知道怎麼辦的情況。', answer: 0, options: [{ text: '窘境', img: 'awkward.png' }, { text: '恭喜', img: 'congrats.png' }, { text: '寄宿', img: 'homestay.png' }, { text: '生涯', img: 'career.png' }] },
      { id: 'l4', text: '互相交換想法，讓彼此了解。', answer: 0, options: [{ text: '溝通', img: 'talk-together.png' }, { text: '征戰', img: 'compete-abroad.png' }, { text: '勇闖', img: 'charge-in.png' }, { text: '枯燥', img: 'boring.png' }] },
      { id: 'l5', text: '單調、沒有變化、不有趣。', answer: 0, options: [{ text: '枯燥', img: 'boring.png' }, { text: '瓶頸', img: 'stuck.png' }, { text: '俗話', img: 'saying.png' }, { text: '荊棘', img: 'thorns.png' }] },
      { id: 'l6', text: '天剛亮時的第一道太陽，比喻希望出現。', answer: 0, options: [{ text: '曙光', img: 'dawn.png' }, { text: '大滿貫', img: 'grand-slam.png' }, { text: '窘境', img: 'awkward.png' }, { text: '帆', img: 'sail.png' }] },
      { id: 'l7', text: '卡住、很難再進步的時候。', answer: 0, options: [{ text: '瓶頸', img: 'stuck.png' }, { text: '曙光', img: 'dawn.png' }, { text: '溝通', img: 'talk-together.png' }, { text: '恭喜', img: 'congrats.png' }] },
      { id: 'l8', text: '自己決定退出、不再比賽。', answer: 0, options: [{ text: '棄權', img: 'give-up-match.png' }, { text: '勇闖', img: 'charge-in.png' }, { text: '征戰', img: 'compete-abroad.png' }, { text: '寄宿', img: 'homestay.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：ＡＡＢＢ（課文的「大大小小」） */
      intro: { example: '大大小小的挑戰', img: 'ph-big-small.png',
        parts: [{ text: '大大小小', role: '樣子' }, { text: '的挑戰', role: '東西' }],
        explain: '用「ＡＡＢＢ」的詞說出東西的樣子，念起來有節奏，也讓人感覺數量很多。' },
      pick: [
        { id: 'ph1', img: 'ph-big-small.png', before: '比賽中有', join: '', noun: '的挑戰', ask: '挑戰是什麼樣子', look: '再看看圖片，選手面前有好幾個大小不同的關卡。', options: ['大大小小', '乾乾淨淨', '安安靜靜', '漂漂亮亮'], clue: '提示：有大的，也有小的。', explain: '答案是「大大小小」，是「大大小小的挑戰」。' },
        { id: 'ph2', img: 'ph-busy-street.png', before: '車站裡都是', join: '', noun: '的旅客', ask: '旅客是什麼樣子', look: '再看看圖片，人們有的進站、有的出站。', options: ['來來往往', '安安靜靜', '乾乾淨淨', '大大小小'], clue: '提示：有人來，也有人走。', explain: '答案是「來來往往」，是「來來往往的旅客」。' },
        { id: 'ph3', img: 'ph-clean-room.png', before: '打掃完，教室變得', join: '', noun: '的', ask: '教室是什麼樣子', look: '再看看圖片，地板亮晶晶，一點灰塵也沒有。', options: ['乾乾淨淨', '來來往往', '大大小小', '開開心心'], clue: '提示：一點灰塵也沒有。', explain: '答案是「乾乾淨淨」，是「教室變得乾乾淨淨的」。' },
        { id: 'ph4', img: 'ph-happy-trip.png', before: '我們', join: '', noun: '的出門郊遊', ask: '我們怎麼出門', look: '再看看圖片，一家人揹著背包，笑得好開心。', options: ['開開心心', '安安靜靜', '乾乾淨淨', '來來往往'], clue: '提示：大家都笑得很開心。', explain: '答案是「開開心心」，是「開開心心的出門郊遊」。' },
        { id: 'ph5', img: 'ph-quiet-read.png', before: '圖書館裡，大家', join: '', noun: '的看書', ask: '大家怎麼看書', look: '再看看圖片，大家低著頭看書，沒有人說話。', options: ['安安靜靜', '開開心心', '來來往往', '大大小小'], clue: '提示：沒有人發出聲音。', explain: '答案是「安安靜靜」，是「安安靜靜的看書」。' },
        { id: 'ph6', img: 'ph-pretty-dress.png', before: '妹妹穿上', join: '', noun: '的新衣服', ask: '新衣服是什麼樣子', look: '再看看圖片，妹妹穿著花裙子轉圈圈，好美。', options: ['漂漂亮亮', '大大小小', '安安靜靜', '來來往往'], clue: '提示：衣服很好看。', explain: '答案是「漂漂亮亮」，是「漂漂亮亮的新衣服」。' }
      ],
      say: [],
      /* 第二個短語：越Ａ越Ｂ（課文的「越走越遠」） */
      phrase2: {
        intro: { example: '越走越遠', img: 'pq-walk-far.png',
          parts: [{ text: '越走', role: '一直做' }, { text: '越遠', role: '跟著變化' }],
          explain: '用「越Ａ越Ｂ」表示一件事一直做下去，另一個情形也跟著一直變化。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-walk-far.png', before: '只要一直往前，路就能', join: '', noun: '', ask: '路會怎麼樣', look: '再看看圖片，一個人沿著長長的路往前走，背影越來越小。', options: ['越走越遠', '越長越高', '越跑越快', '越下越大'], clue: '提示：一直走，離起點越來越遠。', explain: '答案是「越走越遠」，完整的句子是「只要一直往前，路就能越走越遠」。' },
          { id: 'p2-pq2', img: 'pq-grow-tall.png', before: '院子裡的小樹', join: '', noun: '了', ask: '小樹怎麼了', look: '再看看圖片，小樹一年比一年高。', options: ['越長越高', '越走越遠', '越下越大', '越吹越大'], clue: '提示：樹一直長，一直變高。', explain: '答案是「越長越高」，完整的句子是「院子裡的小樹越長越高了」。' },
          { id: 'p2-pq3', img: 'pq-run-fast.png', before: '快到終點時，他', join: '', noun: '', ask: '他怎麼跑', look: '再看看圖片，選手衝向終點，速度一直加快。', options: ['越跑越快', '越長越高', '越走越遠', '越吹越大'], clue: '提示：跑步的速度一直加快。', explain: '答案是「越跑越快」，完整的句子是「快到終點時，他越跑越快」。' },
          { id: 'p2-pq4', img: 'pq-heavy-rain.png', before: '窗外的雨', join: '', noun: '，我們只好待在家', ask: '雨怎麼了', look: '再看看圖片，雨滴越來越密，地上都是水。', options: ['越下越大', '越跑越快', '越長越高', '越走越遠'], clue: '提示：雨一直下，一直變大。', explain: '答案是「越下越大」，完整的句子是「窗外的雨越下越大，我們只好待在家」。' },
          { id: 'p2-pq5', img: 'pq-balloon.png', before: '氣球', join: '', noun: '，砰的一聲破了', ask: '氣球怎麼了', look: '再看看圖片，小孩一直吹，氣球一直變大。', options: ['越吹越大', '越下越大', '越跑越快', '越長越高'], clue: '提示：一直吹，一直變大。', explain: '答案是「越吹越大」，完整的句子是「氣球越吹越大，砰的一聲破了」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-walk-far.png', parts: ['越走', '越遠'] },
          { id: 'pq2', img: 'pq-grow-tall.png', parts: ['越長', '越高'] },
          { id: 'pq3', img: 'pq-run-fast.png', parts: ['越跑', '越快'] },
          { id: 'pq4', img: 'pq-heavy-rain.png', parts: ['越下', '越大'] },
          { id: 'pq5', img: 'pq-balloon.png', parts: ['越吹', '越大'] }
        ]
      },
      words: [
        { word: '硬著頭皮', meaning: '明知很難，還是勉強去做。', img: 'brave-try.png' },
        { word: '毫無頭緒', meaning: '一點也找不到方向。', img: 'confused.png' }
      ],
      choose: [
        { id: 'pw1', word: '硬著頭皮', options: ['我很怕打針，還是硬著頭皮讓護士阿姨打了。', '我硬著頭皮吃了最喜歡的冰淇淋。'], clue: '提示：想一想，「硬著頭皮」是不是不想做、很難，卻還是去做？', explain: '第一句用得對：怕打針還是去打。吃最喜歡的冰淇淋不需要勉強。' },
        { id: 'pw2', word: '毫無頭緒', options: ['鑰匙不見了，我找了半天還是毫無頭緒。', '他毫無頭緒的把答案全部寫對了。'], clue: '提示：想一想，「毫無頭緒」是不是一點方向也沒有？', explain: '第一句用得對：怎麼找都找不到方向。全部寫對表示很清楚，說不通。' }
      ],
      make: [
        { id: 'pm1', word: '硬著頭皮', clue: '提示：想想看，有什麼事你不敢做，但還是去做了？', model: '我很怕黑，還是硬著頭皮自己去關燈。' },
        { id: 'pm2', word: '毫無頭緒', clue: '提示：想想看，有什麼事讓你一點方向也沒有？', model: '第一次做科展，我對題目毫無頭緒。' }
      ]
    },
    pattern: [
      { key: 'bujinye', id: 'bj', title: '不僅……，也……', img: 'bujinye.png',
        meaning: '用「不僅」先說一件事，再用「也」說另一件同樣成立的事。',
        examples: ['網球不僅讓作者找到夢想，也讓他看到更大的世界。'],
        match: [
          { id: 'pt-bj-m1', img: 'pt-good-dog.png', front: '我家的小狗不僅很可愛，', options: ['也很聽話。', '也是小狗。', '也很不僅。'], clue: '提示：小狗還有什麼優點？', explain: '答案是「也很聽話」：再說另一個優點。' },
          { id: 'pt-bj-m2', img: 'pt-exercise-happy.png', front: '運動不僅讓身體健康，', options: ['也讓心情變好。', '也是一種運動。', '也很像是身體。'], clue: '提示：運動還有什麼好處？', explain: '答案是「也讓心情變好」：再說另一個好處。' },
          { id: 'pt-bj-m3', img: 'pt-read-write.png', front: '多看書不僅能學到知識，', options: ['也能讓作文寫得更好。', '也是一本厚厚的大書。', '也變得很有知識一樣。'], clue: '提示：多看書還有什麼好處？', explain: '答案是「也能讓作文寫得更好」：再說另一個好處。' }
        ],
        conj: [
          { id: 'pt-bj-c1', full: '姊姊不僅會彈琴，也會跳舞。', img: 'pt-sister-talent.png', sentence: '姊姊＿＿會彈琴，＿會跳舞。', options: ['不僅……也……', '……，因此……', '雖然……但是……'], clue: '提示：先說一件事，再說另一件同樣成立的事。數數看有幾個空格。', explain: '答案是「不僅……也……」：姊姊會彈琴，也會跳舞。' },
          { id: 'pt-bj-c2', full: '這家餐廳不僅好吃，也很便宜。', img: 'pt-cheap-tasty.png', sentence: '這家餐廳＿＿好吃，＿很便宜。', options: ['不僅……也……', '……，因此……', '雖然……但是……'], clue: '提示：先說一個優點，再說另一個優點。數數看有幾個空格。', explain: '答案是「不僅……也……」：好吃，也便宜。' },
          { id: 'pt-bj-c3', full: '他不僅幫我撿起書，也陪我走回教室。', img: 'pt-helpful-friend.png', sentence: '他＿＿幫我撿起書，＿陪我走回教室。', options: ['不僅……也……', '……，因此……', '雖然……但是……'], clue: '提示：他做了兩件好事。數數看有幾個空格。', explain: '答案是「不僅……也……」：他幫我撿書，也陪我走。' }
        ],
        half: [
          { id: 'pt-bj-h1', front: '這座公園不僅很大，', clue: '提示：公園還有什麼特色？記得要說「也」。', model: '也有很多好玩的設施。' },
          { id: 'pt-bj-h2', front: '學英文不僅可以和外國人說話，', clue: '提示：學英文還有什麼好處？記得要說「也」。', model: '也能看懂更多書。' }
        ],
        whole: [
          { id: 'pt-bj-w1', clue: '提示：先用「不僅」說一件事，再用「也」說另一件事。', model: '小華不僅跑得快，也跳得高。' }
        ] },
      { key: 'yinci', id: 'yc', title: '……，因此……', img: 'yinci.png',
        meaning: '前面先說原因，「因此」後面說因為這樣才有的結果。',
        examples: ['作者發現英文很重要，因此更認真的學習。'],
        match: [
          { id: 'pt-yc-m1', img: 'pt-puddle.png', front: '昨晚下了一整夜大雨，', options: ['因此操場積了好多水。', '因此這就是一場大雨。', '因此操場很像是昨晚。'], clue: '提示：下了一整夜雨，結果怎麼樣？', explain: '答案是「因此操場積了好多水」：說出結果。' },
          { id: 'pt-yc-m2', img: 'pt-shoot-hoop.png', front: '小明每天練習投籃，', options: ['因此投得越來越準。', '因此那是一顆籃球。', '因此很像每天一樣。'], clue: '提示：每天練習，結果怎麼樣？', explain: '答案是「因此投得越來越準」：說出結果。' },
          { id: 'pt-yc-m3', img: 'pt-hungry-class.png', front: '弟弟沒吃早餐，', options: ['因此上課時肚子咕咕叫。', '因此那是一頓早餐食物。', '因此很像我弟弟的樣子。'], clue: '提示：沒吃早餐，結果怎麼樣？', explain: '答案是「因此上課時肚子咕咕叫」：說出結果。' }
        ],
        conj: [
          { id: 'pt-yc-c1', full: '路上塞車，因此我上學遲到了。', img: 'pt-traffic-jam.png', sentence: '路上塞車，＿＿我上學遲到了。', options: ['……，因此……', '不僅……也……', '雖然……但是……'], clue: '提示：前面是原因，後面是結果。數數看有幾個空格。', explain: '答案是「……，因此……」：塞車是原因，遲到是結果。' },
          { id: 'pt-yc-c2', full: '天氣變冷了，因此媽媽幫我加了外套。', img: 'pt-add-coat.png', sentence: '天氣變冷了，＿＿媽媽幫我加了外套。', options: ['……，因此……', '不僅……也……', '雖然……但是……'], clue: '提示：前面是原因，後面是結果。數數看有幾個空格。', explain: '答案是「……，因此……」：變冷是原因，加外套是結果。' },
          { id: 'pt-yc-c3', full: '她說話很有禮貌，因此大家都喜歡她。', img: 'pt-polite-girl.png', sentence: '她說話很有禮貌，＿＿大家都喜歡她。', options: ['……，因此……', '不僅……也……', '雖然……但是……'], clue: '提示：前面是原因，後面是結果。數數看有幾個空格。', explain: '答案是「……，因此……」：有禮貌是原因，大家喜歡她是結果。' }
        ],
        half: [
          { id: 'pt-yc-h1', front: '我昨天很早就睡了，', clue: '提示：早睡的結果是什麼？記得要說「因此」。', model: '因此今天精神很好。' },
          { id: 'pt-yc-h2', front: '這條路正在施工，', clue: '提示：路在施工，結果要怎麼辦？記得要說「因此」。', model: '因此我們要繞道走。' }
        ],
        whole: [
          { id: 'pt-yc-w1', clue: '提示：先說原因，再用「因此」說結果。', model: '小樹每天都有人澆水，因此長得又高又壯。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇或思考，有時候自己再說出答案。', example: '課文問畢業生「你認識自己嗎？」讓讀者先停下來想一想，再接著聽作者的故事。',
          show: { sentence: '你知道冠軍是怎麼練成的嗎？答案就是每天不放棄。' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你最喜歡什麼運動呢？', answer: true, clue: '提示：這句話有沒有用問句引起思考？', explain: '是設問：用問句讓人想一想。' },
            { id: 'rh-qu-y2', sentence: '我最喜歡打網球。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['你有沒有想過十年後的自己？', '十年後我二十二歲。'], clue: '提示：哪一句是在問問題，讓人想一想？', explain: '「你有沒有想過十年後的自己？」是設問。' },
            { id: 'rh-qu-p2', options: ['跌倒了怎麼辦？爬起來再走就好。', '我跌倒了。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p3', options: ['你準備好迎接國中生活了嗎？', '我要上國中了。', '國中很大。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「你準備好迎接國中生活了嗎？」是設問。' },
            { id: 'rh-qu-p4', options: ['什麼是真正的勇敢？就是害怕也不放棄。', '他很勇敢。', '我不怕黑。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p5', options: ['誰是你最想感謝的人？是一直陪著我的老師。', '老師很辛苦。', '我要畢業了。', '教室很乾淨。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p6', options: ['你相信努力會有回報嗎？', '他很努力。', '我得了第一名。', '比賽結束了。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「你相信努力會有回報嗎？」是設問。' }
          ] },
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文把困難比成長滿刺的小路，把勇氣比成船上的帆，讓看不見的道理變得好懂。',
          show: { sentence: '人生就像一場長長的比賽。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '畢業典禮好像一扇通往新世界的門。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把畢業典禮比成別的東西？', explain: '是譬喻：把畢業典禮比成一扇門。' },
            { id: 'rh-si-y2', sentence: '畢業典禮在禮堂舉行。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把畢業典禮比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['網球像一顆小小的黃色太陽。', '網球是黃色的。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「網球像一顆小小的黃色太陽」是譬喻。' },
            { id: 'rh-si-p2', options: ['老師好像一盞為我們照路的燈。', '老師在上課。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「老師好像一盞照路的燈」是譬喻。' },
            { id: 'rh-si-p3', options: ['同學的鼓勵如同一陣溫暖的春風。', '同學鼓勵我。', '春天到了。'], clue: '提示：哪一句有「如同」？', explain: '「鼓勵如同一陣溫暖的春風」是譬喻。' },
            { id: 'rh-si-p4', options: ['考試前的教室彷彿一座安靜的圖書館。', '教室很安靜。', '明天要考試。'], clue: '提示：哪一句有「彷彿」？', explain: '「教室彷彿一座安靜的圖書館」是譬喻。' },
            { id: 'rh-si-p5', options: ['他的笑聲像一串清脆的鈴鐺。', '他笑得很大聲。', '他很開心。', '大家都在笑。'], clue: '提示：哪一句有「像」？它把笑聲比成什麼？', explain: '「笑聲像一串清脆的鈴鐺」是譬喻。' },
            { id: 'rh-si-p6', options: ['夢想好像夜空中最亮的星星。', '我有一個夢想。', '晚上有星星。', '星星很亮。'], clue: '提示：哪一句有「好像」？', explain: '「夢想好像最亮的星星」是譬喻。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '你知道長大後想做什麼嗎？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想一想？', explain: '答案是「設問」：用問句引起思考。' },
        { id: 'rh2', sentence: '為什麼要多運動？因為身體會更健康。', answer: '設問', clue: '提示：這句話是不是先問問題，再說答案？', explain: '答案是「設問」：先問再自己回答。' },
        { id: 'rh3', sentence: '球拍像我最好的朋友，一直陪著我。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把球拍比成好朋友。' },
        { id: 'rh4', sentence: '那段日子如同一條長長的黑隧道。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「如同」？', explain: '答案是「譬喻」：把日子比成隧道。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X10 = d; }
})(this);

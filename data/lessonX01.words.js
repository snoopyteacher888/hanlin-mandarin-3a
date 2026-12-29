/* 六下（康軒）第 1 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['作者、嚮導', '炎帝', '普羅米修斯', '小王子'], paras: [2, 3], why: '作者跟著熱情的嚮導，一起在島上觀察生物。' },
      { id: 'wh-shi', key: '事', options: ['到馬達加斯加觀察珍奇生物', '到北極看企鵝', '參加跑步比賽', '去海邊撿貝殼'], paras: [3, 4], why: '作者在國家公園看到葉尾守宮、變色龍和鼠狐猴。' },
      { id: 'wh-time', key: '時', options: ['一趟好幾天的旅程', '一個下午', '過年那天', '一百年前'], paras: [3, 5], why: '光是開車就連續兩天，還有每天早上在河邊用餐，是好幾天的旅程。' },
      { id: 'wh-di', key: '地', options: ['馬達加斯加的首都、國家公園', '臺北動物園', '日本東京', '學校操場'], paras: [2, 3], why: '作者先到首都安塔那那利弗，再到拉努瑪法納國家公園。' },
      { id: 'wh-wu', key: '物', options: ['變色龍、葉尾守宮、狐猴', '企鵝、北極熊', '恐龍化石', '玉米、稻米'], paras: [3, 4], why: '這些都是作者在島上看到的珍奇物種。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['晚上是誰在活動？', '一直待在那裡會怎麼樣？'], why: '晚上是動物活動的時間，嚮導提醒大家離開，不要再打擾牠們。' },
      qj: { think: ['最後一段作者擔心什麼？', '他希望大家怎麼做？'], why: '作者擔心稀有物種已岌岌可危，希望大家一起維護生態。' }
    },
    talkChoices: {
      k1: { good: ['我最想看變色龍，因為我想知道牠怎麼變顏色。', '我想看鼠狐猴，因為牠長得又小又可愛。'], bad: ['我最想看環尾狐猴，牠住在很遠的馬達加斯加。', '我想搭飛機出國，因為還沒坐過飛機。'], why: '題目問最想看哪種動物、為什麼。「住在很遠的馬達加斯加」沒有說為什麼想看；「想搭飛機」沒有說動物。' },
      k2: { good: ['不要隨便破壞森林，也不要買野生動物做的東西。', '可以把保護動物的知識分享給我的家人。'], bad: ['稀有動物很珍貴，有些只有在小島上才看得到。', '我喜歡小動物，想在家裡養一隻變色龍。'], why: '題目問可以做什麼來保護。「很珍貴」沒有說怎麼做；「養一隻變色龍」反而是把野生動物抓來。' }
    },
    hanzi: [
      { id: 'h-嶼', combo: { layout: 'lr', parts: [['山', 'm', '山'], ['與', 's', '']] }, char: '嶼', zhuyin: 'ㄩˇ', radical: '山', strokes: 17, words: ['島嶼', '蘭嶼'], say: '嶼，島嶼的嶼', cloze: '蘭＿', img: 'island.png', options: ['嶼', '與', '舉', '譽'], clue: '這個字的左邊是山字旁，右邊是「與」。', explain: '答案是「嶼」；「與」的左邊沒有東西，「舉」的下面是手，「譽」的下面是言。', parts: ['山', '與'], story: '左邊是山，右邊的「與」念起來像這個字。海上冒出來的小山，就是「島嶼」。', sentence: '蘭嶼是臺灣東南方的小島。', build: { layout: 'lr', show: ['？', '與'], answer: '山', options: ['山', '手', '言', '石'], clue: '想一想：海上冒出來的小土丘，左邊放什麼部首？' } },
      { id: 'h-獨', combo: { layout: 'lr', parts: [['犭', 'm', '狗'], ['蜀', 's', '']] }, char: '獨', zhuyin: 'ㄉㄨˊ', radical: '犬', strokes: 16, words: ['獨立', '獨自'], say: '獨，獨自的獨', cloze: '＿自', img: 'on-own.png', options: ['獨', '燭', '濁', '觸'], clue: '這個字的左邊是犬字旁，右邊是「蜀」。', explain: '答案是「獨」；「燭」的左邊是火字旁，「濁」的左邊是三點水，「觸」的左邊是「角」。', parts: ['犭', '蜀'], story: '左邊是狗，右邊的「蜀」念起來有點像這個字。古人說狗喜歡打架，不愛成群，自己一個就是「獨」。', sentence: '妹妹第一次獨自去買早餐。', build: { layout: 'lr', show: ['？', '蜀'], answer: '犭', options: ['犭', '火', '氵', '角'], clue: '想一想：古人說狗喜歡單獨行動，左邊放什麼部首？' } },
      { id: 'h-馳', combo: { layout: 'lr', parts: [['馬', 'm', '馬'], ['也', 's', '']] }, char: '馳', zhuyin: 'ㄔˊ', radical: '馬', strokes: 13, words: ['心馳神往', '奔馳'], say: '馳，奔馳的馳', cloze: '奔＿', img: 'longing.png', options: ['馳', '池', '弛', '地'], clue: '這個字的左邊是馬字旁，右邊是「也」。', explain: '答案是「馳」；「池」的左邊是三點水，「弛」的左邊是弓字旁，「地」的左邊是土字旁。', parts: ['馬', '也'], story: '左邊是馬，右邊的「也」念起來有點像這個字。馬跑得飛快，就是「奔馳」。', sentence: '火車在田野間奔馳。', build: { layout: 'lr', show: ['？', '也'], answer: '馬', options: ['馬', '氵', '弓', '土'], clue: '想一想：跑得飛快的動物，左邊放什麼部首？' } },
      { id: 'h-輾', combo: { layout: 'lr', parts: [['車', 'm', '車子'], ['展', 's', '']] }, char: '輾', zhuyin: 'ㄓㄢˇ', radical: '車', strokes: 17, words: ['輾轉', '輾轉難眠'], say: '輾，輾轉的輾', cloze: '＿轉難眠', img: 'roundabout.png', options: ['輾', '展', '碾', '振'], clue: '這個字的左邊是車字旁，右邊是「展」。', explain: '答案是「輾」；「展」的左邊沒有東西，「碾」的左邊是石字旁，「振」的左邊是提手旁。', parts: ['車', '展'], story: '左邊是車，右邊的「展」念起來像這個字。車輪轉來轉去，就是「輾轉」；睡不著翻來翻去也叫「輾轉難眠」。', sentence: '考試前一晚，他緊張得輾轉難眠。', build: { layout: 'lr', show: ['？', '展'], answer: '車', options: ['車', '石', '扌', '木'], clue: '想一想：輪子轉來轉去，左邊放什麼部首？' } },
      { id: 'h-櫛', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['節', 's', '']] }, char: '櫛', zhuyin: 'ㄐㄧㄝˊ', radical: '木', strokes: 19, words: ['櫛比鱗次', '櫛比'], say: '櫛，櫛比的櫛', cloze: '＿比', img: 'rows-houses.png', options: ['櫛', '節', '潔', '截'], clue: '這個字的左邊是木字旁，右邊是「節」。', explain: '答案是「櫛」；「節」的左邊沒有東西，「潔」的左邊是三點水，「截」的右邊是「戈」。', parts: ['木', '節'], story: '左邊是木，右邊的「節」念起來像這個字。古時候木頭做的梳子叫「櫛」，梳齒排得很密，所以排得很密叫「櫛比」。', sentence: '老街兩旁的店鋪櫛比，非常熱鬧。', build: { layout: 'lr', show: ['？', '節'], answer: '木', options: ['木', '氵', '戈', '竹'], clue: '想一想：古時候的梳子是樹做的，左邊放什麼部首？' } },
      { id: 'h-鱗', combo: { layout: 'lr', parts: [['魚', 'm', '魚'], ['粦', 's', '']] }, char: '鱗', zhuyin: 'ㄌㄧㄣˊ', radical: '魚', strokes: 23, words: ['櫛比鱗次', '魚鱗'], say: '鱗，魚鱗的鱗', cloze: '魚＿', img: 'rows-houses.png', options: ['鱗', '麟', '磷', '憐'], clue: '這個字的左邊是魚字旁，右邊是「粦」。', explain: '答案是「鱗」；「麟」的左邊是鹿字旁，「磷」的左邊是石字旁，「憐」的左邊是豎心旁。', parts: ['魚', '粦'], story: '左邊是魚，右邊的「粦」念起來像這個字。魚身上一片一片的硬片，就是「魚鱗」。', sentence: '媽媽煮魚前，先把魚鱗刮乾淨。', build: { layout: 'lr', show: ['？', '粦'], answer: '魚', options: ['魚', '鹿', '石', '忄'], clue: '想一想：身上一片片硬片的動物，左邊放什麼部首？' } },
      { id: 'h-幣', combo: { layout: 'tb', parts: [['敝', 's', ''], ['巾', 'm', '布']] }, char: '幣', zhuyin: 'ㄅㄧˋ', radical: '巾', strokes: 15, words: ['錢幣', '硬幣'], say: '幣，硬幣的幣', cloze: '硬＿', img: 'coins.png', options: ['幣', '弊', '蔽', '斃'], clue: '這個字的上面是「敝」，下面是「巾」。', explain: '答案是「幣」；「弊」的下面是「廾」，「蔽」的上面是草字頭，「斃」的下面是「死」。', parts: ['敝', '巾'], story: '上面的「敝」念起來有點像這個字，下面是布巾。古時候人們用布來交換東西，後來錢就叫「幣」。', sentence: '撲滿裡裝滿了硬幣。', build: { layout: 'tb', show: ['敝', '？'], answer: '巾', options: ['巾', '廾', '死', '木'], clue: '想一想：古時候拿布來交換東西，下面放什麼部首？' } },
      { id: 'h-莊', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['壯', 's', '']] }, char: '莊', zhuyin: 'ㄓㄨㄤ', radical: '艸', strokes: 11, words: ['村莊', '農莊'], say: '莊，農莊的莊', cloze: '農＿', img: 'village.png', options: ['莊', '壯', '裝', '妝'], clue: '這個字的上面是草字頭，下面是「壯」。', explain: '答案是「莊」；「壯」的上面沒有草字頭，「裝」的下面是衣，「妝」的右邊是女。', parts: ['艹', '壯'], story: '上面是草，下面的「壯」念起來像這個字。草木茂盛的鄉下，人們住在一起，就是「村莊」。', sentence: '週末我們到農莊採草莓。', build: { layout: 'tb', show: ['？', '壯'], answer: '艹', options: ['艹', '衣', '女', '竹'], clue: '想一想：鄉下到處是花草樹木，上面放什麼部首？' } },
      { id: 'h-瀕', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['頻', 's', '']] }, char: '瀕', zhuyin: 'ㄅㄧㄣ', radical: '水', strokes: 19, words: ['瀕危', '瀕臨'], say: '瀕，瀕臨的瀕', cloze: '＿臨', img: 'endangered.png', options: ['瀕', '頻', '蘋', '頗'], clue: '這個字的左邊是三點水，右邊是「頻」。', explain: '答案是「瀕」；「頻」的左邊沒有東西，「蘋」的上面是草字頭，「頗」的左邊是「皮」。', parts: ['氵', '頻'], story: '左邊是水，右邊的「頻」念起來像這個字。本來是靠近水邊，後來指快要到了，像「瀕臨」。', sentence: '這種鳥已經瀕臨絕種。', build: { layout: 'lr', show: ['？', '頻'], answer: '氵', options: ['氵', '艹', '皮', '扌'], clue: '想一想：本來是說靠近水邊，左邊放什麼部首？' } },
      { id: 'h-掠', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['京', 's', '']] }, char: '掠', zhuyin: 'ㄌㄩㄝˋ', radical: '手', strokes: 11, words: ['掠食者', '掠過'], say: '掠，掠過的掠', cloze: '＿過', img: 'predator.png', options: ['掠', '涼', '諒', '晾'], clue: '這個字的左邊是提手旁，右邊是「京」。', explain: '答案是「掠」；「涼」的左邊是三點水，「諒」的左邊是言字旁，「晾」的左邊是日字旁。', parts: ['扌', '京'], story: '左邊是手，右邊的「京」念起來有點像這個字。用手一把搶走，就是「掠」；很快的輕輕擦過也叫「掠過」。', sentence: '一隻燕子從水面掠過。', build: { layout: 'lr', show: ['？', '京'], answer: '扌', options: ['扌', '氵', '言', '日'], clue: '想一想：用手一把搶走，左邊放什麼部首？' } },
      { id: 'h-覓', combo: { type: '會意字', pict: '上面是一隻手，下面是看見的見。把手放在眼睛上方，四處張望找東西，就是這個字。' }, char: '覓', zhuyin: 'ㄇㄧˋ', radical: '見', strokes: 11, words: ['覓食', '尋覓'], say: '覓，尋覓的覓', cloze: '尋＿', img: 'forage.png', options: ['覓', '見', '竟', '覺'], clue: '這個字的上面是爪字頭，下面是「見」。', explain: '答案是「覓」；「見」的上面沒有東西，「竟」的上面是「音」，「覺」的上面是「𦥯」。', parts: ['爫', '見'], story: '上面是手，下面是見。手放在額頭上四處看，就是在「尋覓」。', sentence: '小狗在草地上尋覓骨頭。' },
      { id: 'h-紳', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['申', 's', '']] }, char: '紳', zhuyin: 'ㄕㄣ', radical: '糸', strokes: 11, words: ['紳士', '紳士風度'], say: '紳，紳士的紳', cloze: '＿士風度', img: 'gentleman.png', options: ['紳', '伸', '神', '呻'], clue: '這個字的左邊是糸字旁，右邊是「申」。', explain: '答案是「紳」；「伸」的左邊是人字旁，「神」的左邊是示字旁，「呻」的左邊是口字旁。', parts: ['糸', '申'], story: '左邊是絲線，右邊的「申」念起來像這個字。古時候有身分的人腰上綁著大絲帶，叫「紳」，後來有禮貌的男人叫「紳士」。', sentence: '他主動讓座給老人，很有紳士風度。', build: { layout: 'lr', show: ['？', '申'], answer: '糸', options: ['糸', '亻', '示', '口'], clue: '想一想：古時候腰上綁的大絲帶，左邊放什麼部首？' } },
      { id: 'h-濛', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['蒙', 's', '']] }, char: '濛', zhuyin: 'ㄇㄥˊ', radical: '水', strokes: 17, words: ['迷濛', '空濛'], say: '濛，空濛的濛', cloze: '空＿', img: 'misty.png', options: ['濛', '蒙', '朦', '檬'], clue: '這個字的左邊是三點水，右邊是「蒙」。', explain: '答案是「濛」；「蒙」的左邊沒有東西，「朦」的左邊是月字旁，「檬」的左邊是木字旁。', parts: ['氵', '蒙'], story: '左邊是水，右邊的「蒙」念起來像這個字。細細的雨和霧氣讓景色看不清楚，就是「濛」。', sentence: '雨後的山色空濛，好像一幅畫。', build: { layout: 'lr', show: ['？', '蒙'], answer: '氵', options: ['氵', '月', '木', '日'], clue: '想一想：細雨和霧氣讓景色看不清，左邊放什麼部首？' } },
      { id: 'h-亢', combo: { type: '象形字', pict: '上面一點一橫，下面像人的脖子。脖子挺直、抬得高高的，就是這個字。' }, char: '亢', zhuyin: 'ㄎㄤˋ', radical: '亠', strokes: 4, words: ['高亢', '不卑不亢'], say: '亢，不卑不亢的亢', cloze: '不卑不＿', img: 'loud-call.png', options: ['亢', '抗', '炕', '坑'], clue: '這個字只有四筆，上面一點一橫，下面像「几」。', explain: '答案是「亢」；「抗」的左邊是提手旁，「炕」的左邊是火字旁，「坑」的左邊是土字旁。', parts: ['亠', '几'], story: '像一個人抬高脖子。聲音抬得很高就是「高亢」；不低頭也不驕傲叫「不卑不亢」。', sentence: '他面對評審不卑不亢，大方回答問題。' },
      { id: 'h-凌', combo: { layout: 'lr', parts: [['冫', 'm', '冰'], ['夌', 's', '']] }, char: '凌', zhuyin: 'ㄌㄧㄥˊ', radical: '冫', strokes: 10, words: ['凌駕', '凌晨'], say: '凌，凌晨的凌', cloze: '＿晨', img: 'overpower.png', options: ['凌', '陵', '菱', '稜'], clue: '這個字的左邊是兩點水，右邊是「夌」。', explain: '答案是「凌」；「陵」的左邊是耳朵旁，「菱」的上面是草字頭，「稜」的左邊是禾字旁。', parts: ['冫', '夌'], story: '左邊是冰，右邊的「夌」念起來像這個字。本來是指冰，後來有超過、升高的意思；天快亮的時候叫「凌晨」。', sentence: '爸爸凌晨四點就起床去釣魚。', build: { layout: 'lr', show: ['？', '夌'], answer: '冫', options: ['冫', '阝', '艹', '禾'], clue: '想一想：本來是說冰，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-島嶼', cloze: true, clozeOptions: ['島嶼', '沙漠', '草原', '城市'], word: '島嶼', meaning: '四面被水圍住的陸地。', example: '臺灣附近有許多美麗的＿＿。', img: 'island.png', options: ['島嶼', '紳士', '瀕危', '覓食'] },
      { id: 'v-獨立', cloze: true, clozeOptions: ['獨立', '依賴', '合併', '跟隨'], word: '獨立', meaning: '不靠別的，自己分開生存發展。', example: '哥哥上大學後學會＿＿生活。', img: 'on-own.png', options: ['獨立', '迷濛', '偽裝', '凌駕'] },
      { id: 'v-特有種', cloze: true, clozeOptions: ['特有種', '外來種', '機器人', '玩具'], word: '特有種', meaning: '只生活在某一個地方的生物。', example: '臺灣藍鵲是臺灣的＿＿＿。', img: 'endemic.png', options: ['特有種', '錢幣', '高亢', '輾轉'] },
      { id: 'v-心馳神往', cloze: true, clozeOptions: ['心馳神往', '毫無興趣', '害怕發抖', '昏昏欲睡'], word: '心馳神往', meaning: '非常期待，好希望到那裡看看。', example: '聽同學說起北海道的雪景，我＿＿＿＿。', img: 'longing.png', options: ['心馳神往', '村莊', '掠食者', '生生不息'] },
      { id: 'v-輾轉', cloze: true, clozeOptions: ['輾轉', '直接', '馬上', '立刻'], word: '輾轉', meaning: '經過好多地方、換了好幾次車，才終於到達。', example: '這封信＿＿送了好幾個月，才到外婆手上。', img: 'roundabout.png', options: ['輾轉', '島嶼', '夜行性', '紳士'] },
      { id: 'v-櫛比鱗次', cloze: true, clozeOptions: ['櫛比鱗次', '空空蕩蕩', '稀稀落落', '寥寥無幾'], word: '櫛比鱗次', meaning: '房子一間挨著一間，排列得很整齊緊密。', example: '老街上的商店＿＿＿＿，人潮擁擠。', img: 'rows-houses.png', options: ['櫛比鱗次', '覓食', '瀕危', '宣示主權'] },
      { id: 'v-錢幣', cloze: true, clozeOptions: ['錢幣', '石頭', '樹葉', '鉛筆'], word: '錢幣', meaning: '可以用來買東西的硬片或紙鈔。', example: '博物館裡展示了古時候的＿＿。', img: 'coins.png', options: ['錢幣', '獨立', '迷濛', '岌岌可危'] },
      { id: 'v-村莊', cloze: true, clozeOptions: ['村莊', '高樓', '機場', '捷運站'], word: '村莊', meaning: '鄉下人們聚在一起居住的地方。', example: '山腳下有一座安靜的小＿＿。', img: 'village.png', options: ['村莊', '偽裝', '高亢', '特有種'] },
      { id: 'v-瀕危', cloze: true, clozeOptions: ['瀕危', '常見', '安全', '普通'], word: '瀕危', meaning: '數量很少，快要消失不見。', example: '石虎是臺灣的＿＿動物。', img: 'endangered.png', options: ['瀕危', '輾轉', '紳士', '錢幣'] },
      { id: 'v-偽裝', cloze: true, clozeOptions: ['偽裝', '展示', '炫耀', '大叫'], word: '偽裝', meaning: '假扮成別的樣子，讓人認不出來。', example: '枯葉蝶停在樹枝上，＿＿成一片葉子。', img: 'camouflage.png', options: ['偽裝', '村莊', '凌駕', '心馳神往'] },
      { id: 'v-掠食者', cloze: true, clozeOptions: ['掠食者', '小嬰兒', '植物', '石頭'], word: '掠食者', meaning: '會捕捉其他動物來吃的動物。', example: '老鷹是天空中的＿＿＿。', img: 'predator.png', options: ['掠食者', '島嶼', '迷濛', '生生不息'] },
      { id: 'v-夜行性', cloze: true, clozeOptions: ['夜行性', '日行性', '會游泳', '吃素的'], word: '夜行性', meaning: '白天休息、晚上才出來活動。', example: '貓頭鷹是＿＿＿動物，晚上才出來抓老鼠。', img: 'nocturnal.png', options: ['夜行性', '錢幣', '獨立', '櫛比鱗次'] },
      { id: 'v-覓食', cloze: true, clozeOptions: ['覓食', '睡覺', '洗澡', '唱歌'], word: '覓食', meaning: '到處尋找東西吃。', example: '天一亮，小鳥就飛出去＿＿。', img: 'forage.png', options: ['覓食', '高亢', '瀕危', '輾轉'] },
      { id: 'v-紳士', cloze: true, clozeOptions: ['紳士', '強盜', '小偷', '怪獸'], word: '紳士', meaning: '有禮貌、舉止優雅的男人。', example: '爺爺打著領結，看起來像個＿＿。', img: 'gentleman.png', options: ['紳士', '掠食者', '村莊', '岌岌可危'] },
      { id: 'v-迷濛', cloze: true, clozeOptions: ['迷濛', '清楚', '明亮', '晴朗'], word: '迷濛', meaning: '模模糊糊，看不清楚。', example: '下雨的早晨，窗外一片＿＿。', img: 'misty.png', options: ['迷濛', '偽裝', '特有種', '凌駕'] },
      { id: 'v-宣示主權', cloze: true, clozeOptions: ['宣示主權', '分享玩具', '安靜睡覺', '躲起來'], word: '宣示主權', meaning: '讓別人知道這裡是自己的地盤。', example: '小狗在電線桿旁尿尿，好像在＿＿＿＿。', img: 'claim-land.png', options: ['宣示主權', '覓食', '島嶼', '高亢'] },
      { id: 'v-高亢', cloze: true, clozeOptions: ['高亢', '低沉', '微弱', '沙啞'], word: '高亢', meaning: '聲音又尖又響亮。', example: '公雞發出＿＿的啼叫聲，把大家叫醒。', img: 'loud-call.png', options: ['高亢', '夜行性', '錢幣', '偽裝'] },
      { id: 'v-凌駕', cloze: true, clozeOptions: ['凌駕', '低於', '輸給', '落後'], word: '凌駕', meaning: '超過、壓在別的上面。', example: '他的球技已經＿＿全隊，成為隊長。', img: 'overpower.png', options: ['凌駕', '紳士', '瀕危', '心馳神往'] },
      { id: 'v-岌岌可危', cloze: true, clozeOptions: ['岌岌可危', '穩如泰山', '安然無恙', '平安無事'], word: '岌岌可危', meaning: '情況非常緊急，隨時都會完蛋。', example: '颱風來襲，河邊的老房子＿＿＿＿。', img: 'peril.png', options: ['岌岌可危', '獨立', '掠食者', '迷濛'] },
      { id: 'v-生生不息', cloze: true, clozeOptions: ['生生不息', '一去不回', '全部消失', '停止生長'], word: '生生不息', meaning: '一代接一代，永遠延續下去。', example: '保護森林，才能讓動植物＿＿＿＿。', img: 'endless-life.png', options: ['生生不息', '村莊', '宣示主權', '覓食'] }
    ],
    charwords: [
      { id: 'cw-嶼', char: '嶼', img: 'cw-lanyu.png', charMeaning: '小島。', word: '蘭嶼', meaning: '臺灣東南方的一座小島。', example: '＿＿有很多美麗的拼板舟。', options: ['蘭嶼', '獨自', '奔馳', '櫛比'] },
      { id: 'cw-獨', char: '獨', img: 'cw-buy-breakfast.png', charMeaning: '自己一個。', word: '獨自', meaning: '自己一個人。', example: '妹妹第一次＿＿去買早餐。', options: ['獨自', '魚鱗', '硬幣', '農莊'] },
      { id: 'cw-馳', char: '馳', img: 'cw-train-run.png', charMeaning: '跑得很快。', word: '奔馳', meaning: '快速的奔跑。', example: '火車在田野間＿＿。', options: ['奔馳', '瀕臨', '掠過', '尋覓'] },
      { id: 'cw-輾', char: '輾', img: 'cw-no-sleep.png', charMeaning: '翻來轉去。', word: '輾轉難眠', meaning: '翻來覆去睡不著。', example: '考試前一晚，他緊張得＿＿＿＿。', options: ['輾轉難眠', '紳士風度', '不卑不亢', '空濛'] },
      { id: 'cw-櫛', char: '櫛', img: 'cw-old-street.png', charMeaning: '像梳齒一樣緊密。', word: '櫛比', meaning: '像梳子的齒一樣，排得很緊密。', example: '老街兩旁的店鋪＿＿，非常熱鬧。', options: ['櫛比', '凌晨', '蘭嶼', '獨自'] },
      { id: 'cw-鱗', char: '鱗', img: 'cw-fish-scale.png', charMeaning: '魚身上的硬片。', word: '魚鱗', meaning: '魚身上一片一片的硬片。', example: '媽媽煮魚前，先把＿＿刮乾淨。', options: ['魚鱗', '奔馳', '輾轉難眠', '硬幣'] },
      { id: 'cw-幣', char: '幣', img: 'cw-piggy-bank.png', charMeaning: '錢。', word: '硬幣', meaning: '金屬做的錢。', example: '撲滿裡裝滿了＿＿。', options: ['硬幣', '農莊', '瀕臨', '掠過'] },
      { id: 'cw-莊', char: '莊', img: 'cw-farm-strawberry.png', charMeaning: '鄉下的住處。', word: '農莊', meaning: '鄉下有田地、可以種植的地方。', example: '週末我們到＿＿採草莓。', options: ['農莊', '尋覓', '紳士風度', '空濛'] },
      { id: 'cw-瀕', char: '瀕', img: 'cw-rare-bird.png', charMeaning: '接近。', word: '瀕臨', meaning: '快要到了某種情況。', example: '這種鳥已經＿＿絕種。', options: ['瀕臨', '不卑不亢', '凌晨', '蘭嶼'] },
      { id: 'cw-掠', char: '掠', img: 'cw-swallow-water.png', charMeaning: '很快的擦過。', word: '掠過', meaning: '很快的從旁邊或上面擦過去。', example: '一隻燕子從水面＿＿。', options: ['掠過', '獨自', '奔馳', '櫛比'] },
      { id: 'cw-覓', char: '覓', img: 'cw-dog-bone.png', charMeaning: '找。', word: '尋覓', meaning: '到處尋找。', example: '小狗在草地上＿＿骨頭。', options: ['尋覓', '魚鱗', '硬幣', '農莊'] },
      { id: 'cw-紳', char: '紳', img: 'cw-give-seat.png', charMeaning: '有禮貌的男人。', word: '紳士風度', meaning: '像紳士一樣有禮貌、懂得照顧別人。', example: '他主動讓座給老人，很有＿＿＿＿。', options: ['紳士風度', '輾轉難眠', '瀕臨', '掠過'] },
      { id: 'cw-濛', char: '濛', img: 'cw-misty-mountain.png', charMeaning: '霧氣迷茫。', word: '空濛', meaning: '雨霧迷茫、看不清楚的樣子。', example: '雨後的山色＿＿，好像一幅畫。', options: ['空濛', '尋覓', '凌晨', '蘭嶼'] },
      { id: 'cw-亢', char: '亢', img: 'cw-interview.png', charMeaning: '抬高、驕傲。', word: '不卑不亢', meaning: '不低聲下氣，也不驕傲自大。', example: '他面對評審＿＿＿＿，大方回答問題。', options: ['不卑不亢', '紳士風度', '獨自', '奔馳'] },
      { id: 'cw-凌', char: '凌', img: 'cw-early-fishing.png', charMeaning: '天快亮的時候。', word: '凌晨', meaning: '天快亮的時候。', example: '爸爸＿＿四點就起床去釣魚。', options: ['凌晨', '空濛', '櫛比', '魚鱗'] }
    ],
    idioms: [
      { id: 'i-獨一無二', situationImg: 'id-unique-card.png',
        anim: { bg: 'desk', a: { card: ['💌', 50, 55, 14], kid: ['👧', 25, 60, 13], mom: ['👩', 78, 58, 13] },
          s: [['妹妹親手畫了一張卡片。', [['in', 'kid'], ['pop', 'card']]],
            ['上面有全家人的笑臉。', [['wig', 'card']]],
            ['媽媽說這是世界上唯一的一張。', [['in', 'mom'], ['bob', 'mom']]]] },
        idiom: '獨一無二', char: '獨', meaning: '只有一個，沒有其他相同的。', example: '每個人的指紋都是獨一無二的。', situation: '妹妹親手畫了全家福卡片，媽媽說這是世界上唯一的一張。',
        fill: { options: ['這件衣服是奶奶親手縫的，＿＿＿＿。', '商店裡有一百件一模一樣的衣服，一點也不＿＿＿＿。'], clue: '提示：哪一句是說只有一個？', explain: '第一句用得對：親手縫的只有一件。第二句有一百件一樣的，正好相反。' } },
      { id: 'i-風馳電掣', situationImg: 'id-fast-train.png',
        anim: { bg: 'park', a: { train: ['🚄', 10, 60, 16], tree: ['🌳', 60, 55, 14], wind: ['💨', 30, 58, 11] },
          s: [['遠方來了一列高鐵。', [['in', 'tree'], ['in', 'train']]],
            ['咻的一聲衝過去。', [['mv', 'train', 90, 60], ['pop', 'wind']]],
            ['連樹葉都被風吹得搖來搖去。', [['shake', 'tree']]]] },
        idiom: '風馳電掣', char: '馳', meaning: '像風吹、像閃電一樣，形容速度非常快。', example: '救護車風馳電掣的趕往醫院。', situation: '遠方的高鐵咻的一聲衝過去，連樹葉都被吹得搖來搖去。',
        fill: { options: ['賽車在跑道上＿＿＿＿，一下子就不見了。', '烏龜慢慢的爬，一點也不＿＿＿＿。'], clue: '提示：哪一句是說速度非常快？', explain: '第一句用得對：賽車非常快。第二句烏龜很慢，正好相反。' } },
      { id: 'i-浮光掠影', situationImg: 'id-quick-look.png',
        anim: { bg: 'room', a: { kid: ['🧒', 30, 60, 14], book: ['📖', 60, 60, 12], wind: ['💨', 75, 50, 10] },
          s: [['哥哥拿起一本書。', [['in', 'kid'], ['pop', 'book']]],
            ['嘩啦嘩啦，一下子就翻完了。', [['pop', 'wind'], ['shake', 'book']]],
            ['問他書裡說什麼，他卻答不出來。', [['shake', 'kid']]]] },
        idiom: '浮光掠影', char: '掠', meaning: '像水面的光、一閃而過的影子，比喻看得不仔細，印象不深。', example: '參觀博物館如果只是浮光掠影，就學不到東西。', situation: '哥哥把書嘩啦嘩啦一下子翻完，問他書裡說什麼，卻答不出來。',
        fill: { options: ['他讀書只是＿＿＿＿，考試時什麼都想不起來。', '她一個字一個字認真讀，絕不是＿＿＿＿。'], clue: '提示：哪一句是說看得不仔細？', explain: '第一句用得對：讀得不仔細，什麼都記不住。第二句她讀得很認真，正好相反。' } },
      { id: 'i-壯志凌雲', situationImg: 'id-big-dream.png',
        anim: { bg: 'sky', a: { kid: ['🧑‍🚀', 30, 62, 14], rocket: ['🚀', 60, 62, 13], star: ['⭐', 75, 25, 11] },
          s: [['哥哥說他長大要當太空人。', [['in', 'kid']]],
            ['他每天認真讀書、運動。', [['bob', 'kid'], ['pop', 'rocket']]],
            ['希望有一天能飛到星星旁邊。', [['mv', 'rocket', 70, 30], ['pop', 'star']]]] },
        idiom: '壯志凌雲', char: '凌', meaning: '偉大的志向高得可以衝上雲霄，形容理想非常遠大。', example: '那位壯志凌雲的年輕人，立志要發明新藥救人。', situation: '哥哥立志當太空人，每天認真讀書運動，希望能飛到星星旁邊。',
        fill: { options: ['她從小就＿＿＿＿，夢想成為世界一流的科學家。', '他什麼都不想做，整天發呆，一點也不＿＿＿＿。'], clue: '提示：哪一句是說志向遠大？', explain: '第一句用得對：她有遠大的夢想。第二句他什麼都不想做，正好相反。' } },
      { id: 'i-尋尋覓覓', situationImg: 'id-looking-keys.png',
        anim: { bg: 'home', a: { mom: ['👩', 30, 60, 14], key: ['🔑', 75, 66, 9], q: ['❓', 30, 38, 10] },
          s: [['媽媽要出門了，卻找不到鑰匙。', [['in', 'mom'], ['pop', 'q']]],
            ['她翻沙發、找抽屜，到處找。', [['mv', 'mom', 55, 60], ['mv', 'mom', 70, 60]]],
            ['終於在鞋櫃旁找到了。', [['pop', 'key'], ['jump', 'mom']]]] },
        idiom: '尋尋覓覓', char: '覓', meaning: '到處不停的尋找。', example: '他尋尋覓覓了好多年，終於找到失散的家人。', situation: '媽媽要出門找不到鑰匙，翻沙發、找抽屜，終於在鞋櫃旁找到。',
        fill: { options: ['弟弟＿＿＿＿了一整個下午，才找到心愛的玩具車。', '玩具就放在眼前，他一下子就拿到，不用＿＿＿＿。'], clue: '提示：哪一句是說到處不停的找？', explain: '第一句用得對：找了一整個下午。第二句一下子就拿到，正好相反。' } },
      { id: 'i-莊敬自強', situationImg: 'id-stand-strong.png',
        anim: {
          fix: { a: { k2: ['👧', 20, 62, 13], k3: ['👦', 60, 62, 13] }, s: { 3: [['out', 'rain'], ['pop', 'sun'], ['jump', 'kid'], ['jump', 'k2'], ['jump', 'k3']] } },
          bg: 'school', a: { kid: ['🧒', 40, 60, 14], rain: ['🌧️', 40, 28, 12], sun: ['☀️', 75, 25, 12] },
          s: [['比賽輸了，大家都很難過。', [['in', 'kid'], ['pop', 'rain']]],
            ['隊長擦乾眼淚，叫大家站好。', [['bob', 'kid']]],
            ['說好下次要更努力練習。', [['out', 'rain'], ['pop', 'sun'], ['jump', 'kid']]]] },
        idiom: '莊敬自強', char: '莊', meaning: '遇到困難時，態度認真穩重，靠自己努力變得更堅強。', example: '遇到挫折不要放棄，要莊敬自強。', situation: '比賽輸了大家很難過，隊長擦乾眼淚，叫大家下次更努力練習。',
        fill: { options: ['颱風毀了果園，農夫＿＿＿＿，重新種下新的樹苗。', '遇到一點小困難，他就哭著放棄，一點也不＿＿＿＿。'], clue: '提示：哪一句是說遇到困難還能堅強努力？', explain: '第一句用得對：農夫靠自己重新開始。第二句他馬上放棄，正好相反。' } }
    ],
    fix: [
      { id: 'fx-嶼', char: '嶼', wrong: '與', sentence: '我們搭船到離島嶼最近的港口。', options: ['嶼', '與', '舉'], clue: '這裡是說海上的小島，想一想，哪一個字的左邊是山字旁？', explain: '要改成「嶼」。海上的小島是「島嶼」；「與」是我與你的與。' },
      { id: 'fx-獨', char: '獨', wrong: '燭', sentence: '弟弟喜歡一個人獨自看書。', options: ['獨', '燭', '濁'], clue: '這裡是說自己一個人，想一想，哪一個字的左邊是犬字旁？', explain: '要改成「獨」。自己一個人是「獨自」；「燭」是蠟燭的燭。' },
      { id: 'fx-馳', char: '馳', wrong: '池', sentence: '一匹白馬在草原上奔馳。', options: ['馳', '池', '弛'], clue: '這裡是說快速奔跑，想一想，哪一個字的左邊是馬字旁？', explain: '要改成「馳」。快速奔跑是「奔馳」；「池」是水池的池。' },
      { id: 'fx-輾', char: '輾', wrong: '展', sentence: '這張明信片輾轉寄到了我家。', options: ['輾', '展', '碾'], clue: '這裡是說經過好多地方，想一想，哪一個字的左邊是車字旁？', explain: '要改成「輾」。經過好多地方是「輾轉」；「展」是展覽的展。' },
      { id: 'fx-櫛', char: '櫛', wrong: '節', sentence: '城市裡的大樓櫛比，看不到遠山。', options: ['櫛', '節', '潔'], clue: '這裡是說排得很緊密，想一想，哪一個字的左邊是木字旁？', explain: '要改成「櫛」。排得很緊密是「櫛比」；「節」是節日的節。' },
      { id: 'fx-鱗', char: '鱗', wrong: '麟', sentence: '這條魚的鱗片閃閃發亮。', options: ['鱗', '麟', '磷'], clue: '這裡是說魚身上的硬片，想一想，哪一個字的左邊是魚字旁？', explain: '要改成「鱗」。魚身上的硬片是「鱗片」；「麟」是麒麟的麟。' },
      { id: 'fx-幣', char: '幣', wrong: '弊', sentence: '出國前要先換好當地的貨幣。', options: ['幣', '弊', '蔽'], clue: '這裡是說錢，想一想，哪一個字的下面是巾？', explain: '要改成「幣」。國家發行的錢是「貨幣」；「弊」是作弊的弊。' },
      { id: 'fx-莊', char: '莊', wrong: '裝', sentence: '升旗典禮的氣氛很莊嚴。', options: ['莊', '裝', '壯'], clue: '這裡是說嚴肅、隆重，想一想，哪一個字的上面是草字頭？', explain: '要改成「莊」。嚴肅隆重是「莊嚴」；「裝」是服裝的裝。' },
      { id: 'fx-瀕', char: '瀕', wrong: '頻', sentence: '保育員努力救助瀕危的海龜。', options: ['瀕', '頻', '蘋'], clue: '這裡是說快要消失，想一想，哪一個字的左邊是三點水？', explain: '要改成「瀕」。快要消失是「瀕危」；「頻」是頻道的頻。' },
      { id: 'fx-掠', char: '掠', wrong: '涼', sentence: '海盜搶掠了商船上的寶物。', options: ['掠', '涼', '諒'], clue: '這裡是說用手搶走，想一想，哪一個字的左邊是提手旁？', explain: '要改成「掠」。搶走東西是「搶掠」；「涼」是涼快的涼。' },
      { id: 'fx-覓', char: '覓', wrong: '見', sentence: '螞蟻排成一列出去覓食。', options: ['覓', '見', '竟'], clue: '這裡是說尋找，想一想，哪一個字的上面是爪字頭？', explain: '要改成「覓」。尋找東西吃是「覓食」；「見」是看見的見。' },
      { id: 'fx-紳', char: '紳', wrong: '伸', sentence: '那位紳士幫女士拉開椅子。', options: ['紳', '伸', '神'], clue: '這裡是說有禮貌的男人，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「紳」。有禮貌的男人是「紳士」；「伸」是伸手的伸。' },
      { id: 'fx-濛', char: '濛', wrong: '蒙', sentence: '雨後的窗外一片迷濛。', options: ['濛', '蒙', '檬'], clue: '這裡是說細雨迷茫，想一想，哪一個字的左邊是三點水？', explain: '要改成「濛」。看不清楚是「迷濛」；「蒙」是蒙住眼睛的蒙。' },
      { id: 'fx-亢', char: '亢', wrong: '抗', sentence: '她的歌聲高亢嘹亮。', options: ['亢', '抗', '坑'], clue: '這裡是說聲音又高又響，想一想，哪一個字的左邊沒有部首？', explain: '要改成「亢」。聲音又高又響是「高亢」；「抗」是抵抗的抗。' },
      { id: 'fx-凌', char: '凌', wrong: '陵', sentence: '寒冬的凌晨，街上一個人也沒有。', options: ['凌', '陵', '菱'], clue: '這裡是說天快亮的時候，想一想，哪一個字的左邊是兩點水？', explain: '要改成「凌」。天快亮的時候是「凌晨」；「陵」是丘陵的陵。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿自」是自己一個人。', sentence: '他＿自走路回家。', frame: '＿自', options: ['獨', '燭'], answer: '獨', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「獨」；「燭」是蠟燭的燭，左邊是火字旁。' },
      { id: 's2', meaning: '「蠟＿」是點火會發光的長條。', sentence: '停電了，我們點起蠟＿。', frame: '蠟＿', options: ['燭', '獨'], answer: '燭', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燭」；「獨」是獨自的獨，左邊是犬字旁。' },
      { id: 's3', meaning: '「奔＿」是快速的奔跑。', sentence: '汽車在高速公路上奔＿。', frame: '奔＿', options: ['馳', '池'], answer: '馳', clue: '提示：這個字的左邊是馬字旁。', explain: '答案是「馳」；「池」是水池的池，左邊是三點水。' },
      { id: 's4', meaning: '「水＿」是積水的小坑或游泳的地方。', sentence: '公園的水＿裡有很多魚。', frame: '水＿', options: ['池', '馳'], answer: '池', clue: '提示：這個字的左邊是三點水。', explain: '答案是「池」；「馳」是奔馳的馳，左邊是馬字旁。' },
      { id: 's5', meaning: '「＿轉」是經過好多地方才到達。', sentence: '這個包裹＿轉了好幾個國家。', frame: '＿轉', options: ['輾', '展'], answer: '輾', clue: '提示：這個字的左邊是車字旁。', explain: '答案是「輾」；「展」是展覽的展，左邊沒有車字旁。' },
      { id: 's6', meaning: '「＿覽」是把東西擺出來給大家看。', sentence: '美術館正在舉辦畫作＿覽。', frame: '＿覽', options: ['展', '輾'], answer: '展', clue: '提示：這個字的左邊沒有車字旁。', explain: '答案是「展」；「輾」是輾轉的輾，左邊是車字旁。' },
      { id: 's7', meaning: '「魚＿」是魚身上一片一片的硬片。', sentence: '魚＿在陽光下閃閃發亮。', frame: '魚＿', options: ['鱗', '麟'], answer: '鱗', clue: '提示：這個字的左邊是魚字旁。', explain: '答案是「鱗」；「麟」是麒麟的麟，左邊是鹿字旁。' },
      { id: 's8', meaning: '「麒＿」是傳說中長得像鹿、會帶來好運的神獸。', sentence: '廟頂上雕著一隻麒＿。', frame: '麒＿', options: ['麟', '鱗'], answer: '麟', clue: '提示：這個字的左邊是鹿字旁。', explain: '答案是「麟」；「鱗」是魚鱗的鱗，左邊是魚字旁。' },
      { id: 's9', meaning: '「＿士」是有禮貌、舉止優雅的男人。', sentence: '他像個＿士一樣幫大家開門。', frame: '＿士', options: ['紳', '伸'], answer: '紳', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「紳」；「伸」是伸手的伸，左邊是人字旁。' },
      { id: 's10', meaning: '「＿手」是把手往前拉長。', sentence: '他＿手去拿書架上的書。', frame: '＿手', options: ['伸', '紳'], answer: '伸', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「伸」；「紳」是紳士的紳，左邊是糸字旁。' },
      { id: 's11', meaning: '「迷＿」是模模糊糊看不清楚。', sentence: '起霧了，遠山一片迷＿。', frame: '迷＿', options: ['濛', '檬'], answer: '濛', clue: '提示：這個字的左邊是三點水。', explain: '答案是「濛」；「檬」是檸檬的檬，左邊是木字旁。' },
      { id: 's12', meaning: '「檸＿」是黃色、很酸的水果。', sentence: '媽媽在紅茶裡加了檸＿。', frame: '檸＿', options: ['檬', '濛'], answer: '檬', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「檬」；「濛」是迷濛的濛，左邊是三點水。' }
    ],
    listen: [
      { id: 'l1', text: '四面被水圍住的陸地。', answer: 0, options: [{ text: '島嶼', img: 'island.png' }, { text: '村莊', img: 'village.png' }, { text: '錢幣', img: 'coins.png' }, { text: '紳士', img: 'gentleman.png' }] },
      { id: 'l2', text: '只生活在某一個地方的生物。', answer: 0, options: [{ text: '特有種', img: 'endemic.png' }, { text: '掠食者', img: 'predator.png' }, { text: '夜行性', img: 'nocturnal.png' }, { text: '瀕危', img: 'endangered.png' }] },
      { id: 'l3', text: '數量很少，快要消失不見。', answer: 0, options: [{ text: '瀕危', img: 'endangered.png' }, { text: '偽裝', img: 'camouflage.png' }, { text: '迷濛', img: 'misty.png' }, { text: '高亢', img: 'loud-call.png' }] },
      { id: 'l4', text: '假扮成別的樣子，讓人認不出來。', answer: 0, options: [{ text: '偽裝', img: 'camouflage.png' }, { text: '覓食', img: 'forage.png' }, { text: '凌駕', img: 'overpower.png' }, { text: '獨立', img: 'on-own.png' }] },
      { id: 'l5', text: '白天休息、晚上才出來活動。', answer: 0, options: [{ text: '夜行性', img: 'nocturnal.png' }, { text: '特有種', img: 'endemic.png' }, { text: '宣示主權', img: 'claim-land.png' }, { text: '輾轉', img: 'roundabout.png' }] },
      { id: 'l6', text: '模模糊糊，看不清楚。', answer: 0, options: [{ text: '迷濛', img: 'misty.png' }, { text: '高亢', img: 'loud-call.png' }, { text: '櫛比鱗次', img: 'rows-houses.png' }, { text: '岌岌可危', img: 'peril.png' }] },
      { id: 'l7', text: '讓別人知道這裡是自己的地盤。', answer: 0, options: [{ text: '宣示主權', img: 'claim-land.png' }, { text: '心馳神往', img: 'longing.png' }, { text: '生生不息', img: 'endless-life.png' }, { text: '覓食', img: 'forage.png' }] },
      { id: 'l8', text: '一代接一代，永遠延續下去。', answer: 0, options: [{ text: '生生不息', img: 'endless-life.png' }, { text: '岌岌可危', img: 'peril.png' }, { text: '櫛比鱗次', img: 'rows-houses.png' }, { text: '獨立', img: 'on-own.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼樣', noun: '像什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：Ａ如Ｂ（課文的「緩慢如紳士」、「快如閃電」） */
      intro: { example: '快如閃電', img: 'ph-lightning.png',
        parts: [{ text: '快', role: '怎麼樣' }, { text: '如閃電', role: '像什麼' }],
        explain: '先說出怎麼樣，再用「如」接上一樣大家熟悉的東西，讓人一下子就能想像。' },
      pick: [
        { id: 'ph1', img: 'ph-lightning.png', before: '', join: '', noun: '如閃電', ask: '怎麼樣如閃電', look: '再看看圖片，變色龍的舌頭一下子就伸出去了。', options: ['快', '慢', '冷', '甜'], clue: '提示：閃電一下子就過去了。', explain: '答案是「快」，是「快如閃電」。' },
        { id: 'ph2', img: 'ph-feather.png', before: '', join: '', noun: '如羽毛', ask: '怎麼樣如羽毛', look: '再看看圖片，舞者輕輕的跳起來。', options: ['輕', '重', '黑', '酸'], clue: '提示：羽毛拿在手上的感覺。', explain: '答案是「輕」，是「輕如羽毛」。' },
        { id: 'ph3', img: 'ph-honey.png', before: '', join: '', noun: '如蜜', ask: '怎麼樣如蜜', look: '再看看圖片，妹妹吃了一口芒果，笑得好開心。', options: ['甜', '苦', '輕', '冷'], clue: '提示：蜂蜜吃起來的味道。', explain: '答案是「甜」，是「甜如蜜」。' },
        { id: 'ph4', img: 'ph-ice.png', before: '', join: '', noun: '如冰', ask: '怎麼樣如冰', look: '再看看圖片，冬天早上的水龍頭流出冷水。', options: ['冷', '甜', '快', '輕'], clue: '提示：冰摸起來的感覺。', explain: '答案是「冷」，是「冷如冰」。' },
        { id: 'ph5', img: 'ph-mountain.png', before: '', join: '', noun: '如山', ask: '怎麼樣如山', look: '再看看圖片，桌上的作業堆得好高。', options: ['堆積', '飛快', '甜美', '輕巧'], clue: '提示：東西一層一層疊得好高。', explain: '答案是「堆積」，是「堆積如山」。' },
        { id: 'ph6', img: 'ph-snow.png', before: '', join: '', noun: '如雪', ask: '怎麼樣如雪', look: '再看看圖片，新的襯衫白得發亮。', options: ['潔白', '漆黑', '甜美', '飛快'], clue: '提示：雪是什麼顏色？', explain: '答案是「潔白」，是「潔白如雪」。' }
      ],
      say: [],
      /* 第二個短語：或Ａ或Ｂ（課文的「體型或大或小的變色龍」） */
      phrase2: {
        intro: { example: '或大或小的變色龍', img: 'pq-chameleons.png',
          parts: [{ text: '或大或小', role: '各種樣子' }, { text: '的變色龍', role: '東西' }],
          explain: '用「或Ａ或Ｂ」說出有的這樣、有的那樣，表示樣子不只一種。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-chameleons.png', before: '', join: '', noun: '的變色龍', ask: '怎麼樣的變色龍', look: '再看看圖片，樹枝上有大隻的，也有小隻的。', options: ['或大或小', '或坐或站', '或胖或瘦', '或多或少'], clue: '提示：體型有大有小。', explain: '答案是「或大或小」，完整的短語是「或大或小的變色龍」。' },
          { id: 'p2-pq2', img: 'pq-park-people.png', before: '', join: '', noun: '的遊客', ask: '怎麼樣的遊客', look: '再看看圖片，有人坐在椅子上，有人站著看風景。', options: ['或坐或站', '或大或小', '或高或矮', '或胖或瘦'], clue: '提示：有人坐著，有人站著。', explain: '答案是「或坐或站」，完整的短語是「或坐或站的遊客」。' },
          { id: 'p2-pq3', img: 'pq-trees.png', before: '', join: '', noun: '的樹木', ask: '怎麼樣的樹木', look: '再看看圖片，森林裡有高高的樹，也有矮矮的樹。', options: ['或高或矮', '或坐或站', '或多或少', '或大或小'], clue: '提示：樹有高有矮。', explain: '答案是「或高或矮」，完整的短語是「或高或矮的樹木」。' },
          { id: 'p2-pq4', img: 'pq-cats.png', before: '', join: '', noun: '的貓咪', ask: '怎麼樣的貓咪', look: '再看看圖片，有圓滾滾的貓，也有細細瘦瘦的貓。', options: ['或胖或瘦', '或高或矮', '或坐或站', '或多或少'], clue: '提示：貓咪有胖有瘦。', explain: '答案是「或胖或瘦」，完整的短語是「或胖或瘦的貓咪」。' },
          { id: 'p2-pq5', img: 'pq-stones.png', before: '', join: '', noun: '的石頭', ask: '怎麼樣的石頭', look: '再看看圖片，河邊有圓圓的石頭，也有尖尖的石頭。', options: ['或圓或尖', '或胖或瘦', '或坐或站', '或高或矮'], clue: '提示：石頭有圓有尖。', explain: '答案是「或圓或尖」，完整的短語是「或圓或尖的石頭」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-chameleons.png', parts: ['或大或小', '的變色龍'] },
          { id: 'pq2', img: 'pq-park-people.png', parts: ['或坐或站', '的遊客'] },
          { id: 'pq3', img: 'pq-trees.png', parts: ['或高或矮', '的樹木'] },
          { id: 'pq4', img: 'pq-cats.png', parts: ['或胖或瘦', '的貓咪'] },
          { id: 'pq5', img: 'pq-stones.png', parts: ['或圓或尖', '的石頭'] }
        ]
      },
      words: [
        { word: '偽裝', meaning: '假扮成別的樣子，讓人認不出來。', img: 'camouflage.png' },
        { word: '岌岌可危', meaning: '情況非常緊急，隨時都會完蛋。', img: 'peril.png' }
      ],
      choose: [
        { id: 'pw1', word: '偽裝', options: ['竹節蟲偽裝成樹枝，鳥兒找不到牠。', '我偽裝了一碗熱湯。'], clue: '提示：想一想，「偽裝」是不是假扮成別的樣子？', explain: '第一句用得對：竹節蟲假扮成樹枝。第二句說不通。' },
        { id: 'pw2', word: '岌岌可危', options: ['山崩後，路邊的房子岌岌可危。', '今天天氣晴朗，大家岌岌可危的去野餐。'], clue: '提示：想一想，「岌岌可危」是不是非常危險？', explain: '第一句用得對：房子很危險。第二句天氣好去野餐，一點也不危險。' }
      ],
      make: [
        { id: 'pm1', word: '偽裝', clue: '提示：想想看，有哪些動物會偽裝？', model: '枯葉蝶會偽裝成一片枯葉，躲過敵人。' },
        { id: 'pm2', word: '岌岌可危', clue: '提示：想想看，什麼情況非常危險？', model: '森林一直被砍伐，很多動物的家岌岌可危。' }
      ]
    },
    pattern: [
      { key: 'bujinhai', id: 'bh', title: '不僅……，還……', img: 'bujinhai.png',
        meaning: '用「不僅」先說一件事，再用「還」說出更進一步的事。',
        examples: ['變色龍不僅會變顏色，還能把舌頭伸得很長。'],
        match: [
          { id: 'pt-bh-m1', img: 'pt-owl-hunt.png', front: '貓頭鷹不僅看得清楚，', options: ['還飛得很安靜。', '還是一顆蘋果。', '還會下雨。'], clue: '提示：貓頭鷹還有什麼本領？', explain: '答案是「還飛得很安靜」：更進一步說出牠的本領。' },
          { id: 'pt-bh-m2', img: 'pt-sister-help.png', front: '姊姊不僅幫我整理書包，', options: ['還教我寫作業。', '還是一個書包。', '還很像月亮。'], clue: '提示：姊姊還幫我做了什麼？', explain: '答案是「還教我寫作業」：更進一步的事。' },
          { id: 'pt-bh-m3', img: 'pt-island-view.png', front: '這座小島不僅有沙灘，', options: ['還有美麗的珊瑚礁。', '還有一點藍藍的顏色。', '還是一座小島嶼。'], clue: '提示：小島上還有什麼？', explain: '答案是「還有美麗的珊瑚礁」：更進一步說出小島的好。' }
        ],
        conj: [
          { id: 'pt-bh-c1', full: '這種鳥不僅羽毛漂亮，還會唱好聽的歌。', img: 'pt-sing-bird.png', sentence: '這種鳥＿＿羽毛漂亮，＿會唱好聽的歌。', options: ['不僅……還……', '時而……時而……', '因為……所以……'], clue: '提示：先說一件事，再更進一步。數數看有幾個空格。', explain: '答案是「不僅……還……」：先說羽毛漂亮，再說還會唱歌。' },
          { id: 'pt-bh-c2', full: '多運動不僅讓身體強壯，還能讓心情變好。', img: 'pt-happy-run.png', sentence: '多運動＿＿讓身體強壯，＿能讓心情變好。', options: ['不僅……還……', '時而……時而……', '因為……所以……'], clue: '提示：先說一個好處，再說更進一步的好處。數數看有幾個空格。', explain: '答案是「不僅……還……」：說出兩個好處。' },
          { id: 'pt-bh-c3', full: '爺爺不僅會種菜，還會做木工。', img: 'pt-grandpa-skill.png', sentence: '爺爺＿＿會種菜，＿會做木工。', options: ['不僅……還……', '時而……時而……', '因為……所以……'], clue: '提示：先說一個本領，再說另一個。數數看有幾個空格。', explain: '答案是「不僅……還……」：說出爺爺的兩個本領。' }
        ],
        half: [
          { id: 'pt-bh-h1', front: '我的好朋友不僅很會畫畫，', clue: '提示：他還很會什麼？記得要說「還」。', model: '還很會說笑話。' },
          { id: 'pt-bh-h2', front: '森林不僅是動物的家，', clue: '提示：森林還有什麼用處？記得要說「還」。', model: '還能讓空氣變乾淨。' }
        ],
        whole: [
          { id: 'pt-bh-w1', clue: '提示：先用「不僅」說一件事，再用「還」說出更進一步的事。', model: '這家餐廳不僅菜好吃，還很便宜。' }
        ] },
      { key: 'shier', id: 'se', title: '時而……，時而……', img: 'shier.png',
        meaning: '用兩個「時而」說出同一個人或東西，有時候這樣、有時候那樣，變來變去。',
        examples: ['天上的雲時而像小狗，時而像城堡。'],
        match: [
          { id: 'pt-se-m1', img: 'pt-weather-change.png', front: '山上的天氣時而晴朗，', options: ['時而下起大雨。', '時而變成一本書。', '時而吃早餐。'], clue: '提示：天氣另一種樣子是什麼？', explain: '答案是「時而下起大雨」：說出天氣的另一種樣子。' },
          { id: 'pt-se-m2', img: 'pt-music-soft.png', front: '這首曲子時而輕柔，', options: ['時而激昂。', '時而是一棵樹。', '時而去上學。'], clue: '提示：曲子另一種感覺是什麼？', explain: '答案是「時而激昂」：說出相反的感覺。' },
          { id: 'pt-se-m3', img: 'pt-baby-mood.png', front: '小嬰兒時而哈哈大笑，', options: ['時而哇哇大哭。', '時而開汽車。', '時而變成大人。'], clue: '提示：嬰兒另一種樣子是什麼？', explain: '答案是「時而哇哇大哭」：說出另一種樣子。' }
        ],
        conj: [
          { id: 'pt-se-c1', full: '海浪時而溫柔的拍著沙灘，時而猛烈的打上岩石。', img: 'pt-waves.png', sentence: '海浪＿＿溫柔的拍著沙灘，＿＿猛烈的打上岩石。', options: ['時而……時而……', '不僅……還……', '因為……所以……'], clue: '提示：同一個東西有時候這樣、有時候那樣。數數看有幾個空格。', explain: '答案是「時而……時而……」：海浪有兩種樣子。' },
          { id: 'pt-se-c2', full: '小貓時而追著毛線球跑，時而趴在窗邊睡覺。', img: 'pt-cat-play.png', sentence: '小貓＿＿追著毛線球跑，＿＿趴在窗邊睡覺。', options: ['時而……時而……', '不僅……還……', '因為……所以……'], clue: '提示：同一隻貓有時候這樣、有時候那樣。數數看有幾個空格。', explain: '答案是「時而……時而……」：小貓有兩種樣子。' },
          { id: 'pt-se-c3', full: '狐猴的叫聲時而高亢，時而低沉。', img: 'pt-lemur.png', sentence: '狐猴的叫聲＿＿高亢，＿＿低沉。', options: ['時而……時而……', '不僅……還……', '因為……所以……'], clue: '提示：叫聲有時候這樣、有時候那樣。數數看有幾個空格。', explain: '答案是「時而……時而……」：叫聲有兩種變化。' }
        ],
        half: [
          { id: 'pt-se-h1', front: '弟弟看卡通時，時而哈哈大笑，', clue: '提示：他還會有什麼樣子？記得要說「時而」。', model: '時而緊張得抱住枕頭。' },
          { id: 'pt-se-h2', front: '河水時而平靜，', clue: '提示：河水另一種樣子是什麼？記得要說「時而」。', model: '時而波濤洶湧。' }
        ],
        whole: [
          { id: 'pt-se-w1', clue: '提示：用兩個「時而」說出同一個人或東西變來變去的樣子。', model: '風箏在空中時而往上飛，時而往下掉。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說守宮的尾巴「如枯葉般」，大狐猴的叫聲「如同合唱團」，讓人一下子就能想像。',
          show: { sentence: '變色龍的舌頭像一條彈出去的橡皮筋。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '竹節蟲好像一根細細的樹枝。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把竹節蟲比成別的東西？', explain: '是譬喻：把竹節蟲比成樹枝。' },
            { id: 'rh-si-y2', sentence: '竹節蟲停在樹上。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把竹節蟲比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['狐猴的尾巴像一條黑白相間的圍巾。', '狐猴有長長的尾巴。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「狐猴的尾巴像一條黑白相間的圍巾」是譬喻。' },
            { id: 'rh-si-p2', options: ['猴麵包樹好像一個倒過來種的大花瓶。', '猴麵包樹很高大。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「猴麵包樹好像一個倒過來種的大花瓶」是譬喻。' },
            { id: 'rh-si-p3', options: ['霧氣如同一層薄紗蓋在河面上。', '河上有霧。', '早上很冷。'], clue: '提示：哪一句有「如同」？', explain: '「霧氣如同一層薄紗」是譬喻。' },
            { id: 'rh-si-p4', options: ['夜晚的森林彷彿一座黑色的大迷宮。', '森林在晚上很暗。', '我們走進森林。'], clue: '提示：哪一句有「彷彿」？', explain: '「森林彷彿一座黑色的大迷宮」是譬喻。' },
            { id: 'rh-si-p5', options: ['鼠狐猴的眼睛像兩顆亮晶晶的彈珠。', '鼠狐猴很小。', '鼠狐猴住在樹上。', '我看到鼠狐猴。'], clue: '提示：哪一句有「像」？它把眼睛比成什麼？', explain: '「眼睛像兩顆亮晶晶的彈珠」是譬喻。' },
            { id: 'rh-si-p6', options: ['紅色的屋頂好像一朵朵盛開的花。', '屋頂是紅色的。', '房子蓋在山上。', '城市很漂亮。'], clue: '提示：哪一句有「好像」？', explain: '「屋頂好像一朵朵盛開的花」是譬喻。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇或思考，有時候自己再說出答案。', example: '課文裡作者一路自問：森林消失了，生物會去哪裡？用問句讓讀者跟著一起想。',
          show: { sentence: '你知道變色龍為什麼會變顏色嗎？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道世界第四大島在哪裡嗎？', answer: true, clue: '提示：這句話有沒有用問句引起好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '馬達加斯加在非洲。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['你想不想看看會變色的動物？', '變色龍會變色。'], clue: '提示：哪一句是在問問題，讓人想一想？', explain: '「你想不想看看會變色的動物？」是設問。' },
            { id: 'rh-qu-p2', options: ['狐猴為什麼要大叫？因為要宣示地盤。', '狐猴在大叫。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p3', options: ['你見過像枯葉的守宮嗎？', '守宮會偽裝。', '我喜歡守宮。'], clue: '提示：哪一句有問號，讓人好奇？', explain: '「你見過像枯葉的守宮嗎？」是設問。' },
            { id: 'rh-qu-p4', options: ['森林消失了，動物要住哪裡？只能流浪了。', '森林變少了。', '動物住在森林。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p5', options: ['誰是島上最有名的動物？是環尾狐猴。', '環尾狐猴很有名。', '島上有狐猴。', '我看過狐猴的照片。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p6', options: ['我們能為稀有動物做些什麼呢？', '稀有動物很少。', '動物需要保護。', '我在看書。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「我們能為稀有動物做些什麼呢？」是設問。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '遠方的山像一隻睡著的大象。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把山比成大象。' },
        { id: 'rh2', sentence: '變色龍的身體彷彿一塊調色盤。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「彷彿」？', explain: '答案是「譬喻」：把身體比成調色盤。' },
        { id: 'rh3', sentence: '你知道貓頭鷹為什麼晚上才出來嗎？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人好奇？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh4', sentence: '樹木為什麼重要？因為它們是動物的家。', answer: '設問', clue: '提示：這句話是不是先問問題，再回答？', explain: '答案是「設問」：先問再回答。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X01 = d; }
})(this);

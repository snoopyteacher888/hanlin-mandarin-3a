/* 四下（康軒）第 2 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['一個富和尚和一個窮和尚', '兩個小學生', '一位船長和水手', '一個國王'], paras: [1, 1], why: '故事的主角是四川的兩個和尚，一個有錢，一個沒錢。' },
      { id: 'wh-shi', key: '事', options: ['窮和尚說做就做，到南海帶回佛經；富和尚想太多，一直沒出發', '兩個和尚一起去海邊玩', '富和尚租船送窮和尚', '兩個和尚比賽爬山'], paras: [5, 6], why: '窮和尚帶著簡單的東西就上路，富和尚卻一直覺得準備不夠。' },
      { id: 'wh-time', key: '時', options: ['從前', '去年夏天', '開學那天', '過年的時候'], paras: [1, 1], why: '第一段一開頭就說「從前」，這是很久以前的故事。' },
      { id: 'wh-di', key: '地', options: ['從四川走到南海', '從臺北到高雄', '在學校裡', '在海邊的小屋'], paras: [1, 5], why: '兩個和尚住在四川，窮和尚一路走到南海去求經書。' },
      { id: 'wh-wu', key: '物', options: ['一個水瓶、一個缽和一部佛經', '一艘大船', '一束鮮花', '一袋金子'], paras: [4, 6], why: '窮和尚只帶水瓶和缽就出發，回來時帶了一部佛經送給富和尚。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['富和尚一直在想什麼？', '他想了那麼久，最後有沒有出發？'], why: '富和尚一直擔心準備不夠，想來想去都不敢開始，三年過去還在原地。想太多會擋住自己，就像路上的石頭會絆倒人。' },
      qj: { think: ['窮和尚帶的東西多不多？他後來有沒有到南海？', '富和尚準備了很久，結果怎麼樣？'], why: '東西帶得少的窮和尚做到了，準備很久的富和尚卻沒出發。有意義的事，想做就要馬上動手去做。' }
    },
    talkChoices: {
      k1: { good: ['我一直想學游泳，我要請媽媽這個週末帶我去游泳池。', '我想把房間整理乾淨，今天放學回家就開始。'], bad: ['我一直很想學游泳，看別人在水裡游，好羨慕喔。', '我昨天和哥哥到公園玩，溜了滑梯，回家就洗澡睡覺。'], why: '題目要說想做的事、怎麼開始。「好羨慕」沒有說怎麼開始；「到公園玩」是做過的事。' },
      k2: { good: ['我會跟他一起出發，因為兩個人可以互相照顧。', '我會先送他一些乾糧，因為路很遠，他會餓。'], bad: ['我會坐在家裡等他，看看他什麼時候回來。', '我覺得南海很遠，因為從四川過去要走很久。'], why: '題目要說你會怎麼做、為什麼。「坐在家裡等他」沒有說原因；「南海很遠」沒有說自己要做什麼。' }
    },
    hanzi: [
      { id: 'h-川', combo: { type: '象形字', pict: '很久以前，這個字畫的是三道彎彎的水流，兩邊是河岸，中間是流動的水。' }, char: '川', zhuyin: 'ㄔㄨㄢ', radical: '巛', strokes: 3, words: ['四川', '山川'], say: '川，四川的川', cloze: '山＿', img: 'sichuan.png', options: ['川', '州', '順', '訓'], clue: '這個字只有三畫，左邊一撇，中間和右邊各一豎。', explain: '答案是「川」；「州」的中間多了三個點，「順」的右邊多了「頁」，「訓」的左邊多了言字旁。', parts: ['丿', '丨', '丨'], story: '這個字畫的是水一直往前流的樣子。河流叫「川」，有很多河流過的地方叫「四川」。', sentence: '爺爺走遍了家鄉的山川。' },
      { id: 'h-缺', combo: { layout: 'lr', parts: [['缶', 'm', '瓦罐'], ['夬', 's', '']] }, char: '缺', zhuyin: 'ㄑㄩㄝ', radical: '缶', strokes: 10, words: ['缺點', '衣食無缺'], say: '缺，缺點的缺', cloze: '＿點', img: 'well-off.png', options: ['缺', '決', '快', '塊'], clue: '這個字的左邊是「缶」，右邊是「夬」。', explain: '答案是「缺」；「決」的左邊是三點水，「快」的左邊是豎心旁，「塊」的左邊是土字旁。', parts: ['缶', '夬'], story: '左邊的「缶」是瓦罐，右邊的「夬」有裂開的意思。瓦罐破了一個口，少了一塊，就是「缺」。', sentence: '我的杯子缺了一個角。', build: { layout: 'lr', show: ['？', '夬'], answer: '缶', options: ['缶', '氵', '忄', '土'], clue: '想一想：破了一個口的是瓦罐，左邊放什麼部首？' } },
      { id: 'h-窮', combo: { layout: 'tb', parts: [['穴', 'm', '洞穴'], ['躬', 's', '']] }, char: '窮', zhuyin: 'ㄑㄩㄥˊ', radical: '穴', strokes: 15, words: ['窮困', '貧窮'], say: '窮，貧窮的窮', cloze: '貧＿', img: 'poor.png', options: ['窮', '躬', '穿', '空'], clue: '這個字的上面是穴字頭，下面是「身」和「弓」。', explain: '答案是「窮」；「躬」的上面沒有穴字頭，「穿」的下面是「牙」，「空」的下面是「工」。', parts: ['穴', '身', '弓'], story: '上面是穴字頭，像一個小山洞，下面的「躬」是彎著身體。在小小的山洞裡只能彎著身子，日子過得很苦，就是「窮」。', sentence: '這個村子以前很貧窮。', build: { layout: 'tb', show: ['？', '躬'], answer: '穴', options: ['穴', '宀', '艹', '竹'], clue: '想一想：在小山洞裡彎著身子，上面放什麼部首？' } },
      { id: 'h-繼', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['㡭', 's', '']] }, char: '繼', zhuyin: 'ㄐㄧˋ', radical: '糸', strokes: 20, words: ['繼續', '三餐不繼'], say: '繼，繼續的繼', cloze: '＿續', img: 'hungry.png', options: ['繼', '斷', '機', '繪'], clue: '這個字的左邊是糸字旁，右邊像兩個「幺」上下排，旁邊有一個框。', explain: '答案是「繼」；「斷」的右邊是「斤」，「機」的左邊是木字旁，「繪」的右邊是「會」。', parts: ['糸', '㡭'], story: '左邊是糸字旁，和絲線有關，右邊像一團團的絲。把斷掉的線接起來，就是「繼」；一直接下去，叫「繼續」。', sentence: '休息一下，我們再繼續寫功課。', build: { layout: 'lr', show: ['？', '㡭'], answer: '糸', options: ['糸', '木', '扌', '金'], clue: '想一想：把斷掉的線接起來，左邊放什麼部首？' } },
      { id: 'h-研', combo: { layout: 'lr', parts: [['石', 'm', '石頭'], ['开', 's', '']] }, char: '研', zhuyin: 'ㄧㄢˊ', radical: '石', strokes: 11, words: ['研讀', '研究'], say: '研，研究的研', cloze: '＿究', img: 'study.png', options: ['研', '形', '刑', '妍'], clue: '這個字的左邊是石字旁，右邊是「开」。', explain: '答案是「研」；「形」的右邊是三撇，「刑」的右邊是立刀，「妍」的左邊是女字旁。', parts: ['石', '开'], story: '左邊是石字旁，很久以前用石頭把東西磨細叫「研」。把一件事仔細的磨、仔細的想，就是「研究」。', sentence: '科學家在研究星星。', build: { layout: 'lr', show: ['？', '开'], answer: '石', options: ['石', '女', '木', '氵'], clue: '想一想：很久以前用什麼把東西磨細？左邊放這個部首。' } },
      { id: 'h-既', combo: { type: '會意字', pict: '很久以前，左邊像一碗香香的飯，右邊像一個人吃飽了，轉過頭去。已經吃完了，就是「既」。' }, char: '既', zhuyin: 'ㄐㄧˋ', radical: '无', strokes: 11, words: ['既然', '既要……又要……'], say: '既，既然的既', cloze: '＿然', img: 'rent-boat.png', options: ['既', '即', '概', '慨'], clue: '這個字的左邊像「良」少了下面一點點，右邊像「无」。', explain: '答案是「既」；「即」的右邊是「卩」，「概」的左邊多了木字旁，「慨」的左邊多了豎心旁。', parts: ['皀', '旡'], story: '左邊像一碗飯，右邊像人吃飽了轉過頭。已經吃完了，所以「既」有「已經」的意思；「既然」就是「已經這樣了」。', sentence: '既然下雨了，我們就在家下棋吧！' },
      { id: 'h-租', combo: { layout: 'lr', parts: [['禾', 'm', '稻子'], ['且', 's', '']] }, char: '租', zhuyin: 'ㄗㄨ', radical: '禾', strokes: 10, words: ['出租', '租船'], say: '租，出租的租', cloze: '出＿', img: 'rent-boat.png', options: ['租', '組', '祖', '阻'], clue: '這個字的左邊是禾字旁，右邊是「且」。', explain: '答案是「租」；「組」的左邊是糸字旁，「祖」的左邊是示字旁，「阻」的左邊是阜字旁。', parts: ['禾', '且'], story: '左邊是禾字旁，很久以前，種別人的田要付稻子當作費用。付錢或東西借用一段時間，就是「租」。', sentence: '我們在海邊租了兩輛腳踏車。', build: { layout: 'lr', show: ['？', '且'], answer: '禾', options: ['禾', '糸', '示', '阝'], clue: '想一想：以前種別人的田，要付什麼當作費用？左邊放這個部首。' } },
      { id: 'h-備', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['𤰇', 's', '']] }, char: '備', zhuyin: 'ㄅㄟˋ', radical: '人', strokes: 12, words: ['準備', '備用'], say: '備，準備的備', cloze: '準＿', img: 'prepare.png', options: ['備', '佈', '偏', '傭'], clue: '這個字的左邊是人字旁，右邊上面像草字頭，下面是「用」的樣子。', explain: '答案是「備」；「佈」的右邊是「布」，「偏」的右邊是「扁」，「傭」的右邊是「庸」。', parts: ['亻', '艹', '厂', '用'], story: '左邊是人字旁，右邊很久以前像一個裝箭的袋子。人把箭先裝好，要用時就拿得到，就是「準備」。', sentence: '出門前，我先準備好雨傘。', build: { layout: 'lr', show: ['？', '𤰇'], answer: '亻', options: ['亻', '彳', '扌', '忄'], clue: '想一想：是誰把東西先安排好？左邊放這個部首。' } },
      { id: 'h-缽', combo: { layout: 'lr', parts: [['缶', 'm', '瓦罐'], ['本', 's', '']] }, char: '缽', zhuyin: 'ㄅㄛ', radical: '缶', strokes: 13, words: ['缽', '飯缽'], say: '缽，飯缽的缽', cloze: '飯＿', img: 'alms-bowl.png', options: ['缽', '笨', '缸', '罐'], clue: '這個字的左邊是「缶」，右邊是「本」。', explain: '答案是「缽」；「笨」的上面是竹字頭，「缸」的右邊是「工」，「罐」的右邊是「雚」。', parts: ['缶', '本'], story: '左邊的「缶」是瓦罐，右邊的「本」念起來有點像「缽」。和尚用來裝飯菜、像碗一樣的容器，就是「缽」。', sentence: '老和尚把缽洗得很乾淨。', build: { layout: 'lr', show: ['？', '本'], answer: '缶', options: ['缶', '木', '竹', '金'], clue: '想一想：裝飯菜的容器和瓦罐有關，左邊放什麼部首？' } },
      { id: 'h-緣', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['彖', 's', '']] }, char: '緣', zhuyin: 'ㄩㄢˊ', radical: '糸', strokes: 15, words: ['化緣', '緣分'], say: '緣，緣分的緣', cloze: '＿分', img: 'alms.png', options: ['緣', '綠', '錄', '線'], clue: '這個字的左邊是糸字旁，右邊是「彖」。', explain: '答案是「緣」；「綠」的右邊是「录」，「錄」的左邊是金字旁，「線」的右邊是「泉」。', parts: ['糸', '彖'], story: '左邊是糸字旁，很久以前指衣服的邊，像一條線把人和人連起來。人和人能遇見，叫「緣分」。', sentence: '我們能在同一班，真是有緣分。', build: { layout: 'lr', show: ['？', '彖'], answer: '糸', options: ['糸', '金', '木', '氵'], clue: '想一想：像一條線把人連起來，左邊放什麼部首？' } },
      { id: 'h-達', combo: { type: '形聲字', pict: '外面是「辶」，和走路有關；裡面的「幸」念起來有點像「達」。一路走到想去的地方，就是「達」。' }, char: '達', zhuyin: 'ㄉㄚˊ', radical: '辵', strokes: 13, words: ['到達', '表達'], say: '達，表達的達', cloze: '表＿', img: 'arrive.png', options: ['達', '逢', '違', '連'], clue: '這個字的外面是「辶」，裡面是「幸」。', explain: '答案是「達」；「逢」的裡面是「夆」，「違」的裡面是「韋」，「連」的裡面是「車」。', parts: ['辶', '土', '羊'], story: '外面是「辶」，和走路有關，裡面念起來有點像「達」。一路走到目的地，就是「到達」；把心裡的話說清楚，叫「表達」。', sentence: '火車晚上八點會到達臺東。' },
      { id: 'h-慚', combo: { layout: 'lr', parts: [['忄', 'm', '心'], ['斬', 's', '']] }, char: '慚', zhuyin: 'ㄘㄢˊ', radical: '心', strokes: 14, words: ['慚愧', '羞慚'], say: '慚，羞慚的慚', cloze: '羞＿', img: 'ashamed.png', options: ['慚', '斬', '漸', '暫'], clue: '這個字的左邊是豎心旁，右邊是「斬」。', explain: '答案是「慚」；「斬」的左邊沒有部首旁，「漸」的左邊是三點水，「暫」的下面是「日」。', parts: ['忄', '車', '斤'], story: '左邊是豎心旁，和心裡的感覺有關，右邊的「斬」念起來有點像「慚」。心裡覺得做得不好、很不好意思，就是「慚」。', sentence: '他把同學的書弄破了，心裡很慚愧。', build: { layout: 'lr', show: ['？', '斬'], answer: '忄', options: ['忄', '氵', '扌', '木'], clue: '想一想：不好意思是心裡的感覺，左邊放什麼部首？' } },
      { id: 'h-愧', combo: { layout: 'lr', parts: [['忄', 'm', '心'], ['鬼', 's', '']] }, char: '愧', zhuyin: 'ㄎㄨㄟˋ', radical: '心', strokes: 13, words: ['慚愧', '問心無愧'], say: '愧，問心無愧的愧', cloze: '問心無＿', img: 'ashamed.png', options: ['愧', '魁', '塊', '槐'], clue: '這個字的左邊是豎心旁，右邊是「鬼」。', explain: '答案是「愧」；「魁」的右邊是「斗」，「塊」的左邊是土字旁，「槐」的左邊是木字旁。', parts: ['忄', '鬼'], story: '左邊是豎心旁，右邊的「鬼」念起來有點像「愧」。心裡覺得對不起別人、不好意思，就是「愧」。', sentence: '我每天都認真寫作業，問心無愧。', build: { layout: 'lr', show: ['？', '鬼'], answer: '忄', options: ['忄', '土', '木', '扌'], clue: '想一想：覺得對不起別人是心裡的感覺，左邊放什麼部首？' } },
      { id: 'h-慮', combo: { layout: 'tb', parts: [['虍', 's', ''], ['思', 'm', '想']] }, char: '慮', zhuyin: 'ㄌㄩˋ', radical: '心', strokes: 15, words: ['顧慮', '考慮'], say: '慮，考慮的慮', cloze: '考＿', img: 'worry.png', options: ['慮', '盧', '虜', '膚'], clue: '這個字的上面是虎字頭，下面是「思」。', explain: '答案是「慮」；「盧」的下面是「皿」，「虜」的下面是「男」，「膚」的下面是「胃」。', parts: ['虍', '田', '心'], story: '上面是虎字頭，念起來有點像「慮」，下面是「思」，就是想。一直想、反覆的想，就是「考慮」。', sentence: '我考慮了很久，才決定參加比賽。', build: { layout: 'tb', show: ['虍', '？'], answer: '思', options: ['思', '皿', '男', '胃'], clue: '想一想：一直在想事情，下面放什麼？' } },
      { id: 'h-絆', combo: { layout: 'lr', parts: [['糸', 'm', '繩子'], ['半', 's', '']] }, char: '絆', zhuyin: 'ㄅㄢˋ', radical: '糸', strokes: 11, words: ['絆腳石', '絆倒'], say: '絆，絆倒的絆', cloze: '＿倒', img: 'stumbling-stone.png', options: ['絆', '伴', '拌', '判'], clue: '這個字的左邊是糸字旁，右邊是「半」。', explain: '答案是「絆」；「伴」的左邊是人字旁，「拌」的左邊是提手旁，「判」的右邊是立刀。', parts: ['糸', '半'], story: '左邊是糸字旁，和繩子有關，右邊的「半」念起來像「絆」。腳被繩子纏住、走不動，就是「絆」。', sentence: '弟弟被地上的電線絆倒了。', build: { layout: 'lr', show: ['？', '半'], answer: '糸', options: ['糸', '亻', '扌', '木'], clue: '想一想：腳被繩子纏住，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-四川', cloze: true, clozeOptions: ['四川', '南海', '臺北', '花蓮'], word: '四川', meaning: '中國西南邊的一個省，有好幾條大江流過。', example: '麻婆豆腐是有名的＿＿菜，吃起來又麻又辣。', img: 'sichuan.png', options: ['四川', '缽', '租', '化緣'] },
      { id: 'v-富有', cloze: true, clozeOptions: ['富有', '窮困', '懶散', '慚愧'], word: '富有', meaning: '錢很多，生活過得好。', example: '那位商人很＿＿，住在一棟大房子裡。', img: 'rich.png', options: ['富有', '窮困', '研讀', '借宿'] },
      { id: 'v-衣食無缺', cloze: true, clozeOptions: ['衣食無缺', '三餐不繼', '翻山越嶺', '不以為然'], word: '衣食無缺', meaning: '穿的、吃的都不少，日子過得好。', example: '爸爸媽媽努力工作，讓我們過著＿＿＿＿的生活。', img: 'well-off.png', options: ['衣食無缺', '餐風露宿', '絆腳石', '遙遠'] },
      { id: 'v-窮困', cloze: true, clozeOptions: ['窮困', '富有', '舒暢', '整潔'], word: '窮困', meaning: '錢很少，日子過得很辛苦。', example: '他小時候家裡很＿＿，常常吃不飽。', img: 'poor.png', options: ['窮困', '富有', '到達', '準備'] },
      { id: 'v-三餐不繼', cloze: true, clozeOptions: ['三餐不繼', '衣食無缺', '自言自語', '格格不入'], word: '三餐不繼', meaning: '連吃飯都有一頓沒一頓的，生活很辛苦。', example: '颱風毀了農田，有些人家變得＿＿＿＿。', img: 'hungry.png', options: ['三餐不繼', '衣食無缺', '顧慮', '行動'] },
      { id: 'v-研讀', cloze: true, clozeOptions: ['研讀', '丟掉', '撕破', '睡覺'], word: '研讀', meaning: '仔細的看書、思考裡面的道理。', example: '哥哥每天晚上都認真＿＿科學書。', img: 'study.png', options: ['研讀', '化緣', '慚愧', '租'] },
      { id: 'v-遙遠', cloze: true, clozeOptions: ['遙遠', '很近', '短短', '旁邊'], word: '遙遠', meaning: '路程很長，要走很久才會到。', example: '外婆住在＿＿的小島上，要坐好久的船。', img: 'far-away.png', options: ['遙遠', '富有', '借宿', '缽'] },
      { id: 'v-租', cloze: true, clozeOptions: ['租', '丟', '吃', '畫'], word: '租', meaning: '付錢借用別人的東西一段時間。', example: '我們在湖邊＿了一艘小船來划。', img: 'rent-boat.png', options: ['租', '缽', '四川', '行動'] },
      { id: 'v-既', cloze: true, clozeOptions: ['既', '卻', '才', '就'], word: '既', meaning: '和「又」一起用，說出同時有的兩種樣子或兩件事。', example: '這件衣服＿便宜又好看。', img: 'both-ways.png', options: ['既', '租', '缽', '研讀'] },
      { id: 'v-準備', cloze: true, clozeOptions: ['準備', '忘記', '弄丟', '打破'], word: '準備', meaning: '事情開始前，先把要用的東西安排好。', example: '明天要去郊遊，媽媽幫我＿＿了水壺和帽子。', img: 'prepare.png', options: ['準備', '慚愧', '窮困', '到達'] },
      { id: 'v-缽', cloze: true, clozeOptions: ['缽', '鞋', '傘', '筆'], word: '缽', meaning: '和尚用來裝飯菜的碗。', example: '小和尚捧著＿，安安靜靜的排隊吃飯。', img: 'alms-bowl.png', options: ['缽', '租', '研讀', '顧慮'] },
      { id: 'v-化緣', cloze: true, clozeOptions: ['化緣', '跑步', '畫畫', '唱歌'], word: '化緣', meaning: '和尚向別人要食物或錢。', example: '師父拿著缽到村子裡＿＿。', img: 'alms.png', options: ['化緣', '準備', '遙遠', '富有'] },
      { id: 'v-借宿', cloze: true, clozeOptions: ['借宿', '游泳', '跳舞', '考試'], word: '借宿', meaning: '在別人的地方暫時住一晚。', example: '天黑了，旅人到農夫家＿＿一晚。', img: 'lodge.png', options: ['借宿', '研讀', '絆腳石', '窮困'] },
      { id: 'v-不以為然', cloze: true, clozeOptions: ['不以為然', '非常同意', '衣食無缺', '三餐不繼'], word: '不以為然', meaning: '心裡覺得別人說錯了，沒辦法同意。', example: '弟弟說吃糖不會蛀牙，媽媽聽了＿＿＿＿的搖搖頭。', img: 'disagree.png', options: ['不以為然', '翻山越嶺', '化緣', '準備'] },
      { id: 'v-翻山越嶺', cloze: true, clozeOptions: ['翻山越嶺', '衣食無缺', '自言自語', '三餐不繼'], word: '翻山越嶺', meaning: '爬過一座座高高的峰，走過很長的路。', example: '郵差＿＿＿＿，把信送到山上的小村子。', img: 'mountains.png', options: ['翻山越嶺', '不以為然', '借宿', '富有'] },
      { id: 'v-餐風露宿', cloze: true, clozeOptions: ['餐風露宿', '衣食無缺', '格格不入', '雜草叢生'], word: '餐風露宿', meaning: '在野外吃飯、睡覺，旅途很辛苦。', example: '探險隊在沙漠裡＿＿＿＿，走了好多天。', img: 'camp-out.png', options: ['餐風露宿', '衣食無缺', '租', '研讀'] },
      { id: 'v-到達', cloze: true, clozeOptions: ['到達', '離開', '忘記', '準備'], word: '到達', meaning: '人已經在要去的那個地方了。', example: '我們走了兩個小時，終於＿＿山頂。', img: 'arrive.png', options: ['到達', '顧慮', '缽', '四川'] },
      { id: 'v-慚愧', cloze: true, clozeOptions: ['慚愧', '得意', '舒暢', '富有'], word: '慚愧', meaning: '覺得自己做得不好，很不好意思。', example: '我忘了幫忙澆花，覺得很＿＿。', img: 'ashamed.png', options: ['慚愧', '行動', '遙遠', '借宿'] },
      { id: 'v-顧慮', cloze: true, clozeOptions: ['顧慮', '笑聲', '花瓶', '雜物'], word: '顧慮', meaning: '擔心這個、擔心那個，不敢放手去做。', example: '他有很多＿＿，所以一直不敢上臺唱歌。', img: 'worry.png', options: ['顧慮', '到達', '化緣', '窮困'] },
      { id: 'v-絆腳石', cloze: true, clozeOptions: ['絆腳石', '好幫手', '花瓶', '水瓶'], word: '絆腳石', meaning: '擋住路、會讓人跌倒的東西；也比喻擋住事情進行的人或事。', example: '愛睡懶覺，是他進步的＿＿＿。', img: 'stumbling-stone.png', options: ['絆腳石', '富有', '準備', '缽'] },
      { id: 'v-行動', cloze: true, clozeOptions: ['行動', '睡覺', '發呆', '哭泣'], word: '行動', meaning: '真的開始去做，不是只用想的。', example: '想要身體健康，就要馬上＿＿，每天運動。', img: 'take-action.png', options: ['行動', '顧慮', '租', '遙遠'] }
    ],
    charwords: [
      { id: 'cw-川', char: '川', img: 'cw-rivers.png', charMeaning: '河流。', word: '山川', meaning: '高山和河流，也指美麗的風景。', example: '臺灣有許多美麗的＿＿。', options: ['山川', '缺點', '貧窮', '繼續'] },
      { id: 'cw-缺', char: '缺', img: 'cw-weakness.png', charMeaning: '少了一部分、不完整。', word: '缺點', meaning: '不好、需要改進的地方。', example: '每個人都有優點，也有＿＿。', options: ['缺點', '山川', '研究', '出租'] },
      { id: 'cw-窮', char: '窮', img: 'cw-poor-village.png', charMeaning: '沒有錢。', word: '貧窮', meaning: '很沒有錢，生活很苦。', example: '這個村子很＿＿，小朋友沒有鞋子穿。', options: ['貧窮', '備用', '緣分', '表達'] },
      { id: 'cw-繼', char: '繼', img: 'cw-continue.png', charMeaning: '接下去。', word: '繼續', meaning: '不停下來，一直做下去。', example: '下課鐘響了，我們明天再＿＿玩。', options: ['繼續', '考慮', '絆倒', '缺點'] },
      { id: 'cw-研', char: '研', img: 'cw-research.png', charMeaning: '仔細的想、仔細的看。', word: '研究', meaning: '仔細觀察、思考，找出道理。', example: '科學家正在＿＿新的藥。', options: ['研究', '出租', '飯缽', '羞慚'] },
      { id: 'cw-既', char: '既', img: 'cw-since-rain.png', charMeaning: '已經。', word: '既然', meaning: '已經是這樣了。', example: '＿＿下雨了，我們就在家看書吧！', options: ['既然', '繼續', '貧窮', '山川'] },
      { id: 'cw-租', char: '租', img: 'cw-for-rent.png', charMeaning: '付錢借用。', word: '出租', meaning: '把東西借給別人用，向對方收錢。', example: '這間房子要＿＿，一個月一萬元。', options: ['出租', '研究', '表達', '考慮'] },
      { id: 'cw-備', char: '備', img: 'cw-spare.png', charMeaning: '先準備好。', word: '備用', meaning: '先放著，需要時再拿出來用。', example: '書包裡放一枝＿＿的鉛筆。', options: ['備用', '絆倒', '缺點', '緣分'] },
      { id: 'cw-缽', char: '缽', img: 'cw-rice-bowl.png', charMeaning: '和尚用的碗。', word: '飯缽', meaning: '和尚裝飯的碗。', example: '小和尚捧著＿＿去吃午飯。', options: ['飯缽', '出租', '貧窮', '問心無愧'] },
      { id: 'cw-緣', char: '緣', img: 'cw-fate.png', charMeaning: '人和人遇見的關係。', word: '緣分', meaning: '人和人能夠遇見、在一起的機會。', example: '我們能成為好朋友，真是有＿＿。', options: ['緣分', '備用', '山川', '研究'] },
      { id: 'cw-達', char: '達', img: 'cw-express.png', charMeaning: '把意思傳過去。', word: '表達', meaning: '把心裡的想法說出來或畫出來。', example: '她用畫畫來＿＿心裡的感覺。', options: ['表達', '飯缽', '繼續', '既然'] },
      { id: 'cw-慚', char: '慚', img: 'cw-blush.png', charMeaning: '不好意思。', word: '羞慚', meaning: '又害羞又覺得不好意思。', example: '他做錯了事，臉上露出＿＿的表情。', options: ['羞慚', '表達', '出租', '缺點'] },
      { id: 'cw-愧', char: '愧', img: 'cw-clear-heart.png', charMeaning: '覺得對不起別人。', word: '問心無愧', meaning: '摸著良心想一想，覺得沒有做錯事。', example: '我盡力做好每一件事，＿＿＿＿。', options: ['問心無愧', '既然', '研究', '貧窮'] },
      { id: 'cw-慮', char: '慮', img: 'cw-think-over.png', charMeaning: '想、擔心。', word: '考慮', meaning: '仔細想一想再決定。', example: '買東西前，要好好＿＿需不需要。', options: ['考慮', '羞慚', '山川', '飯缽'] },
      { id: 'cw-絆', char: '絆', img: 'cw-trip.png', charMeaning: '纏住腳。', word: '絆倒', meaning: '腳被東西纏住或擋住而跌倒。', example: '走路要小心，別被石頭＿＿了。', options: ['絆倒', '緣分', '既然', '考慮'] }
    ],
    idioms: [
      { id: 'i-川流不息', situationImg: 'id-busy-street.png',
        anim: { bg: 'park', a: { car1: ['🚗', 15, 70, 13], car2: ['🚕', 45, 70, 13], car3: ['🚌', 75, 70, 14], kid: ['🧒', 50, 40, 14] },
          s: [['馬路上，一輛車開過去。', [['in', 'car1'], ['wig', 'car1']]],
            ['後面的車子一輛接著一輛。', [['in', 'car2'], ['in', 'car3']]],
            ['車子來來往往，一直沒有停。', [['bob', 'car1'], ['bob', 'car2'], ['bob', 'car3'], ['shake', 'kid']]]] },
        idiom: '川流不息', char: '川', meaning: '像河水一樣一直流，從來不停，形容人或車子來來往往很多。', example: '放學時間，校門口的家長和學生川流不息。', situation: '馬路上的車子一輛接著一輛，來來往往，一直沒有停。',
        fill: { options: ['百貨公司週年慶，客人＿＿＿＿。', '深夜的街道空空的，一個人也沒有，真是＿＿＿＿。'], clue: '提示：哪一句是說人來來往往、一直不停？', explain: '第一句用得對：客人一直來來往往。第二句一個人也沒有，正好相反。' } },
      { id: 'i-夜以繼日', situationImg: 'id-work-night.png',
        anim: { bg: 'night', a: { moon: ['🌙', 78, 18, 13], man: ['👨', 40, 60, 16], tool: ['🔨', 60, 58, 12] },
          s: [['天黑了，月亮出來了。', [['in', 'moon']]],
            ['叔叔還在努力的修房子。', [['bob', 'man'], ['wig', 'tool']]],
            ['白天做，晚上也接著做，一直沒有休息。', [['spin', 'moon'], ['bow', 'man']]]] },
        idiom: '夜以繼日', char: '繼', meaning: '晚上接著白天做，形容非常努力，一直不休息。', example: '颱風過後，工人夜以繼日的修理電線。', situation: '天黑了，叔叔還在修房子，白天做、晚上也接著做。',
        fill: { options: ['為了趕快做好救人的藥，醫生們＿＿＿＿的工作。', '他每天睡到中午，什麼事都不做，真是＿＿＿＿。'], clue: '提示：哪一句是說一直很努力、不休息？', explain: '第一句用得對：醫生們一直努力工作。第二句什麼事都不做，正好相反。' } },
      { id: 'i-有備無患', situationImg: 'id-umbrella-ready.png',
        anim: {
          fix: { a: { bag: ['🎒', 64, 68, 11] }, s: { 1: [['pop', 'umb'], ['mv', 'umb', [63, 64, 1200]]], 3: [['mv', 'umb', [42, 34, 1200]], ['jump', 'girl']] } },
          bg: 'school', a: { girl: ['👧', 40, 60, 16], umb: ['☂️', 58, 50, 13], cloud: ['🌧️', 70, 18, 14] },
          s: [['出門前，她在書包裡放了一把傘。', [['in', 'girl'], ['pop', 'umb']]],
            ['放學時，突然下起大雨。', [['in', 'cloud'], ['shake', 'cloud']]],
            ['她撐開傘，開開心心的走回家。', [['bob', 'umb'], ['jump', 'girl']]]] },
        idiom: '有備無患', char: '備', meaning: '事情發生以前先準備好，就不怕出問題。', example: '登山時多帶一件外套，有備無患。', situation: '她出門前先帶了傘，放學突然下雨，她一點也不怕。',
        fill: { options: ['考試前多帶一枝鉛筆，＿＿＿＿。', '他什麼都沒帶就去露營，結果又冷又餓，真是＿＿＿＿。'], clue: '提示：哪一句是說先準備好，就不怕出問題？', explain: '第一句用得對：先多帶一枝筆。第二句什麼都沒準備，正好相反。' } },
      { id: 'i-緣木求魚', situationImg: 'id-fish-tree.png',
        anim: { bg: 'park', a: { boy: ['👦', 45, 40, 15], tree: ['🌳', 45, 62, 22], fish: ['🐟', 80, 75, 12] },
          s: [['小男孩爬到樹上。', [['in', 'boy'], ['bob', 'boy']]],
            ['他想在樹上找魚。', [['shake', 'boy']]],
            ['魚在水裡游，樹上當然找不到。', [['in', 'fish'], ['wig', 'fish']]]] },
        idiom: '緣木求魚', char: '緣', meaning: '爬到樹上找魚，比喻方法用錯了，一定得不到想要的結果。', example: '想要考好卻從不讀書，就像緣木求魚。', situation: '小男孩爬到樹上找魚，可是魚在水裡，方法完全用錯了。',
        fill: { options: ['想長高卻每天熬夜、不吃飯，簡直是＿＿＿＿。', '他每天練習投籃，投籃越來越準，真是＿＿＿＿。'], clue: '提示：哪一句是說方法用錯了，得不到想要的結果？', explain: '第一句用得對：熬夜不吃飯，怎麼會長高？第二句方法用對了，正好相反。' } },
      { id: 'i-自慚形穢', situationImg: 'id-feel-small.png',
        anim: {
          fix: { a: { k: ['👧', 74, 60, 14], cup: ['🏆', 74, 28, 10] }, s: { 1: [['jump', 'k'], ['bob', 'cup']], 2: [['bow', 'boy']] } },
          bg: 'room', a: { boy: ['👦', 30, 60, 15], star: ['🌟', 70, 30, 13], champ: ['🏆', 70, 60, 14] },
          s: [['同學拿著獎盃，表現得好棒。', [['in', 'champ'], ['pop', 'star']]],
            ['他覺得自己什麼都比不上別人。', [['bow', 'boy']]],
            ['他低下頭，覺得很不好意思。', [['shake', 'boy']]]] },
        idiom: '自慚形穢', char: '慚', meaning: '覺得自己比不上別人，心裡很不好意思。', example: '看到表哥那麼會畫畫，他不禁自慚形穢。', situation: '同學表現得好棒，他覺得自己比不上，低下頭很不好意思。',
        fill: { options: ['看到姊姊彈琴彈得那麼好，我不禁＿＿＿＿。', '他覺得自己最厲害，到處跟人炫耀，真是＿＿＿＿。'], clue: '提示：哪一句是說覺得自己比不上別人？', explain: '第一句用得對：覺得自己比不上姊姊。第二句覺得自己最厲害，正好相反。' } },
      { id: 'i-處心積慮', situationImg: 'id-plan-trick.png',
        anim: { bg: 'home', a: { cat: ['🐱', 30, 62, 15], think: ['💭', 38, 35, 12], fish: ['🐟', 75, 55, 12] },
          s: [['小貓看著桌上的魚。', [['in', 'cat'], ['in', 'fish']]],
            ['牠想了好久，一直在想偷魚的辦法。', [['pop', 'think'], ['wig', 'cat']]],
            ['牠想了一個又一個辦法，就是要把魚弄到手。', [['jump', 'cat'], ['shake', 'fish']]]] },
        idiom: '處心積慮', char: '慮', meaning: '花了很多心思、想了很久，想要達到目的（常常用在不好的事）。', example: '那個小偷處心積慮，想要偷走博物館的寶石。', situation: '小貓想了好久，一直在想辦法，要把桌上的魚偷到手。',
        fill: { options: ['壞人＿＿＿＿的想騙走老人家的錢。', '他想都沒想，隨手就把垃圾撿起來，真是＿＿＿＿。'], clue: '提示：哪一句是說花了很多心思想做壞事？', explain: '第一句用得對：壞人花很多心思想騙錢。第二句想都沒想，正好相反。' } }
    ],
    fix: [
      { id: 'fx-川', char: '川', wrong: '州', sentence: '這裡的山川好美。', options: ['川', '州', '順'], clue: '這裡是說河流，想一想，哪一個字只有三畫、中間沒有點？', explain: '要改成「川」。高山和河流是「山川」；「州」是加州的州。' },
      { id: 'fx-缺', char: '缺', wrong: '決', sentence: '我的鉛筆盒缺了一塊橡皮擦。', options: ['缺', '決', '快'], clue: '這裡是說少了東西，想一想，哪一個字的左邊是「缶」？', explain: '要改成「缺」。少了東西是「缺」；「決」是決定的決。' },
      { id: 'fx-窮', char: '窮', wrong: '穿', sentence: '他小時候家裡很窮。', options: ['窮', '穿', '空'], clue: '這裡是說沒有錢，想一想，哪一個字的下面有「身」和「弓」？', explain: '要改成「窮」。沒有錢是「窮」；「穿」是穿衣服的穿。' },
      { id: 'fx-繼', char: '繼', wrong: '斷', sentence: '休息一下再繼續跑。', options: ['繼', '斷', '機'], clue: '這裡是說一直做下去，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「繼」。一直做下去是「繼續」；「斷」是斷掉的斷。' },
      { id: 'fx-研', char: '研', wrong: '形', sentence: '科學家在研究火山。', options: ['研', '形', '刑'], clue: '這裡是說仔細觀察找出道理，想一想，哪一個字的左邊是石字旁？', explain: '要改成「研」。仔細觀察找道理是「研究」；「形」是形狀的形。' },
      { id: 'fx-既', char: '既', wrong: '即', sentence: '既然你來了，就一起吃飯吧！', options: ['既', '即', '概'], clue: '這裡是說已經這樣了，想一想，哪一個字的右邊像「无」？', explain: '要改成「既」。已經這樣了是「既然」；「即」是立即的即。' },
      { id: 'fx-租', char: '租', wrong: '組', sentence: '我們在海邊租了一把大陽傘。', options: ['租', '組', '祖'], clue: '這裡是說付錢借用，想一想，哪一個字的左邊是禾字旁？', explain: '要改成「租」。付錢借用是「租」；「組」是組長的組。' },
      { id: 'fx-備', char: '備', wrong: '佈', sentence: '上課前要準備好課本。', options: ['備', '佈', '偏'], clue: '這裡是說先安排好，想一想，哪一個字的右邊下面像「用」？', explain: '要改成「備」。先安排好是「準備」；「佈」是佈置的佈。' },
      { id: 'fx-缽', char: '缽', wrong: '笨', sentence: '和尚拿著缽去化緣。', options: ['缽', '笨', '缸'], clue: '這裡是說和尚裝飯的碗，想一想，哪一個字的左邊是「缶」、右邊是「本」？', explain: '要改成「缽」。和尚裝飯的碗是「缽」；「笨」是笨蛋的笨。' },
      { id: 'fx-緣', char: '緣', wrong: '綠', sentence: '能和你同班，真有緣分。', options: ['緣', '綠', '錄'], clue: '這裡是說人和人遇見的機會，想一想，哪一個字的右邊是「彖」？', explain: '要改成「緣」。人和人遇見的機會是「緣分」；「綠」是綠色的綠。' },
      { id: 'fx-達', char: '達', wrong: '違', sentence: '我們終於到達山頂了。', options: ['達', '違', '逢'], clue: '這裡是說走到了地方，想一想，哪一個字的裡面是「幸」？', explain: '要改成「達」。走到了地方是「到達」；「違」是違反的違。' },
      { id: 'fx-慚', char: '慚', wrong: '漸', sentence: '他打破了窗戶，覺得很慚愧。', options: ['慚', '漸', '斬'], clue: '這裡是說不好意思，想一想，哪一個字的左邊是豎心旁？', explain: '要改成「慚」。不好意思是「慚愧」；「漸」是漸漸的漸。' },
      { id: 'fx-愧', char: '愧', wrong: '塊', sentence: '我沒有說謊，問心無愧。', options: ['愧', '塊', '魁'], clue: '這裡是說心裡覺得對不起，想一想，哪一個字的左邊是豎心旁？', explain: '要改成「愧」。心裡沒有做錯事是「問心無愧」；「塊」是一塊蛋糕的塊。' },
      { id: 'fx-慮', char: '慮', wrong: '膚', sentence: '這件事我要考慮一下。', options: ['慮', '膚', '盧'], clue: '這裡是說仔細想一想，想一想，哪一個字的下面是「思」？', explain: '要改成「慮」。仔細想一想是「考慮」；「膚」是皮膚的膚。' },
      { id: 'fx-絆', char: '絆', wrong: '伴', sentence: '小狗被繩子絆倒了。', options: ['絆', '伴', '拌'], clue: '這裡是說腳被纏住，想一想，哪一個字的左邊是糸字旁？', explain: '要改成「絆」。腳被纏住跌倒是「絆倒」；「伴」是同伴的伴。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿點」是不好、要改進的地方。', sentence: '粗心是我的＿點。', frame: '＿點', options: ['缺', '決'], answer: '缺', clue: '提示：這個字的左邊是「缶」。', explain: '答案是「缺」；「決」是決定的決，左邊是三點水。' },
      { id: 's2', meaning: '「＿定」是想好要怎麼做。', sentence: '我＿定明天早起跑步。', frame: '＿定', options: ['決', '缺'], answer: '決', clue: '提示：這個字的左邊是三點水。', explain: '答案是「決」；「缺」是缺點的缺，左邊是「缶」。' },
      { id: 's3', meaning: '「＿究」是仔細觀察、思考。', sentence: '哥哥在＿究螞蟻怎麼搬東西。', frame: '＿究', options: ['研', '形'], answer: '研', clue: '提示：這個字的左邊是石字旁。', explain: '答案是「研」；「形」是形狀的形，右邊是三撇。' },
      { id: 's4', meaning: '「＿狀」是東西的樣子。', sentence: '這塊餅乾的＿狀像星星。', frame: '＿狀', options: ['形', '研'], answer: '形', clue: '提示：這個字的右邊是三撇。', explain: '答案是「形」；「研」是研究的研，左邊是石字旁。' },
      { id: 's5', meaning: '「出＿」是借給別人用，向對方收錢。', sentence: '這輛腳踏車要出＿。', frame: '出＿', options: ['租', '組'], answer: '租', clue: '提示：這個字的左邊是禾字旁。', explain: '答案是「租」；「組」是組長的組，左邊是糸字旁。' },
      { id: 's6', meaning: '「＿長」是帶領一小群同學的人。', sentence: '老師請她當我們這一組的＿長。', frame: '＿長', options: ['組', '租'], answer: '組', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「組」；「租」是出租的租，左邊是禾字旁。' },
      { id: 's7', meaning: '「＿分」是人和人遇見的機會。', sentence: '我們能當好朋友，真有＿分。', frame: '＿分', options: ['緣', '綠'], answer: '緣', clue: '提示：這個字的右邊是「彖」。', explain: '答案是「緣」；「綠」是綠色的綠，右邊是「录」。' },
      { id: 's8', meaning: '「＿色」是小草和樹葉的顏色。', sentence: '春天到了，山上一片＿色。', frame: '＿色', options: ['綠', '緣'], answer: '綠', clue: '提示：這個字的右邊是「录」。', explain: '答案是「綠」；「緣」是緣分的緣，右邊是「彖」。' },
      { id: 's9', meaning: '「＿愧」是覺得自己做得不好。', sentence: '我忘了朋友的生日，覺得很＿愧。', frame: '＿愧', options: ['慚', '漸'], answer: '慚', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「慚」；「漸」是漸漸的漸，左邊是三點水。' },
      { id: 's10', meaning: '「逐＿」是一點一點、慢慢的。', sentence: '天氣逐＿變冷了。', frame: '逐＿', options: ['漸', '慚'], answer: '漸', clue: '提示：這個字的左邊是三點水。', explain: '答案是「漸」；「慚」是慚愧的慚，左邊是豎心旁。' },
      { id: 's11', meaning: '「＿倒」是腳被纏住跌倒。', sentence: '小心不要被樹根＿倒。', frame: '＿倒', options: ['絆', '伴'], answer: '絆', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「絆」；「伴」是同伴的伴，左邊是人字旁。' },
      { id: 's12', meaning: '「同＿」是一起做事的人。', sentence: '我和同＿一起去爬山。', frame: '同＿', options: ['伴', '絆'], answer: '伴', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「伴」；「絆」是絆倒的絆，左邊是糸字旁。' }
    ],
    listen: [
      { id: 'l1', text: '錢很少，日子過得很辛苦。', answer: 0, options: [{ text: '窮困', img: 'poor.png' }, { text: '富有', img: 'rich.png' }, { text: '到達', img: 'arrive.png' }, { text: '缽', img: 'alms-bowl.png' }] },
      { id: 'l2', text: '仔細的看書、思考裡面的道理。', answer: 0, options: [{ text: '研讀', img: 'study.png' }, { text: '借宿', img: 'lodge.png' }, { text: '化緣', img: 'alms.png' }, { text: '行動', img: 'take-action.png' }] },
      { id: 'l3', text: '付錢借用別人的東西一段時間。', answer: 0, options: [{ text: '租', img: 'rent-boat.png' }, { text: '準備', img: 'prepare.png' }, { text: '慚愧', img: 'ashamed.png' }, { text: '遙遠', img: 'far-away.png' }] },
      { id: 'l4', text: '和尚向別人要食物或錢。', answer: 0, options: [{ text: '化緣', img: 'alms.png' }, { text: '研讀', img: 'study.png' }, { text: '顧慮', img: 'worry.png' }, { text: '四川', img: 'sichuan.png' }] },
      { id: 'l5', text: '心裡覺得別人說錯了，沒辦法同意。', answer: 0, options: [{ text: '不以為然', img: 'disagree.png' }, { text: '翻山越嶺', img: 'mountains.png' }, { text: '衣食無缺', img: 'well-off.png' }, { text: '絆腳石', img: 'stumbling-stone.png' }] },
      { id: 'l6', text: '覺得自己做得不好，很不好意思。', answer: 0, options: [{ text: '慚愧', img: 'ashamed.png' }, { text: '富有', img: 'rich.png' }, { text: '租', img: 'rent-boat.png' }, { text: '到達', img: 'arrive.png' }] },
      { id: 'l7', text: '擔心這個、擔心那個，不敢放手去做。', answer: 0, options: [{ text: '顧慮', img: 'worry.png' }, { text: '行動', img: 'take-action.png' }, { text: '借宿', img: 'lodge.png' }, { text: '窮困', img: 'poor.png' }] },
      { id: 'l8', text: '真的開始去做，不是只用想的。', answer: 0, options: [{ text: '行動', img: 'take-action.png' }, { text: '顧慮', img: 'worry.png' }, { text: '缽', img: 'alms-bowl.png' }, { text: '餐風露宿', img: 'camp-out.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼了', noun: '做什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出怎麼了，說說看。',
      /* 短語一：什麼＋怎麼了＋了，就＋做什麼（課文寫窮和尚的打算，這裡換成自己寫的例子） */
      intro: { example: '口渴了，就喝水', img: 'pl-drink.png',
        parts: [{ text: '口' }, { text: '渴', role: '怎麼了' }, { text: '了，就' }, { text: '喝水', role: '做什麼' }],
        explain: '先說什麼東西，再說它怎麼了，加上「了，就」，最後說接著要做的事。' },
      pick: [
        { id: 'ph1', img: 'pl-drink.png', before: '口', join: '了，就', noun: '喝水', ask: '口怎麼了，就喝水', look: '再看看圖片，小朋友跑完步，嘴巴乾乾的。', options: ['渴', '大', '甜', '苦'], clue: '提示：嘴巴乾乾的，很想喝東西。', explain: '答案是「渴」，是「口渴了，就喝水」。' },
        { id: 'ph2', img: 'pl-hungry.png', before: '肚子', join: '了，就', noun: '吃飯', ask: '肚子怎麼了，就吃飯', look: '再看看圖片，肚子咕嚕咕嚕叫。', options: ['餓', '飽', '大', '痛'], clue: '提示：肚子咕嚕叫，很想吃東西。', explain: '答案是「餓」，是「肚子餓了，就吃飯」。' },
        { id: 'ph3', img: 'pl-dark.png', before: '天', join: '了，就', noun: '開燈', ask: '天怎麼了，就開燈', look: '再看看圖片，窗外看不到太陽，房間暗暗的。', options: ['黑', '亮', '藍', '熱'], clue: '提示：太陽下山，看不清楚了。', explain: '答案是「黑」，是「天黑了，就開燈」。' },
        { id: 'ph4', img: 'pl-cold.png', before: '身體', join: '了，就', noun: '穿外套', ask: '身體怎麼了，就穿外套', look: '再看看圖片，小朋友抱著手臂發抖。', options: ['冷', '熱', '胖', '高'], clue: '提示：發抖，要穿多一點。', explain: '答案是「冷」，是「身體冷了，就穿外套」。' },
        { id: 'ph5', img: 'pl-dirty-shirt.png', before: '衣服', join: '了，就', noun: '拿去洗', ask: '衣服怎麼了，就拿去洗', look: '再看看圖片，衣服上沾滿了泥巴。', options: ['髒', '新', '乾', '小'], clue: '提示：衣服上有泥巴，不乾淨。', explain: '答案是「髒」，是「衣服髒了，就拿去洗」。' },
        { id: 'ph6', img: 'pl-long-hair.png', before: '頭髮', join: '了，就', noun: '去剪', ask: '頭髮怎麼了，就去剪', look: '再看看圖片，頭髮都蓋住眼睛了。', options: ['長', '短', '黑', '少'], clue: '提示：頭髮蓋住眼睛，變得怎麼樣？', explain: '答案是「長」，是「頭髮長了，就去剪」。' },
        { id: 'ph7', img: 'pl-rain-stop.png', before: '雨', join: '了，就', noun: '出門', ask: '雨怎麼了，就出門', look: '再看看圖片，天上出現彩虹，地上不再有雨滴。', options: ['停', '大', '多', '冷'], clue: '提示：不再下雨了。', explain: '答案是「停」，是「雨停了，就出門」。' },
        { id: 'ph8', img: 'pl-sleepy.png', before: '眼睛', join: '了，就', noun: '上床睡覺', ask: '眼睛怎麼了，就上床睡覺', look: '再看看圖片，小朋友一直打哈欠，眼皮快要閉起來。', options: ['痠', '亮', '大', '圓'], clue: '提示：眼睛累累的、不舒服。', explain: '答案是「痠」，是「眼睛痠了，就上床睡覺」。' }
      ],
      say: [],
      /* 第二個短語：一＋量詞＋什麼（課文的「一個水瓶、一部佛經」） */
      phrase2: {
        intro: { example: '一部佛經', img: 'pq-sutra.png',
          parts: [{ text: '一', role: '一' }, { text: '部', role: '量詞' }, { text: '佛經', role: '什麼' }],
          explain: '先說「一」，再說合適的量詞，最後說是什麼東西。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-sutra.png', before: '一', join: '', noun: '佛經', ask: '一什麼佛經', look: '再看看圖片，和尚手上捧著很厚的經書。', options: ['部', '隻', '條', '朵'], clue: '提示：一整套很厚的書，可以用這個量詞。', explain: '答案是「部」，完整的短語是「一部佛經」。' },
          { id: 'p2-pq2', img: 'pq-boat.png', before: '一', join: '', noun: '船', ask: '一什麼船', look: '再看看圖片，海上有一艘大船。', options: ['艘', '隻', '張', '本'], clue: '提示：船常用的量詞，左邊是舟字旁。', explain: '答案是「艘」，完整的短語是「一艘船」。' },
          { id: 'p2-pq3', img: 'pq-temple.png', before: '一', join: '', noun: '小廟', ask: '一什麼小廟', look: '再看看圖片，山邊有一座小小的廟。', options: ['間', '條', '朵', '枝'], clue: '提示：房子、廟、教室常用的量詞。', explain: '答案是「間」，完整的短語是「一間小廟」。' },
          { id: 'p2-pq4', img: 'pq-mountain.png', before: '一', join: '', noun: '高山', ask: '一什麼高山', look: '再看看圖片，前面有一座高高的山。', options: ['座', '條', '張', '本'], clue: '提示：山、橋、城市常用的量詞。', explain: '答案是「座」，完整的短語是「一座高山」。' },
          { id: 'p2-pq5', img: 'pq-road.png', before: '一', join: '', noun: '小路', ask: '一什麼小路', look: '再看看圖片，彎彎的小路長長的。', options: ['條', '朵', '本', '張'], clue: '提示：長長的東西，像路、河、魚，用這個量詞。', explain: '答案是「條」，完整的短語是「一條小路」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-sutra.png', parts: ['一', '部', '佛經'] },
          { id: 'pq2', img: 'pq-boat.png', parts: ['一', '艘', '船'] },
          { id: 'pq3', img: 'pq-temple.png', parts: ['一', '間', '小廟'] },
          { id: 'pq4', img: 'pq-mountain.png', parts: ['一', '座', '高山'] },
          { id: 'pq5', img: 'pq-road.png', parts: ['一', '條', '小路'] }
        ]
      },
      words: [
        { word: '立刻', meaning: '馬上，一點也不拖。', img: 'right-away.png' },
        { word: '實現', meaning: '把心裡想的事真的做到。', img: 'dream-come-true.png' }
      ],
      choose: [
        { id: 'pw1', word: '立刻', options: ['聽到媽媽叫我，我立刻跑過去。', '我立刻了一本書。'], clue: '提示：想一想，「立刻」是不是馬上的意思？', explain: '第一句用得對：一聽到就馬上跑過去。「立刻了一本書」說不通。' },
        { id: 'pw2', word: '實現', options: ['我努力練習，終於實現了當選手的願望。', '我實現了一碗麵。'], clue: '提示：想一想，「實現」是不是把想做的事真的做到？', explain: '第一句用得對：真的當上了選手。吃麵不能說「實現」。' }
      ],
      make: [
        { id: 'pm1', word: '立刻', clue: '提示：想想看，聽到或看到什麼，你會馬上去做一件事？', model: '電話一響，我立刻去接。' },
        { id: 'pm2', word: '實現', clue: '提示：想想看，你有什麼願望，想要真的做到？', model: '我每天存零用錢，希望實現買腳踏車的願望。' }
      ]
    },
    pattern: [
      { key: 'jiyou', id: 'jy', title: '既……又……', img: 'jiyou.png',
        meaning: '用「既」和「又」說出一個人或東西同時有的兩種樣子。',
        examples: ['這碗湯既好喝又營養。'],
        match: [
          { id: 'pt-jy-m1', img: 'pt-apple.png', front: '這顆蘋果', options: ['既香甜又多汁。', '既壞掉又被吃掉。', '既在桌上又在天上。'], clue: '提示：好吃的蘋果，同時有哪兩種樣子？', explain: '答案是「既香甜又多汁」：說出蘋果同時有的兩種好樣子。' },
          { id: 'pt-jy-m2', img: 'pt-friend.png', front: '我的好朋友', options: ['既聰明又善良。', '既睡覺又跑步。', '既是小狗又是小貓。'], clue: '提示：好朋友同時有哪兩種好樣子？', explain: '答案是「既聰明又善良」：說出好朋友同時有的兩種樣子。' },
          { id: 'pt-jy-m3', img: 'pt-coat.png', front: '這件外套', options: ['既輕巧又保暖。', '既會飛又會游泳。', '既吃飯又喝水。'], clue: '提示：好的外套，同時有哪兩種樣子？', explain: '答案是「既輕巧又保暖」：說出外套同時有的兩種好樣子。' }
        ],
        conj: [
          { id: 'pt-jy-c1', full: '妹妹既可愛又乖巧。', img: 'pt-sister.png', sentence: '妹妹＿可愛＿乖巧。', options: ['既……又……', '……因此……', '……於是……'], clue: '提示：妹妹同時有兩種樣子。數數看有幾個空格。', explain: '答案是「既……又……」：妹妹既可愛又乖巧。' },
          { id: 'pt-jy-c2', full: '這座公園既乾淨又安靜。', img: 'pt-park.png', sentence: '這座公園＿乾淨＿安靜。', options: ['既……又……', '……因此……', '……於是……'], clue: '提示：公園同時有兩種樣子。數數看有幾個空格。', explain: '答案是「既……又……」：公園既乾淨又安靜。' },
          { id: 'pt-jy-c3', full: '這隻小狗既活潑又聽話。', img: 'pt-puppy.png', sentence: '這隻小狗＿活潑＿聽話。', options: ['既……又……', '……因此……', '……於是……'], clue: '提示：小狗同時有兩種樣子。數數看有幾個空格。', explain: '答案是「既……又……」：小狗既活潑又聽話。' }
        ],
        half: [
          { id: 'pt-jy-h1', front: '奶奶做的饅頭', clue: '提示：饅頭同時有哪兩種樣子？記得要說「既」和「又」。', model: '既鬆軟又香甜。' },
          { id: 'pt-jy-h2', front: '我們的老師', clue: '提示：老師同時有哪兩種樣子？記得要說「既」和「又」。', model: '既溫柔又有耐心。' }
        ],
        whole: [
          { id: 'pt-jy-w1', clue: '提示：選一個人或東西，用「既」和「又」說出它的兩種樣子。', model: '我的新書包既漂亮又好用。' }
        ] },
      { key: 'faner', id: 'fe', title: '……反而……', img: 'faner.png',
        meaning: '本來以為會這樣，結果卻變成相反的情形，用「反而」說出來。',
        examples: ['他想幫忙，反而越幫越忙。'],
        match: [
          { id: 'pt-fe-m1', img: 'pt-fix-toy.png', front: '弟弟想把玩具修好，', options: ['反而把它弄壞了。', '反而去吃蛋糕。', '反而天空很藍。'], clue: '提示：想修好，結果卻變成相反的樣子。', explain: '答案是「反而把它弄壞了」：想修好卻弄壞，結果和想的相反。' },
          { id: 'pt-fe-m2', img: 'pt-shortcut.png', front: '我想抄近路早點到，', options: ['反而迷路，更晚才到。', '反而喜歡畫畫。', '反而吃了三碗飯。'], clue: '提示：想早點到，結果卻怎麼了？', explain: '答案是「反而迷路，更晚才到」：想早到卻更晚到，結果相反。' },
          { id: 'pt-fe-m3', img: 'pt-scare.png', front: '我想偷偷嚇妹妹，', options: ['反而被她嚇了一跳。', '反而跑去洗個澡。', '反而下起大雨。'], clue: '提示：想嚇別人，結果卻變成什麼樣子？', explain: '答案是「反而被她嚇了一跳」：想嚇人卻被嚇，結果相反。' }
        ],
        conj: [
          { id: 'pt-fe-c1', full: '吃了藥以後，他的感冒沒有好，反而更嚴重了。', img: 'pt-sick.png', sentence: '吃了藥以後，他的感冒沒有好，＿＿更嚴重了。', options: ['……反而……', '……因此……', '……於是……'], clue: '提示：本來應該變好，結果卻變得更糟。數數看有幾個空格。', explain: '答案是「……反而……」：沒有變好，卻更嚴重，結果相反。' },
          { id: 'pt-fe-c2', full: '風沒有變小，反而吹得更大了。', img: 'pt-wind.png', sentence: '風沒有變小，＿＿吹得更大了。', options: ['……反而……', '……因此……', '……於是……'], clue: '提示：以為風會變小，結果卻變大。數數看有幾個空格。', explain: '答案是「……反而……」：風沒變小，卻更大，結果相反。' },
          { id: 'pt-fe-c3', full: '他越想快點寫完，反而錯得越多。', img: 'pt-hurry.png', sentence: '他越想快點寫完，＿＿錯得越多。', options: ['……反而……', '……因此……', '……於是……'], clue: '提示：想快點寫完，結果卻寫錯更多。數數看有幾個空格。', explain: '答案是「……反而……」：想快卻錯得更多，結果相反。' }
        ],
        half: [
          { id: 'pt-fe-h1', front: '我一直擔心考試，', clue: '提示：太擔心了，結果卻怎麼了？記得要說「反而」。', model: '反而睡不好，頭昏昏的。' },
          { id: 'pt-fe-h2', front: '他把水澆得太多，', clue: '提示：澆太多水，花會變得怎麼樣？記得要說「反而」。', model: '反而讓花枯掉了。' }
        ],
        whole: [
          { id: 'pt-fe-w1', clue: '提示：先說本來想怎麼做，再用「反而」說出相反的結果。', model: '我想讓房間涼一點，打開窗戶反而更熱了。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇，想知道答案。', example: '課文裡窮和尚問富和尚要不要一起去，用問句讓人想知道他的回答。',
          show: { sentence: '路這麼遠，他真的走得到嗎？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道窮和尚最後到了哪裡嗎？', answer: true, clue: '提示：這句話有沒有用問句，引起別人的好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '窮和尚走了一年多。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['他為什麼一直不出發呢？', '他一直沒有出發。'], clue: '提示：哪一句是在問問題？', explain: '「他為什麼一直不出發呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p2', options: ['只帶一個水瓶，夠用嗎？', '他只帶一個水瓶。'], clue: '提示：找找看，哪一句有問號？', explain: '「只帶一個水瓶，夠用嗎？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p3', options: ['南海到底有多遠呢？', '南海很遠。', '南海像天邊一樣遠。'], clue: '提示：哪一句是在問問題？', explain: '「南海到底有多遠呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p4', options: ['你有想做卻還沒做的事嗎？', '我想學畫畫。', '我明天開始畫畫。'], clue: '提示：找找看，哪一句有問號？', explain: '「你有想做卻還沒做的事嗎？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p5', options: ['他帶回來的禮物是什麼呢？', '他帶回一個禮物。', '禮物放在桌上。', '禮物很重。'], clue: '提示：哪一句是在問問題？', explain: '「他帶回來的禮物是什麼呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p6', options: ['為什麼想太多反而做不成呢？', '他想了很多。', '他還在想。', '他想到睡著了。'], clue: '提示：找找看，哪一句有問號？', explain: '「為什麼想太多反而做不成呢？」是設問：用問句引起好奇。' }
          ] },
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞，隔開來重複說好幾次，讀起來有節奏。', example: '課文說「一個很富有」、「一個很窮困」，「一個」說了兩次。',
          show: { sentence: '一個愛唱歌，一個愛畫畫，一個愛跳舞。', mark: ['一個'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '他想來想去，看來看去，還是決定不去。', answer: true, mark: ['來', '去'], clue: '提示：找找看，有沒有同樣的字隔開來說了好幾次？', explain: '是類疊：「來」和「去」隔開來說了好幾次。' },
            { id: 'rh-rp-y2', sentence: '他想了很久，決定不去。', answer: false, clue: '提示：仔細聽，有沒有同樣的詞一直重複？', explain: '不是類疊：這句話沒有重複的說法。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['一步一步往前走，終於到了南海。', '他終於到了南海。'], mark: ['一步'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「一步」說了兩次，是類疊。' },
            { id: 'rh-rp-p2', options: ['走累了休息，休息好了再走。', '他走路去。'], mark: ['休息', '走'], clue: '提示：仔細聽，哪一句有同樣的詞隔開來說了好幾次？', explain: '「休息」和「走」都說了兩次，是類疊。' },
            { id: 'rh-rp-p3', options: ['有人坐船，有人騎馬，有人走路。', '大家用不同的方法出門。', '路像一條長長的帶子。'], mark: ['有人'], clue: '提示：哪一句有同樣的詞說了好幾次？', explain: '「有人」說了三次，是類疊。' },
            { id: 'rh-rp-p4', options: ['一座山又一座山，一條河又一條河。', '他走過很多地方。', '山像一個巨人。'], mark: ['一座山', '一條河'], clue: '提示：仔細聽，哪一句有重複的詞？', explain: '「一座山」、「一條河」都說了兩次，是類疊。' },
            { id: 'rh-rp-p5', options: ['今天想一想，明天想一想，結果都沒做。', '他一直沒有做。', '他的計畫像一張白紙。', '他坐在椅子上。'], mark: ['想一想'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「想一想」說了兩次，是類疊。' },
            { id: 'rh-rp-p6', options: ['說做就做，說走就走，他從不拖拖拉拉。', '他做事很快。', '他像一陣風。', '他出門了。'], mark: ['說', '就'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「說」和「就」都說了兩次，是類疊。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '他為什麼能走到那麼遠的地方呢？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh2', sentence: '你相信只帶一個缽就能走到南海嗎？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh3', sentence: '一天走一點，一天走一點，終於走到了。', answer: '類疊', clue: '提示：找找看，有沒有同樣的詞說了好幾次？', explain: '答案是「類疊」：「一天走一點」說了兩次。' },
        { id: 'rh4', sentence: '有時颳風，有時下雨，他還是一直走。', answer: '類疊', clue: '提示：仔細聽，有沒有重複的詞，讀起來很有節奏？', explain: '答案是「類疊」：「有時」說了兩次。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S02 = d; }
})(this);

/* 三下第 8 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['小綠人和兩個小朋友', '小綠人和交通警察', '小紅人和司機', '老師和全班同學'], paras: [1, 2], why: '課文是小綠人自己說的，中間聽到兩個小朋友在交談。' },
      { id: 'wh-shi', key: '事', options: ['小綠人認真守護行人過馬路', '小綠人和小紅人吵架', '小朋友在馬路上玩', '警察在抓壞人'], paras: [3, 4], why: '小綠人引導行人安全穿越馬路，天天認真守護行人。' },
      { id: 'wh-time', key: '時', options: ['今天早晨', '昨天晚上', '很久很久以前', '放學以後'], paras: [2, 2], why: '課文說「今天早晨」，小綠人聽到小朋友在交談。' },
      { id: 'wh-di', key: '地', options: ['馬路口', '學校教室', '公園', '小綠人的家'], paras: [1, 1], why: '小綠人天天站在馬路口，引導行人過馬路。' },
      { id: 'wh-wu', key: '物', options: ['行人穿越道的小綠人燈', '腳踏車', '公車', '雨傘'], paras: [1, 3], why: '整篇都在說行人號誌燈裡的小綠人和小紅人。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qj: 'extract', qi: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['白天、夜晚、晴天、雨天，是不是每一種時間和天氣都說到了？', '小綠人在這些時候，都在做什麼？'], why: '不管什麼時間、什麼天氣，小綠人都在路口守護行人，表示它工作很認真，從來不休息。' }
    },
    talkChoices: {
      k1: { good: ['我會等小綠人出現，再走斑馬線過馬路。', '我會先看左右有沒有車，再跟著小綠人走。'], bad: ['我看到紅燈快要變了，就用力衝過去。', '我會邊走邊看手機，這樣才不會覺得無聊。'], why: '「用力衝過去」很容易被車撞；「邊走邊看手機」會看不到車，兩個都不安全。' },
      k2: { good: ['我想戴上一頂帽子，因為下雨天也很帥。', '我想穿上披風，因為這樣像超人一樣。'], bad: ['我想把小綠人打扮得漂亮一點點。', '我覺得小綠人很可愛，因為它走得很快。'], why: '題目問打扮成什麼造型、為什麼。「漂亮一點」沒有說什麼造型；「很可愛」沒有說要怎麼打扮。' }
    },
    hanzi: [
      { id: 'h-護', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['蒦', 's', '']] }, char: '護', zhuyin: 'ㄏㄨˋ', radical: '言', strokes: 21, words: ['守護者', '保護'], say: '護，保護的護', cloze: '保＿', img: 'guardian.png', options: ['護', '獲', '穫', '誰'], clue: '這個字的左邊是言字旁，右邊是「蒦」。', explain: '答案是「護」；「獲」的左邊是犬字旁，「穫」的左邊是禾字旁，「誰」的右邊是「隹」。', parts: ['言', '蒦'], story: '左邊是言字旁，右邊的「蒦」念起來有點像「護」。開口提醒、伸手照顧，不讓別人受傷，就是「護」。', sentence: '小鳥媽媽張開翅膀保護小鳥。', build: { layout: 'lr', show: ['？', '蒦'], answer: '言', options: ['言', '犭', '禾', '木'], clue: '想一想：保護別人常常要開口提醒，左邊放和說話有關的部首。' } },
      { id: 'h-者', combo: { type: '會意字', pict: '上面像「老」的頭，下面是「日」。後來用來說「……的人」，像讀者、記者。' }, char: '者', zhuyin: 'ㄓㄜˇ', radical: '老', strokes: 8, words: ['守護者', '記者'], say: '者，記者的者', cloze: '記＿', img: 'guardian.png', options: ['者', '著', '都', '煮'], clue: '這個字的上面像「老」的頭，下面是「日」，旁邊和下面都沒有別的東西。', explain: '答案是「者」；「著」的上面多了草字頭，「都」的右邊多了「阝」，「煮」的下面多了四點火。', parts: ['耂', '日'], story: '上面像「老」的頭，下面是「日」。這個字常常放在後面，說「做這件事的人」，像記者、讀者、守護者。', sentence: '記者來學校採訪我們。' },
      { id: 'h-展', combo: { type: '形聲字', pict: '外面是「尸」，像一個人伸開身體，下面像衣服的「衣」。把東西打開、攤開給人看，就是「展」。' }, char: '展', zhuyin: 'ㄓㄢˇ', radical: '尸', strokes: 10, words: ['展現', '展覽'], say: '展，展覽的展', cloze: '＿覽', img: 'show-skill.png', options: ['展', '屁', '尾', '居'], clue: '這個字的外面是「尸」，裡面的下半部像「衣」。', explain: '答案是「展」；「屁」的裡面是「比」，「尾」的裡面是「毛」，「居」的裡面是「古」。', parts: ['尸', '衣'], story: '外面是「尸」，像一個人把身體伸開，下面像衣服的「衣」。把衣服攤開、把東西擺出來給人看，就是「展」。', sentence: '我們去美術館看畫展。' },
      { id: 'h-潑', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['發', 's', '']] }, char: '潑', zhuyin: 'ㄆㄛ', radical: '水', strokes: 15, words: ['活潑', '潑水'], say: '潑，潑水的潑', cloze: '＿水', img: 'lively.png', options: ['潑', '發', '撥', '廢'], clue: '這個字的左邊是三點水，右邊是「發」。', explain: '答案是「潑」；「發」沒有三點水，「撥」的左邊是提手旁，「廢」的外面是「广」。', parts: ['氵', '發'], story: '左邊是三點水，和水有關，右邊的「發」念起來有點像「潑」。把水用力倒出去、灑出去，就是「潑」。', sentence: '潑水節大家玩得好開心。', build: { layout: 'lr', show: ['？', '發'], answer: '氵', options: ['氵', '扌', '木', '口'], clue: '想一想：把水用力灑出去，左邊放什麼部首？' } },
      { id: 'h-芒', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['亡', 's', '']] }, char: '芒', zhuyin: 'ㄇㄤˊ', radical: '艸', strokes: 7, words: ['光芒', '芒草'], say: '芒，芒草的芒', cloze: '＿草', img: 'glow.png', options: ['芒', '忙', '盲', '茫'], clue: '這個字的上面是草字頭，下面是「亡」。', explain: '答案是「芒」；「忙」的左邊是豎心旁，「盲」的下面是「目」，「茫」的下面多了三點水。', parts: ['艹', '亡'], story: '上面是草字頭，下面的「亡」念起來像「芒」。草尖上細細的刺，像光一樣向四面射出去，所以也說「光芒」。', sentence: '秋天的山坡上開滿白白的芒草。', build: { layout: 'tb', show: ['？', '亡'], answer: '艹', options: ['艹', '竹', '宀', '雨'], clue: '想一想：芒草是一種植物，上面放什麼部首？' } },
      { id: 'h-談', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['炎', 's', '']] }, char: '談', zhuyin: 'ㄊㄢˊ', radical: '言', strokes: 15, words: ['交談', '談話'], say: '談，談話的談', cloze: '＿話', img: 'chat.png', options: ['談', '淡', '痰', '毯'], clue: '這個字的左邊是言字旁，右邊是「炎」。', explain: '答案是「談」；「淡」的左邊是三點水，「痰」的外面是病字頭，「毯」的左邊是「毛」。', parts: ['言', '炎'], story: '左邊是言字旁，和說話有關，右邊的「炎」念起來有點像「談」。大家坐下來你一句、我一句，就是「談」。', sentence: '老師找我去辦公室談話。', build: { layout: 'lr', show: ['？', '炎'], answer: '言', options: ['言', '氵', '火', '毛'], clue: '想一想：聊天要開口說話，左邊放什麼部首？' } },
      { id: 'h-秩', combo: { layout: 'lr', parts: [['禾', 'm', '稻子'], ['失', 's', '']] }, char: '秩', zhuyin: 'ㄓˋ', radical: '禾', strokes: 10, words: ['秩序', '守秩序'], say: '秩，秩序的秩', cloze: '＿序', img: 'queue.png', options: ['秩', '跌', '秋', '鐵'], clue: '這個字的左邊是禾字旁，右邊是「失」。', explain: '答案是「秩」；「跌」的左邊是足字旁，「秋」的右邊是「火」，「鐵」的左邊是金字旁。', parts: ['禾', '失'], story: '左邊是禾字旁，像一株稻子，右邊的「失」念起來有點像「秩」。稻子收成以後，要一捆一捆排得整整齊齊，就是「秩」。', sentence: '排隊買票要守秩序。', build: { layout: 'lr', show: ['？', '失'], answer: '禾', options: ['禾', '足', '金', '木'], clue: '想一想：很久以前，稻子要一捆一捆排整齊，左邊放什麼部首？' } },
      { id: 'h-倍', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['咅', 's', '']] }, char: '倍', zhuyin: 'ㄅㄟˋ', radical: '人', strokes: 10, words: ['精神百倍', '加倍'], say: '倍，加倍的倍', cloze: '加＿', img: 'full-energy.png', options: ['倍', '陪', '賠', '培'], clue: '這個字的左邊是單人旁，右邊是「咅」。', explain: '答案是「倍」；「陪」的左邊是「阝」，「賠」的左邊是「貝」，「培」的左邊是土字旁。', parts: ['亻', '咅'], story: '左邊是單人旁，右邊的「咅」念起來有點像「倍」。一個變兩個、兩個變四個，越來越多，就是「倍」。', sentence: '今天的作業比昨天多了一倍。', build: { layout: 'lr', show: ['？', '咅'], answer: '亻', options: ['亻', '阝', '貝', '土'], clue: '想一想：一個人變成兩個人那麼多，左邊放什麼部首？' } },
      { id: 'h-邁', combo: { type: '形聲字', pict: '左下方是辵字旁，和走路有關，「萬」念起來有點像「邁」。大步往前走，就是「邁」。' }, char: '邁', zhuyin: 'ㄇㄞˋ', radical: '辵', strokes: 17, words: ['邁出', '年邁'], say: '邁，年邁的邁', cloze: '年＿', img: 'step-out.png', options: ['邁', '萬', '勵', '厲'], clue: '這個字的左下方有辵字旁。', explain: '答案是「邁」；「萬」沒有辵字旁，「勵」的右邊是「力」，「厲」的外面是「厂」。', parts: ['萬', '辶'], story: '辵字旁和走路有關，「萬」念起來有點像「邁」。把腳抬起來大步往前走，就是「邁」；走過很多很多年，人也就老了，所以說「年邁」。', sentence: '年邁的爺爺走路很慢。' },
      { id: 'h-疾', combo: { type: '會意字', pict: '外面是病字頭，和生病有關，裡面是「矢」，就是箭。被箭射中又痛又急，所以「疾」有生病、很快的意思。' }, char: '疾', zhuyin: 'ㄐㄧˊ', radical: '疒', strokes: 10, words: ['不疾不徐', '疾病'], say: '疾，疾病的疾', cloze: '＿病', img: 'steady-pace.png', options: ['疾', '病', '痰', '嫉'], clue: '這個字的外面是病字頭，裡面是「矢」。', explain: '答案是「疾」；「病」的裡面是「丙」，「痰」的裡面是「炎」，「嫉」的左邊多了女字旁。', parts: ['疒', '矢'], story: '外面是病字頭，裡面的「矢」是一支箭。箭飛得很快，被射中會生病受傷，所以「疾」是生病，也是很快。', sentence: '多運動，可以遠離疾病。' },
      { id: 'h-徐', combo: { layout: 'lr', parts: [['彳', 'm', '走路'], ['余', 's', '']] }, char: '徐', zhuyin: 'ㄒㄩˊ', radical: '彳', strokes: 10, words: ['不疾不徐', '徐徐'], say: '徐，徐徐吹來的徐', cloze: '＿徐', img: 'steady-pace.png', options: ['徐', '除', '途', '斜'], clue: '這個字的左邊是雙人旁，右邊是「余」。', explain: '答案是「徐」；「除」的左邊是「阝」，「途」的左下方是辵字旁，「斜」的右邊是「斗」。', parts: ['彳', '余'], story: '左邊是雙人旁，和走路有關，右邊的「余」念起來像「徐」。慢慢的走、輕輕的走，就是「徐」。', sentence: '涼風徐徐吹來，好舒服。', build: { layout: 'lr', show: ['？', '余'], answer: '彳', options: ['彳', '阝', '辶', '木'], clue: '想一想：慢慢的走路，左邊放什麼部首？' } },
      { id: 'h-伐', combo: { type: '會意字', pict: '左邊是「人」，右邊是「戈」，就是一種兵器。人拿著戈去砍，就是「伐」。' }, char: '伐', zhuyin: 'ㄈㄚˊ', radical: '人', strokes: 6, words: ['步伐', '砍伐'], say: '伐，砍伐的伐', cloze: '砍＿', img: 'footsteps.png', options: ['伐', '代', '找', '戍'], clue: '這個字的左邊是單人旁，右邊是「戈」。', explain: '答案是「伐」；「代」的右邊是「弋」，少了一撇，「找」的左邊是提手旁，「戍」的筆畫連在一起。', parts: ['亻', '戈'], story: '左邊是「人」，右邊的「戈」是很久以前的兵器。人拿著戈一下一下的砍，就是「伐」；走路一步一步的樣子，也叫「步伐」。', sentence: '亂砍伐樹木，山會變得光禿禿。' },
      { id: 'h-抬', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['台', 's', '']] }, char: '抬', zhuyin: 'ㄊㄞˊ', radical: '手', strokes: 8, words: ['抬頭挺胸', '抬高'], say: '抬，抬高的抬', cloze: '＿高', img: 'chin-up.png', options: ['抬', '台', '胎', '颱'], clue: '這個字的左邊是提手旁，右邊是「台」。', explain: '答案是「抬」；「台」的左邊沒有提手旁，「胎」的左邊是「月」，「颱」的左邊是「風」。', parts: ['扌', '台'], story: '左邊是提手旁，和手有關，右邊的「台」念起來像「抬」。用手把東西往上舉，就是「抬」。', sentence: '請把手抬高一點。', build: { layout: 'lr', show: ['？', '台'], answer: '扌', options: ['扌', '月', '風', '口'], clue: '想一想：把東西往上舉，要用身體的哪裡？左邊放這個部首。' } },
      { id: 'h-挺', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['廷', 's', '']] }, char: '挺', zhuyin: 'ㄊㄧㄥˇ', radical: '手', strokes: 10, words: ['抬頭挺胸', '挺好'], say: '挺，挺好的挺', cloze: '＿好', img: 'chin-up.png', options: ['挺', '廷', '庭', '艇'], clue: '這個字的左邊是提手旁，右邊是「廷」。', explain: '答案是「挺」；「廷」的左邊沒有提手旁，「庭」的外面是「广」，「艇」的左邊是「舟」。', parts: ['扌', '廷'], story: '左邊是提手旁，右邊的「廷」念起來像「挺」。用力撐直、站得直直的，就是「挺」；說「挺好」，就是很好。', sentence: '這件衣服穿起來挺好看的。', build: { layout: 'lr', show: ['？', '廷'], answer: '扌', options: ['扌', '广', '舟', '木'], clue: '想一想：用力把身體撐直，左邊放什麼部首？' } },
      { id: 'h-胸', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['匈', 's', '']] }, char: '胸', zhuyin: 'ㄒㄩㄥ', radical: '肉', strokes: 10, words: ['抬頭挺胸', '胸口'], say: '胸，胸口的胸', cloze: '＿口', img: 'chin-up.png', options: ['胸', '兇', '匈', '洶'], clue: '這個字的左邊是肉字旁，右邊是「匈」。', explain: '答案是「胸」；「兇」是兇巴巴的兇，「匈」的左邊沒有肉字旁，「洶」的左邊是三點水。', parts: ['月', '匈'], story: '左邊的「月」是肉字旁，和身體有關，右邊的「匈」念起來像「胸」。脖子下面、肚子上面的地方，就是「胸」。', sentence: '跑完步，我的胸口跳得好快。', build: { layout: 'lr', show: ['？', '匈'], answer: '月', options: ['月', '氵', '口', '木'], clue: '想一想：這是身體的一部分，左邊放什麼部首？' } },
      { id: 'h-或', combo: { type: '會意字', pict: '右邊是「戈」，左邊是「口」和一橫，像拿著武器守著一塊地方。後來用來說「或是」，兩個選一個。' }, char: '或', zhuyin: 'ㄏㄨㄛˋ', radical: '戈', strokes: 8, words: ['或', '或者'], say: '或，或者的或', cloze: '＿者', img: 'either.png', options: ['或', '式', '域', '惑'], clue: '這個字的右邊是「戈」，左邊是「口」和一橫，下面沒有心。', explain: '答案是「或」；「式」的裡面是「工」，「域」的左邊多了土字旁，「惑」的下面多了「心」。', parts: ['口', '一', '戈'], story: '很久以前，「或」像一個人拿著戈，守著一塊地方。後來借來說「或是、或者」，兩樣東西選一樣。', sentence: '你想喝牛奶或果汁？' },
      { id: 'h-某', combo: { layout: 'tb', parts: [['甘', 's', ''], ['木', 'm', '樹']] }, char: '某', zhuyin: 'ㄇㄡˇ', radical: '木', strokes: 9, words: ['某些', '某人'], say: '某，某人的某', cloze: '＿人', img: 'some-places.png', options: ['某', '謀', '煤', '媒'], clue: '這個字的上面是「甘」，下面是「木」，旁邊沒有別的部首。', explain: '答案是「某」；「謀」的左邊是言字旁，「煤」的左邊是火字旁，「媒」的左邊是女字旁。', parts: ['甘', '木'], story: '上面是「甘」，下面是「木」，很久以前是一種果子。後來借來說「不說出名字的」，像某人、某些地方。', sentence: '某天早上，我看到一道彩虹。', build: { layout: 'tb', show: ['甘', '？'], answer: '木', options: ['木', '火', '女', '言'], clue: '想一想：下面放「樹」的部首。' } },
      { id: 'h-扮', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['分', 's', '']] }, char: '扮', zhuyin: 'ㄅㄢˋ', radical: '手', strokes: 7, words: ['打扮', '扮演'], say: '扮，扮演的扮', cloze: '＿演', img: 'dress-up.png', options: ['扮', '粉', '份', '紛'], clue: '這個字的左邊是提手旁，右邊是「分」。', explain: '答案是「扮」；「粉」的左邊是米字旁，「份」的左邊是單人旁，「紛」的左邊是糸字旁。', parts: ['扌', '分'], story: '左邊是提手旁，右邊的「分」念起來有點像「扮」。用手換衣服、整理樣子，變成另一個樣子，就是「扮」。', sentence: '我在話劇裡扮演一隻小兔子。' },
      { id: 'h-型', combo: { layout: 'tb', parts: [['刑', 's', ''], ['土', 'm', '泥土']] }, char: '型', zhuyin: 'ㄒㄧㄥˊ', radical: '土', strokes: 9, words: ['造型', '模型'], say: '型，模型的型', cloze: '模＿', img: 'shapes.png', options: ['型', '刑', '形', '荊'], clue: '這個字的上面是「刑」，下面是「土」。', explain: '答案是「型」；「刑」的下面沒有土，「形」的右邊是「彡」，「荊」的上面是草字頭。', parts: ['刑', '土'], story: '上面的「刑」念起來像「型」，下面是「土」。很久以前，用泥土做模子，再照著模子做東西，就是「型」。', sentence: '哥哥做了一架飛機模型。', build: { layout: 'tb', show: ['刑', '？'], answer: '土', options: ['土', '木', '口', '心'], clue: '想一想：很久以前，用泥巴做模子，下面放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-守護者', word: '守護者', meaning: '保護別人、讓別人平安的人。', example: '警察叔叔是大家的＿＿＿。', img: 'guardian.png', options: ['守護者', '同伴', '歡呼', '造型'] },
      { id: 'v-引導', cloze: true, clozeOptions: ['引導', '推倒', '叫醒', '趕走'], word: '引導', meaning: '帶著別人往對的方向走。', example: '老師＿＿我們排隊走進禮堂。', img: 'lead-way.png', options: ['引導', '某些', '光芒', '立正'] },
      { id: 'v-倒數計時', word: '倒數計時', meaning: '把時間從後面往前數，數到零就結束。', example: '跨年晚會上，大家一起＿＿＿＿，迎接新年。', img: 'countdown.png', options: ['倒數計時', '抬頭挺胸', '不疾不徐', '精神百倍'] },
      { id: 'v-展現', cloze: true, clozeOptions: ['展現', '藏起', '丟掉', '忘記'], word: '展現', meaning: '拿出來讓大家看見。', example: '運動會上，大家都＿＿出最好的實力。', img: 'show-skill.png', options: ['展現', '交談', '或', '步伐'] },
      { id: 'v-活潑', cloze: true, clozeOptions: ['活潑', '安靜', '害羞', '疲倦'], word: '活潑', meaning: '動來動去，很有精神的樣子。', example: '小狗好＿＿，一直跑來跑去。', img: 'lively.png', options: ['活潑', '秩序', '邁出', '守護者'] },
      { id: 'v-光芒', word: '光芒', meaning: '向四面八方照出去的光。', example: '太陽升起來，發出金色的＿＿。', img: 'glow.png', options: ['光芒', '打扮', '引導', '某些'] },
      { id: 'v-同伴', word: '同伴', meaning: '一起做事、一起玩的人。', example: '小羊找不到牠的＿＿，咩咩的叫。', img: 'partner.png', options: ['同伴', '歡呼', '造型', '展現'] },
      { id: 'v-交談', cloze: true, clozeOptions: ['交談', '吵架', '哭泣', '發抖'], word: '交談', meaning: '互相說話、聊天。', example: '兩個老朋友坐在公園裡，愉快的＿＿。', img: 'chat.png', options: ['交談', '光芒', '立正', '活潑'] },
      { id: 'v-立正', word: '立正', meaning: '身體站直，兩腳併攏不動。', example: '聽到口令，大家馬上＿＿不動。', img: 'stand-still.png', options: ['立正', '同伴', '打扮', '倒數計時'] },
      { id: 'v-秩序', cloze: true, clozeOptions: ['秩序', '力氣', '脾氣', '味道'], word: '秩序', meaning: '大家照著規矩，一個接一個，不亂來。', example: '大家排隊上車，很有＿＿。', img: 'queue.png', options: ['秩序', '邁出', '或', '交談'] },
      { id: 'v-精神百倍', word: '精神百倍', meaning: '精神一下子變得非常好。', example: '睡了一個好覺，我覺得＿＿＿＿。', img: 'full-energy.png', options: ['精神百倍', '倒數計時', '抬頭挺胸', '守護者'] },
      { id: 'v-邁出', word: '邁出', meaning: '把腳往前跨出去。', example: '小寶寶＿＿了人生的第一步。', img: 'step-out.png', options: ['邁出', '展現', '光芒', '秩序'] },
      { id: 'v-不疾不徐', word: '不疾不徐', meaning: '不快也不慢，剛剛好。', example: '爺爺說話＿＿＿＿，讓人聽得很清楚。', img: 'steady-pace.png', options: ['不疾不徐', '精神百倍', '倒數計時', '守護者'] },
      { id: 'v-步伐', word: '步伐', meaning: '走路時腳步的樣子。', example: '軍人走路的＿＿很整齊。', img: 'footsteps.png', options: ['步伐', '某些', '歡呼', '同伴'] },
      { id: 'v-抬頭挺胸', word: '抬頭挺胸', meaning: '頭抬高、身體站直，很有自信的樣子。', example: '上臺表演時，要＿＿＿＿，不要害怕。', img: 'chin-up.png', options: ['抬頭挺胸', '不疾不徐', '精神百倍', '倒數計時'] },
      { id: 'v-歡呼', cloze: true, clozeOptions: ['歡呼', '嘆氣', '哭泣', '生氣'], word: '歡呼', meaning: '高興的大聲叫出來。', example: '我們班得了第一名，大家開心的＿＿。', img: 'cheer.png', options: ['歡呼', '立正', '造型', '引導'] },
      { id: 'v-或', word: '或', meaning: '兩樣裡面選一樣，意思像「還是」。', example: '星期六＿星期天，我們都可以去公園。', img: 'either.png', options: ['或', '步伐', '展現', '活潑'] },
      { id: 'v-某些', word: '某些', meaning: '不說出名字的一些。', example: '＿＿動物晚上才出來找東西吃。', img: 'some-places.png', options: ['某些', '同伴', '秩序', '光芒'] },
      { id: 'v-打扮', cloze: true, clozeOptions: ['打扮', '打掃', '打開', '打破'], word: '打扮', meaning: '換上衣服、整理樣子，讓自己變得不一樣。', example: '萬聖節，弟弟＿＿成一隻小恐龍。', img: 'dress-up.png', options: ['打扮', '交談', '邁出', '或'] },
      { id: 'v-造型', word: '造型', meaning: '做出來的樣子。', example: '這個杯子的＿＿像一隻小貓。', img: 'shapes.png', options: ['造型', '活潑', '步伐', '歡呼'] }
    ],
    charwords: [
      { id: 'cw-護', char: '護', img: 'cw-protect.png', charMeaning: '照顧、不讓別人受傷。', word: '保護', meaning: '照顧著，不讓他受到傷害。', example: '小鳥媽媽張開翅膀，＿＿小鳥。', options: ['保護', '記者', '展覽', '加倍'] },
      { id: 'cw-者', char: '者', img: 'cw-reporter.png', charMeaning: '做某件事的人。', word: '記者', meaning: '採訪新聞、寫報導的人。', example: '電視上的＿＿正在報新聞。', options: ['記者', '潑水', '疾病', '模型'] },
      { id: 'cw-展', char: '展', img: 'cw-exhibit.png', charMeaning: '打開、擺出來給人看。', word: '展覽', meaning: '把東西擺出來讓大家參觀。', example: '學校在禮堂舉辦美術＿＿。', options: ['展覽', '芒草', '年邁', '胸口'] },
      { id: 'cw-潑', char: '潑', img: 'cw-splash.png', charMeaning: '用力把水灑出去。', word: '潑水', meaning: '把水用力灑出去。', example: '夏天到了，大家在河邊玩＿＿。', options: ['潑水', '談話', '砍伐', '某人'] },
      { id: 'cw-芒', char: '芒', img: 'cw-silvergrass.png', charMeaning: '一種長在山坡上的草。', word: '芒草', meaning: '秋天會開出白色花穗的草。', example: '風一吹，山坡上的＿＿搖來搖去。', options: ['芒草', '加倍', '抬高', '扮演'] },
      { id: 'cw-談', char: '談', img: 'cw-talk.png', charMeaning: '說話、討論。', word: '談話', meaning: '兩個人或很多人坐下來說話。', example: '老師找我去辦公室＿＿。', options: ['談話', '保護', '徐徐', '或者'] },
      { id: 'cw-秩', char: '秩', img: 'cw-line-up.png', charMeaning: '規矩、次序。', word: '守秩序', meaning: '照著規矩，不插隊、不亂來。', example: '上車排隊要＿＿＿。', options: ['守秩序', '展覽', '疾病', '挺好'] },
      { id: 'cw-倍', char: '倍', img: 'cw-double.png', charMeaning: '多出同樣的數量。', word: '加倍', meaning: '變成原來的兩份那麼多。', example: '練習＿＿，進步也會更多。', options: ['加倍', '記者', '芒草', '模型'] },
      { id: 'cw-邁', char: '邁', img: 'cw-old-grandpa.png', charMeaning: '年紀很大。', word: '年邁', meaning: '年紀很老。', example: '＿＿的爺爺拄著拐杖散步。', options: ['年邁', '潑水', '抬高', '某人'] },
      { id: 'cw-疾', char: '疾', img: 'cw-sick.png', charMeaning: '生病。', word: '疾病', meaning: '身體生的病。', example: '多運動，可以遠離＿＿。', options: ['疾病', '談話', '胸口', '扮演'] },
      { id: 'cw-徐', char: '徐', img: 'cw-breeze.png', charMeaning: '慢慢的。', word: '徐徐', meaning: '慢慢的、輕輕的。', example: '涼風＿＿吹來，好舒服。', options: ['徐徐', '保護', '砍伐', '守秩序'] },
      { id: 'cw-伐', char: '伐', img: 'cw-chop-tree.png', charMeaning: '用工具砍。', word: '砍伐', meaning: '用工具把樹砍下來。', example: '亂＿＿樹木，山會變得光禿禿。', options: ['砍伐', '年邁', '或者', '展覽'] },
      { id: 'cw-抬', char: '抬', img: 'cw-raise-hand.png', charMeaning: '往上舉。', word: '抬高', meaning: '往上舉高。', example: '請把手＿＿一點，讓老師看到。', options: ['抬高', '疾病', '記者', '芒草'] },
      { id: 'cw-挺', char: '挺', img: 'cw-nice-shirt.png', charMeaning: '很、非常。', word: '挺好', meaning: '很好、非常好。', example: '這件衣服你穿起來＿＿看的。', options: ['挺好', '徐徐', '潑水', '加倍'] },
      { id: 'cw-胸', char: '胸', img: 'cw-heartbeat.png', charMeaning: '身體前面、脖子下面的地方。', word: '胸口', meaning: '胸部的中間。', example: '跑完步，我覺得＿＿怦怦跳。', options: ['胸口', '砍伐', '談話', '某人'] },
      { id: 'cw-或', char: '或', img: 'cw-choose.png', charMeaning: '表示選一個。', word: '或者', meaning: '兩樣裡面選一樣。', example: '你可以喝牛奶，＿＿喝果汁。', options: ['或者', '抬高', '年邁', '保護'] },
      { id: 'cw-某', char: '某', img: 'cw-someone.png', charMeaning: '不說出名字的。', word: '某人', meaning: '不說出名字的一個人。', example: '不知道是＿＿把傘忘在教室了。', options: ['某人', '挺好', '疾病', '展覽'] },
      { id: 'cw-扮', char: '扮', img: 'cw-bunny-play.png', charMeaning: '裝成別的樣子。', word: '扮演', meaning: '在戲裡當別的角色。', example: '我在話劇裡＿＿一隻小兔子。', options: ['扮演', '胸口', '徐徐', '記者'] },
      { id: 'cw-型', char: '型', img: 'cw-plane-model.png', charMeaning: '做東西的樣子、模子。', word: '模型', meaning: '照著真的東西做出的小東西。', example: '哥哥做了一架飛機＿＿。', options: ['模型', '或者', '砍伐', '芒草'] }
    ],
    idioms: [
      { id: 'i-愁眉不展', situationImg: 'id-worried-face.png',
        anim: {
          fix: { a: { dog: ['🐶', 60, 70, 10] }, s: { 1: [['mv', 'dog', [112, 70, 1200]], ['in', 'cloud']] } },
          bg: 'home', a: { kid: ['😟', 36, 64, 14], cloud: ['🌧️', 36, 30, 12, 'h'], mom: ['👩', 72, 64, 14, 'h'] },
          s: [['小明的小狗走丟了。', [['in', 'cloud']]],
            ['他皺著眉頭，一整天都不開心。', [['shake', 'kid'], ['bob', 'cloud']]],
            ['媽媽問他，他也只是嘆氣。', [['in', 'mom'], ['bob', 'mom']]]] },
        idiom: '愁眉不展', char: '展', meaning: '眉頭皺在一起，很憂愁的樣子。', example: '找不到心愛的玩具，妹妹整天愁眉不展。', situation: '小明的小狗走丟了，他皺著眉頭，一整天都不開心。',
        fill: { options: ['考試沒考好，他＿＿＿＿的坐在角落。', '拿到新玩具，他＿＿＿＿的跳起來。'], clue: '提示：哪一句的人很憂愁？', explain: '第一句用得對：考不好，心裡很憂愁。拿到新玩具很開心，剛好相反。' } },
      { id: 'i-紙上談兵', situationImg: 'id-paper-plan.png',
        anim: { bg: 'desk', a: { kid: ['🧒', 30, 64, 14], paper: ['📄', 60, 64, 12], ball: ['⚽', 60, 36, 10, 'h'] },
          s: [['小華在紙上畫了好多踢球的方法。', [['pop', 'paper'], ['bob', 'kid']]],
            ['可是他從來不去球場練習。', [['shake', 'kid']]],
            ['真的上場時，他一球也踢不進。', [['in', 'ball'], ['fall', 'ball']]]] },
        idiom: '紙上談兵', char: '談', meaning: '只會在紙上說方法，不去真的做。', example: '只會說不去練，就是紙上談兵。', situation: '小華在紙上畫了好多踢球的方法，卻從來不練習，上場一球也踢不進。',
        fill: { options: ['他只會說怎麼游泳，從來不下水，真是＿＿＿＿。', '他每天認真練球，進步很多，真是＿＿＿＿。'], clue: '提示：哪一句是只會說，不會做？', explain: '第一句用得對：只會說不下水。每天認真練球，是真的去做了。' } },
      { id: 'i-事半功倍', situationImg: 'id-smart-study.png',
        anim: { bg: 'school', a: { kid: ['🧒', 30, 64, 14], book: ['📚', 56, 64, 12], clock: ['⏰', 76, 36, 10], star: ['⭐', 30, 34, 10, 'h'] },
          s: [['小明先整理好重點，再開始讀書。', [['pop', 'book']]],
            ['他只花了一點點時間。', [['wig', 'clock']]],
            ['卻記住了好多東西！', [['in', 'star'], ['jump', 'kid']]]] },
        idiom: '事半功倍', char: '倍', meaning: '只用一半的力氣，卻有加倍的效果。', example: '用對方法讀書，就能事半功倍。', situation: '小明先整理好重點再讀書，只花一點時間，就記住好多東西。',
        fill: { options: ['先想好再動手，做起事來＿＿＿＿。', '他東摸西摸，花了一整天也沒做完，真是＿＿＿＿。'], clue: '提示：哪一句是花的力氣少，效果卻很好？', explain: '第一句用得對：先想好再做，又快又好。花一整天沒做完，剛好相反。' } },
      { id: 'i-疾言厲色', situationImg: 'id-gentle-teacher.png',
        anim: {
          fix: { s: { 2: [['shake', 'kid'], ['mood', 'kid', 'sad']] } },
          bg: 'school', a: { kid: ['🧒', 30, 64, 14], teacher: ['👩‍🏫', 70, 62, 14], ball: ['⚽', 50, 70, 8], angry: ['💢', 70, 34, 10, 'h'] },
          s: [['小明不小心把球踢到窗戶上。', [['mv', 'ball', [50, 40, 600]], ['shake', 'kid']]],
            ['他好怕老師會大聲罵人。', [['in', 'angry'], ['shake', 'angry']]],
            ['老師卻溫柔的說：下次小心喔。', [['out', 'angry'], ['bob', 'teacher']]]] },
        idiom: '疾言厲色', char: '疾', meaning: '說話又急又兇，臉色很嚴厲。', example: '就算我們做錯事，老師也從不疾言厲色。', situation: '小明不小心把球踢到窗戶上，他以為老師會大聲罵人，老師卻溫柔的提醒他。',
        fill: { options: ['他生氣的拍桌子大叫，真是＿＿＿＿。', '她溫柔的說故事給我們聽，真是＿＿＿＿。'], clue: '提示：哪一句的人說話又急又兇？', explain: '第一句用得對：拍桌子大叫，又急又兇。溫柔的說故事，剛好相反。' } },
      { id: 'i-高抬貴手', situationImg: 'id-forgive-me.png',
        anim: {
          fix: { s: { 2: [['bow', 'kid']] } },
          bg: 'park', a: { kid: ['🧒', 30, 64, 14], guard: ['👮', 70, 62, 14], flower: ['🌷', 46, 72, 9], hand: ['🙏', 30, 38, 10, 'h'], ok: ['👌', 70, 36, 10, 'h'] },
          s: [['弟弟不小心踩到花圃。', [['shake', 'flower'], ['shake', 'kid']]],
            ['他趕快說：對不起，請原諒我！', [['in', 'hand'], ['pop', 'hand']]],
            ['管理員高抬貴手，原諒了他。', [['in', 'ok'], ['bob', 'guard']]]] },
        idiom: '高抬貴手', char: '抬', meaning: '請別人寬容、原諒自己的客氣話。', example: '我不是故意的，請你高抬貴手。', situation: '弟弟不小心踩到花圃，趕快道歉，管理員原諒了他。',
        fill: { options: ['我下次不敢了，請你＿＿＿＿。', '他打贏了比賽，大家都說他＿＿＿＿。'], clue: '提示：哪一句是在請別人原諒？', explain: '第一句用得對：說下次不敢了，請對方原諒。打贏比賽不用請人原諒。' } },
      { id: 'i-胸有成竹', situationImg: 'id-ready-stage.png',
        anim: {
          fix: { a: { medal: ['🥇', 30, 32, 9], kid: ['👧', 30, 64, 14] }, s: { 3: [['in', 'medal'], ['jump', 'kid'], ['mood', 'kid', 'happy']] } },
          bg: 'school', a: { kid: ['🧒', 30, 64, 14], paper: ['📝', 60, 64, 12], bulb: ['💡', 30, 34, 10, 'h'], medal: ['🥇', 60, 34, 10, 'h'] },
          s: [['比賽前，小美每天認真練習。', [['wig', 'paper']]],
            ['上臺時，她一點也不緊張。', [['in', 'bulb'], ['bob', 'kid']]],
            ['她早就準備好了，最後得了第一名！', [['in', 'medal'], ['jump', 'kid']]]] },
        idiom: '胸有成竹', char: '胸', meaning: '心裡早就有了主意，很有把握。', example: '他準備得很充分，對考試胸有成竹。', situation: '小美比賽前天天練習，上臺時一點也不緊張，最後得了第一名。',
        fill: { options: ['練習了好久，上臺時他＿＿＿＿。', '他什麼都沒準備，上臺時＿＿＿＿。'], clue: '提示：哪一句的人很有把握？', explain: '第一句用得對：練習很久，心裡有把握。什麼都沒準備，就不會有把握。' } }
    ],
    fix: [
      { id: 'fx-護', char: '護', wrong: '獲', sentence: '小鳥媽媽保護著小鳥。', options: ['護', '獲', '穫'], clue: '這裡是說照顧著不讓他受傷，想一想，哪一個字的左邊是言字旁？', explain: '要改成「護」。不讓別人受傷是「保護」；「獲」是獲得的獲。' },
      { id: 'fx-者', char: '者', wrong: '著', sentence: '電視上的記者在報新聞。', options: ['者', '著', '煮'], clue: '這裡是說寫報導的人，想一想，哪一個字的上面沒有草字頭，下面也沒有四點火？', explain: '要改成「者」。寫報導的人是「記者」；「著」是看著的著。' },
      { id: 'fx-展', char: '展', wrong: '居', sentence: '學校舉辦美術展覽。', options: ['展', '居', '尾'], clue: '這裡是說擺出來給人看，想一想，哪一個字裡面的下半部像「衣」？', explain: '要改成「展」。擺出來給人參觀是「展覽」；「居」是居住的居。' },
      { id: 'fx-潑', char: '潑', wrong: '發', sentence: '大家在河邊玩潑水。', options: ['潑', '發', '撥'], clue: '這裡是說用力灑水，想一想，哪一個字的左邊是三點水？', explain: '要改成「潑」。用力灑水是「潑水」；「發」是發芽的發。' },
      { id: 'fx-芒', char: '芒', wrong: '忙', sentence: '山坡上的芒草搖來搖去。', options: ['芒', '忙', '茫'], clue: '這裡是說一種草，想一想，哪一個字的上面是草字頭，下面是「亡」？', explain: '要改成「芒」。山坡上的草是「芒草」；「忙」是忙碌的忙。' },
      { id: 'fx-談', char: '談', wrong: '淡', sentence: '老師找我去辦公室談話。', options: ['談', '淡', '毯'], clue: '這裡是說開口說話，想一想，哪一個字的左邊是言字旁？', explain: '要改成「談」。坐下來說話是「談話」；「淡」是淡水的淡。' },
      { id: 'fx-秩', char: '秩', wrong: '跌', sentence: '排隊上車要守秩序。', options: ['秩', '跌', '秋'], clue: '這裡是說照著規矩，想一想，哪一個字的左邊是禾字旁，右邊是「失」？', explain: '要改成「秩」。照著規矩是「秩序」；「跌」是跌倒的跌。' },
      { id: 'fx-倍', char: '倍', wrong: '陪', sentence: '他的力氣是我的兩倍。', options: ['倍', '陪', '培'], clue: '這裡是說多出同樣的數量，想一想，哪一個字的左邊是單人旁？', explain: '要改成「倍」。兩個那麼多是「兩倍」；「陪」是陪伴的陪。' },
      { id: 'fx-邁', char: '邁', wrong: '萬', sentence: '年邁的爺爺在公園散步。', options: ['邁', '萬', '厲'], clue: '這裡是說年紀大，想一想，哪一個字有辵字旁？', explain: '要改成「邁」。年紀很老是「年邁」；「萬」是一萬的萬。' },
      { id: 'fx-疾', char: '疾', wrong: '嫉', sentence: '我們要好好預防疾病。', options: ['疾', '嫉', '痰'], clue: '這裡是說生病，想一想，哪一個字的左邊沒有女字旁，裡面是「矢」？', explain: '要改成「疾」。生病是「疾病」；「嫉」的左邊多了女字旁。' },
      { id: 'fx-徐', char: '徐', wrong: '除', sentence: '我們班的徐老師很親切。', options: ['徐', '除', '途'], clue: '這裡是說一個姓，想一想，哪一個字的左邊是雙人旁？', explain: '要改成「徐」。老師的姓是「徐」；「除」是除草的除。' },
      { id: 'fx-伐', char: '伐', wrong: '代', sentence: '不要亂砍伐樹木。', options: ['伐', '代', '找'], clue: '這裡是說把樹砍下來，想一想，哪一個字的右邊是「戈」，左邊是單人旁？', explain: '要改成「伐」。把樹砍下來是「砍伐」；「代」是代替的代。' },
      { id: 'fx-抬', char: '抬', wrong: '台', sentence: '請把手抬高一點。', options: ['抬', '台', '胎'], clue: '這裡是說往上舉，想一想，哪一個字的左邊是提手旁？', explain: '要改成「抬」。往上舉是「抬高」；「台」的左邊沒有提手旁。' },
      { id: 'fx-挺', char: '挺', wrong: '廷', sentence: '這件衣服挺好看的。', options: ['挺', '廷', '艇'], clue: '這裡是說很、非常，想一想，哪一個字的左邊是提手旁？', explain: '要改成「挺」。很好看是「挺好看」；「廷」的左邊沒有提手旁。' },
      { id: 'fx-胸', char: '胸', wrong: '兇', sentence: '跑完步，胸口跳得好快。', options: ['胸', '兇', '洶'], clue: '這裡是說身體的一部分，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「胸」。身體前面中間是「胸口」；「兇」是兇巴巴的兇。' },
      { id: 'fx-或', char: '或', wrong: '惑', sentence: '你要喝牛奶或果汁？', options: ['或', '惑', '域'], clue: '這裡是說兩個選一個，想一想，哪一個字的下面沒有心，左邊也沒有土字旁？', explain: '要改成「或」。兩個選一個用「或」；「惑」是疑惑的惑。' },
      { id: 'fx-某', char: '某', wrong: '謀', sentence: '某天早上，我看到彩虹。', options: ['某', '謀', '煤'], clue: '這裡是說不說出是哪一天，想一想，哪一個字的旁邊沒有別的部首？', explain: '要改成「某」。不說出是哪一天是「某天」；「謀」的左邊多了言字旁。' },
      { id: 'fx-扮', char: '扮', wrong: '粉', sentence: '我在話劇裡扮演小兔子。', options: ['扮', '粉', '份'], clue: '這裡是說裝成戲裡的角色，想一想，哪一個字的左邊是提手旁？', explain: '要改成「扮」。在戲裡當角色是「扮演」；「粉」是粉筆的粉。' },
      { id: 'fx-型', char: '型', wrong: '形', sentence: '哥哥做了一架飛機模型。', options: ['型', '形', '刑'], clue: '這裡是說照著真東西做的小東西，想一想，哪一個字的下面是土字？', explain: '要改成「型」。照著真東西做的小東西是「模型」；「形」是形狀的形。' }
    ],
    similar: [
      { id: 's1', meaning: '「加＿」是變成原來的兩份那麼多。', sentence: '練習加＿，進步更多。', frame: '加＿', options: ['倍', '陪'], answer: '倍', clue: '提示：這個字的左邊是單人旁。', explain: '答案是「倍」；「陪」是陪伴的陪，左邊是「阝」。' },
      { id: 's2', meaning: '「＿伴」是跟在身邊，一起做事。', sentence: '小狗每天＿伴我散步。', frame: '＿伴', options: ['陪', '倍'], answer: '陪', clue: '提示：這句話在說跟在身邊，左邊是「阝」。', explain: '答案是「陪」；「倍」是加倍的倍，左邊是單人旁。' },
      { id: 's3', meaning: '「＿話」是坐下來說話。', sentence: '老師找我去＿話。', frame: '＿話', options: ['談', '淡'], answer: '談', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「談」；「淡」是淡水的淡，左邊是三點水。' },
      { id: 's4', meaning: '「清＿」是味道不重，吃起來不鹹。', sentence: '奶奶煮的湯很清＿。', frame: '清＿', options: ['淡', '談'], answer: '淡', clue: '提示：這句話在說味道，左邊是三點水。', explain: '答案是「淡」；「談」是談話的談，左邊是言字旁。' },
      { id: 's5', meaning: '「＿高」是往上舉高。', sentence: '請把手＿高。', frame: '＿高', options: ['抬', '颱'], answer: '抬', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「抬」；「颱」是颱風的颱，左邊是「風」。' },
      { id: 's6', meaning: '「＿風」是夏天常來的大風大雨。', sentence: '＿風來了，要待在家裡。', frame: '＿風', options: ['颱', '抬'], answer: '颱', clue: '提示：這句話在說天氣，左邊沒有提手旁。', explain: '答案是「颱」；「抬」是抬頭的抬，左邊是提手旁。' },
      { id: 's7', meaning: '「光＿」是向四面照出去的光。', sentence: '星星發出閃亮的光＿。', frame: '光＿', options: ['芒', '忙'], answer: '芒', clue: '提示：這個字的上面是草字頭。', explain: '答案是「芒」；「忙」是忙碌的忙，左邊是豎心旁。' },
      { id: 's8', meaning: '「＿碌」是事情很多，沒有空。', sentence: '媽媽每天都很＿碌。', frame: '＿碌', options: ['忙', '芒'], answer: '忙', clue: '提示：這句話在說沒有空，左邊是豎心旁。', explain: '答案是「忙」；「芒」是光芒的芒，上面是草字頭。' },
      { id: 's9', meaning: '「打＿」是換上衣服，讓自己變得不一樣。', sentence: '姐姐打＿得好漂亮。', frame: '打＿', options: ['扮', '粉'], answer: '扮', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「扮」；「粉」是粉筆的粉，左邊是米字旁。' },
      { id: 's10', meaning: '「＿筆」是在黑板上寫字的東西。', sentence: '老師拿＿筆寫黑板。', frame: '＿筆', options: ['粉', '扮'], answer: '粉', clue: '提示：這句話在說寫字的東西，左邊是米字旁。', explain: '答案是「粉」；「扮」是打扮的扮，左邊是提手旁。' },
      { id: 's11', meaning: '「清風＿來」是涼風慢慢吹過來。', sentence: '清風＿來，好舒服。', frame: '清風＿來', options: ['徐', '除'], answer: '徐', clue: '提示：這個字的左邊是雙人旁。', explain: '答案是「徐」；「除」是除草的除，左邊是「阝」。' },
      { id: 's12', meaning: '「＿草」是把雜草拔掉。', sentence: '爺爺在菜園裡＿草。', frame: '＿草', options: ['除', '徐'], answer: '除', clue: '提示：這句話在說拔草，左邊是「阝」。', explain: '答案是「除」；「徐」是徐徐吹來的徐，左邊是雙人旁。' }
    ],
    listen: [
      { id: 'l1', text: '帶著別人往對的方向走。', answer: 0, options: [{ text: '引導', img: 'lead-way.png' }, { text: '歡呼', img: 'cheer.png' }, { text: '造型', img: 'shapes.png' }, { text: '立正', img: 'stand-still.png' }] },
      { id: 'l2', text: '大家照著規矩，一個接一個，不亂來。', answer: 0, options: [{ text: '秩序', img: 'queue.png' }, { text: '光芒', img: 'glow.png' }, { text: '打扮', img: 'dress-up.png' }, { text: '同伴', img: 'partner.png' }] },
      { id: 'l3', text: '不快也不慢，剛剛好。', answer: 0, options: [{ text: '不疾不徐', img: 'steady-pace.png' }, { text: '精神百倍', img: 'full-energy.png' }, { text: '倒數計時', img: 'countdown.png' }, { text: '抬頭挺胸', img: 'chin-up.png' }] },
      { id: 'l4', text: '高興的大聲叫出來。', answer: 0, options: [{ text: '歡呼', img: 'cheer.png' }, { text: '交談', img: 'chat.png' }, { text: '某些', img: 'some-places.png' }, { text: '邁出', img: 'step-out.png' }] },
      { id: 'l5', text: '身體站直，兩腳併攏不動。', answer: 0, options: [{ text: '立正', img: 'stand-still.png' }, { text: '活潑', img: 'lively.png' }, { text: '步伐', img: 'footsteps.png' }, { text: '展現', img: 'show-skill.png' }] },
      { id: 'l6', text: '向四面八方照出去的光。', answer: 0, options: [{ text: '光芒', img: 'glow.png' }, { text: '守護者', img: 'guardian.png' }, { text: '或', img: 'either.png' }, { text: '引導', img: 'lead-way.png' }] },
      { id: 'l7', text: '換上衣服、整理樣子，讓自己變得不一樣。', answer: 0, options: [{ text: '打扮', img: 'dress-up.png' }, { text: '秩序', img: 'queue.png' }, { text: '交談', img: 'chat.png' }, { text: '步伐', img: 'footsteps.png' }] },
      { id: 'l8', text: '精神一下子變得非常好。', answer: 0, options: [{ text: '精神百倍', img: 'full-energy.png' }, { text: '不疾不徐', img: 'steady-pace.png' }, { text: '同伴', img: 'partner.png' }, { text: '造型', img: 'shapes.png' }] }
    ],
    phrase: {
      fillLabels: { before: '動作', answer: '不○不○', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出剛剛好的「不○不○」，說說看。',
      /* 短語一：動作＋不○不○＋的＋東西（課本的例子是課文原句，這裡換成自己寫的） */
      intro: { example: '保持不遠不近的距離', img: 'pr-keep-distance.png',
        parts: [{ text: '保持', role: '動作' }, { text: '不遠不近', role: '不○不○' }, { text: '的' }, { text: '距離', role: '東西' }],
        explain: '先說動作，再用「不○不○」說剛剛好的樣子，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pr-circle.png', before: '畫出', join: '的', noun: '圓圈', ask: '畫出什麼的圓圈', look: '再看看圖片，這個圓圈的大小怎麼樣？', options: ['不大不小', '不冷不熱', '不早不晚', '不高不矮'], clue: '提示：說的是圓圈的大小，剛剛好。', explain: '答案是「不大不小」，是「畫出不大不小的圓圈」。' },
        { id: 'ph2', img: 'pr-steady-car.png', before: '維持', join: '的', noun: '速度', ask: '維持什麼的速度', look: '再看看圖片，車子開得怎麼樣？', options: ['不快不慢', '不大不小', '不冷不熱', '不多不少'], clue: '提示：說的是車子跑多快，剛剛好。', explain: '答案是「不快不慢」，是「維持不快不慢的速度」。' },
        { id: 'ph3', img: 'pr-warm-bath.png', before: '感受', join: '的', noun: '溫度', ask: '感受什麼的溫度', look: '再看看圖片，他泡在水裡好舒服。', options: ['不冷不熱', '不快不慢', '不高不矮', '不早不晚'], clue: '提示：說的是水摸起來的感覺，剛剛好。', explain: '答案是「不冷不熱」，是「感受不冷不熱的溫度」。' },
        { id: 'ph4', img: 'pr-on-time.png', before: '選了', join: '的', noun: '時間', ask: '選了什麼的時間', look: '再看看圖片，他剛好準時到。', options: ['不早不晚', '不大不小', '不胖不瘦', '不冷不熱'], clue: '提示：說的是時間，剛剛好。', explain: '答案是「不早不晚」，是「選了不早不晚的時間」。' },
        { id: 'ph5', img: 'pr-juice-cup.png', before: '倒了', join: '的', noun: '果汁', ask: '倒了什麼的果汁', look: '再看看圖片，杯子裡的果汁有多少？', options: ['不多不少', '不快不慢', '不高不矮', '不早不晚'], clue: '提示：說的是杯子裡果汁的分量，剛剛好。', explain: '答案是「不多不少」，是「倒了不多不少的果汁」。' },
        { id: 'ph6', img: 'pr-fit-chair.png', before: '挑了', join: '的', noun: '椅子', ask: '挑了什麼的椅子', look: '再看看圖片，他坐下來腳剛好碰到地。', options: ['不高不矮', '不冷不熱', '不快不慢', '不多不少'], clue: '提示：說的是椅子的高度，剛剛好。', explain: '答案是「不高不矮」，是「挑了不高不矮的椅子」。' },
        { id: 'ph7', img: 'pr-pat-dog.png', before: '用', join: '的', noun: '力氣', ask: '用什麼的力氣', look: '再看看圖片，他摸小狗的頭，小狗好舒服。', options: ['不輕不重', '不早不晚', '不胖不瘦', '不冷不熱'], clue: '提示：摸小狗的頭，力氣要剛剛好。', explain: '答案是「不輕不重」，是「用不輕不重的力氣」。' },
        { id: 'ph8', img: 'pr-soup-taste.png', before: '煮出', join: '的', noun: '湯', ask: '煮出什麼的湯', look: '再看看圖片，大家喝了都點頭。', options: ['不鹹不淡', '不高不矮', '不快不慢', '不早不晚'], clue: '提示：說的是湯喝起來的味道，剛剛好。', explain: '答案是「不鹹不淡」，是「煮出不鹹不淡的湯」。' }
      ],
      say: [],
      /* 第二個短語：怎麼樣＋的＋做什麼（著）＋什麼 */
      phrase2: {
        intro: { example: '用心的書寫著作業', img: 'pz-homework.png',
          parts: [{ text: '用心', role: '怎麼樣' }, { text: '的', role: '的' }, { text: '書寫著', role: '做什麼' }, { text: '作業', role: '什麼' }],
          explain: '先說「怎麼樣」形容動作，加上「的」，再說做什麼（後面加「著」），最後說人或東西。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-drawing.png', before: '', join: '的', noun: '描繪著圖畫', ask: '什麼的描繪著圖畫', look: '再看看圖片，她的眼睛一直盯著畫紙。', options: ['專注', '吵鬧', '生氣', '難過'], clue: '提示：她一心一意，沒有分心。', explain: '答案是「專注」，完整的短語是「專注的描繪著圖畫」。' },
          { id: 'p2-pz2', img: 'pz-dance.png', before: '', join: '的', noun: '跳躍著舞步', ask: '什麼的跳躍著舞步', look: '再看看圖片，她跳起來像什麼？', options: ['輕盈', '笨重', '傷心', '害怕'], clue: '提示：她跳起來好像羽毛一樣。', explain: '答案是「輕盈」，完整的短語是「輕盈的跳躍著舞步」。' },
          { id: 'p2-pz3', img: 'pz-music.png', before: '', join: '的', noun: '聆聽著音樂', ask: '什麼的聆聽著音樂', look: '再看看圖片，他躺在沙發上。', options: ['輕鬆', '緊張', '生氣', '急忙'], clue: '提示：他躺著聽歌，好舒服。', explain: '答案是「輕鬆」，完整的短語是「輕鬆的聆聽著音樂」。' },
          { id: 'p2-pz4', img: 'pz-water-plant.png', before: '', join: '的', noun: '照顧著花草', ask: '什麼的照顧著花草', look: '再看看圖片，她慢慢的替每一盆花澆水。', options: ['細心', '粗心', '生氣', '害怕'], clue: '提示：她一片一片葉子都看得很仔細。', explain: '答案是「細心」，完整的短語是「細心的照顧著花草」。' },
          { id: 'p2-pz5', img: 'pz-crossing-guard.png', before: '', join: '的', noun: '守護著小朋友', ask: '什麼的守護著小朋友', look: '再看看圖片，導護志工每天準時站在路口。', options: ['認真', '懶惰', '傷心', '隨便'], clue: '提示：導護志工從來不偷懶。', explain: '答案是「認真」，完整的短語是「認真的守護著小朋友」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-drawing.png', parts: ['專注', '的', '描繪著', '圖畫'] },
          { id: 'pz2', img: 'pz-dance.png', parts: ['輕盈', '的', '跳躍著', '舞步'] },
          { id: 'pz3', img: 'pz-music.png', parts: ['輕鬆', '的', '聆聽著', '音樂'] },
          { id: 'pz4', img: 'pz-water-plant.png', parts: ['細心', '的', '照顧著', '花草'] },
          { id: 'pz5', img: 'pz-crossing-guard.png', parts: ['認真', '的', '守護著', '小朋友'] }
        ]
      },
      words: [
        { word: '展現', meaning: '拿出來讓大家看見。', img: 'show-skill.png' },
        { word: '不疾不徐', meaning: '不快也不慢，剛剛好。', img: 'steady-pace.png' }
      ],
      choose: [
        { id: 'pw1', word: '展現', options: ['比賽時，她展現出很棒的實力。', '她把畫藏在抽屜裡，展現給大家看。'], clue: '提示：想一想，「展現」是拿出來給人看，還是藏起來？', explain: '第一句用得對：比賽時把實力拿出來給大家看。藏在抽屜裡，就沒有人看得到。' },
        { id: 'pw2', word: '不疾不徐', options: ['爺爺不疾不徐的走上樓梯。', '小偷不疾不徐的拔腿狂奔。'], clue: '提示：想一想，「不疾不徐」是剛剛好的速度，還是非常快？', explain: '第一句用得對：爺爺穩穩的走，不快也不慢。拔腿狂奔是跑得非常快。' }
      ],
      make: [
        { id: 'pm1', word: '展現', clue: '提示：想想看，你在什麼時候把自己的本領拿出來給大家看？', model: '才藝表演時，我展現了彈鋼琴的本領。' },
        { id: 'pm2', word: '不疾不徐', clue: '提示：想想看，誰做事或走路不快也不慢？', model: '媽媽不疾不徐的把晚餐準備好。' }
      ]
    },
    pattern: [
      { key: 'buguan', id: 'bg', title: '不管……，總是……', img: 'buguan.png',
        meaning: '「不管」後面說各種情況，「總是」說不會改變的事。不管怎麼樣，結果都一樣。',
        examples: ['不管晴天或雨天，哥哥總是騎腳踏車上學。'],
        match: [
          { id: 'pt-bg-m1', img: 'pt-night-lamp.png', front: '不管我多晚回家，媽媽', options: ['總是留一盞燈等我。', '總是變成一隻貓。', '總是在屋頂上睡覺。'], clue: '提示：媽媽很愛我，會怎麼等我回家？', explain: '答案是「總是留一盞燈等我」：不管多晚，媽媽都會等我。' },
          { id: 'pt-bg-m2', img: 'pt-dog-wait.png', front: '不管颳風或下雨，小狗', options: ['總是在門口等我回家。', '總是飛到月亮上睡覺。', '總是用英文跟我聊天。'], clue: '提示：小狗很想念主人，每天會做什麼？', explain: '答案是「總是在門口等我回家」：天氣再壞，小狗都在門口等。' },
          { id: 'pt-bg-m3', img: 'pt-bedtime-story.png', front: '不管多累，妹妹睡前', options: ['總是要聽一個故事。', '總是要去游泳池。', '總是會長高十公分。'], clue: '提示：睡覺前，妹妹最喜歡做什麼？', explain: '答案是「總是要聽一個故事」：再累，妹妹都要聽故事才睡。' }
        ],
        conj: [
          { id: 'pt-bg-c1', full: '不管平日或假日，爺爺總是早起散步。', img: 'pt-grandpa-walk.png', sentence: '＿＿平日或假日，爺爺＿＿早起散步。', options: ['不管……，總是……', '……，因此……', '連……都……'], clue: '提示：不管哪一天，爺爺都做同一件事。數數看有幾個空格。', explain: '答案是「不管……，總是……」：不管平日或假日，爺爺總是早起散步。' },
          { id: 'pt-bg-c2', full: '不管功課多難，哥哥總是自己想辦法。', img: 'pt-hard-homework.png', sentence: '＿＿功課多難，哥哥＿＿自己想辦法。', options: ['不管……，總是……', '……，因此……', '連……都……'], clue: '提示：功課再難，哥哥都會怎麼做？數數看有幾個空格。', explain: '答案是「不管……，總是……」：不管功課多難，哥哥總是自己想辦法。' },
          { id: 'pt-bg-c3', full: '不管吃什麼，弟弟總是吃得乾乾淨淨。', img: 'pt-clean-plate.png', sentence: '＿＿吃什麼，弟弟＿＿吃得乾乾淨淨。', options: ['不管……，總是……', '……，因此……', '連……都……'], clue: '提示：吃什麼都一樣，弟弟都吃光光。數數看有幾個空格。', explain: '答案是「不管……，總是……」：不管吃什麼，弟弟總是吃得乾乾淨淨。' }
        ],
        half: [
          { id: 'pt-bg-h1', front: '不管天氣多冷，', clue: '提示：誰還是會做什麼事？記得要說「總是」。', model: '奶奶總是早起去市場買菜。' },
          { id: 'pt-bg-h2', front: '不管遇到什麼困難，', clue: '提示：誰會一直在你身邊？記得要說「總是」。', model: '家人總是陪在我身邊。' }
        ],
        whole: [
          { id: 'pt-bg-w1', clue: '提示：用「不管」說各種情況，「總是」說不會改變的事。想想看：有誰每天都一定會做某件事？', model: '不管晴天或雨天，導護志工總是站在路口保護我們。' }
        ] },
      { key: 'yinci', id: 'yc', title: '……，因此……', img: 'yinci.png',
        meaning: '前面先說原因，「因此」後面說因為這樣才有的結果。',
        examples: ['弟弟每天練習跳繩，因此跳得越來越好。'],
        match: [
          { id: 'pt-yc-m1', img: 'pt-forgot-umbrella.png', front: '小明忘了帶傘，', options: ['因此被雨淋溼了。', '因此變成一棵樹。', '因此飛上了天空。'], clue: '提示：下雨沒帶傘，會怎麼樣？', explain: '答案是「因此被雨淋溼了」：沒帶傘是原因，淋溼是結果。' },
          { id: 'pt-yc-m2', img: 'pt-slept-well.png', front: '妹妹昨晚很早就睡了，', options: ['因此今天精神很好。', '因此長出一對翅膀。', '因此不會說話了。'], clue: '提示：睡飽了，第二天會怎麼樣？', explain: '答案是「因此今天精神很好」：早睡是原因，精神好是結果。' },
          { id: 'pt-yc-m3', img: 'pt-clean-class.png', front: '大家一起打掃教室，', options: ['因此教室變得好乾淨。', '因此教室變成大海。', '因此大家都不見了。'], clue: '提示：一起打掃以後，教室會變得怎麼樣？', explain: '答案是「因此教室變得好乾淨」：打掃是原因，乾淨是結果。' }
        ],
        conj: [
          { id: 'pt-yc-c1', full: '小華每天練琴，因此彈得越來越好。', img: 'pt-piano.png', sentence: '小華每天練琴，＿＿彈得越來越好。', options: ['……，因此……', '不管……，總是……', '連……都……'], clue: '提示：前面是原因，後面是結果。數數看有幾個空格。', explain: '答案是「……，因此……」：每天練琴是原因，彈得越來越好是結果。' },
          { id: 'pt-yc-c2', full: '這條路常常塞車，因此我們提早出門。', img: 'pt-traffic.png', sentence: '這條路常常塞車，＿＿我們提早出門。', options: ['……，因此……', '不管……，總是……', '連……都……'], clue: '提示：為什麼要提早出門？數數看有幾個空格。', explain: '答案是「……，因此……」：常常塞車是原因，提早出門是結果。' },
          { id: 'pt-yc-c3', full: '爸爸很愛看書，因此家裡有好多書。', img: 'pt-bookshelf.png', sentence: '爸爸很愛看書，＿＿家裡有好多書。', options: ['……，因此……', '不管……，總是……', '連……都……'], clue: '提示：家裡為什麼有好多書？數數看有幾個空格。', explain: '答案是「……，因此……」：爸爸愛看書是原因，家裡書很多是結果。' }
        ],
        half: [
          { id: 'pt-yc-h1', front: '今天下大雨，', clue: '提示：下大雨會發生什麼事？記得要說「因此」。', model: '因此運動會延期了。' },
          { id: 'pt-yc-h2', front: '弟弟吃太多糖果，', clue: '提示：吃太多糖果，牙齒會怎麼樣？記得要說「因此」。', model: '因此牙齒蛀了一個洞。' }
        ],
        whole: [
          { id: 'pt-yc-w1', clue: '提示：先說原因，再用「因此」說結果。想想看：你最近做了什麼事，結果怎麼樣？', model: '我每天幫忙澆花，因此陽臺的花開得好漂亮。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把東西寫得像人一樣，會做人才會做的事。', example: '課文用「我」來說話，把小綠人寫成會站崗、會歡呼的守護者。',
          show: { sentence: '紅綠燈眨眨眼睛，提醒大家停下來。', mark: ['眨眨眼睛', '提醒大家'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '路燈彎著腰，替我照亮回家的路。', answer: true, mark: ['彎著腰'], clue: '提示：路燈會不會彎腰？', explain: '是擬人：路燈不會彎腰，這句把路燈寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '路燈在晚上會亮起來。', answer: false, clue: '提示：這句話裡的路燈，有沒有做人才會做的事？', explain: '不是擬人：只說路燈晚上會亮，沒有把路燈寫得像人。' }
          ],
          pick: [
            { id: 'rh-pe-p1', mark: ['揮揮手'], options: ['斑馬線上的小綠人向我揮揮手。', '斑馬線是白色的。'], clue: '提示：哪一句的東西，做了人才會做的事？', explain: '「小綠人向我揮揮手」是擬人：號誌燈不會揮手。' },
            { id: 'rh-pe-p2', mark: ['大聲喊'], options: ['公車大聲喊：快上車！', '公車停在站牌旁邊。'], clue: '提示：公車會不會說話？', explain: '「公車大聲喊」是擬人：公車不會說話。' },
            { id: 'rh-pe-p3', mark: ['睡著了'], options: ['夜深了，馬路累得睡著了。', '夜深了，馬路上沒有車。', '馬路像一條長長的帶子。'], clue: '提示：哪一句的馬路，做了人才會做的事？', explain: '「馬路累得睡著了」是擬人：馬路不會睡覺。' },
            { id: 'rh-pe-p4', mark: ['生氣的瞪著'], options: ['小紅人生氣的瞪著闖紅燈的人。', '小紅人的燈亮了。', '小紅人像一顆紅蘋果。'], clue: '提示：小紅人會不會生氣、會不會瞪人？', explain: '「小紅人生氣的瞪著」是擬人：號誌燈不會生氣。' },
            { id: 'rh-pe-p5', mark: ['伸出手臂'], options: ['柵欄伸出手臂，擋住來車。', '柵欄放下來了。', '柵欄像一根長長的筷子。', '火車開過去了。'], clue: '提示：哪一句的柵欄，做了人才會做的事？', explain: '「柵欄伸出手臂」是擬人：柵欄沒有手臂。' },
            { id: 'rh-pe-p6', mark: ['笑咪咪的'], options: ['太陽笑咪咪的看著我們上學。', '太陽出來了。', '太陽像一顆大火球。', '今天天氣很熱。'], clue: '提示：太陽會不會笑？', explain: '「太陽笑咪咪的」是擬人：太陽不會笑。' }
          ] },
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞，隔開來重複說好幾次，讀起來有節奏。', example: '課文說「不管」白天或夜晚，「不管」晴天或雨天。',
          show: { sentence: '不管颳風或下雨，不管天冷或天熱，導護志工都站在路口。', mark: ['不管'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '有人走路，有人騎車，有人坐公車。', answer: true, mark: ['有人'], clue: '提示：找找看，有沒有同樣的詞隔開來說了好幾次？', explain: '是類疊：「有人」隔開來說了三次。' },
            { id: 'rh-rp-y2', sentence: '大家都安全的到學校了。', answer: false, clue: '提示：仔細聽，有沒有同樣的字一直重複？', explain: '不是類疊：這句話沒有重複的說法。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['一步一步，我們走過斑馬線。', '我們走過斑馬線。'], mark: ['一步'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「一步」說了兩次，是類疊。' },
            { id: 'rh-rp-p2', options: ['看一看左邊，看一看右邊，再過馬路。', '過馬路要小心。'], mark: ['看一看'], clue: '提示：仔細聽，哪一句有同樣的話隔開來說了兩次？', explain: '「看一看」說了兩次，是類疊。' },
            { id: 'rh-rp-p3', options: ['開開心心的上學，安安全全的回家。', '我們上學，然後回家。', '馬路像一條灰色的河。'], mark: ['開開心心', '安安全全'], clue: '提示：哪一句有重疊的字，讀起來有節奏？', explain: '「開開心心」、「安安全全」重複了字，是類疊。' },
            { id: 'rh-rp-p4', options: ['等一等，再等一等，小綠人就出來了。', '小綠人出來了。', '小綠人在跟我招手。'], mark: ['等一等'], clue: '提示：仔細聽，哪一句有同樣的話說了兩次？', explain: '「等一等」說了兩次，是類疊。' },
            { id: 'rh-rp-p5', options: ['一輛又一輛的車子停在白線後面。', '車子停在白線後面。', '車子像一排小甲蟲。', '路口有一個警察。'], mark: ['一輛又一輛'], clue: '提示：哪一句有同樣的詞說了兩次？', explain: '「一輛又一輛」重複說「一輛」，是類疊。' },
            { id: 'rh-rp-p6', options: ['不管早上或晚上，不管晴天或陰天，它都在那裡。', '它一直都在那裡。', '它對我眨眨眼睛。', '路口有一盞燈。'], mark: ['不管'], clue: '提示：仔細聽，哪一句有同樣的詞隔開來說了兩次？', explain: '「不管」說了兩次，是類疊。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '紅綠燈對著我眨眼睛。', answer: '擬人', clue: '提示：紅綠燈會不會眨眼睛？這句話把它寫得像什麼？', explain: '答案是「擬人」：紅綠燈不會眨眼睛，這句把它寫得像人一樣。' },
        { id: 'rh2', sentence: '斑馬線躺在馬路上，讓大家踩著過去。', answer: '擬人', clue: '提示：斑馬線會不會躺下來？', explain: '答案是「擬人」：斑馬線不會躺，這句把它寫得像人一樣。' },
        { id: 'rh3', sentence: '一個接一個，一個接一個，大家排好隊過馬路。', answer: '類疊', clue: '提示：找找看，有沒有同一句話說了兩次？', explain: '答案是「類疊」：「一個接一個」說了兩次。' },
        { id: 'rh4', sentence: '高高興興的出門，快快樂樂的回家。', answer: '類疊', clue: '提示：仔細聽，有沒有重疊的字，讀起來很有節奏？', explain: '答案是「類疊」：「高高興興」、「快快樂樂」重複了字。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B08 = d; }
})(this);

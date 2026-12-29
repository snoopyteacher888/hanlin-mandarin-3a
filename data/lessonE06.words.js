/* 二下（翰林）第 6 課〈好好的說話〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['語安、小晴、家成和老師', '明光和愛心媽媽', '農夫', '小水滴'], paras: [1, 3, 8], why: '語安寫信給小晴，信裡說了家成和老師的事。' },
      { id: 'wh-shi', key: '事', options: ['語安寫信說家成學會把話說完整', '大家去郊遊', '班上舉行運動會', '小晴生病了'], paras: [3, 4], why: '家成第一次回答不完整，後來想了想，回答得完整又有禮貌。' },
      { id: 'wh-time', key: '時', options: ['上生活課的時候', '放暑假時', '過年時', '半夜'], paras: [3], why: '信裡說的事，發生在上生活課的時候。' },
      { id: 'wh-di', key: '地', options: ['語安的教室', '臺南的海邊', '公園', '醫院'], paras: [3, 4], why: '老師在課堂上問大家問題。' },
      { id: 'wh-wu', key: '物', options: ['一封信', '一顆足球', '一張照片', '一本故事書'], paras: [1, 9], why: '這一課是語安寫給小晴的一封信。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['家成第一次說了幾個詞？', '第二次他說清楚先做什麼、再做什麼了嗎？'], why: '第二次家成說出完整的句子，用詞也比較文雅，所以大家覺得更完整、更有禮貌。' },
      qj: { think: ['家成第一次和第二次回答，有什麼不一樣？', '老師提醒大家什麼？'], why: '說話前先想一想，把意思說完整，用詞有禮貌，才是好好的說話。' }
    },
    talkChoices: {
      k1: { good: ['放學後，我先把功課寫完，再去公園溜滑梯。', '放學回家，我先洗澡，再幫媽媽擺碗筷。'], bad: ['我先在學校上課，再跟同學一起吃營養午餐。', '我喜歡去公園玩，還喜歡在家裡看卡通。'], why: '題目問放學後做的兩件事，要用「先……再……」。上課、吃午餐是放學前的事；「去公園玩」沒有用「先……再……」。' },
      k2: { good: ['我想寫信給外公，告訴他我學會游泳了。', '我想寫信給轉學的好朋友，告訴他我好想他。'], bad: ['我會用鉛筆寫信，寫完再放進紅色信封。', '我昨天收到一張卡片，上面畫了可愛的小熊。'], why: '題目問想寫給誰、告訴他什麼。「放進紅色信封」沒有說寫給誰；「收到一張卡片」是別人寫給你的。' }
    },
    hanzi: [
      { id: 'h-臺', combo: { type: '會意字', pict: '上面像高高的屋頂，下面是「至」，表示人可以走到上面。高高的平臺，就是這個字。' }, char: '臺', zhuyin: 'ㄊㄞˊ', radical: '至', strokes: 14, words: ['臺南', '舞臺'], say: '臺，舞臺的臺', cloze: '舞＿', img: 'cw-stage.png', options: ['臺', '室', '堂', '喜'], clue: '這個字的上面像高高的房子，下面是「至」。', explain: '答案是「臺」；「室」的上面是寶蓋頭，「堂」的下面是「土」，「喜」的下面是「口」。', parts: ['吉', '冖', '至'], story: '人走到高高的地方站著，就是「臺」。', sentence: '我們上臺唱歌給大家聽。' },
      { id: 'h-告', combo: { type: '會意字', pict: '上面像「牛」，下面是「口」。用嘴巴把事情說出來，就是這個字。' }, char: '告', zhuyin: 'ㄍㄠˋ', radical: '口', strokes: 7, words: ['告訴', '報告'], say: '告，報告的告', cloze: '報＿', img: 'tell.png', options: ['告', '吉', '舌', '浩'], clue: '這個字的上面像「牛」，下面是「口」。', explain: '答案是「告」；「吉」的上面是「士」，「舌」的上面是「千」，「浩」的左邊是三點水。', parts: ['牛', '口'], story: '開口把事情說給大家聽，就是「告」。', sentence: '我要告訴媽媽一個好消息。' },
      { id: 'h-整', combo: { type: '形聲字', pict: '上面是「敕」，下面的「正」念起來像這個字。把東西放得端端正正，就是這個字。' }, char: '整', zhuyin: 'ㄓㄥˇ', radical: '攴', strokes: 16, words: ['完整', '整齊'], say: '整，整齊的整', cloze: '＿齊', img: 'complete.png', options: ['整', '正', '政', '證'], clue: '這個字的上面是「敕」，下面是「正」。', explain: '答案是「整」；「正」的上面沒有「敕」，「政」的右邊是反文旁，「證」的左邊是言字旁。', parts: ['敕', '正'], story: '把東西排得端端正正，就是「整」齊。', sentence: '我把書桌收拾得很整齊。' },
      { id: 'h-廁', combo: { type: '形聲字', pict: '外面的「广」像房子，裡面的「則」念起來有點像這個字。' }, char: '廁', zhuyin: 'ㄘㄜˋ', radical: '广', strokes: 12, words: ['廁所', '公廁'], say: '廁，公廁的廁', cloze: '公＿', img: 'toilet.png', options: ['廁', '側', '測', '則'], clue: '這個字的外面是「广」，裡面是「則」。', explain: '答案是「廁」；「側」的左邊是人字旁，「測」的左邊是三點水，「則」的外面沒有「广」。', parts: ['广', '則'], story: '房子裡大小便的地方，就是「廁」所。', sentence: '下課鐘響，我先去上廁所。' },
      { id: 'h-足', combo: { type: '象形字', pict: '上面的「口」像膝蓋，下面像小腿和腳掌。人的腳，就是這個字。' }, char: '足', zhuyin: 'ㄗㄨˊ', radical: '足', strokes: 7, words: ['足球', '手足'], say: '足，手足的足', cloze: '手＿', img: 'soccer.png', options: ['足', '走', '是', '定'], clue: '這個字的上面是「口」，下面像腳掌。', explain: '答案是「足」；「走」的上面是「土」，「是」的上面是「日」，「定」的上面是寶蓋頭。', parts: ['口', '止'], story: '像一隻腳的樣子，就是「足」。', sentence: '哥哥是足球隊的隊長。' },
      { id: 'h-從', combo: { type: '會意字', pict: '左邊是「彳」，表示走路；右邊像兩個人一前一後。一個人跟著另一個人走，就是這個字。' }, char: '從', zhuyin: 'ㄘㄨㄥˊ', radical: '彳', strokes: 11, words: ['自從', '從前'], say: '從，從前的從', cloze: '＿前', img: 'since.png', options: ['從', '徒', '縱', '促'], clue: '這個字的左邊是雙人旁，右邊有兩個「人」。', explain: '答案是「從」；「徒」的右邊是「走」，「縱」的左邊是糸字旁，「促」的左邊是人字旁。', parts: ['彳', '人', '人', '止'], story: '一個人跟著另一個人走，就是「從」。', sentence: '我每天從家裡走路到學校。' },
      { id: 'h-夠', combo: { layout: 'lr', parts: [['句', 's', ''], ['多', 'm', '很多']] }, char: '夠', zhuyin: 'ㄍㄡˋ', radical: '夕', strokes: 11, words: ['能夠', '足夠'], say: '夠，足夠的夠', cloze: '足＿', img: 'able.png', options: ['夠', '狗', '句', '移'], clue: '這個字的左邊是「句」，右邊是「多」。', explain: '答案是「夠」；「狗」的左邊是犬字旁，「句」的右邊沒有「多」，「移」的左邊是禾字旁。', parts: ['句', '多'], story: '說了很多「句」話，「多」到不用再說了，就是「夠」。', sentence: '這些水夠我們喝一整天。', build: { layout: 'lr', show: ['句', '？'], answer: '多', options: ['多', '夕', '久', '名'], clue: '想一想：兩個「夕」疊起來，就放在右邊。' } },
      { id: 'h-昨', combo: { layout: 'lr', parts: [['日', 'm', '日子'], ['乍', 's', '']] }, char: '昨', zhuyin: 'ㄗㄨㄛˊ', radical: '日', strokes: 9, words: ['昨天', '昨晚'], say: '昨，昨晚的昨', cloze: '＿晚', img: 'yesterday.png', options: ['昨', '作', '炸', '怎'], clue: '這個字的左邊是日字旁，右邊是「乍」。', explain: '答案是「昨」；「作」的左邊是人字旁，「炸」的左邊是火字旁，「怎」的下面是「心」。', parts: ['日', '乍'], story: '和日子有關，今天的前一天，就是「昨」天。', sentence: '昨天我去外婆家玩。', build: { layout: 'lr', show: ['？', '乍'], answer: '日', options: ['日', '目', '口', '月'], clue: '想一想：跟時間有關，左邊放太陽的樣子。' } },
      { id: 'h-球', combo: { layout: 'lr', parts: [['王', 'm', '玉'], ['求', 's', '']] }, char: '球', zhuyin: 'ㄑㄧㄡˊ', radical: '玉', strokes: 11, words: ['玩球', '籃球'], say: '球，籃球的球', cloze: '籃＿', img: 'play-ball.png', options: ['球', '求', '救', '裘'], clue: '這個字的左邊是玉字旁，右邊是「求」。', explain: '答案是「球」；「求」的左邊沒有玉字旁，「救」的右邊是反文旁，「裘」的下面是「衣」。', parts: ['王', '求'], story: '左邊是玉，右邊的「求」念起來像。圓圓的東西，就是「球」。', sentence: '弟弟抱著一顆大皮球。', build: { layout: 'lr', show: ['？', '求'], answer: '王', options: ['王', '土', '木', '扌'], clue: '想一想：古時候圓圓的美玉，左邊放玉字旁。' } },
      { id: 'h-捧', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['奉', 's', '']] }, char: '捧', zhuyin: 'ㄆㄥˇ', radical: '手', strokes: 11, words: ['捧腹大笑', '捧花'], say: '捧，捧花的捧', cloze: '＿花', img: 'belly-laugh.png', options: ['捧', '棒', '奉', '碰'], clue: '這個字的左邊是手的樣子，右邊是「奉」。', explain: '答案是「捧」；「棒」的左邊是木字旁，「奉」的左邊沒有手的樣子，「碰」的左邊是石字旁。', parts: ['扌', '奉'], story: '用雙手把東西托起來，就是「捧」。', sentence: '妹妹小心的捧著一碗熱湯。', build: { layout: 'lr', show: ['？', '奉'], answer: '扌', options: ['扌', '木', '氵', '亻'], clue: '想一想：用雙手托著，左邊放這個部首。' } },
      { id: 'h-腹', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['复', 's', '']] }, char: '腹', zhuyin: 'ㄈㄨˋ', radical: '肉', strokes: 13, words: ['捧腹大笑', '腹部'], say: '腹，腹部的腹', cloze: '＿部', img: 'belly-laugh.png', options: ['腹', '複', '覆', '復'], clue: '這個字的左邊是肉字旁，右邊是「复」。', explain: '答案是「腹」；「複」的左邊是衣字旁，「覆」的上面是「襾」，「復」的左邊是雙人旁。', parts: ['月', '复'], story: '身體上的肚子，就是「腹」。', sentence: '我的腹部有點痛。', build: { layout: 'lr', show: ['？', '复'], answer: '月', options: ['月', '日', '目', '木'], clue: '想一想：肚子是身體的一部分，左邊放肉字旁。' } },
      { id: 'h-訴', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['斥', 's', '']] }, char: '訴', zhuyin: 'ㄙㄨˋ', radical: '言', strokes: 12, words: ['告訴', '哭訴'], say: '訴，哭訴的訴', cloze: '哭＿', img: 'tell.png', options: ['訴', '斥', '拆', '折'], clue: '這個字的左邊是言字旁，右邊是「斥」。', explain: '答案是「訴」；「斥」的左邊沒有言字旁，「拆」的左邊是手的樣子，「折」的右邊是「斤」。', parts: ['言', '斥'], story: '用話把心裡的事說出來，就是「訴」。', sentence: '我把心事訴說給好朋友聽。', build: { layout: 'lr', show: ['？', '斥'], answer: '言', options: ['言', '口', '木', '扌'], clue: '想一想：把事情說出來，左邊放說話的部首。' } },
      { id: 'h-所', combo: { layout: 'lr', parts: [['戶', 'm', '門'], ['斤', 's', '']] }, char: '所', zhuyin: 'ㄙㄨㄛˇ', radical: '戶', strokes: 8, words: ['廁所', '所以'], say: '所，所以的所', cloze: '＿以', img: 'toilet.png', options: ['所', '斤', '近', '新'], clue: '這個字的左邊是「戶」，右邊是「斤」。', explain: '答案是「所」；「斤」的左邊沒有「戶」，「近」的外面是辵字旁，「新」的左邊是「亲」。', parts: ['戶', '斤'], story: '有門的地方，就是住「所」。', sentence: '這裡是我們的住所。', build: { layout: 'lr', show: ['戶', '？'], answer: '斤', options: ['斤', '欠', '力', '刀'], clue: '想一想：古時候砍木頭的工具，右邊放這個部件。' } },
      { id: 'h-踢', combo: { layout: 'lr', parts: [['⻊', 'm', '腳'], ['易', 's', '']] }, char: '踢', zhuyin: 'ㄊㄧ', radical: '足', strokes: 15, words: ['踢', '踢毽子'], say: '踢，踢毽子的踢', cloze: '＿毽子', img: 'kick.png', options: ['踢', '剔', '惕', '易'], clue: '這個字的左邊是足字旁，右邊是「易」。', explain: '答案是「踢」；「剔」的右邊是立刀旁，「惕」的左邊是豎心旁，「易」的左邊沒有足字旁。', parts: ['⻊', '易'], story: '用腳去碰，就是「踢」。', sentence: '他用力把球踢進球門。', build: { layout: 'lr', show: ['？', '易'], answer: '⻊', options: ['⻊', '口', '扌', '氵'], clue: '想一想：用腳碰東西，左邊放腳的部首。' } },
      { id: 'h-比', combo: { type: '會意字', pict: '像兩個人一前一後並排站在一起。放在一起看誰高，就是這個字。' }, char: '比', zhuyin: 'ㄅㄧˇ', radical: '比', strokes: 4, words: ['比', '比賽'], say: '比，比賽的比', cloze: '＿賽', img: 'compare.png', options: ['比', '北', '化', '此'], clue: '這個字像兩個「匕」並排。', explain: '答案是「比」；「北」是兩個人背對背，「化」的左邊是人字旁，「此」的左邊是「止」。', parts: ['匕', '匕'], story: '兩個人並排站，看誰比較高，就是「比」。', sentence: '哥哥比我高一個頭。' },
      { id: 'h-校', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['交', 's', '']] }, char: '校', zhuyin: 'ㄒㄧㄠˋ', radical: '木', strokes: 10, words: ['學校', '校長'], say: '校，校長的校', cloze: '＿長', img: 'school.png', options: ['校', '交', '較', '效'], clue: '這個字的左邊是木字旁，右邊是「交」。', explain: '答案是「校」；「交」的左邊沒有木字旁，「較」的左邊是車字旁，「效」的右邊是反文旁。', parts: ['木', '交'], story: '左邊是木，右邊的「交」念起來像。讀書的地方，就是學「校」。', sentence: '我們學校有一棵大榕樹。', build: { layout: 'lr', show: ['？', '交'], answer: '木', options: ['木', '扌', '禾', '火'], clue: '想一想：古時候用樹幹圍起來的地方，左邊放這個部首。' } },
      { id: 'h-信', combo: { type: '會意字', pict: '左邊是「人」，右邊是「言」。人說的話要算數，就是這個字。' }, char: '信', zhuyin: 'ㄒㄧㄣˋ', radical: '人', strokes: 9, words: ['信', '信封'], say: '信，信封的信', cloze: '＿封', img: 'letter.png', options: ['信', '言', '計', '位'], clue: '這個字的左邊是人字旁，右邊是「言」。', explain: '答案是「信」；「言」的左邊沒有人字旁，「計」的左邊是言字旁，「位」的右邊是「立」。', parts: ['亻', '言'], story: '人說話要算數，讓人相信，就是「信」。', sentence: '我寫了一封信給外婆。' },
      { id: 'h-祝', combo: { layout: 'lr', parts: [['礻', 'm', '神明'], ['兄', 's', '']] }, char: '祝', zhuyin: 'ㄓㄨˋ', radical: '示', strokes: 10, words: ['祝', '祝福'], say: '祝，祝福的祝', cloze: '＿福', img: 'wish.png', options: ['祝', '兄', '況', '視'], clue: '這個字的左邊是示字旁，右邊是「兄」。', explain: '答案是「祝」；「兄」的左邊沒有示字旁，「況」的左邊是兩點水，「視」的右邊是「見」。', parts: ['礻', '兄'], story: '向神明說好話，希望大家平安，就是「祝」。', sentence: '我們祝老師天天快樂。', build: { layout: 'lr', show: ['？', '兄'], answer: '礻', options: ['礻', '衤', '扌', '木'], clue: '想一想：向神明說好話，左邊放示字旁。' } }
    ],
    vocab: [
      { id: 'v-自從', cloze: true, clozeOptions: ['自從', '雖然', '可是', '所以'], word: '自從', meaning: '由過去某一個時間開始算起。', example: '＿＿養了小狗，弟弟每天都很開心。', img: 'since.png', options: ['自從', '搬', '告訴', '禮貌'] },
      { id: 'v-搬', cloze: true, clozeOptions: ['搬', '吃', '唱', '聽'], word: '搬', meaning: '把東西或住的地方移到別處。', example: '我們一起把桌子＿到教室外面。', img: 'move-house.png', options: ['搬', '臺南', '完整', '學校'] },
      { id: 'v-臺南', cloze: true, clozeOptions: ['臺南', '冰箱', '書包', '月亮'], word: '臺南', meaning: '一個有很多古老廟宇和古蹟的城市，在嘉義和高雄之間。', example: '暑假我們去＿＿看古老的城門。', img: 'tainan.png', options: ['臺南', '能夠', '廁所', '信'] },
      { id: 'v-能夠', cloze: true, clozeOptions: ['能夠', '不要', '討厭', '忘記'], word: '能夠', meaning: '可以、有本事做到。', example: '我希望自己＿＿游到對岸。', img: 'able.png', options: ['能夠', '昨天', '踢', '祝'] },
      { id: 'v-昨天', cloze: true, clozeOptions: ['昨天', '明年', '後天', '下週'], word: '昨天', meaning: '今日的前一日。', example: '＿＿下了一整天的雨。', img: 'yesterday.png', options: ['昨天', '玩球', '足球', '自從'] },
      { id: 'v-玩球', cloze: true, clozeOptions: ['玩球', '睡覺', '洗澡', '吃飯'], word: '玩球', meaning: '用圓圓的皮製用品拍、丟、踢來遊戲。', example: '下課時，我們在操場＿＿。', img: 'play-ball.png', options: ['玩球', '捧腹大笑', '比', '搬'] },
      { id: 'v-捧腹大笑', cloze: true, clozeOptions: ['捧腹大笑', '傷心難過', '生氣跺腳', '安靜無聲'], word: '捧腹大笑', meaning: '樂得抱著肚子，形容覺得非常有趣。', example: '小丑的表演讓大家＿＿＿＿。', img: 'belly-laugh.png', options: ['捧腹大笑', '告訴', '禮貌', '臺南'] },
      { id: 'v-告訴', cloze: true, clozeOptions: ['告訴', '藏起', '丟掉', '忘了'], word: '告訴', meaning: '把事情說給別人聽。', example: '我把好消息＿＿媽媽。', img: 'tell.png', options: ['告訴', '完整', '學校', '能夠'] },
      { id: 'v-完整', cloze: true, clozeOptions: ['完整', '破爛', '髒亂', '吵鬧'], word: '完整', meaning: '全部都有，沒有少一部分。', example: '這片拼圖一塊也沒少，很＿＿。', img: 'complete.png', options: ['完整', '廁所', '信', '昨天'] },
      { id: 'v-廁所', cloze: true, clozeOptions: ['廁所', '屋頂', '樹上', '天空'], word: '廁所', meaning: '大小便的地方。', example: '想上＿＿，要先舉手跟老師說。', img: 'toilet.png', options: ['廁所', '踢', '祝', '玩球'] },
      { id: 'v-踢', cloze: true, clozeOptions: ['踢', '吃', '聽', '畫'], word: '踢', meaning: '用腳去碰撞東西。', example: '他把皮球＿得好遠。', img: 'kick.png', options: ['踢', '足球', '自從', '捧腹大笑'] },
      { id: 'v-足球', cloze: true, clozeOptions: ['足球', '鉛筆', '冰箱', '雨傘'], word: '足球', meaning: '用腳踢、不能用手碰的團隊運動，常在大草地上比賽。', example: '哥哥參加學校的＿＿隊。', img: 'soccer.png', options: ['足球', '比', '搬', '告訴'] },
      { id: 'v-比', cloze: true, clozeOptions: ['比', '跟', '被', '把'], word: '比', meaning: '把兩樣東西放在一起，分出高低、好壞。', example: '大象＿小狗大得多。', img: 'compare.png', options: ['比', '禮貌', '臺南', '完整'] },
      { id: 'v-禮貌', cloze: true, clozeOptions: ['禮貌', '力氣', '脾氣', '玩具'], word: '禮貌', meaning: '對人尊重、說話客氣的樣子。', example: '見到長輩要問好，才有＿＿。', img: 'polite.png', options: ['禮貌', '學校', '能夠', '廁所'] },
      { id: 'v-學校', cloze: true, clozeOptions: ['學校', '月亮', '海底', '雲上'], word: '學校', meaning: '老師教書、小朋友上課讀書的地方。', example: '每天早上，我七點半到＿＿。', img: 'school.png', options: ['學校', '信', '昨天', '踢'] },
      { id: 'v-信', cloze: true, clozeOptions: ['信', '鞋', '鍋', '球'], word: '信', meaning: '寫在紙上，寄給別人看的話。', example: '我寫了一封＿給遠方的朋友。', img: 'letter.png', options: ['信', '祝', '玩球', '足球'] },
      { id: 'v-祝', cloze: true, clozeOptions: ['祝', '打', '罵', '丟'], word: '祝', meaning: '說好話，希望別人好。', example: '我＿你生日快樂！', img: 'wish.png', options: ['祝', '自從', '捧腹大笑', '比'] }
    ],
    charwords: [
      { id: 'cw-臺', char: '臺', img: 'cw-stage.png', charMeaning: '高起來、可以站人的地方。', word: '舞臺', meaning: '表演的人站的、高起來的地方。', example: '學校的＿＿上正在表演話劇。', options: ['舞臺', '報告', '從前', '腹部'] },
      { id: 'cw-告', char: '告', img: 'cw-report.png', charMeaning: '說給人聽。', word: '報告', meaning: '把學到或看到的事說給大家聽。', example: '我上臺＿＿這次的觀察。', options: ['報告', '整齊', '足夠', '哭訴'] },
      { id: 'cw-整', char: '整', img: 'cw-neat.png', charMeaning: '不亂；全部。', word: '整齊', meaning: '有次序、排得不亂。', example: '鞋子排得很＿＿。', options: ['整齊', '公廁', '昨晚', '所以'] },
      { id: 'cw-廁', char: '廁', img: 'cw-public-toilet.png', charMeaning: '大小便的地方。', word: '公廁', meaning: '給大家使用的洗手間。', example: '公園裡有乾淨的＿＿。', options: ['公廁', '手足', '籃球', '踢毽子'] },
      { id: 'cw-足', char: '足', img: 'cw-siblings.png', charMeaning: '腳；滿了。', word: '手足', meaning: '兄弟姊妹。', example: '哥哥和我是＿＿，感情很好。', options: ['手足', '從前', '捧花', '比賽'] },
      { id: 'cw-從', char: '從', img: 'cw-long-ago.png', charMeaning: '由、自。', word: '從前', meaning: '很久很久的過去。', example: '＿＿有一位老爺爺住在山上。', options: ['從前', '足夠', '腹部', '校長'] },
      { id: 'cw-夠', char: '夠', img: 'cw-enough.png', charMeaning: '數量剛好或比需要的多。', word: '足夠', meaning: '數量有餘，需要的都有了。', example: '這些錢＿＿買兩枝筆。', options: ['足夠', '昨晚', '哭訴', '信封'] },
      { id: 'cw-昨', char: '昨', img: 'cw-last-night.png', charMeaning: '前一天。', word: '昨晚', meaning: '前一天的夜裡。', example: '＿＿下了一場大雨。', options: ['昨晚', '籃球', '所以', '祝福'] },
      { id: 'cw-球', char: '球', img: 'cw-basketball.png', charMeaning: '圓形的東西。', word: '籃球', meaning: '把圓圓的東西投進高高的網框裡的運動。', example: '哥哥放學後去打＿＿。', options: ['籃球', '捧花', '踢毽子', '舞臺'] },
      { id: 'cw-捧', char: '捧', img: 'cw-bouquet.png', charMeaning: '用雙手托著。', word: '捧花', meaning: '新娘雙手拿著的一小束漂亮植物。', example: '新娘手上拿著＿＿。', options: ['捧花', '腹部', '比賽', '報告'] },
      { id: 'cw-腹', char: '腹', img: 'cw-belly.png', charMeaning: '肚子。', word: '腹部', meaning: '肚子那一塊。', example: '他吃太多，＿＿脹脹的。', options: ['腹部', '哭訴', '校長', '整齊'] },
      { id: 'cw-訴', char: '訴', img: 'cw-cry-tell.png', charMeaning: '說給別人聽。', word: '哭訴', meaning: '流著眼淚說出心裡的委屈。', example: '妹妹向媽媽＿＿被欺負的事。', options: ['哭訴', '所以', '信封', '公廁'] },
      { id: 'cw-所', char: '所', img: 'cw-umbrella.png', charMeaning: '地方；表示結果。', word: '所以', meaning: '表示前面說的是原因，後面是結果。', example: '外面下雨了，＿＿我們帶傘。', options: ['所以', '踢毽子', '祝福', '手足'] },
      { id: 'cw-踢', char: '踢', img: 'cw-shuttlecock.png', charMeaning: '用腳碰撞。', word: '踢毽子', meaning: '用腳把有羽毛的小玩具一直往上抬，不讓它掉地上。', example: '下課時我們在走廊＿＿＿。', options: ['踢毽子', '比賽', '舞臺', '從前'] },
      { id: 'cw-比', char: '比', img: 'cw-race.png', charMeaning: '放在一起較量。', word: '比賽', meaning: '大家一起較量，看誰最好。', example: '我參加跑步＿＿。', options: ['比賽', '校長', '報告', '足夠'] },
      { id: 'cw-校', char: '校', img: 'cw-principal.png', charMeaning: '教書讀書的地方。', word: '校長', meaning: '管理全部老師和學生的人。', example: '＿＿在朝會上說話。', options: ['校長', '信封', '整齊', '昨晚'] },
      { id: 'cw-信', char: '信', img: 'cw-envelope.png', charMeaning: '寫給別人的話；相信。', word: '信封', meaning: '寄東西時，把紙張裝進去的紙袋，外面寫地址。', example: '我在＿＿上寫好地址。', options: ['信封', '祝福', '公廁', '籃球'] },
      { id: 'cw-祝', char: '祝', img: 'cw-blessing.png', charMeaning: '說好話，希望別人好。', word: '祝福', meaning: '希望別人好運、平安的心意。', example: '生日時，大家給我滿滿的＿＿。', options: ['祝福', '舞臺', '手足', '捧花'] }
    ],
    idioms: [
      { id: 'i-心滿意足', situationImg: 'id-content-kid.png',
        anim: { bg: 'home', a: { a: ['🧒', 40, 62, 13], b: ['🍦', 70, 55, 10], c: ['😊', 40, 35, 10] },
          s: [['弟弟想吃冰淇淋想了好久。', [['in', 'a']]],
            ['媽媽買了一支給他。', [['pop', 'b']]],
            ['弟弟吃完，摸摸肚子，覺得好滿足。', [['pop', 'c'], ['bob', 'a']]]] },
        idiom: '心滿意足', char: '足', meaning: '心裡非常滿意，覺得很開心。', example: '收到想要的生日禮物，妹妹心滿意足的笑了。', situation: '弟弟終於吃到想吃的冰淇淋，覺得好滿意。',
        fill: { options: ['吃完一大碗牛肉麵，爸爸＿＿＿＿的摸摸肚子。', '他的玩具被弄壞了，＿＿＿＿的哭了起來。'], clue: '提示：哪一句的人心裡很滿意？', explain: '第一句用得對：吃飽了很滿意。玩具壞掉會難過，句子說不通。' } },
      { id: 'i-比手畫腳', situationImg: 'id-gesture.png',
        anim: {
          fix: { a: { k1: ['👧', 60, 62, 13], k2: ['👦', 78, 62, 13] }, s: { 2: [['wig', 'a'], ['wig', 'k1'], ['wig', 'k2']], 3: [['jump', 'a'], ['jump', 'k1'], ['jump', 'k2']] } },
          bg: 'park', a: { a: ['🧑', 35, 62, 13], b: ['👋', 55, 45, 10], c: ['❓', 70, 40, 10] },
          s: [['外國的遊客來問路。', [['in', 'a']]],
            ['大家聽不懂，只好用手比、用腳畫。', [['wig', 'b'], ['shake', 'b']]],
            ['比了好久，終於知道要去哪裡了。', [['pop', 'c'], ['bob', 'a']]]] },
        idiom: '比手畫腳', char: '比', meaning: '說話時用手和腳做動作來幫忙表達。', example: '他說得太急，一邊說一邊比手畫腳。', situation: '聽不懂對方的話，只好用手腳的動作來說明。',
        fill: { options: ['玩猜謎遊戲時，哥哥不能說話，只能＿＿＿＿。', '他安靜的坐著看書，一直＿＿＿＿。'], clue: '提示：哪一句是用手腳的動作來表達？', explain: '第一句用得對：不能說話，只好用動作。安靜坐著看書不會用手腳比來比去，句子說不通。' } },
      { id: 'i-半信半疑', situationImg: 'id-doubt.png',
        anim: { bg: 'school', a: { a: ['👦', 35, 62, 13], b: ['👧', 65, 62, 13], c: ['🤔', 65, 35, 10] },
          s: [['小明說：「我昨天看到恐龍！」', [['in', 'a'], ['bob', 'a']]],
            ['小美聽了，歪著頭想一想。', [['in', 'b'], ['pop', 'c']]],
            ['她有一點相信，又有一點懷疑。', [['wig', 'b']]]] },
        idiom: '半信半疑', char: '信', meaning: '有一點相信，又有一點懷疑。', example: '聽說明天會下雪，大家都半信半疑。', situation: '小美聽到奇怪的事，有一點相信又有一點懷疑。',
        fill: { options: ['弟弟說他一口氣吃了十個包子，我聽了＿＿＿＿。', '媽媽說要帶我去公園，我＿＿＿＿的穿好鞋子，開心出門。'], clue: '提示：哪一句的人不太確定是真是假？', explain: '第一句用得對：吃十個包子讓人不太敢相信。第二句的人很開心的出門，句子說不通。' } },
      { id: 'i-自告奮勇', situationImg: 'id-volunteer.png',
        anim: { bg: 'school', a: { a: ['👩‍🏫', 30, 55, 13], b: ['🙋', 65, 62, 13], c: ['📦', 75, 75, 10] },
          s: [['老師問：「誰可以幫忙搬書？」', [['in', 'a'], ['in', 'c']]],
            ['小華馬上舉手說：「我來！」', [['in', 'b'], ['jump', 'b']]],
            ['他自己站出來，把書搬好了。', [['mv', 'c']]]] },
        idiom: '自告奮勇', char: '告', meaning: '自己主動站出來，要去做一件事。', example: '班上要表演，小美自告奮勇當主持人。', situation: '老師要找人幫忙，小華馬上舉手說要做。',
        fill: { options: ['教室要布置，班長＿＿＿＿的說要幫忙。', '老師叫他幫忙，他＿＿＿＿的躲到最後面。'], clue: '提示：哪一句的人主動要去做事？', explain: '第一句用得對：班長自己說要幫忙。第二句的人躲起來，句子說不通。' } },
      { id: 'i-力不從心', situationImg: 'id-heavy-box.png',
        anim: { bg: 'home', a: { a: ['👴', 40, 62, 13], b: ['📦', 65, 70, 11], c: ['💦', 40, 35, 10] },
          s: [['爺爺想把大箱子搬上樓。', [['in', 'a'], ['in', 'b']]],
            ['可是箱子太重了，爺爺搬不動。', [['shake', 'b'], ['pop', 'c']]],
            ['心裡很想做，力氣卻不夠。', [['bob', 'a']]]] },
        idiom: '力不從心', char: '從', meaning: '心裡想做，可是能力或力氣不夠。', example: '他很想跑完全程，可是腳受傷了，力不從心。', situation: '爺爺很想搬箱子，可是力氣不夠。',
        fill: { options: ['弟弟想自己提水桶，可是太重了，有點＿＿＿＿。', '大力士輕輕鬆鬆就舉起石頭，真是＿＿＿＿。'], clue: '提示：哪一句是心裡想做，力氣卻不夠？', explain: '第一句用得對：水桶太重，力氣不夠。大力士輕鬆舉起石頭，句子說不通。' } },
      { id: 'i-理所當然', situationImg: 'id-thank-mom.png',
        anim: {
          fix: { a: { g: ['👧', 84, 62, 13] }, s: { 2: [['in', 'g'], ['wig', 'g']], 3: [['pop', 'c'], ['bow', 'g']] } },
          bg: 'home', a: { a: ['👩', 35, 60, 13], b: ['🍳', 60, 70, 10], c: ['💝', 65, 35, 10] },
          s: [['媽媽每天早上做早餐。', [['in', 'a'], ['in', 'b']]],
            ['小美想：「這不是本來就該媽媽做的嗎？」', [['wig', 'a']]],
            ['後來她懂了，向媽媽說謝謝。', [['pop', 'c']]]] },
        idiom: '理所當然', char: '所', meaning: '照道理本來就應該這樣。', example: '做錯事要道歉，這是理所當然的。', situation: '別人為我們做的事，不要覺得本來就應該。',
        fill: { options: ['幫助過我們的人，向他說謝謝是＿＿＿＿的事。', '搶走別人的東西，是＿＿＿＿的。'], clue: '提示：哪一句說的事照道理就應該這樣？', explain: '第一句用得對：說謝謝本來就應該。搶東西不對，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-臺', char: '臺', wrong: '室', sentence: '舞臺上有人在跳舞。', options: ['臺', '室', '堂'], clue: '這裡是說表演的地方，想一想，哪一個字的下面是「至」，上面像高高的房子？', explain: '要改成「臺」。表演的地方是「舞臺」；「室」是教室的室。' },
      { id: 'fx-告', char: '告', wrong: '吉', sentence: '我把這件事說給老師聽，也告訴了媽媽。', options: ['告', '吉', '舌'], clue: '這裡是說把事情說給人聽，想一想，哪一個字的上面像「牛」？', explain: '要改成「告」。說給人聽是「告訴」；「吉」是吉利的吉。' },
      { id: 'fx-整', char: '整', wrong: '正', sentence: '書包裡的東西放得很整齊。', options: ['整', '正', '政'], clue: '這裡是說不亂，想一想，哪一個字的上面有「敕」？', explain: '要改成「整」。不亂是「整齊」；「正」是正確的正。' },
      { id: 'fx-廁', char: '廁', wrong: '側', sentence: '這間公廁很乾淨。', options: ['廁', '側', '測'], clue: '這裡是說洗手間，想一想，哪一個字的外面是「广」？', explain: '要改成「廁」。洗手間是「公廁」；「側」是旁邊的意思。' },
      { id: 'fx-足', char: '足', wrong: '走', sentence: '我們在草地上踢足球。', options: ['足', '走', '是'], clue: '這裡是說用腳踢的運動，想一想，哪一個字的上面是「口」？', explain: '要改成「足」。用腳踢的運動是「足球」；「走」是走路的走。' },
      { id: 'fx-從', char: '從', wrong: '徒', sentence: '自從下雨後，天氣就變涼了。', options: ['從', '徒', '促'], clue: '這裡是說由那個時候開始，想一想，哪一個字的右邊有兩個「人」？', explain: '要改成「從」。由那時候開始是「自從」；「徒」是學徒的徒。' },
      { id: 'fx-夠', char: '夠', wrong: '狗', sentence: '這些蘋果夠全班吃。', options: ['夠', '狗', '句'], clue: '這裡是說數量不少，想一想，哪一個字的右邊是「多」？', explain: '要改成「夠」。數量不少是「夠」；「狗」是小狗的狗。' },
      { id: 'fx-昨', char: '昨', wrong: '作', sentence: '昨晚的月亮又大又圓。', options: ['昨', '作', '炸'], clue: '這裡是說前一天的夜裡，想一想，哪一個字的左邊是日字旁？', explain: '要改成「昨」。前一天的夜裡是「昨晚」；「作」是工作的作。' },
      { id: 'fx-球', char: '球', wrong: '求', sentence: '姊姊喜歡打羽毛球。', options: ['球', '求', '救'], clue: '這裡是說用拍子打的運動，想一想，哪一個字的左邊是玉字旁？', explain: '要改成「球」。用拍子打的運動是「羽毛球」；「求」是請求的求。' },
      { id: 'fx-捧', char: '捧', wrong: '棒', sentence: '新娘手上捧著一束花。', options: ['捧', '棒', '碰'], clue: '這裡是說用雙手托著，想一想，哪一個字的左邊是手的樣子？', explain: '要改成「捧」。用雙手托著是「捧」；「棒」是很棒的棒。' },
      { id: 'fx-腹', char: '腹', wrong: '複', sentence: '吃太飽，腹部脹脹的。', options: ['腹', '複', '復'], clue: '這裡是說肚子，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「腹」。肚子是「腹部」；「複」是複習的複。' },
      { id: 'fx-訴', char: '訴', wrong: '斥', sentence: '妹妹流著眼淚，向媽媽哭訴。', options: ['訴', '斥', '拆'], clue: '這裡是說把心裡的事說出來，想一想，哪一個字的左邊是言字旁？', explain: '要改成「訴」。把心裡的事說出來是「哭訴」；「斥」是大聲罵人的意思。' },
      { id: 'fx-所', char: '所', wrong: '斤', sentence: '因為生病了，所以他沒來上學。', options: ['所', '斤', '近'], clue: '這裡是說前面是原因，後面是結果，想一想，哪一個字的左邊是「戶」？', explain: '要改成「所」。說結果時用「所以」；「斤」是一斤兩斤的斤。' },
      { id: 'fx-踢', char: '踢', wrong: '剔', sentence: '小馬用後腿往後一蹬一踢。', options: ['踢', '剔', '惕'], clue: '這裡是說用腳碰，想一想，哪一個字的左邊是足字旁？', explain: '要改成「踢」。用腳碰是「踢」；「剔」是挑出來的意思。' },
      { id: 'fx-比', char: '比', wrong: '北', sentence: '這顆西瓜比那顆大。', options: ['比', '北', '化'], clue: '這裡是說放在一起分大小，想一想，哪一個字的兩邊朝同一個方向？', explain: '要改成「比」。放在一起分大小是「比」；「北」是南北的北。' },
      { id: 'fx-校', char: '校', wrong: '交', sentence: '校長站在門口歡迎大家。', options: ['校', '交', '較'], clue: '這裡是說管理全部老師和學生的人，想一想，哪一個字的左邊是木字旁？', explain: '要改成「校」。管理學校的人是「校長」；「交」是交朋友的交。' },
      { id: 'fx-信', char: '信', wrong: '言', sentence: '郵差送來一封信。', options: ['信', '言', '計'], clue: '這裡是說寄給人的文字，想一想，哪一個字的左邊是人字旁？', explain: '要改成「信」。寄給人的文字是「信」；「言」是語言的言。' },
      { id: 'fx-祝', char: '祝', wrong: '兄', sentence: '大家一起祝新同學生日快樂。', options: ['祝', '兄', '況'], clue: '這裡是說說好話希望別人好，想一想，哪一個字的左邊是示字旁？', explain: '要改成「祝」。說好話希望別人好是「祝」；「兄」是兄弟的兄。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿天」是今天的前一天。', sentence: '＿天我去爬山。', frame: '＿天', options: ['昨', '作'], answer: '昨', clue: '提示：這個字的左邊是日字旁。', explain: '答案是「昨」；「作」是工作的作，左邊是人字旁。' },
      { id: 's2', meaning: '「工＿」是每天要做的事情。', sentence: '爸爸每天去公司工＿。', frame: '工＿', options: ['作', '昨'], answer: '作', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「作」；「昨」是昨天的昨，左邊是日字旁。' },
      { id: 's3', meaning: '「皮＿」是圓圓的、可以拍的玩具。', sentence: '弟弟在拍皮＿。', frame: '皮＿', options: ['球', '求'], answer: '球', clue: '提示：這個字的左邊是玉字旁。', explain: '答案是「球」；「求」是請求的求，左邊沒有玉字旁。' },
      { id: 's4', meaning: '「請＿」是拜託別人幫忙。', sentence: '我向老師請＿幫忙。', frame: '請＿', options: ['求', '球'], answer: '求', clue: '提示：這個字的左邊沒有玉字旁。', explain: '答案是「求」；「球」是皮球的球，左邊是玉字旁。' },
      { id: 's5', meaning: '「＿著」是用雙手托著。', sentence: '姊姊＿著一盒蛋糕。', frame: '＿著', options: ['捧', '棒'], answer: '捧', clue: '提示：這個字的左邊是手的樣子。', explain: '答案是「捧」；「棒」是木棒的棒，左邊是木字旁。' },
      { id: 's6', meaning: '「木＿」是長長的木頭條。', sentence: '爺爺拿著一根木＿。', frame: '木＿', options: ['棒', '捧'], answer: '棒', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「棒」；「捧」是用雙手托著，左邊是手的樣子。' },
      { id: 's7', meaning: '「學＿」是小朋友上課的地方。', sentence: '我每天走路去學＿。', frame: '學＿', options: ['校', '交'], answer: '校', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「校」；「交」是交朋友的交，左邊沒有木字旁。' },
      { id: 's8', meaning: '「＿朋友」是認識新的好朋友。', sentence: '我喜歡＿朋友。', frame: '＿朋友', options: ['交', '校'], answer: '交', clue: '提示：這個字的左邊沒有木字旁。', explain: '答案是「交」；「校」是學校的校，左邊是木字旁。' },
      { id: 's9', meaning: '「足＿」是數量有餘，需要的都有了。', sentence: '水壺裡的水很足＿。', frame: '足＿', options: ['夠', '狗'], answer: '夠', clue: '提示：這個字的右邊是「多」。', explain: '答案是「夠」；「狗」是小狗的狗，左邊是犬字旁。' },
      { id: 's10', meaning: '「小＿」是會汪汪叫的寵物。', sentence: '我家的小＿很可愛。', frame: '小＿', options: ['狗', '夠'], answer: '狗', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「狗」；「夠」是足夠的夠，右邊是「多」。' },
      { id: 's11', meaning: '「寫＿」是把想說的話寫在紙上寄給人。', sentence: '我寫＿給遠方的表哥。', frame: '寫＿', options: ['信', '言'], answer: '信', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「信」；「言」是語言的言，左邊沒有人字旁。' },
      { id: 's12', meaning: '「語＿」是人說話用的話，例如國語、英語。', sentence: '世界上有很多種語＿。', frame: '語＿', options: ['言', '信'], answer: '言', clue: '提示：這個字的左邊沒有人字旁。', explain: '答案是「言」；「信」是寫信的信，左邊是人字旁。' }
    ],
    listen: [
      { id: 'l1', text: '把事情說給別人聽。', answer: 0, options: [{ text: '告訴', img: 'tell.png' }, { text: '踢', img: 'kick.png' }, { text: '搬', img: 'move-house.png' }, { text: '祝', img: 'wish.png' }] },
      { id: 'l2', text: '笑得抱著肚子，覺得非常有趣。', answer: 0, options: [{ text: '捧腹大笑', img: 'belly-laugh.png' }, { text: '完整', img: 'complete.png' }, { text: '禮貌', img: 'polite.png' }, { text: '昨天', img: 'yesterday.png' }] },
      { id: 'l3', text: '全部都有，沒有少一部分。', answer: 0, options: [{ text: '完整', img: 'complete.png' }, { text: '廁所', img: 'toilet.png' }, { text: '學校', img: 'school.png' }, { text: '足球', img: 'soccer.png' }] },
      { id: 'l4', text: '對人尊重、說話客氣的樣子。', answer: 0, options: [{ text: '禮貌', img: 'polite.png' }, { text: '玩球', img: 'play-ball.png' }, { text: '搬', img: 'move-house.png' }, { text: '比', img: 'compare.png' }] },
      { id: 'l5', text: '今天的前一天。', answer: 0, options: [{ text: '昨天', img: 'yesterday.png' }, { text: '自從', img: 'since.png' }, { text: '信', img: 'letter.png' }, { text: '能夠', img: 'able.png' }] },
      { id: 'l6', text: '用腳踢、不能用手碰的運動。', answer: 0, options: [{ text: '足球', img: 'soccer.png' }, { text: '玩球', img: 'play-ball.png' }, { text: '告訴', img: 'tell.png' }, { text: '臺南', img: 'tainan.png' }] },
      { id: 'l7', text: '寫在紙上，寄給別人看的話。', answer: 0, options: [{ text: '信', img: 'letter.png' }, { text: '祝', img: 'wish.png' }, { text: '學校', img: 'school.png' }, { text: '廁所', img: 'toilet.png' }] },
      { id: 'l8', text: '把東西或住的地方移到別處。', answer: 0, options: [{ text: '搬', img: 'move-house.png' }, { text: '踢', img: 'kick.png' }, { text: '比', img: 'compare.png' }, { text: '完整', img: 'complete.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼笑', noun: '接著' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：「笑」的四字語詞（課文的「捧腹大笑」） */
      intro: { example: '哈哈大笑起來', img: 'ph-ha-laugh.png',
        parts: [{ text: '哈哈大笑', role: '怎麼笑' }, { text: '起來', role: '接著' }],
        explain: '「笑」有很多種樣子：大聲的笑、抱著肚子笑、輕輕的笑。選對四字語詞，就能把笑的樣子說清楚。' },
      pick: [
        { id: 'ph1', img: 'ph-belly-laugh.png', before: '小丑跌了一跤，全場', join: '', noun: '，笑得肚子好痛', ask: '大家怎麼笑', look: '再看看圖片，大家抱著肚子笑個不停。', options: ['捧腹大笑', '微微一笑', '破涕為笑', '笑容滿面'], clue: '提示：笑得抱著肚子。', explain: '答案是「捧腹大笑」，是「小丑跌了一跤，全場捧腹大笑，笑得肚子好痛」。' },
        { id: 'ph2', img: 'ph-ha-laugh.png', before: '爺爺聽了笑話，', join: '', noun: '起來', ask: '爺爺怎麼笑', look: '再看看圖片，爺爺張大嘴巴，笑得好大聲。', options: ['哈哈大笑', '破涕為笑', '微微一笑', '笑容滿面'], clue: '提示：笑得很大聲。', explain: '答案是「哈哈大笑」，是「爺爺聽了笑話，哈哈大笑起來」。' },
        { id: 'ph3', img: 'ph-gift-happy.png', before: '收到新玩具，弟弟高興得', join: '', noun: '的', ask: '弟弟高興得怎麼樣', look: '再看看圖片，弟弟的眉毛和眼睛都笑彎了。', options: ['眉開眼笑', '破涕為笑', '捧腹大笑', '微微一笑'], clue: '提示：眉毛和眼睛都在笑。', explain: '答案是「眉開眼笑」，是「收到新玩具，弟弟高興得眉開眼笑的」。' },
        { id: 'ph4', img: 'ph-welcome.png', before: '老師', join: '', noun: '的歡迎新同學', ask: '老師怎麼歡迎新同學', look: '再看看圖片，老師整張臉都帶著笑。', options: ['笑容滿面', '破涕為笑', '捧腹大笑', '哈哈大笑'], clue: '提示：整張臉都是笑。', explain: '答案是「笑容滿面」，是「老師笑容滿面的歡迎新同學」。' },
        { id: 'ph5', img: 'ph-stop-cry.png', before: '妹妹找到心愛的娃娃，馬上', join: '', noun: '了', ask: '妹妹找到娃娃後怎麼了', look: '再看看圖片，妹妹臉上還有眼淚，卻笑了出來。', options: ['破涕為笑', '捧腹大笑', '哈哈大笑', '笑容滿面'], clue: '提示：本來在哭，後來笑了。', explain: '答案是「破涕為笑」，是「妹妹找到心愛的娃娃，馬上破涕為笑了」。' },
        { id: 'ph6', img: 'ph-small-smile.png', before: '她不好意思的', join: '', noun: '，沒有說話', ask: '她怎麼笑', look: '再看看圖片，她只是輕輕的翹起嘴角。', options: ['微微一笑', '捧腹大笑', '哈哈大笑', '破涕為笑'], clue: '提示：輕輕的、小小的笑。', explain: '答案是「微微一笑」，是「她不好意思的微微一笑，沒有說話」。' }
      ],
      say: [],
      /* 第二個短語：Ａ也不Ａ（課文的「想也不想」） */
      phrase2: {
        intro: { example: '想也不想', img: 'pq-answer-fast.png',
          parts: [{ text: '想', role: '動作' }, { text: '也不想', role: '完全沒有做' }],
          explain: '把同一個動作說兩次，中間加上「也不」，表示一點也沒有做這個動作。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-answer-fast.png', before: '他', join: '', noun: '，馬上舉手回答', ask: '他回答前有沒有想', look: '再看看圖片，老師一問完，他就馬上舉手。', options: ['想也不想', '看也不看', '動也不動', '理也不理'], clue: '提示：沒有先思考。', explain: '答案是「想也不想」，完整的句子是「他想也不想，馬上舉手回答」。' },
          { id: 'p2-pq2', img: 'pq-ignore-call.png', before: '我叫弟弟，他卻', join: '', noun: '我', ask: '弟弟怎麼回應我', look: '再看看圖片，弟弟背對著我，一直玩遊戲。', options: ['理也不理', '想也不想', '動也不動', '看也不看'], clue: '提示：完全不回應。', explain: '答案是「理也不理」，完整的句子是「我叫弟弟，他卻理也不理我」。' },
          { id: 'p2-pq3', img: 'pq-cat-still.png', before: '小貓趴在窗邊，', join: '', noun: '的', ask: '小貓怎麼趴著', look: '再看看圖片，小貓一直趴著，身體一點也沒動。', options: ['動也不動', '理也不理', '想也不想', '問也不問'], clue: '提示：身體一點也沒有移動。', explain: '答案是「動也不動」，完整的句子是「小貓趴在窗邊，動也不動的」。' },
          { id: 'p2-pq4', img: 'pq-toss-paper.png', before: '他拿到傳單，', join: '', noun: '就丟進回收桶', ask: '他有沒有看傳單', look: '再看看圖片，他的眼睛看著別的地方，手卻把傳單丟掉。', options: ['看也不看', '動也不動', '問也不問', '理也不理'], clue: '提示：眼睛完全沒有看。', explain: '答案是「看也不看」，完整的句子是「他拿到傳單，看也不看就丟進回收桶」。' },
          { id: 'p2-pq5', img: 'pq-take-pen.png', before: '她', join: '', noun: '就拿走我的筆，真沒禮貌', ask: '她拿筆前有沒有先問', look: '再看看圖片，她沒開口就伸手拿筆。', options: ['問也不問', '動也不動', '理也不理', '想也不想'], clue: '提示：沒有先開口問一聲。', explain: '答案是「問也不問」，完整的句子是「她問也不問就拿走我的筆，真沒禮貌」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-answer-fast.png', parts: ['想', '也不想'] },
          { id: 'pq2', img: 'pq-ignore-call.png', parts: ['理', '也不理'] },
          { id: 'pq3', img: 'pq-cat-still.png', parts: ['動', '也不動'] },
          { id: 'pq4', img: 'pq-toss-paper.png', parts: ['看', '也不看'] },
          { id: 'pq5', img: 'pq-take-pen.png', parts: ['問', '也不問'] }
        ]
      },
      words: [
        { word: '完整', meaning: '全部都有，沒有少一部分。', img: 'complete.png' },
        { word: '禮貌', meaning: '對人尊重、說話客氣的樣子。', img: 'polite.png' }
      ],
      choose: [
        { id: 'pw1', word: '完整', options: ['他把故事從頭到尾說得很完整。', '這本書被撕掉好幾頁，很完整。'], clue: '提示：想一想，「完整」是不是一點也沒有少？', explain: '第一句用得對：故事從頭說到尾。書少了好幾頁就不完整。' },
        { id: 'pw2', word: '禮貌', options: ['借東西時說「請」，是有禮貌的表現。', '他搶走別人的玩具，真有禮貌。'], clue: '提示：想一想，「禮貌」是不是對人客氣？', explain: '第一句用得對：說「請」很客氣。搶玩具沒有禮貌。' }
      ],
      make: [
        { id: 'pm1', word: '完整', clue: '提示：想想看，什麼東西一點也沒少？', model: '我把拼圖拼得很完整，一塊也沒少。' },
        { id: 'pm2', word: '禮貌', clue: '提示：想想看，怎麼做才是有禮貌？', model: '見到鄰居阿姨，我有禮貌的向她問好。' }
      ]
    },
    pattern: [
      { key: 'xianzai', id: 'xz', title: '先……再……', img: 'xianzai.png',
        meaning: '說兩件事的順序：「先」做第一件事，「再」做第二件事。',
        examples: ['回到家以後，我先洗手，再吃水果。'],
        match: [
          { id: 'pt-xz-m1', img: 'pt-brush-teeth.png', front: '早上起床，我先刷牙，', options: ['再吃早餐。', '牙刷是藍色的。', '再很刷牙。'], clue: '提示：刷完牙，接著做什麼？', explain: '答案是「再吃早餐」：說出第二件事。' },
          { id: 'pt-xz-m2', img: 'pt-sketch.png', front: '畫畫時，先用鉛筆打草稿，', options: ['再塗上顏色。', '鉛筆很長。', '再很鉛筆。'], clue: '提示：打完草稿，接著做什麼？', explain: '答案是「再塗上顏色」：說出第二件事。' },
          { id: 'pt-xz-m3', img: 'pt-cross-road.png', front: '過馬路時，先看左右，', options: ['再快步走過去。', '再閉著眼走過去。', '再蹲在路中間玩。'], clue: '提示：看完左右，接著做什麼？', explain: '答案是「再快步走過去」：說出第二件事。' }
        ],
        conj: [
          { id: 'pt-xz-c1', full: '我先寫功課，再去看卡通。', img: 'pt-homework-tv.png', sentence: '我＿寫功課，＿去看卡通。', options: ['先……再……', '……比……更……', '……於是……'], clue: '提示：說出兩件事的順序。數數看有幾個空格。', explain: '答案是「先……再……」：寫功課在前，看卡通在後。' },
          { id: 'pt-xz-c2', full: '媽媽先洗菜，再把菜切好。', img: 'pt-wash-veg.png', sentence: '媽媽＿洗菜，＿把菜切好。', options: ['先……再……', '……比……更……', '……於是……'], clue: '提示：說出兩件事的順序。數數看有幾個空格。', explain: '答案是「先……再……」：洗菜在前，切菜在後。' },
          { id: 'pt-xz-c3', full: '我們先排好隊，再走進教室。', img: 'pt-line-up.png', sentence: '我們＿排好隊，＿走進教室。', options: ['先……再……', '……比……更……', '……於是……'], clue: '提示：說出兩件事的順序。數數看有幾個空格。', explain: '答案是「先……再……」：排隊在前，進教室在後。' }
        ],
        half: [
          { id: 'pt-xz-h1', front: '洗澡時，我先洗頭，', clue: '提示：洗完頭，接著洗哪裡？記得要說「再」。', model: '再洗身體。' },
          { id: 'pt-xz-h2', front: '出門前，我先穿鞋子，', clue: '提示：穿好鞋，接著做什麼？記得要說「再」。', model: '再背上書包。' }
        ],
        whole: [
          { id: 'pt-xz-w1', clue: '提示：用「先」說第一件事，再用「再」說第二件事。', model: '吃飯前，我先洗手，再幫忙擺碗筷。' }
        ] },
      { key: 'bigeng', id: 'bg', title: '……比……更……', img: 'bigeng.png',
        meaning: '把兩樣東西，或是前後兩次放在一起比，用「比」說出跟誰比，用「更」說出哪一邊更怎麼樣。',
        examples: ['今年夏天比去年更熱一些。'],
        match: [
          { id: 'pt-bg-m1', img: 'pt-neat-writing2.png', front: '妹妹每天練習寫字，', options: ['她的字比以前更漂亮了。', '她的字比以前更難看清楚了。', '她的鉛筆比以前更短了。'], clue: '提示：每天練習，字和以前比怎麼樣？', explain: '答案是「她的字比以前更漂亮了」：和以前比，說出哪裡更好。' },
          { id: 'pt-bg-m2', img: 'pt-grandma-exercise.png', front: '奶奶天天運動，', options: ['身體比去年更健康了。', '身體比去年更容易生病了。', '頭髮比去年更黑更長了。'], clue: '提示：天天運動，身體和去年比怎麼樣？', explain: '答案是「身體比去年更健康了」：和去年比，說出哪裡更好。' },
          { id: 'pt-bg-m3', img: 'pt-computer.png', front: '有了電腦，', options: ['哥哥查資料比以前更方便了。', '哥哥查資料比以前更慢更麻煩了。', '哥哥寫字比以前更用力了。'], clue: '提示：有了電腦，查資料和以前比怎麼樣？', explain: '答案是「哥哥查資料比以前更方便了」：和以前比，說出哪裡更好。' }
        ],
        conj: [
          { id: 'pt-bg-c1', full: '這次的題目比上次更難一點。', img: 'pt-hard-test.png', sentence: '這次的題目＿上次＿難一點。', options: ['……比……更……', '先……再……', '……於是……'], clue: '提示：把兩次放在一起比。數數看有幾個空格。', explain: '答案是「……比……更……」：這次和上次比，這次更難。' },
          { id: 'pt-bg-c2', full: '哥哥跑得比弟弟更快一些。', img: 'pt-brothers-run.png', sentence: '哥哥跑得＿弟弟＿快一些。', options: ['……比……更……', '先……再……', '……於是……'], clue: '提示：把兩個人放在一起比。數數看有幾個空格。', explain: '答案是「……比……更……」：哥哥和弟弟比，哥哥更快。' },
          { id: 'pt-bg-c3', full: '夏天的白天比冬天更長一些。', img: 'pt-long-day.png', sentence: '夏天的白天＿冬天＿長一些。', options: ['……比……更……', '先……再……', '……於是……'], clue: '提示：把兩個季節放在一起比。數數看有幾個空格。', explain: '答案是「……比……更……」：夏天和冬天比，夏天的白天更長。' }
        ],
        half: [
          { id: 'pt-bg-h1', front: '我每天練習跳繩，', clue: '提示：現在和以前比，跳得怎麼樣？記得要說「比」和「更」。', model: '現在比上個月跳得更多了。' },
          { id: 'pt-bg-h2', front: '多喝水、早點睡以後，', clue: '提示：身體和以前比怎麼樣？記得要說「比」和「更」。', model: '我覺得自己比以前更有精神了。' }
        ],
        whole: [
          { id: 'pt-bg-w1', clue: '提示：用「比」說出跟誰比，用「更」說出更怎麼樣。', model: '經過練習，我的字比以前更工整了。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '信的最後寫「天天開心」，把「天」重複說。',
          show: { sentence: '小朋友笑嘻嘻的走進教室。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '爸爸每天都忙忙碌碌的。', answer: true, clue: '提示：形容爸爸的字裡，有沒有同一個字連在一起？', explain: '是疊字：「忙忙碌碌」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '爸爸每天都很忙。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['老師把字寫得清清楚楚。', '老師把字寫好了。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「清清楚楚」是疊字。' },
            { id: 'rh-re-p2', options: ['小狗靜靜的趴著。', '小狗趴著。'], clue: '提示：仔細聽，哪一句多了重複的字？', explain: '「靜靜」是疊字。' },
            { id: 'rh-re-p3', options: ['我們開開心心的去郊遊。', '我們去郊遊。', '郊遊像一場冒險。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「開開心心」是疊字。' },
            { id: 'rh-re-p4', options: ['姊姊年年都參加比賽。', '姊姊每一年都參加比賽。', '比賽像一場大戰。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「年年」是疊字：「年」重複了。' },
            { id: 'rh-re-p5', options: ['小雞毛茸茸的好可愛。', '小雞好可愛。', '小雞像一顆小球。', '小雞在對我唱歌。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「茸茸」是疊字。' },
            { id: 'rh-re-p6', options: ['冬天的風冷冰冰的。', '冬天的風很冷。', '風像一把小刀。', '風在敲我的窗。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「冰冰」是疊字。' }
          ] },
        { key: 'repeat', name: '類疊', meaning: '同一個詞或同一句話，隔開來重複說兩次以上，讀起來有節奏。', example: '信裡說家成的回答「更完整，也更有禮貌」，把「更」隔開來說了兩次。',
          show: { sentence: '他說得更清楚，也更好聽了。', mark: ['更'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '我要說「請」，也要說「謝謝」，還要說「對不起」。', answer: true, mark: ['要說'], clue: '提示：找找看，有沒有同一個詞說了好幾次？', explain: '是類疊：「要說」說了好幾次。' },
            { id: 'rh-rp-y2', sentence: '我會說有禮貌的話。', answer: false, clue: '提示：這句話裡，有沒有同一個詞說了好幾次？', explain: '不是類疊：這句話沒有重複說同一個詞。' }
          ],
          pick: [
            { id: 'rh-rp-p1', mark: ['想一想'], options: ['想一想再說，想一想再做。', '說話前要思考。'], clue: '提示：哪一句有同一個詞，隔開來說了好幾次？', explain: '「想一想」隔開來說了兩次，是類疊。' },
            { id: 'rh-rp-p2', mark: ['你好嗎'], options: ['小狗你好嗎？小貓你好嗎？', '我向動物們問好。'], clue: '提示：哪一句有同一個詞，隔開來說了兩次？', explain: '「你好嗎」說了兩次，是類疊。' },
            { id: 'rh-rp-p3', mark: ['慢慢'], options: ['慢慢說，慢慢寫，慢慢想。', '我做事不著急。', '時間像小河一樣流。'], clue: '提示：哪一句有同一個詞，隔開來說了好幾次？', explain: '「慢慢」隔開來說了好幾次，是類疊。' },
            { id: 'rh-rp-p4', mark: ['謝謝'], options: ['謝謝爸爸，謝謝媽媽，謝謝老師。', '我很感謝大家。', '大家像太陽一樣溫暖。'], clue: '提示：哪一句有同一個詞，說了好幾次？', explain: '「謝謝」說了好幾次，是類疊。' },
            { id: 'rh-rp-p5', mark: ['一'], options: ['一筆一畫，一字一句。', '我寫字很認真。', '鉛筆像一根小棒子。', '字在紙上跳舞。'], clue: '提示：哪一句有同一個字，隔開來說了好幾次？', explain: '「一」隔開來說了好幾次，是類疊。' },
            { id: 'rh-rp-p6', mark: ['更'], options: ['今天比昨天更暖，也更晴朗。', '今天天氣很好。', '陽光像金色的毯子。', '太陽在對我笑。'], clue: '提示：哪一句有同一個字，隔開來說了兩次？', explain: '「更」說了兩次，是類疊。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '妹妹的臉圓圓的。', answer: '疊字', clue: '提示：找找看，有沒有同一個字連在一起？', explain: '答案是「疊字」：「圓圓」是同一個字連在一起重複用。' },
        { id: 'rh2', sentence: '我把書包整理得整整齊齊。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連著說？', explain: '答案是「疊字」：「整整齊齊」是同一個字重複用。' },
        { id: 'rh3', sentence: '早上說早安，晚上說晚安。', answer: '類疊', mark: ['說'], clue: '提示：有沒有同一個字，隔開來說了兩次？', explain: '答案是「類疊」：「說」隔開來說了兩次。' },
        { id: 'rh4', sentence: '要說完整的話，要說有禮貌的話。', answer: '類疊', mark: ['要說'], clue: '提示：有沒有同一個詞，說了兩次？', explain: '答案是「類疊」：「要說」說了兩次。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E06 = d; }
})(this);

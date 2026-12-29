/* 五下（康軒）第 1 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['邱吉爾、黃美廉、艾森豪', '孫悟空、如來佛', '小青蛙、海龜', '嫦娥、吳剛'], paras: [1, 10], why: '三個故事的主角分別是邱吉爾、黃美廉和艾森豪。' },
      { id: 'wh-shi', key: '事', options: ['三個人遇到難題，用有智慧的話回答', '三個人一起去旅行', '三個人比賽畫畫', '三個人一起寫書'], paras: [3, 12], why: '他們遇到讓人為難的情況，都用聰明的話化解。' },
      { id: 'wh-time', key: '時', options: ['上臺演講的時候', '中秋節晚上', '下雪的冬天', '開學第一天'], paras: [1, 11], why: '三個故事都發生在演講的場合。' },
      { id: 'wh-di', key: '地', options: ['廣場、演講會場', '海邊沙灘', '動物園', '天宮'], paras: [1, 6], why: '邱吉爾在廣場演講，黃美廉和艾森豪也都在會場上臺。' },
      { id: 'wh-wu', key: '物', options: ['紙條、黑板、講稿', '月餅、燈籠', '筋斗雲、金箍棒', '火箭、太空船'], paras: [2, 12], why: '邱吉爾收到紙條，黃美廉在黑板寫字，艾森豪放下講稿。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['紙條上只有「傻瓜」兩個字，像不像一個名字？', '如果那是簽名，簽名的人是誰？'], why: '邱吉爾故意把「傻瓜」當成簽名，等於說寫紙條的人才是傻瓜，又不用生氣罵人。' },
      qj: { think: ['三個人遇到的情況容易嗎？', '他們有沒有生氣、難過或慌張？'], why: '三個人遇到難題都不慌張，用有智慧又正向的話回答，讓大家佩服。' }
    },
    talkChoices: {
      k1: { good: ['我會笑著說：「謝謝你的紙條，下次記得寫上你想說的話。」', '我會說：「你的字寫得很好看，可惜只寫了名字。」'], bad: ['我會瞪著臺下看，找出是誰寫的，叫那個人站起來道歉。', '我會難過得講不下去，把紙條收好就走下臺。'], why: '邱吉爾很有風度。「叫那個人站起來道歉」會讓場面更僵；「走下臺」是被打倒了，沒有回答。' },
      k2: { good: ['我很會畫畫，也很喜歡幫助同學。', '我跑步很快，而且很有耐心。'], bad: ['我很會畫畫，常常畫很多小花。', '我喜歡打球，也很喜歡看卡通。'], why: '題目要說兩個優點。「畫很多小花」只有一個；「喜歡打球」是喜好，不是優點。' }
    },
    hanzi: [
      { id: 'h-簽', combo: { layout: 'tb', parts: [['⺮', 'm', '竹子'], ['僉', 's', '']] }, char: '簽', zhuyin: 'ㄑㄧㄢ', radical: '竹', strokes: 19, words: ['簽名', '簽字'], say: '簽，簽字的簽', cloze: '＿字', img: 'sign-name.png', options: ['簽', '籤', '險', '臉'], clue: '這個字的上面是竹字頭，下面是「僉」。', explain: '答案是「簽」；「籤」的下面是「韱」，「險」的左邊是耳朵旁，「臉」的左邊是「月」。', parts: ['⺮', '僉'], story: '上面是竹字頭，下面的「僉」念起來有點像這個字。古時候在竹片上寫字，親手寫下自己的名字，就是「簽」。', sentence: '請爸爸在聯絡簿上簽字。', build: { layout: 'tb', show: ['？', '僉'], answer: '⺮', options: ['⺮', '艹', '雨', '宀'], clue: '想一想：古時候在竹片上寫字，上面放什麼部首？' } },
      { id: 'h-遞', combo: { type: '形聲字', pict: '外面是辵字旁（辶），表示走路、移動；裡面的「虒」念起來有點像這個字。把東西一個接一個送過去，就是「遞」。' }, char: '遞', zhuyin: 'ㄉㄧˋ', radical: '辵', strokes: 14, words: ['遞', '傳遞'], say: '遞，傳遞的遞', cloze: '傳＿', img: 'pass-note.png', options: ['遞', '遠', '達', '速'], clue: '這個字的外面是辵字旁（辶），裡面是「虒」。', explain: '答案是「遞」；「遠」的裡面是「袁」，「達」的裡面是「幸」，「速」的裡面是「束」。', parts: ['辶', '虒'], story: '外面是辶，表示移動，裡面是「虒」。把東西一個傳一個送過去，就是「遞」。', sentence: '大家排成一排，一個接一個傳遞水桶。' },
      { id: 'h-傻', combo: { type: '形聲字', pict: '左邊是人字旁，右邊上面像「囟」（頭頂），下面是「夊」（慢慢走）。頭腦轉得慢的人，就是「傻」。' }, char: '傻', zhuyin: 'ㄕㄚˇ', radical: '人', strokes: 13, words: ['傻瓜', '傻笑'], say: '傻，傻笑的傻', cloze: '＿笑', img: 'fool.png', options: ['傻', '俊', '像', '優'], clue: '這個字的左邊是人字旁，右邊中間有一個像「囟」的部分。', explain: '答案是「傻」；「俊」的右邊是「夋」，「像」的右邊是「象」，「優」的右邊是「憂」。', parts: ['亻', '囟', '夊'], story: '左邊是人，右邊上面像頭頂，下面像慢慢走。腦筋轉得慢、不聰明，就是「傻」。', sentence: '他看著小狗，忍不住傻笑。' },
      { id: 'h-瓜', combo: { type: '象形字', pict: '像藤蔓上掛著一顆圓圓的果實，中間的小勾就是那顆瓜。' }, char: '瓜', zhuyin: 'ㄍㄨㄚ', radical: '瓜', strokes: 6, words: ['傻瓜', '西瓜'], say: '瓜，西瓜的瓜', cloze: '西＿', img: 'cw-watermelon.png', options: ['瓜', '爪', '抓', '孤'], clue: '這個字像藤上掛著一顆果實，中間有一個小勾。', explain: '答案是「瓜」；「爪」少了中間的部分，「抓」的左邊是提手旁，「孤」的左邊是子字旁。', parts: ['爪', '厶'], story: '像藤上掛著一顆果實。西瓜、南瓜、冬瓜，都長在藤上。', sentence: '夏天吃冰涼的西瓜最消暑。' },
      { id: 'h-若', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['右', 's', '']] }, char: '若', zhuyin: 'ㄖㄨㄛˋ', radical: '艸', strokes: 9, words: ['口若懸河', '假若'], say: '若，假若的若', cloze: '假＿', img: 'eloquent.png', options: ['若', '苦', '惹', '右'], clue: '這個字的上面是草字頭，下面是「右」。', explain: '答案是「若」；「苦」的下面是「古」，「惹」的下面多了「心」，「右」的上面沒有草字頭。', parts: ['艹', '右'], story: '上面是草字頭，下面是「右」。它有「好像」和「如果」的意思，例如「口若懸河」、「假若」。', sentence: '假若明天下雨，運動會就延期。', build: { layout: 'tb', show: ['？', '右'], answer: '艹', options: ['艹', '⺮', '雨', '宀'], clue: '想一想：這個字本來像人用手整理植物，上面放什麼部首？' } },
      { id: 'h-續', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['賣', 's', '']] }, char: '續', zhuyin: 'ㄒㄩˋ', radical: '糸', strokes: 21, words: ['繼續', '連續'], say: '續，連續的續', cloze: '連＿', img: 'continue.png', options: ['續', '讀', '賣', '績'], clue: '這個字的左邊是糸字旁，右邊是「賣」。', explain: '答案是「續」；「讀」的左邊是言字旁，「賣」的左邊沒有東西，「績」的右邊是「責」。', parts: ['糸', '賣'], story: '左邊是糸字旁，像一條絲線，右邊是「賣」。絲線一段接一段連起來，就是「續」。', sentence: '雨連續下了三天。', build: { layout: 'lr', show: ['？', '賣'], answer: '糸', options: ['糸', '言', '貝', '木'], clue: '想一想：絲線一段接一段連起來，左邊放什麼部首？' } },
      { id: 'h-患', combo: { layout: 'tb', parts: [['串', 's', ''], ['心', 'm', '心情']] }, char: '患', zhuyin: 'ㄏㄨㄢˋ', radical: '心', strokes: 11, words: ['患者', '水患'], say: '患，水患的患', cloze: '水＿', img: 'patient.png', options: ['患', '串', '忠', '思'], clue: '這個字的上面是「串」，下面是「心」。', explain: '答案是「患」；「串」的下面沒有心，「忠」的上面是「中」，「思」的上面是「田」。', parts: ['串', '心'], story: '上面是「串」，下面是心。一串一串的煩惱壓在心上，就是「患」，也指災難和生病。', sentence: '颱風帶來大雨，造成水患。', build: { layout: 'tb', show: ['串', '？'], answer: '心', options: ['心', '日', '木', '土'], clue: '想一想：煩惱、憂慮是一種感受，下面放什麼部首？' } },
      { id: 'h-握', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['屋', 's', '']] }, char: '握', zhuyin: 'ㄨㄛˋ', radical: '手', strokes: 12, words: ['握筆', '握手'], say: '握，握手的握', cloze: '＿手', img: 'cw-handshake.png', options: ['握', '屋', '喔', '渥'], clue: '這個字的左邊是提手旁，右邊是「屋」。', explain: '答案是「握」；「屋」的左邊沒有東西，「喔」的左邊是口字旁，「渥」的左邊是三點水。', parts: ['扌', '屋'], story: '左邊是提手旁，右邊的「屋」念起來有點像這個字。用手把東西抓緊，就是「握」。', sentence: '比賽結束，兩隊選手互相握手。', build: { layout: 'lr', show: ['？', '屋'], answer: '扌', options: ['扌', '口', '氵', '木'], clue: '想一想：用手抓緊東西，左邊放什麼部首？' } },
      { id: 'h-艱', combo: { type: '形聲字', pict: '右邊是「艮」，念起來有點像這個字；左邊像乾裂的黃土地。在乾裂的土地上耕種很辛苦，就是「艱」。' }, char: '艱', zhuyin: 'ㄐㄧㄢ', radical: '艮', strokes: 17, words: ['艱辛', '艱難'], say: '艱，艱難的艱', cloze: '＿難', img: 'hardship.png', options: ['艱', '難', '根', '跟'], clue: '這個字的右邊是「艮」，左邊像「難」字的左半邊。', explain: '答案是「艱」；「難」的右邊是「隹」，「根」的左邊是木字旁，「跟」的左邊是足字旁。', parts: ['堇', '艮'], story: '左邊像乾裂的土地，右邊是「艮」。在乾土地上做事又難又苦，就是「艱」。', sentence: '登山隊走過一段艱難的山路。' },
      { id: 'h-博', combo: { layout: 'lr', parts: [['十', 'm', '很多'], ['尃', 's', '']] }, char: '博', zhuyin: 'ㄅㄛˊ', radical: '十', strokes: 12, words: ['博士', '博物館'], say: '博，博物館的博', cloze: '＿物館', img: 'doctor-degree.png', options: ['博', '搏', '傅', '薄'], clue: '這個字的左邊是「十」，右邊是「尃」。', explain: '答案是「博」；「搏」的左邊是提手旁，「傅」的左邊是人字旁，「薄」的上面是草字頭。', parts: ['十', '尃'], story: '左邊的「十」表示很多、很完整，右邊是「尃」。知道得又多又廣，就是「博」。', sentence: '我們去博物館看恐龍化石。', build: { layout: 'lr', show: ['？', '尃'], answer: '十', options: ['十', '扌', '亻', '木'], clue: '想一想：表示知道得很多、很完整，左邊放什麼？' } },
      { id: 'h-聆', combo: { layout: 'lr', parts: [['耳', 'm', '耳朵'], ['令', 's', '']] }, char: '聆', zhuyin: 'ㄌㄧㄥˊ', radical: '耳', strokes: 11, words: ['聆聽', '聆賞'], say: '聆，聆賞的聆', cloze: '＿賞', img: 'listen.png', options: ['聆', '鈴', '玲', '領'], clue: '這個字的左邊是耳字旁，右邊是「令」。', explain: '答案是「聆」；「鈴」的左邊是金字旁，「玲」的左邊是玉字旁，「領」的右邊是「頁」。', parts: ['耳', '令'], story: '左邊是耳朵，右邊的「令」念起來有點像這個字。豎起耳朵專心聽，就是「聆」。', sentence: '我們一起聆賞美妙的音樂會。', build: { layout: 'lr', show: ['？', '令'], answer: '耳', options: ['耳', '金', '王', '口'], clue: '想一想：專心聽要用到身體的哪裡？左邊放什麼部首？' } },
      { id: 'h-稿', combo: { layout: 'lr', parts: [['禾', 'm', '稻子'], ['高', 's', '']] }, char: '稿', zhuyin: 'ㄍㄠˇ', radical: '禾', strokes: 15, words: ['講稿', '草稿'], say: '稿，草稿的稿', cloze: '草＿', img: 'speech-notes.png', options: ['稿', '搞', '篙', '高'], clue: '這個字的左邊是禾字旁，右邊是「高」。', explain: '答案是「稿」；「搞」的左邊是提手旁，「篙」的上面是竹字頭，「高」的左邊沒有東西。', parts: ['禾', '高'], story: '左邊是禾字旁，右邊的「高」念起來有點像這個字。本來是稻子的莖，後來指寫好的文章。', sentence: '寫作文前，先打草稿。', build: { layout: 'lr', show: ['？', '高'], answer: '禾', options: ['禾', '扌', '木', '米'], clue: '想一想：這個字本來是說稻子的莖，左邊放什麼部首？' } },
      { id: 'h-雷', combo: { layout: 'tb', parts: [['雨', 'm', '天氣'], ['田', 's', '']] }, char: '雷', zhuyin: 'ㄌㄟˊ', radical: '雨', strokes: 13, words: ['如雷', '打雷'], say: '雷，打雷的雷', cloze: '打＿', img: 'thunderous.png', options: ['雷', '電', '雪', '需'], clue: '這個字的上面是雨字頭，下面是「田」。', explain: '答案是「雷」；「電」的下面像「申」，「雪」的下面是「彐」，「需」的下面是「而」。', parts: ['雨', '田'], story: '上面是雨字頭，下面是「田」。下大雨時天空轟隆隆的響聲，就是「雷」。', sentence: '外面打雷了，弟弟嚇得躲進被子裡。', build: { layout: 'tb', show: ['？', '田'], answer: '雨', options: ['雨', '艹', '⺮', '宀'], clue: '想一想：烏雲密布時天空轟隆隆響，上面放什麼部首？' } },
      { id: 'h-談', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['炎', 's', '']] }, char: '談', zhuyin: 'ㄊㄢˊ', radical: '言', strokes: 15, words: ['高談闊論', '談話'], say: '談，談話的談', cloze: '＿話', img: 'big-talk.png', options: ['談', '淡', '痰', '炎'], clue: '這個字的左邊是言字旁，右邊是「炎」。', explain: '答案是「談」；「淡」的左邊是三點水，「痰」的外面是病字旁，「炎」的左邊沒有東西。', parts: ['言', '炎'], story: '左邊是言字旁，右邊的「炎」念起來有點像這個字。和別人說話、聊天，就是「談」。', sentence: '老師找我到辦公室談話。', build: { layout: 'lr', show: ['？', '炎'], answer: '言', options: ['言', '氵', '火', '口'], clue: '想一想：聊天要開口說話，左邊放什麼部首？' } },
      { id: 'h-懸', combo: { layout: 'tb', parts: [['縣', 's', ''], ['心', 'm', '心情']] }, char: '懸', zhuyin: 'ㄒㄩㄢˊ', radical: '心', strokes: 20, words: ['口若懸河', '懸掛'], say: '懸，懸掛的懸', cloze: '＿掛', img: 'cw-hanging.png', options: ['懸', '縣', '顯', '總'], clue: '這個字的上面是「縣」，下面是「心」。', explain: '答案是「懸」；「縣」的下面沒有心，「顯」的右邊是「頁」，「總」的左邊是糸字旁。', parts: ['縣', '心'], story: '上面的「縣」本來是把東西倒掛起來，下面加上心。東西高高掛著，或事情一直掛在心上，就是「懸」。', sentence: '牆上懸掛著一幅山水畫。', build: { layout: 'tb', show: ['縣', '？'], answer: '心', options: ['心', '木', '土', '日'], clue: '想一想：牽掛、放不下跟感受有關，下面放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-首相', cloze: true, clozeOptions: ['首相', '學生', '店員', '司機'], word: '首相', meaning: '有些國家裡，帶領政府做事的最高官員。', example: '英國的＿＿要決定很多國家大事。', img: 'prime-minister.png', options: ['首相', '從容', '如雷', '擔任'] },
      { id: 'v-應邀', cloze: true, clozeOptions: ['應邀', '拒絕', '忘記', '逃走'], word: '應邀', meaning: '接受別人的請求，前往參加。', example: '作家＿＿到我們學校分享寫作心得。', img: 'invited.png', options: ['應邀', '患者', '講稿', '傻瓜'] },
      { id: 'v-遞', cloze: true, clozeOptions: ['遞', '藏', '丟', '撕'], word: '遞', meaning: '把東西傳送給別人。', example: '請把鹽巴＿給我。', img: 'pass-note.png', options: ['遞', '博士', '鴉雀無聲', '首相'] },
      { id: 'v-傻瓜', cloze: true, clozeOptions: ['傻瓜', '天才', '老師', '英雄'], word: '傻瓜', meaning: '不聰明、很笨的人。', example: '他把鞋子穿反了，大家笑他是小＿＿。', img: 'fool.png', options: ['傻瓜', '聆聽', '繼續', '高談闊論'] },
      { id: 'v-神態自若', cloze: true, clozeOptions: ['神態自若', '手忙腳亂', '驚慌失措', '坐立不安'], word: '神態自若', meaning: '表情、樣子都很平靜，一點也不慌張。', example: '地震時，老師＿＿＿＿的帶大家躲到桌子下。', img: 'calm.png', options: ['神態自若', '握筆', '應邀', '如雷'] },
      { id: 'v-簽名', cloze: true, clozeOptions: ['簽名', '跳舞', '唱歌', '洗澡'], word: '簽名', meaning: '親筆寫下自己是誰，表示負責。', example: '我請喜歡的作家在書上＿＿。', img: 'sign-name.png', options: ['簽名', '口若懸河', '艱辛', '遞'] },
      { id: 'v-繼續', cloze: true, clozeOptions: ['繼續', '停止', '放棄', '結束'], word: '繼續', meaning: '接著做下去，不停下來。', example: '休息一下，我們再＿＿練習。', img: 'continue.png', options: ['繼續', '首相', '腦性麻痺', '講稿'] },
      { id: 'v-腦性麻痺', cloze: true, clozeOptions: ['腦性麻痺', '流行感冒', '蛀牙', '近視'], word: '腦性麻痺', meaning: '因為頭裡的神經受傷，身體動作不容易控制的病。', example: '他因為＿＿＿＿，走路需要拐杖幫忙。', img: 'cerebral-palsy.png', options: ['腦性麻痺', '簽名', '從容', '擔任'] },
      { id: 'v-患者', cloze: true, clozeOptions: ['患者', '醫生', '護士', '老師'], word: '患者', meaning: '生病的人。', example: '醫生每天要看很多＿＿。', img: 'patient.png', options: ['患者', '神態自若', '傻瓜', '聆聽'] },
      { id: 'v-握筆', cloze: true, clozeOptions: ['握筆', '踢球', '吃飯', '睡覺'], word: '握筆', meaning: '用手拿著寫字的工具。', example: '寫字時要用正確的姿勢＿＿。', img: 'hold-pen.png', options: ['握筆', '如雷', '應邀', '博士'] },
      { id: 'v-艱辛', cloze: true, clozeOptions: ['艱辛', '輕鬆', '簡單', '舒服'], word: '艱辛', meaning: '又難又苦，很不容易。', example: '爺爺年輕時過著＿＿的生活。', img: 'hardship.png', options: ['艱辛', '遞', '高談闊論', '患者'] },
      { id: 'v-博士', cloze: true, clozeOptions: ['博士', '幼兒園', '一年級', '小學生'], word: '博士', meaning: '大學裡最高的學位。', example: '阿姨讀了很多年書，終於拿到＿＿學位。', img: 'doctor-degree.png', options: ['博士', '繼續', '鴉雀無聲', '握筆'] },
      { id: 'v-聆聽', cloze: true, clozeOptions: ['聆聽', '大叫', '吵鬧', '睡覺'], word: '聆聽', meaning: '專心、仔細的用耳朵接收聲音。', example: '大家安靜的＿＿老師說故事。', img: 'listen.png', options: ['聆聽', '傻瓜', '口若懸河', '首相'] },
      { id: 'v-鴉雀無聲', cloze: true, clozeOptions: ['鴉雀無聲', '人聲鼎沸', '熱鬧滾滾', '吵吵鬧鬧'], word: '鴉雀無聲', meaning: '非常安靜，一點響動也沒有。', example: '校長一走進來，教室裡馬上＿＿＿＿。', img: 'silence.png', options: ['鴉雀無聲', '擔任', '簽名', '艱辛'] },
      { id: 'v-如雷', cloze: true, clozeOptions: ['如雷', '如絲', '如水', '如煙'], word: '如雷', meaning: '聲音很大，好比天空打的響聲。', example: '表演結束，臺下響起＿＿的掌聲。', img: 'thunderous.png', options: ['如雷', '患者', '從容', '繼續'] },
      { id: 'v-擔任', cloze: true, clozeOptions: ['擔任', '忘記', '討厭', '丟掉'], word: '擔任', meaning: '負責做某個工作。', example: '這學期我＿＿班長。', img: 'serve-as.png', options: ['擔任', '講稿', '神態自若', '遞'] },
      { id: 'v-高談闊論', cloze: true, clozeOptions: ['高談闊論', '默不作聲', '輕聲細語', '一言不發'], word: '高談闊論', meaning: '很大聲、說個不停，發表很多意見。', example: '他在餐廳裡＿＿＿＿，吵到旁邊的客人。', img: 'big-talk.png', options: ['高談闊論', '博士', '應邀', '腦性麻痺'] },
      { id: 'v-口若懸河', cloze: true, clozeOptions: ['口若懸河', '結結巴巴', '吞吞吐吐', '沉默寡言'], word: '口若懸河', meaning: '說話像瀑布一樣滔滔不絕。', example: '主持人＿＿＿＿，一說就是半個小時。', img: 'eloquent.png', options: ['口若懸河', '握筆', '傻瓜', '如雷'] },
      { id: 'v-講稿', cloze: true, clozeOptions: ['講稿', '玩具', '便當', '雨傘'], word: '講稿', meaning: '上臺說話前先寫好的內容。', example: '比賽前，我把＿＿念了好幾遍。', img: 'speech-notes.png', options: ['講稿', '聆聽', '首相', '鴉雀無聲'] },
      { id: 'v-從容', cloze: true, clozeOptions: ['從容', '慌張', '緊張', '匆忙'], word: '從容', meaning: '不慌不忙、很鎮定。', example: '她＿＿的走上舞臺，開始表演。', img: 'calm-walk.png', options: ['從容', '艱辛', '簽名', '高談闊論'] }
    ],
    charwords: [
      { id: 'cw-簽', char: '簽', img: 'cw-sign.png', charMeaning: '親手寫上名字。', word: '簽字', meaning: '在文件上親手寫上名字。', example: '請媽媽在考卷上＿＿。', options: ['簽字', '握手', '打雷', '西瓜'] },
      { id: 'cw-遞', char: '遞', img: 'cw-relay.png', charMeaning: '一個接一個傳送。', word: '傳遞', meaning: '一個接一個傳下去。', example: '大家排成一排，＿＿沙包。', options: ['傳遞', '草稿', '水患', '假若'] },
      { id: 'cw-傻', char: '傻', img: 'cw-giggle.png', charMeaning: '呆呆的、不聰明。', word: '傻笑', meaning: '呆呆的一直笑。', example: '他看著手機一直＿＿。', options: ['傻笑', '談話', '連續', '懸掛'] },
      { id: 'cw-瓜', char: '瓜', img: 'cw-watermelon.png', charMeaning: '長在藤上的果實。', word: '西瓜', meaning: '大大圓圓、裡面紅紅的水果。', example: '夏天吃冰涼的＿＿最消暑。', options: ['西瓜', '聆賞', '艱難', '簽字'] },
      { id: 'cw-若', char: '若', img: 'cw-if.png', charMeaning: '如果。', word: '假若', meaning: '如果。', example: '＿＿明天放晴，我們就去爬山。', options: ['假若', '傳遞', '博物館', '打雷'] },
      { id: 'cw-續', char: '續', img: 'cw-in-a-row.png', charMeaning: '接下去。', word: '連續', meaning: '一個接著一個，沒有中斷。', example: '他＿＿三次考了一百分。', options: ['連續', '傻笑', '握手', '草稿'] },
      { id: 'cw-患', char: '患', img: 'cw-flood.png', charMeaning: '災難。', word: '水患', meaning: '大水造成的災害。', example: '豪雨讓這個村子發生＿＿。', options: ['水患', '西瓜', '談話', '聆賞'] },
      { id: 'cw-握', char: '握', img: 'cw-handshake.png', charMeaning: '用手抓緊。', word: '握手', meaning: '互相拉住對方的手，表示友好。', example: '比賽前，兩隊隊長互相＿＿。', options: ['握手', '假若', '懸掛', '艱難'] },
      { id: 'cw-艱', char: '艱', img: 'cw-hard-road.png', charMeaning: '困難。', word: '艱難', meaning: '很困難、很不容易。', example: '他們走過一段＿＿的路，終於到了山頂。', options: ['艱難', '連續', '簽字', '傳遞'] },
      { id: 'cw-博', char: '博', img: 'cw-museum.png', charMeaning: '多、廣。', word: '博物館', meaning: '收藏、展示古物和各種知識的地方。', example: '我們去＿＿＿看古代的寶物。', options: ['博物館', '水患', '傻笑', '西瓜'] },
      { id: 'cw-聆', char: '聆', img: 'cw-concert.png', charMeaning: '專心聽。', word: '聆賞', meaning: '專心的聽並欣賞。', example: '大家安靜的＿＿合唱團的表演。', options: ['聆賞', '握手', '打雷', '假若'] },
      { id: 'cw-稿', char: '稿', img: 'cw-draft.png', charMeaning: '寫好的文字。', word: '草稿', meaning: '先寫下來、還沒改好的文章。', example: '寫作文前，先打＿＿。', options: ['草稿', '博物館', '連續', '懸掛'] },
      { id: 'cw-雷', char: '雷', img: 'cw-thunder.png', charMeaning: '天空轟隆隆的響聲。', word: '打雷', meaning: '天空發出轟隆隆的響聲。', example: '外面＿＿了，快把窗戶關好。', options: ['打雷', '聆賞', '傳遞', '艱難'] },
      { id: 'cw-談', char: '談', img: 'cw-talk.png', charMeaning: '說話。', word: '談話', meaning: '兩個人以上說話、聊天。', example: '老師和媽媽在教室裡＿＿。', options: ['談話', '草稿', '水患', '簽字'] },
      { id: 'cw-懸', char: '懸', img: 'cw-hanging.png', charMeaning: '高高掛著。', word: '懸掛', meaning: '高高的掛著。', example: '牆上＿＿著一幅畫。', options: ['懸掛', '打雷', '博物館', '傻笑'] }
    ],
    idioms: [
      { id: 'i-瓜田李下', situationImg: 'id-melon-field.png',
        anim: { bg: 'farm', a: { kid: ['🧑', 30, 62, 15], melon: ['🍉', 55, 68, 12], man: ['👨', 85, 60, 14] },
          s: [['他走過一片瓜田。', [['in', 'kid'], ['pop', 'melon']]],
            ['鞋帶鬆了，他彎下腰去綁。', [['bow', 'kid']]],
            ['路過的人以為他在偷瓜。', [['in', 'man'], ['shake', 'man']]]] },
        idiom: '瓜田李下', char: '瓜', meaning: '在瓜田裡不要彎腰綁鞋帶，在李子樹下不要舉手整理帽子，比喻容易讓人誤會的地方要小心避開。', example: '考試時不要東張西望，瓜田李下，免得被誤會。', situation: '他在別人的瓜田裡彎腰綁鞋帶，路過的人以為他在偷瓜。',
        fill: { options: ['老師不在時，別隨便翻別人的書包，＿＿＿＿，要避免被誤會。', '他大大方方的幫媽媽買菜，這叫做＿＿＿＿。'], clue: '提示：哪一句是說容易讓人誤會的情況要避開？', explain: '第一句用得對：亂翻書包容易被誤會。第二句幫媽媽買菜沒什麼好懷疑的，不能用。' } },
      { id: 'i-虛懷若谷', situationImg: 'id-humble.png',
        anim: { bg: 'school', a: { man: ['👨‍🎨', 32, 60, 15], kid: ['🧒', 70, 62, 13], idea: ['💡', 70, 35, 11] },
          s: [['一位有名的畫家來學校參觀。', [['in', 'man']]],
            ['一個小朋友說出自己的想法。', [['in', 'kid'], ['pop', 'idea']]],
            ['畫家認真聽，還點頭說謝謝。', [['bow', 'man']]]] },
        idiom: '虛懷若谷', char: '若', meaning: '心胸像山谷一樣寬廣，形容非常謙虛，願意接受別人的意見。', example: '這位科學家虛懷若谷，常常向學生請教。', situation: '有名的畫家很謙虛，認真聽小朋友說出自己的想法。',
        fill: { options: ['校長＿＿＿＿，很樂意聽同學的建議。', '他一聽到別人的意見就生氣，一點也不＿＿＿＿。'], clue: '提示：哪一句是說很謙虛、願意聽別人的意見？', explain: '第一句用得對：校長願意聽建議。第二句聽到意見就生氣，正好相反。' } },
      { id: 'i-防患未然', situationImg: 'id-typhoon-ready.png',
        anim: { bg: 'home', a: { dad: ['👨', 32, 62, 15], plant: ['🪴', 62, 66, 12], wind: ['🌪️', 85, 35, 14] },
          s: [['新聞說颱風快要來了。', [['pop', 'wind']]],
            ['爸爸先把盆栽搬進屋裡。', [['in', 'dad'], ['mv', 'plant', 45, 66]]],
            ['颱風來了，家裡一點事也沒有。', [['shake', 'wind'], ['jump', 'dad']]]] },
        idiom: '防患未然', char: '患', meaning: '在災害或壞事還沒發生之前，先做好預防。', example: '颱風來之前先檢查門窗，可以防患未然。', situation: '颱風還沒來，爸爸就先把盆栽搬進屋裡，颱風來時家裡平安無事。',
        fill: { options: ['出門前檢查瓦斯有沒有關好，是為了＿＿＿＿。', '火都燒起來了才想到要買滅火器，這不叫＿＿＿＿。'], clue: '提示：哪一句是說事情還沒發生，就先預防？', explain: '第一句用得對：出門前先檢查。第二句火燒起來才想到，已經太晚了。' } },
      { id: 'i-如雷貫耳', situationImg: 'id-famous.png',
        anim: {
          fix: { bg: 'school', a: { s: ['👩', 28, 60, 15], mic: ['🎤', 40, 56, 8], k1: ['🧒', 60, 64, 12], k2: ['👧', 76, 64, 12], k3: ['👦', 91, 64, 12] }, s: { 1: [['bob', 's']], 2: [['jump', 'k1'], ['jump', 'k2'], ['jump', 'k3']], 3: [['wig', 'k1'], ['wig', 'k2'], ['wig', 'k3'], ['bow', 's']] }, at: { mic: [42, 58] } },
          bg: 'school', a: { star: ['🎤', 50, 40, 14], kid1: ['🧒', 25, 65, 13], kid2: ['👧', 75, 65, 13] },
          s: [['一位歌手來到學校。', [['pop', 'star']]],
            ['大家一聽到他的名字，都叫了起來。', [['in', 'kid1'], ['in', 'kid2'], ['jump', 'kid1'], ['jump', 'kid2']]],
            ['原來大家早就知道他了。', [['spin', 'star']]]] },
        idiom: '如雷貫耳', char: '雷', meaning: '名聲像打雷一樣傳進耳朵，形容一個人非常有名。', example: '這位棒球明星的名字如雷貫耳，大家都認識他。', situation: '有名的歌手來到學校，大家早就聽過他的名字。',
        fill: { options: ['這位作家的大名＿＿＿＿，每個人都讀過他的書。', '他剛搬來，大家都不認識他，不能說是＿＿＿＿。'], clue: '提示：哪一句是說一個人非常有名？', explain: '第一句用得對：每個人都讀過他的書。第二句大家都不認識他，正好相反。' } },
      { id: 'i-紙上談兵', situationImg: 'id-paper-plan.png',
        anim: { bg: 'sea', a: { kid: ['🧒', 30, 55, 15], book: ['📖', 52, 55, 12], wave: ['🌊', 72, 72, 16] },
          s: [['他讀了很多游泳的書。', [['in', 'kid'], ['pop', 'book']]],
            ['他把游泳的方法說得很清楚。', [['bob', 'kid']]],
            ['可是一跳下水，他就慌了。', [['mv', 'kid', 70, 62], ['shake', 'kid']]]] },
        idiom: '紙上談兵', char: '談', meaning: '只會在紙上談論打仗的方法，比喻只會說道理，不能真正做到。', example: '你只會說不會做，那只是紙上談兵。', situation: '他把游泳的方法說得頭頭是道，可是一跳下水就慌了。',
        fill: { options: ['他只看過食譜，從沒下過廚，說要煮大餐只是＿＿＿＿。', '她每天認真練球，比賽表現得很好，這不是＿＿＿＿。'], clue: '提示：哪一句是說只會說、不會做？', explain: '第一句用得對：只看食譜，沒有真的煮過。第二句她真的練習也做到了，不能用。' } },
      { id: 'i-懸梁刺股', situationImg: 'id-study-hard.png',
        anim: { bg: 'night', a: { kid: ['🧑', 45, 62, 15], book: ['📚', 62, 66, 12], moon: ['🌙', 80, 25, 12] },
          s: [['夜深了，他還在讀書。', [['in', 'kid'], ['pop', 'book'], ['pop', 'moon']]],
            ['他好想睡覺，頭一直往下點。', [['wig', 'kid']]],
            ['他想辦法提醒自己，繼續用功讀書。', [['jump', 'kid']]]] },
        idiom: '懸梁刺股', char: '懸', meaning: '把頭髮綁在屋梁上，用錐子刺大腿來趕走睡意，形容讀書非常用功、刻苦。', example: '哥哥為了考試懸梁刺股，每天讀到很晚。', situation: '夜深了他還在讀書，想睡覺時就想辦法提醒自己，繼續用功。',
        fill: { options: ['為了考上理想的學校，姊姊＿＿＿＿，每天讀書到深夜。', '他每天只顧著玩，一點也不＿＿＿＿。'], clue: '提示：哪一句是說讀書非常用功？', explain: '第一句用得對：姊姊每天讀到深夜。第二句只顧著玩，正好相反。' } }
    ],
    fix: [
      { id: 'fx-簽', char: '簽', wrong: '籤', sentence: '請在借書卡上簽名。', options: ['簽', '籤', '險'], clue: '這裡是說寫下自己的名字，想一想，哪一個字的下面是「僉」？', explain: '要改成「簽」。寫下名字是「簽名」；「籤」是抽籤的籤。' },
      { id: 'fx-遞', char: '遞', wrong: '遠', sentence: '請把那本書遞給我。', options: ['遞', '遠', '達'], clue: '這裡是說把東西傳給別人，想一想，哪一個字的裡面是「虒」？', explain: '要改成「遞」。把東西傳過去是「遞」；「遠」是遠近的遠。' },
      { id: 'fx-傻', char: '傻', wrong: '俊', sentence: '別做傻事，要先想清楚。', options: ['傻', '俊', '像'], clue: '這裡是說不聰明，想一想，哪一個字的右邊中間像「囟」？', explain: '要改成「傻」。不聰明的事是「傻事」；「俊」是英俊的俊。' },
      { id: 'fx-瓜', char: '瓜', wrong: '爪', sentence: '奶奶在菜園裡種了南瓜。', options: ['瓜', '爪', '抓'], clue: '這裡是說一種蔬菜，想一想，哪一個字的中間多了一個小勾？', explain: '要改成「瓜」。這種蔬菜是「南瓜」；「爪」是雞爪的爪。' },
      { id: 'fx-若', char: '若', wrong: '苦', sentence: '若有問題，請舉手發問。', options: ['若', '苦', '右'], clue: '這裡是說如果，想一想，哪一個字的下面是「右」？', explain: '要改成「若」。如果的意思是「若」；「苦」是辛苦的苦。' },
      { id: 'fx-續', char: '續', wrong: '讀', sentence: '休息一下，我們再繼續寫功課。', options: ['續', '讀', '績'], clue: '這裡是說接著做下去，想一想，哪一個字的左邊是糸字旁，右邊是「賣」？', explain: '要改成「續」。接著做是「繼續」；「讀」是讀書的讀。' },
      { id: 'fx-患', char: '患', wrong: '串', sentence: '醫生細心的照顧每一位病患。', options: ['患', '串', '忠'], clue: '這裡是說生病的人，想一想，哪一個字的上面是「串」，下面是「心」？', explain: '要改成「患」。生病的人是「病患」；「串」是一串葡萄的串。' },
      { id: 'fx-握', char: '握', wrong: '屋', sentence: '他緊緊握住我的手。', options: ['握', '屋', '喔'], clue: '這裡是說用手抓緊，想一想，哪一個字的左邊是提手旁？', explain: '要改成「握」。用手抓緊是「握」；「屋」是房屋的屋。' },
      { id: 'fx-艱', char: '艱', wrong: '根', sentence: '這個任務非常艱難。', options: ['艱', '根', '跟'], clue: '這裡是說很困難，想一想，哪一個字的左邊像「難」的左半邊？', explain: '要改成「艱」。很困難是「艱難」；「根」是樹根的根。' },
      { id: 'fx-博', char: '博', wrong: '搏', sentence: '他的知識很廣博，什麼都知道。', options: ['博', '搏', '傅'], clue: '這裡是說知道得很多，想一想，哪一個字的左邊是「十」？', explain: '要改成「博」。知道得多是「廣博」；「搏」是搏鬥的搏。' },
      { id: 'fx-聆', char: '聆', wrong: '鈴', sentence: '同學們安靜的聆聽老師說故事。', options: ['聆', '鈴', '玲'], clue: '這裡是說專心聽，想一想，哪一個字的左邊是耳字旁？', explain: '要改成「聆」。專心聽是「聆聽」；「鈴」是鈴鐺的鈴。' },
      { id: 'fx-稿', char: '稿', wrong: '搞', sentence: '他把寫好的文章拿去投稿。', options: ['稿', '搞', '高'], clue: '這裡是說文章，想一想，哪一個字的左邊是禾字旁？', explain: '要改成「稿」。把文章寄出去是「投稿」；「搞」是搞笑的搞。' },
      { id: 'fx-雷', char: '雷', wrong: '電', sentence: '遠處傳來轟隆隆的雷聲。', options: ['雷', '電', '雪'], clue: '這裡是說天空的響聲，想一想，哪一個字的下面是「田」？', explain: '要改成「雷」。天空轟隆隆的聲音是「雷聲」；「電」是電燈的電。' },
      { id: 'fx-談', char: '談', wrong: '淡', sentence: '我和好朋友坐在樹下聊天談心。', options: ['談', '淡', '炎'], clue: '這裡是說說話，想一想，哪一個字的左邊是言字旁？', explain: '要改成「談」。說心裡的話是「談心」；「淡」是清淡的淡。' },
      { id: 'fx-懸', char: '懸', wrong: '縣', sentence: '這件事到現在還是一個懸案。', options: ['懸', '縣', '顯'], clue: '這裡是說還沒解決，想一想，哪一個字的下面是「心」？', explain: '要改成「懸」。還沒解決的案子是「懸案」；「縣」是縣市的縣。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿名」是親手寫下自己的名字。', sentence: '請在這裡＿名。', frame: '＿名', options: ['簽', '籤'], answer: '簽', clue: '提示：這個字的下面是「僉」。', explain: '答案是「簽」；「籤」是抽籤的籤，下面是「韱」。' },
      { id: 's2', meaning: '「抽＿」是隨手拿一支竹片或紙條決定順序。', sentence: '我們用抽＿決定誰先上臺。', frame: '抽＿', options: ['籤', '簽'], answer: '籤', clue: '提示：這個字的下面是「韱」。', explain: '答案是「籤」；「簽」是簽名的簽，下面是「僉」。' },
      { id: 's3', meaning: '「繼＿」是接著做下去。', sentence: '休息完，我們繼＿比賽。', frame: '繼＿', options: ['續', '讀'], answer: '續', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「續」；「讀」是讀書的讀，左邊是言字旁。' },
      { id: 's4', meaning: '「閱＿」是看書並了解內容。', sentence: '我每天睡前都會閱＿。', frame: '閱＿', options: ['讀', '續'], answer: '讀', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「讀」；「續」是繼續的續，左邊是糸字旁。' },
      { id: 's5', meaning: '「打＿」是天空發出轟隆隆的響聲。', sentence: '外面在打＿，好可怕。', frame: '打＿', options: ['雷', '電'], answer: '雷', clue: '提示：這個字的下面是「田」。', explain: '答案是「雷」；「電」是電燈的電，下面像「申」。' },
      { id: 's6', meaning: '「＿燈」是打開開關就會亮的燈。', sentence: '請把＿燈關掉。', frame: '＿燈', options: ['電', '雷'], answer: '電', clue: '提示：這個字的下面像「申」。', explain: '答案是「電」；「雷」是打雷的雷，下面是「田」。' },
      { id: 's7', meaning: '「＿話」是說話、聊天。', sentence: '老師找我＿話。', frame: '＿話', options: ['談', '淡'], answer: '談', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「談」；「淡」是清淡的淡，左邊是三點水。' },
      { id: 's8', meaning: '「清＿」是味道不重。', sentence: '這碗湯很清＿。', frame: '清＿', options: ['淡', '談'], answer: '淡', clue: '提示：這個字的左邊是三點水。', explain: '答案是「淡」；「談」是談話的談，左邊是言字旁。' },
      { id: 's9', meaning: '「＿手」是互相拉住對方的手。', sentence: '見面時，大家互相＿手。', frame: '＿手', options: ['握', '屋'], answer: '握', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「握」；「屋」是房屋的屋，左邊沒有提手旁。' },
      { id: 's10', meaning: '「房＿」是讓人居住的房子。', sentence: '這間房＿很舊了。', frame: '房＿', options: ['屋', '握'], answer: '屋', clue: '提示：這個字的左邊沒有提手旁。', explain: '答案是「屋」；「握」是握手的握，左邊是提手旁。' },
      { id: 's11', meaning: '「＿聽」是專心、仔細的聽。', sentence: '大家安靜＿聽音樂。', frame: '＿聽', options: ['聆', '鈴'], answer: '聆', clue: '提示：這個字的左邊是耳字旁。', explain: '答案是「聆」；「鈴」是門鈴的鈴，左邊是金字旁。' },
      { id: 's12', meaning: '「門＿」是按了會響、告訴主人有客人的東西。', sentence: '叮咚！門＿響了。', frame: '門＿', options: ['鈴', '聆'], answer: '鈴', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「鈴」；「聆」是聆聽的聆，左邊是耳字旁。' }
    ],
    listen: [
      { id: 'l1', text: '接受別人的請求，前往參加。', answer: 0, options: [{ text: '應邀', img: 'invited.png' }, { text: '擔任', img: 'serve-as.png' }, { text: '繼續', img: 'continue.png' }, { text: '遞', img: 'pass-note.png' }] },
      { id: 'l2', text: '表情、樣子都很平靜，一點也不慌張。', answer: 0, options: [{ text: '神態自若', img: 'calm.png' }, { text: '高談闊論', img: 'big-talk.png' }, { text: '鴉雀無聲', img: 'silence.png' }, { text: '口若懸河', img: 'eloquent.png' }] },
      { id: 'l3', text: '生病的人。', answer: 0, options: [{ text: '患者', img: 'patient.png' }, { text: '博士', img: 'doctor-degree.png' }, { text: '首相', img: 'prime-minister.png' }, { text: '傻瓜', img: 'fool.png' }] },
      { id: 'l4', text: '又難又苦，很不容易。', answer: 0, options: [{ text: '艱辛', img: 'hardship.png' }, { text: '從容', img: 'calm-walk.png' }, { text: '如雷', img: 'thunderous.png' }, { text: '握筆', img: 'hold-pen.png' }] },
      { id: 'l5', text: '專心、仔細的用耳朵接收聲音。', answer: 0, options: [{ text: '聆聽', img: 'listen.png' }, { text: '簽名', img: 'sign-name.png' }, { text: '講稿', img: 'speech-notes.png' }, { text: '遞', img: 'pass-note.png' }] },
      { id: 'l6', text: '非常安靜，一點響動也沒有。', answer: 0, options: [{ text: '鴉雀無聲', img: 'silence.png' }, { text: '如雷', img: 'thunderous.png' }, { text: '高談闊論', img: 'big-talk.png' }, { text: '神態自若', img: 'calm.png' }] },
      { id: 'l7', text: '說話像瀑布一樣滔滔不絕。', answer: 0, options: [{ text: '口若懸河', img: 'eloquent.png' }, { text: '鴉雀無聲', img: 'silence.png' }, { text: '腦性麻痺', img: 'cerebral-palsy.png' }, { text: '繼續', img: 'continue.png' }] },
      { id: 'l8', text: '不慌不忙、很鎮定。', answer: 0, options: [{ text: '從容', img: 'calm-walk.png' }, { text: '艱辛', img: 'hardship.png' }, { text: '應邀', img: 'invited.png' }, { text: '患者', img: 'patient.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼樣', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出像什麼一樣，說說看。',
      /* 短語一：如＿的＋什麼（課文的「如雷的掌聲」，這裡換成自己寫的例子） */
      intro: { example: '如雷的掌聲', img: 'ph-applause.png',
        parts: [{ text: '如雷', role: '怎麼樣' }, { text: '的' }, { text: '掌聲', role: '什麼' }],
        explain: '用「如＋什麼東西」說出像什麼一樣，加上「的」，最後說是什麼。' },
      pick: [
        { id: 'ph1', img: 'ph-applause.png', before: '', join: '的', noun: '掌聲', ask: '怎麼樣的掌聲', look: '再看看圖片，大家拍手拍得好響亮。', options: ['如雷', '如絲', '如水', '如煙'], clue: '提示：非常響亮，像什麼？', explain: '答案是「如雷」，是「如雷的掌聲」。' },
        { id: 'ph2', img: 'ph-smile-flower.png', before: '', join: '的', noun: '笑容', ask: '怎麼樣的笑容', look: '再看看圖片，她笑得好美好甜。', options: ['如花', '如鐵', '如石', '如冰'], clue: '提示：笑得很美，像什麼？', explain: '答案是「如花」，是「如花的笑容」。' },
        { id: 'ph3', img: 'ph-homework-pile.png', before: '', join: '的', noun: '作業', ask: '怎麼樣的作業', look: '再看看圖片，桌上的作業疊得好高。', options: ['如山', '如針', '如羽', '如豆'], clue: '提示：堆得很高，像什麼？', explain: '答案是「如山」，是「如山的作業」。' },
        { id: 'ph4', img: 'ph-white-paper.png', before: '', join: '的', noun: '白紙', ask: '怎麼樣的白紙', look: '再看看圖片，紙張白得發亮。', options: ['如雪', '如墨', '如炭', '如泥'], clue: '提示：非常白，像什麼？', explain: '答案是「如雪」，是「如雪的白紙」。' },
        { id: 'ph5', img: 'ph-mirror-lake.png', before: '', join: '的', noun: '湖面', ask: '怎麼樣的湖面', look: '再看看圖片，湖面平平的，映出了山的影子。', options: ['如鏡', '如沙', '如泥', '如火'], clue: '提示：又平又亮，像什麼？', explain: '答案是「如鏡」，是「如鏡的湖面」。' },
        { id: 'ph6', img: 'ph-sunset.png', before: '', join: '的', noun: '夕陽', ask: '怎麼樣的夕陽', look: '再看看圖片，傍晚的太陽紅通通的。', options: ['如火', '如冰', '如雪', '如水'], clue: '提示：紅紅的、熱熱的，像什麼？', explain: '答案是「如火」，是「如火的夕陽」。' }
      ],
      say: [],
      /* 第二個短語：怎麼樣的＋動作（課文的「吃力的寫下」、「從容的走下講臺」） */
      phrase2: {
        intro: { example: '吃力的寫字', img: 'pq-write-hard.png',
          parts: [{ text: '吃力', role: '怎麼樣' }, { text: '的' }, { text: '寫字', role: '動作' }],
          explain: '把「怎麼樣＋的」放在動作前面，說出這個動作是怎麼做的。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-write-hard.png', before: '', join: '的', noun: '寫字', ask: '怎麼樣的寫字', look: '再看看圖片，她拿筆很辛苦，一筆一筆慢慢寫。', options: ['吃力', '輕鬆', '快樂', '大聲'], clue: '提示：寫得很辛苦，要用很多力氣。', explain: '答案是「吃力」，完整的短語是「吃力的寫字」。' },
          { id: 'p2-pq2', img: 'pq-listen-quiet.png', before: '', join: '的', noun: '聽講', ask: '怎麼樣的聽講', look: '再看看圖片，同學們坐好，一點聲音也沒有。', options: ['靜靜', '吵吵', '急急', '亂亂'], clue: '提示：沒有發出聲音。', explain: '答案是「靜靜」，完整的短語是「靜靜的聽講」。' },
          { id: 'p2-pq3', img: 'pq-walk-calm.png', before: '', join: '的', noun: '走下臺', ask: '怎麼樣的走下臺', look: '再看看圖片，他說完話，不慌不忙的離開舞臺。', options: ['從容', '慌張', '緊張', '匆忙'], clue: '提示：不慌不忙的樣子。', explain: '答案是「從容」，完整的短語是「從容的走下臺」。' },
          { id: 'p2-pq4', img: 'pq-dance.png', before: '', join: '的', noun: '跳舞', ask: '怎麼樣的跳舞', look: '再看看圖片，小朋友笑嘻嘻的轉圈圈。', options: ['開心', '難過', '生氣', '害怕'], clue: '提示：臉上帶著笑。', explain: '答案是「開心」，完整的短語是「開心的跳舞」。' },
          { id: 'p2-pq5', img: 'pq-clap.png', before: '', join: '的', noun: '拍手', ask: '怎麼樣的拍手', look: '再看看圖片，觀眾拍手拍得好大聲。', options: ['用力', '輕輕', '慢慢', '偷偷'], clue: '提示：拍得很大聲，要用很多力氣。', explain: '答案是「用力」，完整的短語是「用力的拍手」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-write-hard.png', parts: ['吃力', '的', '寫字'] },
          { id: 'pq2', img: 'pq-listen-quiet.png', parts: ['靜靜', '的', '聽講'] },
          { id: 'pq3', img: 'pq-walk-calm.png', parts: ['從容', '的', '走下臺'] },
          { id: 'pq4', img: 'pq-dance.png', parts: ['開心', '的', '跳舞'] },
          { id: 'pq5', img: 'pq-clap.png', parts: ['用力', '的', '拍手'] }
        ]
      },
      words: [
        { word: '演講', meaning: '站在大家面前，說出自己的想法。', img: 'speech.png' },
        { word: '自信', meaning: '覺得本身能做到，一點也不害怕。', img: 'confidence.png' }
      ],
      choose: [
        { id: 'pw1', word: '演講', options: ['他上臺演講，說得清楚又好聽。', '我把演講放進冰箱。'], clue: '提示：想一想，「演講」是不是在大家面前說話？', explain: '第一句用得對：上臺說出想法。演講不能放進冰箱。' },
        { id: 'pw2', word: '自信', options: ['她很有自信的回答問題。', '我吃了一碗自信。'], clue: '提示：想一想，「自信」是不是相信自己做得到？', explain: '第一句用得對：她相信自己會答。自信不能吃。' }
      ],
      make: [
        { id: 'pm1', word: '演講', clue: '提示：想想看，你上臺說過話嗎？心情怎麼樣？', model: '我第一次上臺演講時，心裡很緊張。' },
        { id: 'pm2', word: '自信', clue: '提示：想想看，練習會讓你變得怎麼樣？', model: '練習了很多次，我變得更有自信了。' }
      ]
    },
    pattern: [
      { key: 'yeshi', id: 'ys', title: '這是……，也是……', img: 'yeshi.png',
        meaning: '用「這是……，也是……」說一件事有兩種意思，或兩種好處。',
        examples: ['每天運動，這是保持健康的方法，也是放鬆心情的好辦法。'],
        match: [
          { id: 'pt-ys-m1', img: 'pt-read-book.png', front: '讀課外書，這是增加知識的方法，', options: ['也是打發時間的好選擇。', '也是傷害眼睛的壞事。', '也是一種水果。'], clue: '提示：讀課外書還有什麼好處？', explain: '答案是「也是打發時間的好選擇」：說出第二種好處。' },
          { id: 'pt-ys-m2', img: 'pt-plant-tree.png', front: '種樹，這是美化環境的好事，', options: ['也是保護地球的行動。', '也是一種玩具。', '也是讓空氣變髒的事。'], clue: '提示：種樹對地球有什麼好處？', explain: '答案是「也是保護地球的行動」：說出第二種好處。' },
          { id: 'pt-ys-m3', img: 'pt-say-thanks.png', front: '說聲謝謝，這是有禮貌的表現，', options: ['也是讓人開心的一句話。', '也是讓人很生氣的表現。', '也是一種漂亮的顏色。'], clue: '提示：聽到別人說謝謝，心情怎麼樣？', explain: '答案是「也是讓人開心的一句話」：說出第二種好處。' }
        ],
        conj: [
          { id: 'pt-ys-c1', full: '早睡早起，這是好習慣，也是健康的祕訣。', img: 'pt-early-bird.png', sentence: '早睡早起，＿＿好習慣，＿＿健康的祕訣。', options: ['這是……也是……', '……，卻……', '如果……就……'], clue: '提示：一件事有兩種好處。數數看有幾個空格。', explain: '答案是「這是……也是……」：早睡早起有兩種好處。' },
          { id: 'pt-ys-c2', full: '幫媽媽做家事，這是孝順，也是學習。', img: 'pt-chores.png', sentence: '幫媽媽做家事，＿＿孝順，＿＿學習。', options: ['這是……也是……', '……，卻……', '如果……就……'], clue: '提示：一件事有兩種意思。數數看有幾個空格。', explain: '答案是「這是……也是……」：做家事是孝順，也是學習。' },
          { id: 'pt-ys-c3', full: '畫畫，這是我的興趣，也是我的夢想。', img: 'pt-painting.png', sentence: '畫畫，＿＿我的興趣，＿＿我的夢想。', options: ['這是……也是……', '……，卻……', '如果……就……'], clue: '提示：一件事有兩種意思。數數看有幾個空格。', explain: '答案是「這是……也是……」：畫畫是興趣，也是夢想。' }
        ],
        half: [
          { id: 'pt-ys-h1', front: '騎腳踏車上學，這是運動的好方法，', clue: '提示：騎腳踏車還有什麼好處？記得要說「也是」。', model: '也是愛護地球的行為。' },
          { id: 'pt-ys-h2', front: '寫日記，這是記錄生活的方法，', clue: '提示：寫日記還有什麼好處？記得要說「也是」。', model: '也是練習寫作的好機會。' }
        ],
        whole: [
          { id: 'pt-ys-w1', clue: '提示：先說一件事，用「這是」說第一種意思，再用「也是」說第二種意思。', model: '多吃蔬菜，這是保持健康的方法，也是讓身體有力氣的辦法。' }
        ] },
      { key: 'que', id: 'qu', title: '……，卻……', img: 'que.png',
        meaning: '先說一件事，再用「卻」說出想不到、跟原本想的不一樣的結果。',
        examples: ['哥哥帶了便當，卻忘了帶筷子。'],
        match: [
          { id: 'pt-qu-m1', img: 'pt-alarm.png', front: '我設好了鬧鐘，', options: ['卻還是睡過頭了。', '卻變成一顆蘋果。', '鬧鐘卻會飛。'], clue: '提示：設了鬧鐘，結果跟想的一樣嗎？', explain: '答案是「卻還是睡過頭了」：結果跟原本想的不一樣。' },
          { id: 'pt-qu-m2', img: 'pt-ant-strong.png', front: '螞蟻的身體很小，', options: ['力氣卻非常大。', '卻是一頭大象。', '卻會說英文。'], clue: '提示：身體小，力氣怎麼樣？', explain: '答案是「力氣卻非常大」：跟想的不一樣。' },
          { id: 'pt-qu-m3', img: 'pt-sick-exam.png', front: '他很努力的準備考試，', options: ['卻因為感冒沒辦法去考。', '卻變成了一本厚厚的書。', '考卷卻自己跳起舞來。'], clue: '提示：努力準備，結果發生了什麼想不到的事？', explain: '答案是「卻因為感冒沒辦法去考」：想不到的結果。' }
        ],
        conj: [
          { id: 'pt-qu-c1', full: '我找了好久，卻還是找不到鉛筆。', img: 'pt-lost-pencil.png', sentence: '我找了好久，＿還是找不到鉛筆。', options: ['……，卻……', '這是……也是……', '如果……就……'], clue: '提示：找了好久，結果跟想的不一樣。數數看有幾個空格。', explain: '答案是「……，卻……」：找了很久還是沒找到。' },
          { id: 'pt-qu-c2', full: '天空烏雲密布，卻一滴雨也沒下。', img: 'pt-cloudy.png', sentence: '天空烏雲密布，＿一滴雨也沒下。', options: ['……，卻……', '這是……也是……', '如果……就……'], clue: '提示：烏雲很多，結果跟想的不一樣。數數看有幾個空格。', explain: '答案是「……，卻……」：烏雲很多卻沒下雨。' },
          { id: 'pt-qu-c3', full: '這道菜看起來很普通，吃起來卻非常美味。', img: 'pt-tasty-dish.png', sentence: '這道菜看起來很普通，吃起來＿非常美味。', options: ['……，卻……', '這是……也是……', '如果……就……'], clue: '提示：看起來普通，吃起來跟想的不一樣。數數看有幾個空格。', explain: '答案是「……，卻……」：看起來普通，卻很好吃。' }
        ],
        half: [
          { id: 'pt-qu-h1', front: '我很早就到了車站，', clue: '提示：早到了車站，發生了什麼想不到的事？記得要說「卻」。', model: '公車卻已經開走了。' },
          { id: 'pt-qu-h2', front: '弟弟很想去游泳，', clue: '提示：想去游泳，結果怎麼了？記得要說「卻」。', model: '卻發現自己忘了帶泳衣。' }
        ],
        whole: [
          { id: 'pt-qu-w1', clue: '提示：先說一件事，再用「卻」說出想不到的結果。', model: '我很用心的做了卡片，卻不小心把它弄濕了。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說演講「就像」寫文章，都需要標點符號。',
          show: { sentence: '他的聲音像打雷一樣響亮。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '掌聲像大雨一樣落下來。', answer: true, clue: '提示：找找看，句子裡有沒有「像」？有沒有把掌聲比成別的東西？', explain: '是譬喻：把掌聲比成大雨。' },
            { id: 'rh-si-y2', sentence: '大家都在拍手。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把拍手比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['她的笑容像陽光一樣溫暖。', '她笑了。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「她的笑容像陽光一樣溫暖」是譬喻。' },
            { id: 'rh-si-p2', options: ['弟弟的臉紅得好像蘋果。', '弟弟的臉紅紅的。'], clue: '提示：找找看，哪一句有「好像」？它把臉比成什麼？', explain: '「弟弟的臉紅得好像蘋果」是譬喻。' },
            { id: 'rh-si-p3', options: ['人生就像一場長長的旅行。', '人生很長。', '我喜歡旅行。'], clue: '提示：哪一句有「像」？它把人生比成什麼？', explain: '「人生就像一場長長的旅行」是譬喻。' },
            { id: 'rh-si-p4', options: ['老師的話好像一盞明燈。', '老師在說話。', '教室裡有燈。'], clue: '提示：哪一句有「好像」？', explain: '「老師的話好像一盞明燈」是譬喻。' },
            { id: 'rh-si-p5', options: ['書本如同一位好朋友。', '我有很多書。', '書本放在桌上。', '我在看書。'], clue: '提示：哪一句有「如同」？', explain: '「書本如同一位好朋友」是譬喻。' },
            { id: 'rh-si-p6', options: ['湖面像一面大鏡子。', '湖水很清。', '湖邊有樹。', '我在湖邊散步。'], clue: '提示：哪一句有「像」？它把湖面比成什麼？', explain: '「湖面像一面大鏡子」是譬喻。' }
          ] },
        { key: 'parallel', name: '排比', meaning: '用三個以上樣子很像的句子連著說，讀起來很有力量。', example: '黃美廉連著寫下「我好可愛」、「我會畫畫」、「我會寫稿」，一句接一句說出自己的優點。',
          show: { sentence: '我會唱歌，我會跳舞，我會畫畫。', mark: ['我會唱歌', '我會跳舞', '我會畫畫'] },
          yesno: [
            { id: 'rh-pa-y1', sentence: '她很聰明，很勇敢，很善良。', answer: true, mark: ['很聰明', '很勇敢', '很善良'], clue: '提示：這句話有沒有三個樣子很像的句子連在一起？', explain: '是排比：三個「很＋怎麼樣」連著說。' },
            { id: 'rh-pa-y2', sentence: '她很聰明。', answer: false, clue: '提示：這句話有幾個樣子很像的句子？', explain: '不是排比：只有一句話，沒有三個樣子很像的句子。' }
          ],
          pick: [
            { id: 'rh-pa-p1', options: ['風在吹，雨在下，雷在響。', '外面下雨了。'], mark: ['風在吹', '雨在下', '雷在響'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「風在吹，雨在下，雷在響」是排比。' },
            { id: 'rh-pa-p2', options: ['我有爸爸，我有媽媽，我有好朋友。', '我有很多家人。'], mark: ['我有爸爸', '我有媽媽', '我有好朋友'], clue: '提示：哪一句有三個「我有……」？', explain: '「我有爸爸，我有媽媽，我有好朋友」是排比。' },
            { id: 'rh-pa-p3', options: ['天是藍的，草是綠的，花是紅的。', '草地上有花。', '天空很藍。'], mark: ['天是藍的', '草是綠的', '花是紅的'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「天是藍的，草是綠的，花是紅的」是排比。' },
            { id: 'rh-pa-p4', options: ['他看得遠，聽得清，想得多。', '他很聰明。', '他看得很遠。'], mark: ['看得遠', '聽得清', '想得多'], clue: '提示：哪一句有三個「……得……」？', explain: '「看得遠，聽得清，想得多」是排比。' },
            { id: 'rh-pa-p5', options: ['讀書讓我開心，運動讓我開心，畫畫讓我開心。', '我喜歡讀書。', '運動很好玩。', '我在畫畫。'], mark: ['讀書讓我開心', '運動讓我開心', '畫畫讓我開心'], clue: '提示：哪一句有三個「……讓我開心」？', explain: '這一句有三個「……讓我開心」，是排比。' },
            { id: 'rh-pa-p6', options: ['春天種花，夏天游泳，秋天賞月。', '我喜歡春天。', '夏天可以游泳。', '秋天很涼快。'], mark: ['春天種花', '夏天游泳', '秋天賞月'], clue: '提示：哪一句有三個「季節＋做什麼」？', explain: '「春天種花，夏天游泳，秋天賞月」是排比。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '月亮好像一艘彎彎的小船。', answer: '譬喻', clue: '提示：找找看，有沒有「好像」？把月亮比成什麼？', explain: '答案是「譬喻」：把月亮比成小船。' },
        { id: 'rh2', sentence: '她的歌聲像小鳥一樣好聽。', answer: '譬喻', clue: '提示：找找看，有沒有「像」？', explain: '答案是「譬喻」：把歌聲比成小鳥的叫聲。' },
        { id: 'rh3', sentence: '我愛讀書，我愛畫畫，我愛唱歌。', answer: '排比', mark: ['我愛讀書', '我愛畫畫', '我愛唱歌'], clue: '提示：有沒有三個「我愛……」連在一起？', explain: '答案是「排比」：三個樣子很像的句子。' },
        { id: 'rh4', sentence: '山很高，水很清，天很藍。', answer: '排比', mark: ['山很高', '水很清', '天很藍'], clue: '提示：有沒有三個樣子很像的句子連在一起？', explain: '答案是「排比」：三個「什麼＋很怎麼樣」連著說。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W01 = d; }
})(this);

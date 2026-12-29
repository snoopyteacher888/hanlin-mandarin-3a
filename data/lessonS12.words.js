/* 四下（康軒）第 12 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['孫悟空（我）、如來佛', '唐三藏、豬八戒', '玉皇大帝、嫦娥', '小青蛙、海龜'], paras: [3, 4], why: '故事裡說話的「我」是孫悟空，來收服他的是如來佛。' },
      { id: 'wh-shi', key: '事', options: ['孫悟空想逃出如來佛的手掌心，卻失敗了', '孫悟空去西天取經', '如來佛教孫悟空寫字', '孫悟空當上了國王'], paras: [4, 9], why: '孫悟空和如來佛打賭，以為飛到天邊，其實還在如來佛手上。' },
      { id: 'wh-time', key: '時', options: ['大鬧天宮的那一天', '中秋節晚上', '開學第一天', '下雪的冬天'], paras: [2, 2], why: '故事回想孫悟空大鬧東海、掀翻天宮的那一天。' },
      { id: 'wh-di', key: '地', options: ['天宮、如來佛的手掌心', '學校教室', '海邊沙灘', '動物園'], paras: [2, 6], why: '孫悟空在天宮大鬧，後來在如來佛的手掌心上飛。' },
      { id: 'wh-wu', key: '物', options: ['筋斗雲、金箍棒、五根大柱', '書包、鉛筆', '月亮、月餅', '火箭、太空船'], paras: [6, 6], why: '孫悟空站上筋斗雲、拿出金箍棒，飛到五根大柱前面。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['孫悟空寫的字，最後出現在哪裡？', '大柱子有幾根？手有幾根指頭？'], why: '字出現在如來佛的手指上，所以那五根大柱就是如來佛的五根手指。' },
      qj: { think: ['孫悟空說「你輸定了」，是什麼語氣？', '他是不是太看得起自己了？'], why: '孫悟空太驕傲，以為自己一定贏，小看了如來佛，最後才會失敗。' }
    },
    talkChoices: {
      k1: { good: ['我覺得孫悟空太驕傲了，小看了如來佛，所以才會輸。', '他太急著想贏，沒有仔細看清楚大柱子是什麼。'], bad: ['孫悟空翻了大跟斗，飛到很遠的五根柱子那裡。', '我覺得孫悟空很厲害，因為他會七十二變和翻跟斗。'], why: '題目問他為什麼會輸。「飛到很遠的五根柱子那裡」只說經過；「很厲害」說的不是輸的原因。' },
      k2: { good: ['我想飛去北極，因為我想看極光和北極熊。', '我想飛去外婆家，因為我很想念她。'], bad: ['有了筋斗雲，我就能飛得又高又快，好神氣。', '我喜歡看白雲，因為它的形狀會變。'], why: '題目問想飛去哪裡、為什麼。「好神氣」沒有說地方；「看白雲」沒有說要飛去哪裡。' }
    },
    hanzi: [
      { id: 'h-乖', combo: { type: '會意字', pict: '像中間一根直線，兩邊分開背對背的樣子，本來是不合的意思，後來借來說小孩聽話。' }, char: '乖', zhuyin: 'ㄍㄨㄞ', radical: '丿', strokes: 8, words: ['乖乖', '乖巧'], say: '乖，乖巧的乖', cloze: '＿巧', img: 'obedient.png', options: ['乖', '乘', '垂', '北'], clue: '這個字中間是一豎，兩邊像「北」字分開，上面有一撇。', explain: '答案是「乖」；「乘」的下面像「木」，「垂」的下面是「土」，「北」的上面沒有一撇。', parts: ['千', '北'], story: '上面像「千」，中間夾著像「北」的兩邊。很聽話、不吵不鬧，就是「乖」。', sentence: '妹妹又乖巧又可愛。' },
      { id: 'h-筋', combo: { layout: 'tb', parts: [['⺮', 'm', '竹子'], ['肋', 'm', '力氣']] }, char: '筋', zhuyin: 'ㄐㄧㄣ', radical: '竹', strokes: 12, words: ['筋斗雲', '橡皮筋'], say: '筋，橡皮筋的筋', cloze: '橡皮＿', img: 'cw-rubber-band.png', options: ['筋', '節', '箭', '肋'], clue: '這個字的上面是竹字頭，下面是「肋」。', explain: '答案是「筋」；「節」的下面是「即」，「箭」的下面是「前」，「肋」的上面沒有竹字頭。', parts: ['⺮', '肋'], story: '上面是竹字頭，下面有「月」（肉）和「力」。身體裡像竹子紋路一樣、讓人有力氣的東西，就是「筋」。', sentence: '我用橡皮筋把頭髮綁起來。', build: { layout: 'tb', show: ['？', '肋'], answer: '⺮', options: ['⺮', '艹', '雨', '宀'], clue: '想一想：像竹子一樣有一條條紋路，上面放什麼部首？' } },
      { id: 'h-斗', combo: { type: '象形字', pict: '像一把有長長手把的大勺子，古時候用來量米。' }, char: '斗', zhuyin: 'ㄉㄡˇ', radical: '斗', strokes: 4, words: ['筋斗雲', '北斗七星'], say: '斗，北斗七星的斗', cloze: '北＿七星', img: 'magic-cloud.png', options: ['斗', '抖', '料', '斜'], clue: '這個字只有四畫，左邊兩點，右邊一橫一豎。', explain: '答案是「斗」；「抖」的左邊是提手旁，「料」的左邊是「米」，「斜」的左邊是「余」。', parts: ['丶', '十'], story: '像一把長柄大勺子。天上有七顆星排成勺子的樣子，叫「北斗七星」。', sentence: '夜空中可以看到北斗七星。' },
      { id: 'h-箍', combo: { type: '形聲字', pict: '上面是竹字頭，下面是「抓」。古時候用竹片圍成一圈，把木桶綁緊，就是「箍」。' }, char: '箍', zhuyin: 'ㄍㄨ', radical: '竹', strokes: 14, words: ['金箍棒', '鐵箍'], say: '箍，鐵箍的箍', cloze: '鐵＿', img: 'magic-staff.png', options: ['箍', '孤', '菇', '姑'], clue: '這個字的上面是竹字頭，下面是「抓」。', explain: '答案是「箍」；「孤」的左邊是子字旁，「菇」的上面是草字頭，「姑」的左邊是女字旁。', parts: ['⺮', '抓'], story: '上面是竹字頭，下面是「抓」。用一圈東西緊緊圍住，就是「箍」。', sentence: '木桶外面有一圈鐵箍。' },
      { id: 'h-喚', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['奐', 's', '']] }, char: '喚', zhuyin: 'ㄏㄨㄢˋ', radical: '口', strokes: 12, words: ['呼風喚雨', '呼喚'], say: '喚，呼喚的喚', cloze: '呼＿', img: 'command-weather.png', options: ['喚', '換', '煥', '渙'], clue: '這個字的左邊是口字旁，右邊是「奐」。', explain: '答案是「喚」；「換」的左邊是提手旁，「煥」的左邊是火字旁，「渙」的左邊是三點水。', parts: ['口', '奐'], story: '左邊是口字旁，右邊的「奐」念起來有點像這個字。張開嘴巴叫人過來，就是「喚」。', sentence: '媽媽在門口呼喚我回家吃飯。', build: { layout: 'lr', show: ['？', '奐'], answer: '口', options: ['口', '扌', '火', '氵'], clue: '想一想：大聲叫人要張開嘴，左邊放什麼部首？' } },
      { id: 'h-掀', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['欣', 's', '']] }, char: '掀', zhuyin: 'ㄒㄧㄢ', radical: '手', strokes: 11, words: ['掀翻', '掀開'], say: '掀，掀開的掀', cloze: '＿開', img: 'overturn.png', options: ['掀', '欣', '析', '抓'], clue: '這個字的左邊是提手旁，右邊是「欣」。', explain: '答案是「掀」；「欣」的左邊沒有東西，「析」的左邊是木字旁，「抓」的右邊是「爪」。', parts: ['扌', '欣'], story: '左邊是提手旁，右邊的「欣」念起來像這個字。用手把蓋著的東西往上翻開，就是「掀」。', sentence: '我掀開鍋蓋，香味飄了出來。', build: { layout: 'lr', show: ['？', '欣'], answer: '扌', options: ['扌', '氵', '木', '口'], clue: '想一想：用手把蓋子翻開，左邊放什麼部首？' } },
      { id: 'h-修', combo: { type: '形聲字', pict: '左邊是人字旁，右邊的「攸」念起來有點像這個字，下面的三撇像刷子刷過的痕跡。把東西弄整齊、弄好，就是「修」。' }, char: '修', zhuyin: 'ㄒㄧㄡ', radical: '人', strokes: 10, words: ['修行', '修理'], say: '修，修理的修', cloze: '＿理', img: 'practice-virtue.png', options: ['修', '條', '悠', '候'], clue: '這個字的左邊是人字旁，右下角有三撇。', explain: '答案是「修」；「條」的下面是「木」，「悠」的下面是「心」，「候」的右邊是「侯」的樣子。', parts: ['亻', '攸', '彡'], story: '左邊是人字旁，右下有三撇。把壞掉的東西弄好叫「修理」，把自己的壞習慣改好叫「修行」。', sentence: '爸爸在修理腳踏車。' },
      { id: 'h-咒', combo: { layout: 'tb', parts: [['吅', 'm', '兩張嘴'], ['几', 's', '']] }, char: '咒', zhuyin: 'ㄓㄡˋ', radical: '口', strokes: 8, words: ['咒語', '魔咒'], say: '咒，魔咒的咒', cloze: '魔＿', img: 'spell.png', options: ['咒', '哭', '器', '單'], clue: '這個字的上面是兩個「口」，下面是「几」。', explain: '答案是「咒」；「哭」的下面是「犬」，「器」有四個「口」，「單」的下面是「早」的樣子。', parts: ['吅', '几'], story: '上面兩個口，一直唸唸有詞。施法術時唸的話，就是「咒」。', sentence: '巫婆對王子下了魔咒。' },
      { id: 'h-橘', combo: { layout: 'lr', parts: [['木', 'm', '樹木'], ['矞', 's', '']] }, char: '橘', zhuyin: 'ㄐㄩˊ', radical: '木', strokes: 16, words: ['淡橘色', '橘子'], say: '橘，橘子的橘', cloze: '＿子', img: 'light-orange.png', options: ['橘', '橋', '樁', '喬'], clue: '這個字的左邊是木字旁，右邊是「矞」。', explain: '答案是「橘」；「橋」的右邊是「喬」，「樁」的右邊是「舂」，「喬」的左邊沒有木字旁。', parts: ['木', '矞'], story: '左邊是木字旁，右邊念起來有點像這個字。長在樹上、酸酸甜甜的水果，就是「橘子」。', sentence: '冬天我最愛吃橘子。', build: { layout: 'lr', show: ['？', '矞'], answer: '木', options: ['木', '禾', '扌', '火'], clue: '想一想：這種水果長在樹上，左邊放什麼部首？' } },
      { id: 'h-擋', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['當', 's', '']] }, char: '擋', zhuyin: 'ㄉㄤˇ', radical: '手', strokes: 16, words: ['擋', '阻擋'], say: '擋，阻擋的擋', cloze: '阻＿', img: 'block.png', options: ['擋', '當', '檔', '噹'], clue: '這個字的左邊是提手旁，右邊是「當」。', explain: '答案是「擋」；「當」的左邊沒有東西，「檔」的左邊是木字旁，「噹」的左邊是口字旁。', parts: ['扌', '當'], story: '左邊是提手旁，右邊的「當」念起來像這個字。伸出手攔住，不讓過去，就是「擋」。', sentence: '大石頭阻擋了去路。', build: { layout: 'lr', show: ['？', '當'], answer: '扌', options: ['扌', '木', '口', '亻'], clue: '想一想：伸手攔住別人，左邊放什麼部首？' } },
      { id: 'h-掏', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['匋', 's', '']] }, char: '掏', zhuyin: 'ㄊㄠ', radical: '手', strokes: 11, words: ['掏出', '掏錢'], say: '掏，掏錢的掏', cloze: '＿錢', img: 'pull-out.png', options: ['掏', '淘', '陶', '萄'], clue: '這個字的左邊是提手旁，右邊是「匋」。', explain: '答案是「掏」；「淘」的左邊是三點水，「陶」的左邊是耳朵旁，「萄」的上面是草字頭。', parts: ['扌', '匋'], story: '左邊是提手旁，右邊念起來有點像這個字。把手伸進口袋或洞裡拿東西，就是「掏」。', sentence: '爸爸從口袋掏錢買冰淇淋。', build: { layout: 'lr', show: ['？', '匋'], answer: '扌', options: ['扌', '氵', '阝', '艹'], clue: '想一想：伸手到口袋裡拿，左邊放什麼部首？' } },
      { id: 'h-齊', combo: { type: '象形字', pict: '像田裡一排長得一樣高的禾苗，表示整整齊齊。' }, char: '齊', zhuyin: 'ㄑㄧˊ', radical: '齊', strokes: 14, words: ['齊天大聖', '整齊'], say: '齊，整齊的齊', cloze: '整＿', img: 'great-sage.png', options: ['齊', '齋', '濟', '擠'], clue: '這個字上面像「文」，下面有一撇一豎和兩橫。', explain: '答案是「齊」；「齋」的下面是「示」，「濟」的左邊是三點水，「擠」的左邊是提手旁。', parts: ['亠', '刀', '二'], story: '像一排長得一樣高的禾苗。排得一樣高、一樣整，就是「齊」。', sentence: '書架上的書排得很整齊。' },
      { id: 'h-聖', combo: { type: '會意字', pict: '上面左邊是耳朵，右邊是嘴巴，下面是「王」。聽得清楚、說得明白，很有智慧的人，就是「聖」。' }, char: '聖', zhuyin: 'ㄕㄥˋ', radical: '耳', strokes: 13, words: ['齊天大聖', '聖誕節'], say: '聖，聖誕節的聖', cloze: '＿誕節', img: 'cw-christmas.png', options: ['聖', '聲', '程', '聽'], clue: '這個字的上面是「耳」和「口」，下面是「王」。', explain: '答案是「聖」；「聲」的下面是「耳」，「程」的左邊是禾字旁，「聽」的右邊是「德」的樣子。', parts: ['耳', '口', '王'], story: '上面是耳朵和嘴巴，下面是「王」。很有智慧、受人尊敬的人叫「聖人」。', sentence: '聖誕節時，我們一起布置聖誕樹。' },
      { id: 'h-砰', combo: { layout: 'lr', parts: [['石', 'm', '石頭'], ['平', 's', '']] }, char: '砰', zhuyin: 'ㄆㄥ', radical: '石', strokes: 10, words: ['砰', '砰然'], say: '砰，砰然的砰', cloze: '＿然', img: 'bang.png', options: ['砰', '坪', '評', '抨'], clue: '這個字的左邊是石字旁，右邊是「平」。', explain: '答案是「砰」；「坪」的左邊是土字旁，「評」的左邊是言字旁，「抨」的左邊是提手旁。', parts: ['石', '平'], story: '左邊是石字旁，右邊的「平」念起來有點像這個字。大石頭掉下來的聲音，就是「砰」。', sentence: '門砰然一聲關上了。', build: { layout: 'lr', show: ['？', '平'], answer: '石', options: ['石', '土', '言', '扌'], clue: '想一想：重重的東西撞擊的聲音，左邊放什麼部首？' } },
      { id: 'h-壓', combo: { layout: 'tb', parts: [['厭', 's', ''], ['土', 'm', '泥土']] }, char: '壓', zhuyin: 'ㄧㄚ', radical: '土', strokes: 17, words: ['壓住', '壓力'], say: '壓，壓力的壓', cloze: '＿力', img: 'pinned.png', options: ['壓', '厭', '歷', '曆'], clue: '這個字的上面是「厭」，下面是「土」。', explain: '答案是「壓」；「厭」的下面沒有東西，「歷」的下面是「止」，「曆」的下面是「日」。', parts: ['厭', '土'], story: '下面是土，上面的「厭」念起來有點像這個字。重重的東西從上面往下蓋，就是「壓」。', sentence: '考試前，哥哥覺得壓力很大。', build: { layout: 'tb', show: ['厭', '？'], answer: '土', options: ['土', '心', '日', '石'], clue: '想一想：重重的泥沙從上往下蓋，下面放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-乖乖', cloze: true, clozeOptions: ['乖乖', '吵吵', '亂亂', '跳跳'], word: '乖乖', meaning: '聽話、安安分分的。', example: '小狗＿＿的坐在門口等主人。', img: 'obedient.png', options: ['乖乖', '咒語', '開溜', '苗頭'] },
      { id: 'v-筋斗雲', cloze: true, clozeOptions: ['筋斗雲', '腳踏車', '公車', '熱氣球'], word: '筋斗雲', meaning: '孫悟空坐著、能飛十萬八千里的法寶。', example: '孫悟空跳上＿＿＿，一下子就飛走了。', img: 'magic-cloud.png', options: ['筋斗雲', '掀翻', '砰', '修行'] },
      { id: 'v-金箍棒', cloze: true, clozeOptions: ['金箍棒', '鉛筆', '雨傘', '湯匙'], word: '金箍棒', meaning: '孫悟空的兵器，可以變大變小。', example: '孫悟空拿出＿＿＿，把妖怪打跑了。', img: 'magic-staff.png', options: ['金箍棒', '淡橘色', '收服', '乖乖'] },
      { id: 'v-形影不離', cloze: true, clozeOptions: ['形影不離', '互不認識', '各走各的', '很少見面'], word: '形影不離', meaning: '總是在一起，從來沒分開過。', example: '她們兩個是好朋友，每天都＿＿＿＿。', img: 'inseparable.png', options: ['形影不離', '壓住', '擋', '洋洋得意'] },
      { id: 'v-呼風喚雨', cloze: true, clozeOptions: ['呼風喚雨', '手忙腳亂', '膽小如鼠', '一事無成'], word: '呼風喚雨', meaning: '本領很大，能操控天氣。', example: '故事裡的龍王會＿＿＿＿。', img: 'command-weather.png', options: ['呼風喚雨', '掏出', '苗頭', '金箍棒'] },
      { id: 'v-曾幾何時', cloze: true, clozeOptions: ['曾幾何時', '很久以後', '永遠不會', '明天早上'], word: '曾幾何時', meaning: '沒過多久，不知不覺之間。', example: '＿＿＿＿，小樹苗已經長成大樹了。', img: 'before-long.png', options: ['曾幾何時', '開溜', '咒語', '形影不離'] },
      { id: 'v-掀翻', cloze: true, clozeOptions: ['掀翻', '擺好', '扶正', '收好'], word: '掀翻', meaning: '用力把東西整個弄倒過來。', example: '大風把小船＿＿了。', img: 'overturn.png', options: ['掀翻', '齊天大聖', '乖乖', '砰'] },
      { id: 'v-落花流水', cloze: true, clozeOptions: ['落花流水', '平分秋色', '旗鼓相當', '不分上下'], word: '落花流水', meaning: '比喻被打得慘敗。', example: '我們這隊把對手打得＿＿＿＿。', img: 'crushing-defeat.png', options: ['落花流水', '收服', '淡橘色', '掏出'] },
      { id: 'v-洋洋得意', cloze: true, clozeOptions: ['洋洋得意', '垂頭喪氣', '難過傷心', '害羞臉紅'], word: '洋洋得意', meaning: '非常驕傲、滿足的樣子。', example: '他拿到第一名，＿＿＿＿的走上臺。', img: 'smug-monkey.png', options: ['洋洋得意', '擋', '修行', '筋斗雲'] },
      { id: 'v-收服', cloze: true, clozeOptions: ['收服', '幫忙', '送走', '放走'], word: '收服', meaning: '打敗對方，讓他乖乖聽話。', example: '勇士終於＿＿了那隻惡龍。', img: 'subdue.png', options: ['收服', '苗頭', '曾幾何時', '壓住'] },
      { id: 'v-修行', cloze: true, clozeOptions: ['修行', '偷懶', '吵架', '玩耍'], word: '修行', meaning: '用心學習道理，改正自己的壞習慣。', example: '老和尚在山上＿＿了很多年。', img: 'practice-virtue.png', options: ['修行', '掀翻', '開溜', '金箍棒'] },
      { id: 'v-咒語', cloze: true, clozeOptions: ['咒語', '歌曲', '笑話', '數字'], word: '咒語', meaning: '施法術時唸的神祕句子。', example: '魔法師唸了一段＿＿，青蛙變成了王子。', img: 'spell.png', options: ['咒語', '落花流水', '乖乖', '擋'] },
      { id: 'v-淡橘色', cloze: true, clozeOptions: ['淡橘色', '深藍色', '黑色', '深綠色'], word: '淡橘色', meaning: '像柑子皮那樣淺淺的黃紅。', example: '傍晚的天空變成了＿＿＿。', img: 'light-orange.png', options: ['淡橘色', '呼風喚雨', '砰', '收服'] },
      { id: 'v-擋', cloze: true, clozeOptions: ['擋', '讓', '推', '請'], word: '擋', meaning: '遮住、攔住，不讓過去。', example: '一棵倒下的大樹＿住了道路。', img: 'block.png', options: ['擋', '洋洋得意', '修行', '咒語'] },
      { id: 'v-掏出', cloze: true, clozeOptions: ['掏出', '放進', '藏好', '收起'], word: '掏出', meaning: '把手伸進口袋或洞裡拿東西。', example: '他從口袋裡＿＿一張小紙條。', img: 'pull-out.png', options: ['掏出', '形影不離', '筋斗雲', '苗頭'] },
      { id: 'v-齊天大聖', cloze: true, clozeOptions: ['齊天大聖', '玉皇大帝', '如來佛', '土地公'], word: '齊天大聖', meaning: '孫悟空替自己取的稱號，表示本領很高強。', example: '孫悟空自稱是＿＿＿＿。', img: 'great-sage.png', options: ['齊天大聖', '開溜', '掀翻', '乖乖'] },
      { id: 'v-苗頭', cloze: true, clozeOptions: ['苗頭', '月亮', '石頭', '饅頭'], word: '苗頭', meaning: '事情剛開始露出的跡象。', example: '他看＿＿不對，趕快閉上嘴巴。', img: 'sign.png', options: ['苗頭', '曾幾何時', '淡橘色', '壓住'] },
      { id: 'v-開溜', cloze: true, clozeOptions: ['開溜', '留下', '等待', '坐好'], word: '開溜', meaning: '偷偷的跑走。', example: '弟弟不想洗碗，想趁機＿＿。', img: 'sneak-away.png', options: ['開溜', '收服', '金箍棒', '擋'] },
      { id: 'v-砰', cloze: true, clozeOptions: ['砰', '喵', '嘩', '咕'], word: '砰', meaning: '東西撞擊或落下的聲音。', example: '「＿！」氣球破掉了。', img: 'bang.png', options: ['砰', '落花流水', '掏出', '修行'] },
      { id: 'v-壓住', cloze: true, clozeOptions: ['壓住', '拿走', '舉起', '丟掉'], word: '壓住', meaning: '用重物從上面蓋著，讓東西不能動。', example: '我用石頭＿＿野餐墊，不讓風吹走。', img: 'pinned.png', options: ['壓住', '呼風喚雨', '咒語', '洋洋得意'] }
    ],
    charwords: [
      { id: 'cw-乖', char: '乖', img: 'cw-good-girl.png', charMeaning: '聽話。', word: '乖巧', meaning: '聽話又懂事，惹人喜愛。', example: '這隻小貓很＿＿，不亂抓東西。', options: ['乖巧', '掀開', '橘子', '整齊'] },
      { id: 'cw-筋', char: '筋', img: 'cw-rubber-band.png', charMeaning: '有彈性、能拉長的東西。', word: '橡皮筋', meaning: '有彈性、可以綁東西的圈圈。', example: '用＿＿＿把鉛筆綁在一起。', options: ['橡皮筋', '聖誕節', '北斗七星', '修理'] },
      { id: 'cw-斗', char: '斗', img: 'cw-big-dipper.png', charMeaning: '像勺子的形狀。', word: '北斗七星', meaning: '天上七顆排成勺子樣子的星星。', example: '爸爸教我找＿＿＿＿。', options: ['北斗七星', '橡皮筋', '聖誕節', '鐵箍'] },
      { id: 'cw-箍', char: '箍', img: 'cw-barrel.png', charMeaning: '圍成一圈綁緊。', word: '鐵箍', meaning: '用鐵做成、圍在東西外面綁緊的圈。', example: '舊木桶上有好幾圈＿＿。', options: ['鐵箍', '呼喚', '魔咒', '壓力'] },
      { id: 'cw-喚', char: '喚', img: 'cw-calling.png', charMeaning: '叫人過來。', word: '呼喚', meaning: '大聲叫人。', example: '我聽到奶奶在遠處＿＿我。', options: ['呼喚', '鐵箍', '阻擋', '乖巧'] },
      { id: 'cw-掀', char: '掀', img: 'cw-open-pot.png', charMeaning: '往上翻開。', word: '掀開', meaning: '把蓋著的東西往上打開。', example: '他＿＿棉被，跳下床。', options: ['掀開', '掏錢', '整齊', '砰然'] },
      { id: 'cw-修', char: '修', img: 'cw-fix-bike.png', charMeaning: '把壞的弄好。', word: '修理', meaning: '把壞掉的東西弄好。', example: '電視壞了，要請人來＿＿。', options: ['修理', '呼喚', '橘子', '壓力'] },
      { id: 'cw-咒', char: '咒', img: 'cw-witch.png', charMeaning: '施法術的話。', word: '魔咒', meaning: '有魔力、讓人變樣的咒語。', example: '公主中了＿＿，睡了一百年。', options: ['魔咒', '修理', '掀開', '阻擋'] },
      { id: 'cw-橘', char: '橘', img: 'cw-tangerine.png', charMeaning: '一種水果。', word: '橘子', meaning: '酸酸甜甜、皮是黃紅色的水果。', example: '我剝了一顆＿＿給弟弟。', options: ['橘子', '魔咒', '掏錢', '乖巧'] },
      { id: 'cw-擋', char: '擋', img: 'cw-goalkeeper.png', charMeaning: '攔住。', word: '阻擋', meaning: '攔住不讓前進。', example: '守門員用力＿＿射過來的球。', options: ['阻擋', '橘子', '鐵箍', '聖誕節'] },
      { id: 'cw-掏', char: '掏', img: 'cw-pay.png', charMeaning: '伸手拿出來。', word: '掏錢', meaning: '從口袋拿錢出來付。', example: '媽媽＿＿買了兩張車票。', options: ['掏錢', '阻擋', '修理', '砰然'] },
      { id: 'cw-齊', char: '齊', img: 'cw-neat-shoes.png', charMeaning: '一樣高、排得很整。', word: '整齊', meaning: '排得有次序，不亂。', example: '門口的鞋子擺得很＿＿。', options: ['整齊', '掏錢', '呼喚', '魔咒'] },
      { id: 'cw-聖', char: '聖', img: 'cw-christmas.png', charMeaning: '神聖的。', word: '聖誕節', meaning: '每年十二月二十五日的節日。', example: '＿＿＿時，我收到了禮物。', options: ['聖誕節', '北斗七星', '橡皮筋', '鐵箍'] },
      { id: 'cw-砰', char: '砰', img: 'cw-door-slam.png', charMeaning: '撞擊的聲音。', word: '砰然', meaning: '突然發出很大的撞擊聲。', example: '書架上的書＿＿掉了下來。', options: ['砰然', '整齊', '掀開', '橘子'] },
      { id: 'cw-壓', char: '壓', img: 'cw-stress.png', charMeaning: '從上面往下的力量。', word: '壓力', meaning: '讓人緊張、喘不過氣的感覺。', example: '比賽前，大家都覺得很有＿＿。', options: ['壓力', '砰然', '乖巧', '修理'] }
    ],
    idioms: [
      { id: 'i-才高八斗', situationImg: 'id-talented.png',
        anim: {
          fix: { a: { book: ['📚', 56, 74, 11], k1: ['👧', 14, 62, 12], k2: ['👦', 78, 62, 12] }, s: { 3: [['in', 'k1'], ['in', 'k2'], ['jump', 'k1'], ['jump', 'k2'], ['jump', 'kid']] } },
          bg: 'desk', a: { kid: ['🧑', 35, 60, 15], book: ['📜', 62, 60, 13], star: ['🌟', 62, 30, 12] },
          s: [['他從小就愛讀書。', [['in', 'kid'], ['pop', 'book']]],
            ['不管寫詩還是寫文章，都又快又好。', [['bob', 'kid'], ['spin', 'book']]],
            ['大家都稱讚他很有才華。', [['pop', 'star'], ['jump', 'kid']]]] },
        idiom: '才高八斗', char: '斗', meaning: '形容一個人非常有學問、很有才華。', example: '這位作家才高八斗，寫了很多好書。', situation: '他從小愛讀書，寫詩寫文章都又快又好，大家都稱讚他。',
        fill: { options: ['那位詩人＿＿＿＿，一下子就寫出一首好詩。', '他一個字也不認得，不能說是＿＿＿＿。'], clue: '提示：哪一句是說很有學問、很有才華？', explain: '第一句用得對：一下子就寫出好詩。第二句一個字也不認得，正好相反。' } },
      { id: 'i-千呼萬喚', situationImg: 'id-many-calls.png',
        anim: { bg: 'home', a: { mom: ['👩', 30, 60, 15], kid: ['🧒', 70, 60, 14], door: ['🚪', 80, 55, 16] },
          s: [['媽媽叫弟弟出來吃飯。', [['in', 'mom'], ['pop', 'door']]],
            ['叫了一次又一次，他都不出來。', [['bob', 'mom'], ['shake', 'mom']]],
            ['過了好久，弟弟才慢慢走出房間。', [['in', 'kid']]]] },
        idiom: '千呼萬喚', char: '喚', meaning: '叫了很多很多次，形容催了很久才出來。', example: '經過千呼萬喚，新的遊樂園終於開幕了。', situation: '媽媽叫弟弟吃飯叫了一次又一次，過了好久他才出來。',
        fill: { options: ['在大家＿＿＿＿之下，那位歌手終於出來表演了。', '老師只叫了一聲，他就馬上跑過來，不用＿＿＿＿。'], clue: '提示：哪一句是說叫了很多次才出來？', explain: '第一句用得對：大家叫了很久，歌手才出來。第二句叫一聲就來，正好相反。' } },
      { id: 'i-年久失修', situationImg: 'id-old-house.png',
        anim: { bg: 'farm', a: { house: ['🏚️', 45, 55, 20], kid: ['🧒', 75, 62, 13] },
          s: [['村子裡有一間很老的房子。', [['pop', 'house']]],
            ['很多年都沒有人整理。', [['shake', 'house']]],
            ['屋頂破了洞，牆壁也裂開了。', [['wig', 'house'], ['in', 'kid'], ['bow', 'kid']]]] },
        idiom: '年久失修', char: '修', meaning: '經過很多年，都沒有修理，變得破舊。', example: '這座橋年久失修，已經不能走了。', situation: '村子裡的老房子很多年沒人整理，屋頂破洞，牆也裂了。',
        fill: { options: ['這棟老房子＿＿＿＿，下雨天會漏水。', '這座新蓋的公園乾淨又漂亮，一點也不＿＿＿＿。'], clue: '提示：哪一句是說很多年沒修理、變得破舊？', explain: '第一句用得對：老房子沒修理，會漏水。第二句是新蓋的，正好相反。' } },
      { id: 'i-螳臂擋車', situationImg: 'id-mantis-car.png',
        anim: { bg: 'park', a: { bug: ['🦗', 35, 66, 12], car: ['🚗', 85, 62, 16] },
          s: [['一隻小螳螂站在路中間。', [['pop', 'bug']]],
            ['牠舉起前腳，想擋住開過來的車子。', [['in', 'car'], ['mv', 'car', 50, 62], ['shake', 'bug']]],
            ['可是牠那麼小，根本擋不住。', [['fall', 'bug']]]] },
        idiom: '螳臂擋車', char: '擋', meaning: '螳螂舉起前腳想擋住車子，比喻不知道自己的力量太小。', example: '一個人想打敗整個軍隊，簡直是螳臂擋車。', situation: '一隻小螳螂舉起前腳，想擋住開過來的車子，根本擋不住。',
        fill: { options: ['小貓想趕走大狗，真是＿＿＿＿。', '大家一起合作，終於搬動了大石頭，這不是＿＿＿＿。'], clue: '提示：哪一句是說力量太小，卻想擋住很強的東西？', explain: '第一句用得對：小貓力量太小，趕不走大狗。第二句大家合作成功了，不能用。' } },
      { id: 'i-並駕齊驅', situationImg: 'id-side-by-side.png',
        anim: {
          fix: { a: { h1: ['🐎', 20, 54, 17], h2: ['🐎', 16, 78, 17] }, s: { 2: [['mv', 'h1', [66, 54, 1200]], ['mv', 'h2', [62, 78, 1200]]] } },
          bg: 'park', a: { h1: ['🏇', 20, 50, 14], h2: ['🏇', 20, 70, 14], flag: ['🏁', 85, 60, 13] },
          s: [['兩匹馬在賽道上比賽。', [['in', 'h1'], ['in', 'h2'], ['pop', 'flag']]],
            ['牠們一起往前跑，誰也沒落後。', [['mv', 'h1', 70, 50], ['mv', 'h2', 70, 70]]],
            ['一起衝過了終點。', [['jump', 'h1'], ['jump', 'h2']]]] },
        idiom: '並駕齊驅', char: '齊', meaning: '並排一起前進，比喻彼此實力差不多。', example: '這兩位選手實力並駕齊驅，比賽非常精采。', situation: '兩匹馬一起往前跑，誰也沒落後，一起衝過終點。',
        fill: { options: ['兩個班的成績＿＿＿＿，不分上下。', '他遠遠落後別人，跟大家沒辦法＿＿＿＿。'], clue: '提示：哪一句是說實力差不多？', explain: '第一句用得對：兩班成績差不多。第二句遠遠落後，正好相反。' } },
      { id: 'i-泰山壓卵', situationImg: 'id-mountain-egg.png',
        anim: { bg: 'farm', a: { mt: ['⛰️', 50, 25, 18], egg: ['🥚', 50, 68, 11] },
          s: [['地上放著一顆小小的雞蛋。', [['pop', 'egg']]],
            ['一座大山從上面壓下來。', [['in', 'mt'], ['mv', 'mt', 50, 55]]],
            ['雞蛋一下子就被壓碎了。', [['out', 'egg']]]] },
        idiom: '泰山壓卵', char: '壓', meaning: '用大山去壓雞蛋，比喻力量相差很大，強的一方很容易就贏。', example: '職業球隊對上小學生球隊，簡直是泰山壓卵。', situation: '一座大山從上面壓下來，小小的雞蛋一下子就被壓碎了。',
        fill: { options: ['大人和小朋友比力氣，就像＿＿＿＿。', '兩隊實力差不多，比賽很激烈，不是＿＿＿＿。'], clue: '提示：哪一句是說力量相差很大？', explain: '第一句用得對：大人力氣比小朋友大很多。第二句實力差不多，不能用。' } }
    ],
    fix: [
      { id: 'fx-乖', char: '乖', wrong: '乘', sentence: '小狗很乖，從不亂叫。', options: ['乖', '乘', '垂'], clue: '這裡是說聽話，想一想，哪一個字的兩邊像「北」？', explain: '要改成「乖」。聽話是「乖」；「乘」是乘法的乘。' },
      { id: 'fx-筋', char: '筋', wrong: '節', sentence: '運動前要先拉拉筋。', options: ['筋', '節', '箭'], clue: '這裡是說身體裡讓人有力氣的東西，想一想，哪一個字的下面是「肋」？', explain: '要改成「筋」。拉一拉身體是「拉筋」；「節」是節日的節。' },
      { id: 'fx-斗', char: '斗', wrong: '抖', sentence: '他在草地上翻了一個筋斗。', options: ['斗', '抖', '料'], clue: '這裡是說翻身的動作，想一想，哪一個字的左邊沒有部首？', explain: '要改成「斗」。翻身的動作是「筋斗」；「抖」是發抖的抖。' },
      { id: 'fx-箍', char: '箍', wrong: '菇', sentence: '工人用鐵箍把木桶綁緊。', options: ['箍', '菇', '孤'], clue: '這裡是說圍成一圈綁緊，想一想，哪一個字的上面是竹字頭？', explain: '要改成「箍」。圍成一圈綁緊是「箍」；「菇」是香菇的菇。' },
      { id: 'fx-喚', char: '喚', wrong: '換', sentence: '鬧鐘一響，就喚醒了我。', options: ['喚', '換', '煥'], clue: '這裡是說把人叫醒，想一想，哪一個字的左邊是口字旁？', explain: '要改成「喚」。把人叫醒是「喚醒」；「換」是交換的換。' },
      { id: 'fx-掀', char: '掀', wrong: '欣', sentence: '風把桌布掀了起來。', options: ['掀', '欣', '析'], clue: '這裡是說往上翻開，想一想，哪一個字的左邊是提手旁？', explain: '要改成「掀」。往上翻開是「掀」；「欣」是欣賞的欣。' },
      { id: 'fx-修', char: '修', wrong: '條', sentence: '工人正在修馬路。', options: ['修', '條', '悠'], clue: '這裡是說把壞的弄好，想一想，哪一個字的右下角有三撇？', explain: '要改成「修」。把壞的弄好是「修」；「條」是一條魚的條。' },
      { id: 'fx-咒', char: '咒', wrong: '哭', sentence: '巫師唸起了奇怪的咒語。', options: ['咒', '哭', '器'], clue: '這裡是說施法術的話，想一想，哪一個字的下面是「几」？', explain: '要改成「咒」。施法術的話是「咒語」；「哭」是哭泣的哭。' },
      { id: 'fx-橘', char: '橘', wrong: '橋', sentence: '桌上有一盤又大又甜的橘子。', options: ['橘', '橋', '喬'], clue: '這裡是說一種水果，想一想，哪一個字的右邊是「矞」？', explain: '要改成「橘」。一種水果是「橘子」；「橋」是橋梁的橋。' },
      { id: 'fx-擋', char: '擋', wrong: '檔', sentence: '他舉起手擋住刺眼的陽光。', options: ['擋', '檔', '當'], clue: '這裡是說遮住，想一想，哪一個字的左邊是提手旁？', explain: '要改成「擋」。遮住是「擋」；「檔」是檔案的檔。' },
      { id: 'fx-掏', char: '掏', wrong: '淘', sentence: '他從書包裡掏出一顆糖。', options: ['掏', '淘', '陶'], clue: '這裡是說伸手拿出來，想一想，哪一個字的左邊是提手旁？', explain: '要改成「掏」。伸手拿出來是「掏」；「淘」是淘氣的淘。' },
      { id: 'fx-齊', char: '齊', wrong: '擠', sentence: '同學們排隊排得很整齊。', options: ['齊', '擠', '濟'], clue: '這裡是說排得不亂，想一想，哪一個字的左邊沒有部首？', explain: '要改成「齊」。排得不亂是「整齊」；「擠」是擁擠的擠。' },
      { id: 'fx-聖', char: '聖', wrong: '聲', sentence: '孔子被大家尊稱為聖人。', options: ['聖', '聲', '程'], clue: '這裡是說很有智慧的人，想一想，哪一個字的下面是「王」？', explain: '要改成「聖」。很有智慧的人是「聖人」；「聲」是聲音的聲。' },
      { id: 'fx-砰', char: '砰', wrong: '坪', sentence: '「砰」的一聲，氣球破了。', options: ['砰', '坪', '評'], clue: '這裡是說撞擊的聲音，想一想，哪一個字的左邊是石字旁？', explain: '要改成「砰」。撞擊的聲音是「砰」；「坪」是草坪的坪。' },
      { id: 'fx-壓', char: '壓', wrong: '厭', sentence: '不要把書壓在棉被下面。', options: ['壓', '厭', '歷'], clue: '這裡是說重東西從上面蓋住，想一想，哪一個字的下面是「土」？', explain: '要改成「壓」。重東西從上面蓋住是「壓」；「厭」是討厭的厭。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿子」是酸酸甜甜的水果。', sentence: '我最愛吃＿子。', frame: '＿子', options: ['橘', '橋'], answer: '橘', clue: '提示：這個字的右邊是「矞」。', explain: '答案是「橘」；「橋」是橋梁的橋，右邊是「喬」。' },
      { id: 's2', meaning: '「＿梁」是架在河上讓人通過的建築。', sentence: '這座＿梁很長。', frame: '＿梁', options: ['橋', '橘'], answer: '橋', clue: '提示：這個字的右邊是「喬」。', explain: '答案是「橋」；「橘」是橘子的橘，右邊是「矞」。' },
      { id: 's3', meaning: '「呼＿」是大聲叫人。', sentence: '我聽到媽媽在呼＿我。', frame: '呼＿', options: ['喚', '換'], answer: '喚', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「喚」；「換」是交換的換，左邊是提手旁。' },
      { id: 's4', meaning: '「交＿」是把東西互相給對方。', sentence: '我們交＿禮物。', frame: '交＿', options: ['換', '喚'], answer: '換', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「換」；「喚」是呼喚的喚，左邊是口字旁。' },
      { id: 's5', meaning: '「阻＿」是攔住不讓前進。', sentence: '大雨阻＿了我們出門。', frame: '阻＿', options: ['擋', '檔'], answer: '擋', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「擋」；「檔」是檔案的檔，左邊是木字旁。' },
      { id: 's6', meaning: '「＿案」是存放資料的文件。', sentence: '老師把成績存在電腦＿案裡。', frame: '＿案', options: ['檔', '擋'], answer: '檔', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「檔」；「擋」是阻擋的擋，左邊是提手旁。' },
      { id: 's7', meaning: '「＿出」是伸手把東西拿出來。', sentence: '他從口袋＿出鑰匙。', frame: '＿出', options: ['掏', '淘'], answer: '掏', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「掏」；「淘」是淘氣的淘，左邊是三點水。' },
      { id: 's8', meaning: '「＿氣」是調皮、愛惡作劇。', sentence: '弟弟很＿氣。', frame: '＿氣', options: ['淘', '掏'], answer: '淘', clue: '提示：這個字的左邊是三點水。', explain: '答案是「淘」；「掏」是掏出的掏，左邊是提手旁。' },
      { id: 's9', meaning: '「＿力」是讓人緊張、喘不過氣的感覺。', sentence: '考試讓人很有＿力。', frame: '＿力', options: ['壓', '厭'], answer: '壓', clue: '提示：這個字的下面是「土」。', explain: '答案是「壓」；「厭」是討厭的厭，下面沒有「土」。' },
      { id: 's10', meaning: '「討＿」是不喜歡。', sentence: '我討＿吃苦瓜。', frame: '討＿', options: ['厭', '壓'], answer: '厭', clue: '提示：這個字的下面沒有「土」。', explain: '答案是「厭」；「壓」是壓力的壓，下面是「土」。' },
      { id: 's11', meaning: '「＿開」是把蓋著的東西往上打開。', sentence: '他＿開棉被起床。', frame: '＿開', options: ['掀', '欣'], answer: '掀', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「掀」；「欣」是欣賞的欣，左邊沒有提手旁。' },
      { id: 's12', meaning: '「＿賞」是用心看，覺得很美。', sentence: '我們一起＿賞風景。', frame: '＿賞', options: ['欣', '掀'], answer: '欣', clue: '提示：這個字的左邊沒有提手旁。', explain: '答案是「欣」；「掀」是掀開的掀，左邊是提手旁。' }
    ],
    listen: [
      { id: 'l1', text: '聽話、安安分分的。', answer: 0, options: [{ text: '乖乖', img: 'obedient.png' }, { text: '開溜', img: 'sneak-away.png' }, { text: '收服', img: 'subdue.png' }, { text: '擋', img: 'block.png' }] },
      { id: 'l2', text: '總是在一起，從來沒分開過。', answer: 0, options: [{ text: '形影不離', img: 'inseparable.png' }, { text: '呼風喚雨', img: 'command-weather.png' }, { text: '曾幾何時', img: 'before-long.png' }, { text: '落花流水', img: 'crushing-defeat.png' }] },
      { id: 'l3', text: '比喻被打得慘敗。', answer: 0, options: [{ text: '落花流水', img: 'crushing-defeat.png' }, { text: '洋洋得意', img: 'smug-monkey.png' }, { text: '形影不離', img: 'inseparable.png' }, { text: '齊天大聖', img: 'great-sage.png' }] },
      { id: 'l4', text: '非常驕傲、滿足的樣子。', answer: 0, options: [{ text: '洋洋得意', img: 'smug-monkey.png' }, { text: '乖乖', img: 'obedient.png' }, { text: '修行', img: 'practice-virtue.png' }, { text: '苗頭', img: 'sign.png' }] },
      { id: 'l5', text: '施法術時唸的神祕句子。', answer: 0, options: [{ text: '咒語', img: 'spell.png' }, { text: '筋斗雲', img: 'magic-cloud.png' }, { text: '砰', img: 'bang.png' }, { text: '掏出', img: 'pull-out.png' }] },
      { id: 'l6', text: '遮住、攔住，不讓過去。', answer: 0, options: [{ text: '擋', img: 'block.png' }, { text: '壓住', img: 'pinned.png' }, { text: '掀翻', img: 'overturn.png' }, { text: '金箍棒', img: 'magic-staff.png' }] },
      { id: 'l7', text: '偷偷的跑走。', answer: 0, options: [{ text: '開溜', img: 'sneak-away.png' }, { text: '收服', img: 'subdue.png' }, { text: '淡橘色', img: 'light-orange.png' }, { text: '乖乖', img: 'obedient.png' }] },
      { id: 'l8', text: '東西撞擊或落下的聲音。', answer: 0, options: [{ text: '砰', img: 'bang.png' }, { text: '咒語', img: 'spell.png' }, { text: '擋', img: 'block.png' }, { text: '苗頭', img: 'sign.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼樣', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出像什麼一樣，說說看。',
      /* 短語一：像＿＿般的＋什麼（課文的「閃電般的速度」，這裡換成自己寫的例子） */
      intro: { example: '閃電般的速度', img: 'ph-lightning.png',
        parts: [{ text: '閃電般', role: '怎麼樣' }, { text: '的' }, { text: '速度', role: '什麼' }],
        explain: '用「什麼東西＋般」說出像什麼一樣，加上「的」，最後說是什麼。' },
      pick: [
        { id: 'ph1', img: 'ph-lightning.png', before: '', join: '的', noun: '速度', ask: '怎麼樣的速度', look: '再看看圖片，他快得像天上劈下的光。', options: ['閃電般', '蝸牛般', '石頭般', '棉花般'], clue: '提示：非常快，像什麼？', explain: '答案是「閃電般」，是「閃電般的速度」。' },
        { id: 'ph2', img: 'ph-thunder-voice.png', before: '', join: '的', noun: '聲音', ask: '怎麼樣的聲音', look: '再看看圖片，他大喊一聲，聲音好響亮。', options: ['打雷般', '蚊子般', '羽毛般', '雪花般'], clue: '提示：非常響亮，像什麼？', explain: '答案是「打雷般」，是「打雷般的聲音」。' },
        { id: 'ph3', img: 'ph-sweet-smile.png', before: '', join: '的', noun: '笑容', ask: '怎麼樣的笑容', look: '再看看圖片，她笑得好溫暖。', options: ['陽光般', '冰塊般', '石頭般', '黑夜般'], clue: '提示：笑得很溫暖，像什麼？', explain: '答案是「陽光般」，是「陽光般的笑容」。' },
        { id: 'ph4', img: 'ph-soft-cloud.png', before: '', join: '的', noun: '枕頭', ask: '怎麼樣的枕頭', look: '再看看圖片，枕頭軟軟的、白白的。', options: ['雲朵般', '鐵塊般', '石頭般', '木頭般'], clue: '提示：又軟又白，像什麼？', explain: '答案是「雲朵般」，是「雲朵般的枕頭」。' },
        { id: 'ph5', img: 'ph-mountain-wave.png', before: '', join: '的', noun: '大浪', ask: '怎麼樣的大浪', look: '再看看圖片，海浪又高又大。', options: ['山一般', '豆子般', '螞蟻般', '水滴般'], clue: '提示：又高又大，像什麼？', explain: '答案是「山一般」，是「山一般的大浪」。' },
        { id: 'ph6', img: 'ph-gem-eyes.png', before: '', join: '的', noun: '眼睛', ask: '怎麼樣的眼睛', look: '再看看圖片，小貓的眼睛亮晶晶的。', options: ['寶石般', '泥土般', '木頭般', '煙霧般'], clue: '提示：亮晶晶的，像什麼？', explain: '答案是「寶石般」，是「寶石般的眼睛」。' }
      ],
      say: [],
      /* 第二個短語：上＿下＿（課文的「上天下海」） */
      phrase2: {
        intro: { example: '上天下海', img: 'pq-sky-sea.png',
          parts: [{ text: '上天', role: '上＋地方' }, { text: '下海', role: '下＋地方' }],
          explain: '用「上」和「下」各接一個字，表示到處都去、從上到下。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-sky-sea.png', before: '', join: '', noun: '下海', ask: '上什麼下海', look: '再看看圖片，孫悟空一下飛上天空，一下潛進大海。', options: ['上天', '上山', '上樓', '上車'], clue: '提示：大海的上面是哪裡？', explain: '答案是「上天」，完整的短語是「上天下海」。' },
          { id: 'p2-pq2', img: 'pq-stairs.png', before: '', join: '', noun: '下樓', ask: '上什麼下樓', look: '再看看圖片，他在樓梯跑上跑下。', options: ['上樓', '上天', '上山', '上車'], clue: '提示：和「下樓」相反的是什麼？', explain: '答案是「上樓」，完整的短語是「上樓下樓」。' },
          { id: 'p2-pq3', img: 'pq-hiking.png', before: '', join: '', noun: '下山', ask: '上什麼下山', look: '再看看圖片，一家人去爬山，爬上去又走下來。', options: ['上山', '上樓', '上天', '上車'], clue: '提示：和「下山」相反的是什麼？', explain: '答案是「上山」，完整的短語是「上山下山」。' },
          { id: 'p2-pq4', img: 'pq-bus.png', before: '', join: '', noun: '下車', ask: '上什麼下車', look: '再看看圖片，乘客在公車站上上下下。', options: ['上車', '上山', '上樓', '上天'], clue: '提示：和「下車」相反的是什麼？', explain: '答案是「上車」，完整的短語是「上車下車」。' },
          { id: 'p2-pq5', img: 'pq-class.png', before: '', join: '', noun: '下課', ask: '上什麼下課', look: '再看看圖片，鐘聲響了，同學們上課、下課。', options: ['上課', '上車', '上天', '上山'], clue: '提示：和「下課」相反的是什麼？', explain: '答案是「上課」，完整的短語是「上課下課」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-sky-sea.png', parts: ['上天', '下海'] },
          { id: 'pq2', img: 'pq-stairs.png', parts: ['上樓', '下樓'] },
          { id: 'pq3', img: 'pq-hiking.png', parts: ['上山', '下山'] },
          { id: 'pq4', img: 'pq-bus.png', parts: ['上車', '下車'] },
          { id: 'pq5', img: 'pq-class.png', parts: ['上課', '下課'] }
        ]
      },
      words: [
        { word: '自由', meaning: '能照自己的想法做事，不被限制。', img: 'freedom.png' },
        { word: '對手', meaning: '比賽或競爭的另一方。', img: 'rival.png' }
      ],
      choose: [
        { id: 'pw1', word: '自由', options: ['小鳥飛出籠子，自由的在天空飛。', '我把自由裝進鉛筆盒。'], clue: '提示：想一想，「自由」是不是能照自己的想法做事？', explain: '第一句用得對：小鳥不再被關住。自由不能裝進鉛筆盒。' },
        { id: 'pw2', word: '對手', options: ['這場比賽的對手很強。', '我用對手吃飯。'], clue: '提示：想一想，「對手」是不是比賽的另一方？', explain: '第一句用得對：比賽的另一方很強。「用對手吃飯」說不通。' }
      ],
      make: [
        { id: 'pm1', word: '自由', clue: '提示：想想看，什麼時候你覺得很自由？', model: '放暑假時，我可以自由的安排每一天。' },
        { id: 'pm2', word: '對手', clue: '提示：想想看，你和誰比賽過？', model: '下棋時，爺爺是我最厲害的對手。' }
      ]
    },
    pattern: [
      { key: 'bujinhai', id: 'bh', title: '不僅……，還……', img: 'bujinhai.png',
        meaning: '用「不僅」先說一件事，再用「還」說出更進一步的事。',
        examples: ['孫悟空不僅會翻筋斗雲，還會七十二變。'],
        match: [
          { id: 'pt-bh-m1', img: 'pt-chef.png', front: '這位廚師不僅會做中式料理，', options: ['還會做法國甜點。', '還是一個鍋子。', '還會下雨。'], clue: '提示：廚師還會做什麼菜？', explain: '答案是「還會做法國甜點」：更進一步說出他的本領。' },
          { id: 'pt-bh-m2', img: 'pt-helper.png', front: '哥哥不僅幫我寫完作業，', options: ['還陪我一起打球。', '還是一本作業。', '還很像月亮。'], clue: '提示：哥哥還幫我做了什麼？', explain: '答案是「還陪我一起打球」：更進一步的事。' },
          { id: 'pt-bh-m3', img: 'pt-park-fun.png', front: '這座公園不僅有大草地，', options: ['還有一座小湖。', '還有一點綠。', '還是一座公園。'], clue: '提示：公園裡還有什麼？', explain: '答案是「還有一座小湖」：更進一步說出公園的好。' }
        ],
        conj: [
          { id: 'pt-bh-c1', full: '妹妹不僅會唱歌，還會彈鋼琴。', img: 'pt-sing-piano.png', sentence: '妹妹＿＿會唱歌，＿會彈鋼琴。', options: ['不僅……還……', '如果……就……', '每當……就……'], clue: '提示：先說一件事，再說更進一步的事。數數看有幾個空格。', explain: '答案是「不僅……還……」：妹妹會唱歌，還會彈琴。' },
          { id: 'pt-bh-c2', full: '這本書不僅好看，還很有知識。', img: 'pt-good-book.png', sentence: '這本書＿＿好看，＿很有知識。', options: ['不僅……還……', '如果……就……', '每當……就……'], clue: '提示：先說一件事，再說更進一步的事。數數看有幾個空格。', explain: '答案是「不僅……還……」：書好看，還有知識。' },
          { id: 'pt-bh-c3', full: '他不僅跑得快，還跳得很高。', img: 'pt-athlete.png', sentence: '他＿＿跑得快，＿跳得很高。', options: ['不僅……還……', '如果……就……', '每當……就……'], clue: '提示：先說一件事，再說更進一步的事。數數看有幾個空格。', explain: '答案是「不僅……還……」：跑得快，還跳得高。' }
        ],
        half: [
          { id: 'pt-bh-h1', front: '我的好朋友不僅很會畫畫，', clue: '提示：好朋友還很會做什麼？記得要說「還」。', model: '還會做漂亮的卡片。' },
          { id: 'pt-bh-h2', front: '多喝水不僅對身體好，', clue: '提示：多喝水還有什麼好處？記得要說「還」。', model: '還能讓皮膚變漂亮。' }
        ],
        whole: [
          { id: 'pt-bh-w1', clue: '提示：先用「不僅」說一件事，再用「還」說更進一步的事。', model: '奶奶不僅會煮飯，還會做好吃的包子。' }
        ] },
      { key: 'ruguojiu', id: 'rj', title: '如果……，就……', img: 'ruguojiu.png',
        meaning: '「如果」先說一種假設的情況，「就」說出會有的結果。',
        examples: ['如果明天天氣好，我們就去爬山。'],
        match: [
          { id: 'pt-rj-m1', img: 'pt-umbrella-rain.png', front: '如果下雨了，', options: ['我們就在家裡下棋。', '我們就全變成雨。', '我們就會變成魚。'], clue: '提示：下雨不能出去，可以做什麼？', explain: '答案是「我們就在家裡下棋」：假設下雨，就待在家裡。' },
          { id: 'pt-rj-m2', img: 'pt-early-bed.png', front: '如果早點睡覺，', options: ['明天早上就不會遲到。', '明天就是星期八了。', '床就自己飛上天空。'], clue: '提示：早點睡，隔天早上會怎麼樣？', explain: '答案是「明天早上就不會遲到」：早睡帶來好結果。' },
          { id: 'pt-rj-m3', img: 'pt-practice-piano.png', front: '如果每天練習，', options: ['你就會彈得越來越好。', '你就會變成一臺鋼琴。', '天空就會下起大雪。'], clue: '提示：每天練習，結果會怎麼樣？', explain: '答案是「你就會彈得越來越好」：練習帶來進步。' }
        ],
        conj: [
          { id: 'pt-rj-c1', full: '如果你需要幫忙，就來找我。', img: 'pt-help-hand.png', sentence: '＿＿你需要幫忙，＿來找我。', options: ['如果……就……', '不僅……還……', '每當……就……'], clue: '提示：前面是假設的情況，後面是會有的結果。數數看有幾個空格。', explain: '答案是「如果……就……」：假設需要幫忙，就來找我。' },
          { id: 'pt-rj-c2', full: '如果大家一起合作，就能很快完成。', img: 'pt-teamwork.png', sentence: '＿＿大家一起合作，＿能很快完成。', options: ['如果……就……', '不僅……還……', '每當……就……'], clue: '提示：前面是假設的情況，後面是會有的結果。數數看有幾個空格。', explain: '答案是「如果……就……」：合作就能很快完成。' },
          { id: 'pt-rj-c3', full: '如果不小心，就會跌倒。', img: 'pt-slippery.png', sentence: '＿＿不小心，＿會跌倒。', options: ['如果……就……', '不僅……還……', '每當……就……'], clue: '提示：前面是假設的情況，後面是會有的結果。數數看有幾個空格。', explain: '答案是「如果……就……」：不小心就會跌倒。' }
        ],
        half: [
          { id: 'pt-rj-h1', front: '如果我有一朵筋斗雲，', clue: '提示：有了筋斗雲，你想做什麼？記得要說「就」。', model: '我就要飛去世界各地旅行。' },
          { id: 'pt-rj-h2', front: '如果今天作業寫完了，', clue: '提示：寫完作業後，你可以做什麼？記得要說「就」。', model: '我就可以去公園玩。' }
        ],
        whole: [
          { id: 'pt-rj-w1', clue: '提示：先用「如果」說假設的情況，再用「就」說會有的結果。', model: '如果明天放假，我就要去看外婆。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'parallel', name: '排比', meaning: '用三個以上樣子很像的句子連著說，讀起來很有力量。', example: '課文用三個「我想念……」連著說，寫出孫悟空多麼懷念從前的日子。',
          show: { sentence: '我喜歡春天的花，喜歡夏天的海，喜歡秋天的月。', mark: ['喜歡春天的花', '喜歡夏天的海', '喜歡秋天的月'] },
          yesno: [
            { id: 'rh-pa-y1', sentence: '他會唱歌，會跳舞，會畫畫。', answer: true, mark: ['會唱歌', '會跳舞', '會畫畫'], clue: '提示：這句話有沒有三個樣子很像的句子連在一起？', explain: '是排比：三個「會＋做什麼」連著說。' },
            { id: 'rh-pa-y2', sentence: '他會唱歌。', answer: false, clue: '提示：這句話有幾個樣子很像的句子？', explain: '不是排比：只有一句話，沒有三個樣子很像的句子。' }
          ],
          pick: [
            { id: 'rh-pa-p1', options: ['風在吹，雨在下，雷在響。', '外面下雨了。'], mark: ['風在吹', '雨在下', '雷在響'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「風在吹，雨在下，雷在響」是排比。' },
            { id: 'rh-pa-p2', options: ['我愛爸爸，我愛媽媽，我愛家人。', '我愛我的家人。'], mark: ['我愛爸爸', '我愛媽媽', '我愛家人'], clue: '提示：哪一句有三個「我愛……」？', explain: '「我愛爸爸，我愛媽媽，我愛家人」是排比。' },
            { id: 'rh-pa-p3', options: ['山是綠的，水是藍的，花是紅的。', '山上有花。', '水很藍。'], mark: ['山是綠的', '水是藍的', '花是紅的'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「山是綠的，水是藍的，花是紅的」是排比。' },
            { id: 'rh-pa-p4', options: ['他跑得快，跳得高，游得遠。', '他很會運動。', '他跑得很快。'], mark: ['跑得快', '跳得高', '游得遠'], clue: '提示：哪一句有三個「……得……」？', explain: '「跑得快，跳得高，游得遠」是排比。' },
            { id: 'rh-pa-p5', options: ['看書讓我快樂，畫畫讓我快樂，唱歌讓我快樂。', '我喜歡看書。', '畫畫很好玩。', '我在唱歌。'], mark: ['看書讓我快樂', '畫畫讓我快樂', '唱歌讓我快樂'], clue: '提示：哪一句有三個「……讓我快樂」？', explain: '這一句有三個「……讓我快樂」，是排比。' },
            { id: 'rh-pa-p6', options: ['早上上學，中午吃飯，晚上寫作業。', '我每天上學。', '我中午吃飯。', '晚上要寫作業。'], mark: ['早上上學', '中午吃飯', '晚上寫作業'], clue: '提示：哪一句有三個「什麼時候＋做什麼」？', explain: '「早上上學，中午吃飯，晚上寫作業」是排比。' }
          ] },
        { key: 'exaggerate', name: '誇飾', meaning: '故意把事情說得比實際更大、更多或更誇張，讓人印象深刻。', example: '課文說筋斗雲「一飛十萬八千里」，讓人感覺孫悟空飛得非常遠。',
          show: { sentence: '他的力氣大得可以舉起一座山。', mark: ['可以舉起一座山'] },
          yesno: [
            { id: 'rh-ex-y1', sentence: '我累得連一根手指都動不了。', answer: true, mark: ['連一根手指都動不了'], clue: '提示：真的累到一根手指都動不了嗎？', explain: '是誇飾：把很累說得很誇張。' },
            { id: 'rh-ex-y2', sentence: '我跑完步覺得有點累。', answer: false, clue: '提示：這句話有沒有說得特別誇張？', explain: '不是誇飾：這是真實的情形。' }
          ],
          pick: [
            { id: 'rh-ex-p1', options: ['他的嗓門大得能把屋頂掀開。', '他說話很大聲。'], mark: ['能把屋頂掀開'], clue: '提示：哪一句說得特別誇張？', explain: '「能把屋頂掀開」是誇飾。' },
            { id: 'rh-ex-p2', options: ['我等公車等到頭髮都白了。', '我等了公車很久。'], mark: ['等到頭髮都白了'], clue: '提示：哪一句把時間說得特別長？', explain: '「等到頭髮都白了」是誇飾。' },
            { id: 'rh-ex-p3', options: ['這條路長得走一輩子也走不完。', '這條路很長。', '這條路很平。'], mark: ['走一輩子也走不完'], clue: '提示：哪一句說得特別誇張？', explain: '「走一輩子也走不完」是誇飾。' },
            { id: 'rh-ex-p4', options: ['她笑得嘴巴都裂到耳朵了。', '她笑得很開心。', '她在笑。'], mark: ['嘴巴都裂到耳朵了'], clue: '提示：哪一句說得特別誇張？', explain: '「嘴巴都裂到耳朵了」是誇飾。' },
            { id: 'rh-ex-p5', options: ['冰淇淋冷得能把牙齒凍掉。', '冰淇淋很冰。', '我在吃冰淇淋。', '冰淇淋是草莓口味。'], mark: ['能把牙齒凍掉'], clue: '提示：哪一句說得特別誇張？', explain: '「能把牙齒凍掉」是誇飾。' },
            { id: 'rh-ex-p6', options: ['這棵樹高得碰到了雲。', '這棵樹很高。', '樹上有小鳥。', '樹葉綠綠的。'], mark: ['高得碰到了雲'], clue: '提示：哪一句把高度說得特別誇張？', explain: '「高得碰到了雲」是誇飾。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '小狗會坐下，會握手，會轉圈。', answer: '排比', mark: ['會坐下', '會握手', '會轉圈'], clue: '提示：有沒有三個樣子很像的句子連在一起？', explain: '答案是「排比」：三個「會＋動作」連著說。' },
        { id: 'rh2', sentence: '春天花開，夏天蟬叫，秋天葉落。', answer: '排比', mark: ['春天花開', '夏天蟬叫', '秋天葉落'], clue: '提示：有沒有三個「季節＋怎麼樣」連在一起？', explain: '答案是「排比」：三個樣子很像的句子。' },
        { id: 'rh3', sentence: '他餓得三秒就吃光了一百碗飯。', answer: '誇飾', mark: ['三秒就吃光了一百碗飯'], clue: '提示：真的能三秒吃光一百碗嗎？', explain: '答案是「誇飾」：把吃得快說得很誇張。' },
        { id: 'rh4', sentence: '教室裡安靜得連針掉下去都聽得見。', answer: '誇飾', mark: ['連針掉下去都聽得見'], clue: '提示：這句話有沒有說得特別誇張？', explain: '答案是「誇飾」：把安靜說得很誇張。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S12 = d; }
})(this);

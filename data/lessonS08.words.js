/* 四下（康軒）第 8 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['青蛙老師和壁虎老師', '一位校長', '一群小學生', '一位醫生'], paras: [2, 3], why: '課文介紹兩位明星老師：青蛙和壁虎。' },
      { id: 'wh-shi', key: '事', options: ['介紹動物的本領，和人們學牠們做出的發明', '比賽誰跳得高', '教大家養寵物', '介紹動物園'], paras: [2, 3], why: '青蛙和壁虎說自己的本領，人們學了以後發明蛙鞋和壁虎膠帶。' },
      { id: 'wh-time', key: '時', options: ['現在，也和未來的生活有關', '很久很久以前', '只有晚上', '只有冬天'], paras: [4, 4], why: '最後一段說，動物老師的智慧能改變現在和未來的生活。' },
      { id: 'wh-di', key: '地', options: ['動物發明學校', '海邊', '動物園', '森林'], paras: [1, 1], why: '第一段就說，這是一所叫動物發明學校的特別學校。' },
      { id: 'wh-wu', key: '物', options: ['蛙蹼、蛙鞋、壁虎的腳趾和壁虎膠帶', '鉛筆和橡皮擦', '蛋糕和餅乾', '飛機和火車'], paras: [2, 3], why: '課文說了動物的身體構造，和照著做出來的發明。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['蛙蹼可以幫青蛙做什麼？', '蛙鞋長得像什麼？'], why: '蛙鞋照著蛙蹼的樣子做，面積變大，划水時能推動更多水，人就游得更快更省力。' },
      qj: { think: ['人們從青蛙和壁虎身上學到什麼？', '課文最後說，只要怎麼做，就能得到好點子？'], why: '只要用心觀察動物，就能從牠們的本領想出新發明，讓生活更方便。' }
    },
    talkChoices: {
      k1: { good: ['我想請鳥當老師，因為我想學怎麼飛上天。', '我想請魚當老師，因為我想學在水裡游得很快。'], bad: ['我想請狗當老師，牠的毛摸起來很舒服。', '我們班老師很會畫圖，因為他從小就學了很久。'], why: '題目問請哪種動物、想學什麼。「毛摸起來很舒服」沒有說想學什麼；「我們班老師」不是動物。' },
      k2: { good: ['我想學螢火蟲發光，發明不用電的夜燈。', '我想學刺蝟的刺，發明保護自己的背包。'], bad: ['我想學鳥飛上天，飛得比房子還要高。', '我想發明好玩的遊戲，下課和同學一起玩。'], why: '題目要說學哪種本領、發明什麼。「飛得比房子還要高」沒有說發明什麼；「好玩的遊戲」沒有學動物的本領。' }
    },
    hanzi: [
      { id: 'h-眾', combo: { type: '會意字', pict: '上面像一隻眼睛，下面是三個人站在一起，表示很多很多人。' }, char: '眾', zhuyin: 'ㄓㄨㄥˋ', radical: '目', strokes: 11, words: ['與眾不同', '觀眾'], say: '眾，觀眾的眾', cloze: '觀＿', img: 'unique.png', options: ['眾', '聚', '叢', '罪'], clue: '這個字的上面是「罒」，下面像三個人站在一起。', explain: '答案是「眾」；「聚」的上面是「取」，「叢」的上面像一堆草，「罪」的下面是「非」。', parts: ['罒', '人', '人', '人'], story: '上面像眼睛，下面是三個人，好多人站在一起看。很多人，就是「眾」。', sentence: '舞臺下坐滿了觀眾。' },
      { id: 'h-領', combo: { layout: 'lr', parts: [['令', 's', ''], ['頁', 'm', '頭']] }, char: '領', zhuyin: 'ㄌㄧㄥˇ', radical: '頁', strokes: 14, words: ['看家本領', '領帶'], say: '領，領帶的領', cloze: '＿帶', img: 'best-skill.png', options: ['領', '嶺', '零', '鈴'], clue: '這個字的左邊是「令」，右邊是「頁」。', explain: '答案是「領」；「嶺」的上面是山字頭，「零」的上面是雨字頭，「鈴」的左邊是金字旁。', parts: ['令', '頁'], story: '右邊的「頁」和頭、脖子有關，左邊的「令」念起來像這個字。脖子的地方叫「領」，衣服上圍住脖子的地方叫「衣領」。', sentence: '爸爸打著藍色的領帶。', build: { layout: 'lr', show: ['令', '？'], answer: '頁', options: ['頁', '雨', '山', '金'], clue: '想一想：和頭、脖子有關的部首，右邊放哪一個？' } },
      { id: 'h-獨', combo: { layout: 'lr', parts: [['犭', 'm', '狗'], ['蜀', 's', '']] }, char: '獨', zhuyin: 'ㄉㄨˊ', radical: '犬', strokes: 16, words: ['得天獨厚', '獨自'], say: '獨，獨自的獨', cloze: '＿自', img: 'gifted.png', options: ['獨', '燭', '觸', '濁'], clue: '這個字的左邊是犬字旁，右邊是「蜀」。', explain: '答案是「獨」；「燭」的左邊是火字旁，「觸」的左邊是「角」，「濁」的左邊是三點水。', parts: ['犭', '蜀'], story: '左邊是犬字旁，右邊的「蜀」念起來有點像這個字。只有一個，沒有別人陪，就是「獨」。', sentence: '他獨自一個人走回家。', build: { layout: 'lr', show: ['？', '蜀'], answer: '犭', options: ['犭', '火', '角', '氵'], clue: '想一想：這個字的左邊是和狗有關的部首，是哪一個？' } },
      { id: 'h-厚', combo: { type: '會意字', pict: '外面像山崖「厂」，裡面的東西一層一層堆得很高，表示很多、很不薄。' }, char: '厚', zhuyin: 'ㄏㄡˋ', radical: '厂', strokes: 9, words: ['得天獨厚', '厚度'], say: '厚，厚度的厚', cloze: '＿度', img: 'cw-thick-book.png', options: ['厚', '原', '后', '序'], clue: '這個字的外面是「厂」，裡面是「日」和「子」。', explain: '答案是「厚」；「原」的裡面是「白」和「小」，「后」的外面像「厂」但裡面是「一口」，「序」的外面是「广」。', parts: ['厂', '日', '子'], story: '外面像山崖，裡面的東西一層一層疊得很高。一點也不薄，就是「厚」。', sentence: '這本書的厚度有三公分。' },
      { id: 'h-蹼', combo: { layout: 'lr', parts: [['足', 'm', '腳'], ['菐', 's', '']] }, char: '蹼', zhuyin: 'ㄆㄨˊ', radical: '足', strokes: 19, words: ['蛙蹼', '鴨蹼'], say: '蹼，鴨蹼的蹼', cloze: '鴨＿', img: 'frog-web.png', options: ['蹼', '僕', '撲', '樸'], clue: '這個字的左邊是足字旁，右邊是「菐」。', explain: '答案是「蹼」；「僕」的左邊是人字旁，「撲」的左邊是提手旁，「樸」的左邊是木字旁。', parts: ['足', '菐'], story: '左邊是足字旁，和腳有關，右邊念起來像這個字。青蛙、鴨子腳趾中間連著的薄皮，就是「蹼」。', sentence: '小鴨子用鴨蹼划水。', build: { layout: 'lr', show: ['？', '菐'], answer: '足', options: ['足', '亻', '扌', '木'], clue: '想一想：長在腳上的薄皮，左邊放什麼部首？' } },
      { id: 'h-趾', combo: { layout: 'lr', parts: [['足', 'm', '腳'], ['止', 's', '']] }, char: '趾', zhuyin: 'ㄓˇ', radical: '足', strokes: 11, words: ['腳趾', '趾頭'], say: '趾，趾頭的趾', cloze: '＿頭', img: 'toes.png', options: ['趾', '址', '止', '扯'], clue: '這個字的左邊是足字旁，右邊是「止」。', explain: '答案是「趾」；「址」的左邊是土字旁，「止」的左邊沒有東西，「扯」的左邊是提手旁。', parts: ['足', '止'], story: '左邊是足字旁，右邊的「止」本來就像一隻腳。腳前面一根一根的部分，就是「趾」。', sentence: '我的腳趾頭踢到桌腳了。', build: { layout: 'lr', show: ['？', '止'], answer: '足', options: ['足', '土', '扌', '口'], clue: '想一想：長在腳前面的部分，左邊放什麼部首？' } },
      { id: 'h-膜', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['莫', 's', '']] }, char: '膜', zhuyin: 'ㄇㄛˊ', radical: '肉', strokes: 15, words: ['皮膜', '薄膜'], say: '膜，薄膜的膜', cloze: '薄＿', img: 'membrane.png', options: ['膜', '模', '摸', '漠'], clue: '這個字的左邊是肉字旁，右邊是「莫」。', explain: '答案是「膜」；「模」的左邊是木字旁，「摸」的左邊是提手旁，「漠」的左邊是三點水。', parts: ['月', '莫'], story: '左邊的「月」是肉字旁，和身體有關，右邊的「莫」念起來像這個字。身體裡薄薄的一層皮，就是「膜」。', sentence: '雞蛋殼裡有一層薄膜。', build: { layout: 'lr', show: ['？', '莫'], answer: '月', options: ['月', '木', '扌', '氵'], clue: '想一想：和身體有關的部首，左邊放哪一個？' } },
      { id: 'h-構', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['冓', 's', '']] }, char: '構', zhuyin: 'ㄍㄡˋ', radical: '木', strokes: 14, words: ['構造', '結構'], say: '構，結構的構', cloze: '結＿', img: 'structure.png', options: ['構', '購', '溝', '講'], clue: '這個字的左邊是木字旁，右邊是「冓」。', explain: '答案是「構」；「購」的左邊是貝字旁，「溝」的左邊是三點水，「講」的左邊是言字旁。', parts: ['木', '冓'], story: '左邊是木字旁，右邊的「冓」像木頭交叉架起來的樣子。把木頭一根根架好組成房子，就是「構」。', sentence: '這棟房子的結構很堅固。', build: { layout: 'lr', show: ['？', '冓'], answer: '木', options: ['木', '貝', '氵', '言'], clue: '想一想：古時候用什麼架房子？左邊放這個部首。' } },
      { id: 'h-潛', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['朁', 's', '']] }, char: '潛', zhuyin: 'ㄑㄧㄢˊ', radical: '水', strokes: 15, words: ['潛進', '潛水'], say: '潛，潛水的潛', cloze: '＿水', img: 'dive.png', options: ['潛', '替', '浸', '滑'], clue: '這個字的左邊是三點水，右邊是「朁」。', explain: '答案是「潛」；「替」的左邊沒有三點水，「浸」的右邊不一樣，「滑」的右邊是「骨」。', parts: ['氵', '朁'], story: '左邊是三點水，和水有關，右邊念起來像這個字。整個人鑽到水面下，就是「潛」。', sentence: '叔叔喜歡到海邊潛水。', build: { layout: 'lr', show: ['？', '朁'], answer: '氵', options: ['氵', '扌', '亻', '木'], clue: '想一想：鑽到水面下和什麼有關？左邊放這個部首。' } },
      { id: 'h-易', combo: { type: '象形字', pict: '很久以前，這個字像一隻蜥蜴，蜥蜴會變顏色，所以有「改變」的意思，後來也有「簡單」的意思。' }, char: '易', zhuyin: 'ㄧˋ', radical: '日', strokes: 8, words: ['輕易', '容易'], say: '易，容易的易', cloze: '容＿', img: 'easily.png', options: ['易', '場', '楊', '踢'], clue: '這個字的上面是「日」，下面是「勿」。', explain: '答案是「易」；「場」的左邊是土字旁，「楊」的左邊是木字旁，「踢」的左邊是足字旁。', parts: ['日', '勿'], story: '這個字像一隻會變色的蜥蜴。事情一點也不難、很簡單，就是「容易」。', sentence: '這一題很容易。' },
      { id: 'h-壁', combo: { layout: 'tb', parts: [['辟', 's', ''], ['土', 'm', '土']] }, char: '壁', zhuyin: 'ㄅㄧˋ', radical: '土', strokes: 16, words: ['飛簷走壁', '牆壁'], say: '壁，牆壁的壁', cloze: '牆＿', img: 'wall-walk.png', options: ['壁', '璧', '避', '臂'], clue: '這個字的上面是「辟」，下面是「土」。', explain: '答案是「壁」；「璧」的下面是「玉」，「避」的外面是「辶」，「臂」的下面是「月」。', parts: ['辟', '土'], story: '下面是「土」，很久以前牆是用泥土做的，上面念起來像這個字。房子四周擋住的牆，就是「壁」。', sentence: '牆壁上掛著一幅畫。', build: { layout: 'tb', show: ['辟', '？'], answer: '土', options: ['土', '玉', '月', '言'], clue: '想一想：很久以前的牆用什麼做？下面放這個部首。' } },
      { id: 'h-舉', combo: { type: '形聲字', pict: '下面是「手」，上面念起來像這個字；用手往上抬起來，就是「舉」。' }, char: '舉', zhuyin: 'ㄐㄩˇ', radical: '手', strokes: 18, words: ['輕而易舉', '舉重'], say: '舉，舉重的舉', cloze: '＿重', img: 'effortless.png', options: ['舉', '與', '譽', '興'], clue: '這個字的上面像「與」，下面是「手」。', explain: '答案是「舉」；「與」的下面沒有「手」，「譽」的下面是「言」，「興」的中間是「同」。', parts: ['與', '手'], story: '下面是「手」，上面念起來像這個字。用手把東西往上抬起來，就是「舉」。', sentence: '大力士能舉起很重的東西，練的是舉重。' },
      { id: 'h-究', combo: { layout: 'tb', parts: [['穴', 'm', '洞'], ['九', 's', '']] }, char: '究', zhuyin: 'ㄐㄧㄡ', radical: '穴', strokes: 7, words: ['研究', '究竟'], say: '究，究竟的究', cloze: '＿竟', img: 'research-lab.png', options: ['究', '空', '窮', '穿'], clue: '這個字的上面是穴字頭，下面是「九」。', explain: '答案是「究」；「空」的下面是「工」，「窮」的下面是「躬」，「穿」的下面是「牙」。', parts: ['穴', '九'], story: '上面是穴字頭，像一個洞，下面的「九」念起來像這個字。往洞裡一直找到底，弄清楚答案，就是「究」。', sentence: '這究竟是怎麼一回事？', build: { layout: 'tb', show: ['？', '九'], answer: '穴', options: ['穴', '宀', '艹', '雨'], clue: '想一想：像一個洞口的部首，上面放哪一個？' } },
      { id: 'h-肢', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['支', 's', '']] }, char: '肢', zhuyin: 'ㄓ', radical: '肉', strokes: 8, words: ['肢體', '四肢'], say: '肢，四肢的肢', cloze: '四＿', img: 'limbs.png', options: ['肢', '枝', '技', '吱'], clue: '這個字的左邊是肉字旁，右邊是「支」。', explain: '答案是「肢」；「枝」的左邊是木字旁，「技」的左邊是提手旁，「吱」的左邊是口字旁。', parts: ['月', '支'], story: '左邊的「月」是肉字旁，和身體有關，右邊的「支」像樹枝分出去。身體分出去的手和腳，就是「肢」。', sentence: '運動前要先活動四肢。', build: { layout: 'lr', show: ['？', '支'], answer: '月', options: ['月', '木', '扌', '口'], clue: '想一想：和身體有關的部首，左邊放哪一個？' } },
      { id: 'h-絕', combo: { layout: 'lr', parts: [['糸', 'm', '絲線'], ['色', 's', '']] }, char: '絕', zhuyin: 'ㄐㄩㄝˊ', radical: '糸', strokes: 12, words: ['身懷絕技', '拒絕'], say: '絕，拒絕的絕', cloze: '拒＿', img: 'special-talent.png', options: ['絕', '純', '紀', '組'], clue: '這個字的左邊是糸字旁，右邊是「色」。', explain: '答案是「絕」；「純」的右邊是「屯」，「紀」的右邊是「己」，「組」的右邊是「且」。', parts: ['糸', '色'], story: '左邊是糸字旁，很久以前這個字的意思是把絲線剪斷。斷掉、不要了，就是「絕」；最好、沒人比得上，也叫「絕」。', sentence: '他禮貌的拒絕了邀請。', build: { layout: 'lr', show: ['？', '色'], answer: '糸', options: ['糸', '亻', '木', '言'], clue: '想一想：很久以前的意思是剪斷絲線，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-與眾不同', cloze: true, clozeOptions: ['與眾不同', '一模一樣', '平平凡凡', '亂七八糟'], word: '與眾不同', meaning: '和別人都有差別，很特殊。', example: '她的畫用了好多顏色，看起來＿＿＿＿。', img: 'unique.png', options: ['與眾不同', '研究', '皮膜', '輕易'] },
      { id: 'v-看家本領', cloze: true, clozeOptions: ['看家本領', '壞習慣', '小毛病', '大麻煩'], word: '看家本領', meaning: '最拿手、最厲害的技能。', example: '翻跟斗是這位特技演員的＿＿＿＿。', img: 'best-skill.png', options: ['看家本領', '腳趾', '構造', '耐重'] },
      { id: 'v-跳躍', cloze: true, clozeOptions: ['跳躍', '睡覺', '哭泣', '發呆'], word: '跳躍', meaning: '雙腳用力離開地面，往上或往前彈。', example: '袋鼠在草原上不停的＿＿。', img: 'frog-jump.png', options: ['跳躍', '靈光一閃', '蛙蹼', '肢體'] },
      { id: 'v-健將', cloze: true, clozeOptions: ['健將', '新手', '病人', '懶人'], word: '健將', meaning: '在某種運動上很厲害的人。', example: '哥哥是學校的田徑＿＿。', img: 'champion.png', options: ['健將', '輕而易舉', '潛進', '奇思妙想'] },
      { id: 'v-得天獨厚', cloze: true, clozeOptions: ['得天獨厚', '一無所有', '倒楣透頂', '平凡無奇'], word: '得天獨厚', meaning: '生下來就有特別好的條件。', example: '這裡的氣候溫和，種水果的環境＿＿＿＿。', img: 'gifted.png', options: ['得天獨厚', '跳躍', '皮膜', '研究'] },
      { id: 'v-蛙蹼', cloze: true, clozeOptions: ['蛙蹼', '鳥嘴', '貓爪', '狗尾'], word: '蛙蹼', meaning: '兩棲動物的指頭中間連著的薄皮。', example: '青蛙靠著＿＿，在水裡游得好快。', img: 'frog-web.png', options: ['蛙蹼', '健將', '飛簷走壁', '輕易'] },
      { id: 'v-腳趾', cloze: true, clozeOptions: ['腳趾', '耳朵', '頭髮', '眉毛'], word: '腳趾', meaning: '足部前端分開的一根一根的部分。', example: '光著腳走在沙灘上，＿＿間都是沙子。', img: 'toes.png', options: ['腳趾', '與眾不同', '耐重', '靈光一閃'] },
      { id: 'v-皮膜', cloze: true, clozeOptions: ['皮膜', '石頭', '木板', '鐵片'], word: '皮膜', meaning: '很薄很薄的一層。', example: '鴨子的腳趾間有一層＿＿。', img: 'membrane.png', options: ['皮膜', '看家本領', '身懷絕技', '構造'] },
      { id: 'v-構造', cloze: true, clozeOptions: ['構造', '味道', '聲音', '顏色'], word: '構造', meaning: '各部分怎麼組合、排列起來的樣子。', example: '老師拆開時鐘，讓我們看裡面的＿＿。', img: 'structure.png', options: ['構造', '得天獨厚', '跳躍', '肢體'] },
      { id: 'v-潛進', cloze: true, clozeOptions: ['潛進', '飛上', '爬上', '跳出'], word: '潛進', meaning: '整個身體鑽到水面下面。', example: '海豚一下子就＿＿海裡不見了。', img: 'dive.png', options: ['潛進', '腳趾', '奇思妙想', '研究'] },
      { id: 'v-輕易', cloze: true, clozeOptions: ['輕易', '困難', '吃力', '辛苦'], word: '輕易', meaning: '不費力氣，很簡單。', example: '有了梯子，就能＿＿拿到高處的書。', img: 'easily.png', options: ['輕易', '蛙蹼', '與眾不同', '耐重'] },
      { id: 'v-飛簷走壁', cloze: true, clozeOptions: ['飛簷走壁', '慢慢吞吞', '呼呼大睡', '東倒西歪'], word: '飛簷走壁', meaning: '能在屋頂和牆面上快速移動，身手很靈活。', example: '電影裡的俠客會＿＿＿＿。', img: 'wall-walk.png', options: ['飛簷走壁', '皮膜', '健將', '構造'] },
      { id: 'v-難如登天', cloze: true, clozeOptions: ['難如登天', '輕而易舉', '易如反掌', '簡簡單單'], word: '難如登天', meaning: '像爬到雲端一樣，非常不容易。', example: '要我一天讀完十本書，簡直＿＿＿＿。', img: 'very-hard.png', options: ['難如登天', '潛進', '看家本領', '肢體'] },
      { id: 'v-輕而易舉', cloze: true, clozeOptions: ['輕而易舉', '難如登天', '千辛萬苦', '費盡力氣'], word: '輕而易舉', meaning: '一點也不費力就做到。', example: '大力士＿＿＿＿的抬起了桌子。', img: 'effortless.png', options: ['輕而易舉', '跳躍', '研究', '蛙蹼'] },
      { id: 'v-研究', cloze: true, clozeOptions: ['研究', '玩耍', '睡覺', '忘記'], word: '研究', meaning: '仔細觀察、想辦法找出答案。', example: '科學家正在＿＿海洋裡的生物。', img: 'research-lab.png', options: ['研究', '輕易', '健將', '飛簷走壁'] },
      { id: 'v-肢體', cloze: true, clozeOptions: ['肢體', '頭髮', '指甲', '牙齒'], word: '肢體', meaning: '人或動物的手腳和身軀。', example: '跳舞時，要讓＿＿放輕鬆。', img: 'limbs.png', options: ['肢體', '難如登天', '腳趾', '靈光一閃'] },
      { id: 'v-耐重', cloze: true, clozeOptions: ['耐重', '易碎', '很輕', '會飛'], word: '耐重', meaning: '能撐住很沉的東西，不會壞掉。', example: '這張鐵桌很＿＿，站上去也不會壞。', img: 'hold-weight.png', options: ['耐重', '構造', '得天獨厚', '潛進'] },
      { id: 'v-身懷絕技', cloze: true, clozeOptions: ['身懷絕技', '一竅不通', '笨手笨腳', '什麼都不會'], word: '身懷絕技', meaning: '擁有別人學不來的厲害本事。', example: '馬戲團的演員個個＿＿＿＿。', img: 'special-talent.png', options: ['身懷絕技', '皮膜', '輕而易舉', '跳躍'] },
      { id: 'v-靈光一閃', cloze: true, clozeOptions: ['靈光一閃', '昏昏欲睡', '一頭霧水', '呆若木雞'], word: '靈光一閃', meaning: '腦中突然出現好點子。', example: '他＿＿＿＿，想到了解題的方法。', img: 'bright-idea.png', options: ['靈光一閃', '研究', '與眾不同', '蛙蹼'] },
      { id: 'v-奇思妙想', cloze: true, clozeOptions: ['奇思妙想', '老舊想法', '壞主意', '無聊念頭'], word: '奇思妙想', meaning: '特別又聰明的點子。', example: '這本書充滿了作者的＿＿＿＿。', img: 'creative-ideas.png', options: ['奇思妙想', '耐重', '腳趾', '健將'] }
    ],
    charwords: [
      { id: 'cw-眾', char: '眾', img: 'cw-audience.png', charMeaning: '很多人。', word: '觀眾', meaning: '看表演或比賽的人。', example: '表演結束，＿＿都站起來拍手。', options: ['觀眾', '領帶', '獨自', '結構'] },
      { id: 'cw-領', char: '領', img: 'cw-necktie.png', charMeaning: '脖子；衣服圍住脖子的地方。', word: '領帶', meaning: '打在襯衫衣領下面的長布條。', example: '爸爸上班前會打上＿＿。', options: ['領帶', '觀眾', '鴨蹼', '舉重'] },
      { id: 'cw-獨', char: '獨', img: 'cw-alone.png', charMeaning: '只有一個。', word: '獨自', meaning: '自己一個人。', example: '他＿＿坐在公園的長椅上。', options: ['獨自', '厚度', '四肢', '牆壁'] },
      { id: 'cw-厚', char: '厚', img: 'cw-thick-book.png', charMeaning: '不薄。', word: '厚度', meaning: '東西有多厚。', example: '量一量這本字典的＿＿。', options: ['厚度', '獨自', '拒絕', '潛水'] },
      { id: 'cw-蹼', char: '蹼', img: 'cw-duck-feet.png', charMeaning: '腳趾間的薄皮。', word: '鴨蹼', meaning: '鴨子腳趾中間連著的薄皮。', example: '小鴨子用＿＿在池塘裡划水。', options: ['鴨蹼', '趾頭', '容易', '觀眾'] },
      { id: 'cw-趾', char: '趾', img: 'cw-stub-toe.png', charMeaning: '腳前面的部分。', word: '趾頭', meaning: '一根一根的腳指頭。', example: '我的腳＿＿踢到桌腳，好痛。', options: ['趾頭', '鴨蹼', '薄膜', '究竟'] },
      { id: 'cw-膜', char: '膜', img: 'cw-egg-film.png', charMeaning: '薄薄的一層皮。', word: '薄膜', meaning: '很薄的一層東西。', example: '剝開雞蛋，可以看到一層＿＿。', options: ['薄膜', '結構', '舉重', '領帶'] },
      { id: 'cw-構', char: '構', img: 'cw-building-frame.png', charMeaning: '組合起來。', word: '結構', meaning: '各部分搭配、組合的方式。', example: '這座橋的＿＿很堅固。', options: ['結構', '薄膜', '獨自', '四肢'] },
      { id: 'cw-潛', char: '潛', img: 'cw-scuba.png', charMeaning: '鑽到水面下。', word: '潛水', meaning: '鑽到水裡面游。', example: '暑假我們去墾丁＿＿看魚。', options: ['潛水', '牆壁', '厚度', '趾頭'] },
      { id: 'cw-易', char: '易', img: 'cw-easy-test.png', charMeaning: '簡單。', word: '容易', meaning: '不難，很簡單。', example: '這個遊戲很＿＿，一學就會。', options: ['容易', '拒絕', '鴨蹼', '結構'] },
      { id: 'cw-壁', char: '壁', img: 'cw-wall-painting.png', charMeaning: '牆。', word: '牆壁', meaning: '房子四周的牆。', example: '＿＿上貼著全班的畫。', options: ['牆壁', '潛水', '觀眾', '究竟'] },
      { id: 'cw-舉', char: '舉', img: 'cw-weightlifting.png', charMeaning: '往上抬。', word: '舉重', meaning: '把很重的槓鈴舉起來的運動。', example: '她是＿＿選手，力氣好大。', options: ['舉重', '容易', '薄膜', '獨自'] },
      { id: 'cw-究', char: '究', img: 'cw-wonder.png', charMeaning: '追查到底。', word: '究竟', meaning: '到底，用來問最後的真相。', example: '這個盒子裡＿＿裝了什麼？', options: ['究竟', '舉重', '領帶', '厚度'] },
      { id: 'cw-肢', char: '肢', img: 'cw-stretch.png', charMeaning: '手和腳。', word: '四肢', meaning: '兩隻手和兩隻腳。', example: '早上起床，先伸展一下＿＿。', options: ['四肢', '究竟', '牆壁', '鴨蹼'] },
      { id: 'cw-絕', char: '絕', img: 'cw-say-no.png', charMeaning: '斷了；不要。', word: '拒絕', meaning: '不答應、不接受。', example: '陌生人給的糖果要＿＿。', options: ['拒絕', '四肢', '趾頭', '潛水'] }
    ],
    idioms: [
      { id: 'i-眾望所歸', situationImg: 'id-class-leader.png',
        anim: { bg: 'school', a: { kid: ['🧒', 50, 55, 16], k1: ['👧', 20, 65, 13], k2: ['👦', 80, 65, 13], crown: ['👑', 50, 28, 11] },
          s: [['班上要選班長。', [['in', 'k1'], ['in', 'k2']]],
            ['大家都覺得他最熱心、最負責。', [['in', 'kid'], ['jump', 'k1'], ['jump', 'k2']]],
            ['全班一起把票投給他。', [['pop', 'crown'], ['bow', 'kid']]]] },
        idiom: '眾望所歸', char: '眾', meaning: '大家都希望由他來擔任，得到眾人的信任。', example: '他做事認真又公平，當上隊長是眾望所歸。', situation: '要選班長了，大家都覺得他最熱心負責，一起把票投給他。',
        fill: { options: ['她每次都幫助同學，當選模範生真是＿＿＿＿。', '他常常欺負別人，沒有人想選他，一點也不是＿＿＿＿。'], clue: '提示：哪一句是說大家都希望他擔任？', explain: '第一句用得對：大家都喜歡她。第二句沒人想選他，正好相反。' } },
      { id: 'i-趾高氣揚', situationImg: 'id-proud.png',
        anim: { bg: 'school', a: { kid: ['😏', 40, 58, 15], medal: ['🏅', 40, 35, 10], k2: ['😕', 75, 62, 13] },
          s: [['他得了跑步第一名。', [['in', 'kid'], ['pop', 'medal']]],
            ['他抬高下巴，大搖大擺的走來走去。', [['mv', 'kid', 55, 58], ['bob', 'kid']]],
            ['同學們看了都不太開心。', [['in', 'k2'], ['shake', 'k2']]]] },
        idiom: '趾高氣揚', char: '趾', meaning: '走路腳抬得高高的，很神氣，形容很驕傲的樣子。', example: '他考了一百分就趾高氣揚，不理別人。', situation: '他得了第一名，就抬高下巴，大搖大擺的走來走去。',
        fill: { options: ['他得獎後＿＿＿＿，好像誰都比不上他。', '她拿了冠軍還是很謙虛，一點也不＿＿＿＿。'], clue: '提示：哪一句是說很驕傲的樣子？', explain: '第一句用得對：得獎後很驕傲。第二句她很謙虛，正好相反。' } },
      { id: 'i-易如反掌', situationImg: 'id-easy.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 80, 58, 14] }, s: { 1: [['bob', 't']] } },
          bg: 'desk', a: { kid: ['😎', 35, 60, 15], hand: ['✋', 62, 50, 13], check: ['✅', 62, 25, 11] },
          s: [['老師出了一題算術題。', [['in', 'kid']]],
            ['他把手掌一翻，就寫出答案。', [['pop', 'hand'], ['spin', 'hand']]],
            ['一點也不費力，答對了。', [['pop', 'check'], ['jump', 'kid']]]] },
        idiom: '易如反掌', char: '易', meaning: '像把手掌翻過來一樣容易，形容事情非常簡單。', example: '對游泳選手來說，游完一圈易如反掌。', situation: '老師出了題目，他就像把手掌翻過來一樣，一下子就答對了。',
        fill: { options: ['對姊姊來說，綁頭髮＿＿＿＿。', '這座山又高又陡，要爬上去一點也不＿＿＿＿。'], clue: '提示：哪一句是說非常簡單？', explain: '第一句用得對：綁頭髮對姊姊很簡單。第二句爬山很難，正好相反。' } },
      { id: 'i-家徒四壁', situationImg: 'id-empty-house.png',
        anim: {
          fix: { bg: 'farm', a: { house: ['🏚️', 64, 56, 26], man: ['🧑', 30, 64, 15], cat: ['🐈', 84, 78, 11] }, at: { man: [34, 62], cat: [84, 78] }, s: { 1: [['in', 'man'], ['bow', 'man'], ['mood', 'man', 'sad']], 2: [['shake', 'man'], ['shine', 'house'], ['mood', 'man', 'sad']], 3: [['in', 'cat'], ['bob', 'cat'], ['mood', 'man', 'happy']] } },
          bg: 'room', a: { man: ['🧑', 50, 60, 15], cat: ['🐈', 75, 70, 11] },
          s: [['他的家裡很窮。', [['in', 'man']]],
            ['屋子裡只剩下四面牆，什麼家具也沒有。', [['shake', 'man']]],
            ['只有一隻小貓陪著他。', [['in', 'cat'], ['bob', 'cat']]]] },
        idiom: '家徒四壁', char: '壁', meaning: '家裡只剩四面牆壁，形容非常貧窮。', example: '他小時候家徒四壁，長大後努力工作，生活才變好。', situation: '他家很窮，屋子裡只剩四面牆，什麼家具也沒有。',
        fill: { options: ['故事裡的書生＿＿＿＿，卻每天認真讀書。', '他家有大電視、大沙發，什麼都有，不是＿＿＿＿。'], clue: '提示：哪一句是說非常貧窮？', explain: '第一句用得對：書生很窮。第二句家裡什麼都有，正好相反。' } },
      { id: 'i-舉棋不定', situationImg: 'id-cant-decide.png',
        anim: { bg: 'desk', a: { kid: ['🤔', 35, 58, 15], piece: ['♟️', 62, 60, 12] },
          s: [['他在下棋，輪到他走了。', [['in', 'kid'], ['pop', 'piece']]],
            ['他拿起棋子，又放下來。', [['jump', 'piece'], ['fall', 'piece']]],
            ['想了好久，還是不知道要走哪一步。', [['wig', 'kid']]]] },
        idiom: '舉棋不定', char: '舉', meaning: '拿著棋子不知道要下在哪裡，比喻做事猶豫，拿不定主意。', example: '要選哪一本書，他舉棋不定，想了好久。', situation: '他拿起棋子又放下，想了好久，還是不知道要走哪一步。',
        fill: { options: ['冰淇淋有十種口味，妹妹＿＿＿＿，選不出來。', '他一看到菜單，馬上就決定好了，一點也不＿＿＿＿。'], clue: '提示：哪一句是說拿不定主意？', explain: '第一句用得對：妹妹選不出來。第二句馬上就決定，正好相反。' } },
      { id: 'i-拍案叫絕', situationImg: 'id-amazing-show.png',
        anim: { bg: 'room', a: { magic: ['🎩', 35, 58, 14], dove: ['🕊️', 35, 30, 11], kid: ['🤩', 70, 60, 14] },
          s: [['魔術師拿出一頂帽子。', [['pop', 'magic']]],
            ['帽子裡竟然飛出一隻鴿子。', [['pop', 'dove'], ['mv', 'dove', 55, 20]]],
            ['觀眾看了拍著桌子大叫：「太棒了！」', [['in', 'kid'], ['jump', 'kid']]]] },
        idiom: '拍案叫絕', char: '絕', meaning: '拍著桌子大聲叫好，形容非常讚賞。', example: '這部電影的結局太精采了，讓人拍案叫絕。', situation: '魔術師的帽子裡飛出鴿子，觀眾看了拍著桌子大叫太棒了。',
        fill: { options: ['他想出的好點子，讓大家＿＿＿＿。', '這個表演很無聊，大家都快睡著了，沒有人＿＿＿＿。'], clue: '提示：哪一句是說大家非常讚賞？', explain: '第一句用得對：大家都覺得點子很好。第二句很無聊，正好相反。' } }
    ],
    fix: [
      { id: 'fx-眾', char: '眾', wrong: '聚', sentence: '這場表演吸引了很多觀眾。', options: ['眾', '聚', '罪'], clue: '這裡是說看表演的人，想一想，哪一個字的下面像三個人？', explain: '要改成「眾」。看表演的人是「觀眾」；「聚」是聚會的聚。' },
      { id: 'fx-領', char: '領', wrong: '嶺', sentence: '他的衣領沾到了墨水。', options: ['領', '嶺', '鈴'], clue: '這裡是說衣服圍住脖子的地方，想一想，哪一個字的右邊是「頁」？', explain: '要改成「領」。衣服圍住脖子的地方是「衣領」；「嶺」是山嶺的嶺。' },
      { id: 'fx-獨', char: '獨', wrong: '燭', sentence: '貓咪獨自在窗邊晒太陽。', options: ['獨', '燭', '濁'], clue: '這裡是說自己一個，想一想，哪一個字的左邊是犬字旁？', explain: '要改成「獨」。自己一個是「獨自」；「燭」是蠟燭的燭。' },
      { id: 'fx-厚', char: '厚', wrong: '原', sentence: '冬天要穿厚外套。', options: ['厚', '原', '后'], clue: '這裡是說不薄，想一想，哪一個字的裡面是「日」和「子」？', explain: '要改成「厚」。不薄是「厚」；「原」是原來的原。' },
      { id: 'fx-蹼', char: '蹼', wrong: '撲', sentence: '天鵝的腳上也有蹼。', options: ['蹼', '撲', '僕'], clue: '這裡是說腳趾間的薄皮，想一想，哪一個字的左邊是足字旁？', explain: '要改成「蹼」。腳趾間的薄皮是「蹼」；「撲」是撲過來的撲。' },
      { id: 'fx-趾', char: '趾', wrong: '址', sentence: '他用腳趾夾起一支筆。', options: ['趾', '址', '扯'], clue: '這裡是說腳前面的部分，想一想，哪一個字的左邊是足字旁？', explain: '要改成「趾」。腳前面的部分是「腳趾」；「址」是地址的址。' },
      { id: 'fx-膜', char: '膜', wrong: '模', sentence: '手機螢幕上貼了一層保護膜。', options: ['膜', '模', '摸'], clue: '這裡是說薄薄的一層，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「膜」。薄薄的一層是「膜」；「模」是模型的模。' },
      { id: 'fx-構', char: '構', wrong: '購', sentence: '鳥巢的構造很特別。', options: ['構', '購', '溝'], clue: '這裡是說組合的樣子，想一想，哪一個字的左邊是木字旁？', explain: '要改成「構」。組合的樣子是「構造」；「購」是購物的購。' },
      { id: 'fx-潛', char: '潛', wrong: '替', sentence: '小鴨子潛到水底找食物。', options: ['潛', '替', '滑'], clue: '這裡是說鑽到水面下，想一想，哪一個字的左邊是三點水？', explain: '要改成「潛」。鑽到水面下是「潛」；「替」是代替的替。' },
      { id: 'fx-易', char: '易', wrong: '場', sentence: '這個問題很容易回答。', options: ['易', '場', '楊'], clue: '這裡是說很簡單，想一想，哪一個字的左邊沒有部首？', explain: '要改成「易」。很簡單是「容易」；「場」是操場的場。' },
      { id: 'fx-壁', char: '壁', wrong: '避', sentence: '牆壁上掛著一幅全家福。', options: ['壁', '避', '臂'], clue: '這裡是說牆，想一想，哪一個字的下面是「土」？', explain: '要改成「壁」。牆是「牆壁」；「避」是躲避的避。' },
      { id: 'fx-舉', char: '舉', wrong: '與', sentence: '請你舉起右手。', options: ['舉', '與', '興'], clue: '這裡是說往上抬，想一想，哪一個字的下面是「手」？', explain: '要改成「舉」。往上抬是「舉」；「與」是我與你的與。' },
      { id: 'fx-究', char: '究', wrong: '空', sentence: '哥哥在研究星星。', options: ['究', '空', '穿'], clue: '這裡是說仔細找出答案，想一想，哪一個字的下面是「九」？', explain: '要改成「究」。仔細找出答案是「研究」；「空」是天空的空。' },
      { id: 'fx-肢', char: '肢', wrong: '枝', sentence: '螃蟹有好多隻肢腳。', options: ['肢', '枝', '技'], clue: '這裡是說手腳，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「肢」。手腳是「肢」；「枝」是樹枝的枝。' },
      { id: 'fx-絕', char: '絕', wrong: '純', sentence: '這道菜的味道真是一絕。', options: ['絕', '純', '紀'], clue: '這裡是說最好、沒人比得上，想一想，哪一個字的右邊是「色」？', explain: '要改成「絕」。最好是「一絕」；「純」是單純的純。' }
    ],
    similar: [
      { id: 's1', meaning: '「腳＿」是腳前面一根一根的部分。', sentence: '我的腳＿好冰。', frame: '腳＿', options: ['趾', '址'], answer: '趾', clue: '提示：這個字的左邊是足字旁。', explain: '答案是「趾」；「址」是地址的址，左邊是土字旁。' },
      { id: 's2', meaning: '「地＿」是房子在哪裡的說明，寫在信封上。', sentence: '請在信封寫上地＿。', frame: '地＿', options: ['址', '趾'], answer: '址', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「址」；「趾」是腳趾的趾，左邊是足字旁。' },
      { id: 's3', meaning: '「薄＿」是很薄的一層東西。', sentence: '蛋殼裡有一層薄＿。', frame: '薄＿', options: ['膜', '模'], answer: '膜', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「膜」；「模」是模型的模，左邊是木字旁。' },
      { id: 's4', meaning: '「＿型」是照著真的東西做的小樣子。', sentence: '哥哥做了一架飛機＿型。', frame: '＿型', options: ['模', '膜'], answer: '模', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「模」；「膜」是薄膜的膜，左邊是肉字旁。' },
      { id: 's5', meaning: '「結＿」是各部分搭配組合的方式。', sentence: '這座橋的結＿很堅固。', frame: '結＿', options: ['構', '購'], answer: '構', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「構」；「購」是購物的購，左邊是貝字旁。' },
      { id: 's6', meaning: '「＿物」是去商店買東西。', sentence: '媽媽去百貨公司＿物。', frame: '＿物', options: ['購', '構'], answer: '購', clue: '提示：這個字的左邊是貝字旁。', explain: '答案是「購」；「構」是結構的構，左邊是木字旁。' },
      { id: 's7', meaning: '「四＿」是兩隻手和兩隻腳。', sentence: '起床先伸展四＿。', frame: '四＿', options: ['肢', '枝'], answer: '肢', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「肢」；「枝」是樹枝的枝，左邊是木字旁。' },
      { id: 's8', meaning: '「樹＿」是從樹幹分出去的細細部分。', sentence: '小鳥停在樹＿上。', frame: '樹＿', options: ['枝', '肢'], answer: '枝', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「枝」；「肢」是四肢的肢，左邊是肉字旁。' },
      { id: 's9', meaning: '「牆＿」是房子四周的牆。', sentence: '牆＿上掛著時鐘。', frame: '牆＿', options: ['壁', '避'], answer: '壁', clue: '提示：這個字的下面是「土」。', explain: '答案是「壁」；「避」是躲避的避，外面是「辶」。' },
      { id: 's10', meaning: '「躲＿」是躲起來，不讓東西碰到。', sentence: '下大雨了，快去屋簷下躲＿。', frame: '躲＿', options: ['避', '壁'], answer: '避', clue: '提示：這個字的外面是「辶」。', explain: '答案是「避」；「壁」是牆壁的壁，下面是「土」。' },
      { id: 's11', meaning: '「＿自」是自己一個人。', sentence: '他＿自走回家。', frame: '＿自', options: ['獨', '燭'], answer: '獨', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「獨」；「燭」是蠟燭的燭，左邊是火字旁。' },
      { id: 's12', meaning: '「蠟＿」是點火會發光、生日蛋糕上會插的東西。', sentence: '蛋糕上插著十根蠟＿。', frame: '蠟＿', options: ['燭', '獨'], answer: '燭', clue: '提示：這個字的左邊是火字旁。', explain: '答案是「燭」；「獨」是獨自的獨，左邊是犬字旁。' }
    ],
    listen: [
      { id: 'l1', text: '最拿手、最厲害的技能。', answer: 0, options: [{ text: '看家本領', img: 'best-skill.png' }, { text: '奇思妙想', img: 'creative-ideas.png' }, { text: '構造', img: 'structure.png' }, { text: '腳趾', img: 'toes.png' }] },
      { id: 'l2', text: '生下來就有特別好的條件。', answer: 0, options: [{ text: '得天獨厚', img: 'gifted.png' }, { text: '與眾不同', img: 'unique.png' }, { text: '難如登天', img: 'very-hard.png' }, { text: '皮膜', img: 'membrane.png' }] },
      { id: 'l3', text: '各部分怎麼組合、排列起來的樣子。', answer: 0, options: [{ text: '構造', img: 'structure.png' }, { text: '肢體', img: 'limbs.png' }, { text: '健將', img: 'champion.png' }, { text: '潛進', img: 'dive.png' }] },
      { id: 'l4', text: '整個身體鑽到水面下面。', answer: 0, options: [{ text: '潛進', img: 'dive.png' }, { text: '跳躍', img: 'frog-jump.png' }, { text: '研究', img: 'research-lab.png' }, { text: '耐重', img: 'hold-weight.png' }] },
      { id: 'l5', text: '一點也不費力就做到。', answer: 0, options: [{ text: '輕而易舉', img: 'effortless.png' }, { text: '難如登天', img: 'very-hard.png' }, { text: '身懷絕技', img: 'special-talent.png' }, { text: '蛙蹼', img: 'frog-web.png' }] },
      { id: 'l6', text: '仔細觀察、想辦法找出答案。', answer: 0, options: [{ text: '研究', img: 'research-lab.png' }, { text: '輕易', img: 'easily.png' }, { text: '腳趾', img: 'toes.png' }, { text: '飛簷走壁', img: 'wall-walk.png' }] },
      { id: 'l7', text: '擁有別人學不來的厲害本事。', answer: 0, options: [{ text: '身懷絕技', img: 'special-talent.png' }, { text: '靈光一閃', img: 'bright-idea.png' }, { text: '得天獨厚', img: 'gifted.png' }, { text: '構造', img: 'structure.png' }] },
      { id: 'l8', text: '腦中突然出現好點子。', answer: 0, options: [{ text: '靈光一閃', img: 'bright-idea.png' }, { text: '看家本領', img: 'best-skill.png' }, { text: '皮膜', img: 'membrane.png' }, { text: '肢體', img: 'limbs.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子（疊字）', noun: '什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出它的樣子，說說看。',
      /* 短語一：一＋量詞＋AA 的＋什麼（課文的「一層薄薄的皮膜」，這裡換成自己寫的例子） */
      intro: { example: '一層薄薄的冰', img: 'pl-thin-ice.png',
        parts: [{ text: '一層' }, { text: '薄薄', role: '樣子（疊字）' }, { text: '的' }, { text: '冰', role: '什麼' }],
        explain: '先說數量，再用疊字說出樣子，加上「的」，最後說是什麼東西。' },
      pick: [
        { id: 'ph1', img: 'pl-thin-ice.png', before: '一層', join: '的', noun: '冰', ask: '一層怎麼樣的冰', look: '再看看圖片，水面上的冰一踩就會破。', options: ['薄薄', '厚厚', '高高', '圓圓'], clue: '提示：冰一點也不厚。', explain: '答案是「薄薄」，是「一層薄薄的冰」。' },
        { id: 'ph2', img: 'pl-long-tail.png', before: '一條', join: '的', noun: '尾巴', ask: '一條怎麼樣的尾巴', look: '再看看圖片，猴子的尾巴好長，可以捲住樹枝。', options: ['長長', '短短', '圓圓', '方方'], clue: '提示：尾巴很長。', explain: '答案是「長長」，是「一條長長的尾巴」。' },
        { id: 'ph3', img: 'pl-soft-fur.png', before: '一身', join: '的', noun: '毛', ask: '一身怎麼樣的毛', look: '再看看圖片，小兔子的毛摸起來好舒服。', options: ['軟軟', '硬硬', '刺刺', '尖尖'], clue: '提示：毛摸起來很舒服。', explain: '答案是「軟軟」，是「一身軟軟的毛」。' },
        { id: 'ph4', img: 'pl-big-eyes.png', before: '一雙', join: '的', noun: '眼睛', ask: '一雙怎麼樣的眼睛', look: '再看看圖片，青蛙的眼睛又圓又大。', options: ['大大', '小小', '細細', '扁扁'], clue: '提示：眼睛很大。', explain: '答案是「大大」，是「一雙大大的眼睛」。' },
        { id: 'ph5', img: 'pl-sharp-claws.png', before: '一排', join: '的', noun: '爪子', ask: '一排怎麼樣的爪子', look: '再看看圖片，老鷹的爪子又尖又利。', options: ['尖尖', '圓圓', '軟軟', '胖胖'], clue: '提示：爪子很尖。', explain: '答案是「尖尖」，是「一排尖尖的爪子」。' },
        { id: 'ph6', img: 'pl-thick-shell.png', before: '一個', join: '的', noun: '殼', ask: '一個怎麼樣的殼', look: '再看看圖片，烏龜的殼又硬又厚。', options: ['厚厚', '薄薄', '軟軟', '細細'], clue: '提示：殼一點也不薄。', explain: '答案是「厚厚」，是「一個厚厚的殼」。' }
      ],
      say: [],
      /* 第二個短語：A來A去＋的＋什麼（課文的壁虎「來去自如」） */
      phrase2: {
        intro: { example: '爬來爬去的壁虎', img: 'pq-gecko.png',
          parts: [{ text: '爬來爬去', role: '怎麼樣' }, { text: '的' }, { text: '壁虎', role: '什麼' }],
          explain: '把一個動作說兩次，中間加「來」「去」，加上「的」，最後說是什麼。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-gecko.png', before: '', join: '的', noun: '壁虎', ask: '怎麼樣的壁虎', look: '再看看圖片，壁虎在牆上一下往左、一下往右爬。', options: ['爬來爬去', '游來游去', '飛來飛去', '滾來滾去'], clue: '提示：壁虎在牆上做什麼動作？', explain: '答案是「爬來爬去」，完整的短語是「爬來爬去的壁虎」。' },
          { id: 'p2-pq2', img: 'pq-frog-jump.png', before: '', join: '的', noun: '青蛙', ask: '怎麼樣的青蛙', look: '再看看圖片，青蛙在荷葉上跳過來、跳過去。', options: ['跳來跳去', '飛來飛去', '游來游去', '爬來爬去'], clue: '提示：青蛙在荷葉上做什麼動作？', explain: '答案是「跳來跳去」，完整的短語是「跳來跳去的青蛙」。' },
          { id: 'p2-pq3', img: 'pq-butterfly.png', before: '', join: '的', noun: '蝴蝶', ask: '怎麼樣的蝴蝶', look: '再看看圖片，蝴蝶在花叢裡到處飛。', options: ['飛來飛去', '爬來爬去', '跳來跳去', '跑來跑去'], clue: '提示：蝴蝶在花叢裡做什麼動作？', explain: '答案是「飛來飛去」，完整的短語是「飛來飛去的蝴蝶」。' },
          { id: 'p2-pq4', img: 'pq-fish.png', before: '', join: '的', noun: '小魚', ask: '怎麼樣的小魚', look: '再看看圖片，小魚在水裡到處游。', options: ['游來游去', '飛來飛去', '跑來跑去', '跳來跳去'], clue: '提示：小魚在水裡做什麼動作？', explain: '答案是「游來游去」，完整的短語是「游來游去的小魚」。' },
          { id: 'p2-pq5', img: 'pq-puppy-run.png', before: '', join: '的', noun: '小狗', ask: '怎麼樣的小狗', look: '再看看圖片，小狗在草地上一下跑過來、一下跑過去。', options: ['跑來跑去', '游來游去', '飛來飛去', '爬來爬去'], clue: '提示：小狗在草地上做什麼動作？', explain: '答案是「跑來跑去」，完整的短語是「跑來跑去的小狗」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-gecko.png', parts: ['爬來爬去', '的', '壁虎'] },
          { id: 'pq2', img: 'pq-frog-jump.png', parts: ['跳來跳去', '的', '青蛙'] },
          { id: 'pq3', img: 'pq-butterfly.png', parts: ['飛來飛去', '的', '蝴蝶'] },
          { id: 'pq4', img: 'pq-fish.png', parts: ['游來游去', '的', '小魚'] },
          { id: 'pq5', img: 'pq-puppy-run.png', parts: ['跑來跑去', '的', '小狗'] }
        ]
      },
      words: [
        { word: '觀察', meaning: '用眼睛仔細的看，注意它的變化。', img: 'observe.png' },
        { word: '發明', meaning: '想出以前沒有的新東西或新方法。', img: 'invent.png' }
      ],
      choose: [
        { id: 'pw1', word: '觀察', options: ['我每天觀察豆芽長高了多少。', '我觀察了一碗湯喝下去。'], clue: '提示：想一想，「觀察」是不是仔細看、注意變化？', explain: '第一句用得對：每天仔細看豆芽。「觀察了一碗湯喝下去」說不通。' },
        { id: 'pw2', word: '發明', options: ['愛迪生發明了電燈。', '我發明了一頓午餐吃掉。'], clue: '提示：想一想，「發明」是不是想出以前沒有的新東西？', explain: '第一句用得對：電燈是新東西。吃午餐不是發明。' }
      ],
      make: [
        { id: 'pm1', word: '觀察', clue: '提示：想想看，你觀察過什麼動物或植物？', model: '我觀察螞蟻排隊搬食物，發現牠們很團結。' },
        { id: 'pm2', word: '發明', clue: '提示：想想看，你想發明什麼東西？', model: '我想發明會自己整理房間的機器人。' }
      ]
    },
    pattern: [
      { key: 'budan', id: 'bd', title: '不但……，還……', img: 'budan.png',
        meaning: '「不但」先說一個好處，「還」說另一個更進一步的好處。',
        examples: ['蛙鞋不但讓人游得快，還讓人游得更輕鬆。'],
        match: [
          { id: 'pt-bd-m1', img: 'pt-gecko-climb.png', front: '壁虎不但會爬牆，', options: ['還能倒掛在天花板上。', '還是一顆小小的石頭。', '還會開著汽車去上班。'], clue: '提示：壁虎還有什麼更厲害的本領？', explain: '答案是「還能倒掛在天花板上」：比爬牆更厲害。' },
          { id: 'pt-bd-m2', img: 'pt-bike-good.png', front: '騎腳踏車不但能運動，', options: ['還能減少空氣汙染。', '還能讓天空變紅。', '還會長出翅膀。'], clue: '提示：騎腳踏車還有什麼更好的地方？', explain: '答案是「還能減少空氣汙染」：運動之外還能保護環境。' },
          { id: 'pt-bd-m3', img: 'pt-dolphin-show.png', front: '海豚不但游得很快，', options: ['還會跳出水面翻跟斗。', '還住在很熱的沙漠裡。', '還會爬到高高的樹上。'], clue: '提示：海豚還會什麼更厲害的事？', explain: '答案是「還會跳出水面翻跟斗」：游得快之外還會表演。' }
        ],
        conj: [
          { id: 'pt-bd-c1', full: '這種膠帶不但很環保，還很耐重。', img: 'pt-gecko-tape.png', sentence: '這種膠帶＿＿很環保，＿很耐重。', options: ['不但……還……', '只要……就……', '因為……所以……'], clue: '提示：先說一個好處，再說更進一步的好處。數數看有幾個空格。', explain: '答案是「不但……還……」：膠帶有兩個好處。' },
          { id: 'pt-bd-c2', full: '妹妹不但會游泳，還會潛水。', img: 'pt-girl-dive.png', sentence: '妹妹＿＿會游泳，＿會潛水。', options: ['不但……還……', '只要……就……', '因為……所以……'], clue: '提示：先說一個本領，再說更厲害的本領。數數看有幾個空格。', explain: '答案是「不但……還……」：妹妹會游泳，更會潛水。' },
          { id: 'pt-bd-c3', full: '青蛙不但會跳，還是游泳健將。', img: 'pt-frog-swim.png', sentence: '青蛙＿＿會跳，＿是游泳健將。', options: ['不但……還……', '只要……就……', '因為……所以……'], clue: '提示：先說一個本領，再說另一個更厲害的本領。數數看有幾個空格。', explain: '答案是「不但……還……」：青蛙會跳，也很會游泳。' }
        ],
        half: [
          { id: 'pt-bd-h1', front: '多喝水不但對身體好，', clue: '提示：多喝水還有什麼更好的地方？記得要說「還」。', model: '還可以讓皮膚更漂亮。' },
          { id: 'pt-bd-h2', front: '我的小狗不但會握手，', clue: '提示：小狗還會什麼更厲害的？記得要說「還」。', model: '還會幫我撿報紙。' }
        ],
        whole: [
          { id: 'pt-bd-w1', clue: '提示：先用「不但」說一個好處，再用「還」說更進一步的好處。', model: '這本書不但很有趣，還讓我學到很多動物知識。' }
        ] },
      { key: 'zhiyao', id: 'zy', title: '只要……，就……', img: 'zhiyao.png',
        meaning: '「只要」說出一個條件，「就」說出做到以後會有的結果。',
        examples: ['只要仔細觀察，就能發現動物的祕密。'],
        match: [
          { id: 'pt-zy-m1', img: 'pt-practice-piano.png', front: '只要每天練習，', options: ['就能把琴彈得更好。', '就會變成一頭大象。', '天空就會下起大雨。'], clue: '提示：每天練習，會有什麼結果？', explain: '答案是「就能把琴彈得更好」：做到條件，就有好結果。' },
          { id: 'pt-zy-m2', img: 'pt-fins.png', front: '只要穿上蛙鞋，', options: ['就能游得像青蛙一樣快。', '就能像小鳥一樣飛上天。', '就會變成一條真正的魚。'], clue: '提示：穿上蛙鞋，會有什麼結果？', explain: '答案是「就能游得像青蛙一樣快」：穿上蛙鞋的結果。' },
          { id: 'pt-zy-m3', img: 'pt-water-plant.png', front: '只要按時澆水，', options: ['小花就會長得很好。', '小花就會開口說話。', '小花就會到處跑步。'], clue: '提示：按時澆水，小花會怎麼樣？', explain: '答案是「小花就會長得很好」：做到條件的結果。' }
        ],
        conj: [
          { id: 'pt-zy-c1', full: '只要下雨，蝸牛就會爬出來。', img: 'pt-snail-rain.png', sentence: '＿＿下雨，蝸牛＿會爬出來。', options: ['只要……就……', '不但……還……', '因為……所以……'], clue: '提示：前面是條件，後面是結果。數數看有幾個空格。', explain: '答案是「只要……就……」：下雨了，蝸牛就出來。' },
          { id: 'pt-zy-c2', full: '只要用心探索，就能找到好點子。', img: 'pt-explore.png', sentence: '＿＿用心探索，＿能找到好點子。', options: ['只要……就……', '不但……還……', '因為……所以……'], clue: '提示：前面是條件，後面是結果。數數看有幾個空格。', explain: '答案是「只要……就……」：做到條件，就有結果。' },
          { id: 'pt-zy-c3', full: '只要按下開關，電燈就會亮。', img: 'pt-light-switch.png', sentence: '＿＿按下開關，電燈＿會亮。', options: ['只要……就……', '不但……還……', '因為……所以……'], clue: '提示：前面是條件，後面是結果。數數看有幾個空格。', explain: '答案是「只要……就……」：按下開關，燈就亮。' }
        ],
        half: [
          { id: 'pt-zy-h1', front: '只要大家一起合作，', clue: '提示：大家合作，會有什麼結果？記得要說「就」。', model: '就能很快把教室打掃乾淨。' },
          { id: 'pt-zy-h2', front: '只要早點睡覺，', clue: '提示：早點睡，會有什麼結果？記得要說「就」。', model: '就不會在上課時打瞌睡。' }
        ],
        whole: [
          { id: 'pt-zy-w1', clue: '提示：先用「只要」說出條件，再用「就」說出結果。', model: '只要每天讀一點書，就能學到很多新知識。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把動物或東西寫得像人一樣，會說話、會想事情。', example: '課文裡的青蛙和壁虎像人一樣當老師，還用「我」介紹自己的本領。',
          show: { sentence: '青蛙老師挺起胸膛說：「我是游泳健將！」', mark: ['挺起胸膛說'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '壁虎老師笑著說：「爬牆一點也不難。」', answer: true, mark: ['笑著說'], clue: '提示：壁虎會不會像人一樣笑著說話？', explain: '是擬人：壁虎不會說話，這句把壁虎寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '壁虎在牆上爬。', answer: false, clue: '提示：這句話有沒有把壁虎寫得像人一樣？', explain: '不是擬人：這句只說壁虎在爬，沒有寫得像人。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['老鷹老師認真的教大家怎麼飛。', '老鷹在天上飛。'], mark: ['認真的教大家'], clue: '提示：哪一句把老鷹寫得像人一樣？', explain: '「老鷹老師認真的教大家怎麼飛」是擬人：老鷹像人一樣會教書。' },
            { id: 'rh-pe-p2', options: ['小螞蟻開心的唱著搬家歌。', '小螞蟻在搬食物。'], mark: ['開心的唱著'], clue: '提示：哪一句的螞蟻會做人才會做的事？', explain: '「小螞蟻開心的唱著搬家歌」是擬人：螞蟻像人一樣會唱歌。' },
            { id: 'rh-pe-p3', options: ['烏龜慢條斯理的說：「別急，慢慢來。」', '烏龜爬得很慢。', '烏龜的殼很硬。'], mark: ['慢條斯理的說'], clue: '提示：哪一句的烏龜像人一樣說話？', explain: '「烏龜慢條斯理的說」是擬人：烏龜像人一樣說話。' },
            { id: 'rh-pe-p4', options: ['蜘蛛老師驕傲的展示牠的網。', '蜘蛛在結網。', '蜘蛛網很細。'], mark: ['驕傲的展示'], clue: '提示：哪一句把蜘蛛寫得像人一樣？', explain: '「蜘蛛老師驕傲的展示牠的網」是擬人：蜘蛛像人一樣會驕傲。' },
            { id: 'rh-pe-p5', options: ['蝙蝠老師在黑板上畫出聲波。', '蝙蝠晚上才出來。', '蝙蝠會飛。', '蝙蝠住在山洞。'], mark: ['在黑板上畫出'], clue: '提示：哪一句的蝙蝠會做人才會做的事？', explain: '「蝙蝠老師在黑板上畫出聲波」是擬人：蝙蝠像人一樣會上課。' },
            { id: 'rh-pe-p6', options: ['小鴨子拍拍胸脯說：「我也有蹼！」', '小鴨子在游泳。', '小鴨子是黃色的。', '池塘裡有小鴨子。'], mark: ['拍拍胸脯說'], clue: '提示：哪一句把小鴨子寫得像人一樣？', explain: '「小鴨子拍拍胸脯說」是擬人：小鴨子像人一樣說話。' }
          ] },
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇，想知道答案。', example: '課文一開始就問讀者有沒有聽過這所學校，用問句讓人好奇想讀下去。',
          show: { sentence: '你知道壁虎為什麼不會從牆上掉下來嗎？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道青蛙為什麼游得那麼快嗎？', answer: true, clue: '提示：這句話有沒有用問句，引起別人的好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '青蛙游得很快。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['蝙蝠在黑暗中怎麼找路呢？', '蝙蝠晚上出來。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「蝙蝠在黑暗中怎麼找路呢？」是設問：用問句引起好奇。' },
            { id: 'rh-qu-p2', options: ['你聽過會發光的魚嗎？', '海裡有很多魚。'], clue: '提示：哪一句有問號，讓人想知道答案？', explain: '「你聽過會發光的魚嗎？」是設問。' },
            { id: 'rh-qu-p3', options: ['為什麼蜂巢都是六角形？', '蜜蜂會做蜂蜜。', '蜂巢掛在樹上。'], clue: '提示：哪一句是在問問題？', explain: '「為什麼蜂巢都是六角形？」是設問：讓人想知道原因。' },
            { id: 'rh-qu-p4', options: ['貓咪的鬍鬚有什麼用處？', '貓咪有鬍鬚。', '貓咪很可愛。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「貓咪的鬍鬚有什麼用處？」是設問。' },
            { id: 'rh-qu-p5', options: ['鳥兒的翅膀藏著什麼祕密？', '鳥兒在飛。', '鳥兒有翅膀。', '天上有鳥。'], clue: '提示：哪一句有問號，讓人想知道答案？', explain: '「鳥兒的翅膀藏著什麼祕密？」是設問。' },
            { id: 'rh-qu-p6', options: ['你想不想跟動物老師學本領？', '動物很厲害。', '我喜歡動物，很多種的動物我全部都很喜歡。', '學校有很多老師。'], clue: '提示：哪一句是在問問題？', explain: '「你想不想跟動物老師學本領？」是設問。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '海豚老師搖著尾巴說：「跟我一起游吧！」', answer: '擬人', mark: ['搖著尾巴說'], clue: '提示：海豚會不會像人一樣說話？', explain: '答案是「擬人」：海豚像人一樣會說話。' },
        { id: 'rh2', sentence: '大象老師耐心的教小朋友用鼻子噴水。', answer: '擬人', mark: ['耐心的教'], clue: '提示：大象有沒有做人才會做的事？', explain: '答案是「擬人」：大象像人一樣會教書。' },
        { id: 'rh3', sentence: '你知道蛙鞋是學誰發明的嗎？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh4', sentence: '壁虎的腳到底有什麼祕密呢？', answer: '設問', clue: '提示：句子的最後有沒有問號？是不是在問問題？', explain: '答案是「設問」：用問句引起好奇。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S08 = d; }
})(this);

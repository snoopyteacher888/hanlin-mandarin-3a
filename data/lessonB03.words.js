/* 三下第 3 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼，不放課文 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['郭韋齊、作者和家人', '王羲之和王獻之', '醫生、護理師和病人', '警察、司機和路人'], paras: [1, 2], why: '作者全家去看表演，表演的姐姐就是郭韋齊。' },
      { id: 'wh-shi', key: '事', options: ['韋齊沒有手腳，還是努力跳舞、彈琴', '韋齊和朋友去海邊撿貝殼', '韋齊一家人搬到熱鬧的城市', '韋齊參加學校的跑步比賽'], paras: [2, 3], why: '韋齊失去手腳以後，重新學習生活，也重新學跳舞、彈琴。' },
      { id: 'wh-time', key: '時', options: ['從韋齊七歲到長大以後', '韋齊一百歲的時候', '一個下大雪的晚上', '學校放暑假的那一天'], paras: [2, 4], why: '韋齊七歲時生病，長大後還不停的挑戰自己。' },
      { id: 'wh-di', key: '地', options: ['舞臺、玉山和日月潭', '熱鬧的夜市裡面', '學校的圖書館', '動物園的猴子區'], paras: [1, 4], why: '作者在舞臺下看表演；長大的韋齊爬上玉山、游過日月潭。' },
      { id: 'wh-wu', key: '物', options: ['舞蹈和琴', '風箏、皮球和跳繩', '書包、課本和便當', '紅包和平板電腦'], paras: [1, 3], why: '韋齊用膝蓋跳舞，用腕骨彈琴。' }
    ],
    /* 理解提問的分類（照課本「閱讀理解提問」學習單）：extract 提取訊息、infer 推論訊息、interpret 詮釋整合、evaluate 比較評估。
       只放題號，不放課文 */
    quizLevels: { qa: 'extract', qb: 'extract', qd: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qc: 'infer', qe: 'infer',
      qi: 'interpret', qj: 'interpret', k1: 'evaluate', k2: 'evaluate' },
    /* 詮釋整合、比較評估的鷹架：think 是「想一想」的兩個步驟（不說答案），why 是「老師教你」的說明。不放課文原句 */
    quizHelp: {
      qi: { think: ['韋齊練舞、彈琴的時候，手腳會怎麼樣？她有沒有停下來？', '長大以後，她又去做了哪些很難的事？'], why: '韋齊練習時會很痛，可是她一直不放棄；長大後還去爬高山、騎車環臺、游過大湖。遇到困難一直努力，就是很有毅力。' },
      qj: { think: ['作者在最後一段說，韋齊克服了什麼？', '韋齊克服困難以後，做了什麼事？'], why: '韋齊克服了身體上的不方便，去做自己喜歡的事。作者想學的，就是這種不怕困難、努力做自己喜歡的事的精神。' }
    },
    /* 「說說看」改成選選看：good 兩個合理的想法、bad 兩個不合理的，why 是老師教你的說明。不放課文原句 */
    talkChoices: {
      k1: { good: ['我佩服她很痛也不放棄。', '我佩服她敢去爬高山、游大湖。'], bad: ['我佩服她每天都在睡覺。', '我佩服她一遇到困難就放棄。'], why: '韋齊練習時很痛也不停下來，還一直挑戰很難的事，這是最讓人佩服的地方。睡覺、放棄，課文裡都沒有說到。' },
      k2: { good: ['我學騎車常跌倒，但我一直練習。', '我背九九乘法很難，就每天背一點。'], bad: ['我遇到困難，就請別人全部幫我做。', '我覺得太難了，就再也不做了。'], why: '克服困難，要像韋齊一樣自己想辦法、一直練習。都請別人做，或是直接放棄，就沒有克服困難。' }
    },
    hanzi: [
      { id: 'h-膝', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['桼', 's', '']] }, char: '膝', zhuyin: 'ㄒㄧ', radical: '肉', strokes: 15, words: ['膝蓋', '護膝'], say: '膝，膝蓋的膝', cloze: '護＿', img: 'knee.png', options: ['膝', '漆', '膠', '腰'], clue: '這個字的左邊是肉字旁，右邊是「桼」。', explain: '答案是「膝」；「漆」的左邊是三點水，「膠」的右邊是「翏」，「腰」的右邊是「要」。', parts: ['月', '桼'], story: '左邊的「月」是肉字旁，和身體有關，右邊的「桼」念起來像「膝」。大腿和小腿中間會彎的地方，就是「膝」。', sentence: '我跌倒了，膝蓋擦破一點皮。', build: { layout: 'lr', show: ['？', '桼'], answer: '月', options: ['月', '氵', '木', '扌'], clue: '想一想：膝蓋是身體的一部分，左邊要放和身體有關的部首。' } },
      { id: 'h-演', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['寅', 's', '']] }, char: '演', zhuyin: 'ㄧㄢˇ', radical: '水', strokes: 14, words: ['表演', '演戲'], say: '演，表演的演', cloze: '＿戲', img: 'perform.png', options: ['演', '寅', '滾', '濱'], clue: '這個字的左邊是三點水，右邊是「寅」。', explain: '答案是「演」；「寅」沒有三點水，「滾」的右邊是「袞」，「濱」的右邊是「賓」。', parts: ['氵', '寅'], story: '左邊是三點水，右邊的「寅」念起來像「演」。很久以前說水流得又長又遠，後來變成把本事一段一段做出來給人看。', sentence: '這場魔術表演好精采。', build: { layout: 'lr', show: ['？', '寅'], answer: '氵', options: ['氵', '亻', '扌', '木'], clue: '想一想：「滾」和「濱」的左邊，都是這個部首。' } },
      { id: 'h-姿', combo: { layout: 'tb', parts: [['次', 's', ''], ['女', 'm', '女生']] }, char: '姿', zhuyin: 'ㄗ', radical: '女', strokes: 9, words: ['舞姿', '姿勢'], say: '姿，姿勢的姿', cloze: '＿勢', img: 'dance-pose.png', options: ['姿', '資', '咨', '妥'], clue: '這個字的上面是「次」，下面是「女」。', explain: '答案是「姿」；「資」的下面是「貝」，「咨」的下面是「口」，「妥」的上面是爪字頭。', parts: ['次', '女'], story: '上面的「次」念起來像「姿」，下面是「女」。人站著、坐著、跳舞時好看的樣子，就是「姿」。', sentence: '天鵝游泳的樣子，像優美的舞姿。', build: { layout: 'tb', show: ['次', '？'], answer: '女', options: ['女', '貝', '口', '心'], clue: '想一想：「資」的下面是貝；說人好看的樣子，下面要放什麼？' } },
      { id: 'h-病', combo: { type: '形聲字', pict: '外面的病字旁像一張病床，裡面的「丙」念起來像「病」。躺在床上不舒服，就是生病。' }, char: '病', zhuyin: 'ㄅㄧㄥˋ', radical: '疒', strokes: 10, words: ['生病', '病人'], say: '病，生病的病', cloze: '＿人', img: 'sick.png', options: ['病', '痛', '疾', '柄'], clue: '這個字外面像一張床，裡面是「丙」。', explain: '答案是「病」，裡面是「丙」；「痛」的裡面是「甬」，「疾」的裡面是「矢」，「柄」的左邊是木字旁。', parts: ['疒', '丙'], story: '外面的病字旁像一張病床，裡面的「丙」念起來像「病」。躺在床上、身體不舒服，就是「病」。', sentence: '天氣變冷了，多穿衣服才不會生病。' },
      { id: 'h-引', combo: { type: '會意字', pict: '左邊是一把弓，右邊那一豎像拉開的弓弦。把弓弦拉開，就是「引」，有拉、帶領的意思。' }, char: '引', zhuyin: 'ㄧㄣˇ', radical: '弓', strokes: 4, words: ['引發', '引導'], say: '引，引導的引', cloze: '＿導', img: 'cause.png', options: ['引', '弓', '弟', '張'], clue: '這個字的左邊是一把弓，右邊只有一豎。', explain: '答案是「引」；「弓」沒有右邊那一豎，「弟」是弟弟的弟，「張」的右邊是「長」。', parts: ['弓', '丨'], story: '左邊是一把弓，右邊那一豎像拉開的弓弦。把弓弦拉開、把人帶過來，就是「引」。', sentence: '他的笑話引發大家一陣笑聲。' },
      { id: 'h-克', combo: { type: '象形字', pict: '很久以前，「克」像一個人戴著頭盔、扛著重重的東西。扛得起、打得贏，就是「克」。' }, char: '克', zhuyin: 'ㄎㄜˋ', radical: '儿', strokes: 7, words: ['休克', '克服'], say: '克，克服的克', cloze: '＿服', img: 'challenge.png', options: ['克', '兄', '古', '充'], clue: '這個字的上面是「古」，下面是「儿」。', explain: '答案是「克」；「兄」的上面是「口」，「古」的下面沒有「儿」，「充」的上面是一點一橫和「厶」。', parts: ['古', '儿'], story: '很久以前，「克」像一個人戴著頭盔、扛著重重的東西。扛得起、打得贏困難，就是「克」。', sentence: '這包糖果重一百公克。' },
      { id: 'h-肢', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['支', 's', '']] }, char: '肢', zhuyin: 'ㄓ', radical: '肉', strokes: 8, words: ['四肢', '肢體'], say: '肢，四肢的肢', cloze: '＿體', img: 'limbs.png', options: ['肢', '枝', '支', '技'], clue: '這個字的左邊是肉字旁，右邊是「支」。', explain: '答案是「肢」；「枝」的左邊是木字旁，「支」沒有部首旁，「技」的左邊是提手旁。', parts: ['月', '支'], story: '左邊的「月」是肉字旁，右邊的「支」念起來像「肢」，也有分出去的意思。從身體分出去的手和腳，就是「肢」。', sentence: '做體操可以讓四肢更有力氣。', build: { layout: 'lr', show: ['？', '支'], answer: '月', options: ['月', '木', '扌', '亻'], clue: '想一想：手和腳是身體的一部分，左邊要放和身體有關的部首。' } },
      { id: 'h-截', combo: { type: '形聲字', pict: '右邊的「戈」是一種兵器，左下的「隹」念起來有點像「截」。用刀子、兵器把東西切斷，就是「截」。' }, char: '截', zhuyin: 'ㄐㄧㄝˊ', radical: '戈', strokes: 14, words: ['截斷', '一截'], say: '截，一截的截', cloze: '一＿', img: 'cut-stick.png', options: ['截', '戴', '裁', '栽'], clue: '這個字的右邊是「戈」，左下是「隹」。', explain: '答案是「截」；「戴」的左下是「異」，「裁」的左下是「衣」，「栽」的左下是「木」。', parts: ['十', '隹', '戈'], story: '右邊的「戈」是一種兵器，左下的「隹」念起來有點像「截」。把東西切斷、分成好幾段，就是「截」。', sentence: '鉛筆斷成兩截了。' },
      { id: 'h-臂', combo: { layout: 'tb', parts: [['辟', 's', ''], ['月', 'm', '身體']] }, char: '臂', zhuyin: 'ㄅㄧˋ', radical: '肉', strokes: 17, words: ['手臂', '臂力'], say: '臂，手臂的臂', cloze: '＿力', img: 'arm.png', options: ['臂', '壁', '避', '璧'], clue: '這個字的下面，是肉字旁的「月」。', explain: '答案是「臂」，下面是「月」；「壁」的下面是「土」，「避」有辵字旁，「璧」的下面是「玉」。', parts: ['辟', '月'], story: '上面的「辟」念起來像「臂」，下面的「月」是肉字旁。身體上，肩膀下面那一段，就是「臂」。', sentence: '我伸長手臂，摘到了樹上的蘋果。', build: { layout: 'tb', show: ['辟', '？'], answer: '月', options: ['月', '土', '玉', '石'], clue: '想一想：手臂是身體的一部分，下面要放和身體有關的部首。' } },
      { id: 'h-夾', combo: { type: '會意字', pict: '中間是一個「大」人，兩邊各有一個小小的人。兩邊的人把中間的人夾住，就是「夾」。' }, char: '夾', zhuyin: 'ㄐㄧㄚˊ', radical: '大', strokes: 7, words: ['夾住', '夾子'], say: '夾，夾子的夾', cloze: '＿子', img: 'clip.png', options: ['夾', '來', '爽', '央'], clue: '這個字是一個「大」，兩邊各有一個小「人」。', explain: '答案是「夾」；「來」的中間是「木」，「爽」有四個叉叉，「央」的外面是框框。', parts: ['大', '人', '人'], story: '中間是一個「大」人，兩邊各有一個小人。兩邊用力，把中間的東西固定住，就是「夾」。', sentence: '我用筷子夾菜。' },
      { id: 'h-跪', combo: { layout: 'lr', parts: [['⻊', 'm', '腳'], ['危', 's', '']] }, char: '跪', zhuyin: 'ㄍㄨㄟˋ', radical: '足', strokes: 13, words: ['跪下', '跪坐'], say: '跪，跪下的跪', cloze: '＿坐', img: 'kneel.png', options: ['跪', '危', '詭', '跑'], clue: '這個字的左邊是足字旁，右邊是「危」。', explain: '答案是「跪」；「危」沒有足字旁，「詭」的左邊是言字旁，「跑」的右邊是「包」。', parts: ['⻊', '危'], story: '左邊是足字旁，和腳有關，右邊的「危」念起來像「跪」。彎下腿，讓膝蓋碰到地上，就是「跪」。', sentence: '弟弟跪在地上找彈珠。', build: { layout: 'lr', show: ['？', '危'], answer: '⻊', options: ['⻊', '言', '扌', '亻'], clue: '想一想：彎下腿讓膝蓋碰地，和身體的哪一部分有關？' } },
      { id: 'h-琴', combo: { type: '形聲字', pict: '上面兩個「王」像琴上的弦柱，下面的「今」念起來像「琴」。有弦、可以彈出聲音的樂器，就是「琴」。' }, char: '琴', zhuyin: 'ㄑㄧㄣˊ', radical: '玉', strokes: 12, words: ['彈琴', '鋼琴'], say: '琴，鋼琴的琴', cloze: '鋼＿', img: 'piano.png', options: ['琴', '瑟', '琵', '今'], clue: '這個字的上面是兩個「王」，下面是「今」。', explain: '答案是「琴」；「瑟」的下面是「必」，「琵」的下面是「比」，「今」的上面沒有兩個「王」。', parts: ['王', '王', '今'], story: '上面兩個「王」像琴上的弦柱，下面的「今」念起來像「琴」。有弦、可以彈出聲音的樂器，就是「琴」。', sentence: '爺爺最喜歡聽我彈琴。' },
      { id: 'h-雙', combo: { type: '會意字', pict: '上面是兩隻「隹」小鳥，下面的「又」是手。一隻手抓著兩隻鳥，就是「雙」，兩個的意思。' }, char: '雙', zhuyin: 'ㄕㄨㄤ', radical: '隹', strokes: 18, words: ['雙腳', '雙手'], say: '雙，雙手的雙', cloze: '＿手', img: 'feet.png', options: ['雙', '雞', '難', '售'], clue: '這個字的上面有兩隻小鳥，下面是「又」。', explain: '答案是「雙」，上面有兩個「隹」；「雞」的左邊是「奚」，「難」的左邊是「堇」，「售」的下面是「口」。', parts: ['隹', '隹', '又'], story: '上面是兩隻「隹」小鳥，下面的「又」是手。一隻手抓著兩隻鳥，就是「雙」。', sentence: '我用雙手捧著一大碗湯。' },
      { id: 'h-腕', combo: { layout: 'lr', parts: [['月', 'm', '身體'], ['宛', 's', '']] }, char: '腕', zhuyin: 'ㄨㄢˋ', radical: '肉', strokes: 12, words: ['腕骨', '手腕'], say: '腕，手腕的腕', cloze: '手＿', img: 'wrist.png', options: ['腕', '碗', '婉', '豌'], clue: '這個字的左邊是肉字旁，右邊是「宛」。', explain: '答案是「腕」；「碗」的左邊是「石」，「婉」的左邊是女字旁，「豌」的左邊是「豆」。', parts: ['月', '宛'], story: '左邊的「月」是肉字旁，右邊的「宛」念起來像「腕」，有彎彎的意思。手掌和手臂中間可以彎來彎去的地方，就是「腕」。', sentence: '打球前要先轉一轉手腕。', build: { layout: 'lr', show: ['？', '宛'], answer: '月', options: ['月', '石', '女', '豆'], clue: '想一想：手腕是身體的一部分，左邊要放和身體有關的部首。' } },
      { id: 'h-骨', combo: { type: '象形字', pict: '很久以前，「骨」的上面像一塊一塊的骨頭，下面的「月」是肉。肉裡面硬硬的部分，就是「骨」。' }, char: '骨', zhuyin: 'ㄍㄨˇ', radical: '骨', strokes: 10, words: ['腕骨', '骨頭'], say: '骨，骨頭的骨', cloze: '＿頭', img: 'wrist.png', options: ['骨', '肯', '胃', '育'], clue: '這個字的下面是「月」，上面像一個框框，裡面還有一個小框框。', explain: '答案是「骨」；「肯」的上面是「止」，「胃」的上面是「田」，「育」是教育的育。', parts: ['冎', '月'], story: '很久以前，「骨」的上面像一塊一塊的骨頭，下面的「月」是肉。肉裡面硬硬的部分，就是「骨」。', sentence: '多喝牛奶，骨頭會更強壯。' },
      { id: 'h-敲', combo: { layout: 'lr', parts: [['高', 's', ''], ['攴', 'm', '手拿棍子']] }, char: '敲', zhuyin: 'ㄑㄧㄠ', radical: '攴', strokes: 14, words: ['敲門', '敲打'], say: '敲，敲門的敲', cloze: '＿打', img: 'knock.png', options: ['敲', '高', '搞', '稿'], clue: '這個字的左邊是「高」，右邊是「攴」。', explain: '答案是「敲」；「高」的右邊沒有「攴」，「搞」的左邊是提手旁，「稿」的左邊是禾字旁。', parts: ['高', '攴'], story: '左邊的「高」念起來有點像「敲」，右邊的「攴」很久以前像一隻手拿著棍子。拿棍子一下一下的打，就是「敲」。', sentence: '小朋友開心的敲打著小鼓。', build: { layout: 'lr', show: ['高', '？'], answer: '攴', options: ['攴', '力', '又', '欠'], clue: '想一想：拿東西打，右邊的部首很久以前像一隻手拿著棍子。' } },
      { id: 'h-疼', combo: { type: '形聲字', pict: '外面的病字旁像一張病床，裡面的「冬」念起來有點像「疼」。身體不舒服、很痛，就是「疼」。' }, char: '疼', zhuyin: 'ㄊㄥˊ', radical: '疒', strokes: 10, words: ['疼痛', '心疼'], say: '疼，心疼的疼', cloze: '心＿', img: 'ouch.png', options: ['疼', '冬', '痕', '終'], clue: '這個字外面是病字旁，裡面是「冬」。', explain: '答案是「疼」；「冬」沒有病字旁，「痕」的裡面是「艮」，「終」的左邊是糸字旁。', parts: ['疒', '冬'], story: '外面的病字旁像一張病床，裡面的「冬」念起來有點像「疼」。身體不舒服、很難受，就是「疼」。', sentence: '我的牙齒好疼，要去看牙醫。' },
      { id: 'h-痛', combo: { type: '形聲字', pict: '外面的病字旁像一張病床，裡面的「甬」念起來有點像「痛」。生病、受傷時很難受，就是「痛」。' }, char: '痛', zhuyin: 'ㄊㄨㄥˋ', radical: '疒', strokes: 12, words: ['疼痛', '頭痛'], say: '痛，頭痛的痛', cloze: '頭＿', img: 'ouch.png', options: ['痛', '通', '桶', '病'], clue: '這個字外面是病字旁，裡面是「甬」。', explain: '答案是「痛」；「通」有辵字旁，「桶」的左邊是木字旁，「病」的裡面是「丙」。', parts: ['疒', '甬'], story: '外面的病字旁像一張病床，裡面的「甬」念起來有點像「痛」。生病、受傷時很難受，就是「痛」。', sentence: '吃太多冰，我的肚子好痛。' },
      { id: 'h-戰', combo: { layout: 'lr', parts: [['單', 's', ''], ['戈', 'm', '兵器']] }, char: '戰', zhuyin: 'ㄓㄢˋ', radical: '戈', strokes: 16, words: ['挑戰', '戰勝'], say: '戰，挑戰的戰', cloze: '挑＿', img: 'challenge.png', options: ['戰', '單', '載', '我'], clue: '這個字的左邊是「單」，右邊是「戈」。', explain: '答案是「戰」；「單」沒有「戈」，「載」的左下是「車」，「我」是你我的我。', parts: ['單', '戈'], story: '左邊的「單」很久以前像一種打獵的工具，右邊的「戈」是一種兵器。拿著兵器打仗，就是「戰」；去試很難的事，叫「挑戰」。', sentence: '這個遊戲好難，我想挑戰看看。', build: { layout: 'lr', show: ['單', '？'], answer: '戈', options: ['戈', '力', '攵', '又'], clue: '想一想：打仗要用兵器，右邊的部首是一種很久以前的兵器。' } },
      { id: 'h-環', combo: { layout: 'lr', parts: [['王', 'm', '玉'], ['睘', 's', '']] }, char: '環', zhuyin: 'ㄏㄨㄢˊ', radical: '玉', strokes: 17, words: ['環臺', '環境'], say: '環，環境的環', cloze: '＿境', img: 'around-taiwan.png', options: ['環', '還', '壞', '懷'], clue: '這個字的左邊，是玉字旁。', explain: '答案是「環」，左邊是玉字旁；「還」有辵字旁，「壞」的左邊是土字旁，「懷」的左邊是豎心旁。', parts: ['王', '睘'], story: '左邊是玉字旁，右邊的「睘」念起來像「環」。很久以前，圓圓的、中間空空的玉，就是「環」，所以「環」有繞一圈的意思。', sentence: '我們騎腳踏車，環繞湖邊一圈。', build: { layout: 'lr', show: ['？', '睘'], answer: '王', options: ['王', '辶', '土', '忄'], clue: '想一想：很久以前的環，是用什麼做的？' } }
    ],
    vocab: [
      { id: 'v-膝蓋', cloze: true, clozeOptions: ['膝蓋', '耳朵', '肩膀', '頭髮'], word: '膝蓋', meaning: '大腿和小腿中間，可以彎起來的地方。', example: '我跌了一跤，＿＿擦破了皮。', img: 'knee.png', options: ['膝蓋', '表演', '敲', '環臺'] },
      { id: 'v-表演', cloze: true, clozeOptions: ['表演', '睡覺', '吃飯', '洗澡'], word: '表演', meaning: '把歌、舞或本事，做給大家看。', example: '畢業典禮上，我們班要上臺＿＿跳舞。', img: 'perform.png', options: ['表演', '四肢', '跪', '腕骨'] },
      { id: 'v-舞姿', word: '舞姿', meaning: '隨著音樂擺動身體時，好看的樣子。', example: '她跳芭蕾的＿＿好優美。', img: 'dance-pose.png', options: ['舞姿', '截斷', '疼痛', '夾住'] },
      { id: 'v-生病', cloze: true, clozeOptions: ['生病', '生日', '生氣', '出生'], word: '生病', meaning: '身體不舒服、不健康。', example: '弟弟＿＿了，在家休息不能上學。', img: 'sick.png', options: ['生病', '挑戰', '彈琴', '雙腳'] },
      { id: 'v-引發', cloze: true, clozeOptions: ['引發', '停止', '忘記', '關上'], word: '引發', meaning: '讓另一件事跟著出現。', example: '一根沒熄滅的菸，＿＿了一場大火。', img: 'cause.png', options: ['引發', '舞姿', '膝蓋', '敲'] },
      { id: 'v-休克', word: '休克', meaning: '身體突然非常不舒服，昏過去，要趕快急救。', example: '他突然＿＿，救護車馬上送他去醫院。', img: 'faint.png', options: ['休克', '表演', '手臂', '環臺'] },
      { id: 'v-四肢', cloze: true, clozeOptions: ['四肢', '四季', '四方', '四周'], word: '四肢', meaning: '兩隻手和兩隻腳。', example: '游泳的時候，＿＿都要一起用力。', img: 'limbs.png', options: ['四肢', '腕骨', '引發', '跪'] },
      { id: 'v-截斷', cloze: true, clozeOptions: ['截斷', '接好', '連起', '黏住'], word: '截斷', meaning: '把東西切開，分成兩段。', example: '大樹倒下來，＿＿了山上的小路。', img: 'cut-stick.png', options: ['截斷', '生病', '疼痛', '舞姿'] },
      { id: 'v-手臂', word: '手臂', meaning: '肩膀往下到腕的那一段。', example: '我伸長＿＿，拿到了櫃子上的書。', img: 'arm.png', options: ['手臂', '休克', '挑戰', '表演'] },
      { id: 'v-夾住', cloze: true, clozeOptions: ['夾住', '放開', '丟掉', '弄掉'], word: '夾住', meaning: '從兩邊用力，讓中間的東西不會掉。', example: '我用筷子＿＿一塊肉。', img: 'clip.png', options: ['夾住', '膝蓋', '彈琴', '四肢'] },
      { id: 'v-跪', word: '跪', meaning: '彎下腿，讓膝蓋碰到地上。', example: '弟弟＿在地上，找掉進沙發底下的彈珠。', img: 'kneel.png', options: ['跪', '敲', '引發', '雙腳'] },
      { id: 'v-彈琴', cloze: true, clozeOptions: ['彈琴', '跑步', '畫畫', '游泳'], word: '彈琴', meaning: '用手指按鍵盤或撥弦，發出好聽的音樂。', example: '姐姐坐在鋼琴前，開心的＿＿＿唱歌給我聽。', img: 'piano.png', options: ['彈琴', '截斷', '手臂', '生病'] },
      { id: 'v-雙腳', word: '雙腳', meaning: '身體下面，用來走路、站著的兩個部位。', example: '爺爺的＿＿很有力，走起路來好快。', img: 'feet.png', options: ['雙腳', '夾住', '休克', '舞姿'] },
      { id: 'v-腕骨', word: '腕骨', meaning: '手掌和手臂連接處，裡面硬硬的部分。', example: '打電腦太久，我的＿＿有一點痠。', img: 'wrist.png', options: ['腕骨', '跪', '表演', '截斷'] },
      { id: 'v-敲', cloze: true, clozeOptions: ['敲', '吃', '睡', '看'], word: '敲', meaning: '用東西一下一下的打。', example: '進老師辦公室前，要先＿門。', img: 'knock.png', options: ['敲', '環臺', '四肢', '膝蓋'] },
      { id: 'v-疼痛', word: '疼痛', meaning: '身體覺得很不舒服、很難受。', example: '扭到腳以後，一走路就覺得好＿＿。', img: 'ouch.png', options: ['疼痛', '彈琴', '雙腳', '引發'] },
      { id: 'v-挑戰', cloze: true, clozeOptions: ['挑戰', '放棄', '逃走', '偷懶'], word: '挑戰', meaning: '去試一試很難的事，想要做到。', example: '這題好難，我想＿＿看看能不能做出來。', img: 'challenge.png', options: ['挑戰', '腕骨', '手臂', '跪'] },
      { id: 'v-環臺', word: '環臺', meaning: '繞著我們住的這座島，走一整圈。', example: '爸爸計畫暑假騎腳踏車去＿＿。', img: 'around-taiwan.png', options: ['環臺', '疼痛', '夾住', '生病'] }
    ],
    /* 生字語詞：每個生字再學一個課本以外、孩子聽得懂的語詞 */
    charwords: [
      { id: 'cw-膝', char: '膝', img: 'cw-knee-pad.png', charMeaning: '大腿和小腿中間會彎的地方。', word: '護膝', meaning: '戴在腿上，保護腿中間會彎的地方。', example: '溜直排輪要戴＿＿，跌倒才不會受傷。', options: ['護膝', '演戲', '臂力', '心疼'] },
      { id: 'cw-演', char: '演', img: 'cw-school-play.png', charMeaning: '做給大家看。', word: '演戲', meaning: '扮成故事裡的人，做給大家看。', example: '我們在同樂會上＿＿，大家都笑了。', options: ['演戲', '姿勢', '夾子', '戰勝'] },
      { id: 'cw-姿', char: '姿', img: 'cw-sit-straight.png', charMeaning: '身體的樣子。', word: '姿勢', meaning: '身體擺出來的樣子。', example: '寫字的時候，＿＿要坐正。', options: ['姿勢', '病人', '敲門', '一雙'] },
      { id: 'cw-病', char: '病', img: 'cw-patient.png', charMeaning: '身體不舒服。', word: '病人', meaning: '生了病、需要照顧的人。', example: '醫生每天早上都去看＿＿。', options: ['病人', '引導', '環境', '跪坐'] },
      { id: 'cw-引', char: '引', img: 'cw-guide-dog.png', charMeaning: '帶領。', word: '引導', meaning: '帶著別人往對的方向走。', example: '導盲犬＿＿主人安全過馬路。', options: ['引導', '護膝', '頭痛', '肢體'] },
      { id: 'cw-克', char: '克', img: 'cw-overcome-fear.png', charMeaning: '打敗、戰勝。', word: '克服', meaning: '想辦法打敗困難或害怕。', example: '他＿＿了怕黑，敢一個人睡覺了。', options: ['克服', '鋼琴', '一截', '演戲'] },
      { id: 'cw-肢', char: '肢', img: 'cw-stretch.png', charMeaning: '手和腳。', word: '肢體', meaning: '身體的手、腳、頭和身子。', example: '上體育課前，我們先活動一下＿＿。', options: ['肢體', '骨頭', '病人', '心疼'] },
      { id: 'cw-截', char: '截', img: 'cw-sugarcane.png', charMeaning: '切斷；一段。', word: '一截', meaning: '一段，東西分開後的其中一部分。', example: '爺爺給我＿＿甘蔗，咬起來好甜。', options: ['一截', '手腕', '克服', '姿勢'] },
      { id: 'cw-臂', char: '臂', img: 'cw-push-up.png', charMeaning: '肩膀下面那一段。', word: '臂力', meaning: '手臂的力氣。', example: '哥哥每天做伏地挺身，＿＿越來越大。', options: ['臂力', '環境', '引導', '跪坐'] },
      { id: 'cw-夾', char: '夾', img: 'cw-clothespin.png', charMeaning: '從兩邊固定住。', word: '夾子', meaning: '用來夾住東西的小工具。', example: '奶奶用＿＿把衣服夾在竹竿上。', options: ['夾子', '戰勝', '護膝', '肢體'] },
      { id: 'cw-跪', char: '跪', img: 'cw-kneel-sit.png', charMeaning: '膝蓋碰地。', word: '跪坐', meaning: '兩腿彎起來，坐在自己的腳上。', example: '在日本的餐廳，有人會＿＿在地上吃飯。', options: ['跪坐', '一雙', '敲門', '臂力'] },
      { id: 'cw-琴', char: '琴', img: 'cw-piano-lesson.png', charMeaning: '可以彈的樂器。', word: '鋼琴', meaning: '一種很大的樂器，有黑白的鍵。', example: '姐姐每天放學都練習彈＿＿。', options: ['鋼琴', '頭痛', '演戲', '一截'] },
      { id: 'cw-雙', char: '雙', img: 'cw-new-shoes.png', charMeaning: '兩個、成對的。', word: '一雙', meaning: '兩個成對的東西，像鞋子、筷子。', example: '媽媽送我＿＿新球鞋。', options: ['一雙', '克服', '夾子', '環境'] },
      { id: 'cw-腕', char: '腕', img: 'cw-watch.png', charMeaning: '掌和臂連在一起的地方。', word: '手腕', meaning: '掌和臂連在一起、可以轉動的地方。', example: '爸爸把手錶戴在＿＿上。', options: ['手腕', '姿勢', '心疼', '引導'] },
      { id: 'cw-骨', char: '骨', img: 'cw-dog-chew.png', charMeaning: '身體裡硬硬的部分。', word: '骨頭', meaning: '身體裡面硬硬的、撐起身體的部分。', example: '小狗最喜歡啃＿＿。', options: ['骨頭', '鋼琴', '跪坐', '戰勝'] },
      { id: 'cw-敲', char: '敲', img: 'cw-knock-door.png', charMeaning: '一下一下的打。', word: '敲門', meaning: '用手在門上輕輕打幾下。', example: '進別人房間前，要先＿＿。', options: ['敲門', '病人', '手腕', '護膝'] },
      { id: 'cw-疼', char: '疼', img: 'cw-hurt-puppy.png', charMeaning: '痛；捨不得。', word: '心疼', meaning: '看到別人受苦，心裡很難過、捨不得。', example: '看到小狗受傷，我好＿＿。', options: ['心疼', '肢體', '一雙', '演戲'] },
      { id: 'cw-痛', char: '痛', img: 'cw-headache.png', charMeaning: '很難受的感覺。', word: '頭痛', meaning: '腦袋覺得很不舒服、很難受。', example: '感冒了，我＿＿得想睡覺。', options: ['頭痛', '夾子', '克服', '骨頭'] },
      { id: 'cw-戰', char: '戰', img: 'cw-win-game.png', charMeaning: '比賽、打仗。', word: '戰勝', meaning: '比賽或打仗時打贏了。', example: '我們班＿＿了隔壁班，拿到冠軍。', options: ['戰勝', '臂力', '敲門', '姿勢'] },
      { id: 'cw-環', char: '環', img: 'cw-clean-park.png', charMeaning: '圍繞；四周。', word: '環境', meaning: '我們生活四周的地方。', example: '大家一起撿垃圾，讓＿＿更乾淨。', options: ['環境', '一截', '鋼琴', '頭痛'] }
    ],
    /* 生字變成語：課本延伸成語，解釋和例句改成孩子聽得懂的話 */
    idioms: [
      { id: 'i-同病相憐', situationImg: 'id-both-cold.png',
        anim: { bg: 'room', a: { a: ['🤒', 28, 62, 13], b: ['🤧', 72, 62, 13], phone: ['📞', 50, 50, 10, 'h'], heart: ['💞', 50, 28, 11, 'h'] },
          s: [['小明感冒了，在家休息。', [['shake', 'a']]],
            ['隔壁的小華也感冒了。', [['shake', 'b']]],
            ['他們打電話互相加油。', [['in', 'phone'], ['wig', 'phone']]],
            ['兩個人都希望對方快點好起來。', [['in', 'heart'], ['bob', 'heart']]]] },
        idiom: '同病相憐', char: '病', meaning: '遇到一樣不好的事的人，互相關心、互相體諒。', example: '兩個都沒選上的同學同病相憐，互相鼓勵。', situation: '小明和小華都感冒了，不能去學校，兩個人互相打電話加油。',
        fill: { options: ['他們兩個都跌斷了腿，＿＿＿＿，常常互相鼓勵。', '他們兩個都拿到第一名，真是＿＿＿＿。'], clue: '提示：哪一句是兩個人都遇到不好的事，互相關心？', explain: '第一句用得對：兩個人都受傷了，互相鼓勵。都拿到第一名是好事，不是同樣不好的遭遇。' } },
      { id: 'i-引人入勝', situationImg: 'id-story-time.png',
        anim: { bg: 'room', a: { grandma: ['👵', 24, 58, 14], book: ['📖', 40, 66, 10], kid: ['🧒', 72, 64, 12], star: ['✨', 56, 30, 10, 'h'], eyes: ['👀', 72, 44, 9, 'h'] },
          s: [['奶奶在講一個故事。', [['wig', 'book']]],
            ['故事越來越精采。', [['in', 'star'], ['pop', 'star']]],
            ['小朋友聽得入迷，眼睛都不眨。', [['in', 'eyes'], ['bob', 'kid']]]] },
        idiom: '引人入勝', char: '引', meaning: '內容很精采，讓人想一直看下去、聽下去。', example: '這本故事書引人入勝，我一口氣就看完了。', situation: '奶奶講的故事好精采，小朋友聽得入迷，一直想知道後來怎麼了。',
        fill: { options: ['這部卡通＿＿＿＿，我們看得目不轉睛。', '這本書好無聊，我看到一半就睡著了，真是＿＿＿＿。'], clue: '提示：哪一句是內容很精采，讓人想一直看？', explain: '第一句用得對：卡通很精采，大家看得目不轉睛。看到睡著，剛好相反。' } },
      { id: 'i-克勤克儉', situationImg: 'id-save-coins.png',
        anim: {
          fix: { a: { lamp: ['💡', 50, 14, 8], desk: ['table', 84, 80, 26] }, s: { 3: [['out', 'lamp'], ['in', 'moon']], 4: [['out', 'pig'], ['in', 'desk'], ['jump', 'mom']] } },
          bg: 'home', a: { mom: ['👩', 24, 60, 14], coin: ['🪙', 44, 56, 9], pig: ['🐷', 66, 70, 12], light: ['💡', 84, 22, 10], moon: ['🌙', 84, 22, 10, 'h'] },
          s: [['媽媽每天認真工作。', [['wig', 'mom']]],
            ['她把省下來的錢存起來。', [['mv', 'coin', [66, 64, 900]], ['out', 'coin'], ['pop', 'pig']]],
            ['離開房間就關燈，不浪費。', [['out', 'light'], ['in', 'moon']]],
            ['存了好久，終於買了新書桌。', [['jump', 'mom']]]] },
        idiom: '克勤克儉', char: '克', meaning: '又勤勞、又節省，不亂花錢。', example: '爺爺奶奶克勤克儉，存錢讓爸爸去讀書。', situation: '媽媽每天認真工作，也很節省，不亂花錢，把錢一點一點存起來。',
        fill: { options: ['爺爺＿＿＿＿，每天工作，也從不亂花錢。', '他一拿到零用錢就全部買零食，真是＿＿＿＿。'], clue: '提示：哪一句是又勤勞、又節省？', explain: '第一句用得對：爺爺認真工作，也不亂花錢。一拿到錢就花光，剛好相反。' } },
      { id: 'i-對牛彈琴', situationImg: 'id-cow-music.png',
        anim: { bg: 'farm', a: { boy: ['🧒', 24, 62, 12], guitar: ['🎸', 36, 66, 10], cow: ['🐄', 72, 64, 16], note: ['🎵', 50, 34, 10, 'h'], zzz: ['💤', 80, 40, 10, 'h'] },
          s: [['小明對著一頭牛彈琴。', [['wig', 'guitar'], ['in', 'note'], ['bob', 'note']]],
            ['他彈得好認真。', [['bob', 'boy']]],
            ['牛只顧著吃草，一點也聽不懂。', [['in', 'zzz'], ['shake', 'cow']]]] },
        idiom: '對牛彈琴', char: '琴', meaning: '對聽不懂的人說道理，說了也沒有用。', example: '跟三歲的弟弟講數學，簡直是對牛彈琴。', situation: '小明對著牛彈好聽的曲子，牛卻只顧著吃草，一點也聽不懂。',
        fill: { options: ['跟小狗說要寫功課，真是＿＿＿＿。', '老師講課，大家都聽得很懂，真是＿＿＿＿。'], clue: '提示：哪一句是說給聽不懂的對象聽？', explain: '第一句用得對：小狗聽不懂寫功課。大家都聽得懂，就不是對牛彈琴。' } },
      { id: 'i-脫胎換骨', situationImg: 'id-box-robot.png',
        anim: {
          fix: { a: { kid: ['🧒', 16, 62, 14], pen: ['🖍️', 52, 44, 8], cut: ['✂️', 62, 44, 8] }, s: { 2: [['in', 'pen'], ['in', 'cut'], ['wig', 'pen'], ['wig', 'cut'], ['bob', 'kid']], 3: [['out', 'box'], ['out', 'pen'], ['out', 'cut'], ['in', 'robot'], ['jump', 'kid']] } },
          bg: 'desk', a: { box: ['📦', 34, 62, 14], tools: ['✂️', 54, 40, 10, 'h'], robot: ['🤖', 66, 60, 16, 'h'], star: ['🌟', 66, 30, 10, 'h'] },
          s: [['這是一堆舊紙箱。', [['pop', 'box']]],
            ['小華拿出畫筆和剪刀。', [['in', 'tools'], ['wig', 'tools']]],
            ['紙箱變成了帥氣的機器人！', [['out', 'box'], ['out', 'tools'], ['in', 'robot'], ['in', 'star'], ['pop', 'star']]]] },
        idiom: '脫胎換骨', char: '骨', meaning: '完全改變，變得和以前大不相同、更好。', example: '經過一年的練習，他的字脫胎換骨，變得好漂亮。', situation: '小華把一堆舊紙箱，又畫又剪，變成一個帥氣的機器人，和原來完全不一樣。',
        fill: { options: ['老房子重新整理以後＿＿＿＿，變得好漂亮。', '他的房間一直都很亂，一點也沒變，真是＿＿＿＿。'], clue: '提示：哪一句是完全改變，變得更好？', explain: '第一句用得對：老房子整理後完全不一樣了。房間一點也沒變，剛好相反。' } },
      { id: 'i-心驚膽戰', situationImg: 'id-big-dog.png',
        anim: {
          fix: { a: { kid: ['👧', 20, 64, 12] } },
          bg: 'park', a: { kid: ['🧒', 20, 64, 12], dog: ['🐕', 82, 66, 14], bark: ['💥', 64, 44, 10, 'h'], sweat: ['💦', 36, 44, 9, 'h'] },
          s: [['小美走在公園的小路上。', [['mv', 'kid', [36, 64, 1000]]]],
            ['一隻大狗突然衝過來大叫！', [['mv', 'dog', [58, 66, 700]], ['in', 'bark'], ['shake', 'bark']]],
            ['小美嚇得全身發抖。', [['in', 'sweat'], ['shake', 'kid']]]] },
        idiom: '心驚膽戰', char: '戰', meaning: '非常害怕，心裡怦怦跳。', example: '走過搖搖晃晃的吊橋時，我心驚膽戰。', situation: '小美走在路上，一隻大狗突然衝過來大叫，她嚇得全身發抖。',
        fill: { options: ['打雷閃電的晚上，弟弟嚇得＿＿＿＿。', '坐在家裡吃蛋糕，我覺得好＿＿＿＿。'], clue: '提示：哪一句是非常害怕？', explain: '第一句用得對：打雷閃電，弟弟好害怕。在家吃蛋糕，一點也不可怕。' } }
    ],
    /* 改錯字：sentence 是正確的句子，畫面上會把 char 換成 wrong；options 的第一個是正確的字。
       clue 只說語詞的意思，不能出現正確的字。 */
    fix: [
      { id: 'fx-膝', char: '膝', wrong: '漆', sentence: '我跌倒了，膝蓋擦破皮。', options: ['膝', '漆', '膠'], clue: '這裡是說腿中間會彎的地方，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「膝」。腿中間會彎的地方是「膝蓋」，左邊是肉字旁；「漆」是油漆的漆。' },
      { id: 'fx-演', char: '演', wrong: '寅', sentence: '這場魔術表演好精采。', options: ['演', '寅', '滾'], clue: '這裡是說做給大家看，想一想，哪一個字的左邊是三點水？', explain: '要改成「演」。做給大家看是「表演」，左邊是三點水；「寅」沒有三點水。' },
      { id: 'fx-姿', char: '姿', wrong: '資', sentence: '寫字的姿勢要坐正。', options: ['姿', '資', '咨'], clue: '這裡是說身體的樣子，想一想，哪一個字的下面是「女」？', explain: '要改成「姿」。身體的樣子是「姿勢」，下面是「女」；「資」的下面是「貝」。' },
      { id: 'fx-病', char: '病', wrong: '柄', sentence: '天氣冷，要小心不要生病。', options: ['病', '柄', '炳'], clue: '這裡是說身體不舒服，想一想，哪一個字的裡面是「丙」？', explain: '要改成「病」。身體不舒服是「生病」；「柄」的左邊是木字旁。' },
      { id: 'fx-引', char: '引', wrong: '弓', sentence: '老師引導我們想出答案。', options: ['引', '弓', '弘'], clue: '這裡是說帶著別人走，想一想，哪一個字的右邊有一豎？', explain: '要改成「引」。帶著別人走是「引導」，右邊有一豎；「弓」是弓箭的弓。' },
      { id: 'fx-克', char: '克', wrong: '兄', sentence: '他克服了怕黑的心。', options: ['克', '兄', '充'], clue: '這裡是說打敗困難，想一想，哪一個字的上面是「古」？', explain: '要改成「克」。打敗困難是「克服」，上面是「古」；「兄」是兄弟的兄。' },
      { id: 'fx-肢', char: '肢', wrong: '枝', sentence: '做體操可以活動四肢。', options: ['肢', '枝', '技'], clue: '這裡是說手和腳，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「肢」。手和腳是「四肢」，左邊是肉字旁；「枝」是樹枝的枝。' },
      { id: 'fx-截', char: '截', wrong: '戴', sentence: '鉛筆斷成兩截了。', options: ['截', '戴', '裁'], clue: '這裡是說一段一段，想一想，哪一個字的左下是「隹」？', explain: '要改成「截」。斷成兩段是「兩截」，左下是「隹」；「戴」是戴帽子的戴。' },
      { id: 'fx-臂', char: '臂', wrong: '壁', sentence: '我伸長手臂摘蘋果。', options: ['臂', '壁', '避'], clue: '這裡是說肩膀下面那一段，想一想，哪一個字的下面是「月」？', explain: '要改成「臂」。肩膀下面那一段是「手臂」，下面是「月」；「壁」是牆壁的壁。' },
      { id: 'fx-夾', char: '夾', wrong: '來', sentence: '我用筷子夾菜。', options: ['夾', '來', '爽'], clue: '這裡是說從兩邊固定住，想一想，哪一個字的「大」兩邊有兩個小人？', explain: '要改成「夾」。用筷子拿菜是「夾菜」；「來」的中間是「木」。' },
      { id: 'fx-跪', char: '跪', wrong: '危', sentence: '弟弟跪在地上找彈珠。', options: ['跪', '危', '詭'], clue: '這裡是說膝蓋碰到地上，想一想，哪一個字的左邊是足字旁？', explain: '要改成「跪」。膝蓋碰到地上是「跪」，左邊是足字旁；「危」是危險的危。' },
      { id: 'fx-琴', char: '琴', wrong: '今', sentence: '爺爺最喜歡聽我彈琴。', options: ['琴', '今', '瑟'], clue: '這裡是說一種樂器，想一想，哪一個字的上面有兩個「王」？', explain: '要改成「琴」。樂器是「琴」，上面有兩個「王」；「今」是今天的今。' },
      { id: 'fx-雙', char: '雙', wrong: '隻', sentence: '我用雙手捧著碗。', options: ['雙', '隻', '難'], clue: '這裡是說兩隻手，想一想，哪一個字的上面有兩隻小鳥？', explain: '要改成「雙」。兩隻手是「雙手」，上面有兩個「隹」；「隻」只有一個「隹」。' },
      { id: 'fx-腕', char: '腕', wrong: '碗', sentence: '打球前要先轉轉手腕。', options: ['腕', '碗', '婉'], clue: '這裡是說手掌和手臂中間，想一想，哪一個字的左邊是肉字旁？', explain: '要改成「腕」。手掌和手臂中間是「手腕」，左邊是肉字旁；「碗」是飯碗的碗。' },
      { id: 'fx-骨', char: '骨', wrong: '滑', sentence: '多喝牛奶，骨頭會更強壯。', options: ['骨', '滑', '猾'], clue: '這裡是說身體裡硬硬的部分，想一想，哪一個字的旁邊沒有三點水？', explain: '要改成「骨」。身體裡硬硬的部分是「骨頭」；「滑」多了三點水，是滑倒的滑。' },
      { id: 'fx-敲', char: '敲', wrong: '高', sentence: '進門前要先敲門。', options: ['敲', '高', '搞'], clue: '這裡是說在門上輕輕打幾下，想一想，哪一個字的右邊是「攴」？', explain: '要改成「敲」。在門上打幾下是「敲門」，右邊是「攴」；「高」是高矮的高。' },
      { id: 'fx-疼', char: '疼', wrong: '冬', sentence: '我的牙齒好疼。', options: ['疼', '冬', '痕'], clue: '這裡是說很痛，想一想，哪一個字的外面是病字旁？', explain: '要改成「疼」。很痛是「疼」，外面是病字旁；「冬」是冬天的冬。' },
      { id: 'fx-痛', char: '痛', wrong: '桶', sentence: '吃太多冰，肚子好痛。', options: ['痛', '桶', '通'], clue: '這裡是說很難受，想一想，哪一個字的外面是病字旁？', explain: '要改成「痛」。很難受是「痛」，外面是病字旁；「桶」是水桶的桶。' },
      { id: 'fx-戰', char: '戰', wrong: '單', sentence: '這個遊戲好難，我想挑戰看看。', options: ['戰', '單', '載'], clue: '這裡是說試一試很難的事，想一想，哪一個字的右邊是「戈」？', explain: '要改成「戰」。試一試很難的事是「挑戰」，右邊是「戈」；「單」是簡單的單。' },
      { id: 'fx-環', char: '環', wrong: '還', sentence: '我們要愛護環境。', options: ['環', '還', '壞'], clue: '這裡是說生活四周的地方，想一想，哪一個字的左邊是玉字旁？', explain: '要改成「環」。生活四周的地方是「環境」，左邊是玉字旁；「還」是還書的還。' }
    ],
    /* 形近字（照課本「字形辨別」） */
    similar: [
      { id: 's1', meaning: '「＿勢」是身體擺出來的樣子。', sentence: '拍照的時候，大家擺出可愛的＿勢。', frame: '＿勢', options: ['姿', '婆'], answer: '姿', clue: '提示：這個字的上面是「次」。', explain: '答案是「姿」；「婆」的上面是「波」。' },
      { id: 's2', meaning: '「外＿」是媽媽的媽媽。', sentence: '週末我們去看外＿。', frame: '外＿', options: ['婆', '姿'], answer: '婆', clue: '提示：這句話在說家人，上面是「波」。', explain: '答案是「婆」；「姿」是姿勢的姿，上面是「次」。' },
      { id: 's3', meaning: '「四＿」是兩隻手和兩隻腳。', sentence: '游泳時，四＿都要用力。', frame: '四＿', options: ['肢', '枝'], answer: '肢', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「肢」；「枝」是樹枝的枝，左邊是木字旁。' },
      { id: 's4', meaning: '「樹＿」是從樹幹長出來的細細的部分。', sentence: '小鳥站在樹＿上唱歌。', frame: '樹＿', options: ['枝', '肢'], answer: '枝', clue: '提示：這句話在說樹，左邊是木字旁。', explain: '答案是「枝」；「肢」是四肢的肢，左邊是肉字旁。' },
      { id: 's5', meaning: '「手＿」是肩膀到手腕的那一段。', sentence: '我舉起手＿，跟朋友說再見。', frame: '手＿', options: ['臂', '壁'], answer: '臂', clue: '提示：這個字的下面是「月」。', explain: '答案是「臂」；「壁」是牆壁的壁，下面是「土」。' },
      { id: 's6', meaning: '「牆＿」是房子四周的牆。', sentence: '弟弟在牆＿上亂畫。', frame: '牆＿', options: ['壁', '臂'], answer: '壁', clue: '提示：這句話在說房子的牆，下面是「土」。', explain: '答案是「壁」；「臂」是手臂的臂，下面是「月」。' },
      { id: 's7', meaning: '「＿骨」是手掌和手臂中間硬硬的部分。', sentence: '打字太久，＿骨會痠。', frame: '＿骨', options: ['腕', '碗'], answer: '腕', clue: '提示：這個字的左邊是肉字旁。', explain: '答案是「腕」；「碗」是飯碗的碗，左邊是「石」。' },
      { id: 's8', meaning: '「飯＿」是裝飯用的器具。', sentence: '吃完飯，我把飯＿洗乾淨。', frame: '飯＿', options: ['碗', '腕'], answer: '碗', clue: '提示：這句話在說吃飯的器具，左邊是「石」。', explain: '答案是「碗」；「腕」是手腕的腕，左邊是肉字旁。' },
      { id: 's9', meaning: '「頭＿」是腦袋很不舒服。', sentence: '我感冒了，頭＿得想睡覺。', frame: '頭＿', options: ['痛', '桶'], answer: '痛', clue: '提示：這個字的外面是病字旁。', explain: '答案是「痛」；「桶」是水桶的桶，左邊是木字旁。' },
      { id: 's10', meaning: '「水＿」是裝水的圓圓的容器。', sentence: '爸爸提著一個水＿去洗車。', frame: '水＿', options: ['桶', '痛'], answer: '桶', clue: '提示：這句話在說裝水的東西，左邊是木字旁。', explain: '答案是「桶」；「痛」是頭痛的痛，外面是病字旁。' },
      { id: 's11', meaning: '「＿境」是我們生活四周的地方。', sentence: '大家一起愛護＿境。', frame: '＿境', options: ['環', '還'], answer: '環', clue: '提示：這個字的左邊是玉字旁。', explain: '答案是「環」；「還」是還書的還，有辵字旁。' },
      { id: 's12', meaning: '「＿書」是把借來的書拿回去。', sentence: '明天要記得去圖書館＿書。', frame: '＿書', options: ['還', '環'], answer: '還', clue: '提示：這句話在說把東西拿回去，有辵字旁。', explain: '答案是「還」；「環」是環境的環，左邊是玉字旁。' }
    ],
    listen: [
      { id: 'l1', text: '大腿和小腿中間，可以彎起來的地方。', answer: 0, options: [{ text: '膝蓋', img: 'knee.png' }, { text: '手臂', img: 'arm.png' }, { text: '腕骨', img: 'wrist.png' }, { text: '敲', img: 'knock.png' }] },
      { id: 'l2', text: '把歌和舞做給大家看。', answer: 0, options: [{ text: '表演', img: 'perform.png' }, { text: '生病', img: 'sick.png' }, { text: '截斷', img: 'cut-stick.png' }, { text: '跪', img: 'kneel.png' }] },
      { id: 'l3', text: '兩隻手和兩隻腳。', answer: 0, options: [{ text: '四肢', img: 'limbs.png' }, { text: '雙腳', img: 'feet.png' }, { text: '舞姿', img: 'dance-pose.png' }, { text: '環臺', img: 'around-taiwan.png' }] },
      { id: 'l4', text: '彎下腿，讓膝蓋碰到地上。', answer: 0, options: [{ text: '跪', img: 'kneel.png' }, { text: '敲', img: 'knock.png' }, { text: '夾住', img: 'clip.png' }, { text: '彈琴', img: 'piano.png' }] },
      { id: 'l5', text: '從兩邊用力，讓中間的東西不會掉。', answer: 0, options: [{ text: '夾住', img: 'clip.png' }, { text: '截斷', img: 'cut-stick.png' }, { text: '挑戰', img: 'challenge.png' }, { text: '表演', img: 'perform.png' }] },
      { id: 'l6', text: '用手指按鍵盤，發出好聽的音樂。', answer: 0, options: [{ text: '彈琴', img: 'piano.png' }, { text: '敲', img: 'knock.png' }, { text: '舞姿', img: 'dance-pose.png' }, { text: '生病', img: 'sick.png' }] },
      { id: 'l7', text: '身體覺得很不舒服、很難受。', answer: 0, options: [{ text: '疼痛', img: 'ouch.png' }, { text: '挑戰', img: 'challenge.png' }, { text: '環臺', img: 'around-taiwan.png' }, { text: '膝蓋', img: 'knee.png' }] },
      { id: 'l8', text: '繞著我們住的這座島，走一整圈。', answer: 0, options: [{ text: '環臺', img: 'around-taiwan.png' }, { text: '四肢', img: 'limbs.png' }, { text: '疼痛', img: 'ouch.png' }, { text: '手臂', img: 'arm.png' }] }
    ],
    /* ---------- B 批：短語短句、句型、修辭（句子都是 Claude 自己寫的） ---------- */
    phrase: {
      /* 拼短語（短語一）每一格下面寫要放什麼樣的詞（老師要求） */
      fillLabels: { answer: '什麼心情', noun: '做出什麼動作' },
      pickName: '看圖選一選', pickSay: '看圖，選出他是什麼心情，說說看他做了什麼動作。',
      /* 短語一：什麼心情＋得＋做出什麼動作（課本的例子是課文原句，這裡換成自己寫的） */
      intro: { example: '高興得跳了起來', img: 'pr-jump-joy.png',
        parts: [{ text: '高興', role: '什麼心情' }, { text: '得' }, { text: '跳了起來', role: '做出什麼動作' }],
        explain: '先說是什麼心情，加上「得」，再說因為這個心情，做出了什麼動作。' },
      pick: [
        { id: 'ph1', img: 'pr-angry-shake.png', before: '', join: '得', noun: '全身發抖', ask: '他是什麼心情，氣得全身發抖', look: '再看看圖片，他的臉是不是紅紅的、眉毛皺起來？', options: ['生氣', '開心', '想睡', '滿意'], clue: '提示：他的玩具被弄壞了，臉都氣紅了。', explain: '答案是「生氣」，是「生氣得全身發抖」。' },
        { id: 'ph2', img: 'pr-cry-worry.png', before: '', join: '得', noun: '哇哇大哭', ask: '弟弟找不到媽媽，他是什麼心情', look: '再看看圖片，弟弟是不是一直在找人？', options: ['著急', '開心', '得意', '安心'], clue: '提示：找不到媽媽，心裡好慌。', explain: '答案是「著急」，是「著急得哇哇大哭」。' },
        { id: 'ph3', img: 'pr-happy-tears.png', before: '', join: '得', noun: '落下淚來', ask: '收到同學的卡片，她是什麼心情', look: '再看看圖片，她手上拿著什麼？臉上是笑還是生氣？', options: ['感動', '無聊', '得意', '輕鬆'], clue: '提示：同學寫了好溫暖的話給她，她一邊笑一邊流眼淚。', explain: '答案是「感動」，是「感動得落下淚來」。' },
        { id: 'ph4', img: 'pr-hide-bed.png', before: '', join: '得', noun: '躲到床底下', ask: '打雷了，小貓是什麼心情', look: '再看看圖片，窗外是不是在打雷？', options: ['害怕', '開心', '得意', '滿意'], clue: '提示：雷聲好大，小貓趕快躲起來。', explain: '答案是「害怕」，是「害怕得躲到床底下」。' },
        { id: 'ph5', img: 'pr-yawn.png', before: '', join: '得', noun: '一直打哈欠', ask: '爬了一整天的山，他是什麼心情', look: '再看看圖片，他的眼睛是不是快要閉起來了？', options: ['累', '興奮', '生氣', '緊張'], clue: '提示：走了好久好久，全身都沒有力氣了。', explain: '答案是「累」，是「累得一直打哈欠」。' },
        { id: 'ph6', img: 'pr-excited-night.png', before: '', join: '得', noun: '睡不著', ask: '明天要去遊樂園，他是什麼心情', look: '再看看圖片，他躺在床上，眼睛亮亮的在笑嗎？', options: ['興奮', '無聊', '滿意', '輕鬆'], clue: '提示：一想到明天要去玩，心裡就靜不下來。', explain: '答案是「興奮」，是「興奮得睡不著」。' },
        { id: 'ph7', img: 'pr-shy-red.png', before: '', join: '得', noun: '臉都紅了', ask: '被大家稱讚，她是什麼心情', look: '再看看圖片，她是不是用手遮著臉？', options: ['害羞', '無聊', '想睡', '餓'], clue: '提示：大家都看著她拍手，她不好意思的低下頭。', explain: '答案是「害羞」，是「害羞得臉都紅了」。' },
        { id: 'ph8', img: 'pr-laugh-roll.png', before: '', join: '得', noun: '在地上打滾', ask: '聽到好好笑的笑話，他是什麼心情', look: '再看看圖片，他是不是笑到抱著肚子？', options: ['開心', '難過', '害怕', '生氣'], clue: '提示：笑話太有趣了，他笑到停不下來。', explain: '答案是「開心」，是「開心得在地上打滾」。' }
      ],
      say: [],
      /* 第二個短語：做什麼＋出＋怎麼樣的＋什麼東西（課本的例子是課文原句，這裡換成自己寫的） */
      phrase2: {
        intro: { example: '畫出美麗的彩虹', img: 'pz-rainbow.png',
          parts: [{ text: '畫出', role: '做什麼＋出' }, { text: '美麗的', role: '怎麼樣的' }, { text: '彩虹', role: '什麼東西' }],
          explain: '先說做什麼，加上「出」，再說做出來的東西是怎麼樣的，最後說是什麼東西。' },
        pick: [
          { id: 'p2-pz1', img: 'pz-sing.png', before: '', join: '', noun: '好聽的歌', ask: '她怎麼樣，才有好聽的歌', look: '再看看圖片，她的嘴巴張開在做什麼？', options: ['唱出', '畫出', '堆出', '蓋出'], clue: '提示：歌是用嘴巴怎麼樣出來的？', explain: '答案是「唱出」，完整的短語是「唱出好聽的歌」。' },
          { id: 'p2-pz2', img: 'pz-story.png', before: '', join: '', noun: '有趣的故事', ask: '他用筆怎麼樣，才有有趣的故事', look: '再看看圖片，他拿著筆在紙上做什麼？', options: ['寫出', '唱出', '吹出', '堆出'], clue: '提示：拿著筆在紙上，把故事怎麼樣？', explain: '答案是「寫出」，完整的短語是「寫出有趣的故事」。' },
          { id: 'p2-pz3', img: 'pz-sandcastle.png', before: '', join: '', noun: '高高的城堡', ask: '他用沙子怎麼樣，才有高高的城堡', look: '再看看圖片，他把沙子一點一點疊起來了嗎？', options: ['堆出', '唱出', '寫出', '吹出'], clue: '提示：沙子一點一點疊高，叫做什麼？', explain: '答案是「堆出」，完整的短語是「堆出高高的城堡」。' },
          { id: 'p2-pz4', img: 'pz-bubbles.png', before: '', join: '', noun: '圓圓的泡泡', ask: '她怎麼樣，才有圓圓的泡泡', look: '再看看圖片，她的嘴巴對著泡泡棒做什麼？', options: ['吹出', '寫出', '唱出', '堆出'], clue: '提示：泡泡是用嘴巴怎麼樣出來的？', explain: '答案是「吹出」，完整的短語是「吹出圓圓的泡泡」。' },
          { id: 'p2-pz5', img: 'pz-cookies.png', before: '', join: '', noun: '香香的餅乾', ask: '媽媽用烤箱怎麼樣，才有香香的餅乾', look: '再看看圖片，餅乾是從哪裡拿出來的？', options: ['烤出', '唱出', '吹出', '寫出'], clue: '提示：用烤箱做東西，叫做什麼？', explain: '答案是「烤出」，完整的短語是「烤出香香的餅乾」。' }
        ],
        fill: [
          { id: 'pz1', img: 'pz-sing.png', parts: ['唱出', '好聽的', '歌'] },
          { id: 'pz2', img: 'pz-story.png', parts: ['寫出', '有趣的', '故事'] },
          { id: 'pz3', img: 'pz-sandcastle.png', parts: ['堆出', '高高的', '城堡'] },
          { id: 'pz4', img: 'pz-bubbles.png', parts: ['吹出', '圓圓的', '泡泡'] },
          { id: 'pz5', img: 'pz-cookies.png', parts: ['烤出', '香香的', '餅乾'] }
        ]
      },
      words: [
        { word: '自得其樂', meaning: '自己一個人，也能找到快樂、玩得很開心。', img: 'self-fun.png' },
        { word: '引發', meaning: '讓另一件事跟著出現。', img: 'cause.png' }
      ],
      choose: [
        { id: 'pw1', word: '自得其樂', options: ['下雨天不能出門，弟弟在家畫畫，自得其樂。', '大家都不理他，他好難過，自得其樂。'], clue: '提示：想一想，「自得其樂」的人，心裡是快樂還是難過？', explain: '第一句用得對：弟弟一個人畫畫也很開心。第二句他很難過，就不是自得其樂。' },
        { id: 'pw2', word: '引發', options: ['一句玩笑話，引發了一場大爭吵。', '我今天早上引發了一碗麵。'], clue: '提示：想一想，「引發」是讓一件事發生，還是吃東西？', explain: '第一句用得對：一句玩笑話，讓爭吵發生了。第二句說的是吃麵，不能用「引發」。' }
      ],
      make: [
        { id: 'pm1', word: '自得其樂', clue: '提示：想想看，你一個人的時候，做什麼事也會很開心？', model: '放假時，我一個人看漫畫，自得其樂。' },
        { id: 'pm2', word: '引發', clue: '提示：想想看，有什麼事情會讓另一件事跟著發生？', model: '他的笑話引發全班大笑。' }
      ]
    },
    pattern: [
      { key: 'meiyou', id: 'my', title: '沒有……，卻能……', img: 'meiyou.png',
        meaning: '先說少了什麼，再用「卻能」說出還是做得到的事。',
        examples: ['企鵝沒有會飛的翅膀，卻能在水裡游得很快。'],
        match: [
          { id: 'pt-my-m1', img: 'pt-balloon-fly.png', front: '氣球沒有翅膀，', options: ['卻能飛上天空。', '卻能在地上跑步。', '卻能說故事給我聽。'], clue: '提示：看看圖片，氣球在哪裡？', explain: '答案是「卻能飛上天空」：氣球沒有翅膀，還是飛得起來。' },
          { id: 'pt-my-m2', img: 'pt-snail-crawl.png', front: '蝸牛沒有長腳，', options: ['卻能慢慢的往前爬。', '卻能飛到月亮上。', '卻能唱出好聽的歌。'], clue: '提示：看看圖片，蝸牛在葉子上做什麼？', explain: '答案是「卻能慢慢的往前爬」：蝸牛沒有長腳，還是能前進。' },
          { id: 'pt-my-m3', img: 'pt-fish-sleep.png', front: '魚沒有眼皮，', options: ['卻能在水裡睡覺。', '卻能爬到樹上。', '卻能在天上飛。'], clue: '提示：看看圖片，魚在水裡靜靜的做什麼？', explain: '答案是「卻能在水裡睡覺」：魚不能閉眼睛，還是會睡覺。' }
        ],
        conj: [
          { id: 'pt-my-c1', full: '小草沒有雙手，卻能從石頭縫裡長出來。', img: 'pt-grass-rock.png', sentence: '小草＿＿雙手，＿＿從石頭縫裡長出來。', options: ['沒有……，卻能……', '為了……，只好……', '即使……也……'], clue: '提示：小草少了手，還是做到了一件事。數數看有幾個空格。', explain: '答案是「沒有……，卻能……」：小草沒有手，卻能從石頭縫裡長出來。' },
          { id: 'pt-my-c2', full: '蜜蜂沒有大大的身體，卻能做出甜甜的蜂蜜。', img: 'pt-bee-honey.png', sentence: '蜜蜂＿＿大大的身體，＿＿做出甜甜的蜂蜜。', options: ['沒有……，卻能……', '為了……，只好……', '即使……也……'], clue: '提示：蜜蜂身體很小，還是做到了一件事。數數看有幾個空格。', explain: '答案是「沒有……，卻能……」：蜜蜂沒有大大的身體，卻能做出甜甜的蜂蜜。' },
          { id: 'pt-my-c3', full: '弟弟沒有學過，卻能自己拼好拼圖。', img: 'pt-puzzle.png', sentence: '弟弟＿＿學過，＿＿自己拼好拼圖。', options: ['沒有……，卻能……', '為了……，只好……', '即使……也……'], clue: '提示：弟弟沒學過，還是做到了。數數看有幾個空格。', explain: '答案是「沒有……，卻能……」：弟弟沒有學過，卻能自己拼好拼圖。' }
        ],
        half: [
          { id: 'pt-my-h1', front: '小鳥沒有雙手，', clue: '提示：小鳥沒有雙手，還是能做到什麼事？記得要說「卻能」。', model: '卻能用嘴巴做出鳥巢。' },
          { id: 'pt-my-h2', front: '我的個子沒有很高，', clue: '提示：個子不高，你還是能做到什麼？記得要說「卻能」。', model: '卻能投進好多球。' }
        ],
        whole: [
          { id: 'pt-my-w1', clue: '提示：先用「沒有」說少了什麼，再用「卻能」說還是做得到的事。想想看：小狗沒有辦法說話，卻能怎麼樣？', model: '小狗沒有辦法說話，卻能用尾巴讓我知道牠很開心。' }
        ] },
      { key: 'zhihao', id: 'zh', title: '為了……，只好……', img: 'zhihao.png',
        meaning: '先用「為了」說想做到的事，再用「只好」說不得不做的事。',
        examples: ['為了不吵醒寶寶，我只好小聲說話。'],
        match: [
          { id: 'pt-zh-m1', img: 'pt-wait-rain.png', front: '為了不被雨淋濕，', options: ['我們只好在屋簷下等雨停。', '我們只好跳進游泳池裡玩。', '我們只好把雨傘收起來。'], clue: '提示：看看圖片，他們站在哪裡？', explain: '答案是「我們只好在屋簷下等雨停」：不想淋濕，只能等雨停。' },
          { id: 'pt-zh-m2', img: 'pt-less-candy.png', front: '為了保護牙齒，', options: ['弟弟只好少吃糖果。', '弟弟只好每天吃一大包糖。', '弟弟只好不刷牙。'], clue: '提示：看看圖片，弟弟把糖果怎麼了？', explain: '答案是「弟弟只好少吃糖果」：想保護牙齒，只能少吃糖。' },
          { id: 'pt-zh-m3', img: 'pt-run-bus.png', front: '為了趕上公車，', options: ['哥哥只好一路跑過去。', '哥哥只好坐下來睡覺。', '哥哥只好慢慢散步。'], clue: '提示：看看圖片，哥哥是用走的還是用跑的？', explain: '答案是「哥哥只好一路跑過去」：快趕不上了，只能用跑的。' }
        ],
        conj: [
          { id: 'pt-zh-c1', full: '為了拿到高處的書，我只好站上椅子。', img: 'pt-high-shelf.png', sentence: '＿＿拿到高處的書，我＿＿站上椅子。', options: ['為了……，只好……', '沒有……，卻能……', '即使……也……'], clue: '提示：想做到一件事，不得不這樣做。數數看有幾個空格。', explain: '答案是「為了……，只好……」：為了拿到高處的書，我只好站上椅子。' },
          { id: 'pt-zh-c2', full: '為了把作業寫完，姐姐只好不看電視。', img: 'pt-no-tv.png', sentence: '＿＿把作業寫完，姐姐＿＿不看電視。', options: ['為了……，只好……', '沒有……，卻能……', '即使……也……'], clue: '提示：想把作業寫完，不得不放下什麼？數數看有幾個空格。', explain: '答案是「為了……，只好……」：為了把作業寫完，姐姐只好不看電視。' },
          { id: 'pt-zh-c3', full: '為了讓小貓吃飽，我只好把魚分給牠。', img: 'pt-share-fish.png', sentence: '＿＿讓小貓吃飽，我＿＿把魚分給牠。', options: ['為了……，只好……', '沒有……，卻能……', '即使……也……'], clue: '提示：想讓小貓吃飽，不得不怎麼做？數數看有幾個空格。', explain: '答案是「為了……，只好……」：為了讓小貓吃飽，我只好把魚分給牠。' }
        ],
        half: [
          { id: 'pt-zh-h1', front: '為了不遲到，', clue: '提示：想不遲到，你不得不怎麼做？記得要說「只好」。', model: '我只好早一點起床。' },
          { id: 'pt-zh-h2', front: '為了身體健康，', clue: '提示：想要身體健康，你不得不少做什麼？記得要說「只好」。', model: '我只好少喝飲料。' }
        ],
        whole: [
          { id: 'pt-zh-w1', clue: '提示：先用「為了」說想做到的事，再用「只好」說不得不做的事。想想看：明天要考試，你只好怎麼樣？', model: '為了明天的考試，我只好今天不出去玩。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'redup', name: '疊字', meaning: '同一個字連在一起重複用，讀起來更好聽。', example: '課文說韋齊從小喜歡「唱唱跳跳」，彈琴時「慢慢」的敲。',
          show: { sentence: '小鳥在樹上唱唱跳跳，好快樂。' },
          yesno: [
            { id: 'rh-re-y1', sentence: '她每天開開心心的練習跳舞。', answer: true, clue: '提示：形容練舞的字裡，有沒有同一個字連在一起？', explain: '是疊字：「開開心心」是同一個字重複用。' },
            { id: 'rh-re-y2', sentence: '她每天很開心的練習跳舞。', answer: false, clue: '提示：仔細聽，有沒有同一個字連在一起？', explain: '不是疊字：這句話沒有重複的字。' }
          ],
          pick: [
            { id: 'rh-re-p1', options: ['琴聲輕輕的飄過來。', '琴聲飄過來。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「輕輕」是疊字。' },
            { id: 'rh-re-p2', options: ['他慢慢的爬上山頂。', '他爬上了山頂。'], clue: '提示：仔細聽，哪一句多了重複的字？', explain: '「慢慢」是疊字。' },
            { id: 'rh-re-p3', options: ['舞臺上的燈亮亮的。', '舞臺上的燈很亮。', '舞臺像一座大花園。'], clue: '提示：哪一句有同一個字連在一起？', explain: '「亮亮」是疊字。' },
            { id: 'rh-re-p4', options: ['大家高高興興的去看表演。', '大家去看表演。', '表演好像一場美夢。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「高高興興」是疊字。' },
            { id: 'rh-re-p5', options: ['她穩穩的走上舞臺。', '她走上舞臺。', '舞臺像一個發光的盒子。', '音樂在空中跳舞。'], clue: '提示：哪一句有同一個字連著說兩次？', explain: '「穩穩」是疊字。' },
            { id: 'rh-re-p6', options: ['湖水藍藍的，好漂亮。', '湖水很藍。', '湖水像一面鏡子。', '湖水對著我微笑。'], clue: '提示：仔細聽，哪一句有重複的字？', explain: '「藍藍」是疊字。' }
          ] },
        { key: 'repeat', name: '類疊', meaning: '同一個字或詞，隔開來重複說好幾次，讀起來有節奏。', example: '課文裡「別人用……，她用……」說了兩次。',
          show: { sentence: '有人唱歌，有人跳舞，大家都好開心。', mark: ['有人'] },
          yesno: [
            { id: 'rh-rp-y1', sentence: '沒有翅膀也能飛，沒有腳也能走。', answer: true, mark: ['沒有', '也能'], clue: '提示：找找看，有沒有同樣的說法隔開來說了兩次？', explain: '是類疊：「沒有……也能……」隔開來說了兩次。' },
            { id: 'rh-rp-y2', sentence: '小鳥沒有翅膀就不能飛。', answer: false, clue: '提示：仔細聽，有沒有同樣的說法說了好幾次？', explain: '不是類疊：這句話沒有重複的說法。' }
          ],
          pick: [
            { id: 'rh-rp-p1', options: ['你用手畫，我用腳畫，大家一起畫。', '我們一起畫畫。'], mark: ['用手畫', '用腳畫'], clue: '提示：哪一句有同樣的說法重複說？', explain: '「用手畫」、「用腳畫」重複說「用……畫」，是類疊。' },
            { id: 'rh-rp-p2', options: ['今天練，明天練，天天都練。', '我天天都練習。'], mark: ['天練'], clue: '提示：仔細聽，哪一句有同一個字隔開來說了好幾次？', explain: '「練」隔開來說了好幾次，是類疊。' },
            { id: 'rh-rp-p3', options: ['山也爬過，海也游過，她什麼都不怕。', '她爬過山、游過海。', '她勇敢得像一頭獅子。'], mark: ['也爬過', '也游過'], clue: '提示：哪一句有同樣的說法重複說？', explain: '「也……過」說了兩次，是類疊。' },
            { id: 'rh-rp-p4', options: ['一下又一下，她終於敲完一首歌。', '她敲完了一首歌。', '琴鍵在她的手下唱歌。'], mark: ['一下又一下'], clue: '提示：仔細聽，哪一句有同樣的話說了兩次？', explain: '「一下又一下」重複說「一下」，是類疊。' },
            { id: 'rh-rp-p5', options: ['跳一次，跌一次，她還是不放棄。', '她跌倒了好幾次。', '她的舞姿像一隻蝴蝶。', '舞臺上的燈好亮。'], mark: ['一次'], clue: '提示：哪一句有同樣的詞隔開來說了兩次？', explain: '「一次」隔開來說了兩次，是類疊。' },
            { id: 'rh-rp-p6', options: ['有人拍手，有人歡呼，有人感動得哭了。', '大家都很感動。', '掌聲像打雷一樣響。', '音樂在空中跳舞。'], mark: ['有人'], clue: '提示：仔細聽，哪一句有同樣的詞說了好幾次？', explain: '「有人」說了三次，是類疊。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '舞臺上的姐姐笑咪咪的，好可愛。', answer: '疊字', clue: '提示：找找看，有沒有同一個字連在一起？', explain: '答案是「疊字」：「咪咪」是同一個字連在一起重複用。' },
        { id: 'rh2', sentence: '小草綠綠的，花兒紅紅的。', answer: '疊字', clue: '提示：仔細聽，有沒有同一個字連著說？', explain: '答案是「疊字」：「綠綠」、「紅紅」是同一個字連在一起。' },
        { id: 'rh3', sentence: '你跑你的，我跳我的，大家都很開心。', answer: '類疊', mark: ['你跑你的', '我跳我的'], clue: '提示：找找看，有沒有同樣的說法隔開來說了兩次？', explain: '答案是「類疊」：「你跑你的」、「我跳我的」是同樣的說法隔開來重複。' },
        { id: 'rh4', sentence: '一次不行，就再試一次。', answer: '類疊', mark: ['一次'], clue: '提示：仔細聽，有沒有同一個詞隔開來說了兩次？', explain: '答案是「類疊」：「一次」隔開來說了兩次。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.B03 = d; }
})(this);

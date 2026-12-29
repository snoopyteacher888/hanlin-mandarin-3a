/* 五下（康軒）第 6 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['配音員、聲音導演', '小記者、醫師', '作者、女兒', '晏子、齊景公'], paras: [1, 3], why: '課文介紹配音員，錄音時還有聲音導演在旁邊帶領。' },
      { id: 'wh-shi', key: '事', options: ['介紹配音員一天的工作', '配音員去拍電影', '大家去看演唱會', '導演寫劇本'], paras: [1, 7], why: '課文從上班前寫到下班後，一步一步說明配音員怎麼工作。' },
      { id: 'wh-time', key: '時', options: ['工作開始前到下班以後', '中秋節晚上', '春秋時代', '下雪的冬天'], paras: [2, 6], why: '先寫上班前暖聲，再寫錄音，最後寫下班後還要練功。' },
      { id: 'wh-di', key: '地', options: ['錄音室', '醫院', '海邊沙灘', '古代朝廷'], paras: [3, 4], why: '配音員大部分的工作都在錄音室裡完成。' },
      { id: 'wh-wu', key: '物', options: ['劇本、耳機、螢幕、麥克風', '月餅、燈籠', '化石、防護衣', '小車、跑車'], paras: [3, 5], why: '配音員看著螢幕、戴著耳機、拿著劇本，對著麥克風說話。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['「飾演」是什麼意思？', '同一個配音員，配了小公主、小男孩，還配了誰？'], why: '「飾演」就是扮演。一個人要用不同的聲音，扮演好幾個不同的角色。' },
      qj: { think: ['如果配音員自己一點也不難過，聲音聽起來會怎樣？', '觀眾聽到真心的聲音，會有什麼感覺？'], why: '配音員真的投入感情，聲音才會自然感人，觀眾也會跟著開心或難過，這就是共鳴。' }
    },
    talkChoices: {
      k1: { good: ['我最想配勇敢的小獅子，因為牠的聲音很有力量。', '我想配愛搞笑的機器人，因為可以讓大家開心。'], bad: ['我想當配音員，每天在錄音室裡對著麥克風講話。', '我最喜歡看卡通，因為放學回家看了可以放鬆。'], why: '題目問最想配哪個角色、為什麼。「對著麥克風講話」沒有說角色；「喜歡看卡通」沒有說想配誰。' },
      k2: { good: ['開心時聲音又高又快，難過時聲音又低又慢。', '開心時會笑著說，難過時聲音會發抖。'], bad: ['開心和難過是兩種心情，每個人都有過。', '我一開心就想唱歌，心裡難過就想回房間睡覺。'], why: '題目要比聲音哪裡不同。「兩種心情」和「就想唱歌」都沒有說聲音怎麼變。' }
    },
    hanzi: [
      { id: 'h-份', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['分', 's', '']] }, char: '份', zhuyin: 'ㄈㄣˋ', radical: '人', strokes: 6, words: ['份', '月份'], say: '份，月份的份', cloze: '月＿', img: 'dream-job.png', options: ['份', '分', '粉', '紛'], clue: '這個字的左邊是人字旁，右邊是「分」。', explain: '答案是「份」；「分」的左邊沒有東西，「粉」的左邊是「米」，「紛」的左邊是糸字旁。', parts: ['亻', '分'], story: '左邊是人，右邊是「分」。把東西分給每個人，每人拿到的一部分就是一「份」。', sentence: '日曆上的五月份有很多假日。', build: { layout: 'lr', show: ['？', '分'], answer: '亻', options: ['亻', '米', '糸', '扌'], clue: '想一想：把東西分給每個人，左邊放什麼部首？' } },
      { id: 'h-睹', combo: { layout: 'lr', parts: [['目', 'm', '眼睛'], ['者', 's', '']] }, char: '睹', zhuyin: 'ㄉㄨˇ', radical: '目', strokes: 13, words: ['先睹為快', '目睹'], say: '睹，目睹的睹', cloze: '目＿', img: 'first-look.png', options: ['睹', '賭', '堵', '都'], clue: '這個字的左邊是目字旁，右邊是「者」。', explain: '答案是「睹」；「賭」的左邊是「貝」，「堵」的左邊是土字旁，「都」的右邊是耳朵旁。', parts: ['目', '者'], story: '左邊是眼睛，右邊的「者」念起來有點像這個字。用眼睛親自看到，就是「目睹」。', sentence: '他親眼目睹了一場流星雨。', build: { layout: 'lr', show: ['？', '者'], answer: '目', options: ['目', '貝', '土', '日'], clue: '想一想：親自看見要用眼睛，左邊放什麼部首？' } },
      { id: 'h-杯', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['不', 's', '']] }, char: '杯', zhuyin: 'ㄅㄟ', radical: '木', strokes: 8, words: ['杯', '茶杯'], say: '杯，茶杯的杯', cloze: '茶＿', img: 'cup.png', options: ['杯', '林', '否', '坯'], clue: '這個字的左邊是木字旁，右邊是「不」。', explain: '答案是「杯」；「林」的右邊是「木」，「否」的下面是「口」，「坯」的左邊是土字旁。', parts: ['木', '不'], story: '左邊是木，右邊的「不」念起來有點像這個字。古時候用木頭做的、裝水喝的器具，就是「杯」。', sentence: '奶奶用小茶杯泡熱茶。', build: { layout: 'lr', show: ['？', '不'], answer: '木', options: ['木', '土', '口', '亻'], clue: '想一想：古時候喝水的器具用樹幹做成，左邊放什麼部首？' } },
      { id: 'h-奏', combo: { type: '會意字', pict: '上面像兩隻手捧著東西，下面是「天」。雙手恭敬的獻上東西，後來也指演出音樂。' }, char: '奏', zhuyin: 'ㄗㄡˋ', radical: '大', strokes: 9, words: ['節奏', '演奏'], say: '奏，演奏的奏', cloze: '演＿', img: 'rhythm.png', options: ['奏', '秦', '泰', '春'], clue: '這個字的上面是三橫一豎加撇捺，下面是「天」。', explain: '答案是「奏」；「秦」的下面是「禾」，「泰」的下面是「氺」，「春」的下面是「日」。', parts: ['三', '人', '天'], story: '上面像雙手捧著東西，下面是天。雙手獻上，後來指用樂器演出，就是「演奏」。', sentence: '樂團正在臺上演奏。' },
      { id: 'h-盯', combo: { layout: 'lr', parts: [['目', 'm', '眼睛'], ['丁', 's', '']] }, char: '盯', zhuyin: 'ㄉㄧㄥ', radical: '目', strokes: 7, words: ['盯著', '緊盯'], say: '盯，緊盯的盯', cloze: '緊＿', img: 'stare.png', options: ['盯', '訂', '釘', '町'], clue: '這個字的左邊是目字旁，右邊是「丁」。', explain: '答案是「盯」；「訂」的左邊是言字旁，「釘」的左邊是金字旁，「町」的左邊是「田」。', parts: ['目', '丁'], story: '左邊是眼睛，右邊的「丁」念起來像這個字。眼睛一直看著不移開，就是「盯」。', sentence: '守門員緊盯著飛來的球。', build: { layout: 'lr', show: ['？', '丁'], answer: '目', options: ['目', '言', '金', '田'], clue: '想一想：一直看著不移開要用眼睛，左邊放什麼部首？' } },
      { id: 'h-燦', combo: { layout: 'lr', parts: [['火', 'm', '火'], ['粲', 's', '']] }, char: '燦', zhuyin: 'ㄘㄢˋ', radical: '火', strokes: 17, words: ['燦爛', '燦爛的陽光'], say: '燦，燦爛的燦', cloze: '＿爛的陽光', img: 'brilliant.png', options: ['燦', '璨', '粲', '餐'], clue: '這個字的左邊是火字旁，右邊是「粲」。', explain: '答案是「燦」；「璨」的左邊是玉字旁，「粲」的左邊沒有東西，「餐」的下面是「食」。', parts: ['火', '粲'], story: '左邊是火，右邊的「粲」念起來像這個字。火光明亮耀眼，就是「燦爛」。', sentence: '今天的陽光好燦爛。', build: { layout: 'lr', show: ['？', '粲'], answer: '火', options: ['火', '王', '米', '日'], clue: '想一想：光亮得耀眼，左邊放什麼部首？' } },
      { id: 'h-魔', combo: { type: '形聲字', pict: '外面是「麻」，念起來有點像這個字；裡面是「鬼」，表示神祕又有法力。' }, char: '魔', zhuyin: 'ㄇㄛˊ', radical: '鬼', strokes: 21, words: ['魔法', '魔術'], say: '魔，魔術的魔', cloze: '＿術', img: 'magic.png', options: ['魔', '磨', '摩', '麼'], clue: '這個字的外面是「麻」，裡面是「鬼」。', explain: '答案是「魔」；「磨」的下面是「石」，「摩」的下面是「手」，「麼」的下面是「幺」。', parts: ['麻', '鬼'], story: '上面是麻，下面是鬼。神祕又有法力的東西，就是「魔」。', sentence: '魔術師從帽子裡變出一隻兔子。' },
      { id: 'h-嗓', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['桑', 's', '']] }, char: '嗓', zhuyin: 'ㄙㄤˇ', radical: '口', strokes: 13, words: ['嗓音', '嗓子'], say: '嗓，嗓子的嗓', cloze: '＿子', img: 'voice.png', options: ['嗓', '桑', '搡', '顙'], clue: '這個字的左邊是口字旁，右邊是「桑」。', explain: '答案是「嗓」；「桑」的左邊沒有東西，「搡」的左邊是提手旁，「顙」的右邊是「頁」。', parts: ['口', '桑'], story: '左邊是口，右邊的「桑」念起來像這個字。從嘴巴、喉嚨發出的聲音，就是「嗓音」。', sentence: '他喊得太大聲，嗓子都痛了。', build: { layout: 'lr', show: ['？', '桑'], answer: '口', options: ['口', '扌', '木', '日'], clue: '想一想：聲音從嘴巴發出，左邊放什麼部首？' } },
      { id: 'h-啞', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['亞', 's', '']] }, char: '啞', zhuyin: 'ㄧㄚˇ', radical: '口', strokes: 11, words: ['沙啞', '啞鈴'], say: '啞，啞鈴的啞', cloze: '＿鈴', img: 'hoarse.png', options: ['啞', '亞', '惡', '壓'], clue: '這個字的左邊是口字旁，右邊是「亞」。', explain: '答案是「啞」；「亞」的左邊沒有東西，「惡」的下面是「心」，「壓」的下面是「土」。', parts: ['口', '亞'], story: '左邊是口，右邊的「亞」念起來像這個字。嘴巴發不出清楚的聲音，就是「啞」。', sentence: '哥哥拿著啞鈴練習手臂的力氣。', build: { layout: 'lr', show: ['？', '亞'], answer: '口', options: ['口', '心', '土', '扌'], clue: '想一想：嗓子發不出聲音，左邊放什麼部首？' } },
      { id: 'h-咳', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['亥', 's', '']] }, char: '咳', zhuyin: 'ㄎㄜˊ', radical: '口', strokes: 9, words: ['咳個不停', '咳嗽'], say: '咳，咳嗽的咳', cloze: '＿嗽', img: 'cough.png', options: ['咳', '孩', '刻', '該'], clue: '這個字的左邊是口字旁，右邊是「亥」。', explain: '答案是「咳」；「孩」的左邊是子字旁，「刻」的右邊是立刀旁，「該」的左邊是言字旁。', parts: ['口', '亥'], story: '左邊是口，右邊的「亥」念起來有點像這個字。喉嚨不舒服，從嘴巴用力衝出氣來，就是「咳嗽」。', sentence: '他感冒了，一直咳嗽。', build: { layout: 'lr', show: ['？', '亥'], answer: '口', options: ['口', '子', '言', '刂'], clue: '想一想：喉嚨不舒服，從嘴巴衝出氣，左邊放什麼部首？' } },
      { id: 'h-促', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['足', 's', '']] }, char: '促', zhuyin: 'ㄘㄨˋ', radical: '人', strokes: 9, words: ['急促', '促進'], say: '促，促進的促', cloze: '＿進', img: 'hurried.png', options: ['促', '捉', '足', '趕'], clue: '這個字的左邊是人字旁，右邊是「足」。', explain: '答案是「促」；「捉」的左邊是提手旁，「足」的左邊沒有東西，「趕」的外面是走字旁。', parts: ['亻', '足'], story: '左邊是人，右邊是「足」。人的腳步急急忙忙的，就是「急促」，後來也指推動、催。', sentence: '多運動可以促進身體健康。', build: { layout: 'lr', show: ['？', '足'], answer: '亻', options: ['亻', '扌', '走', '彳'], clue: '想一想：人急急忙忙的催著，左邊放什麼部首？' } },
      { id: 'h-喘', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['耑', 's', '']] }, char: '喘', zhuyin: 'ㄔㄨㄢˇ', radical: '口', strokes: 12, words: ['氣喘吁吁', '喘氣'], say: '喘，喘氣的喘', cloze: '＿氣', img: 'panting.png', options: ['喘', '端', '瑞', '湍'], clue: '這個字的左邊是口字旁，右邊是「耑」。', explain: '答案是「喘」；「端」的左邊是「立」，「瑞」的左邊是玉字旁，「湍」的左邊是三點水。', parts: ['口', '耑'], story: '左邊是口，右邊的「耑」念起來有點像這個字。跑累了，張開嘴巴急急的呼吸，就是「喘氣」。', sentence: '他跑上山頂，累得直喘氣。', build: { layout: 'lr', show: ['？', '耑'], answer: '口', options: ['口', '立', '王', '氵'], clue: '想一想：張開嘴巴急急的呼吸，左邊放什麼部首？' } },
      { id: 'h-伏', combo: { type: '會意字', pict: '左邊是人，右邊是犬（狗）。狗趴在人的旁邊，就是這個字，有趴下、藏起來的意思。' }, char: '伏', zhuyin: 'ㄈㄨˊ', radical: '人', strokes: 6, words: ['埋伏', '起伏'], say: '伏，起伏的伏', cloze: '起＿', img: 'ambush.png', options: ['伏', '優', '狀', '代'], clue: '這個字的左邊是人字旁，右邊是「犬」。', explain: '答案是「伏」；「優」的右邊是「憂」，「狀」的左邊是「爿」，「代」的右邊是「弋」。', parts: ['亻', '犬'], story: '左邊是人，右邊是狗。狗趴在人身邊，就是「伏」，藏起來等著也叫「埋伏」。', sentence: '山路高高低低，起伏很大。' },
      { id: 'h-憂', combo: { type: '形聲字', pict: '中間有「心」，上面像低著頭，下面像慢慢走路。心裡有事、低頭慢走，就是這個字。' }, char: '憂', zhuyin: 'ㄧㄡ', radical: '心', strokes: 15, words: ['忽喜忽憂', '憂愁'], say: '憂，憂愁的憂', cloze: '＿愁', img: 'mood-swing.png', options: ['憂', '優', '擾', '夏'], clue: '這個字的中間有「心」，下面是「夂」。', explain: '答案是「憂」；「優」的左邊是人字旁，「擾」的左邊是提手旁，「夏」的中間沒有「心」。', parts: ['百', '冖', '心', '夂'], story: '中間是心，下面像慢慢走。心裡有煩惱、走得很慢，就是「憂愁」。', sentence: '奶奶生病了，全家都很憂愁。' },
      { id: 'h-魅', combo: { layout: 'lr', parts: [['鬼', 'm', '精怪'], ['未', 's', '']] }, char: '魅', zhuyin: 'ㄇㄟˋ', radical: '鬼', strokes: 15, words: ['魅力', '魅力十足'], say: '魅，魅力的魅', cloze: '＿力十足', img: 'charm.png', options: ['魅', '魁', '味', '妹'], clue: '這個字的左邊是「鬼」，右邊是「未」。', explain: '答案是「魅」；「魁」的右邊是「斗」，「味」的左邊是口字旁，「妹」的左邊是女字旁。', parts: ['鬼', '未'], story: '左邊是鬼，右邊的「未」念起來有點像這個字。傳說中會迷惑人的精怪叫「魅」，後來吸引人的力量叫「魅力」。', sentence: '這位歌手魅力十足，大家都喜歡他。', build: { layout: 'lr', show: ['？', '未'], answer: '鬼', options: ['鬼', '口', '女', '斗'], clue: '想一想：傳說中會迷惑人的精怪，左邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-份', cloze: true, clozeOptions: ['份', '條', '隻', '輛'], word: '份', meaning: '計算工作、禮物、報紙等的單位。', example: '爸爸每天早上都買一＿報紙。', img: 'dream-job.png', options: ['份', '魅力', '急促', '共鳴'] },
      { id: 'v-先睹為快', cloze: true, clozeOptions: ['先睹為快', '視而不見', '閉目養神', '不聞不問'], word: '先睹為快', meaning: '搶在別人前面看到，覺得很開心。', example: '新書一上市，他就搶著去買，想要＿＿＿＿。', img: 'first-look.png', options: ['先睹為快', '杯', '盯著', '埋伏'] },
      { id: 'v-經年累月', cloze: true, clozeOptions: ['經年累月', '一時半刻', '轉眼之間', '三兩下'], word: '經年累月', meaning: '很長很長的一段時間。', example: '這塊石頭被海浪＿＿＿＿的拍打，變得好光滑。', img: 'years-practice.png', options: ['經年累月', '燦爛', '沙啞', '詮釋'] },
      { id: 'v-收放自如', cloze: true, clozeOptions: ['收放自如', '手忙腳亂', '亂七八糟', '一團混亂'], word: '收放自如', meaning: '能隨心控制，要大要小都很順手。', example: '他放風箏的技術很好，線拉得＿＿＿＿。', img: 'control.png', options: ['收放自如', '節奏', '魔法', '份'] },
      { id: 'v-杯', cloze: true, clozeOptions: ['杯', '本', '張', '雙'], word: '杯', meaning: '裝水或飲料的器具，也是計算飲料的單位。', example: '運動完，他一口氣喝了兩＿水。', img: 'cup.png', options: ['杯', '忽喜忽憂', '嗓音', '緊湊'] },
      { id: 'v-緊湊', cloze: true, clozeOptions: ['緊湊', '鬆散', '空閒', '悠哉'], word: '緊湊', meaning: '一件接一件，中間沒有空檔。', example: '旅行的行程排得很＿＿，一刻也沒休息。', img: 'tight-schedule.png', options: ['緊湊', '先睹為快', '咳個不停', '魅力'] },
      { id: 'v-節奏', cloze: true, clozeOptions: ['節奏', '顏色', '味道', '重量'], word: '節奏', meaning: '事情進行的快慢和規律。', example: '大家跟著音樂的＿＿一起拍手。', img: 'rhythm.png', options: ['節奏', '氣喘吁吁', '經年累月', '盯著'] },
      { id: 'v-盯著', cloze: true, clozeOptions: ['盯著', '閉著', '背著', '躺著'], word: '盯著', meaning: '眼睛一直集中注視。', example: '小貓＿＿魚缸裡的金魚，一動也不動。', img: 'stare.png', options: ['盯著', '共鳴', '收放自如', '急促'] },
      { id: 'v-燦爛', cloze: true, clozeOptions: ['燦爛', '黯淡', '灰暗', '模糊'], word: '燦爛', meaning: '光彩鮮明，十分耀眼。', example: '她露出＿＿的笑容。', img: 'brilliant.png', options: ['燦爛', '埋伏', '杯', '詮釋'] },
      { id: 'v-魔法', cloze: true, clozeOptions: ['魔法', '功課', '早餐', '鉛筆'], word: '魔法', meaning: '神奇的本領，能變出不可思議的事。', example: '故事裡的女巫用＿＿把南瓜變成馬車。', img: 'magic.png', options: ['魔法', '沙啞', '份', '緊湊'] },
      { id: 'v-嗓音', cloze: true, clozeOptions: ['嗓音', '腳步', '手指', '眼神'], word: '嗓音', meaning: '說話或唱歌時發出的聲響。', example: '老師的＿＿很溫柔，大家都喜歡聽她說故事。', img: 'voice.png', options: ['嗓音', '經年累月', '忽喜忽憂', '燦爛'] },
      { id: 'v-沙啞', cloze: true, clozeOptions: ['沙啞', '清脆', '響亮', '甜美'], word: '沙啞', meaning: '聲音低沉、不清亮。', example: '他感冒了，說話的聲音很＿＿。', img: 'hoarse.png', options: ['沙啞', '魔法', '節奏', '先睹為快'] },
      { id: 'v-咳個不停', cloze: true, clozeOptions: ['咳個不停', '笑個不停', '唱個不停', '跳個不停'], word: '咳個不停', meaning: '喉嚨一直發出急促的聲響，沒辦法止住。', example: '他吸到煙，嗆得＿＿＿＿。', img: 'cough.png', options: ['咳個不停', '盯著', '魅力', '收放自如'] },
      { id: 'v-急促', cloze: true, clozeOptions: ['急促', '緩慢', '悠閒', '平靜'], word: '急促', meaning: '又快又短。', example: '門外傳來一陣＿＿的敲門聲。', img: 'hurried.png', options: ['急促', '杯', '嗓音', '經年累月'] },
      { id: 'v-氣喘吁吁', cloze: true, clozeOptions: ['氣喘吁吁', '輕輕鬆鬆', '不慌不忙', '心平氣和'], word: '氣喘吁吁', meaning: '呼吸又急又重的樣子。', example: '他一路跑到學校，累得＿＿＿＿。', img: 'panting.png', options: ['氣喘吁吁', '燦爛', '份', '詮釋'] },
      { id: 'v-埋伏', cloze: true, clozeOptions: ['埋伏', '睡覺', '唱歌', '投降'], word: '埋伏', meaning: '藏在暗處，等著突然攻擊。', example: '小貓＿＿在草叢裡，準備撲向蝴蝶。', img: 'ambush.png', options: ['埋伏', '節奏', '沙啞', '先睹為快'] },
      { id: 'v-忽喜忽憂', cloze: true, clozeOptions: ['忽喜忽憂', '平平靜靜', '一直開心', '從不擔心'], word: '忽喜忽憂', meaning: '一下子高興，一下子擔心。', example: '等待比賽結果時，他的心情＿＿＿＿。', img: 'mood-swing.png', options: ['忽喜忽憂', '緊湊', '咳個不停', '魔法'] },
      { id: 'v-共鳴', cloze: true, clozeOptions: ['共鳴', '吵架', '分開', '冷漠'], word: '共鳴', meaning: '別人的感受，也引起自己相同的感覺。', example: '這首歌唱出大家的心聲，引起很多人的＿＿。', img: 'resonate.png', options: ['共鳴', '急促', '杯', '盯著'] },
      { id: 'v-詮釋', cloze: true, clozeOptions: ['詮釋', '弄丟', '藏起', '撕破'], word: '詮釋', meaning: '解說，把意思表現出來。', example: '這位演員把角色＿＿得很好。', img: 'interpret.png', options: ['詮釋', '氣喘吁吁', '嗓音', '份'] },
      { id: 'v-魅力', cloze: true, clozeOptions: ['魅力', '灰塵', '雜音', '病痛'], word: '魅力', meaning: '很吸引人的特別本領。', example: '這本書很有＿＿，讓人一看就停不下來。', img: 'charm.png', options: ['魅力', '埋伏', '燦爛', '收放自如'] }
    ],
    charwords: [
      { id: 'cw-份', char: '份', img: 'cw-calendar.png', charMeaning: '一部分。', word: '月份', meaning: '一年十二段中的某一段。', example: '我的生日在八＿＿。', options: ['月份', '目睹', '演奏', '啞鈴'] },
      { id: 'cw-睹', char: '睹', img: 'cw-meteor.png', charMeaning: '看見。', word: '目睹', meaning: '親眼看見。', example: '他親眼＿＿了一場流星雨。', options: ['目睹', '茶杯', '緊盯', '促進'] },
      { id: 'cw-杯', char: '杯', img: 'cw-teacup.png', charMeaning: '裝水的器具。', word: '茶杯', meaning: '泡熱飲用的小器具。', example: '爺爺拿起＿＿，慢慢的喝茶。', options: ['茶杯', '魔術', '喘氣', '月份'] },
      { id: 'cw-奏', char: '奏', img: 'cw-orchestra.png', charMeaning: '用樂器表演。', word: '演奏', meaning: '用樂器表演音樂。', example: '她在音樂會上＿＿鋼琴。', options: ['演奏', '嗓子', '起伏', '目睹'] },
      { id: 'cw-盯', char: '盯', img: 'cw-goalkeeper.png', charMeaning: '一直看著。', word: '緊盯', meaning: '眼睛一直看著，不放鬆。', example: '守門員＿＿著飛來的球。', options: ['緊盯', '咳嗽', '憂愁', '茶杯'] },
      { id: 'cw-燦', char: '燦', img: 'cw-sunshine.png', charMeaning: '明亮。', word: '燦爛的陽光', meaning: '明亮耀眼的日光。', example: '＿＿＿＿＿照在大地上。', options: ['燦爛的陽光', '促進', '魅力十足', '演奏'] },
      { id: 'cw-魔', char: '魔', img: 'cw-magician.png', charMeaning: '神奇的法術。', word: '魔術', meaning: '變把戲，讓東西神奇的出現或消失。', example: '叔叔表演了一場＿＿。', options: ['魔術', '喘氣', '月份', '緊盯'] },
      { id: 'cw-嗓', char: '嗓', img: 'cw-sore-throat.png', charMeaning: '喉嚨。', word: '嗓子', meaning: '喉嚨，也指說話的聲音。', example: '他喊了一整天，＿＿都痛了。', options: ['嗓子', '起伏', '目睹', '燦爛的陽光'] },
      { id: 'cw-啞', char: '啞', img: 'cw-dumbbell.png', charMeaning: '發不出聲音。', word: '啞鈴', meaning: '練力氣用、兩頭重中間細的器材。', example: '哥哥每天舉＿＿練手臂。', options: ['啞鈴', '憂愁', '茶杯', '魔術'] },
      { id: 'cw-咳', char: '咳', img: 'cw-coughing.png', charMeaning: '喉嚨衝出氣。', word: '咳嗽', meaning: '喉嚨不舒服，用力衝出氣來。', example: '感冒＿＿要戴口罩。', options: ['咳嗽', '魅力十足', '演奏', '嗓子'] },
      { id: 'cw-促', char: '促', img: 'cw-exercise.png', charMeaning: '推動。', word: '促進', meaning: '推動，讓事情更好。', example: '多運動可以＿＿健康。', options: ['促進', '月份', '緊盯', '啞鈴'] },
      { id: 'cw-喘', char: '喘', img: 'cw-tired-runner.png', charMeaning: '急急的呼吸。', word: '喘氣', meaning: '大口大口的急急呼吸。', example: '跑完步，他坐在地上＿＿。', options: ['喘氣', '目睹', '魔術', '咳嗽'] },
      { id: 'cw-伏', char: '伏', img: 'cw-hills.png', charMeaning: '低下去。', word: '起伏', meaning: '一高一低。', example: '遠方的山脈高低＿＿。', options: ['起伏', '茶杯', '嗓子', '促進'] },
      { id: 'cw-憂', char: '憂', img: 'cw-worried.png', charMeaning: '煩惱。', word: '憂愁', meaning: '心裡煩惱、難過。', example: '他的臉上寫滿了＿＿。', options: ['憂愁', '演奏', '啞鈴', '喘氣'] },
      { id: 'cw-魅', char: '魅', img: 'cw-singer.png', charMeaning: '吸引人。', word: '魅力十足', meaning: '非常吸引人。', example: '這位歌手＿＿＿＿，臺下的觀眾都瘋狂了。', options: ['魅力十足', '緊盯', '咳嗽', '起伏'] }
    ],
    idioms: [
      { id: 'i-有目共睹', situationImg: 'id-hard-worker.png',
        anim: {
          fix: { a: { k1: ['👧', 13, 64, 12], k2: ['👦', 76, 64, 12], k3: ['🧒', 91, 64, 12] }, s: { 2: [['in', 'k1'], ['in', 'k2'], ['in', 'k3'], ['bob', 'k1'], ['bob', 'k2']], 3: [['jump', 'k1'], ['jump', 'k2'], ['jump', 'k3']] } },
          bg: 'school', a: { kid: ['🧒', 40, 62, 14], broom: ['🧹', 58, 66, 11], clap: ['👏', 75, 45, 12] },
          s: [['他每天最早到學校打掃。', [['in', 'kid'], ['pop', 'broom'], ['shake', 'broom']]],
            ['同學們都看見了。', [['pop', 'clap']]],
            ['大家都為他拍手。', [['bob', 'clap'], ['jump', 'kid']]]] },
        idiom: '有目共睹', char: '睹', meaning: '大家的眼睛都看得到，形容非常明顯。', example: '他這一年的進步，是大家有目共睹的。', situation: '他每天最早到學校打掃，同學們都看見了，大家都為他拍手。',
        fill: { options: ['她每天努力練球，大家＿＿＿＿。', '他偷偷做的事，沒有人知道，可說是＿＿＿＿。'], clue: '提示：哪一句是說大家都看得到？', explain: '第一句用得對：大家都看見她的努力。第二句沒有人知道，正好相反。' } },
      { id: 'i-杯水車薪', situationImg: 'id-small-cup-fire.png',
        anim: { bg: 'farm', a: { fire: ['🔥', 60, 55, 16], kid: ['🧒', 25, 62, 14], cup: ['🥛', 38, 55, 10] },
          s: [['一車木柴燒起來了。', [['pop', 'fire'], ['wig', 'fire']]],
            ['他拿一小杯水去潑。', [['in', 'kid'], ['pop', 'cup'], ['mv', 'cup', 52, 55]]],
            ['火太大了，一點用也沒有。', [['grow', 'fire'], ['shake', 'kid']]]] },
        idiom: '杯水車薪', char: '杯', meaning: '用一杯水去救一整車燒著的木柴，比喻力量太小，解決不了問題。', example: '只靠一個人撿垃圾，對整片海灘來說是杯水車薪。', situation: '一車木柴燒起來了，他只拿一小杯水去潑，一點用也沒有。',
        fill: { options: ['災區需要很多物資，只送一箱水是＿＿＿＿。', '全班一起幫忙，很快就把教室打掃乾淨，真是＿＿＿＿。'], clue: '提示：哪一句是說力量太小，不夠用？', explain: '第一句用得對：一箱水太少，幫不了大忙。第二句大家一起很快就做好了，用錯了。' } },
      { id: 'i-啞口無言', situationImg: 'id-speechless.png',
        anim: {
          fix: { a: { ph: ['🖼️', 58, 56, 11] }, s: { 2: [['in', 'kid2'], ['in', 'ph']] } },
          bg: 'school', a: { kid: ['👦', 30, 62, 14], kid2: ['🧒', 70, 62, 14], q: ['❓', 70, 40, 12] },
          s: [['他說自己沒有遲到。', [['in', 'kid'], ['bob', 'kid']]],
            ['同學拿出照片給大家看。', [['in', 'kid2'], ['pop', 'q']]],
            ['他一句話也說不出來。', [['shake', 'kid']]]] },
        idiom: '啞口無言', char: '啞', meaning: '被問得說不出話來回答。', example: '證據擺在眼前，他啞口無言。', situation: '他說自己沒有遲到，同學拿出照片，他一句話也說不出來。',
        fill: { options: ['老師問他作業為什麼沒寫，他＿＿＿＿。', '她說得頭頭是道，回答了每個問題，一點也不＿＿＿＿。'], clue: '提示：哪一句是說說不出話來回答？', explain: '第一句用得對：他回答不出來。第二句她回答得很好，正好相反。' } },
      { id: 'i-氣喘如牛', situationImg: 'id-panting-runner.png',
        anim: { bg: 'park', a: { kid: ['🧒', 30, 62, 14], cow: ['🐄', 75, 62, 14], sweat: ['💦', 38, 45, 10] },
          s: [['他繞著公園跑了五圈。', [['in', 'kid'], ['mv', 'kid', 55, 62]]],
            ['停下來時，一直大口吸氣。', [['pop', 'sweat'], ['shake', 'kid']]],
            ['喘得像旁邊的牛一樣。', [['in', 'cow'], ['bob', 'cow']]]] },
        idiom: '氣喘如牛', char: '喘', meaning: '喘得像牛一樣，形容呼吸非常急促。', example: '爬完一百層樓梯，爸爸氣喘如牛。', situation: '他繞著公園跑了五圈，停下來一直大口吸氣，喘得好厲害。',
        fill: { options: ['搬完一箱又一箱的書，哥哥累得＿＿＿＿。', '他坐在沙發上看電視，輕鬆得＿＿＿＿。'], clue: '提示：哪一句是說呼吸非常急促？', explain: '第一句用得對：搬書搬得很喘。第二句坐著看電視不會喘，用錯了。' } },
      { id: 'i-此起彼伏', situationImg: 'id-waves.png',
        anim: { bg: 'sea', a: { w1: ['🌊', 25, 65, 14], w2: ['🌊', 55, 65, 14], boat: ['⛵', 80, 55, 13] },
          s: [['海面上的浪一波一波的。', [['pop', 'w1'], ['bob', 'w1']]],
            ['這邊落下，那邊又升起來。', [['pop', 'w2'], ['bob', 'w2']]],
            ['小船跟著浪上上下下。', [['in', 'boat'], ['bob', 'boat']]]] },
        idiom: '此起彼伏', char: '伏', meaning: '這裡起來，那裡落下，形容接連不斷。', example: '演唱會上，歡呼聲此起彼伏。', situation: '海浪這邊落下、那邊又升起，一波接著一波。',
        fill: { options: ['夏天的夜晚，青蛙的叫聲＿＿＿＿。', '教室裡安安靜靜，只有一個人小聲說話，真是＿＿＿＿。'], clue: '提示：哪一句是說聲音接連不斷？', explain: '第一句用得對：青蛙的叫聲一陣接一陣。第二句只有一個人說話，用錯了。' } },
      { id: 'i-杞人憂天', situationImg: 'id-sky-worry.png',
        anim: { bg: 'sky', a: { kid: ['🧒', 50, 68, 14], cloud: ['☁️', 40, 25, 14], sun: ['☀️', 72, 25, 13] },
          s: [['天氣很好，太陽高高掛。', [['pop', 'sun']]],
            ['他卻一直抬頭看天空。', [['in', 'kid'], ['pop', 'cloud']]],
            ['擔心天會掉下來，不敢出門。', [['shake', 'kid']]]] },
        idiom: '杞人憂天', char: '憂', meaning: '古時候杞國有人擔心天會塌下來，比喻擔心不必要的事。', example: '明天的考試你準備好了，不要杞人憂天。', situation: '天氣好好的，他卻一直擔心天會掉下來，不敢出門。',
        fill: { options: ['房子很堅固，他卻怕屋頂會飛走，真是＿＿＿＿。', '颱風就要來了，大家趕快把窗戶釘牢，這是＿＿＿＿。'], clue: '提示：哪一句是說擔心不必要的事？', explain: '第一句用得對：房子很堅固，擔心是多餘的。第二句颱風真的要來，做好準備是應該的，用錯了。' } }
    ],
    fix: [
      { id: 'fx-份', char: '份', wrong: '分', sentence: '這份報告明天要交。', options: ['份', '分', '紛'], clue: '這裡是說計算報告的單位，想一想，哪一個字的左邊是人字旁？', explain: '要改成「份」。計算報告用「份」；「分」是分開的分。' },
      { id: 'fx-睹', char: '睹', wrong: '賭', sentence: '他親眼目睹車禍發生。', options: ['睹', '賭', '堵'], clue: '這裡是說親眼看見，想一想，哪一個字的左邊是目字旁？', explain: '要改成「睹」。親眼看見是「目睹」；「賭」是賭博的賭。' },
      { id: 'fx-杯', char: '杯', wrong: '抔', sentence: '請給我一杯開水。', options: ['杯', '抔', '林'], clue: '這裡是說裝水的器具，想一想，哪一個字的左邊是木字旁，右邊是「不」？', explain: '要改成「杯」。裝水的器具是「杯」；「抔」的左邊是提手旁。' },
      { id: 'fx-奏', char: '奏', wrong: '秦', sentence: '音樂會上，她演奏小提琴。', options: ['奏', '秦', '泰'], clue: '這裡是說用樂器表演，想一想，哪一個字的下面是「天」？', explain: '要改成「奏」。用樂器表演是「演奏」；「秦」是秦朝的秦。' },
      { id: 'fx-盯', char: '盯', wrong: '釘', sentence: '小貓盯著窗外的小鳥。', options: ['盯', '釘', '訂'], clue: '這裡是說眼睛一直看，想一想，哪一個字的左邊是目字旁？', explain: '要改成「盯」。眼睛一直看是「盯」；「釘」是釘子的釘。' },
      { id: 'fx-燦', char: '燦', wrong: '璨', sentence: '夜空中的煙火好燦爛。', options: ['燦', '璨', '粲'], clue: '這裡是說光彩耀眼，想一想，哪一個字的左邊是火字旁？', explain: '要改成「燦」。光彩耀眼是「燦爛」；「璨」的左邊是玉字旁。' },
      { id: 'fx-魔', char: '魔', wrong: '磨', sentence: '魔術師變出一束花。', options: ['魔', '磨', '摩'], clue: '這裡是說變把戲，想一想，哪一個字的裡面是「鬼」？', explain: '要改成「魔」。變把戲是「魔術」；「磨」是磨刀的磨。' },
      { id: 'fx-嗓', char: '嗓', wrong: '桑', sentence: '她唱歌的嗓音很好聽。', options: ['嗓', '桑', '搡'], clue: '這裡是說說話唱歌的聲音，想一想，哪一個字的左邊是口字旁？', explain: '要改成「嗓」。說話唱歌的聲音是「嗓音」；「桑」是桑樹的桑。' },
      { id: 'fx-啞', char: '啞', wrong: '亞', sentence: '他喊了一整天，聲音都沙啞了。', options: ['啞', '亞', '壓'], clue: '這裡是說聲音不清亮，想一想，哪一個字的左邊是口字旁？', explain: '要改成「啞」。聲音不清亮是「沙啞」；「亞」是亞洲的亞。' },
      { id: 'fx-咳', char: '咳', wrong: '孩', sentence: '感冒時不停的咳嗽，要戴口罩。', options: ['咳', '孩', '刻'], clue: '這裡是說喉嚨衝出氣，想一想，哪一個字的左邊是口字旁？', explain: '要改成「咳」。喉嚨衝出氣是「咳嗽」；「孩」是小孩的孩。' },
      { id: 'fx-促', char: '促', wrong: '捉', sentence: '老師催促我們快點排隊。', options: ['促', '捉', '足'], clue: '這裡是說叫人快一點，想一想，哪一個字的左邊是人字旁？', explain: '要改成「促」。叫人快一點是「催促」；「捉」是捉迷藏的捉。' },
      { id: 'fx-喘', char: '喘', wrong: '端', sentence: '爬到山頂時，大家都喘不過氣。', options: ['喘', '端', '瑞'], clue: '這裡是說急急的呼吸，想一想，哪一個字的左邊是口字旁？', explain: '要改成「喘」。急急的呼吸是「喘」；「端」是端午節的端。' },
      { id: 'fx-伏', char: '伏', wrong: '代', sentence: '小貓伏在草叢裡，準備抓蝴蝶。', options: ['伏', '代', '狀'], clue: '這裡是說趴著藏起來，想一想，哪一個字的右邊是「犬」？', explain: '要改成「伏」。趴著藏起來是「伏」；「代」是代替的代。' },
      { id: 'fx-憂', char: '憂', wrong: '優', sentence: '別擔憂，事情會解決的。', options: ['憂', '優', '擾'], clue: '這裡是說心裡煩惱，想一想，哪一個字的左邊沒有人字旁？', explain: '要改成「憂」。心裡煩惱是「擔憂」；「優」是優秀的優。' },
      { id: 'fx-魅', char: '魅', wrong: '魁', sentence: '這座城市很有魅力。', options: ['魅', '魁', '味'], clue: '這裡是說吸引人的力量，想一想，哪一個字的右邊是「未」？', explain: '要改成「魅」。吸引人的力量是「魅力」；「魁」是魁梧的魁。' }
    ],
    similar: [
      { id: 's1', meaning: '「目＿」是親眼看見。', sentence: '他目＿了整件事。', frame: '目＿', options: ['睹', '賭'], answer: '睹', clue: '提示：這個字的左邊是目字旁。', explain: '答案是「睹」；「賭」是賭博的賭，左邊是「貝」。' },
      { id: 's2', meaning: '「＿博」是用錢財押輸贏。', sentence: '＿博是不好的習慣。', frame: '＿博', options: ['賭', '睹'], answer: '賭', clue: '提示：這個字的左邊是「貝」。', explain: '答案是「賭」；「睹」是目睹的睹，左邊是目字旁。' },
      { id: 's3', meaning: '「＿著」是眼睛一直集中看著。', sentence: '小狗＿著盤子裡的肉。', frame: '＿著', options: ['盯', '釘'], answer: '盯', clue: '提示：這個字的左邊是目字旁。', explain: '答案是「盯」；「釘」是釘子的釘，左邊是金字旁。' },
      { id: 's4', meaning: '「＿子」是尖尖的、用槌子敲進木頭的金屬條。', sentence: '爸爸用槌子敲＿子。', frame: '＿子', options: ['釘', '盯'], answer: '釘', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「釘」；「盯」是盯著的盯，左邊是目字旁。' },
      { id: 's5', meaning: '「沙＿」是聲音低沉不清亮。', sentence: '喊太久，聲音變得沙＿。', frame: '沙＿', options: ['啞', '亞'], answer: '啞', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「啞」；「亞」是亞洲的亞，左邊沒有偏旁。' },
      { id: 's6', meaning: '「＿洲」是世界七大洲之一，臺灣就在這裡。', sentence: '臺灣在＿洲。', frame: '＿洲', options: ['亞', '啞'], answer: '亞', clue: '提示：這個字的左邊沒有偏旁。', explain: '答案是「亞」；「啞」是沙啞的啞，左邊是口字旁。' },
      { id: 's7', meaning: '「＿嗽」是喉嚨不舒服，用力衝出氣。', sentence: '他感冒了，一直＿嗽。', frame: '＿嗽', options: ['咳', '孩'], answer: '咳', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「咳」；「孩」是小孩的孩，左邊是子字旁。' },
      { id: 's8', meaning: '「小＿」是年紀小的人。', sentence: '公園裡有很多小＿在玩。', frame: '小＿', options: ['孩', '咳'], answer: '孩', clue: '提示：這個字的左邊是子字旁。', explain: '答案是「孩」；「咳」是咳嗽的咳，左邊是口字旁。' },
      { id: 's9', meaning: '「＿氣」是大口急急的呼吸。', sentence: '跑完步，他一直＿氣。', frame: '＿氣', options: ['喘', '端'], answer: '喘', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「喘」；「端」是端午節的端，左邊是「立」。' },
      { id: 's10', meaning: '「＿午節」是吃粽子、划龍舟的節日。', sentence: '＿午節要吃粽子。', frame: '＿午節', options: ['端', '喘'], answer: '端', clue: '提示：這個字的左邊是「立」。', explain: '答案是「端」；「喘」是喘氣的喘，左邊是口字旁。' },
      { id: 's11', meaning: '「＿愁」是心裡煩惱、難過。', sentence: '他的臉上滿是＿愁。', frame: '＿愁', options: ['憂', '優'], answer: '憂', clue: '提示：這個字的左邊沒有人字旁。', explain: '答案是「憂」；「優」是優秀的優，左邊是人字旁。' },
      { id: 's12', meaning: '「＿秀」是非常好、很出色。', sentence: '她是一位＿秀的學生。', frame: '＿秀', options: ['優', '憂'], answer: '優', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「優」；「憂」是憂愁的憂，左邊沒有人字旁。' }
    ],
    listen: [
      { id: 'l1', text: '搶在別人前面看到，覺得很開心。', answer: 0, options: [{ text: '先睹為快', img: 'first-look.png' }, { text: '收放自如', img: 'control.png' }, { text: '經年累月', img: 'years-practice.png' }, { text: '忽喜忽憂', img: 'mood-swing.png' }] },
      { id: 'l2', text: '很長很長的一段時間。', answer: 0, options: [{ text: '經年累月', img: 'years-practice.png' }, { text: '先睹為快', img: 'first-look.png' }, { text: '急促', img: 'hurried.png' }, { text: '緊湊', img: 'tight-schedule.png' }] },
      { id: 'l3', text: '一件接一件，中間沒有空檔。', answer: 0, options: [{ text: '緊湊', img: 'tight-schedule.png' }, { text: '節奏', img: 'rhythm.png' }, { text: '燦爛', img: 'brilliant.png' }, { text: '埋伏', img: 'ambush.png' }] },
      { id: 'l4', text: '聲音低沉、不清亮。', answer: 0, options: [{ text: '沙啞', img: 'hoarse.png' }, { text: '嗓音', img: 'voice.png' }, { text: '共鳴', img: 'resonate.png' }, { text: '魅力', img: 'charm.png' }] },
      { id: 'l5', text: '呼吸又急又重的樣子。', answer: 0, options: [{ text: '氣喘吁吁', img: 'panting.png' }, { text: '咳個不停', img: 'cough.png' }, { text: '收放自如', img: 'control.png' }, { text: '盯著', img: 'stare.png' }] },
      { id: 'l6', text: '藏在暗處，等著突然攻擊。', answer: 0, options: [{ text: '埋伏', img: 'ambush.png' }, { text: '魔法', img: 'magic.png' }, { text: '詮釋', img: 'interpret.png' }, { text: '杯', img: 'cup.png' }] },
      { id: 'l7', text: '一下子高興，一下子擔心。', answer: 0, options: [{ text: '忽喜忽憂', img: 'mood-swing.png' }, { text: '經年累月', img: 'years-practice.png' }, { text: '燦爛', img: 'brilliant.png' }, { text: '份', img: 'dream-job.png' }] },
      { id: 'l8', text: '很吸引人的特別本領。', answer: 0, options: [{ text: '魅力', img: 'charm.png' }, { text: '節奏', img: 'rhythm.png' }, { text: '沙啞', img: 'hoarse.png' }, { text: '急促', img: 'hurried.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '前半', noun: '後半' },
      pickName: '看圖選一選', pickSay: '看圖，選出前半個詞，說說看。',
      /* 短語一：忽Ａ忽Ｂ（課文的「忽遠忽近」、「忽喜忽憂」） */
      intro: { example: '忽遠忽近', img: 'ph-far-near.png',
        parts: [{ text: '忽遠', role: '忽＋一個字' }, { text: '忽近', role: '忽＋相反的字' }],
        explain: '「忽」是突然的意思。兩個「忽」各接一對相反的字，表示一下子這樣、一下子那樣，變來變去。' },
      pick: [
        { id: 'ph1', img: 'ph-far-near.png', before: '', join: '', noun: '忽近', ask: '什麼忽近', look: '再看看圖片，小狗一下子跑很遠，一下子又跑回來。', options: ['忽遠', '忽冷', '忽明', '忽高'], clue: '提示：和「近」相反的是什麼？', explain: '答案是「忽遠」，是「忽遠忽近」。' },
        { id: 'ph2', img: 'ph-happy-sad.png', before: '', join: '', noun: '忽憂', ask: '什麼忽憂', look: '再看看圖片，他一下子笑，一下子又皺眉頭擔心。', options: ['忽喜', '忽遠', '忽冷', '忽大'], clue: '提示：和「憂」相反的是什麼？', explain: '答案是「忽喜」，是「忽喜忽憂」。' },
        { id: 'ph3', img: 'ph-hot-cold.png', before: '', join: '', noun: '忽熱', ask: '什麼忽熱', look: '再看看圖片，天氣一下子下雪，一下子又出大太陽。', options: ['忽冷', '忽喜', '忽高', '忽明'], clue: '提示：和「熱」相反的是什麼？', explain: '答案是「忽冷」，是「忽冷忽熱」。' },
        { id: 'ph4', img: 'ph-flicker.png', before: '', join: '', noun: '忽暗', ask: '什麼忽暗', look: '再看看圖片，燈泡一閃一閃，一下亮一下暗。', options: ['忽明', '忽冷', '忽遠', '忽喜'], clue: '提示：和「暗」相反的是什麼？', explain: '答案是「忽明」，是「忽明忽暗」。' },
        { id: 'ph5', img: 'ph-kite.png', before: '', join: '', noun: '忽低', ask: '什麼忽低', look: '再看看圖片，風箏被風吹得一下飛高，一下飛低。', options: ['忽高', '忽明', '忽喜', '忽冷'], clue: '提示：和「低」相反的是什麼？', explain: '答案是「忽高」，是「忽高忽低」。' },
        { id: 'ph6', img: 'ph-volume.png', before: '', join: '', noun: '忽小', ask: '什麼忽小', look: '再看看圖片，收音機的聲音一下很大聲，一下很小聲。', options: ['忽大', '忽高', '忽遠', '忽明'], clue: '提示：和「小」相反的是什麼？', explain: '答案是「忽大」，是「忽大忽小」。' }
      ],
      say: [],
      /* 第二個短語：疊字＋的＋動作（課文的「緩緩的走路，慢慢的說話」） */
      phrase2: {
        intro: { example: '緩緩的走路', img: 'pq-slow-walk.png',
          parts: [{ text: '緩緩', role: '疊字' }, { text: '的', role: '的' }, { text: '走路', role: '動作' }],
          explain: '用兩個一樣的字放在動作前面，說出動作是怎麼做的，讓畫面更清楚。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-slow-walk.png', before: '', join: '的', noun: '走路', ask: '怎麼樣的走路', look: '再看看圖片，老奶奶拄著拐杖，一步一步慢慢走。', options: ['緩緩', '紅紅', '圓圓', '甜甜'], clue: '提示：走得很慢，是怎麼樣的？', explain: '答案是「緩緩」，完整的短語是「緩緩的走路」。' },
          { id: 'p2-pq2', img: 'pq-whisper.png', before: '', join: '的', noun: '說話', ask: '怎麼樣的說話', look: '再看看圖片，妹妹在弟弟耳邊小小聲的講悄悄話。', options: ['輕輕', '綠綠', '方方', '酸酸'], clue: '提示：聲音很小，是怎麼樣的？', explain: '答案是「輕輕」，完整的短語是「輕輕的說話」。' },
          { id: 'p2-pq3', img: 'pq-hug.png', before: '', join: '的', noun: '抱住', ask: '怎麼樣的抱住', look: '再看看圖片，媽媽用力抱著剛回家的孩子，不想放開。', options: ['緊緊', '白白', '扁扁', '苦苦'], clue: '提示：抱得很用力，是怎麼樣的？', explain: '答案是「緊緊」，完整的短語是「緊緊的抱住」。' },
          { id: 'p2-pq4', img: 'pq-hurry-off.png', before: '', join: '的', noun: '離開', ask: '怎麼樣的離開', look: '再看看圖片，上班快遲到了，爸爸急急忙忙衝出門。', options: ['匆匆', '藍藍', '尖尖', '鹹鹹'], clue: '提示：走得很急，是怎麼樣的？', explain: '答案是「匆匆」，完整的短語是「匆匆的離開」。' },
          { id: 'p2-pq5', img: 'pq-listen-quiet.png', before: '', join: '的', noun: '聆聽', ask: '怎麼樣的聆聽', look: '再看看圖片，大家安安靜靜的聽老師說故事。', options: ['靜靜', '黃黃', '長長', '辣辣'], clue: '提示：一點聲音都沒有，是怎麼樣的？', explain: '答案是「靜靜」，完整的短語是「靜靜的聆聽」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-slow-walk.png', parts: ['緩緩', '的', '走路'] },
          { id: 'pq2', img: 'pq-whisper.png', parts: ['輕輕', '的', '說話'] },
          { id: 'pq3', img: 'pq-hug.png', parts: ['緊緊', '的', '抱住'] },
          { id: 'pq4', img: 'pq-hurry-off.png', parts: ['匆匆', '的', '離開'] },
          { id: 'pq5', img: 'pq-listen-quiet.png', parts: ['靜靜', '的', '聆聽'] }
        ]
      },
      words: [
        { word: '配音員', meaning: '幫影片裡的角色說話、配上聲音的人。', img: 'voice-actor.png' },
        { word: '錄音室', meaning: '專門用來錄製聲音的房間。', img: 'studio.png' }
      ],
      choose: [
        { id: 'pw1', word: '配音員', options: ['這隻卡通小熊的聲音，是一位配音員配的。', '我把配音員放進冰箱。'], clue: '提示：想一想，「配音員」是不是幫角色配聲音的人？', explain: '第一句用得對：配音員幫卡通角色說話。配音員不能放進冰箱。' },
        { id: 'pw2', word: '錄音室', options: ['歌手在錄音室裡錄新歌。', '我在錄音室裡游泳。'], clue: '提示：想一想，「錄音室」是不是用來錄聲音的地方？', explain: '第一句用得對：錄音室是錄聲音的地方。錄音室不能游泳。' }
      ],
      make: [
        { id: 'pm1', word: '配音員', clue: '提示：想想看，配音員會幫什麼配聲音？', model: '配音員幫電影裡的大恐龍配出可怕的吼聲。' },
        { id: 'pm2', word: '錄音室', clue: '提示：想想看，在錄音室裡會做什麼？', model: '我們班到錄音室錄了一首畢業歌。' }
      ]
    },
    pattern: [
      { key: 'yihuier', id: 'yh', title: '……一會兒……一會兒……', img: 'yihuier.png',
        meaning: '用兩個「一會兒」，說出同一個人或東西在很短的時間裡變來變去。',
        examples: ['天上的雲一會兒像小狗，一會兒像小船。'],
        match: [
          { id: 'pt-yh-m1', img: 'pt-busy-brother.png', front: '弟弟一會兒跑到客廳，', options: ['一會兒又跑回房間。', '一會兒變成大象。', '一會兒住在月亮上。'], clue: '提示：弟弟跑到客廳後，又跑去哪裡？', explain: '答案是「一會兒又跑回房間」：說出弟弟換了地方。' },
          { id: 'pt-yh-m2', img: 'pt-weather-change.png', front: '今天的天氣一會兒出太陽，', options: ['一會兒又下起雨來。', '一會兒長出翅膀。', '一會兒去上學。'], clue: '提示：天氣還會怎麼變？', explain: '答案是「一會兒又下起雨來」：說出天氣的變化。' },
          { id: 'pt-yh-m3', img: 'pt-kitten-play.png', front: '小貓一會兒追著毛線球，', options: ['一會兒又趴下來睡覺。', '一會兒自己開車出門。', '一會兒坐下寫功課。'], clue: '提示：小貓玩累了會做什麼？', explain: '答案是「一會兒又趴下來睡覺」：說出小貓換了動作。' }
        ],
        conj: [
          { id: 'pt-yh-c1', full: '配音員一會兒扮小公主，一會兒扮老奶奶。', img: 'pt-voice-roles.png', sentence: '配音員＿＿＿扮小公主，＿＿＿扮老奶奶。', options: ['……一會兒……一會兒……', '不但……還……', '只要……就……'], clue: '提示：一下子扮這個，一下子扮那個。數數看有幾個空格。', explain: '答案是「……一會兒……一會兒……」：配音員換來換去扮不同的角色。' },
          { id: 'pt-yh-c2', full: '紅綠燈一會兒變綠，一會兒變紅。', img: 'pt-traffic-light.png', sentence: '紅綠燈＿＿＿變綠，＿＿＿變紅。', options: ['……一會兒……一會兒……', '不但……還……', '只要……就……'], clue: '提示：燈的顏色換來換去。數數看有幾個空格。', explain: '答案是「……一會兒……一會兒……」：燈一下綠一下紅。' },
          { id: 'pt-yh-c3', full: '小妹妹一會兒哭著找媽媽，一會兒又笑著玩玩具。', img: 'pt-baby-mood.png', sentence: '小妹妹＿＿＿哭著找媽媽，＿＿＿又笑著玩玩具。', options: ['……一會兒……一會兒……', '不但……還……', '只要……就……'], clue: '提示：妹妹的心情變來變去。數數看有幾個空格。', explain: '答案是「……一會兒……一會兒……」：小妹妹一下哭一下笑。' }
        ],
        half: [
          { id: 'pt-yh-h1', front: '海邊的小螃蟹一會兒爬出洞口，', clue: '提示：小螃蟹接著又做什麼？記得要說「一會兒」。', model: '一會兒又躲回沙子裡。' },
          { id: 'pt-yh-h2', front: '舞臺上的燈光一會兒變藍，', clue: '提示：燈光又變成什麼顏色？記得要說「一會兒」。', model: '一會兒又變成紅色。' }
        ],
        whole: [
          { id: 'pt-yh-w1', clue: '提示：說一個人或東西，用兩個「一會兒」說出它變來變去。', model: '風箏一會兒飛得高高的，一會兒又掉得低低的。' }
        ] },
      { key: 'budan', id: 'bd', title: '不但……，還……', img: 'budan.png',
        meaning: '「不但」先說一件事，「還」再說更進一步的事。',
        examples: ['他不但會游泳，還會潛水。'],
        match: [
          { id: 'pt-bd-m1', img: 'pt-helpful-girl.png', front: '她不但自己把教室掃乾淨，', options: ['還幫同學擦窗戶。', '還把垃圾丟滿地。', '還去月球旅行。'], clue: '提示：她還做了什麼更多的好事？', explain: '答案是「還幫同學擦窗戶」：說出更進一步的事。' },
          { id: 'pt-bd-m2', img: 'pt-smart-dog.png', front: '這隻小狗不但會握手，', options: ['還會幫忙撿報紙。', '還會開著飛機上天。', '還會說流利英文。'], clue: '提示：小狗還會什麼本領？', explain: '答案是「還會幫忙撿報紙」：說出更厲害的本領。' },
          { id: 'pt-bd-m3', img: 'pt-tasty-cake.png', front: '奶奶做的蛋糕不但好看，', options: ['還非常好吃。', '還會唱歌。', '還很臭。'], clue: '提示：蛋糕還有什麼好的地方？', explain: '答案是「還非常好吃」：再說一個更好的地方。' }
        ],
        conj: [
          { id: 'pt-bd-c1', full: '配音員不但要說得清楚，還要配得有感情。', img: 'pt-voice-emotion.png', sentence: '配音員＿＿要說得清楚，＿要配得有感情。', options: ['不但……還……', '……一會兒……一會兒……', '只要……就……'], clue: '提示：先說一件事，再說更進一步的事。數數看有幾個空格。', explain: '答案是「不但……還……」：說得清楚之外，還要有感情。' },
          { id: 'pt-bd-c2', full: '哥哥不但會彈吉他，還會自己寫歌。', img: 'pt-guitar-song.png', sentence: '哥哥＿＿會彈吉他，＿會自己寫歌。', options: ['不但……還……', '……一會兒……一會兒……', '只要……就……'], clue: '提示：先說一件事，再說更厲害的事。數數看有幾個空格。', explain: '答案是「不但……還……」：會彈吉他，還會寫歌。' },
          { id: 'pt-bd-c3', full: '這家店不但東西便宜，還送小禮物。', img: 'pt-shop-gift.png', sentence: '這家店＿＿東西便宜，＿送小禮物。', options: ['不但……還……', '……一會兒……一會兒……', '只要……就……'], clue: '提示：先說一個好處，再說更多的好處。數數看有幾個空格。', explain: '答案是「不但……還……」：東西便宜，還送禮物。' }
        ],
        half: [
          { id: 'pt-bd-h1', front: '多喝水不但對身體好，', clue: '提示：多喝水還有什麼好處？記得要說「還」。', model: '還能讓皮膚水水嫩嫩。' },
          { id: 'pt-bd-h2', front: '我的好朋友不但很會畫畫，', clue: '提示：好朋友還有什麼本領？記得要說「還」。', model: '還很會說笑話。' }
        ],
        whole: [
          { id: 'pt-bd-w1', clue: '提示：用「不但」說一件事，再用「還」說更進一步的事。', model: '爸爸不但會修腳踏車，還會修電腦。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文把錄音室比成一座能變出各種聲音的魔法劇場。',
          show: { sentence: '她的歌聲像清晨的鳥叫一樣好聽。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '配音員的嘴巴好像一個百寶箱。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把嘴巴比成別的東西？', explain: '是譬喻：把嘴巴比成百寶箱。' },
            { id: 'rh-si-y2', sentence: '配音員正在錄音。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把配音員比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['他的笑聲像打雷一樣響。', '他在笑。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「他的笑聲像打雷一樣響」是譬喻。' },
            { id: 'rh-si-p2', options: ['老奶奶的聲音好像風吹過枯葉。', '老奶奶在說話。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「老奶奶的聲音好像風吹過枯葉」是譬喻。' },
            { id: 'rh-si-p3', options: ['麥克風像一支神奇的魔杖。', '麥克風是黑色的。', '我有一支麥克風。'], clue: '提示：哪一句有「像」？它把麥克風比成什麼？', explain: '「麥克風像一支神奇的魔杖」是譬喻。' },
            { id: 'rh-si-p4', options: ['小公主的嗓音好像銀鈴一樣清脆。', '小公主在唱歌。', '小公主很可愛。'], clue: '提示：哪一句有「好像」？', explain: '「小公主的嗓音好像銀鈴一樣清脆」是譬喻。' },
            { id: 'rh-si-p5', options: ['劇本如同一張尋寶地圖。', '劇本很厚。', '我在看劇本。', '劇本放在桌上。'], clue: '提示：哪一句有「如同」？', explain: '「劇本如同一張尋寶地圖」是譬喻。' },
            { id: 'rh-si-p6', options: ['觀眾的掌聲像海浪一樣湧來。', '觀眾在拍手。', '觀眾很多。', '表演結束了。'], clue: '提示：哪一句有「像」？它把掌聲比成什麼？', explain: '「觀眾的掌聲像海浪一樣湧來」是譬喻。' }
          ] },
        { key: 'sound', name: '狀聲詞', meaning: '把聽到的聲音寫出來，讓人好像聽到了聲音。', example: '課文寫出打鬥時「喝！哈！」的喊聲，還有受傷時「唉唷」的叫聲。',
          show: { sentence: '小鳥在樹上嘰嘰喳喳的叫。', mark: ['嘰嘰喳喳'] },
          yesno: [
            { id: 'rh-so-y1', sentence: '大鼓咚咚咚的響起來。', answer: true, mark: ['咚咚咚'], clue: '提示：這句話有沒有把聽到的聲音寫出來？', explain: '是狀聲詞：「咚咚咚」是打鼓的聲音。' },
            { id: 'rh-so-y2', sentence: '有人在打鼓。', answer: false, clue: '提示：這句話有沒有寫出聽到的聲音？', explain: '不是狀聲詞：這句話沒有寫出聲音。' }
          ],
          pick: [
            { id: 'rh-so-p1', options: ['雨滴答滴答的下著。', '外面在下雨。'], mark: ['滴答滴答'], clue: '提示：哪一句寫出了雨的聲音？', explain: '「滴答滴答」是雨聲，是狀聲詞。' },
            { id: 'rh-so-p2', options: ['小狗汪汪汪的叫著。', '小狗在門口。'], mark: ['汪汪汪'], clue: '提示：哪一句寫出了狗叫的聲音？', explain: '「汪汪汪」是狗叫聲，是狀聲詞。' },
            { id: 'rh-so-p3', options: ['門砰的一聲關上了。', '門關上了。', '他走出門。'], mark: ['砰'], clue: '提示：哪一句寫出了關門的聲音？', explain: '「砰」是關門聲，是狀聲詞。' },
            { id: 'rh-so-p4', options: ['時鐘滴答滴答的走著。', '時鐘掛在牆上。', '現在八點了。'], mark: ['滴答滴答'], clue: '提示：哪一句寫出了時鐘的聲音？', explain: '「滴答滴答」是時鐘的聲音，是狀聲詞。' },
            { id: 'rh-so-p5', options: ['肚子咕嚕咕嚕的叫了。', '我肚子餓了。', '晚餐還沒好。', '我想吃飯。'], mark: ['咕嚕咕嚕'], clue: '提示：哪一句寫出了肚子的聲音？', explain: '「咕嚕咕嚕」是肚子餓的聲音，是狀聲詞。' },
            { id: 'rh-so-p6', options: ['他哈哈哈的笑個不停。', '他很開心。', '他在看漫畫。', '漫畫很好看。'], mark: ['哈哈哈'], clue: '提示：哪一句寫出了笑的聲音？', explain: '「哈哈哈」是笑聲，是狀聲詞。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '月亮像一艘彎彎的小船。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把月亮比成小船。' },
        { id: 'rh2', sentence: '她的眼睛好像兩顆閃亮的星星。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「好像」？', explain: '答案是「譬喻」：把眼睛比成星星。' },
        { id: 'rh3', sentence: '青蛙在池塘邊呱呱呱的叫。', answer: '狀聲詞', mark: ['呱呱呱'], clue: '提示：這句話有沒有把聽到的聲音寫出來？', explain: '答案是「狀聲詞」：「呱呱呱」是青蛙的叫聲。' },
        { id: 'rh4', sentence: '火車嗚嗚的開進車站。', answer: '狀聲詞', mark: ['嗚嗚'], clue: '提示：這句話有沒有寫出火車的聲音？', explain: '答案是「狀聲詞」：「嗚嗚」是火車的聲音。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W06 = d; }
})(this);

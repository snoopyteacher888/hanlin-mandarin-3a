/* 五下（康軒）第 8 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['科學家、聯合國和每一個人', '海盜', '配音員', '詩人蘇軾'], paras: [3, 7], why: '科學家發現塑膠的危害，聯合國提出減塑，每個人也都要行動。' },
      { id: 'wh-shi', key: '事', options: ['塑膠垃圾嚴重傷害海洋', '小鴨子學游泳', '漁夫捕到大魚', '大家去海邊玩水'], paras: [4, 5], why: '課文說塑膠像海洋的殺手，對海洋生態造成巨大傷害。' },
      { id: 'wh-time', key: '時', options: ['從一九九二年到現在，還有未來', '只有昨天', '古代', '一百年前'], paras: [2, 5], why: '課文從一九九二年的黃色小鴨說起，一直說到現在和未來。' },
      { id: 'wh-di', key: '地', options: ['全世界的海洋，從海岸到深海', '只有游泳池', '高山上', '沙漠裡'], paras: [4, 4], why: '塑膠從海岸、海面到深海都有，到處都受到傷害。' },
      { id: 'wh-wu', key: '物', options: ['塑膠垃圾、塑膠微粒', '黃金、鑽石', '書本、鉛筆', '月餅、燈籠'], paras: [3, 5], why: '課文說的就是塑膠垃圾和分解後的塑膠微粒。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['殺手會做什麼事？', '塑膠對海洋生物做了什麼？'], why: '殺手會傷害生命。塑膠到處都有，讓很多海洋生物受傷或死掉，所以說它像海洋的殺手。' },
      qj: { think: ['小生物吃了塑膠微粒，誰又會吃小生物？', '我們吃的魚蝦，吃過什麼？'], why: '大魚吃小魚，小魚吃蝦米，塑膠微粒就一路跑進大魚的身體，最後被我們吃進去。' }
    },
    talkChoices: {
      k1: { good: ['我會自己帶水壺，不買瓶裝水。', '我買東西會帶環保袋，不拿塑膠袋。'], bad: ['塑膠很輕，也很耐用又便宜。', '我家裡面有很多塑膠做的東西。'], why: '題目問怎麼減少塑膠。「耐用又便宜」和「很多塑膠做的東西」都沒有說可以怎麼做。' },
      k2: { good: ['我覺得很難過，因為海龜沒有做錯事，卻被人類的垃圾傷害。', '我覺得很心疼，因為魚網緊緊纏在身上，牠一定很痛。'], bad: ['我看到一隻大海龜，牠的背上有硬硬的殼，游得很慢。', '我覺得海邊很漂亮，因為藍藍的海水看起來讓人覺得很放鬆。'], why: '題目要說看到海龜受困的感覺、原因。「硬硬的殼」只說樣子；「海邊很漂亮」沒有說到被困住。' }
    },
    hanzi: [
      { id: 'h-積', combo: { layout: 'lr', parts: [['禾', 'm', '稻穀'], ['責', 's', '']] }, char: '積', zhuyin: 'ㄐㄧ', radical: '禾', strokes: 16, words: ['累積', '面積'], say: '積，面積的積', cloze: '面＿', img: 'pile-up.png', options: ['積', '績', '責', '漬'], clue: '這個字的左邊是禾字旁，右邊是「責」。', explain: '答案是「積」；「績」的左邊是糸字旁，「責」的左邊沒有東西，「漬」的左邊是三點水。', parts: ['禾', '責'], story: '左邊是禾，右邊的「責」念起來有點像這個字。把收成的稻穀一堆一堆放起來，就是「累積」。', sentence: '這塊地的面積有一百平方公尺。', build: { layout: 'lr', show: ['？', '責'], answer: '禾', options: ['禾', '糸', '氵', '貝'], clue: '想一想：把收成的稻穀堆起來，左邊放什麼部首？' } },
      { id: 'h-噸', combo: { layout: 'lr', parts: [['口', 'm', '嘴巴'], ['頓', 's', '']] }, char: '噸', zhuyin: 'ㄉㄨㄣ', radical: '口', strokes: 16, words: ['公噸', '噸位'], say: '噸，噸位的噸', cloze: '＿位', img: 'ton.png', options: ['噸', '頓', '燉', '盹'], clue: '這個字的左邊是口字旁，右邊是「頓」。', explain: '答案是「噸」；「頓」的左邊沒有口，「燉」的左邊是火字旁，「盹」的左邊是目字旁。', parts: ['口', '頓'], story: '左邊是口，右邊的「頓」念起來像這個字。這是外國傳來的重量單位，加上口字旁表示是念它的聲音。', sentence: '這艘大貨輪的噸位很大。', build: { layout: 'lr', show: ['？', '頓'], answer: '口', options: ['口', '火', '目', '日'], clue: '想一想：用來記外國傳來的讀音，左邊放什麼部首？' } },
      { id: 'h-循', combo: { layout: 'lr', parts: [['彳', 'm', '走路'], ['盾', 's', '']] }, char: '循', zhuyin: 'ㄒㄩㄣˊ', radical: '彳', strokes: 12, words: ['循環', '遵循'], say: '循，遵循的循', cloze: '遵＿', img: 'cycle.png', options: ['循', '盾', '遁', '楯'], clue: '這個字的左邊是雙人旁，右邊是「盾」。', explain: '答案是「循」；「盾」的左邊沒有東西，「遁」的外面是辵字旁，「楯」的左邊是木字旁。', parts: ['彳', '盾'], story: '左邊是走路的彳，右邊的「盾」念起來有點像這個字。順著路一直走，就是「循」；繞一圈又回來是「循環」。', sentence: '我們要遵循交通規則過馬路。', build: { layout: 'lr', show: ['？', '盾'], answer: '彳', options: ['彳', '木', '氵', '亻'], clue: '想一想：順著路走下去，左邊放什麼部首？' } },
      { id: 'h-菌', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['囷', 's', '']] }, char: '菌', zhuyin: 'ㄐㄩㄣˋ', radical: '艸', strokes: 12, words: ['細菌', '病菌'], say: '菌，病菌的菌', cloze: '病＿', img: 'bacteria.png', options: ['菌', '茵', '困', '捆'], clue: '這個字的上面是草字頭，下面是一個方框，裡面有一個「禾」。', explain: '答案是「菌」；「茵」的框裡是「大」，「困」的上面沒有草字頭，「捆」的左邊是提手旁。', parts: ['艹', '囗', '禾'], story: '上面是草字頭，下面的「囷」念起來有點像這個字。本來是說香菇一類的東西，後來也指很小很小的生物，像「細菌」。', sentence: '飯前洗手，可以把手上的病菌洗掉。', build: { layout: 'tb', show: ['？', '囷'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：本來是說香菇一類的植物，上面放什麼部首？' } },
      { id: 'h-鉤', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['句', 's', '']] }, char: '鉤', zhuyin: 'ㄍㄡ', radical: '金', strokes: 13, words: ['塑膠鉤蝦', '掛鉤'], say: '鉤，掛鉤的鉤', cloze: '掛＿', img: 'amphipod.png', options: ['鉤', '勾', '夠', '狗'], clue: '這個字的左邊是金字旁，右邊是「句」。', explain: '答案是「鉤」；「勾」的左邊沒有東西，「夠」的右邊是「多」，「狗」的左邊是犬字旁。', parts: ['金', '句'], story: '左邊是金，右邊的「句」念起來有點像這個字。用金屬做成彎彎的、可以掛東西的，就是「鉤」。', sentence: '門後面有一個掛鉤，可以掛外套。', build: { layout: 'lr', show: ['？', '句'], answer: '金', options: ['金', '犭', '木', '口'], clue: '想一想：用鐵做的彎彎小東西，左邊放什麼部首？' } },
      { id: 'h-鏈', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['連', 's', '']] }, char: '鏈', zhuyin: 'ㄌㄧㄢˋ', radical: '金', strokes: 19, words: ['食物鏈', '項鏈'], say: '鏈，項鏈的鏈', cloze: '項＿', img: 'food-chain.png', options: ['鏈', '連', '蓮', '漣'], clue: '這個字的左邊是金字旁，右邊是「連」。', explain: '答案是「鏈」；「連」的左邊沒有東西，「蓮」的上面是草字頭，「漣」的左邊是三點水。', parts: ['金', '連'], story: '左邊是金，右邊的「連」念起來像這個字，也有連在一起的意思。一個一個金屬環連起來，就是「鏈」。', sentence: '媽媽戴著一條漂亮的珍珠項鏈。', build: { layout: 'lr', show: ['？', '連'], answer: '金', options: ['金', '艹', '氵', '木'], clue: '想一想：用鐵打成小環、一個接一個連起來，左邊放什麼部首？' } },
      { id: 'h-孔', combo: { type: '會意字', pict: '左邊是一個小孩，右邊彎彎的一筆像是一個開口。小小的洞，就是這個字。' }, char: '孔', zhuyin: 'ㄎㄨㄥˇ', radical: '子', strokes: 4, words: ['無孔不入', '鼻孔'], say: '孔，鼻孔的孔', cloze: '鼻＿', img: 'everywhere.png', options: ['孔', '札', '扎', '乳'], clue: '這個字的左邊是子字旁，右邊是彎彎的一筆。', explain: '答案是「孔」；「札」的左邊是木字旁，「扎」的左邊是提手旁，「乳」的左邊上面還有爪。', parts: ['子', '乚'], story: '左邊是子，右邊彎彎的一筆像一個開口。小小的洞，就是「孔」。', sentence: '感冒的時候，鼻孔塞住了，好難呼吸。' },
      { id: 'h-倖', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['幸', 's', '']] }, char: '倖', zhuyin: 'ㄒㄧㄥˋ', radical: '人', strokes: 10, words: ['無一倖免', '倖存'], say: '倖，倖存的倖', cloze: '＿存', img: 'no-escape.png', options: ['倖', '幸', '悻', '辛'], clue: '這個字的左邊是人字旁，右邊是「幸」。', explain: '答案是「倖」；「幸」的左邊沒有東西，「悻」的左邊是豎心旁，「辛」的上面是「立」。', parts: ['亻', '幸'], story: '左邊是人，右邊的「幸」念起來像這個字。人運氣好，逃過了災難，就是「倖存」。', sentence: '大火過後，只有一隻小貓倖存下來。', build: { layout: 'lr', show: ['？', '幸'], answer: '亻', options: ['亻', '忄', '扌', '氵'], clue: '想一想：說的是運氣很好的人，左邊放什麼部首？' } },
      { id: 'h-鯨', combo: { layout: 'lr', parts: [['魚', 'm', '魚'], ['京', 's', '']] }, char: '鯨', zhuyin: 'ㄐㄧㄥ', radical: '魚', strokes: 19, words: ['鯨魚', '藍鯨'], say: '鯨，藍鯨的鯨', cloze: '藍＿', img: 'whale.png', options: ['鯨', '京', '景', '晾'], clue: '這個字的左邊是魚字旁，右邊是「京」。', explain: '答案是「鯨」；「京」的左邊沒有東西，「景」的上面是「日」，「晾」的左邊是日字旁。', parts: ['魚', '京'], story: '左邊是魚，右邊的「京」念起來像這個字，也有大的意思。海裡最大最大的動物，就是「鯨」。', sentence: '藍鯨是世界上最大的動物。', build: { layout: 'lr', show: ['？', '京'], answer: '魚', options: ['魚', '日', '氵', '口'], clue: '想一想：住在海裡、很大很大的動物，左邊放什麼部首？' } },
      { id: 'h-據', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['豦', 's', '']] }, char: '據', zhuyin: 'ㄐㄩˋ', radical: '手', strokes: 16, words: ['根據', '證據'], say: '據，證據的據', cloze: '證＿', img: 'according.png', options: ['據', '劇', '鋸', '處'], clue: '這個字的左邊是提手旁，右邊是「豦」。', explain: '答案是「據」；「劇」的右邊是立刀旁，「鋸」的左邊是金字旁，「處」的下面是「几」。', parts: ['扌', '豦'], story: '左邊是手，右邊的「豦」念起來像這個字。用手扶著、靠著，後來指可以依靠的東西，像「根據」、「證據」。', sentence: '警察找到了小偷留下的證據。', build: { layout: 'lr', show: ['？', '豦'], answer: '扌', options: ['扌', '金', '刂', '亻'], clue: '想一想：用手扶著、靠著，左邊放什麼部首？' } },
      { id: 'h-宜', combo: { layout: 'tb', parts: [['宀', 'm', '房子'], ['且', 's', '']] }, char: '宜', zhuyin: 'ㄧˊ', radical: '宀', strokes: 8, words: ['便宜', '適宜'], say: '宜，適宜的宜', cloze: '適＿', img: 'cheap.png', options: ['宜', '宣', '且', '官'], clue: '這個字的上面是寶蓋頭，下面是「且」。', explain: '答案是「宜」；「宣」的下面是「亘」，「且」的上面沒有寶蓋頭，「官」的下面是兩個口相連。', parts: ['宀', '且'], story: '上面是房子，下面的「且」像擺好的東西。東西放在屋子裡剛剛好，就是「適宜」。', sentence: '春天的天氣很適宜出去郊遊。', build: { layout: 'tb', show: ['？', '且'], answer: '宀', options: ['宀', '艹', '雨', '竹'], clue: '想一想：東西在屋子裡擺得剛剛好，上面放什麼部首？' } },
      { id: 'h-估', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['古', 's', '']] }, char: '估', zhuyin: 'ㄍㄨ', radical: '人', strokes: 7, words: ['估計', '低估'], say: '估，低估的估', cloze: '低＿', img: 'estimate.png', options: ['估', '姑', '枯', '咕'], clue: '這個字的左邊是人字旁，右邊是「古」。', explain: '答案是「估」；「姑」的左邊是女字旁，「枯」的左邊是木字旁，「咕」的左邊是口字旁。', parts: ['亻', '古'], story: '左邊是人，右邊的「古」念起來像這個字。人用眼睛看一看，大概算出多少，就是「估計」。', sentence: '別低估了小螞蟻的力氣。', build: { layout: 'lr', show: ['？', '古'], answer: '亻', options: ['亻', '女', '木', '口'], clue: '想一想：由人來大概算一算，左邊放什麼部首？' } },
      { id: 'h-廢', combo: { type: '形聲字', pict: '外面是广，像一間房子；裡面的「發」念起來有點像這個字。房子倒塌不能用了，就是這個字。' }, char: '廢', zhuyin: 'ㄈㄟˋ', radical: '广', strokes: 15, words: ['廢棄物', '荒廢'], say: '廢，荒廢的廢', cloze: '荒＿', img: 'waste.png', options: ['廢', '發', '撥', '潑'], clue: '這個字的外面是广字頭，裡面是「發」。', explain: '答案是「廢」；「發」的外面沒有广字頭，「撥」的左邊是提手旁，「潑」的左邊是三點水。', parts: ['广', '發'], story: '外面是广，像房子，裡面的「發」念起來有點像這個字。房子壞了不能用，就是「廢」；田地沒人照顧叫「荒廢」。', sentence: '這塊田很久沒人種，已經荒廢了。' },
      { id: 'h-踐', combo: { layout: 'lr', parts: [['𧾷', 'm', '腳'], ['戔', 's', '']] }, char: '踐', zhuyin: 'ㄐㄧㄢˋ', radical: '足', strokes: 15, words: ['實踐', '踐踏'], say: '踐，踐踏的踐', cloze: '＿踏', img: 'take-action.png', options: ['踐', '錢', '淺', '賤'], clue: '這個字的左邊是足字旁，右邊是「戔」。', explain: '答案是「踐」；「錢」的左邊是金字旁，「淺」的左邊是三點水，「賤」的左邊是貝字旁。', parts: ['𧾷', '戔'], story: '左邊是腳，右邊的「戔」念起來有點像這個字。用腳去踩，就是「踐踏」；真的動腳去做，就是「實踐」。', sentence: '請不要踐踏草地。', build: { layout: 'lr', show: ['？', '戔'], answer: '𧾷', options: ['𧾷', '金', '氵', '貝'], clue: '想一想：用腳去踩，左邊放什麼部首？' } },
      { id: 'h-殼', combo: { type: '形聲字', pict: '左邊像一個硬硬的外殼，右邊的「殳」像手拿東西敲打。要敲開的硬外皮，就是這個字。' }, char: '殼', zhuyin: 'ㄎㄜˊ', radical: '殳', strokes: 12, words: ['貝殼', '蛋殼'], say: '殼，蛋殼的殼', cloze: '蛋＿', img: 'seashell.png', options: ['殼', '穀', '般', '毀'], clue: '這個字的右邊是「殳」，左下是「几」。', explain: '答案是「殼」；「穀」的左下是「禾」，「般」的左邊是「舟」，「毀」的左邊是「臼」和「土」。', parts: ['士', '冖', '几', '殳'], story: '左邊像硬硬的外皮，右邊像手拿東西敲。要敲才會破的硬外皮，就是「殼」。', sentence: '雞蛋的蛋殼很容易破。' }
    ],
    vocab: [
      { id: 'v-世外桃源', cloze: true, clozeOptions: ['世外桃源', '垃圾堆', '大工廠', '停車場'], word: '世外桃源', meaning: '像仙境一樣美好、遠離吵鬧人群的地方。', example: '這座小島又安靜又美麗，就像＿＿＿＿。', img: 'paradise.png', options: ['世外桃源', '估計', '微粒', '貝殼'] },
      { id: 'v-累積', cloze: true, clozeOptions: ['累積', '減少', '消失', '丟掉'], word: '累積', meaning: '一點一點聚集起來。', example: '每天存一點零用錢，就能＿＿成一大筆錢。', img: 'pile-up.png', options: ['累積', '鯨魚', '根據', '永續'] },
      { id: 'v-公噸', cloze: true, clozeOptions: ['公噸', '公分', '公尺', '公升'], word: '公噸', meaning: '重量單位，等於一千千克。', example: '這輛大卡車可以載十＿＿的貨物。', img: 'ton.png', options: ['公噸', '實踐', '細菌', '世外桃源'] },
      { id: 'v-隨波逐流', cloze: true, clozeOptions: ['隨波逐流', '逆流而上', '一動不動', '堅定不移'], word: '隨波逐流', meaning: '跟著水漂來漂去，自己沒辦法作主。', example: '斷了線的小船在海上＿＿＿＿。', img: 'drifting.png', options: ['隨波逐流', '廢棄物', '便宜', '食物鏈'] },
      { id: 'v-循環', cloze: true, clozeOptions: ['循環', '停止', '結束', '斷掉'], word: '循環', meaning: '繞了一圈又回到原處，一直重複。', example: '春夏秋冬，一年又一年不停的＿＿。', img: 'cycle.png', options: ['循環', '觸目驚心', '公噸', '累積'] },
      { id: 'v-微粒', cloze: true, clozeOptions: ['微粒', '大石頭', '高樓', '大樹'], word: '微粒', meaning: '非常細小、幾乎看不見的東西。', example: '空氣中有很多看不見的＿＿。', img: 'particles.png', options: ['微粒', '無一倖免', '根據', '估計'] },
      { id: 'v-細菌', cloze: true, clozeOptions: ['細菌', '花朵', '玩具', '星星'], word: '細菌', meaning: '非常小的生物，有的會讓人生病。', example: '飯前要洗手，把手上的＿＿洗乾淨。', img: 'bacteria.png', options: ['細菌', '隨波逐流', '鯨魚', '實踐'] },
      { id: 'v-塑膠鉤蝦', cloze: true, clozeOptions: ['塑膠鉤蝦', '黃色小鴨', '大白鯊', '海星'], word: '塑膠鉤蝦', meaning: '生活在最深的海溝裡，身體裡發現人造顆粒的小生物。', example: '科學家在海溝深處找到了＿＿＿＿。', img: 'amphipod.png', options: ['塑膠鉤蝦', '永續', '循環', '便宜'] },
      { id: 'v-食物鏈', cloze: true, clozeOptions: ['食物鏈', '腳踏車', '紅綠燈', '電話線'], word: '食物鏈', meaning: '大魚吃小魚、小魚吃蝦米，一環接一環的關係。', example: '老鷹吃蛇，蛇吃青蛙，這是一條＿＿＿。', img: 'food-chain.png', options: ['食物鏈', '貝殼', '微粒', '無孔不入'] },
      { id: 'v-無孔不入', cloze: true, clozeOptions: ['無孔不入', '一無所有', '寸步難行', '閉門不出'], word: '無孔不入', meaning: '每個地方都鑽得進去。', example: '螞蟻真是＿＿＿＿，連密封的餅乾盒都爬進去了。', img: 'everywhere.png', options: ['無孔不入', '公噸', '廢棄物', '細菌'] },
      { id: 'v-無一倖免', cloze: true, clozeOptions: ['無一倖免', '平安無事', '完好如初', '毫髮無傷'], word: '無一倖免', meaning: '全部都受到傷害，沒有誰逃得過。', example: '一場冰雹下來，田裡的菜＿＿＿＿。', img: 'no-escape.png', options: ['無一倖免', '世外桃源', '估計', '塑膠鉤蝦'] },
      { id: 'v-觸目驚心', cloze: true, clozeOptions: ['觸目驚心', '賞心悅目', '心平氣和', '輕鬆愉快'], word: '觸目驚心', meaning: '看到的景象讓人非常震撼害怕。', example: '颱風過後，倒塌的房子讓人＿＿＿＿。', img: 'shocking.png', options: ['觸目驚心', '循環', '便宜', '累積'] },
      { id: 'v-鯨魚', cloze: true, clozeOptions: ['鯨魚', '小雞', '蝴蝶', '螞蟻'], word: '鯨魚', meaning: '生活在海裡、身體非常巨大的哺乳動物。', example: '＿＿從海面噴出高高的水柱。', img: 'whale.png', options: ['鯨魚', '實踐', '隨波逐流', '微粒'] },
      { id: 'v-根據', cloze: true, clozeOptions: ['根據', '忘記', '丟掉', '離開'], word: '根據', meaning: '依照、憑著。', example: '＿＿氣象報告，明天會下大雨。', img: 'according.png', options: ['根據', '食物鏈', '永續', '觸目驚心'] },
      { id: 'v-便宜', cloze: true, clozeOptions: ['便宜', '昂貴', '稀有', '珍貴'], word: '便宜', meaning: '價錢很低。', example: '夜市的東西很＿＿，大家都買了好多。', img: 'cheap.png', options: ['便宜', '無一倖免', '細菌', '公噸'] },
      { id: 'v-估計', cloze: true, clozeOptions: ['估計', '忘記', '睡覺', '唱歌'], word: '估計', meaning: '大概推算。', example: '老師＿＿這場雨很快就會停。', img: 'estimate.png', options: ['估計', '貝殼', '鯨魚', '無孔不入'] },
      { id: 'v-廢棄物', cloze: true, clozeOptions: ['廢棄物', '寶物', '禮物', '食物'], word: '廢棄物', meaning: '丟掉不要的東西。', example: '工廠不可以把＿＿＿倒進河裡。', img: 'waste.png', options: ['廢棄物', '根據', '塑膠鉤蝦', '循環'] },
      { id: 'v-實踐', cloze: true, clozeOptions: ['實踐', '放棄', '忘記', '偷懶'], word: '實踐', meaning: '真正去做。', example: '說到就要做到，把計畫好好＿＿。', img: 'take-action.png', options: ['實踐', '微粒', '世外桃源', '便宜'] },
      { id: 'v-永續', cloze: true, clozeOptions: ['永續', '短暫', '馬上', '暫時'], word: '永續', meaning: '長長久久的一直保持下去。', example: '愛護地球，才能讓美麗的大自然＿＿下去。', img: 'sustainable.png', options: ['永續', '觸目驚心', '累積', '廢棄物'] },
      { id: 'v-貝殼', cloze: true, clozeOptions: ['貝殼', '樹葉', '雪花', '石油'], word: '貝殼', meaning: '海邊螺、蚌等動物外面硬硬的保護層。', example: '我在沙灘上撿到一個漂亮的＿＿。', img: 'seashell.png', options: ['貝殼', '估計', '食物鏈', '無一倖免'] }
    ],
    charwords: [
      { id: 'cw-積', char: '積', img: 'cw-area.png', charMeaning: '堆聚、大小。', word: '面積', meaning: '一塊地方或平面的大小。', example: '我們班教室的＿＿比較大。', options: ['面積', '噸位', '遵循', '病菌'] },
      { id: 'cw-噸', char: '噸', img: 'cw-cargo-ship.png', charMeaning: '重量單位。', word: '噸位', meaning: '船能裝多少重量的大小。', example: '這艘貨輪的＿＿很大，能載很多貨。', options: ['噸位', '掛鉤', '項鏈', '鼻孔'] },
      { id: 'cw-循', char: '循', img: 'cw-traffic-rule.png', charMeaning: '順著、依照。', word: '遵循', meaning: '依照規定去做。', example: '過馬路要＿＿交通規則。', options: ['遵循', '倖存', '藍鯨', '證據'] },
      { id: 'cw-菌', char: '菌', img: 'cw-wash-hands.png', charMeaning: '很小的生物。', word: '病菌', meaning: '會讓人生病的小生物。', example: '飯前洗手，可以洗掉手上的＿＿。', options: ['病菌', '適宜', '低估', '荒廢'] },
      { id: 'cw-鉤', char: '鉤', img: 'cw-coat-hook.png', charMeaning: '彎彎可以掛東西的。', word: '掛鉤', meaning: '釘在牆上，用來掛東西的彎鉤。', example: '我把外套掛在門後的＿＿上。', options: ['掛鉤', '踐踏', '蛋殼', '面積'] },
      { id: 'cw-鏈', char: '鏈', img: 'cw-necklace.png', charMeaning: '一環一環連起來的。', word: '項鏈', meaning: '戴在脖子上的裝飾品。', example: '媽媽戴著一條珍珠＿＿。', options: ['項鏈', '噸位', '病菌', '倖存'] },
      { id: 'cw-孔', char: '孔', img: 'cw-nose.png', charMeaning: '小洞。', word: '鼻孔', meaning: '鼻子下面通氣的兩個洞。', example: '感冒了，＿＿塞住不能呼吸。', options: ['鼻孔', '遵循', '藍鯨', '適宜'] },
      { id: 'cw-倖', char: '倖', img: 'cw-survivor.png', charMeaning: '運氣好逃過災難。', word: '倖存', meaning: '在災難中幸運的活下來。', example: '大火過後，只有一棵樹＿＿下來。', options: ['倖存', '證據', '低估', '掛鉤'] },
      { id: 'cw-鯨', char: '鯨', img: 'cw-blue-whale.png', charMeaning: '海裡巨大的動物。', word: '藍鯨', meaning: '世界上最大的動物，住在海裡。', example: '＿＿是地球上體型最大的動物。', options: ['藍鯨', '荒廢', '項鏈', '面積'] },
      { id: 'cw-據', char: '據', img: 'cw-detective.png', charMeaning: '可以依靠的。', word: '證據', meaning: '可以用來證明事情真相的東西。', example: '警察找到了小偷的＿＿。', options: ['證據', '踐踏', '鼻孔', '噸位'] },
      { id: 'cw-宜', char: '宜', img: 'cw-picnic.png', charMeaning: '合適。', word: '適宜', meaning: '剛剛好、很合適。', example: '今天的天氣很＿＿去野餐。', options: ['適宜', '蛋殼', '倖存', '遵循'] },
      { id: 'cw-估', char: '估', img: 'cw-strong-ant.png', charMeaning: '大概推算。', word: '低估', meaning: '把事情想得比真正的還要小、還要差。', example: '別＿＿了小螞蟻的力氣。', options: ['低估', '病菌', '藍鯨', '掛鉤'] },
      { id: 'cw-廢', char: '廢', img: 'cw-weedy-field.png', charMeaning: '不能用、丟下不管。', word: '荒廢', meaning: '丟下不管，變得雜亂沒人用。', example: '這片田很久沒人照顧，已經＿＿了。', options: ['荒廢', '證據', '鼻孔', '項鏈'] },
      { id: 'cw-踐', char: '踐', img: 'cw-grass-sign.png', charMeaning: '用腳踩。', word: '踐踏', meaning: '用腳亂踩。', example: '請大家不要＿＿草地。', options: ['踐踏', '適宜', '面積', '低估'] },
      { id: 'cw-殼', char: '殼', img: 'cw-egg.png', charMeaning: '硬硬的外皮。', word: '蛋殼', meaning: '包在蛋外面硬硬的一層。', example: '小雞啄破＿＿，鑽了出來。', options: ['蛋殼', '荒廢', '噸位', '證據'] }
    ],
    idioms: [
      { id: 'i-積少成多', situationImg: 'id-piggy-bank.png',
        anim: { bg: 'home', a: { kid: ['🧒', 30, 60, 14], coin: ['🪙', 55, 40, 10], pig: ['🐷', 60, 64, 14] },
          s: [['小明每天把一個硬幣放進撲滿。', [['in', 'kid'], ['pop', 'pig']]],
            ['一天一個，從來不間斷。', [['pop', 'coin'], ['fall', 'coin']]],
            ['一年後，撲滿變得好重。', [['grow', 'pig'], ['jump', 'kid']]]] },
        idiom: '積少成多', char: '積', meaning: '一點一點的累積，少的也會變成多的。', example: '每天背五個英文單字，積少成多，一年就能背好多。', situation: '小明每天放一個硬幣進撲滿，一年後撲滿變得好重。',
        fill: { options: ['每天跑一小段路，＿＿＿＿，他現在能跑完全程了。', '他一次就把所有的錢花光，真是＿＿＿＿。'], clue: '提示：哪一句是說一點一點累積變多？', explain: '第一句用得對：每天一點，累積起來就很多。第二句一次花光，用錯了。' } },
      { id: 'i-循序漸進', situationImg: 'id-stairs.png',
        anim: { bg: 'school', a: { kid: ['🧒', 20, 72, 13], s1: ['🟫', 40, 76, 10], star: ['⭐', 80, 30, 12] },
          s: [['學游泳要先學閉氣。', [['in', 'kid'], ['pop', 's1']]],
            ['再學打水，再學換氣。', [['mv', 'kid', 45, 60], ['mv', 'kid', 65, 45]]],
            ['一步一步，最後終於學會了。', [['pop', 'star'], ['jump', 'kid']]]] },
        idiom: '循序漸進', char: '循', meaning: '按照次序，一步一步慢慢進步。', example: '學鋼琴要循序漸進，不能一開始就彈很難的曲子。', situation: '學游泳要先閉氣、再打水、再換氣，一步一步終於學會了。',
        fill: { options: ['學寫字要＿＿＿＿，先把筆畫寫好。', '他想一天就學會所有的功夫，一點也不＿＿＿＿。'], clue: '提示：哪一句是說一步一步慢慢來？', explain: '第一句用得對：先寫好筆畫，一步一步學。第二句想一天就學會，正好相反。' } },
      { id: 'i-引經據典', situationImg: 'id-quote-books.png',
        anim: {
          fix: { a: { k1: ['👧', 13, 64, 12], k2: ['👦', 86, 64, 12] }, s: { 3: [['wig', 'k1'], ['wig', 'k2']] } },
          bg: 'desk', a: { old: ['👴', 35, 60, 14], book: ['📚', 62, 62, 13], bulb: ['💡', 40, 35, 11] },
          s: [['爺爺講故事時翻開好多古書。', [['in', 'old'], ['pop', 'book']]],
            ['他一邊講，一邊說出古人的話。', [['pop', 'bulb'], ['bob', 'old']]],
            ['大家都覺得他說的很有道理。', [['wig', 'book']]]] },
        idiom: '引經據典', char: '據', meaning: '說話或寫文章時，引用古書和名人說過的話當作根據。', example: '老師上課時引經據典，讓我們學到好多古人的智慧。', situation: '爺爺講故事時翻開古書，說出古人的話，大家都覺得很有道理。',
        fill: { options: ['這篇作文＿＿＿＿，引用了好多名人說過的話。', '他說話都是隨便亂說，從來不＿＿＿＿。'], clue: '提示：哪一句是說引用書上和名人的話？', explain: '第一句用得對：作文裡引用了很多名言。第二句他隨便亂說，正好相反。' } },
      { id: 'i-因地制宜', situationImg: 'id-farm-plan.png',
        anim: { bg: 'farm', a: { man: ['🧑‍🌾', 30, 60, 14], rice: ['🌾', 55, 66, 12], tea: ['🍃', 75, 50, 12] },
          s: [['農夫看看自己的土地。', [['in', 'man']]],
            ['平地有水，他就種稻子。', [['pop', 'rice'], ['bob', 'rice']]],
            ['山坡涼爽，他就種茶葉。', [['pop', 'tea'], ['grow', 'tea']]]] },
        idiom: '因地制宜', char: '宜', meaning: '依照各地不同的情況，想出合適的辦法。', example: '每個學校因地制宜，設計出不同的校外教學。', situation: '農夫看看土地，平地有水就種稻子，山坡涼爽就種茶葉。',
        fill: { options: ['海邊的人蓋房子會＿＿＿＿，做好防風的設計。', '不管在哪裡，他都用同一種方法，一點也不＿＿＿＿。'], clue: '提示：哪一句是說依照地方情況想辦法？', explain: '第一句用得對：海邊風大，就做防風設計。第二句不管哪裡都一樣，正好相反。' } },
      { id: 'i-廢寢忘食', situationImg: 'id-busy-scientist.png',
        anim: {
          fix: { bg: 'room', a: { clock: ['⏰', 52, 26, 11], man: ['👨', 40, 60, 14], bed: ['🛏️', 78, 80, 14], food: ['🍱', 58, 66, 11] }, at: { man: [40, 60], bed: [78, 76], food: [62, 62] }, s: { 1: [['in', 'man'], ['bow', 'man']], 2: [['in', 'food'], ['shake', 'food']], 3: [['in', 'clock'], ['shake', 'clock'], ['in', 'bed'], ['bob', 'man']] } },
          bg: 'night', a: { man: ['🧑‍🔬', 35, 60, 14], bed: ['🛏️', 75, 66, 12], food: ['🍱', 60, 40, 11] },
          s: [['科學家在實驗室裡做研究。', [['in', 'man']]],
            ['飯菜放涼了，他也沒有吃。', [['pop', 'food'], ['shake', 'food']]],
            ['到了深夜，他還是沒去睡覺。', [['pop', 'bed'], ['bob', 'man']]]] },
        idiom: '廢寢忘食', char: '廢', meaning: '顧不得睡覺，也忘了吃飯，形容非常專心努力。', example: '為了準備比賽，哥哥廢寢忘食的練習。', situation: '科學家專心做研究，飯菜放涼了沒吃，到了深夜也沒去睡。',
        fill: { options: ['為了寫完這本書，作家＿＿＿＿的工作。', '他每天睡很久，吃很飽，過得很輕鬆，真是＿＿＿＿。'], clue: '提示：哪一句是說非常專心，連吃睡都忘了？', explain: '第一句用得對：作家專心寫書，忘了吃和睡。第二句他睡很久又吃很飽，用錯了。' } },
      { id: 'i-鉤心鬥角', situationImg: 'id-quarrel.png',
        anim: { bg: 'room', a: { a: ['🧒', 30, 60, 14], b: ['👧', 70, 60, 14], ang: ['💢', 50, 38, 12] },
          s: [['兩個人表面上是好朋友。', [['in', 'a'], ['in', 'b']]],
            ['背地裡卻互相算計對方。', [['pop', 'ang'], ['shake', 'a'], ['shake', 'b']]],
            ['最後兩個人都不開心。', [['mv', 'a', 15, 60], ['mv', 'b', 85, 60]]]] },
        idiom: '鉤心鬥角', char: '鉤', meaning: '彼此用心機互相算計、爭鬥。', example: '同學之間要互相幫忙，不要鉤心鬥角。', situation: '兩個人表面上是好朋友，背地裡卻互相算計，最後都不開心。',
        fill: { options: ['他們兩個整天＿＿＿＿，想贏過對方。', '全班同學互相幫忙、真心合作，大家都很＿＿＿＿。'], clue: '提示：哪一句是說互相算計？', explain: '第一句用得對：兩個人互相算計想贏對方。第二句大家真心合作，正好相反。' } }
    ],
    fix: [
      { id: 'fx-積', char: '積', wrong: '績', sentence: '雪越下越大，地上積了厚厚一層。', options: ['積', '績', '漬'], clue: '這裡是說堆起來，想一想，哪一個字的左邊是禾字旁？', explain: '要改成「積」。堆起來是「積」；「績」是成績的績。' },
      { id: 'fx-噸', char: '噸', wrong: '頓', sentence: '這頭大象重達五噸。', options: ['噸', '頓', '燉'], clue: '這裡是說重量單位，想一想，哪一個字的左邊是口字旁？', explain: '要改成「噸」。重量單位是「噸」；「頓」是一頓飯的頓。' },
      { id: 'fx-循', char: '循', wrong: '盾', sentence: '血液在身體裡不停的循環。', options: ['循', '盾', '遁'], clue: '這裡是說繞一圈又回來，想一想，哪一個字的左邊是雙人旁？', explain: '要改成「循」。繞一圈又回來是「循環」；「盾」是盾牌的盾。' },
      { id: 'fx-菌', char: '菌', wrong: '茵', sentence: '牛奶放太久，會長出很多細菌。', options: ['菌', '茵', '困'], clue: '這裡是說很小的生物，想一想，哪一個字的框框裡是「禾」？', explain: '要改成「菌」。很小的生物是「細菌」；「茵」是綠草如茵的茵。' },
      { id: 'fx-鉤', char: '鉤', wrong: '勾', sentence: '爺爺用魚鉤釣到一條大魚。', options: ['鉤', '勾', '夠'], clue: '這裡是說金屬做的彎彎工具，想一想，哪一個字的左邊是金字旁？', explain: '要改成「鉤」。金屬做的彎彎工具是「鉤」；「勾」是打勾的勾。' },
      { id: 'fx-鏈', char: '鏈', wrong: '連', sentence: '腳踏車的鏈條掉了。', options: ['鏈', '連', '蓮'], clue: '這裡是說金屬環連成的東西，想一想，哪一個字的左邊是金字旁？', explain: '要改成「鏈」。金屬環連成的是「鏈條」；「連」是連接的連。' },
      { id: 'fx-孔', char: '孔', wrong: '札', sentence: '牆上有一個小孔，可以看到外面。', options: ['孔', '札', '扎'], clue: '這裡是說小洞，想一想，哪一個字的左邊是子字旁？', explain: '要改成「孔」。小洞是「孔」；「札」是信札的札。' },
      { id: 'fx-倖', char: '倖', wrong: '辛', sentence: '這場地震中，他很僥倖的逃過一劫。', options: ['倖', '辛', '悻'], clue: '這裡是說運氣好，想一想，哪一個字的左邊是人字旁？', explain: '要改成「倖」。運氣好是「僥倖」；「辛」是辛苦的辛。' },
      { id: 'fx-鯨', char: '鯨', wrong: '京', sentence: '我在海上看到鯨魚噴水。', options: ['鯨', '京', '景'], clue: '這裡是說海裡很大的動物，想一想，哪一個字的左邊是魚字旁？', explain: '要改成「鯨」。海裡很大的動物是「鯨魚」；「京」是北京的京。' },
      { id: 'fx-據', char: '據', wrong: '劇', sentence: '據說這座山上住著一隻大熊。', options: ['據', '劇', '鋸'], clue: '這裡是說聽別人說，想一想，哪一個字的左邊是提手旁？', explain: '要改成「據」。聽別人說是「據說」；「劇」是戲劇的劇。' },
      { id: 'fx-宜', char: '宜', wrong: '宣', sentence: '這件衣服很便宜。', options: ['宜', '宣', '官'], clue: '這裡是說價錢很低，想一想，哪一個字的下面是「且」？', explain: '要改成「宜」。價錢很低是「便宜」；「宣」是宣布的宣。' },
      { id: 'fx-估', char: '估', wrong: '姑', sentence: '你猜猜看，這袋米估計有多重？', options: ['估', '姑', '枯'], clue: '這裡是說大概推算，想一想，哪一個字的左邊是人字旁？', explain: '要改成「估」。大概推算是「估計」；「姑」是姑姑的姑。' },
      { id: 'fx-廢', char: '廢', wrong: '發', sentence: '這是一間廢棄的老房子。', options: ['廢', '發', '撥'], clue: '這裡是說不要、丟下不管，想一想，哪一個字的外面是广字頭？', explain: '要改成「廢」。丟下不管是「廢棄」；「發」是發現的發。' },
      { id: 'fx-踐', char: '踐', wrong: '錢', sentence: '他說到做到，真的去實踐了。', options: ['踐', '錢', '淺'], clue: '這裡是說真正去做，想一想，哪一個字的左邊是足字旁？', explain: '要改成「踐」。真正去做是「實踐」；「錢」是金錢的錢。' },
      { id: 'fx-殼', char: '殼', wrong: '穀', sentence: '寄居蟹背著一個硬硬的殼。', options: ['殼', '穀', '般'], clue: '這裡是說硬硬的外皮，想一想，哪一個字的左下是「几」？', explain: '要改成「殼」。硬硬的外皮是「殼」；「穀」是稻穀的穀。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿木」是用來堆房子的小木塊玩具。', sentence: '弟弟用＿木堆了一座城堡。', frame: '＿木', options: ['積', '績'], answer: '積', clue: '提示：這個字的左邊是禾字旁。', explain: '答案是「積」；「績」是成績的績，左邊是糸字旁。' },
      { id: 's2', meaning: '「成＿」是考試或比賽得到的分數。', sentence: '他這次考試的成＿很好。', frame: '成＿', options: ['績', '積'], answer: '績', clue: '提示：這個字的左邊是糸字旁。', explain: '答案是「績」；「積」是累積的積，左邊是禾字旁。' },
      { id: 's3', meaning: '「＿環」是繞一圈又回到原處。', sentence: '水在大自然中不停的＿環。', frame: '＿環', options: ['循', '盾'], answer: '循', clue: '提示：這個字的左邊是雙人旁。', explain: '答案是「循」；「盾」是盾牌的盾，左邊沒有雙人旁。' },
      { id: 's4', meaning: '「＿牌」是古代打仗時用來擋刀箭的器具。', sentence: '士兵舉起＿牌擋住飛來的箭。', frame: '＿牌', options: ['盾', '循'], answer: '盾', clue: '提示：這個字的左邊沒有雙人旁。', explain: '答案是「盾」；「循」是循環的循，左邊有雙人旁。' },
      { id: 's5', meaning: '「＿條」是金屬環一個個接起來的長條。', sentence: '腳踏車的＿條要常常上油。', frame: '＿條', options: ['鏈', '連'], answer: '鏈', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「鏈」；「連」是連接的連，左邊沒有金字旁。' },
      { id: 's6', meaning: '「＿忙」是很快、急急的意思。', sentence: '看到有人跌倒，他＿忙跑過去扶。', frame: '＿忙', options: ['連', '鏈'], answer: '連', clue: '提示：這個字的左邊沒有金字旁。', explain: '答案是「連」；「鏈」是項鏈的鏈，左邊是金字旁。' },
      { id: 's7', meaning: '「＿魚」是海裡體型非常大的動物。', sentence: '大＿魚從海面跳了起來。', frame: '＿魚', options: ['鯨', '景'], answer: '鯨', clue: '提示：這個字的左邊是魚字旁。', explain: '答案是「鯨」；「景」是風景的景，上面是日。' },
      { id: 's8', meaning: '「風＿」是看起來很美的山水樣子。', sentence: '山上的風＿好美。', frame: '風＿', options: ['景', '鯨'], answer: '景', clue: '提示：這個字的上面是「日」。', explain: '答案是「景」；「鯨」是鯨魚的鯨，左邊是魚字旁。' },
      { id: 's9', meaning: '「＿計」是大概推算出來。', sentence: '我＿計明天就能做完。', frame: '＿計', options: ['估', '枯'], answer: '估', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「估」；「枯」是枯萎的枯，左邊是木字旁。' },
      { id: 's10', meaning: '「＿萎」是花草乾掉、沒有生氣。', sentence: '花沒有澆水，很快就＿萎了。', frame: '＿萎', options: ['枯', '估'], answer: '枯', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「枯」；「估」是估計的估，左邊是人字旁。' },
      { id: 's11', meaning: '「實＿」是真正去做。', sentence: '我們要把環保的方法實＿在生活中。', frame: '實＿', options: ['踐', '錢'], answer: '踐', clue: '提示：這個字的左邊是足字旁。', explain: '答案是「踐」；「錢」是金錢的錢，左邊是金字旁。' },
      { id: 's12', meaning: '「零用＿」是爸媽給孩子，讓孩子自己買東西用的。', sentence: '我把零用＿存進撲滿。', frame: '零用＿', options: ['錢', '踐'], answer: '錢', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「錢」；「踐」是實踐的踐，左邊是足字旁。' }
    ],
    listen: [
      { id: 'l1', text: '一點一點聚集起來。', answer: 0, options: [{ text: '累積', img: 'pile-up.png' }, { text: '循環', img: 'cycle.png' }, { text: '估計', img: 'estimate.png' }, { text: '實踐', img: 'take-action.png' }] },
      { id: 'l2', text: '跟著水漂來漂去，自己沒辦法作主。', answer: 0, options: [{ text: '隨波逐流', img: 'drifting.png' }, { text: '無孔不入', img: 'everywhere.png' }, { text: '觸目驚心', img: 'shocking.png' }, { text: '世外桃源', img: 'paradise.png' }] },
      { id: 'l3', text: '非常小的生物，有的會讓人生病。', answer: 0, options: [{ text: '細菌', img: 'bacteria.png' }, { text: '鯨魚', img: 'whale.png' }, { text: '貝殼', img: 'seashell.png' }, { text: '微粒', img: 'particles.png' }] },
      { id: 'l4', text: '每個地方都鑽得進去。', answer: 0, options: [{ text: '無孔不入', img: 'everywhere.png' }, { text: '無一倖免', img: 'no-escape.png' }, { text: '隨波逐流', img: 'drifting.png' }, { text: '永續', img: 'sustainable.png' }] },
      { id: 'l5', text: '看到的景象讓人非常震撼害怕。', answer: 0, options: [{ text: '觸目驚心', img: 'shocking.png' }, { text: '世外桃源', img: 'paradise.png' }, { text: '便宜', img: 'cheap.png' }, { text: '根據', img: 'according.png' }] },
      { id: 'l6', text: '價錢很低。', answer: 0, options: [{ text: '便宜', img: 'cheap.png' }, { text: '公噸', img: 'ton.png' }, { text: '廢棄物', img: 'waste.png' }, { text: '累積', img: 'pile-up.png' }] },
      { id: 'l7', text: '丟掉不要的東西。', answer: 0, options: [{ text: '廢棄物', img: 'waste.png' }, { text: '食物鏈', img: 'food-chain.png' }, { text: '塑膠鉤蝦', img: 'amphipod.png' }, { text: '貝殼', img: 'seashell.png' }] },
      { id: 'l8', text: '長長久久的一直保持下去。', answer: 0, options: [{ text: '永續', img: 'sustainable.png' }, { text: '循環', img: 'cycle.png' }, { text: '實踐', img: 'take-action.png' }, { text: '估計', img: 'estimate.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '材料', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出是用什麼做的，說說看。',
      /* 短語一：材料＋東西（課文的「塑膠鴨」、「塑膠微粒」） */
      intro: { example: '塑膠鴨', img: 'ph-plastic-duck.png',
        parts: [{ text: '塑膠', role: '材料' }, { text: '鴨', role: '東西' }],
        explain: '在東西的前面加上材料，就能說清楚它是用什麼做的，像課文的「塑膠鴨」。' },
      pick: [
        { id: 'ph1', img: 'ph-plastic-bag.png', before: '', join: '', noun: '袋', ask: '什麼袋', look: '再看看圖片，這是一個薄薄的、會沙沙響的購物袋。', options: ['塑膠', '玻璃', '木頭', '鐵'], clue: '提示：薄薄的、輕輕的、丟了很難分解。', explain: '答案是「塑膠」，是「塑膠袋」。' },
        { id: 'ph2', img: 'ph-glass-cup.png', before: '', join: '', noun: '杯', ask: '什麼杯', look: '再看看圖片，這個杯子透明亮亮的，掉在地上會破。', options: ['玻璃', '塑膠', '紙', '布'], clue: '提示：透明、會破的材料。', explain: '答案是「玻璃」，是「玻璃杯」。' },
        { id: 'ph3', img: 'ph-wood-chair.png', before: '', join: '', noun: '椅', ask: '什麼椅', look: '再看看圖片，這張椅子看得到樹的紋路。', options: ['木頭', '玻璃', '紙', '塑膠'], clue: '提示：從樹來的材料。', explain: '答案是「木頭」，是「木頭椅」。' },
        { id: 'ph4', img: 'ph-paper-box.png', before: '', join: '', noun: '箱', ask: '什麼箱', look: '再看看圖片，這是搬家時常用的箱子，可以回收。', options: ['紙', '鐵', '玻璃', '布'], clue: '提示：和書本一樣的材料。', explain: '答案是「紙」，是「紙箱」。' },
        { id: 'ph5', img: 'ph-tin-can.png', before: '', join: '', noun: '罐', ask: '什麼罐', look: '再看看圖片，這個罐子硬硬的，敲起來叮叮響。', options: ['鐵', '紙', '布', '木頭'], clue: '提示：硬硬的金屬。', explain: '答案是「鐵」，是「鐵罐」。' },
        { id: 'ph6', img: 'ph-cloth-bag.png', before: '', join: '', noun: '包', ask: '什麼包', look: '再看看圖片，這個環保包軟軟的，可以洗了再用。', options: ['布', '鐵', '玻璃', '塑膠'], clue: '提示：和衣服一樣的材料。', explain: '答案是「布」，是「布包」。' }
      ],
      say: [],
      /* 第二個短語：一＋疊字量詞＋東西（課文的「一條條洋流」） */
      phrase2: {
        intro: { example: '一條條洋流', img: 'pq-currents.png',
          parts: [{ text: '一條條', role: '很多個' }, { text: '洋流', role: '東西' }],
          explain: '把量詞重複一次，前面加上「一」，就表示很多很多，像課文的「一條條洋流」。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-fish.png', before: '', join: '', noun: '小魚', ask: '多少小魚', look: '再看看圖片，水裡有很多長長的小魚在游。', options: ['一條條', '一顆顆', '一朵朵', '一片片'], clue: '提示：魚要用哪個量詞？', explain: '答案是「一條條」，完整的短語是「一條條小魚」。' },
          { id: 'p2-pq2', img: 'pq-stars.png', before: '', join: '', noun: '星星', ask: '多少星星', look: '再看看圖片，夜空中有好多閃亮的星星。', options: ['一顆顆', '一條條', '一隻隻', '一朵朵'], clue: '提示：星星要用哪個量詞？', explain: '答案是「一顆顆」，完整的短語是「一顆顆星星」。' },
          { id: 'p2-pq3', img: 'pq-ducks.png', before: '', join: '', noun: '小鴨', ask: '多少小鴨', look: '再看看圖片，水面上漂著好多黃色小鴨。', options: ['一隻隻', '一片片', '一顆顆', '一條條'], clue: '提示：鴨子要用哪個量詞？', explain: '答案是「一隻隻」，完整的短語是「一隻隻小鴨」。' },
          { id: 'p2-pq4', img: 'pq-leaves.png', before: '', join: '', noun: '落葉', ask: '多少落葉', look: '再看看圖片，地上有好多黃色的葉子。', options: ['一片片', '一隻隻', '一條條', '一顆顆'], clue: '提示：葉子要用哪個量詞？', explain: '答案是「一片片」，完整的短語是「一片片落葉」。' },
          { id: 'p2-pq5', img: 'pq-clouds.png', before: '', join: '', noun: '白雲', ask: '多少白雲', look: '再看看圖片，藍天上飄著好多軟綿綿的雲。', options: ['一朵朵', '一片片', '一隻隻', '一條條'], clue: '提示：雲常用哪個量詞？', explain: '答案是「一朵朵」，完整的短語是「一朵朵白雲」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-fish.png', parts: ['一條條', '小魚'] },
          { id: 'pq2', img: 'pq-stars.png', parts: ['一顆顆', '星星'] },
          { id: 'pq3', img: 'pq-ducks.png', parts: ['一隻隻', '小鴨'] },
          { id: 'pq4', img: 'pq-leaves.png', parts: ['一片片', '落葉'] },
          { id: 'pq5', img: 'pq-clouds.png', parts: ['一朵朵', '白雲'] }
        ]
      },
      words: [
        { word: '汙染', meaning: '讓水、空氣或土地變髒、變得有毒。', img: 'pollution.png' },
        { word: '回收', meaning: '把用過的東西收集起來，再做成新的東西。', img: 'recycle.png' }
      ],
      choose: [
        { id: 'pw1', word: '汙染', options: ['工廠的髒水汙染了河川。', '我把汙染放進鉛筆盒。'], clue: '提示：想一想，「汙染」是不是讓環境變髒？', explain: '第一句用得對：髒水讓河川變髒。汙染不能放進鉛筆盒。' },
        { id: 'pw2', word: '回收', options: ['喝完的寶特瓶要拿去回收。', '我回收了一個噴嚏。'], clue: '提示：想一想，「回收」是不是把用過的東西收集起來？', explain: '第一句用得對：寶特瓶可以回收再利用。噴嚏不能回收。' }
      ],
      make: [
        { id: 'pm1', word: '汙染', clue: '提示：想想看，什麼東西會汙染環境？', model: '亂丟垃圾會汙染美麗的海灘。' },
        { id: 'pm2', word: '回收', clue: '提示：想想看，家裡有哪些東西可以回收？', model: '我們家每天都會把紙箱拿去回收。' }
      ]
    },
    pattern: [
      { key: 'fouze', id: 'fz', title: '……，否則……', img: 'fouze.png',
        meaning: '前面說出一定要做到的事，「否則」後面說出沒做到會有的不好結果。',
        examples: ['出門要記得帶雨傘，否則下雨就會淋溼。'],
        match: [
          { id: 'pt-fz-m1', img: 'pt-listen-class.png', front: '上課要專心聽講，否則', options: ['就會聽不懂老師說的話。', '就會變成一隻小鳥。', '背上就會長出一對大翅膀。'], clue: '提示：不專心聽講，會怎麼樣？', explain: '答案是「就會聽不懂老師說的話」：說出沒做到的不好結果。' },
          { id: 'pt-fz-m2', img: 'pt-water-plant.png', front: '花要記得澆水，否則', options: ['很快就會枯萎。', '就會唱歌跳舞。', '就會變成大樹。'], clue: '提示：花沒澆水，會怎麼樣？', explain: '答案是「很快就會枯萎」：說出沒做到的不好結果。' },
          { id: 'pt-fz-m3', img: 'pt-wake-early.png', front: '明天要早點起床，否則', options: ['就會趕不上校車。', '就會中樂透。', '就會飛上天空。'], clue: '提示：起太晚，會怎麼樣？', explain: '答案是「就會趕不上校車」：說出沒做到的不好結果。' }
        ],
        conj: [
          { id: 'pt-fz-c1', full: '吃完飯要記得刷牙，否則牙齒會被蛀掉。', img: 'pt-brush-teeth.png', sentence: '吃完飯要記得刷牙，＿＿牙齒會被蛀掉。', options: ['否則', '於是', '可是'], clue: '提示：沒刷牙就會有不好的結果。', explain: '答案是「否則」：沒做到前面的事，就會有後面的壞結果。' },
          { id: 'pt-fz-c2', full: '過馬路要看紅綠燈，否則很容易發生危險。', img: 'pt-cross-road.png', sentence: '過馬路要看紅綠燈，＿＿很容易發生危險。', options: ['否則', '於是', '可是'], clue: '提示：不看紅綠燈就會有不好的結果。', explain: '答案是「否則」：不看紅綠燈就會有危險。' },
          { id: 'pt-fz-c3', full: '大家要少用塑膠袋，否則海龜會誤吃塑膠。', img: 'pt-turtle-bag.png', sentence: '大家要少用塑膠袋，＿＿海龜會誤吃塑膠。', options: ['否則', '於是', '可是'], clue: '提示：不少用塑膠袋就會有不好的結果。', explain: '答案是「否則」：不減塑，海龜就會受害。' }
        ],
        half: [
          { id: 'pt-fz-h1', front: '睡覺前要把功課寫完，', clue: '提示：沒寫完會怎麼樣？記得要說「否則」。', model: '否則明天會被老師提醒。' },
          { id: 'pt-fz-h2', front: '天氣冷要多穿衣服，', clue: '提示：沒多穿會怎麼樣？記得要說「否則」。', model: '否則很容易感冒生病。' }
        ],
        whole: [
          { id: 'pt-fz-w1', clue: '提示：先說一定要做到的事，再用「否則」說出不好的結果。', model: '我們要愛護海洋，否則海龜就沒有乾淨的家了。' }
        ] },
      { key: 'buzhilian', id: 'zl', title: '不只……，連……也……', img: 'buzhilian.png',
        meaning: '「不只」說出一般的情形，「連……也……」說出更特別、更讓人意外的情形。',
        examples: ['這場大雨不只淹了馬路，連公園也變成了小池塘。'],
        match: [
          { id: 'pt-zl-m1', img: 'pt-family-song.png', front: '這首歌不只小朋友會唱，', options: ['連爺爺奶奶也會跟著哼。', '連桌子椅子也會張嘴吃飯。', '連月亮也會拿筆寫字。'], clue: '提示：還有誰也會唱？要更讓人意外。', explain: '答案是「連爺爺奶奶也會跟著哼」：說出更特別的情形。' },
          { id: 'pt-zl-m2', img: 'pt-dirty-beach.png', front: '塑膠垃圾不只出現在海灘上，', options: ['連最深的海溝也找得到。', '連天上的星星也會撿。', '連魚也會開車。'], clue: '提示：還有哪裡也有塑膠？要更讓人意外。', explain: '答案是「連最深的海溝也找得到」：說出更特別的情形。' },
          { id: 'pt-zl-m3', img: 'pt-tidy-sister.png', front: '妹妹不只把房間整理好，', options: ['連客廳也打掃得乾乾淨淨。', '連小狗也變成了一隻花貓。', '連太陽也下山回家睡覺。'], clue: '提示：她還整理了哪裡？要更讓人意外。', explain: '答案是「連客廳也打掃得乾乾淨淨」：說出更特別的情形。' }
        ],
        conj: [
          { id: 'pt-zl-c1', full: '不只哥哥喜歡打籃球，連妹妹也愛上了籃球。', img: 'pt-basketball.png', sentence: '＿＿哥哥喜歡打籃球，＿妹妹＿愛上了籃球。', options: ['不只……連……也……', '只有……才……', '雖然……但是……'], clue: '提示：數數看有幾個空格，最後一個是說同樣也喜歡。', explain: '答案是「不只……連……也……」：哥哥喜歡，妹妹也喜歡，更讓人意外。' },
          { id: 'pt-zl-c2', full: '不只同學喜歡這本書，連老師也看得入迷。', img: 'pt-teacher-book.png', sentence: '＿＿同學喜歡這本書，＿老師＿看得入迷。', options: ['不只……連……也……', '只有……才……', '雖然……但是……'], clue: '提示：數數看有幾個空格，最後一個是說同樣也喜歡。', explain: '答案是「不只……連……也……」：同學喜歡，連老師也喜歡。' },
          { id: 'pt-zl-c3', full: '不只大人關心海洋，連小朋友也一起去淨灘。', img: 'pt-kids-cleanup.png', sentence: '＿＿大人關心海洋，＿小朋友＿一起去淨灘。', options: ['不只……連……也……', '只有……才……', '雖然……但是……'], clue: '提示：數數看有幾個空格，最後一個是說同樣也做。', explain: '答案是「不只……連……也……」：大人關心，連小朋友也行動。' }
        ],
        half: [
          { id: 'pt-zl-h1', front: '這家店的蛋糕不只小孩愛吃，', clue: '提示：還有誰也愛吃？記得要說「連……也……」。', model: '連不愛甜食的爸爸也吃了兩塊。' },
          { id: 'pt-zl-h2', front: '這次颱風不只吹倒了大樹，', clue: '提示：還吹壞了什麼？記得要說「連……也……」。', model: '連學校的圍牆也被吹倒了。' }
        ],
        whole: [
          { id: 'pt-zl-w1', clue: '提示：先用「不只」說一般的情形，再用「連……也……」說更特別的情形。', model: '弟弟不只會自己穿衣服，連早餐也會自己做了。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'personify', name: '擬人', meaning: '把動物、東西或看不見的事物寫得像人一樣，會說話、會做人才會做的事。', example: '課文說塑膠鴨是「塑膠旅客」，塑膠垃圾是占領深海的「塑膠大軍」，把塑膠寫得像人一樣。',
          show: { sentence: '大海生氣的對人類大吼：「別再丟垃圾了！」', mark: ['生氣的對人類大吼'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '海浪輕輕的親吻著沙灘。', answer: true, mark: ['親吻著'], clue: '提示：海浪會不會像人一樣親吻？', explain: '是擬人：海浪不會親吻，這句把海浪寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '海浪打上沙灘。', answer: false, clue: '提示：這句話裡的海浪，有沒有做人才會做的事？', explain: '不是擬人：海浪本來就會打上沙灘。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['小鴨子背起行李去環遊世界。', '小鴨子漂在海上。'], mark: ['背起行李去環遊世界'], clue: '提示：哪一句的小鴨子像人一樣去旅行？', explain: '「小鴨子背起行李去環遊世界」是擬人。' },
            { id: 'rh-pe-p2', options: ['垃圾桶張開大嘴喊肚子餓。', '垃圾桶是空的。'], mark: ['喊肚子餓'], clue: '提示：哪一句的垃圾桶像人一樣會喊？', explain: '「垃圾桶張開大嘴喊肚子餓」是擬人。' },
            { id: 'rh-pe-p3', options: ['珊瑚礁傷心的哭了。', '珊瑚礁變白了。', '海裡有珊瑚礁。'], mark: ['傷心的哭了'], clue: '提示：哪一句的珊瑚礁像人一樣會哭？', explain: '「珊瑚礁傷心的哭了」是擬人。' },
            { id: 'rh-pe-p4', options: ['寶特瓶在海上唉聲嘆氣。', '寶特瓶漂在海上。', '寶特瓶是透明的。'], mark: ['唉聲嘆氣'], clue: '提示：哪一句的寶特瓶像人一樣會嘆氣？', explain: '「寶特瓶在海上唉聲嘆氣」是擬人。' },
            { id: 'rh-pe-p5', options: ['洋流像司機一樣，把小鴨載到遠方，還開心的吹著口哨。', '洋流會流動。', '小鴨到了遠方。', '海很大。'], mark: ['開心的吹著口哨'], clue: '提示：哪一句的洋流像人一樣會吹口哨？', explain: '這句把洋流寫得像人一樣吹口哨，是擬人。' },
            { id: 'rh-pe-p6', options: ['地球媽媽皺著眉頭，覺得好累。', '地球是圓的。', '地球很大。', '我住在地球上。'], mark: ['皺著眉頭', '覺得好累'], clue: '提示：哪一句的地球像人一樣會皺眉？', explain: '「地球媽媽皺著眉頭，覺得好累」是擬人。' }
          ] },
        { key: 'simile', name: '譬喻', meaning: '把一樣東西比成另一樣東西，常常會用到「像」、「好像」、「如同」、「彷彿」這些關鍵詞。', keywords: ['像', '好像', '如同', '彷彿'], example: '課文說洋流如同高速公路，塑膠就像海洋的殺手。',
          show: { sentence: '海上的垃圾像一座漂浮的小島。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '藍色的大海好像一塊柔軟的布。', answer: true, clue: '提示：找找看，句子裡有沒有「好像」？有沒有把大海比成別的東西？', explain: '是譬喻：把大海比成一塊布。' },
            { id: 'rh-si-y2', sentence: '大海是藍色的。', answer: false, clue: '提示：找找看，句子裡有沒有「像」、「好像」、「如同」這些詞？', explain: '不是譬喻：沒有把大海比成別的東西。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['白色的沙灘像一條長長的圍巾。', '沙灘是白色的。'], clue: '提示：找找看，哪一句有「像」這個字？', explain: '「白色的沙灘像一條長長的圍巾」是譬喻。' },
            { id: 'rh-si-p2', options: ['塑膠袋在水裡好像一隻水母。', '塑膠袋掉進水裡。'], clue: '提示：找找看，哪一句有「好像」？', explain: '「塑膠袋在水裡好像一隻水母」是譬喻。' },
            { id: 'rh-si-p3', options: ['鯨魚噴出的水柱如同一座噴泉。', '鯨魚噴水。', '我看到鯨魚。'], clue: '提示：哪一句有「如同」？', explain: '「鯨魚噴出的水柱如同一座噴泉」是譬喻。' },
            { id: 'rh-si-p4', options: ['小島美得彷彿一幅畫。', '小島很美。', '小島上沒有人。'], clue: '提示：哪一句有「彷彿」？', explain: '「小島美得彷彿一幅畫」是譬喻。' },
            { id: 'rh-si-p5', options: ['珊瑚礁像海底的彩色花園。', '珊瑚礁在海底。', '珊瑚礁有很多顏色。', '我想去看珊瑚。'], clue: '提示：哪一句有「像」？它把珊瑚礁比成什麼？', explain: '「珊瑚礁像海底的彩色花園」是譬喻。' },
            { id: 'rh-si-p6', options: ['海龜的殼好像一面堅固的盾牌。', '海龜有殼。', '海龜游得很慢。', '海龜住在海裡。'], clue: '提示：哪一句有「好像」？', explain: '「海龜的殼好像一面堅固的盾牌」是譬喻。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '月亮躲進雲裡，害羞的不敢出來。', answer: '擬人', mark: ['害羞的不敢出來'], clue: '提示：月亮會不會像人一樣害羞？', explain: '答案是「擬人」：把月亮寫得像人一樣。' },
        { id: 'rh2', sentence: '小海豚開心的向遊客揮手。', answer: '擬人', mark: ['開心的向遊客揮手'], clue: '提示：海豚會不會像人一樣揮手？', explain: '答案是「擬人」：把海豚寫得像人一樣。' },
        { id: 'rh3', sentence: '塑膠微粒小得像一粒沙。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「像」？把什麼比成什麼？', explain: '答案是「譬喻」：把塑膠微粒比成沙。' },
        { id: 'rh4', sentence: '海面上的浪花好像一朵朵白色的花。', answer: '譬喻', clue: '提示：找找看，句子裡有沒有「好像」？', explain: '答案是「譬喻」：把浪花比成花。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W08 = d; }
})(this);

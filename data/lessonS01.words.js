/* 四下（康軒）第 1 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['一個懶散的人', '一位勤勞的花農', '一個賣花的小女孩', '一位老師'], paras: [2, 2], why: '故事的主角是一個頭髮亂了也懶得梳的懶散的人。' },
      { id: 'wh-shi', key: '事', options: ['一束鮮花讓他改變了環境，也改變了自己', '他學會了種花', '他把花拿去賣', '他搬到新家'], paras: [1, 9], why: '他為了放好鮮花，一步步整理家裡，最後連自己也改變了。' },
      { id: 'wh-time', key: '時', options: ['有一天，朋友送他鮮花的時候', '過年的晚上', '下雪的冬天', '開學第一天'], paras: [3, 3], why: '第三段說，有一天朋友送了他一束花，故事就從這時開始。' },
      { id: 'wh-di', key: '地', options: ['他的家：屋裡和院子', '花店', '學校', '公園'], paras: [6, 8], why: '他整理桌子、打掃屋裡，又清理院子，都在自己的家。' },
      { id: 'wh-wu', key: '物', options: ['一束潔白的鮮花', '一把掃帚', '一本書', '一張桌子'], paras: [3, 4], why: '朋友送的潔白鮮花，是讓他改變的開始。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['他看見鏡子裡的自己是什麼樣子？', '那時候他的家已經變成什麼樣子了？'], why: '家裡已經又乾淨又整齊，鏡子裡的自己卻還是亂亂髒髒的，看起來很不搭配，所以他要好好梳洗、打扮。' },
      qj: { think: ['他收到鮮花以前，是什麼樣子？', '收到鮮花以後，他一步一步做了哪些事？'], why: '一束小小的鮮花，讓他先洗花瓶、再整理桌子、打掃屋子和院子，最後連自己也變得整潔。美好的小東西，可以讓人慢慢改變。' }
    },
    talkChoices: {
      k1: { good: ['我會把它放在書桌上，因為看書的時候就能看到它。', '我會放在客廳，因為全家人都可以一起欣賞。'], bad: ['我會把那一束花放在客廳的桌子上，就在電視旁邊。', '我很喜歡花，因為花店的阿姨每次都對我笑。'], why: '題目問放哪裡、為什麼。「電視旁邊」只有地方，沒有原因；「花店的阿姨」沒有說要放在哪裡。' },
      k2: { good: ['我的書桌堆滿了紙，我要把用不到的紙丟掉，書排整齊。', '我的衣櫃很亂，我要把衣服一件一件摺好分類放。'], bad: ['我的房間裡有床和衣櫃，窗戶旁邊還放著一張書桌。', '我每天都很乖，吃完飯會把碗拿到廚房去洗乾淨。'], why: '題目要說哪裡可以整理、怎麼做。「有床和衣櫃」只說有什麼；「把碗拿到廚房去洗乾淨」不是整理房間或書桌。' }
    },
    hanzi: [
      { id: 'h-潔', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['絜', 's', '']] }, char: '潔', zhuyin: 'ㄐㄧㄝˊ', radical: '水', strokes: 15, words: ['潔白', '整潔'], say: '潔，整潔的潔', cloze: '整＿', img: 'pure-white.png', options: ['潔', '結', '傑', '截'], clue: '這個字的左邊是三點水，右邊上面是「丰」和「刀」，下面是「糸」。', explain: '答案是「潔」；「結」的左邊是糸字旁，「傑」的左邊是人字旁，「截」的右邊是「戈」。', parts: ['氵', '丰', '刀', '糸'], story: '左邊是三點水，和水有關，右邊念起來像「潔」。用水把東西洗得乾乾淨淨，就是「潔」。', sentence: '我把桌子擦得很整潔。', build: { layout: 'lr', show: ['？', '絜'], answer: '氵', options: ['氵', '木', '扌', '亻'], clue: '想一想：要把東西洗乾淨，常常要用什麼？左邊放這個部首。' } },
      { id: 'h-環', combo: { layout: 'lr', parts: [['王', 'm', '玉'], ['睘', 's', '']] }, char: '環', zhuyin: 'ㄏㄨㄢˊ', radical: '玉', strokes: 17, words: ['環境', '環保'], say: '環，環保的環', cloze: '＿保', img: 'surroundings.png', options: ['環', '還', '壞', '懷'], clue: '這個字的左邊是玉字旁，看起來像「王」，右邊是「睘」。', explain: '答案是「環」；「還」的外面是「辶」，「壞」的左邊是土字旁，「懷」的左邊是豎心旁。', parts: ['王', '睘'], story: '左邊是玉字旁，右邊的「睘」念起來像「環」。很久以前，中間有洞、圓圓的玉叫「環」，後來圍成一圈的東西、四周，都可以用「環」。', sentence: '我們要愛護環境，做好環保。', build: { layout: 'lr', show: ['？', '睘'], answer: '王', options: ['王', '辶', '土', '忄'], clue: '想一想：很久以前，圓圓的玉器叫這個字，左邊放什麼部首？' } },
      { id: 'h-境', combo: { layout: 'lr', parts: [['土', 'm', '土地'], ['竟', 's', '']] }, char: '境', zhuyin: 'ㄐㄧㄥˋ', radical: '土', strokes: 14, words: ['環境', '邊境'], say: '境，邊境的境', cloze: '邊＿', img: 'surroundings.png', options: ['境', '鏡', '竟', '意'], clue: '這個字的左邊是土字旁，右邊是「竟」。', explain: '答案是「境」；「鏡」的左邊是金字旁，「竟」的左邊沒有東西，「意」的下面是「心」。', parts: ['土', '竟'], story: '左邊是土字旁，和土地有關，右邊的「竟」有「到了盡頭」的意思。一塊地到了盡頭的地方，就是「邊境」；我們四周的地方，叫「環境」。', sentence: '這裡的環境又安靜又乾淨。', build: { layout: 'lr', show: ['？', '竟'], answer: '土', options: ['土', '金', '忄', '亻'], clue: '想一想：說的是一塊地方，左邊放什麼部首？' } },
      { id: 'h-甚', combo: { type: '會意字', pict: '很久以前，「甚」的上面是「甘」，是好吃的甜味，下面像「匹」。好吃得不得了、太過頭了，就是「甚」。' }, char: '甚', zhuyin: 'ㄕㄣˋ', radical: '甘', strokes: 9, words: ['甚至', '欺人太甚'], say: '甚，甚至的甚', cloze: '欺人太＿', img: 'even-more.png', options: ['甚', '堪', '其', '某'], clue: '這個字的上面像「甘」，下面像「匹」，旁邊沒有土字旁。', explain: '答案是「甚」；「堪」的左邊多了土字旁，「其」的下面是兩點，「某」的下面是「木」。', parts: ['甘', '匹'], story: '上面是「甘」，甜甜的好味道，下面像「匹」。好得不得了、太過頭了，就是「甚」；說到更進一步的事，用「甚至」。', sentence: '他很愛看書，甚至吃飯時也在看。' },
      { id: 'h-至', combo: { type: '象形字', pict: '很久以前，「至」像一枝箭從遠方飛過來，插在地上。箭飛到了地上，就是「到了」。' }, char: '至', zhuyin: 'ㄓˋ', radical: '至', strokes: 6, words: ['甚至', '至少'], say: '至，至少的至', cloze: '＿少', img: 'even-more.png', options: ['至', '到', '室', '王'], clue: '這個字最上面是一橫，中間像倒過來的「厶」，下面是「土」，旁邊沒有立刀。', explain: '答案是「至」；「到」的右邊多了立刀旁，「室」的上面多了寶蓋頭，「王」只有三橫一豎。', parts: ['一', '厶', '土'], story: '很久以前，這個字像一枝箭從遠方飛來，插在地上。箭到了地上，所以「至」是「到」的意思。', sentence: '這本書我至少看了三遍。' },
      { id: 'h-懶', combo: { layout: 'lr', parts: [['忄', 'm', '心'], ['賴', 's', '']] }, char: '懶', zhuyin: 'ㄌㄢˇ', radical: '心', strokes: 19, words: ['懶散', '懶惰'], say: '懶，懶惰的懶', cloze: '＿惰', img: 'lazy.png', options: ['懶', '賴', '瀨', '獺'], clue: '這個字的左邊是豎心旁，右邊是「賴」。', explain: '答案是「懶」；「賴」的左邊沒有部首旁，「瀨」的左邊是三點水，「獺」的左邊是犬字旁。', parts: ['忄', '賴'], story: '左邊是豎心旁，和心裡的感覺有關，右邊的「賴」念起來有點像「懶」。心裡不想動、不想做事，就是「懶」。', sentence: '假日早上，我懶洋洋的不想起床。', build: { layout: 'lr', show: ['？', '賴'], answer: '忄', options: ['忄', '氵', '扌', '亻'], clue: '想一想：不想做事是心裡的感覺，左邊放什麼部首？' } },
      { id: 'h-梳', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['㐬', 's', '']] }, char: '梳', zhuyin: 'ㄕㄨ', radical: '木', strokes: 11, words: ['梳子', '梳洗'], say: '梳，梳子的梳', cloze: '＿子', img: 'comb.png', options: ['梳', '流', '疏', '硫'], clue: '這個字的左邊是木字旁，右邊和「流」的右邊一樣。', explain: '答案是「梳」；「流」的左邊是三點水，「疏」的左邊像「足」，「硫」的左邊是石字旁。', parts: ['木', '㐬'], story: '左邊是木字旁，很久以前整理頭髮的工具是木頭做的，右邊念起來像「梳」。用有細齒的木頭工具把頭髮理順，就是「梳」。', sentence: '妹妹拿梳子把頭髮理整齊。', build: { layout: 'lr', show: ['？', '㐬'], answer: '木', options: ['木', '氵', '扌', '糸'], clue: '想一想：以前整理頭髮的工具常用什麼做的？左邊放這個部首。' } },
      { id: 'h-髒', combo: { layout: 'lr', parts: [['骨', 'm', '骨頭'], ['葬', 's', '']] }, char: '髒', zhuyin: 'ㄗㄤ', radical: '骨', strokes: 21, words: ['髒亂', '骯髒'], say: '髒，骯髒的髒', cloze: '骯＿', img: 'dirty.png', options: ['髒', '臟', '贓', '葬'], clue: '這個字的左邊是「骨」，右邊是「葬」。', explain: '答案是「髒」；「臟」的左邊是肉字旁的「月」，「贓」的左邊是「貝」，「葬」的左邊沒有東西。', parts: ['骨', '葬'], story: '左邊是「骨」，右邊的「葬」念起來像「髒」。沾了灰塵泥巴、不乾淨，就是「髒」。', sentence: '弟弟在泥巴裡玩，衣服髒兮兮的。', build: { layout: 'lr', show: ['？', '葬'], answer: '骨', options: ['骨', '月', '貝', '歹'], clue: '想一想：左邊的部首，和身體裡硬硬的、撐著身體的東西有關。' } },
      { id: 'h-臭', combo: { type: '會意字', pict: '很久以前，「臭」的上面是「自」，畫的是鼻子，下面是「犬」，就是狗。狗的鼻子最會聞味道，後來用來說難聞的氣味。' }, char: '臭', zhuyin: 'ㄔㄡˋ', radical: '自', strokes: 10, words: ['臭味', '發臭'], say: '臭，臭味的臭', cloze: '＿味', img: 'smelly.png', options: ['臭', '息', '鼻', '具'], clue: '這個字的上面是「自」，下面是「大」加一點。', explain: '答案是「臭」；「息」的下面是「心」，「鼻」的下面是「畀」，「具」的下面是一橫和兩點。', parts: ['自', '犬'], story: '上面的「自」畫的是鼻子，下面是「犬」。狗的鼻子最會聞，後來「臭」用來說難聞的味道。', sentence: '垃圾放太久，發出一股臭味。' },
      { id: 'h-雜', combo: { type: '形聲字', pict: '右邊是「隹」，念起來有點像「雜」；左邊很久以前是「衣」。五顏六色的布混在一起做衣服，就是「雜」。' }, char: '雜', zhuyin: 'ㄗㄚˊ', radical: '隹', strokes: 18, words: ['雜亂', '複雜'], say: '雜，複雜的雜', cloze: '複＿', img: 'messy.png', options: ['雜', '離', '難', '維'], clue: '這個字的右邊是「隹」，左邊上面有兩個「人」，下面是「木」。', explain: '答案是「雜」；「離」的左邊是「禸」上面加「亠」，「難」的左邊像「廿」和「夫」，「維」的左邊是糸字旁。', parts: ['亠', '从', '木', '隹'], story: '左邊很久以前是「衣」，右邊的「隹」念起來有點像「雜」。好多顏色混在一起，就是「雜」；東西亂七八糟混在一起，叫「雜亂」。', sentence: '這道數學題目好複雜。' },
      { id: 'h-調', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['周', 's', '']] }, char: '調', zhuyin: 'ㄊㄧㄠˊ', radical: '言', strokes: 15, words: ['調和', '調皮'], say: '調，調皮的調', cloze: '＿皮', img: 'harmony.png', options: ['調', '週', '綢', '雕'], clue: '這個字的左邊是言字旁，右邊是「周」。', explain: '答案是「調」；「週」的外面是「辶」，「綢」的左邊是糸字旁，「雕」的右邊是「隹」。', parts: ['言', '周'], story: '左邊是言字旁，和說話、商量有關，右邊的「周」有「每個地方都照顧到」的意思。大家商量好、每個地方都搭配得剛剛好，就是「調和」。', sentence: '調皮的小貓把毛線弄得一團亂。', build: { layout: 'lr', show: ['？', '周'], answer: '言', options: ['言', '辶', '糸', '金'], clue: '想一想：和說話、商量有關，左邊放什麼部首？' } },
      { id: 'h-叢', combo: { type: '形聲字', pict: '下面是「取」，念起來有點像「叢」；上面像一堆長得密密的草。很多草木聚在一起，就是「叢」。' }, char: '叢', zhuyin: 'ㄘㄨㄥˊ', radical: '又', strokes: 18, words: ['雜草叢生', '草叢'], say: '叢，草叢的叢', cloze: '草＿', img: 'weeds.png', options: ['叢', '業', '聚', '最'], clue: '這個字的上面像「業」的上半部，下面是「取」。', explain: '答案是「叢」；「業」的下面沒有「取」，「聚」的下面是三個人，「最」的上面是「日」。', parts: ['丵', '取'], story: '上面像一堆長得密密的草，下面的「取」念起來有點像「叢」。很多草木擠在一起，就是「草叢」。', sentence: '一隻小兔子躲進草叢裡。' },
      { id: 'h-暢', combo: { type: '形聲字', pict: '右邊的「昜」念起來像「暢」，有太陽升起、照得很遠的意思；左邊是「申」，有伸展開來的意思。一路通到很遠、沒有擋住，就是「暢」。' }, char: '暢', zhuyin: 'ㄔㄤˋ', radical: '日', strokes: 14, words: ['舒暢', '暢通'], say: '暢，暢通的暢', cloze: '＿通', img: 'refreshed.png', options: ['暢', '場', '楊', '腸'], clue: '這個字的左邊是「申」，右邊是「昜」。', explain: '答案是「暢」；「場」的左邊是土字旁，「楊」的左邊是木字旁，「腸」的左邊是肉字旁的「月」。', parts: ['申', '昜'], story: '左邊的「申」有伸展開來的意思，右邊的「昜」念起來像「暢」。路通通順順、心裡輕輕鬆鬆，都叫「暢」。', sentence: '颱風過後，道路又恢復暢通。' },
      { id: 'h-格', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['各', 's', '']] }, char: '格', zhuyin: 'ㄍㄜˊ', radical: '木', strokes: 10, words: ['格格不入', '表格'], say: '格，表格的格', cloze: '表＿', img: 'out-of-place.png', options: ['格', '略', '洛', '絡'], clue: '這個字的左邊是木字旁，右邊是「各」。', explain: '答案是「格」；「略」的左邊是「田」，「洛」的左邊是三點水，「絡」的左邊是糸字旁。', parts: ['木', '各'], story: '左邊是木字旁，右邊的「各」念起來像「格」。很久以前，用木條隔成一格一格的窗子叫「格」，後來畫成一格一格的紙叫「表格」。', sentence: '老師請我們把名字寫在表格裡。', build: { layout: 'lr', show: ['？', '各'], answer: '木', options: ['木', '氵', '糸', '足'], clue: '想一想：以前的窗格子是什麼做的？左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-潔白', cloze: true, clozeOptions: ['潔白', '漆黑', '雜亂', '骯髒'], word: '潔白', meaning: '非常乾淨，顏色像雪一樣。', example: '新買的襯衫＿＿得像雪一樣。', img: 'pure-white.png', options: ['潔白', '環境', '舒暢', '雜物'] },
      { id: 'v-環境', cloze: true, clozeOptions: ['環境', '花瓶', '雜物', '梳子'], word: '環境', meaning: '我們住的地方和四周的一切。', example: '公園的＿＿很乾淨，大家都喜歡來散步。', img: 'surroundings.png', options: ['環境', '潔白', '收拾', '清香'] },
      { id: 'v-甚至', cloze: true, clozeOptions: ['甚至', '可是', '因為', '如果'], word: '甚至', meaning: '說到更進一步、更想不到的事。', example: '弟弟很愛吃青菜，＿＿連苦瓜都吃光了。', img: 'even-more.png', options: ['甚至', '環顧', '梳洗', '調和'] },
      { id: 'v-懶散', cloze: true, clozeOptions: ['懶散', '勤勞', '整齊', '調和'], word: '懶散', meaning: '什麼事都不想做，提不起勁的樣子。', example: '放長假太久，哥哥變得很＿＿，什麼事都不想做。', img: 'lazy.png', options: ['懶散', '舒暢', '潔白', '雜物'] },
      { id: 'v-雜亂', cloze: true, clozeOptions: ['雜亂', '整齊', '舒暢', '潔白'], word: '雜亂', meaning: '東西東一個西一個，沒有放整齊。', example: '妹妹的玩具丟滿地，房間好＿＿。', img: 'messy.png', options: ['雜亂', '清香', '環境', '自言自語'] },
      { id: 'v-梳', cloze: true, clozeOptions: ['梳', '洗', '剪', '染'], word: '梳', meaning: '用有很多細齒的工具把頭髮理順。', example: '頭髮打結了，媽媽幫我慢慢＿開。', img: 'comb.png', options: ['梳', '髒', '臭', '花瓶'] },
      { id: 'v-髒', cloze: true, clozeOptions: ['髒', '臭', '新', '亮'], word: '髒', meaning: '沾了灰塵、泥巴，不乾淨。', example: '踢完足球，我的鞋子變得好＿。', img: 'dirty.png', options: ['髒', '梳', '環顧', '潔白'] },
      { id: 'v-臭', cloze: true, clozeOptions: ['臭', '香', '甜', '髒'], word: '臭', meaning: '聞起來很難聞的味道。', example: '襪子三天沒洗，聞起來好＿。', img: 'smelly.png', options: ['臭', '清香', '收拾', '甚至'] },
      { id: 'v-花瓶', cloze: true, clozeOptions: ['花瓶', '水桶', '書包', '鍋子'], word: '花瓶', meaning: '插上一束束植物、裝了水的容器。', example: '媽媽把玫瑰插進＿＿裡。', img: 'vase.png', options: ['花瓶', '雜物', '梳洗', '懶散'] },
      { id: 'v-不相稱', cloze: true, clozeOptions: ['不相稱', '很調和', '很整潔', '很舒暢'], word: '不相稱', meaning: '兩樣東西擺在一起，看起來怪怪的、沒辦法搭配。', example: '穿著拖鞋配西裝，看起來很＿＿＿。', img: 'mismatch.png', options: ['不相稱', '雜草叢生', '甚至', '清香'] },
      { id: 'v-調和', cloze: true, clozeOptions: ['調和', '雜亂', '懶散', '骯髒'], word: '調和', meaning: '放在一起很搭配，看起來舒服。', example: '牆壁和窗簾的顏色很＿＿，看起來好舒服。', img: 'harmony.png', options: ['調和', '雜亂', '環顧', '臭'] },
      { id: 'v-收拾', cloze: true, clozeOptions: ['收拾', '弄亂', '丟掉', '打破'], word: '收拾', meaning: '把東西整理好、放回原來的地方。', example: '玩完積木，要把它們＿＿好。', img: 'tidy-up.png', options: ['收拾', '梳', '格格不入', '花瓶'] },
      { id: 'v-環顧', cloze: true, clozeOptions: ['環顧', '閉上', '跳過', '打掃'], word: '環顧', meaning: '轉頭往四周看一看。', example: '走進新教室，我好奇的＿＿四周。', img: 'look-around.png', options: ['環顧', '自言自語', '懶散', '髒'] },
      { id: 'v-雜物', cloze: true, clozeOptions: ['雜物', '花瓶', '清香', '環境'], word: '雜物', meaning: '各種零零碎碎、沒有用的東西。', example: '倉庫裡堆滿了各種＿＿。', img: 'clutter.png', options: ['雜物', '舒暢', '梳洗', '甚至'] },
      { id: 'v-雜草叢生', cloze: true, clozeOptions: ['雜草叢生', '花團錦簇', '乾乾淨淨', '格格不入'], word: '雜草叢生', meaning: '野地裡的綠色植物長得又多又亂。', example: '這塊空地很久沒人整理，已經＿＿＿＿。', img: 'weeds.png', options: ['雜草叢生', '自言自語', '不相稱', '環境'] },
      { id: 'v-舒暢', cloze: true, clozeOptions: ['舒暢', '難過', '雜亂', '懶散'], word: '舒暢', meaning: '心裡很輕鬆、很痛快。', example: '爬到山頂，吹著涼風，心裡好＿＿。', img: 'refreshed.png', options: ['舒暢', '懶散', '雜亂', '花瓶'] },
      { id: 'v-格格不入', cloze: true, clozeOptions: ['格格不入', '雜草叢生', '自言自語', '整整齊齊'], word: '格格不入', meaning: '跟四周的人或東西合起來很奇怪，一點也沒辦法搭配。', example: '大家都穿運動服，只有他穿禮服，顯得＿＿＿＿。', img: 'out-of-place.png', options: ['格格不入', '雜草叢生', '收拾', '潔白'] },
      { id: 'v-梳洗', cloze: true, clozeOptions: ['梳洗', '收拾', '環顧', '打掃'], word: '梳洗', meaning: '整理頭髮、清潔臉，把自己弄乾淨。', example: '早上起床，我先去浴室＿＿。', img: 'groom.png', options: ['梳洗', '環顧', '臭', '調和'] },
      { id: 'v-自言自語', cloze: true, clozeOptions: ['自言自語', '大聲唱歌', '一言不發', '格格不入'], word: '自言自語', meaning: '一個人對著空氣說話，沒有別人在聽。', example: '爺爺一邊找眼鏡，一邊＿＿＿＿：「放到哪裡去了？」', img: 'talk-self.png', options: ['自言自語', '格格不入', '雜物', '髒'] },
      { id: 'v-清香', cloze: true, clozeOptions: ['清香', '臭味', '雜物', '灰塵'], word: '清香', meaning: '淡淡的、好聞的味道。', example: '桂花開了，空氣裡有一股＿＿。', img: 'fragrance.png', options: ['清香', '臭', '環境', '不相稱'] }
    ],
    charwords: [
      { id: 'cw-潔', char: '潔', img: 'cw-neat.png', charMeaning: '乾淨。', word: '整潔', meaning: '整齊又乾淨。', example: '教室打掃得很＿＿，大家都很開心。', options: ['整潔', '環保', '邊境', '至少'] },
      { id: 'cw-環', char: '環', img: 'cw-recycle.png', charMeaning: '圍成一圈；四周。', word: '環保', meaning: '愛護地球，不浪費、不汙染。', example: '把寶特瓶拿去回收，是很好的＿＿行動。', options: ['環保', '整潔', '懶惰', '梳子'] },
      { id: 'cw-境', char: '境', img: 'cw-border.png', charMeaning: '地方、地界。', word: '邊境', meaning: '國家和國家交界的地方。', example: '軍人守在國家的＿＿，保護大家。', options: ['邊境', '環保', '表格', '草叢'] },
      { id: 'cw-甚', char: '甚', img: 'cw-bully.png', charMeaning: '太過頭、很。', word: '欺人太甚', meaning: '欺負別人太過分了。', example: '他一直搶弟弟的玩具，真是＿＿＿＿！', options: ['欺人太甚', '暢通', '調皮', '臭味'] },
      { id: 'cw-至', char: '至', img: 'cw-at-least.png', charMeaning: '到。', word: '至少', meaning: '最少、起碼。', example: '每天＿＿要喝六杯水。', options: ['至少', '甚至', '暢通', '複雜'] },
      { id: 'cw-懶', char: '懶', img: 'cw-lazy-pig.png', charMeaning: '不想做事。', word: '懶惰', meaning: '不喜歡做事、不勤快。', example: '小豬很＿＿，每天只想睡覺。', options: ['懶惰', '調皮', '整潔', '複雜'] },
      { id: 'cw-梳', char: '梳', img: 'cw-comb.png', charMeaning: '整理頭髮。', word: '梳子', meaning: '有很多細齒、用來整理頭髮的工具。', example: '我用＿＿把頭髮理整齊。', options: ['梳子', '表格', '草叢', '臭味'] },
      { id: 'cw-髒', char: '髒', img: 'cw-filthy.png', charMeaning: '不乾淨。', word: '骯髒', meaning: '很不乾淨。', example: '下過雨後，路邊的水溝又黑又＿＿。', options: ['骯髒', '整潔', '暢通', '環保'] },
      { id: 'cw-臭', char: '臭', img: 'cw-stink.png', charMeaning: '難聞的。', word: '臭味', meaning: '難聞的氣味。', example: '冰箱裡的魚壞了，發出一股＿＿。', options: ['臭味', '邊境', '表格', '至少'] },
      { id: 'cw-雜', char: '雜', img: 'cw-maze.png', charMeaning: '很多種混在一起。', word: '複雜', meaning: '事情很多、很亂，不容易弄清楚。', example: '這個迷宮好＿＿，我走了好久才出來。', options: ['複雜', '懶惰', '至少', '調皮'] },
      { id: 'cw-調', char: '調', img: 'cw-naughty.png', charMeaning: '搭配得剛剛好。', word: '調皮', meaning: '愛玩、愛搗蛋，不太聽話。', example: '＿＿的小猴子搶走了遊客的帽子。', options: ['調皮', '懶惰', '骯髒', '整潔'] },
      { id: 'cw-叢', char: '叢', img: 'cw-bush.png', charMeaning: '很多草木聚在一起。', word: '草叢', meaning: '長得很密的一片草。', example: '小貓躲在＿＿裡，只露出尾巴。', options: ['草叢', '表格', '梳子', '邊境'] },
      { id: 'cw-暢', char: '暢', img: 'cw-clear-road.png', charMeaning: '沒有阻擋。', word: '暢通', meaning: '通通順順，沒有被擋住。', example: '車禍處理好以後，馬路又恢復＿＿了。', options: ['暢通', '複雜', '骯髒', '至少'] },
      { id: 'cw-格', char: '格', img: 'cw-form.png', charMeaning: '畫成一格一格的。', word: '表格', meaning: '畫成一格一格、用來填寫資料的紙。', example: '請把你的名字填在＿＿裡。', options: ['表格', '梳子', '草叢', '臭味'] }
    ],
    idioms: [
      { id: 'i-潔身自好', situationImg: 'id-refuse-bad.png',
        anim: { bg: 'school', a: { friends: ['😈', 25, 60, 14], kid: ['🧒', 60, 60, 16], candy: ['🍬', 80, 40, 10] },
          s: [['同學找他一起偷拿零食。', [['in', 'friends'], ['wig', 'friends'], ['pop', 'candy']]],
            ['他搖搖頭，不跟著做壞事。', [['shake', 'kid']]],
            ['他一直守住自己的好品行。', [['out', 'friends'], ['bob', 'kid']]]] },
        idiom: '潔身自好', char: '潔', meaning: '保持自己乾淨、清白，不跟別人一起做壞事。', example: '哥哥潔身自好，從來不跟壞朋友一起做壞事。', situation: '同學找他一起偷拿零食，他搖頭拒絕，一直守住自己的好品行。',
        fill: { options: ['他＿＿＿＿，從不跟著別人說謊騙人。', '他常常和朋友一起偷拿別人的東西，真是＿＿＿＿。'], clue: '提示：哪一句是說一個人守住自己的好品行？', explain: '第一句用得對：不跟著別人做壞事。第二句是在做壞事，正好相反。' } },
      { id: 'i-漸入佳境', situationImg: 'id-piano-better.png',
        anim: {
          fix: { at: { girl: [34, 62], piano: [60, 70] } },
          bg: 'room', a: { girl: ['👧', 40, 60, 16], piano: ['🎹', 66, 62, 16], star: ['⭐', 76, 25, 12] },
          s: [['一開始，她彈鋼琴常常彈錯。', [['in', 'girl'], ['shake', 'girl']]],
            ['她每天都認真練習。', [['bob', 'girl'], ['bob', 'piano']]],
            ['她越彈越好聽，也越來越有趣。', [['pop', 'star'], ['jump', 'girl']]]] },
        idiom: '漸入佳境', char: '境', meaning: '情況慢慢變好，或越來越有趣。', example: '她學鋼琴學了一年，已經漸入佳境。', situation: '一開始常常彈錯，每天認真練習以後，越彈越好聽。',
        fill: { options: ['剛開始學游泳很怕水，練了幾個月，已經＿＿＿＿。', '他越練越退步，真是＿＿＿＿。'], clue: '提示：哪一句是說情況慢慢變好？', explain: '第一句用得對：越練越好。第二句是越來越差，正好相反。' } },
      { id: 'i-不求甚解', situationImg: 'id-skim-book.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 86, 58, 14] }, s: { 3: [['in', 't'], ['bob', 't'], ['shake', 'boy']] } },
          bg: 'desk', a: { boy: ['👦', 40, 60, 16], book: ['📖', 66, 55, 14], q: ['❓', 72, 25, 12] },
          s: [['他拿到一本書，翻得飛快。', [['in', 'book'], ['wig', 'book']]],
            ['書裡的意思，他都沒有仔細想。', [['pop', 'q']]],
            ['老師一問，他什麼都答不出來。', [['shake', 'boy']]]] },
        idiom: '不求甚解', char: '甚', meaning: '讀書只懂一點點，不想深入弄清楚。', example: '讀書如果不求甚解，考試時就會答不出來。', situation: '他看書翻得很快，卻沒有仔細想內容，老師一問就答不出來。',
        fill: { options: ['他看書總是＿＿＿＿，翻完就忘了。', '他把每一個不懂的字都查字典，讀得很仔細，真是＿＿＿＿。'], clue: '提示：哪一句是說看書只懂一點點？', explain: '第一句用得對：翻完就忘，沒有弄清楚。第二句讀得很仔細，正好相反。' } },
      { id: 'i-無微不至', situationImg: 'id-care.png',
        anim: { bg: 'home', a: { mom: ['👩', 35, 60, 16], kid: ['🤒', 64, 62, 15], soup: ['🍲', 50, 35, 12] },
          s: [['弟弟生病了，躺在床上。', [['in', 'kid']]],
            ['媽媽幫他蓋被子、量體溫，還煮熱湯。', [['bob', 'mom'], ['pop', 'soup']]],
            ['每一件小事，媽媽都照顧到了。', [['bow', 'mom'], ['jump', 'kid']]]] },
        idiom: '無微不至', char: '至', meaning: '照顧得非常細心，每一個小地方都想到了。', example: '奶奶無微不至的照顧剛出生的小妹妹。', situation: '弟弟生病，媽媽幫他蓋被子、量體溫、煮熱湯，每件小事都照顧到。',
        fill: { options: ['護士阿姨＿＿＿＿的照顧每一位病人。', '他照顧小狗很隨便，常常忘了餵牠，真是＿＿＿＿。'], clue: '提示：哪一句是說照顧得很細心？', explain: '第一句用得對：細心照顧每一位病人。第二句照顧得很隨便，正好相反。' } },
      { id: 'i-風調雨順', situationImg: 'id-good-harvest.png',
        anim: {
          fix: { s: { 2: [['out', 'rain'], ['in', 'sun'], ['spin', 'sun']] } },
          bg: 'farm', a: { rain: ['🌧️', 30, 18, 14], sun: ['🌤️', 75, 18, 14], rice: ['🌾', 45, 70, 14], farmer: ['🧑', 72, 66, 15] },
          s: [['該下雨的時候就下雨。', [['in', 'rain'], ['bob', 'rain']]],
            ['該出太陽的時候就出太陽。', [['out', 'rain'], ['spin', 'sun']]],
            ['稻子長得又高又好，農夫笑開懷。', [['grow', 'rice'], ['jump', 'farmer']]]] },
        idiom: '風調雨順', char: '調', meaning: '風和雨來得剛剛好，農作物長得好，大家過好日子。', example: '今年風調雨順，稻子大豐收。', situation: '雨和陽光都來得剛剛好，稻子長得又高又好，農夫好開心。',
        fill: { options: ['今年＿＿＿＿，果園裡的水果又大又甜。', '今年一直鬧旱災，稻子都枯死了，真是＿＿＿＿。'], clue: '提示：哪一句是說天氣剛剛好、收成好？', explain: '第一句用得對：天氣好，水果長得好。第二句鬧旱災，正好相反。' } },
      { id: 'i-暢所欲言', situationImg: 'id-speak-up.png',
        anim: { bg: 'school', a: { teacher: ['👩', 25, 58, 15], kid1: ['🙋', 55, 62, 14], kid2: ['🧒', 78, 62, 14], bubble: ['💬', 66, 30, 13] },
          s: [['老師說：「有什麼想法都可以說喔！」', [['in', 'teacher'], ['bob', 'teacher']]],
            ['同學一個接一個舉手。', [['jump', 'kid1'], ['jump', 'kid2']]],
            ['大家把心裡的話痛痛快快的說出來。', [['pop', 'bubble']]]] },
        idiom: '暢所欲言', char: '暢', meaning: '把想說的話痛痛快快的說出來。', example: '班會時，老師讓大家暢所欲言。', situation: '老師說什麼想法都可以說，同學一個接一個舉手，把心裡的話都說出來。',
        fill: { options: ['討論時，大家＿＿＿＿，提出好多好點子。', '他很害怕，一句話也不敢說，真是＿＿＿＿。'], clue: '提示：哪一句是說大家把想說的話都說出來？', explain: '第一句用得對：大家都說出好點子。第二句一句話也不敢說，正好相反。' } }
    ],
    fix: [
      { id: 'fx-潔', char: '潔', wrong: '結', sentence: '教室打掃得很整潔。', options: ['潔', '結', '傑'], clue: '這裡是說乾淨整齊，想一想，哪一個字的左邊是三點水？', explain: '要改成「潔」。乾淨整齊是「整潔」；「結」是打結的結。' },
      { id: 'fx-環', char: '環', wrong: '還', sentence: '我們要做好環保。', options: ['環', '還', '壞'], clue: '這裡是說愛護地球，想一想，哪一個字的左邊是玉字旁？', explain: '要改成「環」。愛護地球是「環保」；「還」是還給的還。' },
      { id: 'fx-境', char: '境', wrong: '鏡', sentence: '這裡的環境很安靜。', options: ['境', '鏡', '竟'], clue: '這裡是說四周的地方，想一想，哪一個字的左邊是土字旁？', explain: '要改成「境」。四周的地方是「環境」；「鏡」是鏡子的鏡。' },
      { id: 'fx-甚', char: '甚', wrong: '其', sentence: '他甚至連午餐都忘了吃。', options: ['甚', '其', '堪'], clue: '這裡是說更進一步的事，想一想，哪一個字的下面像「匹」？', explain: '要改成「甚」。更進一步是「甚至」；「其」是其他的其。' },
      { id: 'fx-至', char: '至', wrong: '到', sentence: '我至少要讀十分鐘的書。', options: ['至', '到', '室'], clue: '這裡是說最少、起碼，想一想，哪一個字的旁邊沒有立刀？', explain: '要改成「至」。最少是「至少」；「到」是到達的到。' },
      { id: 'fx-懶', char: '懶', wrong: '賴', sentence: '假日我總是懶得起床。', options: ['懶', '賴', '瀨'], clue: '這裡是說不想做事，想一想，哪一個字的左邊是豎心旁？', explain: '要改成「懶」。不想做事是「懶」；「賴」是信賴的賴。' },
      { id: 'fx-梳', char: '梳', wrong: '流', sentence: '我每天早上都會梳頭髮。', options: ['梳', '流', '疏'], clue: '這裡是說整理頭髮，想一想，哪一個字的左邊是木字旁？', explain: '要改成「梳」。整理頭髮是「梳頭髮」；「流」是河流的流。' },
      { id: 'fx-髒', char: '髒', wrong: '臟', sentence: '他的球鞋又髒又破。', options: ['髒', '臟', '贓'], clue: '這裡是說不乾淨，想一想，哪一個字的左邊是「骨」？', explain: '要改成「髒」。不乾淨是「髒」；「臟」是心臟的臟。' },
      { id: 'fx-臭', char: '臭', wrong: '息', sentence: '垃圾桶傳來一陣臭味。', options: ['臭', '息', '鼻'], clue: '這裡是說難聞的味道，想一想，哪一個字的下面像「大」加一點？', explain: '要改成「臭」。難聞的味道是「臭味」；「息」是休息的息。' },
      { id: 'fx-雜', char: '雜', wrong: '離', sentence: '這個問題很複雜。', options: ['雜', '離', '難'], clue: '這裡是說事情又多又亂，想一想，哪一個字的左邊下面是「木」？', explain: '要改成「雜」。又多又亂是「複雜」；「離」是離開的離。' },
      { id: 'fx-調', char: '調', wrong: '週', sentence: '那隻小狗好調皮。', options: ['調', '週', '雕'], clue: '這裡是說愛玩不聽話，想一想，哪一個字的左邊是言字旁？', explain: '要改成「調」。愛玩不聽話是「調皮」；「週」是週末的週。' },
      { id: 'fx-叢', char: '叢', wrong: '業', sentence: '蟋蟀躲在草叢裡唱歌。', options: ['叢', '業', '聚'], clue: '這裡是說長得很密的草，想一想，哪一個字的下面是「取」？', explain: '要改成「叢」。長得很密的草是「草叢」；「業」是作業的業。' },
      { id: 'fx-暢', char: '暢', wrong: '場', sentence: '下過雨後，空氣清新，我覺得好舒暢。', options: ['暢', '場', '腸'], clue: '這裡是說心裡很舒服，想一想，哪一個字的左邊是「申」？', explain: '要改成「暢」。心裡很舒服是「舒暢」；「場」是操場的場。' },
      { id: 'fx-格', char: '格', wrong: '各', sentence: '請把答案寫在格子裡。', options: ['格', '各', '絡'], clue: '這裡是說畫好、可以填字的小框框，想一想，哪一個字的左邊是木字旁？', explain: '要改成「格」。一格一格的框框是「格子」；「各」是各位的各。' }
    ],
    similar: [
      { id: 's1', meaning: '「整＿」是整齊又乾淨。', sentence: '我的書桌收拾得很整＿。', frame: '整＿', options: ['潔', '結'], answer: '潔', clue: '提示：這個字的左邊是三點水。', explain: '答案是「潔」；「結」是打結的結，左邊是糸字旁。' },
      { id: 's2', meaning: '「打＿」是把繩子綁起來。', sentence: '我幫妹妹的鞋帶打＿。', frame: '打＿', options: ['結', '潔'], answer: '結', clue: '提示：這個字的左邊是糸字旁，和繩子有關。', explain: '答案是「結」；「潔」是整潔的潔，左邊是三點水。' },
      { id: 's3', meaning: '「＿保」是愛護地球。', sentence: '隨手關燈也是＿保。', frame: '＿保', options: ['環', '還'], answer: '環', clue: '提示：這個字的左邊是玉字旁。', explain: '答案是「環」；「還」是還給的還，外面是「辶」。' },
      { id: 's4', meaning: '「＿給」是把借來的東西送回去。', sentence: '我把書＿給圖書館。', frame: '＿給', options: ['還', '環'], answer: '還', clue: '提示：這個字的外面有「辶」，和走路有關。', explain: '答案是「還」；「環」是環保的環，左邊是玉字旁。' },
      { id: 's5', meaning: '「環＿」是四周的地方。', sentence: '這裡的環＿很美。', frame: '環＿', options: ['境', '鏡'], answer: '境', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「境」；「鏡」是鏡子的鏡，左邊是金字旁。' },
      { id: 's6', meaning: '「＿子」可以照出自己的樣子。', sentence: '我對著＿子梳頭髮。', frame: '＿子', options: ['鏡', '境'], answer: '鏡', clue: '提示：這個字的左邊是金字旁。', explain: '答案是「鏡」；「境」是環境的境，左邊是土字旁。' },
      { id: 's7', meaning: '「＿惰」是不喜歡做事。', sentence: '小熊很＿惰，整天睡覺。', frame: '＿惰', options: ['懶', '賴'], answer: '懶', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「懶」；「賴」是信賴的賴，左邊沒有豎心旁。' },
      { id: 's8', meaning: '「信＿」是相信、依靠別人。', sentence: '好朋友之間要互相信＿。', frame: '信＿', options: ['賴', '懶'], answer: '賴', clue: '提示：這個字沒有豎心旁，是「束」和「負」合起來的。', explain: '答案是「賴」；「懶」是懶惰的懶，左邊是豎心旁。' },
      { id: 's9', meaning: '「＿子」是整理頭髮的工具。', sentence: '我用＿子整理頭髮。', frame: '＿子', options: ['梳', '流'], answer: '梳', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「梳」；「流」是河流的流，左邊是三點水。' },
      { id: 's10', meaning: '「河＿」是會一直往前跑的河水。', sentence: '這條河＿很長。', frame: '河＿', options: ['流', '梳'], answer: '流', clue: '提示：這個字的左邊是三點水。', explain: '答案是「流」；「梳」是梳子的梳，左邊是木字旁。' },
      { id: 's11', meaning: '「＿皮」是愛玩、愛搗蛋。', sentence: '＿皮的弟弟躲在門後嚇我。', frame: '＿皮', options: ['調', '週'], answer: '調', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「調」；「週」是週末的週，外面是「辶」。' },
      { id: 's12', meaning: '「＿末」是星期六和星期天。', sentence: '這個＿末我們要去爬山。', frame: '＿末', options: ['週', '調'], answer: '週', clue: '提示：這個字的外面有「辶」。', explain: '答案是「週」；「調」是調皮的調，左邊是言字旁。' }
    ],
    listen: [
      { id: 'l1', text: '非常乾淨，顏色像雪一樣。', answer: 0, options: [{ text: '潔白', img: 'pure-white.png' }, { text: '雜亂', img: 'messy.png' }, { text: '舒暢', img: 'refreshed.png' }, { text: '花瓶', img: 'vase.png' }] },
      { id: 'l2', text: '什麼事都不想做，提不起勁的樣子。', answer: 0, options: [{ text: '懶散', img: 'lazy.png' }, { text: '調和', img: 'harmony.png' }, { text: '清香', img: 'fragrance.png' }, { text: '環顧', img: 'look-around.png' }] },
      { id: 'l3', text: '東西東一個西一個，沒有放整齊。', answer: 0, options: [{ text: '雜亂', img: 'messy.png' }, { text: '潔白', img: 'pure-white.png' }, { text: '梳洗', img: 'groom.png' }, { text: '收拾', img: 'tidy-up.png' }] },
      { id: 'l4', text: '放在一起很搭配，看起來舒服。', answer: 0, options: [{ text: '調和', img: 'harmony.png' }, { text: '不相稱', img: 'mismatch.png' }, { text: '雜物', img: 'clutter.png' }, { text: '臭', img: 'smelly.png' }] },
      { id: 'l5', text: '轉頭往四周看一看。', answer: 0, options: [{ text: '環顧', img: 'look-around.png' }, { text: '梳', img: 'comb.png' }, { text: '自言自語', img: 'talk-self.png' }, { text: '甚至', img: 'even-more.png' }] },
      { id: 'l6', text: '野地裡的綠色植物長得又多又亂。', answer: 0, options: [{ text: '雜草叢生', img: 'weeds.png' }, { text: '格格不入', img: 'out-of-place.png' }, { text: '環境', img: 'surroundings.png' }, { text: '清香', img: 'fragrance.png' }] },
      { id: 'l7', text: '心裡很輕鬆、很痛快。', answer: 0, options: [{ text: '舒暢', img: 'refreshed.png' }, { text: '懶散', img: 'lazy.png' }, { text: '髒', img: 'dirty.png' }, { text: '花瓶', img: 'vase.png' }] },
      { id: 'l8', text: '一個人對著空氣說話，沒有別人在聽。', answer: 0, options: [{ text: '自言自語', img: 'talk-self.png' }, { text: '環顧', img: 'look-around.png' }, { text: '收拾', img: 'tidy-up.png' }, { text: '雜物', img: 'clutter.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '怎麼了', noun: '做什麼' },
      pickName: '看圖選一選', pickSay: '看圖，選出東西怎麼了，說說看。',
      /* 短語一：什麼＋怎麼了＋了懶得＋做什麼（課文寫懶散的人，這裡換成自己寫的例子） */
      intro: { example: '碗髒了懶得洗', img: 'pl-dishes.png',
        parts: [{ text: '碗' }, { text: '髒', role: '怎麼了' }, { text: '了懶得' }, { text: '洗', role: '做什麼' }],
        explain: '先說什麼東西，再說它怎麼了，加上「了懶得」，最後說本來該做、卻不想做的事。' },
      pick: [
        { id: 'ph1', img: 'pl-dishes.png', before: '碗', join: '了懶得', noun: '洗', ask: '碗怎麼了懶得洗', look: '再看看圖片，碗裡黏著飯粒和油。', options: ['髒', '香', '亮', '甜'], clue: '提示：碗上沾滿了油和飯粒。', explain: '答案是「髒」，是「碗髒了懶得洗」。' },
        { id: 'ph2', img: 'pl-hair.png', before: '頭髮', join: '了懶得', noun: '剪', ask: '頭髮怎麼了懶得剪', look: '再看看圖片，頭髮都蓋住眼睛了。', options: ['長', '短', '黑', '香'], clue: '提示：頭髮蓋住眼睛，變得怎麼樣？', explain: '答案是「長」，是「頭髮長了懶得剪」。' },
        { id: 'ph3', img: 'pl-trash.png', before: '垃圾桶', join: '了懶得', noun: '倒', ask: '垃圾桶怎麼了懶得倒', look: '再看看圖片，垃圾都從桶子裡掉出來了。', options: ['滿', '空', '小', '新'], clue: '提示：垃圾多到裝不下。', explain: '答案是「滿」，是「垃圾桶滿了懶得倒」。' },
        { id: 'ph4', img: 'pl-bed.png', before: '被子', join: '了懶得', noun: '摺', ask: '被子怎麼了懶得摺', look: '再看看圖片，被子皺成一團堆在床上。', options: ['亂', '香', '新', '小'], clue: '提示：被子沒有整理好，皺成一團。', explain: '答案是「亂」，是「被子亂了懶得摺」。' },
        { id: 'ph5', img: 'pl-shoes.png', before: '鞋帶', join: '了懶得', noun: '綁', ask: '鞋帶怎麼了懶得綁', look: '再看看圖片，鞋帶拖在地上，快要踩到了。', options: ['鬆', '緊', '新', '短'], clue: '提示：鞋帶散開，快要掉下來了。', explain: '答案是「鬆」，是「鞋帶鬆了懶得綁」。' },
        { id: 'ph6', img: 'pl-plant.png', before: '花', join: '了懶得', noun: '澆水', ask: '花怎麼了懶得澆水', look: '再看看圖片，花盆裡的土裂開了，葉子垂下來。', options: ['乾', '濕', '香', '紅'], clue: '提示：好久沒有水，土和葉子都變得怎麼樣？', explain: '答案是「乾」，是「花乾了懶得澆水」。' },
        { id: 'ph7', img: 'pl-pencil.png', before: '鉛筆', join: '了懶得', noun: '削', ask: '鉛筆怎麼了懶得削', look: '再看看圖片，鉛筆的筆頭圓圓的，寫不出細細的字。', options: ['鈍', '尖', '新', '長'], clue: '提示：筆頭磨平了，不尖了。', explain: '答案是「鈍」，是「鉛筆鈍了懶得削」。' },
        { id: 'ph8', img: 'pl-light.png', before: '燈泡', join: '了懶得', noun: '換', ask: '燈泡怎麼了懶得換', look: '再看看圖片，燈泡黑黑的，房間暗暗的。', options: ['壞', '亮', '新', '圓'], clue: '提示：燈泡不會亮了。', explain: '答案是「壞」，是「燈泡壞了懶得換」。' }
      ],
      say: [],
      /* 第二個短語：一＋量詞＋什麼（課文的「一束鮮花」） */
      phrase2: {
        intro: { example: '一束鮮花', img: 'pq-flowers.png',
          parts: [{ text: '一', role: '一' }, { text: '束', role: '量詞' }, { text: '鮮花', role: '什麼' }],
          explain: '先說「一」，再說合適的量詞，最後說是什麼東西。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-flowers.png', before: '一', join: '', noun: '鮮花', ask: '一什麼鮮花', look: '再看看圖片，很多朵花綁在一起。', options: ['束', '隻', '條', '本'], clue: '提示：很多花綁成一把。', explain: '答案是「束」，完整的短語是「一束鮮花」。' },
          { id: 'p2-pq2', img: 'pq-mirror.png', before: '一', join: '', noun: '鏡子', ask: '一什麼鏡子', look: '再看看圖片，牆上掛著平平的鏡子。', options: ['面', '隻', '條', '朵'], clue: '提示：鏡子是平平的一片，可以照到臉。', explain: '答案是「面」，完整的短語是「一面鏡子」。' },
          { id: 'p2-pq3', img: 'pq-vase.png', before: '一', join: '', noun: '花瓶', ask: '一什麼花瓶', look: '再看看圖片，桌上放著花瓶。', options: ['個', '張', '條', '朵'], clue: '提示：最常用、最普通的量詞。', explain: '答案是「個」，完整的短語是「一個花瓶」。' },
          { id: 'p2-pq4', img: 'pq-table.png', before: '一', join: '', noun: '桌子', ask: '一什麼桌子', look: '再看看圖片，桌面平平的，有四隻腳。', options: ['張', '條', '朵', '隻'], clue: '提示：桌子、椅子、床常用的量詞。', explain: '答案是「張」，完整的短語是「一張桌子」。' },
          { id: 'p2-pq5', img: 'pq-bucket.png', before: '一', join: '', noun: '水', ask: '一什麼水', look: '再看看圖片，小朋友提著裝滿水的容器。', options: ['桶', '朵', '張', '本'], clue: '提示：裝水的容器名字，也可以當量詞。', explain: '答案是「桶」，完整的短語是「一桶水」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-flowers.png', parts: ['一', '束', '鮮花'] },
          { id: 'pq2', img: 'pq-mirror.png', parts: ['一', '面', '鏡子'] },
          { id: 'pq3', img: 'pq-vase.png', parts: ['一', '個', '花瓶'] },
          { id: 'pq4', img: 'pq-table.png', parts: ['一', '張', '桌子'] },
          { id: 'pq5', img: 'pq-bucket.png', parts: ['一', '桶', '水'] }
        ]
      },
      words: [
        { word: '欣賞', meaning: '用喜歡的心情慢慢看。', img: 'admire.png' },
        { word: '整理', meaning: '把亂的東西弄整齊。', img: 'organize.png' }
      ],
      choose: [
        { id: 'pw1', word: '欣賞', options: ['我們站在窗邊，欣賞美麗的夕陽。', '我欣賞把垃圾丟掉。'], clue: '提示：想一想，「欣賞」是不是用喜歡的心情慢慢看？', explain: '第一句用得對：用喜歡的心情看夕陽。把垃圾丟掉，要說「丟」，不是「欣賞」。' },
        { id: 'pw2', word: '整理', options: ['考試前，我把書包整理好。', '我整理了一碗飯吃。'], clue: '提示：想一想，「整理」是不是把亂的東西弄整齊？', explain: '第一句用得對：把書包弄整齊。吃飯不能說「整理」。' }
      ],
      make: [
        { id: 'pm1', word: '欣賞', clue: '提示：想想看，你喜歡慢慢看什麼？', model: '假日我們去美術館欣賞畫。' },
        { id: 'pm2', word: '整理', clue: '提示：想想看，什麼東西亂了，需要弄整齊？', model: '睡覺前，我把玩具整理好。' }
      ]
    },
    pattern: [
      { key: 'yinci', id: 'yc', title: '……因此……', img: 'yinci.png',
        meaning: '先說原因，再用「因此」說出接著產生的結果。',
        examples: ['外面下大雨，因此運動會延期了。'],
        match: [
          { id: 'pt-yc-m1', img: 'pt-sick.png', front: '弟弟感冒發燒，', options: ['因此今天請假在家休息。', '因此他今天跑得特別快。', '因此他一口氣吃了三碗飯。'], clue: '提示：生病了，會產生什麼結果？', explain: '答案是「因此今天請假在家休息」：生病是原因，請假休息是結果。' },
          { id: 'pt-yc-m2', img: 'pt-practice.png', front: '姊姊每天練習跳繩，', options: ['因此跳繩比賽得了第一名。', '因此她今天忘了帶便當去上學。', '因此天空忽然下起一場大雨。'], clue: '提示：每天練習，會有什麼好結果？', explain: '答案是「因此跳繩比賽得了第一名」：天天練習是原因，得第一名是結果。' },
          { id: 'pt-yc-m3', img: 'pt-late.png', front: '哥哥早上睡過頭，', options: ['因此上學遲到了。', '因此考了一百分。', '因此交到新朋友。'], clue: '提示：睡過頭，會發生什麼事？', explain: '答案是「因此上學遲到了」：睡過頭是原因，遲到是結果。' }
        ],
        conj: [
          { id: 'pt-yc-c1', full: '他的鞋子破了，因此媽媽帶他去買新鞋。', img: 'pt-new-shoes.png', sentence: '他的鞋子破了，＿＿媽媽帶他去買新鞋。', options: ['……因此……', '……永遠……', '……竟然……'], clue: '提示：前面是原因，後面是結果。數數看有幾個空格。', explain: '答案是「……因此……」：鞋子破了是原因，買新鞋是結果。' },
          { id: 'pt-yc-c2', full: '今天天氣很冷，因此我穿了厚外套。', img: 'pt-coat.png', sentence: '今天天氣很冷，＿＿我穿了厚外套。', options: ['……因此……', '……永遠……', '……竟然……'], clue: '提示：前面是原因，後面是結果。數數看有幾個空格。', explain: '答案是「……因此……」：天氣冷是原因，穿厚外套是結果。' },
          { id: 'pt-yc-c3', full: '小明每天認真複習，因此成績進步了。', img: 'pt-grades.png', sentence: '小明每天認真複習，＿＿成績進步了。', options: ['……因此……', '……永遠……', '……竟然……'], clue: '提示：前面是原因，後面是結果。數數看有幾個空格。', explain: '答案是「……因此……」：認真複習是原因，成績進步是結果。' }
        ],
        half: [
          { id: 'pt-yc-h1', front: '這條路正在施工，', clue: '提示：路在施工，會產生什麼結果？記得要說「因此」。', model: '因此車子要繞路走。' },
          { id: 'pt-yc-h2', front: '圖書館裡要保持安靜，', clue: '提示：要保持安靜，大家會怎麼做？記得要說「因此」。', model: '因此大家都小聲說話。' }
        ],
        whole: [
          { id: 'pt-yc-w1', clue: '提示：先說一件事情的原因，再用「因此」說出結果。', model: '妹妹不小心打破杯子，因此她向媽媽道歉。' }
        ] },
      { key: 'yushi', id: 'ys', title: '……於是……', img: 'yushi.png',
        meaning: '先說發生了什麼事，再用「於是」說接著做的事。',
        examples: ['肚子餓了，於是我去廚房找東西吃。'],
        match: [
          { id: 'pt-ys-m1', img: 'pt-dark.png', front: '天色暗了，', options: ['於是我打開電燈。', '於是我戴上太陽眼鏡。', '於是我去游泳。'], clue: '提示：天暗了，接著會做什麼？', explain: '答案是「於是我打開電燈」：天暗了，接著開燈。' },
          { id: 'pt-ys-m2', img: 'pt-thirsty.png', front: '跑完步好渴，', options: ['於是我喝了一大杯水。', '於是我穿上了厚外套。', '於是我躺下去睡覺。'], clue: '提示：口渴了，接著會做什麼？', explain: '答案是「於是我喝了一大杯水」：口渴了，接著喝水。' },
          { id: 'pt-ys-m3', img: 'pt-rain-umbrella.png', front: '突然下起雨來，', options: ['於是我撐開雨傘。', '於是我去晒衣服。', '於是我脫掉鞋子跑步。'], clue: '提示：下雨了，接著會做什麼？', explain: '答案是「於是我撐開雨傘」：下雨了，接著撐傘。' }
        ],
        conj: [
          { id: 'pt-ys-c1', full: '小狗一直叫，於是爸爸出去看看。', img: 'pt-dog-bark.png', sentence: '小狗一直叫，＿＿爸爸出去看看。', options: ['……於是……', '……永遠……', '……竟然……'], clue: '提示：先發生一件事，接著有人去做另一件事。數數看有幾個空格。', explain: '答案是「……於是……」：小狗叫了，接著爸爸出去看。' },
          { id: 'pt-ys-c2', full: '鉛筆斷了，於是我拿出削鉛筆機。', img: 'pt-sharpen.png', sentence: '鉛筆斷了，＿＿我拿出削鉛筆機。', options: ['……於是……', '……永遠……', '……竟然……'], clue: '提示：先發生一件事，接著有人去做另一件事。數數看有幾個空格。', explain: '答案是「……於是……」：鉛筆斷了，接著拿出削鉛筆機。' },
          { id: 'pt-ys-c3', full: '妹妹跌倒哭了，於是姊姊抱抱她。', img: 'pt-hug.png', sentence: '妹妹跌倒哭了，＿＿姊姊抱抱她。', options: ['……於是……', '……永遠……', '……竟然……'], clue: '提示：先發生一件事，接著有人去做另一件事。數數看有幾個空格。', explain: '答案是「……於是……」：妹妹哭了，接著姊姊抱抱她。' }
        ],
        half: [
          { id: 'pt-ys-h1', front: '玩具丟得滿地都是，', clue: '提示：玩具丟滿地，接著要做什麼？記得要說「於是」。', model: '於是我把它們收進箱子。' },
          { id: 'pt-ys-h2', front: '花盆裡的土乾乾的，', clue: '提示：土乾了，接著要做什麼？記得要說「於是」。', model: '於是我幫花澆水。' }
        ],
        whole: [
          { id: 'pt-ys-w1', clue: '提示：先說發生了什麼事，再用「於是」說接著做的事。', model: '房間太熱了，於是我打開電風扇。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'parallel', name: '排比', meaning: '用三個以上樣子很像的句子連著說，讀起來很有力量。', example: '課文用「懶得梳、懶得洗、懶得換」連著說，寫出他有多懶散。',
          show: { sentence: '春天來了，花兒開了，草兒綠了，鳥兒叫了。', mark: ['花兒開了', '草兒綠了', '鳥兒叫了'] },
          yesno: [
            { id: 'rh-pa-y1', sentence: '他早上跑步，中午游泳，晚上打球。', answer: true, mark: ['早上跑步', '中午游泳', '晚上打球'], clue: '提示：這句話有沒有三個樣子很像的句子連在一起？', explain: '是排比：三個「什麼時候＋做什麼」連著說。' },
            { id: 'rh-pa-y2', sentence: '他早上去跑步。', answer: false, clue: '提示：這句話有幾個樣子很像的句子？', explain: '不是排比：只有一句話，沒有三個樣子很像的句子。' }
          ],
          pick: [
            { id: 'rh-pa-p1', options: ['我喜歡畫畫，我喜歡唱歌，我喜歡跳舞。', '我喜歡畫畫和唱歌。'], mark: ['我喜歡畫畫', '我喜歡唱歌', '我喜歡跳舞'], clue: '提示：哪一句有三個樣子很像的句子連著說？', explain: '「我喜歡畫畫，我喜歡唱歌，我喜歡跳舞」是排比：三個「我喜歡……」連著說。' },
            { id: 'rh-pa-p2', options: ['書包髒了要洗，桌子亂了要擦，地板髒了要掃。', '書包髒了要洗。'], mark: ['書包髒了要洗', '桌子亂了要擦', '地板髒了要掃'], clue: '提示：哪一句一連說了三件樣子很像的事？', explain: '第一句是排比：三個「什麼怎麼了要做什麼」連著說。' },
            { id: 'rh-pa-p3', options: ['他跑得快，跳得高，游得遠。', '他跑得很快。', '他像一陣風。'], mark: ['跑得快', '跳得高', '游得遠'], clue: '提示：哪一句有三個樣子很像的短句？', explain: '「他跑得快，跳得高，游得遠」是排比：三個「做什麼得怎麼樣」連著說。' },
            { id: 'rh-pa-p4', options: ['風在吹，雨在下，雷在響。', '外面下雨了。', '雨下得很大。'], mark: ['風在吹', '雨在下', '雷在響'], clue: '提示：哪一句有三個樣子很像的短句連在一起？', explain: '「風在吹，雨在下，雷在響」是排比：三個「什麼在做什麼」連著說。' },
            { id: 'rh-pa-p5', options: ['看一看，聽一聽，想一想，答案就出來了。', '我想了很久。', '答案出來了。', '這題很簡單。'], mark: ['看一看', '聽一聽', '想一想'], clue: '提示：哪一句有三個樣子很像的詞連著說？', explain: '「看一看，聽一聽，想一想」是排比：三個「○一○」連著說。' },
            { id: 'rh-pa-p6', options: ['她的眼睛大大的，鼻子挺挺的，嘴巴小小的。', '她長得很漂亮。', '她的眼睛很大。', '她在照鏡子。'], mark: ['眼睛大大的', '鼻子挺挺的', '嘴巴小小的'], clue: '提示：哪一句一連說了三個樣子很像的句子？', explain: '第一句是排比：眼睛、鼻子、嘴巴，三個樣子很像的句子連著說。' }
          ] },
        { key: 'senses', name: '摹寫', meaning: '把看到、聽到、聞到、嘗到或摸到的感覺仔細寫出來。', example: '課文寫花的顏色雪白，又寫它散發一股清香，寫出看到和聞到的感覺。',
          show: { sentence: '剛烤好的麵包金黃金黃的，聞起來香噴噴。', mark: ['金黃金黃的', '香噴噴'] },
          yesno: [
            { id: 'rh-se-y1', sentence: '檸檬汁酸溜溜的，喝一口眼睛都瞇起來了。', answer: true, mark: ['酸溜溜的'], clue: '提示：這句話有沒有寫出嘗到的味道？', explain: '是摹寫：寫出嘗到的酸味。' },
            { id: 'rh-se-y2', sentence: '我喝了一杯檸檬汁。', answer: false, clue: '提示：這句話有沒有寫出看到、聽到、聞到或嘗到的感覺？', explain: '不是摹寫：只說喝了什麼，沒有寫出感覺。' }
          ],
          pick: [
            { id: 'rh-se-p1', options: ['小貓的毛摸起來軟綿綿的。', '我有一隻小貓。'], mark: ['軟綿綿的'], clue: '提示：哪一句寫出摸到的感覺？', explain: '「小貓的毛摸起來軟綿綿的」是摹寫：寫出摸到的感覺。' },
            { id: 'rh-se-p2', options: ['窗外傳來嘩啦嘩啦的雨聲。', '外面下雨了。'], mark: ['嘩啦嘩啦'], clue: '提示：哪一句寫出聽到的聲音？', explain: '「嘩啦嘩啦的雨聲」是摹寫：寫出聽到的聲音。' },
            { id: 'rh-se-p3', options: ['夕陽把天空染成一片橘紅色。', '太陽下山了。', '傍晚到了。'], mark: ['橘紅色'], clue: '提示：哪一句寫出看到的顏色？', explain: '「天空染成一片橘紅色」是摹寫：寫出看到的顏色。' },
            { id: 'rh-se-p4', options: ['桂花飄來一陣甜甜的香味。', '院子裡有桂花。', '桂花開了。'], mark: ['甜甜的香味'], clue: '提示：哪一句寫出聞到的味道？', explain: '「一陣甜甜的香味」是摹寫：寫出聞到的味道。' },
            { id: 'rh-se-p5', options: ['冰淇淋冰冰涼涼，吃起來甜滋滋。', '我買了冰淇淋。', '冰淇淋在冰箱裡。', '我喜歡冰淇淋。'], mark: ['冰冰涼涼', '甜滋滋'], clue: '提示：哪一句寫出摸到和嘗到的感覺？', explain: '「冰冰涼涼，吃起來甜滋滋」是摹寫：寫出摸到和嘗到的感覺。' },
            { id: 'rh-se-p6', options: ['垃圾堆發出一陣陣酸臭味。', '那裡有一堆垃圾。', '垃圾車來了。', '我去倒垃圾。'], mark: ['酸臭味'], clue: '提示：哪一句寫出聞到的味道？', explain: '「一陣陣酸臭味」是摹寫：寫出聞到的味道。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '我們一起讀書，一起遊戲，一起長大。', answer: '排比', clue: '提示：數數看，有幾個樣子很像的句子連在一起？', explain: '答案是「排比」：三個「一起……」連著說。' },
        { id: 'rh2', sentence: '老師說話很溫柔，做事很細心，教書很認真。', answer: '排比', clue: '提示：有幾個「做什麼很怎麼樣」連在一起？', explain: '答案是「排比」：三個樣子很像的句子連著說。' },
        { id: 'rh3', sentence: '熱騰騰的湯麵冒著白煙，聞起來好香。', answer: '摹寫', clue: '提示：這句話有沒有寫出看到和聞到的感覺？', explain: '答案是「摹寫」：寫出看到的白煙和聞到的香味。' },
        { id: 'rh4', sentence: '小溪的水嘩啦啦的流，摸起來冰冰的。', answer: '摹寫', clue: '提示：這句話有沒有寫出聽到和摸到的感覺？', explain: '答案是「摹寫」：寫出聽到的水聲和摸到的冰涼。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.S01 = d; }
})(this);

/* 六下（康軒）第 8 課〈如何張開追夢的翅膀〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['哥倫布、曾宇謙、稻垣篤子', '作者和阿嬤', '童軍團的朋友', '賣棉花糖的老人'], paras: [2, 4], why: '作者舉了三個追夢成功的人當例子。' },
      { id: 'wh-shi', key: '事', options: ['怎麼勇敢追夢', '怎麼做紅豆湯', '怎麼開船', '怎麼考第一名'], paras: [1, 5], why: '整篇在說，要用閱讀、興趣、堅持，張開追夢的翅膀。' },
      { id: 'wh-time', key: '時', options: ['從年少到老，都可以追夢', '只有過年', '只有晚上', '只有放暑假'], paras: [2, 4], why: '哥倫布年少就有夢想，稻垣篤子七十八歲還出書。' },
      { id: 'wh-di', key: '地', options: ['西班牙、美國、日本', '臺灣的菜園', '學校操場', '夜市'], paras: [2, 4], why: '哥倫布找西班牙國王幫忙，曾宇謙到美國求學，稻垣篤子在日本做羊羹。' },
      { id: 'wh-wu', key: '物', options: ['書、小提琴、紅豆羊羹', '戒指、辮子', '帳篷、睡袋', '蚵刀、排筏'], paras: [2, 4], why: '三個例子分別寫到書、小提琴和紅豆羊羹。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['作者說了哪三個追夢的方法？', '每個方法後面，各接了哪一個人的故事？'], why: '作者每說一個方法，就舉一個真實的人當例子，讓讀者相信這些方法真的有用。' },
      qj: { think: ['「動詞」是表示動作的詞，像跑、寫、做。', '夢想變成動作，是什麼意思？'], why: '夢想不能只是放在心裡想，要像動詞一樣真的動起來、去做，才會成真。' }
    },
    talkChoices: {
      k1: { good: ['我覺得閱讀最有幫助，因為我看了恐龍的書，才想當科學家。', '我覺得興趣最重要，因為我喜歡畫畫，所以每天畫也不覺得累。'], bad: ['追夢有三個好方法，分別是閱讀、興趣和堅持，課文裡都有寫。', '我最喜歡上體育課，因為可以跑來跑去，流很多汗很舒服。'], why: '題目要選一個方法、說為什麼。「課文裡都有寫」沒有選哪一個；「喜歡上體育課」沒有說到三個方法。' },
      k2: { good: ['我想當運動員，所以每天放學都去跑步。', '我想當作家，所以我每天寫一篇日記。'], bad: ['我想當歌手，希望有一天能站上大舞臺。', '我每天都會吃早餐，這樣上課才有精神。'], why: '題目要說夢想和會做的行動。「站上大舞臺」只有想，沒有行動；「吃早餐」沒有說夢想。' }
    },
    hanzi: [
      { id: 'h-瞻', combo: { layout: 'lr', parts: [['目', 'm', '眼睛'], ['詹', 's', '']] }, char: '瞻', zhuyin: 'ㄓㄢ', radical: '目', strokes: 18, words: ['瞻前顧後', '瞻仰'], say: '瞻，瞻仰的瞻', cloze: '＿仰', img: 'hesitate.png', options: ['瞻', '膽', '擔', '檐'], clue: '這個字的左邊是目字旁，右邊是「詹」。', explain: '答案是「瞻」；「膽」的左邊是月字旁，「擔」的左邊是提手旁，「檐」的左邊是木字旁。', parts: ['目', '詹'], story: '左邊是眼睛，右邊的「詹」念起來像這個字。抬起眼睛往前、往上看，就是「瞻」。', sentence: '大家排隊瞻仰偉人的銅像。', build: { layout: 'lr', show: ['？', '詹'], answer: '目', options: ['目', '月', '扌', '木'], clue: '想一想：往前看要用什麼？左邊放這個部首。' } },
      { id: 'h-愚', combo: { layout: 'tb', parts: [['禺', 's', ''], ['心', 'm', '心思']] }, char: '愚', zhuyin: 'ㄩˊ', radical: '心', strokes: 13, words: ['醫愚', '愚笨'], say: '愚，愚笨的愚', cloze: '＿笨', img: 'cure-silly.png', options: ['愚', '遇', '寓', '偶'], clue: '這個字的上面是「禺」，下面是心。', explain: '答案是「愚」；「遇」的外面是辵字旁，「寓」的上面是寶蓋頭，「偶」的左邊是人字旁。', parts: ['禺', '心'], story: '下面是心，上面的「禺」念起來像這個字。心思不靈活、想不清楚，就是「愚笨」。', sentence: '故事裡的老虎很愚笨，被狐狸騙了。', build: { layout: 'tb', show: ['禺', '？'], answer: '心', options: ['心', '辶', '宀', '亻'], clue: '想一想：聰不聰明和什麼有關？下面放這個部首。' } },
      { id: 'h-汲', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['及', 's', '']] }, char: '汲', zhuyin: 'ㄐㄧˊ', radical: '水', strokes: 7, words: ['汲取', '汲水'], say: '汲，汲水的汲', cloze: '＿水', img: 'absorb.png', options: ['汲', '吸', '級', '極'], clue: '這個字的左邊是三點水，右邊是「及」。', explain: '答案是「汲」；「吸」的左邊是口字旁，「級」的左邊是糸字旁，「極」的左邊是木字旁。', parts: ['氵', '及'], story: '左邊是水，右邊的「及」念起來像這個字。從井裡把水打上來，就是「汲水」。', sentence: '古時候的人用木桶從井裡汲水。', build: { layout: 'lr', show: ['？', '及'], answer: '氵', options: ['氵', '口', '糸', '木'], clue: '想一想：從井裡打上來的是什麼？左邊放這個部首。' } },
      { id: 'h-庶', combo: { type: '形聲字', pict: '外面是「广」，像一間大房子，裡面有很多人在生火煮飯。人多、東西多，就是這個字。' }, char: '庶', zhuyin: 'ㄕㄨˋ', radical: '广', strokes: 11, words: ['富庶', '庶民'], say: '庶，庶民的庶', cloze: '＿民', img: 'rich-land.png', options: ['庶', '度', '席', '蔗'], clue: '這個字的外面是「广」，下面有四點。', explain: '答案是「庶」；「度」的下面是「又」，「席」的下面是「巾」，「蔗」的上面是草字頭。', parts: ['广', '廿', '灬'], story: '房子裡有很多人，下面燒著火煮飯。人口多、生活好，就是「富庶」。', sentence: '古代的皇帝也要關心庶民的生活。' },
      { id: 'h-鍥', combo: { layout: 'lr', parts: [['金', 'm', '金屬'], ['契', 's', '']] }, char: '鍥', zhuyin: 'ㄑㄧㄝˋ', radical: '金', strokes: 17, words: ['鍥而不捨', '鍥刻'], say: '鍥，鍥而不捨的鍥', cloze: '＿刻', img: 'never-give-up.png', options: ['鍥', '契', '楔', '潔'], clue: '這個字的左邊是金字旁，右邊是「契」。', explain: '答案是「鍥」；「契」的左邊沒有東西，「楔」的左邊是木字旁，「潔」的左邊是三點水。', parts: ['金', '契'], story: '左邊是金屬，右邊的「契」念起來像這個字。用金屬刀一刀一刀刻下去，就是「鍥」。', sentence: '工匠拿刀在木板上鍥刻花紋。', build: { layout: 'lr', show: ['？', '契'], answer: '金', options: ['金', '木', '氵', '石'], clue: '想一想：刻東西的刀是用什麼做的？左邊放這個部首。' } },
      { id: 'h-垮', combo: { layout: 'lr', parts: [['土', 'm', '土'], ['夸', 's', '']] }, char: '垮', zhuyin: 'ㄎㄨㄚˇ', radical: '土', strokes: 9, words: ['擊垮', '垮掉'], say: '垮，垮掉的垮', cloze: '＿掉', img: 'knock-down.png', options: ['垮', '跨', '誇', '胯'], clue: '這個字的左邊是土字旁，右邊是「夸」。', explain: '答案是「垮」；「跨」的左邊是足字旁，「誇」的左邊是言字旁，「胯」的左邊是月字旁。', parts: ['土', '夸'], story: '左邊是土，右邊的「夸」念起來有點像這個字。土牆倒下來，就是「垮」。', sentence: '大雨過後，那面老牆垮掉了。', build: { layout: 'lr', show: ['？', '夸'], answer: '土', options: ['土', '𧾷', '言', '月'], clue: '想一想：牆是用什麼蓋的？左邊放這個部首。' } },
      { id: 'h-嶄', combo: { layout: 'tb', parts: [['山', 'm', '山'], ['斬', 's', '']] }, char: '嶄', zhuyin: 'ㄓㄢˇ', radical: '山', strokes: 14, words: ['嶄新', '嶄露頭角'], say: '嶄，嶄新的嶄', cloze: '＿露頭角', img: 'brand-new.png', options: ['嶄', '斬', '暫', '漸'], clue: '這個字的上面是山，下面是「斬」。', explain: '答案是「嶄」；「斬」的上面沒有山，「暫」的下面是「日」，「漸」的左邊是三點水。', parts: ['山', '斬'], story: '上面是山，下面的「斬」念起來像這個字。山峰高高的突出來，很顯眼，就是「嶄」。', sentence: '他在歌唱比賽中嶄露頭角。', build: { layout: 'tb', show: ['？', '斬'], answer: '山', options: ['山', '日', '氵', '艹'], clue: '想一想：高高突出來的是什麼？上面放這個部首。' } },
      { id: 'h-輩', combo: { layout: 'tb', parts: [['非', 's', ''], ['車', 'm', '車子']] }, char: '輩', zhuyin: 'ㄅㄟˋ', radical: '車', strokes: 15, words: ['一輩子', '長輩'], say: '輩，長輩的輩', cloze: '長＿', img: 'lifetime.png', options: ['輩', '悲', '排', '靠'], clue: '這個字的上面是「非」，下面是「車」。', explain: '答案是「輩」；「悲」的下面是心，「排」的左邊是提手旁，「靠」的上面是「告」。', parts: ['非', '車'], story: '下面是車，上面的「非」念起來有點像這個字。古時候車子一排一排的，後來指家族裡一代一代的人。', sentence: '見到長輩要有禮貌的打招呼。', build: { layout: 'tb', show: ['非', '？'], answer: '車', options: ['車', '心', '口', '扌'], clue: '想一想：古時候一排一排停著的是什麼？下面放這個部首。' } },
      { id: 'h-赴', combo: { type: '形聲字', pict: '左邊是「走」，右邊是「卜」。快步走去，就是這個字。' }, char: '赴', zhuyin: 'ㄈㄨˋ', radical: '走', strokes: 9, words: ['全力以赴', '赴約'], say: '赴，赴約的赴', cloze: '＿約', img: 'all-out.png', options: ['赴', '趴', '朴', '計'], clue: '這個字的左下是「走」，右邊是「卜」。', explain: '答案是「赴」；「趴」的左邊是足字旁，「朴」的左邊是木字旁，「計」的左邊是言字旁。', parts: ['走', '卜'], story: '左邊是走，右邊的「卜」念起來有點像這個字。快步走去一個地方，就是「赴」。', sentence: '他準時赴約，一分鐘也沒遲到。' },
      { id: 'h-構', combo: { layout: 'lr', parts: [['木', 'm', '木頭'], ['冓', 's', '']] }, char: '構', zhuyin: 'ㄍㄡˋ', radical: '木', strokes: 14, words: ['構築', '結構'], say: '構，結構的構', cloze: '結＿', img: 'build-up.png', options: ['構', '購', '溝', '講'], clue: '這個字的左邊是木字旁，右邊是「冓」。', explain: '答案是「構」；「購」的左邊是貝字旁，「溝」的左邊是三點水，「講」的左邊是言字旁。', parts: ['木', '冓'], story: '左邊是木頭，右邊的「冓」像木頭交叉疊起來。把木頭一根根架起來蓋房子，就是「構」。', sentence: '這座橋的結構很堅固。', build: { layout: 'lr', show: ['？', '冓'], answer: '木', options: ['木', '貝', '氵', '言'], clue: '想一想：古時候蓋房子的架子用什麼做？左邊放這個部首。' } },
      { id: 'h-諺', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['彥', 's', '']] }, char: '諺', zhuyin: 'ㄧㄢˋ', radical: '言', strokes: 16, words: ['諺語', '俗諺'], say: '諺，俗諺的諺', cloze: '俗＿', img: 'proverb.png', options: ['諺', '顏', '產', '彥'], clue: '這個字的左邊是言字旁，右邊是「彥」。', explain: '答案是「諺」；「顏」的右邊是「頁」，「產」的下面是「生」，「彥」的左邊沒有東西。', parts: ['言', '彥'], story: '左邊是說話，右邊的「彥」念起來像這個字。大家口耳相傳、很有道理的話，就是「諺」。', sentence: '老人家常把俗諺掛在嘴邊。', build: { layout: 'lr', show: ['？', '彥'], answer: '言', options: ['言', '頁', '生', '口'], clue: '想一想：口耳相傳的話和說話有關，左邊放這個部首。' } },
      { id: 'h-羹', combo: { type: '會意字', pict: '上面是「羔」，小羊；下面是「美」。小羊肉煮成的美味湯，就是這個字。' }, char: '羹', zhuyin: 'ㄍㄥ', radical: '羊', strokes: 19, words: ['羊羹', '羹湯'], say: '羹，羹湯的羹', cloze: '＿湯', img: 'yokan.png', options: ['羹', '羔', '美', '義'], clue: '這個字的上面是「羔」，下面是「美」。', explain: '答案是「羹」；「羔」的下面是四點，「美」的上面沒有羔，「義」的下面是「我」。', parts: ['羔', '美'], story: '小羊肉煮成又香又美味的湯，就是「羹」。', sentence: '媽媽煮了一鍋熱呼呼的羹湯。' },
      { id: 'h-坪', combo: { layout: 'lr', parts: [['土', 'm', '土地'], ['平', 's', '']] }, char: '坪', zhuyin: 'ㄆㄧㄥˊ', radical: '土', strokes: 8, words: ['一坪', '草坪'], say: '坪，草坪的坪', cloze: '草＿', img: 'ping.png', options: ['坪', '評', '萍', '秤'], clue: '這個字的左邊是土字旁，右邊是「平」。', explain: '答案是「坪」；「評」的左邊是言字旁，「萍」的上面是草字頭，「秤」的左邊是禾字旁。', parts: ['土', '平'], story: '左邊是土，右邊是「平」，也念起來像這個字。平平的一片土地，就是「坪」。', sentence: '小朋友在草坪上踢球。', build: { layout: 'lr', show: ['？', '平'], answer: '土', options: ['土', '言', '艹', '禾'], clue: '想一想：平平的一片是什麼？左邊放這個部首。' } },
      { id: 'h-貫', combo: { layout: 'tb', parts: [['毌', 's', ''], ['貝', 'm', '錢幣']] }, char: '貫', zhuyin: 'ㄍㄨㄢˋ', radical: '貝', strokes: 11, words: ['全神貫注', '貫穿'], say: '貫，貫穿的貫', cloze: '＿穿', img: 'focus.png', options: ['貫', '慣', '實', '責'], clue: '這個字的上面像一根繩子穿過去，下面是「貝」。', explain: '答案是「貫」；「慣」的左邊是豎心旁，「實」的上面是寶蓋頭，「責」的上面是「主」的變形。', parts: ['毌', '貝'], story: '古時候的錢叫貝，用繩子把錢一個個串起來，就是「貫」。一路穿過去，就是「貫穿」。', sentence: '這條隧道貫穿了整座山。', build: { layout: 'tb', show: ['毌', '？'], answer: '貝', options: ['貝', '心', '宀', '目'], clue: '想一想：古時候用繩子串起來的錢是什麼？下面放這個部首。' } },
      { id: 'h-拓', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['石', 's', '']] }, char: '拓', zhuyin: 'ㄊㄨㄛˋ', radical: '手', strokes: 8, words: ['拓展', '開拓'], say: '拓，開拓的拓', cloze: '開＿', img: 'expand.png', options: ['拓', '石', '碩', '托'], clue: '這個字的左邊是提手旁，右邊是「石」。', explain: '答案是「拓」；「石」的左邊沒有東西，「碩」的右邊是「頁」，「托」的右邊是「乇」。', parts: ['扌', '石'], story: '左邊是手，右邊是石頭。用手把石頭搬開，開出一條新的路，就是「開拓」。', sentence: '先民辛苦開拓這片荒地。', build: { layout: 'lr', show: ['？', '石'], answer: '扌', options: ['扌', '氵', '木', '口'], clue: '想一想：搬開石頭要用什麼？左邊放這個部首。' } }
    ],
    vocab: [
      { id: 'v-瞻前顧後', cloze: true, clozeOptions: ['瞻前顧後', '勇往直前', '一馬當先', '說做就做'], word: '瞻前顧後', meaning: '想得太多、太過小心，遲遲不敢行動。', example: '他做事總是＿＿＿＿，一直下不了決定。', img: 'hesitate.png', options: ['瞻前顧後', '惋惜', '鍥而不捨', '諺語'] },
      { id: 'v-惋惜', cloze: true, clozeOptions: ['惋惜', '開心', '驕傲', '興奮'], word: '惋惜', meaning: '覺得很遺憾、心裡難過。', example: '球隊只差一分就贏了，真令人＿＿。', img: 'pity.png', options: ['惋惜', '醫愚', '擊垮', '羊羹'] },
      { id: 'v-醫愚', cloze: true, clozeOptions: ['醫愚', '生病', '變笨', '打架'], word: '醫愚', meaning: '治好不聰明、不懂事的毛病。', example: '多讀好書可以＿＿，讓人更明白道理。', img: 'cure-silly.png', options: ['醫愚', '汲取', '嶄新', '一坪'] },
      { id: 'v-汲取', cloze: true, clozeOptions: ['汲取', '丟掉', '吐出', '倒掉'], word: '汲取', meaning: '吸收、拿進來。', example: '小樹從泥土裡＿＿養分。', img: 'absorb.png', options: ['汲取', '視野', '一輩子', '全神貫注'] },
      { id: 'v-視野', cloze: true, clozeOptions: ['視野', '鞋子', '書包', '聲音'], word: '視野', meaning: '眼睛看到的範圍，也指見識。', example: '爬到山頂，＿＿變得好開闊。', img: 'view.png', options: ['視野', '富庶', '全力以赴', '拓展'] },
      { id: 'v-富庶', cloze: true, clozeOptions: ['富庶', '貧窮', '荒涼', '破舊'], word: '富庶', meaning: '東西很多，人們生活很好。', example: '這個小鎮物產豐富，十分＿＿。', img: 'rich-land.png', options: ['富庶', '嚮往', '構築', '奔馳'] },
      { id: 'v-嚮往', cloze: true, clozeOptions: ['嚮往', '害怕', '討厭', '後悔'], word: '嚮往', meaning: '很想要、很希望到達。', example: '我很＿＿到北極看極光。', img: 'longing.png', options: ['嚮往', '鍥而不捨', '諺語', '付諸行動'] },
      { id: 'v-鍥而不捨', cloze: true, clozeOptions: ['鍥而不捨', '半途而廢', '三心二意', '虎頭蛇尾'], word: '鍥而不捨', meaning: '一直努力下去，絕對沒有半途停止。', example: '靠著＿＿＿＿的精神，他終於學會了游泳。', img: 'never-give-up.png', options: ['鍥而不捨', '擊垮', '羊羹', '瞻前顧後'] },
      { id: 'v-擊垮', cloze: true, clozeOptions: ['擊垮', '幫助', '鼓勵', '保護'], word: '擊垮', meaning: '打敗、打倒。', example: '再大的困難也沒有＿＿他。', img: 'knock-down.png', options: ['擊垮', '嶄新', '一坪', '惋惜'] },
      { id: 'v-嶄新', cloze: true, clozeOptions: ['嶄新', '破舊', '老舊', '髒髒'], word: '嶄新', meaning: '剛出現、和以前完全不同的。', example: '新學期，我換了一個＿＿的書包。', img: 'brand-new.png', options: ['嶄新', '一輩子', '全神貫注', '醫愚'] },
      { id: 'v-一輩子', cloze: true, clozeOptions: ['一輩子', '一下子', '一會兒', '一小時'], word: '一輩子', meaning: '人活著的全部時間。', example: '爺爺＿＿＿都住在這個小村子。', img: 'lifetime.png', options: ['一輩子', '全力以赴', '拓展', '汲取'] },
      { id: 'v-全力以赴', cloze: true, clozeOptions: ['全力以赴', '馬馬虎虎', '隨隨便便', '偷懶休息'], word: '全力以赴', meaning: '用盡所有本事去做。', example: '比賽時，每個選手都＿＿＿＿。', img: 'all-out.png', options: ['全力以赴', '構築', '奔馳', '視野'] },
      { id: 'v-構築', cloze: true, clozeOptions: ['構築', '拆掉', '推倒', '弄壞'], word: '構築', meaning: '建造、一點一點建立起來。', example: '小鳥用樹枝＿＿自己的家。', img: 'build-up.png', options: ['構築', '諺語', '付諸行動', '富庶'] },
      { id: 'v-諺語', cloze: true, clozeOptions: ['諺語', '歌曲', '謎語', '笑話'], word: '諺語', meaning: '大家流傳、有道理的俗話。', example: '「早起的鳥兒有蟲吃」是一句＿＿。', img: 'proverb.png', options: ['諺語', '羊羹', '瞻前顧後', '嚮往'] },
      { id: 'v-羊羹', cloze: true, clozeOptions: ['羊羹', '拉麵', '壽司', '餅乾'], word: '羊羹', meaning: '用紅豆和糖煮成、軟軟的日本甜點。', example: '阿姨從日本帶回一盒＿＿。', img: 'yokan.png', options: ['羊羹', '一坪', '惋惜', '鍥而不捨'] },
      { id: 'v-一坪', cloze: true, clozeOptions: ['一坪', '一公斤', '一小時', '一公升'], word: '一坪', meaning: '計算土地大小的單位，大約兩張榻榻米。', example: '這間小書房只有＿＿大。', img: 'ping.png', options: ['一坪', '全神貫注', '醫愚', '擊垮'] },
      { id: 'v-全神貫注', cloze: true, clozeOptions: ['全神貫注', '東張西望', '心不在焉', '漫不經心'], word: '全神貫注', meaning: '非常專心。', example: '他＿＿＿＿的拼著拼圖。', img: 'focus.png', options: ['全神貫注', '拓展', '汲取', '嶄新'] },
      { id: 'v-拓展', cloze: true, clozeOptions: ['拓展', '縮小', '關上', '減少'], word: '拓展', meaning: '向外擴大、增加。', example: '多交朋友可以＿＿生活圈。', img: 'expand.png', options: ['拓展', '奔馳', '視野', '一輩子'] },
      { id: 'v-奔馳', cloze: true, clozeOptions: ['奔馳', '睡覺', '吃草', '停下'], word: '奔馳', meaning: '很快的跑。', example: '駿馬在草原上＿＿。', img: 'gallop.png', options: ['奔馳', '付諸行動', '富庶', '全力以赴'] },
      { id: 'v-付諸行動', cloze: true, clozeOptions: ['付諸行動', '只說不做', '放在心裡', '忘得一乾二淨'], word: '付諸行動', meaning: '真的開始去做。', example: '想好了計畫，就要＿＿＿＿。', img: 'take-action.png', options: ['付諸行動', '瞻前顧後', '嚮往', '構築'] }
    ],
    charwords: [
      { id: 'cw-瞻', char: '瞻', img: 'cw-statue.png', charMeaning: '往前、往上看。', word: '瞻仰', meaning: '恭敬的抬頭看。', example: '大家排隊＿＿偉人的銅像。', options: ['瞻仰', '愚笨', '垮掉', '俗諺'] },
      { id: 'cw-愚', char: '愚', img: 'cw-silly-tiger.png', charMeaning: '笨、不聰明。', word: '愚笨', meaning: '不聰明、反應慢。', example: '故事裡的老虎很＿＿，被狐狸騙了。', options: ['愚笨', '汲水', '嶄露頭角', '羹湯'] },
      { id: 'cw-汲', char: '汲', img: 'cw-well-water.png', charMeaning: '從下面打上來。', word: '汲水', meaning: '從井裡把水打上來。', example: '古時候的人用木桶從井裡＿＿。', options: ['汲水', '庶民', '長輩', '草坪'] },
      { id: 'cw-庶', char: '庶', img: 'cw-common-people.png', charMeaning: '一般的人。', word: '庶民', meaning: '一般的老百姓。', example: '古代的皇帝也要關心＿＿的生活。', options: ['庶民', '鍥刻', '赴約', '貫穿'] },
      { id: 'cw-鍥', char: '鍥', img: 'cw-carving.png', charMeaning: '用刀刻。', word: '鍥刻', meaning: '用刀子刻上去。', example: '工匠拿刀在木板上＿＿花紋。', options: ['鍥刻', '垮掉', '結構', '開拓'] },
      { id: 'cw-垮', char: '垮', img: 'cw-fallen-wall.png', charMeaning: '倒下來。', word: '垮掉', meaning: '倒塌、壞掉。', example: '大雨過後，那面老牆＿＿了。', options: ['垮掉', '嶄露頭角', '俗諺', '瞻仰'] },
      { id: 'cw-嶄', char: '嶄', img: 'cw-singing-star.png', charMeaning: '突出、顯眼。', word: '嶄露頭角', meaning: '第一次表現出很厲害的本事。', example: '他在歌唱比賽中＿＿＿＿。', options: ['嶄露頭角', '長輩', '羹湯', '愚笨'] },
      { id: 'cw-輩', char: '輩', img: 'cw-greet-elders.png', charMeaning: '家族裡的一代人。', word: '長輩', meaning: '年紀比較大、輩分比較高的人。', example: '見到＿＿要有禮貌的打招呼。', options: ['長輩', '赴約', '草坪', '汲水'] },
      { id: 'cw-赴', char: '赴', img: 'cw-on-time.png', charMeaning: '前往。', word: '赴約', meaning: '依照約定前往。', example: '他準時＿＿，一分鐘也沒遲到。', options: ['赴約', '結構', '貫穿', '庶民'] },
      { id: 'cw-構', char: '構', img: 'cw-strong-bridge.png', charMeaning: '架起來、組成。', word: '結構', meaning: '東西各部分怎麼組合在一起。', example: '這座橋的＿＿很堅固。', options: ['結構', '俗諺', '開拓', '鍥刻'] },
      { id: 'cw-諺', char: '諺', img: 'cw-grandpa-saying.png', charMeaning: '流傳的話。', word: '俗諺', meaning: '民間流傳的俗話。', example: '老人家常把＿＿掛在嘴邊。', options: ['俗諺', '羹湯', '瞻仰', '垮掉'] },
      { id: 'cw-羹', char: '羹', img: 'cw-thick-soup.png', charMeaning: '濃濃的湯。', word: '羹湯', meaning: '濃稠的湯。', example: '媽媽煮了一鍋熱呼呼的＿＿。', options: ['羹湯', '草坪', '愚笨', '嶄露頭角'] },
      { id: 'cw-坪', char: '坪', img: 'cw-lawn.png', charMeaning: '平平的土地。', word: '草坪', meaning: '長滿草的平地。', example: '小朋友在＿＿上踢球。', options: ['草坪', '貫穿', '汲水', '長輩'] },
      { id: 'cw-貫', char: '貫', img: 'cw-tunnel.png', charMeaning: '穿過去。', word: '貫穿', meaning: '從這一頭穿到那一頭。', example: '這條隧道＿＿了整座山。', options: ['貫穿', '開拓', '庶民', '赴約'] },
      { id: 'cw-拓', char: '拓', img: 'cw-new-road.png', charMeaning: '開發、擴大。', word: '開拓', meaning: '開發新的地方或事物。', example: '先民辛苦＿＿這片荒地。', options: ['開拓', '瞻仰', '鍥刻', '結構'] }
    ],
    idioms: [
      { id: 'i-愚公移山', situationImg: 'id-move-mountain.png',
        anim: {
          fix: { a: { n: ['👩', 89, 62, 13] }, s: { 3: [['in', 'n'], ['bob', 'n'], ['jump', 'old'], ['out', 'rock']] } },
          bg: 'farm', a: { old: ['👴', 30, 62, 14], rock: ['🪨', 70, 60, 16], kid: ['👦', 45, 70, 11] },
          s: [['老爺爺家門前有兩座大山擋路。', [['in', 'old'], ['pop', 'rock']]],
            ['他和孩子每天一籃一籃的搬土石。', [['in', 'kid'], ['shake', 'rock']]],
            ['大家都笑他，他還是天天搬，從不放棄。', [['jump', 'old'], ['out', 'rock']]]] },
        idiom: '愚公移山', char: '愚', meaning: '比喻做事有恆心，不怕困難，一直努力下去。', example: '學鋼琴要有愚公移山的精神，天天練習。', situation: '老爺爺家門前有大山擋路，他帶著孩子天天搬土石，被笑也不放棄。',
        fill: { options: ['他用＿＿＿＿的精神，每天背十個英文單字。', '他練了一天就說好難，馬上放棄，一點也沒有＿＿＿＿的精神。'], clue: '提示：哪一句是說有恆心、一直努力？', explain: '第一句用得對：每天都努力背單字。第二句一天就放棄，正好相反。' } },
      { id: 'i-人才輩出', situationImg: 'id-many-talents.png',
        anim: { bg: 'school', a: { a: ['🧑‍🎨', 20, 62, 12], b: ['🧑‍🔬', 45, 62, 12], c: ['🧑‍🎤', 70, 62, 12], star: ['🏆', 85, 35, 11] },
          s: [['這所學校有很會畫畫的學生。', [['in', 'a']]],
            ['也有很會做實驗、很會唱歌的學生。', [['in', 'b'], ['in', 'c']]],
            ['每年都有人得獎，厲害的人一個接一個。', [['pop', 'star'], ['jump', 'a'], ['jump', 'c']]]] },
        idiom: '人才輩出', char: '輩', meaning: '有本事的人一個接一個出現。', example: '我們學校人才輩出，每年都有同學得獎。', situation: '學校裡有會畫畫、會做實驗、會唱歌的學生，每年都有人得獎。',
        fill: { options: ['這個小鎮＿＿＿＿，出了好多位科學家。', '這支球隊只有一個人會打球，說不上＿＿＿＿。'], clue: '提示：哪一句是說厲害的人很多？', explain: '第一句用得對：出了好多位科學家。第二句只有一個人會打球，正好相反。' } },
      { id: 'i-融會貫通', situationImg: 'id-understand-all.png',
        anim: { bg: 'desk', a: { kid: ['🧒', 30, 62, 14], book: ['📚', 55, 62, 12], idea: ['💡', 30, 35, 11] },
          s: [['小明把好幾本書都讀了。', [['in', 'kid'], ['pop', 'book']]],
            ['他把書裡的道理放在一起想。', [['wig', 'book']]],
            ['終於全部想通，還能自己解出新題目。', [['pop', 'idea'], ['jump', 'kid']]]] },
        idiom: '融會貫通', char: '貫', meaning: '把學到的知識合在一起，全部弄懂、想通。', example: '他把數學道理融會貫通，再難的題目也會做。', situation: '小明讀了好幾本書，把道理放在一起想，終於全部想通，還能自己解新題目。',
        fill: { options: ['她把學過的方法＿＿＿＿，很快就解出難題。', '他只背答案，題目一換就不會，根本沒有＿＿＿＿。'], clue: '提示：哪一句是說全部弄懂、想通了？', explain: '第一句用得對：她把方法都弄懂了。第二句只背答案，正好相反。' } },
      { id: 'i-吃閉門羹', situationImg: 'id-closed-door.png',
        anim: { bg: 'home', a: { kid: ['🧒', 30, 62, 14], door: ['🚪', 70, 58, 16], cake: ['🎂', 45, 52, 10] },
          s: [['小明拿著蛋糕去找朋友。', [['in', 'kid'], ['pop', 'cake']]],
            ['他按了好久的門鈴。', [['mv', 'kid', 55, 62], ['shake', 'door']]],
            ['可是門一直沒開，他只好回家。', [['mv', 'kid', 20, 62], ['bow', 'kid']]]] },
        idiom: '吃閉門羹', char: '羹', meaning: '去找人，卻被拒絕或沒人開門。', example: '他去找老闆談事情，卻吃閉門羹。', situation: '小明拿著蛋糕去找朋友，按了好久門鈴都沒人開門，只好回家。',
        fill: { options: ['我們去書店，沒想到今天休息，只好＿＿＿＿。', '朋友熱情的開門請我進去，我沒有＿＿＿＿。'], clue: '提示：哪一句是說去找人卻進不去？', explain: '第一句用得對：書店沒開，進不去。第二句朋友開門請我進去，正好相反。' } },
      { id: 'i-高瞻遠矚', situationImg: 'id-look-far.png',
        anim: {
          fix: { a: { st: ['⛈️', 84, 18, 14] }, s: { 3: [['in', 'st'], ['mv', 'ship', [60, 60, 1200]], ['jump', 'kid']] } },
          bg: 'sky', a: { kid: ['🧑', 30, 65, 14], scope: ['🔭', 45, 55, 11], ship: ['⛵', 80, 60, 11] },
          s: [['船長站在高高的地方。', [['in', 'kid']]],
            ['他拿著望遠鏡看向很遠的海面。', [['pop', 'scope'], ['pop', 'ship']]],
            ['他早早發現暴風雨，帶大家避開。', [['mv', 'ship', 60, 60], ['jump', 'kid']]]] },
        idiom: '高瞻遠矚', char: '瞻', meaning: '站得高、看得遠，比喻很有遠見。', example: '校長高瞻遠矚，很早就幫學校種了許多樹。', situation: '船長站在高處用望遠鏡看遠方，早早發現暴風雨，帶大家避開。',
        fill: { options: ['爺爺＿＿＿＿，年輕時就開始存錢準備退休。', '他只想今天要玩什麼，從不想以後，一點也不＿＿＿＿。'], clue: '提示：哪一句是說很有遠見？', explain: '第一句用得對：爺爺很早就為以後準備。第二句只想今天，正好相反。' } },
      { id: 'i-汲汲營營', situationImg: 'id-busy-busy.png',
        anim: {
          fix: { at: { money: [72, 60] } },
          bg: 'room', a: { man: ['🧑‍💼', 35, 62, 14], money: ['💰', 60, 50, 11], clock: ['⏰', 75, 30, 11] },
          s: [['叔叔每天一大早就出門工作。', [['in', 'man'], ['pop', 'clock']]],
            ['他一直想著要賺更多錢。', [['pop', 'money'], ['mv', 'man', 55, 62]]],
            ['忙到連陪家人的時間都沒有。', [['shake', 'man'], ['shake', 'clock']]]] },
        idiom: '汲汲營營', char: '汲', meaning: '急著追求名聲或金錢，忙個不停。', example: '他每天汲汲營營，忘了停下來看看身邊的家人。', situation: '叔叔每天一大早出門工作，一直想著賺更多錢，忙到沒有時間陪家人。',
        fill: { options: ['他一心只想賺錢，每天＿＿＿＿，好久沒休息。', '奶奶退休後種花散步，生活悠閒，不再＿＿＿＿。'], clue: '提示：哪一句是說急著追求名利、忙個不停？', explain: '第一句用得對：一心只想賺錢。第二句奶奶生活悠閒，正好相反。' } }
    ],
    fix: [
      { id: 'fx-瞻', char: '瞻', wrong: '膽', sentence: '我們到紀念館瞻仰英雄的照片。', options: ['瞻', '膽', '擔'], clue: '這裡是說恭敬的抬頭看，想一想，哪一個字的左邊是目字旁？', explain: '要改成「瞻」。恭敬的看是「瞻仰」；「膽」是膽小的膽。' },
      { id: 'fx-愚', char: '愚', wrong: '遇', sentence: '不聽勸告是很愚蠢的事。', options: ['愚', '遇', '偶'], clue: '這裡是說不聰明，想一想，哪一個字的下面是心？', explain: '要改成「愚」。不聰明是「愚蠢」；「遇」是遇到的遇。' },
      { id: 'fx-汲', char: '汲', wrong: '吸', sentence: '他從書中汲取許多知識。', options: ['汲', '吸', '級'], clue: '這裡是說從裡面拿出來吸收，想一想，哪一個字的左邊是三點水？', explain: '要改成「汲」。吸收知識是「汲取」；「吸」是呼吸的吸。' },
      { id: 'fx-庶', char: '庶', wrong: '度', sentence: '這片平原物產豐富，十分富庶。', options: ['庶', '度', '席'], clue: '這裡是說人多東西多，想一想，哪一個字的下面有四點？', explain: '要改成「庶」。東西多、生活好是「富庶」；「度」是溫度的度。' },
      { id: 'fx-鍥', char: '鍥', wrong: '契', sentence: '她鍥而不捨的練習，終於成功了。', options: ['鍥', '契', '潔'], clue: '這裡是說一直努力不停，想一想，哪一個字的左邊是金字旁？', explain: '要改成「鍥」。一直努力不放棄是「鍥而不捨」；「契」是默契的契。' },
      { id: 'fx-垮', char: '垮', wrong: '跨', sentence: '颱風把路邊的小棚子吹垮了。', options: ['垮', '跨', '誇'], clue: '這裡是說倒下來，想一想，哪一個字的左邊是土字旁？', explain: '要改成「垮」。倒下來是「垮」；「跨」是跨過的跨。' },
      { id: 'fx-嶄', char: '嶄', wrong: '斬', sentence: '爸爸買了一輛嶄新的腳踏車。', options: ['嶄', '斬', '暫'], clue: '這裡是說全新的，想一想，哪一個字的上面是山？', explain: '要改成「嶄」。全新的是「嶄新」；「斬」是斬斷的斬。' },
      { id: 'fx-輩', char: '輩', wrong: '悲', sentence: '他是我的學長，比我高一輩。', options: ['輩', '悲', '排'], clue: '這裡是說一代人，想一想，哪一個字的下面是「車」？', explain: '要改成「輩」。一代人是「輩」；「悲」是悲傷的悲。' },
      { id: 'fx-赴', char: '赴', wrong: '趴', sentence: '消防員趕赴火災現場。', options: ['赴', '趴', '計'], clue: '這裡是說趕去，想一想，哪一個字的右邊是「卜」？', explain: '要改成「赴」。趕去是「趕赴」；「趴」是趴下的趴。' },
      { id: 'fx-構', char: '構', wrong: '購', sentence: '這座城堡是用積木構成的。', options: ['構', '購', '溝'], clue: '這裡是說組合起來，想一想，哪一個字的左邊是木字旁？', explain: '要改成「構」。組合起來是「構成」；「購」是購物的購。' },
      { id: 'fx-諺', char: '諺', wrong: '顏', sentence: '這句諺語告訴我們要早起。', options: ['諺', '顏', '產'], clue: '這裡是說流傳的俗話，想一想，哪一個字的左邊是言字旁？', explain: '要改成「諺」。流傳的俗話是「諺語」；「顏」是顏色的顏。' },
      { id: 'fx-羹', char: '羹', wrong: '羔', sentence: '夜市裡的魷魚羹好好吃。', options: ['羹', '羔', '美'], clue: '這裡是說濃濃的湯，想一想，哪一個字的下面是「美」？', explain: '要改成「羹」。濃濃的湯是「羹」；「羔」是羊羔的羔。' },
      { id: 'fx-坪', char: '坪', wrong: '評', sentence: '這間教室大約有二十坪。', options: ['坪', '評', '萍'], clue: '這裡是說土地大小的單位，想一想，哪一個字的左邊是土字旁？', explain: '要改成「坪」。土地大小的單位是「坪」；「評」是評分的評。' },
      { id: 'fx-貫', char: '貫', wrong: '慣', sentence: '上課時，她全神貫注的聽講。', options: ['貫', '慣', '實'], clue: '這裡是說精神集中在一起，想一想，哪一個字的下面是「貝」？', explain: '要改成「貫」。非常專心是「全神貫注」；「慣」是習慣的慣。' },
      { id: 'fx-拓', char: '拓', wrong: '石', sentence: '旅行可以拓寬我們的眼界。', options: ['拓', '石', '托'], clue: '這裡是說擴大，想一想，哪一個字的左邊是提手旁？', explain: '要改成「拓」。擴大是「拓寬」；「石」是石頭的石。' }
    ],
    similar: [
      { id: 's1', meaning: '「＿仰」是恭敬的抬頭看。', sentence: '遊客們＿仰古老的寺廟。', frame: '＿仰', options: ['瞻', '膽'], answer: '瞻', clue: '提示：這個字的左邊是目字旁。', explain: '答案是「瞻」；「膽」是膽小的膽，左邊是月字旁。' },
      { id: 's2', meaning: '「＿小」是很容易害怕。', sentence: '弟弟很＿小，不敢一個人睡。', frame: '＿小', options: ['膽', '瞻'], answer: '膽', clue: '提示：這個字的左邊是月字旁。', explain: '答案是「膽」；「瞻」是瞻仰的瞻，左邊是目字旁。' },
      { id: 's3', meaning: '「＿水」是從井裡把水打上來。', sentence: '奶奶小時候要到井邊＿水。', frame: '＿水', options: ['汲', '吸'], answer: '汲', clue: '提示：這個字的左邊是三點水。', explain: '答案是「汲」；「吸」是呼吸的吸，左邊是口字旁。' },
      { id: 's4', meaning: '「＿管」是喝飲料用的細管子。', sentence: '我用＿管喝果汁。', frame: '＿管', options: ['吸', '汲'], answer: '吸', clue: '提示：這個字的左邊是口字旁。', explain: '答案是「吸」；「汲」是汲水的汲，左邊是三點水。' },
      { id: 's5', meaning: '「＿掉」是倒塌、壞掉。', sentence: '沙堡被海浪沖得＿掉了。', frame: '＿掉', options: ['垮', '跨'], answer: '垮', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「垮」；「跨」是跨過的跨，左邊是足字旁。' },
      { id: 's6', meaning: '「＿過」是抬腳越過去。', sentence: '小狗一下子就＿過了水溝。', frame: '＿過', options: ['跨', '垮'], answer: '跨', clue: '提示：這個字的左邊是足字旁。', explain: '答案是「跨」；「垮」是垮掉的垮，左邊是土字旁。' },
      { id: 's7', meaning: '「結＿」是各部分怎麼組合在一起。', sentence: '這個機器人的結＿很複雜。', frame: '結＿', options: ['構', '購'], answer: '構', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「構」；「購」是購物的購，左邊是貝字旁。' },
      { id: 's8', meaning: '「＿物」是去買東西。', sentence: '週末媽媽帶我去＿物中心。', frame: '＿物', options: ['購', '構'], answer: '購', clue: '提示：這個字的左邊是貝字旁。', explain: '答案是「購」；「構」是結構的構，左邊是木字旁。' },
      { id: 's9', meaning: '「草＿」是長滿草的平地。', sentence: '大家坐在草＿上野餐。', frame: '草＿', options: ['坪', '評'], answer: '坪', clue: '提示：這個字的左邊是土字旁。', explain: '答案是「坪」；「評」是評分的評，左邊是言字旁。' },
      { id: 's10', meaning: '「＿分」是打分數。', sentence: '老師正在＿分我們的作文。', frame: '＿分', options: ['評', '坪'], answer: '評', clue: '提示：這個字的左邊是言字旁。', explain: '答案是「評」；「坪」是草坪的坪，左邊是土字旁。' },
      { id: 's11', meaning: '「＿穿」是從這一頭穿到那一頭。', sentence: '這條大河＿穿了整個城市。', frame: '＿穿', options: ['貫', '慣'], answer: '貫', clue: '提示：這個字的下面是「貝」。', explain: '答案是「貫」；「慣」是習慣的慣，左邊是豎心旁。' },
      { id: 's12', meaning: '「習＿」是常常做、已經做順的事。', sentence: '早睡早起是好習＿。', frame: '習＿', options: ['慣', '貫'], answer: '慣', clue: '提示：這個字的左邊是豎心旁。', explain: '答案是「慣」；「貫」是貫穿的貫，左邊沒有豎心旁。' }
    ],
    listen: [
      { id: 'l1', text: '覺得很遺憾、心裡難過。', answer: 0, options: [{ text: '惋惜', img: 'pity.png' }, { text: '嚮往', img: 'longing.png' }, { text: '奔馳', img: 'gallop.png' }, { text: '嶄新', img: 'brand-new.png' }] },
      { id: 'l2', text: '吸收、拿進來。', answer: 0, options: [{ text: '汲取', img: 'absorb.png' }, { text: '擊垮', img: 'knock-down.png' }, { text: '拓展', img: 'expand.png' }, { text: '構築', img: 'build-up.png' }] },
      { id: 'l3', text: '很想要、很希望到達。', answer: 0, options: [{ text: '嚮往', img: 'longing.png' }, { text: '惋惜', img: 'pity.png' }, { text: '諺語', img: 'proverb.png' }, { text: '一坪', img: 'ping.png' }] },
      { id: 'l4', text: '打敗、打倒。', answer: 0, options: [{ text: '擊垮', img: 'knock-down.png' }, { text: '汲取', img: 'absorb.png' }, { text: '羊羹', img: 'yokan.png' }, { text: '視野', img: 'view.png' }] },
      { id: 'l5', text: '剛出現、和以前完全不同的。', answer: 0, options: [{ text: '嶄新', img: 'brand-new.png' }, { text: '富庶', img: 'rich-land.png' }, { text: '一輩子', img: 'lifetime.png' }, { text: '醫愚', img: 'cure-silly.png' }] },
      { id: 'l6', text: '建造、一點一點建立起來。', answer: 0, options: [{ text: '構築', img: 'build-up.png' }, { text: '拓展', img: 'expand.png' }, { text: '奔馳', img: 'gallop.png' }, { text: '惋惜', img: 'pity.png' }] },
      { id: 'l7', text: '很快的跑。', answer: 0, options: [{ text: '奔馳', img: 'gallop.png' }, { text: '一坪', img: 'ping.png' }, { text: '嚮往', img: 'longing.png' }, { text: '擊垮', img: 'knock-down.png' }] },
      { id: 'l8', text: '非常專心。', answer: 0, options: [{ text: '全神貫注', img: 'focus.png' }, { text: '瞻前顧後', img: 'hesitate.png' }, { text: '鍥而不捨', img: 'never-give-up.png' }, { text: '付諸行動', img: 'take-action.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '樣子', noun: '東西' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：無Ａ無Ｂ（課文的「無怨無悔」） */
      intro: { example: '無怨無悔', img: 'ph-mom-care.png',
        parts: [{ text: '無怨', role: '沒有這個' }, { text: '無悔', role: '也沒有那個' }],
        explain: '用「無Ａ無Ｂ」連說兩個「沒有」，把樣子說得更清楚、更有力量。' },
      pick: [
        { id: 'ph1', img: 'ph-mom-care.png', before: '媽媽', join: '', noun: '的照顧我們', ask: '媽媽怎麼照顧我們', look: '再看看圖片，媽媽每天辛苦煮飯，臉上還帶著笑。', options: ['無怨無悔', '無影無蹤', '無邊無際', '無聲無息'], clue: '提示：媽媽從不抱怨，也不後悔。', explain: '答案是「無怨無悔」，是「媽媽無怨無悔的照顧我們」。' },
        { id: 'ph2', img: 'ph-carefree.png', before: '小朋友在草地上', join: '', noun: '的玩耍', ask: '小朋友怎麼玩', look: '再看看圖片，孩子們笑得好開心，什麼煩惱都沒有。', options: ['無憂無慮', '無影無蹤', '無邊無際', '無怨無悔'], clue: '提示：沒有煩惱，也沒有擔心。', explain: '答案是「無憂無慮」，是「小朋友在草地上無憂無慮的玩耍」。' },
        { id: 'ph3', img: 'ph-thief-gone.png', before: '小偷一下子就逃得', join: '', noun: '，找不到了', ask: '小偷逃得怎麼樣', look: '再看看圖片，警察趕到時，路上已經沒有人了。', options: ['無影無蹤', '無憂無慮', '無聲無息', '無拘無束'], clue: '提示：看不到影子，也找不到腳印。', explain: '答案是「無影無蹤」，是「小偷一下子就逃得無影無蹤，找不到了」。' },
        { id: 'ph4', img: 'ph-endless-sea.png', before: '眼前是', join: '', noun: '的大海', ask: '大海是什麼樣子', look: '再看看圖片，大海一直延伸到天邊，看不到盡頭。', options: ['無邊無際', '無影無蹤', '無怨無悔', '無憂無慮'], clue: '提示：看不到邊，也看不到盡頭。', explain: '答案是「無邊無際」，是「無邊無際的大海」。' },
        { id: 'ph5', img: 'ph-silent-snow.png', before: '雪花', join: '', noun: '的落下', ask: '雪花怎麼落下', look: '再看看圖片，夜裡的雪輕輕飄著，一點聲音也沒有。', options: ['無聲無息', '無邊無際', '無怨無悔', '無影無蹤'], clue: '提示：沒有聲音，也沒有動靜。', explain: '答案是「無聲無息」，是「雪花無聲無息的落下」。' },
        { id: 'ph6', img: 'ph-free-bird.png', before: '小鳥在天空', join: '', noun: '的飛翔', ask: '小鳥怎麼飛', look: '再看看圖片，小鳥張開翅膀，想飛到哪裡就飛到哪裡。', options: ['無拘無束', '無聲無息', '無邊無際', '無怨無悔'], clue: '提示：沒有人管，也沒有東西綁住牠。', explain: '答案是「無拘無束」，是「小鳥在天空無拘無束的飛翔」。' }
      ],
      say: [],
      /* 第二個短語：一ＡＡ（課文的「一步步」） */
      phrase2: {
        intro: { example: '一步步', img: 'pq-step-climb.png',
          parts: [{ text: '一', role: '一' }, { text: '步步', role: '重疊的量詞' }],
          explain: '用「一ＡＡ」表示一個接一個、慢慢的，或是數量很多。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-step-climb.png', before: '我們', join: '', noun: '爬上山頂', ask: '我們怎麼爬上山頂', look: '再看看圖片，大家慢慢的往上走。', options: ['一步步', '一片片', '一朵朵', '一顆顆'], clue: '提示：用腳慢慢的往上走。', explain: '答案是「一步步」，完整的句子是「我們一步步爬上山頂」。' },
          { id: 'p2-pq2', img: 'pq-leaves-fall.png', before: '秋天，樹葉', join: '', noun: '落下來', ask: '樹葉怎麼落下來', look: '再看看圖片，好多黃葉子從樹上飄下來。', options: ['一片片', '一步步', '一朵朵', '一層層'], clue: '提示：葉子是一片一片的。', explain: '答案是「一片片」，完整的句子是「秋天，樹葉一片片落下來」。' },
          { id: 'p2-pq3', img: 'pq-clouds.png', before: '天上飄著', join: '', noun: '白雲', ask: '天上有什麼', look: '再看看圖片，藍天上有好多白雲。', options: ['一朵朵', '一顆顆', '一步步', '一片片'], clue: '提示：白雲像棉花一朵一朵的。', explain: '答案是「一朵朵」，完整的句子是「天上飄著一朵朵白雲」。' },
          { id: 'p2-pq4', img: 'pq-stars.png', before: '夜空中有', join: '', noun: '星星', ask: '夜空中有什麼', look: '再看看圖片，夜空中有好多閃亮的星星。', options: ['一顆顆', '一層層', '一朵朵', '一步步'], clue: '提示：星星是一顆一顆的。', explain: '答案是「一顆顆」，完整的句子是「夜空中有一顆顆星星」。' },
          { id: 'p2-pq5', img: 'pq-layer-cake.png', before: '蛋糕裡夾著', join: '', noun: '奶油', ask: '蛋糕裡有什麼', look: '再看看圖片，蛋糕切開，裡面有好幾層奶油。', options: ['一層層', '一片片', '一顆顆', '一步步'], clue: '提示：奶油一層疊著一層。', explain: '答案是「一層層」，完整的句子是「蛋糕裡夾著一層層奶油」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-step-climb.png', parts: ['一', '步步'] },
          { id: 'pq2', img: 'pq-leaves-fall.png', parts: ['一', '片片'] },
          { id: 'pq3', img: 'pq-clouds.png', parts: ['一', '朵朵'] },
          { id: 'pq4', img: 'pq-stars.png', parts: ['一', '顆顆'] },
          { id: 'pq5', img: 'pq-layer-cake.png', parts: ['一', '層層'] }
        ]
      },
      words: [
        { word: '全力以赴', meaning: '用盡所有本事去做。', img: 'all-out.png' },
        { word: '付諸行動', meaning: '真的開始去做。', img: 'take-action.png' }
      ],
      choose: [
        { id: 'pw1', word: '全力以赴', options: ['為了贏得比賽，我們全力以赴的練習。', '我全力以赴的躺在床上睡午覺。'], clue: '提示：想一想，「全力以赴」是不是用盡力氣去做一件事？', explain: '第一句用得對：大家拚命練習。睡午覺不需要用盡力氣。' },
        { id: 'pw2', word: '付諸行動', options: ['他決定把減少垃圾的想法付諸行動，每天自備餐具。', '他付諸行動的忘了帶便當。'], clue: '提示：想一想，「付諸行動」是不是把想法真的做出來？', explain: '第一句用得對：把想法真的做出來。忘了帶便當說不通。' }
      ],
      make: [
        { id: 'pm1', word: '全力以赴', clue: '提示：想想看，你曾經為了什麼事用盡全力？', model: '為了班際大隊接力，我們全力以赴的天天練跑。' },
        { id: 'pm2', word: '付諸行動', clue: '提示：想想看，你有什麼好想法，可以真的去做？', model: '我想幫助流浪狗，就付諸行動，把零用錢捐給動物之家。' }
      ]
    },
    pattern: [
      { key: 'shouxian', id: 'sx', title: '首先……其次……最後……', img: 'shouxian.png',
        meaning: '用「首先」、「其次」、「最後」，照順序說出第一、第二、第三件事或三個重點。',
        examples: ['追夢的方法，首先要多閱讀，其次要找到興趣，最後要堅持下去。'],
        match: [
          { id: 'pt-sx-m1', img: 'pt-egg-pancake.png', front: '做蛋餅時，首先打蛋，其次放上餅皮，', options: ['最後翻面煎熟。', '最後是蛋餅。', '最後很首先。'], clue: '提示：第三步要做什麼？', explain: '答案是「最後翻面煎熟」：說出第三件事。' },
          { id: 'pt-sx-m2', img: 'pt-pack-bag.png', front: '整理書包時，首先拿出課本，其次放好鉛筆盒，', options: ['最後拉上拉鍊。', '最後就是書包。', '最後其次鉛筆。'], clue: '提示：整理好書包，最後一步做什麼？', explain: '答案是「最後拉上拉鍊」：說出第三件事。' },
          { id: 'pt-sx-m3', img: 'pt-plant-seed.png', front: '種花時，首先挖個洞，其次放進種子，', options: ['最後蓋上土再澆水。', '最後這就是花朵。', '最後很像在種花。'], clue: '提示：放好種子以後，最後要做什麼？', explain: '答案是「最後蓋上土再澆水」：說出第三件事。' }
        ],
        conj: [
          { id: 'pt-sx-c1', full: '刷牙時，首先擠牙膏，其次刷上下排，最後漱口。', img: 'pt-brush-teeth.png', sentence: '刷牙時，＿＿擠牙膏，＿＿刷上下排，＿＿漱口。', options: ['首先……其次……最後……', '……才能……', '既……又……'], clue: '提示：照順序說出三件事。數數看有幾個空格。', explain: '答案是「首先……其次……最後……」：照順序刷牙。' },
          { id: 'pt-sx-c2', full: '打掃教室時，首先掃地，其次拖地，最後倒垃圾。', img: 'pt-clean-room.png', sentence: '打掃教室時，＿＿掃地，＿＿拖地，＿＿倒垃圾。', options: ['首先……其次……最後……', '……才能……', '既……又……'], clue: '提示：照順序說出三件事。數數看有幾個空格。', explain: '答案是「首先……其次……最後……」：照順序打掃。' },
          { id: 'pt-sx-c3', full: '做實驗時，首先戴上護目鏡，其次量好材料，最後記錄結果。', img: 'pt-lab.png', sentence: '做實驗時，＿＿戴上護目鏡，＿＿量好材料，＿＿記錄結果。', options: ['首先……其次……最後……', '……才能……', '既……又……'], clue: '提示：照順序說出三件事。數數看有幾個空格。', explain: '答案是「首先……其次……最後……」：照順序做實驗。' }
        ],
        half: [
          { id: 'pt-sx-h1', front: '洗衣服時，首先把衣服分類，', clue: '提示：接下來要做什麼？記得要說「其次」和「最後」。', model: '其次放進洗衣機，最後拿出來晾乾。' },
          { id: 'pt-sx-h2', front: '過馬路時，首先看紅綠燈，', clue: '提示：接下來要注意什麼？記得要說「其次」和「最後」。', model: '其次看看左右有沒有車，最後快步走過去。' }
        ],
        whole: [
          { id: 'pt-sx-w1', clue: '提示：用「首先」、「其次」、「最後」，說出做一件事的三個步驟。', model: '寫作業時，首先看清楚題目，其次認真作答，最後檢查一遍。' }
        ] },
      { key: 'caineng', id: 'cn', title: '……才能……', img: 'caineng.png',
        meaning: '要先做到前面的事，才能有後面的結果。',
        examples: ['多讀好書，才能打開自己的視野。'],
        match: [
          { id: 'pt-cn-m1', img: 'pt-piano.png', front: '每天認真練習，', options: ['才能把鋼琴彈好。', '才能變成鋼琴。', '才能讓鋼琴飛起來。'], clue: '提示：練習以後會有什麼結果？', explain: '答案是「才能把鋼琴彈好」：先練習，才有好結果。' },
          { id: 'pt-cn-m2', img: 'pt-seed-sprout.png', front: '把種子種在土裡，天天澆水，', options: ['才能長出小芽。', '才能變成石頭。', '才能下雨。'], clue: '提示：種子種好、澆水以後會怎麼樣？', explain: '答案是「才能長出小芽」：先照顧，才會發芽。' },
          { id: 'pt-cn-m3', img: 'pt-good-sleep.png', front: '晚上早點睡覺，', options: ['隔天上課才能有精神。', '才能讓自己變成枕頭。', '才能讓天色快點變黑。'], clue: '提示：睡飽了，隔天會怎麼樣？', explain: '答案是「隔天上課才能有精神」：先睡飽，才有精神。' }
        ],
        conj: [
          { id: 'pt-cn-c1', full: '多喝水，身體才能健康。', img: 'pt-drink-water.png', sentence: '多喝水，身體＿＿健康。', options: ['……才能……', '首先……其次……最後……', '既……又……'], clue: '提示：要先多喝水，才會有健康的身體。數數看有幾個空格。', explain: '答案是「……才能……」：多喝水，身體才能健康。' },
          { id: 'pt-cn-c2', full: '要專心聽講，才能聽懂老師說的話。', img: 'pt-listen-class.png', sentence: '要專心聽講，＿＿聽懂老師說的話。', options: ['……才能……', '首先……其次……最後……', '既……又……'], clue: '提示：要先專心，才會聽懂。數數看有幾個空格。', explain: '答案是「……才能……」：專心聽講，才能聽懂。' },
          { id: 'pt-cn-c3', full: '大家一起合作，才能把大石頭搬走。', img: 'pt-teamwork.png', sentence: '大家一起合作，＿＿把大石頭搬走。', options: ['……才能……', '首先……其次……最後……', '既……又……'], clue: '提示：要先合作，才搬得動。數數看有幾個空格。', explain: '答案是「……才能……」：一起合作，才能搬走大石頭。' }
        ],
        half: [
          { id: 'pt-cn-h1', front: '要多練習投籃，', clue: '提示：練習以後會怎麼樣？記得要說「才能」。', model: '才能投得更準。' },
          { id: 'pt-cn-h2', front: '要早一點出門，', clue: '提示：早出門有什麼結果？記得要說「才能」。', model: '才能準時到學校。' }
        ],
        whole: [
          { id: 'pt-cn-w1', clue: '提示：先說要做到的事，再用「才能」說會有的結果。', model: '每天存一點零用錢，才能買到想要的書。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇或思考，有時候自己再說出答案。', example: '課文第一段最後先問讀者：要怎麼勇敢追夢？引起好奇，接著再用三段一一回答。',
          show: { sentence: '你知道夢想從哪裡開始嗎？就從一本好書開始。' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你想不想知道成功的祕密？', answer: true, clue: '提示：這句話有沒有用問句引起好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '成功需要努力。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['你長大想做什麼呢？', '我長大想當老師。'], clue: '提示：哪一句是在問問題，讓人想一想？', explain: '「你長大想做什麼呢？」是設問。' },
            { id: 'rh-qu-p2', options: ['怎樣才能學好英文？就是天天練習。', '英文很重要。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p3', options: ['你曾經為夢想流過汗嗎？', '他練球流了很多汗。', '天氣很熱。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「你曾經為夢想流過汗嗎？」是設問。' },
            { id: 'rh-qu-p4', options: ['為什麼要讀書？因為書能打開視野。', '我在讀書。', '書架上有書。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p5', options: ['誰是最會堅持的人？是每天練琴的姊姊。', '姊姊在練琴。', '鋼琴很大。', '我喜歡聽音樂。'], clue: '提示：哪一句先問問題，再回答？', explain: '這句先問再回答，是設問。' },
            { id: 'rh-qu-p6', options: ['你能想像沒有書的世界嗎？', '圖書館有很多書。', '我借了一本書。', '書很便宜。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「你能想像沒有書的世界嗎？」是設問。' }
          ] },
        { key: 'quote', name: '引用', meaning: '在文章裡借用別人說過的話、名言或俗語，讓內容更有力量。', example: '課文借用古人的話，說書就像藥一樣，好好讀書能讓人變聰明，讓讀者更相信閱讀的好處。',
          show: { sentence: '老師常說：「勤能補拙。」', mark: ['「勤能補拙。」'] },
          yesno: [
            { id: 'rh-qt-y1', sentence: '爺爺說：「吃果子，拜樹頭。」', answer: true, mark: ['「吃果子，拜樹頭。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '是引用：借用了爺爺說的俗話。' },
            { id: 'rh-qt-y2', sentence: '爺爺在果園裡摘水果。', answer: false, clue: '提示：這句話有沒有借用別人說過的話？', explain: '不是引用：這句話只說爺爺做的事。' }
          ],
          pick: [
            { id: 'rh-qt-p1', options: ['俗話說：「有志者，事竟成。」', '他很有志氣。'], mark: ['「有志者，事竟成。」'], clue: '提示：哪一句借用了俗話？', explain: '「有志者，事竟成」是借用俗話。' },
            { id: 'rh-qt-p2', options: ['媽媽常說：「做事要有始有終。」', '媽媽在做事。'], mark: ['「做事要有始有終。」'], clue: '提示：哪一句借用了媽媽常說的話？', explain: '借用媽媽常說的話，是引用。' },
            { id: 'rh-qt-p3', options: ['古人說：「少壯不努力，老大徒傷悲。」', '我要努力讀書。', '爺爺老了。'], mark: ['「少壯不努力，老大徒傷悲。」'], clue: '提示：哪一句借用了古人說的話？', explain: '借用古人說的話，是引用。' },
            { id: 'rh-qt-p4', options: ['俗語說：「鐵杵磨成繡花針。」', '針很細。', '鐵很硬。'], mark: ['「鐵杵磨成繡花針。」'], clue: '提示：哪一句借用了俗語？', explain: '「鐵杵磨成繡花針」是借用俗語。' },
            { id: 'rh-qt-p5', options: ['教練說：「流汗總比流淚好。」', '我們在練球。', '天氣很熱。', '大家都流汗了。'], mark: ['「流汗總比流淚好。」'], clue: '提示：哪一句借用了教練說的話？', explain: '借用教練說的話，是引用。' },
            { id: 'rh-qt-p6', options: ['有句話說：「機會是留給準備好的人。」', '機會很少。', '我準備好了。', '他得到機會。'], mark: ['「機會是留給準備好的人。」'], clue: '提示：哪一句借用了大家常說的話？', explain: '借用大家常說的話，是引用。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '你知道毛毛蟲怎麼變成蝴蝶嗎？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人好奇？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh2', sentence: '為什麼天空是藍色的？因為陽光被空氣散開了。', answer: '設問', clue: '提示：這句話是不是先問問題，再說答案？', explain: '答案是「設問」：先問再自己回答。' },
        { id: 'rh3', sentence: '俗話說：「一日之計在於晨。」', answer: '引用', mark: ['「一日之計在於晨。」'], clue: '提示：這句話有沒有借用俗話？', explain: '答案是「引用」：借用了俗話。' },
        { id: 'rh4', sentence: '老師說：「讀書要眼到、口到、心到。」', answer: '引用', mark: ['「讀書要眼到、口到、心到。」'], clue: '提示：這句話有沒有借用別人說過的話？', explain: '答案是「引用」：借用了老師說的話。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.X09 = d; }
})(this);

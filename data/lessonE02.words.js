/* 二下（翰林）第 2 課〈小水滴愛上探險〉字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    wh: [
      { id: 'wh-ren', key: '人', options: ['小水滴波波', '小王子', '農夫', '小豬'], paras: [1, 2, 3, 4], why: '這一課說的是小水滴波波去探險的故事。' },
      { id: 'wh-shi', key: '事', options: ['波波去探險，害怕後又提起勇氣再試一次', '波波一直在睡覺', '波波去上學', '波波和泡泡吵架'], paras: [2, 3, 4], why: '波波第一次探險很害怕，後來又提起勇氣去試。' },
      { id: 'wh-time', key: '時', options: ['泡泡說完探險故事以後', '過年的時候', '半夜', '下雪的冬天'], paras: [1, 2], why: '波波聽了泡泡的故事，不久就去探險。' },
      { id: 'wh-di', key: '地', options: ['天空、大海和沙漠', '教室裡', '廚房', '動物園'], paras: [2, 3, 4], why: '波波從天空落下，到過大海，最後落在沙漠。' },
      { id: 'wh-wu', key: '物', options: ['雲媽媽、太陽公公和小水滴', '蘋果和香蕉', '鉛筆和橡皮擦', '汽車和飛機'], paras: [1, 3], why: '課文裡有雲媽媽、太陽公公和小水滴們。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['雲媽媽對波波說了什麼？', '植物和動物沒有水會怎麼樣？'], why: '雲媽媽說有了水，植物才能生長，動物才能活下去，波波知道自己很重要，才決定再去試試看。' },
      qj: { think: ['波波第一次探險後，心情怎麼樣？', '後來他又做了什麼決定？'], why: '波波雖然害怕過，但是他提起勇氣再去一次，是一個勇敢的小水滴。' }
    },
    talkChoices: {
      k1: { good: ['水可以喝，也可以澆花，讓植物長大。', '我們用水洗澡、洗衣服，魚也要住在水裡。'], bad: ['水是透明的，摸起來涼涼滑滑的。', '我喜歡喝果汁，因為果汁甜甜的很好喝。'], why: '題目問水有什麼用處。「透明的」說的是樣子，不是用處；「果汁甜甜的」說的是果汁，不是水。' },
      k2: { good: ['我本來怕游泳，後來我提起勇氣下水，現在我會游泳了。', '我以前不敢上台說話，後來我多練習幾次，就敢上台了。'], bad: ['我很怕打雷，每次聽到轟隆聲，我就趕快躲進棉被裡面。', '我喜歡去游泳，因為夏天很熱，泡在水裡非常涼快舒服。'], why: '題目要說怕什麼，後來怎麼勇敢去試。「躲進棉被」只說害怕，沒有再去試；「喜歡去游泳」沒有說害怕過的事。' }
    },
    hanzi: [
      { id: 'h-滴', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['啇', 's', '']] }, char: '滴', zhuyin: 'ㄉㄧ', radical: '水', strokes: 14, words: ['水滴', '滴答'], say: '滴，滴答的滴', cloze: '＿答', img: 'water-drop.png', options: ['滴', '摘', '敵', '適'], clue: '這個字的左邊是三點水，右邊是「啇」。', explain: '答案是「滴」；「摘」的左邊是提手旁，「敵」的右邊是「攵」，「適」的外面是辶。', parts: ['氵', '啇'], story: '左邊是水，右邊的「啇」念起來像這個字。水一點一點往下掉，就是「滴」。', sentence: '水龍頭沒關好，一直在滴水。', build: { layout: 'lr', show: ['？', '啇'], answer: '氵', options: ['氵', '扌', '木', '口'], clue: '想一想：水滴和什麼有關？左邊放這個部首。' } },
      { id: 'h-躺', combo: { layout: 'lr', parts: [['身', 'm', '身體'], ['尚', 's', '']] }, char: '躺', zhuyin: 'ㄊㄤˇ', radical: '身', strokes: 15, words: ['躺', '躺下'], say: '躺，躺下的躺', cloze: '＿下', img: 'lie-down.png', options: ['躺', '趟', '淌', '倘'], clue: '這個字的左邊是身字旁，右邊是「尚」。', explain: '答案是「躺」；「趟」的外面是走字旁，「淌」的左邊是三點水，「倘」的左邊是人字旁。', parts: ['身', '尚'], story: '左邊是身體，右邊的「尚」念起來像這個字。把身體平平的放著，就是「躺」。', sentence: '貓咪躺在沙發上睡覺。', build: { layout: 'lr', show: ['？', '尚'], answer: '身', options: ['身', '走', '氵', '亻'], clue: '想一想：躺下來的是什麼？左邊放這個部首。' } },
      { id: 'h-次', combo: { type: '會意字', pict: '左邊是兩點，右邊的「欠」像一個張開嘴巴的人。一個接一個、一回接一回，就是這個字。' }, char: '次', zhuyin: 'ㄘˋ', radical: '欠', strokes: 6, words: ['上次', '次序'], say: '次，次序的次', cloze: '＿序', img: 'last-time.png', options: ['次', '欠', '吹', '坎'], clue: '這個字的左邊是兩點，右邊是「欠」。', explain: '答案是「次」；「欠」的左邊沒有兩點，「吹」的左邊是口字旁，「坎」的左邊是土字旁。', parts: ['冫', '欠'], story: '左邊兩點，右邊是「欠」，數一數是第幾回，就用「次」。', sentence: '這是我第一次坐飛機。' },
      { id: 'h-落', combo: { layout: 'tb', parts: [['艹', 'm', '草木'], ['洛', 's', '']] }, char: '落', zhuyin: 'ㄌㄨㄛˋ', radical: '艸', strokes: 13, words: ['落', '落葉'], say: '落，落葉的落', cloze: '＿葉', img: 'fall.png', options: ['落', '洛', '路', '絡'], clue: '這個字的上面是草字頭，下面是「洛」。', explain: '答案是「落」；「洛」的上面沒有草字頭，「路」的左邊是足字旁，「絡」的左邊是糸字旁。', parts: ['艹', '洛'], story: '上面是草木，下面的「洛」念起來像這個字。草木的葉子往下掉，就是「落」。', sentence: '花瓣從樹上落下來。', build: { layout: 'tb', show: ['？', '洛'], answer: '艹', options: ['艹', '竹', '雨', '宀'], clue: '想一想：葉子往下掉，和草木有關，上面放這個部首。' } },
      { id: 'h-荷', combo: { layout: 'tb', parts: [['艹', 'm', '植物'], ['何', 's', '']] }, char: '荷', zhuyin: 'ㄏㄜˊ', radical: '艸', strokes: 11, words: ['荷葉', '荷花'], say: '荷，荷花的荷', cloze: '＿花', img: 'lotus-leaf.png', options: ['荷', '何', '河', '苛'], clue: '這個字的上面是草字頭，下面是「何」。', explain: '答案是「荷」；「何」的上面沒有草字頭，「河」的左邊是三點水，「苛」的下面是「可」。', parts: ['艹', '何'], story: '上面是植物，下面的「何」念起來像這個字。長在池塘裡、葉子又大又圓的植物，就是「荷」。', sentence: '夏天，池塘裡的荷花開了。', build: { layout: 'tb', show: ['？', '何'], answer: '艹', options: ['艹', '竹', '雨', '穴'], clue: '想一想：它是一種植物，上面放這個部首。' } },
      { id: 'h-珍', combo: { type: '形聲字', pict: '左邊是「王」，古時候代表「玉」；右邊念起來像這個字。像玉一樣寶貴，就是這個字。' }, char: '珍', zhuyin: 'ㄓㄣ', radical: '玉', strokes: 9, words: ['珍珠', '珍貴'], say: '珍，珍貴的珍', cloze: '＿貴', img: 'pearl.png', options: ['珍', '診', '趁', '參'], clue: '這個字的左邊是玉字旁，右邊有三撇。', explain: '答案是「珍」；「診」的左邊是言字旁，「趁」的外面是走字旁，「參」沒有玉字旁。', parts: ['王', '㐱'], story: '左邊是玉，玉是很寶貴的石頭。很寶貴的東西，就用「珍」。', sentence: '這是爺爺最珍惜的手錶。' },
      { id: 'h-珠', combo: { layout: 'lr', parts: [['王', 'm', '玉'], ['朱', 's', '']] }, char: '珠', zhuyin: 'ㄓㄨ', radical: '玉', strokes: 10, words: ['珍珠', '珠子'], say: '珠，珠子的珠', cloze: '＿子', img: 'pearl.png', options: ['珠', '株', '蛛', '朱'], clue: '這個字的左邊是玉字旁，右邊是「朱」。', explain: '答案是「珠」；「株」的左邊是木字旁，「蛛」的左邊是虫字旁，「朱」的左邊沒有東西。', parts: ['王', '朱'], story: '左邊是玉，右邊的「朱」念起來像這個字。圓圓亮亮、像玉的小球，就是「珠」。', sentence: '早上，草葉上掛著亮亮的露珠。', build: { layout: 'lr', show: ['？', '朱'], answer: '王', options: ['王', '木', '虫', '金'], clue: '想一想：珠子像寶石，左邊放這個部首。' } },
      { id: 'h-被', combo: { layout: 'lr', parts: [['衤', 'm', '衣服'], ['皮', 's', '']] }, char: '被', zhuyin: 'ㄅㄟˋ', radical: '衣', strokes: 10, words: ['被', '棉被'], say: '被，棉被的被', cloze: '棉＿', img: 'passive.png', options: ['被', '波', '披', '玻'], clue: '這個字的左邊是衣字旁，右邊是「皮」。', explain: '答案是「被」；「波」的左邊是三點水，「披」的左邊是提手旁，「玻」的左邊是玉字旁。', parts: ['衤', '皮'], story: '左邊是衣服，右邊的「皮」念起來有點像這個字。睡覺時蓋在身上的布，就是「被」。', sentence: '我的風箏被風吹走了。', build: { layout: 'lr', show: ['？', '皮'], answer: '衤', options: ['衤', '氵', '扌', '王'], clue: '想一想：棉被和衣服都是布做的，左邊放這個部首。' } },
      { id: 'h-轉', combo: { layout: 'lr', parts: [['車', 'm', '車輪'], ['專', 's', '']] }, char: '轉', zhuyin: 'ㄓㄨㄢˇ', radical: '車', strokes: 18, words: ['轉', '轉身'], say: '轉，轉身的轉', cloze: '＿身', img: 'spin.png', options: ['轉', '傳', '專', '磚'], clue: '這個字的左邊是車字旁，右邊是「專」。', explain: '答案是「轉」；「傳」的左邊是人字旁，「專」的左邊沒有東西，「磚」的左邊是石字旁。', parts: ['車', '專'], story: '左邊是車，右邊的「專」念起來像這個字。車輪一圈一圈的動，就是「轉」。', sentence: '風車在風中一直轉。', build: { layout: 'lr', show: ['？', '專'], answer: '車', options: ['車', '亻', '石', '木'], clue: '想一想：什麼東西的輪子會一圈一圈動？左邊放這個部首。' } },
      { id: 'h-甩', combo: { type: '會意字', pict: '像「用」字，可是最後一筆用力往右彎出去，好像手用力一揮的樣子。' }, char: '甩', zhuyin: 'ㄕㄨㄞˇ', radical: '用', strokes: 5, words: ['甩', '甩頭'], say: '甩，甩頭的甩', cloze: '＿頭', img: 'fling.png', options: ['甩', '用', '角', '冉'], clue: '這個字很像「用」，最後一筆往右彎出去。', explain: '答案是「甩」；「用」的最後一筆是直直的，「角」的上面多了一個像刀的部分，「冉」的上面是一橫。', parts: ['用', '乚'], story: '「用」的尾巴用力往外一揮，就是「甩」。', sentence: '小狗把身上的水甩乾。' },
      { id: 'h-浪', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['良', 's', '']] }, char: '浪', zhuyin: 'ㄌㄤˋ', radical: '水', strokes: 10, words: ['海浪', '浪花'], say: '浪，海浪的浪', cloze: '海＿', img: 'waves.png', options: ['浪', '狼', '娘', '朗'], clue: '這個字的左邊是三點水，右邊是「良」。', explain: '答案是「浪」；「狼」的左邊是犬字旁，「娘」的左邊是女字旁，「朗」的右邊是「月」。', parts: ['氵', '良'], story: '左邊是水，右邊的「良」念起來像這個字。海水一波一波翻起來，就是「浪」。', sentence: '大浪打在岩石上。', build: { layout: 'lr', show: ['？', '良'], answer: '氵', options: ['氵', '犭', '女', '月'], clue: '想一想：海浪是什麼做的？左邊放這個部首。' } },
      { id: 'h-救', combo: { layout: 'lr', parts: [['求', 's', ''], ['攵', 'm', '手拿東西']] }, char: '救', zhuyin: 'ㄐㄧㄡˋ', radical: '攴', strokes: 11, words: ['救', '救護車'], say: '救，救護車的救', cloze: '＿護車', img: 'rescue.png', options: ['救', '球', '求', '教'], clue: '這個字的左邊是「求」，右邊是反文旁。', explain: '答案是「救」；「球」的左邊是玉字旁，「求」的右邊沒有東西，「教」的左邊是「孝」。', parts: ['求', '攵'], story: '左邊的「求」念起來像這個字，右邊的「攵」像拿著東西的手。伸出手去幫忙，就是「救」。', sentence: '小貓卡在樹上，叔叔趕快去救牠。', build: { layout: 'lr', show: ['求', '？'], answer: '攵', options: ['攵', '扌', '力', '又'], clue: '想一想：伸手去幫忙，右邊放這個像手拿東西的部件。' } },
      { id: 'h-植', combo: { layout: 'lr', parts: [['木', 'm', '樹木'], ['直', 's', '']] }, char: '植', zhuyin: 'ㄓˊ', radical: '木', strokes: 12, words: ['植物', '植樹'], say: '植，植樹的植', cloze: '＿樹', img: 'plants.png', options: ['植', '值', '直', '置'], clue: '這個字的左邊是木字旁，右邊是「直」。', explain: '答案是「植」；「值」的左邊是人字旁，「直」的左邊沒有東西，「置」的上面是「罒」。', parts: ['木', '直'], story: '左邊是樹木，右邊的「直」念起來像這個字。把小樹直直的種下去，就是「植」。', sentence: '春天時，全班一起去植樹。', build: { layout: 'lr', show: ['？', '直'], answer: '木', options: ['木', '亻', '氵', '扌'], clue: '想一想：種下去的是什麼？左邊放這個部首。' } },
      { id: 'h-提', combo: { layout: 'lr', parts: [['扌', 'm', '手'], ['是', 's', '']] }, char: '提', zhuyin: 'ㄊㄧˊ', radical: '手', strokes: 12, words: ['提起', '提水'], say: '提，提水的提', cloze: '＿水', img: 'lift-up.png', options: ['提', '題', '堤', '是'], clue: '這個字的左邊是手的樣子，右邊是「是」。', explain: '答案是「提」；「題」的右邊是「頁」，「堤」的左邊是土字旁，「是」的左邊沒有東西。', parts: ['扌', '是'], story: '左邊是手，右邊的「是」念起來有點像這個字。用手把東西拿起來，就是「提」。', sentence: '媽媽提著菜籃去市場。', build: { layout: 'lr', show: ['？', '是'], answer: '扌', options: ['扌', '土', '木', '亻'], clue: '想一想：用什麼把東西拿起來？左邊放這個部首。' } },
      { id: 'h-漠', combo: { layout: 'lr', parts: [['氵', 'm', '水'], ['莫', 's', '']] }, char: '漠', zhuyin: 'ㄇㄛˋ', radical: '水', strokes: 14, words: ['沙漠', '冷漠'], say: '漠，冷漠的漠', cloze: '冷＿', img: 'desert.png', options: ['漠', '模', '摸', '膜'], clue: '這個字的左邊是三點水，右邊是「莫」。', explain: '答案是「漠」；「模」的左邊是木字旁，「摸」的左邊是提手旁，「膜」的左邊是肉字旁。', parts: ['氵', '莫'], story: '左邊是水，右邊的「莫」有「沒有」的意思。沒有水的大片土地，就是「沙漠」。', sentence: '駱駝慢慢走過大沙漠。', build: { layout: 'lr', show: ['？', '莫'], answer: '氵', options: ['氵', '木', '扌', '月'], clue: '想一想：沙漠最缺少什麼？左邊放這個部首。' } },
      { id: 'h-令', combo: { type: '會意字', pict: '上面像一個屋頂，下面像一個跪著聽話的人。上面的人說話，下面的人照著做，就是這個字。' }, char: '令', zhuyin: 'ㄌㄧㄥˋ', radical: '人', strokes: 5, words: ['令', '口令'], say: '令，口令的令', cloze: '口＿', img: 'make.png', options: ['令', '今', '冷', '鈴'], clue: '這個字的上面是「人」，下面像「卩」。', explain: '答案是「令」；「今」的下面沒有直直往下的一筆，「冷」的左邊有兩點，「鈴」的左邊是金字旁。', parts: ['人', '一', '卩'], story: '上面的人說話，下面的人照著做，就是「命令」的「令」。', sentence: '隊長一聲令下，大家開始往前跑。' },
      { id: 'h-及', combo: { type: '會意字', pict: '像後面一隻手，抓住了前面的人。追上了、趕上了，就是這個字。' }, char: '及', zhuyin: 'ㄐㄧˊ', radical: '又', strokes: 4, words: ['等不及', '來得及'], say: '及，來得及的及', cloze: '來得＿', img: 'cant-wait.png', options: ['及', '乃', '級', '吸'], clue: '這個字很像「乃」，右下多了一筆捺。', explain: '答案是「及」；「乃」沒有右下的捺，「級」的左邊是糸字旁，「吸」的左邊是口字旁。', parts: ['人', '又'], story: '前面一個人，後面一隻手追上來抓住他。追得上，就是「來得及」。', sentence: '快一點，現在出門還來得及。' }
    ],
    vocab: [
      { id: 'v-水滴', cloze: true, clozeOptions: ['水滴', '石頭', '鉛筆', '麵包'], word: '水滴', meaning: '一顆一顆圓圓的、透明的小液體。', example: '下過雨後，葉子上掛著亮晶晶的＿＿。', img: 'water-drop.png', options: ['水滴', '躺', '被', '植物'] },
      { id: 'v-躺', cloze: true, clozeOptions: ['躺', '跑', '跳', '爬'], word: '躺', meaning: '把身體平平的放著休息。', example: '我好累，想在床上＿一下。', img: 'lie-down.png', options: ['躺', '上次', '大圈圈', '提起'] },
      { id: 'v-上次', cloze: true, clozeOptions: ['上次', '明天', '以後', '等一下'], word: '上次', meaning: '前一回。', example: '＿＿去動物園，我看到了大象。', img: 'last-time.png', options: ['上次', '落', '轉', '勇氣'] },
      { id: 'v-落', cloze: true, clozeOptions: ['落', '長', '飛', '跑'], word: '落', meaning: '從高的地方往下掉。', example: '秋天到了，樹葉一片一片＿下來。', img: 'fall.png', options: ['落', '荷葉', '甩', '沙漠'] },
      { id: 'v-荷葉', cloze: true, clozeOptions: ['荷葉', '書桌', '屋頂', '汽車'], word: '荷葉', meaning: '池塘裡蓮花那又大又圓的綠色部分，像一把小傘。', example: '青蛙坐在池塘的＿＿上唱歌。', img: 'lotus-leaf.png', options: ['荷葉', '珍珠', '海浪', '令'] },
      { id: 'v-珍珠', cloze: true, clozeOptions: ['珍珠', '石頭', '木頭', '紙片'], word: '珍珠', meaning: '在貝殼裡長出來、圓圓亮亮的寶石。', example: '媽媽的項鍊上有一顆白白亮亮的＿＿。', img: 'pearl.png', options: ['珍珠', '滾來滾去', '救', '大開眼界'] },
      { id: 'v-滾來滾去', cloze: true, clozeOptions: ['滾來滾去', '哭哭啼啼', '安安靜靜', '慢慢吞吞'], word: '滾來滾去', meaning: '一直轉著身體移動。', example: '皮球在地上＿＿＿＿，停不下來。', img: 'rolling.png', options: ['滾來滾去', '被', '植物', '等不及'] },
      { id: 'v-被', cloze: true, clozeOptions: ['被', '和', '很', '的'], word: '被', meaning: '表示受到別人做的動作。', example: '我的帽子＿風吹走了。', img: 'passive.png', options: ['被', '大圈圈', '提起', '水滴'] },
      { id: 'v-大圈圈', cloze: true, clozeOptions: ['大圈圈', '長方形', '三角形', '小方塊'], word: '大圈圈', meaning: '圓圓的、會一直轉的圓形。', example: '小朋友手拉手，圍成一個＿＿＿。', img: 'big-circle.png', options: ['大圈圈', '轉', '勇氣', '躺'] },
      { id: 'v-轉', cloze: true, clozeOptions: ['轉', '睡', '哭', '吃'], word: '轉', meaning: '繞著一個地方一直動。', example: '陀螺在地上一直＿。', img: 'spin.png', options: ['轉', '甩', '沙漠', '上次'] },
      { id: 'v-甩', cloze: true, clozeOptions: ['甩', '吃', '看', '聞'], word: '甩', meaning: '用力揮動，把東西丟出去。', example: '小狗洗完澡，用力把身上的水＿掉。', img: 'fling.png', options: ['甩', '海浪', '令', '落'] },
      { id: 'v-海浪', cloze: true, clozeOptions: ['海浪', '白雲', '花朵', '星星'], word: '海浪', meaning: '大洋上一波一波翻起來的水。', example: '＿＿一波一波打在沙灘上。', img: 'waves.png', options: ['海浪', '救', '大開眼界', '荷葉'] },
      { id: 'v-救', cloze: true, clozeOptions: ['救', '打', '罵', '笑'], word: '救', meaning: '幫助遇到危險的人或動物。', example: '消防員衝進火場＿人。', img: 'rescue.png', options: ['救', '植物', '等不及', '珍珠'] },
      { id: 'v-植物', cloze: true, clozeOptions: ['植物', '鉛筆', '杯子', '汽車'], word: '植物', meaning: '花、草、樹木這些會生長的東西。', example: '＿＿需要陽光和水才能長大。', img: 'plants.png', options: ['植物', '提起', '水滴', '滾來滾去'] },
      { id: 'v-提起', cloze: true, clozeOptions: ['提起', '丟掉', '忘記', '躲開'], word: '提起', meaning: '振作精神、拿出來。', example: '弟弟＿＿勇氣，第一次上台說故事。', img: 'lift-up.png', options: ['提起', '勇氣', '躺', '被'] },
      { id: 'v-勇氣', cloze: true, clozeOptions: ['勇氣', '生氣', '力氣', '香氣'], word: '勇氣', meaning: '不害怕、敢去做的力量。', example: '我鼓起＿＿，向老師說出真話。', img: 'courage.png', options: ['勇氣', '沙漠', '上次', '大圈圈'] },
      { id: 'v-沙漠', cloze: true, clozeOptions: ['沙漠', '海底', '冰箱', '教室'], word: '沙漠', meaning: '很少下雨、到處都是黃土顆粒的乾地。', example: '駱駝可以在＿＿裡走很久。', img: 'desert.png', options: ['沙漠', '令', '落', '轉'] },
      { id: 'v-令', cloze: true, clozeOptions: ['令', '把', '被', '和'], word: '令', meaning: '讓、使。', example: '這個好消息＿大家都很開心。', img: 'make.png', options: ['令', '大開眼界', '荷葉', '甩'] },
      { id: 'v-大開眼界', cloze: true, clozeOptions: ['大開眼界', '垂頭喪氣', '哭哭啼啼', '手忙腳亂'], word: '大開眼界', meaning: '看到很多沒看過的東西，增加見識。', example: '參觀博物館，讓我＿＿＿＿。', img: 'eye-opening.png', options: ['大開眼界', '等不及', '珍珠', '海浪'] },
      { id: 'v-等不及', cloze: true, clozeOptions: ['等不及', '不想去', '睡著', '忘記'], word: '等不及', meaning: '心裡好急，想馬上就做。', example: '明天要去遊樂園，我＿＿＿了！', img: 'cant-wait.png', options: ['等不及', '水滴', '滾來滾去', '救'] }
    ],
    charwords: [
      { id: 'cw-滴', char: '滴', img: 'cw-drip.png', charMeaning: '一點一點往下掉；一點點的水。', word: '滴答', meaning: '水一點一點往下掉的聲音。', example: '水龍頭沒關好，一直＿＿響。', options: ['滴答', '躺下', '珍貴', '浪花'] },
      { id: 'cw-躺', char: '躺', img: 'cw-lie-grass.png', charMeaning: '身體平放著。', word: '躺下', meaning: '把身體平平的放倒休息。', example: '我累了，想＿＿來休息。', options: ['躺下', '次序', '珠子', '救護車'] },
      { id: 'cw-次', char: '次', img: 'cw-turn.png', charMeaning: '一回；順序。', word: '次序', meaning: '誰先誰後，一個接一個排好。', example: '大家要照＿＿排隊。', options: ['次序', '落葉', '棉被', '植樹'] },
      { id: 'cw-落', char: '落', img: 'cw-fallen-leaves.png', charMeaning: '往下掉。', word: '落葉', meaning: '從樹枝上掉下來、乾乾黃黃的一片一片。', example: '秋天，地上鋪滿了＿＿。', options: ['落葉', '荷花', '轉身', '提水'] },
      { id: 'cw-荷', char: '荷', img: 'cw-lotus.png', charMeaning: '一種長在水裡的植物，夏天開大花。', word: '荷花', meaning: '長在池塘裡、夏天開的粉紅色大朵植物。', example: '夏天的池塘開滿了＿＿。', options: ['荷花', '珍貴', '甩頭', '冷漠'] },
      { id: 'cw-珍', char: '珍', img: 'cw-treasure.png', charMeaning: '寶貴的。', word: '珍貴', meaning: '很少有、很值錢、要好好保護。', example: '這張老照片很＿＿。', options: ['珍貴', '珠子', '浪花', '口令'] },
      { id: 'cw-珠', char: '珠', img: 'cw-bead.png', charMeaning: '圓圓的小顆粒。', word: '珠子', meaning: '圓圓的、可以串起來的小球。', example: '姊姊用＿＿串成一條手鍊。', options: ['珠子', '棉被', '救護車', '來得及'] },
      { id: 'cw-被', char: '被', img: 'cw-quilt.png', charMeaning: '睡覺時蓋的東西；受到。', word: '棉被', meaning: '睡覺時蓋在身上保暖的東西。', example: '冬天好冷，我蓋著厚厚的＿＿。', options: ['棉被', '轉身', '植樹', '滴答'] },
      { id: 'cw-轉', char: '轉', img: 'cw-turn-around.png', charMeaning: '繞著動；改變方向。', word: '轉身', meaning: '把整個人面向另一邊。', example: '他一＿＿，就看到了媽媽。', options: ['轉身', '甩頭', '提水', '躺下'] },
      { id: 'cw-甩', char: '甩', img: 'cw-swing-hair.png', charMeaning: '用力揮動。', word: '甩頭', meaning: '用力把腦袋左右擺。', example: '小狗一直＿＿，把水弄乾。', options: ['甩頭', '浪花', '冷漠', '次序'] },
      { id: 'cw-浪', char: '浪', img: 'cw-wave-crash.png', charMeaning: '一波一波翻起的水。', word: '浪花', meaning: '海水撞到岩石，濺起來的白色水點。', example: '海邊的＿＿好白。', options: ['浪花', '救護車', '口令', '落葉'] },
      { id: 'cw-救', char: '救', img: 'cw-ambulance.png', charMeaning: '幫忙脫離危險。', word: '救護車', meaning: '專門把病人快快送到醫院的交通工具。', example: '＿＿＿喔咿喔咿的開過去。', options: ['救護車', '植樹', '來得及', '荷花'] },
      { id: 'cw-植', char: '植', img: 'cw-plant-tree.png', charMeaning: '把樹苗種下去。', word: '植樹', meaning: '把小苗種進土裡，讓它長大。', example: '我們一起去山上＿＿。', options: ['植樹', '提水', '滴答', '珍貴'] },
      { id: 'cw-提', char: '提', img: 'cw-carry-bag.png', charMeaning: '用手拿著往上拉。', word: '提水', meaning: '用桶子裝滿，用手拎著走。', example: '爺爺到井邊＿＿澆菜。', options: ['提水', '冷漠', '躺下', '珠子'] },
      { id: 'cw-漠', char: '漠', img: 'cw-cold-face.png', charMeaning: '沒有水的大片乾地；不關心。', word: '冷漠', meaning: '對別人不理不睬、一點也不關心。', example: '看到同學跌倒，我們不可以＿＿的走開。', options: ['冷漠', '口令', '次序', '棉被'] },
      { id: 'cw-令', char: '令', img: 'cw-order.png', charMeaning: '命令；讓。', word: '口令', meaning: '大家一起照著做的話。', example: '老師喊＿＿，我們一起立正。', options: ['口令', '來得及', '落葉', '轉身'] },
      { id: 'cw-及', char: '及', img: 'cw-catch-train.png', charMeaning: '趕上；碰到。', word: '來得及', meaning: '時間還夠，趕上了。', example: '快跑，還＿＿＿搭公車！', options: ['來得及', '滴答', '荷花', '甩頭'] }
    ],
    idioms: [
      { id: 'i-落落大方', situationImg: 'id-confident-girl.png',
        anim: {
          fix: { a: { k1: ['🧒', 80, 66, 11], k2: ['👦', 93, 66, 11] }, s: { 3: [['jump', 'k1'], ['jump', 'k2']] } },
          bg: 'school', a: { a: ['👧', 45, 60, 13], b: ['🎤', 60, 55, 10], c: ['👏', 80, 65, 11] },
          s: [['小女孩第一次上台。', [['in', 'a']]],
            ['她拿起麥克風，笑著向大家問好。', [['pop', 'b'], ['bob', 'a']]],
            ['台下的同學都為她拍手。', [['in', 'c'], ['shake', 'c']]]] },
        idiom: '落落大方', char: '落', meaning: '說話、做事很自然，一點也不害羞。', example: '小美上台說故事，表現得落落大方。', situation: '小女孩第一次上台，卻笑著向大家問好。',
        fill: { options: ['姊姊第一次見到客人，卻一點也不緊張，表現得＿＿＿＿。', '弟弟躲在媽媽背後，一句話也不敢說，真是＿＿＿＿。'], clue: '提示：哪一句的人很自然、不害羞？', explain: '第一句用得對：姊姊見客人一點也不緊張。第二句的弟弟很害羞，句子說不通。' } },
      { id: 'i-掌上明珠', situationImg: 'id-beloved-daughter.png',
        anim: { bg: 'home', a: { a: ['👨', 35, 60, 13], b: ['👶', 55, 58, 11], c: ['❤️', 70, 35, 10] },
          s: [['爸爸抱著剛出生的女兒。', [['in', 'a'], ['in', 'b']]],
            ['他輕輕的哄她睡覺。', [['bob', 'b']]],
            ['爸爸好愛好愛這個女兒。', [['pop', 'c'], ['shake', 'c']]]] },
        idiom: '掌上明珠', char: '珠', meaning: '爸爸媽媽非常疼愛的女兒。', example: '小妹妹是爺爺奶奶的掌上明珠。', situation: '爸爸抱著女兒，好愛好愛她。',
        fill: { options: ['阿姨把女兒當成＿＿＿＿，每天陪她讀故事書。', '小狗把骨頭當成＿＿＿＿，每天陪它讀故事書。'], clue: '提示：這個成語是說誰？', explain: '第一句用得對：阿姨很疼愛女兒。骨頭不是女兒，也不會讀書，句子說不通。' } },
      { id: 'i-如數家珍', situationImg: 'id-dino-expert.png',
        anim: {
          fix: { a: { d2: ['🦖', 86, 52, 13] }, s: { 2: [['in', 'c'], ['pop', 'c'], ['bob', 'a'], ['mood', 'a', 'happy']], 3: [['in', 'd2'], ['wig', 'b'], ['wig', 'd2'], ['mood', 'a', 'happy']] } },
          bg: 'room', a: { a: ['🧒', 30, 62, 13], b: ['🦕', 60, 55, 13], c: ['📖', 80, 65, 10] },
          s: [['哥哥最喜歡恐龍。', [['in', 'a'], ['in', 'b']]],
            ['每一種恐龍的名字，他都記得清清楚楚。', [['pop', 'c'], ['bob', 'a']]],
            ['他一隻一隻介紹，好像在數自己的寶貝。', [['wig', 'b']]]] },
        idiom: '如數家珍', char: '珍', meaning: '說起一件事非常熟悉，好像在數自己家裡的寶貝。', example: '哥哥介紹恐龍，簡直是如數家珍。', situation: '哥哥把每一種恐龍都介紹得清清楚楚。',
        fill: { options: ['奶奶說起老家的故事，＿＿＿＿，一個也沒忘記。', '我完全不認識這些花，說起來＿＿＿＿。'], clue: '提示：哪一句的人很熟悉要說的事？', explain: '第一句用得對：奶奶對老家的事很熟悉。第二句的人完全不認識，句子說不通。' } },
      { id: 'i-轉危為安', situationImg: 'id-boat-rescue.png',
        anim: {
          fix: { a: { isl: ['🏝️', 88, 64, 22], g: ['👨', 88, 52, 10], boat: ['⛵', 40, 70, 17] }, s: { 1: [['in', 'boat'], ['in', 'a'], ['in', 'b'], ['shake', 'boat'], ['shake', 'a'], ['mood', 'a', 'sad']], 2: [['in', 'g'], ['pop', 'c'], ['mv', 'c', [46, 60, 1200]]], 3: [['out', 'b'], ['out', 'c'], ['mv', 'boat', [68, 70, 1200]], ['mv', 'a', [68, 52, 1200]], ['jump', 'g'], ['mood', 'a', 'happy']] }, at: { a: [40, 52] } },
          bg: 'sea', a: { a: ['🚣', 40, 60, 13], b: ['🌊', 60, 70, 13], c: ['🛟', 75, 45, 11] },
          s: [['小船在海上遇到大浪。', [['in', 'a'], ['in', 'b'], ['shake', 'a']]],
            ['救生員丟出救生圈。', [['pop', 'c']]],
            ['大家都平平安安的回到岸上。', [['out', 'b'], ['bob', 'a']]]] },
        idiom: '轉危為安', char: '轉', meaning: '本來很不妙的情況，後來變得沒事了。', example: '醫生努力救治，病人終於轉危為安。', situation: '小船遇到大浪，有人來幫忙，最後大家都沒事。',
        fill: { options: ['小船遇到大浪，幸好救生員趕來，大家才＿＿＿＿。', '今天天氣很好，我們開開心心的＿＿＿＿。'], clue: '提示：哪一句先有危險，後來變得沒事？', explain: '第一句用得對：先遇到大浪，後來得救了。第二句本來就沒有危險，句子說不通。' } },
      { id: 'i-語無倫次', situationImg: 'id-nervous-talk.png',
        anim: {
          fix: { a: { t: ['👩‍🏫', 14, 60, 14], k1: ['👧', 72, 62, 12], k2: ['👦', 88, 62, 12] }, s: { 1: [['bob', 't']], 3: [['shake', 'a'], ['wig', 'k1'], ['wig', 'k2'], ['mood', 'k1', 'think'], ['mood', 'k2', 'think']] } },
          bg: 'school', a: { a: ['🧑', 40, 60, 13], b: ['😰', 40, 35, 10], c: ['❓', 70, 40, 11] },
          s: [['小明被老師叫起來回答問題。', [['in', 'a']]],
            ['他太緊張了，一直冒冷汗。', [['pop', 'b'], ['shake', 'a']]],
            ['他說得亂七八糟，大家都聽不懂。', [['in', 'c'], ['wig', 'c']]]] },
        idiom: '語無倫次', char: '次', meaning: '說話亂七八糟，前後都接不起來。', example: '他太緊張了，說話語無倫次。', situation: '小明太緊張，說得亂七八糟，大家都聽不懂。',
        fill: { options: ['他嚇壞了，說起話來＿＿＿＿，大家都聽不懂。', '他說得清清楚楚、＿＿＿＿，大家都聽懂了。'], clue: '提示：這個成語是說得清楚還是亂七八糟？', explain: '第一句用得對：嚇壞了說話亂七八糟。第二句說得清清楚楚，句子說不通。' } },
      { id: 'i-見死不救', situationImg: 'id-help-puppy.png',
        anim: {
          fix: { a: { b: ['🌊', 60, 80, 18] }, s: { 3: [['bob', 'c'], ['mv', 'a', [66, 60, 1200]]] } },
          bg: 'park', a: { a: ['🐶', 60, 70, 11], b: ['💧', 60, 75, 13], c: ['🧒', 30, 60, 13] },
          s: [['小狗掉進水池裡，汪汪叫。', [['in', 'b'], ['in', 'a'], ['shake', 'a']]],
            ['小男孩看見了，趕快跑過去。', [['in', 'c'], ['mv', 'c']]],
            ['他沒有走開，伸手把小狗抱上來。', [['bob', 'a']]]] },
        idiom: '見死不救', char: '救', meaning: '看到別人有危險，卻不去幫忙。', example: '看到小貓卡在水溝裡，我們不能見死不救。', situation: '小狗掉進水池，小男孩沒有走開，趕快去幫忙。',
        fill: { options: ['看到有人跌進水溝，我們不能＿＿＿＿，要趕快找大人幫忙。', '看到有人跌進水溝，他馬上衝過去幫忙，真是＿＿＿＿。'], clue: '提示：這個成語是有幫忙還是沒有幫忙？', explain: '第一句用得對：我們不能不幫忙。第二句的人馬上去幫忙，句子說不通。' } }
    ],
    fix: [
      { id: 'fx-滴', char: '滴', wrong: '摘', sentence: '雨停了，屋簷還在滴水。', options: ['滴', '摘', '敵'], clue: '這裡是說水一點一點往下掉，想一想，哪一個字的左邊是三點水？', explain: '要改成「滴」。水往下掉是「滴水」；「摘」是用手拿下來的摘。' },
      { id: 'fx-躺', char: '躺', wrong: '趟', sentence: '爸爸躺在沙發上看報紙。', options: ['躺', '趟', '淌'], clue: '這裡是說身體平放，想一想，哪一個字的左邊是身字旁？', explain: '要改成「躺」。身體平放是「躺」；「趟」是走一趟的趟。' },
      { id: 'fx-次', char: '次', wrong: '欠', sentence: '這是我第二次去動物園。', options: ['次', '欠', '吹'], clue: '這裡是說第幾回，想一想，哪一個字的左邊有兩點？', explain: '要改成「次」。第幾回是「第二次」；「欠」是欠錢的欠。' },
      { id: 'fx-落', char: '落', wrong: '洛', sentence: '秋天到了，樹葉紛紛落下。', options: ['落', '洛', '路'], clue: '這裡是說葉子往下掉，想一想，哪一個字的上面是草字頭？', explain: '要改成「落」。葉子往下掉是「落下」；「洛」上面沒有草字頭。' },
      { id: 'fx-荷', char: '荷', wrong: '何', sentence: '青蛙坐在荷葉上唱歌。', options: ['荷', '何', '河'], clue: '這裡是說池塘裡的植物，想一想，哪一個字的上面是草字頭？', explain: '要改成「荷」。池塘的植物是「荷葉」；「何」是為何的何。' },
      { id: 'fx-珍', char: '珍', wrong: '診', sentence: '這張全家福照片很珍貴。', options: ['珍', '診', '趁'], clue: '這裡是說很寶貴，想一想，哪一個字的左邊是玉字旁？', explain: '要改成「珍」。很寶貴是「珍貴」；「診」是看病的診。' },
      { id: 'fx-珠', char: '珠', wrong: '株', sentence: '姊姊用小珠子串手鍊。', options: ['珠', '株', '蛛'], clue: '這裡是說圓圓的小球，想一想，哪一個字的左邊是玉字旁？', explain: '要改成「珠」。圓圓的小球是「珠子」；「株」是一株花的株。' },
      { id: 'fx-被', char: '被', wrong: '波', sentence: '冬天晚上，我蓋著厚棉被睡覺。', options: ['被', '波', '披'], clue: '這裡是說睡覺蓋的東西，想一想，哪一個字的左邊是衣字旁？', explain: '要改成「被」。睡覺蓋的是「棉被」；「波」是水波的波。' },
      { id: 'fx-轉', char: '轉', wrong: '傳', sentence: '聽到有人叫我，我馬上轉頭看。', options: ['轉', '傳', '磚'], clue: '這裡是說把頭換個方向，想一想，哪一個字的左邊是車字旁？', explain: '要改成「轉」。把頭換方向是「轉頭」；「傳」是傳球的傳。' },
      { id: 'fx-甩', char: '甩', wrong: '用', sentence: '小狗把身上的水甩乾。', options: ['甩', '用', '角'], clue: '這裡是說用力揮動，想一想，哪一個字的最後一筆往右彎出去？', explain: '要改成「甩」。用力揮動是「甩」；「用」是使用的用。' },
      { id: 'fx-浪', char: '浪', wrong: '狼', sentence: '海邊的浪花白白的。', options: ['浪', '狼', '朗'], clue: '這裡是說海水翻起來，想一想，哪一個字的左邊是三點水？', explain: '要改成「浪」。海水翻起來是「浪花」；「狼」是一種動物。' },
      { id: 'fx-救', char: '救', wrong: '球', sentence: '救護車很快就開到了。', options: ['救', '球', '求'], clue: '這裡是說載病人的車，想一想，哪一個字的右邊是反文旁？', explain: '要改成「救」。載病人的車是「救護車」；「球」是皮球的球。' },
      { id: 'fx-植', char: '植', wrong: '值', sentence: '花園裡種了好多植物。', options: ['植', '值', '直'], clue: '這裡是說花草樹木，想一想，哪一個字的左邊是木字旁？', explain: '要改成「植」。花草樹木是「植物」；「值」是值日生的值。' },
      { id: 'fx-提', char: '提', wrong: '題', sentence: '哥哥幫奶奶提很重的袋子。', options: ['提', '題', '堤'], clue: '這裡是說用手拿著，想一想，哪一個字的左邊是手的樣子？', explain: '要改成「提」。用手拿著是「提」；「題」是題目的題。' },
      { id: 'fx-漠', char: '漠', wrong: '模', sentence: '沙漠裡很少下雨。', options: ['漠', '模', '摸'], clue: '這裡是說很乾的大片土地，想一想，哪一個字的左邊是三點水？', explain: '要改成「漠」。很乾的大片土地是「沙漠」；「模」是模型的模。' },
      { id: 'fx-令', char: '令', wrong: '今', sentence: '老師喊口令，大家一起立正。', options: ['令', '今', '冷'], clue: '這裡是說大家照著做的話，想一想，哪一個字的下面有直直往下的一筆？', explain: '要改成「令」。大家照著做的話是「口令」；「今」是今天的今。' },
      { id: 'fx-及', char: '及', wrong: '乃', sentence: '快跑，還來得及搭上公車！', options: ['及', '乃', '級'], clue: '這裡是說趕得上，想一想，哪一個字的右下多了一筆捺？', explain: '要改成「及」。趕得上是「來得及」；「乃」沒有右下的捺。' }
    ],
    similar: [
      { id: 's1', meaning: '「水＿」是一點一點落下來的水。', sentence: '窗戶上有好多小水＿。', frame: '水＿', options: ['滴', '摘'], answer: '滴', clue: '提示：這個字的左邊是三點水。', explain: '答案是「滴」；「摘」是用手拿下來的摘，左邊是提手旁。' },
      { id: 's2', meaning: '「＿下」是用手把花或果子拿下來。', sentence: '我們去果園＿下好多蘋果。', frame: '＿下', options: ['摘', '滴'], answer: '摘', clue: '提示：這個字的左邊是提手旁。', explain: '答案是「摘」；「滴」是水滴的滴，左邊是三點水。' },
      { id: 's3', meaning: '「＿子」是圓圓的、可以串起來的小球。', sentence: '姊姊用＿子做手鍊。', frame: '＿子', options: ['珠', '株'], answer: '珠', clue: '提示：這個字的左邊是玉字旁。', explain: '答案是「珠」；「株」是一株花的株，左邊是木字旁。' },
      { id: 's4', meaning: '「一＿玫瑰」是說一棵玫瑰花。', sentence: '花盆裡有一＿玫瑰。', frame: '一＿玫瑰', options: ['株', '珠'], answer: '株', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「株」；「珠」是珍珠的珠，左邊是玉字旁。' },
      { id: 's5', meaning: '「棉＿」是睡覺時蓋在身上保暖的東西。', sentence: '冬天要蓋厚厚的棉＿。', frame: '棉＿', options: ['被', '波'], answer: '被', clue: '提示：這個字的左邊是衣字旁。', explain: '答案是「被」；「波」是水波的波，左邊是三點水。' },
      { id: 's6', meaning: '「＿浪」是水面一起一伏的樣子。', sentence: '湖面上的＿浪閃閃發亮。', frame: '＿浪', options: ['波', '被'], answer: '波', clue: '提示：這個字的左邊是三點水。', explain: '答案是「波」；「被」是棉被的被，左邊是衣字旁。' },
      { id: 's7', meaning: '「＿身」是把身體換到另一個方向。', sentence: '他一＿身就跑走了。', frame: '＿身', options: ['轉', '傳'], answer: '轉', clue: '提示：這個字的左邊是車字旁。', explain: '答案是「轉」；「傳」是傳話的傳，左邊是人字旁。' },
      { id: 's8', meaning: '「＿話」是把聽到的話告訴下一個人。', sentence: '我們來玩＿話遊戲。', frame: '＿話', options: ['傳', '轉'], answer: '傳', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「傳」；「轉」是轉身的轉，左邊是車字旁。' },
      { id: 's9', meaning: '「海＿」是海水一波一波翻起來。', sentence: '海＿打在沙灘上。', frame: '海＿', options: ['浪', '狼'], answer: '浪', clue: '提示：這個字的左邊是三點水。', explain: '答案是「浪」；「狼」是一種動物，左邊是犬字旁。' },
      { id: 's10', meaning: '「野＿」是住在山林裡、很兇的動物。', sentence: '大野＿想吃小羊。', frame: '野＿', options: ['狼', '浪'], answer: '狼', clue: '提示：這個字的左邊是犬字旁。', explain: '答案是「狼」；「浪」是海浪的浪，左邊是三點水。' },
      { id: 's11', meaning: '「＿物」是花、草、樹木。', sentence: '＿物需要陽光和水。', frame: '＿物', options: ['植', '值'], answer: '植', clue: '提示：這個字的左邊是木字旁。', explain: '答案是「植」；「值」是值日生的值，左邊是人字旁。' },
      { id: 's12', meaning: '「＿日生」是輪到負責班上工作的同學。', sentence: '今天輪到我當＿日生。', frame: '＿日生', options: ['值', '植'], answer: '值', clue: '提示：這個字的左邊是人字旁。', explain: '答案是「值」；「植」是植物的植，左邊是木字旁。' }
    ],
    listen: [
      { id: 'l1', text: '一顆一顆圓圓的、透明的小液體。', answer: 0, options: [{ text: '水滴', img: 'water-drop.png' }, { text: '珍珠', img: 'pearl.png' }, { text: '海浪', img: 'waves.png' }, { text: '沙漠', img: 'desert.png' }] },
      { id: 'l2', text: '池塘裡蓮花那又大又圓的綠色部分，像一把小傘。', answer: 0, options: [{ text: '荷葉', img: 'lotus-leaf.png' }, { text: '植物', img: 'plants.png' }, { text: '水滴', img: 'water-drop.png' }, { text: '大圈圈', img: 'big-circle.png' }] },
      { id: 'l3', text: '在貝殼裡長出來、圓圓亮亮的寶石。', answer: 0, options: [{ text: '珍珠', img: 'pearl.png' }, { text: '荷葉', img: 'lotus-leaf.png' }, { text: '海浪', img: 'waves.png' }, { text: '勇氣', img: 'courage.png' }] },
      { id: 'l4', text: '用力揮動，把東西丟出去。', answer: 0, options: [{ text: '甩', img: 'fling.png' }, { text: '躺', img: 'lie-down.png' }, { text: '救', img: 'rescue.png' }, { text: '落', img: 'fall.png' }] },
      { id: 'l5', text: '大洋上一波一波翻起來的水。', answer: 0, options: [{ text: '海浪', img: 'waves.png' }, { text: '沙漠', img: 'desert.png' }, { text: '水滴', img: 'water-drop.png' }, { text: '轉', img: 'spin.png' }] },
      { id: 'l6', text: '不害怕、敢去做的力量。', answer: 0, options: [{ text: '勇氣', img: 'courage.png' }, { text: '等不及', img: 'cant-wait.png' }, { text: '提起', img: 'lift-up.png' }, { text: '令', img: 'make.png' }] },
      { id: 'l7', text: '很少下雨、到處都是黃土顆粒的乾地。', answer: 0, options: [{ text: '沙漠', img: 'desert.png' }, { text: '海浪', img: 'waves.png' }, { text: '植物', img: 'plants.png' }, { text: '荷葉', img: 'lotus-leaf.png' }] },
      { id: 'l8', text: '看到很多沒看過的東西，增加見識。', answer: 0, options: [{ text: '大開眼界', img: 'eye-opening.png' }, { text: '滾來滾去', img: 'rolling.png' }, { text: '等不及', img: 'cant-wait.png' }, { text: '上次', img: 'last-time.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '動作', noun: '接著說' },
      pickName: '看圖選一選', pickSay: '看圖，選出合適的詞，說說看。',
      /* 短語一：Ａ來Ａ去（課文的「滾來滾去」） */
      intro: { example: '游來游去', img: 'ph-fish-swim.png',
        parts: [{ text: '游來', role: '動作' }, { text: '游去', role: '再說一次' }],
        explain: '同一個動作說兩次，中間用「來」和「去」，表示一直做、到處做。' },
      pick: [
        { id: 'ph1', img: 'ph-fish-swim.png', before: '魚兒在水裡', join: '', noun: '，好快樂', ask: '魚兒在水裡做什麼', look: '再看看圖片，魚兒在水裡東游西游。', options: ['游來游去', '飛來飛去', '跳來跳去', '滾來滾去'], clue: '提示：魚兒在水裡怎麼動？', explain: '答案是「游來游去」，是「魚兒在水裡游來游去，好快樂」。' },
        { id: 'ph2', img: 'ph-bird-fly.png', before: '小鳥在天空', join: '', noun: '，唱著歌', ask: '小鳥在天空做什麼', look: '再看看圖片，小鳥張開翅膀在天上繞圈。', options: ['飛來飛去', '游來游去', '滾來滾去', '走來走去'], clue: '提示：小鳥用翅膀。', explain: '答案是「飛來飛去」，是「小鳥在天空飛來飛去，唱著歌」。' },
        { id: 'ph3', img: 'ph-ball-roll.png', before: '皮球在地上', join: '', noun: '，停不下來', ask: '皮球在地上怎麼樣', look: '再看看圖片，皮球在地上一圈一圈轉著跑。', options: ['滾來滾去', '飛來飛去', '游來游去', '跳來跳去'], clue: '提示：圓圓的皮球在地上怎麼動？', explain: '答案是「滾來滾去」，是「皮球在地上滾來滾去，停不下來」。' },
        { id: 'ph4', img: 'ph-rabbit-jump.png', before: '小兔子在草地上', join: '', noun: '，真可愛', ask: '小兔子在草地上做什麼', look: '再看看圖片，小兔子一蹦一蹦的。', options: ['跳來跳去', '游來游去', '飛來飛去', '滾來滾去'], clue: '提示：兔子用後腳一蹦一蹦。', explain: '答案是「跳來跳去」，是「小兔子在草地上跳來跳去，真可愛」。' },
        { id: 'ph5', img: 'ph-pace.png', before: '爸爸在門口', join: '', noun: '，等著媽媽回家', ask: '爸爸在門口做什麼', look: '再看看圖片，爸爸在門口一下走過來、一下走過去。', options: ['走來走去', '游來游去', '飛來飛去', '滾來滾去'], clue: '提示：爸爸用腳一步一步。', explain: '答案是「走來走去」，是「爸爸在門口走來走去，等著媽媽回家」。' },
        { id: 'ph6', img: 'ph-kids-run.png', before: '小朋友在操場上', join: '', noun: '，玩得好開心', ask: '小朋友在操場上做什麼', look: '再看看圖片，小朋友在操場上快快的追來追去。', options: ['跑來跑去', '游來游去', '滾來滾去', '飛來飛去'], clue: '提示：小朋友跑得很快。', explain: '答案是「跑來跑去」，是「小朋友在操場上跑來跑去，玩得好開心」。' }
      ],
      say: [],
      /* 第二個短語：Ａ哪Ａ（課文的「轉哪轉」） */
      phrase2: {
        intro: { example: '轉哪轉', img: 'pq-spin-top.png',
          parts: [{ text: '轉哪', role: '動作' }, { text: '轉', role: '再說一次' }],
          explain: '把動作說兩次，中間加「哪」，表示一直做、做了很久。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-spin-top.png', before: '陀螺在地上', join: '', noun: '', ask: '陀螺在地上怎麼樣', look: '再看看圖片，陀螺在地上一圈又一圈。', options: ['轉哪轉', '等哪等', '找哪找', '走哪走'], clue: '提示：陀螺一圈一圈動。', explain: '答案是「轉哪轉」，完整的句子是「陀螺在地上轉哪轉」。' },
          { id: 'p2-pq2', img: 'pq-wait-bus.png', before: '我在車站', join: '', noun: '，公車終於來了', ask: '我在車站做什麼', look: '再看看圖片，小孩在站牌下看著手錶。', options: ['等哪等', '轉哪轉', '划哪划', '找哪找'], clue: '提示：公車還沒來。', explain: '答案是「等哪等」，完整的句子是「我在車站等哪等，公車終於來了」。' },
          { id: 'p2-pq3', img: 'pq-find-toy.png', before: '弟弟', join: '', noun: '，還是找不到玩具車', ask: '弟弟在做什麼', look: '再看看圖片，弟弟趴在床底下東看西看。', options: ['找哪找', '等哪等', '轉哪轉', '划哪划'], clue: '提示：玩具車不見了。', explain: '答案是「找哪找」，完整的句子是「弟弟找哪找，還是找不到玩具車」。' },
          { id: 'p2-pq4', img: 'pq-long-walk.png', before: '我們', join: '', noun: '，終於走到山頂', ask: '我們怎麼到山頂', look: '再看看圖片，一家人沿著山路一步一步往上。', options: ['走哪走', '划哪划', '等哪等', '轉哪轉'], clue: '提示：用腳一步一步。', explain: '答案是「走哪走」，完整的句子是「我們走哪走，終於走到山頂」。' },
          { id: 'p2-pq5', img: 'pq-row-boat.png', before: '小熊在湖上', join: '', noun: '，划到了對岸', ask: '小熊在湖上做什麼', look: '再看看圖片，小熊拿著槳坐在小船上。', options: ['划哪划', '找哪找', '走哪走', '等哪等'], clue: '提示：小熊拿著槳。', explain: '答案是「划哪划」，完整的句子是「小熊在湖上划哪划，划到了對岸」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-spin-top.png', parts: ['轉哪', '轉'] },
          { id: 'pq2', img: 'pq-wait-bus.png', parts: ['等哪', '等'] },
          { id: 'pq3', img: 'pq-find-toy.png', parts: ['找哪', '找'] },
          { id: 'pq4', img: 'pq-long-walk.png', parts: ['走哪', '走'] },
          { id: 'pq5', img: 'pq-row-boat.png', parts: ['划哪', '划'] }
        ]
      },
      words: [
        { word: '大開眼界', meaning: '看到很多沒看過的東西，增加見識。', img: 'eye-opening.png' },
        { word: '等不及', meaning: '心裡好急，想馬上就做。', img: 'cant-wait.png' }
      ],
      choose: [
        { id: 'pw1', word: '大開眼界', options: ['第一次去海洋館，看到好多奇怪的魚，讓我大開眼界。', '我每天都走同一條路上學，真是大開眼界。'], clue: '提示：想一想，「大開眼界」是不是看到很多沒看過的東西？', explain: '第一句用得對：海洋館裡有好多沒看過的魚。每天走同一條路很平常。' },
        { id: 'pw2', word: '等不及', options: ['明天就要去露營了，我等不及想出發。', '我很討厭看牙醫，等不及想去看牙醫。'], clue: '提示：想一想，「等不及」是不是很想馬上去做？', explain: '第一句用得對：很想快點去露營。討厭的事不會想馬上去做。' }
      ],
      make: [
        { id: 'pm1', word: '大開眼界', clue: '提示：想想看，去哪裡看到很多沒看過的東西？', model: '參觀科學館，讓我大開眼界。' },
        { id: 'pm2', word: '等不及', clue: '提示：想想看，有什麼事讓你好想馬上去做？', model: '聽說今天有點心，我等不及要下課了。' }
      ]
    },
    pattern: [
      { key: 'bei', id: 'bi', title: '……被……', img: 'bei.png',
        meaning: '「被」後面說是誰做了動作，前面的人或東西就是受到這個動作的。',
        examples: ['我的帽子被風吹走了。'],
        match: [
          { id: 'pt-bi-m1', img: 'pt-cake-eaten.png', front: '桌上的蛋糕', options: ['被弟弟吃光了。', '蛋糕是甜的。', '被很蛋糕。'], clue: '提示：蛋糕怎麼了？是誰做的？', explain: '答案是「被弟弟吃光了」：說出是誰把蛋糕吃光。' },
          { id: 'pt-bi-m2', img: 'pt-kite-wind.png', front: '我的風箏', options: ['被大風吹走了。', '風箏在天上。', '被很風箏。'], clue: '提示：風箏怎麼了？是什麼讓它這樣？', explain: '答案是「被大風吹走了」：說出是大風把風箏吹走。' },
          { id: 'pt-bi-m3', img: 'pt-dog-bath.png', front: '小狗', options: ['被姊姊洗得乾乾淨淨。', '把姊姊洗得乾乾淨淨。', '被骨頭吃得乾乾淨淨。'], clue: '提示：小狗怎麼了？是誰幫牠的？', explain: '答案是「被姊姊洗得乾乾淨淨」：說出是姊姊幫小狗洗澡。' }
        ],
        conj: [
          { id: 'pt-bi-c1', full: '花瓶被小貓打破了。', img: 'pt-broken-vase.png', sentence: '花瓶＿小貓打破了。', options: ['……被……', '……像……一樣……', '如果……，就……'], clue: '提示：花瓶受到小貓的動作。數數看有幾個空格。', explain: '答案是「……被……」：花瓶被小貓打破。' },
          { id: 'pt-bi-c2', full: '樹葉被秋風吹落了。', img: 'pt-autumn-leaves.png', sentence: '樹葉＿秋風吹落了。', options: ['……被……', '……像……一樣……', '如果……，就……'], clue: '提示：樹葉受到秋風的動作。數數看有幾個空格。', explain: '答案是「……被……」：樹葉被秋風吹落。' },
          { id: 'pt-bi-c3', full: '我的圖畫被老師貼在牆上。', img: 'pt-drawing-wall.png', sentence: '我的圖畫＿老師貼在牆上。', options: ['……被……', '……像……一樣……', '如果……，就……'], clue: '提示：圖畫受到老師的動作。數數看有幾個空格。', explain: '答案是「……被……」：圖畫被老師貼起來。' }
        ],
        half: [
          { id: 'pt-bi-h1', front: '我的鉛筆', clue: '提示：鉛筆怎麼了？是誰做的？記得要說「被」。', model: '被同學借走了。' },
          { id: 'pt-bi-h2', front: '地上的垃圾', clue: '提示：垃圾怎麼了？是誰做的？記得要說「被」。', model: '被清潔隊員掃乾淨了。' }
        ],
        whole: [
          { id: 'pt-bi-w1', clue: '提示：先說一樣東西，再用「被」說是誰對它做了什麼。', model: '我的玩具被小狗咬壞了。' }
        ] },
      { key: 'xiangyiyang', id: 'xy', title: '……像……一樣……', img: 'xiangyiyang.png',
        meaning: '用「像」和「一樣」把一樣東西比成另一樣東西，讓人更容易想像。',
        examples: ['弟弟跑起來像小鹿一樣輕快。'],
        match: [
          { id: 'pt-xy-m1', img: 'pt-cold-wind.png', front: '冬天的風', options: ['像冰塊一樣冷。', '像火爐一樣熱。', '像棉被一樣暖。'], clue: '提示：冬天的風摸起來像什麼？', explain: '答案是「像冰塊一樣冷」：把風比成冰塊。' },
          { id: 'pt-xy-m2', img: 'pt-bright-eyes.png', front: '妹妹的眼睛', options: ['像星星一樣亮。', '妹妹有眼睛。', '像很眼睛。'], clue: '提示：眼睛亮亮的，像什麼？', explain: '答案是「像星星一樣亮」：把眼睛比成星星。' },
          { id: 'pt-xy-m3', img: 'pt-red-face.png', front: '她的臉紅紅的，', options: ['像蘋果一樣可愛。', '像黃瓜一樣細長。', '像石頭一樣硬。'], clue: '提示：紅紅的臉像什麼水果？', explain: '答案是「像蘋果一樣可愛」：把臉比成蘋果。' }
        ],
        conj: [
          { id: 'pt-xy-c1', full: '爸爸的手像熊掌一樣寬大。', img: 'pt-big-hand.png', sentence: '爸爸的手＿熊掌＿＿寬大。', options: ['……像……一樣……', '……被……', '如果……，就……'], clue: '提示：把爸爸的手比成熊掌。數數看有幾個空格。', explain: '答案是「……像……一樣……」：爸爸的手像熊掌一樣寬大。' },
          { id: 'pt-xy-c2', full: '天上的白雲像棉花糖一樣柔軟。', img: 'pt-cotton-cloud.png', sentence: '天上的白雲＿棉花糖＿＿柔軟。', options: ['……像……一樣……', '……被……', '如果……，就……'], clue: '提示：把白雲比成棉花糖。數數看有幾個空格。', explain: '答案是「……像……一樣……」：白雲像棉花糖一樣柔軟。' },
          { id: 'pt-xy-c3', full: '他跑得像一陣風一樣飛快。', img: 'pt-run-wind.png', sentence: '他跑得＿一陣風＿＿飛快。', options: ['……像……一樣……', '……被……', '如果……，就……'], clue: '提示：把跑步比成風。數數看有幾個空格。', explain: '答案是「……像……一樣……」：他跑得像風一樣飛快。' }
        ],
        half: [
          { id: 'pt-xy-h1', front: '夏天的太陽', clue: '提示：太陽熱熱的，像什麼？記得要說「像」和「一樣」。', model: '像火爐一樣熱呼呼的。' },
          { id: 'pt-xy-h2', front: '奶奶的笑容', clue: '提示：奶奶的笑容讓人覺得怎麼樣？記得要說「像」和「一樣」。', model: '像陽光一樣溫暖。' }
        ],
        whole: [
          { id: 'pt-xy-w1', clue: '提示：選一樣東西，用「像」和「一樣」把它比成另一樣東西。', model: '小貓的毛像絲綢一樣滑溜溜。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'simile', name: '譬喻', meaning: '用「像」、「好像」把一樣東西比成另一樣東西，讓人更容易想像。', example: '課文把落在荷葉上的小水滴，比成圓圓亮亮的珍珠。',
          show: { sentence: '小水滴圓圓的，像一顆小珍珠。' },
          yesno: [
            { id: 'rh-si-y1', sentence: '荷葉圓圓的，像一把綠色的小傘。', answer: true, clue: '提示：這句話有沒有把荷葉比成另一樣東西？', explain: '是譬喻：把荷葉比成一把小傘。' },
            { id: 'rh-si-y2', sentence: '池塘裡有荷葉。', answer: false, clue: '提示：這句話有沒有用「像」把東西比成別的東西？', explain: '不是譬喻：這句話只是說池塘裡有荷葉。' }
          ],
          pick: [
            { id: 'rh-si-p1', options: ['雨點落下來，像一顆顆小豆子。', '外面在下雨。'], clue: '提示：哪一句用了「像」，把雨點比成別的東西？', explain: '「像一顆顆小豆子」是譬喻：把雨點比成豆子。' },
            { id: 'rh-si-p2', options: ['沙漠裡的沙子，像一片金色的大海。', '沙漠裡有很多沙子。'], clue: '提示：哪一句把沙子比成另一樣東西？', explain: '「像一片金色的大海」是譬喻：把沙漠比成大海。' },
            { id: 'rh-si-p3', options: ['海浪衝過來，像一群奔跑的白馬。', '海浪衝過來了。', '海浪很大。'], clue: '提示：哪一句用「像」把海浪比成別的東西？', explain: '「像一群奔跑的白馬」是譬喻：把海浪比成白馬。' },
            { id: 'rh-si-p4', options: ['風車轉個不停，像一朵開著的花。', '風車在轉。', '我有一個風車。'], clue: '提示：哪一句把風車比成另一樣東西？', explain: '「像一朵開著的花」是譬喻：把風車比成花。' },
            { id: 'rh-si-p5', options: ['花海好大，像一條彩色的地毯。', '這裡有很多花。', '花很漂亮。', '我喜歡花。'], clue: '提示：哪一句用「像」把花海比成別的東西？', explain: '「像一條彩色的地毯」是譬喻：把花海比成地毯。' },
            { id: 'rh-si-p6', options: ['白雲軟軟的，像一團棉花糖。', '天上有白雲。', '白雲飄走了。', '今天是晴天。'], clue: '提示：哪一句把白雲比成另一樣東西？', explain: '「像一團棉花糖」是譬喻：把白雲比成棉花糖。' }
          ] },
        { key: 'personify', name: '擬人', meaning: '把動物、植物或東西寫得像人一樣，會說話、會做人才會做的事。', example: '課文裡的小水滴會說故事、會害怕，還會手拉著手，雲和太陽也像家人一樣照顧他。',
          show: { sentence: '小雨滴開心的唱著歌。', mark: ['開心的唱著歌'] },
          yesno: [
            { id: 'rh-pe-y1', sentence: '太陽公公對著大地微笑。', answer: true, mark: ['微笑'], clue: '提示：太陽會不會像人一樣微笑？', explain: '是擬人：太陽不會微笑，這句把太陽寫得像人一樣。' },
            { id: 'rh-pe-y2', sentence: '今天的太陽很大。', answer: false, clue: '提示：這句話裡的太陽，有沒有做人才會做的事？', explain: '不是擬人：只是說太陽很大。' }
          ],
          pick: [
            { id: 'rh-pe-p1', options: ['小花向蝴蝶揮揮手。', '花園裡有小花。'], mark: ['揮揮手'], clue: '提示：哪一句的小花像人一樣會揮手？', explain: '「小花向蝴蝶揮揮手」是擬人。' },
            { id: 'rh-pe-p2', options: ['星星眨著眼睛說晚安。', '天上有星星。'], mark: ['眨著眼睛說晚安'], clue: '提示：哪一句的星星像人一樣會說話？', explain: '「星星眨著眼睛說晚安」是擬人。' },
            { id: 'rh-pe-p3', options: ['小河一邊跑一邊哼著歌。', '小河的水在流。', '小河很長。'], mark: ['哼著歌'], clue: '提示：哪一句的小河像人一樣會哼歌？', explain: '「小河一邊跑一邊哼著歌」是擬人。' },
            { id: 'rh-pe-p4', options: ['大樹張開手臂抱住小鳥。', '樹上有小鳥。', '大樹很高。'], mark: ['張開手臂抱住小鳥'], clue: '提示：哪一句的大樹像人一樣會抱東西？', explain: '「大樹張開手臂抱住小鳥」是擬人。' },
            { id: 'rh-pe-p5', options: ['風伯伯在窗外敲門。', '外面在颳風。', '風很大。', '窗戶關起來了。'], mark: ['在窗外敲門'], clue: '提示：哪一句的風像人一樣會敲門？', explain: '「風伯伯在窗外敲門」是擬人。' },
            { id: 'rh-pe-p6', options: ['小草伸伸懶腰醒過來。', '地上長了小草。', '小草是綠色的。', '小草很矮。'], mark: ['伸伸懶腰醒過來'], clue: '提示：哪一句的小草像人一樣會伸懶腰？', explain: '「小草伸伸懶腰醒過來」是擬人。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '月亮彎彎的，像一艘小船。', answer: '譬喻', clue: '提示：這句話有沒有把月亮比成別的東西？', explain: '答案是「譬喻」：把月亮比成小船。' },
        { id: 'rh2', sentence: '弟弟的臉紅得像番茄。', answer: '譬喻', clue: '提示：這句話有沒有用「像」？', explain: '答案是「譬喻」：把弟弟的臉比成番茄。' },
        { id: 'rh3', sentence: '雲媽媽溫柔的抱著小水滴。', answer: '擬人', mark: ['溫柔的抱著'], clue: '提示：雲會不會像人一樣抱東西？', explain: '答案是「擬人」：把雲寫得像媽媽一樣。' },
        { id: 'rh4', sentence: '小蝸牛背著房子去散步。', answer: '擬人', mark: ['去散步'], clue: '提示：蝸牛會不會像人一樣去散步？', explain: '答案是「擬人」：把蝸牛寫得像人一樣。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.E02 = d; }
})(this);

/* 五下（康軒）第 2 課字詞練習（公開、不加密）。句子和解釋都是 Claude 自己寫的，沒有課本原文。
   生字、語詞：options 的第一個是正確答案（作答時會打亂）。 */
(function (root) {
  var d = {
    /* 人事時地物（課文地圖的第二步）：選項第一個是答案，只放短短的答案和段落號碼 */
    wh: [
      { id: 'wh-ren', key: '人', options: ['齊景公、晏子、養馬人', '邱吉爾、艾森豪', '孫悟空、如來佛', '小青蛙、海龜'], paras: [1, 3], why: '故事裡有愛馬的景公、聰明的晏子，和差點被處死的養馬人。' },
      { id: 'wh-shi', key: '事', options: ['晏子用聰明的話救了養馬人', '景公教大家養馬', '養馬人去旅行', '大臣們比賽騎馬'], paras: [3, 6], why: '晏子故意說出三條罪，讓景公明白殺人的後果，放了養馬人。' },
      { id: 'wh-time', key: '時', options: ['春秋時代，景公的愛馬病死後', '中秋節晚上', '現代的學校裡', '下雪的冬天'], paras: [1, 2], why: '故事發生在春秋時代，景公心愛的馬死掉以後。' },
      { id: 'wh-di', key: '地', options: ['齊國的朝廷', '海邊沙灘', '動物園', '太空站'], paras: [1, 3], why: '景公是齊國國君，事情發生在大臣們都在的朝廷上。' },
      { id: 'wh-wu', key: '物', options: ['景公心愛的馬', '月餅、燈籠', '紙條、黑板', '火箭、太空船'], paras: [2, 2], why: '一切都從景公最喜歡的那匹馬病死開始。' }
    ],
    quizLevels: { qa: 'extract', qb: 'extract', qc: 'extract', qd: 'extract', qe: 'extract', qf: 'extract', qg: 'extract', qh: 'extract', qi: 'interpret', qj: 'infer',
      k1: 'evaluate', k2: 'evaluate' },
    quizHelp: {
      qi: { think: ['第二條和第三條罪，說的是誰會被別人看不起？', '真正會失去人民信任的是養馬人，還是景公？'], why: '三條罪表面上在罵養馬人，其實是提醒景公：為了馬殺人，人民和別國都會看不起他。' },
      qj: { think: ['景公那時候心情怎麼樣？', '一個人正在生氣時，聽得進別人的反對嗎？'], why: '景公正在氣頭上，直接反對可能讓他更生氣，所以晏子換個方式，讓他自己想通。' }
    },
    talkChoices: {
      k1: { good: ['我覺得晏子很聰明，因為他用委婉的方法救了人。', '晏子很勇敢，大家都不敢說話時，只有他站出來。'], bad: ['我覺得晏子是齊國人，他在景公身邊當大臣。', '我覺得景公很愛馬，因為他在宮中養了快四千匹馬。'], why: '題目問晏子是怎樣的人、為什麼。「他在景公身邊當大臣」只說身分；「景公很愛馬」說的不是晏子。' },
      k2: { good: ['我會小聲的跟他說，下次可以換個方法試試看。', '我會先誇他的優點，再提醒他哪裡可以改。'], bad: ['我會當著大家的面說：「你怎麼這麼笨啦！」', '我會假裝什麼都沒看到，因為說了他可能不高興。'], why: '委婉是好好說，讓人聽得進去。「怎麼這麼笨」很傷人；「假裝什麼都沒看到」沒有提醒朋友。' }
    },
    hanzi: [
      { id: 'h-匹', combo: { type: '象形字', pict: '像一捲布摺疊起來的樣子，古時候用來計算布，後來也用來計算馬。' }, char: '匹', zhuyin: 'ㄆㄧ', radical: '匸', strokes: 4, words: ['匹', '一匹馬'], say: '匹，一匹馬的匹', cloze: '一＿馬', img: 'horse-unit.png', options: ['匹', '四', '區', '巨'], clue: '這個字只有四畫，外面是右邊開口的框，裡面是「儿」。', explain: '答案是「匹」；「四」是四面都圍起來的，「區」的裡面是三個「口」，「巨」的裡面是「コ」的樣子。', parts: ['匸', '儿'], story: '外面像一個右邊開口的框，裡面是「儿」。計算馬的時候說「一匹馬」。', sentence: '草原上有一匹白馬在奔跑。' },
      { id: 'h-怒', combo: { layout: 'tb', parts: [['奴', 's', ''], ['心', 'm', '心情']] }, char: '怒', zhuyin: 'ㄋㄨˋ', radical: '心', strokes: 9, words: ['怒氣', '憤怒'], say: '怒，憤怒的怒', cloze: '憤＿', img: 'angry.png', options: ['怒', '努', '奴', '恕'], clue: '這個字的上面是「奴」，下面是「心」。', explain: '答案是「怒」；「努」的下面是「力」，「奴」的下面沒有東西，「恕」的上面是「如」。', parts: ['奴', '心'], story: '上面的「奴」念起來有點像這個字，下面是心。心裡火氣很大，就是「怒」。', sentence: '聽到這個消息，大家都很憤怒。', build: { layout: 'tb', show: ['奴', '？'], answer: '心', options: ['心', '力', '木', '土'], clue: '想一想：生氣是一種情緒，下面放什麼部首？' } },
      { id: 'h-廷', combo: { type: '形聲字', pict: '左下是「廴」，表示長長的走道；裡面的「壬」念起來有點像這個字。國君辦事、有長長走廊的地方，就是「廷」。' }, char: '廷', zhuyin: 'ㄊㄧㄥˊ', radical: '廴', strokes: 7, words: ['朝廷', '宮廷'], say: '廷，宮廷的廷', cloze: '宮＿', img: 'court.png', options: ['廷', '庭', '挺', '延'], clue: '這個字的左下是「廴」，裡面是「壬」。', explain: '答案是「廷」；「庭」的外面是广字頭，「挺」的左邊是提手旁，「延」的裡面是「正」的樣子。', parts: ['廴', '壬'], story: '外面是長長的走道「廴」，裡面是「壬」。國君和大臣辦事的地方叫「朝廷」。', sentence: '電視上正在演古代宮廷的故事。' },
      { id: 'h-妥', combo: { layout: 'tb', parts: [['爫', 'm', '手'], ['女', 's', '']] }, char: '妥', zhuyin: 'ㄊㄨㄛˇ', radical: '女', strokes: 7, words: ['不妥', '妥當'], say: '妥，妥當的妥', cloze: '＿當', img: 'improper.png', options: ['妥', '安', '委', '受'], clue: '這個字的上面是「爫」，下面是「女」。', explain: '答案是「妥」；「安」的上面是寶蓋頭，「委」的上面是「禾」，「受」的中間多了「冖」，下面是「又」。', parts: ['爫', '女'], story: '上面像一隻手，下面是女。用手輕輕安撫，讓人安心，事情就辦得「妥當」。', sentence: '出發前，行李都整理妥當了。', build: { layout: 'tb', show: ['？', '女'], answer: '爫', options: ['爫', '宀', '禾', '艹'], clue: '想一想：上面像一隻手輕輕安撫，放什麼部件？' } },
      { id: 'h-諫', combo: { layout: 'lr', parts: [['言', 'm', '說話'], ['柬', 's', '']] }, char: '諫', zhuyin: 'ㄐㄧㄢˋ', radical: '言', strokes: 16, words: ['進諫', '諫言'], say: '諫，諫言的諫', cloze: '＿言', img: 'advise-king.png', options: ['諫', '練', '揀', '煉'], clue: '這個字的左邊是言字旁，右邊是「柬」。', explain: '答案是「諫」；「練」的左邊是糸字旁，「揀」的左邊是提手旁，「煉」的左邊是火字旁。', parts: ['言', '柬'], story: '左邊是言字旁，右邊的「柬」念起來有點像這個字。開口勸國君改正錯誤，就是「諫」。', sentence: '國王聽了大臣的諫言，改正了錯誤。', build: { layout: 'lr', show: ['？', '柬'], answer: '言', options: ['言', '糸', '扌', '火'], clue: '想一想：勸告國君要開口說話，左邊放什麼部首？' } },
      { id: 'h-閉', combo: { type: '會意字', pict: '外面是「門」，裡面的「才」像一根木條。用木條把門擋住，門就關起來了。' }, char: '閉', zhuyin: 'ㄅㄧˋ', radical: '門', strokes: 11, words: ['緊閉', '關閉'], say: '閉，關閉的閉', cloze: '關＿', img: 'shut-tight.png', options: ['閉', '閃', '開', '間'], clue: '這個字的外面是「門」，裡面是「才」。', explain: '答案是「閉」；「閃」的裡面是「人」，「開」的裡面是「开」，「間」的裡面是「日」。', parts: ['門', '才'], story: '門裡面加一根木條把門擋住，門就關起來了，就是「閉」。', sentence: '颱風天，公園暫時關閉。' },
      { id: 'h-犯', combo: { layout: 'lr', parts: [['犭', 'm', '野獸'], ['㔾', 's', '']] }, char: '犯', zhuyin: 'ㄈㄢˋ', radical: '犬', strokes: 5, words: ['犯', '犯錯'], say: '犯，犯錯的犯', cloze: '＿錯', img: 'crime.png', options: ['犯', '氾', '范', '狗'], clue: '這個字的左邊是犬字旁，右邊是「㔾」。', explain: '答案是「犯」；「氾」的左邊是三點水，「范」的上面是草字頭，「狗」的右邊是「句」。', parts: ['犭', '㔾'], story: '左邊是犬字旁，像野獸亂衝亂撞。不守規矩、做錯事，就是「犯」。', sentence: '每個人都會犯錯，改過就好。', build: { layout: 'lr', show: ['？', '㔾'], answer: '犭', options: ['犭', '氵', '扌', '亻'], clue: '想一想：像野獸一樣亂衝亂撞，左邊放什麼部首？' } },
      { id: 'h-罪', combo: { layout: 'tb', parts: [['罒', 'm', '網子'], ['非', 's', '']] }, char: '罪', zhuyin: 'ㄗㄨㄟˋ', radical: '网', strokes: 13, words: ['死罪', '犯罪'], say: '罪，犯罪的罪', cloze: '犯＿', img: 'death-sentence.png', options: ['罪', '罰', '非', '排'], clue: '這個字的上面是「罒」，下面是「非」。', explain: '答案是「罪」；「罰」的下面是「言」和「刂」，「非」的上面沒有東西，「排」的左邊是提手旁。', parts: ['罒', '非'], story: '上面是網子，下面是「非」（不對的事）。做了不對的事被網子抓住，就是「罪」。', sentence: '偷東西是犯罪的行為。', build: { layout: 'tb', show: ['？', '非'], answer: '罒', options: ['罒', '艹', '雨', '宀'], clue: '想一想：做了錯事會被網子抓住，上面放什麼部首？' } },
      { id: 'h-仁', combo: { layout: 'lr', parts: [['亻', 'm', '人'], ['二', 's', '']] }, char: '仁', zhuyin: 'ㄖㄣˊ', radical: '人', strokes: 4, words: ['仁政', '仁愛'], say: '仁，仁愛的仁', cloze: '＿愛', img: 'benevolent-rule.png', options: ['仁', '什', '仕', '任'], clue: '這個字的左邊是人字旁，右邊是「二」。', explain: '答案是「仁」；「什」的右邊是「十」，「仕」的右邊是「士」，「任」的右邊是「壬」。', parts: ['亻', '二'], story: '左邊是人，右邊是二。兩個人互相關心、愛護，就是「仁」。', sentence: '媽媽常說要用仁愛的心對待別人。', build: { layout: 'lr', show: ['？', '二'], answer: '亻', options: ['亻', '扌', '氵', '口'], clue: '想一想：兩個人互相關心、愛護，左邊放什麼部首？' } },
      { id: 'h-政', combo: { layout: 'lr', parts: [['正', 's', ''], ['攵', 'm', '手拿東西']] }, char: '政', zhuyin: 'ㄓㄥˋ', radical: '攴', strokes: 9, words: ['仁政', '政府'], say: '政，政府的政', cloze: '＿府', img: 'cw-government.png', options: ['政', '正', '整', '證'], clue: '這個字的左邊是「正」，右邊是「攵」。', explain: '答案是「政」；「正」的右邊沒有東西，「整」的下面是「正」，「證」的左邊是言字旁。', parts: ['正', '攵'], story: '左邊是「正」，右邊是「攵」（手拿東西）。用正確的方法管理國家，就是「政」。', sentence: '政府在河邊蓋了一座新公園。', build: { layout: 'lr', show: ['正', '？'], answer: '攵', options: ['攵', '力', '又', '寸'], clue: '想一想：管理國家要動手做事，右邊放什麼部件？' } },
      { id: 'h-斥', combo: { type: '會意字', pict: '「斤」是斧頭，下面多一點，表示用斧頭把東西推開、趕走。後來也指大聲罵人。' }, char: '斥', zhuyin: 'ㄔˋ', radical: '斤', strokes: 5, words: ['喝斥', '排斥'], say: '斥，排斥的斥', cloze: '排＿', img: 'scold.png', options: ['斥', '斤', '折', '乒'], clue: '這個字像「斤」，右下角多了一點。', explain: '答案是「斥」；「斤」的下面沒有那一點，「折」的左邊是提手旁，「乒」的下面是一撇。', parts: ['斤', '丶'], story: '「斤」是斧頭，右下多一點。把人趕走、大聲罵人，就是「斥」。', sentence: '同一極的磁鐵會互相排斥。' },
      { id: 'h-蒙', combo: { layout: 'tb', parts: [['艹', 'm', '草'], ['冡', 's', '']] }, char: '蒙', zhuyin: 'ㄇㄥˊ', radical: '艸', strokes: 14, words: ['蒙羞', '蒙上'], say: '蒙，蒙上的蒙', cloze: '＿上', img: 'shame.png', options: ['蒙', '濛', '檬', '朦'], clue: '這個字的上面是草字頭，下面是「冡」。', explain: '答案是「蒙」；「濛」的左邊是三點水，「檬」的左邊是木字旁，「朦」的左邊是「月」。', parts: ['艹', '冡'], story: '上面是草字頭，下面的「冡」像蓋住東西。用草蓋住東西，就是「蒙」。', sentence: '很久沒用的鋼琴蒙上了一層灰。', build: { layout: 'tb', show: ['？', '冡'], answer: '艹', options: ['艹', '⺮', '雨', '宀'], clue: '想一想：用植物蓋住東西，上面放什麼部首？' } },
      { id: 'h-羞', combo: { type: '會意字', pict: '上面是「羊」，下面是「丑」（像一隻手）。本來是用手捧著羊肉獻上，後來借來說害羞、丟臉。' }, char: '羞', zhuyin: 'ㄒㄧㄡ', radical: '羊', strokes: 11, words: ['蒙羞', '害羞'], say: '羞，害羞的羞', cloze: '害＿', img: 'cw-shy.png', options: ['羞', '差', '羨', '美'], clue: '這個字的上面是「羊」，下面是「丑」。', explain: '答案是「羞」；「差」的下面是「工」，「羨」的下面是「次」，「美」的下面是「大」。', parts: ['羊', '丑'], story: '上面是羊，下面是丑。覺得不好意思、臉紅紅的，就是「羞」。', sentence: '妹妹很害羞，躲在媽媽後面。' },
      { id: 'h-委', combo: { layout: 'tb', parts: [['禾', 's', ''], ['女', 'm', '女子']] }, char: '委', zhuyin: 'ㄨㄟˇ', radical: '女', strokes: 8, words: ['委婉', '委屈'], say: '委，委屈的委', cloze: '＿屈', img: 'gentle-words.png', options: ['委', '妥', '季', '秀'], clue: '這個字的上面是「禾」，下面是「女」。', explain: '答案是「委」；「妥」的上面是「爫」，「季」的下面是「子」，「秀」的下面是「乃」。', parts: ['禾', '女'], story: '上面是禾，像彎彎的稻穗，下面是女。像稻穗一樣彎曲、柔和，就是「委」。', sentence: '被誤會的弟弟覺得好委屈。', build: { layout: 'tb', show: ['禾', '？'], answer: '女', options: ['女', '子', '乃', '木'], clue: '想一想：像溫柔的姑娘一樣柔和，下面放什麼部首？' } },
      { id: 'h-勸', combo: { layout: 'lr', parts: [['雚', 's', ''], ['力', 'm', '力氣']] }, char: '勸', zhuyin: 'ㄑㄩㄢˋ', radical: '力', strokes: 20, words: ['勸諫', '勸告'], say: '勸，勸告的勸', cloze: '＿告', img: 'persuade.png', options: ['勸', '觀', '歡', '權'], clue: '這個字的左邊是「雚」，右邊是「力」。', explain: '答案是「勸」；「觀」的右邊是「見」，「歡」的右邊是「欠」，「權」的左邊是木字旁。', parts: ['雚', '力'], story: '左邊的「雚」念起來有點像這個字，右邊是力。花力氣用好話說服別人，就是「勸」。', sentence: '醫生勸告爺爺不要熬夜。', build: { layout: 'lr', show: ['雚', '？'], answer: '力', options: ['力', '見', '欠', '木'], clue: '想一想：說服別人很費勁，右邊放什麼部首？' } }
    ],
    vocab: [
      { id: 'v-國君', cloze: true, clozeOptions: ['國君', '學生', '廚師', '農夫'], word: '國君', meaning: '古時候統治天下或一方的王。', example: '古時候的＿＿住在宮殿裡。', img: 'king.png', options: ['國君', '喝斥', '委婉', '犯'] },
      { id: 'v-匹', cloze: true, clozeOptions: ['匹', '張', '本', '枝'], word: '匹', meaning: '計算馬、布等的單位。', example: '牧場裡有一＿小馬。', img: 'horse-unit.png', options: ['匹', '蒙羞', '進諫', '照料'] },
      { id: 'v-照料', cloze: true, clozeOptions: ['照料', '丟下', '忘記', '欺負'], word: '照料', meaning: '細心看顧、幫忙打理。', example: '奶奶生病時，媽媽每天細心＿＿她。', img: 'care.png', options: ['照料', '死罪', '面面相覷', '國君'] },
      { id: 'v-怒氣', cloze: true, clozeOptions: ['怒氣', '笑容', '香氣', '勇氣'], word: '怒氣', meaning: '火冒三丈的感覺。', example: '他深呼吸，想把＿＿壓下來。', img: 'angry.png', options: ['怒氣', '仁政', '勸諫', '匹'] },
      { id: 'v-朝廷', cloze: true, clozeOptions: ['朝廷', '市場', '學校', '公園'], word: '朝廷', meaning: '古時候國君和大臣處理國家大事的地方。', example: '大臣們每天都要到＿＿商量國家大事。', img: 'court.png', options: ['朝廷', '靈機一動', '恍然大悟', '不妥'] },
      { id: 'v-不妥', cloze: true, clozeOptions: ['不妥', '很棒', '完美', '恰好'], word: '不妥', meaning: '做法有問題、沒那麼恰當。', example: '把垃圾丟在路邊，實在很＿＿。', img: 'improper.png', options: ['不妥', '喝斥', '照料', '名譽掃地'] },
      { id: 'v-進諫', cloze: true, clozeOptions: ['進諫', '睡覺', '跳舞', '逃走'], word: '進諫', meaning: '向國君或長輩說出勸告的話。', example: '大臣鼓起勇氣向國王＿＿。', img: 'advise-king.png', options: ['進諫', '怒氣', '面如土色', '蒙羞'] },
      { id: 'v-緊閉', cloze: true, clozeOptions: ['緊閉', '打開', '張開', '敞開'], word: '緊閉', meaning: '牢牢的合上，一點縫也沒有。', example: '颱風天，家家戶戶門窗＿＿。', img: 'shut-tight.png', options: ['緊閉', '委婉', '國君', '犯'] },
      { id: 'v-面面相覷', cloze: true, clozeOptions: ['面面相覷', '有說有笑', '開開心心', '手舞足蹈'], word: '面面相覷', meaning: '你看我、我看你，不知道該怎麼辦。', example: '老師問了一個難題，大家＿＿＿＿，沒人回答。', img: 'stare.png', options: ['面面相覷', '照料', '朝廷', '死罪'] },
      { id: 'v-靈機一動', cloze: true, clozeOptions: ['靈機一動', '手足無措', '一籌莫展', '束手無策'], word: '靈機一動', meaning: '突然想到好辦法。', example: '風箏卡在樹上，哥哥＿＿＿＿，拿竹竿把它勾下來。', img: 'bright-idea.png', options: ['靈機一動', '不妥', '勸諫', '喝斥'] },
      { id: 'v-犯', cloze: true, clozeOptions: ['犯', '贏', '笑', '跑'], word: '犯', meaning: '違反規定，做錯事。', example: '他又＿了同樣的錯誤。', img: 'crime.png', options: ['犯', '緊閉', '仁政', '恍然大悟'] },
      { id: 'v-死罪', cloze: true, clozeOptions: ['死罪', '獎狀', '禮物', '功勞'], word: '死罪', meaning: '會被判殺頭的重大過錯。', example: '在古代，背叛國家是＿＿。', img: 'death-sentence.png', options: ['死罪', '匹', '面面相覷', '委婉'] },
      { id: 'v-仁政', cloze: true, clozeOptions: ['仁政', '暴政', '亂政', '苛政'], word: '仁政', meaning: '照顧人民、對人民寬厚的治理方式。', example: '這位國君推行＿＿，人民生活得很快樂。', img: 'benevolent-rule.png', options: ['仁政', '照料', '進諫', '名譽掃地'] },
      { id: 'v-面如土色', cloze: true, clozeOptions: ['面如土色', '紅光滿面', '眉開眼笑', '神采飛揚'], word: '面如土色', meaning: '因為害怕，臉變得又黃又白。', example: '他看到一條大蛇，嚇得＿＿＿＿。', img: 'pale-face.png', options: ['面如土色', '國君', '靈機一動', '不妥'] },
      { id: 'v-喝斥', cloze: true, clozeOptions: ['喝斥', '稱讚', '鼓勵', '安慰'], word: '喝斥', meaning: '大聲責罵。', example: '警衛大聲＿＿想偷溜進來的人。', img: 'scold.png', options: ['喝斥', '怒氣', '犯', '蒙羞'] },
      { id: 'v-蒙羞', cloze: true, clozeOptions: ['蒙羞', '光榮', '得意', '驕傲'], word: '蒙羞', meaning: '讓人覺得丟臉、沒面子。', example: '他在比賽中作弊，讓全班＿＿。', img: 'shame.png', options: ['蒙羞', '朝廷', '死罪', '勸諫'] },
      { id: 'v-名譽掃地', cloze: true, clozeOptions: ['名譽掃地', '名聞天下', '大名鼎鼎', '名揚四海'], word: '名譽掃地', meaning: '好的聲望一下子全沒了。', example: '這家店賣過期的食物，結果＿＿＿＿。', img: 'disgrace.png', options: ['名譽掃地', '匹', '緊閉', '面如土色'] },
      { id: 'v-恍然大悟', cloze: true, clozeOptions: ['恍然大悟', '一頭霧水', '莫名其妙', '糊里糊塗'], word: '恍然大悟', meaning: '一下子明白過來。', example: '聽了老師的說明，我才＿＿＿＿。', img: 'realize.png', options: ['恍然大悟', '照料', '喝斥', '仁政'] },
      { id: 'v-委婉', cloze: true, clozeOptions: ['委婉', '粗魯', '凶巴巴', '大聲'], word: '委婉', meaning: '說話溫和、轉個彎，不直接。', example: '她＿＿的拒絕了朋友的邀請。', img: 'gentle-words.png', options: ['委婉', '國君', '面面相覷', '進諫'] },
      { id: 'v-勸諫', cloze: true, clozeOptions: ['勸諫', '稱讚', '討好', '欺騙'], word: '勸諫', meaning: '用溫和的話提醒國君改正錯誤。', example: '忠心的大臣常常＿＿國王。', img: 'persuade.png', options: ['勸諫', '不妥', '怒氣', '靈機一動'] }
    ],
    charwords: [
      { id: 'cw-匹', char: '匹', img: 'cw-white-horse.png', charMeaning: '計算馬的單位。', word: '一匹馬', meaning: '一隻馬。', example: '牧場裡有＿＿＿正在吃草。', options: ['一匹馬', '宮廷', '仁愛', '害羞'] },
      { id: 'cw-怒', char: '怒', img: 'cw-furious.png', charMeaning: '生氣。', word: '憤怒', meaning: '非常生氣。', example: '有人欺負小狗，大家都很＿＿。', options: ['憤怒', '妥當', '政府', '勸告'] },
      { id: 'cw-廷', char: '廷', img: 'cw-palace.png', charMeaning: '國君辦事的地方。', word: '宮廷', meaning: '國君住的宮殿。', example: '這齣戲演的是古代＿＿裡的故事。', options: ['宮廷', '犯錯', '排斥', '委屈'] },
      { id: 'cw-妥', char: '妥', img: 'cw-ready.png', charMeaning: '恰當、穩當。', word: '妥當', meaning: '安排得恰當、很好。', example: '出發前，行李都整理＿＿了。', options: ['妥當', '一匹馬', '關閉', '蒙上'] },
      { id: 'cw-諫', char: '諫', img: 'cw-minister.png', charMeaning: '勸告國君。', word: '諫言', meaning: '勸告國君的話。', example: '國王聽了大臣的＿＿，改正了錯誤。', options: ['諫言', '憤怒', '犯罪', '害羞'] },
      { id: 'cw-閉', char: '閉', img: 'cw-closed.png', charMeaning: '關起來。', word: '關閉', meaning: '把門關起來，不再開放。', example: '颱風天，動物園暫時＿＿。', options: ['關閉', '宮廷', '仁愛', '勸告'] },
      { id: 'cw-犯', char: '犯', img: 'cw-mistake.png', charMeaning: '做錯。', word: '犯錯', meaning: '做錯事。', example: '每個人都會＿＿，改過就好。', options: ['犯錯', '妥當', '政府', '委屈'] },
      { id: 'cw-罪', char: '罪', img: 'cw-police.png', charMeaning: '違法的行為。', word: '犯罪', meaning: '做了違反法律的事。', example: '警察抓到了＿＿的人。', options: ['犯罪', '諫言', '排斥', '一匹馬'] },
      { id: 'cw-仁', char: '仁', img: 'cw-kindness.png', charMeaning: '有愛心。', word: '仁愛', meaning: '對人寬厚、有愛心。', example: '他用＿＿的心照顧流浪貓。', options: ['仁愛', '關閉', '蒙上', '憤怒'] },
      { id: 'cw-政', char: '政', img: 'cw-government.png', charMeaning: '管理國家的事。', word: '政府', meaning: '管理國家大事的機關。', example: '＿＿在這裡蓋了一座新公園。', options: ['政府', '犯錯', '害羞', '宮廷'] },
      { id: 'cw-斥', char: '斥', img: 'cw-magnets.png', charMeaning: '推開。', word: '排斥', meaning: '推開、不接受。', example: '兩塊磁鐵的同一極會互相＿＿。', options: ['排斥', '犯罪', '妥當', '勸告'] },
      { id: 'cw-蒙', char: '蒙', img: 'cw-dusty.png', charMeaning: '蓋住。', word: '蒙上', meaning: '蓋上一層東西。', example: '很久沒用的書桌＿＿了一層灰。', options: ['蒙上', '仁愛', '諫言', '委屈'] },
      { id: 'cw-羞', char: '羞', img: 'cw-shy.png', charMeaning: '不好意思。', word: '害羞', meaning: '難為情，不好意思。', example: '妹妹很＿＿，不敢跟客人說話。', options: ['害羞', '政府', '關閉', '憤怒'] },
      { id: 'cw-委', char: '委', img: 'cw-wronged.png', charMeaning: '心裡受了冤枉。', word: '委屈', meaning: '被誤會或受到不公平的對待，心裡很難過。', example: '被冤枉的他覺得好＿＿。', options: ['委屈', '排斥', '一匹馬', '犯錯'] },
      { id: 'cw-勸', char: '勸', img: 'cw-advice.png', charMeaning: '用話說服人。', word: '勸告', meaning: '用話勸人改正。', example: '他聽了醫生的＿＿，開始每天運動。', options: ['勸告', '蒙上', '宮廷', '犯罪'] }
    ],
    idioms: [
      { id: 'i-怒髮衝冠', situationImg: 'id-furious.png',
        anim: { bg: 'home', a: { man: ['😠', 45, 58, 16], hat: ['🎩', 45, 32, 12], toy: ['🚂', 70, 66, 11] },
          s: [['他發現心愛的模型被弄壞了。', [['in', 'man'], ['pop', 'toy']]],
            ['他越想越生氣，全身發抖。', [['shake', 'man']]],
            ['氣得頭髮都豎起來，把帽子頂飛了。', [['mv', 'hat', 45, 12], ['spin', 'hat']]]] },
        idiom: '怒髮衝冠', char: '怒', meaning: '氣得頭髮豎起來，把帽子都頂起來了，形容非常憤怒。', example: '他看到有人欺負小狗，氣得怒髮衝冠。', situation: '心愛的模型被弄壞了，他氣得全身發抖，頭髮都豎起來。',
        fill: { options: ['看到有人亂丟垃圾，爺爺氣得＿＿＿＿。', '收到生日禮物，他開心得＿＿＿＿。'], clue: '提示：哪一句是說非常生氣？', explain: '第一句用得對：爺爺非常生氣。第二句是開心，不能用。' } },
      { id: 'i-秋毫無犯', situationImg: 'id-good-army.png',
        anim: {
          fix: { a: { s2: ['💂', 8, 60, 13] }, s: { 3: [['mv', 'soldier', [88, 60, 1200]], ['mv', 's2', [74, 60, 1200]]] } },
          bg: 'farm', a: { soldier: ['💂', 20, 60, 14], house: ['🏠', 75, 50, 16], apple: ['🍎', 55, 62, 10] },
          s: [['軍隊經過一個小村莊。', [['in', 'soldier'], ['pop', 'house']]],
            ['路邊的果樹結滿了果子。', [['pop', 'apple']]],
            ['士兵們一顆也沒拿，安靜的走過去。', [['mv', 'soldier', 85, 60]]]] },
        idiom: '秋毫無犯', char: '犯', meaning: '連秋天鳥獸新長的細毛都不去碰，形容紀律很好，一點也不侵犯別人。', example: '這支軍隊秋毫無犯，百姓都很尊敬他們。', situation: '軍隊經過村莊，路邊的果子一顆也沒拿，安靜的走過去。',
        fill: { options: ['救難隊借住在學校，＿＿＿＿，離開時還把教室打掃乾淨。', '這群人一進村子就亂拿東西，一點也不＿＿＿＿。'], clue: '提示：哪一句是說紀律很好，不碰別人的東西？', explain: '第一句用得對：救難隊不亂碰東西。第二句亂拿東西，正好相反。' } },
      { id: 'i-將功贖罪', situationImg: 'id-make-up.png',
        anim: { bg: 'school', a: { kid: ['🧒', 35, 62, 14], win: ['🪟', 65, 40, 14], broom: ['🧹', 55, 66, 12] },
          s: [['他不小心打破了窗戶。', [['in', 'kid'], ['shake', 'win']]],
            ['他覺得很抱歉。', [['bow', 'kid']]],
            ['於是他主動把教室打掃乾淨。', [['pop', 'broom'], ['wig', 'broom']]]] },
        idiom: '將功贖罪', char: '罪', meaning: '用立下的功勞來抵消犯過的錯。', example: '他打破了花瓶，就主動幫忙洗碗，想將功贖罪。', situation: '他打破了窗戶，覺得很抱歉，就主動把教室打掃乾淨。',
        fill: { options: ['弟弟打翻了果汁，馬上幫忙擦地板，想要＿＿＿＿。', '他什麼錯也沒犯，不需要＿＿＿＿。'], clue: '提示：哪一句是說做錯事後，用好表現來彌補？', explain: '第一句用得對：打翻果汁後幫忙擦地。第二句沒有犯錯，不用彌補。' } },
      { id: 'i-見仁見智', situationImg: 'id-two-views.png',
        anim: { bg: 'park', a: { kid1: ['🧒', 28, 62, 13], kid2: ['👧', 72, 62, 13], pic: ['🖼️', 50, 32, 14] },
          s: [['兩個人一起看一幅畫。', [['pop', 'pic'], ['in', 'kid1'], ['in', 'kid2']]],
            ['一個說：「這是太陽！」', [['jump', 'kid1']]],
            ['另一個說：「我覺得是月亮！」', [['jump', 'kid2']]]] },
        idiom: '見仁見智', char: '仁', meaning: '同一件事，每個人的看法都不一樣。', example: '哪一種口味比較好吃，是見仁見智的事。', situation: '兩個人看同一幅畫，一個說是太陽，一個說是月亮。',
        fill: { options: ['哪一部電影最好看，每個人想法不同，這是＿＿＿＿的事。', '一加一等於二，大家的答案都一樣，不是＿＿＿＿。'], clue: '提示：哪一句是說每個人的看法都不一樣？', explain: '第一句用得對：每個人喜歡的電影不同。第二句答案大家都一樣，不能用。' } },
      { id: 'i-各自為政', situationImg: 'id-no-teamwork.png',
        anim: {
          fix: { a: { post: ['📄', 50, 34, 12] }, s: { 3: [['in', 'post'], ['wig', 'post'], ['shake', 'k1'], ['shake', 'k2'], ['shake', 'k3']] } },
          bg: 'school', a: { k1: ['🧒', 30, 62, 13], k2: ['👧', 50, 62, 13], k3: ['👦', 70, 62, 13] },
          s: [['三個人要一起做海報。', [['in', 'k1'], ['in', 'k2'], ['in', 'k3']]],
            ['可是大家都只做自己的，不肯討論。', [['mv', 'k1', 15, 62], ['mv', 'k3', 85, 62]]],
            ['最後海報亂七八糟。', [['shake', 'k2']]]] },
        idiom: '各自為政', char: '政', meaning: '每個人都照自己的意思做，不和別人配合。', example: '小組報告時大家各自為政，結果內容亂七八糟。', situation: '三個人要一起做海報，卻都只做自己的，最後亂七八糟。',
        fill: { options: ['拔河時大家＿＿＿＿，不一起用力，結果輸了。', '全班同心協力，一起完成了大壁報，沒有＿＿＿＿。'], clue: '提示：哪一句是說大家不互相配合？', explain: '第一句用得對：拔河時沒有一起用力。第二句全班合作，正好相反。' } },
      { id: 'i-委曲求全', situationImg: 'id-give-way.png',
        anim: { bg: 'room', a: { kid: ['🧒', 32, 62, 14], kid2: ['👦', 68, 62, 14], toy: ['🧸', 50, 48, 11] },
          s: [['兩個人都想玩同一個玩具。', [['in', 'kid'], ['in', 'kid2'], ['pop', 'toy']]],
            ['弟弟一直吵鬧，不肯讓步。', [['shake', 'kid2']]],
            ['哥哥心裡不太高興，還是先讓給弟弟。', [['mv', 'toy', 68, 48], ['bow', 'kid']]]] },
        idiom: '委曲求全', char: '委', meaning: '暫時忍耐不愉快，好讓事情能順利完成。', example: '為了讓表演順利進行，他委曲求全，讓出了主角的位子。', situation: '兩人都想玩同一個玩具，哥哥雖然不高興，還是先讓給吵鬧的弟弟。',
        fill: { options: ['為了不讓大家吵架，她＿＿＿＿，答應先讓別人選。', '他一點也不肯讓步，堅持要先玩，根本不懂＿＿＿＿。'], clue: '提示：哪一句是說自己先忍耐，讓事情順利？', explain: '第一句用得對：她先讓別人選。第二句一點也不肯讓，正好相反。' } }
    ],
    fix: [
      { id: 'fx-匹', char: '匹', wrong: '四', sentence: '牧場裡有一匹小馬。', options: ['匹', '四', '巨'], clue: '這裡是計算馬的單位，想一想，哪一個字的框右邊是開口的？', explain: '要改成「匹」。計算馬用「匹」；「四」是數字四。' },
      { id: 'fx-怒', char: '怒', wrong: '努', sentence: '他氣得滿臉怒容。', options: ['怒', '努', '奴'], clue: '這裡是說生氣，想一想，哪一個字的下面是「心」？', explain: '要改成「怒」。生氣的表情是「怒容」；「努」是努力的努。' },
      { id: 'fx-廷', char: '廷', wrong: '庭', sentence: '朝廷裡站滿了大臣。', options: ['廷', '庭', '延'], clue: '這裡是說國君辦事的地方，想一想，哪一個字的外面是「廴」，裡面是「壬」？', explain: '要改成「廷」。國君辦事的地方是「朝廷」；「庭」是家庭的庭。' },
      { id: 'fx-妥', char: '妥', wrong: '安', sentence: '這件事已經辦妥了。', options: ['妥', '安', '受'], clue: '這裡是說辦好了，想一想，哪一個字的上面是「爫」，下面是「女」？', explain: '要改成「妥」。辦好了是「辦妥」；「安」是平安的安。' },
      { id: 'fx-諫', char: '諫', wrong: '練', sentence: '大臣冒著危險向國王勸諫。', options: ['諫', '練', '揀'], clue: '這裡是說勸告國君，想一想，哪一個字的左邊是言字旁？', explain: '要改成「諫」。勸告國君是「勸諫」；「練」是練習的練。' },
      { id: 'fx-閉', char: '閉', wrong: '閃', sentence: '請閉上眼睛，許一個願望。', options: ['閉', '閃', '開'], clue: '這裡是說合起來，想一想，哪一個字的門裡面是「才」？', explain: '要改成「閉」。把眼睛合起來是「閉上」；「閃」是閃電的閃。' },
      { id: 'fx-犯', char: '犯', wrong: '氾', sentence: '他又犯了同樣的錯誤。', options: ['犯', '氾', '范'], clue: '這裡是說做錯事，想一想，哪一個字的左邊是犬字旁？', explain: '要改成「犯」。做錯事是「犯錯」；「氾」是氾濫的氾。' },
      { id: 'fx-罪', char: '罪', wrong: '罰', sentence: '他誠心的向大家賠罪。', options: ['罪', '罰', '非'], clue: '這裡是說認錯道歉，想一想，哪一個字的下面是「非」？', explain: '要改成「罪」。認錯道歉是「賠罪」；「罰」是處罰的罰。' },
      { id: 'fx-仁', char: '仁', wrong: '什', sentence: '他是一位仁慈的老醫生。', options: ['仁', '什', '任'], clue: '這裡是說有愛心，想一想，哪一個字的右邊是「二」？', explain: '要改成「仁」。有愛心是「仁慈」；「什」是什麼的什。' },
      { id: 'fx-政', char: '政', wrong: '正', sentence: '爸爸每天都看政治新聞。', options: ['政', '正', '整'], clue: '這裡是說管理國家的事，想一想，哪一個字的左邊是「正」，右邊是「攵」？', explain: '要改成「政」。管理國家的事是「政治」；「正」是正確的正。' },
      { id: 'fx-斥', char: '斥', wrong: '斤', sentence: '老師嚴厲的斥責說謊的同學。', options: ['斥', '斤', '折'], clue: '這裡是說責罵，想一想，哪一個字的右下角多了一點？', explain: '要改成「斥」。責罵是「斥責」；「斤」是一斤兩斤的斤。' },
      { id: 'fx-蒙', char: '蒙', wrong: '濛', sentence: '他用手帕蒙住眼睛玩遊戲。', options: ['蒙', '濛', '檬'], clue: '這裡是說遮住，想一想，哪一個字的上面是草字頭，左邊沒有部首？', explain: '要改成「蒙」。遮住是「蒙住」；「濛」是細雨濛濛的濛。' },
      { id: 'fx-羞', char: '羞', wrong: '差', sentence: '她紅著臉，羞得低下頭。', options: ['羞', '差', '美'], clue: '這裡是說不好意思，想一想，哪一個字的下面是「丑」？', explain: '要改成「羞」。不好意思是「羞」；「差」是差不多的差。' },
      { id: 'fx-委', char: '委', wrong: '妥', sentence: '這份工作就委託你了。', options: ['委', '妥', '季'], clue: '這裡是說交給別人辦，想一想，哪一個字的上面是「禾」，下面是「女」？', explain: '要改成「委」。交給別人辦是「委託」；「妥」是妥當的妥。' },
      { id: 'fx-勸', char: '勸', wrong: '觀', sentence: '我勸他早點回家休息。', options: ['勸', '觀', '歡'], clue: '這裡是說用話說服別人，想一想，哪一個字的右邊是「力」？', explain: '要改成「勸」。用話說服別人是「勸」；「觀」是觀察的觀。' }
    ],
    similar: [
      { id: 's1', meaning: '「憤＿」是非常生氣。', sentence: '大家聽了都很憤＿。', frame: '憤＿', options: ['怒', '努'], answer: '怒', clue: '提示：這個字的下面是「心」。', explain: '答案是「怒」；「努」是努力的努，下面是「力」。' },
      { id: 's2', meaning: '「＿力」是用盡全部的心力去做。', sentence: '只要＿力，一定會進步。', frame: '＿力', options: ['努', '怒'], answer: '努', clue: '提示：這個字的下面是「力」。', explain: '答案是「努」；「怒」是憤怒的怒，下面是「心」。' },
      { id: 's3', meaning: '「朝＿」是古時候國君辦事的地方。', sentence: '朝＿裡站滿了大臣。', frame: '朝＿', options: ['廷', '庭'], answer: '廷', clue: '提示：這個字的外面是「廴」。', explain: '答案是「廷」；「庭」是家庭的庭，外面是广字頭。' },
      { id: 's4', meaning: '「家＿」是一家人。', sentence: '我有一個溫暖的家＿。', frame: '家＿', options: ['庭', '廷'], answer: '庭', clue: '提示：這個字的外面是广字頭。', explain: '答案是「庭」；「廷」是朝廷的廷，外面是「廴」。' },
      { id: 's5', meaning: '「關＿」是關起來，不開放。', sentence: '颱風天，學校關＿一天。', frame: '關＿', options: ['閉', '閃'], answer: '閉', clue: '提示：這個字的門裡面是「才」。', explain: '答案是「閉」；「閃」是閃電的閃，門裡面是「人」。' },
      { id: 's6', meaning: '「＿電」是天空中一下子出現的亮光。', sentence: '天空突然出現一道＿電。', frame: '＿電', options: ['閃', '閉'], answer: '閃', clue: '提示：這個字的門裡面是「人」。', explain: '答案是「閃」；「閉」是關閉的閉，門裡面是「才」。' },
      { id: 's7', meaning: '「＿屈」是受到不公平的對待，心裡難過。', sentence: '他被誤會，覺得很＿屈。', frame: '＿屈', options: ['委', '妥'], answer: '委', clue: '提示：這個字的上面是「禾」。', explain: '答案是「委」；「妥」是妥當的妥，上面是「爫」。' },
      { id: 's8', meaning: '「＿當」是恰當、穩當。', sentence: '這樣安排很＿當。', frame: '＿當', options: ['妥', '委'], answer: '妥', clue: '提示：這個字的上面是「爫」。', explain: '答案是「妥」；「委」是委屈的委，上面是「禾」。' },
      { id: 's9', meaning: '「＿告」是用話提醒人改正。', sentence: '醫生＿告他少吃糖。', frame: '＿告', options: ['勸', '觀'], answer: '勸', clue: '提示：這個字的右邊是「力」。', explain: '答案是「勸」；「觀」是觀察的觀，右邊是「見」。' },
      { id: 's10', meaning: '「＿察」是仔細的看。', sentence: '我們用放大鏡＿察螞蟻。', frame: '＿察', options: ['觀', '勸'], answer: '觀', clue: '提示：這個字的右邊是「見」。', explain: '答案是「觀」；「勸」是勸告的勸，右邊是「力」。' },
      { id: 's11', meaning: '「害＿」是不好意思、難為情。', sentence: '弟弟很害＿。', frame: '害＿', options: ['羞', '差'], answer: '羞', clue: '提示：這個字的下面是「丑」。', explain: '答案是「羞」；「差」是差不多的差，下面是「工」。' },
      { id: 's12', meaning: '「＿不多」是幾乎一樣。', sentence: '我們兩個長得＿不多高。', frame: '＿不多', options: ['差', '羞'], answer: '差', clue: '提示：這個字的下面是「工」。', explain: '答案是「差」；「羞」是害羞的羞，下面是「丑」。' }
    ],
    listen: [
      { id: 'l1', text: '細心看顧、幫忙打理。', answer: 0, options: [{ text: '照料', img: 'care.png' }, { text: '喝斥', img: 'scold.png' }, { text: '進諫', img: 'advise-king.png' }, { text: '犯', img: 'crime.png' }] },
      { id: 'l2', text: '你看我、我看你，不知道該怎麼辦。', answer: 0, options: [{ text: '面面相覷', img: 'stare.png' }, { text: '靈機一動', img: 'bright-idea.png' }, { text: '恍然大悟', img: 'realize.png' }, { text: '面如土色', img: 'pale-face.png' }] },
      { id: 'l3', text: '突然想到好辦法。', answer: 0, options: [{ text: '靈機一動', img: 'bright-idea.png' }, { text: '名譽掃地', img: 'disgrace.png' }, { text: '面面相覷', img: 'stare.png' }, { text: '緊閉', img: 'shut-tight.png' }] },
      { id: 'l4', text: '因為害怕，臉變得又黃又白。', answer: 0, options: [{ text: '面如土色', img: 'pale-face.png' }, { text: '怒氣', img: 'angry.png' }, { text: '蒙羞', img: 'shame.png' }, { text: '仁政', img: 'benevolent-rule.png' }] },
      { id: 'l5', text: '大聲責罵。', answer: 0, options: [{ text: '喝斥', img: 'scold.png' }, { text: '委婉', img: 'gentle-words.png' }, { text: '照料', img: 'care.png' }, { text: '國君', img: 'king.png' }] },
      { id: 'l6', text: '讓人覺得丟臉、沒面子。', answer: 0, options: [{ text: '蒙羞', img: 'shame.png' }, { text: '不妥', img: 'improper.png' }, { text: '朝廷', img: 'court.png' }, { text: '匹', img: 'horse-unit.png' }] },
      { id: 'l7', text: '一下子明白過來。', answer: 0, options: [{ text: '恍然大悟', img: 'realize.png' }, { text: '面面相覷', img: 'stare.png' }, { text: '死罪', img: 'death-sentence.png' }, { text: '勸諫', img: 'persuade.png' }] },
      { id: 'l8', text: '說話溫和、轉個彎，不直接。', answer: 0, options: [{ text: '委婉', img: 'gentle-words.png' }, { text: '喝斥', img: 'scold.png' }, { text: '怒氣', img: 'angry.png' }, { text: '緊閉', img: 'shut-tight.png' }] }
    ],
    phrase: {
      fillLabels: { answer: '前半', noun: '後半' },
      pickName: '看圖選一選', pickSay: '看圖，選出前半個詞，說說看。',
      /* 短語一：不＿不＿（課文的「不明不白」） */
      intro: { example: '不明不白', img: 'ph-unclear.png',
        parts: [{ text: '不明', role: '不＋一個字' }, { text: '不白', role: '不＋一個字' }],
        explain: '用兩個「不」各接一個字，兩個字的意思相近或相反，讓語氣更強。' },
      pick: [
        { id: 'ph1', img: 'ph-unclear.png', before: '', join: '', noun: '不白', ask: '不什麼不白', look: '再看看圖片，他被罵了，卻不知道為什麼。', options: ['不明', '不慌', '不冷', '不大'], clue: '提示：沒弄清楚，跟「不白」意思相近。', explain: '答案是「不明」，是「不明不白」。' },
        { id: 'ph2', img: 'ph-calm-work.png', before: '', join: '', noun: '不忙', ask: '不什麼不忙', look: '再看看圖片，他慢慢的、穩穩的做事。', options: ['不慌', '不明', '不冷', '不大'], clue: '提示：一點也不緊張。', explain: '答案是「不慌」，是「不慌不忙」。' },
        { id: 'ph3', img: 'ph-nice-weather.png', before: '', join: '', noun: '不熱', ask: '不什麼不熱', look: '再看看圖片，天氣剛剛好，好舒服。', options: ['不冷', '不慌', '不明', '不知'], clue: '提示：和「熱」相反的是什麼？', explain: '答案是「不冷」，是「不冷不熱」。' },
        { id: 'ph4', img: 'ph-fit-shoes.png', before: '', join: '', noun: '不小', ask: '不什麼不小', look: '再看看圖片，鞋子穿起來剛剛好。', options: ['不大', '不冷', '不明', '不慌'], clue: '提示：和「小」相反的是什麼？', explain: '答案是「不大」，是「不大不小」。' },
        { id: 'ph5', img: 'ph-time-flies.png', before: '', join: '', noun: '不覺', ask: '不什麼不覺', look: '再看看圖片，玩著玩著，天就黑了。', options: ['不知', '不大', '不慌', '不冷'], clue: '提示：沒有發現，跟「不覺」意思相近。', explain: '答案是「不知」，是「不知不覺」。' },
        { id: 'ph6', img: 'ph-quiet-cat.png', before: '', join: '', noun: '不響', ask: '不什麼不響', look: '再看看圖片，小貓悄悄的走過來，一點聲音也沒有。', options: ['不聲', '不知', '不明', '不大'], clue: '提示：沒有發出聲音。', explain: '答案是「不聲」，是「不聲不響」。' }
      ],
      say: [],
      /* 第二個短語：一＋身體部位＋什麼（課文的「一身冷汗」） */
      phrase2: {
        intro: { example: '一身冷汗', img: 'pq-cold-sweat.png',
          parts: [{ text: '一身', role: '一＋身體部位' }, { text: '冷汗', role: '什麼' }],
          explain: '用「一＋身體部位」，表示整個身體或那個地方都是。' },
        pick: [
          { id: 'p2-pq1', img: 'pq-cold-sweat.png', before: '', join: '', noun: '冷汗', ask: '一什麼冷汗', look: '再看看圖片，他嚇得全身都在流汗。', options: ['一身', '一臉', '一頭', '一肚子'], clue: '提示：汗流在整個身體上。', explain: '答案是「一身」，完整的短語是「一身冷汗」。' },
          { id: 'p2-pq2', img: 'pq-smile-face.png', before: '', join: '', noun: '笑容', ask: '一什麼笑容', look: '再看看圖片，她整張臉都笑開了。', options: ['一臉', '一身', '一頭', '一肚子'], clue: '提示：笑容在哪裡？', explain: '答案是「一臉」，完整的短語是「一臉笑容」。' },
          { id: 'p2-pq3', img: 'pq-confused.png', before: '', join: '', noun: '霧水', ask: '一什麼霧水', look: '再看看圖片，他抓著頭，完全聽不懂。', options: ['一頭', '一臉', '一身', '一肚子'], clue: '提示：想不通，好像腦袋裡起霧了。', explain: '答案是「一頭」，完整的短語是「一頭霧水」。' },
          { id: 'p2-pq4', img: 'pq-angry-belly.png', before: '', join: '', noun: '委屈', ask: '一什麼委屈', look: '再看看圖片，她被誤會了，心裡裝滿了難過。', options: ['一肚子', '一頭', '一臉', '一身'], clue: '提示：難過裝在身體的哪裡？', explain: '答案是「一肚子」，完整的短語是「一肚子委屈」。' },
          { id: 'p2-pq5', img: 'pq-muddy.png', before: '', join: '', noun: '泥巴', ask: '一什麼泥巴', look: '再看看圖片，他在田裡玩，全身都髒了。', options: ['一身', '一頭', '一臉', '一肚子'], clue: '提示：整個身體都沾到了。', explain: '答案是「一身」，完整的短語是「一身泥巴」。' }
        ],
        fill: [
          { id: 'pq1', img: 'pq-cold-sweat.png', parts: ['一身', '冷汗'] },
          { id: 'pq2', img: 'pq-smile-face.png', parts: ['一臉', '笑容'] },
          { id: 'pq3', img: 'pq-confused.png', parts: ['一頭', '霧水'] },
          { id: 'pq4', img: 'pq-angry-belly.png', parts: ['一肚子', '委屈'] },
          { id: 'pq5', img: 'pq-muddy.png', parts: ['一身', '泥巴'] }
        ]
      },
      words: [
        { word: '智慧', meaning: '聰明、能想出好辦法的能力。', img: 'wisdom.png' },
        { word: '技巧', meaning: '做事情的好方法。', img: 'skill.png' }
      ],
      choose: [
        { id: 'pw1', word: '智慧', options: ['爺爺很有智慧，總能想出好辦法。', '我把智慧放進書包裡。'], clue: '提示：想一想，「智慧」是不是聰明、會想辦法？', explain: '第一句用得對：爺爺會想辦法。智慧不能放進書包。' },
        { id: 'pw2', word: '技巧', options: ['她學會了跳繩的技巧。', '我喝了一杯技巧。'], clue: '提示：想一想，「技巧」是不是做事的好方法？', explain: '第一句用得對：學會跳繩的方法。技巧不能喝。' }
      ],
      make: [
        { id: 'pm1', word: '智慧', clue: '提示：想想看，誰很有智慧？他做了什麼？', model: '老師用智慧解決了同學之間的爭吵。' },
        { id: 'pm2', word: '技巧', clue: '提示：想想看，你學會了什麼技巧？', model: '練習很多次以後，我學會了游泳的技巧。' }
      ]
    },
    pattern: [
      { key: 'jingran', id: 'jr', title: '……竟然……', img: 'jingran.png',
        meaning: '用「竟然」說出想不到、讓人很驚訝的結果。',
        examples: ['這隻小狗竟然會自己開門。'],
        match: [
          { id: 'pt-jr-m1', img: 'pt-small-poet.png', front: '這個小男孩才五歲，', options: ['竟然能背出一整本唐詩。', '竟然是一棵會走路的樹。', '竟然像天空一樣下起雨。'], clue: '提示：五歲的孩子做到了什麼想不到的事？', explain: '答案是「竟然能背出一整本唐詩」：讓人很驚訝。' },
          { id: 'pt-jr-m2', img: 'pt-desert-flower.png', front: '沙漠裡很少下雨，', options: ['竟然開出了美麗的花。', '竟然游來一條大鯨魚。', '竟然變成一臺很大的冰箱。'], clue: '提示：乾乾的沙漠，發生了什麼想不到的事？', explain: '答案是「竟然開出了美麗的花」：想不到的結果。' },
          { id: 'pt-jr-m3', img: 'pt-parrot.png', front: '這隻鸚鵡', options: ['竟然會說「早安」。', '竟然是一本書。', '竟然變成了汽車。'], clue: '提示：鸚鵡做了什麼讓人驚訝的事？', explain: '答案是「竟然會說早安」：讓人驚訝。' }
        ],
        conj: [
          { id: 'pt-jr-c1', full: '平常很安靜的他，竟然上臺唱歌了。', img: 'pt-shy-singer.png', sentence: '平常很安靜的他，＿＿上臺唱歌了。', options: ['……竟然……', '……，免得……', '這是……也是……'], clue: '提示：發生了想不到的事。數數看有幾個空格。', explain: '答案是「……竟然……」：安靜的他上臺唱歌，讓人想不到。' },
          { id: 'pt-jr-c2', full: '這次的考試竟然這麼簡單。', img: 'pt-easy-test.png', sentence: '這次的考試＿＿這麼簡單。', options: ['……竟然……', '……，免得……', '這是……也是……'], clue: '提示：結果出乎意料。數數看有幾個空格。', explain: '答案是「……竟然……」：考試簡單得讓人驚訝。' },
          { id: 'pt-jr-c3', full: '小小的螞蟻竟然搬得動大餅乾。', img: 'pt-ant-cookie.png', sentence: '小小的螞蟻＿＿搬得動大餅乾。', options: ['……竟然……', '……，免得……', '這是……也是……'], clue: '提示：小螞蟻做到了想不到的事。數數看有幾個空格。', explain: '答案是「……竟然……」：小螞蟻搬得動大餅乾，讓人驚訝。' }
        ],
        half: [
          { id: 'pt-jr-h1', front: '我打開禮物盒，', clue: '提示：盒子裡是什麼想不到的東西？記得要說「竟然」。', model: '裡面竟然是一隻小貓。' },
          { id: 'pt-jr-h2', front: '下課回到座位，', clue: '提示：發現了什麼想不到的事？記得要說「竟然」。', model: '我的鉛筆盒竟然不見了。' }
        ],
        whole: [
          { id: 'pt-jr-w1', clue: '提示：用「竟然」說出一件讓你很驚訝的事。', model: '弟弟竟然自己把房間整理得乾乾淨淨。' }
        ] },
      { key: 'miande', id: 'md', title: '……，免得……', img: 'miande.png',
        meaning: '先說要做的事，再用「免得」說出不希望發生的事。',
        examples: ['出門要帶雨傘，免得被雨淋濕。'],
        match: [
          { id: 'pt-md-m1', img: 'pt-sunscreen.png', front: '去海邊要擦防曬乳，', options: ['免得皮膚被曬傷。', '免得太陽下山。', '免得海水變甜。'], clue: '提示：不擦防曬乳，皮膚會怎麼樣？', explain: '答案是「免得皮膚被曬傷」：說出不希望發生的事。' },
          { id: 'pt-md-m2', img: 'pt-sleep-early.png', front: '晚上要早點睡，', options: ['免得明天上學遲到。', '免得月亮跑出來。', '免得床越變越大。'], clue: '提示：太晚睡，明天會怎麼樣？', explain: '答案是「免得明天上學遲到」：說出不希望發生的事。' },
          { id: 'pt-md-m3', img: 'pt-wash-hands.png', front: '吃飯前要洗手，', options: ['免得把細菌吃進肚子裡。', '免得飯越吃變得越多。', '免得手指頭變得太長。'], clue: '提示：不洗手，會把什麼吃下去？', explain: '答案是「免得把細菌吃進肚子裡」：說出不希望發生的事。' }
        ],
        conj: [
          { id: 'pt-md-c1', full: '過馬路要看紅綠燈，免得發生危險。', img: 'pt-traffic-light.png', sentence: '過馬路要看紅綠燈，＿＿發生危險。', options: ['……，免得……', '……竟然……', '這是……也是……'], clue: '提示：後面說的是不希望發生的事。數數看有幾個空格。', explain: '答案是「……，免得……」：看紅綠燈，才不會有危險。' },
          { id: 'pt-md-c2', full: '天冷要多穿一件衣服，免得感冒。', img: 'pt-warm-coat.png', sentence: '天冷要多穿一件衣服，＿＿感冒。', options: ['……，免得……', '……竟然……', '這是……也是……'], clue: '提示：後面說的是不希望發生的事。數數看有幾個空格。', explain: '答案是「……，免得……」：多穿衣服，才不會感冒。' },
          { id: 'pt-md-c3', full: '把玩具收好，免得有人踩到跌倒。', img: 'pt-toys-away.png', sentence: '把玩具收好，＿＿有人踩到跌倒。', options: ['……，免得……', '……竟然……', '這是……也是……'], clue: '提示：後面說的是不希望發生的事。數數看有幾個空格。', explain: '答案是「……，免得……」：收好玩具，才不會有人跌倒。' }
        ],
        half: [
          { id: 'pt-md-h1', front: '把桌上的水杯拿開，', clue: '提示：不拿開會怎麼樣？記得要說「免得」。', model: '免得不小心打翻。' },
          { id: 'pt-md-h2', front: '考試前要好好複習，', clue: '提示：不複習會怎麼樣？記得要說「免得」。', model: '免得考試時想不起來。' }
        ],
        whole: [
          { id: 'pt-md-w1', clue: '提示：先說要做的事，再用「免得」說出不希望發生的事。', model: '上學前要檢查書包，免得忘了帶課本。' }
        ] }
    ],
    rhetoric: {
      cards: [
        { key: 'question', name: '設問', meaning: '故意用問句說話，引起別人的好奇或思考。', example: '課文用「為了一匹馬，處死一個人？」這個問句，讓讀者想一想這樣做對不對。',
          show: { sentence: '為什麼天空是藍色的呢？' },
          yesno: [
            { id: 'rh-qu-y1', sentence: '你知道馬一天可以跑多遠嗎？', answer: true, clue: '提示：這句話有沒有用問句，引起別人的好奇？', explain: '是設問：用問句讓人想知道答案。' },
            { id: 'rh-qu-y2', sentence: '馬跑得很快。', answer: false, clue: '提示：這句話裡有沒有問句？', explain: '不是設問：這句話沒有提出問題。' }
          ],
          pick: [
            { id: 'rh-qu-p1', options: ['古時候的人怎麼傳遞消息呢？', '古時候的人用馬傳消息。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「古時候的人怎麼傳遞消息呢？」是設問。' },
            { id: 'rh-qu-p2', options: ['你有沒有說過讓人難過的話？', '說話要有禮貌。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「你有沒有說過讓人難過的話？」是設問。' },
            { id: 'rh-qu-p3', options: ['為了一點小事生氣，值得嗎？', '他很生氣。', '他在發脾氣。'], clue: '提示：哪一句是在問問題，讓人思考？', explain: '「為了一點小事生氣，值得嗎？」是設問。' },
            { id: 'rh-qu-p4', options: ['聰明的人遇到難題會怎麼做呢？', '他很聰明。', '題目很難。'], clue: '提示：哪一句是在問問題，讓人好奇？', explain: '「聰明的人遇到難題會怎麼做呢？」是設問。' },
            { id: 'rh-qu-p5', options: ['一句好話，能不能改變一個人呢？', '他說了一句好話。', '好話讓人開心。', '我愛聽故事。'], clue: '提示：哪一句有問號，讓人想一想？', explain: '「一句好話，能不能改變一個人呢？」是設問。' },
            { id: 'rh-qu-p6', options: ['人真的比不上一匹馬嗎？', '馬很可愛。', '人會騎馬。', '我喜歡馬。'], clue: '提示：哪一句是在問問題，讓人思考？', explain: '「人真的比不上一匹馬嗎？」是設問。' }
          ] },
        { key: 'parallel', name: '排比', meaning: '用三個以上樣子很像的句子連著說，讀起來很有力量。', example: '晏子連著說出第一條、第二條、第三條罪，句子的樣子很像，一句比一句有力量。',
          show: { sentence: '這是第一個好處，這是第二個好處，這是第三個好處。', mark: ['這是第一個好處', '這是第二個好處', '這是第三個好處'] },
          yesno: [
            { id: 'rh-pa-y1', sentence: '他會游泳，會騎車，會溜冰。', answer: true, mark: ['會游泳', '會騎車', '會溜冰'], clue: '提示：這句話有沒有三個樣子很像的句子連在一起？', explain: '是排比：三個「會＋做什麼」連著說。' },
            { id: 'rh-pa-y2', sentence: '他會游泳。', answer: false, clue: '提示：這句話有幾個樣子很像的句子？', explain: '不是排比：只有一句話，沒有三個樣子很像的句子。' }
          ],
          pick: [
            { id: 'rh-pa-p1', options: ['他不怕冷，不怕熱，不怕累。', '他很勇敢。'], mark: ['不怕冷', '不怕熱', '不怕累'], clue: '提示：哪一句有三個「不怕……」？', explain: '「他不怕冷，不怕熱，不怕累」是排比。' },
            { id: 'rh-pa-p2', options: ['書是老師，書是朋友，書是寶藏。', '我喜歡看書。'], mark: ['書是老師', '書是朋友', '書是寶藏'], clue: '提示：哪一句有三個「書是……」？', explain: '「書是老師，書是朋友，書是寶藏」是排比。' },
            { id: 'rh-pa-p3', options: ['鳥在唱，花在笑，風在跳。', '鳥在唱歌。', '花開了。'], mark: ['鳥在唱', '花在笑', '風在跳'], clue: '提示：哪一句有三個樣子很像的句子？', explain: '「鳥在唱，花在笑，風在跳」是排比。' },
            { id: 'rh-pa-p4', options: ['要愛家人，要愛朋友，要愛自己。', '我愛家人。', '朋友很重要。'], mark: ['要愛家人', '要愛朋友', '要愛自己'], clue: '提示：哪一句有三個「要愛……」？', explain: '「要愛家人，要愛朋友，要愛自己」是排比。' },
            { id: 'rh-pa-p5', options: ['他吃得飽，睡得好，玩得開心。', '他吃飽了。', '他睡著了。', '他在玩。'], mark: ['吃得飽', '睡得好', '玩得開心'], clue: '提示：哪一句有三個「……得……」？', explain: '「吃得飽，睡得好，玩得開心」是排比。' },
            { id: 'rh-pa-p6', options: ['早上聽鳥叫，中午看白雲，晚上數星星。', '早上很涼。', '中午很熱。', '晚上很黑。'], mark: ['早上聽鳥叫', '中午看白雲', '晚上數星星'], clue: '提示：哪一句有三個「什麼時候＋做什麼」？', explain: '「早上聽鳥叫，中午看白雲，晚上數星星」是排比。' }
          ] }
      ],
      quiz: [
        { id: 'rh1', sentence: '小鳥為什麼會唱歌呢？', answer: '設問', clue: '提示：這句話是不是在問問題，讓人想知道答案？', explain: '答案是「設問」：用問句引起好奇。' },
        { id: 'rh2', sentence: '為了一個玩具吵架，值得嗎？', answer: '設問', clue: '提示：句子最後有沒有問號？是不是要人想一想？', explain: '答案是「設問」：用問句讓人思考。' },
        { id: 'rh3', sentence: '他是好兒子，是好學生，是好朋友。', answer: '排比', mark: ['是好兒子', '是好學生', '是好朋友'], clue: '提示：有沒有三個「是好……」連在一起？', explain: '答案是「排比」：三個樣子很像的句子。' },
        { id: 'rh4', sentence: '跑得快，跳得高，投得準。', answer: '排比', mark: ['跑得快', '跳得高', '投得準'], clue: '提示：有沒有三個「……得……」連在一起？', explain: '答案是「排比」：三個樣子很像的句子連著說。' }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = d;
  else { root.H3A_WORDS = root.H3A_WORDS || {}; root.H3A_WORDS.W02 = d; }
})(this);

// Canonical 66-book catalog. Add future published chapter records to studyBooks.
const bookGroups = [
 {id:'torah',testament:'ot',label:'摩西五經',books:[
 ['genesis','創世記','Genesis',50],['exodus','出埃及記','Exodus',40],['leviticus','利未記','Leviticus',27],['numbers','民數記','Numbers',36],['deuteronomy','申命記','Deuteronomy',34]]},
 {id:'history-ot',testament:'ot',label:'歷史書',books:[
 ['joshua','約書亞記','Joshua',24],['judges','士師記','Judges',21],['ruth','路得記','Ruth',4],['1-samuel','撒母耳記上','1 Samuel',31],['2-samuel','撒母耳記下','2 Samuel',24],['1-kings','列王紀上','1 Kings',22],['2-kings','列王紀下','2 Kings',25],['1-chronicles','歷代志上','1 Chronicles',29],['2-chronicles','歷代志下','2 Chronicles',36],['ezra','以斯拉記','Ezra',10],['nehemiah','尼希米記','Nehemiah',13],['esther','以斯帖記','Esther',10]]},
 {id:'wisdom',testament:'ot',label:'詩歌智慧書',books:[
 ['job','約伯記','Job',42],['psalms','詩篇','Psalms',150],['proverbs','箴言','Proverbs',31],['ecclesiastes','傳道書','Ecclesiastes',12],['song-of-songs','雅歌','Song of Songs',8]]},
 {id:'major',testament:'ot',label:'大先知書',books:[
 ['isaiah','以賽亞書','Isaiah',66],['jeremiah','耶利米書','Jeremiah',52],['lamentations','耶利米哀歌','Lamentations',5],['ezekiel','以西結書','Ezekiel',48],['daniel','但以理書','Daniel',12]]},
 {id:'minor',testament:'ot',label:'小先知書',books:[
 ['hosea','何西阿書','Hosea',14],['joel','約珥書','Joel',3],['amos','阿摩司書','Amos',9],['obadiah','俄巴底亞書','Obadiah',1],['jonah','約拿書','Jonah',4],['micah','彌迦書','Micah',7],['nahum','那鴻書','Nahum',3],['habakkuk','哈巴谷書','Habakkuk',3],['zephaniah','西番雅書','Zephaniah',3],['haggai','哈該書','Haggai',2],['zechariah','撒迦利亞書','Zechariah',14],['malachi','瑪拉基書','Malachi',4]]},
 {id:'gospels',testament:'nt',label:'福音書',books:[
 ['matthew','馬太福音','Matthew',28],['mark','馬可福音','Mark',16],['luke','路加福音','Luke',24],['john','約翰福音','John',21]]},
 {id:'history-nt',testament:'nt',label:'歷史書',books:[['acts','使徒行傳','Acts',28]]},
 {id:'pauline',testament:'nt',label:'保羅書信',books:[
 ['romans','羅馬書','Romans',16],['1-corinthians','哥林多前書','1 Corinthians',16],['2-corinthians','哥林多後書','2 Corinthians',13],['galatians','加拉太書','Galatians',6],['ephesians','以弗所書','Ephesians',6],['philippians','腓立比書','Philippians',4],['colossians','歌羅西書','Colossians',4],['1-thessalonians','帖撒羅尼迦前書','1 Thessalonians',5],['2-thessalonians','帖撒羅尼迦後書','2 Thessalonians',3],['1-timothy','提摩太前書','1 Timothy',6],['2-timothy','提摩太後書','2 Timothy',4],['titus','提多書','Titus',3],['philemon','腓利門書','Philemon',1]]},
 {id:'general',testament:'nt',label:'其他書信',books:[
 ['hebrews','希伯來書','Hebrews',13],['james','雅各書','James',5],['1-peter','彼得前書','1 Peter',5],['2-peter','彼得後書','2 Peter',3],['1-john','約翰一書','1 John',5],['2-john','約翰二書','2 John',1],['3-john','約翰三書','3 John',1],['jude','猶大書','Jude',1]]},
 {id:'apocalyptic',testament:'nt',label:'啟示文學',books:[['revelation','啟示錄','Revelation',22]]}
];
const books=bookGroups.flatMap(g=>g.books.map(([id,zh,en,chapterCount])=>({id,zh,en,chapterCount,group:g.id,testament:g.testament})));
const studyBooks={
 galatians: {chapters: fullChapters.map((c,i)=>({...c,n:i+1,markdown:'full/chapter'+(i+1)+'.md',summary:chapters[i]?.summary||''})), scholars,terms},
 '1-thessalonians': {chapters:thessaloniansChapters},
 leviticus: {chapters:leviticusChapters},
 numbers: {chapters:numbersChapters}
};

/* ------------------------------------------------------------------
   Everything you are likely to change is in this file.
   - Recordings: put the file in audio/ and write its path in audio.
     Until then a demo runs as a silent preview, and the page says so.
   - Models: write the address in RELEASE and its link appears.
   ------------------------------------------------------------------ */
const SITE={name:'आवाज',
 progress:true, // the "Work in progress" card under the titles. Change to false when the models are out.
 github:'https://github.com/paudel-apil',agent:'https://github.com/paudel-apil/nepali-voice',portfolio:'https://paudel-apil.github.io'};
const RELEASE={listen:'',speak:'',who:'',write:'',universal:''};

/* Speech recognition: at is when each word starts, in seconds. Leave it out and the words are spread evenly. */
const LISTEN={audio:'',seconds:7,text:'आज काठमाडौंको मौसम अलि चिसो छ, त्यसैले न्यानो लुगा लगाएर बाहिर जानुहोस्।',at:null};

/* Speech synthesis */
const SPEAK={text:'नमस्ते, म तपाईंलाई के सहयोग गर्न सक्छु?',moods:['Plain','Happy','Sad','Surprised']};

/* Diarization: who speaks, from when, to when, in seconds */
const WHO={audio:'',seconds:20,turns:[
 {who:0,from:.4,to:4.2,text:'भोलि कति बजे भेट्ने?'},
 {who:1,from:4.5,to:8.8,text:'दस बजे ठीक हुन्छ।'},
 {who:0,from:9.2,to:11.8,text:'उही चिया पसलमा?'},
 {who:1,from:11.5,to:13.5,text:'हो, त्यहीँ।'},
 {who:2,from:12.4,to:15.6,text:'म अलि ढिलो आउँछु है!'},
 {who:0,from:15.8,to:17.4,text:'फेरि?'},
 {who:1,from:17.8,to:19.8,text:'सधैँ यस्तै हो!'}
]};

/* Transliteration */
const WRITE=[
 ['bholi kati baje bhetne?','भोलि कति बजे भेट्ने?'],
 ['malai momo man parchha','मलाई मोमो मन पर्छ'],
 ['aaja pani parchha ki?','आज पानी पर्छ कि?']
];
const UNIVERSAL=[
 {word:'namaste',in:{Devanagari:'नमस्ते',Bengali:'নমস্তে',Gujarati:'નમસ્તે',Tamil:'நமஸ்தே',Telugu:'నమస్తే',Gurmukhi:'ਨਮਸਤੇ'}},
 {word:'didi',in:{Devanagari:'दिदी',Bengali:'দিদি',Gujarati:'દીદી',Tamil:'தீதி',Telugu:'దీదీ',Gurmukhi:'ਦੀਦੀ'}}
];

/* The voices, with their published test scores:
   error = wrong characters in %, pace = characters a second, natural = UTMOS score */
const VOICES=[
 {id:'rasa_Female',name:'Rasa, female',error:2.7,pace:9.8,natural:3.28,audio:''},
 {id:'rasa_Male',name:'Rasa, male',error:3.7,pace:11.0,natural:3.38,audio:''},
 {id:'ne_Male',name:'Male',error:2.6,pace:11.4,natural:2.91,audio:''},
 {id:'ivr_S4256923500327821',name:'Speaker 7821',error:3.7,pace:9.8,natural:2.77,audio:''},
 {id:'ivr_S4256993600327187',name:'Speaker 7187',error:3.5,pace:10.8,natural:2.79,audio:''},
 {id:'ivr_S4257015800301515',name:'Speaker 1515',error:4.0,pace:11.4,natural:2.52,audio:''},
 {id:'ivr_S4257121500339169',name:'Speaker 9169',error:4.1,pace:10.8,natural:2.64,audio:''},
 {id:'ivr_S4257607000303938',name:'Speaker 3938',error:3.9,pace:10.8,natural:2.81,audio:''},
 {id:'ivr_S4257607600384660',name:'Speaker 4660',error:3.7,pace:10.4,natural:2.81,audio:''},
 {id:'ivr_S4258045700390584',name:'Speaker 0584',error:5.8,pace:11.5,natural:2.30,audio:''},
 {id:'ivr_S4258052200390134',name:'Speaker 0134',error:3.5,pace:10.7,natural:2.72,audio:''},
 {id:'ivr_S4258070000390574',name:'Speaker 0574',error:4.0,pace:10.8,natural:2.35,audio:''},
 {id:'ivr_S4258147000367444',name:'Speaker 7444',error:3.0,pace:9.9,natural:2.68,audio:''},
 {id:'ivr_S4258148200398701',name:'Speaker 8701',error:3.9,pace:9.9,natural:2.47,audio:''},
 {id:'ivr_S4258174000316342',name:'Speaker 6342',error:4.2,pace:10.5,natural:2.76,audio:''},
 {id:'ivr_S4259031200302942',name:'Speaker 2942',error:3.3,pace:10.3,natural:2.83,audio:''},
 {id:'ivr_S4259279700316061',name:'Speaker 6061',error:3.5,pace:10.2,natural:2.79,audio:''},
 {id:'ivr_S4259311700374147',name:'Speaker 4147',error:3.4,pace:10.3,natural:2.86,audio:''},
 {id:'ivr_S4259329100365878',name:'Speaker 5878',error:4.1,pace:10.4,natural:2.62,audio:''},
 {id:'ivr_S4259338500382681',name:'Speaker 2681',error:3.4,pace:10.6,natural:2.93,audio:''},
 {id:'ivr_S4259382400392883',name:'Speaker 2883',error:3.5,pace:10.8,natural:2.63,audio:''},
 {id:'ivr_S4259408000357437',name:'Speaker 7437',error:3.0,pace:10.1,natural:3.04,audio:''},
 {id:'ivr_S4259447300361272',name:'Speaker 1272',error:2.7,pace:9.9,natural:2.97,audio:''},
 {id:'ivr_S4259853400383982',name:'Speaker 3982',error:3.1,pace:10.0,natural:2.55,audio:''}
];

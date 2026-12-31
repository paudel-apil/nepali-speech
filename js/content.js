/* ------------------------------------------------------------------
   Everything you are likely to change is in this file.
   - Recordings: put the file in audio/ and write its path in audio.
     Until then a demo runs as a silent preview, and the page says so.
   - Models: write the address in RELEASE and its link appears.
   ------------------------------------------------------------------ */
const SITE={name:'आवाज',
 progress:true, // the "Work in progress" card on the home page. Change to false when every model is out.
 github:'https://github.com/paudel-apil',agent:'https://github.com/paudel-apil/nepali-voice',portfolio:'https://paudel-apil.github.io'};
const RELEASE={listen:'https://huggingface.co/paudelapil/nepali_asr',speak:'https://huggingface.co/paudelapil/nepali_tts',who:'',write:'',universal:''};

/* Speech recognition: each clip is a button. text is what nepali_asr wrote down, mistakes included.
   at is when each word starts, in seconds. Leave it out and the words are spread evenly. */
const LISTEN=[
 {name:'The weather',audio:'audio/listen/weather.mp3',seconds:5.48,note:'Read by the Male voice from Speak.',
  text:'आज काठमाडौँको मौसम अलि चिसो छ त्यसैले न्यानो लुगा लगाएर बाहिर जानुहोस्',
  at:[0.2, 0.56, 1.36, 1.8, 2.08, 2.52, 2.92, 3.44, 3.8, 4.12, 4.56, 4.92]},
 {name:'Home',audio:'audio/listen/home.mp3',seconds:4.92,note:'A real person, from FLEURS.',
  text:'मध्यपूर्वको न्यानो मौसममा घर त्यति महत्त्वपूर्ण थिएन',
  at:[0.72, 1.68, 2.12, 2.68, 3.0, 3.36, 4.12]},
 {name:'The Earth',audio:'audio/listen/earth.mp3',seconds:8.4,note:'A real person, from FLEURS.',
  text:'यो समझदार देखिन्छ किनभने पृथ्वीले यो चलिरहेको जस्तो महसुस गर्दैन गर्छ त',
  at:[0.4, 0.68, 1.44, 1.96, 2.68, 3.64, 4.0, 4.92, 5.32, 5.88, 6.76, 7.24]},
 {name:'Mosquitoes',audio:'audio/listen/mosquito.mp3',seconds:5.76,note:'A real person, from FLEURS.',
  text:'सुँगुरहरू यो रोगका वाहक हुन्छन् र त्यसपछि यो लामखुट्टे हुँदै मानवमा सर्छ',
  at:[0.68, 1.56, 1.76, 2.16, 2.52, 2.84, 3.12, 3.64, 3.8, 4.4, 4.6, 5.04]},
 {name:'Rumours, with mistakes',audio:'audio/listen/rumours.mp3',seconds:5.4,note:'A real person, from FLEURS. The model misheard two words: they said अफवाहहरूलाई and बकवास.',
  text:'उनले अखुवाहरूलाई राजनीतिक बकुवास र मूर्खताका रूपमा उल्लेख गरे',
  at:[0.68, 1.2, 2.24, 2.84, 3.36, 3.44, 4.0, 4.32, 4.72]}
];

/* Speech synthesis. Every line is recorded by the first three voices in every mood:
   audio/speak/<voice id>-<line id>-<mood in lower case>.mp3 */
const SPEAK={lines:[
 {id:'greeting',name:'Greeting',text:'नमस्ते, म तपाईंलाई के सहयोग गर्न सक्छु?'},
 {id:'thanks',name:'Thanks',text:'तपाईंको प्रश्नको लागि धन्यवाद, म छोटकरीमा भन्छु।'},
 {id:'tea',name:'Tea',text:'भोलि बिहान दस बजे चिया पसलमा भेटौँ है!'},
 {id:'momo',name:'Momo',text:'मलाई मोमो धेरै मन पर्छ, तपाईंलाई नि?'}
],moods:['Plain','Happy','Sad','Surprised']};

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
   error = wrong characters in %, pace = characters a second, natural = UTMOS score. audio is the Greeting line, for the voices page. */
const VOICES=[
 {id:'rasa_Female',name:'Rasa, female',error:2.7,pace:9.8,natural:3.28,audio:'audio/voices/rasa_Female.mp3'},
 {id:'rasa_Male',name:'Rasa, male',error:3.7,pace:11.0,natural:3.38,audio:'audio/voices/rasa_Male.mp3'},
 {id:'ne_Male',name:'Male',error:2.6,pace:11.4,natural:2.91,audio:'audio/voices/ne_Male.mp3'},
 {id:'ivr_S4256923500327821',name:'Speaker 7821',error:3.7,pace:9.8,natural:2.77,audio:'audio/voices/ivr_S4256923500327821.mp3'},
 {id:'ivr_S4256993600327187',name:'Speaker 7187',error:3.5,pace:10.8,natural:2.79,audio:'audio/voices/ivr_S4256993600327187.mp3'},
 {id:'ivr_S4257015800301515',name:'Speaker 1515',error:4.0,pace:11.4,natural:2.52,audio:'audio/voices/ivr_S4257015800301515.mp3'},
 {id:'ivr_S4257121500339169',name:'Speaker 9169',error:4.1,pace:10.8,natural:2.64,audio:'audio/voices/ivr_S4257121500339169.mp3'},
 {id:'ivr_S4257607000303938',name:'Speaker 3938',error:3.9,pace:10.8,natural:2.81,audio:'audio/voices/ivr_S4257607000303938.mp3'},
 {id:'ivr_S4257607600384660',name:'Speaker 4660',error:3.7,pace:10.4,natural:2.81,audio:'audio/voices/ivr_S4257607600384660.mp3'},
 {id:'ivr_S4258045700390584',name:'Speaker 0584',error:5.8,pace:11.5,natural:2.30,audio:'audio/voices/ivr_S4258045700390584.mp3'},
 {id:'ivr_S4258052200390134',name:'Speaker 0134',error:3.5,pace:10.7,natural:2.72,audio:'audio/voices/ivr_S4258052200390134.mp3'},
 {id:'ivr_S4258070000390574',name:'Speaker 0574',error:4.0,pace:10.8,natural:2.35,audio:'audio/voices/ivr_S4258070000390574.mp3'},
 {id:'ivr_S4258147000367444',name:'Speaker 7444',error:3.0,pace:9.9,natural:2.68,audio:'audio/voices/ivr_S4258147000367444.mp3'},
 {id:'ivr_S4258148200398701',name:'Speaker 8701',error:3.9,pace:9.9,natural:2.47,audio:'audio/voices/ivr_S4258148200398701.mp3'},
 {id:'ivr_S4258174000316342',name:'Speaker 6342',error:4.2,pace:10.5,natural:2.76,audio:'audio/voices/ivr_S4258174000316342.mp3'},
 {id:'ivr_S4259031200302942',name:'Speaker 2942',error:3.3,pace:10.3,natural:2.83,audio:'audio/voices/ivr_S4259031200302942.mp3'},
 {id:'ivr_S4259279700316061',name:'Speaker 6061',error:3.5,pace:10.2,natural:2.79,audio:'audio/voices/ivr_S4259279700316061.mp3'},
 {id:'ivr_S4259311700374147',name:'Speaker 4147',error:3.4,pace:10.3,natural:2.86,audio:'audio/voices/ivr_S4259311700374147.mp3'},
 {id:'ivr_S4259329100365878',name:'Speaker 5878',error:4.1,pace:10.4,natural:2.62,audio:'audio/voices/ivr_S4259329100365878.mp3'},
 {id:'ivr_S4259338500382681',name:'Speaker 2681',error:3.4,pace:10.6,natural:2.93,audio:'audio/voices/ivr_S4259338500382681.mp3'},
 {id:'ivr_S4259382400392883',name:'Speaker 2883',error:3.5,pace:10.8,natural:2.63,audio:'audio/voices/ivr_S4259382400392883.mp3'},
 {id:'ivr_S4259408000357437',name:'Speaker 7437',error:3.0,pace:10.1,natural:3.04,audio:'audio/voices/ivr_S4259408000357437.mp3'},
 {id:'ivr_S4259447300361272',name:'Speaker 1272',error:2.7,pace:9.9,natural:2.97,audio:'audio/voices/ivr_S4259447300361272.mp3'},
 {id:'ivr_S4259853400383982',name:'Speaker 3982',error:3.1,pace:10.0,natural:2.55,audio:'audio/voices/ivr_S4259853400383982.mp3'}
];

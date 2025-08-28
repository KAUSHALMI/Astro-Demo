// Zodiac signs
const signs = [
  { key:'aries', label:'मेष', start:'03-21', end:'04-19' },
  { key:'taurus', label:'वृषभ', start:'04-20', end:'05-20' },
  { key:'gemini', label:'मिथुन', start:'05-21', end:'06-20' },
  { key:'cancer', label:'कर्क', start:'06-21', end:'07-22' },
  { key:'leo', label:'सिंह', start:'07-23', end:'08-22' },
  { key:'virgo', label:'कन्या', start:'08-23', end:'09-22' },
  { key:'libra', label:'तुला', start:'09-23', end:'10-22' },
  { key:'scorpio', label:'वृश्चिक', start:'10-23', end:'11-21' },
  { key:'sagittarius', label:'धनु', start:'11-22', end:'12-21' },
  { key:'capricorn', label:'मकर', start:'12-22', end:'01-19' },
  { key:'aquarius', label:'कुंभ', start:'01-20', end:'02-18' },
  { key:'pisces', label:'मीन', start:'02-19', end:'03-20' }
];

// Demo rashifal
const rashifalTexts = {
  aries:["आज नए अवसर मिलेंगे.","परिवार में खुशियाँ आएँगी."],
  taurus:["धन लाभ के योग.","सेहत पर ध्यान दें."],
  gemini:["मित्रों से सहयोग मिलेगा.","नई योजना सफल होगी."],
  cancer:["आत्मविश्वास बढ़ेगा.","सकारात्मक सोच रखें."],
  leo:["मान-सम्मान मिलेगा.","यात्रा के योग."],
  virgo:["काम में सफलता मिलेगी.","सेहत अच्छी रहेगी."],
  libra:["पार्टनर से सहयोग.","विवादों का अंत."],
  scorpio:["नया निवेश लाभदायक.","मन प्रसन्न रहेगा."],
  sagittarius:["नए रिश्ते बनेंगे.","सीखने के अवसर."],
  capricorn:["कड़ी मेहनत का फल.","आर्थिक स्थिति बेहतर."],
  aquarius:["नई सोच से प्रगति.","दोस्तों का साथ."],
  pisces:["आध्यात्मिक रुचि बढ़ेगी.","आराम करें."]
};

// Build signs grid
const grid = document.getElementById('signsGrid');
signs.forEach(s=>{
  const btn=document.createElement('button');
  btn.className='sign-btn';
  btn.textContent=s.label;
  btn.onclick=()=>showRashifal(s.key);
  grid.appendChild(btn);
});

function showRashifal(key){
  const box=document.getElementById('rashifalBox');
  const arr=rashifalTexts[key]||["आज सामान्य दिन है."];
  const tip=arr[new Date().getDate()%arr.length];
  box.innerHTML=`<h3>${key.toUpperCase()}</h3><p>${tip}</p>`;
  box.classList.remove('hide');
}

// Future form
function getSign(mmdd){
  const [m,d]=mmdd.split('-').map(n=>parseInt(n));
  const md=m*100+d;
  const range=(s,e)=>{
    const [sm,sd]=s.split('-').map(Number);
    const [em,ed]=e.split('-').map(Number);
    const sN=sm*100+sd,eN=em*100+ed;
    return sN<=eN ? (md>=sN && md<=eN):(md>=sN||md<=eN);
  };
  return signs.find(s=>range(s.start,s.end));
}

document.getElementById('futureForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('fname').value.trim();
  const dob=document.getElementById('dob').value;
  if(!dob) return;
  const sign=getSign(dob.slice(5));
  const box=document.getElementById('futureResult');
  if(sign){
    box.innerHTML=`<h3>नमस्ते, ${name}!</h3><p>आपकी राशि: <strong>${sign.label}</strong></p><p>${(rashifalTexts[sign.key]||['शुभ दिन'])[0]}</p>`;
    box.classList.remove('hide');
  }
});

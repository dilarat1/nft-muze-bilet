// ============================================================
//  contract.js — Config, 24 Museums, Pre-populated Data
// ============================================================
const CONTRACT_ADDRESS = "0xA48395BF4d6A0055D2368C55566075d3A5dD1267";
const ADMIN_MUSEUM = "ayasofya";
const CHAIN_CONFIG = { chainId:"0xaa36a7", chainName:"Sepolia", rpcUrls:["https://rpc.ankr.com/eth_sepolia"], nativeCurrency:{name:"SepoliaETH",symbol:"ETH",decimals:18}, blockExplorerUrls:["https://sepolia.etherscan.io"] };
const CONTRACT_ABI = [
  {inputs:[],name:"owner",outputs:[{name:"",type:"address"}],stateMutability:"view",type:"function"},
  {inputs:[],name:"tokenCounter",outputs:[{name:"",type:"uint256"}],stateMutability:"view",type:"function"},
  {inputs:[{name:"",type:"uint256"}],name:"ownerOf",outputs:[{name:"",type:"address"}],stateMutability:"view",type:"function"},
  {inputs:[{name:"",type:"uint256"}],name:"tokenURI",outputs:[{name:"",type:"string"}],stateMutability:"view",type:"function"},
  {inputs:[{name:"to",type:"address"},{name:"uri",type:"string"}],name:"mint",outputs:[{name:"",type:"uint256"}],stateMutability:"nonpayable",type:"function"},
  {inputs:[{name:"from",type:"address"},{name:"to",type:"address"},{name:"tokenId",type:"uint256"}],name:"transferFrom",outputs:[],stateMutability:"nonpayable",type:"function"}
];

// ── 24 Museums ────────────────────────────────────────────────
const MUSEUMS = [
  {id:"ayasofya",name:"Ayasofya Müzesi",city:"İstanbul",desc:"1500 yıllık Bizans katedrali ve Osmanlı camisi. Muhteşem kubbesi ile dünya mirası.",price:"0.02",emoji:"🕌",points:50,tier:"legendary",accent:"#c9a23c",img:"assets/nft_ayasofya.png",hue:0,sold:187,supply:500},
  {id:"gobekli",name:"Göbeklitepe",city:"Şanlıurfa",desc:"12.000 yıllık insanlığın en eski tapınağı. UNESCO Dünya Mirası.",price:"0.02",emoji:"🗿",points:50,tier:"legendary",accent:"#8e6a00",img:"assets/nft_gobekli.png",hue:0,sold:143,supply:300},
  {id:"topkapi",name:"Topkapı Sarayı",city:"İstanbul",desc:"Osmanlı padişahlarının 400 yıl yaşadığı görkemli saray kompleksi.",price:"0.02",emoji:"👑",points:50,tier:"legendary",accent:"#2e8b6a",img:"assets/nft_topkapi.png",hue:0,sold:211,supply:500},
  {id:"efes",name:"Efes Antik Kenti",city:"İzmir",desc:"Antik dünyanın en büyük şehirlerinden biri. Celsus Kütüphanesi ile ünlü.",price:"0.02",emoji:"🏛️",points:50,tier:"legendary",accent:"#c0392b",img:"assets/nft_efes.png",hue:0,sold:168,supply:400},
  {id:"dolmabahce",name:"Dolmabahçe Sarayı",city:"İstanbul",desc:"Boğaz kıyısında Avrupai tarzda inşa edilmiş son Osmanlı sarayı.",price:"0.01",emoji:"🏛️",points:25,tier:"premium",accent:"#6a3fa0",img:"assets/nft_dolmabahce.png",hue:0,sold:95,supply:300},
  {id:"kapadokya",name:"Göreme Açık Hava Müzesi",city:"Nevşehir",desc:"Kapadokya'nın kaya kiliseler ve peri bacaları ile ünlü müzesi.",price:"0.01",emoji:"🎈",points:25,tier:"premium",accent:"#e67e22",img:"assets/nft_kapadokya.png",hue:0,sold:132,supply:350},
  {id:"pamukkale",name:"Pamukkale Travertenleri",city:"Denizli",desc:"Bembeyaz kireçtaşı teraslar ve antik termal havuzlar.",price:"0.01",emoji:"💎",points:25,tier:"premium",accent:"#2980b9",img:"assets/nft_pamukkale.png",hue:0,sold:88,supply:250},
  {id:"nemrut",name:"Nemrut Dağı",city:"Adıyaman",desc:"2150m zirvesindeki dev tanrı heykelleri. UNESCO Dünya Mirası.",price:"0.01",emoji:"⛰️",points:25,tier:"premium",accent:"#d35400",img:"assets/nft_nemrut.jpg",hue:0,sold:76,supply:200},
  {id:"sumela",name:"Sümela Manastırı",city:"Trabzon",desc:"Karadağ yamaçlarına oyulmuş 1600 yıllık Ortodoks manastırı.",price:"0.01",emoji:"⛪",points:25,tier:"premium",accent:"#27ae60",img:"assets/nft_sumela.png",hue:0,sold:64,supply:200},
  {id:"aspendos",name:"Aspendos Tiyatrosu",city:"Antalya",desc:"Dünyanın en iyi korunmuş Roma tiyatrosu. 15.000 kişilik.",price:"0.01",emoji:"🎭",points:25,tier:"premium",accent:"#d4a76a",img:"assets/nft_aspendos.png",hue:0,sold:102,supply:300},
  {id:"zeugma",name:"Zeugma Mozaik Müzesi",city:"Gaziantep",desc:"Dünyanın en büyük mozaik müzesi. Çingene Kızı ile ünlü.",price:"0.01",emoji:"🎨",points:25,tier:"premium",accent:"#8e44ad",img:"assets/nft_zeugma.png",hue:0,sold:57,supply:200},
  {id:"anitkabir",name:"Anıtkabir",city:"Ankara",desc:"Türkiye Cumhuriyeti kurucusu Atatürk'ün anıt mezarı.",price:"0.01",emoji:"🇹🇷",points:25,tier:"premium",accent:"#e74c3c",img:"assets/nft_anitkabir.png",hue:0,sold:198,supply:500},
  {id:"galata",name:"Galata Kulesi",city:"İstanbul",desc:"1348'den kalma İstanbul'un ikonik kulesi. 360° panoramik manzara.",price:"0.005",emoji:"🗼",points:10,tier:"standard",accent:"#7f8c8d",img:"assets/nft_galata.png",hue:0,sold:234,supply:1000},
  {id:"truva",name:"Truva Antik Kenti",city:"Çanakkale",desc:"Homeros'un İlyada destanının efsanevi şehri.",price:"0.005",emoji:"🐴",points:10,tier:"standard",accent:"#8b5e3c",img:"assets/nft_truva.png",hue:0,sold:89,supply:400},
  {id:"mevlana",name:"Mevlana Müzesi",city:"Konya",desc:"Mevlana Celaleddin Rumi'nin türbesi. Yeşil kubbe.",price:"0.005",emoji:"🌀",points:10,tier:"standard",accent:"#1abc9c",img:"assets/nft_mevlana.png",hue:0,sold:112,supply:400},
  {id:"bodrum",name:"Bodrum Sualtı Müzesi",city:"Muğla",desc:"St. Peter Kalesi içindeki sualtı arkeoloji müzesi.",price:"0.005",emoji:"🤿",points:10,tier:"standard",accent:"#2980b9",img:"assets/nft_bodrum.png",hue:0,sold:45,supply:200},
  {id:"anadolu",name:"Anadolu Medeniyetleri",city:"Ankara",desc:"Hitit, Frig ve Urartu eserlerinin sergilendiği müze.",price:"0.005",emoji:"🏺",points:10,tier:"standard",accent:"#b8860b",img:"assets/nft_anadolu.png",hue:0,sold:67,supply:300},
  {id:"arkeoloji",name:"İstanbul Arkeoloji Müzesi",city:"İstanbul",desc:"Osmanlı ve antik dönem eserlerinin yer aldığı Türkiye'nin ilk müzesi.",price:"0.005",emoji:"🗿",points:10,tier:"standard",accent:"#5d4e37",img:"assets/nft_arkeoloji.png",hue:0,sold:78,supply:350},
  {id:"mardin",name:"Mardin Müzesi",city:"Mardin",desc:"Mezopotamya'nın kapısı. Taş evleri ve tarihi medreseleri.",price:"0.005",emoji:"🧱",points:10,tier:"standard",accent:"#a0522d",img:"assets/nft_mardin.png",hue:0,sold:34,supply:200},
  {id:"pergamon",name:"Pergamon Antik Kenti",city:"İzmir",desc:"Helenistik dönemin önemli kültür ve bilim merkezi.",price:"0.005",emoji:"🏛️",points:10,tier:"standard",accent:"#6b8e23",img:"assets/nft_pergamon.png",hue:0,sold:56,supply:250},
  {id:"safranbolu",name:"Safranbolu Evleri",city:"Karabük",desc:"Osmanlı sivil mimari mirası. UNESCO Dünya Mirası.",price:"0.005",emoji:"🏘️",points:10,tier:"standard",accent:"#cd853f",img:"assets/nft_safranbolu.png",hue:0,sold:41,supply:200},
  {id:"ani",name:"Ani Harabeleri",city:"Kars",desc:"Ortaçağ'ın '1001 kiliseler şehri'. Ermeni krallık başkenti.",price:"0.005",emoji:"🏚️",points:10,tier:"standard",accent:"#708090",img:"assets/nft_ani.png",hue:0,sold:28,supply:150},
  {id:"hattusa",name:"Hattuşa",city:"Çorum",desc:"Hitit İmparatorluğu'nun başkenti. UNESCO Dünya Mirası.",price:"0.005",emoji:"🦁",points:10,tier:"standard",accent:"#daa520",img:"assets/nft_hattusa.png",hue:0,sold:37,supply:200},
  {id:"afrodisias",name:"Afrodisias",city:"Aydın",desc:"Antik heykeltıraşlık okulu. UNESCO Dünya Mirası.",price:"0.005",emoji:"🏺",points:10,tier:"standard",accent:"#bc8f8f",img:"assets/nft_afrodisias.png",hue:0,sold:49,supply:250}
];
function getMuseumById(id){return MUSEUMS.find(m=>m.id===id)||{id,name:id,city:"?",desc:"",price:"0",emoji:"🎫",points:10,tier:"standard",accent:"#888",img:"assets/nft_ayasofya.png",hue:0,sold:0,supply:100};}
function tierLabel(t){if(t==="legendary")return'<span class="tier legendary">⭐ Efsanevi</span>';if(t==="premium")return'<span class="tier premium">💠 Premium</span>';return'<span class="tier standard">🎫 Standart</span>';}
function tierColor(t){return t==="legendary"?"#c9a23c":t==="premium"?"#818cf8":"#9a9484";}

// ── Rewards ───────────────────────────────────────────────────
const REWARDS=[
  {id:"bronz",name:"Bronz Gezgin",emoji:"🥉",cost:75,desc:"Kültür yolculuğuna ilk adım!"},
  {id:"gumus",name:"Gümüş Kaşif",emoji:"🥈",cost:150,desc:"Tarihi mekanları keşfeden gezgin!"},
  {id:"altin",name:"Altın Koleksiyoner",emoji:"🥇",cost:300,desc:"Müze koleksiyonunun ustası!"},
  {id:"elmas",name:"Elmas Tarih Ustası",emoji:"💎",cost:500,desc:"Efsanevi koleksiyoner statüsü!"}
];

// ── DATA LAYER ────────────────────────────────────────────────
const LS={
  p:()=>{try{return JSON.parse(localStorage.getItem("mnft_p")||"[]")}catch{return[]}},
  sp:(d)=>localStorage.setItem("mnft_p",JSON.stringify(d)),
  s:()=>{try{return JSON.parse(localStorage.getItem("mnft_s")||"{}")}catch{return{}}},
  ss:(d)=>localStorage.setItem("mnft_s",JSON.stringify(d))
};
function getAllPurchases(){return LS.p()}
function getMyPurchases(addr){return LS.p().filter(p=>p.buyer.toLowerCase()===addr.toLowerCase())}
function getPurchaseById(id){return LS.p().find(p=>p.id===id)}
function addPurchase(p){const l=LS.p();l.push(p);LS.sp(l);return p}
function updatePurchaseStatus(id,st){const l=LS.p();const i=l.findIndex(p=>p.id===id);if(i>=0){l[i].status=st;LS.sp(l)}return l[i]}
function getPendingUseRequests(mid){return LS.p().filter(p=>p.status==="pending_use"&&(!mid||p.museumId===mid))}
function getPurchasesByMuseum(mid){return LS.p().filter(p=>p.museumId===mid)}

// Scores
function getScores(){return LS.s()}
function getMyScore(a){return LS.s()[a.toLowerCase()]||{points:0,bought:0,used:0,gifted:0}}
function addPoints(a,pts,type){const s=LS.s(),k=a.toLowerCase();if(!s[k])s[k]={address:a,points:0,bought:0,used:0,gifted:0};s[k].points+=pts;s[k].address=a;if(type==="buy")s[k].bought++;if(type==="use")s[k].used++;if(type==="gift")s[k].gifted++;LS.ss(s);return s[k]}
function spendPoints(a,pts){const s=LS.s(),k=a.toLowerCase();if(!s[k]||s[k].points<pts)return false;s[k].points-=pts;LS.ss(s);return true}
function getLeaderboard(){return Object.values(LS.s()).sort((a,b)=>b.points-a.points)}

// Rewards
function getRedeemed(a){try{return JSON.parse(localStorage.getItem("mnft_r_"+a.toLowerCase())||"[]")}catch{return[]}}
function redeemReward(a,rid){const l=getRedeemed(a);if(!l.includes(rid)){l.push(rid);localStorage.setItem("mnft_r_"+a.toLowerCase(),JSON.stringify(l))}}
function hasReward(a,rid){return getRedeemed(a).includes(rid)}

function genTicketId(mid){return mid.slice(0,3).toUpperCase()+"-"+String(Math.floor(Math.random()*9000)+1000)}

// ── Wallet ────────────────────────────────────────────────────
async function connectWallet(){
  if(!window.ethereum)throw new Error("MetaMask bulunamadı!");
  const provider=new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts",[]);
  try{const n=await provider.getNetwork();if(n.chainId!==11155111n)await switchNet();}catch(e){console.warn("Chain switch:",e)}
  const signer=await provider.getSigner();
  return{provider,signer,address:await signer.getAddress()};
}
async function switchNet(){
  try{await window.ethereum.request({method:"wallet_switchEthereumChain",params:[{chainId:CHAIN_CONFIG.chainId}]})}
  catch(e){if(e.code===4902)await window.ethereum.request({method:"wallet_addEthereumChain",params:[CHAIN_CONFIG]});else throw e}
}
function getContract(s){return new ethers.Contract(CONTRACT_ADDRESS,CONTRACT_ABI,s)}

// ── Helpers ───────────────────────────────────────────────────
function showToast(msg,type="info"){
  document.querySelectorAll(".toast").forEach(t=>t.remove());
  const t=document.createElement("div");t.className=`toast toast-${type}`;t.textContent=msg;
  document.body.appendChild(t);requestAnimationFrame(()=>t.classList.add("show"));
  setTimeout(()=>{t.classList.remove("show");setTimeout(()=>t.remove(),400)},3500);
}
function shortAddr(a){return a?a.slice(0,6)+"…"+a.slice(-4):"";}
function showPtsPopup(pts){
  const p=document.createElement("div");p.className="pts-pop";p.textContent=`+${pts}`;
  document.body.appendChild(p);requestAnimationFrame(()=>p.classList.add("show"));setTimeout(()=>p.remove(),1600);
}
function fmtDate(d){if(!d)return"-";return new Date(d).toLocaleDateString("tr-TR",{day:"numeric",month:"short",year:"numeric"})}

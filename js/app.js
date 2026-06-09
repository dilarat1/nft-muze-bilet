// ============================================================
//  app.js — Unified Single-Page App
// ============================================================
let provider,signer,userAddress,contract,isOwner=false;
const ADMIN_WALLET = "0xEbd33D7c48F672CdE9eA5b6349397Ab35d395aFC";
const adminMockData = { sales: {}, history: [], leaderboard: [] };

document.addEventListener("DOMContentLoaded",()=>{
  renderMarketplace();
  document.getElementById("connectBtn").addEventListener("click",handleConnect);
  if(window.ethereum){
    window.ethereum.on("chainChanged",()=>location.reload());
  }
  // Oturum devam ettirme (sayfa yenilendiğinde otomatik bağlan)
  const savedAddr = localStorage.getItem("mnft_connected");
  if(savedAddr && window.ethereum){
    handleConnect();
  }
});



// ── Connect ───────────────────────────────────────────────────
async function handleConnect(){
  const btn=document.getElementById("connectBtn");
  btn.classList.add("btn-loading");btn.disabled=true;
  try{
    const w=await connectWallet();
    provider=w.provider;signer=w.signer;userAddress=w.address;
    contract=getContract(signer);
    // Check owner
    try{const ow=await contract.owner();isOwner=userAddress.toLowerCase()===ow.toLowerCase();}catch{isOwner=false;}
    onConnected();
  }catch(e){showToast(e.message||"Bağlantı hatası!","error")}
  finally{btn.classList.remove("btn-loading");btn.disabled=false}
}

function onConnected(){
  // Oturumu kaydet
  localStorage.setItem("mnft_connected", userAddress);
  
  // Update navbar
  document.getElementById("connectBtn").style.display="none";
  document.getElementById("disconnectBtn").style.display="inline-flex";
  const wi=document.getElementById("walletInfo");
  wi.innerHTML=`<span class="w-dot"></span>${shortAddr(userAddress)}`;
  wi.style.display="flex";
  
  const isAdmin = isOwner || (userAddress && userAddress.toLowerCase() === ADMIN_WALLET.toLowerCase());
  
  if (isAdmin) {
    // Hide user elements, show admin tabs
    document.getElementById("userTabs").style.display="none";
    document.getElementById("adminTabs").style.display="flex";
    document.getElementById("statsBar").style.display="none";
    showToast("✅ Yönetici girişi yapıldı!","success");
    switchTab("admin-verify");
  } else {
    // Show user tabs & user statsBar, hide admin tabs
    document.getElementById("userTabs").style.display="flex";
    document.getElementById("adminTabs").style.display="none";
    document.getElementById("statsBar").style.display="flex";
    updateUserStats();
    showToast("✅ Cüzdan bağlandı!","success");
    switchTab("explore");
  }
  
  // Setup tab clicks for all tab buttons
  document.querySelectorAll(".tab-btn").forEach(b=>{
    if(!b._clicked){
      b._clicked = true;
      b.addEventListener("click",()=>switchTab(b.dataset.tab));
    }
  });
}

function handleDisconnect(){
  // Oturumu temizle
  localStorage.removeItem("mnft_connected");
  provider=null; signer=null; userAddress=null; contract=null; isOwner=false;
  
  // Navbar'ı sıfırla
  document.getElementById("connectBtn").style.display="inline-flex";
  document.getElementById("disconnectBtn").style.display="none";
  document.getElementById("walletInfo").style.display="none";
  document.getElementById("userTabs").style.display="none";
  document.getElementById("adminTabs").style.display="none";
  document.getElementById("statsBar").style.display="none";
  
  // Tüm panelleri gizle, sadece explore'u göster
  document.querySelectorAll(".tab-panel").forEach(x=>x.classList.remove("active"));
  document.getElementById("panel-explore").classList.add("active");
  
  showToast("👋 Çıkış yapıldı!","info");
}

function switchTab(tab){
  document.querySelectorAll(".tab-btn").forEach(x=>x.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach(x=>x.classList.remove("active"));
  
  const activeBtn = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
  if(activeBtn) activeBtn.classList.add("active");
  
  const activePanel = document.getElementById("panel-"+tab);
  if(activePanel) activePanel.classList.add("active");
  
  if(tab==="collection")loadCollection();
  if(tab==="leaderboard")renderLeaderboard();
  if(tab==="rewards")renderRewardStore();
  
  // Admin views
  if(tab==="admin-sales")renderAdminSales();
  if(tab==="admin-history")renderAdminHistory();
  if(tab==="admin-leaderboard")renderAdminLeaderboard();
  if(tab==="admin-verify")initAdmin();
}

function updateUserStats(){
  if(!userAddress)return;
  const s=getMyScore(userAddress);
  document.getElementById("uPts").textContent=s.points;
  document.getElementById("uBought").textContent=s.bought;
  document.getElementById("uUsed").textContent=s.used;
  document.getElementById("uGifted").textContent=s.gifted;
}

// ══════════════════════════════════════════════════════════════
//  MARKETPLACE
// ══════════════════════════════════════════════════════════════
function renderMarketplace(){
  const grid=document.getElementById("marketGrid");
  grid.innerHTML=MUSEUMS.map(m=>{
    const remaining=m.supply-m.sold;
    const hueStyle=m.hue?`filter:hue-rotate(${m.hue}deg);`:"";
    return`<div class="nft-card" data-tier="${m.tier}" style="--accent:${m.accent}">
      <div class="nft-vis">
        <img class="nft-img" src="${m.img}" alt="${m.name}" loading="lazy" style="${hueStyle}">
        <div class="nft-price">${m.price} ETH</div>
        <div class="nft-tier-pos">${tierLabel(m.tier)}</div>
      </div>
      <div class="nft-body">
        <div class="nft-name">${m.name}</div>
        <div class="nft-city">\ud83d\udccd ${m.city}</div>
        <p class="nft-desc">${m.desc}</p>
        <div class="nft-meta">
          <span class="nft-pts">+${m.points} puan</span>
          <span class="nft-remaining">${remaining} kald\u0131</span>
        </div>
        <div class="nft-sold-bar"><div class="nft-sold-fill" style="width:${Math.round(m.sold/m.supply*100)}%;background:${m.accent}"></div></div>
        <button class="btn btn-gold btn-full" onclick="handleBuy('${m.id}')">🎫 Sat\u0131n Al</button>
      </div>
    </div>`}).join("");
}

function handleBuy(museumId){
  if(!userAddress){
    showToast("Önce cüzdanını bağla!","warning");
    handleConnect();
    return;
  }
  openBuyModal(museumId);
}

// ── Buy Modal ─────────────────────────────────────────────────
function openBuyModal(museumId){
  const m=getMuseumById(museumId);
  const imgEl=document.getElementById("bmImg"); imgEl.src=m.img; imgEl.alt=m.name; imgEl.style.filter=m.hue?`hue-rotate(${m.hue}deg)`:"";
  document.getElementById("bmName").textContent=m.name;
  document.getElementById("bmCity").textContent="📍 "+m.city;
  document.getElementById("bmPrice").textContent=m.price+" ETH";
  document.getElementById("bmPoints").textContent="+"+m.points+" puan";
  document.getElementById("bmId").value=museumId;
  const tom=new Date();tom.setDate(tom.getDate()+1);
  document.getElementById("bmDate").value=tom.toISOString().split("T")[0];
  document.getElementById("bmDate").min=new Date().toISOString().split("T")[0];
  document.getElementById("buyModal").classList.add("active");
}
function closeBuyModal(){document.getElementById("buyModal").classList.remove("active")}

function confirmBuy(){
  const mid=document.getElementById("bmId").value;
  const date=document.getElementById("bmDate").value;
  if(!date){showToast("Ziyaret tarihi seçin!","warning");return}
  const m=getMuseumById(mid);
  const tid=genTicketId(mid);
  addPurchase({id:tid,museumId:mid,museumName:m.name,buyer:userAddress,visitDate:date,purchaseDate:Date.now(),status:"active",points:m.points});
  addPoints(userAddress,m.points,"buy");
  showPtsPopup(m.points);
  showToast(`✅ ${m.name} bileti alındı! ID: ${tid}`,"success");
  closeBuyModal();
  updateUserStats();
  if(document.getElementById("panel-collection").classList.contains("active"))loadCollection();
}

// ══════════════════════════════════════════════════════════════
//  COLLECTION (flip cards)
// ══════════════════════════════════════════════════════════════
const flippedTickets = new Set();

function handleTicketClick(cardEl, tid) {
  const isFlipped = cardEl.classList.contains('flipped');
  if (isFlipped) {
    flippedTickets.delete(tid);
    cardEl.classList.remove('flipped');
  } else {
    // Tarih kontrolü (İleri tarihli biletler gününden önce kullanılamaz)
    const p = getPurchaseById(tid);
    if (p && p.status === 'active') {
      const today = new Date();
      const todayStr = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, '0') + "-" + String(today.getDate()).padStart(2, '0');
      if (p.visitDate > todayStr) {
        showToast(`⚠️ Bu biletin tarihi henüz gelmedi! Ziyaret Tarihi: ${fmtDate(p.visitDate)}`, "warning");
        return;
      }
    }
    
    flippedTickets.add(tid);
    cardEl.classList.add('flipped');
    
    // Auto trigger use on flip if status is active
    if (p && p.status === 'active') {
      requestUse(tid);
    }
  }
}

function loadCollection(){
  const grid=document.getElementById("collGrid");
  const count=document.getElementById("collCount");
  const tickets=getMyPurchases(userAddress);
  count.textContent=tickets.length;
  if(!tickets.length){
    grid.innerHTML=`<div class="empty-state"><div class="empty-icon">🎫</div><div class="empty-text">Henüz bilet yok — Keşfet'ten satın al!</div></div>`;return;
  }
  grid.innerHTML=tickets.map(t=>{
    const m=getMuseumById(t.museumId);
    const sc=t.status==="used"?"used":t.status==="pending_use"?"pending":"active";
    const st=t.status==="used"?"\u2705 Kullan\u0131ld\u0131":t.status==="pending_use"?"\u23f3 Onay Bekliyor":"\ud83c\udfab Aktif";
    const flippedClass = flippedTickets.has(t.id) ? " flipped" : "";
    const hueStyle=m.hue?`filter:hue-rotate(${m.hue}deg);`:"";
    return`<div class="flip-card${flippedClass}" onclick="handleTicketClick(this, '${t.id}')">
      <div class="flip-card-inner">
        <div class="flip-front">
          <div class="fc-vis">
            <img class="nft-img" src="${m.img}" alt="${m.name}" loading="lazy" style="${hueStyle}">
            <div class="fc-id">#${t.id}</div>
            <span class="fc-status ${sc}">${st}</span>
          </div>
          <div class="fc-body">
            <div class="fc-name">${m.emoji} ${m.name}</div>
            <div class="fc-city">\ud83d\udccd ${m.city}</div>
            <div class="fc-date">\ud83d\udcc5 ${fmtDate(t.visitDate)}</div>
            <div class="fc-actions" onclick="event.stopPropagation()">
              ${t.status==="active"?`<button class="btn btn-success btn-sm" onclick="requestUse('${t.id}')">🏛️ Kullan</button>`:""}
              ${t.status==="pending_use"?`<button class="btn btn-outline btn-sm" disabled>\u23f3 Bekliyor</button>`:""}
              ${t.status==="used"?`<button class="btn btn-outline btn-sm" disabled>\u2705 Hat\u0131ra</button>`:""}
              ${t.status!=="used"?`<button class="btn btn-outline btn-sm" onclick="openGiftModal('${t.id}')">🎁 Hediye</button>`:""}
            </div>
            <div class="fc-hint">\u21bb \u00e7evir \u2014 do\u011frulama kodu</div>
          </div>
        </div>
        <div class="flip-back">
          ${t.status==="pending_use"?`
            <div class="fb-status-overlay pending">
              <div class="spinner"></div>
              <div class="status-msg">\u23f3 Y\u00d6NET\u0130C\u0130 ONAYI BEKLEN\u0130YOR...</div>
            </div>
          `:t.status==="used"?`
            <div class="fb-status-overlay used">
              <div class="used-stamp">GE\u00c7ERL\u0130 / ONAYLANDI</div>
              <div class="status-msg">\u2705 M\u00fcze biletiniz kullan\u0131ld\u0131.</div>
            </div>
          `:""}
          <div class="fb-label">DO\u011eRULAMA KODU</div>
          <div class="fb-id">${t.id}</div>
          <div class="fb-qr" id="qr-${t.id}" style="${t.status==="pending_use"?"filter:blur(3px);opacity:0.3;pointer-events:none;":""}"></div>
          <div class="fb-museum">${m.emoji} ${m.name}</div>
          <div class="fb-date">\ud83d\udcc5 ${fmtDate(t.visitDate)}</div>
          <div class="fb-note">${t.status==="used"?"Bu bilet kullan\u0131lm\u0131\u015ft\u0131r. Hat\u0131ra olarak saklayabilirsiniz.":"Bu kodu m\u00fcze giri\u015finde admin'e g\u00f6sterin"}</div>
        </div>
      </div>
    </div>`}).join("");
  // QR
  setTimeout(()=>{tickets.forEach(t=>{
    const el=document.getElementById("qr-"+t.id);
    if(el&&typeof QRCode!=="undefined"){el.innerHTML="";new QRCode(el,{text:t.id,width:100,height:100,colorDark:"#1a1a2e",colorLight:"#fff",correctLevel:QRCode.CorrectLevel.M})}
  })},120);
}

function requestUse(tid){
  const p=getPurchaseById(tid);
  if(!p)return;
  
  // Tarih kontrolü (İleri tarihli biletler gününden önce kullanılamaz)
  const today = new Date();
  const todayStr = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, '0') + "-" + String(today.getDate()).padStart(2, '0');
  if (p.visitDate > todayStr) {
    showToast(`⚠️ Bu biletin tarihi henüz gelmedi! Ziyaret Tarihi: ${fmtDate(p.visitDate)}`, "warning");
    return;
  }
  
  updatePurchaseStatus(tid,"pending_use");
  showToast("Kullanım talebi gönderildi! Yönetici onayı bekleniyor...","info");
  
  flippedTickets.add(tid);
  loadCollection();
  
  if(p.museumId!=="ayasofya"){
    setTimeout(()=>{
      updatePurchaseStatus(tid,"used");
      const updatedP=getPurchaseById(tid);
      if(updatedP)addPoints(updatedP.buyer,30,"use");
      showToast(`✅ Biletiniz onaylandı ve kullanıldı! (+30 Puan)`,"success");
      updateUserStats();
      if(document.getElementById("panel-collection").classList.contains("active"))loadCollection();
      const ap = document.getElementById("panel-admin-verify");
      if(ap && ap.classList.contains("active"))initAdmin();
    },2500);
  }
}

// ── Gift ──────────────────────────────────────────────────────
function openGiftModal(tid){
  document.getElementById("gTid").value=tid;
  document.getElementById("gAddr").value="";
  document.getElementById("giftModal").classList.add("active");
}
function closeGiftModal(){document.getElementById("giftModal").classList.remove("active")}
function confirmGift(){
  const tid=document.getElementById("gTid").value;
  const to=document.getElementById("gAddr").value.trim();
  if(!to||to.length<10){showToast("Geçerli bir adres girin!","error");return}
  if(to.toLowerCase()===userAddress.toLowerCase()){showToast("Kendinize hediye edemezsiniz!","warning");return}
  const l=getAllPurchases();const i=l.findIndex(p=>p.id===tid);
  if(i<0){showToast("Bilet bulunamadı!","error");return}
  l[i].buyer=to;localStorage.setItem("mnft_p",JSON.stringify(l));
  addPoints(userAddress,15,"gift");showPtsPopup(15);
  showToast(`🎁 Bilet ${shortAddr(to)} adresine hediye edildi! +15 puan`,"success");
  closeGiftModal();updateUserStats();loadCollection();renderLeaderboard();
}

// ══════════════════════════════════════════════════════════════
//  LEADERBOARD
// ══════════════════════════════════════════════════════════════
function renderLeaderboard(){
  const tbody=document.getElementById("lbBody");
  const lb=getLeaderboard();
  if(!lb.length){tbody.innerHTML=`<tr><td colspan="6" class="empty-td">Henüz skor yok</td></tr>`;return}
  tbody.innerHTML=lb.map((s,i)=>{
    const m=i===0?"🥇":i===1?"🥈":i===2?"🥉":`${i+1}`;
    const me=userAddress&&s.address.toLowerCase()===userAddress.toLowerCase();
    return`<tr class="${me?"lb-me":""}"><td class="rank">${m}</td><td class="mono">${shortAddr(s.address)}${me?' <span class="you-badge">Sen</span>':""}</td><td class="pts-val">${s.points}</td><td>${s.bought}</td><td>${s.used}</td><td>${s.gifted}</td></tr>`
  }).join("");
}

// ══════════════════════════════════════════════════════════════
//  REWARD STORE
// ══════════════════════════════════════════════════════════════
function renderRewardStore(){
  const grid=document.getElementById("rewardGrid");
  const myPts=getMyScore(userAddress).points;
  grid.innerHTML=REWARDS.map(r=>{
    const own=hasReward(userAddress,r.id);
    const can=myPts>=r.cost&&!own;
    return`<div class="rw-card${own?" owned":""}">
      <div class="rw-emoji">${r.emoji}</div>
      <div class="rw-name">${r.name}</div>
      <div class="rw-desc">${r.desc}</div>
      <div class="rw-cost">${r.cost} puan</div>
      ${own?'<button class="btn btn-outline btn-sm" disabled>✅ Sahipsin</button>':can?`<button class="btn btn-gold btn-sm" onclick="buyReward('${r.id}')">🛒 Al</button>`:'<button class="btn btn-outline btn-sm" disabled>🔒 Yetersiz</button>'}
    </div>`}).join("");
}
function buyReward(rid){
  const r=REWARDS.find(x=>x.id===rid);if(!r)return;
  if(!spendPoints(userAddress,r.cost)){showToast("Yetersiz puan!","error");return}
  redeemReward(userAddress,rid);showToast(`🎉 ${r.name} kazanıldı!`,"success");
  updateUserStats();renderRewardStore();renderLeaderboard();
}

// ══════════════════════════════════════════════════════════════
//  ADMIN TAB
// ══════════════════════════════════════════════════════════════
function initAdmin(){
  refreshAdminStats();renderPendingApprovals();renderAdminTickets();
  // Wire verify
  const vb=document.getElementById("aVerifyBtn");
  if(vb&&!vb._wired){vb._wired=true;vb.addEventListener("click",adminVerify)}
}
function refreshAdminStats(){
  const all=getPurchasesByMuseum(ADMIN_MUSEUM);
  document.getElementById("aTotal").textContent=all.length;
  document.getElementById("aActive").textContent=all.filter(p=>p.status==="active").length;
  document.getElementById("aPending").textContent=all.filter(p=>p.status==="pending_use").length;
  document.getElementById("aUsed").textContent=all.filter(p=>p.status==="used").length;
}
function renderPendingApprovals(){
  const c=document.getElementById("pendingList");
  const p=getPendingUseRequests(ADMIN_MUSEUM);
  if(!p.length){c.innerHTML=`<div class="empty-state"><div class="empty-icon">📭</div><div class="empty-text">Bekleyen onay yok</div></div>`;return}
  c.innerHTML=p.map(t=>{const m=getMuseumById(t.museumId);return`<div class="appr-row">
    <div class="appr-info"><strong>${m.emoji} ${m.name}</strong><span class="mono">${shortAddr(t.buyer)}</span><span>📅 ${fmtDate(t.visitDate)}</span><span style="color:var(--gold)">ID: ${t.id}</span></div>
    <button class="btn btn-success btn-sm" onclick="approveUse('${t.id}')">✅ Onayla</button>
  </div>`}).join("");
}
function approveUse(tid){
  updatePurchaseStatus(tid,"used");
  const p=getPurchaseById(tid);if(p)addPoints(p.buyer,30,"use");
  showToast(`✅ ${tid} kullanıldı olarak onaylandı!`,"success");
  refreshAdminStats();renderPendingApprovals();renderAdminTickets();
}
function adminVerify(){
  const id=document.getElementById("aVerifyId").value.trim().toUpperCase();
  const r=document.getElementById("aVerifyResult");
  if(!id){showToast("ID girin!","warning");return}
  const p=getPurchaseById(id);
  if(!p){r.innerHTML=`<div style="color:var(--err);padding:1rem;text-align:center">❌ Bulunamadı: ${id}</div>`;return}
  const m=getMuseumById(p.museumId);
  const st=p.status==="used"?"✅ Kullanıldı":p.status==="pending_use"?"⏳ Onay Bekliyor":"🎫 Aktif";
  r.innerHTML=`<div class="vr-card">
    <div class="vr-row"><span class="vr-l">ID</span><span class="vr-v" style="color:var(--gold)">${p.id}</span></div>
    <div class="vr-row"><span class="vr-l">Müze</span><span class="vr-v">${m.emoji} ${m.name}</span></div>
    <div class="vr-row"><span class="vr-l">Sahip</span><span class="vr-v mono">${shortAddr(p.buyer)}</span></div>
    <div class="vr-row"><span class="vr-l">Tarih</span><span class="vr-v">${fmtDate(p.visitDate)}</span></div>
    <div class="vr-row"><span class="vr-l">Durum</span><span class="vr-v">${st}</span></div>
    ${p.status==="pending_use"&&p.museumId===ADMIN_MUSEUM?`<button class="btn btn-success" onclick="approveUse('${p.id}')" style="width:100%;margin-top:.6rem;justify-content:center">✅ Onayla</button>`:""}
  </div>`;
}
function renderAdminTickets(){
  const tbody=document.getElementById("aTicketsBody");
  const all=getPurchasesByMuseum(ADMIN_MUSEUM);
  if(!all.length){tbody.innerHTML=`<tr><td colspan="5" class="empty-td">Bilet yok</td></tr>`;return}
  const byDate={};all.forEach(p=>{if(!byDate[p.visitDate])byDate[p.visitDate]=[];byDate[p.visitDate].push(p)});
  let h="";Object.keys(byDate).sort().forEach(d=>{
    const tks=byDate[d],uc=tks.filter(t=>t.status==="used").length,pc=tks.filter(t=>t.status==="pending_use").length,ac=tks.filter(t=>t.status==="active").length;
    h+=`<tr class="date-row"><td colspan="5">📅 ${fmtDate(d)} — <span class="c-ok">${uc} kullanıldı</span> · <span class="c-warn">${pc} bekliyor</span> · <span class="c-info">${ac} aktif</span></td></tr>`;
    tks.forEach(t=>{
      const sc=t.status==="used"?"c-ok":t.status==="pending_use"?"c-warn":"c-info";
      const st=t.status==="used"?"Kullanıldı":t.status==="pending_use"?"Onay Bekliyor":"Aktif";
      h+=`<tr><td style="color:var(--gold)">${t.id}</td><td class="mono">${shortAddr(t.buyer)}</td><td>${fmtDate(t.visitDate)}</td><td class="${sc}">${st}</td><td>${t.status==="pending_use"?`<button class="btn btn-success btn-sm" onclick="approveUse('${t.id}')">✅</button>`:"-"}</td></tr>`})});
  tbody.innerHTML=h;
}

// ── Admin İstatistikleri ve Görünümleri ──────────────────────────
function generateMockData() {
  const today = new Date();
  const dates = [];
  for (let i = 1; i <= 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d.toISOString().split("T")[0]);
  }
  
  dates.forEach(dateStr => {
    const dateObj = new Date(dateStr);
    const dayOfWeek = dateObj.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    const supply = 500;
    const sold = isWeekend 
      ? Math.floor(Math.random() * 150) + 250 // Hafta sonu 250-400
      : Math.floor(Math.random() * 150) + 100; // Hafta içi 100-250
      
    const revenue = (sold * 0.02).toFixed(2);
    const forecast = Math.floor(sold * (0.85 + Math.random() * 0.15));
    
    adminMockData.sales[dateStr] = {
      date: dateStr,
      sold,
      supply,
      revenue,
      forecast
    };
  });
  
  adminMockData.history = [];
  let totalUsed = 0;
  let totalSold = 0;
  let totalRev = 0.0;
  
  for (let i = 30; i >= 1; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const dateObj = new Date(dateStr);
    const dayOfWeek = dateObj.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    const sold = isWeekend
      ? Math.floor(Math.random() * 150) + 250
      : Math.floor(Math.random() * 150) + 100;
      
    const used = Math.floor(sold * (0.8 + Math.random() * 0.18));
    const revenue = (sold * 0.02).toFixed(2);
    
    totalSold += sold;
    totalUsed += used;
    totalRev += parseFloat(revenue);
    
    let density = "Düşük";
    if (used > 320) density = "Aşırı Yoğun 🔥";
    else if (used > 220) density = "Yoğun 📈";
    else if (used > 120) density = "Normal 👍";
    
    adminMockData.history.push({
      date: dateStr,
      sold,
      used,
      revenue,
      density
    });
  }
  
  adminMockData.totalSold = totalSold;
  adminMockData.totalUsed = totalUsed;
  adminMockData.totalRevenue = totalRev.toFixed(2);
  
  adminMockData.leaderboard = [...adminMockData.history]
    .sort((a, b) => b.used - a.used)
    .slice(0, 10);
}

function renderAdminSales() {
  const grid = document.getElementById("adminSalesGrid");
  if (!grid) return;
  
  if (!Object.keys(adminMockData.sales).length) {
    generateMockData();
  }
  
  const m = getMuseumById("ayasofya");
  const dates = Object.keys(adminMockData.sales).sort();
  
  grid.innerHTML = dates.map(dateStr => {
    const data = adminMockData.sales[dateStr];
    const fillPercent = Math.round((data.sold / data.supply) * 100);
    return `<div class="nft-card" style="--accent:var(--gold)">
      <div class="nft-vis">
        <img class="nft-img" src="${m.img}" alt="${m.name}" loading="lazy">
        <div class="nft-price">${m.price} ETH</div>
        <div class="nft-tier-pos"><span class="tier legendary">📈 Satışta</span></div>
      </div>
      <div class="nft-body">
        <div class="nft-name">Ayasofya Bilet Satışı</div>
        <div class="nft-city">📅 ${fmtDate(dateStr)}</div>
        <p class="nft-desc">Gelecek tarihli Ayasofya Müzesi giriş bileti. Bu tarihteki satış durumlarını inceleyin.</p>
        <div class="nft-meta">
          <span class="nft-pts">${data.sold} satıldı</span>
          <span class="nft-remaining">${data.supply - data.sold} kalan</span>
        </div>
        <div class="nft-sold-bar"><div class="nft-sold-fill" style="width:${fillPercent}%;background:var(--gold)"></div></div>
        <button class="btn btn-primary btn-full" onclick="openAdminStatsModal('${dateStr}')">📊 Satış İstatistikleri</button>
      </div>
    </div>`;
  }).join("");
}

function openAdminStatsModal(dateStr) {
  const data = adminMockData.sales[dateStr];
  if (!data) return;
  
  document.getElementById("asmDate").textContent = fmtDate(dateStr);
  document.getElementById("asmSold").textContent = `${data.sold} Adet`;
  document.getElementById("asmCapacity").textContent = `%${Math.round((data.sold/data.supply)*100)} (${data.sold}/${data.supply})`;
  document.getElementById("asmRevenue").textContent = `${data.revenue} ETH`;
  document.getElementById("asmForecast").textContent = `${data.forecast} Kişi`;
  
  document.getElementById("adminStatsModal").classList.add("active");
}

function closeAdminStatsModal() {
  document.getElementById("adminStatsModal").classList.remove("active");
}

function renderAdminHistory() {
  const tbody = document.getElementById("adminHistoryBody");
  if (!tbody) return;
  
  if (!adminMockData.history.length) {
    generateMockData();
  }
  
  document.getElementById("aHistTotalUsed").textContent = adminMockData.totalUsed.toLocaleString("tr-TR");
  document.getElementById("aHistTotalSold").textContent = adminMockData.totalSold.toLocaleString("tr-TR");
  document.getElementById("aHistTotalRevenue").textContent = `${adminMockData.totalRevenue} ETH`;
  
  tbody.innerHTML = adminMockData.history.map(row => {
    const isHigh = row.density.includes("Yoğun");
    const densityStyle = isHigh ? "color:var(--warn); font-weight:700" : "color:var(--txt2)";
    return `<tr>
      <td>📅 ${fmtDate(row.date)}</td>
      <td class="pts-val">${row.sold}</td>
      <td style="color:var(--txt)">${row.used}</td>
      <td style="color:var(--ok); font-weight:700">${row.revenue} ETH</td>
      <td style="${densityStyle}">${row.density}</td>
    </tr>`;
  }).join("");
}

function renderAdminLeaderboard() {
  const tbody = document.getElementById("adminLbBody");
  if (!tbody) return;
  
  if (!adminMockData.leaderboard.length) {
    generateMockData();
  }
  
  tbody.innerHTML = adminMockData.leaderboard.map((row, index) => {
    const rankSymbol = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `${index + 1}`;
    return `<tr>
      <td class="rank">${rankSymbol}</td>
      <td>📅 ${fmtDate(row.date)}</td>
      <td class="pts-val">${row.used} Ziyaretçi</td>
      <td>${row.sold} Bilet</td>
      <td style="color:var(--ok); font-weight:700">${row.revenue} ETH</td>
    </tr>`;
  }).join("");
}

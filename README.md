# 🕌 NFT Müze Bilet — Blokzincir Tabanlı Dijital Biletleme Sistemi

Türkiye'nin 24 tarihi ve kültürel mekanı için blokzincir (Ethereum) tabanlı NFT biletleme platformu.

## 🎯 Proje Hakkında

Bu proje, geleneksel kağıt bilet sistemlerinin sorunlarına (sahtecilik, transfer edilemezlik, koleksiyonluk değer eksikliği) çözüm olarak ERC-721 standardında NFT biletleme sistemi sunar. Design Science Research Methodology (DSRM) çerçevesinde geliştirilmiştir.

## ✨ Özellikler

- **🎫 NFT Bilet Satın Alma** — 24 farklı müze ve antik kent için benzersiz dijital biletler
- **📅 Tarihli Kullanım** — Biletler yalnızca seçilen tarihte geçerlidir
- **🎁 Hediye Transferi** — ERC-721 transferFrom ile güvenli P2P bilet gönderimi
- **🏆 Gamifikasyon** — Puan sistemi, rozetler ve liderlik tablosu
- **📊 Admin Paneli** — Satış istatistikleri, kullanım geçmişi, bilet doğrulama
- **🦊 MetaMask Entegrasyonu** — Tek tıkla Web3 cüzdan bağlantısı
- **📱 Responsive Tasarım** — Mobil, tablet ve masaüstü uyumlu

## 🛠️ Teknoloji Yığını

| Katman | Teknoloji |
|--------|-----------|
| Frontend | HTML5, CSS3, JavaScript (ES6+) |
| Web3 | ethers.js v6 |
| Blokzincir | Ethereum Sepolia Test Network |
| Akıllı Kontrat | Solidity (ERC-721) |
| Cüzdan | MetaMask |

## 📋 Akıllı Kontrat

- **Adres:** `0xA48395BF4d6A0055D2368C55566075d3A5dD1267`
- **Ağ:** Sepolia Testnet
- **Etherscan:** [Kontratı Görüntüle](https://sepolia.etherscan.io/address/0xA48395BF4d6A0055D2368C55566075d3A5dD1267)

## 🚀 Kullanım

1. [MetaMask](https://metamask.io/) tarayıcı eklentisini yükleyin
2. Sepolia test ağına geçiş yapın
3. [Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia) üzerinden test ETH alın
4. Siteyi açın ve "Cüzdan Bağla" butonuna tıklayın
5. Müze seçin, tarih belirleyin ve biletinizi satın alın!

## 📁 Proje Yapısı

```
nft-muze-bilet/
├── index.html          # Ana sayfa (SPA)
├── css/
│   └── style.css       # Stil dosyası
├── js/
│   ├── contract.js     # Kontrat ABI, müze verileri, veri katmanı
│   └── app.js          # Uygulama mantığı
├── assets/             # 24 adet NFT bilet görseli
└── README.md
```

## 📄 Lisans

Bu proje akademik amaçlı geliştirilmiştir.

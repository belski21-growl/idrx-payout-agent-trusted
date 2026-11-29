# Facilitator x402 - Runbook (tangan user)

Facilitator adalah akun testnet kedua yang membayar fee transaksi, supaya
pembeli hanya membayar 1 CCD untuk quote. Server ini berjalan di mesin user
sendiri. Kunci TIDAK PERNAH keluar dari mesin user dan TIDAK PERNAH dikirim
ke agen mana pun.

## Langkah 1 - Buat akun facilitator

1. Buka Concordium Wallet for Web di Chrome desktop.
2. Buat akun testnet kedua (identitas yang sama, "Concordium testnet IP").
   Akun ini BUKAN akun penjual 3AbS... (sponsor harus beda dari penjual).
3. Klaim faucet untuk akun baru ini (Activity - Request CCD, 20.000 CCD).
   Satu settlement makan sekitar 5 CCD fee; 20.000 CCD cukup untuk ribuan
   demo.
4. Catat alamat akun facilitator (Base58, diawali 3...). Kirim HANYA alamat
   ini ke Agent L, supaya masuk ke x402-requirements.json (extra.feePayer).

## Langkah 2 - Export kunci (aliran resmi Concordium)

1. Di wallet, buka halaman Accounts, klik Export di samping Private key.
2. Masukkan passcode, klik Show private key, lalu Export.
3. File `<alamat>.export` terunduh. Buka dengan text editor, cari `signKey`
   (64 karakter hex). Itu CCD_FACILITATOR_KEY.
4. JANGAN kirim file .export atau signKey ke siapa pun, JANGAN simpan di
   cloud, JANGAN masukkan ke git. Kalau akun ini bocor pun kerugiannya
   hanya CCD faucet testnet, tapi tetap jangan disebar.

Sumber: docs.concordium.com, "Set up the development environment" -
"After that, you need to export the keys for your account... To export the
key, go to the Accounts page and click Export next to Private key."

## Langkah 3 - Jalankan server

Di mesin yang sama (tempat file ini berada):

```bash
cd ~/workspace/scratch/concordium/x402/x402-facilitator
cp .env.example .env
# isi CCD_FACILITATOR_ADDRESS + CCD_FACILITATOR_KEY di .env
node --env-file=.env facilitator.mjs
```

Tanpa kedua variabel itu server MENOLAK start (fail-closed). Cek hidup:

```bash
curl http://127.0.0.1:4401/supported
```

Jawaban yang benar: scheme exact, network
ccd:4221332d34e1694168c2a0c0b3fd0f27, feePayer = alamat facilitator.

## Langkah 4 - Demo satu pembayaran end-to-end

1. Isi extra.feePayer di x402-requirements.json dengan alamat facilitator.
2. Buka x402-buy.html di browser (halaman pembeli): hubungkan wallet
   dengan akun pembeli (akun testnet apa saja, bukan penjual, bukan
   facilitator), tekan bangun transaksi.
3. Halaman menampilkan payload V1 + hash yang harus ditandatangani.
   Facilitator menandatangani slot sponsor lewat endpoint /verify +
   /settle di server ini (server yang menambah tanda tangan sponsor,
   bukan wallet).
4. Wallet pembeli menandatangani slot sender + submit
   (signAndSendSponsoredTransaction). Setelah finalisasi, penjual melepas
   quote dan payout IDRX dicatat di kontrak audit-trail <13177,0>.

## Kenapa wallet tidak bisa jadi facilitator

Wallet hanya bisa menandatangani slot sender (signAndSendSponsoredTransaction)
dan signMessage menambahkan byte di depan pesan, jadi tidak bisa
menandatangani hash transaksi. Tanda tangan sponsor HARUS datang dari kunci
mentah - itulah kenapa server ini ada dan kenapa kuncinya dipegang user.

## Batas

- Testnet saja. Tidak ada jalur mainnet di file ini.
- Hanya penjual 3AbS... + tepat 1 CCD (pinning guard di
  validate-requirements.mjs). Permintaan lain ditolak sebelum verify.
- Rate limit: 4 beli/jam per IP, 50/hari (sama seperti demo publik).

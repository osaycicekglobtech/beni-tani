# Beni Tanı (BT)

**Yapay zekân seni gerçekten tanısın — yerel, gizli ve kullandığın her yapay zekâda.**

*English: [README.md](README.md)*

Her yapay zekâ sohbeti sıfırdan başlar: kim olduğunu, ne iş yaptığını, cevapları
nasıl istediğini yeniden anlatırsın. Beni Tanı bunu küçük bir yerel programla çözer:

1. **~11 kısa soruyu bir kez cevapla.** BT bunlardan temiz, okunabilir bir profil
   metni üretir — belirlenimci biçimde, işin içinde yapay zekâ yok, hiçbir yere
   veri gitmiyor.
2. **Bağla.** Claude Desktop tek tıkla MCP üzerinden canlı bağlanır. ChatGPT ve
   Gemini için kısa sürümü kişiselleştirme alanlarına bir kez yapıştırırsın.
3. **Öğrenmesine izin ver — ama senin onayınla.** Bağlı yapay zekâ
   `record_lesson` aracıyla ders kaydedebilir ("emoji kullanma" gibi). Dersler
   **aday listesine** düşer, kanıt biriktirir ve profiline ancak *sen*
   onaylayınca girer. Arkandan hiçbir şey değişmez.

## İlkeler

- **Tek okunabilir dosya.** Bütün profilin, okuyabildiğin, kopyalayabildiğin ve
  silebildiğin tek bir markdown metni. Gizli veri tabanı yok.
- **Yalnız yerel.** Veri `~/.beni-tani` içinde durur. Uygulama ağa hiç çıkmaz;
  hesap yok, bulut yok, telemetri yok.
- **İzleme yok.** BT ekranını, klavyeni, dosyalarını izlemez. Yalnız ona
  yazdıklarını ve onayladıklarını bilir.
- **Tetik sende.** Yapay zekâ önerileri profili doğrudan değiştiremez; arada
  iki kanıt kuralı ve senin açık onayın var.

## Kurulum

[Node.js](https://nodejs.org) 18 veya üstü gerekir.

```bash
npx github:osaycicekglobtech/beni-tani
```

ya da klonla:

```bash
git clone https://github.com/osaycicekglobtech/beni-tani.git
cd beni-tani && npm install && npm start
```

Arayüz `http://127.0.0.1:5252` adresinde açılır (yalnız localhost'u dinler).

## Bağlantı

- **Claude Desktop** — Bağlantı sekmesi → tek tık, sonra Claude Desktop'ı
  yeniden başlat. BT kendini Claude'un MCP ayarına kaydeder (önce ayarın
  yedeği alınır; "Bağlantıyı kaldır" kaydı temizce siler).
- **Claude Code** —
  ```bash
  claude mcp add beni-tani -- node /yol/beni-tani/bin/beni-tani.js mcp
  ```
- **ChatGPT / Gemini** — tüketici uygulamaları henüz yerel MCP sunucusu kabul
  etmiyor; Profil sekmesindeki kısa sürümü (kişiselleştirme alanlarına sığar)
  bir kez yapıştır. Kapıyı açtıklarında BT zaten MCP'ye hazır.

## MCP araçları

| Araç | Ne yapar |
|---|---|
| `get_profile` | Güncel profili döndürür. Yapay zekâ sohbet başında çağırır. |
| `record_lesson` | Tek cümlelik dersi *aday* olarak kaydeder. Ancak uygulamada onaylayınca geçerli olur. |

Aday katmanı aynı zamanda bir güvenlik katmanıdır: belgelerden veya web
sayfalarından sızan talimatlar profiline sessizce yazamaz.

## Geliştirme

```bash
npm test   # 32 test, node:test, test çerçevesi yok
```

Derleme adımı yok. Çalışma bağımlılıkları: `@modelcontextprotocol/sdk`, `zod`.

## Lisans

[MIT](LICENSE)

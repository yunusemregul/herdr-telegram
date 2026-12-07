# herdr-telegram

[English](README.md) · **Türkçe**

Bilgisayarındaki kodlama agent'larıyla Telegram'dan, **tek bir ana agent** üzerinden konuş. herdr-telegram, [Herdr](https://herdr.dev) için bir Telegram köprüsüdür (masaüstü uygulaması `hc` ya da TUI `herdr`): bir Telegram grubunda tek bir Claude Code oturumuna yazarsın ya da konuşursun; o da işi diğer Herdr alanlarındaki agent'lara verir, onları takip eder ve sana yalnızca önemli olanı söyler.

<table>
  <tr>
    <td align="center" valign="top" width="50%">
      <img src="docs/images/topics.png" width="100%" alt="Örnek: Genel, Durum ve alan konuları olan bir Telegram grubu"><br>
      <sub>Her alan için bir konu, ayrıca Genel ve Durum</sub>
    </td>
    <td align="center" valign="top" width="50%">
      <img src="docs/images/general.png" width="100%" alt="Örnek: ana agent'tan kısa bir sonuç ve iki seçenek düğmeli bir soru"><br>
      <sub>Genel: kısa sonuçlar ve seçenek düğmeleri</sub>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="50%">
      <img src="docs/images/status.png" width="100%" alt="Örnek: sabitlenmiş durum mesajıyla Durum konusu"><br>
      <sub>Durum: etkin agent'ların sabitlenmiş listesi</sub>
    </td>
    <td align="center" valign="top" width="50%">
      <img src="docs/images/voice.png" width="100%" alt="Örnek: bir sesli mesaj, ana agent'ın cevapları ve aldığı çeviri metni"><br>
      <sub>Ses: bilgisayarında yazıya çevrilir</sub>
    </td>
  </tr>
</table>

*Görseller uydurma verilerle hazırlanmış maketlerdir, gerçek ekran görüntüsü değildir.*

## Nasıl çalışır?

```
 Sen (Telegram, yazılı ya da sesli)
        │
        ▼
 dinleyici (tek yerel Node süreci) ──► Durum (Status) konusu: etkin agent'ların sabitlenmiş listesi
        │
        ▼
 ana agent (Claude Code + /telegram, kendi Herdr alanında)
        │  hc run / send / read / wait
        ▼
 alanlarındaki agent'lar: my-app, api-server, web …
```

- **Tek ana agent:** kendi Herdr alanında, `/telegram` skill'iyle çalışan Claude Code. Grupta gönderdiğin her mesaj ona gider; diğer agent'larını o yönetir.
- **Okunabilir konular:** her Herdr alanı için işe göre adlandırılmış bir konu ve dinleyicinin güncel tuttuğu sessiz bir **Durum** konusu.
- **Ses ve düğmeler:** sesli mesajlar bilgisayarında yazıya çevrilir, seçimler dokunulabilir düğmeler olarak gelir.

## Hızlı başlangıç

Bu istemlerden birini kendi kodlama agent'ına ver (örneğin Claude Code). Agent yerel adımları yapar, bir insanın gerektiği her yerde durup sana sorar ve bot token'ına hiç dokunmaz. Kendin yapmak mı istiyorsun? **Elle kurulum** bölümünü aç.

**Gereksinimler:** macOS (test edildi) ya da Linux · [Herdr](https://herdr.dev) (`hc` ya da `herdr`) · [Claude Code](https://claude.com/claude-code) · Node.js 18+ · bir Telegram hesabı · ses için isteğe bağlı Homebrew, whisper.cpp ve ffmpeg.

<details>
<summary><b>A) Herdr zaten kurulu</b></summary>

```text
Benim için herdr-telegram'ı kur: Herdr için bir Telegram köprüsü.
Klonladıktan sonra (2. adım) depodaki README.tr.md dosyasını oku; ayrıntılar Elle kurulum, Günlük kullanım, Yapılandırma ve Güvenlik notları bölümlerinde.
Bir insanın gerektiği her yerde dur ve bana sor: Telegram girişi, bot token'ı, grubun ve izinlerinin oluşturulması, her indirme ya da kurulum ve Claude Code ayarlarındaki her değişiklik.

1. Node.js 18 veya üstünün kurulu olduğunu kontrol et (node --version). Değilse bana söyle ve dur.
2. Kodlarımı nerede tuttuğumu sor, sonra https://github.com/yunusemregul/herdr-telegram.git deposunu oraya klonla. Aşağıda <repo> o klasör demek.
3. Bağlantıları oluştur: mkdir -p ~/.claude/skills ~/.local/bin, sonra <repo> içinden
   ln -s "$PWD/skill" ~/.claude/skills/telegram ve ln -s "$PWD/skill/tg.mjs" ~/.local/bin/tg.
   `which tg` çalışıyor mu bak; ~/.local/bin PATH içinde değilse nasıl ekleyeceğimi söyle.
4. @BotFather ile bot oluşturmamda (/newbot) ve bir Telegram grubu kurmamda bana yol göster:
   Topics'i ÖNCE aç, botu yalnızca Manage Topics, Delete Messages ve Pin Messages yetkileriyle yönetici yap,
   benim için "Remain anonymous" kapalı kalsın. Claude in Chrome'un varsa bu Telegram Web adımlarını kendin yapabilirsin.
5. Bot token'ını asla okuma, yazma, kopyalama ya da saklama. `tg setup` komutunu ben kendi terminalimde çalıştırırım: dili seçerim (en ya da tr),
   token'ı kendim yapıştırırım ve grubun Genel konusuna /link <kod> gönderirim. Bitti diyene kadar bekle.
6. Dil sonra `tg language en` ya da `tg language tr` ile değiştirilebilir; hangisini istediğimi sor.
7. Ana agent için ayrı bir Herdr alanı açmamı, <repo>/manager/ içinde `claude` başlatmamı
   ve orada /telegram yazmamı söyle.
8. İsteğe bağlı ses kurulumunu öner ve bir şey kurmadan ya da indirmeden önce sor:
   brew install whisper-cpp ffmpeg, sonra large-v3-turbo modelinin indirilmesi ve SHA-256 kontrolü, tam olarak
   README'deki Elle kurulum bölümünün 6. adımındaki gibi, sonra tg stop && tg start.
9. İsteğe bağlı Claude kullanım satırını öner (`tg usage oauth`). Önce şunu açıkla: belgelenmemiş bir Anthropic uç noktasını
   Claude Code oturum token'ımla kullanır, bozulabilir ve macOS bir Anahtar Zinciri izni sorabilir (Her Zaman İzin Ver). Varsayılan olarak kapalı.
10. Bir testle bitir: Genel konusuna bir mesaj gönderirim ve ana agent cevap verir; Durum konusu etkin agent'ları gösterir.
```

</details>

<details>
<summary><b>B) Herdr henüz kurulu değil</b></summary>

```text
Benim için önce Herdr'i, sonra herdr-telegram'ı kur: Herdr için bir Telegram köprüsü.
Önce Herdr: https://herdr.dev adresini aç ve işletim sistemim için resmi kurulum talimatlarını izle.
Masaüstü uygulamasını (hc) mı yoksa TUI'yi (herdr) mi istediğimi sor. Kurulum komutu uydurma; kurmadan önce sor.
`hc --version` ya da `herdr --version` ile doğrula. Sonra devam et:
Klonladıktan sonra (2. adım) depodaki README.tr.md dosyasını oku; ayrıntılar Elle kurulum, Günlük kullanım, Yapılandırma ve Güvenlik notları bölümlerinde.
Bir insanın gerektiği her yerde dur ve bana sor: Telegram girişi, bot token'ı, grubun ve izinlerinin oluşturulması, her indirme ya da kurulum ve Claude Code ayarlarındaki her değişiklik.

1. Node.js 18 veya üstünün kurulu olduğunu kontrol et (node --version). Değilse bana söyle ve dur.
2. Kodlarımı nerede tuttuğumu sor, sonra https://github.com/yunusemregul/herdr-telegram.git deposunu oraya klonla. Aşağıda <repo> o klasör demek.
3. Bağlantıları oluştur: mkdir -p ~/.claude/skills ~/.local/bin, sonra <repo> içinden
   ln -s "$PWD/skill" ~/.claude/skills/telegram ve ln -s "$PWD/skill/tg.mjs" ~/.local/bin/tg.
   `which tg` çalışıyor mu bak; ~/.local/bin PATH içinde değilse nasıl ekleyeceğimi söyle.
4. @BotFather ile bot oluşturmamda (/newbot) ve bir Telegram grubu kurmamda bana yol göster:
   Topics'i ÖNCE aç, botu yalnızca Manage Topics, Delete Messages ve Pin Messages yetkileriyle yönetici yap,
   benim için "Remain anonymous" kapalı kalsın. Claude in Chrome'un varsa bu Telegram Web adımlarını kendin yapabilirsin.
5. Bot token'ını asla okuma, yazma, kopyalama ya da saklama. `tg setup` komutunu ben kendi terminalimde çalıştırırım: dili seçerim (en ya da tr),
   token'ı kendim yapıştırırım ve grubun Genel konusuna /link <kod> gönderirim. Bitti diyene kadar bekle.
6. Dil sonra `tg language en` ya da `tg language tr` ile değiştirilebilir; hangisini istediğimi sor.
7. Ana agent için ayrı bir Herdr alanı açmamı, <repo>/manager/ içinde `claude` başlatmamı
   ve orada /telegram yazmamı söyle.
8. İsteğe bağlı ses kurulumunu öner ve bir şey kurmadan ya da indirmeden önce sor:
   brew install whisper-cpp ffmpeg, sonra large-v3-turbo modelinin indirilmesi ve SHA-256 kontrolü, tam olarak
   README'deki Elle kurulum bölümünün 6. adımındaki gibi, sonra tg stop && tg start.
9. İsteğe bağlı Claude kullanım satırını öner (`tg usage oauth`). Önce şunu açıkla: belgelenmemiş bir Anthropic uç noktasını
   Claude Code oturum token'ımla kullanır, bozulabilir ve macOS bir Anahtar Zinciri izni sorabilir (Her Zaman İzin Ver). Varsayılan olarak kapalı.
10. Bir testle bitir: Genel konusuna bir mesaj gönderirim ve ana agent cevap verir; Durum konusu etkin agent'ları gösterir.
```

</details>

<details>
<summary><b>Elle kurulum</b></summary>

#### 1. Bot oluştur

Telegram'da **@BotFather**'ı aç, `/newbot` gönder ve adımları izle. Verdiği token'ı 4. adım için sakla, başka hiçbir yere yapıştırma.

Başka bir programın kullanmadığı yeni bir bot kullan: aynı botun güncellemelerini iki program okuyamaz.

#### 2. Grubu oluştur

1. Telegram'da yeni bir grup oluştur.
2. Grup ayarlarından **Topics** (Konular) özelliğini **önce** aç. Açınca grubun kimliği değişir, bu yüzden botu bağlamadan önce yapılmalı.
3. Botu gruba ekle ve yalnızca şu yetkilerle yönetici yap: **Manage Topics** (Konuları yönet), **Delete Messages** (Mesajları sil) ve **Pin Messages** (Mesaj sabitle). Diğer yetkileri kapat.
4. Gruptaki kendi yöneticilik ayarında **Remain anonymous** (Anonim kal) kapalı kalsın. Anonim yönetici mesajları yok sayılır.

#### 3. Yükle

```bash
git clone https://github.com/yunusemregul/herdr-telegram.git
cd herdr-telegram
mkdir -p ~/.claude/skills ~/.local/bin
ln -s "$PWD/skill" ~/.claude/skills/telegram
ln -s "$PWD/skill/tg.mjs" ~/.local/bin/tg
```

Depoyu kodlarını nerede tutuyorsan oraya klonla; aşağıda `<repo>` o klasör demek. `~/.local/bin` klasörünün `PATH` içinde olduğundan emin ol (`which tg` onu göstermeli).

#### 4. Botu bağla

Bunu **kendin, kendi terminalinde** çalıştır:

```bash
tg setup
```

1. Botun kendi mesajlarının dilini seç: `en` (varsayılan) ya da `tr`. Sonra `tg language` ile değiştirebilirsin.
2. Bot token'ını yapıştır. Ekranda görünmez.
3. `tg setup` kısa bir kod gösterir. 10 dakika içinde grubun **Genel** konusuna `/link <kod>` yaz.

`tg setup` grubun Topics açık bir süper grup olduğunu, anonim olmadığını ve botun Manage Topics yetkili yönetici olduğunu kontrol eder. Sonra Telegram kullanıcı kimliğini ve grubun kimliğini kaydeder, dinleyiciyi başlatır ve Genel konusuna `✅ Bağlandı.` (İngilizcede `✅ Linked.`) yazar.

#### 5. Ana agent'ı başlat

1. Herdr'de ana agent için ayrı bir alan aç.
2. Claude Code'u bu deponun `manager/` klasöründe başlat:

   ```bash
   cd <repo>/manager && claude
   ```

3. `/telegram` yaz.

Ana agent kendini kaydeder, gerekirse dinleyiciyi başlatır ve okunmamış mesajları gösterir. Ona grubun Genel konusundan yaz.

#### 6. İsteğe bağlı: sesli mesajlar

```bash
brew install whisper-cpp ffmpeg
mkdir -p ~/.local/share/herdr-telegram/models
curl -L -o ~/.local/share/herdr-telegram/models/ggml-large-v3-turbo.bin \
  https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin
shasum -a 256 ~/.local/share/herdr-telegram/models/ggml-large-v3-turbo.bin
# beklenen: 1fc70f774d38eb169993ac391eea357ef47c88757ef72ee5943879b7e8e2bc69
tg stop && tg start
```

Model yaklaşık 1,6 GB'tır. Linux'ta whisper.cpp ve ffmpeg'i kendi yönteminle kur ve yerlerini `TG_WHISPER_BIN` ve `TG_FFMPEG_BIN` ile göster (aşağıdaki **Sesli mesajların yazıya çevrilmesi** bölümüne bak).

#### İpucu: 1. ve 2. adımları agent'ına yaptır

Claude in Chrome kullanıyorsan kendi agent'ın Telegram Web'de @BotFather ile botu oluşturabilir, grubu, Topics ayarını ve botun yönetici yetkilerini senin için ayarlayabilir.

**Bot token'ı bunun dışındadır: onu `tg setup`'a kendin yapıştır.** Agent'lar token'larla uğraşmamalı. Bir agent'tan token'ı BotFather'dan okumasını, bir dosyaya yazmasını ya da bir terminale yapıştırmasını isteme.

</details>

## Daha fazlası

<details>
<summary><b>Günlük kullanım</b></summary>

*Durum konusu ve sesli mesaj örnekleri [en üstte](#herdr-telegram). Uydurma verilerle hazırlanmış maketlerdir.*

- **`/telegram`** yazdığın Claude Code oturumunu ana agent yapar. Başka bir ana agent hâlâ çalışıyorsa reddeder ve hangisi olduğunu söyler. Önceki kapanmışsa sormadan devralır.
- **`/telegram takeover`** çalışan ana agent'ın yerine geçer. Eskisine artık `tg` kullanmaması söylenir, Genel konusuna kısa bir `Ana agent değişti` notu düşer.
- **`/telegram off`** ana agent görevini bırakır.
- **Genel** ana agent ile sohbet içindir. Her Herdr alanının konusu ilk gerektiğinde açılır. Hangi konuya yazarsan yaz mesaj ana agent'a gider; ana agent mesajın nereden geldiğini bilir ve oraya cevap verir.
- **Yanıtlar:** bir mesajı yanıtlaman gerekmez. Botun bir mesajını yanıtlarsan o mesajdan kısa bir alıntı bağlam olarak gider.
- **Düğmeler:** ana agent senden seçim isterse bir düğmeye dokun. Seçimin mesajın altına yazılır (`✓ Seçildi: <etiket>`), düğmeler kalkar ve ana agent'a iletilir. Düğmeye basmadan yazarak da cevap verebilirsin.
- **Ses:** sesli mesaj, ses dosyası ya da yuvarlak görüntülü mesaj gönder. Bilgisayarında yazıya çevrilir ve ana agent metni alır. Bu sırada bot "yazıyor…" görünür.
- **Ekran görüntüleri:** iste ("yeni ayarlar ekranının görüntülerini at"). Ana agent o alandaki agent'a görüntüleri aldırır ve albüm olarak gönderir. Her görselin neye bakman gerektiğini söyleyen kendi açıklaması vardır, örneğin "Sağ üstteki Kaydet düğmesi artık etkin".
- **Ses:** ana agent bir ses dosyası ya da sesli not gönderebilir, örneğin bir agent'ın ürettiği bir kayıt.
- **Durum:** çalışan (⚙️) ya da seni bekleyen (❓) agent'ları alan alan ve bu durumda ne kadar süredir olduklarıyla listeleyen, tek sabitlenmiş mesajlı bir konu. Bir şey değiştikçe dinleyici onu yaklaşık 15 saniyede bir, bildirim göndermeden düzenler.
- **İzin soruları:** ana agent, agent'ların düşük riskli izin sorularını (geçici dosyalar, derleme, test, okuma, yerel commit) kendisi yanıtlar; böylece iş seni beklemez. Push, deploy, veri silme, gizli bilgiler, ödemeler ya da başkalarına mesaj gibi riskli olanları sana aynen aktarır; push, deploy, silme ve canlı ortam her zaman o işlem için ayrıca senin onayını ister.
- **"X bitince haber ver":** ana agent o agent'ı arka planda bekler ve durduğunda sonucu alanın konusuna yazar.

- **Fotoğraf ve dosyalar:** açıklamalı ya da açıklamasız bir fotoğraf, albüm, dosya ya da video gönder. Dinleyici onu `~/.config/herdr-telegram/media` içine indirir (özel izinlerle, 7 gün sonra silinir) ve ana agent açıklamayı ve yerel yolları alır; böylece ekran görüntülerine kendisi bakabilir. Albüm, açıklamasıyla birlikte tek mesaj olarak gelir. 20 MB'tan büyük dosyaları bir bot indiremez; bot bunu söyler ve gerisini iletir.

Diğer mesaj türleri (çıkartma, kişi, konum, anket) iletilmez; bot bunu söyler.

</details>

<details>
<summary><b>Ayrıntılı çalışma şekli</b></summary>

#### Nedir?

- Topics (Konular) açık bir Telegram grubunda **tek bir ana agent** ile yazılı ya da sesli konuşursun.
- Ana agent bilgisayarındaki kodlama agent'larını Herdr üzerinden yönetir. **Her alan için okunabilir bir konu** açar ve başlığını işe göre kendisi koyar ("Ödeme hatası düzeltmesi", "API v2 geçişi"). Agent'ların sorularını sana iletir, iş bitince takip eder; açıklamalı ekran görüntüleri ve ses dosyaları gönderebilir.
- Dinleyici bağımlılığı olmayan tek bir yerel Node sürecidir. Ayrıca bir **Durum** konusu tutar (İngilizcede **Status**): etkin agent'ları ve istersen Claude plan kullanımını gösteren tek bir sabitlenmiş mesajı kendisi düzenler. Bunda LLM kullanılmaz.
- Sesli mesajlar bilgisayarında [whisper.cpp](https://github.com/ggml-org/whisper.cpp) (large-v3-turbo) ile yazıya çevrilir.
- Birkaç net seçeneği olan sorular dokunulabilir düğmeler olarak gelir.

#### Dinleyici ve mesaj kutusu

`tg` bağımlılığı olmayan tek bir Node.js betiğidir (`skill/tg.mjs`). `tg start` (ya da `/telegram`) onu arka planda dinleyici olarak çalıştırır. Dinleyici Telegram Bot API'sini long-polling ile dinler, kabul ettiği her mesajı önce `~/.config/herdr-telegram/inbox` altında özel bir dosyaya kaydeder, ancak ondan sonra iletir. `tg` sağlığını kontrol edebilsin diye yerel bir portu da dinler. 30 günden eski mesajlar dinleyici başlarken silinir. Gönderdiğin fotoğraf ve dosyalar mesaj numarasıyla `~/.config/herdr-telegram/media` içine kaydedilir (orijinal dosya adı hiçbir zaman yol olarak kullanılmaz) ve 7 gün sonra silinir. Daha düşük bir boyut sınırı için `config.json` içinde `mediaMaxBytes` ya da `TG_MEDIA_MAX_BYTES` kullan (en fazla 20 MB, Bot API'nin indirme sınırı).

Mesajlar kaybolmaz:

- Ana agent çalışmıyorsa konuya mesajın saklandığını söyleyen tek bir not düşer; sonraki ana agent `/telegram` ile açılınca onu görür.
- Ana agent bir onay ekranında bekliyorsa dinleyici bunu bir kez söyler ve aynı ana agent'a iletmeyi denemeye devam eder.
- Sonucu belirsiz bir iletim kendiliğinden tekrarlanmaz. Konuya uyarı gelir ve mesaj `tg inbox` içinde görünür kalır.

#### İletmeden önce kimlik kontrolü

`tg manager` ana agent'ın backend'ini, Herdr terminalini, süreç kimliğini (PID) ve sürecin başlama zamanını kaydeder. Dinleyici her iletimden önce bu dördünü yeniden kontrol eder. Terminalde artık başka bir şey çalışıyorsa ya da süreç değiştiyse hiçbir şey yazılmaz, mesaj kutuda bekler.

Mesaj ana agent'ın terminaline sabit bir etiketle yazılır:

```
[Telegram #102 · General] ödeme düzeltmesi ne durumda?
[Telegram #102 · API v2 geçişi · re: "Rate limiting işi başladı…"] dakikada 10 olsun
[Telegram #318 · API v2 geçişi · sesli 0:34] <çeviri metni>      (İngilizcede: voice 0:34)
```

Etiket sayesinde `/` veya `!` ile başlayan bir mesaj Claude Code komutu olarak çalışmaz. Düğme seçimi `Seçim: <etiket>` olarak gelir (İngilizcede `Choice: <etiket>`).

#### Tek ana agent

Aynı anda yalnızca bir oturum ana agent olabilir ve `tg`'yi yalnızca o kullanabilir. Her `tg` komutu, kayıtlı ana agent'ın süreci tarafından başlatıldığını kontrol eder. Diğer alanlardaki agent'lar Telegram'a yazamaz.

#### Konu adları

Ana agent her alanın konusunu oradaki işe göre, senin dilinde okunabilir bir başlıkla adlandırır (`tg topic --space <alan> --name "..."`). Özel başlık, alanın adı Herdr'de değişse de korunur. Özel başlığı olmayan konular alanın adını izler. Silinen bir konu gerektiğinde yeniden açılır.

#### Durum

Dinleyici 15 saniyede bir Herdr'e hangi agent'ların çalıştığını ya da beklediğini sorar (ana agent'ın kendisi hariç) ve Durum konusundaki tek sabitlenmiş mesajı düzenler. Yalnızca liste değişince düzenler; süreyi güncellemek için ayrıca 10 dakikada bir yeniler. Konu ya da mesaj silinirse yeniden oluşturur. Dili değiştirdiğinde mevcut konu aynı thread'de kalır ve yeniden adlandırılır (`Durum` ↔ `Status`). Bu ana agent'a iş çıkarmaz ve sana bildirim göndermez.

#### Güvenlik ödünleşimi

Telegram mesajların, bir insanın yazacağı gibi **ana agent'ın terminaline yazılır**. Kurulumu basit ve agent'tan bağımsız yapan budur; asıl risk de budur:

- Ana agent Claude Code'dur, genellikle komut çalıştırma izni vardır ve sen söylersen agent'ları izin soruları kapalı başlatabilir (örneğin `--dangerously-skip-permissions`). Grupta senin adına yazabilen herkes bilgisayarına iş yaptırabilir.
- Kimlik kontrolü, yazmadan hemen önce terminalde hâlâ aynı agent sürecinin çalıştığından emin olur. Yine de kısa bir aralık kalır: **ana agent tam mesaj yazılırken kapanırsa metin altındaki shell'e düşebilir** ve shell komutu olarak çalışabilir. Bu bilinen ve kabul edilmiş bir risktir. Shell komutuna benzeyen metinler göndermekten kaçın ve mümkünse ana agent'ı önce `/telegram off` ile kapat.

</details>

<details>
<summary><b>Yapılandırma ve Claude kullanım satırı</b></summary>

#### Dil

Dinleyicinin kendi sabit mesajları (kurulum, bildirimler, Durum konusu) İngilizce ya da Türkçedir: `tg setup` sırasında ya da `tg language <en|tr>` ile seçilir. Ana agent her zaman senin yazdığın dilde cevap verir. Komutlar her zaman İngilizcedir.

#### Claude plan kullanımı (isteğe bağlı, varsayılan olarak kapalı)

`tg usage oauth` ile Durum mesajının üst kısmına bir satır daha eklenir, örneğin:

```
Claude: 5 saat %34 (2 sa sonra sıfırlanır) · hafta %12
Claude: 5h 34% (resets in 2 h) · week 12%      (İngilizce)
```

Claude aboneliğinin 5 saatlik ve haftalık kullanımını gösterir. Sıfırlanma zamanı geçmiş bir pencere gösterilmez. 30 dakikadan eski veri `güncel değil · SS:DD` olarak işaretlenir; hiç alınamadıysa satırda `Claude kullanımı alınamadı` yazar. `tg usage off` ile yeniden kapatılır.

**Açmadan önce oku:**

- **Belgelenmemiş bir Anthropic uç noktası** (`https://api.anthropic.com/api/oauth/usage`) kullanır; masaüstü kullanım göstergelerinin kullandığı uç noktadır. Herkese açık bir API değildir ve **her an bozulabilir ya da değişebilir**.
- Orca ve diğer kullanım göstergeleri gibi, istek kendini Claude Code olarak tanıtır (`User-Agent: claude-code/<sürüm>`; sürüm, dinleyici her başladığında bir kez `claude --version` ile okunur).
- **Claude Code oturum token'ınla** kimlik doğrular. Dinleyici token'ı yalnızca istek yaparken okur, bellekte tutar; hiçbir zaman kaydetmez, günlüğe yazmaz ya da göndermez. macOS'ta `Claude Code-credentials` Anahtar Zinciri kaydını, diğer sistemlerde `~/.claude/.credentials.json` dosyasını okur. Token'ı hiçbir zaman yenilemez, bu yüzden Claude Code oturumunu bozamaz. Token'ın süresi dolmuşsa Claude Code onu yenileyene kadar kontrolü atlar.
- **macOS ilk seferde Anahtar Zinciri erişim izni sorabilir.** Dinleyicinin sonra sormadan okuyabilmesi için **Her Zaman İzin Ver** (Always Allow) seç.
- Dinleyici başladıktan kısa süre sonra bir kez, sonra 15 dakikada bir, 10 saniyelik zaman aşımıyla sorar. Hatalarda ve hız sınırlarında bekleme süresini artırır (`retry-after` değerine uyar); 401 ya da 403 sonrasında Claude Code oturumun değişene kadar bekler. Yalnızca iki pencere ve alınma zamanı `~/.config/herdr-telegram/claude-usage.json` içinde saklanır.

</details>

<details>
<summary><b>Sesli mesajların yazıya çevrilmesi</b></summary>

Sesli mesajlar sırayla, tek tek işlenir; bu sırada yazılı mesajlar ve düğmeler iletilmeye devam eder. Dosya `~/.config/herdr-telegram/voice` altına indirilir, ffmpeg ile dönüştürülür, whisper.cpp ile yazıya çevrilir ve silinir. Ses başka hiçbir yere gönderilmez. 20 MB'tan büyük (Telegram bot indirme sınırı) ya da 10 dakikadan uzun kayıtlar çevrilmez. Çeviri başarısız olursa ya da whisper veya model yoksa konuya yazılı göndermeni isteyen kısa bir not düşer ve ana agent'a bildirilir.

Ayarlar, `config.json` içinde ya da ortam değişkeniyle: `whisperBin` / `TG_WHISPER_BIN`, `whisperModel` / `TG_WHISPER_MODEL`, `whisperLanguage` / `TG_WHISPER_LANGUAGE` (varsayılan `auto`), `ffmpegBin` / `TG_FFMPEG_BIN`.

</details>

<details>
<summary><b>Komutlar</b></summary>

`tg setup` senin içindir; diğer komutlar ana agent içindir. `setup`, `status`, `start` ve `stop` dışındakiler yalnızca kayıtlı ana agent çalıştırınca işler.

| Komut | Ne yapar |
| --- | --- |
| `tg setup` | Bir bot ve grubu bağlar. Etkileşimlidir; kendin çalıştır. |
| `tg language <en\|tr>` | Botun kendi mesajlarının ve Durum konusunun dili. `config.json` içinde yalnızca bu ayarı değiştirir; çalışan dinleyici yeniden başlatmadan uygular. |
| `tg usage <oauth\|off>` | Claude plan kullanımını Durum konusunda gösterir ya da göstermez (varsayılan). **Yapılandırma ve Claude kullanım satırı** bölümüne bak. |
| `tg status` | Dinleyiciyi, ana agent'ı ve okunmamış mesaj sayısını gösterir. |
| `tg start` / `tg stop` | Dinleyiciyi başlatır ya da durdurur. `tg.mjs` güncellenince yeniden başlat. |
| `tg manager` | Ana agent olur. `--takeover` çalışanın yerine geçer, `--release` görevi bırakır. |
| `tg spaces` | Herdr alanlarını, konularını (adın özel olup olmadığıyla) ve terminallerini adres, sekme, agent ve durumla listeler. |
| `tg post` | stdin'den (`<<'EOF'`) okunan Markdown'ı gönderir. Aşağıya bak. |
| `tg topic --space <id\|ad> --name <başlık>` | Alanın konusuna özel bir başlık verir (1–128 karakter), konuyu hemen yeniden adlandırır ya da açar. |
| `tg topic --space <id\|ad> --auto` | Özel başlığı kaldırır; konu yeniden alanın adını izler. |
| `tg inbox` | Okunmamış mesajları listeler. |
| `tg read <numara>` | Bir mesajı gösterir ve okundu yapar. |

`tg post` seçenekleri:

- `--to <numara>`: o mesajın geldiği konuya cevap yazar.
- `--space <id|ad>`: o alanın konusuna yazar, gerekirse konuyu açar.
- `--thread <numara>`: konu kimliğiyle (thread id) bir konuya yazar.
- Bunların hiçbiri yoksa mesaj Genel konusuna gider. En fazla birini kullan.
- `--ask`: kullanıcıya bildirim gönderir. Aksi halde mesajlar sessizdir.
- `--photo <dosya> --caption <metin>`: kendi açıklamasıyla bir görsel ekler; çift en fazla 10 görsel için tekrarlanabilir ve tek albüm olarak gider. Her görselin neye bakılacağını söyleyen bir açıklaması **olmalıdır**; `tg` açıklamasız görseli reddeder. Açıklamalar aynı Markdown'ı kullanır ve en fazla 1024 karakterdir. Yalnızca içeriği gerçekten PNG, JPEG, WebP veya GIF olan dosyalar kabul edilir (içeriğe bakılır). 10 MB'tan büyük ya da aşırı boyutlu görseller dosya olarak gider ve açıklamalarını korur. Mesaj metni varsa görsellerden sonra ayrı bir mesaj olarak gider.
- `--audio <dosya> [--caption <metin>]`: bir ses dosyası gönderir (MP3, M4A/AAC, OGG, WAV veya FLAC; içeriğe bakılır; en fazla 50 MB). 1 MB'tan büyük bir WAV, ffmpeg varsa önce M4A'ya (AAC, 128 kbit/s) dönüştürülür; yoksa olduğu gibi gönderilir.
- `--voice <dosya> [--caption <metin>]`: bir OGG/Opus dosyasını sesli not olarak gönderir.
- `--option <etiket>`: düğme ekler; 2 ile 8 arası, her biri en fazla 40 karakter. Bildirim gönderir. `--photo`, `--audio` ya da `--voice` ile birlikte kullanılamaz; ses de görsellerle birlikte gönderilemez.

Mesajlar en fazla 3500 karakter olabilir. Desteklenen Markdown: `**kalın**`, `*italik*` veya `_italik_`, `` `kod` ``, ``` ile kod blokları, `[metin](https://...)`, `#` başlıklar (kalın gösterilir), `-` maddeler, numaralı listeler, `>` alıntılar ve `>!` katlanabilir alıntılar. Telegram biçimi reddederse mesaj bir kez düz metin olarak gönderilir.

Metni bir heredoc ile (`<<'EOF'`) ver; metin yoksa komutu `</dev/null` ile bitir. `tg` stdin'de hiçbir zaman sonsuza kadar beklemez: görsel ya da sesle metin için yaklaşık 1 sn bekler, düz bir metin mesajı yaklaşık 3 sn içinde metin gelmezse hata verir ve okuma 30 sn sonra durur.

Dosyalar gerçek yolları üzerinden okunur, normal dosya olmalıdır ve kontrol edilen baytlar gönderilen baytlarla aynıdır. Sonucu belirsiz bir yükleme yeniden gönderilmez.

Ortam değişkenleri: `TG_HOME` (veri klasörü, varsayılan `~/.config/herdr-telegram`), `TG_BACKEND=hc|herdr` (`tg` hangi Herdr içinde çalıştığını ayırt edemezse) ve yukarıdaki ses ayarları. `TG_API_BASE`, `TG_CLAUDE_` ve `TG_USAGE_` ile başlayan değişkenler yalnızca testler içindir ve yalnızca yerel (loopback) adresleri kabul eder.

</details>

<details>
<summary><b>Güvenlik notları</b></summary>

- **Telegram hesabın bilgisayarının uzaktan kumandası olur.** Telegram'da iki adımlı doğrulamayı aç (Ayarlar → Gizlilik ve Güvenlik) ve oturum listeni temiz tut.
- Yalnızca **senin grubundaki senin kullanıcı kimliğinden** gelen mesajlar kabul edilir. Diğer üyelerin, anonim yöneticilerin, başka sohbetlerin mesajları ve servis mesajları yok sayılır. Başkasının bastığı düğmeler reddedilir.
- Secret maskeleme **elden geldiğince** yapılır. Bilinen token ve anahtar biçimleri gönderilmeden önce maskelenir ama her şey yakalanmaz. Ana agent'tan secret göndermesini isteme, sohbete secret yapıştırma.
- Her şey özel izinlerle `~/.config/herdr-telegram` içindedir: `config.json` (bot token'ı, kullanıcı kimliğin, grup kimliği, dil ve kullanım ayarları), mesaj kutusu, gelen fotoğraf ve dosyalar, düğme kayıtları, konu eşlemesi, durum, ana agent'ın `notes.md` dosyası ve `listener.log`. Bu dosyalar senin kullanıcınla çalışan diğer süreçlere karşı bir sınır değildir; onlar bu dosyaları okuyabilir.
- Bot token'ına sahip olan herkes grubunun mesajlarını okuyabilir ve bot adına yazabilir. Sızarsa @BotFather'da iptal et (`/revoke`) ve `tg setup`'ı yeniden çalıştır.

</details>

<details>
<summary><b>Sorun giderme</b></summary>

- **`tg: not set up yet`**: kendi terminalinde `tg setup` çalıştır.
- **`tg setup` mesajın süper gruptan gelmediğini ya da Topics'in kapalı olduğunu söylüyor**: Topics'i aç, sonra Genel konusuna `/link <kod>` mesajını tekrar gönder.
- **"Bot yönetici değil ya da Manage Topics izni yok"**: bota Manage Topics yetkisiyle yöneticilik ver, sonra `/link` mesajını tekrar gönder.
- **"Mesaj anonim yönetici olarak gönderildi"**: kendi Remain anonymous ayarını kapat.
- **Botta webhook açık**: bu botu başka bir program kullanıyor. Yeni bir bot oluştur.
- **Yeniden başlatmadan sonra mesajlar gelmiyor**: ana agent'ta tekrar `/telegram` yaz ya da `tg start` çalıştır.
- **`refused: another Telegram main agent is registered and still running`**: devralmak için `/telegram takeover` yaz ya da diğerini kapat.
- **`this command was not started by the agent in …`**: `tg` yalnızca kayıtlı ana agent'tan çalışır; düz bir shell'den ya da başka bir agent'tan çalışmaz.
- **`both hc and herdr match`**: `TG_BACKEND=hc` ya da `TG_BACKEND=herdr` ayarla.
- **`port … is used by another program`**: dinleyicinin yerel portunu başka bir şey kullanıyor. Farklı bir port için farklı bir `TG_HOME` ayarla.
- **Düğmeler çalışmıyor**: `tg.mjs` güncellendikten sonra `tg stop && tg start` çalıştır.
- **Sesli mesajlara "Ses tanıma bu bilgisayarda kurulu değil" cevabı geliyor**: whisper.cpp, ffmpeg ve modeli kur (Elle kurulum, 6. adım), sonra `tg stop && tg start`.
- **`has no caption`**: her `--photo` için hemen ardından kendi `--caption` değerini ver.
- **Durum satırında `Claude kullanımı alınamadı` yazıyor**: Claude Code'a bir abonelikle giriş yaptığını kontrol et, Anahtar Zinciri iznini ver ve `listener.log` dosyasına bak. Uç nokta da değişmiş olabilir.
- **Diğer her şey**: `tg status` çıktısına ve `~/.config/herdr-telegram/listener.log` dosyasına bak.

</details>

<details>
<summary><b>Testler</b></summary>

Testler geçici bir `TG_HOME` içinde sahte bir Telegram sunucusu ve sahte `herdr`, `whisper-cli` ve `ffmpeg` komutları kullanır. Gerçek kurulumuna, Telegram'a ya da Anthropic'e hiç dokunmazlar. Her aşama birkaç saniye sürer:

```bash
for phase in en legacy post audio media usage setup-en setup-tr; do node test/run.mjs $phase; done
```

</details>

## Teşekkür ve karşılaştırma

[permgps/herdr-telegram-agents](https://github.com/permgps/herdr-telegram-agents) (her canlı agent için bir konu) ve [elkraps/herdr-telegram-notify](https://github.com/elkraps/herdr-telegram-notify) (her bitişte ya da takılmada bildirim) projelerinden ilham alındı. İkisi de her durum değişikliğinde mesaj atar; herdr-telegram'da ise yalnızca önemli olanı yazan tek bir ana agent ile konuşursun.

<details>
<summary><b>Ayrıntılı karşılaştırma</b></summary>

#### Neden var?

Diğer Herdr–Telegram köprüleri her durum değişikliğinde ya da her turda mesaj atar. İki üç agent ile bu çok iyidir; ama birkaç projede on agent olunca grup okunamayacak kadar kalabalıklaşır. Burada ise tek bir ana agent ile konuşursun. Ana agent yalnızca bildiğini değiştiren şeyleri yazar (bir sonuç, bir hata, senin kararını bekleyen bir soru), her alanın konuşmasını kendi konusunda tutar, anlık durumu da sessiz Durum konusuna bırakır.

Bu projeden önce gelen ve ona ilham veren projelere teşekkürler:

- [permgps/herdr-telegram-agents](https://github.com/permgps/herdr-telegram-agents) her canlı agent'a kendi forum konusunu verir, ekranını oraya yansıtır, bitiş mesajları ve simgelerle işaretler. Her agent'ı doğrudan izleyip yönlendirmek istediğinde çok iyidir.
- [elkraps/herdr-telegram-notify](https://github.com/elkraps/herdr-telegram-notify) bir agent bittiğinde ya da takıldığında bildirim gönderir. Yalnızca ne zaman bakman gerektiğini bilmek istiyorsan basit ve hafiftir.

İkisi de her durum değişikliğinde ya da her turda mesaj atar; agent sayısı artınca grubu takip etmek zorlaşır. herdr-telegram farklı bir ödünleşim seçer: tek bir ana agent ile konuşursun; o yalnızca önemli olanı yazar ve her alan için okunabilir bir konu tutar, Durum konusu da her şeyin durumunu sessizce gösterir. Bedeli, ortada bir Claude Code oturumunun durması ve her agent'ın ekranı yerine onun özetini görmendir.

</details>

## Lisans

[MIT](LICENSE)

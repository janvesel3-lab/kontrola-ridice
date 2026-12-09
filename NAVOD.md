# Kontrola řidiče – návod

Tento návod popisuje, jak aplikaci dostat na internet přes **GitHub Pages** (zdarma) a jak si ji v mobilu přidat na plochu, aby se otevírala jako běžná aplikace, a to i bez signálu.

---

## 1. Co je který soubor

| Soubor | K čemu slouží |
|---|---|
| `index.html` | Kostra stránky (co je na obrazovce). |
| `style.css` | Vzhled: barvy, velikost písma a tlačítek, tmavý/světlý režim. |
| `app.js` | Logika: přepínání kroků, větvení, pravidla pro promile, ukládání stavu. |
| `data.json` | **Obsah postupů** – tady upravujete texty, úkoly a kroky. |
| `manifest.json` | Údaje pro „instalaci“ na plochu (název, ikona, barvy). |
| `sw.js` | Service worker – uloží aplikaci do telefonu, aby fungovala offline. |
| `icons/` | Ikony aplikace (složka se dvěma obrázky). |
| `NAVOD.md` | Tento návod. |
| `.claude/` | Jen pro testování na počítači – na GitHub **nenahrávat**. |

---

## 2. Než začnete – důležité upozornění

GitHub Pages zdarma funguje jen s **veřejným** repozitářem. To znamená:

- Kdokoliv, kdo zná adresu, si může aplikaci otevřít a přečíst **všechny texty postupu** (kroky, formuláře, paragrafy).
- Aplikace sama žádná osobní data neukládá ani neodesílá – to je v pořádku.
- **Do `data.json` proto nikdy nepište nic neveřejného** (interní čísla, jména, kontakty, citlivé interní pokyny).
- Pokud si nejste jistý, zda smí být postup veřejně dohledatelný, ověřte si to raději u nadřízeného.

---

## 3. Založení účtu a repozitáře na GitHubu

„Repozitář“ = složka na GitHubu, kde budou soubory aplikace.

1. Na počítači otevřete **https://github.com** a klikněte na **Sign up**.
   Vyplňte e-mail, heslo a uživatelské jméno.
   - Uživatelské jméno bude vidět v adrese aplikace (`https://JMENO.github.io/...`), zvolte ho podle toho.
2. Po přihlášení klikněte vpravo nahoře na **+** → **New repository**.
3. Vyplňte:
   - **Repository name:** např. `kontrola` (krátké, bez diakritiky a mezer),
   - zvolte **Public**,
   - ostatní nechte, jak je.
4. Klikněte na **Create repository**.

---

## 4. Nahrání souborů

1. Na stránce nového repozitáře klikněte na odkaz **uploading an existing file**
   (nebo nahoře **Add file** → **Upload files**).
2. Otevřete si na počítači složku `Dokumenty\Kontrola-ridice`.
3. Do okna prohlížeče **přetáhněte myší** tyto soubory:
   - `index.html`
   - `style.css`
   - `app.js`
   - `data.json`
   - `manifest.json`
   - `sw.js`
   - `NAVOD.md` (nepovinné)
   - **celou složku `icons`** (přetáhněte ji jako složku, ne jen obrázky).
4. Dole klikněte na zelené tlačítko **Commit changes**.
5. Zkontrolujte, že v seznamu souborů je i složka **icons**.

---

## 5. Zapnutí GitHub Pages (zveřejnění na internetu)

1. V repozitáři klikněte nahoře na **Settings** (ozubené kolo).
2. Vlevo v menu klikněte na **Pages**.
3. V části **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` a vedle `/ (root)`
   - klikněte na **Save**.
4. Počkejte 1–3 minuty a obnovte stránku (F5).
   Nahoře se objeví: **Your site is live at** `https://JMENO.github.io/kontrola/`
5. Adresu si otevřete na počítači a vyzkoušejte, že aplikace funguje.

---

## 6. Ikona na ploše mobilu – Android (Chrome)

1. V telefonu otevřete **Chrome** a zadejte adresu z kroku 5
   (např. `https://JMENO.github.io/kontrola/`).
2. Počkejte, až se načte úvodní obrazovka (Alkohol / Návykové látky).
3. Klepněte na **⋮** (tři tečky vpravo nahoře) → **Instalovat aplikaci**
   (někdy se jmenuje **Přidat na plochu**) → **Instalovat**.
4. Na ploše se objeví ikona **Kontrola**.
   - Otevírá se na celou obrazovku, bez adresního řádku – jako běžná aplikace.
   - Najdete ji i v seznamu aplikací.
5. **Test offline:** zapněte režim Letadlo, otevřete aplikaci z ikony – musí fungovat.

## 6b. Ikona na ploše – iPhone (Safari)

1. Otevřete adresu v **Safari** (jiný prohlížeč na iPhonu tuto možnost mít nemusí).
2. Klepněte na tlačítko **Sdílet** (čtverec se šipkou nahoru).
3. Zvolte **Přidat na plochu** → **Přidat**.

---

## 7. Jak upravovat obsah později

### Úprava přímo na GitHubu (nejjednodušší)

1. V repozitáři klikněte na soubor `data.json`.
2. Vpravo nahoře klikněte na **ikonu tužky** (Edit this file).
3. Upravte text – měňte jen to, co je **v uvozovkách**, a nemažte čárky ani závorky.
4. Klikněte na **Commit changes…** → **Commit changes**.
5. Otevřete stejně i soubor `sw.js` a zvyšte číslo verze, např.
   `const VERZE = 'kontrola-v17';` → `const VERZE = 'kontrola-v18';`
   a opět **Commit changes**.
6. Za 1–2 minuty je nová verze na internetu.

### Nebo úprava na počítači a nové nahrání

1. Upravte soubory v `Dokumenty\Kontrola-ridice` (tam a jen tam).
2. Na GitHubu **Add file** → **Upload files** → přetáhněte změněné soubory → **Commit changes**.
   Stejně pojmenované soubory se přepíšou.

### Jak se nová verze dostane do telefonu

Když je telefon online, aplikace si novou verzi stáhne sama při otevření.
Pokud ji nevidíte, aplikaci úplně zavřete (i z přehledu spuštěných aplikací) a otevřete znovu.

---

## 8. Když něco nefunguje

| Problém | Řešení |
|---|---|
| Stránka hlásí „404“ | Počkejte pár minut po zapnutí Pages. Zkontrolujte, že `index.html` je přímo v repozitáři, ne v podsložce. |
| „Nepodařilo se načíst soubor data.json“ | V `data.json` je chyba (nejčastěji chybějící nebo přebývající čárka či uvozovka). Obsah vložte na **https://jsonlint.com** a nechte zkontrolovat. |
| Chybí ikona / nejde „Instalovat aplikaci“ | Zkontrolujte, že je nahraná složka `icons` i `manifest.json`. Otevřete adresu v Chrome (ne v jiném prohlížeči). |
| V telefonu je pořád stará verze | Zvýšili jste číslo verze v `sw.js`? Aplikaci zavřete a otevřete znovu (s internetem). |
| Rozpracovaná kontrola zmizela po aktualizaci | To je záměr – když se změní kroky v `data.json`, stará rozpracovaná kontrola se nedá bezpečně obnovit. |

---

## 9. Jak se upravuje data.json (stručně)

Podrobný popis všech možností je přímo na začátku souboru `data.json` v části `"_navod"`.
Nejčastější úpravy:

- `"nazev"` – nadpis kroku,
- `"text"` – popis kroku,
- `"pozor"` – žlutá výstraha (lze vynechat),
- `"pravniOdkaz"` – paragraf (lze vynechat),
- `"ukoly"` – seznam úkolů k odškrtnutí,
- `"vetve"` – tlačítka s volbou; `"dalsi"` říká, na který krok tlačítko vede.

Před nahráním vždy zkontrolujte platnost na **https://jsonlint.com**.

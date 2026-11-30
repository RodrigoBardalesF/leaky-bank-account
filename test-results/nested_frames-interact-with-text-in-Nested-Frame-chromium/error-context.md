# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: nested_frames.spec.js >> interact with text in Nested Frame
- Location: tests/nested_frames.spec.js:9:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

```
Error: locator.waitFor: Test ended.
Call log:
  - waiting for getByRole('heading', { name: 'Welcome to the-internet' }) to be visible

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - main [ref=e2]:
    - heading "Wikipedia The Free Encyclopedia" [level=1] [ref=e4]:
      - generic [ref=e5]: Wikipedia
      - strong [ref=e6]: The Free Encyclopedia
    - navigation "Top languages" [ref=e7]:
      - link "English 7,267,000+ articles" [ref=e9] [cursor=pointer]:
        - /url: //en.wikipedia.org/
        - strong [ref=e10]: English
        - generic [ref=e11]: 7,267,000+ articles
      - link "日本語 1,528,000+ 記事" [ref=e13] [cursor=pointer]:
        - /url: //ja.wikipedia.org/
        - strong [ref=e14]: 日本語
        - generic [ref=e15]: 1,528,000+ 記事
      - link "Deutsch 3.168.000+ Artikel" [ref=e17] [cursor=pointer]:
        - /url: //de.wikipedia.org/
        - strong [ref=e18]: Deutsch
        - generic [ref=e19]: 3.168.000+ Artikel
      - link "Русский 2 130 000+ статей" [ref=e21] [cursor=pointer]:
        - /url: //ru.wikipedia.org/
        - strong [ref=e22]: Русский
        - generic [ref=e23]: 2 130 000+ статей
      - link "Français 2 790 000+ articles" [ref=e25] [cursor=pointer]:
        - /url: //fr.wikipedia.org/
        - strong [ref=e26]: Français
        - generic [ref=e27]: 2 790 000+ articles
      - link "Español 2.151.000+ artículos" [ref=e29] [cursor=pointer]:
        - /url: //es.wikipedia.org/
        - strong [ref=e30]: Español
        - generic [ref=e31]: 2.151.000+ artículos
      - link "中文 1,567,000+ 条目 / 條目" [ref=e33] [cursor=pointer]:
        - /url: //zh.wikipedia.org/
        - strong [ref=e34]: 中文
        - generic [ref=e35]: 1,567,000+ 条目 / 條目
      - link "Italiano 1.997.000+ voci" [ref=e37] [cursor=pointer]:
        - /url: //it.wikipedia.org/
        - strong [ref=e38]: Italiano
        - generic [ref=e39]: 1.997.000+ voci
      - link "فارسی ۱٬۱۰۴٬۰۰۰+ مقاله" [ref=e41] [cursor=pointer]:
        - /url: //fa.wikipedia.org/
        - strong [ref=e42]: فارسی
        - generic [ref=e43]: ۱٬۱۰۴٬۰۰۰+ مقاله
      - link "Polski 1 715 000+ haseł" [ref=e45] [cursor=pointer]:
        - /url: //pl.wikipedia.org/
        - strong [ref=e46]: Polski
        - generic [ref=e47]: 1 715 000+ haseł
    - search [ref=e48]:
      - group [ref=e50]:
        - generic [ref=e51]:
          - generic [ref=e52]: Search Wikipedia
          - searchbox "Search Wikipedia" [active] [ref=e53]
          - generic [ref=e55]:
            - generic [ref=e56]: en
            - combobox "en" [ref=e57] [cursor=pointer]:
              - option "Afrikaans"
              - option "Shqip"
              - option "العربية"
              - option "Asturianu"
              - option "Azərbaycanca"
              - option "Български"
              - option "閩南語 / Bân-lâm-gú"
              - option "বাংলা"
              - option "Беларуская"
              - option "Català"
              - option "Čeština"
              - option "Cymraeg"
              - option "Dansk"
              - option "Deutsch"
              - option "Eesti"
              - option "Ελληνικά"
              - option "English" [selected]
              - option "Español"
              - option "Esperanto"
              - option "Euskara"
              - option "فارسی"
              - option "Français"
              - option "Galego"
              - option "한국어"
              - option "Hausa"
              - option "Հայերեն"
              - option "हिन्दी"
              - option "Hrvatski"
              - option "Bahasa Indonesia"
              - option "Italiano"
              - option "עברית"
              - option "ქართული"
              - option "Ladin"
              - option "Latina"
              - option "Latviešu"
              - option "Lietuvių"
              - option "Magyar"
              - option "Македонски"
              - option "Malagasy"
              - option "मराठी"
              - option "مصرى"
              - option "Bahasa Melayu"
              - option "Bahaso Minangkabau"
              - option "မြန်မာဘာသာ"
              - option "Nederlands"
              - option "日本語"
              - option "Norsk (bokmål)"
              - option "Norsk (nynorsk)"
              - option "Нохчийн"
              - option "Oʻzbekcha / Ўзбекча"
              - option "Polski"
              - option "Português"
              - option "Қазақша / Qazaqşa / قازاقشا"
              - option "Română"
              - option "Simple English"
              - option "Sinugboanong Binisaya"
              - option "Slovenčina"
              - option "Slovenščina"
              - option "Српски / Srpski"
              - option "Srpskohrvatski / Српскохрватски"
              - option "Suomi"
              - option "Svenska"
              - option "Kiswahili"
              - option "தமிழ்"
              - option "Татарча / Tatarça"
              - option "తెలుగు"
              - option "ภาษาไทย"
              - option "Тоҷикӣ"
              - option "تۆرکجه"
              - option "Türkçe"
              - option "Українська"
              - option "اردو"
              - option "Tiếng Việt"
              - option "Winaray"
              - option "中文"
              - option "Русский"
              - option "粵語"
        - button "Search" [ref=e59] [cursor=pointer]
    - navigation "All languages" [ref=e61]:
      - button "Read Wikipedia in your language" [ref=e63] [cursor=pointer]
    - separator [ref=e67]
  - contentinfo [ref=e68]:
    - generic [ref=e70]:
      - generic [ref=e72]: Wikipedia is hosted by the Wikimedia Foundation, a non-profit organization that also hosts a range of other projects.
      - link "You can support our work with a donation." [ref=e74] [cursor=pointer]:
        - /url: https://donate.wikimedia.org/?wmf_medium=portal&wmf_campaign=portalFooter&wmf_source=portalFooter
    - generic [ref=e77]:
      - strong [ref=e79]:
        - link "Download Wikipedia for Android or iOS" [ref=e80] [cursor=pointer]:
          - /url: https://en.wikipedia.org/wiki/List_of_Wikipedia_mobile_applications
      - paragraph [ref=e81]: Save your favorite articles to read offline, sync your reading lists across devices and customize your reading experience with the official Wikipedia app.
      - list [ref=e82]:
        - listitem [ref=e83]:
          - link "Google Play Store" [ref=e84] [cursor=pointer]:
            - /url: https://play.google.com/store/apps/details?id=org.wikipedia&referrer=utm_source%3Dportal%26utm_medium%3Dbutton%26anid%3Dadmob
        - listitem [ref=e86]:
          - link "Apple App Store" [ref=e87] [cursor=pointer]:
            - /url: https://itunes.apple.com/app/apple-store/id324715238?pt=208305&ct=portal&mt=8
    - navigation "Other projects" [ref=e89]:
      - link "Commons Free media collection" [ref=e91] [cursor=pointer]:
        - /url: //commons.wikimedia.org/
        - generic [ref=e94]:
          - generic [ref=e95]: Commons
          - generic [ref=e96]: Free media collection
      - link "Wikivoyage Free travel guide" [ref=e98] [cursor=pointer]:
        - /url: //www.wikivoyage.org/
        - generic [ref=e101]:
          - generic [ref=e102]: Wikivoyage
          - generic [ref=e103]: Free travel guide
      - link "Wiktionary Free dictionary" [ref=e105] [cursor=pointer]:
        - /url: //www.wiktionary.org/
        - generic [ref=e108]:
          - generic [ref=e109]: Wiktionary
          - generic [ref=e110]: Free dictionary
      - link "Wikibooks Free textbooks" [ref=e112] [cursor=pointer]:
        - /url: //www.wikibooks.org/
        - generic [ref=e115]:
          - generic [ref=e116]: Wikibooks
          - generic [ref=e117]: Free textbooks
      - link "Wikidata Free knowledge base" [ref=e119] [cursor=pointer]:
        - /url: //www.wikidata.org/
        - generic [ref=e122]:
          - generic [ref=e123]: Wikidata
          - generic [ref=e124]: Free knowledge base
      - link "Wikiversity Free learning resources" [ref=e126] [cursor=pointer]:
        - /url: //www.wikiversity.org/
        - generic [ref=e129]:
          - generic [ref=e130]: Wikiversity
          - generic [ref=e131]: Free learning resources
      - link "Wikiquote Free quote compendium" [ref=e133] [cursor=pointer]:
        - /url: //www.wikiquote.org/
        - generic [ref=e136]:
          - generic [ref=e137]: Wikiquote
          - generic [ref=e138]: Free quote compendium
      - link "MediaWiki Free & open wiki software" [ref=e140] [cursor=pointer]:
        - /url: //www.mediawiki.org/
        - generic [ref=e143]:
          - generic [ref=e144]: MediaWiki
          - generic [ref=e145]: Free & open wiki software
      - link "Wikisource Free content library" [ref=e147] [cursor=pointer]:
        - /url: //www.wikisource.org/
        - generic [ref=e150]:
          - generic [ref=e151]: Wikisource
          - generic [ref=e152]: Free content library
      - link "Wikispecies Free species directory" [ref=e154] [cursor=pointer]:
        - /url: //species.wikimedia.org/
        - generic [ref=e157]:
          - generic [ref=e158]: Wikispecies
          - generic [ref=e159]: Free species directory
      - link "Wikifunctions Free function library" [ref=e161] [cursor=pointer]:
        - /url: //www.wikifunctions.org/
        - generic [ref=e164]:
          - generic [ref=e165]: Wikifunctions
          - generic [ref=e166]: Free function library
      - link "Meta-Wiki Community coordination & documentation" [ref=e168] [cursor=pointer]:
        - /url: //meta.wikimedia.org/
        - generic [ref=e171]:
          - generic [ref=e172]: Meta-Wiki
          - generic [ref=e173]: Community coordination & documentation
    - separator [ref=e174]
    - paragraph [ref=e175]:
      - generic [ref=e176]:
        - text: This page is available under the
        - link "Creative Commons Attribution-ShareAlike License" [ref=e177] [cursor=pointer]:
          - /url: https://creativecommons.org/licenses/by-sa/4.0/
        - text: •
      - generic [ref=e178]:
        - link "Terms of Use" [ref=e179] [cursor=pointer]:
          - /url: https://foundation.wikimedia.org/wiki/Special:MyLanguage/Policy:Terms_of_Use
        - text: •
      - link "Privacy Policy" [ref=e181] [cursor=pointer]:
        - /url: https://foundation.wikimedia.org/wiki/Special:MyLanguage/Policy:Privacy_policy
```

# Test source

```ts
  1  | import { test } from '@playwright/test';
  2  | import Timeouts from '../constants/Timeouts.js';
  3  | import ElementStateHandler from './helpers/elementState.js';
  4  | 
  5  | export default class BaseElement {
  6  |   /**
  7  |    * @param {import('@playwright/test').Locator} locator
  8  |    * @param {string} name
  9  |    */
  10 |   constructor(locator, name) {
  11 |     this._locator = locator;
  12 |     this._name = name;
  13 |     this._type = 'Element';
  14 |   }
  15 | 
  16 |   get locator() {
  17 |     return this._locator;
  18 |   }
  19 | 
  20 |   get state() {
  21 |     return new ElementStateHandler(this.locator, this._name);
  22 |   }
  23 | 
  24 |   /**
  25 |    * Executes a click action encapsulated within a reporting step.
  26 |    * @returns {Promise<void>}
  27 |    */
  28 |   async click() {
  29 |     await test.step(`${this._type} '${this._name}' — Click`, async () => {
  30 |       await this.locator.click();
  31 |     });
  32 |   }
  33 | 
  34 |   /**
  35 |    * Retrieves the inner text of the element encapsulated within a reporting step.
  36 |    * @returns {Promise<string>}
  37 |    */
  38 |   async getText() {
  39 |     return await test.step(`${this._type} '${this._name}' — Get text`, async () => {
  40 |       await this.waitForDisplayed();
  41 |       return await this.locator.innerText();
  42 |     });
  43 |   }
  44 | 
  45 |   /**
  46 |    * Moves the mouse cursor over the element encapsulated within a reporting step.
  47 |    * @returns {Promise<void>}
  48 |    */
  49 |   async moveTo() {
  50 |     await test.step(`${this._type} '${this._name}' — Hover`, async () => {
  51 |       await this.locator.hover();
  52 |     });
  53 |   }
  54 | 
  55 |   /**
  56 |    * Waits for the element to become visible encapsulated within a reporting step.
  57 |    * @param {number} timeout
  58 |    * @returns {Promise<void>}
  59 |    */
  60 |   async waitForDisplayed(timeout = Timeouts.EXPLICIT_WAIT) {
  61 |     await test.step(`${this._type} '${this._name}' — Wait for element to be displayed`, async () => {
> 62 |       await this.locator.waitFor({ state: 'visible', timeout });
     |                          ^ Error: locator.waitFor: Test ended.
  63 |     });
  64 |   }
  65 | }
  66 | 
```
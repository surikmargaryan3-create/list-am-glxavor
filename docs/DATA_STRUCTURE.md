# Data ֆայլեր և նկարների հղումներ

## Որտեղ փոխել նկարները
- `src/data/products.js` — ապրանքների նկարներ։ Ֆայլի վերևի `makeSection` ֆունկցիայում `imageUrl: ''` դաշտը լցրու, կամ ապրանքները գրիր ձեռքով՝ յուրաքանչյուրի `imageUrl`-ով։
- `src/data/banners.js` — բանների `imageUrl`
- `src/data/categories.js` — կատեգորիաների (`imageUrl`) և բրենդների (`imageUrl`) նկարներ

`imageUrl` դատարկ կամ վնասված լինելու դեպքում ցուցադրվում է մոխրագույն placeholder։ Components-ները փոխելու կարիք չկա։

## Ապրանքի օբյեկտ
```js
{ id, section, title, price, imageUrl, category, location, date, badge }
```
`price: null` → «Պայմանագրային»։

## Բաժինների հերթականություն
`src/data/sections.js`՝ id, title, layout (`featured` | `grid`), initialCount, showAll։

## Ուշադրություն
Սքրինշոթի տեքստերն ու գները հստակ չէին կարդացվում, ուստի բոլոր վերնագրերը, գները և անվանումները **ժամանակավոր** են։

## Կատեգորիայի էջ՝ `src/data/categoryPage.js`
Նկարների հղումները՝ `imageUrl` դաշտերում.
- `categoryTiles[]` — վերևի 6 կատեգորիայի նկարները
- `topListings[]` — 9 «Թոփ հայտարարություն»
- `regularListings` — «Սովորական հայտարարություններ» (36 քարտ, ստեղծվում է `pool`-ից՝ կրկնելով)
- `bookingBanner.imageUrl` — բանների աջ մասի նկար

`pool`-ում փոխիր կամ ավելացրու հայտարարություններ. `regularListings`-ը ավտոմատ կվերցնի։

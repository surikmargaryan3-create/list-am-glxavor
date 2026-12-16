// Բոլոր ապրանքների տվյալները։
// ՆԿԱՐՆԵՐԻ ՀՂՈՒՄՆԵՐԸ՝ imageUrl դաշտում (դատարկ = ժամանակավոր placeholder)։
// Տեքստերն ու գները ժամանակավոր են, քանի որ սքրինշոթում հստակ չեն կարդացվում։

const makeSection = (section, category, rows) =>
  rows.map(([title, price, location, date, badge], i) => ({
    id: `${section}-${i + 1}`,
    section,
    title,
    price,
    imageUrl: '', // <-- այստեղ դիր նկարի հղումը
    category,
    location,
    date,
    badge: badge || null,
  }))

const city = ['Երևան', 'Գյումրի', 'Վանաձոր', 'Աբովյան', 'Կապան']
const when = ['Այսօր', 'Երեկ', '2 օր առաջ', '3 օր առաջ']
const gen = (section, category, count, baseTitle, basePrice, badges = {}) =>
  makeSection(
    section,
    category,
    Array.from({ length: count }, (_, i) => [
      `${baseTitle} №${i + 1}`,
      basePrice === null ? null : basePrice + ((i * 37) % 11) * (basePrice / 10),
      city[i % city.length],
      when[i % when.length],
      badges[i],
    ]),
  )

export const products = [
  ...gen('featured', 'featured', 4, 'Ապրանքի անվանում', 170000, { 1: 'Թոփ' }),
  ...gen('cars', 'cars', 16, 'Ավտոմեքենա, 2015թ.', 4500000, { 1: 'Թոփ', 5: 'Շտապ', 9: 'Թոփ' }),
  ...gen('realestate', 'realestate', 8, 'Բնակարան, 3 սենյակ', 35000000, { 2: 'Շտապ', 6: 'Թոփ' }),
  ...gen('electronics', 'electronics', 6, 'Սմարթֆոն', 120000, { 1: 'Նոր' }),
  ...gen('home-garden', 'home-garden', 14, 'Կահույք / տնային իր', 45000, { 0: 'Նոր', 4: 'Շտապ', 7: 'Թոփ', 11: 'Նոր' }),
  ...gen('rent', 'rent', 6, 'Վարձով բնակարան', 150000, { 3: 'Թոփ' }),
  ...gen('jobs', 'jobs', 6, 'Թափուր աշխատատեղ', null, { 0: 'Նոր', 2: 'Շտապ' }),
  ...gen('services', 'services', 10, 'Ծառայություն', 20000, { 1: 'Թոփ', 6: 'Նոր' }),
]

/* Adelina Teras — Complete Real Menu Data (Extracted verbatim from official 20-page PDF + IG/Google Maps facts) */
window.ADELINA_DATA = {
  phoneWhatsApp: '994103191211',
  phoneDisplay: '+994 10 319 12 11',
  phoneAlt: '+994 50 391 12 11',

  categories: [
    { id: 'all', az: 'Hamısı', ru: 'Все блюда', en: 'All Dishes' },
    { id: 'soups', az: 'Şorbalar', ru: 'Супы', en: 'Soups' },
    { id: 'salads', az: 'Salatlar', ru: 'Салаты', en: 'Salads' },
    { id: 'pizza', az: 'Pizzalar', ru: 'Пицца', en: 'Pizza' },
    { id: 'pide', az: 'Pide', ru: 'Пиде', en: 'Pide' },
    { id: 'lahmacun', az: 'Lahmacun', ru: 'Лахмаджун', en: 'Lahmacun' },
    { id: 'burgers', az: 'Burger & Dürüm', ru: 'Бургеры и Дюрюм', en: 'Burgers & Wraps' },
    { id: 'kababs', az: 'Kabablar', ru: 'Шашлыки', en: 'Kababs' },
    { id: 'desserts', az: 'Dessertlər', ru: 'Десерты', en: 'Desserts' },
    { id: 'cold', az: 'Sərin İçkilər', ru: 'Холодные напитки', en: 'Cold Drinks' },
    { id: 'hot', az: 'İsti İçkilər', ru: 'Горячие напитки', en: 'Hot Drinks' }
  ],

  /* 53 Visual Dishes with real transparent overhead cutout photos extracted from Adelina's PDF */
  visualDishes: [
    // ŞORBALAR (3)
    {
      id: 'pomidor-sorbasi', cat: 'soups', img: 'assets/dishes/pomidor-sorbasi.webp', popular: true,
      name: { az: 'Pomidor şorbası', ru: 'Томатный суп', en: 'Tomato Soup' },
      ing: {
        az: 'Pomidor, soğan, sarımsaq, yağ, un, süd və ya qaymaq, duz, istiot, şəkər',
        ru: 'Помидоры, лук, чеснок, масло, мука, молоко или сливки, соль, перец',
        en: 'Tomato, onion, garlic, butter, flour, milk or cream, salt, pepper'
      },
      variants: [{ label: '1 porsiya', price: 3.50 }]
    },
    {
      id: 'mercimek-sorbasi', cat: 'soups', img: 'assets/dishes/mercimek-sorbasi.webp', popular: true,
      name: { az: 'Mərcimək şorbası', ru: 'Чечевичный суп', en: 'Lentil Soup' },
      ing: {
        az: 'Mərcimək, soğan, yerkökü, kartof, yağ, duz, istiot, nanə, limon',
        ru: 'Чечевица, лук, морковь, картофель, масло, соль, перец, мята, лимон',
        en: 'Lentils, onion, carrot, potato, oil, salt, pepper, mint, lemon'
      },
      variants: [{ label: '1 porsiya', price: 2.50 }]
    },
    {
      id: 'toyuq-sorbasi', cat: 'soups', img: 'assets/dishes/toyuq-sorbasi.webp',
      name: { az: 'Toyuq şorbası', ru: 'Куриный суп', en: 'Chicken Soup' },
      ing: {
        az: 'Toyuq əti, soğan, yerkökü, kartof, düyü və ya əriştə, duz, istiot, göyərti',
        ru: 'Курица, лук, морковь, картофель, рис или лапша, соль, перец, зелень',
        en: 'Chicken, onion, carrot, potato, rice or noodles, salt, pepper, herbs'
      },
      variants: [{ label: '1 porsiya', price: 3.50 }]
    },

    // SALATLAR (7)
    {
      id: 'paytaxt-salati', cat: 'salads', img: 'assets/dishes/paytaxt-salati.webp',
      name: { az: 'Paytaxt salatı', ru: 'Салат «Пайтахт»', en: 'Paytaxt Salad' },
      ing: {
        az: 'Toyuq filesi, kartof, yerkökü, turşu xiyar, xiyar, yaşıl noxud, yumurta, mayonez, duz',
        ru: 'Куриное филе, картофель, морковь, соленые и свежие огурцы, зеленый горошек, яйцо, майонез',
        en: 'Chicken fillet, potato, carrot, pickles, cucumber, green peas, egg, mayo'
      },
      variants: [{ label: '1 porsiya', price: 3.50 }]
    },
    {
      id: 'toyuq-salati', cat: 'salads', img: 'assets/dishes/toyuq-salati.webp',
      name: { az: 'Toyuq salatı', ru: 'Куриный салат', en: 'Chicken Salad' },
      ing: {
        az: 'Toyuq əti, qarğıdalı, yumurta, rəngli bibər, turşu xiyar, xiyar, mayonez',
        ru: 'Курица, кукуруза, яйцо, болгарский перец, соленый и свежий огурец, майонез',
        en: 'Chicken, sweet corn, egg, bell pepper, pickles, cucumber, mayo'
      },
      variants: [{ label: '1 porsiya', price: 5.00 }]
    },
    {
      id: 'coban-salati', cat: 'salads', img: 'assets/dishes/coban-salati.webp',
      name: { az: 'Çoban salatı', ru: 'Чобан салат', en: 'Shepherd Salad' },
      ing: {
        az: 'Pomidor, xiyar, qırmızı soğan, göyərti, zeytun yağı, duz',
        ru: 'Помидоры, огурцы, красный лук, свежая зелень, оливковое масло, соль',
        en: 'Tomato, cucumber, red onion, fresh herbs, olive oil, salt'
      },
      variants: [{ label: '1 porsiya', price: 4.00 }]
    },
    {
      id: 'mimoza-salati', cat: 'salads', img: 'assets/dishes/mimoza-salati.webp',
      name: { az: 'Mimoza salatı', ru: 'Салат «Мимоза»', en: 'Mimosa Salad' },
      ing: {
        az: 'Toyuq filesi, kartof, yerkökü, yumurta, holland pendiri, mayonez, duz',
        ru: 'Куриное филе, картофель, морковь, яйцо, голландский сыр, майонез, соль',
        en: 'Chicken fillet, potato, carrot, egg, Dutch cheese, mayo, salt'
      },
      variants: [{ label: '1 porsiya', price: 3.50 }]
    },
    {
      id: 'zeytunlu-salat', cat: 'salads', img: 'assets/dishes/zeytunlu-salat.webp',
      name: { az: 'Zeytunlu salat', ru: 'Салат с оливками', en: 'Olive & Walnut Salad' },
      ing: {
        az: 'Zeytun, qoz, narşərab, qırmızı soğan, rəngli bibər, pomidor, göyərti, zeytun yağı',
        ru: 'Оливки, грецкий орех, наршараб, красный лук, перец, помидор, зелень, оливковое масло',
        en: 'Olives, walnut, pomegranate glaze, red onion, bell pepper, tomato, herbs, olive oil'
      },
      variants: [{ label: '1 porsiya', price: 7.00 }]
    },
    {
      id: 'xirtiltili-badimcan', cat: 'salads', img: 'assets/dishes/xirtiltili-badimcan.webp', popular: true,
      name: { az: 'Xırtıltılı badımcan', ru: 'Хрустящие баклажаны', en: 'Crispy Eggplant Salad' },
      ing: {
        az: 'Badımcan, pomidor, küncüt, xüsusi sous',
        ru: 'Хрустящие баклажаны, помидоры, кунжут, фирменный соус',
        en: 'Crispy eggplant, fresh tomato, sesame seeds, signature sauce'
      },
      variants: [{ label: '1 porsiya', price: 8.00 }]
    },
    {
      id: 'sezar-salati', cat: 'salads', img: 'assets/dishes/sezar-salati.webp', popular: true,
      name: { az: 'Sezar salatı toyuq ilə', ru: 'Салат Цезарь с курицей', en: 'Chicken Caesar Salad' },
      ing: {
        az: 'Toyuq filesi, aysberq, sezar sous, parmezan pendiri, çerri pomidor',
        ru: 'Куриное филе, салат айсберг, соус Цезарь, пармезан, томаты черри',
        en: 'Grilled chicken fillet, iceberg lettuce, Caesar dressing, parmesan, cherry tomatoes'
      },
      variants: [{ label: '1 porsiya', price: 9.00 }]
    },

    // PİZZALAR (14)
    {
      id: 'marqarita', cat: 'pizza', img: 'assets/dishes/marqarita.webp',
      name: { az: 'Marqarita', ru: 'Пицца Маргарита', en: 'Margherita Pizza' },
      ing: {
        az: 'Pizza sousu, pomidor, mozarella pendiri',
        ru: 'Томатный соус, помидоры, сыр моцарелла',
        en: 'Pizza sauce, tomato, mozzarella cheese'
      },
      variants: [{ label: '28 sm', price: 6.00 }, { label: '32 sm', price: 7.50 }]
    },
    {
      id: 'sucuklu-pizza', cat: 'pizza', img: 'assets/dishes/sucuklu-pizza.webp',
      name: { az: 'Sucuklu pizza', ru: 'Пицца с суджуком', en: 'Sucuk Pizza' },
      ing: {
        az: 'Pizza sousu, sucuk, mozarella pendiri',
        ru: 'Томатный соус, суджук, сыр моцарелла',
        en: 'Pizza sauce, Turkish sucuk, mozzarella cheese'
      },
      variants: [{ label: '28 sm', price: 8.00 }, { label: '32 sm', price: 10.00 }]
    },
    {
      id: 'miks-pizza', cat: 'pizza', img: 'assets/dishes/miks-pizza.webp', popular: true,
      name: { az: 'Miks pizza', ru: 'Пицца Микс', en: 'Mix Pizza' },
      ing: {
        az: 'Pizza sousu, kolbasa, sosiska, toyuq filesi, göbələk, zeytun, pomidor, bibər, qarğıdalı, mozarella pendiri',
        ru: 'Соус, колбаса, сосиски, куриное филе, грибы, оливки, помидор, перец, кукуруза, моцарелла',
        en: 'Sauce, salami, sausage, chicken fillet, mushrooms, olives, tomato, pepper, corn, mozzarella'
      },
      variants: [{ label: '28 sm', price: 12.00 }, { label: '32 sm', price: 14.00 }]
    },
    {
      id: 'sosisli-pizza', cat: 'pizza', img: 'assets/dishes/sosisli-pizza.webp',
      name: { az: 'Sosisli pizza', ru: 'Пицца с сосисками', en: 'Sausage Pizza' },
      ing: {
        az: 'Mozarella pendiri, yaşıl bibər, sosiska, pomidor, pizza sousu',
        ru: 'Моцарелла, зеленый перец, сосиски, помидоры, пицца соус',
        en: 'Mozzarella, green pepper, sausage, tomato, pizza sauce'
      },
      variants: [{ label: '28 sm', price: 9.00 }, { label: '32 sm', price: 12.00 }]
    },
    {
      id: 'acili-pepperoni', cat: 'pizza', img: 'assets/dishes/acili-pepperoni.webp', popular: true,
      name: { az: 'Acılı pepperoni', ru: 'Острая Пепперони', en: 'Spicy Pepperoni' },
      ing: {
        az: 'Pizza sousu, sucuk (pepperoni), mozarella pendiri, acı bibər, jalapeno',
        ru: 'Соус, пепперони (суджук), моцарелла, острый перец, халапеньо',
        en: 'Pizza sauce, pepperoni sucuk, mozzarella, chili pepper, jalapeno'
      },
      variants: [{ label: '28 sm', price: 10.00 }, { label: '32 sm', price: 12.00 }]
    },
    {
      id: 'gobelekli-pizza', cat: 'pizza', img: 'assets/dishes/gobelekli-pizza.webp',
      name: { az: 'Göbələkli pizza', ru: 'Грибная пицца', en: 'Mushroom Pizza' },
      ing: {
        az: 'Pizza sousu, göbələk, mozarella pendiri, yaşıl bibər, pomidor',
        ru: 'Пицца соус, шампиньоны, моцарелла, зеленый перец, помидор',
        en: 'Pizza sauce, mushrooms, mozzarella, green pepper, tomato'
      },
      variants: [{ label: '28 sm', price: 8.00 }, { label: '32 sm', price: 10.00 }]
    },
    {
      id: 'toyuqlu-pizza', cat: 'pizza', img: 'assets/dishes/toyuqlu-pizza.webp',
      name: { az: 'Toyuqlu pizza', ru: 'Куриная пицца', en: 'Chicken Pizza' },
      ing: {
        az: 'Pizza sousu, toyuq filesi, mozarella pendiri, pomidor, bibər',
        ru: 'Пицца соус, куриное филе, моцарелла, помидор, перец',
        en: 'Pizza sauce, chicken fillet, mozzarella, tomato, bell pepper'
      },
      variants: [{ label: '28 sm', price: 9.00 }, { label: '32 sm', price: 12.00 }]
    },
    {
      id: 'bbq-toyuq-pizza', cat: 'pizza', img: 'assets/dishes/bbq-toyuq-pizza.webp',
      name: { az: 'BBQ toyuq pizza', ru: 'Пицца BBQ с курицей', en: 'BBQ Chicken Pizza' },
      ing: {
        az: 'Pizza sousu, toyuq filesi, bibər, göbələk, mozarella pendiri, BBQ sousu',
        ru: 'Соус, куриное филе, перец, грибы, моцарелла, соус BBQ',
        en: 'Pizza sauce, chicken fillet, pepper, mushrooms, mozzarella, BBQ sauce'
      },
      variants: [{ label: '28 sm', price: 10.00 }, { label: '32 sm', price: 13.00 }]
    },
    {
      id: 'vegan-pizza', cat: 'pizza', img: 'assets/dishes/vegan-pizza.webp',
      name: { az: 'Vegan pizza', ru: 'Овощная пицца', en: 'Veggie Pizza' },
      ing: {
        az: 'Pizza sousu, rəngli bibər, zeytun, pomidor, qarğıdalı, mozarella pendiri, göbələk',
        ru: 'Соус, болгарский перец, оливки, помидоры, кукуруза, моцарелла, грибы',
        en: 'Sauce, bell pepper, olives, tomato, corn, mozzarella, mushrooms'
      },
      variants: [{ label: '28 sm', price: 10.00 }, { label: '32 sm', price: 11.50 }]
    },
    {
      id: '4-fesil-pizza', cat: 'pizza', img: 'assets/dishes/4-fesil-pizza.webp',
      name: { az: '4 fəsil pizza', ru: 'Пицца 4 сезона', en: 'Four Seasons Pizza' },
      ing: {
        az: 'Pizza sousu, labne qaymağı, parmezan pendiri, mozarella pendiri, çedar pendiri',
        ru: 'Соус, сливочный лабне, пармезан, моцарелла, чеддер',
        en: 'Pizza sauce, labneh cream, parmesan, mozzarella, cheddar cheese'
      },
      variants: [{ label: '32 sm', price: 12.00 }]
    },
    {
      id: 'etli-pizza', cat: 'pizza', img: 'assets/dishes/etli-pizza.webp',
      name: { az: 'Ətli pizza', ru: 'Мясная пицца', en: 'Beef Pizza' },
      ing: {
        az: 'Pizza sousu, dana əti, zeytun, bibər, mozarella pendiri',
        ru: 'Пицца соус, говядина, оливки, перец, сыр моцарелла',
        en: 'Pizza sauce, tender beef, olives, bell pepper, mozzarella'
      },
      variants: [{ label: '32 sm', price: 16.00 }]
    },
    {
      id: 'sezar-pizza', cat: 'pizza', img: 'assets/dishes/sezar-pizza.webp',
      name: { az: 'Sezar pizza', ru: 'Пицца Цезарь', en: 'Caesar Pizza' },
      ing: {
        az: 'Pizza sousu, toyuq filesi, aysberq, sezar sousu, parmezan pendiri, çerri pomidor',
        ru: 'Соус, куриное филе, айсберг, соус Цезарь, пармезан, томаты черри',
        en: 'Sauce, chicken fillet, iceberg lettuce, Caesar sauce, parmesan, cherry tomato'
      },
      variants: [{ label: '32 sm', price: 16.00 }]
    },
    {
      id: 'meksikano', cat: 'pizza', img: 'assets/dishes/meksikano.webp', popular: true,
      name: { az: 'Meksikano', ru: 'Пицца Мексикано', en: 'Mexicano Pizza' },
      ing: {
        az: 'Pizza sousu, acı sous, lobya, qarğıdalı, jalapeno, bibər, mal əti qiyməsi, mozarella pendiri',
        ru: 'Соус, острый соус, фасоль, кукуруза, халапеньо, перец, говяжий фарш, моцарелла',
        en: 'Sauce, chili glaze, beans, corn, jalapeno, pepper, minced beef, mozzarella'
      },
      variants: [{ label: '32 sm', price: 18.00 }]
    },
    {
      id: 'suluquni-pizza', cat: 'pizza', img: 'assets/dishes/suluquni-pizza.webp',
      name: { az: 'Suluquni pizza', ru: 'Пицца с сулугуни', en: 'Suluguni Pizza' },
      ing: {
        az: 'Pizza sousu, pomidor, suluquni pendiri',
        ru: 'Пицца соус, свежие помидоры, сыр сулугуни',
        en: 'Pizza sauce, fresh tomato, suluguni cheese'
      },
      variants: [{ label: '32 sm', price: 10.00 }]
    },

    // PİDE (8)
    {
      id: 'pendirli-pide', cat: 'pide', img: 'assets/dishes/pendirli-pide.webp',
      name: { az: 'Pendirli pide', ru: 'Пиде с сыром', en: 'Cheese Pide' },
      ing: { az: 'Mozarella pendiri', ru: 'Сыр моцарелла', en: 'Melted mozzarella cheese' },
      variants: [{ label: 'Sobadan', price: 5.00 }]
    },
    {
      id: 'sucuklu-pide', cat: 'pide', img: 'assets/dishes/sucuklu-pide.webp',
      name: { az: 'Sucuklu pide', ru: 'Пиде с суджуком', en: 'Sucuk Pide' },
      ing: { az: 'Sucuk, mozarella pendiri', ru: 'Суджук, сыр моцарелла', en: 'Turkish sucuk, mozzarella' },
      variants: [{ label: 'Sobadan', price: 7.00 }]
    },
    {
      id: 'qiymeli-pide', cat: 'pide', img: 'assets/dishes/qiymeli-pide.webp',
      name: { az: 'Qiyməli pide', ru: 'Пиде с фаршем', en: 'Minced Meat Pide' },
      ing: { az: 'Xəmir, qiymə, soğan, pomidor, bibər', ru: 'Тесто, фарш, лук, помидор, перец', en: 'Dough, minced beef, onion, tomato, pepper' },
      variants: [{ label: 'Sobadan', price: 7.00 }]
    },
    {
      id: 'suluquni-pide', cat: 'pide', img: 'assets/dishes/suluquni-pide.webp',
      name: { az: 'Suluquni pide', ru: 'Пиде с сулугуни', en: 'Suluguni Pide' },
      ing: { az: 'Suluquni pendiri', ru: 'Сыр сулугуни', en: 'Suluguni cheese' },
      variants: [{ label: 'Sobadan', price: 6.00 }]
    },
    {
      id: 'etli-pide', cat: 'pide', img: 'assets/dishes/etli-pide.webp',
      name: { az: 'Ətli pide', ru: 'Мясное пиде', en: 'Diced Beef Pide' },
      ing: { az: 'Xəmir, mal əti, soğan, pomidor, bibər', ru: 'Тесто, говядина, лук, помидоры, перец', en: 'Dough, diced beef, onion, tomato, pepper' },
      variants: [{ label: 'Sobadan', price: 8.00 }]
    },
    {
      id: 'pendirli-etli-pide', cat: 'pide', img: 'assets/dishes/pendirli-etli-pide.webp',
      name: { az: 'Pendirli ətli pide', ru: 'Пиде с мясом и сыром', en: 'Beef & Cheese Pide' },
      ing: { az: 'Mozarella pendiri, dana əti', ru: 'Сыр моцарелла, говядина', en: 'Mozzarella cheese, tender beef' },
      variants: [{ label: 'Sobadan', price: 8.50 }]
    },
    {
      id: 'qarisiq-pide', cat: 'pide', img: 'assets/dishes/qarisiq-pide.webp', popular: true,
      name: { az: 'Qarışıq pide', ru: 'Пиде Ассорти', en: 'Mixed Chef Pide' },
      ing: { az: 'Mozarella pendiri, qiymə, quşbaşı dana əti, sucuk', ru: 'Моцарелла, фарш, кусочки говядины, суджук', en: 'Mozzarella, minced meat, diced beef, sucuk' },
      variants: [{ label: 'Sobadan', price: 9.50 }]
    },
    {
      id: 'toyuqlu-pide', cat: 'pide', img: 'assets/dishes/toyuqlu-pide.webp',
      name: { az: 'Toyuqlu pide', ru: 'Куриное пиде', en: 'Chicken Pide' },
      ing: { az: 'Mozarella pendiri, toyuq filesi', ru: 'Сыр моцарелла, куриное филе', en: 'Mozzarella cheese, chicken fillet' },
      variants: [{ label: 'Sobadan', price: 7.00 }]
    },

    // LAHMACUN (3)
    {
      id: 'sade-lahmacun', cat: 'lahmacun', img: 'assets/dishes/sade-lahmacun.webp', popular: true,
      name: { az: 'Sadə lahmacun', ru: 'Классический лахмаджун', en: 'Classic Lahmacun' },
      ing: { az: 'Qiymə, ədviyyatlar', ru: 'Мясной фарш, ароматные специи', en: 'Spiced minced meat on crisp flatbread' },
      variants: [{ label: '1 ədəd', price: 2.50 }]
    },
    {
      id: 'pendirli-lahmacun', cat: 'lahmacun', img: 'assets/dishes/pendirli-lahmacun.webp',
      name: { az: 'Pendirli lahmacun', ru: 'Лахмаджун с сыром', en: 'Cheese Lahmacun' },
      ing: { az: 'Qiymə, mozarella pendiri', ru: 'Фарш, сыр моцарелла', en: 'Minced meat, mozzarella cheese' },
      variants: [{ label: '1 ədəd', price: 2.80 }]
    },
    {
      id: 'qarisiq-lahmacun', cat: 'lahmacun', img: 'assets/dishes/qarisiq-lahmacun.webp',
      name: { az: 'Qarışıq lahmacun', ru: 'Лахмаджун с орехом и сыром', en: 'Special Walnut & Cheese Lahmacun' },
      ing: { az: 'Qiymə, pendir, qoz', ru: 'Фарш, сыр, грецкий орех', en: 'Minced meat, cheese, walnut' },
      variants: [{ label: '1 ədəd', price: 3.50 }]
    },

    // BURGER VƏ SENDVİÇLƏR (10)
    {
      id: 'toyuq-burger', cat: 'burgers', img: 'assets/dishes/toyuq-burger.webp',
      name: { az: 'Toyuq burger', ru: 'Чикен бургер с фри', en: 'Chicken Burger & Fries' },
      ing: { az: 'Fri və souslar ilə servis olunur', ru: 'Подается с картофелем фри и соусами', en: 'Served with crispy fries and sauces' },
      variants: [{ label: 'Fri ilə', price: 9.50 }]
    },
    {
      id: 'beef-burger', cat: 'burgers', img: 'assets/dishes/beef-burger.webp', popular: true,
      name: { az: 'Beef burger', ru: 'Биф бургер с фри', en: 'Beef Burger & Fries' },
      ing: { az: 'Fri və souslar ilə servis olunur', ru: 'Подается с картофелем фри и соусами', en: 'Served with crispy fries and sauces' },
      variants: [{ label: 'Fri ilə', price: 11.00 }]
    },
    {
      id: 'cheese-burger', cat: 'burgers', img: 'assets/dishes/cheese-burger.webp',
      name: { az: 'Cheese burger', ru: 'Чизбургер с фри', en: 'Cheeseburger & Fries' },
      ing: { az: 'Fri və souslar ilə servis olunur', ru: 'Подается с картофелем фри и соусами', en: 'Served with crispy fries and sauces' },
      variants: [{ label: 'Fri ilə', price: 12.00 }]
    },
    {
      id: 'toyuq-durum', cat: 'burgers', img: 'assets/dishes/toyuq-durum.webp',
      name: { az: 'Toyuq dürüm', ru: 'Куриный дюрюм', en: 'Chicken Wrap' },
      ing: { az: 'İsti lavaşda toyuq, tərəvəz və sous', ru: 'Курица в лаваше с овощами и соусом', en: 'Warm lavash wrap with chicken & sauces' },
      variants: [{ label: '1 porsiya', price: 4.00 }]
    },
    {
      id: 'lule-durum', cat: 'burgers', img: 'assets/dishes/lule-durum.webp',
      name: { az: 'Lülə dürüm', ru: 'Люля дюрюм', en: 'Lule Kabab Wrap' },
      ing: { az: 'Manqal lüləsi lavaşda, manqal tərəvəzi ilə', ru: 'Люля-кебаб в лаваше с овощами на углях', en: 'Chargrilled lule kabab wrap with grilled veggies' },
      variants: [{ label: '1 porsiya', price: 5.00 }]
    },
    {
      id: 'sezar-roll', cat: 'burgers', img: 'assets/dishes/sezar-roll.webp',
      name: { az: 'Sezar roll', ru: 'Цезарь ролл', en: 'Caesar Roll' },
      ing: { az: 'Toyuq, sezar sousu və kartof fri ilə', ru: 'С курицей, соусом Цезарь и фри', en: 'Chicken Caesar wrap served with fries' },
      variants: [{ label: 'Fri ilə', price: 7.00 }]
    },
    {
      id: 'saurma-fri', cat: 'burgers', img: 'assets/dishes/saurma-fri.webp',
      name: { az: 'Şaurma fri ilə', ru: 'Шаурма с фри', en: 'Shawarma & Fries' },
      ing: { az: 'Kartof fri və ikili sous ilə servis', ru: 'Подается с картофелем фри и соусами', en: 'Served with fries and duo sauces' },
      variants: [{ label: 'Fri ilə', price: 8.00 }]
    },
    {
      id: 'toyuq-nagets', cat: 'burgers', img: 'assets/dishes/toyuq-nagets.webp',
      name: { az: 'Toyuq nagets', ru: 'Куриные наггетсы', en: 'Chicken Nuggets' },
      ing: { az: 'Xırtıltılı toyuq nagets, ketçup və mayonez', ru: 'Хрустящие наггетсы с кетчупом и соусом', en: 'Crispy nuggets with ketchup and dip' },
      variants: [{ label: '1 porsiya', price: 4.00 }]
    },
    {
      id: 'kartof-fri', cat: 'burgers', img: 'assets/dishes/kartof-fri.webp',
      name: { az: 'Kartof fri', ru: 'Картофель фри', en: 'French Fries' },
      ing: { az: 'Qızılı kartof fri, ketçup və mayonez', ru: 'Золотистый картофель фри с соусами', en: 'Golden fries with ketchup & dip' },
      variants: [{ label: '1 porsiya', price: 2.50 }]
    },
    {
      id: 'pendir-cubuqlari', cat: 'burgers', img: 'assets/dishes/pendir-cubuqlari.webp',
      name: { az: 'Pendir çubuqları', ru: 'Сырные палочки', en: 'Mozzarella Sticks' },
      ing: { az: 'Xırtıltılı pendir çubuqları, ikili sous', ru: 'Хрустящие сырные палочки с соусами', en: 'Crispy cheese sticks with two dips' },
      variants: [{ label: '1 porsiya', price: 5.00 }]
    },

    // KABABLAR (8)
    {
      id: 'toyuq-kababi', cat: 'kababs', img: 'assets/dishes/toyuq-kababi.webp',
      name: { az: 'Toyuq kababı', ru: 'Шашлык из курицы', en: 'Chicken Shashlik' },
      ing: { az: 'Manqalda bişmiş toyuq kababı, sumaxlı soğan, lavaş', ru: 'Куриный шашлык на углях, лук с сумахом, лаваш', en: 'Chargrilled chicken skewers, sumac onion, lavash' },
      variants: [{ label: '1 şiş', price: 3.50 }]
    },
    {
      id: 'toyuq-lule', cat: 'kababs', img: 'assets/dishes/toyuq-lule.webp',
      name: { az: 'Toyuq lülə', ru: 'Куриный люля-кебаб', en: 'Chicken Lule Kabab' },
      ing: { az: 'Manqal toyuq lüləsi, sumaxlı soğan, lavaş', ru: 'Нежный куриный люля-кебаб, лук с сумахом', en: 'Minced chicken lule kabab, sumac onion, lavash' },
      variants: [{ label: '1 şiş', price: 4.00 }]
    },
    {
      id: 'tike-kabab', cat: 'kababs', img: 'assets/dishes/tike-kabab.webp', popular: true,
      name: { az: 'Tikə kabab', ru: 'Тике кебаб', en: 'Lamb Tike Kabab' },
      ing: { az: 'Manqal tikə kababı, közlənmiş tərəvəz, sumaxlı soğan, lavaş', ru: 'Сочный шашлык тике, овощи на углях, лук с сумахом, лаваш', en: 'Chargrilled lamb tike, roasted tomato & chili, sumac onion' },
      variants: [{ label: '1 şiş', price: 7.00 }]
    },
    {
      id: 'lule-kabab', cat: 'kababs', img: 'assets/dishes/lule-kabab.webp', popular: true,
      name: { az: 'Lülə kabab', ru: 'Люля-кебаб', en: 'Lamb Lule Kabab' },
      ing: { az: 'Ənənəvi lülə kabab, közlənmiş bibər və pomidor, lavaş', ru: 'Классический люля-кебаб на мангале с овощами и лавашом', en: 'Traditional minced lamb lule kabab with chargrilled veggies' },
      variants: [{ label: '1 şiş', price: 6.00 }]
    },
    {
      id: 'quzu-qabirga', cat: 'kababs', img: 'assets/dishes/quzu-qabirga.webp', popular: true,
      name: { az: 'Quzu qabırğa', ru: 'Бараньи ребрышки', en: 'Lamb Ribs Kabab' },
      ing: { az: 'Seçilmiş quzu qabırğası manqalda, sumaxlı soğan, sous', ru: 'Отборные бараньи ребрышки на углях, лук с сумахом', en: 'Chargrilled lamb chops, sumac onion, red sauce' },
      variants: [{ label: '1 porsiya', price: 9.00 }]
    },
    {
      id: 'quzu-icalat', cat: 'kababs', img: 'assets/dishes/quzu-icalat.webp',
      name: { az: 'Quzu içalat', ru: 'Шашлык из потрошков', en: 'Lamb Offal Kabab' },
      ing: { az: 'Manqalda quzu içalat, közlənmiş pomidor, soğan', ru: 'Бараньи потрошки на углях, печеный помидор, лук', en: 'Chargrilled lamb liver & heart, roasted tomato, onion' },
      variants: [{ label: '1 şiş', price: 5.50 }]
    },
    {
      id: 'terevez-kababi', cat: 'kababs', img: 'assets/dishes/terevez-kababi.webp',
      name: { az: 'Tərəvəz kababı', ru: 'Овощной шашлык', en: 'Grilled Vegetables' },
      ing: { az: 'Közlənmiş badımcan, pomidor və acı bibər', ru: 'Баклажан, помидор и острый перец на углях', en: 'Chargrilled eggplant, tomato, and green chili' },
      variants: [{ label: '1 porsiya', price: 3.00 }]
    },
    {
      id: 'kartof-kulleme', cat: 'kababs', img: 'assets/dishes/kartof-kulleme.webp',
      name: { az: 'Kartof külləmə', ru: 'Картофель на углях', en: 'Chargrilled Potato' },
      ing: { az: 'Közlənmiş bütöv kartof külləmə', ru: 'Печеный картофель на углях', en: 'Whole flame-roasted potatoes' },
      variants: [{ label: '1 porsiya', price: 3.00 }]
    }
  ],

  /* Pages 17-19 Illustrated Board Categories (30 items) */
  boards: [
    {
      id: 'desserts',
      banner: 'assets/banner-dessert.webp',
      title: { az: 'Dessertlər', ru: 'Десерты', en: 'Desserts' },
      subtitle: { az: 'Çay və qəhvə süfrəsi üçün', ru: 'К чаю и кофе', en: 'Sweet finishes for tea & coffee' },
      items: [
        { id: 'balli-tort', name: { az: 'Ballı tort', ru: 'Медовик', en: 'Honey Cake' }, variants: [{ label: '1 dilim', price: 5.00 }] },
        { id: 'napoleon', name: { az: 'Napoleon', ru: 'Наполеон', en: 'Napoleon Cake' }, variants: [{ label: '1 dilim', price: 7.00 }] },
        { id: 'cizkeyk', name: { az: 'Çizkeyk', ru: 'Чизкейк', en: 'Cheesecake' }, variants: [{ label: '1 dilim', price: 5.00 }] },
        { id: 'tiramisu', name: { az: 'Tiramisu', ru: 'Тирамису', en: 'Tiramisu' }, variants: [{ label: '1 dilim', price: 5.00 }] },
        { id: 'havuc-dilim', name: { az: 'Havuç dilim', ru: 'Пахлава Хавуч дилим', en: 'Havuc Dilim Baklava' }, variants: [{ label: '1 porsiya', price: 4.00 }] },
        { id: 'kunefe', name: { az: 'Künəfə', ru: 'Кюнефе', en: 'Hot Kunefe' }, variants: [{ label: 'İsti servis', price: 8.00 }] }
      ]
    },
    {
      id: 'cold',
      banner: 'assets/banner-cold.webp',
      title: { az: 'Sərin İçkilər', ru: 'Холодные напитки', en: 'Cold Drinks' },
      subtitle: { az: 'Təzə sıxılmış freşlər və içkilər', ru: 'Свежевыжатые фреши и напитки', en: 'Fresh juices & chilled refreshments' },
      items: [
        { id: 'cola', name: { az: 'Cola', ru: 'Кола', en: 'Coca-Cola' }, variants: [{ label: '0.3 L', price: 1.00 }, { label: '0.5 L', price: 1.50 }, { label: '1 L', price: 2.50 }] },
        { id: 'fanta', name: { az: 'Fanta', ru: 'Фанта', en: 'Fanta' }, variants: [{ label: '0.3 L', price: 1.00 }, { label: '0.5 L', price: 1.50 }, { label: '1 L', price: 2.50 }] },
        { id: 'sprite', name: { az: 'Sprite', ru: 'Спрайт', en: 'Sprite' }, variants: [{ label: '0.3 L', price: 1.00 }, { label: '0.5 L', price: 1.50 }, { label: '1 L', price: 2.50 }] },
        { id: 'meyve-suyu', name: { az: 'Meyvə suyu', ru: 'Фруктовый сок', en: 'Fruit Juice' }, variants: [{ label: '0.2 L', price: 1.50 }, { label: '1 L', price: 3.50 }] },
        { id: 'banka', name: { az: 'Cola / Fanta / Sprite (banka)', ru: 'Cola / Fanta / Sprite (банка)', en: 'Cola / Fanta / Sprite (Can)' }, variants: [{ label: '0.33 L', price: 2.50 }] },
        { id: 'kompot', name: { az: 'Kompot', ru: 'Компот', en: 'Homemade Kompot' }, variants: [{ label: '1 L', price: 3.50 }] },
        { id: 'ayran', name: { az: 'Ayran', ru: 'Айран', en: 'Ayran' }, variants: [{ label: '0.2 L', price: 1.00 }, { label: '1 L', price: 3.00 }] },
        { id: 'fuse-tea', name: { az: 'Fuse Tea', ru: 'Fuse Tea', en: 'Fuse Tea' }, variants: [{ label: '1 ədəd', price: 2.50 }] },
        { id: 'limonad', name: { az: 'Limonad', ru: 'Лимонад', en: 'Lemonade' }, variants: [{ label: '1 ədəd', price: 2.00 }] },
        { id: 'sirab', name: { az: 'Sirab (qazlı / qazsız)', ru: 'Сираб (газ / без газа)', en: 'Sirab Water (Still / Sparkling)' }, variants: [{ label: '0.5 L', price: 2.00 }] },
        { id: 'meyve-siresi', name: { az: 'Meyvə şirəsi', ru: 'Натуральный сок', en: 'Natural Fruit Nectar' }, variants: [{ label: '0.2 L', price: 2.00 }, { label: '1 L', price: 4.00 }] },
        { id: 'portagal-fres', name: { az: 'Portağal freş', ru: 'Апельсиновый фреш', en: 'Fresh Orange Juice' }, variants: [{ label: 'Təzə', price: 5.00 }] },
        { id: 'qreypfrut-fres', name: { az: 'Qreypfrut freş', ru: 'Грейпфрутовый фреш', en: 'Fresh Grapefruit Juice' }, variants: [{ label: 'Təzə', price: 5.00 }] },
        { id: 'alma-fres', name: { az: 'Alma freş', ru: 'Яблочный фреш', en: 'Fresh Apple Juice' }, variants: [{ label: 'Təzə', price: 4.00 }] },
        { id: 'alma-kok-fres', name: { az: 'Alma / kök freş', ru: 'Яблоко / морковь фреш', en: 'Apple & Carrot Fresh' }, variants: [{ label: 'Təzə', price: 4.00 }] }
      ]
    },
    {
      id: 'hot',
      banner: 'assets/banner-hot.webp',
      title: { az: 'İsti İçkilər', ru: 'Горячие напитки', en: 'Hot Drinks' },
      subtitle: { az: 'Samovar ətirli çaylar və qəhvə', ru: 'Ароматный чай и свежесваренный кофе', en: 'Aromatic teas & freshly brewed coffee' },
      items: [
        { id: 'qara-cay', name: { az: 'Qara çay', ru: 'Черный чай', en: 'Black Tea' }, variants: [{ label: 'Çaynik', price: 4.00 }] },
        { id: 'yasil-cay', name: { az: 'Yaşıl çay', ru: 'Зеленый чай', en: 'Green Tea' }, variants: [{ label: 'Çaynik', price: 5.00 }] },
        { id: 'meyveli-cay', name: { az: 'Meyvəli çay', ru: 'Фруктовый чай', en: 'Fruit Tea' }, variants: [{ label: 'Çaynik', price: 6.00 }] },
        { id: 'turk-qehvesi', name: { az: 'Türk qəhvəsi', ru: 'Кофе по-турецки', en: 'Turkish Coffee' }, variants: [{ label: '1 fincan', price: 3.50 }] },
        { id: 'espresso', name: { az: 'Espresso', ru: 'Эспрессо', en: 'Espresso' }, variants: [{ label: 'Single', price: 2.50 }, { label: 'Double', price: 3.00 }] },
        { id: 'americano', name: { az: 'Americano', ru: 'Американо', en: 'Americano' }, variants: [{ label: '1 fincan', price: 3.50 }] },
        { id: 'cappuccino', name: { az: 'Cappuccino', ru: 'Капучино', en: 'Cappuccino' }, variants: [{ label: '1 fincan', price: 4.50 }] },
        { id: 'latte', name: { az: 'Latte', ru: 'Латте', en: 'Cafe Latte' }, variants: [{ label: '1 fincan', price: 5.00 }] },
        { id: 'isti-sokolad', name: { az: 'İsti şokolad', ru: 'Горячий шоколад', en: 'Hot Chocolate' }, variants: [{ label: '1 fincan', price: 4.00 }] }
      ]
    }
  ],

  /* Verified Special Sets & Events from @adelina_terrace_baku Instagram */
  sets: [
    {
      id: 'seher-seti',
      badge: { az: '2 NƏFƏRLİK', ru: 'НА 2 ПЕРСОНЫ', en: 'FOR 2 GUESTS' },
      price: '24 ₼',
      title: { az: 'Səhər yeməyi seti', ru: 'Сет на завтрак', en: 'Morning Breakfast Set' },
      desc: {
        az: 'Səhər 09:30-dan etibarən isti çay, zəngin kənd səhər yeməyi və sakit teras atmosferi.',
        ru: 'Богатый завтрак с ароматным чаем и спокойной атмосферой террасы с 09:30 утра.',
        en: 'Generous Azerbaijani breakfast spread with hot tea on our calm terrace from 09:30.'
      },
      note: 'Səhər yeməyi seti (2 nəfərlik — 24 AZN)'
    },
    {
      id: 'baliq-seti',
      badge: { az: '2 NƏFƏRLİK', ru: 'НА 2 ПЕРСОНЫ', en: 'FOR 2 GUESTS' },
      price: '39 ₼',
      title: { az: 'Balıq süfrəsi seti', ru: 'Рыбный сет', en: 'Seafood & Fish Set' },
      desc: {
        az: 'İki nəfərlik bol balıq süfrəsi — ailəvi axşam yeməyi üçün hazır təklif.',
        ru: 'Щедрый рыбный сет на двоих — отличный выбор для уютного семейного ужина.',
        en: 'Abundant fish feast for two — curated for relaxed family evening dining.'
      },
      note: 'Balıq seti (2 nəfərlik — 39 AZN)'
    },
    {
      id: 'xengel-seti',
      badge: { az: '4 NƏFƏRLİK', ru: 'НА 4 ПЕРСОНЫ', en: 'FOR 4 GUESTS' },
      price: { az: 'WhatsApp-da soruş', ru: 'Уточнить в WhatsApp', en: 'Ask on WhatsApp' },
      title: { az: 'Xəngəl seti', ru: 'Сет хингала', en: 'Traditional Xəngəl Set' },
      desc: {
        az: '4 nəfərlik doyumlu xəngəl süfrəsi — dostları bir masa ətrafında toplayan klassika.',
        ru: 'Сытный сет хингала на компанию из 4 человек — согревающая классика.',
        en: 'Hearty 4-person xəngəl feast made for gathering family and friends.'
      },
      note: 'Xəngəl seti (4 nəfərlik — qiymət dəqiqləşdiriləcək)'
    },
    {
      id: 'seki-pitisi',
      badge: { az: 'ƏNƏNƏVİ DAD', ru: 'ТРАДИЦИЯ', en: 'SIGNATURE DISH' },
      price: { az: 'WhatsApp-da soruş', ru: 'Уточнить в WhatsApp', en: 'Ask on WhatsApp' },
      title: { az: 'Əsl Şəki pitisi', ru: 'Настоящее шекинское пити', en: 'Authentic Shaki Piti' },
      desc: {
        az: '“Şəkinin ləzzətini Məmmədliyə gətirdik” — saxsı qabda yavaş bişmiş ənənəvi piti.',
        ru: '«Вкус Шеки в Мамедли» — традиционное пити в глиняном горшочке.',
        en: 'Slow-cooked traditional Shaki piti served in authentic clay pots.'
      },
      note: 'Şəki pitisi (mövcudluq və qiymət dəqiqləşdiriləcək)'
    },
    {
      id: 'banket-adgunu',
      badge: { az: '15% ENDİRİM', ru: 'СКИДКА 15%', en: '15% OFF BIRTHDAY' },
      price: { az: 'Banket & Canlı musiqi', ru: 'Банкет и живая музыка', en: 'Banquets & Live Music' },
      title: { az: 'Ad günü, Nişan & Xına', ru: 'Дни рождения и банкеты', en: 'Birthdays & Celebrations' },
      desc: {
        az: 'Ad gününüzə özəl 15% endirim, canlı musiqi proqramı və fərdi banket menyusu.',
        ru: 'Скидка 15% именинникам, вечера живой музыки и индивидуальное банкетное меню.',
        en: '15% birthday discount, live music evenings, and custom banquet tables.'
      },
      note: 'Banket / Ad günü rezervasiyası (15% endirim)'
    }
  ],

  /* 5 Verbatim Host-Verified Google Maps Reviews (Checked 2026-12-07) */
  reviews: [
    {
      author: 'Sultan Ali',
      meta: { az: '3 həftə əvvəl · Google Maps', ru: '3 недели назад · Google Maps', en: '3 weeks ago · Google Maps' },
      stars: 5,
      text: 'Unbelievably cozy and comfortable right from the entrance, the staff was very welcoming and kind, specially the Manager (Mr.Sameuyr) speaks good english, suggests really well with the food. The quality and taste of food were amazing! A good terrace environment with pleasant but not loud music.'
    },
    {
      author: 'Tiina Kalmus',
      meta: { az: '1 ay əvvəl · Yerli Bələdçi', ru: '1 месяц назад · Местный эксперт', en: '1 month ago · Local Guide' },
      stars: 5,
      text: 'We were welcomed at the door by very friendly staff. The food was prepared quickly and was delicious. A very beautiful and clean place. I definitely recommend it!'
    },
    {
      author: 'Nozee',
      meta: { az: '3 ay əvvəl · Yerli Bələdçi', ru: '3 месяца назад · Местный эксперт', en: '3 months ago · Local Guide' },
      stars: 5,
      text: 'Очень уютно! Цены супер адекватные, вкусно и ненавязчиво. Взяли 2 лахмаджуна, куриный кабаб, нагатсы и компотик вишневый. Заплатили 17 манат.'
    },
    {
      author: 'Maurice R',
      meta: { az: '2 ay əvvəl · Yerli Bələdçi', ru: '2 месяца назад · Местный эксперт', en: '2 months ago · Local Guide' },
      stars: 5,
      text: 'Sfeervol restaurant op de eerste (entree aan de rechter kant van het gebouw). Vriendelijk personeel die ook Engels kan en het eten smaakt ook heerlijk.'
    },
    {
      author: 'Elman Celilzade',
      meta: { az: '6 ay əvvəl · Google Maps', ru: '6 месяцев назад · Google Maps', en: '6 months ago · Google Maps' },
      stars: 5,
      text: 'Herşeyi beyendik 5 nefer gelmisdik qiymetler ortalamadir pis deyil sipariş verdiyimiz yemeklerin dadi yaxsi idi beyendik isti idi hemde. Yer cox sessiz cox gözel yer idi.'
    }
  ],

  i18n: {
    az: {
      nav_menu: 'Canlı Menyu', nav_sets: 'Setlər & Tədbirlər', nav_reviews: 'Rəylər', nav_reserve: 'Rezervasiya', nav_visit: 'Ünvan',
      nav_cta: 'Masa ayır', cart_btn: 'Sifariş',
      hero_rating_meta: 'Google Maps · 10 rəy',
      hero_h1_1: 'Ailəvi süfrənin', hero_h1_2: 'canlı ləzzət xəritəsi',
      hero_lead: '20 səhifəlik PDF menyunu vərəqləməyə son. Adelina Teras-ın bütün 83 təamını real boşqablarda görün, istənilən yeməyə toxunub yaxın planda yoxlayın və bir kliklə WhatsApp-dan masa və ya sifariş ayırın.',
      hero_cta_menu: 'Canlı Menyuya Bax', hero_cta_reserve: 'Masa Rezerv Et',
      fact_dishes: 'Real menyu təamı', fact_hours: 'Hər gün açıq', fact_price: 'Orta hesab · 1 nəfər',
      hero_plate_hint: 'İstənilən boşqaba toxun — yaxın planda bax',
      menu_eyebrow: 'PDF-DƏN CANLI TƏCRÜBƏYƏ', menu_title: 'Boşqaba toxunun, yaxından baxın',
      menu_sub: 'Bütün qiymətlər və təamlar Adelina Teras-ın rəsmi menyusundan götürülüb. İstənilən yeməyin üzərinə vurun — boşqab animasiya ilə ön plana gəlsin, tərkibinə və 1.75× yaxın planına baxın.',
      menu_pdf_note: 'Rəsmi PDF qiymətləri',
      search_ph: 'Yemək və ya tərkib axtar (məs. kabab, sezar, mozarella)...',
      menu_empty: 'Bu axtarışa uyğun yemək tapılmadı.', menu_reset: 'Bütün menyunu göstər',
      dish_zoom: 'Yaxından bax', dish_add: 'Əlavə et', dish_from: 'başlayaraq',
      sets_eyebrow: 'SÜFRƏ SETLƏRİ & TƏDBİRLƏR', sets_title: 'Ailə və dostlar üçün hazır süfrələr',
      sets_sub: 'Adelina Teras-ın Instagram səhifəsində paylaşdığı real setlər, canlı musiqi gecələri və ad günü, nişan, xına banketləri.',
      set_cta: 'Bu seti seç →',
      rev_eyebrow: 'QONAQLARIN SƏSİ · GOOGLE MAPS', rev_title: '5.0 ulduzlu ailəvi qonaqpərvərlik', rev_meta: '10 rəy · Google Maps (yoxlanılıb)',
      res_eyebrow: 'ONLAYN REZERVASİYA', res_title: 'Masanızı 30 saniyəyə ayırın',
      res_sub: 'Zal, açıq teras və ya banket masasını seçin — hazır mesaj birbaşa Adelina Teras-ın WhatsApp nömrəsinə açılır. Menyudan seçdiyiniz yeməklər də mesajın içinə avtomatik əlavə olunur.',
      perk_1: 'Ad gününə özəl 15% endirim (Instagram kampaniyası)',
      perk_2: 'Canlı musiqi gecələri, ailəvi və banket masaları',
      perk_3: 'Yanardağ qoruğundan cəmi 3 dəqiqəlik məsafə',
      res_cart_title: 'Seçilmiş yeməklər mesajınıza daxil ediləcək', res_cart_edit: 'Düzəlt',
      f_zone: 'Məkan seçimi', zone_terrace: 'Teras', zone_hall: 'Ailəvi Zal', zone_banquet: 'Banket',
      f_date: 'Tarix', f_time: 'Saat', f_guests: 'Qonaq sayı', f_name: 'Adınız', f_note: 'Əlavə qeyd (istəyə bağlı)',
      name_ph: 'Məs. Rəşad', note_ph: 'Məs. Ad günü süfrəsi, səhər yeməyi seti, piti...',
      res_submit: 'WhatsApp ilə Rezerv Göndər',
      res_disclaimer: 'Rezervasiya yalnız administratorun WhatsApp təsdiq mesajından sonra qüvvəyə minir.',
      visit_eyebrow: 'ÜNVAN & ƏLAQƏ', visit_title: 'Sizi Adelina Teras-da gözləyirik',
      visit_landmark: 'Yanardağ qoruğundan 3 dəqiqə · Ailəvi istirahət və geniş teras',
      phone_main: 'Əsas nömrə & WhatsApp', phone_alt: 'Rezervasiya xətti',
      visit_route: 'Google Xəritədə yol tarifi',
      hours_title: 'İş saatları',
      hours_note: 'Instagram profilinə əsasən 09:30–23:00 (Google Maps-də 10:00–22:00 qeyd olunub; gec saatlarda gəlməzdən əvvəl zəng etməyi tövsiyə edirik).',
      footer_tagline: 'Ailəvi restoran & teras · Məhəmmədi, Bakı',
      footer_demo: 'Konsept dizayn · demo versiya', footer_credit: 'SpeakLab tərəfindən hazırlanıb',
      spot_eyebrow: 'YAXIN PLAN · REAL MENYU', spot_ingredients: 'Tərkibi', spot_add: 'Sifarişə əlavə et',
      spot_wa_direct: 'Bu yeməyi birbaşa WhatsApp-da soruş →',
      spot_zoom_in: 'Yaxınlaşdır (1.75×)', spot_zoom_out: 'Normal görünüş (1×)',
      spot_pan_hint: 'Yaxın planda görmək üçün boşqabın üzərinə vurun',
      spot_pan_active: 'Kursoru və ya barmağınızı gəzdirib detallara yaxından baxın',
      drawer_title: 'Sifariş Siyahınız', drawer_sub: 'WhatsApp mesajına hazır şəkildə köçürülür',
      drawer_total: 'Təxmini cəm', drawer_wa: 'WhatsApp-a Sifariş Göndər', drawer_reserve: 'Masa Rezervasiyasına Əlavə Et',
      drawer_empty: 'Hələ yemək seçilməyib. Menyudan bəyəndiyiniz boşqabları əlavə edin.',
      mbar_call: 'Zəng', mbar_menu: 'Menyu', mbar_cart: 'Sifariş',
      toast_added: 'sifariş siyahısına əlavə olundu',
      status_open: 'İndi açıqdır · 23:00-dək',
      status_closed_today: 'Bağlıdır · bu gün 09:30-da açılır',
      status_closed_tomorrow: 'Bağlıdır · sabah 09:30-da açılır',
      days: ['Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə', 'Bazar'],
      today_tag: 'Bu gün',
      count_unit: 'təam',
      aria_close: 'Bağla', aria_prev: 'Əvvəlki yemək', aria_next: 'Növbəti yemək', aria_search: 'Menyuda axtar'
    },
    ru: {
      nav_menu: 'Живое меню', nav_sets: 'Сеты и банкеты', nav_reviews: 'Отзывы', nav_reserve: 'Бронь стола', nav_visit: 'Адрес',
      nav_cta: 'Забронировать', cart_btn: 'Заказ',
      hero_rating_meta: 'Google Maps · 10 отзывов',
      hero_h1_1: 'Семейный стол', hero_h1_2: 'в живом меню',
      hero_lead: 'Больше не нужно листать 20-страничный PDF. Смотрите все 83 блюда Adelina Teras на реальных тарелках, приближайте любое блюдо одним касанием и бронируйте стол в WhatsApp.',
      hero_cta_menu: 'Открыть меню', hero_cta_reserve: 'Забронировать стол',
      fact_dishes: 'Блюд в меню', fact_hours: 'Ежедневно', fact_price: 'Средний чек · 1 чел.',
      hero_plate_hint: 'Нажмите на любую тарелку — рассмотрим ближе',
      menu_eyebrow: 'ВМЕСТО PDF — ИНТЕРАКТИВНОЕ МЕНЮ', menu_title: 'Нажмите на блюдо, чтобы увидеть ближе',
      menu_sub: 'Все цены и состав взяты из официального меню Adelina Teras. Нажмите на любую карточку — тарелка плавно выйдет на первый план с приближением 1.75×.',
      menu_pdf_note: 'Официальные цены PDF',
      search_ph: 'Поиск блюда или ингредиента (шашлык, цезарь, сыр)...',
      menu_empty: 'По вашему запросу блюд не найдено.', menu_reset: 'Показать всё меню',
      dish_zoom: 'Смотреть ближе', dish_add: 'Добавить', dish_from: 'от',
      sets_eyebrow: 'СЕТЫ И МЕРОПРИЯТИЯ', sets_title: 'Готовые сеты для семьи и друзей',
      sets_sub: 'Реальные сеты из Instagram Adelina Teras, вечера живой музыки, а также банкеты на дни рождения и торжества.',
      set_cta: 'Выбрать этот сет →',
      rev_eyebrow: 'ОТЗЫВЫ ГОСТЕЙ · GOOGLE MAPS', rev_title: 'Рейтинг 5.0 и уютная атмосфера', rev_meta: '10 отзывов · Google Maps (проверено)',
      res_eyebrow: 'ОНЛАЙН-БРОНИРОВАНИЕ', res_title: 'Забронируйте стол за 30 секунд',
      res_sub: 'Выберите террасу, зал или банкет — готовое сообщение сразу откроется в WhatsApp Adelina Teras. Выбранные блюда автоматически добавятся в текст.',
      perk_1: 'Скидка 15% именинникам (акция в Instagram)',
      perk_2: 'Вечера живой музыки, семейные и банкетные столы',
      perk_3: 'Всего в 3 минутах от заповедника Янардаг',
      res_cart_title: 'Выбранные блюда добавятся в сообщение', res_cart_edit: 'Изменить',
      f_zone: 'Зона посадки', zone_terrace: 'Терраса', zone_hall: 'Семейный зал', zone_banquet: 'Банкет',
      f_date: 'Дата', f_time: 'Время', f_guests: 'Гостей', f_name: 'Ваше имя', f_note: 'Пожелания (необязательно)',
      name_ph: 'Напр. Рашад', note_ph: 'Напр. День рождения, сет завтрака, пити...',
      res_submit: 'Отправить бронь в WhatsApp',
      res_disclaimer: 'Бронирование подтверждается только после ответного сообщения администратора в WhatsApp.',
      visit_eyebrow: 'АДРЕС И КОНТАКТЫ', visit_title: 'Ждем вас в Adelina Teras',
      visit_landmark: '3 минуты от Янардага · Семейный отдых и просторная терраса',
      phone_main: 'Основной номер и WhatsApp', phone_alt: 'Линия бронирования',
      visit_route: 'Маршрут в Google Картах',
      hours_title: 'Часы работы',
      hours_note: 'По Instagram: 09:30–23:00 (в Google Maps указано 10:00–22:00; перед поздним визитом рекомендуем позвонить).',
      footer_tagline: 'Семейный ресторан и терраса · Мамедли, Баку',
      footer_demo: 'Концепт-дизайн · демо-версия', footer_credit: 'Разработано в SpeakLab',
      spot_eyebrow: 'КРУПНЫЙ ПЛАН · РЕАЛЬНОЕ МЕНЮ', spot_ingredients: 'Состав', spot_add: 'Добавить к заказу',
      spot_wa_direct: 'Уточнить это блюдо в WhatsApp →',
      spot_zoom_in: 'Приблизить (1.75×)', spot_zoom_out: 'Обычный вид (1×)',
      spot_pan_hint: 'Нажмите на тарелку, чтобы приблизить детали',
      spot_pan_active: 'Ведите курсор или палец, чтобы рассмотреть детали',
      drawer_title: 'Ваш выбор блюд', drawer_sub: 'Готово для отправки в WhatsApp',
      drawer_total: 'Ориентировочно', drawer_wa: 'Отправить заказ в WhatsApp', drawer_reserve: 'Добавить к брони стола',
      drawer_empty: 'Список пока пуст. Добавьте понравившиеся блюда из меню.',
      mbar_call: 'Звонок', mbar_menu: 'Меню', mbar_cart: 'Заказ',
      toast_added: 'добавлено в список',
      status_open: 'Открыто · до 23:00',
      status_closed_today: 'Закрыто · открытие: сегодня, 09:30',
      status_closed_tomorrow: 'Закрыто · открытие: завтра, 09:30',
      days: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'],
      today_tag: 'Сегодня',
      count_unit: 'блюд',
      aria_close: 'Закрыть', aria_prev: 'Предыдущее блюдо', aria_next: 'Следующее блюдо', aria_search: 'Поиск по меню'
    },
    en: {
      nav_menu: 'Live Menu', nav_sets: 'Sets & Events', nav_reviews: 'Reviews', nav_reserve: 'Reserve', nav_visit: 'Location',
      nav_cta: 'Book Table', cart_btn: 'Order',
      hero_rating_meta: 'Google Maps · 10 reviews',
      hero_h1_1: 'Family dining,', hero_h1_2: 'brought to life',
      hero_lead: 'No more pinching a 20-page PDF menu. Explore all 83 Adelina Teras dishes on real plates, tap any dish for an animated macro close-up, and book your table in one tap via WhatsApp.',
      hero_cta_menu: 'Explore Live Menu', hero_cta_reserve: 'Reserve a Table',
      fact_dishes: 'Authentic menu items', fact_hours: 'Open daily', fact_price: 'Avg. per guest',
      hero_plate_hint: 'Tap any plate for an interactive close-up',
      menu_eyebrow: 'BEYOND THE PDF MENU', menu_title: 'Tap any dish to inspect up close',
      menu_sub: 'Every price and ingredient comes directly from Adelina Teras’s official menu. Click any dish to lift the plate into an animated 1.75× close-up spotlight.',
      menu_pdf_note: 'Official PDF prices',
      search_ph: 'Search dish or ingredient (kabab, caesar, mozzarella)...',
      menu_empty: 'No dishes match your search.', menu_reset: 'Show full menu',
      dish_zoom: 'Inspect closely', dish_add: 'Add', dish_from: 'from',
      sets_eyebrow: 'CURATED SETS & BANQUETS', sets_title: 'Feast sets for family & friends',
      sets_sub: 'Real promotional sets shared on Adelina Teras Instagram, live music evenings, and birthday or banquet celebrations.',
      set_cta: 'Select this set →',
      rev_eyebrow: 'GUEST VOICES · GOOGLE MAPS', rev_title: '5.0-star warmth and hospitality', rev_meta: '10 reviews · Google Maps (verified)',
      res_eyebrow: 'ONLINE RESERVATION', res_title: 'Book your table in 30 seconds',
      res_sub: 'Choose the terrace, family hall, or banquet area — a ready message opens directly in Adelina Teras WhatsApp, with any dishes you selected included automatically.',
      perk_1: '15% birthday discount (Instagram offer)',
      perk_2: 'Live music evenings, family & banquet seating',
      perk_3: 'Just 3 minutes from Yanardag reserve',
      res_cart_title: 'Selected dishes will be included in your message', res_cart_edit: 'Edit',
      f_zone: 'Seating Area', zone_terrace: 'Terrace', zone_hall: 'Family Hall', zone_banquet: 'Banquet',
      f_date: 'Date', f_time: 'Time', f_guests: 'Guests', f_name: 'Your Name', f_note: 'Note (optional)',
      name_ph: 'e.g. Rashad', note_ph: 'e.g. Birthday table, breakfast set, piti...',
      res_submit: 'Send Reservation via WhatsApp',
      res_disclaimer: 'Reservation is confirmed only after you receive a reply from the restaurant administrator on WhatsApp.',
      visit_eyebrow: 'LOCATION & HOURS', visit_title: 'We look forward to welcoming you',
      visit_landmark: '3 minutes from Yanardag · Calm family restaurant & terrace',
      phone_main: 'Main Line & WhatsApp', phone_alt: 'Reservation Line',
      visit_route: 'Directions on Google Maps',
      hours_title: 'Opening Hours',
      hours_note: 'Instagram lists 09:30–23:00 (Google Maps lists 10:00–22:00; we recommend calling ahead for late visits).',
      footer_tagline: 'Family restaurant & terrace · Mehemmedi, Baku',
      footer_demo: 'Concept design · demo version', footer_credit: 'Crafted by SpeakLab',
      spot_eyebrow: 'CLOSE-UP VIEW · REAL MENU', spot_ingredients: 'Ingredients', spot_add: 'Add to Order',
      spot_wa_direct: 'Ask about this dish on WhatsApp →',
      spot_zoom_in: 'Zoom In (1.75×)', spot_zoom_out: 'Reset Zoom (1×)',
      spot_pan_hint: 'Click or tap the plate to inspect macro details',
      spot_pan_active: 'Move cursor or drag to inspect details up close',
      drawer_title: 'Your Dish Selection', drawer_sub: 'Ready to send directly via WhatsApp',
      drawer_total: 'Estimated total', drawer_wa: 'Send Order on WhatsApp', drawer_reserve: 'Attach to Table Booking',
      drawer_empty: 'No dishes selected yet. Add plates from the menu to build your table order.',
      mbar_call: 'Call', mbar_menu: 'Menu', mbar_cart: 'Order',
      toast_added: 'added to your order',
      status_open: 'Open now · until 23:00',
      status_closed_today: 'Closed · opens today at 09:30',
      status_closed_tomorrow: 'Closed · opens tomorrow at 09:30',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      today_tag: 'Today',
      count_unit: 'dishes',
      aria_close: 'Close', aria_prev: 'Previous dish', aria_next: 'Next dish', aria_search: 'Search menu'
    }
  }
};

# DURRA درّة | متجر مجوهرات

متجر مجوهرات تجريبي بالعربية والإنجليزية: فيديو يتحرك مع التمرير، مجموعة تتحرك بالعرض، خواتم 3D يتبدل معدنها وحجرها، سلة، ودليل لقياس الخاتم.

A bilingual jewellery shop demo: film driven by the scroll, a sideways collection, 3D rings with changeable metal and stone, a bag, and a ring size guide.

## التقنيات | Built with

HTML, CSS, JavaScript modules and [three.js](https://threejs.org). No build step. The stones are ray traced in a small shader, so light really bends and splits inside them.

## التشغيل | Run locally

```bash
npx serve .
```

## الملفات | Files

| File | Content |
| --- | --- |
| `js/data.js` | Products, prices, all text in both languages |
| `js/home.js` | Opening film, collection row, opening picture |
| `js/product.js` | Product page |
| `js/ring3d.js` | The four 3D rings, metals, stones, light |
| `js/ui.js` | Header, footer, language, bag, size guide |
| `css/style.css` | Design (colours are at the top, in `:root`) |

## ملاحظة | Note

مشروع تجريبي: البراند والأسعار غير حقيقية ولا يوجد دفع. مصادر الصور في `credits.html`.
A demo: the brand and prices are fictional and there is no payment. Photo sources are in `credits.html`.

© 2026 **ALAA ALJANABY** | Designed & Built by Alaa | Baghdad, Iraq

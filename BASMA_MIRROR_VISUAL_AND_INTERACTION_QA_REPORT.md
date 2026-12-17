> تنبيه: الأعداد وفحوص الأصول المحلية في هذا التقرير تخص ZIP الأوفلاين. نسخة GitHub النصية تحمل الأصول من موقع BASMA العام.

# تقرير فحص Mirror

## فحوص أجريت فعليًا

| فحص | النتيجة |
|---|---|
| ZIP المدخلات | فحص CRC ناجح للـBaseline وDelta؛ 72 لقطة أصلية سليمة. |
| HTML موحّد | 84/84 صفحة نجحت في فحص العنوان، النص، اللغة، الاتجاه، الترميز ومسارات HTML المحلية. |
| HTTP محلي | 84/84 مسار أعاد 200 و`text/html; charset=utf-8` من `server.py` داخل بيئة تشغيل واحدة؛ فُتحت أيضًا صفحة الفهرس وعينة CSS والخط والشعار وJS. |
| المراجع المحلية | 0 رابط ملف مكسور في HTML؛ 0 مورد CSS مكسور بعد الإصلاح. |
| نص عربي مشوه | 0 صفحة بنمط `Ø/Ù` في نص HTML؛ لم تُجر مراجعة بصرية لخط Cairo أو اتجاه العرض الفعلي. |
| الحماية من الإرسال | POST إلى `/pages/P28/ar.html` أعاد 405؛ scripts الأصلية أُزيلت؛ `node --check` لملف JS وinline script نجح. |

سجل assertions على مستوى URL في `qa-results.json` و`BASMA_MIRROR_PAGE_AND_ASSET_COVERAGE_MATRIX.csv`. تعداد مواضع الأصول لا يعني أنها ظهرت في Viewport.

## فحوص لم تتوفر

| فحص | الحالة والسبب |
|---|---|
| Screenshots محلية ومقارنة 72 صورة أصلية | **Not Tested**. Cloud Browser رفض `file:` في محاولة سابقة؛ Chromium التنفيذي المحلي غير موجود. لم تُنتج صورة Mirror أو Visual Diff. |
| النقر الفعلي على القائمة والشرائح والعارض وتبديل اللغة | **Not Tested in Browser**؛ فُحصت الروابط كوجهات ومصادر JS نحويًا فقط. |
| Desktop/Tablet/Mobile وoverflow وfocus | **Not Tested**؛ ملفات CSS responsive موجودة لكن العرض لم يُتحقق بصريًا. |
| Console وNetwork Browser | **Not Tested**؛ نتيجة HTTP المحلية/المسارات لا تساوي Network trace أو Console. |
| أداء النماذج الحية | **Intentionally Disabled**؛ لا إرسال إلى إنتاج BASMA. |

## أمثلة مسارات وأدلة

- `/` الفهرس، `/pages/P01/ar.html`, `/pages/P01/en.html`, `/pages/P02/ar.html`, `/pages/P29/en.html` وعينات `/details/news-23/ar.html`, `/details/news-21/en.html` ضمن الفحص HTTP الكامل.
- `reference/BASMA_VISUAL_EVIDENCE.zip` صور أصلية للمراجعة اليدوية بعد التشغيل على جهاز Windows.
- لا تدّعي هذه النتيجة Pixel Parity، أو أن تفاعلات JS تعمل في كل Viewport. يوصى بمقارنة P01 وP02 وP05 وP10/P11 وP16/P17 وP19 وP24/P25 وP28/P29 بالصور الأصلية عند توفر متصفح محلي.

## اختبار ZIP بعد الفك

فُك ZIP في مجلد مؤقت جديد، وشُغّل الخادم من داخله؛ أعادت صفحة الفهرس، P01 AR، P29 EN، تفصيلا news-23 AR وnews-21 EN، CSS الأساس، والشعار HTTP 200 مع محتوى غير فارغ.

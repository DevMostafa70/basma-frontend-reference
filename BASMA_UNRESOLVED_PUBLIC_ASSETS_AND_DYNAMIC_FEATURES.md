# الأصول والتفاعلات المتبقية

## موارد عامة ردت 404 من الموقع الأصلي

| المسار | URL الأصلي | النتيجة |
|---|---|---|
| `charity/fonts/glyphicons-halflings-regular.woff` | https://basmaorg.org/charity/fonts/glyphicons-halflings-regular.woff | HTTP_404 |
| `charity/css/owl.video.play.png` | https://basmaorg.org/charity/css/owl.video.play.png | HTTP_404 |
| `charity/fonts/glyphicons-halflings-regular.eot` | https://basmaorg.org/charity/fonts/glyphicons-halflings-regular.eot | HTTP_404 |
| `charity/fonts/glyphicons-halflings-regular.ttf` | https://basmaorg.org/charity/fonts/glyphicons-halflings-regular.ttf | HTTP_404 |
| `charity/fonts/glyphicons-halflings-regular.svg` | https://basmaorg.org/charity/fonts/glyphicons-halflings-regular.svg#glyphicons_halflingsregular | HTTP_404 |
| `charity/fonts/glyphicons-halflings-regular.woff2` | https://basmaorg.org/charity/fonts/glyphicons-halflings-regular.woff2 | HTTP_404 |

عُطّل تعريف Glyphicons غير المستخدم في الصفحات المحفوظة، واستُبدلت صورة Owl المفقودة ببديل محلي. تمت معالجة أربعة رموز CSS لملف Lightbox غير المستخدم بالبديل المحلي؛ السجل الدقيق في `css-repair-log.json`.

## محتوى لم يُسترد

- 203 URL داخلي فريد غير محفوظ، يشمل تفاصيل وبطاقات وصفحات pagination/filter؛ كل رابط يعرض شرحًا محليًا وURL المصدر. القائمة الفردية قابلة للاستخراج من `link-rewrite-map.csv`.
- 12 صفحة تفاصيل إضافية تعرض فقط `main` الحرفي المستعاد داخل غلاف قريب من القالب؛ هذا تمثيل مرجعي وليس إعادة التقاط DOM الكامل.
- بعض صفحات P18/P27 فارغة في الأصل؛ لم تُخلق بيانات لها. بعض النصوص الإنجليزية قد تحتوي عربية من المصدر.
- Hero/Partners وLightbox والقائمة مهيأة بسلوك قراءة محلي مستقل؛ المقارنة العملية مع الأصل على Desktop وMobile مطلوبة. صفحات التفاصيل غير المحفوظة والنماذج الحية ووظائف API غير متاحة محليًا.
- تأكيد حقوق إعادة استخدام الأصول والوثائق مع الجهة المالكة مطلوب قبل نشر نسخة عامة. هذه الحزمة مرجع داخلي للتحليل.

## حدود المقارنة

لا توجد Screenshots جديدة للموقع المحلي ولا Browser Console/Network trace. لا تُعد حالة HTTP 200 فحصًا بصريًا؛ ابدأ الاختبار على جهاز المستخدم بعد فك ZIP وشغّل `start-windows.bat`.

عيادة براعم للأطفال - Frontend HTML/CSS/JavaScript

المشروع الحالي واجهة أمامية كاملة متعددة الصفحات، وليس نظامًا متصلًا بقاعدة بيانات بعد.

التشغيل:
1) فك ضغط Children_Clinic_HTML.zip.
2) افتح المجلد في VS Code.
3) افتح index.html في المتصفح (يفضل إضافة Live Server في VS Code).
4) انتقل بين الصفحات من شريط التنقل والروابط.

الملفات:
- صفحات الموقع العامة: index/about/services/doctors/contact.
- صفحات الحساب: login/register.
- صفحات بوابة العيادة: dashboard/patients/appointments/medical-record/prescriptions/payments.
- التنسيق المشترك: assets/css/style.css
- تفاعلات الواجهة: assets/js/app.js

هل يمكن ربطه بقاعدة بيانات لاحقًا؟
نعم. HTML وCSS وJavaScript هي الواجهة الأمامية. سنضيف Backend باستخدام PHP (أو Node.js) ونربطه بقاعدة MySQL.
سيتم تحويل النماذج إلى POST requests إلى ملفات PHP، ثم قراءة/كتابة البيانات في MySQL.
لا يمكن للمتصفح الاتصال مباشرة بقاعدة MySQL بأمان باستخدام HTML فقط.

تنبيه:
- البيانات والأسماء والأرقام في لوحة التحكم أمثلة تجريبية.
- لا تستخدم هذه النسخة لتخزين بيانات طبية حقيقية.
- بيانات الطبيب والعنوان والهاتف ومواعيد العمل placeholders تحتاج إدخال بيانات العيادة الفعلية.

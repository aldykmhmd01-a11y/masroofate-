# مصروفاتي لأندرويد

مشروع Android Studio يضم نسخة الويب محليًا داخل التطبيق؛ لا يحتاج التطبيق إلى اتصال بالإنترنت، وتبقى البيانات محفوظة على الجهاز عبر `localStorage`.

## إنشاء APK

1. افتح مجلد `masroofati-android` في Android Studio.
2. وافق على مزامنة Gradle وتثبيت Android SDK 35 عند الطلب.
3. من القائمة اختر **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
4. ستجد الملف في `app/build/outputs/apk/debug/app-debug.apk`.

هذا المجلد أُعدّ في بيئة لا تتوفر فيها Java أو Gradle أو Android SDK، لذلك لم يُبنَ APK هنا.

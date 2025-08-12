راهنمای ساخت APK (Cordova Android) — سریع
۱) پیش‌نیازها (روی سیستم شما):
   - Node.js و npm
   - Cordova: نصب با `npm install -g cordova`
   - Android SDK و Java JDK (و ANDROID_HOME تنظیم شده)
   - Gradle (معمولاً با Android SDK همراه است)

۲) مراحل ساخت:
   - در ترمینال به پوشه پروژه بروید:
       cd fines_app_cordova
   - پلاگین‌ها/پلتفرم اندروید را اضافه کنید:
       cordova platform add android
   - (اختیاری) شناسهٔ بسته و نسخه را در config.xml و package.json تنظیم کنید.
   - ساخت APK (debug):
       cordova build android
     فایل APK در platforms/android/app/build/outputs/apk/debug/ قرار می‌گیرد.

۳) برای تولید نسخهٔ منتشر (release) و امضای اپ:
   - تولید release:
       cordova build android --release
   - سپس با keystore خود امضا و zipalign کنید (دستورالعمل کامل در docs Cordova).

۴) جایگزین سریع (بدون نصب محلی):
   - می‌توانید از GitHub Actions workflow استفاده کنید تا به‌صورت خودکار apk بسازد. من می‌تونم فایل workflow را هم اضافه کنم اگر خواستید.

نکته: بعضی سایت‌ها X-Frame-Options دارند؛ در وب‌ویو (WebView) هم ممکن است نمایش بلاک شود. در این طرح دکمهٔ «باز کردن سایت رسمی» همیشه لنگر می‌شود و صفحه در مرورگر باز می‌شود.

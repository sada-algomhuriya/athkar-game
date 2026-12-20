# حالة الشغل — سلام سيتي (بعد v16)

## خلص ومتبعت للوالد
- v15.7 جوع وطاقة، v15.8 ليل ونهار + دعاء النوم والاستيقاظ، v15.9 فلوس/أجر/فواتير، v16 اختيار ولد/بنت.
- الزيبات في /downloads/game-backups/ بأسماء game-vXX-2026-12-20.zip.

## الشجرة الحالية = v16.0 (مختبرة، صفر أخطاء)
- `let AV_GENDER` (قراءة مباشرة من localStorage 'salamcity.save.v1') قبل buildAvatar لتفادي TDZ.
- `buildAvatar(kind)` بترجع ولد أو بنت؛ `let avatar` و`let roomAvatar`؛ `rebuildAvatars()` بتبدلهم في مكانهم.
- `setGender(g, quiet)` + `pickGender(g)` + شاشة `#gender` + `#genderSwitch` في شاشة البداية.
- `completePrayer(place)` مفصولة عن `enterMosque`؛ `prayAtHome()` للبنت؛ `goPrayNow()` بتروح للبيت لو بنت.
- `PARENT_LINES` فيها `lineF` + `parentLine(l)`؛ `parentShow` بيستخدم `line.show`.
- هوكس جديدة في __game: gender, setGender, pickGender, prayHome, prayerTitle, money, payBills, addMoney, newDay, card, sleepCard, learnedNow, sky, eat, setLife.

## الخطوة الجاية (v16.1)
1. تحويل باقي الكلام للمؤنث بشكل طبيعي: رسائل المدرسة، الشغل، القيم، المهام، الطور التاني. الأدوات: `isGirl()` و`t(m,f)`.
2. اختبار المسارين تاني + زيب v16.1 وتقرير.
3. بعدها: المستوى التاني (الجمعة — للولد بس، رمضان، العيد، الصدقة/الزكاة، صلة الرحم) وبعدها الهليكوبتر والفان والجرافيك.

## قواعد ثابتة
- ممنوع أي عنف. ممنوع أي قفل للعبة. لينك ثابت. `?v=` يتزود كل نشر. زيبات مؤرخة في game-backups.
- الاختبار: /tmp/e2e.mjs مع QS="?hq=1"، خطوات في /tmp/stepsNNN.json، سكرين شوتس في /tmp/game/shots ثم نسخ لـ /downloads/game-shots.
- ملاحظة: أي تيست جديد لازم يبدأ بـ tap على #genderBoy أو #genderGirl (الشاشة بقت أول حاجة) إلا لو فيه حفظ سابق.

## تحديث بعد أسئلة الوالد (v16.1)
- اتأكد بالأرقام: الفرض = ٢٠ نقطة + ٣ نجوم للبنت في أوضتها وللولد في الجامع (نفس completePrayer). السنة (مفيش فرض مستحق) = ٨ نقطة + ١ نجمة للاتنين.
- إيموجي 🤲 اتشال من سطر «تقبل الله» (كان بيطلع مربع فاضي).
- v16.1 متزيّب ومتبعت: /downloads/game-v16.1-2026-12-20.zip وفي game-backups.
- ملاحظة اختبار: firePrayer() لازم تتنادى قبل prayHome/enterMosque عشان الفرض يتحسب (forcePrayer لوحدها مش كفاية في التست).

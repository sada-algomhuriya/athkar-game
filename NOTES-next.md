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

## بعد v16.5 (المستوى التاني كامل)
- v16.3: أيام الأسبوع (يوم ٠ = الجمعة)، الجمعة للولد بس ٣٠ نقطة/٥ نجوم، دعاء دخول المسجد (أبو داود ٤٦٥)، صندوق صدقة جنب باب الجامع (5.6,3.6 تقريبًا: MOSQUE.x+4.6, doorZ-3.4)، الجدة (HOME.x+6.2, HOME.z+6.4).
- v16.4: رمضان (زرار في شاشة القائمة #ramadanBtn)، شريط «صايم» #fastPill، منع الأكل وقت الصيام، الفطار بعد المغرب (+٢٠/+٥ + كارت دعاء الفطار — أبو داود ٢٣٥٧ حسن الألباني)، العيد عند اليوم ٣٠ (+٥٠ جنيه).
- v16.4 كمان: fem() اتوسّعت (ادخل/سلّم/اتصدّق/اطمن/اتمرن/احجز/اتفرج/استلف/اعرف/حوّش/اسحب/ابعت...)، والتوستات ممنوعة تطلع وقت الكارت مفتوح.
- v16.5: الزكاة في البنك (نصاب ١٠٠، ٢.٥٪، +١٥ حسنة/+٥ نقط)، زرار تنبيه الصلاة للبنت «يلا نصلي في أوضتك».
- كل النسخ مختبرة على المسارين، الزيبات في /downloads/game-backups/game-v16.x-2026-12-20.zip.

## الجاي
- الهليكوبتر والفان (من الخطة القديمة) + جرافيك.
- المستوى الثالث (تسوق/هدوم/بيت/ضيوف، باص ومترو وتاكسي، شغل أكتر) والرابع (مرض ودكتور، جيران وأصحاب، قطة، جو).
- أي ذكر جديد: لازم مصدر ورقم حديث في التقرير قبل الشحن.

## v16.5.1 (تصليحات)
- التوست وقت تنبيه الصلاة بينزل تحت الشريط: `body.prayerOn #toast{top:+214px}`.
- رسايل الصلاة مؤنثة: «حان وقت صلاة X — يلا نصلي في أوضتك»، «فوتت صلاة X — صلي في أوضتك»، زرار #prayerGo.
- الزكاة: شلت علامة + من الرسالة (bidi كان بيقلب «+١٥» لـ«١٠+») → «الزكاة ١٥ حسنة و٥ نقط زيادة».
- درس مهم: أي رقم عربي جنبه علامة + أو − بيتقلب في العرض. استخدم كلمات (زيادة/خصم) بدل الرموز.

## v16.6
- `arDigits()` بيحوّل أي رقم لاتيني في أي نص ظاهر (toast/setAction/cards) لعربي-هندي.
- تجربة خطوط: ٥ بيبان زي دايرة 0 فـ١٥ ممكن تتقري «10». عرضت على الوالد حل الأرقام بالكلمات للرسايل المهمة — مستني قراره (لو وافق: أضيف دالة `arWords(n)` للأرقام ١-٢٠).
- الجاي: الهليكوبتر والفان والجرافيك.

## v16.7 (2026-12-21 01:14) — shipped
- Heli as 4th vehicle: VEH.heli (fly:true), carState.alt, keys.up/down, #heliPad in #controls, rotor/blur/tail rotor in userData, dust puffs, clouds array (14, y33-47), camera scales with alt, no collisions/offroad above 2.2m, fuel x1.56 in air.
- updatePrompts: in drive mode the action button is hidden entirely (no stray «ادخل البيت»).
- v16.6.2 fixes included: svcDo bank pay/zakat before general bank block; fem on prayerGive; pairs محتاج/محتاجة + تتصدّق/تتصدّقي; starWord + wordsFusha on the prayer card; panelOn class moves shop card down so toasts don't cover it; removed + signs from score messages.
- Hooks added: vehicle, alt, setAlt, swap, enter, dismount, openSvc.
- Next: graphics (lighting/materials), city life (pedestrians/parked cars), then Tier 3/4 life roadmap.

## v16.8 (2026-12-21 01:17) — graphics pass, shipped
- ACES tone mapping + exposure 1.02; sun 0xffeecb 2.15; hemi ground warmer; added fill DirectionalLight 0xbcd8ff (0.3 day → 0.68 night).
- Shadows: 2048 map, camera ±70, far 180, bias -0.0006, normalBias 0.035.
- Night floor raised: sun 0.24 + dayness*1.85, hemi 0.62 + dayness*0.7 (night was too dark).
- mat() default roughness 0.82, metalness 0.03.
- fps 22-25 headless hq.
- Next: city life (pedestrians, parked cars, street life) per parent.

## v16.8.1 (2026-12-21 01:19) — shipped
- Prayer bar top computed from hud.bottom + 6 (JS, also on resize); toast top via --toastTop = max(prayerBar.bottom, #lifeCard.bottom, hud.bottom) + 10; body.prayerOn #missionBtn hidden.
- Mouse release: window mouseup/blur now clears up/down too (desktop click no longer sticks).
- Night proven at 21:01 (clock 1261) — street/sidewalk/cars/lamp glow visible.
- Link typo corrected to https://sada-algomhuriya.github.io/athkar-game/ (never write it from memory; copy it).
- Next: city life (moving pedestrians, parked cars, street life), then Tier 3/4 life roadmap.

## v16.9 (2026-12-21 01:22) — city life, shipped
- 8 parked prop cars (propCar()) at curb spots with colliders; 3 moving TRAFFIC cars in lanes that slow to 0 when player/car within 2.6 x 4.5 ahead, wrap at ±112.
- greetPed(): «سلّم على الجار» action within 2.8m of any ped in walk mode, once per day (+2 pts), else friendly repeat message.
- Hooks: pedNear(), salam().
- Gotcha: __game.teleport only sets carState.pos; the car MESH follows on swap/enter. To place the car for a shot, swap once after teleport or enter then teleport.
- Next: Tier 3/4 life roadmap (shopping/clothes/guests, bus/metro/taxi, more jobs; illness/doctor, neighbours, stray cat, weather).

## v16.9.1 (2026-12-21 01:23) — shipped
- propCar cabin: dark-blue glass + body-colour roof + front/rear pillars (no black slab). Parked spots moved to ±3.55 from road centre, away from junctions.
- Removed every remaining "+" from score messages (سلامتك/Nظافة/بر الوالدين/احترام/العلم/الكرم) — words only now.
- Next: polish pass — street detail, smoother movement feel, first-30-seconds clarity for a child.

## v16.9.2 (2026-12-21 01:24) — shipped
- Cinema wall 0x2b2f3a → 0x62718c (it was a dark material in shadow, not a normals bug); roof 0x44505f.
- buildService now adds 4 side windows (glowParts) so service buildings have lit side faces.
- Hook crossTest() calls the real roadSafety() path; proved «عديت من الخطوط — سلامتك خمسة».
- Rule: screenshot proof must be taken AFTER the fix; stale shots caused a false "still broken" report.

## v16.9.3 (2026-12-21 01:29) — shipped
- Removed last 3 plus signs: gym/library («نقطة زيادة»), stage complete (fusha words via wordsFusha), dinner («أربعة نقط»).
- Automated scan for Arabic string literals containing '+': only code expressions remain (num+1, i+1). Reuse this scan after any text edit:
  python3 - <<'PY' with regex on quoted strings + Arabic + '+'.
- Hooks added: stageDone(n), dinner().

## v16.9.4 (2026-12-21 02:01) — shipped
- Shar'i wording fix: every «حسنات/حسنة» in child-facing text → «نقاط خير / نقطة خير» (grammar: 3–10 نقاط, 11+ نقطة). 6 strings: bank savings, parcel delivery, bill, zakat, sadaqah, granny.
- Full scan of all Arabic strings in game.js/index.html/adhkar.json/config.json for حسن|ثواب|أجر|درجات|ربنا هيديك|يكتبلك: only code comments, hadith grading metadata («حسن — الألباني», source documentation) and school grades remain.
- RULE: never promise or count divine reward in game text; use نقاط خير.

## v16.9.5 (2026-12-21 02:04) — shipped
- Toast ordering: lastToastAt tracked; toastLater(msg, delay, ms); delivery counter waits 2.9s; stage-complete toast defers 2.9s if a message just appeared; finishJob 3.4s.
- Hooks: jobStart(), deliverNow().
- Parent's standing bar for the next builds: polish only (street detail, smoother movement, first-30-seconds clarity), no new systems, and only ship if genuinely better.

## v16.9.6 (2026-12-21 02:12) — ready to ship (with v16.9.5)
- Camera never enters a building again. New walk camera: `walkCamPose()` sweeps 11 yaw offsets (0 → ±1.55 rad) around the player, picks the first that gives a clear 5.8m line (camRayT, 28 samples, 0.5 pad, ignores the first 0.7m so a wall you're leaning on doesn't count), then eases `walkCamOff` toward it (dt*4.5) so the camera swings smoothly instead of snapping.
- Pitch stays constant: camY = 1.25 + 0.35*d (+ a little lift when d < 2.8), clamped 1.5–4.1. No more top-down view when squeezed.
- Last-resort guard: if the pose point is still inside a collider (player standing inside geometry, which resolveCollisions normally prevents) the camera goes 1.9m behind at y=3.0, then 0.9m at 3.3.
- snapWalkCam now uses the same pose function (no more divergent math between snap and follow).
- Drive camera: unchanged from the v16.9.6 start — after the lerp, if the camera point is inside a collider it snaps to the computed target.
- Prompt bug fixed: walking away from a shop left the old button («ادخل السينما») on screen and it still fired the old action. updatePrompts now clears any action when nothing is nearby.
- Room views: the kid was off-camera in every room (fixed furniture cameras). ROOM_AVATAR moved into frame: living [-0.55,0.9], bedroom [-9.0,-4.6], kitchen [9.2,-0.6], bath unchanged (hidden).
- Hooks added: goHome(), camSnap(), camCheck() (ndc of the player + inside-solid flag + distance).
- Verified with camCheck at 3 spots: camera outside all colliders (inside:false), player NDC (0,-0.05) centred, distance 6.66 = 5.8 horizontal + 3.28 height.
- Test notes: headless SwiftShader runs ~1 fps with ?hq=1, so the camera lerp needs seconds to settle in tests — call camSnap() before shooting or the shot shows a mid-lerp camera (this caused a false "still broken" earlier).

## v16.9.7 (2026-12-21 02:19) — ready to ship
- Root cause of the brown band at the corner: every shop had a decorative canopy slab (9.4 x 1.8 at y=3.45, underside 3.32) over its door — exactly the walk camera's height (3.28). When the camera slid sideways along the wall it ended 4cm under it and the slab cut the screen.
- Fixes: (1) removed the shop canopy slab (the sign above the door stays). (2) school canopy raised 4.1 -> 4.6 (above camera height). (3) every big horizontal surface is now auto-registered as a `slab` (box() registers thin+wide boxes with underside 2.0-7.2m): the camera never sits under a slab closer than 1.7m, never at a slab's own height, and prefers another yaw offset when a candidate is under/near one (slabBlocked in the sweep). Drive camera gets the same clamp (clearOfSlabs, min 2.4).
- Also fixed: two static-city buildings sat on the school's entrance (block 75,45) — the door was buried inside a building. BLOCKS skip added.
- Side-search fallback (when the space behind the player is a wall): 12 angles x 3 radii, requires both a free point AND a clear line to the player; last resort is straight above the player.
- Verification: camAudit() over 460 positions (rings around mosque, home, school, cinema + all 12 services) -> 0 bad (camera outside every collider, no slab within 1.15m above it). Walked under the school canopy with real key input.
- Hooks: camSnap(), camCheck(), camAudit(list), collidersAt(x,z,pad), services().

## v16.9.8 (2026-12-21 02:38) — أول ٣٠ ثانية + نعومة + تفاصيل شارع
- شاشة البداية اتبسّطت: اسم + سطر هدف واحد + زرار كبير «يلا نلعب» + زرارين صغيرين (تحدي الأذكار / إعدادات). الطور الحر بيدخل على طول من غير شاشة شرح.
- تعليم أول ٣٠ ثانية (onb): نجمة على ٤٫٢م قدام الولد + حلقة على الأرض + سهم فوقها + شريط هدف فوق «روح للنجمة» + إيد صغيرة بتدوس على ▲. أول ما يوصل: +٣ نقاط خير + رنة + ومضة حلقة + رسالة ٤٫٢ ثانية، وبعدها الهدف يتحول للعربية «اركب العربية» مع إيد على الزرار الكبير. أي حركة أو رُكوب = خلص التعليم، وبيتسجل save.onb.
- سهم على طرف الشاشة بيودّي على الهدف لما يبقى بره الكادر (projection + زاوية).
- الكاميرا في أول اللحظة بتختار اتجاه يقف فيه الكاميرا ورا الولد (onbFaceCamera) بدل ما تبقى جنبه.
- مشي ناعم: walkVel/walkTurnVel بيتدرّجوا (dt*9 / dt*11)، ميل بسيط في الجسم مع اللف، والـbob بيتناسب مع السرعة.
- دخول البيت: الكاميرا بتدخل بحركة انسياب (setRoomView(v, glide)) بدل ما تنط.
- تفاصيل الشارع: أصص زرع على الرصيف كل ٢٦م (من غير كوليدر ولا أي سطح — مش بتعمل عائق للكاميرا).
- تحقق: camAudit على ٦٦٤ نقطة → ٠ مشاكل، صفر أخطاء كونسول.

## v16.9.9 (2026-12-21 02:46) — تصادم الشجر
- تصادم الشجرة من 1.0×1.0 لـ2.2×2.2 → الولد مش بيقف جوه الورق، والكاميرا بقت بتحافظ على 1.4م على الأقل من جذع الشجرة (pointInSolid pad 0.3 + camRayT بيقروا نفس التصادم)، فمش بتدخل جوه الورق تاني.
- الأصص: ارتفاعها 1.06م والكاميرا مش بتنزل تحت 1.4م، فمستحيل تدخل فيها؛ مالهاش تصادم للاعب عشان الرصيف (2.4م) يفضل عدّي.
- تحقق: فحص ورق آلي (98 شجرة × 24 نقطة = 2352) → 0 الكاميرا جوه ورق. فحص كاميرا عام 664 نقطة → 0.
- ملاحظة: لو الولد لزق في الحيطة جنب شجرة (فرق 1.4م بين الجذع والحيطة) بيقف تحت طرف الورق — مسافة الحيطة نفسها، مش التصادم.

## v16.9.10 (2026-12-21 06:59) — إصلاح الأذان
- السبب الرئيسي: بعد كل صلاة كان بيتعمل `new Audio('audio/game-adhan-full.mp3')` (66 ثانية) من غير أي مرجع — فكان بيتراكم صوت فوق صوت مع كل صلاة، ومينفعش يتوقف.
- دلوقتي فيه عنصر صوت واحد مخصص للأذان (adhanAudio) + playAdhan بيتأكد: لو فيه أذان شغّال مبيبدأش جديد خالص (مفيش تراكم)، لو اللاعب أبعد من 75م من الجامع مفيش أذان، وبعد آخر أذان 1.5 ثانية قبل أي واحد جديد.
- بيقف عند نهاية المقطع (onended) + سقف أمان 90 ثانية + بيقف فورًا عند دخول الجامع وعند الخروج منه وعند كتم الصوت والرجوع للقائمة، ولو اللاعب بعد أكتر من 100م وهو شغّال.
- شلت الأذان الكامل اللي كان بيتشغل بعد الصلاة (كان مصدر التراكم).
- تحقق: 3 نداءات صلاة ورا بعض = plays=1 وt بيكمل؛ بعد 26 ثانية وقف لوحده؛ دخول الجامع وقّفه فورًا؛ من 160م مفيش أذان خالص.

## v16.9.11 (2026-12-21 07:02) — شريط الأماكن + سهم الطريق + ميني-ماب أوضح
- شريط ثابت على شمال الشاشة (وسط رأسي) فيه ٥ أماكن بأيقونة SVG + اسم عربي: المسجد، البيت، السوبر ماركت، المدرسة، الحديقة. أزرار ٦٠×٥٦ (لمس كبير)، بيظهر بس في وضع المشي/السواقة (مش في البيت ولا القوائم).
- اختيار مكان = navPoint (نفس نظام الملاحة الموجود) → علامة 3D فوق المكان (عمود ذهبي + نجمة + دايرة على الأرض) + خط أسهم ذهبية على الأرض ناحية أول نقطة في المسار + المسار والمسافة والاتجاه على الميني-ماب. لما يوصل (أقل من ٦٫٥م) العلامة والأسهم يختفوا مع رسالة «وصلت — برافو!».
- مفيش teleport: الطفل بيمشي بنفسه.
- الميني-ماب: من ٩٢ لـ١٢٤ بكسل، الخمس أماكن بعلامة ملوّنة واسمها بالعربي، اللاعب بسهم، المسار خط متقطع ذهبي، المسافة «٣١م» والاتجاه «روح شمال/على طول/وصلت».
- تحقق: الشريط ٥ أزرار ٦٠×٥٦، اختيار المسجد = ٦ أسهم + علامة ظاهرة + مسار ٣ نقاط على الخريطة، والوصول بيمسح العلامة والأسهم. صفر أخطاء.

## v16.9.12 — 5 إصلاحات شكلية (مراجعة 7:01)
1. **الماسات الطايرة**: مش أسهم الأرض — كانت علامة الأونبوردينج (`onbMarker.star` أوكتاهيدرون + `arw` كون) لسه عايشة جانب العربية. دلوقتي بتصغر وتختفي حسب بُعد **الكاميرا** (`onbK = clamp((dCamOnb-3.6)/3,0,1)`, مخفية تحت 0.03) و`visible` بس في step 1.
2. **علامة المكان**: بتصغر/تخفى حسب بُعد الكاميرا (`nearK = clamp((dCamNav-4)/4,0,1)`)، العمود رفيع (0.055 نصف قطر، 4.6 طول)، الرأس 0.4 على y 4.75.
3. **أسهم الأرض**: مسطحة على الأرض y=0.3 (فوق slabs الرصيف)، صغيرة، ومطوّلة **في اتجاه الطريق** `PlaneGeometry(0.34,0.85)` + `rotation.set(-PI/2,0,ang+PI)`.
4. **الوصول**: `clearNav()` بيمسح المسار كله من الميني-ماب (`MM.route/target/dist/turn` + `#miniDist` + `#miniTurn`). متأكد: `nav()` بعد الوصول = target null / arrows 0، وصفر بكسلات دهبي على الكانفس غير علامة اللاعب.
5. **الرحلة (ride)**: `placeAvatar()` بقت تنزّل الولد **جانب** العربية (offsets ±2.6/±3.4 × 0/±1.6، `pointInSolid` check، yaw = carYaw ± 90°).
6. **سهم حرف الشاشة** (`#goalArrow`): بيتزحزح فوق/جانب الميني-ماب وشريط الأماكن بدل ما يغطيهم.
7. شريحة المسافة `#miniDist` طلعت **برّه** بانل الميني-ماب (pill تحته) فمفيش تراكب مع «السوبر ماركت».
- Debug hooks جديدة: `__game.arrowScreen()`, `__game.goldNear()`, `__game.nav2()`.
- نسخة: 16.9.12 (اتظبطت من 16.9.13 عشان تطابق اسم البيلد اللي الأب طلبه).

## v16.9.13 — تسجيل حقيقي للأربع أدعية اللي من غير صوت
- الملفات: `audio/game-sleep.mp3` (47.8KB), `audio/game-wake.mp3` (86.8KB), `audio/game-mosque.mp3` (47.9KB), `audio/game-iftar.mp3` (55.7KB) — كلها mono 44.1k / 80 kbps.
- المصدر: مجموعة صوتيات «حصن المسلم» (Kalamullah، tag الألبوم = Kalamullah.Com)، المرفوعة كصوت تطبيق حصن المسلم: https://archive.org/details/HisnulMuslimAudio_201510 — الملفات الأصلية n101 (النوم)، n1 (الاستيقاظ)، n20 (دخول المسجد)، n170 (الإفطار). **القارئ مش مذكور بالاسم في المصدر.**
- التحقق: كل ملف اتحوّل لـ44.1k mono واتفرّغ نصه آليًا وقارنته بـ`adhkar.json` — الأربعة مطابقين بالحرف.
- `game-mosque.mp3` اتقص من 15.1 ثانية (الاستعاذة + البسملة والصلاة على النبي كانت قبله) فبقى «اللهم افتح لي أبواب رحمتك» بس.
- المشغّل: نفس `playDhikrAudio` + `narrator`، بيتشغّل أوتوماتيك مع فتح البطاقة وزرار «اسمع تاني». مفيش أي تغيير تاني.
- Test: الأربع بطاقات بتشغّل الملف الصح (`narration()` = src/dur)، الزرار بيعيد من الأول، صفر إيرور.

## v16.9.14 — نفس الأربعة بصوت الشيخ حمد الدريهم (IslamHouse)
- المصدر: https://islamhouse.com/ar/audios/263352/ (حصن المسلم — الشيخ حمد الدريهم). الملفات الأصلية: ar_029 (النوم، مقطع 322.2–325.8ث), ar_002 (الاستيقاظ، 5.15–12.65ث), ar_014 (دخول المسجد، 23.5–27.4ث), ar_069 (الإفطار، 5.0–12.9ث).
- كل ملف مقصوص بعد العنوان المعلَن وقبل الدعاء اللي بعده: `-vn` مهم (ملفات المصدر فيها صورة غلاف بتطلع ٣٤٨ ك.ب فيديو).
- الأحجام: sleep 36.9KB / wake 76.1KB / mosque 40.1KB / iftar 80KB — ٨٠ كيلو mono.
- التحقق: تفريغ آلي للملفات النهائية = «باسمك اللهم أموت وأحيا» / «الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور» / «اللهم افتح لي أبواب رحمتك» / «ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله» — مطابق athkar.json بالحرف.
- مفيش تغيير في الكود ولا في المشغّل.

## v16.9.15 — اسم القارئ في البطاقة
- `#cardReciter` سطر جديد تحت سطر المصدر: `.cardReciter{font-size:12px;color:#9fb6d8}` — هادي ومش بيزحم الزرارين.
- `showCard` بيكتب «بصوت {d.reciter}» ويخفي السطر لو مفيش `reciter` (اتأكدت: بطاقة الركوب مخفية، بطاقة النوم ظاهرة).
- `adhkar.json`: الأربعة (sleep/wake/mosque-in/iftar) بقى فيهم `reciter` + `audioSource` (لينك IslamHouse) — للتوثيق في الكود بس.

## v17.0 — الجغرافيا: بحر + كورنيش + صحرا + طريق سريع + كباري + إشارات
- الشرائح: `buildChunk` بقى `ci >= 2` بحر و`ci <= -2` صحرا (قبل كده ٤) — يعني البحر والصحرا بقوا على حدود المدينة (x≈±135) مش بعيد.
- البحر: كورنيش ممشى (x 134–144.7) بدرابزين (عمود كل ٣م + عارضتين)، شاطئ رمل (145–152.8)، ماية من 152، رغوة، نخيل ودكات وأعمدة نور، مراكب. **حاجز أمان**: كوليدر من 144.4 لـ400 — الطفل ميقدرش ينزل الماية.
- الصحرا: رمل + كثبان (spheres مسطّحة) + نخيل + صخور + جبل صغير (٣ مخاريط) عند المدخل.
- الطريق السريع: بيكمل في البحر (لحد الميدان عند 137.5) وفي الصحرا، بخطوط منتصف وحواجز جانبية.
- ٥ عربيات بتلف على الطريق السريع (mesh واحد لكل عربية) و**بتقف** لو اللاعب قدامها في نفس الحارة (١٥م) وبترجع تاني لما الطريق يفضى.
- الكباري: كوبري الطريق السريع فوق شارع ٦٠ (سطح ٤.٢م + رامبات ١٥م + حواجز + عارضتين) وكوبري مشاة عند شارع -٣٠ (سطح ٤.٨م + سلالم). `surfaceY()` بيرفع اللاعب/العربية/الكاميرا، و`bridgeClamp()` بيمنع السقوط من على السطح.
- إشارات مرور: ٦ تقاطعات، عمود واحد مدموج + ٣ `InstancedMesh` لكل الأضواء (٤ draw calls بس) بتتبدل كل ٦ ثواني.
- لافتات: «كورنيش البحر»، «الشاطئ»، «الصحرا»، «كوبري» (bigSign بنفس ستايل لافتات الشوارع).
- شريط الأماكن: +«البحر» (139.5,0) و+«الصحرا» (-150,20) بأيقونات.
- الميني-ماب: `MAP_HALF = 180` (كان 135) + رسم البحر والصحرا كألوان.
- الشمس بقت تغيب على البحر (+x): `x = -cos(t)*380`، وقطر السما اتكبّر لـ380 عشان متبقاش جوّه المدينة.
- قاعدة بحر/رمل كبيرة (seaBase/sandBase) عشان مفيش فتحات خضرا بين الشرائح.
- الأداء: ١٣٠ draw call / ١٥٩ ألف مثلث عند البداية، ٢٦ / ١٤٨ ألف عند البحر (hook: `__game.perf()`).

## v17.1 (قيد العمل — 2026-12-21)
- سلامة الطريق: اتشالت مكافأة الوقوف في التقاطع. المكافأة بقت على عبور حقيقي من الخطوط البيضا (ZEBRAS list + zebraState side-flip) → score(3) ورسالة «عدّيت من الخطوط البيضا — برافو» بدون أرقام. اللي يعدّي بره الخطوط: toast «الأحسن تعدّي من الخطوط البيضا» كل ٤٥ ثانية، مفيش خصم. سواقة الرصيف: نفس الخصم، صياغة «سواقة على الرصيف — ارجع للشارع».
- حركة السلام: زرار #salaamBtn (يمين، bottom 466) + فقاعات CanvasTexture sprites (showBubble) + speakAr() بـ speechSynthesis (ar) وfallback نغمة. الرد من أهل الشارع +٢ نقاط خير (throttle ٩ ثواني). تحية أولى من واحد في الشارع كل ٢٤–٣٦ ثانية: toast «حد سلّم عليك — ردّ السلام» ٦ ثواني + الزرار بيتحول «وعليكم السلام»؛ رد = +٢، سكوت = −٢ برسالة هادية.
- أصوات المدينة: Web Audio synthesis بالكامل (٠ كيلوبايت): طبقات noise (موج/كلام/مقهى) + عصافير + كلاكسات بعيدة. دالة updateCityAmbience + hook __game.snd(). بتقف مع زرار الصوت.
- debug hooks جديدة: __game.snd(), __game.salaam(), __game.salaamSay/salaamTap/salaamIncoming, __game.zebras(), __game.road(), __game.onbSkip().
- ملاحظة: في الهارنس التعليم الأولي بيفضل شغّال (onb.active) فالزرار بيختفي — استخدم __game.onbSkip() قبل الاختبار.

## v17.2 (التالي) — خطة تنفيذ من رسالة الأب
1) البيت: سلام أول ما يدخل (أهل البيت يردّوا) + أذكار دخول/خروج البيت بصوت حقيقي من نفس مصدر حصن المسلم (الشيخ حمد الدريهم، https://islamhouse.com/ar/audios/263352/).
   - دخول: «بسم الله ولجنا، وبسم الله خرجنا، وعلى ربنا توكلنا» — مسلم ٢٠١٨.
   - خروج: «بسم الله، توكلت على الله، ولا حول ولا قوة إلا بالله» — أبو داود ٥٠٩٥.
   - طريقة التحقق: تنزيل المقطع، تفريغ آلي، مطابقة النص بالحرف، ثم تحويل لـ 80 kbps mono زي باقي الملفات.
   - ممنوع: أي ذكر للركعتين قبل الخروج/الدخول (الأب قرر استبعادها).
   - صفحة الإسلام هاوس بترجّع أول ٧ مرفقات بس في fetch؛ الترتيب المعروف: ar_002 استيقاظ، ar_014 مسجد، ar_029 نوم، ar_069 إفطار — لازم نجيب قائمة المرفقات كاملة (134) ونحدد أرقام باب دخول/خروج البيت.
2) راديو/تلفزيون في البيت + مشغّل محترم في العربية/الموتوسيكل:
   - شاشة مشغّل كاملة: غلاف، اسم القارئ، عنوان المقطع، شريط تقدم بيتسحب، تشغيل/وقفة، السابق/التالي، تكرار، قفل واضح.
   - أقسام: قرآن (بث mp3quran) · أذكار (ملفاتنا) · أناشيد بدون موسيقى · محتوى تعليمي للأطفال.
   - البث: تجربة فعلية من المتصفح + معالجة انقطاع النت برسالة بسيطة من غير تعليق اللعبة، ومؤشر تحميل.
   - ممنوع: أغاني/موسيقى/أناشيد مسجّلة تجارياً، وأي خصم على السماع، وأي رسالة «حرام».
   - كل مصدر وترخيص يتسجل في الريبو (ملف SOURCES.md جديد).
3) الطابلوه: المشغّل يظهر بشكل مرتب وميغطيش الطريق، ويكمل وانت ماشي، ويقف لو الأذان اشتغل.

## v17.4 (إضافة من الأب) — أربع شخصيات بتخزين منفصل
- شاشة البداية: **ولد · بنت · راجل · ست** — من غير أي لقب «أب»/«أم» في الشاشة ولا التخزين ولا الكلام (قرار الأب 202974590). لبس محتشم (الست بحجاب)، معاينة واضحة لكل واحدة.
- تخزين منفصل لكل شخصية على نفس الجهاز (مفاتيح localStorage مختلفة)، كل واحدة بنقاطها ومهامها؛ تغيير الشخصية من القائمة من غير فقدان تقدم.
- الكبير (راجل/ست) محتواه أهدى (راديو قرآن، تسبيح، مسابقة) — التفاصيل في v17.6، لكن التخزين والاختيار من v17.3.5.
- الترتيب المعتمد من الأب: v17.1 → v17.2 → v17.3 → v17.3.5 (الشخصيات + التخزين) → v17.4 → v17.5 → v17.6.
- صياغة الكلام تتغير حسب الشخصية زي ما عملت في الولد والبنت. مفيش فرق في المكافآت بين أي شخصيتين.
- ملاحظة تنفيذ: التخزين الحالي كله في مفاتيح salamsity.* واحدة. لازم طبقة save facade بمفتاح لكل شخصية (salamsity.<id>.*) مع ترحيل تلقائي لتقدم الطفل الحالي، قبل أي تخصيص/تحديات.

## v17.7 — عالم الكبار (بعد v17.6) — من رسالة الأب 202987698
- اللعبة عالمين: عالم الصغار (ولد/بنت) = القيم والعادات والأذكار والمهام البسيطة الحالية. عالم الكبار (راجل/ست) = مهام أصعب ومحتوى للكبار.
- مواقف تربوية تفاعلية (٨): طفل مش عايز يصلي · إخوات بيتخانقوا · طفل بيقول كذب · مصروف بيتصرف بزيادة · طفل بيتنمّر · طفل سهران · جار ليه حق · أمانة في الشغل.
  كل موقف: ٣ اختيارات + تغذية راجعة بلطف تشرح الصح وليه + الدليل لو فيه نص.
- مهارات: إدارة البيت والوقت، الصبر، العدل بين الأولاد، النصيحة باللين، حل المشاكل. صياغة جدية ومهام متعددة الخطوات، مفيش طفولية.
- قواعد: أي آية/حديث لازم يتراجع من الأب قبل النشر؛ المحتوى في ملف منفصل scenarios.json بمصادر كل نص ويتقرأ قبل النشر. مفيش تعنيف/تخويف/معايرة، مفيش فتوى في مسائل خلافية، مفيش تجميد، تحفيز إيجابي، ومفيش كسر لأي حاجة موجودة.

## v17.2 — العقد النهائي (رسالة الأب 202905300 + موافقته 9:30)
1) أذكار البيت: دخول/خروج/خلاء/وضوء — نص ثابت من حصن المسلم، ممنوع أي TTS. اللي ليه تسجيل بشري موثوق نستخدمه ونكتب سطر القارئ تحته زي أذكار النوم.
2) راديو القرآن: قنوات بث على مدار اليوم، اختيار منها في المشي وفي البيت، مصادر مجانية مسموحة ومسجّلة في ملف الحقوق.
3) مشغّل MP3 في العربية: مشغّل احترافي — قائمة تشغيل، تقدّم/تأخير، التالي/السابق، مستوى صوت، اسم السورة/الذكر، بيشتغل وانت سايق، وشكله محترم مش لعبة.
4) ممنوع تمامًا: أغاني، موسيقى، خصم نقاط، كلام عن «حرام»، الشيخ أحمد مجاهد (محفوظ الحقوق)، وأي شيخ من غير إذن.
5) تلميح تعليمي مرة واحدة أول ركوب للعربية إن المشغّل شغال، ويتشال بعد أول استخدام.
تسليم: قايمة مصادر (اسم + لينك + ترخيص) لكل ملف صوت، سكرين المشغّل في العربية، سكرين أذكار البيت.

## تصلحين صغيرين مع v17.2 (اتفق عليهم الأب)
- goalBar: يختفي خالص لما مفيش هدف شغّال (دلوقتي بيفضل مربع غامق فاضي) — CSS `#goalBar:empty{display:none}` + التأكد إن setGoal بيشيل المحتوى.
- كارت الحياة: مطويّ افتراضيًا (سطر أكل/طاقة بس) + زرار صغير يفتح/يقفل، بدل اللوح الطويل.

## v17.1.15 (2026-12-21) — خلص وبُعت للمراجعة
- التوست: `placeToastSafe()` = قياس bounding boxes + حجز مناطق الهود الثابتة (فوق/يمين/شمال/تحت) + تدوير على عروض من 300 لـ132 + تحقق بالـrect الحقيقي + `toastWatchStart()` (rAF watcher على توقيع هندسي) + إعادة حساب على 400ms.
- بيل الفلوس: نص واحد `ar(max(0,wallet)) + ' ج.م'` في `#moneyVal` بـdirection rtl + isolate.
- الأصفار: pointCount / hasanatVal / moneyVal بتتقصّ عند 0 في `updateHud`/`updateMoneyHud`، والقيم الداخلية لسه بتنقص عادي.
- الاختبار: `toastcheck` op جديد في /tmp/e2e.mjs + خطوات /tmp/steps376.json (4 رسائل × 3 مقاسات، 0 تقاطع).
- zip: /downloads/game-v17.1.15-2026-12-21.zip
- الخطوة الجاية: v17.2 (أذكار البيت + راديو قرآن + مشغّل MP3 + goalBar يختفي + كارت الحياة مطويّ).

## v17.1.16 (2026-12-21) — شاشة الشخصية ظاهرة دايماً
- زرار «الشخصية: ولد/بنت — غيّرها» على شاشة البداية تحت «يلا نلعب» (اتشال من #moreOpts)، بيفتح شاشة الاختيار.
- شاشة الاختيار: `markGenderChoice()` بتعلّم المحفوظ، وزرار `#genderContinue` «يلا نكمّل» بيظهر بس لو فيه شخصية محفوظة.
- الفحص على اللايف ?v=17.1.15 ببروفايل نضيف: شاشة الاختيار ظاهرة (العيب مش في النسخة). ببروفايل فيه حفظ: الشاشة بتتعدّى (مقصود) والزرار كان مدفون في الإعدادات.
- هوكس جديدة: avatarKind / femTest / prayerBtnText.
- zip: /downloads/game-v17.1.16-2026-12-21.zip

## v17.1.17 (2026-12-21) — فاصل ١٥ دقيقة بين كل أذان والتالي
- `ADHAN_MIN_GAP_MS = 15*60*1000` + `lastAdhanAtMs` + `adhanGapLeftMs()`؛ الحماية جوه `updatePrayerClock`: لو المسافة لسه ما كملتش، الأذان يتأجّل (adhanWaiting) بدل ما يتزحّم على اللي قبله. الأذان + التوست + شريط الصلاة كلهم جوه `firePrayer` فبيتأجّلوا مع بعض.
- `adhanLog` بيسجّل كل أذان فعلي (t بالثواني، الصلاة، ساعة اللعبة، deferred).
- هوكس: adhanSpacing / adhanOffset (ساعة اختبار) / adhanLogNow / nextPrayer / triggerNextPrayer.
- جدول الاختبار: 5 أذان بفروق 901.9 / 901.2 / 901.7 / 901.7 ثانية. ولو حاولت مرتين ورا بعض: التانية بتتأجّل (deferred=1).
- zip: /downloads/game-v17.1.17-2026-12-21.zip

## v17.1.18 (2026-12-21) — إيقاع صلوات ثابت + شريط الصلاة نضيف
- PRAYER_CADENCE_MS = 900000 (١٥ دقيقة حقيقية) إيقاع فعلي مش حد أدنى؛ PRAYER_FIRST_MS = 240000 لأول صلاة. الصلوات بقت متحرّرة من ساعة اللعبة (`prayerNextAtMs`)، وساعة اللعبة بتتزامن مع وقت الصلاة عند كل أذان (clockMin = prayerDue.at) فدورة اليوم لسه شغالة.
- ADHAN_MIN_GAP_MS = PRAYER_CADENCE_MS كشبكة أمان (deferred).
- شريط الصلاة: مفيش توست لنفس الحدث (شيلت توست firePrayer وتوست playAdhan وقت ما prayerOn)، شريط الصلاة بيتحط تحت الهود +8px، وكارت الحياة وشريط الأماكن بيتخفوا وقت prayerOn (CSS).
- placeToastSafe: شريط الصلاة بيتحسب بمسافة ٨px زيادة.
- PRAYER_JS في الهارنس (prayercheck) بيقيس تقاطع الشريط مع hud/lifeCard/minimap/placeBar/pads/buttons + وجود التوست + المسافة بين التوست والشريط.
- جدول الإيقاع: 901.7 / 901.0 / 902.0 / 900.8 ثانية.
- zip: /downloads/game-v17.1.18-2026-12-21.zip

## v17.1.19 (2026-12-21) — ثابت واحد لشريط الصلاة + زرار الفعل مش بيتداخل
- `PRAYER_BAR_TOP_GAP = 8` مستخدم في showPrayerBar وريزايز الهاندلر (كان 6).
- `fitActionBtn()`: أقصى عرض لزرار الفعل محسوب من أزرار اليمين (ارمي/اركب/خروج/كلاكس) ومن عمود الأماكن، والنص بيلف على سطرين؛ `actionFitWatch()` بيعدّل لو التخطيط اتغيّر. CSS: white-space normal + line-height 1.25.
- هوكس: setActionTest / freezeAction / actionRects. أوب جديد في الهارنس: vsize (تغيير المقاس أثناء الجلسة).
- اختبار الريزايز: 360→412→390 وشريط الصلاة ظاهر → الفرق 8 بكسل في التلاتة.
- zip: /downloads/game-v17.1.19-2026-12-21.zip

## v17.2 (2026-12-21) — أذكار البيت + مشغّل القرآن + تصلحات
- أذكار جديدة في adhkar.json: `toilet-in` (دخول الخلاء)، `toilet-out` (الخروج — غفرانك)، `wudu` (دعاء الوضوء). كلها بنص حصن المسلم ومصادرها مكتوبة، من غير أي صوت آلي.
- HOME_ACTIONS.bath: «دخلت الحمام» / «خلصت وغسلت» / «اتوضيت» + استحمى/اغسل إيدك/اخرج.
- مشغّل القرآن: `#quranBtn` في الهود + `#playerPanel` (عنوان السورة وآية كام، شريط تقدّم قابل للضغط، تشغيل/إيقاف، السابق/التالي، مستوى صوت محفوظ، قائمة ٤ سور). بيشتغل وانت سايق، وبيقف مع كتم الصوت. تلميح مرة واحدة أول ركوب.
- مهمة الزكاة: «ده شرط مهمة جوه اللعبة بس» بدل كلمة النصاب، والرصيد الظاهر مقصوص عند ٠.
- goalBar: `innerHTML=''` + `#goalBar:empty{display:none}`.
- كارت الحياة: مطويّ افتراضيًا (class collapsed) + زرار `#lifeToggle`، والحالة محفوظة في localStorage.
- هوكس: quranState/quranOpen/quranPlay/quranPause/quranNext/lifeCollapsed/lifeToggle/roomTest/homeActs/cardNow/goalClear.

## v17.2.1 (2026-12-21) — باجات التخطيط والأرقام
- أزرار البيت: `#homeActs` بقى عمود ثابت (left:80px, top:132px, width:min(170px, 100vw-216px))، max-height محسوب، سكرول لو زادت، والزرار بيلف نصه. صفر تقاطع مع hud/walkPad/actionBtn/placeBar/minimap/litter/mount/exit/horn على 360/390/412، وصفر تقاطع بين الأزرار نفسها.
- أرقام الهود: اتأكدت بمقياس مواضع الحروف (Range.getClientRects) إن الترتيب المنطقي سليم على التلات مقاسات — الساعة «٤:٢٥ م»، الفلوس «٤٠ ج.م» (الرقم يمين والعملة شماله)، المهمات «٠/١٠». كبّرت خط البيلز لـ12.5px + tabular-nums عشان تتقرا أوضح.
- عدّاد المشغّل: `.ppTimes` بقى direction:ltr مع فاصل «/» — «٠:٠١ / ٠:٠٦» (اللي فات شمال، المدة يمين).
- zip: /downloads/game-v17.2.1-2026-12-21.zip

## v17.3 (شغل جاري) — إقفال عالم الصغار
- تسجيلات بشرية اتضافت (حصن المسلم / حمد الدريهم، اتأكدت بالتفريغ): game-toilet-in (ar_007)، game-toilet-out (ar_008)، game-wudu (ar_010). لسه: دعاء الركوب.
- `#playerPanel` اتحرك لـleft:76px عشان ميتغطاش عمود الأماكن (القياس: overlap x=0 مع placeBar).
- فاضل: الصيدلية كمهمة، تجربة شاشة النتيجة/السوبر ماركت/الشغلانة/المركبات/الخريطة/رمضان، وتجربة الطفل من أول فتحة.

## v17.3 (تكملة) — نسبة التسجيلات + تحقق الإقفال
- كارت الذكر: سطر «التسجيل: حمد الدريهم — حصن المسلم — IslamHouse» لأي ذكر ليه صوت (`#cardReciter`)، والمصدر الحديثي في `#cardSource` زي ما هو.
- SOURCES.md: جدول لكل التسجيلات العشرة (الملف/الأصل/الذكر/الراوي/الكتاب/المصدر) + لينك صفحة الأوديو + لينك الـFAQ + نص الإذن + سطر «اللعبة مجانية بلا إعلانات، والتسجيلات مستخدمة زي ما هي بنسبة المصدر». التلاوة (everyayah) منفصلة ومالهاش علاقة.
- اتأكدت اليوم: كارت الوضوء/الخلاء بالتسجيل والنسبة · السوبر ماركت · الشغلانة (job active + target) · المركبات (car→moto→van) · الخريطة المصغّرة (canvas 248) · رمضان (pill «صايم») · شاشة النتيجة بعد ٥ أسئلة · الصيدلية (طاقة ١٥ → ١٠٠، فلوس ٤٠→٣٥).
- لسه: تسجيل دعاء الركوب.

## v17.3 (تكملة ٢) — شاشة النتيجة
- الأرقام بقت بالكلمات (`numWordsAr`): «خمسة من خمسة» · «خمسين» · «خمسة من حداشر» — لأن ٥ و٠ في الخط بيتلخبطوا (٥ دايرة صغيرة و٠ نقطة) وكانت بتتقري أصفار.
- شاشة النتيجة اتصممت من جديد: بوكس بنفس ألوان اللعبة + ميدالية نجمة + ٣ صفوف إحصاء + الزرارين.
- شيلت الإيموجي 📖 من سطر الأذكار (كان بيطلع مربع فاضي) وحوّلت زرار القرآن لأيقونة SVG، وشيلت 🙂 من رسالة الكويز.
- ملاحظة مهمة: `AR_TENS` كان موجود بالفعل في الملف، وأول محاولة عملت SyntaxError وقفلت اللعبة كلها — اتصلحت بإعادة التسمية (NW_*).
- zip: /downloads/game-v17.3-2026-12-21.zip

## v17.3 (تكملة ٣) — دعاء الركوب كامل
- النص روجع على نسخة IslamHouse من حصن المسلم (البند ٢٠٦): «بِسْمِ اللَّهِ، وَالْحَمْدُ لِلَّهِ ﴿سُبْحَانَ الَّذِي سَخَّرَ...﴾» + «الْحَمْدُ لِلَّهِ ×٣، اللَّهُ أَكْبَرُ ×٣، سُبْحَانَكَ اللَّهُمَّ...». التخريج: أبو داود ٣/٣٤، الترمذي ٥/٥٠١، صحيح الترمذي ٣/١٥٦.
- الصوت: ar_096 (حمد الدريهم، ٤٥ ث) — اتأكدت بالتفريغ إنه دعاء الركوب نفسه (القارئ سمّاه «الركوع» بالغلط). محفوظ في audio/game-ride.mp3.
- العرض على فقرتين: `text` + `text2`، والنص واحد متواصل. `.cardBox.long` بيصغّر الخط ويوسّع الكارت عشان الزرار يبان (اتقاس على ٣ مقاسات: الزرار ظاهر في التلاتة).
- `el.cardText2` كان ناقص في خريطة العناصر — اتضاف.

## v17.4 — مهام القيم (خطة الخمس شخصيات)
- `VALUE_MISSIONS`: ١٥ مهمة قيمة على ٧ أماكن (البيت ٢، السوبر ماركت ٢، المسجد ٢، المدرسة ٢، الحديقة ٢، الشارع ٣، البحر ٢). كل واحدة: label للزرار، بطاقة (عنوان + نص بسيط)، ٢-٣ نقاط.
- التفعيل بالقرب من المكان: `updatePrompts` بتختار أقرب مهمة قيمة لسه ما اتعملتش وتحط الزرار. البطاقة `showValueCard` بتفتح في نفس كارت اللعبة (kicker «قيمة حلوة»)، وبعد «تمام، فهمت» بتتحسب + نقاط خير + تتسجل في `save.values`.
- مفيش عقاب ولا تجميد: البطاقة بتقفل لوحدها بعد ٩ ثواني لو الطفل ما لمسهاش.
- إصلاح مهم: النقاط مكانتش بتتحفظ خالص (`points` كان بيبدأ من صفر كل تشغيل) — بقت في `save.points` مع `saveScore`.
- المراحل ١٠٠٠ زي ما هي (اتأكدت: شاشة «المراحل — ١٠٠٠ مرحلة»).
- zip: /downloads/game-v17.4-2026-12-21.zip

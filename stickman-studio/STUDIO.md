# SOUL STICKMAN STUDIO

استوديو موحّد لإنتاج فيديوهات Stickman عمودية (9:16) لـ SOUL PERFUME، مبني على Remotion 4.0.549.

## المكونات
| المجلد | المصدر | الدور |
|---|---|---|
| `src/kit/`, `src/sets/`, `src/templates/`, `scripts/` | SyedBahjat/claude-stickman-shorts | قصص قصيرة 9:16، شخصيات، ديكورات، صوت، استنساخ فورمات فيديو |
| `src/stickman/`, `tools/nispa/` | nispa/stickman-video | محرك حركة (Actor/Stage/Slam/Burst)، توليد مؤثرات وموسيقى أصلية، مزامنة الصوت |
| `.claude/skills/` | الثلاثة + remotion-dev/skills | المهارات (stickman-shorts، stickman-video، remotion-*) |
| `src/fonts.ts`, `public/fonts/` | @fontsource (OFL) | خطوط محلية بدون إنترنت، مع خطوط عربية: Cairo و Lalezar |
| `src/soul-test/` | جديد | حلقة اختبار SOUL PERFUME (15 ث) |

## التشغيل
```bash
npm ci
npm run dev                      # Remotion Studio (معاينة)
npm run render:soul              # تصدير MP4
npm run new-episode soul-ep2     # حلقة جديدة
npm run audio public/soul-ep2 -- --plan "intro:3,play:9,finale:4"
```
إذا لم يكن الإنترنت متاحاً لتنزيل Chrome: `REMOTION_BROWSER=/path/to/chrome npm run render:soul`

## التعديلات على الكود الأصلي
- تم ترقية Remotion من 4.0.539 إلى 4.0.549 (تغلق 14 ثغرة npm audit، النتيجة: 0).
- تم استبدال @remotion/google-fonts بخطوط محلية في `src/kit/style.ts` و `src/stickman/fx.tsx`.
- `remotion.config.ts`: أضيف `REMOTION_BROWSER` اختيارياً.

## الفحص الأمني (2026-12-08)
- لا سكريبتات postinstall، ولا ملفات تنفيذية مخفية، وكل الحزم من registry.npmjs.org فقط.
- استدعاءات الشبكة: TTS محلي (localhost:3900) اختياري، YouTube transcript اختياري، مفتاح Algolia عام للبحث في توثيق Remotion.
- لا تعليمات مشبوهة داخل ملفات SKILL.md.

## نظام الإنتاج اليومي (3 فيديوهات)
1. `node tools/daily-plan.mjs` — يختار 3 أفكار من 3 مجالات مختلفة من `studio/ideas.json` بدون تكرار (يقرأ `studio/history.json` و`studio/queue/`).
2. لكل فكرة: سيناريو بالهيكل 0–3 هوك / 3–10 مشكلة / 10–20 صراع / 20–27 مفاجأة / 27–30 رسالة، ثم تعليق صوتي بصوت Ezzine (لا يتغير)، ثم مشاهد في `src/<slug>/` بمظهر جديد (ألوان، ديكورات، كاميرا، انتقالات، موسيقى).
3. مراجعة لقطات المشاهد: `node tools/stills.mjs <Comp> out/<slug> 0.3 <ثواني...>`.
4. التصدير: `npx remotion render src/index.ts <Comp> out/<file>.mp4 --codec=h264 --crf=17`، والغلاف: `npx remotion still ... --image-format=jpeg`.
5. فحص الجودة: `tools/qc.sh out/<file>.mp4 29 46` (الأبعاد، 60fps، المدة، مستوى الصوت، عدم التشويش).
6. `episodes/<slug>/post.md`: العنوان والوصف والهاشتاغات. ثم يُسجَّل في `studio/history.json` بحالة "awaiting approval".
7. لا نشر بدون موافقة صاحب القناة.

المكتبة المشتركة: `src/almokalama/Toon.tsx` (الشخصية وتعبيرات الوجه)، `src/almokalama/lib.tsx` (الكاميرا، الكتابة المتزامنة، الانتقالات، الشعار)، `src/almokalama/Sets.tsx` و`src/salary/Props.tsx` (ديكورات ورموز: فلوس، سيارة، رزنامة، برج، محل…).

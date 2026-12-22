import type { T6 } from '../lib/i18n';
/** Labels shared by the website and the app: longer stories, reminders, sync and settings. English | Urdu | Roman Urdu | Bengali | Arabic | French. */
const RAW = `
storiesAll|Stories from the Quran|قرآن کے قصے|Quran ke qissay|কুরআনের কাহিনি|قصص القرآن|Histoires du Coran
others|More stories from the Quran|قرآن کے مزید قصے|Quran ke mazeed qissay|কুরআনের আরও কাহিনি|قصص أخرى من القرآن|D’autres histoires du Coran
passage|The passage in the Quran|قرآن میں یہ واقعہ|Quran mein yeh waqia|কুরআনে এই ঘটনা|القصة في القرآن|Le passage dans le Coran
passageNote|Open a passage to read every ayah and listen to it.|ہر آیت پڑھنے اور سننے کے لیے حصہ کھولیں۔|Har ayat parhne aur sunne ke liye hissa kholein.|প্রতিটি আয়াত পড়তে ও শুনতে অংশটি খুলুন।|افتح المقطع لقراءة الآيات والاستماع إليها.|Ouvrez un passage pour lire chaque verset et l’écouter.
markRead|Mark as read|پڑھا ہوا نشان لگائیں|Parha hua nishan lagayein|পড়া হয়েছে চিহ্ন দিন|وضع علامة مقروءة|Marquer comme lu
read|Read|پڑھ لیا|Parh liya|পড়া হয়েছে|مقروءة|Lu
readOf|{a} of {b} read|{b} میں سے {a} پڑھے|{b} mein se {a} parhe|{b}টির মধ্যে {a}টি পড়া|قرأت {a} من {b}|{a} sur {b} lus
peaceF|peace be upon her|علیہا السلام|alaihas salam|আলাইহাস সালাম|عليها السلام|que la paix soit sur elle
changePw|Change password|پاس ورڈ بدلیں|Password badlein|পাসওয়ার্ড বদলান|تغيير كلمة المرور|Changer le mot de passe
curPw|Current password|موجودہ پاس ورڈ|Maujooda password|বর্তমান পাসওয়ার্ড|كلمة المرور الحالية|Mot de passe actuel
newPw|New password (8 characters or more)|نیا پاس ورڈ (کم از کم 8 حروف)|Naya password (kam az kam 8 huroof)|নতুন পাসওয়ার্ড (অন্তত ৮ অক্ষর)|كلمة مرور جديدة (٨ أحرف فأكثر)|Nouveau mot de passe (8 caractères ou plus)
save|Save|محفوظ کریں|Mehfooz karein|সংরক্ষণ করুন|حفظ|Enregistrer
saved|Saved|محفوظ ہو گیا|Mehfooz ho gaya|সংরক্ষিত হয়েছে|تم الحفظ|Enregistré
cancel|Cancel|منسوخ|Mansookh|বাতিল|إلغاء|Annuler
remove|Remove|ہٹائیں|Hatayein|সরান|إزالة|Retirer
settings|Settings|ترتیبات|Settings|সেটিংস|الإعدادات|Réglages
more|More|مزید|Mazeed|আরও|المزيد|Plus
look|Day or night|دن یا رات|Din ya raat|দিন বা রাত|النهار أو الليل|Jour ou nuit
auto|Same as the phone|فون کے مطابق|Phone ke mutabiq|ফোনের মতো|حسب الهاتف|Comme le téléphone
day|Day|دن|Din|দিন|نهار|Jour
nightM|Night|رات|Raat|রাত|ليل|Nuit
begin|Begin|شروع کریں|Shuru karein|শুরু করুন|ابدأ|Commencer
notNow|Not now|ابھی نہیں|Abhi nahi|এখন নয়|ليس الآن|Pas maintenant
allow|Allow|اجازت دیں|Ijazat dein|অনুমতি দিন|السماح|Autoriser
welcome|Assalamu alaikum. Set up Al Hidayat in a minute.|السلام علیکم۔ ایک منٹ میں الہدایت تیار کریں۔|Assalamu alaikum. Aik minute mein Al Hidayat tayyar karein.|আসসালামু আলাইকুম। এক মিনিটে আল হিদায়াত প্রস্তুত করুন।|السلام عليكم. جهز الهداية في دقيقة.|Assalamou alaykoum. Configurez Al Hidayat en une minute.
placeAsk|Where do you pray?|آپ کہاں نماز پڑھتے ہیں؟|Aap kahan namaz parhte hain?|আপনি কোথায় সালাত পড়েন?|أين تصلي؟|Où priez-vous ?
placeWhy|Prayer times and the Qibla are worked out on your phone. Your location is not sent anywhere.|نماز کے اوقات اور قبلہ آپ کے فون پر ہی نکالے جاتے ہیں۔ آپ کا مقام کہیں نہیں بھیجا جاتا۔|Namaz ke auqaat aur Qibla aap ke phone par hi nikale jate hain. Aap ki location kahin nahi bheji jati.|সালাতের সময় ও কিবলা আপনার ফোনেই হিসাব হয়। আপনার অবস্থান কোথাও পাঠানো হয় না।|تحسب المواقيت والقبلة على هاتفك، ولا يرسل موقعك إلى أي مكان.|Les horaires de prière et la Qibla sont calculés sur votre téléphone. Votre position n’est envoyée nulle part.
dial|The day in prayer|دن بھر کی نمازیں|Din bhar ki namazein|দিনের সালাত|صلوات اليوم|La journée en prière
reminders|Reminders|یاد دہانیاں|Yaad dihaniyan|স্মরণিকা|التذكيرات|Rappels
remindersSub|Prayers, adhkar, fasts and your own|نمازیں، اذکار، روزے اور آپ کی اپنی|Namazein, azkaar, roze aur aap ki apni|সালাত, যিকির, রোজা ও আপনার নিজের|الصلوات والأذكار والصيام وتذكيراتك|Prières, adhkar, jeûnes et les vôtres
prayerRem|Prayer reminders|نماز کی یاد دہانی|Namaz ki yaad dihani|সালাতের স্মরণিকা|تذكير الصلوات|Rappels de prière
atTime|When the prayer begins|نماز کا وقت شروع ہونے پر|Namaz ka waqt shuru hone par|সালাতের সময় শুরু হলে|عند دخول الوقت|Quand la prière commence
early|Also remind me earlier|پہلے بھی یاد دلائیں|Pehle bhi yaad dilayein|আগেও মনে করান|ذكرني قبل ذلك أيضا|Me rappeler aussi plus tôt
off|Off|بند|Band|বন্ধ|إيقاف|Désactivé
minBefore|{n} minutes before|{n} منٹ پہلے|{n} minute pehle|{n} মিনিট আগে|قبل {n} دقيقة|{n} minutes avant
worship|Daily worship|روزانہ عبادت|Rozana ibadat|প্রতিদিনের ইবাদত|العبادة اليومية|Adoration quotidienne
rMorning|Morning adhkar|صبح کے اذکار|Subah ke azkaar|সকালের যিকির|أذكار الصباح|Adhkar du matin
rEvening|Evening adhkar|شام کے اذکار|Shaam ke azkaar|সন্ধ্যার যিকির|أذكار المساء|Adhkar du soir
rAyah|Ayah for the day|آج کی آیت|Aaj ki ayat|আজকের আয়াত|آية اليوم|Verset du jour
rSleep|Before you sleep|سونے سے پہلے|Sone se pehle|ঘুমের আগে|قبل النوم|Avant de dormir
rTahajjud|Last third of the night|رات کا آخری تہائی|Raat ka aakhri tihai|রাতের শেষ তৃতীয়াংশ|الثلث الأخير من الليل|Dernier tiers de la nuit
rKahf|Surah al-Kahf on Friday|جمعہ کو سورہ کہف|Juma ko Surah Kahf|শুক্রবারে সূরা কাহফ|سورة الكهف يوم الجمعة|Sourate al-Kahf le vendredi
rMonThu|Monday and Thursday fasts|پیر اور جمعرات کے روزے|Peer aur Jumerat ke roze|সোম ও বৃহস্পতিবারের রোজা|صيام الاثنين والخميس|Jeûnes du lundi et du jeudi
rWhite|Fasts on the 13th, 14th and 15th|13، 14 اور 15 تاریخ کے روزے|13, 14 aur 15 tareekh ke roze|১৩, ১৪ ও ১৫ তারিখের রোজা|صيام الأيام البيض|Jeûnes des 13, 14 et 15
rDays|Holy days|مبارک دن|Mubarak din|পবিত্র দিন|الأيام المباركة|Jours sacrés
own|My own reminders|میری اپنی یاد دہانیاں|Meri apni yaad dihaniyan|আমার নিজের স্মরণিকা|تذكيراتي الخاصة|Mes propres rappels
addOwn|Add a reminder|یاد دہانی شامل کریں|Yaad dihani shamil karein|স্মরণিকা যোগ করুন|إضافة تذكير|Ajouter un rappel
ownHint|For example, read one page of Quran|مثلاً قرآن کا ایک صفحہ پڑھنا|Maslan Quran ka aik safha parhna|যেমন, কুরআনের এক পাতা পড়া|مثلا: قراءة صفحة من القرآن|Par exemple, lire une page de Coran
time|Time|وقت|Waqt|সময়|الوقت|Heure
repeat|Repeat on|کن دنوں میں|Kin dinon mein|কোন কোন দিন|التكرار|Répéter le
notifOff|Notifications are off, so reminders cannot reach you.|اطلاعات بند ہیں، اس لیے یاد دہانی نہیں آ سکتی۔|Notifications band hain, is liye yaad dihani nahi aa sakti.|নোটিফিকেশন বন্ধ, তাই স্মরণিকা আসবে না।|الإشعارات متوقفة، فلن تصلك التذكيرات.|Les notifications sont désactivées : les rappels ne peuvent pas vous parvenir.
exactOff|Your phone may deliver reminders a few minutes late. Allow exact alarms to get them on time.|فون یاد دہانی کچھ منٹ دیر سے دے سکتا ہے۔ وقت پر پانے کے لیے exact alarms کی اجازت دیں۔|Phone yaad dihani kuch minute der se de sakta hai. Waqt par pane ke liye exact alarms ki ijazat dein.|ফোন স্মরণিকা কয়েক মিনিট দেরিতে দিতে পারে। ঠিক সময়ে পেতে exact alarms অনুমতি দিন।|قد يتأخر التذكير بضع دقائق. اسمح بالمنبهات الدقيقة ليصل في وقته.|Votre téléphone peut livrer les rappels avec quelques minutes de retard. Autorisez les alarmes exactes pour les recevoir à l’heure.
testRem|Send a test reminder|آزمائشی یاد دہانی بھیجیں|Test yaad dihani bhejein|পরীক্ষামূলক স্মরণিকা পাঠান|أرسل تذكيرا تجريبيا|Envoyer un rappel d’essai
nTest|Reminders are working.|یاد دہانیاں کام کر رہی ہیں۔|Yaad dihaniyan kaam kar rahi hain.|স্মরণিকা কাজ করছে।|التذكيرات تعمل.|Les rappels fonctionnent.
nNow|It is time for {p}|{p} کا وقت ہو گیا|{p} ka waqt ho gaya|{p}-এর সময় হয়েছে|حان وقت صلاة {p}|C’est l’heure de {p}
nNowB|Hayya ala as-salah. Come to prayer.|حی علی الصلاۃ۔ نماز کی طرف آئیں۔|Hayya alas-salah. Namaz ki taraf aayein.|হাইয়া আলাস সালাহ। সালাতের দিকে আসুন।|حي على الصلاة.|Hayya ala as-salah. Venez à la prière.
nSoon|{p} in {n} minutes|{n} منٹ میں {p}|{n} minute mein {p}|{n} মিনিটে {p}|{p} بعد {n} دقيقة|{p} dans {n} minutes
nSoonB|A good time to make wudu.|وضو کرنے کا اچھا وقت ہے۔|Wuzu karne ka achha waqt hai.|ওযু করার ভালো সময়।|وقت مناسب للوضوء.|Un bon moment pour faire vos ablutions.
nMorning|Begin the day with the morning duas.|دن کا آغاز صبح کی دعاؤں سے کریں۔|Din ka aaghaz subah ki duaon se karein.|সকালের দোয়া দিয়ে দিন শুরু করুন।|ابدأ يومك بأذكار الصباح.|Commencez la journée avec les douas du matin.
nEvening|A few quiet minutes of dhikr before night.|رات سے پہلے ذکر کے چند پرسکون لمحے۔|Raat se pehle zikr ke chand pur-sukoon lamhe.|রাতের আগে কয়েক মিনিট যিকির।|دقائق هادئة من الذكر قبل الليل.|Quelques minutes calmes de dhikr avant la nuit.
nSleep|Read Ayat al-Kursi and the sleeping dua.|آیت الکرسی اور سونے کی دعا پڑھیں۔|Ayat-ul-Kursi aur sone ki dua parhein.|আয়াতুল কুরসি ও ঘুমের দোয়া পড়ুন।|اقرأ آية الكرسي ودعاء النوم.|Lisez Ayat al-Koursi et la doua du coucher.
nTahajjud|A blessed time for prayer and dua.|نماز اور دعا کا بابرکت وقت۔|Namaz aur dua ka babarkat waqt.|সালাত ও দোয়ার বরকতময় সময়।|وقت مبارك للصلاة والدعاء.|Un moment béni pour la prière et la doua.
nKahf|It is Friday. Read Surah al-Kahf and send salawat.|آج جمعہ ہے۔ سورہ کہف پڑھیں اور درود بھیجیں۔|Aaj Juma hai. Surah Kahf parhein aur durood bhejein.|আজ জুমা। সূরা কাহফ পড়ুন ও দরুদ পাঠান।|اليوم الجمعة. اقرأ سورة الكهف وأكثر من الصلاة على النبي ﷺ.|C’est vendredi. Lisez la sourate al-Kahf et priez sur le Prophète.
nFast|Tomorrow is a sunnah day to fast. Make your intention tonight.|کل روزے کا مسنون دن ہے۔ آج رات نیت کر لیں۔|Kal roze ka masnoon din hai. Aaj raat niyyat kar lein.|আগামীকাল সুন্নাত রোজার দিন। আজ রাতে নিয়ত করুন।|غدا يوم يسن صيامه. انو الليلة.|Demain est un jour où jeûner est une sunna. Formulez votre intention ce soir.
nDay|Tomorrow, by the calendar|کیلنڈر کے مطابق کل|Calendar ke mutabiq kal|ক্যালেন্ডার অনুযায়ী আগামীকাল|غدا حسب التقويم|Demain, selon le calendrier
nOpen|Open Al Hidayat to keep your reminders going.|یاد دہانیاں جاری رکھنے کے لیے الہدایت کھولیں۔|Yaad dihaniyan jari rakhne ke liye Al Hidayat kholein.|স্মরণিকা চালু রাখতে আল হিদায়াত খুলুন।|افتح الهداية لتستمر تذكيراتك.|Ouvrez Al Hidayat pour que vos rappels continuent.
openNote|Reminders are set {n} days ahead. Open the app at least that often to keep them coming.|یاد دہانیاں {n} دن آگے تک لگائی جاتی ہیں۔ انہیں جاری رکھنے کے لیے اتنے دنوں میں ایک بار ایپ کھولیں۔|Yaad dihaniyan {n} din aage tak lagayi jati hain. Inhein jari rakhne ke liye itne dinon mein aik baar app kholein.|স্মরণিকা {n} দিন আগে পর্যন্ত সেট হয়। চালু রাখতে এর মধ্যে একবার অ্যাপ খুলুন।|تضبط التذكيرات لمدة {n} يوما. افتح التطبيق خلالها لتستمر.|Les rappels sont programmés {n} jours à l’avance. Ouvrez l’application au moins à ce rythme pour continuer à les recevoir.
keepOff|Keep offline|آف لائن رکھیں|Offline rakhein|অফলাইনে রাখুন|حفظ للاستماع دون إنترنت|Garder hors ligne
onPhone|Recitation saved on this phone|تلاوت اس فون پر محفوظ ہے|Tilawat is phone par mehfooz hai|তিলাওয়াত এই ফোনে সংরক্ষিত|التلاوة محفوظة على هذا الهاتف|Récitation enregistrée sur ce téléphone
saving|Saving {a} of {b}|{b} میں سے {a} محفوظ|{b} mein se {a} mehfooz|{b}টির মধ্যে {a}টি সংরক্ষণ|جار حفظ {a} من {b}|Enregistrement {a} sur {b}
facing|You are facing the Qibla|آپ قبلہ رخ ہیں|Aap qibla rukh hain|আপনি কিবলামুখী|أنت مستقبل القبلة|Vous êtes face à la Qibla
turnR|Turn right|دائیں مڑیں|Dayein murein|ডানে ঘুরুন|انعطف يمينا|Tournez à droite
turnL|Turn left|بائیں مڑیں|Bayein murein|বামে ঘুরুন|انعطف يسارا|Tournez à gauche
calib|If the needle drifts, move the phone in a figure of eight.|سوئی ہٹے تو فون کو 8 کی شکل میں گھمائیں۔|Sui hate to phone ko 8 ki shakal mein ghumayein.|কাঁটা সরে গেলে ফোনটি ৮-এর মতো ঘোরান।|إذا انحرفت الإبرة فحرك الهاتف على شكل الرقم ثمانية.|Si l’aiguille dérive, bougez le téléphone en forme de huit.
synced|Your ibadah, bookmarks, settings and membership are the same on the website and the app.|آپ کی عبادت، نشانات، ترتیبات اور ممبرشپ ویب سائٹ اور ایپ پر ایک جیسی ہیں۔|Aap ki ibadat, nishanat, settings aur membership website aur app par aik jaisi hain.|আপনার ইবাদত, বুকমার্ক, সেটিংস ও সদস্যপদ ওয়েবসাইট ও অ্যাপে একই।|عباداتك وعلاماتك وإعداداتك وعضويتك واحدة في الموقع والتطبيق.|Vos adorations, marque-pages, réglages et adhésion sont les mêmes sur le site et dans l’application.
onSite|Continue on the website|ویب سائٹ پر جاری رکھیں|Website par jari rakhein|ওয়েবসাইটে এগিয়ে যান|المتابعة على الموقع|Continuer sur le site
noServer|Accounts open when the website is connected. Everything else works now.|ویب سائٹ جڑنے پر اکاؤنٹس کھلیں گے۔ باقی سب ابھی کام کرتا ہے۔|Website connect hone par accounts khulenge. Baqi sab abhi kaam karta hai.|ওয়েবসাইট যুক্ত হলে অ্যাকাউন্ট খুলবে। বাকি সব এখনই কাজ করে।|تفتح الحسابات عند ربط الموقع، وكل ما عداها يعمل الآن.|Les comptes ouvriront quand le site sera connecté. Tout le reste fonctionne déjà.
noNet|No connection. Try again when you are online.|رابطہ نہیں۔ آن لائن ہونے پر دوبارہ کوشش کریں۔|Rabta nahi. Online hone par dobara koshish karein.|সংযোগ নেই। অনলাইনে এলে আবার চেষ্টা করুন।|لا يوجد اتصال. حاول عند توفر الإنترنت.|Pas de connexion. Réessayez une fois en ligne.
needIn|Sign in to buy books or become a member.|کتابیں خریدنے یا ممبر بننے کے لیے سائن ان کریں۔|Kitabein khareedne ya member banne ke liye sign in karein.|বই কিনতে বা সদস্য হতে সাইন ইন করুন।|سجل الدخول لشراء الكتب أو الاشتراك.|Connectez-vous pour acheter des livres ou devenir membre.
wHow|How to live it|اس پر عمل کیسے کریں|Is par amal kaise karein|কীভাবে পালন করবেন|كيف تعمل بها|Comment la vivre
wKnow|Good to know|جاننے کی بات|Jaanne ki baat|জেনে রাখুন|من المفيد أن تعلم|Bon à savoir
wAyah|From the Quran|قرآن سے|Quran se|কুরআন থেকে|من القرآن|Dans le Coran
wHadith|Read the hadith|حدیث پڑھیں|Hadees parhein|হাদিস পড়ুন|اقرأ الحديث|Lire le hadith
wDuas|Duas for this|اس کی دعائیں|Is ki duain|এর দোয়া|أدعيتها|Douas pour cela
wMore|More like this|اس جیسے مزید|Is jaise mazeed|এমন আরও|المزيد مثلها|Dans le même esprit
wDate|See the date in the calendar|تاریخ کیلنڈر میں دیکھیں|Tareekh calendar mein dekhein|ক্যালেন্ডারে তারিখ দেখুন|انظر التاريخ في التقويم|Voir la date dans le calendrier
wNote|Written with care from the Quran and authentic hadith. Practice differs between the schools, so ask a scholar you trust about your own case.|قرآن اور صحیح احادیث سے احتیاط کے ساتھ لکھا گیا۔ مذاہب میں عمل کا فرق ہے، اپنے معاملے میں معتبر عالم سے پوچھیں۔|Quran aur sahih ahadees se ehtiyat ke saath likha gaya. Mazahib mein amal ka farq hai, apne maamle mein motabar aalim se poochein.|কুরআন ও সহিহ হাদিস থেকে যত্নসহ লেখা। মাযহাবভেদে আমলে পার্থক্য আছে, নিজের বিষয়ে বিশ্বস্ত আলেমকে জিজ্ঞেস করুন।|كتبت بعناية من القرآن والحديث الصحيح. ويختلف العمل بين المذاهب، فاسأل عالما تثق به عن حالتك.|Écrit avec soin à partir du Coran et de hadiths authentiques. La pratique varie selon les écoles : pour votre cas, demandez à un savant de confiance.
nzIntro|Tell it how you pray, and it lays out your whole namaz: every rakah, every word, with its sound and meaning.|بتائیں آپ کیسے نماز پڑھتے ہیں، اور یہ آپ کی پوری نماز سامنے رکھ دے گا: ہر رکعت، ہر لفظ، آواز اور معنی کے ساتھ۔|Batayein aap kaise namaz parhte hain, aur yeh aap ki poori namaz saamne rakh dega: har rakat, har lafz, aawaz aur maani ke saath.|আপনি কীভাবে সালাত পড়েন বলুন, এটি আপনার পুরো সালাত সাজিয়ে দেবে: প্রতিটি রাকাত, প্রতিটি শব্দ, উচ্চারণ ও অর্থসহ।|أخبره كيف تصلي فيرتب لك صلاتك كاملة: كل ركعة وكل كلمة بصوتها ومعناها.|Dites-lui comment vous priez, et il déroule toute votre prière : chaque rakaa, chaque mot, avec le son et le sens.
nzYours|Your prayer|آپ کی نماز|Aap ki namaz|আপনার সালাত|صلاتك|Votre prière
nzWhich|Which prayer|کون سی نماز|Kaun si namaz|কোন সালাত|أي صلاة|Quelle prière
nzPart|Which part|کون سا حصہ|Kaun sa hissa|কোন অংশ|أي جزء|Quelle partie
nzSchool|School|مذہب|Mazhab|মাযহাব|المذهب|École
nz_h|Hanafi|حنفی|Hanafi|হানাফি|حنفي|Hanafite
nz_s|Shafi’i|شافعی|Shafi|শাফেয়ি|شافعي|Chafiite
nz_b|Hanbali|حنبلی|Hanbali|হাম্বলি|حنبلي|Hanbalite
nzWho|I am|میں ہوں|Main hoon|আমি|أنا|Je suis
nz_m|A man|مرد|Mard|পুরুষ|رجل|Un homme
nz_w|A woman|عورت|Aurat|নারী|امرأة|Une femme
nzHow|How I am praying|میں کیسے پڑھ رہا ہوں|Main kaise parh raha hoon|যেভাবে পড়ছি|كيف أصلي|Comment je prie
nzAlone|Alone|اکیلے|Akele|একা|منفردا|Seul
nzImam|Behind an imam|امام کے پیچھے|Imam ke peeche|ইমামের পেছনে|خلف إمام|Derrière un imam
nzTravel|I am travelling|میں سفر میں ہوں|Main safar mein hoon|আমি সফরে আছি|أنا مسافر|Je suis en voyage
nzTravelN|On a journey the four rakahs of fard become two.|سفر میں چار رکعت فرض دو ہو جاتے ہیں۔|Safar mein chaar rakat farz do ho jate hain.|সফরে চার রাকাত ফরজ দুই হয়ে যায়।|في السفر تقصر الرباعية المفروضة إلى ركعتين.|En voyage, les quatre rakaas obligatoires deviennent deux.
nzSurah|Surah for rakah {n}|رکعت {n} کی سورت|Rakat {n} ki surat|রাকাত {n}-এর সূরা|سورة الركعة {n}|Sourate de la rakaa {n}
u_fard|{n} fard|{n} فرض|{n} farz|{n} ফরজ|{n} فرض|{n} fard
u_before|{n} sunnah before|{n} سنت پہلے|{n} sunnat pehle|{n} সুন্নাত আগে|{n} سنة قبلية|{n} sunna avant
u_after|{n} sunnah after|{n} سنت بعد|{n} sunnat baad|{n} সুন্নাত পরে|{n} سنة بعدية|{n} sunna après
u_witr|{n} witr|{n} وتر|{n} witr|{n} বিতর|{n} وتر|{n} witr
u_nafl|{n} nafl|{n} نفل|{n} nafl|{n} নফল|{n} نافلة|{n} nafl
p_jumuah|Jumuah|جمعہ|Juma|জুমা|الجمعة|Vendredi
p_nafl|Nafl|نفل|Nafl|নফল|نافلة|Nafl
nzRakah|Rakah {a} of {b}|رکعت {a} از {b}|Rakat {a} az {b}|রাকাত {b}-এর {a}|الركعة {a} من {b}|Rakaa {a} sur {b}
nzAfter|After the prayer|نماز کے بعد|Namaz ke baad|সালাতের পরে|بعد الصلاة|Après la prière
nzStep|Step {a} of {b}|قدم {a} از {b}|Qadam {a} az {b}|ধাপ {b}-এর {a}|الخطوة {a} من {b}|Étape {a} sur {b}
pos_stand|Standing|قیام|Qiyam|কিয়াম|القيام|Debout
pos_raise|Hands raised|ہاتھ اٹھانا|Haath uthana|হাত তোলা|رفع اليدين|Mains levées
pos_ruku|Ruku|رکوع|Ruku|রুকু|الركوع|Inclinaison
pos_sujud|Sujud|سجدہ|Sajda|সিজদা|السجود|Prosternation
pos_sit|Sitting|بیٹھنا|Baithna|বৈঠক|الجلوس|Position assise
pos_final|Last sitting|آخری بیٹھک|Aakhri baithak|শেষ বৈঠক|الجلوس الأخير|Dernière position assise
pos_right|Salam to the right|دائیں سلام|Dayein salam|ডানে সালাম|التسليم يمينا|Salam à droite
pos_left|Salam to the left|بائیں سلام|Bayein salam|বামে সালাম|التسليم يسارا|Salam à gauche
nzGuide|Guide me through it|ساتھ ساتھ چلائیں|Saath saath chalayein|সঙ্গে নিয়ে চলুন|أرشدني خطوة خطوة|Guidez-moi pas à pas
nzHear|Hear it|سنیں|Sunein|শুনুন|استمع|Écouter
nzMean|Say the meaning aloud too|معنی بھی بول کر سنائیں|Maani bhi bol kar sunayein|অর্থও শুনিয়ে দিন|اقرأ المعنى أيضا|Dire aussi le sens à voix haute
nzPace|Pause between steps|قدموں کے درمیان وقفہ|Qadmon ke darmiyan waqfa|ধাপের মাঝে বিরতি|الوقفة بين الخطوات|Pause entre les étapes
nz_p0|Short|مختصر|Mukhtasar|ছোট|قصيرة|Courte
nz_p1|Calm|پرسکون|Pur-sukoon|শান্ত|هادئة|Calme
nz_p2|Long|لمبا|Lamba|দীর্ঘ|طويلة|Longue
nzTimes|{n} times|{n} بار|{n} baar|{n} বার|{n} مرات|{n} fois
nzAloud|A man praying alone may recite this aloud.|اکیلا مرد اسے بلند آواز سے پڑھ سکتا ہے۔|Akela mard ise buland aawaz se parh sakta hai.|একা পুরুষ এটি জোরে পড়তে পারেন।|للرجل المنفرد أن يجهر هنا.|Un homme qui prie seul peut réciter ceci à voix haute.
nzQuiet|Recite this quietly.|اسے آہستہ پڑھیں۔|Ise aahista parhein.|এটি নীরবে পড়ুন।|اقرأ هنا سرا.|Récitez ceci à voix basse.
vOwn|Recorded for Al Hidayat by a reciter|الہدایت کے لیے قاری کی آواز|Al Hidayat ke liye qari ki aawaz|আল হিদায়াতের জন্য কারীর কণ্ঠ|بصوت قارئ سجل للهداية|Enregistré pour Al Hidayat par un récitateur
vQari|Recited by {n}|تلاوت: {n}|Tilawat: {n}|তিলাওয়াত: {n}|تلاوة {n}|Récité par {n}
vComp|Computer voice. Use it to follow along, and learn the exact sound from a teacher.|کمپیوٹر کی آواز۔ ساتھ چلنے کے لیے ہے، صحیح ادائیگی استاد سے سیکھیں۔|Computer ki aawaz. Saath chalne ke liye hai, sahih adaigi ustad se seekhein.|কম্পিউটারের কণ্ঠ। অনুসরণের জন্য, সঠিক উচ্চারণ শিক্ষকের কাছে শিখুন।|صوت آلي للمتابعة، وتعلم النطق الصحيح من معلم.|Voix d’ordinateur. Servez-vous-en pour suivre, et apprenez le son exact auprès d’un enseignant.
vNone|This device has no Arabic voice, so read these words from the screen. The Quran parts still play.|اس فون میں عربی آواز نہیں، اس لیے یہ الفاظ سکرین سے پڑھیں۔ قرآن کی تلاوت چلتی رہے گی۔|Is device mein Arabi aawaz nahi, is liye yeh alfaaz screen se parhein. Quran ki tilawat chalti rahegi.|এই ডিভাইসে আরবি কণ্ঠ নেই, তাই স্ক্রিন দেখে পড়ুন। কুরআনের অংশ বাজবে।|لا يوجد صوت عربي في هذا الجهاز، فاقرأ هذه الكلمات من الشاشة. وتلاوة القرآن تعمل.|Cet appareil n’a pas de voix arabe : lisez ces mots à l’écran. Les parties du Coran restent audibles.
nzMat|How to read the mat|جائے نماز کیسے پڑھیں|Jaye-namaz kaise parhein|জায়নামাজ কীভাবে পড়বেন|كيف تقرأ السجادة|Comment lire le tapis
nzMatT|We draw no people, so the mat shows you. The marks are where your body rests, and the star at the side shows how high your head is.|ہم انسان کی تصویر نہیں بناتے، اس لیے جائے نماز بتاتی ہے۔ نشان وہ جگہیں ہیں جہاں جسم ٹکتا ہے، اور پہلو کا ستارہ سر کی اونچائی بتاتا ہے۔|Hum insan ki tasveer nahi banate, is liye jaye-namaz batati hai. Nishan woh jaghein hain jahan jism tikta hai, aur pehlu ka sitara sar ki oonchai batata hai.|আমরা মানুষের ছবি আঁকি না, তাই জায়নামাজ দেখিয়ে দেয়। চিহ্নগুলো শরীর ঠেকার জায়গা, পাশের তারা মাথার উচ্চতা দেখায়।|لا نرسم إنسانا، فالسجادة ترشدك. العلامات مواضع الجسد، والنجمة الجانبية تبين ارتفاع الرأس.|Nous ne dessinons pas de personnes, alors c’est le tapis qui montre. Les marques sont les endroits où votre corps se pose, et l’étoile sur le côté indique la hauteur de votre tête.
m_feet|Feet|پیر|Pair|পা|القدمان|Pieds
m_knees|Knees|گھٹنے|Ghutne|হাঁটু|الركبتان|Genoux
m_hands|Hands|ہاتھ|Haath|হাত|اليدان|Mains
m_head|Forehead|پیشانی|Peshani|কপাল|الجبهة|Front
nzWhole|The whole prayer, word by word|پوری نماز، لفظ بہ لفظ|Poori namaz, lafz ba lafz|পুরো সালাত, শব্দে শব্দে|الصلاة كاملة كلمة كلمة|Toute la prière, mot à mot
nzMissed|If you miss something|اگر کچھ چھوٹ جائے|Agar kuch chhoot jaye|কিছু ছুটে গেলে|إن نسيت شيئا|Si vous oubliez quelque chose
nzNote|For learning and practice, before you pray. In the namaz itself, leave the phone and stand before Allah.|یہ سیکھنے اور مشق کے لیے ہے، نماز سے پہلے۔ نماز میں فون چھوڑ کر اللہ کے سامنے کھڑے ہوں۔|Yeh seekhne aur mashq ke liye hai, namaz se pehle. Namaz mein phone chhor kar Allah ke saamne khare hon.|এটি শেখা ও অনুশীলনের জন্য, সালাতের আগে। সালাতে ফোন রেখে আল্লাহর সামনে দাঁড়ান।|هذا للتعلم والتدرب قبل الصلاة. أما في الصلاة فاترك الهاتف وقف بين يدي الله.|Pour apprendre et s’exercer, avant de prier. Pendant la prière elle-même, laissez le téléphone et tenez-vous devant Allah.
nzMaliki|The Maliki way of praying differs in several places and is not here yet. Please learn it from a Maliki teacher.|مالکی طریقہ کئی جگہ مختلف ہے اور ابھی یہاں نہیں۔ اسے مالکی استاد سے سیکھیں۔|Maliki tareeqa kai jagah mukhtalif hai aur abhi yahan nahi. Ise Maliki ustad se seekhein.|মালিকি পদ্ধতি কয়েক জায়গায় ভিন্ন এবং এখনো এখানে নেই। মালিকি শিক্ষকের কাছে শিখুন।|صفة الصلاة عند المالكية تختلف في مواضع وليست هنا بعد، فتعلمها من معلم مالكي.|La manière malikite de prier diffère sur plusieurs points et n’est pas encore ici. Apprenez-la auprès d’un enseignant malikite.
nzWitrS|In the Shafi’i school the qunoot of witr is read in the second half of Ramadan.|شافعی مذہب میں وتر کی قنوت رمضان کے دوسرے نصف میں پڑھی جاتی ہے۔|Shafi mazhab mein witr ki qunoot Ramzan ke doosre nisf mein parhi jati hai.|শাফেয়ি মাযহাবে বিতরের কুনুত রমজানের দ্বিতীয়ার্ধে পড়া হয়।|عند الشافعية يقنت في الوتر في النصف الثاني من رمضان.|Chez les chafiites, le qounout du witr se récite dans la seconde moitié du Ramadan.
nzDone|May Allah accept your prayer.|اللہ آپ کی نماز قبول فرمائے۔|Allah aap ki namaz qubool farmaye.|আল্লাহ আপনার সালাত কবুল করুন।|تقبل الله صلاتك.|Qu’Allah accepte votre prière.
nzFrom|From the practice of the schools|مذاہب کے معمول سے|Mazahib ke mamool se|মাযহাবের আমল থেকে|من عمل المذاهب|Selon la pratique des écoles
exitHome|Back to home|ہوم پر واپس|Home par wapas|হোমে ফিরুন|العودة إلى الرئيسية|Retour à l’accueil
exitApp|Close Al Hidayat?|الہدایت بند کریں؟|Al Hidayat band karein?|আল হিদায়াত বন্ধ করবেন?|هل تغلق الهداية؟|Fermer Al Hidayat ?
exitAppT|Your reminders keep working after you close it.|بند کرنے کے بعد بھی یاد دہانیاں چلتی رہیں گی۔|Band karne ke baad bhi yaad dihaniyan chalti rahengi.|বন্ধ করার পরও স্মরণিকা চলবে।|تستمر تذكيراتك بعد الإغلاق.|Vos rappels continuent de fonctionner après la fermeture.
stay|Stay|رہیں|Rahein|থাকুন|البقاء|Rester
langNow|Language changed|زبان بدل گئی|Zaban badal gayi|ভাষা বদলেছে|تم تغيير اللغة|Langue changée
byeT|Do you want to leave Al Hidayat?|کیا آپ الہدایت سے جانا چاہتے ہیں؟|Kya aap Al Hidayat se jana chahte hain?|আপনি কি আল হিদায়াত ছেড়ে যেতে চান?|هل تريد الخروج من الهداية؟|Voulez-vous quitter Al Hidayat ?
byeTake|Take this verse with you|یہ آیت ساتھ لے جائیں|Yeh ayat saath le jayein|এই আয়াতটি সঙ্গে নিয়ে যান|خذ هذه الآية معك|Emportez ce verset avec vous
byeEnd|Fi amanillah. May Allah keep you in His care.|فی امان اللہ۔ اللہ آپ کو اپنی حفاظت میں رکھے۔|Fi amanillah. Allah aap ko apni hifazat mein rakhe.|ফি আমানিল্লাহ। আল্লাহ আপনাকে তাঁর হেফাজতে রাখুন।|في أمان الله، حفظك الله ورعاك.|Fi amanillah. Qu’Allah vous garde sous Sa protection.
byeClose|You can close this page now.|اب آپ یہ صفحہ بند کر سکتے ہیں۔|Ab aap yeh page band kar sakte hain.|এখন এই পাতা বন্ধ করতে পারেন।|يمكنك إغلاق هذه الصفحة الآن.|Vous pouvez maintenant fermer cette page.
getApp|Get the app|ایپ حاصل کریں|App hasil karein|অ্যাপ নিন|احصل على التطبيق|Obtenir l’application
gaT|The Al Hidayat app, made for your phone|الہدایت ایپ، آپ کے فون کے لیے|Al Hidayat app, aap ke phone ke liye|আল হিদায়াত অ্যাপ, আপনার ফোনের জন্য|تطبيق الهداية، صمم لهاتفك|L’application Al Hidayat, faite pour votre téléphone
gaP|The website works everywhere. The app adds what only a phone can do.|ویب سائٹ ہر جگہ چلتی ہے۔ ایپ وہ دیتی ہے جو صرف فون کر سکتا ہے۔|Website har jagah chalti hai. App woh deti hai jo sirf phone kar sakta hai.|ওয়েবসাইট সবখানে চলে। অ্যাপ দেয় যা শুধু ফোন পারে।|الموقع يعمل في كل مكان، والتطبيق يضيف ما لا يقدر عليه إلا الهاتف.|Le site marche partout. L’application ajoute ce que seul un téléphone peut faire.
ga1|A reminder for every prayer|ہر نماز کی یاد دہانی|Har namaz ki yaad dihani|প্রতি সালাতের স্মরণিকা|تذكير بكل صلاة|Un rappel pour chaque prière
ga1T|Also for morning and evening adhkar, Surah al-Kahf on Friday, sunnah fasts and holy days. It works without internet.|صبح شام کے اذکار، جمعہ کو سورۃ الکہف، مسنون روزوں اور خاص دنوں کے لیے بھی۔ انٹرنیٹ کے بغیر چلتی ہے۔|Subah shaam ke azkar, Juma ko Surah al-Kahf, masnoon rozon aur khaas dinon ke liye bhi. Internet ke baghair chalti hai.|সকাল-সন্ধ্যার যিকির, জুমায় সূরা কাহফ, সুন্নাত রোজা ও বিশেষ দিনের জন্যও। ইন্টারনেট ছাড়াই চলে।|وكذلك لأذكار الصباح والمساء وسورة الكهف يوم الجمعة وصيام السنة والأيام المباركة، دون إنترنت.|Aussi pour les adhkar du matin et du soir, la sourate al-Kahf le vendredi, les jeûnes de la sunna et les jours sacrés. Sans internet.
ga2|Quran without internet|انٹرنیٹ کے بغیر قرآن|Internet ke baghair Quran|ইন্টারনেট ছাড়া কুরআন|القرآن دون إنترنت|Le Coran sans internet
ga2T|The whole text is on your phone, and you can keep recitations to listen offline.|پورا متن فون میں ہے، اور تلاوت آف لائن سننے کے لیے محفوظ کر سکتے ہیں۔|Poora matan phone mein hai, aur tilawat offline sunne ke liye mehfooz kar sakte hain.|পুরো পাঠ ফোনেই আছে, আর তিলাওয়াত অফলাইনে শোনার জন্য রাখা যায়।|النص كاملا على هاتفك، ويمكنك حفظ التلاوات لسماعها دون اتصال.|Tout le texte est sur votre téléphone, et vous pouvez garder des récitations hors ligne.
ga3|A live Qibla compass|چلتا ہوا قبلہ کمپاس|Chalta hua Qibla compass|সরাসরি কিবলা কম্পাস|بوصلة قبلة حية|Une boussole Qibla en direct
ga3T|Turn your phone and it shows when you face the Kaaba.|فون گھمائیں، کعبہ رخ ہونے پر بتا دے گا۔|Phone ghumayein, Kaaba rukh hone par bata dega.|ফোন ঘোরান, কাবামুখী হলে জানিয়ে দেবে।|أدر هاتفك فيخبرك حين تستقبل الكعبة.|Tournez le téléphone : il indique quand vous êtes face à la Kaaba.
ga4|Everything stays together|سب کچھ ایک ساتھ|Sab kuch aik saath|সবকিছু একসঙ্গে|كل شيء متزامن|Tout reste ensemble
ga4T|Sign in once, and your ibadah, bookmarks and membership are the same here and there.|ایک بار سائن ان کریں، عبادت، نشانات اور ممبرشپ دونوں جگہ ایک جیسی۔|Aik baar sign in karein, ibadat, nishanat aur membership dono jagah aik jaisi.|একবার সাইন ইন করুন, ইবাদত, বুকমার্ক ও সদস্যপদ দুই জায়গায় একই।|سجل الدخول مرة، فتبقى عباداتك وعلاماتك وعضويتك واحدة هنا وهناك.|Connectez-vous une fois : vos adorations, marque-pages et adhésion sont les mêmes partout.
`;
type Key = 'storiesAll' | 'others' | 'passage' | 'passageNote' | 'markRead' | 'read' | 'readOf' | 'peaceF' | 'changePw' | 'curPw' | 'newPw' | 'save' | 'saved' | 'synced';
export const S2 = Object.fromEntries(RAW.trim().split('\n').map((l) => { const [k, ...t] = l.split('|'); if (t.length !== 6) throw new Error(`strings2: ${k}`); return [k, t]; })) as Record<Key, T6> & Record<string, T6>;

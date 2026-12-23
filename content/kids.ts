import type { T6 } from '../lib/i18n';
/**
 * The kids corner. A day is saved as one number: bit 0 is the first habit in HABITS, bit 1 the second, and so on.
 * Never change the order of HABITS; add new ones at the end. English | Urdu | Roman Urdu | Bengali | Arabic | French.
 */
export type Grow = 'flower' | 'tree' | 'lantern' | 'star' | 'bush';
const six = (s: string) => { const p = s.split('|').map((x) => x.trim()); if (p.length !== 6 || p.some((x) => !x)) throw new Error(`kids: ${s.slice(0, 50)}`); return p as T6; };
const rows = (s: string) => s.trim().split('\n');
export const HABITS: { icon: string; grow: Grow; name: T6 }[] = rows(`
morning,flower~I said the waking dua|میں نے جاگنے کی دعا پڑھی|Maine jaagne ki dua parhi|আমি ঘুম থেকে ওঠার দোয়া পড়েছি|قلت دعاء الاستيقاظ|J’ai dit la doua du réveil
wudu,bush~I brushed my teeth and washed|میں نے دانت صاف کیے اور ہاتھ منہ دھویا|Maine daant saaf kiye aur haath munh dhoya|আমি দাঁত মেজে হাত-মুখ ধুয়েছি|نظفت أسناني واغتسلت|Je me suis brossé les dents et lavé
home,lantern~I said salam to my family|میں نے گھر والوں کو سلام کیا|Maine ghar walon ko salam kiya|আমি পরিবারকে সালাম দিয়েছি|سلمت على أهلي|J’ai dit salam à ma famille
food,flower~I said Bismillah before eating|میں نے کھانے سے پہلے بسم اللہ کہی|Maine khane se pehle Bismillah kahi|আমি খাওয়ার আগে বিসমিল্লাহ বলেছি|سميت الله قبل الأكل|J’ai dit Bismillah avant de manger
salah,tree~I prayed|میں نے نماز پڑھی|Maine namaz parhi|আমি সালাত পড়েছি|صليت|J’ai prié
quran,star~I read or listened to some Quran|میں نے کچھ قرآن پڑھا یا سنا|Maine kuch Quran parha ya suna|আমি কিছু কুরআন পড়েছি বা শুনেছি|قرأت أو سمعت شيئا من القرآن|J’ai lu ou écouté un peu de Coran
family,lantern~I helped at home|میں نے گھر میں مدد کی|Maine ghar mein madad ki|আমি ঘরে সাহায্য করেছি|ساعدت في البيت|J’ai aidé à la maison
zakat,lantern~I shared something|میں نے کوئی چیز بانٹی|Maine koi cheez baanti|আমি কিছু ভাগ করে নিয়েছি|شاركت شيئا مع غيري|J’ai partagé quelque chose
recite,star~I told the truth|میں نے سچ بولا|Maine sach bola|আমি সত্য বলেছি|قلت الصدق|J’ai dit la vérité
journey,bush~I tidied my things|میں نے اپنی چیزیں سمیٹیں|Maine apni cheezein sametin|আমি নিজের জিনিস গুছিয়েছি|رتبت أغراضي|J’ai rangé mes affaires
sleep,flower~I said the sleeping dua|میں نے سونے کی دعا پڑھی|Maine sone ki dua parhi|আমি ঘুমের দোয়া পড়েছি|قلت دعاء النوم|J’ai dit la doua du coucher
heart,star~I thanked Allah for three things|میں نے تین چیزوں پر اللہ کا شکر کیا|Maine teen cheezon par Allah ka shukr kiya|আমি তিনটি জিনিসের জন্য আল্লাহর শোকর করেছি|شكرت الله على ثلاثة أشياء|J’ai remercié Allah pour trois choses
`).map((l) => { const [h, t] = l.split('~'), [icon, grow] = h.split(','); return { icon, grow: grow as Grow, name: six(t) }; });
export type Age = 'a' | 'b' | 'c';
export const AGES: Record<Age, { name: T6; habits: number[] }> = {
  a: { name: ['4 to 6 years', '4 سے 6 سال', '4 se 6 saal', '৪ থেকে ৬ বছর', 'من ٤ إلى ٦ سنوات', '4 à 6 ans'], habits: [0, 1, 3, 7, 10] },
  b: { name: ['7 to 9 years', '7 سے 9 سال', '7 se 9 saal', '৭ থেকে ৯ বছর', 'من ٧ إلى ٩ سنوات', '7 à 9 ans'], habits: [0, 2, 3, 4, 6, 10] },
  c: { name: ['10 to 12 years', '10 سے 12 سال', '10 se 12 saal', '১০ থেকে ১২ বছর', 'من ١٠ إلى ١٢ سنة', '10 à 12 ans'], habits: [0, 3, 4, 5, 6, 8, 11] },
};
/** One short dua each week: id in duas-hadith.json, pronunciation in English and Bengali letters. */
export const KID_DUAS: { id: string; ro: string; bn: string }[] = [
  { id: 'h4', ro: 'Bismika Allahumma amutu wa ahya', bn: 'বিসমিকা আল্লাহুম্মা আমূতু ওয়া আহইয়া' },
  { id: 'h5', ro: 'Alhamdu lillahil-ladhi ahyana ba\'da ma amatana wa ilayhin-nushur', bn: 'আলহামদু লিল্লাহিল্লাযী আহইয়ানা বা\'দা মা আমাতানা ওয়া ইলাইহিন নুশূর' },
  { id: 'h6', ro: 'Bismillahi tawakkaltu \'alallah, la hawla wa la quwwata illa billah', bn: 'বিসমিল্লাহি তাওয়াক্কালতু আলাল্লাহ, লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ' },
  { id: 'h11', ro: 'Allahummaf-tah li abwaba rahmatik', bn: 'আল্লাহুম্মাফতাহ লী আবওয়াবা রাহমাতিক' },
  { id: 'h9', ro: 'Alhamdu lillahil-ladhi at\'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah', bn: 'আলহামদু লিল্লাহিল্লাযী আতআমানী হাযা ওয়া রাযাকানীহি মিন গাইরি হাওলিম মিন্নী ওয়া লা কুওয়াহ' },
  { id: 'h19', ro: 'Allahumma a\'inni \'ala dhikrika wa shukrika wa husni \'ibadatik', bn: 'আল্লাহুম্মা আইন্নী আলা যিকরিকা ওয়া শুকরিকা ওয়া হুসনি ইবাদাতিক' },
  { id: 'h3', ro: 'Allahumma inni as\'aluka \'ilman nafi\'a, wa rizqan tayyiba, wa \'amalan mutaqabbala', bn: 'আল্লাহুম্মা ইন্নী আসআলুকা ইলমান নাফিআ, ওয়া রিযকান তায়্যিবা, ওয়া আমালান মুতাকাব্বালা' },
];
/** A small real task for each day. */
export const MISSIONS: T6[] = rows(`
Share something you like today.|آج اپنی پسند کی کوئی چیز بانٹیں۔|Aaj apni pasand ki koi cheez baantein.|আজ তোমার পছন্দের কিছু ভাগ করে নাও।|شارك اليوم شيئا تحبه.|Partage aujourd’hui quelque chose que tu aimes.
Call or visit your grandparents, and make dua for them.|دادا دادی یا نانا نانی کو فون کریں یا ملیں، اور ان کے لیے دعا کریں۔|Dada dadi ya nana nani ko phone karein ya milein, aur un ke liye dua karein.|দাদা-দাদি বা নানা-নানিকে ফোন করো বা দেখা করো, আর তাঁদের জন্য দোয়া করো।|اتصل بجديك أو زرهما وادع لهما.|Appelle tes grands-parents ou va les voir, et fais une doua pour eux.
Say something kind to everyone at home.|گھر میں سب سے کوئی اچھی بات کہیں۔|Ghar mein sab se koi achhi baat kahein.|ঘরের সবাইকে একটি সুন্দর কথা বলো।|قل كلمة طيبة لكل من في البيت.|Dis quelque chose de gentil à chacun à la maison.
Water a plant.|کسی پودے کو پانی دیں۔|Kisi paude ko paani dein.|একটি গাছে পানি দাও।|اسق نبتة.|Arrose une plante.
Help carry the shopping or clear the table.|سودا اٹھانے یا دسترخوان سمیٹنے میں مدد کریں۔|Sauda uthane ya dastarkhwan sametne mein madad karein.|বাজার বহন বা টেবিল গোছাতে সাহায্য করো।|ساعد في حمل الأغراض أو ترتيب المائدة.|Aide à porter les courses ou à débarrasser la table.
Give a toy or book you no longer use.|کوئی کھلونا یا کتاب دیں جو آپ استعمال نہیں کرتے۔|Koi khilona ya kitab dein jo aap istemal nahi karte.|যে খেলনা বা বই আর ব্যবহার করো না তা দান করো।|تبرع بلعبة أو كتاب لم تعد تستعمله.|Donne un jouet ou un livre que tu n’utilises plus.
If someone is alone, sit with them or play with them.|کوئی اکیلا ہو تو اس کے ساتھ بیٹھیں یا کھیلیں۔|Koi akela ho to us ke saath baithein ya khelein.|কেউ একা থাকলে তার সঙ্গে বসো বা খেলো।|إن كان أحد وحيدا فاجلس أو العب معه.|Si quelqu’un est seul, assieds-toi ou joue avec lui.
Pick up litter with a grown-up.|کسی بڑے کے ساتھ مل کر کچرا اٹھائیں۔|Kisi bare ke saath mil kar kachra uthayein.|বড় কারও সঙ্গে মিলে ময়লা তোলো।|اجمع المهملات مع شخص كبير.|Ramasse des déchets avec un adulte.
Say sorry first if you had an argument.|جھگڑا ہوا ہو تو پہلے آپ معافی مانگیں۔|Jhagra hua ho to pehle aap maafi maangein.|ঝগড়া হলে আগে তুমি ক্ষমা চাও।|إن تشاجرت فكن أول من يعتذر.|En cas de dispute, demande pardon en premier.
Tell someone one thing you learned about a prophet.|کسی کو ایک نبی کے بارے میں سیکھی ہوئی بات بتائیں۔|Kisi ko aik nabi ke baare mein seekhi hui baat batayein.|কোনো নবী সম্পর্কে শেখা একটি কথা কাউকে বলো।|أخبر أحدا بشيء تعلمته عن نبي.|Raconte à quelqu’un une chose apprise sur un prophète.
`).map(six);
const K = `
kids|Kids corner|بچوں کا گوشہ|Bachon ka gosha|ছোটদের কোণ|ركن الأطفال|Le coin des enfants
kSub|Little good deeds, every day|ہر روز چھوٹی چھوٹی نیکیاں|Har roz chhoti chhoti nekiyan|প্রতিদিন ছোট ছোট ভালো কাজ|أعمال طيبة صغيرة كل يوم|De petites bonnes actions, chaque jour
kIntro|Children learn a few good habits each day, and every deed makes their garden grow. A parent sets it up.|بچے ہر روز چند اچھی عادتیں سیکھتے ہیں، اور ہر نیکی سے ان کا باغ بڑھتا ہے۔ اسے والدین ترتیب دیتے ہیں۔|Bachay har roz chand achhi aadatein seekhte hain, aur har neki se un ka bagh barhta hai. Ise walidain tarteeb dete hain.|শিশুরা প্রতিদিন কয়েকটি ভালো অভ্যাস শেখে, আর প্রতিটি ভালো কাজে তাদের বাগান বড় হয়। অভিভাবক এটি সাজিয়ে দেন।|يتعلم الأطفال كل يوم عادات طيبة قليلة، وكل عمل ينمي حديقتهم. ويقوم الوالدان بإعدادها.|Les enfants apprennent chaque jour quelques bonnes habitudes, et chaque action fait grandir leur jardin. Un parent le prépare.
kStart|Parents, start here|والدین، یہاں سے شروع کریں|Walidain, yahan se shuru karein|অভিভাবক, এখান থেকে শুরু করুন|أيها الوالدان، ابدآ من هنا|Parents, commencez ici
kGarden|{n}’s garden|{n} کا باغ|{n} ka bagh|{n}-এর বাগান|حديقة {n}|Le jardin de {n}
kDeeds|Good deeds: {n}|نیکیاں: {n}|Nekiyan: {n}|ভালো কাজ: {n}|أعمال طيبة: {n}|Bonnes actions : {n}
kToday|My day|میرا دن|Mera din|আমার দিন|يومي|Ma journée
kTap|Tap what you did today|آج جو کیا اسے چھوئیں|Aaj jo kiya use chhuein|আজ যা করেছ তাতে চাপ দাও|المس ما فعلته اليوم|Touche ce que tu as fait aujourd’hui
kAll|Ma sha Allah, all done! Now go and play. See you tomorrow.|ما شاء اللہ، سب ہو گیا! اب جا کر کھیلیں۔ کل ملتے ہیں۔|Ma sha Allah, sab ho gaya! Ab ja kar khelein. Kal milte hain.|মা শা আল্লাহ, সব হয়ে গেছে! এবার খেলতে যাও। কাল দেখা হবে।|ما شاء الله، أتممت كل شيء! اذهب والعب الآن، ونراك غدا.|Ma cha Allah, tout est fait ! Va jouer maintenant. À demain.
kRest|A missed day never hurts your garden. Just start again.|کوئی دن رہ جائے تو باغ کو کچھ نہیں ہوتا۔ بس پھر شروع کریں۔|Koi din reh jaye to bagh ko kuch nahi hota. Bas phir shuru karein.|কোনো দিন বাদ গেলে বাগানের ক্ষতি হয় না। আবার শুরু করো।|اليوم الفائت لا يضر حديقتك. ابدأ من جديد فحسب.|Un jour manqué n’abîme jamais ton jardin. Recommence, c’est tout.
kDua|Dua of the week|اس ہفتے کی دعا|Is hafte ki dua|এই সপ্তাহের দোয়া|دعاء الأسبوع|La doua de la semaine
kKnow|I know it by heart|مجھے زبانی یاد ہے|Mujhe zabani yaad hai|আমার মুখস্থ আছে|حفظته|Je la connais par cœur
kMission|Kindness mission|نیکی کا مشن|Neki ka mission|ভালো কাজের মিশন|مهمة اللطف|Mission gentillesse
kLearn|Learn together|مل کر سیکھیں|Mil kar seekhein|একসঙ্গে শিখি|نتعلم معا|Apprendre ensemble
kStory|Bedtime story|سونے سے پہلے کہانی|Sone se pehle kahani|ঘুমের আগের গল্প|قصة قبل النوم|Histoire du soir
kParent|Parent area|والدین کا حصہ|Walidain ka hissa|অভিভাবকের অংশ|ركن الوالدين|Espace parents
kGate|For parents. How much is {a} × {b}?|والدین کے لیے۔ {a} × {b} کتنے ہوتے ہیں؟|Walidain ke liye. {a} × {b} kitne hote hain?|অভিভাবকের জন্য। {a} × {b} কত?|للوالدين. كم يساوي {a} × {b}؟|Pour les parents. Combien font {a} × {b} ?
kGateNo|That is not it. Ask a parent to help.|یہ درست نہیں۔ والدین سے مدد لیں۔|Yeh durust nahi. Walidain se madad lein.|এটি ঠিক নয়। অভিভাবকের সাহায্য নাও।|ليس صحيحا. اطلب مساعدة أحد والديك.|Ce n’est pas ça. Demande à un parent.
kOpen|Open|کھولیں|Kholein|খুলুন|افتح|Ouvrir
kAdd|Add a child|بچہ شامل کریں|Bacha shamil karein|শিশু যোগ করুন|أضف طفلا|Ajouter un enfant
kName|Nickname|پیار کا نام|Pyar ka naam|ডাকনাম|اسم الدلع|Surnom
kNameN|Use a nickname, not a full name.|پیار کا نام لکھیں، پورا نام نہیں۔|Pyar ka naam likhein, poora naam nahi.|ডাকনাম লিখুন, পুরো নাম নয়।|اكتب اسم الدلع لا الاسم الكامل.|Mettez un surnom, pas un nom complet.
kAge|Age group|عمر|Umar|বয়স|الفئة العمرية|Tranche d’âge
kHabits|Habits for each day|روز کی عادتیں|Roz ki aadatein|প্রতিদিনের অভ্যাস|عادات كل يوم|Habitudes de chaque jour
kReward|A reward you will give|انعام جو آپ دیں گے|Inaam jo aap denge|যে পুরস্কার আপনি দেবেন|مكافأة ستقدمها|Une récompense que vous donnerez
kRewardE|For example, a trip to the park|مثلاً پارک کی سیر|Maslan park ki sair|যেমন পার্কে বেড়ানো|مثلا نزهة في الحديقة|Par exemple, une sortie au parc
kEvery|After how many good deeds|کتنی نیکیوں کے بعد|Kitni nekiyon ke baad|কতটি ভালো কাজের পর|بعد كم عمل طيب|Après combien de bonnes actions
kLeft|{n} more good deeds until: {r}|{r} تک {n} نیکیاں باقی|{r} tak {n} nekiyan baqi|{r} পর্যন্ত আর {n}টি ভালো কাজ|بقي {n} من الأعمال الطيبة حتى: {r}|Encore {n} bonnes actions avant : {r}
kEarned|You reached it! Ask your parents for: {r}|آپ پہنچ گئے! والدین سے کہیں: {r}|Aap pohanch gaye! Walidain se kahein: {r}|তুমি পৌঁছে গেছ! অভিভাবককে বলো: {r}|وصلت! اطلب من والديك: {r}|Tu as réussi ! Demande à tes parents : {r}
kWeek|Last 7 days|پچھلے 7 دن|Pichhle 7 din|গত ৭ দিন|آخر ٧ أيام|Les 7 derniers jours
kHear|Listen|سنیں|Sunein|শুনুন|استمع|Écouter
kSave|Save|محفوظ کریں|Mehfooz karein|সংরক্ষণ করুন|حفظ|Enregistrer
kRemove|Remove this child|اس بچے کو ہٹائیں|Is bachay ko hatayein|এই শিশুকে সরান|احذف هذا الطفل|Retirer cet enfant
kSure|Remove {n} from this list?|{n} کو فہرست سے ہٹائیں؟|{n} ko fehrist se hatayein?|{n}-কে তালিকা থেকে সরাবেন?|هل تحذف {n} من القائمة؟|Retirer {n} de cette liste ?
kSafe|No ads, no chat and nothing to buy here. We save only the nickname, age group and good deeds, and only you can see them.|یہاں نہ اشتہار ہیں، نہ چیٹ، نہ خریداری۔ ہم صرف پیار کا نام، عمر کا گروپ اور نیکیاں محفوظ کرتے ہیں، اور انہیں صرف آپ دیکھتے ہیں۔|Yahan na ishtihar hain, na chat, na khareedari. Hum sirf pyar ka naam, umar ka group aur nekiyan mehfooz karte hain, aur inhein sirf aap dekhte hain.|এখানে বিজ্ঞাপন, চ্যাট বা কেনাকাটা নেই। আমরা শুধু ডাকনাম, বয়সের দল ও ভালো কাজ সংরক্ষণ করি, আর তা শুধু আপনিই দেখেন।|لا إعلانات هنا ولا محادثات ولا مشتريات. نحفظ اسم الدلع والفئة العمرية والأعمال الطيبة فقط، ولا يراها غيرك.|Ni publicité, ni messagerie, ni achat ici. Nous gardons seulement le surnom, la tranche d’âge et les bonnes actions, et vous seul les voyez.
kHeart|Praise the effort, and remind them we do good for Allah, not for points.|کوشش کی تعریف کریں، اور یاد دلائیں کہ ہم نیکی اللہ کے لیے کرتے ہیں، نمبروں کے لیے نہیں۔|Koshish ki tareef karein, aur yaad dilayein ke hum neki Allah ke liye karte hain, numberon ke liye nahi.|চেষ্টার প্রশংসা করুন, আর মনে করিয়ে দিন আমরা আল্লাহর জন্য ভালো কাজ করি, পয়েন্টের জন্য নয়।|امدحا الجهد، وذكراهم أننا نعمل الخير لله لا للنقاط.|Félicitez l’effort, et rappelez que l’on fait le bien pour Allah, pas pour des points.
`;
export const KT = Object.fromEntries(rows(K).map((l) => { const i = l.indexOf('|'); return [l.slice(0, i), six(l.slice(i + 1))]; })) as Record<string, T6>;
/** Shown when someone is about to leave: a verse to take along. */
export const FAREWELL: [number, number][] = [[13, 28], [2, 152], [94, 6], [33, 41], [3, 139], [93, 5], [2, 153], [20, 14]];

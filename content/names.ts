// Order follows the narration in Jami at-Tirmidhi 3507, which opens with the name Allah. Columns: Arabic | transliteration | English | Urdu | Roman Urdu | Bengali
const RAW = `اللَّهُ|Allah|The One God|معبود حقیقی|Mabood-e-haqeeqi|একমাত্র ইলাহ
الرَّحْمَنُ|Ar-Rahman|The Most Merciful|بے حد مہربان|Be-had meharban|পরম দয়াময়
الرَّحِيمُ|Ar-Rahim|The Especially Merciful|نہایت رحم والا|Nihayat reham wala|অতি দয়ালু
الْمَلِكُ|Al-Malik|The King|بادشاہ|Badshah|অধিপতি
الْقُدُّوسُ|Al-Quddus|The Most Holy|نہایت پاک|Nihayat paak|মহাপবিত্র
السَّلَامُ|As-Salam|The Source of Peace|سلامتی دینے والا|Salamti dene wala|শান্তিদাতা
الْمُؤْمِنُ|Al-Mu'min|The Giver of Security|امن دینے والا|Aman dene wala|নিরাপত্তাদাতা
الْمُهَيْمِنُ|Al-Muhaymin|The Guardian|نگہبان|Nigehban|রক্ষণাবেক্ষণকারী
الْعَزِيزُ|Al-Aziz|The Almighty|زبردست غالب|Zabardast ghalib|মহাপরাক্রমশালী
الْجَبَّارُ|Al-Jabbar|The Compeller|زور والا|Zor wala|মহাপ্রতাপশালী
الْمُتَكَبِّرُ|Al-Mutakabbir|The Supreme in Greatness|بڑائی والا|Barai wala|গৌরবের অধিকারী
الْخَالِقُ|Al-Khaliq|The Creator|پیدا کرنے والا|Paida karne wala|সৃষ্টিকর্তা
الْبَارِئُ|Al-Bari|The Originator|وجود میں لانے والا|Wujood mein lane wala|উদ্ভাবক
الْمُصَوِّرُ|Al-Musawwir|The Fashioner|صورت بنانے والا|Soorat banane wala|আকৃতিদাতা
الْغَفَّارُ|Al-Ghaffar|The Constant Forgiver|بہت بخشنے والا|Bohat bakhshne wala|পরম ক্ষমাশীল
الْقَهَّارُ|Al-Qahhar|The Subduer|سب پر غالب|Sab par ghalib|প্রবল পরাক্রান্ত
الْوَهَّابُ|Al-Wahhab|The Bestower|بہت عطا کرنے والا|Bohat ata karne wala|মহাদাতা
الرَّزَّاقُ|Ar-Razzaq|The Provider|رزق دینے والا|Rizq dene wala|রিযিকদাতা
الْفَتَّاحُ|Al-Fattah|The Opener|کھولنے والا|Kholne wala|উন্মুক্তকারী
الْعَلِيمُ|Al-Alim|The All-Knowing|سب کچھ جاننے والا|Sab kuch jaanne wala|সর্বজ্ঞ
الْقَابِضُ|Al-Qabid|The Withholder|تنگ کرنے والا|Tang karne wala|সংকোচনকারী
الْبَاسِطُ|Al-Basit|The Expander|کشادہ کرنے والا|Kushada karne wala|প্রসারণকারী
الْخَافِضُ|Al-Khafid|The One Who Lowers|پست کرنے والا|Past karne wala|অবনমনকারী
الرَّافِعُ|Ar-Rafi|The One Who Raises|بلند کرنے والا|Buland karne wala|উন্নয়নকারী
الْمُعِزُّ|Al-Mu'izz|The Giver of Honour|عزت دینے والا|Izzat dene wala|সম্মানদাতা
الْمُذِلُّ|Al-Mudhill|The One Who Humbles|ذلت دینے والا|Zillat dene wala|অপমানকারী
السَّمِيعُ|As-Sami|The All-Hearing|سب سننے والا|Sab sunne wala|সর্বশ্রোতা
الْبَصِيرُ|Al-Basir|The All-Seeing|سب دیکھنے والا|Sab dekhne wala|সর্বদ্রষ্টা
الْحَكَمُ|Al-Hakam|The Judge|فیصلہ کرنے والا|Faisla karne wala|বিচারক
الْعَدْلُ|Al-Adl|The Just|عدل کرنے والا|Adal karne wala|ন্যায়পরায়ণ
اللَّطِيفُ|Al-Latif|The Subtle, the Gentle|باریک بیں، مہربان|Bareek been, meharban|সূক্ষ্মদর্শী
الْخَبِيرُ|Al-Khabir|The All-Aware|پوری خبر رکھنے والا|Poori khabar rakhne wala|সর্ববিষয়ে অবগত
الْحَلِيمُ|Al-Halim|The Forbearing|بردبار|Burdbar|পরম সহনশীল
الْعَظِيمُ|Al-Azim|The Magnificent|عظمت والا|Azmat wala|মহামহিম
الْغَفُورُ|Al-Ghafur|The Forgiving|بخشنے والا|Bakhshne wala|ক্ষমাশীল
الشَّكُورُ|Ash-Shakur|The Most Appreciative|قدر دان|Qadr-daan|গুণগ্রাহী
الْعَلِيُّ|Al-Ali|The Most High|بہت بلند|Bohat buland|সমুন্নত
الْكَبِيرُ|Al-Kabir|The Most Great|بہت بڑا|Bohat bara|সুমহান
الْحَفِيظُ|Al-Hafiz|The Preserver|حفاظت کرنے والا|Hifazat karne wala|সংরক্ষণকারী
الْمُقِيتُ|Al-Muqit|The Sustainer|روزی پہنچانے والا|Rozi pohanchane wala|আহার্যদাতা
الْحَسِيبُ|Al-Hasib|The Reckoner|حساب لینے والا|Hisab lene wala|হিসাব গ্রহণকারী
الْجَلِيلُ|Al-Jalil|The Majestic|جلال والا|Jalal wala|মহিমান্বিত
الْكَرِيمُ|Al-Karim|The Generous|کرم کرنے والا|Karam karne wala|পরম দাতা
الرَّقِيبُ|Ar-Raqib|The Watchful|دیکھ بھال کرنے والا|Dekh bhaal karne wala|তত্ত্বাবধায়ক
الْمُجِيبُ|Al-Mujib|The Responsive|دعا قبول کرنے والا|Dua qubool karne wala|সাড়াদানকারী
الْوَاسِعُ|Al-Wasi|The All-Encompassing|وسعت والا|Wus'at wala|সর্বব্যাপী দাতা
الْحَكِيمُ|Al-Hakim|The All-Wise|حکمت والا|Hikmat wala|প্রজ্ঞাময়
الْوَدُودُ|Al-Wadud|The Most Loving|محبت کرنے والا|Mohabbat karne wala|প্রেমময়
الْمَجِيدُ|Al-Majid|The Glorious|بزرگی والا|Buzurgi wala|গৌরবময়
الْبَاعِثُ|Al-Ba'ith|The Resurrector|دوبارہ اٹھانے والا|Dobara uthane wala|পুনরুত্থানকারী
الشَّهِيدُ|Ash-Shahid|The Witness|گواہ|Gawah|সাক্ষী
الْحَقُّ|Al-Haqq|The Truth|برحق|Bar-haq|পরম সত্য
الْوَكِيلُ|Al-Wakil|The Trustee|کارساز|Kaarsaaz|কর্মবিধায়ক
الْقَوِيُّ|Al-Qawi|The Strong|قوت والا|Quwwat wala|শক্তিশালী
الْمَتِينُ|Al-Matin|The Firm|مضبوط|Mazboot|সুদৃঢ়
الْوَلِيُّ|Al-Wali|The Protecting Friend|حمایت کرنے والا دوست|Himayat karne wala dost|অভিভাবক
الْحَمِيدُ|Al-Hamid|The Praiseworthy|تعریف کے لائق|Tareef ke laiq|প্রশংসিত
الْمُحْصِي|Al-Muhsi|The One Who Counts All|سب کو شمار کرنے والا|Sab ko shumar karne wala|গণনাকারী
الْمُبْدِئُ|Al-Mubdi|The One Who Begins Creation|پہلی بار پیدا کرنے والا|Pehli baar paida karne wala|আদি স্রষ্টা
الْمُعِيدُ|Al-Mu'id|The Restorer|دوبارہ پیدا کرنے والا|Dobara paida karne wala|পুনঃসৃষ্টিকর্তা
الْمُحْيِي|Al-Muhyi|The Giver of Life|زندگی دینے والا|Zindagi dene wala|জীবনদাতা
الْمُمِيتُ|Al-Mumit|The Bringer of Death|موت دینے والا|Maut dene wala|মৃত্যুদাতা
الْحَيُّ|Al-Hayy|The Ever-Living|ہمیشہ زندہ|Hamesha zinda|চিরঞ্জীব
الْقَيُّومُ|Al-Qayyum|The Sustainer of All|سب کو قائم رکھنے والا|Sab ko qaim rakhne wala|সর্বসত্তার ধারক
الْوَاجِدُ|Al-Wajid|The One Who Lacks Nothing|ہر چیز پانے والا|Har cheez pane wala|সবকিছুর প্রাপক
الْمَاجِدُ|Al-Majid|The Noble|بزرگ|Buzurg|মহান
الْوَاحِدُ|Al-Wahid|The One|اکیلا|Akela|একক
الصَّمَدُ|As-Samad|The Eternal Refuge|بے نیاز|Be-niyaz|অমুখাপেক্ষী
الْقَادِرُ|Al-Qadir|The Able|قدرت والا|Qudrat wala|সর্বশক্তিমান
الْمُقْتَدِرُ|Al-Muqtadir|The All-Powerful|پوری قدرت رکھنے والا|Poori qudrat rakhne wala|নিরঙ্কুশ ক্ষমতাবান
الْمُقَدِّمُ|Al-Muqaddim|The One Who Brings Forward|آگے کرنے والا|Aage karne wala|অগ্রসরকারী
الْمُؤَخِّرُ|Al-Mu'akhkhir|The One Who Puts Back|پیچھے کرنے والا|Peeche karne wala|পিছিয়ে দেওয়ার মালিক
الْأَوَّلُ|Al-Awwal|The First|سب سے پہلا|Sab se pehla|সর্বপ্রথম
الْآخِرُ|Al-Akhir|The Last|سب سے آخر|Sab se aakhir|সর্বশেষ
الظَّاهِرُ|Az-Zahir|The Manifest|ظاہر|Zahir|প্রকাশ্য
الْبَاطِنُ|Al-Batin|The Hidden|پوشیدہ|Posheeda|গুপ্ত
الْوَالِي|Al-Wali|The Governor|سب کا مالک و متصرف|Sab ka maalik|অধিকর্তা
الْمُتَعَالِي|Al-Muta'ali|The Most Exalted|بہت برتر|Bohat bartar|সর্বোচ্চ
الْبَرُّ|Al-Barr|The Source of Goodness|احسان کرنے والا|Ehsan karne wala|কল্যাণকারী
التَّوَّابُ|At-Tawwab|The Accepter of Repentance|توبہ قبول کرنے والا|Tauba qubool karne wala|তওবা কবুলকারী
الْمُنْتَقِمُ|Al-Muntaqim|The Avenger|بدلہ لینے والا|Badla lene wala|প্রতিশোধ গ্রহণকারী
الْعَفُوُّ|Al-Afuww|The Pardoner|معاف کرنے والا|Maaf karne wala|মার্জনাকারী
الرَّءُوفُ|Ar-Ra'uf|The Most Kind|بہت شفیق|Bohat shafeeq|অতি স্নেহশীল
مَالِكُ الْمُلْكِ|Malik-ul-Mulk|Owner of All Sovereignty|سلطنت کا مالک|Saltanat ka maalik|সার্বভৌমত্বের মালিক
ذُو الْجَلَالِ وَالْإِكْرَامِ|Dhul-Jalali wal-Ikram|Lord of Majesty and Honour|جلال اور بزرگی والا|Jalal aur buzurgi wala|মহিমা ও সম্মানের অধিকারী
الْمُقْسِطُ|Al-Muqsit|The Equitable|انصاف کرنے والا|Insaf karne wala|ন্যায়বিচারক
الْجَامِعُ|Al-Jami|The Gatherer|جمع کرنے والا|Jama karne wala|একত্রকারী
الْغَنِيُّ|Al-Ghani|The Self-Sufficient|بے پروا|Be-parwa|অভাবমুক্ত
الْمُغْنِي|Al-Mughni|The Enricher|غنی کرنے والا|Ghani karne wala|অভাব মোচনকারী
الْمَانِعُ|Al-Mani|The Preventer|روکنے والا|Rokne wala|প্রতিরোধকারী
الضَّارُّ|Ad-Darr|The One Who Sends Harm|نقصان پہنچانے والا|Nuqsan pohanchane wala|ক্ষতির মালিক
النَّافِعُ|An-Nafi|The One Who Benefits|نفع پہنچانے والا|Nafa pohanchane wala|কল্যাণদাতা
النُّورُ|An-Nur|The Light|نور|Noor|জ্যোতি
الْهَادِي|Al-Hadi|The Guide|ہدایت دینے والا|Hidayat dene wala|পথপ্রদর্শক
الْبَدِيعُ|Al-Badi|The Incomparable Originator|بے مثال ایجاد کرنے والا|Be-misaal ijad karne wala|অনুপম স্রষ্টা
الْبَاقِي|Al-Baqi|The Everlasting|ہمیشہ باقی رہنے والا|Hamesha baqi rehne wala|চিরস্থায়ী
الْوَارِثُ|Al-Warith|The Inheritor|سب کا وارث|Sab ka waris|উত্তরাধিকারী
الرَّشِيدُ|Ar-Rashid|The Guide to the Right Path|سیدھی راہ دکھانے والا|Seedhi raah dikhane wala|সঠিক পথের দিশারি
الصَّبُورُ|As-Sabur|The Most Patient|بڑا صبر کرنے والا|Bara sabar karne wala|পরম ধৈর্যশীল`;
export const NAMES = RAW.split('\n').map((l, i) => { const [ar, tr, en, ur, ru, bn] = l.split('|'); return { n: i + 1, ar, tr, en, ur, ru, bn }; });

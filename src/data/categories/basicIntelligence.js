// Format: [question, correctAnswer, wrong1, wrong2, wrong3, questionUrdu, answerUrdu]
// questionUrdu explains what the question is asking (shown with the question).
// answerUrdu explains how to solve it (shown after answering).
// Options are shuffled automatically when the quiz starts.
const SERIES = 'سلسلے (series) کا اگلا عدد معلوم کریں — دیکھیں کہ ہر عدد پچھلے عدد سے کیسے بدل رہا ہے (جمع، ضرب یا کوئی خاص ترتیب)۔';
const LETTERS = 'حروف کے سلسلے میں اگلا حرف معلوم کریں — دیکھیں کہ حروفِ تہجی (A, B, C...) میں ہر بار کتنے حرف آگے یا پیچھے جا رہے ہیں۔';
const ODD = (items) => `${items} — ان میں سے کون سا باقیوں سے مختلف ہے؟ (باقی تین میں کوئی بات مشترک ہے)`;
// Short forms: ser(series, answer, 3 wrong options, Urdu solution) and odd(items in Urdu, answer, 3 others, Urdu reason)
const ser = (series, a, b, c, d, how) => [`Find the next number: ${series}, ?`, a, b, c, d, SERIES, how];
const odd = (items, a, b, c, d, why) => ['Find the odd one out:', a, b, c, d, ODD(items), why];

const basicIntelligence = [
  // Number & letter series
  ["Find the next number: 2, 4, 8, 16, ?", "32", "24", "30", "64", SERIES, "ہر عدد پچھلے کا دُگنا ہے: 2×2=4، 4×2=8، 8×2=16، تو 16×2 = 32"],
  ["Find the next number: 3, 6, 9, 12, ?", "15", "14", "16", "18", SERIES, "ہر بار 3 جمع ہو رہا ہے (3 کا پہاڑا): 12 + 3 = 15"],
  ["Find the next number: 1, 4, 9, 16, 25, ?", "36", "30", "35", "49", SERIES, "یہ مربع اعداد ہیں: 1×1، 2×2، 3×3، 4×4، 5×5 — اگلا 6×6 = 36"],
  ["Find the next number: 1, 8, 27, 64, ?", "125", "100", "120", "81", SERIES, "یہ مکعب اعداد ہیں: 1×1×1، 2×2×2، 3×3×3، 4×4×4 — اگلا 5×5×5 = 125"],
  ["Find the next number: 2, 3, 5, 7, 11, ?", "13", "12", "14", "15", SERIES, "یہ مفرد (prime) اعداد ہیں — جو صرف 1 اور خود پر تقسیم ہوں۔ 11 کے بعد اگلا مفرد عدد 13 ہے۔"],
  ["Find the next number: 1, 1, 2, 3, 5, 8, ?", "13", "11", "12", "15", SERIES, "ہر عدد پچھلے دو اعداد کا مجموعہ ہے: 1+1=2، 1+2=3، 2+3=5، 3+5=8، تو 5+8 = 13"],
  ["Find the next number: 5, 10, 20, 40, ?", "80", "60", "70", "100", SERIES, "ہر عدد دُگنا ہو رہا ہے: 40 × 2 = 80"],
  ["Find the next number: 100, 90, 81, 73, ?", "66", "65", "64", "67", SERIES, "فرق ہر بار ایک کم ہو رہا ہے: −10، −9، −8، اب −7: 73 − 7 = 66"],
  ["Find the next number: 7, 14, 28, 56, ?", "112", "84", "96", "108", SERIES, "ہر عدد دُگنا ہو رہا ہے: 56 × 2 = 112"],
  ["Find the next number: 3, 9, 27, 81, ?", "243", "162", "189", "324", SERIES, "ہر بار 3 سے ضرب: 3×3=9، 9×3=27، 27×3=81، تو 81 × 3 = 243"],
  ["Find the next number: 1, 3, 6, 10, 15, ?", "21", "20", "18", "25", SERIES, "فرق ہر بار ایک بڑھ رہا ہے: +2، +3، +4، +5، اب +6: 15 + 6 = 21"],
  ["Find the next number: 2, 6, 12, 20, 30, ?", "42", "36", "40", "44", SERIES, "فرق: +4، +6، +8، +10، اب +12: 30 + 12 = 42"],
  ["Find the next number: 64, 32, 16, 8, ?", "4", "2", "6", "0", SERIES, "ہر عدد آدھا ہو رہا ہے: 8 ÷ 2 = 4"],
  ["Find the next number: 4, 7, 12, 19, 28, ?", "39", "37", "38", "40", SERIES, "فرق: +3، +5، +7، +9 (طاق اعداد)، اب +11: 28 + 11 = 39"],
  ["Find the next number: 10, 13, 17, 22, 28, ?", "35", "34", "36", "33", SERIES, "فرق: +3، +4، +5، +6، اب +7: 28 + 7 = 35"],
  ["Find the next number: 0, 3, 8, 15, 24, ?", "35", "33", "34", "36", SERIES, "ہر عدد = مربع − 1: (1−1)، (4−1)، (9−1)، (16−1)، (25−1)، اب 36 − 1 = 35"],
  ["Find the missing number: 2, 5, 10, 17, ?, 37", "26", "24", "25", "27", "سلسلے میں خالی جگہ (?) والا عدد معلوم کریں — آخری عدد 37 بھی اسی اصول پر ہے۔", "ہر عدد = مربع + 1: (1+1)، (4+1)، (9+1)، (16+1)، اب 25 + 1 = 26 (اور 36 + 1 = 37)"],
  ["Find the next letter: A, C, E, G, ?", "I", "H", "J", "K", LETTERS, "ہر بار ایک حرف چھوڑا جا رہا ہے: A (B) C (D) E (F) G (H) → I"],
  ["Find the next letter: Z, X, V, T, ?", "R", "S", "Q", "P", LETTERS, "الٹی ترتیب میں ایک حرف چھوڑ کر: Z (Y) X (W) V (U) T (S) → R"],
  ["Find the next term: AB, CD, EF, ?", "GH", "GI", "HI", "FG", LETTERS, "حروفِ تہجی کے جوڑے ترتیب سے: AB، CD، EF، اگلا GH"],
  ["Find the next letter: B, E, H, K, ?", "N", "M", "O", "L", LETTERS, "ہر بار 3 حرف آگے: B (C D) E (F G) H (I J) K (L M) → N"],
  ["Find the next letter: J, F, M, A, M, ?", "J", "A", "S", "N", "حروف کے سلسلے میں اگلا حرف معلوم کریں — اشارہ: یہ کسی مشہور ترتیب کے پہلے حروف ہیں۔", "یہ انگریزی مہینوں کے پہلے حروف ہیں: January، February، March، April، May → June (J)"],
  ["Complete the series: Monday, Wednesday, Friday, ?", "Sunday", "Saturday", "Thursday", "Tuesday", "دنوں کا سلسلہ مکمل کریں: پیر، بدھ، جمعہ، ؟", "ہر بار ایک دن چھوڑا جا رہا ہے: پیر (منگل) بدھ (جمعرات) جمعہ (ہفتہ) → اتوار (Sunday)"],

  // Analogies
  ["Doctor : Hospital :: Teacher : ?", "School", "Book", "Student", "Office", "جو تعلق ڈاکٹر اور ہسپتال میں ہے، وہی تعلق استاد اور کس جگہ میں ہے؟", "ڈاکٹر ہسپتال میں کام کرتا ہے، اسی طرح استاد اسکول (School) میں کام کرتا ہے۔"],
  ["Bird : Fly :: Fish : ?", "Swim", "Walk", "Crawl", "Jump", "پرندہ اڑتا ہے، تو مچھلی کیا کرتی ہے؟", "Swim = تیرنا — پرندے کا کام اڑنا، مچھلی کا کام تیرنا۔"],
  ["Pen : Write :: Knife : ?", "Cut", "Cook", "Sharp", "Eat", "قلم سے لکھا جاتا ہے، تو چاقو سے کیا کیا جاتا ہے؟", "Cut = کاٹنا — قلم کا کام لکھنا، چاقو کا کام کاٹنا۔"],
  ["Hot : Cold :: Day : ?", "Night", "Sun", "Light", "Morning", "گرم کا الٹ ٹھنڈا ہے، تو دن کا الٹ کیا ہے؟", "Night = رات — دونوں جوڑوں میں الٹ (متضاد) کا تعلق ہے۔"],
  ["Cow : Calf :: Dog : ?", "Puppy", "Kitten", "Cub", "Foal", "گائے کا بچہ بچھڑا (Calf) کہلاتا ہے، تو کتے کا بچہ کیا کہلاتا ہے؟", "Puppy = کتے کا بچہ (پلّا)۔ Kitten بلی کا، Cub شیر کا اور Foal گھوڑے کا بچہ ہے۔"],
  ["Eye : See :: Ear : ?", "Hear", "Smell", "Taste", "Touch", "آنکھ سے دیکھتے ہیں، تو کان سے کیا کرتے ہیں؟", "Hear = سننا"],
  ["Lion : Den :: Bee : ?", "Hive", "Nest", "Burrow", "Stable", "شیر کچھار (Den) میں رہتا ہے، تو شہد کی مکھی کہاں رہتی ہے؟", "Hive = چھتہ۔ Nest پرندے کا گھونسلا، Burrow بل اور Stable اصطبل ہے۔"],
  ["Water : Thirst :: Food : ?", "Hunger", "Taste", "Cook", "Plate", "پانی پیاس بجھاتا ہے، تو کھانا کیا مٹاتا ہے؟", "Hunger = بھوک"],
  ["Book : Library :: Painting : ?", "Gallery", "Hospital", "Stadium", "Bank", "کتابیں لائبریری میں رکھی جاتی ہیں، تو تصویریں (پینٹنگز) کہاں رکھی جاتی ہیں؟", "Gallery = آرٹ گیلری، جہاں تصویریں نمائش کے لیے رکھی جاتی ہیں۔"],
  ["Clock : Time :: Thermometer : ?", "Temperature", "Weight", "Pressure", "Height", "گھڑی وقت بتاتی ہے، تو تھرمامیٹر کیا بتاتا ہے؟", "Temperature = درجۂ حرارت (بخار یا گرمی)"],
  ["Car : Road :: Ship : ?", "Sea", "Sky", "Rail", "Sand", "گاڑی سڑک پر چلتی ہے، تو بحری جہاز کہاں چلتا ہے؟", "Sea = سمندر"],
  ["Finger : Hand :: Toe : ?", "Foot", "Leg", "Knee", "Nail", "انگلی ہاتھ کا حصہ ہے، تو پاؤں کی انگلی (Toe) کس کا حصہ ہے؟", "Foot = پاؤں"],
  ["Carpenter : Wood :: Tailor : ?", "Cloth", "Needle", "Machine", "Shop", "بڑھئی لکڑی سے چیزیں بناتا ہے، تو درزی کس چیز سے بناتا ہے؟", "Cloth = کپڑا — بڑھئی کا خام مال لکڑی، درزی کا کپڑا۔"],
  ["Pakistan : Islamabad :: Japan : ?", "Tokyo", "Beijing", "Seoul", "Osaka", "اسلام آباد پاکستان کا دارالحکومت ہے، تو جاپان کا دارالحکومت کیا ہے؟", "Tokyo = ٹوکیو۔ Beijing چین کا اور Seoul جنوبی کوریا کا دارالحکومت ہے۔"],
  ["3 : 9 :: 5 : ?", "25", "15", "10", "20", "3 کا تعلق 9 سے ہے، تو اسی اصول سے 5 کا تعلق کس عدد سے ہوگا؟", "3 × 3 = 9 (مربع)، اسی طرح 5 × 5 = 25"],
  ["4 : 64 :: 3 : ?", "27", "9", "12", "81", "4 کا تعلق 64 سے ہے، تو اسی اصول سے 3 کا تعلق کس عدد سے ہوگا؟", "4 × 4 × 4 = 64 (مکعب)، اسی طرح 3 × 3 × 3 = 27"],

  // Odd one out
  ["Find the odd one out:", "Potato", "Apple", "Mango", "Banana", ODD('آلو، سیب، آم، کیلا'), "آلو سبزی ہے، باقی سب پھل ہیں۔"],
  ["Find the odd one out:", "Cow", "Lion", "Tiger", "Leopard", ODD('گائے، شیر، ٹائیگر، چیتا'), "گائے گھاس کھانے والا پالتو جانور ہے، باقی سب گوشت خور جنگلی جانور ہیں۔"],
  ["Find the odd one out:", "Cube", "Square", "Triangle", "Circle", ODD('مکعب (Cube)، مربع، تکون، دائرہ'), "Cube تین رخی (3D، ڈبے جیسی) شکل ہے، باقی سب کاغذ پر بننے والی چپٹی (2D) شکلیں ہیں۔"],
  ["Find the odd one out:", "9", "2", "3", "5", ODD('9، 2، 3، 5'), "2، 3 اور 5 مفرد (prime) اعداد ہیں، 9 مفرد نہیں کیونکہ 3 × 3 = 9"],
  ["Find the odd one out:", "Aeroplane", "Car", "Bus", "Truck", ODD('ہوائی جہاز، کار، بس، ٹرک'), "ہوائی جہاز ہوا میں اڑتا ہے، باقی سب سڑک پر چلتے ہیں۔"],
  ["Find the odd one out:", "Chair", "Red", "Blue", "Green", ODD('کرسی، سرخ، نیلا، سبز'), "کرسی ایک چیز ہے، باقی سب رنگ ہیں۔"],
  ["Find the odd one out:", "June", "January", "March", "July", ODD('جون، جنوری، مارچ، جولائی'), "جون میں 30 دن ہوتے ہیں، باقی سب مہینوں میں 31 دن ہوتے ہیں۔"],
  ["Find the odd one out:", "50", "16", "25", "36", ODD('50، 16، 25، 36'), "16، 25 اور 36 مربع اعداد ہیں (4×4، 5×5، 6×6)، 50 مربع عدد نہیں۔"],
  ["Find the odd one out:", "Bat", "Eagle", "Sparrow", "Parrot", ODD('چمگادڑ، عقاب، چڑیا، طوطا'), "چمگادڑ ممالیہ (Mammal) ہے جو بچے دیتی ہے، باقی سب پرندے ہیں جو انڈے دیتے ہیں۔"],
  ["Find the odd one out:", "Karachi", "Urdu", "English", "Arabic", ODD('کراچی، اردو، انگریزی، عربی'), "کراچی شہر ہے، باقی سب زبانیں ہیں۔"],
  ["Find the odd one out:", "Moon", "Mercury", "Venus", "Mars", ODD('چاند، عطارد، زہرہ، مریخ'), "چاند سیارہ نہیں بلکہ زمین کے گرد گھومنے والا قدرتی سیارچہ (satellite) ہے، باقی سب سیارے ہیں۔"],
  ["Find the odd one out:", "Plastic", "Copper", "Iron", "Silver", ODD('پلاسٹک، تانبا، لوہا، چاندی'), "پلاسٹک دھات نہیں، باقی سب دھاتیں ہیں۔"],

  // Coding - decoding
  ["If CAT is coded as DBU, how is DOG coded?", "EPH", "EOH", "DPH", "FQI", "کوڈنگ: CAT کو خفیہ طریقے سے DBU لکھا گیا ہے۔ اسی اصول سے DOG کو کیا لکھیں گے؟", "ہر حرف ایک قدم آگے: C→D، A→B، T→U۔ اسی طرح D→E، O→P، G→H = EPH"],
  ["If APPLE is coded as BQQMF, how is MANGO coded?", "NBOHP", "NBNHP", "MBOHP", "NAOHP", "کوڈنگ: APPLE کو BQQMF لکھا گیا ہے۔ اسی اصول سے MANGO کو کیا لکھیں گے؟", "ہر حرف ایک قدم آگے: M→N، A→B، N→O، G→H، O→P = NBOHP"],
  ["If A = 1, B = 2 ... Z = 26, which word is 8-5-12-12-15?", "HELLO", "HELPO", "HEMMO", "GELLO", "اگر A=1، B=2، C=3 ... Z=26 ہو، تو اعداد 8-5-12-12-15 سے کون سا لفظ بنے گا؟", "8=H، 5=E، 12=L، 12=L، 15=O → HELLO"],
  ["If BOOK is written as CPPL, how is PAGE written?", "QBHF", "QAHF", "OBHF", "QBGF", "کوڈنگ: BOOK کو CPPL لکھا گیا ہے۔ اسی اصول سے PAGE کو کیا لکھیں گے؟", "ہر حرف ایک قدم آگے: P→Q، A→B، G→H، E→F = QBHF"],
  ["If FISH is coded as EHRG, how is BIRD coded?", "AHQC", "CJSE", "AHRC", "BHQC", "کوڈنگ: FISH کو EHRG لکھا گیا ہے۔ اسی اصول سے BIRD کو کیا لکھیں گے؟", "ہر حرف ایک قدم پیچھے: F→E، I→H، S→R، H→G۔ اسی طرح B→A، I→H، R→Q، D→C = AHQC"],
  ["If 2 + 3 = 10 and 4 + 5 = 18, then 6 + 7 = ?", "26", "13", "42", "24", "یہاں '+' کا عام مطلب نہیں ہے۔ 2 + 3 = 10 اور 4 + 5 = 18 ہے، تو اسی اصول سے 6 + 7 کتنا ہوگا؟", "اصول: دونوں کو جمع کر کے 2 سے ضرب: (2+3)×2 = 10، (4+5)×2 = 18، تو (6+7)×2 = 26"],
  ["If TABLE is written as ELBAT, how is CHAIR written?", "RIAHC", "RIACH", "CHIAR", "RAIHC", "کوڈنگ: TABLE کو ELBAT لکھا گیا ہے۔ اسی اصول سے CHAIR کو کیا لکھیں گے؟", "لفظ کو الٹا (آخر سے شروع تک) لکھا گیا ہے۔ CHAIR الٹا = RIAHC"],
  ["If A = 1, B = 2 ... and RED = 27, then BLUE = ?", "40", "38", "42", "36", "اگر A=1، B=2 ... Z=26 ہو اور RED = 27 ہو (یعنی حروف کے نمبر جمع کیے گئے)، تو BLUE کتنا ہوگا؟", "RED: R=18، E=5، D=4 → 27۔ اسی طرح BLUE: B=2، L=12، U=21، E=5 → 2+12+21+5 = 40"],

  // Directions
  ["Ali walks north, then turns right. Which direction is he facing now?", "East", "West", "North", "South", "علی شمال (North) کی طرف چلتا ہے، پھر دائیں (Right) مڑ جاتا ہے۔ اب اس کا منہ کس سمت ہے؟", "جب منہ شمال کی طرف ہو تو دایاں ہاتھ مشرق (East) کی طرف ہوتا ہے۔"],
  ["A man faces north, turns 90° clockwise and then 180°. Which direction is he facing?", "West", "East", "North", "South", "ایک آدمی کا منہ شمال کی طرف ہے۔ وہ گھڑی کی سوئی کی سمت میں 90° مڑتا ہے، پھر 180° مڑتا ہے۔ اب منہ کس طرف ہے؟", "شمال سے 90° گھڑی کی سمت → مشرق۔ پھر 180° یعنی بالکل الٹا → مغرب (West)۔"],
  ["If you are facing east and turn left, which direction will you face?", "North", "South", "West", "East", "اگر آپ کا منہ مشرق (East) کی طرف ہو اور آپ بائیں (Left) مڑیں تو کس سمت منہ ہوگا؟", "جب منہ مشرق کی طرف ہو تو بایاں ہاتھ شمال (North) کی طرف ہوتا ہے۔"],
  ["In the morning, a boy's shadow falls to his right. Which direction is he facing?", "South", "North", "East", "West", "صبح کے وقت ایک لڑکے کا سایہ اس کے دائیں طرف پڑتا ہے۔ اس کا منہ کس سمت ہے؟", "صبح سورج مشرق میں ہوتا ہے، اس لیے سایہ مغرب میں پڑتا ہے۔ اگر مغرب دائیں طرف ہے تو منہ جنوب (South) کی طرف ہے۔"],
  ["A man walks 10 m south, turns left and walks 10 m, then turns left and walks 10 m. How far is he from the start?", "10 m", "0 m", "20 m", "30 m", "ایک آدمی 10 میٹر جنوب جاتا ہے، بائیں مڑ کر 10 میٹر جاتا ہے، پھر بائیں مڑ کر 10 میٹر جاتا ہے۔ وہ شروع والی جگہ سے کتنی دور ہے؟", "10 میٹر جنوب، پھر بائیں یعنی 10 میٹر مشرق، پھر بائیں یعنی 10 میٹر شمال (واپس اوپر)۔ اب وہ شروع والی جگہ سے صرف 10 میٹر مشرق میں ہے۔"],
  ["Which direction is opposite to North-East?", "South-West", "South-East", "North-West", "West", "شمال مشرق (North-East) کی بالکل الٹی سمت کون سی ہے؟", "North کا الٹ South اور East کا الٹ West، اس لیے South-West (جنوب مغرب)۔"],

  // Blood relations
  ["Ahmed's father's only son's son is Ahmed's:", "Son", "Brother", "Nephew", "Cousin", "احمد کے والد کے اکلوتے بیٹے کا بیٹا، احمد کا کیا لگتا ہے؟", "والد کا اکلوتا (ایک ہی) بیٹا خود احمد ہے، اور احمد کا بیٹا = احمد کا بیٹا (Son)۔"],
  ["The brother of my father is my:", "Uncle", "Cousin", "Nephew", "Grandfather", "میرے والد کا بھائی میرا کیا لگتا ہے؟", "Uncle = چچا یا تایا"],
  ["The mother of my mother is my:", "Grandmother", "Aunt", "Sister", "Mother-in-law", "میری والدہ کی والدہ میری کیا لگتی ہیں؟", "Grandmother = نانی"],
  ["The son of my sister is my:", "Nephew", "Cousin", "Brother", "Uncle", "میری بہن کا بیٹا میرا کیا لگتا ہے؟", "Nephew = بھانجا"],
  ["Pointing to a boy, Sara said, 'He is the son of my grandfather's only son.' How is the boy related to Sara?", "Brother", "Cousin", "Uncle", "Father", "ایک لڑکے کی طرف اشارہ کر کے سارہ نے کہا: 'یہ میرے دادا کے اکلوتے بیٹے کا بیٹا ہے۔' لڑکا سارہ کا کیا لگتا ہے؟", "دادا کا اکلوتا بیٹا سارہ کے والد ہیں، اور والد کا بیٹا = سارہ کا بھائی (Brother)۔"],
  ["The daughter of my father's brother is my:", "Cousin", "Sister", "Niece", "Aunt", "میرے والد کے بھائی (چچا) کی بیٹی میری کیا لگتی ہے؟", "Cousin = چچا زاد بہن (کزن)"],

  // Arithmetic
  ["What is 25% of 200?", "50", "25", "40", "75", "200 کا 25 فیصد کتنا ہے؟", "200 × 25 ÷ 100 = 50 (25% یعنی ایک چوتھائی، اور 200 کا چوتھائی 50)"],
  ["If 5 pens cost Rs. 100, what do 8 pens cost?", "Rs. 160", "Rs. 140", "Rs. 180", "Rs. 120", "اگر 5 قلم 100 روپے کے ہیں تو 8 قلم کتنے روپے کے ہوں گے؟", "پہلے ایک قلم کی قیمت: 100 ÷ 5 = 20 روپے۔ پھر 8 قلم = 8 × 20 = 160 روپے"],
  ["What is the average of 10, 20, 30, 40 and 50?", "30", "25", "35", "40", "10، 20، 30، 40 اور 50 کی اوسط (Average) کیا ہے؟", "اوسط = مجموعہ ÷ تعداد = 150 ÷ 5 = 30"],
  ["15 × 15 = ?", "225", "215", "250", "205", "15 کو 15 سے ضرب دیں تو کیا جواب آئے گا؟", "15 × 15 = 225 (15 × 10 = 150 اور 15 × 5 = 75، کل 225)"],
  ["What is the square root of 144?", "12", "14", "16", "11", "144 کا جذر (Square root) کیا ہے؟ یعنی کون سا عدد خود سے ضرب ہو کر 144 بنتا ہے؟", "12 × 12 = 144، اس لیے جذر 12 ہے۔"],
  ["A train runs at 60 km/h. How far will it go in 2.5 hours?", "150 km", "120 km", "140 km", "160 km", "ایک ٹرین 60 کلومیٹر فی گھنٹہ کی رفتار سے چلتی ہے۔ ڈھائی گھنٹے میں کتنا فاصلہ طے کرے گی؟", "فاصلہ = رفتار × وقت = 60 × 2.5 = 150 کلومیٹر"],
  ["An item costs Rs. 500 with a 20% discount. How much will you pay?", "Rs. 400", "Rs. 450", "Rs. 380", "Rs. 420", "500 روپے کی چیز پر 20% رعایت (Discount) ہے۔ آپ کتنے روپے دیں گے؟", "رعایت = 500 کا 20% = 100 روپے۔ قیمت = 500 − 100 = 400 روپے"],
  ["3 workers finish a job in 12 days. How many days will 6 workers take?", "6 days", "24 days", "4 days", "8 days", "3 مزدور ایک کام 12 دن میں کرتے ہیں۔ 6 مزدور وہی کام کتنے دن میں کریں گے؟", "مزدور دُگنے ہوں تو وقت آدھا لگتا ہے۔ کل کام = 3 × 12 = 36، تو 36 ÷ 6 = 6 دن"],
  ["What is 3/4 of 80?", "60", "40", "50", "70", "80 کا تین چوتھائی (3/4) کتنا ہے؟", "80 ÷ 4 = 20 (ایک چوتھائی)، پھر 20 × 3 = 60"],
  ["Simple interest on Rs. 1000 at 10% per year for 2 years is:", "Rs. 200", "Rs. 100", "Rs. 210", "Rs. 300", "1000 روپے پر 10% سالانہ کے حساب سے 2 سال کا سادہ سود (Simple Interest) کتنا ہوگا؟", "سود = رقم × شرح × سال ÷ 100 = 1000 × 10 × 2 ÷ 100 = 200 روپے"],
  ["A number doubled plus 5 equals 25. What is the number?", "10", "15", "12", "8", "ایک عدد کو دُگنا کر کے اس میں 5 جمع کیا تو 25 بنا۔ وہ عدد کیا ہے؟", "الٹا حساب کریں: 25 − 5 = 20، پھر 20 ÷ 2 = 10"],
  ["The ratio 20 : 50 in simplest form is:", "2 : 5", "4 : 10", "1 : 2", "5 : 2", "20 : 50 کی نسبت (Ratio) کو سب سے آسان شکل میں لکھیں۔", "دونوں کو 10 سے تقسیم کریں: 20 ÷ 10 = 2 اور 50 ÷ 10 = 5 → 2 : 5"],
  ["What is 12% of 250?", "30", "25", "35", "20", "250 کا 12 فیصد کتنا ہے؟", "250 × 12 ÷ 100 = 30"],
  ["Ali is 10 years older than Bilal. Their ages add up to 40. How old is Ali?", "25", "20", "30", "15", "علی، بلال سے 10 سال بڑا ہے۔ دونوں کی عمریں جمع کریں تو 40 بنتی ہیں۔ علی کی عمر کیا ہے؟", "40 میں سے فرق نکالیں: 40 − 10 = 30، آدھا 15 = بلال۔ علی = 15 + 10 = 25"],
  ["What is the LCM of 4 and 6?", "12", "24", "2", "10", "4 اور 6 کا ذو اضعافِ اقل (LCM) کیا ہے؟ یعنی وہ سب سے چھوٹا عدد جو دونوں پر پورا تقسیم ہو جائے۔", "4 کا پہاڑا: 4، 8، 12 ... اور 6 کا: 6، 12 ... دونوں میں پہلا مشترک عدد 12 ہے۔"],
  ["What is the HCF of 18 and 24?", "6", "3", "12", "9", "18 اور 24 کا عادِ اعظم (HCF) کیا ہے؟ یعنی وہ سب سے بڑا عدد جس پر دونوں پورے تقسیم ہو جائیں۔", "18 ÷ 6 = 3 اور 24 ÷ 6 = 4 — دونوں 6 پر پورے تقسیم ہوتے ہیں اور اس سے بڑا کوئی مشترک عدد نہیں۔"],
  ["0.5 + 0.25 = ?", "0.75", "0.30", "0.525", "0.70", "0.5 اور 0.25 کو جمع کریں تو کیا جواب آئے گا؟", "0.50 + 0.25 = 0.75 (یعنی آدھا + چوتھائی = تین چوتھائی)"],
  ["Bought for Rs. 80 and sold for Rs. 100. What is the profit percentage?", "25%", "20%", "15%", "30%", "ایک چیز 80 روپے میں خریدی اور 100 روپے میں بیچی۔ کتنے فیصد منافع ہوا؟", "منافع = 100 − 80 = 20 روپے۔ منافع % = 20 ÷ 80 × 100 = 25% (منافع ہمیشہ خرید کی قیمت پر نکالا جاتا ہے)"],
  ["Which number is divisible by 9?", "3456", "2345", "4567", "1234", "ان میں سے کون سا عدد 9 پر پورا تقسیم ہوتا ہے؟", "قاعدہ: اگر ہندسوں کا مجموعہ 9 پر تقسیم ہو تو عدد بھی ہوگا۔ 3+4+5+6 = 18، اور 18 ÷ 9 = 2"],
  ["Which fraction is the largest?", "3/4", "1/2", "2/3", "3/5", "ان میں سے سب سے بڑی کسر (Fraction) کون سی ہے؟", "اعشاریہ میں بدلیں: 3/4 = 0.75، 2/3 = 0.67، 3/5 = 0.60، 1/2 = 0.50 — سب سے بڑی 3/4"],
  ["How many two-digit numbers are there?", "90", "99", "100", "89", "دو ہندسوں والے اعداد (10 سے 99 تک) کل کتنے ہیں؟", "99 − 10 + 1 = 90"],

  // Clock & calendar
  ["How many minutes are there in 3.5 hours?", "210", "180", "350", "200", "ساڑھے تین گھنٹوں میں کتنے منٹ ہوتے ہیں؟", "ایک گھنٹہ = 60 منٹ، تو 3.5 × 60 = 210 منٹ"],
  ["What is the angle between the hour and minute hands at 3:00?", "90°", "60°", "120°", "180°", "3 بجے گھڑی کی گھنٹے والی اور منٹ والی سوئی کے درمیان کتنا زاویہ (Angle) ہوتا ہے؟", "گھڑی کا پورا چکر 360° ہے اور 12 گھنٹے ہیں، یعنی ہر گھنٹہ 30°۔ 3 × 30° = 90°"],
  ["What is the angle between the hour and minute hands at 6:00?", "180°", "90°", "120°", "360°", "6 بجے گھڑی کی دونوں سوئیوں کے درمیان کتنا زاویہ ہوتا ہے؟", "ہر گھنٹہ 30°، تو 6 × 30° = 180° (سوئیاں بالکل آمنے سامنے سیدھی لکیر میں)"],
  ["If today is Monday, what day will it be after 10 days?", "Thursday", "Wednesday", "Friday", "Tuesday", "اگر آج پیر ہے تو 10 دن بعد کون سا دن ہوگا؟", "7 دن بعد پھر پیر آئے گا، باقی 3 دن: منگل، بدھ، جمعرات → جمعرات (Thursday)"],
  ["In a non-leap year, 1 January is a Sunday. What day is 31 January?", "Tuesday", "Monday", "Sunday", "Wednesday", "عام سال (لیپ کا سال نہیں) میں یکم جنوری اتوار ہے۔ 31 جنوری کو کون سا دن ہوگا؟", "31 جنوری، یکم جنوری سے 30 دن بعد ہے۔ 30 = 4 ہفتے (28 دن) + 2 دن۔ اتوار + 2 دن = منگل"],
  ["How many times do the hour and minute hands overlap in 12 hours?", "11", "12", "10", "24", "12 گھنٹوں میں گھڑی کی دونوں سوئیاں کتنی بار ایک دوسرے کے اوپر آتی (ملتی) ہیں؟", "11 بار — تقریباً ہر گھنٹے میں ایک بار، مگر 11 اور 1 بجے کے درمیان صرف ایک ملاپ ہوتا ہے (ٹھیک 12 بجے)، اس لیے 12 کے بجائے 11۔"],
  ["How many seconds are there in one hour?", "3600", "360", "6000", "600", "ایک گھنٹے میں کتنے سیکنڈ ہوتے ہیں؟", "60 منٹ × 60 سیکنڈ = 3600 سیکنڈ"],
  ["The day before yesterday was Saturday. What will the day after tomorrow be?", "Wednesday", "Tuesday", "Thursday", "Monday", "گزرا ہوا پرسوں (دو دن پہلے) ہفتہ تھا۔ آنے والا پرسوں (دو دن بعد) کون سا دن ہوگا؟", "گزرا پرسوں ہفتہ → کل اتوار → آج پیر → آنے والا کل منگل → آنے والا پرسوں بدھ (Wednesday)"],
  ["A clock's mirror image shows 3:00. What is the actual time?", "9:00", "3:00", "6:00", "12:00", "آئینے میں گھڑی 3:00 دکھا رہی ہے۔ اصل وقت کیا ہے؟", "آئینہ دائیں اور بائیں الٹ دیتا ہے۔ اصل وقت = 12:00 − 3:00 = 9:00"],

  // Reasoning
  ["Which word comes first in the dictionary?", "Bake", "Ball", "Banana", "Bat", "ڈکشنری (لغت) میں ان میں سے کون سا لفظ سب سے پہلے آئے گا؟ — لفظ حروفِ تہجی کی ترتیب سے لکھے جاتے ہیں۔", "سب Ba سے شروع ہیں، اس لیے تیسرا حرف دیکھیں: Bak، Bal، Ban، Bat — حروفِ تہجی میں k سب سے پہلے ہے (k, l, n, t)، اس لیے Bake۔"],
  ["How many letters of the English alphabet are there between D and J?", "5", "6", "4", "7", "انگریزی حروفِ تہجی میں D اور J کے درمیان کتنے حروف ہیں؟ (D اور J کو نہیں گننا)", "D (E F G H I) J — درمیان میں 5 حروف ہیں۔"],
  ["Which letter is 5th from the right in the English alphabet?", "V", "U", "W", "E", "انگریزی حروفِ تہجی (A سے Z) میں دائیں طرف یعنی آخر سے پانچواں حرف کون سا ہے؟", "آخر سے گنیں: Z (1)، Y (2)، X (3)، W (4)، V (5)"],
  ["All cats are animals. Tom is a cat. Therefore:", "Tom is an animal", "Tom is a dog", "All animals are cats", "Tom is not an animal", "تمام بلیاں جانور ہیں۔ ٹام ایک بلی ہے۔ ان دو باتوں سے کیا نتیجہ نکلتا ہے؟", "ٹام بلی ہے اور ہر بلی جانور ہے، اس لیے ٹام جانور ہے۔ (لیکن ہر جانور بلی نہیں ہوتا)"],
  ["Ali is taller than Bilal, and Bilal is taller than Chand. Who is the shortest?", "Chand", "Ali", "Bilal", "Cannot be determined", "علی، بلال سے لمبا ہے اور بلال، چاند سے لمبا ہے۔ سب سے چھوٹے قد کا کون ہے؟", "ترتیب: علی > بلال > چاند — اس لیے چاند سب سے چھوٹا ہے۔"],
  ["In a row of 20 students, Ahmed is 7th from the left. What is his position from the right?", "14th", "13th", "12th", "15th", "20 طلبہ کی قطار میں احمد بائیں طرف سے ساتویں نمبر پر ہے۔ دائیں طرف سے اس کا نمبر کیا ہے؟", "دائیں سے نمبر = کل − بائیں والا نمبر + 1 = 20 − 7 + 1 = 14 واں"],
  ["How many triangles are formed when both diagonals of a square are drawn?", "8", "4", "6", "10", "ایک مربع میں دونوں وتر (کونے سے سامنے والے کونے تک لکیریں) کھینچیں تو کل کتنی تکونیں (Triangles) بنیں گی؟", "4 چھوٹی تکونیں بیچ میں بنتی ہیں، اور ہر وتر مربع کو 2 بڑی تکونوں میں بانٹتا ہے (2 وتر × 2 = 4)۔ کل 4 + 4 = 8"],

  // More number & letter series
  ser('5, 11, 17, 23', '29', '28', '30', '31', "ہر بار 6 جمع ہو رہا ہے: 23 + 6 = 29"),
  ser('2, 6, 18, 54', '162', '108', '148', '216', "ہر بار 3 سے ضرب: 54 × 3 = 162"),
  ser('1, 2, 6, 24, 120', '720', '240', '600', '840', "پہلے 2 سے ضرب، پھر 3، 4، 5، اب 6 سے: 120 × 6 = 720"),
  ser('50, 45, 40, 35', '30', '25', '32', '28', "ہر بار 5 کم ہو رہا ہے: 35 − 5 = 30"),
  ser('3, 5, 9, 17, 33', '65', '49', '64', '66', "ہر عدد کو 2 سے ضرب دے کر 1 کم کریں: 33 × 2 − 1 = 65"),
  ser('1, 5, 14, 30', '55', '46', '50', '60', "مربع اعداد جمع ہو رہے ہیں: +4، +9، +16، اب +25: 30 + 25 = 55"),
  ser('81, 27, 9, 3', '1', '0', '2', '6', "ہر بار 3 سے تقسیم: 3 ÷ 3 = 1"),
  ser('7, 10, 8, 11, 9, 12', '10', '13', '11', '14', "باری باری +3 اور −2: 12 − 2 = 10"),
  ser('2, 4, 7, 11, 16', '22', '20', '21', '24', "فرق ایک ایک بڑھ رہا ہے: +2، +3، +4، +5، اب +6: 16 + 6 = 22"),
  ser('11, 13, 17, 19, 23', '29', '25', '27', '31', "یہ مفرد (prime) اعداد ہیں۔ 23 کے بعد اگلا مفرد عدد 29 ہے۔"),
  ser('6, 13, 27, 55', '111', '110', '109', '83', "ہر عدد کو 2 سے ضرب دے کر 1 جمع کریں: 55 × 2 + 1 = 111"),
  ser('144, 121, 100, 81', '64', '72', '49', '60', "یہ الٹی ترتیب میں مربع اعداد ہیں: 12، 11، 10، 9 کے مربع، اب 8 × 8 = 64"),
  ["Find the missing number: 4, 9, ?, 25, 36", "16", "12", "15", "20", "سلسلے میں خالی جگہ (?) والا عدد معلوم کریں۔", "یہ مربع اعداد ہیں: 2×2، 3×3، 4×4 = 16، 5×5، 6×6"],
  ["Find the wrong number in the series: 2, 4, 8, 15, 32", "15", "4", "8", "32", "اس سلسلے میں کون سا عدد غلط ہے؟", "ہر عدد دُگنا ہونا چاہیے: 2، 4، 8، 16، 32 — اس لیے 15 غلط ہے، یہاں 16 آنا تھا۔"],
  ["Find the next letter: A, D, G, J, ?", "M", "L", "N", "K", LETTERS, "ہر بار 3 حرف آگے: J (K L) → M"],
  ["Find the next letter: Y, W, U, S, ?", "Q", "R", "P", "O", LETTERS, "الٹی ترتیب میں ایک حرف چھوڑ کر: S (R) → Q"],
  ["Find the next term: AZ, BY, CX, ?", "DW", "DV", "EW", "DX", LETTERS, "پہلا حرف آگے (A، B، C، D) اور دوسرا پیچھے (Z، Y، X، W) جا رہا ہے → DW"],
  ["Find the next letter: A, B, D, G, K, ?", "P", "O", "N", "Q", LETTERS, "فاصلہ ایک ایک بڑھ رہا ہے: +1، +2، +3، +4، اب +5: K کے بعد L M N O P → P"],
  ["Find the next term: A1, C3, E5, G7, ?", "I9", "H8", "I8", "J9", LETTERS, "حرف ایک چھوڑ کر آگے (G → I) اور عدد 2 بڑھ رہا ہے (7 → 9) → I9"],

  // More analogies
  ["King : Queen :: Son : ?", "Daughter", "Father", "Mother", "Brother", "بادشاہ کا مؤنث ملکہ ہے، تو بیٹے کا مؤنث کیا ہے؟", "Daughter = بیٹی"],
  ["Cat : Kitten :: Lion : ?", "Cub", "Calf", "Puppy", "Lamb", "بلی کا بچہ Kitten کہلاتا ہے، تو شیر کا بچہ کیا کہلاتا ہے؟", "Cub = شیر کا بچہ۔ Lamb بھیڑ کا بچہ ہے۔"],
  ["Bird : Nest :: Horse : ?", "Stable", "Hive", "Den", "Web", "پرندہ گھونسلے میں رہتا ہے، تو گھوڑا کہاں رہتا ہے؟", "Stable = اصطبل"],
  ["Author : Book :: Composer : ?", "Music", "Painting", "Statue", "Film", "مصنف کتاب لکھتا ہے، تو Composer کیا بناتا ہے؟", "Music = موسیقی — Composer یعنی دھن بنانے والا۔"],
  ["Farmer : Field :: Pilot : ?", "Aeroplane", "Ship", "Train", "Kitchen", "کسان کھیت میں کام کرتا ہے، تو پائلٹ کہاں کام کرتا ہے؟", "Aeroplane = ہوائی جہاز"],
  ["Kilogram : Weight :: Metre : ?", "Length", "Time", "Temperature", "Volume", "کلوگرام سے وزن ناپتے ہیں، تو میٹر سے کیا ناپتے ہیں؟", "Length = لمبائی"],
  ["Nose : Smell :: Tongue : ?", "Taste", "Hear", "See", "Touch", "ناک سے سونگھتے ہیں، تو زبان سے کیا کرتے ہیں؟", "Taste = چکھنا"],
  ["Week : Days :: Year : ?", "Months", "Hours", "Minutes", "Seconds", "ہفتہ دنوں سے بنتا ہے، تو سال کس سے بنتا ہے؟", "Months = مہینے"],
  ["Triangle : 3 :: Pentagon : ?", "5", "4", "6", "8", "تکون کے 3 ضلعے ہوتے ہیں، تو Pentagon (مخمس) کے کتنے ہوتے ہیں؟", "Pentagon کے 5 ضلعے ہوتے ہیں۔"],
  ["Blind : Sight :: Deaf : ?", "Hearing", "Speech", "Smell", "Touch", "نابینا میں نظر نہیں ہوتی، تو بہرے میں کیا نہیں ہوتا؟", "Hearing = سننے کی صلاحیت"],
  ["Egypt : Cairo :: Turkey : ?", "Ankara", "Istanbul", "Izmir", "Athens", "قاہرہ مصر کا دارالحکومت ہے، تو ترکی کا دارالحکومت کیا ہے؟", "Ankara = انقرہ (استنبول سب سے بڑا شہر ہے، دارالحکومت نہیں)"],
  ["6 : 36 :: 8 : ?", "64", "48", "56", "72", "6 کا تعلق 36 سے ہے، تو اسی اصول سے 8 کا تعلق کس عدد سے ہوگا؟", "6 × 6 = 36 (مربع)، اسی طرح 8 × 8 = 64"],
  ["2 : 8 :: 5 : ?", "125", "25", "20", "40", "2 کا مکعب 8 ہے، تو 5 کا مکعب کیا ہے؟", "2 × 2 × 2 = 8، اسی طرح 5 × 5 × 5 = 125"],

  // More odd one out
  odd('گلاب، چنبیلی، کنول، گاجر', 'Carrot', 'Rose', 'Jasmine', 'Lotus', "گاجر سبزی ہے، باقی سب پھول ہیں۔"),
  odd('وہیل، شارک، سالمن، ٹونا', 'Whale', 'Shark', 'Salmon', 'Tuna', "وہیل ممالیہ ہے جو پھیپھڑوں سے سانس لیتی ہے، باقی سب مچھلیاں ہیں۔"),
  odd('ایشیا، افریقہ، یورپ، پاکستان', 'Pakistan', 'Asia', 'Africa', 'Europe', "پاکستان ایک ملک ہے، باقی سب براعظم ہیں۔"),
  odd('27، 8، 64، 100', '100', '8', '27', '64', "8، 27 اور 64 مکعب اعداد ہیں (2، 3 اور 4 کے)، 100 مکعب عدد نہیں۔"),
  odd('13، 17، 19، 21', '21', '13', '17', '19', "21 = 3 × 7، اس لیے مفرد نہیں۔ باقی سب مفرد (prime) اعداد ہیں۔"),
  odd('بڑھئی، درزی، ڈاکٹر، ہتھوڑا', 'Hammer', 'Carpenter', 'Tailor', 'Doctor', "ہتھوڑا ایک اوزار ہے، باقی سب پیشے ہیں۔"),
  odd('ستار، بانسری، طبلہ، کتاب', 'Book', 'Sitar', 'Flute', 'Tabla', "کتاب موسیقی کا ساز نہیں، باقی سب ساز ہیں۔"),
  odd('مکڑی، چیونٹی، مکھی، مچھر', 'Spider', 'Ant', 'Housefly', 'Mosquito', "مکڑی کی 8 ٹانگیں ہوتی ہیں، باقی سب کیڑے ہیں جن کی 6 ٹانگیں ہوتی ہیں۔"),
  odd('کلومیٹر، میٹر، سینٹی میٹر، لیٹر', 'Litre', 'Kilometre', 'Metre', 'Centimetre', "لیٹر سے مائع ناپتے ہیں، باقی سب لمبائی کی اکائیاں ہیں۔"),
  odd('A، E، I، M', 'M', 'A', 'E', 'I', "A، E اور I حروفِ علت (vowels) ہیں، M نہیں۔"),

  // More coding - decoding
  ["If PEN is coded as QFO, how is INK coded?", "JOL", "JNL", "HMJ", "JOK", "کوڈنگ: PEN کو QFO لکھا گیا ہے۔ اسی اصول سے INK کو کیا لکھیں گے؟", "ہر حرف ایک قدم آگے: I→J، N→O، K→L = JOL"],
  ["If CAT is coded as ECV, how is DOG coded?", "FQI", "EPH", "FPI", "GQI", "کوڈنگ: CAT کو ECV لکھا گیا ہے۔ اسی اصول سے DOG کو کیا لکھیں گے؟", "ہر حرف دو قدم آگے: D→F، O→Q، G→I = FQI"],
  ["If A = 1, B = 2 ... Z = 26, then CAB = ?", "6", "5", "7", "312", "اگر A=1، B=2 ... Z=26 ہو تو CAB کے حروف کا مجموعہ کتنا ہوگا؟", "C=3، A=1، B=2 → 3 + 1 + 2 = 6"],
  ["If A = 26, B = 25 ... Z = 1, then what is the value of C?", "24", "3", "23", "25", "اگر حروف کو الٹے نمبر دیے جائیں (A=26، B=25 ... Z=1) تو C کا نمبر کیا ہوگا؟", "A=26، B=25، C=24"],
  ["If LION is written as NOIL, how is TIGER written?", "REGIT", "REGTI", "TIGRE", "RGEIT", "کوڈنگ: LION کو NOIL لکھا گیا ہے۔ اسی اصول سے TIGER کو کیا لکھیں گے؟", "لفظ الٹا لکھا گیا ہے۔ TIGER الٹا = REGIT"],
  ["If 3 * 4 = 25 and 2 * 3 = 13, then 4 * 5 = ?", "41", "20", "40", "45", "یہاں '*' کا خاص مطلب ہے۔ 3 * 4 = 25 اور 2 * 3 = 13 ہے، تو 4 * 5 کتنا ہوگا؟", "دونوں کے مربع جمع کریں: 9 + 16 = 25، 4 + 9 = 13، تو 16 + 25 = 41"],
  ["If '+' means '×' and '−' means '+', then 4 + 5 − 2 = ?", "22", "7", "11", "18", "اگر '+' کا مطلب ضرب اور '−' کا مطلب جمع ہو، تو 4 + 5 − 2 کتنا ہوگا؟", "بدل کر لکھیں: 4 × 5 + 2 = 20 + 2 = 22"],
  ["If 'red' is called 'blue' and 'blue' is called 'green', what is the colour of the clear sky called?", "Green", "Blue", "Red", "White", "اگر سرخ کو نیلا اور نیلے کو سبز کہا جائے، تو صاف آسمان کا رنگ کیا کہلائے گا؟", "آسمان نیلا ہے، اور نیلے کو یہاں 'سبز' کہا گیا ہے → Green"],

  // More directions
  ["If you face west and turn right, which direction will you face?", "North", "South", "East", "North-West", "اگر آپ کا منہ مغرب کی طرف ہو اور آپ دائیں مڑیں تو منہ کس سمت ہوگا؟", "مغرب کی طرف منہ ہو تو دایاں ہاتھ شمال (North) کی طرف ہوتا ہے۔"],
  ["If you face south and turn left, which direction will you face?", "East", "West", "North", "South-West", "اگر آپ کا منہ جنوب کی طرف ہو اور آپ بائیں مڑیں تو منہ کس سمت ہوگا؟", "جنوب کی طرف منہ ہو تو بایاں ہاتھ مشرق (East) کی طرف ہوتا ہے۔"],
  ["A man walks 3 km east and then 4 km north. How far is he from the start?", "5 km", "7 km", "1 km", "6 km", "ایک آدمی 3 کلومیٹر مشرق اور پھر 4 کلومیٹر شمال جاتا ہے۔ وہ شروع والی جگہ سے سیدھا کتنی دور ہے؟", "قائمۃ الزاویہ تکون: 3² + 4² = 9 + 16 = 25، اور 25 کا جذر 5 کلومیٹر"],
  ["A man walks 6 km south and then 8 km west. How far is he from the start?", "10 km", "14 km", "2 km", "12 km", "ایک آدمی 6 کلومیٹر جنوب اور پھر 8 کلومیٹر مغرب جاتا ہے۔ وہ شروع والی جگہ سے سیدھا کتنی دور ہے؟", "6² + 8² = 36 + 64 = 100، اور 100 کا جذر 10 کلومیٹر"],
  ["In the evening, if you face the setting sun, which direction is on your left?", "South", "North", "East", "West", "شام کو ڈوبتے سورج کی طرف منہ ہو تو آپ کے بائیں ہاتھ کون سی سمت ہوگی؟", "سورج مغرب میں ڈوبتا ہے۔ مغرب کی طرف منہ ہو تو بائیں طرف جنوب (South) ہے۔"],
  ["A girl walks 5 m north, then 5 m south. How far is she from the start?", "0 m", "10 m", "5 m", "25 m", "ایک لڑکی 5 میٹر شمال اور پھر 5 میٹر جنوب جاتی ہے۔ وہ شروع والی جگہ سے کتنی دور ہے؟", "جتنا آگے گئی اتنا ہی واپس آئی، اس لیے فاصلہ 0"],
  ["Which direction is opposite to South-East?", "North-West", "North-East", "South-West", "North", "جنوب مشرق (South-East) کی بالکل الٹی سمت کون سی ہے؟", "South کا الٹ North اور East کا الٹ West → North-West (شمال مغرب)"],

  // More blood relations
  ["The wife of my father's only son is my (I am a woman):", "Sister-in-law", "Sister", "Mother", "Aunt", "میں ایک عورت ہوں۔ میرے والد کے اکلوتے بیٹے کی بیوی میری کیا لگتی ہے؟", "والد کا اکلوتا بیٹا میرا بھائی ہے، اور بھائی کی بیوی = بھابھی (Sister-in-law)"],
  ["The sister of my mother is my:", "Aunt", "Niece", "Cousin", "Grandmother", "میری والدہ کی بہن میری کیا لگتی ہیں؟", "Aunt = خالہ"],
  ["The daughter of my brother is my:", "Niece", "Nephew", "Cousin", "Aunt", "میرے بھائی کی بیٹی میری کیا لگتی ہے؟", "Niece = بھتیجی"],
  ["The father of my wife is my:", "Father-in-law", "Grandfather", "Uncle", "Brother-in-law", "میری بیوی کے والد میرے کیا لگتے ہیں؟", "Father-in-law = سسر"],
  ["A is the father of B, and B is the father of C. A is C's:", "Grandfather", "Father", "Uncle", "Brother", "A، B کا والد ہے اور B، C کا والد ہے۔ A، C کا کیا لگتا ہے؟", "والد کا والد = دادا (Grandfather)"],
  ["A is B's sister, and B is C's mother. A is C's:", "Aunt", "Sister", "Mother", "Niece", "A، B کی بہن ہے اور B، C کی ماں ہے۔ A، C کی کیا لگتی ہے؟", "ماں کی بہن = خالہ (Aunt)"],
  ["A man said about a woman, 'Her mother is the only daughter of my mother.' The man is the woman's:", "Uncle", "Father", "Brother", "Grandfather", "ایک آدمی نے ایک عورت کے بارے میں کہا: 'اس کی ماں میری ماں کی اکلوتی بیٹی ہے۔' آدمی اس عورت کا کیا لگتا ہے؟", "میری ماں کی اکلوتی بیٹی = میری بہن۔ عورت میری بہن کی بیٹی ہے، اس لیے میں اس کا ماموں (Uncle) ہوں۔"],

  // More arithmetic
  ["What is 15% of 300?", "45", "30", "50", "60", "300 کا 15 فیصد کتنا ہے؟", "300 × 15 ÷ 100 = 45"],
  ["What is 40% of 150?", "60", "40", "50", "75", "150 کا 40 فیصد کتنا ہے؟", "150 × 40 ÷ 100 = 60"],
  ["30 is what percent of 120?", "25%", "30%", "20%", "40%", "30، 120 کا کتنے فیصد ہے؟", "30 ÷ 120 × 100 = 25%"],
  ["What is the square root of 225?", "15", "25", "14", "16", "225 کا جذر (Square root) کیا ہے؟", "15 × 15 = 225"],
  ["What is the cube of 4?", "64", "16", "12", "48", "4 کا مکعب (Cube) کیا ہے؟", "4 × 4 × 4 = 64"],
  ["What is the average of the first five natural numbers?", "3", "2.5", "5", "15", "پہلے پانچ قدرتی اعداد (1 سے 5) کی اوسط کیا ہے؟", "(1 + 2 + 3 + 4 + 5) ÷ 5 = 15 ÷ 5 = 3"],
  ["What is the sum of the numbers from 1 to 100?", "5050", "5000", "5500", "10100", "1 سے 100 تک تمام اعداد کا مجموعہ کیا ہے؟", "فارمولا: n × (n + 1) ÷ 2 = 100 × 101 ÷ 2 = 5050"],
  ["A car covers 240 km in 4 hours. What is its speed?", "60 km/h", "80 km/h", "50 km/h", "40 km/h", "ایک گاڑی 4 گھنٹے میں 240 کلومیٹر طے کرتی ہے۔ اس کی رفتار کیا ہے؟", "رفتار = فاصلہ ÷ وقت = 240 ÷ 4 = 60 کلومیٹر فی گھنٹہ"],
  ["A 100 m long train passes a pole in 5 seconds. What is its speed?", "72 km/h", "20 km/h", "50 km/h", "100 km/h", "100 میٹر لمبی ٹرین ایک کھمبے کو 5 سیکنڈ میں پار کرتی ہے۔ اس کی رفتار کیا ہے؟", "100 ÷ 5 = 20 میٹر فی سیکنڈ۔ کلومیٹر فی گھنٹہ کے لیے 3.6 سے ضرب: 20 × 3.6 = 72"],
  ["A can do a job in 10 days and B in 15 days. Working together, they will finish it in:", "6 days", "5 days", "12 days", "25 days", "A ایک کام 10 دن میں اور B وہی کام 15 دن میں کرتا ہے۔ دونوں مل کر کتنے دن میں کریں گے؟", "(10 × 15) ÷ (10 + 15) = 150 ÷ 25 = 6 دن"],
  ["8 men can build a wall in 6 days. How many days will 12 men take?", "4 days", "9 days", "3 days", "5 days", "8 آدمی ایک دیوار 6 دن میں بناتے ہیں۔ 12 آدمی کتنے دن لیں گے؟", "کل کام = 8 × 6 = 48، تو 48 ÷ 12 = 4 دن"],
  ["Bought for Rs. 200 and sold for Rs. 150. What is the loss percentage?", "25%", "50%", "33%", "20%", "ایک چیز 200 روپے میں خریدی اور 150 میں بیچی۔ کتنے فیصد نقصان ہوا؟", "نقصان = 50 روپے۔ 50 ÷ 200 × 100 = 25%"],
  ["Divide Rs. 500 between two people in the ratio 2 : 3. What is the larger share?", "Rs. 300", "Rs. 200", "Rs. 250", "Rs. 350", "500 روپے کو 2 : 3 کی نسبت سے تقسیم کریں۔ بڑا حصہ کتنا ہوگا؟", "کل حصے 2 + 3 = 5۔ ایک حصہ 500 ÷ 5 = 100، بڑا حصہ 3 × 100 = 300 روپے"],
  ["What is the area of a rectangle 8 m long and 5 m wide?", "40 m²", "26 m²", "13 m²", "80 m²", "8 میٹر لمبے اور 5 میٹر چوڑے مستطیل کا رقبہ کتنا ہے؟", "رقبہ = لمبائی × چوڑائی = 8 × 5 = 40 مربع میٹر"],
  ["What is the perimeter of a square with a side of 6 cm?", "24 cm", "36 cm", "12 cm", "18 cm", "6 سینٹی میٹر ضلع والے مربع کا احاطہ (Perimeter) کتنا ہے؟", "احاطہ = 4 × ضلع = 4 × 6 = 24 سینٹی میٹر"],
  ["What is the LCM of 8 and 12?", "24", "48", "4", "96", "8 اور 12 کا ذو اضعافِ اقل (LCM) کیا ہے؟", "8 کا پہاڑا: 8، 16، 24 اور 12 کا: 12، 24 — پہلا مشترک عدد 24"],
  ["10 + 5 × 2 = ?", "20", "30", "25", "17", "10 + 5 × 2 کا جواب کیا ہے؟", "پہلے ضرب، پھر جمع (DMAS): 5 × 2 = 10، پھر 10 + 10 = 20"],
  ["If 3x + 4 = 19, then x = ?", "5", "4", "6", "7", "اگر 3x + 4 = 19 ہو تو x کیا ہے؟", "3x = 19 − 4 = 15، تو x = 15 ÷ 3 = 5"],
  ["What is the only even prime number?", "2", "4", "1", "6", "وہ کون سا واحد جفت عدد ہے جو مفرد (prime) بھی ہے؟", "2 صرف 1 اور خود پر تقسیم ہوتا ہے۔ باقی ہر جفت عدد 2 پر بھی تقسیم ہو جاتا ہے۔"],
  ["A father is 3 times as old as his son. The sum of their ages is 48. How old is the son?", "12", "16", "36", "14", "والد کی عمر بیٹے سے 3 گنا ہے۔ دونوں کی عمروں کا مجموعہ 48 ہے۔ بیٹے کی عمر کیا ہے؟", "کل 1 + 3 = 4 حصے۔ 48 ÷ 4 = 12 سال (والد 36)"],

  // More clock & calendar
  ["What is the angle between the hour and minute hands at 4:00?", "120°", "90°", "100°", "150°", "4 بجے گھڑی کی دونوں سوئیوں کے درمیان کتنا زاویہ ہوتا ہے؟", "ہر گھنٹہ 30° ہے: 4 × 30° = 120°"],
  ["How many degrees does the minute hand move in 10 minutes?", "60°", "30°", "10°", "90°", "منٹ والی سوئی 10 منٹ میں کتنے درجے گھومتی ہے؟", "60 منٹ میں 360°، یعنی ہر منٹ 6°۔ 10 × 6° = 60°"],
  ["How many days are there in a leap year?", "366", "365", "364", "360", "لیپ کے سال میں کتنے دن ہوتے ہیں؟", "لیپ کے سال میں فروری کے 29 دن ہوتے ہیں، اس لیے کل 366"],
  ["Which of these was a leap year?", "2024", "2022", "2023", "2025", "ان میں سے کون سا لیپ کا سال تھا؟", "جو سال 4 پر پورا تقسیم ہو: 2024 ÷ 4 = 506"],
  ["If today is Friday, what day will it be after 30 days?", "Sunday", "Saturday", "Monday", "Friday", "اگر آج جمعہ ہے تو 30 دن بعد کون سا دن ہوگا؟", "30 = 4 ہفتے (28 دن) + 2 دن۔ جمعہ + 2 دن = اتوار (Sunday)"],
  ["If yesterday was Tuesday, what day will tomorrow be?", "Thursday", "Wednesday", "Friday", "Monday", "اگر گزرا ہوا کل منگل تھا تو آنے والا کل کون سا دن ہوگا؟", "کل منگل → آج بدھ → آنے والا کل جمعرات (Thursday)"],

  // More reasoning
  ["In a row, Sara is 8th from the left and 13th from the right. How many students are in the row?", "20", "21", "19", "22", "قطار میں سارہ بائیں سے آٹھویں اور دائیں سے تیرھویں نمبر پر ہے۔ قطار میں کل کتنے طلبہ ہیں؟", "کل = 8 + 13 − 1 = 20 (سارہ دو بار گنی گئی، اس لیے 1 کم کیا)"],
  ["A is older than B, C is older than A. Who is the oldest?", "C", "A", "B", "Cannot be determined", "A، B سے بڑا ہے اور C، A سے بڑا ہے۔ سب سے بڑا کون ہے؟", "ترتیب: C > A > B — سب سے بڑا C"],
  ["All roses are flowers. Some flowers are red. Therefore:", "Some roses may be red, but it is not certain", "All roses are red", "No rose is red", "All flowers are roses", "تمام گلاب پھول ہیں۔ کچھ پھول سرخ ہیں۔ کیا نتیجہ نکلتا ہے؟", "سرخ پھول گلاب بھی ہو سکتے ہیں اور کوئی دوسرے پھول بھی، اس لیے یقین سے نہیں کہا جا سکتا۔"],
  ["Five people shake hands with each other once. How many handshakes take place?", "10", "20", "25", "5", "پانچ لوگ ایک دوسرے سے ایک ایک بار ہاتھ ملاتے ہیں۔ کل کتنی بار ہاتھ ملائے گئے؟", "5 × 4 ÷ 2 = 10 (ہر مصافحہ دو لوگوں میں ہوتا ہے، اس لیے 2 سے تقسیم)"],
  ["How many faces does a cube have?", "6", "4", "8", "12", "مکعب (Cube) کی کتنی سطحیں (Faces) ہوتی ہیں؟", "6 سطحیں، جیسے لڈو کے پانسے کی۔ (8 کونے اور 12 کنارے ہوتے ہیں)"],
];

export default basicIntelligence;

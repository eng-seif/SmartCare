import catalog from '../data/catalog-additions.json'

// English -> Arabic dictionary. Keys are the exact English text shown in the UI (trimmed).
// To translate a new string, just add a line here. Anything missing stays in English.
export const AR: Record<string, string> = {
    // scan simulator
    'Scan simulator': 'محاكي المسح',
    'Close simulator': 'إغلاق المحاكي',
    'Pick a product to see its result as if you had scanned it.': 'اختر منتجًا لتظهر نتيجته كأنك مسحته.',
    'Could not load products.': 'تعذّر تحميل المنتجات.',
    'Try again': 'حاول مرة أخرى',
    'Loading products...': 'جارٍ تحميل المنتجات...',
    'Search products': 'ابحث عن منتج',
    'No matching products.': 'لا توجد منتجات مطابقة.',
    'Product selected.': 'تم اختيار المنتج.',
    ...Object.fromEntries(catalog.products.map(p => [p.title, p.ar])),
    'Label-based screening, not a diagnosis or a guarantee of safety.': 'فحص مبني على بيانات الملصق، وليس تشخيصًا أو ضمانًا للسلامة.',
    'Nutrition is shown per catalog serving. Missing values are marked —, never assumed to be zero. Check the package and portion size.': 'القيم الغذائية لكل حصة مسجلة في الكتالوج. البيانات الناقصة تظهر — ولا تُعتبر صفرًا. راجع العبوة وحجم الحصة.',
    'GI: low up to 55, moderate 56–69, high from 70. GL: low up to 10, moderate above 10 and below 20, high from 20. The stricter diabetes screen uses both.': 'المؤشر السكري: منخفض حتى ٥٥، متوسط ٥٦–٦٩، مرتفع من ٧٠. الحمل السكري: منخفض حتى ١٠، متوسط فوق ١٠ وأقل من ٢٠، مرتفع من ٢٠. فحص السكري يستخدم الاثنين.',
    'Understand the screening rules': 'افهم قواعد الفحص',
    'Within screening rules': 'ضمن قواعد الفحص',
    'No flags under the selected screening rules': 'لا توجد ملاحظات وفق قواعد الفحص المختارة',
    'No flags under the selected screening rules. Portion size and your clinician’s advice still matter.': 'لا توجد ملاحظات وفق قواعد الفحص المختارة. حجم الحصة وإرشادات طبيبك ما زالوا مهمين.',
    'Review portions or missing label data': 'راجع حجم الحصص والبيانات الناقصة',
    'Some label data is missing. Totals are known subtotals, not complete intake.': 'بعض بيانات الملصق ناقصة. الإجماليات للقيم المعروفة فقط وليست إجماليًا مكتملًا.',
    'Review portions and product screening notes before choosing.': 'راجع الحصص وأسباب تقييم المنتجات قبل الاختيار.',
    'Sugar': 'السكر', 'Sugar screening limit': 'حد فحص السكر',
    'Sugar screening limit (g)': 'حد فحص السكر (جم)', 'Sodium screening limit': 'حد فحص الصوديوم',
    'Lactose status unknown': 'بيانات اللاكتوز غير متاحة', 'Gluten status unknown': 'بيانات الجلوتين غير متاحة',
    'Cart totals are per item serving × quantity, not a record of your whole day. Limits are screening targets, not medical prescriptions.': 'إجماليات السلة = قيم الحصة × الكمية، وليست سجلًا لأكلك طوال اليوم. الحدود أهداف للفحص وليست وصفات طبية.',
    'Compare available nutrition labels, see why a product is flagged, and use your health profile for personalized screening. Missing data is clearly marked.': 'قارن بيانات الملصقات المتاحة وافهم سبب تقييم كل منتج، واستخدم ملفك الصحي لفحص يناسبك. البيانات الناقصة موضحة.',
    // header / nav / footer
    'Healthy Market': 'السوق الصحي', 'Fathalla': 'فتح الله', 'Barcode Scanner': 'ماسح الباركود',
    'Health Profile & Smart Cart': 'الملف الصحي والسلة الذكية', 'Diabetic Protection Active': 'حماية مرضى السكر مفعّلة',
    'Search groceries, GI score, zero sugar...': 'ابحث عن منتجات، مؤشر السكر، بدون سكر...',
    'Sign in / Register': 'دخول / حساب جديد', 'Edit profile': 'تعديل الملف الصحي', 'Sign out': 'تسجيل الخروج',
    'Market': 'السوق', 'Scan': 'مسح', 'Cart': 'السلة', 'Profile': 'حسابي', 'Sign in': 'دخول', 'Account menu': 'قائمة الحساب',
    'Fathalla Healthy Market': 'ماركت فتح الله الصحي', 'Capstone Project': 'مشروع تخرج', 'Project': 'المشروع',
    'Capstone 2026': 'تخرج 2026', 'Version': 'الإصدار', 'Privacy Policy': 'سياسة الخصوصية',
    'Dietary Standards': 'المعايير الغذائية', 'Terms of Service': 'شروط الخدمة',
    'Helping people who manage diabetes and chronic conditions make safer grocery choices. Nutrition values are approximate and for information only.':
        'نساعد مرضى السكر وأصحاب الأمراض المزمنة على اختيار مشترياتهم بأمان. القيم الغذائية تقريبية وللمعلومات فقط.',
    '© 2026 Fathalla Healthy Market. Medical Disclaimer: this app is informational only. Always consult your physician before changing your diet or insulin dosage.':
        '© 2026 ماركت فتح الله الصحي. إخلاء مسؤولية طبي: هذا التطبيق للمعلومات فقط. استشر طبيبك دائماً قبل تغيير نظامك الغذائي أو جرعة الإنسولين.',
    // home
    'Built for Diabetic & Chronic-Condition Shoppers': 'مصمم لمرضى السكر وأصحاب الأمراض المزمنة',
    'Simple & Healthy Grocery Shopping at Fathalla': 'تسوّق صحي وبسيط من فتح الله',
    'Every product shows its glycemic index, added sugar, net carbs and sodium, and is matched against your own health profile so you can shop with confidence.':
        'كل منتج يعرض مؤشر السكر والسكر المضاف وصافي الكربوهيدرات والصوديوم، ويُقارن بملفك الصحي لتتسوق بثقة.',
    'Scan Barcode In-Store': 'امسح الباركود داخل المتجر', 'Medical Disclaimer': 'إخلاء مسؤولية طبي', 'Ask your doctor': 'اسأل طبيبك',
    'Live Health Monitor': 'المراقب الصحي المباشر', 'Current Cart Glycemic Status': 'الحالة السكرية للسلة الحالية',
    'SAFE': 'آمن', 'CAUTION': 'حذر', 'RISK': 'خطر', 'Safe Response': 'استجابة آمنة', 'Approaching Limit': 'اقتربت من الحد',
    'Spike Risk': 'خطر ارتفاع السكر', 'NO SPIKE RISK': 'لا خطر ارتفاع', 'NEAR LIMIT': 'قرب الحد', 'OVER LIMIT': 'تجاوز الحد',
    'added sugar': 'سكر مضاف', 'Sign in to personalize': 'سجّل دخولك للتخصيص', 'Limit:': 'الحد:', 'g max': 'جم كحد أقصى',
    'Item': 'منتج', 'Items': 'منتجات', 'in Your Smart Cart': 'في سلتك الذكية',
    'Diabetic Safe Only': 'مناسب لمرضى السكر فقط', 'Hide high-GI groceries': 'إخفاء الأطعمة عالية المؤشر', 'All': 'الكل',
    'Health-Aware Groceries': 'منتجات واعية صحياً', 'Every item is rated against your health profile': 'كل منتج يُقيَّم حسب ملفك الصحي',
    'Showing': 'عرض', 'of': 'من', 'Foods': 'منتجات', 'Price': 'السعر', 'EGP': 'ج.م', 'Add': 'أضف',
    'Diabetic Safe': 'آمن لمرضى السكر', '0% Added Sugar': '0% سكر مضاف', 'Use Caution': 'استخدم بحذر', 'Not Recommended': 'غير موصى به', 'Safe': 'آمن',
    'How We Rate Every Product': 'كيف نقيّم كل منتج', 'Simple, transparent rules based on published nutrition guidance.': 'قواعد بسيطة وشفافة مبنية على إرشادات التغذية المنشورة.',
    'Transparent Nutrition Data': 'بيانات غذائية شفافة',
    'Values come from product labels and published glycemic index tables, and are shown per serving.': 'القيم من ملصقات المنتجات وجداول مؤشر السكر المنشورة، وتُعرض لكل حصة.',
    'Per-serving values': 'قيم لكل حصة', 'Glycemic Index & Load': 'مؤشر السكر وحمله',
    'Glycemic index and load help you spot foods that raise blood sugar quickly, so you can pick steadier options.': 'يساعدك مؤشر السكر وحمله على اكتشاف الأطعمة التي ترفع السكر بسرعة لتختار بدائل أكثر ثباتاً.',
    'Know Your Spikes': 'اعرف ارتفاعات السكر', 'In-Branch Smart Scan': 'المسح الذكي داخل الفرع',
    "Use your phone's camera in any Fathalla aisle to scan physical packaging barcodes for an instantaneous glycemic green light and safe swap suggestions.":
        'استخدم كاميرا هاتفك داخل أي ممر في فتح الله لمسح باركود العبوة والحصول على تقييم فوري واقتراحات بدائل آمنة.',
    'Works with any catalog barcode': 'يعمل مع أي باركود في الكتالوج',
    // product page
    'Store': 'المتجر', 'Health Verdict': 'التقييم الصحي', 'Create a health profile to personalize this verdict.': 'أنشئ ملفاً صحياً لتخصيص هذا التقييم.',
    '100% Safe & Compatible with Your Health': 'آمن ومناسب 100% لحالتك الصحية', 'Caution Recommended': 'يُنصح بالحذر',
    'Not Recommended for Your Condition': 'غير موصى به لحالتك', 'Glycemic Index': 'مؤشر السكر', 'Glycemic Load': 'الحمل السكري',
    'Health Score': 'درجة الصحة', 'Nutrient Breakdown': 'التفاصيل الغذائية', '· per': '· لكل', 'Added Sugars': 'السكر المضاف',
    'Added Sugar': 'السكر المضاف', 'Added sugar': 'السكر المضاف', 'Net Carbs': 'صافي الكربوهيدرات', 'Net carbs': 'صافي الكربوهيدرات',
    'Sodium': 'الصوديوم', 'Lactose / Gluten': 'اللاكتوز / الجلوتين', 'Lactose-free': 'خالٍ من اللاكتوز', 'Has lactose': 'يحتوي لاكتوز',
    'Gluten-free': 'خالٍ من الجلوتين', 'Has gluten': 'يحتوي جلوتين', 'Contains lactose': 'يحتوي على لاكتوز', 'Contains gluten': 'يحتوي على جلوتين',
    'Fathalla Health Aisle': 'ممر فتح الله الصحي', 'Add to Cart': 'أضف للسلة', 'Add to Cart Anyway': 'أضف للسلة رغم ذلك', 'Added!': 'تمت الإضافة!',
    'Smart Dietary Swaps': 'بدائل غذائية ذكية', 'Healthier Alternatives for You': 'بدائل صحية مناسبة لك', 'SUGAR': 'السكر',
    'NET CARBS': 'صافي الكربوهيدرات', 'SODIUM': 'الصوديوم', 'Swap & Add': 'استبدل وأضف', 'each': 'للقطعة',
    // cart
    'Metabolic Wellness Architecture': 'العافية الأيضية', 'Personalized Health Profile & Interactive Smart Cart': 'ملفك الصحي الشخصي والسلة الذكية',
    'No conditions selected': 'لم يتم اختيار حالات', 'Target Intake Safeguards': 'حدود الاستهلاك المستهدفة',
    'Max Added Sugars': 'أقصى سكر مضاف', 'Max Net Carbs': 'أقصى كربوهيدرات صافية', 'Daily Sodium limit': 'الحد اليومي للصوديوم', 'limit': 'الحد',
    'Real-Time Cart Screening': 'فحص السلة اللحظي', 'Cart is within your limits': 'سلتك ضمن حدودك', 'Review before checkout': 'راجع قبل الدفع',
    'Approaching your limits': 'اقتربت من حدودك', 'Cart is Empty': 'السلة فارغة', 'EMPTY': 'فارغة', 'ADD ITEMS': 'أضف منتجات',
    'Your cart is empty.': 'سلتك فارغة.', 'Your cart is empty': 'سلتك فارغة', 'Browse the market': 'تصفح السوق', 'or': 'أو', 'scan a barcode': 'امسح باركود',
    'Inspected Cart Items (': 'المنتجات المفحوصة (', 'Heads up:': 'تنبيه:', 'is': '', 'are': '',
    'not recommended for your profile.': 'غير موصى به لملفك الصحي.', 'Total': 'الإجمالي',
    'Proceed to Secure Health Checkout': 'المتابعة إلى الدفع الآمن', 'Decrease quantity': 'تقليل الكمية', 'Increase quantity': 'زيادة الكمية', 'Remove item': 'حذف المنتج',
    'Sign in to Monitor': 'سجّل الدخول للمراقبة',
    // scanner
    'Who will eat this?': 'من سيتناول المنتج؟',
    'Me (from my profile)': 'أنا (من ملفي الصحي)',
    'Child 4–8 years': 'طفل ٤–٨ سنوات',
    'Child 9–13 years': 'طفل ٩–١٣ سنة',
    'Teen 14–18 years': 'مراهق ١٤–١٨ سنة',
    'Adult man': 'رجل بالغ',
    'Adult woman': 'امرأة بالغة',
    'Daily limits': 'الحدود اليومية',
    'Servings you will eat': 'عدد الحصص التي ستأكلها',
    'One serving': 'الحصة الواحدة',
    'Fewer servings': 'حصص أقل',
    'More servings': 'حصص أكثر',
    'Automatic': 'تلقائي',
    'Leave empty to calculate them from age, gender and conditions. Fill in only the numbers your doctor gave you.': 'اتركها فارغة لتُحسب حسب العمر والنوع والحالة الصحية. اكتب فقط الأرقام التي حددها لك الطبيب.',
    'Saturated fat': 'الدهون المشبعة',
    'Scan a barcode to see the clinical verdict here.': 'امسح باركود لعرض التقييم هنا.', 'Profile Match': 'مطابقة الملف',
    'Point your camera at any grocery item for an instant clinical verdict.': 'وجّه الكاميرا نحو أي منتج للحصول على تقييم فوري.',
    'Point your camera at a barcode. Hold it steady about 15-25 cm away.': 'وجّه الكاميرا نحو الباركود وثبّتها على بعد 15-25 سم.',
    'Live scanning is not supported in this browser. Enter the barcode manually.': 'المسح المباشر غير مدعوم في هذا المتصفح. أدخل الباركود يدوياً.',
    'Camera access was denied. Allow the camera in the address bar, or enter the barcode manually.': 'تم رفض الوصول للكاميرا. اسمح بها من شريط العنوان أو أدخل الباركود يدوياً.',
    'Could not start the scanner. Enter the barcode manually.': 'تعذر تشغيل الماسح. أدخل الباركود يدوياً.',
    'Enter barcode, e.g. 6221000111001': 'أدخل الباركود، مثال: 6221000111001', 'Look up': 'بحث', 'Alternatives': 'البدائل',
    'Add to Cart Now': 'أضف للسلة الآن', 'CODE:': 'الكود:',
    // register / profile
    'Personalized Metabolic Enrollment': 'التسجيل الصحي المخصص', 'Create Your Personalized Health & Grocery Account': 'أنشئ حسابك الصحي الشخصي',
    'Welcome back': 'مرحباً بعودتك',
    'We calibrate every product in Fathalla based on your health conditions, removing hidden sugars and excess sodium before you shop.':
        'نضبط كل منتج في فتح الله حسب حالتك الصحية، ونُبعد السكريات المخفية والصوديوم الزائد قبل أن تتسوق.',
    'Part 1: Personal & Account Details': 'الجزء 1: البيانات الشخصية وبيانات الحساب', 'Account Details': 'بيانات الحساب',
    'Full name': 'الاسم الكامل', 'Age': 'السن', 'Male': 'ذكر', 'Female': 'أنثى', 'Email address': 'البريد الإلكتروني',
    'Password (min 6 characters)': 'كلمة المرور (6 أحرف على الأقل)', 'Select Your Chronic Health Conditions': 'اختر أمراضك المزمنة',
    'ACTIVE': 'محدد', 'Complete Registration & Activate Safe Cart': 'إتمام التسجيل وتفعيل السلة الآمنة', 'Please wait...': 'يرجى الانتظار...',
    '✓ Done! Redirecting...': '✓ تم! جارٍ التحويل...', 'Already registered? Sign in': 'لديك حساب؟ سجّل الدخول', 'New here? Create an account': 'جديد هنا؟ أنشئ حساباً',
    'Account created. Check your email and confirm it, then sign in.': 'تم إنشاء الحساب. افحص بريدك وأكّد الحساب ثم سجّل الدخول.',
    'Edit Your Health Profile': 'تعديل ملفك الصحي', 'Signed in as': 'مسجّل باسم', 'Personal Details': 'البيانات الشخصية',
    'Chronic Health Conditions': 'الأمراض المزمنة', 'Max added sugar (g)': 'أقصى سكر مضاف (جم)', 'Max net carbs (g)': 'أقصى كربوهيدرات صافية (جم)',
    'Max sodium (mg)': 'أقصى صوديوم (مجم)', 'Save Profile': 'حفظ الملف', 'Saving...': 'جارٍ الحفظ...',
    'Profile saved. Your verdicts are now recalculated.': 'تم حفظ الملف. أُعيد حساب التقييمات.',
    'Type 2 Diabetes': 'السكري من النوع الثاني', 'Type 1 Diabetes': 'السكري من النوع الأول', 'Prediabetes / Insulin Resistance': 'ما قبل السكري / مقاومة الإنسولين',
    'Hypertension': 'ارتفاع ضغط الدم', 'Cardiovascular / Cholesterol': 'القلب والكوليسترول', 'Lactose Intolerance': 'حساسية اللاكتوز',
    'Celiac / Gluten Sensitivity': 'حساسية الجلوتين / السيلياك',
    // categories
    'Dairy': 'ألبان', 'Bakery': 'مخبوزات', 'Beverages': 'مشروبات', 'Grains': 'حبوب', 'Pantry': 'مؤن', 'Snacks': 'وجبات خفيفة', 'Protein': 'بروتين', 'Juices': 'عصائر',
    'Fruits': 'فاكهة', 'Vegetables': 'خضار',
    '500 g raw': '٥٠٠ جم طازج', '1 kg raw': '١ كجم طازج',
    'Reference retail price; not a confirmed Fathalla price.': 'سعر استرشادي من متجر خارجي؛ ليس سعرًا مؤكدًا لفتح الله.',
    'Illustrative AI-generated image.': 'صورة توضيحية مولّدة بالذكاء الاصطناعي.',
    "The barcode is an internal catalog code, not a manufacturer's barcode.": 'الباركود كود داخلي للكتالوج، وليس باركود مصنع.',
    'Price reference': 'مصدر السعر الاسترشادي',
    'Price checked': 'تاريخ رصد السعر',
    // products
    'Plain Greek Yogurt': 'زبادي يوناني سادة', 'Low-Fat Milk': 'حليب قليل الدسم', 'Full-Fat Milk': 'حليب كامل الدسم', 'Unsweetened Almond Milk': 'حليب لوز بدون سكر',
    'White Cheese (Gebna Beda)': 'جبنة بيضاء', 'Flaxseed & Oat Bread': 'خبز بذور الكتان والشوفان', 'White Toast Bread': 'توست أبيض', 'Rolled Oats': 'شوفان',
    'Brown Lentils 1kg': 'عدس بني 1 كجم', 'White Rice 1kg': 'أرز أبيض 1 كجم', 'Pasta (Macaroni) 400g': 'مكرونة 400 جم', 'Cola Soft Drink 330ml': 'مشروب كولا 330 مل',
    'Sweetened Orange Juice': 'عصير برتقال محلى', 'Natural Orange Juice (No Added Sugar)': 'عصير برتقال طبيعي (بدون سكر مضاف)', 'Unsweetened Green Tea': 'شاي أخضر بدون سكر',
    'Strawberry Jam': 'مربى فراولة', 'Raw Almonds': 'لوز نيء', 'Dried Dates': 'تمر مجفف', 'Milk Chocolate Bar': 'شوكولاتة بالحليب', 'Sweet Biscuits': 'بسكويت محلى',
    'Boiled Eggs (2)': 'بيض مسلوق (2)', 'Canned Tuna in Water': 'تونة معلبة بالماء', 'Chickpeas (Cooked)': 'حمص مطبوخ',
    // serving sizes
    '170 g cup': 'علبة 170 جم', '250 ml glass': 'كوب 250 مل', '40 g': '40 جم', '2 slices (60 g)': 'شريحتان (60 جم)', '40 g dry': '40 جم جاف',
    '150 g cooked': '150 جم مطبوخ', '330 ml can': 'علبة 330 مل', '1 tbsp (20 g)': 'ملعقة كبيرة (20 جم)', '30 g': '30 جم', '3 dates (30 g)': '3 تمرات (30 جم)',
    '40 g bar': 'لوح 40 جم', '4 biscuits (30 g)': '4 بسكويت (30 جم)', '2 large eggs': 'بيضتان كبيرتان', '80 g drained': '80 جم مصفّى', '100 g cooked': '100 جم مطبوخ', '250 ml cup': 'كوب 250 مل',
    // swap reasons
    'Zero sugar and zero carbs': 'بدون سكر وبدون كربوهيدرات', 'No added sugar': 'بدون سكر مضاف', 'Lower glycemic index and more fiber': 'مؤشر سكر أقل وألياف أكثر',
    'Much lower glycemic index and more fiber': 'مؤشر سكر أقل بكثير وألياف أكثر', 'No added sugar, minimal carbs': 'بدون سكر مضاف وكربوهيدرات قليلة',
    'Lower sugar with no added sugar, a safe choice for people with diabetes': 'سكر أقل وبدون سكر مضاف، خيار آمن لمرضى السكر',
}

// Dynamic sentences (single text nodes that contain numbers or names)
export const PATTERNS: [RegExp, string][] = [
    [/^High glycemic load \(([\d.]+)\)$/, 'حمل سكري مرتفع ($1)'],
    [/^Moderate glycemic load \(([\d.]+)\)$/, 'حمل سكري متوسط ($1)'],
    [/^Added "(.*)" to your smart cart$/, 'تمت إضافة "$1" إلى سلتك الذكية'],
    [/^Could not add to cart: (.*)$/, 'تعذرت الإضافة للسلة: $1'],
    [/^Barcode (\d+) matched\.$/, 'تم التعرف على الباركود $1.'],
    [/^No product found for barcode (\d+)\.$/, 'لا يوجد منتج بالباركود $1.'],
    [/^(\d+)% of your daily limit$/, '$1% من حدك اليومي'],
    [/^(\d+) UNSAFE ITEMS?$/, '$1 منتج غير آمن'],
    [/^GI: (\d+)$/, 'مؤشر السكر: $1'],
    [/^High glycemic index \((\d+)\)$/, 'مؤشر سكر مرتفع ($1)'],
    [/^Moderate glycemic index \((\d+)\)$/, 'مؤشر سكر متوسط ($1)'],
    [/^Added sugar ([\d.]+)g$/, 'سكر مضاف $1 جم'],
    [/^High sodium \((\d+)mg\)$/, 'صوديوم مرتفع ($1 مجم)'],
    [/^Saturated fat ([\d.]+)g$/, 'دهون مشبعة $1 جم'],
]

export function translate(core: string): string {
    const share = core.match(/^(Added sugar|Net carbs|Sodium|Saturated fat) ([\d.]+)(mg|g) is (\d+)% of the daily limit \(([\d.]+)(?:mg|g)\)\.$/)
    if (share) {
        const [, name, total, unit, percent, max] = share
        const names: Record<string, string> = { 'Added sugar': 'السكر المضاف', 'Net carbs': 'صافي الكربوهيدرات', Sodium: 'الصوديوم', 'Saturated fat': 'الدهون المشبعة' }
        const u = unit === 'mg' ? 'مجم' : 'جم'
        return `${names[name]} ${total} ${u} يمثل ${percent}% من الحد اليومي (${max} ${u}).`
    }
    const missing = core.match(/^Missing label data: (.+)\. Check the package before choosing\.$/)
    if (missing) {
        const labels: Record<string, string> = {
            sugar: 'السكر', 'net carbs': 'صافي الكربوهيدرات', sodium: 'الصوديوم',
            'GI or GL': 'المؤشر أو الحمل السكري', 'saturated fat': 'الدهون المشبعة',
            'lactose-free status': 'الخلو من اللاكتوز', 'gluten-free status': 'الخلو من الجلوتين',
        }
        return `بيانات ناقصة: ${labels[missing[1]] ?? missing[1]}. راجع العبوة قبل الاختيار.`
    }
    if (core in AR) return AR[core]
    for (const [re, out] of PATTERNS) if (re.test(core)) return core.replace(re, out)
    return core
}

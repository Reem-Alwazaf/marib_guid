/* =====================================
   دليل مأرب الشامل
   البيانات الأساسية لجميع الأماكن
===================================== */

const SECTORS = [
    "الفنادق والشقق الفندقية",
    "المطاعم",
    "المقاهي والاستراحات",
    "الحدائق والترفيه والمسابح والنوادي",
    "المولات والأسواق والتسوق",
    "المستشفيات",
    "العيادات والمراكز الطبية",
    "المختبرات الطبية",
    "الصيدليات ومخازن الأدوية",
    "الجهات الحكومية والخدمية",
    "الجامعات والكليات والمعاهد",
    "المدارس",
    "المعالم السياحية والتاريخية"
];

const rows = [
[0,"فندق بلقيس مأرب","شارع القصر / الحي السياسي","+967 6 302 377"],
[0,"فندق سبأ سكاي السياحي","F879+P84","+967 6 305 057"],
[0,"فندق إسطنبول","الميل – شارع صنعاء","+967 770 066 305"],
[0,"فندق نجوم الشام السياحي","مدينة مأرب – الموقع التفصيلي غير محدد",""],
[0,"فندق أللوتس للأجنحة والشقق المفروشة","شارع 26 سبتمبر، جوار جامع هايل والمجلس المحلي شرقاً","+967 6 300 993"],
[0,"فندق وأجنحة ملوك سبأ","شارع صنعاء","+967 711 020 330"],

[1,"المذاق اليمني","مدينة مأرب","+967 779 771 002"],
[1,"مطاعم الشيباني سبأ","شارع الأربعين","+967 6 305 111"],
[1,"مطاعم نجوم الشام","مدينة مأرب",""],
[1,"مطاعم البيك مندي","مدينة مأرب",""],
[1,"مطاعم الشيباني سوبر ديلوكس","مدينة مأرب",""],
[1,"مطعم أصل العرب","مدينة مأرب",""],
[1,"مطعم النخيل","مدينة مأرب",""],
[1,"مطعم ومطبخ القوازي","مدينة مأرب",""],
[1,"مطعم الشباني الحديث","مدينة مأرب",""],
[1,"مطاعم سرايا حرض","مدينة مأرب",""],
[1,"مطاعم ومخابز الشيباني بلاس","مدينة مأرب",""],
[1,"شعبيات مأرب","مدينة مأرب",""],
[1,"مطعم ومشويات فواز يسر","مدينة مأرب",""],
[1,"مطعم الطازج","مدينة مأرب",""],
[1,"مطعم الوجبة الذهبية","مدينة مأرب",""],
[1,"الشيباني للعصيد","مدينة مأرب",""],
[1,"أيقونة الصباح","مدينة مأرب",""],

[2,"قهوتنا","F878+RJ9","+967 771 983 811"],
[2,"استراحة خيمة الروضة","F8R7+8R9","+967 773 484 842"],
[2,"أيقونة الصباح","مدينة مأرب",""],

[3,"مأرب لاند الترفيهية","شارع سبأ، بجوار أكاديمية ديفرنت","+967 772 145 546"],
[3,"جرين سيتي الترفيهية","F836+H3C",""],
[3,"حديقة جرين سيتي الجديدة","F836+GJ",""],
[3,"حديقة ومسبح البلدة الطيبة","غرب مدرسة النجاح",""],
[3,"مسبح يمن لاند","طريق المطار، F85P+C84",""],
[3,"مسبح نجوم الشام","شارع صنعاء، شرق المطار",""],
[3,"نادي نجوم الشام الرياضي","F89G+CJC",""],
[3,"استراحة خيمة الروضة","F8R7+8R9","+967 773 484 842"],

[4,"مول صنعاء SANA'A MALL","الشارع العام، F87F+27P","+967 713 331 733"],
[4,"مأرب بارك","شارع الأربعين، F84F+822","+967 781 555 480"],
[4,"سوق هنت المركزي","مدينة مأرب",""],
[4,"المدينة هايبر","شارع الأربعين، بجوار المؤسسة الاقتصادية",""],
[4,"سوق أبو علي للخضروات والفواكه","طريق المطار",""],

[5,"هيئة مستشفى مأرب العام","شارع الهيئة / شارع القصر – ورد الوصفان في القوائم السابقة","+967 6 301 005"],
[5,"المستشفى العسكري العام","المجمع، قرب جامع عذبان","+967 6 302 298"],
[5,"مستشفى الحياة التخصصي","شارع سبأ، جوار مدرسة الميثاق","06300488"],
[5,"مستشفى الدكتور عارف التام","المجمع، جوار المستشفى العسكري، أمام جامع عذبان","06304540"],
[5,"المستشفى اليمني السعودي","المجمع، شارع الجامعة","+967 776 779 944"],
[5,"مستشفى السلام الدولي","جولة المؤسسة باتجاه سوق ابن عبود",""],
[5,"مستشفى نيوم التخصصي","F84C+C74",""],
[5,"مستشفى الفاو التخصصي","مدينة مأرب","+967 6 305 358"],
[5,"المستشفى السعودي الميداني","الميل",""],
[5,"المستشفى المدني بمأرب","F8HC+FV2، طريق N5","+967 715 663 782"],
[5,"مستشفى 26 سبتمبر","الجفينة – خارج نطاق مدينة مأرب بحسب التقسيم السابق",""],
[5,"مستشفى الشهيد محمد هائل للأمومة والطفولة","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[5,"مستشفى الطوارئ في حي الروضة","حي الروضة",""],
[5,"مستشفى النخبة","مدينة مأرب – العنوان التفصيلي غير محدد",""],

[6,"مركز العين الاستشاري لطب وجراحة العيون","المجمع، جوار الحديقة",""],
[6,"مستوصف مأرب الطبي العام","شارع الأربعين، F84F+JXC",""],
[6,"مركز الدكتورة شروق الطبي","مفرق السد، جوار مؤسسة العرش للتنمية الاجتماعية",""],
[6,"عيادة وصيدلية ومختبرات ابن الهيثم الطبية","FC5H+8RC","+967 711 446 683"],
[6,"المركز الألماني الطبي مأرب","شمال تجمع المرافق الطبية بالمدينة",""],
[6,"مجمع الشهيد محمد هائل الطبي","مدينة مأرب",""],
[6,"مركز الدكتور عارف التام – مركز أطفال","مدينة مأرب – الموقع التفصيلي غير محدد",""],
[6,"مركز الدكتورة ابتهال – نساء وولادة","مدينة مأرب – الموقع التفصيلي غير محدد",""],
[6,"مستوصف الغدير الطبي التخصصي","مدينة مأرب – الموقع التفصيلي غير محدد",""],
[6,"مستوصف الغريري الطبي التخصصي","مدينة مأرب – الموقع التفصيلي غير محدد",""],

[7,"المركز الوطني لمختبرات الصحة العامة المركزية","F849+C6X",""],
[7,"مختبرات العولقي التخصصية – فرع مأرب","حي الإشراف",""],

[8,"صيدلية سبأ كير","أمام هيئة مستشفى مأرب العام",""],
[8,"صيدلية جابر بن حيان","أمام هيئة مستشفى مأرب العام",""],
[8,"صيدلية تداوي الحديثة","أمام هيئة مستشفى مأرب العام",""],
[8,"صيدلية أم القرى","أمام هيئة مستشفى مأرب العام",""],
[8,"صيدلية المنير للأدوية","الشارع العام",""],
[8,"صيدلية أنسام فارما","الشارع العام",""],
[8,"صيدلية الحكمة","شارع سبأ",""],
[8,"صيدلية المجد","شارع سبأ",""],
[8,"صيدلية المنير 2","شارع سبأ",""],
[8,"صيدلية جابر بن حيان 1","شارع سبأ",""],
[8,"صيدلية مستشفى الحياة","شارع سبأ",""],
[8,"صيدلية الخضر","شارع سبأ",""],
[8,"صيدلية الأمل الحديثة","شارع سبأ",""],
[8,"صيدلية الرازي الحديثة","شارع سبأ",""],
[8,"صيدلية غزة","شارع الجامعة",""],
[8,"صيدلية الريان","شارع الجامعة",""],
[8,"صيدلية الجامعة","شارع الجامعة",""],
[8,"صيدلية رواد الأمل","شارع الجامعة",""],
[8,"صيدلية جابر بن حيان 10","شارع الجامعة",""],
[8,"صيدلية الفارس المركزية","شارع 26 سبتمبر",""],
[8,"صيدلية دوائك فارما","أمام المستشفى العسكري",""],
[8,"صيدلية نبض ميديكال","أمام المستشفى العسكري",""],
[8,"صيدلية السالمي","أمام المستشفى العسكري",""],
[8,"صيدلية الصحة والجمال","شارع صنعاء",""],
[8,"صيدلية الفهد فارما","شارع صنعاء",""],
[8,"صيدلية ميديكو فارما","شارع الأربعين",""],
[8,"صيدلية أسرتي","حي السلام",""],
[8,"صيدلية ابن حيان المركز الرئيسي","حي المطار",""],
[8,"صيدلية ركن العافية","حي المطار",""],
[8,"صيدلية الحديثة","حي المطار",""],
[8,"صيدلية نظم الدواء","حي المطار",""],
[8,"صيدلية النقيب المركزية","حي الروضة",""],
[8,"صيدلية عالم الصحة والجمال","حي الروضة",""],
[8,"صيدلية أرض الجنتين بلاس","حي الروضة",""],
[8,"صيدلية الأمجاد","حي الروضة",""],
[8,"صيدلية أرض الجنتين","حي الروضة",""],
[8,"صيدلية الحكمة","حي الروضة",""],
[8,"صيدلية كبسولة الشفاء","حي الروضة",""],
[8,"صيدلية العصرية","حي الروضة",""],
[8,"صيدلية الهلالي","حي الروضة",""],
[8,"صيدلية الصحة والجمال","سوق ابن عبود",""],
[8,"صيدلية روما","سوق ابن عبود",""],
[8,"صيدلية ركن الشفاء","خط الحصون",""],
[8,"صيدلية طيبة","خط الحصون",""],
[8,"صيدلية المستشار","خط الحصون",""],
[8,"صيدلية الوطنية الحديثة","خط الحصون",""],
[8,"صيدلية الصحة والجمال","خط الحصون",""],
[8,"صيدلية جابر بن حيان 6","حي الشركة",""],
[8,"صيدلية الصفوة","حي الشركة",""],
[8,"صيدلية عوافي","حي الشركة",""],
[8,"صيدلية الدواء الحديثة","حي الشركة",""],
[8,"صيدلية الزهراء","حي الشركة",""],

[9,"مصلحة الهجرة والجوازات والجنسية","F886+HMW",""],
[9,"مصلحة الأحوال المدنية والسجل المدني","F887+7HJ",""],
[9,"المجلس المحلي لمديرية مدينة مأرب","F85F+9X9","+967 6 303 688"],
[9,"مكتب المحافظة والسلطة المحلية","مدينة مأرب",""],
[9,"مكتب التربية والتعليم","مدينة مأرب",""],
[9,"مكتب الصحة العامة والسكان","مدينة مأرب","06302223"],
[9,"مكتب الأشغال العامة والطرق","مدينة مأرب",""],
[9,"مكتب الضرائب","شارع صرواح، جوار مصلحة الجوازات","06302210"],
[9,"مكتب الأوقاف والإرشاد","مدينة مأرب",""],
[9,"مكتب الشؤون الاجتماعية والعمل","مدينة مأرب",""],
[9,"مكتب الصناعة والتجارة","مدينة مأرب",""],
[9,"إدارة الأمن والشرطة","مدينة مأرب",""],
[9,"إدارة المرور","مدينة مأرب",""],
[9,"المحكمة والنيابة العامة","مدينة مأرب",""],
[9,"فرع البنك المركزي اليمني","مدينة مأرب","+967 6 303 438"],

[10,"جامعة إقليم سبأ","المجمع، جوار الصالة الرياضية المغلقة","+967 630 2008 / +967 630 1274"],
[10,"جامعة العلوم والتكنولوجيا – فرع مأرب","العنوان الحالي غير متحقق",""],
[10,"المعهد التقني الصناعي – مأرب","العنوان التفصيلي غير متحقق",""],
[10,"كلية الطب والعلوم الصحية – جامعة إقليم سبأ","ضمن جامعة إقليم سبأ","عبر الجامعة"],
[10,"كلية تكنولوجيا المعلومات وعلوم الحاسوب – جامعة إقليم سبأ","ضمن جامعة إقليم سبأ","عبر الجامعة"],
[10,"كلية العلوم الإدارية والمالية – جامعة إقليم سبأ","ضمن جامعة إقليم سبأ","عبر الجامعة"],
[10,"كلية التربية والعلوم الإنسانية والتطبيقية – جامعة إقليم سبأ","ضمن جامعة إقليم سبأ","عبر الجامعة"],

[11,"مدرسة أروى للبنات","مجمع الخير",""],
[11,"مدرسة القادسية","مدينة مأرب",""],
[11,"مدرسة الشدادي","مدينة مأرب",""],
[11,"مدرسة سمية","مدينة مأرب",""],
[11,"مدرسة حليمة السعدية","مدينة مأرب",""],
[11,"مدرسة حفصة آل سعود","مدينة مأرب",""],
[11,"مدرسة الحسن بن علي","الحمة",""],
[11,"مدرسة سماء مأرب","الميل – الروضة",""],
[11,"مدرسة خالد بن الوليد","الرميلة",""],
[11,"مدرسة 26","المنين",""],
[11,"مدرسة الفتح","آل مسلل",""],
[11,"مدرسة سد مأرب","آل مجيديع",""],
[11,"مدرسة أبو عبيدة بن الجراح","مديرية المدينة",""],
[11,"مدرسة النجاح بنين","مديرية المدينة",""],
[11,"مدرسة الكويت","مخيم السويداء – خارج نطاق المدينة الدقيق",""],
[11,"مدرسة رابعة العدوية","مديرية المدينة",""],
[11,"مدرسة جابر الشبواني","مديرية المدينة",""],
[11,"مدارس التميز بنين","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[11,"مدارس التميز بنات","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[11,"مدارس الارتقاء","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[11,"مدارس التفوق","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[11,"مدارس القمة","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[11,"مدرسة اليمن الحديث","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[11,"مدرسة النورس","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[11,"مدارس المعالي","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[11,"المدرسة النموذجية","مدينة مأرب – العنوان التفصيلي غير محدد",""],
[11,"مدرسة أرض الحضارة","مدينة مأرب – العنوان التفصيلي غير محدد",""],

[12,"سد مأرب العظيم","محيط مدينة مأرب – موقع أثري/سياحي",""],
[12,"معبد أوام (محرم بلقيس)","محيط مدينة مأرب – موقع أثري",""],
[12,"معبد برآن (عرش بلقيس)","محيط مدينة مأرب – موقع أثري",""],
[12,"جبل البلق الجنوبي","محيط مدينة مأرب",""],
[12,"المدينة القديمة","مدينة مأرب القديمة",""],

[0,"فندق أرض الجنتين","شارع أرض الجنتين",""],
[0,"فندق تاج السلام السياحي","مدينة مأرب – الرمز 515 كما ورد في القائمة الأولى",""],

[5,"مستشفى الحزمة","C9VX+QV5 – خارج مركز مدينة مأرب بحسب النطاق السابق",""],
[5,"مستشفى الوحدة بالحصون","F9C7+CWR – منطقة الحصون، خارج نطاق مركز المدينة",""],
[5,"مستشفى كرى العام","منطقة كرى، مديرية الوادي – خارج مدينة مأرب",""],

[6,"مستشفى السالم","مدينة مأرب – الموقع التفصيلي غير محدد",""],
[6,"مركز طبي في المجمع","المجمع، مدينة مأرب – الاسم الرسمي غير متوفر",""]
];

/* =====================================
   تحويل البيانات إلى كائنات الأماكن
===================================== */

const places = rows.map(([s, name, location, phone]) => ({
    sector: SECTORS[s],
    name,
    location,
    phone
}));

/* =====================================
   صور جميع الأماكن
===================================== */

const IMAGES_FOLDER = "images";

const placeImages = {

    // الفنادق
    "فندق بلقيس مأرب": "images/belg.jpeg",
    "فندق سبأ سكاي السياحي": "images/سبا ف.jpg",
    "فندق إسطنبول": "images/astanbal.jpeg",
    "فندق تاج السلام السياحي": "images/tag alsalam.jpeg",
    "فندق نجوم الشام السياحي": "images/alsham.jpeg",
    "فندق أللوتس للأجنحة والشقق المفروشة": "images/lots.jpeg",
    "فندق وأجنحة ملوك سبأ": "images/sbaa.jpg",

    // المطاعم
    "المذاق اليمني": "images/مذاق م.jpg",
    "مطاعم الشيباني سبأ": "images/شيباني م.jpل",
    "مطاعم نجوم الشام": "",
    "مطاعم البيك مندي": "",
    "مطعم أصل العرب": "",
    "مطعم النخيل": "images/نخيل م.jpg",
    "مطعم ومطبخ القوازي": "images/قوزي م.jpg",
    "مطعم الشباني الحديث": "",
    "مطاعم سرايا حرض": "images/سرايا م.jpg",
    "مطاعم ومخابز الشيباني بلاس": "",
    "شعبيات مأرب": "",
    "مطعم ومشويات فواز يسر": "images/فواز م.jpg",
    "الشيباني للعصيد": "",

    // المقاهي والاستراحات
    "قهوتنا": "",
    "استراحة خيمة الروضة": "",

    // الحدائق والترفيه والمسابح
    "مأرب لاند الترفيهية": "",
    "جرين سيتي الترفيهية": "",
    "حديقة جرين سيتي الجديدة": "",
    "حديقة ومسبح البلدة الطيبة": "",
    "مسبح يمن لاند": "",
    "مسبح نجوم الشام": "",
    "نادي نجوم الشام الرياضي": "",

    // المولات والأسواق
    "مول صنعاء SANA'A MALL": "",
    "مأرب بارك": "",
    "سوق هنت المركزي": "",
    "المدينة هايبر": "",
    "سوق أبو علي للخضروات والفواكه": "",

    // المستشفيات
    "هيئة مستشفى مأرب العام": "",
    "المستشفى العسكري العام": "",
    "مستشفى الحياة التخصصي": "",
    "مستشفى الدكتور عارف التام": "",
    "المستشفى اليمني السعودي": "",
    "مستشفى السلام الدولي": "",
    "مستشفى نيوم التخصصي": "",
    "مستشفى الفاو التخصصي": "",
    "المستشفى السعودي الميداني": "",
    "المستشفى المدني بمأرب": "",
    "مستشفى 26 سبتمبر": "",
    "مستشفى الشهيد محمد هائل للأمومة والطفولة": "",
    "مستشفى الطوارئ في حي الروضة": "",
    "مستشفى النخبة": "",
    "مستشفى السالم": "",
    "مستشفى الحزمة": "",
    "مستشفى الوحدة بالحصون": "",
    "مستشفى كرى العام": "",

    // العيادات والمراكز الطبية
    "مركز العين الاستشاري لطب وجراحة العيون": "",
    "مستوصف مأرب الطبي العام": "",
    "مركز الدكتورة شروق الطبي": "",
    "عيادة وصيدلية ومختبرات ابن الهيثم الطبية": "",
    "المركز الألماني الطبي مأرب": "",
    "مجمع الشهيد محمد هائل الطبي": "",
    "مركز الدكتور عارف التام – مركز أطفال": "",
    "مركز الدكتورة ابتهال – نساء وولادة": "",
    "مستوصف الغدير الطبي التخصصي": "",
    "مستوصف الغريري الطبي التخصصي": "",
    "مركز طبي في المجمع": "",

    // المختبرات
    "المركز الوطني لمختبرات الصحة العامة المركزية": "",
    "مختبرات العولقي التخصصية – فرع مأرب": "",

    // الصيدليات
    "صيدلية سبأ كير": "",
    "صيدلية جابر بن حيان": "",
    "صيدلية تداوي الحديثة": "",
    "صيدلية أم القرى": "",
    "صيدلية المنير للأدوية": "",
    "صيدلية أنسام فارما": "",
    "صيدلية الحكمة": "",
    "صيدلية المجد": "",
    "صيدلية المنير 2": "",
    "صيدلية جابر بن حيان 1": "",
    "صيدلية مستشفى الحياة": "",
    "صيدلية الخضر": "",
    "صيدلية الأمل الحديثة": "",
    "صيدلية الرازي الحديثة": "",
    "صيدلية غزة": "",
    "صيدلية الريان": "",
    "صيدلية الجامعة": "",
    "صيدلية رواد الأمل": "",
    "صيدلية جابر بن حيان 10": "",
    "صيدلية الفارس المركزية": "",
    "صيدلية دوائك فارما": "",
    "صيدلية نبض ميديكال": "",
    "صيدلية السالمي": "",
    "صيدلية الصحة والجمال": "",
    "صيدلية الفهد فارما": "",
    "صيدلية ميديكو فارما": "",
    "صيدلية أسرتي": "",
    "صيدلية ابن حيان المركز الرئيسي": "",
    "صيدلية ركن العافية": "",
    "صيدلية الحديثة": "",
    "صيدلية نظم الدواء": "",
    "صيدلية النقيب المركزية": "",
    "صيدلية عالم الصحة والجمال": "",
    "صيدلية أرض الجنتين بلاس": "",
    "صيدلية الأمجاد": "",
    "صيدلية أرض الجنتين": "",
    "صيدلية كبسولة الشفاء": "",
    "صيدلية العصرية": "",
    "صيدلية الهلالي": "",
    "صيدلية روما": "",
    "صيدلية ركن الشفاء": "",
    "صيدلية طيبة": "",
    "صيدلية المستشار": "",
    "صيدلية الوطنية الحديثة": "",
    "صيدلية جابر بن حيان 6": "",
    "صيدلية الصفوة": "",
    "صيدلية عوافي": "",
    "صيدلية الدواء الحديثة": "",
    "صيدلية الزهراء": "",

    // الجهات الحكومية
    "مصلحة الهجرة والجوازات والجنسية": "",
    "مصلحة الأحوال المدنية والسجل المدني": "",
    "المجلس المحلي لمديرية مدينة مأرب": "",
    "مكتب المحافظة والسلطة المحلية": "",
    "مكتب التربية والتعليم": "",
    "مكتب الصحة العامة والسكان": "",
    "مكتب الأشغال العامة والطرق": "",
    "مكتب الضرائب": "",
    "مكتب الأوقاف والإرشاد": "",
    "مكتب الشؤون الاجتماعية والعمل": "",
    "مكتب الصناعة والتجارة": "",
    "إدارة الأمن والشرطة": "",
    "إدارة المرور": "",
    "المحكمة والنيابة العامة": "",
    "فرع البنك المركزي اليمني": "",

    // الجامعات والكليات والمعاهد
    "جامعة إقليم سبأ": "",
    "جامعة العلوم والتكنولوجيا – فرع مأرب": "",
    "المعهد التقني الصناعي – مأرب": "",
    "كلية الطب والعلوم الصحية – جامعة إقليم سبأ": "",
    "كلية تكنولوجيا المعلومات وعلوم الحاسوب – جامعة إقليم سبأ": "",
    "كلية العلوم الإدارية والمالية – جامعة إقليم سبأ": "",
    "كلية التربية والعلوم الإنسانية والتطبيقية – جامعة إقليم سبأ": "",

    // المدارس
    "مدرسة أروى للبنات": "",
    "مدرسة القادسية": "",
    "مدرسة الشدادي": "",
    "مدرسة سمية": "",
    "مدرسة حليمة السعدية": "",
    "مدرسة حفصة آل سعود": "",
    "مدرسة الحسن بن علي": "",
    "مدرسة سماء مأرب": "",
    "مدرسة خالد بن الوليد": "",
    "مدرسة 26": "",
    "مدرسة الفتح": "",
    "مدرسة سد مأرب": "",
    "مدرسة أبو عبيدة بن الجراح": "",
    "مدرسة النجاح بنين": "",
    "مدرسة الكويت": "",
    "مدرسة رابعة العدوية": "",
    "مدرسة جابر الشبواني": "",
    "مدارس التميز بنين": "",
    "مدارس التميز بنات": "",
    "مدارس الارتقاء": "",
    "مدارس التفوق": "",
    "مدارس القمة": "",
    "مدرسة اليمن الحديث": "",
    "مدرسة النورس": "",
    "مدارس المعالي": "",
    "المدرسة النموذجية": "",
    "مدرسة أرض الحضارة": "",

    // المعالم السياحية والتاريخية
    "سد مأرب العظيم": "",
    "معبد أوام (محرم بلقيس)": "",
    "معبد برآن (عرش بلقيس)": "",
    "جبل البلق الجنوبي": "",
    "المدينة القديمة": ""
};

/* =====================================
   ربط الصور بالأماكن تلقائياً
===================================== */

places.forEach(place => {
    const imagePath = placeImages[place.name];
    place.image = imagePath || "";
});
"use strict";

const API_BASE_URL = "https://marib-backend.onrender.com";

/* =========================================
1. إعداد القطاعات
========================================= */

const CATEGORY_SECTORS = {
  hotels: ["الفنادق والشقق الفندقية"],
  restaurants: ["المطاعم"],
  cafes: ["المقاهي والاستراحات"],
  parks: ["الحدائق والترفيه والمسابح والنوادي"],
  pools: ["الحدائق والترفيه والمسابح والنوادي"],
  markets: ["المولات والأسواق والتسوق"],
  hospitals: ["المستشفيات"],
  clinics: ["العيادات والمراكز الطبية"],
  pharmacies: ["الصيدليات ومخازن الأدوية"],
  labs: ["المختبرات الطبية"],
  government: ["الجهات الحكومية والخدمية"],
  schools: ["المدارس"],
  universities: ["الجامعات والكليات والمعاهد"],
  institutes: ["الجامعات والكليات والمعاهد"],
  tourism: ["المعالم السياحية والتاريخية"]
};

const CATEGORY_NAMES = {
  hotels: "الفنادق والشقق الفندقية",
  restaurants: "المطاعم",
  cafes: "المقاهي والاستراحات",
  parks: "الحدائق والترفيه",
  pools: "المسابح والنوادي",
  markets: "المولات والأسواق والتسوق",
  hospitals: "المستشفيات",
  clinics: "العيادات والمراكز الطبية",
  pharmacies: "الصيدليات ومخازن الأدوية",
  labs: "المختبرات الطبية",
  government: "الجهات الحكومية والخدمية",
  schools: "المدارس",
  universities: "الجامعات والكليات",
  institutes: "المعاهد ومراكز التدريب",
  tourism: "المعالم السياحية والتاريخية"
};

/* =========================================
2. المتغيرات العامة وإدارة الاتصال بالسيرفر
========================================= */

const $ = id => document.getElementById(id);

const normalize = value =>
  String(value ?? "")
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/[ًٌٍَُِّْـ]/g, "")
    .trim();

let activeCategory = null;
let activeService = null;
let authMode = "login";
let cachedServices = [];
let cachedNewsState = {
  items: [],
  total: 0,
  read_count: 0,
  unread_count: 0
};

function getAuthToken() {
  return localStorage.getItem("maribAccessToken") || "";
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("maribCurrentUser") || "null");
  } catch {
    return null;
  }
}

function saveAuthSession(token, user) {
  localStorage.setItem("maribAccessToken", token);
  localStorage.setItem("maribCurrentUser", JSON.stringify(user));
}

function clearAuthSession() {
  localStorage.removeItem("maribAccessToken");
  localStorage.removeItem("maribCurrentUser");
}

async function apiRequest(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  const token = getAuthToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    if (response.status === 401 && path !== "/api/auth/login") {
      clearAuthSession();
      updateAuthUI();
    }
    throw new Error(data.detail || "حدث خطأ أثناء الاتصال بالسيرفر.");
  }

  return data;
}

function updateAuthUI() {
  const user = getCurrentUser();
  const headerBtn = $("headerAuthBtn");
  const menuBtn = $("menuAuthBtn");

  if (user) {
    if (headerBtn) {
      headerBtn.textContent = "الحساب";
      headerBtn.dataset.action = "account";
    }
    if (menuBtn) {
      menuBtn.textContent = "الحساب";
      menuBtn.dataset.action = "account";
    }
  } else {
    if (headerBtn) {
      headerBtn.textContent = "تسجيل الدخول";
      headerBtn.dataset.action = "login";
    }
    if (menuBtn) {
      menuBtn.textContent = "تسجيل الدخول";
      menuBtn.dataset.action = "login";
    }
  }
}

/* =========================================
3. التنقل بين أقسام الموقع
========================================= */

function showOnly(sectionIds) {
  const sections = [
    "home",
    "hubSection",
    "sectorsSection",
    "placesSection",
    "servicesSection",
    "providersSection",
    "newsSection",
    "contactSection"
  ];

  sections.forEach(id => {
    const element = $(id);
    if (element) {
      element.hidden = !sectionIds.includes(id);
    }
  });
}

function ensureBackButton(sectionId, targetAction = "goHome", label = "العودة إلى الرئيسية") {
  const section = $(sectionId);
  if (!section) return;

  let bar = section.querySelector(".auto-back-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.className = "auto-back-bar";
    bar.style.cssText = "display:flex;gap:10px;justify-content:flex-start;margin:12px 0 18px;flex-wrap:wrap;";

    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "back-btn";
    backBtn.textContent = "← " + label;
    backBtn.style.cssText = "padding:8px 16px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:#252525;color:#fff;cursor:pointer;font-family:inherit;";
    backBtn.addEventListener("click", () => {
      if (targetAction === "goHub") goHub();
      else goHome();
    });

    bar.appendChild(backBtn);
    section.prepend(bar);
  }
}

function scrollTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function goHome() {
  showOnly(["home"]);
  closeMenu();
  scrollTop();
}

function goHub() {
  showOnly(["hubSection"]);
  closeMenu();
  scrollTop();
}

function goSectors() {
  showOnly(["sectorsSection"]);
  ensureBackButton("sectorsSection", "goHub", "العودة إلى جد وجهتك");
  closeMenu();
  scrollTop();
}
async function goNews() {
  showOnly(["newsSection"]);
  closeMenu();
  scrollTop();
  await loadNewsFromServer();
}

function goContact() {
  showOnly(["contactSection"]);
  ensureBackButton("contactSection", "goHome", "العودة إلى الرئيسية");
  closeMenu();
  scrollTop();
}

/* =========================================
4. القائمة الجانبية
========================================= */

function toggleMenu() {
  const menu = $("sideMenu");
  const overlay = $("menuOverlay");

  if (!menu || !overlay) return;

  const isOpen = !menu.classList.contains("active");

  menu.classList.toggle("active", isOpen);
  overlay.classList.toggle("active", isOpen);

  $("menuBtn")?.setAttribute("aria-expanded", String(isOpen));
}

function closeMenu() {
  $("sideMenu")?.classList.remove("active");
  $("menuOverlay")?.classList.remove("active");
  $("menuBtn")?.setAttribute("aria-expanded", "false");
}

/* =========================================
5. النوافذ المنبثقة
========================================= */

function openModal(id) {
  const modal = $(id);
  if (!modal) return;

  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeModal(id) {
  const modal = $(id);
  if (modal) {
    modal.hidden = true;
  }

  const modalIds = ["detailsModal", "loginModal", "accountModal"];
  const anotherOpen = modalIds.some(modalId => {
    const element = $(modalId);
    return element && !element.hidden;
  });

  if (!anotherOpen) {
    document.body.classList.remove("modal-open");
  }
}

function closeAllModals() {
  ["detailsModal", "loginModal", "accountModal"].forEach(closeModal);
}

/* =========================================
6. عرض النصوص والقطاعات والأماكن
========================================= */

function safeText(element, value) {
  if (!element) return;
  element.textContent = value || "غير متوفر حالياً";
}

function showCategory(categoryId) {
  if (!CATEGORY_SECTORS[categoryId]) return;

  activeCategory = categoryId;
  safeText($("placesTitle"), CATEGORY_NAMES[categoryId]);

  if ($("categorySearchInput")) {
    $("categorySearchInput").value = "";
  }

  if ($("placesSort")) {
    $("placesSort").value = "name-asc";
  }

  showOnly(["placesSection"]);
  renderPlaces();
  closeMenu();

  $("placesSection")?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function categoryMatches(place) {
  const sectors = CATEGORY_SECTORS[activeCategory] || [];
  return sectors.includes(place.sector);
}

function imageFor(place) {
  return place.image || "images/default-place.jpg";
}

function setPlaceImage(image, place) {
  if (!image) return;

  image.hidden = false;
  image.src = imageFor(place);
  image.alt = place.name;
  image.loading = "lazy";

  image.onerror = function () {
    image.onerror = null;
    if (image.src.includes("default-place.jpg")) {
      image.hidden = true;
    } else {
      image.src = "images/default-place.jpg";
    }
  };
}

function makePlaceCard(place) {
  const card = document.createElement("article");
  card.className = "place-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", "عرض تفاصيل " + place.name);

  const image = document.createElement("img");
  image.className = "place-image";
  setPlaceImage(image, place);

  const body = document.createElement("div");
  body.className = "place-card-content";

  const title = document.createElement("h3");
  title.textContent = place.name;

  const sector = document.createElement("p");
  sector.textContent = place.sector;

  const location = document.createElement("p");
  location.textContent = "الموقع: " + (place.location || "غير متوفر حالياً");

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "عرض التفاصيل";

  button.addEventListener("click", event => {
    event.stopPropagation();
    openDetails(place);
  });

  body.append(title, sector, location, button);
  card.append(image, body);

  card.addEventListener("click", () => openDetails(place));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDetails(place);
    }
  });

  return card;
}

function renderPlaces() {
  const container = $("placesContainer");
  if (!container) return;

  const query = normalize($("categorySearchInput")?.value || "");
  let results = places.filter(categoryMatches);

  if (query) {
    results = results.filter(place => {
      const searchable = normalize([
        place.name,
        place.sector,
        place.location,
        place.phone,
        place.note
      ].join(" "));
      return searchable.includes(query);
    });
  }

  const sort = $("placesSort")?.value || "name-asc";
  results.sort((a, b) => {
    if (sort === "name-desc") {
      return b.name.localeCompare(a.name, "ar");
    }
    return a.name.localeCompare(b.name, "ar");
  });

  container.replaceChildren();
  results.forEach(place => {
    container.appendChild(makePlaceCard(place));
  });

  if ($("placesDescription")) {
    $("placesDescription").textContent = "عدد النتائج: " + results.length;
  }

  if ($("placesEmptyMessage")) {
    $("placesEmptyMessage").hidden = results.length !== 0;
  }
}

function openDetails(place) {
  const image = $("detailsImage");
  setPlaceImage(image, place);

  safeText($("detailsName"), place.name);
  safeText($("detailsCategory"), place.sector);
  safeText(
    $("detailsDescription"),
    place.description || place.note || "لا تتوفر نبذة عن هذا المكان حالياً."
  );
  safeText($("detailsLocation"), place.location);
  safeText($("detailsPhone"), place.phone);

  if ($("detailsPhone")) {
    $("detailsPhone").dir = "ltr";
    $("detailsPhone").style.direction = "ltr";
    $("detailsPhone").style.unicodeBidi = "isolate";
  }

  safeText($("detailsSpecialties"), place.specialties);
  safeText(
    $("detailsExtra"),
    place.status
      ? "حالة البيانات: " + place.status + (place.note ? " — " + place.note : "")
      : place.note
  );

  const mapLink = $("detailsMapLink");
  if (mapLink) {
    const validLocation =
      place.location &&
      !/غير متوفر|غير محدد|غير متحقق/i.test(place.location);

    mapLink.href =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(place.name + " " + place.location + " مأرب اليمن");

    mapLink.hidden = !validLocation;
    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
  }

  const website = $("detailsWebsite");
  if (website) {
    website.hidden = !place.website;
    if (place.website) {
      website.href = place.website;
      website.target = "_blank";
      website.rel = "noopener noreferrer";
    }
  }

  const callLink = $("detailsCallLink");
  if (callLink) {
    const phone = String(place.phone || "").replace(/[^\d+]/g, "");
    callLink.hidden = !phone;
    if (phone) {
      callLink.href = "tel:" + phone;
    }
  }

  openModal("detailsModal");
}

function runGlobalSearch() {
  const query = normalize($("searchInput")?.value || "");
  const resultBox = $("searchResults");
  if (!resultBox) return;

  resultBox.replaceChildren();

  if (!query) {
    const message = document.createElement("p");
    message.textContent = "اكتب اسم مكان أو قطاع أو منطقة للبحث.";
    resultBox.appendChild(message);
    return;
  }

  const results = places.filter(place => {
    const searchable = normalize([
      place.name,
      place.sector,
      place.location,
      place.phone,
      place.note
    ].join(" "));
    return searchable.includes(query);
  });

  if (!results.length) {
    const message = document.createElement("p");
    message.textContent = "لم نعثر على نتائج مطابقة.";
    resultBox.appendChild(message);
    return;
  }

  const heading = document.createElement("h3");
  heading.textContent = "نتائج البحث: " + results.length;

  const list = document.createElement("div");
  list.className = "places-container";

  results.forEach(place => {
    list.appendChild(makePlaceCard(place));
  });

  resultBox.append(heading, list);
}

/* =========================================
7. تسجيل الدخول وإنشاء الحساب الحقيقي مع السيرفر
========================================= */

function setAuthMode(mode) {
  authMode = mode;
  const isRegister = mode === "register";

  $("tabLoginBtn")?.classList.toggle("active", !isRegister);
  $("tabRegisterBtn")?.classList.toggle("active", isRegister);

  if ($("registerNameGroup")) {
    $("registerNameGroup").hidden = !isRegister;
  }
  if ($("authModalTitle")) {
    $("authModalTitle").textContent = isRegister ? "إنشاء حساب جديد" : "تسجيل الدخول";
  }
  if ($("authSubmitBtn")) {
    $("authSubmitBtn").textContent = isRegister ? "إنشاء الحساب والدخول" : "دخول";
  }
  if ($("loginMessage")) {
    $("loginMessage").textContent = "";
  }
}

function openAuthModal(defaultMode = "login") {
  setAuthMode(defaultMode);
  openModal("loginModal");
}

function openAccountModal() {
  const user = getCurrentUser();
  if (!user) {
    openAuthModal("login");
    return;
  }

  safeText($("accountUserName"), user.full_name || user.name || "مستخدم دليل مأرب");
  safeText($("accountUserEmail"), user.email);
  openModal("accountModal");
}

async function handleLogin(event) {
  event.preventDefault();

  const fullName = $("registerName")?.value.trim() || "";
  const email = $("loginEmail")?.value.trim().toLowerCase() || "";
  const password = $("loginPassword")?.value || "";
  const message = $("loginMessage");
  const submitBtn = $("authSubmitBtn");

  if (!email || !email.includes("@")) {
    if (message) message.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
    return;
  }

  if (password.length < 4) {
    if (message) message.textContent = "يرجى إدخال كلمة مرور لا تقل عن 4 أحرف.";
    return;
  }

  if (authMode === "register" && fullName.length < 2) {
    if (message) message.textContent = "يرجى إدخال الاسم الكامل.";
    return;
  }

  if (submitBtn) submitBtn.disabled = true;
  if (message) message.textContent = "جاري التحقق مع السيرفر...";

  try {
    const endpoint = authMode === "register" ? "/api/auth/register" : "/api/auth/login";
    const payload =
      authMode === "register"
        ? { full_name: fullName, email, password }
        : { email, password };

    const result = await apiRequest(endpoint, {
      method: "POST",
      body: JSON.stringify(payload)
    });

    saveAuthSession(result.access_token, result.user);

    if (message) message.textContent = "";
    $("loginForm")?.reset();
    updateAuthUI();
    closeModal("loginModal");

    await loadNewsFromServer();

    if (!$("servicesSection")?.hidden) {
      await goServices();
    }
  } catch (err) {
    if (message) {
      message.textContent = err.message || "تعذر الاتصال بالسيرفر. تأكدي من تشغيل Uvicorn.";
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

/* =========================================
8. قسم الخدمات المحمي بالسيرفر
========================================= */

async function goServices() {
  closeMenu();
  showOnly(["servicesSection"]);
  ensureBackButton("servicesSection", "goHub", "العودة إلى جد وجهتك");

  const gate = $("servicesAuthGate");
  const grid = $("servicesGrid");

  if (!getAuthToken()) {
    if (gate) gate.hidden = false;
    if (grid) grid.hidden = true;
    scrollTop();
    return;
  }

  try {
    const data = await apiRequest("/api/services");
    cachedServices = data.services || [];

    if (gate) gate.hidden = true;
    if (grid) grid.hidden = false;

    renderServices();
    scrollTop();
  } catch {
    if (gate) gate.hidden = false;
    if (grid) grid.hidden = true;
    scrollTop();
  }
}
function renderServices() {
  const grid = $("servicesGrid");
  if (!grid) return;

  grid.replaceChildren();

  cachedServices.forEach(service => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-card";

    const icon = document.createElement("span");
    icon.textContent = service.icon;

    const name = document.createElement("strong");
    name.textContent = service.name;

    button.append(icon, name);

    button.addEventListener("click", () => {
      showProviders(service.id);
    });

    grid.appendChild(button);
  });
}

async function showProviders(serviceId) {
  if (!getAuthToken()) {
    await goServices();
    return;
  }

  try {
    const data = await apiRequest(`/api/services/${serviceId}/providers`);
    const service = data.service;
    if (!service) return;

    activeService = service;
    safeText($("providersTitle"), service.name);

    const container = $("providersContainer");
    if (!container) return;
    container.replaceChildren();

    const providers = (service.providers || []).filter(p => p && p.name);

    providers.forEach(provider => {
      const card = document.createElement("article");
      card.className = "provider-card";

      const body = document.createElement("div");
      body.className = "provider-card-content";

      const title = document.createElement("h3");
      title.textContent = provider.name;
      body.appendChild(title);

      if (provider.phone) {
        const phone = document.createElement("p");
        phone.textContent = "رقم المتجر: " + provider.phone;
        phone.dir = "ltr";
        phone.style.direction = "ltr";
        phone.style.unicodeBidi = "isolate";

        const call = document.createElement("a");
        call.className = "action-link";
        call.textContent = "اتصال";
        call.href = "tel:" + provider.phone.replace(/[^\d+]/g, "");

        body.append(phone, call);
      }

      card.appendChild(body);
      container.appendChild(card);
    });

    if ($("providersEmpty")) {
      $("providersEmpty").hidden = providers.length > 0;
    }

    showOnly(["providersSection"]);
    scrollTop();
  } catch {
    await goServices();
  }
}

/* =========================================
9. صفحة أخبار مأرب (من السيرفر + مقروء / غير مقروء)
========================================= */

function updateNewsCounters() {
  const readCount = cachedNewsState.read_count || 0;
  const unreadCount = cachedNewsState.unread_count || 0;

  if ($("unreadNewsCount")) {
    $("unreadNewsCount").textContent = String(unreadCount);
  }
  if ($("readNewsCount")) {
    $("readNewsCount").textContent = String(readCount);
  }

  [$("headerUnreadBadge"), $("menuUnreadBadge")].forEach(badge => {
    if (!badge) return;
    badge.textContent = String(unreadCount);
    badge.hidden = unreadCount === 0;
  });
}

async function loadNewsFromServer() {
  try {
    const data = await apiRequest("/api/news");
    cachedNewsState = data;
    renderNewsPage();
  } catch {
    renderNewsPage();
  }
}

async function toggleNewsReadStatus(newsId) {
  if (!getAuthToken()) {
    openAuthModal("login");
    return;
  }

  try {
    const data = await apiRequest(`/api/news/${encodeURIComponent(newsId)}/toggle-read`, {
      method: "POST"
    });
    cachedNewsState = data;
    renderNewsPage();
  } catch (err) {
    alert(err.message);
  }
}

async function markAllNewsAsRead() {
  if (!getAuthToken()) {
    openAuthModal("login");
    return;
  }

  try {
    const data = await apiRequest("/api/news/mark-all-read", {
      method: "POST"
    });
    cachedNewsState = data;
    renderNewsPage();
  } catch (err) {
    alert(err.message);
  }
}

function renderNewsPage() {
  updateNewsCounters();

  const list = $("newsPageList");
  if (!list) return;
  list.replaceChildren();

  const items = cachedNewsState.items || [];

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-message";
    empty.textContent = "لا توجد أخبار مضافة حالياً.";
    list.appendChild(empty);
    return;
  }

  items.forEach(item => {
    const isRead = Boolean(item.is_read);

    const card = document.createElement("article");
    card.className = "news-card" + (isRead ? " is-read" : "");

    const header = document.createElement("div");
    header.className = "news-card-header";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const status = document.createElement("span");
    status.className = "news-status-tag";
    status.textContent = isRead ? "مقروء" : "غير مقروء";

    header.append(title, status);

    const date = document.createElement("div");
    date.className = "news-card-date";
    date.textContent = `${item.source_page || "أخبار مأرب"} • ${item.date}`;

    const body = document.createElement("p");
    body.textContent = item.body;

    const actionBtn = document.createElement("button");
    actionBtn.type = "button";
    actionBtn.className = "news-read-btn";
    actionBtn.textContent = isRead ? "تحديد كغير مقروء" : "تمت القراءة";
    actionBtn.addEventListener("click", () => toggleNewsReadStatus(item.id));

    card.append(header, date, body, actionBtn);
    list.appendChild(card);
  });
}

/* =========================================
10. أزرار القائمة والتنقل وربط العناصر
========================================= */

function handleAction(action) {
  switch (action) {
    case "home":
      goHome();
      break;
    case "login":
      closeMenu();
      openAuthModal("login");
      break;
    case "account":
      closeMenu();
      openAccountModal();
      break;
    case "news":
      goNews();
      break;
    case "sectors":
      goSectors();
      break;
    case "services":
      goServices();
      break;
    case "contact":
      goContact();
      break;
    case "hub":
      goHub();
      break;
    case "logout":
      clearAuthSession();
      updateAuthUI();
      closeModal("accountModal");
      loadNewsFromServer();
      goHome();
      break;
  }
}

$("menuBtn")?.addEventListener("click", toggleMenu);
$("closeMenuBtn")?.addEventListener("click", closeMenu);
$("menuOverlay")?.addEventListener("click", closeMenu);
$("exploreBtn")?.addEventListener("click", goHub);

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  event.preventDefault();
  handleAction(button.dataset.action);
});

document.querySelectorAll("[data-category]").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    showCategory(button.dataset.category);
  });
});

$("searchBtn")?.addEventListener("click", runGlobalSearch);
$("searchInput")?.addEventListener("keydown", event => {
  if (event.key === "Enter") runGlobalSearch();
});

$("categorySearchInput")?.addEventListener("input", renderPlaces);
$("placesSort")?.addEventListener("change", renderPlaces);
$("backToCategories")?.addEventListener("click", goSectors);
$("backToServices")?.addEventListener("click", goServices);

$("servicesLoginBtn")?.addEventListener("click", () => openAuthModal("login"));
$("tabLoginBtn")?.addEventListener("click", () => setAuthMode("login"));
$("tabRegisterBtn")?.addEventListener("click", () => setAuthMode("register"));

$("goServicesFromAccountBtn")?.addEventListener("click", async () => {
  closeModal("accountModal");
  await goServices();
});

$("markAllNewsReadBtn")?.addEventListener("click", markAllNewsAsRead);

$("closeModal")?.addEventListener("click", () => closeModal("detailsModal"));

document.querySelectorAll("[data-close-popup], [data-close-modal]").forEach(button => {
  button.addEventListener("click", () => {
    const modalId =
      button.dataset.closeModal ||
      button.dataset.closePopup ||
      button.closest(".modal, .popup-modal")?.id;

    if (modalId) closeModal(modalId);
  });
});

["detailsModal", "loginModal", "accountModal"].forEach(id => {
  $(id)?.addEventListener("click", event => {
    if (event.target === $(id)) closeModal(id);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
    closeAllModals();
  }
});

$("loginForm")?.addEventListener("submit", handleLogin);

/* =========================================
11. تشغيل الموقع
========================================= */

updateAuthUI();
loadNewsFromServer();
showOnly(["home"]);
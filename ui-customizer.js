(() => {
 "use strict";
 const sections = {
  dashboard:["الرئيسية","تابع المؤشرات والفواتير الأخيرة. اختر الفترة أعلى الصفحة لتغيير نطاق العرض."],
  pos:["الكاشير","ابحث عن الصنف أو امسح الباركود، ثم افتح السلة لضبط الكمية والوحدة. اختر العميل ووسيلة الدفع لإصدار الفاتورة."],
  sales:["المبيعات والفواتير","صفِّ الفواتير بالتاريخ أو ابحث برقمها، وافتح الفاتورة لعرض الأصناف والدفعات. تستطيع إنشاء فاتورة بيع أو إجراء مرتجع بحسب صلاحيتك."],
  purchases:["المشتريات والتوريد","اختر المورد والمخزن، أضف الأصناف والكميات والتكلفة، ثم وزّع الدفعات على الحسابات. يُسجَّل المتبقي على المورد."],
  distribution:["مندوبو التوزيع","أدر ورديات المندوبين وتحميل البضاعة، وراجع السندات والعمولات والتسويات من سجلات كل مندوب."],
  products:["الأصناف","أضف الأصناف والوحدات والرموز والأسعار. افتح بطاقة الصنف لتعديل بياناته، أو استورد قائمة من Excel."],
  categories:["التصنيفات","أنشئ مجموعات لتنظيم الأصناف. اختر التصنيف من بطاقة الصنف لتسهيل البحث والفرز."],
  inventory:["المخزون والتحويلات","اختر المخزن واعرض أرصدة الأصناف وحركاتها. استخدم الجرد والتسوية لتوثيق الفروقات، أو انقل الأصناف بين المخازن."],
  manufacturing:["معادلات التصنيع","اختر الصنف المصنّع وحدد المواد وكمياتها لكل وحدة أساسية. عند البيع تُخصم المواد من مخزن الفاتورة."],
  barcodes:["طباعة الباركود","اختر الأصناف والوحدات وعدد الملصقات، ثم عاين تصميم الباركود قبل الطباعة."],
  customers:["العملاء والديون","افتح بطاقة العميل لمراجعة الرصيد والحركات والفواتير. تستطيع تصدير كشف الحساب أو تسجيل دفعة."],
  price_groups:["مجموعات الأسعار","أنشئ أسعارًا مخصّصة أو نسبًا لمجموعة عملاء، واربط العميل بالمجموعة لتطبيقها على البيع."],
  suppliers:["الموردون والحسابات","اعرض المشتريات والمبالغ المستحقة وكشوف الحساب. تُسجَّل التسديدات في سندات الصرف."],
  accounts:["الصناديق والورديات","أدر حسابات النقد والبنوك والمحافظ، وراجع الحركات وسجل الورديات. طابق الحساب مع كشفه قبل إغلاق الوردية."],
  vouchers:["سندات القبض والصرف","سجّل قبضًا أو صرفًا واختر الطرف والحساب والدفعات. افتح السند لعرض التفصيل أو الطباعة."],
  expenses:["المصروفات اليومية","سجّل التصنيف والمبلغ والحساب الذي خرج منه المصروف. راجع القيود المترتبة عليه من قسم المحاسبة."],
  accounting:["المحاسبة","اعرض شجرة الحسابات والقيود وميزان المراجعة. يراجع المدير القيود اليدوية وسجل الحذف، وتتبع القيود التلقائية مستنداتها."],
  reports:["التقارير","اختر نوع التقرير والفرع والفترة. راجع الأرقام قبل تنزيل التقرير أو طباعته."],
  financial_years:["الفترات المالية","راجع الفترة النشطة والأرشيف. عند الإغلاق اتبع التأكيد والنسخ الاحتياطي والترحيل بالترتيب."],
  branches:["الفروع","أنشئ الفروع والمخازن واربط الموظفين بها. راجع اسم الفرع النشط قبل إدخال المستندات."],
  employees:["الموظفون والصلاحيات","أضف موظفًا وحدد فرعه وصلاحياته. تحفظ تغييرات الصلاحيات لحساب الموظف."],
  message_templates:["قوالب الرسائل","حرّر صيغة الرسالة والمتغيرات قبل استخدامها في التواصل مع الأطراف."],
  settings:["إعدادات النظام","اضبط بيانات الشركة والطباعة والإشعارات والنسخ الاحتياطي. استخدم «التحكم بالأقسام» لتخصيص واجهة هذا الجهاز."],
  subscription:["معلومات الاشتراك","يعرض هذا القسم نوع الاشتراك وحالته. يظهر تاريخ الانتهاء للحساب التجريبي، وتاريخ البدء للاشتراك العادي متى كان متاحًا."],
  ui_control:["التحكم بالأقسام","أوقف ظهور الأقسام من المفاتيح على هذا الجهاز. افتح محرر البرنامج ثم تنقّل كالمعتاد واضغط على القلم عند عنوان أو حقل أو زر. اضغط حفظ لتطبيق تعديلات المحتوى."],
  trash:["سلة المحذوفات","راجع السجلات المحذوفة واستعد السجل إن كانت الاستعادة متاحة. الحذف من محرر الواجهة يخفي عنصر العرض فقط."],
  support:["الدعم الفني","افتح صفحة الدعم للوصول إلى قنوات التواصل ومساعدة كاش توب."],
  oscar_ledger:["دفتر كاش توب","راجع حركات الدفتر والأرصدة ضمن صلاحيات حسابك."],
  restaurant_tables:["طاولات المطعم","تابع حالة الطاولة والحجوزات، وافتح طلبها من البطاقة المناسبة."],
  restaurant_waiter:["واجهة الجرسون","اختر الطاولة والأصناف وأرسل الطلب إلى المطبخ قبل التسوية."],
  restaurant_kitchen:["شاشة المطبخ","تابع الطلبات الواردة وحدّث حالة التحضير عند تجهيز الأصناف."],
  restaurant_waste:["الوصفات والهالك","اربِط الوجبات بالمكوّنات أو سجّل الهالك ومقداره وتكلفته."],
  logout:["تسجيل الخروج","ينهي جلسة الشركة الحالية على الجهاز."]
 };
 const modalHelp = [
  [/دفع|تسديد|تسوية|إتمام/, "راجع الإجمالي ثم اختر وسيلة الدفع والحساب. عند توزيع الدفع، راجع مجموع الدفعات والمتبقي قبل التأكيد."],
  [/استيراد|رفع/, "اختر الملف المناسب وانتظر المعاينة. راجع مطابقة الحقول والسطور قبل اعتماد الاستيراد."],
  [/طباعة|باركود|إيصال|معاينة/, "راجع معاينة المستند واختر المقاس المناسب. استخدم أزرار التنزيل أو الطباعة حسب المخرج المطلوب."],
  [/حذف|إلغاء|إغلاق/, "راجع اسم السجل وتفاصيل العملية. استخدم زر التأكيد لتنفيذها، أو الإغلاق للرجوع إلى الشاشة السابقة."],
  [/صنف|منتج|وحدة/, "أدخل الاسم والوحدة والكمية أو السعر حسب الحقول المعروضة، ثم احفظ بعد مراجعة البيانات."],
  [/عميل|مورد/, "راجع اسم الطرف وبياناته. عند ظهور كشف حساب يمكنك تحديد الفترة ومراجعة الرصيد والحركات."],
  [/نسخ|احتياط|استعادة/, "راجع الملف والشركة قبل المتابعة. عند الاستعادة اختر نسخة كاش توب المناسبة وانتظر اكتمال العملية."],
  [/قيد|حساب/, "راجع حسابات العملية ومبالغها. للقيد اليدوي يجب أن يتساوى مجموع المدين والدائن قبل الحفظ."],
  [/وردية/, "تحقق من الوردية والمبالغ المتوقعة والفعلية قبل إغلاقها أو اعتماد العجز."],
  [/مزامنة/, "راجع العمليات المعلقة واتصال الإنترنت. أعد المحاولة إذا ظهرت عملية لم تكتمل."]
 ];

 const sectionSteps={
  dashboard:["اختر اليوم أو الأسبوع أو الشهر، أو حدّد تاريخ بداية ونهاية.","افتح آخر فاتورة من القائمة لمراجعة الأصناف والدفعات.","استخدم الاختصارات أسفل المؤشرات لفتح العملية المطلوبة."],
  pos:["اختر المخزن من الشريط العلوي، ثم امسح الباركود أو اضغط على الصنف.","افتح السلة للتأكد من الوحدة والكمية والسعر. اختر العميل عند البيع على الحساب.","اضغط الدفع، وزّع المبلغ على الحسابات عند الحاجة، ثم احفظ واطبع."],
  sales:["ابدأ بتحديد الفترة المالية ونطاق التاريخ، ويمكن تخصيص المبيعات أو المرتجعات أو عميل معيّن.","بطاقات العدد والقيمة تلخّص النتائج المطابقة. الآجلة تشمل البيع الذي بقي عليه مبلغ، والمكتملة هي المدفوعة بالكامل.","من نقاط الفاتورة افتح المستند أو اطبعه أو عدّله حسب الصلاحية، أو اختر الأصناف والكميات لعمل مرتجع."],
  purchases:["حدد الفترة لمراجعة عدد الفواتير وقيمتها، أو اضغط «فاتورة شراء جديدة».","حدّد المورد والمخزن، وأدخل الوحدة والكمية والتكلفة لكل صنف.","وزّع الدفعات على الحسابات. إذا بقي مبلغ، يُضاف إلى رصيد المورد عند الحفظ."],
  products:["استخدم البحث بالاسم أو الباركود، أو اختر تصنيفاً لتضييق القائمة.","في بطاقة الصنف حدّد الوحدة الأساسية ووحدات البيع ومعامل التحويل والسعر.","بطاقات الجملة والبيع تقيّمان الكمية المتاحة في المخزن النشط. بطاقة التالف تعدّ الأصناف التي لها حركة تلف مسجّلة."],
  customers:["اقرأ «ديون لنا» للمبالغ المستحقة على العملاء، و«ديون علينا» لأرصدة العملاء الدائنة.","افتح قائمة النقاط لاختيار سند قبض أو سند صرف. يظهر العميل محدداً في السند.","لكشف الحساب، اختر فترة المراجعة ثم نزّل التقرير أو اطبعه."],
  suppliers:["تظهر بطاقة «علينا للموردين» مجموع المبالغ المستحقة لهم.","افتح قائمة النقاط لاختيار سند قبض أو صرف، وحدّد الحساب والمبلغ ثم احفظ.","افتح كشف المورد لمراجعة الفواتير والدفعات خلال الفترة المطلوبة."],
  expenses:["اختر المصروفات أو كشف الأجور أو الدفعات المدخلة، ثم صفِّ النتائج بالفترة.","توضح البطاقات إجمالي القيمة وعدد السجلات في الكشف المحدد.","اضغط تسجيل مصروف وحدّد تصنيفه وحسابه وأضف بياناً واضحاً قبل الحفظ."],
  vouchers:["اختر سند قبض للدخول المالي أو سند صرف للخروج المالي.","اختر نوع الجهة ثم الجهة والحساب. عند استخدام دفعات متعددة يجب أن يساوي مجموعها مبلغ السند.","راجع المعاينة قبل الطباعة، واستخدم فترة العرض لتدقيق سنداتك."],
  inventory:["اختر المخزن الذي تريد مراجعة رصيده.","افتح حركة الصنف لمعرفة كيف تغيّر رصيده ومصدر كل حركة.","استخدم الجرد لتسوية الفرق، أو التحويل لاختيار مخزن مصدر وآخر مستلم."],
  manufacturing:["افتح معادلة جديدة واختر الصنف المصنّع.","حدد كل مادة، وحدتها وكميتها لإنتاج وحدة أساسية واحدة.","راجع المخزن عند البيع، إذ تُسجَّل حركة خصم لكل مادة."],
  accounts:["افتح الصندوق أو البنك أو المحفظة لعرض الحركات.","حدّد التاريخ وقارن المقبوضات والمصروفات مع كشف الحساب.","في نهاية الوردية سجّل النقد الفعلي وراجع الفرق قبل التأكيد."],
  accounting:["ابدأ بشجرة الحسابات وانتقل من اسم الحساب إلى حركاته.","أدخل طرفي القيد اليدوي بقيم متوازنة. لمعالجة قيد تلقائي افتح المستند الذي أنشأه.","راجع ميزان المراجعة والفترة قبل الاعتماد. تظهر عمليات الحذف المسموح بها في سجل الحذف."],
  reports:["اختر التقرير والفرع والفترة قبل قراءة القيم.","راجع المرشحات عند مقارنة تقريرين أو تصدير أحدهما.","اطبع أو نزّل التقرير بعد ظهور النتائج المطابقة."],
  financial_years:["تأكد أن التقرير مضبوط على الفترة المقصودة واختر الفترة النشطة.","قبل الإغلاق راجع الأرصدة والورديات واحتفظ بالنسخة التي يطلبها البرنامج.","افتح أرشيف الفترة عند مراجعة الفواتير والتقارير القديمة."],
  ui_control:["استخدم المفاتيح لتغيير ظهور الأقسام على هذا الجهاز.","في محرر البرنامج، افتح الصفحة أو النافذة واضغط القلم بجانب العنصر أو علامة الإخفاء.","اضغط حفظ لاعتماد تخصيصات المحتوى. أعد فتح المحرر لإظهار عنصر مخفي أو إرجاع اسمه."],
  settings:["اختر تبويب إعدادات الشركة أو الطباعة أو الإشعارات.","احفظ التغييرات عند تعديل الحقول، وتحقق من نتيجة المعاينة في القسم المقابل.","استخدم النسخ الاحتياطي لنقل بياناتك وتخصيصات الواجهة."],
  branches:["أضف الفرع أو المخزن وحدد تبعيته قبل استخدامه.","بدّل إلى الفرع المطلوب وراجع اسم المخزن في الشريط العلوي.","عيّن الموظفين وفروعهم من قسم الموظفين."],
  employees:["أنشئ حساب الموظف وحدد دوره وفرعه.","اختر صلاحيات الأقسام والعمليات اللازمة لعمله.","احفظ وراجع الصلاحيات عند تغيير مهام الموظف."],
  distribution:["ابدأ بوردية المندوب وثبّت البضاعة التي استلمها.","سجّل البيع والتحصيل أو إعادة البضاعة من الأوامر المناسبة.","راجع النقد والعمولة والتسوية عند إغلاق الوردية."],
  restaurant_tables:["حدّد الطاولة أو ابحث عن رقمها.","افتح الطلب المرتبط بالطاولة أو أنشئ طلباً من بطاقتها.","تابع حالة الخدمة والحجز قبل نقل الطلب أو إغلاقه."],
  restaurant_waiter:["اختر الطاولة ثم أضف الأصناف والكميات.","أرسل الطلب للمطبخ وتابع حالة التحضير.","راجع الأصناف قبل تحويل الطلب للتسوية."],
  restaurant_kitchen:["راجع رقم الطلب والطاولة ووقت الإرسال.","ابدأ تجهيز الأصناف من بطاقة الطلب.","غيّر الحالة عند اكتمال تجهيز الطلب."],
  restaurant_waste:["اختر الوصفة لضبط مكوّناتها أو انتقل إلى الهالك.","سجّل المادة وكميتها وسبب التلف.","راجع أثر العملية على المخزون والتكلفة قبل اعتمادها."],
  subscription:["راجع اسم الشركة ونوع الخطة في أعلى القسم.","الحساب التجريبي يعرض تاريخ الانتهاء، والحساب العادي يعرض تاريخ البدء إن توفر.","استخدم زر باقات الاشتراك عند الحاجة إلى ترقية التجربة."],
  price_groups:["أنشئ مجموعة وحدد نسبة أو أسعاراً مخصصة للأصناف.","اربط المجموعة بالعملاء أو اخترها أثناء البيع عند توفر الصلاحية.","راجع سعر الوحدة داخل السلة قبل حفظ الفاتورة."],
  barcodes:["اختر الصنف والوحدة التي سيستخدمها القارئ.","حدّد عدد الملصقات والمقاس المناسب للطابعة.","عاين الملصق وجرّب قراءة باركود واحد قبل طباعة كمية كبيرة."],
  categories:["أنشئ تصنيفاً باسم واضح.","اربط الأصناف بالتصنيف من بطاقة كل صنف.","استخدم مرشّح التصنيف في قائمة الأصناف أو الكاشير."],
  message_templates:["افتح نوع الرسالة المطلوب.","عدّل النص واترك المتغيرات التي تريد تعبئتها تلقائياً.","راجع مثال الرسالة قبل الحفظ والاستخدام."],
  trash:["ابحث عن السجل أو راجع نوعه وتاريخ حذفه.","افتح تفاصيله للتأكد من أنه السجل المطلوب.","اختر الاستعادة إذا كان السجل يدعمها."],
  oscar_ledger:["اختر الطرف أو الحساب.","حدد الفترة وراجع الرصيد والقيود بالترتيب.","استخدم التصدير أو الطباعة حسب الخيارات المتاحة."],
  support:["حدّد القسم الذي ظهرت فيه المشكلة.","جهّز رقم المستند أو وصف الخطوات التي أدّت إليها.","استخدم وسيلة التواصل المبينة في صفحة الدعم."]
 };
 const paymentTopics=[
  ["نقدي (كاش)","اختر صندوق النقد أو حساب الدفع المناسب. أدخل المبلغ الذي استلمته، أو اضغط «بالضبط» عند دفع قيمة الفاتورة. إذا كانت الفاتورة 100 واستلمت 120، أعد 20 للزبون حسب خانة الفكة."],
  ["آجل (دين)","اختر العميل المسجّل بالاسم. إذا لم يكن موجوداً، استخدم «عميل جديد». اختر «آجل» وأكّد الفاتورة. مثال: فاتورة 100 بلا دفعة تسجّل 100 على حساب العميل. عند التحصيل افتح العميل وسجّل سند قبض للحساب الذي استلم المبلغ."],
  ["دفع جزئي","اختر عميلاً مسجّلاً وحساب استلام الدفعة. أدخل المبلغ المدفوع مقدماً. مثال: من فاتورة 100، عند استلام 35 يُسجّل 35 في الحساب المختار و65 ديناً على العميل. إذا سدّد كامل المبلغ اختر الدفع الكامل."],
  ["دفع متعدد","اختر «دفع متعدد». أدخل حصة كل صندوق أو بنك أو محفظة في حقله، واترك الحسابات التي لم تستلم شيئاً فارغة. مثال: فاتورة 100 مدفوعة 30 نقداً و40 محفظة و30 بنك مكتملة. إذا كان المجموع 70 فقط، اختر عميلاً مسجّلاً لتسجيل 30 ديناً. مجموع الدفعات يجب ألا يتجاوز الصافي."],
  ["المراجعة وإصدار الفاتورة","راجع اسم العميل وصافي الفاتورة بعد الخصم والدفعات وحساب الاستلام. اضغط زر البيع والحفظ أو التأكيد والطباعة حسب النافذة. افتح سجل المبيعات لإعادة الطباعة أو مراجعة الفاتورة بعد الحفظ."]
 ];
 const guideTopics={
  pos:[
   ["اختيار المخزن وإضافة الأصناف","ابدأ بالفرع والمخزن اللذين ستخرج منهما البضاعة. امسح الباركود بقارئ الجهاز، أو استخدم كاميرا الجوال عند تفعيلها، أو ابحث باسم الصنف. كل إضافة تظهر في سلة المبيعات."],
   ["السلة والوحدات والخصم","افتح السلة واضغط وحدة الصنف عند البيع بالحبة أو العبوة. اكتب الكمية، بما فيها الكسر عند بيع وزن مثل 0.5 كغ. عدّل السعر أو حدّد خصم مبلغ أو نسبة حسب صلاحيتك، ثم راجع الصافي المطلوب."],
   ...paymentTopics,
   ["تعليق الفاتورة واستكمالها","اضغط «تعليق» أو F4 لحفظ السلة مؤقتاً والانتقال لعميل آخر. افتح «المعلقة» واسترجع السلة عندما يعود العميل. تُصدر الفاتورة عند تسجيل البيع."],
   ["المرتجع والوردية","لإرجاع بيع سابق افتح فاتورته من المبيعات وحدّد الصنف والكمية المرتجعة، ثم راجع قيمتها. عند انتهاء العمل، افتح الصناديق والورديات وأدخل النقد الفعلي لمطابقته مع المتوقع."]
  ],
  dashboard:[["قراءة المؤشرات","حدّد نطاق العرض من مرشح الفترة. فرّق بين قيمة المبيعات ورصيد ديون العملاء؛ جزء من المبيعات قد يبقى آجلاً. اضغط رقم فاتورة في القائمة لعرض تفاصيلها."]],
  sales:[
   ["السجل والبطاقات","اختر نطاق التاريخ والفترة المالية ثم نوع المستند وطريقة الدفع. استخدم البحث للوصول إلى رقم الفاتورة أو العميل أو الصنف. البطاقات تلخّص النطاق والمرشحات المعروضة."],
   ["الإضافة والمرتجعات","اختر «فاتورة مبيعات جديدة» للبيع من هذا القسم. من قائمة الفاتورة يمكنك عرضها وطباعتها أو تعديلها حسب الصلاحية. لإرجاع جزء منها اختر المستند الأصلي وحدد الكمية المطلوبة فقط."]
  ],
  purchases:[
   ["إدخال البضاعة","اختر المورد والمخزن والتاريخ. لكل صنف اختر وحدة الشراء وأدخل عددها وسعرها. مثال: وحدتان بتكلفة 25 لكل وحدة تعني 50 قبل الخصم وأي إضافات."],
   ["توزيع السداد","إذا دفعت من أكثر من مصدر، أدخل المبلغ لكل صندوق أو بنك أو محفظة. مثال: فاتورة 300، دُفع 100 نقداً و80 محفظة، فيبقى 120 على حساب المورد. راجع المورد والمخزن قبل الترحيل."]
  ],
  products:[["الوحدات والتسعير","ضع الوحدة الأساسية التي يسجل بها المخزون. إذا كان الصندوق يحتوي على 12 حبة، عرّف الصندوق بمعامل 12 وضع سعره وباركوده الخاصين. في الاستيراد عاين الأعمدة وتأكد من الاسم والوحدة والباركود قبل الاعتماد."]],
  inventory:[["الجرد والتحويل","حدّد المخزن ثم سجّل العدد الذي وجدته فعلياً لكل صنف. راجع الفرق قبل حفظ التسوية. للتحويل حدّد مخزن المصدر ومخزن الاستلام، وتأكد من وحدة الصنف ومقدارها قبل الاعتماد."]],
  manufacturing:[["بناء معادلة التصنيع","اختر المنتج النهائي وحدّد كمية كل مادة اللازمة لبيع وحدة أساسية واحدة منه. مثال: تُستهلك 0.2 كغ من مادة لكل وحدة، فيُخصم 0.6 كغ عند بيع ثلاث وحدات. راجع وحدات المواد ومخزن الفاتورة قبل البيع."]],
  customers:[["سداد الدين وكشف الحساب","من نقاط العميل اختر «سند قبض» عند استلام دفعة، أو «سند صرف» عندما تدفع له. حدّد الحساب الفعلي الذي تحرك منه المال. افتح كشف الحساب واختر تاريخ بدء مناسباً لعرض الفواتير والدفعات ضمن المدة التي تريدها."]],
  suppliers:[["تسديد مورد ومطابقة رصيده","افتح كشف المورد وحدّد المدة لمقارنة فواتير الشراء وسندات الصرف. من نقاطه اختر سند صرف عند دفع المبلغ للمورد، أو سند قبض عند استلام مبلغ منه. راجع حساب الدفع قبل الحفظ."]],
  accounts:[["الصناديق والورديات","اختر الصندوق أو البنك أو المحفظة لعرض حركة ذلك الحساب، وصفّها بالتاريخ قبل المطابقة أو التصدير. العجز هو مقدار نقص الفعلي عن المتوقع عند عدّ الصندوق، وتظهر التفاصيل في سجل الوردية."]],
  vouchers:[["الطرف وحساب الحركة","حدّد هل السند للعميل أو المورد أو حساب من الشجرة. اختر حساب الاستلام للقبض وحساب الخروج للصرف. عند توزيع 100 بين حسابين مثلاً، سجّل 60 و40 وتأكد أن المجموع 100."]],
  expenses:[["تصنيف المصروف","اختر حساب المصروف من التصنيف المطلوب، وحدّد الصندوق أو البنك أو المحفظة التي تحمّلت المبلغ. اكتب وصفاً ومرجعاً إن توفر. استخدم تبويبات المصروفات والأجور والدفعات لعرض السجل المقصود."]],
  accounting:[
   ["شجرة الحسابات والقيود","اضغط رصيد الحساب لتتبع الحركات. في القيد اليدوي اختر الحسابات الفرعية والمبالغ ووازن المدين مع الدائن. عدّل القيد اليدوي حسب صلاحيتك، وتتبع القيد التلقائي من المستند المرتبط به."],
   ["المراجعة","طابق ميزان المراجعة للفترة المطلوبة. راجع سجل الحذف عند حذف حساب أو قيد مسموح به، وتأكد من هوية المنفّذ وتاريخ العملية."]
  ],
  reports:[["مطابقة النتائج","قبل مقارنة رقمين اضبط التاريخ والفرع والفترة المالية وطريقة احتساب التقرير. في أعمار الديون راجع تاريخ الاستحقاق، وفي تقارير الأصناف راجع الكمية ووحدتها وتكلفتها، ثم صدّر النطاق الظاهر."]],
  financial_years:[["خطوات الإغلاق","اختر الفترة المقصودة، وافق على المتابعة، ونزّل النسخة الاحتياطية من خطوة الإغلاق. راجع ملخص الأرصدة الافتتاحية ثم أكّد. راجع أرصدة العملاء والموردين والصناديق والمخزون بعد فتح الفترة الجديدة."]],
  branches:[["تحديد الفرع والمخزن","ابدأ بإضافة الفرع ثم مخازنه. اربط الموظف بالفرع المطلوب. لنقل مخزون اختر مصدره ووجهته وراجع الوحدة والكميات قبل التأكيد."]],
  employees:[["إسناد الصلاحيات","افتح حساب الموظف وحدد فرعه والأقسام المسموحة له. راجع صلاحيات التنفيذ مثل الخصم والاطلاع على هامش الربح، واحفظ ثم تحقّق بالدخول كمستخدم الموظف."]],
  settings:[["الطباعة والإشعارات والنسخ","اضبط مقاس ورق الطابعة وعاين مستنداً قبل طباعة مجموعة. احفظ معرّف الإشعارات في Telegram واستخدم الاختبار للتحقق من الاستلام. راجع اسم الشركة وتاريخ النسخة عند استعادة النسخ الاحتياطية."]],
  subscription:[["مدة الاشتراك","تحقّق من نوع الخطة وحالتها. تظهر نهاية الفترة للحساب التجريبي. بعد الانتهاء يمكن فتح البيانات للقراءة، وتظهر الباقات عند محاولة المتابعة بالكتابة."]],
  ui_control:[["تخصيص الصفحات","أطفئ مفتاح القسم لإخفائه على هذا الجهاز. في محرر البرنامج تنقّل بين الأقسام، واضغط قلم العنصر لتسمية الحقل أو الزر أو استخدم الإخفاء، ثم احفظ. استعد التخصيصات عبر النسخة الاحتياطية."]],
  categories:[["تنظيم الأصناف","أنشئ فئة مثل «المشروبات»، ثم اخترها من بطاقة كل صنف تابع لها. استخدم الفئة في قوائم الأصناف والكاشير لتضييق النتائج."]],
  barcodes:[["اختيار بطاقة الرف أو الصنف","حدّد الصنف ووحدته وعدد النسخ. اختر نوع الملصق، ثم تأكد من مطابقة الرمز للوحدة بقراءة عينة مطبوعة قبل تكراره."]],
  price_groups:[["مثال على سعر خاص","أنشئ مجموعة مثل «تجار الجملة»، واضبط النسبة أو السعر المخصص للصنف، واربط العميل بالمجموعة. تأكد من السعر الفعلي الذي ظهر في السلة بعد اختيار العميل."]],
  message_templates:[["استخدام المتغيرات","اختر قالباً وعدّل النص حول المتغيرات المعروضة. راجع الرقم والاسم والمبلغ والرابط في معاينة رسالة حقيقية قبل إرسالها للعميل."]],
  trash:[["مراجعة السجل قبل الاستعادة","اختر نوع السجل ثم راجع الاسم ومعرّفه وتاريخ حذفه. استعده إذا أردت إعادته للقائمة. الحذف النهائي من هذه الشاشة لا يمكن التراجع عنه."]],
  distribution:[["من التحميل إلى التسوية","افتح وردية المندوب وسجّل الأصناف المحمّلة. راجع المبيعات والتحصيل والمرتجعات والعمولة قبل مطابقة النقد والبضاعة في نهاية الوردية."]],
  restaurant_tables:[["متابعة الطاولة","اضغط الطاولة المطلوبة وراجع الطلب الحالي. قبل نقل الطلب أو دمج الطاولات طابق الرقم والطلب لتجنب تسوية الفاتورة على طاولة أخرى."]],
  restaurant_waiter:[["من الطلب إلى المطبخ","اختر الطاولة أو الطلب السفري، وحدّد الكميات وأضف ملاحظات التحضير. أرسل الطلب للمطبخ، وراجع الطلب كاملاً عند التسوية حتى تشمل الإضافات."]],
  restaurant_kitchen:[["تنفيذ طلب المطبخ","طابق رقم الطلب والطاولة وافتح ملاحظات كل صنف. حدّث الحالة عند بدء التحضير ثم عند الجاهزية، ليراها الجرسون في الطلب نفسه."]],
  restaurant_waste:[["توثيق التلف","اختر المخزن والمادة التالفة، وأدخل الكمية بوحدتها والسبب الفعلي. راجع أثر الكمية على المخزون قبل الحفظ."]],
  oscar_ledger:[["مطابقة الحركات","اختر الحساب أو الطرف والفترة، وافتح المستند المرتبط عند وجود فرق. قارن الرصيد الختامي لنفس تاريخ كشف الحساب."]],
  support:[["معلومات تساعد في المتابعة","أرسل اسم القسم ورقم المستند ووصف الخطوات ورسالة الخطأ. تجنّب إرسال رمز الدخول وملف التفعيل."]],
  logout:[["إنهاء الجلسة","انتظر ظهور تأكيد حفظ عملك ومزامنة التغييرات عند توفر الاتصال، ثم سجّل الخروج عند مغادرة جهاز مشترك."]]
 };
 const dialogTopics=[
  [/استيراد|رفع ملف/,["اختيار الملف","استخدم نموذج الملف إن ظهر. اجعل عناوين الأعمدة في الصف الأول، واحفظ الباركود والهاتف كنص للحفاظ على الأصفار في بدايتهما."],
   ["المعاينة والاعتماد","طابق كل عمود مع الحقل المطلوب، وراجع الصفوف التي فيها قيم ناقصة أو غير صالحة وعالجها قبل اعتماد الاستيراد."]],
  [/نسخ|احتياط|استعادة/,["مراجعة الملف","طابق الشركة وتاريخ النسخة. إذا كنت تستعيد بيانات، احتفظ بنسخة من الوضع الحالي أولاً وراجع رسالة التأكيد لمعرفة البيانات التي ستتأثر."],
   ["التأكد بعد العملية","انتظر رسالة النجاح ثم افتح آخر مستند وكشف حساب للتأكد من البيانات الظاهرة."]],
  [/طباعة|باركود|إيصال|معاينة/,["الورق والطابعة","اختر مقاس الرول أو الورقة المطابق للطابعة. راجع عرض المستند والأصناف والإجمالي في المعاينة. اطبع نسخة تجريبية قبل طباعة عدة نسخ."]],
  [/حذف|إلغاء|إغلاق/,["المراجعة قبل التأكيد","طابق اسم السجل ورقمه وتاريخه. اقرأ أثر العملية الظاهر في النافذة، ثم استخدم التأكيد للتنفيذ أو أغلق النافذة للرجوع. الحذف النهائي لا يمكن التراجع عنه."]],
  [/وردية/,["العدّ والمطابقة","أدخل الفعلي لكل حساب أو عملة ظاهرة بعد العدّ. راجع النقد المتوقع والفرق وقيد العجز أو الزيادة في سجل الوردية بعد الإغلاق."]],
  [/قيد|حساب/,["ضبط أطراف العملية","في القيد اليدوي اختر الحساب الفرعي لكل طرف. طابق مجموع المدين مع الدائن وحدّد التاريخ والفرع واكتب بياناً يوضح السبب قبل الاعتماد."]],
  [/مزامنة/,["متابعة المزامنة","راجع آخر وقت نجاح وعدد العمليات المتبقية. عند توفر الاتصال ابدأ المزامنة وافتح المستند المتأثر بعد اكتمالها للتأكد من وصوله."]]
 ];
 const windowSteps=[
  [/دفع|تسديد|تسوية|قبض|صرف/,["راجع الطرف والمبلغ الظاهر.","اختر الحساب وطريقة الدفع. عند التوزيع راقب المبلغ المتبقي.","احفظ أو أكد العملية بعد مطابقة الأرقام."]],
  [/استيراد|رفع/,["اختر الملف المطلوب.","طابق الأعمدة وراجع الصفوف التي فيها أخطاء.","اعتمد الاستيراد بعد المراجعة."]],
  [/طباعة|باركود|إيصال|معاينة/,["راجع البيانات في المعاينة.","اختر مقاس الورق أو الرول الفعلي.","اضغط الطباعة أو احفظ نسخة من المستند."]],
  [/حذف|إلغاء|إغلاق/,["تحقق من اسم السجل أو رقمه.","راجع أثر العملية المكتوب في النافذة.","اضغط التأكيد للتنفيذ أو إغلاق للعودة."]],
  [/قيد|حساب|إضافة|تعديل/,["راجع السجل أو الحساب المختار.","أكمل الحقول المطلوبة وراجع المبالغ.","احفظ من زر النافذة لإتمام التغيير."]]
 ];
 const empty = () => ({version:1,sections:{},elements:{}});
 const backupKey = "_ctLocalInterface";
 const prefix = "cashtop-local-interface-v1:";
 const own = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
 const state = new Map(), listeners = new Set(), observers = new Map();
 const modifications = new WeakMap(), helpButtons = new WeakMap(), preferred = new WeakMap();
 let revision = 0, company = "", editCompany = "", draft = null, frame = 0, toolbar = null;
 const helpFrames=new Map();
 const identity = () => String(window.OscarActivation?.readRuntime?.()?.companyId || "");
 function cleanConfig(input) {
  const result = empty();
  if(!input || input.version!==1 || Array.isArray(input))return result;
  for(const [key,value] of Object.entries(input.sections||{}))if(own(sections,key)&&key!=="ui_control"&&value===false)result.sections[key]=false;
  for(const [key,value] of Object.entries(input.elements||{}).slice(0,5000)){
   if(!value||!/^[a-z_]+\|[a-z0-9]+\|[a-z0-9]+$/.test(key)||key.length>120)continue;
   const label=typeof value.label==="string"?value.label.trim().slice(0,240):"";
   if(label||value.hidden===true)result.elements[key]={label,hidden:value.hidden===true};
  }
  return result;
 }
 function settings() {
  const id=identity();
  if(!state.has(id)){
   let saved;
   try { if(id)saved=JSON.parse(localStorage.getItem(prefix+id)||"null"); } catch {}
   state.set(id,cleanConfig(saved));
  }
  return state.get(id);
 }
 function editing(){return !!draft&&editCompany===identity()}
 function publish(){
  revision++;
  for(const notify of listeners)notify();
  refreshAll();
 }
 function store(next){
  const id=identity();
  if(!id)throw Error("افتح حساب الشركة أولاً.");
  const config=cleanConfig(next);
  localStorage.setItem(prefix+id,JSON.stringify(config));
  state.set(id,config);
  publish();
 }
 function visible(id){return id==="ui_control"||editing()||settings().sections[id]!==false}
 function start(){
  const id=identity();if(!id||id!==company)return;
  draft=structuredClone(settings().elements);editCompany=id;publish();
 }
 function stop(save){
  if(!editing())return;
  const next=draft;
  if(save)store({...settings(),elements:next});
  draft=null;editCompany="";publish();
 }
 function update(key,change){
  if(!editing())return;
  const patch={...draft[key],...change};
  if(!patch.label&&!patch.hidden)delete draft[key];
  else draft[key]=patch;
  refreshAll();
 }
 function bindCompany(id,allowed){
  company=allowed?String(id||""):"";
  if(draft&&editCompany!==company){draft=null;editCompany="";}
  refreshAll();
 }
 const editorTarget="h1,h2,h3,h4,h5,h6,p,label,legend,button,a,th,dt,span,strong,small,summary,div,[role=button],[role=combobox],[role=switch],input,select,textarea";
 const excluded="[data-ct-ui-tools],.ct-ui-help,[data-ct-parked],.ct-win-overlay-minimized,.ct-win-controls,.ct-win-resize-grip,[contenteditable],svg,.receipt-paper,.voucher-paper,[data-paper],#ct-system-thermal-print,.ct-cart-flight";
 const windows='[role="dialog"],dialog,[aria-modal="true"],.ct-modal-layer,.ct-win-panel,.ct-record-filter-dialog,.ct-financial-close-dialog,.modal-root > .modal,.modal-back > .modal,.oscar-bounded-modal,.product-editor-modal-panel,.customer-editor-modal-panel,.customer-detail-panel,.expense-entry-modal,.expense-types-modal-panel,.dist-modal,.price-group-modal-panel,.waiter-order-dialog,.waiter-confirm-dialog,.oscar-ai-panel,[id$="-modal"],.ct-payment-dialog,.ct-statement-modal,.oscar-employee-modal-panel,.modal-overlay,.fixed.inset-0[class*="bg-black/"],.fixed.inset-0[class*="bg-slate-950/"]';
 const opened=el=>el.isConnected&&!el.closest('[hidden],[data-ct-parked],.ct-win-overlay-minimized')&&
  (el.tagName!=="DIALOG"||el.hasAttribute("open"))&&getComputedStyle(el).display!=="none"&&el.getClientRects().length>0;
 const hash = value => {
  let result=2166136261;
  for(let i=0;i<value.length;i++)result=Math.imul(result^value.charCodeAt(i),16777619);
  return (result>>>0).toString(36);
 };
 const stableId = el => el?.id && /^[a-z][\w-]{1,74}$/i.test(el.id) && !/\d{5,}|[0-9a-f]{8}-[0-9a-f]{4}-/i.test(el.id)?el.id:"";
 function panelTitle(windowEl){
  return windowEl.getAttribute("aria-label")||
   windowEl.ownerDocument.getElementById(windowEl.getAttribute("aria-labelledby")||"")?.textContent?.trim()||
   windowEl.querySelector("h1,h2,h3,h4,legend,[data-ct-dialog-title]")?.textContent?.trim()||"";
 }
 function sectionFor(el){
  if(el.ownerDocument!==document)return el.ownerDocument.documentElement.getAttribute("data-ct-ui-section")||"accounting";
  return el.closest("[data-ct-page]")?.dataset.ctPage||
   document.querySelector("[data-ct-page][data-ct-active]")?.dataset.ctPage||"dashboard";
 }
 function scopeFor(el){
  const modal=el.closest(windows);
  const page=sectionFor(el);
  const declared=modal?.dataset.ctUiPage;
  const section=own(sections,declared)?declared:page;
  const name=modal?(stableId(modal)||modal.getAttribute("data-ct-ui-window")||panelTitle(modal)||modal.tagName):"page";
  if(modal&&!modal.hasAttribute("data-ct-ui-window"))modal.dataset.ctUiWindow=name;
  return {root:modal||el.closest("[data-ct-page]")||el.ownerDocument.body, key:section+"|"+hash(name)+"|"};
 }
 function shape(el,root){
  const path=[];
  for(let node=el;node&&node!==root&&path.length<24;node=node.parentElement){
   const id=stableId(node);
   if(id){path.unshift("#"+id);break}
   let index=0;
   for(let sibling=node.previousElementSibling;sibling;sibling=sibling.previousElementSibling)
    if(sibling.tagName===node.tagName&&!sibling.hasAttribute("data-ct-ui-tools"))index++;
   path.unshift(node.tagName+":"+index);
  }
  return path.join("/");
 }
 function target(el){
  if(el.closest(excluded)||el.closest("tbody td")&&!el.matches("button,[role=button],input,select,textarea,label,a"))return null;
  if(el.matches('input[type=hidden],input[type=password],input[type=file],a[download],option'))return null;
  const known=modifications.get(el);
  const field=el.matches("input,select,textarea");
  const action=el.matches("button,a,[role=button],[role=combobox],[role=switch]");
  if(!field&&!action&&el.closest("button,a,[role=button],[role=combobox],[role=switch]"))return null;
  if(!action&&el.tagName==="DIV"&&el.childElementCount>0)return null;
  const direct=node=>Array.from(node?.childNodes||[]).find(child=>child.nodeType===3&&child.data.trim());
  const node=field?null:known?.node&&el.contains(known.node)?known.node:
   direct(el)||(action?direct(el.querySelector("span,strong,small")):null);
  const attr=field&&el.tagName!=="SELECT"?"placeholder":"aria-label";
  const rendered=node?node.data:(el.getAttribute(attr)||"");
  const original=known&&(known.node===node||!known.node&&!node)&&rendered===known.applied?known.original:rendered;
  const fallback=el.getAttribute("aria-label")||el.getAttribute("title")||el.getAttribute("name")||stableId(el)||"";
  if(!field&&!node&&!fallback)return null;
  if(!field&&node&&(/^[\s\p{N}\p{P}\p{S}]+$/u.test(original)||original.length>320))return null;
  return {el,node,attr,rendered,original,fallback,known,field};
 }
 function apply(el,overrides,showEditors,marks){
  const info=target(el);
  if(!info)return;
  const scope=scopeFor(el);
  const kind=info.field?el.getAttribute("type")||"field":info.node?"text":"action";
  const layout=shape(el,scope.root);
  const key=scope.key+hash(layout+"|"+kind+"|"+(stableId(el)||info.original.trim()||info.fallback));
  const patch=overrides[key];
  if(patch?.hidden)el.setAttribute("data-ct-ui-hidden","");
  else if(el.hasAttribute("data-ct-ui-hidden"))el.removeAttribute("data-ct-ui-hidden");
  const label=patch?.label;
  const next=label||info.original;
  if(label){
   el.setAttribute("data-ct-ui-renamed","");
   modifications.set(el,{original:info.original,applied:next,node:info.node,hadNoTranslate:info.known?.hadNoTranslate??el.hasAttribute("data-ct-no-translate")});
   el.setAttribute("data-ct-no-translate","");
  }else if(info.known){
   el.removeAttribute("data-ct-ui-renamed");
   if(!info.known.hadNoTranslate)el.removeAttribute("data-ct-no-translate");
   modifications.delete(el);
  }
  if(next!==info.rendered){
   if(info.node)info.node.data=next;
   else if(next)el.setAttribute(info.attr,next);
   else el.removeAttribute(info.attr);
  }
  if(showEditors)marks.push({...info,key,patch});
 }
 function tool(doc,tag,css,label){
  const node=doc.createElement(tag);
  node.setAttribute("data-ct-ui-tools","");
  node.className=css;
  if(label)node.textContent=label;
  if(tag==="button")node.type="button";
  return node;
 }
 function help(section,title,container){
  const pair=sections[section]||sections.dashboard;
  const name=title||pair[0];
  const desc=title?(modalHelp.find(([test])=>test.test(title))?.[1]||
    "راجع الحقول والأزرار حسب عنوان النافذة. احفظ أو أكّد لتطبيق العملية، وأغلق النافذة للعودة إلى القسم."):pair[1];
  showDialog("دليل الاستخدام · "+name,(doc,body)=>{
   const overline=doc.createElement("p");overline.className="ct-ui-guide-overline";
   overline.textContent=title?"طريقة استخدام هذه النافذة":"طريقة استخدام هذا القسم";body.append(overline);
   const p=doc.createElement("p");p.textContent=desc;body.append(p);
   const steps=title?(windowSteps.find(([pattern])=>pattern.test(title))?.[1]||
    ["راجع وظيفة النافذة من عنوانها والحقول الظاهرة.","أكمل البيانات أو المرشحات المطلوبة.","استخدم الزر الموجود أسفل النافذة للحفظ أو التطبيق."]):sectionSteps[section];
   if(steps?.length){
    const list=doc.createElement("ol");list.className="ct-ui-guide-list";
    for(const text of steps){const step=doc.createElement("li");step.textContent=text;list.append(step)}
    body.append(list);
   }
   const isPayment=/إتمام عملية الدفع|الدفع المتعدد|الدفع الجزئي|طريقة الدفع/.test(title||"");
   const contextual=title&&dialogTopics.find(([pattern])=>pattern.test(title))?.slice(1);
   const topics=isPayment&&section==="pos"?paymentTopics:contextual||guideTopics[section];
   if(topics?.length){
    const group=tool(doc,"div","ct-ui-guide-topics");
    for(const [topic,description] of topics){
     const box=tool(doc,"details","ct-ui-guide-topic");
     box.append(tool(doc,"summary","",topic),tool(doc,"p","",description));
     group.append(box);
    }
    body.append(group);
   }
   if(container){
    const names=[...new Set(Array.from(container.querySelectorAll("label,legend"),field=>
     Array.from(field.childNodes).filter(node=>node.nodeType===3).map(node=>node.data.trim()).join(" ")).filter(Boolean))].slice(0,8);
    if(names.length){const fields=doc.createElement("p");fields.textContent="الحقول هنا: "+names.join("، ")+". املأ الحقول المطلوبة قبل الحفظ.";body.append(fields)}
   }
   if(title){const extra=doc.createElement("p");extra.className="ct-ui-help-context";extra.textContent=pair[0]+" · "+pair[1];body.append(extra)}
  });
 }
 function showDialog(title,fill){
  const dialog=tool(document,"dialog","ct-ui-popup");
  dialog.setAttribute("aria-modal","true");
  const header=tool(document,"header","ct-ui-popup-head"),heading=document.createElement("h2");
  heading.textContent=title;
  const close=tool(document,"button","ct-ui-action","إغلاق");
  close.onclick=()=>dialog.close();
  header.append(heading,close);
  const body=tool(document,"div","ct-ui-popup-body");
  fill(document,body,()=>dialog.close());
  dialog.append(header,body);document.body.append(dialog);
  dialog.addEventListener("close",()=>dialog.remove(),{once:true});
  dialog.showModal();
 }
 function rename(info){
  showDialog(info.field?"تعديل اسم الحقل أو النص الإرشادي":"تعديل التسمية",(doc,body,close)=>{
   const form=doc.createElement("form"),label=doc.createElement("label"),input=doc.createElement("input");
   label.textContent="النص الظاهر";input.value=info.patch?.label||info.original||info.fallback;input.maxLength=240;
   label.append(input);
   const row=tool(doc,"div","ct-ui-popup-actions");
   const reset=tool(doc,"button","ct-ui-action","استعادة النص الأصلي");
   const save=tool(doc,"button","ct-ui-action ct-ui-primary","اعتماد");save.type="submit";
   reset.onclick=()=>{update(info.key,{label:""});close()};
   form.onsubmit=event=>{event.preventDefault();update(info.key,{label:input.value.trim()});close()};
   row.append(reset,save);form.append(label,row);body.append(form);
  });
 }
 const helpIconPath="M9 18h6m-5 3h4M9 16v-1.2a5.2 5.2 0 1 1 6 0V16zM12 1v1.5M4.5 4.5l1.1 1.1M19.5 4.5l-1.1 1.1M2 11h1.6M20.4 11H22";
 function helpButton(doc,classes){
  const button=tool(doc,"button",classes);
  const ns="http://www.w3.org/2000/svg";
  const svg=doc.createElementNS(ns,"svg"),path=doc.createElementNS(ns,"path");
  svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("fill","#ffd45b");svg.setAttribute("aria-hidden","true");
  for(const [key,value] of Object.entries({d:helpIconPath,stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"}))path.setAttribute(key,value);
  svg.append(path);button.append(svg);button.hidden=true;button.style.display="none";
  return button;
 }
 function guideWindows(doc){
  return; // R62: guide (bulb) buttons removed from windows
  for(const win of doc.querySelectorAll(windows)){
   const existing=helpButtons.get(win);
   if(sectionFor(win)==="pos"||win.closest("[data-ct-no-window-help], [data-ct-cart-guide-inline]")||win.querySelector("[data-ct-cart-guide-inline], [data-ct-inline-cart-guide]")){
    existing?.remove();
    continue;
   }
   if(win.closest('[data-ct-ui-tools],#ct-mobile-sidebar-overlay')||win.parentElement?.closest(windows)||!opened(win))continue;
   if(existing?.isConnected)continue;
   const heading=win.querySelector("h1,h2,h3,h4,legend");
   const host=heading?.parentElement||win.firstElementChild||win;
   const button=helpButton(doc,"ct-ui-help ct-ui-window-help");
   button.setAttribute("aria-label","دليل استخدام هذه النافذة");
   button.title="دليل الاستخدام";
   button.onclick=event=>{event.stopPropagation();help(sectionFor(win),panelTitle(win)||"النافذة الحالية",win)};
   host.append(button);helpButtons.set(win,button);
  }
 }
 function corners(doc,marks){
  const ctx=observers.get(doc);
  if(!ctx)return;
  if(!editing()){ctx.layer?.remove();ctx.layer=null;return}
  const view=doc.defaultView,root=doc.documentElement;
  if(!ctx.layer){ctx.layer=tool(doc,"div","ct-ui-corners");doc.body.append(ctx.layer)}
  const current=doc.querySelector("dialog[open]:not([data-ct-ui-tools])");
  // Native dialogs live in the top layer, so their controls must be inside.
  const modal=Array.from(doc.querySelectorAll(windows)).filter(el=>!el.closest("[data-ct-ui-tools],#ct-mobile-sidebar-overlay")&&!el.parentElement?.closest(windows)&&opened(el)).at(-1);
  const host=current||doc.body;
  if(ctx.layer.parentNode!==host)host.append(ctx.layer);
  const fragment=doc.createDocumentFragment(),spots=[];
  const width=root.clientWidth,height=root.clientHeight;
  const focus=preferred.get(doc);
  const first=marks.find(info=>info.el===focus);
  const ordered=first?[first,...marks.filter(info=>info!==first)]:marks;
  for(const info of ordered){
   const el=info.el;
   if(modal&&!modal.contains(el)||!opened(el))continue;
   const box=el.getBoundingClientRect();
   if(box.width<7||box.height<7||box.right<0||box.left>width||box.top<8||box.bottom>height-12)continue;
   const rtl=view.getComputedStyle(el).direction==="rtl";
   const left=Math.max(2,Math.min(width-46,rtl?box.left-10:box.right-34));
   const top=Math.max(2,box.top-12);
   if(spots.some(([x,y])=>Math.abs(x-left)<38&&Math.abs(y-top)<18))continue;
   spots.push([left,top]);
   const corner=tool(doc,"div","ct-ui-corner"+(info.patch?.hidden?" ct-ui-corner-hidden":""));
   corner.style.left=left+"px";corner.style.top=top+"px";
   const pencil=tool(doc,"button","","✎");pencil.title=info.field?"تعديل الحقل":"تعديل النص أو الزر";
   pencil.setAttribute("aria-label",pencil.title);pencil.onclick=()=>rename(info);
   const hide=tool(doc,"button","",info.patch?.hidden?"↶":"×");hide.title=info.patch?.hidden?"إظهار العنصر":"إخفاء العنصر";
   hide.setAttribute("aria-label",hide.title);hide.onclick=()=>update(info.key,{hidden:!info.patch?.hidden});
   corner.append(pencil,hide);fragment.append(corner);
   if(spots.length>=100)break;
  }
  ctx.layer.replaceChildren(fragment);
 }
 function paint(doc){
  const edit=editing();
  if(doc.documentElement.toggleAttribute)doc.documentElement.toggleAttribute("data-ct-ui-editing",edit);
  const overrides=edit?draft:settings().elements,marks=[];
  if(edit||Object.keys(overrides).length||doc.querySelector("[data-ct-ui-hidden],[data-ct-ui-renamed]")){
   for(const el of doc.querySelectorAll(editorTarget))apply(el,overrides,edit,marks);
  }
  guideWindows(doc);
  if(edit||observers.get(doc)?.layer)corners(doc,marks);
 }
 function mount(doc){
  if(observers.has(doc)||!doc.body)return;
  const ctx={layer:null};
  const observer=new MutationObserver(records=>{
   if(!records.some(record=>{
    if(record.target.parentElement?.closest("[data-ct-ui-tools]")||record.target.closest?.("[data-ct-ui-tools]"))return false;
    return record.type!=="childList"||[...record.addedNodes,...record.removedNodes].some(node=>!node.hasAttribute?.("data-ct-ui-tools"));
   }))return;
   if(editing()){schedule();return}
   if(Object.keys(settings().elements).length){paint(doc);if(doc===document)frames();return}
   const changedWindow=records.some(record=>record.type==="attributes"
    ? record.attributeName==="hidden"||record.attributeName==="open"
    : record.type==="childList"&&Array.from(record.addedNodes).some(node=>node.matches?.(windows+",iframe")||node.querySelector?.(windows+",iframe")));
   if(changedWindow&&!helpFrames.has(doc))helpFrames.set(doc,requestAnimationFrame(()=>{
    helpFrames.delete(doc);
    if(doc!==document&&!doc.defaultView?.frameElement?.isConnected)return;
    guideWindows(doc);
    if(doc===document)frames();
   }));
  });
  observers.set(doc,{...ctx,observer});
  observer.observe(doc.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["hidden","open","placeholder","aria-label","data-ct-active","data-ct-parked"]});
  doc.addEventListener("scroll",schedule,true);
  const prioritize=event=>{
   if(!editing()||event.target.closest?.("[data-ct-ui-tools]"))return;
   const preferredTarget=event.target.closest?.("button,a,[role=button],[role=combobox],[role=switch]")||event.target.closest?.(editorTarget);
   if(preferredTarget===preferred.get(doc))return;
   preferred.set(doc,preferredTarget);schedule();
  };
  doc.addEventListener("pointerover",prioritize,true);
  doc.addEventListener("focusin",prioritize,true);
  doc.defaultView.addEventListener("resize",schedule,{passive:true});
 }
 function frames(){
  for(const frameEl of document.querySelectorAll("iframe")){
   if(frameEl.getAttribute("data-ct-ui-frame")==="1")continue;
   if(!/accounting\.html(?:[?#]|$)/.test(frameEl.getAttribute("src")||""))continue;
   frameEl.dataset.ctUiFrame="1";
   const register=()=>{
    try{
     const doc=frameEl.contentDocument;
     if(!doc||doc.URL==="about:blank"||!doc.body)return;
     if(!doc.getElementById("ct-ui-frame-css")){
      doc.documentElement.setAttribute("data-ct-ui-section","accounting");
      const style=doc.createElement("style");style.id="ct-ui-frame-css";
      style.textContent=document.getElementById("ct-ui-css").textContent;doc.head.append(style);
     }
     mount(doc);paint(doc);
    }catch{}
   };
   frameEl.addEventListener("load",register);register();
  }
 }
 function notify(text){const event=new CustomEvent("ct-ui:notice",{detail:text});window.dispatchEvent(event)}
 function updateToolbar(){
  if(!editing()){toolbar?.remove();toolbar=null;return}
  if(toolbar?.isConnected)return;
  toolbar=tool(document,"aside","ct-ui-editor-bar");
  const title=tool(document,"strong","","محرر البرنامج"),save=tool(document,"button","ct-ui-action ct-ui-primary","▣ حفظ");
  const exit=tool(document,"button","ct-ui-action","خروج");
  const info=helpButton(document,"ct-ui-help");
  info.setAttribute("aria-label","دليل محرر البرنامج");info.onclick=()=>help("ui_control");
  save.onclick=()=>{try{stop(true);notify("تم حفظ تخصيص الواجهة على هذا الجهاز.")}catch(error){notify(error.message)}};
  exit.onclick=()=>stop(false);
  toolbar.append(title,save,exit,info);document.body.append(toolbar);
 }
 function refreshAll(){
  if(!document.body)return;
  mount(document);frames();
  for(const [doc,ctx] of observers){
   if(doc!==document&&!doc.defaultView?.frameElement?.isConnected){ctx.observer.disconnect();observers.delete(doc);continue}
   paint(doc);
  }
  updateToolbar();
 }
 function schedule(){
  if(frame||!editing())return;
  frame=requestAnimationFrame(()=>{frame=0;refreshAll()});
 }
 window.CashTopUI={
  sections,visible,editing,start,bindCompany,help,helpIconPath,refresh:refreshAll,
  visibleInMenu:id=>visible(id),
  savedVisible:id=>settings().sections[id]!==false,
  setSection(id,show){
   if(!company||!own(sections,id)||id==="ui_control")return;
   const next={...settings(),sections:{...settings().sections}};
   if(show)delete next.sections[id];else next.sections[id]=false;
   store(next);
  },
  resetElements(){if(company){draft=null;editCompany="";store({...settings(),elements:{}})}},
  getRevision:()=>revision,
  subscribe(listener){listeners.add(listener);return()=>listeners.delete(listener)},
  backup(){return structuredClone(settings())},
  restore(snapshot){if(snapshot?.version===1)store(snapshot)},
  backupKey
 };
 window.addEventListener("focus",refreshAll);
 window.addEventListener("storage",event=>{
  const id=identity();
  if(!id||event.key!==prefix+id)return;
  try{state.set(id,cleanConfig(JSON.parse(event.newValue||"null")));publish()}catch{}
 });
 document.addEventListener("DOMContentLoaded",refreshAll,{once:true});
})();

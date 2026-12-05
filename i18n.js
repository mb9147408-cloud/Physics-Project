/* الرعاية الذكية — AR/EN language toggle + read-aloud (shared by all pages) */
(function () {
  "use strict";

  var COMMON = {
    "الرعايه الذكيه": "Smart Care",
    "لوحة الجهاز والمؤشرات": "Device Dashboard",
    "لوحة المضخة والمؤشرات": "Pump Dashboard",
    "لوحة الكلية والمؤشرات": "Kidney Dashboard",
    "المواعيد والتواصل": "Appointments & Contact",
    "دعم المستشفيات": "Support Hospitals",
    "🚑 الإسعافات الأولية": "🚑 First Aid",
    "الإسعافات الأولية": "First Aid",
    "الوضع الفاتح": "Light Mode",
    "الوضع الداكن": "Dark Mode",
    "المريض:": "Patient:",
    "رقم التشفير:": "Encryption ID:",
    "الموبايل:": "Mobile:",
    "تعديل البيانات": "Edit Details",
    "© 2026 رعاية الذكية - منصة محاكاة تعليمية لمراقبة الأجهزة الطبية المزروعة": "© 2026 Smart Care - an educational simulation platform for monitoring implanted medical devices",
    "إنشاء وتصميم: أروى هشام، سلمى عرفة، سارة نادي، مريم محمد بدوي، ملك، وهبة": "Created and designed by: Arwa Hesham, Salma Arafa, Sara Nady, Mariam Mohamed Badawy, Malak, Wehba",
    "إيقاف الدوران التلقائي": "Stop auto-rotation",
    "تشغيل الدوران التلقائي": "Start auto-rotation",
    "🏷 الأجزاء": "🏷 Parts",
    "↺ إعادة": "↺ Reset",
    "👁 إخفاء الغلاف": "👁 Hide casing",
    "⏹ إنهاء الجولة": "⏹ End tour",
    "الانتقال إلى مواعيد الكشوفات والتنبيهات ←": "Go to appointments & alerts →",
    "مرّر الماوس على أي دائرة لتشغيل حركتها وقراءة شرحها.": "Hover over any circuit to animate it and read its description.",
    "مرّر الماوس على أي دائرة لتشغيل حركتها وقراءة وظيفتها.": "Hover over any circuit to animate it and read its function.",
    "✅ إعادة القراءات إلى الوضع الطبيعي": "✅ Reset readings to normal",
    "الاتصال والتتبع": "Connectivity & Telemetry",
    "الاتصال والتتبع (Telemetry)": "Connectivity & Telemetry",
    "إدارة الطاقة": "Power Management",
    "مضخم الاستشعار": "Sensor Amplifier",
    "غير مسجل": "Not registered",
    "◀ الجزء التالي (": "◀ Next part (",
    "الحجم التقريبي": "Approx. size",
    "🥗 الأطعمة المسموحة والصحية": "🥗 Allowed & healthy foods",
    "🏃 النشاط البدني والتمارين": "🏃 Physical activity & exercise"
  };

  var PAGES = {
    "1": {
      "الرعايه الذكيه - تسجيل الدخول": "Smart Care - Sign In",
      "● محاكاة فيزيائية وأمنية مباشرة": "● Live physical & security simulation",
      "متابعة ذكية ولحظية لأجهزتك الطبية المزروعة": "Smart, real-time monitoring of your implanted medical devices",
      "منصة متكاملة لمراقبة الأجهزة الطبية المزروعة وفهم آلية عملها، مع عرض تفاعلي ثلاثي الأبعاد، ومتابعة المؤشرات الحيوية والتنبيهات الفورية وجدولة الكشوفات.": "An integrated platform for monitoring implanted medical devices and understanding how they work, with an interactive 3D view, vital-sign tracking, instant alerts, and appointment scheduling.",
      "بيانات ملف المريض والجهاز": "Patient & Device File Details",
      "اسم المريض الكامل": "Full patient name",
      "رقم الموبايل للتنبيهات": "Mobile number for alerts",
      "رقم التشفير الخاص بالجهاز (Encryption ID)": "Device encryption ID (Encryption ID)",
      "اختر نوع الجهاز الطبي المزروع": "Choose the implanted medical device type",
      "منظم ضربات القلب": "Pacemaker",
      "مضخة الأنسولين": "Insulin Pump",
      "الكلية المزروعة / الصناعية": "Implanted / Artificial Kidney",
      "⚠️ من فضلك أدخل اسم المريض ورقم الموبايل ورقم التشفير أولاً للمتابعة.": "⚠️ Please enter the patient name, mobile number and encryption ID first to continue.",
      "دخول وعرض لوحة المتابعة ←": "Sign in & view dashboard →",
      "اكتب اسم المريض": "Enter patient name"
    },
    "3": {
      "الرعايه الذكيه - المواعيد والتواصل": "Smart Care - Appointments & Contact",
      "نظام التحكم الذكي واتساب / SMS": "Smart Control System via WhatsApp / SMS",
      "رقم الهاتف المسجل للتنبيهات الفورية:": "Registered phone number for instant alerts:",
      "رسالة رعاية الذكية - SMS: مرحباً": "Smart Care SMS message: Hello",
      "، حالة الجهاز مستقرة والقراءات ضمن النطاق الآمن.": ", the device status is stable and readings are within the safe range.",
      "تنبيه عاجل من رعاية الذكية: تم رصد تغير في المؤشرات الحيوية لجهاز المريض، يُرجى المراجعة الطبية الفورية.": "Urgent alert from Smart Care: a change in the patient's device vital signs was detected; immediate medical review is required.",
      "تبديل حالة التنبيه (آمن / طارئ)": "Toggle alert state (Safe / Emergency)",
      "جدول الكشوفات الدورية وفحص الجهاز": "Scheduled check-ups & device inspection",
      "متابعة برمجة وفحص منظم النبض": "Pacemaker programming & check-up follow-up",
      "عيادة كهرباء القلب - 11:00 صباحاً": "Cardiac Electrophysiology Clinic - 11:00 AM",
      "مؤكد": "Confirmed",
      "فحص دوري للبطارية وتخطيط القلب": "Routine battery check & ECG",
      "مركز القلب المتخصص - 01:30 ظهراً": "Specialized Heart Center - 1:30 PM",
      "قادم": "Upcoming"
    },
    "4": {
      "الرعايه الذكيه - دعم المستشفيات": "Smart Care - Support Hospitals",
      "ساهم في توفير الأجهزة الطبية للمرضى غير القادرين": "Help provide medical devices to patients in need",
      "دعم الحالات المحتاجة لأجهزة منظمات القلب ومضخات الأنسولين والأجهزة التعويضية.": "Supporting patients who need pacemakers, insulin pumps, and prosthetic devices.",
      "مؤسسة مجدي يعقوب للقلب": "Magdi Yacoub Heart Foundation",
      "دعم عمليات زراعة منظمات النبض - 85%": "Supporting pacemaker implant operations - 85%",
      "المتوفر في المستشفى": "Available at the hospital",
      "منظمات ضربات القلب": "Pacemakers",
      "أجهزة متابعة القلب": "Cardiac monitoring devices",
      "عمليات القسطرة": "Catheterization procedures",
      "طريقة التبرع": "Donation method",
      "تحويل بنكي: حساب رقم 1234 5678 9012 (مثال)": "Bank transfer: account no. 1234 5678 9012 (example)",
      "موقع التبرع: example-heart.org (مثال)": "Donation site: example-heart.org (example)",
      "الخط الساخن: 16000 (مثال)": "Hotline: 16000 (example)",
      "بيانات تجريبية للمثال فقط": "Sample data for illustration only",
      "المعهد القومي للسكر والغدد الصماء": "National Institute of Diabetes & Endocrinology",
      "توفير مضخات الأنسولين للأطفال - 72%": "Providing insulin pumps for children - 72%",
      "مضخات الأنسولين": "Insulin pumps",
      "أجهزة قياس السكر المستمر": "Continuous glucose monitors",
      "شرائط وأقلام الأنسولين": "Insulin strips & pens",
      "تحويل بنكي: حساب رقم 2345 6789 0123 (مثال)": "Bank transfer: account no. 2345 6789 0123 (example)",
      "موقع التبرع: example-diabetes.org (مثال)": "Donation site: example-diabetes.org (example)",
      "واتساب التبرع: 0100 000 0000 (مثال)": "Donation WhatsApp: 0100 000 0000 (example)",
      "مستشفيات قصر العيني ومركز الكلى": "Kasr Al Ainy Hospitals & Kidney Center",
      "دعم الأجهزة الطبية والمتابعة - 78%": "Supporting medical devices & follow-up - 78%",
      "أجهزة غسيل الكلى": "Dialysis machines",
      "الكلى الصناعية والمتابعة": "Artificial kidneys & follow-up",
      "أجهزة المتابعة الدورية": "Routine monitoring devices",
      "تحويل بنكي: حساب رقم 3456 7890 1234 (مثال)": "Bank transfer: account no. 3456 7890 1234 (example)",
      "موقع التبرع: example-kidney.org (مثال)": "Donation site: example-kidney.org (example)",
      "مكتب التبرعات: 02 0000 0000 (مثال)": "Donations office: 02 0000 0000 (example)"
    },
    "5": {
      "الرعايه الذكيه - الإسعافات الأولية": "Smart Care - First Aid",
      "⚠️ محاكاة تعليمية: مفيش اتصال حقيقي بالإسعاف. في الطوارئ الحقيقية اتصل بـ 123.": "⚠️ Educational simulation: no real ambulance is contacted. In a real emergency call 123.",
      "🚑 بلاغ الإسعاف الفوري": "🚑 Instant Ambulance Report",
      "لو حصل خلل في المؤشرات الحيوية البلاغ بيتبعت لوحده، أو تقدر تدوس زرار الاستغاثة.": "If a vital-signs fault occurs, a report is sent automatically, or you can press the SOS button.",
      "الحالة مستقرة، مفيش بلاغ": "Status is stable, no report",
      "✅ الحالة مستقرة، مفيش بلاغ": "✅ Status is stable, no report",
      "استغاثة (SOS)": "SOS",
      "إلغاء البلاغ وإعادة الوضع": "Cancel report & reset",
      "🚑 الإسعاف في الطريق": "🚑 Ambulance on the way",
      "الوصول المتوقع بعد": "Estimated arrival in",
      "دقيقة": "min",
      "البلاغ اللي وصل للإسعاف (محاكاة):": "Report sent to the ambulance (simulation):",
      "اسم المريض:": "Patient name:",
      "الحالة:": "Condition:",
      "الجهاز:": "Device:",
      "الموقع: المنيا، شارع كورنيش النيل (موقع تجريبي)": "Location: Minya, Nile Corniche St. (sample location)",
      "رقم التواصل:": "Contact number:",
      "وقت البلاغ:": "Report time:",
      "🩹 اعمل إيه لحد ما الإسعاف يوصل": "🩹 What to do until the ambulance arrives",
      "اقعد أو اتسطح في مكان مريح وماتتحركش كتير.": "Sit or lie down in a comfortable place and avoid moving too much.",
      "خد نفس عميق وبطيء، وحاول تهدى.": "Take slow, deep breaths and try to stay calm.",
      "فك أي ملابس ضيقة حوالين الرقبة والصدر.": "Loosen any tight clothing around the neck and chest.",
      "لو معاك أدويتك الأساسية خليها جنبك، وماتاخدش أدوية جديدة من نفسك.": "Keep your regular medications nearby, and do not take new medication on your own.",
      "لو حسيت بدوخة أو إغماء، ارفع رجليك وخلي حد جنبك يفضل معاك.": "If you feel dizzy or faint, raise your legs and keep someone with you.",
      "لو حد معاك والمريض فقد الوعي ومش بيتنفس، يبدأ إنعاش قلبي (ضغطات على منتصف الصدر) لحد وصول الإسعاف.": "If someone is with you and the patient loses consciousness and stops breathing, start CPR (compressions at the center of the chest) until the ambulance arrives.",
      "سيب باب البيت مفتوح وخلي رقم الجهاز وبياناته قريبين من الإسعاف.": "Leave the front door open and keep the device number and details ready for the paramedics.",
      "📋 إرشادات إسعاف أولي عامة": "📋 General first-aid guidance",
      "حالة المريض (دوخة أو إغماء أو إرهاق مفاجئ):": "Patient condition (dizziness, fainting, or sudden fatigue):",
      "اجلس أو استلقِ في مكان آمن ومريح، وتجنب الحركة المفاجئة، وارفع الساقين قليلاً عند الدوخة مع متابعة التنفس.": "Sit or lie down somewhere safe and comfortable, avoid sudden movement, and slightly raise the legs if dizzy while monitoring breathing.",
      "حالة المريض (ألم أو خفقان أو تغير حاد في المؤشرات):": "Patient condition (pain, palpitations, or a sudden change in readings):",
      "أوقف أي مجهود فوراً، وخذ نفساً بطيئاً وهادئاً، واطلب المساعدة الطبية العاجلة دون تأخير.": "Stop any exertion immediately, breathe slowly and calmly, and seek urgent medical help without delay.",
      "حالة المريض حسب المتابعة (مثل هبوط السكر أو اضطراب الأعراض):": "Condition based on monitoring (e.g. low blood sugar or symptom disturbance):",
      "تصرف وفق إرشادات الطبيب أو تناول مصدراً سريعاً للسكر عند هبوطه وأعد القياس بعد 15 دقيقة، مع تجنب أي أدوية غير مصرح بها.": "Follow your doctor's instructions, or take a fast sugar source if glucose is low and re-measure after 15 minutes, avoiding any unapproved medication.",
      "حالة الجهاز (تنبيه أو اضطراب في التشغيل أو القراءات):": "Device condition (alert or disturbance in operation or readings):",
      "راقب مؤشرات الجهاز والتنبيهات الظاهرة، وتجنب أي ضغط أو صدمة مباشرة على موضع الجهاز لحين مراجعة الفريق الطبي.": "Watch the device readings and alerts, and avoid any direct pressure or impact on the implant site until the medical team reviews it.",
      "🚨 تم إرسال بلاغ للإسعاف (محاكاة)": "🚨 A report was sent to the ambulance (simulation)",
      "تم رصد الحالة وإرسال البلاغ مع بيانات المريض وموقعه": "Condition detected and report sent with the patient's details and location",
      "مركز الإسعاف استلم البلاغ": "The ambulance center received the report",
      "تم تحديد أقرب سيارة إسعاف وخرجت للمريض": "The nearest ambulance was located and dispatched to the patient",
      "🚑 الإسعاف وصلت عند المريض": "🚑 The ambulance has reached the patient",
      "🚑 الإسعاف وصلت (محاكاة)": "🚑 Ambulance arrived (simulation)",
      "المريض طلب الاستغاثة بنفسه (زرار SOS)": "The patient requested help manually (SOS button)",
      "خلل في المؤشرات الحيوية: نبض 138 BPM واضطراب في الإشارة": "Vital-signs fault: pulse 138 BPM with signal disturbance",
      "مضخة الأنسولين الذكية": "Smart Insulin Pump",
      "جهاز الكلى الذكي": "Smart Kidney Device",
      "منظم ضربات القلب الذكي": "Smart Pacemaker"
    },
    "2": {
      "الرعايه الذكيه - لوحة الجهاز والمؤشرات": "Smart Care - Device Dashboard",
      "🫀 منظم ضربات القلب الذكي (Smart Pacemaker)": "🫀 Smart Pacemaker",
      "💧 مضخة الأنسولين الذكية (Smart Insulin Pump)": "💧 Smart Insulin Pump",
      "🫘 الكلية المزروعة / الصناعية (Artificial Kidney)": "🫘 Implanted / Artificial Kidney",
      "اضغط على أي جزء لشرحه • اسحب للدوران • العجلة للتقريب": "Click any part for details • Drag to rotate • Scroll to zoom",
      "آلية عمل الجهاز والمواصفات": "How the device works & specifications",
      "جهاز نبضي دقيق يراقب إشارات القلب ويرسل نبضات تحفيز كهربائية منظمة عند بطء النبض، مع تشفير قناة الاتصال وحماية الإعدادات من التداخل الخارجي.": "A precise pacing device that monitors heart signals and delivers timed electrical stimulation pulses when the rhythm is slow, with an encrypted communication channel and settings protected from external interference.",
      "تضخ جرعات دقيقة ومستمرة من الأنسولين إلى تجويف البطن (البريتون) وفق قراءات السكر وجدول الجرعات مع مراقبة ضغط القناة وحماية البيانات.": "Delivers precise, continuous insulin doses into the peritoneal (abdominal) cavity based on glucose readings and the dosing schedule, with channel pressure monitoring and data protection.",
      "وحدة ترشيح وتوازن حيوي تساعد في تنقية الفضلات وتنظيم السوائل والأملاح مع مراقبة تدفق السوائل واستقرار الاستشعار.": "A filtration and fluid-balance unit that helps purify waste and regulate fluids and salts, with flow monitoring and sensor stability.",
      "العمر الافتراضي للبطارية": "Battery lifetime",
      "10 - 12 سنة": "10-12 years",
      "7 - 10 سنوات": "7-10 years",
      "بضغط الدم (تجريبي)": "Blood-pressure driven (experimental)",
      "الوزن التقريبي": "Approx. weight",
      "28 جرام": "28 g",
      "قطر 8 سم × 2 سم": "8 cm dia. x 2 cm",
      "حجم فنجان (تجريبي)": "Coffee-cup size (experimental)",
      "النطاق الطبيعي للنبض / التشغيل": "Normal pulse / operating range",
      "60 - 100 نبضة/د": "60-100 bpm",
      "0.8 - 2.2 وحدة/س": "0.8-2.2 U/hr",
      "90 - 120 مل/د": "90-120 mL/min",
      "حالة الاتصال": "Connection status",
      "99.8% مستقر ومشفر": "99.8% stable & encrypted",
      "تنبيه اضطراب إشارة": "Signal disturbance alert",
      "▶ ادخل داخل الجهاز (جولة تقنية)": "▶ Go inside the device (tech tour)",
      "فتح الجهاز / تفكيك": "Open / disassemble device",
      "التقريب (الدخل للداخل)": "Zoom",
      "المكثف (دائرة الشحن)": "Capacitor (charging circuit)",
      "البطارية": "Battery",
      "القوة الإلكترونية": "Electronics",
      "الحساسات والأسلاك": "Sensors & Leads",
      "يخزن الطاقة من البطارية بشكل مؤقت، ويفرغها دفعة واحدة وبقوة مناسبة لتوليد نبضة كهربائية للقلب.": "Temporarily stores energy from the battery, then releases it in one controlled burst to generate an electrical pulse for the heart.",
      "البطارية (Li-I 3.2V)": "Battery (Li-I 3.2V)",
      "خلية ليثيوم محكمة الغلق داخل غلاف من التيتانيوم. تعمل من 7 إلى 10 سنين تقريبا، ويتم تغيير الجهاز كله عند اقتراب نهاية عمرها.": "A hermetically sealed lithium cell inside a titanium case. It lasts about 7 to 10 years, and the whole device is replaced near end of life.",
      "القوة الإلكترونية والمعالج": "Electronics & Processor",
      "المعالج (MCU) يقرأ إشارة القلب من الحساسات، ويقارنها بالمعدل المبرمج، ويقرر هل يرسل نبضة أم لا. استهلاكه للطاقة صغير جدا.": "The processor (MCU) reads the heart signal from the sensors, compares it to the programmed rate, and decides whether to send a pulse. Its power consumption is extremely low.",
      "الأسلاك (Leads) تمتد من الجهاز إلى القلب. تلتقط الإشارة الكهربائية الطبيعية وتوصل النبضة العلاجية لعضلة القلب.": "Leads run from the device to the heart. They pick up the natural electrical signal and deliver the therapeutic pulse to the heart muscle.",
      "ملف صغير يتصل لاسلكيا بجهاز الطبيب لقراءة سجل الجهاز وتعديل إعداداته في العيادة، دون جراحة.": "A small coil that connects wirelessly to the doctor's programmer to read the device log and adjust settings in the clinic, without surgery.",
      "⚡ الدوائر الكهربية والمنطقية داخل الجهاز": "⚡ Electrical & logic circuits inside the device",
      "المذبذب": "Oscillator",
      "المذبذب (Oscillator)": "Oscillator",
      "يولد نبضة ساعة منتظمة تضبط توقيت كل العمليات.": "Generates a regular clock pulse that times all operations.",
      "الفائدة: منع تأخير أو تسارع النبض بتوقيت ثابت ودقيق.": "Benefit: prevents pulse delay or acceleration with fixed, precise timing.",
      "يضخم إشارة القلب الضعيفة (ملي فولت) لتصبح قابلة للقراءة.": "Amplifies the weak heart signal (millivolts) so it can be read.",
      "الفائدة: يكتشف نبض القلب الطبيعي حتى لو كان ضعيفا.": "Benefit: detects the natural heartbeat even when weak.",
      "البوابات المنطقية": "Logic Gates",
      "البوابات المنطقية والتحكم": "Logic Gates & Control",
      "تقارن النبض الطبيعي بالمطلوب: إذا لم يكتشف نبض في الوقت المحدد يصدر قرار التحفيز.": "Compares the natural rhythm to the target: if no beat is detected in time, a pacing decision is issued.",
      "الفائدة: يتخذ القرار بسرعة ودقة ويوفر البطارية.": "Benefit: decides quickly and accurately while saving battery.",
      "دائرة الخرج": "Output Circuit",
      "دائرة الخرج (مولد النبضة)": "Output circuit (pulse generator)",
      "تفرغ المكثف في نبضة كهربائية قصيرة وآمنة نحو سلك القلب.": "Discharges the capacitor in a short, safe electrical pulse toward the heart lead.",
      "الفائدة: نبضة بقوة ومدة مناسبة لتحفيز العضلة.": "Benefit: a pulse of suitable strength and duration to stimulate the muscle.",
      "إدارة الطاقة (Regulator)": "Power management (Regulator)",
      "تثبت جهد البطارية وتوزعه على باقي الدوائر.": "Stabilizes the battery voltage and distributes it to the other circuits.",
      "الفائدة: يمنع تقلب الجهد ويحمي المكونات الحساسة.": "Benefit: prevents voltage fluctuation and protects sensitive components.",
      "دائرة الاتصال": "Telemetry Circuit",
      "دائرة الاتصال (Telemetry)": "Telemetry circuit",
      "ترسل بيانات الجهاز إلى جهاز الطبيب لاسلكيا.": "Sends device data wirelessly to the doctor's programmer.",
      "الفائدة: متابعة الجهاز عن بعد دون جراحة.": "Benefit: remote monitoring of the device without surgery.",
      "مؤشرات الجهاز والحالة الحيوية": "Device indicators & vital status",
      "⚠️ محاكاة خلل في المؤشرات الحيوية": "⚠️ Simulate a vital-signs fault",
      "المؤشر الحيوي الأساسي": "Primary vital indicator",
      "منتظم ومثالي": "Regular & ideal",
      "اضطراب في النبض - تنبيه": "Pulse disturbance - alert",
      "شحن البطارية": "Battery charge",
      "تكفي لأكثر من 9 سنوات": "Lasts over 9 years",
      "تحقق من استهلاك الطاقة": "Check power consumption",
      "استقرار الإشارة الكهربائية": "Electrical signal stability",
      "نشط ومشفر": "Active & encrypted",
      "تداخل / خلل في الإشارة": "Interference / signal fault",
      "النظام الغذائي والتمارين الموصى بها": "Recommended diet & exercise",
      "🥗 الأطعمة المسموحة والصحية": "🥗 Allowed & healthy foods",
      "خضروات ورقية داكنة غنية بالبوتاسيوم والمغنيسيوم باعتدال.": "Dark leafy vegetables rich in potassium and magnesium, in moderation.",
      "أسماك دهنية (سلمون، سردين) لدعم صحة القلب والأوعية.": "Oily fish (salmon, sardines) to support heart and vascular health.",
      "حبوب كاملة، شوفان، ومكسرات غير مملحة بكميات معتدلة.": "Whole grains, oats, and unsalted nuts in moderate amounts.",
      "ترطيب منتظم بالماء وفق إرشادات الطبيب المعالج.": "Regular water intake as advised by your doctor.",
      "🏃 النشاط البدني والتمارين": "🏃 Physical activity & exercise",
      "المشي المعتدل يومياً": "Moderate daily walking",
      "25 - 30 دقيقة بوتيرة مريحة لتعزيز الدورة الدموية.": "25-30 minutes at a comfortable pace to boost circulation.",
      "تمارين التنفس العميق والاسترخاء": "Deep-breathing & relaxation exercises",
      "10 دقائق يومياً لتقليل التوتر ودعم انتظام النبض.": "10 minutes daily to reduce stress and support a regular rhythm.",
      "تجنب الصدمات المباشرة على موضع الجهاز أو رفع أوزان ثقيلة فجائية دون استشارة الطبيب.": "Avoid direct impacts on the device site or sudden heavy lifting without consulting your doctor.",
      "البطارية: خلية ليثيوم محكمة الغلق بتشغّل الجهاز سنين طويلة": "Battery: a sealed lithium cell that powers the device for many years",
      "الدائرة الإلكترونية: فيها المعالج MCU اللي بيحلل نبض القلب": "Circuit board: holds the MCU processor that analyzes the heartbeat",
      "ملف الاتصال: بيبعت بيانات الجهاز للطبيب لاسلكيا": "Telemetry coil: sends device data to the doctor wirelessly",
      "الوصلة (Header): مكان توصيل الأسلاك وفيها هوائي الاتصال": "Header: where the leads connect, with the telemetry antenna",
      "الأسلاك (Leads): بتلتقط إشارة القلب وبتوصّل النبضة": "Leads: pick up the heart's signal and deliver the pulse"
    },
    "21": {
      "الرعايه الذكيه - مضخة الأنسولين المزروعة": "Smart Care - Implantable Insulin Pump",
      "💧 مضخة الأنسولين المزروعة الذكية (Implantable Insulin Pump)": "💧 Smart Implantable Insulin Pump",
      "اضغط على جزء داخل المضخة لشرحه • اسحب للدوران • العجلة للتقريب": "Click a part inside the pump for details • Drag to rotate • Scroll to zoom",
      "آلية عمل مضخة الأنسولين المزروعة والمواصفات": "How the implantable insulin pump works & specifications",
      "وحدة مزروعة داخل الجسم تضم خزاناً للأنسولين ومكبس دفع محكوماً إلكترونياً لتوصيل الجرعات القاعدية والتصحيحية بدقة وانتظام عبر قسطرة إلى تجويف البطن (البريتون)، مع مراقبة ضغط المسار وتشفير قناة المتابعة اللاسلكية. وتُعاد تعبئة الخزان كل 3 أشهر تقريباً بأنسولين مركّز (U-400)، وتعمل بطاريتها نحو 7-10 سنوات.": "An implanted unit inside the body with an insulin reservoir and an electronically controlled drive piston, delivering basal and correction doses precisely and regularly through a catheter into the peritoneal (abdominal) cavity, with path-pressure monitoring and an encrypted wireless follow-up channel. The reservoir is refilled about every 3 months with concentrated insulin (U-400), and its battery lasts about 7-10 years.",
      "فترة إعادة التعبئة والبطارية": "Refill interval & battery",
      "تعبئة كل 3 أشهر / بطارية 7-10 سنوات": "Refill every 3 months / 7-10 yr battery",
      "الحجم التقريبي": "Approx. size",
      "قرص بقطر 8 سم وسماكة 2 سم": "Disc 8 cm dia., 2 cm thick",
      "معدل الضخ القاعدي الطبيعي": "Normal basal delivery rate",
      "0.8 - 2.2 وحدة/ساعة": "0.8-2.2 U/hr",
      "حالة الضخ والاتصال": "Delivery & connection status",
      "منتظم ومشفر (99.8%)": "Regular & encrypted (99.8%)",
      "تنبيه اضطراب ضخ / سكر": "Delivery / glucose disturbance alert",
      "▶ جولة داخل المضخة المزروعة": "▶ Tour inside the implantable pump",
      "فتح طبقات المضخة (تفكيك)": "Open pump layers (disassembly)",
      "التقريب على الخزان والمكبس": "Zoom on reservoir & piston",
      "خزان الأنسولين": "Insulin Reservoir",
      "مكبس الدفع": "Drive Piston",
      "وحدة الدفع والتحكم": "Drive & Control Unit",
      "قسطرة التوصيل": "Delivery Catheter",
      "الغلاف والاتصال المشفر": "Casing & Encrypted Link",
      "خزان الأنسولين (Reservoir)": "Insulin reservoir",
      "يحتفظ بالأنسولين داخل الوحدة المزروعة ويسمح بمتابعة السائل المتبقي وإعادة تعبئته وفق الجدول الطبي.": "Holds the insulin inside the implanted unit and lets the remaining fluid be tracked and refilled on the medical schedule.",
      "مكبس الدفع (Drive Piston)": "Drive piston",
      "يتحرك بخطوات دقيقة لدفع كميات محددة من الأنسولين نحو قناة التوصيل دون تذبذب في الجرعة.": "Moves in precise steps to push exact amounts of insulin toward the delivery path without dose fluctuation.",
      "وحدة الدفع والتحكم (Actuator & MCU)": "Actuator & control unit (MCU)",
      "تنظم توقيت ومقدار كل دفعة بناءً على الجرعة القاعدية والجرعات المطلوبة ومراقبة ضغط السائل.": "Regulates the timing and size of each bolus based on the basal dose, required doses, and fluid pressure monitoring.",
      "قسطرة التوصيل (Delivery Catheter)": "Delivery catheter",
      "تنقل الأنسولين من الخزان الداخلي إلى تجويف البطن (البريتون) حيث يُمتص بسرعة وثبات عبر الأوعية المبطنة له.": "Carries insulin from the internal reservoir to the peritoneal (abdominal) cavity, where it is absorbed quickly and steadily through its lining vessels.",
      "الغلاف والاتصال المشفر (Telemetry)": "Casing & encrypted telemetry",
      "يحمي المكونات الداخلية ويبث حالة الضخ والتنبيهات بشكل مشفر لمتابعة المريض والطبيب.": "Protects the internal components and broadcasts delivery status and alerts, encrypted, for patient and doctor follow-up.",
      "⚡ الدوائر والميكانيزمات داخل مضخة الأنسولين المزروعة": "⚡ Circuits & mechanisms inside the implantable insulin pump",
      "تحكم وتوقيت": "Control & Timing",
      "وحدة التحكم والتوقيت": "Control & timing unit",
      "دائرة التحكم والتوقيت": "Control & timing circuit",
      "تنظم إشارات التحكم الداخلية في النموذج التعليمي.": "Regulates internal control signals in the educational model.",
      "الفائدة: توضح كيف تنسّق وحدة التحكم بين أجزاء النظام.": "Benefit: shows how the control unit coordinates the system parts.",
      "مشغل الدفع": "Drive Actuator",
      "دائرة مشغل آلية الدفع": "Drive-mechanism actuator circuit",
      "تمثل انتقال إشارة التحكم إلى المشغّل الذي يحرك المكبس في الرسم التوضيحي.": "Represents the control signal passing to the actuator that moves the piston in the illustration.",
      "الفائدة: تربط بين الإشارة الإلكترونية والحركة الميكانيكية.": "Benefit: links the electronic signal to the mechanical motion.",
      "الخزان والمسار": "Reservoir & Path",
      "واجهة مراقبة الخزان والمسار": "Reservoir & path monitoring interface",
      "تمثل قراءة حالة الخزان أو مسار التوصيل، ولا تفترض وجود حساس سكر داخل المضخة.": "Represents reading the reservoir or delivery path status, without assuming a glucose sensor inside the pump.",
      "الفائدة: تشرح متابعة حالة أجزاء التوصيل في النموذج.": "Benefit: explains status tracking of the delivery parts in the model.",
      "مراقبة وتنبيه": "Monitoring & Alerts",
      "دائرة مراقبة الحالة والتنبيه": "Status monitoring & alert circuit",
      "تمثل اكتشاف حالة افتراضية غير طبيعية وإظهار تنبيه داخل المحاكاة.": "Represents detecting an abnormal hypothetical state and showing an alert in the simulation.",
      "الفائدة: توضح أهمية التنبيه عند وجود خلل في النموذج.": "Benefit: shows why alerting matters when a fault occurs in the model.",
      "دائرة إدارة الطاقة": "Power management circuit",
      "تمثل توزيع الطاقة من المصدر إلى الوحدات الإلكترونية في الرسم.": "Represents distributing power from the source to the electronic units in the illustration.",
      "الفائدة: تشرح دور الطاقة في تشغيل أجزاء النظام.": "Benefit: explains the role of power in running the system parts.",
      "سجل واتصال": "Log & Link",
      "دائرة سجل الحالة والاتصال": "Status log & communication circuit",
      "تمثل حفظ حالة المحاكاة أو اتصالًا اختياريًا بوحدة خارجية عند دعم النظام له.": "Represents saving the simulation state or an optional link to an external unit when the system supports it.",
      "الفائدة: توضح متابعة الحالة؛ وحساس السكر، إن وُجد، يُعرض كوحدة منفصلة.": "Benefit: explains status tracking; the glucose sensor, if present, is shown as a separate unit.",
      "مؤشرات المضخة والحالة الحيوية": "Pump indicators & vital status",
      "⚠️ محاكاة خلل في الضخ أو السكر": "⚠️ Simulate a delivery or glucose fault",
      "مستوى السكر بالدم": "Blood glucose level",
      "ضمن النطاق المستهدف": "Within target range",
      "هبوط في السكر - تنبيه عاجل": "Low glucose - urgent alert",
      "مستوى الخزان والبطارية": "Reservoir & battery level",
      "السعة والطاقة مستقرتان": "Capacity & power stable",
      "تحقق من الخزان أو ضغط المسار": "Check reservoir or path pressure",
      "استقرار الضخ والاتصال": "Delivery & connection stability",
      "ضخ منتظم واتصال مشفر": "Regular delivery & encrypted link",
      "اضطراب في الضخ أو الإشارة": "Delivery or signal disturbance",
      "النظام الغذائي والتمارين لمستخدمي مضخة الأنسولين المزروعة": "Diet & exercise for implantable insulin pump users",
      "خضروات ورقية وألياف لتنظيم استجابة السكر بعد الوجبات.": "Leafy vegetables and fiber to regulate post-meal glucose response.",
      "بروتينات صحية ودهون مفيدة (زيت زيتون، مكسرات، أسماك).": "Healthy proteins and good fats (olive oil, nuts, fish).",
      "تنظيم الكربوهيدرات والوجبات وفق خطة الطبيب المعالج.": "Regulate carbohydrates and meals per your doctor's plan.",
      "شرب الماء بانتظام وتجنب السكريات المفاجئة غير المحسوبة.": "Drink water regularly and avoid uncounted sudden sugars.",
      "المشي المنتظم اليومي": "Daily regular walking",
      "20 - 30 دقيقة لدعم التمثيل الغذائي واستقرار الجلوكوز.": "20-30 minutes to support metabolism and glucose stability.",
      "متابعة السكر قبل وبعد النشاط": "Check glucose before and after activity",
      "التنسيق مع الطبيب لأي تعديل في الجرعات قبل المجهود.": "Coordinate with your doctor on any dose adjustment before exertion.",
      "تجنب الصدمات المباشرة على موضع الزراعة والالتزام بمواعيد المتابعة والتعبئة الدورية.": "Avoid direct impacts on the implant site and keep follow-up and refill appointments.",
      "خزان الأنسولين: يحفظ الأنسولين داخل الوحدة المزروعة بانتظام": "Insulin reservoir: stores insulin inside the implanted unit",
      "مكبس الدفع: يضغط السائل بخطوات دقيقة دون اندفاع مفاجئ": "Drive piston: pushes the fluid in precise steps without sudden surges",
      "وحدة الدفع والتحكم: تنظم الجرعات وتراقب ضغط المسار": "Drive & control unit: regulates doses and monitors path pressure",
      "قسطرة التوصيل: تنقل الأنسولين بانسيابية إلى موضع الضخ": "Delivery catheter: carries insulin smoothly to the delivery site",
      "الغلاف والاتصال المشفر: يحمي المكونات ويبث التنبيهات بأمان": "Casing & encrypted link: protects the components and broadcasts alerts safely"
    },
    "22": {
      "الرعايه الذكيه - الكلية المزروعة / الصناعية": "Smart Care - Implanted / Artificial Kidney",
      "🫘 الكلية المزروعة / الصناعية (Artificial Kidney)": "🫘 Implanted / Artificial Kidney",
      "اضغط على جزء في وحدة الترشيح لشرحه • اسحب للدوران • العجلة للتقريب": "Click a part in the filtration unit for details • Drag to rotate • Scroll to zoom",
      "آلية عمل الكلية المزروعة / الصناعية والمواصفات": "How the implanted / artificial kidney works & specifications",
      "تعتمد على أغشية ترشيح دقيقة وحجرات متوازنة لتنقية الفضلات وتنظيم السوائل والأملاح مع مراقبة مستمرة لمعدل الجريان والضغط وإرسال التنبيهات عبر قناة مشفرة. ملحوظة: الكلية الصناعية المزروعة ما زالت تجريبية ولم تدخل التجارب السريرية بعد؛ فالنموذج المستهدف يعمل بضغط الدم دون مضخة أو بطارية، ويستهدف معدل ترشيح 20-30 مل/دقيقة في نسخته الأولى.": "It relies on fine filtration membranes and balanced chambers to purify waste and regulate fluids and salts, with continuous monitoring of flow rate and pressure and alerts sent over an encrypted channel. Note: the implantable artificial kidney is still experimental and has not entered clinical trials yet; the target model runs on blood pressure with no pump or battery, and targets a filtration rate of 20-30 mL/min in its first version.",
      "مصدر التشغيل": "Power source",
      "تعمل بضغط الدم دون بطارية (النموذج التجريبي)": "Runs on blood pressure, no battery (experimental model)",
      "بحجم فنجان قهوة (نموذج تجريبي)": "Coffee-cup sized (experimental model)",
      "معدل الترشيح الكبيبي الطبيعي (GFR)": "Normal glomerular filtration rate (GFR)",
      "90 - 120 مل/دقيقة": "90-120 mL/min",
      "حالة الترشيح والاتصال": "Filtration & connection status",
      "متوازن ومشفر (99.6%)": "Balanced & encrypted (99.6%)",
      "تنبيه اضطراب ضغط / تدفق": "Pressure / flow disturbance alert",
      "▶ جولة داخل وحدة الترشيح": "▶ Tour inside the filtration unit",
      "فصل طبقات الكبسولة (تفكيك)": "Separate capsule layers (disassembly)",
      "التقريب على الأغشية والمسارات": "Zoom on membranes & paths",
      "حزمة الأغشية المرشحة": "Filter Membrane Bundle",
      "مضخة الجريان": "Flow Pump",
      "مسار الدخول والترشيح": "Inlet & Filtration Path",
      "حساس الضغط والتدفق": "Pressure & Flow Sensor",
      "حزمة الأغشية المرشحة (Semi-Permeable Membrane)": "Filter membrane bundle (semi-permeable membrane)",
      "أغشية مجهرية تسمح بمرور الماء والفضلات الذائبة وفق حجم المسام وتمنع فقدان المكونات الأساسية.": "Microscopic membranes that let water and dissolved waste pass according to pore size while preventing loss of essential components.",
      "مضخة الجريان (Perfusion / Flow Drive)": "Flow pump (perfusion / flow drive)",
      "تدفع السائل بمعدل منتظم ومضبوط عبر مسار الترشيح للحفاظ على ثبات التبادل وسرعة الجريان.": "Pushes fluid at a steady, controlled rate through the filtration path to keep exchange and flow speed stable.",
      "مسار الدخول والترشيح (Inlet & Filtrate Lines)": "Inlet & filtration path (inlet & filtrate lines)",
      "يفصل بين مسار الدخول للتنقية ومسار خروج السائل المرشح لمنع أي اختلاط أو تراجع في التدفق.": "Separates the inlet path for purification from the filtrate outlet path to prevent any mixing or backflow.",
      "حساس الضغط والتدفق (Pressure & Flow Sensor)": "Pressure & flow sensor",
      "يقيس فرق الضغط ومعدل التدفق لحظياً لاكتشاف أي مقاومة أو انسداد أو تغير في كفاءة الترشيح.": "Measures pressure difference and flow rate in real time to detect any resistance, blockage, or change in filtration efficiency.",
      "ينقل مؤشرات الجريان والضغط وحالة التنبيهات بشكل مشفر لمتابعة الأداء من الفريق الطبي.": "Transmits flow, pressure and alert indicators, encrypted, so the medical team can follow performance.",
      "⚡ الدوائر والمراقبة داخل وحدة الكلية الصناعية": "⚡ Circuits & monitoring inside the artificial kidney unit",
      "مرّر الماوس على أي دائرة لتشغيل حركتها وقراءة وظيفتها في الترشيح.": "Hover over any circuit to animate it and read its role in filtration.",
      "مؤقت الترشيح": "Filtration Timer",
      "مؤقت دورات الترشيح والتوازن (Cycle Timer)": "Filtration & balance cycle timer",
      "يضبط توقيت دورات التنقية وتبادل السوائل بشكل منتظم ومستمر.": "Times the purification cycles and fluid exchange regularly and continuously.",
      "الفائدة: الحفاظ على ثبات معدل التنقية على مدار اليوم.": "Benefit: keeps the purification rate steady around the clock.",
      "مضخم إشارات التدفق والتركيز (Sensor Amp)": "Flow & concentration signal amplifier (Sensor Amp)",
      "يكبّر إشارات حساسات التدفق والضغط والتركيز الحيوي لقراءتها بدقة.": "Amplifies flow, pressure and bio-concentration sensor signals for accurate reading.",
      "الفائدة: رصد أي تغير مبكر في كفاءة الترشيح أو السوائل.": "Benefit: catches any early change in filtration efficiency or fluids.",
      "منطق التوازن": "Balance Logic",
      "منطق التحكم وتوازن السوائل (Balance Logic)": "Control & fluid-balance logic",
      "يوازن بين إزالة الفضلات وحفظ السوائل والأملاح ويوقف الدورة عند أي خلل.": "Balances waste removal with fluid and salt retention, and stops the cycle on any fault.",
      "الفائدة: منع الجفاف أو تراكم السوائل وحماية المريض.": "Benefit: prevents dehydration or fluid buildup and protects the patient.",
      "مشغل الضخ": "Pump Driver",
      "دائرة تشغيل مضخة الترشيح (Pump Driver)": "Filtration pump driver circuit",
      "تولّد نبضات مضبوطة لتشغيل مضخة السوائل والغشاء الترشيحي بثبات.": "Generates regulated pulses to run the fluid pump and filtration membrane steadily.",
      "الفائدة: ضمان معدل تدفق منتظم وآمن داخل الوحدة.": "Benefit: ensures a regular, safe flow rate inside the unit.",
      "الضغط والبطارية": "Pressure & Battery",
      "مراقبة الضغط والبطارية الاحتياطية": "Pressure & backup battery monitoring",
      "تراقب ضغط المسار وحالة البطارية الاحتياطية وتطلق تنبيهاً عند أي ارتفاع أو انخفاض.": "Monitors path pressure and backup battery state and raises an alert on any rise or drop.",
      "الفائدة: استمرارية التشغيل الآمن وتنبيه مبكر لأي انسداد.": "Benefit: continuous safe operation and early warning of any blockage.",
      "الاتصال والتشفير": "Link & Encryption",
      "دائرة الاتصال المشفر (Telemetry)": "Encrypted telemetry circuit",
      "ترسل بيانات الترشيح والتنبيهات بشكل مشفر لمتابعة الحالة عن بعد.": "Sends filtration and alert data, encrypted, for remote monitoring.",
      "الفائدة: متابعة دقيقة ومستمرة دون تعقيد إضافي.": "Benefit: precise, continuous follow-up without added complexity.",
      "مؤشرات الكلية والحالة الحيوية": "Kidney indicators & vital status",
      "⚠️ محاكاة خلل في التدفق أو الضغط": "⚠️ Simulate a flow or pressure fault",
      "معدل التدفق والترشيح": "Flow & filtration rate",
      "جريان وترشيح منتظم": "Regular flow & filtration",
      "انخفاض في معدل الجريان - تنبيه": "Low flow rate - alert",
      "كفاءة الغشاء والطاقة": "Membrane & power efficiency",
      "الأغشية والبطارية بحالة جيدة": "Membranes & battery in good shape",
      "تحقق من كفاءة الغشاء أو المسار": "Check membrane efficiency or path",
      "استقرار الضغط والاتصال": "Pressure & connection stability",
      "الضغط والاتصال مستقران": "Pressure & connection stable",
      "ارتفاع / اضطراب في ضغط المسار": "High / disturbed path pressure",
      "النظام الغذائي والتمارين لمرضى الكلية الصناعية": "Diet & exercise for artificial kidney patients",
      "الالتزام بكمية السوائل المحددة بدقة من الطبيب المعالج.": "Stick precisely to the fluid amount set by your doctor.",
      "تقليل الصوديوم والأطعمة المصنعة والمخللات لتجنب احتباس السوائل.": "Cut down sodium, processed foods and pickles to avoid fluid retention.",
      "موازنة البوتاسيوم والفسفور حسب نتائج التحاليل الدورية.": "Balance potassium and phosphorus based on periodic lab results.",
      "اختيار بروتين مناسب وموزون دون إفراط وفق إرشادات الطبيب.": "Choose suitable, measured protein without excess, per your doctor's advice.",
      "مشي خفيف ومنتظم": "Light, regular walking",
      "20 - 30 دقيقة حسب التحمل وتوصية الطبيب.": "20-30 minutes as tolerated and as your doctor recommends.",
      "تمارين إطالة وتنفس هادئ": "Stretching & calm-breathing exercises",
      "لدعم الدورة الدموية وتقليل الإجهاد العام.": "To support circulation and reduce general strain.",
      "تجنب أي ضغط أو صدمات على موضع الجهاز والالتزام بمواعيد الفحوصات والتحاليل.": "Avoid any pressure or impact on the device site and keep scan and lab appointments.",
      "حزمة الأغشية المرشحة: تفصل الفضلات والماء الزائد عبر مسام دقيقة": "Filter membrane bundle: separates waste and excess water through fine pores",
      "مضخة الجريان: تحافظ على سرعة تدفق منتظمة عبر وحدة الترشيح": "Flow pump: keeps a steady flow speed through the filtration unit",
      "مسار الدخول والترشيح: يوجّه سائل التغذية وخروج السائل المرشح": "Inlet & filtration path: directs incoming fluid and the outgoing filtrate",
      "حساس الضغط والتدفق: يراقب ضغط المسار ومعدل الترشيح لحظياً": "Pressure & flow sensor: monitors path pressure and filtration rate in real time",
      "جدار الكبسولة والاتصال: يحمي المكونات ويبث المؤشرات مشفرة": "Capsule wall & link: protects the components and broadcasts indicators encrypted"
    }
  };

  var PATTERNS = [
    [/^◀ الجزء التالي \((\d+)\/(\d+)\)$/, function (m) { return "◀ Next part (" + m[1] + "/" + m[2] + ")"; }],
    [/^(.+?)\s*\((\d+)\/(\d+)\)$/, function (m, dict) {
      var inner = dict[m[1]];
      return inner ? inner + " (" + m[2] + "/" + m[3] + ")" : null;
    }]
  ];

  var page = (location.pathname.split("/").pop() || "").replace(/\.html?$/i, "");
  var dict = Object.assign({}, COMMON, PAGES[page] || {});
  var AR = "ar", EN = "en";
  var lang = localStorage.getItem("sc_lang") === EN ? EN : AR;

  var translatedNodes = []; // text nodes with __scAr originals
  var translatedAttrs = []; // {el, attr, orig}

  function stripDia(s) { return s.replace(/[\u064B-\u0652\u0670\u0640]/g, ""); }
  var dictN = {};
  Object.keys(dict).forEach(function (k) { dictN[stripDia(k)] = dict[k]; });
  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  function translateText(raw) {
    var m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = norm(m[2]);
    if (!core) return null;
    var hit = dict[core] || dictN[stripDia(core)];
    if (hit) return m[1] + hit + m[3];
    for (var i = 0; i < PATTERNS.length; i++) {
      var mm = core.match(PATTERNS[i][0]);
      if (mm) {
        var out = PATTERNS[i][1](mm, dict);
        if (out) return m[1] + out + m[3];
      }
    }
    return null;
  }

  function translateNode(node) {
    var t = translateText(node.nodeValue);
    if (t === null || t === node.nodeValue) return;
    if (node.__scAr === undefined) { node.__scAr = node.nodeValue; translatedNodes.push(node); }
    else if (translateText(node.__scAr) === null) { node.__scAr = node.nodeValue; }
    node.nodeValue = t;
  }

  function translateElAttrs(el) {
    if (!el.getAttribute) return;
    ["placeholder", "aria-label", "title", "value"].forEach(function (attr) {
      var v = el.getAttribute(attr);
      if (!v) return;
      var t = translateText(v);
      if (t === null) return;
      translatedAttrs.push({ el: el, attr: attr, orig: v });
      el.setAttribute(attr, t.trim() === t ? t : t);
    });
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };

  function walkText(root, fn) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        while (p) { if (SKIP[p.tagName]) return NodeFilter.FILTER_REJECT; p = p.parentElement; }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(fn);
  }

  function applyEnglish(root) {
    walkText(root || document.body, translateNode);
    (root || document).querySelectorAll("[placeholder],[aria-label],[title]").forEach(translateElAttrs);
    var tt = translateText(document.title);
    if (tt !== null) { if (!document.__scTitleAr) document.__scTitleAr = document.title; document.title = tt; }
  }

  function restoreArabic() {
    translatedNodes.forEach(function (n) { if (n.__scAr !== undefined) { n.nodeValue = n.__scAr; delete n.__scAr; } });
    translatedNodes = [];
    translatedAttrs.forEach(function (r) { r.el.setAttribute(r.attr, r.orig); });
    translatedAttrs = [];
    if (document.__scTitleAr) { document.title = document.__scTitleAr; document.__scTitleAr = null; }
  }

  var observer = new MutationObserver(function (muts) {
    if (lang !== EN) return;
    muts.forEach(function (mu) {
      if (mu.type === "characterData") { translateNode(mu.target); return; }
      mu.addedNodes.forEach(function (n) {
        if (n.nodeType === Node.TEXT_NODE) translateNode(n);
        else if (n.nodeType === Node.ELEMENT_NODE) { walkText(n, translateNode); translateElAttrs(n); n.querySelectorAll("[placeholder],[aria-label],[title]").forEach(translateElAttrs); }
      });
    });
  });

  /* ---------- read-aloud ---------- */
  var speaking = false, utterQueue = [], readBtn = null, langBtn = null;

  function isVisible(el) {
    if (!el || el.nodeType !== 1) return true;
    if (el.closest("[hidden]")) return false;
    var cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden";
  }

  function collectText() {
    var root = document.querySelector("main") || document.body;
    var parts = [];
    walkText(root, function (n) {
      if (!isVisible(n.parentElement)) return;
      var t = norm(n.nodeValue);
      if (t) parts.push(t);
    });
    return parts.join(". ").replace(/\.+/g, ". ").replace(/([.؟?!]) \./g, "$1 ");
  }

  function chunkText(text, max) {
    var out = [], s = text;
    while (s.length > max) {
      var cut = Math.max(s.lastIndexOf(". ", max), s.lastIndexOf("، ", max), s.lastIndexOf(", ", max));
      if (cut < 40) cut = max;
      out.push(s.slice(0, cut + 1).trim());
      s = s.slice(cut + 1).trim();
    }
    if (s) out.push(s);
    return out;
  }

  function pickVoice(l) {
    var vs = speechSynthesis.getVoices();
    var pref = l === AR ? ["ar-EG", "ar-SA", "ar"] : ["en-US", "en-GB", "en"];
    for (var i = 0; i < pref.length; i++) {
      var v = vs.find(function (x) { return x.lang.replace("_", "-").toLowerCase().indexOf(pref[i].toLowerCase()) === 0; });
      if (v) return v;
    }
    return null;
  }

  function setReadBtn() {
    if (!readBtn) return;
    if (speaking) { readBtn.textContent = lang === AR ? "⏹ إيقاف" : "⏹ Stop"; readBtn.classList.add("sc-reading"); }
    else { readBtn.textContent = lang === AR ? "🔊 استماع" : "🔊 Listen"; readBtn.classList.remove("sc-reading"); }
  }

  function stopReading() {
    speaking = false;
    try { speechSynthesis.cancel(); } catch (e) {}
    setReadBtn();
  }

  function startReading() {
    if (!("speechSynthesis" in window)) return;
    stopReading();
    var text = collectText();
    if (!text) return;
    speaking = true; setReadBtn();
    var voice = pickVoice(lang);
    var chunks = chunkText(text, 180);
    var i = 0;
    function next() {
      if (!speaking || i >= chunks.length) { speaking = false; setReadBtn(); return; }
      var u = new SpeechSynthesisUtterance(chunks[i++]);
      u.lang = lang === AR ? "ar-EG" : "en-US";
      if (voice) u.voice = voice;
      u.rate = 1;
      u.onend = next;
      u.onerror = function () { speaking = false; setReadBtn(); };
      speechSynthesis.speak(u);
    }
    next();
  }

  /* ---------- controls ---------- */
  function setLangBtn() {
    if (langBtn) langBtn.textContent = lang === AR ? "🌐 EN" : "🌐 عربي";
  }

  function applyDir() {
    document.documentElement.lang = lang === AR ? "ar" : "en";
    document.documentElement.dir = lang === AR ? "rtl" : "ltr";
  }

  function toggleLang() {
    stopReading();
    if (lang === AR) { lang = EN; localStorage.setItem("sc_lang", EN); applyDir(); applyEnglish(); }
    else { lang = AR; localStorage.setItem("sc_lang", AR); applyDir(); restoreArabic(); }
    setLangBtn(); setReadBtn(); setPrintBtn(); scLiveRefresh();
  }

  /* ---------- print / PDF ---------- */
  var printBtn = null;
  var DEVICES = {
    "2": ["منظم ضربات القلب (Pacemaker)", "Pacemaker"],
    "21": ["مضخة الأنسولين المزروعة (Implantable Insulin Pump)", "Implantable Insulin Pump"],
    "22": ["الكلية المزروعة / الصناعية (Artificial Kidney)", "Implanted / Artificial Kidney"]
  };
  var SC_DEV = {
    devPacemaker: "2", devInsulin: "21", devKidney: "22"
  };

  function setPrintBtn() {
    if (printBtn) printBtn.textContent = lang === AR ? "🖨 طباعة / PDF" : "🖨 Print / PDF";
  }

  function buildPrintHead() {
    var old = document.getElementById("sc-print-head");
    if (old) old.parentNode.removeChild(old);
    var isAr = lang === AR;
    var name = localStorage.getItem("sc_name") || "";
    var enc = localStorage.getItem("sc_enc") || "";
    var phone = localStorage.getItem("sc_phone") || "";
    var key = DEVICES[page] ? page : SC_DEV[localStorage.getItem("sc_dev")] || "";
    var dev = key ? DEVICES[key][isAr ? 0 : 1] : "";
    var d = new Date();
    var date;
    try { date = d.toLocaleDateString(isAr ? "ar-EG" : "en-GB", { year: "numeric", month: "long", day: "numeric" }); }
    catch (e) { date = d.toDateString(); }
    var rows = [
      [isAr ? "المريض" : "Patient", name || "-"],
      [isAr ? "الجهاز" : "Device", dev || "-"],
      [isAr ? "رقم التشفير" : "Encryption ID", enc || "-"],
      [isAr ? "الموبايل" : "Mobile", phone || "-"],
      [isAr ? "تاريخ الطباعة" : "Date", date]
    ];
    var box = document.createElement("div");
    box.id = "sc-print-head";
    var h = document.createElement("h1");
    h.textContent = isAr ? "الرعاية الذكية - تقرير الجهاز" : "Smart Care - Device Report";
    box.appendChild(h);
    var tbl = document.createElement("table");
    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      var th = document.createElement("th"); th.textContent = r[0];
      var td = document.createElement("td"); td.textContent = r[1];
      tr.appendChild(th); tr.appendChild(td); tbl.appendChild(tr);
    });
    box.appendChild(tbl);
    var main = document.querySelector("main");
    if (main && main.parentNode) main.parentNode.insertBefore(box, main);
  }

  function doPrint() {
    stopReading();
    buildPrintHead();
    window.print();
  }
  window.addEventListener("beforeprint", buildPrintHead);

  function injectPrintStyle() {
    var st = document.createElement("style");
    st.textContent =
      "#sc-print-head{display:none;}" +
      "@media print{" +
      "@page{size:A4;margin:14mm;}" +
      "html,body{background:#fff !important;background-image:none !important;color:#000 !important;font-size:11pt;line-height:1.5 !important;min-height:0 !important;display:block !important;}" +
      "body *{color:#000 !important;-webkit-text-fill-color:#000 !important;background-clip:border-box !important;-webkit-background-clip:border-box !important;text-shadow:none !important;box-shadow:none !important;animation:none !important;transition:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;}" +
      "header.topbar,.sc-chart-box,.sc-alert,footer,.viewer,.scene,canvas,svg,.vhint,.btn-edit,.btn-fault,.btn-ghost,.patient-bar,.device-lab,.lifestyle-card,button,input,.state-input,.sc-lang-btn,.sc-read-btn,.sc-print-btn,.mode-toggle-btn,.nav-links,.hero-banner,.login-container,#entrySection{display:none !important;}" +
      "#sc-print-head{display:block !important;margin:0 0 8mm;padding-bottom:4mm;border-bottom:2px solid #000;}" +
      "#sc-print-head h1{font-size:18pt;margin:0 0 4mm;font-weight:800;}" +
      "#sc-print-head table{border-collapse:collapse;width:100%;}" +
      "#sc-print-head th,#sc-print-head td{border:1px solid #888;padding:2mm 3mm;text-align:start;font-size:10.5pt;}" +
      "#sc-print-head th{width:32%;background:#eee !important;font-weight:700;}" +
      "main,.container{width:100% !important;max-width:none !important;margin:0 !important;padding:0 !important;}" +
      "html body:not(#sca):not(#scb):not(#scc) :is(.device-overview-card,.vitals-card,.card,.info-box,.vital-box,.spec-pill){background:#fff !important;background-image:none !important;border:1px solid #888 !important;border-radius:3mm !important;padding:4mm !important;margin:0 0 5mm !important;backdrop-filter:none !important;}" +
      ".overview-grid{display:block !important;}" +
      "html body:not(#sca):not(#scb):not(#scc) .info-box{border:0 !important;padding:0 !important;}" +
      ".specs-row,.vitals-grid{display:grid !important;grid-template-columns:repeat(2,1fr) !important;gap:3mm !important;}" +
      ".vitals-grid{grid-template-columns:repeat(3,1fr) !important;}" +
      "html body:not(#sca):not(#scb):not(#scc) .spec-pill,.vital-box{break-inside:avoid;margin:0 !important;}" +
      ".vital-val{font-size:16pt !important;font-weight:800 !important;}" +
      ".overview-top h2,.vitals-header h3,h2,h3{font-size:13pt !important;margin:0 0 3mm !important;}" +
      "html body:not(#sca):not(#scb):not(#scc) .vital-box.sc-warn{border:2px solid #b91c1c !important;background:#fff !important;box-shadow:none !important;}" +
      "a{text-decoration:none !important;}" +
      "}";
    document.head.appendChild(st);
  }

  /* ---------- live chart + out-of-range alert (pages 2 / 21 / 22) ---------- */
  var LIVE = {
    "2":  { ar: "النبض", en: "Pulse", unit: "BPM", lo: 60, hi: 100, dec: 0,
            sAr: "استقرار الإشارة", sEn: "Signal stability" },
    "21": { ar: "سكر الدم", en: "Blood glucose", unit: "mg/dL", lo: 70, hi: 140, dec: 0,
            sAr: "استقرار الضخ والاتصال", sEn: "Pump & link stability" },
    "22": { ar: "معدل الترشيح", en: "Filtration flow", unit: "mL/min", lo: 90, hi: 120, dec: 0,
            sAr: "استقرار الضغط والاتصال", sEn: "Pressure & link stability" }
  };
  var scLive = null;

  function scLiveRefresh() { if (scLive) scLive.refresh(); }

  function initLive() {
    var pid = (location.pathname.split("/").pop() || "").replace(/\.html?$/i, "");
    var cfg = LIVE[pid];
    var grid = document.querySelector(".vitals-grid");
    var fault = document.getElementById("faultToggle");
    if (!cfg || !grid || !fault) return;
    var pSafe = grid.querySelector(".val-primary-safe"), pFault = grid.querySelector(".val-primary-fault");
    var sSafe = grid.querySelector(".val-sig-safe"), sFault = grid.querySelector(".val-sig-fault");
    if (!pSafe || !pFault) return;
    var num = function (el) { return parseFloat((el.textContent || "").replace(/[^\d.]/g, "")) || 0; };
    var nom = { p: [num(pSafe), num(pFault)], s: sSafe && sFault ? [num(sSafe), num(sFault)] : null };
    var pBox = pSafe.closest(".vital-box"), sBox = sSafe ? sSafe.closest(".vital-box") : null;
    var SIG_MIN = 90;
    var cur = { p: nom.p[0], s: nom.s ? nom.s[0] : 0 };
    var hist = [], MAX = 60;
    var muted = localStorage.getItem("sc_mute") === "1";
    var actx = null, dismissed = false, wasOut = false, lastKey = "";

    var css = document.createElement("style");
    css.textContent =
      ".sc-chart-box{margin-top:14px;padding:14px 16px;border-radius:16px;border:1px solid var(--border,#D6E4EE);background:var(--bg-subtle,#EAF2F8);}" +
      ".sc-chart-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;font-weight:800;font-size:.9rem;}" +
      ".sc-chart-head .sc-live-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;margin-inline-end:6px;animation:scpulse 1.4s infinite;}" +
      "@keyframes scpulse{50%{opacity:.25}}" +
      ".sc-chart-box canvas{display:block;width:100%;height:150px;direction:ltr;}" +
      ".sc-mini-btn{font-family:inherit;font-weight:700;font-size:.8rem;cursor:pointer;border-radius:999px;padding:4px 12px;border:1px solid var(--border,#D6E4EE);background:transparent;color:inherit;}" +
      ".sc-mini-btn:hover{background:rgba(255,255,255,.12);}" +
      ".vital-box.sc-warn small{color:inherit !important;opacity:.95;}" +
      ".vital-box.sc-warn{border-color:#DC2626 !important;background:rgba(220,38,38,.14) !important;box-shadow:0 0 0 2px rgba(220,38,38,.45) !important;animation:scwarn 1s infinite alternate;}" +
      "@keyframes scwarn{to{box-shadow:0 0 0 5px rgba(220,38,38,.15);}}" +
      ".sc-alert{position:fixed;top:78px;inset-inline:0;margin-inline:auto;width:min(620px,94vw);z-index:9999;display:none;align-items:center;gap:12px;padding:12px 16px;border-radius:14px;background:#7f1d1d;color:#fff;border:2px solid #fca5a5;box-shadow:0 10px 30px rgba(0,0,0,.45);font-weight:800;}" +
      ".sc-alert.show{display:flex;}" +
      ".sc-alert .sc-alert-msg{flex:1;line-height:1.5;}" +
      ".sc-alert .sc-mini-btn{color:#fff;border-color:rgba(255,255,255,.55);}";
    document.head.appendChild(css);

    var box = document.createElement("div");
    box.className = "sc-chart-box";
    box.innerHTML = '<div class="sc-chart-head"><span><span class="sc-live-dot"></span><span class="sc-chart-title"></span></span>' +
      '<button type="button" class="sc-mini-btn sc-mute-btn"></button></div><canvas></canvas>';
    grid.parentNode.insertBefore(box, grid.nextSibling);
    var cv = box.querySelector("canvas"), titleEl = box.querySelector(".sc-chart-title"), muteBtn = box.querySelector(".sc-mute-btn");

    var banner = document.createElement("div");
    banner.className = "sc-alert";
    banner.setAttribute("role", "alert");
    banner.innerHTML = '<span aria-hidden="true">🚨</span><span class="sc-alert-msg"></span>' +
      '<button type="button" class="sc-mini-btn sc-alert-mute"></button><button type="button" class="sc-mini-btn sc-alert-x"></button>';
    document.body.appendChild(banner);
    var msgEl = banner.querySelector(".sc-alert-msg"), bMute = banner.querySelector(".sc-alert-mute"), bX = banner.querySelector(".sc-alert-x");

    function T(ar, en) { return lang === EN ? en : ar; }
    function fmt(v, d, unit) { return v.toFixed(d) + (unit ? " " + unit : ""); }

    function labels() {
      titleEl.textContent = T(cfg.ar + " عبر الزمن (مباشر)", cfg.en + " over time (live)");
      muteBtn.textContent = muted ? T("🔇 الصوت مكتوم", "🔇 Muted") : T("🔊 صوت التنبيه", "🔊 Alert sound");
      bMute.textContent = muted ? "🔇" : "🔊";
      bMute.title = muteBtn.title = T("كتم / تشغيل صوت التنبيه", "Mute / unmute alert sound");
      bX.textContent = "✕";
      bX.title = bX.getAttribute("aria-label") || "";
      bX.setAttribute("aria-label", T("إخفاء التنبيه", "Dismiss alert"));
      bX.title = T("إخفاء التنبيه", "Dismiss alert");
    }

    function issues() {
      var out = [];
      if (cur.p < cfg.lo) out.push({ ar: cfg.ar + " أقل من الطبيعي (" + fmt(cur.p, cfg.dec, cfg.unit) + " - الطبيعي " + cfg.lo + "-" + cfg.hi + ")", en: cfg.en + " below normal (" + fmt(cur.p, cfg.dec, cfg.unit) + ", normal " + cfg.lo + "-" + cfg.hi + ")" });
      else if (cur.p > cfg.hi) out.push({ ar: cfg.ar + " أعلى من الطبيعي (" + fmt(cur.p, cfg.dec, cfg.unit) + " - الطبيعي " + cfg.lo + "-" + cfg.hi + ")", en: cfg.en + " above normal (" + fmt(cur.p, cfg.dec, cfg.unit) + ", normal " + cfg.lo + "-" + cfg.hi + ")" });
      if (nom.s && cur.s < SIG_MIN) out.push({ ar: cfg.sAr + " أقل من الطبيعي (" + cur.s.toFixed(1) + "% - الحد الأدنى " + SIG_MIN + "%)", en: cfg.sEn + " below normal (" + cur.s.toFixed(1) + "%, minimum " + SIG_MIN + "%)" });
      return out;
    }

    function beep() {
      if (muted || !actx || actx.state !== "running") return;
      try {
        [0, 0.28].forEach(function (d) {
          var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + d;
          o.type = "square"; o.frequency.value = 880;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
          o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.22);
        });
      } catch (e) {}
    }
    function gesture() {
      if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } }
      if (actx.state === "suspended") actx.resume();
    }
    ["pointerdown", "keydown", "touchstart", "change"].forEach(function (ev) { document.addEventListener(ev, gesture, true); });

    function setMuted(m) { muted = m; localStorage.setItem("sc_mute", m ? "1" : "0"); labels(); }
    muteBtn.addEventListener("click", function () { setMuted(!muted); });
    bMute.addEventListener("click", function () { setMuted(!muted); });
    bX.addEventListener("click", function () { dismissed = true; banner.classList.remove("show"); });

    function placeBanner() {
      var tb = document.querySelector("header.topbar, .topbar");
      var r = tb ? tb.getBoundingClientRect() : null;
      banner.style.top = Math.max(0, r ? r.bottom : 0) + 10 + "px";
    }
    window.addEventListener("resize", placeBanner);
    window.addEventListener("scroll", placeBanner, { passive: true });

    function evaluate() {
      var list = issues();
      var out = list.length > 0;
      pBox.classList.toggle("sc-warn", cur.p < cfg.lo || cur.p > cfg.hi);
      if (sBox) sBox.classList.toggle("sc-warn", !!nom.s && cur.s < SIG_MIN);
      if (out) {
        msgEl.textContent = T("تنبيه: ", "Alert: ") + list.map(function (i) { return lang === EN ? i.en : i.ar; }).join(lang === EN ? " | " : " | ");
        if (!wasOut) { dismissed = false; beep(); }
        banner.classList.toggle("show", !dismissed); placeBanner();
      } else {
        banner.classList.remove("show"); dismissed = false;
      }
      wasOut = out;
    }

    function draw() {
      var dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) return;
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      var c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
      var cs = getComputedStyle(document.body);
      var txt = cs.color || "#fff", pri = (cs.getPropertyValue("--primary") || "").trim() || "#4cc3ff", dan = "#ef4444";
      var vals = hist.map(function (x) { return x.v; });
      var mn = Math.min(cfg.lo, Math.min.apply(null, vals)), mx = Math.max(cfg.hi, Math.max.apply(null, vals));
      var pad = (mx - mn) * 0.12; mn -= pad; mx += pad;
      var L = 38, R = 8, Tp = 8, B = 16, pw = w - L - R, ph = h - Tp - B;
      var Y = function (v) { return Tp + ph - (v - mn) / (mx - mn) * ph; };
      c.font = "11px sans-serif"; c.textBaseline = "middle"; c.textAlign = "right";
      c.fillStyle = "rgba(34,197,94,.14)"; c.fillRect(L, Y(cfg.hi), pw, Y(cfg.lo) - Y(cfg.hi));
      c.strokeStyle = "rgba(128,128,128,.45)"; c.setLineDash([4, 4]); c.lineWidth = 1;
      [cfg.lo, cfg.hi].forEach(function (v) { c.beginPath(); c.moveTo(L, Y(v)); c.lineTo(L + pw, Y(v)); c.stroke(); c.fillStyle = txt; c.fillText(String(v), L - 5, Y(v)); });
      c.setLineDash([]);
      if (hist.length < 2) return;
      var X = function (i) { return L + (MAX - hist.length + i) / (MAX - 1) * pw; };
      c.lineWidth = 2.2; c.lineJoin = "round";
      for (var i = 1; i < hist.length; i++) {
        var bad = hist[i].v < cfg.lo || hist[i].v > cfg.hi;
        c.strokeStyle = bad ? dan : pri;
        c.beginPath(); c.moveTo(X(i - 1), Y(hist[i - 1].v)); c.lineTo(X(i), Y(hist[i].v)); c.stroke();
      }
      var last = hist[hist.length - 1], lb = last.v < cfg.lo || last.v > cfg.hi;
      c.fillStyle = lb ? dan : pri; c.beginPath(); c.arc(X(hist.length - 1), Y(last.v), 4, 0, 7); c.fill();
    }

    function writeCards() {
      var ptxt = fmt(cur.p, cfg.dec, cfg.unit);
      pSafe.textContent = ptxt; pFault.textContent = ptxt;
      if (nom.s) { var st = cur.s.toFixed(1) + "%"; sSafe.textContent = st; sFault.textContent = st; }
    }

    function tick() {
      var f = fault.checked, k = 0.6;
      var tp = nom.p[f ? 1 : 0], jp = (cfg.hi - cfg.lo) * 0.02;
      cur.p += (tp - cur.p) * k + (Math.random() - 0.5) * 2 * jp * (Math.abs(tp - cur.p) < 1 ? 1 : 0.3);
      if (nom.s) {
        var ts = nom.s[f ? 1 : 0];
        cur.s += (ts - cur.s) * k + (Math.random() - 0.5) * 0.3;
        cur.s = Math.min(100, cur.s);
      }
      hist.push({ v: cur.p }); if (hist.length > MAX) hist.shift();
      writeCards(); evaluate(); draw();
    }

    function refresh() { labels(); evaluate(); draw(); }
    scLive = { refresh: refresh, tick: tick };

    cur.p = nom.p[fault.checked ? 1 : 0]; if (nom.s) cur.s = nom.s[fault.checked ? 1 : 0];
    for (var n = 0; n < 12; n++) { tick(); }
    dismissed = false; labels();
    fault.addEventListener("change", function () { gesture(); tick(); });
    setInterval(tick, 1000);
    window.addEventListener("resize", draw);
    document.addEventListener("change", function () { setTimeout(draw, 60); });
    window.__scLive = scLive;
  }

  function injectControls() {
    var themeLabel = document.querySelector(".topbar .mode-toggle-btn, header .mode-toggle-btn, label.mode-toggle-btn");
    if (!themeLabel || !themeLabel.parentNode) return;
    var style = document.createElement("style");
    style.textContent = ".sc-lang-btn,.sc-read-btn{font-family:inherit;}" +
      ".sc-reading{border-color:#F59E0B !important;color:#F59E0B !important;}";
    document.head.appendChild(style);

    langBtn = document.createElement("button");
    langBtn.type = "button";
    langBtn.className = "mode-toggle-btn sc-lang-btn";
    langBtn.setAttribute("aria-label", "Language / اللغة");
    langBtn.addEventListener("click", toggleLang);

    readBtn = document.createElement("button");
    readBtn.type = "button";
    readBtn.className = "mode-toggle-btn sc-read-btn";
    readBtn.setAttribute("aria-label", "Read aloud / قراءة صوتية");
    readBtn.addEventListener("click", function () { speaking ? stopReading() : startReading(); });

    printBtn = document.createElement("button");
    printBtn.type = "button";
    printBtn.className = "mode-toggle-btn sc-print-btn";
    printBtn.setAttribute("aria-label", "Print / PDF / طباعة");
    printBtn.addEventListener("click", doPrint);

    themeLabel.parentNode.insertBefore(printBtn, themeLabel.nextSibling);
    themeLabel.parentNode.insertBefore(readBtn, printBtn);
    themeLabel.parentNode.insertBefore(langBtn, readBtn);
    injectPrintStyle();
    setLangBtn(); setReadBtn(); setPrintBtn();
  }

  window.addEventListener("beforeunload", function () { try { speechSynthesis.cancel(); } catch (e) {} });
  if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = function () {};

  injectControls();
  initLive();
  observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  if (lang === EN) { applyDir(); applyEnglish(); setLangBtn(); setReadBtn(); setPrintBtn(); scLiveRefresh(); }
})();

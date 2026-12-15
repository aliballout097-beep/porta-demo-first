/* PORTA demo catalogue · prices are on request, contact details are placeholders */
window.PORTA = {
  wa: '96100000000',           // placeholder WhatsApp number, replace before launch
  phoneLabel: '+961 00 000 000',
  finishes: {
    walnut: {en: 'Walnut', ar: 'جوز'},
    smoked: {en: 'Smoked oak', ar: 'سنديان مدخّن'},
    honey:  {en: 'Honey teak', ar: 'تيك عسلي'}
  },
  frames: {
    anthracite: {en: 'Anthracite', ar: 'أنثراسيت'},
    black:      {en: 'Matte black', ar: 'أسود مطفي'},
    bronze:     {en: 'Bronze', ar: 'برونزي'}
  },
  styles: {
    modern:  {en: 'Modern', ar: 'عصري'},
    twotone: {en: 'Two-tone', ar: 'لونين'},
    slatted: {en: 'Slatted', ar: 'شرائح'}
  },
  types: {
    single: {en: 'Single leaf', ar: 'درفة واحدة'},
    double: {en: 'Double leaf', ar: 'درفتين'}
  },
  locks: {
    standard: {en: 'Multi-point lock', ar: 'قفل متعدد النقاط'},
    smart:    {en: 'Smart lock ready', ar: 'جاهز للقفل الذكي'}
  },
  products: [
    {
      id: 'linea', no: '01', type: 'single', style: 'modern', finishes: ['walnut','smoked','honey'], badge: 'best',
      size: {en: '90 × 205 cm', ar: '٩٠ × ٢٠٥ سم'},
      tag: {en: 'Warm walnut with three anthracite lines', ar: 'جوز دافئ مع ثلاث خطوط أنثراسيت'},
      desc: {en: 'A calm, wide walnut face crossed by three deep anthracite grooves and a full-height steel pull. Linea is the easy choice for an entrance that should feel warm and quietly modern', ar: 'واجهة جوز عريضة وهادئة تقطعها ثلاث خطوط أنثراسيت عميقة ومقبض ستانلس بطول الباب. لينيا هو الخيار السهل لمدخل دافئ وعصري بهدوء'}
    },
    {
      id: 'stratos', no: '02', type: 'single', style: 'twotone', finishes: ['walnut','smoked','honey'], badge: 'new',
      size: {en: '90 × 205 cm', ar: '٩٠ × ٢٠٥ سم'},
      tag: {en: 'Anthracite frame panel with vertical wood slats', ar: 'لوح أنثراسيت مع شرائح خشب عمودية'},
      desc: {en: 'Stratos pairs a dark anthracite band with a slatted wood crown and two solid wood blocks. It reads architectural from the stairwell and premium up close', ar: 'ستراتوس يجمع شريط أنثراسيت داكن مع تاج من شرائح الخشب وكتلتين خشب. شكله معماري من الدرج وفخم من قريب'}
    },
    {
      id: 'vertex', no: '03', type: 'single', style: 'twotone', finishes: ['walnut','smoked','honey'],
      size: {en: '90 × 205 cm', ar: '٩٠ × ٢٠٥ سم'},
      tag: {en: 'Bold zigzag in wood and anthracite', ar: 'زيكزاك جريء بين الخشب والأنثراسيت'},
      desc: {en: 'A sharp zigzag splits the leaf into wood and anthracite. Vertex is for owners who want the door to be the first statement of the home', ar: 'خط زيكزاك حاد يقسم الباب بين الخشب والأنثراسيت. فيرتكس لمن يريد أن يكون الباب أول تصريح عن البيت'}
    },
    {
      id: 'grande', no: '04', type: 'double', style: 'modern', finishes: ['walnut'], badge: 'wide',
      size: {en: '120 × 210 cm', ar: '١٢٠ × ٢١٠ سم'},
      tag: {en: 'Double leaf with deep horizontal grooves', ar: 'درفتين مع خطوط أفقية عميقة'},
      desc: {en: 'Grande opens wide for villas, duplex entrances and larger apartment doors. A main leaf and a side leaf share the same dark walnut grooves and a long steel pull', ar: 'غراندي يفتح على عرض أكبر للفلل ومداخل الدوبلكس والشقق الكبيرة. درفة رئيسية ودرفة جانبية بنفس خطوط الجوز الداكن ومقبض ستانلس طويل'}
    },
    {
      id: 'diagonal', no: '05', type: 'single', style: 'modern', finishes: ['walnut','smoked','honey'],
      size: {en: '90 × 205 cm', ar: '٩٠ × ٢٠٥ سم'},
      tag: {en: 'Diagonal grain with a black inlay', ar: 'عروق خشب مائلة مع خط أسود'},
      desc: {en: 'Diagonal grain meets a vertical black inlay and a wood-tone pull. Simple, warm and very hard to forget', ar: 'عروق خشب مائلة مع خط أسود عمودي ومقبض بلون الخشب. بسيط ودافئ وصعب يتنسى'}
    },
    {
      id: 'fluted', no: '06', type: 'single', style: 'slatted', finishes: ['walnut','smoked','honey'],
      size: {en: '90 × 205 cm', ar: '٩٠ × ٢٠٥ سم'},
      tag: {en: 'Fine fluted wood beside an anthracite band', ar: 'خشب مضلّع ناعم بجانب شريط أنثراسيت'},
      desc: {en: 'Fine fluted wood runs the full height beside a clean anthracite band. Fluted brings the slat look of the Porta mark to your entrance', ar: 'خشب مضلّع ناعم على كامل الطول بجانب شريط أنثراسيت نظيف. فلوتد يجيب شكل الشرائح تبع شعار بورتا لمدخلك'}
    }
  ],
  names: {linea:'Linea', stratos:'Stratos', vertex:'Vertex', grande:'Grande', diagonal:'Diagonal', fluted:'Fluted'},
  namesAr: {linea:'لينيا', stratos:'ستراتوس', vertex:'فيرتكس', grande:'غراندي', diagonal:'دياغونال', fluted:'فلوتد'},
  badges: {best:{en:'Best seller',ar:'الأكثر طلباً'}, new:{en:'New',ar:'جديد'}, wide:{en:'Double',ar:'درفتين'}},
  specs: [
    ['body',  {en:'Door body', ar:'جسم الباب'}, {en:'Galvanized steel sheet, front and back', ar:'صاج حديد مغلفن من الجهتين'}],
    ['leaf',  {en:'Leaf thickness', ar:'سماكة الدرفة'}, {en:'70 mm', ar:'٧٠ ملم'}],
    ['core',  {en:'Core', ar:'الحشوة'}, {en:'Rock-wool for thermal and sound insulation', ar:'صوف صخري لعزل الحرارة والصوت'}],
    ['lock',  {en:'Locking', ar:'نظام القفل'}, {en:'Multi-point central lock with anti-drill plate', ar:'قفل مركزي متعدد النقاط مع لوح ضد الثقب'}],
    ['cyl',   {en:'Cylinder', ar:'السلندر'}, {en:'Anti-snap security cylinder with 5 keys', ar:'سلندر أمان ضد الكسر مع ٥ مفاتيح'}],
    ['hinge', {en:'Hinges', ar:'المفصلات'}, {en:'Adjustable heavy-duty hinges with anti-lift pins', ar:'مفصلات قوية قابلة للضبط مع مسامير ضد الخلع'}],
    ['seal',  {en:'Seals', ar:'العوازل'}, {en:'Double rubber gaskets on the frame', ar:'جوان مطاط مزدوج على الحلق'}],
    ['skin',  {en:'Surface', ar:'الواجهة'}, {en:'Wood-effect laminate panel, easy to clean', ar:'لوح لاميناتو بشكل خشب، سهل التنظيف'}],
    ['origin',{en:'Origin', ar:'المنشأ'}, {en:'Made in Turkey', ar:'صناعة تركية'}]
  ],
  ui: {
    priceOnRequest: {en:'Price on request', ar:'السعر عند الطلب'},
    view: {en:'View door', ar:'شوف الباب'},
    addQuote: {en:'Add to quote', ar:'زيد عالطلب'},
    added: {en:'Added to your quote list', ar:'انضاف لقائمة طلبك'},
    open: {en:'Open list', ar:'افتح القائمة'},
    results: {en:'doors', ar:'أبواب'},
    result1: {en:'door', ar:'باب'},
    finish: {en:'Finish', ar:'اللون'},
    frame: {en:'Frame', ar:'الحلق'},
    opening: {en:'Opening', ar:'جهة الفتح'},
    left: {en:'Left hand', ar:'يسار'},
    right: {en:'Right hand', ar:'يمين'},
    size: {en:'Size', ar:'القياس'},
    custom: {en:'Custom size', ar:'قياس خاص'},
    lock: {en:'Lock', ar:'القفل'},
    qty: {en:'Qty', ar:'العدد'},
    remove: {en:'Remove', ar:'إزالة'},
    empty: {en:'Your quote list is empty', ar:'قائمة طلبك فاضية'},
    waHello: {en:'Hello Porta, I would like a quote for:', ar:'مرحبا بورتا، بدي عرض سعر لـ:'},
    waList: {en:'My quote list from the Porta website:', ar:'قائمة طلبي من موقع بورتا:'},
    waProduct: {en:'Hello Porta, I am interested in this door:', ar:'مرحبا بورتا، مهتم بهالباب:'},
    waMeasure: {en:'Hello Porta, I would like to book a free measuring visit', ar:'مرحبا بورتا، بدي احجز زيارة قياس مجانية'},
    waContact: {en:'Hello Porta, a message from your website', ar:'مرحبا بورتا، رسالة من موقعكم'},
    name: {en:'Name', ar:'الاسم'},
    phone: {en:'Phone', ar:'الهاتف'},
    area: {en:'Area', ar:'المنطقة'},
    building: {en:'Building', ar:'نوع المبنى'},
    day: {en:'Preferred day', ar:'اليوم المفضّل'},
    time: {en:'Time', ar:'الوقت'},
    doorsCount: {en:'Doors', ar:'عدد الأبواب'},
    notes: {en:'Notes', ar:'ملاحظات'},
    interest: {en:'Interested in', ar:'مهتم بـ'},
    message: {en:'Message', ar:'الرسالة'},
    sent: {en:'WhatsApp is opening with your details. If it does not open, call us on the number below', ar:'عم يفتح واتساب مع تفاصيلك. إذا ما فتح، اتصل فينا عالرقم تحت'},
    required: {en:'Required', ar:'مطلوب'},
    front: {en:'Door', ar:'الباب'},
    handle: {en:'Handle', ar:'المقبض'},
    lockd: {en:'Lock', ar:'القفل'},
    texture: {en:'Texture', ar:'الملمس'}
  }
};

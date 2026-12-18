window.DEMO_DATA = {
  city: "إسنا",
  categories: [
    ["سوبر ماركت", "cat-grocery.jpg"], ["مطاعم وكافيهات", "cat-restaurant.jpg"],
    ["صيدليات", "cat-pharmacy.jpg"], ["موبايلات وإلكترونيات", "cat-electronics.jpg"],
    ["ملابس وأحذية", "cat-fashion.jpg"], ["أثاث ومفروشات", "cat-furniture.jpg"],
    ["حلويات ومخابز", "cat-sweets.jpg"], ["أطباء وعيادات", "cat-doctors.jpg"]
  ],
  shops: [
    {id:1,name:"سوبر ماركت النور (تجريبي)",cat:"سوبر ماركت",img:"shop-supermarket.jpg",area:"وسط البلد",rating:"4.8",desc:"مواد غذائية ومنظفات واحتياجات يومية."},
    {id:2,name:"مطعم البيت (تجريبي)",cat:"مطاعم وكافيهات",img:"shop-restaurant.jpg",area:"الكورنيش",rating:"4.7",desc:"أكلات شرقية وبيتزا وتوصيل داخل المدينة."},
    {id:3,name:"صيدلية الشفا (تجريبي)",cat:"صيدليات",img:"shop-pharmacy.jpg",area:"شارع المحطة",rating:"4.9",desc:"أدوية ومستلزمات عناية وقياس ضغط."},
    {id:4,name:"إلكترونيات المدينة (تجريبي)",cat:"موبايلات وإلكترونيات",img:"shop-electronics.jpg",area:"السوق التجاري",rating:"4.6",desc:"موبايلات وإكسسوارات وصيانة سريعة."},
    {id:5,name:"أزياء ليالينا (تجريبي)",cat:"ملابس وأحذية",img:"shop-fashion.jpg",area:"شارع الجمهورية",rating:"4.5",desc:"ملابس رجالي وحريمي وأطفال."},
    {id:6,name:"أثاث دارنا (تجريبي)",cat:"أثاث ومفروشات",img:"shop-furniture.jpg",area:"المنطقة الصناعية",rating:"4.7",desc:"غرف نوم وأنتريهات ومفروشات."},
    {id:7,name:"حلويات الأصيل (تجريبي)",cat:"حلويات ومخابز",img:"shop-sweets.jpg",area:"وسط البلد",rating:"4.8",desc:"كنافة وبسبوسة وتورت للمناسبات."},
    {id:8,name:"جملة الخير (تجريبي)",cat:"جملة وتوزيع",img:"shop-wholesale.jpg",area:"طريق الأقصر",rating:"4.6",desc:"بيع بالجملة للمحلات الصغيرة."}
  ],
  products: [
    {name:"أرز مصري 5 كيلو (تجريبي)",shop:"سوبر ماركت النور",price:"185 جنيه",img:"product-rice.jpg"},
    {name:"زيت طعام 1 لتر (تجريبي)",shop:"سوبر ماركت النور",price:"72 جنيه",img:"product-oil.jpg"},
    {name:"بيتزا عائلية (تجريبي)",shop:"مطعم البيت",price:"240 جنيه",img:"product-pizza.jpg"},
    {name:"كنافة بالمكسرات (تجريبي)",shop:"حلويات الأصيل",price:"160 جنيه",img:"product-kunafa.jpg"},
    {name:"سماعات لاسلكية (تجريبي)",shop:"إلكترونيات المدينة",price:"650 جنيه",img:"product-earbuds.jpg"},
    {name:"ساعة ذكية (تجريبي)",shop:"إلكترونيات المدينة",price:"1,450 جنيه",img:"product-smartwatch.jpg"},
    {name:"قميص رجالي (تجريبي)",shop:"أزياء ليالينا",price:"420 جنيه",img:"product-shirt.jpg"},
    {name:"كنبة ثلاثية (تجريبي)",shop:"أثاث دارنا",price:"8,900 جنيه",img:"product-sofa.jpg"},
    {name:"سكر 1 كيلو (تجريبي)",shop:"جملة الخير",price:"38 جنيه",img:"product-sugar.jpg"},
    {name:"شاي فاخر (تجريبي)",shop:"سوبر ماركت النور",price:"95 جنيه",img:"product-tea.jpg"}
  ],
  offers: [
    {name:"خصم موسمي (تجريبي)",shop:"أزياء ليالينا",price:"خصم 25%",img:"ad-season-sale.jpg",desc:"على تشكيلة مختارة لفترة محدودة."},
    {name:"قسم جديد (تجريبي)",shop:"سوبر ماركت النور",price:"افتتاح",img:"ad-new-section.jpg",desc:"قسم جديد للمنتجات الطازجة."},
    {name:"توصيل سريع (تجريبي)",shop:"مطعم البيت",price:"توصيل مجاني",img:"ad-fast-delivery.jpg",desc:"للطلبات داخل نطاق المدينة."},
    {name:"عرض الكنافة (تجريبي)",shop:"حلويات الأصيل",price:"130 بدل 160 جنيه",img:"product-kunafa.jpg",desc:"عرض نهاية الأسبوع."}
  ],
  services: [
    {name:"توصيل طلبات (تجريبي)",shop:"مطعم البيت",price:"حسب المسافة",img:"service-delivery.jpg"},
    {name:"صيانة موبايلات (تجريبي)",shop:"إلكترونيات المدينة",price:"فحص مجاني",img:"service-phone-repair.jpg"},
    {name:"تورت مناسبات (تجريبي)",shop:"حلويات الأصيل",price:"بالطلب",img:"service-cake.jpg"},
    {name:"قياس ضغط وسكر (تجريبي)",shop:"صيدلية الشفا",price:"خدمة داخل الصيدلية",img:"service-blood-pressure.jpg"}
  ],
  doctors: [
    {name:"د. أحمد سامي (تجريبي)",spec:"باطنة",img:"doctor-internal.jpg",area:"وسط البلد"},
    {name:"د. مريم خالد (تجريبي)",spec:"أطفال",img:"doctor-pediatric.jpg",area:"شارع المحطة"},
    {name:"د. عمر حسن (تجريبي)",spec:"أسنان",img:"doctor-dentist.jpg",area:"الكورنيش"},
    {name:"د. سارة محمود (تجريبي)",spec:"جلدية",img:"doctor-dermatology.jpg",area:"السوق التجاري"}
  ],
  posts: [
    {name:"أم عمر (تجريبي)",time:"من ساعتين",text:"حد يعرف محل بيبيع أدوات مدرسية بأسعار كويسة قريب من وسط البلد؟",likes:18,comments:6},
    {name:"سوبر ماركت النور (تجريبي)",time:"من 5 ساعات",text:"وصلت منتجات طازجة جديدة النهارده، أهلًا بيكم في المحل.",likes:42,comments:11,badge:true},
    {name:"محمود علي (تجريبي)",time:"أمس",text:"تجربة كويسة مع صيانة الموبايل في السوق التجاري، شغل نضيف وسريع.",likes:27,comments:4}
  ],
  requests: [
    {title:"بدور على كرسي مكتب مستعمل (تجريبي)",cat:"أثاث ومفروشات",area:"وسط البلد"},
    {title:"محتاج سماعة موبايل أصلية (تجريبي)",cat:"موبايلات وإلكترونيات",area:"شارع المحطة"},
    {title:"بدور على تورتة عيد ميلاد (تجريبي)",cat:"حلويات ومخابز",area:"الكورنيش"}
  ]
};

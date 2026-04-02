import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        // Navigation & General
        home: "Home",
        about: "About us",
        services: "Services",
        blogNav: "Blog",
        contact: "Contact us",
        account: "Account",
        cart: "Cart",

        hero: {
          title: "Modern Interior",
          subtitle: "Design Studio",
          description: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit.",
          shopNow: "Shop Now",
          explore: "Explore"
        },
        products: [
          { id: 1, name: 'Nordic Chair', price: 50.00, desc: "Minimalist Scandinavian design for modern living." },
          { id: 2, name: 'Kruzo Aero Chair', price: 78.00, desc: "Ergonomic design with adjustable lumbar support." },
          { id: 3, name: 'Ergonomic Chair', price: 43.00, desc: "Designed for long hours and superior back support." },
          { id: 4, name: 'Another Nordic Chair', price: 55.00, desc: "Contemporary design with clean lines." },
          { id: 5, name: 'Luxury Sofa', price: 120.00, desc: "Opulent seating with plush cushions." },
          { id: 6, name: 'Modern Stool', price: 35.00, desc: "Sleek and functional stool for any space." }
        ],
        featured: {
          title: "Crafted with excellent material.",
          description: "Donec mattis porta eros, aliquet finibus risus interdum at.",
          explore: "Explore"
        },
        whyChooseUs: {
          title: "Why Choose Us",
          desc: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit.",
          shipping: "Fast & Free Shipping",
          easyShop: "Easy to Shop",
          support: "24/7 Support",
          returns: "Hassle Free Returns",
          featureDesc: "Donec mattis porta eros, aliquet finibus risus interdum at."
        },
        help: {
          title: "We help you make",
          subtitle: "Modern Interior Design",
          desc: "We believe that a home should be a reflection of those who live within its walls.",
          points: [
            "Open spaces & essential forms",
            "Natural wood & premium fabrics",
            "Functional environments",
            "Enhanced aesthetic flow"
          ],
          btn: "Learn More"
        },
        testimonials: [
          { id: 1, name: 'Maria Jones', job: 'CEO, Co-Founder, XYZ Inc.', desc: 'Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.' },
          { id: 2, name: 'John Doe', job: 'Interior Designer', desc: 'Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.' }
        ],
        blog: {
          title: "Recent Blog",
          viewAll: "View All Posts",
          posts: [
            { id: 1, title: "First Time Home Owner Ideas", author: "Kristin Watson", date: "Dec 19, 2021" },
            { id: 2, title: "How To Keep Your Furniture Clean", author: "Robert Fox", date: "Dec 15, 2021" },
            { id: 3, title: "Small Space Furniture Apartment Ideas", author: "Kristin Watson", date: "Dec 12, 2021" }
          ]
        },
        newsletter: {
          title: "Subscribe to Newsletter",
          placeholderEmail: "Enter email",
          placeholderName: "Enter name",
          btn: "Subscribe"
        },
        sections: {
          testimonialsTitle: "Testimonials",
          readMore: "Read more"
        },
        footer: {
          brandDesc: "Donec mattis porta eros, aliquet finibus risus interdum at. Nulla vivethe as it was for us to know what was to be done.",
          copyright: "All Rights Reserved.",
          links: {
            about: "About us",
            services: "Services",
            blog: "Blog",
            contact: "Contact us",
            support: "Support",
            knowledge: "Knowledge base",
            liveChat: "Live chat",
            jobs: "Jobs",
            ourTeam: "Our team",
            leadership: "Leadership",
            privacy: "Privacy Policy",
            terms: "Terms & Conditions"
          }
        }
      }
    },
    ar: {
      translation: {
        home: "الرئيسية",
        about: "من نحن",
        services: "خدماتنا",
        blogNav: "المدونة",
        contact: "تواصل معنا",
        account: "حسابي",
        cart: "السلة",

        hero: {
          title: "تصميم داخلي",
          subtitle: "مودرن ستوديو",
          description: "هناك حقيقة مثبتة منذ زمن طويل وهي أن المحتوى المقروء لصفحة ما سيلهي القارئ.",
          shopNow: "تسوق الآن",
          explore: "استكشف"
        },
        products: [
          { id: 1, name: 'كرسي نورديك', price: 50.00, desc: "تصميم اسكندنافي بسيط يتميز بدوران 360 درجة." },
          { id: 2, name: 'كرسي كروزو ايرو', price: 78.00, desc: "تصميم مريح مع دعم قطني قابل للتعديل لراحة مثالية." },
          { id: 3, name: 'كرسي مريح', price: 43.00, desc: "مصمم لفترات الجلوس الطويلة مع دعم فائق للظهر." },
          { id: 4, name: 'كرسي نورديك آخر', price: 55.00, desc: "تصميم معاصر بخطوط نظيفة ومواد فاخرة." },
          { id: 5, name: 'أريكة فاخرة', price: 120.00, desc: "خيار جلوس فخم مع وسائد فخمة ولمسات أنيقة." },
          { id: 6, name: 'مقعد حديث', price: 35.00, desc: "مقعد أنيق وعملي مثالي لأي مساحة حديثة." }
        ],
        featured: {
          title: "صُنعت بمواد ممتازة.",
          description: "هناك حقيقة مثبتة منذ زمن طويل وهي أن المحتوى المقروء.",
          explore: "استكشف"
        },
        whyChooseUs: {
          title: "لماذا تختارنا",
          desc: "هناك حقيقة مثبتة منذ زمن طويل وهي أن المحتوى المقروء لصفحة ما سيلهي القارئ.",
          shipping: "شحن سريع ومجاني",
          easyShop: "سهولة التسوق",
          support: "دعم 24/7",
          returns: "إرجاع سهل ومجاني",
          featureDesc: "هناك حقيقة مثبتة منذ زمن طويل وهي أن المحتوى المقروء لصفحة ما."
        },
        help: {
          title: "نساعدك في الحصول على",
          subtitle: "تصميم داخلي عصري",
          desc: "نحن نؤمن بأن المنزل يجب أن يكون انعكاساً لمن يسكنون فيه. نهجنا يجمع بين الخطوط المعمارية النظيفة.",
          points: [
            "مساحات مفتوحة وأشكال أساسية",
            "خشب طبيعي وأقمشة فاخرة",
            "بيئات وظيفية وعملية",
            "تدفق جمالي معزز"
          ],
          btn: "اعرف المزيد"
        },
        testimonials: [
          { id: 1, name: 'ماريا جونز', job: 'المدير التنفيذي، المؤسس المشارك لشركة XYZ', desc: 'هناك حقيقة مثبتة منذ زمن طويل وهي أن المحتوى المقروء لصفحة ما سيلهي القارئ عن التركيز على الشكل الخارجي.' },
          { id: 2, name: 'جون دو', job: 'مصمم ديكور داخلي', desc: 'هناك حقيقة مثبتة منذ زمن طويل وهي أن المحتوى المقروء لصفحة ما سيلهي القارئ عن التركيز على الشكل الخارجي.' }
        ],
        blog: {
          title: "المدونة الأخيرة",
          viewAll: "عرض جميع المقالات",
          posts: [
            { id: 1, title: "أفكار لأول مرة لمالكي المنازل", author: "كريستين واتسون", date: "19 ديسمبر 2021" },
            { id: 2, title: "كيفية الحفاظ على نظافة أثاثك", author: "روبرت فوكس", date: "15 ديسمبر 2021" },
            { id: 3, title: "أفكار أثاث للشقق ذات المساحات الصغيرة", author: "كريستين واتسون", date: "12 ديسمبر 2021" }
          ]
        },
        newsletter: {
          title: "اشترك في النشرة الإخبارية",
          placeholderEmail: "البريد الإلكتروني",
          placeholderName: "الاسم",
          btn: "اشتراك"
        },
        sections: {
          testimonialsTitle: "آراء العملاء",
          readMore: "اقرأ المزيد"
        },
        footer: {
          brandDesc: "هناك حقيقة مثبتة منذ زمن طويل وهي أن المحتوى المقروء لصفحة ما سيلهي القارئ عن التركيز على الشكل الخارجي.",
          copyright: "جميع الحقوق محفوظة.",
          links: {
            about: "من نحن",
            services: "خدماتنا",
            blog: "المدونة",
            contact: "تواصل معنا",
            support: "الدعم",
            knowledge: "قاعدة المعرفة",
            liveChat: "دردشة مباشرة",
            jobs: "وظائف",
            ourTeam: "فريقنا",
            leadership: "القيادة",
            privacy: "سياسة الخصوصية",
            terms: "الشروط والأحكام"
          }
        }
      }
    }
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
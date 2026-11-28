import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  Gauge,
  Globe2,
  Headphones,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import "./styles.css";
import "./unisun-theme.css";
import UnisunRevealHero from "./UnisunRevealHero";

const BRAND = {
  name: "UNISUN Auto Machines and Equipments Trading L.L.C.",
  // Replace these placeholders with verified company contact details before launch.
  enquiryEmail: "YOUR_EMAIL@YOURDOMAIN.COM",
  whatsapp: "",
};

const products = [
  {
    id: "nitrogen",
    category: "Tyre service",
    title: "Nitrogen & air tyre inflation",
    description:
      "A featured UNISUN machine for professional tyre-service environments.",
    image: "/images/blue-nitrogen-air-inflation-machine.webp",
    featured: true,
    tag: "Featured product",
    titleAr: "جهاز تعبئة الإطارات بالنيتروجين والهواء",
    categoryAr: "خدمة الإطارات",
    descriptionAr:
      "جهاز يونيسن لتعبئة الإطارات بالنيتروجين والهواء في مراكز خدمة الإطارات.",
  },
  {
    id: "tyre",
    category: "Tyre service",
    title: "Tyre changing equipment",
    description:
      "Explore equipment options for tyre mounting and demounting workflows.",
    image:
      "https://images.unsplash.com/photo-1632823471565-1ecdf5c6f6b5?auto=format&fit=crop&w=1000&q=85",
    tag: "Tyre service",
    titleAr: "معدات تغيير الإطارات",
    categoryAr: "خدمة الإطارات",
    descriptionAr:
      "خيارات معدات لتركيب الإطارات وفكها ضمن إجراءات العمل الاحترافية.",
  },
  {
    id: "balance",
    category: "Tyre service",
    title: "Wheel balancing equipment",
    description:
      "Equipment categories designed around accurate, efficient wheel service.",
    image:
      "https://images.unsplash.com/photo-1613214150384-1e6f7c1b8a36?auto=format&fit=crop&w=1000&q=85",
    tag: "Workshop essential",
    titleAr: "معدات ترصيص العجلات",
    categoryAr: "خدمة الإطارات",
    descriptionAr: "فئات معدات لدعم دقة وكفاءة خدمات العجلات.",
  },
  {
    id: "compressor",
    category: "Air solutions",
    title: "Air compressors",
    description:
      "Air solutions for day-to-day workshop and service-bay requirements.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
    tag: "Air solutions",
    titleAr: "ضواغط الهواء",
    categoryAr: "حلول الهواء",
    descriptionAr:
      "حلول هواء مضغوط لتلبية احتياجات الورش ومراكز الخدمة اليومية.",
  },
  {
    id: "diagnostics",
    category: "Diagnostics",
    title: "Vehicle diagnostic tools",
    description:
      "Diagnostic equipment categories for modern vehicle inspection workflows.",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85",
    tag: "Diagnostics",
    titleAr: "أجهزة تشخيص المركبات",
    categoryAr: "التشخيص",
    descriptionAr: "فئات معدات التشخيص لفحص المركبات الحديثة وصيانتها.",
  },
  {
    id: "lifting",
    category: "Workshop equipment",
    title: "Vehicle lifting solutions",
    description:
      "Lifting equipment categories for professional workshop environments.",
    image:
      "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1000&q=85",
    tag: "Workshop equipment",
    titleAr: "حلول رفع المركبات",
    categoryAr: "معدات الورش",
    descriptionAr: "فئات معدات رفع المركبات لبيئات العمل الاحترافية.",
  },
];

const categories = [
  {
    name: "Tyre service",
    count: "01",
    image:
      "https://images.unsplash.com/photo-1632823471565-1ecdf5c6f6b5?auto=format&fit=crop&w=900&q=85",
    text: "Inflation, changing & balancing",
    nameAr: "خدمة الإطارات",
    textAr: "التعبئة والتغيير والترصيص",
  },
  {
    name: "Workshop equipment",
    count: "02",
    image:
      "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=900&q=85",
    text: "Equipment for the service bay",
    nameAr: "معدات الورش",
    textAr: "معدات لمناطق الصيانة",
  },
  {
    name: "Air solutions",
    count: "03",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85",
    text: "Compressed-air essentials",
    nameAr: "حلول الهواء",
    textAr: "أساسيات الهواء المضغوط",
  },
  {
    name: "Diagnostics",
    count: "04",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85",
    text: "Tools for modern vehicle care",
    nameAr: "التشخيص",
    textAr: "أدوات العناية بالمركبات الحديثة",
  },
];

const navItems = ["Home", "Equipment", "Solutions", "About", "Contact"];

function App() {
  const [lang, setLang] = useState("en");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All equipment");
  const [search, setSearch] = useState("");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const isArabic = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.title = isArabic
      ? "يونيسن | معدات وحلول ورش السيارات"
      : "UNISUN | Automotive Workshop Equipment & Solutions in the UAE";
  }, [lang, isArabic]);

  useEffect(() => {
    if (!quoteOpen) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && setQuoteOpen(false);
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [quoteOpen]);

  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch =
        activeCategory === "All equipment" ||
        product.category === activeCategory;
      const searchMatch =
        !term ||
        `${product.title} ${product.category} ${product.description} ${product.titleAr} ${product.categoryAr} ${product.descriptionAr}`
          .toLowerCase()
          .includes(term);
      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [lang, visibleProducts]);

  const scrollTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  const openQuote = (product = "") => {
    setSelectedProduct(product);
    setFormMessage("");
    setQuoteOpen(true);
  };

  const submitEnquiry = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (BRAND.enquiryEmail.includes("YOURDOMAIN")) {
      setFormMessage(
        "The enquiry form is ready, but the company email address must be configured before it can send enquiries. Please contact the website administrator.",
      );
      return;
    }
    const subject = encodeURIComponent(
      `UNISUN website enquiry — ${data.get("interest") || "General enquiry"}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nBusiness email: ${data.get("email")}\nPhone: ${data.get("phone")}\nInterest: ${data.get("interest")}\nMessage: ${data.get("message")}`,
    );
    window.location.href = `mailto:${BRAND.enquiryEmail}?subject=${subject}&body=${body}`;
    setFormMessage(
      "Your email application should open with the enquiry details. Please send the email to complete your request.",
    );
  };

  const copy = isArabic
    ? {
        top: "معدات وحلول متخصصة لقطاع السيارات في الإمارات",
        nav: ["الرئيسية", "المعدات", "الحلول", "من نحن", "اتصل بنا"],
        eyebrow: "حلول عملية لورش السيارات الحديثة",
        heroA: "جهّز ورشتك بثقة.",
        heroB: "واعمل بكفاءة أكبر.",
        heroText:
          "معدات سيارات مختارة بعناية وحلول عملية تساعد ورش العمل ومراكز الخدمة على إنجاز المزيد كل يوم.",
        explore: "استكشف المعدات",
        quote: "اطلب عرض سعر",
        feature: "معدات مختارة",
        heroNote: "معدات • إرشاد • دعم",
        categoryEyebrow: "اكتشف مجموعتنا",
        categoryTitle: "كل ما تحتاجه لورشة أكثر جاهزية.",
        categoryText: "ابدأ حسب نوع الخدمة أو استكشف فئات المعدات المتاحة.",
        equipmentEyebrow: "كتالوج المعدات",
        equipmentTitle: "اعثر على المعدات المناسبة لعملك.",
        equipmentText:
          "تصفح الفئات وابحث عن نوع المعدات التي تناسب احتياجات ورشتك.",
        all: "جميع المعدات",
        search: "ابحث عن المعدات أو الفئة",
        enquire: "استفسر عن المنتج",
        solutionsEyebrow: "دعم يتجاوز التوريد",
        solutionsTitle: "شريك عملي في كل خطوة.",
        solutionsText:
          "نساعدك على تحديد احتياجات ورشتك واستكشاف خيارات المعدات المناسبة والتنسيق للخطوات التالية.",
        aboutEyebrow: "نهج يونيسن",
        aboutTitle: "تركيزنا على احتياجات عملك.",
        aboutText:
          "نؤمن أن الورشة الجيدة تبدأ بفهم طبيعة العمل واختيار المعدات المناسبة. نهدف إلى توفير تجربة واضحة وعملية من أول استفسار وحتى ما بعد اختيار المنتج.",
        ctaTitle: "هل تخطط لتجهيز أو تطوير ورشتك؟",
        ctaText: "شاركنا نوع الخدمة التي تقدمها والمعدات التي تبحث عنها.",
        contactTitle: "لنتحدث عن احتياجات ورشتك.",
        contactText: "أرسل تفاصيل طلبك وسنساعدك في الخطوة التالية.",
        name: "الاسم الكامل",
        email: "البريد الإلكتروني للعمل",
        phone: "الهاتف / واتساب",
        interest: "المعدات المطلوبة",
        message: "تفاصيل الطلب",
        send: "إرسال الاستفسار",
        footer: "معدات وحلول عملية لقطاع السيارات في الإمارات.",
      }
    : {
        top: "Automotive equipment & workshop solutions across the UAE",
        nav: navItems,
        eyebrow: "Practical solutions for modern automotive workshops",
        heroA: "Equip your workshop.",
        heroB: "Move work forward.",
        heroText:
          "Thoughtfully selected automotive equipment and practical support for workshops, tyre centres and service businesses across the UAE.",
        explore: "Explore equipment",
        quote: "Request a quotation",
        feature: "Featured equipment",
        heroNote: "Equipment • Guidance • Support",
        categoryEyebrow: "Explore our range",
        categoryTitle: "The essentials for a better-equipped workshop.",
        categoryText:
          "Start with the service you provide, then explore the equipment categories that support it.",
        equipmentEyebrow: "Equipment catalogue",
        equipmentTitle: "Find the right fit for your operation.",
        equipmentText:
          "Browse equipment categories and send an enquiry about the products that match your workshop requirements.",
        all: "All equipment",
        search: "Search equipment or category",
        enquire: "Enquire about this product",
        solutionsEyebrow: "Support beyond supply",
        solutionsTitle: "A practical partner at every step.",
        solutionsText:
          "From understanding your workshop requirements to exploring equipment options and coordinating next steps, we keep the process clear and business-focused.",
        aboutEyebrow: "The UNISUN approach",
        aboutTitle: "Built around the way you work.",
        aboutText:
          "A well-equipped workshop starts with understanding the job, the space and the people who use the equipment. Our aim is to make the selection process clear, practical and centred on your business needs.",
        ctaTitle: "Planning a new workshop or an upgrade?",
        ctaText:
          "Tell us about your operation and the equipment you are looking for. We'll help you take the next step.",
        contactTitle: "Let's talk about your workshop.",
        contactText:
          "Share a few details about your requirements and start a conversation with the UNISUN team.",
        name: "Full name",
        email: "Business email",
        phone: "Phone / WhatsApp",
        interest: "Equipment interest",
        message: "Tell us about your requirements",
        send: "Send enquiry",
        footer:
          "Automotive equipment and practical workshop solutions across the UAE.",
      };

  const categoriesList = [
    "All equipment",
    "Tyre service",
    "Workshop equipment",
    "Air solutions",
    "Diagnostics",
  ];

  return (
    <div className={`site-shell ${isArabic ? "rtl" : ""}`}>
      <div className="topline">
        <span className="topline-dot" />
        {copy.top}
      </div>
      <header className="site-header">
        <a className="logo-link" href="#home" aria-label="UNISUN home">
          <img src="/unisun-logo.webp" alt={BRAND.name} />
        </a>
        <nav
          className={`main-nav ${mobileOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {copy.nav.map((label, index) => (
            <button
              key={label}
              onClick={() =>
                scrollTo(
                  ["home", "products", "solutions", "about", "contact"][index],
                )
              }
            >
              {label}
            </button>
          ))}
          <button className="nav-mobile-cta" onClick={() => openQuote()}>
            {copy.quote}
          </button>
        </nav>
        <div className="header-tools">
          <button
            className="language-toggle"
            onClick={() => setLang(isArabic ? "en" : "ar")}
            aria-label={isArabic ? "Switch to English" : "Switch to Arabic"}
          >
            <Globe2 size={16} />
            {isArabic ? "EN" : "عربي"}
          </button>
          <button className="header-cta" onClick={() => openQuote()}>
            {copy.quote}
            <ArrowUpRight size={16} />
          </button>
          <button
            className="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <UnisunRevealHero
          copy={copy}
          isArabic={isArabic}
          onExplore={() => scrollTo("products")}
          onQuote={() => openQuote()}
          onProductQuote={() => openQuote(products[0].title)}
        />

        <section className="proof-bar" aria-label="UNISUN service approach">
          <div className="proof-intro">
            <span>THE UNISUN STANDARD</span>
            <b>Ready for real work.</b>
          </div>
          <div className="proof-item">
            <ShieldCheck />
            <span>
              <b>Thoughtful selection</b>
              <small>Equipment-led guidance</small>
            </span>
          </div>
          <div className="proof-item">
            <ClipboardCheck />
            <span>
              <b>Clear process</b>
              <small>From enquiry to next steps</small>
            </span>
          </div>
          <div className="proof-item">
            <Headphones />
            <span>
              <b>Human support</b>
              <small>Help when you need it</small>
            </span>
          </div>
          <div className="proof-item">
            <Gauge />
            <span>
              <b>Workshop focused</b>
              <small>Practical business needs</small>
            </span>
          </div>
        </section>

        <section className="section category-section" id="categories">
          <div className="section-heading reveal">
            <div>
              <div className="section-kicker">{copy.categoryEyebrow}</div>
              <h2>{copy.categoryTitle}</h2>
            </div>
            <p>{copy.categoryText}</p>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <button
                className={`category-card reveal category-${index + 1}`}
                key={category.name}
                onClick={() => {
                  setActiveCategory(category.name);
                  scrollTo("products");
                }}
              >
                <img src={category.image} alt="" loading="lazy" />
                <span className="category-shade" />
                <span className="category-number">{category.count}</span>
                <span className="category-content">
                  <b>{isArabic ? category.nameAr : category.name}</b>
                  <small>{isArabic ? category.textAr : category.text}</small>
                </span>
                <span className="category-arrow">
                  <ArrowUpRight size={19} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="section catalogue-section" id="products">
          <div className="section-heading reveal">
            <div>
              <div className="section-kicker">{copy.equipmentEyebrow}</div>
              <h2>{copy.equipmentTitle}</h2>
            </div>
            <p>{copy.equipmentText}</p>
          </div>
          <div className="catalogue-controls reveal">
            <label className="catalogue-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={copy.search}
                aria-label={copy.search}
              />
            </label>
            <div
              className="catalogue-filters"
              role="group"
              aria-label="Filter equipment by category"
            >
              {categoriesList.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? "active" : ""}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category === "All equipment"
                    ? copy.all
                    : isArabic
                      ? {
                          "Tyre service": "خدمة الإطارات",
                          "Workshop equipment": "معدات الورش",
                          "Air solutions": "حلول الهواء",
                          Diagnostics: "التشخيص",
                        }[category]
                      : category}
                </button>
              ))}
            </div>
          </div>
          <div className="product-grid">
            {visibleProducts.length ? (
              visibleProducts.map((product, index) => (
                <article
                  className={`product-card reveal ${product.featured ? "product-featured" : ""}`}
                  key={product.id}
                >
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                    />
                    <span className="product-label">{product.tag}</span>
                    <button
                      onClick={() => openQuote(product.title)}
                      aria-label={`${copy.enquire}: ${product.title}`}
                    >
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                  <div className="product-details">
                    <div className="product-category">
                      {isArabic ? product.categoryAr : product.category}
                    </div>
                    <h3>{isArabic ? product.titleAr : product.title}</h3>
                    <p>
                      {isArabic ? product.descriptionAr : product.description}
                    </p>
                    <button
                      className="product-link"
                      onClick={() => openQuote(product.title)}
                    >
                      {copy.enquire}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <Search size={24} />
                <b>No matching equipment found</b>
                <span>Try another search or choose a different category.</span>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All equipment");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
          <p className="catalogue-disclaimer">
            Product imagery and categories are for catalogue presentation.
            Confirm the current UNISUN range, models, specifications and
            availability with the company before ordering.
          </p>
        </section>

        <section className="solutions-section" id="solutions">
          <div className="solutions-photo">
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1500&q=85"
              alt="Automotive technician working in a service workshop"
              loading="lazy"
            />
            <div className="photo-note">
              <span>BUILT AROUND YOUR WORKFLOW</span>
              <b>
                Good equipment.
                <br />A smoother day.
              </b>
            </div>
          </div>
          <div className="solutions-copy reveal">
            <div className="section-kicker light">{copy.solutionsEyebrow}</div>
            <h2>{copy.solutionsTitle}</h2>
            <p>{copy.solutionsText}</p>
            <div className="service-steps">
              <div>
                <span>01</span>
                <div>
                  <b>Understand your requirements</b>
                  <small>Workshop type, services, space and priorities.</small>
                </div>
                <ArrowUpRight />
              </div>
              <div>
                <span>02</span>
                <div>
                  <b>Explore suitable options</b>
                  <small>
                    Discuss the equipment categories that fit your operation.
                  </small>
                </div>
                <ArrowUpRight />
              </div>
              <div>
                <span>03</span>
                <div>
                  <b>Plan the next step</b>
                  <small>
                    Coordinate your enquiry and product information.
                  </small>
                </div>
                <ArrowUpRight />
              </div>
            </div>
            <button className="button button-light" onClick={() => openQuote()}>
              {copy.quote}
              <ArrowUpRight size={17} />
            </button>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="about-copy reveal">
            <div className="section-kicker">{copy.aboutEyebrow}</div>
            <h2>{copy.aboutTitle}</h2>
            <p>{copy.aboutText}</p>
            <ul>
              <li>
                <Check />
                Business-first equipment conversations
              </li>
              <li>
                <Check />
                Clear product information and guidance
              </li>
              <li>
                <Check />A practical approach to workshop needs
              </li>
            </ul>
            <button className="text-cta" onClick={() => scrollTo("contact")}>
              Talk to UNISUN <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="about-visual reveal">
            <img
              src="https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=1200&q=85"
              alt="Professional automotive workshop interior"
              loading="lazy"
            />
            <div className="about-logo-card">
              <img src="/unisun-mark.png" alt="" />
              <span>
                <b>UNISUN</b>
                <small>AUTO MACHINES & EQUIPMENTS TRADING L.L.C.</small>
              </span>
            </div>
            <div className="about-blue-mark" />
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-decoration" aria-hidden="true" />
          <div className="cta-copy reveal">
            <div className="section-kicker light">
              LET'S MOVE YOUR WORKSHOP FORWARD
            </div>
            <h2>{copy.ctaTitle}</h2>
            <p>{copy.ctaText}</p>
          </div>
          <button
            className="button button-primary reveal"
            onClick={() => openQuote()}
          >
            {copy.quote}
            <ArrowUpRight size={17} />
          </button>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-copy reveal">
            <div className="section-kicker">GET IN TOUCH</div>
            <h2>{copy.contactTitle}</h2>
            <p>{copy.contactText}</p>
            <div className="contact-points">
              <div>
                <span>
                  <MessageCircle />
                </span>
                <div>
                  <b>Product enquiries</b>
                  <small>Tell us what equipment you are looking for.</small>
                </div>
              </div>
              <div>
                <span>
                  <Globe2 />
                </span>
                <div>
                  <b>United Arab Emirates</b>
                  <small>Supporting automotive businesses in the UAE.</small>
                </div>
              </div>
              <div>
                <span>
                  <Headphones />
                </span>
                <div>
                  <b>Speak with our team</b>
                  <small>
                    Share your requirements to get the conversation started.
                  </small>
                </div>
              </div>
            </div>
          </div>
          <form className="contact-form reveal" onSubmit={submitEnquiry}>
            <div className="form-heading">
              <span>01 / ENQUIRY FORM</span>
              <b>How can we help?</b>
            </div>
            <div className="form-grid">
              <label>
                {copy.name}
                <input
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                />
              </label>
              <label>
                {copy.email}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  required
                />
              </label>
              <label>
                {copy.phone}
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+971"
                />
              </label>
              <label>
                {copy.interest}
                <select name="interest" defaultValue={selectedProduct}>
                  <option value="">Choose equipment</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.title}>
                      {isArabic ? product.titleAr : product.title}
                    </option>
                  ))}
                  <option value="General enquiry">General enquiry</option>
                </select>
              </label>
            </div>
            <label>
              {copy.message}
              <textarea
                name="message"
                rows="4"
                placeholder="Tell us about your workshop or project..."
                required
              />
            </label>
            <button className="button button-dark" type="submit">
              {copy.send}
              <ArrowUpRight size={17} />
            </button>
            {formMessage && (
              <p className="form-status" role="status">
                {formMessage}
              </p>
            )}
            <small className="form-legal">
              Your details are used only to respond to this enquiry.
            </small>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src="/unisun-logo.webp" alt={BRAND.name} />
            <p>{copy.footer}</p>
          </div>
          <div className="footer-links">
            <b>EXPLORE</b>
            <button onClick={() => scrollTo("products")}>Equipment</button>
            <button onClick={() => scrollTo("solutions")}>Solutions</button>
            <button onClick={() => scrollTo("about")}>About UNISUN</button>
            <button onClick={() => scrollTo("contact")}>Contact</button>
          </div>
          <div className="footer-contact">
            <b>START A CONVERSATION</b>
            <span>Have a workshop requirement?</span>
            <button onClick={() => openQuote()}>
              Send an enquiry <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} UNISUN Auto Machines and Equipments
            Trading L.L.C.
          </span>
          <span>
            UNITED ARAB EMIRATES <i /> BUILT AROUND YOUR BUSINESS
          </span>
        </div>
      </footer>

      {quoteOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setQuoteOpen(false)
          }
        >
          <section
            className="quote-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-title"
          >
            <button
              className="dialog-close"
              onClick={() => setQuoteOpen(false)}
              aria-label="Close enquiry form"
            >
              <X />
            </button>
            <div className="section-kicker">LET'S TALK EQUIPMENT</div>
            <h2 id="quote-title">
              Request a <em>quotation.</em>
            </h2>
            <p>Share your details and tell us what your workshop needs.</p>
            <form onSubmit={submitEnquiry}>
              <label>
                {copy.name}
                <input name="name" required placeholder="Your full name" />
              </label>
              <label>
                {copy.email}
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                />
              </label>
              <label>
                {copy.phone}
                <input name="phone" type="tel" placeholder="+971" />
              </label>
              <label>
                {copy.interest}
                <select name="interest" defaultValue={selectedProduct}>
                  <option value="">Choose equipment</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.title}>
                      {isArabic ? product.titleAr : product.title}
                    </option>
                  ))}
                  <option value="General enquiry">General enquiry</option>
                </select>
              </label>
              <label>
                {copy.message}
                <textarea
                  name="message"
                  rows="3"
                  required
                  placeholder="Tell us about your requirements..."
                />
              </label>
              <button className="button button-dark" type="submit">
                {copy.send}
                <ArrowUpRight size={17} />
              </button>
              {formMessage && (
                <p className="form-status" role="status">
                  {formMessage}
                </p>
              )}
            </form>
          </section>
        </div>
      )}
      {BRAND.whatsapp && (
        <a
          className="whatsapp-float"
          href={`https://wa.me/${BRAND.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with UNISUN on WhatsApp"
        >
          <MessageCircle />
        </a>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

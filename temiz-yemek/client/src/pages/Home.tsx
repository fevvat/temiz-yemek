/**
 * Sofra Ritmi: çağdaş Akdeniz misafirperverliği; fildişi yüzeyler, zeytin mürekkebi,
 * Nar Kabuk Kırmızısı vurgular, editoryal boşluk ve yumuşak servis hareketleri.
 */
import { FormEvent, useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Leaf,
  Menu,
  Salad,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

const navItems = [
  ["Hizmetler", "#hizmetler"],
  ["Yaklaşımımız", "#yaklasim"],
  ["Menü Notları", "#menu"],
  ["İletişim", "#iletisim"],
] as const;

const services = [
  {
    id: "01",
    title: "Ofis yemekleri",
    text: "Günün ritmine göre şekillenen, dengeli ve pratik öğle menüleri.",
    detail: "Düzenli servis planı · Esnek kişi sayısı",
  },
  {
    id: "02",
    title: "Toplantı & etkinlik",
    text: "Toplantının odağını bölmeyen, masanıza uyumlu ikram ve yemek düzeni.",
    detail: "Kahvaltıdan akşam servisine",
  },
  {
    id: "03",
    title: "Özel gün sofraları",
    text: "Paylaşmanın ön planda olduğu günler için özenli sunum ve menü kurgusu.",
    detail: "Davet konseptine göre planlama",
  },
];

const steps = [
  ["01", "Dinliyoruz", "Kişi sayısı, servis biçimi ve günün akışıyla başlıyoruz."],
  ["02", "Planlıyoruz", "Menüyü mevsime, ihtiyaçlara ve masanızın temposuna göre kuruyoruz."],
  ["03", "Hazırlıyoruz", "Servis saatine uygun, özenli bir mutfak ve teslim akışı oluşturuyoruz."],
];

function OliveSprig({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 174 88" fill="none" aria-hidden="true">
      <path d="M7 78C44 63 77 24 166 9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M33 63C23 50 19 40 22 31C35 34 41 45 33 63ZM59 46C51 32 50 22 55 14C67 20 71 32 59 46ZM88 30C81 18 83 8 89 3C100 11 101 22 88 30ZM106 25C113 13 122 9 132 12C129 24 119 29 106 25ZM133 14C143 7 153 7 162 12C154 22 143 22 133 14Z" fill="currentColor" />
    </svg>
  );
}

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast("Talebiniz için teşekkürler.", {
      description:
        "Bu tanıtım sürümündeki form, e-posta hizmeti bağlandığında gönderim almaya hazırdır.",
    });
  };

  const navTo = (target: string) => {
    setMenuOpen(false);
    scrollTo(target);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FBF7EF] text-[#25332A] selection:bg-[#C8432B] selection:text-white">
      <header className="sticky top-0 z-50 border-b border-[#25332A]/10 bg-[#FBF7EF]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => scrollTo("#anasayfa")}
            className="group flex items-center gap-3 text-left"
            aria-label="Temiz Yemek ana sayfa"
          >
            <img src="/brand-mark.svg" alt="" className="h-10 w-10 transition-transform duration-200 group-hover:-rotate-6" />
            <span>
              <span className="block font-display text-[23px] leading-none tracking-[-0.04em] text-[#25332A]">Temiz Yemek</span>
              <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#C8432B]">Sofraya özenle</span>
            </span>
          </button>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Ana menü">
            {navItems.map(([label, target]) => (
              <button
                key={target}
                type="button"
                onClick={() => scrollTo(target)}
                className="text-[13px] font-bold tracking-[0.01em] text-[#25332A]/75 transition-colors hover:text-[#C8432B]"
              >
                {label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => scrollTo("#iletisim")}
            className="hidden items-center gap-2 rounded-full bg-[#25332A] px-5 py-3 text-[12px] font-extrabold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C8432B] active:scale-[0.97] sm:flex"
          >
            Menü planlayalım <ArrowUpRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-11 w-11 place-items-center rounded-full border border-[#25332A]/15 text-[#25332A] lg:hidden"
            aria-label="Menüyü aç"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-[#25332A]/10 bg-[#FBF7EF] px-5 py-5 lg:hidden">
            <nav className="mx-auto grid max-w-[1440px] gap-1 sm:px-3" aria-label="Mobil menü">
              {navItems.map(([label, target]) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => navTo(target)}
                  className="flex items-center justify-between border-b border-[#25332A]/10 py-4 text-left font-display text-2xl"
                >
                  {label} <ArrowDownRight size={20} className="text-[#C8432B]" />
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main id="anasayfa">
        <section className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-5 sm:px-8 sm:pb-14 lg:px-12 lg:pt-8">
          <div className="hero-route absolute left-2 top-8 hidden h-[540px] w-12 text-[#C8432B]/45 xl:block" aria-hidden="true">
            <span className="hero-route-dot" />
          </div>
          <div className="hero-card grid overflow-hidden rounded-[2rem] border border-[#25332A]/10 bg-[#F1E9DA] shadow-[0_24px_80px_rgba(68,53,30,0.08)] lg:grid-cols-[0.93fr_1.07fr]">
            <div className="relative flex min-h-[520px] flex-col justify-between overflow-hidden px-7 py-8 sm:min-h-[580px] sm:px-10 sm:py-11 lg:px-14 lg:py-14">
              <div className="hero-orbit absolute -left-16 -top-14 h-52 w-52 rounded-full border-[24px] border-[#C8432B]/10" />
              <div className="hero-corner absolute bottom-8 right-0 h-36 w-36 rounded-tl-full border-l border-t border-[#25332A]/10" />

              <div className="relative flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C8432B]">
                <span className="h-px w-8 bg-[#C8432B]" />
                Kurumsal yemek hizmetleri
              </div>

              <div className="relative max-w-[540px] py-8" data-reveal="rise">
                <h1 className="font-display text-[clamp(3.6rem,6.6vw,6rem)] leading-[0.88] tracking-[-0.062em] text-[#25332A]">
                  Sofraya gelen <em className="font-display font-normal text-[#C8432B]">özen,</em> gününüze iyi gelsin.
                </h1>
                <p className="mt-7 max-w-md text-[16px] leading-7 text-[#25332A]/75 sm:text-[17px]">
                  Temiz Yemek, kurumların ve özel günlerin yemek ihtiyacını; mevsimsel lezzetleri, planlı üretimi ve sıcak sunumu buluşturarak karşılar.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollTo("#iletisim")}
                    className="group inline-flex items-center gap-3 rounded-full bg-[#C8432B] px-6 py-4 text-[13px] font-extrabold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A82F21] active:scale-[0.97]"
                  >
                    Teklifinizi konuşalım <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("#hizmetler")}
                    className="inline-flex items-center gap-2 px-3 py-3 text-[13px] font-extrabold text-[#25332A] transition-colors hover:text-[#C8432B]"
                  >
                    Neler hazırlıyoruz? <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="relative flex items-center gap-4 border-t border-[#25332A]/15 pt-5 text-[11px] font-bold leading-5 text-[#25332A]/70">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#FBF7EF]"><Leaf size={16} className="text-[#C8432B]" /></span>
                Menüden servise, ihtiyaçlarınıza göre şekillenen planlı bir sofra düzeni.
              </div>
            </div>

            <div className="hero-image relative min-h-[390px] overflow-hidden bg-[#D8CFBF] lg:min-h-full">
              <img
                src="/images/temiz-yemek-hero-daylight.jpg"
                alt="Gündüz ışığında taze Akdeniz yemeklerinden oluşan sofra"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#25332A]/35 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between sm:bottom-7 sm:left-7 sm:right-7">
                <span className="rounded-full bg-[#FBF7EF]/90 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#25332A] backdrop-blur">
                  Paylaşmaya hazır
                </span>
                <span className="font-display text-4xl italic text-white/90">01</span>
              </div>
            </div>
          </div>
        </section>

        <section className="ticker-shell border-y border-[#25332A]/10 bg-[#25332A] py-3.5 text-[#FBF7EF]" aria-label="Temiz Yemek hizmet nitelikleri">
          <div className="ticker-track font-display text-[17px] italic tracking-[-0.02em] sm:text-xl">
            <span>Günlük servis</span><i>✦</i><span>Mevsimsel seçim</span><i>✦</i><span>Planlı mutfak</span><i>✦</i><span>Paylaşmaya hazır sofralar</span><i>✦</i>
            <span>Günlük servis</span><i>✦</i><span>Mevsimsel seçim</span><i>✦</i><span>Planlı mutfak</span><i>✦</i><span>Paylaşmaya hazır sofralar</span><i>✦</i>
          </div>
        </section>

        <section className="relative mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20" id="hizmetler" data-reveal="side">
          <OliveSprig className="pointer-events-none absolute -right-5 top-10 hidden w-44 -rotate-12 text-[#25332A]/10 lg:block" />
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C8432B]">Hizmetlerimiz</p>
              <h2 className="mt-4 max-w-sm font-display text-[clamp(2.8rem,5vw,4.45rem)] leading-[0.94] tracking-[-0.052em]">Her masanın kendi ritmi var.</h2>
              <p className="mt-6 max-w-sm text-[15px] leading-7 text-[#25332A]/70">İhtiyacınız ister günlük ofis yemeği ister özel bir davet olsun, akışı birlikte sadeleştiririz.</p>
            </div>
            <div className="border-t border-[#25332A]/15">
              <aside className="service-route-note hidden lg:flex" aria-label="Hizmet akışı notu">
                <span className="h-px w-8 bg-[#C8432B]" />
                <span className="font-display text-[22px] italic">Sofra rotası</span>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#25332A]/55">İhtiyaç → plan → servis</span>
              </aside>
              {services.map((service) => (
                <article key={service.id} className="service-row group grid gap-4 border-b border-[#25332A]/15 py-6 transition-colors sm:grid-cols-[66px_1fr_auto] sm:gap-7 sm:py-8">
                  <span className="font-display text-[25px] italic text-[#C8432B]">{service.id}</span>
                  <div>
                    <h3 className="font-display text-[30px] leading-none tracking-[-0.04em] sm:text-[35px]">{service.title}</h3>
                    <p className="mt-3 max-w-lg text-[14px] leading-6 text-[#25332A]/70">{service.text}</p>
                  </div>
                  <div className="flex items-end justify-between gap-5 sm:block sm:text-right">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#25332A]/45">{service.detail}</span>
                    <span className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-[#25332A]/15 transition-all duration-200 group-hover:border-[#C8432B] group-hover:bg-[#C8432B] group-hover:text-white"><ArrowUpRight size={17} /></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="yaklasim" className="dark-route relative overflow-hidden bg-[#25332A] px-5 py-16 text-[#FBF7EF] sm:px-8 sm:py-20 lg:px-12 lg:py-28" data-reveal="rise">
          <div className="absolute right-[10%] top-0 h-56 w-56 translate-y-[-40%] rounded-full border-[1px] border-[#F1E9DA]/15" />
          <div className="absolute bottom-[-88px] left-[9%] h-44 w-44 rounded-full border-[1px] border-[#F1E9DA]/15" />
          <div className="relative mx-auto max-w-[1344px]">
            <div className="grid gap-9 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E5A59A]">Mutfakta netlik</p>
                <h2 className="mt-4 max-w-md font-display text-[clamp(2.8rem,5vw,4.65rem)] leading-[0.91] tracking-[-0.055em]">İyi yemek, iyi planla başlar.</h2>
                <figure className="relative mt-8 max-w-[300px] overflow-hidden rounded-2xl border border-[#FBF7EF]/15">
                  <img src="/images/temiz-yemek-mutfak-duzen.jpeg" alt="Düzenli ve temiz profesyonel mutfak alanı" className="aspect-[4/2.4] w-full object-cover opacity-90" />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-[#25332A]/85 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-white">Planlı hazırlık alanı</figcaption>
                </figure>
              </div>
              <p className="max-w-2xl self-end text-[17px] leading-8 text-[#FBF7EF]/75 sm:text-[19px]">Malzeme seçiminden servis anına kadar her adımın görünür ve anlaşılır olmasına inanıyoruz. Bu yüzden menüyü, zamanlamayı ve sofradaki ihtiyaçları önceden konuşur; mutfağı günün akışına göre düzenleriz.</p>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-[#FBF7EF]/15 bg-[#FBF7EF]/15 md:grid-cols-3">
              {steps.map(([number, title, text]) => (
                <article key={number} className="step-card min-h-56 bg-[#25332A] p-7 sm:p-8">
                  <span className="font-display text-3xl italic text-[#E5A59A]">{number}</span>
                  <h3 className="mt-12 font-display text-3xl tracking-[-0.03em]">{title}</h3>
                  <p className="mt-3 max-w-xs text-[14px] leading-6 text-[#FBF7EF]/65">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-28" id="menu" data-reveal="side">
          <OliveSprig className="pointer-events-none absolute left-[4%] top-10 w-32 rotate-[150deg] text-[#C8432B]/20 sm:w-40" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div className="image-collage relative order-2 lg:order-1">
              <img src="/images/temiz-yemek-mevsim.jpg" alt="Mevsimsel malzemelerle hazırlanan renkli yemek tabakları" className="aspect-[4/4.7] w-full rounded-[1.75rem] object-cover" />
              <div className="absolute -bottom-5 -right-3 max-w-[220px] rounded-2xl bg-[#C8432B] p-5 text-white shadow-xl sm:-right-5 sm:p-6">
                <Sparkles size={18} />
                <p className="mt-4 font-display text-xl leading-5">Menü, bulunduğu günün ihtiyacına göre düşünülür.</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C8432B]">Menü notları</p>
              <h2 className="mt-4 max-w-md font-display text-[clamp(2.8rem,4.4vw,4.3rem)] leading-[0.92] tracking-[-0.05em]">Mevsimden gelen denge.</h2>
              <p className="mt-6 max-w-lg text-[16px] leading-7 text-[#25332A]/70">Tek bir kalıba bağlı kalmak yerine, güne ve masaya yakışan bir denge ararız. Sebzeler, tahıllar, protein seçenekleri ve eşlikçiler; birlikte iyi hissettiren bir akışta buluşur.</p>

              <div className="mt-8 space-y-3">
                {["Mevsime uyumlu ürün seçimi", "Farklı servis biçimlerine uygun planlama", "İhtiyaçlara göre esneyen menü kurgusu"].map((item) => (
                  <div key={item} className="flex items-center gap-3 border-b border-[#25332A]/10 pb-3 text-[13px] font-bold">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#F1E9DA] text-[#C8432B]"><Check size={14} strokeWidth={3} /></span>
                    {item}
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => scrollTo("#iletisim")} className="mt-9 inline-flex items-center gap-2 text-[13px] font-extrabold text-[#C8432B] transition-transform hover:translate-x-1">
                Menü ihtiyacınızı paylaşın <ArrowDownRight size={17} />
              </button>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-y border-[#25332A]/10 bg-[#F1E9DA] px-5 py-16 sm:px-8 lg:px-12 lg:py-24" data-reveal="rise">
          <div className="absolute inset-x-0 top-0 h-5 bg-[#FBF7EF] [clip-path:polygon(0_0,100%_0,100%_15%,94%_100%,87%_40%,79%_100%,71%_48%,63%_100%,55%_38%,47%_100%,39%_52%,31%_100%,23%_45%,15%_100%,7%_40%,0_100%)]" />
          <div className="mx-auto max-w-[1344px]">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C8432B]">Sofranın çevresinde</p>
                <h2 className="mt-4 font-display text-[clamp(2.6rem,4.5vw,4rem)] leading-[0.95] tracking-[-0.05em]">Hazırlık da servisin bir parçası.</h2>
              </div>
              <p className="max-w-md text-[14px] leading-6 text-[#25332A]/65">Her detayın kendi yeri vardır: taze bir tabak, sakin bir düzen ve paylaşmaya hazır bir masa.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-[1.12fr_0.88fr]">
              <figure className="relative overflow-hidden rounded-[1.5rem] bg-[#D4C7B5]">
                <img src="/images/temiz-yemek-paylasim.jpg" alt="Taze yemekleri paylaşan misafirlerin üstten görünümü" className="h-[360px] w-full object-cover sm:h-[440px]" />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#FBF7EF]/90 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#25332A] backdrop-blur">Sofra etrafında</figcaption>
              </figure>
              <figure className="relative overflow-hidden rounded-[1.5rem] bg-[#D4C7B5]">
                <img src="/images/temiz-yemek-sofra.jpg" alt="Türk kahvaltısı ve paylaşım sofrası" className="h-[360px] w-full object-cover sm:h-[440px]" />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#25332A]/90 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white backdrop-blur">Birlikte iyi</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="iletisim" className="px-5 py-16 sm:px-8 lg:px-12 lg:py-28" data-reveal="rise">
          <div className="contact-stage mx-auto grid max-w-[1344px] overflow-hidden rounded-[2rem] bg-[#25332A] text-white lg:grid-cols-[0.88fr_1.12fr]">
            <div className="relative overflow-hidden p-8 sm:p-12 lg:p-14">
              <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border-[1px] border-white/20" />
              <p className="relative text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/75">Birlikte planlayalım</p>
              <h2 className="relative mt-5 max-w-md font-display text-[clamp(3rem,5.2vw,4.8rem)] leading-[0.91] tracking-[-0.055em]">Sofranız için bir tarih belirleyelim.</h2>
              <p className="relative mt-7 max-w-sm text-[15px] leading-7 text-white/80">Kişi sayısını, etkinlik türünü ya da ofisinizin günlük düzenini paylaşın. Size uygun yemek akışını birlikte konuşalım.</p>
              <div className="relative mt-12 flex items-center gap-4 text-[11px] font-bold text-white/75">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/30"><CalendarDays size={17} /></span>
                Planlı servis · Özenli hazırlık
              </div>
            </div>
            <form onSubmit={submitForm} className="bg-[#FBF7EF] p-8 text-[#25332A] sm:p-12 lg:p-14">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#25332A]/55">Adınız</span>
                  <input required name="name" placeholder="Ad Soyad" className="mt-2 w-full border-b border-[#25332A]/20 bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-[#25332A]/35 focus:border-[#C8432B]" />
                </label>
                <label className="block">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#25332A]/55">Kurum / organizasyon</span>
                  <input name="organization" placeholder="Kurum adı" className="mt-2 w-full border-b border-[#25332A]/20 bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-[#25332A]/35 focus:border-[#C8432B]" />
                </label>
                <label className="block">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#25332A]/55">E-posta</span>
                  <input required type="email" name="email" placeholder="ornek@kurum.com" className="mt-2 w-full border-b border-[#25332A]/20 bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-[#25332A]/35 focus:border-[#C8432B]" />
                </label>
                <label className="block">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#25332A]/55">Yaklaşık kişi sayısı</span>
                  <input name="guests" placeholder="Örn. 45 kişi" className="mt-2 w-full border-b border-[#25332A]/20 bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-[#25332A]/35 focus:border-[#C8432B]" />
                </label>
              </div>
              <label className="mt-6 block">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#25332A]/55">Kısaca ihtiyacınız</span>
                <textarea name="message" rows={3} placeholder="Tarih, servis biçimi veya menü hakkında notunuz..." className="mt-2 w-full resize-none border-b border-[#25332A]/20 bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-[#25332A]/35 focus:border-[#C8432B]" />
              </label>
              <button type="submit" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#25332A] px-6 py-4 text-[13px] font-extrabold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3C4D41] active:scale-[0.97]">
                Talep notunu hazırla <ArrowUpRight size={17} />
              </button>
              <p className="mt-5 flex items-start gap-2 text-[11px] leading-5 text-[#25332A]/55"><Clock3 size={14} className="mt-0.5 shrink-0" /> İletişim gönderimi için kurumsal e-posta altyapısı bağlandığında form doğrudan çalışacaktır.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#25332A]/10 bg-[#FBF7EF] px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1344px] flex-col justify-between gap-5 text-[11px] font-bold text-[#25332A]/55 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <img src="/brand-mark.svg" alt="" className="h-8 w-8" />
            <span>Temiz Yemek · Sofraya özenle</span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} Temiz Yemek</span>
            <button type="button" onClick={() => scrollTo("#anasayfa")} className="transition-colors hover:text-[#C8432B]">Yukarı dön</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

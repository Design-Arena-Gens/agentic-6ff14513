import Link from "next/link";
import { SearchExperience } from "../components/SearchExperience";

const roadmap = [
  {
    title: "حدد شريحتك المستهدفة",
    description:
      "ابحث عن جمهور واضح (طلاب، أطفال، محترفي تسويق) وحدد مشكلة تحلها كتبك بالأمثلة والصور.",
  },
  {
    title: "صمم تجربة احترافية",
    description:
      "غلاف جذاب، معاينة داخلية نظيفة، وكلمات مفتاحية دقيقة تعزز نسبة التحويل في صفحات أمازون.",
  },
  {
    title: "راقب البيانات وعدل بسرعة",
    description:
      "استخدم Amazon Ads، أدوات الكلمات المفتاحية، ولوحات بيانات لمتابعة نسب التحويل وتعديل حملاتك.",
  },
];

const stats = [
  {
    value: "650k+",
    label: "كتاب جديد سنوياً على KDP",
  },
  {
    value: "45%",
    label: "من المشترين يبحثون عبر الكلمات المفتاحية",
  },
  {
    value: "12-18%",
    label: "متوسط العائد بعد تحسين الغلاف والوصف",
  },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-gradient-to-b from-sky-500/30 via-sky-400/20 to-transparent blur-3xl" />

      <header className="mx-auto w-full max-w-6xl px-6 pb-10 pt-24 text-right md:px-12">
        <p className="text-sm uppercase tracking-[0.4em] text-sky-200">
          Amazon KDP Research
        </p>
        <h1 className="mt-6 text-4xl font-bold leading-snug text-white md:text-6xl">
          مركز بحث أمازون KDP
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">
          اكتشف أحدث الموارد، الأدوات، والدروس العملية لتسريع رحلتك في النشر
          الذاتي على Amazon Kindle Direct Publishing. صممنا هذا الدليل ليجمع
          كل ما تحتاجه، من اختيار النيتش المناسب وحتى إدارة الحملات الإعلانية.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-end gap-4">
          <Link
            href="https://kdp.amazon.com/ar_AE/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-2xl bg-sky-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-sky-500/40 transition hover:bg-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-300"
          >
            ابدأ التسجيل في KDP
          </Link>
          <Link
            href="#search"
            className="inline-flex items-center justify-center rounded-2xl border border-sky-300/50 px-6 py-3 text-base font-semibold text-sky-100 transition hover:border-sky-200 hover:bg-sky-200/10 focus:outline-none focus:ring-4 focus:ring-sky-300/40"
          >
            استكشف الموارد
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-6 pb-24 md:px-12">
        <section className="grid gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-sky-500/30 bg-gradient-to-br from-sky-500/20 via-slate-900/60 to-slate-900/90 p-8 text-right shadow-lg shadow-sky-900/40"
            >
              <p className="text-3xl font-bold text-sky-100 md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm text-sky-200/80">{stat.label}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-10 shadow-inner shadow-slate-950/60">
            <h2 className="text-2xl font-semibold text-white">
              خريطة طريق مبسطة لنجاحك على KDP
            </h2>
            <p className="text-sm leading-7 text-slate-300">
              أعددنا هذه الخريطة المختصرة لتغطي مراحل العمل الأساسية قبل وبعد
              نشر كتابك. طبّق كل خطوة ودوّن الملاحظات لاختبار ما يناسب سوقك.
            </p>
            <ol className="flex flex-col gap-5">
              {roadmap.map((item, index) => (
                <li
                  key={item.title}
                  className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-lg font-bold text-sky-300">
                      {index + 1}.
                    </span>
                    <h3 className="text-lg font-semibold text-slate-100">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-10">
            <h2 className="text-2xl font-semibold text-white">
              إشارات سوق مباشرة
            </h2>
            <ul className="flex flex-col gap-5 text-sm leading-7 text-slate-300">
              <li>
                • فئة كتب النشاط للأطفال شهدت نمواً بنسبة 28٪ خلال 2023، مع
                الطلب الأكبر على المحتوى ثنائي اللغة.
              </li>
              <li>
                • الكتب التي تحتوي على وصف مكون من 250-300 كلمة تحصل على معدل
                تحويل أعلى بـ 19٪ من المتوسط.
              </li>
              <li>
                • جمهور الشرق الأوسط يفضل أسعاراً بين 2.99$ و5.99$ لكتب المحتوى
                المنخفض والمتوسط.
              </li>
              <li>
                • حملات Amazon Ads ذات ميزانية يومية 10$ تحقق أفضل توازن بين
                الظهور والمبيعات للكتب الجديدة.
              </li>
            </ul>
            <Link
              href="https://kdp.amazon.com/en_US/help/topic/G201834340"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center rounded-2xl border border-sky-300/40 px-4 py-2 text-sm font-medium text-sky-100 transition hover:border-sky-200 hover:bg-sky-200/10 focus:outline-none focus:ring-4 focus:ring-sky-300/30"
            >
              مراجعة سياسات المحتوى الحالية ↗
            </Link>
          </div>
        </section>

        <div id="search" className="scroll-mt-24">
          <SearchExperience />
        </div>

        <section className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-white">
              حساب أرباح سريع (تقديري)
            </h2>
            <p className="text-sm leading-7 text-slate-300">
              استخدم المعادلة التالية لتقدير أرباحك:{" "}
              <span className="whitespace-nowrap font-semibold text-sky-200">
                (سعر الكتاب - تكلفة الطباعة) × نسبة حقوق الملكية × عدد النسخ
                المباعة
              </span>
              . معظم الناشرين يختبرون تسعيرين مختلفين خلال أول 30 يوماً.
            </p>
            <p className="text-sm leading-7 text-slate-300">
              إذا سعّرت كتابك بـ 4.99$ وتكلفة الطباعة 2.15$ واخترت نسبة 60٪،
              فأنت تحقق تقريباً{" "}
              <span className="font-semibold text-sky-200">
                1.71$ لكل نسخة مطبوعة
              </span>
              . استهدف بيع 10 نسخ يومياً لتحصد 513$ شهرياً.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-white">
              أسئلة متكررة سريعة
            </h2>
            <dl className="flex flex-col gap-4 text-sm leading-7 text-slate-300">
              <div>
                <dt className="font-semibold text-sky-200">
                  هل أحتاج شركة رسمية للنشر؟
                </dt>
                <dd>
                  ليس بالضرورة. يمكنك استخدام حساب فردي، لكن فتح شركة يساعد في
                  تنظيم الضرائب وحماية العلامات التجارية.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-sky-200">
                  كيف أتجنب إيقاف الحساب؟
                </dt>
                <dd>
                  تجنب المحتوى المنسوخ، احرص على امتلاك الحقوق للصور والنصوص،
                  وتابع تحديثات سياسات المحتوى بشكل دوري.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-sky-200">
                  ما أفضل صيغة للملف الداخلي؟
                </dt>
                <dd>
                  ملفات PDF المجهزة بخاصية CMYK للطباعة، مع هوامش آمنة 0.5 إنش،
                  هي الأكثر توافقاً مع KDP.
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-center text-xs text-slate-500 md:flex-row md:px-12 md:text-right">
          <p>
            © {new Date().getFullYear()} مركز بحث KDP. تم الإنشاء لدعم الناشرين
            العرب.
          </p>
          <Link
            href="https://kdp.amazon.com/help/topic/G200735480"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-200 transition hover:text-sky-100"
          >
            شاهد أحدث أخبار KDP ↗
          </Link>
        </div>
      </footer>
    </div>
  );
}

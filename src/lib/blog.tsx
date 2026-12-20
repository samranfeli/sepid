import { ReactNode } from "react";

export type BlogPost = {
  slug: string;
  title: string;
  tag: string;
  excerpt: string;
  date: string; // ISO
  image: string;
  sections?: { heading: string; body: ReactNode; }[];
  content?: ReactNode;
};

export const blogPosts: BlogPost[] = [
    {
    slug: "مقایسه-انواع-شرکت-و-موسسه",
    title: "مقایسه شرکت با مسئولیت محدود، شرکت سهامی خاص و مؤسسه غیرتجاری",
    tag: "ثبت انواع شرکت",
    excerpt:
      "در ایران، اشخاص حقیقی برای انجام فعالیت‌های اقتصادی، تجاری، خدماتی، فرهنگی و تخصصی می‌توانند با توجه به نوع فعالیت و اهداف خود، یکی از قالب‌های حقوقی شرکت با مسئولیت محدود، شرکت سهامی خاص یا مؤسسه غیرتجاری و ... را انتخاب کنند",
    date: "2026-11-10",
    image: "/images/legal-contract-signature.jpg",

    content: <div className="text-[15.5px] leading-[1.95] text-ink-soft">

    <p className="my-4 text-base leading-8 text-slate-700">در ایران، اشخاص حقیقی برای انجام فعالیت‌های اقتصادی، تجاری، خدماتی، فرهنگی و تخصصی می‌توانند با توجه به نوع فعالیت و اهداف خود، یکی از قالب‌های حقوقی شرکت با مسئولیت محدود، شرکت سهامی خاص یا مؤسسه غیرتجاری و ... را انتخاب کنند.</p>
    <p className="my-4 text-base leading-8 text-slate-700">هر یک از این شخصیت‌های حقوقی از نظر تعداد مؤسسان، حداقل سرمایه، نحوه تأمین سرمایه، مسئولیت اعضا، ساختار مدیریتی و شرایط قانونی ثبت، ویژگی‌های متفاوتی دارند.</p>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">مقایسه شرکت با مسئولیت محدود، سهامی خاص و مؤسسه غیرتجاری</h2>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
    <table className="w-full min-w-[720px] border-collapse text-right text-sm">
      <thead className="bg-sage-tint text-slate-900">
        <tr><th className="border-b border-slate-200 px-4 py-3 font-bold">ویژگی</th><th className="border-b border-slate-200 px-4 py-3 font-bold">مسئولیت محدود</th><th className="border-b border-slate-200 px-4 py-3 font-bold">سهامی خاص</th><th className="border-b border-slate-200 px-4 py-3 font-bold">مؤسسه غیرتجاری</th></tr>
      </thead>
      <tbody className="divide-y divide-slate-200">
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">حداقل تعداد اعضا</th><td className="px-4 py-3 align-top leading-7">۲ نفر</td><td className="px-4 py-3 align-top leading-7">۳ سهامدار</td><td className="px-4 py-3 align-top leading-7">معمولاً ۲ نفر</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">حداکثر تعداد اعضا</th><td className="px-4 py-3 align-top leading-7">محدودیت عمومی ندارد</td><td className="px-4 py-3 align-top leading-7">محدودیت عمومی ندارد</td><td className="px-4 py-3 align-top leading-7">محدودیت عمومی ندارد</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">حداقل سرمایه قانونی</th><td className="px-4 py-3 align-top leading-7">۱ میلیون ریال</td><td className="px-4 py-3 align-top leading-7">۱ میلیون ریال</td><td className="px-4 py-3 align-top leading-7">—</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">افتتاح حساب بانکی</th><td className="px-4 py-3 align-top leading-7">پرداخت کامل سرمایه نقدی الزامی است؛ گواهی بانکی تابع رویه ثبت</td><td className="px-4 py-3 align-top leading-7">الزامی برای تودیع حداقل ۳۵٪ سرمایه نقدی</td><td className="px-4 py-3 align-top leading-7">اصولاً الزامی نیست</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">تقسیم سرمایه</th><td className="px-4 py-3 align-top leading-7">سهم‌الشرکه</td><td className="px-4 py-3 align-top leading-7">سهام</td><td className="px-4 py-3 align-top leading-7">طبق اساسنامه</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">بازرس</th><td className="px-4 py-3 align-top leading-7">اصولاً الزامی نیست</td><td className="px-4 py-3 align-top leading-7">بازرس اصلی و علی‌البدل الزامی است</td><td className="px-4 py-3 align-top leading-7">تابع مقررات و الزامات موضوع فعالیت</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">مسئولیت اعضا</th><td className="px-4 py-3 align-top leading-7">تا میزان سهم‌الشرکه</td><td className="px-4 py-3 align-top leading-7">تا میزان مبلغ اسمی سهام</td><td className="px-4 py-3 align-top leading-7">تابع ساختار حقوقی و تعهدات</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">فعالیت تجاری</th><td className="px-4 py-3 align-top leading-7">مجاز</td><td className="px-4 py-3 align-top leading-7">مجاز</td><td className="px-4 py-3 align-top leading-7">موضوع اصلی آن غیرتجاری است</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">امکان کسب درآمد</th><td className="px-4 py-3 align-top leading-7">بله</td><td className="px-4 py-3 align-top leading-7">بله</td><td className="px-4 py-3 align-top leading-7">در مؤسسه انتفاعی بله</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">امکان تقسیم سود</th><td className="px-4 py-3 align-top leading-7">بله</td><td className="px-4 py-3 align-top leading-7">بله</td><td className="px-4 py-3 align-top leading-7">در مؤسسه انتفاعی با رعایت اساسنامه بله</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">امکان شرکت در مناقصات</th><td className="px-4 py-3 align-top leading-7">با رعایت شرایط مناقصه</td><td className="px-4 py-3 align-top leading-7">با رعایت شرایط مناقصه</td><td className="px-4 py-3 align-top leading-7">بسته به موضوع و شرایط مناقصه</td></tr>
      </tbody>
    </table>
    </div>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">تفاوت در تعداد اعضا و مؤسسان</h2>
    <p className="my-4 text-base leading-8 text-slate-700">یکی از مهم‌ترین تفاوت‌های این سه شخصیت حقوقی، تعداد افرادی است که برای تأسیس آن‌ها موردنیاز است.</p>

    <h3 className="mt-8 mb-3 text-xl font-bold text-slate-800">شرکت با مسئولیت محدود</h3>
    <ul className="my-4 list-disc space-y-2 pr-6 text-slate-700 marker:text-blue-600">
      <li>حداقل ۲ شریک برای تأسیس لازم است.</li>
      <li>شرکا می‌توانند اشخاص حقیقی یا حقوقی باشند.</li>
      <li>محدودیت عمومی برای حداکثر تعداد شرکا وجود ندارد.</li>
      <li>شرکا می‌توانند از میان خود یا خارج از شرکت، یک یا چند مدیر انتخاب کنند.</li>
    </ul>

    <h3 className="mt-8 mb-3 text-xl font-bold text-slate-800">شرکت سهامی خاص</h3>
    <ul className="my-4 list-disc space-y-2 pr-6 text-slate-700 marker:text-blue-600">
      <li>حداقل ۳ سهامدار برای تأسیس لازم است.</li>
      <li>شرکت باید حداقل ۳ عضو هیئت‌مدیره داشته باشد.</li>
      <li>انتخاب یک بازرس اصلی و یک بازرس علی‌البدل الزامی است.</li>
      <li>مدیران باید از میان سهامداران انتخاب شوند.</li>
      <li>بازرسین نباید مشمول ممنوعیت‌های قانونی باشند.</li>
    </ul>
    <p className="my-4 text-base leading-8 text-slate-700">بنابراین برای تشکیل شرکت سهامی خاص، حداقل ۵ جایگاه در نظر گرفته می‌شود: سه سهامدار، یک بازرس اصلی و یک بازرس علی‌البدل. این جایگاه‌ها از نظر قانونی مستقل‌اند و بازرس نمی‌تواند هم‌زمان عضو هیئت‌مدیره باشد.</p>

    <h3 className="mt-8 mb-3 text-xl font-bold text-slate-800">مؤسسه غیرتجاری</h3>
    <ul className="my-4 list-disc space-y-2 pr-6 text-slate-700 marker:text-blue-600">
      <li>معمولاً حداقل ۲ مؤسس برای ثبت نیاز دارد.</li>
      <li>مؤسسان می‌توانند اشخاص حقیقی یا حقوقی باشند.</li>
      <li>تعداد مدیران و ارکان مؤسسه براساس اساسنامه تعیین می‌شود.</li>
      <li>الزام عمومی به داشتن بازرس اصلی و علی‌البدل مشابه شرکت سهامی خاص وجود ندارد.</li>
    </ul>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">سرمایه اولیه ثبت</h2>
    <h3 className="mt-8 mb-3 text-xl font-bold text-slate-800">شرکت با مسئولیت محدود</h3>
    <p className="my-4 text-base leading-8 text-slate-700"><strong>حداقل ۱ میلیون ریال</strong></p>
    <ul className="my-4 list-disc space-y-2 pr-6 text-slate-700 marker:text-blue-600">
      <li>تمام سرمایه نقدی باید در زمان تأسیس پرداخت شود.</li>
      <li>سهم‌الشرکه غیرنقدی باید تقویم و به شرکت تسلیم شود.</li>
      <li>میزان سهم‌الشرکه هر شریک باید در شرکت‌نامه مشخص شود.</li>
    </ul>

    <h3 className="mt-8 mb-3 text-xl font-bold text-slate-800">شرکت سهامی خاص</h3>
    <p className="my-4 text-base leading-8 text-slate-700"><strong>حداقل ۱ میلیون ریال</strong></p>
    <ul className="my-4 list-disc space-y-2 pr-6 text-slate-700 marker:text-blue-600">
      <li>تمام سرمایه شرکت باید توسط سهامداران تعهد شود.</li>
      <li>حداقل ۳۵ درصد سرمایه نقدی باید در زمان تأسیس پرداخت شود.</li>
      <li>باقی‌مانده سرمایه تعهدشده باید مطابق مقررات قانونی و مهلت‌های مربوط پرداخت شود.</li>
      <li>سرمایه غیرنقدی باید ارزیابی و تسلیم شود.</li>
    </ul>

    <h3 className="mt-8 mb-3 text-xl font-bold text-slate-800">مؤسسه غیرتجاری</h3>
    <p className="my-4 text-base leading-8 text-slate-700">میزان سرمایه اولیه در اساسنامه و مدارک تأسیس درج می‌شود و مؤسسان می‌توانند متناسب با اهداف و موضوع فعالیت مؤسسه آن را تعیین کنند.</p>
    <p className="my-4 text-base leading-8 text-slate-700"><strong>نکته مهم:</strong> در موضوعاتی که فعالیت مؤسسه نیازمند مجوز تخصصی است، ممکن است مرجع صادرکننده مجوز شرایط مالی یا سرمایه‌ای جداگانه‌ای تعیین کرده باشد.</p>
    <p className="my-4 text-base leading-8 text-slate-700"><strong>نکته:</strong> از سال ۱۴۰۴، فرایند افتتاح حساب شرکت‌های در شرف تأسیس و تأیید پرداخت سرمایه به شکل الکترونیکی و از طریق تبادل اطلاعات سامانه‌ای بانک مرکزی و سازمان ثبت انجام می‌شود. بنابراین نباید گواهی کاغذی بانکی را الزام عمومی فرایند فعلی معرفی کرد.</p>
    <p className="my-4 text-base leading-8 text-slate-700"><strong>نکته:</strong> حداقل سرمایه قانونی لزوماً سرمایه مناسب برای شروع فعالیت نیست و شرایط مجوزهای تخصصی ممکن است الزامات بیشتری داشته باشد.</p>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">میزان مسئولیت شرکا و مؤسسان</h2>
    <p className="my-4 text-base leading-8 text-slate-700">یکی از مهم‌ترین معیارهای انتخاب نوع شرکت، میزان مسئولیت قانونی اعضا در قبال بدهی‌ها و تعهدات شخصیت حقوقی است.</p>
    <h3 className="mt-8 mb-3 text-xl font-bold text-slate-800">شرکت با مسئولیت محدود</h3>
    <p className="my-4 text-base leading-8 text-slate-700">در این نوع شرکت، مسئولیت هر شریک در قبال بدهی‌ها و تعهدات شرکت اصولاً به میزان سرمایه‌ای است که در شرکت دارد. دارایی شخصی شرکا صرفاً به دلیل شریک بودن، مسئول پرداخت بدهی شرکت نخواهد بود.</p>
    <h3 className="mt-8 mb-3 text-xl font-bold text-slate-800">شرکت سهامی خاص</h3>
    <p className="my-4 text-base leading-8 text-slate-700">در شرکت سهامی خاص نیز مسئولیت هر سهامدار محدود به مبلغ اسمی سهام اوست. به این معنی که سهامداران اصولاً بیش از مبلغ اسمی سهام خود مسئول بدهی‌های شرکت نیستند.</p>
    <h3 className="mt-8 mb-3 text-xl font-bold text-slate-800">مؤسسه غیرتجاری</h3>
    <p className="my-4 text-base leading-8 text-slate-700">مؤسسه غیرتجاری دارای شخصیت حقوقی مستقل است و باید مسئولیت اعضا، تعهدات مالی و نحوه اداره آن با توجه به مقررات مربوط و مفاد اساسنامه بررسی شود. نباید بدون بررسی نوع مؤسسه، مسئولیت اعضای آن را دقیقاً مشابه شرکت با مسئولیت محدود یا سهامی خاص دانست.</p>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">تفاوت در ساختار مدیریتی و انتخاب مدیران</h2>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
    <table className="w-full min-w-[720px] border-collapse text-right text-sm">
      <thead className="bg-sage-tint text-slate-900"><tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">موضوع</th><th className="border-b border-slate-200 px-4 py-3 font-bold">مسئولیت محدود</th><th className="border-b border-slate-200 px-4 py-3 font-bold">سهامی خاص</th><th className="border-b border-slate-200 px-4 py-3 font-bold">مؤسسه غیرتجاری</th></tr></thead>
      <tbody className="divide-y divide-slate-200">
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">تعداد مدیران</th><td className="px-4 py-3 align-top leading-7">یک یا چند نفر</td><td className="px-4 py-3 align-top leading-7">حداقل ۳ عضو هیئت‌مدیره</td><td className="px-4 py-3 align-top leading-7">طبق اساسنامه</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">انتخاب مدیر از خارج</th><td className="px-4 py-3 align-top leading-7">بله</td><td className="px-4 py-3 align-top leading-7">اعضای هیئت‌مدیره باید سهامدار باشند؛ مدیرعامل می‌تواند خارج از سهامداران باشد</td><td className="px-4 py-3 align-top leading-7">طبق اساسنامه</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">مدت مدیریت</th><td className="px-4 py-3 align-top leading-7">محدود یا نامحدود</td><td className="px-4 py-3 align-top leading-7">حداکثر ۲ سال برای اعضای هیئت‌مدیره</td><td className="px-4 py-3 align-top leading-7">طبق اساسنامه</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">بازرس</th><td className="px-4 py-3 align-top leading-7">اصولاً اختیاری</td><td className="px-4 py-3 align-top leading-7">الزامی</td><td className="px-4 py-3 align-top leading-7">تابع مقررات مربوط</td></tr>
      </tbody>
    </table>
    </div>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">تفاوت در موضوع فعالیت و زمینه‌های قابل ثبت</h2>
    <p className="my-4 text-base leading-8 text-slate-700">نوع شخصیت حقوقی باید با ماهیت فعالیتی که قرار است انجام شود، تناسب داشته باشد.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
    <table className="w-full min-w-[720px] border-collapse text-right text-sm">
      <thead className="bg-sage-tint text-slate-900"><tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">نوع فعالیت</th><th className="border-b border-slate-200 px-4 py-3 font-bold">مسئولیت محدود</th><th className="border-b border-slate-200 px-4 py-3 font-bold">سهامی خاص</th><th className="border-b border-slate-200 px-4 py-3 font-bold">مؤسسه غیرتجاری</th></tr></thead>
      <tbody className="divide-y divide-slate-200">
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">خرید و فروش کالا</th><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">اصولاً نامناسب</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">واردات و صادرات</th><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">اصولاً نامناسب</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">تولید و صنعت</th><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">اصولاً نامناسب</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">خدمات نرم‌افزاری و فناوری اطلاعات</th><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">بسته به ماهیت فعالیت</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">خدمات مشاوره‌ای</th><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">فعالیت آموزشی</th><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">فعالیت فرهنگی و هنری</th><td className="px-4 py-3 align-top leading-7">بسته به مجوز و موضوع</td><td className="px-4 py-3 align-top leading-7">بسته به مجوز و موضوع</td><td className="px-4 py-3 align-top leading-7">مناسب</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">امور پژوهشی و تحقیقاتی</th><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td><td className="px-4 py-3 align-top leading-7">مناسب</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">فعالیت تبلیغاتی</th><td className="px-4 py-3 align-top leading-7">بسته به مجوز و موضوع</td><td className="px-4 py-3 align-top leading-7">بسته به مجوز و موضوع</td><td className="px-4 py-3 align-top leading-7">بسته به مجوز و موضوع</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">امور خیریه</th><td className="px-4 py-3 align-top leading-7">معمولاً انتخاب مناسبی نیست</td><td className="px-4 py-3 align-top leading-7">معمولاً انتخاب مناسبی نیست</td><td className="px-4 py-3 align-top leading-7">مناسب</td></tr>
      </tbody>
    </table>
    </div>
    <p className="my-4 text-base leading-8 text-slate-700"><strong>نکته:</strong> مجاز بودن یک موضوع در اساسنامه به معنای امکان شروع فعالیت بدون مجوز نیست. برخی فعالیت‌ها نیازمند اخذ مجوز از مراجع ذی‌صلاح هستند.</p>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">تفاوت در مالیات و تکالیف قانونی</h2>
    <p className="my-4 text-base leading-8 text-slate-700">هر سه نوع شخصیت حقوقی پس از ثبت، دارای شخصیت حقوقی مستقل هستند و در صورت مشمول بودن، باید تکالیف مالیاتی و قانونی خود را انجام دهند.</p>
    <p className="my-4 text-base leading-8 text-slate-700">موارد مهم عبارت‌اند از:</p>
    <ul className="my-4 list-disc space-y-2 pr-6 text-slate-700 marker:text-blue-600">
      <li>تشکیل پرونده مالیاتی و انجام تکالیف مربوط به آن.</li>
      <li>دریافت و استفاده از شناسه‌های مالیاتی موردنیاز.</li>
      <li>ارائه اظهارنامه مالیاتی در مهلت قانونی.</li>
      <li>نگهداری اسناد و مدارک مالی و حسابداری.</li>
      <li>رعایت مقررات مربوط به صورتحساب الکترونیکی و سامانه مؤدیان، در موارد مشمول.</li>
      <li>رعایت تکالیف بیمه‌ای و قانون کار در صورت استخدام نیروی انسانی.</li>
    </ul>
    <p className="my-4 text-base leading-8 text-slate-700"><strong>نکته مهم:</strong> شرکت با مسئولیت محدود، سهامی خاص و مؤسسه غیرتجاری صرفاً به دلیل نوع شخصیت حقوقی، از معافیت مالیاتی متفاوتی برخوردار نمی‌شوند. وضعیت مالیاتی براساس نوع درآمد، فعالیت، شرایط قانونی و معافیت‌های قابل اعمال تعیین می‌شود.</p>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">کدام نوع شخصیت حقوقی برای شما مناسب‌تر است؟</h2>
    <p className="my-4 text-base leading-8 text-slate-700">انتخاب نوع شخصیت حقوقی باید براساس برنامه و اهداف بلندمدت فعالیت انجام شود.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
    <table className="w-full min-w-[720px] border-collapse text-right text-sm">
      <thead className="bg-sage-tint text-slate-900"><tr className="transition-colors hover:bg-slate-50"><th className="border-b border-slate-200 px-4 py-3 font-bold">شرایط متقاضی</th><th className="border-b border-slate-200 px-4 py-3 font-bold">پیشنهاد</th></tr></thead>
      <tbody className="divide-y divide-slate-200">
        <tr className="transition-colors hover:bg-slate-50"><td className="px-4 py-3 align-top leading-7">افرادی که قصد راه‌اندازی کسب‌وکار با حداقل دو شریک را دارند</td><td className="px-4 py-3 align-top leading-7">مسئولیت محدود</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><td className="px-4 py-3 align-top leading-7">افرادی که قصد انجام فعالیت‌های بازرگانی دارند</td><td className="px-4 py-3 align-top leading-7">مسئولیت محدود یا سهامی خاص</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><td className="px-4 py-3 align-top leading-7">افرادی که قصد واردات و صادرات دارند</td><td className="px-4 py-3 align-top leading-7">مسئولیت محدود یا سهامی خاص</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><td className="px-4 py-3 align-top leading-7">افرادی که به دنبال توسعه کسب‌وکار و افزایش سهامداران هستند</td><td className="px-4 py-3 align-top leading-7">سهامی خاص</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><td className="px-4 py-3 align-top leading-7">افرادی که قصد شرکت در پروژه‌ها و قراردادهای بزرگ را دارند</td><td className="px-4 py-3 align-top leading-7">سهامی خاص یا مسئولیت محدود، براساس شرایط قرارداد</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><td className="px-4 py-3 align-top leading-7">افرادی که قصد راه‌اندازی مؤسسه آموزشی دارند</td><td className="px-4 py-3 align-top leading-7">مؤسسه غیرتجاری</td></tr>
        <tr className="transition-colors hover:bg-slate-50"><td className="px-4 py-3 align-top leading-7">افرادی که قصد فعالیت فرهنگی، پژوهشی یا خیریه دارند</td><td className="px-4 py-3 align-top leading-7">مؤسسه غیرتجاری</td></tr>
      </tbody>
    </table>
    </div>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">جمع‌بندی</h2>
    <p className="my-4 text-base leading-8 text-slate-700">اگر هدف شما انجام فعالیت‌های اقتصادی، خرید و فروش، بازرگانی، تولید یا واردات و صادرات است، شرکت با مسئولیت محدود و سهامی خاص گزینه‌های اصلی محسوب می‌شوند.</p>
    <p className="my-4 text-base leading-8 text-slate-700">اگر به دنبال راه‌اندازی یک مجموعه آموزشی، فرهنگی، علمی، پژوهشی یا خدماتی با ماهیت غیرتجاری هستید، مؤسسه غیرتجاری می‌تواند انتخاب مناسبی باشد.</p>

    <h2 className="mt-12 mb-5 border-r-4 border-blue-600 pr-4 text-2xl font-bold text-slate-900">منابع قانونی</h2>
    <ul className="my-4 list-disc space-y-2 pr-6 text-slate-700 marker:text-blue-600">
      <li>مواد ۹۴ تا ۱۱۵ قانون تجارت: شرکت با مسئولیت محدود.</li>
      <li>مواد ۱ تا ۲۱ و ۱۰۷ به بعد لایحه اصلاحی قانون تجارت: شرکت سهامی.</li>
      <li>مواد ۵۸۴ و ۵۸۵ قانون تجارت و آیین‌نامه اصلاحی ثبت تشکیلات و مؤسسات غیرتجاری: مؤسسات غیرتجاری.</li>
    </ul>
  </div>   
  },











  {
    slug: "مدت-زمان-ثبت-شرکت",
    title: "ثبت شرکت چقدر طول می‌کشد؟ مراحل گام‌به‌گام",
    tag: "ثبت شرکت",
    excerpt:
      "از انتخاب نام تا دریافت آگهی تاسیس، در این مقاله زمان‌بندی واقعی هر مرحله ثبت شرکت را بررسی می‌کنیم.",
    date: "2026-09-15",
    image: "/images/legal-contract-signature.jpg",
    sections: [
      {
        heading: "چرا زمان ثبت شرکت متفاوت است؟",
        body: "زمان ثبت شرکت به عواملی مثل نوع شرکت، کامل بودن مدارک و حجم کاری اداره ثبت شرکت‌ها بستگی دارد. با این حال می‌توان یک بازه زمانی واقعی برای هر مرحله در نظر گرفت تا برنامه‌ریزی دقیق‌تری داشته باشید."
      },
      {
        heading: "مرحله اول: تعیین نام و استعلام",
        body: [
          "انتخاب و استعلام نام شرکت معمولاً ۱ تا ۳ روز کاری زمان می‌برد. در این مرحله باید از نامی استفاده کنید که پیش‌تر توسط شرکت دیگری ثبت نشده باشد و با موضوع فعالیت شما همخوانی داشته باشد.",
        ],
      },
      {
        heading: "مرحله دوم: تنظیم مدارک و اساسنامه",
        body: [
          "تهیه اساسنامه، اظهارنامه و صورت‌جلسات معمولاً ۱ تا ۲ روز کاری طول می‌کشد، به‌خصوص اگر مدارک شرکا از قبل آماده باشد و نیازی به اصلاح نداشته باشد.",
        ],
      },
      {
        heading: "مرحله سوم: بررسی کارشناسی و ثبت نهایی",
        body: [
          "پس از ارسال مدارک، اداره ثبت شرکت‌ها آن‌ها را بررسی می‌کند. این مرحله معمولاً ۳ تا ۷ روز کاری زمان می‌برد و در صورت نقص مدارک ممکن است طولانی‌تر شود.",
        ],
      },
      {
        heading: "جمع‌بندی",
        body: [
          "به‌طور کلی، ثبت شرکت با مسئولیت محدود بین ۷ تا ۱۰ روز کاری و ثبت شرکت سهامی خاص بین ۱۰ تا ۱۵ روز کاری زمان می‌برد. آماده بودن مدارک از همان ابتدا، بیشترین تاثیر را در کوتاه شدن این زمان دارد.",
        ],
      },
    ],
  },
  {
    slug: "تفاوت-مسئولیت-محدود-و-سهامی-خاص",
    title: "تفاوت شرکت با مسئولیت محدود و سهامی خاص؛ کدام را انتخاب کنیم؟",
    tag: "راهنما",
    excerpt:
      "دو گزینه رایج برای ثبت شرکت در ایران را از نظر ساختار، مسئولیت و الزامات قانونی مقایسه می‌کنیم.",
    date: "2026-09-10",
    image: "/images/handshake-office.jpg",
    sections: [
      {
        heading: "ساختار سهامداری",
        body: [
          "در شرکت با مسئولیت محدود، سرمایه به «سهم‌الشرکه» تقسیم می‌شود و نقل و انتقال آن نیاز به رضایت اکثریت شرکا دارد. در شرکت سهامی خاص، سرمایه به «سهام» تقسیم شده و انتقال آن ساده‌تر و رسمی‌تر است.",
        ],
      },
      {
        heading: "میزان مسئولیت شرکا",
        body: [
          "در هر دو نوع شرکت، مسئولیت شرکا محدود است؛ اما در مسئولیت محدود، مسئولیت هر شریک به میزان سهم‌الشرکه او و در سهامی خاص، به میزان ارزش اسمی سهامش محدود می‌شود.",
        ],
      },
      {
        heading: "الزامات قانونی و اداری",
        body: [
          "شرکت سهامی خاص نیازمند حداقل ۳ سهامدار، ۲ بازرس قانونی و برگزاری منظم مجامع است. شرکت با مسئولیت محدود ساختار ساده‌تری دارد و برای اغلب کسب‌وکارهای کوچک و متوسط کافی است.",
        ],
      },
      {
        heading: "کدام گزینه برای شما مناسب‌تر است؟",
        body: [
          "اگر به دنبال ساده‌ترین و سریع‌ترین مسیر برای شروع کسب‌وکار هستید، مسئولیت محدود گزینه مناسبی است. اگر قصد جذب سرمایه‌گذار یا ساختار سهامداری رسمی‌تر دارید، سهامی خاص را در نظر بگیرید.",
        ],
      },
    ],
  },
  {
    slug: "مدارک-ثبت-برند",
    title: "مدارک لازم برای ثبت برند در ایران",
    tag: "ثبت برند",
    excerpt:
      "پیش از شروع فرآیند ثبت برند، این مدارک را آماده کنید تا روند کار سریع‌تر و بدون وقفه پیش برود.",
    date: "2026-09-05",
    image: "/images/notebook-laptop-workspace.jpg",
    sections: [
      {
        heading: "مدارک هویتی مالک برند",
        body: [
          "کپی کارت ملی مالک، در صورت ثبت به نام شخص حقیقی، یا روزنامه رسمی تاسیس شرکت در صورت ثبت به نام شخص حقوقی، اولین مدرک مورد نیاز است.",
        ],
      },
      {
        heading: "طرح یا لوگوی برند",
        body: [
          "اگر برند شما شامل یک طرح یا لوگوی خاص است، تصویر باکیفیت آن باید همراه اظهارنامه ارسال شود. برندهای صرفاً نوشتاری (کلمه‌ای) به این تصویر نیاز ندارند.",
        ],
      },
      {
        heading: "تعیین طبقه فعالیت",
        body: [
          "هر برند باید بر اساس طبقه‌بندی بین‌المللی نیس (Nice Classification) در یک یا چند طبقه فعالیت ثبت شود. انتخاب درست طبقه، تاثیر مستقیمی بر میزان محافظت قانونی از برند شما دارد.",
        ],
      },
      {
        heading: "چرا استعلام اولیه مهم است؟",
        body: [
          "پیش از ارسال اظهارنامه، بررسی می‌کنیم که نام یا لوگوی مشابهی پیش‌تر ثبت نشده باشد؛ این کار احتمال رد شدن درخواست را به‌طور قابل توجهی کاهش می‌دهد.",
        ],
      },
    ],
  },
  {
    slug: "هزینه-های-ثبت-شرکت",
    title: "هزینه‌های ثبت شرکت: چه مواردی را باید در نظر بگیرید؟",
    tag: "ثبت شرکت",
    excerpt:
      "هزینه ثبت شرکت فقط شامل تعرفه دولتی نیست؛ در این مقاله تمام اجزای هزینه را شفاف بررسی می‌کنیم.",
    date: "2026-08-28",
    image: "/images/notebook-desk.jpg",
    sections: [
      {
        heading: "هزینه‌های دولتی ثبت",
        body: [
          "شامل حق‌الثبت اداره ثبت شرکت‌ها و هزینه درج آگهی در روزنامه رسمی است. این مبالغ توسط نهادهای دولتی تعیین می‌شود و ثابت نیست.",
        ],
      },
      {
        heading: "هزینه‌های جانبی",
        body: [
          "پلمپ دفاتر قانونی، اخذ کد اقتصادی و برخی مجوزهای مرتبط با موضوع فعالیت، از جمله هزینه‌های جانبی هستند که بسته به نوع کسب‌وکار متفاوت‌اند.",
        ],
      },
      {
        heading: "هزینه خدمات مشاوره و پیگیری",
        body: [
          "اگر فرآیند را از طریق یک مشاور یا موسسه ثبتی انجام می‌دهید، هزینه خدمات ایشان برای تنظیم مدارک، پیگیری اداری و رفع نواقص احتمالی جداگانه محاسبه می‌شود.",
        ],
      },
      {
        heading: "جمع‌بندی",
        body: [
          "برای برآورد دقیق هزینه، بهتر است بر اساس نوع شرکت، سرمایه اولیه و موضوع فعالیت خود مشاوره بگیرید؛ چرا که این عوامل مستقیماً روی مبلغ نهایی تاثیر می‌گذارند.",
        ],
      },
    ],
  },
  {
    slug: "اشتباهات-رایج-ثبت-شرکت",
    title: "اشتباهات رایج هنگام ثبت شرکت که باید از آن‌ها اجتناب کرد",
    tag: "راهنما",
    excerpt:
      "بسیاری از تاخیرها و مشکلات بعد از ثبت شرکت، ریشه در چند اشتباه رایج و قابل‌پیشگیری دارند.",
    date: "2026-08-22",
    image: "/images/legal-contract-signature.jpg",
    sections: [
      {
        heading: "انتخاب نام نامناسب یا تکراری",
        body: [
          "انتخاب نامی که قبلاً ثبت شده یا با ضوابط فرهنگستان زبان مطابقت ندارد، باعث رد شدن استعلام و از دست رفتن زمان می‌شود.",
        ],
      },
      {
        heading: "مشخص نبودن دقیق موضوع فعالیت",
        body: [
          "موضوع فعالیت باید شفاف و کامل نوشته شود؛ در غیر این صورت ممکن است در آینده برای گرفتن مجوزهای مرتبط یا افتتاح حساب بانکی با مشکل مواجه شوید.",
        ],
      },
      {
        heading: "انتخاب نوع شرکت نامناسب",
        body: [
          "انتخاب عجولانه بین مسئولیت محدود و سهامی خاص بدون در نظر گرفتن برنامه‌های آینده کسب‌وکار، می‌تواند بعداً هزینه و زمان تغییر نوع شرکت را تحمیل کند.",
        ],
      },
      {
        heading: "ارسال مدارک ناقص",
        body: [
          "امضای ناقص، مغایرت اطلاعات هویتی یا نداشتن آدرس قانونی مشخص، از رایج‌ترین دلایل بازگشت پرونده از سوی اداره ثبت شرکت‌هاست.",
        ],
      },
      {
        heading: "عدم مشورت پیش از تغییرات آینده",
        body: [
          "بسیاری از تصمیمات اولیه مثل تعیین سهام یا اعضای هیئت‌مدیره، در تغییرات بعدی هزینه‌بر می‌شوند؛ مشورت با یک کارشناس از همان ابتدا این هزینه‌ها را کاهش می‌دهد.",
        ],
      },
    ],
  },
  {
    slug: "موسسه-غیرتجاری-چیست",
    title: "ثبت شرکت غیرتجاری (موسسه) چیست و چه تفاوتی با شرکت تجاری دارد؟",
    tag: "ثبت شرکت",
    excerpt:
      "برای فعالیت‌های فرهنگی، آموزشی یا خیریه، موسسه غیرتجاری معمولاً گزینه مناسب‌تری نسبت به شرکت تجاری است.",
    date: "2026-08-15",
    image: "/images/office-towers.jpg",
    sections: [
      {
        heading: "تعریف موسسه غیرتجاری",
        body: [
          "موسسه غیرتجاری، شخصیت حقوقی است که برای اهداف غیرانتفاعی یا فعالیت‌های فرهنگی، علمی، آموزشی و خیریه ثبت می‌شود و هدف اصلی آن کسب سود میان اعضا نیست.",
        ],
      },
      {
        heading: "تفاوت با شرکت تجاری",
        body: [
          "برخلاف شرکت‌های تجاری که برای فعالیت اقتصادی و کسب سود ثبت می‌شوند، موسسه غیرتجاری معمولاً برای اهداف غیرانتفاعی یا نیمه‌انتفاعی تشکیل می‌شود و از نظر مالیاتی و اداری قواعد متفاوتی دارد.",
        ],
      },
      {
        heading: "چه کسانی به این نوع نیاز دارند؟",
        body: [
          "آموزشگاه‌های آزاد، مراکز مشاوره، انجمن‌های صنفی و خیریه‌ها از جمله نهادهایی هستند که معمولاً در قالب موسسه غیرتجاری فعالیت می‌کنند.",
        ],
      },
      {
        heading: "مراحل ثبت",
        body: [
          "مراحل ثبت مشابه شرکت‌های تجاری است: تعیین نام و موضوع فعالیت، تنظیم اساسنامه متناسب با نوع موسسه، و ثبت نهایی در اداره ثبت شرکت‌ها؛ با این تفاوت که برخی موضوعات نیازمند مجوز از نهاد ذی‌ربط نیز هستند.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getSortedPosts() {
  return [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

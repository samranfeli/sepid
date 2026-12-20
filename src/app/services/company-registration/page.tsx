import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CtaBanner } from "@/components/CtaBanner";
import { CheckIcon } from "@/components/icons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import {
  postRegistrationSteps,
  registrationBenefits,
  registrationDocuments,
  registrationFaq,
  registrationSteps,
  registrationWhyUs,
  unregisteredRisks,
} from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ثبت شرکت",
  description: "راهنمای انتخاب نوع شرکت مناسب برای کسب‌وکار شما — مسئولیت محدود، سهامی خاص، موسسه غیرتجاری و موضوعات نیازمند مجوز.",
};

export default function CompanyRegistrationPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(
          [
            { label: "خانه", href: "/" },
            { label: "ثبت شرکت", href: "/services/company-registration" },
          ],
          site.url,
        )}
      />
      {/* <JsonLd data={faqPageSchema([...registrationFaq])} /> */}

      <Breadcrumb
        items={[{ label: "خانه", href: "/" }, { label: "ثبت شرکت" }]}
      />

      {/* Hero */}
      <section className="bg-sage-tint pb-14 pt-6 sm:pb-16">
        <Container className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-sage">
              ثبت شرکت
            </span>
            <h1 className="mb-3 mt-4 max-w-[22ch] text-[28px] font-extrabold leading-tight sm:text-[42px]">
              چرا شرکت ثبت کنیم؟
            </h1>
            <p className="max-w-[62ch] text-[16.5px] leading-[1.9] text-ink-soft">
              ثبت شرکت، اولین قدم برای تبدیل یک فعالیت حرفه‌ای به یک کسب‌وکار
              رسمی و قابل اعتماد است. با ثبت شرکت، فعالیت شما چارچوب قانونی پیدا
              می‌کند، امکان عقد قراردادهای رسمی، شرکت در مناقصات و مزایده‌ها،
              دریافت مجوزها، ایجاد حساب بانکی شرکتی و توسعه فعالیت‌های تجاری
              فراهم می‌شود. اما ثبت شرکت فقط تکمیل چند فرم و دریافت یک آگهی
              نیست؛ انتخاب نوع شرکت، موضوع فعالیت، نام شرکت و تنظیم صحیح مدارک،
              تأثیر مستقیمی بر مسیر آینده کسب‌وکار شما دارد.
              <br />
              ما در کنار شما هستیم تا فرآیند ثبت شرکت و امور ثبتی را از مشاوره و
              بررسی مدارک تا ثبت نهایی و تحویل مستندات، دقیق و حرفه‌ای انجام
              دهید.
              <br />
              <span className="font-semibold text-ink">
                از تصمیم برای شروع کسب‌وکار تا ثبت رسمی آن، همراه شما هستیم.
              </span>
            </p>

            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex rounded-full bg-terracotta px-7 py-3.5 text-[15px] font-semibold text-[#2A1608] hover:bg-terracotta-dark"
            >
              مشاوره رایگان همین حالا
            </a>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-[22px] shadow-[0_18px_40px_-20px_rgba(32,36,31,0.4)] sm:aspect-16/11">
            <Image
              src="/images/legal-contract-signature.jpg"
              alt="تنظیم مدارک ثبت شرکت"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="grid items-start gap-11 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="mb-4 text-[22px] font-extrabold">
                مراحل ثبت شرکت
              </h2>
              <p className="mb-7">
                ثبت شرکت فقط به معنای تکمیل فرم‌های سامانه نیست؛ انتخاب صحیح نوع
                شرکت، موضوع فعالیت، نام، سرمایه و ساختار مدیریتی می‌تواند در
                مسیر آینده کسب‌وکار شما تأثیرگذار باشد. ما از مشاوره و بررسی
                شرایط اولیه تا ثبت درخواست در سامانه کاتب، پیگیری پرونده و
                دریافت آگهی تأسیس در کنار شما هستیم.
              </p>

              <div className="flex flex-col">
                {registrationSteps.map((step, i) => (
                  <div
                    key={step.title}
                    className="relative flex gap-5 pb-8 last:pb-0"
                  >
                    {i < registrationSteps.length - 1 && (
                      <span
                        className="absolute right-5 top-10 bottom-0 w-0.5 bg-line"
                        aria-hidden
                      />
                    )}
                    <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage font-extrabold tabular-nums text-[#F3F1E9]">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="mb-1.5 text-[16.5px] font-bold">
                        {step.title}
                      </h4>
                      <p className="text-[14.5px] leading-[1.8] text-ink-soft">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-5 text-[22px] font-extrabold">
                مدارک و اطلاعات مورد نیاز
              </h2>
              
              <div className="rounded-2xl p-6 border border-line bg-surface">
                <p className="mb-5 text-[14.5px] leading-[1.8] text-ink-soft font-semibold">
                  برای شروع فرآیند، معمولاً اطلاعات و مدارک زیر مورد نیاز است:
                </p>
                <ul className="pr-4 flex flex-col gap-3 mb-5">
                  {registrationDocuments.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="rounded-full w-2 h-2 bg-neutral-400 mt-1" />
                      <span className="text-[14px] leading-[1.5] text-ink-soft">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                {/* <h5 className="font-semibold text-lg"> اگر مؤسسین اشخاص حقوقی باشند </h5> */}
                <p className="mb-3 text-[14.5px] leading-[1.8] text-ink-soft font-semibold">
                  اگر یکی از مؤسسین، شرکت یا مؤسسه دیگری باشد، علاوه بر مدارک فوق،
                  معمولاً مدارک زیر نیز لازم است:
                </p>

                <ul className="pr-4 flex flex-col gap-3">
                  {[
                    "تصویر آگهی تأسیس شخص حقوقی.",
                    "تصویر آخرین آگهی تغییرات روزنامه رسمی.",
                    "اساسنامه شخص حقوقی.",
                    "مصوبه هیئت‌مدیره مبنی بر موافقت با مشارکت در تأسیس شخصیت حقوقی جدید.",
                    "معرفی‌نامه نماینده شخص حقوقی.",
                    "مدارک هویتی نماینده معرفی‌شده.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="rounded-full w-2 h-2 bg-neutral-400 mt-1" />
                      <span className="text-[14px] leading-[1.5] text-ink-soft">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="sticky top-28 rounded-[22px] border border-line bg-surface p-6 shadow-[0_12px_30px_-18px_rgba(32,36,31,0.35)]">
            <h4 className="mb-4 text-base font-bold">خلاصه این خدمت</h4>

            {[
              {
                label: "مدت زمان ثبت",
                value: "حدود 7 تا 10 روز کاری در صورت تکمیل مدارک و نبود نقص",
              },
              {
                label: "نوع متقاضی	",
                value: "اشخاص حقیقی و حقوقی به‌عنوان مؤسس",
              },
              {
                label: "نوع مالکیت",
                value: "مشارکتی؛ بر اساس سهام یا سهم‌الشرکه",
              },
              {
                label: "حداقل اعضا",
                value: "بسته به نوع شرکت؛ معمولاً ۲ یا ۳ نفر",
              },
              {
                label: "حداقل سرمایه",
                value: "حداقل یک میلیون ریال (بسته به نوع شرکت و مقررات مربوط)",
              },
              {
                label: "مدت اعتبار",
                value: "نامحدود، مگر اینکه مدت مشخصی در اساسنامه تعیین شود",
              },
              {
                label: "امکان تغییرات",
                value: "بله؛ مانند تغییر نام، آدرس، مدیران و سرمایه و ...",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex justify-between border-b border-dashed border-line py-2.5 text-[14px] last:border-none"
              >
                <span className="text-ink-soft">{row.label}</span>
                <b className="text-ink">{row.value}</b>
              </div>
            ))}
            <p className="my-4 text-[13px] leading-[1.8] text-ink-soft">
              هزینه نهایی بسته به سرمایه و موضوع فعالیت شرکت متفاوت است. برای
              دریافت برآورد دقیق و رایگان با ما در تماس باشید.
            </p>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center rounded-full bg-terracotta px-6 py-3 text-[15px] font-semibold text-[#2A1608] hover:bg-terracotta-dark"
            >
              مشاوره رایگان
            </a>
          </aside>
        </Container>
      </section>



      {/* why us */}
      <section className="bg-surface-soft py-14 sm:py-16">
        <Container>
 
          <span className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-sage">
            مزایای همکاری
          </span>
          <h2 className="mb-5 mt-3 text-[22px] font-extrabold sm:text-[28px]">
            چرا ثبت شرکت را به ما بسپارید؟
          </h2>
          <div className="grid lg:grid-cols-5 gap-5">
            {registrationWhyUs.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center gap-3 rounded-xl bg-white/70 p-4 py-6"
              >
                <span className="mb-1 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage">
                  <CheckIcon className="text-white" />
                </span>
                <h3 className="text-[15.5px] font-bold">{item.title}</h3>
                <p className="text-[13.5px] leading-[1.5] text-ink-soft text-center">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </Container>
      </section>

      {/* Why register */}
      <section className="py-14 sm:py-16">
        <Container>
          <div className="mb-10 max-w-160">
            <span className="inline-flex rounded-full bg-sage-tint px-3.5 py-1.5 text-[13px] font-semibold text-sage">
              چرا ثبت رسمی مهم است
            </span>
            <h2 className="mb-2.5 mt-3 text-[24px] font-extrabold sm:text-[34px]">
              اگر شرکت ثبت نشود چه اتفاقی می‌افتد؟
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-terracotta/30 bg-surface p-6">
              <h3 className="mb-4 text-[16px] font-bold text-terracotta-dark">
                عواقب فعالیت بدون ثبت رسمی
              </h3>
              <div className="flex flex-col gap-3">
                {unregisteredRisks.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                    <p className="text-[14px] leading-[1.8] text-ink-soft">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-sage/30 bg-surface p-6">
              <h3 className="mb-4 text-[16px] font-bold text-sage-dark">
                مزایای ثبت رسمی شرکت
              </h3>
              <div className="flex flex-col gap-3">
                {registrationBenefits.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckIcon className="mt-1 shrink-0 text-sage" />
                    <p className="text-[14px] leading-[1.8] text-ink-soft">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* After registration */}
      <section className="bg-surface-soft py-14 sm:py-16">
        <Container>
          <div className="mb-10 max-w-160">
            <span className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-sage">
              مرحله بعد از ثبت
            </span>
            <h2 className="mb-2.5 mt-3 text-[24px] font-extrabold sm:text-[34px]">
              مهمترین تعهدات شرکت‌ها و مؤسسات پس از تأسیس{" "}
            </h2>
            <p className="text-[15.5px] leading-[1.8] text-ink-soft">
              پس از ثبت شرکت یا مؤسسه غیرتجاری در روزنامه رسمی کشور، شخصیت حقوقی
              به‌صورت رسمی ایجاد می‌شود اما ثبت و دریافت شناسه ملی پایان
              مسئولیت‌های قانونی نیست. شرکت‌ها و مؤسسات باید متناسب با نوع شخصیت
              حقوقی، موضوع فعالیت و وضعیت مالی و استخدامی خود، برخی تکالیف
              قانونی و اداری را انجام دهند
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {postRegistrationSteps.map((step) => (
              <div
                key={step.title}
                className="flex flex-col rounded-2xl border border-line bg-surface p-6"
              >
                <h3 className="mb-2 text-[16.5px] font-bold">{step.title}</h3>
                <p className="mb-3 text-[14px] leading-[1.8] text-ink-soft">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
          <h5 className="font-semibold mt-8 mb-4">
            {" "}
            نکات مهم درباره تعهدات پس از تأسیس{" "}
          </h5>
          <ul className="mb-5">
            {[
              "•	انجام تعهدات مالیاتی صرفاً به شرکت‌های فعال و درآمدزا محدود نمی‌شود؛ عدم فعالیت نیز به‌خودی‌خود موجب حذف تکالیف قانونی اشخاص حقوقی نیست",
              "•	تعهدات بیمه‌ای و مالیات حقوق در صورت وجود نیروی کار و پرداخت حقوق مطرح می‌شوند.",
              "•	تکالیف مربوط به مالیات بر ارزش افزوده و سامانه مؤدیان به وضعیت و مشمولیت قانونی مؤدی بستگی دارد.",
              "•	نوع شرکت یا مؤسسه و موضوع فعالیت آن در تعیین برخی تعهدات قانونی مؤثر است.",
            ].map((x) => (
              <li key={x} className="mb-1 pr-4">
                {x}
              </li>
            ))}
          </ul>
          <p>
            توجه: عدم انجام تکالیف قانونی در مهلت مقرر می‌تواند موجب جریمه‌های
            مالیاتی، بیمه‌ای و سایر مسئولیت‌های قانونی شود.
          </p>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <span className="inline-flex rounded-full bg-sage-tint px-3.5 py-1.5 text-[13px] font-semibold text-sage">
              سوالات متداول
            </span>
            <h2 className="mb-3 mt-4 text-[24px] font-extrabold sm:text-[30px]">
              سوالات متداول تأسیس شرکت و مؤسسات
            </h2>
          </div>
          <FaqAccordion items={[...registrationFaq]} />
        </Container>
      </section>

      <CtaBanner
        title="آماده ثبت شرکت هستید؟"
        description="همین حالا با یک کارشناس صحبت کنید — بدون هزینه و بدون تعهد."
      />
    </>
  );
}

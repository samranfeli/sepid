import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/services";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Container } from "@/components/Container";
import Image from "next/image";
import { CheckIcon, DocIcon } from "@/components/icons";
import { DocumentTabs } from "@/components/DocumentTabs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

const service = serviceDetails["brand-registration"];

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
};

export default function BrandRegistrationPage() {

  const breadcrumbItems = [
        { label: "خانه", href: "/" },
        { label: "ثبت برند" },
      ];

    const schemaBreadcrumb = breadcrumbSchema(
      breadcrumbItems.map((b) => ({ label: b.label, href: b.href ?? "" })),
      site.url
    );
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.metaDescription,
      provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
      areaServed: "IR",
    };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={schemaBreadcrumb} />
      <JsonLd data={faqPageSchema(service.faq)} />

      <Breadcrumb items={breadcrumbItems} />

      <section className="bg-sage-tint pb-14 pt-6 sm:pb-16">
        <Container
          className={
            service.heroImage
              ? "grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]"
              : undefined
          }
        >
          <div>
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-sage">
              {service.eyebrow}
            </span>
            <h1 className="mb-3 mt-4 max-w-[24ch] text-[28px] font-extrabold leading-tight sm:text-[42px]">
              {service.title}
            </h1>
            <p className="max-w-[60ch] text-[16.5px] leading-[1.9] text-ink-soft">
              {service.heroLead}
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
          {service.heroImage && (
            <div className="relative aspect-4/3 overflow-hidden rounded-[22px] shadow-[0_18px_40px_-20px_rgba(32,36,31,0.4)] sm:aspect-16/11">
              <Image
                src={service.heroImage}
                alt={service.title}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          )}
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="grid items-start gap-11 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="mb-6 text-[22px] font-extrabold">
                این نوع شرکت برای چه کسانی مناسب است؟
              </h2>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {service.eligibility.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4"
                  >
                    <CheckIcon className="mt-0.5 shrink-0 text-sage" />
                    <p className="text-[14.5px] leading-[1.75] text-ink">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-7 text-[22px] font-extrabold">
                مراحل {service.title}
              </h2>
              <div className="flex flex-col">
                {service.process.map((step, i) => (
                  <div
                    key={step.title}
                    className="relative flex gap-5 pb-8 last:pb-0"
                  >
                    {i < service.process.length - 1 && (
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
                {service.documentsTitle ?? "مدارک مورد نیاز"}
              </h2>
              {service.documentTabs ? (
                <DocumentTabs
                  tabs={service.documentTabs}
                  note={service.documentsNote}
                />
              ) : (
                <div className="flex flex-col gap-2.5">
                  {service.documents.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4.5 py-3.5 text-[14.5px]"
                    >
                      <DocIcon className="shrink-0 text-terracotta-dark" />
                      {doc}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {service.notes && service.notes.length > 0 && (
              <div>
                <h2 className="mb-5 text-[22px] font-extrabold">نکات تکمیلی</h2>
                <div className="flex flex-col gap-2.5">
                  {service.notes.map((note) => (
                    <div
                      key={note}
                      className="rounded-xl border border-line bg-surface-soft px-4.5 py-3.5 text-[14px] leading-[1.8] text-ink-soft"
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="sticky top-28 rounded-[22px] border border-line bg-surface p-6 shadow-[0_12px_30px_-18px_rgba(32,36,31,0.35)]">
            <h4 className="mb-4 text-base font-bold">خلاصه این خدمت</h4>
            {service.summary.map((row) => (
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

      {/* Why register */}
      <section className="py-14 sm:py-16">
        <Container>
          <div className="mb-5 max-w-160">
            <span className="inline-flex rounded-full bg-sage-tint px-3.5 py-1.5 text-[13px] font-semibold text-sage">
              چرا ثبت برند مهم است
            </span>
            <h2 className="mb-2.5 mt-3 text-[24px] font-extrabold sm:text-[34px]">
              اگر برند ثبت نشود چه اتفاقی می‌افتد؟
            </h2>
          </div>

          <div className="rounded-2xl border border-terracotta/30 bg-surface p-6">
            <p className="mb-4">
              ثبت نکردن برند ممکن است کسب ‌وکار شما را با مشکلات حقوقی و تجاری
              مواجه کند. اگرچه استفاده از یک نام یا نشان تجاری بدون ثبت آن
              لزوماً غیرقانونی نیست، اما مالکیت و حق استفاده انحصاری از علامت
              تجاری معمولاً با ثبت قانونی آن ایجاد می‌شود
            </p>

            <h3 className="mb-4 text-[16px] font-bold text-terracotta-dark">
              مهم‌ترین پیامدهای ثبت نکردن برند عبارت‌اند از:
            </h3>

            <div className="flex flex-col gap-3">
              {[
                {
                  heading: "احتمال ثبت برند توسط دیگران",
                  content:
                    "ممکن است شخص یا شرکت دیگری زودتر از شما برای ثبت همان نام یا نشان تجاری اقدام کند و حقوق ناشی از ثبت را به دست آورد.",
                },
                {
                  heading: "از دست دادن حق استفاده انحصاری",
                  content:
                    "بدون ثبت برند، اثبات مالکیت و جلوگیری از استفاده دیگران از علامت تجاری دشوارتر خواهد بود.",
                },
                {
                  heading: "احتمال ممنوعیت استفاده از برند",
                  content:
                    "اگر شخص دیگری علامت مشابه یا یکسان را به‌صورت قانونی ثبت کند، ممکن است برای ادامه استفاده از آن با محدودیت‌ها و اختلافات حقوقی مواجه شوید.",
                },
                {
                  heading: "تحمیل هزینه تغییر نام و هویت تجاری",
                  content:
                    "در صورت بروز اختلاف یا از دست دادن امکان استفاده از برند، ممکن است مجبور شوید نام تجاری، لوگو، بسته‌بندی، تبلیغات، وب‌سایت و سایر موارد مرتبط با هویت کسب‌وکار خود را تغییر دهید.",
                },
                {
                  heading: "دشوار شدن توسعه و واگذاری کسب‌وکار",
                  content:
                    "ثبت برند می‌تواند به ارزش دارایی‌های نامشهود کسب‌وکار کمک کند و امکان واگذاری، انتقال مالکیت یا اعطای مجوز بهره‌برداری از آن را فراهم سازد",
                },
              ].map((item) => (
                <div key={item.heading} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                  <div className="text-[14px] leading-[1.8] text-ink-soft">
                    <h5 className="mb-1 font-semibold"> {item.heading} </h5>
                    <p> {item.content} </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <span className="inline-flex rounded-full bg-sage-tint px-3.5 py-1.5 text-[13px] font-semibold text-sage">
              سوالات متداول
            </span>
            <h2 className="mb-3 mt-4 text-[24px] font-extrabold sm:text-[30px]">
              سوالات متداول ثبت برند
            </h2>
          </div>
          <FaqAccordion items={service.faq} />
        </div>
      </section>

      <div className="h-6" />
      <CtaBanner
        title="سوالی دارید؟"
        description="همین حالا با یک کارشناس صحبت کنید — بدون هزینه و بدون تعهد."
      />
    </>
  );
}

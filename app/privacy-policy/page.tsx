import Footer from "../components/Footer";
import Header from "../components/Header";

const collectedData = [
  "الاسم الكامل.",
  "رقم الجوال.",
  "البريد الإلكتروني.",
  "العنوان أو الموقع الجغرافي.",
  "بيانات الحجوزات والطلبات.",
  "بيانات الدفع من خلال مزودي خدمات الدفع المعتمدين.",
  "بيانات الجهاز والمتصفح وعنوان IP.",
];

const dataUses = [
  "تقديم الخدمات وإدارة الحجوزات.",
  "التواصل مع العملاء ومقدمي الخدمة.",
  "تحسين جودة الخدمات وتجربة المستخدم.",
  "إرسال الإشعارات المتعلقة بالطلبات والحجوزات.",
  "الامتثال للمتطلبات القانونية والتنظيمية.",
  "منع الاحتيال وحماية أمن المنصة.",
];

const sharedWith = [
  "مقدمي الخدمات المسجلين في المنصة.",
  "شركات الدفع الإلكتروني.",
  "الجهات الحكومية أو التنظيمية عند وجود متطلبات قانونية.",
  "مزودي الخدمات التقنية والاستضافة.",
];

const userRights = [
  "طلب الاطلاع على بياناته الشخصية.",
  "طلب تصحيح البيانات غير الدقيقة.",
  "طلب حذف البيانات وفقاً للأنظمة المعمول بها.",
  "الاعتراض على بعض أنواع المعالجة عندما يسمح النظام بذلك.",
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />

      <main id="top" dir="rtl" className="bg-white px-4 py-14 md:px-8 lg:py-20">
        <div className="mx-auto max-w-[1050px]">
          {/* Page title */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-3">
              <img
                src="/images/icons/section-title-rect.svg"
                alt="My Coifeur"
                className="h-auto w-[50px] object-contain"
              />{" "}
              <h1 className="text-3xl font-extrabold md:text-5xl">
                <span className="text-[#a94fae]">سياسة</span>{" "}
                <span className="text-[#3d253d]">والخصوصية</span>
              </h1>
            </div>
          </div>

          {/* Policy card */}
          <article className="rounded-[18px] bg-white px-5 py-8 shadow-[0_8px_30px_rgba(61,37,61,0.05)] md:px-10 md:py-12 lg:px-14">
            <p className="text-[15px] leading-[2.15] text-[#4e434d] md:text-base">
              نرحب بكم في منصة ماي كوفير (My Coifeur) التابعة لمؤسسة نور محمد
              تركي السبيعي. نحن نلتزم بحماية خصوصية مستخدمينا والمحافظة على سرية
              بياناتهم الشخصية وفق الأنظمة المعمول بها في المملكة العربية
              السعودية.
            </p>

            <PolicySection title="1. البيانات التي نقوم بجمعها">
              <p>قد نقوم بجمع البيانات التالية:</p>
              <PolicyList items={collectedData} />
            </PolicySection>

            <PolicySection title="2. كيفية استخدام البيانات">
              <p>نستخدم البيانات للأغراض التالية:</p>
              <PolicyList items={dataUses} />
            </PolicySection>

            <PolicySection title="3. مشاركة البيانات">
              <p>
                لا نقوم ببيع أو تأجير بيانات المستخدم للغير. قد تتم مشاركة بعض
                البيانات مع:
              </p>
              <PolicyList items={sharedWith} />
            </PolicySection>

            <PolicySection title="4. حماية البيانات">
              <p>
                نتخذ الإجراءات التقنية والإدارية المناسبة لحماية البيانات من
                الوصول غير المصرح به أو الاستخدام أو الإفصاح أو التعديل أو
                الإتلاف.
              </p>
            </PolicySection>

            <PolicySection title="5. ملفات تعريف الارتباط (Cookies)">
              <p>
                قد تستخدم المنصة ملفات تعريف الارتباط لتحسين تجربة المستخدم
                وتحليل الأداء وتخصيص المحتوى. يمكن للمستخدم تعطيل ملفات تعريف
                الارتباط من خلال إعدادات المتصفح، إلا أن ذلك قد يؤثر على بعض
                وظائف المنصة.
              </p>
            </PolicySection>

            <PolicySection title="6. الاحتفاظ بالبيانات">
              <p>
                نحتفظ بالبيانات الشخصية للفترة اللازمة لتقديم الخدمات أو للوفاء
                بالالتزامات القانونية والتنظيمية.
              </p>
            </PolicySection>

            <PolicySection title="7. حقوق المستخدم">
              <p>يحق للمستخدم:</p>
              <PolicyList items={userRights} />
            </PolicySection>

            <PolicySection title="8. روابط المواقع الخارجية">
              <p>
                قد تحتوي المنصة على روابط لمواقع خارجية، ولسنا مسؤولين عن سياسات
                الخصوصية الخاصة بتلك المواقع.
              </p>
            </PolicySection>

            <PolicySection title="9. التعديلات على السياسة">
              <p>
                نحتفظ بحق تعديل سياسة الخصوصية في أي وقت، وسيتم نشر أي تحديثات
                عبر الموقع أو التطبيق.
              </p>
            </PolicySection>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}

type PolicySectionProps = {
  title: string;
  children: React.ReactNode;
};

function PolicySection({ title, children }: PolicySectionProps) {
  return (
    <section className="mt-7">
      <h2 className="text-lg font-extrabold text-[#a24aa8] md:text-xl">
        {title}
      </h2>

      <div className="mt-3 space-y-3 text-[15px] leading-[2.1] text-[#4e434d] md:text-base">
        {children}
      </div>
    </section>
  );
}

function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className="mr-5 list-disc space-y-1.5 pr-3 marker:text-[#3d253d]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

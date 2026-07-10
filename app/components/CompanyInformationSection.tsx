type CompanyInfoItem = {
  id: number;
  label: string;
  value: string;
};

const companyInfo: CompanyInfoItem[] = [
  {
    id: 1,
    label: "الرقم الوطني الموحد / السجل التجاري",
    value: "7049976850",
  },
  {
    id: 2,
    label: "الاسم المسجل",
    value: "مؤسسة نور محمد تركي السبيعي",
  },
  {
    id: 3,
    label: "العنوان المسجل",
    value: "مكة المكرمة، الكعكية 3، 29347",
  },
  {
    id: 4,
    label: "رقم التسجيل في ضريبة القيمة المضافة",
    value: "312989886200003",
  },
];

export default function CompanyInformationSection() {
  return (
    <section dir="rtl" className="bg-white px-4 py-16 md:px-8 lg:py-24">
      <div className="mx-auto max-w-[1650px]">
        <div className="rounded-[28px] bg-[#eef4fd] px-6 py-10 md:px-10 lg:px-12 lg:py-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
            {/* Heading and description */}
            <div className="text-right lg:pr-4">
              <h2 className="text-3xl font-extrabold text-[#412440] md:text-4xl">
                بيانات المؤسسة
              </h2>

              <p className="mt-5 max-w-[520px] text-base leading-9 text-[#655763] md:text-lg">
                مؤسسة نور محمد تركي السبيعي مؤسسة سعودية، مسجلة ونشطة لدى
                وزارة التجارة.
              </p>
            </div>

            {/* Information cards */}
            <div className="grid gap-5 md:grid-cols-2">
              {companyInfo.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[20px] bg-white px-6 py-5 text-right shadow-[0_5px_20px_rgba(64,36,64,0.02)] md:px-8 md:py-6"
                >
                  <p className="text-sm font-normal text-[#766774] md:text-base">
                    {item.label}
                  </p>

                  <p
                    dir="auto"
                    className="mt-2 text-base font-extrabold leading-7 text-black md:text-lg"
                  >
                    {item.value}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
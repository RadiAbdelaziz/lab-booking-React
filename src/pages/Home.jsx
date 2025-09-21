export default function Home() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          معمل التحاليل الحديثة
        </h1>
        <p className="text-lg text-gray-600">
          نقدّم جميع أنواع التحاليل الطبية بأحدث الأجهزة وأعلى معايير الجودة.
        </p>
      </div>

      <div className="rounded-xl overflow-hidden shadow-lg mb-12">
        <img
          src="/images/lab.jpg"
          alt="معمل التحاليل"
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">تحاليل دقيقة</h2>
          <p className="text-gray-600">باستخدام أحدث التقنيات وأجهزة التحليل.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">نتائج سريعة</h2>
          <p className="text-gray-600">استلام النتائج خلال وقت قياسي.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">فريق طبي متخصص</h2>
          <p className="text-gray-600">نخبة من الأطباء والمختصين في التحاليل الطبية.</p>
        </div>
      </div>
    </div>
  );
}

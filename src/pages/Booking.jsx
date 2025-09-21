import { useState } from "react";

export default function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", date: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`تم حجز موعد باسم: ${form.name}`);
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-700 text-center">حجز موعد</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-white p-6 rounded-xl shadow">
        <input
          type="text"
          name="name"
          placeholder="الاسم"
          value={form.name}
          onChange={handleChange}
          className="p-3 border rounded"
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="رقم الهاتف"
          value={form.phone}
          onChange={handleChange}
          className="p-3 border rounded"
          required
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="p-3 border rounded"
          required
        />
        <button type="submit" className="bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition">
          تأكيد الحجز
        </button>
      </form>
    </div>
  );
}

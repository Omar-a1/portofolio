"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:3ommar.mail@gmail.com?subject=${encodeURIComponent(
      "تواصل جديد من موقعك الشخصي"
    )}&body=${encodeURIComponent(
      `الاسم: ${formData.name}\nالبريد: ${formData.email}\n\nالرسالة:\n${formData.message}`
    )}`;

    setIsSubmitting(true);
    window.location.href = mailtoLink;
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="minimal-contact-form">
      <form onSubmit={handleSubmit}>
        <div className="clean-form-group">
          <label htmlFor="name" className="clean-label">
            الاسم
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="أدخل اسمك"
            className="clean-input"
          />
        </div>

        <div className="clean-form-group">
          <label htmlFor="email" className="clean-label">
            البريد الإلكتروني
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            dir="ltr"
            className="clean-input"
            style={{ textAlign: "right" }}
          />
        </div>

        <div className="clean-form-group">
          <label htmlFor="message" className="clean-label">
            الرسالة
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="اشرح فكرة مشروعك أو ما تحتاجه باختصار..."
            className="clean-textarea"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-form-submit"
        >
          {isSubmitting ? "جاري التجهيز..." : "إرسال عبر البريد الإلكتروني"}
        </button>

        {isSubmitted && (
          <div className="form-alert-success" role="status">
            تم تجهيز الرسالة لتطبيق البريد لديك. إذا لم يفتح تلقائياً، يمكنك
            مراسلتي مباشرة على{" "}
            <a
              href="mailto:3ommar.mail@gmail.com"
              className="form-alert-link"
              dir="ltr"
            >
              3ommar.mail@gmail.com
            </a>
            .
          </div>
        )}
      </form>
    </div>
  );
}

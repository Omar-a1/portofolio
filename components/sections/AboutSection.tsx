import { SectionHeader } from "@/components/ui";
import { aboutPrinciples } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="editorial-section">
      <div className="site-container">
        <SectionHeader
          index="01"
          label="نبذة عني"
          title="المسيرة البرمجية وفلسفة العمل"
        />

        <div className="about-editorial-box">
          <p className="about-paragraph-lead">
            أنا <strong>عمر عبد الله</strong>، مطور واجهات وتطبيقات متكاملة
            (Full Stack Developer). بدأت رحلتي في كتابة الكود وتصميم المواقع في
            سن الثانية عشرة بدافع الشغف الصرف بفهم كيفية بناء الأدوات الرقمية.
            على مدار سنوات من التعلم المستمر وبناء المشاريع الحقيقية، طورت أسلوب
            عمل يركز على الجمع بين واجهات مستخدم مريحة وهندسة خلفية متينة. أؤمن
            أن أفضل البرمجيات هي التي تؤدي وظيفتها بكفاءة هادئة دون تعقيد أو
            بهرجة مصطنعة.
          </p>

          <div className="about-metrics-row">
            {aboutPrinciples.map((item, index) => (
              <div key={index} className="metric-item">
                <span className="metric-val">
                  <span className="metric-dot" />
                  <span>{item.title}</span>
                </span>
                <p className="metric-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

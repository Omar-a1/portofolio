import { SectionHeader } from "@/components/ui";
import { contactChannels } from "@/data/portfolio";
import ContactChannels from "./ContactChannels";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="editorial-section">
      <div className="site-container">
        <SectionHeader
          index="04"
          label="تواصل معي"
          title="بدء محادثة عمل"
          lead="إذا كان لديك مشروع جديد ترغب في تنفيذه، أو استفسار تقني، يُسعدني استقبال رسالتك وسأرد في أقرب وقت."
        />

        <div className="contact-editorial-layout">
          <ContactChannels channels={contactChannels} />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import {
  faInstagram,
  faFacebookF,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "聯絡我們 | Ember & Oak",
  description:
    "查看 Ember & Oak 的地址、營業時間與聯絡方式，歡迎洽詢訂位與包場服務",
};

export default function ContactPage() {
  return (
    <main className="section-space mx-auto w-full max-w-7xl px-6 lg:px-8">
      <section>
        <p className="eyebrow">聯絡資訊</p>
        <h1 className="section-title mt-3">歡迎蒞臨 Ember & Oak</h1>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <p className="contact-line">
            <FontAwesomeIcon icon={faLocationDot} className="text-amber-300" />
            <span>214 W 6th St, Austin, TX 78701</span>
          </p>
          <p className="contact-line">
            <FontAwesomeIcon icon={faClock} className="text-amber-300" />
            <span>
              週一至週四：17:00 - 22:00
              <br />
              週五至週六：17:00 - 23:00
              <br />
              週日：16:00 - 21:00
            </span>
          </p>
          <p className="contact-line">
            <FontAwesomeIcon icon={faPhone} className="text-amber-300" />
            <span>(512) 555-0148</span>
          </p>
          <p className="contact-line">
            <FontAwesomeIcon icon={faEnvelope} className="text-amber-300" />
            <span>hello@emberandoak.com</span>
          </p>

          <div className="pt-3">
            <p className="text-xs uppercase tracking-[0.2em] text-white/55">
              社群媒體
            </p>
            <div className="mt-4 flex gap-3">
              <Link
                href="#"
                className="social-link"
                aria-label="Instagram 連結"
              >
                <FontAwesomeIcon icon={faInstagram} />
              </Link>
              <Link href="#" className="social-link" aria-label="Facebook 連結">
                <FontAwesomeIcon icon={faFacebookF} />
              </Link>
              <Link href="#" className="social-link" aria-label="X 連結">
                <FontAwesomeIcon icon={faXTwitter} />
              </Link>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10">
          <iframe
            title="Ember and Oak 餐廳位置地圖"
            src="https://www.google.com/maps?q=214+W+6th+St,+Austin,+TX+78701&output=embed"
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}

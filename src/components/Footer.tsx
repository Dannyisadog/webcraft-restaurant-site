import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faFacebookF,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#090C11]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 lg:grid-cols-3 lg:px-8">
        <div>
          <h3 className="font-heading text-3xl text-white">
            Ember <span className="text-amber-400">&</span> Oak
          </h3>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            位於德州奧斯汀的現代美式炙烤餐廳，以柴火料理、當季食材與細緻待客服務著稱
          </p>
        </div>

        <div className="space-y-4 text-sm text-white/75">
          <p className="flex items-start gap-3">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="mt-1 text-amber-400"
            />
            <span>214 W 6th St, Austin, TX 78701</span>
          </p>
          <p className="flex items-center gap-3">
            <FontAwesomeIcon icon={faPhone} className="text-amber-400" />
            <span>(512) 555-0148</span>
          </p>
          <p className="flex items-center gap-3">
            <FontAwesomeIcon icon={faEnvelope} className="text-amber-400" />
            <span>hello@emberandoak.com</span>
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/55">
            追蹤我們
          </p>
          <div className="mt-4 flex items-center gap-4">
            <Link href="#" aria-label="Instagram 連結" className="social-link">
              <FontAwesomeIcon icon={faInstagram} />
            </Link>
            <Link href="#" aria-label="Facebook 連結" className="social-link">
              <FontAwesomeIcon icon={faFacebookF} />
            </Link>
            <Link href="#" aria-label="X 連結" className="social-link">
              <FontAwesomeIcon icon={faXTwitter} />
            </Link>
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-white/55">
            快速導覽
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-white/70">
            <Link href="/menu" className="hover:text-amber-300">
              菜單
            </Link>
            <Link href="/reservations" className="hover:text-amber-300">
              訂位
            </Link>
            <Link href="/gallery" className="hover:text-amber-300">
              畫廊
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-white/50">
        {new Date().getFullYear()} Ember & Oak版權所有
      </div>
    </footer>
  );
}

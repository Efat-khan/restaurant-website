import {
  ArrowRightIcon,
  FacebookIcon,
  InstagramIcon,
  LeafIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./ui/icons";

const COLUMNS = [
  {
    title: "Service",
    links: [
      "Online Order",
      "Pre-Reservation",
      "24/7 Service",
      "Foodie Place",
      "Super Chefs",
    ],
  },
  {
    title: "Quick Links",
    links: ["Menu", "Reviews", "Blogs", "Reserve Table", "Order Foods"],
  },
  {
    title: "About",
    links: ["Our Story", "Benefits", "Team", "Careers", "Our Chefs"],
  },
  {
    title: "Help",
    links: ["Contact", "Support", "FAQ", "Privacy", "Terms"],
  },
];

const SOCIALS = [FacebookIcon, TwitterIcon, InstagramIcon, YoutubeIcon];

export function Footer() {
  return (
    <footer id="footer" className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          {/* Newsletter */}
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-white">
                <LeafIcon className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold">Bites</span>
            </a>
            <h3 className="mt-6 font-display text-lg font-bold">
              Subscribe Our Newsletter
            </h3>
            <form className="mt-4 flex max-w-sm items-center gap-2 rounded-full bg-white/10 p-1.5 ring-1 ring-white/15">
              <input
                type="email"
                required
                placeholder="Enter Your Email"
                className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-500 text-white transition hover:bg-brand-600"
              >
                <ArrowRightIcon className="h-5 w-5" />
              </button>
            </form>

            <div className="mt-6 flex gap-3">
              {SOCIALS.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white/80 transition hover:bg-brand-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white/90">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/60 transition hover:text-brand-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Bites Restaurant. All rights reserved.</p>
          <p>
            Built with <span className="text-brand-400">Laravel</span> +{" "}
            <span className="text-brand-400">Next.js</span> &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}

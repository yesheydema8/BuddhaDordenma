import { Facebook } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "History", href: "#history" },
  { label: "Founder", href: "#founder" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Future Projects", href: "#projects" },
  { label: "Monastic Body", href: "#monastic" },
  { label: "Donations", href: "#donations" },
  { label: "Events", href: "#events" },
  { label: "Foundation", href: "#foundation" },
]

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary">
              Buddha Dordenma
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/80">
              Kuensel Phodrang
              <br />
              Thimphu, Bhutan
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-secondary-foreground/80 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary">
              Contact
            </h3>
            <div className="mt-4 flex flex-col gap-2 text-sm text-secondary-foreground/80">
              <p>Phone: +975 2702</p>
              <p>Email: buddha-dordenma@kuensel.com</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary">
              Follow Us
            </h3>
            <div className="mt-4">
              <a
                href="https://www.facebook.com/share/1DNwHHXQyi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-primary px-4 py-2 text-sm text-secondary-foreground transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <Facebook className="h-4 w-4" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-secondary-foreground/20 px-4 py-5 text-center">
        <p className="text-xs text-secondary-foreground/70">
          &copy; 2026 Buddha Dordenma - Kuensel Phodrang. All rights reserved
        </p>
      </div>
    </footer>
  )
}

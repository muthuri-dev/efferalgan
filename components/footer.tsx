import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">EFFERALGAN</h3>
            <p className="text-primary-foreground/80 mb-4">
              Trusted paracetamol for effective pain and fever relief. Always read the label and use as directed.
            </p>
            <p className="text-sm text-primary-foreground/60">© 2024 UPSA. All rights reserved.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/understanding-paracetamol" className="hover:text-secondary transition-colors">
                  Understanding Paracetamol
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-secondary transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/paediatric" className="hover:text-secondary transition-colors">
                  Paediatric
                </Link>
              </li>
              <li>
                <Link href="/pain-education" className="hover:text-secondary transition-colors">
                  Pain Education
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Important</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/manufacturer" className="hover:text-secondary transition-colors">
                  About UPSA
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Safety Information
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>
            This website is for informational purposes only. Always consult your healthcare provider before taking any
            medication.
          </p>
        </div>
      </div>
    </footer>
  )
}

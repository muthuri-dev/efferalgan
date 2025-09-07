import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Building2,
  Globe,
  Award,
  Microscope,
  Heart,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function ManufacturerUPSAPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-cyan-900 text-cyan-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-cyan-800/20 rounded-full mb-6">
                <Building2 className="h-12 w-12 text-cyan-100" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance text-cyan-50">
              UPSA
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-cyan-100/90 text-pretty max-w-3xl mx-auto">
              Leading European pharmaceutical manufacturer committed to
              developing innovative pain relief solutions for over 80 years
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#company-overview">Learn More About UPSA</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section id="company-overview" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                About UPSA
              </h2>
              <div className="space-y-4 ">
                <p>
                  UPSA is a renowned European pharmaceutical company with a rich
                  heritage spanning over eight decades. Founded with a mission
                  to improve patient care through innovative pharmaceutical
                  solutions, UPSA has become a trusted name in pain management
                  and healthcare.
                </p>
                <p>
                  As the manufacturer of EFFERALGAN, UPSA combines traditional
                  pharmaceutical expertise with cutting-edge research and
                  development to create effective, safe, and accessible
                  medications for patients worldwide.
                </p>
                <p>
                  Our commitment to quality, safety, and innovation has made
                  UPSA a preferred partner for healthcare professionals and a
                  trusted choice for millions of patients seeking reliable pain
                  relief solutions.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-cyan-800 p-8 rounded-2xl">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-cyan-50 mb-2">
                      80+
                    </div>
                    <div className="text-sm text-cyan-100/80">
                      Years of Excellence
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white mb-2">
                      50+
                    </div>
                    <div className="text-sm text-white/80">
                      Countries Served
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white mb-2">
                      100M+
                    </div>
                    <div className="text-sm text-white/80">Patients Helped</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white mb-2">
                      15+
                    </div>
                    <div className="text-sm text-white/80">Product Lines</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-xl  max-w-3xl mx-auto">
              The principles that guide everything we do at UPSA
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center bg-cyan-900 border-none text-cyan-50">
              <CardHeader>
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Quality Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/80">
                  We maintain the highest standards in pharmaceutical
                  manufacturing, ensuring every product meets rigorous quality
                  and safety requirements.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-cyan-900 border-none text-cyan-50">
              <CardHeader>
                <Microscope className="h-12 w-12 text-primary  mx-auto mb-4" />
                <CardTitle>Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/80">
                  Continuous research and development drive our commitment to
                  creating better, more effective pharmaceutical solutions for
                  patient care.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-cyan-900 border-none text-cyan-50">
              <CardHeader>
                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Patient Care</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/80">
                  Every decision we make is guided by our commitment to
                  improving patient outcomes and enhancing quality of life
                  through effective treatments.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Manufacturing Excellence
            </h2>
            <p className="text-xl  max-w-3xl mx-auto">
              State-of-the-art facilities and rigorous quality control ensure
              the highest standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-cyan-800 border-none text-cyan-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Building2 className="h-6 w-6 text-primary" />
                  Advanced Facilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm ">
                  Our modern manufacturing facilities are equipped with
                  cutting-edge technology and operate under strict Good
                  Manufacturing Practice (GMP) guidelines.
                </p>
                <ul className="text-sm space-y-1">
                  <li>• ISO 9001 certified quality management systems</li>
                  <li>• FDA and EMA approved manufacturing processes</li>
                  <li>• Automated quality control and testing</li>
                  <li>• Environmental sustainability initiatives</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-cyan-800 border-none text-cyan-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Globe className="h-6 w-6 text-primary" />
                  Global Standards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm ">
                  UPSA adheres to international pharmaceutical standards and
                  regulations, ensuring consistent quality across all markets we
                  serve.
                </p>
                <ul className="text-sm space-y-1">
                  <li>• European Medicines Agency (EMA) compliance</li>
                  <li>• WHO Good Manufacturing Practices</li>
                  <li>
                    • International Council for Harmonisation (ICH) guidelines
                  </li>
                  <li>• Local regulatory authority approvals</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Research & Development */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Research & Development
            </h2>
            <p className="text-xl  max-w-3xl mx-auto">
              Pioneering pharmaceutical innovation for better patient outcomes
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="bg-cyan-900 border-none text-cyan-50">
              <CardHeader>
                <CardTitle>Clinical Research</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm  mb-4">
                  Extensive clinical trials and studies ensure the safety and
                  efficacy of our pharmaceutical products.
                </p>
                <ul className="text-sm space-y-1">
                  <li>• Phase I-IV clinical trials</li>
                  <li>• Post-market surveillance</li>
                  <li>• Real-world evidence studies</li>
                  <li>• Safety monitoring programs</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-cyan-900 border-none text-cyan-50">
              <CardHeader>
                <CardTitle>Formulation Development</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm  mb-4">
                  Innovative drug delivery systems and formulations improve
                  patient compliance and therapeutic outcomes.
                </p>
                <ul className="text-sm space-y-1">
                  <li>• Effervescent tablet technology</li>
                  <li>• Pediatric-friendly formulations</li>
                  <li>• Extended-release systems</li>
                  <li>• Taste-masking technologies</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-cyan-900 border-none text-cyan-50">
              <CardHeader>
                <CardTitle>Regulatory Affairs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm  mb-4">
                  Expert regulatory support ensures compliance with global
                  pharmaceutical regulations and standards.
                </p>
                <ul className="text-sm space-y-1">
                  <li>• Marketing authorization applications</li>
                  <li>• Regulatory strategy development</li>
                  <li>• Global registration support</li>
                  <li>• Pharmacovigilance services</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Global Presence
            </h2>
            <p className="text-xl  max-w-3xl mx-auto">
              Serving patients worldwide with trusted pharmaceutical solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center bg-cyan-800 border-none text-cyan-50">
              <CardContent className="pt-6">
                <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Europe</h3>
                <p className="text-sm ">
                  Strong presence across European markets with established
                  distribution networks
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-cyan-800 border-none text-cyan-50">
              <CardContent className="pt-6">
                <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Africa</h3>
                <p className="text-sm ">
                  Expanding access to quality healthcare in African markets
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-cyan-800 border-none text-cyan-50">
              <CardContent className="pt-6">
                <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Middle East</h3>
                <p className="text-sm ">
                  Trusted pharmaceutical partner in Middle Eastern countries
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-cyan-800 border-none text-cyan-50">
              <CardContent className="pt-6">
                <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Asia Pacific</h3>
                <p className="text-sm ">
                  Growing presence in key Asian markets
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Contact UPSA
            </h2>
            <p className="text-xl  max-w-3xl mx-auto">
              Get in touch with our team for inquiries, partnerships, or support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center bg-cyan-900 border-none text-cyan-50">
              <CardHeader>
                <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Email</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm  mb-2">General Inquiries</p>
                <p className="font-medium">info@upsa.com</p>
                <p className="text-sm  mt-2">Medical Information</p>
                <p className="font-medium">medical@upsa.com</p>
              </CardContent>
            </Card>

            <Card className="text-center bg-cyan-900 border-none text-cyan-50">
              <CardHeader>
                <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Phone</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm  mb-2">Customer Service</p>
                <p className="font-medium">+33 1 58 83 88 00</p>
                <p className="text-sm  mt-2">Medical Hotline</p>
                <p className="font-medium">+33 1 58 83 88 88</p>
              </CardContent>
            </Card>

            <Card className="text-center bg-cyan-900 border-none text-cyan-50">
              <CardHeader>
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Address</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm  mb-2">Headquarters</p>
                <p className="font-medium text-sm">
                  UPSA SAS
                  <br />3 rue Joseph Monier
                  <br />
                  92500 Rueil-Malmaison
                  <br />
                  France
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Trusted Healthcare Partner
            </h2>
            <p className="text-xl  mb-8">
              For over 80 years, UPSA has been committed to improving patient
              care through innovative pharmaceutical solutions. Learn more about
              our products and commitment to healthcare excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/">Explore EFFERALGAN</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/understanding-paracetamol">
                  Learn About Paracetamol
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

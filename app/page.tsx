import Image from "next/image";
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
  Shield,
  Clock,
  Users,
  BookOpen,
  Baby,
  GraduationCap,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
                EFFERALGAN
              </h1>
              <p className="text-2xl md:text-3xl font-semibold mb-4 text-accent">
                Effervescent Paracetamol
              </p>
              <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 text-pretty">
                Dissolve the pain chap chap.
              </p>
              <p className="text-lg mb-8 text-primary-foreground/80">
                A well-known European brand of paracetamol, trusted worldwide
                for fast and effective management of pain and fever. Its unique
                effervescent formula dissolves easily in water, releasing tiny
                effervescent bubbles making it gentle on the stomach and quick
                to absorb for faster relief.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/understanding-paracetamol">Learn More</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                  asChild
                >
                  <Link href="/faqs">View FAQs</Link>
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <Image
                src="/images/efferalgan-products.png"
                alt="Efferalgan 500mg and 1000mg paracetamol tablets"
                width={900}
                height={600}
                className="rounded-lg shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose EFFERALGAN?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover the benefits of our trusted paracetamol formulation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-xl bg-gradient-to-br from-blue-100 to-blue-200 hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <Shield className="h-12 w-12 text-blue-700 mx-auto mb-4 bg-white rounded-full p-2 shadow-md" />
                <CardTitle className="text-blue-900">Proven Safety</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-blue-800">
                  Extensively tested and trusted by healthcare professionals
                  worldwide for safe, effective pain relief.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-xl bg-gradient-to-br from-blue-100 to-blue-200 hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <Clock className="h-12 w-12 text-blue-700 mx-auto mb-4 bg-white rounded-full p-2 shadow-md" />
                <CardTitle className="text-blue-900">Fast Acting</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-blue-800">
                  Effervescent tablets dissolve quickly for rapid absorption and
                  faster relief from pain and fever.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-xl bg-gradient-to-br from-blue-100 to-blue-200 hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <Users className="h-12 w-12 text-blue-700 mx-auto mb-4 bg-white rounded-full p-2 shadow-md" />
                <CardTitle className="text-blue-900">Family Trusted</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-blue-800">
                  Suitable for adults and children over 12 years, with
                  specialized pediatric formulations available.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Indications Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">
              What is EFFERALGAN used for?
            </h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              EFFERALGAN contains paracetamol (acetaminophen) - the best option
              for first-line treatment of mild to moderate pain and fever.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="text-center border-0 shadow-lg bg-gradient-to-br from-blue-100 to-blue-200 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <img
                    src="/headache-migraine-brain-pain-relief-icon.jpg"
                    alt="Headache relief"
                    className="h-16 w-16 mx-auto rounded-full"
                  />
                </div>
                <h3 className="font-semibold mb-2 text-blue-800">
                  Headaches and Migraines
                </h3>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg bg-gradient-to-br from-blue-100 to-blue-200 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <img
                    src="/tooth-dental-pain-toothache-relief-icon.jpg"
                    alt="Toothache relief"
                    className="h-16 w-16 mx-auto rounded-full"
                  />
                </div>
                <h3 className="font-semibold mb-2 text-blue-800">Toothache</h3>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg bg-gradient-to-br from-blue-100 to-blue-200 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <img
                    src="/muscle-joint-pain-relief-exercise-icon.jpg"
                    alt="Muscle and joint pain relief"
                    className="h-16 w-16 mx-auto rounded-full"
                  />
                </div>
                <h3 className="font-semibold mb-2 text-blue-800">
                  Muscle and Joint Pain
                </h3>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg bg-gradient-to-br from-blue-100 to-blue-200 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <img
                    src="/back-pain-spine-relief-posture-icon.jpg"
                    alt="Back pain relief"
                    className="h-16 w-16 mx-auto rounded-full"
                  />
                </div>
                <h3 className="font-semibold mb-2 text-blue-800">Back Pain</h3>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg bg-gradient-to-br from-blue-100 to-blue-200 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <img
                    src="/menstrual-cramps-period-pain-relief-icon.jpg"
                    alt="Menstrual cramps relief"
                    className="h-16 w-16 mx-auto rounded-full"
                  />
                </div>
                <h3 className="font-semibold mb-2 text-blue-800">
                  Menstrual Cramps
                </h3>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg bg-gradient-to-br from-blue-100 to-blue-200 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <img
                    src="/fever-thermometer-body-aches-relief-icon.jpg"
                    alt="Fever and body aches relief"
                    className="h-16 w-16 mx-auto rounded-full"
                  />
                </div>
                <h3 className="font-semibold mb-2 text-blue-800">
                  Fever and Body Aches
                </h3>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Information */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">
              Product Range
            </h2>
            <p className="text-xl text-blue-700">
              Available in two strengths with formulations for both adults and
              children
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-100 to-blue-200">
              <CardHeader className="bg-blue-800 text-white rounded-t-lg">
                <CardTitle>EFFERALGAN 500mg</CardTitle>
                <CardDescription className="text-blue-100">
                  Standard strength for everyday pain relief
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm font-medium">
                    16 scored effervescent tablets per pack
                  </p>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Children (weight-based dosing):</strong>
                    </p>
                    <ul className="space-y-1 ml-4">
                      <li>
                        • 13-20 kg (2-5 years): ½ tablet every 6 hours (max 4
                        half-tablets/day)
                      </li>
                      <li>
                        • 21-26 kg (6-7 years): ½ tablet every 4 hours (max 6
                        half-tablets/day)
                      </li>
                      <li>
                        • 27-40 kg (8-12 years): 1 tablet every 6 hours (max 4
                        tablets/day)
                      </li>
                      <li>
                        • 50+ kg (15+ years): 1-2 tablets every 4 hours (max 6
                        tablets/day)
                      </li>
                    </ul>
                    <p>
                      <strong>Adults:</strong> 1-2 tablets every 4 hours (max 6
                      tablets/day)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-100 to-blue-200">
              <CardHeader className="bg-blue-900 text-white rounded-t-lg">
                <CardTitle>EFFERALGAN 1000mg</CardTitle>
                <CardDescription className="text-blue-100">
                  Maximum strength for severe pain - Adults only
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm font-medium">
                    8 effervescent tablets in ergonomic tube
                  </p>
                  <p className="text-sm text-blue-800">
                    Citrus flavor (grapefruit orange) for better palatability
                  </p>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Adults and teenagers (50kg+):</strong>
                    </p>
                    <ul className="space-y-1 ml-4">
                      <li>• 1 tablet per dose every 4 hours minimum</li>
                      <li>• Maximum: 3 tablets per day (3000mg)</li>
                      <li>
                        • For severe pain: up to 4000mg/day on medical advice
                        only
                      </li>
                    </ul>
                    <p className="text-destructive font-medium">
                      ⚠️ Not for children under 15 years
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Administer */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How to Administer EFFERALGAN
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-emerald-50">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="h-16 w-16 bg-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <span className="text-2xl font-bold text-white">1</span>
                    </div>
                    <h3 className="font-semibold mb-2">Dissolve</h3>
                    <p className="text-sm text-muted-foreground">
                      Dissolve one tablet in a glass of water (about 200ml) at
                      room temperature
                    </p>
                  </div>
                  <div>
                    <div className="h-16 w-16 bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <span className="text-2xl font-bold text-white">2</span>
                    </div>
                    <h3 className="font-semibold mb-2">Wait</h3>
                    <p className="text-sm text-muted-foreground">
                      Wait for the tablet to fully dissolve with tiny bubbles
                    </p>
                  </div>
                  <div>
                    <div className="h-16 w-16 bg-purple-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <span className="text-2xl font-bold text-white">3</span>
                    </div>
                    <h3 className="font-semibold mb-2">Drink</h3>
                    <p className="text-sm text-muted-foreground">
                      Drink the solution immediately for fast-acting relief
                    </p>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg border border-amber-200">
                  <p className="text-sm text-center">
                    <strong>Important:</strong> Do not exceed the recommended
                    dose and leave at least 4 hours between doses.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Navigation Cards */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">
              Explore More
            </h2>
            <p className="text-xl text-blue-700">
              Learn about paracetamol, safety, and pain management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-gradient-to-br from-blue-100 to-blue-200">
              <Link href="/understanding-paracetamol">
                <CardHeader>
                  <BookOpen className="h-12 w-12 text-blue-700 mx-auto mb-4 bg-white rounded-full p-2 shadow-md" />
                  <CardTitle className="text-blue-900">
                    Understanding Paracetamol
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-blue-800">
                    Learn how paracetamol works, its benefits, and proper usage
                    guidelines.
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-gradient-to-br from-blue-100 to-blue-200">
              <Link href="/paediatric">
                <CardHeader>
                  <Baby className="h-12 w-12 text-blue-700 mx-auto mb-4 bg-white rounded-full p-2 shadow-md" />
                  <CardTitle className="text-blue-900">
                    Paediatric Care
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-blue-800">
                    Safe pain relief for children with our specialized pediatric
                    formulations.
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-gradient-to-br from-blue-100 to-blue-200">
              <Link href="/pain-education">
                <CardHeader>
                  <GraduationCap className="h-12 w-12 text-blue-700 mx-auto mb-4 bg-white rounded-full p-2 shadow-md" />
                  <CardTitle className="text-blue-900">
                    Pain Education Hub
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-blue-800">
                    Comprehensive resources for understanding and managing
                    different types of pain.
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Safety Notice */}
      <section className="py-12 bg-destructive/10 border-t border-destructive/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-destructive text-center">
              Important Safety Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <Card className="border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-destructive text-lg">
                    ⚠️ Contraindications
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p>• Hypersensitivity to paracetamol or any excipients</p>
                  <p>• Severe liver impairment or active liver disease</p>
                  <p>• Children under 15 years (1000mg formulation)</p>
                </CardContent>
              </Card>

              <Card className="border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-destructive text-lg">
                    🚨 Special Warnings
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p>
                    • Risk of overdose - check other medicines for paracetamol
                  </p>
                  <p>• Avoid alcohol during treatment</p>
                  <p>• Consult doctor if symptoms persist</p>
                  <p>
                    • May cause serious skin reactions - discontinue if rash
                    occurs
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center space-y-4">
              <p className="text-muted-foreground">
                <strong>Always read the label and use as directed.</strong> Do
                not exceed the recommended dose. Overdose can cause serious
                liver damage. Keep out of reach of children.
              </p>
              <p className="text-sm text-muted-foreground">
                If you are pregnant, breastfeeding, or have kidney problems,
                consult your healthcare provider before use.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Brain,
  Heart,
  Thermometer,
  Clock,
  Shield,
  AlertTriangle,
} from "lucide-react";

export default function UnderstandingParacetamolPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero & Introduction Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Understanding Effervescent Paracetamol
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty mb-8">
              Effervescent paracetamol is a form of paracetamol that is fully
              dissolved in water before being taken. Because the medicine is
              already in liquid form, it does not need to break down in the
              stomach like regular tablets. This may allow the active ingredient
              to be absorbed more quickly, supporting faster relief of pain and
              fever when compared to some traditional solid forms of
              paracetamol.
            </p>
            <div className="max-w-3xl mx-auto text-base text-primary-foreground/80 mb-6">
              <p className="mb-2">
                When dissolved, effervescent tablets release tiny bubbles of
                carbon dioxide (CO₂). The release of CO₂ helps the solution move
                smoothly through the stomach into the small intestine, where
                absorption into the bloodstream occurs.
              </p>
              <p className="mb-2">
                This process means that the medicine can reach its peak
                concentration in the blood sooner, helping to manage pain and
                fever effectively.
              </p>
            </div>
            <div className="max-w-2xl mx-auto text-xs text-muted-foreground italic mt-4">
              Disclaimer: This information is for educational purposes only and
              is not a substitute for professional medical advice. Always follow
              the dosage instructions on the packaging or as advised by a
              qualified healthcare professional.
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How Paracetamol Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Understanding the science behind effective pain and fever relief
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <Brain className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Pain Relief Mechanism</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Paracetamol works in the brain and spinal cord to reduce pain
                  signals. It inhibits the production of prostaglandins,
                  chemicals that cause pain and inflammation, providing
                  effective relief from various types of pain.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Thermometer className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Fever Reduction</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  For fever relief, paracetamol acts on the hypothalamus in the
                  brain, which controls body temperature. It helps reset the
                  body's temperature control center, effectively reducing fever
                  and associated discomfort.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 bg-card rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">
              The EFFERALGAN Advantage
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Fast Absorption</h4>
                <p className="text-sm text-muted-foreground">
                  Effervescent tablets dissolve quickly for rapid absorption
                  into the bloodstream
                </p>
              </div>
              <div className="text-center">
                <Heart className="h-10 w-10 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Gentle on Stomach</h4>
                <p className="text-sm text-muted-foreground">
                  Unlike some pain relievers, paracetamol is gentle on the
                  stomach lining
                </p>
              </div>
              <div className="text-center">
                <Shield className="h-10 w-10 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Proven Efficacy</h4>
                <p className="text-sm text-muted-foreground">
                  Clinically proven to provide effective relief from pain and
                  fever
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Uses and Benefits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Uses and Benefits
            </h2>
            <p className="text-xl text-muted-foreground">
              Effective relief for a wide range of conditions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Headaches</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Tension headaches</li>
                  <li>• Migraine relief</li>
                  <li>• Sinus headaches</li>
                  <li>• Cluster headaches</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Body Pain</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Muscle aches</li>
                  <li>• Back pain</li>
                  <li>• Joint pain</li>
                  <li>• Menstrual pain</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Fever & Cold</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Fever reduction</li>
                  <li>• Cold symptoms</li>
                  <li>• Flu symptoms</li>
                  <li>• Post-vaccination fever</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Dental Pain</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Toothache</li>
                  <li>• Post-dental procedures</li>
                  <li>• Gum pain</li>
                  <li>• Wisdom tooth pain</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Arthritis</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Osteoarthritis pain</li>
                  <li>• Joint stiffness</li>
                  <li>• Morning pain relief</li>
                  <li>• Mobility improvement</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Other Conditions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Earache</li>
                  <li>• Sore throat</li>
                  <li>• Minor injuries</li>
                  <li>• Post-surgical pain</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Dosage Information */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Proper Dosage
            </h2>
            <p className="text-xl text-muted-foreground">
              Always follow dosage instructions for safe, effective relief
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-primary">EFFERALGAN 500mg</CardTitle>
                <CardDescription>
                  Standard strength for adults and children 12+
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Adults (18+ years)</h4>
                  <p className="text-sm text-muted-foreground">
                    1-2 tablets every 4-6 hours as needed
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Maximum: 8 tablets in 24 hours
                  </p>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold mb-2">Children (12-17 years)</h4>
                  <p className="text-sm text-muted-foreground">
                    1 tablet every 4-6 hours as needed
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Maximum: 4 tablets in 24 hours
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-primary">
                  EFFERALGAN 1000mg
                </CardTitle>
                <CardDescription>
                  Maximum strength for adults only
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">
                    Adults (18+ years only)
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    1 tablet every 6-8 hours as needed
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Maximum: 3 tablets in 24 hours
                  </p>
                </div>
                <Separator />
                <div className="bg-destructive/10 p-3 rounded-md">
                  <p className="text-sm font-medium text-destructive">
                    Not suitable for children under 18 years
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 bg-card rounded-lg p-6 max-w-4xl mx-auto">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Important Dosage Guidelines
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Do not exceed the maximum daily dose</li>
              <li>• Allow at least 4 hours between doses</li>
              <li>• Dissolve tablets completely in water before drinking</li>
              <li>• Do not take with other paracetamol-containing medicines</li>
              <li>
                • If symptoms persist for more than 3 days, consult a healthcare
                provider
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Safety Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Safety Information
            </h2>
            <p className="text-xl text-muted-foreground">
              Important safety considerations for responsible use
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="text-green-800">
                  Safe When Used Properly
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-green-700">
                  <li>• Follow dosage instructions carefully</li>
                  <li>• Suitable for most adults and children 12+</li>
                  <li>• Can be taken with or without food</li>
                  <li>• Generally well-tolerated</li>
                  <li>• Minimal drug interactions</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-800">
                  Important Warnings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-red-700">
                  <li>• Do not exceed recommended dose</li>
                  <li>• Overdose can cause serious liver damage</li>
                  <li>• Avoid alcohol while taking paracetamol</li>
                  <li>• Check other medicines for paracetamol content</li>
                  <li>• Consult doctor if you have liver problems</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 bg-primary/10 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-primary">
              When to Consult a Healthcare Provider
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Before Taking</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• If you have liver or kidney problems</li>
                  <li>• If you're pregnant or breastfeeding</li>
                  <li>• If you're taking other medications</li>
                  <li>• If you have allergies to paracetamol</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">During Treatment</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• If symptoms worsen or persist</li>
                  <li>• If you experience side effects</li>
                  <li>• If fever lasts more than 3 days</li>
                  <li>• If pain continues beyond recommended duration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

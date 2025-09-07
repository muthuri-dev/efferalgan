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
  Baby,
  Scale,
  Clock,
  Shield,
  AlertTriangle,
  Phone,
  Heart,
  Calculator,
} from "lucide-react";

export default function PaediatricPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-200 to-pink-400 text-pink-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-primary-foreground/10 rounded-full mb-6">
                <Baby className="h-12 w-12 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Efferalgan Paediatric
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 text-pretty max-w-3xl mx-auto">
              Gentle, Accurate Relief for Children (1 Month – 12 Years)
            </p>
            <p className="text-lg mb-8 text-primary-foreground/80 max-w-2xl mx-auto">
              Efferalgan Paediatric is a ready-to-use oral solution containing
              paracetamol for the management of fever and mild to moderate pain
              in children weighing between 4 kg and 32 kg (approximately 1 month
              to 12 years old). It is gentle, well-tolerated, and easy to
              administer, making it suitable for young children. Vanilla caramel
              flavour. 90 ml unbreakable bottle with child-resistant cap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
              <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded font-medium">
                Strength: 150 mg / 5 ml (30 mg / ml)
              </span>
              <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded font-medium">
                Dosing Tool: Weight-based pipette (kg)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Why a Weight-Based Pipette? */}
      <section className="py-16 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why a Weight-Based Pipette?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ensures accurate dosing by weight and simplifies dosing for
              parents and caregivers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-6 w-6 text-primary" />
                  Accurate Dosing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-left text-sm space-y-2">
                  <li>
                    • Paracetamol dosage for children is calculated by weight,
                    not age:{" "}
                    <strong>
                      15 mg/kg per dose, every 4–6 hours, up to 60 mg/kg per day
                    </strong>
                    .
                  </li>
                  <li>
                    • Pipette is marked in kilograms, allowing parents to draw
                    the exact amount based on their child’s weight — no complex
                    calculations required.
                  </li>
                  <li>
                    • Example: If a child weighs 10 kg, simply fill the pipette
                    up to the 10 kg mark for the correct single dose.
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-6 w-6 text-primary" />
                  Simplifies Dosing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-left text-sm space-y-2">
                  <li>
                    • Eliminates confusion about how many milliliters to give or
                    whether the dose might be too much or too little.
                  </li>
                  <li>
                    • Reduces the risk of accidental overdose or underdose.
                  </li>
                  <li>
                    • Example: If the child weighs 20 kg, fill to 16 kg, give,
                    then fill to 4 kg and give (16 + 4 = 20 kg total dose).
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Administer Efferalgan Paediatric */}
      <section className="py-16 bg-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How to Administer Efferalgan Paediatric
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Follow these 3 simple steps for safe and accurate dosing.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-6 w-6 text-primary" />
                  Step 1: Weigh the Child
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-left text-sm space-y-2">
                  <li>
                    • Always know your child’s weight before giving the
                    medicine.
                  </li>
                  <li>
                    • If you don’t have a scale, use the most recent clinic card
                    or health record weight.
                  </li>
                  <li>
                    • If neither is available, visit a pharmacy or clinic to
                    confirm the weight.
                  </li>
                  <li className="text-destructive">
                    ⚠️ Weight-based dosing is the safest and most accurate
                    method.
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-6 w-6 text-primary" />
                  Step 2: Draw the Syrup
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-left text-sm space-y-2">
                  <li>
                    • Insert the pipette into the bottle and draw up the syrup
                    to the mark matching your child’s weight.
                  </li>
                  <li>
                    • If the child weighs more than 16 kg: Fill the pipette to
                    16 kg, administer, then refill with the remaining weight
                    amount.
                  </li>
                  <li>
                    • Example: If the child weighs 20 kg, first fill to 16 kg,
                    give the dose. Then fill to 4 kg, give the second part. (16
                    + 4 = 20 kg total dose).
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-6 w-6 text-primary" />
                  Step 3: Administer the Dose
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-left text-sm space-y-2">
                  <li>• Place the pipette gently in your child’s mouth.</li>
                  <li>• Slowly press the plunger to release the syrup.</li>
                  <li>
                    • Ensure the child is sitting upright to prevent choking.
                  </li>
                  <li>
                    • After use, wash the pipette with warm water and let it air
                    dry.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Indications */}
      <section className="py-16 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Indications</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Efferalgan Paediatric is used for the relief of mild to moderate
              pain and fever in children aged 1 month to 12 years.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardContent>
                <ul className="text-left text-sm space-y-1 pt-4">
                  <li>• Fever caused by colds, flu, or other infections</li>
                  <li>• Fever following routine vaccinations</li>
                  <li>
                    • Pain associated with teething, toothache, earache,
                    headache, sore throat, minor injuries
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <p className="text-sm pt-4">
                  This medicine relieves symptoms but does not treat the
                  underlying cause.
                  <br />
                  If symptoms persist for more than 3 days, consult a healthcare
                  professional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contraindications */}
      <section className="py-16 bg-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Contraindications
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Do NOT give Efferalgan Paediatric if your child:
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardContent>
                <ul className="text-left text-sm space-y-2 pt-4">
                  <li>
                    • Is allergic to paracetamol or any ingredient in the
                    medicine
                  </li>
                  <li>• Has severe liver disease or serious liver problems</li>
                  <li>
                    • Is already taking another medicine containing paracetamol
                  </li>
                  <li>
                    • Has severe kidney problems (unless advised by a doctor)
                  </li>
                  <li>
                    • Has a hereditary condition such as fructose intolerance
                    (check product excipients)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Important Safety Information */}
      <section className="py-16 bg-pink-200/30 border-t border-pink-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-destructive text-center">
              Important Safety Information
            </h2>
            <ul className="text-center text-destructive mb-6 space-y-2 text-sm">
              <li>
                • Accidental overdose can cause serious harm. Seek medical
                attention immediately if suspected.
              </li>
              <li>• Do not exceed the recommended dose.</li>
              <li>
                • Allow 4–6 hours between doses and no more than 4 doses in 24
                hours.
              </li>
              <li>• Keep out of reach of children.</li>
              <li>
                • Always read the leaflet carefully before giving this medicine.
              </li>
              <li>
                • Consult a doctor or pharmacist if symptoms persist or if
                unsure about dosing.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Safe Pain Relief for Your Child
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              When used correctly, EFFERALGAN provides safe and effective pain
              and fever relief for children. Always follow dosing guidelines and
              consult your pediatrician when in doubt.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/faqs">View FAQs</Link>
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

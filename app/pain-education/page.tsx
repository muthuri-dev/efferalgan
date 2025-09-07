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
  Brain,
  Activity,
  Clock,
  AlertCircle,
  Heart,
  Stethoscope,
  BookOpen,
  Target,
  Zap,
  Shield,
} from "lucide-react";

export default function PainEducationPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-primary-foreground/10 rounded-full mb-6">
                <Brain className="h-12 w-12 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Pain Education Hub
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 text-pretty max-w-3xl mx-auto">
              Comprehensive resources for understanding and managing different
              types of pain effectively
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#understanding-pain">Start Learning</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Understanding Pain */}
      <section id="understanding-pain" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Understanding Pain
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pain is your body's way of signaling that something needs
              attention. Learn how pain works and why it's important.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">What is Pain?</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Pain is a complex experience that involves both physical
                  sensations and emotional responses. It serves as a protective
                  mechanism, alerting us to potential or actual tissue damage
                  and motivating us to take action.
                </p>
                <p>
                  The pain experience involves multiple components working
                  together: sensory receptors detect harmful stimuli, nerves
                  transmit signals to the brain, and the brain interprets these
                  signals as pain while considering emotional and psychological
                  factors.
                </p>
                <p>
                  Understanding pain helps us make better decisions about
                  treatment and management, leading to improved quality of life
                  and better health outcomes.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 rounded-2xl">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <Activity className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h4 className="font-semibold mb-2">Detection</h4>
                    <p className="text-sm text-muted-foreground">
                      Nerve endings sense harmful stimuli
                    </p>
                  </div>
                  <div>
                    <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h4 className="font-semibold mb-2">Transmission</h4>
                    <p className="text-sm text-muted-foreground">
                      Signals travel to the brain
                    </p>
                  </div>
                  <div>
                    <Brain className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h4 className="font-semibold mb-2">Processing</h4>
                    <p className="text-sm text-muted-foreground">
                      Brain interprets the signals
                    </p>
                  </div>
                  <div>
                    <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h4 className="font-semibold mb-2">Response</h4>
                    <p className="text-sm text-muted-foreground">
                      Emotional and physical reaction.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Pain */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Types of Pain
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Different types of pain require different approaches to management
              and treatment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="bg-blue-200 border border-blue-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-primary" />
                  Acute Pain
                </CardTitle>
                <CardDescription>
                  Short-term pain with a clear cause
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Acute pain is sudden, sharp, and usually lasts for a short
                    period (less than 3-6 months). It serves as a warning signal
                    and typically improves as the underlying cause heals.
                  </p>
                  <div>
                    <h4 className="font-semibold mb-2">Common Examples:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Headaches and migraines</li>
                      <li>• Toothaches</li>
                      <li>• Muscle strains and sprains</li>
                      <li>• Post-surgical pain</li>
                      <li>• Broken bones</li>
                      <li>• Burns and cuts</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <p className="text-sm">
                      <strong>Treatment:</strong> Often responds well to
                      over-the-counter pain relievers like paracetamol, rest,
                      and addressing the underlying cause.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-200 border border-blue-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Activity className="h-6 w-6 text-primary" />
                  Chronic Pain
                </CardTitle>
                <CardDescription>
                  Long-lasting pain that persists beyond normal healing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Chronic pain persists for more than 3-6 months, often
                    continuing even after the original injury has healed. It can
                    significantly impact daily life and requires comprehensive
                    management.
                  </p>
                  <div>
                    <h4 className="font-semibold mb-2">Common Examples:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Arthritis</li>
                      <li>• Fibromyalgia</li>
                      <li>• Chronic back pain</li>
                      <li>• Neuropathic pain</li>
                      <li>• Chronic headaches</li>
                      <li>• Cancer-related pain</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <p className="text-sm">
                      <strong>Treatment:</strong> Requires a multidisciplinary
                      approach including medication, physical therapy,
                      psychological support, and lifestyle modifications.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Common Pain Conditions */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Common Pain Conditions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Learn about frequent pain conditions and their characteristics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-blue-200 border border-blue-500">
              <CardHeader>
                <CardTitle className="text-lg">Headaches</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Range from tension headaches to severe migraines, often
                  triggered by stress, dehydration, or hormonal changes.
                </p>
                <div className="text-sm">
                  <p>
                    <strong>Management:</strong> Rest, hydration, stress
                    reduction, and appropriate pain relief medication.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-200 border border-blue-500">
              <CardHeader>
                <CardTitle className="text-lg">Back Pain</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  One of the most common pain complaints, often caused by muscle
                  strain, poor posture, or disc problems.
                </p>
                <div className="text-sm">
                  <p>
                    <strong>Management:</strong> Gentle exercise, proper
                    posture, heat/cold therapy, and pain medication when needed.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-200 border border-blue-500">
              <CardHeader>
                <CardTitle className="text-lg">Joint Pain</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Often related to arthritis, overuse, or injury, affecting
                  mobility and quality of life.
                </p>
                <div className="text-sm">
                  <p>
                    <strong>Management:</strong> Anti-inflammatory medications,
                    gentle exercise, weight management, and joint protection.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-200 border border-blue-500">
              <CardHeader>
                <CardTitle className="text-lg">Muscle Pain</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Can result from overuse, tension, injury, or underlying
                  conditions like fibromyalgia.
                </p>
                <div className="text-sm">
                  <p>
                    <strong>Management:</strong> Rest, gentle stretching,
                    massage, heat therapy, and appropriate pain relief.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-200 border border-blue-500">
              <CardHeader>
                <CardTitle className="text-lg">Dental Pain</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Often severe and requiring prompt dental attention, can be
                  caused by decay, infection, or injury.
                </p>
                <div className="text-sm">
                  <p>
                    <strong>Management:</strong> Immediate dental care, pain
                    medication for temporary relief, and good oral hygiene.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-200 border border-blue-500">
              <CardHeader>
                <CardTitle className="text-lg">Menstrual Pain</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Cramping and discomfort during menstruation, varying in
                  intensity from mild to severe.
                </p>
                <div className="text-sm">
                  <p>
                    <strong>Management:</strong> Heat therapy, gentle exercise,
                    relaxation techniques, and pain relief medication.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pain Management Strategies */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pain Management Strategies
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Effective pain management often involves a combination of
              approaches
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-blue-200 border border-blue-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Target className="h-6 w-6 text-primary" />
                  Pharmacological Approaches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Medications can be highly effective for pain relief when
                    used appropriately and safely.
                  </p>
                  <div>
                    <h4 className="font-semibold mb-2">Common Options:</h4>
                    <ul className="text-sm space-y-1">
                      <li>
                        • <strong>Paracetamol:</strong> First-line treatment for
                        mild to moderate pain
                      </li>
                      <li>
                        • <strong>NSAIDs:</strong> Anti-inflammatory pain
                        relievers
                      </li>
                      <li>
                        • <strong>Topical treatments:</strong> Creams and gels
                        for localized pain
                      </li>
                      <li>
                        • <strong>Prescription medications:</strong> For severe
                        or chronic pain
                      </li>
                    </ul>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <p className="text-sm">
                      <strong>Important:</strong> Always follow dosing
                      instructions and consult healthcare providers for
                      persistent or severe pain.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-100 border border-blue-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Heart className="h-6 w-6 text-primary" />
                  Non-Pharmacological Approaches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Many effective pain management techniques don't involve
                    medication and can be used alongside or instead of drugs.
                  </p>
                  <div>
                    <h4 className="font-semibold mb-2">
                      Effective Techniques:
                    </h4>
                    <ul className="text-sm space-y-1">
                      <li>
                        • <strong>Heat/Cold therapy:</strong> Reduces
                        inflammation and muscle tension
                      </li>
                      <li>
                        • <strong>Exercise:</strong> Gentle movement and
                        stretching
                      </li>
                      <li>
                        • <strong>Relaxation techniques:</strong> Deep
                        breathing, meditation
                      </li>
                      <li>
                        • <strong>Physical therapy:</strong> Professional
                        movement therapy
                      </li>
                      <li>
                        • <strong>Massage:</strong> Improves circulation and
                        reduces tension
                      </li>
                      <li>
                        • <strong>Acupuncture:</strong> Traditional pain relief
                        method
                      </li>
                    </ul>
                  </div>
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <p className="text-sm">
                      <strong>Benefit:</strong> These approaches often have
                      fewer side effects and can provide long-term pain
                      management benefits.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* When to Seek Help */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              When to Seek Medical Help
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Knowing when to consult a healthcare provider is crucial for
              proper pain management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="bg-blue-100 border border-blue-300">
              <CardHeader>
                <CardTitle className="text-destructive flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Seek Immediate Medical Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2">
                  <li>• Severe, sudden onset pain</li>
                  <li>• Pain following a serious injury or accident</li>
                  <li>• Chest pain or difficulty breathing</li>
                  <li>
                    • Severe headache with fever, stiff neck, or vision changes
                  </li>
                  <li>• Abdominal pain with vomiting or fever</li>
                  <li>
                    • Pain with signs of infection (fever, redness, swelling)
                  </li>
                  <li>• Loss of function or numbness</li>
                  <li>• Pain that prevents normal activities completely</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-blue-100 border border-blue-300">
              <CardHeader>
                <CardTitle className="text-primary flex items-center gap-2">
                  <Stethoscope className="h-5 w-5" />
                  Schedule a Medical Consultation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2">
                  <li>• Pain persisting for more than a few days</li>
                  <li>• Pain that interferes with sleep or daily activities</li>
                  <li>
                    • Pain that doesn't respond to over-the-counter medications
                  </li>
                  <li>• Recurring pain episodes</li>
                  <li>• Pain with unexplained weight loss</li>
                  <li>• Changes in pain patterns or intensity</li>
                  <li>• Pain affecting mental health or mood</li>
                  <li>• Uncertainty about appropriate treatment</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pain Assessment */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Assessing Your Pain
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Understanding and describing your pain helps healthcare providers
              provide better treatment
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-blue-100 border border-blue-300">
              <CardHeader>
                <CardTitle>Pain Assessment Questions</CardTitle>
                <CardDescription>
                  Consider these factors when evaluating your pain
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Pain Characteristics</h4>
                    <ul className="text-sm space-y-2">
                      <li>
                        • <strong>Location:</strong> Where exactly does it hurt?
                      </li>
                      <li>
                        • <strong>Intensity:</strong> Rate from 1-10 (10 being
                        worst imaginable)
                      </li>
                      <li>
                        • <strong>Quality:</strong> Sharp, dull, burning,
                        throbbing, cramping?
                      </li>
                      <li>
                        • <strong>Duration:</strong> How long has it lasted?
                      </li>
                      <li>
                        • <strong>Pattern:</strong> Constant or comes and goes?
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Contributing Factors</h4>
                    <ul className="text-sm space-y-2">
                      <li>
                        • <strong>Triggers:</strong> What makes it worse?
                      </li>
                      <li>
                        • <strong>Relief:</strong> What makes it better?
                      </li>
                      <li>
                        • <strong>Time:</strong> When is it worst/best?
                      </li>
                      <li>
                        • <strong>Activities:</strong> How does it affect daily
                        life?
                      </li>
                      <li>
                        • <strong>Associated symptoms:</strong> Nausea, fever,
                        weakness?
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                  <p className="text-sm">
                    <strong>Tip:</strong> Keep a pain diary to track patterns
                    and triggers. This information is valuable for healthcare
                    providers in developing an effective treatment plan.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Additional Resources
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore more information about pain management and EFFERALGAN
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-blue-200 border border-blue-500 hover:shadow-lg transition-shadow cursor-pointer">
              <Link href="/understanding-paracetamol">
                <CardHeader>
                  <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Understanding Paracetamol</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Learn how paracetamol works, its benefits, and proper usage
                    guidelines for effective pain relief.
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>

            <Card className="bg-blue-200 border border-blue-500 hover:shadow-lg transition-shadow cursor-pointer">
              <Link href="/paediatric">
                <CardHeader>
                  <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Pediatric Pain Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Safe pain relief for children with specialized dosing
                    guidelines and safety considerations.
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>

            <Card className="bg-blue-200 border border-blue-500 hover:shadow-lg transition-shadow cursor-pointer">
              <Link href="/faqs">
                <CardHeader>
                  <AlertCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Find answers to common questions about EFFERALGAN, dosing,
                    safety, and pain management.
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Take Control of Your Pain
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Understanding pain is the first step toward effective management.
              Use this knowledge to make informed decisions about your pain
              relief and when to seek professional help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/">Explore EFFERALGAN</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/manufacturer-upsa">About UPSA</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

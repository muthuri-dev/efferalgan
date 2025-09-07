import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Phone, Mail, Clock } from "lucide-react"

export default function FAQsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Frequently Asked Questions</h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Find answers to common questions about EFFERALGAN paracetamol
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <a href="#general">General Questions</a>
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <a href="#dosage">Dosage & Administration</a>
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <a href="#safety">Safety & Side Effects</a>
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <a href="#interactions">Interactions</a>
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              <a href="#storage">Storage & Handling</a>
            </Badge>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* General Questions */}
          <div id="general" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-primary">General Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="what-is-efferalgan">
                <AccordionTrigger className="text-left">What is EFFERALGAN?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN is a brand of paracetamol (acetaminophen) available in effervescent tablet form. It
                  provides fast, effective relief from pain and fever. The effervescent formulation allows for quick
                  dissolution and rapid absorption, making it ideal for fast relief.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="how-does-it-work">
                <AccordionTrigger className="text-left">How does EFFERALGAN work?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN works by blocking the production of prostaglandins in the brain and spinal cord.
                  Prostaglandins are chemicals that cause pain and fever. By reducing their production, EFFERALGAN
                  effectively relieves pain and reduces fever.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="difference-strengths">
                <AccordionTrigger className="text-left">
                  What's the difference between 500mg and 1000mg?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN 500mg is suitable for adults and children over 12 years for mild to moderate pain.
                  EFFERALGAN 1000mg is a higher strength formulation for adults only (18+ years) and is designed for
                  more severe pain and fever. The 1000mg strength should not be given to children under 18 years.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="how-fast-works">
                <AccordionTrigger className="text-left">How quickly does EFFERALGAN work?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN typically begins to work within 30-60 minutes of taking it. The effervescent formulation
                  allows for faster absorption compared to regular tablets. Peak pain relief is usually achieved within
                  1-2 hours.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="how-long-lasts">
                <AccordionTrigger className="text-left">How long does the effect last?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  The pain-relieving and fever-reducing effects of EFFERALGAN typically last 4-6 hours. This is why the
                  recommended dosing interval is every 4-6 hours as needed, with a minimum of 4 hours between doses.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Dosage & Administration */}
          <div id="dosage" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-primary">Dosage & Administration</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="correct-dose">
                <AccordionTrigger className="text-left">What is the correct dose for adults?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  For EFFERALGAN 500mg: Adults can take 1-2 tablets every 4-6 hours as needed, with a maximum of 8
                  tablets in 24 hours. For EFFERALGAN 1000mg: Adults can take 1 tablet every 6-8 hours as needed, with a
                  maximum of 3 tablets in 24 hours.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="children-dose">
                <AccordionTrigger className="text-left">Can children take EFFERALGAN?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN 500mg can be given to children aged 12-17 years: 1 tablet every 4-6 hours as needed,
                  maximum 4 tablets in 24 hours. EFFERALGAN 1000mg is not suitable for children under 18 years. For
                  children under 12, consult a healthcare provider for appropriate paracetamol formulations.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="how-to-take">
                <AccordionTrigger className="text-left">How should I take EFFERALGAN?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Dissolve the tablet completely in a glass of water (approximately 200ml). Stir if necessary and drink
                  immediately. Do not swallow the tablet whole. The effervescent tablet should fizz and dissolve
                  completely before drinking.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="with-food">
                <AccordionTrigger className="text-left">Should I take EFFERALGAN with food?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN can be taken with or without food. Unlike some pain relievers, paracetamol does not
                  irritate the stomach, so it's safe to take on an empty stomach. However, taking it with food may help
                  if you have a sensitive stomach.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="missed-dose">
                <AccordionTrigger className="text-left">What if I miss a dose?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN is taken as needed for pain or fever, so there's no regular dosing schedule to maintain. If
                  you need pain relief and it's been at least 4 hours since your last dose, you can take the next dose.
                  Never double up on doses.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Safety & Side Effects */}
          <div id="safety" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-primary">Safety & Side Effects</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="side-effects">
                <AccordionTrigger className="text-left">What are the side effects of EFFERALGAN?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN is generally well-tolerated when used as directed. Rare side effects may include nausea,
                  rash, or allergic reactions. Serious side effects are uncommon but can include liver problems if the
                  maximum dose is exceeded. If you experience any unusual symptoms, stop taking EFFERALGAN and consult a
                  healthcare provider.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="overdose">
                <AccordionTrigger className="text-left">What happens if I take too much?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Taking more than the recommended dose can cause serious liver damage, which may not be immediately
                  apparent. Symptoms of overdose may include nausea, vomiting, loss of appetite, and abdominal pain. If
                  you suspect an overdose, seek immediate medical attention, even if you feel well.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="allergic-reaction">
                <AccordionTrigger className="text-left">
                  What should I do if I have an allergic reaction?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Stop taking EFFERALGAN immediately and seek medical attention if you experience signs of an allergic
                  reaction such as rash, itching, swelling (especially of face, tongue, or throat), severe dizziness, or
                  trouble breathing. Severe allergic reactions are rare but require immediate medical treatment.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="pregnancy">
                <AccordionTrigger className="text-left">Is EFFERALGAN safe during pregnancy?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Paracetamol is generally considered safe during pregnancy when used as directed. However, you should
                  always consult your healthcare provider before taking any medication during pregnancy or while
                  breastfeeding to ensure it's appropriate for your specific situation.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="liver-problems">
                <AccordionTrigger className="text-left">
                  Can I take EFFERALGAN if I have liver problems?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  If you have liver disease or problems, consult your healthcare provider before taking EFFERALGAN. They
                  may recommend a lower dose or suggest alternative pain relief options. People with severe liver
                  disease should avoid paracetamol.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Interactions */}
          <div id="interactions" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-primary">Drug Interactions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="other-medications">
                <AccordionTrigger className="text-left">Can I take EFFERALGAN with other medications?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN has fewer drug interactions compared to other pain relievers. However, always check with
                  your pharmacist or healthcare provider before combining it with other medications, especially if
                  you're taking blood thinners, seizure medications, or other paracetamol-containing products.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="alcohol">
                <AccordionTrigger className="text-left">Can I drink alcohol while taking EFFERALGAN?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  It's best to avoid or limit alcohol consumption while taking EFFERALGAN. Both alcohol and paracetamol
                  are processed by the liver, and combining them can increase the risk of liver damage, especially with
                  regular use or higher doses.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="other-paracetamol">
                <AccordionTrigger className="text-left">
                  Can I take other paracetamol products with EFFERALGAN?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  No, do not take other paracetamol-containing medications while using EFFERALGAN. Many over-the-counter
                  cold, flu, and pain medications contain paracetamol. Always check the ingredients list and consult a
                  pharmacist if you're unsure to avoid accidental overdose.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="other-painkillers">
                <AccordionTrigger className="text-left">
                  Can I take EFFERALGAN with ibuprofen or aspirin?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  EFFERALGAN can generally be taken with ibuprofen or aspirin as they work differently and don't
                  interact. However, always consult your healthcare provider or pharmacist before combining pain
                  medications, especially if you have underlying health conditions or take other medications.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Storage & Handling */}
          <div id="storage" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-primary">Storage & Handling</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="storage">
                <AccordionTrigger className="text-left">How should I store EFFERALGAN?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Store EFFERALGAN in a cool, dry place below 25°C (77°F). Keep the tablets in their original packaging
                  to protect from moisture. Do not store in the bathroom or kitchen where humidity levels are high. Keep
                  out of reach of children.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="expiry">
                <AccordionTrigger className="text-left">Can I use EFFERALGAN after the expiry date?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  No, do not use EFFERALGAN after the expiry date printed on the package. Expired medications may not be
                  effective and could potentially be harmful. Dispose of expired medications safely through a pharmacy
                  take-back program.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="damaged-tablets">
                <AccordionTrigger className="text-left">
                  What if the tablets are damaged or discolored?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Do not use tablets that are cracked, broken, or have changed color. This may indicate that the
                  medication has been damaged by moisture or heat and may not be safe or effective. Return damaged
                  products to your pharmacy.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="disposal">
                <AccordionTrigger className="text-left">How should I dispose of unused EFFERALGAN?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Take unused or expired EFFERALGAN to your local pharmacy for safe disposal. Do not throw medications
                  in household trash or flush them down the toilet, as this can harm the environment.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-12 bg-destructive/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-destructive/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-6 w-6" />
                Emergency Information
              </CardTitle>
              <CardDescription>If you experience a medical emergency or suspect an overdose</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Phone className="h-8 w-8 text-destructive mx-auto mb-2" />
                  <h4 className="font-semibold">Emergency Services</h4>
                  <p className="text-sm text-muted-foreground">Call your local emergency number immediately</p>
                </div>
                <div className="text-center">
                  <Clock className="h-8 w-8 text-destructive mx-auto mb-2" />
                  <h4 className="font-semibold">Poison Control</h4>
                  <p className="text-sm text-muted-foreground">Contact your local poison control center</p>
                </div>
                <div className="text-center">
                  <Mail className="h-8 w-8 text-destructive mx-auto mb-2" />
                  <h4 className="font-semibold">Healthcare Provider</h4>
                  <p className="text-sm text-muted-foreground">Contact your doctor or pharmacist for advice</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            If you can't find the answer you're looking for, consult your healthcare provider or pharmacist
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Card className="p-6">
              <h3 className="font-semibold mb-2">Ask Your Pharmacist</h3>
              <p className="text-sm text-muted-foreground">
                Your local pharmacist is a great resource for medication questions
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="font-semibold mb-2">Consult Your Doctor</h3>
              <p className="text-sm text-muted-foreground">For medical advice specific to your condition</p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

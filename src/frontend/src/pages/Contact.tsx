import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSubmitEnquiry } from "../hooks/useQueries";

const WA_URL = "https://wa.me/61488841883";
const WA_PHONE = "0488 841 883";

const serviceOptions = [
  "Bond Cleaning",
  "Carpet Cleaning",
  "Oven Cleaning",
  "Wall Washing",
  "Window Cleaning",
  "Bathroom & Kitchen",
  "Full Package",
];

const whyBookItems = [
  "100% Bond Back Guarantee",
  "All Perth Suburbs Covered",
  "Same-Day Booking Available",
  "Professional Equipment & Products",
  "REIWA Checklist Followed",
  "Insured & Experienced Team",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  suburb: string;
  moveOutDate: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  serviceType: "",
  suburb: "",
  moveOutDate: "",
  message: "",
};

// Obfuscated so email is not visible in HTML source
const getRecipient = () =>
  atob("aHVtcHR5ZHVtcHR5Ym9uZGNsZWFuaW5nQGdtYWlsLmNvbQ==");

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const { mutate: submitEnquiry, isPending } = useSubmitEnquiry();

  useEffect(() => {
    document.title =
      "Get a Free Bond Cleaning Quote | Tru Best Bond Cleaning Perth";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      (meta as HTMLMetaElement).name = "description";
      document.head.appendChild(meta);
    }
    (meta as HTMLMetaElement).content =
      "Get a free bond cleaning quote from Tru Best Bond Cleaning Perth. Fill in our quick form or WhatsApp us on 0488841883. We cover all Perth suburbs.";
  }, []);

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.serviceType) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const recipient = getRecipient();
    const subject = encodeURIComponent(`Bond Cleaning Enquiry - ${form.name}`);
    const body = encodeURIComponent(
      `Bond Cleaning Enquiry from Website\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService Required: ${form.serviceType}\nSuburb/Address: ${form.suburb}\nMove-Out Date: ${form.moveOutDate}\nMessage:\n${form.message}\n\n---\nSent via Tru Best Bond Cleaning Perth website`,
    );

    // Open customer's email client
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

    // Also save to backend
    submitEnquiry(
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        serviceType: form.serviceType,
        message: `Suburb: ${form.suburb}\nMove-Out: ${form.moveOutDate}\n${form.message}`,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setForm(initialForm);
          toast.success("Enquiry submitted! Check your email client to send.");
        },
        onError: () => {
          setSubmitted(true);
          toast.success(
            "Your email client has been opened. Please send the email to complete your enquiry.",
          );
        },
      },
    );
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Get Your Free Bond Cleaning Quote
          </h1>
          <p className="font-body text-lg text-white/80 max-w-2xl">
            Fill in the form below and we will get back to you fast with a clear
            written quote. Or WhatsApp us right now for an instant response.
          </p>
        </div>
      </section>

      <section className="section-py">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div
                  className="bg-secondary rounded-2xl p-12 text-center"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle2 className="h-16 w-16 text-accent mx-auto mb-4" />
                  <h2 className="font-heading text-2xl font-bold text-primary mb-3">
                    Enquiry Sent!
                  </h2>
                  <p className="font-body text-muted-foreground mb-6">
                    Your email client has been opened with all your details.
                    Please send the email to complete your enquiry. We will get
                    back to you shortly.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    className="btn-green font-body"
                  >
                    Send Another Enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <h2 className="font-heading text-2xl font-bold text-primary">
                    Request a Free Quote
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="font-body text-sm font-semibold"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Jane Smith"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                        data-ocid="contact.name_input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="font-body text-sm font-semibold"
                      >
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="jane@example.com"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                        data-ocid="contact.email_input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="font-body text-sm font-semibold"
                      >
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="04XX XXX XXX"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        required
                        data-ocid="contact.phone_input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="service"
                        className="font-body text-sm font-semibold"
                      >
                        Service Required *
                      </Label>
                      <Select
                        value={form.serviceType}
                        onValueChange={(v) => handleChange("serviceType", v)}
                      >
                        <SelectTrigger data-ocid="contact.service_select">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="suburb"
                        className="font-body text-sm font-semibold"
                      >
                        Suburb / Address
                      </Label>
                      <Input
                        id="suburb"
                        type="text"
                        placeholder="e.g. Subiaco, WA"
                        value={form.suburb}
                        onChange={(e) => handleChange("suburb", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="moveOutDate"
                        className="font-body text-sm font-semibold"
                      >
                        Move-Out Date
                      </Label>
                      <Input
                        id="moveOutDate"
                        type="date"
                        value={form.moveOutDate}
                        onChange={(e) =>
                          handleChange("moveOutDate", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="font-body text-sm font-semibold"
                    >
                      Additional Details
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your property \u2014 number of bedrooms, any special requirements..."
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      rows={5}
                      data-ocid="contact.message_textarea"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="btn-green w-full font-body text-base"
                    disabled={isPending}
                    data-ocid="contact.submit_button"
                  >
                    {isPending ? "Submitting..." : "Send My Enquiry"}
                  </Button>

                  <p className="font-body text-xs text-muted-foreground text-center">
                    Clicking send will open your email client with all your
                    details pre-filled.
                  </p>
                </form>
              )}
            </div>

            {/* Contact info sidebar */}
            <div className="space-y-6">
              <div className="bg-secondary rounded-2xl p-6">
                <h3 className="font-heading text-xl font-bold text-primary mb-4">
                  Prefer to Chat?
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-5">
                  Message us on WhatsApp right now for an instant free quote. We
                  respond fast \u2014 usually within minutes.
                </p>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="btn-green w-full font-body">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp Us Now
                  </Button>
                </a>
                <p className="font-body text-sm text-center text-muted-foreground mt-3">
                  {WA_PHONE}
                </p>
              </div>

              <div className="bg-white border border-border rounded-2xl p-6 space-y-4">
                <h3 className="font-heading text-lg font-bold text-primary">
                  Why Book With Us?
                </h3>
                {whyBookItems.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-accent flex-shrink-0" />
                    <p className="font-body text-sm text-foreground">{item}</p>
                  </div>
                ))}
              </div>

              <div className="bg-primary text-white rounded-2xl p-6">
                <Phone className="h-8 w-8 text-accent mb-3" />
                <h3 className="font-heading text-lg font-bold mb-2">
                  Call or WhatsApp
                </h3>
                <p className="font-body text-white/80 text-sm mb-4">
                  Available 7 days a week, 7am to 7pm across Perth.
                </p>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body font-bold text-accent text-lg hover:underline"
                >
                  {WA_PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Section } from "@/components/sections/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    messageType: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      // Validate required fields
      if (!formData.name || !formData.email || !formData.messageType || !formData.message) {
        throw new Error("Please fill in all required fields");
      }

      // Format the message for WhatsApp
      const messageTypeLabels: Record<string, string> = {
        csr: "CSR Partnership Inquiry",
        restaurant: "Restaurant/Food Business Partnership",
        volunteer: "Volunteer Opportunity",
        general: "General Inquiry",
        other: "Other",
      };

      const whatsappMessage = `*New Contact Form Submission*

📧 *Name:* ${formData.name}
📝 *Email:* ${formData.email}
🏢 *Organization:* ${formData.organization || "Not provided"}
📋 *Inquiry Type:* ${messageTypeLabels[formData.messageType] || formData.messageType}

💬 *Message:*
${formData.message}

---
_Sent from Bhamasha Trust Website_`;

      // Encode the message for URL
      const encodedMessage = encodeURIComponent(whatsappMessage);
      
      // WhatsApp number (without + prefix, just country code and number)
      const whatsappNumber = "918849698524";
      
      // Open WhatsApp with the pre-filled message
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
      
      // Open in new tab
      window.open(whatsappUrl, "_blank");

      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        organization: "",
        messageType: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError(
        error instanceof Error ? error.message : "Failed to submit form. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Hero Section */}
      <Section variant="primary" className="pt-8 md:pt-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Get in <span className="text-[var(--bhamasha-primary-dark)]">Touch</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Whether you're a CSR team looking to fulfill obligations or a restaurant wanting to reduce waste, we're here to help. Get in touch and let's create impact together.
          </p>
        </div>
      </Section>

      {/* Contact Form and Info */}
      <Section variant="default">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                <CardDescription>
                  Choose your inquiry type below. For CSR partnerships, we'll discuss compliance, reporting, and impact metrics. For restaurant onboarding, we'll customize a collection schedule that works for you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organization">Organization</Label>
                    <Input
                      id="organization"
                      name="organization"
                      type="text"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Your organization (optional)"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="messageType">Message Type *</Label>
                    <Select
                      value={formData.messageType}
                      onValueChange={(value) =>
                        setFormData({ ...formData, messageType: value })
                      }
                      required
                    >
                      <SelectTrigger id="messageType" className="w-full">
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="csr">CSR Partnership Inquiry</SelectItem>
                        <SelectItem value="restaurant">Restaurant/Food Business Partnership</SelectItem>
                        <SelectItem value="volunteer">Volunteer Opportunity</SelectItem>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      rows={6}
                    />
                  </div>

                  {submitError && (
                    <Alert variant="destructive">
                      <AlertDescription>{submitError}</AlertDescription>
                    </Alert>
                  )}
                  {submitSuccess && (
                    <Alert className="bg-green-50 border-green-200 text-green-800">
                      <AlertDescription>
                        Thank you for your message! We'll get back to you soon.
                      </AlertDescription>
                    </Alert>
                  )}
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-[var(--bhamasha-primary)] hover:bg-[var(--bhamasha-primary-dark)] text-white disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>
                  Reach out to us through any of these channels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-[var(--bhamasha-primary)] mt-1" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">
                      contact@bhamashatrust.org
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-[var(--bhamasha-primary)] mt-1" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <a 
                      href="tel:+917202033384" 
                      className="text-sm text-muted-foreground hover:text-[var(--bhamasha-primary)] transition-colors block"
                    >
                      +91 72020 33384
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MessageCircle className="h-5 w-5 text-[var(--bhamasha-primary)] mt-1" />
                  <div>
                    <p className="font-medium">WhatsApp</p>
                    <a 
                      href="https://wa.me/918849698524" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-[var(--bhamasha-primary)] transition-colors block"
                    >
                      +91 88496 98524
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-[var(--bhamasha-primary)] mt-1" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      403, 4th Floor, 'Samruddhi',<br />
                      Opp. Old High Court, B/H Navdeep Bldg.,<br />
                      Navrangpura, Ahmedabad-380014
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Partnership Inquiries</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  For CSR partnerships, restaurant partnerships, or volunteer
                  opportunities, please use the contact form or reach out
                  directly via email.
                </p>
                <div className="space-y-3">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-soft)] hover:border-[var(--bhamasha-primary-vibrant)]"
                  >
                    <a href="mailto:contact@bhamashatrust.org">
                      Email Us Directly
                    </a>
                  </Button>
                  <Button
                    asChild
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    <a 
                      href="https://wa.me/918849698524" 
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp Us
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}


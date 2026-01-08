import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/index/Footer"

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would handle sending the form data to your backend or service
    setSubmitted(true);
  };

  return (
    <div className="bg-black min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-6 py-20 pt-32">
        <div className="relative z-10 w-full max-w-2xl xl:max-w-5xl mx-auto">
          <Card className="bg-secondary border border-primary/20 shadow-lg shadow-primary/10 px-0 md:px-8">
            <CardHeader className="text-left">
              <CardTitle className="text-4xl font-bold text-white mb-2 mt-6 tracking-wider transition-all duration-300">
                Contact Us
              </CardTitle>
              <p className="text-accent/80 mb-6 text-lg">
                We'd love to hear from you. Fill out the form and our team will get back to you soon.
              </p>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <div className="text-center py-16">
                  <h2 className="text-2xl font-semibold text-primary mb-2">Thank you!</h2>
                  <p className="text-accent/80">Your message has been received. We'll be in touch soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="md:flex md:space-x-6">
                    <div className="flex-1 mb-6 md:mb-0">
                      <label className="block text-accent/80 mb-1 font-medium" htmlFor="name">
                        Name
                      </label>
                      <input
                        className="w-full h-12 px-4 rounded-lg bg-card border border-primary/40 focus:border-primary focus:shadow-lg text-white placeholder:text-white/60 transition-all duration-300 outline-none"
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-accent/80 mb-1 font-medium" htmlFor="email">
                        Email
                      </label>
                      <input
                        className="w-full h-12 px-4 rounded-lg bg-card border border-primary/40 focus:border-primary focus:shadow-lg text-white placeholder:text-white/60 transition-all duration-300 outline-none"
                        type="email"
                        id="email"
                        name="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-accent/80 mb-1 font-medium" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      className="w-full px-4 py-3 rounded-lg bg-card border border-primary/40 focus:border-primary focus:shadow-lg text-white placeholder:text-white/60 transition-all duration-300 outline-none resize-none"
                      id="message"
                      name="message"
                      placeholder="How can we help you?"
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary text-white hover:bg-primary/80 px-4 h-12 rounded-lg shadow-lg hover:shadow-primary/30 transition-all duration-300 font-semibold text-lg"
                  >
                    Send Message
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
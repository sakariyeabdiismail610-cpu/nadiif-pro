"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  Menu,
  X,
  Sparkles,
  Home,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  Star,
  CalendarDays,
  Mail,
  Leaf,
  Heart,
  ThumbsUp,
  ChevronDown,
} from "lucide-react";

import Hero3D from "../components/hero3D";

const WHATSAPP_NUMBER = "252633665112";
const BOOKING_EMAIL = "sakariyeabdiismail610@gmail.com";

const EMAILJS_SERVICE_ID = "service_hqg9vi9";
const EMAILJS_TEMPLATE_ID = "template_3z4wcli";
const EMAILJS_PUBLIC_KEY = "VENlypPJz1BVJ4Wr-";

const services = [
  {
    number: "01",
    title: "Home Cleaning",
    description:
      "Enjoy a fresh, comfortable home with detailed cleaning for your living spaces, bedrooms, kitchens and bathrooms.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=85",
    icon: Home,
  },
  {
    number: "02",
    title: "Compound Cleaning",
    description:
      "Keep your outdoor spaces looking their best with reliable compound and surrounding-area cleaning.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=85",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Office Cleaning",
    description:
      "Create a cleaner, more welcoming workplace for your employees, customers and visitors.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    icon: BriefcaseBusiness,
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Reliable Service",
    description:
      "We take responsibility for every cleaning job and respect your space.",
  },
  {
    icon: Clock,
    title: "Convenient Scheduling",
    description:
      "Choose a date that works for you and arrange a suitable cleaning time.",
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    description:
      "We focus on the details that make your space feel fresh and comfortable.",
  },
  {
    icon: Heart,
    title: "Customer Focused",
    description:
      "Your satisfaction and experience matter to us.",
  },
];

const steps = [
  {
    number: "01",
    title: "Contact Us",
    description: "Tell us what type of cleaning service you need.",
  },
  {
    number: "02",
    title: "Choose a Date",
    description: "Let us know your preferred cleaning date.",
  },
  {
    number: "03",
    title: "We Get to Work",
    description: "Our cleaning service takes care of your space.",
  },
  {
    number: "04",
    title: "Enjoy the Freshness",
    description: "Enjoy a cleaner and more comfortable environment.",
  },
];

const galleryItems = [
  {
    title: "Living Spaces",
    before:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    after:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Modern Interiors",
    before:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    after:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Office Spaces",
    before:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    after:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function HomePage() {
  const [today, setToday] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<
    "success" | "error" | ""
  >("");

  const [formData, setFormData] = useState({
    name: "",
    service: "Home Cleaning",
    location: "",
    date: "",
    details: "",
  });

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  const updateForm = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  async function handleEmailBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setBookingStatus("");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          service: formData.service,
          location: formData.location,
          date: formData.date,
          details: formData.details || "None",
        },
        EMAILJS_PUBLIC_KEY
      );

      setBookingStatus("success");

      setFormData({
        name: "",
        service: "Home Cleaning",
        location: "",
        date: "",
        details: "",
      });

      formRef.current?.reset();
    } catch (error) {
      console.error("EmailJS booking error:", error);
      setBookingStatus("error");
    } finally {
      setIsSending(false);
    }
  }

  function handleWhatsAppBooking() {
    if (!formRef.current?.reportValidity()) return;

    const message = `
Hello NADIIF PRO!

I would like to request a cleaning service.

Name: ${formData.name}
Service: ${formData.service}
Location: ${formData.location}
Preferred Date: ${formData.date}
Additional Details: ${formData.details || "None"}

Please contact me with more information.
    `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f8f2] text-[#183b32]">
      {/* NAVIGATION */}

      <nav className="fixed top-0 z-50 w-full border-b border-[#183b32]/10 bg-[#f8f8f2]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#183b32] text-white">
              <Sparkles size={23} />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight">
                NADIIF<span className="text-[#8caa91]"> PRO</span>
              </h1>
              <p className="text-[9px] font-semibold tracking-[0.25em] text-[#718078]">
                PROFESSIONAL CLEANING
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold lg:flex">
            <a href="#home" className="transition hover:text-[#8caa91]">
              Home
            </a>
            <a href="#services" className="transition hover:text-[#8caa91]">
              Services
            </a>
            <a href="#about" className="transition hover:text-[#8caa91]">
              About
            </a>
            <a href="#process" className="transition hover:text-[#8caa91]">
              How It Works
            </a>
            <a href="#gallery" className="transition hover:text-[#8caa91]">
              Gallery
            </a>
          </div>

          <a
            href="#booking"
            className="hidden items-center gap-2 rounded-full bg-[#183b32] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#285548] lg:flex"
          >
            Book a Service <ArrowRight size={16} />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-[#183b32]/10 bg-[#f8f8f2] px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-5 font-semibold">
              <a href="#home" onClick={closeMenu}>
                Home
              </a>
              <a href="#services" onClick={closeMenu}>
                Services
              </a>
              <a href="#about" onClick={closeMenu}>
                About
              </a>
              <a href="#process" onClick={closeMenu}>
                How It Works
              </a>
              <a href="#gallery" onClick={closeMenu}>
                Gallery
              </a>
              <a
                href="#booking"
                onClick={closeMenu}
                className="rounded-full bg-[#183b32] px-5 py-3 text-center text-white"
              >
                Book a Service
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}

      <section
        id="home"
        className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-20 pt-32 lg:grid-cols-2 lg:px-10"
      >
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#8caa91]/40 bg-[#8caa91]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#426d56]">
            <Sparkles size={14} />
            A New Standard of Clean
          </div>

          <h2 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            A cleaner space.
            <span className="mt-2 block text-[#8caa91]">
              A better life.
            </span>
          </h2>

          <p className="mt-7 max-w-lg text-lg leading-8 text-[#66766d]">
            Professional home, compound and office cleaning services in
            Hargeisa. We help create cleaner, fresher and more comfortable
            spaces.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#booking"
              className="inline-flex items-center gap-3 rounded-full bg-[#183b32] px-7 py-4 font-bold text-white shadow-lg shadow-[#183b32]/15 transition hover:-translate-y-1 hover:bg-[#285548]"
            >
              Book a Cleaning <ArrowRight size={18} />
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-[#183b32]/20 px-7 py-4 font-bold transition hover:bg-white"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-[#183b32]/10 pt-7">
            <div>
              <div className="flex items-center gap-2 text-[#183b32]">
                <ShieldCheck size={20} />
                <span className="font-bold">Reliable Service</span>
              </div>
              <p className="mt-2 text-sm text-[#718078]">
                Careful and professional cleaning.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-[#183b32]">
                <Leaf size={20} />
                <span className="font-bold">Fresh Spaces</span>
              </div>
              <p className="mt-2 text-sm text-[#718078]">
                Cleaner spaces for everyday life.
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex min-h-[430px] items-center justify-center lg:min-h-[600px]">
          <div className="absolute h-[390px] w-[390px] rounded-full bg-[#dce8d9] blur-3xl lg:h-[520px] lg:w-[520px]" />

          <div className="relative z-10 w-full">
            <Hero3D />
          </div>

          <div className="absolute bottom-8 left-0 z-20 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8f0e6] text-[#426d56]">
                <Sparkles size={21} />
              </div>
              <div>
                <p className="font-bold">Freshness starts here</p>
                <p className="text-xs text-[#718078]">
                  Your space deserves care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section id="services" className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[#8caa91]">
              What We Do
            </p>

            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              Cleaning made simple.
            </h2>

            <p className="mt-5 leading-7 text-[#718078]">
              From your home to your workplace, we provide cleaning services
              designed around your space and needs.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group overflow-hidden rounded-3xl border border-[#183b32]/10 bg-[#f8f8f2] transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#183b32]/50 to-transparent" />

                    <span className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-xs font-black">
                      {service.number}
                    </span>

                    <div className="absolute bottom-5 left-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#183b32]">
                      <Icon size={23} />
                    </div>
                  </div>

                  <div className="p-7">
                    <h3 className="text-2xl font-black">{service.title}</h3>

                    <p className="mt-4 min-h-20 leading-7 text-[#718078]">
                      {service.description}
                    </p>

                    <a
                      href="#booking"
                      className="mt-6 inline-flex items-center gap-2 font-bold text-[#426d56] transition group-hover:gap-4"
                    >
                      Book this service <ArrowRight size={17} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section id="about" className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-40 w-40 rounded-full bg-[#dce8d9]" />

            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=85"
              alt="Professional cleaning service"
              className="relative z-10 h-[450px] w-full rounded-[2rem] object-cover shadow-xl"
            />

            <div className="absolute -bottom-7 -right-3 z-20 rounded-2xl bg-[#183b32] p-6 text-white shadow-xl sm:right-5">
              <Sparkles size={26} className="mb-3 text-[#b9d0b4]" />
              <p className="text-xl font-black">NADIIF PRO</p>
              <p className="mt-1 text-sm text-white/70">
                A cleaner way of living.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[#8caa91]">
              About NADIIF PRO
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              We believe every space deserves to feel fresh.
            </h2>

            <p className="mt-7 leading-8 text-[#718078]">
              NADIIF PRO is a cleaning service based in Hargeisa, Somaliland.
              Our goal is to make professional cleaning convenient and
              accessible for homes, compounds and businesses.
            </p>

            <p className="mt-4 leading-8 text-[#718078]">
              We believe a clean environment makes everyday life better. That
              is why we focus on reliable service, attention to detail and
              treating every space with care.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Home and residential cleaning",
                "Compound and outdoor cleaning",
                "Office and workplace cleaning",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-[#739779]"
                  />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#booking"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#183b32] px-7 py-4 font-bold text-white transition hover:bg-[#285548]"
            >
              Get Started <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* BENEFITS */}

      <section className="bg-[#183b32] px-6 py-24 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[#b9d0b4]">
              Why Choose Us
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              More than just cleaning.
            </h2>

            <p className="mt-5 leading-7 text-white/60">
              We want every customer to have a smooth and dependable
              experience from booking to completion.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:bg-white/10"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b9d0b4]/15 text-[#b9d0b4]">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-black">{benefit.title}</h3>

                  <p className="mt-4 leading-7 text-white/60">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}

      <section id="process" className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[#8caa91]">
              Simple Process
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              Four steps to a fresher space.
            </h2>

            <p className="mt-5 leading-7 text-[#718078]">
              Getting started with NADIIF PRO is easy.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f0e6] text-xl font-black text-[#426d56]">
                  {step.number}
                </div>

                <h3 className="text-xl font-black">{step.title}</h3>

                <p className="mt-3 leading-7 text-[#718078]">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="absolute right-0 top-8 hidden -translate-y-1/2 text-[#8caa91] lg:block">
                    <ArrowRight size={25} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE AND AFTER GALLERY */}

      <section id="gallery" className="bg-[#f0f3eb] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[#8caa91]">
              Visual Inspiration
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              Imagine the difference.
            </h2>

            <p className="mt-5 leading-7 text-[#718078]">
              Explore these illustrative interior comparisons to see the
              fresh, clean look we aim to help customers achieve.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <GalleryCard
                key={item.title}
                title={item.title}
                before={item.before}
                after={item.after}
              />
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-[#718078]">
            Illustrative images only. These are not actual NADIIF PRO customer
            projects.
          </p>
        </div>
      </section>

      {/* CUSTOMER FEEDBACK */}

      <section className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[#8caa91]">
            Your Experience Matters
          </p>

          <h2 className="text-4xl font-black sm:text-5xl">
            Help us keep improving.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#718078]">
            Every customer experience matters to us. We welcome honest
            feedback so we can continue improving our cleaning services.
          </p>

          <div className="mt-12 grid gap-6 text-left sm:grid-cols-3">
            <div className="rounded-3xl bg-[#f8f8f2] p-7">
              <Star size={28} className="mb-5 text-[#8caa91]" />
              <h3 className="text-lg font-black">Your Experience Matters</h3>
              <p className="mt-3 text-sm leading-6 text-[#718078]">
                We want to know how your experience was.
              </p>
            </div>

            <div className="rounded-3xl bg-[#f8f8f2] p-7">
              <ThumbsUp size={28} className="mb-5 text-[#8caa91]" />
              <h3 className="text-lg font-black">Honest Feedback</h3>
              <p className="mt-3 text-sm leading-6 text-[#718078]">
                Your suggestions help us improve.
              </p>
            </div>

            <div className="rounded-3xl bg-[#f8f8f2] p-7">
              <Heart size={28} className="mb-5 text-[#8caa91]" />
              <h3 className="text-lg font-black">Always Improving</h3>
              <p className="mt-3 text-sm leading-6 text-[#718078]">
                We aim to deliver a better experience every time.
              </p>
            </div>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hello NADIIF PRO, I would like to share feedback about your service."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#183b32] px-7 py-4 font-bold text-white transition hover:bg-[#285548]"
          >
            Share Your Feedback <MessageCircle size={18} />
          </a>
        </div>
      </section>

      {/* BOOKING */}

      <section id="booking" className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-[#8caa91]">
              Book Your Cleaning
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Let's make your space feel fresh.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-[#718078]">
              Tell us what you need. Complete the booking form and send your
              request through email or WhatsApp. We will get back to you to
              discuss the details.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f0e6] text-[#426d56]">
                  <Phone size={21} />
                </div>
                <div>
                  <p className="text-sm text-[#718078]">Call or WhatsApp</p>
                  <p className="font-bold">+252 63 366 5112</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f0e6] text-[#426d56]">
                  <Mail size={21} />
                </div>
                <div>
                  <p className="text-sm text-[#718078]">Email</p>
                  <p className="break-all font-bold">{BOOKING_EMAIL}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f0e6] text-[#426d56]">
                  <MapPin size={21} />
                </div>
                <div>
                  <p className="text-sm text-[#718078]">Service Area</p>
                  <p className="font-bold">Hargeisa, Somaliland</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#183b32]/10 bg-white p-7 shadow-xl shadow-[#183b32]/5 sm:p-10">
            <div className="mb-8">
              <h3 className="text-2xl font-black">Request a Booking</h3>
              <p className="mt-2 text-sm text-[#718078]">
                Fill in your details and choose how to send your request.
              </p>
            </div>

            <form
              ref={formRef}
              onSubmit={handleEmailBooking}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-bold"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={updateForm}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#183b32]/15 bg-[#f8f8f2] px-4 py-4 outline-none transition focus:border-[#739779]"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-bold"
                >
                  Cleaning Service
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={updateForm}
                  className="w-full rounded-xl border border-[#183b32]/15 bg-[#f8f8f2] px-4 py-4 outline-none transition focus:border-[#739779]"
                >
                  <option>Home Cleaning</option>
                  <option>Compound Cleaning</option>
                  <option>Office Cleaning</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="mb-2 block text-sm font-bold"
                >
                  Your Location in Hargeisa
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  value={formData.location}
                  onChange={updateForm}
                  placeholder="Enter your area or district"
                  className="w-full rounded-xl border border-[#183b32]/15 bg-[#f8f8f2] px-4 py-4 outline-none transition focus:border-[#739779]"
                />
              </div>

              <div>
                <label
                  htmlFor="date"
                  className="mb-2 block text-sm font-bold"
                >
                  Preferred Date
                </label>
                <div className="relative">
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    min={today}
                    value={formData.date}
                    onChange={updateForm}
                    className="w-full rounded-xl border border-[#183b32]/15 bg-[#f8f8f2] px-4 py-4 outline-none transition focus:border-[#739779]"
                  />
                  <CalendarDays
                    size={18}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#718078]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="details"
                  className="mb-2 block text-sm font-bold"
                >
                  Additional Details
                  <span className="ml-2 font-normal text-[#718078]">
                    (Optional)
                  </span>
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  value={formData.details}
                  onChange={updateForm}
                  placeholder="Tell us more about your cleaning needs..."
                  className="w-full resize-none rounded-xl border border-[#183b32]/15 bg-[#f8f8f2] px-4 py-4 outline-none transition focus:border-[#739779]"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#183b32] px-6 py-4 font-bold text-white transition hover:bg-[#285548] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? (
                  <>
                    Sending Request...
                    <Clock size={18} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send Booking via Email
                    <Send size={18} />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#183b32]/20 px-6 py-4 font-bold transition hover:bg-[#e8f0e6]"
              >
                <MessageCircle size={19} />
                Book via WhatsApp
              </button>

              {bookingStatus === "success" && (
                <div
                  role="status"
                  className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-800"
                >
                  Your booking request has been sent successfully. We will
                  contact you soon.
                </div>
              )}

              {bookingStatus === "error" && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700"
                >
                  Your email booking could not be sent. Please try again or
                  use WhatsApp instead.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="bg-[#dce8d9] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <Sparkles size={35} className="mx-auto mb-6 text-[#426d56]" />

          <h2 className="text-4xl font-black sm:text-5xl">
            Ready for a fresher space?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#66766d]">
            Let NADIIF PRO help you create a cleaner, more comfortable
            environment.
          </p>

          <a
            href="#booking"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#183b32] px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#285548]"
          >
            Book Your Service <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bg-[#102c25] px-6 pb-8 pt-16 text-white lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 border-b border-white/10 pb-12 md:grid-cols-3">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b9d0b4] text-[#183b32]">
                <Sparkles size={23} />
              </div>

              <div>
                <h3 className="text-xl font-black">
                  NADIIF<span className="text-[#b9d0b4]"> PRO</span>
                </h3>
                <p className="text-[9px] font-semibold tracking-[0.25em] text-white/50">
                  PROFESSIONAL CLEANING
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-sm leading-7 text-white/50">
              Professional cleaning services for homes, compounds and offices
              in Hargeisa, Somaliland.
            </p>
          </div>

          <div>
            <h4 className="mb-6 font-black">Quick Links</h4>
            <div className="flex flex-col gap-4 text-sm text-white/60">
              <a href="#home" className="transition hover:text-white">
                Home
              </a>
              <a href="#services" className="transition hover:text-white">
                Our Services
              </a>
              <a href="#about" className="transition hover:text-white">
                About Us
              </a>
              <a href="#gallery" className="transition hover:text-white">
                Gallery
              </a>
              <a href="#booking" className="transition hover:text-white">
                Book a Service
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-black">Contact Us</h4>

            <div className="space-y-5 text-sm text-white/60">
              <p className="flex items-center gap-3">
                <Phone size={17} className="text-[#b9d0b4]" />
                +252 63 366 5112
              </p>

              <p className="flex items-center gap-3 break-all">
                <Mail size={17} className="shrink-0 text-[#b9d0b4]" />
                {BOOKING_EMAIL}
              </p>

              <p className="flex items-center gap-3">
                <MapPin size={17} className="text-[#b9d0b4]" />
                Hargeisa, Somaliland
              </p>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#b9d0b4] px-5 py-3 text-sm font-bold text-[#183b32] transition hover:bg-white"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 pt-8 text-center text-xs text-white/40 sm:flex-row sm:text-left">
          <p>
            © 2026 NADIIF PRO. All rights reserved.
          </p>
          <p>Made with care in Hargeisa, Somaliland.</p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NADIIF PRO on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
      >
        <MessageCircle size={27} />
      </a>
    </main>
  );
}

function GalleryCard({
  title,
  before,
  after,
}: {
  title: string;
  before: string;
  after: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="overflow-hidden rounded-3xl bg-white p-4 shadow-sm">
      <h3 className="mb-4 text-xl font-black">{title}</h3>

      <div className="relative h-64 overflow-hidden rounded-2xl">
        <img
          src={after}
          alt={`${title} clean interior example`}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={before}
            alt={`${title} interior comparison`}
            className="h-full w-full object-cover"
          />
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-2 text-xs font-bold text-white">
          Before
        </span>

        <span className="absolute right-3 top-3 rounded-full bg-[#183b32]/80 px-3 py-2 text-xs font-bold text-white">
          After
        </span>

        <div
          className="pointer-events-none absolute bottom-0 top-0 w-1 bg-white shadow-lg"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#183b32] shadow-lg">
            <ChevronDown size={20} className="-rotate-90" />
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Compare ${title} images`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <p className="mt-4 text-center text-xs text-[#718078]">
        Drag the slider to compare the images.
      </p>
    </div>
  );
}
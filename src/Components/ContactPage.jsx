import { useState, useEffect, useRef } from "react";
import { countryDialCodes } from "../Data/countryDialCodes";
import SEO from "./SEO";
import { Send, Loader2, ChevronDown, Search, User, Mail, Phone, MessageSquare, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import "./LandingPage/InnerPages.css";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [selectedCountry, setSelectedCountry] = useState(
    countryDialCodes.find((c) => c.code === "IN") || countryDialCodes[0]
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSubmissionMessage(null);
    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: numericValue }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const filteredCountries = countryDialCodes.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.dialCode.includes(searchQuery)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      setSubmissionMessage({
        type: "error",
        text: "Please fill in all required fields.",
      });
      return;
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");
    const submissionData = {
      ...formData,
      phone: phoneDigits ? `${selectedCountry.dialCode}${phoneDigits}` : "",
    };

    setLoading(true);
    setSubmissionMessage(null);

    let result = { success: false };
    try {
      const response = await fetch(
        "https://us-central1-socialcrm-f9f58.cloudfunctions.net/submitContactForm",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName: submissionData.firstName,
            lastName: submissionData.lastName,
            email: submissionData.email,
            phone: submissionData.phone,
            subject: submissionData.subject,
            message: submissionData.message,
            websiteName: "The Agamas",
            websiteUrl: "https://theagamas.com",
          }),
        }
      );

      const data = await response.json();
      if (response.ok && data.success) {
        result = { success: true, contactId: data.contactId };
      } else {
        result = { success: false, error: data.error || "Failed to process contact request" };
      }
    } catch (error) {
      result = { success: false, error: error.message || "Network error" };
    }
    setLoading(false);

    if (result.success) {
      setSubmissionMessage({
        type: "success",
        text: "Message sent successfully.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setSelectedCountry(countryDialCodes.find((c) => c.code === "IN") || countryDialCodes[0]);
    } else {
      setSubmissionMessage({
        type: "error",
        text: result.error || "Failed to send message. Please try again.",
      });
    }
  };

  return (
    <div className="agamas-inner-page">
      <SEO
        title="Contact Us - The Agamas"
        description="Get in touch with us for any inquiries about The Agamas translations, study groups, or feedback."
        name="The Agamas"
        type="website"
      />

      <div className="agamas-inner-wrap">
        <Link to="/" className="agamas-inner-back">
          <ArrowLeft size={15} strokeWidth={1.8} />
          Back to Home
        </Link>

        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="agamas-inner-eyebrow">Contact Us</div>
          <h1 className="agamas-inner-title">
            Get in touch <span>with us.</span>
          </h1>
          <p className="agamas-inner-subtitle">
            Have questions about the translations? Want to join a study circle?
            We'd love to hear from you. Fill out the form below and we'll get
            back to you as soon as possible.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="agamas-inner-card w-full max-w-2xl p-6 sm:p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="block text-xs uppercase tracking-[0.12em] text-[#63001e]/75">
                    First Name
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#63001e]/55" />
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      className="agamas-inner-input w-full pl-10 pr-4 py-2.5"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="lastName" className="block text-xs uppercase tracking-[0.12em] text-[#63001e]/75">
                    Last Name
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#63001e]/55" />
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      className="agamas-inner-input w-full pl-10 pr-4 py-2.5"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs uppercase tracking-[0.12em] text-[#63001e]/75">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#63001e]/55" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="agamas-inner-input w-full pl-10 pr-4 py-2.5"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-xs uppercase tracking-[0.12em] text-[#63001e]/75">
                    Phone Number
                  </label>
                  <div className="flex items-stretch rounded-[14px] border border-[#e4d5ca] bg-[#fffdf9] focus-within:border-[#63001e] focus-within:ring-2 focus-within:ring-[#63001e]/10 transition-all overflow-visible">
                    <div className="relative shrink-0 flex" ref={dropdownRef}>
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 px-3 py-2.5 outline-none transition h-full min-w-[96px] justify-between border-r border-[#e4d5ca] hover:bg-[#f7dee3]/45 rounded-l-[14px]"
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src={`https://flagcdn.com/w20/${selectedCountry.code.toLowerCase()}.png`}
                            alt={selectedCountry.name}
                            className="w-5 h-auto rounded-none"
                          />
                          <span className="text-sm text-[#2a0d10]">
                            {selectedCountry.dialCode}
                          </span>
                        </div>
                        <ChevronDown
                          size={14}
                          className={`text-[#63001e]/70 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {isDropdownOpen && (
                        <div className="absolute z-50 mt-2 top-full left-0 w-64 bg-[#fffdf9] border border-[#e4d5ca] rounded-xl shadow-xl overflow-hidden origin-top">
                          <div className="sticky top-0 bg-[#fffdf9] border-b border-[#e4d5ca] p-2">
                            <div className="relative">
                              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#63001e]/50" />
                              <input
                                type="text"
                                placeholder="Search country..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 text-sm bg-[#f6efe6] text-[#2a0d10] rounded-lg border-none outline-none"
                                autoFocus
                              />
                            </div>
                          </div>
                          <div className="max-h-60 overflow-y-auto custom-scrollbar">
                            {filteredCountries.length > 0 ? (
                              filteredCountries.map((country) => (
                                <button
                                  key={`${country.code}-${country.dialCode}`}
                                  type="button"
                                  onClick={() => {
                                    setSelectedCountry(country);
                                    setIsDropdownOpen(false);
                                    setSearchQuery("");
                                  }}
                                  className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                                    selectedCountry.code === country.code
                                      ? "bg-[#f7dee3] text-[#63001e]"
                                      : "text-[#2a0d10] hover:bg-[#f7dee3]/55"
                                  }`}
                                >
                                  <div className="flex items-center gap-3 overflow-hidden">
                                    <img
                                      src={`https://flagcdn.com/w20/${country.code.toLowerCase()}.png`}
                                      alt={country.name}
                                      className="w-5 h-auto"
                                    />
                                    <span className="truncate">{country.name}</span>
                                  </div>
                                  <span className="text-[#705054] text-xs">{country.dialCode}</span>
                                </button>
                              ))
                            ) : (
                              <div className="px-4 py-6 text-center text-[#705054] text-sm">
                                No countries found
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="relative flex-1 flex items-center bg-transparent">
                      <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#63001e]/55 pointer-events-none" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength={10}
                        inputMode="numeric"
                        placeholder="9876543210"
                        className="w-full h-full pl-10 pr-4 py-2.5 bg-transparent border-none outline-none text-[#2a0d10] placeholder:text-[#2a0d10]/40 rounded-r-[14px]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="block text-xs uppercase tracking-[0.12em] text-[#63001e]/75">
                  Subject
                </label>
                <div className="relative">
                  <MessageSquare size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#63001e]/55" />
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className="agamas-inner-input w-full pl-10 pr-4 py-2.5"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-xs uppercase tracking-[0.12em] text-[#63001e]/75">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Your message here..."
                  className="agamas-inner-input w-full px-4 py-3 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="agamas-inner-btn w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {submissionMessage && (
                <p
                  className={`rounded-xl px-4 py-3 text-sm text-center ${
                    submissionMessage.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-[#f7dee3] text-[#63001e] border border-[#63001e]/20"
                  }`}
                  role="status"
                >
                  {submissionMessage.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

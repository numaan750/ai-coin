"use client";

import Image from "next/image";
import { FaRegEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { useCallback, useEffect, useState } from "react";

const info = [
  { text: "support@coinora.com", icon: FaRegEnvelope },
  { text: "Faisalabad, Pakistan", icon: FaMapMarkerAlt },
  { text: "+92 (300) 1234 968", icon: FaPhoneAlt },
];

const inputClass =
  "w-full rounded-[15px] bg-[#00000033] px-3 py-4 text-[16px] md:text-[18px] text-white placeholder:text-white outline-none focus:ring-1 focus:ring-[#F4C430] disabled:cursor-not-allowed disabled:opacity-60";

const initialFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

async function requestCaptcha() {
  const response = await fetch("/api/contact/captcha", { cache: "no-store" });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Unable to load the security check.");
  }

  return result;
}

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [formValues, setFormValues] = useState(initialFormValues);
  const [captcha, setCaptcha] = useState(null);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaLoading, setCaptchaLoading] = useState(true);
  const [captchaError, setCaptchaError] = useState("");

  const loadCaptcha = useCallback(async () => {
    setCaptcha(null);
    setCaptchaLoading(true);
    setCaptchaError("");

    try {
      setCaptcha(await requestCaptcha());
      setCaptchaAnswer("");
    } catch (captchaLoadError) {
      setCaptchaError(
        captchaLoadError.message ||
          "Unable to load the security check. Please try again.",
      );
    } finally {
      setCaptchaLoading(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;

    requestCaptcha()
      .then((result) => {
        if (isActive) {
          setCaptcha(result);
          setCaptchaLoading(false);
        }
      })
      .catch((captchaLoadError) => {
        if (isActive) {
          setCaptchaError(
            captchaLoadError.message ||
              "Unable to load the security check. Please try again.",
          );
          setCaptchaLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormValues((currentValues) => ({ ...currentValues, [name]: value }));
  }

  const hasAllFields = Object.values(formValues).every(
    (value) => value.trim().length > 0,
  );
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    formValues.email.trim(),
  );
  const isCaptchaAnswerValid =
    /^[A-HJ-NP-Za-hj-np-z2-9]{5}$/.test(captchaAnswer.trim());
  const canSubmit =
    hasAllFields &&
    isEmailValid &&
    isCaptchaAnswerValid &&
    Boolean(captcha?.token) &&
    !captchaLoading &&
    !isSubmitting;

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formValues,
          captchaAnswer,
          captchaToken: captcha.token,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        if (response.status === 400) {
          await loadCaptcha();
        }
        throw new Error(result.error || "Unable to send your message.");
      }

      setIsSubmitted(true);
    } catch (submitError) {
      setError(
        submitError.message ||
          "Something went wrong. Please try again in a moment.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-[#222222] pt-12 md:pt-16 pb-6 md:pb-8">
      <div className="mycontainer">
        <h2 className="text-center text-[28px] font-bold text-white md:text-[32px]">
          Get In Touch With Us
        </h2>
        <p className="mx-auto mt-3 max-w-[600px] text-center text-base text-white md:text-[18px]">
          We are committed to processing the information in order to contact you
          and talk about your project.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {info.map(({ text, icon: Icon }) => (
            <div
              key={text}
              className="flex items-center gap-2 rounded-full bg-[#3a3a3a] px-5 py-3 text-sm text-white"
            >
              <Icon aria-hidden="true" className="text-[#F4C430]" />
              {text}
            </div>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-8 md:gap-12 md:grid-cols-2">
          <Image
            src="/home-images/contectus.png"
            alt="Coin being scanned"
            width={500}
            height={500}
            sizes="(max-width: 768px) 92vw, 40vw"
            className="mx-auto h-auto w-full max-w-[480px]"
          />

          <div className="rounded-2xl bg-[#00000033] p-4 shadow-[0_0_20px_2px_rgba(244,196,48,0.08)]">
            {isSubmitted ? (
              <div
                role="status"
                className="flex min-h-[420px] flex-col items-center justify-center px-6 text-center"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F4C430]/15 text-[#F4C430]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-9 w-9"
                  >
                    <path
                      d="m5 12 4 4L19 6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Message sent successfully!
                </h3>
                <p className="mt-3 max-w-sm text-base text-white/75">
                  Thanks for reaching out. We have received your message and
                  will get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <fieldset
                  disabled={isSubmitting}
                  className="m-0 min-w-0 border-0 p-0"
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      autoComplete="given-name"
                      maxLength={80}
                      required
                      value={formValues.firstName}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      autoComplete="family-name"
                      maxLength={80}
                      required
                      value={formValues.lastName}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    value={formValues.email}
                    onChange={handleFieldChange}
                    className={`${inputClass} mt-3`}
                  />

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      autoComplete="tel"
                      maxLength={40}
                      required
                      value={formValues.phone}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      maxLength={200}
                      required
                      value={formValues.subject}
                      onChange={handleFieldChange}
                      className={inputClass}
                    />
                  </div>

                  <textarea
                    name="message"
                    placeholder="Message"
                    rows={4}
                    maxLength={5000}
                    required
                    value={formValues.message}
                    onChange={handleFieldChange}
                    className={`${inputClass} mt-3 resize-none`}
                  />

                  <div className="mt-4 rounded-[15px] border border-white/10 bg-[#222222] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-base font-semibold text-white">
                        Security check
                      </h3>
                      <button
                        type="button"
                        onClick={loadCaptcha}
                        disabled={captchaLoading}
                        aria-label="Get a new security code"
                        className="flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-[#F4C430] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          className={`h-4 w-4 ${captchaLoading ? "animate-spin" : ""}`}
                        >
                          <path
                            d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4m-4 5a8 8 0 0 0 14.9 3M20 20v-4h-4"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        New code
                      </button>
                    </div>

                    <div className="mt-3 grid gap-3 lg:grid-cols-2 lg:items-center">
                      {captcha?.image ? (
                        <Image
                          src={captcha.image}
                          alt="Security code with five characters"
                          width={300}
                          height={70}
                          unoptimized
                          className="h-[70px] w-full rounded-xl border border-white/10 object-contain"
                        />
                      ) : (
                        <div className="flex h-[70px] items-center justify-center rounded-xl bg-[#3a3a3a] text-sm text-white/70">
                          {captchaLoading
                            ? "Loading security check..."
                            : "Security check unavailable"}
                        </div>
                      )}

                      <div className="min-w-0">
                        <label
                          htmlFor="captchaAnswer"
                          className="block text-sm text-white/80"
                        >
                          Enter the characters shown
                        </label>
                        <input
                          id="captchaAnswer"
                          type="text"
                          name="captchaAnswer"
                          placeholder="Enter the characters shown"
                          autoComplete="off"
                          autoCapitalize="off"
                          spellCheck={false}
                          maxLength={5}
                          pattern="[A-HJ-NP-Za-hj-np-z2-9]{5}"
                          required
                          disabled={!captcha || captchaLoading}
                          value={captchaAnswer}
                          onChange={(event) =>
                            setCaptchaAnswer(event.target.value)
                          }
                          className={`${inputClass} mt-2`}
                        />
                      </div>
                    </div>
                    {captchaError && (
                      <p role="alert" className="mt-2 text-sm text-red-300">
                        {captchaError}
                      </p>
                    )}
                  </div>

                  {error && (
                    <p role="alert" className="mt-3 text-sm text-red-300">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="mt-3 w-full cursor-pointer rounded-full bg-[#F4C430] py-3 text-sm font-bold uppercase text-white transition-opacity hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </fieldset>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

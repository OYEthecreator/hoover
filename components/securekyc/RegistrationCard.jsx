
"use client";

import { useState } from "react";

import {
  User,
  Mail,
  Phone,
  Calendar,
  Lock,
  ShieldCheck,
  MapPin,
  Home,
  Building2,
  Map,
  Hash,
  Globe,
  ChevronDown,
  Check,
  ArrowRight,
} from "lucide-react";

const FORMSPREE_ENDPOINT ="https://formspree.io/f/mnpvwyow";

/* =========================================
   REUSABLE INPUT FIELD
========================================= */

function InputField({
  id,
  label,
  type = "text",
  placeholder,
  icon: Icon,
  className = "",
  required = false,
  autoComplete = "off",
  includeName = true,
  readOnly = false,
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-[12px] sm:text-[13px] font-semibold tracking-[0.01em] text-white/85"
      >
        {label}
        {required && (
          <span className="ml-1 text-[#FF4766]">*</span>
        )}
      </label>

      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-3.5 text-white/40">
          <Icon
            className="h-4 w-4"
            strokeWidth={1.9}
            aria-hidden="true"
          />
        </span>

        <input
          id={id}
          {...(includeName ? { name: id } : {})}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          readOnly={readOnly}
          className="w-full rounded-xl border border-white/[0.12] bg-[#0D0A0F]/90 pl-10 pr-4 py-3 text-[14px] text-white placeholder:text-white/35 transition-colors hover:border-white/25 focus:border-[#CC0025] focus:outline-none focus:ring-2 focus:ring-[#CC0025]/25 [color-scheme:dark]"
        />
      </div>
    </div>
  );
}

/* =========================================
   PREMIUM REGISTRATION SUCCESS SCREEN
========================================= */

function RegistrationSuccess({ firstName }) {
  return (
    <div className="relative isolate mx-auto flex min-h-[620px] w-full max-w-[900px] items-center justify-center overflow-hidden rounded-[32px] border border-white/[0.10] bg-[#100B10] px-5 py-16 text-center shadow-[0_30px_100px_rgba(0,0,0,0.55)] sm:px-12">

      {/* Ambient background lighting */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#CC0025]/15 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#CC0025]/10 blur-[120px]" />

      {/* Decorative border */}
      <div className="pointer-events-none absolute inset-3 rounded-[25px] border border-white/[0.04]" />

      <div
        data-aos="zoom-in"
        className="relative z-10 mx-auto flex w-full max-w-[650px] flex-col items-center"
      >

        {/* Animated checkmark */}
        <div className="relative mb-10 flex h-32 w-32 items-center justify-center">

          <div className="absolute inset-0 animate-ping rounded-full border border-[#CC0025]/30 opacity-20" />

          <div className="absolute inset-2 rounded-full border border-[#FF4766]/30 shadow-[0_0_45px_rgba(204,0,37,0.25)]" />

          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#FF4766]/50 bg-gradient-to-br from-[#E00030] via-[#B80025] to-[#710017] shadow-[0_0_55px_rgba(204,0,37,0.45)]">
            <Check
              className="h-12 w-12 text-white"
              strokeWidth={3}
            />
          </div>
        </div>

        {/* Eyebrow */}
        <div className="mb-5 flex items-center gap-2 rounded-full border border-[#CC0025]/30 bg-[#CC0025]/10 px-5 py-2">
          <ShieldCheck className="h-4 w-4 text-[#FF4766]" />

          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#FF7187]">
            Registration Received
          </span>
        </div>

        {/* Heading */}
        <h1 className="mb-5 text-4xl font-black leading-[1.08] tracking-[-0.04em] text-white sm:text-6xl">
          THANK YOU FOR

          <span className="mt-2 block bg-gradient-to-r from-[#FF7187] via-[#E60032] to-[#A90025] bg-clip-text text-transparent">
            REGISTERING!
          </span>
        </h1>

        {/* Personalised welcome */}
        <p className="mb-4 text-lg font-semibold text-white/90 sm:text-xl">
          {firstName
            ? `Welcome, ${firstName}.`
            : "Welcome to Hoover."}
        </p>

        <p className="mx-auto max-w-[540px] text-sm leading-8 text-white/55 sm:text-base">
          Your registration details have been successfully received.
          Thank you for choosing Hoover. Our team will review your
          submission and get back to you if any further information
          is required.
        </p>

        {/* Submission status */}
        <div className="mt-10 flex w-full max-w-[420px] items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 text-left">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#CC0025]/15">
            <Check
              className="h-5 w-5 text-[#FF4766]"
              strokeWidth={2.5}
            />
          </div>

          <div>
            <p className="text-sm font-bold text-white">
              Submission Complete
            </p>

            <p className="mt-1 text-xs text-white/40">
              Your registration has been received.
            </p>
          </div>

          <div className="ml-auto h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_15px_rgba(74,222,128,0.7)]" />
        </div>

        {/* Back to Home */}
        <a
          href="/"
          className="group mt-10 inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#CC0025] to-[#8F001B] px-10 text-sm font-bold text-white shadow-[0_12px_40px_rgba(204,0,37,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(204,0,37,0.45)]"
        >
          Back to Home

          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>

        <p className="mt-10 text-[10px] font-medium uppercase tracking-[0.3em] text-white/25">
          HOOVER · THANK YOU FOR CHOOSING US
        </p>
      </div>
    </div>
  );
}

/* =========================================
   MAIN REGISTRATION CARD
========================================= */

export default function RegistrationCard() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isSuccessful, setIsSuccessful] = useState(false);

  const [submittedName, setSubmittedName] = useState("");

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  /* =========================================
     FORMSPREE SUBMISSION
  ========================================= */

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    setIsSubmitting(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      /*
        Explicit allowlist:
        Only these fields can reach Formspree.

        SSN, password and confirm-password
        are intentionally excluded.
      */

      const allowedFields = [
        "first-name",
        "last-name",
        "email-address",
        "phone-number",
        "date-of-birth",
        "street-address",
        "city",
        "state-province",
        "postal-code",
        "country"
      ];

      const submissionData = new FormData();

      allowedFields.forEach((fieldName) => {
        const field = form.elements.namedItem(fieldName);

        if (
          field &&
          typeof field.value === "string" &&
          field.value.trim() !== ""
        ) {
          submissionData.append(
            fieldName,
            field.value.trim()
          );
        }
      });

      submissionData.append(
        "_subject",
        "New Hoover Registration"
      );

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: submissionData,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        const errorMessage =
          result.errors
            ?.map((error) => error.message)
            .join(", ") ||
          "Your registration could not be submitted. Please try again.";

        throw new Error(errorMessage);
      }

      /*
        Save the first name for the success screen.
        It is kept only in temporary React state.
      */

      setSubmittedName(
        form.elements.namedItem("first-name")?.value.trim() || ""
      );

      setIsSuccessful(true);

      form.reset();

    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please check your connection and try again.",
      });

    } finally {
      setIsSubmitting(false);
    }
  }

  /* =========================================
     SUCCESS SCREEN
  ========================================= */

  if (isSuccessful) {
    return (
      <RegistrationSuccess firstName={submittedName} />
    );
  }

  /* =========================================
     REGISTRATION FORM
  ========================================= */

  return (
    <div
      data-aos="fade-up"
      data-aos-delay="220"
      className="securekyc-card mx-auto w-full max-w-[780px] rounded-[24px] sm:rounded-[28px] p-5 sm:p-8 md:p-10"
    >

      <form
        id="securekyc-registration-form"
        className="space-y-8"
        autoComplete="on"
        onSubmit={handleSubmit}
      >

        {/* =====================================
            SECTION 1: PERSONAL INFORMATION
        ===================================== */}

        <div data-aos="fade-up" data-aos-delay="120">

          <div className="mb-5 flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5">

            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#CC0025]/15 text-[#FF4766] ring-1 ring-[#CC0025]/30">
              <User
                className="h-4 w-4"
                strokeWidth={2.1}
                aria-hidden="true"
              />
            </span>

            <div>
              <h2 className="text-[16px] sm:text-[18px] font-bold text-white leading-tight">
                Personal Information
              </h2>

              <p className="text-[12px] text-white/50">
                Enter your legal details as shown on your government ID.
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

            <InputField
              id="first-name"
              label="First Name"
              placeholder="Enter first name"
              icon={User}
              autoComplete="given-name"
              required
            />

            <InputField
              id="last-name"
              label="Last Name"
              placeholder="Enter last name"
              icon={User}
              autoComplete="family-name"
              required
            />

            <InputField
              id="email-address"
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              icon={Mail}
              autoComplete="email"
              required
              className="sm:col-span-2"
            />

            <InputField
              id="phone-number"
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 000-0000"
              icon={Phone}
              autoComplete="tel"
            />

            <InputField
              id="date-of-birth"
              label="Date of Birth"
              type="date"
              icon={Calendar}
              autoComplete="bday"
            />

            {/* SSN: never collected or submitted */}

            {/* <InputField
              id="SSN"
              label="Social Security Number"
              type="text"
              placeholder="xxx-xx-xxxx"
              icon={ShieldCheck}
              includeName={false}
            /> */}

            {/* Passwords: not connected to authentication */}

            <InputField
              id="password"
              label="Password"
              type="password"
              placeholder="enter your password"
              icon={Lock}
              includeName={false}
            />

            <InputField
              id="confirm-password"
              label="Confirm Password"
              type="password"
              placeholder="confirm your password"
              icon={ShieldCheck}
              includeName={false}
            />

          </div>
        </div>

        {/* =====================================
            SECTION 2: ADDRESS DETAILS
        ===================================== */}

        <div data-aos="fade-up" data-aos-delay="180">

          <div className="mb-5 flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5">

            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#CC0025]/15 text-[#FF4766] ring-1 ring-[#CC0025]/30">
              <MapPin
                className="h-4 w-4"
                strokeWidth={2.1}
                aria-hidden="true"
              />
            </span>

            <div>
              <h2 className="text-[16px] sm:text-[18px] font-bold text-white leading-tight">
                Address Details
              </h2>

              <p className="text-[12px] text-white/50">
                Your current residential address for account verification.
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

            <InputField
              id="street-address"
              label="Street Address"
              placeholder="123 Main Street, Apt 4B"
              icon={Home}
              autoComplete="street-address"
              className="sm:col-span-2"
            />

            <InputField
              id="city"
              label="City"
              placeholder="Enter city"
              icon={Building2}
              autoComplete="address-level2"
            />

            <InputField
              id="state-province"
              label="State / Province"
              placeholder="Enter state or province"
              icon={Map}
              autoComplete="address-level1"
            />

            <InputField
              id="postal-code"
              label="ZIP / Postal Code"
              placeholder="10001"
              icon={Hash}
              autoComplete="postal-code"
            />

            {/* Country */}

            <div>

              <label
                htmlFor="country"
                className="mb-2 block text-[12px] sm:text-[13px] font-semibold tracking-[0.01em] text-white/85"
              >
                Country
              </label>

              <div className="relative flex items-center">

                <span className="pointer-events-none absolute left-3.5 text-white/40">
                  <Globe
                    className="h-4 w-4"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </span>

                <select
                  id="country"
                  name="country"
                  defaultValue=""
                  autoComplete="country-name"
                  className="w-full appearance-none rounded-xl border border-white/[0.12] bg-[#0D0A0F]/90 pl-10 pr-10 py-3 text-[14px] text-white transition-colors hover:border-white/25 focus:border-[#CC0025] focus:outline-none focus:ring-2 focus:ring-[#CC0025]/25 [color-scheme:dark]"
                >

                  <option
                    value=""
                    disabled
                    className="bg-[#120E14] text-white/45"
                  >
                    Select country
                  </option>

                  <option value="United States" className="bg-[#120E14] text-white">
                    United States
                  </option>

                  <option value="Canada" className="bg-[#120E14] text-white">
                    Canada
                  </option>

                  <option value="United Kingdom" className="bg-[#120E14] text-white">
                    United Kingdom
                  </option>

                  <option value="Australia" className="bg-[#120E14] text-white">
                    Australia
                  </option>

                  <option value="Germany" className="bg-[#120E14] text-white">
                    Germany
                  </option>

                </select>

                <span className="pointer-events-none absolute right-3.5 text-white/45">
                  <ChevronDown
                    className="h-4 w-4"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>

              </div>
            </div>

          </div>
        </div>

        {/* =====================================
            SUBMISSION FEEDBACK
        ===================================== */}

        {status.message && (
          <div
            role="alert"
            aria-live="polite"
            className={`rounded-xl border px-4 py-3 text-[13px] ${
              status.type === "success"
                ? "border-green-500/30 bg-green-500/10 text-green-300"
                : "border-red-500/30 bg-red-500/10 text-red-300"
            }`}
          >
            {status.message}
          </div>
        )}

        {/* =====================================
            REGISTER BUTTON
        ===================================== */}

        <div
          data-aos="fade-up"
          data-aos-delay="220"
          className="pt-2 flex flex-col gap-5"
        >

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-gradient-to-r from-[#CC0025] via-[#B80022] to-[#8F001B] hover:from-[#DC0A30] hover:to-[#A90020] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 px-8 py-4 text-[15px] sm:text-[16px] font-bold tracking-[0.01em] text-white shadow-[0_12px_34px_rgba(204,0,37,0.4)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4766] focus-visible:ring-offset-2 focus-visible:ring-offset-[#120E14]"
          >
            {isSubmitting ? "Submitting..." : "Register"}
          </button>


        </div>

      </form>
    </div>
  );
}

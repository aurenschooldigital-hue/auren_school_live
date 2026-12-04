import React from "react";
import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";

interface AdminFooterProps {
  department?: string;
  tagline?: string;
  locationLine?: string;
  address?: string;
  phone?: string;
  email?: string;
}

export default function AdminFooter({
  department = "Admissions Directorate",
  tagline = "Curious minds. Confident learners. Compassionate futures.",
  locationLine = "Kadapa Campus Sanctuary, Andhra Pradesh.",
  address = "EMC Kopparthy, Kadapa, AP",
  phone = "+91 (08562) 289-400",
  email = "admissions@auren.edu.in",
}: AdminFooterProps) {
  return (
    <footer className="mt-8 rounded-xl bg-[#0F1D36] px-6 sm:px-7 py-6 text-white shadow-sm">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#C4A04B] text-[#0F1D36]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-playfair text-base font-bold tracking-wide">
                AUREN
              </span>
              <span className="text-white/30">|</span>
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A04B] uppercase">
                {department}
              </span>
            </div>
            <p className="mt-1 text-xs italic text-slate-300/80">
              {tagline}
              <br />
              {locationLine}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#C4A04B]" />
            <span>{address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-[#C4A04B]" />
            <span>{phone}</span>
          </div>
          <div className="flex items-center gap-2 sm:col-span-2">
            <Mail className="h-3.5 w-3.5 text-[#C4A04B]" />
            <span>{email}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
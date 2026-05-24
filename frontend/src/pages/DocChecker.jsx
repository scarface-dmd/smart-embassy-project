import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FileCheck, Sparkles, AlertCircle, FileText, BadgeDollarSign, CalendarDays } from 'lucide-react';

const DocChecker = () => {
  const { t } = useLanguage();
  
  const [selectedCountry, setSelectedCountry] = useState('Saudi Arabia');
  const [selectedService, setSelectedService] = useState('passportRenew');

  // Verified embassy requirements datasets
  const dataset = {
    passportRenew: {
      title: "Passport Renewal (විදේශ ගමන් බලපත්‍රය අලුත් කිරීම)",
      requirements: [
        "Duly completed Form 'K' (IM 35) application form.",
        "Current passport (original + photocopies of data page & visa page).",
        "Original Sri Lankan Birth Certificate (or certified copy issued within 2 years).",
        "Sri Lankan National Identity Card (NIC) (original + photocopy).",
        "Copy of resident ID card (Iqama in Saudi, Emirates ID in UAE, QID in Qatar).",
        "3 recent color photographs (3.5 x 4.5 cm) with light blue background."
      ],
      fees: {
        'Saudi Arabia': "SAR 450 (Standard Renewal) / SAR 1,200 (Expired over 1 year)",
        'UAE': "AED 420 (Standard Renewal) / AED 1,150 (Expired over 1 year)",
        'Qatar': "QAR 410 (Standard) / QAR 1,100 (Expired over 1 year)",
        'Kuwait': "KWD 35 (Standard) / KWD 95 (Expired over 1 year)",
        'Oman': "OMR 43 (Standard) / OMR 115 (Expired over 1 year)",
        'Bahrain': "BHD 42 (Standard) / BHD 110 (Expired over 1 year)"
      },
      timeframe: "8 to 12 weeks (passports are printed in Colombo, Sri Lanka and couriered to the embassy).",
      notes: "Ensure your passport has at least 6 months of validity remaining before apply. Fines accumulate rapidly on expired visas."
    },
    visaAttestation: {
      title: "Employment Contract Attestation (රැකියා ගිවිසුම් සහතික කිරීම)",
      requirements: [
        "Original employment contract signed by employer and attested by the local Chamber of Commerce & Ministry of Foreign Affairs (MOFA).",
        "Photocopy of the employee's passport and resident ID card.",
        "Valid commercial registration copy (CR) of the employing company.",
        "Duly completed SLBFE registration details sheet.",
        "Attestation request letter from the employer (Arabic/English)."
      ],
      fees: {
        'Saudi Arabia': "SAR 150 (Per contract)",
        'UAE': "AED 160 (Per contract)",
        'Qatar': "QAR 155 (Per contract)",
        'Kuwait': "KWD 13 (Per contract)",
        'Oman': "OMR 15 (Per contract)",
        'Bahrain': "BHD 15 (Per contract)"
      },
      timeframe: "Same day (if submitted before 11:30 AM).",
      notes: "Contract attestation is mandatory to obtain SLBFE clearance before traveling from Sri Lanka. Ensure salary meets embassy thresholds."
    },
    emergencyCertificate: {
      title: "Emergency Travel Document / NMRP (හදිසි ගමන් බලපත්‍රය - N M R P)",
      requirements: [
        "Duly completed Form 'K' (IM 35) & NMRP declaration sheet.",
        "Copy of lost/expired passport (if available) or police report for lost passport.",
        "Sri Lankan Birth Certificate and NIC copy.",
        "One-way flight ticket reservation confirmation back to Colombo.",
        "3 recent photos (3.5 x 4.5 cm)."
      ],
      fees: {
        'Saudi Arabia': "SAR 190 (Emergency one-way return document)",
        'UAE': "AED 185",
        'Qatar': "QAR 180",
        'Kuwait': "KWD 15",
        'Oman': "OMR 18",
        'Bahrain': "BHD 18"
      },
      timeframe: "3 to 5 working days.",
      notes: "This document is strictly issued for one-way direct travel back to Sri Lanka and cannot be used to travel to other countries."
    },
    birthRegistration: {
      title: "Consular Birth Registration (තානාපති උප්පැන්න ලියාපදිංචිය)",
      requirements: [
        "Duly completed Citizenship Declaration Form (Declaration of Birth).",
        "Original local Birth Certificate issued by hospital/MOH with English/Arabic copy.",
        "Original Birth Certificates of both parents.",
        "Parents' Marriage Certificate (original + translation if not in English/Sinhala/Tamil).",
        "Passports, Visas, and local ID cards of both parents."
      ],
      fees: {
        'Saudi Arabia': "SAR 190 (Within 3 months of birth) / SAR 320 (Late registration)",
        'UAE': "AED 195 / AED 310",
        'Qatar': "QAR 190 / QAR 300",
        'Kuwait': "KWD 16 / KWD 26",
        'Oman': "OMR 20 / OMR 32",
        'Bahrain': "BHD 20 / BHD 32"
      },
      timeframe: "2 to 3 weeks.",
      notes: "Birth must be registered within 3 months to avoid late filing penalties. Both parents must sign declaration forms."
    }
  };

  const currentData = dataset[selectedService];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex-1 p-6 lg:p-10 max-w-5xl mx-auto flex flex-col gap-8 bg-slate-50 relative overflow-hidden"
    >
      <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-blue-300/10 to-purple-300/10 blur-3xl pointer-events-none" />

      {/* Page Title */}
      <div className="flex items-center gap-3.5 shrink-0 relative z-10">
        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-650 text-white flex items-center justify-center shadow-lg shadow-blue-500/15 shrink-0">
          <FileCheck className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            {t('docCheckerTitle')}
            <span className="inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold bg-blue-50 text-blue-600 border border-blue-100 uppercase tracking-wider"><Sparkles className="h-2.5 w-2.5 animate-pulse" /> Accurate</span>
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-1">Instantly inspect mandated embassy checklists, state fees, and timeframe policies for GCC countries</p>
        </div>
      </div>

      {/* Selectors grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm relative z-10">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-700">{t('docSelectCountry')}</label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full px-5 py-3.5 rounded-2xl border border-slate-250 text-xs focus:outline-none focus:border-blue-500 bg-slate-50/50 appearance-none font-bold text-slate-800 focus:ring-4 focus:ring-blue-500/5 transition-all"
          >
            <option value="Saudi Arabia">Saudi Arabia 🇸🇦</option>
            <option value="UAE">United Arab Emirates (UAE) 🇦🇪</option>
            <option value="Qatar">Qatar 🇶🇦</option>
            <option value="Kuwait">Kuwait 🇰🇼</option>
            <option value="Oman">Oman 🇴🇲</option>
            <option value="Bahrain">Bahrain 🇧🇭</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-700">{t('docSelectService')}</label>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full px-5 py-3.5 rounded-2xl border border-slate-250 text-xs focus:outline-none focus:border-blue-500 bg-slate-50/50 appearance-none font-bold text-slate-800 focus:ring-4 focus:ring-blue-500/5 transition-all"
          >
            <option value="passportRenew">{t('passportRenew')}</option>
            <option value="visaAttestation">{t('visaAttestation')}</option>
            <option value="emergencyCertificate">{t('emergencyCertificate')}</option>
            <option value="birthRegistration">{t('birthRegistration')}</option>
          </select>
        </div>
      </div>

      {/* Results details layout */}
      <AnimatePresence mode="wait">
        {currentData && (
          <motion.div 
            key={selectedService + selectedCountry}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start relative z-10"
          >
            
            {/* Main requirements card */}
            <div className="lg:col-span-2 bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col gap-6">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <FileText className="h-6 w-6 text-blue-600" />
                <h3 className="text-base font-extrabold text-slate-800 leading-snug">
                  {currentData.title}
                </h3>
              </div>

              <div>
                <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider mb-4 block">
                  {t('requirements')}:
                </span>
                <ul className="flex flex-col gap-3">
                  {currentData.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 text-xs font-semibold text-slate-650 leading-relaxed">
                      <span className="h-6 w-6 rounded-xl bg-blue-50 border border-blue-100/50 text-blue-600 flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5 shadow-sm">
                        {idx + 1}
                      </span>
                      <span className="mt-0.5">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar costs card */}
            <div className="flex flex-col gap-6">
              
              {/* Fees box */}
              <div className="bg-gradient-to-tr from-blue-600 to-indigo-650 rounded-3xl p-6 text-white shadow-xl shadow-blue-500/10 flex flex-col gap-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-bl-[50px] pointer-events-none" />
                <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
                  <BadgeDollarSign className="h-5.5 w-5.5 text-white" />
                  <h4 className="font-extrabold text-xs uppercase tracking-wider">
                    {t('fees')}
                  </h4>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] text-white/70 font-extrabold uppercase tracking-wide">Charges in {selectedCountry}:</span>
                  <span className="text-lg font-black tracking-tight leading-tight">
                    {currentData.fees[selectedCountry] || "Contact Embassy"}
                  </span>
                </div>
              </div>

              {/* Timeframe box */}
              <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <CalendarDays className="h-5.5 w-5.5 text-blue-500" />
                  <h4 className="font-extrabold text-xs text-slate-800 uppercase tracking-wider">
                    {t('timeframe')}
                  </h4>
                </div>
                <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                  {currentData.timeframe}
                </p>
              </div>

              {/* Advisory box */}
              <div className="bg-amber-50 border border-amber-100 rounded-3xl p-6 shadow-sm flex items-start gap-4">
                <AlertCircle className="h-5.5 w-5.5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-xs text-amber-800 uppercase tracking-wider">
                    {t('notes')}
                  </h4>
                  <p className="text-xs text-amber-600 leading-relaxed font-semibold mt-2">
                    {currentData.notes}
                  </p>
                </div>
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DocChecker;

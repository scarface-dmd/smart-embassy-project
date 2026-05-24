import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, MapPin, Phone, Mail, Clock, ExternalLink, Compass } from 'lucide-react';

const EmbassyFinder = () => {
  const { t } = useLanguage();
  const [filterCountry, setFilterCountry] = useState('All');

  const embassies = [
    {
      country: "Saudi Arabia",
      city: "Riyadh (Embassy)",
      address: "P.O. Box 94008, Al-Yasmin District, Riyadh 11693, Kingdom of Saudi Arabia.",
      phone: "+966 11 460 8440 / +966 11 460 8444",
      hotline: "+966 54 969 6605 (Labor Emergency)",
      email: "slemb.riyadh@mfa.gov.lk",
      hours: "Sunday – Thursday: 08:30 AM – 04:30 PM",
      map: "https://maps.google.com/?q=Sri+Lankan+Embassy+Riyadh"
    },
    {
      country: "Saudi Arabia",
      city: "Jeddah (Consulate General)",
      address: "Sari Street, Al-Khalidiya District, P.O. Box 54247, Jeddah 21514, Saudi Arabia.",
      phone: "+966 12 669 0045 / +966 12 669 0046",
      hotline: "+966 55 464 6994 (Emergency SOS)",
      email: "slcg.jeddah@mfa.gov.lk",
      hours: "Sunday – Thursday: 08:30 AM – 04:30 PM",
      map: "https://maps.google.com/?q=Consulate+General+of+Sri+Lanka+Jeddah"
    },
    {
      country: "UAE",
      city: "Abu Dhabi (Embassy)",
      address: "Villa No. 18, Plot No. 56, Sector SE 38, Al-Dhafrah, Abu Dhabi, United Arab Emirates.",
      phone: "+971 2 631 6644",
      hotline: "+971 50 148 4933 (Labor Helpline)",
      email: "slemb.abudhabi@mfa.gov.lk",
      hours: "Monday – Friday: 08:30 AM – 04:00 PM (Closed Sat/Sun)",
      map: "https://maps.google.com/?q=Sri+Lankan+Embassy+Abu+Dhabi"
    },
    {
      country: "UAE",
      city: "Dubai (Consulate General)",
      address: "Villa No. 2, Street 3, Community 322, Al-Jafiliya, P.O. Box 51528, Dubai, UAE.",
      phone: "+971 4 225 9555",
      hotline: "+971 54 779 9233 (24/7 Support)",
      email: "slcg.dubai@mfa.gov.lk",
      hours: "Monday – Friday: 08:00 AM – 04:00 PM (Closed Sat/Sun)",
      map: "https://maps.google.com/?q=Consulate+General+of+Sri+Lanka+Dubai"
    },
    {
      country: "Qatar",
      city: "Doha (Embassy)",
      address: "Street No. 850, Area 63, Villa No. 25, Onyx Building, Doha, State of Qatar.",
      phone: "+974 4467 4847",
      hotline: "+974 7002 9660 (Urgent Labor Outreach)",
      email: "slemb.doha@mfa.gov.lk",
      hours: "Sunday – Thursday: 08:00 AM – 04:00 PM",
      map: "https://maps.google.com/?q=Sri+Lankan+Embassy+Doha"
    },
    {
      country: "Kuwait",
      city: "Kuwait City (Embassy)",
      address: "Block 1, Street 107, Villa 15, Jabriya, Kuwait City, State of Kuwait.",
      phone: "+965 2531 4301 / +965 2531 4302",
      hotline: "+965 6075 5100 (Rescue Welfare)",
      email: "slemb.kuwait@mfa.gov.lk",
      hours: "Sunday – Thursday: 08:30 AM – 03:30 PM",
      map: "https://maps.google.com/?q=Sri+Lankan+Embassy+Kuwait"
    },
    {
      country: "Oman",
      city: "Muscat (Embassy)",
      address: "Villa No. 2872, Way No. 3036, Al-Sarooj Street, Shatti Al-Qurum, Muscat, Oman.",
      phone: "+968 24 697947 / +968 24 697948",
      hotline: "+968 9965 4100 (SOS Helpline)",
      email: "slemb.muscat@mfa.gov.lk",
      hours: "Sunday – Thursday: 08:00 AM – 03:30 PM",
      map: "https://maps.google.com/?q=Sri+Lankan+Embassy+Muscat"
    },
    {
      country: "Bahrain",
      city: "Manama (Embassy)",
      address: "Villa 34, Road 3201, Block 332, Mahooz, Manama, Kingdom of Bahrain.",
      phone: "+973 1772 2611",
      hotline: "+973 3925 5650 (Consular Alert)",
      email: "slemb.manama@mfa.gov.lk",
      hours: "Sunday – Thursday: 08:00 AM – 04:00 PM",
      map: "https://maps.google.com/?q=Sri+Lankan+Embassy+Manama"
    }
  ];

  const countries = ['All', 'Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Oman', 'Bahrain'];

  const filteredEmbassies = filterCountry === 'All' 
    ? embassies 
    : embassies.filter(e => e.country === filterCountry);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex-1 p-6 lg:p-10 max-w-5xl mx-auto flex flex-col gap-8 bg-slate-50 relative overflow-hidden"
    >
      <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-gradient-to-br from-blue-300/10 to-indigo-300/10 blur-3xl pointer-events-none" />

      {/* Page Title */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shrink-0 relative z-10">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-650 text-white flex items-center justify-center shadow-lg shadow-blue-500/15 shrink-0">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t('embassyFinderTitle')}</h1>
            <p className="text-xs text-slate-500 font-semibold mt-1">Contact addresses, emergency hotlines, working hours, and maps of Sri Lankan diplomatic missions</p>
          </div>
        </div>

        {/* Filter controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {countries.map((c) => (
            <button
              key={c}
              onClick={() => setFilterCountry(c)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all transform hover:scale-[1.02]
                ${filterCountry === c 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/15' 
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'}
              `}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Missions */}
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10"
      >
        <AnimatePresence>
          {filteredEmbassies.map((emb, idx) => (
            <motion.div 
              layout
              key={idx} 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              whileHover={{ y: -4 }}
              className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex flex-col justify-between gap-6 hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="font-extrabold text-slate-800 text-sm tracking-tight">{emb.city}</h3>
                    <span className="inline-block text-[9px] font-extrabold text-blue-600 bg-blue-50 border border-blue-105 px-2.5 py-0.5 rounded-lg mt-1.5 uppercase tracking-wider">{emb.country}</span>
                  </div>
                  <a
                    href={emb.map}
                    target="_blank"
                    rel="noreferrer"
                    className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100/80 flex items-center justify-center transition-colors shadow-sm"
                    title="Open Map Location"
                  >
                    <Compass className="h-5 w-5" />
                  </a>
                </div>

                <div className="flex flex-col gap-4 text-xs font-semibold text-slate-600 mt-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-semibold text-slate-500">{emb.address}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-1.5 font-semibold text-slate-500">
                      <span>General: {emb.phone}</span>
                      <span className="text-rose-600 font-extrabold bg-rose-50 border border-rose-100/50 rounded-lg px-2.5 py-1 text-[10px]">SOS Hotline: {emb.hotline}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="h-4.5 w-4.5 text-slate-400 shrink-0" />
                    <span className="break-all font-semibold text-slate-500">{emb.email}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="font-semibold text-slate-500">{emb.hours}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <a
                  href={emb.map}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-colors border border-slate-200/50 shadow-sm"
                >
                  <span>{t('googleMap')}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default EmbassyFinder;

import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HelpCircle, AlertTriangle, ShieldAlert, BadgeInfo, ChevronDown, ChevronUp, FileSpreadsheet } from 'lucide-react';

const VisaPassportSolver = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

  const topics = [
    {
      title: "Employer Confiscated My Passport (පාස්පෝට් එක සේවායෝජකයා ළඟ තබාගැනීම)",
      problem: "Your sponsor (Kafeel) or employer has taken and refuses to return your passport, which is a violation of international human rights and local laws in most Gulf countries.",
      laws: {
        'Saudi Arabia': "Under Saudi Labor Law, employers are strictly prohibited from retaining workers' passports. Retention carries a direct fine of SAR 2,000 per passport.",
        'UAE': "The UAE Ministry of Human Resources and Emiratisation (MOHRE) states that retaining employee passports is illegal. Violators face fines and legal prosecution.",
        'Qatar': "Qatar Law No. 21 of 2015 forbids retaining passports. Violations trigger fines up to QAR 25,000 per worker."
      },
      steps: [
        "Ask the employer politely for the passport in writing (SMS/email) to keep a legal paper trail.",
        "If refused, file an official dispute at the local Labor Office or Ministry portal (e.g., Qiwa or MOHRE).",
        "If they refuse to comply with the labor court, visit the Sri Lankan Embassy. The embassy can issue an official demand letter or provide an NMRP (Emergency Passport) to return to Sri Lanka."
      ],
      warning: "Do not attempt to sign any papers stating you received your passport when you did not."
    },
    {
      title: "Visa Expired & Overstay Fines (වීසා කාලය ඉක්මවා යාම සහ දඩ මුදල්)",
      problem: "Your residence visa (Iqama/ID card) has expired because the employer didn't renew it, or you remained in the country after your employment contract was terminated.",
      laws: {
        'Saudi Arabia': "Overstay fines start at SAR 500 for the first offense, SAR 1,000 for the second, and lead to deportation/detention.",
        'UAE': "Overstay fines are AED 50 per day for residence visa holders and tourists alike.",
        'Qatar': "Overstay fines accumulate at QAR 20 per day for each illegal day."
      },
      steps: [
        "In the Gulf, the sponsor is legally responsible for renewing residence permits. If they fail, they are liable for the renewal fees and fines, not the worker.",
        "File a complaint at the labor relations department showing the employer failed to renew your residence card.",
        "Ask the embassy for assistance in negotiating an exit clearance with the local Passport Office (Jawazat)."
      ],
      warning: "Remaining in the country illegally for long periods will block your ability to travel and can result in severe detention jail terms."
    },
    {
      title: "Employer Filed a False Huroob / Runaway (හොර රහසේ පලාගිය බවට පැමිණිලි කිරීම)",
      problem: "Your employer filed an 'Absconding' or 'Huroob' report against you on the government portal. This is often done maliciously to avoid paying pending salaries or gratuity benefits.",
      laws: {
        'Saudi Arabia': "Once a Huroob is filed, the worker's status is suspended. The worker cannot transfer sponsorship or leave the country legally without clearing it.",
        'UAE': "Absconding claims block the worker from receiving work permits, triggering an automatic one-year ban.",
        'Qatar': "Reporting a runaway worker results in immediate blacklisting and deportation proceedings."
      },
      steps: [
        "You must submit an 'Absconding Objection' case within 20 days on the Ministry portal (e.g. Qiwa/MOHRE) proving you were at work or had valid reasons (such as salary delay).",
        "Gather witnesses (co-workers), bank statement sheets, and communications to prove you did not abscond.",
        "Report the malicious Huroob filing to the Sri Lankan Embassy labor welfare officer immediately for representation."
      ],
      warning: "Never work for another employer while under active Huroob status. Doing so leads to immediate arrest, jail, and heavy fines."
    },
    {
      title: "Obtaining an Exit Permit / Kharaj (රටින් පිටවීමට අවසර පත්‍රය)",
      problem: "You want to return permanently to Sri Lanka, but your employer refuses to grant you an Exit Permit (Exit Visa / Exit Clearance).",
      laws: {
        'Saudi Arabia': "Under the Labor Reform Initiative, workers can apply for their own Exit/Re-entry or Final Exit visas through the Qiwa platform without employer approval, provided they meet conditions.",
        'UAE': "No sponsor exit permit is needed. You can travel as long as you do not have active travel bans, court cases, or debts.",
        'Qatar': "Exit permits are abolished for most private-sector workers. However, a small percentage of critical staff still require sponsor notification."
      },
      steps: [
        "Log in to the government portal and check your travel eligibility.",
        "If you face a court travel ban or financial block, you must resolve the legal case first.",
        "If you are stuck and the sponsor blocks you unlawfully, contact the Embassy consular division to request a deportation center exit clearance (Tarheeb/Deportation route)."
      ],
      warning: "Ensure all bank accounts are closed and outstanding credit card debts are fully cleared before obtaining a final exit visa, otherwise you will be arrested at the airport."
    }
  ];

  return (
    <div className="flex-1 p-4 lg:p-8 max-w-5xl mx-auto flex flex-col gap-6 lg:gap-8 bg-slate-50">
      
      {/* Page Title */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary-500 to-secondary-500 text-white flex items-center justify-center shadow-lg shadow-primary-500/10 shrink-0">
          <HelpCircle className="h-5.5 w-5.5" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t('visaPassportSolverTitle')}</h1>
          <p className="text-xs text-slate-500">Legal advice, step-by-step procedures, and laws regarding passport confiscation, Huroob, and visa overstays</p>
        </div>
      </div>

      {/* Grid: Left - Tabs Selector, Right - Details Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Tabs Selector */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 block px-1">Common Problems:</span>
          {topics.map((t, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`p-4 rounded-2xl border text-left text-xs font-bold leading-relaxed transition-all
                ${activeTab === idx 
                  ? 'bg-gradient-to-r from-primary-50 to-primary-100/50 border-primary-300 text-primary-700 border-l-4 border-l-primary-500 shadow-sm' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'}
              `}
            >
              {t.title.split(' (')[0]}
              <span className="block text-[10px] text-slate-400 mt-1 font-semibold">
                {t.title.includes('(') ? '(' + t.title.split(' (')[1] : ''}
              </span>
            </button>
          ))}
        </div>

        {/* Right Details Pane */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col gap-6 animate-in fade-in duration-200">
          <div>
            <h2 className="text-base font-extrabold text-slate-800 tracking-tight">{topics[activeTab].title}</h2>
            <p className="text-sm text-slate-500 leading-relaxed mt-2 font-medium">
              {topics[activeTab].problem}
            </p>
          </div>

          {/* Laws box */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4.5">
            <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2 mb-3">
              <FileSpreadsheet className="h-4.5 w-4.5 text-primary-500" />
              <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">What the Gulf Laws Say:</h4>
            </div>
            <div className="flex flex-col gap-2.5 text-xs text-slate-600 font-semibold leading-relaxed">
              <p><strong>Saudi Arabia:</strong> {topics[activeTab].laws['Saudi Arabia']}</p>
              <p><strong>UAE:</strong> {topics[activeTab].laws['UAE']}</p>
              <p><strong>Qatar:</strong> {topics[activeTab].laws['Qatar']}</p>
            </div>
          </div>

          {/* Steps list */}
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-3 block">Step-by-step Recommended Actions:</span>
            <ul className="flex flex-col gap-3">
              {topics[activeTab].steps.map((s, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-slate-600 leading-relaxed">
                  <span className="h-5.5 w-5.5 rounded-full bg-primary-50 border border-primary-100 text-primary-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Warning box */}
          <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 flex items-start gap-3 mt-2">
            <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <h5 className="font-extrabold text-xs text-rose-800 uppercase tracking-wider">Critical Warning Advisory</h5>
              <p className="text-xs text-rose-600 font-semibold mt-1 leading-relaxed">
                {topics[activeTab].warning}
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default VisaPassportSolver;

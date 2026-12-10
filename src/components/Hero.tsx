import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  GraduationCap, 
  FlaskConical, 
  BookOpen, 
  Award,
  Flame,
  Bot,
  Bell,
  Layers
} from 'lucide-react';
import { Logo } from './Logo';
import { ACADEMY_STATS } from '../data/academyData';
import { NoticeBoardWidget } from './NoticeBoardWidget';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onSelectCategory: (category: 'primary' | 'upper_primary' | 'secondary' | 'higher_secondary') => void;
  onOpenDemoModal: () => void;
  onJumpToAiTutor: () => void;
  onOpenInquiry?: (context?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onSelectCategory, 
  onOpenDemoModal, 
  onJumpToAiTutor,
  onOpenInquiry 
}) => {
  const [rightPanelTab, setRightPanelTab] = useState<'notices' | 'grades'>('notices');
  const { isBengali, t, translations } = useLanguage();

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white pt-8 pb-14 lg:pt-12 lg:pb-20 border-b border-slate-800">
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            {/* Logo Badge & Pill Tag */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="flex items-center space-x-2 bg-slate-900/90 border border-amber-500/30 rounded-2xl px-3 py-1.5 shadow-lg">
                <Logo size="sm" />
                <div className="text-left">
                  <span className="text-xs font-black font-serif text-white tracking-wide block">
                    {t('academyName', 'BILEY ACADEMY')}
                  </span>
                  <span className="text-[10px] text-amber-400 font-bold tracking-widest block uppercase">
                    {t('sinceYear', 'SINCE 2026')}
                  </span>
                </div>
              </div>
              
              <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-3.5 py-1 text-xs font-semibold text-amber-300">
                <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>{t('heroBadge', 'Awakening Potential • Inspired by Swami Vivekananda')}</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-[1.15] font-serif">
              {t('heroHeadlinePrefix', 'Mastery in Every Subject from')} <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400 bg-clip-text text-transparent">
                {t('heroHeadlineHighlight', 'Class II to Class XII')}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t('heroSubtitle')}
            </p>

            {/* Key Value Checks */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('heroCheck1', 'Small Batches (15-18)')}</span>
              </div>
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('heroCheck2', 'Hands-on Science Labs')}</span>
              </div>
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('heroCheck3', 'Weekly Mock Tests')}</span>
              </div>
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('heroCheck4', '1-on-1 Doubt Clearing')}</span>
              </div>
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('heroCheck5', 'Computer Practical Labs')}</span>
              </div>
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t('heroCheck6', 'Monthly Parent Meetings')}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                id="hero-btn-book-demo"
                onClick={onOpenDemoModal}
                className="px-5 py-3 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all flex items-center space-x-2"
              >
                <span>{t('heroCtaEnroll', 'Book 2 Free Demo Classes')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-btn-ai-tutor"
                onClick={onJumpToAiTutor}
                className="px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 hover:border-amber-400 transition-all flex items-center space-x-2 shadow-sm"
              >
                <Bot className="w-4 h-4 text-amber-400" />
                <span>{t('heroCtaAiTutor', 'Ask AI Doubt Solver')}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Admission/Exam Notice & News Scrolling Board with Grade Switcher */}
          <div className="lg:col-span-5 space-y-3">
            
            {/* Tab selector for Right Side Panel */}
            <div className="flex items-center justify-between bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
              <button
                onClick={() => setRightPanelTab('notices')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  rightPanelTab === 'notices'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Bell className="w-3.5 h-3.5" />
                <span>{t('heroTabNotices', 'Notice & News (Live)')}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </button>

              <button
                onClick={() => setRightPanelTab('grades')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  rightPanelTab === 'grades'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{t('heroTabGrades', 'Grade Curriculums')}</span>
              </button>
            </div>

            {/* Panel 1: Live Scrolling Notices & Announcements (Default) */}
            {rightPanelTab === 'notices' ? (
              <NoticeBoardWidget onOpenInquiry={onOpenInquiry} />
            ) : (
              /* Panel 2: Interactive Quick Academic Tier Selector */
              <div className="bg-slate-900/95 border-2 border-amber-500/40 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl animate-in fade-in duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-white flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>{isBengali ? 'শ্রেণিভিত্তিক পাঠ্যক্রম অন্বেষণ' : 'Explore Grade Curriculums'}</span>
                    </h2>
                    <p className="text-[11px] text-slate-400">{t('heroSelectGradeHelp')}</p>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-amber-300 font-bold px-2 py-0.5 rounded-md border border-slate-700">
                    {isBengali ? '৪টি পর্যায়' : '4 Tiers'}
                  </span>
                </div>

                {/* Tier Cards */}
                <div className="space-y-2 pt-3">
                  {/* Primary */}
                  <div 
                    id="tier-card-primary"
                    onClick={() => onSelectCategory('primary')}
                    className="group p-3 rounded-xl bg-slate-950/70 hover:bg-amber-950/30 border border-slate-800 hover:border-amber-500/40 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 group-hover:scale-105 transition-transform">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300">
                            {isBengali ? 'ক্লাস ২ থেকে ৪ (প্রাথমিক)' : 'Class 2 to 4 (Primary)'}
                          </h3>
                          <span className="text-[9px] text-amber-400 bg-amber-500/10 px-1 rounded">{isBengali ? 'ভিত্তি' : 'Foundation'}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">{isBengali ? 'বাংলা • ইংরেজি • গণিত • পরিবেশ ও বিজ্ঞান' : 'Bengali • English • Math • Science & EVS'}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                  </div>

                  {/* Upper Primary */}
                  <div 
                    id="tier-card-upper-primary"
                    onClick={() => onSelectCategory('upper_primary')}
                    className="group p-3 rounded-xl bg-slate-950/70 hover:bg-emerald-950/30 border border-slate-800 hover:border-emerald-500/40 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 group-hover:scale-105 transition-transform">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-300">
                            {isBengali ? 'ক্লাস ৫ থেকে ৮ (উচ্চ প্রাথমিক)' : 'Class 5 to 8 (Upper Primary)'}
                          </h3>
                          <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1 rounded">{isBengali ? 'মিডল' : 'Middle'}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">{isBengali ? 'গণিত • বিজ্ঞান • জীবনবিজ্ঞান • ইংরেজি • কম্পিউটার' : 'Math • Science • Biology • English • Comp'}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                  </div>

                  {/* Secondary */}
                  <div 
                    id="tier-card-secondary"
                    onClick={() => onSelectCategory('secondary')}
                    className="group p-3 rounded-xl bg-slate-950/70 hover:bg-blue-950/30 border border-slate-800 hover:border-blue-500/40 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs shrink-0 group-hover:scale-105 transition-transform">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-blue-300">
                            {isBengali ? 'ক্লাস ৯ ও ১০ (মাধ্যমিক)' : 'Class 9 & 10 (Secondary)'}
                          </h3>
                          <span className="text-[9px] text-blue-400 bg-blue-500/10 px-1 rounded">{isBengali ? 'বোর্ড লক্ষ্য' : 'Board Target'}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">{isBengali ? 'গণিত • বিজ্ঞান (পদার্থ/রসায়ন) • জীব • ইং • সিএস' : 'Math • Science (Phy/Chem) • Bio • Eng • CS'}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </div>

                  {/* Higher Secondary */}
                  <div 
                    id="tier-card-higher-secondary"
                    onClick={() => onSelectCategory('higher_secondary')}
                    className="group p-3 rounded-xl bg-slate-950/70 hover:bg-indigo-950/30 border border-slate-800 hover:border-indigo-500/40 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0 group-hover:scale-105 transition-transform">
                        <FlaskConical className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-indigo-300">
                            {isBengali ? 'ক্লাস ১১ ও ১২ (উচ্চ মাধ্যমিক)' : 'Class 11 & 12 (Higher Secondary)'}
                          </h3>
                          <span className="text-[9px] text-indigo-400 bg-indigo-500/10 px-1 rounded">{isBengali ? 'বোর্ড + JEE' : 'Board + JEE'}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">{isBengali ? 'গণিত • পদার্থ • রসায়ন • জীব • ইং • সিএস/সিএ' : 'Math • Physics • Chem • Bio • Eng • CS/CA'}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>

                <div className="mt-3 p-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-[11px] text-slate-300">
                  <span className="flex items-center space-x-1 text-amber-400 font-medium">
                    <Award className="w-3 h-3" />
                    <span>{isBengali ? 'ব্যক্তিগত ১-অন-১ নির্দেশনা' : 'Personalized 1-on-1 Guidance'}</span>
                  </span>
                  <span className="text-slate-400">CBSE • WBBPE • WBBSE • WBCHSE</span>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Dynamic Statistics Bar */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 border-t border-slate-800/80 pt-6">
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/60 text-center">
            <div className="text-2xl sm:text-3xl font-black text-amber-400 font-serif">
              {translations.statStudents}<sup className="text-xs text-amber-300/80 ml-0.5">*</sup>
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-200 mt-0.5">
              {translations.statStudentsLabel}
            </div>
            <div className="text-[10px] text-slate-400">
              {isBengali ? 'ক্লাস ২ থেকে ১২ পর্যন্ত' : 'Class 2 to 12 Academic Range'}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/60 text-center">
            <div className="text-2xl sm:text-3xl font-black text-amber-400 font-serif">
              {translations.statSuccess}<sup className="text-xs text-amber-300/80 ml-0.5">*</sup>
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-200 mt-0.5">
              {translations.statSuccessLabel}
            </div>
            <div className="text-[10px] text-slate-400">
              {isBengali ? 'বোর্ড পরীক্ষায় ৮০%+ নম্বর' : 'Scored 80%+ in Final Exams'}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/60 text-center">
            <div className="text-2xl sm:text-3xl font-black text-amber-400 font-serif">
              {translations.statFaculty}
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-200 mt-0.5">
              {translations.statFacultyLabel}
            </div>
            <div className="text-[10px] text-slate-400">
              {isBengali ? 'অভিজ্ঞ শিক্ষক ও গবেষক' : 'Subject Specialists & Researchers'}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/60 text-center">
            <div className="text-2xl sm:text-3xl font-black text-amber-400 font-serif">
              {translations.statBatchSize}
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-200 mt-0.5">
              {translations.statBatchSizeLabel}
            </div>
            <div className="text-[10px] text-slate-400">
              {isBengali ? 'ব্যক্তিগত মনযোগের নিশ্চয়তা' : 'Guaranteed Individual Focus'}
            </div>
          </div>
        </div>

        {/* Remark for 500+ / 98.4% Metrics */}
        <p className="mt-3 text-center text-[11px] sm:text-xs text-slate-400 italic">
          <span className="text-amber-400 font-semibold not-italic">*</span>{' '}
          {isBengali
            ? '৫০০+ / ৯৮.৪% — শিক্ষকবৃন্দের সম্মিলিত শিক্ষাদান জীবনের সামগ্রিক সাফল্য'
            : "500+ / 98.4% — The cumulative outcome of the Mentors' teaching career"}
        </p>
      </div>
    </section>
  );
};


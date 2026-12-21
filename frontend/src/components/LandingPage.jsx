import React, { useState } from 'react';
import {
  Shield,
  Heart,
  Users,
  Share2,
  FileText,
  Clock,
  Check,
  ChevronDown,
  ArrowRight,
  LogIn,
  Smartphone,
  Lock,
  Menu,
  X
} from 'lucide-react';
import './LandingPage.css';

const BlueShield = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 2C12 2 14.5 3 19 3V11C19 16.5 15.5 20.5 12 22V2Z" fill="#60a5fa" />
    <path d="M12 2V22C8.5 20.5 5 16.5 5 11V3C9.5 3 12 2 12 2Z" fill="#2563eb" />
    <path d="M12 2C12 2 14.5 3 19 3V11C19 16.5 15.5 20.5 12 22C8.5 20.5 5 16.5 5 11V3C9.5 3 12 2 12 2Z" stroke="#d4af37" strokeWidth="0.75" strokeLinejoin="round" />
  </svg>
);

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.kinledger.app';

const FAQS = [
  {
    q: 'What is KinLedger and who is it built for?',
    a: 'KinLedger is a family emergency medical card and health organizer built for families caring for aging parents and loved ones. It keeps critical allergies, blood group, active medications, conditions, insurance details, and emergency contacts ready in one tap.'
  },
  {
    q: 'How does KinLedger help during a 2:00 AM hospital emergency?',
    a: 'Instead of digging through bulky paper folders or trying to recall medicine names under stress, you open KinLedger and show or share a clean, structured Emergency Medical Card PDF directly with the ER doctor in seconds.'
  },
  {
    q: 'Can siblings or caregivers in different cities access the same profile?',
    a: 'Yes. With the Family Plan, you can securely share profiles with family caregivers so everyone—whether in the same home or living abroad—stays on the exact same page.'
  },
  {
    q: 'Is my family’s medical information private and secure?',
    a: 'Yes. Your data is encrypted in transit and stored securely, and you have full control over who you share a profile with. KinLedger never sells your health data.'
  },
  {
    q: 'Can I use KinLedger for free?',
    a: 'Yes! You can start free with up to 2 family profiles, Emergency Medical Cards, and PDF export. The Family Plan (₹399/year) unlocks unlimited profiles and family caregiver sharing.'
  }
];

export default function LandingPage({ onOpenAuth, onShowPolicy, onShowHelp }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="kl-site">
      {/* Sticky Top Navbar */}
      <header className="kl-nav-wrap">
        <nav className="kl-nav" aria-label="Main navigation">
          <a href="#top" className="kl-brand" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <BlueShield size={28} />
            <span>KinLedger</span>
          </a>

          <div className="kl-nav-links">
            <a href="#features" onClick={(e) => { e.preventDefault(); handleNavClick('features'); }}>Features</a>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); handleNavClick('how-it-works'); }}>How It Works</a>
            <a href="#pricing" onClick={(e) => { e.preventDefault(); handleNavClick('pricing'); }}>Pricing</a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); handleNavClick('faq'); }}>FAQ</a>
          </div>

          <div className="kl-nav-actions">
            <button type="button" className="kl-btn-signin" onClick={() => onOpenAuth('login')}>
              <LogIn size={16} />
              <span>Sign In</span>
            </button>
            <button type="button" className="kl-btn-primary" onClick={() => onOpenAuth('signup')}>
              <span>Get Started Free</span>
            </button>
          </div>

          <button
            type="button"
            className="kl-mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="kl-mobile-drawer">
            <a href="#features" onClick={(e) => { e.preventDefault(); handleNavClick('features'); }}>Features</a>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); handleNavClick('how-it-works'); }}>How It Works</a>
            <a href="#pricing" onClick={(e) => { e.preventDefault(); handleNavClick('pricing'); }}>Pricing</a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); handleNavClick('faq'); }}>FAQ</a>
            <div className="kl-mobile-drawer-actions">
              <button type="button" className="kl-btn-signin" onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }}>
                <LogIn size={16} />
                <span>Sign In</span>
              </button>
              <button type="button" className="kl-btn-primary" onClick={() => { setMobileMenuOpen(false); onOpenAuth('signup'); }}>
                <span>Get Started Free</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="kl-hero">
          <div className="kl-hero-inner">
            <div className="kl-hero-copy">
              <div className="kl-eyebrow">
                <Shield size={14} />
                <span>Family Emergency Medical Identity</span>
              </div>
              <h1>
                Be Ready Before an <span>Emergency Strikes.</span>
              </h1>
              <p className="kl-hero-sub">
                Your family’s emergency medical information — allergies, active medications, conditions, and contacts — at your fingertips, sharable with doctors and your kin in seconds.
              </p>

              <div className="kl-hero-ctas">
                <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="kl-btn-primary kl-btn-lg">
                  <Smartphone size={18} />
                  <span>Get on Google Play</span>
                  <ArrowRight size={16} />
                </a>
                <button type="button" className="kl-btn-outline kl-btn-lg" onClick={() => onOpenAuth('login')}>
                  <LogIn size={18} />
                  <span>Web App Sign In</span>
                </button>
              </div>

              <div className="kl-trust-row">
                <span><Check size={14} /> Free for up to 2 profiles</span>
                <span><Lock size={14} /> Private &amp; encrypted</span>
                <span><FileText size={14} /> Instant Emergency PDF</span>
              </div>
            </div>

            {/* Hero Visual: Clean Emergency Medical Card Mockup */}
            <div className="kl-hero-visual" aria-label="KinLedger Emergency Medical Card Preview">
              <div className="kl-card-mockup">
                <div className="kl-card-mockup-header">
                  <span>EMERGENCY MEDICAL CARD</span>
                  <span className="kl-pill-vital">1-TAP SHARE</span>
                </div>
                <div className="kl-card-mockup-body">
                  <div className="kl-patient-row">
                    <div>
                      <h3>Ramesh Sharma</h3>
                      <p>Age: 73 years • Primary Contact: Rohit</p>
                    </div>
                    <div className="kl-blood-badge">
                      <small>BLOOD</small>
                      <strong>O+</strong>
                    </div>
                  </div>

                  <div className="kl-info-box kl-info-danger">
                    <small>CRITICAL ALLERGIES</small>
                    <p>Penicillin, Sulfa Drugs</p>
                  </div>

                  <div className="kl-info-box">
                    <small>MEDICAL CONDITIONS</small>
                    <p>Type 2 Diabetes, Hypertension (Stent 2019)</p>
                  </div>

                  <div className="kl-info-box">
                    <small>ACTIVE MEDICATIONS</small>
                    <p>Telmisartan 40mg (Morning) • Metformin 500mg (After Meals)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Before vs After Section */}
        <section className="kl-contrast-section">
          <div className="kl-container">
            <div className="kl-section-head">
              <h2>When Seconds Count, You Shouldn’t Have to Search</h2>
              <p>Designed for the 2:00 AM casualty rush when memory fails and paper files are left at home.</p>
            </div>

            <div className="kl-contrast-grid">
              <article className="kl-contrast-card kl-before">
                <span className="kl-tag-before">BEFORE KINLEDGER</span>
                <h3>Digging through paper files while every second ticks</h3>
                <ul>
                  <li>Bulky folders of faded prescriptions and lab reports left behind</li>
                  <li>Trying to recall drug allergies and exact dosages under ER pressure</li>
                  <li>Frantic WhatsApp calls across cities asking siblings for details</li>
                </ul>
              </article>

              <article className="kl-contrast-card kl-after">
                <span className="kl-tag-after">WITH KINLEDGER</span>
                <h3>One tap, and every detail is at your fingertips</h3>
                <ul>
                  <li>Structured Emergency Medical Card ready on your phone in 1 second</li>
                  <li>Clear allergy alerts, active medicines, and blood group up front</li>
                  <li>Export as a clean PDF or sync securely with family caregivers</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="kl-features-section">
          <div className="kl-container">
            <div className="kl-section-head">
              <h2>Everything Doctors Ask For — Organized in One Place</h2>
              <p>Built for Indian families managing care for parents, seniors, and loved ones.</p>
            </div>

            <div className="kl-features-grid">
              <article className="kl-feature-card">
                <div className="kl-feature-icon"><Shield size={22} /></div>
                <h3>1-Tap Emergency Medical Card</h3>
                <p>High-contrast summary with blood group, critical allergies, chronic conditions, and primary emergency contacts.</p>
              </article>

              <article className="kl-feature-card">
                <div className="kl-feature-icon"><Heart size={22} /></div>
                <h3>Always-Updated Medications</h3>
                <p>Track exact medicine names, dosages, timings, and doctor instructions so nothing is missed during triage.</p>
              </article>

              <article className="kl-feature-card">
                <div className="kl-feature-icon"><Share2 size={22} /></div>
                <h3>Real-Time Family Sync</h3>
                <p>Keep siblings, spouses, and caregivers in the loop—whether they live next door or abroad.</p>
              </article>

              <article className="kl-feature-card">
                <div className="kl-feature-icon"><FileText size={22} /></div>
                <h3>Instant PDF &amp; Print Export</h3>
                <p>Generate a clean, doctor-friendly Emergency Card PDF to share on WhatsApp, print for home, or hand over at reception.</p>
              </article>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="kl-steps-section">
          <div className="kl-container">
            <div className="kl-section-head">
              <h2>Ready in Under 2 Minutes</h2>
              <p>Set up your parents’ emergency profile once, and keep it updated effortlessly.</p>
            </div>

            <div className="kl-steps-grid">
              <div className="kl-step-card">
                <span className="kl-step-num">1</span>
                <h3>Create a Family Profile</h3>
                <p>Add blood group, allergies, medical conditions, insurance policy details, and emergency contacts.</p>
              </div>
              <div className="kl-step-card">
                <span className="kl-step-num">2</span>
                <h3>Log Active Medications</h3>
                <p>Record current prescriptions, dosages, and frequency so every family member sees the latest list.</p>
              </div>
              <div className="kl-step-card">
                <span className="kl-step-num">3</span>
                <h3>Share in One Tap</h3>
                <p>Show the Emergency Card on your phone or share the PDF directly with doctors and caregivers.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="kl-pricing-section">
          <div className="kl-container">
            <div className="kl-section-head">
              <h2>Simple, Transparent Family Pricing</h2>
              <p>Start free today. Upgrade only when your family needs unlimited profiles and sharing.</p>
            </div>

            <div className="kl-pricing-grid">
              <div className="kl-price-card">
                <h3>Starter</h3>
                <div className="kl-price-val">Free <span>forever</span></div>
                <p className="kl-price-desc">Essential emergency preparedness for you and your parents.</p>
                <ul>
                  <li><Check size={16} /> Up to 2 family profiles</li>
                  <li><Check size={16} /> Full Emergency Medical Cards</li>
                  <li><Check size={16} /> Medication &amp; allergy tracking</li>
                  <li><Check size={16} /> Instant PDF download &amp; print</li>
                </ul>
                <button type="button" className="kl-btn-outline kl-full" onClick={() => onOpenAuth('signup')}>
                  Start Free on Web
                </button>
              </div>

              <div className="kl-price-card kl-price-featured">
                <div className="kl-popular-badge">MOST POPULAR</div>
                <h3>KinLedger Family</h3>
                <div className="kl-price-val">₹399 <span>/ year</span></div>
                <p className="kl-price-desc">Complete peace of mind for the whole extended family.</p>
                <ul>
                  <li><Check size={16} /> Unlimited family profiles</li>
                  <li><Check size={16} /> Share live profiles with caregivers</li>
                  <li><Check size={16} /> Priority access to upcoming features</li>
                  <li><Check size={16} /> Sync across Android &amp; Web</li>
                </ul>
                <button type="button" className="kl-btn-primary kl-full" onClick={() => onOpenAuth('signup')}>
                  Get Family Plan
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="kl-faq-section">
          <div className="kl-container kl-faq-container">
            <div className="kl-section-head">
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="kl-faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`kl-faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="kl-faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={18} className="kl-faq-chevron" />
                    </button>
                    {isOpen && <p className="kl-faq-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="kl-bottom-cta">
          <div className="kl-container">
            <h2>Be Ready Before an Emergency Strikes.</h2>
            <p>Create your family’s Emergency Medical Card in 2 minutes.</p>
            <div className="kl-bottom-cta-btns">
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="kl-btn-white">
                <Smartphone size={18} />
                <span>Download on Google Play</span>
              </a>
              <button type="button" className="kl-btn-ghost-white" onClick={() => onOpenAuth('login')}>
                <Clock size={18} />
                <span>Sign In to Web App</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="kl-footer">
        <div className="kl-container kl-footer-inner">
          <div className="kl-footer-brand">
            <div className="kl-brand">
              <BlueShield size={24} />
              <span>KinLedger</span>
            </div>
            <p>Family Emergency Medical Cards &amp; Caregiver Sync.</p>
          </div>

          <div className="kl-footer-links">
            <button type="button" onClick={() => onShowPolicy('privacy')}>Privacy Policy</button>
            <button type="button" onClick={() => onShowPolicy('terms')}>Terms of Service</button>
            <button type="button" onClick={onShowHelp}>Help &amp; Contact</button>
            <a href="/delete-account.html">Delete Account</a>
          </div>
        </div>
        <div className="kl-footer-copy">
          © {new Date().getFullYear()} KinLedger. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

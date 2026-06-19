import React from 'react';
import { Link } from 'react-router-dom';
import PublicLayout from '../../layouts/PublicLayout';
import { useAuth } from '../../context/AuthContext';

const features = [
  { icon: '🐾', title: 'Pet Profiles', desc: 'Manage all your pets in one place with detailed profiles.' },
  { icon: '📅', title: 'Easy Scheduling', desc: 'Book grooming, vet visits and more with a few taps.' },
  { icon: '💊', title: 'Health Records', desc: 'Track vaccinations, treatments and medical history.' },
  { icon: '📊', title: 'Dashboard Insights', desc: 'See upcoming appointments and pet activity at a glance.' },
  { icon: '🔔', title: 'Reminders', desc: 'Never miss an appointment with smart reminders.' },
  { icon: '🔒', title: 'Secure & Private', desc: 'Your pet data stays safe with JWT-secured accounts.' },
];

const pets = [
  { emoji: '🐕', name: 'Dogs', desc: 'All breeds welcome' },
  { emoji: '🐱', name: 'Cats', desc: 'Feline friends too' },
  { emoji: '🐦', name: 'Birds', desc: 'Feathered companions' },
  { emoji: '🐹', name: 'Small Pets', desc: 'Rabbits, hamsters & more' },
];

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="position-relative overflow-hidden bg-gradient-hero text-white py-5">
        <div className="position-absolute top-0 bottom-0 start-0 end-0 bg-texture opacity-25" />
        <div className="position-absolute top-10 right-10 text-8xl opacity-10 animate-bounce-soft">🐾</div>
        <div className="position-absolute bottom-10 left-10 text-6xl opacity-10 animate-pulse-soft">🐕</div>
        <div className="position-relative max-w-7xl w-100 mx-auto px-4 py-5 py-sm-5 py-md-5">
          <div className="max-w-2xl animate-fade-in">
            <div className="d-inline-flex align-items-center gap-2 bg-forest-600-60 rounded-pill px-3 py-2 text-sm text-cream-200 mb-4">
              <span className="animate-bounce-soft">🐾</span>
              Trusted by pet lovers everywhere
            </div>
            <h1 className="font-display text-4xl text-white fw-bold leading-tight mb-4">
              Your pets deserve
              <span className="d-block text-cream-300 fst-italic">the very best care.</span>
            </h1>
            <p className="text-forest-200 text-lg mb-4 leading-relaxed">
              PawCare makes managing your beloved pets effortless — from health records to appointment scheduling, everything in one beautiful platform.
            </p>
            <div className="d-flex flex-wrap gap-3">
              {isAuthenticated ? (
                <Link to="/dashboard" className="bg-cream-300 text-forest-900 fw-semibold px-4 py-3 rounded-xl hover:bg-cream-200 transition-all hover-shadow-lg active-scale-95 text-decoration-none">
                  Go to Dashboard →
                </Link>
              ) : (
                <>
                  <Link to="/register" className="bg-cream-300 text-forest-900 fw-semibold px-4 py-3 rounded-xl hover:bg-cream-200 transition-all hover-shadow-lg active-scale-95 text-decoration-none">
                    Get Started Free
                  </Link>
                  <Link to="/login" className="border border-2 border-cream-300-40 text-cream-100 fw-semibold px-4 py-3 rounded-xl hover-border-cream-300 transition-all text-decoration-none">
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pet types */}
      <section className="py-5 bg-white">
        <div className="max-w-7xl w-100 mx-auto px-4">
          <div className="row row-cols-2 row-cols-sm-4 g-3">
            {pets.map((p) => (
              <div key={p.name} className="col">
                <div className="card p-4 text-center hover-shadow-warm-lg hover-translate-y-1 transition-all cursor-pointer">
                  <div className="text-4xl mb-2 animate-bounce-soft">{p.emoji}</div>
                  <h3 className="font-display fw-semibold text-forest-800 fs-5 mb-0">{p.name}</h3>
                  <p className="text-forest-400 text-xs mt-1 mb-0">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5">
        <div className="max-w-7xl w-100 mx-auto px-4">
          <div className="text-center mb-5">
            <h2 className="font-display text-3xl text-forest-800 mb-2">Everything you need for happy pets</h2>
            <p className="text-forest-500 max-w-xl mx-auto mb-0">A complete pet care management solution built with love.</p>
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
            {features.map((f, i) => (
              <div key={f.title} className="col">
                <div
                  className="card p-4 hover-shadow-warm-lg hover-translate-y-1 h-100 transition-all"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-forest-50 rounded-2xl d-flex align-items-center justify-center text-2xl mb-3">
                    {f.icon}
                  </div>
                  <h3 className="font-display text-lg text-forest-800 mb-2">{f.title}</h3>
                  <p className="text-forest-500 text-sm leading-relaxed mb-0">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!isAuthenticated && (
        <section className="py-5 bg-forest-800 text-white text-center">
          <div className="max-w-3xl w-100 mx-auto px-4">
            <div className="text-5xl mb-3 animate-bounce-soft">🐾</div>
            <h2 className="font-display text-3xl mb-3">Ready to give your pet the best?</h2>
            <p className="text-forest-200 mb-4">Join thousands of pet owners who trust PawCare for their furry friends.</p>
            <Link to="/register" className="bg-cream-300 text-forest-900 fw-semibold px-4 py-3 rounded-xl hover:bg-cream-200 transition-all hover-shadow-lg active-scale-95 d-inline-block text-decoration-none">
              Start for Free →
            </Link>
          </div>
        </section>
      )}
    </PublicLayout>
  );
};

export default HomePage;

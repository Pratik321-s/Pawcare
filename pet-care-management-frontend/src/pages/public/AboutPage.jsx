import React from 'react';
import { Link } from 'react-router-dom';
import PublicLayout from '../../layouts/PublicLayout';

const values = [
  { icon: '❤️', title: 'Pet-First Philosophy', desc: 'Every feature is designed with your pet\'s wellbeing in mind.' },
  { icon: '🔒', title: 'Trust & Security', desc: 'Your data is protected with industry-standard encryption.' },
  { icon: '🌱', title: 'Always Improving', desc: 'We continuously evolve based on community feedback.' },
  { icon: '🤝', title: 'Community Driven', desc: 'Built by pet owners, for pet owners.' },
];

const AboutPage = () => {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-gradient-hero text-white py-5 text-center">
        <div className="max-w-4xl w-100 mx-auto px-4">
          <div className="text-5xl mb-3">🐾</div>
          <h1 className="font-display text-4xl sm:text-5xl fw-bold mb-3">About PawCare</h1>
          <p className="text-forest-200 text-lg max-w-2xl mx-auto mb-0">
            We believe every pet deserves the best care possible. PawCare was built to make that easier for every pet owner.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-5">
        <div className="max-w-7xl w-100 mx-auto px-4">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-6">
              <h2 className="font-display text-3xl text-forest-800 mb-4">Our Story</h2>
              <div className="d-flex flex-column gap-3 text-forest-600 leading-relaxed">
                <p className="mb-0">
                  PawCare started from a simple frustration: managing multiple pets, vet appointments, and health records across scattered notebooks and apps was chaos.
                </p>
                <p className="mb-0">
                  We set out to create the all-in-one platform that pet owners always wanted — beautiful, easy to use, and genuinely helpful for keeping their beloved companions healthy and happy.
                </p>
                <p className="mb-0">
                  Today, PawCare helps thousands of pet families stay organized, never miss an appointment, and keep their pets thriving.
                </p>
              </div>
              <Link to="/register" className="btn-primary d-inline-flex align-items-center gap-2 mt-4 text-decoration-none">
                Join PawCare 🐾
              </Link>
            </div>
            <div className="col-12 col-lg-6">
              <div className="row row-cols-2 g-3">
                {[
                  { num: '10K+', label: 'Pets Registered' },
                  { num: '50K+', label: 'Appointments Booked' },
                  { num: '99%', label: 'Happy Owners' },
                  { num: '24/7', label: 'Access' },
                ].map((stat) => (
                  <div key={stat.label} className="col">
                    <div className="card p-4 text-center h-100">
                      <div className="font-display text-3xl text-forest-700 fw-bold mb-1">{stat.num}</div>
                      <div className="text-forest-500 text-sm">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-5 bg-white">
        <div className="max-w-7xl w-100 mx-auto px-4">
          <div className="text-center mb-5">
            <h2 className="font-display text-3xl text-forest-800 mb-0">Our Values</h2>
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
            {values.map((v) => (
              <div key={v.title} className="col">
                <div className="card p-4 text-center hover-shadow-warm h-100 transition-all">
                  <div className="text-3xl mb-3">{v.icon}</div>
                  <h3 className="font-display text-lg text-forest-800 mb-2">{v.title}</h3>
                  <p className="text-forest-500 text-sm mb-0">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default AboutPage;

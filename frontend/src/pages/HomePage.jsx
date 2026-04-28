import React from 'react';
import { Star, ShieldCheck, Heart, Leaf, Award, MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { benefits, testimonials, trustBadges } from '../mock';

const HomePage = () => {
  const navigate = useNavigate();

  const iconMap = {
    'shield-check': ShieldCheck,
    'heart': Heart,
    'leaf': Leaf,
    'award': Award,
    'map-pin': MapPin
  };

  return (
    <div className="pb-8">
      {/* Hero Section */}
      <section className="px-5 py-12 bg-gradient-to-b from-sky-50 to-white">
        <div className="space-y-6">
          <div className="inline-block px-4 py-2 bg-white rounded-full shadow-sm">
            <p className="text-sm font-medium text-sky-600">Clinically Proven Results</p>
          </div>
          <h1
            className="text-4xl font-bold text-slate-900 tracking-tight leading-tight"
            style={{ fontFamily: 'Outfit, sans-serif' }}
            data-testid="hero-title"
          >
            Reduce Fine Lines in Just{' '}
            <span className="text-sky-500">4 Weeks</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Dermatologist-tested formulas backed by clinical science. Experience visible transformation with our advanced anti-aging serums.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="w-full bg-sky-500 text-white py-4 rounded-full font-semibold text-base transition-all duration-300 hover:bg-sky-600 active:scale-95 shadow-lg shadow-sky-500/30"
            data-testid="hero-cta"
          >
            Explore the Science
          </button>
        </div>

        {/* Hero Image */}
        <div className="mt-8 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <img
            src="https://images.pexels.com/photos/6496467/pexels-photo-6496467.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Cosmetic serum texture"
            className="w-full aspect-square object-cover"
          />
        </div>
      </section>

      {/* Trust Bar */}
      <section className="px-5 py-8">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2">
          {trustBadges.map((badge, index) => {
            const Icon = iconMap[badge.icon];
            return (
              <div
                key={index}
                className="flex-shrink-0 snap-start bg-white border border-slate-200 rounded-2xl px-6 py-4 flex flex-col items-center gap-2 min-w-[140px]"
                data-testid={`trust-badge-${index}`}
              >
                <Icon className="w-6 h-6 text-sky-500" />
                <p className="text-xs font-medium text-slate-700 text-center leading-tight">{badge.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Benefits Bento Grid */}
      <section className="px-5 py-8">
        <h2
          className="text-3xl font-bold text-slate-900 mb-2 tracking-tight"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          Clinically Proven Benefits
        </h2>
        <p className="text-base text-slate-600 mb-8">Backed by dermatological research</p>

        <div className="grid gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden"
              data-testid={`benefit-${benefit.id}`}
            >
              <div className="aspect-square bg-slate-50 overflow-hidden">
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {benefit.title}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-5 py-8">
        <h2
          className="text-3xl font-bold text-slate-900 mb-2 tracking-tight"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          Real Results, Real People
        </h2>
        <p className="text-base text-slate-600 mb-8">Verified customer reviews</p>

        <div className="space-y-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6"
              data-testid={`testimonial-${testimonial.id}`}
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < testimonial.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
                  />
                ))}
              </div>
              <p className="text-base text-slate-700 mb-4 leading-relaxed">"{testimonial.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{testimonial.name}, {testimonial.age}</p>
                  <p className="text-xs text-slate-500">{testimonial.location}</p>
                </div>
                {testimonial.verified && (
                  <div className="bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Verified
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-8">
        <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-3 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Ready to Transform Your Skin?
          </h2>
          <p className="text-sky-50 mb-6 leading-relaxed">
            Join thousands of satisfied customers experiencing visible results.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="w-full bg-white text-sky-600 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:bg-sky-50 active:scale-95 flex items-center justify-center gap-2"
            data-testid="final-cta"
          >
            Shop Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
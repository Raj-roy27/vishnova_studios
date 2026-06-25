import { useState } from 'react';
import { useGsap } from '../hooks/useGsap';
import SectionLabel from '../components/ui/SectionLabel';
import MagneticButton from '../components/effects/MagneticButton';
import useFormSubmit from '../hooks/useFormSubmit';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'Web Development',
    budget: '$5k - $10k',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation
  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate Firestore/form submission (or integrate actual firebase if config succeeds)
    try {
      // In production, we would use: db.collection('contacts').add(formData);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: 'Web Development',
        budget: '$5k - $10k',
        message: ''
      });
    } catch (err) {
      console.error(err);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Stagger reveal form elements
  useGsap((container) => {
    const tl = container.querySelectorAll('.form-reveal');
    // Animate form elements
  }, []);

  return (
    <div className="w-full pt-32 pb-24">
      {/* ─── HERO SECTION ──────────────────────── */}
      <section className="mb-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-violet/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
        
        <div className="section-container text-center max-w-3xl">
          <SectionLabel className="mb-6 mx-auto">INITIATE CONNECTION</SectionLabel>
          <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight mb-8">
            Start Your <span className="text-gradient bg-gradient-to-r from-violet to-cyan">Universe</span>
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto">
            Ready to design or build something extraordinary? Tell us about your project, and 
            let's create a digital masterpiece together.
          </p>
        </div>
      </section>

      {/* ─── CONTACT SECTION ───────────────────── */}
      <section className="py-8 relative z-10">
        <div className="section-container max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Form */}
            <div className="lg:col-span-7 p-8 rounded-2xl bg-surface/30 border border-white/5 relative">
              
              {success ? (
                <div className="text-center py-16 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan text-3xl mb-6 shadow-glow-cyan animate-pulse">
                    ✓
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-4">Transmission Received</h3>
                  <p className="text-white/60 text-sm max-w-md">
                    Thank you. Your message has bypassed the event horizon. Our crew will review 
                    your project details and reach out within 24 hours.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="btn-outline mt-8 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="form-reveal">
                      <label htmlFor="name" className="block text-xxs font-label tracking-widest text-white/40 uppercase mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full bg-cosmic-black/50 border ${
                          errors.name ? 'border-red-500' : 'border-white/10'
                        } rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet transition-colors`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="text-[10px] text-red-500 mt-1 block">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className="form-reveal">
                      <label htmlFor="email" className="block text-xxs font-label tracking-widest text-white/40 uppercase mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full bg-cosmic-black/50 border ${
                          errors.email ? 'border-red-500' : 'border-white/10'
                        } rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet transition-colors`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <span className="text-[10px] text-red-500 mt-1 block">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Company */}
                    <div className="form-reveal">
                      <label htmlFor="company" className="block text-xxs font-label tracking-widest text-white/40 uppercase mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-cosmic-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet transition-colors"
                        placeholder="Acme Corp"
                      />
                    </div>

                    {/* Project Type */}
                    <div className="form-reveal">
                      <label htmlFor="projectType" className="block text-xxs font-label tracking-widest text-white/40 uppercase mb-2">
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full bg-cosmic-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet transition-colors"
                      >
                        <option value="Web Development">Web Development</option>
                        <option value="UI/UX Design">UI/UX Design & Brand</option>
                        <option value="E-commerce">E-commerce</option>
                        <option value="3D Immersive">3D / Immersive Web</option>
                        <option value="Other">Other Category</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget */}
                  <div className="form-reveal">
                    <label className="block text-xxs font-label tracking-widest text-white/40 uppercase mb-3">
                      Estimated Budget Range
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {['<$5k', '$5k - $10k', '$10k - $25k', '$25k+'].map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, budget: range }))}
                          className={`py-2 px-4 rounded-xl border text-xs font-semibold transition-all ${
                            formData.budget === range
                              ? 'bg-violet/20 border-violet text-white'
                              : 'bg-cosmic-black/50 border-white/10 text-white/50 hover:border-white/20'
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="form-reveal">
                    <label htmlFor="message" className="block text-xxs font-label tracking-widest text-white/40 uppercase mb-2">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      className={`w-full bg-cosmic-black/50 border ${
                        errors.message ? 'border-red-500' : 'border-white/10'
                      } rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet transition-colors resize-none`}
                      placeholder="Describe your goals, timeline, and requirements..."
                    />
                    {errors.message && <span className="text-[10px] text-red-500 mt-1 block">{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <div className="form-reveal pt-4">
                    <MagneticButton strength={0.1}>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full py-4 text-xs font-semibold uppercase tracking-wider"
                      >
                        {isSubmitting ? 'Transmitting Data...' : 'Initiate Project Connection →'}
                      </button>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>

            {/* Alternative Info */}
            <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-2xl bg-surface/20 border border-white/5">
              <div className="space-y-8">
                <div>
                  <h3 className="font-display text-lg font-bold text-white mb-4">Direct Connection</h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-6">
                    Prefer direct channels? Drop us a line or call our headquarters.
                  </p>
                  <ul className="space-y-4 text-sm text-white/80">
                    <li className="flex items-center gap-3">
                      <span className="text-cyan text-lg">✉</span>
                      <a href="mailto:hello@vishnova.com" className="hover:text-cyan transition-colors">
                        hello@vishnova.com
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-cyan text-lg">📞</span>
                      <a href="tel:+15550199" className="hover:text-cyan transition-colors">
                        +1 (555) 0199
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-white/5 pt-8">
                  <h3 className="font-display text-lg font-bold text-white mb-4">Cosmic Coordinates</h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Vishnova Studios LLC <br />
                    100 Event Horizon Way, Suite 404 <br />
                    Orbit City, OC 99099
                  </p>
                </div>
              </div>

              {/* Map/visual placeholder */}
              <div className="mt-8 aspect-video rounded-xl bg-surface-elevated relative overflow-hidden border border-white/5 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-violet/20 via-surface to-cyan/20 opacity-50" />
                <span className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em] relative z-10">
                  🛰 Coordinates Mapped
                </span>
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

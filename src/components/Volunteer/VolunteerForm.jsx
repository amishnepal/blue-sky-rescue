import { useState, useRef, useEffect, useCallback } from 'react';
import { skillOptions } from '../../data/volunteerData';
import submitApplication from '../../services/submitApplication';

const initial = {
  fullName: '',
  email: '',
  phone: '',
  district: '',
  skill: '',
  message: '',
};

const required = ['fullName', 'email', 'phone', 'district', 'skill'];

const labels = {
  fullName: 'Full Name',
  email: 'Email',
  phone: 'Phone',
  district: 'District',
  skill: 'Skills',
  message: 'Message',
};

function VolunteerForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const formRef = useRef(null);
  const cursorRef = useRef(null);
  const [cursorVisible, setCursorVisible] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!cursorRef.current || !formRef.current) return;
    const rect = formRef.current.getBoundingClientRect();
    cursorRef.current.style.left = `${e.clientX - rect.left}px`;
    cursorRef.current.style.top = `${e.clientY - rect.top}px`;
  }, []);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const enter = () => setCursorVisible(true);
    const leave = () => setCursorVisible(false);
    form.addEventListener('mouseenter', enter);
    form.addEventListener('mouseleave', leave);
    form.addEventListener('mousemove', handleMouseMove);
    return () => {
      form.removeEventListener('mouseenter', enter);
      form.removeEventListener('mouseleave', leave);
      form.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const errs = {};
    for (const field of required) {
      if (!values[field].trim()) {
        errs[field] = `${labels[field]} is required.`;
      }
    }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errs.email = 'Enter a valid email address.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const firstKey = required.find((k) => errs[k]);
      if (firstKey && formRef.current) {
        const el = formRef.current.querySelector(`[name="${firstKey}"]`);
        el?.focus();
      }
      return;
    }

    setSubmitting(true);
    try {
      await submitApplication(values);
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = (name) =>
    `w-full h-12 px-4 font-body text-base max-sm:text-[16px] text-white bg-white/10 border rounded-xl outline-none transition-all duration-200 placeholder:text-white/40 focus:border-orange focus:bg-white/15 focus:ring-2 focus:ring-orange/30 backdrop-blur-sm ${
      errors[name] ? 'border-red-400' : 'border-white/20'
    }`;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="relative overflow-hidden bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-8 max-sm:p-6 shadow-2xl border border-white/15"
    >
      {/* Circular cursor glow */}
      <div
        ref={cursorRef}
        className="pointer-events-none absolute w-64 h-64 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(255,107,26,0.15) 0%, transparent 70%)',
          opacity: cursorVisible ? 1 : 0,
        }}
      />

      {/* Form header */}
      <div className="relative mb-6">
        <h3 className="font-heading text-2xl font-bold text-white mb-2">Apply Now</h3>
        <p className="text-white/60 text-sm font-body">Fill in your details to join our team</p>
      </div>

      <div className="relative grid grid-cols-2 gap-5 max-sm:grid-cols-1">
        {/* Full Name */}
        <div className="group">
          <label htmlFor="vol-fullName" className="block font-body text-sm font-medium text-white/80 mb-2">
            Full Name
          </label>
          <input
            id="vol-fullName"
            type="text"
            name="fullName"
            autoComplete="name"
            placeholder="Enter your full name"
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? 'err-fullName' : undefined}
            className={fieldClass('fullName')}
          />
          {errors.fullName && <p id="err-fullName" className="text-red-400 text-xs mt-1.5" role="alert">{errors.fullName}</p>}
        </div>

        {/* Email */}
        <div className="group">
          <label htmlFor="vol-email" className="block font-body text-sm font-medium text-white/80 mb-2">
            Email
          </label>
          <input
            id="vol-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.org"
            value={values.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'err-email' : undefined}
            className={fieldClass('email')}
          />
          {errors.email && <p id="err-email" className="text-red-400 text-xs mt-1.5" role="alert">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div className="group">
          <label htmlFor="vol-phone" className="block font-body text-sm font-medium text-white/80 mb-2">
            Phone
          </label>
          <input
            id="vol-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+977 98XXXXXXXX"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            className={fieldClass('phone')}
          />
          {errors.phone && <p id="err-phone" className="text-red-400 text-xs mt-1.5" role="alert">{errors.phone}</p>}
        </div>

        {/* District */}
        <div className="group">
          <label htmlFor="vol-district" className="block font-body text-sm font-medium text-white/80 mb-2">
            District
          </label>
          <input
            id="vol-district"
            type="text"
            name="district"
            autoComplete="address-level2"
            placeholder="e.g., Kathmandu, Gorkha"
            value={values.district}
            onChange={handleChange}
            aria-invalid={!!errors.district}
            aria-describedby={errors.district ? 'err-district' : undefined}
            className={fieldClass('district')}
          />
          {errors.district && <p id="err-district" className="text-red-400 text-xs mt-1.5" role="alert">{errors.district}</p>}
        </div>

        {/* Skills — full width */}
        <div className="col-span-2 max-sm:col-span-1 group">
          <label htmlFor="vol-skill" className="block font-body text-sm font-medium text-white/80 mb-2">
            Skills
          </label>
          <select
            id="vol-skill"
            name="skill"
            value={values.skill}
            onChange={handleChange}
            aria-invalid={!!errors.skill}
            aria-describedby={errors.skill ? 'err-skill' : undefined}
            className={`${fieldClass('skill')} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>')] bg-no-repeat bg-[right_12px_center] pr-10 ${!values.skill ? 'text-white/40' : ''}`}
          >
            {skillOptions.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.value === ''} className="bg-[#0B2A4A] text-white">
                {opt.label}
              </option>
            ))}
          </select>
          {errors.skill && <p id="err-skill" className="text-red-400 text-xs mt-1.5" role="alert">{errors.skill}</p>}
        </div>

        {/* Message — full width */}
        <div className="col-span-2 max-sm:col-span-1 group">
          <label htmlFor="vol-message" className="block font-body text-sm font-medium text-white/80 mb-2">
            Message
          </label>
          <textarea
            id="vol-message"
            name="message"
            placeholder="Tell us about your motivation or relevant experience"
            rows="3"
            value={values.message}
            onChange={handleChange}
            className="w-full px-4 py-3 font-body text-base max-sm:text-[16px] text-white bg-white/10 border border-white/20 rounded-xl outline-none transition-all duration-200 placeholder:text-white/40 focus:border-orange focus:bg-white/15 focus:ring-2 focus:ring-orange/30 backdrop-blur-sm resize-y min-h-[94px]"
          />
        </div>

        {/* Submit error */}
        {submitError && (
          <div className="col-span-2 max-sm:col-span-1" role="alert">
            <p className="text-red-400 text-sm font-medium">{submitError}</p>
          </div>
        )}

        {/* Submit button — full width */}
        <div className="col-span-2 max-sm:col-span-1 mt-2">
          <button
            type="submit"
            disabled={submitting}
            className="group/btn relative w-full h-13 rounded-xl bg-gradient-to-r from-orange to-[#FF8C42] font-body text-base font-bold text-navy cursor-pointer transition-all duration-200 hover:shadow-lg hover:shadow-orange/30 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 overflow-hidden"
          >
            <span className="relative z-10">{submitting ? 'Submitting…' : 'Submit Application'}</span>
          </button>
        </div>
      </div>
    </form>
  );
}

export default VolunteerForm;

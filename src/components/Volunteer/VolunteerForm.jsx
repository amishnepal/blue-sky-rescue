import { useState, useRef } from 'react';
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
    `w-full h-11 px-4 font-body text-base max-sm:text-[16px] text-navy bg-white border rounded-lg outline-none transition-colors duration-150 focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] ${
      errors[name] ? 'border-red-500' : 'border-border-light'
    }`;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-xl p-8 max-sm:p-6 shadow-lg"
    >
      <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
        {/* Full Name */}
        <div>
          <label htmlFor="vol-fullName" className="block font-body text-sm font-semibold text-navy mb-1.5">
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
          {errors.fullName && <p id="err-fullName" className="text-red-500 text-xs mt-1" role="alert">{errors.fullName}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="vol-email" className="block font-body text-sm font-semibold text-navy mb-1.5">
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
          {errors.email && <p id="err-email" className="text-red-500 text-xs mt-1" role="alert">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="vol-phone" className="block font-body text-sm font-semibold text-navy mb-1.5">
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
          {errors.phone && <p id="err-phone" className="text-red-500 text-xs mt-1" role="alert">{errors.phone}</p>}
        </div>

        {/* District */}
        <div>
          <label htmlFor="vol-district" className="block font-body text-sm font-semibold text-navy mb-1.5">
            District
          </label>
          <input
            id="vol-district"
            type="text"
            name="district"
            autoComplete="address-level2"
            placeholder="e.g., Kathmandu, Gorkha, Rasuwa"
            value={values.district}
            onChange={handleChange}
            aria-invalid={!!errors.district}
            aria-describedby={errors.district ? 'err-district' : undefined}
            className={fieldClass('district')}
          />
          {errors.district && <p id="err-district" className="text-red-500 text-xs mt-1" role="alert">{errors.district}</p>}
        </div>

        {/* Skills — full width */}
        <div className="col-span-2 max-sm:col-span-1">
          <label htmlFor="vol-skill" className="block font-body text-sm font-semibold text-navy mb-1.5">
            Skills
          </label>
          <select
            id="vol-skill"
            name="skill"
            value={values.skill}
            onChange={handleChange}
            aria-invalid={!!errors.skill}
            aria-describedby={errors.skill ? 'err-skill' : undefined}
            className={`${fieldClass('skill')} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="%23374151" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>')] bg-no-repeat bg-[right_12px_center] pr-10 ${!values.skill ? 'text-gray-400' : ''}`}
          >
            {skillOptions.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.value === ''}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.skill && <p id="err-skill" className="text-red-500 text-xs mt-1" role="alert">{errors.skill}</p>}
        </div>

        {/* Message — full width */}
        <div className="col-span-2 max-sm:col-span-1">
          <label htmlFor="vol-message" className="block font-body text-sm font-semibold text-navy mb-1.5">
            Message
          </label>
          <textarea
            id="vol-message"
            name="message"
            placeholder="Tell us about your motivation or relevant experience"
            rows="3"
            value={values.message}
            onChange={handleChange}
            className="w-full px-4 py-3 font-body text-base max-sm:text-[16px] text-navy bg-white border border-border-light rounded-lg outline-none transition-colors duration-150 focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] resize-y min-h-[94px]"
          />
        </div>

        {/* Submit error */}
        {submitError && (
          <div className="col-span-2 max-sm:col-span-1" role="alert">
            <p className="text-red-500 text-sm font-medium">{submitError}</p>
          </div>
        )}

        {/* Submit button — full width */}
        <div className="col-span-2 max-sm:col-span-1">
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 rounded-lg bg-orange font-body text-base font-semibold text-navy cursor-pointer transition-colors duration-150 hover:bg-orange-dark disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            {submitting ? 'Submitting…' : 'Submit Application'}
          </button>
        </div>
      </div>
    </form>
  );
}

export default VolunteerForm;

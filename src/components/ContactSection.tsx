import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { ChevronRight, Mail, MapPin } from 'lucide-react';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform
} from 'framer-motion';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    position: '',
    phone: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const sectionRef = useRef(null);
  const lastScrollY = useRef(0);
  const yRaw = useRef(0);
  

  const yMotion = useMotionValue(0);

  // Плавная инерция
  const ySmooth = useSpring(yMotion, {
    stiffness: 30,
    damping: 28,
    mass: 1
  });

  // Преобразования
  const rotate = useTransform(ySmooth, [-60, 60], [-3, 3]);
  const opacity = useTransform(ySmooth, [-60, 60], [0.93, 1]);
  const boxShadow = useTransform(ySmooth, [-60, 60], [
    '0px 12px 30px rgba(0, 0, 0, 0.1)',
    '0px 20px 40px rgba(0, 0, 0, 0.18)'
  ]);

  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on('change', (currentY) => {
      const delta = currentY - lastScrollY.current;
      lastScrollY.current = currentY;

      const direction = delta > 0 ? 1 : -1;
      const speed = Math.min(Math.abs(delta), 10);
      const smoothedDelta = (delta + lastScrollY.current * 0.5) / 1.5;


      yRaw.current += -direction * speed * 0.9;
      yRaw.current *= 0.85;

      if (yRaw.current > 40) yRaw.current = 40;
      if (yRaw.current < -40) yRaw.current = -40;

      yMotion.set(yRaw.current);
    });
  }, [scrollY]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = 'Incorrect email';
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.position.trim()) newErrors.position = 'Position is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    axios
      .post('/submit', formData, {
        headers: { 'Content-Type': 'application/json' }
      })
      .then((res) => {
        if (res.status === 200) alert('Thank you!');
        else alert('Something went wrong.');
      })
      .catch(() => alert('Something went wrong.'))
      .finally(() => {
        setFormData({
          name: '',
          email: '',
          company: '',
          position: '',
          phone: ''
        });
      });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="snap-section py-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center bg-slate-950/20"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Инфо-блок */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Contact Us
            </h2>
            <p className="text-xl text-slate-200 mb-8 leading-relaxed">
              See relai in action — schedule a demo and learn how the platform can simplify your processes.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-800 rounded-lg flex items-center justify-center shadow-lg">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold">Email</p>
                  <p className="text-white/60">info@relai.kz</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-800 rounded-lg flex items-center justify-center shadow-lg">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold">Address</p>
                  <p className="text-white/60">
                    Republic of Kazakhstan, Astana, 55/17 Mangilik El Ave., C3.2
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Плавающая форма */}
          <motion.div
            style={{ y: ySmooth, rotate, opacity, boxShadow }}
            className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-8 border border-slate-800 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {['name', 'email', 'company', 'position', 'phone'].map((field, i) => (
                <div key={i}>
                  <label
                    htmlFor={field}
                    className="block text-white font-semibold mb-2 capitalize"
                  >
                    {field} *
                  </label>
                  <input
                    type={
                      field === 'email'
                        ? 'email'
                        : field === 'phone'
                        ? 'tel'
                        : 'text'
                    }
                    id={field}
                    name={field}
                    value={formData[field as keyof typeof formData]}
                    onChange={handleInputChange}
                    placeholder={`Enter your ${field}`}
                    className={`w-full px-4 py-3 border ${
                      errors[field] ? 'border-red-400' : 'border-slate-400'
                    } rounded-lg bg-slate-800 placeholder-slate-500 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300/20 transition-all`}
                  />
                  {errors[field] && (
                    <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
                  )}
                </div>
              ))}

              <button
                type="submit"
                className="group w-full bg-gradient-to-r from-blue-800 to-indigo-900 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-all border border-blue-500/50 hover:border-blue-400/50 shadow-lg hover:shadow-blue-500/25"
                >
                <span>Schedule Demo</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

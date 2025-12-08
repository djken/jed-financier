// components/ui/ContactForm.jsx

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

// Services list - you can move this back to @/lib/data in your actual project
const services = [
  { title: 'Planification financière' },
  { title: 'Assurance vie' },
  { title: 'Assurance invalidité' },
  { title: 'Assurance maladies graves' },
  { title: 'Épargne et investissement' },
  { title: 'Planification de la retraite' }
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Le nom est requis';
    if (!formData.email.trim()) return 'L\'email est requis';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'Email invalide';
    if (!formData.phone.trim()) return 'Le téléphone est requis';
    if (!formData.service) return 'Veuillez sélectionner un service';
    if (!formData.message.trim()) return 'Le message est requis';
    return null;
  };

  const handleSubmit = async () => {
    const validationError = validateForm();
    if (validationError) {
      setStatus('error');
      setErrorMessage(validationError);
      setTimeout(() => {
        setStatus('idle');
        setErrorMessage('');
      }, 4000);
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Une erreur est survenue');
      }

      setStatus('success');
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setStatus('idle');
      }, 5000);

    } catch (error) {
      setStatus('error');
      setErrorMessage(error.message || 'Erreur lors de l\'envoi du message');
      
      // Reset error message after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setErrorMessage('');
      }, 5000);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }} 
      whileInView={{ opacity: 1, x: 0 }}
      className="bg-white rounded-xl shadow-sm border border-blue-100 p-8"
    >
      <h3 className="text-2xl font-bold mb-6 text-blue-800">Demande de consultation gratuite</h3>
      
      {/* Success Message */}
      {status === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start space-x-3"
        >
          <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="text-green-800 font-semibold">Message envoyé avec succès!</p>
            <p className="text-green-700 text-sm">Nous vous contacterons sous 24h.</p>
          </div>
        </motion.div>
      )}

      {/* Error Message */}
      {status === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3"
        >
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="text-red-800 font-semibold">Erreur d'envoi</p>
            <p className="text-red-700 text-sm">{errorMessage}</p>
          </div>
        </motion.div>
      )}
      
      <div className="space-y-6">
        <input 
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Nom complet" 
          disabled={status === 'loading'}
          className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-base disabled:bg-gray-100 disabled:cursor-not-allowed" 
        />
        
        <div className="grid sm:grid-cols-2 gap-6">
          <input 
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email" 
            disabled={status === 'loading'}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-base disabled:bg-gray-100 disabled:cursor-not-allowed" 
          />
          <input 
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Téléphone" 
            disabled={status === 'loading'}
            className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-base disabled:bg-gray-100 disabled:cursor-not-allowed" 
          />
        </div>
        
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          disabled={status === 'loading'}
          className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-base disabled:bg-gray-100 disabled:cursor-not-allowed"
        >
          <option value="">Service souhaité</option>
          {services.map(s => (
            <option key={s.title} value={s.title}>{s.title}</option>
          ))}
        </select>
        
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5} 
          placeholder="Votre message..." 
          disabled={status === 'loading'}
          className="w-full px-4 py-3 rounded-lg border border-blue-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-base resize-none disabled:bg-gray-100 disabled:cursor-not-allowed"
        ></textarea>
        
        <motion.button 
          whileHover={status !== 'loading' ? { scale: 1.01 } : {}} 
          whileTap={status !== 'loading' ? { scale: 0.99 } : {}} 
          onClick={handleSubmit}
          disabled={status === 'loading'}
          className="w-full bg-gradient-to-r from-blue-600 to-orange-500 text-white py-4 rounded-lg font-semibold text-lg shadow-sm hover:shadow-md transition-shadow disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>Envoi en cours...</span>
            </>
          ) : (
            <span>Envoyer ma demande</span>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
'use client'

import { useState } from 'react'
import { Send, CheckCircle2, Phone, Loader2 } from 'lucide-react'

type FormData = {
  name: string
  phone: string
  email: string
  serviceType: string
  message: string
  urgency: string
}

const serviceOptions = [
  'Emergency Plumbing',
  'Boiler Repair / Service',
  'Bathroom Fitting',
  'Central Heating',
  'Leak Detection',
  'Radiators',
  'General Enquiry',
  'Other',
]

const urgencyOptions = [
  { value: 'emergency', label: 'Emergency — ASAP', className: 'border-red-200 bg-red-50 text-red-700' },
  { value: 'urgent', label: 'Urgent — within 24 hrs', className: 'border-orange-200 bg-orange-50 text-orange-700' },
  { value: 'soon', label: 'Soon — within a week', className: 'border-yellow-200 bg-yellow-50 text-yellow-700' },
  { value: 'flexible', label: 'Flexible — no rush', className: 'border-green-200 bg-green-50 text-green-700' },
]

const initialState: FormData = {
  name: '',
  phone: '',
  email: '',
  serviceType: '',
  message: '',
  urgency: '',
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialState)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = () => {
    const newErrors: Partial<FormData> = {}
    if (!form.name.trim()) newErrors.name = 'Please enter your name'
    if (!form.phone.trim() && !form.email.trim()) newErrors.phone = 'Please enter a phone number or email'
    if (!form.message.trim()) newErrors.message = 'Please describe what you need'
    return newErrors
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleUrgency = (value: string) => {
    setForm((prev) => ({ ...prev, urgency: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setLoading(true)
    // Simulate network delay — wire up to your preferred form endpoint
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-2xl font-extrabold text-navy-900 mb-3">Message sent!</h3>
        <p className="text-navy-500 mb-6 max-w-sm">
          Thanks for getting in touch. We&apos;ll be back to you shortly. For urgent jobs, please call us directly.
        </p>
        <a
          href="tel:07700000000"
          className="btn-primary"
        >
          <Phone className="w-4 h-4" />
          Call 07700 000000
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-navy-800 mb-1.5">
          Your Name <span className="text-orange-500">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="John Smith"
          value={form.name}
          onChange={handleChange}
          className={`input-field ${errors.name ? 'border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100' : ''}`}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">{errors.name}</p>}
      </div>

      {/* Phone + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy-800 mb-1.5">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="07700 000000"
            value={form.phone}
            onChange={handleChange}
            className={`input-field ${errors.phone ? 'border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100' : ''}`}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1.5">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-navy-800 mb-1.5">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="john@example.com"
            value={form.email}
            onChange={handleChange}
            className="input-field"
          />
        </div>
      </div>

      {/* Service type */}
      <div>
        <label htmlFor="serviceType" className="block text-sm font-semibold text-navy-800 mb-1.5">
          Type of Work
        </label>
        <select
          id="serviceType"
          name="serviceType"
          value={form.serviceType}
          onChange={handleChange}
          className="input-field"
        >
          <option value="">Select a service...</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Urgency */}
      <div>
        <label className="block text-sm font-semibold text-navy-800 mb-2">
          How urgent is this?
        </label>
        <div className="grid grid-cols-2 gap-2">
          {urgencyOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleUrgency(opt.value)}
              className={`px-3 py-2.5 rounded-xl border-2 text-xs font-semibold text-left transition-all duration-150 ${
                form.urgency === opt.value
                  ? opt.className + ' ring-2 ring-offset-1 ring-current'
                  : 'border-gray-200 bg-white text-navy-600 hover:border-gray-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy-800 mb-1.5">
          Tell us about the job <span className="text-orange-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Briefly describe the issue or what work you need done..."
          value={form.message}
          onChange={handleChange}
          className={`input-field resize-none ${errors.message ? 'border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100' : ''}`}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1.5">{errors.message}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-4 rounded-xl text-base disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Send Message
          </>
        )}
      </button>

      <p className="text-center text-navy-400 text-xs">
        For urgent jobs, it&apos;s always quicker to call us on{' '}
        <a href="tel:07700000000" className="text-orange-500 font-semibold hover:text-orange-600">
          07700 000000
        </a>
      </p>
    </form>
  )
}

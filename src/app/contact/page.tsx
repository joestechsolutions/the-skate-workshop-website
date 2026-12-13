'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Loader2, Mail, User, FileText, MessageSquare, Tag, Briefcase, Wrench } from 'lucide-react'
import confetti from 'canvas-confetti'
import { CONFETTI_COLORS } from '@/lib/brand'
import { BotCheckField, useBotCheck } from '@/components/BotCheckField'
import { FIELD_LIMITS as MAX } from '@/lib/form-limits'

// Validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(MAX.name, 'Name must be at most 100 characters'),
  email: z.string().max(MAX.email, 'Email must be at most 254 characters').email('Please enter a valid email address'),
  inquiryType: z.enum(['general', 'coaching', 'team', 'support', 'press', 'partnership']),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(MAX.subject, 'Subject must be at most 200 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(MAX.message, 'Message must be at most 5000 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const { honeypot, stamp } = useBotCheck()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: {
      inquiryType: 'general',
    },
  })

  // Trigger confetti animation
  const fireConfetti = () => {
    const count = 100
    const defaults = {
      origin: { y: 0.7 },
      colors: CONFETTI_COLORS,
    }

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      })
    }

    fire(0.25, { spread: 26, startVelocity: 55 })
    fire(0.2, { spread: 60 })
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
    fire(0.1, { spread: 120, startVelocity: 45 })
  }

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(stamp(data)),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to send message')
      }

      // Success!
      setIsSuccess(true)
      fireConfetti()
      reset()
    } catch (error) {
      setErrorMessage((error instanceof Error && error.message) || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-background-grouped to-background">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-xl mb-6">Get in Touch</h1>
            <p className="text-2xl text-ink-muted">
              Have questions? We're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            <div className="bg-surface/50 border border-white/10 rounded-xl p-8 text-center group hover:border-brand-primary/50 transition-all">
              <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 text-brand-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
              <p className="text-ink-muted mb-4">General inquiries</p>
              <a href="mailto:contact@theskateworkshop.app" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">
                contact@theskateworkshop.app
              </a>
            </div>

            <div className="bg-surface/50 border border-white/10 rounded-xl p-8 text-center group hover:border-brand-primary/50 transition-all">
              <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Briefcase className="w-6 h-6 text-brand-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Team Inquiries</h3>
              <p className="text-ink-muted mb-4">Federations & teams</p>
              <a href="mailto:teams@theskateworkshop.app" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">
                teams@theskateworkshop.app
              </a>
            </div>

            <div className="bg-surface/50 border border-white/10 rounded-xl p-8 text-center group hover:border-brand-primary/50 transition-all">
              <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Wrench className="w-6 h-6 text-brand-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Support</h3>
              <p className="text-ink-muted mb-4">Technical help</p>
              <a href="mailto:support@theskateworkshop.app" className="text-white underline decoration-brand-primary underline-offset-2 hover:decoration-brand-red-light">
                support@theskateworkshop.app
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Send Us a Message</h2>
            <p className="text-ink-muted mb-8 text-center">Fill out the form below and we'll get back to you within 24 hours</p>

            <AnimatePresence mode="wait">
              {isSuccess ? (
                // Success State
                <motion.div
                  key="success"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-gradient-to-br from-brand-primary to-brand-primary/80 rounded-2xl p-8 md:p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <Check className="w-12 h-12 text-brand-primary" />
                  </motion.div>
                  <h3 className="text-3xl font-heading text-white mb-4">
                    Message Sent! 🎉
                  </h3>
                  <p className="text-white/90 text-lg mb-6">
                    Thank you for contacting us. We'll get back to you within 24 hours.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSuccess(false)}
                    className="bg-white text-brand-primary font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              ) : (
                // Form State
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="bg-gradient-to-br from-surface/80 to-surface/60 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-line"
                >
                  <BotCheckField inputRef={honeypot} />
                  <div className="space-y-6">
                    {/* Name and Email - Two Column Grid */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                          Name *
                        </label>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted">
                            <User className="w-5 h-5" />
                          </div>
                          <input
                            {...register('name')}
                            id="name"
                            type="text"
                            autoComplete="name"
                            aria-invalid={!!errors.name}
                            aria-describedby={errors.name ? 'name-error' : undefined}
                            placeholder="Your name"
                            className={`w-full pl-12 pr-4 py-4 bg-black/40 border rounded-lg text-white placeholder-ink-muted
                              transition-all duration-200 focus:outline-none focus:ring-2
                              ${errors.name
                                ? 'border-error focus:ring-error/50'
                                : 'border-white/10 focus:ring-brand-primary focus:border-brand-primary'
                              }`}
                          />
                        </div>
                        <AnimatePresence>
                          {errors.name && (
                            <motion.p
                              id="name-error"
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="text-error text-sm mt-2"
                            >
                              {errors.name.message}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                          Email *
                        </label>
                        <div className="relative">
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted">
                            <Mail className="w-5 h-5" />
                          </div>
                          <input
                            {...register('email')}
                            id="email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            aria-invalid={!!errors.email}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            placeholder="your@email.com"
                            className={`w-full pl-12 pr-4 py-4 bg-black/40 border rounded-lg text-white placeholder-ink-muted
                              transition-all duration-200 focus:outline-none focus:ring-2
                              ${errors.email
                                ? 'border-error focus:ring-error/50'
                                : 'border-white/10 focus:ring-brand-primary focus:border-brand-primary'
                              }`}
                          />
                        </div>
                        <AnimatePresence>
                          {errors.email && (
                            <motion.p
                              id="email-error"
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="text-error text-sm mt-2"
                            >
                              {errors.email.message}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Inquiry Type */}
                    <div>
                      <label htmlFor="inquiryType" className="block text-sm font-medium text-gray-300 mb-2">
                        Inquiry Type *
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted">
                          <Tag className="w-5 h-5" />
                        </div>
                        <select
                          {...register('inquiryType')}
                          id="inquiryType"
                          aria-invalid={!!errors.inquiryType}
                          aria-describedby={errors.inquiryType ? 'inquiryType-error' : undefined}
                          className={`w-full pl-12 pr-4 py-4 bg-black/40 border rounded-lg text-white
                            transition-all duration-200 focus:outline-none focus:ring-2
                            ${errors.inquiryType
                              ? 'border-error focus:ring-error/50'
                              : 'border-white/10 focus:ring-brand-primary focus:border-brand-primary'
                            }`}
                        >
                          <option value="general">General Question</option>
                          <option value="coaching">Coaching Session Booking</option>
                          <option value="team">Team/Federation Package</option>
                          <option value="support">Technical Support</option>
                          <option value="press">Press & Media</option>
                          <option value="partnership">Partnership Opportunity</option>
                        </select>
                      </div>
                      <AnimatePresence>
                        {errors.inquiryType && (
                          <motion.p
                            id="inquiryType-error"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-error text-sm mt-2"
                          >
                            {errors.inquiryType.message}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                        Subject *
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted">
                          <FileText className="w-5 h-5" />
                        </div>
                        <input
                          {...register('subject')}
                          id="subject"
                          type="text"
                          autoComplete="off"
                          aria-invalid={!!errors.subject}
                          aria-describedby={errors.subject ? 'subject-error' : undefined}
                          placeholder="Brief subject of your message"
                          className={`w-full pl-12 pr-4 py-4 bg-black/40 border rounded-lg text-white placeholder-ink-muted
                            transition-all duration-200 focus:outline-none focus:ring-2
                            ${errors.subject
                              ? 'border-error focus:ring-error/50'
                              : 'border-white/10 focus:ring-brand-primary focus:border-brand-primary'
                            }`}
                        />
                      </div>
                      <AnimatePresence>
                        {errors.subject && (
                          <motion.p
                            id="subject-error"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-error text-sm mt-2"
                          >
                            {errors.subject.message}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                        Message *
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-4 text-ink-muted">
                          <MessageSquare className="w-5 h-5" />
                        </div>
                        <textarea
                          {...register('message')}
                          id="message"
                          rows={6}
                          aria-invalid={!!errors.message}
                          aria-describedby={errors.message ? 'message-error' : undefined}
                          placeholder="Tell us how we can help you..."
                          className={`w-full pl-12 pr-4 py-4 bg-black/40 border rounded-lg text-white placeholder-ink-muted
                            transition-all duration-200 focus:outline-none focus:ring-2 resize-none
                            ${errors.message
                              ? 'border-error focus:ring-error/50'
                              : 'border-white/10 focus:ring-brand-primary focus:border-brand-primary'
                            }`}
                        />
                      </div>
                      <AnimatePresence>
                        {errors.message && (
                          <motion.p
                            id="message-error"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-error text-sm mt-2"
                          >
                            {errors.message.message}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Error Message */}
                    <AnimatePresence>
                      {errorMessage && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          role="alert"
                          className="bg-error/10 border border-error/30 rounded-lg p-4 text-error text-sm"
                        >
                          {errorMessage}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                      className={`w-full font-semibold px-8 py-4 rounded-lg transition-all duration-200
                        flex items-center justify-center gap-2
                        ${isSubmitting
                          ? 'bg-surface-raised text-ink-muted cursor-not-allowed'
                          : 'bg-brand-primary hover:bg-brand-primary/90 text-white shadow-lg hover:shadow-glow'
                        }`}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        'Send Message'
                      )}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-surface/30">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-md text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              <div className="bg-surface/50 border border-line rounded-xl p-6">
                <h3 className="font-bold text-white mb-2">How quickly will I hear back?</h3>
                <p className="text-ink-muted">
                  We respond to all inquiries within 24 hours during business days. For urgent support issues, please email support@theskateworkshop.app directly.
                </p>
              </div>

              <div className="bg-surface/50 border border-line rounded-xl p-6">
                <h3 className="font-bold text-white mb-2">Can I schedule a demo?</h3>
                <p className="text-ink-muted">
                  Yes! Teams and federations interested in custom packages can request a personalized demo. Select "Team/Federation Package" as your inquiry type.
                </p>
              </div>

              <div className="bg-surface/50 border border-line rounded-xl p-6">
                <h3 className="font-bold text-white mb-2">Do you offer phone support?</h3>
                <p className="text-ink-muted">
                  Currently, we provide support via email and in-app chat.
                </p>
              </div>

              <div className="bg-surface/50 border border-line rounded-xl p-6">
                <h3 className="font-bold text-white mb-2">How do I report a bug?</h3>
                <p className="text-ink-muted">
                  Please email support@theskateworkshop.app with details about the issue, including your device type, OS version, and steps to reproduce the problem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

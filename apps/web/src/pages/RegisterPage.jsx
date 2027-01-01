import React, { useState, useRef } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, ArrowRight, Check, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FormField from '@/components/FormField.jsx';
import Reveal from '@/components/Reveal.jsx';
import KineticHeadline from '@/components/KineticHeadline.jsx';
import ThreeYs from '@/components/ThreeYs.jsx';
import { site } from '@/data/site';
import { EASE } from '@/lib/motion';

const formSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  location: z.enum(['Greater Kailash 1', 'Greater Kailash 2', 'Defence Colony', 'Lajpat Nagar 3']),
  goals: z.array(z.string()).min(1, 'Please select at least one goal'),
  musicStyle: z.string().optional(),
  timings: z.array(z.string()).optional(),
  sessionFormat: z.string(),
  _gotcha: z.string().optional(), // Honeypot for Formspree
});

/**
 * Two short steps instead of one long form.
 */
const steps = [
  { id: 'contact', title: 'Contact & Location', fields: ['fullName', 'phone', 'email', 'location'] },
  { id: 'goals', title: 'Goals & Preferences', fields: [] },
];

function RegisterPage() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = useForm({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      location: 'Greater Kailash 1',
      goals: ['Personal Skill & Style Refinement'],
      musicStyle: '',
      timings: [],
      sessionFormat: 'At-Home Private Session (Your Space)',
      _gotcha: '',
    },
  });

  const values = watch();

  /** Only advance once this step's own fields pass — never the whole form. */
  const next = async () => {
    const valid = await trigger(steps[step].fields);
    if (!valid) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const back = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      if (!site.registrationEndpoint) throw new Error('offline');

      const payload = {
        ...data,
        'cf-turnstile-response': turnstileToken,
      };

      const response = await fetch(site.registrationEndpoint, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || 'Something went wrong on our end.');
      }

      setDone(true);
      toast.success('Registration submitted successfully');
    } catch (error) {
      turnstileRef.current?.reset();
      setTurnstileToken('');
      toast.error(
        error.message === 'offline'
          ? `Registrations are closed right now — please email ${site.contact.email}.`
          : `${error.message} You can also email ${site.contact.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Steps slide in from the direction of travel, so going back feels like
  // going back rather than like another new screen.
  const slide = {
    enter: (dir) => (reduced ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => (reduced ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -40 : 40 }),
  };

  return (
    <>
      <Helmet>
        <title>Private Dance Coaching in South Delhi | The Dance Director</title>
        <meta
          name="description"
          content="Enquire about private dance coaching and movement direction with Aman Adhikari in South Delhi-NCR."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="section-spacing">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <KineticHeadline
                  text="Private Coaching *Registration*"
                  className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black leading-tight whitespace-nowrap"
                />
                <p className="mt-3 text-muted-foreground text-sm tracking-wide uppercase font-semibold">
                  Bespoke Movement Directing • South Delhi-NCR
                </p>
              </div>

              <Reveal>
                <div className="relative bg-card rounded-2xl border border-border shadow-lg overflow-hidden">
                  {/* Progress rail across the top of the card. */}
                  <div className="h-1 bg-border/60">
                    <motion.div
                      className="h-full bg-primary"
                      animate={{
                        width: done
                          ? '100%'
                          : `${((step + 1) / steps.length) * 100}%`,
                      }}
                      transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
                    />
                  </div>

                  <div className="p-7 sm:p-10">
                    <AnimatePresence mode="wait" custom={direction}>
                      {done ? (
                        <motion.div
                          key="done"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.6, ease: EASE }}
                          className="text-center py-6"
                        >
                          <motion.div
                            initial={reduced ? false : { scale: 0, rotate: -25 }}
                            animate={reduced ? false : { scale: 1, rotate: 0 }}
                            transition={{ delay: 0.15, duration: 0.7, ease: [0.3, 1.6, 0.4, 1] }}
                            className="w-20 h-20 mx-auto rounded-full bg-primary flex items-center justify-center"
                          >
                            <PartyPopper className="h-9 w-9 text-black" />
                          </motion.div>

                          <h2 className="mt-7 text-3xl font-black">
                             You&rsquo;re in, {values.fullName?.split(' ')[0] || 'dancer'}.
                           </h2>
                          <p className="mt-4 text-muted-foreground mx-auto">
                            We&rsquo;ve got your registration. Aman Adhikari and team will review your vision and reach out to you shortly at{' '}
                            <span className="text-foreground font-medium">{values.email}</span>.
                          </p>

                          <Link to="/work-of-art" className="inline-block mt-8">
                            <Button
                              variant="outline"
                              size="lg"
                              className="group border-2 border-border hover:border-primary bg-transparent px-7 py-6 font-bold tracking-wide transition-all duration-300"
                            >
                              WATCH SOME WORK MEANWHILE
                              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Button>
                          </Link>
                        </motion.div>
                      ) : (
                        <motion.div
                          key={step}
                          custom={direction}
                          variants={slide}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: reduced ? 0.15 : 0.4, ease: EASE }}
                        >
                          <div className="flex items-baseline justify-between mb-7">
                            <h2 className="text-2xl font-bold">{steps[step].title}</h2>
                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                              {step + 1} / {steps.length}
                            </span>
                          </div>

                          <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-6"
                            // Enter on an intermediate step should advance,
                            // not submit a form that isn't finished.
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && step < steps.length - 1) {
                                e.preventDefault();
                                next();
                              }
                            }}
                          >
                            {/* Honeypot. Off-screen positioning so bots that detect display:none still fill it, while humans never see it. */}
                            <input
                              type="text"
                              tabIndex={-1}
                              autoComplete="off"
                              aria-hidden="true"
                              style={{
                                position: 'absolute',
                                left: '-9999px',
                                top: 0,
                                width: '1px',
                                height: '1px',
                                opacity: 0,
                                pointerEvents: 'none',
                              }}
                              {...register('_gotcha')}
                            />
                            {step === 0 && (
                              <>
                                <FormField
                                  label="Full Name"
                                  required
                                  placeholder="e.g., Ananya Sharma"
                                  error={errors.fullName?.message}
                                  {...register('fullName')}
                                />
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                  <FormField
                                    label="Phone / WhatsApp"
                                    type="tel"
                                    required
                                    placeholder="+91 98765 43210"
                                    error={errors.phone?.message}
                                    {...register('phone')}
                                  />
                                  <FormField
                                    label="Email Address"
                                    type="email"
                                    required
                                    placeholder="ananya@example.com"
                                    error={errors.email?.message}
                                    {...register('email')}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm font-semibold">
                                    Preferred South Delhi Location <span className="text-destructive">*</span>
                                  </label>
                                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {[
                                      { value: 'Greater Kailash 1', label: 'GK 1' },
                                      { value: 'Greater Kailash 2', label: 'GK 2' },
                                      { value: 'Defence Colony', label: 'Defence Col.' },
                                      { value: 'Lajpat Nagar 3', label: 'Lajpat Nagar 3' },
                                    ].map((loc) => (
                                      <button
                                        key={loc.value}
                                        type="button"
                                        onClick={() => setValue('location', loc.value)}
                                        className={`px-4 py-3 rounded-xl border text-center text-sm transition-all duration-300 font-semibold ${
                                          values.location === loc.value
                                            ? 'border-primary bg-primary/5 text-primary'
                                            : 'border-border bg-card/65 text-muted-foreground hover:border-muted-foreground/60'
                                        }`}
                                      >
                                        {loc.label}
                                      </button>
                                    ))}
                                  </div>
                                  {errors.location && (
                                    <p className="text-xs text-destructive">
                                      {errors.location.message}
                                    </p>
                                  )}
                                </div>
                              </>
                            )}

                            {step === 1 && (
                              <>
                                <div className="space-y-2">
                                  <label className="text-sm font-semibold">
                                    Personal Goals (Select all that apply) <span className="text-destructive">*</span>
                                  </label>
                                  <div className="grid grid-cols-1 gap-2.5">
                                    {[
                                      'Personal Skill & Style Refinement',
                                      'Fitness, Movement & Confidence',
                                      'Camera-Ready Reel & Social Content Directing',
                                      'Event Performance',
                                      'Artist Identity & Stage Presence',
                                    ].map((goal) => {
                                      const isChecked = values.goals?.includes(goal);
                                      return (
                                        <button
                                          key={goal}
                                          type="button"
                                          onClick={() => {
                                            const current = values.goals || [];
                                            const next = current.includes(goal)
                                              ? current.filter((g) => g !== goal)
                                              : [...current, goal];
                                            setValue('goals', next);
                                          }}
                                          className={`px-4 py-3 rounded-xl border text-left text-sm transition-all duration-300 font-semibold ${
                                            isChecked
                                              ? 'border-primary bg-primary/5 text-primary'
                                              : 'border-border bg-card/65 text-muted-foreground hover:border-muted-foreground/60'
                                          }`}
                                        >
                                          ✦ {goal}
                                        </button>
                                      );
                                    })}
                                  </div>
                                  {errors.goals && (
                                    <p className="text-xs text-destructive">
                                      {errors.goals.message}
                                    </p>
                                  )}
                                </div>

                                <FormField
                                  label="Preferred Style / Music Vision (The 3 Y's)"
                                  placeholder="e.g., Commercial, Contemporary, Urban, Bollywood Fusion"
                                  error={errors.musicStyle?.message}
                                  {...register('musicStyle')}
                                />

                                <div className="space-y-2">
                                  <label className="text-sm font-semibold">
                                    Preferred Days & Time Slots (Select all that apply)
                                  </label>
                                  <div className="grid grid-cols-3 gap-3">
                                    {[
                                      { value: 'Weekday Mornings', label: 'Weekday AM' },
                                      { value: 'Weekday Evenings', label: 'Weekday PM' },
                                      { value: 'Weekends', label: 'Weekends' },
                                    ].map((time) => {
                                      const isChecked = values.timings?.includes(time.value);
                                      return (
                                        <button
                                          key={time.value}
                                          type="button"
                                          onClick={() => {
                                            const current = values.timings || [];
                                            const next = current.includes(time.value)
                                              ? current.filter((t) => t !== time.value)
                                              : [...current, time.value];
                                            setValue('timings', next);
                                          }}
                                          className={`px-4 py-3 rounded-xl border text-center text-sm transition-all duration-300 font-semibold ${
                                            isChecked
                                              ? 'border-primary bg-primary/5 text-primary'
                                              : 'border-border bg-card/65 text-muted-foreground hover:border-muted-foreground/60'
                                          }`}
                                        >
                                          {time.label}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-semibold">Session Format</label>
                                  <div className="bg-input border border-primary text-primary px-4 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2">
                                    🏠 At-Home Private Session (Your Space)
                                  </div>
                                </div>

                                <div className="flex justify-center my-4">
                                  <Turnstile
                                    ref={turnstileRef}
                                    siteKey={site.turnstileSiteKey}
                                    options={{
                                      theme: 'dark',
                                      action: 'register',
                                    }}
                                    onSuccess={(token) => setTurnstileToken(token)}
                                    onExpire={() => setTurnstileToken('')}
                                    onError={() => {
                                      setTurnstileToken('');
                                      toast.error('Bot verification could not be loaded. Please refresh.');
                                    }}
                                  />
                                </div>
                              </>
                            )}

                            <div className="flex items-center gap-3 pt-2">
                              {step > 0 && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="lg"
                                  onClick={back}
                                  className="group px-5 py-6 font-bold tracking-wide"
                                >
                                  <ArrowLeft className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                                  BACK
                                </Button>
                              )}

                              {step < steps.length - 1 ? (
                                <Button
                                  type="button"
                                  size="lg"
                                  onClick={next}
                                  className="group flex-1 bg-primary text-black hover:bg-primary/90 py-6 font-bold tracking-wide active:scale-[0.99] transition-all duration-300"
                                >
                                  CONTINUE
                                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </Button>
                              ) : (
                                <Button
                                  type="submit"
                                  size="lg"
                                  disabled={isSubmitting || !turnstileToken}
                                  className="group flex-1 bg-primary text-black hover:bg-primary/90 py-6 font-bold tracking-wide active:scale-[0.99] transition-all duration-300 disabled:opacity-60"
                                >
                                  {isSubmitting ? 'SUBMITTING…' : 'SUBMIT REGISTRATION'}
                                  {!isSubmitting && <Check className="ml-2 h-4 w-4" />}
                                </Button>
                              )}
                            </div>
                          </form>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 text-center text-xs text-muted-foreground">
                  Questions? Email{' '}
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-primary hover:underline"
                  >
                    {site.contact.email}
                  </a>
                </p>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------------------------
              The same three promises the home page makes, repeated under the
              form. This is where the last hesitation lives — the form asks for
              a phone number, and this answers what happens after.
              --------------------------------------------------------------- */}
          <section className="section-spacing bg-card/40 border-t border-border/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ThreeYs />
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default RegisterPage;

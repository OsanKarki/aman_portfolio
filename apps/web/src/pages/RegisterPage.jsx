import React, { useState } from 'react';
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
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  countryCode: z.string().min(1, 'Please select a country code'),
  location: z.string().min(1, 'Please select your location'),
  updatesConsent: z.boolean(),
  // Honeypot. Declared because the zod resolver strips keys it does not know
  // about, which would quietly drop it before it ever reached the server.
  website: z.string().optional(),
});

/**
 * Three short steps instead of one long form.
 *
 * The fields are identical to the original single-page version — they're just
 * released a few at a time. A form that shows three inputs reads as quick;
 * the same nine inputs stacked read as a chore, and people leave.
 */
const steps = [
  { id: 'you', title: 'Who are you?', fields: ['firstName', 'lastName', 'email'] },
  { id: 'reach', title: 'How do we reach you?', fields: ['phone', 'countryCode', 'location'] },
  { id: 'confirm', title: 'Ready to move?', fields: [] },
];

/* Classes run in Delhi and nowhere else for now, so the form offers exactly
   that and an Indian dialling code — a menu of cities he doesn't teach in
   invites registrations he has to turn down. Both stay as selects rather than
   fixed labels so adding a second city later is a one-line change. */
const locations = ['Delhi'];
const countryCodes = [{ value: '+91', label: '+91 (IN)' }];

function RegisterPage() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      // Both fields have a single option, so they start filled rather than
      // making someone open a menu to pick the only thing in it.
      countryCode: '+91',
      location: 'delhi',
      updatesConsent: false,
      website: '',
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

      const response = await fetch(site.registrationEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      // A misconfigured host answers a missing .php with the SPA's index.html
      // — a 200 full of HTML. Parsing the body is what tells a real success
      // apart from that, so the success screen can't be shown for a
      // registration that went nowhere.
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || 'Something went wrong on our end.');
      }

      setDone(true);
      toast.success('Registration submitted successfully');
    } catch (error) {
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
        <title>Register - Dance Extravaganza by The Dance Director</title>
        <meta
          name="description"
          content="Register for our Dance Extravaganza workshop. Early bird offer - first 5 registrations get 25% off."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <div className="bg-primary text-black py-3 text-center text-sm font-bold tracking-wide">
            Early Bird Offer — first 5 registrations get 25% off
          </div>

          <section className="section-spacing">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <KineticHeadline
                  text="Dance *Extravaganza*"
                  className="text-4xl sm:text-5xl font-black leading-tight"
                />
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
                            You&rsquo;re in, {values.firstName || 'dancer'}.
                          </h2>
                          <p className="mt-4 text-muted-foreground mx-auto">
                            We&rsquo;ve got your registration. Look out for an email at{' '}
                            <span className="text-foreground font-medium">{values.email}</span>{' '}
                            with dates and studio details.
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
                            {/* Honeypot. Hidden from sight, from screen readers
                                and from autofill, so only a bot filling every
                                field it finds will put anything in it — which
                                is what the server checks. Cheaper and less
                                hostile than a CAPTCHA. */}
                            <input
                              type="text"
                              tabIndex={-1}
                              autoComplete="off"
                              aria-hidden="true"
                              className="hidden"
                              {...register('website')}
                            />
                            {step === 0 && (
                              <>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                  <FormField
                                    label="First Name"
                                    required
                                    error={errors.firstName?.message}
                                    {...register('firstName')}
                                  />
                                  <FormField
                                    label="Last Name"
                                    required
                                    error={errors.lastName?.message}
                                    {...register('lastName')}
                                  />
                                </div>
                                <FormField
                                  label="Email Address"
                                  type="email"
                                  required
                                  error={errors.email?.message}
                                  {...register('email')}
                                />
                              </>
                            )}

                            {step === 1 && (
                              <>
                                <div className="space-y-2">
                                  <label className="text-sm font-medium">
                                    Phone Number
                                    <span className="text-destructive ml-1">*</span>
                                  </label>
                                  <div className="grid grid-cols-3 gap-4">
                                    <Select
                                      onValueChange={(value) => setValue('countryCode', value)}
                                      defaultValue={values.countryCode}
                                    >
                                      <SelectTrigger className="bg-input text-foreground">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {countryCodes.map((c) => (
                                          <SelectItem key={c.value} value={c.value}>
                                            {c.label}
                                          </SelectItem>
                                        ))}
                                      </SelectContent>
                                    </Select>
                                    <div className="col-span-2">
                                      <FormField
                                        error={errors.phone?.message}
                                        {...register('phone')}
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-medium">
                                    Location
                                    <span className="text-destructive ml-1">*</span>
                                  </label>
                                  <Select
                                    onValueChange={(value) => setValue('location', value)}
                                    defaultValue={values.location || undefined}
                                  >
                                    <SelectTrigger className="bg-input text-foreground">
                                      <SelectValue placeholder="Select your location" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {locations.map((city) => (
                                        <SelectItem key={city} value={city.toLowerCase()}>
                                          {city}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                  {errors.location && (
                                    <p className="text-sm text-destructive">
                                      {errors.location.message}
                                    </p>
                                  )}
                                </div>
                              </>
                            )}

                            {step === 2 && (
                              <>
                                {/* A plain recap so nobody has to click back
                                    to remember what they typed. */}
                                <dl className="rounded-xl border border-border bg-background/50 divide-y divide-border">
                                  {[
                                    ['Name', `${values.firstName} ${values.lastName}`.trim()],
                                    ['Email', values.email],
                                    ['Phone', `${values.countryCode} ${values.phone}`.trim()],
                                    ['Location', values.location],
                                  ].map(([label, value]) => (
                                    <div
                                      key={label}
                                      className="flex items-baseline justify-between gap-4 px-4 py-3"
                                    >
                                      <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                                        {label}
                                      </dt>
                                      <dd className="text-sm font-medium text-right capitalize">
                                        {value || '—'}
                                      </dd>
                                    </div>
                                  ))}
                                </dl>

                                <div className="flex items-start space-x-3">
                                  <Checkbox
                                    id="updates"
                                    checked={values.updatesConsent}
                                    onCheckedChange={(checked) =>
                                      setValue('updatesConsent', Boolean(checked))
                                    }
                                    className="mt-0.5"
                                  />
                                  <label
                                    htmlFor="updates"
                                    className="text-sm text-muted-foreground leading-snug cursor-pointer"
                                  >
                                    Email me about upcoming workshops and performances.
                                  </label>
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
                                  disabled={isSubmitting}
                                  className="group flex-1 bg-primary text-black hover:bg-primary/90 py-6 font-bold tracking-wide active:scale-[0.99] transition-all duration-300 disabled:opacity-60"
                                >
                                  {isSubmitting ? 'SUBMITTING…' : 'COMPLETE REGISTRATION'}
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

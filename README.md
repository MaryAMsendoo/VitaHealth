# VitaHealth

A telemedicine platform that connects patients with trusted doctors. Patients book consultations, manage prescriptions and get help from an AI health assistant. Doctors get their own dashboard for appointments, patients and diagnoses.

**Live demo:** https://medi-connect-peach.vercel.app

## Features

**For patients**
- Book consultations with doctors
- An AI health assistant (powered by Mistral)
- Prescriptions, drug finder and nearby diagnostic centres
- Emergency help, payments, notifications and profile settings

**For doctors**
- Appointments and a patient list with detailed patient pages
- Diagnosis and prescription-aid tools
- Analytics, emergency alerts and settings

**Accounts**
- Sign up, sign in, OTP verification, two-step verification and password reset

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS · Lucide icons · AOS animations

## Run it locally

```bash
git clone https://github.com/MaryAMsendoo/VitaHealth.git
cd VitaHealth
npm install
```

Create a `.env.local` file for the AI assistant:

```env
MISTRAL_API_KEY=<your Mistral API key>
```

The key is only read on the server, in `app/api/ai-assistant/route.ts`, so it is never sent to the browser. If it isn't set, the assistant falls back to its built-in answers.

Then start it:

```bash
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/
  (auth)/       sign-in, sign-up, OTP, password reset
  dashboard/    patient area
  doctor/       doctor area
components/     shared UI and landing-page sections
context/        user state
```

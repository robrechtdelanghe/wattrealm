'use client';

import { motion } from 'framer-motion';
import { Sparkles, AlertCircle } from 'lucide-react';
import { ConnectButton } from '@/components/trainer/ConnectButton';
import { MetricsPanel } from '@/components/trainer/MetricsPanel';
import { ResistanceControl } from '@/components/trainer/ResistanceControl';
import { Card } from '@/components/ui/Card';
import { HowItWorks } from '@/components/onboarding/HowItWorks';
import { RequirementsNotice } from '@/components/onboarding/RequirementsNotice';
import { useTrainer } from '@/hooks/useTrainer';

export default function Home() {
  const { error } = useTrainer();

  return (
    <main className="min-h-screen p-4 md:p-8">
      {/* Base sky gradient */}
      <div className="fixed inset-0 -z-10" style={{
        background: 'linear-gradient(160deg, #110620 0%, #0a0a1e 35%, #060d18 65%, #040c12 100%)'
      }} />
      {/* Stars — distant (small, dense) */}
      <div className="fixed inset-0 -z-10 stars-layer-a" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)',
        backgroundSize: '50px 50px',
      }} />
      {/* Stars — mid (medium, offset) */}
      <div className="fixed inset-0 -z-10 stars-layer-b" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(220,200,255,0.55) 1px, transparent 0)',
        backgroundSize: '90px 70px',
        backgroundPosition: '25px 15px',
      }} />
      {/* Stars — bright (larger, very sparse) */}
      <div className="fixed inset-0 -z-10 stars-layer-c" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1.5px, transparent 0)',
        backgroundSize: '200px 150px',
        backgroundPosition: '60px 80px',
      }} />
      {/* Nebula — purple top-left */}
      <div className="fixed inset-0 -z-10 pointer-events-none nebula-drift" style={{
        background: 'radial-gradient(ellipse 60% 50% at 20% 5%, rgba(139,92,246,0.22) 0%, transparent 65%)',
      }} />
      {/* Nebula — teal top-right */}
      <div className="fixed inset-0 -z-10 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 50% 40% at 85% 10%, rgba(20,184,166,0.12) 0%, transparent 65%)',
      }} />
      {/* Nebula — violet crown */}
      <div className="fixed inset-0 -z-10 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(168,85,247,0.12) 0%, transparent 60%)',
      }} />
      {/* WattRealm orange core glow */}
      <div className="fixed inset-0 -z-10 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 50% at 50% 45%, rgba(249,115,22,0.05) 0%, transparent 70%)',
      }} />
      {/* Bottom vignette */}
      <div className="fixed inset-0 -z-10 pointer-events-none" style={{
        background: 'linear-gradient(to top, rgba(4,8,16,0.85) 0%, transparent 28%)',
      }} />

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center space-y-2"
        >
          <h1 className="text-5xl md:text-6xl font-game font-bold text-white flex items-center justify-center gap-3">
            <Sparkles className="w-10 h-10 text-amber-400 animate-pulse-slow" />
            WattRealm
            <Sparkles className="w-10 h-10 text-amber-400 animate-pulse-slow" />
          </h1>
          <p className="text-xl text-gray-300 font-game">
            Your Smart Trainer Adventure Awaits!
          </p>
        </motion.div>

        {/* Error Alert */}
        {error && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <Card variant="error">
              <div className="flex items-center gap-3 text-red-400">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="font-game">{error}</p>
              </div>
            </Card>
          </motion.div>
        )}

        {/* How It Works */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <HowItWorks />
        </motion.div>

        {/* Requirements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <RequirementsNotice />
        </motion.div>

        {/* Connect Button */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card
            variant="bordered"
            className="border-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.15)] py-8 flex flex-col items-center gap-4"
          >
            <ConnectButton />
            <p className="text-sm text-gray-500 font-game">
              Metrics, resistance control, and ride tracking unlock after connecting.
            </p>
          </Card>
        </motion.div>

        {/* Metrics */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <MetricsPanel />
        </motion.div>

        {/* Resistance Control */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <ResistanceControl />
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-gray-400 text-sm font-game pb-4"
        >
          <p>Made with ❤️ for the cycling community</p>
          <p className="mt-1">Currently in Alpha - More features coming soon!</p>
        </motion.div>
      </div>
    </main>
  );
}
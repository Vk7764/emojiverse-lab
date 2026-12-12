import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Camera,
  Check,
  Heart,
  Magnet,
  Moon,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Sun,
  Trash2,
  Trophy,
  Volume2,
  VolumeX,
  Wand2,
  X,
  Zap,
} from 'lucide-react';

/**
 * EMOJIVERSE LAB — Wholesome Motion, Playful Physics & Micro-Interaction Toybox by Vikash
 * Tactile studio aesthetic inspired by Apple Memojis, Notion, and Teenage Engineering.
 * 100% Pure React + CSS Keyframe Animations + Lucide Icons.
 */

// ============================================================================
// STUDIO DATA & CHARACTER DEFINITIONS
// ============================================================================
const DUEL_FIGHTERS = [
  {
    id: 'panda',
    emoji: '🐼',
    name: 'Panda',
    move: 'Bamboo Boop',
    projectile: '🌸',
    specialProjectile: '🌸✨💮',
    quotes: ['Boop!', 'Bamboo roll!', 'So soft! 🌸', 'Hehe!'],
    accent: '#10B981',
  },
  {
    id: 'fox',
    emoji: '🦊',
    name: 'Fox',
    move: 'Starlight Dash',
    projectile: '✨',
    specialProjectile: '✨🌟💫',
    quotes: ['Take this! ✨', 'Zoom!', 'Catch me!', 'Starburst!'],
    accent: '#F97316',
  },
  {
    id: 'kitty',
    emoji: '🐱',
    name: 'Kitty',
    move: 'Mochi Pounce',
    projectile: '💫',
    specialProjectile: '💫🐾✨',
    quotes: ['Hehe!', 'Purr-fect!', 'Mochi tap! 💫', 'Meow!'],
    accent: '#EC4899',
  },
  {
    id: 'puppy',
    emoji: '🐶',
    name: 'Puppy',
    move: 'Zoomie Bark',
    projectile: '💥',
    specialProjectile: '💥🦴⚡',
    quotes: ['Woof combo!', 'Zoomies!', 'Boop nose!', 'Happy bark!'],
    accent: '#EAB308',
  },
  {
    id: 'bot',
    emoji: '🤖',
    name: 'Mini Bot',
    move: 'Spark Zap',
    projectile: '⚡',
    specialProjectile: '⚡🔋✨',
    quotes: ['Beep-boop! ⚡', 'Combo!', '100% Cute!', 'Zap!'],
    accent: '#6366F1',
  },
  {
    id: 'berry',
    emoji: '🍓',
    name: 'Berry',
    move: 'Sweet Burst',
    projectile: '💖',
    specialProjectile: '💖🍓✨',
    quotes: ['Combo!', 'Sweet pop! 💖', 'Berry blast!', 'Yay!'],
    accent: '#F43F5E',
  },
];

const RACE_CONTESTANTS = [
  { id: 'bunny', emoji: '🐇', name: 'Cloud Bunny', tag: 'Agile Hopper' },
  { id: 'penguin', emoji: '🐧', name: 'Waddle Penguin', tag: 'Ice Slider' },
  { id: 'turtle', emoji: '🐢', name: 'Turbo Turtle', tag: 'Rocket Shell' },
  { id: 'unicorn', emoji: '🦄', name: 'Prism Unicorn', tag: 'Starlight Dash' },
];

const TRACK_EVENTS = [
  { type: 'boost', symbol: '⚡', label: 'Speed Boost', delta: 7.5 },
  { type: 'hop', symbol: '🍀', label: 'Lucky Hop', delta: 5.5 },
  { type: 'nap', symbol: '💤', label: 'Mini Nap', delta: -3.2 },
];

const SCENE_MOODS = [
  {
    id: 'starlight',
    label: 'Starlight Picnic 🌙',
    icon: '🌙',
    subtitle: 'Midnight meadow under gentle constellations',
    bgClass: 'from-[#13172B] via-[#1B2240] to-[#232949] text-white',
    isDarkScene: true,
  },
  {
    id: 'sakura',
    label: 'Cherry Blossom Park 🌸',
    icon: '🌸',
    subtitle: 'Sunlit spring breeze & drifting petals',
    bgClass: 'from-[#FFF4F6] via-[#FFE8EE] to-[#FCE1E8] text-[#1E1B1E]',
    isDarkScene: false,
  },
  {
    id: 'cafe',
    label: 'Cozy Rainy Cafe ☕',
    icon: '☕',
    subtitle: 'Warm amber window glow & soft raindrops',
    bgClass: 'from-[#2A211C] via-[#362922] to-[#241C18] text-[#FAF3EB]',
    isDarkScene: true,
  },
];

const SCENE_DOCK_ITEMS = [
  { emoji: '🐼', label: 'Panda', kind: 'character' },
  { emoji: '🦊', label: 'Fox', kind: 'character' },
  { emoji: '🐱', label: 'Kitty', kind: 'character' },
  { emoji: '🐶', label: 'Puppy', kind: 'character' },
  { emoji: '🐇', label: 'Bunny', kind: 'character' },
  { emoji: '🧸', label: 'Teddy', kind: 'character' },
  { emoji: '💖', label: 'Heart', kind: 'symbol' },
  { emoji: '🦋', label: 'Butterfly', kind: 'symbol' },
  { emoji: '✨', label: 'Sparkles', kind: 'symbol' },
  { emoji: '🎵', label: 'Melody', kind: 'symbol' },
  { emoji: '☁️', label: 'Cloud', kind: 'symbol' },
  { emoji: '🌷', label: 'Tulip', kind: 'symbol' },
];

const TOYBOX_DOCK_ITEMS = [
  { symbol: '🐼', label: 'Panda' },
  { symbol: '🦊', label: 'Fox' },
  { symbol: '🐱', label: 'Kitty' },
  { symbol: '🍓', label: 'Berry' },
  { symbol: '🦄', label: 'Unicorn' },
  { symbol: '✦', label: 'Four-Point Star' },
  { symbol: '♥', label: 'Studio Heart' },
  { symbol: '★', label: 'Solid Star' },
  { symbol: '✿', label: 'Florette' },
  { symbol: '◈', label: 'Diamond Prism' },
  { symbol: '🫧', label: 'Bubbles' },
];

// ============================================================================
// UTILITY: GENTLE OPTIONAL WEB AUDIO PLUCK + VISUAL SOUND RIPPLE TRIGGER
// ============================================================================
function playGentleTone(freq = 520, type = 'sine', duration = 0.11) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, ctx.currentTime + duration);
    gain.gain.setValueAtTime(0.045, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    setTimeout(() => ctx.close().catch(() => {}), 250);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

// ============================================================================
// MODE 1: CUTE EMOJI DUEL ARENA ("PLAYFUL BATTLE")
// ============================================================================
function CuteDuelArena({ darkMode, triggerFx }) {
  const [fighterAId, setFighterAId] = useState('panda');
  const [fighterBId, setFighterBId] = useState('fox');

  const [hpA, setHpA] = useState(100);
  const [hpB, setHpB] = useState(100);
  const [duelActive, setDuelActive] = useState(false);
  const [winnerSide, setWinnerSide] = useState(null); // 'A' | 'B' | null

  // Stage animation states
  const [dashingSide, setDashingSide] = useState(null); // 'A' | 'B' | null
  const [recoilSide, setRecoilSide] = useState(null); // 'A' | 'B' | null
  const [projectile, setProjectile] = useState(null); // { id, from: 'A'|'B', symbol, isSpecial }
  const [speechBubble, setSpeechBubble] = useState({ side: 'A', text: 'Ready to boop! ✨' });
  const [celebrationParticles, setCelebrationParticles] = useState([]);
  const [comboCharge, setComboCharge] = useState(100);

  const fighterA = DUEL_FIGHTERS.find((f) => f.id === fighterAId) || DUEL_FIGHTERS[0];
  const fighterB = DUEL_FIGHTERS.find((f) => f.id === fighterBId) || DUEL_FIGHTERS[1];

  const duelTimerRef = useRef(null);
  const turnRef = useRef('A');

  // Spawn celebratory symbol shower on win
  const spawnCelebrationShower = useCallback((winFighter) => {
    const pool = ['✨', '💖', '🌸', '💫', '🎉', winFighter.projectile];
    const items = Array.from({ length: 18 }).map((_, i) => ({
      id: `win-${Date.now()}-${i}`,
      symbol: pool[i % pool.length],
      left: 8 + ((i * 5.2) % 84),
      delay: (i % 6) * 0.12,
      duration: 1.8 + (i % 4) * 0.35,
    }));
    setCelebrationParticles(items);
  }, []);

  // Execute one playful attack turn
  const executeTurn = useCallback(
    (attackerSide, isSpecial = false) => {
      const attacker = attackerSide === 'A' ? fighterA : fighterB;
      const defender = attackerSide === 'A' ? fighterB : fighterA;
      const defenderSide = attackerSide === 'A' ? 'B' : 'A';

      const quote = isSpecial
        ? `Special ${attacker.move}! ✨`
        : attacker.quotes[Math.floor(Math.random() * attacker.quotes.length)];

      setDashingSide(attackerSide);
      setSpeechBubble({ side: attackerSide, text: quote });
      setProjectile({
        id: Date.now(),
        from: attackerSide,
        symbol: isSpecial ? attacker.specialProjectile : attacker.projectile,
        isSpecial,
      });

      triggerFx(isSpecial ? 'SUPER COMBO! 💥' : `${attacker.projectile} Boop!`, isSpecial ? 680 : 520);

      setTimeout(() => {
        setDashingSide(null);
        setRecoilSide(defenderSide);
        const dmg = isSpecial
          ? Math.floor(24 + Math.random() * 10)
          : Math.floor(12 + Math.random() * 9);

        if (defenderSide === 'B') {
          setHpB((prev) => {
            const next = Math.max(0, prev - dmg);
            if (next === 0) {
              setDuelActive(false);
              setWinnerSide('A');
              setSpeechBubble({ side: 'A', text: `Yay! Good game ${defender.name}! 💖` });
              spawnCelebrationShower(fighterA);
              triggerFx('VICTORY! ✨', 780);
            }
            return next;
          });
        } else {
          setHpA((prev) => {
            const next = Math.max(0, prev - dmg);
            if (next === 0) {
              setDuelActive(false);
              setWinnerSide('B');
              setSpeechBubble({ side: 'B', text: `Woohoo! Hugs ${defender.name}! 🌸` });
              spawnCelebrationShower(fighterB);
              triggerFx('VICTORY! ✨', 780);
            }
            return next;
          });
        }

        setTimeout(() => {
          setRecoilSide(null);
          setProjectile(null);
        }, 320);
      }, 340);
    },
    [fighterA, fighterB, spawnCelebrationShower, triggerFx]
  );

  // Duel Loop
  useEffect(() => {
    if (!duelActive) {
      if (duelTimerRef.current) clearInterval(duelTimerRef.current);
      return;
    }

    duelTimerRef.current = setInterval(() => {
      const currentAttacker = turnRef.current;
      executeTurn(currentAttacker, false);
      turnRef.current = currentAttacker === 'A' ? 'B' : 'A';
      setComboCharge((c) => Math.min(100, c + 35));
    }, 1250);

    return () => {
      if (duelTimerRef.current) clearInterval(duelTimerRef.current);
    };
  }, [duelActive, executeTurn]);

  const handleStartDuel = () => {
    setHpA(100);
    setHpB(100);
    setWinnerSide(null);
    setCelebrationParticles([]);
    setComboCharge(100);
    turnRef.current = 'A';
    setDuelActive(true);
    executeTurn('A', false);
    turnRef.current = 'B';
  };

  const handleSpecialCombo = () => {
    if (!duelActive || comboCharge < 50) return;
    setComboCharge(0);
    executeTurn('A', true);
  };

  const handleResetDuel = () => {
    setDuelActive(false);
    setHpA(100);
    setHpB(100);
    setWinnerSide(null);
    setProjectile(null);
    setDashingSide(null);
    setRecoilSide(null);
    setCelebrationParticles([]);
    setSpeechBubble({ side: 'A', text: 'Ready for a cute duel! ✨' });
  };

  return (
    <div className="space-y-6">
      {/* Fighter Selector Pills Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Fighter A Selector */}
        <div
          className={`rounded-2xl border p-4 transition-colors ${
            darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-60">
              FIGHTER A // LEFT CORNER
            </span>
            <span className="font-mono text-xs font-semibold" style={{ color: fighterA.accent }}>
              {fighterA.emoji} {fighterA.name} • {fighterA.move}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {DUEL_FIGHTERS.map((f) => {
              const selected = f.id === fighterAId;
              return (
                <button
                  key={f.id}
                  type="button"
                  disabled={duelActive}
                  onClick={() => {
                    setFighterAId(f.id);
                    handleResetDuel();
                    triggerFx(`${f.emoji} Selected!`, 480);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition cursor-pointer disabled:opacity-50 ${
                    selected
                      ? 'border-emerald-500 bg-emerald-500/15 font-semibold shadow-2xs'
                      : darkMode
                      ? 'border-[#26262C] bg-[#111115] hover:border-zinc-600'
                      : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-zinc-400'
                  }`}
                >
                  <span className="text-base">{f.emoji}</span>
                  <span>{f.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fighter B Selector */}
        <div
          className={`rounded-2xl border p-4 transition-colors ${
            darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-60">
              FIGHTER B // RIGHT CORNER
            </span>
            <span className="font-mono text-xs font-semibold" style={{ color: fighterB.accent }}>
              {fighterB.emoji} {fighterB.name} • {fighterB.move}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {DUEL_FIGHTERS.map((f) => {
              const selected = f.id === fighterBId;
              return (
                <button
                  key={f.id}
                  type="button"
                  disabled={duelActive}
                  onClick={() => {
                    setFighterBId(f.id);
                    handleResetDuel();
                    triggerFx(`${f.emoji} Selected!`, 540);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition cursor-pointer disabled:opacity-50 ${
                    selected
                      ? 'border-indigo-500 bg-indigo-500/15 font-semibold shadow-2xs'
                      : darkMode
                      ? 'border-[#26262C] bg-[#111115] hover:border-zinc-600'
                      : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-zinc-400'
                  }`}
                >
                  <span className="text-base">{f.emoji}</span>
                  <span>{f.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Clean Studio Duel Stage */}
      <div
        className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 transition-colors ${
          darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white shadow-xs'
        }`}
      >
        {/* Subtle Dot Grid Stage Backdrop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage: darkMode
              ? 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)'
              : 'radial-gradient(rgba(17,17,21,0.10) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Celebratory Floating Symbol Shower when a Fighter Wins */}
        {celebrationParticles.map((p) => (
          <span
            key={p.id}
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
            className="ev-float-up pointer-events-none absolute bottom-10 z-30 text-2xl select-none"
          >
            {p.symbol}
          </span>
        ))}

        {/* Top Animated HP Bars */}
        <div className="relative z-20 grid grid-cols-2 gap-6 sm:gap-12">
          {/* Fighter A HP */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center gap-1.5">
                <span>{fighterA.emoji}</span>
                <span>{fighterA.name}</span>
              </span>
              <span className="font-mono tabular-nums opacity-70">{hpA} / 100 HP</span>
            </div>
            <div
              className={`mt-2 h-3 w-full overflow-hidden rounded-full p-0.5 ${
                darkMode ? 'bg-zinc-800' : 'bg-stone-200/80'
              }`}
            >
              <div
                style={{
                  width: `${hpA}%`,
                  backgroundColor: hpA > 35 ? fighterA.accent : '#F43F5E',
                }}
                className="h-full rounded-full transition-all duration-300 ease-out"
              />
            </div>
          </div>

          {/* Fighter B HP */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="font-mono tabular-nums opacity-70">{hpB} / 100 HP</span>
              <span className="flex items-center gap-1.5">
                <span>{fighterB.name}</span>
                <span>{fighterB.emoji}</span>
              </span>
            </div>
            <div
              className={`mt-2 h-3 w-full overflow-hidden rounded-full p-0.5 ${
                darkMode ? 'bg-zinc-800' : 'bg-stone-200/80'
              }`}
            >
              <div
                style={{
                  width: `${hpB}%`,
                  backgroundColor: hpB > 35 ? fighterB.accent : '#F43F5E',
                }}
                className="ml-auto h-full rounded-full transition-all duration-300 ease-out"
              />
            </div>
          </div>
        </div>

        {/* Center Character Arena */}
        <div className="relative z-20 my-10 flex min-h-[210px] items-center justify-between px-4 sm:px-16">
          {/* Fighter A Avatar + Speech Bubble */}
          <div className="relative flex flex-col items-center">
            {speechBubble?.side === 'A' && (
              <div
                className={`ev-pop-in absolute -top-14 whitespace-nowrap rounded-2xl border px-3.5 py-1.5 text-xs font-semibold shadow-sm ${
                  darkMode
                    ? 'border-[#2E2E36] bg-[#222229] text-white'
                    : 'border-[#E7E5E0] bg-[#FAF9F6] text-zinc-900'
                }`}
              >
                {speechBubble.text}
              </div>
            )}

            <div
              style={{
                transform:
                  dashingSide === 'A'
                    ? 'translateX(76px) scale(1.14) rotate(8deg)'
                    : recoilSide === 'A'
                    ? 'translateX(-22px) scale(0.88) rotate(-10deg)'
                    : winnerSide === 'A'
                    ? 'scale(1.22) translateY(-10px)'
                    : 'translateX(0) scale(1)',
              }}
              className={`text-7xl sm:text-8xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none ${
                !dashingSide && !recoilSide ? 'ev-gentle-bob' : ''
              }`}
            >
              {fighterA.emoji}
            </div>

            {/* Soft Ground Shadow */}
            <div className="mt-3 h-2.5 w-16 rounded-full bg-black/10 dark:bg-black/40 blur-[2px]" />
          </div>

          {/* Center VS Badge & Flying Cute Symbol Projectile */}
          <div className="relative flex flex-1 items-center justify-center">
            {projectile ? (
              <div
                key={projectile.id}
                className={`text-3xl sm:text-4xl select-none ${
                  projectile.from === 'A' ? 'ev-fly-right' : 'ev-fly-left'
                }`}
              >
                {projectile.symbol}
              </div>
            ) : winnerSide ? (
              <div className="ev-pop-in flex flex-col items-center rounded-2xl border border-amber-400/40 bg-amber-500/10 px-5 py-3 text-center">
                <Trophy className="h-6 w-6 text-amber-500" />
                <p className="mt-1 text-sm font-bold">
                  {winnerSide === 'A' ? fighterA.name : fighterB.name} Wins!
                </p>
                <p className="font-mono text-[10px] opacity-65">WHOLESOME VICTORY ✨</p>
              </div>
            ) : (
              <span
                className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold opacity-50 ${
                  darkMode ? 'border-[#26262C]' : 'border-[#E7E5E0]'
                }`}
              >
                VS
              </span>
            )}
          </div>

          {/* Fighter B Avatar + Speech Bubble */}
          <div className="relative flex flex-col items-center">
            {speechBubble?.side === 'B' && (
              <div
                className={`ev-pop-in absolute -top-14 whitespace-nowrap rounded-2xl border px-3.5 py-1.5 text-xs font-semibold shadow-sm ${
                  darkMode
                    ? 'border-[#2E2E36] bg-[#222229] text-white'
                    : 'border-[#E7E5E0] bg-[#FAF9F6] text-zinc-900'
                }`}
              >
                {speechBubble.text}
              </div>
            )}

            <div
              style={{
                transform:
                  dashingSide === 'B'
                    ? 'translateX(-76px) scale(1.14) rotate(-8deg)'
                    : recoilSide === 'B'
                    ? 'translateX(22px) scale(0.88) rotate(10deg)'
                    : winnerSide === 'B'
                    ? 'scale(1.22) translateY(-10px)'
                    : 'translateX(0) scale(1)',
              }}
              className={`text-7xl sm:text-8xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none ${
                !dashingSide && !recoilSide ? 'ev-gentle-bob-delayed' : ''
              }`}
            >
              {fighterB.emoji}
            </div>

            {/* Soft Ground Shadow */}
            <div className="mt-3 h-2.5 w-16 rounded-full bg-black/10 dark:bg-black/40 blur-[2px]" />
          </div>
        </div>

        {/* Bottom Duel Action Controls */}
        <div
          className={`relative z-20 flex flex-wrap items-center justify-center gap-3 border-t pt-5 ${
            darkMode ? 'border-[#26262C]' : 'border-[#E7E5E0]'
          }`}
        >
          <button
            type="button"
            onClick={handleStartDuel}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-400 active:scale-95 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{winnerSide ? 'Rematch Cute Duel' : duelActive ? 'Restart Duel' : 'Start Cute Duel'}</span>
          </button>

          <button
            type="button"
            onClick={handleSpecialCombo}
            disabled={!duelActive || comboCharge < 50}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition active:scale-95 cursor-pointer disabled:opacity-40 ${
              duelActive && comboCharge >= 50
                ? 'border-amber-400 bg-amber-500/15 text-amber-500 hover:bg-amber-500/25'
                : darkMode
                ? 'border-[#26262C] text-zinc-400'
                : 'border-[#E7E5E0] text-zinc-500'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Trigger Special Combo ✨</span>
          </button>

          <button
            type="button"
            onClick={handleResetDuel}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-medium transition cursor-pointer ${
              darkMode
                ? 'border-[#26262C] hover:border-zinc-600'
                : 'border-[#E7E5E0] hover:border-zinc-400'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODE 2: CUTE EMOJI SPRINT RACE ("SYMBOL DASH")
// ============================================================================
function EmojiSprintRace({ darkMode, triggerFx }) {
  const [raceStatus, setRaceStatus] = useState('idle'); // 'idle' | 'racing' | 'finished'
  const [positions, setPositions] = useState({
    bunny: 0,
    penguin: 0,
    turtle: 0,
    unicorn: 0,
  });
  const [cheerCooldowns, setCheerCooldowns] = useState({
    bunny: 0,
    penguin: 0,
    turtle: 0,
    unicorn: 0,
  });
  const [laneEvents, setLaneEvents] = useState({}); // { [id]: { symbol, label } }
  const [podium, setPodium] = useState([]); // Array of racer IDs in finish order

  const positionsRef = useRef(positions);
  positionsRef.current = positions;
  const podiumRef = useRef(podium);
  podiumRef.current = podium;

  // Main 60fps-style Race Simulation Loop
  useEffect(() => {
    if (raceStatus !== 'racing') return;

    const interval = setInterval(() => {
      setPositions((prev) => {
        const next = { ...prev };
        const finishedNow = [...podiumRef.current];

        RACE_CONTESTANTS.forEach((r) => {
          if (next[r.id] >= 100) return;

          // Base organic sprint step
          let step = 0.75 + Math.random() * 1.15;

          // Occasional random track symbol event (⚡ Speed Boost, 🍀 Lucky Hop, 💤 Mini Nap)
          if (Math.random() < 0.045) {
            const ev = TRACK_EVENTS[Math.floor(Math.random() * TRACK_EVENTS.length)];
            step = Math.max(0.1, step + ev.delta * 0.45);
            setLaneEvents((old) => ({ ...old, [r.id]: ev }));
            setTimeout(() => {
              setLaneEvents((old) => {
                const copy = { ...old };
                delete copy[r.id];
                return copy;
              });
            }, 950);
          }

          next[r.id] = Math.min(100, Number((next[r.id] + step).toFixed(2)));
          if (next[r.id] >= 100 && !finishedNow.includes(r.id)) {
            finishedNow.push(r.id);
          }
        });

        if (finishedNow.length !== podiumRef.current.length) {
          setPodium(finishedNow);
          if (finishedNow.length === 1) {
            triggerFx('1ST PLACE CROWNED! 🏆', 740);
          }
        }

        if (finishedNow.length >= 3) {
          setRaceStatus('finished');
        }

        return next;
      });

      // Decay cheer cooldowns
      setCheerCooldowns((prev) => {
        const updated = { ...prev };
        Object.keys(updated).forEach((k) => {
          if (updated[k] > 0) updated[k] = Math.max(0, updated[k] - 10);
        });
        return updated;
      });
    }, 110);

    return () => clearInterval(interval);
  }, [raceStatus, triggerFx]);

  const handleStartRace = () => {
    setPositions({ bunny: 0, penguin: 0, turtle: 0, unicorn: 0 });
    setCheerCooldowns({ bunny: 0, penguin: 0, turtle: 0, unicorn: 0 });
    setLaneEvents({});
    setPodium([]);
    setRaceStatus('racing');
    triggerFx('GO! SPRINT START 🏁', 620);
  };

  const handleCheerBoost = (racer) => {
    if (raceStatus !== 'racing' || cheerCooldowns[racer.id] > 0 || positions[racer.id] >= 100) {
      return;
    }

    setCheerCooldowns((prev) => ({ ...prev, [racer.id]: 100 }));
    setLaneEvents((prev) => ({
      ...prev,
      [racer.id]: { symbol: '✨', label: 'Cheer Boost!' },
    }));
    triggerFx(`Cheer Boost ${racer.emoji} ✨`, 660);

    setPositions((prev) => {
      const boosted = Math.min(100, Number((prev[racer.id] + 9.5).toFixed(2)));
      if (boosted >= 100 && !podiumRef.current.includes(racer.id)) {
        const nextPodium = [...podiumRef.current, racer.id];
        setPodium(nextPodium);
        if (nextPodium.length >= 3) setRaceStatus('finished');
      }
      return { ...prev, [racer.id]: boosted };
    });

    setTimeout(() => {
      setLaneEvents((old) => {
        const copy = { ...old };
        delete copy[racer.id];
        return copy;
      });
    }, 850);
  };

  return (
    <div className="space-y-6">
      {/* Top Race Control Header */}
      <div
        className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${
          darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white'
        }`}
      >
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-60">
              02 // SYMBOL DASH TRACK
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
              {raceStatus === 'racing'
                ? 'LIVE SPRINT IN PROGRESS'
                : raceStatus === 'finished'
                ? 'PODIUM FINALIZED'
                : '4 RACERS READY'}
            </span>
          </div>
          <h2 className="mt-1 text-lg font-bold tracking-tight">
            Click “Cheer Boost ✨” on your favorite racer mid-sprint!
          </h2>
        </div>

        <button
          type="button"
          onClick={handleStartRace}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-400 active:scale-95 cursor-pointer"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>{raceStatus === 'idle' ? 'Start Race' : 'Race Again'}</span>
        </button>
      </div>

      {/* Minimalist 4-Lane Track */}
      <div
        className={`space-y-3 rounded-3xl border p-5 sm:p-6 ${
          darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white shadow-xs'
        }`}
      >
        {RACE_CONTESTANTS.map((racer, laneIdx) => {
          const pct = positions[racer.id] || 0;
          const ev = laneEvents[racer.id];
          const placeIdx = podium.indexOf(racer.id);
          const cooldown = cheerCooldowns[racer.id] || 0;

          return (
            <div
              key={racer.id}
              className={`rounded-2xl border p-3.5 transition-colors ${
                placeIdx === 0
                  ? 'border-amber-400/60 bg-amber-500/[0.06]'
                  : darkMode
                  ? 'border-[#26262C] bg-[#111115]'
                  : 'border-[#E7E5E0] bg-[#FAF9F6]'
              }`}
            >
              {/* Lane Info & Interactive Cheer Boost Button */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] font-bold opacity-45">
                    0{laneIdx + 1}
                  </span>
                  <span className="text-sm font-semibold">{racer.name}</span>
                  <span className="hidden sm:inline font-mono text-[10px] opacity-50">
                    • {racer.tag}
                  </span>
                  {placeIdx >= 0 && placeIdx < 3 && (
                    <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-500">
                      {placeIdx === 0 ? '1ST 🥇' : placeIdx === 1 ? '2ND 🥈' : '3RD 🥉'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tabular-nums opacity-60">
                    {Math.round(pct)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCheerBoost(racer)}
                    disabled={raceStatus !== 'racing' || cooldown > 0 || pct >= 100}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer disabled:opacity-45 ${
                      raceStatus === 'racing' && cooldown === 0 && pct < 100
                        ? 'border-amber-400 bg-amber-500/15 text-amber-500 hover:bg-amber-500/25'
                        : darkMode
                        ? 'border-[#26262C] text-zinc-400'
                        : 'border-[#E7E5E0] text-zinc-500'
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>{cooldown > 0 ? 'Recharging...' : 'Cheer Boost ✨'}</span>
                  </button>
                </div>
              </div>

              {/* Track Runway */}
              <div
                className={`relative mt-3 h-11 w-full rounded-xl border px-2 flex items-center ${
                  darkMode
                    ? 'border-[#26262C] bg-[#16161B]'
                    : 'border-[#E7E5E0] bg-white'
                }`}
              >
                {/* Dashed Track Centerline */}
                <div className="pointer-events-none absolute inset-x-4 border-b border-dashed border-current opacity-15" />

                {/* Checkered Finish Flag Marker */}
                <div className="pointer-events-none absolute right-3 flex items-center gap-1 font-mono text-xs opacity-60">
                  <span>🏁</span>
                </div>

                {/* Moving Racer Emoji + Trailing Event Bubble */}
                <div
                  style={{
                    left: `calc(${Math.min(91, pct)}% )`,
                  }}
                  className="relative flex items-center transition-all duration-150 ease-linear select-none"
                >
                  {ev && (
                    <span className="ev-pop-in absolute -top-7 left-0 whitespace-nowrap rounded-full bg-amber-500 px-2 py-0.5 font-mono text-[9px] font-bold text-zinc-950 shadow-xs">
                      {ev.symbol} {ev.label}
                    </span>
                  )}
                  <span
                    className={`text-2xl sm:text-3xl inline-block ${
                      raceStatus === 'racing' && pct < 100 ? 'ev-sprint-hop' : ''
                    }`}
                  >
                    {racer.emoji}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Podium Display when Top 3 Finish */}
      {podium.length > 0 && (
        <div
          className={`rounded-2xl border p-5 ${
            darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white'
          }`}
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-60">
            LIVE SPRINT PODIUM
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((rank) => {
              const rId = podium[rank];
              const racer = RACE_CONTESTANTS.find((c) => c.id === rId);
              const medals = ['1st Place 🥇', '2nd Place 🥈', '3rd Place 🥉'];
              return (
                <div
                  key={rank}
                  className={`flex items-center justify-between rounded-xl border p-3.5 ${
                    rank === 0
                      ? 'border-amber-400/50 bg-amber-500/10'
                      : darkMode
                      ? 'border-[#26262C] bg-[#111115]'
                      : 'border-[#E7E5E0] bg-[#FAF9F6]'
                  }`}
                >
                  <div>
                    <p className="font-mono text-[10px] font-bold opacity-65">{medals[rank]}</p>
                    <p className="mt-0.5 text-sm font-semibold">
                      {racer ? racer.name : 'Racing...'}
                    </p>
                  </div>
                  <span className="text-3xl">{racer ? racer.emoji : '⏳'}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODE 3: LOVELY & WHOLESOME SCENE MAKER ("COZY STORY STAGE")
// ============================================================================
function LovelySceneMaker({ darkMode, triggerFx }) {
  const [moodId, setMoodId] = useState('starlight');
  const [stageItems, setStageItems] = useState([
    { id: 'sc-1', emoji: '🐼', label: 'Panda', kind: 'character', x: 34, y: 62 },
    { id: 'sc-2', emoji: '🦊', label: 'Fox', kind: 'character', x: 64, y: 62 },
    { id: 'sc-3', emoji: '💖', label: 'Heart', kind: 'symbol', x: 49, y: 38 },
    { id: 'sc-4', emoji: '✨', label: 'Sparkles', kind: 'symbol', x: 24, y: 32 },
  ]);
  const [bursts, setBursts] = useState([]); // Floating hearts & music notes when clicking stage characters
  const [snapshotOpen, setSnapshotOpen] = useState(false);

  const stageRef = useRef(null);
  const draggingIdRef = useRef(null);

  const activeMood = SCENE_MOODS.find((m) => m.id === moodId) || SCENE_MOODS[0];

  // Add item from bottom dock onto the interactive stage
  const handleAddItem = (dockItem) => {
    const newItem = {
      id: `sc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      emoji: dockItem.emoji,
      label: dockItem.label,
      kind: dockItem.kind,
      x: Math.round(20 + Math.random() * 60),
      y: dockItem.kind === 'character' ? Math.round(52 + Math.random() * 24) : Math.round(22 + Math.random() * 36),
    };
    setStageItems((prev) => [...prev, newItem]);
    triggerFx(`Placed ${dockItem.emoji}`, 560);
  };

  // Emit floating hearts & notes when clicking a placed character
  const handleCharacterInteract = (item) => {
    const notes = ['💕', '🎵', '✨', '💖'];
    const newBursts = Array.from({ length: 4 }).map((_, idx) => ({
      id: `b-${Date.now()}-${idx}`,
      symbol: notes[idx % notes.length],
      x: item.x + (idx - 1.5) * 4,
      y: item.y - 6,
    }));
    setBursts((prev) => [...prev, ...newBursts]);
    triggerFx(`${item.emoji} 💕`, 640);

    // Gently nudge character slightly toward center/neighbor for wholesome interaction
    setStageItems((prev) =>
      prev.map((el) => {
        if (el.id !== item.id) return el;
        const nudgeX = el.x < 50 ? Math.min(82, el.x + 4) : Math.max(18, el.x - 4);
        return { ...el, x: nudgeX };
      })
    );

    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !newBursts.some((nb) => nb.id === b.id)));
    }, 1300);
  };

  // Bring all characters closer together in a cozy group hug!
  const handleWalkTogether = () => {
    setStageItems((prev) => {
      const chars = prev.filter((i) => i.kind === 'character');
      if (chars.length === 0) return prev;
      let charIdx = 0;
      return prev.map((item) => {
        if (item.kind !== 'character') return item;
        const offset = (charIdx - (chars.length - 1) / 2) * 9;
        charIdx++;
        return {
          ...item,
          x: Math.max(15, Math.min(85, Math.round(50 + offset))),
          y: 64,
        };
      });
    });

    const groupHearts = Array.from({ length: 7 }).map((_, i) => ({
      id: `gh-${Date.now()}-${i}`,
      symbol: i % 2 === 0 ? '💕' : '🎵',
      x: 36 + i * 4.5,
      y: 48,
    }));
    setBursts((prev) => [...prev, ...groupHearts]);
    triggerFx('Cozy Group Hug! 💕', 700);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !groupHearts.some((gh) => gh.id === b.id)));
    }, 1400);
  };

  // Drag placed items across the stage
  const handlePointerMove = (e) => {
    if (!draggingIdRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(12, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
    setStageItems((prev) =>
      prev.map((it) => (it.id === draggingIdRef.current ? { ...it, x: xPct, y: yPct } : it))
    );
  };

  return (
    <div
      onPointerUp={() => {
        draggingIdRef.current = null;
      }}
      className="space-y-5"
    >
      {/* Top Mood Selector + Cozy Actions */}
      <div
        className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 lg:flex-row lg:items-center ${
          darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          {SCENE_MOODS.map((m) => {
            const active = m.id === moodId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMoodId(m.id);
                  triggerFx(m.label, 520);
                }}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'border-emerald-500 bg-emerald-500 text-white shadow-xs'
                    : darkMode
                    ? 'border-[#26262C] bg-[#111115] hover:border-zinc-600'
                    : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-zinc-400'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleWalkTogether}
            className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/15 px-4 py-2 text-xs font-semibold text-pink-500 transition hover:bg-pink-500/25 cursor-pointer"
          >
            <Heart className="h-3.5 w-3.5 fill-current" />
            <span>Walk Together 💕</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSnapshotOpen(true);
              triggerFx('Snapshot Captured! 📸', 720);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              darkMode
                ? 'border-[#26262C] bg-[#111115] hover:border-zinc-500'
                : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-zinc-400'
            }`}
          >
            <Camera className="h-3.5 w-3.5" />
            <span>Snapshot</span>
          </button>

          <button
            type="button"
            onClick={() => setStageItems([])}
            aria-label="Clear Stage"
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition cursor-pointer ${
              darkMode ? 'border-[#26262C] hover:border-rose-500/50' : 'border-[#E7E5E0] hover:border-rose-400'
            }`}
          >
            <Trash2 className="h-3.5 w-3.5 opacity-65" />
          </button>
        </div>
      </div>

      {/* Interactive Story Stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        className={`relative h-[360px] sm:h-[410px] w-full overflow-hidden rounded-3xl border bg-gradient-to-b ${activeMood.bgClass} ${
          darkMode ? 'border-[#26262C]' : 'border-[#E7E5E0] shadow-xs'
        } select-none`}
      >
        {/* Serene Background SVG Scenery per Mood */}
        {moodId === 'starlight' && (
          <svg viewBox="0 0 800 400" className="pointer-events-none absolute inset-0 h-full w-full">
            <circle cx="660" cy="78" r="32" fill="#FEF08A" opacity="0.88" />
            <circle cx="674" cy="68" r="28" fill="#161B33" />
            {[
              [120, 65],
              [230, 110],
              [370, 55],
              [510, 95],
              [160, 165],
              [590, 155],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="2.5" fill="#FEF9C3" opacity="0.8" />
            ))}
            <ellipse cx="400" cy="340" rx="340" ry="70" fill="rgba(255,255,255,0.06)" />
          </svg>
        )}

        {moodId === 'sakura' && (
          <svg viewBox="0 0 800 400" className="pointer-events-none absolute inset-0 h-full w-full">
            <circle cx="650" cy="80" r="44" fill="#FDE68A" opacity="0.65" />
            <ellipse cx="400" cy="355" rx="380" ry="68" fill="#FBCFE8" opacity="0.45" />
          </svg>
        )}

        {moodId === 'cafe' && (
          <svg viewBox="0 0 800 400" className="pointer-events-none absolute inset-0 h-full w-full">
            <rect x="90" y="55" width="180" height="190" rx="14" fill="rgba(251,191,36,0.10)" stroke="rgba(251,191,36,0.22)" />
            <rect x="530" y="55" width="180" height="190" rx="14" fill="rgba(251,191,36,0.10)" stroke="rgba(251,191,36,0.22)" />
            <ellipse cx="400" cy="350" rx="360" ry="64" fill="rgba(251,191,36,0.08)" />
          </svg>
        )}

        {/* Mood Caption Pill */}
        <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-black/20 px-3.5 py-1.5 backdrop-blur-md">
          <p className="font-mono text-[11px] font-medium">
            {activeMood.label} • Click characters for 💕 &amp; drag to arrange
          </p>
        </div>

        {/* Floating Emitted Hearts & Musical Notes */}
        {bursts.map((b) => (
          <span
            key={b.id}
            style={{ left: `${b.x}%`, top: `${b.y}%` }}
            className="ev-float-up pointer-events-none absolute z-30 -translate-x-1/2 text-2xl"
          >
            {b.symbol}
          </span>
        ))}

        {/* Placed Characters & Floating Symbols */}
        {stageItems.map((item, idx) => (
          <div
            key={item.id}
            onPointerDown={(e) => {
              e.stopPropagation();
              draggingIdRef.current = item.id;
            }}
            onClick={() => handleCharacterInteract(item)}
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              animationDelay: `${(idx % 4) * 0.35}s`,
            }}
            title="Click for floating hearts or drag to move"
            className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing transition-transform hover:scale-115 ${
              item.kind === 'character'
                ? 'ev-gentle-bob text-5xl sm:text-6xl'
                : 'ev-gentle-bob-delayed text-3xl sm:text-4xl'
            }`}
          >
            {item.emoji}
          </div>
        ))}
      </div>

      {/* Bottom Dock of Cute Characters & Floating Symbols */}
      <div
        className={`rounded-2xl border p-4 ${
          darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white'
        }`}
      >
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider opacity-55">
          <span>CLICK TO PLACE ON STORY STAGE</span>
          <span>{stageItems.length} ITEMS ON STAGE</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SCENE_DOCK_ITEMS.map((dockItem) => (
            <button
              key={dockItem.label}
              type="button"
              onClick={() => handleAddItem(dockItem)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                darkMode
                  ? 'border-[#26262C] bg-[#111115] hover:border-zinc-500'
                  : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-zinc-400'
              }`}
            >
              <span className="text-lg">{dockItem.emoji}</span>
              <span>{dockItem.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Framed Studio Snapshot Modal */}
      {snapshotOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSnapshotOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-3xl border p-5 shadow-2xl ${
              darkMode
                ? 'border-[#26262C] bg-[#16161B] text-white'
                : 'border-[#E7E5E0] bg-white text-zinc-900'
            }`}
          >
            <div className="flex items-center justify-between pb-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider opacity-65">
                EMOJIVERSE POSTCARD SNAPSHOT
              </span>
              <button
                type="button"
                onClick={() => setSnapshotOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-current/15 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`relative h-64 w-full overflow-hidden rounded-2xl bg-gradient-to-b ${activeMood.bgClass}`}
            >
              {stageItems.map((item) => (
                <span
                  key={item.id}
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    item.kind === 'character' ? 'text-5xl' : 'text-3xl'
                  }`}
                >
                  {item.emoji}
                </span>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-xs opacity-70">
              <span>{activeMood.label}</span>
              <span>EmojiVerse Lab by Vikash</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODE 4: INTERACTIVE SYMBOL & EMOJI TOYBOX ("CLICK & MAGNETIZE")
// ============================================================================
function SymbolGravityToybox({ darkMode, triggerFx }) {
  const canvasBoxRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const entitiesRef = useRef([]);
  const [renderEntities, setRenderEntities] = useState([]);
  const [mergeBursts, setMergeBursts] = useState([]);
  const [mergeCount, setMergeCount] = useState(0);
  const [magnetEnabled, setMagnetEnabled] = useState(true);
  const [hoveredDockIdx, setHoveredDockIdx] = useState(null);

  // Spawn helper
  const spawnEntities = useCallback((symbol, count = 2, customX = null, customY = null) => {
    const box = canvasBoxRef.current;
    const width = box ? box.clientWidth : 760;
    const height = box ? box.clientHeight : 380;

    const created = Array.from({ length: count }).map((_, i) => ({
      id: `ent-${Date.now()}-${Math.random().toString(36).slice(2, 6)}-${i}`,
      symbol,
      x: customX !== null ? customX + (i - 0.5) * 34 : 70 + Math.random() * (width - 140),
      y: customY !== null ? customY + (i % 2) * 20 : 60 + Math.random() * (height - 120),
      vx: (Math.random() - 0.5) * 2.4,
      vy: (Math.random() - 0.5) * 2.4,
      scale: 1,
    }));

    entitiesRef.current = [...entitiesRef.current.slice(-26), ...created];
    setRenderEntities([...entitiesRef.current]);
  }, []);

  // Initialize starting cute symbols
  useEffect(() => {
    const starters = ['🐼', '🐼', '✦', '✦', '♥', '♥', '🦊', '✿', '🫧', '★'];
    starters.forEach((sym) => spawnEntities(sym, 1));
  }, [spawnEntities]);

  // 60fps Drift, Cursor Magnetism & Matching Collision Merge Loop
  useEffect(() => {
    let rafId;
    const step = () => {
      const box = canvasBoxRef.current;
      const width = box ? box.clientWidth : 760;
      const height = box ? box.clientHeight : 380;

      const list = entitiesRef.current;
      const mergedIds = new Set();
      const newBursts = [];

      // 1. Update velocity & position
      for (let i = 0; i < list.length; i++) {
        const a = list[i];

        // Cursor magnetic attraction
        if (magnetEnabled && pointerRef.current.active) {
          const dx = pointerRef.current.x - a.x;
          const dy = pointerRef.current.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 18 && dist < 210) {
            a.vx += (dx / dist) * 0.085;
            a.vy += (dy / dist) * 0.085;
          }
        }

        // Gentle velocity damping & min drift
        a.vx *= 0.992;
        a.vy *= 0.992;
        if (Math.hypot(a.vx, a.vy) < 0.35) {
          a.vx += (Math.random() - 0.5) * 0.14;
          a.vy += (Math.random() - 0.5) * 0.14;
        }

        a.x += a.vx;
        a.y += a.vy;

        // Soft boundary bounce
        if (a.x < 28) {
          a.x = 28;
          a.vx = Math.abs(a.vx);
        } else if (a.x > width - 28) {
          a.x = width - 28;
          a.vx = -Math.abs(a.vx);
        }
        if (a.y < 28) {
          a.y = 28;
          a.vy = Math.abs(a.vy);
        } else if (a.y > height - 28) {
          a.y = height - 28;
          a.vy = -Math.abs(a.vy);
        }
      }

      // 2. Check matching symbol collisions -> Super Heart Burst 💖✨
      for (let i = 0; i < list.length; i++) {
        if (mergedIds.has(list[i].id)) continue;
        for (let j = i + 1; j < list.length; j++) {
          if (mergedIds.has(list[j].id)) continue;
          const a = list[i];
          const b = list[j];
          if (a.symbol === b.symbol) {
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 36) {
              mergedIds.add(a.id);
              mergedIds.add(b.id);
              newBursts.push({
                id: `merge-${Date.now()}-${i}-${j}`,
                x: (a.x + b.x) / 2,
                y: (a.y + b.y) / 2,
                symbol: a.symbol,
              });
              break;
            }
          }
        }
      }

      if (mergedIds.size > 0) {
        entitiesRef.current = list.filter((item) => !mergedIds.has(item.id));
        setMergeCount((c) => c + newBursts.length);
        setMergeBursts((prev) => [...prev, ...newBursts]);
        triggerFx('Super Heart Burst 💖✨', 720);

        setTimeout(() => {
          setMergeBursts((prev) =>
            prev.filter((b) => !newBursts.some((nb) => nb.id === b.id))
          );
        }, 1100);
      }

      setRenderEntities([...entitiesRef.current]);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [magnetEnabled, triggerFx]);

  const handleCanvasClick = (e) => {
    if (!canvasBoxRef.current) return;
    const rect = canvasBoxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pick =
      TOYBOX_DOCK_ITEMS[Math.floor(Math.random() * TOYBOX_DOCK_ITEMS.length)].symbol;
    spawnEntities(pick, 2, x, y);
    triggerFx(`Spawned ${pick}`, 540);
  };

  return (
    <div className="space-y-5">
      {/* Top Toybox Controls */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
          darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white'
        }`}
      >
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-60">
            04 // SYMBOL GRAVITY TOYBOX
          </span>
          <p className="text-xs opacity-75">
            Move cursor to magnetize symbols • Click anywhere to spawn pairs • Matching icons merge into a{' '}
            <strong>Super Heart Burst 💖✨</strong>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="rounded-full bg-pink-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-pink-500">
            💖 {mergeCount} Merges
          </span>

          <button
            type="button"
            onClick={() => setMagnetEnabled((m) => !m)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              magnetEnabled
                ? 'border-emerald-500 bg-emerald-500 text-white'
                : darkMode
                ? 'border-[#26262C] text-zinc-400'
                : 'border-[#E7E5E0] text-zinc-600'
            }`}
          >
            <Magnet className="h-3.5 w-3.5" />
            <span>{magnetEnabled ? 'Magnet On' : 'Gentle Drift'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              entitiesRef.current = [];
              setRenderEntities([]);
            }}
            aria-label="Clear Toybox"
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition cursor-pointer ${
              darkMode ? 'border-[#26262C] hover:border-zinc-500' : 'border-[#E7E5E0] hover:border-zinc-400'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Spatial Toybox Canvas */}
      <div
        ref={canvasBoxRef}
        onClick={handleCanvasClick}
        onPointerMove={(e) => {
          if (!canvasBoxRef.current) return;
          const rect = canvasBoxRef.current.getBoundingClientRect();
          pointerRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        className={`relative h-[370px] sm:h-[410px] w-full overflow-hidden rounded-3xl border cursor-crosshair select-none ${
          darkMode ? 'border-[#26262C] bg-[#16161B]' : 'border-[#E7E5E0] bg-white shadow-xs'
        }`}
      >
        {/* Subtle Architectural Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: darkMode
              ? 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)'
              : 'radial-gradient(rgba(17,17,21,0.10) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        {/* Floating Drifting Emojis & Geometric Symbols */}
        {renderEntities.map((ent) => (
          <span
            key={ent.id}
            style={{
              transform: `translate3d(${ent.x}px, ${ent.y}px, 0) translate(-50%, -50%)`,
            }}
            className="pointer-events-none absolute left-0 top-0 text-3xl sm:text-4xl will-change-transform"
          >
            {ent.symbol}
          </span>
        ))}

        {/* Super Heart Burst 💖✨ Collision Explosions */}
        {mergeBursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="ev-pop-in pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <div className="rounded-full bg-pink-500/20 px-3 py-1.5 text-2xl shadow-lg backdrop-blur-xs">
              💖✨
            </div>
            <span className="mt-1 whitespace-nowrap rounded-full bg-pink-500 px-2 py-0.5 font-mono text-[9px] font-bold text-white">
              SUPER HEART BURST!
            </span>
          </div>
        ))}
      </div>

      {/* macOS-Style Magnifying Emoji & Symbol Dock */}
      <div className="flex justify-center">
        <div
          onMouseLeave={() => setHoveredDockIdx(null)}
          className={`inline-flex flex-wrap items-end justify-center gap-1.5 sm:gap-2 rounded-3xl border px-4 py-3 shadow-lg backdrop-blur-md ${
            darkMode
              ? 'border-[#26262C] bg-[#16161B]/95'
              : 'border-[#E7E5E0] bg-white/95'
          }`}
        >
          {TOYBOX_DOCK_ITEMS.map((item, idx) => {
            // Cosine-like macOS dock magnification curve
            let scale = 1;
            if (hoveredDockIdx !== null) {
              const dist = Math.abs(hoveredDockIdx - idx);
              if (dist === 0) scale = 1.42;
              else if (dist === 1) scale = 1.2;
              else if (dist === 2) scale = 1.07;
            }

            return (
              <button
                key={item.label}
                type="button"
                onMouseEnter={() => setHoveredDockIdx(idx)}
                onClick={() => {
                  spawnEntities(item.symbol, 2);
                  triggerFx(`Burst ${item.symbol}`, 600);
                }}
                style={{
                  transform: `scale(${scale}) translateY(${scale > 1 ? -(scale - 1) * 14 : 0}px)`,
                }}
                title={`Spawn ${item.label} pair`}
                className={`flex h-11 w-11 items-center justify-center rounded-2xl border text-2xl transition-transform duration-150 ease-out cursor-pointer ${
                  darkMode
                    ? 'border-[#26262C] bg-[#111115] hover:border-zinc-500'
                    : 'border-[#E7E5E0] bg-[#FAF9F6] hover:border-zinc-400'
                }`}
              >
                {item.symbol}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION: EMOJIVERSE LAB STUDIO
// ============================================================================
export default function App() {
  const [darkMode, setDarkMode] = useState(false); // Warm porcelain light mode (#FAF9F6) default
  const [activeMode, setActiveMode] = useState('duel'); // 'duel' | 'race' | 'scene' | 'toybox'
  const [soundFxEnabled, setSoundFxEnabled] = useState(true);
  const [visualRipples, setVisualRipples] = useState([]);

  const modePills = [
    { id: 'duel', label: '01. Cute Duel Arena' },
    { id: 'race', label: '02. Emoji Sprint Race' },
    { id: 'scene', label: '03. Lovely Scene Maker' },
    { id: 'toybox', label: '04. Symbol Gravity Toybox' },
  ];

  // Trigger Sound-FX Visual Ripple + Gentle Synthesized Chime
  const triggerFx = useCallback(
    (label, freq = 540) => {
      if (!soundFxEnabled) return;
      playGentleTone(freq, 'sine', 0.1);
      const id = `fx-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
      setVisualRipples((prev) => [...prev.slice(-3), { id, label }]);
      setTimeout(() => {
        setVisualRipples((prev) => prev.filter((r) => r.id !== id));
      }, 950);
    },
    [soundFxEnabled]
  );

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'bg-[#111115] text-[#F4F4F6]' : 'bg-[#FAF9F6] text-[#18181B]'
      }`}
    >
      {/* Custom Keyframe Animations for Bouncy Spring Motion */}
      <style>{`
        @keyframes evGentleBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes evSprintHop {
          0%, 100% { transform: translateY(0px) rotate(-3deg); }
          50% { transform: translateY(-6px) rotate(4deg); }
        }
        @keyframes evFlyRight {
          0% { transform: translateX(-80px) scale(0.7); opacity: 0.2; }
          50% { transform: translateX(0px) translateY(-14px) scale(1.25); opacity: 1; }
          100% { transform: translateX(95px) scale(0.95); opacity: 0.9; }
        }
        @keyframes evFlyLeft {
          0% { transform: translateX(80px) scale(0.7); opacity: 0.2; }
          50% { transform: translateX(0px) translateY(-14px) scale(1.25); opacity: 1; }
          100% { transform: translateX(-95px) scale(0.95); opacity: 0.9; }
        }
        @keyframes evFloatUp {
          0% { transform: translateY(0px) scale(0.75); opacity: 0; }
          20% { opacity: 1; transform: translateY(-14px) scale(1.1); }
          100% { transform: translateY(-88px) scale(0.95); opacity: 0; }
        }
        @keyframes evPopIn {
          0% { transform: scale(0.72); opacity: 0; }
          70% { transform: scale(1.06); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes evRippleRing {
          0% { transform: scale(0.85); opacity: 0.95; }
          100% { transform: scale(1.15) translateY(-10px); opacity: 0; }
        }
        .ev-gentle-bob { animation: evGentleBob 2.4s ease-in-out infinite; }
        .ev-gentle-bob-delayed { animation: evGentleBob 2.4s ease-in-out 0.6s infinite; }
        .ev-sprint-hop { animation: evSprintHop 0.36s ease-in-out infinite; }
        .ev-fly-right { animation: evFlyRight 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .ev-fly-left { animation: evFlyLeft 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .ev-float-up { animation: evFloatUp 1.4s ease-out forwards; }
        .ev-pop-in { animation: evPopIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .ev-ripple-pill { animation: evRippleRing 0.95s ease-out forwards; }
      `}</style>

      {/* ======================================================================
          TOP STUDIO BAR
      ====================================================================== */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
          darkMode
            ? 'border-[#26262C] bg-[#111115]/90'
            : 'border-[#E7E5E0] bg-[#FAF9F6]/90'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Brand Badge + Subtitle */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-lg text-white shadow-xs">
              ✨
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight sm:text-base">
                  EmojiVerse Lab
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
                  TOYBOX
                </span>
              </div>
              <p className="hidden lg:block text-[11px] opacity-60">
                Wholesome Motion, Playful Physics &amp; Micro-Interaction Toybox by Vikash
              </p>
            </div>
          </div>

          {/* 4 Interactive Mode Pills */}
          <nav className="flex flex-wrap items-center gap-1.5">
            {modePills.map((pill) => {
              const active = activeMode === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => {
                    setActiveMode(pill.id);
                    triggerFx(pill.label, 580);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? darkMode
                        ? 'border-white bg-white text-[#111115] font-semibold shadow-2xs'
                        : 'border-[#18181B] bg-[#18181B] text-[#FAF9F6] font-semibold shadow-2xs'
                      : darkMode
                      ? 'border-[#26262C] bg-[#16161B] text-zinc-400 hover:border-zinc-600 hover:text-white'
                      : 'border-[#E7E5E0] bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </nav>

          {/* Sound-FX Visual Ripple Toggle & Light/Dark Theme Switch */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !soundFxEnabled;
                setSoundFxEnabled(next);
                if (next) playGentleTone(660, 'sine', 0.12);
              }}
              title="Toggle Sound-FX & Visual Acoustic Ripples"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium transition cursor-pointer ${
                soundFxEnabled
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-500'
                  : darkMode
                  ? 'border-[#26262C] bg-[#16161B] text-zinc-500'
                  : 'border-[#E7E5E0] bg-white text-zinc-400'
              }`}
            >
              {soundFxEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{soundFxEnabled ? 'FX On' : 'FX Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to Warm Porcelain Light Mode' : 'Switch to Obsidian Dark Mode'}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition cursor-pointer ${
                darkMode
                  ? 'border-[#26262C] bg-[#16161B] text-zinc-200 hover:border-zinc-600'
                  : 'border-[#E7E5E0] bg-white text-zinc-800 hover:border-zinc-400'
              }`}
            >
              {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Visual Acoustic Ripple Badges (Top-Right Studio Feedback) */}
      <div className="pointer-events-none fixed right-5 top-20 z-40 flex flex-col items-end gap-1.5">
        {visualRipples.map((r) => (
          <div
            key={r.id}
            className="ev-ripple-pill inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-500 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{r.label}</span>
          </div>
        ))}
      </div>

      {/* ======================================================================
          MAIN INTERACTIVE MODE VIEWPORT
      ====================================================================== */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {activeMode === 'duel' && (
          <CuteDuelArena darkMode={darkMode} triggerFx={triggerFx} />
        )}
        {activeMode === 'race' && (
          <EmojiSprintRace darkMode={darkMode} triggerFx={triggerFx} />
        )}
        {activeMode === 'scene' && (
          <LovelySceneMaker darkMode={darkMode} triggerFx={triggerFx} />
        )}
        {activeMode === 'toybox' && (
          <SymbolGravityToybox darkMode={darkMode} triggerFx={triggerFx} />
        )}

        {/* Subtle Studio Footer Credit */}
        <footer
          className={`mt-12 flex flex-col items-center justify-between gap-2 border-t pt-6 sm:flex-row font-mono text-xs opacity-60 ${
            darkMode ? 'border-[#26262C]' : 'border-[#E7E5E0]'
          }`}
        >
          <span>EmojiVerse Lab • Warm Tactile Motion &amp; Symbol Playground</span>
          <span>Crafted with Joy &amp; Motion by Vikash</span>
        </footer>
      </main>
    </div>
  );
}
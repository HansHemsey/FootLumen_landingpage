import {
  AlertTriangle,
  BarChart3,
  Bell,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Goal,
  Layers3,
  LineChart,
  LockKeyhole,
  MessageCircle,
  RadioTower,
  Radar,
  Scale,
  SearchCheck,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TimerReset,
  Trophy,
  UsersRound
} from "lucide-react";
import { site } from "./site";

const problemIcons = [Eye, Layers3, Scale, AlertTriangle];
const solutionIcons = [Radar, LineChart, SlidersHorizontal, SearchCheck, RadioTower];
const methodIcons = [SearchCheck, BarChart3, ShieldCheck, RadioTower];
const discordIcons = [TimerReset, Bell, Layers3, UsersRound];
const featureIcons = [Goal, BarChart3, Trophy, LineChart, ShieldCheck, ClipboardCheck, LockKeyhole, MessageCircle];
const pricingIcons = [UsersRound, Trophy, LockKeyhole];

export const navItems = site.navItems;
export const heroStats = site.hero.stats;

export const problemItems = site.sections.problem.items.map((item, index) => ({
  ...item,
  icon: problemIcons[index]
}));

export const solutionItems = site.sections.solution.items.map((item, index) => ({
  ...item,
  icon: solutionIcons[index]
}));

export const methodSteps = site.sections.method.steps.map((step, index) => ({
  ...step,
  icon: methodIcons[index]
}));

export const features = site.sections.features.items.map((feature, index) => ({
  ...feature,
  icon: featureIcons[index]
}));

export const analysisExamples = site.sections.examples.items;

export const pricingPlans = site.sections.pricing.plans.map((plan, index) => ({
  ...plan,
  icon: pricingIcons[index]
}));

export const planRows = site.sections.pricing.comparison;
export const faqs = site.sections.faq.items;

export const discordHighlights = site.sections.discord.highlights.map((item, index) => ({
  ...item,
  icon: discordIcons[index]
}));

export const noBetCards = site.sections.noBet.cards.map((item, index) => ({
  ...item,
  icon: index === 0 ? ShieldCheck : CheckCircle2
}));

export const worldCupMoments = site.sections.worldCup.moments;
export const worldCupBullets = site.sections.worldCup.bullets;

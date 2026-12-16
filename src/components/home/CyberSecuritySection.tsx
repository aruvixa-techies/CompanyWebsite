import {
  Activity,
  ArrowRight,
  FileCheck2,
  HardDriveDownload,
  Network,
  Radar,
  Shield,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

const SECURITY_PILLARS = [
  {
    title: 'Shield & Hardening',
    detail: 'Application, cloud IAM, MFA, and TLS configuration reviews.',
    icon: Shield,
  },
  {
    title: 'Network Governance',
    detail: 'Scoped permissions, firewall hygiene, and segmented access.',
    icon: Network,
  },
  {
    title: 'Continuous Monitoring',
    detail: 'Automated anomaly alerts and dependency vulnerability checks.',
    icon: Activity,
  },
  {
    title: 'Threat Detection',
    detail: 'Early risk identification and clear incident response playbooks.',
    icon: Radar,
  },
  {
    title: 'Encrypted Backups',
    detail: 'Off-site automated snapshots with scheduled restore verification.',
    icon: HardDriveDownload,
  },
  {
    title: 'Compliance Readiness',
    detail: 'Practical documentation and operational security standards.',
    icon: FileCheck2,
  },
];

export function CyberSecuritySection() {
  return (
    <section className="relative overflow-hidden border-y border-[#E2E8F0] bg-[#F7F9FC] py-20 sm:py-28">
      <Container className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#F97316]">
              04. Cyber Security Support
            </p>
            <h2 className="text-[clamp(1.85rem,3.6vw,3.1rem)] font-bold tracking-[-0.025em] leading-[1.1] text-[#0A1F44]">
              Enterprise-grade protection, sized for growing businesses.
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              Proactive vulnerability assessments, monitored infrastructure, and verified backup recovery—built to keep your systems resilient without slowing down your team.
            </p>
            <div className="pt-2">
              <Button to="/services/cyber-security" variant="secondary">
                <span>Explore Cyber Security</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SECURITY_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl bg-white border border-[#E2E8F0] hover:border-[#F97316]/45 p-5 transition-colors"
                    >
                      <div className="flex items-center gap-3 mb-2.5">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#F97316]/12 text-[#F97316] shrink-0">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <h3 className="text-base font-bold text-[#0A1F44]">{item.title}</h3>
                      </div>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

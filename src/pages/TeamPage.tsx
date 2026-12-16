import { useEffect, useRef, useState } from 'react';
import { Linkedin, Users, X } from 'lucide-react';
import { COMPANY } from '../config/company';
import { TEAM_MEMBERS, type TeamMember } from '../data/team';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { ConsultationBanner } from '../components/common/ConsultationBanner';
import { SeoHead } from '../components/common/SeoHead';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';

export default function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedMember && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedMember]);

  return (
    <>
      <SeoHead
        title={`Our Team – ${COMPANY.name}`}
        description="Meet the team at Aruvixa Tech Solutions or connect with us to collaborate and build together."
        path="/team"
      />

      <section className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <Container>
          <Breadcrumb items={[{ label: 'Our Team' }]} />

          <div className="max-w-3xl mb-14">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6] mb-3">
              People
            </p>
            <h1 className="text-[clamp(2.125rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1F44] dark:text-[#F8FAFC]">
              The Team Behind {COMPANY.name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Engineers, designers, digital strategists, and security specialists working together on practical technology.
            </p>
          </div>

          {TEAM_MEMBERS.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#0D1728] border border-[#E2E8F0] dark:border-white/[0.08] p-8 sm:p-14 max-w-2xl">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#3B82F6]/12 text-[#3B82F6] mb-5">
                <Users className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                Meet our team — coming soon
              </h2>
              <p className="mt-3 text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                We are currently preparing our leadership and engineering profiles. Interested in collaborating or joining our team?
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Button to="/contact" variant="primary">
                  <span>Join our team</span>
                </Button>
                <Button to="/contact" variant="secondary">
                  <span>Contact us</span>
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {TEAM_MEMBERS.map((member) => (
                  <article
                    key={member.id}
                    className="overflow-hidden rounded-2xl bg-white dark:bg-[#101C30] border border-[#E2E8F0] dark:border-white/[0.08] transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0A1F44]/[0.08]"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedMember(member)}
                      aria-label={`View ${member.name}'s profile`}
                      className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B82F6]"
                    >
                      <div className="aspect-[4/3] w-full bg-[#EAF1FC] dark:bg-[#0D1728]">
                        <img
                          src={member.photo}
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full object-contain object-center"
                        />
                      </div>
                      <div className="p-5">
                        <h2 className="text-xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
                          {member.name}
                        </h2>
                        <p className="mt-1 text-sm font-medium text-[#1664F5] dark:text-[#3B82F6]">
                          {member.role}
                        </p>
                        <p className="mt-4 text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                          View profile
                        </p>
                      </div>
                    </button>

                    {member.linkedin && (
                      <div className="px-5 pb-5">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:text-[#3B82F6]"
                        >
                          <Linkedin className="w-4 h-4" aria-hidden="true" />
                          <span>LinkedIn Profile</span>
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {selectedMember && (
                <dialog
                  ref={dialogRef}
                  aria-labelledby="team-profile-name"
                  onClose={() => setSelectedMember(null)}
                  onClick={(event) => {
                    if (event.target === event.currentTarget) {
                      dialogRef.current?.close();
                    }
                  }}
                  className="team-profile-dialog w-[min(92vw,56rem)] max-w-none max-h-[90vh] overflow-hidden rounded-3xl border border-white/10 bg-white p-0 text-left shadow-2xl dark:bg-[#101C30]"
                >
                  <div className="relative grid max-h-[90vh] overflow-y-auto md:grid-cols-2">
                    <div className="flex min-h-64 items-center justify-center bg-[#0A1F44] sm:min-h-80 md:min-h-[32rem]">
                      <img
                        src={selectedMember.photo}
                        alt={selectedMember.name}
                        className="max-h-[45vh] w-full object-contain md:max-h-[90vh]"
                      />
                    </div>
                    <div className="overflow-y-auto p-6 sm:p-9">
                      <p className="mb-3 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#1664F5] dark:text-[#3B82F6]">
                        Team profile
                      </p>
                      <h2
                        id="team-profile-name"
                        className="text-3xl font-extrabold tracking-tight text-[#0A1F44] dark:text-[#F8FAFC]"
                      >
                        {selectedMember.name}
                      </h2>
                      <p className="mt-2 text-base font-semibold text-[#1664F5] dark:text-[#3B82F6]">
                        {selectedMember.role}
                      </p>
                      <p className="mt-5 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                        {selectedMember.bio}
                      </p>
                      {selectedMember.linkedin && (
                        <a
                          href={selectedMember.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#475569] dark:text-[#94A3B8] hover:text-[#3B82F6]"
                        >
                          <Linkedin className="h-4 w-4" aria-hidden="true" />
                          <span>LinkedIn Profile</span>
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => dialogRef.current?.close()}
                      aria-label="Close profile"
                      className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0A1F44] shadow transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </dialog>
              )}
            </>
          )}
        </Container>
      </section>

      <ConsultationBanner />
    </>
  );
}

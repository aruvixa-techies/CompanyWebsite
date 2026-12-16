import { ArrowLeft } from 'lucide-react';
import { COMPANY } from '../config/company';
import { SeoHead } from '../components/common/SeoHead';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title={`Page Not Found – ${COMPANY.name}`}
        description="The page you are looking for could not be found."
        path="/404"
      />
      <section className="py-24 sm:py-32">
        <Container className="max-w-xl text-center space-y-5">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#3B82F6]">
            404 · Not Found
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A1F44] dark:text-[#F8FAFC]">
            This page doesn&apos;t exist.
          </h1>
          <p className="text-base text-[#475569] dark:text-[#94A3B8]">
            The link may have moved or been mistyped. Return home or reach out directly.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Button to="/" variant="primary">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Button>
            <Button to="/contact" variant="secondary">
              <span>Get in Touch</span>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

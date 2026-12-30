import { Home, ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found — CircleNest" description="The requested page could not be found." />
      <section className="py-24 sm:py-32 bg-[#FAF9FD]">
        <Container className="max-w-xl text-center">
          <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-[26px] bg-gradient-brand text-2xl font-extrabold text-white shadow-[0_18px_40px_-12px_rgba(112,71,215,0.5)]">
            404
          </div>
          <h1 className="mt-7 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#171522]">
            Page not found
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#6D687C]">
            The page you’re looking for doesn’t exist or may have moved. Head back to the
            CircleNest homepage or explore our features.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Button to="/" size="lg">
              <Home className="h-4 w-4" />
              Back to Home
            </Button>
            <Button to="/features" variant="secondary" size="lg">
              Explore Features
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

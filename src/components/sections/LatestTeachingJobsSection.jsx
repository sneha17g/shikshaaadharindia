import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock3,
  IndianRupee,
  MapPin,
} from 'lucide-react';
import { TEACHING_JOBS } from '../../data/siteData';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

export function LatestTeachingJobsSection() {
  const [appliedIds, setAppliedIds] = useState([]);
  const trackRef = useRef(null);
  const dragRef = useRef({ startX: 0, startScrollLeft: 0, moved: false });
  const pauseAutoRef = useRef(0);
  const jobs = TEACHING_JOBS;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || jobs.length < 2) return undefined;

    const timer = window.setInterval(() => {
      if (Date.now() < pauseAutoRef.current || dragRef.current.moved) return;
      const atLastJob = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      const slideWidth =
        track.querySelector('[data-job-slide]')?.getBoundingClientRect().width ||
        track.clientWidth;
      track.scrollTo({
        left: atLastJob ? 0 : Math.min(track.scrollLeft + slideWidth, track.scrollWidth - track.clientWidth),
        behavior: 'smooth',
      });
    }, 5000);

    return () => window.clearInterval(timer);
  }, [jobs.length]);

  const startInteraction = (event) => {
    pauseAutoRef.current = Date.now() + 5000;
    if (
      event.pointerType !== 'mouse' ||
      event.button !== 0 ||
      event.target.closest('button, a')
    ) return;
    dragRef.current = {
      startX: event.clientX,
      startScrollLeft: trackRef.current?.scrollLeft || 0,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveInteraction = (event) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const distance = event.clientX - dragRef.current.startX;
    if (Math.abs(distance) > 4) dragRef.current.moved = true;
    if (dragRef.current.moved && trackRef.current) {
      trackRef.current.scrollLeft = dragRef.current.startScrollLeft - distance;
    }
  };

  const endInteraction = (event) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 0);
  };

  const toggleApply = (id) => {
    setAppliedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Careers"
        accent="gold"
        title="Latest Teaching Jobs"
        subtitle="Schools, coaching centres, and IT institutes are actively hiring across India."
        action={
          <Link to="/jobs">
            <Button variant="outline" size="sm" className="rounded-full">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      <div
        ref={trackRef}
        className="mt-8 flex snap-x snap-mandatory touch-pan-x cursor-grab overflow-x-auto rounded-3xl scroll-smooth pb-3 active:cursor-grabbing [scroll-snap-stop:always] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Latest teaching jobs carousel"
        onPointerDown={startInteraction}
        onPointerMove={moveInteraction}
        onPointerUp={endInteraction}
        onPointerCancel={endInteraction}
      >
        {jobs.map((job) => {
          const isApplied = appliedIds.includes(job.id);
          return (
            <Card key={job.id} data-job-slide className="flex-[0_0_100%] snap-start !overflow-hidden !rounded-3xl !border-white/10 !bg-[#122b5d] !p-0 !shadow-xl">
              <div className="grid min-h-[300px] md:grid-cols-[minmax(0,1fr)_280px]">
                <div className="flex flex-col bg-gradient-to-br from-[#1b3e73] to-[#122b5d] p-5 text-white sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-orange-300/25 bg-orange-400/10 px-3 py-1.5 text-[11px] font-bold text-orange-200">{job.jobType}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/70">
                      <Clock3 className="h-3.5 w-3.5" />
                      {job.posted}
                    </span>
                  </div>

                  <h3 className="mt-5 max-w-3xl font-heading text-xl font-extrabold leading-tight tracking-tight text-white sm:text-2xl lg:text-3xl">
                    {job.title}
                  </h3>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f36e13] text-white shadow-sm"><Building2 className="h-5 w-5" /></span>
                    <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wider text-white/55">Hiring institute</p><p className="mt-0.5 text-sm font-bold text-white">{job.institute}</p></div>
                  </div>

                  <div className="mt-auto grid gap-2.5 border-t border-white/15 pt-5 sm:grid-cols-3 sm:gap-3 sm:pt-6">
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3.5">
                      <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-white/55">
                        <MapPin className="h-3.5 w-3.5 text-orange-300" /> Location
                      </span>
                      <span className="mt-1.5 block text-sm font-bold text-white">{job.city}</span>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3.5">
                      <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-white/55">
                        <Briefcase className="h-3.5 w-3.5 text-orange-300" /> Experience
                      </span>
                      <span className="mt-1.5 block text-sm font-bold text-white">{job.experience}</span>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3.5">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-white/55">Teaching mode</span>
                      <span className="mt-1.5 block text-sm font-bold text-white">{job.mode}</span>
                    </div>
                  </div>
                </div>

                <div className="relative isolate flex flex-col justify-center overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#142c5b] to-[#0c1d42] p-5 text-white md:border-l md:border-t-0 sm:p-7">
                  <span aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 -z-10 h-44 w-44 rounded-full border-[24px] border-white/[0.04]" />
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-48 w-48 rounded-full bg-[#f36e13]/15 blur-2xl" />
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/65">Monthly salary</p>
                  <p className="mt-3 flex flex-wrap items-center gap-1.5 text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">
                    <IndianRupee className="h-5 w-5 text-[#ff9a3d]" />
                    {job.salary}
                  </p>
                  <p className="mt-2 text-xs text-white/65">Salary shared by the employer</p>
                  <Button
                    size="md"
                    variant={isApplied ? 'outline' : 'primary'}
                    className={`mt-6 w-full rounded-xl ${isApplied ? '!border-white/30 !bg-white/10 !text-white hover:!bg-white/15' : '!bg-[#f36e13] !text-white hover:!bg-[#e66008]'}`}
                    onClick={() => toggleApply(job.id)}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Applied
                      </>
                    ) : (
                      <>Apply Now <ArrowRight className="h-4 w-4" /></>
                    )}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

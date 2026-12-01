
'use client';

import Image from 'next/image';
import PaperMotionThumbnail from '@/components/publications/PaperMotionThumbnail';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';
import { useLocaleStore } from '@/lib/stores/localeStore';
import { publicationStatus } from '@/lib/publicationStatus';
import { researchPapers } from '@/data/researchPapers';

interface Props {
  publications: Publication[];
  title?: string;
  enableOnePageMode?: boolean;
}

export default function SelectedPublications({
  publications,
  title,
  enableOnePageMode = false,
}: Props) {
  const messages = useMessages();
  const zh = useLocaleStore((s) => s.locale) === 'zh';

  const meta = new Map(researchPapers.map((p) => [p.bibkey, p]));

  // Prioritize the NeurIPS paper on the homepage.
  // Preserve the original relative order of all other papers.
  const getPriority = (pub: Publication) => {
    if (pub.id === 'causal') return 3;
    if (pub.id === 'rcfa') return 2;

    if (
      /neurips|neural information processing systems/i.test(
        pub.venue ?? ''
      )
    ) {
      return 1;
    }

    return 0;
  };

  const orderedPublications = [...publications].sort(
    (a, b) => getPriority(b) - getPriority(a)
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-2xl font-serif font-bold text-primary">
          {title || messages.home.selectedPublications}
        </h2>

        <Link
          className="text-sm font-semibold text-violet-700 dark:text-violet-200 hover:underline"
          href={enableOnePageMode ? '#publications' : '/publications/'}
        >
          {messages.home.viewAll} →
        </Link>
      </div>

      {orderedPublications.map((pub) => {
        const p = meta.get(pub.id);

        return (
          <article
            key={pub.id}
            className="flex gap-3 items-start rounded-2xl border border-violet-200/70 dark:border-violet-400/25 bg-[#fffcff] dark:bg-[#352749] p-3.5 hover:border-violet-400 hover:shadow-lg transition-all"
          >
            <div className="relative hidden sm:block shrink-0 w-24 h-20 rounded-lg overflow-hidden bg-violet-100 dark:bg-violet-800">
              {['P1', 'P2', 'P3', 'P4'].includes(p?.id ?? '') ? (
                <PaperMotionThumbnail paperId={p?.id ?? ''} />
              ) : (
                <Image
                  src={
                    p?.preview ||
                    '/papers/P1-figure1-placeholder.svg'
                  }
                  alt="Research paper preview"
                  fill
                  sizes="100px"
                  className="object-cover"
                  unoptimized
                />
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap gap-1.5">
                <span className="text-[10px] font-semibold text-violet-700 dark:text-violet-200 rounded-full bg-violet-100 dark:bg-violet-500/20 px-2 py-1">
                  {publicationStatus(pub.status, zh)}
                </span>

                <span className="text-[10px] text-neutral-500 px-1 py-1">
                  {pub.year}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-semibold leading-snug text-primary">
                <Link href={`/publications/#paper-${pub.id}`} className="hover:underline">{pub.title}</Link>
              </h3>

              <p className="text-xs text-neutral-500 dark:text-neutral-300">
                {pub.venue}
              </p>

              <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2">
                {zh ? p?.summaryZh : p?.summary}
              </p>
              {p?.collaboration && <p className="text-[11px] leading-5 text-neutral-500 dark:text-neutral-400">{zh ? p.collaborationZh : p.collaboration}</p>}
              {(p?.id === 'P4' || p?.id === 'P5') && <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[11px] font-semibold text-violet-700 dark:text-violet-200">
                {[
                  {label: 'NeurIPS', href: p.conferencePage},
                  {label: 'OpenReview', href: p.conferencePage ? p.url : undefined},
                  {label: 'arXiv', href: p.arxiv},
                  {label: 'PDF', href: p.pdf},
                  {label: zh ? '项目主页' : 'Project', href: p.project},
                  {label: zh ? '研究海报' : 'Poster', href: p.poster},
                  {label: zh ? '演示文稿' : 'Slides', href: p.slides},
                  {label: 'Code', href: p.code},
                  {label: zh ? '交互实验' : 'Live Demo', href: p.demo},
                ].filter(item => item.href).map(item => <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.label} ↗</a>)}
              </div>}
            </div>
          </article>
        );
      })}
    </motion.section>
  );
}

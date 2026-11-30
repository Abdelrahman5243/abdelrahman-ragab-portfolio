// Shimmer skeletons shared by every loading state. They mirror the layout of
// the real content (same spacing, grid and aspect ratios) so nothing jumps
// when the content arrives.

export const Skeleton = ({ className = "", style }) => (
  <div className={`shimmer ${className}`} style={style} aria-hidden="true" />
);

// Wraps a skeleton so screen readers announce a single "Loading" status.
const Loading = ({ children, className = "" }) => (
  <div role="status" aria-live="polite" aria-busy="true" className={className}>
    <span className="sr-only">Loading…</span>
    {children}
  </div>
);

const SectionTitle = () => (
  <div className="flex items-center gap-4 mb-14">
    <Skeleton className="w-8 h-8 rounded-md" />
    <Skeleton className="h-9 sm:h-10 w-48 sm:w-64" />
  </div>
);

const TextLines = ({ lines = 3, className = "" }) => (
  <div className={`flex flex-col gap-2.5 ${className}`}>
    {Array.from({ length: lines }, (_, i) => (
      <Skeleton key={i} className={`h-4 ${i === lines - 1 ? "w-2/3" : "w-full"}`} />
    ))}
  </div>
);

export const ProjectCardSkeleton = () => (
  <div className="flex flex-col h-full overflow-hidden rounded-2xl border border-light-border dark:border-dark-border bg-light-secondary/90 dark:bg-dark-secondary/90">
    <Skeleton className="w-full h-40 sm:h-48 md:h-56 lg:h-64 rounded-none" />
    <div className="flex flex-col flex-1 p-5">
      <Skeleton className="h-7 w-3/4" />
      <TextLines lines={2} className="mt-3" />
      <div className="flex gap-1.5 mt-4">
        <Skeleton className="h-6 w-16 rounded-md" />
        <Skeleton className="h-6 w-20 rounded-md" />
        <Skeleton className="h-6 w-14 rounded-md" />
      </div>
      <div className="flex items-center justify-between mt-9">
        <Skeleton className="w-9 h-9 rounded-full" />
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  </div>
);

export const ProjectsSkeleton = ({ count = 6 }) => (
  <Loading className="w-full my-16">
    <SectionTitle />
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, i) => (
        <ProjectCardSkeleton key={i} />
      ))}
    </div>
  </Loading>
);

// Timeline-style list used for Experience / Education.
export const ListSectionSkeleton = ({ rows = 3 }) => (
  <Loading className="w-full my-16">
    <SectionTitle />
    <div className="flex flex-col gap-6">
      {Array.from({ length: rows }, (_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-light-border dark:border-dark-border p-5 sm:p-6"
        >
          <div className="flex items-center gap-4">
            <Skeleton className="w-12 h-12 rounded-xl shrink-0" />
            <div className="flex-1 flex flex-col gap-2">
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
          <TextLines lines={3} className="mt-5" />
        </div>
      ))}
    </div>
  </Loading>
);

export const ChipsSectionSkeleton = () => (
  <Loading className="w-full my-16">
    <SectionTitle />
    <div className="flex flex-wrap gap-3">
      {Array.from({ length: 18 }, (_, i) => (
        <Skeleton
          key={i}
          className="h-10 rounded-full"
          style={{ width: `${72 + ((i * 37) % 70)}px` }}
        />
      ))}
    </div>
  </Loading>
);

export const ArticleRowSkeleton = () => (
  <div className="grid grid-cols-[auto_minmax(0,1fr)] sm:grid-cols-[auto_minmax(0,1fr)_auto] gap-x-4 sm:gap-x-6 items-center p-5 sm:p-6">
    <Skeleton className="w-24 sm:w-40 md:w-52 aspect-[40/21] rounded-lg" />
    <div className="flex flex-col gap-2">
      <Skeleton className="h-3 w-28" />
      <Skeleton className="h-5 w-4/5" />
      <Skeleton className="hidden sm:block h-4 w-3/5" />
    </div>
    <Skeleton className="hidden sm:block h-7 w-20 rounded-full" />
  </div>
);

export const ArticleListSkeleton = ({ rows = 2 }) => (
  <Loading className="w-full my-16">
    <div className="flex items-center gap-4 mb-8">
      <Skeleton className="w-8 h-8 rounded-md" />
      <Skeleton className="h-9 w-48" />
    </div>
    <div className="rounded-2xl border border-light-border dark:border-dark-border divide-y divide-light-border dark:divide-dark-border overflow-hidden">
      {Array.from({ length: rows }, (_, i) => (
        <ArticleRowSkeleton key={i} />
      ))}
    </div>
  </Loading>
);

export const ArticlePageSkeleton = () => (
  <Loading className="py-10 grid grid-cols-1 lg:grid-cols-[calc(100%-420px)_400px] gap-8">
    <div>
      <Skeleton className="w-full rounded-xl mb-8 aspect-[3/2] sm:aspect-[16/7] lg:aspect-[1200/500]" />
      <Skeleton className="h-10 w-4/5" />
      <Skeleton className="h-10 w-1/2 mt-3" />
      <div className="flex gap-2 mt-6">
        <Skeleton className="h-7 w-16 rounded-full" />
        <Skeleton className="h-7 w-20 rounded-full" />
        <Skeleton className="h-7 w-14 rounded-full" />
      </div>
      <div className="divider mt-10" />
      <TextLines lines={5} className="mt-8" />
      <Skeleton className="h-7 w-2/5 mt-10" />
      <TextLines lines={4} className="mt-5" />
      <Skeleton className="w-full h-40 mt-8 rounded-xl" />
    </div>
    <div className="hidden lg:flex flex-col gap-3 sticky top-24 self-start">
      <Skeleton className="h-6 w-1/3 mb-2" />
      {Array.from({ length: 6 }, (_, i) => (
        <Skeleton key={i} className={`h-4 ${i % 2 ? "w-2/3 ms-4" : "w-4/5"}`} />
      ))}
    </div>
  </Loading>
);

export const ProjectDetailsSkeleton = () => (
  <Loading className="my-6 sm:my-8">
    <Skeleton className="h-11 w-28 rounded-full mb-8" />
    <Skeleton className="w-full aspect-video md:min-h-[400px] rounded-lg" />
    <div className="flex gap-3 mt-4">
      {Array.from({ length: 4 }, (_, i) => (
        <Skeleton key={i} className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg" />
      ))}
    </div>
    <Skeleton className="h-10 w-2/3 mt-8" />
    <TextLines lines={4} className="mt-6" />
  </Loading>
);

// Generic page fallback while a route's code chunk downloads.
export const PageSkeleton = () => (
  <Loading className="w-full my-16">
    <SectionTitle />
    <Skeleton className="w-full h-64 rounded-2xl" />
    <TextLines lines={4} className="mt-8" />
  </Loading>
);

export default Skeleton;

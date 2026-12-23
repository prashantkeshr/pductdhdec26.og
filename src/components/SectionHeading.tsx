export default function SectionHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <h2 className="text-balance font-headline text-headline-m text-on-surface md:text-headline">{title}</h2>
      <p className="text-pretty text-body-lg text-on-surface-variant">{children}</p>
    </div>
  );
}

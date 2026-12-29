export const SectionTitle = ({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) => (
  <div className="flex items-center justify-between gap-3">
    <h3 className="text-base font-bold text-slate-950">{title}</h3>
    {children}
  </div>
);
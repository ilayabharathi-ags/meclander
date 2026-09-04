import { Awards } from "@/components/ui/award";

export function Component() {
  return (
    <section className="flex min-h-[520px] w-full items-center justify-center bg-white px-[var(--mec-page-gutter)] py-16">
      <Awards
        variant="stamp"
        title="Excellence Award"
        subtitle="Outstanding Performance"
        recipient="Ali Imam"
        date="June 2025"
      />
    </section>
  );
}

export default Component;

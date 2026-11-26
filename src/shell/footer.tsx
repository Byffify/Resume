export function Footer({ updatedLabel }: { updatedLabel: string }) {
  return (
    <footer className="column mt-10 pb-10 md:mt-12 md:pb-14">
      <p className="border-t border-line pt-6 text-sm leading-normal text-muted">{updatedLabel}</p>
    </footer>
  );
}

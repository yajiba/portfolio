export function Headline({ lines }: { lines: readonly [string, string] }) {
  return (
    <h1 className="text-display font-normal">
      <span className="block max-w-[5em]">{lines[0]}</span>{" "}
      <em className="block font-editorial text-[0.95833em] leading-none font-normal tracking-[-0.06em] text-accent">
        {lines[1]}
      </em>
    </h1>
  );
}

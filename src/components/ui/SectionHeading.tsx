type SectionHeadingProps = {
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const titleClass =
    tone === "dark"
      ? "text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
      : "text-3xl font-bold tracking-tight text-white sm:text-4xl";

  const descriptionClass =
    tone === "dark"
      ? "mt-4 text-base leading-7 text-gray-600"
      : "mt-4 text-base leading-7 text-gray-600";

  return (
    <div className="max-w-3xl">
      <h2 className={titleClass}>{title}</h2>
      {description ? <p className={descriptionClass}>{description}</p> : null}
    </div>
  );
}

type NameWithCapitalAProps = {
  name: string;
  className?: string;
};

export default function NameWithCapitalA({ name, className }: NameWithCapitalAProps) {
  return (
    <span className={className}>
      <span className="name-initial-a">{name.charAt(0)}</span>
      {name.slice(1)}
    </span>
  );
}

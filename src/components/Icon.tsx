import { ICON_PATHS, type IconName } from '~/lib/icons';

type Props = {
  name: IconName;
  className?: string;
  size?: number;
  'aria-label'?: string;
};

export function Icon({ name, className, size = 24, 'aria-label': ariaLabel }: Props) {
  const paths = ICON_PATHS[name];
  const labelled = Boolean(ariaLabel);
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      aria-label={ariaLabel}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

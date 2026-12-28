interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = 'w-8 h-8' }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="32" height="32" rx="7" fill="#1E3F66" />
      <path
        d="M6.2 22.8L10.4 9.5L14.6 22.8M7.6 18.7H13.2"
        stroke="#FFFFFF"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.2 22.8V9.5H22.1C24.3 9.5 25.6 10.9 25.6 13.1C25.6 15.3 24.3 16.7 22.1 16.7H18.2"
        stroke="#FFFFFF"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface KaoinAILogoProps {
  className?: string
  markClassName?: string
  textClassName?: string
}

export default function KaoinAILogo({
  className = 'inline-flex items-center gap-2.5',
  markClassName = 'w-8 h-8 sm:w-9 sm:h-9 shrink-0',
  textClassName = 'text-xl sm:text-[22px] font-extrabold tracking-tight leading-none',
}: KaoinAILogoProps) {
  return (
    <span className={className}>
      {/* Deep-purple rounded square with white calligraphic kappa (κ) mark */}
      <svg
        className={markClassName}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="60" height="60" rx="14" fill="#4A186D" />
        <path
          d="M17.5 23.2C18.8 20.4 21.8 18.8 24.4 19.6C25.8 20.1 26.2 21.6 25.4 24.2L21.3 39.2C20.6 41.7 21.2 43.2 23.2 42.8C24.8 42.4 26.3 40.9 27.6 38.8M24.2 31.8C28.8 26.4 35.6 19.2 41.8 19.2C45.3 19.2 47.4 21.1 47.2 23.4C47 25.4 45.2 26.6 43.4 26.2C41.8 25.8 41.2 24.2 41.8 22.8M27.4 29.8C30.4 33.4 33.4 40.8 38.2 43.2C41.8 45 45.8 43.6 48.2 39.8"
          stroke="#FFFFFF"
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Wordmark adapting cleanly between Light Mode (#0F172A) and Dark Mode (#F8FAFC) */}
      <span className={textClassName}>
        <span className="text-[#0F172A] dark:text-[#F8FAFC]">Kaoin</span>
        <span className="text-[#4A186D] dark:text-purple-400">AI</span>
      </span>
    </span>
  )
}

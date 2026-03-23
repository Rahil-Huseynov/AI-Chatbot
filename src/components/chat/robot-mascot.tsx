interface RobotMascotProps {
  className?: string
}

export function RobotMascot({ className }: RobotMascotProps) {
  return (
    <div className={className}>
      <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="210" rx="50" ry="10" fill="#d1d5db" opacity="0.5" />
        
        <rect x="75" y="170" width="12" height="35" rx="6" fill="#e5e7eb" />
        <rect x="113" y="170" width="12" height="35" rx="6" fill="#e5e7eb" />
        <ellipse cx="81" cy="205" rx="10" ry="5" fill="#9ca3af" />
        <ellipse cx="119" cy="205" rx="10" ry="5" fill="#9ca3af" />
        
        <rect x="60" y="100" width="80" height="75" rx="15" fill="#f3f4f6" />
        <rect x="65" y="105" width="70" height="65" rx="12" fill="#e5e7eb" />
        <circle cx="85" cy="130" r="8" fill="#3b82f6" opacity="0.3" />
        <circle cx="115" cy="130" r="8" fill="#3b82f6" opacity="0.3" />
        <rect x="80" y="150" width="40" height="10" rx="5" fill="#d1d5db" />
        
        <rect x="35" y="110" width="25" height="10" rx="5" fill="#e5e7eb" />
        <rect x="140" y="110" width="25" height="10" rx="5" fill="#e5e7eb" />
        <circle cx="30" cy="115" r="8" fill="#f3f4f6" />
        <circle cx="170" cy="115" r="8" fill="#f3f4f6" />
        
        <rect x="155" y="100" width="30" height="40" rx="3" fill="#ef4444" />
        <rect x="158" y="103" width="24" height="34" rx="2" fill="#fef2f2" />
        <line x1="163" y1="110" x2="178" y2="110" stroke="#e5e7eb" strokeWidth="2" />
        <line x1="163" y1="118" x2="178" y2="118" stroke="#e5e7eb" strokeWidth="2" />
        <line x1="163" y1="126" x2="175" y2="126" stroke="#e5e7eb" strokeWidth="2" />
        
        <rect x="55" y="30" width="90" height="70" rx="20" fill="#f3f4f6" />
        <rect x="60" y="35" width="80" height="60" rx="17" fill="#e5e7eb" />
        
        <rect x="65" y="50" width="70" height="25" rx="12" fill="#1e3a5f" />
        <rect x="70" y="55" width="25" height="15" rx="7" fill="#3b82f6" />
        <rect x="105" y="55" width="25" height="15" rx="7" fill="#3b82f6" />
        <circle cx="80" cy="62" r="4" fill="#93c5fd" />
        <circle cx="115" cy="62" r="4" fill="#93c5fd" />
        
        <rect x="97" y="15" width="6" height="20" fill="#d1d5db" />
        <circle cx="100" cy="12" r="8" fill="#3b82f6" />
        <circle cx="100" cy="12" r="4" fill="#93c5fd" />
        
        <path d="M45 55 Q45 30 100 30 Q155 30 155 55" stroke="#0ea5e9" strokeWidth="8" fill="none" />
        <ellipse cx="45" cy="60" rx="12" ry="15" fill="#0ea5e9" />
        <ellipse cx="155" cy="60" rx="12" ry="15" fill="#0ea5e9" />
        <ellipse cx="45" cy="60" rx="8" ry="10" fill="#0284c7" />
        <ellipse cx="155" cy="60" rx="8" ry="10" fill="#0284c7" />
      </svg>
    </div>
  )
}

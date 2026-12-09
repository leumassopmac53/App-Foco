function Coin({size = '100%'}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="5 5 90 90"
      width={size}
      height={size}
    >
      <defs>
        <linearGradient id="coinFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF49A" />
          <stop offset="45%" stopColor="#FFD83D" />
          <stop offset="100%" stopColor="#F5A900" />
        </linearGradient>

        <linearGradient id="coinSide" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EFA900" />
          <stop offset="100%" stopColor="#B96B00" />
        </linearGradient>

        <linearGradient id="letterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF9A32" />
          <stop offset="100%" stopColor="#E65A00" />
        </linearGradient>
      </defs>

      {/* Sombra */}
      <ellipse cx="50" cy="82" rx="36" ry="9" fill="#000" opacity=".2" />

      {/* Lateral 3D */}
      <path
        d="M10 43 A40 40 0 0 0 90 43 L90 55 A40 40 0 0 1 10 55 Z"
        fill="url(#coinSide)"
      />

      {/* Face da moeda */}
      <circle
        cx="50"
        cy="43"
        r="40"
        fill="url(#coinFace)"
        stroke="#D68B00"
        strokeWidth="2"
      />

      {/* Borda interna */}
      <circle
        cx="50"
        cy="43"
        r="33"
        fill="none"
        stroke="#FFF0A0"
        strokeWidth="2.5"
        opacity=".8"
      />

      {/* Letra P */}
      <text
        x="50"
        y="57"
        textAnchor="middle"
        fontSize="43"
        fontWeight="900"
        fontFamily="Arial, sans-serif"
        fill="url(#letterGradient)"
        stroke="#C84C00"
        strokeWidth="1"
        paintOrder="stroke"
      >
        P
      </text>

      {/* Reflexo */}
      <path
        d="M25 20 Q38 10 53 12"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".55"
      />
    </svg>
  )
}

export default Coin

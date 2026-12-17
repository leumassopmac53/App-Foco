
function IconMarket({ color = '#2563EB'}) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 100 100'
      width='100%'
      height='100%'
      fill='none'
    >
      <g
        stroke={color}
        strokeWidth='4'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        {/* Alça */}
        <path
          d='M35 35 V25
             A15 15 0 0 1 65 25
             V35'
        />

        {/* Corpo da sacola */}
        <rect
          x='15'
          y='32'
          width='70'
          height='58'
          rx='10'
          ry='10'
        />

        {/* Detalhes superiores */}
        <path d='M35 32 V42' />
        <path d='M65 32 V42' />
      </g>
    </svg>
  )
}

export default IconMarket

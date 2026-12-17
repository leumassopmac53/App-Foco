
function IconTask({ color = '#2563EB'}) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 100 100'
      width='100%'
      height='100%'
      fill='none'
    >
      <rect
        x='10'
        y='10'
        width='80'
        height='80'
        rx='10'
        ry='10'
        stroke={color}
        strokeWidth='4'
      />

      <path
        d='M35 15 V8 A5 5 0 0 1 45 8 V15
           M55 15 V8 A5 5 0 0 1 65 8 V15'
        stroke={color}
        strokeWidth='4'
        fill='none'
      />

      <g
        stroke={color}
        strokeWidth='4'
        strokeLinecap='round'
      >
        <line x1='30' y1='35' x2='70' y2='35' />
        <line x1='30' y1='50' x2='70' y2='50' />
        <line x1='30' y1='65' x2='70' y2='65' />
      </g>
    </svg>
  )
}

export default IconTask

import React from 'react'
import Texto from './Texto'

const buttonVariants = {
  default: 'bg-slate-950',
  primary: 'bg-fuchsia-950',
  secondary: 'bg-cyan-950'
}

export default function Button({
  variant = 'default',
  className = '',
  children,
  ...props
}) {
  return (
    <Texto
      as="button"
      variant="heading"
      className={`
        flex items-center justify-center
        rounded-xl p-3 cursor-pointer
        text-[var(--text)]
        bg-[linear-gradient(var(--gradient))]
        hover:bg-[linear-gradient(var(--gradient-hover))]
        shadow-[var(--shadow)]
        ${buttonVariants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </Texto>
  )
}

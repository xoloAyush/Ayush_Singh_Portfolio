const Word = ({ children, size }) => (
  <h1
    data-text={children}
    className={`outline-word ${size} font-anta leading-[0.9]`}
  >
    {children}
  </h1>
)

const Landing = () => {
  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center gap-7 md:gap-8 px-4">
      <Word size="text-[clamp(2.2rem,13vw,8rem)]">AI / ML</Word>
      <Word size="text-[clamp(2.2rem,12vw,9rem)]">FULL-STACK</Word>
      <Word size="text-[clamp(2.2rem,13vw,8rem)]">DEVELOPER</Word>
    </div>
  )
}

export default Landing
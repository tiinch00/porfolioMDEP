const MagicButton = ({ tittle, icon, handleClick, href }) => {
  const className =
    'relative inline-flex h-12 w-full overflow-hidden rounded-lg p-[1px] focus:outline-none md:w-56 md:mt-6';

  const inner = (
    <>
      <span className='absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]' />
      <span className='inline-flex gap-2 h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-7 py-1 text-sm font-medium text-white backdrop-blur-3xl'>
        {tittle} {icon}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} download className={className}>
        {inner}
      </a>
    );
  }

  return (
    <button onClick={handleClick} className={className}>
      {inner}
    </button>
  );
};

export default MagicButton;

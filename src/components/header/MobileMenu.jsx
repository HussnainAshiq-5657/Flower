import HeaderData from './headerData';
import Icons from './Icons';
function MobileMenu({ setOpen }) {
  return (
    <>
      <div className="md:hidden items-center justify-center flex flex-col gap-8 my-4 p-5">
        <HeaderData onclick={() => setOpen(false)} className="gap-4"/>
        <Icons className="flex gap-4"/>
      </div>
    </>
  );
}

export default MobileMenu;

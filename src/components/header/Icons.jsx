import { CiSearch } from 'react-icons/ci';
import { CiHeart } from 'react-icons/ci';
import { FaPerson } from 'react-icons/fa6';
import { FaCartArrowDown } from 'react-icons/fa';

function Icons({className}) {
  return (
    <>
      <div className={`${className}`}>
        <CiSearch className="text-xl font-bold cursor-pointer" />
      </div>
    </>
  );
}

export default Icons;




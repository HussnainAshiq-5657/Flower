import img1 from '../assets/1.jpg';
import img2 from '../assets/2.png';
import img3 from '../assets/3.jpg';
import img4 from '../assets/4.jpg';
import img5 from '../assets/5.jpg';
import img6 from '../assets/6.png';
import img7 from '../assets/7.jpg';
import img8 from '../assets/8.png';
import img9 from '../assets/9.jpg';

const products = [
  { id: 1, img: img1, name: 'Eternal Elegance', price: '999 PKR' },
  { id: 2, img: img2, name: 'Dazzling Dreams', price: '1499 PKR' },
  { id: 3, img: img3, name: 'Serenity Blooms', price: '1099 PKR' },
  { id: 4, img: img4, name: 'Scented Splendor', price: '999 PKR' },
  { id: 5, img: img5, name: 'Harmony Bouquet', price: '1799 PKR' },
  { id: 6, img: img6, name: 'Petals of Joy', price: '1399 PKR' },
  { id: 7, img: img7, name: 'Radiant Rhapsody', price: '999 PKR' },
  { id: 8, img: img8, name: 'Burst of Bliss', price: '999 PKR' },
  { id: 9, img: img9, name: 'Enchanting Oasis', price: '3999 PKR' },
];

function Catalog() {
  return (
    <>
      {/* Header */}
      <div className="w-4/5 mx-auto px-2">
        <p className="text-gray-500 mt-8">Home &gt; Catalog</p>
        <h1 className="text-4xl mt-5">Catalog</h1>
      </div>

      {/* First Grid */}
      <div className="w-4/5 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 py-8">
        {products.slice(0, 3).map((item) => (
          <div key={item.id} className="group cursor-pointer">
            <div className="overflow-hidden rounded-xl shadow-md">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-64 sm:h-72 md:h-80 object-cover group-hover:scale-110 transition duration-300"
              />
            </div>
            <div className="flex justify-between mt-2 px-1 text-sm sm:text-base">
              <p>{item.name}</p>
              <p className="font-medium">{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Section (Big + 2 small) */}
      <div className="w-4/5 mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 py-6">
        {/* LEFT (2 images) */}
        <div className="grid grid-rows-1 gap-4">
          {products.slice(7, 9).map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl shadow-md">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-90 object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <div className="flex justify-between mt-1 px-1 text-sm">
                <p>{item.name}</p>
                <p>{item.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT BIG */}
        <div className="group cursor-pointer">
          <div className="overflow-hidden rounded-xl shadow-md h-full">
            <img
              src={products[0].img}
              alt={products[0].name}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
            />
          </div>
          <div className="flex justify-between mt-2 px-1 text-sm">
            <p>{products[0].name}</p>
            <p>{products[0].price}</p>
          </div>
        </div>
      </div>

      {/* Last Grid */}
      <div className="w-4/5 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 py-8">
        {products.slice(3, 6).map((item) => (
          <div key={item.id} className="group cursor-pointer">
            <div className="overflow-hidden rounded-xl shadow-md">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-64 sm:h-72 md:h-80 object-cover group-hover:scale-110 transition duration-300"
              />
            </div>
            <div className="flex justify-between mt-2 px-1 text-sm">
              <p>{item.name}</p>
              <p>{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Catalog;

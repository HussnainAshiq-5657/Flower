import img1 from '../assets/car flower.jpg';
import heart from '../assets/heart.jpg';
import image from '../assets/image.png';
import booque from '../assets/booque.jpg';
import img01 from '../assets/01.png';
import img2 from '../assets/02.jpg';
import img3 from '../assets/03.jpg';
function About() {
  return (
    <>
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 flex flex-col gap-8">
        <h1 className="text-3xl md:text-4xl font-semibold text-center md:text-left">
          About Project
        </h1>

        <p className="text-gray-600 text-base md:text-lg leading-relaxed text-center md:text-left max-w-3xl">
          Bloom Heaven - where nature's beauty becomes captivating floral artistry, expressing love,
          joy, and celebration through exquisite arrangements.
        </p>

        <div className="overflow-hidden rounded-xl shadow-md group w-1/3">
          <img
            src={img1}
            alt="Flower"
            className="w-full h-64 sm:h-72 md:h-96 object-cover group-hover:scale-105 transition duration-300"
          />
        </div>
      </div>

      {/* Second Div */}

      <div className="bg-[#f7f3ef] min-h-screen py-12 px-6 my-10">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-serif mb-12">Moodboard</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            <div className="md:row-span-2">
              <img
                src={heart}
                alt="flower"
                className="w-full h-full object-cover rounded-lg shadow-md"
              />
            </div>

            <div className="flex items-center text-sm text-gray-700 leading-relaxed px-2">
              Fresh flowers, beautifully arranged to bring joy to every moment. From celebrations to
              simple gestures, we deliver nature’s beauty with love and care.
            </div>

            <div>
              <img
                src={booque}
                alt="flower"
                className="w-full h-full object-cover rounded-lg shadow-md"
              />
            </div>

            <div>
              <img
                src={image}
                alt="flower"
                className="w-full h-full object-cover rounded-lg shadow-md"
              />
            </div>

            <div>
              <img
                src={img01}
                alt="flower"
                className="w-full h-full object-cover rounded-lg shadow-md"
              />
            </div>

            <div>
              <img
                src={img2}
                alt="flower"
                className="w-full h-full object-cover rounded-lg shadow-md"
              />
            </div>

            <div className="md:row-span-2">
              <img
                src={img3}
                alt="flower"
                className="w-full h-full object-cover rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;

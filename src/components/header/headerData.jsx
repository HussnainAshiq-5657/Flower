import { NavLink } from 'react-router';

function HeaderData({ className }) {
  const HeaderData = [
    { id: 1, name: 'Home', link: '/' },
    { id: 2, name: 'About', link: '/about' },
    { id: 3, name: 'Catalog', link: '/catalog' },
    { id: 4, name: 'Contacts', link: '/contact' },
  ];

  return (
    <div>
      <ul className="md:flex flex-col md:flex-row gap-2 items-center">
        {HeaderData.map((items) => (
          <li key={items.id}>
            <NavLink
              to={items.link}
              className={({ isActive }) =>
                `px-2 text-lg ${
                  isActive ? 'text-black font-semibold' : 'text-gray-700'
                } ${className}`
              }
            >
              {items.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HeaderData;
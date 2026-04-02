import React from 'react'
import { useTranslation } from 'react-i18next'; // 1. Import hook
import { 
  Disclosure, DisclosureButton, DisclosurePanel,
  Menu, MenuButton, MenuItem, MenuItems 
} from '@headlessui/react'
import { 
  Bars3Icon, XMarkIcon, UserIcon, ShoppingCartIcon,
  GlobeAltIcon, ChevronDownIcon 
} from '@heroicons/react/24/outline'

const languages = [
  { name: 'English', code: 'en' },
  { name: 'Arabic', code: 'ar' },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Navbar() {
  const { t, i18n } = useTranslation(); // 2. Initialize translation

  // 3. Navigation labels are now dynamic
  const navigation = [
    { name: t('home'), href: '#', current: true },
    { name: t('about'), href: '#', current: false },
    { name: t('services'), href: '#', current: false },
    { name: t('blogNav'), href: '#', current: false },
    { name: t('contact'), href: '#', current: false },
  ];

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    // Auto-switch page direction for Arabic
    document.body.dir = code === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <Disclosure as="nav" className="bg-[#3b5d50] sticky top-0 z-50 shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-20 items-center justify-between">
          
          <div className="flex shrink-0 items-center">
            <h5 className="text-3xl font-bold text-white tracking-tight cursor-pointer">
              Furni<span className="text-gray-400">.</span>
            </h5>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-10">
            <div className="flex space-x-6">
              {navigation.map((item) => (
                <a key={item.name} href={item.href}
                  className={classNames(
                    item.current ? 'border-b-2 border-yellow-400 text-white' : 'text-gray-300 hover:text-white',
                    'px-1 py-2 text-sm font-medium transition-all'
                  )}
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-6 border-l border-white/10 pl-6">
              <button className="text-white hover:text-yellow-400 focus:outline-none">
                <UserIcon className="size-6" />
              </button>

              {/* Language Dropdown */}
              <Menu as="div" className="relative inline-block text-left">
                <MenuButton className="flex items-center gap-1 text-white hover:text-yellow-400 text-sm font-medium focus:outline-none group uppercase">
                  <GlobeAltIcon className="size-6" />
                  <span>{i18n.language}</span> 
                  <ChevronDownIcon className="size-4 opacity-50 group-hover:opacity-100" />
                </MenuButton>

                <MenuItems transition className="absolute right-0 z-10 mt-3 w-36 origin-top-right rounded-xl bg-white p-1 shadow-2xl ring-1 ring-black/5 transition focus:outline-none">
                  {languages.map((lang) => (
                    <MenuItem key={lang.code}>
                      {({ active }) => (
                        <button
                          onClick={() => handleLanguageChange(lang.code)}
                          className={classNames(
                            active ? 'bg-[#3b5d50] text-white' : 'text-gray-700',
                            'block w-full px-4 py-2.5 text-left text-sm rounded-lg font-medium'
                          )}
                        >
                          {lang.name}
                        </button>
                      )}
                    </MenuItem>
                  ))}
                </MenuItems>
              </Menu>

              <button className="text-white hover:text-yellow-400 relative focus:outline-none">
                <ShoppingCartIcon className="size-6" />
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-500 text-[10px] font-bold text-[#3b5d50] ring-2 ring-[#3b5d50]">
                  3
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <DisclosureButton className="group p-2 text-gray-300 hover:text-white focus:outline-none">
              <Bars3Icon className="block size-7 group-data-[open]:hidden" />
              <XMarkIcon className="hidden size-7 group-data-[open]:block" />
            </DisclosureButton>
          </div>
        </div>
      </div>

      <DisclosurePanel transition className="md:hidden bg-[#3b5d50] border-t border-white/5 origin-top transition duration-200">
        <div className="space-y-1 px-4 pt-2 pb-6">
          {navigation.map((item) => (
            <DisclosureButton key={item.name} as="a" href={item.href}
              className={classNames(
                item.current ? 'bg-white/10 text-white font-semibold' : 'text-gray-300 hover:text-white',
                'block rounded-lg px-3 py-4 text-base font-medium'
              )}
            >
              {item.name}
            </DisclosureButton>
          ))}
          
          <div className="grid grid-cols-2 gap-4 px-3 py-6 mt-4 border-t border-white/10">
             <div className="flex items-center text-white gap-3">
                <UserIcon className="size-6" />
                <span className="text-sm font-medium">{t('account')}</span>
             </div>
             
             <div className="flex items-center text-white gap-3">
                <GlobeAltIcon className="size-6" />
                <select 
                  value={i18n.language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="bg-transparent text-sm font-medium focus:outline-none border-none p-0 cursor-pointer"
                >
                  <option value="en" className="text-black">English</option>
                  <option value="ar" className="text-black">العربية</option>
                </select>
             </div>

             <div className="flex items-center text-white gap-3">
                <ShoppingCartIcon className="size-6" />
                <span className="text-sm font-medium">{t('cart')} (3)</span>
             </div>
          </div>
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}
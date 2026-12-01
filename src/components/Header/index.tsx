import { reviewSiteUrl } from '@/resources/medicalLinks'
import { Stethoscope } from 'lucide-react'
import type { PropsWithChildren } from 'react'
import type React from 'react'
import { NavLink } from 'react-router-dom'

const Header: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <header className="container z-20 mx-auto w-full px-10 py-6">
      <div className="flex w-full flex-col items-center justify-between space-y-3 lg:flex-row lg:space-y-0">
        <div className="flex shrink-0 items-center gap-3">
          <NavLink
            className="flex items-center gap-3 text-2xl font-bold text-teal-700 no-underline dark:text-teal-300"
            to="/"
          >
            <span className="rounded-xl bg-teal-100 p-2.5 dark:bg-teal-900">
              <Stethoscope aria-hidden="true" size={25} />
            </span>
            <h1>医学英语练习</h1>
          </NavLink>
          <a
            className="rounded-md px-2.5 py-2 text-sm text-slate-600 hover:bg-teal-50 hover:text-teal-800 dark:text-slate-300 dark:hover:bg-slate-700"
            href={reviewSiteUrl}
          >
            组胚复习室
          </a>
        </div>
        <nav className="my-card on element flex w-auto content-center items-center justify-end space-x-3 rounded-xl bg-white p-4 transition-colors duration-300 dark:bg-gray-800">
          {children}
        </nav>
      </div>
    </header>
  )
}

export default Header

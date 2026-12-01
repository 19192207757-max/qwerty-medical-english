import { Stethoscope } from 'lucide-react'
import { dictionaries, MEDICAL_CATEGORY } from '@/resources/dictionary'
import { medicalRepositoryUrl, reviewSiteUrl } from '@/resources/medicalLinks'

const subjects = dictionaries.filter(({ category }) => category === MEDICAL_CATEGORY)

export default function MobilePage() {
  return (
    <main className="mx-auto w-full max-w-lg px-5 py-8 text-slate-800 dark:text-slate-100">
      <header className="flex items-center gap-3 text-teal-700 dark:text-teal-300">
        <span className="rounded-xl bg-teal-100 p-2.5 dark:bg-teal-900">
          <Stethoscope aria-hidden="true" size={25} />
        </span>
        <h1 className="text-2xl font-bold">医学英语练习</h1>
      </header>
      <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-300">
        请在电脑或宽屏平板上使用实体键盘练习拼写、发音和默写。
      </p>
      <ul aria-label="医学词库" className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-700 dark:border-slate-700">
        {subjects.map(({ id, name, length, description }) => (
          <li key={id} className="py-3">
            <div className="flex justify-between">
              <span className="font-semibold">{name}</span>
              <span className="text-sm text-slate-600 dark:text-slate-300">{length} 词</span>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{description}</p>
          </li>
        ))}
      </ul>
      <footer className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-teal-700 dark:text-teal-300">
        <a href={reviewSiteUrl} className="underline">组胚复习室</a>
        <a href={medicalRepositoryUrl} className="underline">医学英语版源码</a>
      </footer>
    </main>
  )
}

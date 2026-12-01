import { dictionaries, MEDICAL_CATEGORY } from '@/resources/dictionary'
import { currentChapterAtom, currentDictIdAtom, reviewModeInfoAtom } from '@/store'
import { useAtom, useSetAtom } from 'jotai'
import { Link } from 'react-router-dom'

const subjects = dictionaries.filter(({ category }) => category === MEDICAL_CATEGORY)

export default function MedicalSubjects() {
  const [currentId, setCurrentId] = useAtom(currentDictIdAtom)
  const setChapter = useSetAtom(currentChapterAtom)
  const setReviewMode = useSetAtom(reviewModeInfoAtom)

  return (
    <nav aria-label="医学词库" className="container mx-auto flex flex-wrap items-center justify-center gap-2 px-6 pt-1">
      {subjects.map(({ id, name }) => (
        <button
          key={id}
          type="button"
          aria-pressed={currentId === id}
          onClick={() => {
            if (currentId === id) return
            setReviewMode({ isReviewMode: false, reviewRecord: undefined })
            setChapter(0)
            setCurrentId(id)
          }}
          className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
            currentId === id
              ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-300 dark:bg-teal-300 dark:text-teal-950'
              : 'border-slate-200 text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:text-slate-200'
          }`}
        >
          {name}
        </button>
      ))}
      <Link to="/gallery" className="rounded-full px-3 py-1.5 text-sm text-teal-700 hover:underline dark:text-teal-300">
        全部词库
      </Link>
    </nav>
  )
}

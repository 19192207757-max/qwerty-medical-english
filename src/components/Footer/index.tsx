import { medicalRepositoryUrl, reviewHubUrl, upstreamRepositoryUrl } from '@/resources/medicalLinks'

export default function Footer() {
  return (
    <footer className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 text-sm text-slate-600 dark:text-slate-300">
      <a href={reviewHubUrl} className="hover:text-teal-700 hover:underline dark:hover:text-teal-300">
        医学课程复习室
      </a>
      <a href={medicalRepositoryUrl} className="hover:text-teal-700 hover:underline dark:hover:text-teal-300">
        医学英语版源码
      </a>
      <a href={upstreamRepositoryUrl} className="hover:text-teal-700 hover:underline dark:hover:text-teal-300">
        上游 Qwerty Learner
      </a>
    </footer>
  )
}

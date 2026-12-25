import { MotionConfig } from 'framer-motion'
import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import { BulkAddPage } from './pages/BulkAddPage.tsx'
import { CategoryPage } from './pages/CategoryPage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { ProgressPage } from './pages/ProgressPage.tsx'
import { QuizPage } from './pages/QuizPage.tsx'
import { ReviewPage } from './pages/ReviewPage.tsx'
import { WordPage } from './pages/WordPage.tsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <div className="min-h-svh bg-transparent text-ink">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/c/wordbook/add" element={<BulkAddPage />} />
            <Route path="/c/:categoryId" element={<CategoryPage />} />
            <Route path="/w/:wordId" element={<WordPage />} />
            <Route path="/w/:wordId/quiz" element={<QuizPage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="*" element={<MissingPage />} />
          </Routes>
        </div>
      </HashRouter>
    </MotionConfig>
  )
}

function MissingPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 pt-16">
      <p className="text-[18px] leading-8">这个页面不存在。</p>
      <Link to="/" className="mt-4 inline-flex h-12 items-center text-[18px] font-medium text-clay-deep">
        回首页
      </Link>
    </main>
  )
}

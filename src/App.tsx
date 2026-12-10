import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const AgencyLayout = lazy(() => import('./components/AgencyLayout'))
const DesignPlaygroundLanding = lazy(() => import('./pages/DesignPlaygroundLanding'))
const StyleExplorer = lazy(() => import('./pages/StyleExplorer'))
const StyleDetailPage = lazy(() => import('./pages/StyleDetailPage'))
const IndustryExplorer = lazy(() => import('./pages/IndustryExplorer'))
const StyleCombinationBuilder = lazy(() => import('./pages/StyleCombinationBuilder'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const DemoFrame = lazy(() => import('./pages/DemoFrame'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Loading() {
  return <div className="min-h-screen bg-ink" aria-busy="true" />
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/frame/:slug" element={<Suspense fallback={null}><DemoFrame /></Suspense>} />
          <Route element={<AgencyLayout />}>
            <Route index element={<Suspense fallback={<Loading />}><DesignPlaygroundLanding /></Suspense>} />
            <Route path="styles" element={<Suspense fallback={<Loading />}><StyleExplorer /></Suspense>} />
            <Route path="styles/:slug" element={<Suspense fallback={<Loading />}><StyleDetailPage /></Suspense>} />
            <Route path="industries" element={<Suspense fallback={<Loading />}><IndustryExplorer /></Suspense>} />
            <Route path="industries/:id" element={<Suspense fallback={<Loading />}><IndustryExplorer /></Suspense>} />
            <Route path="combine" element={<Suspense fallback={<Loading />}><StyleCombinationBuilder /></Suspense>} />
            <Route path="privacy" element={<Suspense fallback={<Loading />}><PrivacyPolicy /></Suspense>} />
            <Route path="*" element={<Suspense fallback={<Loading />}><NotFound /></Suspense>} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

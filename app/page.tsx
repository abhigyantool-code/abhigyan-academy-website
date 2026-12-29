import { About, ExamMarquee } from '@/components/site/about'
import { Advantages } from '@/components/site/advantages'
import { Courses } from '@/components/site/courses'
import { Enquiry } from '@/components/site/enquiry'
import { Hero } from '@/components/site/hero'
import { MotionProvider } from '@/components/site/motion-primitives'
import { PathToCommission } from '@/components/site/path-to-commission'
import { Mentors, Results } from '@/components/site/results'
import { Reviews } from '@/components/site/reviews'
import { MobileActionBar, SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'

export default function Page() {
  return (
    <MotionProvider>
      <SiteHeader />
      <main>
        <Hero />
        <ExamMarquee />
        <About />
        <Courses />
        <PathToCommission />
        <Advantages />
        <Results />
        <Mentors />
        <Reviews />
        <Enquiry />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </MotionProvider>
  )
}

import Header from '@/components/ui/header'
import Footer from '@/components/ui/footer'
import FadeOnScroll from '@/components/fade-on-scroll'

export default function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />

      <main className="grow">

        {children}

      </main>

      <Footer />
      <FadeOnScroll />
    </>
  )
}

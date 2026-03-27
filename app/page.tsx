import { getUser, getRepos } from '@/lib/github'
import { Hero } from '@/components/Hero/Hero'
import { About } from '@/components/About/About'
import { Projects } from '@/components/Projects/Projects'
import { Skills } from '@/components/Skills/Skills'
import { Contact } from '@/components/Contact/Contact'

export const revalidate = 3600

export default async function Home() {
  const [user, repos] = await Promise.all([getUser(), getRepos()])

  return (
    <main>
      <Hero />
      <About user={user} repos={repos} />
      <Projects repos={repos} />
      <Skills />
      <Contact />
    </main>
  )
}

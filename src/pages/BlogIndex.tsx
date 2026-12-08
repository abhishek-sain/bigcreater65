import { Link } from 'react-router-dom'
import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading, Badge } from '../components/ui'
import { blogPosts } from '../data/blog'
import { FinalCta } from '../sections/FinalCta'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogIndex() {
  const sorted = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <Seo
        title="Blog & Resources"
        description="Practical, original articles on web development, custom software, and digital marketing for businesses in Jaipur, across India, and internationally."
        path="/blog/"
        jsonLd={[organizationJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }])]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Blog & Resources"
            title="Practical reading for growing businesses."
            description="Original articles on web development, software, and digital marketing — written to be genuinely useful, not just to fill a page."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}/`}
                className="glass-border flex flex-col rounded-2xl bg-[var(--color-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <Badge>{post.category}</Badge>
                <h2 className="mt-4 text-base font-semibold leading-snug text-white">{post.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between text-xs text-[var(--color-muted)]">
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  )
}

import { Calendar } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import Card from '../common/Card'

const posts = [
  {
    title: '5 Tips for Better Preventive Care',
    excerpt: 'Learn how regular check-ups and lifestyle changes can keep you healthy year-round.',
    date: 'Aug 10, 2026',
  },
  {
    title: 'Understanding Telehealth Benefits',
    excerpt: 'Discover how online consultations save time while maintaining quality medical care.',
    date: 'Jul 28, 2026',
  },
  {
    title: 'Mental Health Matters',
    excerpt: 'Why integrating mental wellness into your healthcare routine is essential.',
    date: 'Jul 15, 2026',
  },
]

export default function Blog() {
  return (
    <section id="blog" className="section-py" aria-labelledby="blog-heading">
      <div className="container-app">
        <SectionHeading
          eyebrow="Blog"
          title="Latest Health Insights"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <Card key={post.title} delay={i * 0.1}>
              <article>
                <div className="mb-4 flex items-center gap-2 text-xs text-muted dark:text-white/50">
                  <Calendar size={14} aria-hidden="true" />
                  <time dateTime={post.date}>{post.date}</time>
                </div>
                <h3 className="text-base font-semibold text-ink dark:text-white">{post.title}</h3>
                <p className="mt-2 text-sm text-muted dark:text-white/60">{post.excerpt}</p>
                <a
                  href="#blog"
                  className="mt-4 inline-block text-sm font-semibold text-primary transition hover:text-primary-dark dark:hover:text-primary-light"
                >
                  Read more
                </a>
              </article>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import heroImage from './assets/hero.png'
import './App.css'

type Profile = {
  name: string
  role: string
  headline: string
  intro: string
  highlights: string[]
}

type Project = {
  id: number
  title: string
  description: string
  tags: string[]
}

type Contact = {
  email: string
  location: string
  links: {
    label: string
    url: string
  }[]
}

type SiteData = {
  profile: Profile
  projects: Project[]
  contact: Contact
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? ''

function apiUrl(path: string) {
  return `${apiBaseUrl}${path}`
}

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(apiUrl(path))

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  return response.json() as Promise<T>
}

function App() {
  const [siteData, setSiteData] = useState<SiteData | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadSiteData() {
      try {
        const [profile, projects, contact] = await Promise.all([
          fetchJson<Profile>('/api/profile'),
          fetchJson<Project[]>('/api/projects'),
          fetchJson<Contact>('/api/contact'),
        ])

        setSiteData({ profile, projects, contact })
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : '加载失败')
      }
    }

    void loadSiteData()
  }, [])

  if (error) {
    return (
      <main className="page-shell status-shell">
        <p className="eyebrow">API 状态</p>
        <h1>前端已启动，后端暂时没有响应。</h1>
        <p className="status-copy">
          请确认后端正在运行，然后刷新页面。错误信息：{error}
        </p>
      </main>
    )
  }

  if (!siteData) {
    return (
      <main className="page-shell status-shell">
        <p className="eyebrow">Loading</p>
        <h1>正在读取个人网站内容</h1>
      </main>
    )
  }

  const { profile, projects, contact } = siteData

  return (
    <main className="page-shell">
      <header className="site-header" aria-label="站点导航">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="#about">关于</a>
          <a href="#projects">项目</a>
          <a href="#contact">联系</a>
        </nav>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <p className="eyebrow">{profile.role}</p>
          <h1>{profile.headline}</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="highlight-list" aria-label="网站特点">
            {profile.highlights.map((highlight) => (
              <span key={highlight}>{highlight}</span>
            ))}
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img src={heroImage} alt="" />
        </div>
      </section>

      <section className="section-band" id="about">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>先搭好结构，再慢慢把内容变丰富。</h2>
        </div>
        <p className="section-copy">
          当前版本已经把页面展示和后端内容接口拆开。下一步可以把这些占位内容替换成你的真实介绍、作品、文章或任何想公开展示的资料。
        </p>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Projects</p>
          <h2>项目展示</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list" aria-label={`${project.title} 标签`}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>保持联系</h2>
          <p className="section-copy">
            邮箱：<a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p className="section-copy">位置：{contact.location}</p>
        </div>
        <div className="contact-links">
          {contact.links.map((link) => (
            <a href={link.url} key={link.label} rel="noreferrer" target="_blank">
              {link.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App

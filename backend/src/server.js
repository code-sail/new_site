import cors from 'cors'
import express from 'express'

const app = express()
const port = Number(process.env.PORT ?? 3001)

app.use(cors())
app.use(express.json())

const profile = {
  name: '你的名字',
  role: '个人网站 / 作品集',
  headline: '这里是你的个人网页第一版。',
  intro:
    '这是一个前后端分离的起步版本。你可以先替换个人介绍、项目和联系方式，之后再逐步加入文章、后台管理和数据库。',
  highlights: ['前后端分离', '可持续扩展', '适合逐步完善'],
}

const projects = [
  {
    id: 1,
    title: '个人主页',
    description: '展示你的介绍、作品和联系方式，是整个网站的入口。',
    tags: ['React', 'Vite', 'Express'],
  },
  {
    id: 2,
    title: '内容模块',
    description: '后续可以扩展成文章、笔记、作品详情或项目日志。',
    tags: ['API', 'Content'],
  },
  {
    id: 3,
    title: '后台管理',
    description: '未来可以加入登录和管理页面，让内容不用改代码也能更新。',
    tags: ['Admin', 'Database'],
  },
]

const contact = {
  email: 'your-email@example.com',
  location: '你的城市',
  links: [
    {
      label: 'GitHub',
      url: 'https://github.com/',
    },
    {
      label: 'Blog',
      url: 'https://example.com/',
    },
  ],
}

app.get('/api/health', (_request, response) => {
  response.json({
    ok: true,
    service: 'personal-site-backend',
  })
})

app.get('/api/profile', (_request, response) => {
  response.json(profile)
})

app.get('/api/projects', (_request, response) => {
  response.json(projects)
})

app.get('/api/contact', (_request, response) => {
  response.json(contact)
})

app.listen(port, () => {
  console.log(`Backend API is running at http://localhost:${port}`)
})

import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { RevealText, RevealBlock } from './RevealText'
import { useBurn } from './PageBurn'

const PROJECTS = [
  {
    id: 0,
    title: "Food Delivery Time Prediction",
    category: "Machine Learning",
    year: "2026",
    description:
      "An end-to-end machine learning application that predicts food delivery time using distance, traffic, weather, order timing, delivery partner details, vehicle condition, and city information. Built and deployed a real-time prediction API using FastAPI and XGBoost.",
    tags: ["Python", "XGBoost", "Scikit-learn", "FastAPI", "Machine Learning"],
    image: "https://plus.unsplash.com/premium_photo-1796830255108-266af00eb7db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    live_link : "",
    github_link: ""
  },
  {
    id: 1,
    title: "Flower Classification Using CNN",
    category: "Deep Learning",
    year: "2026",
    description:
      "A deep learning image classification system that identifies five different categories of flowers using a custom Convolutional Neural Network. Implemented image preprocessing, data augmentation, Batch Normalization, Dropout, and L2 regularization to improve model generalization.",
    tags: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV"],
    image: "https://plus.unsplash.com/premium_photo-1796830255204-0208ddba6968?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    live_link : "",
    github_link: ""
  },
  {
    id: 2,
    title: "StreamoPhone",
    category: "Full-Stack Development",
    year: "2026",
    description:
      "A real-time multilingual language exchange platform that connects users with native speakers through instant messaging. Features personalized user recommendations, friend requests, and customizable AI agents with configurable tone, behavior, language, and instructions.",
    tags: ["React.js", "Node.js", "MongoDB", "Socket.IO", "TanStack Query"],
    image: "https://images.unsplash.com/photo-1678693833336-7f39fa5c9ef5?q=80&w=668&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    live_link : "",
    github_link: ""
  },
  {
    id: 3,
    title: "BrandBeat AI",
    category: "Generative AI & RAG",
    year: "2026",
    description:
      "An AI-powered brand compliance platform that analyzes submitted documents against company policies and identifies potential violations. Built a Retrieval-Augmented Generation (RAG) pipeline using Qdrant, Cohere embeddings, and Groq LLMs to generate context-aware compliance reports with severity levels and suggested corrections.",
    tags: ["React", "Python", "FastAPI", "RAG", "Qdrant", "Cohere", "Groq"],
    image: "https://images.unsplash.com/photo-1717781065018-1377ecfc89e3?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    live_link : "",
    github_link: ""
  },
];

const BURN = 1.0 // same offset as About.jsx; set to 0 if you open this page without the burn
const GRADIENT =
  'linear-gradient(to right, #000 0%, #000 30%, #3b0a6b 32%, #9333ea 85%, #d6336c 91%, #ff6a00 95%, #ffc233 100%)'

const pad = (n) => String(n).padStart(2, '0')

const LinkButton = ({ href, label, solid }) => {
  const base =
    'group inline-flex items-center justify-between gap-6 min-w-[11rem] px-5 py-3 text-sm md:text-base uppercase tracking-widest border-[3px] rounded-xl transition-all duration-300'

  // empty link in your data: show a disabled "soon" button instead of a dead link
  if (!href) {
    return (
      <span className={`${base} border-black/20 text-black/35 cursor-not-allowed`}>
        {label} <span className="text-xs">Soon</span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${base} border-purple-600 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none shadow-[6px_6px_0_0_#9333ea] ${
        solid ? 'bg-purple-600 text-white' : 'bg-transparent text-black'
      }`}
    >
      {label}
      <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
    </a>
  )
}

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const burn = useBurn()

  const index = parseInt(id, 10)
  const detail = PROJECTS[index]

  // bad url like /project/99
  if (!detail) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-6 font-anta px-5 text-center">
        <h1 className="text-[clamp(2rem,8vw,5rem)] leading-[1]">PROJECT NOT FOUND</h1>
        <button
          onClick={() => burn(() => navigate('/'))}
          className="px-5 py-3 border-[3px] border-purple-600 rounded-xl uppercase tracking-widest shadow-[6px_6px_0_0_#9333ea]"
        >
          Back home
        </button>
      </div>
    )
  }

  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const nextIndex = (index + 1) % PROJECTS.length

  const specs = [
    { label: 'Category', value: detail.category },
    { label: 'Year', value: detail.year },
    { label: 'Stack', value: `${detail.tags.length} tools` },
    { label: 'Project', value: `${pad(index + 1)} / ${pad(PROJECTS.length)}` },
  ]

  return (
    // key remounts everything when you move between projects, so the reveals replay
    <div key={id} className="relative flex-1 w-full  font-anta">

      {/* giant outlined index number behind everything */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 top-[8vh] select-none leading-none
                   text-[clamp(9rem,34vw,26rem)] text-transparent opacity-25
                   [-webkit-text-stroke:2px_#9333ea]"
      >
        {pad(index + 1)}
      </span>

      <section className="relative px-5 pt-[12vh] pb-16 sm:px-8 sm:pb-20 md:px-10 md:pb-24 lg:px-[3vw] lg:pb-[5vw]">

        {/* back + counter row */}
        <div className="flex items-center justify-between text-xs sm:text-sm uppercase tracking-[0.2em]">
          <button
            onClick={() => burn(() => navigate('/'))}
            className="hover:opacity-60 transition-opacity cursor-pointer"
          >
            ← Back
          </button>
          <span className="text-purple-600 font-[600]">
            {pad(index + 1)} / {pad(PROJECTS.length)}
          </span>
        </div>

        {/* title block */}
        <div className="mt-8 md:mt-12">
          <RevealText
            as="h3"
            delay={0.1 + BURN}
            className="text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] text-purple-600 font-[600]"
          >
            {detail.category} — {detail.year}
          </RevealText>

          <RevealText
            as="h1"
            delay={0.25 + BURN}
            className="mt-3 text-[clamp(2.2rem,8.5vw,6.5rem)] leading-[1.02] font-[500] text-balance"
          >
            {detail.title}
          </RevealText>

          {/* gradient divider */}
          <div className="mt-6 md:mt-8 h-[5px] w-full max-w-[28rem] rounded-full" style={{ background: GRADIENT }} />
        </div>

        {/* main grid: image + details */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-[4vw] items-start">

          {/* image */}
          <div className="w-full max-w-[26rem] sm:max-w-[32rem] lg:max-w-none mx-auto lg:mx-0 pr-3 lg:pr-4">
<div className="group relative isolate aspect-[4/3] w-full overflow-hidden rounded-2xl border-[3px] border-purple-600 bg-black/10
                shadow-[12px_12px_0_0_#9333ea,22px_22px_45px_0_rgba(147,51,234,0.5)]">
  <RevealBlock className="absolute inset-0" delay={0.2 + BURN} duration={1.1}>
    <img
      src={detail.image}
      alt={detail.title}
      className="h-full w-full object-cover will-change-[scale]
                 transition-[scale,filter] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]
                 group-hover:scale-[1.06]"
    />
  </RevealBlock>
</div>
          </div>

          {/* details */}
          <div className="w-full">

            <RevealText
              as="p"
              delay={0.9 + BURN}
              className="text-base sm:text-lg md:text-xl lg:text-[1.35rem] xl:text-[1.6rem] leading-[1.5]"
            >
              {detail.description}
            </RevealText>

            {/* spec grid */}
            <dl className="mt-8 md:mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border-[3px] border-black bg-black">
              {specs.map((s) => (
                <div key={s.label} className="bg-[#ebebeb] p-4 md:p-5">
                  <dt className="text-[0.7rem] sm:text-xs uppercase tracking-[0.2em] text-black/50">{s.label}</dt>
                  <dd className="mt-1 text-sm sm:text-base md:text-lg font-[600] break-words">{s.value}</dd>
                </div>
              ))}
            </dl>

            {/* tech stack */}
            <div className="mt-8 md:mt-10">
              <h3 className="text-xs sm:text-sm uppercase font-[600] tracking-wider">Tech stack</h3>
              <ul className="mt-3 flex flex-wrap gap-2 md:gap-3">
                {detail.tags.map((tag) => (
                  <li
                    key={tag}
                    className="px-3 py-1.5 text-xs sm:text-sm md:text-base rounded-full border-2 border-purple-600
                               hover:bg-purple-600 hover:text-white transition-colors duration-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* links */}
            <div className="mt-8 md:mt-10 flex flex-wrap gap-4 md:gap-5">
              <LinkButton href={detail.live_link} label="Live" solid />
              <LinkButton href={detail.github_link} label="GitHub" />
            </div>
          </div>
        </div>

        {/* next project */}
        <button
          onClick={() => burn(() => navigate(`/project/${nextIndex}`))}
          className="group mt-16 md:mt-24 block w-full text-left border-t-[3px] border-black pt-6 md:pt-8"
        >
          <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-purple-600 font-[600]">
            Next project — {pad(nextIndex + 1)}
          </span>
          <span className="mt-2 flex items-end justify-between gap-6 cursor-pointer">
            <span className="text-[clamp(1.6rem,6vw,4.5rem)] leading-[1.05] font-[500] group-hover:text-purple-600 transition-colors duration-300">
              {next.title}
            </span>
            <span className="text-[clamp(1.6rem,5vw,3.5rem)] transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </span>
        </button>
      </section>
    </div>
  )
}

export default ProjectDetail
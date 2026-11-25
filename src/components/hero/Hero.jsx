import { ArrowRight } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Container from '../common/Container.jsx'
import GrowthVisual from './GrowthVisual.jsx'
import './Hero.css'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

function Hero() {
  return (
    <>
      <Helmet>
        <title>Next Gen Crafter Technologies | Websites, SEO & Digital Systems</title>
        <meta name="description" content="Next Gen Crafter Technologies helps businesses build high-converting websites, improve Google visibility and create practical digital systems that generate enquiries." />
        <link rel="canonical" href="https://nextgencrafter.in/" />
      </Helmet>
      <div>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <Container className="hero-container">
            <motion.div className="hero-content" initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }}>
              <motion.p className="eyebrow" variants={fadeUp}>Next Gen Crafter Technologies</motion.p>
              <motion.h1 id="hero-title" variants={fadeUp}>Build Digital Experiences <span>That Grow Your Business.</span></motion.h1>
              <motion.p className="hero-description" variants={fadeUp}>We build high-converting websites, improve Google visibility and create practical digital systems that help businesses generate more enquiries.</motion.p>
              <motion.div className="hero-actions" variants={fadeUp}>
                <Link className="button button-primary" to="/contact">Get Free Digital Audit <ArrowRight size={17} aria-hidden="true" /></Link>
                <Link className="button button-secondary" to="/work">View Our Work <ArrowRight size={17} aria-hidden="true" /></Link>
              </motion.div>
              <motion.p className="hero-note" variants={fadeUp}>Built for ambitious businesses in Chennai and beyond.</motion.p>
            </motion.div>
            <motion.div className="hero-visual-wrap" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75, delay: 0.28, ease: 'easeOut' }}>
              <GrowthVisual />
            </motion.div>
          </Container>
        </section>
      </div>
    </>
  )
}

export default Hero

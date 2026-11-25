import fs from 'fs'
import path from 'path'
import { weeks12 } from '../weeks12.mjs'
import { weeks34 } from '../weeks34.mjs'

const ROOT = path.resolve(import.meta.dirname, '..', '..')
const IG_DIR = path.join(ROOT, '06-Social-Media-Captions', 'Instagram')
const ALL_DAYS = [...weeks12, ...weeks34]

const TRIGGERS = [
  'Comment **WEBSITE** if you want a digital headquarters that works 24/7.',
  'Save this checklist & comment **SIGN** if you spotted any of these in your business.',
  'Comment **BOTH** — do you get more leads from Instagram or Google right now?',
  'Save this before hiring a developer. Comment **PRO** for a clean website blueprint.',
  'Comment **UPGRADE** if your current website needs a modern redesign.',
  'Share this with a Coimbatore or Chennai business owner! Comment **GOOGLE** for SEO help.',
  'Save this! Comment **FIX** and we will tell you which mistake is costing you leads.',
  'Watch till the end! Comment **BUILD** to see how we engineer custom React websites.',
  'Save this 30-second tech breakdown for later!',
  'Comment **REACT** or **WORDPRESS** — which one fits your business better?',
  '70%+ of your buyers visit on mobile. Comment **MOBILE** to test your site experience.',
  'Share this with someone who loves clean UI/UX motion!',
  'Comment **LEADS** to turn website visitors into direct WhatsApp enquiries.',
  'Save this coding workflow! Comment **DEV** to build your site from scratch.',
  'Stop manual copy-pasting! Comment **AUTOMATE** to streamline your enquiries.',
  'Comment **SHEETS** if you want every website enquiry logged to Google Sheets automatically.',
  'Comment **WHATSAPP** to set up 24/7 automated customer replies.',
  'Never forget a follow-up again. Comment **CRM** to organize your sales pipeline.',
  'Comment **SEO** if you want your business found in Coimbatore & Chennai searches.',
  'Save this and update your Google Business Profile today!',
  'Traffic without enquiries = zero ROI. Comment **CONVERT** for a landing page review.',
  'Share this with a founder comparing website quotes right now!',
  'Save this 4-part website structure before launching your next site.',
  'Comment **2** if your website needs a faster mobile contact path!',
  'Comment **START** to see how we take your project from discovery to launch.',
  'Your logo is just 10% of your brand. Save this visual identity checklist!',
  'Websites, Apps, SEO & Automation under one roof. Comment **GROW** to connect.',
  'Comment **PORTFOLIO** to explore our recent Tamil Nadu client builds.',
  'Comment **AUDIT** and our team will review your website speed, mobile UX & SEO.',
  'Share this with a business owner ready to level up! DM or WhatsApp **+91 88381 71655**.',
]

for (const d of ALL_DAYS) {
  const ds = `Day-${String(d.day).padStart(2, '0')}`
  const trigger = TRIGGERS[d.day - 1]
  const hookClean = d.hook.replace(/["“”]/g, '')
  const md = `# Instagram Reel — ${ds}: ${d.title}

**On-Screen Hook (0–2s):** ${hookClean}  
**Cover Title:** ${d.title}  
**Best Post Time:** 6:30 PM – 8:00 PM IST (or 8:30 AM – 9:30 AM IST)

---

### Copy-Paste Caption

${hookClean}

${d.scenes.slice(1, 4).map((s) => `▸ **${s.headline}** — ${s.sub}`).join('\n')}

${trigger}

📌 **Save** this Reel for your business growth checklist  
📤 **Share** it with a founder who needs to see this  
💬 WhatsApp **+91 88381 71655** | 🌐 **https://nextgencrafter.in**

---

### Pinned Comment (Post Immediately After Uploading)
> Want to implement this for your business in Coimbatore, Chennai, or anywhere in India? Reply below or message us on WhatsApp: **+91 88381 71655** 🚀

---

### Hashtags
${d.hashtags} #InstagramReelsIndia #CoimbatoreBusiness #ChennaiStartups #BusinessGrowthTips #TamilNaduEntrepreneurs
`
  fs.writeFileSync(path.join(IG_DIR, `${ds}.md`), md, 'utf8')
}
console.log('Upgraded all 30 Instagram Reel captions for reach, saves, shares & comments.')

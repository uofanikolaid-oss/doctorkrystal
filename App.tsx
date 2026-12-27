import { useRef, useState, type FormEvent, type ReactNode } from 'react'

const images = {
  logo: '6933d77f5ba4382c.png',
  parenting: '627815315921c17b.png',
  motherhood: 'be1f527187e5839f.png',
  wellness: 'de62c91e77184bf4.png',
  family: 'f81eea07c463e34c.png',
  meals: 'fc5c4da3b440ad4d.png',
  portrait: 'b3448e526b863db1.png',
  quote: '9b6b8b6751c86b25.png',
  vegetables: '49791e6afc0aab1b.png',
  kids: 'e359eaab61a88781.png',
  toddler: '5681fa2310cc90dc.png',
  scale: '7d4c108da31c5c0d.png',
}

const services = [
  {
    title: 'Love Being a Mom-',
    subtitle: 'Reclaiming the Magic of Motherhood',
    image: images.motherhood,
    alt: 'Dr. Krystal with a child',
    copy: [
      'Become the mom you want to be. Find joy and gratitude every day. Feel calm, happy and at peace. Release guilt and limiting beliefs. Deepen your relationship with your child(ren) and partner. Get practical help with time management, meal planning, home organization, and parenting.',
      "Love your life, love yourself, love being a mom. If you feel like you are watching your kid(s) grow up so fast and you don't want to have any regrets about the time you spent or did not spend with them- don't wait. Start your path to becoming the mom you want to be, today!",
    ],
  },
  {
    title: 'Health and Wellness-',
    subtitle: 'Nutrition and/or Weight Loss',
    image: images.wellness,
    alt: 'Dr. Krystal in a white coat',
    copy: [
      "Change your habits, change your life. It's difficult to feel energized, focused and engaged when our lifestyles are not promoting wellness (for example, not eating well, moving our bodies, sleeping well, managing stress, or enjoying healthy relationships). Discover the power of using lifestyle as medicine.",
      'Learn how to implement healthy habits to transform your health and wellbeing. Learn what foods to eat to improve your health, mood and energy, to prevent and reverse diseases (like heart disease, diabetes and high cholesterol), and to promote longevity.',
    ],
  },
]

const story = [
  'I am passionately committed to helping moms lead healthier and happier lives.By focusing on a healthy mind and body, clear goals and values, and practical momming tools and tricks, I believe we can thrive as moms and be incredible role models to our kids as we nurture their growth. I want to provide moms with the tools and knowledge to support a fulfilling life for themselves and their families.',
  "There was a time when the fear of missing out on my children's precious years consumed me.I felt the weight of time slipping away and I did not feel in control of my life.Today, I am living in alignment with my passions, goals, and values. I am the mom I want to be. And I want to help other moms experience that same sense of ease, intention, and love.",
]

const testimonials = [
  ['"Krystal is a dream to work with! She is a wonderful listener and can relate to you. She is very personal and supportive, which makes it so easy to talk to her like a best friend. Krystal helps you evaluate your problems and create the steps you need to take control of your life. She asks you the hard questions you avoid which helps you take that heavy rock of stress off your shoulders."', '- Tiffany (Mom of 3yo and 5yo)'],
  ["\"Krystal is phenomenal- Her compassion, thoughtfulness, and passion for her work comes across in every interaction. Krystal's truly found her calling in supporting people in the search for theirs. I feel so fortunate to have had the opportunity to work with her. A life-affirming experience that I can't recommend highly enough!\"", '- Joanna (Mom of 3)'],
  ['"Thank you so much... It has been and will continue to be life changing for me. I am steadily losing the weight (with very little effort) that I have struggled with for years even though I ate well (according to all the "experts") and did moderate exercise almost every day... I know the changes that I have made in my daily meals will keep me healthy for a long time."', '- LL'],
]

const courses = [
  {
    title: 'A Whole Food, Plant-Based Diet 101- The How and the Why',
    image: images.vegetables,
    alt: 'A colorful assortment of vegetables',
    copy: 'Food is medicine. Learn how to get the most food has to offer by eating a whole food, plant-based diet. It is the only diet that has been shown to reverse heart disease (the #1 killer in the US). And yes, your whole family will love it!',
  },
  {
    title: 'How to Get your Kids to Eat More Vegetables',
    image: images.kids,
    alt: 'A child tasting a vegetable',
    copy: 'Want your kids to eat more veggies? Learn exactly how in this mini course. Learn how to release the stress related to mealtime and start enjoying that special time together instead. You will learn many practical skills and tricks and tips to increase veggie consumption and enjoyment. The techniques work on adults too :) And spoiler alert, eating veggies can be fun!',
  },
  {
    title: 'How to Handle Toddler Tantrums',
    image: images.toddler,
    alt: 'A toddler crying beside an adult',
    copy: 'Toddler years can be tough! Learn key communication and coping skills to help you navigate even the toughest toddler tantrums.',
  },
  {
    title: '5 Nutrition Myths that are Making You Sick and Prevent Weight Loss',
    image: images.scale,
    alt: 'Feet beside a bathroom scale',
    copy: 'Is what you are eating making you sick and preventing weight loss? Learn about the most commonly believed myths that may be harming your body. Some of these myths are so widely accepted by society as fact, many do not realize they are myths at all.',
  },
]

const events = [
  'Friday, 6/2: Autumn Creek Learning Center Staff (private event)',
  'Tuesday, 6/6(10-11am): What to eat for sustained weight loss and to prevent disease\nMount Diablo Rooms at Danville Library (Danville, CA)\nLearn what the science says about what the most powerful foods are to promote sustained weight loss and to prevent and reverse diabetes, high blood pressure and heart disease.\nResidents: $15, Non-Residents: $18',
  'Tuesday, 6/13(10-11am): How to Reverse Diabetes\nMount Diablo Rooms at Danville Library (Danville, CA)\nCome learn how to conquer diabetes with an evidenced-based diet and lifestyle changes.\nResidents: $15, Non-Residents: $18',
  'Thursday, 6/22:How to teach your patients about a healthy diet\nJohn Muir Health Family Medicine Residency Program (private)',
  'Thursday, 6/22-7/13:"How to Talk" Positive Parenting Workshop',
  'Thursday, 7/27:John Muir Health Family Medicine Residency Program (private)',
  'Friday, 7/28:Lifestyle Medicine Diabetes Management Follow Up Group (private) (Walnut Creek, CA)',
  ['Friday, 8/11:', 'Lifestyle Medicine Diabetes Management Follow Up Group (private) (Walnut Creek, CA)'],
  'Saturday, 8/20:Chinese Christian Family Conference (private) (Tahoe, CA)',
  'Monday, 8/21; 6:00pm-7:00pm:Nutrition for disease reversal and sustainable weight loss (Danville, CA; Danville Library: Mt. Diablo Room)*Attendance is Free*',
  'Friday, 8/25:Lifestyle Medicine Diabetes Management Follow Up Group (private) (Walnut Creek, CA)',
  ['Fridays, 8/19-10/6:', 'Lifestyle Medicine Diabetes Management Group - Diabetes Undone Workshop (private) (Walnut Creek, CA)'],
  'Monday, 9/18; 6:00pm-7:00pm:How to be happier- the study of positive psychology(Danville, CA; Danville Library:Mt. Diablo Room) *Attendance is Free*',
  ['Fridays, 10/27-12/22:', 'Lifestyle Medicine Diabetes Management Group - Diabetes Undone Workshop (private) (Walnut Creek, CA)'],
  'Thursday, 12/14:How to eat well in less time- John Muir Health Family Medicine Residency Program (private)',
  'Friday, 1/26:Lifestyle Medicine Diabetes Management Follow-Up Support Group (private event)',
  'Friday, 2/23:Lifestyle Medicine Diabetes Management Follow-Up Support Group(private event)',
  'Monday 5/13 from 6-7pm:Sleep Tight, Stress Light: The Crucial Role of Sleep and Stress in Health; Danville Library (Danville, CA)',
  'Monday 6/3/24 from 6-7pm:Eat Well when you Eat Out:Tips and Tricks for Healthy Choices when Dining Out; Danville Library (Danville, CA)',
  'Thursday, 8/7:How to be Happier (CCFC, Lake Tahoe)',
]

const heading = 'font-inter-bold text-[30px] leading-[36px] font-bold'
const title = 'font-inter-bold text-[36px] leading-[40px] font-bold'
const eyebrow = 'font-inter-bold text-[14px] leading-5 font-bold'
const middle = 'mx-auto w-full max-w-[1024px]'
const wide = 'mx-auto w-full max-w-[1152px]'

type Panel = { title: string; content: ReactNode; waitlist?: boolean }

function assetUrl(file: string) {
  return `${import.meta.env.BASE_URL}assets/${file}`
}

function Picture({ file, alt, className = '', fit = 'object-cover', overlay = false }: { file: string; alt: string; className?: string; fit?: string; overlay?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`${overlay ? 'absolute inset-0' : 'relative'} overflow-hidden ${className}`}>
      {failed ? (
        <span className="absolute inset-0 grid place-items-center bg-[#eee9f0] p-2 text-center text-sm text-ink">{alt || 'Image unavailable'}</span>
      ) : (
        <img src={assetUrl(file)} alt={alt} onError={() => setFailed(true)} className={`absolute inset-0 size-full ${fit}`} />
      )}
    </div>
  )
}

function Button({ children, onClick, light = false, small = false, padding = 'px-8' }: { children: ReactNode; onClick?: () => void; light?: boolean; small?: boolean; padding?: string }) {
  return (
    <button type={onClick ? 'button' : 'submit'} onClick={onClick} className={`inline-flex min-h-11 w-fit cursor-pointer items-center justify-center self-start py-3 text-center font-inter-bold font-bold transition-colors ${padding} ${small ? 'text-[14px] leading-5' : 'text-[16px] leading-6'} ${light ? 'bg-white text-ink hover:bg-[#f2edf4]' : 'bg-plum text-white hover:bg-[#6d537d]'}`}>
      {children}
    </button>
  )
}

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [interests, setInterests] = useState<string[]>([])

  function open(next: Panel) {
    setPanel(next)
    dialog.current?.showModal()
  }

  function saveInterest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (panel && !interests.includes(panel.title)) setInterests([...interests, panel.title])
  }

  const links = [
    ['HOME', '#home'], ['ABOUT', '#about'], ['PRODUCTS', '#products'], ['RESOURCES', '#resources'], ['CONTACT', '#contact'],
  ]

  return (
    <div id="home" className="min-h-screen bg-white font-inter text-[16px] leading-6 text-ink">
      <header className="bg-plum px-5 text-white lg:px-[50px]">
        <nav aria-label="Main navigation" className="mx-auto flex min-h-20 max-w-[1340px] flex-wrap items-center justify-between gap-x-5 sm:px-8">
          <a href="#home" aria-label="Dr. Krystal home" className="my-3 inline-flex shrink-0">
            <Picture file={images.logo} alt="Dr. Krystal" className="h-12 w-[104.8px]" fit="object-contain" />
          </a>
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5">
            <button type="button" onClick={() => open({ title: 'Log in', content: <p>Account sign-in is not available in this preview.</p> })} className="inline-flex min-h-11 cursor-pointer items-center text-[11px] leading-[16.5px] hover:underline">LOG IN</button>
            {links.map(([name, href]) => <a key={name} href={href} className="inline-flex min-h-11 items-center text-[11px] leading-[16.5px] hover:underline">{name}</a>)}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1440px] px-5 lg:px-[50px]">
        <section aria-labelledby="raising" className="flex flex-col items-center gap-10 py-14 md:gap-14 md:py-24">
          <p className={`${heading} text-center`}>Achieve the health and happiness you and your family deserve.</p>
          <div className={`${middle} grid items-center gap-8 md:grid-cols-12`}>
            <Picture file={images.parenting} alt="Dr. Krystal embracing a child" className="mx-auto aspect-square w-full max-w-[480px] md:col-span-5 md:h-[408px] md:max-w-none" />
            <div className="flex flex-col items-start gap-4 md:col-span-7">
              <p className="text-[14px] leading-5">Join us in an 8-week, interactive, online Group Coaching and Mindful Parenting Course<br className="hidden xl:block" /> led by Certified Mindful Parenting Coach, Dr. Krystal</p>
              <h1 id="raising" className="pt-1 font-inter-black text-[40px] leading-none font-black sm:text-[48px]">RAISING GOOD<br />HUMANS</h1>
              <p className="font-inter-bold text-[18px] leading-7 font-bold">Learn How to Break the Cycle of Reactive Parenting and Raise Kind, Confident Kids!</p>
              <p className={`${eyebrow} py-2`}>Join the waitlist to be the first to hear about the next class and for exclusive discounts and offers.</p>
              <Button small onClick={() => open({ title: 'Raising Good Humans', content: <p>An 8-week, interactive group coaching and mindful parenting course led by Dr. Krystal.</p>, waitlist: true })}>Learn More</Button>
            </div>
          </div>
          <p className="max-w-[896px] pt-2 text-center font-inter-italic text-[20px] leading-7 font-bold text-[#7f688f] italic">Investing in your parenting is investing in your children’s peace, joy, and future.</p>
        </section>

        <section aria-labelledby="services" className={`${middle} flex flex-col gap-10 py-14`}>
          <div className="text-center">
            <p className={`${eyebrow} tracking-[0.35px]`}>GET STARTED</p>
            <h2 id="services" className={heading}>How can I help you?</h2>
          </div>
          <div className="grid items-start gap-8 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.title} className="flex flex-col items-start gap-4 border border-plum p-6">
                <Picture file={service.image} alt={service.alt} className="h-60 w-full" />
                <h3 className="pt-1 font-inter-bold text-[20px] leading-7 font-bold">{service.title}<br />{service.subtitle}</h3>
                {service.copy.map((text, index) => <p key={text} className={`text-[14px] leading-5 ${index === 1 ? 'pb-2' : ''}`}>{text}</p>)}
                <Button small padding="px-7" onClick={() => open({ title: service.subtitle, content: service.copy.map((text) => <p key={text}>{text}</p>) })}>FIND OUT MORE</Button>
              </article>
            ))}
          </div>
        </section>

        <section id="resources" aria-labelledby="mindfulness" className={`${middle} flex scroll-mt-8 flex-col items-start gap-3 pt-10 pb-4 md:pt-16 md:pb-0`}>
          <h2 id="mindfulness" className={heading}>Get the Free Guide- "1 minute Mindfulness for Moms and Kids." My gift to you!</h2>
          <p className="pb-3">Learn how to pause, reset, and bring more peace and connection into your day — in just one mindful minute at a time. You can do them with your kids, too!</p>
          <Button onClick={() => open({ title: '1 minute Mindfulness for Moms and Kids', content: <><p>Try a one-minute pause together:</p><ol className="list-decimal space-y-2 pl-6"><li>Set a timer for one minute and rest your feet on the floor.</li><li>Take a few easy breaths and notice how they feel.</li><li>When the timer rings, share one thing you noticed.</li></ol><p className="text-sm">This is a sample exercise. The full guide isn’t included in this preview.</p></> })}>Get the Guide</Button>
        </section>

        <section aria-labelledby="intro" className="bg-plum pt-10 md:pt-16">
          <div className="relative flex min-h-[550px] items-end md:min-h-[680px] md:items-center">
            <Picture file={images.family} alt="Dr. Krystal outdoors with her children" className="opacity-80" overlay />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent md:bg-gradient-to-r md:from-black/55 md:via-transparent" />
            <div className={`${heading} relative flex max-w-[544px] flex-col gap-7 px-6 py-10 text-white md:px-20`}>
              <h2 id="intro">Hi, I'm Dr. Krystal.</h2>
              <p>I help overwhelmed and exhausted moms become joyful, present and energized, so they can cherish their motherhood journey.</p>
              <p>I'm on a mission to help moms be the mom they want to be.</p>
            </div>
          </div>
        </section>

        <Picture file={images.family} alt="Dr. Krystal smiling with her children" className="mx-auto mt-16 mb-20 aspect-[576/384.53] w-full max-w-[576px] md:mt-20 md:mb-36" />

        <section aria-labelledby="meal-guide" className={`${wide} grid md:grid-cols-[1fr_2fr]`}>
          <Picture file={images.meals} alt="Healthy Dinner on the Table in Less than 10 minutes guide cover" className="aspect-[768/1082] w-full max-md:mx-auto max-md:max-w-[384px]" fit="object-contain" />
          <div className="flex flex-col items-start gap-5 bg-plum p-6 text-white sm:p-10">
            <p className="font-inter-bold text-[20px] leading-7 font-bold">Do you and your family want to eat healthier but don't have a lot of time or energy to cook?</p>
            <h2 id="meal-guide" className={`${heading} pt-2`}>Download our FREE guide for easy, nutritious 10 minute meals that you and your family will love!</h2>
            <p className="pb-2">Never have to worry about a last minute dinner again! You can whip these up in less time than it takes to order out. Make meal time a snap with this free guide!</p>
            <Button light padding="px-7" onClick={() => open({ title: 'Healthy Dinner on the Table in Less than 10 minutes', content: <><p>The guide cover is available below. The full guide isn’t included in this preview.</p><a href={assetUrl(images.meals)} download="healthy-dinner-guide-cover.jpg" className="inline-flex min-h-11 items-center font-inter-bold font-bold text-[#6d537d] underline">Download the cover</a></> })}>GET THE FREE GUIDE</Button>
          </div>
        </section>

        <section id="about" aria-labelledby="story-title" className={`${wide} my-16 flex scroll-mt-8 flex-col gap-14 md:mt-28 md:mb-0 md:pb-16`}>
          <div className="grid items-start gap-10 md:grid-cols-12">
            <div className="flex flex-col items-start gap-3 md:col-span-7">
              <p className={eyebrow}>NICE TO MEET YOU</p>
              <h2 id="story-title" className={title}>I'm Dr. Krystal!</h2>
              {story.map((text, index) => <p key={text} className={`pt-2 ${index === 1 ? 'pb-4' : ''}`}>{text}</p>)}
              <Button padding="px-7" onClick={() => open({ title: "I'm Dr. Krystal!", content: story.map((text) => <p key={text}>{text}</p>) })}>READ MY STORY</Button>
            </div>
            <Picture file={images.portrait} alt="Portrait of Dr. Krystal" className="aspect-[913/1067] w-full max-md:max-w-md md:col-span-5" />
          </div>
          <div aria-label="Testimonials" className="grid gap-8 md:grid-cols-3">
            {testimonials.map(([text, name]) => (
              <figure key={name} className="flex flex-col items-start gap-4">
                <Picture file={images.quote} alt="" className="size-32 rounded-full" />
                <blockquote className="pt-1">{text}</blockquote>
                <figcaption className="font-inter-bold font-bold">{name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="products" aria-labelledby="course-title" className={`${wide} flex scroll-mt-8 flex-col gap-14 py-16`}>
          <div className="text-center">
            <p className="font-inter-bold font-bold">ONLINE COURSES</p>
            <h2 id="course-title" className={title}>Dr. Krystal's School of<br />Health and Happiness</h2>
            <p className="pt-4">Take control of you and your family's health and happiness with these comprehensive courses.</p>
          </div>
          <div className="grid gap-12">
            {courses.map((course, index) => (
              <article key={course.title} className="grid items-start gap-x-8 gap-y-5 md:grid-cols-2">
                <Picture file={course.image} alt={course.alt} className="h-60 w-full sm:h-72" />
                <div className="flex flex-col items-start gap-4">
                  <h3 className="font-inter-bold text-[24px] leading-8 font-bold">{course.title}</h3>
                  <p>{course.copy}</p>
                  <Button padding="px-6" onClick={() => open({ title: course.title, content: <p>{course.copy}</p>, waitlist: index !== 0 })}>{index === 0 ? 'LEARN MORE' : 'JOIN WAITLIST'}</Button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" aria-labelledby="speaking" className="bg-plum px-6 py-16 text-center text-white">
          <div className="mx-auto flex max-w-[896px] flex-col items-center gap-4">
            <h2 id="speaking" className={`${title} mb-4`}>Recent Speaking Engagements</h2>
            {events.map((event, index) => <p key={index} className="whitespace-pre-line">{typeof event === 'string' ? event : <><strong className="font-inter-bold font-bold">{event[0]}</strong>{event[1]}</>}</p>)}
            <div>
              <Button light onClick={() => open({ title: 'Book Doctor Krystal for Your Event', content: <p>Booking isn’t connected in this preview. The speaking engagements on this page show examples of past talks and workshops.</p> })}>Book Doctor Krystal for Your Event</Button>
            </div>
          </div>
        </section>
      </main>

      <dialog ref={dialog} aria-labelledby="dialog-title" className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto border border-plum bg-white p-6 text-ink backdrop:bg-black/55 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 id="dialog-title" className="font-inter-bold text-2xl leading-8 font-bold">{panel?.title}</h2>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close dialog" className="grid size-11 shrink-0 cursor-pointer place-items-center border border-plum text-2xl text-ink hover:bg-[#f2edf4]">×</button>
        </div>
        <div className="space-y-4">
          {panel?.content}
          {panel?.waitlist && (
            interests.includes(panel.title)
              ? <p role="status" className="bg-[#eee9f0] p-4">Interest noted for this session. Nothing was sent.</p>
              : <form onSubmit={saveInterest} className="flex flex-col items-start gap-3">
                <p>This preview can note your interest for this session only. It does not send your email or enroll you.</p>
                <label htmlFor="waitlist-email" className="font-inter-bold font-bold">Email address</label>
                <input id="waitlist-email" name="email" type="email" autoComplete="email" required className="min-h-11 w-full border border-plum px-3" />
                <Button>Note my interest</Button>
              </form>
          )}
        </div>
      </dialog>
    </div>
  )
}

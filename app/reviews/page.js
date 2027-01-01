import Link from 'next/link'

export const metadata = {
  title: 'Customer Reviews',
  description:
    'First Arb Tree Services is rated 5.0 out of 5 from 28 Google reviews. Read what our customers in Cheltenham, Gloucester and across Gloucestershire say about our tree work. Call 01452 904720.',
  alternates: { canonical: '/reviews' },
  openGraph: {
    title: 'Customer Reviews | First Arb',
    description:
      'First Arb Tree Services is rated 5.0 out of 5 from 28 Google reviews. Read what our customers in Cheltenham, Gloucester and across Gloucestershire say about our tree work. Call 01452 904720.',
    url: 'https://www.firstarb.co.uk/reviews',
    siteName: 'First Arb Tree Services',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'First Arb Tree Services' }],
  },
}

const GOOGLE_REVIEW_URL = 'https://g.page/r/CRxb75fUsv96EBM/review'

const WHATSAPP_URL =
  "https://wa.me/447825638314?text=Hello%20First%20Arb%2C%20I%27d%20like%20a%20quote%20for%20some%20tree%20work.%20Here%27s%20a%20photo%20of%20the%20tree%3A"

// Reviews shown word for word as they appear on Google, newest first.
// Every review below is 5 stars. Polly Moyer left stars only, with no text.
const reviews = [
  {
    name: 'Robin McKinnon',
    text: 'I have used First Arb a few times now both for a couple of commercial properties I look after and for my own garden. Always reliable and great service, competitive prices and they leave the site tidy. Highly recommended.',
  },
  {
    name: 'Sally Yallup',
    text: "Nik and his team transformed our garden last year ,we had 2 very overgrown hedges which we couldn't manage, they had a severe hair cut and this year have been a wonderful cover and habitat for the birds and bees. Also Nik gave a magnificent oak tree the tender care it needed to carry on being magnificent . The team left the garden tidy and it was a pleasure to have them working in our garden. Many Thanks Sally and Grant .",
  },
  {
    name: 'john smith',
    text: 'Prior arrangements and the job itself all efficiently carried out as agreed. The cuttings were shredded and removed from the site leaving the garden clear.',
  },
  {
    name: 'David Holland',
    text: 'Brilliant blokes who are really knowledgeable, extremely friendly and helpful. Very good value and fast responding. Well worth a call.',
  },
  {
    name: 'Isabelle Kent',
    text: "Can't recommend these guys enough! Nik and his team are knowledgeable, prompt, very tidy and affordable. Brilliant service every time.",
  },
  {
    name: 'Mike Gleed',
    text: 'Nick & Craig did a brilliant job ! They cut the top of our hedge and also cut branches from a tree overhanging into our garden. Communication was great and they tidied up afterwards.',
  },
  {
    name: 'Tim Mahon',
    text: 'In an age of too many slipshod or cowboy contractors, it is TRULY a joy to find a professional who is reliable, knowledgeable, fair priced and does a GREAT job. From first enquiry to final clean up, Nik was helpful, friendly and efficient. Our ash tree is 60 years old and we wanted to preserve it for many years to come, Nik assessed the situation and pruned with expertise and care. The job took just 3 hours and everything was left tidy. Would recommend 100%!',
  },
  {
    name: 'Frances Hackett',
    text: 'A fantastic job First Arb! Nik and Craig are extremely knowledgeable, confident and professional, they did a fantastic job removing several large trees and then cleared up afterwards. We would not hesitate to recommend them to anyone.',
  },
  {
    name: 'Brian Chapman',
    text: 'Excellent and proficient service; good communications. Have used their services twice now and would not hesitate to contact them again if/when needed.',
  },
  {
    name: 'Matt Jenner',
    text: 'A great experience from start to finish! Nik visited and quoted quickly and knowledgeably. The work was carried out in an efficient and tidy manner and Nik and the team were personable throughout. They were happy to explain and advise throughout the job and dealt with neighbours concerns well. A few minor things were overlooked and these were addressed straight away with no quibbles. Genuinely great service and would happily recommend and use again.',
  },
  {
    name: 'robert laird',
    text: 'Thanks Nik and team, you are super efficient with excellent communications, safe working methods, all acutally first class. Will have no hesitation using you again and recommending to friends and family.',
  },
  {
    name: 'Gillian Banks',
    text: 'Gave knowledgeable and reassuring advice about a tree fungus. No charge. Very happy',
  },
  {
    name: 'Katy Emily Green',
    text: 'Nik, Craig and Jack did a fantastic job on 5 trees that needed some serious trimming/ felling. Nik is very knowledgeable about trees and clearly explains what needs to be done and why. The lads were all super polite and friendly, very professional and did an amazing job at clearing up afterwards. Would highly recommend. Their prices are also very reasonable.',
  },
  {
    name: 'Saxone Maguire',
    text: 'First Arb did a great job of taking our much loved but dying cherry tree down with lots of sympathy and care. They were really friendly and professional and I would highly recommend their services.',
  },
  {
    name: 'Frank Jewell',
    text: 'First class service in terrible weather felling two dead apple trees and expertly pruning two more. They worked hard all day and cleared up completely. I would happily use First Arb again and recommend them to everyone.',
  },
  {
    name: 'Pauline',
    text: 'Always had good advice and professional service. Everything left very tidy after work last week. Definitely recommend!',
  },
  {
    name: 'Lucie Adlem',
    text: '100% reliable and are amazing at what they do. First Arb have maintained some evergreen trees for us for several years, they are always very tidy and polite. Would recommend them.',
  },
  {
    name: 'will',
    text: 'Always had first class service, great value and a high level of professionalism and care every time',
  },
  {
    name: 'Lana Coleman',
    text: 'Did an excellent job of removing a 30 year old bay tree which had had its day. We were also very impressed with the way they left the garden so tidy afterwards. Great service, many thanks.',
  },
  {
    name: 'michelle hammond',
    text: 'These guys are literally the best thanx so much for a fantastic job as always highly recommend',
  },
  {
    name: 'Irene Hine',
    text: 'Came yesterday...Very prompt & once again great job boys....highly recommend 👏',
  },
  {
    name: 'Essam Ahmed',
    text: 'Excellent service , very professional. They had reduce, trim and shape five trees all looking fantastic after work was completed. All work done in a day! Great team, very polite and tidy.',
  },
  {
    name: 'Kirsty Baker',
    text: 'First Arb were absolutely fantastic at felling several large trees from our property today. The guys were utterly professional, hard working and also so lovely. Would highly recommend.',
  },
  {
    name: 'Jayne Wood',
    text: 'Thank you First Arb for a friendly and professional service re-pollarding our very large Willow and reducing the fruit trees. Very tidy job, would definitely use you again and recommend to others.',
  },
  {
    name: 'Polly Moyer',
    text: null,
  },
  {
    name: 'Blake Learmonth',
    text: 'Excellent service, had them remove four trees as well as clear a 7ft space for a large fence replacement. Great communication and tidy work, will use again in the future',
  },
  {
    name: 'Dominic C-Johnson',
    text: 'Had these guys out to remove 2x trees and 4 stumps, really good job done, left no mess etc. totally recommend them.',
  },
  {
    name: 'Maria Apperley',
    text: 'Excellent service from First Arb Tree services, reduced my silver birch and hawthorne trees, left the garden very tidy and removed all the cuttings. Very professional and friendly team, would recommend.',
  },
]

function Stars() {
  return (
    <div className="flex space-x-1 mb-4" aria-label="Rated 5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5 text-amber-400"
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  // Breadcrumb schema only — no aggregateRating, as reviews are Google's.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.firstarb.co.uk' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Reviews',
        item: 'https://www.firstarb.co.uk/reviews',
      },
    ],
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <div className="bg-gray-50 pt-[196px] md:pt-[300px]">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              What Our Customers Say
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              First Arb Tree Services is rated 5.0 out of 5 from 28 Google reviews. Every
              review below is shown word for word as it appears on Google.
            </p>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 font-medium text-lg"
            >
              Read our reviews on Google — or leave us one →
            </a>
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.name} className="bg-gray-50 rounded-3xl p-8">
                <Stars />
                {review.text && (
                  <p className="text-gray-600 leading-relaxed mb-6">{review.text}</p>
                )}
                <p className="font-medium text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500">Google review</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 leading-relaxed mt-16 text-center">
            Been happy with our work?{' '}
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Leave us a Google review
            </a>{' '}
            — it takes a minute and it really helps.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-8 py-24">
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-normal text-gray-900 mb-6">Get a Quote</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Free, no-obligation quotes for tree work across Cheltenham, Gloucester and
              Gloucestershire. Call{' '}
              <a href="tel:+441452904720" className="text-green-600 hover:text-green-700 font-medium">
                01452 904720
              </a>{' '}
              or send us a photo of the tree on WhatsApp.
            </p>
            <div className="max-w-md mx-auto">
              <Link
                href="/quote"
                className="block w-full bg-green-500 text-white text-center px-8 py-4 rounded-full hover:bg-green-600 transition-colors"
              >
                Request a Quote
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full mt-4 border border-green-600 text-green-700 text-center px-8 py-4 rounded-full hover:bg-green-50 transition-colors"
              >
                Send a photo on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

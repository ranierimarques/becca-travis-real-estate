import type { Textual } from '@/types/post'

const postTitle = 'Moving to Huntsville, AL? A Two-Day Home Tour Plan'
const postDescription =
  'Tour two homes in Huntsville and Madison, try the drive both ways and save time for a second look before you head home.'

function link(text: string, href: string): Textual {
  return { type: 'link', href, openInNewTab: false, children: [{ text }] }
}

function paragraph(...parts: (string | Textual)[]) {
  return {
    type: 'paragraph' as const,
    children: parts.map(part => (typeof part === 'string' ? { text: part } : part)),
  }
}

function heading(text: string) {
  return { type: 'heading-two' as const, children: [{ text }] }
}

const children = [
  paragraph(
    'If I had two days to look at homes in Huntsville, I’d leave the last hour open. That’s when I’d want another look at the house I keep thinking about. I’d also want to try the left turn I skipped on the first visit.'
  ),
  heading('Before you book the trip'),
  paragraph(
    'Pick one listing in ',
    link('Huntsville', '/communities/huntsville'),
    ' and one in ',
    link('Madison', '/areas/madison'),
    ' that you’d seriously consider at your budget. Ask about showing times and whether you could come back for a second visit. Call the homes A and B on your ',
    link('printable tour plan', '/move-tools#tour'),
    '.'
  ),
  paragraph(
    'Choose one public destination you’d visit on a regular weekday. Use the same entrance for both drives. If school assignment matters to you, ',
    link('check the county record for each address', '/areas/madison#school-zones'),
    ' and ask the district to confirm the school for the grade and year you need.'
  ),
  heading('Day one in Huntsville'),
  paragraph(
    'Start near home A when you’d normally leave in the morning. Drive to your chosen destination and find a parking spot. Once you’ve parked, write down how long the whole trip took. Which turn would you want to try again?'
  ),
  paragraph(
    'At the showing, walk in through the door you’d use with an armful of groceries. Follow that path to the kitchen. Look for a place to put down the bags, then open the pantry. That little walk can tell you something a photo of the kitchen can’t.'
  ),
  paragraph(
    'If a regular walk is part of your week, visit ',
    link(
      'Big Spring Park',
      'https://www.huntsvilleal.gov/environment/parks-recreation/parks-and-nature/find-a-park/'
    ),
    ' at 200 Church Street in ',
    link('downtown Huntsville', '/areas/downtown-huntsville'),
    '. How much of a lunch break would you spend getting there and back? Later, return to your morning destination and time the drive back to home A.'
  ),
  heading('Day two in Madison'),
  paragraph(
    'Repeat the morning drive from home B at the same hour. During the showing, try the grocery trip again. Then measure one space you’d hate to guess about. Will the dining table fit with enough room to pull the chairs out?'
  ),
  paragraph(
    'For your walking stop, try the paved trail at ',
    link(
      'Dublin Memorial Park',
      'https://www.madisonal.gov/Facilities/Facility/Details/352'
    ),
    '. If you’d usually meet someone for lunch instead, use the city’s ',
    link(
      'downtown Madison parking map',
      'https://www.madisonal.gov/DocumentCenter/View/18367/Downtown-Public-Parking-Map---Updated'
    ),
    ' to pick a spot near Main Street. Check the signs when you arrive.'
  ),
  heading('Would the drive home change your mind?'),
  paragraph(
    'Time the drive back to home B at the same hour you tested yesterday. Now imagine home A takes 18 minutes in the morning and 31 coming back. Home B takes 23 minutes out and 18 back. Home A wins the morning by five minutes. Add the return trip and you get 49 minutes for A and 41 for B. Home B saves eight minutes a day. That’s 24 minutes in a three-day week. These are made-up times. Use your own round trips.'
  ),
  paragraph(
    'Use that last hour for a second showing if you can. If you only have a weekend, keep the weekday drive on your list of open questions.'
  ),
  paragraph(
    'Want help planning the visit? ',
    link('Request a 15-minute relocation conversation', '/consult?intent=qa'),
    '. Bring two listing links, your move month and the question you most want answered before you leave town.'
  ),
]

const text = children
  .map(block =>
    block.children
      .map(part =>
        'text' in part ? part.text : part.children.map(child => child.text).join('')
      )
      .join('')
  )
  .join('\n\n')

// A later CMS edit must take precedence over this reviewed snapshot.
const reviewed = Date.parse('2023-05-23T21:03:52.384572+00:00')
const revision = '2026-12-26T17:39:00.000Z'

export function withHuntsvilleVisit<
  T extends {
    slug: string
    updatedAt: string
    postTitle: string
    postContent: { text: string }
  }
>(post: T) {
  if (
    post.slug !== 'movingtohuntsville' ||
    post.postTitle !== 'Are you thinking about moving to Huntsville, Al?' ||
    Date.parse(post.updatedAt) !== reviewed
  )
    return post

  return {
    ...post,
    postTitle,
    postDescription,
    postBanner: { url: '/images/real/big-spring-park.webp' },
    postBannerAlt: 'Big Spring Park in downtown Huntsville, Alabama',
    updatedAt: revision,
    postContent: { ...post.postContent, text, raw: { children } },
  }
}

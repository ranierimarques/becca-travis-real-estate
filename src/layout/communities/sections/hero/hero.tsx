import { StaticImageData } from 'next/image'
import { Button, Image } from '@/common'
import { Hat } from '@/shared'
import { Section } from '@/template'
import { PhotoLink } from '../../../../components/shared/photo-link'
import * as S from './hero.styles'
import * as Img from './images'

interface HeroProps {
  communityName: string
}

type Communities = {
  [key: string]: {
    title: string
    description: string
    image: StaticImageData | string
    imageAlt: string
    caption: string
    creditId?: string
  }
}

const communities: Communities = {
  harvest: {
    title: 'Get to know Harvest',
    description:
      'Explore northwest Madison County with a practical guide to local neighborhoods, everyday routes, and the details to check by address.',
    image: Img.harvest,
    imageAlt: 'Wooded hills in warm evening light',
    creditId: 'harvest',
    caption: 'Wooded hills · illustrative view',
  },
  huntsville: {
    title: 'Find your place in Huntsville',
    description:
      'Explore Huntsville neighborhoods and compare home styles, commute routes, and the places that shape your daily routine.',
    image: '/images/home-inspiration/big-spring-park-camera-roll.webp',
    imageAlt: 'Fountain and skyline at Big Spring Park in downtown Huntsville',
    caption: 'Big Spring Park, Huntsville',
  },
  'hampton cove': {
    title: 'Explore Hampton Cove',
    description:
      'Get to know southeast Huntsville, from neighborhood settings to the questions worth checking before you choose an address.',
    image: Img.haysNaturePreserve,
    imageAlt: 'Footbridge over the Flint River at Hays Nature Preserve',
    creditId: 'hays',
    caption: 'Flint River Greenway, Hays Nature Preserve',
  },
  decatur: {
    title: 'Explore life in Decatur',
    description:
      'Start with the river city’s neighborhoods, downtown character, and the local details that can shape your home search.',
    image: Img.bankStreetDecatur,
    imageAlt: 'Historic buildings on Bank Street in Decatur',
    creditId: 'decatur',
    caption: 'Bank Street, Decatur',
  },
  athens: {
    title: 'Make room for Athens',
    description:
      'Compare historic Athens and nearby Limestone County communities with a clear guide to local settings and address-specific details.',
    image: Img.limestoneCourthouse,
    imageAlt: 'Limestone County Courthouse in downtown Athens',
    creditId: 'athens',
    caption: 'Limestone County Courthouse, Athens',
  },
  meridianville: {
    title: 'Discover Meridianville',
    description:
      'Explore north Madison County neighborhoods, open settings, and the services and school assignments to verify for each property.',
    image: Img.meridianville,
    imageAlt: 'Mature trees around an open green lawn',
    creditId: 'meridianville',
    caption: 'Trees and open lawn · illustrative view',
  },
}

export function getCommunityHero(communityName: string) {
  const normalizedName = communityName.toLowerCase().replace(/-/g, ' ')
  return communities[normalizedName] || communities.huntsville
}

export function Hero({ communityName }: HeroProps) {
  const community = getCommunityHero(communityName)

  return (
    <Section hasMaxWidth background="rgba($colors$tangerine5Rgb, 0.3)">
      <S.Container>
        <S.Copy>
          <Hat>{communityName}</Hat>
          <S.Title>{community.title}</S.Title>
          <S.Description>{community.description}</S.Description>
          <S.Actions>
            <Button href="/areas" size="2">
              Compare North Alabama areas
            </Button>
            <Button href="/contact-us" size="2" outlined>
              Talk with Becca
            </Button>
          </S.Actions>
        </S.Copy>

        <S.Figure>
          <S.ImageFrame>
            <Image
              priority
              src={community.image}
              alt={community.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1184px) 48vw, 520px"
              style={{ objectFit: 'cover' }}
            />
          </S.ImageFrame>
          <S.ImageSource>
            {community.creditId ? (
              <PhotoLink id={community.creditId} label={community.caption} />
            ) : (
              community.caption
            )}
          </S.ImageSource>
        </S.Figure>
      </S.Container>
    </Section>
  )
}

import Link from 'next/link'
import { Button, Flex, Image } from '@/common'
import { Section } from '@/template'
import * as S from './about-huntsville.styles'
import { huntsville } from './images'

export function AboutHuntsville() {
  return (
    <Section
      hasMaxWidth
      padding="4"
      direction="horizontal"
      css={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr',
        gap: 40,

        '@bp4': {
          gridTemplateColumns: 'auto',
          justifyContent: 'center',
        },
      }}
    >
      <S.TextContainer>
        <S.Title>Where should I start looking in Huntsville?</S.Title>
        <S.Paragraph>
          If you have one day in town, pick two homes and one stop you make every week.
          Drive to that stop from each front door. In Five Points, check where you’d park
          when you get back. In Town Madison, repeat the trip on a game day at Toyota
          Field. Which trip would you want to make twice a day?
        </S.Paragraph>
        <Flex css={{ gap: 12, flexWrap: 'wrap' }}>
          <Button
            href="/communities/huntsville"
            size={{
              '@initial': '3',
              '@bp1': '2',
            }}
          >
            Explore Huntsville
          </Button>
          <Button
            href="/north-alabama-closing-checklist#property-taxes"
            outlined
            size={{
              '@initial': '3',
              '@bp1': '2',
            }}
          >
            Property taxes & closing checklist
          </Button>
        </Flex>
        <p style={{ marginTop: 20, lineHeight: 1.7, color: '#58243c' }}>
          <Link href="/huntsville-faq" style={{ textDecoration: 'underline' }}>
            Get answers about local schools, inspections and closing costs
          </Link>
        </p>
      </S.TextContainer>
      <S.ImageContainer>
        <Image
          src={huntsville}
          alt="Huntsville and surrounding landscape from above"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1184px) 44vw, 520px"
        />
      </S.ImageContainer>
    </Section>
  )
}

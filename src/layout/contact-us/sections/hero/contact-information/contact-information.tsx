import { Flex } from '@/common'
import { MailSvg, PhoneSvg } from '../svgs'
import * as S from './contact-information.styles'

export function ContactInformation() {
  return (
    <S.Card>
      <S.CardContainer>
        <S.Title>Contact information</S.Title>
        <S.Description>
          Becca Travis · Associate Broker · Coldwell Banker First. Brokerage office at 2410 L &amp; N Drive, Suite C, Huntsville, AL 35801. Please contact me before visiting.
        </S.Description>

        <Flex
          direction={{
            '@initial': 'column',
            '@bp4': 'row',
          }}
          css={{
            gap: 24,

            '@bp4': {
              gap: 32,
              justifyContent: 'center',
            },

            '@bp2': {
              flexDirection: 'column',
              gap: 16,
            },
          }}
        >
          <S.Contact>
            <S.SvgBackground>
              <MailSvg />
            </S.SvgBackground>

            <Flex direction="column" align="start" css={{ gap: 4 }}>
              <S.ContactTitle>Email</S.ContactTitle>
              <S.ContactInfo><a style={{color:"inherit",textDecoration:"underline"}} href="mailto:becca@beccatravis.com">becca@beccatravis.com</a></S.ContactInfo>
            </Flex>
          </S.Contact>

          <S.Contact>
            <S.SvgBackground>
              <PhoneSvg />
            </S.SvgBackground>

            <Flex direction="column" align="start" css={{ gap: 4 }}>
              <S.ContactTitle>Phone number</S.ContactTitle>
              <S.ContactInfo><a style={{color:"inherit",textDecoration:"underline"}} href="tel:+12563189066">(256) 318-9066</a></S.ContactInfo>
            </Flex>
          </S.Contact>
        </Flex>

        <S.Svg />
      </S.CardContainer>
    </S.Card>
  )
}

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { Box } from '@/common'
import { NavigationMobile } from '..'
import * as Svg from '../svgs'
import * as S from './main-navbar.styles'

const Navigation = dynamic(
  () => import('../navigation/navigation').then(module => module.Navigation),
  { ssr: false, loading: () => <div /> }
)
const Contact = dynamic(() => import('@/shared').then(module => module.Contact), {
  ssr: false,
  loading: () => <div />,
})
const DropdownLanguage = dynamic(() => import('../dropdown-language/dropdown-language'), {
  ssr: false,
  loading: () => <div />,
})

export function MainNavbar() {
  const [isOpen, setIsOpen] = useState(false)

  function toggleMenuVisibility() {
    setIsOpen(oldValue => !oldValue)
    document.body.dataset['overflow'] = String(!isOpen)
  }

  function hiddenMenuVisibility() {
    setIsOpen(false)
    document.body.dataset['overflow'] = 'false'
  }

  return (
    <S.Nav aria-label="Site navigation">
      <S.Link
        href="/"
        aria-label="Becca Travis, Associate Broker · AL 000126941-1, home"
        onClick={hiddenMenuVisibility}
      >
        <Svg.Logo />
        <S.Credential>Associate Broker · AL 000126941-1</S.Credential>
      </S.Link>

      <Box
        css={{
          display: 'none',
          alignItems: 'center',
          gap: 24,
          '@bp4': { display: 'flex' },
          '@bp1': { gap: 14 },
        }}
      >
        <DropdownLanguage>
          <S.LargeLanguage aria-hidden="true" />
        </DropdownLanguage>
        <button
          type="button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          style={{ background: 'transparent', border: 0, padding: 0 }}
          onClick={toggleMenuVisibility}
        >
          <S.MobileBars aria-hidden="true" isVisible={!isOpen} />
          <S.MobileClose aria-hidden="true" isVisible={isOpen} />
        </button>

        <NavigationMobile isOpen={isOpen} toggleMenuVisibility={toggleMenuVisibility} />
      </Box>

      <Box css={{ display: 'flex', alignItems: 'center', '@bp4': { display: 'none' } }}>
        <Navigation />
        <Contact css={{ marginLeft: 16 }} />
      </Box>
    </S.Nav>
  )
}

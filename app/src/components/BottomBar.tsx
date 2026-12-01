/** @jsxImportSource @emotion/react */
import { jsx, css } from '@emotion/react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import book from '../images/icons/book.svg'
import groupWork from '../images/icons/groupWork.svg'
import home from '../images/icons/home.svg'
import person from '../images/icons/person.svg'
import { useContext } from 'react'
import EventContext from '../contexts/EventContext'
import { colors } from '../utils/style'

const spacer = css`
  width: 8px;
  display: inline-block;
`

const item = css`
  padding: 10px 0 5px;
  width: 80px;
  display: inline-block;
  text-align: center;
  cursor: pointer;
  user-select: none;
  color: inherit;
  text-decoration: none;
  border-top: 3px solid transparent;
  &:hover,
  &:focus {
    background-color: #f7f8fa;
  }
  &:active {
    background-color: #dbdfe6;
  }
  img {
    user-select: none;
    /* iPhoneでタップしたときのハイライトを削除 */
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  }
`

// 現在地のタブ
const itemActive = css`
  background-color: #f7f8fa;
  border-top-color: ${colors.gray900};
`

// 一番押してほしいタブ(サークル)
const itemPrimary = css`
  background-color: ${colors.primaryDarker};
  /* 枠線は画素に合わせて描かれ、背景の端のにじみと差が出て線に見えるため、余白で高さを合わせる */
  border-top-width: 0;
  padding-top: 13px;
  color: white;
  &:hover,
  &:focus {
    background-color: #1a3d73;
  }
  &:active {
    background-color: #17376a;
  }
  img {
    filter: brightness(0) invert(1);
  }
`

const label = css`
  font-size: 12px;
  font-weight: bold;
  margin-top: 1px;
`

const icon = css`
  display: block;
  margin: 0 auto;
`

type MenuItem = {
  key: 'home' | 'circles' | 'books' | 'mypage'
  href: string
  icon: { src: string }
  label: string
  primary?: boolean
  exact?: boolean
}

// 技書博15はサークル情報が未公開のため、サークル・頒布物は技書博14への導線にする
const useMenuItems = (): MenuItem[] => {
  const { eventId } = useContext(EventContext)
  const targetId = eventId === 'gishohaku15' ? 'gishohaku14' : eventId
  const n = targetId.replace('gishohaku', '')
  return [
    {
      key: 'home',
      href: eventId === 'gishohaku15' ? '/' : `/${eventId}`,
      icon: home,
      label: 'ホーム',
      exact: true,
    },
    {
      key: 'circles',
      href: `/${targetId}/circles`,
      icon: groupWork,
      label: `${n}のサークル`,
      primary: true,
    },
    {
      key: 'books',
      href: `/${targetId}/books`,
      icon: book,
      label: `${n}の頒布物`,
    },
    {
      key: 'mypage',
      href: `/${eventId}/mypage`,
      icon: person,
      label: 'マイページ',
    },
  ]
}

const useIsActive = () => {
  const { asPath } = useRouter()
  const path = asPath.split(/[?#]/)[0].replace(/\/$/, '') || '/'
  // ホームは `/gishohaku14` のように他のページの先頭と一致するため、完全一致だけにする
  return (href: string, exact = false) =>
    exact || href === '/'
      ? path === href || /^\/gishohaku\d+$/.test(path)
      : path === href || path.startsWith(`${href}/`)
}

// スマホ幅: 下部タブ
const BottomBar = () => {
  const items = useMenuItems()
  const isActive = useIsActive()
  return (
    <>
      <div
        css={css`
          position: fixed;
          bottom: -4px;
          width: 100%;
          z-index: 10;
          white-space: nowrap;
          @media screen and (min-width: 980px) {
            display: none;
          }
        `}>
        <div
          css={css`
            border: 1px solid #eee;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
            background-color: white;
            display: flex;
            justify-content: center;
            padding-bottom: 4px;
            padding-bottom: calc(constant(safe-area-inset-bottom) + 4px);
            padding-bottom: calc(env(safe-area-inset-bottom) + 4px);
            transition: padding-bottom 0.15s ease-out;
          `}>
          <span css={spacer} />
          {items.map((it) => (
            <Link
              key={it.key}
              href={it.href}
              css={[item, isActive(it.href, it.exact) && itemActive, it.primary && itemPrimary]}
              aria-current={isActive(it.href, it.exact) ? 'page' : undefined}>
              <img src={it.icon.src} width={28} css={icon} />
              <div css={label}>{it.label}</div>
            </Link>
          ))}
          <span css={spacer} />
        </div>
      </div>
      <SideMenu />
    </>
  )
}

// PC幅: 右側のフローティングメニュー
const SideMenu = () => {
  const items = useMenuItems()
  const isActive = useIsActive()
  return (
    <nav
      css={css`
        display: none;
        @media screen and (min-width: 980px) {
          display: block;
        }
        position: fixed;
        top: 100px;
        right: 24px;
        width: 176px;
        z-index: 10;
        background: white;
        border: 1px solid #eee;
        border-radius: 12px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.14);
        padding: 8px;
      `}>
      <div
        css={css`
          font-size: 12px;
          font-weight: 800;
          color: ${colors.primaryDarker};
          padding: 6px 8px 8px;
          border-bottom: 1px solid #eee;
          margin-bottom: 4px;
        `}>
        メニュー
      </div>
      {items.map((it) => (
        <Link
          key={it.key}
          href={it.href}
          aria-current={isActive(it.href, it.exact) ? 'page' : undefined}
          css={css`
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px 8px;
            border-radius: 8px;
            color: ${colors.gray900};
            text-decoration: none;
            font-size: 14px;
            font-weight: bold;
            &:hover,
            &:focus {
              background-color: #f7f8fa;
            }
            ${isActive(it.href, it.exact) ? 'background-color: #e3ecf8;' : ''}
            ${it.primary
              ? `background-color: ${colors.primaryDarker}; color: white; &:hover, &:focus { background-color: #1a3d73; } img { filter: brightness(0) invert(1); }`
              : ''}
          `}>
          <img src={it.icon.src} width={22} />
          <span>{it.label}</span>
        </Link>
      ))}
    </nav>
  )
}

export default BottomBar

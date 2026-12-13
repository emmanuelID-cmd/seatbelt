'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { supabase } from '@/lib/supabase'
import { apiRequest } from '@/lib/apiClient'
import Icon, { type IconName } from '@/components/Icons'
import BrandLogo from '@/components/BrandLogo'

const links: {href:string;label:string;icon:IconName}[] = [
  {href:'/feed',label:'Feed',icon:'home'}, {href:'/nearby',label:'Nearby',icon:'pin'},
  {href:'/post',label:'Post',icon:'plus'}, {href:'/dms',label:'Messages',icon:'chat'},
  {href:'/profile',label:'Profile',icon:'user'},
]
const BackNavigation=createContext<(()=>void)|null>(null)
const Unread=createContext(0)
type PageHeader={title:string;showBack:boolean}|null
const HeaderSetter=createContext<(header:PageHeader)=>void>(()=>undefined)
/** Pages publish their title and back arrow; the banner shows them beside the brand on wide screens. */
export function usePageHeader(){return useContext(HeaderSetter)}
/** Unread notification count loaded by the app shell, for the header bell. */
export function useUnreadCount(){return useContext(Unread)}
export function useBackNavigation(fallback='/'){
  const back=useContext(BackNavigation),router=useRouter()
  return back||(()=>router.push(fallback))
}

export default function AppChrome({children,footer}:{children:ReactNode;footer:ReactNode}) {
  const pathname=usePathname(),router=useRouter()
  const [signedIn,setSignedIn]=useState(false)
  const [authResolved,setAuthResolved]=useState(false)
  const [userId,setUserId]=useState<string|null>(null)
  const [unread,setUnread]=useState(0)
  const [header,setHeader]=useState<PageHeader>(null)
  const previous=useRef<string|null>(null)
  const current=useRef(pathname)
  const standard=['/feed','/nearby','/post','/dms','/profile','/driver-eligibility','/verify-identity'].includes(pathname)||pathname.startsWith('/messages/')
  // The Admin side is separate: its own sign-in, banner and sign-out, and no Rider/Driver tabs or member alerts.
  const adminPage=pathname==='/admin'||pathname.startsWith('/admin/')
  const protectedPage=standard||pathname==='/notifications'||pathname.startsWith('/profile/')||(adminPage&&pathname!=='/admin/sign-in')

  useEffect(()=>{
    let mounted=true
    void supabase.auth.getSession().then(({data})=>{if(mounted){setSignedIn(Boolean(data.session));setUserId(data.session?.user.id||null);setAuthResolved(true)}})
    const {data}=supabase.auth.onAuthStateChange((_event,session)=>{setSignedIn(Boolean(session));setUserId(session?.user.id||null);setAuthResolved(true);if(!session)setUnread(0)})
    return ()=>{mounted=false;data.subscription.unsubscribe()}
  },[])
  useEffect(()=>{
    if(current.current!==pathname){previous.current=current.current;current.current=pathname}
  },[pathname])
  useEffect(()=>{
    if(!signedIn||adminPage)return
    let stopped=false
    async function update(){
      if(document.visibilityState!=='visible')return
      try{
        await apiRequest('/api/account',{method:'POST',body:JSON.stringify({action:'heartbeat'})})
        const data=await apiRequest<{unreadCount:number}>('/api/notifications')
        if(!stopped)setUnread(data.unreadCount)
      }catch{/* Screen-specific API calls present actionable errors. */}
    }
    void update()
    const timer=setInterval(()=>void update(),60000)
    return ()=>{stopped=true;clearInterval(timer)}
  },[signedIn,userId,adminPage])

  // An Admin/Staff login never uses the member app: on any member page it returns to the Admin home.
  useEffect(()=>{
    if(!signedIn||adminPage)return
    let active=true
    void apiRequest<{linkedAs:string|null}>('/api/account/role').then(role=>{if(active&&role.linkedAs)router.replace('/admin')}).catch(()=>undefined)
    return ()=>{active=false}
  },[signedIn,userId,adminPage,router])

  function goBack(){
    const previousPath=previous.current?.split('?')[0]
    // Admin pages go back only within the Admin side, never into the member app.
    if(adminPage){if(previousPath&&previousPath.startsWith('/admin')&&previousPath!=='/admin/sign-in')router.back();else router.push('/admin');return}
    if(signedIn&&(!previousPath||(previousPath==='/login'||previousPath==='/landing'))){router.replace('/feed');return}
    if(previous.current)router.back();else router.push(signedIn?'/feed':'/')
  }
  // One pinned banner on every page: the brand, then (wide screens) back arrow and title, then bell and settings.
  const banner=<header className="app-banner">
    <Link href={adminPage?'/admin':signedIn?'/feed':'/landing'} className="banner-brand" aria-label={adminPage?'Seatbelt Admin home':'Seatbelt home'}><BrandLogo size={32}/><span>{adminPage?'SEATBELT ADMIN':'SEATBELT'}</span></Link>
    {header&&<div className="banner-nav">{header.showBack&&<button type="button" className="back-button" aria-label="Go back" onClick={goBack}>←</button>}<span className="banner-title" aria-hidden="true">{header.title}</span></div>}
    <div className="banner-actions">{adminPage?(signedIn&&pathname!=='/admin/sign-in'?<button type="button" className="banner-link" style={{background:'none',border:0,cursor:'pointer'}} onClick={()=>void supabase.auth.signOut().then(()=>router.replace('/admin/sign-in'))}>Sign out</button>:null):signedIn?<>
      <Link href="/notifications" className="header-bell" aria-label={`Notifications${unread?`, ${unread} unread`:''}`}><Icon name="bell"/>{unread>0&&<span className="header-bell-dot" aria-hidden="true"/>}</Link>
      <Link href="/profile/settings" className="settings-gear" aria-label="Settings" title="Settings"><Icon name="gear"/></Link>
    </>:pathname==='/landing'?<Link href="/about" className="banner-link">About</Link>:null}</div>
  </header>
  return <BackNavigation.Provider value={goBack}><Unread.Provider value={unread}><HeaderSetter.Provider value={setHeader}><div className={`app-frame${signedIn&&standard?' with-bottom-nav':''}`}>
    {banner}
    <div className="app-content" key={userId||'signed-out'}>{protectedPage&&!authResolved?<p className="status-note" role="status"><span className="loading-indicator"/>Checking your session…</p>:protectedPage&&!signedIn?<main className="account-page"><h1>Sign in to continue</h1><Link className="primary-button" href={adminPage?'/admin/sign-in':'/landing'}>{adminPage?'Admin sign-in':'Sign in'}</Link></main>:children}</div>
    {footer}
    {signedIn&&standard&&<nav className="bottom-navigation" aria-label="Main navigation">{links.map(link=><Link key={link.href} href={link.href} aria-current={pathname===link.href?'page':undefined}><Icon name={link.icon} />{link.label}</Link>)}</nav>}
  </div></HeaderSetter.Provider></Unread.Provider></BackNavigation.Provider>
}

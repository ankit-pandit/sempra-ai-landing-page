'use client'
import { useState, useEffect, useRef } from 'react'
import s from './WhatsAppDemo.module.css'

const DEMO = {
  de: {
    placeholder: 'Nachricht schreiben...',
    messages: [
      { from: 'user' as const, msg: 'Hallo, ich möchte meine Wohnung bewerten lassen.', delay: 0 },
      { from: 'bot' as const, msg: 'Guten Tag! 👋 Ich bin der Sempra Assistent. Gerne helfe ich Ihnen weiter. Können Sie mir die Adresse und ungefähre Größe der Wohnung nennen?', delay: 1200 },
      { from: 'user' as const, msg: '3-Zimmer, ca. 85m², München-Schwabing', delay: 2800 },
      { from: 'bot' as const, msg: 'Perfekt, vielen Dank! Für eine professionelle Bewertung vor Ort — wie wäre es mit einem Termin am Dienstag um 10:00 Uhr?', delay: 4200 },
      { from: 'user' as const, msg: 'Ja, passt!', delay: 5800 },
      { from: 'bot' as const, msg: '✅ Termin bestätigt für Di. 10:00 Uhr. Sie erhalten eine Bestätigung per WhatsApp. Unser Makler wird sich bestens vorbereiten!', delay: 6800 },
    ],
  },
  en: {
    placeholder: 'Type a message...',
    messages: [
      { from: 'user' as const, msg: 'Hi, I\'d like to get my apartment valued.', delay: 0 },
      { from: 'bot' as const, msg: 'Hello! 👋 I\'m the Sempra Assistant. Happy to help. Can you tell me the address and approximate size?', delay: 1200 },
      { from: 'user' as const, msg: '3 rooms, ~85m², Munich-Schwabing', delay: 2800 },
      { from: 'bot' as const, msg: 'Great, thank you! For a professional on-site valuation — how about Tuesday at 10:00 AM?', delay: 4200 },
      { from: 'user' as const, msg: 'Yes, works!', delay: 5800 },
      { from: 'bot' as const, msg: '✅ Appointment confirmed for Tue 10:00 AM. You\'ll receive a WhatsApp confirmation. Our agent will be fully prepared!', delay: 6800 },
    ],
  },
}

export default function WhatsAppDemo({ locale = 'de' }: { locale?: string }) {
  const [open, setOpen] = useState(false)
  const [visibleCount, setVisibleCount] = useState(0)
  const [typing, setTyping] = useState(false)
  const chatRef = useRef<HTMLDivElement>(null)
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])
  const d = locale === 'en' ? DEMO.en : DEMO.de

  useEffect(() => {
    if (!open) return

    setVisibleCount(0)
    setTyping(false)
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    d.messages.forEach((msg, i) => {
      if (msg.from === 'bot' && i > 0) {
        const typingTimer = setTimeout(() => setTyping(true), msg.delay - 800)
        timersRef.current.push(typingTimer)
      }
      const showTimer = setTimeout(() => {
        setTyping(false)
        setVisibleCount(i + 1)
      }, msg.delay)
      timersRef.current.push(showTimer)
    })

    return () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
    }
  }, [open, d.messages])

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [visibleCount, typing])

  const time = (i: number) => `${9 + Math.floor(i / 2)}:${String(i * 5 + 10).padStart(2, '0')}`

  return (
    <>
      {/* Floating WhatsApp Button */}
      <button
        className={`${s.fab} ${open ? s.fabHidden : ''}`}
        onClick={() => setOpen(true)}
        aria-label="WhatsApp Demo"
      >
        <svg className={s.fabIcon} viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className={s.fabPulse} />
      </button>

      {/* Demo Chat Window */}
      {open && (
        <div className={s.chatWindow}>
          <div className={s.chatHeader}>
            <div className={s.chatAvatar}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </div>
            <div className={s.chatHeaderInfo}>
              <span className={s.chatHeaderName}>Sempra Assistent</span>
              <span className={s.chatHeaderStatus}>
                <span className={s.chatOnlineDot} />
                online
              </span>
            </div>
            <button className={s.chatClose} onClick={() => setOpen(false)} aria-label="Close">
              &times;
            </button>
          </div>

          <div className={s.chatBody} ref={chatRef}>
            {d.messages.slice(0, visibleCount).map((msg, i) => (
              <div
                key={i}
                className={msg.from === 'user' ? s.msgOut : s.msgIn}
              >
                {msg.msg}
                <span className={s.msgTime}>{time(i)}</span>
              </div>
            ))}
            {typing && (
              <div className={s.msgIn}>
                <div className={s.typingDots}>
                  <span /><span /><span />
                </div>
              </div>
            )}
          </div>

          <div className={s.chatFooter}>
            <div className={s.chatInput}>{d.placeholder}</div>
            <div className={s.chatSend}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

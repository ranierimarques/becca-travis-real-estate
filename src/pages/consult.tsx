import Link from 'next/link'
import { useRouter } from 'next/router'
import { FormEvent, useEffect, useRef, useState } from 'react'
import { MetaSEO } from '@/common'

const options = {
  repairs: [
    'Ask about repairs before selling',
    'Pergunte sobre reparos antes de vender',
    'I can help you decide which repairs to discuss before listing your home. This is a real estate conversation. Your email goes to me through Web3Forms. No contractor receives your request or your worksheet.',
    'Posso ajudar você a decidir quais reparos discutir antes de anunciar seu imóvel. O assunto é a venda do imóvel. O Web3Forms envia seu e-mail para mim. Nenhum prestador recebe seu pedido ou sua planilha.',
  ],
  story: [
    'Share your experience',
    'Conte sua experiência',
    'Only share your own words. Leave out names, addresses, dates, prices and work details. I’ll email a draft for your approval before publication.',
    'Conte apenas a sua experiência. Omita nomes, endereços, datas, preços e dados de trabalho. Enviarei o texto por e-mail para aprovação antes de publicar.',
  ],
  consult: [
    'Plan a 15-minute call',
    'Agendar uma conversa de 15 minutos',
    'Considering two homes? Bring both listing links and one question you want to settle before touring.',
    'Está em dúvida entre dois imóveis? Separe os dois anúncios e uma pergunta para a visita.',
  ],
  callback: [
    'Request a callback',
    'Pedir uma ligação',
    'Leave just your number and choose how to reach you.',
    'Informe apenas seu número e escolha como prefere receber a resposta.',
  ],
  qa: [
    'Relocation Q&A',
    'Perguntas sobre a mudança',
    'Request a private 15-minute conversation about moving to Huntsville. No employer affiliation or work details needed.',
    'Solicite uma conversa particular de 15 minutos sobre a mudança para Huntsville. Não é preciso identificar seu empregador.',
  ],
  referral: [
    'Refer a client to Huntsville',
    'Indicar um cliente para Huntsville',
    'Agents outside Alabama can start here. Use your own work email. We’ll discuss timing and brokerage requirements before exchanging client information.',
    'Corretores de outros estados podem usar seu próprio e-mail profissional. Vamos combinar os próximos passos antes de trocar dados do cliente.',
  ],
  equity: [
    'Review your home equity',
    'Revisar o valor líquido do imóvel',
    'Already own a home? Request a pricing conversation. Keep mortgage and loan documents private.',
    'Já tem imóvel? Peça uma conversa sobre preço e valor líquido. Guarde os documentos financeiros com você.',
  ],
  move: [
    'Move countdown',
    'Preparação para a mudança',
    'Request up to three planning emails before your move, covering tours, utilities and the final week.',
    'Solicite até três e-mails antes da mudança sobre visitas, serviços essenciais e a última semana.',
  ],
  maintenance: [
    'Seasonal home reminders',
    'Lembretes de manutenção',
    'Request a quarterly email for the year after closing with seasonal tasks to consider.',
    'Solicite um e-mail por trimestre durante um ano após a compra com sugestões de manutenção.',
  ],
}
type Intent = keyof typeof options
type Translate = (en: string, pt: string) => string
const zone = 'America/Chicago'
function dateOptions(pt: boolean) {
  const date = new Intl.DateTimeFormat('sv-SE', { timeZone: zone }).format(new Date())
  const start = Date.parse(date + 'T12:00:00Z')
  const fmt = new Intl.DateTimeFormat(pt ? 'pt-BR' : 'en-US', {
    timeZone: zone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
  return Array.from({ length: 21 }, (_, i) => new Date(start + (i + 1) * 86400000))
    .filter(d => d.getUTCDay() % 6 !== 0)
    .map(d => ({ date: d.toISOString().slice(0, 10), label: fmt.format(d) }))
}
function calendar(day: string, hour: string, pt: boolean, id: string) {
  const noon = Date.parse(day + 'T12:00:00Z')
  const localHour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(noon)
  )
  const time = noon + (Number(hour) - localHour) * 3600000
  const stamp = (n: number) =>
    new Date(n).toISOString().replace(/[-:]/g, '').replace('.000', '')
  const title = pt
    ? 'A confirmar - conversa com Becca Travis'
    : 'Tentative - call with Becca Travis'
  const data = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Becca Travis//Consult//EN',
    'BEGIN:VEVENT',
    'UID:' + id + '@beccatravis.com',
    'DTSTAMP:' + stamp(Date.now()),
    'DTSTART:' + stamp(time),
    'DTEND:' + stamp(time + 900000),
    'STATUS:TENTATIVE',
    'SUMMARY:' + title,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(data)
}
function source() {
  try {
    const host = document.referrer ? new URL(document.referrer).hostname : ''
    const origin =
      sessionStorage.getItem('btProfile') ||
      sessionStorage.getItem('btFirstSource') ||
      new URLSearchParams(location.search).get('utm_source') ||
      (host === location.hostname ? 'internal' : host) ||
      'direct'
    return /^[a-z0-9_.-]{1,80}$/i.test(origin) ? origin : 'other'
  } catch {
    return 'unknown'
  }
}
function Slot({ pt, t }: { pt: boolean; t: Translate }) {
  const [dates, setDates] = useState<ReturnType<typeof dateOptions>>([])
  useEffect(() => setDates(dateOptions(pt)), [pt])
  return (
    <fieldset>
      <legend>
        {t('Preferred time in Huntsville', 'Horário desejado em Huntsville')}
      </legend>
      <p>
        {t(
          'Central time. Becca will confirm availability separately.',
          'Horário central dos EUA. Becca confirmará a disponibilidade depois.'
        )}
      </p>
      <div className="btPair">
        <label>
          {t('Day', 'Dia')}
          <select name="day" required defaultValue="">
            <option value="">{t('Choose a day', 'Escolha o dia')}</option>
            {dates.map(d => (
              <option key={d.date} value={d.date}>
                {d.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Time', 'Hora')}
          <select name="hour" required defaultValue="">
            <option value="">{t('Choose a time', 'Escolha a hora')}</option>
            {[10, 13, 16].map(h => (
              <option key={h} value={h}>
                {h}:00
              </option>
            ))}
          </select>
        </label>
      </div>
    </fieldset>
  )
}
function Reply({ intent, t }: { intent: Intent; t: Translate }) {
  const callback = intent === 'callback'
  const [phone, setPhone] = useState(callback)
  const emailOnly = ['move', 'maintenance', 'referral', 'story', 'repairs'].includes(
    intent
  )
  return (
    <>
      {!emailOnly && (
        <label>
          {t('Reply by', 'Resposta por')}
          <select
            name="preference"
            defaultValue={callback ? 'call' : 'email'}
            onChange={e => setPhone(e.target.value !== 'email')}
          >
            {!callback && <option value="email">E-mail</option>}
            <option value="call">{t('Phone call', 'Ligação')}</option>
            <option value="sms">{t('Text message', 'Mensagem de texto')}</option>
          </select>
        </label>
      )}
      {phone ? (
        <label>
          {t('Phone with area code', 'Telefone com DDD')}
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            minLength={7}
            maxLength={25}
            pattern="[+]?[0-9 .\(\)\-]{7,24}"
          />
        </label>
      ) : (
        <label>
          E-mail
          <input
            type="email"
            name="email"
            autoComplete="email"
            maxLength={200}
            required
          />
        </label>
      )}
    </>
  )
}
function Consent({ intent, t }: { intent: Intent; t: Translate }) {
  const channel = intent === 'maintenance' || intent === 'move'
  const consent =
    intent === 'repairs'
      ? t(
          'I want Becca Travis to reply by email about preparing my home for sale. I am not signing up for marketing or contractor calls.',
          'Quero uma resposta da Becca Travis por e-mail sobre a preparação do imóvel para a venda. Não autorizo publicidade nem ligações de prestadores.'
        )
      : channel
      ? t(
          'I request only the emails described above. I can reply STOP to unsubscribe.',
          'Quero receber somente os e-mails descritos acima. Posso responder STOP para cancelar.'
        )
      : t(
          'I agree to a personal reply from Becca Travis by the method selected for this request only.',
          'Autorizo Becca Travis a responder somente a este pedido pelo meio escolhido.'
        )
  return (
    <label className="btCheck">
      <input type="checkbox" name="consent" value={intent} required />
      <span>{consent}</span>
    </label>
  )
}
async function send(data: FormData, intent: Intent, pt: boolean, id: string) {
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_API_KEY
  if (!key || data.get('consent') !== intent) throw Error()
  const phone = String(data.get('phone') || '')
  if (phone && !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) throw Error('phone')
  const abort = new AbortController()
  const timeout = setTimeout(() => abort.abort(), 15000)
  try {
    const language = pt ? 'Português (Brasil)' : 'English'
    const body = {
      ...Object.fromEntries(data),
      access_key: key,
      form_source: 'Consultation',
      subject: intent === 'repairs' ? 'Home sale repair inquiry' : 'New Contact Form',
      from_name: 'Becca Travis Website',
      lead_id: id,
      first_source: source(),
      intent,
      language,
      reply_language: pt ? 'pt-BR' : 'en-US',
      reply_instruction: pt ? 'Responder em português do Brasil.' : 'Reply in English.',
      ...(intent === 'story'
        ? { publication_permission: 'Pending separate approval' }
        : {}),
      time_zone: zone,
      consented_at: new Date().toISOString(),
      consent_version: intent === 'repairs' ? 'repairs-email-v1' : 'consult-v1',
      ...(intent === 'repairs'
        ? {
            reply_scope:
              'Email reply from Becca only. No contractor contact or marketing.',
          }
        : {}),
    }
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: abort.signal,
    })
    if (!response.ok || (await response.json()).success !== true) throw Error()
  } finally {
    clearTimeout(timeout)
  }
}
function Request({ intent, pt, t }: { intent: Intent; pt: boolean; t: Translate }) {
  const slot = intent === 'consult' || intent === 'qa'
  const [receipt, setReceipt] = useState<{ calendar: string } | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const lock = useRef(false)
  useEffect(() => {
    if (receipt) heading.current?.focus()
  }, [receipt])
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (lock.current) return
    const data = new FormData(event.currentTarget)
    lock.current = true
    setBusy(true)
    setError('')
    try {
      const id = crypto.randomUUID()
      const link = slot
        ? calendar(String(data.get('day')), String(data.get('hour')), pt, id)
        : ''
      await send(data, intent, pt, id)
      setReceipt({ calendar: link })
    } catch (e) {
      setError(
        e instanceof Error && e.message === 'phone'
          ? t('Check your phone number and area code.', 'Verifique o número e o DDD.')
          : t(
              'Submission could not be confirmed. Please call 256-318-9066.',
              'Não foi possível confirmar o envio. Ligue para 256-318-9066.'
            )
      )
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  if (receipt)
    return (
      <section>
        <h2 ref={heading} tabIndex={-1}>
          {t('Request sent', 'Pedido enviado')}
        </h2>
        {slot ? (
          <>
            <p>
              {t(
                'Please wait for Becca to confirm. Have your move date, priorities and questions handy.',
                'Aguarde a confirmação da Becca. Separe a data da mudança, suas prioridades e perguntas.'
              )}
            </p>
            <a download="Becca-Travis.ics" href={receipt.calendar}>
              {t(
                'Save a tentative calendar hold',
                'Reservar horário provisório na agenda'
              )}
            </a>
          </>
        ) : (
          <p>
            {t(
              'Keep a note of your main question. You can call Becca directly if your plans change.',
              'Anote sua dúvida principal. Se seus planos mudarem, ligue diretamente para a Becca.'
            )}
          </p>
        )}
      </section>
    )
  return (
    <form onSubmit={submit} method="post" aria-busy={busy}>
      <fieldset disabled={busy}>
        <legend>{t('Your request', 'Seu pedido')}</legend>
        {slot && <Slot pt={pt} t={t} />}
        {intent === 'story' && (
          <label>
            {t('Your experience', 'Sua experiência')}
            <textarea
              name="experience"
              maxLength={900}
              rows={6}
              required
              style={{
                width: '100%',
                padding: 10,
                border: '1px solid #856472',
                display: 'block',
              }}
            />
          </label>
        )}
        {intent === 'move' && (
          <label>
            {t('Move date', 'Data da mudança')}
            <input
              name="move_date"
              type="date"
              min={new Intl.DateTimeFormat('sv-SE', { timeZone: zone }).format(
                new Date()
              )}
              required
            />
          </label>
        )}
        {intent === 'maintenance' && (
          <label>
            {t('Closing date', 'Data de fechamento')}
            <input
              name="closing_date"
              type="date"
              max={new Intl.DateTimeFormat('sv-SE', { timeZone: zone }).format(
                new Date()
              )}
              required
            />
          </label>
        )}
        {slot && (
          <label>
            {t('Move month', 'Mês da mudança')}
            {slot && t(' (optional)', ' (opcional)')}
            <input
              name="move_month"
              type="month"
              min={new Date().toISOString().slice(0, 7)}
              required={!slot}
            />
          </label>
        )}
        {intent === 'consult' && (
          <details>
            <summary>
              {t('Compare two listings (optional)', 'Comparar dois imóveis (opcional)')}
            </summary>
            <p>
              {t(
                'Public listing addresses only. Leave out access codes and work locations.',
                'Use apenas endereços de imóveis anunciados. Não inclua códigos de acesso nem locais de trabalho.'
              )}
            </p>
            <label>
              {t('First listing address', 'Primeiro endereço')}
              <input name="listing_one" maxLength={180} autoComplete="off" />
            </label>
            <label>
              {t('Second listing address', 'Segundo endereço')}
              <input name="listing_two" maxLength={180} autoComplete="off" />
            </label>
          </details>
        )}
        <Reply intent={intent} t={t} />
        <p style={{ fontSize: '1rem' }}>
          {t(
            'For adults arranging real estate services. Leave out children’s information, financial documents and private work details. Web3Forms delivers your request, including the referral source, to Becca.',
            'Para adultos interessados em serviços imobiliários. Não inclua dados de crianças, documentos financeiros ou informações confidenciais do trabalho. O Web3Forms envia seu pedido à Becca, incluindo a origem da visita.'
          )}{' '}
          <Link href="/privacy-notice">
            {t('Privacy notice', 'Aviso de privacidade em inglês')}
          </Link>
        </p>
        <Consent intent={intent} t={t} />
        <button type="submit">
          {busy ? t('Sending…', 'Enviando…') : t('Send request', 'Enviar pedido')}
        </button>
      </fieldset>
      {error && <p role="alert">{error}</p>}
      <Link href="/privacy-notice">{t('Privacy notice', 'Aviso de privacidade')}</Link>
    </form>
  )
}
export default function Consultation() {
  const { query } = useRouter()
  const pt = query.lang === 'pt'
  const t: Translate = (en, br) => (pt ? br : en)
  const intent =
    typeof query.intent === 'string' &&
    Object.prototype.hasOwnProperty.call(options, query.intent)
      ? (query.intent as Intent)
      : 'consult'
  const current = options[intent]
  return (
    <main className="btConsult" lang={pt ? 'pt-BR' : 'en'}>
      <MetaSEO
        title={t(
          'Huntsville real estate consultations | Becca Travis',
          'Consultas imobiliárias em Huntsville | Becca Travis'
        )}
        description={t(
          'Request a conversation about relocating, referring clients or reviewing home equity in Huntsville, Alabama.',
          'Converse com Becca Travis sobre mudança, indicação de clientes ou imóveis em Huntsville, Alabama.'
        )}
        image="/sharing-cards/og-contact-us.jpg"
        alt="Becca Travis"
        canonicalPath="/consult"
      />
      <div className="btPanel">
        <div>
          <h1>{t(current[0], current[1])}</h1>
          <p>Becca Travis · Coldwell Banker First</p>
          <p>{t(current[2], current[3])}</p>
          <p>
            {t('Prefer to call?', 'Prefere ligar?')}{' '}
            <a href="tel:+12563189066">256-318-9066</a>
          </p>
          <Link
            lang={pt ? 'en' : 'pt-BR'}
            href={'/consult?intent=' + intent + (pt ? '' : '&lang=pt')}
          >
            {pt ? 'Switch to English' : 'Atendimento em português'}
          </Link>
          {intent === 'qa' && (
            <section>
              <h2>{t('What should I bring?', 'O que devo preparar?')}</h2>
              <p>
                {t(
                  'Bring a move month, two public listings and one decision. We can use five minutes for the commute, five for housing costs and five to plan your first tour. No employer sponsorship or workplace information is needed.',
                  'Separe o mês da mudança, dois anúncios e uma dúvida. Podemos dedicar cinco minutos ao trajeto, cinco aos custos e cinco à primeira visita. Não é necessário identificar seu empregador.'
                )}
              </p>
            </section>
          )}
        </div>
        <Request key={intent + String(pt)} intent={intent} pt={pt} t={t} />
        <nav aria-label={t('Other requests', 'Outros pedidos')}>
          {Object.entries(options)
            .filter(([key]) => key !== intent)
            .map(([key, text]) => (
              <Link key={key} href={'/consult?intent=' + key + (pt ? '&lang=pt' : '')}>
                {t(text[0], text[1])}
              </Link>
            ))}
        </nav>
      </div>
      <style>{`
.btConsult{background:#faf5f0;color:#422333;padding:clamp(130px,15vw,195px) 5% 100px;font-size:17px;line-height:1.6}
.btConsult a{color:#762954;text-decoration:underline;text-underline-offset:4px}
.btConsult h1{font-size:clamp(2rem,4.5vw,3.7rem);line-height:1.14;margin:18px 0}
.btConsult p{margin:12px 0}
.btPanel{display:grid;grid-template-columns:1fr 1fr;max-width:1080px;gap:clamp(24px,5vw,76px);margin:auto;align-items:start}
.btPanel :is(form,div,section,nav){min-width:0}
.btPanel form,.btPanel section{padding:clamp(18px,3vw,36px);background:white;box-shadow:0 8px 38px #55234010;border-radius:18px;border-top:5px solid #9a3b68}
.btPanel fieldset{padding:0;min-width:0;border:none}
.btPanel legend{font-size:1.3rem;font-weight:700;padding:0}
.btPanel fieldset fieldset legend{font-size:1rem;margin-top:12px}
.btPanel label{display:block;margin:14px 0;font-weight:600}
.btPanel input,.btPanel select{border:1px solid #856472;border-radius:6px;padding:10px;width:100%;min-height:48px;color:#422333;background:#fff;display:block;margin-top:6px;min-width:0}
.btPanel .btCheck{display:flex;gap:12px;font-size:1rem;font-weight:400}
.btPanel input[type=checkbox]{flex:0 0 24px;width:24px;height:24px;min-height:24px;appearance:auto;accent-color:#762954}
.btPanel button{width:100%;border-radius:8px;background:#762954;color:white;font-weight:700;padding:14px;margin-bottom:18px}
.btPanel nav{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px 22px;border-top:1px solid #b694a6;padding-top:24px}
.btPanel summary{cursor:pointer;padding:10px 0;color:#762954;text-decoration:underline}
.btPanel nav a{padding:10px 0}
.btPair{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:0 16px}
@media(max-width:820px){.btPanel{grid-template-columns:minmax(0,1fr)}}
`}</style>
    </main>
  )
}

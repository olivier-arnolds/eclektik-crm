import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../supabase'
import { getFlag, avatarColorFromName, getInitials } from '../lib/constants'

// Transform a Supabase company row into the shape the BD Dashboard expects
function adaptCompany(row) {
  const ac = avatarColorFromName(row.name)
  return {
    ...row,
    id: row.id,
    name: row.name || '',
    type: row.type || 'Klant',
    flag: getFlag(row.country),
    city: row.address || row.city || '',
    // Echte stadsnaam (companies.city), los van het `city`-veld hierboven dat
    // bewust het straatadres toont. Gebruikt door de marketing-stadfilter.
    cityName: row.city || '',
    country: row.country || '',
    industry: row.industry || '',
    website: row.website || '',
    size: row.size || '',
    since: row.created_at ? new Date(row.created_at).toLocaleDateString('en', { month: 'short', year: 'numeric' }) : '',
    avatarBg: ac.bg,
    avatarColor: ac.color,
  }
}

// Transform a Supabase contact row
function adaptContact(row, companies) {
  // Build name from first + last when available; fall back to full_name.
  // This keeps consistent "Firstname Lastname" formatting across imports
  // (Dynamics exports sometimes have odd spacing/casing in full_name).
  const built = `${row.first_name || ''} ${row.last_name || ''}`.trim()
  const name = built || row.full_name || ''
  const ac = avatarColorFromName(name)
  return {
    ...row,
    id: row.id,
    name,
    accountId: row.company_id,
    role: row.title || '',
    initials: getInitials(name),
    avatarBg: ac.bg,
    avatarColor: ac.color,
    email: row.email || '',
    source: row.event_source || '',
    isPrimary: !!row.is_primary,
    isFinancial: !!row.is_financial,
    isFormer: !!row.former,
    isInactive: (row.stage || '').toLowerCase() === 'inactive',
  }
}

// Supabase may return product_line as string OR text[] array.
// Normalize to a comma-separated string so downstream .split() is safe.
function normalizeProductLine(v) {
  if (Array.isArray(v)) return v.filter(Boolean).join(', ')
  return v || ''
}

// Transform a lead row into pipeline item shape
function adaptLead(row) {
  return {
    id: row.id,
    dealNo: row.deal_no || '',
    funnelStage: 'lead',
    subStatus: row.sub_status || row.status || 'qualify',
    // Expose raw status so adaptDeal can disambiguate (e.g. won-leads stuck in close)
    status: row.status || '',
    sortDate: (row.updated_at || row.created_at || '').split('T')[0],
    title: row.full_name || row.topic || 'Untitled lead',
    accountId: row.company_id,
    contactIds: row.contact_id ? [row.contact_id] : [],
    partnerIds: [],
    value: row.est_revenue || 0,
    owner: row.owner || '',
    team: row.team || '',
    probability: row.probability || 0,
    closeDate: row.close_date || '',
    productLine: normalizeProductLine(row.product_line),
    currency: row.currency || '',
    source: row.source || '',
    notes: row.notes || row.description || '',
    documents: [],
    timeline: [],
  }
}

// Transform an opportunity row into pipeline item shape
function adaptOpportunity(row) {
  const stage = row.stage || 'opportunity'
  const isProject = ['onboarding', 'active', 'inactive', 'past'].includes(stage)
  return {
    id: row.id,
    dealNo: row.deal_no || '',
    funnelStage: stage,
    subStatus: row.sub_status || (isProject ? null : 'qualify'),
    sortDate: (row.updated_at || row.created_at || '').split('T')[0],
    title: row.topic || 'Untitled',
    accountId: row.company_id,
    contactIds: row.contact_id ? [row.contact_id] : [],
    partnerIds: [],
    value: row.est_revenue || row.actual_revenue || 0,
    owner: row.owner || '',
    team: row.team || '',
    probability: row.probability || 0,
    // Open deals: expected close (est_close_date) is the meaningful date and the
    // one users edit. Closed/won deals: the actual close_date. This keeps cards,
    // rows and the period filter in sync with what you edit in the deal panel.
    closeDate: (isProject ? (row.close_date || row.est_close_date) : (row.est_close_date || row.close_date)) || '',
    startDate: row.start_date || '',
    endDate: row.end_date || '',
    productLine: normalizeProductLine(row.product_line),
    currency: row.currency || '',
    status: row.status || '',
    statusReason: row.status_reason || '',
    journeyStage: row.journey_stage || '',
    notes: row.notes || '',
    documents: [],
    timeline: [],
  }
}

// Transform a follow-up row
function adaptFollowUp(row) {
  const daysAgo = row.due_date
    ? Math.max(0, Math.floor((Date.now() - new Date(row.due_date).getTime()) / 86400000))
    : 0
  return {
    id: row.id,
    itemIds: [row.opportunity_id, row.lead_id].filter(Boolean),
    contactId: row.contact_id,
    type: 'email',
    subject: row.title || '',
    sentDate: row.due_date || '',
    daysWithoutReply: row.status === 'pending' ? daysAgo : 0,
    pepPriority: row.priority || 'schedule',
    status: row.status === 'replied' || row.status === 'done' ? 'replied' : 'no-reply',
    replyDate: row.status === 'replied' ? row.updated_at?.split('T')[0] : null,
    note: row.description || '',
  }
}

// Transform a task row
function adaptTask(row) {
  const isOverdue = row.due_date && row.status !== 'done' && new Date(row.due_date) < new Date()
  const dueLabel = row.due_date
    ? (row.status === 'done' ? `Done ${row.due_date}` : `Due ${new Date(row.due_date).toLocaleDateString('en', { day: 'numeric', month: 'short' })}`)
    : ''
  return {
    id: row.id,
    itemIds: [row.opportunity_id, row.lead_id].filter(Boolean),
    company_id: row.company_id,
    text: row.title || '',
    due: dueLabel,
    dueDate: row.due_date || '',
    overdue: isOverdue,
    done: row.status === 'done',
    rawOwner: row.owner || '',  // direct task-level owner, used by BD adapter
    withContactId: row.with_contact_id || null,  // "With" — Eclectik member on the task
  }
}

// Transform a comm row
function adaptComm(row) {
  const channelIcons = { email: '✉', teams: '◎', linkedin: '◈', phone: '☎', note: '📝', other: '◆' }
  const ac = avatarColorFromName(row.owner || 'Unknown')
  return {
    id: row.id,
    itemIds: [row.opportunity_id, row.lead_id].filter(Boolean),
    companyId: row.company_id || null,
    contactId: row.contact_id || null,
    chatId: row.chat_id || null,
    unipileUser: row.unipile_user || null,
    icon: channelIcons[row.channel] || '✉',
    channel: row.channel || 'email',
    direction: row.direction || 'inbound',
    bg: ac.bg,
    tc: ac.color,
    from: row.owner || 'Unknown',
    sub: row.subject || '',
    preview: row.body_preview || '',
    time: row.sent_at ? new Date(row.sent_at).toLocaleDateString('en', { day: 'numeric', month: 'short' }) : '',
    unread: !row.is_read,
    date: row.sent_at || row.created_at || '',
  }
}

// Transform a calendar event row
function adaptCalEvent(row) {
  const d = row.start_at ? new Date(row.start_at) : new Date()
  const today = new Date()
  const isToday = d.toDateString() === today.toDateString()
  const dateLabel = isToday
    ? `Today, ${d.toLocaleDateString('en', { day: 'numeric', month: 'short' })}`
    : d.toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'short' })
  const endTime = row.end_at ? new Date(row.end_at).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', hour12: false }) : ''
  return {
    id: row.id,
    itemIds: [row.opportunity_id, row.lead_id].filter(Boolean),
    date: row.start_at?.split('T')[0] || '',
    dateLabel,
    title: row.title || '',
    time: `${d.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', hour12: false })}${endTime ? ' – ' + endTime : ''}`,
    who: row.attendees || row.owner || '',
    color: '#378ADD',
  }
}

// Per-table fetch caps. If a table returns EXACTLY this many rows we assume
// it was truncated and report it via `truncated` — older rows silently
// disappearing from the UI was a real risk (see docs/ux-audit-2026-06-09.md).
// Raise a limit (or add real pagination) when a warning starts appearing.
export const FETCH_LIMITS = {
  companies: 20000,
  contacts: 20000,
  // Sinds 1 december 2026 gepagineerd en op 20000, net als contacten. Taken
  // stonden op 500 met een gewone .limit(); toen de tabel precies 500 rijen
  // telde, ging de waarschuwing aan en de volgende taak zou stil zijn
  // weggevallen. Een vaste lage grens per tabel is een tijdbom bij een
  // groeiende tabel; pagineren kost bij deze aantallen niets.
  leads: 20000,
  opportunities: 20000,
  follow_ups: 20000,
  tasks: 20000,
  comms: 5000,
  calendar_events: 20000,
}

// PostgREST caps a single response at the server-side max-rows setting
// (often 1000), so a bare `.limit(5000)` can silently return only 1000.
// To reliably load more we page through with `.range()` until we run dry
// or reach the per-table cap. `build` must return a FRESH query builder on
// each call (order/filters applied, but no range/limit).
export async function fetchAllRows(build, cap = 20000) {
  const PAGE = 1000
  let out = []
  for (let from = 0; from < cap; from += PAGE) {
    const to = Math.min(from + PAGE, cap) - 1
    const { data, error } = await build().range(from, to)
    if (error) throw error
    const batch = data || []
    out = out.concat(batch)
    if (batch.length < (to - from + 1)) break // last (partial) page
  }
  return out
}

export function usePipelineData() {
  const [accounts, setAccounts] = useState([])
  const [contacts, setContacts] = useState([])
  const [allTags, setAllTags] = useState([])
  const [allItems, setAllItems] = useState([])
  const [followUps, setFollowUps] = useState([])
  const [tasks, setTasks] = useState([])
  const [comms, setComms] = useState([])
  const [calEvents, setCalEvents] = useState([])
  const [truncated, setTruncated] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    try {
    const [
      { data: companiesRaw },
      { data: contactsRaw },
      { data: leadsRaw },
      { data: oppsRaw },
      { data: followUpsRaw },
      { data: tasksRaw },
      { data: commsRaw },
      { data: calRaw },
      { data: tagsRaw },
      { data: contactTagsRaw },
    ] = await Promise.all([
      // companies + contacts pagen via .range() (PostgREST cap ~1000/response),
      // anders verdwijnen rijen zodra de tabel >1000 wordt (Glint-import aug 2026).
      fetchAllRows(() => supabase.from('companies').select('*').order('id', { ascending: true }), FETCH_LIMITS.companies).then(data => ({ data })),
      fetchAllRows(() => supabase.from('contacts').select('*').order('id', { ascending: true }), FETCH_LIMITS.contacts).then(data => ({ data })),
      fetchAllRows(() => supabase.from('leads').select('*').order('updated_at', { ascending: false }).order('id', { ascending: true }), FETCH_LIMITS.leads).then(data => ({ data })),
      fetchAllRows(() => supabase.from('opportunities').select('*').order('updated_at', { ascending: false }).order('id', { ascending: true }), FETCH_LIMITS.opportunities).then(data => ({ data })),
      fetchAllRows(() => supabase.from('follow_ups').select('*').order('due_date', { ascending: false }).order('id', { ascending: true }), FETCH_LIMITS.follow_ups).then(data => ({ data })),
      // Tweede sortering op id: veel taken delen een vervaldatum (of hebben er
      // geen), en zonder vaste volgorde kan een rij bij het pagineren op twee
      // pagina's of op geen enkele belanden.
      fetchAllRows(() => supabase.from('tasks').select('*').order('due_date', { ascending: false }).order('id', { ascending: true }), FETCH_LIMITS.tasks).then(data => ({ data })),
      // LinkedIn wordt LIVE uit Unipile gehaald (zie lane-comms.jsx), niet uit
      // deze DB-cache — dus laten we die rijen hier weg. Scheelt duizenden
      // overbodige rijen en houdt de comms-fetch klein (alleen email/teams/etc.).
      fetchAllRows(() => supabase.from('comms').select('*').neq('channel', 'linkedin').order('sent_at', { ascending: false }), FETCH_LIMITS.comms).then(data => ({ data })),
      fetchAllRows(() => supabase.from('calendar_events').select('*').order('start_at', { ascending: false }).order('id', { ascending: true }), FETCH_LIMITS.calendar_events).then(data => ({ data })),
      supabase.from('tags').select('*'),
      // contact_tags pagen: na de Glint-import >1000 koppelingen, anders vielen
      // de laatst ingevoegde (prio-)tags buiten de 1000-cap (toonden 0).
      fetchAllRows(() => supabase.from('contact_tags').select('contact_id, tag_id').order('contact_id', { ascending: true })).then(data => ({ data })),
    ])

    const adaptedAccounts = (companiesRaw || []).map(adaptCompany)

    // Map contact_id → array of full tag objects
    const tagsById = new Map((tagsRaw || []).map(t => [t.id, t]))
    const tagsByContactId = new Map()
    for (const link of (contactTagsRaw || [])) {
      const tag = tagsById.get(link.tag_id)
      if (!tag) continue
      const arr = tagsByContactId.get(link.contact_id) || []
      arr.push(tag)
      tagsByContactId.set(link.contact_id, arr)
    }

    const adaptedContacts = (contactsRaw || []).map(c => {
      const withTags = { ...c, tags: tagsByContactId.get(c.id) || [] }
      return adaptContact(withTags, adaptedAccounts)
    })

    const leadItems = (leadsRaw || []).map(adaptLead)
    const oppItems = (oppsRaw || []).map(adaptOpportunity)
    const items = [...leadItems, ...oppItems]

    setAccounts(adaptedAccounts)
    setContacts(adaptedContacts)
    setAllItems(items)
    setFollowUps((followUpsRaw || []).map(adaptFollowUp))
    setTasks((tasksRaw || []).map(adaptTask))
    setComms((commsRaw || []).map(adaptComm))
    setCalEvents((calRaw || []).map(adaptCalEvent))
    setAllTags(tagsRaw || [])

    // Truncation detection: exactly-at-limit means there are (almost
    // certainly) more rows in the DB than the UI is showing.
    const counts = {
      companies: (companiesRaw || []).length,
      contacts: (contactsRaw || []).length,
      leads: (leadsRaw || []).length,
      opportunities: (oppsRaw || []).length,
      follow_ups: (followUpsRaw || []).length,
      tasks: (tasksRaw || []).length,
      comms: (commsRaw || []).length,
      calendar_events: (calRaw || []).length,
    }
    const hit = Object.entries(FETCH_LIMITS)
      .filter(([table, limit]) => counts[table] >= limit)
      .map(([table, limit]) => ({ table, limit }))
    setTruncated(hit)
    if (hit.length) console.warn('Fetch limit hit - UI is showing a truncated dataset:', hit)
    } catch (e) {
      console.error('Pipeline data load failed:', e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  return {
    accounts,
    contacts,
    allTags,
    allItems,
    followUps,
    tasks,
    comms,
    calEvents,
    truncated,
    loading,
    refetch: fetchAll,
  }
}

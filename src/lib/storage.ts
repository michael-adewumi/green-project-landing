// Browser storage can be blocked, so every access is wrapped.
type Kind = 'local' | 'session'
const store = (k: Kind) => (k === 'local' ? localStorage : sessionStorage)
const get = (k: Kind, key: string) => {
  try { return store(k).getItem(key) } catch { return null }
}
const set = (k: Kind, key: string) => {
  try { store(k).setItem(key, '1') } catch { /* ignore */ }
}

export const isSubscribed = () => !!get('local', 'tgp-sub')
export const markSubscribed = () => set('local', 'tgp-sub')
export const popupDismissed = () => !!get('session', 'tgp-pop')
export const markPopupDismissed = () => set('session', 'tgp-pop')

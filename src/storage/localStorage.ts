export function saveJSON(key: string, value: any){
  try{
    localStorage.setItem(key, JSON.stringify(value))
  }catch(e){
    console.error('Failed saving to localStorage', e)
  }
}

export function loadJSON<T>(key: string): T | null{
  try{
    const v = localStorage.getItem(key)
    if(!v) return null
    return JSON.parse(v) as T
  }catch(e){
    console.error('Failed reading from localStorage', e)
    return null
  }
}

export function removeKey(key:string){
  try{ localStorage.removeItem(key) }catch(e){ console.error(e) }
}

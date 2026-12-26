import {useSyncExternalStore} from 'react'

const subscribe = () => () => {}
const client = () => true
const server = () => false

// Mantener el primer render idéntico al HTML estático antes de usar estado local.
export default function useHydrated(){
  return useSyncExternalStore(subscribe, client, server)
}

import type { ReactNode } from 'react'
import { DOWNLOAD_URL } from '../site'

export default function DownloadLink({ children = 'Download', size }: { children?: ReactNode; size?: 'small' | 'large' }) {
  return (
    <a href={DOWNLOAD_URL} className={`button cap${size ? ` button-${size}` : ''}`}>
      {children}
    </a>
  )
}

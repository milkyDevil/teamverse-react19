import { useInsertionEffect } from 'react'

export function useDynamicStyles() {
  useInsertionEffect(() => {
    const style = document.createElement('style')
    style.dataset.teamverse = 'dynamic'
    style.textContent = `
      .teamverse-badge {
        transition: box-shadow .2s ease, transform .2s ease;
      }
      .teamverse-badge[data-animated="true"] {
        box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.15);
      }
      .mention-glow {
        border-color: #fb7185;
        box-shadow: 0 0 0 1px rgba(251, 113, 133, 0.35);
      }
      .notification-indicator {
        animation: pulse-red 1.8s infinite;
      }
      @keyframes pulse-red {
        0% { transform: scale(1); opacity: 1; }
        70% { transform: scale(1.15); opacity: 0.6; }
        100% { transform: scale(1); opacity: 1; }
      }
    `
    document.head.appendChild(style)
    return () => {
      document.head.removeChild(style)
    }
  }, [])
}

/**
 * OAuth Login Button Component
 * Triggers OAuth flow for Google or GitHub
 */

import { useState } from 'react'
import type { OAuthProvider } from '../lib/oauth.config'

interface OAuthLoginButtonProps {
  provider: OAuthProvider
  onLoading?: (loading: boolean) => void
  onError?: (error: string) => void
  className?: string
}

export function OAuthLoginButton({
  provider,
  onLoading,
  onError,
  className = '',
}: OAuthLoginButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = async () => {
    try {
      setIsLoading(true)
      onLoading?.(true)

      // Redirect to OAuth authorization endpoint
      const redirectUrl = `/api/oauth/authorize?provider=${provider}`
      window.location.href = redirectUrl
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Authentication failed'
      onError?.(message)
      setIsLoading(false)
      onLoading?.(false)
    }
  }

  const labels: Record<OAuthProvider, { icon: string; text: string }> = {
    google: { icon: '🔍', text: 'Sign in with Google' },
    github: { icon: '🐙', text: 'Sign in with GitHub' },
  }

  const { icon, text } = labels[provider]

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`
        flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg
        font-medium text-sm transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${
          provider === 'google'
            ? 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-50'
            : 'bg-gray-900 text-white border border-gray-800 hover:bg-gray-800'
        }
        ${className}
      `}
    >
      <span className="text-lg">{icon}</span>
      <span>{isLoading ? 'Signing in...' : text}</span>
    </button>
  )
}

interface OAuthLoginGroupProps {
  onSuccess?: () => void
  onError?: (error: string) => void
  showDivider?: boolean
  className?: string
}

/**
 * OAuth Login Group
 * Renders both Google and GitHub login buttons
 */
export function OAuthLoginGroup({
  onSuccess,
  onError,
  showDivider = true,
  className = '',
}: OAuthLoginGroupProps) {
  const [isLoading, setIsLoading] = useState(false)

  // Check for OAuth errors in URL
  const error = new URLSearchParams(window.location.search).get('oauth_error')

  return (
    <div className={className}>
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700">
            {decodeURIComponent(error)}
          </p>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <OAuthLoginButton
          provider="google"
          onLoading={setIsLoading}
          onError={onError}
          className="w-full"
        />
        <OAuthLoginButton
          provider="github"
          onLoading={setIsLoading}
          onError={onError}
          className="w-full"
        />
      </div>

      {showDivider && (
        <div className="my-4 flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-500">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
      )}
    </div>
  )
}

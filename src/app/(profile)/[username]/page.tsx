import { ProfileHeader } from '@/components/profile/ProfileHeader'
import { ProfilePosts } from '@/components/profile/ProfilePosts'

interface ProfilePageProps {
  params: {
    username: string
  }
}

export default function ProfilePage({ params }: ProfilePageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <ProfileHeader username={params.username} />
        <ProfilePosts username={params.username} />
      </div>
    </div>
  )
} 
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import PostCategory from '../components/post-category/PostCategory'

export const Route = createFileRoute('/home/trending')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()

  const onClickPost = (postId: string) => {
    navigate({ to: `/log/${postId}` })
  }
  const onClickUser = (userId: string) => {
    navigate({ to: `/user/${userId}` })
  }

  return (
    <>
      <PostCategory
        categoryName='Web Development'
        onClickPost={onClickPost}
        onClickAuthor={onClickUser}
        posts={[
          {
            id: 'post-1',
            userId: 'user-1',
            emoji: '💻',
            title: 'Understanding React Hooks',
            username: 'tech_guru',
            userImage: 'https://example.com/tech_guru.jpg',
            date: new Date('2024-02-15'),
            likes: 120,
            comments: 15,
          },
          {
            id: 'post-2',
            userId: 'user-2',
            emoji: '📱',
            title: 'Mobile Development Trends in 2024',
            username: 'dev_master',
            userImage: 'https://example.com/dev_master.jpg',
            date: new Date('2024-03-10'),
            likes: 95,
            comments: 8,
          },
        ]}
      />

      <PostCategory
        categoryName='Hacking'
        posts={[
          {
            id: 'post-3',
            userId: 'user-3',
            emoji: '🛡️',
            title: 'Top 10 Cybersecurity Practices',
            username: 'cyber_expert',
            userImage: 'https://example.com/cyber_expert.jpg',
            date: new Date('2024-04-05'),
            likes: 150,
            comments: 20,
          },
          {
            id: 'post-4',
            userId: 'user-4',
            emoji: '🔓',
            title: 'Ethical Hacking Basics',
            username: 'white_hat',
            userImage: 'https://example.com/white_hat.jpg',
            date: new Date('2024-05-12'),
            likes: 110,
            comments: 12,
          },
          {
            id: 'post-5',
            userId: 'user-5',
            emoji: '💣',
            title: 'Understanding Malware',
            username: 'security_guru',
            userImage: 'https://example.com/security_guru.jpg',
            date: new Date('2024-06-20'),
            likes: 130,
            comments: 18,
          },
          {
            id: 'post-6',
            userId: 'user-6',
            emoji: '🕵️‍♂️',
            title: 'Social Engineering Explained',
            username: 'info_sec_pro',
            userImage: 'https://example.com/info_sec_pro.jpg',
            date: new Date('2024-07-08'),
            likes: 90,
            comments: 10,
          },
          {
            id: 'post-7',
            userId: 'user-7',
            emoji: '🔐',
            title: 'Data Encryption Methods',
            username: 'crypto_master',
            userImage: 'https://example.com/crypto_master.jpg',
            date: new Date('2024-08-15'),
            likes: 140,
            comments: 22,
          },
          {
            id: 'post-8',
            userId: 'user-8',
            emoji: '⚔️',
            title: 'Defensive Security Strategies',
            username: 'defense_expert',
            userImage: 'https://example.com/defense_expert.jpg',
            date: new Date('2024-09-01'),
            likes: 160,
            comments: 25,
          },
          {
            id: 'post-9',
            userId: 'user-9',
            emoji: '🕸️',
            title: 'Web Application Vulnerabilities',
            username: 'web_sec_specialist',
            userImage: 'https://example.com/web_sec_specialist.jpg',
            date: new Date('2024-10-10'),
            likes: 115,
            comments: 14,
          }, {
            id: 'post-10',
            userId: 'user-10',
            emoji: '📡',
            title: 'Network Security Fundamentals',
            username: 'net_sec_pro',
            userImage: 'https://example.com/net_sec_pro.jpg',
            date: new Date('2024-11-22'),
            likes: 125,
            comments: 16,
          },
          {
            id: 'post-11',
            userId: 'user-11',
            emoji: '🔍',
            title: 'Penetration Testing Techniques',
            username: 'pentest_guru',
            userImage: 'https://example.com/pentest_guru.jpg',
            date: new Date('2024-12-05'),
            likes: 135,
            comments: 19,
          },
          {
            id: 'post-12',
            userId: 'user-12',
            emoji: '📜',
            title: 'Security Policies and Compliance',
            username: 'compliance_officer',
            userImage: 'https://example.com/compliance_officer.jpg',
            date: new Date('2025-01-15'),
            likes: 105,
            comments: 11,
          },
          {
            id: 'post-13',
            userId: 'user-13',
            emoji: '🛡️',
            title: 'Incident Response Planning',
            username: 'incident_manager',
            userImage: 'https://example.com/incident_manager.jpg',
            date: new Date('2025-02-20'),
            likes: 145,
            comments: 21,
          },
          {
            id: 'post-14',
            userId: 'user-14',
            emoji: '⚙️',
            title: 'Security Automation Tools',
            username: 'automation_expert',
            userImage: 'https://example.com/automation_expert.jpg',
            date: new Date('2025-03-30'),
            likes: 155,
            comments: 23,
          }
        ]}
      />
    </>
  )
}

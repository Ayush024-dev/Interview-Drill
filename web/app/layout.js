import './globals.css'
import { UserProvider } from './contexts/UserContext'
import Navbar from './components/Navbar'

export const metadata = {
  title: 'Interview Drills - UpiVot',
  description: 'Practice coding interviews with our comprehensive drill system',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <UserProvider>
          <Navbar />
          <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </UserProvider>
      </body>
    </html>
  )
}

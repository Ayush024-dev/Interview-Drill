import { redirect } from 'next/navigation'

export async function GET() {
  // Redirect to the backend OAuth endpoint
  redirect('http://localhost:8080/api/auth/google')
}

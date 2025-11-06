import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Database, LayoutDashboard, Users } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="#" className="flex items-center gap-2 font-headline text-2xl font-bold" prefetch={false}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M4 14a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1" /><path d="M2 20h20" /><path d="M14 14v-4a2 2 0 1 0-4 0v4" /><path d="M12 20v-6" /></svg>
          EmPulse
        </Link>
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </header>

      <main className="flex-1">
        <section className="bg-muted/40 py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 text-center md:px-6">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Empower Your Workforce, Elevate Your Business
              </h1>
              <p className="mt-6 text-lg text-foreground/80">
                EmPulse is the all-in-one employee management system designed to streamline HR processes, boost productivity, and foster a thriving company culture.
              </p>
              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link href="/login">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold">Why Choose EmPulse?</h2>
              <p className="text-foreground/70 mt-2">Everything you need to manage your team effectively.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Employee Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Centralize employee data, manage roles, and track performance all in one place. Admins have full CRUD control, while employees can manage their own profiles.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <LayoutDashboard className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Admin Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Gain valuable insights with a powerful dashboard showing key metrics, department breakdowns, and visualizations for data-driven decision-making.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Database className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Secure & Scalable</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Built with Firebase and a robust MySQL backend, EmPulse ensures your data is secure, with role-based access control and scalable architecture.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="bg-muted/40 py-12 md:py-24">
            <div className="container mx-auto grid items-center gap-6 px-4 md:grid-cols-2 md:px-6">
                <div className="space-y-4">
                    <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">GenAI Powered</div>
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Understand Employee Sentiment</h2>
                    <p className="max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Leverage the power of Generative AI to analyze employee feedback. Our tool provides sentiment analysis and identifies key areas for improvement, helping you build a better workplace.
                    </p>
                    <ul className="grid gap-2 py-4">
                        <li className="flex items-center">
                            <CheckCircle className="mr-2 h-4 w-4 text-primary" />
                            Positive, Negative, or Neutral Sentiment
                        </li>
                        <li className="flex items-center">
                            <CheckCircle className="mr-2 h-4 w-4 text-primary" />
                            Actionable Improvement Suggestions
                        </li>
                         <li className="flex items-center">
                            <CheckCircle className="mr-2 h-4 w-4 text-primary" />
                            Track Culture & Management Trends
                        </li>
                    </ul>
                </div>
                <div className="flex justify-center">
                    <div className="w-full max-w-md rounded-xl bg-background p-6 shadow-lg">
                        <p className="font-semibold">Sample Employee Feedback:</p>
                        <p className="mt-2 text-sm italic text-foreground/70">"The new project management tool is great, but communication from leadership about company-wide changes has been lacking. It would be helpful to have more transparent updates."</p>
                        <div className="mt-4 rounded-lg border bg-muted/50 p-4">
                            <p className="font-semibold text-primary">AI Analysis:</p>
                            <p className="mt-1 text-sm"><span className="font-medium">Sentiment:</span> Neutral</p>
                            <p className="mt-1 text-sm"><span className="font-medium">Improvement Area:</span> Leadership Communication & Transparency</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

      </main>

      <footer className="border-t">
        <div className="container mx-auto flex items-center justify-between py-6 px-4 md:px-6">
          <p className="text-sm text-foreground/60">&copy; {new Date().getFullYear()} EmPulse. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

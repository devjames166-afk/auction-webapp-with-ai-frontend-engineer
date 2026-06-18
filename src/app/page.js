import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Box, Cpu, Globe, Layers, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/10">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="bg-primary text-primary-foreground p-1 rounded-lg">
              <Box className="h-6 w-6" />
            </div>
            <span>SigmaTech</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground underline-offset-4">
            <a href="#" className="hover:text-primary transition-colors">Features</a>
            <a href="#" className="hover:text-primary transition-colors">Solutions</a>
            <a href="#" className="hover:text-primary transition-colors">Pricing</a>
            <a href="#" className="hover:text-primary transition-colors">About</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">Log in</Button>
            <Button size="sm" className="rounded-full px-6">Get Started</Button>
          </div>
        </div>
      </header>

      <main className="flex flex-col">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          {/* Background Decorative Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-70 blur-3xl"></div>
          
          <div className="container mx-auto px-4 text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1 text-xs uppercase tracking-widest bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border-none transition-all">
              v4.0 is now live
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent leading-[1.1]">
              Elevate Your Workflow <br />
              With Future-Ready Tech
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Experience the power of a modern stack with Next.js 16, Tailwind CSS v4, and Shadcn UI. Built for scale, optimized for performance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-14 px-8 rounded-full text-lg group">
                Start Building Free
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg">
                View Documentation
              </Button>
            </div>
            
            <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center justify-center gap-2 font-semibold">
                <Shield className="h-5 w-5" /> Enterprise Secure
              </div>
              <div className="flex items-center justify-center gap-2 font-semibold">
                <Globe className="h-5 w-5" /> Global Scale
              </div>
              <div className="flex items-center justify-center gap-2 font-semibold">
                <Cpu className="h-5 w-5" /> AI Powered
              </div>
              <div className="flex items-center justify-center gap-2 font-semibold">
                <Zap className="h-5 w-5" /> Lightning Fast
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-zinc-50/50 border-y">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4 text-left">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Everything you need to scale</h2>
                <p className="text-lg text-muted-foreground">We provide all the tools required to build high-performance web applications that convert and retain customers.</p>
              </div>
              <Button variant="link" className="group">
                Learn more about our features <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Performance First",
                  description: "Optimized bundle sizes and server-side rendering for instant page loads.",
                  icon: <Zap className="h-10 w-10 text-orange-500" />
                },
                {
                  title: "Modern Architecture",
                  description: "Leverage React Server Components and App Router for a cleaner codebase.",
                  icon: <Layers className="h-10 w-10 text-blue-500" />
                },
                {
                  title: "Design System",
                  description: "Beautifully crafted UI components that are accessible and customizable.",
                  icon: <Cpu className="h-10 w-10 text-purple-500" />
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none shadow-xl shadow-zinc-200/50 bg-white transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="mb-4 bg-zinc-50 w-16 h-16 rounded-2xl flex items-center justify-center">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl tracking-tight">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-4">
          <div className="container mx-auto max-w-5xl bg-zinc-950 text-white rounded-[3rem] p-12 md:p-24 text-center overflow-hidden relative">
            {/* Decorative background for CTA */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-50"></div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-8 relative z-10">Stop dreaming. <br /> Start building today.</h2>
            <p className="text-zinc-400 text-lg mb-12 max-w-xl mx-auto relative z-10 leading-relaxed">Join over 10,000 developers building the next generation of web applications with SigmaTech.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Button size="lg" className="bg-white text-black hover:bg-zinc-200 h-14 px-8 rounded-full font-semibold">Create Your Account</Button>
              <Button size="lg" variant="ghost" className="text-white hover:bg-white/10 h-14 px-8 rounded-full">Chat with Support</Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-16 border-t bg-zinc-50/30">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="bg-primary text-primary-foreground p-1 rounded-lg">
              <Box className="h-5 w-5" />
            </div>
            <span>SigmaTech</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2026 SigmaTech Inc. All rights reserved. Built with Next.js 16.
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground font-medium">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

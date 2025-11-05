import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">About EaseData</h1>
        <p className="mt-3 text-lg text-foreground/60 max-w-2xl mx-auto">
          Our story, our mission, and our commitment to you.
        </p>
      </div>

      <Card className="glass-card animate-in fade-in slide-in-from-bottom-10 duration-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Info className="h-6 w-6 text-primary" />
            <span>Our Mission</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground/80">
          <p>
            At EaseData, our mission is to bring convenience and accessibility to your fingertips. We believe that shopping for unique global products and staying connected should be a seamless and enjoyable experience. We started with a simple idea: to create a single platform where you can discover high-quality mini-import goods and instantly purchase mobile data bundles, eliminating the everyday friction of online services in the region.
          </p>
          <p>
            We are a team of passionate innovators, designers, and customer-centric thinkers dedicated to building a platform that is not only functional but also a joy to use. We carefully curate our product selection, partner with reliable suppliers, and ensure our technology is secure and efficient.
          </p>
          <p>
            Your trust is our top priority. We are committed to transparency, exceptional customer service, and continuous improvement. Thank you for joining us on this journey.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

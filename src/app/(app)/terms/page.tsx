import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Terms of Service</h1>
        <p className="mt-3 text-lg text-foreground/60">
          Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

       <div className="prose prose-invert max-w-none mx-auto glass-card p-8 rounded-xl animate-in fade-in slide-in-from-bottom-10 duration-500 text-foreground/80">
        
        <h2>1. Agreement to Terms</h2>
        <p>
          By using our services, you agree to be bound by these Terms of Service. If you do not agree to these terms, you may not use our services.
        </p>

        <h2>2. Services</h2>
        <p>
          EasePlug provides a platform for purchasing mini-import goods and mobile data bundles. We reserve the right to modify or discontinue any part of our services at any time.
        </p>
        
        <h2>3. User Accounts</h2>
        <p>
          You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.
        </p>

        <h2>4. Payments</h2>
        <p>
          All payments are processed through secure third-party payment gateways. By making a purchase, you agree to the terms and conditions of our payment processors. All transactions are final, and refunds are subject to our Refund Policy.
        </p>
        
        <h2>5. Limitation of Liability</h2>
        <p>
            In no event shall EasePlug, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service.
        </p>
        
        <h2>6. Governing Law</h2>
        <p>
            These Terms shall be governed and construed in accordance with the laws of Ghana, without regard to its conflict of law provisions.
        </p>

        <h2>7. Changes to Terms</h2>
        <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes on this page.
        </p>
        
        <h2>8. Contact Us</h2>
        <p>
            If you have any questions about these Terms, please contact us at <a href="mailto:legal@easeplug.com">legal@easeplug.com</a>.
        </p>

      </div>
    </div>
  );
}

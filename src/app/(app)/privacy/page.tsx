import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
       <div className="text-center mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Privacy Policy</h1>
        <p className="mt-3 text-lg text-foreground/60">
          Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="prose prose-invert max-w-none mx-auto glass-card p-8 rounded-xl animate-in fade-in slide-in-from-bottom-10 duration-500 text-foreground/80">
        
        <h2>1. Introduction</h2>
        <p>
          Welcome to EaseData. We are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner. This Privacy Policy outlines how we collect, use, and protect your information when you use our services.
        </p>

        <h2>2. Information We Collect</h2>
        <p>
          We may collect the following types of information:
        </p>
        <ul>
          <li><strong>Personal Information:</strong> Name, email address, phone number, and shipping address that you provide when creating an account or placing an order.</li>
          <li><strong>Transaction Information:</strong> Details about the products you purchase, data bundles you buy, and payment information processed through our secure payment gateways. We do not store your full credit card details.</li>
          <li><strong>Usage Data:</strong> Information about how you interact with our website, such as pages visited, time spent on the site, and other analytical data.</li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <p>
          Your information is used to:
        </p>
        <ul>
          <li>Process and fulfill your orders for products and data bundles.</li>
          <li>Communicate with you about your orders, account, and promotional offers.</li>
          <li>Improve our website, services, and user experience.</li>
          <li>Prevent fraud and ensure the security of our platform.</li>
        </ul>
        
        <h2>4. Data Security</h2>
        <p>
            We implement a variety of security measures to maintain the safety of your personal information. Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems, and are required to keep the information confidential.
        </p>
        
        <h2>5. Your Rights</h2>
        <p>
            You have the right to access, correct, or delete your personal information at any time. You can do this by logging into your account or by contacting our support team.
        </p>

        <h2>6. Changes to This Policy</h2>
        <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
        </p>
        
        <h2>7. Contact Us</h2>
        <p>
            If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@easedata.com">privacy@easedata.com</a>.
        </p>

      </div>
    </div>
  );
}

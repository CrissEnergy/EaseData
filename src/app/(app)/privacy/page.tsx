
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Database, UserCog, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function PrivacyPolicyPage() {
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    setLastUpdated(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Privacy Policy</h1>
        <p className="mt-3 text-lg text-foreground/60">
          Last Updated: {lastUpdated}
        </p>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-10 duration-500">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto mb-8">
            <TabsTrigger value="overview">
              <Shield className="mr-2 h-4 w-4" /> Overview
            </TabsTrigger>
            <TabsTrigger value="data">
              <Database className="mr-2 h-4 w-4" /> Data Handling
            </TabsTrigger>
            <TabsTrigger value="rights">
              <UserCog className="mr-2 h-4 w-4" /> Your Rights
            </TabsTrigger>
            <TabsTrigger value="contact">
              <Mail className="mr-2 h-4 w-4" /> Contact
            </TabsTrigger>
          </TabsList>

          <div className="prose prose-invert max-w-none mx-auto glass-card p-8 rounded-xl text-foreground/80">
            <TabsContent value="overview">
              <h2>1. Introduction</h2>
              <p>
                Welcome to <strong>EaseData</strong>. We are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner. This Privacy Policy outlines how we collect, use, and protect your information when you use our services.
              </p>
               <p>
                By using our platform, you agree to the collection and use of information in accordance with this policy. We aim for transparency and want you to understand our privacy practices.
              </p>
            </TabsContent>

            <TabsContent value="data">
              <h2>2. Information We Collect</h2>
              <p>
                We may collect the following types of information to provide and improve our services to you:
              </p>
              <ul>
                <li><strong>Personal Information:</strong> Includes your <em>name, email address, phone number,</em> and <em>shipping address</em> that you provide when creating an account or placing an order.</li>
                <li><strong>Transaction Information:</strong> Details about the products you purchase, data bundles you buy, and payment information processed through our secure payment gateways. We <em>do not</em> store your full credit card details.</li>
                <li><strong>Usage Data:</strong> Information on how you interact with our website, such as pages visited, time spent on the site, IP address, and browser type. This helps us improve user experience.</li>
              </ul>

              <h2>3. How We Use Your Information</h2>
              <p>
                Your information is used for the following purposes:
              </p>
              <ul>
                <li>To process and fulfill your orders for both physical products and digital data bundles.</li>
                <li>To communicate with you about your orders, account status, and occasional promotional offers.</li>
                <li>To enhance our website, services, and overall user experience by analyzing usage patterns.</li>
                <li>To prevent fraudulent activities and ensure the security of our platform and its users.</li>
              </ul>
            </TabsContent>

            <TabsContent value="rights">
              <h2>4. Data Security</h2>
              <p>
                We implement a variety of robust security measures to maintain the safety of your personal information. Your personal data is stored behind secured networks and is only accessible by a limited number of personnel who have special access rights and are required to keep the information confidential.
              </p>
              
              <h2>5. Your Rights & Choices</h2>
              <p>
                You have the right to access, correct, or delete your personal information at any time. You can manage your information by:
              </p>
              <ul>
                <li>Logging into your account dashboard to view and update your details.</li>
                <li>Contacting our support team for assistance with information requests or account deletion.</li>
              </ul>
            </TabsContent>

            <TabsContent value="contact">
               <h2>6. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. We encourage you to review this page periodically.
              </p>

              <h2>7. Contact Us</h2>
              <p>
                If you have any questions, concerns, or feedback about this Privacy Policy, please do not hesitate to contact us.
              </p>
              <p>
                You can reach us at <a href="mailto:privacy@easedata.com">privacy@easedata.com</a>.
              </p>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}

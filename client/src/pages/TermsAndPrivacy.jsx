import React from "react";
import { Link } from "react-router-dom";

const TermsAndPrivacy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 mt-20">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            to="/"
            className="text-red-600 hover:underline inline-block mb-4"
          >
            ← Back to Sign Up
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">
            Terms of Service & Privacy Policy
          </h1>
          <p className="text-gray-600 mt-2">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-4 mb-8 border-b pb-4">
          <a href="#terms" className="text-red-600 hover:underline font-medium">
            Terms of Service
          </a>
          <a
            href="#privacy"
            className="text-red-600 hover:underline font-medium"
          >
            Privacy Policy
          </a>
          <a
            href="#contact"
            className="text-red-600 hover:underline font-medium"
          >
            Contact
          </a>
        </div>

        {/* Terms of Service */}
        <section id="terms" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Terms of Service
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                1. Account Registration
              </h3>
              <p className="text-gray-600 leading-relaxed">
                By creating an account with our e-commerce platform, you agree
                to provide accurate, current, and complete information. You are
                responsible for maintaining the confidentiality of your account
                credentials and for all activities that occur under your
                account.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                2. Product Orders
              </h3>
              <p className="text-gray-600 leading-relaxed">
                All orders are subject to product availability and acceptance.
                We reserve the right to refuse or cancel any order for any
                reason, including limitations on quantities available for
                purchase, inaccuracies, or errors in product or pricing
                information.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                3. Pricing and Payments
              </h3>
              <p className="text-gray-600 leading-relaxed">
                All prices are shown in your local currency and are subject to
                change without notice. We accept various payment methods and
                process payments securely. By providing payment information, you
                authorize us to charge the specified amount.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                4. Shipping and Returns
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Shipping times are estimates and may vary. Please refer to our
                Shipping Policy for detailed information. Returns are accepted
                within 30 days of purchase, provided items are in original
                condition with tags attached.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                5. Intellectual Property
              </h3>
              <p className="text-gray-600 leading-relaxed">
                All content on this website, including images, text, logos, and
                designs, is the property of our company and protected by
                intellectual property laws. Unauthorized use is strictly
                prohibited.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy Policy */}
        <section id="privacy" className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Privacy Policy
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                Information We Collect
              </h3>
              <ul className="text-gray-600 leading-relaxed list-disc list-inside space-y-2">
                <li>
                  <strong>Personal Information:</strong> Name, email address,
                  phone number, shipping address
                </li>
                <li>
                  <strong>Payment Information:</strong> Credit card details
                  (processed securely through payment processors)
                </li>
                <li>
                  <strong>Technical Data:</strong> IP address, browser type,
                  device information, browsing behavior
                </li>
                <li>
                  <strong>Cookies:</strong> We use cookies to enhance your
                  shopping experience and analyze website traffic
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                How We Use Your Information
              </h3>
              <ul className="text-gray-600 leading-relaxed list-disc list-inside space-y-2">
                <li>Process and fulfill your orders</li>
                <li>Provide customer support and respond to inquiries</li>
                <li>Send order confirmations and shipping updates</li>
                <li>Personalize your shopping experience</li>
                <li>Send marketing communications (with your consent)</li>
                <li>Improve our website and services</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                Data Security
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We implement industry-standard security measures to protect your
                personal information. All sensitive data is encrypted during
                transmission using SSL technology. However, no method of
                electronic transmission or storage is 100% secure.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                Third-Party Sharing
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We may share your information with trusted third parties only
                for the following purposes:
              </p>
              <ul className="text-gray-600 leading-relaxed list-disc list-inside space-y-2 mt-2">
                <li>Payment processors to complete transactions</li>
                <li>Shipping carriers to deliver your orders</li>
                <li>Analytics providers to understand website usage</li>
                <li>Marketing partners (only with your explicit consent)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                Your Rights
              </h3>
              <ul className="text-gray-600 leading-relaxed list-disc list-inside space-y-2">
                <li>Access and review your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your personal data</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent at any time</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section id="contact" className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-gray-600 mb-4">
              If you have any questions about these Terms and Privacy Policy,
              please contact us:
            </p>
            <div className="space-y-2">
              <p className="text-gray-700">
                <strong>Email:</strong> privacy@yourecommerce.com
              </p>
              <p className="text-gray-700">
                <strong>Phone:</strong> 1-800-ECOMMERCE
              </p>
              <p className="text-gray-700">
                <strong>Address:</strong> 123 Commerce Street, Business City, BC
                12345
              </p>
            </div>
          </div>
        </section>

        {/* Acceptance Section */}
        <div className="border-t pt-6 text-center">
          <p className="text-gray-600">
            By using our website and services, you acknowledge that you have
            read, understood, and agree to be bound by these Terms of Service
            and Privacy Policy.
          </p>
          <Link
            to="/login"
            className="inline-block bg-red-600 text-white py-2 px-6 rounded-lg mt-4 hover:bg-red-700 transition"
          >
            Back to Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TermsAndPrivacy;

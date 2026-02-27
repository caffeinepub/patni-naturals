import { useState } from 'react';
import { useSaveContactInquiry } from '../../hooks/useSaveContactInquiry';
import { Loader2, CheckCircle2 } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phoneOrEmail: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const { mutate: saveContact, isPending, isError, error } = useSaveContactInquiry();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.phoneOrEmail.trim() || !formData.message.trim()) {
      return;
    }

    saveContact(formData, {
      onSuccess: () => {
        setFormData({ name: '', phoneOrEmail: '', message: '' });
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 5000);
      }
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 md:p-8">
      <h3 className="text-xl font-semibold mb-6">Send us a Message</h3>
      
      {showSuccess && (
        <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-lg flex items-start space-x-3">
          <CheckCircle2 className="text-primary flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-medium text-primary">Message sent successfully!</p>
            <p className="text-sm text-muted-foreground mt-1">
              Thank you for contacting us. We'll get back to you soon.
            </p>
          </div>
        </div>
      )}

      {isError && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-sm text-destructive">
            {error?.message || 'Failed to send message. Please try again.'}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Name <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={isPending}
            className="w-full px-4 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label htmlFor="phoneOrEmail" className="block text-sm font-medium mb-2">
            Phone or Email <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            id="phoneOrEmail"
            name="phoneOrEmail"
            value={formData.phoneOrEmail}
            onChange={handleChange}
            required
            disabled={isPending}
            className="w-full px-4 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            placeholder="Your phone number or email"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            Message <span className="text-destructive">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            disabled={isPending}
            rows={5}
            className="w-full px-4 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors resize-none"
            placeholder="Tell us about your inquiry..."
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 flex items-center justify-center space-x-2"
        >
          {isPending ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>Sending...</span>
            </>
          ) : (
            <span>Send Message</span>
          )}
        </button>
      </form>
    </div>
  );
}

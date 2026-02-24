import { supabase } from '../supabase';
import { ContactSubmission } from '../types';

export async function submitContactForm(data: ContactSubmission): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase
    .from('contact_submissions')
    .insert({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      status: 'new'
    });

  if (error) {
    console.error('Error submitting contact form:', error);
    return { success: false, error: 'Failed to submit form. Please try again.' };
  }

  return { success: true };
}

import { ContactHeader } from "../Components/Contact/ContactHeader";
import { ContactForm } from "../Components/Contact/ContactForm";
import { ContactFAQ } from "../Components/Contact/ContactFAQ";

export const Contact = () => {
  return (
    <div>
      <ContactHeader />
      <ContactForm />
      <ContactFAQ />
    </div>
  );
};

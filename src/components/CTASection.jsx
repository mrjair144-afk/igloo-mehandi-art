import BookingButton from './BookingButton.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function CTASection({ title = "Let's Make Your Special Day Beautiful" }) {
  return (
    <section className="section bg-brown text-center text-cream">
      <div className="container-page">
        <h2 className="mx-auto max-w-2xl text-4xl sm:text-5xl">{title}</h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BookingButton label="Book Your Appointment" className="!bg-gold !text-brown hover:!bg-beige" />
          <WhatsAppButton hideWhenUnset />
        </div>
      </div>
    </section>
  );
}

import { CalendarHeart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BookingButton({ label = 'Book Now', className = '', service, onClick, icon = true }) {
  const to = service ? `/booking?service=${service}` : '/booking';
  return (
    <Link to={to} onClick={onClick} className={`btn btn-primary ${className}`}>
      {icon && <CalendarHeart size={18} aria-hidden="true" />}
      {label}
    </Link>
  );
}

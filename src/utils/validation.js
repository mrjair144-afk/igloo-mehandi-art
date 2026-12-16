export const todayISO = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

const nowTime = () => new Date().toTimeString().slice(0, 5);

export const isMobile = (value) => /^(\+?91)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ''));
export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

export function validateBooking(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!v.phone.trim()) errors.phone = 'Please enter your mobile number.';
  else if (!isMobile(v.phone)) errors.phone = 'Enter a valid 10-digit mobile number.';
  if (v.email.trim() && !isEmail(v.email.trim())) errors.email = 'Enter a valid email address or leave it blank.';
  if (!v.service) errors.service = 'Please choose a service.';
  if (!v.date) errors.date = 'Please pick your event date.';
  else if (v.date < todayISO()) errors.date = 'The date cannot be in the past.';
  if (v.time && v.date === todayISO() && v.time <= nowTime()) errors.time = 'That time has already passed today.';
  if (!v.location) errors.location = 'Please choose a location.';
  if (!v.eventType) errors.eventType = 'Please choose the type of event.';
  return errors;
}

export function validateReview(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!v.rating) errors.rating = 'Please choose a star rating.';
  if (v.text.trim().length < 10) errors.text = 'Please write at least 10 characters.';
  return errors;
}

export function validateContact(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!v.phone.trim()) errors.phone = 'Please enter your mobile number.';
  else if (!isMobile(v.phone)) errors.phone = 'Enter a valid 10-digit mobile number.';
  if (v.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  return errors;
}

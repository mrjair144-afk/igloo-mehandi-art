import useReveal from '../hooks/useReveal.js';
import SectionHeading from './SectionHeading.jsx';

export default function Section({ eyebrow, title, intro, tone = '', children }) {
  const [ref, visible] = useReveal();
  return (
    <section className={`section ${tone}`}>
      <div ref={ref} className={`container-page reveal ${visible ? 'reveal-visible' : ''}`}>
        {title && <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />}
        {children}
      </div>
    </section>
  );
}

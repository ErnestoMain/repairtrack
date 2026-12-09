import { Construction } from 'lucide-react';

import PageHeader from '../components/PageHeader';

interface PlaceholderPageProps {
  title: string;
  description: string;
}

function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
      />

      <section className="placeholder-card">
        <div className="placeholder-icon">
          <Construction size={32} />
        </div>

        <h2>Pantalla en desarrollo</h2>

        <p>
          Esta funcionalidad estará disponible
          en una próxima etapa.
        </p>
      </section>
    </>
  );
}

export default PlaceholderPage;
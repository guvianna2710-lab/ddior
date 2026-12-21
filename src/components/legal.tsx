import { Link } from '@tanstack/react-router';

/** Aviso curto (LGPD) mostrado junto dos formulários que pedem dados pessoais. */
export function DataNotice({ what = 'para o seu agendamento' }: { what?: string }) {
  return (
    <p className="data-notice">
      Usamos seus dados só {what}, e eles não são vendidos nem compartilhados para propaganda. Saiba mais na{' '}
      <Link to="/privacidade">Política de Privacidade</Link>.
    </p>
  );
}

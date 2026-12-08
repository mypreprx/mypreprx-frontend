import { useLocation, useNavigate } from 'react-router-dom';
import { ResourcePdfViewer } from '../../resources_rx/ResourcePdfViewer';

/**
 * In-app PDF viewer for remediation plan resources.
 * Expects location.state: { pdfPath, pdfName, title, subtitle?, returnTo }
 */
export default function RemediationDocument() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const pdfPath = state?.pdfPath;
  const pdfName = state?.pdfName || 'document.pdf';
  const title = state?.title || 'Study resource';
  const subtitle = state?.subtitle || 'Review this PrepRX resource, then return to your study plan.';
  const returnTo = state?.returnTo || '/progress/view-treatment-plan';
  const returnState = state?.returnState;
  const returnLabel = state?.returnLabel || 'Back to study plan';

  if (!pdfPath) {
    navigate(returnTo, { replace: true, state: returnState });
    return null;
  }

  return (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => navigate(returnTo, { state: returnState })}
        style={{
          position: 'fixed',
          left: 16,
          top: 78,
          zIndex: 40,
          border: 0,
          borderRadius: 999,
          padding: '8px 14px',
          background: '#0c4866',
          color: '#fff',
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 600,
          fontSize: 13,
          cursor: 'pointer',
          boxShadow: '0 8px 20px rgba(0,0,0,0.18)',
        }}
      >
        ← {returnLabel.replace(/^←\s*/, '')}
      </button>
      <ResourcePdfViewer
        pageTitle="Resources Rx"
        title={title}
        subtitle={subtitle}
        pdfPath={pdfPath}
        pdfName={pdfName}
        docLabel={title}
      />
    </div>
  );
}

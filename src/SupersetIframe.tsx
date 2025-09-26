import React, { useState, useEffect, useRef } from 'react';

interface SupersetIframeProps {
  dashboardUrl?: string;
  width?: string;
  height?: string;
  onLoad?: () => void;
  onError?: () => void;
}

const SupersetIframe: React.FC<SupersetIframeProps> = ({ 
  dashboardUrl = "http://localhost:8088", 
  width = "100%", 
  height = "600px",
  onLoad,
  onError 
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
    if (onLoad) onLoad();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    if (onError) onError();
  };

  useEffect(() => {
    const iframe = iframeRef.current;
    if (iframe) {
      iframe.addEventListener('load', handleLoad);
      iframe.addEventListener('error', handleError);
      
      return () => {
        iframe.removeEventListener('load', handleLoad);
        iframe.removeEventListener('error', handleError);
      };
    }
  }, []);

  return (
    <div style={{ position: 'relative', width, height }}>
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f5f5f5',
          zIndex: 1,
          borderRadius: '4px'
        }}>
          <div style={{
            textAlign: 'center',
            color: '#666',
            fontSize: '16px'
          }}>
            <div style={{ marginBottom: '10px' }}>⏳</div>
            <div>Loading Superset Dashboard...</div>
          </div>
        </div>
      )}
      
      {hasError && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8f9fa',
          color: '#dc3545',
          zIndex: 1,
          borderRadius: '4px',
          border: '1px solid #f5c6cb'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', marginBottom: '10px' }}>⚠️</div>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>Failed to load Superset</h3>
            <p style={{ margin: '0', fontSize: '14px' }}>
              Please check if Superset is running on <br />
              <code style={{ backgroundColor: '#f1f1f1', padding: '2px 4px', borderRadius: '2px' }}>
                {dashboardUrl}
              </code>
            </p>
          </div>
        </div>
      )}
      
      <iframe
        ref={iframeRef}
        src={dashboardUrl}
        width={width}
        height={height}
        style={{
          border: 'none',
          borderRadius: '4px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}
        title="Superset Dashboard"
        allow="fullscreen"
        sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
};

export default SupersetIframe;

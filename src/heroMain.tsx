import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PortfolioApp } from './components/PortfolioApp';

const portfolioRootElement = document.getElementById('portfolio-root');
if (portfolioRootElement) {
  createRoot(portfolioRootElement).render(
    <StrictMode>
      <PortfolioApp />
    </StrictMode>
  );
}

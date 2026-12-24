import React from 'react';
import { renderToString } from 'react-dom/server';
import LandingPage from './components/LandingPage';

export function render() {
  return renderToString(
    <LandingPage
      onOpenAuth={() => {}}
      onShowPolicy={() => {}}
      onShowHelp={() => {}}
    />
  );
}

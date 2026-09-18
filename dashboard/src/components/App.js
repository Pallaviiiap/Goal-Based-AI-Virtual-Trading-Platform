import React from "react";
import { Grid2X2 } from "lucide-react";

const App = () => {
  return <main><div className="page-header"><div><p className="eyebrow">ACCOUNT</p><h2>Apps</h2><p>Connected tools for your trading workspace.</p></div></div><section className="surface-card empty-state"><div><Grid2X2 className="empty-state-icon" size={34} strokeWidth={1.5} /><h3>Apps are coming soon</h3><p>This workspace currently has no connected apps.</p></div></section></main>;
};

export default App;
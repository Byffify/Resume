import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/mynerve/latin-400.css";
import "@fontsource/jetbrains-mono/latin-400.css";

export const chosenFonts: { role: string; name: string; className: string; sample: string; note: string }[] = [
  { role: "Display and text", name: "SF Pro → Inter", className: "font-sans text-3xl font-semibold tracking-[-0.025em]", sample: "Fullstack developer.", note: "Apple's SF Pro on Mac and iPhone, Inter everywhere else." },
  { role: "Italic accent", name: "Instrument Serif", className: "font-serif text-4xl italic", sample: "about me", note: "One or two words per heading, never a whole sentence." },
  { role: "Handwriting", name: "Mynerve", className: "font-hand text-3xl", sample: "Investing · Football · Games", note: "Personal labels only." },
  { role: "Labels", name: "JetBrains Mono", className: "font-mono text-sm tracking-widest uppercase", sample: "Startup · Co-founder and CTO", note: "Small uppercase metadata." },
];

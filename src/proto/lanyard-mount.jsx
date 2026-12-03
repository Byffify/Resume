import { createRoot } from 'react-dom/client';
import Lanyard from '../react-bits/Lanyard';

createRoot(document.getElementById('lanyard')).render(
  <Lanyard
    frontImage="/hero/card-front-photo.webp"
    cardColor="#f6f5f4"
    strapColor="#f64932"
    size={0.6}
    strapLength={0.42}
    finish="glossy"
    metal="silver"
    intro
  />
);

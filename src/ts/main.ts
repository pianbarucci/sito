import { initCalendar } from './components/calendar';
import { initGallery } from './components/gallery';
import { initNav } from './components/nav';
import { initReels } from './components/reels';
import { initShop } from './components/shop';
import { initStoryVideos, initTrapVideo } from './components/videos';

// Ogni funzione si attiva solo se la pagina contiene la sua sezione.
initNav();
initShop();
initTrapVideo();
initStoryVideos();
initReels();
initGallery();
initCalendar();

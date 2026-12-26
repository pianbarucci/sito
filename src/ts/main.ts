import { initCalendar } from './components/calendar';
import { initDesignLab } from './components/design-lab';
import { initGallery } from './components/gallery';
import { initNav } from './components/nav';
import { initReels } from './components/reels';
import { initStoryVideos, initTrapVideo } from './components/videos';

// Ogni funzione si attiva solo se la pagina contiene la sua sezione.
initNav();
initDesignLab();
initTrapVideo();
initStoryVideos();
initReels();
initGallery();
initCalendar();

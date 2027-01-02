import Home from './home';
import { albumData, savedCover } from './data/albums';

/** Album keys from `data/albums.ts`, in the order shown on the home page. */
const FAVOURITE_KEYS = ['CRYOSHELL', 'MANNING_FIREWORKS', 'THE_LONESOME_CROWDED_WEST', 'TWILIGHT'];

// Picked here, on the server, so the reviews aren't sent to the browser.
const FAVOURITES = FAVOURITE_KEYS.map((favouriteKey) => {
    const album = albumData.find(({ key }) => key === favouriteKey);
    if (!album) throw new Error(`No album with the key "${favouriteKey}" in data/albums.ts`);
    const { key, title, artist, mbid } = album;
    return { key, title, artist, cover: savedCover(mbid) };
});

export default function Page() {
    return <Home favourites={FAVOURITES} />;
}

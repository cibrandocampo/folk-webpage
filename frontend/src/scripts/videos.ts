// A still that links to a video becomes its player when pressed: nothing is requested from Vimeo or
// YouTube before that. Without JavaScript, the still is a plain link to the video.
let playing: { still: HTMLElement; player: HTMLElement } | undefined;

const embedOf = ({ hostname, pathname, searchParams }: URL) =>
  hostname === 'vimeo.com'
    ? `https://player.vimeo.com/video${pathname}?autoplay=1&dnt=1`
    : `https://www.youtube-nocookie.com/embed/${searchParams.get('v')}?autoplay=1`;

const stills = document.querySelectorAll<HTMLAnchorElement>(
  'main a:is([href^="https://vimeo.com/"], [href^="https://www.youtube.com/"]):has(img)',
);
for (const still of stills) {
  still.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    playing?.player.replaceWith(playing.still); // one video at a time
    const player = document.createElement('iframe');
    player.src = embedOf(new URL(still.href));
    player.title = still.dataset.title ?? still.querySelector('img')!.alt;
    player.allow = 'autoplay; fullscreen; picture-in-picture';
    player.style.aspectRatio = still.style.getPropertyValue('--ratio') || '16 / 9';
    still.replaceWith(player);
    player.focus();
    playing = { still, player };
  });
}

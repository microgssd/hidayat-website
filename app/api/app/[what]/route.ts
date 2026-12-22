import { handle, limit, ipOf } from '@/lib/api';
import { currentUser, canRead } from '@/lib/auth';
import { getSettings } from '@/lib/settings';
import { changedStories } from '@/lib/stories';
import { voiceList } from '@/lib/voices';
import { ApiError } from '@/lib/store';
import { BOOKS } from '@/content/books';
type P = { params: Promise<{ what: string }> };
export const dynamic = 'force-dynamic';
/** What the app fetches when it opens: settings and any story the admin changed. Everything else ships inside the app. */
export const GET = (req: Request, { params }: P) => handle(req, async () => {
  const { what } = await params; limit(`app:${ipOf(req)}`, 240, 60e3);
  if (what === 'content') return { settings: await getSettings(), stories: await changedStories(), voices: await voiceList() };
  if (what === 'book') {
    const b = BOOKS.find((x) => x.slug === new URL(req.url).searchParams.get('slug')); if (!b) throw new ApiError('e_generic', 404);
    if (!canRead(await currentUser(), b.slug)) throw new ApiError('locked', 403); return { slug: b.slug, chapters: b.chapters };
  }
  throw new ApiError('e_generic', 404);
});

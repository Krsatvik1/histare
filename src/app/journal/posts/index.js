// Journal registry. To publish a post: add a file to this folder (copy an existing post's
// shape) and import it below. Posts are listed newest first.

import erbeProjectLaunch from './erbe-project-launch';

const POSTS = [erbeProjectLaunch].sort((a, b) => (a.date < b.date ? 1 : -1));

export const getAllPosts = () => POSTS;

export const getPost = (slug) => POSTS.find((p) => p.slug === slug) || null;

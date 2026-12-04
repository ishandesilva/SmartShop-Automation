export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export function isValidPost(data: unknown): data is Post {
  if (typeof data !== 'object' || data === null) {
    return false;
  }

  const post = data as Record<string, unknown>;

  return (
    typeof post.userId === 'number' &&
    typeof post.id === 'number' &&
    typeof post.title === 'string' &&
    typeof post.body === 'string'
  );
}
export const publicPath = (file: string) =>
  (process.env.NEXT_PUBLIC_BASE_PATH || "") + file;

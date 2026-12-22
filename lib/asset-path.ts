// next/image does not prefix basePath when images are unoptimized, so static assets need it explicitly.
export function assetPath(path: string): string {
    return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}

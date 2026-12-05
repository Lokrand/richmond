import type { Metadata } from 'next';

export const getCatImageMetadataUrl = (
    apiUrl: string,
    key: string | undefined,
    fallbackUrl: string,
): string => {
    if (key) {
        const encodedKey = key.split('/').map(encodeURIComponent).join('/');
        return `${apiUrl}/api/v1/file/${encodedKey}?quality=preview`;
    }
    return fallbackUrl;
};

export const getCatMetadata = (name: string | undefined, imageUrl: string): Metadata => {
    const title = name?.trim() || 'Пушистик дня';
    const description = name?.trim()
        ? `Посмотри на пушистика по имени ${name.trim()} 😺🐾`
        : 'Приложение о любимых котиках';
    const images = imageUrl ? [{ url: imageUrl, alt: title }] : [];

    return {
        title,
        description,
        openGraph: { title, description, type: 'website', images },
        twitter: { card: imageUrl ? 'summary_large_image' : 'summary', title, description, images },
    };
};

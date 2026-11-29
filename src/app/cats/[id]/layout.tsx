import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { BASE_S3_URL, catApi, getImagePath } from '@/config';
import { getCatMetadata } from './catMetadata';

type Props = {
    children: ReactNode;
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id))) return {};

    try {
        const cat = await catApi.apiV1CatIdGet({ id: Number(id) }, { cache: 'no-store' });
        const imagePath = getImagePath(cat.titlePhoto, 'preview');
        const imageUrl = imagePath ? new URL(imagePath, BASE_S3_URL).toString() : '';
        return getCatMetadata(cat.name, imageUrl);
    } catch {
        return {};
    }
}

export default function CatLayout({ children }: Props) {
    return children;
}

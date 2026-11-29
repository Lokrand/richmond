import assert from 'node:assert/strict';
import test from 'node:test';
import { getCatMetadata } from './catMetadata.ts';

test('uses the cat name and main photo in social previews', () => {
    const metadata = getCatMetadata('Барсик', 'https://images.example.com/cat.jpg');
    assert.equal(metadata.title, 'Барсик');
    assert.deepEqual(metadata.openGraph, {
        title: 'Барсик',
        description: 'Посмотри на пушистика по имени Барсик 😺🐾',
        type: 'website',
        images: [{ url: 'https://images.example.com/cat.jpg', alt: 'Барсик' }],
    });
    assert.deepEqual(metadata.twitter, {
        card: 'summary_large_image',
        title: 'Барсик',
        description: 'Посмотри на пушистика по имени Барсик 😺🐾',
        images: [{ url: 'https://images.example.com/cat.jpg', alt: 'Барсик' }],
    });
});

test('handles a cat without a name or main photo', () => {
    const metadata = getCatMetadata(undefined, '');
    assert.equal(metadata.title, 'Пушистик дня');
    assert.deepEqual(metadata.openGraph?.images, []);
    assert.equal(metadata.twitter?.card, 'summary');
});

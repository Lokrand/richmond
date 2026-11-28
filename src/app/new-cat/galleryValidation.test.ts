import assert from 'node:assert/strict';
import test from 'node:test';
import { getGalleryPhotoError } from './galleryValidation.ts';

test('requires at least one gallery photo, independently of the main photo', () => {
    assert.equal(getGalleryPhotoError(0), 'Добавьте хотя бы одно фото в галерею');
    assert.equal(getGalleryPhotoError(1), '');
    assert.equal(getGalleryPhotoError(3), '');
});

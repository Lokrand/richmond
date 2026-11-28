export function getGalleryPhotoError(photoCount: number): string {
    return photoCount > 0 ? '' : 'Добавьте хотя бы одно фото в галерею';
}

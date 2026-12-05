'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, Button } from '@/components/ui';
import { toast } from 'sonner';
import { getImagePath } from '../../config';
import { InternalApiCatCatResponse } from '../../client/models';
import { TyCat } from '../../types';
import { useCats, useSetCatOfWeek } from '../../hooks/useCatData';
import { useUser } from '../../hooks/useUser';

const mapToTyCat = (cat: InternalApiCatCatResponse): TyCat => {
    const birthDate = cat.birthDate ? new Date(cat.birthDate) : new Date();
    const now = new Date();
    const age = cat.birthDate
        ? Math.floor((now.getTime() - birthDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000))
        : 0;

    return {
        id: cat.catId ?? 0,
        ownerId: cat.ownerId ?? null,
        name: cat.name ?? '',
        age,
        weight: cat.weight ?? 0,
        breed: cat.breed ?? '',
        habits: cat.habits ? cat.habits.split(',').map((h) => h.trim()) : [],
        description: cat.description ?? '',
        isCatOfWeek: cat.isCatOfWeek ?? false,
        logo_path: getImagePath(cat.titlePhoto, 'thumbnail'),
        gallery: cat.galleryPhotos?.map((photo) => getImagePath(photo, 'thumbnail')).filter(Boolean) ?? [],
    };
};

const Gallery = () => {
    const { data, isPending, isError, refetch } = useCats();
    const { data: user } = useUser();
    const setCatOfWeekMutation = useSetCatOfWeek();
    const cats: TyCat[] = (data?.cats ?? []).map(mapToTyCat);
    const isAdmin = user?.userRoles?.includes('ADMIN') ?? false;

    const handleSetCatOfWeek = async (catId: number, catName: string) => {
        try {
            await setCatOfWeekMutation.mutateAsync(catId);
            toast.success(`${catName} теперь пушистик дня`);
        } catch {
            toast.error('Не удалось назначить пушистика дня');
        }
    };

    if (isPending) {
        return (
            <div className="min-h-screen py-8 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="flex justify-center items-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
                    </div>
                    <p className="text-foreground/70">Загружаем пушистиков...</p>
                </div>
            </div>
        );
    }

    if (isError && !data) {
        return (
            <div className="min-h-screen py-8 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="bg-danger-50 border border-danger-200 text-danger-700 px-6 py-4 rounded-lg mb-4">
                        Не удалось загрузить пушистиков
                    </div>
                    <Button
                        color="primary"
                        variant="shadow"
                        onClick={() => refetch()}
                    >
                        Попробовать снова
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-primary mb-2">
                        Наши Пушистики&nbsp;🐱
                    </h1>
                    <p className="text-foreground/70 text-lg">
                        Выберите котика, чтобы увидеть его галерею и узнать больше
                    </p>

                    <Link href="/new-cat">
                        <Button color="success" variant="shadow" className="mt-4">
                            + Добавить нового пушистика
                        </Button>
                    </Link>
                </div>

                {cats.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="bg-white/70 dark:bg-default-50 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-default-200 dark:border-default-100">
                            <p className="text-foreground/70 text-lg mb-4">Пока нет пушистиков 😿</p>
                            <Link href="/new-cat">
                                <Button color="primary" variant="shadow">
                                    Добавить первого пушистика
                                </Button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="columns-2 sm:columns-2 md:columns-3 lg:columns-4 gap-3">
                        {cats.map((cat) => (
                            <div key={cat.id} className="block break-inside-avoid mb-3">
                                <Link href={`/cats/${cat.id}`}>
                                    <Card className="flex flex-col shadow-lg rounded-2xl bg-white/70 dark:bg-default-50 backdrop-blur-md border border-default-200 dark:border-default-100 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer">
                                    <Image
                                        src={cat.logo_path || '/default-cat.jpg'}
                                        className="shadow-md rounded-xl object-cover w-full h-auto shrink-0"
                                        width={400}
                                        height={400}
                                        alt={cat.name}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <h2 className="break-words text-xl font-bold text-primary text-center p-2">
                                        {cat.name}
                                    </h2>
                                    </Card>
                                </Link>
                                {isAdmin && (
                                    <Button
                                        color="secondary"
                                        variant="flat"
                                        size="sm"
                                        className="mt-2 w-full"
                                        isLoading={setCatOfWeekMutation.isPending}
                                        onClick={() => handleSetCatOfWeek(cat.id, cat.name)}
                                    >
                                        {`Сделать пушистиком дня${cat.isCatOfWeek ? ' ✓' : ''}`}
                                    </Button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Gallery;

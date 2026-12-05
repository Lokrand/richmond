'use client';

import React from 'react';
import Link from 'next/link';
import { differenceInMonths, differenceInYears } from 'date-fns';
import { Card, CardHeader, CardContent, Chip, Button } from '@/components/ui';
import StatField from '@/components/StatField';
import { getImagePath } from '../config';
import { useCatOfWeek } from '../hooks/useCatData';

const getCatAgeDisplay = (birthDate?: string): string => {
    if (!birthDate) return '—';
    const date = new Date(birthDate);
    const months = differenceInMonths(new Date(), date);
    const years = differenceInYears(new Date(), date);
    const remainingMonths = months - years * 12;

    if (years < 1) return `${months} мес.`;
    return remainingMonths > 0 ? `${years} г. ${remainingMonths} мес.` : `${years} г.`;
};

const HomePage = () => {
    const { data: cat, isPending, isError } = useCatOfWeek();

    if (isPending) {
        return <div className="flex justify-center py-16 text-foreground/70">Загружаем пушистика дня…</div>;
    }

    if (isError || !cat) {
        return (
            <div className="flex justify-center mt-4 px-2 sm:mt-8 sm:px-4">
                <Card className="max-w-xl w-full shadow-xl rounded-2xl bg-white/70 dark:bg-default-50 backdrop-blur-md border border-default-200 dark:border-default-100">
                    <CardHeader className="items-center gap-4 text-center py-12">
                        <div className="text-6xl">🐱</div>
                        <h1 className="text-3xl font-bold text-primary">Пушистик дня пока не выбран</h1>
                        <p className="text-foreground/70">Администратор скоро представит нового пушистика.</p>
                    </CardHeader>
                </Card>
            </div>
        );
    }

    const habits = cat.habits?.split(',').map((habit) => habit.trim()).filter(Boolean) ?? [];
    const image = getImagePath(cat.titlePhoto, 'preview') || '/default-cat.jpg';

    return (
        <div className="flex justify-center mt-4 px-2 sm:mt-8 sm:px-4">
            <Card className="relative max-w-xl w-full shadow-xl rounded-2xl bg-white/70 dark:bg-default-50 backdrop-blur-md border border-default-200 dark:border-default-100">
                <Link href={`/cats/${cat.catId}`} className="absolute right-3 top-3 z-10 shrink-0">
                    <Button color="primary" variant="shadow" size="sm">Галерея</Button>
                </Link>
                <CardHeader className="flex flex-col items-center gap-4 px-3 py-4 sm:px-6 sm:py-6">
                    <div className="text-sm font-semibold uppercase tracking-wider text-secondary">Пушистик дня 🐾</div>
                    <img src={image} alt={cat.name} height={400} className="w-full h-100 object-contain" />
                    <h1 className="min-w-0 break-words text-center text-3xl font-bold text-primary">{cat.name}</h1>
                    <div className="flex flex-wrap items-stretch justify-center gap-3">
                        <StatField label="Возраст" color="primary">
                            {getCatAgeDisplay(cat.birthDate)}
                        </StatField>
                        <StatField label="Вес" color="danger">
                            {cat.weight} кг
                        </StatField>
                        <StatField label="Порода" color="secondary">
                            {cat.breed}
                        </StatField>
                    </div>
                    <p className="text-foreground/70 text-center">{cat.description}</p>
                </CardHeader>
                {habits.length > 0 && (
                    <CardContent className="mt-2 flex flex-col gap-2 px-3 pb-4 sm:px-6">
                        <p className="font-semibold text-foreground text-center">Любимые привычки</p>
                        <div className="flex flex-wrap justify-center gap-2">
                            {habits.map((habit) => <Chip key={habit} variant="flat" color="primary" className="px-3 py-1">{habit}</Chip>)}
                        </div>
                    </CardContent>
                )}
            </Card>
        </div>
    );
};

export default HomePage;

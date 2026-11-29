'use client';

import React from 'react';
import { Card, CardHeader, CardContent, Chip } from '@/components/ui';
import { getImagePath } from '../config';
import getCatYearNote from '../utils/getCatAgeNote';
import { useCatOfWeek } from '../hooks/useCatData';

const getAge = (birthDate?: string) => {
    if (!birthDate) return 0;
    return Math.max(0, Math.floor((Date.now() - new Date(birthDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000)));
};

const HomePage = () => {
    const { data: cat, isPending, isError } = useCatOfWeek();

    if (isPending) {
        return <div className="flex justify-center py-16 text-foreground/70">Загружаем кота недели…</div>;
    }

    if (isError || !cat) {
        return (
            <div className="flex justify-center mt-8 px-4">
                <Card className="max-w-xl w-full shadow-xl rounded-2xl bg-white/70 dark:bg-default-50 backdrop-blur-md border border-default-200 dark:border-default-100">
                    <CardHeader className="items-center gap-4 text-center py-12">
                        <div className="text-6xl">🐱</div>
                        <h1 className="text-3xl font-bold text-primary">Кот недели пока не выбран</h1>
                        <p className="text-foreground/70">Администратор скоро представит нового пушистика.</p>
                    </CardHeader>
                </Card>
            </div>
        );
    }

    const age = getAge(cat.birthDate);
    const habits = cat.habits?.split(',').map((habit) => habit.trim()).filter(Boolean) ?? [];
    const image = getImagePath(cat.titlePhoto, 'preview') || '/default-cat.jpg';

    return (
        <div className="flex justify-center mt-8 px-4">
            <Card className="max-w-xl w-full shadow-xl rounded-2xl bg-white/70 dark:bg-default-50 backdrop-blur-md border border-default-200 dark:border-default-100">
                <CardHeader className="flex flex-col items-center gap-4">
                    <div className="text-sm font-semibold uppercase tracking-wider text-secondary">Кот недели 🐾</div>
                    <img src={image} alt={cat.name} height={400} className="w-full h-100 object-contain" />
                    <h1 className="text-3xl font-bold text-primary">{cat.name}</h1>
                    <div className="flex items-center justify-center flex-wrap gap-1 sm:gap-4 text-foreground/70">
                        <span>{age} {getCatYearNote(age)}</span>
                        <span className="w-1 h-1 rounded-full bg-default-300 hidden sm:block" />
                        <span>{cat.weight} кг</span>
                        <span className="w-1 h-1 rounded-full bg-default-300 hidden sm:block" />
                        <span>{cat.breed}</span>
                    </div>
                    <p className="text-foreground/70 text-center">{cat.description}</p>
                </CardHeader>
                {habits.length > 0 && (
                    <CardContent className="flex flex-col gap-2 mt-2 pb-4">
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
